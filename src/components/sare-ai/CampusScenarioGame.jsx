import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Heart,
  X,
  Star,
  MessageCircleQuestion,
  RotateCcw,
  ArrowRight,
  BookOpen,
  Lightbulb,
  CheckCircle2,
  Compass,
  Award,
  Sparkles,
  ChevronRight,
  Volume2,
  VolumeX,
  Users,
  Film,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import {
  VN_GENDER_OPTIONS,
  getVnGenderMeta,
} from '../../data/aiSpeedDatingData';
import {
  SARE_FINAL_GAMES,
  getFinalGameVoiceUrl,
} from '../../data/sareFinalGamesData';
import { getToolTutorial } from '../../data/toolTutorialsData';
import PixarScenePlayer from './PixarScenePlayer';
import MatchCinematicOverlay from './MatchCinematicOverlay';
import ToolTutorialModal from './ToolTutorialModal';
import { sounds } from '../../utils/soundEffects';

const withBase = (p) => {
  if (!p || !p.startsWith('/')) return p;
  const base = import.meta.env.BASE_URL || '/';
  return `${base}${p.slice(1)}`;
};

/**
 * Moteur unifié pour les exercices finaux scénarisés des Points 5, 6, 7 et 8.
 * Reprend l'esthétique 3D Pixar et la mécanique du Tinder des IA :
 * Casting (Fille/Garçon/Non-déterminé), voix neurales, 5 situations sans score,
 * questions intégrées, justification obligatoire, cinématiques Récompense/Défaite et bilan.
 */
export default function CampusScenarioGame({
  moduleId,
  darkMode,
  savedTools = [],
  onToggleSaveTool,
}) {
  const game = SARE_FINAL_GAMES[moduleId];
  const [userGender, setUserGender] = useState('girl');
  const [targetGender, setTargetGender] = useState('boy');
  const [castingDone, setCastingDone] = useState(false);
  const [prologueDone, setPrologueDone] = useState(false);

  const [sitIdx, setSitIdx] = useState(0);
  const [candIdx, setCandIdx] = useState(0);
  const [showInspect, setShowInspect] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [feedback, setFeedback] = useState(null); // { type: 'match' | 'miss' | 'passed_good', text, justificationText, candidate }
  const [pendingJustification, setPendingJustification] = useState(null); // { candidate }
  const [justificationError, setJustificationError] = useState(null);
  const [sitNeedsReview, setSitNeedsReview] = useState(false);
  const [results, setResults] = useState({});
  const [completed, setCompleted] = useState(false);

  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [speakingActor, setSpeakingActor] = useState(null); // 'user' | 'llm' | null
  const [activeCinematic, setActiveCinematic] = useState(null); // 'reward' | 'defeat' | null
  const [tutorialTool, setTutorialTool] = useState(null);

  if (!game) return null;

  const situations = game.situations;
  const situation = situations[sitIdx] || situations[0];
  const candidate = situation.candidates[candIdx] || situation.candidates[0];
  const userMeta = getVnGenderMeta(userGender);
  const targetMeta = getVnGenderMeta(targetGender);

  const playVoice = useCallback(
    (kind, actor = 'llm', overrides = {}) => {
      if (!voiceEnabled || sounds.isMuted()) return;
      const url = getFinalGameVoiceUrl(moduleId, kind, {
        sIdx: overrides.sIdx ?? sitIdx,
        targetGender: overrides.targetGender ?? targetGender,
        userGender: overrides.userGender ?? userGender,
      });
      if (!url) return;
      setSpeakingActor(actor);
      sounds.playAudioFile(url, 0.96, false, () => {
        setSpeakingActor(null);
      });
    },
    [moduleId, voiceEnabled, sitIdx, targetGender, userGender]
  );

  useEffect(() => {
    return () => {
      sounds.stopAllVoice();
    };
  }, []);

  const resetLocal = () => {
    sounds.stopAllVoice();
    setSpeakingActor(null);
    setActiveCinematic(null);
    setCandIdx(0);
    setShowInspect(false);
    setShowHint(false);
    setFeedback(null);
    setPendingJustification(null);
    setJustificationError(null);
    setSitNeedsReview(false);
  };

  const handleStartFromCasting = () => {
    sounds.playPop();
    setCastingDone(true);
    playVoice('prologue', 'llm');
  };

  const restartGame = () => {
    sounds.playPop();
    setCastingDone(false);
    setPrologueDone(false);
    setSitIdx(0);
    setResults({});
    setCompleted(false);
    resetLocal();
  };

  const openToolModal = (toolId, fallbackName) => {
    sounds.playPop();
    const found =
      game.coreToolkit.find((t) => t.id === toolId) || {
        id: toolId || `tool-m${moduleId}`,
        name: fallbackName || 'Outil HECh',
      };
    setTutorialTool(getToolTutorial(found.id, found));
  };

  const allCoreSaved = game.coreToolkit.every((tool) =>
    savedTools.some((t) => t.id === tool.id)
  );

  const handleSaveCoreToolkit = () => {
    if (typeof onToggleSaveTool !== 'function') return;
    sounds.playSuccess();
    game.coreToolkit.forEach((tool) => {
      if (!savedTools.some((t) => t.id === tool.id)) {
        onToggleSaveTool(tool);
      }
    });
  };

  const triggerRewardCinematic = () => {
    setActiveCinematic('reward');
    sounds.playSuccess();
    setTimeout(() => sounds.playApplause(), 220);
    confetti({ particleCount: 95, spread: 80, origin: { y: 0.6 } });
    playVoice('match', 'llm');
  };

  const triggerDefeatCinematic = () => {
    setActiveCinematic('defeat');
    sounds.playBuzzer();
    setTimeout(() => sounds.playGroan(), 240);
    playVoice('miss', 'llm');
  };

  const handleChoice = (decision) => {
    if (decision === 'match') {
      if (candidate.isGood) {
        sounds.playPop();
        setJustificationError(null);
        setPendingJustification({ candidate });
        playVoice('justify', 'llm');
      } else {
        setSitNeedsReview(true);
        setFeedback({
          type: 'miss',
          text:
            candidate.missMessage ||
            `😅 Pas le bon choix pour cette situation ! Regarde bien l'inspection : ${candidate.inspectAnswer}`,
          candidate,
        });
        triggerDefeatCinematic();
      }
    } else {
      sounds.playPop();
      if (candidate.isGood) {
        sounds.stopAllVoice();
        setSpeakingActor(null);
        setSitNeedsReview(true);
        setFeedback({
          type: 'passed_good',
          text: `Psst ! Tu viens d'écarter « ${candidate.name} », qui était justement la bonne pratique pour cette situation 😉 !`,
          candidate,
        });
      } else if (candIdx + 1 < situation.candidates.length) {
        setCandIdx((i) => i + 1);
        setShowInspect(false);
        setFeedback(null);
      } else {
        setCandIdx(0);
        setShowInspect(false);
        setFeedback(null);
      }
    }
  };

  const handleSelectJustification = (opt) => {
    if (!pendingJustification) return;
    if (opt.isCorrect) {
      const outcome = sitNeedsReview ? 'review' : 'mastered';
      setResults((prev) => ({ ...prev, [situation.id]: outcome }));
      setJustificationError(null);
      setFeedback({
        type: 'match',
        text: situation.matchMessage,
        justificationText: situation.justificationSummary || opt.text,
        candidate: pendingJustification.candidate,
      });
      setPendingJustification(null);
      triggerRewardCinematic();
    } else {
      sounds.playPop();
      setSitNeedsReview(true);
      setJustificationError(
        opt.wrongReason ||
          'Pas tout à fait ! Relis ta réflexion intérieure et choisis une autre justification.'
      );
    }
  };

  const handleNextCandidate = () => {
    sounds.playPop();
    setShowInspect(false);
    setFeedback(null);
    if (candIdx + 1 < situation.candidates.length) {
      setCandIdx((i) => i + 1);
    } else {
      setCandIdx(0);
    }
  };

  const handleNextSituation = () => {
    if (sitIdx + 1 < situations.length) {
      sounds.playPop();
      setSitIdx((i) => i + 1);
      resetLocal();
    } else {
      sounds.playSuccess();
      confetti({ particleCount: 90, spread: 80, origin: { y: 0.6 } });
      setFeedback(null);
      setPendingJustification(null);
      setCompleted(true);
      playVoice('epilogue', 'llm');
    }
  };

  const activeStagePlanId =
    completed
      ? game.rewardPlanId
      : feedback?.type === 'match'
      ? game.rewardPlanId
      : feedback?.type === 'miss' || feedback?.type === 'passed_good'
      ? game.defeatPlanId
      : game.stagePlanId;

  const hudTitle = !castingDone
    ? 'Casting · Personnalise tes personnages et leurs voix'
    : !prologueDone
    ? `Prologue · ${game.locationLabel}`
    : completed
    ? `Épilogue · ${game.locationLabel}`
    : situation.chapterTitle;

  const activeProfileForCinematic = {
    id: (feedback?.candidate || candidate).id,
    shortName: (feedback?.candidate || candidate).name,
    name: (feedback?.candidate || candidate).name,
    emoji: (feedback?.candidate || candidate).emoji,
  };

  if (activeCinematic) {
    return (
      <div className="space-y-4">
        <MatchCinematicOverlay
          type={activeCinematic}
          profile={activeProfileForCinematic}
          userMeta={userMeta}
          targetMeta={targetMeta}
          rewardPlanId={game.rewardPlanId}
          defeatPlanId={game.defeatPlanId}
          subtitleText={
            activeCinematic === 'reward'
              ? feedback?.justificationText || feedback?.text || situation.matchMessage
              : feedback?.text || candidate.missMessage
          }
          onContinue={() => setActiveCinematic(null)}
          onReplayVoice={() => playVoice(activeCinematic === 'reward' ? 'match' : 'miss', 'llm')}
        />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="rounded-3xl border-2 border-slate-800/90 bg-slate-950 text-slate-100 shadow-2xl overflow-hidden">
        {/* HUD SUPÉRIEUR */}
        <div className="px-4 sm:px-5 py-3 bg-slate-900/95 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="px-2.5 py-1 rounded-full bg-indigo-500/25 border border-indigo-400/40 text-indigo-200 text-[11px] font-extrabold uppercase tracking-wider shrink-0">
              {game.shortName}
            </span>
            <span className="text-xs sm:text-sm font-['Outfit'] font-bold text-slate-100 truncate">
              {hudTitle}
            </span>
          </div>

          {castingDone && prologueDone && !completed && (
            <div className="flex items-center gap-1.5" aria-label="Progression des 5 situations">
              {situations.map((s, idx) => {
                const done = Boolean(results[s.id]);
                const active = idx === sitIdx;
                return (
                  <div
                    key={s.id}
                    title={s.chapterTitle}
                    className={`h-2.5 rounded-full transition-all ${
                      done
                        ? 'w-5 bg-emerald-400'
                        : active
                        ? 'w-7 bg-rose-400 shadow-xs shadow-rose-400/60'
                        : 'w-2.5 bg-slate-700'
                    }`}
                  />
                );
              })}
            </div>
          )}

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                const next = !voiceEnabled;
                setVoiceEnabled(next);
                if (!next) {
                  sounds.stopAllVoice();
                  setSpeakingActor(null);
                } else {
                  sounds.playPop();
                }
              }}
              className={`px-2.5 py-1.5 rounded-xl border text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer transition ${
                voiceEnabled
                  ? 'bg-emerald-500/20 border-emerald-400/40 text-emerald-200'
                  : 'bg-slate-800 border-slate-700 text-slate-400'
              }`}
            >
              {voiceEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
              {voiceEnabled ? 'Voix ON' : 'Voix OFF'}
            </button>

            {castingDone && (
              <button
                type="button"
                onClick={() => {
                  sounds.stopAllVoice();
                  setSpeakingActor(null);
                  setCastingDone(false);
                }}
                className="px-2.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-[11px] font-bold text-slate-200 inline-flex items-center gap-1 cursor-pointer"
              >
                <Users className="w-3 h-3" /> Profil ({userMeta.label} → {targetMeta.label})
              </button>
            )}

            {castingDone && (prologueDone || completed) && (
              <button
                type="button"
                onClick={restartGame}
                className="px-2.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-[11px] font-bold text-slate-300 inline-flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" /> Rejouer
              </button>
            )}
          </div>
        </div>

        {/* SCÈNE PIXAR 3D 16:9 + PORTRAITS FACE-À-FACE */}
        <div className="relative h-52 sm:h-64 w-full bg-slate-900 overflow-hidden">
          <PixarScenePlayer
            planId={activeStagePlanId}
            alt={`Scène 3D Pixar — ${game.shortName}`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/35 to-slate-950/60 pointer-events-none" />

          <div className="absolute top-3 inset-x-3 sm:inset-x-5 flex items-start justify-between gap-2 pointer-events-none">
            <div className="max-w-2xl px-3.5 py-2 rounded-2xl bg-slate-950/75 border border-white/15 backdrop-blur-md text-[11px] sm:text-xs text-slate-100 leading-snug shadow-lg">
              <span className="font-extrabold text-amber-300 uppercase tracking-wider mr-1.5">
                {game.locationLabel} ·
              </span>
              {!castingDone
                ? 'Choisis ton profil et celui de ton interlocuteur IA : les personnages et leurs voix s’adaptent en direct !'
                : !prologueDone
                ? game.prologue.narration
                : completed
                ? 'Mission accomplie ! Voici tes réflexes clés et tes fiches outils prêtes.'
                : situation.sceneSetup}
            </div>
            {castingDone && prologueDone && !completed && (
              <span className="px-2.5 py-1 rounded-full bg-slate-950/80 border border-white/15 text-[11px] font-bold text-indigo-200 backdrop-blur-md shrink-0">
                Option {candIdx + 1}/{situation.candidates.length}
              </span>
            )}
          </div>

          {/* Portraits Pixar face à face */}
          <div className="absolute inset-x-3 sm:inset-x-5 bottom-3 flex items-end justify-between gap-3 pointer-events-none">
            <div className="flex items-end gap-2.5">
              <div className="relative">
                <img
                  src={withBase(userMeta.userAvatar)}
                  alt={`Toi (${userMeta.label})`}
                  className={`w-14 h-14 sm:w-20 sm:h-20 rounded-2xl object-cover shadow-xl border-2 ${
                    speakingActor === 'user'
                      ? 'border-rose-300 ring-4 ring-rose-400/50 animate-pulse'
                      : 'border-rose-400 ring-4 ring-rose-500/20'
                  }`}
                />
                {speakingActor === 'user' && (
                  <span className="absolute -top-2 -right-2 px-1.5 py-0.5 rounded-full bg-rose-500 text-white text-[9px] font-black shadow-md">
                    🔊
                  </span>
                )}
              </div>
              <div className="px-2.5 py-1 rounded-xl bg-slate-950/85 border border-rose-400/40 backdrop-blur-md">
                <div className="text-xs font-['Outfit'] font-black text-white">
                  {userMeta.emoji} Toi ({userMeta.label})
                </div>
                <div className="text-[10px] font-semibold text-rose-300">{userMeta.userRole}</div>
              </div>
            </div>

            <div className="flex items-end gap-2.5 flex-row-reverse">
              <div className="relative">
                <img
                  src={withBase(targetMeta.llmAvatar)}
                  alt={candidate.name}
                  className={`w-14 h-14 sm:w-20 sm:h-20 rounded-2xl object-cover shadow-xl border-2 ${
                    speakingActor === 'llm'
                      ? 'border-cyan-300 ring-4 ring-cyan-400/50 animate-pulse'
                      : 'border-indigo-400 ring-4 ring-indigo-500/25'
                  }`}
                />
                {speakingActor === 'llm' && (
                  <span className="absolute -top-2 -left-2 px-1.5 py-0.5 rounded-full bg-cyan-500 text-slate-950 text-[9px] font-black shadow-md">
                    🔊
                  </span>
                )}
              </div>
              <div className="px-2.5 py-1 rounded-xl bg-slate-950/85 border border-indigo-400/45 backdrop-blur-md text-right max-w-[215px]">
                <div className="text-xs font-['Outfit'] font-black text-white truncate">
                  {!castingDone || !prologueDone
                    ? `${targetMeta.emoji} ${game.shortName}`
                    : completed
                    ? `${targetMeta.emoji} Bilan terminé`
                    : `${candidate.emoji} ${candidate.name}`}
                </div>
                <div className="text-[10px] font-semibold text-indigo-300 truncate">
                  {!castingDone || !prologueDone
                    ? targetMeta.llmTitleSuffix
                    : completed
                    ? 'Sans score · À la carte'
                    : candidate.tag}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ZONE DE DIALOGUE & DÉCISIONS INTÉGRÉE */}
        <div className="bg-slate-950/95 border-t border-indigo-500/30 p-4 sm:p-6">
          <AnimatePresence mode="wait">
            {/* 0. CASTING */}
            {!castingDone ? (
              <motion.div
                key={`cast-m${moduleId}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="space-y-5"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 rounded-2xl bg-rose-950/30 border border-rose-500/35 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-extrabold uppercase tracking-wider text-rose-300">
                        1. Qui es-tu ?
                      </span>
                      <span className="text-[11px] font-bold text-rose-200">Ton avatar & ta voix</span>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      {VN_GENDER_OPTIONS.map((opt) => (
                        <button
                          key={`u-${opt.id}`}
                          type="button"
                          onClick={() => {
                            sounds.playPop();
                            setUserGender(opt.id);
                          }}
                          className={`p-2.5 rounded-xl border text-center transition cursor-pointer flex flex-col items-center gap-1.5 ${
                            userGender === opt.id
                              ? 'bg-rose-500/25 border-rose-400 text-white shadow-sm'
                              : 'bg-slate-900/80 border-slate-700 text-slate-300 hover:border-rose-400/50'
                          }`}
                        >
                          <img
                            src={withBase(opt.userAvatar)}
                            alt={opt.label}
                            className="w-11 h-11 rounded-full object-cover border border-white/25"
                          />
                          <span className="text-xs font-extrabold leading-tight">{opt.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-indigo-950/35 border border-indigo-500/35 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-extrabold uppercase tracking-wider text-indigo-300">
                        2. Qui t’accompagne ?
                      </span>
                      <span className="text-[11px] font-bold text-indigo-200">Visage & voix IA</span>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      {VN_GENDER_OPTIONS.map((opt) => (
                        <button
                          key={`t-${opt.id}`}
                          type="button"
                          onClick={() => {
                            sounds.playPop();
                            setTargetGender(opt.id);
                          }}
                          className={`p-2.5 rounded-xl border text-center transition cursor-pointer flex flex-col items-center gap-1.5 ${
                            targetGender === opt.id
                              ? 'bg-indigo-500/30 border-indigo-400 text-white shadow-sm'
                              : 'bg-slate-900/80 border-slate-700 text-slate-300 hover:border-indigo-400/50'
                          }`}
                        >
                          <img
                            src={withBase(opt.llmAvatar)}
                            alt={opt.label}
                            className="w-11 h-11 rounded-full object-cover border border-white/25"
                          />
                          <span className="text-xs font-extrabold leading-tight">{opt.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={handleStartFromCasting}
                    className="px-5 py-3 rounded-2xl bg-gradient-to-r from-rose-500 to-indigo-600 hover:brightness-110 text-white font-['Outfit'] font-black text-sm inline-flex items-center gap-2 shadow-lg shadow-rose-500/20 cursor-pointer transition"
                  >
                    <span>Entrer dans {game.shortName}</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ) : !prologueDone ? (
              /* 1. PROLOGUE */
              <motion.div
                key={`pro-m${moduleId}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="space-y-4"
              >
                <div className="p-4 rounded-2xl bg-slate-900/90 border border-indigo-400/35 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-xl bg-indigo-600/25 border border-indigo-400/40 text-xs font-extrabold text-indigo-200">
                      <Sparkles className="w-3.5 h-3.5 text-indigo-300" /> {game.shortName}
                    </span>
                    <button
                      type="button"
                      onClick={() => playVoice('prologue', 'llm')}
                      className="px-2.5 py-1 rounded-lg bg-indigo-500/20 hover:bg-indigo-500/30 border border-indigo-400/40 text-[11px] font-bold text-indigo-200 inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5" /> Écouter
                    </button>
                  </div>
                  <p className="text-sm sm:text-base font-medium leading-relaxed text-white">
                    {game.prologue.greeting}
                  </p>
                </div>

                <div className="p-3.5 rounded-2xl bg-rose-950/35 border border-rose-500/35 text-xs sm:text-sm text-rose-100 leading-relaxed">
                  <span className="font-extrabold text-rose-300 block mb-1">
                    💭 {userMeta.seDemandeLabel} :
                  </span>
                  {game.prologue.userThought}
                </div>

                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => {
                      sounds.playPop();
                      setPrologueDone(true);
                    }}
                    className="px-5 py-3 rounded-2xl bg-gradient-to-r from-rose-500 to-indigo-600 hover:brightness-110 text-white font-['Outfit'] font-black text-sm inline-flex items-center gap-2 shadow-lg shadow-rose-500/20 cursor-pointer transition"
                  >
                    <span>{game.prologue.ctaLabel}</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ) : completed ? (
              /* 2. ÉPILOGUE & BILAN QUALITATIF SANS SCORE */
              <motion.div
                key={`epi-m${moduleId}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-5"
              >
                <div className="p-4 rounded-2xl bg-indigo-950/50 border border-indigo-400/35 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-emerald-300 uppercase tracking-wider">
                      <Award className="w-4 h-4" /> {game.epilogue.speaker}
                    </span>
                    <button
                      type="button"
                      onClick={() => playVoice('epilogue', 'llm')}
                      className="px-2.5 py-1 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/40 text-[11px] font-bold text-emerald-200 inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5" /> Écouter
                    </button>
                  </div>
                  <p className="text-sm sm:text-base font-medium leading-relaxed text-white">
                    {game.epilogue.closingSpeech}
                  </p>
                </div>

                {(() => {
                  const mastered = situations.filter((s) => results[s.id] === 'mastered');
                  const toReview = situations.filter((s) => results[s.id] !== 'mastered');

                  return (
                    <>
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                        <div className="space-y-2.5">
                          <h6 className="font-['Outfit'] font-extrabold text-xs sm:text-sm flex items-center gap-2 text-emerald-300">
                            <CheckCircle2 className="w-4 h-4 shrink-0" />
                            Réflexes acquis du 1er coup
                          </h6>
                          {mastered.length > 0 ? (
                            <div className="space-y-2">
                              {mastered.map((s) => (
                                <div
                                  key={s.id}
                                  className="p-3 rounded-2xl bg-emerald-950/40 border border-emerald-500/40 flex items-center justify-between gap-2"
                                >
                                  <div className="min-w-0">
                                    <div className="text-xs font-extrabold text-emerald-100 truncate">
                                      ✅ {s.pillarLabel}
                                    </div>
                                    <div className="text-[11px] text-emerald-300/85 truncate">
                                      {s.recommendedToolName}
                                    </div>
                                  </div>
                                  <button
                                    type="button"
                                    onClick={() => openToolModal(s.recommendedToolId, s.recommendedToolName)}
                                    className="px-2.5 py-1.5 rounded-xl bg-slate-900 border border-emerald-400/50 text-[11px] font-bold text-emerald-200 shrink-0 cursor-pointer hover:bg-emerald-900/40"
                                  >
                                    📖 Fiche
                                  </button>
                                </div>
                              ))}
                            </div>
                          ) : (
                            <p className="text-xs text-slate-300 italic">
                              Tu as pris le temps de tester chaque dossier — tes fiches mémo sont juste à côté !
                            </p>
                          )}
                        </div>

                        <div className="space-y-2.5">
                          <h6 className="font-['Outfit'] font-extrabold text-xs sm:text-sm flex items-center gap-2 text-amber-300">
                            <Compass className="w-4 h-4 shrink-0" />
                            {toReview.length > 0
                              ? 'À garder en pense-bête (Fiches outils)'
                              : 'Boîte à outils complète prête'}
                          </h6>
                          {toReview.length > 0 ? (
                            <div className="space-y-2">
                              {toReview.map((s) => (
                                <div
                                  key={s.id}
                                  className="p-3 rounded-2xl bg-amber-950/35 border border-amber-500/40 flex items-center justify-between gap-2.5"
                                >
                                  <div className="min-w-0 space-y-0.5">
                                    <div className="text-xs font-extrabold text-amber-100">
                                      🔁 {s.pillarLabel}
                                    </div>
                                    <p className="text-[11px] text-amber-200/85 line-clamp-2">
                                      {s.justificationSummary}
                                    </p>
                                  </div>
                                  <button
                                    type="button"
                                    onClick={() => openToolModal(s.recommendedToolId, s.recommendedToolName)}
                                    className="px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold inline-flex items-center gap-1 shrink-0 cursor-pointer"
                                  >
                                    <BookOpen className="w-3.5 h-3.5" /> Mode d’emploi
                                  </button>
                                </div>
                              ))}
                            </div>
                          ) : (
                            <div className="p-3.5 rounded-2xl bg-indigo-950/40 border border-indigo-400/35 text-xs text-indigo-100 leading-relaxed">
                              Parcours sans faute ! Tu peux enregistrer ta trousse complète dans Mon Carnet IA.
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="pt-3 border-t border-slate-800 flex flex-wrap items-center gap-2.5">
                        <button
                          type="button"
                          onClick={handleSaveCoreToolkit}
                          className={`px-4 py-2.5 rounded-xl text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer transition ${
                            allCoreSaved
                              ? 'bg-emerald-600 text-white'
                              : 'bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-sm'
                          }`}
                        >
                          <Star className={`w-4 h-4 ${allCoreSaved ? 'fill-white' : ''}`} />
                          {allCoreSaved
                            ? 'Trousse enregistrée dans Mon Carnet IA'
                            : 'Garder ma trousse dans Mon Carnet IA'}
                        </button>

                        <button
                          type="button"
                          onClick={restartGame}
                          className="px-3.5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-bold text-slate-100 inline-flex items-center gap-1.5 cursor-pointer"
                        >
                          <RotateCcw className="w-3.5 h-3.5" /> Rejouer l’exercice
                        </button>
                      </div>
                    </>
                  );
                })()}
              </motion.div>
            ) : pendingJustification ? (
              /* 3. JUSTIFICATION OBLIGATOIRE EN 1 CLIC */
              <motion.div
                key={`just-${situation.id}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="space-y-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-xl bg-indigo-600/30 border border-indigo-400/45 text-xs font-extrabold text-indigo-200">
                      <span>{pendingJustification.candidate.emoji}</span>
                      <span>{pendingJustification.candidate.name}</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => playVoice('justify', 'llm')}
                      className="px-2.5 py-1 rounded-lg bg-indigo-500/20 hover:bg-indigo-500/30 border border-indigo-400/40 text-[11px] font-bold text-indigo-200 inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5" /> Réécouter
                    </button>
                  </div>
                  <p className="text-sm sm:text-base font-medium leading-relaxed text-white">
                    {situation.askReason}
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="text-xs font-extrabold text-rose-300 uppercase tracking-wider">
                    {userMeta.emoji} Quelle justification donnes-tu ? (Obligatoire pour valider)
                  </div>
                  {situation.justificationOptions.map((opt, idx) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => handleSelectJustification(opt)}
                      className="w-full text-left p-3.5 rounded-2xl bg-slate-900/90 hover:bg-indigo-950/70 border border-slate-700 hover:border-indigo-400 text-xs sm:text-sm font-medium text-slate-100 flex items-start gap-2.5 cursor-pointer transition"
                    >
                      <span className="text-rose-400 font-black shrink-0">{idx + 1}.</span>
                      <span>{opt.text}</span>
                    </button>
                  ))}
                </div>

                {justificationError && (
                  <div className="p-3 rounded-xl bg-amber-950/50 border border-amber-500/50 text-xs text-amber-200 leading-relaxed">
                    🤔 {justificationError}
                  </div>
                )}
              </motion.div>
            ) : feedback ? (
              /* 4. FEEDBACK APRÈS CINÉMATIQUE */
              <motion.div
                key={`fb-${feedback.type}-${feedback.candidate.id}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className={`p-4 rounded-2xl border space-y-4 ${
                  feedback.type === 'match'
                    ? 'bg-emerald-950/45 border-emerald-500/50 text-emerald-50'
                    : 'bg-amber-950/45 border-amber-500/50 text-amber-50'
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl shrink-0">{feedback.type === 'match' ? '💚' : '😅'}</span>
                    <div>
                      <h5 className="font-['Outfit'] font-black text-base sm:text-lg">
                        {feedback.type === 'match'
                          ? `Choix validé : ${feedback.candidate.name} !`
                          : feedback.type === 'passed_good'
                          ? `Attends ! Tu as écarté « ${feedback.candidate.name} »…`
                          : `Piège activé avec « ${feedback.candidate.name} »…`}
                      </h5>
                      <div className="text-[11px] font-bold opacity-80">{feedback.candidate.tag}</div>
                    </div>
                  </div>
                </div>

                <p className="text-sm leading-relaxed font-medium">{feedback.text}</p>

                {feedback.type === 'match' && feedback.justificationText && (
                  <div className="p-3 rounded-xl bg-emerald-900/45 border border-emerald-400/40 text-xs leading-relaxed">
                    <strong className="text-emerald-300 uppercase tracking-wider mr-1.5">
                      ✅ Justification retenue :
                    </strong>
                    <span className="text-emerald-50">{feedback.justificationText}</span>
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  {feedback.type === 'match' ? (
                    <>
                      <button
                        type="button"
                        onClick={() => openToolModal(situation.recommendedToolId, situation.recommendedToolName)}
                        className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-indigo-400/50 text-indigo-200 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <BookOpen className="w-3.5 h-3.5" /> Mode d’emploi
                      </button>
                      <button
                        type="button"
                        onClick={triggerRewardCinematic}
                        className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-amber-400/50 text-amber-200 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <Film className="w-3.5 h-3.5" /> Revoir cinématique
                      </button>
                      <button
                        type="button"
                        onClick={handleNextSituation}
                        className="ml-auto px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        {sitIdx + 1 < situations.length
                          ? 'Situation suivante'
                          : 'Découvrir mon bilan personnalisé'}{' '}
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </>
                  ) : feedback.type === 'passed_good' ? (
                    <button
                      type="button"
                      onClick={() => setFeedback(null)}
                      className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" /> Rappeler « {feedback.candidate.name} »
                    </button>
                  ) : (
                    <div className="flex flex-wrap items-center gap-2.5 w-full">
                      <button
                        type="button"
                        onClick={triggerDefeatCinematic}
                        className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-amber-400/50 text-amber-200 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <Film className="w-3.5 h-3.5" /> Revoir la cinématique
                      </button>
                      <button
                        type="button"
                        onClick={handleNextCandidate}
                        className="ml-auto px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        Option suivante <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              </motion.div>
            ) : (
              /* 5. DIALOGUE PRINCIPAL & QUESTIONS INTÉGRÉES */
              <motion.div
                key={`dlg-${situation.id}-${candidate.id}`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                className="space-y-4"
              >
                <div className="p-4 rounded-2xl border border-white/15 bg-slate-900/90 space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-xl bg-gradient-to-r ${candidate.gradient} text-white text-xs font-extrabold shadow-xs`}>
                      <span>{candidate.emoji}</span>
                      <span>{candidate.name}</span>
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-slate-800 border border-slate-700 text-[11px] font-bold text-slate-200">
                      {candidate.tag}
                    </span>
                  </div>
                  <p className="text-sm sm:text-base leading-relaxed font-medium text-white">
                    {candidate.dialogue}
                  </p>
                </div>

                {/* Réflexion intérieure intégrée dans le jeu */}
                <div className="p-3.5 rounded-2xl bg-rose-950/30 border border-rose-400/35 space-y-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-xs font-extrabold text-rose-300">
                      <span>{userMeta.emoji} {userMeta.reflexionTitle}</span>
                      <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-200">
                        {situation.situationLabel}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => playVoice('thought', 'user')}
                      className="px-2 py-0.5 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 border border-rose-400/40 text-[11px] font-bold text-rose-200 inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Volume2 className="w-3 h-3" /> Écouter
                    </button>
                  </div>
                  <p className="text-xs sm:text-sm text-white font-medium leading-relaxed">
                    {situation.situation}
                  </p>
                  <p className="text-xs text-rose-200/90 italic leading-relaxed">
                    💭 {userMeta.seDemandeLabel} : {situation.userInnerQuestion}
                  </p>
                </div>

                {/* Boutons d'enquête intégrés */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      sounds.playPop();
                      setShowInspect((v) => !v);
                    }}
                    className="px-3.5 py-2.5 rounded-xl border border-indigo-400/40 bg-indigo-500/15 hover:bg-indigo-500/25 text-indigo-200 text-xs font-bold flex items-center justify-between gap-2 cursor-pointer transition"
                  >
                    <span className="flex items-center gap-2 text-left">
                      <MessageCircleQuestion className="w-4 h-4 shrink-0" />
                      <span>{situation.inspectLabel}</span>
                    </span>
                    <span className="text-[11px] underline shrink-0">
                      {showInspect ? 'Fermer' : 'Inspecter'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      sounds.playPop();
                      setShowHint((v) => !v);
                      setSitNeedsReview(true);
                    }}
                    className="px-3.5 py-2.5 rounded-xl border border-amber-400/40 bg-amber-500/15 hover:bg-amber-500/25 text-amber-200 text-xs font-bold flex items-center justify-between gap-2 cursor-pointer transition"
                  >
                    <span className="flex items-center gap-2 text-left">
                      <Lightbulb className="w-4 h-4 shrink-0" />
                      <span>💭 Suivre ton intuition ({userMeta.label})</span>
                    </span>
                    <span className="text-[11px] underline shrink-0">
                      {showHint ? 'Masquer' : 'Indice'}
                    </span>
                  </button>
                </div>

                <AnimatePresence>
                  {showInspect && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="p-3 rounded-xl bg-slate-900 border border-indigo-500/40 text-xs text-slate-100 leading-relaxed">
                        {candidate.inspectAnswer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <AnimatePresence>
                  {showHint && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="p-3 rounded-xl bg-amber-950/45 border border-amber-500/45 text-xs text-amber-100 leading-relaxed">
                        {situation.hint}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Choix d'action : Écarter (Next) vs Valider (Match) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    type="button"
                    onClick={() => handleChoice('next')}
                    className="py-3.5 px-4 rounded-2xl bg-slate-900 hover:bg-rose-950/50 border-2 border-rose-500/60 text-rose-300 font-['Outfit'] font-black text-sm flex items-center justify-center gap-2 cursor-pointer transition"
                  >
                    <X className="w-5 h-5" /> « Écarter · Next ! »
                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    type="button"
                    onClick={() => handleChoice('match')}
                    className="py-3.5 px-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:brightness-105 text-white font-['Outfit'] font-black text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/25 cursor-pointer transition"
                  >
                    <Heart className="w-5 h-5 fill-current" /> « Valider : {candidate.name} ! »
                  </motion.button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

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
