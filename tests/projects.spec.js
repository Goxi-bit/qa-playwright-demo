const { test, expect } = require('@playwright/test');

test('projects: at least 3 visible links exist', async ({ page }) => {
  await page.goto('/');
  const links = page.locator('a:visible');
  const count = await links.count();
  expect(count).toBeGreaterThanOrEqual(3);
});
