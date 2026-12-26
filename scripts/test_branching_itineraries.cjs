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

  // Module 4 : écran de départ (choix d'itinéraire)
  await page.getByText('choisir quelle IA utiliser').first().click();
  await page.waitForTimeout(450);
  await page.screenshot({
    path: 'C:/Users/TrendingPC/.gemini/antigravity/brain/65bbf4ad-fe19-4bd2-8780-ee6d91efae74/branching_01_m4_start.png',
  });

  // Clic Itinéraire 1 -> Étape 2 -> Choix Tinder des IA -> Étape 4 Tinder simplifié
  await page.getByText('Je ne sais pas quelle IA choisir').first().click();
  await page.waitForTimeout(400);
  await page.getByText('Choisir comment explorer ces outils').first().click();
  await page.waitForTimeout(400);
  await page.getByText('Jouer au Tinder des IA').first().click();
  await page.waitForTimeout(600);
  await page.screenshot({
    path: 'C:/Users/TrendingPC/.gemini/antigravity/brain/65bbf4ad-fe19-4bd2-8780-ee6d91efae74/branching_02_m4_tinder_simple.png',
  });

  // Retour aux 8 difficultés -> Module 5 -> Itinéraire 2 -> Détective des Sources
  await page.getByText('8 difficultés').first().click();
  await page.waitForTimeout(400);
  await page.getByText('réaliser mes recherches').first().click();
  await page.waitForTimeout(450);
  await page.getByText("J’ai déjà trouvé des articles ou des PDF").first().click();
  await page.waitForTimeout(400);
  await page.getByText('Trier 3 sources dans le Détective des Sources').first().click();
  await page.waitForTimeout(500);
  await page.screenshot({
    path: 'C:/Users/TrendingPC/.gemini/antigravity/brain/65bbf4ad-fe19-4bd2-8780-ee6d91efae74/branching_03_m5_detective_simple.png',
  });

  console.log('JS errors:', errors.length, errors);
  await browser.close();
})();
