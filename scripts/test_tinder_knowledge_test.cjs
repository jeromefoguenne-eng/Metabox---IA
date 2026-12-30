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

    const startTestBtn = page.getByText('Je veux tester mes connaissances avec le Tinder des IA').first();
    await startTestBtn.waitFor({ state: 'visible' });
    await startTestBtn.click();

    // Casting : Non-déterminé -> Fille
    await page.getByRole('button', { name: /Non-déterminé/i }).first().click();
    await page.getByRole('button', { name: /Fille/i }).nth(1).click();
    await page.waitForTimeout(250);
    await page.getByRole('button', { name: /Lancer les rencontres au Café Campus/i }).click();
    await page.waitForTimeout(350);
    await page.getByRole('button', { name: /Commencer les rencontres au Café Campus/i }).click();
    await page.waitForTimeout(450);

    // 1. Déclencher volontairement une CINÉMATIQUE DE DÉFAITE (Match avec DeepSeek sur Stage RGPD)
    await page.getByRole('button', { name: /Match avec DeepSeek !/i }).click();
    await page.getByTestId('cinematic-defeat').waitFor({ state: 'visible', timeout: 8000 });
    await page.waitForTimeout(650);
    await page.getByText(/DÉFAITE ! MAUVAIS MATCH AVEC DEEPSEEK/i).waitFor({ state: 'visible' });
    await page.screenshot({ path: `${ARTIFACT_DIR}/tinder_cinematic_01_defeat.png` });

    // Fermer la cinématique de défaite -> Revoir cinématique disponible -> Candidat suivant
    await page.getByRole('button', { name: /Revenir au café/i }).click();
    await page.waitForTimeout(400);
    await page.getByRole('button', { name: /Revoir la cinématique/i }).waitFor({ state: 'visible' });
    await page.getByRole('button', { name: /Candidat IA suivant/i }).click();
    await page.waitForTimeout(350);

    // Passer Grok -> Matcher Copilot -> Justifier -> CINÉMATIQUE DE RÉCOMPENSE
    await page.getByRole('button', { name: /Pas celle-ci… Next !/i }).click();
    await page.waitForTimeout(350);
    await page.getByRole('button', { name: /Match avec Copilot !/i }).click();
    await page.waitForTimeout(350);
    await page.getByText(/Avec mon compte @hech\.be/).click();

    await page.getByTestId('cinematic-reward').waitFor({ state: 'visible', timeout: 8000 });
    await page.waitForTimeout(650);
    await page.getByText('BON MATCH AVEC COPILOT !').waitFor({ state: 'visible' });
    await page.screenshot({ path: `${ARTIFACT_DIR}/tinder_cinematic_02_reward.png` });

    await page.getByRole('button', { name: /Continuer/i }).click();
    await page.waitForTimeout(400);
    await page.getByText(/Match validé avec Copilot/i).waitFor({ state: 'visible' });
    await page.getByRole('button', { name: /Chapitre suivant/i }).click();
    await page.waitForTimeout(400);

    // Chapitres 2 à 5 -> passer les cinématiques de récompense avec "Continuer"
    // Chapitre 2 (NotebookLM)
    await page.getByRole('button', { name: /Pas celle-ci… Next !/i }).click();
    await page.waitForTimeout(300);
    await page.getByRole('button', { name: /Pas celle-ci… Next !/i }).click();
    await page.waitForTimeout(300);
    await page.getByRole('button', { name: /Match avec NotebookLM !/i }).click();
    await page.waitForTimeout(300);
    await page.getByText(/Il répond uniquement à partir des PDF importés/i).click();
    await page.getByRole('button', { name: /Continuer/i }).click();
    await page.waitForTimeout(350);
    await page.getByRole('button', { name: /Chapitre suivant/i }).click();
    await page.waitForTimeout(350);

    // Chapitre 3 (Gemini)
    await page.getByRole('button', { name: /Pas celle-ci… Next !/i }).click();
    await page.waitForTimeout(300);
    await page.getByRole('button', { name: /Match avec Gemini !/i }).click();
    await page.waitForTimeout(300);
    await page.getByText(/Son côté multimodal gratuit/i).click();
    await page.getByRole('button', { name: /Continuer/i }).click();
    await page.waitForTimeout(350);
    await page.getByRole('button', { name: /Chapitre suivant/i }).click();
    await page.waitForTimeout(350);

    // Chapitre 4 (Claude)
    await page.getByRole('button', { name: /Pas celle-ci… Next !/i }).click();
    await page.waitForTimeout(300);
    await page.getByRole('button', { name: /Match avec Claude !/i }).click();
    await page.waitForTimeout(300);
    await page.getByText(/Ne les utiliser que sur des exercices anonymes/i).click();
    await page.getByRole('button', { name: /Continuer/i }).click();
    await page.waitForTimeout(350);
    await page.getByRole('button', { name: /Chapitre suivant/i }).click();
    await page.waitForTimeout(350);

    // Chapitre 5 (Perplexity)
    await page.getByRole('button', { name: /Pas celle-ci… Next !/i }).click();
    await page.waitForTimeout(300);
    await page.getByRole('button', { name: /Match avec Perplexity !/i }).click();
    await page.waitForTimeout(300);
    await page.getByText(/Cliquer sur les liens pour vérifier/i).click();
    await page.getByRole('button', { name: /Continuer/i }).click();
    await page.waitForTimeout(350);
    await page.getByRole('button', { name: /Découvrir l’épilogue & mon bilan/i }).click();
    await page.waitForTimeout(450);

    await page.getByText('Épilogue · Café Campus').waitFor({ state: 'visible' });
    const hasDefeatVoice = loadedVoices.some((u) => u.includes('miss_0_deepseek_girl.mp3'));
    const hasRewardVoice = loadedVoices.some((u) => u.includes('match_0_girl.mp3'));
    console.log('CINEMATICS TEST PASSED! defeatVoice:', hasDefeatVoice, 'rewardVoice:', hasRewardVoice, 'totalVoices:', loadedVoices.length, 'JS errors:', errors.length);
    assert(hasDefeatVoice, 'La voix de défaite miss_0_deepseek_girl.mp3 doit être chargée');
    assert(hasRewardVoice, 'La voix de récompense match_0_girl.mp3 doit être chargée');
    assert.strictEqual(errors.length, 0, `JS errors detected: ${errors.join('; ')}`);
  } finally {
    if (browser) await browser.close();
    preview.kill('SIGTERM');
    try {
      process.kill(-preview.pid);
    } catch (_) {}
  }
})();
