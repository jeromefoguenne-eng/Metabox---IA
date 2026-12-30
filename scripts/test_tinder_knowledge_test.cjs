const { chromium } = require('playwright');
const { spawn } = require('child_process');
const assert = require('assert');
const path = require('path');

const ARTIFACT_DIR = 'C:/Users/TrendingPC/.gemini/antigravity/brain/65bbf4ad-fe19-4bd2-8780-ee6d91efae74';

async function waitForServer(url, timeoutMs = 15000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch (_) {}
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error(`Preview server not ready at ${url}`);
}

(async () => {
  const rootDir = path.resolve(__dirname, '..');
  const preview = spawn('npx.cmd', ['vite', 'preview', '--port', '4179', '--strictPort'], {
    cwd: rootDir,
    stdio: 'ignore',
    shell: true,
  });

  let browser;
  try {
    await waitForServer('http://localhost:4179/Metabox---IA/');
    browser = await chromium.launch({ channel: 'msedge' });
    const page = await browser.newPage({ viewport: { width: 1440, height: 960 } });
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));

    await page.goto('http://localhost:4179/Metabox---IA/', { waitUntil: 'networkidle' });
    const skip = page.getByRole('button', { name: /Passer/i });
    if (await skip.isVisible().catch(() => false)) await skip.click();
    await page.waitForTimeout(350);

    await page.getByText('Ouvrir les modules IA').first().click();
    await page.waitForTimeout(450);

    await page.getByText('choisir quelle IA utiliser').first().click();
    await page.waitForTimeout(450);

    // 1. Cliquer sur la nouvelle tuile directe Option A sur m4_start
    const startTestBtn = page.getByText('Je veux tester mes connaissances avec le Tinder des IA (Test final)').first();
    await startTestBtn.waitFor({ state: 'visible' });
    await startTestBtn.click();

    // Attendre que Situation 1 & DeepSeek soient visibles
    await page.getByText('DeepSeek').first().waitFor({ state: 'visible', timeout: 10000 });
    await page.waitForTimeout(300);

    // Vérifier absence de spoilers & présence scène Pixar (<video>) & bouton d'indice
    assert.strictEqual(await page.getByText('Mon point fort').count(), 0, 'Spoiler "Mon point fort" ne doit pas apparaître');
    assert.strictEqual(await page.getByText('Mon Red Flag').count(), 0, 'Spoiler "Mon Red Flag" ne doit pas apparaître');
    const videoCount = await page.locator('video').count();
    const fallbackImgCount = await page.locator('img[src*="tinder-keyframes"]').count();
    console.log('Pixar player elements -> video:', videoCount, 'fallbackImg:', fallbackImgCount);
    assert(videoCount >= 1 || fallbackImgCount >= 1, 'La scène 3D Pixar (<video> ou keyframe) doit être affichée');
    await page.waitForTimeout(450);

    await page.screenshot({ path: `${ARTIFACT_DIR}/tinder_test_01_card_no_spoiler.png` });

    // Situation 1 (RGPD) : Next DeepSeek -> Next Grok -> Match Copilot HECh
    await page.getByRole('button', { name: /Next !/i }).click();
    await page.waitForTimeout(350);
    await page.getByText('Grok (xAI)').first().waitFor({ state: 'visible' });
    await page.getByRole('button', { name: /Next !/i }).click();
    await page.waitForTimeout(350);
    await page.getByText('Microsoft Copilot (HECh 365)').first().waitFor({ state: 'visible' });
    await page.getByRole('button', { name: /C'est un Match !/i }).click();
    await page.waitForTimeout(350);

    // Justification en 1 clic
    await page.getByText('Pourquoi ce choix protège-t-il ton rapport de stage ?').waitFor({ state: 'visible' });
    await page.waitForTimeout(650);
    await page.screenshot({ path: `${ARTIFACT_DIR}/tinder_test_02_justification.png` });
    await page.getByText(/Avec mon compte @hech\.be/).click();
    await page.waitForTimeout(350);
    await page.getByText(/Réflexe RGPD validé/i).waitFor({ state: 'visible' });
    await page.getByRole('button', { name: /Situation suivante/i }).click();
    await page.waitForTimeout(400);

    // Situation 2 (Syllabus PDF) : ouvrir l'indice -> Next ChatGPT -> Next Grok -> Match NotebookLM
    await page.getByText(/Besoin d’un indice/i).click();
    await page.waitForTimeout(250);
    await page.getByText(/carnet de révision gratuit de Google/i).waitFor({ state: 'visible' });
    await page.getByRole('button', { name: /Next !/i }).click();
    await page.waitForTimeout(350);
    await page.getByRole('button', { name: /Next !/i }).click();
    await page.waitForTimeout(350);
    await page.getByText('NotebookLM (Google)').first().waitFor({ state: 'visible' });
    await page.getByRole('button', { name: /C'est un Match !/i }).click();
    await page.waitForTimeout(350);
    await page.getByText(/Il répond uniquement à partir des PDF importés/i).click();
    await page.waitForTimeout(350);
    await page.getByRole('button', { name: /Situation suivante/i }).click();
    await page.waitForTimeout(400);

    // Situation 3 (Photo schéma -> Gemini)
    await page.getByRole('button', { name: /Next !/i }).click(); // Euria -> Gemini
    await page.waitForTimeout(350);
    await page.getByText('Gemini (Google)').first().waitFor({ state: 'visible' });
    await page.getByRole('button', { name: /C'est un Match !/i }).click();
    await page.waitForTimeout(350);
    await page.getByText(/Son côté multimodal gratuit/i).click();
    await page.waitForTimeout(350);
    await page.getByRole('button', { name: /Situation suivante/i }).click();
    await page.waitForTimeout(400);

    // Situation 4 (Maths & Code -> Claude)
    await page.getByRole('button', { name: /Next !/i }).click(); // Meta -> Claude
    await page.waitForTimeout(350);
    await page.getByText('Claude (Anthropic)').first().waitFor({ state: 'visible' });
    await page.getByRole('button', { name: /C'est un Match !/i }).click();
    await page.waitForTimeout(350);
    await page.getByText(/Ne les utiliser que sur des exercices anonymes/i).click();
    await page.waitForTimeout(350);
    await page.getByRole('button', { name: /Situation suivante/i }).click();
    await page.waitForTimeout(400);

    // Situation 5 (Sources web -> Perplexity)
    await page.getByRole('button', { name: /Next !/i }).click(); // NotebookLM -> Perplexity
    await page.waitForTimeout(350);
    await page.getByText('Perplexity').first().waitFor({ state: 'visible' });
    await page.getByRole('button', { name: /C'est un Match !/i }).click();
    await page.waitForTimeout(350);
    await page.getByText(/Cliquer sur les liens pour vérifier/i).click();
    await page.waitForTimeout(350);
    await page.getByRole('button', { name: /Voir mon bilan personnalisé/i }).click();
    await page.waitForTimeout(500);

    // Vérifier le Bilan qualitatif final (zéro score!)
    await page.getByText('Tes réflexes acquis du 1er coup').waitFor({ state: 'visible' });
    await page.getByText(/À consolider tranquillement/i).waitFor({ state: 'visible' });
    const summaryText = await page.locator('main').innerText().catch(async () => await page.locator('body').innerText());
    assert(!/\b\d\s*\/\s*5\b/.test(summaryText), 'Aucun score N/5 ne doit figurer dans le bilan');

    // Tester le bouton "Garder ma trousse idéale dans Mon Carnet IA"
    await page.getByRole('button', { name: /Garder ma trousse idéale/i }).click();
    await page.waitForTimeout(650);
    await page.getByText('Trousse enregistrée dans Mon Carnet IA').waitFor({ state: 'visible' });

    await page.screenshot({ path: `${ARTIFACT_DIR}/tinder_test_03_bilan_final.png` });

    // Tester l'ouverture directe du Mode d'emploi depuis "À consolider"
    await page.getByRole('button', { name: /Mode d’emploi/i }).first().click();
    await page.waitForTimeout(350);
    await page.getByRole('button', { name: /Fermer/i }).first().click().catch(async () => {
      await page.keyboard.press('Escape');
    });

    console.log('ALL ASSERTIONS PASSED! JS errors:', errors.length, errors);
    assert.strictEqual(errors.length, 0, `JS errors detected: ${errors.join('; ')}`);
  } finally {
    if (browser) await browser.close();
    preview.kill('SIGTERM');
    try {
      process.kill(-preview.pid);
    } catch (_) {}
  }
})();
