import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  BookOpen,
  ExternalLink,
  FileText,
  PlayCircle,
  Trophy,
  ChevronRight,
  CheckCircle2,
  AlertCircle,
  Sparkles,
} from 'lucide-react';
import MoodleExerciseRunner from './MoodleExerciseRunner';
import MoodleH5pClozeRunner from './MoodleH5pClozeRunner';
import TvGameShowArena from '../TvGameShowArena';
import { ORTHO_H5P_EXERCISES } from '../../data/orthoH5pData';
import { sounds } from '../../utils/soundEffects';

export default function MoodlePortalSectionView({ section }) {
  const modules = section?.modules || [];
  const [activeModId, setActiveModId] = useState(modules[0]?.id || null);
  const [isMillionaireOpen, setIsMillionaireOpen] = useState(false);

  const activeModule = modules.find((m) => m.id === activeModId) || modules[0];

  if (!section) return null;

  return (
    <div className="space-y-6">
      {/* En-tête de la partie */}
      <div className="rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white p-6 sm:p-8 shadow-lg border border-indigo-500/30">
        <div className="flex flex-wrap items-center gap-2 mb-2">
          <span className="px-3 py-1 rounded-full bg-white/15 border border-white/25 text-xs font-black uppercase tracking-wider">
            Partie {section.roman}
          </span>
          {section.statusBadge && (
            <span className="px-3 py-1 rounded-full bg-amber-400/20 border border-amber-300/40 text-amber-200 text-xs font-bold">
              {section.statusBadge}
            </span>
          )}
        </div>
        <h1 className="font-['Outfit'] text-2xl sm:text-3xl font-black tracking-tight">
          {section.title}
        </h1>
        <p className="text-sm text-slate-300 mt-2 max-w-3xl leading-relaxed">
          {section.shortDesc}
        </p>
      </div>

      {/* Layout 2 colonnes : Table des matières fidèle à gauche + Contenu complet à droite */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Sommaire fidèle à la Table des Matières */}
        <aside className="lg:col-span-4 xl:col-span-3 bg-white rounded-2xl border border-slate-200 p-4 shadow-2xs lg:sticky lg:top-36">
          <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400 px-2 mb-3">
            Table des matières ({modules.length})
          </div>
          <nav className="space-y-1.5">
            {modules.map((mod) => {
              const active = mod.id === activeModule?.id;
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => {
                    sounds.playPop();
                    setActiveModId(mod.id);
                    window.scrollTo({ top: 140, behavior: 'smooth' });
                  }}
                  className={`w-full text-left px-3 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-between gap-2 transition cursor-pointer ${
                    active
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <span className="flex items-center gap-2 min-w-0">
                    <span
                      className={`px-1.5 py-0.5 rounded-md text-[10px] font-black shrink-0 ${
                        active ? 'bg-white/20 text-white' : 'bg-indigo-50 text-indigo-700'
                      }`}
                    >
                      {mod.code}
                    </span>
                    <span className="truncate">{mod.title}</span>
                  </span>
                  <ChevronRight className={`w-4 h-4 shrink-0 ${active ? 'text-white' : 'text-slate-400'}`} />
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Contenu intégral du module actif */}
        <div className="lg:col-span-8 xl:col-span-9 space-y-5">
          {activeModule && (
            <motion.div
              key={activeModule.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className="space-y-5"
            >
              <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-2xs">
                <div className="text-xs font-extrabold uppercase tracking-wider text-indigo-600 mb-1">
                  Section {section.roman}.{activeModule.code}
                </div>
                <h2 className="font-['Outfit'] text-xl sm:text-2xl font-black text-slate-900">
                  {activeModule.title}
                </h2>
              </div>

              {(activeModule.blocks || []).map((block, bIdx) => {
                if (block.type === 'quiz') {
                  return (
                    <div key={bIdx} className="space-y-2">
                      <div className="text-xs font-extrabold uppercase tracking-wider text-indigo-600 px-1">
                        {block.title}
                      </div>
                      <MoodleExerciseRunner quiz={block.quiz} />
                    </div>
                  );
                }

                if (block.type === 'wwtbam_launcher') {
                  return (
                    <div
                      key={bIdx}
                      className="rounded-2xl bg-gradient-to-r from-indigo-900 via-purple-900 to-indigo-900 text-white p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-md"
                    >
                      <div className="space-y-1">
                        <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase text-amber-300">
                          <Trophy className="w-4 h-4" /> Jeu interactif TV · Métier de l'étudiant
                        </div>
                        <h3 className="font-['Outfit'] text-lg sm:text-xl font-black">
                          {block.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-indigo-100">
                          Joue en version plateau TV avec nos 3 jokers (50:50, Avis du public, Appel au SAR) !
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          sounds.playPop();
                          setIsMillionaireOpen(true);
                        }}
                        className="px-5 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-['Outfit'] font-black text-sm shadow-lg shrink-0 cursor-pointer transition"
                      >
                        🎬 Lancer le jeu TV
                      </button>
                    </div>
                  );
                }

                if (block.type === 'h5p_practice') {
                  const modMatch = (block.moodleUrl || '').match(/module-(\d+)/);
                  const h5pId = modMatch ? modMatch[1] : null;
                  const h5pExercise = h5pId ? ORTHO_H5P_EXERCISES[h5pId] : null;
                  if (h5pExercise) {
                    return (
                      <MoodleH5pClozeRunner
                        key={bIdx}
                        exercise={h5pExercise}
                        moodleUrl={block.moodleUrl}
                      />
                    );
                  }
                  return (
                    <div
                      key={bIdx}
                      className="bg-white rounded-2xl border border-indigo-200/70 p-5 space-y-3 shadow-2xs"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="font-['Outfit'] font-black text-base text-slate-900 flex items-center gap-2">
                          <Sparkles className="w-4 h-4 text-indigo-600" /> {block.title}
                        </h3>
                        {block.moodleUrl && (
                          <a
                            href={block.moodleUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 text-indigo-700 text-xs font-bold transition"
                          >
                            Ouvrir l'exercice interactif sur Moodle <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                      {block.text && (
                        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-700 whitespace-pre-line leading-relaxed">
                          {block.text}
                        </div>
                      )}
                    </div>
                  );
                }

                // Default: theory block (text + optional videos + optional links)
                return (
                  <div
                    key={bIdx}
                    className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 space-y-4 shadow-2xs"
                  >
                    <h3 className="font-['Outfit'] font-black text-base sm:text-lg text-slate-900 flex items-center gap-2">
                      <BookOpen className="w-4 h-4 text-indigo-600 shrink-0" />
                      <span>{block.title}</span>
                    </h3>

                    {block.text && (
                      <div className="text-xs sm:text-sm text-slate-700 whitespace-pre-line leading-relaxed">
                        {block.text}
                      </div>
                    )}

                    {/* Vidéos YouTube intégrées */}
                    {block.videos && block.videos.length > 0 && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                        {block.videos.map((vUrl, vIdx) => (
                          <div key={vIdx} className="space-y-1.5">
                            <div className="text-xs font-bold text-slate-500 flex items-center gap-1.5">
                              <PlayCircle className="w-3.5 h-3.5 text-rose-500" /> Vidéo {vIdx + 1}
                            </div>
                            <div className="aspect-video rounded-xl overflow-hidden border border-slate-200 bg-slate-900">
                              <iframe
                                src={vUrl}
                                title={`Vidéo ${vIdx + 1}`}
                                className="w-full h-full"
                                allowFullScreen
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Liens externes / PDF / Word */}
                    {block.links && block.links.length > 0 && (
                      <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-100">
                        {block.links.map((lk, lIdx) => {
                          const href = typeof lk === 'string' ? lk : lk.url || lk.href;
                          const label = typeof lk === 'string' ? lk : lk.label || lk.text || href;
                          if (!href) return null;
                          return (
                            <a
                              key={lIdx}
                              href={href}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 text-indigo-700 text-xs font-bold transition"
                            >
                              <FileText className="w-3.5 h-3.5 shrink-0" />
                              <span>{label}</span>
                              <ExternalLink className="w-3 h-3 shrink-0" />
                            </a>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </motion.div>
          )}
        </div>
      </div>

      {/* Modale Qui veut gagner des millions ? (avec les 10 questions officielles Moodle) */}
      {isMillionaireOpen && (() => {
        const qvgdmBlock = (activeModule?.blocks || []).find((b) => b.type === 'quiz');
        const tvQuiz = {
          title: 'Qui veut gagner des millions ? — Métier de l’étudiant',
          questions: (qvgdmBlock?.quiz?.questions || []).map((q) => ({
            question: q.question,
            options: q.options || [],
            correctAnswer: (q.correctIndices && q.correctIndices[0]) || 0,
            explanation: q.feedback || `Réponse attendue : ${q.correctAnswer}`,
          })),
        };
        return (
          <TvGameShowArena
            quiz={tvQuiz}
            showType="millionaire"
            themeColor="indigo"
            onClose={() => setIsMillionaireOpen(false)}
            onFinishGame={() => {}}
          />
        );
      })()}
    </div>
  );
}
