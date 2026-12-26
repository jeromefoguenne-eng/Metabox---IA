import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  BookOpen,
  Lightbulb,
  AlertTriangle,
  ExternalLink,
  Copy,
  Check,
  Star,
} from 'lucide-react';
import { getToolTutorial } from '../../data/toolTutorialsData';
import { sounds } from '../../utils/soundEffects';

export default function ToolTutorialModal({
  tool,
  onClose,
  darkMode = false,
  isSaved = false,
  onToggleSaveTool,
}) {
  const [copied, setCopied] = useState(false);

  if (!tool) return null;
  const tuto = getToolTutorial(tool.id, tool);
  if (!tuto) return null;

  const handleCopyPrompt = () => {
    if (!tuto.samplePrompt) return;
    navigator.clipboard.writeText(tuto.samplePrompt);
    sounds.playSuccess();
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 12 }}
          transition={{ duration: 0.2 }}
          onClick={(e) => e.stopPropagation()}
          className={`w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl border shadow-2xl p-5 sm:p-7 space-y-5 ${
            darkMode
              ? 'bg-slate-900 border-slate-700 text-slate-100'
              : 'bg-white border-slate-200 text-slate-800'
          }`}
        >
          {/* En-tête fiche outil */}
          <div className="flex items-start justify-between gap-3 pb-4 border-b border-slate-200/70 dark:border-slate-800">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                <BookOpen className="w-3.5 h-3.5" /> Fiche Outil & Tutoriel express
              </div>
              <h3 className="font-['Outfit'] font-black text-xl sm:text-2xl">{tuto.name}</h3>
              <p className={`text-xs sm:text-sm ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                {tuto.tagline}
              </p>
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-[11px] font-extrabold">
                {tuto.pricing}
              </span>
            </div>

            <button
              type="button"
              onClick={onClose}
              className={`p-2 rounded-xl border cursor-pointer transition shrink-0 ${
                darkMode
                  ? 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'
                  : 'bg-slate-100 border-slate-200 text-slate-600 hover:bg-slate-200'
              }`}
              title="Fermer la fiche"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Pas-à-pas d'utilisation */}
          <div className="space-y-2.5">
            <h4 className="font-['Outfit'] font-black text-sm sm:text-base">
              Comment l’utiliser étape par étape :
            </h4>
            <div className="space-y-2">
              {tuto.steps.map((step, i) => (
                <div
                  key={i}
                  className={`p-3 rounded-xl border flex items-start gap-3 text-xs sm:text-sm leading-relaxed ${
                    darkMode ? 'bg-slate-800/70 border-slate-700' : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <span className="w-6 h-6 rounded-lg bg-indigo-600 text-white font-black text-xs flex items-center justify-center shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  <span>{step}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Astuce SARE + À éviter */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
            <div
              className={`p-3.5 rounded-2xl border space-y-1 ${
                darkMode ? 'bg-emerald-950/35 border-emerald-700 text-emerald-100' : 'bg-emerald-50 border-emerald-200 text-emerald-950'
              }`}
            >
              <div className="font-extrabold text-emerald-700 dark:text-emerald-300 flex items-center gap-1.5">
                <Lightbulb className="w-4 h-4 shrink-0" /> Bon réflexe SARE
              </div>
              <p className="leading-relaxed">{tuto.proTip}</p>
            </div>

            <div
              className={`p-3.5 rounded-2xl border space-y-1 ${
                darkMode ? 'bg-amber-950/30 border-amber-700/70 text-amber-100' : 'bg-amber-50 border-amber-200 text-amber-950'
              }`}
            >
              <div className="font-extrabold text-amber-800 dark:text-amber-300 flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4 shrink-0" /> À éviter
              </div>
              <p className="leading-relaxed">{tuto.avoid}</p>
            </div>
          </div>

          {/* Exemple de prompt prêt à copier */}
          {tuto.samplePrompt && (
            <div
              className={`p-4 rounded-2xl border space-y-2 ${
                darkMode ? 'bg-indigo-950/35 border-indigo-800' : 'bg-indigo-50/60 border-indigo-200'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-extrabold text-indigo-600 dark:text-indigo-400">
                  ✨ Exemple de prompt prêt à copier pour cet outil
                </span>
                <button
                  type="button"
                  onClick={handleCopyPrompt}
                  className="px-3 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  {copied ? 'Copié !' : 'Copier'}
                </button>
              </div>
              <p className="text-xs sm:text-sm leading-relaxed font-medium">{tuto.samplePrompt}</p>
            </div>
          )}

          {/* Pied de modale */}
          <div className="pt-3 border-t border-slate-200/70 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
            {onToggleSaveTool && (
              <button
                type="button"
                onClick={() => onToggleSaveTool(tool)}
                className={`px-3.5 py-2 rounded-xl border text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition ${
                  isSaved
                    ? 'bg-amber-500/15 border-amber-400 text-amber-600 dark:text-amber-300'
                    : darkMode
                    ? 'bg-slate-800 border-slate-700 text-slate-300'
                    : 'bg-white border-slate-200 text-slate-700'
                }`}
              >
                <Star className={`w-3.5 h-3.5 ${isSaved ? 'fill-amber-400 text-amber-400' : ''}`} />
                {isSaved ? 'Dans Mon Carnet IA' : 'Garder dans Mon Carnet IA'}
              </button>
            )}

            <div className="flex items-center gap-2 ml-auto">
              <a
                href={tuto.url}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold inline-flex items-center gap-1.5"
              >
                Ouvrir {tuto.name.split(' ')[0]} <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <button
                type="button"
                onClick={onClose}
                className={`px-4 py-2 rounded-xl border text-xs font-bold cursor-pointer ${
                  darkMode ? 'bg-slate-800 border-slate-700 text-slate-200' : 'bg-slate-100 border-slate-200 text-slate-700'
                }`}
              >
                Fermer
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
