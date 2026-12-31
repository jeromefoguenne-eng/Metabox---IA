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

const GAMES_TO_TEST = [
  {
    id: 5,
    tileMatch: /réaliser mes recherches/i,
    choiceMatch: /Le Bureau des Vérités/i,
    enterBtn: /Entrer dans Le Bureau des Vérités/i,
    startBtn: /Ouvrir le premier dossier de recherche/i,
    badOptionBtn: /Valider : Chatbot Express !/i,
    goodOptionBtn: /Valider : Consensus & Mots-Clés !/i,
    justifyText: /interroger de vraies études évaluées par les pairs/i,
    shotName: 'final_game_p5_library.png',
  },
  {
    id: 6,
    tileMatch: /organiser mon temps de travail/i,
    choiceMatch: /Urgences Campus/i,
    enterBtn: /Entrer dans Urgences Campus/i,
    startBtn: /Démarrer la semaine de blocus/i,
    badOptionBtn: /Valider : Planning Robot 10h !/i,
    goodOptionBtn: /Valider : Planning Humain 50\/10 !/i,
    justifyText: /blocs ciblés, du rappel actif/i,
    shotName: 'final_game_p6_blocus.png',
  },
  {
    id: 7,
    tileMatch: /réaliser mes travaux/i,
    choiceMatch: /Le Banc d’Essai du Jury/i,
    enterBtn: /Entrer dans Le Banc d’Essai du Jury/i,
    startBtn: /Entrer sur la scène de soutenance/i,
    badOptionBtn: /Valider : Prompt Rédacteur Fantôme !/i,
    goodOptionBtn: /Valider : Prompt Sparring-Partner !/i,
    justifyText: /débloque la structure sans rédiger/i,
    shotName: 'final_game_p7_jury.png',
  },
  {
    id: 8,
    tileMatch: /évaluer les productions de l’IA|évaluer les productions de l'IA/i,
    choiceMatch: /Le Tribunal V\.E\.R\.I\.F\./i,
    enterBtn: /Entrer dans Le Tribunal V\.E\.R\.I\.F\./i,
    startBtn: /Ouvrir l’audience V\.E\.R\.I\.F\./i,
    badOptionBtn: /Valider : Confiance Aveugle !/i,
    goodOptionBtn: /Valider : Réflexe V\.E\.R\.I\.F\. !/i,
    justifyText: /texte statistiquement probable/i,
    shotName: 'final_game_p8_tribunal.png',
  },
];

(async () => {
  const rootDir = path.resolve(__dirname, '..');
  const preview = spawn('npx.cmd', ['vite', 'preview', '--port', '4180', '--strictPort'], {
    cwd: rootDir,
    stdio: 'ignore',
    shell: true,
  });

  let browser;
  try {
    await waitForServer('http://localhost:4180/Metabox---IA/');
    browser = await chromium.launch({ channel: 'msedge' });
    const page = await browser.newPage({ viewport: { width: 1440, height: 960 } });
    const errors = [];
    const loadedVoices = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('response', (res) => {
      if (res.url().includes('/audio/voices/final_games/') && res.status() < 400) {
        loadedVoices.push(res.url());
      }
    });

    await page.goto('http://localhost:4180/Metabox---IA/', { waitUntil: 'networkidle' });
    const skip = page.getByRole('button', { name: /Passer/i });
    if (await skip.isVisible().catch(() => false)) await skip.click();
    await page.waitForTimeout(300);

    await page.getByText('Ouvrir les modules IA').first().click();
    await page.waitForTimeout(450);

    for (const g of GAMES_TO_TEST) {
      await page.getByText(g.tileMatch).first().click();
      await page.waitForTimeout(400);

      await page.getByText(g.choiceMatch).first().click();
      await page.waitForTimeout(350);

      // Casting -> Entrer -> Prologue -> Situation 1
      await page.getByRole('button', { name: g.enterBtn }).click();
      await page.waitForTimeout(350);
      await page.getByRole('button', { name: g.startBtn }).click();
      await page.waitForTimeout(450);

      // Capture de la scène 3D Pixar + dialogue
      await page.screenshot({ path: `${ARTIFACT_DIR}/${g.shotName}` });

      // Tester la cinématique de DÉFAITE
      await page.getByRole('button', { name: g.badOptionBtn }).click();
      await page.getByTestId('cinematic-defeat').waitFor({ state: 'visible', timeout: 8000 });
      await page.waitForTimeout(350);
      await page.getByRole('button', { name: /Revenir au café/i }).click();
      await page.waitForTimeout(300);
      await page.getByRole('button', { name: /Option suivante/i }).click();
      await page.waitForTimeout(350);

      // Tester la JUSTIFICATION + cinématique de RÉCOMPENSE
      await page.getByRole('button', { name: g.goodOptionBtn }).click();
      await page.waitForTimeout(300);
      await page.getByText(g.justifyText).click();
      await page.getByTestId('cinematic-reward').waitFor({ state: 'visible', timeout: 8000 });
      await page.waitForTimeout(350);
      await page.getByRole('button', { name: /Continuer/i }).click();
      await page.waitForTimeout(300);

      // Revenir aux 8 difficultés pour le jeu suivant
      await page.getByRole('button', { name: /8 difficultés/i }).click();
      await page.waitForTimeout(400);
      console.log(`✅ Point ${g.id} verified!`);
    }

    console.log('ALL 4 FINAL GAMES (POINTS 5-8) PASSED! Voices loaded:', loadedVoices.length, 'JS errors:', errors.length);
    assert(loadedVoices.length >= 4, 'Des voix MP3 Edge-TTS des Points 5-8 doivent être chargées');
    assert.strictEqual(errors.length, 0, `JS errors detected: ${errors.join('; ')}`);
  } finally {
    if (browser) await browser.close();
    preview.kill('SIGTERM');
    try {
      process.kill(-preview.pid);
    } catch (_) {}
  }
})();
