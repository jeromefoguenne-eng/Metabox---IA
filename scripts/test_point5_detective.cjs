const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ channel: 'msedge' });
  const page = await browser.newPage({ viewport: { width: 1440, height: 960 } });
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));

  await page.goto('http://localhost:5173', { waitUntil: 'networkidle' });
  const skip = page.getByRole('button', { name: /Passer/i });
  if (await skip.isVisible().catch(() => false)) await skip.click();
  await page.waitForTimeout(400);

  await page.getByText('Ouvrir les modules IA').first().click();
  await page.waitForTimeout(500);

  await page.getByText('réaliser mes recherches').first().click();
  await page.waitForTimeout(500);

  // Étape 3 : Entonnoir de recherche
  await page.getByText('Quel outil ?').first().click();
  await page.waitForTimeout(400);
  await page.screenshot({
    path: 'C:/Users/TrendingPC/.gemini/antigravity/brain/65bbf4ad-fe19-4bd2-8780-ee6d91efae74/sare_ai_point5_funnel.png',
  });

  // Étape 5 : Le Détective des Sources (ouvrir Dossier 2 Hallucination IA + 1 Loupe)
  await page.getByText('Mon petit défi').first().click();
  await page.waitForTimeout(400);
  await page.getByText('Dossier 2').first().click();
  await page.waitForTimeout(300);
  await page.getByText('Loupe 1').first().click();
  await page.waitForTimeout(400);
  await page.screenshot({
    path: 'C:/Users/TrendingPC/.gemini/antigravity/brain/65bbf4ad-fe19-4bd2-8780-ee6d91efae74/sare_ai_point5_detective.png',
  });

  console.log('JS errors:', errors.length, errors);
  await browser.close();
})();
