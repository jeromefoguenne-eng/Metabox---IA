import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FileText,
  Image as ImageIcon,
  Calculator,
  BookOpen,
  Search,
  ShieldCheck,
  ShieldAlert,
  Sparkles,
  ExternalLink,
  Star,
  Lock,
  Zap,
  AlertTriangle,
  LayoutGrid,
} from 'lucide-react';
import { sounds } from '../../utils/soundEffects';

const NEED_OPTIONS = [
  {
    id: 'text-office',
    label: 'Texte, Oral & Suite Office',
    hint: 'Expliquer, structurer, Word/PPT, s\'entraîner à l\'oral',
    icon: FileText,
    color: 'indigo',
  },
  {
    id: 'multimodal',
    label: 'Photo, Schéma & Image',
    hint: 'Lire un tableau/graphique, résumer une vidéo, créer un visuel',
    icon: ImageIcon,
    color: 'sky',
  },
  {
    id: 'math-code',
    label: 'Maths, Sciences & Code',
    hint: 'Formules, statistiques, Excel, Python, graphiques interactifs',
    icon: Calculator,
    color: 'purple',
  },
  {
    id: 'my-pdf',
    label: 'Mes propres syllabus PDF',
    hint: 'Réviser uniquement sur mes cours sans invention hors sujet',
    icon: BookOpen,
    color: 'emerald',
  },
  {
    id: 'sources',
    label: 'Chercher des infos sourcées',
    hint: 'Trouver des chiffres récents avec liens vérifiables',
    icon: Search,
    color: 'amber',
  },
];

export const FREE_LLM_CATALOG = [
  {
    id: 'tool-copilot-hech',
    name: 'Microsoft Copilot (HECh 365)',
    badge: 'Inclus · Compte HECh',
    origin: 'Institutionnel HECh',
    rgpdSafe: true,
    needs: ['text-office', 'my-pdf', 'sources'],
    superpower:
      "Inclus gratuitement avec ton compte étudiant HECh (@hech.be) : protège tes données dans l'environnement école (zéro réutilisation pour l'entraînement) et fonctionne avec Word, Excel et PowerPoint.",
    kryptonite:
      "Pense bien à te connecter avec ton adresse HECh (icône bouclier vert) et non un compte privé, sinon la protection institutionnelle n'est pas active.",
    example: "Relire un rapport de stage en entreprise ou structurer une présentation PowerPoint en toute sécurité.",
    url: 'https://m365.cloud.microsoft/chat',
  },
  {
    id: 'tool-euria',
    name: 'Euria (Infomaniak)',
    badge: '100 % Gratuit · Suisse',
    origin: 'Suisse · RGPD & Écolo',
    rgpdSafe: true,
    needs: ['text-office', 'math-code'],
    superpower:
      "Hébergé en Suisse, alimenté par 100 % d'énergies renouvelables, respect strict du RGPD et aucune utilisation de tes textes pour entraîner l'IA.",
    kryptonite:
      "Moins d'options multimodales avancées (génération d'images ou audio en direct) que les géants américains.",
    example: "Travailler sur un cas concret sensible (stage en entreprise, clinique, école ou institution) en protégeant la vie privée.",
    url: 'https://www.infomaniak.com/fr/euria',
  },
  {
    id: 'tool-gemini',
    name: 'Gemini (Google)',
    badge: 'Version gratuite',
    origin: 'USA · Multimodal',
    rgpdSafe: false,
    needs: ['multimodal', 'text-office', 'math-code'],
    superpower:
      "Champion du multimodal gratuit : lit tes photos de notes manuscrites ou de schémas au tableau, résume des vidéos YouTube éducatives et génère des images.",
    kryptonite:
      "En compte personnel gratuit, évite d'y déposer des documents contenant des noms réels ou des données confidentielles de stage.",
    example: "Photographier un schéma complexe d'agronomie, de biologie ou d'économie au tableau pour te le faire expliquer étape par étape.",
    url: 'https://gemini.google.com/',
  },
  {
    id: 'tool-notebooklm',
    name: 'NotebookLM (Google)',
    badge: '100 % Gratuit',
    origin: 'USA · Spécial Cours PDF',
    rgpdSafe: false,
    needs: ['my-pdf', 'multimodal'],
    superpower:
      "Répond UNIQUEMENT à partir de TES propres syllabus, PDF et slides importés (quasi zéro invention hors cours) et génère même un podcast audio de révision.",
    kryptonite:
      "Ne cherche pas de nouvelles infos sur Internet : il travaille strictement sur les fichiers que tu lui fournis.",
    example: "Importer un syllabus de 90 pages de droit, de comptabilité ou d'agronomie pour créer des fiches et des questions de révision fidèles au cours.",
    url: 'https://notebooklm.google.com/',
  },
  {
    id: 'tool-claude',
    name: 'Claude (Anthropic)',
    badge: 'Version gratuite (quota)',
    origin: 'USA · Code, Graphiques & Style',
    rgpdSafe: false,
    needs: ['math-code', 'text-office'],
    superpower:
      "Très fort en codage, création de graphiques/schémas visuels interactifs, structuration de longs dossiers et rédaction dans un français naturel et nuancé.",
    kryptonite:
      "Quota quotidien de messages en version gratuite : regroupe tes questions de façon claire plutôt que d'envoyer 15 petits messages.",
    example: "Générer un schéma de synthèse visuel, corriger un script ou améliorer la fluidité d'une analyse économique.",
    url: 'https://claude.ai/',
  },
  {
    id: 'tool-chatgpt',
    name: 'ChatGPT (OpenAI)',
    badge: 'Version gratuite',
    origin: 'USA · Polyvalent & Oral',
    rgpdSafe: false,
    needs: ['text-office', 'multimodal'],
    superpower:
      "Le couteau suisse quotidien : explications accessibles, brainstorming rapide et mode vocal sur smartphone très pratique pour t'entraîner à une défense orale.",
    kryptonite:
      "Peut répondre avec beaucoup d'assurance même lorsqu'il se trompe : vérifie toujours les faits, dates et chiffres précis.",
    example: "Simuler un jury d'examen oral sur ton travail de fin d'études ou reformuler un concept difficile avec des exemples concrets.",
    url: 'https://chatgpt.com/',
  },
  {
    id: 'tool-deepseek-kimi-qwen',
    name: 'DeepSeek / Kimi / Qwen',
    badge: 'Gratuits très généreux',
    origin: 'Chine · Hors UE',
    rgpdSafe: false,
    horsUeWarning: true,
    needs: ['math-code'],
    superpower:
      "Modèles gratuits ultra-puissants pour le raisonnement mathématique, les sciences, le code (DeepSeek, Qwen) et l'analyse de très longs documents techniques (Kimi).",
    kryptonite:
      "Serveurs hors Union européenne : à utiliser UNIQUEMENT pour des exercices généraux (maths, code, théorie) — JAMAIS de données personnelles ni de documents de stage !",
    example: "Décomposer pas à pas une démonstration mathématique, un calcul statistique ou un exercice de programmation.",
    url: 'https://chat.deepseek.com/',
  },
  {
    id: 'tool-perplexity',
    name: 'Perplexity',
    badge: 'Version gratuite',
    origin: 'USA · Recherche sourcée',
    rgpdSafe: false,
    needs: ['sources'],
    superpower:
      "Explore le web en temps réel et affiche des numéros de sources cliquables derrière chaque phrase pour vérifier instantanément d'où vient l'information.",
    kryptonite:
      "Une source web trouvée n'est pas automatiquement scientifique : vérifie toujours la fiabilité du site (revue, institution, date).",
    example: "Trouver des chiffres récents sur le marché belge, la transition agricole ou une législation avec les liens officiels.",
    url: 'https://www.perplexity.ai/',
  },
];

export default function AiVendingMachine({ darkMode, savedTools, onToggleSaveTool }) {
  const [selectedNeed, setSelectedNeed] = useState('text-office');
  const [rgpdOnly, setRgpdOnly] = useState(false);
  const [showAll, setShowAll] = useState(false);

  const matchingTools = showAll
    ? FREE_LLM_CATALOG
    : FREE_LLM_CATALOG.filter((tool) => {
        if (rgpdOnly) {
          return tool.rgpdSafe;
        }
        return tool.needs.includes(selectedNeed);
      });

  const blockedTools = rgpdOnly
    ? FREE_LLM_CATALOG.filter((tool) => !tool.rgpdSafe && tool.needs.includes(selectedNeed))
    : [];

  const cardSurface = darkMode
    ? 'bg-slate-900/90 border-slate-700 text-slate-100'
    : 'bg-white border-slate-200 text-slate-800';
  const mutedCls = darkMode ? 'text-slate-400' : 'text-slate-600';

  return (
    <div className="space-y-5">
      {/* EN-TÊTE DISTRIBUTEUR AUTOMATIQUE */}
      <div
        className={`rounded-2xl border p-4 sm:p-5 ${
          darkMode
            ? 'bg-gradient-to-br from-indigo-950/60 via-slate-900 to-slate-900 border-indigo-800/60'
            : 'bg-gradient-to-br from-indigo-50/80 via-white to-sky-50/70 border-indigo-200/80'
        }`}
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center shrink-0 shadow-sm">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-['Outfit'] font-black text-base sm:text-lg">
                Le Distributeur d'IA gratuites (HECh)
              </h4>
              <p className={`text-xs sm:text-sm ${mutedCls}`}>
                Clique sur ton besoin du moment pour obtenir en 2 secondes le meilleur LLM <strong>gratuit ou inclus avec ton compte HECh</strong>.
              </p>
            </div>
          </div>

          {/* INTERRUPTEUR MAGIQUE RGPD / DONNÉES SENSIBLES */}
          <button
            type="button"
            onClick={() => {
              sounds.playPop();
              setRgpdOnly((v) => !v);
              setShowAll(false);
            }}
            className={`px-4 py-2.5 rounded-xl border text-xs font-extrabold flex items-center gap-2.5 cursor-pointer transition shrink-0 ${
              rgpdOnly
                ? 'bg-emerald-600 border-emerald-600 text-white shadow-md shadow-emerald-600/20'
                : darkMode
                ? 'bg-slate-800 border-slate-700 text-slate-200 hover:border-emerald-500'
                : 'bg-white border-slate-300 text-slate-700 hover:border-emerald-400'
            }`}
          >
            <ShieldCheck className="w-4 h-4 shrink-0" />
            <div className="text-left">
              <div>Données sensibles / Stage (RGPD)</div>
              <div className={`text-[10px] font-medium ${rgpdOnly ? 'text-emerald-100' : 'text-slate-400'}`}>
                {rgpdOnly ? 'Activé : Copilot HECh & Euria uniquement' : 'Cliquer si ton texte contient des données privées'}
              </div>
            </div>
          </button>
        </div>

        {/* 5 BOUTONS DE BESOIN */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
          {NEED_OPTIONS.map((opt) => {
            const Icon = opt.icon;
            const active = !showAll && selectedNeed === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  sounds.playPop();
                  setSelectedNeed(opt.id);
                  setShowAll(false);
                }}
                className={`p-3 rounded-xl border text-left transition cursor-pointer flex flex-col gap-1 ${
                  active
                    ? 'bg-indigo-600 border-indigo-600 text-white shadow-sm'
                    : darkMode
                    ? 'bg-slate-800/80 border-slate-700 text-slate-200 hover:border-indigo-400'
                    : 'bg-white border-slate-200 text-slate-700 hover:border-indigo-300'
                }`}
              >
                <div className="flex items-center gap-2">
                  <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-white' : 'text-indigo-500'}`} />
                  <span className="text-xs font-extrabold leading-tight">{opt.label}</span>
                </div>
                <span className={`text-[11px] leading-snug ${active ? 'text-indigo-100' : mutedCls}`}>
                  {opt.hint}
                </span>
              </button>
            );
          })}
        </div>

        {/* BARRE DE STATUT + BOUTON TOUT VOIR */}
        <div className="mt-4 pt-3 border-t border-indigo-200/50 dark:border-slate-700/70 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="font-bold flex items-center gap-2">
            {rgpdOnly ? (
              <span className="text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4" />
                Mode RGPD activé : voici tes {matchingTools.length} plateformes sécurisées (HECh & Suisse)
              </span>
            ) : showAll ? (
              <span className="text-indigo-600 dark:text-indigo-400">
                Vue complète : les {FREE_LLM_CATALOG.length} LLM gratuits & inclus à la HECh
              </span>
            ) : (
              <span className="text-indigo-600 dark:text-indigo-400">
                Sélection du distributeur : {matchingTools.length} outil{matchingTools.length > 1 ? 's' : ''} gratuit{matchingTools.length > 1 ? 's' : ''} recommandé{matchingTools.length > 1 ? 's' : ''}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => {
              sounds.playPop();
              setShowAll((v) => !v);
              if (!showAll) setRgpdOnly(false);
            }}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-bold cursor-pointer transition ${
              showAll
                ? 'bg-slate-800 text-white border-slate-800 dark:bg-white dark:text-slate-900'
                : darkMode
                ? 'bg-slate-800 border-slate-700 text-slate-300 hover:border-indigo-400'
                : 'bg-white border-slate-200 text-slate-700 hover:border-indigo-300'
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            {showAll ? 'Revenir au distributeur' : `Voir les ${FREE_LLM_CATALOG.length} outils`}
          </button>
        </div>
      </div>

      {/* CARTES DISTRIBUÉES (SUPER-POUVOIR & KRYPTONITE) */}
      <AnimatePresence mode="popLayout">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {matchingTools.map((tool) => {
            const isSaved = savedTools.some((t) => t.id === tool.id);
            return (
              <motion.div
                key={tool.id}
                layout
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.2 }}
                className={`p-5 rounded-2xl border flex flex-col justify-between gap-3.5 shadow-2xs ${cardSurface} ${
                  tool.rgpdSafe ? 'ring-1 ring-emerald-500/35' : ''
                }`}
              >
                <div className="space-y-3">
                  {/* Titre & Badges */}
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h5 className="font-['Outfit'] font-black text-base flex items-center gap-1.5">
                        {tool.name}
                      </h5>
                      <div className="flex flex-wrap items-center gap-1.5 mt-1.5">
                        <span className="px-2 py-0.5 rounded-md bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-[10px] font-extrabold">
                          {tool.badge}
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${
                            tool.rgpdSafe
                              ? 'bg-teal-500/15 text-teal-700 dark:text-teal-300'
                              : tool.horsUeWarning
                              ? 'bg-rose-500/15 text-rose-700 dark:text-rose-300'
                              : 'bg-slate-500/10 text-slate-600 dark:text-slate-300'
                          }`}
                        >
                          {tool.rgpdSafe ? '🛡️ ' : tool.horsUeWarning ? '⚠️ ' : ''}
                          {tool.origin}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        onToggleSaveTool({
                          id: tool.id,
                          name: tool.name,
                          pricing: tool.badge,
                          strength: tool.superpower,
                          url: tool.url,
                        })
                      }
                      className={`p-2 rounded-xl border transition cursor-pointer shrink-0 ${
                        isSaved
                          ? 'bg-amber-500/15 border-amber-400 text-amber-500'
                          : darkMode
                          ? 'bg-slate-800 border-slate-700 text-slate-400 hover:text-amber-400'
                          : 'bg-slate-50 border-slate-200 text-slate-400 hover:text-amber-500'
                      }`}
                      title={isSaved ? 'Retirer de Mon Carnet IA' : 'Garder dans Mon Carnet IA'}
                    >
                      <Star className={`w-4 h-4 ${isSaved ? 'fill-amber-400' : ''}`} />
                    </button>
                  </div>

                  {/* Super-Pouvoir */}
                  <div className="text-xs sm:text-sm leading-relaxed">
                    <span className="inline-flex items-center gap-1 font-extrabold text-indigo-600 dark:text-indigo-400 mr-1">
                      <Zap className="w-3.5 h-3.5" /> Super-pouvoir :
                    </span>
                    {tool.superpower}
                  </div>

                  {/* Exemple concret transversal */}
                  <div
                    className={`p-2.5 rounded-xl text-xs leading-relaxed ${
                      darkMode ? 'bg-slate-800/80 text-slate-300' : 'bg-slate-50 text-slate-700'
                    }`}
                  >
                    <strong>Exemple HECh :</strong> {tool.example}
                  </div>

                  {/* Kryptonite / Vigilance */}
                  <div
                    className={`text-xs leading-relaxed flex items-start gap-1.5 ${
                      tool.horsUeWarning
                        ? 'text-rose-600 dark:text-rose-300 font-semibold'
                        : 'text-amber-700 dark:text-amber-300'
                    }`}
                  >
                    <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                    <span>
                      <strong>Point de vigilance :</strong> {tool.kryptonite}
                    </span>
                  </div>
                </div>

                {/* Pied de carte */}
                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
                  <span className={`text-[11px] font-medium ${mutedCls}`}>
                    {isSaved ? '⭐ Dans Mon Carnet IA' : 'Clique sur ⭐ pour mémoriser'}
                  </span>
                  <a
                    href={tool.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition"
                  >
                    Ouvrir gratuitement <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>
      </AnimatePresence>

      {/* ENCART EXPLICATIF QUAND LE MODE RGPD VERROUILLE LES AUTRES OUTILS */}
      {rgpdOnly && blockedTools.length > 0 && (
        <div
          className={`p-4 rounded-2xl border flex items-start gap-3 text-xs sm:text-sm ${
            darkMode
              ? 'bg-rose-950/30 border-rose-800/60 text-rose-200'
              : 'bg-rose-50 border-rose-200 text-rose-900'
          }`}
        >
          <Lock className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
          <div>
            <strong>Outils mis en pause par sécurité RGPD :</strong>{' '}
            {blockedTools.map((t) => t.name).join(', ')}. Ces outils gratuits sont utiles pour t'entraîner sur des notions générales, mais ne doivent <strong>jamais</strong> recevoir de données personnelles, de dossiers clients/patients ou d'informations confidentielles de stage.
          </div>
        </div>
      )}
    </div>
  );
}
