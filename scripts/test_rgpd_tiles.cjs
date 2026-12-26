const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ channel: 'msedge' });
  const page = await browser.newPage({ viewport: { width: 1440, height: 1100 } });
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));

  await page.goto('http://localhost:5173', { waitUntil: 'networkidle' });
  const skip = page.getByRole('button', { name: /Passer/i });
  if (await skip.isVisible().catch(() => false)) await skip.click();
  await page.waitForTimeout(400);

  await page.getByText('Ouvrir les modules IA').first().click();
  await page.waitForTimeout(500);

  await page.getByText('choisir quelle IA utiliser').first().click();
  await page.waitForTimeout(500);

  // Clic Itinéraire 2 : RGPD
  await page.getByText('rapport de stage ou des infos privées').first().click();
  await page.waitForTimeout(500);

  // Cliquer sur chacune des 3 tuiles pour afficher les explications + liens
  await page.getByText('Bouclier HECh inclus').first().click();
  await page.waitForTimeout(250);
  await page.getByText('Bouclier Suisse gratuit').first().click();
  await page.waitForTimeout(250);
  await page.getByText('Versions gratuites publiques').first().click();
  await page.waitForTimeout(500);

  await page.screenshot({
    path: 'C:/Users/TrendingPC/.gemini/antigravity/brain/65bbf4ad-fe19-4bd2-8780-ee6d91efae74/sare_ai_rgpd_3tiles.png',
    fullPage: true,
  });

  console.log('JS errors:', errors.length, errors);
  await browser.close();
})();
