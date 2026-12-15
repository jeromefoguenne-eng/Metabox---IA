import React, { useState } from 'react';

/**
 * Affiche une boucle vidéo 3D Pixar (Wan 14B) avec repli instantané
 * sur sa keyframe Frame-0 haute fidélité si le MP4 n'est pas encore rendu.
 */
export default function PixarScenePlayer({ planId, alt = 'Scène 3D Pixar', className = '' }) {
  const [videoFailed, setVideoFailed] = useState(false);

  if (!planId) return null;

  const videoSrc = `/videos/tinder-pixar/${planId}.mp4`;
  const posterSrc = `/images/tinder-keyframes/${planId}.jpg`;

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
