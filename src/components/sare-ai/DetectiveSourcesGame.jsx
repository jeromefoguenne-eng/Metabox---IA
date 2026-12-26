import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Calendar,
  Landmark,
  CheckCircle2,
  ShieldAlert,
  ArrowRight,
  RotateCcw,
  Star,
  Sparkles,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { sounds } from '../../utils/soundEffects';

const DETECTIVE_CASES = [
  {
    id: 'case-1',
    filiere: 'Économie / Gestion (PME)',
    avatar: '/images/sare-ai/avatar_fille_pixar.jpg',
    planId: 'det02_fille_loupe',
    sourceTitle: '« Télétravail hybride et engagement dans les PME belges : une étude empirique »',
    sourceMeta: 'Dupont, M. & Lambert, S. (2024) · Revue Internationale PME · Cairn.info',
    excerpt: 'Analyse menée auprès de 42 PME wallonnes et bruxelloises entre 2022 et 2024 (méthodologie détaillée et bibliographie complète).',
    clues: {
      author: { ok: true, text: 'Auteurs chercheurs réels (universités belges) + DOI valide qui ouvre bien l’article complet sur Cairn.info.' },
      date: { ok: true, text: 'Publié en 2024 : données très récentes et parfaitement pertinentes pour un travail actuel.' },
      publisher: { ok: true, text: 'Revue scientifique reconnue, évaluée par les pairs (peer-reviewed).' },
    },
    verdict: 'reliable',
    explanation: "✅ Source en or ! Auteurs vérifiés, DOI fonctionnel, date récente (2024) et revue scientifique sérieuse : tu peux la lire et la citer dans ton travail ou ton TFE.",
  },
  {
    id: 'case-2',
    filiere: 'Agronomie / Environnement',
    avatar: '/images/sare-ai/avatar_garcon_pixar.jpg',
    planId: 'det03_garcon_loupe',
    sourceTitle: '« Impact du semis direct sur le rendement du blé en Wallonie (+34 %) »',
    sourceMeta: 'Delacroix, J.-P. (2025) · Revue Européenne d’Agronomie Durable · DOI : 10.9999/read.2025.884',
    excerpt: 'Référence « parfaite » générée en 2 secondes par un chatbot classique à qui l’étudiant a demandé 3 sources scientifiques.',
    clues: {
      author: { ok: false, text: '🚨 ALERTE ! Le DOI ne mène nulle part et aucun chercheur nommé J.-P. Delacroix n’a publié cet article sur Google Scholar !' },
      date: { ok: false, text: 'Date 2025 plausible en apparence, mais totalement inventée.' },
      publisher: { ok: false, text: '🚨 La « Revue Européenne d’Agronomie Durable » n’existe pas : c’est une hallucination 100 % inventée par l’IA !' },
    },
    verdict: 'trash',
    explanation: "🚨 Hallucination IA démasquée ! Un chatbot classique invente souvent des titres, auteurs et DOI qui « ont l’air vrais ». Ne cite JAMAIS une source que tu n’as pas ouverte toi-même !",
  },
  {
    id: 'case-3',
    filiere: 'Santé / Social / Bien-être',
    avatar: '/images/sare-ai/avatar_fille_pixar.jpg',
    planId: 'det02_fille_loupe',
    sourceTitle: '« 5 preuves scientifiques que notre application réduit le stress de 80 % en 7 jours »',
    sourceMeta: 'Équipe Marketing ZenApp (2025) · Blog officiel zenapp-pro.com',
    excerpt: 'Article très bien écrit avec des chiffres choc et un gros bouton « Essai gratuit 14 jours » en bas de page.',
    clues: {
      author: { ok: false, text: 'Aucun chercheur identifié : signé simplement « Équipe Marketing ».' },
      date: { ok: true, text: 'Publié en 2025 (récent, mais cela ne garantit pas la fiabilité !).' },
      publisher: { ok: false, text: '🚨 Site commercial qui vend son propre produit : énorme conflit d’intérêts et aucune étude scientifique citée !' },
    },
    verdict: 'trash',
    explanation: "🚨 Source commerciale biaisée ! Même si la date est récente, un blog d’entreprise qui vend sa solution n’est pas une source scientifique fiable pour un travail de Haute École.",
  },
  {
    id: 'case-4',
    filiere: 'Technique / Numérique',
    avatar: '/images/sare-ai/avatar_garcon_pixar.jpg',
    planId: 'det03_garcon_loupe',
    sourceTitle: '« L’adoption d’Internet et du courrier électronique dans les entreprises européennes »',
    sourceMeta: 'Martin, H. (1997) · Cahiers des Systèmes d’Information · Vol. 12',
    excerpt: 'Étude universitaire très rigoureuse sur les débuts du web en entreprise… trouvée pour un TFE sur les outils collaboratifs actuels.',
    clues: {
      author: { ok: true, text: 'Vrai chercheur universitaire, article authentique.' },
      date: { ok: false, text: '🚨 Publié en 1997 (il y a près de 30 ans !) : totalement dépassé pour analyser les usages numériques de 2026 !' },
      publisher: { ok: true, text: 'Revue sérieuse, mais utile uniquement si tu fais un rappel historique, jamais comme donnée actuelle.' },
    },
    verdict: 'trash',
    explanation: "🚨 Source obsolète ! Une vraie étude peut être rigoureuse mais trop ancienne pour ton sujet. Pense toujours à filtrer par date (ex. 2020–2026) sur Google Scholar ou Consensus.",
  },
  {
    id: 'case-5',
    filiere: 'Transversal (Données Belgique)',
    avatar: '/images/sare-ai/avatar_fille_pixar.jpg',
    planId: 'det02_fille_loupe',
    sourceTitle: '« Chiffres clés 2025 : Emploi, formation et transition énergétique en Belgique »',
    sourceMeta: 'Statbel — Office belge de statistique (2025) · statbel.fgov.be',
    excerpt: 'Trouvé grâce à un lien cliquable sur Perplexity, puis ouvert et vérifié directement sur le portail officiel du gouvernement belge.',
    clues: {
      author: { ok: true, text: 'Institution publique officielle (Statbel / SPF Économie).' },
      date: { ok: true, text: 'Rapport officiel 2025 à jour.' },
      publisher: { ok: true, text: 'Portail officiel `.fgov.be` vérifié directement à la source (pas copié aveuglément depuis l’IA).' },
    },
    verdict: 'reliable',
    explanation: "✅ Excellent réflexe ! Tu as utilisé Perplexity comme point de départ, puis tu as cliqué sur le lien officiel Statbel pour vérifier le chiffre à la source.",
  },
];

function DetectiveSceneVisual({ planId, alt }) {
  const [videoFailed, setVideoFailed] = useState(false);
  const [kfFailed, setKfFailed] = useState(false);

  if (!videoFailed) {
    return (
      <video
        key={planId}
        src={`/videos/detective-pixar/${planId}.mp4`}
        poster={kfFailed ? '/images/sare-ai/theme_5_recherches.jpg' : `/images/detective-keyframes/${planId}.jpg`}
        autoPlay
        loop
        muted
        playsInline
        onError={() => setVideoFailed(true)}
        className="w-full h-full object-cover"
      />
    );
  }
  return (
    <img
      src={kfFailed ? '/images/sare-ai/theme_5_recherches.jpg' : `/images/detective-keyframes/${planId}.jpg`}
      alt={alt}
      onError={() => setKfFailed(true)}
      className="w-full h-full object-cover"
    />
  );
}

export default function DetectiveSourcesGame({
  darkMode,
  onSavePromptToNotebook,
  compact = false,
  allowedCaseIndices = null,
}) {
  const casesToUse = Array.isArray(allowedCaseIndices) && allowedCaseIndices.length > 0
    ? allowedCaseIndices.map((idx) => DETECTIVE_CASES[idx]).filter(Boolean)
    : DETECTIVE_CASES;
  const [caseIdx, setCaseIdx] = useState(0);
  const [revealed, setRevealed] = useState({ author: false, date: false, publisher: false });
  const [pickedVerdict, setPickedVerdict] = useState(null);
  const [finished, setFinished] = useState(false);
  const [savedChecklist, setSavedChecklist] = useState(false);

  const cur = casesToUse[caseIdx] || casesToUse[0];
  const isRight = pickedVerdict === cur.verdict;
  const revealedCount = Object.values(revealed).filter(Boolean).length;

  const activePlanId = pickedVerdict
    ? isRight
      ? cur.verdict === 'reliable'
        ? 'det05_verdict_fiable'
        : 'det06_verdict_hallucination'
      : 'det07_erreur_piege'
    : revealedCount > 0
    ? 'det04_scan_indices'
    : cur.planId;

  const selectCase = (i) => {
    sounds.playPop();
    setCaseIdx(i);
    setRevealed({ author: false, date: false, publisher: false });
    setPickedVerdict(null);
  };

  const handleReveal = (key) => {
    sounds.playPop();
    setRevealed((prev) => ({ ...prev, [key]: true }));
  };

  const handleVerdict = (v) => {
    if (pickedVerdict) return;
    setPickedVerdict(v);
    if (v === cur.verdict) {
      sounds.playSuccess();
      confetti({ particleCount: 55, spread: 65, origin: { y: 0.65 } });
    } else {
      sounds.playPop();
    }
  };

  const handleNext = () => {
    sounds.playPop();
    if (caseIdx + 1 < casesToUse.length) {
      selectCase(caseIdx + 1);
    } else {
      setFinished(true);
      confetti({ particleCount: 75, spread: 80, origin: { y: 0.6 } });
    }
  };

  const handleSaveChecklist = () => {
    if (typeof onSavePromptToNotebook === 'function') {
      onSavePromptToNotebook({
        id: 'checklist-3-loupes-sources',
        title: '🕵️‍♂️ Mémo des 3 Loupes : Vérifier une source (TFE)',
        text:
          "AVANT DE CITER UNE SOURCE DANS MON TRAVAIL / TFE :\n" +
          "1. 🔎 Loupe Auteur & DOI : Ouvrir réellement le lien/DOI sur Google Scholar, Cairn ou le site officiel (zéro citation aveugle d'un chatbot).\n" +
          "2. 📅 Loupe Date : Vérifier que l'étude est récente et adaptée à mon sujet (ex. 2020–2026).\n" +
          "3. 🏛️ Loupe Éditeur : Privilégier les revues évaluées par les pairs et institutions officielles, écarter les blogs commerciaux.",
      });
      setSavedChecklist(true);
      sounds.playSuccess();
    }
  };

  const cardBg = darkMode ? 'bg-slate-900 border-slate-700 text-slate-100' : 'bg-white border-slate-200 text-slate-800';
  const mutedCls = darkMode ? 'text-slate-400' : 'text-slate-600';

  if (finished) {
    return (
      <div className={`rounded-3xl border-2 p-6 space-y-5 ${darkMode ? 'bg-emerald-950/30 border-emerald-600/70' : 'bg-emerald-50/80 border-emerald-300'}`}>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
          <div className="md:col-span-5 aspect-video rounded-2xl overflow-hidden border border-emerald-300/60 bg-slate-900">
            <DetectiveSceneVisual planId="det08_detective_victoire" alt="Enquête bouclée" />
          </div>
          <div className="md:col-span-7 space-y-2">
            <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase text-emerald-600 dark:text-emerald-400">
              <Sparkles className="w-4 h-4" /> Enquête bouclée !
            </div>
            <h4 className="font-['Outfit'] font-black text-xl">
              Tu maîtrises le réflexe des 3 Loupes SARE !
            </h4>
            <p className={`text-xs sm:text-sm ${mutedCls}`}>
              Auteur/DOI · Date · Éditeur : plus aucune hallucination IA ni source commerciale ne passera dans tes travaux ou ton TFE !
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-2">
              <button
                type="button"
                onClick={handleSaveChecklist}
                className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Star className={`w-3.5 h-3.5 ${savedChecklist ? 'fill-white' : ''}`} />
                {savedChecklist ? 'Mémo enregistré dans Mon Carnet IA !' : 'Garder le Mémo des 3 Loupes dans Mon Carnet IA'}
              </button>
              <button
                type="button"
                onClick={() => { setFinished(false); selectCase(0); }}
                className={`px-3.5 py-2 rounded-xl border text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer ${cardBg}`}
              >
                <RotateCcw className="w-3.5 h-3.5" /> Rejouer librement
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Pilules libres des dossiers */}
      {!compact && (
      <div className="flex flex-wrap items-center gap-2">
        {casesToUse.map((c, i) => (
          <button
            key={c.id}
            type="button"
            onClick={() => selectCase(i)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
              i === caseIdx
                ? 'bg-amber-500 border-amber-500 text-white shadow-xs'
                : darkMode ? 'bg-slate-800 border-slate-700 text-slate-300' : 'bg-white border-slate-200 text-slate-700 hover:border-amber-300'
            }`}
          >
            Dossier {i + 1} · {c.filiere.split(' ')[0]}
          </button>
        ))}
      </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* GAUCHE : SCÈNE PIXAR + FICHE SOURCE */}
        <div className={`lg:col-span-5 rounded-2xl border overflow-hidden ${cardBg}`}>
          <div className="relative aspect-video w-full bg-slate-900">
            <DetectiveSceneVisual planId={activePlanId} alt={`Détective des sources — ${cur.filiere}`} />
            <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-slate-900/75 text-white text-[10px] font-extrabold uppercase tracking-wider backdrop-blur-xs">
              🕵️‍♂️ Dossier {caseIdx + 1} / {casesToUse.length} · {cur.filiere}
            </span>
          </div>

          <div className="p-5 space-y-3">
            <div className="text-[11px] font-extrabold uppercase tracking-wider text-amber-600 dark:text-amber-400">
              Fiche-source à inspecter
            </div>
            <h5 className="font-['Outfit'] font-black text-base leading-snug">{cur.sourceTitle}</h5>
            <div className={`text-xs font-semibold ${mutedCls}`}>{cur.sourceMeta}</div>
            <p className={`p-3 rounded-xl border text-xs leading-relaxed ${darkMode ? 'bg-slate-800/80 border-slate-700' : 'bg-amber-50/60 border-amber-200/80'}`}>
              {cur.excerpt}
            </p>
          </div>
        </div>

        {/* DROITE : LES 3 LOUPES + TAMPONS DE VERDICT */}
        <div className={`lg:col-span-7 rounded-2xl border p-5 space-y-4 ${cardBg}`}>
          <div>
            <h5 className="font-['Outfit'] font-black text-base">
              1. Clique sur les 3 Loupes pour inspecter la source
            </h5>
            <p className={`text-xs ${mutedCls}`}>
              Révèle les indices cachés avant de poser ton tampon de verdict (sans score !).
            </p>
          </div>

          <div className="space-y-2.5">
            {[
              { key: 'author', icon: Search, label: '🔎 Loupe 1 · Vérifier l’auteur & le DOI' },
              { key: 'date', icon: Calendar, label: '📅 Loupe 2 · Vérifier la date & l’actualité' },
              { key: 'publisher', icon: Landmark, label: '🏛️ Loupe 3 · Vérifier l’éditeur & l’objectivité' },
            ].map((l) => {
              const isOpen = revealed[l.key];
              const clue = cur.clues[l.key];
              return (
                <div key={l.key} className="space-y-1.5">
                  <button
                    type="button"
                    onClick={() => handleReveal(l.key)}
                    className={`w-full px-4 py-3 rounded-xl border text-left text-xs sm:text-sm font-bold flex items-center justify-between gap-2 cursor-pointer transition ${
                      isOpen
                        ? clue.ok
                          ? 'bg-emerald-500/10 border-emerald-400 text-emerald-800 dark:text-emerald-200'
                          : 'bg-rose-500/10 border-rose-400 text-rose-800 dark:text-rose-200'
                        : darkMode
                        ? 'bg-slate-800 border-slate-700 hover:border-amber-400'
                        : 'bg-slate-50 border-slate-200 hover:border-amber-400'
                    }`}
                  >
                    <span>{l.label}</span>
                    <span className="text-[11px] underline shrink-0">
                      {isOpen ? 'Indice révélé' : 'Passer la loupe'}
                    </span>
                  </button>
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden"
                      >
                        <div className={`px-3.5 py-2.5 rounded-xl text-xs font-medium border ${
                          clue.ok
                            ? darkMode ? 'bg-emerald-950/30 border-emerald-800 text-emerald-200' : 'bg-emerald-50 border-emerald-200 text-emerald-900'
                            : darkMode ? 'bg-rose-950/30 border-rose-800 text-rose-200' : 'bg-rose-50 border-rose-200 text-rose-900'
                        }`}>
                          {clue.text}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* 2. TAMPONS DE VERDICT */}
          <div className="pt-3 border-t border-slate-200/70 dark:border-slate-800 space-y-3">
            <h5 className="font-['Outfit'] font-black text-base">2. Pose ton tampon de verdict</h5>

            {!pickedVerdict ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  type="button"
                  onClick={() => handleVerdict('reliable')}
                  className="py-3.5 px-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-['Outfit'] font-black text-sm flex items-center justify-center gap-2 shadow-sm cursor-pointer"
                >
                  <CheckCircle2 className="w-5 h-5" /> ✅ SOURCE FIABLE
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  type="button"
                  onClick={() => handleVerdict('trash')}
                  className="py-3.5 px-4 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white font-['Outfit'] font-black text-sm flex items-center justify-center gap-2 shadow-sm cursor-pointer"
                >
                  <ShieldAlert className="w-5 h-5" /> 🚨 POUBELLE / HALLUCINATION
                </motion.button>
              </div>
            ) : (
              <div
                className={`p-4 rounded-2xl border space-y-3 text-xs sm:text-sm ${
                  isRight
                    ? darkMode ? 'bg-emerald-950/35 border-emerald-600 text-emerald-100' : 'bg-emerald-50 border-emerald-300 text-emerald-950'
                    : darkMode ? 'bg-amber-950/35 border-amber-600 text-amber-100' : 'bg-amber-50 border-amber-300 text-amber-950'
                }`}
              >
                <div className="font-black text-base">
                  {isRight ? '🎯 Bien joué, détective !' : '😅 Oups, tu t’es laissé piéger !'}
                </div>
                <p className="leading-relaxed font-medium">{cur.explanation}</p>
                <div className="flex items-center gap-2">
                  {!isRight && (
                    <button
                      type="button"
                      onClick={() => { sounds.playPop(); setPickedVerdict(null); }}
                      className="px-3.5 py-2 rounded-xl bg-white/80 dark:bg-slate-800 border border-amber-400 text-xs font-bold cursor-pointer"
                    >
                      Réessayer ce dossier
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={handleNext}
                    className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    {caseIdx + 1 < casesToUse.length ? 'Dossier suivant' : 'Boucler l’enquête'} <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
