const { test, expect, devices } = require('@playwright/test');

test.use(devices['iPhone 12']);

test('responsive: page is usable on mobile viewport', async ({ page }) => {
  await page.goto('/');
  // Check that the page shows some visible content on mobile
  await expect(page.locator('body')).toBeVisible();
  const visibleLinks = await page.locator('a:visible').count();
  expect(visibleLinks).toBeGreaterThanOrEqual(1);
});
