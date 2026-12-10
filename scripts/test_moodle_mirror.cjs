const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ channel: 'msedge' });
  const page = await browser.newPage({ viewport: { width: 1440, height: 960 } });
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));

  await page.goto('http://localhost:5173', { waitUntil: 'networkidle' });
  const skip = page.getByRole('button', { name: /Passer/i });
  if (await skip.isVisible().catch(() => false)) await skip.click();
  await page.waitForTimeout(500);

  // 1. Accueil restructuré selon Table des Matières (I -> VI + IA)
  await page.screenshot({
    path: 'C:/Users/TrendingPC/.gemini/antigravity/brain/65bbf4ad-fe19-4bd2-8780-ee6d91efae74/moodle_mirror_01_home.png',
  });

  // 2. Partie II : Langagière (Module 2 : Vocabulaire + Quiz interactif)
  await page.getByText('Partie Langagière').first().click();
  await page.waitForTimeout(500);
  await page.getByText('Vocabulaire propre aux consignes').first().click();
  await page.waitForTimeout(500);
  await page.screenshot({
    path: 'C:/Users/TrendingPC/.gemini/antigravity/brain/65bbf4ad-fe19-4bd2-8780-ee6d91efae74/moodle_mirror_02_langagiere.png',
  });

  // 3. Partie IV : Étudiant (Attributions causales Weiner 15 situations)
  await page.getByText('IV. Étudiant').first().click();
  await page.waitForTimeout(500);
  await page.getByText('attributions causales').first().click();
  await page.waitForTimeout(500);
  await page.screenshot({
    path: 'C:/Users/TrendingPC/.gemini/antigravity/brain/65bbf4ad-fe19-4bd2-8780-ee6d91efae74/moodle_mirror_03_etudiant_weiner.png',
  });

  // 4. Partie VI : Ortho'Express
  await page.getByText("VI. Ortho'Express").first().click();
  await page.waitForTimeout(500);
  await page.getByText('3. Accord sujet / verbe').first().click();
  await page.waitForTimeout(500);
  await page.screenshot({
    path: 'C:/Users/TrendingPC/.gemini/antigravity/brain/65bbf4ad-fe19-4bd2-8780-ee6d91efae74/moodle_mirror_04_ortho.png',
  });

  // 5. Module IA (vérifier 100 % intact !)
  await page.getByText('Module IA').first().click();
  await page.waitForTimeout(500);
  await page.screenshot({
    path: 'C:/Users/TrendingPC/.gemini/antigravity/brain/65bbf4ad-fe19-4bd2-8780-ee6d91efae74/moodle_mirror_05_ia_intact.png',
  });

  console.log('JS errors:', errors.length, errors);
  await browser.close();
})();
