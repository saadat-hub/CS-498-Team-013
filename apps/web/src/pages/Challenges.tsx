import { ArrowUpRight, Braces, CheckCircle2, Code2, Search, Sparkles, Zap } from 'lucide-react';
import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { type ChallengeSummary, type Level } from '../api';
import { Badge, Empty, ErrorBox, Loading, PageHeading, useData } from '../ui';
import { challengeCategory } from '../challenge-category';
const groups = ['Original challenges', 'AI literacy', 'AI agents'];
function ChallengeTile({ c }: { c: ChallengeSummary }) {
  const { badge, group } = challengeCategory(c.tags);
  const preview =
    group === 'Original challenges' ? c.brief : (c.brief?.split('\n\n')[1] ?? c.brief);
  return (
    <Link className="challenge-tile card" to={`/challenge/${c.slug}`}>
      <div className="tile-top">
        <span className="mono muted">{c.code}</span>
        <span className="tile-arrow">
          <ArrowUpRight size={19} />
        </span>
      </div>
      <div className={`tile-icon ${c.tags.includes('machine-learning') ? 'ml' : ''}`}>
        {c.tags.includes('machine-learning') ? <Sparkles size={23} /> : <Code2 size={23} />}
      </div>
      <Badge tone={c.tags.includes('machine-learning') ? 'lavender' : ''}>{badge}</Badge>
      <h3>{c.title}</h3>
      {preview && <p>{preview}</p>}
      <div className="tile-bottom">
        <span>
          <Zap size={14} />
          {c.xp} XP
        </span>
        <span>
          <Braces size={14} />
          {c.tokenBudget} tokens
        </span>
        {c.me?.status === 'cleared' && <CheckCircle2 size={16} className="teal-text" />}
      </div>
    </Link>
  );
}
export default function Challenges() {
  const [params, setParams] = useSearchParams(),
    [category, setCategory] = useState('All challenges'),
    [track, setTrack] = useState(''),
    [q, setQ] = useState('');
  const level = params.get('level') ?? '',
    levels = useData<{ items: Level[] }>('/levels');
  const path = level ? `/levels/${encodeURIComponent(level)}/challenges` : '/challenges?limit=100';
  const { data, loading, error, refresh } = useData<{
    items: ChallengeSummary[];
    level?: { name: string; tip: string };
  }>(path);
  const matches = (data?.items ?? []).filter((c) =>
    [c.title, c.brief, ...c.tags, challengeCategory(c.tags).badge]
      .join(' ')
      .toLowerCase()
      .includes(q.trim().toLowerCase()),
  );
  const inGroup = (group: string) =>
    matches.filter((c) => challengeCategory(c.tags).group === group);
  const items =
    category === 'All challenges'
      ? matches
      : inGroup(category).filter((c) => !track || challengeCategory(c.tags).badge === track);
  function tiles(list: ChallengeSummary[]) {
    return (
      <div className="challenge-grid">
        {list.map((c) => (
          <ChallengeTile key={c.slug} c={c} />
        ))}
      </div>
    );
  }
  return (
    <>
      <PageHeading
        eyebrow="PRACTICE WITH PURPOSE"
        title={data?.level?.name ?? 'A little challenge. A lot to learn.'}
        text={
          data?.level?.tip ??
          'Practice programming, machine learning, AI literacy, and working with agents.'
        }
      />
      <div className="filter-bar catalog-filters">
        <div className="tabs" role="group" aria-label="Challenge category">
          {['All challenges', ...groups].map((label) => (
            <button
              key={label}
              aria-pressed={category === label}
              className={category === label ? 'active' : ''}
              onClick={() => {
                setCategory(label);
                setTrack('');
              }}
            >
              {label}{' '}
              <span>{label === 'All challenges' ? matches.length : inGroup(label).length}</span>
            </button>
          ))}
        </div>
        <div className="filter-controls">
          {category === 'Original challenges' && (
            <select
              aria-label="Filter by track"
              value={track}
              onChange={(e) => setTrack(e.target.value)}
            >
              <option value="">Both tracks</option>
              <option>Foundations</option>
              <option>Machine learning</option>
            </select>
          )}
          <select
            aria-label="Filter by level"
            value={level}
            onChange={(e) => setParams(e.target.value ? { level: e.target.value } : {})}
          >
            <option value="">All levels</option>
            {levels.data?.items.map((l) => (
              <option key={l.slug} value={l.slug}>
                {l.code} · {l.name}
              </option>
            ))}
          </select>
          <label className="search-field">
            <Search size={16} />
            <input
              placeholder="Filter challenges…"
              aria-label="Filter challenges"
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
          </label>
        </div>
      </div>
      <div className="results-label">
        {loading
          ? 'Loading challenges…'
          : `${items.length} ${items.length === 1 ? 'challenge' : 'challenges'} to explore`}
        <span>Progress at your own pace</span>
      </div>
      {loading ? (
        <Loading />
      ) : error ? (
        <ErrorBox message={error} retry={refresh} />
      ) : items.length ? (
        groups.map((group) => {
          const list = items.filter((c) => challengeCategory(c.tags).group === group);
          if (!list.length) return null;
          return (
            <section className="catalog-group" key={group}>
              <h2>{group}</h2>
              {group === 'AI agents'
                ? ['General-purpose agents', 'Coding agents'].map((badge) => {
                    const agents = list.filter((c) => challengeCategory(c.tags).badge === badge);
                    return agents.length ? (
                      <div key={badge}>
                        <h3>{badge}</h3>
                        {tiles(agents)}
                      </div>
                    ) : null;
                  })
                : tiles(list)}
            </section>
          );
        })
      ) : (
        <Empty
          icon={<Search />}
          title="No challenges found"
          text="Try a different topic or clear your filters."
        />
      )}
    </>
  );
}
