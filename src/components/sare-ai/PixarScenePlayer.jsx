import React, { useState, useEffect } from 'react';

/**
 * Affiche une boucle vidéo 3D Pixar (Wan 14B) avec repli instantané
 * sur sa keyframe Frame-0 haute fidélité si le MP4 n'est pas encore rendu.
 */
export default function PixarScenePlayer({ planId, alt = 'Scène 3D Pixar', className = '' }) {
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    setVideoFailed(false);
  }, [planId]);

  if (!planId) return null;

  const base = import.meta.env.BASE_URL || '/';
  const videoSrc = `${base}videos/tinder-pixar/${planId}.mp4`;
  const posterSrc = `${base}images/tinder-keyframes/${planId}.jpg`;

  if (videoFailed) {
    return (
      <img
        src={posterSrc}
        alt={alt}
        className={`w-full h-full object-cover ${className}`}
      />
    );
  }

  return (
    <video
      key={planId}
      src={videoSrc}
      poster={posterSrc}
      autoPlay
      loop
      muted
      playsInline
      onError={() => setVideoFailed(true)}
      className={`w-full h-full object-cover ${className}`}
    />
  );
}
