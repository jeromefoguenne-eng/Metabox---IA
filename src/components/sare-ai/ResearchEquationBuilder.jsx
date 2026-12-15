import React, { useState } from 'react';
import { KeyRound, Copy, Check, Star, Table2, Sparkles } from 'lucide-react';
import { sounds } from '../../utils/soundEffects';

const EXAMPLE_TOPICS = [
  "l'absentéisme et le télétravail en PME",
  'le rendement du blé biologique face au changement climatique',
  "l'épuisement professionnel chez les soignants",
  'la cybersécurité dans les petites entreprises industrielles',
];

export default function ResearchEquationBuilder({ darkMode, savedPrompts = [], onToggleSavePrompt }) {
  const [topic, setTopic] = useState(EXAMPLE_TOPICS[0]);
  const [recentOnly, setRecentOnly] = useState(true);
  const [europeFocus, setEuropeFocus] = useState(true);
  const [peerReviewed, setPeerReviewed] = useState(true);
  const [copiedKey, setCopiedKey] = useState(null);

  const constraints = [
    recentOnly ? 'publications récentes (2020–2026)' : null,
    europeFocus ? 'contexte Belgique / Europe' : null,
    peerReviewed ? 'articles scientifiques évalués par les pairs' : null,
  ].filter(Boolean);

  const equationPrompt =
    `Agis comme un bibliothécaire universitaire. Mon sujet de recherche / TFE porte sur : « ${topic || '[MON SUJET]'} ».\n` +
    `1) Donne-moi 6 mots-clés précis en français et leurs équivalents exacts en anglais académique.\n` +
    `2) Construis-moi 2 équations de recherche booléennes prêtes à coller dans Google Scholar, Cairn ou Consensus (avec AND, OR et guillemets).\n` +
    (constraints.length ? `3) Privilégie les critères suivants : ${constraints.join(', ')}.\n` : '') +
    `Important : n'invente aucune référence bibliographique, aide-moi uniquement à formuler ma recherche.`;

  const comparePrompt =
    `À partir UNIQUEMENT des articles PDF que je viens d'importer sur « ${topic || '[MON SUJET]'} », réalise un tableau comparatif clair en 4 colonnes :\n` +
    `| Auteur & Année | Méthode / Échantillon | Résultats principaux | Limites mentionnées par les auteurs |\n` +
    `Cite pour chaque cellule le passage exact ou la page correspondante, et signale clairement si une information est absente du PDF.`;

  const handleCopy = (key, text) => {
    navigator.clipboard.writeText(text);
    sounds.playSuccess();
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1800);
  };

  const handleSave = (id, title, text) => {
    if (typeof onToggleSavePrompt === 'function') {
      sounds.playPop();
      onToggleSavePrompt({ id, title, text });
    }
  };

  const cardBg = darkMode ? 'bg-slate-900 border-slate-700 text-slate-100' : 'bg-white border-slate-200 text-slate-800';
  const mutedCls = darkMode ? 'text-slate-400' : 'text-slate-600';

  return (
    <div className="space-y-5">
      {/* La Fabrique d'équation */}
      <div className={`p-5 rounded-2xl border space-y-4 ${cardBg}`}>
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center shrink-0">
            <KeyRound className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-['Outfit'] font-black text-base sm:text-lg">
              La Fabrique d'Équation de Recherche (FR + Anglais)
            </h4>
            <p className={`text-xs sm:text-sm ${mutedCls}`}>
              Saisis ton sujet (ou clique sur un exemple HECh) et coche tes critères pour générer ton prompt de recherche académique prêt à copier.
            </p>
          </div>
        </div>

        {/* Exemples rapides multi-filières */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className={`text-[11px] font-bold mr-1 ${mutedCls}`}>Exemples HECh :</span>
          {EXAMPLE_TOPICS.map((ex, i) => (
            <button
              key={i}
              type="button"
              onClick={() => { sounds.playPop(); setTopic(ex); }}
              className={`px-2.5 py-1 rounded-lg border text-[11px] font-bold cursor-pointer transition ${
                topic === ex
                  ? 'bg-indigo-600 border-indigo-600 text-white'
                  : darkMode ? 'bg-slate-800 border-slate-700 text-slate-300' : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-indigo-300'
              }`}
            >
              {ex}
            </button>
          ))}
        </div>

        {/* Champ sujet + 3 cases critères */}
        <div className="space-y-3">
          <input
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="Tape ici ton sujet de travail ou de TFE..."
            className={`w-full px-4 py-2.5 rounded-xl border text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
              darkMode ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-300 text-slate-900'
            }`}
          />

          <div className="flex flex-wrap items-center gap-2">
            {[
              { label: '📅 Période récente (2020–2026)', val: recentOnly, set: setRecentOnly },
              { label: '🇧🇪 Focus Belgique / Europe', val: europeFocus, set: setEuropeFocus },
              { label: '🎓 Articles scientifiques évalués par les pairs', val: peerReviewed, set: setPeerReviewed },
            ].map((c, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => { sounds.playPop(); c.set((v) => !v); }}
                className={`px-3 py-1.5 rounded-xl border text-xs font-bold cursor-pointer transition ${
                  c.val
                    ? 'bg-emerald-600 border-emerald-600 text-white'
                    : darkMode ? 'bg-slate-800 border-slate-700 text-slate-300' : 'bg-white border-slate-200 text-slate-600'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        {/* Prompt 1 généré */}
        <div className={`p-4 rounded-xl border space-y-2.5 ${darkMode ? 'bg-slate-800/80 border-slate-700' : 'bg-indigo-50/50 border-indigo-200'}`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-extrabold text-indigo-600 dark:text-indigo-400 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" /> Prompt 1 : Mots-clés FR/EN & Équation booléenne (Copilot / Perplexity)
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleCopy('eq', equationPrompt)}
                className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
              >
                {copiedKey === 'eq' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                {copiedKey === 'eq' ? 'Copié !' : 'Copier'}
              </button>
              <button
                type="button"
                onClick={() => handleSave('prompt-5-equation', '🔑 Équation de recherche FR+EN', equationPrompt)}
                className={`px-3 py-1.5 rounded-lg border text-xs font-bold inline-flex items-center gap-1 cursor-pointer ${
                  savedPrompts.some((p) => p.id === 'prompt-5-equation')
                    ? 'bg-amber-500/15 border-amber-400 text-amber-600 dark:text-amber-300'
                    : cardBg
                }`}
              >
                <Star className={`w-3.5 h-3.5 ${savedPrompts.some((p) => p.id === 'prompt-5-equation') ? 'fill-amber-400 text-amber-400' : ''}`} />
                Carnet IA
              </button>
            </div>
          </div>
          <pre className="whitespace-pre-wrap font-sans text-xs sm:text-sm leading-relaxed">{equationPrompt}</pre>
        </div>

        {/* Prompt 2 : Tableau comparatif TFE */}
        <div className={`p-4 rounded-xl border space-y-2.5 ${darkMode ? 'bg-slate-800/80 border-slate-700' : 'bg-emerald-50/50 border-emerald-200'}`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-extrabold text-emerald-700 dark:text-emerald-400 flex items-center gap-1.5">
              <Table2 className="w-3.5 h-3.5" /> Prompt 2 : Tableau comparatif de tes PDF (Spécial NotebookLM)
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleCopy('cmp', comparePrompt)}
                className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
              >
                {copiedKey === 'cmp' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                {copiedKey === 'cmp' ? 'Copié !' : 'Copier'}
              </button>
              <button
                type="button"
                onClick={() => handleSave('prompt-5-compare', '📊 Tableau comparatif PDF (NotebookLM)', comparePrompt)}
                className={`px-3 py-1.5 rounded-lg border text-xs font-bold inline-flex items-center gap-1 cursor-pointer ${
                  savedPrompts.some((p) => p.id === 'prompt-5-compare')
                    ? 'bg-amber-500/15 border-amber-400 text-amber-600 dark:text-amber-300'
                    : cardBg
                }`}
              >
                <Star className={`w-3.5 h-3.5 ${savedPrompts.some((p) => p.id === 'prompt-5-compare') ? 'fill-amber-400 text-amber-400' : ''}`} />
                Carnet IA
              </button>
            </div>
          </div>
          <pre className="whitespace-pre-wrap font-sans text-xs sm:text-sm leading-relaxed">{comparePrompt}</pre>
        </div>
      </div>
    </div>
  );
}
