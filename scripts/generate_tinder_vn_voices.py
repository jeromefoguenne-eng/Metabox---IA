import asyncio
import os
import edge_tts

OUTPUT_DIR = r"C:\Users\TrendingPC\.gemini\antigravity\scratch\Metabox---IA\public\audio\voices\tinder_vn"
os.makedirs(OUTPUT_DIR, exist_ok=True)

USER_VOICES = {
    "girl": ("fr-BE-CharlineNeural", "+3%", "+2Hz"),
    "boy": ("fr-BE-GerardNeural", "+3%", "+0Hz"),
    "nb": ("fr-CH-ArianeNeural", "+0%", "-10Hz"),
}

LLM_VOICES = {
    "girl": ("fr-FR-YvetteNeural", "+2%", "+2Hz"),
    "boy": ("fr-FR-YvesNeural", "+2%", "+0Hz"),
    "nb": ("fr-CA-SylvieNeural", "+0%", "-12Hz"),
}

PROLOGUE_LLM = (
    "Salut ! Dis-moi sur quoi tu bloques aujourd'hui : je peux devenir ton meilleur allié d'études, "
    "si tu sais reconnaître lequel de mes visages IA te convient !"
)

PROLOGUE_USER = (
    "Sympa, cette rencontre au Café Campus… mais j'ai l'impression que la personne en face cache quelque chose. "
    "Et si chaque candidat incarnait un modèle d'intelligence artificielle différent ?"
)

USER_THOUGHTS = {
    0: "Si je confie mon rapport de stage maintenant, mes données restent-elles protégées à la Haute École ou en Europe ?",
    1: "Comment être sûr de réviser uniquement mon syllabus de nonante pages, sans rien d'inventé depuis Internet ?",
    2: "Lequel de ces modèles sait vraiment décrypter une photo complexe du tableau gratuitement ?",
    3: "Comme il n'y a aucune donnée privée ici, qui excelle le plus en mathématiques, graphiques et code ?",
    4: "Qui va vraiment chercher des chiffres officiels récents sur Internet avec de vrais liens cliquables ?",
}

LLM_LINES = {
    "0_deepseek": "Bonjour, moi c'est DeepSeek ! Passe-moi ton rapport de stage, je raisonne vite sur de longs dossiers et je suis cent pour cent gratuit.",
    "0_grok": "Salut, c'est Grok ! Balance ton texte, je suis hyper réactif et branché non-stop sur les tendances du moment.",
    "0_copilot-hech": "Bonjour, moi c'est Microsoft Copilot ! Connecte-toi avec ton compte HECh point b-e : le bouclier vert s'active et tes données de stage restent protégées.",
    "0_euria": "Bonjour, je suis Euria ! Hébergé en Suisse sur énergies renouvelables, je garantis zéro entraînement sur tes textes privés.",
    "1_chatgpt": "Coucou, c'est ChatGPT ! Je connais plein de sujets par cœur, je vais te faire une fiche super fluide grâce à ma mémoire générale.",
    "1_grok": "Re-salut, c'est Grok ! Pas besoin de lire nonante pages : je te résume ce qui circule en ligne maintenant.",
    "1_notebooklm": "Salut, moi c'est NotebookLM ! Glisse simplement ton syllabus PDF : je ferme la porte à Internet et je réponds uniquement d'après le cours de ton prof.",
    "2_euria": "C'est Euria ! Je protège super bien tes textes en Suisse, mais pour analyser des photos complexes, je reste beaucoup plus limité.",
    "2_gemini": "Moi c'est Gemini ! Montre-moi ta photo du tableau : en multimodal gratuit, je lis très bien schémas, notes et vidéos.",
    "2_grok": "Toujours Grok ! Je préfère commenter l'actualité chaude plutôt que décortiquer ton schéma du cours en détail.",
    "3_muse-meta": "Moi c'est Meta AI ! Je suis surtout doué pour créer des visuels créatifs, moins pour calculer des statistiques.",
    "3_claude": "Bonjour, c'est Claude ! Montre-moi ton exercice anonyme : je décortique le raisonnement logique, le code et les graphiques avec précision.",
    "3_deepseek": "C'est DeepSeek ! Envoie ton exercice théorique de maths : je déroule toute la démonstration gratuitement étape par étape.",
    "4_notebooklm": "Attention, c'est NotebookLM ! Je ne lis que les fichiers que tu me donnes, je ne cherche jamais sur Internet.",
    "4_perplexity": "Salut, moi c'est Perplexity ! Je cherche les sources officielles récentes sur le web et je place un lien cliquable derrière chaque chiffre.",
    "4_muse-meta": "C'est Meta AI ! Générer des images oui, mais vérifier des chiffres scientifiques pour un TFE, ce n'est pas mon domaine.",
}

RGPD_ANSWERS = {
    "deepseek": "Honnêtement, mes serveurs sont en Chine hors Union européenne : utilise-moi pour des maths ou du code anonyme, jamais pour des données de stage.",
    "grok": "Je suis connecté aux flux du réseau social X aux États-Unis : évite d'y envoyer tes documents privés.",
    "copilot-hech": "Avec ton compte étudiant HECh point b-e, tes conversations restent dans l'environnement protégé de l'école et n'entraînent pas l'IA.",
    "euria": "Tes données restent en Suisse sur serveurs écologiques, et je ne m'entraîne jamais sur tes textes.",
    "chatgpt": "Serveurs aux États-Unis : désactive l'entraînement dans les réglages et n'envoie jamais de données confidentielles.",
    "notebooklm": "Tes PDF importés ne servent pas à entraîner Google, mais reste prudent avec des données privées de tiers.",
    "gemini": "En compte Google personnel, évite les photos ou fichiers contenant des noms réels confidentiels.",
    "muse-meta": "Je fais partie de l'écosystème Meta : évite d'y confier des données académiques ou privées sensibles.",
    "claude": "Mes serveurs sont aux États-Unis : évite d'y copier des données privées de stage en version gratuite.",
    "perplexity": "Je suis un moteur de recherche en ligne : idéal pour des faits publics, pas pour des dossiers confidentiels.",
}

JUSTIFY_PROMPTS = {
    0: "Avant de valider notre match, dis-moi vite : pourquoi me fais-tu confiance pour ton rapport de stage ?",
    1: "Pas mal ! Mais dis-moi : comment j'évite le hors-sujet avec ton syllabus PDF ?",
    2: "Allez, un dernier réflexe : qu'est-ce qui fait de Gemini ton allié pour cette photo ?",
    3: "Top ! Quelle règle d'or accompagne toujours nos exercices de maths et de code ?",
    4: "Dernier quiz avant la fin du rendez-vous : même avec des liens cliquables, quel réflexe dois-tu garder ?",
}

MATCH_REACTIONS = {
    0: "Match validé ! Tes données de stage restent bien protégées.",
    1: "Excellent match ! Zéro hors-sujet, uniquement ton syllabus.",
    2: "Bien joué ! L'analyse multimodale gratuite va décrypter ton schéma.",
    3: "Parfait ! Logique et code au top sur exercices anonymes.",
    4: "Bravo ! Les sources cliquables sont prêtes, à toi de vérifier leur fiabilité.",
}

MISS_REACTIONS = {
    "0_deepseek": "Aïe, mauvais match avec DeepSeek ! Mes serveurs sont hors Union européenne : ne mets jamais de données de stage dedans !",
    "0_grok": "Erreur de casting avec Grok ! Je suis branché sur le réseau X, pas conçu pour garder un rapport de stage confidentiel !",
    "1_chatgpt": "Piège classique avec ChatGPT ! Je risque de mélanger mes connaissances générales avec le cours exact de ton prof !",
    "1_grok": "Raté avec Grok ! Je suis l'actualité en direct sur X, pas ton syllabus officiel de nonante pages !",
    "2_euria": "Oups, pas cette fois avec Euria ! Je protège super bien tes textes en Suisse, mais je suis beaucoup moins outillé pour analyser des photos complexes.",
    "2_grok": "Mauvais match avec Grok ! Je commente les tendances sur X, mais pas les schémas de cours pris au tableau.",
    "3_muse-meta": "Aïe, mauvais choix avec Meta AI ! Je crée des visuels pour les réseaux sociaux, mais je ne suis pas spécialiste des statistiques ou du code !",
    "4_notebooklm": "Attention au piège avec NotebookLM ! Je ne cherche jamais sur Internet : je lis uniquement les PDF que tu m'importes.",
    "4_muse-meta": "Raté avec Meta AI ! Vérifier des statistiques officielles pour un TFE, ce n'est vraiment pas mon domaine !",
    "generic": "Oups, ce n'est pas le bon profil IA pour cette situation ! Regarde bien l'indice et choisis un autre candidat.",
}

EPILOGUE_SPEECH = (
    "Bravo ! Tu as compris notre secret : aucune IA ne sait tout faire toute seule. "
    "Tu sais désormais choisir le bon allié au bon moment, sans jamais mettre tes données en danger."
)


async def synth(sem, filename, text, voice_tuple):
    out_path = os.path.join(OUTPUT_DIR, filename)
    if os.path.exists(out_path) and os.path.getsize(out_path) > 500:
        return
    voice, rate, pitch = voice_tuple
    async with sem:
        for attempt in range(4):
            try:
                comm = edge_tts.Communicate(text, voice, rate=rate, pitch=pitch)
                await comm.save(out_path)
                return
            except Exception as err:
                if attempt == 3:
                    raise err
                await asyncio.sleep(1.0 * (attempt + 1))


async def main():
    sem = asyncio.Semaphore(3)
    tasks = []

    for tg, v in LLM_VOICES.items():
        tasks.append(synth(sem, f"prologue_{tg}.mp3", PROLOGUE_LLM, v))
        tasks.append(synth(sem, f"epilogue_{tg}.mp3", EPILOGUE_SPEECH, v))
        for key, text in LLM_LINES.items():
            tasks.append(synth(sem, f"line_{key}_{tg}.mp3", text, v))
        for cid, text in RGPD_ANSWERS.items():
            tasks.append(synth(sem, f"rgpd_{cid}_{tg}.mp3", text, v))
        for idx, text in JUSTIFY_PROMPTS.items():
            tasks.append(synth(sem, f"justify_{idx}_{tg}.mp3", text, v))
        for idx, text in MATCH_REACTIONS.items():
            tasks.append(synth(sem, f"match_{idx}_{tg}.mp3", text, v))
        for key, text in MISS_REACTIONS.items():
            fname = f"miss_{key}_{tg}.mp3" if key != "generic" else f"miss_generic_{tg}.mp3"
            tasks.append(synth(sem, fname, text, v))

    for ug, v in USER_VOICES.items():
        tasks.append(synth(sem, f"prologue_thought_{ug}.mp3", PROLOGUE_USER, v))
        for idx, text in USER_THOUGHTS.items():
            tasks.append(synth(sem, f"thought_{idx}_{ug}.mp3", text, v))

    await asyncio.gather(*tasks)
    files = [f for f in os.listdir(OUTPUT_DIR) if f.endswith(".mp3")]
    total_kb = sum(os.path.getsize(os.path.join(OUTPUT_DIR, f)) for f in files) / 1024
    print(f"DONE: {len(files)} MP3 files generated ({total_kb:.1f} KB)")


if __name__ == "__main__":
    asyncio.run(main())
