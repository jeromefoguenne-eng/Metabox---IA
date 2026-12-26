import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Heart,
  X,
  ShieldCheck,
  ShieldAlert,
  Sparkles,
  ExternalLink,
  Star,
  MessageCircleQuestion,
  RotateCcw,
  ArrowRight,
  Flame,
  LayoutGrid,
  Zap,
  Flag,
  BookOpen,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import {
  AI_DATING_PROFILES,
  SPEED_DATING_MISSIONS,
  DATING_FILTERS,
} from '../../data/aiSpeedDatingData';
import PixarScenePlayer from './PixarScenePlayer';
import ToolTutorialModal from './ToolTutorialModal';
import { sounds } from '../../utils/soundEffects';

function getActivePixarPlanId(mission, currentProfile, feedback) {
  if (feedback?.type === 'match') return 'plan04_match_joie';
  if (feedback?.type === 'miss' || feedback?.type === 'passed_good') return 'plan05_miss_humour';
  if (currentProfile?.id === 'copilot-hech') return 'plan07_react_copilot';
  if (['euria', 'lumo', 'mistral'].includes(currentProfile?.id)) return 'plan08_react_suisse_rgpd';
  if (['gemini', 'muse-meta'].includes(currentProfile?.id)) return 'plan09_react_gemini';
  if (currentProfile?.id === 'notebooklm') return 'plan10_react_notebooklm';
  if (currentProfile?.id === 'claude') return 'plan11_react_claude';
  if (currentProfile?.id === 'chatgpt') return 'plan12_react_chatgpt';
  if (['deepseek', 'qwen', 'zai'].includes(currentProfile?.id)) return 'plan13_react_maths_hors_ue';
  if (['perplexity', 'grok', 'manus'].includes(currentProfile?.id)) return 'plan14_react_detective_web';
  if (mission?.avatar?.includes('garcon')) return 'plan03_garcon_curieux';
  return 'plan02_fille_curieuse';
}

export default function AiSpeedDatingTinder({
  darkMode,
  savedTools = [],
  onToggleSaveTool,
  compact = false,
  initialMissionIndex = 0,
}) {
  const [mode, setMode] = useState('play'); // 'play' | 'explore'
  const [missionIdx, setMissionIdx] = useState(initialMissionIndex);
  const [candidateIdx, setCandidateIdx] = useState(0);
  const [swipeDir, setSwipeDir] = useState(0);
  const [showRgpdAnswer, setShowRgpdAnswer] = useState(false);
  const [feedback, setFeedback] = useState(null); // { type: 'match' | 'miss' | 'passed_good', text, profile }
  const [exploreFilter, setExploreFilter] = useState('all');
  const [openRgpdId, setOpenRgpdId] = useState(null);
  const [tutorialTool, setTutorialTool] = useState(null);

  const mission = SPEED_DATING_MISSIONS[missionIdx];
  const candidateId = mission.candidates[candidateIdx];
  const currentProfile = AI_DATING_PROFILES.find((p) => p.id === candidateId) || AI_DATING_PROFILES[0];

  const selectMission = (idx) => {
    sounds.playPop();
    setMissionIdx(idx);
    setCandidateIdx(0);
    setSwipeDir(0);
    setShowRgpdAnswer(false);
    setFeedback(null);
  };

  const handleSaveProfile = (profile) => {
    if (typeof onToggleSaveTool !== 'function') return;
    onToggleSaveTool({
      id: `tool-${profile.id}`,
      name: profile.name,
      pricing: profile.pricing,
      strength: profile.talent,
      url: profile.url,
    });
  };

  const handleSwipe = (decision) => {
    const isGood = mission.goodIds.includes(currentProfile.id);

    if (decision === 'match') {
      setSwipeDir(1);
      if (isGood) {
        sounds.playSuccess();
        confetti({ particleCount: 65, spread: 70, origin: { y: 0.65 } });
        setFeedback({
          type: 'match',
          text: mission.matchMessage,
          profile: currentProfile,
        });
      } else {
        sounds.playPop();
        setFeedback({
          type: 'miss',
          text:
            mission.missMessages[currentProfile.id] ||
            `😅 Pas le meilleur match pour cette mission ! Regarde bien son Red Flag : ${currentProfile.redFlag}`,
          profile: currentProfile,
        });
      }
    } else {
      // NEXT (swipe gauche)
      setSwipeDir(-1);
      sounds.playPop();
      if (isGood) {
        setFeedback({
          type: 'passed_good',
          text: `Psst ! Tu viens de laisser filer ${currentProfile.name}, qui était justement un excellent Match pour cette mission 😉 !`,
          profile: currentProfile,
        });
      } else if (candidateIdx + 1 < mission.candidates.length) {
        setCandidateIdx((i) => i + 1);
        setShowRgpdAnswer(false);
        setFeedback(null);
      } else {
        // Boucle proprement sur le 1er candidat si on a tout passé
        setCandidateIdx(0);
        setShowRgpdAnswer(false);
        setFeedback(null);
      }
    }
  };

  const handleNextCandidate = () => {
    sounds.playPop();
    setShowRgpdAnswer(false);
    setFeedback(null);
    if (candidateIdx + 1 < mission.candidates.length) {
      setCandidateIdx((i) => i + 1);
    } else {
      setCandidateIdx(0);
    }
  };

  const handleNextMission = () => {
    const next = (missionIdx + 1) % SPEED_DATING_MISSIONS.length;
    selectMission(next);
  };

  const filteredProfiles =
    exploreFilter === 'all'
      ? AI_DATING_PROFILES
      : AI_DATING_PROFILES.filter((p) => p.categories.includes(exploreFilter));

  const cardBg = darkMode ? 'bg-slate-900 border-slate-700 text-slate-100' : 'bg-white border-slate-200 text-slate-800';
  const mutedCls = darkMode ? 'text-slate-400' : 'text-slate-600';

  const rgpdBadgeColor = (status) => {
    if (status === 'safe') return 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30';
    if (status === 'eu') return 'bg-sky-500/15 text-sky-700 dark:text-sky-300 border-sky-500/30';
    if (status === 'hors-ue') return 'bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/30';
    return 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30';
  };

  return (
    <div className="space-y-5">
      {/* BANNIÈRE CAFÉ CAMPUS PIXAR + SWITCH MODE (masquée en mode compact d'itinéraire) */}
      {!compact && (
      <div className="relative rounded-2xl overflow-hidden border border-indigo-200/70 dark:border-slate-700 shadow-sm">
        <img
          src="/images/sare-ai/speeddating_cafe_bg.jpg"
          alt="Café Campus Speed-Dating des IA"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-25 dark:opacity-20"
        />
        <div
          className={`relative z-10 p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 ${
            darkMode
              ? 'bg-gradient-to-r from-slate-900/90 via-slate-900/80 to-indigo-950/80'
              : 'bg-gradient-to-r from-white/95 via-white/85 to-rose-50/80'
          }`}
        >
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-rose-500">
              <Flame className="w-3.5 h-3.5" /> Le Tinder des IA · 15 LLM gratuits & HECh
            </div>
            <h4 className="font-['Outfit'] font-black text-lg sm:text-xl">
              Swipe à droite sur le bon LLM pour ta mission !
            </h4>
            <p className={`text-xs sm:text-sm ${mutedCls}`}>
              Zéro score, 100 % à la carte : pose la question RGPD, repère les <em>Red Flags</em> et ajoute tes coups de cœur dans <strong>Mon Carnet IA</strong>.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => { sounds.playPop(); setMode('play'); }}
              className={`px-3.5 py-2 rounded-xl text-xs font-extrabold border flex items-center gap-1.5 cursor-pointer transition ${
                mode === 'play'
                  ? 'bg-rose-500 border-rose-500 text-white shadow-sm'
                  : darkMode
                  ? 'bg-slate-800/90 border-slate-700 text-slate-200'
                  : 'bg-white/90 border-slate-200 text-slate-700 hover:border-rose-300'
              }`}
            >
              <Heart className="w-3.5 h-3.5" /> Jouer (6 missions)
            </button>
            <button
              type="button"
              onClick={() => { sounds.playPop(); setMode('explore'); }}
              className={`px-3.5 py-2 rounded-xl text-xs font-extrabold border flex items-center gap-1.5 cursor-pointer transition ${
                mode === 'explore'
                  ? 'bg-indigo-600 border-indigo-600 text-white shadow-sm'
                  : darkMode
                  ? 'bg-slate-800/90 border-slate-700 text-slate-200'
                  : 'bg-white/90 border-slate-200 text-slate-700 hover:border-indigo-300'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" /> Tous les profils (15)
            </button>
          </div>
        </div>
      </div>
      )}

      {/* =====================================================================
          MODE 1 : SPEED-DATING INTERACTIF PAR MISSION
          ===================================================================== */}
      {mode === 'play' ? (
        <div className="space-y-5">
          {/* Pilules de choix libre des 6 missions (masquées en mode compact) */}
          {!compact && (
          <div className="flex flex-wrap items-center gap-2">
            {SPEED_DATING_MISSIONS.map((m, idx) => (
              <button
                key={m.id}
                type="button"
                onClick={() => selectMission(idx)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                  idx === missionIdx
                    ? 'bg-indigo-600 border-indigo-600 text-white shadow-xs'
                    : darkMode
                    ? 'bg-slate-800 border-slate-700 text-slate-300 hover:border-indigo-400'
                    : 'bg-white border-slate-200 text-slate-700 hover:border-indigo-300'
                }`}
              >
                {idx + 1}. {m.studentLabel}
              </button>
            ))}
          </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* COLONNE GAUCHE : SCÈNE VIDÉO 3D PIXAR + LA MISSION DU JOUR */}
            <div className={`lg:col-span-5 rounded-2xl border overflow-hidden ${cardBg}`}>
              <div className="relative aspect-video w-full bg-slate-900 overflow-hidden">
                <PixarScenePlayer
                  planId={getActivePixarPlanId(mission, currentProfile, feedback)}
                  alt={`Scène 3D Pixar — ${mission.studentLabel}`}
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-slate-900/75 text-white text-[10px] font-extrabold uppercase tracking-wider backdrop-blur-xs">
                  🎬 Scène 3D Pixar · Mission {missionIdx + 1}/{SPEED_DATING_MISSIONS.length}
                </span>
              </div>

              <div className="p-5 space-y-4">
                <div className="flex items-center gap-3">
                  <img
                    src={mission.avatar}
                    alt="Étudiant HECh"
                    className="w-12 h-12 rounded-xl object-cover ring-2 ring-indigo-500/30 shadow-sm shrink-0"
                  />
                  <div>
                    <span className="inline-block px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase bg-indigo-500/15 text-indigo-600 dark:text-indigo-300 mb-0.5">
                      À la carte · Sans score
                    </span>
                    <h5 className="font-['Outfit'] font-black text-base">{mission.studentLabel}</h5>
                  </div>
                </div>

                <div
                  className={`p-4 rounded-2xl border text-sm leading-relaxed font-medium ${
                    darkMode
                      ? 'bg-indigo-950/35 border-indigo-800/60 text-indigo-100'
                      : 'bg-indigo-50/70 border-indigo-200 text-slate-800'
                  }`}
                >
                  {mission.situation}
                </div>

                <div className={`text-xs flex items-center justify-between pt-2 border-t border-slate-200/60 dark:border-slate-800 ${mutedCls}`}>
                  <span>Prétendant à ta table :</span>
                  <span className="font-extrabold text-indigo-600 dark:text-indigo-400">
                    {candidateIdx + 1} / {mission.candidates.length}
                  </span>
                </div>
              </div>
            </div>

            {/* COLONNE DROITE : CARTE TINDER ANIMÉE DU PRÉTENDANT IA */}
            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                {feedback ? (
                  <motion.div
                    key={`feedback-${feedback.type}-${feedback.profile.id}`}
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.94 }}
                    className={`rounded-3xl border-2 p-6 space-y-4 shadow-md ${
                      feedback.type === 'match'
                        ? darkMode
                          ? 'bg-emerald-950/40 border-emerald-500 text-emerald-100'
                          : 'bg-emerald-50 border-emerald-400 text-emerald-950'
                        : darkMode
                        ? 'bg-amber-950/35 border-amber-500/70 text-amber-100'
                        : 'bg-amber-50 border-amber-300 text-amber-950'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shadow-sm ${
                          feedback.type === 'match' ? 'bg-emerald-500 text-white' : 'bg-amber-400 text-slate-900'
                        }`}
                      >
                        {feedback.type === 'match' ? '💚' : '😅'}
                      </div>
                      <div>
                        <h5 className="font-['Outfit'] font-black text-lg">
                          {feedback.type === 'match'
                            ? `C'est un Match avec ${feedback.profile.name} !`
                            : feedback.type === 'passed_good'
                            ? 'Tu as laissé filer un bon Match !'
                            : `Oups, rencard gênant avec ${feedback.profile.name}…`}
                        </h5>
                        <div className="text-xs font-bold opacity-80">{feedback.profile.pricing}</div>
                      </div>
                    </div>

                    <p className="text-sm leading-relaxed font-medium">{feedback.text}</p>

                    <div className="flex flex-wrap items-center gap-2.5 pt-2">
                      {feedback.type === 'match' ? (
                        <>
                          <a
                            href={feedback.profile.url}
                            target="_blank"
                            rel="noreferrer"
                            className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center gap-1.5"
                          >
                            Tester {feedback.profile.name.split(' ')[0]} <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                          <button
                            type="button"
                            onClick={() => {
                              sounds.playPop();
                              setTutorialTool({
                                id: `tool-${feedback.profile.id}`,
                                name: feedback.profile.name,
                                pricing: feedback.profile.pricing,
                                strength: feedback.profile.talent,
                                limit: feedback.profile.redFlag,
                                url: feedback.profile.url,
                              });
                            }}
                            className="px-3.5 py-2 rounded-xl bg-white/90 dark:bg-slate-800 border border-indigo-300 text-indigo-700 dark:text-indigo-300 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                          >
                            <BookOpen className="w-3.5 h-3.5" /> Mode d’emploi
                          </button>
                          <button
                            type="button"
                            onClick={() => handleSaveProfile(feedback.profile)}
                            className="px-3.5 py-2 rounded-xl bg-white/90 dark:bg-slate-800 border border-emerald-400 text-emerald-700 dark:text-emerald-300 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                          >
                            <Star
                              className={`w-3.5 h-3.5 ${
                                savedTools.some((t) => t.id === `tool-${feedback.profile.id}`)
                                  ? 'fill-amber-400 text-amber-400'
                                  : ''
                              }`}
                            />
                            {savedTools.some((t) => t.id === `tool-${feedback.profile.id}`)
                              ? 'Dans Mon Carnet IA'
                              : 'Garder dans Mon Carnet'}
                          </button>
                          <button
                            type="button"
                            onClick={handleNextMission}
                            className="ml-auto px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                          >
                            Mission suivante <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </>
                      ) : feedback.type === 'passed_good' ? (
                        <button
                          type="button"
                          onClick={() => setFeedback(null)}
                          className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                        >
                          <RotateCcw className="w-3.5 h-3.5" /> Rappeler {feedback.profile.name} à la table
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={handleNextCandidate}
                          className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                        >
                          Prétendant suivant <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key={`card-${mission.id}-${currentProfile.id}`}
                    initial={{ opacity: 0, x: swipeDir >= 0 ? 40 : -40, rotate: swipeDir >= 0 ? 2 : -2 }}
                    animate={{ opacity: 1, x: 0, rotate: 0 }}
                    exit={{ opacity: 0, x: swipeDir >= 0 ? 80 : -80 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                    className={`rounded-3xl border overflow-hidden shadow-lg ${cardBg}`}
                  >
                    {/* Header dégradé du profil Tinder */}
                    <div className={`p-5 bg-gradient-to-r ${currentProfile.gradient} text-white`}>
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3.5">
                          <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-3xl shadow-inner shrink-0">
                            {currentProfile.emoji}
                          </div>
                          <div>
                            <h5 className="font-['Outfit'] font-black text-xl leading-tight">
                              {currentProfile.name}
                            </h5>
                            <p className="text-xs text-white/90 font-medium mt-0.5">
                              {currentProfile.tagline}
                            </p>
                          </div>
                        </div>
                        <span className="px-2.5 py-1 rounded-full bg-black/25 backdrop-blur-xs text-[11px] font-bold shrink-0">
                          {currentProfile.pricing}
                        </span>
                      </div>
                    </div>

                    {/* Corps du profil */}
                    <div className="p-5 space-y-4">
                      <p className="text-sm leading-relaxed font-medium italic">
                        « {currentProfile.bio} »
                      </p>

                      {/* Badges Talent & Red Flag */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                        <div className={`p-3 rounded-xl border ${darkMode ? 'bg-slate-800/70 border-slate-700' : 'bg-indigo-50/50 border-indigo-100'}`}>
                          <div className="font-extrabold text-indigo-600 dark:text-indigo-400 flex items-center gap-1 mb-1">
                            <Zap className="w-3.5 h-3.5" /> Mon point fort
                          </div>
                          <p className="leading-relaxed">{currentProfile.talent}</p>
                        </div>

                        <div className={`p-3 rounded-xl border ${darkMode ? 'bg-slate-800/70 border-slate-700' : 'bg-rose-50/50 border-rose-100'}`}>
                          <div className="font-extrabold text-rose-600 dark:text-rose-400 flex items-center gap-1 mb-1">
                            <Flag className="w-3.5 h-3.5" /> Mon Red Flag
                          </div>
                          <p className="leading-relaxed">{currentProfile.redFlag}</p>
                        </div>
                      </div>

                      {/* Bouton interactif Question RGPD */}
                      <div>
                        <button
                          type="button"
                          onClick={() => {
                            sounds.playPop();
                            setShowRgpdAnswer((v) => !v);
                          }}
                          className={`w-full px-3.5 py-2.5 rounded-xl border text-xs font-bold flex items-center justify-between cursor-pointer transition ${rgpdBadgeColor(
                            currentProfile.rgpdStatus
                          )}`}
                        >
                          <span className="flex items-center gap-2">
                            <MessageCircleQuestion className="w-4 h-4 shrink-0" />
                            <span>Poser la question RGPD : « Tu fais quoi de mes données ? »</span>
                          </span>
                          <span className="text-[11px] underline shrink-0">
                            {showRgpdAnswer ? 'Masquer' : 'Écouter sa réponse'}
                          </span>
                        </button>

                        <AnimatePresence>
                          {showRgpdAnswer && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              className="overflow-hidden"
                            >
                              <div
                                className={`mt-2 p-3 rounded-xl text-xs leading-relaxed border ${
                                  darkMode ? 'bg-slate-800 border-slate-700 text-slate-200' : 'bg-slate-50 border-slate-200 text-slate-700'
                                }`}
                              >
                                <strong>{currentProfile.rgpdLabel} :</strong> « {currentProfile.rgpdAnswer} »
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>

                      {/* GROS BOUTONS TINDER : ❌ NEXT / 💚 MATCH */}
                      <div className="grid grid-cols-2 gap-3 pt-2">
                        <motion.button
                          whileHover={{ scale: 1.03 }}
                          whileTap={{ scale: 0.96 }}
                          type="button"
                          onClick={() => handleSwipe('next')}
                          className={`py-3.5 px-4 rounded-2xl border-2 font-['Outfit'] font-black text-sm flex items-center justify-center gap-2 cursor-pointer transition ${
                            darkMode
                              ? 'bg-slate-800 border-rose-500/60 text-rose-400 hover:bg-rose-500/15'
                              : 'bg-white border-rose-300 text-rose-600 hover:bg-rose-50'
                          }`}
                        >
                          <X className="w-5 h-5" /> Next ! (Passer)
                        </motion.button>

                        <motion.button
                          whileHover={{ scale: 1.03 }}
                          whileTap={{ scale: 0.96 }}
                          type="button"
                          onClick={() => handleSwipe('match')}
                          className="py-3.5 px-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:brightness-105 text-white font-['Outfit'] font-black text-sm flex items-center justify-center gap-2 shadow-md shadow-emerald-500/25 cursor-pointer transition"
                        >
                          <Heart className="w-5 h-5 fill-current" /> C'est un Match !
                        </motion.button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      ) : (
        /* =====================================================================
           MODE 2 : EXPLORATION LIBRE DES 15 PROFILS DE SPEED-DATING
           ===================================================================== */
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            {DATING_FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => { sounds.playPop(); setExploreFilter(f.id); }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer transition ${
                  exploreFilter === f.id
                    ? 'bg-indigo-600 border-indigo-600 text-white'
                    : darkMode
                    ? 'bg-slate-800 border-slate-700 text-slate-300 hover:border-indigo-400'
                    : 'bg-white border-slate-200 text-slate-700 hover:border-indigo-300'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {filteredProfiles.map((p) => {
              const isSaved = savedTools.some((t) => t.id === `tool-${p.id}`);
              const isRgpdOpen = openRgpdId === p.id;
              return (
                <div key={p.id} className={`rounded-2xl border overflow-hidden flex flex-col justify-between shadow-2xs ${cardBg}`}>
                  <div>
                    <div className={`p-4 bg-gradient-to-r ${p.gradient} text-white flex items-center justify-between gap-2`}>
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="text-2xl shrink-0">{p.emoji}</span>
                        <div className="min-w-0">
                          <h5 className="font-['Outfit'] font-black text-base truncate">{p.name}</h5>
                          <div className="text-[11px] text-white/85 truncate">{p.pricing}</div>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleSaveProfile(p)}
                        className="p-1.5 rounded-lg bg-white/20 hover:bg-white/30 text-white cursor-pointer shrink-0"
                        title={isSaved ? 'Retirer de Mon Carnet IA' : 'Garder dans Mon Carnet IA'}
                      >
                        <Star className={`w-4 h-4 ${isSaved ? 'fill-amber-300 text-amber-300' : ''}`} />
                      </button>
                    </div>

                    <div className="p-4 space-y-2.5 text-xs">
                      <span className={`inline-block px-2 py-0.5 rounded-md border text-[10px] font-bold ${rgpdBadgeColor(p.rgpdStatus)}`}>
                        {p.rgpdLabel}
                      </span>
                      <p className="leading-relaxed italic">« {p.bio} »</p>
                      <p className="leading-relaxed">
                        <strong className="text-indigo-600 dark:text-indigo-400">⚡ Talent :</strong> {p.talent}
                      </p>
                      <p className="leading-relaxed">
                        <strong className="text-rose-600 dark:text-rose-400">🚩 Red Flag :</strong> {p.redFlag}
                      </p>

                      {isRgpdOpen && (
                        <div className={`p-2.5 rounded-xl border ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                          <strong>Réponse RGPD :</strong> « {p.rgpdAnswer} »
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="px-4 py-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => { sounds.playPop(); setOpenRgpdId(isRgpdOpen ? null : p.id); }}
                      className="text-[11px] font-bold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
                    >
                      {isRgpdOpen ? 'Masquer RGPD' : '💬 Question RGPD'}
                    </button>
                    <a
                      href={p.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-extrabold text-emerald-600 dark:text-emerald-400 hover:underline"
                    >
                      Tester <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
      {/* Modale Fiche Outil & Tutoriel pas-à-pas */}
      {tutorialTool && (
        <ToolTutorialModal
          tool={tutorialTool}
          onClose={() => setTutorialTool(null)}
          darkMode={darkMode}
          isSaved={savedTools.some((t) => t.id === tutorialTool.id)}
          onToggleSaveTool={onToggleSaveTool}
        />
      )}
    </div>
  );
}
