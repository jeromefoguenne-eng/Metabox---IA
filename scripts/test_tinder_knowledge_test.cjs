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
    const loadedVoices = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('response', (res) => {
      if (res.url().includes('/audio/voices/tinder_vn/') && res.status() < 400) {
        loadedVoices.push(res.url());
      }
    });

    await page.goto('http://localhost:4179/Metabox---IA/', { waitUntil: 'networkidle' });
    const skip = page.getByRole('button', { name: /Passer/i });
    if (await skip.isVisible().catch(() => false)) await skip.click();
    await page.waitForTimeout(350);

    await page.getByText('Ouvrir les modules IA').first().click();
    await page.waitForTimeout(450);

    await page.getByText('choisir quelle IA utiliser').first().click();
    await page.waitForTimeout(450);

    const startTestBtn = page.getByText(/Tinder des IA \(Visual Novel\)/i).first();
    await startTestBtn.waitFor({ state: 'visible' });
    await startTestBtn.click();

    // 1. Écran de Casting : Non-déterminé -> Fille
    await page.getByText('1. Qui es-tu ?').waitFor({ state: 'visible', timeout: 10000 });
    await page.getByText('2. Qui recherches-tu ?').waitFor({ state: 'visible' });

    await page.getByRole('button', { name: /Non-déterminé/i }).first().click();
    await page.getByRole('button', { name: /Fille/i }).nth(1).click();
    await page.waitForTimeout(400);

    assert((await page.locator('img[src*="avatar_nb_pixar.jpg"]').count()) >= 1, 'Avatar NB utilisateur requis');
    assert((await page.locator('img[src*="avatar_llm_fille_pixar.jpg"]').count()) >= 1, 'Avatar Fille LLM requis');
    await page.screenshot({ path: `${ARTIFACT_DIR}/tinder_cast_01_casting.png` });

    await page.getByRole('button', { name: /Lancer les rencontres au Café Campus/i }).click();
    await page.waitForTimeout(450);

    // 2. Prologue genré (Ce qu'iel se demande)
    await page.getByText('Ce qu’iel se demande').waitFor({ state: 'visible' });
    await page.getByRole('button', { name: /Commencer les rencontres au Café Campus/i }).click();
    await page.waitForTimeout(500);

    // 3. Chapitre 1 : prénom du candidat = nom du LLM (DeepSeek), accord féminin ("celle-ci"), pas de spoilers
    await page.getByText('DeepSeek · Candidate IA').first().waitFor({ state: 'visible' });
    await page.getByRole('button', { name: /Pas celle-ci… Next !/i }).waitFor({ state: 'visible' });
    assert.strictEqual(await page.getByText('Mon point fort').count(), 0, 'Spoiler interdit');
    assert.strictEqual(await page.getByText('Mon Red Flag').count(), 0, 'Spoiler interdit');
    await page.screenshot({ path: `${ARTIFACT_DIR}/tinder_cast_02_dialogue_llm.png` });

    // Next DeepSeek -> Next Grok -> Match Copilot
    await page.getByRole('button', { name: /Pas celle-ci… Next !/i }).click();
    await page.waitForTimeout(400);
    await page.getByText('Grok · Candidate IA').first().waitFor({ state: 'visible' });
    await page.getByRole('button', { name: /Pas celle-ci… Next !/i }).click();
    await page.waitForTimeout(400);
    await page.getByText('Copilot · Candidate IA').first().waitFor({ state: 'visible' });
    await page.getByRole('button', { name: /Match avec Copilot !/i }).click();
    await page.waitForTimeout(450);

    // Justification obligatoire sur Match
    await page.getByText(/Quelle justification donnes-tu/i).waitFor({ state: 'visible' });
    await page.getByText(/Avec mon compte @hech\.be/).click();
    await page.waitForTimeout(550);
    await page.getByText(/Match validé avec Copilot/i).waitFor({ state: 'visible' });
    await page.getByText(/Justification du Match/i).waitFor({ state: 'visible' });
    await page.screenshot({ path: `${ARTIFACT_DIR}/tinder_cast_03_match_justified.png` });

    await page.getByRole('button', { name: /Chapitre suivant/i }).click();
    await page.waitForTimeout(450);

    // Chapitre 2 (avec indice -> À garder en pense-bête)
    await page.getByRole('button', { name: /Suivre ton intuition/i }).click();
    await page.waitForTimeout(250);
    await page.getByRole('button', { name: /Pas celle-ci… Next !/i }).click();
    await page.waitForTimeout(350);
    await page.getByRole('button', { name: /Pas celle-ci… Next !/i }).click();
    await page.waitForTimeout(350);
    await page.getByRole('button', { name: /Match avec NotebookLM !/i }).click();
    await page.waitForTimeout(400);
    await page.getByText(/Il répond uniquement à partir des PDF importés/i).click();
    await page.waitForTimeout(400);
    await page.getByRole('button', { name: /Chapitre suivant/i }).click();
    await page.waitForTimeout(400);

    // Chapitre 3 (Gemini)
    await page.getByRole('button', { name: /Pas celle-ci… Next !/i }).click();
    await page.waitForTimeout(350);
    await page.getByRole('button', { name: /Match avec Gemini !/i }).click();
    await page.waitForTimeout(400);
    await page.getByText(/Son côté multimodal gratuit/i).click();
    await page.waitForTimeout(400);
    await page.getByRole('button', { name: /Chapitre suivant/i }).click();
    await page.waitForTimeout(400);

    // Chapitre 4 (Claude)
    await page.getByRole('button', { name: /Pas celle-ci… Next !/i }).click();
    await page.waitForTimeout(350);
    await page.getByRole('button', { name: /Match avec Claude !/i }).click();
    await page.waitForTimeout(400);
    await page.getByText(/Ne les utiliser que sur des exercices anonymes/i).click();
    await page.waitForTimeout(400);
    await page.getByRole('button', { name: /Chapitre suivant/i }).click();
    await page.waitForTimeout(400);

    // Chapitre 5 (Perplexity)
    await page.getByRole('button', { name: /Pas celle-ci… Next !/i }).click();
    await page.waitForTimeout(350);
    await page.getByRole('button', { name: /Match avec Perplexity !/i }).click();
    await page.waitForTimeout(400);
    await page.getByText(/Cliquer sur les liens pour vérifier/i).click();
    await page.waitForTimeout(400);
    await page.getByRole('button', { name: /Découvrir l’épilogue & mon bilan/i }).click();
    await page.waitForTimeout(600);

    // Épilogue + Bilan sans score + vérifier qu'au moins des voix MP3 ont été chargées
    await page.getByText('Épilogue · Café Campus').waitFor({ state: 'visible' });
    await page.getByText('Réflexes acquis du 1er coup').waitFor({ state: 'visible' });
    await page.screenshot({ path: `${ARTIFACT_DIR}/tinder_cast_04_epilogue.png` });

    console.log('CASTING + VOICES + LLM NAMES TEST PASSED! Voices loaded:', loadedVoices.length, 'JS errors:', errors.length);
    assert(loadedVoices.length >= 1, 'Des voix MP3 Edge-TTS doivent être chargées pendant la partie');
    assert.strictEqual(errors.length, 0, `JS errors detected: ${errors.join('; ')}`);
  } finally {
    if (browser) await browser.close();
    preview.kill('SIGTERM');
    try {
      process.kill(-preview.pid);
    } catch (_) {}
  }
})();
