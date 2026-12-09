const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ channel: 'msedge' });
  const page = await browser.newPage({ viewport: { width: 1440, height: 950 } });
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));

  await page.goto('http://localhost:5173', { waitUntil: 'networkidle' });
  const skip = page.getByRole('button', { name: /Passer/i });
  if (await skip.isVisible().catch(() => false)) await skip.click();
  await page.waitForTimeout(400);

  await page.getByText('Tuile 8').first().click();
  await page.waitForTimeout(500);

  await page.getByText('choisir quelle IA utiliser').first().click();
  await page.waitForTimeout(500);

  await page.getByText('Quel outil ?').first().click();
  await page.waitForTimeout(500);
  await page.screenshot({
    path: 'C:/Users/TrendingPC/.gemini/antigravity/brain/65bbf4ad-fe19-4bd2-8780-ee6d91efae74/sare_ai_vending_01_normal.png',
  });

  await page.getByText('Données sensibles / Stage (RGPD)').first().click();
  await page.waitForTimeout(500);
  await page.screenshot({
    path: 'C:/Users/TrendingPC/.gemini/antigravity/brain/65bbf4ad-fe19-4bd2-8780-ee6d91efae74/sare_ai_vending_02_rgpd.png',
  });

  console.log('JS errors:', errors.length, errors);
  await browser.close();
})();
