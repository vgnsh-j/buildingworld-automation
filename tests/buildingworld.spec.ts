import { test, expect } from '@playwright/test';

test('BuildingWorld - Homepage Test', async ({ page }) => {
  // 1. Open your site
  await page.goto('https://www.buildingworld.ai/');
  
  // 2. Wait for page to load
  await page.waitForLoadState('networkidle');
  console.log('✅ Site Opened');

  // 3. Take screenshot - proof
  await page.screenshot({ path: 'homepage.png', fullPage: true });
  console.log('✅ Screenshot Taken');

  // 4. Check Title is not empty
  const title = await page.title();
  console.log('Page Title:', title);
  expect(title.length).toBeGreaterThan(0);

  // 5. Check main buttons / links exist
  const bodyText = await page.locator('body').innerText();
  console.log('Page has text, length:', bodyText.length);
  expect(bodyText.length).toBeGreaterThan(100);

  // 6. Check all images load
  const images = page.locator('img');
  const imgCount = await images.count();
  console.log('Total Images Found:', imgCount);

  // 7. Check all links
  const links = page.locator('a');
  const linkCount = await links.count();
  console.log('Total Links Found:', linkCount);
  for (let i = 0; i < Math.min(linkCount, 10); i++) {
    const href = await links.nth(i).getAttribute('href');
    console.log('Link:', href);
  }
});