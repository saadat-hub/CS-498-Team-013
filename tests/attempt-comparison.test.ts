import { describe, expect, it } from 'vitest';
import { compareChecks, diffPrompts } from '../apps/web/src/attempt-comparison.js';

const previous = 'Find the maximum in a JavaScript array.';
const addition = ' Return null if the array is empty.';
const check = (key: string, passed: boolean, skipped = false) => ({
  key,
  label: key,
  passed,
  skipped,
});

describe('prompt comparison', () => {
  it('highlights the added Return the Max requirement', () => {
    expect(diffPrompts(previous, previous + addition)).toEqual([
      { kind: 'kept', text: previous },
      { kind: 'added', text: addition },
    ]);
  });

  it('preserves identical prompts and distinguishes a removed word from its replacement', () => {
    expect(diffPrompts(previous, previous)).toEqual([{ kind: 'kept', text: previous }]);
    expect(diffPrompts('Return zero.\n', 'Return null.\n')).toEqual([
      { kind: 'kept', text: 'Return ' },
      { kind: 'removed', text: 'zero' },
      { kind: 'added', text: 'null' },
      { kind: 'kept', text: '.\n' },
    ]);
  });

  it('preserves exact whitespace and both sides of a large rewrite', () => {
    const left = 'Same start\n' + 'red '.repeat(4500) + '\nSame end';
    const right = 'Same start\n' + 'blue '.repeat(3500) + '\nSame end';
    const parts = diffPrompts(left, right);
    expect(
      parts
        .filter(({ kind }) => kind !== 'added')
        .map(({ text }) => text)
        .join(''),
    ).toBe(left);
    expect(
      parts
        .filter(({ kind }) => kind !== 'removed')
        .map(({ text }) => text)
        .join(''),
    ).toBe(right);
    expect(parts).toHaveLength(4);
  });
});

describe('check comparison', () => {
  it('shows the empty-array fix before unchanged checks', () => {
    const result = compareChecks(
      [check('JavaScript', true), check('Empty array', false)],
      [check('JavaScript', true), check('Empty array', true)],
    );
    expect(result).toMatchObject({
      fixed: 1,
      regressed: 0,
      checks: [
        { key: 'Empty array', from: 'Failed', to: 'Passed', change: 'Fixed' },
        { key: 'JavaScript', change: 'Unchanged' },
      ],
    });
  });

  it('distinguishes regression, new, missing, and skipped checks', () => {
    const { checks, fixed, regressed } = compareChecks(
      [check('remove', false), check('regress', true), check('skip', false, true)],
      [check('add', true), check('regress', false), check('skip', true)],
    );
    expect({ fixed, regressed }).toEqual({ fixed: 0, regressed: 1 });
    expect(checks.map(({ from, to, change }) => [from, to, change])).toEqual([
      ['Missing', 'Passed', 'New check'],
      ['Passed', 'Failed', 'Regressed'],
      ['Skipped', 'Passed', 'Changed'],
      ['Failed', 'Missing', 'Missing check'],
    ]);
    expect(compareChecks([], [])).toEqual({ checks: [], fixed: 0, regressed: 0 });
  });
});
