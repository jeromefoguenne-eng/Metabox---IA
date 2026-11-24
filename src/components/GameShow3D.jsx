import { getAssetPath } from "../utils/assetPath";
import React, { useEffect, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import { Trophy, AlertTriangle } from 'lucide-react';
import { sounds } from '../utils/soundEffects';

/**
 * GameShow3D — Moteur Broadcast WWTBAM HECh (Trépied 100 % Fixe + Visage Pixar HD Net + Lip-Sync Audio 60 FPS)
 *
 * - Zéro mouvement parasite du plateau (aucun cône rotatif, aucune parallaxe souris).
 * - 21 plans vidéo Wan 2.1 1080p (corps, bras, mains, public animé, vrai logo HECh verrouillé).
 * - Calque Canvas 2D HD aligné 1:1 (aspect-video) :
 *   • Restaure le visage Pixar HD cristallin d'Henri (zéro flou, zéro déformation) adapté à l'émotion.
 *   • Anime la bouche (lèvres, mâchoire, dents) à 60 FPS directement au rythme réel de l'onde vocale (AnalyserNode).
 *   • Anime des clignements naturels des yeux toutes les 3–4,5 secondes.
 */
export default function GameShow3D({
  reaction = 'idle',
  theme = 'millionnaire',
  themeColor = '#38bdf8',
  currentQuestionIdx = 0
}) {
  const videoRef = useRef(null);
  const faceCanvasRef = useRef(null);
  const reactionPrevRef = useRef(reaction);

  // Préchargement des visages Pixar HD cristallins (zéro flou) selon l'émotion
  const headImagesRef = useRef({});
  useEffect(() => {
    const sources = {
      neutral: getAssetPath('/images/storyboard/master_wwtbam_hech_base.jpg'),
      happy: getAssetPath('/images/storyboard/sb_plan19_bonne_reponse.jpg'),
      sad: getAssetPath('/images/storyboard/sb_plan20_defaite.jpg'),
      serious: getAssetPath('/images/storyboard/sb_plan13_pression2.jpg'),
    };
    Object.entries(sources).forEach(([key, src]) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.src = src;
      headImagesRef.current[key] = img;
    });
  }, []);

  // Détermination du plan vidéo parmi les 21 Plans du Storyboard validé
  const getVideoSrc = () => {
    if (reaction === 'victory') return getAssetPath('/videos/wwtbam/plan21_victoire.mp4');
    if (reaction === 'correct') return getAssetPath('/videos/wwtbam/plan19_bonne_reponse.mp4');
    if (reaction === 'wrong' || reaction === 'defeat') return getAssetPath('/videos/wwtbam/plan20_defaite.mp4');
    if (reaction === 'joker_5050') return getAssetPath('/videos/wwtbam/plan16_joker_5050.mp4');
    if (reaction === 'joker_public' || reaction === 'joker') return getAssetPath('/videos/wwtbam/plan17_joker_public.mp4');
    if (reaction === 'joker_sar') return getAssetPath('/videos/wwtbam/plan18_joker_sar.mp4');
    if (reaction === 'suspense') return getAssetPath('/videos/wwtbam/plan14_pression3.mp4');
    if (reaction === 'pressure') {
      if (currentQuestionIdx >= 7) return getAssetPath('/videos/wwtbam/plan13_pression2.mp4');
      return getAssetPath('/videos/wwtbam/plan12_pression1.mp4');
    }
    if (reaction === 'intro_presentation') {
      return getAssetPath('/videos/wwtbam/plan01_presentation.mp4');
    }
    if (reaction === 'speaking') {
      const qPlans = [
        '/videos/wwtbam/plan02_q1.mp4',
        '/videos/wwtbam/plan03_q2.mp4',
        '/videos/wwtbam/plan04_q3.mp4',
        '/videos/wwtbam/plan05_q4.mp4',
        '/videos/wwtbam/plan06_q5.mp4',
        '/videos/wwtbam/plan07_q6.mp4',
        '/videos/wwtbam/plan08_q7.mp4',
        '/videos/wwtbam/plan09_q8.mp4',
        '/videos/wwtbam/plan10_q9.mp4',
        '/videos/wwtbam/plan11_q10.mp4',
      ];
      const idx = Math.max(0, Math.min(qPlans.length - 1, currentQuestionIdx));
      return getAssetPath(qPlans[idx]);
    }
    return getAssetPath('/videos/wwtbam/plan15_ecoute.mp4');
  };

  const [currentVideo, setCurrentVideo] = useState(getVideoSrc());
  const [prevVideo, setPrevVideo] = useState(null);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const noVoiceFramesRef = useRef(0);

  const switchVideoSmoothly = (nextSrc) => {
    setCurrentVideo((curr) => {
      if (curr === nextSrc) return curr;
      setPrevVideo(curr);
      setIsTransitioning(true);
      setTimeout(() => {
        setIsTransitioning(false);
        setPrevVideo(null);
      }, 280);
      return nextSrc;
    });
  };

  useEffect(() => {
    const nextSrc = getVideoSrc();
    noVoiceFramesRef.current = 0;
    switchVideoSmoothly(nextSrc);
    if (videoRef.current) {
      videoRef.current.playbackRate = 1.0;
      videoRef.current.play().catch(() => {});
    }
  }, [reaction, currentQuestionIdx]);

  // Célébrations visuelles (confettis)
  useEffect(() => {
    if (reactionPrevRef.current !== reaction) {
      if (reaction === 'correct') {
        confetti({
          particleCount: 85,
          spread: 90,
          origin: { y: 0.52 },
          colors: ['#38bdf8', '#fbbf24', '#f59e0b', '#10b981', '#ec4899', '#fde047']
        });
      } else if (reaction === 'victory') {
        confetti({
          particleCount: 160,
          spread: 120,
          origin: { y: 0.48 },
          colors: ['#fbbf24', '#f59e0b', '#fde047', '#38bdf8', '#a855f7', '#10b981']
        });
      }
      reactionPrevRef.current = reaction;
    }
  }, [reaction]);

  // =========================================================================
  // BOUCLE 60 FPS : VISAGE PIXAR HD NET + LIP-SYNC AUDIO RÉEL + CLIGNEMENTS
  // =========================================================================
  useEffect(() => {
    let rafId;
    let smoothAmp = 0;
    let nextBlinkAt = performance.now() + 2800 + Math.random() * 2000;
    let blinkEndAt = 0;

    const isVocalState = ['speaking', 'intro_presentation', 'pressure', 'joker_5050', 'joker_public', 'joker_sar'].includes(reaction);
    const focusPath = getAssetPath('/videos/wwtbam/plan15_ecoute.mp4');

    const renderFaceAndSync = (now) => {
      const canvas = faceCanvasRef.current;
      const vid = videoRef.current;

      // 1. Retour automatique sur écoute silencieuse dès fin de voix
      const playingVoice = sounds.isVoicePlaying();
      if (isVocalState) {
        if (!playingVoice) {
          noVoiceFramesRef.current += 1;
          if (noVoiceFramesRef.current > 20 && currentVideo !== focusPath) {
            switchVideoSmoothly(focusPath);
          }
        } else {
          noVoiceFramesRef.current = 0;
        }
      }

      // 2. Mesure temps réel de l'amplitude vocale (Web Audio AnalyserNode)
      const rawAmp = playingVoice ? sounds.getRealVoiceAmplitude() : 0;
      const alpha = rawAmp > smoothAmp ? 0.52 : 0.30; // attaque vive, fermeture naturelle
      smoothAmp = smoothAmp + (rawAmp - smoothAmp) * alpha;
      if (smoothAmp < 0.015) smoothAmp = 0;

      // 3. Dessin haute définition du visage Pixar net + lèvres synchronisées
      if (canvas) {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const cw = canvas.clientWidth;
        const ch = canvas.clientHeight;
        if (cw > 0 && ch > 0) {
          const tw = Math.round(cw * dpr);
          const th = Math.round(ch * dpr);
          if (canvas.width !== tw || canvas.height !== th) {
            canvas.width = tw;
            canvas.height = th;
          }

          const ctx = canvas.getContext('2d');
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          ctx.clearRect(0, 0, cw, ch);

          // Sélection du visage Pixar HD correspondant à l'émotion actuelle
          const moodKey =
            (reaction === 'correct' || reaction === 'victory') ? 'happy'
            : (reaction === 'wrong' || reaction === 'defeat') ? 'sad'
            : (reaction === 'pressure' || reaction === 'suspense' || currentQuestionIdx >= 7) ? 'serious'
            : 'neutral';

          const headImg = headImagesRef.current[moodKey]?.complete
            ? headImagesRef.current[moodKey]
            : headImagesRef.current.neutral;

          if (headImg && headImg.complete && headImg.naturalWidth > 0) {
            // Micro-hochement naturel calé sur l'intonation de la voix (max ±1.2px)
            const headBobY = smoothAmp > 0.04 ? Math.sin(now * 0.014) * (smoothAmp * 1.1) : Math.sin(now * 0.0018) * 0.35;

            // Zone exacte de la tête (mesurée sur master_wwtbam_hech_base.jpg : x=46.8..53.6%, y=25.0..39.6%)
            const cx = cw * 0.502;
            const cy = ch * 0.326 + headBobY;
            const rx = cw * 0.035;
            const ry = ch * 0.074;

            ctx.save();
            // Découpe ovale douce autour de la tête Pixar HD (aucune couture visible)
            ctx.beginPath();
            ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
            ctx.clip();

            // Dessiner la portion exacte de la keyframe 100 % nette à sa position exacte
            ctx.drawImage(headImg, 0, headBobY, cw, ch);

            // --- CLIGNEMENT NATUREL DES YEUX (coordonnées exactes : 49.45% et 50.95%, y=33.4%) ---
            if (now >= nextBlinkAt) {
              blinkEndAt = now + 125;
              nextBlinkAt = now + 3100 + Math.random() * 2200;
            }
            if (now < blinkEndAt) {
              const eyeY = ch * 0.334 + headBobY;
              const eyeRx = cw * 0.0062;
              const eyeRy = ch * 0.0055;
              ctx.fillStyle = '#c88263';
              ctx.beginPath();
              ctx.ellipse(cw * 0.4945, eyeY, eyeRx, eyeRy, 0, 0, Math.PI * 2);
              ctx.ellipse(cw * 0.5095, eyeY, eyeRx, eyeRy, 0, 0, Math.PI * 2);
              ctx.fill();
              // Trait fin de cils fermés
              ctx.strokeStyle = '#3a2218';
              ctx.lineWidth = Math.max(1, cw * 0.0012);
              ctx.beginPath();
              ctx.moveTo(cw * 0.489, eyeY + 0.5);
              ctx.lineTo(cw * 0.500, eyeY + 0.5);
              ctx.moveTo(cw * 0.504, eyeY + 0.5);
              ctx.lineTo(cw * 0.515, eyeY + 0.5);
              ctx.stroke();
            }

            // --- LIP-SYNC PIXAR TEMPS RÉEL 60 FPS (coordonnées exactes : x=50.2%, y=36.65%) ---
            if (smoothAmp > 0.035) {
              const openRatio = Math.min(1.0, (smoothAmp - 0.03) * 1.45);
              const mouthX = cw * 0.502;
              const mouthY = ch * 0.3665 + headBobY;
              const mouthW = cw * (0.0072 + openRatio * 0.0028);
              const mouthH = ch * (0.0022 + openRatio * 0.0095);

              // 1. Masquer très légèrement l'ancienne ligne de bouche fermée avec la teinte peau
              ctx.fillStyle = '#d38a68';
              ctx.beginPath();
              ctx.ellipse(mouthX, mouthY + mouthH * 0.15, mouthW * 1.15, mouthH * 0.95, 0, 0, Math.PI * 2);
              ctx.fill();

              // 2. Cavité buccale sombre (intérieur bouche Pixar)
              ctx.fillStyle = '#47181a';
              ctx.beginPath();
              ctx.ellipse(mouthX, mouthY + mouthH * 0.25, mouthW, mouthH, 0, 0, Math.PI * 2);
              ctx.fill();

              // 3. Dents supérieures blanches subtiles quand la bouche s'ouvre
              if (openRatio > 0.22) {
                ctx.fillStyle = '#f6f0e8';
                ctx.beginPath();
                ctx.ellipse(mouthX, mouthY - mouthH * 0.22, mouthW * 0.78, Math.max(0.8, mouthH * 0.34), 0, 0, Math.PI);
                ctx.fill();
              }

              // 4. Lèvre inférieure rosée qui suit le mouvement de la mâchoire
              ctx.strokeStyle = '#c47258';
              ctx.lineWidth = Math.max(1.2, ch * 0.0028);
              ctx.beginPath();
              ctx.arc(mouthX, mouthY + mouthH * 0.15, mouthW * 0.92, 0.18 * Math.PI, 0.82 * Math.PI);
              ctx.stroke();
            }

            ctx.restore();
          }
        }
      }

      if (vid && vid.playbackRate !== 1.0) {
        vid.playbackRate = 1.0;
      }

      rafId = requestAnimationFrame(renderFaceAndSync);
    };

    rafId = requestAnimationFrame(renderFaceAndSync);
    return () => cancelAnimationFrame(rafId);
  }, [reaction, currentVideo, currentQuestionIdx]);

  return (
    <div
      className="w-full h-full relative select-none overflow-hidden bg-slate-950 flex items-center justify-center"
      style={{ minHeight: '320px' }}
    >
      {/* Fond de décor de studio étendu strictement fixe (zéro mouvement) */}
      <img
        src={getAssetPath('/images/storyboard/master_wwtbam_hech_base.jpg')}
        alt="Studio WWTBAM HECh"
        className="absolute inset-0 w-full h-full object-cover filter blur-md brightness-[0.42] opacity-85 pointer-events-none"
      />

      {/* =========================================================================
          SCÈNE 16:9 VERROUILLÉE SUR TRÉPIED FIXE (VIDÉO 1080P + VISAGE PIXAR HD LIP-SYNC)
          ========================================================================= */}
      <div className="relative h-full aspect-video max-w-full flex items-center justify-center pointer-events-none">
        {/* Vidéo sortante en fondu enchaîné (zéro flash noir) */}
        {prevVideo && isTransitioning && (
          <video
            src={prevVideo}
            autoPlay
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover opacity-100 transition-opacity duration-300"
          />
        )}

        {/* Vidéo 1080p principale (corps, mains, public animé, vrai logo HECh net) */}
        <video
          ref={videoRef}
          key={currentVideo}
          src={currentVideo}
          poster={getAssetPath('/images/storyboard/master_wwtbam_hech_base.jpg')}
          autoPlay
          loop
          muted
          playsInline
          className={`relative z-10 w-full h-full object-cover drop-shadow-[0_15px_40px_rgba(0,0,0,0.85)] transition-opacity duration-300 ${isTransitioning ? 'opacity-95' : 'opacity-100'}`}
          onError={(e) => {
            console.warn("[GameShow3D] Fallback propre vers plan01 :", e);
            const fallback = getAssetPath('/videos/wwtbam/plan01_presentation.mp4');
            if (currentVideo !== fallback) {
              switchVideoSmoothly(fallback);
            }
          }}
        />

        {/* Calque Canvas 2D HD parfaitement aligné 1:1 sur le 16:9 : Visage Pixar HD net + Lip-Sync 60 FPS */}
        <canvas
          ref={faceCanvasRef}
          className="absolute inset-0 w-full h-full z-20 pointer-events-none"
        />
      </div>

      {/* =========================================================================
          BADGES STUDIO BROADCAST & INDICATEURS
          ========================================================================= */}
      <div className="absolute top-3 left-4 z-30 flex items-center gap-2 bg-slate-950/85 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-amber-500/40 shadow-xl pointer-events-none">
        <span className="relative flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-500"></span>
        </span>
        <span className="text-[11px] font-outfit font-black tracking-wider text-amber-300 uppercase">
          En Direct · Plateau Pixar HECh
        </span>
      </div>

      {(reaction === 'correct' || reaction === 'victory') && (
        <div className="absolute top-3 right-4 z-30 flex items-center gap-2 bg-emerald-950/90 backdrop-blur-md px-4 py-2 rounded-full border border-emerald-500/50 shadow-2xl animate-in fade-in slide-in-from-top-2 duration-300 pointer-events-none">
          <Trophy className="w-4 h-4 text-emerald-400 animate-bounce" />
          <span className="text-xs font-black text-emerald-200 uppercase tracking-wide">
            {reaction === 'victory' ? '🏆 VICTOIRE ACADÉMIQUE HECh !' : '✨ EXCELLENTE RÉPONSE !'}
          </span>
        </div>
      )}

      {reaction === 'wrong' && (
        <div className="absolute top-3 right-4 z-30 flex items-center gap-2 bg-rose-950/90 backdrop-blur-md px-4 py-2 rounded-full border border-rose-500/50 shadow-2xl animate-in fade-in slide-in-from-top-2 duration-300 pointer-events-none">
          <AlertTriangle className="w-4 h-4 text-rose-400 animate-pulse" />
          <span className="text-xs font-black text-rose-200 uppercase tracking-wide">
            ⚠️ ERREUR ACADÉMIQUE
          </span>
        </div>
      )}
    </div>
  );
}
