const { test, expect } = require('@playwright/test');

test('content: page shows a main heading', async ({ page }) => {
  await page.goto('/');
  const h1 = page.locator('h1').first();
  await expect(h1).toBeVisible();
  await expect(h1).toHaveText(/.+/);
});
