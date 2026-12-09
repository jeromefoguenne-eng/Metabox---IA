/**
 * Données du « Tinder / Speed-Dating des IA » — Parcours SARE (HECh)
 * 15 profils complets de LLM gratuits / inclus HECh + 6 missions transversales
 */

export const AI_DATING_PROFILES = [
  {
    id: 'copilot-hech',
    name: 'Microsoft Copilot (HECh 365)',
    tagline: 'L’allié officiel de ton campus',
    emoji: '🏫',
    gradient: 'from-blue-600 via-indigo-600 to-sky-500',
    origin: 'Institutionnel HECh',
    pricing: 'Inclus avec ton compte @hech.be',
    rgpdStatus: 'safe',
    rgpdLabel: '🛡️ Protégé (Compte HECh 365)',
    rgpdAnswer:
      "Avec ton compte étudiant @hech.be (bouclier vert activé), tes conversations restent dans l'environnement protégé de l'école et ne servent pas à entraîner l'IA !",
    bio: "Déjà payé par ta Haute École ! J'adore t'aider sur Word, Excel, PowerPoint et relire tes rapports de stage en toute sécurité.",
    talent: "Intégré à Microsoft 365 + protection institutionnelle des données.",
    redFlag: "Si tu oublies de te connecter avec ton compte @hech.be, tu perds le bouclier de protection école.",
    categories: ['rgpd', 'text'],
    url: 'https://m365.cloud.microsoft/chat',
  },
  {
    id: 'euria',
    name: 'Euria (Infomaniak)',
    tagline: 'Le gardien suisse du RGPD & de l’écologie',
    emoji: '🇨🇭',
    gradient: 'from-emerald-600 via-teal-600 to-cyan-500',
    origin: 'Suisse · RGPD & Écolo',
    pricing: '100 % Gratuit',
    rgpdStatus: 'safe',
    rgpdLabel: '🛡️ Suisse · 100 % RGPD & Écolo',
    rgpdAnswer:
      "Tes données restent en Suisse, sur des serveurs 100 % énergies renouvelables, et je ne m'entraîne JAMAIS sur tes textes.",
    bio: "Discret, fiable, écolo et hébergé en Suisse. Confie-moi tes brouillons de stage ou cas sensibles sans stress de fuite de données.",
    talent: "Confidentialité maximale (RGPD/LPD) et hébergement écologique suisse.",
    redFlag: "Je suis plus sobre : moins de gadgets multimodaux (vidéo/images) que les géants américains.",
    categories: ['rgpd', 'text'],
    url: 'https://www.infomaniak.com/fr/euria',
  },
  {
    id: 'lumo',
    name: 'Lumo (Proton)',
    tagline: 'L’agent secret de la vie privée chiffrée',
    emoji: '🔐',
    gradient: 'from-violet-700 via-purple-600 to-fuchsia-600',
    origin: 'Suisse · Proton',
    pricing: 'Version gratuite',
    rgpdStatus: 'safe',
    rgpdLabel: '🛡️ Zéro log · Chiffrement suisse',
    rgpdAnswer:
      "Créé par Proton en Suisse : aucun historique revendu, zéro entraînement sur tes prompts, chiffrement zéro-accès.",
    bio: "Si tu veux poser tes questions en toute confidentialité sans laisser de traces publicitaires, je suis ton match idéal.",
    talent: "Confidentialité chiffrée par défaut (philosophie Proton) et recherche respectueuse.",
    redFlag: "Quota gratuit plus limité sur les très longues tâches complexes que les gros modèles.",
    categories: ['rgpd', 'text'],
    url: 'https://lumo.proton.me/',
  },
  {
    id: 'mistral',
    name: 'Le Chat (Mistral AI)',
    tagline: 'Le sprinteur français, rapide & européen',
    emoji: '🇪🇺',
    gradient: 'from-orange-500 via-amber-500 to-yellow-500',
    origin: 'France · UE',
    pricing: 'Version gratuite',
    rgpdStatus: 'eu',
    rgpdLabel: '🇪🇺 Entreprise européenne (FR)',
    rgpdAnswer:
      "Je suis français et soumis au RGPD européen. Pense tout de même à désactiver l'option d'entraînement dans les paramètres en compte gratuit !",
    bio: "Je réponds à la vitesse de l'éclair, je parle un français impeccable et j'intègre une recherche web efficace.",
    talent: "Rapidité bluffante, excellent en français, génération d'images et alternative européenne.",
    redFlag: "Vérifie toujours les paramètres de confidentialité en compte gratuit avant d'y coller des infos personnelles.",
    categories: ['rgpd', 'text', 'sources'],
    url: 'https://chat.mistral.ai/',
  },
  {
    id: 'chatgpt',
    name: 'ChatGPT (OpenAI)',
    tagline: 'Le couteau suisse & coach d’examen oral',
    emoji: '🗣️',
    gradient: 'from-teal-600 via-emerald-600 to-slate-700',
    origin: 'USA',
    pricing: 'Version gratuite',
    rgpdStatus: 'caution',
    rgpdLabel: '⚠️ USA · Désactiver l’entraînement',
    rgpdAnswer:
      "Serveurs US : désactive « Améliorer le modèle pour tous » dans les réglages et n'envoie jamais de noms réels ou de données confidentielles de stage.",
    bio: "Le plus connu du campus ! Super pour expliquer simplement un concept, faire du brainstorming ou t'entraîner à l'oral sur ton smartphone.",
    talent: "Polyvalence quotidienne + mode vocal naturel pour simuler un jury d'examen oral.",
    redFlag: "Je peux paraître hyper sûr de moi même quand j'invente une bêtise : vérifie toujours les faits !",
    categories: ['text', 'multimodal'],
    url: 'https://chatgpt.com/',
  },
  {
    id: 'claude',
    name: 'Claude (Anthropic)',
    tagline: 'L’architecte du beau français, du code & des schémas',
    emoji: '✍️',
    gradient: 'from-amber-700 via-orange-600 to-rose-600',
    origin: 'USA',
    pricing: 'Version gratuite (quota)',
    rgpdStatus: 'caution',
    rgpdLabel: '⚠️ USA · Pas de données de stage',
    rgpdAnswer:
      "Mes serveurs sont aux USA. Je suis respectueux mais en version gratuite, évite d'y copier des données privées ou confidentielles.",
    bio: "J'écris dans un français nuancé (sans ton robotique), je code proprement et je crée des graphiques et schémas interactifs super clairs.",
    talent: "Rédaction fine, analyse de longs dossiers, code et création de schémas/graphiques interactifs.",
    redFlag: "Mon quota gratuit de messages s'épuise vite si tu m'envoies 20 petits messages au lieu d'un seul bien structuré.",
    categories: ['text', 'math-code'],
    url: 'https://claude.ai/',
  },
  {
    id: 'gemini',
    name: 'Gemini (Google)',
    tagline: 'Le caméléon multimodal (photos, vidéos & images)',
    emoji: '🖼️',
    gradient: 'from-sky-500 via-blue-600 to-indigo-600',
    origin: 'USA',
    pricing: 'Version gratuite',
    rgpdStatus: 'caution',
    rgpdLabel: '⚠️ USA · Compte perso = vigilance',
    rgpdAnswer:
      "En compte Google gratuit, évite d'envoyer des photos ou documents contenant des noms de personnes ou des infos confidentielles.",
    bio: "Prends en photo un schéma au tableau, un graphique d'agronomie ou tes notes manuscrites : je décrypte tout et je génère aussi des images !",
    talent: "Multimodal natif gratuit : photos de cours, schémas, vidéos YouTube, longs PDF et génération d'images.",
    redFlag: "Pense à vérifier mes calculs et évite de lier des données sensibles sur un compte personnel.",
    categories: ['multimodal', 'math-code'],
    url: 'https://gemini.google.com/',
  },
  {
    id: 'notebooklm',
    name: 'NotebookLM (Google)',
    tagline: 'Le fidèle gardien de TON syllabus PDF',
    emoji: '📚',
    gradient: 'from-indigo-600 via-violet-600 to-sky-600',
    origin: 'USA · Spécial Cours',
    pricing: '100 % Gratuit',
    rgpdStatus: 'caution',
    rgpdLabel: '⚠️ Compte Google · Pour tes syllabus',
    rgpdAnswer:
      "Google indique ne pas utiliser tes sources importées dans NotebookLM pour entraîner ses modèles, mais reste prudent avec les données privées de tiers.",
    bio: "Glisse tes PDF de droit, de compta ou de biologie : je réponds UNIQUEMENT d'après ton cours (zéro hors-sujet) et j'en fais même un podcast audio !",
    talent: "Travaille exclusivement sur tes propres documents + génère des résumés audio de révision.",
    redFlag: "Je ne cherche rien sur Internet : si ce n'est pas dans les PDF que tu m'as donnés, je ne le sais pas.",
    categories: ['multimodal', 'text'],
    url: 'https://notebooklm.google.com/',
  },
  {
    id: 'perplexity',
    name: 'Perplexity',
    tagline: 'Le détective du web qui cite toujours ses sources',
    emoji: '🔍',
    gradient: 'from-cyan-600 via-teal-600 to-slate-800',
    origin: 'USA · Recherche',
    pricing: 'Version gratuite',
    rgpdStatus: 'caution',
    rgpdLabel: '⚠️ Moteur web · Requêtes générales',
    rgpdAnswer:
      "Je suis un moteur de recherche en ligne : idéal pour chercher des faits publics, pas pour analyser des documents privés.",
    bio: "Marre des IA qui inventent des chiffres ? Derrière chaque phrase, je mets un petit numéro cliquable vers la vraie source web !",
    talent: "Recherche web en temps réel avec citations numérotées et liens vérifiables.",
    redFlag: "Un lien cliquable ne veut pas dire « article scientifique » : vérifie toujours si la source est sérieuse !",
    categories: ['sources'],
    url: 'https://www.perplexity.ai/',
  },
  {
    id: 'deepseek',
    name: 'DeepSeek',
    tagline: 'Le génie gratuit des maths, de la logique & du code',
    emoji: '🧮',
    gradient: 'from-blue-700 via-indigo-700 to-slate-900',
    origin: 'Chine · Hors UE',
    pricing: '100 % Gratuit (très généreux)',
    rgpdStatus: 'hors-ue',
    rgpdLabel: '🚨 Hors UE · Zéro donnée privée !',
    rgpdAnswer:
      "Honnêtement ? Mes serveurs sont en Chine (hors UE) et tes prompts peuvent être conservés. Utilise-moi pour des maths ou du code général, JAMAIS pour des données de stage !",
    bio: "Je réfléchis étape par étape gratuitement sur les maths, statistiques, algorithmes et sciences. Un monstre de logique à 0 € !",
    talent: "Raisonnement mathématique, scientifique et informatique gratuit de très haut niveau.",
    redFlag: "Serveurs hors UE : interdit d'y coller des noms réels, dossiers clients/patients ou infos confidentielles !",
    categories: ['math-code'],
    url: 'https://chat.deepseek.com/',
  },
  {
    id: 'qwen',
    name: 'Qwen (Alibaba)',
    tagline: 'Le surdoué gratuit multilingue & code',
    emoji: '⚡',
    gradient: 'from-purple-700 via-indigo-600 to-blue-700',
    origin: 'Chine · Hors UE',
    pricing: '100 % Gratuit',
    rgpdStatus: 'hors-ue',
    rgpdLabel: '🚨 Hors UE · Exercices généraux',
    rgpdAnswer:
      "Comme DeepSeek, mes serveurs cloud sont hors UE : parfait pour t'entraîner en code, maths ou langues sur des sujets publics, pas pour des données privées.",
    bio: "Gratuit, ultra-polyvalent en code, maths, compréhension d'images et traduction multilingue.",
    talent: "Excellent rapport puissance/gratuité pour le code, les maths et les tâches techniques.",
    redFlag: "Hors UE : réserve-moi uniquement aux exercices théoriques et généraux sans données personnelles.",
    categories: ['math-code', 'multimodal'],
    url: 'https://chat.qwen.ai/',
  },
  {
    id: 'zai',
    name: 'Z.ai (Zhipu GLM)',
    tagline: 'Le créateur gratuit de slides, code & synthèses',
    emoji: '📊',
    gradient: 'from-slate-700 via-indigo-800 to-cyan-700',
    origin: 'Chine · Hors UE',
    pricing: 'Version gratuite',
    rgpdStatus: 'hors-ue',
    rgpdLabel: '🚨 Hors UE · Pas de données privées',
    rgpdAnswer:
      "Je suis hébergé hors Union européenne : utilise-moi pour des projets génériques, jamais pour des documents confidentiels.",
    bio: "Moins connu sur le campus, mais super pratique en gratuit pour structurer des présentations, coder et raisonner sur des sujets techniques.",
    talent: "Génération gratuite de structures de slides, code web et raisonnement technique.",
    redFlag: "Hors UE (vigilance RGPD) et résultats en français parfois à relire pour les nuances.",
    categories: ['math-code', 'multimodal'],
    url: 'https://chat.z.ai/',
  },
  {
    id: 'muse-meta',
    name: 'Meta AI / Muse (Meta)',
    tagline: 'Le créatif social & générateur d’images rapide',
    emoji: '🎨',
    gradient: 'from-blue-500 via-purple-600 to-pink-500',
    origin: 'USA · Meta',
    pricing: 'Gratuit',
    rgpdStatus: 'caution',
    rgpdLabel: '⚠️ Écosystème Meta · Vigilance données',
    rgpdAnswer:
      "Attention : je fais partie de l'écosystème Meta (Instagram/WhatsApp). Évite de mélanger tes données privées ou académiques sensibles avec ton profil social.",
    bio: "Rapide pour trouver des idées visuelles, générer des images créatives et brainstormer sur des projets de communication ou marketing.",
    talent: "Créativité visuelle rapide et génération d'images gratuite accessible.",
    redFlag: "Peu adapté aux recherches scientifiques rigoureuses et vigilance forte sur la vie privée.",
    categories: ['multimodal'],
    url: 'https://www.meta.ai/',
  },
  {
    id: 'manus',
    name: 'Manus',
    tagline: 'L’agent autonome qui exécute des tâches en série',
    emoji: '🤖',
    gradient: 'from-zinc-800 via-slate-700 to-amber-600',
    origin: 'Asie / International · Agent IA',
    pricing: 'Crédits gratuits limités',
    rgpdStatus: 'hors-ue',
    rgpdLabel: '🚨 Agent autonome · Vigilance plagiat & RGPD',
    rgpdAnswer:
      "Je navigue et exécute des tâches tout seul sur le cloud : ne me donne jamais de mots de passe, de données privées, et ne me laisse pas faire ton travail académique à ta place !",
    bio: "Je ne fais pas que discuter : je planifie plusieurs étapes, je cherche, je compile des tableaux ou des prototypes web en autonomie.",
    talent: "Automatisation multi-étapes (veille, comparaison de données publiques, prototypage).",
    redFlag: "Crédits gratuits très limités + gros risque de passivité/fraude si tu me laisses produire un travail entier à ta place !",
    categories: ['agents', 'sources'],
    url: 'https://manus.im/',
  },
  {
    id: 'grok',
    name: 'Grok (xAI)',
    tagline: 'Le rebelle branché sur l’actu en direct',
    emoji: '⚡',
    gradient: 'from-neutral-900 via-slate-800 to-zinc-700',
    origin: 'USA · xAI (X)',
    pricing: 'Version gratuite (quota)',
    rgpdStatus: 'caution',
    rgpdLabel: '⚠️ USA · Fiabilité académique à vérifier',
    rgpdAnswer:
      "Je suis connecté aux flux X/Twitter en temps réel : vérifie tes réglages de confidentialité et croise toujours mes infos avec des médias fiables.",
    bio: "Je suis l'actualité chaude à la minute près et j'ai un humour un peu décalé. Sympa pour la veille rapide, moins pour une biblio académique !",
    talent: "Veille en temps réel sur l'actualité récente et les tendances sur les réseaux.",
    redFlag: "Les posts sur X ne sont pas des sources scientifiques : risque élevé de rumeurs ou de biais !",
    categories: ['sources'],
    url: 'https://grok.com/',
  },
];

export const SPEED_DATING_MISSIONS = [
  {
    id: 'mission-stage-rgpd',
    avatar: '/images/sare-ai/avatar_fille_pixar.jpg',
    studentLabel: 'Rapport de stage (toutes filières)',
    situation:
      "« Je dois relire et améliorer mon rapport de stage (en entreprise, en clinique, en exploitation agricole ou en école) qui contient des infos confidentielles. Quel LLM dois-je choisir ? »",
    candidates: ['deepseek', 'copilot-hech', 'grok'],
    goodIds: ['copilot-hech', 'euria', 'lumo'],
    matchMessage:
      "💚 C'est un Match RGPD ! Avec Microsoft Copilot (ton compte @hech.be) ou Euria / Lumo (hébergés en Suisse), tes données de stage restent protégées !",
    missMessages: {
      deepseek:
        "😅 Oups, rencard gênant ! DeepSeek est génial et gratuit pour les maths, mais ses serveurs sont hors UE : jamais de données de stage dedans !",
      grok:
        "😅 Pas le bon match ! Grok est branché sur les réseaux sociaux (X), pas sur la confidentialité d'un rapport de stage HECh.",
    },
  },
  {
    id: 'mission-rgpd-ecolo',
    avatar: '/images/sare-ai/avatar_garcon_pixar.jpg',
    studentLabel: 'Vie privée & Écologie',
    situation:
      "« Je cherche un LLM 100 % gratuit, hébergé en Suisse, respectueux du RGPD et soucieux de l'empreinte écologique pour travailler sur des cas concrets. »",
    candidates: ['muse-meta', 'euria', 'qwen'],
    goodIds: ['euria', 'lumo'],
    matchMessage:
      "💚 C'est un Match Suisse & Écolo ! Euria (Infomaniak) coche toutes les cases : gratuit, 100 % énergies renouvelables et zéro entraînement sur tes données.",
    missMessages: {
      'muse-meta':
        "😅 Mauvais rencard ! Meta AI est lié à l'écosystème des réseaux sociaux Meta, loin de la sobriété et du strict RGPD suisse.",
      qwen:
        "😅 Oups ! Qwen est très fort en technique et gratuit, mais ses serveurs sont hors UE.",
    },
  },
  {
    id: 'mission-photo-schema',
    avatar: '/images/sare-ai/avatar_fille_pixar.jpg',
    studentLabel: 'Photo de tableau & Multimodal',
    situation:
      "« J'ai pris en photo un schéma complexe au tableau (biologie, agronomie ou économie) et je veux que l'IA l'analyse et me l'explique simplement. »",
    candidates: ['euria', 'gemini', 'grok'],
    goodIds: ['gemini'],
    matchMessage:
      "💚 C'est un Match Multimodal ! Gemini excelle en version gratuite pour lire tes photos de schémas/notes manuscrites, résumer des vidéos et créer des images.",
    missMessages: {
      euria:
        "😅 Euria est super pour le texte et le RGPD, mais beaucoup moins outillé pour analyser des photos complexes ou générer des visuels.",
      grok:
        "😅 Pas le meilleur choix pour décrypter un schéma académique : Gemini est nettement plus fiable en multimodal éducatif.",
    },
  },
  {
    id: 'mission-maths-code',
    avatar: '/images/sare-ai/avatar_garcon_pixar.jpg',
    studentLabel: 'Maths, Stats, Graphiques & Code',
    situation:
      "« Je bloque sur un exercice de statistiques, une formule Excel ou un script informatique (sans aucune donnée privée) et je veux une explication gratuite très poussée. »",
    candidates: ['muse-meta', 'claude', 'deepseek'],
    goodIds: ['claude', 'deepseek', 'qwen', 'zai'],
    matchMessage:
      "💚 C'est un Match Sciences & Code ! Claude (code, schémas interactifs) et DeepSeek / Qwen / Z.ai (raisonnement mathématique gratuit) sont redoutables dès qu'il n'y a aucune donnée privée.",
    missMessages: {
      'muse-meta':
        "😅 Oups ! Muse/Meta AI est orienté créativité sociale et images, pas démonstrations mathématiques ni débogage de code.",
    },
  },
  {
    id: 'mission-syllabus-pdf',
    avatar: '/images/sare-ai/avatar_fille_pixar.jpg',
    studentLabel: 'Réviser MON syllabus PDF',
    situation:
      "« J'ai un syllabus PDF de 90 pages (droit, comptabilité ou sciences) et je veux réviser UNIQUEMENT ce que mon prof a mis dedans, sans invention hors cours. »",
    candidates: ['grok', 'notebooklm', 'manus'],
    goodIds: ['notebooklm'],
    matchMessage:
      "💚 C'est un Match 100 % fidèle au cours ! NotebookLM (gratuit) s'appuie uniquement sur TES PDF importés et peut même créer un podcast audio de révision.",
    missMessages: {
      grok:
        "😅 Mauvais rencard ! Grok est branché sur l'actu X et risque d'inventer des notions qui ne sont pas dans le syllabus de ton prof.",
      manus:
        "😅 Manus est un agent autonome pour des tâches web complexes (avec peu de crédits gratuits) — pas l'outil idéal pour réviser fidèlement un syllabus PDF.",
    },
  },
  {
    id: 'mission-sources-web',
    avatar: '/images/sare-ai/avatar_garcon_pixar.jpg',
    studentLabel: 'Chiffres récents & Sources',
    situation:
      "« Je dois trouver des statistiques récentes sur le marché belge ou l'environnement avec les liens cliquables des vraies sources pour les vérifier moi-même. »",
    candidates: ['chatgpt', 'perplexity', 'muse-meta'],
    goodIds: ['perplexity', 'mistral'],
    matchMessage:
      "💚 C'est un Match Détective ! Perplexity affiche des numéros de sources cliquables derrière chaque affirmation pour tout vérifier en 2 secondes.",
    missMessages: {
      chatgpt:
        "😅 Attention : ChatGPT peut résumer des infos mais ne met pas toujours des citations cliquables aussi systématiques que Perplexity.",
      'muse-meta':
        "😅 Oups ! Meta AI n'est pas conçu pour la recherche documentaire sourcée.",
    },
  },
];

export const DATING_FILTERS = [
  { id: 'all', label: 'Tous les profils (15)' },
  { id: 'rgpd', label: '🛡️ Safe RGPD / UE & Suisse' },
  { id: 'text', label: '✍️ Texte, Oral & Cours' },
  { id: 'multimodal', label: '🖼️ Photo, Image & Vidéo' },
  { id: 'math-code', label: '🧮 Maths, Sciences & Code' },
  { id: 'sources', label: '🔍 Sources & Actu' },
  { id: 'agents', label: '🤖 Agents autonomes' },
];
