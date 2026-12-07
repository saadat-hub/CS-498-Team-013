import { expect, test } from '@playwright/test';

test('Return the Max compares two graded attempts and wraps on a narrow screen', async ({
  page,
}, testInfo) => {
  // Both browser projects share the local test account, so create these attempts once.
  test.skip(testInfo.project.name !== 'desktop', 'This test also verifies a narrow viewport');
  await page.goto('/signin');
  await page.getByRole('button', { name: 'Start local session' }).click();
  await expect(page).toHaveURL('/');
  await page.goto('/challenge/return-the-max');
  const panel = page.getByRole('region', { name: 'Compare Attempts' });
  await expect(panel.getByText('Submit again to compare your attempts.')).toBeVisible();

  const editor = page.getByRole('textbox', { name: 'Your prompt', exact: true });
  const submit = page.getByRole('button', { name: 'Submit for feedback' });
  const original = 'Find the maximum in a JavaScript array.';
  await editor.fill(original);
  await submit.click();
  await expect(
    page.getByRole('heading', { name: 'A little refinement goes a long way.' }),
  ).toBeVisible();
  await expect(panel.getByText('Submit again to compare your attempts.')).toBeVisible();

  await editor.fill(original + ' Return null if the array is empty.');
  await submit.click();
  await expect(panel.getByText('1 check fixed, 0 regressed')).toBeVisible();
  await expect(panel.getByRole('heading', { name: 'Previous prompt' })).toBeVisible();
  await expect(panel.getByRole('heading', { name: 'Latest prompt' })).toBeVisible();
  await expect(panel.locator('pre ins')).toContainText('Return null if the array is empty.');
  await expect(panel.getByRole('listitem').first()).toContainText('Includes empty');
  await expect(panel.getByRole('listitem').first()).toContainText('Fixed');
  await expect(panel.getByText(/tokens more/)).toBeVisible();
  await expect(panel.getByText('Compare model responses')).toHaveCount(0);

  await page.setViewportSize({ width: 390, height: 844 });
  const previous = await panel.getByRole('heading', { name: 'Previous prompt' }).boundingBox();
  const latest = await panel.getByRole('heading', { name: 'Latest prompt' }).boundingBox();
  expect(latest!.y).toBeGreaterThan(previous!.y);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
  await page.reload();
  await expect(panel.getByText('1 check fixed, 0 regressed')).toBeVisible();
});

test('saved model responses expand via keyboard when both exist', async ({ page }) => {
  await page.goto('/signin');
  await page.getByRole('button', { name: 'Start local session' }).click();
  await expect(page).toHaveURL('/');
  const attempt = {
    prompt: 'Write a Python function to reverse a string.',
    tokenCount: 11,
    tokenCounter: 'estimate:v1',
    checks: [],
  };
  await page.route('**/api/v1/challenges/hello-function/attempts/comparison', (route) =>
    route.fulfill({
      json: {
        attempts: [
          { ...attempt, id: 'previous', modelOutput: 'First saved response' },
          { ...attempt, id: 'latest', modelOutput: 'Second saved response' },
        ],
      },
    }),
  );
  await page.goto('/challenge/hello-function');
  const panel = page.getByRole('region', { name: 'Compare Attempts' });
  await expect(panel.getByText('No changes to the prompt.')).toBeVisible();
  const toggle = panel.getByText('Compare model responses');
  await expect(panel.getByText('First saved response')).toBeHidden();
  await toggle.focus();
  await page.keyboard.press('Enter');
  await expect(panel.getByText('First saved response')).toBeVisible();
  await expect(panel.getByText('Second saved response')).toBeVisible();
});

test('a revised release decision appears in Compare Attempts', async ({ page }, testInfo) => {
  // Both projects share a learner limited to ten submissions per minute.
  test.skip(testInfo.project.name !== 'desktop', 'The mobile project submits the ML example');
  await page.goto('/signin');
  await page.getByRole('button', { name: 'Start local session' }).click();
  await expect(page).toHaveURL('/');
  await page.goto('/challenge/agent-unfinished-filter');
  const editor = page.getByRole('textbox', { name: 'Your prompt', exact: true });
  const submit = page.getByRole('button', { name: 'Submit for feedback' });
  await editor.fill(
    'C B RELEASE Ari sees all three. Bo sees B with the filter on. Cam gets a blank screen instead of the completion message. All three see the full list with the filter off.',
  );
  await submit.click();
  await expect(
    page.getByRole('heading', { name: 'A little refinement goes a long way.' }),
  ).toBeVisible();
  await editor.fill(
    'C B HOLD Ari sees all three. Bo sees B with the filter on. Cam gets a blank screen instead of the completion message. All three see the full list with the filter off.',
  );
  await submit.click();
  await expect(page.getByRole('heading', { name: 'Clear thinking. Well done.' })).toBeVisible();
  const panel = page.getByRole('region', { name: 'Compare Attempts' });
  await expect(panel.getByText('1 check fixed, 0 regressed')).toBeVisible();
  await expect(panel.getByRole('listitem').first()).toContainText('release decision');
});

test('a beginner can improve an ML prompt without a model key', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'mobile', 'The desktop project submits the release example');
  await page.goto('/signin');
  await page.getByRole('button', { name: 'Start local session' }).click();
  await expect(page).toHaveURL('/');
  await page.goto('/challenge/explain-model');
  const editor = page.getByRole('textbox', { name: 'Your prompt', exact: true });
  const submit = page.getByRole('button', { name: 'Submit for feedback' });
  await editor.fill('Explain a spam filter to a beginner.');
  await submit.click();
  await expect(
    page.getByRole('heading', { name: 'A little refinement goes a long way.' }),
  ).toBeVisible();
  await editor.fill('Explain a spam filter to a beginner. Use two sentences and plain words.');
  await submit.click();
  await expect(page.getByRole('heading', { name: 'Clear thinking. Well done.' })).toBeVisible();
  const comparison = page.getByRole('region', { name: 'Compare Attempts' });
  await expect(comparison.getByText('2 checks fixed, 0 regressed')).toBeVisible();
  await expect(comparison.locator('pre ins')).toContainText('Use two sentences and plain words.');
});
