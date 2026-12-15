import React, { useState, useMemo } from 'react';
import { CheckCircle2, XCircle, Eye, RotateCcw, Sparkles, ExternalLink } from 'lucide-react';
import { sounds } from '../../utils/soundEffects';

function norm(s) {
  return (s || '')
    .trim()
    .toLowerCase()
    .replace(/[’‘`]/g, "'")
    .replace(/\s+/g, ' ');
}

export default function MoodleH5pClozeRunner({ exercise, moodleUrl }) {
  const [values, setValues] = useState({});
  const [checked, setChecked] = useState(false);
  const [showSolution, setShowSolution] = useState(false);

  const parsedLines = useMemo(() => {
    let blankCounter = 0;
    return (exercise?.lines || []).map((line) => {
      const parts = [];
      const regex = /\{\{([^}]+)\}\}/g;
      let lastIdx = 0;
      let match;
      while ((match = regex.exec(line)) !== null) {
        if (match.index > lastIdx) {
          parts.push({ type: 'text', text: line.slice(lastIdx, match.index) });
        }
        const answers = match[1].split('|').map((a) => a.trim()).filter(Boolean);
        parts.push({
          type: 'blank',
          id: `b-${blankCounter++}`,
          answers,
          primary: answers[0] || '',
        });
        lastIdx = match.index + match[0].length;
      }
      if (lastIdx < line.length) {
        parts.push({ type: 'text', text: line.slice(lastIdx) });
      }
      return parts;
    });
  }, [exercise]);

  if (!exercise) return null;

  const handleCheck = () => {
    setChecked(true);
    sounds.playPop();
  };

  const handleReset = () => {
    setValues({});
    setChecked(false);
    setShowSolution(false);
    sounds.playPop();
  };

  const handleToggleSolution = () => {
    setShowSolution((v) => !v);
    sounds.playPop();
  };

  return (
    <div className="bg-white rounded-2xl border border-indigo-200/80 p-5 space-y-4 shadow-2xs">
      {/* En-tête */}
      <div className="flex flex-wrap items-start justify-between gap-2 pb-3 border-b border-slate-100">
        <div>
          <h3 className="font-['Outfit'] font-black text-base text-slate-900 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-indigo-600 shrink-0" />
            <span>{exercise.title}</span>
          </h3>
          {exercise.instruction && (
            <p className="text-xs text-slate-500 mt-1">{exercise.instruction}</p>
          )}
        </div>
        {moodleUrl && (
          <a
            href={moodleUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-50 hover:bg-slate-100 border border-slate-200 text-[11px] font-bold text-slate-600 shrink-0"
          >
            Version Moodle <ExternalLink className="w-3 h-3" />
          </a>
        )}
      </div>

      {/* Phrases avec champs à trous intégrés */}
      <div className="space-y-3 text-xs sm:text-sm text-slate-800 leading-loose">
        {parsedLines.map((parts, lineIdx) => (
          <p key={lineIdx} className="p-3 rounded-xl bg-slate-50/80 border border-slate-200/70">
            {parts.map((part, pIdx) => {
              if (part.type === 'text') {
                return <span key={pIdx}>{part.text}</span>;
              }
              const val = values[part.id] || '';
              const isCorrect = part.answers.some((a) => norm(a) === norm(val));
              const inputWidth = Math.max(70, Math.min(180, part.primary.length * 10 + 26));

              let borderCls = 'border-indigo-300 bg-white focus:ring-indigo-500';
              if (checked) {
                borderCls = isCorrect
                  ? 'border-emerald-500 bg-emerald-50 text-emerald-900 font-bold'
                  : 'border-rose-400 bg-rose-50 text-rose-900';
              }

              return (
                <span key={part.id} className="inline-flex items-center gap-1 mx-1 align-baseline">
                  <input
                    type="text"
                    value={showSolution ? part.primary : val}
                    readOnly={showSolution}
                    onChange={(e) => {
                      setValues((prev) => ({ ...prev, [part.id]: e.target.value }));
                      if (checked) setChecked(false);
                    }}
                    style={{ width: `${inputWidth}px` }}
                    placeholder="..."
                    className={`px-2 py-0.5 rounded-lg border text-xs sm:text-sm text-center focus:outline-none focus:ring-2 transition ${borderCls}`}
                  />
                  {checked && !showSolution && (
                    isCorrect ? (
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 inline shrink-0" />
                    ) : (
                      <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md bg-emerald-100 text-emerald-800 text-[11px] font-bold">
                        <XCircle className="w-3 h-3 text-rose-500" />
                        {part.primary}
                      </span>
                    )
                  )}
                </span>
              );
            })}
          </p>
        ))}
      </div>

      {/* Boutons d'action libres (sans score) */}
      <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100">
        <button
          type="button"
          onClick={handleCheck}
          className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold cursor-pointer transition"
        >
          Vérifier mes réponses
        </button>

        <button
          type="button"
          onClick={handleToggleSolution}
          className="px-3.5 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-800 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition"
        >
          <Eye className="w-3.5 h-3.5" />
          {showSolution ? 'Masquer le corrigé' : 'Afficher tout le corrigé'}
        </button>

        <button
          type="button"
          onClick={handleReset}
          className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition"
        >
          <RotateCcw className="w-3.5 h-3.5" /> Recommencer
        </button>
      </div>
    </div>
  );
}
