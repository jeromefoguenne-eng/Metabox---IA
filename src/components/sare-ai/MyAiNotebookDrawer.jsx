import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, BookMarked, ExternalLink, Copy, Check, Trash2, ShieldCheck, Printer } from 'lucide-react';
import { VERIF_CHECKLIST } from '../../data/sareAiModulesData';
import { sounds } from '../../utils/soundEffects';

export default function MyAiNotebookDrawer({
  isOpen,
  onClose,
  darkMode = false,
  savedTools = [],
  savedPrompts = [],
  onRemoveTool,
  onRemovePrompt,
}) {
  const [copiedKey, setCopiedKey] = useState(null);

  const copyText = async (key, text) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {}
    sounds.playPop();
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleCopyAll = () => {
    const lines = [
      '=== MON CARNET IA — SARE HECh ===',
      '',
      '--- MES OUTILS FAVORIS ---',
      ...(savedTools.length
        ? savedTools.map((t) => `• ${t.name} (${t.pricing}) : ${t.strength} -> ${t.url}`)
        : ['(Aucun outil ajouté pour le moment)']),
      '',
      '--- MES PROMPTS PRÊTS À L’EMPLOI ---',
      ...(savedPrompts.length
        ? savedPrompts.map((p) => `• ${p.title}\n  "${p.text}"`)
        : ['(Aucun prompt ajouté pour le moment)']),
      '',
      '--- MÉMO V.E.R.I.F. ---',
      ...VERIF_CHECKLIST.map((v) => `${v.letter} - ${v.title} : ${v.desc}`),
    ];
    copyText('all', lines.join('\n'));
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-950/50 backdrop-blur-xs"
          />

          {/* Drawer */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            className={`relative z-10 w-full max-w-md h-full flex flex-col shadow-2xl border-l ${
              darkMode ? 'bg-slate-900 border-slate-700 text-slate-100' : 'bg-white border-slate-200 text-slate-800'
            }`}
          >
            {/* Header */}
            <div className={`p-5 border-b flex items-center justify-between ${darkMode ? 'border-slate-800' : 'border-slate-200'}`}>
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-amber-500/15 text-amber-500">
                  <BookMarked className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-base">Mon Carnet IA (SARE)</h3>
                  <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                    Ta trousse personnelle d'outils & prompts
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                className={`p-2 rounded-xl transition cursor-pointer ${darkMode ? 'hover:bg-slate-800 text-slate-400' : 'hover:bg-slate-100 text-slate-500'}`}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-5 space-y-6">
              {/* Outils favoris */}
              <section>
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-indigo-500 mb-2.5">
                  Mes Outils Favoris ({savedTools.length})
                </h4>
                {savedTools.length === 0 ? (
                  <p className={`text-xs italic p-3 rounded-xl border border-dashed ${darkMode ? 'border-slate-700 text-slate-400' : 'border-slate-300 text-slate-500'}`}>
                    Clique sur l'étoile ⭐ d'un outil dans un module pour l'ajouter ici.
                  </p>
                ) : (
                  <div className="space-y-2">
                    {savedTools.map((t) => (
                      <div key={t.id} className={`p-3 rounded-xl border flex items-start justify-between gap-2 ${darkMode ? 'bg-slate-800/70 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                        <div className="min-w-0">
                          <div className="font-bold text-sm">{t.name}</div>
                          <div className={`text-xs mt-0.5 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>{t.category} · {t.pricing}</div>
                          {t.url && !t.url.startsWith('#') && (
                            <a href={t.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-xs font-bold text-indigo-500 hover:underline mt-1">
                              Ouvrir <ExternalLink className="w-3 h-3" />
                            </a>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveTool(t.id)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-rose-500 cursor-pointer"
                          title="Retirer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </section>

              {/* Prompts favoris */}
              <section>
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-indigo-500 mb-2.5">
                  Mes Prompts Prêts à l'emploi ({savedPrompts.length})
                </h4>
                {savedPrompts.length === 0 ? (
                  <p className={`text-xs italic p-3 rounded-xl border border-dashed ${darkMode ? 'border-slate-700 text-slate-400' : 'border-slate-300 text-slate-500'}`}>
                    Personnalise un prompt à trous dans l'étape 4 d'un module et clique sur ⭐ pour le garder sous la main.
                  </p>
                ) : (
                  <div className="space-y-2.5">
                    {savedPrompts.map((p) => (
                      <div key={p.id} className={`p-3 rounded-xl border ${darkMode ? 'bg-slate-800/70 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                        <div className="flex items-center justify-between gap-2 mb-1.5">
                          <span className="font-bold text-xs">{p.title}</span>
                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => copyText(p.id, p.text)}
                              className="px-2 py-1 rounded-lg bg-indigo-600 text-white text-[11px] font-bold flex items-center gap-1 cursor-pointer"
                            >
                              {copiedKey === p.id ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                              {copiedKey === p.id ? 'Copié' : 'Copier'}
                            </button>
                            <button
                              type="button"
                              onClick={() => onRemovePrompt(p.id)}
                              className="p-1 rounded-lg text-slate-400 hover:text-rose-500 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                        <p className={`text-xs font-mono leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>{p.text}</p>
                      </div>
                    ))}
                  </div>
                )}
              </section>

              {/* Mémo V.E.R.I.F. toujours accessible */}
              <section className={`p-4 rounded-2xl border ${darkMode ? 'bg-indigo-950/35 border-indigo-800/60' : 'bg-indigo-50/70 border-indigo-200'}`}>
                <div className="flex items-center gap-2 mb-3">
                  <ShieldCheck className="w-4 h-4 text-indigo-500" />
                  <h4 className="font-bold text-sm">Mémo Rapide : Grille V.E.R.I.F.</h4>
                </div>
                <ul className="space-y-2">
                  {VERIF_CHECKLIST.map((v) => (
                    <li key={v.letter} className="flex items-start gap-2.5 text-xs">
                      <span className="w-5 h-5 rounded-md bg-indigo-600 text-white font-black flex items-center justify-center shrink-0 text-[11px]">
                        {v.letter}
                      </span>
                      <div>
                        <strong className="block">{v.title}</strong>
                        <span className={darkMode ? 'text-slate-300' : 'text-slate-600'}>{v.desc}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            {/* Footer actions */}
            <div className={`p-4 border-t flex items-center gap-2 ${darkMode ? 'border-slate-800 bg-slate-900' : 'border-slate-200 bg-slate-50'}`}>
              <button
                type="button"
                onClick={handleCopyAll}
                className="flex-1 py-2.5 px-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition"
              >
                {copiedKey === 'all' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {copiedKey === 'all' ? 'Carnet copié !' : 'Copier mon carnet'}
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className={`py-2.5 px-3 rounded-xl border text-xs font-bold flex items-center gap-1.5 cursor-pointer transition ${
                  darkMode ? 'border-slate-700 bg-slate-800 hover:bg-slate-700 text-slate-200' : 'border-slate-300 bg-white hover:bg-slate-100 text-slate-700'
                }`}
              >
                <Printer className="w-4 h-4" /> PDF
              </button>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
