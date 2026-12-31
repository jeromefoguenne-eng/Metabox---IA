/**
 * Données des 4 Exercices Finaux Scénarisés (Points 5, 6, 7 et 8 — SARE · HECh)
 * Même ADN que le Tinder des IA (Point 4) :
 * - Casting Fille / Garçon / Non-déterminé + voix neurales françaises
 * - 5 situations concrètes transversales sans score
 * - Questions intégrées dans la fenêtre de jeu + bouton d'inspection
 * - Justification obligatoire sur chaque bon choix + Cinématiques Récompense / Défaite
 */

export const SARE_FINAL_GAMES = {
  // =========================================================================
  // POINT 5 — RÉALISER MES RECHERCHES : LE BUREAU DES VÉRITÉS
  // =========================================================================
  5: {
    moduleId: 5,
    badge: 'Exercice final · Point 5',
    title: 'Le Bureau des Vérités — Démasque les fausses sources',
    shortName: 'Le Bureau des Vérités',
    locationLabel: 'Bibliothèque HECh',
    stagePlanId: 'p5_stage_library',
    rewardPlanId: 'p5_cinematic_reward',
    defeatPlanId: 'p5_cinematic_defeat',
    prologue: {
      narration:
        "À la bibliothèque du campus HECh, tu dois boucler la bibliographie de ton dossier. Cinq assistants de recherche viennent tour à tour te proposer des méthodes et des articles… mais certains inventent des sources !",
      greeting:
        "« Bienvenue au Bureau des Vérités ! Avant de glisser une étude dans ton travail ou ton TFE, passe chaque proposition au crible de nos loupes : auteur, date, éditeur et fidélité aux PDF. »",
      userThought:
        "« Hors de question de citer une étude fantôme ou un blog publicitaire devant mon jury ! Inspectons chaque proposition avant de tamponner. »",
      ctaLabel: 'Ouvrir le premier dossier de recherche',
    },
    epilogue: {
      speaker: 'Équipe Recherche & Bibliothèque HECh',
      closingSpeech:
        "« Bravo ! Tu ne te fais plus piéger par les fausses citations ni par les blogs déguisés. Tes mots-clés, tes loupes critiques et NotebookLM font de toi un vrai détective des sources ! »",
    },
    coreToolkit: [
      { id: 'tool-consensus', name: 'Consensus / Semantic Scholar', pricing: 'Gratuit', strength: 'Interroge de vrais articles scientifiques évalués par les pairs avec DOI.', url: 'https://consensus.app/' },
      { id: 'tool-perplexity', name: 'Perplexity', pricing: 'Gratuit', strength: 'Recherche web en direct avec numéros de sources cliquables.', url: 'https://www.perplexity.ai/' },
      { id: 'tool-notebooklm', name: 'NotebookLM (Google)', pricing: '100 % Gratuit', strength: 'Compare et synthétise uniquement TES propres PDF sans inventer hors texte.', url: 'https://notebooklm.google.com/' },
    ],
    situations: [
      {
        id: 'p5_s1_keywords',
        pillarLabel: 'Démarrer avec des mots-clés FR + EN',
        chapterTitle: 'Dossier 1 · Démarrer un sujet TFE',
        situationLabel: 'Situation 1 · Premiers mots-clés',
        sceneSetup:
          "Tu lances tes recherches sur l'absentéisme ou la transition écologique en entreprise. Deux approches s'assoient face à toi au comptoir…",
        situation:
          "« Je démarre mon sujet de recherche et je veux trouver de vraies études scientifiques fiables. Quelle méthode choisir ? »",
        userInnerQuestion:
          "« Si je demande directement 5 références à un chatbot généraliste, risque-t-il de les inventer ? »",
        inspectLabel: '🔎 Passer la Loupe Fiabilité',
        hint:
          "💡 Intuition : Ne demande jamais 5 bibliographies toutes faites à un chatbot ! Demande-lui d'abord des mots-clés scientifiques FR + EN, puis cherche dans Consensus ou Google Scholar.",
        candidates: [
          {
            id: 'p5_c1_bad',
            name: 'Chatbot Express',
            emoji: '🎲',
            tag: 'Références instantanées',
            gradient: 'from-rose-600 via-orange-600 to-amber-600',
            dialogue:
              "« Ne perds pas de temps à chercher ! Tape juste : « Donne-moi 5 études scientifiques récentes avec auteurs et pages », je t'invente une biblio super propre en 3 secondes ! »",
            inspectAnswer:
              "🚨 Alerte Loupe : un LLM généraliste assemble des noms d'auteurs et titres plausibles qui n'existent pas (hallucination bibliographique).",
            isGood: false,
            missMessage:
              "😅 Piège classique ! Demander directement 5 sources à un chatbot généraliste mène souvent à des études inventées de toutes pièces.",
          },
          {
            id: 'p5_c1_good',
            name: 'Consensus & Mots-Clés',
            emoji: '🔑',
            tag: 'Mots-clés FR+EN + Base académique',
            gradient: 'from-emerald-600 via-teal-600 to-cyan-600',
            dialogue:
              "« Commençons par traduire ton sujet en 6 mots-clés scientifiques français et anglais, puis lançons-les dans Google Scholar ou Consensus pour lire de vraies études ! »",
            inspectAnswer:
              "✅ Loupe OK : les mots-clés bilingues FR + EN ouvrent accès aux vraies revues scientifiques internationales vérifiables.",
            isGood: true,
          },
        ],
        askReason:
          "« Bien joué ! Dis-moi vite : pourquoi passer par des mots-clés FR + EN dans une base académique ? »",
        justificationOptions: [
          {
            id: 'p5_j1_ok',
            text: "Pour interroger de vraies études évaluées par les pairs (avec DOI vérifiable) au lieu de laisser un chatbot inventer des titres.",
            isCorrect: true,
          },
          {
            id: 'p5_j1_b1',
            text: "Parce que les moteurs académiques rédigent automatiquement tout le TFE à ta place.",
            isCorrect: false,
            wrongReason: "Non ! Les moteurs académiques te donnent de vraies études à lire et analyser toi-même.",
          },
          {
            id: 'p5_j1_b2',
            text: "Parce qu'il est interdit d'utiliser des mots-clés en français à la HECh.",
            isCorrect: false,
            wrongReason: "Faux : combiner français ET anglais multiplie simplement tes chances de trouver les meilleures études !",
          },
        ],
        justificationSummary: "Toujours traduire son sujet en mots-clés FR + EN puis interroger de vraies bases (Google Scholar, Consensus, Cairn).",
        matchMessage: "💚 Dossier 1 validé ! Tes mots-clés bilingues ouvrent la porte aux vraies publications scientifiques.",
        recommendedToolId: 'tool-consensus',
        recommendedToolName: 'Consensus / Google Scholar',
      },
      {
        id: 'p5_s2_doi',
        pillarLabel: 'Vérifier l’auteur et le DOI',
        chapterTitle: 'Dossier 2 · L’étude mystère',
        situationLabel: 'Situation 2 · Auteur & DOI',
        sceneSetup:
          "Deux références académiques arrivent sur le bureau : l'une porte un DOI vérifiable, l'autre a un titre magnifique mais introuvable…",
        situation:
          "« Quelle référence puis-je réellement intégrer dans ma bibliographie de travail ou de TFE ? »",
        userInnerQuestion:
          "« L'auteur, la revue et le numéro DOI existent-ils vraiment quand je clique dessus ? »",
        inspectLabel: '🔎 Passer la Loupe Auteur & DOI',
        hint:
          "💡 Intuition : Une vraie référence scientifique est cliquable et traçable (DOI, revue officielle ou dépôt universitaire). Une référence introuvable = poubelle !",
        candidates: [
          {
            id: 'p5_c2_bad',
            name: 'Étude Fantôme',
            emoji: '👻',
            tag: 'Revue introuvable · Sans DOI',
            gradient: 'from-slate-700 via-zinc-700 to-rose-700',
            dialogue:
              "« Regarde ce titre génial : Dupont & Martin (2025), Revue Internationale de Réussite Totale, p. 42-68. Pas besoin de cliquer, le nom fait hyper sérieux ! »",
            inspectAnswer:
              "🚨 Alerte Loupe : aucun DOI, revue introuvable sur Google Scholar et Cairn — 100 % hallucination d'IA !",
            isGood: false,
            missMessage:
              "😅 Attention au bluff ! Un titre qui « fait sérieux » sans DOI ni article réel retrouvé est une citation hallucinée.",
          },
          {
            id: 'p5_c2_good',
            name: 'Article Vérifié (DOI)',
            emoji: '🎓',
            tag: 'Cairn / Scholar · DOI actif',
            gradient: 'from-indigo-600 via-blue-600 to-emerald-600',
            dialogue:
              "« Voici l'article original sur Cairn / PubMed avec son numéro DOI cliquable, le PDF complet et les affiliations universitaires des auteurs ! »",
            inspectAnswer:
              "✅ Loupe OK : DOI valide, auteurs réels rattachés à une université, texte intégral consultable.",
            isGood: true,
          },
        ],
        askReason:
          "« Avant de poser le tampon doré : quel réflexe évite à 100 % les citations inventées ? »",
        justificationOptions: [
          {
            id: 'p5_j2_ok',
            text: "Toujours ouvrir l'article original (via le DOI ou la base académique) avant de le citer dans son travail.",
            isCorrect: true,
          },
          {
            id: 'p5_j2_b1',
            text: "Se fier uniquement à la beauté du titre et au format APA de la citation.",
            isCorrect: false,
            wrongReason: "Une IA formate parfaitement en APA même une étude totalement inventée ! Il faut ouvrir la vraie source.",
          },
          {
            id: 'p5_j2_b2',
            text: "Citer une étude sans jamais vérifier si l'auteur existe.",
            isCorrect: false,
            wrongReason: "Citer une source inexistante pénalise lourdement la crédibilité devant un jury.",
          },
        ],
        justificationSummary: "Règle d'or HECh : ne jamais citer une source qu'on n'a pas ouverte et vérifiée soi-même (DOI / PDF original).",
        matchMessage: "💚 Réflexe anti-hallucination validé ! Tu vérifies toujours le vrai document avant de citer.",
        recommendedToolId: 'tool-perplexity',
        recommendedToolName: 'Perplexity + Google Scholar',
      },
      {
        id: 'p5_s3_blog',
        pillarLabel: 'Distinguer étude fiable & blog sponsorisé',
        chapterTitle: 'Dossier 3 · Pub déguisée ou vraie source ?',
        situationLabel: 'Situation 3 · Éditeur & Biais',
        sceneSetup:
          "Perplexity te renvoie deux liens cliquables sur l'efficacité d'un nouveau produit agricole / outil numérique. Qui est vraiment neutre ?",
        situation:
          "« Les deux liens fonctionnent et parlent de chiffres impressionnants. Lequel mérite d'appuyer mon argumentation ? »",
        userInnerQuestion:
          "« Qui finance ce site ? Est-ce une institution publique/scientifique ou une marque qui vend son propre produit ? »",
        inspectLabel: '🏛️ Passer la Loupe Éditeur',
        hint:
          "💡 Intuition : Un lien cliquable ne veut pas dire source scientifique ! Vérifie toujours qui publie : organisme officiel / université vs site commercial.",
        candidates: [
          {
            id: 'p5_c3_bad',
            name: 'Blog « Top-Produit »',
            emoji: '🛍️',
            tag: 'Article sponsorisé',
            gradient: 'from-amber-600 via-orange-600 to-rose-600',
            dialogue:
              "« Selon notre propre sondage interne, notre solution améliore les résultats de 98 % ! Lien cliquable garanti, clique sur Acheter en bas de page ! »",
            inspectAnswer:
              "🚨 Alerte Loupe : conflit d'intérêt évident — blog marketing qui vend sa propre solution sans méthodologie transparente.",
            isGood: false,
            missMessage:
              "😅 Un lien cliquable peut mener vers une pub déguisée ! Il faut toujours identifier l'éditeur et ses intérêts.",
          },
          {
            id: 'p5_c3_good',
            name: 'Rapport Statbel / Revue',
            emoji: '🏛️',
            tag: 'Institution publique / Pairs',
            gradient: 'from-emerald-600 via-teal-600 to-sky-600',
            dialogue:
              "« Voici le rapport officiel Statbel / OCDE (ou revue évaluée par les pairs), avec méthodologie détaillée, échantillon et limites expliquées. »",
            inspectAnswer:
              "✅ Loupe OK : organisme indépendant reconnu, méthode vérifiable et aucun intérêt commercial caché.",
            isGood: true,
          },
        ],
        askReason:
          "« Pourquoi avoir écarté le premier lien pourtant cliquable ? »",
        justificationOptions: [
          {
            id: 'p5_j3_ok',
            text: "Parce qu'un lien fonctionnel peut être biaisé ou commercial : il faut évaluer l'éditeur et la méthodologie.",
            isCorrect: true,
          },
          {
            id: 'p5_j3_b1',
            text: "Parce que tous les liens donnés par Perplexity sont automatiquement scientifiques.",
            isCorrect: false,
            wrongReason: "Justement non ! Perplexity renvoie le web réel, qui contient aussi des blogs marketing à filtrer.",
          },
          {
            id: 'p5_j3_b2',
            text: "Parce que les chiffres ronds comme 98 % sont toujours vrais.",
            isCorrect: false,
            wrongReason: "Un chiffre spectaculaire sans méthode est souvent le premier signe d'un argument publicitaire.",
          },
        ],
        justificationSummary: "Un lien cliquable n'est pas forcément fiable : vérifier l'éditeur, l'indépendance et la méthodologie.",
        matchMessage: "💚 Œil critique affûté ! Tu sais repérer les conflits d'intérêts derrière un lien web.",
        recommendedToolId: 'tool-perplexity',
        recommendedToolName: 'Perplexity (avec vérification)',
      },
      {
        id: 'p5_s4_date',
        pillarLabel: 'Contrôler la fraîcheur des données',
        chapterTitle: 'Dossier 4 · Le piège des chiffres périmés',
        situationLabel: 'Situation 4 · Date de publication',
        sceneSetup:
          "Tu cherches l'état actuel du télétravail ou de la réglementation belge. Deux statistiques apparaissent sur ton écran…",
        situation:
          "« Laquelle de ces deux données est pertinente pour décrire la situation actuelle dans mon dossier ? »",
        userInnerQuestion:
          "« De quelle année date cette étude ? Le contexte légal ou économique a-t-il changé depuis ? »",
        inspectLabel: '📅 Passer la Loupe Date',
        hint:
          "💡 Intuition : Sur un sujet évolutif (droit, numérique, santé, économie), une statistique d'il y a 12 ans est obsolète — vérifie toujours l'année !",
        candidates: [
          {
            id: 'p5_c4_bad',
            name: 'Enquête 2011',
            emoji: '🕸️',
            tag: 'Données anciennes (2011)',
            gradient: 'from-stone-600 via-amber-700 to-rose-700',
            dialogue:
              "« Super chiffre bien clair : seulement 4 % des employés belges utilisent la visioconférence ! Bon… l'enquête date de 2011, mais ça remplit le paragraphe ! »",
            inspectAnswer:
              "🚨 Alerte Loupe : source obsolète (2011), totalement dépassée sur un sujet qui a explosé après 2020.",
            isGood: false,
            missMessage:
              "😅 Attention à la date ! Citer une statistique de 2011 comme si elle décrivait la réalité actuelle fausse toute ton analyse.",
          },
          {
            id: 'p5_c4_good',
            name: 'Baromètre récent (2024-2025)',
            emoji: '📅',
            tag: 'Données actualisées',
            gradient: 'from-sky-600 via-indigo-600 to-emerald-600',
            dialogue:
              "« Voici les chiffres officiels publiés cette année (2024-2025) avec le contexte belge exact et l'évolution comparée sur 5 ans. »",
            inspectAnswer:
              "✅ Loupe OK : date récente, périmètre géographique adapté (Belgique / UE) et méthodologie actuelle.",
            isGood: true,
          },
        ],
        askReason:
          "« Quel réflexe indispensable viens-tu d'appliquer sur ce dossier ? »",
        justificationOptions: [
          {
            id: 'p5_j4_ok',
            text: "Vérifier l'année et le contexte géographique d'une statistique avant de la présenter comme actuelle.",
            isCorrect: true,
          },
          {
            id: 'p5_j4_b1',
            text: "Écarter systématiquement toute théorie historique, même en philosophie ou histoire.",
            isCorrect: false,
            wrongReason: "Une théorie fondatrice ancienne reste utile si elle est datée comme telle ; ce sont les chiffres présentés comme « actuels » qui doivent être récents !",
          },
          {
            id: 'p5_j4_b2',
            text: "Ne jamais mentionner l'année des études dans son texte.",
            isCorrect: false,
            wrongReason: "Au contraire, indiquer toujours l'auteur et l'année (ex. Statbel, 2025) est la base de la rigueur académique.",
          },
        ],
        justificationSummary: "Toujours vérifier l'année de publication et le périmètre géographique avant de citer un chiffre comme actuel.",
        matchMessage: "💚 Loupe Date validée ! Tes données reflètent bien la réalité actuelle.",
        recommendedToolId: 'tool-perplexity',
        recommendedToolName: 'Perplexity / Statbel',
      },
      {
        id: 'p5_s5_compare_pdfs',
        pillarLabel: 'Comparer uniquement TES vrais PDF',
        chapterTitle: 'Dossier 5 · Synthétiser 3 articles sans rien inventer',
        situationLabel: 'Situation 5 · Croiser ses sources',
        sceneSetup:
          "Tu as téléchargé 3 vrais articles PDF validés par ton promoteur. Tu veux un tableau comparatif fidèle de leurs conclusions…",
        situation:
          "« Quel outil gratuit choisir pour comparer uniquement mes 3 PDF en citant les passages exacts, sans aucun ajout hors texte ? »",
        userInnerQuestion:
          "« Quel outil reste strictement enfermé dans MES 3 PDF importés avec renvois cliquables vers les paragraphes ? »",
        inspectLabel: '📚 Vérifier la fidélité aux PDF',
        hint:
          "💡 Intuition : C'est le royaume de NotebookLM : tu importes tes 3 PDF et il compare les points d'accord et désaccord avec citations numérotées de tes fichiers !",
        candidates: [
          {
            id: 'p5_c5_bad',
            name: 'Résumé de mémoire',
            emoji: '🌫️',
            tag: 'Sans importer les PDF',
            gradient: 'from-slate-700 via-purple-700 to-rose-700',
            dialogue:
              "« Donne-moi juste les titres des 3 articles dans un chat classique, je vais deviner leurs conclusions de mémoire sans ouvrir tes PDF ! »",
            inspectAnswer:
              "🚨 Alerte Loupe : résumer un article uniquement à partir de son titre mène à des contresens et fausses attributions.",
            isGood: false,
            missMessage:
              "😅 Jamais de résumé « de mémoire » sur un simple titre ! Il faut fournir les vrais PDF dans un outil dédié.",
          },
          {
            id: 'p5_c5_good',
            name: 'NotebookLM',
            emoji: '📚',
            tag: '100 % sur TES PDF · Citations exactes',
            gradient: 'from-indigo-600 via-violet-600 to-emerald-600',
            dialogue:
              "« Importe tes 3 PDF ici : je dresse un tableau comparatif (auteurs, méthode, points d'accord et limites) avec un renvoi cliquable vers la page exacte de chaque fichier ! »",
            inspectAnswer:
              "✅ Loupe OK : travail en vase clos sur tes 3 PDF vérifiés, citations de passages cliquables.",
            isGood: true,
          },
        ],
        askReason:
          "« Dernière justification : pourquoi NotebookLM est-il idéal pour cette étape ? »",
        justificationOptions: [
          {
            id: 'p5_j5_ok',
            text: "Il compare uniquement les 3 PDF que j'ai importés et pointe les passages exacts, évitant les inventions extérieures.",
            isCorrect: true,
          },
          {
            id: 'p5_j5_b1',
            text: "Parce qu'il remplace la lecture personnelle et rédige la revue de littérature à ma place.",
            isCorrect: false,
            wrongReason: "Non : le tableau comparatif t'aide à structurer ta lecture, mais c'est toi qui rédiges et analyses.",
          },
          {
            id: 'p5_j5_b2',
            text: "Parce qu'il cherche des rumeurs sur les réseaux sociaux en complément.",
            isCorrect: false,
            wrongReason: "C'est l'inverse : NotebookLM ne sort pas sur le web !",
          },
        ],
        justificationSummary: "NotebookLM croise uniquement tes PDF validés avec citations précises des passages.",
        matchMessage: "💚 Bureau des Vérités complété ! Ta démarche de recherche est 100 % rigoureuse.",
        recommendedToolId: 'tool-notebooklm',
        recommendedToolName: 'NotebookLM (Google)',
      },
    ],
  },

  // =========================================================================
  // POINT 6 — ORGANISER MON TEMPS DE TRAVAIL : URGENCES CAMPUS
  // =========================================================================
  6: {
    moduleId: 6,
    badge: 'Exercice final · Point 6',
    title: 'Urgences Campus — Le Coach du Blocus',
    shortName: 'Urgences Campus',
    locationLabel: 'Bureau d’étude HECh',
    stagePlanId: 'p6_stage_blocus',
    rewardPlanId: 'p6_cinematic_reward',
    defeatPlanId: 'p6_cinematic_defeat',
    prologue: {
      narration:
        "Semaine chargée à la HECh : deux examens approchent, un dossier est à rendre et la fatigue guette. Plusieurs stratégies d'organisation se présentent à ton bureau…",
      greeting:
        "« Salut ! Prêt à transformer le stress du blocus en semaine fluide ? Teste les propositions de planning qui arrivent et écarte celles qui mènent droit au mur ! »",
      userThought:
        "« Un planning généré par IA peut vite être irréaliste si je ne le recadre pas. Vérifions pauses, priorités et micro-étapes ! »",
      ctaLabel: 'Démarrer la semaine de blocus',
    },
    epilogue: {
      speaker: 'Coach Organisation HECh',
      closingSpeech:
        "« Super semaine ! Tu sais maintenant rejeter les plannings irréalistes, découper les grosses tâches en tranches de 15 minutes et garder ton énergie pour l'essentiel. »",
    },
    coreToolkit: [
      { id: 'tool-goblin', name: 'Goblin.tools (Magic ToDo)', pricing: '100 % Gratuit', strength: 'Découpe une tâche angoissante en micro-actions faciles à cocher.', url: 'https://goblin.tools/' },
      { id: 'tool-pomofocus', name: 'Pomofocus', pricing: '100 % Gratuit', strength: 'Minuteur 25 min focus / 5 min pause pour avancer sans s’épuiser.', url: 'https://pomofocus.io/' },
      { id: 'tool-copilot-hech', name: 'Copilot (HECh 365) Planificateur', pricing: 'Inclus @hech.be', strength: 'Construit un planning réaliste jour par jour avec pauses et journée tampon.', url: 'https://m365.cloud.microsoft/chat' },
    ],
    situations: [
      {
        id: 'p6_s1_burnout',
        pillarLabel: 'Recadrer un planning IA irréaliste',
        chapterTitle: 'Défi 1 · Le planning surhumain',
        situationLabel: 'Situation 1 · Pauses & Réalisme',
        sceneSetup:
          "Tu as demandé un planning de blocus à un chatbot. Deux versions s'affichent devant toi : laquelle tiendra vraiment plus de 48 h ?",
        situation:
          "« Il me reste 6 jours avant mes examens. Quel planning généré par IA dois-je accepter ? »",
        userInnerQuestion:
          "« Est-ce que ce planning respecte mon sommeil, mes pauses et le rappel actif… ou va-t-il m'épuiser dès mardi ? »",
        inspectLabel: '⚖️ Vérifier l’équilibre Pauses & Sommeil',
        hint:
          "💡 Intuition : Un planning de 10 h non-stop sans pause ni sport échoue en 2 jours. Choisis des blocs de 50 min (ou Pomodoro) avec pauses et rappel actif !",
        candidates: [
          {
            id: 'p6_c1_bad',
            name: 'Planning Robot 10h',
            emoji: '🤖',
            tag: '0 pause · 8h–23h non-stop',
            gradient: 'from-rose-600 via-red-600 to-orange-600',
            dialogue:
              "« Voici ton emploi du temps optimal : 5 heures de lecture passive le matin, 5 heures l'après-midi, 0 pause, et révision finale jusqu'à 1 h du matin ! »",
            inspectAnswer:
              "🚨 Alerte Équilibre : surcharge cognitive assurée ! Sans pause ni sommeil, le cerveau ne consolide pas la mémoire.",
            isGood: false,
            missMessage:
              "😅 Surchauffe garantie ! Un planning sans pause ni sommeil ne tient jamais plus de 2 jours et sabote ta mémorisation.",
          },
          {
            id: 'p6_c1_good',
            name: 'Planning Humain 50/10',
            emoji: '☕',
            tag: 'Blocs 50 min + Pauses + Rappel actif',
            gradient: 'from-emerald-600 via-teal-600 to-sky-600',
            dialogue:
              "« On travaille en blocs de 50 min avec 10 min de vraie pause, des quiz de rappel actif en fin de journée et soirée libre pour bien dormir ! »",
            inspectAnswer:
              "✅ Équilibre OK : alterne effort concentré, pauses courtes, test actif et récupération nocturne.",
            isGood: true,
          },
        ],
        askReason:
          "« Pourquoi avoir préféré des blocs de 50 min avec pauses au marathon de 10 h ? »",
        justificationOptions: [
          {
            id: 'p6_j1_ok',
            text: "Parce que le cerveau mémorise mieux avec des blocs ciblés, du rappel actif, des pauses et un vrai sommeil.",
            isCorrect: true,
          },
          {
            id: 'p6_j1_b1',
            text: "Parce qu'il ne faut jamais étudier plus de 10 minutes par semaine.",
            isCorrect: false,
            wrongReason: "Non : on vise la régularité et l'efficacité (blocs de 25 à 50 min), pas le zéro effort !",
          },
          {
            id: 'p6_j1_b2',
            text: "Parce que l'IA ne sait pas écrire d'horaires après 18 h.",
            isCorrect: false,
            wrongReason: "L'IA peut proposer n'importe quel horaire — c'est à toi d'imposer des règles humaines réalistes.",
          },
        ],
        justificationSummary: "Toujours imposer à l'IA des blocs courts (25–50 min), de vraies pauses, du rappel actif et du sommeil.",
        matchMessage: "💚 Planning sain adopté ! Tu tiendras toute la semaine sans t'épuiser.",
        recommendedToolId: 'tool-pomofocus',
        recommendedToolName: 'Pomofocus / Copilot',
      },
      {
        id: 'p6_s2_elephant',
        pillarLabel: 'Découper une tâche paralysante (15 min)',
        chapterTitle: 'Défi 2 · Bloqué devant l’Éléphant',
        situationLabel: 'Situation 2 · Anti-procrastination',
        sceneSetup:
          "Tu fixes la ligne « Faire mon TFE » depuis 40 minutes sans rien taper. Deux conseillers te proposent une réaction…",
        situation:
          "« La tâche me semble gigantesque et je procrastine complètement. Quelle stratégie me débloque tout de suite ? »",
        userInnerQuestion:
          "« Quelle action est suffisamment petite et concrète pour que je puisse la lancer maintenant en 15 minutes ? »",
        inspectLabel: '🪄 Tester le niveau de friction',
        hint:
          "💡 Intuition : On procrastine quand l'action est trop floue ! Goblin.tools (Magic ToDo) découpe un gros projet en micro-actions faciles de 10–15 min.",
        candidates: [
          {
            id: 'p6_c2_bad',
            name: 'Attendre l’Inspiration',
            emoji: '📱',
            tag: 'Tout faire d’un coup demain',
            gradient: 'from-slate-700 via-purple-700 to-rose-700',
            dialogue:
              "« Laisse tomber aujourd'hui, scrolle une heure et demain tu feras 20 pages d'une seule traite quand la motivation viendra ! »",
            inspectAnswer:
              "🚨 Alerte Friction : attendre une motivation magique augmente l'angoisse et repousse encore plus le blocage.",
            isGood: false,
            missMessage:
              "😅 Le piège classique de la procrastination ! L'action crée la motivation, pas l'inverse.",
          },
          {
            id: 'p6_c2_good',
            name: 'Goblin.tools (15 min)',
            emoji: '🪄',
            tag: 'Magic ToDo · 3 micro-actions',
            gradient: 'from-emerald-600 via-indigo-600 to-violet-600',
            dialogue:
              "« Oublie tout le TFE ! On le découpe en 3 micro-actions : 1) ouvrir Word, 2) écrire 3 titres de parties, 3) lancer un minuteur de 15 minutes ! »",
            inspectAnswer:
              "✅ Friction minimale : démarrer une micro-action de 15 min brise instantanément l'effet page blanche.",
            isGood: true,
          },
        ],
        askReason:
          "« Pourquoi le découpage en micro-actions de 15 min débloque-t-il la procrastination ? »",
        justificationOptions: [
          {
            id: 'p6_j2_ok',
            text: "Parce qu'une première action concrète et courte (15 min) réduit l'angoisse et permet de démarrer immédiatement.",
            isCorrect: true,
          },
          {
            id: 'p6_j2_b1',
            text: "Parce que Goblin.tools rédige le travail pendant que tu fais autre chose.",
            isCorrect: false,
            wrongReason: "Goblin.tools ne rédige rien : il découpe simplement ta corvée en étapes claires à cocher !",
          },
          {
            id: 'p6_j2_b2',
            text: "Parce qu'il suffit de 15 minutes au total pour finir un TFE complet.",
            isCorrect: false,
            wrongReason: "15 minutes servent à lancer la machine — et une fois lancé, il est beaucoup plus facile de continuer !",
          },
        ],
        justificationSummary: "Découper une grosse tâche floue en micro-actions de 10–15 min (Goblin.tools + Pomodoro) brise la procrastination.",
        matchMessage: "💚 Blocage brisé ! L'éléphant se mange toujours une bouchée à la fois.",
        recommendedToolId: 'tool-goblin',
        recommendedToolName: 'Goblin.tools (Magic ToDo)',
      },
      {
        id: 'p6_s3_eisenhower',
        pillarLabel: 'Prioriser avec la matrice d’Eisenhower',
        chapterTitle: 'Défi 3 · Quelle tâche passer en premier ?',
        situationLabel: 'Situation 3 · Priorités (Eisenhower)',
        sceneSetup:
          "Il est 14 h et tu as 3 choses sur ta to-do list : choisir la couleur des titres PowerPoint, rendre l'intro de ton dossier demain à 9 h, ou ranger tes anciens dossiers.",
        situation:
          "« Par quelle tâche dois-tu impérativement commencer ton créneau de 14 h ? »",
        userInnerQuestion:
          "« Qu'est-ce qui est à la fois URGENT et IMPORTANT aujourd'hui, versus ce qui me donne juste l'illusion de travailler ? »",
        inspectLabel: '🎯 Passer la grille Eisenhower',
        hint:
          "💡 Intuition : La perfection esthétique (polices, couleurs) est un piège classique ! Commence par ce qui est Urgent + Important (l'intro à rendre demain).",
        candidates: [
          {
            id: 'p6_c3_bad',
            name: 'Beaux Titres PowerPoint',
            emoji: '🎨',
            tag: 'Ni urgent ni prioritaire',
            gradient: 'from-pink-600 via-rose-600 to-amber-600',
            dialogue:
              "« Passe d'abord 2 heures à choisir la plus belle police de caractères et les animations de transition pour ta présentation du mois prochain ! »",
            inspectAnswer:
              "🚨 Alerte Eisenhower : tâche esthétique non urgente qui grignote le temps de ton vrai rendu de demain !",
            isGood: false,
            missMessage:
              "😅 Faux travail productif ! Peaufiner les couleurs attendra que le fond urgent soit terminé.",
          },
          {
            id: 'p6_c3_good',
            name: 'Intro à rendre demain',
            emoji: '🔥',
            tag: 'Urgent + Important (Quadrant 1)',
            gradient: 'from-emerald-600 via-teal-600 to-indigo-600',
            dialogue:
              "« Priorité absolue : on consacre les deux prochains blocs Pomodoro à finaliser et relire ton introduction à rendre demain à 9 h ! »",
            inspectAnswer:
              "✅ Eisenhower OK : Quadrant 1 (Urgent + Important) traité en premier pendant que tu as encore de l'énergie.",
            isGood: true,
          },
        ],
        askReason:
          "« Quel principe de la matrice d'Eisenhower viens-tu d'appliquer ? »",
        justificationOptions: [
          {
            id: 'p6_j3_ok',
            text: "Traiter d'abord ce qui est Urgent ET Important, plutôt que perdre son temps sur des détails esthétiques secondaires.",
            isCorrect: true,
          },
          {
            id: 'p6_j3_b1',
            text: "Toujours commencer par les tâches les plus jolies visuellement.",
            isCorrect: false,
            wrongReason: "Le visuel vient toujours après le fond et les échéances proches !",
          },
          {
            id: 'p6_j3_b2',
            text: "Faire les 3 tâches en même temps en changeant d'onglet toutes les 2 minutes.",
            isCorrect: false,
            wrongReason: "Le multitâche réduit fortement la concentration : une seule priorité par bloc !",
          },
        ],
        justificationSummary: "Matrice d'Eisenhower : traiter en priorité l'Urgent + Important, planifier l'Important non urgent, et reporter les détails.",
        matchMessage: "💚 Priorité verrouillée ! Ton rendu de demain sera prêt sans stress nocturne.",
        recommendedToolId: 'tool-copilot-hech',
        recommendedToolName: 'Copilot / Matrice Eisenhower',
      },
      {
        id: 'p6_s4_energy',
        pillarLabel: 'Adapter les matières à son pic d’énergie',
        chapterTitle: 'Défi 4 · Quand placer le cours le plus dur ?',
        situationLabel: 'Situation 4 · Énergie & Difficulté',
        sceneSetup:
          "Tu dois étudier un gros chapitre de statistiques / droit très dense ET mettre en forme ta bibliographie. Deux créneaux s'affrontent…",
        situation:
          "« À quel moment de ta journée placer le chapitre le plus exigeant pour ton cerveau ? »",
        userInnerQuestion:
          "« Quand mon niveau de concentration est-il au maximum, et quelle tâche garder pour la fin de journée ? »",
        inspectLabel: '🔋 Vérifier la courbe d’énergie',
        hint:
          "💡 Intuition : Place les matières exigeantes (maths, droit, synthèse) sur ton pic de concentration (souvent le matin) et garde les tâches mécaniques pour quand tu es fatigué.",
        candidates: [
          {
            id: 'p6_c4_bad',
            name: 'Stats à 23h30',
            emoji: '🌙',
            tag: 'Fatigue maximale',
            gradient: 'from-indigo-900 via-slate-800 to-rose-800',
            dialogue:
              "« Commence par classer tes fichiers à 9 h, puis attaque les exercices de statistiques complexes à 23 h 30 avec un double café ! »",
            inspectAnswer:
              "🚨 Alerte Énergie : travailler la matière la plus dure en pleine fatigue multiplie par 3 le temps nécessaire et les erreurs.",
            isGood: false,
            missMessage:
              "😅 À 23h30, ton cerveau tourne au ralenti : tu vas relire dix fois la même ligne sans retenir !",
          },
          {
            id: 'p6_c4_good',
            name: 'Matière dure au pic d’énergie',
            emoji: '⚡',
            tag: 'Matin concentré · Mécanique le soir',
            gradient: 'from-amber-500 via-emerald-600 to-teal-600',
            dialogue:
              "« Chapitre dense dès 9 h quand ton cerveau est frais, et mise en forme de la bibliographie en fin d'après-midi ! »",
            inspectAnswer:
              "✅ Énergie OK : tu synchronises la difficulté de la tâche avec ta fraîcheur mentale.",
            isGood: true,
          },
        ],
        askReason:
          "« Pourquoi synchroniser difficulté et pic d'énergie change-t-il tout ? »",
        justificationOptions: [
          {
            id: 'p6_j4_ok',
            text: "On comprend plus vite les notions complexes quand on est frais, et on garde les tâches simples pour les moments de fatigue.",
            isCorrect: true,
          },
          {
            id: 'p6_j4_b1',
            text: "Parce qu'il est interdit d'ouvrir un cours de droit après midi.",
            isCorrect: false,
            wrongReason: "L'idée n'est pas une heure fixe magique, mais de repérer TON pic de concentration personnel.",
          },
          {
            id: 'p6_j4_b2',
            text: "Parce que le café à minuit remplace le sommeil.",
            isCorrect: false,
            wrongReason: "La caféine masque la fatigue mais empêche le sommeil profond qui fixe tes connaissances !",
          },
        ],
        justificationSummary: "Placer les cours complexes sur son pic d'énergie et les tâches mécaniques en fin de journée.",
        matchMessage: "💚 Énergie optimisée ! Tu travailles moins longtemps mais beaucoup plus efficacement.",
        recommendedToolId: 'tool-pomofocus',
        recommendedToolName: 'Pomofocus + Agenda',
      },
      {
        id: 'p6_s5_buffer',
        pillarLabel: 'Prévoir une marge de rattrapage (Tampon)',
        chapterTitle: 'Défi 5 · L’imprévu du jeudi',
        situationLabel: 'Situation 5 · Journée tampon',
        sceneSetup:
          "Jeudi après-midi, un imprévu survient (retard de train ou chapitre plus long que prévu). Deux conceptions du planning s'affrontent…",
        situation:
          "« Comment éviter qu'un seul imprévu fasse s'écrouler tout mon planning de la semaine ? »",
        userInnerQuestion:
          "« Ai-je prévu une soupape de sécurité (créneau tampon) ou mon agenda est-il rempli à 100 % sans aucune marge ? »",
        inspectLabel: '🛡️ Tester la résistance aux imprévus',
        hint:
          "💡 Intuition : Un bon planning ne remplit jamais 100 % des heures ! Garder une demi-journée tampon absorbe les retards sans culpabilité.",
        candidates: [
          {
            id: 'p6_c5_bad',
            name: 'Planning 100 % Serré',
            emoji: '🧱',
            tag: 'Zéro marge · Effet domino',
            gradient: 'from-rose-700 via-orange-700 to-amber-700',
            dialogue:
              "« Remplis chaque quart d'heure du lundi au dimanche sans aucun trou ! Si tu prends 1 h de retard jeudi, tant pis, tout le reste est fichu ! »",
            inspectAnswer:
              "🚨 Alerte Effet Domino : sans marge, le moindre retard décourage et pousse à abandonner tout le planning.",
            isGood: false,
            missMessage:
              "😅 Un planning sans marge casse au premier imprévu ! Garde toujours une soupape de sécurité.",
          },
          {
            id: 'p6_c5_good',
            name: 'Créneau Tampon Intégré',
            emoji: '🛡️',
            tag: '1 demi-journée de rattrapage',
            gradient: 'from-emerald-600 via-cyan-600 to-indigo-600',
            dialogue:
              "« Je laisse volontairement le samedi matin en créneau tampon : s'il y a un imprévu jeudi, on absorbe sans stress — sinon, c'est quartier libre ou bonus ! »",
            inspectAnswer:
              "✅ Résilience OK : ton planning absorbe la vraie vie et reste motivant toute la semaine.",
            isGood: true,
          },
        ],
        askReason:
          "« Pourquoi inclure un créneau tampon dans ton prompt de planning IA ? »",
        justificationOptions: [
          {
            id: 'p6_j5_ok',
            text: "Pour absorber les imprévus et chapitres plus longs que prévu sans faire s'effondrer toute la semaine.",
            isCorrect: true,
          },
          {
            id: 'p6_j5_b1',
            text: "Parce qu'il faut absolument laisser 5 jours vides sur 7.",
            isCorrect: false,
            wrongReason: "Une demi-journée ou une journée tampon suffit pour garder un rythme solide ET souple.",
          },
          {
            id: 'p6_j5_b2',
            text: "Pour ne jamais réajuster son planning quoi qu'il arrive.",
            isCorrect: false,
            wrongReason: "Un planning est un outil vivant : on l'ajuste après 2 jours selon son rythme réel !",
          },
        ],
        justificationSummary: "Toujours inclure une demi-journée ou journée tampon dans son planning pour absorber les imprévus sereinement.",
        matchMessage: "💚 Urgences Campus réussi ! Tu maîtrises une organisation réaliste et anti-stress.",
        recommendedToolId: 'tool-copilot-hech',
        recommendedToolName: 'Copilot (HECh 365)',
      },
    ],
  },

  // =========================================================================
  // POINT 7 — RÉALISER MES TRAVAUX (& TFE) : LE BANC D'ESSAI DU JURY
  // =========================================================================
  7: {
    moduleId: 7,
    badge: 'Exercice final · Point 7',
    title: 'Le Banc d’Essai du Jury — Du Plan à la Soutenance',
    shortName: 'Le Banc d’Essai du Jury',
    locationLabel: 'Auditorium Soutenance HECh',
    stagePlanId: 'p7_stage_jury',
    rewardPlanId: 'p7_cinematic_reward',
    defeatPlanId: 'p7_cinematic_defeat',
    prologue: {
      narration:
        "Te voilà dans l'auditorium de préparation avant le dépôt de ton dossier / TFE. Cinq choix décisifs t'attendent : du premier plan jusqu'aux questions du jury oral.",
      greeting:
        "« Bonjour ! Je simule ton mentor et ton jury avant le jour J. Montre-moi comment tu utilises l'IA pour structurer, relire et défendre ton travail en restant 100 % auteur ! »",
      userThought:
        "« L'IA doit être mon sparring-partner, jamais mon rédacteur fantôme. Passons chaque étape du travail au banc d'essai ! »",
      ctaLabel: 'Entrer sur la scène de soutenance',
    },
    epilogue: {
      speaker: 'Jury & Mentorat HECh',
      closingSpeech:
        "« Félicitations ! Ton plan est personnel, ton style est authentique, tes diapos respirent et tu maîtrises chaque réponse à l'oral. Tu es prêt pour le jury ! »",
    },
    coreToolkit: [
      { id: 'tool-claude', name: 'Claude (Anthropic)', pricing: 'Gratuit (quota)', strength: 'Excellent sparring-partner pour comparer 2 plans logiques et affiner la nuance.', url: 'https://claude.ai/' },
      { id: 'tool-languagetool', name: 'LanguageTool', pricing: 'Gratuit', strength: 'Corrige fautes d’orthographe et lourdeurs sans effacer ton style personnel.', url: 'https://languagetool.org/fr' },
      { id: 'tool-gamma', name: 'Gamma / Canva', pricing: 'Gratuit', strength: 'Aide à structurer des diapositives visuelles aérées à partir de ton plan.', url: 'https://gamma.app/' },
    ],
    situations: [
      {
        id: 'p7_s1_plan',
        pillarLabel: 'Rester auteur dès le plan (Sparring-partner)',
        chapterTitle: 'Épreuve 1 · Page blanche & Plan',
        situationLabel: 'Situation 1 · Démarrer sans tricher',
        sceneSetup:
          "Tu as la consigne de ton dossier de 6 pages, mais la page reste blanche. Deux prompts se présentent devant le pupitre…",
        situation:
          "« Quel prompt utiliser pour sortir de la page blanche tout en restant 100 % auteur de mon travail ? »",
        userInnerQuestion:
          "« Est-ce que ce prompt m'aide à réfléchir à mon angle, ou fait-il le travail à ma place au risque de fraude ? »",
        inspectLabel: '🔎 Vérifier le risque de fraude',
        hint:
          "💡 Intuition : Ne demande jamais à l'IA de rédiger tes pages ! Demande-lui 2 propositions de plans équilibrés + 3 questions pour choisir TON propre angle.",
        candidates: [
          {
            id: 'p7_c1_bad',
            name: 'Prompt Rédacteur Fantôme',
            emoji: '🚫',
            tag: 'Risque de fraude académique',
            gradient: 'from-rose-600 via-red-600 to-amber-600',
            dialogue:
              "« Tape juste : « Écris-moi directement un travail complet de 6 pages sur mon sujet avec intro et conclusion », et copie-colle tout dans Word ! »",
            inspectAnswer:
              "🚨 Alerte Jury : texte générique repérable immédiatement, sanction pour fraude académique et incapacité à défendre tes idées à l'oral.",
            isGood: false,
            missMessage:
              "😅 Carton rouge académique ! Laisser l'IA rédiger à ta place est une fraude et te laisse démuni devant le jury.",
          },
          {
            id: 'p7_c1_good',
            name: 'Prompt Sparring-Partner',
            emoji: '🗺️',
            tag: '2 plans + 3 questions critiques',
            gradient: 'from-emerald-600 via-teal-600 to-indigo-600',
            dialogue:
              "« Demande : « Ne rédige PAS le texte. Propose-moi 2 plans détaillés selon la consigne de mon prof et pose-moi 3 questions pour m'aider à choisir mon angle ! » »",
            inspectAnswer:
              "✅ Intégrité OK : tu compares les structures, tu réponds avec tes propres observations et tu rédiges chaque paragraphe.",
            isGood: true,
          },
        ],
        askReason:
          "« Pourquoi le prompt Sparring-Partner te rend-il plus fort devant le jury ? »",
        justificationOptions: [
          {
            id: 'p7_j1_ok',
            text: "Parce qu'il débloque la structure sans rédiger à ma place : je reste auteur de mes idées et capable de les défendre.",
            isCorrect: true,
          },
          {
            id: 'p7_j1_b1',
            text: "Parce qu'il génère 10 pages de texte prêtes à imprimer sans relire.",
            isCorrect: false,
            wrongReason: "Justement non : il ne rédige aucun paragraphe à ta place, il t'aide uniquement à bâtir TON plan.",
          },
          {
            id: 'p7_j1_b2',
            text: "Parce qu'il évite d'avoir à lire la consigne du professeur.",
            isCorrect: false,
            wrongReason: "La consigne du prof doit toujours être au cœur du prompt et de ton plan !",
          },
        ],
        justificationSummary: "Utiliser l'IA comme sparring-partner (proposer 2 plans + questions) et jamais comme rédacteur fantôme.",
        matchMessage: "💚 Excellent départ ! Tu restes 100 % pilote de ton plan et de tes arguments.",
        recommendedToolId: 'tool-claude',
        recommendedToolName: 'Claude / Copilot HECh',
      },
      {
        id: 'p7_s2_blabla',
        pillarLabel: 'Chasser le « blabla creux » généré par IA',
        chapterTitle: 'Épreuve 2 · Le Stylo Rouge Anti-Blabla',
        situationLabel: 'Situation 2 · Style personnel',
        sceneSetup:
          "Deux introductions de travail sont projetées sur l'écran géant. L'une sent le « blabla robotique » à plein nez, l'autre est concrète et personnelle…",
        situation:
          "« Laquelle de ces deux introductions mérite de rester dans ton dossier HECh ? »",
        userInnerQuestion:
          "« Cette phrase apporte-t-elle un fait concret de mon stage/cours, ou est-ce une formule vide que n'importe quel robot écrirait ? »",
        inspectLabel: '🖍️ Passer le détecteur de Blabla IA',
        hint:
          "💡 Intuition : Les phrases du type « Depuis la nuit des temps, dans un monde en perpétuelle mutation… » sont le signal typique d'un texte creux généré par IA.",
        candidates: [
          {
            id: 'p7_c2_bad',
            name: 'Intro « Monde en Mutation »',
            emoji: '🫧',
            tag: 'Blabla creux générique',
            gradient: 'from-amber-600 via-orange-600 to-rose-600',
            dialogue:
              "« Depuis l'aube de l'humanité, dans un monde en constante évolution technologique, il est crucial et fascinant de souligner les enjeux majeurs de notre société… »",
            inspectAnswer:
              "🚨 Alerte Blabla : 0 donnée précise, 0 ancrage terrain, clichés typiques des LLM non retravaillés.",
            isGood: false,
            missMessage:
              "😅 Les professeurs repèrent ce « blabla creux » dès la première ligne ! Coupe les généralités vides.",
          },
          {
            id: 'p7_c2_good',
            name: 'Intro Ancrée Terrain',
            emoji: '✍️',
            tag: 'Concret · Problématique claire',
            gradient: 'from-emerald-600 via-cyan-600 to-blue-600',
            dialogue:
              "« Lors de mes 6 semaines de stage en PME liégeoise, j'ai observé un frein précis : comment réduire de 30 % les erreurs de saisie sans alourdir le travail de l'équipe ? »",
            inspectAnswer:
              "✅ Qualité OK : ancrage concret, problématique claire et voix authentique de l'étudiant.",
            isGood: true,
          },
        ],
        askReason:
          "« Qu'est-ce qui rend la seconde introduction nettement supérieure ? »",
        justificationOptions: [
          {
            id: 'p7_j2_ok',
            text: "Elle part d'une observation concrète et pose une problématique précise, sans formules creuses passe-partout.",
            isCorrect: true,
          },
          {
            id: 'p7_j2_b1',
            text: "Parce qu'elle utilise des expressions grandiloquentes comme « depuis l'aube de l'humanité ».",
            isCorrect: false,
            wrongReason: "Justement : ces formules grandiloquentes vides sont ce qu'il faut barrer au stylo rouge !",
          },
          {
            id: 'p7_j2_b2',
            text: "Parce qu'elle ne pose aucune question ni problématique.",
            isCorrect: false,
            wrongReason: "Au contraire, une bonne introduction annonce directement la problématique concrète !",
          },
        ],
        justificationSummary: "Éliminer le blabla générique (« dans un monde en constante évolution… ») et ancrer chaque paragraphe dans son terrain.",
        matchMessage: "💚 Stylo rouge maîtrisé ! Ton écriture sonne authentique, précise et professionnelle.",
        recommendedToolId: 'tool-languagetool',
        recommendedToolName: 'LanguageTool / Relecture',
      },
      {
        id: 'p7_s3_review',
        pillarLabel: 'Faire relire son brouillon sans effacer sa voix',
        chapterTitle: 'Épreuve 3 · Le bon relecteur',
        situationLabel: 'Situation 3 · Relecture & Orthographe',
        sceneSetup:
          "Tu as terminé ton brouillon de rapport de stage (avec quelques fautes d'accord et phrases un peu longues). Deux options de correction s'offrent à toi…",
        situation:
          "« Comment faire relire ton brouillon efficacement tout en progressant en orthographe et en respectant la confidentialité ? »",
        userInnerQuestion:
          "« Est-ce que je garde mon style et comprends mes fautes, ou est-ce que je laisse une IA tout réécrire à sa sauce ? »",
        inspectLabel: '✏️ Vérifier l’effet sur mon style',
        hint:
          "💡 Intuition : LanguageTool + Copilot HECh (ou Euria) en demandant de « signaler les fautes et donner 3 conseils sans tout réécrire » préserve ta voix et le RGPD !",
        candidates: [
          {
            id: 'p7_c3_bad',
            name: 'Réécriture Totale Aveugle',
            emoji: '🔄',
            tag: 'Efface ton style · Hors RGPD',
            gradient: 'from-rose-600 via-purple-700 to-slate-800',
            dialogue:
              "« Colle tout ton rapport dans un chatbot public et écris : « Réécris tout en style universitaire très soutenu », puis rends le texte sans le relire ! »",
            inspectAnswer:
              "🚨 Alerte Style & RGPD : tu perds ta propre voix (mots que tu ne sais même pas expliquer à l'oral) + fuite de données de stage.",
            isGood: false,
            missMessage:
              "😅 Attention ! Tout faire réécrire efface ton style et te met en difficulté si le jury te demande ce que signifie un mot choisi par l'IA.",
          },
          {
            id: 'p7_c3_good',
            name: 'LanguageTool + Relecteur HECh',
            emoji: '✏️',
            tag: 'Signaler sans réécrire · RGPD',
            gradient: 'from-emerald-600 via-teal-600 to-sky-600',
            dialogue:
              "« Passe d'abord LanguageTool pour corriger les accords, puis demande à Copilot HECh (anonymisé) de pointer tes phrases lourdes avec 3 pistes d'amélioration ! »",
            inspectAnswer:
              "✅ Relecture OK : tu comprends tes fautes, tu gardes tes mots et tu respectes la confidentialité.",
            isGood: true,
          },
        ],
        askReason:
          "« Pourquoi demander à l'IA de pointer les pistes plutôt que de tout réécrire ? »",
        justificationOptions: [
          {
            id: 'p7_j3_ok',
            text: "Pour garder ma propre voix, comprendre mes erreurs d'écriture et pouvoir expliquer chaque phrase devant le jury.",
            isCorrect: true,
          },
          {
            id: 'p7_j3_b1',
            text: "Parce que les correcteurs orthographiques sont interdits en Haute École.",
            isCorrect: false,
            wrongReason: "Au contraire : corriger son orthographe avec LanguageTool ou un relecteur bienveillant est une excellente pratique !",
          },
          {
            id: 'p7_j3_b2',
            text: "Pour rendre un texte avec volontairement des fautes d'accord.",
            isCorrect: false,
            wrongReason: "Le but est bien d'avoir un texte impeccable, mais corrigé activement par toi !",
          },
        ],
        justificationSummary: "Utiliser LanguageTool et Copilot HECh / Euria comme relecteur qui signale et conseille sans remplacer ton style.",
        matchMessage: "💚 Relecture pro validée ! Ton texte est propre et reste 100 % le tien.",
        recommendedToolId: 'tool-languagetool',
        recommendedToolName: 'LanguageTool + Copilot HECh',
      },
      {
        id: 'p7_s4_slides',
        pillarLabel: 'Concevoir des diapositives aérées (≤ 30 mots)',
        chapterTitle: 'Épreuve 4 · Le duel des diapositives',
        situationLabel: 'Situation 4 · Diaporama PowerPoint',
        sceneSetup:
          "L'écran géant de l'auditorium affiche deux modèles de diapositive pour présenter tes résultats devant le jury…",
        situation:
          "« Quelle diapositive captera vraiment l'attention du jury pendant que tu parles ? »",
        userInnerQuestion:
          "« Le jury va-t-il m'écouter moi, ou essayer péniblement de lire un mur de 150 mots écrit en taille 10 ? »",
        inspectLabel: '📊 Scanner la lisibilité de la diapo',
        hint:
          "💡 Intuition : Une bonne diapo = 1 idée clé, max 30 mots ou 3 points courts + 1 visuel/chiffre fort. Le reste, c'est toi qui le dis à l'oral !",
        candidates: [
          {
            id: 'p7_c4_bad',
            name: 'Diapo « Mur de Texte »',
            emoji: '🧱',
            tag: '160 mots · Police minuscule',
            gradient: 'from-stone-600 via-rose-700 to-red-700',
            dialogue:
              "« Colle trois paragraphes complets de ton TFE sur la slide comme ça tu pourras tout lire mot à mot dos au jury ! »",
            inspectAnswer:
              "🚨 Alerte Diapo : surcharge visuelle totale — le jury lit au lieu de t'écouter et décroche en 10 secondes.",
            isGood: false,
            missMessage:
              "😅 Jamais de mur de texte sur une slide ! Une diapositive est un support visuel, pas ton script complet.",
          },
          {
            id: 'p7_c4_good',
            name: 'Diapo Visuelle Épurée',
            emoji: '📊',
            tag: '≤ 30 mots + 1 schéma / chiffre clé',
            gradient: 'from-emerald-600 via-indigo-600 to-sky-600',
            dialogue:
              "« Un titre clair, 3 mots-clés percutants et un graphique lisible en grand : le jury garde les yeux sur toi pendant ton explication ! »",
            inspectAnswer:
              "✅ Lisibilité OK : aérée, hiérarchisée et conçue pour soutenir ta prise de parole.",
            isGood: true,
          },
        ],
        askReason:
          "« Quelle règle d'or résume une diapositive réussie à la HECh ? »",
        justificationOptions: [
          {
            id: 'p7_j4_ok',
            text: "Peu de texte (≤ 30 mots), 1 idée forte et un visuel clair : c'est ma voix qui porte les explications, pas la slide.",
            isCorrect: true,
          },
          {
            id: 'p7_j4_b1',
            text: "Copier l'intégralité du texte écrit sur chaque diapo pour ne rien oublier.",
            isCorrect: false,
            wrongReason: "Si tout est écrit sur la slide, ta présentation orale perd tout son intérêt !",
          },
          {
            id: 'p7_j4_b2',
            text: "Ne jamais relire les slides générées automatiquement par Gamma.",
            isCorrect: false,
            wrongReason: "Il faut toujours alléger et vérifier les slides proposées par un outil comme Gamma ou Canva.",
          },
        ],
        justificationSummary: "Une diapo = 1 idée visuelle claire (≤ 30 mots + schéma/chiffre clé) ; tes explications se disent à l'oral.",
        matchMessage: "💚 Slide validée ! Le jury écoute ton discours avec plaisir.",
        recommendedToolId: 'tool-gamma',
        recommendedToolName: 'Gamma / Canva Éducation',
      },
      {
        id: 'p7_s5_oral',
        pillarLabel: 'Défendre ses choix face aux questions du jury',
        chapterTitle: 'Épreuve 5 · Question surprise du jury oral',
        situationLabel: 'Situation 5 · Soutenance orale',
        sceneSetup:
          "Fin de ta présentation ! Un membre du jury lève la main : « Pourquoi avez-vous choisi cette méthode plutôt qu'une autre, et quelle limite avez-vous rencontrée ? »",
        situation:
          "« Comment répondre efficacement (et comment s'y préparer avec le mode vocal d'une IA) ? »",
        userInnerQuestion:
          "« Est-ce que je récite un texte figé par cœur, ou est-ce que je montre ma vraie compréhension critique de ma démarche ? »",
        inspectLabel: '🎙️ Analyser l’impact devant le jury',
        hint:
          "💡 Intuition : Le jury adore la lucidité critique ! S'entraîner à l'oral avec le mode vocal (ChatGPT / Copilot) aide à répondre naturellement avec ses propres mots.",
        candidates: [
          {
            id: 'p7_c5_bad',
            name: 'Script Récité Sans Limite',
            emoji: '🤖',
            tag: 'Appris par cœur · Défensif',
            gradient: 'from-rose-700 via-orange-700 to-amber-700',
            dialogue:
              "« Ma méthode est parfaite, elle n'a aucune limite et voici le paragraphe 4 que j'ai appris mot pour mot sans respirer ! »",
            inspectAnswer:
              "🚨 Alerte Jury : prétendre qu'un travail n'a aucune limite et réciter mécaniquement montre un manque de recul critique.",
            isGood: false,
            missMessage:
              "😅 Un jury apprécie justement que tu connaisses les forces ET les limites réelles de ton travail !",
          },
          {
            id: 'p7_c5_good',
            name: 'Réponse Authentique & Critique',
            emoji: '🎤',
            tag: 'Choix assumés + Recul critique',
            gradient: 'from-emerald-600 via-teal-600 to-indigo-600',
            dialogue:
              "« J'ai choisi cette méthode parce qu'elle correspondait à mon terrain ; sa limite principale était la taille de l'échantillon, que j'élargirais ainsi ! »",
            inspectAnswer:
              "✅ Soutenance OK : posture professionnelle, recul critique et maîtrise personnelle du sujet.",
            isGood: true,
          },
        ],
        askReason:
          "« Comment l'IA vocale t'aide-t-elle le mieux à préparer ce moment ? »",
        justificationOptions: [
          {
            id: 'p7_j5_ok',
            text: "En simulant un jury bienveillant qui me pose des questions imprévues pour m'entraîner à répondre avec mes propres mots.",
            isCorrect: true,
          },
          {
            id: 'p7_j5_b1',
            text: "En rédigeant un discours mot à mot à lire sur mon téléphone le jour de l'oral.",
            isCorrect: false,
            wrongReason: "Lire un script tout fait empêche l'échange naturel avec le jury !",
          },
          {
            id: 'p7_j5_b2',
            text: "En cachant les limites de mon travail pour faire croire que tout est parfait.",
            isCorrect: false,
            wrongReason: "Reconnaître une limite et proposer une piste d'amélioration est toujours valorisé par un jury !",
          },
        ],
        justificationSummary: "Répéter à l'oral avec le mode vocal (ChatGPT / Copilot) pour répondre naturellement et assumer forces + limites.",
        matchMessage: "💚 Soutenance réussie ! Le jury salue ta maîtrise et ton esprit critique.",
        recommendedToolId: 'tool-chatgpt',
        recommendedToolName: 'ChatGPT (Mode vocal)',
      },
    ],
  },

  // =========================================================================
  // POINT 8 — ÉVALUER L'IA & ENJEUX : LE TRIBUNAL CRITIQUE V.E.R.I.F.
  // =========================================================================
  8: {
    moduleId: 8,
    badge: 'Exercice final · Point 8',
    title: 'Le Tribunal Critique V.E.R.I.F. — Éthique & Sobriété',
    shortName: 'Le Tribunal V.E.R.I.F.',
    locationLabel: 'Tribunal Étudiant HECh',
    stagePlanId: 'p8_stage_tribunal',
    rewardPlanId: 'p8_cinematic_reward',
    defeatPlanId: 'p8_cinematic_defeat',
    prologue: {
      narration:
        "Bienvenue dans la salle de débat de la Haute École ! Cinq cas concrets d'usage de l'IA arrivent devant le Tribunal V.E.R.I.F. : fiabilité, RGPD, transparence, écologie et responsabilité.",
      greeting:
        "« Prêt à trancher ? Face à chaque pratique étudiante, démasque les dérives et valide le réflexe éthique, critique et sobre attendu à la HECh ! »",
      userThought:
        "« Une réponse fluide n'est pas forcément vraie, et chaque clic a un impact éthique et écologique. Passons les 5 dossiers au crible ! »",
      ctaLabel: 'Ouvrir l’audience V.E.R.I.F.',
    },
    epilogue: {
      speaker: 'Conseil Éthique & Critique HECh',
      closingSpeech:
        "« Verdict sans appel : tu appliques V.E.R.I.F., tu protèges les données, tu déclares ton usage avec honnêteté et tu restes sobre numériquement. Bravo ! »",
    },
    coreToolkit: [
      { id: 'tool-copilot-hech', name: 'Microsoft Copilot (HECh 365)', pricing: 'Inclus @hech.be', strength: 'Usage protégé RGPD dans le cadre institutionnel de la Haute École.', url: 'https://m365.cloud.microsoft/chat' },
      { id: 'tool-euria', name: 'Euria (Infomaniak)', pricing: '100 % Gratuit · Suisse', strength: 'Hébergement écologique suisse (énergies renouvelables) et zéro entraînement.', url: 'https://www.infomaniak.com/fr/euria' },
      { id: 'tool-perplexity', name: 'Perplexity', pricing: 'Gratuit', strength: 'Permet de croiser rapidement un fait suspect via des liens sources vérifiables.', url: 'https://www.perplexity.ai/' },
    ],
    situations: [
      {
        id: 'p8_s1_verif',
        pillarLabel: 'Appliquer V.E.R.I.F. face à une réponse fluide',
        chapterTitle: 'Affaire 1 · Le bluff du style parfait',
        situationLabel: 'Situation 1 · Méthode V.E.R.I.F.',
        sceneSetup:
          "Une IA vient de produire un paragraphe magnifiquement écrit affirmant que « l'Université de Mars a prouvé en 2023 que… ». Deux réactions s'opposent à la barre…",
        situation:
          "« Quelle réaction adopter devant une réponse d'IA très bien écrite et très sûre d'elle ? »",
        userInnerQuestion:
          "« Le ton assuré d'une IA garantit-il la vérité scientifique, ou dois-je toujours vérifier les faits (V.E.R.I.F.) ? »",
        inspectLabel: '🔎 Passer le scanner V.E.R.I.F.',
        hint:
          "💡 Intuition : Style impeccable ≠ vérité ! Le « V » de V.E.R.I.F. impose toujours de Vérifier faits, dates et sources avant de croire une affirmation.",
        candidates: [
          {
            id: 'p8_c1_bad',
            name: 'Confiance Aveugle',
            emoji: '😎',
            tag: '« C’est bien écrit donc c’est vrai »',
            gradient: 'from-rose-600 via-orange-600 to-amber-600',
            dialogue:
              "« La phrase est tellement fluide et professionnelle qu'elle doit forcément être exacte : je copie le chiffre direct sans vérifier ! »",
            inspectAnswer:
              "🚨 Alerte V.E.R.I.F. : les LLM prédisent des mots plausibles — ils peuvent mentir avec une assurance parfaite !",
            isGood: false,
            missMessage:
              "😅 Jamais de confiance aveugle ! Une IA peut inventer un fait faux avec le ton d'un professeur d'université.",
          },
          {
            id: 'p8_c1_good',
            name: 'Réflexe V.E.R.I.F.',
            emoji: '🔍',
            tag: 'Vérifier · Évaluer · Repérer les biais',
            gradient: 'from-emerald-600 via-teal-600 to-indigo-600',
            dialogue:
              "« Je recoupe immédiatement le chiffre et l'institution dans mon cours ou sur une source officielle avant d'en garder une seule ligne ! »",
            inspectAnswer:
              "✅ V.E.R.I.F. OK : tu repères l'hallucination en 10 secondes et tu protèges la crédibilité de ton travail.",
            isGood: true,
          },
        ],
        askReason:
          "« Pourquoi le style fluide d'un LLM ne prouve-t-il jamais qu'une info est vraie ? »",
        justificationOptions: [
          {
            id: 'p8_j1_ok',
            text: "Parce qu'un LLM génère du texte statistiquement probable, pas de la vérité vérifiée : il faut toujours recouper les faits.",
            isCorrect: true,
          },
          {
            id: 'p8_j1_b1',
            text: "Parce que les IA ne savent pas écrire sans fautes d'orthographe.",
            isCorrect: false,
            wrongReason: "Elles écrivent justement très bien — c'est ce qui rend leurs erreurs factuelles si piégeuses !",
          },
          {
            id: 'p8_j1_b2',
            text: "Parce qu'il est interdit de vérifier une réponse sur Google Scholar.",
            isCorrect: false,
            wrongReason: "Recouper avec le cours ou Google Scholar est précisément le réflexe attendu !",
          },
        ],
        justificationSummary: "Une réponse fluide ≠ une réponse vraie : appliquer V.E.R.I.F. et recouper chaque fait, date ou chiffre.",
        matchMessage: "💚 Affaire 1 tranchée ! Le bluff du style parfait ne passe plus avec toi.",
        recommendedToolId: 'tool-perplexity',
        recommendedToolName: 'Grille V.E.R.I.F. + Perplexity',
      },
      {
        id: 'p8_s2_rgpd',
        pillarLabel: 'Protéger les données privées (Feu Rouge RGPD)',
        chapterTitle: 'Affaire 2 · Le dossier patient / élève',
        situationLabel: 'Situation 2 · Feu Rouge RGPD',
        sceneSetup:
          "Un étudiant veut résumer un compte rendu contenant les noms réels de patients / élèves / clients. Deux options se présentent à la barre…",
        situation:
          "« Quelle décision respecte la loi RGPD et le secret professionnel à la HECh ? »",
        userInnerQuestion:
          "« Ai-je le droit d'envoyer des noms réels dans une IA publique gratuite, ou dois-je anonymiser et utiliser un outil protégé ? »",
        inspectLabel: '🛡️ Vérifier la règle RGPD HECh',
        hint:
          "💡 Intuition : Feu Rouge absolu sur les noms réels dans une IA publique ! On anonymise toujours (« Patient A », « Entreprise X ») et on utilise Copilot @hech.be ou Euria.",
        candidates: [
          {
            id: 'p8_c2_bad',
            name: 'Copier-Coller Nominatif',
            emoji: '🔴',
            tag: 'Feu Rouge · Violation RGPD',
            gradient: 'from-red-700 via-rose-600 to-orange-600',
            dialogue:
              "« Colle tout le dossier avec noms, prénoms et adresses dans une IA gratuite hors Europe : personne ne le saura ! »",
            inspectAnswer:
              "🚨 Alerte RGPD : violation grave de la vie privée et du secret professionnel de stage !",
            isGood: false,
            missMessage:
              "😅 Feu Rouge absolu ! Jamais de noms réels ni de dossiers confidentiels dans une IA publique.",
          },
          {
            id: 'p8_c2_good',
            name: 'Anonymisation + Bouclier HECh/Suisse',
            emoji: '🛡️',
            tag: 'Feu Vert · RGPD respecté',
            gradient: 'from-emerald-600 via-teal-600 to-sky-600',
            dialogue:
              "« On remplace d'abord tous les noms réels par « Personne A / Structure X », puis on travaille sur Copilot (@hech.be) ou Euria en Suisse ! »",
            inspectAnswer:
              "✅ RGPD OK : double sécurité (anonymisation + environnement protégé).",
            isGood: true,
          },
        ],
        askReason:
          "« Pourquoi combiner anonymisation ET outil protégé (Copilot HECh / Euria) ? »",
        justificationOptions: [
          {
            id: 'p8_j2_ok',
            text: "Pour garantir une protection maximale de la vie privée et respecter le secret professionnel de stage.",
            isCorrect: true,
          },
          {
            id: 'p8_j2_b1',
            text: "Parce que le RGPD ne s'applique qu'aux entreprises américaines.",
            isCorrect: false,
            wrongReason: "Le RGPD protège tous les citoyens européens — y compris les élèves, patients et clients rencontrés en stage !",
          },
          {
            id: 'p8_j2_b2',
            text: "Parce qu'anonymiser empêche l'IA de comprendre une phrase.",
            isCorrect: false,
            wrongReason: "« Élève A » ou « Entreprise X » suffit largement pour améliorer la clarté ou la structure d'un texte !",
          },
        ],
        justificationSummary: "Double réflexe RGPD : toujours anonymiser les données réelles ET utiliser Copilot @hech.be ou Euria / Lumo.",
        matchMessage: "💚 Bouclier RGPD validé ! Les données de ton lieu de stage sont en sécurité.",
        recommendedToolId: 'tool-copilot-hech',
        recommendedToolName: 'Copilot HECh / Euria',
      },
      {
        id: 'p8_s3_transparency',
        pillarLabel: 'Déclarer honnêtement son usage de l’IA',
        chapterTitle: 'Affaire 3 · Transparence dans le TFE',
        situationLabel: 'Situation 3 · Intégrité & Déclaration',
        sceneSetup:
          "Tu as utilisé Copilot HECh pour t'aider à structurer ton plan et LanguageTool pour corriger ton orthographe, puis tu as tout rédigé toi-même.",
        situation:
          "« Quelle attitude adopter au moment de remettre ton dossier à ton enseignant ? »",
        userInnerQuestion:
          "« Dois-je cacher que j'ai utilisé ces outils, ou ajouter la mention transparente prévue à la HECh ? »",
        inspectLabel: '📜 Consulter la charte académique',
        hint:
          "💡 Intuition : Utiliser l'IA comme assistant (plan, relecture) en restant honnête et transparent avec la mention HECh est une pratique responsable !",
        candidates: [
          {
            id: 'p8_c3_bad',
            name: 'Cacher son Usage',
            emoji: '🙈',
            tag: 'Opacité · Risque de doute',
            gradient: 'from-slate-700 via-amber-700 to-rose-700',
            dialogue:
              "« Ne dis rien du tout, et même si le prof demande de déclarer les outils utilisés, écris que tu n'as rien utilisé ! »",
            inspectAnswer:
              "🚨 Alerte Intégrité : mentir sur ses outils rompt la confiance académique alors qu'un usage d'aide transparent est parfaitement défendable.",
            isGood: false,
            missMessage:
              "😅 La transparence protège toujours mieux que la dissimulation ! Déclare simplement ce que l'outil t'a aidé à faire.",
          },
          {
            id: 'p8_c3_good',
            name: 'Mention Transparente HECh',
            emoji: '📜',
            tag: 'Usage honnête & assumé',
            gradient: 'from-emerald-600 via-indigo-600 to-blue-600',
            dialogue:
              "« J'ajoute la mention transparente en fin de travail : j'indique exactement l'outil utilisé pour le plan et la relecture, et que l'analyse finale est 100 % la mienne ! »",
            inspectAnswer:
              "✅ Intégrité OK : conforme aux bonnes pratiques HECh et totalement assumable devant le jury.",
            isGood: true,
          },
        ],
        askReason:
          "« Qu'est-ce qui distingue un usage autorisé et transparent d'une fraude ? »",
        justificationOptions: [
          {
            id: 'p8_j3_ok',
            text: "L'IA m'a assisté (plan, relecture) mais je reste auteur des idées et je déclare honnêtement cet usage.",
            isCorrect: true,
          },
          {
            id: 'p8_j3_b1',
            text: "Il suffit d'écrire une mention transparente pour avoir le droit de faire rédiger 100 % du TFE par ChatGPT.",
            isCorrect: false,
            wrongReason: "Attention : déclarer qu'on a fait rédiger tout son travail par une IA ne rend pas la fraude acceptable !",
          },
          {
            id: 'p8_j3_b2',
            text: "La transparence sert uniquement à allonger le nombre de pages du dossier.",
            isCorrect: false,
            wrongReason: "Elle tient en 3 lignes et prouve ta rigueur professionnelle et ton honnêteté intellectuelle.",
          },
        ],
        justificationSummary: "Mention transparente HECh : préciser l'outil et l'usage (plan, relecture) tout en restant 100 % auteur du fond.",
        matchMessage: "💚 Transparence validée ! Ton usage est éthique, clair et assumé.",
        recommendedToolId: 'tool-copilot-hech',
        recommendedToolName: 'Mention transparente HECh',
      },
      {
        id: 'p8_s4_sobriety',
        pillarLabel: 'Choisir l’outil sobre (Écologie numérique)',
        chapterTitle: 'Affaire 4 · Le coût caché d’un clic',
        situationLabel: 'Situation 4 · Sobriété écologique',
        sceneSetup:
          "Tu veux simplement vérifier l'orthographe d'un mot ou trouver un synonyme de « important ». Deux habitudes se présentent…",
        situation:
          "« Quelle option respecte le mieux la sobriété énergétique et écologique ? »",
        userInnerQuestion:
          "« Ai-je vraiment besoin d'un énorme modèle d'IA sur data center pour une recherche qu'un simple dictionnaire fait en 1 seconde ? »",
        inspectLabel: '🌱 Comparer l’empreinte eau & énergie',
        hint:
          "💡 Intuition : Une requête sur un gros LLM ou une génération d'image consomme beaucoup plus d'électricité et d'eau qu'un dictionnaire ou un Ctrl+F !",
        candidates: [
          {
            id: 'p8_c4_bad',
            name: 'Gros LLM + 10 Images Test',
            emoji: '🔥',
            tag: 'Surconsommation inutile',
            gradient: 'from-orange-600 via-rose-600 to-red-700',
            dialogue:
              "« Lance un gros modèle de raisonnement pour vérifier l'orthographe d'un mot, puis génère 10 images HD juste pour voir à quoi ça ressemble ! »",
            inspectAnswer:
              "🚨 Alerte Sobriété : utiliser un bulldozer énergétique pour une question de dictionnaire multiplie inutilement l'empreinte carbone et eau.",
            isGood: false,
            missMessage:
              "😅 Feu Orange / Rouge écologique ! Réserve les gros modèles aux tâches complexes où ils apportent une vraie valeur.",
          },
          {
            id: 'p8_c4_good',
            name: 'Dictionnaire / Outil Sobre',
            emoji: '🌱',
            tag: 'Juste outil · Sobriété numérique',
            gradient: 'from-emerald-600 via-green-600 to-teal-600',
            dialogue:
              "« Un simple dictionnaire en ligne (ou Ctrl+F dans mon PDF) pour une question basique, et un seul prompt précis sur Euria (énergies renouvelables) pour une tâche complexe ! »",
            inspectAnswer:
              "✅ Sobriété OK : outil léger pour les tâches simples, prompts regroupés et hébergement vert quand l'IA est utile.",
            isGood: true,
          },
        ],
        askReason:
          "« Quel réflexe de sobriété numérique peux-tu appliquer chaque jour ? »",
        justificationOptions: [
          {
            id: 'p8_j4_ok',
            text: "Utiliser des outils simples (dictionnaire, Ctrl+F) pour les tâches basiques et regrouper ses demandes dans un prompt précis.",
            isCorrect: true,
          },
          {
            id: 'p8_j4_b1',
            text: "Envoyer 15 petits messages inutiles (« merci », « ok », « re ») à un gros modèle.",
            isCorrect: false,
            wrongReason: "Chaque message relance tout le contexte sur les serveurs : mieux vaut regrouper clairement sa demande !",
          },
          {
            id: 'p8_j4_b2',
            text: "Générer des vidéos IA pour chaque mot de vocabulaire.",
            isCorrect: false,
            wrongReason: "La génération d'images et de vidéos est de loin la plus gourmande en énergie et en eau.",
          },
        ],
        justificationSummary: "Sobriété numérique : outil léger pour les besoins simples, prompts précis regroupés et préférence aux serveurs renouvelables (Euria).",
        matchMessage: "💚 Réflexe écologique validé ! Chaque clic compte pour un numérique responsable.",
        recommendedToolId: 'tool-euria',
        recommendedToolName: 'Euria (Infomaniak · Écolo)',
      },
      {
        id: 'p8_s5_responsibility',
        pillarLabel: 'Assumer la responsabilité finale de son travail',
        chapterTitle: 'Affaire 5 · Qui signe devant le jury ?',
        situationLabel: 'Situation 5 · Responsabilité finale',
        sceneSetup:
          "Dernière affaire : une erreur factuelle s'est glissée dans un dossier rendu parce que l'étudiant a repris un chiffre proposé par l'IA sans le vérifier.",
        situation:
          "« Devant le professeur ou le jury HECh, qui est juridiquement et académiquement responsable de cette erreur ? »",
        userInnerQuestion:
          "« Peut-on se décharger en disant « C'est l'IA qui s'est trompée », ou suis-je responsable de tout ce que je signe ? »",
        inspectLabel: '⚖️ Vérifier le principe de responsabilité',
        hint:
          "💡 Intuition : Une IA n'est pas une personne et ne passe pas l'examen à ta place : ton nom est sur la page de garde, tu es responsable de chaque ligne validée !",
        candidates: [
          {
            id: 'p8_c5_bad',
            name: '« C’est la faute de l’IA ! »',
            emoji: '🤷',
            tag: 'Décharge de responsabilité',
            gradient: 'from-rose-700 via-red-700 to-slate-800',
            dialogue:
              "« Ce n'est pas ma faute, c'est le chatbot qui a écrit cette erreur ! Je n'avais pas à vérifier ce qu'il disait. »",
            inspectAnswer:
              "🚨 Alerte Responsabilité : excuse irrecevable en Haute École comme en entreprise — l'outil ne signe jamais ton diplôme.",
            isGood: false,
            missMessage:
              "😅 Jamais recevable ! En études comme dans ton futur métier, tu restes responsable de ce que tu remets.",
          },
          {
            id: 'p8_c5_good',
            name: 'Responsabilité Personnelle',
            emoji: '⚖️',
            tag: 'Je vérifie, je valide, je signe',
            gradient: 'from-emerald-600 via-indigo-600 to-violet-600',
            dialogue:
              "« Mon nom figure sur la couverture : j'assume chaque source, chaque chiffre et chaque phrase que je décide de conserver après vérification ! »",
            inspectAnswer:
              "✅ Responsabilité OK : posture d'étudiant autonome et de futur professionnel fiable.",
            isGood: true,
          },
        ],
        askReason:
          "« Pour clore l'audience : pourquoi cette règle te prépare-t-elle aussi à ton futur métier ? »",
        justificationOptions: [
          {
            id: 'p8_j5_ok',
            text: "Parce que dans toute profession (santé, éco, agro, enseignement, tech), l'humain reste responsable des décisions et textes qu'il signe.",
            isCorrect: true,
          },
          {
            id: 'p8_j5_b1',
            text: "Parce que les IA vont bientôt signer les diplômes à la place des étudiants.",
            isCorrect: false,
            wrongReason: "Non ! Le diplôme atteste de TES compétences réelles et de ton esprit critique.",
          },
          {
            id: 'p8_j5_b2',
            text: "Parce qu'il ne faut jamais utiliser aucun outil numérique.",
            isCorrect: false,
            wrongReason: "L'objectif est de maîtriser l'IA avec recul et responsabilité, pas de la fuir !",
          },
        ],
        justificationSummary: "Responsabilité finale : l'IA propose, mais c'est toujours toi qui vérifies, valides et signes ton travail.",
        matchMessage: "💚 Audience clôturée avec brio ! Tu maîtrises V.E.R.I.F., l'éthique et la sobriété.",
        recommendedToolId: 'tool-copilot-hech',
        recommendedToolName: 'Charte Éthique & V.E.R.I.F.',
      },
    ],
  },
};

/**
 * Résout l'URL de la voix neurale Edge-TTS pour les exercices finaux des Points 5, 6, 7 et 8.
 */
export function getFinalGameVoiceUrl(
  moduleId,
  kind,
  { sIdx = 0, targetGender = 'boy', userGender = 'girl' } = {}
) {
  switch (kind) {
    case 'prologue':
      return `/audio/voices/final_games/m${moduleId}_prologue_${targetGender}.mp3`;
    case 'thought':
      return `/audio/voices/final_games/m${moduleId}_thought_${sIdx}_${userGender}.mp3`;
    case 'justify':
      return `/audio/voices/final_games/m${moduleId}_justify_${sIdx}_${targetGender}.mp3`;
    case 'match':
      return `/audio/voices/final_games/m${moduleId}_match_${sIdx}_${targetGender}.mp3`;
    case 'miss':
      return `/audio/voices/final_games/m${moduleId}_miss_${sIdx}_${targetGender}.mp3`;
    case 'epilogue':
      return `/audio/voices/final_games/m${moduleId}_epilogue_${targetGender}.mp3`;
    default:
      return null;
  }
}
