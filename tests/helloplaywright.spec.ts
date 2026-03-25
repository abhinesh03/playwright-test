import { test, expect } from '@playwright/test';

test('homepage has expected title and heading', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  await expect(page).toHaveTitle(/Playwright/);
  await expect(page.getByRole('heading', { name: 'Playwright' })).toBeVisible();
});
