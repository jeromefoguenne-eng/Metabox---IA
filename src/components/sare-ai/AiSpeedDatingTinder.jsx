import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Heart,
  X,
  ExternalLink,
  Star,
  MessageCircleQuestion,
  RotateCcw,
  ArrowRight,
  LayoutGrid,
  Zap,
  Flag,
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
  AI_DATING_PROFILES,
  SPEED_DATING_MISSIONS,
  TINDER_KNOWLEDGE_MISSIONS,
  VN_STORY_PROLOGUE,
  VN_STORY_EPILOGUE,
  DATING_FILTERS,
  getTinderVnVoiceUrl,
} from '../../data/aiSpeedDatingData';
import PixarScenePlayer from './PixarScenePlayer';
import ToolTutorialModal from './ToolTutorialModal';
import MatchCinematicOverlay from './MatchCinematicOverlay';
import { sounds } from '../../utils/soundEffects';

const withBase = (p) => {
  if (!p || !p.startsWith('/')) return p;
  const base = import.meta.env.BASE_URL || '/';
  return `${base}${p.slice(1)}`;
};

function getActivePixarPlanId({
  castingDone,
  knowledgeTest,
  prologueDone,
  testCompleted,
  mission,
  currentProfile,
  feedback,
}) {
  if (!castingDone) return VN_STORY_PROLOGUE.planId;
  if (knowledgeTest && !prologueDone) return VN_STORY_PROLOGUE.planId;
  if (knowledgeTest && testCompleted) return VN_STORY_EPILOGUE.planId;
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
  knowledgeTest = false,
}) {
  const [mode, setMode] = useState('play'); // 'play' | 'explore'
  const [userGender, setUserGender] = useState('girl'); // 'girl' | 'boy' | 'nb'
  const [targetGender, setTargetGender] = useState('boy'); // 'girl' | 'boy' | 'nb'
  const [castingDone, setCastingDone] = useState(false);
  const [prologueDone, setPrologueDone] = useState(!knowledgeTest);

  const [missionIdx, setMissionIdx] = useState(initialMissionIndex);
  const [candidateIdx, setCandidateIdx] = useState(0);
  const [showRgpdAnswer, setShowRgpdAnswer] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [feedback, setFeedback] = useState(null); // { type: 'match' | 'miss' | 'passed_good', text, profile, justificationText? }
  const [pendingJustification, setPendingJustification] = useState(null); // { profile }
  const [justificationError, setJustificationError] = useState(null);
  const [missionNeedsReview, setMissionNeedsReview] = useState(false);
  const [testResults, setTestResults] = useState({});
  const [testCompleted, setTestCompleted] = useState(false);

  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [speakingActor, setSpeakingActor] = useState(null); // 'user' | 'llm' | null
  const [activeCinematic, setActiveCinematic] = useState(null); // 'reward' | 'defeat' | null

  const [exploreFilter, setExploreFilter] = useState('all');
  const [openRgpdId, setOpenRgpdId] = useState(null);
  const [tutorialTool, setTutorialTool] = useState(null);

  const missions = knowledgeTest ? TINDER_KNOWLEDGE_MISSIONS : SPEED_DATING_MISSIONS;
  const mission = missions[missionIdx] || missions[0];
  const candidateId = mission.candidates[candidateIdx];
  const currentProfile = AI_DATING_PROFILES.find((p) => p.id === candidateId) || AI_DATING_PROFILES[0];
  const candidateFirstName = currentProfile.shortName || currentProfile.name;

  const userMeta = getVnGenderMeta(userGender);
  const targetMeta = getVnGenderMeta(targetGender);

  const playVnVoice = useCallback(
    (kind, actor = 'llm', overrides = {}) => {
      if (!voiceEnabled || sounds.isMuted()) return;
      const mIdxForVoice = overrides.mIdx ?? missionIdx;
      const url = getTinderVnVoiceUrl(kind, {
        mIdx: mIdxForVoice,
        candidateId: overrides.candidateId ?? currentProfile?.id,
        userGender: overrides.userGender ?? userGender,
        targetGender: overrides.targetGender ?? targetGender,
      });
      if (!url) return;
      setSpeakingActor(actor);
      sounds.playAudioFile(url, 0.96, false, () => {
        setSpeakingActor(null);
      });
    },
    [voiceEnabled, missionIdx, currentProfile?.id, userGender, targetGender]
  );

  // Arrêt propre des voix si l'utilisateur quitte le module
  useEffect(() => {
    return () => {
      sounds.stopAllVoice();
    };
  }, []);

  // Lecture vocale automatique quand un nouveau candidat LLM entre en scène
  useEffect(() => {
    if (
      mode === 'play' &&
      castingDone &&
      prologueDone &&
      !testCompleted &&
      !pendingJustification &&
      !feedback &&
      !activeCinematic
    ) {
      playVnVoice('line', 'llm');
    }
  }, [
    mode,
    castingDone,
    prologueDone,
    testCompleted,
    pendingJustification,
    feedback,
    activeCinematic,
    missionIdx,
    candidateIdx,
    playVnVoice,
  ]);

  const resetMissionLocalState = () => {
    sounds.stopAllVoice();
    setSpeakingActor(null);
    setActiveCinematic(null);
    setCandidateIdx(0);
    setShowRgpdAnswer(false);
    setShowHint(false);
    setFeedback(null);
    setPendingJustification(null);
    setJustificationError(null);
    setMissionNeedsReview(false);
  };

  const selectMission = (idx) => {
    sounds.playPop();
    setMissionIdx(idx);
    resetMissionLocalState();
  };

  const handleStartFromCasting = () => {
    sounds.playPop();
    setCastingDone(true);
    if (knowledgeTest && !prologueDone) {
      playVnVoice('prologue', 'llm');
    }
  };

  const restartKnowledgeTest = () => {
    sounds.playPop();
    setCastingDone(false);
    setPrologueDone(!knowledgeTest);
    setMissionIdx(0);
    setTestResults({});
    setTestCompleted(false);
    setMode('play');
    resetMissionLocalState();
  };

  const openTutorialForProfile = (profile) => {
    if (!profile) return;
    sounds.playPop();
    setTutorialTool({
      id: `tool-${profile.id}`,
      name: profile.name,
      pricing: profile.pricing,
      strength: profile.talent,
      limit: profile.redFlag,
      url: profile.url,
    });
  };

  const coreTestToolIds = ['copilot-hech', 'notebooklm', 'gemini', 'claude', 'perplexity'];
  const allCoreSaved = coreTestToolIds.every((id) =>
    savedTools.some((t) => t.id === `tool-${id}`)
  );

  const handleSaveCoreToolkit = () => {
    if (typeof onToggleSaveTool !== 'function') return;
    sounds.playSuccess();
    coreTestToolIds.forEach((id) => {
      if (!savedTools.some((t) => t.id === `tool-${id}`)) {
        const prof = AI_DATING_PROFILES.find((p) => p.id === id);
        if (prof) {
          onToggleSaveTool({
            id: `tool-${prof.id}`,
            name: prof.name,
            pricing: prof.pricing,
            strength: prof.talent,
            url: prof.url,
          });
        }
      }
    });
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

  const triggerRewardCinematic = (profile) => {
    setActiveCinematic('reward');
    sounds.playSuccess();
    setTimeout(() => sounds.playApplause(), 220);
    confetti({ particleCount: 95, spread: 80, origin: { y: 0.6 } });
    playVnVoice('match', 'llm', { candidateId: profile?.id });
  };

  const triggerDefeatCinematic = (profile) => {
    setActiveCinematic('defeat');
    sounds.playBuzzer();
    setTimeout(() => sounds.playGroan(), 240);
    playVnVoice('miss', 'llm', { candidateId: profile?.id });
  };

  const handleSwipe = (decision) => {
    const isGood = mission.goodIds.includes(currentProfile.id);

    if (decision === 'match') {
      if (isGood) {
        if (mission.justificationOptions?.length) {
          sounds.playPop();
          setJustificationError(null);
          setPendingJustification({ profile: currentProfile });
          playVnVoice('justify', 'llm');
        } else {
          setFeedback({
            type: 'match',
            text: mission.matchMessage,
            justificationText: mission.justificationSummary || currentProfile.talent,
            profile: currentProfile,
          });
          triggerRewardCinematic(currentProfile);
        }
      } else {
        if (knowledgeTest) setMissionNeedsReview(true);
        setFeedback({
          type: 'miss',
          text:
            mission.missMessages[currentProfile.id] ||
            `😅 Pas le meilleur match pour cette situation ! Regarde bien sa limite : ${currentProfile.redFlag}`,
          profile: currentProfile,
        });
        triggerDefeatCinematic(currentProfile);
      }
    } else {
      sounds.playPop();
      if (isGood) {
        sounds.stopAllVoice();
        setSpeakingActor(null);
        if (knowledgeTest) setMissionNeedsReview(true);
        setFeedback({
          type: 'passed_good',
          text: `Psst ! Tu viens de repousser ${candidateFirstName}, qui était justement un excellent Match pour cette situation 😉 !`,
          profile: currentProfile,
        });
      } else if (candidateIdx + 1 < mission.candidates.length) {
        setCandidateIdx((i) => i + 1);
        setShowRgpdAnswer(false);
        setFeedback(null);
      } else {
        setCandidateIdx(0);
        setShowRgpdAnswer(false);
        setFeedback(null);
      }
    }
  };

  const handleSelectJustification = (option) => {
    if (!pendingJustification) return;
    if (option.isCorrect) {
      const outcome = missionNeedsReview ? 'review' : 'mastered';
      setTestResults((prev) => ({ ...prev, [mission.id]: outcome }));
      setJustificationError(null);
      const matchedProfile = pendingJustification.profile;
      setFeedback({
        type: 'match',
        text: mission.matchMessage,
        justificationText: mission.justificationSummary || option.text,
        profile: matchedProfile,
      });
      setPendingJustification(null);
      triggerRewardCinematic(matchedProfile);
    } else {
      sounds.playPop();
      setMissionNeedsReview(true);
      setJustificationError(
        option.wrongReason ||
          "Pas tout à fait ! Relis ta question intérieure et choisis une autre justification."
      );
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
    if (knowledgeTest) {
      if (missionIdx + 1 < missions.length) {
        selectMission(missionIdx + 1);
      } else {
        sounds.playSuccess();
        confetti({ particleCount: 90, spread: 80, origin: { y: 0.6 } });
        setFeedback(null);
        setPendingJustification(null);
        setTestCompleted(true);
        playVnVoice('epilogue', 'llm');
      }
      return;
    }
    const next = (missionIdx + 1) % missions.length;
    selectMission(next);
  };

  const filteredProfiles =
    exploreFilter === 'all'
      ? AI_DATING_PROFILES
      : AI_DATING_PROFILES.filter((p) => p.categories.includes(exploreFilter));

  const cardBg = darkMode ? 'bg-slate-900 border-slate-700 text-slate-100' : 'bg-white border-slate-200 text-slate-800';

  const rgpdBadgeColor = (status) => {
    if (status === 'safe') return 'bg-emerald-500/20 text-emerald-200 border-emerald-400/40';
    if (status === 'eu') return 'bg-sky-500/20 text-sky-200 border-sky-400/40';
    if (status === 'hors-ue') return 'bg-rose-500/20 text-rose-200 border-rose-400/40';
    return 'bg-amber-500/20 text-amber-200 border-amber-400/40';
  };

  const rgpdCardBadgeColor = (status) => {
    if (status === 'safe') return 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30';
    if (status === 'eu') return 'bg-sky-500/15 text-sky-700 dark:text-sky-300 border-sky-500/30';
    if (status === 'hors-ue') return 'bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/30';
    return 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30';
  };

  const activePlanId = getActivePixarPlanId({
    castingDone,
    knowledgeTest,
    prologueDone,
    testCompleted,
    mission,
    currentProfile,
    feedback,
  });

  const activeSpeaker =
    !castingDone
      ? 'both'
      : !prologueDone
      ? 'user'
      : pendingJustification || feedback
      ? 'both'
      : 'llm';

  const llmDialogue =
    mission.llmLines?.[currentProfile.id] ||
    (knowledgeTest ? currentProfile.testBio || currentProfile.bio : currentProfile.bio);

  const hudTitle = !castingDone
    ? 'Casting · Personnalise tes personnages et leurs voix'
    : knowledgeTest && !prologueDone
    ? VN_STORY_PROLOGUE.chapterBadge
    : knowledgeTest && testCompleted
    ? VN_STORY_EPILOGUE.chapterBadge
    : mission.chapterTitle || mission.studentLabel;

  return (
    <div className="space-y-4">
      {/* =====================================================================
          MODE 1 : FENÊTRE VISUAL NOVEL UNIFIÉE AVEC CASTING + VOIX NEURALES
          ===================================================================== */}
      {mode === 'play' ? (
        activeCinematic ? (
          <MatchCinematicOverlay
            type={activeCinematic}
            profile={feedback?.profile || currentProfile}
            userMeta={userMeta}
            targetMeta={targetMeta}
            subtitleText={
              activeCinematic === 'reward'
                ? feedback?.justificationText || feedback?.text || mission.matchMessage
                : feedback?.text ||
                  mission.missMessages?.[currentProfile.id] ||
                  `Ce modèle ne convient pas pour cette situation : ${currentProfile.redFlag}`
            }
            onContinue={() => setActiveCinematic(null)}
            onReplayVoice={() =>
              playVnVoice(activeCinematic === 'reward' ? 'match' : 'miss', 'llm', {
                candidateId: (feedback?.profile || currentProfile)?.id,
              })
            }
          />
        ) : (
        <div className="rounded-3xl border-2 border-slate-800/90 bg-slate-950 text-slate-100 shadow-2xl overflow-hidden">
          {/* HUD SUPÉRIEUR DU VISUAL NOVEL */}
          <div className="px-4 sm:px-5 py-3 bg-slate-900/95 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="px-2.5 py-1 rounded-full bg-rose-500/20 border border-rose-400/40 text-rose-300 text-[11px] font-extrabold uppercase tracking-wider shrink-0">
                💘 Le Tinder des IA
              </span>
              <span className="text-xs sm:text-sm font-['Outfit'] font-bold text-slate-100 truncate">
                {hudTitle}
              </span>
            </div>

            {/* Indicateurs qualitatifs sans score */}
            {knowledgeTest && castingDone && prologueDone && !testCompleted && (
              <div className="flex items-center gap-1.5" aria-label="Progression des 5 chapitres">
                {missions.map((m, idx) => {
                  const done = Boolean(testResults[m.id]);
                  const active = idx === missionIdx;
                  return (
                    <div
                      key={m.id}
                      title={m.chapterTitle || m.studentLabel}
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
              {/* Contrôle Voix */}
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
                title="Activer ou couper les voix des personnages"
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
                  title="Modifier ton genre ou le genre recherché"
                >
                  <Users className="w-3 h-3" /> Profil ({userMeta.label} → {targetMeta.label})
                </button>
              )}

              {knowledgeTest && castingDone && (prologueDone || testCompleted) && (
                <button
                  type="button"
                  onClick={restartKnowledgeTest}
                  className="px-2.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-[11px] font-bold text-slate-300 inline-flex items-center gap-1 cursor-pointer"
                  title="Recommencer l'histoire"
                >
                  <RotateCcw className="w-3 h-3" /> Rejouer
                </button>
              )}

              <button
                type="button"
                onClick={() => {
                  sounds.stopAllVoice();
                  setSpeakingActor(null);
                  sounds.playPop();
                  setMode('explore');
                }}
                className="px-2.5 py-1.5 rounded-xl bg-indigo-500/20 hover:bg-indigo-500/30 border border-indigo-400/40 text-[11px] font-bold text-indigo-200 inline-flex items-center gap-1 cursor-pointer"
              >
                <LayoutGrid className="w-3 h-3" /> Index des 15 IA
              </button>
            </div>
          </div>

          {/* Pilules libres si hors test & hors compact */}
          {!compact && !knowledgeTest && castingDone && (
            <div className="px-4 py-2.5 bg-slate-900/60 border-b border-slate-800 flex flex-wrap items-center gap-2">
              {missions.map((m, idx) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => selectMission(idx)}
                  className={`px-3 py-1 rounded-xl text-xs font-bold border transition cursor-pointer ${
                    idx === missionIdx
                      ? 'bg-rose-500 border-rose-400 text-white'
                      : 'bg-slate-800/80 border-slate-700 text-slate-300 hover:border-indigo-400'
                  }`}
                >
                  {idx + 1}. {m.studentLabel}
                </button>
              ))}
            </div>
          )}

          {/* SCÈNE VISUELLE PIXAR + PORTRAITS EN FACE-À-FACE */}
          <div className="relative h-52 sm:h-64 w-full bg-slate-900 overflow-hidden">
            <PixarScenePlayer
              planId={activePlanId}
              alt="Scène 3D Pixar — Rencontres au Café Campus"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/35 to-slate-950/60 pointer-events-none" />

            {/* Bandeau narrateur en haut de scène */}
            <div className="absolute top-3 inset-x-3 sm:inset-x-5 flex items-start justify-between gap-2 pointer-events-none">
              <div className="max-w-2xl px-3.5 py-2 rounded-2xl bg-slate-950/75 border border-white/15 backdrop-blur-md text-[11px] sm:text-xs text-slate-100 leading-snug shadow-lg">
                <span className="font-extrabold text-amber-300 uppercase tracking-wider mr-1.5">
                  Café Campus ·
                </span>
                {!castingDone
                  ? 'Choisis ton profil et celui de la personne que tu recherches : les personnages et leurs voix s’adaptent en direct !'
                  : knowledgeTest && !prologueDone
                  ? VN_STORY_PROLOGUE.narration
                  : knowledgeTest && testCompleted
                  ? 'Le rendez-vous touche à sa fin dans le calme du café…'
                  : mission.sceneSetup || mission.studentLabel}
              </div>
              {castingDone && prologueDone && !testCompleted && (
                <span className="px-2.5 py-1 rounded-full bg-slate-950/80 border border-white/15 text-[11px] font-bold text-indigo-200 backdrop-blur-md shrink-0">
                  Candidat {candidateIdx + 1}/{mission.candidates.length}
                </span>
              )}
            </div>

            {/* Portraits face à face générés selon (userGender, targetGender) */}
            <div className="absolute inset-x-3 sm:inset-x-5 bottom-3 flex items-end justify-between gap-3 pointer-events-none">
              {/* UTILISATEUR (Toi) */}
              <div
                className={`flex items-end gap-2.5 transition-all duration-300 ${
                  activeSpeaker === 'llm' && speakingActor !== 'user'
                    ? 'opacity-85 scale-95'
                    : 'opacity-100 scale-100'
                }`}
              >
                <div className="relative">
                  <img
                    src={withBase(userMeta.userAvatar)}
                    alt={`Toi (${userMeta.label})`}
                    className={`w-14 h-14 sm:w-20 sm:h-20 rounded-2xl object-cover shadow-xl border-2 ${
                      speakingActor === 'user'
                        ? 'border-rose-300 ring-4 ring-rose-400/50 animate-pulse'
                        : activeSpeaker !== 'llm'
                        ? 'border-rose-400 ring-4 ring-rose-500/25'
                        : 'border-white/40'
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

              {/* CANDIDAT LLM (prénom = nom du LLM, portrait selon targetGender) */}
              <div
                className={`flex items-end gap-2.5 flex-row-reverse transition-all duration-300 ${
                  activeSpeaker === 'user' && speakingActor !== 'llm'
                    ? 'opacity-85 scale-95'
                    : 'opacity-100 scale-100'
                }`}
              >
                <div className="relative">
                  <img
                    src={withBase(targetMeta.llmAvatar)}
                    alt={`${candidateFirstName} (${targetMeta.label})`}
                    className={`w-14 h-14 sm:w-20 sm:h-20 rounded-2xl object-cover shadow-xl border-2 ${
                      speakingActor === 'llm'
                        ? 'border-cyan-300 ring-4 ring-cyan-400/50 animate-pulse'
                        : activeSpeaker !== 'user'
                        ? 'border-indigo-400 ring-4 ring-indigo-500/30'
                        : 'border-white/40'
                    }`}
                  />
                  {speakingActor === 'llm' && (
                    <span className="absolute -top-2 -left-2 px-1.5 py-0.5 rounded-full bg-cyan-500 text-slate-950 text-[9px] font-black shadow-md">
                      🔊
                    </span>
                  )}
                </div>
                <div className="px-2.5 py-1 rounded-xl bg-slate-950/85 border border-indigo-400/45 backdrop-blur-md text-right max-w-[210px]">
                  <div className="text-xs font-['Outfit'] font-black text-white truncate">
                    {!castingDone
                      ? `${targetMeta.emoji} Candidats IA (${targetMeta.label})`
                      : !prologueDone
                      ? `${targetMeta.emoji} Rencontres IA`
                      : testCompleted
                      ? `${targetMeta.emoji} Brigade des LLM`
                      : `${currentProfile.emoji} ${candidateFirstName}`}
                  </div>
                  <div className="text-[10px] font-semibold text-indigo-300 truncate">
                    {!castingDone || !prologueDone
                      ? targetMeta.llmTitleSuffix
                      : testCompleted
                      ? `${targetMeta.label} · Campus HECh`
                      : `${targetMeta.label} · ${currentProfile.pricing}`}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* =================================================================
              BOÎTE DE DIALOGUE VISUAL NOVEL INTÉGRÉE
              ================================================================= */}
          <div className="bg-slate-950/95 border-t border-indigo-500/30 p-4 sm:p-6">
            <AnimatePresence mode="wait">
              {/* --- 0. ÉCRAN DE CASTING (QUI ES-TU ? / QUI RECHERCHES-TU ?) --- */}
              {!castingDone ? (
                <motion.div
                  key="vn-casting"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className="space-y-5"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Question 1 : Qui es-tu ? */}
                    <div className="p-4 rounded-2xl bg-rose-950/30 border border-rose-500/35 space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-extrabold uppercase tracking-wider text-rose-300">
                          1. Qui es-tu ?
                        </span>
                        <span className="text-[11px] font-bold text-rose-200">
                          Ton avatar & ta voix
                        </span>
                      </div>
                      <div className="grid grid-cols-3 gap-2">
                        {VN_GENDER_OPTIONS.map((opt) => {
                          const active = userGender === opt.id;
                          return (
                            <button
                              key={`user-${opt.id}`}
                              type="button"
                              onClick={() => {
                                sounds.playPop();
                                setUserGender(opt.id);
                              }}
                              className={`p-2.5 rounded-xl border text-center transition cursor-pointer flex flex-col items-center gap-1.5 ${
                                active
                                  ? 'bg-rose-500/25 border-rose-400 text-white shadow-sm'
                                  : 'bg-slate-900/80 border-slate-700 text-slate-300 hover:border-rose-400/50'
                              }`}
                            >
                              <img
                                src={withBase(opt.userAvatar)}
                                alt={opt.label}
                                className="w-11 h-11 rounded-full object-cover border border-white/25"
                              />
                              <span className="text-xs font-extrabold leading-tight">
                                {opt.label}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Question 2 : Qui recherches-tu ? */}
                    <div className="p-4 rounded-2xl bg-indigo-950/35 border border-indigo-500/35 space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-extrabold uppercase tracking-wider text-indigo-300">
                          2. Qui recherches-tu ?
                        </span>
                        <span className="text-[11px] font-bold text-indigo-200">
                          Visages & voix des LLM
                        </span>
                      </div>
                      <div className="grid grid-cols-3 gap-2">
                        {VN_GENDER_OPTIONS.map((opt) => {
                          const active = targetGender === opt.id;
                          return (
                            <button
                              key={`target-${opt.id}`}
                              type="button"
                              onClick={() => {
                                sounds.playPop();
                                setTargetGender(opt.id);
                              }}
                              className={`p-2.5 rounded-xl border text-center transition cursor-pointer flex flex-col items-center gap-1.5 ${
                                active
                                  ? 'bg-indigo-500/30 border-indigo-400 text-white shadow-sm'
                                  : 'bg-slate-900/80 border-slate-700 text-slate-300 hover:border-indigo-400/50'
                              }`}
                            >
                              <img
                                src={withBase(opt.llmAvatar)}
                                alt={opt.label}
                                className="w-11 h-11 rounded-full object-cover border border-white/25"
                              />
                              <span className="text-xs font-extrabold leading-tight">
                                {opt.label}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <p className="text-xs text-slate-300">
                      Les candidats s’appellent par le nom réel de chaque IA (<strong className="text-white">DeepSeek</strong>, <strong className="text-white">Copilot</strong>, <strong className="text-white">NotebookLM</strong>, <strong className="text-white">Gemini</strong>, <strong className="text-white">Claude</strong>, <strong className="text-white">Perplexity</strong>…) et te parlent avec leur propre voix.
                    </p>
                    <button
                      type="button"
                      onClick={handleStartFromCasting}
                      className="ml-auto px-5 py-3 rounded-2xl bg-gradient-to-r from-rose-500 to-indigo-600 hover:brightness-110 text-white font-['Outfit'] font-black text-sm inline-flex items-center gap-2 shadow-lg shadow-rose-500/20 cursor-pointer transition"
                    >
                      <span>Lancer les rencontres au Café Campus</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              ) : knowledgeTest && !prologueDone ? (
                /* --- 1. PROLOGUE --- */
                <motion.div
                  key="vn-prologue"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className="space-y-4"
                >
                  <div className="p-4 rounded-2xl bg-slate-900/90 border border-indigo-400/35 space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 px-3 py-1 rounded-xl bg-indigo-600/25 border border-indigo-400/40 text-xs font-extrabold text-indigo-200">
                        <Sparkles className="w-3.5 h-3.5 text-indigo-300" /> Premier accueil ({targetMeta.label})
                      </span>
                      <button
                        type="button"
                        onClick={() => playVnVoice('prologue', 'llm')}
                        className="px-2.5 py-1 rounded-lg bg-indigo-500/20 hover:bg-indigo-500/30 border border-indigo-400/40 text-[11px] font-bold text-indigo-200 inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Volume2 className="w-3.5 h-3.5" /> Écouter
                      </button>
                    </div>
                    <p className="text-sm sm:text-base leading-relaxed font-medium text-white">
                      {VN_STORY_PROLOGUE.llmGreeting}
                    </p>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-rose-950/35 border border-rose-500/35 text-xs sm:text-sm text-rose-100 leading-relaxed space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-extrabold text-rose-300">
                        💭 {userMeta.seDemandeLabel} :
                      </span>
                      <button
                        type="button"
                        onClick={() => playVnVoice('prologue_thought', 'user')}
                        className="px-2.5 py-1 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 border border-rose-400/40 text-[11px] font-bold text-rose-200 inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Volume2 className="w-3.5 h-3.5" /> Écouter ta pensée
                      </button>
                    </div>
                    <p>{VN_STORY_PROLOGUE.userThought}</p>
                  </div>

                  <div className="flex justify-end pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        sounds.playPop();
                        setPrologueDone(true);
                      }}
                      className="px-5 py-3 rounded-2xl bg-gradient-to-r from-rose-500 to-indigo-600 hover:brightness-110 text-white font-['Outfit'] font-black text-sm inline-flex items-center gap-2 shadow-lg shadow-rose-500/20 cursor-pointer transition"
                    >
                      <span>{VN_STORY_PROLOGUE.ctaLabel}</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              ) : knowledgeTest && testCompleted ? (
                /* --- 2. ÉPILOGUE & BILAN QUALITATIF SANS SCORE --- */
                <motion.div
                  key="vn-epilogue"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-5"
                >
                  <div className="p-4 rounded-2xl bg-indigo-950/50 border border-indigo-400/35 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-emerald-300 uppercase tracking-wider">
                        <Award className="w-4 h-4" /> {VN_STORY_EPILOGUE.speaker}
                      </span>
                      <button
                        type="button"
                        onClick={() => playVnVoice('epilogue', 'llm')}
                        className="px-2.5 py-1 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/40 text-[11px] font-bold text-emerald-200 inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Volume2 className="w-3.5 h-3.5" /> Écouter
                      </button>
                    </div>
                    <p className="text-sm sm:text-base font-medium leading-relaxed text-white">
                      {VN_STORY_EPILOGUE.closingSpeech}
                    </p>
                  </div>

                  {(() => {
                    const masteredMissions = missions.filter(
                      (m) => testResults[m.id] === 'mastered'
                    );
                    const reviewMissions = missions.filter(
                      (m) => testResults[m.id] !== 'mastered'
                    );

                    return (
                      <>
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                          {/* Acquis du 1er coup */}
                          <div className="space-y-2.5">
                            <h6 className="font-['Outfit'] font-extrabold text-xs sm:text-sm flex items-center gap-2 text-emerald-300">
                              <CheckCircle2 className="w-4 h-4 shrink-0" />
                              Réflexes acquis du 1er coup
                            </h6>
                            {masteredMissions.length > 0 ? (
                              <div className="space-y-2">
                                {masteredMissions.map((m) => {
                                  const recId = m.recommendedToolId?.replace(/^tool-/, '');
                                  const prof = AI_DATING_PROFILES.find((p) => p.id === recId);
                                  return (
                                    <div
                                      key={m.id}
                                      className="p-3 rounded-2xl bg-emerald-950/40 border border-emerald-500/40 flex items-center justify-between gap-2"
                                    >
                                      <div className="min-w-0">
                                        <div className="text-xs font-extrabold text-emerald-100 truncate">
                                          ✅ {m.pillarLabel}
                                        </div>
                                        <div className="text-[11px] text-emerald-300/85 truncate">
                                          {m.recommendedToolName}
                                        </div>
                                      </div>
                                      {prof && (
                                        <button
                                          type="button"
                                          onClick={() => openTutorialForProfile(prof)}
                                          className="px-2.5 py-1.5 rounded-xl bg-slate-900 border border-emerald-400/50 text-[11px] font-bold text-emerald-200 shrink-0 cursor-pointer hover:bg-emerald-900/40"
                                        >
                                          📖 Fiche
                                        </button>
                                      )}
                                    </div>
                                  );
                                })}
                              </div>
                            ) : (
                              <p className="text-xs text-slate-300 italic">
                                Tu as exploré chaque étape de l’histoire — garde tes fiches mémo juste à côté pour ancrer ces réflexes !
                              </p>
                            )}
                          </div>

                          {/* À consolider */}
                          <div className="space-y-2.5">
                            <h6 className="font-['Outfit'] font-extrabold text-xs sm:text-sm flex items-center gap-2 text-amber-300">
                              <Compass className="w-4 h-4 shrink-0" />
                              {reviewMissions.length > 0
                                ? 'À garder en pense-bête (Fiches outils)'
                                : 'Boîte à outils complète prête'}
                            </h6>
                            {reviewMissions.length > 0 ? (
                              <div className="space-y-2">
                                {reviewMissions.map((m) => {
                                  const recId = m.recommendedToolId?.replace(/^tool-/, '');
                                  const prof = AI_DATING_PROFILES.find((p) => p.id === recId);
                                  return (
                                    <div
                                      key={m.id}
                                      className="p-3 rounded-2xl bg-amber-950/35 border border-amber-500/40 flex items-center justify-between gap-2.5"
                                    >
                                      <div className="min-w-0 space-y-0.5">
                                        <div className="text-xs font-extrabold text-amber-100">
                                          🔁 {m.pillarLabel} → <span className="text-indigo-300">{m.recommendedToolName}</span>
                                        </div>
                                        {prof && (
                                          <p className="text-[11px] text-amber-200/80 line-clamp-2">
                                            {prof.talent}
                                          </p>
                                        )}
                                      </div>
                                      {prof && (
                                        <button
                                          type="button"
                                          onClick={() => openTutorialForProfile(prof)}
                                          className="px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold inline-flex items-center gap-1 shrink-0 cursor-pointer"
                                        >
                                          <BookOpen className="w-3.5 h-3.5" /> Mode d’emploi
                                        </button>
                                      )}
                                    </div>
                                  );
                                })}
                              </div>
                            ) : (
                              <div className="p-3.5 rounded-2xl bg-indigo-950/40 border border-indigo-400/35 text-xs text-indigo-100 leading-relaxed">
                                Sans faute dès le premier échange ! Enregistre maintenant ta trousse complète dans Mon Carnet IA.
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
                              : 'Garder ma trousse idéale dans Mon Carnet IA'}
                          </button>

                          <button
                            type="button"
                            onClick={restartKnowledgeTest}
                            className="px-3.5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-bold text-slate-100 inline-flex items-center gap-1.5 cursor-pointer"
                          >
                            <RotateCcw className="w-3.5 h-3.5" /> Rejouer l’histoire
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              sounds.playPop();
                              setMode('explore');
                            }}
                            className="px-3.5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-bold text-slate-100 inline-flex items-center gap-1.5 cursor-pointer"
                          >
                            <LayoutGrid className="w-3.5 h-3.5" /> Explorer les 15 profils
                          </button>
                        </div>
                      </>
                    );
                  })()}
                </motion.div>
              ) : pendingJustification ? (
                /* --- 3. JUSTIFICATION OBLIGATOIRE EN 1 CLIC LORS D'UN MATCH --- */
                <motion.div
                  key={`vn-justify-${mission.id}-${pendingJustification.profile.id}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className="space-y-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xl bg-indigo-600/30 border border-indigo-400/45 text-xs font-extrabold text-indigo-200">
                        <span>{pendingJustification.profile.emoji}</span>
                        <span>{pendingJustification.profile.shortName || pendingJustification.profile.name}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => playVnVoice('justify', 'llm')}
                        className="px-2.5 py-1 rounded-lg bg-indigo-500/20 hover:bg-indigo-500/30 border border-indigo-400/40 text-[11px] font-bold text-indigo-200 inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Volume2 className="w-3.5 h-3.5" /> Réécouter
                      </button>
                    </div>
                    <p className="text-sm sm:text-base font-medium leading-relaxed text-white">
                      {mission.llmAskReason ||
                        mission.justificationQuestion ||
                        `« Avant de valider notre Match, justifie pourquoi tu me choisis ! »`}
                    </p>
                  </div>

                  <div className="space-y-2">
                    <div className="text-xs font-extrabold text-rose-300 uppercase tracking-wider">
                      {userMeta.emoji} Quelle justification donnes-tu ? (Obligatoire pour matcher)
                    </div>
                    {mission.justificationOptions.map((opt, idx) => (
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
                /* --- 4. RÉACTION (MATCH JUSTIFIÉ / MISS / PASSED_GOOD) --- */
                <motion.div
                  key={`vn-feedback-${feedback.type}-${feedback.profile.id}`}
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
                      <span className="text-2xl shrink-0">
                        {feedback.type === 'match' ? '💚' : '😅'}
                      </span>
                      <div>
                        <h5 className="font-['Outfit'] font-black text-base sm:text-lg">
                          {feedback.type === 'match'
                            ? `Match validé avec ${feedback.profile.shortName || feedback.profile.name} !`
                            : feedback.type === 'passed_good'
                            ? `Attends ! Tu as laissé filer ${feedback.profile.shortName || feedback.profile.name}…`
                            : `Mauvais match avec ${feedback.profile.shortName || feedback.profile.name}…`}
                        </h5>
                        <div className="text-[11px] font-bold opacity-80">{feedback.profile.pricing}</div>
                      </div>
                    </div>
                    {feedback.type === 'match' && (
                      <button
                        type="button"
                        onClick={() => playVnVoice('match', 'llm')}
                        className="px-2.5 py-1 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/40 text-[11px] font-bold text-emerald-200 inline-flex items-center gap-1 cursor-pointer shrink-0"
                      >
                        <Volume2 className="w-3.5 h-3.5" /> Réécouter
                      </button>
                    )}
                  </div>

                  <p className="text-sm leading-relaxed font-medium">{feedback.text}</p>

                  {/* Encart Justification explicite affiché sur CHAQUE Match */}
                  {feedback.type === 'match' && feedback.justificationText && (
                    <div className="p-3 rounded-xl bg-emerald-900/45 border border-emerald-400/40 text-xs leading-relaxed">
                      <strong className="text-emerald-300 uppercase tracking-wider mr-1.5">
                        ✅ Justification du Match :
                      </strong>
                      <span className="text-emerald-50">{feedback.justificationText}</span>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center gap-2.5 pt-1">
                    {feedback.type === 'match' ? (
                      <>
                        <a
                          href={feedback.profile.url}
                          target="_blank"
                          rel="noreferrer"
                          className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold inline-flex items-center gap-1.5"
                        >
                          Tester {feedback.profile.shortName || feedback.profile.name} <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                        <button
                          type="button"
                          onClick={() => openTutorialForProfile(feedback.profile)}
                          className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-indigo-400/50 text-indigo-200 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                        >
                          <BookOpen className="w-3.5 h-3.5" /> Mode d’emploi
                        </button>
                        <button
                          type="button"
                          onClick={() => handleSaveProfile(feedback.profile)}
                          className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-emerald-400/50 text-emerald-200 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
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
                            : 'Carnet IA'}
                        </button>
                        <button
                          type="button"
                          onClick={() => triggerRewardCinematic(feedback.profile)}
                          className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-amber-400/50 text-amber-200 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                        >
                          <Film className="w-3.5 h-3.5" /> Revoir cinématique
                        </button>
                        <button
                          type="button"
                          onClick={handleNextMission}
                          className="ml-auto px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                        >
                          {knowledgeTest
                            ? missionIdx + 1 < missions.length
                              ? 'Chapitre suivant'
                              : 'Découvrir l’épilogue & mon bilan'
                            : 'Mission suivante'}{' '}
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </>
                    ) : feedback.type === 'passed_good' ? (
                      <button
                        type="button"
                        onClick={() => setFeedback(null)}
                        className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" /> Rappeler {feedback.profile.shortName || feedback.profile.name} à la table
                      </button>
                    ) : (
                      <div className="flex flex-wrap items-center gap-2.5 w-full">
                        <button
                          type="button"
                          onClick={() => triggerDefeatCinematic(feedback.profile)}
                          className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-amber-400/50 text-amber-200 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                        >
                          <Film className="w-3.5 h-3.5" /> Revoir la cinématique
                        </button>
                        <button
                          type="button"
                          onClick={handleNextCandidate}
                          className="ml-auto px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                        >
                          Candidat IA suivant <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                </motion.div>
              ) : (
                /* --- 5. DIALOGUE PRINCIPAL : CANDIDAT (NOM DU LLM) + PENSÉE INTÉRIEURE --- */
                <motion.div
                  key={`vn-dialogue-${mission.id}-${currentProfile.id}`}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  className="space-y-4"
                >
                  {/* Réplique parlée du candidat LLM */}
                  <div className="p-4 rounded-2xl border border-white/15 bg-slate-900/90 space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-xl bg-gradient-to-r ${currentProfile.gradient} text-white text-xs font-extrabold shadow-xs`}>
                        <span>{currentProfile.emoji}</span>
                        <span>{candidateFirstName} · {targetMeta.llmTitleSuffix}</span>
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-0.5 rounded-full bg-slate-800 border border-slate-700 text-[11px] font-bold text-slate-200">
                          {currentProfile.pricing}
                        </span>
                        <button
                          type="button"
                          onClick={() => playVnVoice('line', 'llm')}
                          className="px-2 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-600 text-[11px] font-bold text-indigo-200 inline-flex items-center gap-1 cursor-pointer"
                          title="Réécouter la voix de ce candidat"
                        >
                          <Volume2 className="w-3.5 h-3.5" /> Voix
                        </button>
                      </div>
                    </div>
                    <p className="text-sm sm:text-base leading-relaxed font-medium text-white">
                      {llmDialogue}
                    </p>

                    {!knowledgeTest && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 text-xs">
                        <div className="p-2.5 rounded-xl bg-indigo-950/50 border border-indigo-500/30">
                          <span className="font-extrabold text-indigo-300 inline-flex items-center gap-1 mr-1">
                            <Zap className="w-3.5 h-3.5" /> Atout :
                          </span>
                          <span className="text-slate-200">{currentProfile.talent}</span>
                        </div>
                        <div className="p-2.5 rounded-xl bg-rose-950/50 border border-rose-500/30">
                          <span className="font-extrabold text-rose-300 inline-flex items-center gap-1 mr-1">
                            <Flag className="w-3.5 h-3.5" /> Limite :
                          </span>
                          <span className="text-slate-200">{currentProfile.redFlag}</span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Ce que l'utilisateur se demande À L'INTÉRIEUR MÊME DU JEU */}
                  <div className="p-3.5 rounded-2xl bg-rose-950/30 border border-rose-400/35 space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-xs font-extrabold text-rose-300">
                        <span>{userMeta.emoji} {userMeta.reflexionTitle}</span>
                        <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-200">
                          {mission.studentLabel}
                        </span>
                      </div>
                      {knowledgeTest && (
                        <button
                          type="button"
                          onClick={() => playVnVoice('thought', 'user')}
                          className="px-2 py-0.5 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 border border-rose-400/40 text-[11px] font-bold text-rose-200 inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Volume2 className="w-3 h-3" /> Écouter
                        </button>
                      )}
                    </div>
                    <p className="text-xs sm:text-sm text-white font-medium leading-relaxed">
                      {mission.situation}
                    </p>
                    {mission.userInnerQuestion && (
                      <p className="text-xs text-rose-200/90 italic leading-relaxed">
                        💭 {userMeta.seDemandeLabel} : {mission.userInnerQuestion}
                      </p>
                    )}
                  </div>

                  {/* Questions posées dans le jeu (RGPD & Intuition) */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        const opening = !showRgpdAnswer;
                        sounds.playPop();
                        setShowRgpdAnswer(opening);
                        if (opening) playVnVoice('rgpd', 'llm');
                      }}
                      className={`px-3.5 py-2.5 rounded-xl border text-xs font-bold flex items-center justify-between gap-2 cursor-pointer transition ${rgpdBadgeColor(
                        currentProfile.rgpdStatus
                      )}`}
                    >
                      <span className="flex items-center gap-2 text-left">
                        <MessageCircleQuestion className="w-4 h-4 shrink-0" />
                        <span>« {candidateFirstName}, tu fais quoi de mes données ? »</span>
                      </span>
                      <span className="text-[11px] underline shrink-0">
                        {showRgpdAnswer ? 'Fermer' : 'Demander'}
                      </span>
                    </button>

                    {knowledgeTest && mission.hint && (
                      <button
                        type="button"
                        onClick={() => {
                          sounds.playPop();
                          setShowHint((v) => !v);
                          setMissionNeedsReview(true);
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
                    )}
                  </div>

                  {/* Réponses révélées dans le dialogue */}
                  <AnimatePresence>
                    {showRgpdAnswer && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="p-3 rounded-xl bg-slate-900 border border-slate-700 text-xs text-slate-200 leading-relaxed">
                          <strong className="text-indigo-300">
                            Réponse de {candidateFirstName} ({currentProfile.rgpdLabel}) :
                          </strong>{' '}
                          « {currentProfile.rgpdAnswer} »
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <AnimatePresence>
                    {showHint && mission.hint && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="p-3 rounded-xl bg-amber-950/45 border border-amber-500/45 text-xs text-amber-100 leading-relaxed">
                          {mission.hint}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Choix d'action Visual Novel : Next vs Match */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.97 }}
                      type="button"
                      onClick={() => handleSwipe('next')}
                      className="py-3.5 px-4 rounded-2xl bg-slate-900 hover:bg-rose-950/50 border-2 border-rose-500/60 text-rose-300 font-['Outfit'] font-black text-sm flex items-center justify-center gap-2 cursor-pointer transition"
                    >
                      <X className="w-5 h-5" /> « Pas {targetMeta.nextPronoun}… Next ! »
                    </motion.button>

                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.97 }}
                      type="button"
                      onClick={() => handleSwipe('match')}
                      className="py-3.5 px-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:brightness-105 text-white font-['Outfit'] font-black text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/25 cursor-pointer transition"
                    >
                      <Heart className="w-5 h-5 fill-current" /> « Match avec {candidateFirstName} ! »
                    </motion.button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
        )
      ) : (
        /* =====================================================================
           MODE 2 : EXPLORATION LIBRE DES 15 PROFILS DE SPEED-DATING
           ===================================================================== */
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => {
                sounds.playPop();
                setMode('play');
              }}
              className={`px-3.5 py-2 rounded-xl border text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer ${cardBg}`}
            >
              <RotateCcw className="w-3.5 h-3.5" /> Revenir au Tinder des IA
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {DATING_FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => {
                  sounds.playPop();
                  setExploreFilter(f.id);
                }}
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
                      <span className={`inline-block px-2 py-0.5 rounded-md border text-[10px] font-bold ${rgpdCardBadgeColor(p.rgpdStatus)}`}>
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
                      onClick={() => {
                        sounds.playPop();
                        setOpenRgpdId(isRgpdOpen ? null : p.id);
                      }}
                      className="text-[11px] font-bold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
                    >
                      {isRgpdOpen ? 'Masquer RGPD' : '💬 Question RGPD'}
                    </button>
                    <button
                      type="button"
                      onClick={() => openTutorialForProfile(p)}
                      className="text-[11px] font-bold text-slate-600 dark:text-slate-300 hover:underline cursor-pointer"
                    >
                      📖 Fiche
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
