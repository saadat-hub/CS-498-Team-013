import { ArrowRight, GitCompareArrows } from 'lucide-react';
import { useId, useMemo } from 'react';
import {
  compareChecks,
  diffPrompts,
  type AttemptCheck,
  type DiffPart,
} from '../attempt-comparison';
import { Badge, ErrorBox, useData } from '../ui';

type Attempt = {
  id: string;
  prompt: string;
  tokenCount: number;
  tokenCounter: string;
  modelOutput: string | null;
  checks: AttemptCheck[];
};

function PromptEdits({ parts, side }: { parts: DiffPart[]; side: 'previous' | 'latest' }) {
  return (
    <pre className="attempt-text">
      {parts.map(({ kind, text }, index) =>
        kind === 'kept' ? (
          <span key={index}>{text}</span>
        ) : kind === 'removed' && side === 'previous' ? (
          <del key={index}>
            <span className="sr-only">Removed: </span>
            {text}
            <span className="sr-only"> End removal. </span>
          </del>
        ) : kind === 'added' && side === 'latest' ? (
          <ins key={index}>
            <span className="sr-only">Added: </span>
            {text}
            <span className="sr-only"> End addition. </span>
          </ins>
        ) : null,
      )}
    </pre>
  );
}

function Comparison({ previous, latest }: { previous: Attempt; latest: Attempt }) {
  const parts = useMemo(
    () => diffPrompts(previous.prompt, latest.prompt),
    [previous.prompt, latest.prompt],
  );
  const { checks, fixed, regressed } = compareChecks(previous.checks, latest.checks);
  const delta = latest.tokenCount - previous.tokenCount;
  const tokenSummary =
    delta === 0
      ? 'Same token count'
      : `${Math.abs(delta)} ${Math.abs(delta) === 1 ? 'token' : 'tokens'} ${delta > 0 ? 'more' : 'fewer'}`;
  return (
    <>
      <div className="attempt-summary" role="status">
        <strong>
          {fixed} {fixed === 1 ? 'check' : 'checks'} fixed, {regressed} regressed
        </strong>
        <span>{tokenSummary}</span>
      </div>
      <div className="attempt-body">
        <div className="attempt-columns">
          {(
            [
              { side: 'previous', label: 'Previous prompt', attempt: previous },
              { side: 'latest', label: 'Latest prompt', attempt: latest },
            ] as const
          ).map(({ side, label, attempt }) => (
            <div className="attempt-prompt" key={side}>
              <div className="attempt-prompt-heading">
                <h3>{label}</h3>
                <span>
                  {attempt.tokenCount} tokens
                  {attempt.tokenCounter.startsWith('estimate') ? ' (estimated)' : ''}
                </span>
              </div>
              <PromptEdits parts={parts} side={side} />
            </div>
          ))}
        </div>
        {previous.prompt === latest.prompt ? (
          <p className="attempt-note">No changes to the prompt.</p>
        ) : (
          <p className="attempt-note">
            <ins>Added</ins> · <del>Removed</del> · Plain text was kept
          </p>
        )}
        <h3>Check changes</h3>
        {checks.length > 0 ? (
          <ul className="attempt-checks">
            {checks.map(({ key, label, from, to, change }) => (
              <li key={key}>
                <strong>{label}</strong>
                <span className="attempt-transition">
                  {from}
                  <ArrowRight size={14} aria-hidden="true" />
                  <span className="sr-only"> to </span>
                  {to}
                </span>
                <Badge
                  tone={change === 'Fixed' ? 'success' : change === 'Regressed' ? 'warning' : ''}
                >
                  {change}
                </Badge>
              </li>
            ))}
          </ul>
        ) : (
          <p className="attempt-note">No saved checks for these attempts.</p>
        )}
        {previous.modelOutput && latest.modelOutput && (
          <details className="attempt-model">
            <summary>Compare model responses</summary>
            <div className="attempt-columns">
              <div>
                <h3>Previous response</h3>
                <pre className="attempt-text">{previous.modelOutput}</pre>
              </div>
              <div>
                <h3>Latest response</h3>
                <pre className="attempt-text">{latest.modelOutput}</pre>
              </div>
            </div>
          </details>
        )}
      </div>
    </>
  );
}

export default function CompareAttempts({ slug, gradedId }: { slug: string; gradedId?: string }) {
  const titleId = useId();
  const { data, loading, error, refresh } = useData<{ attempts: Attempt[] }>(
    `/challenges/${encodeURIComponent(slug)}/attempts/comparison`,
    gradedId,
  );
  const [previous, latest] = data?.attempts ?? [];
  return (
    <section className="card attempt-comparison" aria-labelledby={titleId} aria-busy={loading}>
      <div className="section-heading">
        <h2 id={titleId}>Compare Attempts</h2>
        <GitCompareArrows size={18} aria-hidden="true" />
      </div>
      {loading ? (
        <p className="attempt-empty" role="status">
          Loading attempts…
        </p>
      ) : error ? (
        <ErrorBox message={error} retry={refresh} />
      ) : previous && latest ? (
        <Comparison previous={previous} latest={latest} />
      ) : (
        <p className="attempt-empty">Submit again to compare your attempts.</p>
      )}
    </section>
  );
}
