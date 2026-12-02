import { test, expect } from '@playwright/test';

const pages = ['/', '/brands', '/videos', '/blog', '/products/categories'];

for (const url of pages) {
  test(`Check page: ${url}`, async ({ page }) => {
    await page.goto('https://www.buildingworld.ai' + url);
    await page.waitForLoadState('domcontentloaded');
    const title = await page.title();
    console.log(`✅ ${url} -> Title: ${title}`);
    expect(title.length).toBeGreaterThan(0);
    await page.screenshot({ path: `page-${url.replaceAll('/','-')}.png` });
  });
}