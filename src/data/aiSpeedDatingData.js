/**
 * Données du « Tinder / Speed-Dating des IA » — Parcours SARE (HECh)
 * 15 profils complets de LLM gratuits / inclus HECh + 6 missions transversales
 */

export const VN_GENDER_OPTIONS = [
  {
    id: 'girl',
    label: 'Fille',
    emoji: '👩',
    userAvatar: '/images/sare-ai/avatar_fille_pixar.jpg',
    llmAvatar: '/images/sare-ai/avatar_llm_fille_pixar.jpg',
    userRole: 'Étudiante HECh',
    llmTitleSuffix: 'Candidate IA',
    seDemandeLabel: 'Ce qu’elle se demande',
    reflexionTitle: 'Ta réflexion (Étudiante)',
    nextPronoun: 'celle-ci',
    seatedAdj: 'assise',
    connectAdj: 'connectée',
    hostAdj: 'hébergée',
    endurantAdj: 'limitée',
    doueAdj: 'douée',
    brancheAdj: 'branchée',
  },
  {
    id: 'boy',
    label: 'Garçon',
    emoji: '👨',
    userAvatar: '/images/sare-ai/avatar_garcon_pixar.jpg',
    llmAvatar: '/images/sare-ai/avatar_llm_garcon_pixar.jpg',
    userRole: 'Étudiant HECh',
    llmTitleSuffix: 'Candidat IA',
    seDemandeLabel: 'Ce qu’il se demande',
    reflexionTitle: 'Ta réflexion (Étudiant)',
    nextPronoun: 'celui-ci',
    seatedAdj: 'assis',
    connectAdj: 'connecté',
    hostAdj: 'hébergé',
    endurantAdj: 'limité',
    doueAdj: 'doué',
    brancheAdj: 'branché',
  },
  {
    id: 'nb',
    label: 'Non-déterminé',
    emoji: '🧑',
    userAvatar: '/images/sare-ai/avatar_nb_pixar.jpg',
    llmAvatar: '/images/sare-ai/avatar_llm_nb_pixar.jpg',
    userRole: 'Étudiant·e HECh',
    llmTitleSuffix: 'Allié·e IA',
    seDemandeLabel: 'Ce qu’iel se demande',
    reflexionTitle: 'Ta réflexion',
    nextPronoun: 'ce profil',
    seatedAdj: 'en face',
    connectAdj: 'connecté·e',
    hostAdj: 'hébergé·e',
    endurantAdj: 'limité·e',
    doueAdj: 'doué·e',
    brancheAdj: 'branché·e',
  },
];

export const getVnGenderMeta = (genderId) =>
  VN_GENDER_OPTIONS.find((g) => g.id === genderId) || VN_GENDER_OPTIONS[0];

export const AI_DATING_PROFILES = [
  {
    id: 'copilot-hech',
    shortName: 'Copilot',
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
    testBio: "Assistant intégré à ton environnement Microsoft 365 de la Haute École (Word, Excel, PowerPoint).",
    talent: "Intégré à Microsoft 365 + protection institutionnelle des données.",
    redFlag: "Si tu oublies de te connecter avec ton compte @hech.be, tu perds le bouclier de protection école.",
    categories: ['rgpd', 'text'],
    url: 'https://m365.cloud.microsoft/chat',
  },
  {
    id: 'euria',
    shortName: 'Euria',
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
    testBio: "Assistant conversationnel européen géré par Infomaniak depuis la Suisse, alimenté par des énergies renouvelables.",
    talent: "Confidentialité maximale (RGPD/LPD) et hébergement écologique suisse.",
    redFlag: "Je suis plus sobre : moins de gadgets multimodaux (vidéo/images) que les géants américains.",
    categories: ['rgpd', 'text'],
    url: 'https://www.infomaniak.com/fr/euria',
  },
  {
    id: 'lumo',
    shortName: 'Lumo',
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
    testBio: "Assistant conçu par l'équipe suisse de Proton, axé sur la vie privée des échanges.",
    talent: "Confidentialité chiffrée par défaut (philosophie Proton) et recherche respectueuse.",
    redFlag: "Quota gratuit plus limité sur les très longues tâches complexes que les gros modèles.",
    categories: ['rgpd', 'text'],
    url: 'https://lumo.proton.me/',
  },
  {
    id: 'mistral',
    shortName: 'Mistral',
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
    testBio: "Assistant développé en France avec recherche web intégrée et réponses rapides en français.",
    talent: "Rapidité bluffante, excellent en français, génération d'images et alternative européenne.",
    redFlag: "Vérifie toujours les paramètres de confidentialité en compte gratuit avant d'y coller des infos personnelles.",
    categories: ['rgpd', 'text', 'sources'],
    url: 'https://chat.mistral.ai/',
  },
  {
    id: 'chatgpt',
    shortName: 'ChatGPT',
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
    testBio: "Assistant généraliste américain très répandu pour discuter, expliquer un concept ou s'entraîner à l'oral.",
    talent: "Polyvalence quotidienne + mode vocal naturel pour simuler un jury d'examen oral.",
    redFlag: "Je peux paraître hyper sûr de moi même quand j'invente une bêtise : vérifie toujours les faits !",
    categories: ['text', 'multimodal'],
    url: 'https://chatgpt.com/',
  },
  {
    id: 'claude',
    shortName: 'Claude',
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
    testBio: "Assistant conçu par Anthropic, apprécié pour l'analyse de longs dossiers, la rédaction, le code et les schémas.",
    talent: "Rédaction fine, analyse de longs dossiers, code et création de schémas/graphiques interactifs.",
    redFlag: "Mon quota gratuit de messages s'épuise vite si tu m'envoies 20 petits messages au lieu d'un seul bien structuré.",
    categories: ['text', 'math-code'],
    url: 'https://claude.ai/',
  },
  {
    id: 'gemini',
    shortName: 'Gemini',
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
    testBio: "Assistant de Google capable de travailler avec du texte, des photos de cours, des graphiques et des vidéos.",
    talent: "Multimodal natif gratuit : photos de cours, schémas, vidéos YouTube, longs PDF et génération d'images.",
    redFlag: "Pense à vérifier mes calculs et évite de lier des données sensibles sur un compte personnel.",
    categories: ['multimodal', 'math-code'],
    url: 'https://gemini.google.com/',
  },
  {
    id: 'notebooklm',
    shortName: 'NotebookLM',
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
    testBio: "Carnet de travail de Google centré sur les documents PDF, notes et sources que tu importes toi-même.",
    talent: "Travaille exclusivement sur tes propres documents + génère des résumés audio de révision.",
    redFlag: "Je ne cherche rien sur Internet : si ce n'est pas dans les PDF que tu m'as donnés, je ne le sais pas.",
    categories: ['multimodal', 'text'],
    url: 'https://notebooklm.google.com/',
  },
  {
    id: 'perplexity',
    shortName: 'Perplexity',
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
    testBio: "Moteur de réponse connecté au web qui affiche des renvois numérotés vers ses sources en ligne.",
    talent: "Recherche web en temps réel avec citations numérotées et liens vérifiables.",
    redFlag: "Un lien cliquable ne veut pas dire « article scientifique » : vérifie toujours si la source est sérieuse !",
    categories: ['sources'],
    url: 'https://www.perplexity.ai/',
  },
  {
    id: 'deepseek',
    shortName: 'DeepSeek',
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
    testBio: "Modèle gratuit développé en Chine, axé sur le raisonnement mathématique, logique et informatique.",
    talent: "Raisonnement mathématique, scientifique et informatique gratuit de très haut niveau.",
    redFlag: "Serveurs hors UE : interdit d'y coller des noms réels, dossiers clients/patients ou infos confidentielles !",
    categories: ['math-code'],
    url: 'https://chat.deepseek.com/',
  },
  {
    id: 'qwen',
    shortName: 'Qwen',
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
    testBio: "Modèle gratuit d'Alibaba Cloud axé sur le code, la logique, le multilingue et l'analyse technique.",
    talent: "Excellent rapport puissance/gratuité pour le code, les maths et les tâches techniques.",
    redFlag: "Hors UE : réserve-moi uniquement aux exercices théoriques et généraux sans données personnelles.",
    categories: ['math-code', 'multimodal'],
    url: 'https://chat.qwen.ai/',
  },
  {
    id: 'zai',
    shortName: 'Z.ai',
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
    testBio: "Modèle gratuit de Zhipu AI orienté présentations structurées, code et synthèses techniques.",
    talent: "Génération gratuite de structures de slides, code web et raisonnement technique.",
    redFlag: "Hors UE (vigilance RGPD) et résultats en français parfois à relire pour les nuances.",
    categories: ['math-code', 'multimodal'],
    url: 'https://chat.z.ai/',
  },
  {
    id: 'muse-meta',
    shortName: 'Meta AI',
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
    testBio: "Assistant de Meta orienté créativité rapide, génération d'images et usages sociaux.",
    talent: "Créativité visuelle rapide et génération d'images gratuite accessible.",
    redFlag: "Peu adapté aux recherches scientifiques rigoureuses et vigilance forte sur la vie privée.",
    categories: ['multimodal'],
    url: 'https://www.meta.ai/',
  },
  {
    id: 'manus',
    shortName: 'Manus',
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
    testBio: "Agent cloud qui enchaîne plusieurs tâches web en autonomie avec un quota de crédits gratuit.",
    talent: "Automatisation multi-étapes (veille, comparaison de données publiques, prototypage).",
    redFlag: "Crédits gratuits très limités + gros risque de passivité/fraude si tu me laisses produire un travail entier à ta place !",
    categories: ['agents', 'sources'],
    url: 'https://manus.im/',
  },
  {
    id: 'grok',
    shortName: 'Grok',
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
    testBio: "Assistant de xAI branché sur les discussions et tendances en direct du réseau social X.",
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
    justificationQuestion: "Pourquoi ce choix protège-t-il ton rapport de stage ?",
    justificationOptions: [
      {
        id: 'sd1_ok',
        text: "Parce que le compte @hech.be (ou Euria / Lumo en Suisse) protège les données (RGPD) sans entraîner l'IA.",
        isCorrect: true,
      },
      {
        id: 'sd1_b1',
        text: "Parce qu'il va publier ton rapport sur les réseaux sociaux pour vérifier les fautes.",
        isCorrect: false,
        wrongReason: "Non ! Le critère clé ici est justement la confidentialité RGPD de tes données de stage.",
      },
    ],
    justificationSummary: "Avec ton compte @hech.be (Copilot) ou les outils suisses (Euria / Lumo), tes textes de stage restent protégés.",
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
    justificationQuestion: "Pourquoi cet outil respecte-t-il ta vie privée et l'écologie ?",
    justificationOptions: [
      {
        id: 'sd2_ok',
        text: "Il est hébergé en Suisse (RGPD/LPD), alimenté par des énergies renouvelables et zéro entraînement sur tes textes.",
        isCorrect: true,
      },
      {
        id: 'sd2_b1',
        text: "Parce qu'il est lié à ton profil Instagram et WhatsApp.",
        isCorrect: false,
        wrongReason: "Justement pas : c'est l'inverse de Meta AI ! Ici les serveurs sont suisses et neutres.",
      },
    ],
    justificationSummary: "Euria (Infomaniak) et Lumo (Proton) garantissent un hébergement suisse strictement RGPD.",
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
    justificationQuestion: "Pourquoi Gemini est-il le bon choix pour analyser cette photo de schéma ?",
    justificationOptions: [
      {
        id: 'sd3_ok',
        text: "Parce qu'il est nativement multimodal en version gratuite : il décode photos de schémas, notes manuscrites et vidéos.",
        isCorrect: true,
      },
      {
        id: 'sd3_b1',
        text: "Parce qu'il ne sait traiter que du texte pur sans aucune image.",
        isCorrect: false,
        wrongReason: "À l'envers : la force gratuite de Gemini est justement le multimodal (image, photo, vidéo).",
      },
    ],
    justificationSummary: "Gemini est nativement multimodal en version gratuite pour décrypter schémas et photos de cours.",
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
    justificationQuestion: "À quelle condition peux-tu profiter de ces modèles pour tes maths et ton code ?",
    justificationOptions: [
      {
        id: 'sd4_ok',
        text: "Uniquement sur des exercices théoriques ou anonymes, sans aucune donnée confidentielle.",
        isCorrect: true,
      },
      {
        id: 'sd4_b1',
        text: "En y envoyant directement les vrais fichiers nominatifs d'entreprise ou de stage.",
        isCorrect: false,
        wrongReason: "Danger RGPD ! Pas de données privées sur Claude gratuit (USA) ni sur DeepSeek/Qwen (Chine).",
      },
    ],
    justificationSummary: "Claude et DeepSeek excellent en maths/code dès que l'exercice reste anonyme (zéro donnée privée).",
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
    justificationQuestion: "Pourquoi NotebookLM reste-t-il 100 % fidèle à ton syllabus ?",
    justificationOptions: [
      {
        id: 'sd5_ok',
        text: "Il répond uniquement à partir des PDF importés en citant les passages exacts, sans inventer hors cours.",
        isCorrect: true,
      },
      {
        id: 'sd5_b1',
        text: "Il va chercher des résumés non vérifiés sur les réseaux sociaux.",
        isCorrect: false,
        wrongReason: "Justement pas : NotebookLM ne cherche pas sur Internet, il reste strictement dans TES PDF.",
      },
    ],
    justificationSummary: "NotebookLM travaille en vase clos sur tes propres PDF avec citations des passages et résumé audio.",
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
    justificationQuestion: "Quel réflexe dois-tu garder même quand Perplexity te donne des liens cliquables ?",
    justificationOptions: [
      {
        id: 'sd6_ok',
        text: "Ouvrir les liens pour vérifier la fiabilité de la source avant de citer un chiffre.",
        isCorrect: true,
      },
      {
        id: 'sd6_b1',
        text: "Copier les chiffres les yeux fermés sans jamais contrôler l'origine du lien.",
        isCorrect: false,
        wrongReason: "Même avec des citations cliquables, il faut toujours vérifier que le site cité est fiable !",
      },
    ],
    justificationSummary: "Perplexity fournit les liens directs derrière chaque phrase ; à toi ensuite d'évaluer la qualité de chaque source.",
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

/**
 * Histoire Visual Novel adaptative : « Café Campus — Rencontres avec les IA »
 * Le joueur choisit son genre et celui recherché ; les prénoms des candidats sont les noms des LLM.
 */
export const VN_STORY_PROLOGUE = {
  planId: 'plan01_cafe_intro',
  chapterBadge: 'Prologue · Rencontre au Café Campus',
  narration:
    "Fin d'après-midi pluvieux au Café de la HECh. Entre rapport de stage, syllabus et TFE, tu ouvres l'appli d'entraide du campus… Quand ton premier profil IA s'installe juste en face de toi.",
  userThought:
    "« Ambiance sympa au café… mais chaque profil qui s'assoit en face de moi semble cacher une spécialité bien précise d'intelligence artificielle. Posons les bonnes questions avant de matcher ! »",
  llmGreeting:
    "« Salut ! Dis-moi sur quoi tu bloques aujourd'hui : je peux devenir ton meilleur allié d'études… si tu sais reconnaître lequel de nos modèles IA te convient ! »",
  ctaLabel: 'Commencer les rencontres au Café Campus',
};

export const VN_STORY_EPILOGUE = {
  planId: 'plan06_tfe_victoire',
  chapterBadge: 'Épilogue · Café Campus',
  speaker: 'Toute la brigade des LLM',
  closingSpeech:
    "« Bravo ! Tu as compris notre secret : aucune IA ne sait tout faire toute seule. Tu sais désormais choisir le bon modèle au bon moment, sans jamais mettre tes données en danger. »",
};

/**
 * 5 chapitres séquentiels du Visual Novel / Test de connaissances final (Point 4 · Option A)
 */
export const TINDER_KNOWLEDGE_MISSIONS = [
  {
    id: 'mission-test-rgpd',
    pillarLabel: 'Confidentialité & Stage (RGPD)',
    chapterTitle: 'Chapitre 1 · Le secret du rapport de stage',
    avatar: '/images/sare-ai/avatar_fille_pixar.jpg',
    studentLabel: 'Situation 1 · Rapport de stage privé',
    sceneSetup:
      "Tu poses sur la table ton brouillon de rapport de stage rempli de vrais noms (patients, clients, entreprise). Tour à tour, plusieurs profils LLM viennent se présenter à ta table…",
    situation:
      "« Je dois absolument faire relire mon rapport de stage, mais il contient des données privées réelles. Quel modèle IA mérite ma confiance ? »",
    userInnerQuestion:
      "« Si je lui donne mon texte maintenant, est-ce que mes données de stage restent protégées à la HECh ou en Europe… ou partent-elles hors UE ? »",
    hint:
      "💡 Intuition : Cherche l'outil déjà inclus avec ton mail @hech.be (bouclier vert activé), ou les outils européens/suisses qui ne s'entraînent jamais sur tes textes.",
    candidates: ['deepseek', 'grok', 'copilot-hech', 'euria'],
    goodIds: ['copilot-hech', 'euria', 'lumo'],
    llmLines: {
      deepseek:
        "« Bonjour, moi c'est DeepSeek ! Passe-moi ton rapport de stage, je raisonne vite sur de longs dossiers et je suis 100 % gratuit ! »",
      grok:
        "« Salut, c'est Grok ! Balance ton texte, je suis hyper réactif et branché non-stop sur les tendances du moment ! »",
      'copilot-hech':
        "« Bonjour, moi c'est Microsoft Copilot ! Connecte-toi avec ton compte @hech.be : le bouclier vert s'active et tes données de stage restent protégées ! »",
      euria:
        "« Bonjour, je suis Euria ! Hébergé en Suisse sur énergies renouvelables, je garantis zéro entraînement sur tes textes privés ! »",
    },
    recommendedToolId: 'tool-copilot-hech',
    recommendedToolName: 'Microsoft Copilot (HECh 365)',
    llmAskReason:
      "« Avant qu'on commence la relecture : pourquoi me fais-tu confiance à moi plutôt qu'aux autres pour ce rapport de stage ? »",
    justificationQuestion: "Pourquoi ce choix protège-t-il ton rapport de stage ?",
    justificationOptions: [
      {
        id: 'j1_ok',
        text: "Avec mon compte @hech.be (ou un outil suisse comme Euria / Lumo), mes échanges restent protégés (RGPD) et n'entraînent pas l'IA.",
        isCorrect: true,
      },
      {
        id: 'j1_bad1',
        text: "Parce qu'il va chercher des exemples publics de rapports sur les réseaux sociaux.",
        isCorrect: false,
        wrongReason: "Attention : chercher sur les réseaux ne protège pas tes données ! C'est le bouclier institutionnel @hech.be ou l'hébergement suisse RGPD qui te protège.",
      },
      {
        id: 'j1_bad2',
        text: "Parce qu'il coûte 20 € par mois et génère uniquement des images.",
        isCorrect: false,
        wrongReason: "Non : Copilot est inclus gratuitement avec ton compte @hech.be (et Euria / Lumo sont gratuits). Ici, le critère clé est le RGPD !",
      },
    ],
    justificationSummary: "Avec ton compte @hech.be (Copilot) ou Euria / Lumo (Suisse), tes textes confidentiels restent protégés (RGPD).",
    matchMessage:
      "💚 Match RGPD validé ! Avec Microsoft Copilot (@hech.be) ou Euria / Lumo (Suisse), tes données de stage restent confidentielles.",
    missMessages: {
      deepseek:
        "😅 Attention ! DeepSeek est très fort en maths gratuites, mais ses serveurs cloud sont hors UE : jamais de données de stage dedans !",
      grok:
        "😅 Mauvais match ! Grok est relié aux flux du réseau X, pas à un espace confidentiel pour un rapport de stage.",
    },
  },
  {
    id: 'mission-test-syllabus',
    pillarLabel: 'Réviser son syllabus PDF sans hors-sujet',
    chapterTitle: 'Chapitre 2 · La révélation ! (« Tu es une IA ! »)',
    avatar: '/images/sare-ai/avatar_garcon_pixar.jpg',
    studentLabel: 'Situation 2 · Syllabus PDF de 90 pages',
    sceneSetup:
      "Démasqués ! Tu remarques le badge holographique sur leur veste : tous les candidats du Café Campus sont en réalité des intelligences artificielles ! Tu sors alors ton syllabus PDF de 90 pages…",
    situation:
      "« Maintenant que je connais votre secret… je veux réviser MON syllabus PDF de 90 pages sans aucune notion inventée d'Internet. Qui sait rester 100 % fidèle à mon cours ? »",
    userInnerQuestion:
      "« Comment être sûr·e qu'iel ne va pas mélanger le cours de mon prof avec des définitions inventées sur tout le web ? »",
    hint:
      "💡 Intuition : Écarte les chatbots généralistes qui piochent partout sur Internet. Cherche le carnet gratuit de Google qui travaille en vase clos sur TES PDF.",
    candidates: ['chatgpt', 'grok', 'notebooklm'],
    goodIds: ['notebooklm'],
    llmLines: {
      chatgpt:
        "« Coucou, c'est ChatGPT ! Je connais plein de sujets par cœur, je vais te faire une fiche super fluide grâce à ma mémoire générale ! »",
      grok:
        "« Re-salut, c'est Grok ! Pas besoin de lire 90 pages : je te résume ce qui circule en ligne maintenant ! »",
      notebooklm:
        "« Salut, moi c'est NotebookLM ! Glisse simplement ton syllabus PDF : je ferme la porte à Internet et je réponds uniquement d'après le cours de ton prof ! »",
    },
    recommendedToolId: 'tool-notebooklm',
    recommendedToolName: 'NotebookLM (Google)',
    llmAskReason:
      "« Pas mal, tu m'as reconnu·e ! Dis-moi juste : comment NotebookLM évite le hors-sujet à ton examen ? »",
    justificationQuestion: "Pourquoi NotebookLM évite-t-il le hors-sujet à l'examen ?",
    justificationOptions: [
      {
        id: 'j2_ok',
        text: "Il répond uniquement à partir des PDF importés en citant les passages exacts (et peut même générer un podcast audio de révision).",
        isCorrect: true,
      },
      {
        id: 'j2_bad1',
        text: "Il fouille les publications récentes sur X pour compléter mon syllabus.",
        isCorrect: false,
        wrongReason: "Justement pas ! Pour un examen, tu veux rester fidèle au cours du prof, pas piocher sur les réseaux sociaux.",
      },
      {
        id: 'j2_bad2',
        text: "Il répond très vite de mémoire générale sans jamais lire mes fichiers.",
        isCorrect: false,
        wrongReason: "C'est l'inverse : la force de NotebookLM est justement de lire tes PDF et de s'y limiter strictement.",
      },
    ],
    justificationSummary: "NotebookLM travaille exclusivement sur TES documents importés avec citations précises des passages.",
    matchMessage:
      "💚 Match validé ! NotebookLM reste 100 % fidèle à ton syllabus sans rien inventer hors cours.",
    missMessages: {
      chatgpt:
        "😅 Piège fréquent ! ChatGPT risque de mélanger ses connaissances générales avec le cours exact du prof !",
      grok:
        "😅 Pas adapté ! Grok suit l'actualité sur X plutôt que la rigueur de ton syllabus HECh.",
    },
  },
  {
    id: 'mission-test-multimodal',
    pillarLabel: 'Lire une photo de schéma (Multimodal)',
    chapterTitle: 'Chapitre 3 · La photo du tableau impossible',
    avatar: '/images/sare-ai/avatar_fille_pixar.jpg',
    studentLabel: 'Situation 3 · Photo du tableau & schémas',
    sceneSetup:
      "Tu poses ton smartphone sur la table du café : la photo d'un schéma complexe pris à toute vitesse au tableau juste avant la pause.",
    situation:
      "« J'ai pris en photo ce schéma de cours (biologie, agronomie ou économie) : quel modèle IA gratuit sait vraiment lire l'image et me l'expliquer ? »",
    userInnerQuestion:
      "« Est-ce que ce modèle sait vraiment analyser une photo complexe gratuitement, ou se limite-t-il surtout au texte ? »",
    hint:
      "💡 Intuition : Choisis l'assistant de Google reconnu en version gratuite pour décrypter photos de tableaux, graphiques, notes manuscrites et vidéos.",
    candidates: ['euria', 'gemini', 'grok'],
    goodIds: ['gemini'],
    llmLines: {
      euria:
        "« C'est Euria ! Je protège super bien tes textes en Suisse, mais pour analyser des photos complexes, je reste beaucoup plus sobre ! »",
      gemini:
        "« Moi c'est Gemini ! Montre-moi ta photo du tableau : en multimodal gratuit, je lis très bien schémas, notes et vidéos ! »",
      grok:
        "« Toujours Grok ! Je préfère commenter l'actu chaude plutôt que décortiquer ton schéma du cours en détail ! »",
    },
    recommendedToolId: 'tool-gemini',
    recommendedToolName: 'Gemini (Google)',
    llmAskReason:
      "« Un dernier réflexe avant que je décrypte ton schéma : qu'est-ce qui fait de Gemini ton allié ici ? »",
    justificationQuestion: "Qu'est-ce qui fait de Gemini le bon outil pour cette situation ?",
    justificationOptions: [
      {
        id: 'j3_ok',
        text: "Son côté multimodal gratuit : il lit très bien photos de schémas, notes manuscrites et vidéos (sans y mettre de données privées).",
        isCorrect: true,
      },
      {
        id: 'j3_bad1',
        text: "Parce qu'il ne traite que du texte pur et refuse les images.",
        isCorrect: false,
        wrongReason: "À l'envers ! Le multimodal veut justement dire combiner texte, image, photo et vidéo.",
      },
      {
        id: 'j3_bad2',
        text: "Parce que c'est le bouclier suisse de protection des données hospitalières.",
        isCorrect: false,
        wrongReason: "Non, le bouclier suisse c'est Euria / Lumo ! Gemini est très fort en multimodal sur des schémas généraux de cours.",
      },
    ],
    justificationSummary: "Gemini est nativement multimodal en version gratuite : photos de schémas, graphiques et vidéos de cours.",
    matchMessage:
      "💚 Bien joué ! Gemini décrypte gratuitement la photo du schéma étape par étape.",
    missMessages: {
      euria:
        "😅 Euria est top pour le texte et le RGPD suisse, mais bien moins taillé pour analyser des photos complexes de schémas.",
      grok:
        "😅 Pas le bon match : Grok n'est pas l'outil de référence pour décrypter un schéma pédagogique du tableau.",
    },
  },
  {
    id: 'mission-test-math-code',
    pillarLabel: 'Maths, Code & Graphiques (sans données privées)',
    chapterTitle: 'Chapitre 4 · Casse-tête de stats & formules',
    avatar: '/images/sare-ai/avatar_garcon_pixar.jpg',
    studentLabel: 'Situation 4 · Stats, Excel & Code',
    sceneSetup:
      "Un café plus tard, tu sors un exercice de statistiques et une formule Excel qui refuse de fonctionner — 100 % anonyme, sans aucun nom réel.",
    situation:
      "« Cet exercice théorique ne contient aucune donnée personnelle. Quelle IA va me donner l'explication logique et le code les plus propres ? »",
    userInnerQuestion:
      "« Puisqu'il n'y a aucune donnée privée ici, puis-je choisir les spécialistes des maths, graphiques et code… et quelle règle d'or garder ? »",
    hint:
      "💡 Intuition : Sans aucune donnée privée, Claude (schémas, code, raisonnement nuancé) ou DeepSeek (logique/maths gratuit) excellent ici.",
    candidates: ['muse-meta', 'claude', 'deepseek'],
    goodIds: ['claude', 'deepseek', 'qwen', 'zai'],
    llmLines: {
      'muse-meta':
        "« Moi c'est Meta AI ! Je suis surtout doué pour créer des visuels créatifs, moins pour calculer des statistiques ! »",
      claude:
        "« Bonjour, c'est Claude ! Montre-moi ton exercice anonyme : je décortique le raisonnement logique, le code et les graphiques avec précision ! »",
      deepseek:
        "« C'est DeepSeek ! Envoie ton exercice théorique de maths : je déroule toute la démonstration gratuitement étape par étape ! »",
    },
    recommendedToolId: 'tool-claude',
    recommendedToolName: 'Claude (Anthropic)',
    llmAskReason:
      "« Top ! Mais dis-moi avant qu'on résolve cette formule : quelle règle d'or accompagne toujours nos exercices maths & code ? »",
    justificationQuestion: "Quelle règle d'or accompagne ces champions des maths et du code ?",
    justificationOptions: [
      {
        id: 'j4_ok',
        text: "Ne les utiliser que sur des exercices anonymes ou théoriques, sans jamais y coller de données privées ou confidentielles.",
        isCorrect: true,
      },
      {
        id: 'j4_bad1',
        text: "Y copier directement les vrais noms et résultats de patients ou d'élèves.",
        isCorrect: false,
        wrongReason: "Surtout pas ! En version gratuite (USA ou Chine), aucune donnée privée ne doit entrer dans ces outils.",
      },
      {
        id: 'j4_bad2',
        text: "Ne jamais vérifier les calculs ni exécuter les formules proposées.",
        isCorrect: false,
        wrongReason: "Même un très bon modèle peut faire une erreur d'unité ou de parenthèse : vérifie toujours le raisonnement étape par étape !",
      },
    ],
    justificationSummary: "Claude et DeepSeek excellent en logique, stats et code tant que les exercices restent totalement anonymes.",
    matchMessage:
      "💚 Parfait ! Claude et DeepSeek résolvent tes maths et ton code tant que l'exercice reste anonyme.",
    missMessages: {
      'muse-meta':
        "😅 Oups ! Meta AI est fait pour la créativité visuelle sociale, pas pour déboguer des statistiques !",
    },
  },
  {
    id: 'mission-test-sources',
    pillarLabel: 'Chiffres récents & Sources cliquables',
    chapterTitle: 'Chapitre 5 · L’épreuve de vérité du TFE',
    avatar: '/images/sare-ai/avatar_fille_pixar.jpg',
    studentLabel: 'Situation 5 · Sources web vérifiables',
    sceneSetup:
      "Avant de quitter le café, il te reste un dernier défi : trouver des chiffres officiels récents pour ton Travail de Fin d'Études.",
    situation:
      "« Pour mon TFE, je veux les chiffres officiels belges ou européens les plus récents, avec de vrais liens cliquables pour tout vérifier moi-même. Qui choisir ? »",
    userInnerQuestion:
      "« Quel modèle va vraiment chercher sur le web actuel en citant des liens vérifiables… au lieu d'inventer ou de rester coincé dans mes vieux PDF ? »",
    hint:
      "💡 Intuition : Attention, NotebookLM ne va pas sur Internet ! Choisis le 'détective du web' qui place un numéro cliquable derrière chaque phrase.",
    candidates: ['notebooklm', 'perplexity', 'muse-meta'],
    goodIds: ['perplexity', 'mistral'],
    llmLines: {
      notebooklm:
        "« Attention, c'est NotebookLM ! N'oublie pas : je ne lis que les fichiers que tu me donnes, je ne cherche jamais sur Internet ! »",
      perplexity:
        "« Salut, moi c'est Perplexity ! Je cherche les sources officielles récentes sur le web et je place un lien cliquable derrière chaque chiffre ! »",
      'muse-meta':
        "« C'est Meta AI ! Générer des images oui, mais vérifier des chiffres scientifiques pour un TFE, ce n'est pas mon domaine ! »",
    },
    recommendedToolId: 'tool-perplexity',
    recommendedToolName: 'Perplexity',
    llmAskReason:
      "« Dernier quiz avant la fin du rendez-vous : même avec mes liens cliquables, quel réflexe dois-tu garder ? »",
    justificationQuestion: "Quel réflexe critique garder même lorsque Perplexity affiche des liens ?",
    justificationOptions: [
      {
        id: 'j5_ok',
        text: "Cliquer sur les liens pour vérifier la fiabilité de la source (site officiel, étude, média sérieux) avant de la citer dans mon TFE.",
        isCorrect: true,
      },
      {
        id: 'j5_bad1',
        text: "Recopier les chiffres directement sans jamais ouvrir les liens cités.",
        isCorrect: false,
        wrongReason: "Piège classique ! Un lien cliquable peut pointer vers un vieux blog ou un forum : il faut toujours évaluer la source.",
      },
      {
        id: 'j5_bad2',
        text: "Lui envoyer mes fichiers médicaux privés pour qu'il cherche des sources.",
        isCorrect: false,
        wrongReason: "Perplexity est un moteur de recherche web pour des faits publics, jamais un coffre-fort pour données privées.",
      },
    ],
    justificationSummary: "Perplexity cite ses liens web cliquables ; il faut toujours ouvrir les sources pour contrôler leur fiabilité.",
    matchMessage:
      "💚 Ultime match validé ! Perplexity fournit les liens directs, et tu gardes l'œil critique sur chaque source.",
    missMessages: {
      notebooklm:
        "😅 Attention au piège ! NotebookLM ne va PAS sur le web : il ne lit que les PDF que tu lui donnes.",
      'muse-meta':
        "😅 Mauvais rencard : Meta AI n'est pas conçu pour la recherche documentaire sourcée.",
    },
  },
];

const SPECIFIC_MISS_VOICE_KEYS = new Set([
  '0_deepseek',
  '0_grok',
  '1_chatgpt',
  '1_grok',
  '2_euria',
  '2_grok',
  '3_muse-meta',
  '4_notebooklm',
  '4_muse-meta',
]);

/**
 * Résout l'URL de la voix neurale Edge-TTS correspondant au locuteur et au genre choisi.
 */
export function getTinderVnVoiceUrl(kind, { mIdx = 0, candidateId = '', userGender = 'girl', targetGender = 'boy' } = {}) {
  switch (kind) {
    case 'prologue':
      return `/audio/voices/tinder_vn/prologue_${targetGender}.mp3`;
    case 'prologue_thought':
      return `/audio/voices/tinder_vn/prologue_thought_${userGender}.mp3`;
    case 'thought':
      return `/audio/voices/tinder_vn/thought_${mIdx}_${userGender}.mp3`;
    case 'line':
      return `/audio/voices/tinder_vn/line_${mIdx}_${candidateId}_${targetGender}.mp3`;
    case 'rgpd':
      return `/audio/voices/tinder_vn/rgpd_${candidateId}_${targetGender}.mp3`;
    case 'justify':
      return `/audio/voices/tinder_vn/justify_${mIdx}_${targetGender}.mp3`;
    case 'match':
      return `/audio/voices/tinder_vn/match_${mIdx}_${targetGender}.mp3`;
    case 'miss': {
      const key = `${mIdx}_${candidateId}`;
      return SPECIFIC_MISS_VOICE_KEYS.has(key)
        ? `/audio/voices/tinder_vn/miss_${key}_${targetGender}.mp3`
        : `/audio/voices/tinder_vn/miss_generic_${targetGender}.mp3`;
    }
    case 'epilogue':
      return `/audio/voices/tinder_vn/epilogue_${targetGender}.mp3`;
    default:
      return null;
  }
}
