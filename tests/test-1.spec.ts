import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('http://taqelah.sg/');
  await page.locator('#header-container').getByRole('link', { name: 'Workshops' }).click();
  await page.getByRole('link', { name: 'View Details' }).click();
  await page.getByRole('link', { name: 'View Details' }).click();
});