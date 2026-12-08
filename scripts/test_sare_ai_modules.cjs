const { chromium } = require('playwright');
const path = require('path');

const ART = 'C:/Users/TrendingPC/.gemini/antigravity/brain/65bbf4ad-fe19-4bd2-8780-ee6d91efae74';

async function run() {
  const browser = await chromium.launch({
    headless: true,
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  });
  const page = await (await browser.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));

  try {
    await page.goto('http://localhost:5173', { waitUntil: 'networkidle', timeout: 25000 });
    const skip = page.locator('button:has-text("Passer"), button:has-text("Entrer")').first();
    if (await skip.isVisible({ timeout: 3000 }).catch(() => false)) await skip.click();
    await page.waitForTimeout(800);

    // Ouvrir la tuile IA (Tuile 8)
    const iaTile = page.getByText('Tuile 8').first();
    await iaTile.waitFor({ state: 'visible', timeout: 8000 });
    await iaTile.click();
    await page.waitForTimeout(1000);

    // Capture 1 : Accueil GPS des 8 thématiques
    await page.screenshot({ path: path.join(ART, 'sare_ai_01_home.png'), fullPage: false });
    console.log('📸 Capture 1 : sare_ai_01_home.png');

    // Ouvrir la Thématique 4
    await page.locator('text=choisir quelle IA utiliser').first().click();
    await page.waitForTimeout(700);

    // Aller à l'Étape 4 (Comment demander ?)
    await page.locator('button:has-text("Comment demander")').first().click();
    await page.waitForTimeout(700);
    await page.screenshot({ path: path.join(ART, 'sare_ai_02_prompt_builder.png'), fullPage: false });
    console.log('📸 Capture 2 : sare_ai_02_prompt_builder.png');

    // Sauver le prompt dans Mon Carnet IA
    await page.locator('button:has-text("Sauver dans mon Carnet")').first().click();
    await page.waitForTimeout(300);

    // Aller à l'Étape 5 (Mon petit défi)
    await page.locator('button:has-text("Mon petit défi")').first().click();
    await page.waitForTimeout(700);
    await page.screenshot({ path: path.join(ART, 'sare_ai_03_challenge.png'), fullPage: false });
    console.log('📸 Capture 3 : sare_ai_03_challenge.png');

    // Ouvrir Mon Carnet IA
    await page.locator('button:has-text("Mon Carnet IA")').first().click();
    await page.waitForTimeout(600);
    await page.screenshot({ path: path.join(ART, 'sare_ai_04_notebook.png'), fullPage: false });
    console.log('📸 Capture 4 : sare_ai_04_notebook.png');

    console.log('Erreurs JS détectées :', errors.length);
    if (errors.length) console.error(errors);
  } finally {
    await browser.close();
  }
}

run();
