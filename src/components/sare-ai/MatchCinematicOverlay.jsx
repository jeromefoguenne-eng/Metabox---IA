import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Sparkles,
  AlertTriangle,
  ChevronRight,
  Volume2,
  Trophy,
  XCircle,
} from 'lucide-react';
import PixarScenePlayer from './PixarScenePlayer';

const withBase = (p) => {
  if (!p || !p.startsWith('/')) return p;
  const base = import.meta.env.BASE_URL || '/';
  return `${base}${p.slice(1)}`;
};

/**
 * Cinématique interactive plein-cadre de Récompense (Bon Match) ou de Défaite (Mauvais Match).
 * Combine scène 16:9 Pixar animée (Ken Burns + FX visuels ou MP4 Wan 14B),
 * portraits des protagonistes, sous-titre pédagogique et bouton Passer / Réécouter.
 */
export default function MatchCinematicOverlay({
  type, // 'reward' | 'defeat'
  profile,
  userMeta,
  targetMeta,
  subtitleText,
  onContinue,
  onReplayVoice,
  rewardPlanId = 'cinematique_recompense',
  defeatPlanId = 'cinematique_defaite',
  durationMs = 5800,
}) {
  const isReward = type === 'reward';
  const candidateFirstName = profile?.shortName || profile?.name || 'IA';
  const planId = isReward ? rewardPlanId : defeatPlanId;

  useEffect(() => {
    const timer = setTimeout(() => {
      if (typeof onContinue === 'function') onContinue();
    }, durationMs);
    return () => clearTimeout(timer);
  }, [durationMs, onContinue]);

  return (
    <motion.div
      key={`cinematic-${type}-${profile?.id}`}
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.01 }}
      transition={{ duration: 0.35 }}
      className={`relative rounded-3xl overflow-hidden border-2 shadow-2xl bg-slate-950 text-white ${
        isReward ? 'border-emerald-400/70' : 'border-rose-500/70'
      }`}
      data-testid={`cinematic-${type}`}
    >
      {/* BARRE CINÉMA SUPÉRIEURE + PROGRESSION */}
      <div className="relative z-20 px-4 sm:px-6 py-3 bg-slate-950/90 border-b border-white/10 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span
            className={`px-2.5 py-1 rounded-full text-[11px] font-black uppercase tracking-wider inline-flex items-center gap-1.5 ${
              isReward
                ? 'bg-emerald-500/25 text-emerald-300 border border-emerald-400/40'
                : 'bg-rose-500/25 text-rose-300 border border-rose-400/40'
            }`}
          >
            {isReward ? <Trophy className="w-3.5 h-3.5" /> : <AlertTriangle className="w-3.5 h-3.5" />}
            {isReward ? 'Cinématique · Récompense' : 'Cinématique · Défaite'}
          </span>
          <span className="text-xs font-bold text-slate-300 hidden sm:inline">
            {isReward ? `Bon Match avec ${candidateFirstName}` : `Piège activé avec ${candidateFirstName}`}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {typeof onReplayVoice === 'function' && (
            <button
              type="button"
              onClick={onReplayVoice}
              className="px-2.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-[11px] font-bold text-white inline-flex items-center gap-1 cursor-pointer transition"
            >
              <Volume2 className="w-3.5 h-3.5" /> Réécouter
            </button>
          )}
          <button
            type="button"
            onClick={onContinue}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-black inline-flex items-center gap-1 cursor-pointer transition shadow-md ${
              isReward
                ? 'bg-emerald-500 hover:bg-emerald-400 text-slate-950'
                : 'bg-rose-500 hover:bg-rose-400 text-white'
            }`}
          >
            <span>{isReward ? 'Continuer' : 'Revenir au café'}</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* BARRE DE PROGRESSION CINÉMATOGRAPHIQUE */}
      <div className="h-1 w-full bg-slate-800 relative z-20 overflow-hidden">
        <motion.div
          initial={{ width: '0%' }}
          animate={{ width: '100%' }}
          transition={{ duration: durationMs / 1000, ease: 'linear' }}
          className={`h-full ${isReward ? 'bg-gradient-to-r from-emerald-400 to-amber-300' : 'bg-gradient-to-r from-rose-500 to-amber-400'}`}
        />
      </div>

      {/* SCÈNE CINÉMATIQUE 16:9 AVEC ZOOM / SECOUSSE & EFFETS LUMINEUX */}
      <div className="relative h-72 sm:h-96 w-full overflow-hidden bg-slate-900">
        <motion.div
          initial={isReward ? { scale: 1.0 } : { scale: 1.06, x: 0 }}
          animate={
            isReward
              ? { scale: 1.08 }
              : {
                  scale: 1.02,
                  x: [0, -8, 8, -5, 5, 0],
                }
          }
          transition={
            isReward
              ? { duration: 5.5, ease: 'easeOut' }
              : { duration: 0.55, times: [0, 0.2, 0.4, 0.6, 0.8, 1] }
          }
          className="w-full h-full"
        >
          <PixarScenePlayer
            planId={planId}
            alt={
              isReward
                ? `Cinématique de récompense — Match avec ${candidateFirstName}`
                : `Cinématique de défaite — Erreur avec ${candidateFirstName}`
            }
          />
        </motion.div>

        {/* Voile cinématique coloré */}
        <div
          className={`absolute inset-0 pointer-events-none ${
            isReward
              ? 'bg-gradient-to-t from-slate-950 via-emerald-950/25 to-slate-950/45'
              : 'bg-gradient-to-t from-slate-950 via-rose-950/35 to-slate-950/50'
          }`}
        />

        {/* Bannière titre centrale animée */}
        <motion.div
          initial={{ opacity: 0, y: -14, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.15, type: 'spring', stiffness: 220, damping: 18 }}
          className="absolute top-4 inset-x-4 flex justify-center pointer-events-none"
        >
          <div
            className={`px-5 py-2.5 rounded-2xl border backdrop-blur-md shadow-2xl text-center ${
              isReward
                ? 'bg-emerald-950/80 border-emerald-400/60'
                : 'bg-rose-950/85 border-rose-400/65'
            }`}
          >
            <div className="flex items-center justify-center gap-2 font-['Outfit'] font-black text-base sm:text-xl tracking-tight">
              {isReward ? (
                <>
                  <Sparkles className="w-5 h-5 text-amber-300" />
                  <span className="text-emerald-300">BON MATCH AVEC {candidateFirstName.toUpperCase()} !</span>
                </>
              ) : (
                <>
                  <XCircle className="w-5 h-5 text-rose-400" />
                  <span className="text-rose-200">DÉFAITE ! MAUVAIS MATCH AVEC {candidateFirstName.toUpperCase()}</span>
                </>
              )}
            </div>
          </div>
        </motion.div>

        {/* Portraits des deux protagonistes en scène finale */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.4 }}
          className="absolute inset-x-4 sm:inset-x-8 bottom-4 flex items-end justify-between gap-4 pointer-events-none"
        >
          <div className="flex items-center gap-2.5 px-3 py-2 rounded-2xl bg-slate-950/80 border border-white/20 backdrop-blur-md">
            <img
              src={withBase(userMeta.userAvatar)}
              alt={`Toi (${userMeta.label})`}
              className={`w-12 h-12 sm:w-16 sm:h-16 rounded-xl object-cover border-2 ${
                isReward ? 'border-emerald-400' : 'border-amber-400'
              }`}
            />
            <div>
              <div className="text-xs font-['Outfit'] font-black">{userMeta.emoji} Toi ({userMeta.label})</div>
              <div className={`text-[11px] font-bold ${isReward ? 'text-emerald-300' : 'text-amber-300'}`}>
                {isReward ? 'Bon réflexe validé !' : 'Oups, piège repéré !'}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2.5 flex-row-reverse px-3 py-2 rounded-2xl bg-slate-950/80 border border-white/20 backdrop-blur-md text-right">
            <img
              src={withBase(targetMeta.llmAvatar)}
              alt={candidateFirstName}
              className={`w-12 h-12 sm:w-16 sm:h-16 rounded-xl object-cover border-2 ${
                isReward ? 'border-emerald-400' : 'border-rose-500'
              }`}
            />
            <div>
              <div className="text-xs font-['Outfit'] font-black">
                {profile?.emoji} {candidateFirstName}
              </div>
              <div className={`text-[11px] font-bold ${isReward ? 'text-emerald-300' : 'text-rose-300'}`}>
                {isReward ? 'Allié·e débloqué·e' : 'Red Flag déclenché'}
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* SOUS-TITRE CINÉMA EXPLICATIF EN BAS */}
      <div className="px-5 py-4 bg-slate-950 border-t border-white/10">
        <p className="text-xs sm:text-sm text-center font-medium leading-relaxed text-slate-100 max-w-3xl mx-auto">
          {subtitleText}
        </p>
      </div>
    </motion.div>
  );
}
