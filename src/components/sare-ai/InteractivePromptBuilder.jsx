import React, { useState } from 'react';
import { Copy, Check, Star, XCircle, CheckCircle2, Sparkles, Wand2 } from 'lucide-react';
import { sounds } from '../../utils/soundEffects';

export default function InteractivePromptBuilder({
  step4,
  darkMode = false,
  savedPrompts = [],
  onToggleSavePrompt,
}) {
  const [compareMode, setCompareMode] = useState('good'); // 'bad' | 'good'
  const [copiedId, setCopiedId] = useState(null);

  // Valeurs éditables par l'étudiant pour chaque prompt à trous
  const [fieldValues, setFieldValues] = useState(() => {
    const init = {};
    (step4.interactivePrompts || []).forEach((p) => {
      init[p.id] = {};
      (p.fields || []).forEach((f) => {
        init[p.id][f.key] = f.defaultValue || '';
      });
    });
    return init;
  });

  const buildResolvedPrompt = (promptObj) => {
    let text = promptObj.template;
    const vals = fieldValues[promptObj.id] || {};
    (promptObj.fields || []).forEach((f) => {
      const val = (vals[f.key] || f.defaultValue || `[${f.label}]`).trim();
      text = text.replaceAll(`{${f.key}}`, val);
    });
    return text;
  };

  const handleCopy = async (id, text) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    sounds.playPop();
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2200);
  };

  const cardBg = darkMode ? 'bg-slate-800/90 border-slate-700 text-slate-100' : 'bg-white border-slate-200 text-slate-800';
  const subText = darkMode ? 'text-slate-300' : 'text-slate-600';

  return (
    <div className="space-y-6">
      {/* 1. COMPARATEUR AVANT / APRÈS (❌ vs ✅) */}
      <div className={`rounded-2xl border p-5 shadow-xs ${cardBg}`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2">
            <Wand2 className="w-5 h-5 text-indigo-500" />
            <h4 className="font-bold text-base">Comparateur : Prompt faible ❌ vs Prompt efficace ✅</h4>
          </div>
          <div className={`inline-flex p-1 rounded-xl border ${darkMode ? 'bg-slate-900 border-slate-700' : 'bg-slate-100 border-slate-200'}`}>
            <button
              type="button"
              onClick={() => { sounds.playPop(); setCompareMode('bad'); }}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
                compareMode === 'bad'
                  ? 'bg-rose-600 text-white shadow-xs'
                  : darkMode ? 'text-slate-400 hover:text-white' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <XCircle className="w-3.5 h-3.5" /> À éviter
            </button>
            <button
              type="button"
              onClick={() => { sounds.playPop(); setCompareMode('good'); }}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
                compareMode === 'good'
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : darkMode ? 'text-slate-400 hover:text-white' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" /> Prompt structuré
            </button>
          </div>
        </div>

        {compareMode === 'bad' ? (
          <div className={`p-4 rounded-xl border ${darkMode ? 'bg-rose-950/40 border-rose-800/60' : 'bg-rose-50 border-rose-200'}`}>
            <p className={`text-sm font-mono italic ${darkMode ? 'text-rose-200' : 'text-rose-900'}`}>
              « {step4.badPrompt} »
            </p>
            <p className={`mt-2.5 text-xs font-medium ${darkMode ? 'text-rose-300' : 'text-rose-700'}`}>
              ⚠️ Pourquoi ça coince : {step4.badWhy}
            </p>
          </div>
        ) : (
          <div className={`p-4 rounded-xl border ${darkMode ? 'bg-emerald-950/35 border-emerald-800/60' : 'bg-emerald-50 border-emerald-200'}`}>
            <p className={`text-sm leading-relaxed font-medium ${darkMode ? 'text-emerald-100' : 'text-emerald-950'}`}>
              « {step4.goodPrompt} »
            </p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {(step4.goodIngredients || []).map((ing, idx) => (
                <span
                  key={idx}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold ${
                    darkMode ? 'bg-emerald-900/80 text-emerald-200 border border-emerald-700' : 'bg-white text-emerald-700 border border-emerald-200'
                  }`}
                >
                  <Sparkles className="w-3 h-3" /> {ing}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* 2. BOÎTES À PROMPTS INTERACTIVES À TROUS */}
      <div className="space-y-4">
        {(step4.interactivePrompts || []).map((p) => {
          const resolved = buildResolvedPrompt(p);
          const isSaved = savedPrompts.some((sp) => sp.id === p.id);
          return (
            <div key={p.id} className={`rounded-2xl border p-5 shadow-xs ${cardBg}`}>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-500">
                    Atelier Prompt Prêt à l'emploi
                  </span>
                  <h4 className="font-bold text-base">{p.title}</h4>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    sounds.playPop();
                    onToggleSavePrompt({ id: p.id, title: p.title, text: resolved });
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition flex items-center gap-1.5 cursor-pointer ${
                    isSaved
                      ? 'bg-amber-500/15 border-amber-400 text-amber-600 dark:text-amber-300'
                      : darkMode
                      ? 'bg-slate-900 border-slate-700 text-slate-300 hover:border-amber-400'
                      : 'bg-slate-50 border-slate-200 text-slate-600 hover:border-amber-400'
                  }`}
                >
                  <Star className={`w-3.5 h-3.5 ${isSaved ? 'fill-amber-400 text-amber-400' : ''}`} />
                  {isSaved ? 'Dans mon Carnet IA' : 'Sauver dans mon Carnet'}
                </button>
              </div>

              {/* Champs personnalisables par l'étudiant */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-4">
                {(p.fields || []).map((f) => (
                  <label key={f.key} className="block">
                    <span className={`block text-xs font-bold mb-1 ${subText}`}>{f.label}</span>
                    <input
                      type="text"
                      value={fieldValues[p.id]?.[f.key] ?? ''}
                      placeholder={f.placeholder}
                      onChange={(e) =>
                        setFieldValues((prev) => ({
                          ...prev,
                          [p.id]: { ...(prev[p.id] || {}), [f.key]: e.target.value },
                        }))
                      }
                      className={`w-full px-3 py-2 rounded-xl border text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                        darkMode
                          ? 'bg-slate-900 border-slate-700 text-white placeholder-slate-500'
                          : 'bg-indigo-50/40 border-indigo-200 text-slate-800 placeholder-slate-400'
                      }`}
                    />
                  </label>
                ))}
              </div>

              {/* Aperçu en direct du prompt généré */}
              <div className={`p-4 rounded-xl border font-mono text-xs sm:text-sm leading-relaxed ${
                darkMode ? 'bg-slate-950 border-slate-700 text-indigo-100' : 'bg-slate-50 border-slate-200 text-slate-800'
              }`}>
                {resolved}
              </div>

              <div className="mt-3 flex items-center justify-end">
                <button
                  type="button"
                  onClick={() => handleCopy(p.id, resolved)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition flex items-center gap-2 cursor-pointer shadow-xs ${
                    copiedId === p.id
                      ? 'bg-emerald-600 text-white'
                      : 'bg-indigo-600 hover:bg-indigo-700 text-white'
                  }`}
                >
                  {copiedId === p.id ? (
                    <>
                      <Check className="w-4 h-4" /> Prompt copié ! Colle-le dans ton IA
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" /> Copier mon prompt prêt à l'emploi
                    </>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
