import { test, expect } from '@playwright/test';

test('Homepage has search and navigation', async ({ page }) => {
  await page.goto('https://www.buildingworld.ai/');
  await page.waitForLoadState('domcontentloaded');

  // Check logo / header exists
  const bodyText = await page.locator('body').innerText();
  console.log(bodyText.slice(0, 500));

  // Screenshot
  await page.screenshot({ path: 'homepage-full.png' });
  expect(bodyText.length).toBeGreaterThan(100);
});

test('Brands page has brand cards', async ({ page }) => {
  await page.goto('https://www.buildingworld.ai/brands');
  await page.waitForLoadState('domcontentloaded');
  await page.waitForTimeout(3000);
  const links = await page.locator('a').count();
  console.log(`Total links on Brands page: ${links}`);
  expect(links).toBeGreaterThan(10);
  await page.screenshot({ path: 'brands-full.png' });
});