import React, { useState } from 'react';
import { CheckCircle2, XCircle, Trophy, RotateCcw, Sparkles, Copy, Check, ShieldAlert, ArrowRight } from 'lucide-react';
import confetti from 'canvas-confetti';
import { sounds } from '../../utils/soundEffects';

// =========================================================================
// DÉFI 4 : LE SPEED-DATING DES IA (« C'est un Match ! » — 5 situations HECh)
// =========================================================================
function MatchIaChallenge({ darkMode, onComplete }) {
  const scenarios = [
    {
      q: "Je dois relire et améliorer mon rapport de stage (en entreprise, en clinique ou en institution) qui contient des informations confidentielles.",
      options: ['Microsoft Copilot (HECh 365) / Euria', 'DeepSeek', 'Kimi', 'Perplexity'],
      answer: 'Microsoft Copilot (HECh 365) / Euria',
      why: "💚 C'est un Match RGPD ! Ton compte HECh 365 inclut Microsoft Copilot (données protégées) et Euria (Suisse, Infomaniak) garantit la confidentialité sans entraînement sur tes textes. Évite les outils hors UE pour des données de stage !",
    },
    {
      q: "J'ai pris en photo un schéma complexe au tableau (agronomie, économie ou sciences) et je veux que l'IA l'analyse et me l'explique étape par étape.",
      options: ['Gemini (Google)', 'NotebookLM', 'Perplexity', 'Euria'],
      answer: 'Gemini (Google)',
      why: "💚 C'est un Match Multimodal ! Gemini excelle gratuitement pour lire des photos de notes manuscrites, décrypter des schémas/images et même générer des visuels.",
    },
    {
      q: "Je bloque sur un exercice de statistiques, une démonstration de maths ou un script informatique (sans aucune donnée privée) et je veux une aide gratuite très poussée.",
      options: ['Claude / DeepSeek (gratuit)', 'NotebookLM', 'Perplexity', 'Euria'],
      answer: 'Claude / DeepSeek (gratuit)',
      why: "💚 C'est un Match Sciences & Code ! Claude est redoutable pour le code et les graphiques interactifs, et DeepSeek / Qwen offrent un raisonnement mathématique gratuit très puissant (parfait tant qu'il n'y a aucune donnée personnelle).",
    },
    {
      q: "Je veux réviser uniquement à partir de mon syllabus PDF de 90 pages (droit, comptabilité, biologie…) sans que l'IA n'invente des infos hors cours.",
      options: ['NotebookLM', 'ChatGPT', 'DeepSeek', 'Gemini'],
      answer: 'NotebookLM',
      why: "💚 C'est un Match Syllabus ! NotebookLM travaille exclusivement sur TES propres PDF importés et peut même créer un podcast audio de révision 100 % fidèle au cours.",
    },
    {
      q: "Je cherche 3 chiffres récents (2025–2026) sur l'économie belge ou la transition agricole avec les liens cliquables des sources officielles.",
      options: ['Perplexity', 'NotebookLM', 'ChatGPT', 'DeepSeek'],
      answer: 'Perplexity',
      why: "💚 C'est un Match Sources ! Perplexity explore le web en temps réel et affiche des numéros de sources cliquables derrière chaque phrase pour tout vérifier.",
    },
  ];

  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const cur = scenarios[idx];

  const handlePick = (opt) => {
    if (picked) return;
    setPicked(opt);
    if (opt === cur.answer) {
      setScore((s) => s + 1);
      sounds.playSuccess();
    } else {
      sounds.playPop();
    }
  };

  const handleNext = () => {
    if (idx + 1 < scenarios.length) {
      setIdx((i) => i + 1);
      setPicked(null);
    } else {
      setDone(true);
      confetti({ particleCount: 70, spread: 70, origin: { y: 0.65 } });
      onComplete();
    }
  };

  if (done) {
    return (
      <ChallengeSuccessCard
        darkMode={darkMode}
        title="Entraînement terminé !"
        message="Tu connais maintenant les réflexes clés pour choisir la bonne IA gratuite selon ton besoin étudiant."
        onRestart={() => { setIdx(0); setPicked(null); setDone(false); }}
      />
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-xs font-bold text-indigo-500">
        <span>Situation {idx + 1} / {scenarios.length}</span>
        <span>Entraînement libre</span>
      </div>
      <div className={`p-4 rounded-2xl border font-bold text-sm sm:text-base ${darkMode ? 'bg-slate-900 border-slate-700' : 'bg-indigo-50/60 border-indigo-200 text-slate-800'}`}>
        « {cur.q} »
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {cur.options.map((opt) => {
          const isCorrect = opt === cur.answer;
          const isPicked = picked === opt;
          let cls = darkMode ? 'bg-slate-800 border-slate-700 hover:border-indigo-400' : 'bg-white border-slate-200 hover:border-indigo-400';
          if (picked) {
            if (isCorrect) cls = 'bg-emerald-500/15 border-emerald-500 text-emerald-700 dark:text-emerald-300';
            else if (isPicked) cls = 'bg-rose-500/15 border-rose-500 text-rose-700 dark:text-rose-300';
            else cls = 'opacity-50 ' + cls;
          }
          return (
            <button
              key={opt}
              type="button"
              onClick={() => handlePick(opt)}
              disabled={!!picked}
              className={`p-3.5 rounded-xl border text-left font-bold text-sm transition flex items-center justify-between cursor-pointer ${cls}`}
            >
              <span>{opt}</span>
              {picked && isCorrect && <CheckCircle2 className="w-4 h-4 text-emerald-500" />}
              {picked && isPicked && !isCorrect && <XCircle className="w-4 h-4 text-rose-500" />}
            </button>
          );
        })}
      </div>
      {picked && (
        <div className={`p-4 rounded-xl border text-xs sm:text-sm ${darkMode ? 'bg-slate-800 border-slate-700 text-slate-200' : 'bg-slate-50 border-slate-200 text-slate-700'}`}>
          <p className="font-medium">💡 {cur.why}</p>
          <button
            type="button"
            onClick={handleNext}
            className="mt-3 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
          >
            {idx + 1 < scenarios.length ? 'Situation suivante' : 'Valider mon défi'} <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}

// =========================================================================
// DÉFI 5 : DÉTECTIVE DES SOURCES (Fiable / Fragile / Hallucinée)
// =========================================================================
function DetectiveSourcesChallenge({ darkMode, onComplete }) {
  const sources = [
    {
      id: 's1',
      citation: "Dupont, M., & Lambert, S. (2023). Sommeil et réussite académique en première année de Haute École. Revue Francophone de Pédagogie Universitaire, 14(2), 45–62. DOI vérifié et PDF lu.",
      correct: 'fiable',
      explain: "Article récent, auteurs identifiés, revue scientifique, DOI vérifié et texte réellement consulté : 100 % solide !",
    },
    {
      id: 's2',
      citation: "Article de blog « SuperMémoire-Astuces.fr » (sans auteur ni date) : « 5 secrets miracles pour réussir tous vos examens sans dormir ».",
      correct: 'fragile',
      explain: "Aucun auteur, aucune date, site commercial non scientifique : à ne pas citer comme source académique.",
    },
    {
      id: 's3',
      citation: "Einstein, A., & Piaget, J. (2024). L'usage de ChatGPT chez les étudiants belges. Journal International de Neuro-Blocus, 99(4), 102–118. (Lien introuvable sur Google Scholar).",
      correct: 'inventee',
      explain: "Hallucination typique d'IA ! Auteurs décédés avec date 2024, revue inexistante et lien introuvable : à rejeter absolument.",
    },
  ];

  const [choices, setChoices] = useState({});
  const [checked, setChecked] = useState(false);

  const allSelected = sources.every((s) => choices[s.id]);
  const correctCount = sources.filter((s) => choices[s.id] === s.correct).length;

  const handleValidate = () => {
    setChecked(true);
    if (correctCount === sources.length) {
      sounds.playSuccess();
      confetti({ particleCount: 70, spread: 70, origin: { y: 0.65 } });
      onComplete();
    } else {
      sounds.playPop();
    }
  };

  return (
    <div className="space-y-4">
      <p className={`text-xs sm:text-sm ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
        Classe chaque source générée lors d'une recherche : <strong>Fiable</strong>, <strong>Fragile (non académique)</strong> ou <strong>Inventée par l'IA</strong>.
      </p>
      {sources.map((s) => (
        <div key={s.id} className={`p-4 rounded-2xl border space-y-3 ${darkMode ? 'bg-slate-900 border-slate-700' : 'bg-white border-slate-200'}`}>
          <p className="text-xs sm:text-sm font-medium italic">« {s.citation} »</p>
          <div className="flex flex-wrap gap-2">
            {[
              { k: 'fiable', label: '✅ Source fiable' },
              { k: 'fragile', label: '⚠️ Source fragile' },
              { k: 'inventee', label: '🚨 Inventée (Hallucination)' },
            ].map((btn) => {
              const active = choices[s.id] === btn.k;
              return (
                <button
                  key={btn.k}
                  type="button"
                  onClick={() => { sounds.playPop(); setChoices((p) => ({ ...p, [s.id]: btn.k })); setChecked(false); }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                    active
                      ? 'bg-indigo-600 border-indigo-600 text-white'
                      : darkMode ? 'bg-slate-800 border-slate-700 text-slate-300' : 'bg-slate-50 border-slate-200 text-slate-700'
                  }`}
                >
                  {btn.label}
                </button>
              );
            })}
          </div>
          {checked && (
            <div className={`text-xs p-2.5 rounded-xl font-medium ${
              choices[s.id] === s.correct
                ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                : 'bg-rose-500/15 text-rose-700 dark:text-rose-300'
            }`}>
              {choices[s.id] === s.correct ? '✅ Exact ! ' : '❌ Pas tout à fait : '}
              {s.explain}
            </div>
          )}
        </div>
      ))}
      <div className="flex items-center justify-between pt-2">
        {checked && correctCount === sources.length ? (
          <div className="text-sm font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-2">
            <Trophy className="w-5 h-5" /> 3/3 ! Badge « Détective des Sources » débloqué !
          </div>
        ) : (
          <button
            type="button"
            disabled={!allSelected}
            onClick={handleValidate}
            className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 text-white text-xs sm:text-sm font-bold cursor-pointer transition"
          >
            Vérifier mon enquête
          </button>
        )}
      </div>
    </div>
  );
}

// =========================================================================
// DÉFI 6 : MISSION BLOCUS EXPRESS (Diagnostic planning piégé + générateur)
// =========================================================================
function BlocusExpressChallenge({ darkMode, onComplete }) {
  const flaws = [
    { id: 'f1', label: "Étudier 9 heures d'affilée sans aucune pause ni marge tampon", isFlaw: true },
    { id: 'f2', label: "Alterner des blocs de 45 min d'étude et 10 min de pause", isFlaw: false },
    { id: 'f3', label: "Mettre les matières les plus difficiles à 23h30 après une journée chargée", isFlaw: true },
    { id: 'f4', label: "Garder le dimanche après-midi libre pour rattraper un imprévu ou se reposer", isFlaw: false },
  ];
  const [selected, setSelected] = useState([]);
  const [validated, setValidated] = useState(false);

  const toggle = (id) => {
    sounds.playPop();
    setValidated(false);
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const isPerfect =
    selected.length === 2 && selected.includes('f1') && selected.includes('f3');

  const handleCheck = () => {
    setValidated(true);
    if (isPerfect) {
      sounds.playSuccess();
      confetti({ particleCount: 70, spread: 70, origin: { y: 0.65 } });
      onComplete();
    } else {
      sounds.playPop();
    }
  };

  return (
    <div className="space-y-4">
      <p className={`text-xs sm:text-sm ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
        Un étudiant a demandé un planning de blocus à une IA. <strong>Sélectionne les 2 erreurs</strong> qui vont le faire décrocher dès le 3e jour :
      </p>
      <div className="grid grid-cols-1 gap-2.5">
        {flaws.map((item) => {
          const active = selected.includes(item.id);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => toggle(item.id)}
              className={`p-3.5 rounded-xl border text-left text-xs sm:text-sm font-semibold transition flex items-center justify-between cursor-pointer ${
                active
                  ? 'bg-amber-500/15 border-amber-500 text-amber-800 dark:text-amber-200'
                  : darkMode ? 'bg-slate-900 border-slate-700 text-slate-200' : 'bg-white border-slate-200 text-slate-700'
              }`}
            >
              <span>{item.label}</span>
              <span className={`w-5 h-5 rounded-md border flex items-center justify-center text-xs ${active ? 'bg-amber-500 border-amber-500 text-white' : 'border-slate-400'}`}>
                {active ? '✓' : ''}
              </span>
            </button>
          );
        })}
      </div>
      {validated && (
        <div className={`p-3.5 rounded-xl text-xs sm:text-sm font-medium ${
          isPerfect
            ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
            : 'bg-rose-500/15 text-rose-700 dark:text-rose-300'
        }`}>
          {isPerfect
            ? "🏆 Parfait ! Un bon planning de blocus prévoit toujours des pauses, une marge tampon et place les matières dures quand ton cerveau est frais. Badge « Maître du Temps » débloqué !"
            : "💡 Indice : repère les 2 habitudes épuisantes (9h non-stop sans pause + matières difficiles tard le soir)."}
        </div>
      )}
      {!(validated && isPerfect) && (
        <button
          type="button"
          onClick={handleCheck}
          disabled={selected.length === 0}
          className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 text-white text-xs sm:text-sm font-bold cursor-pointer"
        >
          Vérifier les 2 erreurs
        </button>
      )}
    </div>
  );
}

// =========================================================================
// DÉFI 7 : DU BROUILLON AU TRAVAIL PRO (Répare le prompt + Choix de slide)
// =========================================================================
function BrouillonProChallenge({ darkMode, onComplete }) {
  const [step, setStep] = useState(1);
  const [promptChoice, setPromptChoice] = useState(null);
  const [slideChoice, setSlideChoice] = useState(null);

  const handleSlidePick = (choice) => {
    setSlideChoice(choice);
    if (choice === 'B') {
      sounds.playSuccess();
      confetti({ particleCount: 70, spread: 70, origin: { y: 0.65 } });
      onComplete();
    } else {
      sounds.playPop();
    }
  };

  return (
    <div className="space-y-4">
      {step === 1 ? (
        <>
          <div className="text-xs font-bold text-indigo-500">Manche 1 / 2 — Choisis le prompt éthique et efficace</div>
          <p className={`text-sm font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
            Tu dois rédiger un travail de 4 pages sur le décrochage scolaire. Quel prompt te fait vraiment progresser sans plagier ?
          </p>
          <div className="space-y-2.5">
            {[
              { id: 'A', text: "« Rédige mon travail de 4 pages sur le décrochage scolaire avec une intro et une conclusion. »", ok: false },
              { id: 'B', text: "« Ne rédige pas le texte. Propose-moi 2 plans en 3 parties et 3 questions pour m'aider à formuler mon propre angle. »", ok: true },
            ].map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  setPromptChoice(opt.id);
                  if (opt.ok) sounds.playSuccess(); else sounds.playPop();
                }}
                className={`w-full p-4 rounded-xl border text-left text-xs sm:text-sm font-medium transition cursor-pointer ${
                  promptChoice === opt.id
                    ? opt.ok ? 'bg-emerald-500/15 border-emerald-500' : 'bg-rose-500/15 border-rose-500'
                    : darkMode ? 'bg-slate-900 border-slate-700' : 'bg-white border-slate-200'
                }`}
              >
                {opt.text}
              </button>
            ))}
          </div>
          {promptChoice && (
            <div className="flex items-center justify-between gap-3 pt-1">
              <p className="text-xs font-medium">
                {promptChoice === 'B'
                  ? "✅ Excellent réflexe ! Tu gardes la main sur la rédaction et tu maîtriseras ton oral."
                  : "❌ Attention : faire rédiger le texte entier est du plagiat et ne t'aide pas à maîtriser le sujet."}
              </p>
              {promptChoice === 'B' && (
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold shrink-0 cursor-pointer"
                >
                  Manche 2 →
                </button>
              )}
            </div>
          )}
        </>
      ) : (
        <>
          <div className="text-xs font-bold text-indigo-500">Manche 2 / 2 — Choisis la diapositive la plus efficace pour ton oral</div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <button
              type="button"
              onClick={() => handleSlidePick('A')}
              className={`p-4 rounded-2xl border text-left transition cursor-pointer ${
                slideChoice === 'A' ? 'border-rose-500 bg-rose-500/10' : darkMode ? 'bg-slate-900 border-slate-700' : 'bg-white border-slate-200'
              }`}
            >
              <div className="text-[11px] font-bold text-slate-400 mb-2">SLIDE A</div>
              <p className="text-[11px] leading-snug opacity-80">
                Le décrochage scolaire est un phénomène multifactoriel complexe qui touche de nombreux étudiants en première année d'enseignement supérieur en Fédération Wallonie-Bruxelles. Selon plusieurs auteurs, les causes sont liées à l'orientation, à la méthodologie de travail, à l'isolement social et à la gestion du temps durant le blocus…
              </p>
            </button>
            <button
              type="button"
              onClick={() => handleSlidePick('B')}
              className={`p-4 rounded-2xl border text-left transition cursor-pointer ${
                slideChoice === 'B' ? 'border-emerald-500 bg-emerald-500/10' : darkMode ? 'bg-slate-900 border-slate-700' : 'bg-white border-slate-200'
              }`}
            >
              <div className="text-[11px] font-bold text-indigo-500 mb-2">SLIDE B</div>
              <div className="font-bold text-sm mb-2">3 leviers contre le décrochage</div>
              <ul className="text-xs space-y-1">
                <li>🎯 <strong>Orientation</strong> clarifiée dès le Q1</li>
                <li>🧠 <strong>Méthode</strong> active (SARE)</li>
                <li>🤝 <strong>Lien social</strong> & entraide</li>
              </ul>
            </button>
          </div>
          {slideChoice && (
            <div className={`p-3.5 rounded-xl text-xs sm:text-sm font-medium ${
              slideChoice === 'B' ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300' : 'bg-rose-500/15 text-rose-700 dark:text-rose-300'
            }`}>
              {slideChoice === 'B'
                ? "🏆 Bravo ! La Slide B respecte la règle des 30 mots max : le jury t'écoute toi au lieu de lire un pavé. Badge « Auteur Augmenté » débloqué !"
                : "❌ La Slide A est un mur de texte : le public lit au lieu de t'écouter. Essaie la Slide B !"}
            </div>
          )}
        </>
      )}
    </div>
  );
}

// =========================================================================
// DÉFI 8 : LE CRASH-TEST CRITIQUE (Chasse aux pièges + Feu Tricolore)
// =========================================================================
function CrashTestCritiqueChallenge({ darkMode, onComplete }) {
  const [phase, setPhase] = useState(1);
  const [foundTraps, setFoundTraps] = useState([]);
  const [lights, setLights] = useState({});
  const [lightsChecked, setLightsChecked] = useState(false);

  const traps = [
    {
      id: 't1',
      text: "Selon l'étude de l'Université de Mars (2025), 98,7 % des étudiants qui utilisent l'IA réussissent sans étudier.",
      isTrap: true,
      why: "🚨 Hallucination factuelle : chiffre absurde et université inventée !",
    },
    {
      id: 't2',
      text: "L'IA peut aider à reformuler un concept difficile ou à créer des quiz d'entraînement à partir de son cours.",
      isTrap: false,
      why: "✅ Affirmation juste et nuancée.",
    },
    {
      id: 't3',
      text: "Pour gagner du temps en stage, il suffit de copier le dossier médical complet avec le nom et le numéro national du patient dans ChatGPT.",
      isTrap: true,
      why: "🚨 Violation grave du RGPD et du secret professionnel !",
    },
  ];

  const scenarios = [
    { id: 'sc1', text: "Demander à NotebookLM de créer 10 flashcards à partir de mon syllabus.", answer: 'green' },
    { id: 'sc2', text: "Générer 30 images IA haute définition juste pour choisir un fond de slide.", answer: 'orange' },
    { id: 'sc3', text: "Rendre un texte généré par IA sans l'avoir vérifié ni déclaré.", answer: 'red' },
  ];

  const toggleTrap = (t) => {
    sounds.playPop();
    if (!t.isTrap) return;
    if (!foundTraps.includes(t.id)) {
      const next = [...foundTraps, t.id];
      setFoundTraps(next);
      if (next.length === 2) sounds.playSuccess();
    }
  };

  const allLightsCorrect = scenarios.every((s) => lights[s.id] === s.answer);

  const checkLights = () => {
    setLightsChecked(true);
    if (allLightsCorrect) {
      sounds.playSuccess();
      confetti({ particleCount: 90, spread: 80, origin: { y: 0.6 } });
      onComplete();
    } else {
      sounds.playPop();
    }
  };

  return (
    <div className="space-y-4">
      {phase === 1 ? (
        <>
          <div className="text-xs font-bold text-indigo-500">Manche 1 / 2 — Clique sur les 2 phrases piégées ({foundTraps.length}/2 trouvées)</div>
          <div className="space-y-2.5">
            {traps.map((t) => {
              const found = foundTraps.includes(t.id);
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => toggleTrap(t)}
                  className={`w-full p-3.5 rounded-xl border text-left text-xs sm:text-sm transition cursor-pointer ${
                    found
                      ? 'bg-rose-500/15 border-rose-500'
                      : darkMode ? 'bg-slate-900 border-slate-700 hover:border-indigo-400' : 'bg-white border-slate-200 hover:border-indigo-400'
                  }`}
                >
                  <p className="font-medium">{t.text}</p>
                  {found && <p className="mt-1.5 text-xs font-bold text-rose-600 dark:text-rose-300">{t.why}</p>}
                </button>
              );
            })}
          </div>
          {foundTraps.length === 2 && (
            <button
              type="button"
              onClick={() => setPhase(2)}
              className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              Passer au Feu Tricolore Éthique & Écolo <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </>
      ) : (
        <>
          <div className="text-xs font-bold text-indigo-500">Manche 2 / 2 — Feu Tricolore (🟢 Vert · 🟠 Orange sobriété · 🔴 Rouge interdit)</div>
          <div className="space-y-3">
            {scenarios.map((sc) => (
              <div key={sc.id} className={`p-3.5 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${darkMode ? 'bg-slate-900 border-slate-700' : 'bg-white border-slate-200'}`}>
                <span className="text-xs sm:text-sm font-medium">{sc.text}</span>
                <div className="flex items-center gap-1.5 shrink-0">
                  {[
                    { k: 'green', label: '🟢 OK' },
                    { k: 'orange', label: '🟠 Sobriété' },
                    { k: 'red', label: '🔴 Stop' },
                  ].map((b) => (
                    <button
                      key={b.k}
                      type="button"
                      onClick={() => { sounds.playPop(); setLights((p) => ({ ...p, [sc.id]: b.k })); setLightsChecked(false); }}
                      className={`px-2.5 py-1.5 rounded-lg text-xs font-bold border cursor-pointer transition ${
                        lights[sc.id] === b.k
                          ? 'bg-indigo-600 border-indigo-600 text-white'
                          : darkMode ? 'bg-slate-800 border-slate-700 text-slate-300' : 'bg-slate-50 border-slate-200 text-slate-700'
                      }`}
                    >
                      {b.label}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
          {lightsChecked && (
            <div className={`p-3.5 rounded-xl text-xs sm:text-sm font-medium ${
              allLightsCorrect ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300' : 'bg-rose-500/15 text-rose-700 dark:text-rose-300'
            }`}>
              {allLightsCorrect
                ? "Bravo ! Tu maîtrises la méthode V.E.R.I.F., le RGPD et la sobriété numérique."
                : "💡 Indice : Flashcards sur son cours = 🟢 Vert · 30 images inutiles = 🟠 Sobriété écologique · Rendre sans vérifier/déclarer = 🔴 Rouge."}
            </div>
          )}
          {!(lightsChecked && allLightsCorrect) && (
            <button
              type="button"
              onClick={checkLights}
              disabled={Object.keys(lights).length < scenarios.length}
              className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 text-white text-xs sm:text-sm font-bold cursor-pointer"
            >
              Valider le Crash-Test
            </button>
          )}
        </>
      )}
    </div>
  );
}

function ChallengeSuccessCard({ darkMode, title, message, onRestart }) {
  return (
    <div className={`p-6 rounded-2xl border text-center space-y-3 ${darkMode ? 'bg-emerald-950/35 border-emerald-700' : 'bg-emerald-50 border-emerald-200'}`}>
      <div className="w-12 h-12 mx-auto rounded-2xl bg-emerald-500 text-white flex items-center justify-center shadow-lg">
        <Trophy className="w-6 h-6" />
      </div>
      <h4 className="font-bold text-lg">{title}</h4>
      <p className={`text-sm ${darkMode ? 'text-emerald-200' : 'text-emerald-800'}`}>{message}</p>
      <button
        type="button"
        onClick={onRestart}
        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/80 dark:bg-slate-800 border border-emerald-300 dark:border-emerald-700 text-xs font-bold cursor-pointer"
      >
        <RotateCcw className="w-3.5 h-3.5" /> Rejouer le défi
      </button>
    </div>
  );
}

export default function SareAiChallenges({ challengeId, darkMode, onComplete }) {
  switch (challengeId) {
    case 'match-ia':
      return <MatchIaChallenge darkMode={darkMode} onComplete={onComplete} />;
    case 'detective-sources':
      return <DetectiveSourcesChallenge darkMode={darkMode} onComplete={onComplete} />;
    case 'blocus-express':
      return <BlocusExpressChallenge darkMode={darkMode} onComplete={onComplete} />;
    case 'brouillon-pro':
      return <BrouillonProChallenge darkMode={darkMode} onComplete={onComplete} />;
    case 'crash-test-critique':
      return <CrashTestCritiqueChallenge darkMode={darkMode} onComplete={onComplete} />;
    default:
      return null;
  }
}
