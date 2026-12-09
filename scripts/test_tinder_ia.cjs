const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ channel: 'msedge' });
  const page = await browser.newPage({ viewport: { width: 1440, height: 980 } });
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

  await page.getByText('Mon petit défi').first().click();
  await page.waitForTimeout(600);

  // Ouvrir la question RGPD sur la carte DeepSeek pour montrer l'interactivité
  const rgpdBtn = page.getByText('Poser la question RGPD').first();
  if (await rgpdBtn.isVisible().catch(() => false)) {
    await rgpdBtn.click();
    await page.waitForTimeout(400);
  }

  await page.screenshot({
    path: 'C:/Users/TrendingPC/.gemini/antigravity/brain/65bbf4ad-fe19-4bd2-8780-ee6d91efae74/sare_ai_tinder_01_play.png',
  });

  // Passer en mode Tous les profils (15)
  await page.getByText('Tous les profils (15)').first().click();
  await page.waitForTimeout(500);
  await page.screenshot({
    path: 'C:/Users/TrendingPC/.gemini/antigravity/brain/65bbf4ad-fe19-4bd2-8780-ee6d91efae74/sare_ai_tinder_02_all15.png',
  });

  console.log('JS errors:', errors.length, errors);
  await browser.close();
})();
