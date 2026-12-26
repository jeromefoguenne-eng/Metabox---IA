import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  BookMarked,
  Moon,
  Sun,
  Eye,
  Flame,
  FileText,
  Compass,
  LayoutGrid,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Lightbulb,
  Wrench,
  MessageSquareCode,
  Trophy,
  AlertCircle,
  ExternalLink,
  Star,
  ShieldCheck,
  Lock,
} from 'lucide-react';
import { SARE_AI_MODULES, URGENCY_FILTERS, VERIF_CHECKLIST } from '../../data/sareAiModulesData';
import { BRANCHING_MODULES } from '../../data/sareAiBranchingData';
import BranchingItineraryPlayer from './BranchingItineraryPlayer';
import InteractivePromptBuilder from './InteractivePromptBuilder';
import SareAiChallenges from './SareAiChallenges';
import MyAiNotebookDrawer from './MyAiNotebookDrawer';
import AiVendingMachine from './AiVendingMachine';
import AiSpeedDatingTinder from './AiSpeedDatingTinder';
import TfeAiTeamChallenge from './TfeAiTeamChallenge';
import PromptingMethodsLab from './PromptingMethodsLab';
import ResearchFunnelLab from './ResearchFunnelLab';
import ResearchEquationBuilder from './ResearchEquationBuilder';
import DetectiveSourcesGame from './DetectiveSourcesGame';
import { sounds } from '../../utils/soundEffects';

const FILTER_ICONS = { LayoutGrid, Flame, FileText, Compass };

const ACCENT_STYLES = {
  blue: { badge: 'bg-sky-500/15 text-sky-700 border-sky-200', ring: 'border-t-sky-500', num: 'bg-sky-600' },
  teal: { badge: 'bg-teal-500/15 text-teal-700 border-teal-200', ring: 'border-t-teal-500', num: 'bg-teal-600' },
  emerald: { badge: 'bg-emerald-500/15 text-emerald-700 border-emerald-200', ring: 'border-t-emerald-500', num: 'bg-emerald-600' },
  purple: { badge: 'bg-purple-500/15 text-purple-700 border-purple-200', ring: 'border-t-purple-500', num: 'bg-purple-600' },
  orange: { badge: 'bg-amber-500/15 text-amber-700 border-amber-200', ring: 'border-t-amber-500', num: 'bg-amber-500' },
  rose: { badge: 'bg-rose-500/15 text-rose-700 border-rose-200', ring: 'border-t-rose-500', num: 'bg-rose-600' },
  indigo: { badge: 'bg-indigo-500/15 text-indigo-700 border-indigo-200', ring: 'border-t-indigo-500', num: 'bg-indigo-600' },
};

const STEP_LABELS = [
  { num: 1, title: 'Mon problème', icon: AlertCircle },
  { num: 2, title: "Ce que l'IA fait", icon: Lightbulb },
  { num: 3, title: 'Quel outil ?', icon: Wrench },
  { num: 4, title: 'Comment demander ?', icon: MessageSquareCode },
  { num: 5, title: 'Mon petit défi', icon: Trophy },
];

export default function SareAiModulesView({ onAddXp }) {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedModuleId, setSelectedModuleId] = useState(null);
  const [activeStep, setActiveStep] = useState(1);
  const [darkMode, setDarkMode] = useState(false);
  const [dysMode, setDysMode] = useState(false);
  const [isNotebookOpen, setIsNotebookOpen] = useState(false);
  const [checkedSituations, setCheckedSituations] = useState({});
  const [module4Step5Tab, setModule4Step5Tab] = useState('tinder'); // 'tinder' | 'tfe'

  // Carnet IA persisté en localStorage (parcours 100 % à la carte, sans scores ni niveaux)
  const [savedTools, setSavedTools] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('sare_ai_saved_tools') || '[]');
    } catch { return []; }
  });
  const [savedPrompts, setSavedPrompts] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('sare_ai_saved_prompts') || '[]');
    } catch { return []; }
  });

  useEffect(() => {
    localStorage.setItem('sare_ai_saved_tools', JSON.stringify(savedTools));
  }, [savedTools]);

  useEffect(() => {
    localStorage.setItem('sare_ai_saved_prompts', JSON.stringify(savedPrompts));
  }, [savedPrompts]);

  const activeModule = SARE_AI_MODULES.find((m) => m.id === selectedModuleId);
  const currentFilterObj = URGENCY_FILTERS.find((f) => f.id === activeFilter) || URGENCY_FILTERS[0];
  const visibleModules = SARE_AI_MODULES.filter((m) => currentFilterObj.moduleIds.includes(m.id));

  const openModule = (mod) => {
    if (mod.status !== 'ready') return;
    sounds.playPop();
    setSelectedModuleId(mod.id);
    setActiveStep(1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleSaveTool = (tool) => {
    sounds.playPop();
    setSavedTools((prev) =>
      prev.some((t) => t.id === tool.id) ? prev.filter((t) => t.id !== tool.id) : [...prev, tool]
    );
  };

  const handleToggleSavePrompt = (promptObj) => {
    setSavedPrompts((prev) =>
      prev.some((p) => p.id === promptObj.id) ? prev.filter((p) => p.id !== promptObj.id) : [...prev, promptObj]
    );
  };

  const handleCompleteChallenge = () => {
    // Parcours libre à la carte : aucun score ni XP forcé
  };

  const containerCls = darkMode
    ? 'bg-slate-900 text-slate-100 border-slate-800'
    : 'bg-slate-50/80 text-slate-800 border-slate-200';
  const cardCls = darkMode
    ? 'bg-slate-800/90 border-slate-700 text-slate-100'
    : 'bg-white border-slate-200 text-slate-800';
  const mutedCls = darkMode ? 'text-slate-400' : 'text-slate-600';
  const dysCls = dysMode ? 'tracking-wide leading-loose text-[15px]' : '';

  return (
    <div className={`rounded-3xl border p-4 sm:p-6 lg:p-8 shadow-sm transition-colors duration-300 ${containerCls} ${dysCls}`}>
      {/* =====================================================================
          BARRE SUPÉRIEURE SARE — IDENTITÉ HECh + ACCESSIBILITÉ + CARNET IA
          ===================================================================== */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-6 border-b border-slate-200/70 dark:border-slate-800">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-white border border-slate-200 p-1.5 shadow-2xs flex items-center justify-center shrink-0">
            <img src="/images/hech_logo_officiel.png" alt="HECh" className="w-full h-full object-contain" />
          </div>
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-indigo-500">
              <Sparkles className="w-3.5 h-3.5" /> Parcours SARE · Aide à la Réussite
            </div>
            <h1 className="text-xl sm:text-2xl font-['Outfit'] font-black tracking-tight">
              L'IA au service de ma réussite étudiante
            </h1>
          </div>
        </div>

        {/* Outils d'accessibilité & Mon Carnet IA */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => { sounds.playPop(); setDysMode((v) => !v); }}
            className={`px-3 py-2 rounded-xl border text-xs font-bold flex items-center gap-1.5 cursor-pointer transition ${
              dysMode
                ? 'bg-indigo-600 border-indigo-600 text-white'
                : darkMode ? 'bg-slate-800 border-slate-700 text-slate-200' : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'
            }`}
            title="Activer l'espacement confort lecture"
          >
            <Eye className="w-3.5 h-3.5" /> Confort lecture
          </button>

          <button
            type="button"
            onClick={() => { sounds.playPop(); setDarkMode((v) => !v); }}
            className={`p-2 rounded-xl border cursor-pointer transition ${
              darkMode ? 'bg-slate-800 border-slate-700 text-amber-400' : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'
            }`}
            title={darkMode ? 'Mode clair' : 'Mode sombre'}
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={() => { sounds.playPop(); setIsNotebookOpen(true); }}
            className="px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-extrabold flex items-center gap-2 shadow-xs cursor-pointer transition"
          >
            <BookMarked className="w-4 h-4" />
            <span>Mon Carnet IA</span>
            <span className="px-1.5 py-0.5 rounded-md bg-white/25 text-[11px]">
              {savedTools.length + savedPrompts.length}
            </span>
          </button>
        </div>
      </div>

      {/* =====================================================================
          VUE 1 : PAGE D'ACCUEIL « GPS DES 8 DIFFICULTÉS »
          ===================================================================== */}
      <AnimatePresence mode="wait">
        {!activeModule ? (
          <motion.div
            key="gps-home"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="space-y-6"
          >
            {/* Bandeau d'accueil bienveillant — 100 % à la carte */}
            <div className={`rounded-2xl border p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5 ${
              darkMode
                ? 'bg-gradient-to-r from-indigo-950/70 to-slate-800 border-indigo-800/50'
                : 'bg-gradient-to-r from-indigo-50 via-white to-amber-50/60 border-indigo-100'
            }`}>
              <div className="space-y-1.5 max-w-2xl">
                <h2 className="text-lg sm:text-xl font-['Outfit'] font-black">
                  Sur quoi bloques-tu aujourd'hui ?
                </h2>
                <p className={`text-sm ${mutedCls}`}>
                  C'est <strong>100 % à la carte</strong> : choisis uniquement la difficulté que tu rencontres en ce moment, sans score ni obligation de tout faire. Chaque module propose <strong>5 étapes concrètes</strong>, des <strong>outils gratuits</strong> et des <strong>prompts prêts à copier</strong>.
                </p>
              </div>
              <div className={`px-4 py-3.5 rounded-2xl border max-w-xs shrink-0 flex items-center gap-3 ${cardCls}`}>
                <div className="flex -space-x-3 shrink-0">
                  <img
                    src="/images/sare-ai/avatar_fille_pixar.jpg"
                    alt="Étudiante SARE"
                    className="w-11 h-11 rounded-full object-cover ring-2 ring-white dark:ring-slate-800 shadow-xs"
                  />
                  <img
                    src="/images/sare-ai/avatar_garcon_pixar.jpg"
                    alt="Étudiant SARE"
                    className="w-11 h-11 rounded-full object-cover ring-2 ring-white dark:ring-slate-800 shadow-xs"
                  />
                </div>
                <div className="text-xs leading-relaxed">
                  <div className="font-extrabold text-indigo-600 dark:text-indigo-400 mb-0.5">
                    Libre et à ton rythme
                  </div>
                  <span className={mutedCls}>
                    Pioche tes outils et prompts préférés dans <strong>Mon Carnet IA</strong>.
                  </span>
                </div>
              </div>
            </div>

            {/* Filtres rapides « Mode Urgence » */}
            <div className="flex flex-wrap items-center gap-2">
              {URGENCY_FILTERS.map((f) => {
                const Icon = FILTER_ICONS[f.icon] || LayoutGrid;
                const active = activeFilter === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => { sounds.playPop(); setActiveFilter(f.id); }}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition flex items-center gap-1.5 cursor-pointer ${
                      active
                        ? 'bg-indigo-600 border-indigo-600 text-white shadow-sm'
                        : darkMode
                        ? 'bg-slate-800 border-slate-700 text-slate-300 hover:border-indigo-400'
                        : 'bg-white border-slate-200 text-slate-700 hover:border-indigo-300'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    {f.label}
                  </button>
                );
              })}
            </div>

            {/* Grille des 8 Thématiques avec illustrations dédiées */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
              {visibleModules.map((mod) => {
                const style = ACCENT_STYLES[mod.accent] || ACCENT_STYLES.indigo;
                const isReady = mod.status === 'ready';
                return (
                  <motion.div
                    key={mod.id}
                    whileHover={isReady ? { y: -5 } : {}}
                    onClick={() => openModule(mod)}
                    className={`group rounded-2xl border border-t-4 overflow-hidden flex flex-col justify-between transition shadow-2xs ${style.ring} ${cardCls} ${
                      isReady ? 'cursor-pointer hover:shadow-lg' : 'opacity-85 cursor-default'
                    }`}
                  >
                    <div>
                      {/* Illustration 16:9 dédiée à la difficulté */}
                      <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-100 dark:bg-slate-900">
                        {mod.image && (
                          <img
                            src={mod.image}
                            alt={mod.shortTitle}
                            loading="lazy"
                            className={`w-full h-full object-cover transition-transform duration-500 ${
                              isReady ? 'group-hover:scale-105' : 'grayscale-[25%]'
                            }`}
                          />
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/55 via-transparent to-transparent" />
                        <span className={`absolute top-3 left-3 w-7 h-7 rounded-xl text-white font-black text-xs flex items-center justify-center shadow-md ${style.num}`}>
                          {mod.id}
                        </span>
                        {isReady ? (
                          <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-white/90 text-slate-800 shadow-xs backdrop-blur-xs">
                            <Clock className="w-3 h-3 text-indigo-600" /> {mod.duration}
                          </span>
                        ) : (
                          <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-slate-900/80 text-white backdrop-blur-xs">
                            <Lock className="w-3 h-3" /> Par {mod.owner} · Bientôt
                          </span>
                        )}
                      </div>

                      <div className="p-5 pb-3">
                        <h3 className="font-bold text-sm leading-snug mb-2">
                          {mod.problemTitle}
                        </h3>
                        <p className={`text-xs leading-relaxed ${mutedCls}`}>
                          {mod.summary}
                        </p>
                      </div>
                    </div>

                    <div className="px-5 py-3.5 border-t border-slate-100 dark:border-slate-700/70 flex items-center justify-between">
                      <span className={`text-[11px] font-semibold ${mutedCls}`}>
                        {mod.shortTitle}
                      </span>
                      {isReady ? (
                        <span className="inline-flex items-center gap-1 text-xs font-extrabold text-indigo-600 dark:text-indigo-400 shrink-0">
                          Ouvrir <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                        </span>
                      ) : (
                        <span className="text-[11px] italic text-slate-400 shrink-0">En préparation</span>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        ) : BRANCHING_MODULES[activeModule.id] ? (
          <BranchingItineraryPlayer
            moduleInfo={activeModule}
            tree={BRANCHING_MODULES[activeModule.id]}
            darkMode={darkMode}
            savedTools={savedTools}
            savedPrompts={savedPrompts}
            onToggleSaveTool={handleToggleSaveTool}
            onToggleSavePrompt={handleToggleSavePrompt}
            onBackToHome={() => { sounds.playPop(); setSelectedModuleId(null); }}
          />
        ) : (
          /* =====================================================================
             VUE 2 : PARCOURS GUIDÉ CLASSIQUE (MODULES 1 À 3 QUAND PRÊTS)
             ===================================================================== */
          <motion.div
            key={`module-${activeModule.id}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="space-y-6"
          >
            {/* Barre de retour + titre du module */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => { sounds.playPop(); setSelectedModuleId(null); }}
                className={`px-3.5 py-2 rounded-xl border text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition ${
                  darkMode ? 'bg-slate-800 border-slate-700 hover:bg-slate-700' : 'bg-white border-slate-200 hover:bg-slate-100'
                }`}
              >
                <ArrowLeft className="w-4 h-4" /> Retour aux 8 thématiques
              </button>

              <div className="flex items-center gap-2 text-xs font-bold">
                <span className="px-2.5 py-1 rounded-lg bg-indigo-600 text-white">
                  Thématique {activeModule.id} / 8
                </span>
                <span className={mutedCls}>{activeModule.shortTitle}</span>
              </div>
            </div>

            {/* Titre problème + vignette illustrée */}
            <div className={`p-5 rounded-2xl border flex flex-col md:flex-row items-start md:items-center gap-5 ${cardCls}`}>
              {activeModule.image && (
                <img
                  src={activeModule.image}
                  alt={activeModule.shortTitle}
                  className="w-full md:w-44 aspect-[16/9] rounded-xl object-cover shrink-0 border border-slate-200/60 dark:border-slate-700 shadow-2xs"
                />
              )}
              <div className="flex-1 min-w-0">
                <h2 className="text-lg sm:text-xl font-['Outfit'] font-black">
                  {activeModule.problemTitle}
                </h2>
                {/* Conseil du SARE */}
                <div className={`mt-3 p-3 rounded-xl text-xs sm:text-sm flex items-start gap-2.5 ${
                  darkMode ? 'bg-amber-950/40 border border-amber-800/50 text-amber-200' : 'bg-amber-50 border border-amber-200 text-amber-900'
                }`}>
                  <Lightbulb className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                  <span><strong>Conseil du SARE :</strong> {activeModule.sareTip}</span>
                </div>
              </div>
            </div>

            {/* Stepper interactif 5 étapes */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
              {STEP_LABELS.map((s) => {
                const Icon = s.icon;
                const active = activeStep === s.num;
                const passed = activeStep > s.num;
                return (
                  <button
                    key={s.num}
                    type="button"
                    onClick={() => { sounds.playPop(); setActiveStep(s.num); }}
                    className={`p-3 rounded-2xl border text-left transition flex items-center gap-2.5 cursor-pointer ${
                      active
                        ? 'bg-indigo-600 border-indigo-600 text-white shadow-sm'
                        : passed
                        ? darkMode
                          ? 'bg-emerald-950/35 border-emerald-800 text-emerald-300'
                          : 'bg-emerald-50 border-emerald-200 text-emerald-800'
                        : darkMode
                        ? 'bg-slate-800 border-slate-700 text-slate-300 hover:border-indigo-500'
                        : 'bg-white border-slate-200 text-slate-600 hover:border-indigo-300'
                    }`}
                  >
                    <div className={`w-7 h-7 rounded-xl flex items-center justify-center shrink-0 text-xs font-black ${
                      active ? 'bg-white/20 text-white' : passed ? 'bg-emerald-500 text-white' : 'bg-slate-200 dark:bg-slate-700'
                    }`}>
                      {passed ? '✓' : s.num}
                    </div>
                    <div className="min-w-0">
                      <div className="text-[10px] uppercase font-bold opacity-75">Étape {s.num}</div>
                      <div className="text-xs font-bold truncate">{s.title}</div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Contenu de l'étape active */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`step-${activeModule.id}-${activeStep}`}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
                className={`rounded-2xl border p-5 sm:p-6 shadow-xs ${cardCls}`}
              >
                {/* ÉTAPE 1 : MON PROBLÈME */}
                {activeStep === 1 && (
                  <div className="space-y-4">
                    <h3 className="text-lg font-bold">{activeModule.step1.headline}</h3>
                    <p className={`text-xs ${mutedCls}`}>Coche les phrases qui te parlent (auto-diagnostic rapide) :</p>
                    <div className="space-y-2.5">
                      {activeModule.step1.situations.map((sit, i) => {
                        const key = `${activeModule.id}-${i}`;
                        const checked = !!checkedSituations[key];
                        return (
                          <button
                            key={key}
                            type="button"
                            onClick={() => {
                              sounds.playPop();
                              setCheckedSituations((p) => ({ ...p, [key]: !p[key] }));
                            }}
                            className={`w-full p-4 rounded-xl border text-left text-sm flex items-start gap-3 transition cursor-pointer ${
                              checked
                                ? 'bg-indigo-500/10 border-indigo-500 font-semibold'
                                : darkMode ? 'bg-slate-900/70 border-slate-700' : 'bg-slate-50 border-slate-200'
                            }`}
                          >
                            <span className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 mt-0.5 text-xs ${
                              checked ? 'bg-indigo-600 border-indigo-600 text-white' : 'border-slate-400'
                            }`}>
                              {checked ? '✓' : ''}
                            </span>
                            <span>« {sit} »</span>
                          </button>
                        );
                      })}
                    </div>
                    <div className={`p-4 rounded-xl text-sm font-medium ${darkMode ? 'bg-indigo-950/40 text-indigo-200' : 'bg-indigo-50 text-indigo-900'}`}>
                      🎯 <strong>Bonne nouvelle :</strong> {activeModule.step1.takeaway}
                    </div>
                  </div>
                )}

                {/* ÉTAPE 2 : CE QUE L'IA PEUT FAIRE POUR M'AIDER */}
                {activeStep === 2 && (
                  <div className="space-y-5">
                    <h3 className="text-lg font-bold">{activeModule.step2.headline}</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {activeModule.step2.canDo.map((item, idx) => (
                        <div key={idx} className={`p-4 rounded-2xl border ${darkMode ? 'bg-slate-900/70 border-slate-700' : 'bg-emerald-50/50 border-emerald-200/80'}`}>
                          <div className="font-bold text-sm text-emerald-600 dark:text-emerald-400 mb-1.5 flex items-center gap-1.5">
                            <CheckCircle2 className="w-4 h-4 shrink-0" /> {item.title}
                          </div>
                          <p className={`text-xs leading-relaxed ${mutedCls}`}>{item.desc}</p>
                        </div>
                      ))}
                    </div>

                    {/* Encart spécial Grille V.E.R.I.F. pour le Module 8 */}
                    {activeModule.id === 8 && (
                      <div className={`p-4 rounded-2xl border ${darkMode ? 'bg-indigo-950/35 border-indigo-800' : 'bg-indigo-50/70 border-indigo-200'}`}>
                        <div className="flex items-center gap-2 font-bold text-sm mb-3">
                          <ShieldCheck className="w-4 h-4 text-indigo-500" /> Mémo V.E.R.I.F. (à appliquer avant chaque remise)
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-5 gap-2.5">
                          {VERIF_CHECKLIST.map((v) => (
                            <div key={v.letter} className={`p-3 rounded-xl border text-xs ${darkMode ? 'bg-slate-900 border-slate-700' : 'bg-white border-indigo-100'}`}>
                              <span className="inline-flex w-6 h-6 rounded-lg bg-indigo-600 text-white font-black items-center justify-center mb-1.5">
                                {v.letter}
                              </span>
                              <div className="font-bold mb-0.5">{v.title}</div>
                              <p className={`text-[11px] ${mutedCls}`}>{v.desc}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className={`p-4 rounded-2xl border ${darkMode ? 'bg-rose-950/30 border-rose-800/60' : 'bg-rose-50 border-rose-200'}`}>
                      <div className="font-bold text-xs uppercase tracking-wider text-rose-600 dark:text-rose-300 mb-2">
                        ⚠️ Ce que je garde pour moi (Vigilance SARE)
                      </div>
                      <ul className="space-y-1.5 text-xs sm:text-sm">
                        {activeModule.step2.limits.map((lim, i) => (
                          <li key={i}>• {lim}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}

                {/* ÉTAPE 3 : QUEL OUTIL UTILISER ? */}
                {activeStep === 3 && (
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-lg font-bold">{activeModule.step3.headline}</h3>
                      <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
                        ✨ 100 % versions gratuites & incluses HECh
                      </span>
                    </div>
                    {activeModule.id === 4 ? (
                      <AiVendingMachine
                        darkMode={darkMode}
                        savedTools={savedTools}
                        onToggleSaveTool={handleToggleSaveTool}
                      />
                    ) : activeModule.id === 5 ? (
                      <ResearchFunnelLab
                        darkMode={darkMode}
                        savedTools={savedTools}
                        onToggleSaveTool={handleToggleSaveTool}
                      />
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {activeModule.step3.tools.map((tool) => {
                        const isSaved = savedTools.some((t) => t.id === tool.id);
                        return (
                          <div key={tool.id} className={`p-4 rounded-2xl border flex flex-col justify-between gap-3 ${darkMode ? 'bg-slate-900/70 border-slate-700' : 'bg-slate-50/70 border-slate-200'}`}>
                            <div>
                              <div className="flex items-start justify-between gap-2 mb-2">
                                <div>
                                  <span className="inline-block px-2 py-0.5 rounded-md text-[10px] font-extrabold uppercase bg-indigo-500/15 text-indigo-600 dark:text-indigo-300 mb-1">
                                    {tool.category}
                                  </span>
                                  <h4 className="font-bold text-base">{tool.name}</h4>
                                </div>
                                <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 shrink-0">
                                  {tool.pricing}
                                </span>
                              </div>
                              <p className="text-xs sm:text-sm leading-relaxed mb-2">
                                <strong>✅ Point fort :</strong> {tool.strength}
                              </p>
                              <p className={`text-xs ${mutedCls}`}>
                                <strong>⚠️ Limite à connaître :</strong> {tool.limit}
                              </p>
                            </div>

                            <div className="flex items-center justify-between pt-2 border-t border-slate-200/60 dark:border-slate-700">
                              <button
                                type="button"
                                onClick={() => handleToggleSaveTool(tool)}
                                className={`px-3 py-1.5 rounded-xl text-xs font-bold border flex items-center gap-1.5 cursor-pointer transition ${
                                  isSaved
                                    ? 'bg-amber-500/15 border-amber-400 text-amber-600 dark:text-amber-300'
                                    : darkMode ? 'bg-slate-800 border-slate-700 text-slate-300' : 'bg-white border-slate-200 text-slate-600'
                                }`}
                              >
                                <Star className={`w-3.5 h-3.5 ${isSaved ? 'fill-amber-400 text-amber-400' : ''}`} />
                                {isSaved ? 'Dans mon Carnet' : 'Favori'}
                              </button>

                              {tool.url === '#carnet-verif' ? (
                                <button
                                  type="button"
                                  onClick={() => setIsNotebookOpen(true)}
                                  className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
                                >
                                  Ouvrir dans mon Carnet →
                                </button>
                              ) : (
                                <a
                                  href={tool.url}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="inline-flex items-center gap-1 text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline"
                                >
                                  Tester l'outil <ExternalLink className="w-3.5 h-3.5" />
                                </a>
                              )}
                            </div>
                          </div>
                        );
                      })}
                      </div>
                    )}
                  </div>
                )}

                {/* ÉTAPE 4 : COMMENT LUI DEMANDER ? */}
                {activeStep === 4 && (
                  <div className="space-y-6">
                    <h3 className="text-lg font-bold">{activeModule.step4.headline}</h3>
                    {activeModule.id === 4 ? (
                      <>
                        <PromptingMethodsLab
                          darkMode={darkMode}
                          savedPrompts={savedPrompts}
                          onToggleSavePrompt={handleToggleSavePrompt}
                        />
                        <div className="pt-4 border-t border-slate-200/70 dark:border-slate-800 space-y-3">
                          <h4 className="text-base font-bold">Comparateur rapide & Prompt à trous</h4>
                          <InteractivePromptBuilder
                            step4={activeModule.step4}
                            darkMode={darkMode}
                            savedPrompts={savedPrompts}
                            onToggleSavePrompt={handleToggleSavePrompt}
                          />
                        </div>
                      </>
                    ) : activeModule.id === 5 ? (
                      <>
                        <ResearchEquationBuilder
                          darkMode={darkMode}
                          savedPrompts={savedPrompts}
                          onToggleSavePrompt={handleToggleSavePrompt}
                        />
                        <div className="pt-4 border-t border-slate-200/70 dark:border-slate-800 space-y-3">
                          <h4 className="text-base font-bold">Comparateur Avant / Après</h4>
                          <InteractivePromptBuilder
                            step4={activeModule.step4}
                            darkMode={darkMode}
                            savedPrompts={savedPrompts}
                            onToggleSavePrompt={handleToggleSavePrompt}
                          />
                        </div>
                      </>
                    ) : (
                      <InteractivePromptBuilder
                        step4={activeModule.step4}
                        darkMode={darkMode}
                        savedPrompts={savedPrompts}
                        onToggleSavePrompt={handleToggleSavePrompt}
                      />
                    )}
                  </div>
                )}

                {/* ÉTAPE 5 : MON PETIT DÉFI PRATIQUE */}
                {activeStep === 5 && (
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-lg font-bold">{activeModule.step5.title}</h3>
                      <p className={`text-xs sm:text-sm ${mutedCls}`}>{activeModule.step5.subtitle}</p>
                    </div>
                    {activeModule.id === 4 ? (
                      <div className="space-y-4">
                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            onClick={() => { sounds.playPop(); setModule4Step5Tab('tinder'); }}
                            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold border cursor-pointer transition ${
                              module4Step5Tab === 'tinder'
                                ? 'bg-rose-500 border-rose-500 text-white shadow-sm'
                                : darkMode
                                ? 'bg-slate-800 border-slate-700 text-slate-200'
                                : 'bg-white border-slate-200 text-slate-700 hover:border-rose-300'
                            }`}
                          >
                            💘 Le Tinder des IA (15 LLM)
                          </button>
                          <button
                            type="button"
                            onClick={() => { sounds.playPop(); setModule4Step5Tab('tfe'); }}
                            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold border cursor-pointer transition ${
                              module4Step5Tab === 'tfe'
                                ? 'bg-indigo-600 border-indigo-600 text-white shadow-sm'
                                : darkMode
                                ? 'bg-slate-800 border-slate-700 text-slate-200'
                                : 'bg-white border-slate-200 text-slate-700 hover:border-indigo-300'
                            }`}
                          >
                            🎓 Opération TFE : Mon Équipe de 5 IA
                          </button>
                        </div>

                        {module4Step5Tab === 'tinder' ? (
                          <AiSpeedDatingTinder
                            darkMode={darkMode}
                            savedTools={savedTools}
                            onToggleSaveTool={handleToggleSaveTool}
                          />
                        ) : (
                          <TfeAiTeamChallenge
                            darkMode={darkMode}
                            onSavePromptToNotebook={handleToggleSavePrompt}
                          />
                        )}
                      </div>
                    ) : activeModule.id === 5 ? (
                      <DetectiveSourcesGame
                        darkMode={darkMode}
                        onSavePromptToNotebook={handleToggleSavePrompt}
                      />
                    ) : (
                      <SareAiChallenges
                        challengeId={activeModule.step5.challengeId}
                        darkMode={darkMode}
                        onComplete={() => handleCompleteChallenge(activeModule.id)}
                      />
                    )}
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            {/* Navigation Précédent / Suivant entre les 5 étapes */}
            <div className="flex items-center justify-between pt-2">
              <button
                type="button"
                disabled={activeStep === 1}
                onClick={() => { sounds.playPop(); setActiveStep((s) => Math.max(1, s - 1)); }}
                className={`px-4 py-2.5 rounded-xl border text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 disabled:opacity-40 cursor-pointer transition ${
                  darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200 hover:bg-slate-100'
                }`}
              >
                <ArrowLeft className="w-4 h-4" /> Étape précédente
              </button>

              {activeStep < 5 ? (
                <button
                  type="button"
                  onClick={() => { sounds.playPop(); setActiveStep((s) => Math.min(5, s + 1)); }}
                  className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 shadow-sm cursor-pointer transition"
                >
                  Étape suivante ({STEP_LABELS[activeStep].title}) <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    sounds.playPop();
                    const nextMod = SARE_AI_MODULES.find((m) => m.id === activeModule.id + 1 && m.status === 'ready');
                    if (nextMod) openModule(nextMod);
                    else setSelectedModuleId(null);
                  }}
                  className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 shadow-sm cursor-pointer transition"
                >
                  {activeModule.id < 8 ? `Passer à la thématique ${activeModule.id + 1}` : 'Retour au GPS des 8 thématiques'} <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Tiroir Mon Carnet IA */}
      <MyAiNotebookDrawer
        isOpen={isNotebookOpen}
        onClose={() => setIsNotebookOpen(false)}
        darkMode={darkMode}
        savedTools={savedTools}
        savedPrompts={savedPrompts}
        onRemoveTool={(id) => setSavedTools((prev) => prev.filter((t) => t.id !== id))}
        onRemovePrompt={(id) => setSavedPrompts((prev) => prev.filter((p) => p.id !== id))}
      />
    </div>
  );
}
