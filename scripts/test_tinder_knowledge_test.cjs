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

    // Cliquer sur le Visual Novel Option A sur m4_start
    const startTestBtn = page.getByText(/Tinder des IA \(Visual Novel\)/i).first();
    await startTestBtn.waitFor({ state: 'visible' });
    await startTestBtn.click();

    // 1. Prologue Visual Novel (Léa & Léo)
    await page.getByText('Prologue · Rencontre au Café Campus').waitFor({ state: 'visible', timeout: 10000 });
    await page.waitForTimeout(500);
    assert((await page.locator('video').count()) >= 1, 'La scène 3D Pixar <video> du Prologue doit être affichée');
    await page.screenshot({ path: `${ARTIFACT_DIR}/tinder_vn_01_prologue.png` });

    await page.getByRole('button', { name: /S’asseoir en face de Léo/i }).click();
    await page.waitForTimeout(500);

    // 2. Chapitre 1 (RGPD) : vérifier questions intégrées dans la fenêtre + aucun spoiler
    await page.getByText('Réflexion intérieure de Léa').waitFor({ state: 'visible' });
    await page.getByText(/Ce que Léa se demande/i).waitFor({ state: 'visible' });
    assert.strictEqual(await page.getByText('Mon point fort').count(), 0, 'Spoiler "Mon point fort" interdit');
    assert.strictEqual(await page.getByText('Mon Red Flag').count(), 0, 'Spoiler "Mon Red Flag" interdit');
    await page.getByText('Léo · DeepSeek').first().waitFor({ state: 'visible' });
    await page.screenshot({ path: `${ARTIFACT_DIR}/tinder_vn_02_dialogue.png` });

    // Next DeepSeek -> Next Grok -> Match Copilot HECh
    await page.getByRole('button', { name: /Pas celui-là… Next !/i }).click();
    await page.waitForTimeout(450);
    await page.getByText('Léo · Grok (xAI)').first().waitFor({ state: 'visible' });
    await page.getByRole('button', { name: /Pas celui-là… Next !/i }).click();
    await page.waitForTimeout(450);
    await page.getByText('Léo · Microsoft Copilot').first().waitFor({ state: 'visible' });
    await page.getByRole('button', { name: /C’est toi qu’il me faut !/i }).click();
    await page.waitForTimeout(600);

    // Justification intégrée comme réplique Visual Novel de Léa
    await page.getByText(/Que répond Léa/i).waitFor({ state: 'visible' });
    await page.screenshot({ path: `${ARTIFACT_DIR}/tinder_vn_03_justification.png` });
    await page.getByText(/Avec mon compte @hech\.be/).click();
    await page.waitForTimeout(450);
    await page.getByText(/Match confirmé/i).waitFor({ state: 'visible' });
    await page.getByRole('button', { name: /Chapitre suivant/i }).click();
    await page.waitForTimeout(500);

    // Chapitre 2 : La révélation + Indice (intuition de Léa) -> Next ChatGPT -> Next Grok -> Match NotebookLM
    await page.getByText(/Tu es une IA/i).first().waitFor({ state: 'visible' });
    await page.getByRole('button', { name: /Suivre l’intuition de Léa/i }).click();
    await page.waitForTimeout(300);
    await page.getByText(/carnet gratuit de Google/i).waitFor({ state: 'visible' });
    await page.getByRole('button', { name: /Pas celui-là… Next !/i }).click();
    await page.waitForTimeout(400);
    await page.getByRole('button', { name: /Pas celui-là… Next !/i }).click();
    await page.waitForTimeout(400);
    await page.getByText('Léo · NotebookLM').first().waitFor({ state: 'visible' });
    await page.getByRole('button', { name: /C’est toi qu’il me faut !/i }).click();
    await page.waitForTimeout(450);
    await page.getByText(/Il répond uniquement à partir des PDF importés/i).click();
    await page.waitForTimeout(400);
    await page.getByRole('button', { name: /Chapitre suivant/i }).click();
    await page.waitForTimeout(450);

    // Chapitre 3 (Photo schéma -> Gemini)
    await page.getByRole('button', { name: /Pas celui-là… Next !/i }).click();
    await page.waitForTimeout(400);
    await page.getByRole('button', { name: /C’est toi qu’il me faut !/i }).click();
    await page.waitForTimeout(450);
    await page.getByText(/Son côté multimodal gratuit/i).click();
    await page.waitForTimeout(400);
    await page.getByRole('button', { name: /Chapitre suivant/i }).click();
    await page.waitForTimeout(450);

    // Chapitre 4 (Maths & Code -> Claude)
    await page.getByRole('button', { name: /Pas celui-là… Next !/i }).click();
    await page.waitForTimeout(400);
    await page.getByRole('button', { name: /C’est toi qu’il me faut !/i }).click();
    await page.waitForTimeout(450);
    await page.getByText(/Ne les utiliser que sur des exercices anonymes/i).click();
    await page.waitForTimeout(400);
    await page.getByRole('button', { name: /Chapitre suivant/i }).click();
    await page.waitForTimeout(450);

    // Chapitre 5 (Sources web -> Perplexity)
    await page.getByRole('button', { name: /Pas celui-là… Next !/i }).click();
    await page.waitForTimeout(400);
    await page.getByRole('button', { name: /C’est toi qu’il me faut !/i }).click();
    await page.waitForTimeout(450);
    await page.getByText(/Cliquer sur les liens pour vérifier/i).click();
    await page.waitForTimeout(400);
    await page.getByRole('button', { name: /Découvrir l’épilogue & mon bilan/i }).click();
    await page.waitForTimeout(650);

    // Épilogue & Bilan qualitatif sans score
    await page.getByText('Épilogue · Café Campus').waitFor({ state: 'visible' });
    await page.getByText('Réflexes acquis du 1er coup').waitFor({ state: 'visible' });
    await page.getByText(/À garder en pense-bête/i).waitFor({ state: 'visible' });
    const summaryText = await page.locator('main').innerText().catch(async () => await page.locator('body').innerText());
    assert(!/\b\d\s*\/\s*5\b/.test(summaryText), 'Aucun score N/5 ne doit figurer dans le bilan');

    await page.getByRole('button', { name: /Garder ma trousse idéale/i }).click();
    await page.waitForTimeout(450);
    await page.getByText('Trousse enregistrée dans Mon Carnet IA').waitFor({ state: 'visible' });
    await page.screenshot({ path: `${ARTIFACT_DIR}/tinder_vn_04_epilogue.png` });

    // Mode d'emploi direct depuis Épilogue
    await page.getByRole('button', { name: /Mode d’emploi/i }).first().click();
    await page.waitForTimeout(350);
    await page.getByRole('button', { name: /Fermer/i }).first().click().catch(async () => {
      await page.keyboard.press('Escape');
    });

    console.log('VISUAL NOVEL TEST PASSED! JS errors:', errors.length, errors);
    assert.strictEqual(errors.length, 0, `JS errors detected: ${errors.join('; ')}`);
  } finally {
    if (browser) await browser.close();
    preview.kill('SIGTERM');
    try {
      process.kill(-preview.pid);
    } catch (_) {}
  }
})();
