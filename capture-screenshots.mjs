import { chromium } from 'playwright';

(async () => {
  const browser = await chromium.launch();
  
  // Desktop
  const desktopPage = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await desktopPage.goto('https://nzptechnology-git-cursor-economics-redesign-1411-kevindoyle.vercel.app/economics', { waitUntil: 'networkidle' });
  await desktopPage.screenshot({ path: '/opt/cursor/artifacts/economics-desktop.png', fullPage: true });
  console.log('Desktop screenshot captured');
  
  // Mobile
  const mobilePage = await browser.newPage({ viewport: { width: 375, height: 667 } });
  await mobilePage.goto('https://nzptechnology-git-cursor-economics-redesign-1411-kevindoyle.vercel.app/economics', { waitUntil: 'networkidle' });
  await mobilePage.screenshot({ path: '/opt/cursor/artifacts/economics-mobile.png', fullPage: true });
  console.log('Mobile screenshot captured');
  
  await browser.close();
})();
