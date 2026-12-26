/**
 * Fiches tutoriels & modes d'emploi pas-à-pas pour chaque outil du Module IA (SARE · HECh)
 */

export const TOOL_TUTORIALS = {
  'tool-copilot-hech': {
    name: 'Microsoft Copilot (HECh 365)',
    pricing: 'Inclus avec ton compte @hech.be',
    url: 'https://m365.cloud.microsoft/chat',
    tagline: "L'assistant officiel protégé de la Haute École Charlemagne.",
    steps: [
      "Va sur m365.cloud.microsoft/chat et connecte-toi avec ton adresse étudiante @hech.be (jamais avec un compte privé !).",
      "Vérifie que l'icône du bouclier vert (Protection des données d'entreprise) est bien affichée en haut à droite.",
      "Dépose un document ou colle un extrait de travail/stage anonymisé, puis précise ton rôle, contexte et tâche.",
      "Utilise le bouton « Modifier / Copier » pour retravailler sa proposition avec tes propres mots dans Word ou PowerPoint.",
    ],
    proTip: "Parfait pour relire un rapport de stage ou structurer un TFE contenant des contextes professionnels sans exposer les données à l'entraînement public.",
    avoid: "Oublier de se connecter au compte @hech.be ou y coller sans anonymisation des dossiers médicaux/juridiques nominatifs.",
    samplePrompt: "Agis comme un tuteur de stage. Voici un extrait anonymisé de mon rapport : « [TEXTE] ». Indique-moi 3 pistes concrètes pour clarifier mon analyse sans tout réécrire.",
  },

  'tool-euria': {
    name: 'Euria (Infomaniak)',
    pricing: '100 % Gratuit · Hébergé en Suisse',
    url: 'https://www.infomaniak.com/fr/euria',
    tagline: "L'assistant souverain suisse, strictement RGPD et 100 % énergies renouvelables.",
    steps: [
      "Ouvre infomaniak.com/fr/euria (accès gratuit, ou crée un compte Infomaniak gratuit en 1 min).",
      "Pour une confidentialité maximale, active le mode éphémère afin qu'aucun historique ne soit conservé après ta session.",
      "Colle ton brouillon ou ta consigne : tes échanges restent exclusivement en Suisse et ne servent jamais à entraîner l'IA.",
      "Relis et personnalise la réponse avec tes exemples de cours ou de stage.",
    ],
    proTip: "C'est l'alternative idéale à ChatGPT dès que tu veux concilier respect strict du RGPD, zéro publicité et faible impact écologique.",
    avoid: "Lui envoyer des photos de schémas complexes ou lui demander de générer des vidéos : Euria excelle d'abord sur le texte et la réflexion.",
    samplePrompt: "Voici les consignes de mon travail : « [CONSIGNES] ». Aide-moi à vérifier que mon plan répond bien à chaque point attendu, sans rédiger le texte.",
  },

  'tool-lumo': {
    name: 'Lumo (Proton)',
    pricing: 'Version gratuite · Suisse (Zéro-log)',
    url: 'https://lumo.proton.me/',
    tagline: "L'assistant axé vie privée de Proton avec chiffrement zéro-accès.",
    steps: [
      "Rends-toi sur lumo.proton.me (utilisable gratuitement avec un compte Proton ou en accès rapide).",
      "Pose tes questions ou résume tes textes : les échanges sont chiffrés et ne sont ni revendus ni utilisés pour entraîner des modèles.",
      "Si tu actives la recherche web, vérifie toujours en cliquant sur les sources affichées.",
    ],
    proTip: "Très pratique en complément d'Euria pour garder tes questions d'études ou de stage 100 % privées sans suivi publicitaire.",
    avoid: "Les sessions géantes avec des dizaines de longs fichiers (le quota gratuit est limité).",
    samplePrompt: "Explique-moi ce concept difficile avec des mots simples et donne-moi 2 exemples concrets tirés de la vie professionnelle.",
  },

  'tool-notebooklm': {
    name: 'NotebookLM (Google)',
    pricing: '100 % Gratuit (compte Google)',
    url: 'https://notebooklm.google.com/',
    tagline: 'Ton assistant privé qui ne lit QUE tes syllabus, PDF et notes de cours.',
    steps: [
      "Va sur notebooklm.google.com et clique sur « Nouveau notebook » (ex. par cours ou pour ton TFE).",
      "Clique sur « Ajouter des sources » et importe tes PDF de syllabus, slides du prof ou articles scientifiques vérifiés.",
      "Pose tes questions dans la zone centrale : chaque réponse affiche des petits numéros cliquables renvoyant à la page exacte de TON document !",
      "Dans le panneau « Studio » à droite, génère en 1 clic une fiche de révision, des cartes mémo ou un résumé audio (podcast).",
    ],
    proTip: "Parce qu'il reste ancré sur TES fichiers, il n'invente presque rien hors cours. Pour ton TFE, importe 5 vrais articles scientifiques et demande un tableau comparatif !",
    avoid: "Croire qu'il cherche sur Internet tout seul : il ne connaît QUE ce que tu importes (donc importe de bonnes sources !).",
    samplePrompt: "À partir uniquement de mes PDF importés, dresse un tableau comparatif en 4 colonnes : Auteur & Année | Méthode | Résultats clés | Limites.",
  },

  'tool-gemini': {
    name: 'Gemini (Google)',
    pricing: 'Version gratuite',
    url: 'https://gemini.google.com/',
    tagline: 'Le champion du multimodal : lit photos de tableau, schémas, vidéos YouTube et crée des images.',
    steps: [
      "Ouvre gemini.google.com (ou l'appli mobile Gemini sur smartphone).",
      "Clique sur le bouton « + » pour importer une photo de tes notes manuscrites, d'un schéma au tableau ou d'un graphique.",
      "Tu peux aussi coller le lien d'une vidéo YouTube éducative pour en obtenir les points clés avec horodatage.",
      "Vérifie toujours les calculs précis et ne dépose jamais de documents confidentiels sur un compte perso.",
    ],
    proTip: "Super utile après un cours pour photographier un schéma complexe d'agronomie, de biologie ou d'économie et te le faire réexpliquer étape par étape.",
    avoid: "Laisser l'historique d'activité activé si tu discutes de sujets personnels, ou citer un article généré sans le vérifier.",
    samplePrompt: "Voici la photo du schéma vu au cours. Explique-moi chaque étape simplement du haut vers le bas et signale les 2 erreurs fréquentes à éviter à l'examen.",
  },

  'tool-claude': {
    name: 'Claude (Anthropic)',
    pricing: 'Version gratuite (quota par session)',
    url: 'https://claude.ai/',
    tagline: 'Le spécialiste du français naturel, du code propre et des schémas/graphiques interactifs.',
    steps: [
      "Connecte-toi gratuitement sur claude.ai.",
      "Pour économiser ton quota gratuit, regroupe ton contexte + ton texte + ta demande précise dans UN seul message bien structuré.",
      "Demande-lui des plans détaillés, de la relecture stylistique (sans réécrire à ta place) ou de générer un graphique/schéma visuel clair.",
      "Ne colle pas de données privées de stage en compte gratuit.",
    ],
    proTip: "Son style en français est l'un des moins « robotiques » : idéal pour repérer les phrases lourdes dans ton brouillon de TFE.",
    avoid: "Envoyer 15 tout petits messages (« oui », « continue ») qui épuisent vite la limite gratuite de 4–5 heures.",
    samplePrompt: "Voici mon brouillon sur [SUJET]. Ne le réécris pas : 1) repère les 3 passages les plus flous ; 2) propose 2 façons d'améliorer mes transitions.",
  },

  'tool-chatgpt': {
    name: 'ChatGPT (OpenAI)',
    pricing: 'Version gratuite',
    url: 'https://chatgpt.com/',
    tagline: 'Le couteau suisse polyvalent, imbattable en mode vocal sur smartphone pour préparer un oral.',
    steps: [
      "Ouvre chatgpt.com (ou l'application smartphone pour utiliser le microphone).",
      "Dans Paramètres → Contrôles des données, désactive « Améliorer le modèle pour tous » pour protéger un minimum tes échanges.",
      "Pour préparer un oral ou une défense de TFE, clique sur l'icône casque audio / micro et demande-lui de jouer le rôle du jury.",
      "Vérifie systématiquement chaque date, chiffre ou définition exacte dans ton syllabus.",
    ],
    proTip: "Le mode vocal gratuit te permet de répéter ton exposé en marchant ou en révisant et d'obtenir des questions de relance réalistes !",
    avoid: "Prendre ses réponses pour paroles d'évangile : il parle avec beaucoup d'assurance même lorsqu'il invente un fait.",
    samplePrompt: "Joue le rôle d'un jury bienveillant mais exigeant pour ma défense orale de TFE sur [SUJET]. Pose-moi 1 question à la fois et critique mes réponses à la fin.",
  },

  'tool-perplexity': {
    name: 'Perplexity',
    pricing: 'Version gratuite (compte optionnel)',
    url: 'https://www.perplexity.ai/',
    tagline: 'Le moteur de recherche IA qui explore le web en direct et affiche ses sources cliquables.',
    steps: [
      "Va sur perplexity.ai et pose une question précise en français ou en anglais (ex. chiffres récents en Belgique, contexte légal).",
      "Repère les petits numéros [1], [2], [3] à la fin de chaque phrase et CLIQUE dessus pour ouvrir les sites d'origine.",
      "Fais le tri : un rapport Statbel, SPF ou Cairn = fiable ✅ ; un blog commercial = à écarter 🚨.",
      "N'y dépose jamais de documents privés.",
    ],
    proTip: "Astuce TFE : utilise-le pour démarrer un sujet neuf, identifier les bons mots-clés et repérer les rapports institutionnels récents.",
    avoid: "Recopier son résumé sans jamais ouvrir les liens numérotés — la vérification humaine reste obligatoire !",
    samplePrompt: "Quels sont les chiffres officiels récents (2024–2026) concernant [SUJET] en Belgique ? Cite uniquement des sources institutionnelles ou académiques avec leurs liens.",
  },

  'tool-consensus': {
    name: 'Consensus / Elicit',
    pricing: 'Version gratuite',
    url: 'https://consensus.app/',
    tagline: 'Des moteurs de recherche connectés uniquement à de vraies publications scientifiques évaluées par les pairs.',
    steps: [
      "Traduis d'abord tes 2 ou 3 mots-clés en anglais scientifique (ex. avec Copilot HECh).",
      "Tape ta question de recherche sur consensus.app (ou elicit.com) en anglais.",
      "Filtre par année récente (ex. 2020–2026) et repère les articles marqués « Open Access PDF » ou « Peer-reviewed ».",
      "Télécharge le PDF original de l'étude et importe-le ensuite dans NotebookLM pour l'analyser tranquillement !",
    ],
    proTip: "Zéro risque qu'il invente une référence de toute pièce : chaque résultat renvoie à un vrai article scientifique avec DOI.",
    avoid: "Chercher uniquement en français (la grande majorité des bases indexées sont en anglais) ou citer sans avoir ouvert l'article.",
    samplePrompt: "Requête directe en anglais dans Consensus : \"Does remote work improve employee retention in SMEs?\" (filtrer 2020–2026).",
  },

  'tool-cairn': {
    name: 'Google Scholar & Cairn.info (HECh)',
    pricing: '100 % Gratuit · Accès bibliothèque HECh',
    url: 'https://scholar.google.com/',
    tagline: 'Les 2 bases de référence pour vérifier un auteur, trouver un PDF et consulter les revues francophones.',
    steps: [
      "Sur scholar.google.com, utilise les guillemets pour une expression exacte (ex. \"économie circulaire\" Belgique) et le filtre « Depuis 2020 » à gauche.",
      "Clique sur « Citer » pour vérifier la référence complète ou sur [PDF] à droite pour télécharger l'article.",
      "Sur cairn.info, connecte-toi via ton accès institutionnel HECh (bibliothèque) pour débloquer les articles complets en français (économie, gestion, social, pédagogie).",
    ],
    proTip: "C'est le test ultime du Détective des Sources : si une étude citée par ChatGPT est introuvable sur Google Scholar, c'est probablement une hallucination !",
    avoid: "Garder les résultats de 1995 par défaut : active toujours le filtre de date.",
    samplePrompt: "Requête Google Scholar : \"télétravail\" AND \"PME\" AND \"Belgique\" (filtre : Depuis 2021).",
  },

  'tool-google-agenda': {
    name: 'Google Agenda / Outlook HECh',
    pricing: '100 % Gratuit (inclus HECh)',
    url: 'https://calendar.google.com/',
    tagline: 'Visualiser ta semaine en blocs horaires colorés avec rappels pour ne plus te laisser déborder.',
    steps: [
      "Ouvre ton calendrier Outlook HECh (@hech.be) ou Google Agenda.",
      "Place d'abord tes cours fixes, trajets, jobs étudiants et temps de repos/sommeil.",
      "Colle ensuite dans les trous libres les blocs de 50 min générés par ton prompt planning (ex. en couleur « Révision active »).",
      "Active une alerte 10 min avant chaque bloc pour démarrer sans réfléchir.",
    ],
    proTip: "Laisse toujours 1 à 2 créneaux « Tampon / Rattrapage » en fin de semaine : si un cours prend plus de temps, ton planning ne s'écroule pas !",
    avoid: "Faire des blocs vagues de « 4 heures de cours X » : nomme l'action précise (ex. « 50 min : Fiche ch. 3 + 10 questions »).",
    samplePrompt: "Transforme ce planning de révision en blocs de 50 minutes avec intitulés précis prêts à copier dans mon agenda.",
  },

  'tool-goblin': {
    name: 'Goblin.tools (Magic ToDo)',
    pricing: '100 % Gratuit · Sans inscription',
    url: 'https://goblin.tools/',
    tagline: 'L’outil anti-procrastination qui découpe une corvée géante en minuscules étapes faciles à cocher.',
    steps: [
      "Va sur goblin.tools (onglet Magic ToDo) — rien à installer ni de compte à créer !",
      "Écris la tâche qui te bloque (ex. « Rédiger mon rapport de stage » ou « Réviser mon examen de bio »).",
      "Choisis le niveau de découpage (les petits piments 🌶️) puis clique sur l'icône Baguette Magique ✨.",
      "Tu n'as plus qu'à faire la toute première mini-étape de 10 minutes et la cocher !",
    ],
    proTip: "Si une sous-étape te semble encore trop grosse, tu peux cliquer sur la baguette magique sur cette sous-étape pour la re-découper !",
    avoid: "Essayer de faire toutes les étapes d'un coup : célèbre juste la première case cochée.",
    samplePrompt: "Tâche à entrer dans Magic ToDo : « Préparer mon TFE : relire mes notes de terrain et structurer l'introduction » (3 piments).",
  },

  'tool-pomofocus': {
    name: 'Pomofocus',
    pricing: '100 % Gratuit · En ligne',
    url: 'https://pomofocus.io/',
    tagline: 'Minuteur visuel Pomodoro (25 min de concentration pure / 5 min de vraie pause).',
    steps: [
      "Ouvre pomofocus.io et ajoute 1 à 3 petites tâches précises pour ta session.",
      "Mets ton téléphone en mode « Ne pas déranger » et clique sur START (25 min).",
      "Travaille sans changer d'onglet jusqu'à la sonnerie, puis lève-toi vraiment pendant les 5 min de pause (eau, étirements — sans scroll infini !).",
    ],
    proTip: "Le plus dur est de démarrer : dis-toi « Je ne fais qu'UN seul Pomodoro de 25 min ». 8 fois sur 10, l'élan est lancé !",
    avoid: "Passer ta pause de 5 minutes sur TikTok ou Instagram (ça fatigue plus que ça ne repose le cerveau).",
    samplePrompt: "Session 1 (25 min) : relire le chapitre 2 sans téléphone. Session 2 (25 min) : répondre à 5 questions sans notes.",
  },

  'tool-languagetool': {
    name: 'LanguageTool / MerciApp',
    pricing: 'Version gratuite',
    url: 'https://languagetool.org/fr',
    tagline: 'Des correcteurs spécialisés bien plus fiables qu’un chatbot pour l’orthographe, la grammaire et la ponctuation.',
    steps: [
      "Va sur languagetool.org/fr (ou installe l'extension gratuite navigateur / Word).",
      "Colle ton texte paragraphe par paragraphe (vérifie qu'il n'y a aucun nom confidentiel).",
      "Clique sur chaque mot souligné pour lire la RÈGLE expliquée et corriger toi-même (c'est comme ça qu'on progresse pour l'examen !).",
    ],
    proTip: "Combine avec la section VI « Ortho'Express » de cette Métabox (accords des participes passés & homonymes) pour devenir imbattable à la relecture !",
    avoid: "Tout accepter sans lire : certains mots techniques ou noms propres peuvent être mal corrigés.",
    samplePrompt: "Passe d'abord ton texte dans LanguageTool pour les accords/fautes, puis demande 3 conseils de clarté à Copilot HECh.",
  },

  'tool-gamma': {
    name: 'Gamma / Canva Éducation',
    pricing: 'Version gratuite',
    url: 'https://gamma.app/',
    tagline: 'Créer des présentations visuelles claires et modernes en quelques minutes à partir de ton plan.',
    steps: [
      "Rédige d'abord TON propre plan et tes idées clés (ne pars pas d'une page vide en laissant l'IA tout inventer).",
      "Dans gamma.app (gratuit avec crédits de départ) ou Canva, importe ton plan structuré.",
      "Supprime 50 % du texte sur chaque diapo : garde uniquement 3–4 mots-clés, 1 graphique ou 1 visuel parlant par slide.",
      "Exporte en PDF ou PowerPoint et répète ton discours à voix haute !",
    ],
    proTip: "À l'oral devant un jury, la slide sert de repère visuel pour le public, PAS de prompteur à lire !",
    avoid: "Projeter des paragraphes entiers générés par l'IA que le jury va lire pendant que tu parles.",
    samplePrompt: "Transforme ce plan de 10 minutes d'oral en 8 titres de diapositives très courts (max 15 mots par slide + idée de visuel).",
  },

  'tool-mistral': {
    name: 'Le Chat (Mistral AI)',
    pricing: 'Version gratuite',
    url: 'https://chat.mistral.ai/',
    tagline: 'L’assistant français/européen rapide, très bon en français et intégrant la recherche web.',
    steps: [
      "Ouvre chat.mistral.ai et connecte-toi gratuitement.",
      "Dans les réglages de confidentialité, pense à désactiver le partage de tes données pour l'entraînement si tu travailles sur un brouillon perso.",
      "Utilise-le pour reformuler, synthétiser un texte public ou faire une recherche rapide en français.",
    ],
    proTip: "Excellente alternative européenne à ChatGPT pour les tâches textuelles quotidiennes en français.",
    avoid: "Y coller des données sensibles d'entreprise ou de stage sans vérification des paramètres de compte.",
    samplePrompt: "Résume ces 3 idées principales en 5 puces claires pour un niveau Bachelier en Haute École.",
  },

  'tool-deepseek-kimi-qwen': {
    name: 'DeepSeek / Kimi / Qwen',
    pricing: '100 % Gratuit (très généreux)',
    url: 'https://chat.deepseek.com/',
    tagline: 'Des modèles gratuits très puissants en maths, logique et code — mais serveurs hors UE !',
    steps: [
      "Réserve STRICTEMENT ces outils à des exercices généraux : maths, statistiques, physique, programmation ou théorie publique.",
      "Active le mode Raisonnement (DeepThink) sur DeepSeek pour voir le calcul détaillé étape par étape.",
      "Ne colle JAMAIS de noms réels, de documents de stage, de mots de passe ni de données personnelles !",
    ],
    proTip: "Pour comprendre où tu t'es trompé dans une équation ou un code Python, demande-lui de « trouver l'erreur dans mon calcul sans juste donner la réponse finale ».",
    avoid: "Tout usage avec des données privées, médicales, scolaires ou d'entreprise (serveurs hors UE).",
    samplePrompt: "Voici ma tentative de résolution mathématique : « [CALCUL] ». Explique-moi à quelle ligne je fais une erreur logique, sans me donner directement le résultat final.",
  },

  'tool-deepseek': { alias: 'tool-deepseek-kimi-qwen' },
};

export function getToolTutorial(toolId, fallbackTool = null) {
  if (!toolId) return null;
  let entry = TOOL_TUTORIALS[toolId];
  if (entry?.alias) entry = TOOL_TUTORIALS[entry.alias];
  if (entry) return entry;

  if (fallbackTool) {
    return {
      name: fallbackTool.name,
      pricing: fallbackTool.pricing || 'Version gratuite',
      url: fallbackTool.url,
      tagline: fallbackTool.strength || 'Outil recommandé dans ce parcours SARE.',
      steps: [
        `Ouvre le site officiel (${fallbackTool.url}) et connecte-toi avec ton compte gratuit (ou @hech.be si outil institutionnel).`,
        'Décris clairement ton besoin, ta filière et le format attendu (liste, tableau, conseils).',
        'Relis toujours le résultat avec esprit critique et adapte-le avec tes propres mots.',
      ],
      proTip: fallbackTool.strength || "Utilise-le comme assistant d'entraînement actif, jamais pour copier-coller.",
      avoid: fallbackTool.limit || 'Évite d’y insérer des données personnelles confidentielles.',
      samplePrompt: null,
    };
  }
  return null;
}
