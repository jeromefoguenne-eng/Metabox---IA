import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  GraduationCap,
  CheckCircle2,
  XCircle,
  ArrowRight,
  RotateCcw,
  Star,
  Copy,
  Check,
  Sparkles,
  ShieldCheck,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { sounds } from '../../utils/soundEffects';

const TFE_STAGES = [
  {
    id: 'tfe-1',
    roleTitle: '1. Problématique & Chiffres récents',
    emoji: '🔍',
    situation:
      "Tu démarres ton TFE (économie, agronomie, technique, social, santé ou pédagogie) et tu dois trouver des chiffres officiels récents (2025–2026) avec des liens vérifiables.",
    options: [
      { id: 'perplexity', label: 'Perplexity (version gratuite)', why: "Top ! Perplexity explore le web en temps réel et cite des liens cliquables derrière chaque chiffre pour que tu puisses vérifier la source." },
      { id: 'notebooklm', label: 'NotebookLM', why: "NotebookLM ne cherche pas sur Internet : il travaille uniquement sur les PDF que tu lui donnes déjà." },
      { id: 'muse', label: 'Meta AI / Muse', why: "Meta AI est orienté créativité visuelle/réseaux, pas recherche documentaire fiable pour un TFE." },
    ],
    correctId: 'perplexity',
    chosenToolName: 'Perplexity',
    chosenToolTip: 'Explorer la problématique & vérifier les chiffres via les liens cliquables.',
  },
  {
    id: 'tfe-2',
    roleTitle: '2. Cadre théorique & 10 articles PDF',
    emoji: '📚',
    situation:
      "Tu as rassemblé 10 articles scientifiques et chapitres de cours en PDF. Tu veux les croiser et les synthétiser SANS que l'IA n'invente des auteurs hors de tes fichiers.",
    options: [
      { id: 'grok', label: 'Grok (xAI)', why: "Grok est branché sur l'actu des réseaux X et risque de mélanger tes sources académiques avec des posts web." },
      { id: 'notebooklm', label: 'NotebookLM (100 % gratuit)', why: "Exact ! NotebookLM répond UNIQUEMENT à partir de TES PDF importés (quasi zéro invention hors sources) et crée même un audio de révision." },
      { id: 'chatgpt', label: 'ChatGPT (sans fichiers)', why: "Sans ancrage strict sur tes PDF, un chatbot classique peut extrapoler ou inventer des références." },
    ],
    correctId: 'notebooklm',
    chosenToolName: 'NotebookLM',
    chosenToolTip: 'Croiser mes PDF du cadre théorique sans aucune invention hors sources.',
  },
  {
    id: 'tfe-3',
    roleTitle: '3. Stats, Graphiques ou Code (hors données privées)',
    emoji: '🧮',
    situation:
      "Pour ta partie méthodologique (données anonymisées), tu bloques sur une formule Excel, un test statistique, un script ou un schéma explicatif clair.",
    options: [
      { id: 'claude-deepseek', label: 'Claude ou DeepSeek / Qwen (gratuits)', why: "Parfait ! Claude brille pour le code et les schémas/graphiques interactifs, et DeepSeek / Qwen offrent un raisonnement mathématique gratuit très puissant (tant qu'il n'y a aucune donnée privée)." },
      { id: 'perplexity', label: 'Perplexity', why: "Perplexity est fait pour la recherche web sourcée, moins pour débugger un script ou construire un schéma interactif." },
      { id: 'grok', label: 'Grok', why: "Moins adapté que Claude ou DeepSeek pour des graphiques propres et du raisonnement scientifique rigoureux." },
    ],
    correctId: 'claude-deepseek',
    chosenToolName: 'Claude / DeepSeek',
    chosenToolTip: 'Déboguer mes formules, statistiques et schémas (sur données anonymisées).',
  },
  {
    id: 'tfe-4',
    roleTitle: '4. Partie pratique & Données sensibles de stage (RGPD)',
    emoji: '🛡️',
    situation:
      "Tu veux faire relire l'analyse de ta partie pratique (entreprise, exploitation, clinique, école ou institution) qui contient des éléments confidentiels.",
    options: [
      { id: 'deepseek', label: 'DeepSeek / Kimi', why: "Attention ! Leurs serveurs sont hors UE : on n'y envoie JAMAIS de données confidentielles de stage ou de TFE !" },
      { id: 'copilot-euria', label: 'Microsoft Copilot (HECh 365) ou Euria / Lumo', why: "Réflexe en or ! Ton compte @hech.be protège tes données dans Copilot 365, et Euria (Infomaniak) / Lumo (Proton) sont hébergés en Suisse sans entraînement sur tes textes." },
      { id: 'manus', label: 'Manus', why: "Manus est un agent autonome sur le cloud (hors UE) : jamais de données sensibles ni de rédaction automatique de TFE !" },
    ],
    correctId: 'copilot-euria',
    chosenToolName: 'Copilot (HECh 365) / Euria',
    chosenToolTip: 'Relire ma partie pratique confidentielle en 100 % conformité RGPD.',
  },
  {
    id: 'tfe-5',
    roleTitle: '5. Préparer la défense orale devant le jury',
    emoji: '🎤',
    situation:
      "Ton TFE est déposé ! Il te reste 3 jours pour t'entraîner à présenter ton travail en 10 minutes et répondre aux questions pièges du jury.",
    options: [
      { id: 'chatgpt-voice', label: 'ChatGPT (mode vocal) ou Copilot HECh', why: "Excellent ! Le mode vocal de ChatGPT (ou un jeu de rôle questions/réponses sur Copilot HECh) te permet de simuler un vrai jury bienveillant mais exigeant !" },
      { id: 'qwen', label: 'Un générateur d\'images seul', why: "Un générateur d'images ne t'aidera pas à t'entraîner à répondre oralement aux questions du jury." },
      { id: 'perplexity', label: 'Perplexity seul', why: "Perplexity est un moteur de recherche, pas un simulateur d'entretien oral." },
    ],
    correctId: 'chatgpt-voice',
    chosenToolName: 'ChatGPT (Vocal) / Copilot',
    chosenToolTip: 'Simuler les questions du jury et fluidifier ma présentation orale.',
  },
];

export default function TfeAiTeamChallenge({ darkMode, onSavePromptToNotebook }) {
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState(null);
  const [completed, setCompleted] = useState(false);
  const [copiedRoadmap, setCopiedRoadmap] = useState(false);
  const [savedRoadmap, setSavedRoadmap] = useState(false);

  const stage = TFE_STAGES[idx];
  const pickedObj = stage.options.find((o) => o.id === picked);
  const isCorrect = picked === stage.correctId;

  const roadmapText = `FEUILLE DE ROUTE IA POUR MON TFE (HECh · 100 % Gratuit & Inclus)\n` +
    TFE_STAGES.map((s) => `- ${s.roleTitle} → ${s.chosenToolName} (${s.chosenToolTip})`).join('\n');

  const handlePick = (optId) => {
    if (picked) return;
    setPicked(optId);
    if (optId === stage.correctId) {
      sounds.playSuccess();
    } else {
      sounds.playPop();
    }
  };

  const handleNext = () => {
    sounds.playPop();
    if (idx + 1 < TFE_STAGES.length) {
      setIdx((i) => i + 1);
      setPicked(null);
    } else {
      setCompleted(true);
      confetti({ particleCount: 75, spread: 75, origin: { y: 0.6 } });
    }
  };

  const handleCopyRoadmap = () => {
    navigator.clipboard.writeText(roadmapText);
    sounds.playSuccess();
    setCopiedRoadmap(true);
    setTimeout(() => setCopiedRoadmap(false), 2000);
  };

  const handleSaveRoadmap = () => {
    if (typeof onSavePromptToNotebook === 'function') {
      onSavePromptToNotebook({
        id: 'tfe-roadmap-5-ia',
        title: '🎓 Ma Feuille de Route TFE (5 IA Gratuites HECh)',
        text: roadmapText,
      });
      setSavedRoadmap(true);
      sounds.playSuccess();
    }
  };

  const cardBg = darkMode ? 'bg-slate-900 border-slate-700 text-slate-100' : 'bg-white border-slate-200 text-slate-800';
  const mutedCls = darkMode ? 'text-slate-400' : 'text-slate-600';

  if (completed) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className={`rounded-3xl border-2 p-6 space-y-5 ${
          darkMode ? 'bg-emerald-950/30 border-emerald-600/70' : 'bg-emerald-50/80 border-emerald-300'
        }`}
      >
        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          <div className="flex -space-x-3 shrink-0">
            <img src="/images/sare-ai/avatar_fille_pixar.jpg" alt="Étudiante" className="w-14 h-14 rounded-2xl object-cover ring-2 ring-white shadow-sm" />
            <img src="/images/sare-ai/avatar_garcon_pixar.jpg" alt="Étudiant" className="w-14 h-14 rounded-2xl object-cover ring-2 ring-white shadow-sm" />
          </div>
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase text-emerald-600 dark:text-emerald-400">
              <GraduationCap className="w-4 h-4" /> Équipe TFE au complet !
            </div>
            <h4 className="font-['Outfit'] font-black text-xl">
              Ta Feuille de Route « 5 IA Gratuites pour mon TFE »
            </h4>
            <p className={`text-xs sm:text-sm ${mutedCls}`}>
              Garde ce mémo dans ton Carnet IA pour savoir quel outil sortir à chaque phase de ton TFE.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {TFE_STAGES.map((s) => (
            <div key={s.id} className={`p-3.5 rounded-2xl border text-xs space-y-1 ${cardBg}`}>
              <div className="font-extrabold text-indigo-600 dark:text-indigo-400">
                {s.emoji} {s.roleTitle}
              </div>
              <div className="font-black text-sm">{s.chosenToolName}</div>
              <p className={mutedCls}>{s.chosenToolTip}</p>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2.5 pt-2">
          <button
            type="button"
            onClick={handleCopyRoadmap}
            className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
          >
            {copiedRoadmap ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            {copiedRoadmap ? 'Feuille de route copiée !' : 'Copier ma feuille de route TFE'}
          </button>

          <button
            type="button"
            onClick={handleSaveRoadmap}
            className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Star className={`w-3.5 h-3.5 ${savedRoadmap ? 'fill-white' : ''}`} />
            {savedRoadmap ? 'Enregistré dans Mon Carnet IA !' : 'Garder dans Mon Carnet IA'}
          </button>

          <button
            type="button"
            onClick={() => { sounds.playPop(); setIdx(0); setPicked(null); setCompleted(false); }}
            className={`ml-auto px-3.5 py-2 rounded-xl border text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer ${cardBg}`}
          >
            <RotateCcw className="w-3.5 h-3.5" /> Recommencer
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Bandeau Opération TFE */}
      <div className={`p-4 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
        darkMode ? 'bg-indigo-950/35 border-indigo-800/60' : 'bg-indigo-50/70 border-indigo-200'
      }`}>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center shrink-0">
            <GraduationCap className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-['Outfit'] font-black text-base">
              Opération TFE : Compose ton Équipe de 5 IA Gratuites
            </h4>
            <p className={`text-xs ${mutedCls}`}>
              Valable pour tous les TFE de la HECh (économie, agronomie, technique, social, santé, pédagogie) · Sans score.
            </p>
          </div>
        </div>
        <span className="px-3 py-1 rounded-full bg-white/80 dark:bg-slate-800 border border-indigo-200 dark:border-slate-700 text-xs font-extrabold text-indigo-600 dark:text-indigo-400 shrink-0">
          Phase TFE {idx + 1} / {TFE_STAGES.length}
        </span>
      </div>

      {/* Pilules des 5 phases TFE */}
      <div className="grid grid-cols-5 gap-1.5">
        {TFE_STAGES.map((s, i) => (
          <button
            key={s.id}
            type="button"
            onClick={() => { sounds.playPop(); setIdx(i); setPicked(null); }}
            className={`p-2 rounded-xl border text-center text-[11px] font-bold transition cursor-pointer ${
              i === idx
                ? 'bg-indigo-600 border-indigo-600 text-white'
                : i < idx
                ? darkMode ? 'bg-emerald-950/30 border-emerald-700 text-emerald-300' : 'bg-emerald-50 border-emerald-200 text-emerald-700'
                : cardBg
            }`}
          >
            <span className="mr-1">{s.emoji}</span>
            <span className="hidden sm:inline">Phase {i + 1}</span>
          </button>
        ))}
      </div>

      {/* Carte Situation TFE */}
      <AnimatePresence mode="wait">
        <motion.div
          key={stage.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          className={`p-5 rounded-2xl border space-y-4 ${cardBg}`}
        >
          <div>
            <div className="text-xs font-extrabold uppercase tracking-wider text-indigo-500 mb-1">
              {stage.emoji} {stage.roleTitle}
            </div>
            <p className="text-sm sm:text-base font-bold leading-relaxed">{stage.situation}</p>
          </div>

          <div className="grid grid-cols-1 gap-2.5">
            {stage.options.map((opt) => {
              const selected = picked === opt.id;
              const right = opt.id === stage.correctId;
              let cls = darkMode
                ? 'bg-slate-800/80 border-slate-700 hover:border-indigo-400'
                : 'bg-slate-50/80 border-slate-200 hover:border-indigo-400';
              if (picked) {
                if (right) cls = 'bg-emerald-500/15 border-emerald-500 text-emerald-800 dark:text-emerald-200';
                else if (selected) cls = 'bg-rose-500/15 border-rose-500 text-rose-800 dark:text-rose-200';
                else cls = 'opacity-50 ' + cls;
              }
              return (
                <button
                  key={opt.id}
                  type="button"
                  disabled={!!picked}
                  onClick={() => handlePick(opt.id)}
                  className={`p-3.5 rounded-xl border text-left font-bold text-xs sm:text-sm flex items-center justify-between gap-2 transition cursor-pointer ${cls}`}
                >
                  <span>{opt.label}</span>
                  {picked && right && <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />}
                  {picked && selected && !right && <XCircle className="w-4 h-4 text-rose-500 shrink-0" />}
                </button>
              );
            })}
          </div>

          {pickedObj && (
            <div
              className={`p-4 rounded-xl border text-xs sm:text-sm space-y-3 ${
                isCorrect
                  ? darkMode ? 'bg-emerald-950/35 border-emerald-700 text-emerald-100' : 'bg-emerald-50 border-emerald-200 text-emerald-900'
                  : darkMode ? 'bg-amber-950/35 border-amber-700 text-amber-100' : 'bg-amber-50 border-amber-200 text-amber-900'
              }`}
            >
              <p className="font-medium leading-relaxed">
                {isCorrect ? '✅ ' : '💡 '}
                {pickedObj.why}
              </p>
              <div className="flex items-center gap-2">
                {!isCorrect && (
                  <button
                    type="button"
                    onClick={() => { sounds.playPop(); setPicked(null); }}
                    className="px-3.5 py-2 rounded-xl bg-white/80 dark:bg-slate-800 border border-amber-400 text-xs font-bold cursor-pointer"
                  >
                    Réessayer cette phase
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleNext}
                  className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  {idx + 1 < TFE_STAGES.length ? 'Phase TFE suivante' : 'Voir ma Feuille de Route TFE'} <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
