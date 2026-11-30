const { chromium } = require('playwright');
const path = require('path');

(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const page = await browser.newPage();
  const absPath = path.resolve('Rajveersinh Jadeja Portfolio Mockup(1).png');
  const fileUrl = 'file:///' + absPath.split('\\').join('/');
  await page.goto(fileUrl);
  const img = await page.$('img');
  const box = await img.boundingBox();
  console.log('Image dimensions:', box.width, box.height);
  
  await page.setViewportSize({ width: Math.round(box.width), height: 1200 });
  await page.screenshot({
    path: 'C:/Users/RWR2/.gemini/antigravity/brain/6c83eae0-d7fa-4e78-988c-1a571eb11a31/mockup_hero_crop.png',
    clip: { x: 0, y: 0, width: box.width, height: 1200 }
  });
  console.log('Saved mockup_hero_crop.png');
  await browser.close();
})();
