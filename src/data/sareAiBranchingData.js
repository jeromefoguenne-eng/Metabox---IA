/**
 * Arborescence d'itinéraires étape par étape — Modules 4, 5, 6, 7 et 8 (SARE / HECh)
 * Règle UX stricte : 1 écran = 1 étape. Les étapes futures ne sont jamais affichées à l'avance.
 */

export const BRANCHING_MODULES = {
  // =========================================================================
  // MODULE 4 — CHOISIR QUELLE IA UTILISER
  // =========================================================================
  4: {
    startNodeId: 'm4_start',
    nodes: {
      m4_start: {
        type: 'choice',
        badge: 'Mon problème · Départ',
        avatar: '/images/sare-ai/avatar_fille_pixar.jpg',
        title: "Sur quoi bloques-tu aujourd'hui avec les IA ?",
        subtitle: "Choisis ta situation du moment : un itinéraire adapté s'ouvrira étape par étape.",
        choices: [
          {
            id: 'c4_tools',
            emoji: '🧭',
            title: 'Je ne sais pas quelle IA choisir (ChatGPT, Claude, Gemini…) et je ne veux rien payer',
            desc: 'Découvrir les versions gratuites selon chaque besoin (+ le Tinder des IA).',
            nextNodeId: 'm4_a1_explain',
          },
          {
            id: 'c4_rgpd',
            emoji: '🛡️',
            title: 'J’ai un rapport de stage ou des infos privées : je veux éviter les fuites de données (RGPD)',
            desc: 'Découvrir les outils protégés inclus à la HECh et hébergés en Suisse.',
            nextNodeId: 'm4_b1_explain',
          },
          {
            id: 'c4_prompt',
            emoji: '🎯',
            title: 'J’utilise déjà ChatGPT ou Claude, mais ses réponses sont floues, fausses ou toutes pareilles',
            desc: 'Choisir la méthode de prompting adaptée à mon objectif.',
            nextNodeId: 'm4_c1_goal',
          },
          {
            id: 'c4_test_final',
            emoji: '🎭',
            title: 'Je veux tester mes connaissances avec le Tinder des IA',
            desc: 'Choisis ton profil et celui recherché, rencontre les LLM par leur nom avec voix et justifications (sans score).',
            nextNodeId: 'm4_test_final',
          },
        ],
      },

      // --- Itinéraire 4A : Quelle IA gratuite choisir ? ---
      m4_a1_explain: {
        type: 'explain',
        badge: "Ce que l'IA fait pour moi",
        avatar: '/images/sare-ai/avatar_garcon_pixar.jpg',
        title: 'Chaque IA gratuite a sa spécialité (comme dans une trousse)',
        text: "Inutile de payer un abonnement ni d'utiliser ChatGPT pour tout ! En version 100 % gratuite (ou incluse avec ton compte @hech.be), chaque famille d'outils excelle dans un domaine précis :",
        bullets: [
          { icon: '📚', title: 'Travailler sur MES PDF de cours', desc: 'NotebookLM lit uniquement tes syllabus sans inventer hors programme.' },
          { icon: '🖼️', title: 'Lire une photo / schéma ou créer une image', desc: 'Gemini (Google) est imbattable en multimodal gratuit.' },
          { icon: '✍️', title: 'Rédiger, coder & maths', desc: 'Claude (nuance, schémas, code) · ChatGPT (oral) · DeepSeek/Qwen (maths gratuites hors données privées).' },
          { icon: '🔍', title: 'Chercher sur le web avec sources', desc: 'Perplexity affiche des liens cliquables derrière chaque phrase.' },
        ],
        nextLabel: 'Choisir comment explorer ces outils',
        nextNodeId: 'm4_a2_route',
      },

      m4_a2_route: {
        type: 'choice',
        badge: 'Quel outil utiliser ? · Choix',
        avatar: '/images/sare-ai/avatar_fille_pixar.jpg',
        title: 'Comment veux-tu trouver ton outil ?',
        subtitle: 'Choisis ton itinéraire :',
        choices: [
          {
            id: 'r_tinder',
            emoji: '💘',
            title: 'Jouer au Tinder des IA (en animations 3D)',
            desc: 'Une situation concrète, un prétendant IA à la table, Match ou Next !',
            nextNodeId: 'm4_a3_tinder',
          },
          {
            id: 'r_direct',
            emoji: '🧰',
            title: 'Voir directement la fiche des 5 meilleurs outils gratuits',
            desc: 'Aller droit au but avec les liens gratuits et leur limite à connaître.',
            nextNodeId: 'm4_a3_tools',
          },
        ],
      },

      m4_a3_tinder: {
        type: 'widget',
        widgetType: 'tinder-compact',
        missionIndex: 2, // Photo de tableau / Multimodal (Gemini) ou swipe libre
        badge: 'Jeu · Le Tinder des IA',
        title: 'Le Tinder des IA — Trouve le bon Match !',
        subtitle: 'Inspecte le profil du prétendant, clique si besoin sur la question RGPD, puis swipe Match ou Next.',
        nextLabel: 'Passer à l’étape suivante : Comment lui demander ?',
        nextNodeId: 'm4_a4_prompt',
      },

      m4_a3_tools: {
        type: 'tools',
        badge: 'Quel outil utiliser ? · 100 % Gratuit',
        title: 'Ta trousse des 5 essentiels gratuits à la HECh',
        subtitle: 'Clique sur ⭐ pour mémoriser un outil dans Mon Carnet IA.',
        tools: [
          { id: 'tool-copilot-hech', name: 'Microsoft Copilot (HECh 365)', pricing: 'Inclus @hech.be', strength: 'Protégé par le compte école, parfait pour Word, PowerPoint, mails et données de stage.', limit: 'Connecte-toi bien avec ton adresse @hech.be (bouclier vert).', url: 'https://m365.cloud.microsoft/chat' },
          { id: 'tool-notebooklm', name: 'NotebookLM (Google)', pricing: '100 % Gratuit', strength: 'Travaille uniquement sur TES PDF importés (quasi zéro invention) + podcast audio.', limit: 'Ne cherche pas sur le web : tu dois fournir tes fichiers.', url: 'https://notebooklm.google.com/' },
          { id: 'tool-gemini', name: 'Gemini (Google)', pricing: 'Gratuit', strength: 'Lit tes photos de schémas/tableaux, résume des vidéos YouTube et génère des images.', limit: 'Pas de données privées ou confidentielles sur un compte perso.', url: 'https://gemini.google.com/' },
          { id: 'tool-claude', name: 'Claude (Anthropic)', pricing: 'Gratuit (quota)', strength: 'Français très naturel, excellent pour le code, les graphiques et analyser un long texte.', limit: 'Quota de messages par session : regroupe tes demandes.', url: 'https://claude.ai/' },
          { id: 'tool-perplexity', name: 'Perplexity', pricing: 'Gratuit', strength: 'Recherche web en direct avec numéros de sources cliquables.', limit: 'Vérifie toujours si la source trouvée est fiable et scientifique.', url: 'https://www.perplexity.ai/' },
        ],
        nextLabel: 'Étape suivante : Comment bien lui demander ?',
        nextNodeId: 'm4_a4_prompt',
      },

      m4_a4_prompt: {
        type: 'prompt',
        badge: 'Comment lui demander ?',
        title: 'Un prompt clair en 3 éléments (Rôle · Contexte · Tâche)',
        subtitle: 'Évite les questions trop vagues (« Aide-moi pour mon examen ») : utilise ce modèle prêt à copier.',
        promptId: 'prompt-4-rct-base',
        promptTitle: 'Prompt R.C.T. universel (toutes filières)',
        template: "Agis comme un tuteur universitaire en Haute École. Je suis étudiant en {filiere} et je dois {tache}. Propose-moi en 3 étapes comment travailler efficacement sans faire le travail à ma place.",
        fields: [
          { key: 'filiere', label: 'Ma filière', defaultValue: 'Bachelier (HECh)' },
          { key: 'tache', label: 'Ma tâche', defaultValue: 'préparer une fiche de synthèse sur mon chapitre' },
        ],
        nextLabel: 'Passer au Test final : Le Tinder des IA',
        nextNodeId: 'm4_test_final',
      },

      // --- Itinéraire 4B : RGPD & Données sensibles ---
      m4_b1_explain: {
        type: 'explain',
        badge: "Ce qu'il faut savoir (RGPD)",
        avatar: '/images/sare-ai/avatar_fille_pixar.jpg',
        title: 'Ne confie jamais tes données de stage à n’importe quelle IA !',
        text: "Pour tes rapports de stage (entreprise, clinique, école, exploitation) ou tout document avec des informations privées, toutes les IA ne se valent pas. Clique sur chacune des 3 cartes ci-dessous pour comprendre ses avantages, ses limites et accéder directement aux outils :",
        bullets: [
          {
            icon: '🏫',
            title: 'Bouclier HECh inclus : Microsoft Copilot (Suite 365)',
            desc: "Ton compte étudiant @hech.be inclut gratuitement une version protégée de Microsoft Copilot.",
            whyInteresting: "La Haute École Charlemagne (HECh) met à disposition de chaque étudiant une licence Microsoft 365 qui donne accès à une version professionnelle protégée de Copilot : tant que le bouclier vert (compte @hech.be) est actif, tes prompts et documents restent dans l'espace de l'école et ne servent JAMAIS à entraîner l'IA.",
            whyNotInteresting: "Attention : si tu oublies de te connecter avec ton adresse @hech.be (et passes sur un compte privé Hotmail/Outlook), tu perds cette protection ! De plus, par réflexe professionnel, anonymise toujours les noms réels de personnes ou d'entreprises.",
            links: [
              { label: 'Ouvrir Microsoft Copilot (Compte @hech.be)', url: 'https://m365.cloud.microsoft/chat', toolId: 'tool-copilot-hech' },
            ],
          },
          {
            icon: '🇨🇭',
            title: 'Bouclier Suisse gratuit : Euria (Infomaniak) & Lumo (Proton)',
            desc: "Deux IA gratuites hébergées en Suisse, championnes du respect du RGPD et de la souveraineté.",
            whyInteresting: "Euria (développé par l'hébergeur suisse Infomaniak) est un outil remarquable pour le RGPD : tes données sont traitées exclusivement en Suisse (sous protection du RGPD et de la très stricte loi suisse nLPD), ne sont JAMAIS réutilisées pour entraîner l'IA, fonctionnent sur des serveurs 100 % énergies renouvelables et proposent même un mode éphémère sans historique. Lumo (Proton, Suisse) ajoute un chiffrement zéro-accès.",
            whyNotInteresting: "Ces outils suisses sont plus sobres sur les fonctions multimodales avancées (pas de génération vidéo ou de lecture complexe de schémas comme Gemini), Lumo applique un quota gratuit sur les très longues sessions, et il reste toujours prudent d'anonymiser les données ultra-sensibles (secret médical ou judiciaire).",
            links: [
              { label: 'Ouvrir Euria (Infomaniak · Suisse)', url: 'https://www.infomaniak.com/fr/euria', toolId: 'tool-euria' },
              { label: 'Ouvrir Lumo (Proton · Suisse)', url: 'https://lumo.proton.me/', toolId: 'tool-lumo' },
            ],
          },
          {
            icon: '🚨',
            title: 'Versions gratuites publiques (ChatGPT perso, DeepSeek, Kimi, Gemini, Claude…)',
            desc: "Très utiles pour réviser des notions générales, mais à éviter dès qu'il y a des infos privées.",
            whyInteresting: "Dans leur version gratuite publique, ces outils restent très performants pour comprendre un concept de cours théorique, corriger du code informatique, résoudre des exercices de mathématiques (DeepSeek, Qwen, Claude) ou analyser une photo de tableau (Gemini) tant qu'il n'y a rien de confidentiel.",
            whyNotInteresting: "Pourquoi ce n'est pas adapté au RGPD : leurs serveurs sont généralement situés hors Union européenne (États-Unis ou Chine). En version gratuite, tes textes peuvent être conservés à l'étranger et réutilisés pour entraîner le modèle : y coller un rapport de stage avec des noms réels d'élèves, patients ou clients expose à une fuite de données et à un non-respect du secret professionnel.",
          },
        ],
        nextLabel: 'Voir les fiches outils sûrs & gratuits (Copilot, Euria, Lumo)',
        nextNodeId: 'm4_b2_tools',
      },

      m4_b2_tools: {
        type: 'tools',
        badge: 'Quel outil utiliser ? · Safe RGPD',
        title: 'Tes 3 alliés sécurisés pour tes documents sensibles',
        subtitle: 'Tu peux les ajouter à Mon Carnet IA avec ⭐.',
        tools: [
          { id: 'tool-copilot-hech', name: 'Microsoft Copilot (HECh 365)', pricing: 'Inclus @hech.be', strength: "Environnement protégé de la Haute École (zéro réutilisation pour l'entraînement) + intégré à Word/PPT.", limit: 'Vérifie bien que le bouclier vert HECh est affiché en haut à droite.', url: 'https://m365.cloud.microsoft/chat' },
          { id: 'tool-euria', name: 'Euria (Infomaniak)', pricing: '100 % Gratuit · Suisse', strength: 'Hébergé en Suisse sur énergies renouvelables, respect strict du RGPD et de la loi suisse nLPD, mode éphémère sans historique.', limit: 'Moins de fonctions multimodales (images/vidéo) que Gemini.', url: 'https://www.infomaniak.com/fr/euria' },
          { id: 'tool-lumo', name: 'Lumo (Proton)', pricing: 'Version gratuite · Suisse', strength: 'Créé par Proton en Suisse avec chiffrement zéro-accès : aucun historique revendu ni utilisé pour entraîner l’IA.', limit: 'Quota gratuit plus limité sur les très longues requêtes.', url: 'https://lumo.proton.me/' },
        ],
        nextLabel: 'Tester le réflexe RGPD dans le Tinder des IA',
        nextNodeId: 'm4_b3_tinder',
      },

      m4_b3_tinder: {
        type: 'widget',
        widgetType: 'tinder-compact',
        missionIndex: 0, // Mission 1 : Rapport de stage RGPD (DeepSeek vs Copilot HECh)
        badge: 'Mini-défi · Le Tinder des IA (RGPD)',
        title: 'Qui matche avec ton rapport de stage confidentiel ?',
        subtitle: 'Pose la question RGPD au prétendant puis choisis Next ou Match !',
        nextLabel: 'Voir le prompt sécurisé pour relire mon stage',
        nextNodeId: 'm4_b4_prompt',
      },

      m4_b4_prompt: {
        type: 'prompt',
        badge: 'Comment lui demander ?',
        title: 'Prompt sécurisé pour relire une partie pratique de stage',
        subtitle: 'Pense toujours à anonymiser les prénoms (ex. « Entreprise X », « Patient Y ») même sur un outil sûr.',
        promptId: 'prompt-4-stage-rgpd',
        promptTitle: 'Relecture RGPD de rapport de stage',
        template: "Agis comme un tuteur de stage en {filiere}. Voici un extrait anonymisé de mon rapport de stage : « [COLLER MON TEXTE ANONYMISÉ] ». Ne réécris pas le texte à ma place : indique-moi 3 pistes précises pour améliorer la clarté et la rigueur professionnelle.",
        fields: [
          { key: 'filiere', label: 'Mon domaine de stage', defaultValue: 'entreprise / milieu professionnel' },
        ],
        nextLabel: 'Passer au Test final : Le Tinder des IA',
        nextNodeId: 'm4_test_final',
      },

      // --- Itinéraire 4C : Améliorer ses prompts par objectif ---
      m4_c1_goal: {
        type: 'choice',
        badge: 'Choisir ma méthode de prompting',
        avatar: '/images/sare-ai/avatar_garcon_pixar.jpg',
        title: 'Quel est ton objectif principal quand tu écris ton prompt ?',
        subtitle: 'Clique sur ton besoin : tu verras uniquement la méthode et l’exercice correspondants.',
        choices: [
          {
            id: 'g_cove',
            emoji: '🛡️',
            title: 'Je veux un maximum de fiabilité (éviter les erreurs inventées)',
            desc: 'Découvrir la méthode Chain of Verification (CoVe).',
            nextNodeId: 'm4_c2_cove',
          },
          {
            id: 'g_rct',
            emoji: '🎯',
            title: 'Je veux une réponse beaucoup plus précise et ciblée',
            desc: 'Découvrir la méthode R.C.T. (Rôle · Contexte · Tâche).',
            nextNodeId: 'm4_c2_rct',
          },
          {
            id: 'g_got',
            emoji: '🌈',
            title: "Je veux moins d'uniformité (plusieurs angles d'idées pour mon TFE)",
            desc: 'Découvrir le Graph of Thoughts (GoT).',
            nextNodeId: 'm4_c2_got',
          },
          {
            id: 'g_cursor',
            emoji: '🎚️',
            title: 'Je veux ajuster le niveau de difficulté, le ton ou aller très vite',
            desc: 'Découvrir la Méthode du Curseur (1→10) et le Zéro-Shot.',
            nextNodeId: 'm4_c2_cursor',
          },
        ],
      },

      m4_c2_cove: {
        type: 'widget',
        widgetType: 'single-method',
        methodId: 'cove',
        badge: 'Méthode : Chain of Verification (CoVe)',
        title: 'Obtenir un maximum de fiabilité',
        subtitle: "Explore l'animation en 4 étapes et copie le modèle CoVe pour ton TFE ou travail.",
        nextLabel: 'Terminer cet itinéraire',
        nextNodeId: 'm4_end',
      },
      m4_c2_rct: {
        type: 'widget',
        widgetType: 'single-method',
        methodId: 'rct',
        badge: 'Méthode : R.C.T. (Rôle · Contexte · Tâche)',
        title: 'Obtenir une réponse beaucoup plus précise',
        subtitle: 'Active les 3 briques sur la cible puis copie le prompt R.C.T.',
        nextLabel: 'Terminer cet itinéraire',
        nextNodeId: 'm4_end',
      },
      m4_c2_got: {
        type: 'widget',
        widgetType: 'single-method',
        methodId: 'got',
        badge: 'Méthode : Graph of Thoughts (GoT)',
        title: "Moins d'uniformité : explorer plusieurs angles",
        subtitle: 'Compare le tunnel gris avec l’arbre aux 3 chemins et copie le modèle GoT.',
        nextLabel: 'Terminer cet itinéraire',
        nextNodeId: 'm4_end',
      },
      m4_c2_cursor: {
        type: 'widget',
        widgetType: 'single-method',
        methodId: 'cursor',
        badge: 'Méthode du Curseur (& Zéro-Shot)',
        title: 'Adapter le niveau de difficulté ou la longueur',
        subtitle: 'Fais glisser le curseur de 1 à 10 pour voir la réponse se transformer.',
        nextLabel: 'Terminer cet itinéraire',
        nextNodeId: 'm4_end',
      },

      m4_test_final: {
        type: 'widget',
        widgetType: 'tinder-knowledge-test',
        badge: 'Test de connaissances · Le Tinder des IA',
        title: 'Le Tinder des IA — Rencontre vocale avec les LLM',
        subtitle: "Choisis ton profil et celui recherché au départ, écoute chaque LLM se présenter par son nom au Café Campus, et justifie chaque Match !",
        nextLabel: 'Clôturer le Point 4',
        nextNodeId: 'm4_end',
      },

      m4_end: {
        type: 'end',
        avatar: '/images/sare-ai/avatar_fille_pixar.jpg',
        title: 'Itinéraire terminé !',
        summary: 'Tu connais maintenant le bon outil gratuit selon ton besoin et comment lui formuler une demande précise. Pense à vérifier tes favoris dans « Mon Carnet IA ».',
        testNodeId: 'm4_test_final',
      },
    },
  },

  // =========================================================================
  // MODULE 5 — RÉALISER MES RECHERCHES
  // =========================================================================
  5: {
    startNodeId: 'm5_start',
    nodes: {
      m5_start: {
        type: 'choice',
        badge: 'Mon problème · Départ',
        avatar: '/images/sare-ai/avatar_fille_pixar.jpg',
        title: 'Où bloques-tu dans tes recherches ?',
        subtitle: 'Choisis ta situation pour suivre l’itinéraire adapté, étape par étape :',
        choices: [
          {
            id: 'c5_start_search',
            emoji: '🔑',
            title: 'Je démarre un sujet (ou TFE) : je ne sais pas quels mots-clés chercher ni où trouver de vraies études',
            desc: 'Trouver des mots-clés FR/EN et interroger de vraies bases scientifiques.',
            nextNodeId: 'm5_a1_explain',
          },
          {
            id: 'c5_check_pdfs',
            emoji: '🕵️‍♂️',
            title: 'J’ai déjà trouvé des articles ou des PDF : je veux vérifier leur fiabilité et les comparer',
            desc: 'Démasquer les fausses sources IA et croiser tes PDF dans NotebookLM.',
            nextNodeId: 'm5_b1_explain',
          },
          {
            id: 'c5_test_final',
            emoji: '🕵️',
            title: 'Je veux tester mes connaissances avec Le Bureau des Vérités (Exercice final)',
            desc: '5 dossiers de recherche en 3D Pixar avec voix, loupes critiques, justifications et cinématiques (sans score).',
            nextNodeId: 'm5_test_final',
          },
        ],
      },

      // --- Itinéraire 5A : Démarrer une recherche fiable ---
      m5_a1_explain: {
        type: 'explain',
        badge: "Ce que l'IA fait pour mes recherches",
        avatar: '/images/sare-ai/avatar_garcon_pixar.jpg',
        title: "Ne demande jamais directement « Donne-moi 5 sources » à un chatbot !",
        text: "Une IA conversationnelle classique invente souvent de faux auteurs ou de faux titres. Voici la bonne méthode en 2 temps :",
        bullets: [
          { icon: '🔑', title: '1. Générer tes mots-clés FR + Anglais', desc: 'L’IA traduit ton sujet en termes scientifiques précis (indispensable en agronomie, économie, santé, technique…).' },
          { icon: '🎓', title: '2. Interroger des bases académiques réelles', desc: 'Utilise des moteurs connectés aux vraies publications évaluées par les pairs.' },
        ],
        nextLabel: 'Voir les outils gratuits recommandés',
        nextNodeId: 'm5_a2_tools',
      },

      m5_a2_tools: {
        type: 'tools',
        badge: 'Quel outil utiliser ?',
        title: 'Les 3 outils gratuits pour trouver de vraies sources',
        tools: [
          { id: 'tool-perplexity', name: 'Perplexity', pricing: 'Gratuit', strength: 'Dégrossit ton sujet et affiche les liens web cliquables derrière chaque affirmation.', limit: 'Ouvre toujours le lien pour vérifier que c’est un site officiel ou scientifique.', url: 'https://www.perplexity.ai/' },
          { id: 'tool-consensus', name: 'Consensus / Elicit', pricing: 'Gratuit', strength: 'Cherchent uniquement dans de vrais articles scientifiques évalués par les pairs.', limit: 'Requêtes plus efficaces en anglais (grâce aux mots-clés de l’étape suivante !).', url: 'https://consensus.app/' },
          { id: 'tool-cairn', name: 'Google Scholar & Cairn.info (HECh)', pricing: '100 % Gratuit', strength: 'Indispensables pour vérifier qu’un article existe et accéder aux revues francophones.', limit: 'Filtre bien par année (ex. depuis 2020) pour éviter les sources obsolètes.', url: 'https://scholar.google.com/' },
        ],
        nextLabel: 'Comment générer mes mots-clés FR + EN ?',
        nextNodeId: 'm5_a3_prompt',
      },

      m5_a3_prompt: {
        type: 'prompt',
        badge: 'Comment lui demander ?',
        title: 'La Fabrique de mots-clés FR + EN',
        subtitle: 'Remplace ton sujet ci-dessous puis copie le prompt dans Copilot HECh ou Perplexity.',
        promptId: 'prompt-5-keywords',
        promptTitle: 'Mots-clés académiques FR + EN',
        template: "Agis comme un bibliothécaire universitaire. Mon sujet de travail / TFE porte sur : « {sujet} ». Donne-moi 6 mots-clés précis en français, leurs équivalents exacts en anglais scientifique, et 2 équations de recherche prêtes pour Google Scholar ou Cairn. N'invente aucune référence.",
        fields: [
          { key: 'sujet', label: 'Mon sujet de recherche', defaultValue: 'la transition écologique dans les PME belges' },
        ],
        nextLabel: 'Passer au mini-défi : Le Détective des Sources',
        nextNodeId: 'm5_a4_detective',
      },

      m5_a4_detective: {
        type: 'widget',
        widgetType: 'detective-compact',
        caseIndices: [0, 1], // 1 vraie étude Cairn + 1 hallucination IA
        badge: 'Mini-défi · Le Détective des Sources',
        title: 'Teste ton œil de détective sur 2 sources',
        subtitle: 'Clique sur les 3 Loupes pour inspecter la source avant de trancher.',
        nextLabel: 'Terminer cet itinéraire',
        nextNodeId: 'm5_end',
      },

      // --- Itinéraire 5B : Vérifier & comparer des PDF déjà trouvés ---
      m5_b1_explain: {
        type: 'explain',
        badge: 'Vérifier puis comparer sans erreur',
        avatar: '/images/sare-ai/avatar_fille_pixar.jpg',
        title: 'Règle d’or HECh : ouvre toujours la source avant de la citer',
        text: "Avant de résumer ou comparer tes articles avec une IA, vérifie toujours 3 indices : Auteur/DOI réel, Date récente et Éditeur objectif (pas un blog commercial).",
        bullets: [
          { icon: '🔎', title: '1. Inspecter avec les 3 Loupes', desc: 'Écarte les blogs publicitaires, les vieilles études dépassées et les fausses citations.' },
          { icon: '📚', title: '2. Comparer uniquement TES vrais PDF', desc: 'Dans NotebookLM, l’IA cite exactement la page de tes fichiers sans rien inventer.' },
        ],
        nextLabel: 'Trier 3 sources dans le Détective des Sources',
        nextNodeId: 'm5_b2_detective',
      },

      m5_b2_detective: {
        type: 'widget',
        widgetType: 'detective-compact',
        caseIndices: [2, 3, 4], // Blog commercial, Étude 1997, Statbel 2025
        badge: 'Mini-défi · Le Détective des Sources',
        title: 'Trouve les pièges dans ces 3 sources !',
        subtitle: 'Passe les 3 Loupes et pose ton tampon.',
        nextLabel: 'Voir l’outil gratuit pour comparer mes PDF fiables',
        nextNodeId: 'm5_b3_tools',
      },

      m5_b3_tools: {
        type: 'tools',
        badge: 'Quel outil utiliser ?',
        title: 'Ton allié 100 % gratuit pour croiser tes PDF',
        tools: [
          { id: 'tool-notebooklm', name: 'NotebookLM (Google)', pricing: '100 % Gratuit', strength: 'Importe tes 3 à 10 articles vérifiés : il les compare et répond uniquement à partir de leur contenu réel.', limit: 'Ne met pas la qualité à ta place : ne lui donne que des sources vérifiées !', url: 'https://notebooklm.google.com/' },
        ],
        nextLabel: 'Copier le prompt Tableau comparatif',
        nextNodeId: 'm5_b4_prompt',
      },

      m5_b4_prompt: {
        type: 'prompt',
        badge: 'Comment lui demander ?',
        title: 'Prompt Tableau comparatif pour NotebookLM',
        promptId: 'prompt-5-compare-pdf',
        promptTitle: 'Tableau comparatif de PDF (NotebookLM)',
        template: "À partir UNIQUEMENT des articles PDF que j'ai importés sur « {sujet} », crée un tableau en 4 colonnes : Auteur & Année | Méthode / Terrain | Résultats clés | Limites. Indique pour chaque ligne la source exacte.",
        fields: [
          { key: 'sujet', label: 'Thème de mes PDF', defaultValue: 'mon cadre théorique de TFE' },
        ],
        nextLabel: 'Passer à l’exercice final : Le Bureau des Vérités',
        nextNodeId: 'm5_test_final',
      },

      m5_test_final: {
        type: 'widget',
        widgetType: 'scenario-final-game',
        gameModuleId: 5,
        badge: 'Exercice final · Point 5',
        title: 'Le Bureau des Vérités — Vérifie tes 5 réflexes de recherche',
        subtitle: 'Personnalise ton profil et tes voix, inspecte chaque source avec la Loupe et justifie tes validations (sans score).',
        nextLabel: 'Clôturer le Point 5',
        nextNodeId: 'm5_end',
      },

      m5_end: {
        type: 'end',
        avatar: '/images/sare-ai/avatar_garcon_pixar.jpg',
        title: 'Itinéraire Recherche terminé !',
        summary: 'Tu as désormais les bons réflexes pour chercher sans fausses sources et comparer tes PDF fiables.',
        testNodeId: 'm5_test_final',
        testLabel: '🕵️ Jouer à l’exercice final (Le Bureau des Vérités)',
      },
    },
  },

  // =========================================================================
  // MODULE 6 — ORGANISER MON TEMPS DE TRAVAIL
  // =========================================================================
  6: {
    startNodeId: 'm6_start',
    nodes: {
      m6_start: {
        type: 'choice',
        badge: 'Mon problème · Départ',
        avatar: '/images/sare-ai/avatar_garcon_pixar.jpg',
        title: 'Quel est ton blocage principal avec ton temps ?',
        subtitle: 'Choisis ta situation du moment :',
        choices: [
          {
            id: 'c6_blocus',
            emoji: '🗓️',
            title: 'J’ai plusieurs examens ou gros travaux qui arrivent : je ne sais pas comment planifier ma semaine',
            desc: 'Construire un planning réaliste avec pauses et révisions actives.',
            nextNodeId: 'm6_a1_explain',
          },
          {
            id: 'c6_procrast',
            emoji: '⏳',
            title: 'Je procrastine : la tâche me semble énorme et je n’arrive pas à démarrer',
            desc: 'Découper une grosse tâche en petites actions de 15 minutes.',
            nextNodeId: 'm6_b1_explain',
          },
          {
            id: 'c6_test_final',
            emoji: '⏰',
            title: 'Je veux tester mes connaissances avec Urgences Campus (Exercice final)',
            desc: '5 situations de blocus en 3D Pixar avec voix, justifications et cinématiques Récompense/Défaite (sans score).',
            nextNodeId: 'm6_test_final',
          },
        ],
      },

      // --- 6A : Planifier ---
      m6_a1_explain: {
        type: 'explain',
        badge: "Ce que l'IA fait pour mon temps",
        avatar: '/images/sare-ai/avatar_garcon_pixar.jpg',
        title: 'De la panique d’un gros syllabus à un planning clair et réaliste',
        text: "L'IA ne peut pas étudier à ta place ni respecter un planning surhumain sans sommeil. Mais elle excelle pour répartir tes chapitres équitablement sur les jours qu'il te reste.",
        bullets: [
          { icon: '⚖️', title: 'Prioriser par urgence et difficulté', desc: 'Placer les matières difficiles aux moments où tu es le plus concentré.' },
          { icon: '☕', title: 'Imposer de vraies pauses et du sport', desc: 'Un planning sans respiration tient rarement plus de 2 jours.' },
        ],
        nextLabel: 'Voir les outils gratuits de planification',
        nextNodeId: 'm6_a2_tools',
      },

      m6_a2_tools: {
        type: 'tools',
        badge: 'Quel outil utiliser ?',
        title: 'Tes outils gratuits pour planifier ta semaine',
        tools: [
          { id: 'tool-copilot-hech', name: 'Microsoft Copilot (HECh 365) / ChatGPT', pricing: 'Inclus / Gratuit', strength: 'Génère un tableau jour par jour adapté à tes cours, heures de job étudiant et trajets.', limit: 'Ajuste toujours les durées après 2 jours selon ton rythme réel.', url: 'https://m365.cloud.microsoft/chat' },
          { id: 'tool-google-agenda', name: 'Google Agenda / Outlook HECh', pricing: '100 % Gratuit', strength: 'Permet de bloquer visuellement tes créneaux avec rappels sur téléphone.', limit: 'N’enchaîne pas des blocs de 4 h sans pause !', url: 'https://calendar.google.com/' },
        ],
        nextLabel: 'Copier le prompt Planificateur',
        nextNodeId: 'm6_a3_prompt',
      },

      m6_a3_prompt: {
        type: 'prompt',
        badge: 'Comment lui demander ?',
        title: 'Prompt « Mon planning réaliste sur mesure »',
        promptId: 'prompt-6-planning',
        promptTitle: 'Planning de semaine / blocus réaliste',
        template: "Agis comme un coach d'organisation étudiant. Il me reste {jours} jours pour préparer {matiere}. Je peux travailler {heures} heures par jour. Construis-moi un planning réaliste jour par jour en incluant des blocs de 50 min, des pauses, du rappel actif et 1 journée tampon de rattrapage.",
        fields: [
          { key: 'jours', label: 'Jours restants', defaultValue: '7' },
          { key: 'matiere', label: 'Cours ou travail à préparer', defaultValue: '2 examens + mon dossier' },
          { key: 'heures', label: 'Heures disponibles / jour', defaultValue: '4' },
        ],
        nextLabel: 'Faire le mini-défi Blocus Express',
        nextNodeId: 'm6_a4_challenge',
      },

      m6_a4_challenge: {
        type: 'widget',
        widgetType: 'legacy-challenge',
        challengeId: 'blocus-express',
        badge: 'Mini-défi · Mission Blocus Express',
        title: 'Débloque une situation de blocus',
        nextLabel: 'Terminer cet itinéraire',
        nextNodeId: 'm6_end',
      },

      // --- 6B : Anti-procrastination ---
      m6_b1_explain: {
        type: 'explain',
        badge: 'Anti-procrastination',
        avatar: '/images/sare-ai/avatar_fille_pixar.jpg',
        title: 'Le secret : découper l’éléphant en tranches de 15 minutes',
        text: "On procrastine rarement par paresse : on bloque souvent parce que la tâche (« faire mon TFE », « étudier le chapitre 4 ») paraît trop grande et floue.",
        bullets: [
          { icon: '🪄', title: 'Micro-étapes concrètes', desc: '« Ouvrir le document et écrire les 3 titres » est 10× plus facile à démarrer que « Rédiger mon travail ».' },
          { icon: '🍅', title: 'Règle des 15–25 min', desc: 'Lance un minuteur court (Pomodoro) sur la 1re micro-action uniquement.' },
        ],
        nextLabel: 'Découvrir l’outil gratuit magique : Goblin.tools',
        nextNodeId: 'm6_b2_tools',
      },

      m6_b2_tools: {
        type: 'tools',
        badge: 'Quel outil utiliser ?',
        title: '2 outils gratuits sans compte pour démarrer tout de suite',
        tools: [
          { id: 'tool-goblin', name: 'Goblin.tools (Magic ToDo)', pricing: '100 % Gratuit · Sans compte', strength: 'Tu tapes une grosse corvée stressante, il la découpe automatiquement en micro-étapes faciles à cocher.', limit: 'Reste à toi de cocher la toute première petite case !', url: 'https://goblin.tools/' },
          { id: 'tool-pomofocus', name: 'Pomofocus', pricing: '100 % Gratuit', strength: 'Minuteur visuel simple (25 min focus / 5 min pause) pour tenir sans s’épuiser.', limit: 'Coupe les notifications du téléphone pendant les 25 min.', url: 'https://pomofocus.io/' },
        ],
        nextLabel: 'Copier le prompt Anti-blocage',
        nextNodeId: 'm6_b3_prompt',
      },

      m6_b3_prompt: {
        type: 'prompt',
        badge: 'Comment lui demander ?',
        title: 'Prompt « Démarre avec moi en 3 micro-actions »',
        promptId: 'prompt-6-micro',
        promptTitle: 'Déblocage en 3 micro-actions (15 min)',
        template: "Je procrastine complètement sur : « {tache} ». Aide-moi à démarrer sans stress : donne-moi uniquement les 3 toutes premières micro-actions concrètes (10 à 15 min chacune max) à faire maintenant.",
        fields: [
          { key: 'tache', label: 'Ce que je repousse', defaultValue: 'commencer mon rapport de stage' },
        ],
        nextLabel: 'Passer à l’exercice final : Urgences Campus',
        nextNodeId: 'm6_test_final',
      },

      m6_test_final: {
        type: 'widget',
        widgetType: 'scenario-final-game',
        gameModuleId: 6,
        badge: 'Exercice final · Point 6',
        title: 'Urgences Campus — Le Coach du Blocus',
        subtitle: 'Écarte les plannings surhumains, découpe la procrastination en 15 min et justifie tes choix (sans score).',
        nextLabel: 'Clôturer le Point 6',
        nextNodeId: 'm6_end',
      },

      m6_end: {
        type: 'end',
        avatar: '/images/sare-ai/avatar_garcon_pixar.jpg',
        title: 'Itinéraire Organisation terminé !',
        summary: 'Ton plan d’action est prêt. Choisis ta toute première tranche de 15–25 minutes et lance-toi !',
        testNodeId: 'm6_test_final',
        testLabel: '⏰ Jouer à l’exercice final (Urgences Campus)',
      },
    },
  },

  // =========================================================================
  // MODULE 7 — RÉALISER MES TRAVAUX
  // =========================================================================
  7: {
    startNodeId: 'm7_start',
    nodes: {
      m7_start: {
        type: 'choice',
        badge: 'Mon problème · Départ',
        avatar: '/images/sare-ai/avatar_garcon_pixar.jpg',
        title: 'Où en es-tu dans ton travail écrit ou oral ?',
        subtitle: 'Choisis ton blocage du moment :',
        choices: [
          {
            id: 'c7_plan',
            emoji: '📄',
            title: 'Page blanche : j’ai la consigne mais je n’arrive pas à démarrer ni à trouver un plan',
            desc: 'Obtenir 2 propositions de plan structuré sans laisser l’IA rédiger à ta place.',
            nextNodeId: 'm7_a1_explain',
          },
          {
            id: 'c7_review',
            emoji: '✍️',
            title: 'J’ai déjà écrit un brouillon : je veux corriger mes fautes et gagner en clarté',
            desc: 'Faire relire et améliorer ton texte tout en gardant ton propre style.',
            nextNodeId: 'm7_b1_explain',
          },
          {
            id: 'c7_oral',
            emoji: '🎤',
            title: 'Je dois présenter un diaporama (PowerPoint) ou défendre mon travail/TFE à l’oral',
            desc: 'Structurer des slides claires et s’entraîner aux questions du jury.',
            nextNodeId: 'm7_c1_explain',
          },
          {
            id: 'c7_test_final',
            emoji: '🎓',
            title: 'Je veux tester mes connaissances avec Le Banc d’Essai du Jury (Exercice final)',
            desc: '5 épreuves TFE & soutenance en 3D Pixar avec voix, justifications et cinématiques (sans score).',
            nextNodeId: 'm7_test_final',
          },
        ],
      },

      // --- 7A : Page blanche & Plan ---
      m7_a1_explain: {
        type: 'explain',
        badge: 'Rester auteur de son travail',
        avatar: '/images/sare-ai/avatar_garcon_pixar.jpg',
        title: 'Utiliser l’IA comme sparring-partner, jamais comme rédacteur fantôme',
        text: "Si tu demandes « Écris-moi 4 pages sur… », tu obtiens un texte générique et un risque de sanction académique. À la place, demande à l’IA de t’aider à structurer TES idées.",
        bullets: [
          { icon: '🗺️', title: 'Comparer 2 plans possibles', desc: 'Tu gardes le dernier mot sur l’angle choisi selon le cours du prof.' },
          { icon: '💬', title: 'Te faire poser 3 questions', desc: 'Ses questions t’aident à débloquer tes propres arguments.' },
        ],
        nextLabel: 'Voir les outils gratuits pour structurer',
        nextNodeId: 'm7_a2_tools',
      },
      m7_a2_tools: {
        type: 'tools',
        badge: 'Quel outil utiliser ?',
        title: 'Les meilleurs outils gratuits pour bâtir ton plan',
        tools: [
          { id: 'tool-copilot-hech', name: 'Microsoft Copilot (HECh 365)', pricing: 'Inclus @hech.be', strength: 'Parfait pour structurer un plan en respectant la confidentialité si ton travail parle d’un stage.', limit: 'Relis toujours la consigne exacte du professeur pour vérifier les critères.', url: 'https://m365.cloud.microsoft/chat' },
          { id: 'tool-claude', name: 'Claude (Anthropic)', pricing: 'Gratuit (quota)', strength: 'Excellent pour organiser des idées complexes en plans logiques et nuancés.', limit: 'Ne le laisse pas rédiger les paragraphes à ta place.', url: 'https://claude.ai/' },
        ],
        nextLabel: 'Copier le prompt « Plan sans tricher »',
        nextNodeId: 'm7_a3_prompt',
      },
      m7_a3_prompt: {
        type: 'prompt',
        badge: 'Comment lui demander ?',
        title: 'Prompt « 2 plans sans rédiger à ma place »',
        promptId: 'prompt-7-plan-safe',
        promptTitle: 'Construire un plan de travail / TFE sans tricher',
        template: "Je dois réaliser un travail académique sur « {sujet} ». Consigne exacte de mon prof : « {consigne} ». Ne rédige PAS le texte à ma place. Propose-moi 2 plans détaillés équilibrés (intro, 3 parties, conclusion) et pose-moi 3 questions pour m'aider à choisir mon propre angle.",
        fields: [
          { key: 'sujet', label: 'Sujet du travail', defaultValue: 'la prévention du décrochage ou la transition en PME' },
          { key: 'consigne', label: 'Consigne du prof', defaultValue: 'analyser 2 pistes concrètes en 5 pages' },
        ],
        nextLabel: 'Terminer cet itinéraire',
        nextNodeId: 'm7_end',
      },

      // --- 7B : Relecture de brouillon ---
      m7_b1_explain: {
        type: 'explain',
        badge: 'Améliorer MON brouillon',
        avatar: '/images/sare-ai/avatar_fille_pixar.jpg',
        title: 'Progresser en écriture sans effacer ta propre voix',
        text: "Pour que ton texte reste 100 % authentique (et que tu puisses le défendre à l'oral !), demande à l'IA d'agir comme un professeur relecteur : pointer tes fautes et tes phrases lourdes, plutôt que de tout réécrire.",
        bullets: [
          { icon: '✏️', title: '1. Corriger l’orthographe & la syntaxe', desc: 'Les correcteurs spécialisés t’expliquent chaque faute pour ne plus la refaire.' },
          { icon: '💡', title: '2. Vérifier la fluidité des transitions', desc: 'Demande 3 conseils ciblés par paragraphe.' },
        ],
        nextLabel: 'Voir les outils gratuits de relecture',
        nextNodeId: 'm7_b2_tools',
      },
      m7_b2_tools: {
        type: 'tools',
        badge: 'Quel outil utiliser ?',
        title: 'Tes outils gratuits de relecture & d’orthographe',
        tools: [
          { id: 'tool-languagetool', name: 'LanguageTool / MerciApp', pricing: 'Gratuit', strength: 'Repère fautes d’accord, ponctuation et lourdeurs directement dans ton navigateur ou Word.', limit: 'Les suggestions de style avancé sont parfois payantes.', url: 'https://languagetool.org/fr' },
          { id: 'tool-copilot-hech', name: 'Copilot (HECh 365) / Euria', pricing: 'Inclus / Gratuit RGPD', strength: 'Parfait pour relire un brouillon de stage confidentiel et vérifier la logique de ton argument.', limit: 'Relis toujours la phrase finale pour être sûr qu’elle reflète exactement ta pensée.', url: 'https://m365.cloud.microsoft/chat' },
        ],
        nextLabel: 'Copier le prompt « Relecteur bienveillant »',
        nextNodeId: 'm7_b3_prompt',
      },
      m7_b3_prompt: {
        type: 'prompt',
        badge: 'Comment lui demander ?',
        title: 'Prompt Relecteur bienveillant',
        promptId: 'prompt-7-review-safe',
        promptTitle: 'Faire relire mon brouillon sans le réécrire',
        template: "Agis comme un relecteur exigeant et bienveillant en Haute École. Voici un paragraphe que j'ai rédigé sur {sujet} : « [COLLER MON PARAGRAPHE] ». Ne réécris pas tout à ma place : 1) signale les fautes d'orthographe/syntaxe, 2) repère les phrases floues, 3) donne-moi 3 conseils précis pour l'améliorer.",
        fields: [
          { key: 'sujet', label: 'Thème de mon texte', defaultValue: 'mon analyse de terrain / rapport de stage' },
        ],
        nextLabel: 'Terminer cet itinéraire',
        nextNodeId: 'm7_end',
      },

      // --- 7C : Slides & Oral ---
      m7_c1_explain: {
        type: 'explain',
        badge: 'Réussir l’oral & le diaporama',
        avatar: '/images/sare-ai/avatar_garcon_pixar.jpg',
        title: 'Une diapo = 1 idée visuelle courte (pas un mur de texte !)',
        text: "Le piège classique à la HECh : lire des paragraphes entiers copiés-collés sur PowerPoint. Utilise l'IA pour condenser tes slides et simuler les questions du jury.",
        bullets: [
          { icon: '📊', title: 'Slides ultra-légères', desc: 'Max 3 à 4 points courts + 1 chiffre clé ou schéma par diapositive.' },
          { icon: '🎙️', title: 'Répétition orale active', desc: 'Utilise le mode vocal pour répondre à des questions imprévues.' },
        ],
        nextLabel: 'Voir les outils gratuits + mini-test',
        nextNodeId: 'm7_c2_tools',
      },
      m7_c2_tools: {
        type: 'tools',
        badge: 'Quel outil utiliser ?',
        title: 'Tes outils gratuits pour tes slides & ton oral',
        tools: [
          { id: 'tool-gamma', name: 'Gamma / Canva Éducation', pricing: 'Gratuit', strength: 'Met en page des diapositives aérées et modernes à partir de ton plan.', limit: 'Allège toujours le texte généré avant de passer devant ton jury !', url: 'https://gamma.app/' },
          { id: 'tool-chatgpt', name: 'ChatGPT (mode vocal) / Copilot HECh', pricing: 'Gratuit / Inclus', strength: 'Permet de simuler un jury bienveillant qui te pose 3 questions après ton pitch.', limit: 'Ne mémorise pas un script mot pour mot : entraîne-toi à expliquer avec tes mots.', url: 'https://chatgpt.com/' },
        ],
        nextLabel: 'Faire le mini-défi Diapo / Oral',
        nextNodeId: 'm7_c3_challenge',
      },
      m7_c3_challenge: {
        type: 'widget',
        widgetType: 'legacy-challenge',
        challengeId: 'brouillon-pro',
        badge: 'Mini-défi · Du Brouillon au Travail Pro',
        title: 'Teste ton œil sur la bonne structure et la bonne diapo',
        nextLabel: 'Passer à l’exercice final : Le Banc d’Essai du Jury',
        nextNodeId: 'm7_test_final',
      },

      m7_test_final: {
        type: 'widget',
        widgetType: 'scenario-final-game',
        gameModuleId: 7,
        badge: 'Exercice final · Point 7',
        title: 'Le Banc d’Essai du Jury — Du Plan à la Soutenance',
        subtitle: 'Démasque le blabla IA, choisis la slide claire et réponds avec authenticité devant le jury (sans score).',
        nextLabel: 'Clôturer le Point 7',
        nextNodeId: 'm7_end',
      },

      m7_end: {
        type: 'end',
        avatar: '/images/sare-ai/avatar_fille_pixar.jpg',
        title: 'Itinéraire Travaux terminé !',
        summary: 'Plan clair, relecture rigoureuse et slides percutantes : tu restes 100 % maître de ton travail.',
        testNodeId: 'm7_test_final',
        testLabel: '🎤 Jouer à l’exercice final (Le Banc d’Essai du Jury)',
      },
    },
  },

  // =========================================================================
  // MODULE 8 — ÉVALUER LES PRODUCTIONS DE L'IA & COMPRENDRE LES ENJEUX
  // =========================================================================
  8: {
    startNodeId: 'm8_start',
    nodes: {
      m8_start: {
        type: 'choice',
        badge: 'Mon problème · Départ',
        avatar: '/images/sare-ai/avatar_fille_pixar.jpg',
        title: 'Quelle question te poses-tu sur les réponses de l’IA ?',
        subtitle: 'Choisis ton itinéraire étape par étape :',
        choices: [
          {
            id: 'c8_verif',
            emoji: '🔎',
            title: 'Comment savoir si la réponse de l’IA est vraie et de bonne qualité scientifique ?',
            desc: 'Appliquer la grille express V.E.R.I.F. et débusquer les pièges cachés.',
            nextNodeId: 'm8_a1_explain',
          },
          {
            id: 'c8_ethics',
            emoji: '⚖️',
            title: 'Ai-je le droit de l’utiliser à la HECh ? (Plagiat, transparence, RGPD, écologie)',
            desc: 'Les règles claires, la phrase de déclaration à copier et le Feu Tricolore.',
            nextNodeId: 'm8_b1_explain',
          },
          {
            id: 'c8_test_final',
            emoji: '🏛️',
            title: 'Je veux tester mes connaissances avec Le Tribunal V.E.R.I.F. (Exercice final)',
            desc: '5 affaires éthiques, RGPD & sobriété en 3D Pixar avec voix, justifications et cinématiques (sans score).',
            nextNodeId: 'm8_test_final',
          },
        ],
      },

      // --- 8A : Qualité & méthode VERIF ---
      m8_a1_explain: {
        type: 'explain',
        badge: 'Esprit critique face à l’IA',
        avatar: '/images/sare-ai/avatar_garcon_pixar.jpg',
        title: 'Une réponse fluide ≠ une réponse vraie !',
        text: "Les LLM sont des champions de la mise en forme : même quand ils inventent un fait, une date ou une étude, leur phrase paraît 100 % crédible. Applique le réflexe V.E.R.I.F. en 5 lettres :",
        bullets: [
          { icon: '✅', title: 'V · Vérifier les faits & sources', desc: 'Croiser chiffres, dates et citations avec ton cours ou Google Scholar.' },
          { icon: '🎯', title: 'É · Évaluer & R · Repérer les biais', desc: 'Le raisonnement répond-il à TA consigne ? Supprime les phrases creuses.' },
          { icon: '✍️', title: 'I · Intégrer ta touche & F · Formuler la transparence', desc: 'Ajoute tes propres exemples et déclare ton usage si demandé.' },
        ],
        nextLabel: 'Passer au mini-défi : repère les pièges !',
        nextNodeId: 'm8_a2_challenge',
      },

      m8_a2_challenge: {
        type: 'widget',
        widgetType: 'legacy-challenge',
        challengeId: 'crash-test-critique',
        badge: 'Mini-défi · Le Crash-Test Critique',
        title: 'Débusque les pièges puis passe le Feu Tricolore',
        nextLabel: 'Terminer cet itinéraire',
        nextNodeId: 'm8_end',
      },

      // --- 8B : Règles HECh, RGPD & Écologie ---
      m8_b1_explain: {
        type: 'explain',
        badge: 'Éthique, RGPD & Sobriété écologique',
        avatar: '/images/sare-ai/avatar_fille_pixar.jpg',
        title: '3 règles simples pour rester 100 % carré à la HECh',
        text: "Utiliser l'IA de manière responsable en Haute École repose sur trois principes clairs :",
        bullets: [
          { icon: '📜', title: 'Intégrité académique', desc: 'Utiliser l’IA pour comprendre, structurer ou corriger = OUI (en restant transparent). Lui faire rédiger un travail à ta place = FRAUDE.' },
          { icon: '🛡️', title: 'Protection RGPD', desc: 'Jamais de noms d’élèves, patients, clients ou données confidentielles dans une IA publique (utilise Copilot @hech.be ou Euria).' },
          { icon: '🌍', title: 'Sobriété numérique', desc: 'Chaque requête consomme eau et électricité : utilise un vrai dictionnaire ou moteur simple pour une question basique, et rédige des prompts précis.' },
        ],
        nextLabel: 'Obtenir le modèle de déclaration HECh à copier',
        nextNodeId: 'm8_b2_prompt',
      },

      m8_b2_prompt: {
        type: 'prompt',
        badge: 'Transparence académique',
        title: 'Phrase de déclaration transparente à coller dans ton travail',
        subtitle: 'Adapte cette mention honnête en fin de travail ou de TFE selon les consignes de ton enseignant :',
        promptId: 'prompt-8-declare',
        promptTitle: 'Déclaration d’usage transparent de l’IA (HECh)',
        template: "Dans le cadre de ce travail sur {travail}, j'ai utilisé l'outil {outil} uniquement comme assistant pour {usage}. L'ensemble des idées, de l'analyse critique, de la vérification des sources et de la rédaction finale a été réalisé et validé personnellement par mes soins.",
        fields: [
          { key: 'travail', label: 'Nom de mon travail', defaultValue: 'mon dossier / TFE' },
          { key: 'outil', label: 'Outil utilisé', defaultValue: 'Microsoft Copilot (HECh 365) / NotebookLM' },
          { key: 'usage', label: 'Usage exact', defaultValue: 'structurer le plan initial et relire l’orthographe' },
        ],
        nextLabel: 'Tester le Feu Tricolore Éthique & Écolo',
        nextNodeId: 'm8_b3_challenge',
      },

      m8_b3_challenge: {
        type: 'widget',
        widgetType: 'legacy-challenge',
        challengeId: 'crash-test-critique',
        badge: 'Mini-défi · Crash-Test Critique',
        title: 'Entraîne ton réflexe critique & écologique',
        nextLabel: 'Passer à l’exercice final : Le Tribunal V.E.R.I.F.',
        nextNodeId: 'm8_test_final',
      },

      m8_test_final: {
        type: 'widget',
        widgetType: 'scenario-final-game',
        gameModuleId: 8,
        badge: 'Exercice final · Point 8',
        title: 'Le Tribunal Critique V.E.R.I.F. — Éthique & Sobriété',
        subtitle: 'Tranche 5 affaires étudiantes réelles (V.E.R.I.F., RGPD, transparence, sobriété, responsabilité) sans aucun score.',
        nextLabel: 'Clôturer le Point 8',
        nextNodeId: 'm8_end',
      },

      m8_end: {
        type: 'end',
        avatar: '/images/sare-ai/avatar_garcon_pixar.jpg',
        title: 'Itinéraire Évaluation & Enjeux terminé !',
        summary: 'Tu maîtrises la méthode V.E.R.I.F., la transparence HECh, le RGPD et la sobriété numérique. Pense à garder le mémo dans Mon Carnet IA.',
        testNodeId: 'm8_test_final',
        testLabel: '⚖️ Jouer à l’exercice final (Le Tribunal V.E.R.I.F.)',
      },
    },
  },
};
