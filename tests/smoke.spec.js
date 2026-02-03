const { test, expect } = require('@playwright/test');

test('smoke: homepage loads', async ({ page }) => {
  const response = await page.goto('https://goxi-bit.github.io/freecodecamp-certification-projects/', {
    waitUntil: 'domcontentloaded'
  });

  // Seite lädt erfolgreich
  expect(response).toBeTruthy();
  expect(response.status()).toBeLessThan(400);

  // Irgendein Inhalt ist sichtbar
  await expect(page.locator('body')).toBeVisible();
});
