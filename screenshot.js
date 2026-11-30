const playwright = require('@playwright/test');

(async () => {
  const browser = await playwright.chromium.launch();
  const context = await browser.createContext({
    viewport: { width: 1280, height: 720 }
  });
  
  const page = await context.newPage();
  
  // Screenshots na desktop
  await page.goto('https://www.nastezceceskem.cz/', { waitUntil: 'networkidle' });
  await page.screenshot({ path: 'screenshot-home-desktop.png', fullPage: true });
  
  // Screenshots na mobilu
  await context.close();
  
  const mobileContext = await browser.createContext({
    viewport: { width: 375, height: 667 }
  });
  
  const mobilePage = await mobileContext.newPage();
  await mobilePage.goto('https://www.nastezceceskem.cz/', { waitUntil: 'networkidle' });
  await mobilePage.screenshot({ path: 'screenshot-home-mobile.png', fullPage: true });
  
  await mobilePage.goto('https://www.nastezceceskem.cz/itinerar', { waitUntil: 'networkidle' });
  await mobilePage.screenshot({ path: 'screenshot-itinerar-mobile.png', fullPage: true });
  
  await mobileContext.close();
  await browser.close();
  
  console.log('Screenshots created');
})();
