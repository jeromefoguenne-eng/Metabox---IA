import asyncio
import os
import edge_tts

OUTPUT_DIR = r"C:\Users\TrendingPC\.gemini\antigravity\scratch\Metabox---IA\public\audio\voices\final_games"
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

MODULES = {
    5: {
        "prologue": "Bienvenue au Bureau des Vérités ! Avant de glisser une étude dans ton travail, passe chaque proposition au crible de nos loupes : auteur, date, éditeur et fidélité aux PDF.",
        "epilogue": "Bravo ! Tu ne te fais plus piéger par les fausses citations ni par les blogs déguisés. Tes mots-clés, tes loupes critiques et NotebookLM font de toi un vrai détective des sources !",
        "thoughts": [
            "Si je demande directement cinq références à un chatbot généraliste, risque-t-il de les inventer ?",
            "L'auteur, la revue et le numéro DOI existent-ils vraiment quand je clique dessus ?",
            "Qui finance ce site ? Est-ce une institution publique ou une marque qui vend son produit ?",
            "De quelle année date cette étude ? Le contexte a-t-il changé depuis ?",
            "Quel outil reste strictement enfermé dans mes trois PDF importés avec renvois cliquables ?",
        ],
        "justifies": [
            "Bien joué ! Dis-moi vite : pourquoi passer par des mots-clés bilingues dans une base académique ?",
            "Avant de poser le tampon doré : quel réflexe évite à cent pour cent les citations inventées ?",
            "Pourquoi avoir écarté le premier lien pourtant cliquable ?",
            "Quel réflexe indispensable viens-tu d'appliquer sur ce dossier ?",
            "Dernière justification : pourquoi NotebookLM est-il idéal pour cette étape ?",
        ],
        "matches": [
            "Dossier un validé ! Tes mots-clés bilingues ouvrent la porte aux vraies publications.",
            "Réflexe anti-hallucination validé ! Tu vérifies toujours le vrai document avant de citer.",
            "Œil critique affûté ! Tu repères les conflits d'intérêts derrière un lien web.",
            "Loupe Date validée ! Tes données reflètent bien la réalité actuelle.",
            "Bureau des Vérités complété ! Ta démarche de recherche est cent pour cent rigoureuse.",
        ],
        "misses": [
            "Piège classique ! Demander directement cinq sources à un chatbot mène souvent à des études inventées.",
            "Attention au bluff ! Un titre qui fait sérieux sans DOI ni article réel est une hallucination.",
            "Un lien cliquable peut mener vers une pub déguisée ! Vérifie toujours qui publie.",
            "Attention à la date ! Citer une statistique de 2011 comme actuelle fausse toute ton analyse.",
            "Jamais de résumé de mémoire sur un simple titre ! Importe les vrais PDF dans NotebookLM.",
        ],
    },
    6: {
        "prologue": "Salut ! Prêt à transformer le stress du blocus en semaine fluide ? Teste les propositions de planning et écarte celles qui mènent droit au mur !",
        "epilogue": "Super semaine ! Tu sais maintenant rejeter les plannings irréalistes, découper les grosses tâches en tranches de quinze minutes et garder ton énergie pour l'essentiel.",
        "thoughts": [
            "Est-ce que ce planning respecte mon sommeil, mes pauses et le rappel actif ?",
            "Quelle action est suffisamment petite et concrète pour démarrer maintenant en quinze minutes ?",
            "Qu'est-ce qui est vraiment urgent et important aujourd'hui ?",
            "Quand mon niveau de concentration est-il au maximum dans la journée ?",
            "Ai-je prévu une soupape de sécurité pour absorber un imprévu sans paniquer ?",
        ],
        "justifies": [
            "Pourquoi avoir préféré des blocs de cinquante minutes avec pauses au marathon de dix heures ?",
            "Pourquoi le découpage en micro-actions de quinze minutes débloque-t-il la procrastination ?",
            "Quel principe de la matrice d'Eisenhower viens-tu d'appliquer ?",
            "Pourquoi synchroniser difficulté et pic d'énergie change-t-il tout ?",
            "Pourquoi inclure un créneau tampon dans ton planning IA ?",
        ],
        "matches": [
            "Planning sain adopté ! Tu tiendras toute la semaine sans t'épuiser.",
            "Blocage brisé ! L'éléphant se mange toujours une bouchée à la fois.",
            "Priorité verrouillée ! Ton rendu de demain sera prêt sans stress nocturne.",
            "Énergie optimisée ! Tu travailles moins longtemps mais beaucoup plus efficacement.",
            "Urgences Campus réussi ! Tu maîtrises une organisation réaliste et anti-stress.",
        ],
        "misses": [
            "Surchauffe garantie ! Un planning sans pause ni sommeil ne tient jamais plus de deux jours.",
            "Piège classique de la procrastination ! L'action crée la motivation, pas l'inverse.",
            "Faux travail productif ! Peaufiner les couleurs attendra que le fond urgent soit terminé.",
            "À vingt-trois heures trente, ton cerveau tourne au ralenti : garde les maths pour ton pic d'énergie.",
            "Un planning sans marge casse au premier imprévu ! Garde toujours un créneau tampon.",
        ],
    },
    7: {
        "prologue": "Bonjour ! Je simule ton mentor et ton jury avant le jour J. Montre-moi comment tu utilises l'IA pour structurer, relire et défendre ton travail en restant cent pour cent auteur !",
        "epilogue": "Félicitations ! Ton plan est personnel, ton style est authentique, tes diapos respirent et tu maîtrises chaque réponse à l'oral. Tu es prêt pour le jury !",
        "thoughts": [
            "Est-ce que ce prompt m'aide à réfléchir à mon angle, ou fait-il le travail à ma place ?",
            "Cette phrase apporte-t-elle un fait concret de mon terrain, ou est-ce du blabla robotique ?",
            "Est-ce que je garde mon style et comprends mes fautes lors de la relecture ?",
            "Le jury va-t-il m'écouter ou essayer péniblement de lire un mur de texte ?",
            "Est-ce que je récite un texte par cœur ou est-ce que je montre mon vrai recul critique ?",
        ],
        "justifies": [
            "Pourquoi le prompt Sparring-Partner te rend-il plus fort devant le jury ?",
            "Qu'est-ce qui rend la seconde introduction nettement supérieure ?",
            "Pourquoi demander à l'IA de pointer les pistes plutôt que de tout réécrire ?",
            "Quelle règle d'or résume une diapositive réussie à la Haute École ?",
            "Comment l'IA vocale t'aide-t-elle le mieux à préparer la soutenance ?",
        ],
        "matches": [
            "Excellent départ ! Tu restes cent pour cent pilote de ton plan et de tes arguments.",
            "Stylo rouge maîtrisé ! Ton écriture sonne authentique, précise et professionnelle.",
            "Relecture pro validée ! Ton texte est propre et reste cent pour cent le tien.",
            "Slide validée ! Le jury écoute ton discours avec plaisir.",
            "Soutenance réussie ! Le jury salue ta maîtrise et ton esprit critique.",
        ],
        "misses": [
            "Carton rouge académique ! Laisser l'IA rédiger à ta place est une fraude.",
            "Les professeurs repèrent ce blabla creux dès la première ligne ! Coupe les généralités vides.",
            "Attention ! Tout faire réécrire efface ton style et te met en difficulté à l'oral.",
            "Jamais de mur de texte sur une slide ! Une diapositive est un support visuel, pas ton script.",
            "Un jury apprécie justement que tu connaisses les forces et les limites réelles de ton travail.",
        ],
    },
    8: {
        "prologue": "Bienvenue au Tribunal V.E.R.I.F. ! Face à chaque pratique étudiante, démasque les dérives et valide le réflexe éthique, critique et sobre attendu à la Haute École !",
        "epilogue": "Verdict sans appel : tu appliques V.E.R.I.F., tu protèges les données, tu déclares ton usage avec honnêteté et tu restes sobre numériquement. Bravo !",
        "thoughts": [
            "Le ton assuré d'une IA garantit-il la vérité scientifique, ou dois-je toujours recouper ?",
            "Ai-je le droit d'envoyer des noms réels dans une IA publique gratuite ?",
            "Dois-je cacher mon usage ou ajouter la mention transparente prévue à la Haute École ?",
            "Ai-je vraiment besoin d'un énorme modèle d'IA pour vérifier un simple mot ?",
            "Peut-on se décharger sur l'IA, ou suis-je responsable de chaque ligne que je signe ?",
        ],
        "justifies": [
            "Pourquoi le style fluide d'un modèle ne prouve-t-il jamais qu'une info est vraie ?",
            "Pourquoi combiner anonymisation et outil protégé ?",
            "Qu'est-ce qui distingue un usage autorisé et transparent d'une fraude ?",
            "Quel réflexe de sobriété numérique peux-tu appliquer chaque jour ?",
            "Pour clore l'audience : pourquoi cette règle te prépare-t-elle aussi à ton futur métier ?",
        ],
        "matches": [
            "Affaire un tranchée ! Le bluff du style parfait ne passe plus avec toi.",
            "Bouclier RGPD validé ! Les données de ton lieu de stage sont en sécurité.",
            "Transparence validée ! Ton usage est éthique, clair et assumé.",
            "Réflexe écologique validé ! Chaque clic compte pour un numérique responsable.",
            "Audience clôturée avec brio ! Tu maîtrises V.E.R.I.F., l'éthique et la sobriété.",
        ],
        "misses": [
            "Jamais de confiance aveugle ! Une IA peut inventer un fait faux avec le ton d'un expert.",
            "Feu Rouge absolu ! Jamais de noms réels ni de dossiers confidentiels dans une IA publique.",
            "La transparence protège toujours mieux que la dissimulation ! Déclare honnêtement tes outils.",
            "Feu Orange écologique ! Réserve les gros modèles aux tâches complexes où ils sont vraiment utiles.",
            "Jamais recevable ! En études comme dans ton futur métier, tu restes responsable de ce que tu signes.",
        ],
    },
}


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
    for mid, data in MODULES.items():
        for tg, v in LLM_VOICES.items():
            tasks.append(synth(sem, f"m{mid}_prologue_{tg}.mp3", data["prologue"], v))
            tasks.append(synth(sem, f"m{mid}_epilogue_{tg}.mp3", data["epilogue"], v))
            for idx, txt in enumerate(data["justifies"]):
                tasks.append(synth(sem, f"m{mid}_justify_{idx}_{tg}.mp3", txt, v))
            for idx, txt in enumerate(data["matches"]):
                tasks.append(synth(sem, f"m{mid}_match_{idx}_{tg}.mp3", txt, v))
            for idx, txt in enumerate(data["misses"]):
                tasks.append(synth(sem, f"m{mid}_miss_{idx}_{tg}.mp3", txt, v))
        for ug, v in USER_VOICES.items():
            for idx, txt in enumerate(data["thoughts"]):
                tasks.append(synth(sem, f"m{mid}_thought_{idx}_{ug}.mp3", txt, v))

    await asyncio.gather(*tasks)
    files = [f for f in os.listdir(OUTPUT_DIR) if f.endswith(".mp3")]
    total_kb = sum(os.path.getsize(os.path.join(OUTPUT_DIR, f)) for f in files) / 1024
    print(f"DONE FINAL GAMES VOICES: {len(files)} MP3 files ({total_kb:.1f} KB)")


if __name__ == "__main__":
    asyncio.run(main())
