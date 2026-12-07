type DiffKind = 'kept' | 'added' | 'removed';
export type DiffPart = { kind: DiffKind; text: string };

export function diffPrompts(previous: string, latest: string): DiffPart[] {
  const tokenize = (text: string) =>
    text.match(/\s+|[\p{L}\p{M}\p{N}_]+|[^\s\p{L}\p{M}\p{N}_]/gu) ?? [];
  const left = tokenize(previous);
  const right = tokenize(latest);
  const parts: DiffPart[] = [];
  const append = (kind: DiffKind, text: string) => {
    if (!text) return;
    const last = parts.at(-1);
    if (last?.kind === kind) last.text += text;
    else parts.push({ kind, text });
  };

  let start = 0;
  let leftEnd = left.length;
  let rightEnd = right.length;
  while (start < leftEnd && start < rightEnd && left[start] === right[start]) start++;
  while (leftEnd > start && rightEnd > start && left[leftEnd - 1] === right[rightEnd - 1]) {
    leftEnd--;
    rightEnd--;
  }
  append('kept', left.slice(0, start).join(''));

  const a = left.slice(start, leftEnd);
  const b = right.slice(start, rightEnd);
  const width = b.length + 1;
  // Bound work for long rewrites. The middle is shown as one replacement beyond this limit.
  if (a.length === 0 || b.length === 0 || (a.length + 1) * width > 250_000) {
    append('removed', a.join(''));
    append('added', b.join(''));
  } else {
    const lengths = new Uint16Array((a.length + 1) * width);
    for (let i = a.length - 1; i >= 0; i--) {
      for (let j = b.length - 1; j >= 0; j--) {
        const cell = i * width + j;
        lengths[cell] =
          a[i] === b[j]
            ? lengths[cell + width + 1] + 1
            : Math.max(lengths[cell + width], lengths[cell + 1]);
      }
    }
    let i = 0;
    let j = 0;
    while (i < a.length && j < b.length) {
      const cell = i * width + j;
      if (a[i] === b[j]) {
        append('kept', a[i++]);
        j++;
      } else if (lengths[cell + width] >= lengths[cell + 1]) {
        append('removed', a[i++]);
      } else {
        append('added', b[j++]);
      }
    }
    append('removed', a.slice(i).join(''));
    append('added', b.slice(j).join(''));
  }
  append('kept', left.slice(leftEnd).join(''));
  return parts;
}

export type AttemptCheck = { key: string; label: string; passed: boolean; skipped?: boolean };
type CheckStatus = 'Passed' | 'Failed' | 'Skipped' | 'Missing';

export function compareChecks(previous: AttemptCheck[], latest: AttemptCheck[]) {
  const before = new Map(previous.map((check) => [check.key, check]));
  const after = new Map(latest.map((check) => [check.key, check]));
  const status = (check: AttemptCheck | undefined): CheckStatus =>
    !check ? 'Missing' : check.skipped ? 'Skipped' : check.passed ? 'Passed' : 'Failed';
  const checks = [...new Set([...after.keys(), ...before.keys()])].map((key) => {
    const old = before.get(key);
    const current = after.get(key);
    const from = status(old);
    const to = status(current);
    const change =
      from === to
        ? 'Unchanged'
        : !old
          ? 'New check'
          : !current
            ? 'Missing check'
            : from === 'Failed' && to === 'Passed'
              ? 'Fixed'
              : from === 'Passed' && to === 'Failed'
                ? 'Regressed'
                : 'Changed';
    return { key, label: current?.label ?? old!.label, from, to, change };
  });
  return {
    checks: checks.sort(
      (a, b) => Number(a.change === 'Unchanged') - Number(b.change === 'Unchanged'),
    ),
    fixed: checks.filter((check) => check.change === 'Fixed').length,
    regressed: checks.filter((check) => check.change === 'Regressed').length,
  };
}
