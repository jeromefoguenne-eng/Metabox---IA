import React, { useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  ArrowRight,
  ArrowLeft,
  RotateCcw,
  Eye,
  HelpCircle,
} from 'lucide-react';
import { sounds } from '../../utils/soundEffects';

function normalize(str) {
  return (str || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export default function MoodleExerciseRunner({ quiz }) {
  const questions = quiz?.questions || [];
  const [idx, setIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [shortInput, setShortInput] = useState('');
  const [checked, setChecked] = useState(false);

  if (!questions.length) {
    return (
      <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600">
        Aucune question intégrée dans cet exercice.
      </div>
    );
  }

  const q = questions[idx];

  const resetQuestionState = (nextIdx) => {
    setIdx(nextIdx);
    setSelectedOption(null);
    setShortInput('');
    setChecked(false);
  };

  const handleSelectMcq = (optIdx) => {
    if (checked) return;
    setSelectedOption(optIdx);
    setChecked(true);
    const isRight = (q.correctIndices || []).includes(optIdx);
    if (isRight) sounds.playSuccess();
    else sounds.playPop();
  };

  const handleCheckShort = (e) => {
    e.preventDefault();
    if (!shortInput.trim()) return;
    setChecked(true);
    const normIn = normalize(shortInput);
    const accepted = [q.correctAnswer, ...(q.acceptedAnswers || [])].filter(Boolean);
    const isRight = accepted.some((a) => normalize(a) === normIn || (normIn.length >= 3 && normalize(a).includes(normIn)));
    if (isRight) sounds.playSuccess();
    else sounds.playPop();
  };

  const isShortRight = (() => {
    if (!checked || q.type !== 'shortanswer') return false;
    const normIn = normalize(shortInput);
    const accepted = [q.correctAnswer, ...(q.acceptedAnswers || [])].filter(Boolean);
    return accepted.some((a) => normalize(a) === normIn || (normIn.length >= 3 && normalize(a).includes(normIn)));
  })();

  return (
    <div className="rounded-2xl border border-indigo-200/80 bg-white p-4 sm:p-5 space-y-4 shadow-2xs">
      {/* En-tête exercice */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
        <div>
          <h4 className="font-['Outfit'] font-black text-sm sm:text-base text-slate-900">
            {quiz.title}
          </h4>
          {quiz.intro && (
            <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">{quiz.intro}</p>
          )}
        </div>
        <span className="px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-extrabold shrink-0">
          Question {idx + 1} / {questions.length}
        </span>
      </div>

      {/* Corps question */}
      <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 text-sm font-semibold text-slate-800 whitespace-pre-line leading-relaxed">
        {q.question}
      </div>

      {/* TYPE 1 : QCM / WEINER / VRAI-FAUX */}
      {q.type === 'multichoice' && (
        <div className="grid grid-cols-1 gap-2">
          {(q.options || []).map((opt, optIdx) => {
            const isCorrect = (q.correctIndices || []).includes(optIdx);
            const isPicked = selectedOption === optIdx;
            let cls = 'bg-white border-slate-200 hover:border-indigo-400 text-slate-800';
            if (checked) {
              if (isCorrect) cls = 'bg-emerald-50 border-emerald-500 text-emerald-900';
              else if (isPicked) cls = 'bg-rose-50 border-rose-400 text-rose-900';
              else cls = 'bg-white border-slate-200 opacity-55 text-slate-600';
            }
            return (
              <button
                key={optIdx}
                type="button"
                disabled={checked}
                onClick={() => handleSelectMcq(optIdx)}
                className={`p-3 rounded-xl border text-left text-xs sm:text-sm font-medium flex items-center justify-between gap-2 transition cursor-pointer ${cls}`}
              >
                <span>{opt}</span>
                {checked && isCorrect && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />}
                {checked && isPicked && !isCorrect && <XCircle className="w-4 h-4 text-rose-500 shrink-0" />}
              </button>
            );
          })}
        </div>
      )}

      {/* TYPE 2 : RÉPONSE COURTE */}
      {q.type === 'shortanswer' && (
        <form onSubmit={handleCheckShort} className="space-y-3">
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              value={shortInput}
              onChange={(e) => setShortInput(e.target.value)}
              disabled={checked}
              placeholder="Écris ta réponse ici..."
              className="flex-1 px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            {!checked ? (
              <div className="flex gap-2">
                <button
                  type="submit"
                  className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold cursor-pointer"
                >
                  Vérifier
                </button>
                <button
                  type="button"
                  onClick={() => { sounds.playPop(); setChecked(true); }}
                  className="px-3.5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" /> Corrigé
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => { sounds.playPop(); setShortInput(''); setChecked(false); }}
                className="px-3.5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Réessayer
              </button>
            )}
          </div>
        </form>
      )}

      {/* TYPE 3 : ACTIVITÉ D'ASSOCIATION / CLASSIFICATION */}
      {q.type === 'info_activity' && (
        <div className="space-y-3">
          {q.items && q.items.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {q.items.map((it, i) => (
                <span key={i} className="px-2.5 py-1 rounded-lg bg-indigo-50 border border-indigo-200 text-indigo-800 text-xs font-bold">
                  {it}
                </span>
              ))}
            </div>
          )}
          <button
            type="button"
            onClick={() => { sounds.playPop(); setChecked((v) => !v); }}
            className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5" /> {checked ? 'Masquer la synthèse' : 'Afficher la correction & synthèse'}
          </button>
        </div>
      )}

      {/* FEEDBACK & CORRECTION */}
      {checked && (
        <div
          className={`p-4 rounded-xl border text-xs sm:text-sm space-y-2 ${
            (q.type === 'multichoice' && (q.correctIndices || []).includes(selectedOption)) ||
            (q.type === 'shortanswer' && isShortRight) ||
            q.type === 'info_activity'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
              : 'bg-amber-50 border-amber-200 text-amber-900'
          }`}
        >
          {q.correctAnswer && (
            <div className="font-bold">
              ✅ Réponse attendue : <span className="underline">{q.correctAnswer}</span>
            </div>
          )}
          {q.feedback && <p className="leading-relaxed whitespace-pre-line">{q.feedback}</p>}
          {q.videoUrl && (
            <div className="pt-2">
              <div className="aspect-video max-w-xl rounded-xl overflow-hidden border border-slate-200">
                <iframe
                  src={q.videoUrl}
                  title="Vidéo explicative"
                  className="w-full h-full"
                  allowFullScreen
                />
              </div>
            </div>
          )}
        </div>
      )}

      {/* NAVIGATION ENTRE QUESTIONS */}
      {questions.length > 1 && (
        <div className="flex items-center justify-between pt-2 border-t border-slate-100">
          <button
            type="button"
            disabled={idx === 0}
            onClick={() => { sounds.playPop(); resetQuestionState(idx - 1); }}
            className="px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-40 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Précédente
          </button>

          <button
            type="button"
            disabled={idx === questions.length - 1}
            onClick={() => { sounds.playPop(); resetQuestionState(idx + 1); }}
            className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 text-white text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
          >
            Suivante <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}
