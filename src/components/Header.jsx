import { getAssetPath } from "../utils/assetPath";
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Volume2, 
  VolumeX,
  Compass
} from 'lucide-react';
import { METABOX_INFO } from '../data/metaboxData';
import { sounds } from '../utils/soundEffects';

export default function Header({ 
  onSelectTile, 
}) {
  const [isMuted, setIsMuted] = useState(() => sounds.isMuted());

  const handleToggleSound = () => {
    const next = sounds.toggleMute();
    setIsMuted(next);
  };

  const handleTileClick = (id) => {
    sounds.playPop();
    onSelectTile(id);
  };

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-xl border-b border-slate-200/80 shadow-xs transition-all">
      <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        
        {/* Brand & Title avec Logo Réel HECh */}
        <motion.div 
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => handleTileClick('dashboard')}
          className="flex items-center gap-3.5 cursor-pointer select-none group"
        >
          <div className="relative h-13 w-13 rounded-2xl bg-white border border-slate-200/90 shadow-sm flex items-center justify-center p-1.5 transition-all group-hover:shadow-indigo-500/20 group-hover:border-indigo-300">
            <div className="absolute -inset-1 bg-gradient-to-tr from-indigo-500 to-sky-400 rounded-2xl blur-xs opacity-0 group-hover:opacity-40 transition duration-500" />
            <img
              src={getAssetPath("/images/hech_logo_officiel.png")}
              alt="Haute École Charlemagne"
              className="relative w-full h-full object-contain transform group-hover:rotate-1 transition-transform"
            />
          </div>
          <div>
            <h1 className="font-['Outfit'] font-black text-lg sm:text-xl text-slate-900 tracking-tight group-hover:text-indigo-600 transition">
              {METABOX_INFO.title}
            </h1>
            <p className="text-xs text-slate-500 hidden md:block mt-0.5 font-medium">
              Service d'Aide à la Réussite (SARE) · Ressources à la carte
            </p>
          </div>
        </motion.div>

        {/* Right side — Accès libre & Son */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <div className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-50 border border-indigo-200/80 text-indigo-700 text-xs font-bold">
            <Compass className="w-3.5 h-3.5" />
            <span>Parcours à la carte</span>
          </div>

          {/* Sound Mute / Unmute Toggle */}
          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            onClick={handleToggleSound}
            title={isMuted ? "Activer les sons interactifs" : "Couper les sons"}
            className={`p-2.5 rounded-xl border transition-all duration-200 cursor-pointer ${
              isMuted 
                ? 'bg-slate-100 border-slate-200 text-slate-400 hover:text-slate-600' 
                : 'bg-indigo-50 border-indigo-200 text-indigo-600 hover:bg-indigo-100 shadow-xs'
            }`}
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </motion.button>
        </div>

      </div>
    </header>
  );
}
