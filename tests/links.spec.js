const { test, expect } = require('@playwright/test');

test('links: page contains a GitHub link', async ({ page }) => {
  await page.goto('/');
  const githubLink = page.locator('a[href*="github.com"]').first();
  await expect(githubLink).toBeVisible();
});
