import { it, expect } from 'vitest';
import { loadContent } from '../packages/content/src/loader.js';
import { runInstant } from '../packages/grading/src/server.js';
import { estimate } from '../packages/grading/src/instant.js';
import { readFile } from 'node:fs/promises';

it('grades strong, incomplete, incorrect and copied answers across the catalog', async () => {
  const { challenges } = await loadContent();
  const cases: Record<string, { pass: string[]; fail: string[] }> = {};
  for (const file of ['foundations', 'machine-learning', 'ai-practice']) {
    Object.assign(
      cases,
      JSON.parse(
        await readFile(
          new URL('../packages/content/challenges/__golden__/' + file + '.json', import.meta.url),
          'utf8',
        ),
      ),
    );
  }
  expect(Object.keys(cases).sort()).toEqual(challenges.map((c) => c.slug).sort());
  const errors: string[] = [];
  for (const c of challenges) {
    const fixture = cases[c.slug];
    expect(fixture.pass.length).toBeGreaterThan(0);
    expect(fixture.fail.length).toBeGreaterThan(0);
    for (const [expected, answers] of [
      [true, fixture.pass],
      [false, [...fixture.fail, c.brief]],
    ] as const) {
      for (const answer of answers) {
        const count = estimate(answer);
        const failed = c.checks.filter(
          (k) => k.phase === 'instant' && !runInstant(k, answer, count, c.token_budget).passed,
        );
        if ((count <= c.token_budget && !failed.length) !== expected)
          errors.push(
            c.slug + ' ' + answer.slice(0, 38) + ' ' + failed.map((k) => k.label).join(','),
          );
      }
    }
  }
  expect(errors).toEqual([]);
}, 30000);
