import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Zap,
  Target,
  SlidersHorizontal,
  GitBranch,
  ShieldCheck,
  Copy,
  Check,
  Star,
  CheckCircle2,
  XCircle,
  ArrowRight,
  RotateCcw,
  Sparkles,
  ScanSearch,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { sounds } from '../../utils/soundEffects';

const OBJECTIVES = [
  {
    id: 'zero-shot',
    objective: 'Je veux une réponse rapide et directe',
    method: 'Zéro-Shot Prompting',
    badge: '⚡ Express (5 sec)',
    icon: Zap,
    accent: 'amber',
    shortDesc: 'Une demande simple, directe, sans exemple ni mise en scène.',
    promptToCopy: "Donne-moi en 2 phrases simples la définition de « économie circulaire » et 2 synonymes académiques.",
  },
  {
    id: 'rct',
    objective: 'Je veux une réponse beaucoup plus précise',
    method: 'Méthode R.C.T.',
    badge: '🎯 Rôle · Contexte · Tâche',
    icon: Target,
    accent: 'indigo',
    shortDesc: 'Cadrer le Rôle de l’IA, ton Contexte (filière/TFE) et la Tâche exacte.',
    promptToCopy:
      "Rôle : Agis comme un promoteur de TFE en Haute École.\nContexte : Je suis en 3e année de Bachelier et mon TFE porte sur la réduction du gaspillage alimentaire en entreprise.\nTâche : Propose-moi 3 pistes de problématiques précises sous forme de questions de recherche, sans rédiger le travail à ma place.",
  },
  {
    id: 'cursor',
    objective: 'Je veux ajuster le niveau, le ton ou la longueur',
    method: 'Méthode du Curseur',
    badge: '🎚️ Échelle 1 → 10',
    icon: SlidersHorizontal,
    accent: 'sky',
    shortDesc: 'Piloter l’IA avec une note précise (1/10 très simple ↔ 10/10 niveau jury).',
    promptToCopy:
      "Explique-moi le concept de [mon concept de TFE] au niveau 3/10 (très simple avec une analogie du quotidien), puis réexplique-le au niveau 8/10 (vocabulaire précis attendu par un jury de Bachelier).",
  },
  {
    id: 'got',
    objective: "Je veux moins d'uniformité (plus d'angles & d'idées)",
    method: 'Graph of Thoughts (GoT)',
    badge: '🌈 3 angles → 1 synthèse',
    icon: GitBranch,
    accent: 'purple',
    shortDesc: "Explorer plusieurs pistes en parallèle, les comparer puis fusionner le meilleur.",
    promptToCopy:
      "Pour ma problématique de TFE sur [mon sujet], utilise une approche en graphe de pensées : 1) Explore 3 angles distincts en parallèle (angle économique, angle humain/social, angle écologique ou technique) ; 2) Liste 1 force et 1 limite pour chaque angle ; 3) Fusionne les meilleures idées en une synthèse originale et nuancée.",
  },
  {
    id: 'cove',
    objective: 'Je veux un maximum de fiabilité (anti-erreurs)',
    method: 'Chain of Verification (CoVe)',
    badge: '🛡️ Auto-vérification en 4 étapes',
    icon: ShieldCheck,
    accent: 'emerald',
    shortDesc: "Forcer l'IA à vérifier sa propre réponse avant de conclure.",
    promptToCopy:
      "Sur le sujet [mon sujet de TFE], procède en 4 étapes (Chain of Verification) :\n1) Donne une première réponse structurée.\n2) Liste 4 questions critiques pour vérifier les chiffres, dates ou affirmations de ta réponse.\n3) Réponds à chaque question honnêtement en signalant ce qui est incertain ou à vérifier dans mes sources.\n4) Rédige la version finale corrigée et fiable.",
  },
];

const QUIZ_CASES = [
  {
    id: 'q-cove',
    situation: "« L'IA m'a sorti plein de chiffres et de dates pour mon TFE, mais j'ai peur qu'elle en ait inventé une partie. Je veux un maximum de FIABILITÉ ! »",
    answer: 'cove',
    why: "🛡️ Chain of Verification (CoVe) oblige l'IA à questionner ses propres affirmations, repérer ce qui est incertain et corriger sa réponse (avant que TU ne croises avec tes vraies sources).",
  },
  {
    id: 'q-got',
    situation: "« Les réponses de l'IA sont toujours trop uniformes et scolaires. Je veux croiser plusieurs angles différents pour enrichir mon TFE ! »",
    answer: 'got',
    why: "🌈 Graph of Thoughts (GoT) casse la réponse linéaire en explorant 3 pistes en parallèle avant de fusionner le meilleur en une synthèse nuancée.",
  },
  {
    id: 'q-rct',
    situation: "« Quand j'écris 'Aide-moi pour mon TFE', la réponse est beaucoup trop vague. Je veux une réponse BEAUCOUP PLUS PRÉCISE ! »",
    answer: 'rct',
    why: "🎯 La méthode R.C.T. (Rôle + Contexte + Tâche) cadre exactement qui répond, dans quelle filière et quel format est attendu.",
  },
  {
    id: 'q-zero',
    situation: "« J'ai juste besoin en 5 secondes de traduire un terme technique anglais ou d'avoir 3 synonymes pour éviter une répétition. »",
    answer: 'zero-shot',
    why: "⚡ Le Zéro-Shot Prompting suffit largement pour une tâche simple, courte et sans ambiguïté : inutile de perdre du temps à écrire un long prompt !",
  },
  {
    id: 'q-cursor',
    situation: "« L'explication de l'IA est beaucoup trop compliquée pour moi au début, puis j'aurai besoin du vocabulaire exact pour mon jury TFE. »",
    answer: 'cursor',
    why: "🎚️ La Méthode du Curseur (ex. niveau 2/10 puis 9/10) te permet d'adapter exactement la difficulté, la longueur ou le ton à ton besoin du moment.",
  },
];

export default function PromptingMethodsLab({ darkMode, savedPrompts = [], onToggleSavePrompt }) {
  const [selectedId, setSelectedId] = useState('zero-shot');
  const [copiedId, setCopiedId] = useState(null);

  // États des 5 mini-animations interactives
  const [zeroTaskType, setZeroTaskType] = useState('simple'); // 'simple' | 'complex'
  const [rctBricks, setRctBricks] = useState({ r: true, c: false, t: false });
  const [cursorLevel, setCursorLevel] = useState(3);
  const [gotExpanded, setGotExpanded] = useState(true);
  const [coveStep, setCoveStep] = useState(1);

  // État du défi final des 5 méthodes
  const [quizIdx, setQuizIdx] = useState(0);
  const [quizPick, setQuizPick] = useState(null);
  const [quizDone, setQuizDone] = useState(false);

  const activeObj = OBJECTIVES.find((o) => o.id === selectedId) || OBJECTIVES[0];
  const rctCount = [rctBricks.r, rctBricks.c, rctBricks.t].filter(Boolean).length;

  const cardBg = darkMode ? 'bg-slate-900 border-slate-700 text-slate-100' : 'bg-white border-slate-200 text-slate-800';
  const mutedCls = darkMode ? 'text-slate-400' : 'text-slate-600';

  const handleCopy = (obj) => {
    navigator.clipboard.writeText(obj.promptToCopy);
    sounds.playSuccess();
    setCopiedId(obj.id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  const handleSave = (obj) => {
    if (typeof onToggleSavePrompt === 'function') {
      sounds.playPop();
      onToggleSavePrompt({
        id: `method-${obj.id}`,
        title: `${obj.method} (${obj.objective})`,
        text: obj.promptToCopy,
      });
    }
  };

  const cursorPreview =
    cursorLevel <= 3
      ? {
          tag: `Niveau ${cursorLevel}/10 · Vulgarisation ultra-simple`,
          text: "« Imagine une entreprise comme un budget de coloc : les actifs sont ce que vous possédez (le frigo, l'argent en caisse) et les passifs sont ce que vous devez encore rembourser. »",
        }
      : cursorLevel <= 7
      ? {
          tag: `Niveau ${cursorLevel}/10 · Cours Bachelier clair`,
          text: "« Le bilan comptable photographie le patrimoine d'une organisation à une date précise : l'Actif recense les emplois (biens, créances) et le Passif détaille les ressources (fonds propres, dettes). »",
        }
      : {
          tag: `Niveau ${cursorLevel}/10 · Niveau Jury TFE exigeant`,
          text: "« L'analyse structurelle du bilan permet d'évaluer l'équilibre financier via le fonds de roulement net (FRN) et le besoin en fonds de roulement (BFR), indicateurs clés de solvabilité à court et moyen terme. »",
        };

  const currentQuiz = QUIZ_CASES[quizIdx];

  return (
    <div className="space-y-6">
      {/* EN-TÊTE : PAR OBJECTIF */}
      <div
        className={`p-5 rounded-2xl border ${
          darkMode
            ? 'bg-gradient-to-r from-indigo-950/60 to-purple-950/40 border-indigo-800/60'
            : 'bg-gradient-to-r from-indigo-50 via-white to-purple-50/70 border-indigo-200'
        }`}
      >
        <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 mb-1">
          <Sparkles className="w-3.5 h-3.5" /> Comment utiliser les IA efficacement ?
        </div>
        <h4 className="font-['Outfit'] font-black text-lg sm:text-xl">
          Quel est ton objectif quand tu écris ton prompt ?
        </h4>
        <p className={`text-xs sm:text-sm mt-1 ${mutedCls}`}>
          Clique sur l'objectif que tu poursuis : chaque objectif t'ouvre la <strong>méthode de prompting adaptée</strong> avec sa petite animation interactive et son modèle prêt à copier.
        </p>

        {/* 5 CARTES OBJECTIFS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5 mt-4">
          {OBJECTIVES.map((obj) => {
            const Icon = obj.icon;
            const active = selectedId === obj.id;
            return (
              <button
                key={obj.id}
                type="button"
                onClick={() => { sounds.playPop(); setSelectedId(obj.id); }}
                className={`p-3.5 rounded-2xl border text-left transition cursor-pointer flex flex-col justify-between gap-2 ${
                  active
                    ? 'bg-indigo-600 border-indigo-600 text-white shadow-md'
                    : darkMode
                    ? 'bg-slate-900/80 border-slate-700 text-slate-200 hover:border-indigo-400'
                    : 'bg-white border-slate-200 text-slate-800 hover:border-indigo-300'
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-white' : 'text-indigo-500'}`} />
                  <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full ${active ? 'bg-white/20 text-white' : 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-300'}`}>
                    {obj.method.split(' ')[0]}
                  </span>
                </div>
                <div>
                  <div className="text-xs font-extrabold leading-snug">{obj.objective}</div>
                  <div className={`text-[11px] mt-1 font-semibold ${active ? 'text-indigo-100' : mutedCls}`}>
                    → {obj.method}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* ZONE INTERACTIVE DE LA MÉTHODE SÉLECTIONNÉE */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeObj.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          className={`p-5 sm:p-6 rounded-2xl border space-y-5 shadow-2xs ${cardBg}`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200/70 dark:border-slate-800">
            <div>
              <span className="text-xs font-extrabold text-indigo-600 dark:text-indigo-400">
                {activeObj.badge}
              </span>
              <h5 className="font-['Outfit'] font-black text-lg">{activeObj.method}</h5>
              <p className={`text-xs sm:text-sm ${mutedCls}`}>{activeObj.shortDesc}</p>
            </div>
          </div>

          {/* 1. MINI-JEU ZÉRO-SHOT : LE CHRONO EXPRESS */}
          {activeObj.id === 'zero-shot' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => { sounds.playPop(); setZeroTaskType('simple'); }}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold border cursor-pointer transition ${
                    zeroTaskType === 'simple'
                      ? 'bg-emerald-600 border-emerald-600 text-white'
                      : cardBg
                  }`}
                >
                  ⚡ Tester sur une tâche simple (traduction / définition)
                </button>
                <button
                  type="button"
                  onClick={() => { sounds.playPop(); setZeroTaskType('complex'); }}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold border cursor-pointer transition ${
                    zeroTaskType === 'complex'
                      ? 'bg-amber-500 border-amber-500 text-white'
                      : cardBg
                  }`}
                >
                  ⚠️ Tester sur un sujet complexe (mon TFE)
                </button>
              </div>

              <div
                className={`p-4 rounded-2xl border text-xs sm:text-sm space-y-2 ${
                  zeroTaskType === 'simple'
                    ? darkMode ? 'bg-emerald-950/30 border-emerald-700' : 'bg-emerald-50 border-emerald-200'
                    : darkMode ? 'bg-amber-950/30 border-amber-700' : 'bg-amber-50 border-amber-200'
                }`}
              >
                {zeroTaskType === 'simple' ? (
                  <>
                    <div className="font-extrabold text-emerald-700 dark:text-emerald-300">
                      ✅ Feu vert Chrono Express (5 secondes !)
                    </div>
                    <p>
                      <strong>Prompt :</strong> « Donne-moi 3 synonymes académiques de "augmenter". »
                    </p>
                    <p className={mutedCls}>
                      <strong>Verdict :</strong> Réponse immédiate et parfaite ! Pour une question courte, factuelle ou linguistique, le Zéro-Shot est le plus rapide.
                    </p>
                  </>
                ) : (
                  <>
                    <div className="font-extrabold text-amber-700 dark:text-amber-300">
                      ⚠️ Limite du Zéro-Shot sur un TFE !
                    </div>
                    <p>
                      <strong>Prompt :</strong> « Fais-moi un plan sur le développement durable. »
                    </p>
                    <p className={mutedCls}>
                      <strong>Verdict :</strong> Réponse générique, bateau et hors contexte de ta filière ! Dès que le sujet est complexe, passe à <strong>R.C.T.</strong> ou <strong>GoT</strong>.
                    </p>
                  </>
                )}
              </div>
            </div>
          )}

          {/* 2. MINI-JEU R.C.T. : LA CIBLE ANIMÉE */}
          {activeObj.id === 'rct' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
              <div className="lg:col-span-7 space-y-3">
                <p className="text-xs font-bold text-indigo-600 dark:text-indigo-400">
                  Clique sur les 3 briques R · C · T pour serrer le viseur sur la cible :
                </p>
                {[
                  { key: 'r', letter: 'R', title: 'Rôle', text: 'Agis comme un promoteur de TFE exigeant en Haute École.' },
                  { key: 'c', letter: 'C', title: 'Contexte', text: 'Je suis étudiant en Bachelier (HECh) et mon TFE porte sur la réduction des coûts énergétiques.' },
                  { key: 't', letter: 'T', title: 'Tâche', text: 'Propose-moi 3 questions de recherche précises sous forme de liste, sans rédiger à ma place.' },
                ].map((b) => {
                  const on = rctBricks[b.key];
                  return (
                    <button
                      key={b.key}
                      type="button"
                      onClick={() => {
                        sounds.playPop();
                        setRctBricks((prev) => ({ ...prev, [b.key]: !prev[b.key] }));
                      }}
                      className={`w-full p-3.5 rounded-xl border text-left flex items-start gap-3 transition cursor-pointer ${
                        on
                          ? 'bg-indigo-600/10 border-indigo-500 ring-1 ring-indigo-500/30'
                          : cardBg
                      }`}
                    >
                      <span
                        className={`w-8 h-8 rounded-lg font-black text-sm flex items-center justify-center shrink-0 ${
                          on ? 'bg-indigo-600 text-white' : 'bg-slate-200 dark:bg-slate-700'
                        }`}
                      >
                        {b.letter}
                      </span>
                      <div className="text-xs sm:text-sm">
                        <div className="font-extrabold">{b.title}</div>
                        <div className={mutedCls}>{b.text}</div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Visuel Cible dynamique */}
              <div className="lg:col-span-5 flex flex-col items-center justify-center p-5 rounded-2xl border border-dashed border-indigo-300 dark:border-slate-700 text-center space-y-3">
                <motion.div
                  animate={{ scale: rctCount === 3 ? [1, 1.12, 1] : 1 }}
                  transition={{ duration: 0.4 }}
                  className={`w-28 h-28 rounded-full flex items-center justify-center border-4 transition-all ${
                    rctCount === 3
                      ? 'border-emerald-500 bg-emerald-500/15 text-4xl shadow-lg shadow-emerald-500/20'
                      : rctCount === 2
                      ? 'border-indigo-400 bg-indigo-500/10 text-3xl'
                      : 'border-amber-400 bg-amber-500/10 text-2xl'
                  }`}
                >
                  {rctCount === 3 ? '🎯' : rctCount === 2 ? '🏹' : '💨'}
                </motion.div>
                <div className="font-['Outfit'] font-black text-base">
                  {rctCount === 3
                    ? 'En plein mille ! (3/3 briques)'
                    : rctCount === 2
                    ? 'Presque précis… ajoute la 3e brique !'
                    : rctCount === 1
                    ? 'Encore trop flou : active C et T !'
                    : 'Hors cible : active les 3 briques R·C·T'}
                </div>
                <p className={`text-xs ${mutedCls}`}>
                  Précision du prompt : <strong>{Math.round((rctCount / 3) * 100)} %</strong>
                </p>
              </div>
            </div>
          )}

          {/* 3. MINI-JEU CURSEUR : LE ZOOM PÉDAGOGIQUE 1 → 10 */}
          {activeObj.id === 'cursor' && (
            <div className="space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-extrabold">
                  <span className="text-sky-600 dark:text-sky-400">1/10 · Très simple</span>
                  <span className="px-3 py-1 rounded-full bg-indigo-600 text-white text-sm">
                    Curseur : {cursorLevel} / 10
                  </span>
                  <span className="text-purple-600 dark:text-purple-400">10/10 · Niveau Jury TFE</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={10}
                  value={cursorLevel}
                  onChange={(e) => setCursorLevel(Number(e.target.value))}
                  className="w-full accent-indigo-600 cursor-pointer h-2.5 rounded-lg"
                />
              </div>

              <div className={`p-4 rounded-2xl border space-y-1.5 ${darkMode ? 'bg-slate-800/80 border-slate-700' : 'bg-sky-50/70 border-sky-200'}`}>
                <div className="text-xs font-extrabold text-sky-700 dark:text-sky-300">
                  {cursorPreview.tag}
                </div>
                <p className="text-sm font-medium leading-relaxed">{cursorPreview.text}</p>
              </div>
            </div>
          )}

          {/* 4. MINI-JEU GoT : L'ARBRE AUX 3 CHEMINS */}
          {activeObj.id === 'got' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => { sounds.playPop(); setGotExpanded(false); }}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold border cursor-pointer transition ${
                    !gotExpanded ? 'bg-slate-700 border-slate-700 text-white' : cardBg
                  }`}
                >
                  Prompt classique (1 seul tunnel uniforme)
                </button>
                <button
                  type="button"
                  onClick={() => { sounds.playPop(); setGotExpanded(true); }}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold border cursor-pointer transition ${
                    gotExpanded ? 'bg-purple-600 border-purple-600 text-white' : cardBg
                  }`}
                >
                  🌈 Graph of Thoughts (3 angles croisés → 1 synthèse riche)
                </button>
              </div>

              {!gotExpanded ? (
                <div className={`p-4 rounded-2xl border text-xs sm:text-sm ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-100 border-slate-300'}`}>
                  <div className="font-bold mb-1">Tunnel unique (réponse standardisée) :</div>
                  <p className={mutedCls}>
                    L'IA suit le chemin le plus probable et te sert la même réponse « scolaire » qu'à 50 autres étudiants…
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                    <div className={`p-3.5 rounded-xl border ${darkMode ? 'bg-sky-950/35 border-sky-800' : 'bg-sky-50 border-sky-200'}`}>
                      <div className="font-extrabold text-sky-600 dark:text-sky-300 mb-1">🌿 Branche 1 · Angle Économique</div>
                      <p>Coûts, rentabilité, impact sur le budget d'une PME ou d'une institution.</p>
                    </div>
                    <div className={`p-3.5 rounded-xl border ${darkMode ? 'bg-rose-950/35 border-rose-800' : 'bg-rose-50 border-rose-200'}`}>
                      <div className="font-extrabold text-rose-600 dark:text-rose-300 mb-1">🤝 Branche 2 · Angle Humain / Social</div>
                      <p>Adhésion des équipes, charge de travail, freins psychologiques ou éthiques.</p>
                    </div>
                    <div className={`p-3.5 rounded-xl border ${darkMode ? 'bg-emerald-950/35 border-emerald-800' : 'bg-emerald-50 border-emerald-200'}`}>
                      <div className="font-extrabold text-emerald-600 dark:text-emerald-300 mb-1">🌍 Branche 3 · Angle Technique / Écolo</div>
                      <p>Faisabilité terrain, normes belges/UE et durabilité à long terme.</p>
                    </div>
                  </div>
                  <div className={`p-3.5 rounded-xl border-2 text-xs sm:text-sm font-semibold text-center ${
                    darkMode ? 'bg-purple-950/40 border-purple-500 text-purple-100' : 'bg-purple-50 border-purple-300 text-purple-950'
                  }`}>
                    ✨ Fusion GoT → Une problématique de TFE originale, nuancée et argumentée qui sort du lot !
                  </div>
                </div>
              )}
            </div>
          )}

          {/* 5. MINI-JEU CoVe : LE SCANNER ANTI-PIÈGES EN 4 ÉTAPES */}
          {activeObj.id === 'cove' && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {[
                  { n: 1, label: '1. Brouillon IA' },
                  { n: 2, label: '2. Questions pièges' },
                  { n: 3, label: '3. Scanner d’erreurs' },
                  { n: 4, label: '4. Version fiable ✅' },
                ].map((st) => (
                  <button
                    key={st.n}
                    type="button"
                    onClick={() => { sounds.playPop(); setCoveStep(st.n); }}
                    className={`p-2.5 rounded-xl border text-xs font-bold cursor-pointer transition ${
                      coveStep === st.n
                        ? 'bg-emerald-600 border-emerald-600 text-white'
                        : cardBg
                    }`}
                  >
                    {st.label}
                  </button>
                ))}
              </div>

              <div className={`p-4 rounded-2xl border text-xs sm:text-sm space-y-2 ${
                coveStep === 4
                  ? darkMode ? 'bg-emerald-950/35 border-emerald-700' : 'bg-emerald-50 border-emerald-200'
                  : darkMode ? 'bg-slate-800/80 border-slate-700' : 'bg-slate-50 border-slate-200'
              }`}>
                {coveStep === 1 && (
                  <p>
                    <strong>1er brouillon de l'IA :</strong> « En Belgique, <span className="underline decoration-rose-500 decoration-wavy">78 % des PME</span> ont adopté cette loi en <span className="underline decoration-rose-500 decoration-wavy">2021</span>. » *(Affirmation fluide… mais suspecte !)*
                  </p>
                )}
                {coveStep === 2 && (
                  <p>
                    <strong>Questions d'auto-vérification générées par CoVe :</strong> « Quelle est la source officielle exacte de ce chiffre de 78 % ? Cette loi existait-elle vraiment en Belgique en 2021 ? »
                  </p>
                )}
                {coveStep === 3 && (
                  <p className="text-rose-600 dark:text-rose-300 font-semibold flex items-start gap-2">
                    <ScanSearch className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>Alerte Scanner CoVe : l'IA reconnaît que le pourcentage de 78 % était une estimation non sourcée et que la date exacte doit être vérifiée sur Statbel / le Moniteur belge !</span>
                  </p>
                )}
                {coveStep === 4 && (
                  <p className="text-emerald-700 dark:text-emerald-300 font-semibold">
                    ✅ Version finale fiabilisée : l'IA retire le chiffre inventé, nuance son propos et t'indique exactement quelle source officielle ouvrir pour citer un vrai chiffre dans ton TFE !
                  </p>
                )}
              </div>
            </div>
          )}

          {/* MODÈLE DE PROMPT PRÊT À COPIER + CARNET IA */}
          <div className={`p-4 rounded-2xl border space-y-2.5 ${darkMode ? 'bg-slate-800/70 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-extrabold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                Modèle {activeObj.method} prêt à copier
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleCopy(activeObj)}
                  className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                >
                  {copiedId === activeObj.id ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  {copiedId === activeObj.id ? 'Copié !' : 'Copier'}
                </button>
                <button
                  type="button"
                  onClick={() => handleSave(activeObj)}
                  className={`px-3 py-1.5 rounded-lg border text-xs font-bold inline-flex items-center gap-1 cursor-pointer ${
                    savedPrompts.some((p) => p.id === `method-${activeObj.id}`)
                      ? 'bg-amber-500/15 border-amber-400 text-amber-600 dark:text-amber-300'
                      : cardBg
                  }`}
                >
                  <Star className={`w-3.5 h-3.5 ${savedPrompts.some((p) => p.id === `method-${activeObj.id}`) ? 'fill-amber-400 text-amber-400' : ''}`} />
                  Carnet IA
                </button>
              </div>
            </div>
            <pre className="whitespace-pre-wrap font-sans text-xs sm:text-sm leading-relaxed">
              {activeObj.promptToCopy}
            </pre>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* DÉFI PRATIQUE LIÉ AUX 5 OBJECTIFS */}
      <div className={`p-5 rounded-2xl border space-y-4 ${cardBg}`}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-xs font-extrabold uppercase tracking-wider text-purple-600 dark:text-purple-400">
              🎯 Mini-Défi Prompting (TFE) · Sans score
            </div>
            <h5 className="font-['Outfit'] font-black text-base sm:text-lg">
              Quelle méthode choisir selon ton objectif ?
            </h5>
          </div>
          {!quizDone && (
            <span className="text-xs font-bold text-indigo-500">
              Cas {quizIdx + 1} / {QUIZ_CASES.length}
            </span>
          )}
        </div>

        {quizDone ? (
          <div className={`p-5 rounded-2xl border text-center space-y-3 ${darkMode ? 'bg-emerald-950/35 border-emerald-700' : 'bg-emerald-50 border-emerald-200'}`}>
            <div className="text-3xl">🎯</div>
            <h6 className="font-['Outfit'] font-black text-lg">
              Tu sais désormais choisir la bonne méthode de prompting !
            </h6>
            <p className={`text-xs sm:text-sm ${mutedCls}`}>
              Rapide → Zéro-Shot · Précis → R.C.T. · Niveau adapté → Curseur · Riche & nuancé → GoT · Fiable → Chain of Verification.
            </p>
            <button
              type="button"
              onClick={() => { sounds.playPop(); setQuizIdx(0); setQuizPick(null); setQuizDone(false); }}
              className={`px-4 py-2 rounded-xl border text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer ${cardBg}`}
            >
              <RotateCcw className="w-3.5 h-3.5" /> Rejouer librement
            </button>
          </div>
        ) : (
          <div className="space-y-3.5">
            <div className={`p-4 rounded-xl border font-bold text-sm ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-indigo-50/60 border-indigo-200'}`}>
              {currentQuiz.situation}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2">
              {OBJECTIVES.map((o) => {
                const picked = quizPick === o.id;
                const right = o.id === currentQuiz.answer;
                let cls = darkMode ? 'bg-slate-800 border-slate-700 hover:border-indigo-400' : 'bg-white border-slate-200 hover:border-indigo-400';
                if (quizPick) {
                  if (right) cls = 'bg-emerald-500/15 border-emerald-500 text-emerald-700 dark:text-emerald-300';
                  else if (picked) cls = 'bg-rose-500/15 border-rose-500 text-rose-700 dark:text-rose-300';
                  else cls = 'opacity-50 ' + cls;
                }
                return (
                  <button
                    key={o.id}
                    type="button"
                    disabled={!!quizPick}
                    onClick={() => {
                      setQuizPick(o.id);
                      if (right) sounds.playSuccess();
                      else sounds.playPop();
                    }}
                    className={`p-3 rounded-xl border text-left text-xs font-extrabold flex items-center justify-between gap-1 cursor-pointer transition ${cls}`}
                  >
                    <span>{o.method}</span>
                    {quizPick && right && <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />}
                    {quizPick && picked && !right && <XCircle className="w-4 h-4 text-rose-500 shrink-0" />}
                  </button>
                );
              })}
            </div>

            {quizPick && (
              <div className={`p-3.5 rounded-xl border text-xs sm:text-sm space-y-2.5 ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                <p className="font-medium">{currentQuiz.why}</p>
                <button
                  type="button"
                  onClick={() => {
                    sounds.playPop();
                    if (quizIdx + 1 < QUIZ_CASES.length) {
                      setQuizIdx((i) => i + 1);
                      setQuizPick(null);
                    } else {
                      setQuizDone(true);
                      confetti({ particleCount: 60, spread: 70, origin: { y: 0.7 } });
                    }
                  }}
                  className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  {quizIdx + 1 < QUIZ_CASES.length ? 'Cas suivant' : 'Terminer l’entraînement'} <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
