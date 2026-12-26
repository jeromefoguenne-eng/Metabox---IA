import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Copy, Check, Star, ScanSearch } from 'lucide-react';
import { sounds } from '../../utils/soundEffects';

const METHOD_PROMPTS = {
  cove: {
    id: 'method-cove',
    title: 'Chain of Verification (CoVe) — Maximum de fiabilité',
    text: "Sur le sujet [mon sujet de TFE], procède en 4 étapes (Chain of Verification) :\n1) Donne une première réponse structurée.\n2) Liste 4 questions critiques pour vérifier les chiffres, dates ou affirmations.\n3) Réponds à chaque question en signalant ce qui est incertain ou à vérifier dans mes sources.\n4) Rédige la version finale corrigée et fiable.",
  },
  rct: {
    id: 'method-rct',
    title: 'Méthode R.C.T. (Rôle · Contexte · Tâche)',
    text: "Rôle : Agis comme un promoteur de TFE en Haute École.\nContexte : Je suis en Bachelier et mon TFE porte sur [mon sujet].\nTâche : Propose-moi 3 pistes précises sous forme de liste, sans rédiger le travail à ma place.",
  },
  got: {
    id: 'method-got',
    title: 'Graph of Thoughts (GoT) — Moins d’uniformité',
    text: "Sur ma problématique [mon sujet], utilise une approche en graphe de pensées : 1) Explore 3 angles distincts (économique, humain/social, écologique ou technique) ; 2) Indique 1 force et 1 limite par angle ; 3) Fusionne le meilleur en une synthèse originale et nuancée.",
  },
  cursor: {
    id: 'method-cursor',
    title: 'Méthode du Curseur (1→10) & Zéro-Shot',
    text: "Explique-moi le concept de [mon concept] au niveau 3/10 (très simple avec une analogie du quotidien), puis réexplique-le au niveau 8/10 (vocabulaire précis attendu par un jury de Bachelier).",
  },
};

export default function SingleMethodVisualizer({ methodId, darkMode, savedPrompts = [], onToggleSavePrompt }) {
  const [rctBricks, setRctBricks] = useState({ r: true, c: false, t: false });
  const [cursorLevel, setCursorLevel] = useState(3);
  const [gotExpanded, setGotExpanded] = useState(true);
  const [coveStep, setCoveStep] = useState(1);
  const [copied, setCopied] = useState(false);

  const promptObj = METHOD_PROMPTS[methodId] || METHOD_PROMPTS.rct;
  const rctCount = [rctBricks.r, rctBricks.c, rctBricks.t].filter(Boolean).length;

  const cardBg = darkMode ? 'bg-slate-800/80 border-slate-700 text-slate-100' : 'bg-slate-50 border-slate-200 text-slate-800';
  const mutedCls = darkMode ? 'text-slate-400' : 'text-slate-600';

  const handleCopy = () => {
    navigator.clipboard.writeText(promptObj.text);
    sounds.playSuccess();
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="space-y-4">
      {/* Animation dédiée à la seule méthode choisie */}
      {methodId === 'cove' && (
        <div className="space-y-3">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {[
              { n: 1, label: '1. Brouillon IA' },
              { n: 2, label: '2. Questions pièges' },
              { n: 3, label: '3. Scanner d’erreurs' },
              { n: 4, label: '4. Version fiable ✅' },
            ].map((st) => (
              <button
                key={st.n}
                type="button"
                onClick={() => { sounds.playPop(); setCoveStep(st.n); }}
                className={`p-2.5 rounded-xl border text-xs font-bold cursor-pointer transition ${
                  coveStep === st.n ? 'bg-emerald-600 border-emerald-600 text-white' : cardBg
                }`}
              >
                {st.label}
              </button>
            ))}
          </div>
          <div className={`p-4 rounded-2xl border text-xs sm:text-sm ${
            coveStep === 4 ? (darkMode ? 'bg-emerald-950/35 border-emerald-700' : 'bg-emerald-50 border-emerald-200') : cardBg
          }`}>
            {coveStep === 1 && <p><strong>1er brouillon IA :</strong> « En Belgique, <span className="underline decoration-rose-500 decoration-wavy">78 % des PME</span> ont adopté cette mesure en <span className="underline decoration-rose-500 decoration-wavy">2021</span>. » *(Fluide… mais suspect !)*</p>}
            {coveStep === 2 && <p><strong>Questions de vérification :</strong> « D’où vient exactement ce chiffre de 78 % ? Cette loi existait-elle vraiment en 2021 ? »</p>}
            {coveStep === 3 && (
              <p className="text-rose-600 dark:text-rose-300 font-semibold flex items-start gap-2">
                <ScanSearch className="w-4 h-4 shrink-0 mt-0.5" />
                <span>L’IA admet que le chiffre « 78 % » n’était pas sourcé et signale qu’il faut vérifier sur Statbel / le Moniteur belge !</span>
              </p>
            )}
            {coveStep === 4 && <p className="text-emerald-700 dark:text-emerald-300 font-semibold">✅ Version finale fiable : l’IA retire le chiffre inventé et t’indique quelle source officielle consulter.</p>}
          </div>
        </div>
      )}

      {methodId === 'rct' && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          <div className="md:col-span-7 space-y-2">
            {[
              { key: 'r', letter: 'R', title: 'Rôle', text: 'Agis comme un promoteur de TFE exigeant.' },
              { key: 'c', letter: 'C', title: 'Contexte', text: 'Je suis en Bachelier (HECh), sujet précis : [mon thème].' },
              { key: 't', letter: 'T', title: 'Tâche', text: 'Propose 3 questions de recherche sans rédiger le texte.' },
            ].map((b) => {
              const on = rctBricks[b.key];
              return (
                <button
                  key={b.key}
                  type="button"
                  onClick={() => { sounds.playPop(); setRctBricks((p) => ({ ...p, [b.key]: !p[b.key] })); }}
                  className={`w-full p-3 rounded-xl border text-left flex items-center gap-3 cursor-pointer transition ${
                    on ? 'bg-indigo-600/10 border-indigo-500' : cardBg
                  }`}
                >
                  <span className={`w-7 h-7 rounded-lg font-black text-xs flex items-center justify-center shrink-0 ${on ? 'bg-indigo-600 text-white' : 'bg-slate-200 dark:bg-slate-700'}`}>
                    {b.letter}
                  </span>
                  <div className="text-xs">
                    <div className="font-extrabold">{b.title}</div>
                    <div className={mutedCls}>{b.text}</div>
                  </div>
                </button>
              );
            })}
          </div>
          <div className={`md:col-span-5 p-4 rounded-2xl border text-center space-y-2 ${cardBg}`}>
            <motion.div animate={{ scale: rctCount === 3 ? [1, 1.1, 1] : 1 }} className="text-4xl">
              {rctCount === 3 ? '🎯' : rctCount === 2 ? '🏹' : '💨'}
            </motion.div>
            <div className="text-xs font-extrabold">
              {rctCount === 3 ? 'En plein mille (3/3 briques actives) !' : 'Active les 3 briques R · C · T'}
            </div>
          </div>
        </div>
      )}

      {methodId === 'got' && (
        <div className="space-y-3">
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={() => { sounds.playPop(); setGotExpanded(false); }} className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${!gotExpanded ? 'bg-slate-700 text-white border-slate-700' : cardBg}`}>
              Prompt classique (1 seul tunnel uniforme)
            </button>
            <button type="button" onClick={() => { sounds.playPop(); setGotExpanded(true); }} className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${gotExpanded ? 'bg-purple-600 text-white border-purple-600' : cardBg}`}>
              🌈 Graph of Thoughts (3 angles → 1 synthèse)
            </button>
          </div>
          {!gotExpanded ? (
            <div className={`p-4 rounded-xl border text-xs ${cardBg}`}>Réponse unique standardisée et souvent trop « scolaire »…</div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
              <div className="p-3 rounded-xl border bg-sky-500/10 border-sky-400/40"><strong>🌿 Angle Économique :</strong> budget & coûts.</div>
              <div className="p-3 rounded-xl border bg-rose-500/10 border-rose-400/40"><strong>🤝 Angle Humain :</strong> adhésion & équipes.</div>
              <div className="p-3 rounded-xl border bg-emerald-500/10 border-emerald-400/40"><strong>🌍 Angle Technique/Écolo :</strong> normes & terrain.</div>
            </div>
          )}
        </div>
      )}

      {methodId === 'cursor' && (
        <div className="space-y-3">
          <div className="flex items-center justify-between text-xs font-extrabold">
            <span>1/10 · Très simple</span>
            <span className="px-2.5 py-1 rounded-full bg-indigo-600 text-white">Curseur : {cursorLevel} / 10</span>
            <span>10/10 · Jury TFE</span>
          </div>
          <input
            type="range"
            min={1}
            max={10}
            value={cursorLevel}
            onChange={(e) => setCursorLevel(Number(e.target.value))}
            className="w-full accent-indigo-600 cursor-pointer"
          />
          <div className={`p-3.5 rounded-xl border text-xs sm:text-sm ${cardBg}`}>
            {cursorLevel <= 3
              ? '« Imagine une entreprise comme le budget d’une coloc : ce que vous possédez (Actif) vs ce que vous devez (Passif). »'
              : cursorLevel <= 7
              ? '« Le bilan comptable photographie le patrimoine : l’Actif liste les emplois, le Passif détaille les ressources. »'
              : '« L’analyse structurelle du bilan mesure l’équilibre financier via le fonds de roulement net (FRN) et le BFR. »'}
          </div>
          <p className={`text-[11px] ${mutedCls}`}>
            ⚡ Rappel : pour une question ultra-simple (ex. traduire un mot), une phrase directe (Zéro-Shot) suffit sans curseur !
          </p>
        </div>
      )}

      {/* Modèle prêt à copier */}
      <div className={`p-4 rounded-xl border space-y-2 ${cardBg}`}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-extrabold text-indigo-600 dark:text-indigo-400">{promptObj.title}</span>
          <div className="flex items-center gap-2">
            <button type="button" onClick={handleCopy} className="px-3 py-1 rounded-lg bg-indigo-600 text-white text-xs font-bold inline-flex items-center gap-1 cursor-pointer">
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? 'Copié !' : 'Copier'}
            </button>
            <button
              type="button"
              onClick={() => onToggleSavePrompt?.({ id: promptObj.id, title: promptObj.title, text: promptObj.text })}
              className={`px-3 py-1 rounded-lg border text-xs font-bold inline-flex items-center gap-1 cursor-pointer ${
                savedPrompts.some((p) => p.id === promptObj.id) ? 'bg-amber-500/15 border-amber-400 text-amber-600' : cardBg
              }`}
            >
              <Star className={`w-3.5 h-3.5 ${savedPrompts.some((p) => p.id === promptObj.id) ? 'fill-amber-400 text-amber-400' : ''}`} />
              Carnet IA
            </button>
          </div>
        </div>
        <pre className="whitespace-pre-wrap font-sans text-xs sm:text-sm leading-relaxed">{promptObj.text}</pre>
      </div>
    </div>
  );
}
