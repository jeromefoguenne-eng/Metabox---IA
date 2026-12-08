/**
 * Données pédagogiques officielles — Parcours SARE (HECh)
 * « L'IA au service de ma réussite étudiante »
 * Basé sur Structure_projet_Petite_Reussite_corrigee.docx
 * - Thématiques 1 à 3 : prévues pour Valérie (intégrées dans le GPS global)
 * - Thématiques 4 à 8 : complètes selon la structure en 5 étapes
 */

export const URGENCY_FILTERS = [
  { id: 'all', label: 'Toutes les thématiques (8)', icon: 'LayoutGrid', moduleIds: [1, 2, 3, 4, 5, 6, 7, 8] },
  { id: 'exam', label: "J'ai un examen bientôt", icon: 'Flame', moduleIds: [1, 2, 3, 6] },
  { id: 'paper', label: "J'ai un travail à rendre", icon: 'FileText', moduleIds: [5, 7, 8] },
  { id: 'beginner', label: "Je débute avec l'IA", icon: 'Compass', moduleIds: [4, 8] },
];

export const VERIF_CHECKLIST = [
  { letter: 'V', title: 'Vérifier les faits et sources', desc: 'Croise toujours les chiffres, dates et citations avec ton syllabus ou Google Scholar.' },
  { letter: 'É', title: 'Évaluer la cohérence', desc: 'Le raisonnement répond-il vraiment à la consigne exacte de ton enseignant ?' },
  { letter: 'R', title: 'Repérer les biais et généralités', desc: "Supprime les phrases creuses et vérifie qu'aucun point de vue important n'est oublié." },
  { letter: 'I', title: 'Intégrer ta touche personnelle', desc: 'Reformule avec tes mots, ajoute tes exemples de cours, de stage ou ton analyse critique.' },
  { letter: 'F', title: 'Formuler une transparence académique', desc: "Déclare clairement ton usage de l'IA selon les consignes de la HECh." },
];

export const SARE_AI_MODULES = [
  // =========================================================================
  // THÉMATIQUES 1 À 3 — CONFIÉES À VALÉRIE (PRÉSENTES DANS LE GPS GLOBAL)
  // =========================================================================
  {
    id: 1,
    slug: 'synthese-syllabus',
    image: '/images/sare-ai/theme_1_synthese.jpg',
    status: 'coming_soon',
    owner: 'Valérie',
    duration: '8 min',
    accent: 'blue',
    badgeName: 'Architecte de Synthèse',
    shortTitle: 'Identifier & synthétiser mon syllabus',
    problemTitle: "J'éprouve des difficultés à identifier ce qu'il faut étudier et à transformer mon syllabus en synthèse.",
    summary: "Utiliser l'IA pour repérer les éléments à comprendre et à mémoriser, produire une synthèse cohérente et créer des fiches de révision.",
  },
  {
    id: 2,
    slug: 'comprendre-cours',
    image: '/images/sare-ai/theme_2_comprendre.jpg',
    status: 'coming_soon',
    owner: 'Valérie',
    duration: '8 min',
    accent: 'teal',
    badgeName: 'Décodeur de Notions',
    shortTitle: 'Comprendre mes cours en profondeur',
    problemTitle: "J'éprouve des difficultés à comprendre mes cours.",
    summary: "Utiliser l'IA pour vérifier ma compréhension, reformuler les notions difficiles et m'entraîner à répondre sans tout apprendre par cœur.",
  },
  {
    id: 3,
    slug: 'memoriser-par-coeur',
    image: '/images/sare-ai/theme_3_memoriser.jpg',
    status: 'coming_soon',
    owner: 'Valérie',
    duration: '8 min',
    accent: 'emerald',
    badgeName: 'Champion de la Mémoire',
    shortTitle: 'Mémoriser ce quil faut retenir',
    problemTitle: "J'éprouve des difficultés à mémoriser ce qu'il faut apprendre par cœur.",
    summary: "Transformer les éléments à mémoriser en supports d'entraînement : questions-réponses, cartes mémoire, moyens mnémotechniques et quiz.",
  },

  // =========================================================================
  // THÉMATIQUE 4 — CHOISIR QUELLE IA UTILISER
  // =========================================================================
  {
    id: 4,
    slug: 'choisir-ia',
    image: '/images/sare-ai/theme_4_choisir_ia.jpg',
    status: 'ready',
    duration: '7 min',
    accent: 'purple',
    badgeName: "Pilote d'IA",
    shortTitle: 'Choisir la bonne IA gratuite',
    problemTitle: "J'éprouve des difficultés à choisir quelle IA utiliser.",
    summary: "Découvrir les principales IA accessibles gratuitement, comprendre leurs spécialités et choisir l'outil adapté à mon besoin.",
    sareTip: "Il n'existe pas une seule IA « meilleure que les autres » : choisis ton outil comme tu choisis un outil dans une trousse (surligneur, dictionnaire ou calculatrice).",
    step1: {
      headline: "Tu te reconnais dans l'une de ces situations ?",
      situations: [
        "Tout le monde parle de ChatGPT, Claude, Gemini, Perplexity ou NotebookLM… et je ne sais pas par où commencer.",
        "J'ai peur de devoir payer un abonnement cher alors que je suis étudiant.",
        "J'ai demandé un résumé de mon cours à une IA et elle a inventé des notions qui n'étaient pas dans mon syllabus.",
      ],
      takeaway: "Choisir la mauvaise IA te fait perdre du temps et augmente le risque d'erreurs. En 5 minutes, tu vas connaître les 6 outils gratuits essentiels et quand utiliser chacun.",
    },
    step2: {
      headline: "Ce que l'IA peut faire pour t'aider (selon sa famille)",
      canDo: [
        { title: "Travailler uniquement sur TES cours", desc: "Des outils spécialisés (comme NotebookLM) lisent uniquement tes PDF et ne vont pas inventer hors programme." },
        { title: "Dialoguer, expliquer et structurer", desc: "Les assistants conversationnels (ChatGPT, Claude, Mistral, Gemini) t'aident à comprendre, planifier et reformuler." },
        { title: "Chercher sur le web avec des sources", desc: "Les moteurs de recherche IA (Perplexity) citent des liens cliquables pour vérifier chaque affirmation." },
      ],
      limits: [
        "Aucune IA ne remplace ton esprit critique ni la présence au cours.",
        "Utiliser un chatbot classique pour chercher des études scientifiques sans vérification expose aux « hallucinations » (fausses sources inventées).",
      ],
    },
    step3: {
      headline: "Les 6 IA gratuites incontournables à la HECh",
      tools: [
        {
          id: 'tool-notebooklm',
          name: 'NotebookLM (Google)',
          pricing: '100 % Gratuit',
          category: 'Mes cours & PDF',
          strength: "Répond uniquement à partir de TES syllabus, notes et PDF importés (quasi zéro invention hors cours) + crée des podcasts audio de révision.",
          limit: "Ne cherche pas de nouvelles infos sur le web : il faut lui fournir tes propres fichiers.",
          url: 'https://notebooklm.google.com/',
        },
        {
          id: 'tool-perplexity',
          name: 'Perplexity',
          pricing: 'Gratuit (compte optionnel)',
          category: 'Recherche sourcée',
          strength: "Explore le web en temps réel et affiche des numéros de sources cliquables derrière chaque phrase.",
          limit: "Les sources web trouvées doivent quand même être évaluées (un blog n'est pas un article scientifique).",
          url: 'https://www.perplexity.ai/',
        },
        {
          id: 'tool-claude',
          name: 'Claude (Anthropic)',
          pricing: 'Gratuit (quota quotidien)',
          category: 'Rédaction & Analyse',
          strength: "Très nuancé en français, excellent pour analyser un long document, structurer un plan et corriger ton style.",
          limit: "Limite de messages en version gratuite sur les très longues conversations.",
          url: 'https://claude.ai/',
        },
        {
          id: 'tool-chatgpt',
          name: 'ChatGPT (OpenAI)',
          pricing: 'Gratuit (compte)',
          category: 'Polyvalent & Oral',
          strength: "Très polyvalent : explications simples, entraînement oral sur smartphone, création de quiz et aide à l'organisation.",
          limit: "Peut paraître très sûr de lui même quand il se trompe : toujours vérifier les faits précis.",
          url: 'https://chatgpt.com/',
        },
        {
          id: 'tool-mistral',
          name: 'Le Chat (Mistral AI)',
          pricing: 'Gratuit',
          category: 'Alternative européenne',
          strength: "IA française très rapide, excellente en français, avec recherche web intégrée et approche plus respectueuse du RGPD.",
          limit: "Un peu moins connue pour les fonctionnalités multimodales complexes.",
          url: 'https://chat.mistral.ai/',
        },
        {
          id: 'tool-gemini',
          name: 'Gemini (Google)',
          pricing: 'Gratuit',
          category: 'Écosystème Google',
          strength: "S'intègre facilement avec Google Docs, Drive et peut résumer des vidéos YouTube éducatives.",
          limit: "Attention à bien désactiver l'historique si tu ne veux pas que tes prompts servent à l'entraînement.",
          url: 'https://gemini.google.com/',
        },
      ],
    },
    step4: {
      headline: "Le bon réflexe avant d'écrire ton prompt",
      badPrompt: "Aide-moi pour mon examen de psychologie.",
      badWhy: "Trop vague : tu ne précises ni l'outil adapté, ni ton niveau, ni ce que tu attends vraiment.",
      goodPrompt: "Agis comme un tuteur universitaire. Voici ma tâche : [préparer une fiche sur la mémoire]. Dis-moi en 3 étapes comment travailler efficacement sans faire le travail à ma place, et signale-moi les pièges fréquents à éviter.",
      goodIngredients: ['Rôle clair (tuteur)', 'Tâche précise', 'Format court (3 étapes)', 'Posture active'],
      interactivePrompts: [
        {
          id: 'prompt-4-meta',
          title: "Choisir la bonne stratégie d'aide",
          template: "Agis comme un conseiller pédagogique du SARE. Je suis étudiant en {filiere} et je dois {tache}. Propose-moi en 3 points comment utiliser l'IA intelligemment pour m'aider sans faire le travail à ma place.",
          fields: [
            { key: 'filiere', label: 'Ma filière', placeholder: 'ex: Bachelier Éducateur / Comptabilité / Agronomie', defaultValue: 'Bachelier (HECh)' },
            { key: 'tache', label: 'Ma tâche', placeholder: 'ex: réviser un syllabus de 60 pages', defaultValue: 'préparer mon examen de psychologie' },
          ],
        },
      ],
    },
    step5: {
      challengeId: 'match-ia',
      title: 'Défi pratique : Le Match des IA',
      subtitle: '4 situations étudiantes express : associe chaque besoin au bon outil gratuit !',
    },
  },

  // =========================================================================
  // THÉMATIQUE 5 — RÉALISER MES RECHERCHES
  // =========================================================================
  {
    id: 5,
    slug: 'realiser-recherches',
    image: '/images/sare-ai/theme_5_recherches.jpg',
    status: 'ready',
    duration: '8 min',
    accent: 'orange',
    badgeName: 'Détective des Sources',
    shortTitle: 'Trouver & comparer des sources fiables',
    problemTitle: "J'éprouve des difficultés à réaliser mes recherches.",
    summary: "Explorer un sujet, trouver des infos fiables, identifier des publications scientifiques, comparer des résultats et exploiter des sources pertinentes.",
    sareTip: "Règle d'or en Haute École : ne cite JAMAIS une source que tu n'as pas ouverte et vérifiée toi-même. Une IA généraliste peut inventer un titre d'article qui semble 100 % vrai !",
    step1: {
      headline: "Pourquoi les recherches bloquent souvent ?",
      situations: [
        "Je tape une phrase entière dans Google et je tombe surtout sur des blogs commerciaux ou Wikipédia.",
        "Mon enseignant exige des « sources scientifiques fiables », mais je ne sais pas quels mots-clés chercher (surtout en anglais).",
        "J'ai téléchargé 5 articles longs et je n'arrive pas à les comparer ni à voir ce qui est vraiment utile pour ma problématique.",
      ],
      takeaway: "L'IA ne remplace pas la bibliothèque ni ton jugement, mais les bons outils gratuits te font gagner des heures pour explorer, traduire les mots-clés et comparer tes lectures.",
    },
    step2: {
      headline: "Comment l'IA booste ta démarche de recherche",
      canDo: [
        { title: "Cartographier un sujet neuf", desc: "Trouver rapidement les concepts clés, les auteurs majeurs et les mots-clés en français + anglais académique." },
        { title: "Repérer de vraies publications scientifiques", desc: "Interroger des bases d'articles évalués par les pairs (Consensus, Elicit, Google Scholar) plutôt que le web au hasard." },
        { title: "Comparer plusieurs articles PDF", desc: "Importer tes PDF fiables dans NotebookLM pour dresser un tableau comparatif (méthodes, résultats, limites)." },
      ],
      limits: [
        "Un chatbot classique (sans accès à une base scientifique) invente régulièrement des auteurs, dates ou revues inexistants.",
        "Toujours ouvrir le PDF ou le DOI original pour vérifier que l'étude dit bien ce que l'IA résume.",
      ],
    },
    step3: {
      headline: "Ta trousse gratuite de recherche fiable",
      tools: [
        {
          id: 'tool-perplexity-res',
          name: 'Perplexity (Mode Academic)',
          pricing: 'Gratuit',
          category: 'Exploration sourcée',
          strength: "Active le filtre « Academic » pour orienter les recherches vers des publications universitaires avec liens directs.",
          limit: "Vérifie toujours l'année et la qualité de la revue en cliquant sur la source.",
          url: 'https://www.perplexity.ai/',
        },
        {
          id: 'tool-consensus',
          name: 'Consensus',
          pricing: 'Gratuit (version de base)',
          category: 'Articles scientifiques',
          strength: "Moteur IA qui cherche uniquement dans des articles scientifiques évalués par les pairs et indique le consensus scientifique.",
          limit: "Majoritairement basé sur des publications en anglais (demande à l'IA de traduire tes mots-clés !).",
          url: 'https://consensus.app/',
        },
        {
          id: 'tool-elicit',
          name: 'Elicit',
          pricing: 'Freemium gratuit',
          category: 'Tableau comparatif',
          strength: "Affiche les études trouvées sous forme de tableau (échantillon, méthode, résultats principaux).",
          limit: "Crédits gratuits limités : réserve-le pour tes recherches principales de TFE ou gros travaux.",
          url: 'https://elicit.com/',
        },
        {
          id: 'tool-scholar',
          name: 'Google Scholar + NotebookLM',
          pricing: '100 % Gratuit',
          category: 'Duo gagnant',
          strength: "Trouve tes PDF sur Google Scholar (ou Cairn / bibliothèque HECh), puis importe-les dans NotebookLM pour les analyser sans hallucination.",
          limit: "Certains articles récents sont payants : utilise l'accès bibliothèque de la HECh ou le filtre PDF ouvert.",
          url: 'https://scholar.google.com/',
        },
      ],
    },
    step4: {
      headline: "Formuler des requêtes de recherche efficaces",
      badPrompt: "Donne-moi 5 articles scientifiques sur le stress étudiant avec les références APA.",
      badWhy: "Dans un chatbot classique, cette demande provoque presque toujours des références inventées ou des dates fausses.",
      goodPrompt: "Je prépare une recherche de niveau bachelier sur [le stress des étudiants en blocus]. Donne-moi : 1) 8 mots-clés en français et en anglais pour Google Scholar, 2) 3 sous-questions de recherche précises, 3) les critères pour reconnaître une étude fiable sur ce sujet.",
      goodIngredients: ['Niveau académique', 'Mots-clés bilingues', 'Angles de problématique', 'Zéro référence inventée'],
      interactivePrompts: [
        {
          id: 'prompt-5-keywords',
          title: "Générer mes mots-clés bilingues & angles de recherche",
          template: "Je réalise une recherche de niveau bachelier en {discipline} sur le sujet : « {sujet} ». Propose-moi : 1) 8 mots-clés précis en français et en anglais pour chercher sur Google Scholar ou Consensus, 2) 3 angles de problématique intéressants, 3) 2 pièges ou idées reçues à vérifier scientifiquement.",
          fields: [
            { key: 'discipline', label: 'Ma discipline', placeholder: 'ex: Sciences de la santé / Pédagogie / Gestion', defaultValue: 'Pédagogie' },
            { key: 'sujet', label: 'Mon sujet de recherche', placeholder: 'ex: impact des écrans sur le sommeil', defaultValue: "l'impact du sommeil sur la réussite en blocus" },
          ],
        },
        {
          id: 'prompt-5-compare',
          title: "Comparer mes sources importées (à utiliser dans NotebookLM)",
          template: "En te basant UNIQUEMENT sur les {nb} documents que je viens d'importer, crée un tableau comparatif avec 4 colonnes : Auteur & Année, Question étudiée, Résultat principal, Limite ou nuance. Cite le numéro de page pour chaque information.",
          fields: [
            { key: 'nb', label: 'Nombre de PDF importés', placeholder: 'ex: 3', defaultValue: '3' },
          ],
        },
      ],
    },
    step5: {
      challengeId: 'detective-sources',
      title: 'Défi pratique : Détective des Sources',
      subtitle: 'Repère quelle source est fiable, laquelle est fragile et laquelle a été inventée par une IA !',
    },
  },

  // =========================================================================
  // THÉMATIQUE 6 — ORGANISER MON TEMPS DE TRAVAIL
  // =========================================================================
  {
    id: 6,
    slug: 'organiser-temps',
    image: '/images/sare-ai/theme_6_temps.jpg',
    status: 'ready',
    duration: '8 min',
    accent: 'emerald',
    badgeName: 'Maître du Temps',
    shortTitle: 'Planifier mes études & vaincre la procrastination',
    problemTitle: "J'éprouve des difficultés à organiser mon temps de travail.",
    summary: "Planifier mes études, découper mes tâches, gérer mon temps, définir mes priorités et respecter mes échéances sans m'épuiser.",
    sareTip: "Un bon planning n'est pas un planning rempli à 100 % : garde toujours 20 % de marge tampon pour les imprévus et le repos, sinon tu l'abandonneras dès le 3e jour !",
    step1: {
      headline: "Quand le temps t'échappe…",
      situations: [
        "J'ai plusieurs examens et travaux qui tombent la même semaine : je ne sais pas par quoi commencer, alors je procrastine.",
        "Je prévois des journées de 10 heures d'étude non-stop… que je n'arrive jamais à tenir.",
        "Une grosse tâche comme « Rédiger mon rapport de stage » me semble tellement énorme que je la repousse jusqu'à la veille.",
      ],
      takeaway: "L'organisation n'est pas un don inné : c'est une méthode. L'IA peut agir comme un coach personnel qui découpe tes montagnes en petites marches réalisables.",
    },
    step2: {
      headline: "Ce que l'IA peut faire pour ton organisation",
      canDo: [
        { title: "Découper une grosse tâche en micro-étapes", desc: "Transformer « Étudier le cours de droit » en 6 missions concrètes de 25 à 45 minutes." },
        { title: "Bâtir un rétroplanning réaliste", desc: "Répartir tes révisions en tenant compte de tes cours, ton job étudiant, tes trajets, ton sport et ton sommeil." },
        { title: "Hiérarchiser tes priorités", desc: "Classer ce qui est urgent, important ou à gros coefficient ECTS pour étudier au bon moment." },
      ],
      limits: [
        "L'IA ne connaît pas ton niveau de fatigue réel : ajuste ton planning chaque dimanche soir en 5 minutes.",
        "Ne laisse pas l'IA créer un planning inhumain sans pauses : impose-lui toujours des créneaux de respiration.",
      ],
    },
    step3: {
      headline: "Les meilleurs outils gratuits pour t'organiser",
      tools: [
        {
          id: 'tool-goblin',
          name: 'Goblin.tools (Magic ToDo)',
          pricing: '100 % Gratuit (sans compte)',
          category: 'Anti-procrastination',
          strength: "Tu tapes une tâche angoissante et tu cliques sur la baguette magique : l'outil la découpe instantanément en toutes petites étapes faciles à démarrer !",
          limit: "Ne remplace pas un calendrier complet : c'est un déclencheur d'action génial pour se lancer.",
          url: 'https://goblin.tools/',
        },
        {
          id: 'tool-chatgpt-plan',
          name: 'ChatGPT / Claude / Mistral',
          pricing: 'Gratuit',
          category: 'Rétroplanning sur mesure',
          strength: "Crée ton planning semaine par semaine en tableau et peut même générer un fichier .ics à importer en 1 clic dans Google Agenda !",
          limit: "Donne-lui tes vraies contraintes (job, trajets, pauses) pour obtenir un planning réaliste.",
          url: 'https://chat.mistral.ai/',
        },
        {
          id: 'tool-notion',
          name: 'Notion (Éducation) / Google Agenda',
          pricing: 'Gratuit pour étudiants',
          category: 'Suivi & Échéances',
          strength: "Centralise toutes tes dates d'examens et de remises avec rappels automatiques sur ton smartphone.",
          limit: "Ne passe pas 3 heures à décorer ton tableau : reste simple et efficace !",
          url: 'https://www.notion.so/product/notion-for-education',
        },
      ],
    },
    step4: {
      headline: "Les prompts qui transforment ton blocus",
      badPrompt: "Fais-moi un planning de révision pour mes examens.",
      badWhy: "Sans tes dates, ton temps libre réel ni tes matières difficiles, l'IA va générer un planning générique impossible à suivre.",
      goodPrompt: "Agis comme un coach d'organisation universitaire bienveillant. Mes examens : [Droit le 14/01 (difficile), Compta le 18/01 (moyen)]. Je peux étudier [4h/jour] sauf le [mercredi soir]. Alterne blocs de 45 min + 10 min de pause et garde 20 % de marge tampon. Présente le planning en tableau.",
      goodIngredients: ['Dates & difficultés réelles', 'Contraintes personnelles', 'Pauses imposées', 'Marge tampon 20 %'],
      interactivePrompts: [
        {
          id: 'prompt-6-retroplanning',
          title: "Créer mon rétroplanning réaliste",
          template: "Agis comme un coach d'organisation universitaire bienveillant. Voici mes prochaines échéances : {echeances}. Je dispose d'environ {heures} heures par jour pour travailler, mais je suis indisponible : {indispo}. Construis un rétroplanning réaliste en tableau avec des sessions de 45 min + 10 min de pause, en gardant 20 % de temps libre pour les imprévus.",
          fields: [
            { key: 'echeances', label: 'Mes examens / travaux + dates', placeholder: 'ex: Psycho le 12/01 (dur), Anglais le 16/01', defaultValue: 'Examen de Psycho le 12/01 (difficile) et Travail de Métho le 15/01' },
            { key: 'heures', label: 'Heures dispo / jour', placeholder: 'ex: 4', defaultValue: '4' },
            { key: 'indispo', label: 'Mes indisponibilités', placeholder: 'ex: job samedi matin et sport mardi soir', defaultValue: 'job étudiant le samedi matin' },
          ],
        },
        {
          id: 'prompt-6-micro',
          title: "Débloquer une tâche que je repousse",
          template: "Je procrastine sur cette tâche : « {tache} ». Découpe-la en 5 micro-actions très concrètes de maximum 15 minutes chacune. La toute première étape doit être ultra-facile (moins de 5 minutes) pour m'aider à démarrer sans stress.",
          fields: [
            { key: 'tache', label: 'La tâche qui me bloque', placeholder: 'ex: commencer mon rapport de stage', defaultValue: 'commencer mon rapport de stage' },
          ],
        },
      ],
    },
    step5: {
      challengeId: 'blocus-express',
      title: 'Défi pratique : Mission Blocus Express',
      subtitle: 'Génère ton plan de bataille et repère les 2 erreurs cachées dans un planning piégé !',
    },
  },

  // =========================================================================
  // THÉMATIQUE 7 — RÉALISER MES TRAVAUX
  // =========================================================================
  {
    id: 7,
    slug: 'realiser-travaux',
    image: '/images/sare-ai/theme_7_travaux.jpg',
    status: 'ready',
    duration: '9 min',
    accent: 'rose',
    badgeName: 'Auteur Augmenté',
    shortTitle: 'Structurer, rédiger & présenter mes travaux',
    problemTitle: "J'éprouve des difficultés à réaliser mes travaux.",
    summary: "Trouver des idées, construire un plan, structurer mes écrits, corriger mes fautes et concevoir des présentations visuelles claires.",
    sareTip: "Utilise l'IA comme un co-pilote ou un relecteur exigeant, jamais comme un nègre littéraire : si tu ne comprends pas une phrase, ne la mets pas dans ton travail !",
    step1: {
      headline: "Le syndrome de la page blanche et des slides surchargées",
      situations: [
        "Je reste bloqué devant mon document Word vide sans savoir comment structurer mon introduction et mes parties.",
        "J'ai de bonnes idées mais mes phrases sont maladroites, répétitives ou contiennent des fautes d'orthographe.",
        "Je dois présenter mon travail à l'oral et mes diapositives ressemblent à des pavés de texte illisibles.",
      ],
      takeaway: "Bien utilisée, l'IA t'aide à démarrer plus vite, à clarifier tes propres idées et à soigner la forme tout en restant 100 % auteur de ton travail.",
    },
    step2: {
      headline: "Comment l'IA t'accompagne à chaque étape d'un travail",
      canDo: [
        { title: "Brainstorming & Plan structuré", desc: "Explorer plusieurs angles possibles et bâtir un squelette cohérent (intro, parties équilibrées, transitions, conclusion)." },
        { title: "Relecture pédagogique de TON brouillon", desc: "Corriger l'orthographe, repérer les phrases trop longues et t'expliquer comment améliorer la clarté." },
        { title: "Supports de présentation visuels", desc: "Transformer tes idées clés en structure de diapos aérées et en schémas compréhensibles en 3 secondes." },
      ],
      limits: [
        "Demander « Rédige mon travail » est du plagiat académique, produit un style creux facilement repérable par les profs et ne te prépare pas à la défense orale.",
        "Tu restes responsable de chaque idée, chaque exemple et chaque référence.",
      ],
    },
    step3: {
      headline: "Tes outils gratuits de la page blanche à la présentation",
      tools: [
        {
          id: 'tool-claude-write',
          name: 'Claude / ChatGPT / Mistral',
          pricing: 'Gratuit',
          category: 'Plan & Relecture critique',
          strength: "Idéal pour challenger ton plan, poser des questions qui affinent ton sujet et relire ton brouillon sans effacer ta voix.",
          limit: "Interdis-lui explicitement de rédiger à ta place dans ton prompt !",
          url: 'https://claude.ai/',
        },
        {
          id: 'tool-languagetool',
          name: 'LanguageTool',
          pricing: 'Gratuit (extension + web)',
          category: 'Correction orthographique',
          strength: "Corrige orthographe, grammaire, accords et ponctuation en français en expliquant la règle de chaque faute.",
          limit: "La version gratuite limite la taille de texte par collage (procède partie par partie).",
          url: 'https://languagetool.org/fr',
        },
        {
          id: 'tool-napkin',
          name: 'Napkin AI',
          pricing: 'Gratuit (version Starter)',
          category: 'Schémas & Visuels',
          strength: "Colle un paragraphe de ton travail : il génère instantanément des schémas propres et modifiables pour illustrer tes slides.",
          limit: "Pense à relire le texte dans le schéma généré pour garder exactement tes termes de cours.",
          url: 'https://www.napkin.ai/',
        },
        {
          id: 'tool-canva-gamma',
          name: 'Canva / Gamma',
          pricing: 'Gratuit / Freemium',
          category: 'Présentations',
          strength: "Aide à mettre en page des diapositives modernes, lisibles et équilibrées en quelques minutes.",
          limit: "Règle d'or orale : maximum 30 mots par slide et 1 idée forte par diapo !",
          url: 'https://www.canva.com/',
        },
      ],
    },
    step4: {
      headline: "Passer de « Fais-le » ❌ à « Aide-moi à progresser » ✅",
      badPrompt: "Écris-moi un travail de 4 pages sur le harcèlement scolaire.",
      badWhy: "C'est du copier-coller passif : texte générique, risque de sanction pour fraude, et aucune maîtrise pour l'oral.",
      goodPrompt: "Je dois réaliser un travail sur [le harcèlement scolaire] avec la consigne : [analyser 2 pistes de prévention]. Ne rédige PAS le texte. Propose-moi 2 plans détaillés en 3 parties et pose-moi 3 questions pour m'aider à choisir mon propre angle.",
      goodIngredients: ['Interdiction de rédiger', 'Consigne exacte du prof', '2 options de plan', 'Questions qui font réfléchir'],
      interactivePrompts: [
        {
          id: 'prompt-7-plan',
          title: "Construire un plan sans tricher",
          template: "Je dois réaliser un travail académique sur « {sujet} ». Voici la consigne exacte de mon enseignant : « {consigne} ». Ne rédige PAS le travail à ma place. Propose-moi 2 structures de plan équilibrées (introduction, 3 parties, conclusion) et 3 questions pour m'aider à personnaliser mon approche.",
          fields: [
            { key: 'sujet', label: 'Sujet du travail', placeholder: 'ex: la transition écologique en PME', defaultValue: 'la prévention du décrochage scolaire' },
            { key: 'consigne', label: 'Consigne du prof', placeholder: 'ex: comparer 2 dispositifs en 5 pages', defaultValue: 'analyser 2 dispositifs concrets en 5 pages' },
          ],
        },
        {
          id: 'prompt-7-review',
          title: "Faire relire MON brouillon pour m'améliorer",
          template: "Agis comme un relecteur bienveillant et exigeant. Voici un paragraphe que j'ai rédigé moi-même pour mon travail sur {sujet} : « [COLLER MON PARAGRAPHE ICI] ». Ne réécris pas tout à ma place : 1) signale les fautes d'orthographe/syntaxe, 2) identifie les phrases trop longues ou floues, 3) donne-moi 3 conseils précis pour gagner en clarté.",
          fields: [
            { key: 'sujet', label: 'Thème de mon travail', placeholder: 'ex: mon rapport de stage', defaultValue: 'mon rapport de stage' },
          ],
        },
      ],
    },
    step5: {
      challengeId: 'brouillon-pro',
      title: 'Défi pratique : Du Brouillon au Travail Pro',
      subtitle: 'Répare un mauvais prompt en 3 briques puis choisis la diapositive la plus efficace pour un oral !',
    },
  },

  // =========================================================================
  // THÉMATIQUE 8 — ÉVALUER LES PRODUCTIONS & COMPRENDRE LES ENJEUX
  // =========================================================================
  {
    id: 8,
    slug: 'evaluer-enjeux',
    image: '/images/sare-ai/theme_8_evaluer_ia.jpg',
    status: 'ready',
    duration: '10 min',
    accent: 'indigo',
    badgeName: 'Esprit Critique IA',
    shortTitle: "Vérifier l'IA & maîtriser les enjeux",
    problemTitle: "J'éprouve des difficultés à évaluer les productions de l'IA et à comprendre les enjeux liés à son utilisation.",
    summary: "Contrôler l'exactitude et la qualité scientifique des réponses de l'IA, apporter ma contribution personnelle et comprendre les enjeux éthiques, RGPD, écologiques et sociaux.",
    sareTip: "Une IA écrit avec beaucoup d'assurance, même lorsqu'elle a totalement tort. Ton esprit critique est ta vraie valeur ajoutée de futur diplômé !",
    step1: {
      headline: "Pourquoi le piège de l'IA est si subtil ?",
      situations: [
        "La réponse de l'IA est tellement fluide et bien écrite que j'ai tendance à la croire sur parole sans vérifier.",
        "Je ne sais pas exactement ce qui est autorisé ou considéré comme du plagiat dans mes travaux à la HECh.",
        "On me parle de données personnelles (RGPD), d'empreinte écologique et d'enjeux sociaux de l'IA, mais tout reste un peu flou.",
      ],
      takeaway: "Maîtriser l'IA dans l'enseignement supérieur, ce n'est pas seulement savoir prompter : c'est savoir contrôler, personnaliser et décider quand il vaut mieux NE PAS l'utiliser.",
    },
    step2: {
      headline: "La méthode V.E.R.I.F. & les 5 grands enjeux à connaître",
      canDo: [
        { title: "Méthode V.E.R.I.F. avant chaque remise", desc: "Vérifier les faits · Évaluer la cohérence · Repérer les biais · Intégrer ta touche personnelle · Formuler ta transparence." },
        { title: "Protéger les données (RGPD)", desc: "Ne jamais copier-coller de noms réels de patients, d'élèves, de clients d'entreprise ou de documents confidentiels de stage." },
        { title: "Adopter la sobriété numérique", desc: "Une requête IA consomme nettement plus d'énergie et d'eau qu'une recherche classique : garde l'IA pour les tâches où elle apporte une vraie valeur." },
        { title: "Comprendre les enjeux humains & sociaux", desc: "Droits d'auteur, biais culturels des données d'entraînement, travailleurs cachés de la donnée et importance de garder un effort cognitif personnel pour vraiment apprendre." },
      ],
      limits: [
        "L'IA est un modèle statistique : elle prédit des mots plausibles, elle ne « comprend » pas la réalité.",
        "Remettre un texte généré sans contrôle ni déclaration engage ta responsabilité académique.",
      ],
    },
    step3: {
      headline: "Tes outils de vérification & de recul critique",
      tools: [
        {
          id: 'tool-verif-grid',
          name: 'Grille V.E.R.I.F. (SARE HECh)',
          pricing: '100 % Gratuit (intégré ici)',
          category: 'Contrôle qualité',
          strength: "Check-list en 5 réflexes rapides à passer avant de valider n'importe quelle aide issue d'une IA (disponible dans ton Carnet IA).",
          limit: "Demande 3 minutes de relecture active — c'est ce qui fait toute la différence sur ta note !",
          url: '#carnet-verif',
        },
        {
          id: 'tool-factcheck',
          name: 'Google Scholar / Syllabus du cours',
          pricing: '100 % Gratuit',
          category: 'Vérification croisée',
          strength: "La référence ultime reste toujours le cours de ton enseignant et les publications scientifiques vérifiées.",
          limit: "Prends l'habitude de vérifier chaque chiffre, loi, définition ou date citée par l'IA.",
          url: 'https://scholar.google.com/',
        },
        {
          id: 'tool-compareia',
          name: 'Compar:IA (Ministère / Open)',
          pricing: '100 % Gratuit',
          category: 'Esprit critique & Écologie',
          strength: "Permet de comparer à l'aveugle les réponses de deux IA différentes et d'afficher une estimation de leur empreinte énergétique.",
          limit: "Outil de comparaison et de sensibilisation, pas un vérificateur de faits absolu.",
          url: 'https://www.comparia.beta.gouv.fr/',
        },
      ],
    },
    step4: {
      headline: "Utiliser l'IA… pour critiquer l'IA !",
      badPrompt: "Est-ce que ta réponse est vraie ?",
      badWhy: "L'IA aura tendance à te rassurer poliment et à confirmer sa propre erreur.",
      goodPrompt: "Relis ta réponse précédente avec un regard critique universitaire : liste 2 affirmations précises qui doivent être vérifiées dans une source scientifique, 1 biais ou raccourci possible et 1 contre-argument important.",
      goodIngredients: ['Posture critique demandée', 'Ciblage des faits à vérifier', 'Recherche de biais', 'Contre-argument'],
      interactivePrompts: [
        {
          id: 'prompt-8-critic',
          title: "Challenger une réponse d'IA avant de l'utiliser",
          template: "Relis ta réponse précédente sur « {sujet} » de façon critique. Identifie : 1) les 2 affirmations ou chiffres qui doivent absolument être vérifiés par une source scientifique fiable, 2) un biais ou angle mort possible, 3) un contre-argument majeur que je devrais intégrer pour nuancer ma réflexion.",
          fields: [
            { key: 'sujet', label: 'Sujet analysé', placeholder: "ex: l'IA dans l'éducation", defaultValue: "l'utilisation de l'IA en éducation" },
          ],
        },
      ],
    },
    step5: {
      challengeId: 'crash-test-critique',
      title: 'Défi pratique : Le Crash-Test Critique',
      subtitle: 'Démasque 3 pièges cachés dans un texte IA puis juge 4 situations au Feu Tricolore Éthique & Écolo !',
    },
  },
];
