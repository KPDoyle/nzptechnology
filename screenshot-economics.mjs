import { chromium } from 'playwright';

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  
  await page.goto('http://localhost:5173/economics');
  await page.waitForTimeout(1500);
  
  // Desktop screenshot - hero
  await page.screenshot({ path: '/opt/cursor/artifacts/economics-hero-desktop.png', fullPage: false });
  
  // Desktop screenshot - full page
  await page.screenshot({ path: '/opt/cursor/artifacts/economics-full-desktop.png', fullPage: true });
  
  // Mobile viewport
  await page.setViewportSize({ width: 375, height: 667 });
  await page.goto('http://localhost:5173/economics');
  await page.waitForTimeout(1500);
  
  // Mobile screenshot - hero
  await page.screenshot({ path: '/opt/cursor/artifacts/economics-hero-mobile.png', fullPage: false });
  
  // Scroll to comparison section
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('http://localhost:5173/economics');
  await page.waitForTimeout(1500);
  await page.evaluate(() => {
    const heading = Array.from(document.querySelectorAll('h2')).find(h => h.textContent.includes('A different approach'));
    if (heading) heading.scrollIntoView({ behavior: 'instant', block: 'start' });
  });
  await page.waitForTimeout(500);
  await page.screenshot({ path: '/opt/cursor/artifacts/economics-comparison-desktop.png', fullPage: false });
  
  // Comparison table
  await page.evaluate(() => {
    const heading = Array.from(document.querySelectorAll('.eyebrow')).find(h => h.textContent.includes('Technology and commercial comparison'));
    if (heading) heading.scrollIntoView({ behavior: 'instant', block: 'start' });
  });
  await page.waitForTimeout(500);
  await page.screenshot({ path: '/opt/cursor/artifacts/economics-table-desktop.png', fullPage: false });
  
  // Four pathways section
  await page.evaluate(() => {
    const heading = Array.from(document.querySelectorAll('h2')).find(h => h.textContent.includes('Four commercial pathways'));
    if (heading) heading.scrollIntoView({ behavior: 'instant', block: 'start' });
  });
  await page.waitForTimeout(500);
  await page.screenshot({ path: '/opt/cursor/artifacts/economics-pathways-desktop.png', fullPage: false });
  
  await browser.close();
  console.log('Screenshots saved to /opt/cursor/artifacts/');
})();
