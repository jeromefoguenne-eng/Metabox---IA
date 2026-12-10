import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Sparkles,
  ArrowRight,
  BookOpenCheck,
  BrainCircuit,
  GraduationCap,
  Laptop,
  SpellCheck,
  Compass,
  ExternalLink,
  HeartHandshake,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { MOODLE_HOME_DATA, MOODLE_PORTAL_SECTIONS } from '../data/moodleMirrorData';
import { sounds } from '../utils/soundEffects';

const PORTAL_CARDS = [
  {
    id: 'partie-langagiere',
    roman: 'II',
    badge: '5 modules + Glossaire',
    title: 'Partie Langagière',
    subtitle: "Travailler le français en contexte d'évaluation",
    desc: "Introduction & test diagnostique, vocabulaire des consignes (verbes, locutions, mots interrogatifs), analyse de consignes, rédaction de réponses, exercices récapitulatifs (44 questions) et glossaire.",
    icon: BookOpenCheck,
    gradient: 'from-indigo-600 via-indigo-700 to-purple-800',
    border: 'border-indigo-400/40 hover:border-indigo-300',
    glow: 'hover:shadow-indigo-500/35 hover:shadow-2xl',
    btnBg: 'bg-white text-indigo-950 hover:bg-indigo-50 shadow-md',
    cta: 'Ouvrir la Partie Langagière',
  },
  {
    id: 'partie-methodologique',
    roman: 'III',
    badge: '3 modules · 5 vidéos',
    title: 'Partie Méthodologique',
    subtitle: 'Mémoriser, gérer son temps & planifier',
    desc: "Mémoriser ses apprentissages (quiz 6 questions), gérer son temps face aux échéances (Parkinson, Pomodoro, Eisenhower, Pareto, To-Do List + 5 vidéos) et s'exercer à planifier (docs Word).",
    icon: BrainCircuit,
    gradient: 'from-amber-600 via-amber-700 to-orange-800',
    border: 'border-amber-400/40 hover:border-amber-300',
    glow: 'hover:shadow-amber-500/35 hover:shadow-2xl',
    btnBg: 'bg-white text-amber-950 hover:bg-amber-50 shadow-md',
    cta: 'Ouvrir la Méthodologie',
  },
  {
    id: 'partie-etudiant',
    roman: 'IV',
    badge: 'Jeux TV & Weiner',
    title: 'Partie Étudiant',
    subtitle: "Comprendre le métier d'étudiant.e",
    desc: "Intro, Lexique de l'étudiant, Mots-croisés, Qui veut gagner des millions ? (plateau TV + 10 questions officielles) et Les attributions causales (grille de Weiner + 15 situations).",
    icon: GraduationCap,
    gradient: 'from-violet-600 via-purple-700 to-violet-950',
    border: 'border-violet-400/40 hover:border-violet-300',
    glow: 'hover:shadow-violet-500/35 hover:shadow-2xl',
    btnBg: 'bg-white text-violet-950 hover:bg-violet-50 shadow-md',
    cta: 'Ouvrir la Partie Étudiant',
  },
  {
    id: 'competences-numeriques',
    roman: 'V',
    badge: 'En construction · A. Frankinet',
    title: 'Compétences numériques de base',
    subtitle: 'Quiz diagnostique (20 questions) & outils 365',
    desc: "Test diagnostique complet de 20 questions + modules en construction : Teams, Stockage de fichiers (Bureau & Drive), OneNote, Word, PDF et Les emails.",
    icon: Laptop,
    gradient: 'from-cyan-600 via-teal-700 to-blue-900',
    border: 'border-cyan-400/40 hover:border-cyan-300',
    glow: 'hover:shadow-cyan-500/35 hover:shadow-2xl',
    btnBg: 'bg-white text-cyan-950 hover:bg-cyan-50 shadow-md',
    cta: 'Ouvrir Compétences Numériques',
  },
  {
    id: 'ortho-express',
    roman: 'VI',
    badge: 'En attente de validation',
    title: "Ortho'Express",
    subtitle: 'Check-list de relecture & 6 entraînements',
    desc: "Check-list & guide PDF + 6 catégories complètes : Ponctuation, Phrases, Accord sujet/verbe (15 questions + H5P), Accord dans le GN, Homonymes (12 fiches + 13 exercices) et Vocabulaire.",
    icon: SpellCheck,
    gradient: 'from-rose-600 via-rose-700 to-red-800',
    border: 'border-rose-400/40 hover:border-rose-300',
    glow: 'hover:shadow-rose-500/35 hover:shadow-2xl',
    btnBg: 'bg-white text-rose-950 hover:bg-rose-50 shadow-md',
    cta: "Ouvrir Ortho'Express",
  },
  {
    id: 'tile-ia',
    roman: 'IA',
    badge: 'Nouveau · Parcours SARE IA',
    title: "L'IA au service de ma réussite",
    subtitle: '8 difficultés étudiantes · Distributeur & Tinder des IA',
    desc: "Parcours dédié aux difficultés étudiantes face à l'IA : choisir le bon LLM gratuit (Copilot HECh 365, Euria, Gemini, Claude…), 5 méthodes de prompting, Défi TFE et Mon Carnet IA.",
    icon: Sparkles,
    gradient: 'from-fuchsia-600 via-purple-700 to-indigo-950',
    border: 'border-fuchsia-400/60 hover:border-fuchsia-300 ring-2 ring-fuchsia-400/30',
    glow: 'hover:shadow-fuchsia-500/45 hover:shadow-2xl',
    btnBg: 'bg-gradient-to-r from-yellow-300 to-amber-400 text-slate-950 hover:brightness-110 shadow-lg font-black',
    cta: 'Ouvrir les modules IA',
  },
];

export default function BentoGrid({ onSelectTile }) {
  const [showFullWelcome, setShowFullWelcome] = useState(false);

  const handleTileClick = (id) => {
    sounds.playPop();
    onSelectTile(id);
  };

  return (
    <div className="w-full space-y-8 animate-in fade-in duration-500">
      {/* ============================================================== */}
      {/* I. MESSAGE D'ACCUEIL OFFICIEL (« BIENVENUE SUR MÉTABOX »)      */}
      {/* ============================================================== */}
      <motion.div
        initial={{ opacity: 0, y: -15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="relative rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-indigo-500/30 p-6 sm:p-8 text-white shadow-xl overflow-hidden"
      >
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-indigo-500/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-fuchsia-500/15 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-indigo-200 text-xs font-mono font-bold uppercase tracking-wider">
              <span>I. Bienvenue sur Métabox · SAR Haute École Charlemagne</span>
            </div>

            <h1 className="font-['Outfit'] text-2xl sm:text-4xl font-black tracking-tight text-white">
              {MOODLE_HOME_DATA.welcomeHeading}
            </h1>

            <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
              {MOODLE_HOME_DATA.introParagraphs[0]}
            </p>

            {showFullWelcome && (
              <div className="space-y-2.5 pt-2 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-white/10">
                <p>{MOODLE_HOME_DATA.introParagraphs[1]}</p>
                <p>{MOODLE_HOME_DATA.introParagraphs[2]}</p>
              </div>
            )}

            <button
              type="button"
              onClick={() => { sounds.playPop(); setShowFullWelcome((v) => !v); }}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-cyan-300 hover:text-cyan-200 cursor-pointer"
            >
              {showFullWelcome ? (
                <>Réduire le message d'accueil <ChevronUp className="w-3.5 h-3.5" /></>
              ) : (
                <>Lire le message complet d'accueil <ChevronDown className="w-3.5 h-3.5" /></>
              )}
            </button>
          </div>

          {/* Carte Parcours à la carte */}
          <div className="w-full lg:w-auto shrink-0 bg-white/10 backdrop-blur-xl border border-white/15 p-4 sm:p-5 rounded-2xl flex flex-col gap-2.5 shadow-lg max-w-sm">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-400 to-indigo-400 flex items-center justify-center text-slate-950 font-black shadow-md shrink-0">
                <Compass className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-cyan-300">
                  100 % à la carte
                </div>
                <div className="font-['Outfit'] text-sm sm:text-base font-black text-white leading-tight">
                  À ton rythme, selon tes besoins
                </div>
              </div>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Aucun score ni obligation de tout parcourir : ouvre directement la partie qui correspond à tes besoins du moment.
            </p>
          </div>
        </div>

        {/* Liens officiels Services aux Étudiants HECh */}
        <div className="relative z-10 mt-6 pt-4 border-t border-white/10 flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold text-slate-300 flex items-center gap-1.5 mr-1">
            <HeartHandshake className="w-3.5 h-3.5 text-cyan-300" />
            Services HECh :
          </span>
          {MOODLE_HOME_DATA.hechServices.map((srv, idx) => (
            <a
              key={idx}
              href={srv.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 border border-white/15 text-[11px] font-semibold text-white transition"
            >
              <span>{srv.name}</span>
              <ExternalLink className="w-3 h-3 opacity-75" />
            </a>
          ))}
        </div>
      </motion.div>

      {/* ============================================================== */}
      {/* GRILLE DES 6 GRANDES PARTIES (TABLE DES MATIÈRES II → VI + IA) */}
      {/* ============================================================== */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {PORTAL_CARDS.map((card) => {
          const IconComponent = card.icon;
          return (
            <motion.div
              key={card.id}
              whileHover={{ y: -6, scale: 1.015 }}
              whileTap={{ scale: 0.985 }}
              onClick={() => handleTileClick(card.id)}
              className={`cursor-pointer group relative rounded-3xl p-6 sm:p-7 bg-gradient-to-br ${card.gradient} border-2 ${card.border} text-white shadow-xl ${card.glow} transition-all duration-300 overflow-hidden flex flex-col justify-between`}
            >
              <div className="absolute -top-12 -right-12 w-44 h-44 bg-white/10 rounded-full blur-2xl pointer-events-none group-hover:scale-150 transition-transform duration-700" />

              <div>
                <div className="relative z-10 flex items-center justify-between gap-2 mb-4">
                  <span className="font-['Outfit'] font-black text-xs px-3 py-1 rounded-full bg-white text-slate-900 shadow-md">
                    {card.roman === 'IA' ? 'Module IA' : `Partie ${card.roman}`}
                  </span>
                  <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full border bg-white/20 text-white border-white/30 backdrop-blur-md">
                    {card.badge}
                  </span>
                </div>

                <div className="relative z-10 space-y-3 mb-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3.5 rounded-2xl bg-white/20 text-white backdrop-blur-md shadow-md group-hover:scale-110 transition-transform duration-300 shrink-0">
                      <IconComponent className="w-7 h-7" />
                    </div>
                    <div className="min-w-0">
                      <h2 className="font-['Outfit'] text-xl sm:text-2xl font-black leading-tight group-hover:text-yellow-200 transition-colors">
                        {card.title}
                      </h2>
                      <span className="text-xs font-semibold text-white/85 block mt-1">
                        {card.subtitle}
                      </span>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-white/90 leading-relaxed pt-1">
                    {card.desc}
                  </p>
                </div>
              </div>

              <div className="relative z-10 pt-4 border-t border-white/20 flex items-center justify-between gap-3 mt-auto">
                <span className="text-xs font-medium text-white/80">À la carte</span>
                <div className={`flex items-center gap-2 px-4 py-2 rounded-xl font-bold text-xs ${card.btnBg} transition-all duration-300 group-hover:translate-x-1`}>
                  <span>{card.cta}</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Pied pédagogique */}
      <div className="text-center py-3 text-xs text-slate-500 flex items-center justify-center gap-2 font-medium">
        <Sparkles className="w-4 h-4 text-indigo-500" />
        <span>Portail Métabox fidèle à l'espace Moodle · Service d'Aide à la Réussite (HECh).</span>
      </div>
    </div>
  );
}
