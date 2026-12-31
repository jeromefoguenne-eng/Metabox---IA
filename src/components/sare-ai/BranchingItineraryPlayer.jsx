import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Star,
  ExternalLink,
  Copy,
  Check,
  RotateCcw,
  CheckCircle2,
  Sparkles,
  AlertTriangle,
  ChevronDown,
  ChevronUp,
  BookOpen,
} from 'lucide-react';
import AiSpeedDatingTinder from './AiSpeedDatingTinder';
import CampusScenarioGame from './CampusScenarioGame';
import DetectiveSourcesGame from './DetectiveSourcesGame';
import SingleMethodVisualizer from './SingleMethodVisualizer';
import SareAiChallenges from './SareAiChallenges';
import ToolTutorialModal from './ToolTutorialModal';
import { getToolTutorial } from '../../data/toolTutorialsData';
import { sounds } from '../../utils/soundEffects';

export default function BranchingItineraryPlayer({
  moduleInfo,
  tree,
  darkMode,
  savedTools,
  savedPrompts,
  onToggleSaveTool,
  onToggleSavePrompt,
  onBackToHome,
}) {
  const [history, setHistory] = useState([tree.startNodeId]);
  const [fieldValues, setFieldValues] = useState({});
  const [copiedPromptId, setCopiedPromptId] = useState(null);
  const [expandedBullets, setExpandedBullets] = useState({});
  const [tutorialTool, setTutorialTool] = useState(null);

  useEffect(() => {
    setHistory([tree.startNodeId]);
    setFieldValues({});
    setExpandedBullets({});
  }, [tree.startNodeId, moduleInfo.id]);

  const currentNodeId = history[history.length - 1];
  const node = tree.nodes[currentNodeId];

  useEffect(() => {
    setExpandedBullets({});
  }, [currentNodeId]);

  const toggleBullet = (idx) => {
    sounds.playPop();
    setExpandedBullets((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  if (!node) return null;

  const goToNode = (nextId) => {
    if (!nextId || !tree.nodes[nextId]) return;
    sounds.playPop();
    setHistory((prev) => [...prev, nextId]);
    window.scrollTo({ top: 120, behavior: 'smooth' });
  };

  const goBack = () => {
    if (history.length <= 1) {
      onBackToHome();
      return;
    }
    sounds.playPop();
    setHistory((prev) => prev.slice(0, -1));
  };

  const restartBranching = () => {
    sounds.playPop();
    setHistory([tree.startNodeId]);
  };

  // Build interpolated prompt text for 'prompt' nodes
  const getBuiltPrompt = () => {
    if (node.type !== 'prompt') return '';
    let txt = node.template || '';
    (node.fields || []).forEach((f) => {
      const val = fieldValues[f.key] !== undefined ? fieldValues[f.key] : f.defaultValue || '';
      txt = txt.replace(new RegExp(`\\{${f.key}\\}`, 'g'), val);
    });
    return txt;
  };

  const handleCopyPrompt = (txt) => {
    navigator.clipboard.writeText(txt);
    sounds.playSuccess();
    setCopiedPromptId(node.promptId || currentNodeId);
    setTimeout(() => setCopiedPromptId(null), 1800);
  };

  const cardBg = darkMode
    ? 'bg-slate-800/95 border-slate-700 text-slate-100'
    : 'bg-white border-slate-200 text-slate-800';
  const mutedCls = darkMode ? 'text-slate-400' : 'text-slate-600';

  return (
    <div className="space-y-5 max-w-4xl mx-auto">
      {/* Barre minimale : Retour + Fil d'étape déjà parcourue (jamais les étapes futures !) */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onBackToHome}
            className={`px-3.5 py-2 rounded-xl border text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition ${
              darkMode ? 'bg-slate-800 border-slate-700 hover:bg-slate-700' : 'bg-white border-slate-200 hover:bg-slate-100'
            }`}
          >
            <ArrowLeft className="w-4 h-4" /> 8 difficultés
          </button>

          {history.length > 1 && (
            <button
              type="button"
              onClick={goBack}
              className={`px-3.5 py-2 rounded-xl border text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition ${
                darkMode ? 'bg-slate-800 border-slate-700 hover:bg-slate-700' : 'bg-indigo-50 border-indigo-200 text-indigo-700 hover:bg-indigo-100'
              }`}
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Étape précédente
            </button>
          )}
        </div>

        <div className="flex items-center gap-2 text-xs font-bold">
          <span className="px-2.5 py-1 rounded-lg bg-indigo-600 text-white">
            Thématique {moduleInfo.id}
          </span>
          <span className={`px-2.5 py-1 rounded-lg border ${cardBg}`}>
            Étape {history.length}
          </span>
        </div>
      </div>

      {/* UNE SEULE CARTE FOCALISÉE À L'ÉCRAN */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentNodeId}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.22 }}
          className={`rounded-3xl border p-5 sm:p-8 shadow-sm space-y-6 ${cardBg}`}
        >
          {/* En-tête doux avec avatar Pixar optionnel */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 pb-4 border-b border-slate-200/70 dark:border-slate-700/70">
            {node.avatar && (
              <img
                src={node.avatar}
                alt="Accompagnement SARE"
                className="w-16 h-16 rounded-2xl object-cover ring-2 ring-indigo-500/25 shadow-xs shrink-0"
              />
            )}
            <div className="space-y-1">
              <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-extrabold uppercase tracking-wider bg-indigo-500/15 text-indigo-600 dark:text-indigo-300">
                {node.badge}
              </span>
              <h2 className="font-['Outfit'] text-xl sm:text-2xl font-black leading-snug">
                {node.title}
              </h2>
              {node.subtitle && (
                <p className={`text-xs sm:text-sm ${mutedCls}`}>{node.subtitle}</p>
              )}
            </div>
          </div>

          {/* -----------------------------------------------------------------
              TYPE 1 : NOEUD D'EMBRANCHEMENT (CHOICE)
              ----------------------------------------------------------------- */}
          {node.type === 'choice' && (
            <div className="grid grid-cols-1 gap-3.5">
              {node.choices.map((ch) => (
                <motion.button
                  key={ch.id}
                  whileHover={{ scale: 1.01, x: 4 }}
                  whileTap={{ scale: 0.99 }}
                  type="button"
                  onClick={() => goToNode(ch.nextNodeId)}
                  className={`p-4 sm:p-5 rounded-2xl border-2 text-left flex items-center justify-between gap-4 cursor-pointer transition ${
                    darkMode
                      ? 'bg-slate-900/70 border-slate-700 hover:border-indigo-400 hover:bg-slate-900'
                      : 'bg-slate-50/70 border-slate-200 hover:border-indigo-500 hover:bg-indigo-50/40'
                  }`}
                >
                  <div className="flex items-start gap-3.5 min-w-0">
                    <span className="w-11 h-11 rounded-2xl bg-indigo-500/15 flex items-center justify-center text-2xl shrink-0">
                      {ch.emoji}
                    </span>
                    <div className="space-y-1">
                      <div className="font-['Outfit'] font-black text-sm sm:text-base leading-snug">
                        {ch.title}
                      </div>
                      {ch.desc && <p className={`text-xs sm:text-sm ${mutedCls}`}>{ch.desc}</p>}
                    </div>
                  </div>
                  <div className="w-9 h-9 rounded-xl bg-indigo-600 text-white flex items-center justify-center shrink-0 shadow-xs">
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </motion.button>
              ))}
            </div>
          )}

          {/* -----------------------------------------------------------------
              TYPE 2 : EXPLICATION CALME (EXPLAIN — AVEC TUILES CLIQUABLES SI DÉTAILLÉES)
              ----------------------------------------------------------------- */}
          {node.type === 'explain' && (
            <div className="space-y-5">
              {node.text && <p className="text-sm sm:text-base leading-relaxed">{node.text}</p>}
              {node.bullets && (() => {
                const hasInteractive = node.bullets.some(
                  (b) => b.whyInteresting || b.whyNotInteresting || (b.links && b.links.length > 0)
                );
                return (
                  <div className={hasInteractive ? 'grid grid-cols-1 gap-3.5' : 'grid grid-cols-1 sm:grid-cols-2 gap-3'}>
                    {node.bullets.map((b, i) => {
                      const expandable = Boolean(b.whyInteresting || b.whyNotInteresting || (b.links && b.links.length > 0));
                      const isOpen = !!expandedBullets[i];

                      if (!expandable) {
                        return (
                          <div
                            key={i}
                            className={`p-4 rounded-2xl border space-y-1 ${
                              darkMode ? 'bg-slate-900/60 border-slate-700' : 'bg-indigo-50/40 border-indigo-100'
                            }`}
                          >
                            <div className="font-bold text-sm flex items-center gap-2">
                              <span>{b.icon}</span>
                              <span>{b.title}</span>
                            </div>
                            <p className={`text-xs leading-relaxed ${mutedCls}`}>{b.desc}</p>
                          </div>
                        );
                      }

                      return (
                        <div
                          key={i}
                          className={`rounded-2xl border-2 transition overflow-hidden ${
                            isOpen
                              ? darkMode
                                ? 'bg-slate-900/80 border-indigo-500'
                                : 'bg-white border-indigo-400 shadow-sm'
                              : darkMode
                              ? 'bg-slate-900/60 border-slate-700 hover:border-indigo-400'
                              : 'bg-indigo-50/40 border-indigo-100 hover:border-indigo-300'
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() => toggleBullet(i)}
                            className="w-full p-4 text-left flex items-start justify-between gap-3 cursor-pointer"
                          >
                            <div className="space-y-1 min-w-0">
                              <div className="font-['Outfit'] font-black text-sm sm:text-base flex items-center gap-2">
                                <span>{b.icon}</span>
                                <span>{b.title}</span>
                              </div>
                              <p className={`text-xs sm:text-sm leading-relaxed ${mutedCls}`}>{b.desc}</p>
                            </div>
                            <span className={`px-2.5 py-1 rounded-xl text-[11px] font-extrabold inline-flex items-center gap-1 shrink-0 ${
                              isOpen
                                ? 'bg-indigo-600 text-white'
                                : darkMode
                                ? 'bg-slate-800 text-indigo-300 border border-slate-700'
                                : 'bg-white text-indigo-700 border border-indigo-200'
                            }`}>
                              <span>{isOpen ? 'Réduire' : 'Comprendre'}</span>
                              {isOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                            </span>
                          </button>

                          <AnimatePresence>
                            {isOpen && (
                              <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                className="overflow-hidden"
                              >
                                <div className="px-4 pb-4 pt-2 border-t border-slate-200/70 dark:border-slate-700/70 space-y-3 text-xs sm:text-sm">
                                  {b.whyInteresting && (
                                    <div className={`p-3.5 rounded-xl border leading-relaxed ${
                                      darkMode ? 'bg-emerald-950/35 border-emerald-700 text-emerald-100' : 'bg-emerald-50 border-emerald-200 text-emerald-950'
                                    }`}>
                                      <strong className="block text-emerald-700 dark:text-emerald-300 mb-1">
                                        ✅ Pourquoi c’est intéressant :
                                      </strong>
                                      {b.whyInteresting}
                                    </div>
                                  )}

                                  {b.whyNotInteresting && (
                                    <div className={`p-3.5 rounded-xl border leading-relaxed ${
                                      darkMode ? 'bg-amber-950/30 border-amber-700/70 text-amber-100' : 'bg-amber-50 border-amber-200 text-amber-950'
                                    }`}>
                                      <strong className="block text-amber-800 dark:text-amber-300 mb-1">
                                        ⚠️ Pourquoi ça ne l’est pas / limites à connaître :
                                      </strong>
                                      {b.whyNotInteresting}
                                    </div>
                                  )}

                                  {b.links && b.links.length > 0 && (
                                    <div className="flex flex-wrap gap-2 pt-1">
                                      {b.links.map((lk, lIdx) => {
                                        const tutoData = lk.toolId ? getToolTutorial(lk.toolId) : null;
                                        return (
                                          <div key={lIdx} className="inline-flex flex-wrap items-center gap-1.5">
                                            {tutoData && (
                                              <button
                                                type="button"
                                                onClick={() => {
                                                  sounds.playPop();
                                                  setTutorialTool({ id: lk.toolId, ...tutoData });
                                                }}
                                                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-extrabold cursor-pointer transition ${
                                                  darkMode
                                                    ? 'bg-slate-800 border-indigo-500/60 text-indigo-300 hover:bg-slate-700'
                                                    : 'bg-indigo-50 border-indigo-200 text-indigo-700 hover:bg-indigo-100'
                                                }`}
                                              >
                                                <BookOpen className="w-3.5 h-3.5" />
                                                <span>Mode d’emploi : {tutoData.name.split(' ')[0]}</span>
                                              </button>
                                            )}
                                            <a
                                              href={lk.url}
                                              target="_blank"
                                              rel="noreferrer"
                                              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-xs transition"
                                            >
                                              <span>{lk.label}</span>
                                              <ExternalLink className="w-3.5 h-3.5" />
                                            </a>
                                          </div>
                                        );
                                      })}
                                    </div>
                                  )}
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      );
                    })}
                  </div>
                );
              })()}
            </div>
          )}

          {/* -----------------------------------------------------------------
              TYPE 3 : OUTILS GRATUITS CIBLÉS (TOOLS)
              ----------------------------------------------------------------- */}
          {node.type === 'tools' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {node.tools.map((tool) => {
                const isSaved = savedTools.some((t) => t.id === tool.id);
                return (
                  <div
                    key={tool.id}
                    className={`p-4 sm:p-5 rounded-2xl border flex flex-col justify-between gap-3 ${
                      darkMode ? 'bg-slate-900/70 border-slate-700' : 'bg-slate-50/70 border-slate-200'
                    }`}
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h4 className="font-['Outfit'] font-black text-base">{tool.name}</h4>
                          <span className="inline-block mt-1 px-2 py-0.5 rounded-md bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-[11px] font-extrabold">
                            {tool.pricing}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => onToggleSaveTool(tool)}
                          className={`p-2 rounded-xl border cursor-pointer transition ${
                            isSaved
                              ? 'bg-amber-500/15 border-amber-400 text-amber-500'
                              : darkMode ? 'bg-slate-800 border-slate-700 text-slate-400' : 'bg-white border-slate-200 text-slate-400'
                          }`}
                          title={isSaved ? 'Retirer de Mon Carnet IA' : 'Garder dans Mon Carnet IA'}
                        >
                          <Star className={`w-4 h-4 ${isSaved ? 'fill-amber-400' : ''}`} />
                        </button>
                      </div>
                      <p className="text-xs sm:text-sm leading-relaxed">
                        <strong>✅ Point fort :</strong> {tool.strength}
                      </p>
                      <p className={`text-xs flex items-start gap-1.5 ${mutedCls}`}>
                        <AlertTriangle className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                        <span>{tool.limit}</span>
                      </p>
                    </div>
                    <div className="pt-2 border-t border-slate-200/60 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          sounds.playPop();
                          setTutorialTool(tool);
                        }}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-extrabold cursor-pointer transition ${
                          darkMode
                            ? 'bg-slate-800 border-slate-600 text-indigo-300 hover:border-indigo-400'
                            : 'bg-white border-indigo-200 text-indigo-700 hover:bg-indigo-50'
                        }`}
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>Comment l’utiliser ?</span>
                      </button>

                      <a
                        href={tool.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold"
                      >
                        Ouvrir <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* -----------------------------------------------------------------
              TYPE 4 : PROMPT CIBLÉ PRÊT À COPIER (PROMPT)
              ----------------------------------------------------------------- */}
          {node.type === 'prompt' && (() => {
            const builtText = getBuiltPrompt();
            const isSaved = savedPrompts.some((p) => p.id === (node.promptId || currentNodeId));
            return (
              <div className="space-y-4">
                {node.fields && node.fields.length > 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {node.fields.map((f) => (
                      <div key={f.key} className="space-y-1">
                        <label className="text-xs font-bold text-indigo-600 dark:text-indigo-400">{f.label}</label>
                        <input
                          type="text"
                          value={fieldValues[f.key] !== undefined ? fieldValues[f.key] : f.defaultValue || ''}
                          onChange={(e) => setFieldValues((prev) => ({ ...prev, [f.key]: e.target.value }))}
                          className={`w-full px-3.5 py-2 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                            darkMode ? 'bg-slate-900 border-slate-700 text-white' : 'bg-slate-50 border-slate-300 text-slate-900'
                          }`}
                        />
                      </div>
                    ))}
                  </div>
                )}

                <div className={`p-4 sm:p-5 rounded-2xl border space-y-3 ${darkMode ? 'bg-slate-900/70 border-slate-700' : 'bg-indigo-50/50 border-indigo-200'}`}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-extrabold text-indigo-600 dark:text-indigo-400">
                      ✨ {node.promptTitle}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleCopyPrompt(builtText)}
                        className="px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                      >
                        {copiedPromptId ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                        {copiedPromptId ? 'Copié !' : 'Copier ce prompt'}
                      </button>
                      <button
                        type="button"
                        onClick={() => onToggleSavePrompt({ id: node.promptId || currentNodeId, title: node.promptTitle, text: builtText })}
                        className={`px-3 py-1.5 rounded-xl border text-xs font-bold inline-flex items-center gap-1 cursor-pointer ${
                          isSaved ? 'bg-amber-500/15 border-amber-400 text-amber-600' : cardBg
                        }`}
                      >
                        <Star className={`w-3.5 h-3.5 ${isSaved ? 'fill-amber-400 text-amber-400' : ''}`} />
                        Carnet IA
                      </button>
                    </div>
                  </div>
                  <p className="text-sm leading-relaxed whitespace-pre-line font-medium">{builtText}</p>
                </div>
              </div>
            );
          })()}

          {/* -----------------------------------------------------------------
              TYPE 5 : WIDGET INTERACTIF CIBLÉ (Tinder simplifié, Détective, Méthode unique…)
              ----------------------------------------------------------------- */}
          {node.type === 'widget' && (
            <div>
              {node.widgetType === 'tinder-compact' && (
                <AiSpeedDatingTinder
                  darkMode={darkMode}
                  savedTools={savedTools}
                  onToggleSaveTool={onToggleSaveTool}
                  compact
                  initialMissionIndex={node.missionIndex || 0}
                />
              )}
              {node.widgetType === 'tinder-knowledge-test' && (
                <AiSpeedDatingTinder
                  darkMode={darkMode}
                  savedTools={savedTools}
                  onToggleSaveTool={onToggleSaveTool}
                  compact
                  knowledgeTest
                />
              )}
              {node.widgetType === 'scenario-final-game' && (
                <CampusScenarioGame
                  moduleId={node.gameModuleId}
                  darkMode={darkMode}
                  savedTools={savedTools}
                  onToggleSaveTool={onToggleSaveTool}
                />
              )}
              {node.widgetType === 'detective-compact' && (
                <DetectiveSourcesGame
                  darkMode={darkMode}
                  onSavePromptToNotebook={onToggleSavePrompt}
                  compact
                  allowedCaseIndices={node.caseIndices}
                />
              )}
              {node.widgetType === 'single-method' && (
                <SingleMethodVisualizer
                  methodId={node.methodId}
                  darkMode={darkMode}
                  savedPrompts={savedPrompts}
                  onToggleSavePrompt={onToggleSavePrompt}
                />
              )}
              {node.widgetType === 'legacy-challenge' && (
                <SareAiChallenges
                  challengeId={node.challengeId}
                  darkMode={darkMode}
                  onComplete={() => {}}
                />
              )}
            </div>
          )}

          {/* -----------------------------------------------------------------
              TYPE 6 : FIN D'ITINÉRAIRE (END)
              ----------------------------------------------------------------- */}
          {node.type === 'end' && (
            <div className={`p-5 rounded-2xl border text-center space-y-4 ${darkMode ? 'bg-emerald-950/30 border-emerald-700' : 'bg-emerald-50 border-emerald-200'}`}>
              <div className="w-12 h-12 rounded-2xl bg-emerald-500 text-white flex items-center justify-center mx-auto shadow-md">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <p className="text-sm sm:text-base font-medium leading-relaxed max-w-xl mx-auto">
                {node.summary}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                {node.testNodeId && (
                  <button
                    type="button"
                    onClick={() => goToNode(node.testNodeId)}
                    className="px-4 py-2.5 rounded-xl bg-rose-500 hover:bg-rose-600 text-white text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer shadow-sm"
                  >
                    {node.testLabel || '💘 Tester mes connaissances (Tinder des IA)'}
                  </button>
                )}
                <button
                  type="button"
                  onClick={restartBranching}
                  className={`px-4 py-2.5 rounded-xl border text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer ${cardBg}`}
                >
                  <RotateCcw className="w-4 h-4" /> Essayer un autre itinéraire
                </button>
                <button
                  type="button"
                  onClick={onBackToHome}
                  className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer shadow-sm"
                >
                  <Sparkles className="w-4 h-4" /> Revenir aux 8 difficultés
                </button>
              </div>
            </div>
          )}

          {/* UN SEUL BOUTON PRINCIPAL POUR AVANCER À L'ÉTAPE SUIVANTE */}
          {node.nextNodeId && (
            <div className="pt-4 border-t border-slate-200/70 dark:border-slate-700/70 flex justify-end">
              <button
                type="button"
                onClick={() => goToNode(node.nextNodeId)}
                className="px-6 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-['Outfit'] font-black text-sm inline-flex items-center gap-2 shadow-md shadow-indigo-600/20 cursor-pointer transition"
              >
                <span>{node.nextLabel || 'Continuer'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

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
