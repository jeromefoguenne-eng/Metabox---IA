import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Compass,
  BookOpen,
  FileSearch,
  ExternalLink,
  Star,
  AlertTriangle,
  Zap,
  Filter,
} from 'lucide-react';
import { sounds } from '../../utils/soundEffects';

const FUNNEL_STAGES = [
  {
    id: 'explore',
    stepNum: 1,
    title: 'Filtre 1 · Explorer & traduire ses mots-clés (FR + EN)',
    subtitle: 'Dégrossir un sujet neuf, identifier les concepts clés et les termes scientifiques en anglais.',
    icon: Compass,
    color: 'from-sky-600 to-indigo-600',
    tools: [
      {
        id: 'tool-perplexity',
        name: 'Perplexity',
        pricing: 'Version gratuite',
        strength: 'Explore le web en temps réel et affiche des liens numérotés cliquables derrière chaque phrase.',
        limit: "Un lien web trouvé n'est pas forcément scientifique : vérifie toujours l'éditeur.",
        url: 'https://www.perplexity.ai/',
      },
      {
        id: 'tool-copilot-hech',
        name: 'Microsoft Copilot (HECh 365)',
        pricing: 'Inclus compte @hech.be',
        strength: 'Idéal pour générer des synonymes, des mots-clés FR/EN et des équations de recherche en toute sécurité.',
        limit: 'Ne cite jamais une référence qu’il te donne sans l’avoir ouverte toi-même.',
        url: 'https://m365.cloud.microsoft/chat',
      },
    ],
  },
  {
    id: 'scientific',
    stepNum: 2,
    title: 'Filtre 2 · Trouver de vraies études scientifiques',
    subtitle: 'Interroger des bases académiques évaluées par les pairs (zéro fausse source inventée !).',
    icon: FileSearch,
    color: 'from-amber-500 to-orange-600',
    tools: [
      {
        id: 'tool-consensus',
        name: 'Consensus',
        pricing: 'Version gratuite',
        strength: 'Moteur de recherche IA connecté uniquement à des articles scientifiques évalués par les pairs.',
        limit: 'Majoritairement en anglais : utilise tes mots-clés anglais du Filtre 1 !',
        url: 'https://consensus.app/',
      },
      {
        id: 'tool-elicit',
        name: 'Elicit',
        pricing: 'Version gratuite',
        strength: 'Trouve de vrais articles académiques et résume leur méthode, échantillon et résultats en tableau.',
        limit: 'Vérifie toujours l’article complet (PDF) avant de le citer dans un TFE.',
        url: 'https://elicit.com/',
      },
      {
        id: 'tool-scholar',
        name: 'Google Scholar',
        pricing: '100 % Gratuit',
        strength: 'Référence incontournable pour vérifier l’existence réelle d’un auteur, d’une revue ou d’un DOI.',
        limit: 'Filtre bien par date (ex. « Depuis 2020 ») pour éviter les études obsolètes.',
        url: 'https://scholar.google.com/',
      },
      {
        id: 'tool-cairn',
        name: 'Cairn.info (via bibliothèque HECh)',
        pricing: 'Gratuit / Accès HECh',
        strength: 'La mine d’or francophone pour les revues scientifiques en économie, gestion, social, psycho et pédagogie.',
        limit: 'Pense à passer par ton accès institutionnel HECh pour débloquer les articles complets.',
        url: 'https://www.cairn.info/',
      },
    ],
  },
  {
    id: 'compare',
    stepNum: 3,
    title: 'Filtre 3 · Comparer 3 à 5 PDF sans aucune hallucination',
    subtitle: 'Importer tes articles fiables pour dresser un tableau comparatif fidèle à 100 % à tes sources.',
    icon: BookOpen,
    color: 'from-emerald-600 to-teal-600',
    tools: [
      {
        id: 'tool-notebooklm',
        name: 'NotebookLM (Google)',
        pricing: '100 % Gratuit',
        strength: 'Travaille EXCLUSIVEMENT sur les PDF que tu importes et cite le passage exact de chaque article.',
        limit: 'La qualité dépend de tes PDF : importe uniquement des sources vérifiées au Filtre 2 !',
        url: 'https://notebooklm.google.com/',
      },
    ],
  },
];

export default function ResearchFunnelLab({ darkMode, savedTools = [], onToggleSaveTool }) {
  const [activeStageId, setActiveStageId] = useState('explore');
  const stage = FUNNEL_STAGES.find((s) => s.id === activeStageId) || FUNNEL_STAGES[0];

  const cardBg = darkMode ? 'bg-slate-900 border-slate-700 text-slate-100' : 'bg-white border-slate-200 text-slate-800';
  const mutedCls = darkMode ? 'text-slate-400' : 'text-slate-600';

  return (
    <div className="space-y-5">
      {/* Entonnoir visuel en 3 filtres */}
      <div
        className={`p-5 rounded-2xl border space-y-4 ${
          darkMode
            ? 'bg-gradient-to-br from-amber-950/30 via-slate-900 to-slate-900 border-amber-800/50'
            : 'bg-gradient-to-br from-amber-50/70 via-white to-indigo-50/60 border-amber-200/80'
        }`}
      >
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500 text-white flex items-center justify-center shrink-0 shadow-sm">
            <Filter className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-['Outfit'] font-black text-base sm:text-lg">
              L'Entonnoir de la Recherche Scientifique (3 étapes gratuites)
            </h4>
            <p className={`text-xs sm:text-sm ${mutedCls}`}>
              Clique sur chaque filtre de l'entonnoir pour voir quel outil gratuit sortir au bon moment — sans jamais tomber dans le piège des fausses sources inventées.
            </p>
          </div>
        </div>

        {/* 3 marches visuelles en entonnoir */}
        <div className="space-y-2">
          {FUNNEL_STAGES.map((st, i) => {
            const Icon = st.icon;
            const active = st.id === activeStageId;
            const widthCls = i === 0 ? 'w-full' : i === 1 ? 'w-full sm:w-[92%] mx-auto' : 'w-full sm:w-[84%] mx-auto';
            return (
              <button
                key={st.id}
                type="button"
                onClick={() => { sounds.playPop(); setActiveStageId(st.id); }}
                className={`${widthCls} p-3.5 rounded-2xl border text-left transition cursor-pointer flex items-center justify-between gap-3 ${
                  active
                    ? `bg-gradient-to-r ${st.color} border-transparent text-white shadow-md`
                    : darkMode
                    ? 'bg-slate-800/80 border-slate-700 text-slate-200 hover:border-amber-400'
                    : 'bg-white border-slate-200 text-slate-800 hover:border-amber-300'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${active ? 'bg-white/20 text-white' : 'bg-amber-500/15 text-amber-600'}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs sm:text-sm font-extrabold truncate">{st.title}</div>
                    <div className={`text-[11px] truncate ${active ? 'text-white/85' : mutedCls}`}>
                      {st.subtitle}
                    </div>
                  </div>
                </div>
                <span className={`px-2.5 py-1 rounded-full text-[10px] font-black shrink-0 ${active ? 'bg-white/20 text-white' : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300'}`}>
                  {st.tools.length} outil{st.tools.length > 1 ? 's' : ''}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Cartes des outils du filtre actif */}
      <AnimatePresence mode="wait">
        <motion.div
          key={stage.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          {stage.tools.map((tool) => {
            const isSaved = savedTools.some((t) => t.id === tool.id);
            return (
              <div key={tool.id} className={`p-5 rounded-2xl border flex flex-col justify-between gap-3 shadow-2xs ${cardBg}`}>
                <div className="space-y-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h5 className="font-['Outfit'] font-black text-base">{tool.name}</h5>
                      <span className="inline-block mt-1 px-2 py-0.5 rounded-md bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-[10px] font-extrabold">
                        {tool.pricing}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onToggleSaveTool(tool)}
                      className={`p-2 rounded-xl border cursor-pointer transition ${
                        isSaved
                          ? 'bg-amber-500/15 border-amber-400 text-amber-500'
                          : darkMode ? 'bg-slate-800 border-slate-700 text-slate-400' : 'bg-slate-50 border-slate-200 text-slate-400'
                      }`}
                      title={isSaved ? 'Retirer de Mon Carnet IA' : 'Garder dans Mon Carnet IA'}
                    >
                      <Star className={`w-4 h-4 ${isSaved ? 'fill-amber-400' : ''}`} />
                    </button>
                  </div>

                  <p className="text-xs sm:text-sm leading-relaxed">
                    <strong className="text-indigo-600 dark:text-indigo-400 inline-flex items-center gap-1 mr-1">
                      <Zap className="w-3.5 h-3.5" /> Point fort :
                    </strong>
                    {tool.strength}
                  </p>
                  <p className="text-xs text-amber-700 dark:text-amber-300 flex items-start gap-1.5">
                    <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                    <span><strong>Vigilance :</strong> {tool.limit}</span>
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <span className={`text-[11px] ${mutedCls}`}>{isSaved ? '⭐ Dans Mon Carnet IA' : 'Clique sur ⭐ pour mémoriser'}</span>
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
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
