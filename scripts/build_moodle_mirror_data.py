import json
import os
import re
from html.parser import HTMLParser

BASE = r"C:\Users\TrendingPC\.gemini\antigravity\brain\1256bc1e-05d8-4594-846c-3011b975c6d5\browser_sandbox\outputs"
OUT_JS = r"C:\Users\TrendingPC\.gemini\antigravity\scratch\Metabox---IA\src\data\moodleMirrorData.js"

def load_step(n):
    path = os.path.join(BASE, f"step_{n}.json")
    with open(path, "r", encoding="utf-8") as f:
        return json.load(f).get("value")

def clean_text(s):
    if not s:
        return ""
    s = s.replace("\xa0", " ").replace("\r\n", "\n")
    s = re.sub(r"[ \t]+", " ", s)
    s = re.sub(r"\n{3,}", "\n\n", s)
    return s.strip()

def parse_multichoice_from_formulation(formulation, rightanswer="", genfb="", qtext="", qClass=""):
    text = clean_text(formulation)
    # Remove Moodle prefix like Q6_teams::
    text = re.sub(r"^Q\d+_[a-zA-Z0-9_]+::\s*", "", text)
    # Split options a. / b. / c. / d. or A. / B. / C. / D.
    parts = re.split(r"\n(?=[a-fA-F]\.\s*\n?)", text)
    prompt = clean_text(parts[0])
    options = []
    for p in parts[1:]:
        p_clean = re.sub(r"^[a-fA-F]\.\s*", "", p).strip()
        # Strip inline Moodle feedback lines if present after double newline
        lines = [ln.strip() for ln in p_clean.split("\n") if ln.strip()]
        # Remove lines starting with "Correct :" or "Faux" or "Incorrect"
        opt_lines = []
        for ln in lines:
            if re.match(r"^(Correct|Incorrect|Faux|Vrai\s*:|Bravo|Dommage)", ln, re.I):
                continue
            opt_lines.append(ln)
        opt_text = " ".join(opt_lines).strip() if opt_lines else p_clean
        if opt_text:
            options.append(opt_text)

    ans_clean = clean_text(rightanswer)
    ans_clean = re.sub(r"^La réponse correcte est\s*:\s*", "", ans_clean, flags=re.I).strip()
    ans_clean = re.sub(r"^Les réponses correctes sont\s*:\s*", "", ans_clean, flags=re.I).strip()

    # Match correct index if possible
    correct_indices = []
    for i, opt in enumerate(options):
        if opt.lower() == ans_clean.lower() or (ans_clean and ans_clean.lower() in opt.lower()):
            correct_indices.append(i)
    if not correct_indices and ans_clean:
        for i, opt in enumerate(options):
            if opt.lower() in ans_clean.lower():
                correct_indices.append(i)

    return {
        "type": "multichoice",
        "question": prompt if prompt else clean_text(qtext),
        "options": options,
        "correctAnswer": ans_clean,
        "correctIndices": correct_indices,
        "feedback": clean_text(genfb),
    }

def parse_shortanswer(item):
    form = clean_text(item.get("formulation") or item.get("qtext") or "")
    form = re.sub(r"\n?Réponse\s*:\s*$", "", form, flags=re.I).strip()
    ra = clean_text(item.get("rightanswer") or item.get("outcome") or "")
    ra = re.sub(r"^Votre réponse est correcte\.\s*", "", ra, flags=re.I)
    ra = re.sub(r"^La réponse correcte est\s*:\s*", "", ra, flags=re.I).strip()
    fb = clean_text(item.get("genfb") or item.get("specificfb") or "")
    if fb.lower() == "votre réponse est correcte.":
        fb = ""
    return {
        "type": "shortanswer",
        "question": form,
        "correctAnswer": ra,
        "acceptedAnswers": [ra] if ra else [],
        "feedback": fb,
    }

def parse_q_auto(item):
    qc = (item.get("qClass") or "").lower()
    if "multichoice" in qc or "truefalse" in qc:
        return parse_multichoice_from_formulation(
            item.get("formulation", ""),
            item.get("rightanswer") or item.get("outcome", ""),
            item.get("genfb", ""),
            item.get("qtext", ""),
            qc,
        )
    return parse_shortanswer(item)

def parse_h5p_blanks(entry):
    """Extract fill-in-the-blank items from H5P/label text."""
    header = clean_text(entry.get("header") or entry.get("text") or "")
    blanks = entry.get("blanks") or entry.get("answers") or []
    # Also check if solutions are embedded in entry
    return {
        "type": "h5p_blanks",
        "title": header.split("\n")[0][:120] if header else "Exercice interactif",
        "content": header,
        "blanks": blanks,
        "iframeUrl": entry.get("iframeUrl") or entry.get("src") or "",
    }

# =====================================================================
# 1. SECTION I — ACCUEIL (BIENVENUE SUR MÉTABOX)
# =====================================================================
section_home = {
    "id": "home",
    "title": "Bienvenue sur Métabox",
    "welcomeHeading": "Bienvenue à la Haute École Charlemagne ! 🎉",
    "introParagraphs": [
        "Prêt.e à plonger dans les études supérieures ? Au SAR, on espère que tu es aussi motivé.e que nous ! 😄 Pour t’aider à naviguer dans ton parcours académique, la Haute École a mis en place des outils pour t’aider à t’organiser et à développer des méthodes de travail efficaces. 📚",
        "La plateforme MÉTAbox te propose des modules à la carte autour du français en contexte d’évaluation ✍️, de la méthodologie 📊, du métier d’étudiant.e 🎓, des compétences numériques 💻, d’Ortho’Express ✅ et de l’IA au service de ta réussite ✨.",
        "Tu es libre de naviguer entre les modules comme tu le souhaites. Tu peux suivre un ordre précis ou explorer selon tes besoins. C’est toi qui choisis ! 😊",
    ],
    "hechServices": [
        {"name": "Service d'Accompagnement à la Réussite (SAR)", "url": "https://www.hech.be/fr/nos-services/sar"},
        {"name": "Service inclusion", "url": "https://www.hech.be/fr/nos-services/le-service-daccueil-et-daccompagnement"},
        {"name": "Service social", "url": "https://www.hech.be/fr/nos-services/service-social"},
        {"name": "CARE : Conseil - Accueil - Respect - Écoute", "url": "https://www.hech.be/fr/nos-services/sar"},
        {"name": "Soutien psychosocial", "url": "https://www.hech.be/fr/nos-services/le-service-daide-la-reussite"},
        {"name": "Accueil Genres Fluides 🌈", "url": "https://www.hech.be/fr/nos-services/accueil-genres-fluides"},
    ],
}

# =====================================================================
# 2. SECTION II — PARTIE LANGAGIÈRE
# =====================================================================
s28 = load_step(28)
s32 = load_step(32)
s34 = load_step(34)
s36 = load_step(36)
s38 = load_step(38)
s40 = load_step(40)
s48 = load_step(48)
s54 = load_step(54)
s56 = load_step(56)
s66 = load_step(66)
s70 = load_step(70)
s72 = load_step(72)
s74 = load_step(74)
s76 = load_step(76)
s79 = load_step(79)
s81 = load_step(81)
s83 = load_step(83)
s90 = load_step(90)
s92 = load_step(92)

batch1 = s28.get("batch1", {})

def get_label_text(obj):
    if isinstance(obj, dict):
        return clean_text(obj.get("text") or obj.get("fullText") or "")
    return clean_text(str(obj or ""))

def get_label_links(obj):
    if isinstance(obj, dict):
        return obj.get("links") or []
    return []

# Gather all questions by ID for Section II
lang_q = {}
for src in [s70, s72, s74, s76, s79, s81, s83, s90, s92]:
    if isinstance(src, dict):
        for k, v in src.items():
            if k.isdigit():
                lang_q[k] = v

def build_quiz(qids, title, intro=""):
    qs = []
    for qid in qids:
        if str(qid) in lang_q:
            qs.append(parse_q_auto(lang_q[str(qid)]))
    return {"title": title, "intro": clean_text(intro), "questions": qs}

# Extract special exercises 11002 (drag-drop verbs), 11004 (gapselect), 11006 (drag-drop)
q40885 = s66.get("40885", {})
q41028 = s66.get("41028", {})
q41030 = s66.get("41030", {})

lang_ex1_verbs = {
    "title": "Exercice 1 : Classer les verbes de consigne",
    "intro": clean_text((s54.get("11002") or {}).get("intro", "")) if isinstance(s54, dict) else "Classe les verbes de consigne selon leur famille de sens.",
    "questions": [
        {
            "type": "info_activity",
            "question": "Associe chaque verbe de consigne à sa famille d'action (Tableau de classification des verbes)",
            "items": [x for x in (q40885.get("placed") or []) if x],
            "feedback": "Repère bien les grandes familles : Comparer (Mettre en parallèle, Confronter, Rapprocher, Différencier), Énumérer (Lister, Nommer, Étiqueter), Reformuler/Synthétiser (Paraphraser, Dire avec ses mots, Schématiser, Synthétiser, Abréger), Expliquer/Justifier (Développer, Montrer, Justifier, Expliciter) et Classer/Ordonner (Ordonner, Catégoriser, Organiser).",
        }
    ],
}

lang_ex3_gap = {
    "title": "Exercice 3 : Compléter avec le bon verbe de consigne",
    "intro": clean_text((s54.get("11004") or {}).get("intro", "")) if isinstance(s54, dict) else "",
    "questions": [
        {
            "type": "info_activity",
            "question": clean_text(q41028.get("formulation") or "Complète les phrases avec le verbe de consigne adapté."),
            "items": [x for x in (q41028.get("selected") or q41028.get("placed") or []) if x],
            "feedback": clean_text(q41028.get("outcome") or q41028.get("genfb") or ""),
        }
    ],
}

lang_ex4_dd = {
    "title": "Exercice 4 : Nuances entre verbes de consigne",
    "intro": clean_text((s54.get("11006") or {}).get("intro", "")) if isinstance(s54, dict) else "",
    "questions": [
        {
            "type": "info_activity",
            "question": clean_text(q41030.get("formulation") or "Associe chaque nuance au verbe de consigne correspondant."),
            "items": [x for x in (q41030.get("placed") or []) if x],
            "feedback": clean_text(q41030.get("outcome") or q41030.get("genfb") or ""),
        }
    ],
}

m11020_text = clean_text((s34.get("textPart1") or "") + "\n" + (s36.get("textPart2") or ""))

section_langagiere = {
    "id": "partie-langagiere",
    "roman": "II",
    "title": "Partie Langagière : Travailler le français en contexte d'évaluation",
    "shortDesc": "Maîtriser le vocabulaire des consignes, analyser les énoncés d'examen et rédiger des réponses parfaitement adaptées.",
    "modules": [
        {
            "id": "lang-m1-intro",
            "code": "A",
            "title": "Module 1 : Introduction & auto-évaluation",
            "blocks": [
                {
                    "type": "theory",
                    "title": "Introduction (contenu de la partie & test diagnostique)",
                    "text": get_label_text(batch1.get("11000")),
                    "links": [
                        {"label": "Test diagnostique de français (TÉLUQ — SEL)", "url": "https://www.teluq.ca/site/services/test_fr_sel.php"},
                        {"label": "Projet Voltaire (entraînement orthographe)", "url": "https://www.projet-voltaire.fr/"},
                    ],
                }
            ],
        },
        {
            "id": "lang-m2-vocab",
            "code": "B",
            "title": "Module 2 : Vocabulaire propre aux consignes d'évaluation",
            "blocks": [
                {
                    "type": "theory",
                    "title": "1. Les verbes de consigne",
                    "text": get_label_text(batch1.get("11001")),
                },
                {"type": "quiz", "title": "1.a) Exercice 1 — Classification des verbes", "quiz": lang_ex1_verbs},
                {
                    "type": "quiz",
                    "title": "1.b) Exercice 2 — Sens précis des verbes (10 questions)",
                    "quiz": build_quiz(
                        [41013, 41014, 41015, 41016, 41017, 41018, 41019, 41020, 41022, 41023],
                        "Exercice 2 : Comprendre le sens précis des verbes",
                        (s54.get("11003") or {}).get("intro", "") if isinstance(s54, dict) else "",
                    ),
                },
                {"type": "quiz", "title": "1.c) Exercice 3 — Verbes en contexte", "quiz": lang_ex3_gap},
                {
                    "type": "theory",
                    "title": "1.d) Point théorique après l'exercice 3",
                    "text": clean_text(s38.get("feedback_11005", {}).get("text") if isinstance(s38.get("feedback_11005"), dict) else str(s38.get("feedback_11005") or "")),
                },
                {"type": "quiz", "title": "1.e) Exercice 4 — Nuances des verbes", "quiz": lang_ex4_dd},
                {
                    "type": "theory",
                    "title": "1.f) Point théorique après l'exercice 4",
                    "text": clean_text(s40.get("fb11007Full") or ""),
                },
                {
                    "type": "theory",
                    "title": "2. Les locutions",
                    "text": get_label_text(batch1.get("11008")),
                    "links": [
                        {"label": "2.a) Exercice 1 : les locutions (FrançaisFacile)", "url": "https://www.francaisfacile.com/exercices/exercice-francais-2/exercice-francais-88269.php"},
                        {"label": "2.b) Exercice 2 : les conjonctions (CCDMD)", "url": "https://ameliofrancais.ccdmd.qc.ca/ressources/747/les-conjonctions?s=&f=94"},
                    ],
                },
                {
                    "type": "theory",
                    "title": "3. Les mots interrogatifs (Question / Consigne)",
                    "text": get_label_text(batch1.get("11011")),
                    "links": [
                        {"label": "Distinction des questions et des consignes (CCDMD)", "url": "https://ameliofrancais.ccdmd.qc.ca/ressources/761/distinction-des-questions-et-des-consignes?s=&f=94"},
                        {"label": "3.c) Exercice 1 : les pronoms interrogatifs (CCDMD)", "url": "https://www.ccdmd.qc.ca/fr/exercices_interactifs/index.cgi?id=1054&action=animer"},
                    ],
                },
                {
                    "type": "theory",
                    "title": "4. Compréhension du vocabulaire (Tous les mots sont-ils compris ?)",
                    "text": get_label_text(s32.get("11013")),
                    "links": [
                        {"label": "4.a) Exercices de vocabulaire en ligne (CCDMD)", "url": "https://www.ccdmd.qc.ca/fr/exercices_interactifs/index.cgi?id=1089&action=animer"},
                    ],
                },
            ],
        },
        {
            "id": "lang-m3-analyse",
            "code": "C",
            "title": "Module 3 : Analyse de consignes",
            "blocks": [
                {
                    "type": "theory",
                    "title": "1. Éléments essentiels >< accessoires",
                    "text": get_label_text(s32.get("11015")),
                },
                {
                    "type": "quiz",
                    "title": "1.a) Exercice 1 — Repérer les mots essentiels (5 énoncés)",
                    "quiz": build_quiz(
                        [40919, 40922, 40925, 40927, 40929],
                        "Exercice 1 : Mots essentiels dans une consigne",
                        (s56.get("11016") or {}).get("intro", "") if isinstance(s56, dict) else "",
                    ),
                },
                {
                    "type": "quiz",
                    "title": "1.b) Exercice 2 — Analyser une consigne complète",
                    "quiz": build_quiz(
                        [40933],
                        "Exercice 2 : Analyse de consigne",
                        (s56.get("11017") or {}).get("intro", "") if isinstance(s56, dict) else "",
                    ),
                },
                {
                    "type": "theory",
                    "title": "2. Compréhension du vocabulaire dans la consigne",
                    "text": get_label_text(s32.get("11018")),
                    "links": [
                        {"label": "2.a) Exercice 1 : Étymologie (CCDMD)", "url": "https://etymo.ccdmd.qc.ca/"},
                        {"label": "2.b) Exercice 2 : Familles de mots (CCDMD)", "url": "https://familles.ccdmd.qc.ca/"},
                    ],
                },
                {
                    "type": "theory",
                    "title": "3. Différents types de questions en contexte d'évaluation écrite",
                    "text": get_label_text(s32.get("11019")),
                },
            ],
        },
        {
            "id": "lang-m4-rediger",
            "code": "D",
            "title": "Module 4 : Rédiger la réponse adéquate en fonction de la question posée",
            "blocks": [
                {
                    "type": "theory",
                    "title": "Formulation de la consigne, 5 étapes de réponse & liste des verbes d'action",
                    "text": m11020_text,
                    "links": [
                        {"label": "Fiche PDF : Comment répondre à des questions d'examen (CCDMD)", "url": "https://plus.ccdmd.qc.ca/document/EPlus/4.3%20Comment%20re%CC%81pondre%20a%CC%80%20des%20questions%20d%27examen.pdf"},
                        {"label": "Guide SAVIE (Répertoire 1453)", "url": "http://www.savie.qc.ca/CampusVirtuel/Upload/Repertoire/1453.pdf"},
                    ],
                }
            ],
        },
        {
            "id": "lang-m5-recap",
            "code": "E",
            "title": "Module 5 : Exercices récapitulatifs",
            "blocks": [
                {
                    "type": "theory",
                    "title": "Présentation des exercices récapitulatifs",
                    "text": get_label_text(s32.get("11021")),
                },
                {
                    "type": "quiz",
                    "title": "1. Exercice récap 1 : les mots essentiels (10 questions)",
                    "quiz": build_quiz(
                        [40942, 40945, 40948, 40952, 40955, 40956, 40958, 40959, 40961, 40963],
                        "Exercices récapitulatifs : les mots essentiels",
                        (s56.get("11022") or {}).get("intro", "") if isinstance(s56, dict) else "",
                    ),
                },
                {
                    "type": "quiz",
                    "title": "2. Exercice récap 2 : les verbes de consigne (10 questions)",
                    "quiz": build_quiz(
                        [40964, 40965, 40967, 40969, 40973, 40975, 40978, 40979, 40980, 40983],
                        "Exercices récapitulatifs : les verbes de consigne",
                        (s56.get("11023") or {}).get("intro", "") if isinstance(s56, dict) else "",
                    ),
                },
                {
                    "type": "quiz",
                    "title": "3. Exercice récap 3 : le vocabulaire (5 questions)",
                    "quiz": build_quiz(
                        [41001, 41002, 41003, 41004, 41005],
                        "Exercices récapitulatifs : vocabulaire",
                        (s56.get("11024") or {}).get("intro", "") if isinstance(s56, dict) else "",
                    ),
                },
            ],
        },
        {
            "id": "lang-glossaire",
            "code": "F",
            "title": "Glossaire",
            "blocks": [
                {
                    "type": "theory",
                    "title": "Glossaire de la Partie Langagière",
                    "text": "Cet espace rassemble les définitions clés des termes d'évaluation et du supérieur (section Glossaire Moodle — en cours d'alimentation par l'équipe SAR).",
                }
            ],
        },
    ],
}

# =====================================================================
# 3. SECTION III — PARTIE MÉTHODOLOGIQUE
# =====================================================================
s98 = load_step(98)
s102 = load_step(102)
m_labels = s98.get("labels", {})

methodo_qs = []
for qid in ["40897", "40902", "41010", "40911", "40989", "40999"]:
    if qid in s102:
        q = parse_q_auto(s102[qid])
        if qid == "40999":
            q["videoUrl"] = "https://www.youtube.com/embed/NnMPmcTUteE"
        methodo_qs.append(q)

# Extract youtube embeds from module-11029
m11029_obj = m_labels.get("11029", {})
m11029_videos = []
for v in (m11029_obj.get("iframes") or m11029_obj.get("videos") or []):
    url = v.get("src") if isinstance(v, dict) else str(v)
    if url:
        m11029_videos.append(url)

section_methodo = {
    "id": "partie-methodologique",
    "roman": "III",
    "title": "Partie Méthodologique",
    "shortDesc": "Mémoriser durablement ses apprentissages, gérer son temps face aux échéances (Parkinson, Pomodoro, Eisenhower, Pareto) et planifier sa semaine.",
    "modules": [
        {
            "id": "meth-m1-memo",
            "code": "A",
            "title": "Module 1 : Mémoriser ses apprentissages",
            "blocks": [
                {
                    "type": "theory",
                    "title": "Comprendre comment fonctionne ta mémoire",
                    "text": get_label_text(m_labels.get("11026")),
                },
                {
                    "type": "quiz",
                    "title": "1. Exercice 1 — Quiz sur la mémorisation (6 questions)",
                    "quiz": {
                        "title": "Exercices Module 1 : Mémoriser ses apprentissages",
                        "intro": clean_text((s98.get("quiz11027") or {}).get("intro", "")),
                        "questions": methodo_qs,
                    },
                },
                {
                    "type": "theory",
                    "title": "2. Pour résumer",
                    "text": get_label_text(m_labels.get("11028")),
                    "links": [
                        {"label": "Contacter le SAR (Haute École Charlemagne)", "url": "https://www.hech.be/fr/nos-services/sar"},
                    ],
                },
            ],
        },
        {
            "id": "meth-m2-temps",
            "code": "B",
            "title": "Module 2 : Gérer son temps face aux échéances",
            "blocks": [
                {
                    "type": "theory",
                    "title": "Parkinson, Conseils, Pomodoro, Eisenhower, Pareto, To-Do List & Résumé",
                    "text": get_label_text(m11029_obj),
                    "videos": m11029_videos,
                    "links": get_label_links(m11029_obj),
                }
            ],
        },
        {
            "id": "meth-m3-planifier",
            "code": "C",
            "title": "Module 3 : S'exercer à planifier",
            "blocks": [
                {
                    "type": "theory",
                    "title": "1. Identifier les tâches & 2. Planifier la semaine",
                    "text": get_label_text(m_labels.get("11030")),
                    "links": [
                        {"label": "📄 Télécharger : Identifier les tâches (.docx — Moodle HECh)", "url": "https://moodle.hech.be/pluginfile.php/15663/mod_label/intro/Identififier%20les%20t%C3%A2ches.docx"},
                        {"label": "📄 Télécharger : Planification des tâches (.docx — Moodle HECh)", "url": "https://moodle.hech.be/pluginfile.php/15663/mod_label/intro/Planification%20des%20t%C3%A2ches.docx"},
                        {"label": "🌐 Site officiel HECh — Page du SAR", "url": "https://www.hech.be/fr/nos-services/le-service-daide-la-reussite"},
                    ],
                }
            ],
        },
    ],
}

# =====================================================================
# 4. SECTION IV — PARTIE ÉTUDIANT
# =====================================================================
s104 = load_step(104)
s155 = load_step(155)
s157 = load_step(157)
e_labels = s104.get("labels", {})

# Parse 10 QVGDM exact questions
qvgdm_qs = []
for src in [s155, s157]:
    if isinstance(src, dict):
        for qid, qitem in src.items():
            if not qid.isdigit():
                continue
            qtext = clean_text(qitem.get("qtext") or qitem.get("formulation") or "")
            # Extract options from answerHtml or formulation
            html = qitem.get("answerHtml") or ""
            opts = re.findall(r'<div class="flex-fill ms-1">(.*?)</div>', html, flags=re.S)
            opts_clean = [clean_text(re.sub(r"<[^>]+>", "", o)) for o in opts if clean_text(re.sub(r"<[^>]+>", "", o))]
            ra = clean_text(qitem.get("rightanswer") or "")
            ra = re.sub(r"^La réponse correcte est\s*:\s*", "", ra, flags=re.I).strip()
            correct_idx = 0
            for i, o in enumerate(opts_clean):
                if ra and (o.lower() == ra.lower() or ra.lower() in o.lower() or o.lower() in ra.lower()):
                    correct_idx = i
                    break
            qvgdm_qs.append({
                "type": "multichoice",
                "question": qtext,
                "options": opts_clean,
                "correctAnswer": ra,
                "correctIndices": [correct_idx],
                "feedback": clean_text(qitem.get("genfb") or ""),
            })

# 15 Weiner Causal Attribution questions (exact transcribed + answers)
weiner_scale = [
    "1 — Interne / Stable / Contrôlable",
    "2 — Interne / Instable / Contrôlable",
    "3 — Externe / Stable / Contrôlable",
    "4 — Externe / Instable / Contrôlable",
    "5 — Interne / Stable / Incontrôlable",
    "6 — Interne / Instable / Incontrôlable",
    "7 — Externe / Stable / Incontrôlable",
    "8 — Externe / Instable / Incontrôlable",
]

weiner_cases = [
    ("« J’ai eu du mal sur ce devoir – le groupe WhatsApp de la classe n’a pas été très actif cette semaine, j’aurais dû relancer les autres. »", [3]),
    ("« Je réussis mieux mes devoirs depuis que je vais étudier à la bibliothèque tous les soirs. »", [2]),
    ("« J’ai échoué à l’examen – il y avait un code couleur que je n’ai pas saisi à cause de mon daltonisme. »", [4]),
    ("« J’ai raté l’épreuve… – j’ai toujours eu du mal avec l’organisation, je procrastine tout le temps. »", [0]),
    ("« J'ai raté l'examen - le sujet était complètement imprévisible, ça ne ressemblait pas à ceux proposés aux révisions. »", [7]),
    ("« Ce prof note toujours super sévèrement – peu importe ce qu’on fait. »", [6]),
    ("« Je réussis souvent mes exposés – au fil des années, j’ai développé de bonnes techniques de prise de parole. »", [0]),
    ("« Je n’ai pas pu me concentrer pendant le test – j’étais trop stressé ce jour-là, je ne sais pas pourquoi. »", [1, 5]),
    ("« Je réussis bien en rédaction – j’ai un vrai talent d’écriture, c’est quelque chose que j’ai en moi depuis toujours. »", [0, 5]),
    ("« Je n'ai pas pu finir mon devoir à temps - la plateforme a buggé le soir de la remise, impossible de soumettre. »", [3]),
    ("« Je me suis planté à l’exposé – j’avais mal préparé, je m’y suis pris la veille. »", [1]),
    ("« J’ai foiré mon oral – j’ai eu un gros blanc, je ne contrôle pas mon anxiété dans ces moments-là. »", [1, 5]),
    ("« J’ai réussi mon exposé – j’ai bien travaillé avec mon binôme cette fois, on s’est mieux réparti les tâches. »", [3]),
    ("« C’est toujours le bazar chez moi – il faut vraiment que je trouve un lieu plus calme pour bosser. »", [2, 6]),
    ("« J’ai bien réussi ce contrôle – j’ai été super méthodique dans mes révisions cette fois. »", [1]),
]

weiner_qs = []
for txt, idxs in weiner_cases:
    accepted_labels = ", ".join([weiner_scale[i] for i in idxs])
    weiner_qs.append({
        "type": "multichoice",
        "question": txt,
        "options": weiner_scale,
        "correctAnswer": accepted_labels,
        "correctIndices": idxs,
        "feedback": f"Réponse attendue sur la grille de Weiner : {accepted_labels}.",
    })

section_etudiant = {
    "id": "partie-etudiant",
    "roman": "IV",
    "title": "Partie Étudiant",
    "shortDesc": "Comprendre le métier d'étudiant.e : lexique, mots-croisés, Qui veut gagner des millions ? et attributions causales (Weiner).",
    "modules": [
        {
            "id": "etu-intro",
            "code": "A",
            "title": "Introduction",
            "blocks": [
                {"type": "theory", "title": "Bienvenue dans la Partie Étudiant !", "text": get_label_text(e_labels.get("11031"))}
            ],
        },
        {
            "id": "etu-lexique",
            "code": "B",
            "title": "Lexique de l'étudiant",
            "blocks": [
                {
                    "type": "theory",
                    "title": "Le métier d'étudiant – Lexique",
                    "text": "Espace lexique dédié aux termes du métier d'étudiant dans l'enseignement supérieur (actuellement vide sur Moodle — prêt à être enrichi avec l'équipe SAR).",
                }
            ],
        },
        {
            "id": "etu-motscroises",
            "code": "C",
            "title": "Mots-croisés : métier de l'étudiant",
            "blocks": [
                {
                    "type": "theory",
                    "title": "1. Mots croisés — Métier de l'étudiant",
                    "text": get_label_text(e_labels.get("11033")) + "\n\n(Note : sur Moodle, cette activité puise dans le Lexique qui est actuellement en cours de remplissage.)",
                }
            ],
        },
        {
            "id": "etu-qvgdm",
            "code": "D",
            "title": "Qui veut gagner des millions ?",
            "blocks": [
                {
                    "type": "theory",
                    "title": "2. Jeu Quizz — Comment réagir en étudiant avisé ?",
                    "text": get_label_text(e_labels.get("11035")),
                },
                {
                    "type": "wwtbam_launcher",
                    "title": "Lancer le plateau TV « Qui veut gagner des millions ? »",
                },
                {
                    "type": "quiz",
                    "title": "Les 10 questions officielles du Quizz QVGDM (Moodle)",
                    "quiz": {
                        "title": "Quizz officiel : Comment réagir en étudiant avisé ? (10 questions)",
                        "intro": "Entraîne-toi sur les 10 situations officielles extraites du cours Métabox Moodle.",
                        "questions": qvgdm_qs,
                    },
                },
            ],
        },
        {
            "id": "etu-weiner",
            "code": "E",
            "title": "Les attributions causales (Weiner)",
            "blocks": [
                {
                    "type": "theory",
                    "title": "3. Comprendre les attributions causales",
                    "text": get_label_text(e_labels.get("11037")) + "\n\nGrille de Weiner (1 à 8) :\n" + "\n".join(weiner_scale),
                },
                {
                    "type": "quiz",
                    "title": "1. Entraînement — 15 situations d'attributions causales",
                    "quiz": {
                        "title": "Entraînement : Les attributions causales (Grille de Weiner 1–8)",
                        "intro": "Pour chaque phrase d'étudiant, identifie le numéro correspondant sur la grille de Weiner (Interne/Externe · Stable/Instable · Contrôlable/Incontrôlable).",
                        "questions": weiner_qs,
                    },
                },
            ],
        },
    ],
}

# =====================================================================
# 5. SECTION V — COMPÉTENCES NUMÉRIQUES DE BASE
# =====================================================================
s108 = load_step(108)
s191 = load_step(191)
s194 = load_step(194)
s196 = load_step(196)
s199 = load_step(199)

num_q_raw = {}
for src in [s191, s194, s196, s199]:
    if not isinstance(src, dict):
        continue
    bucket = src.get("out") if isinstance(src.get("out"), dict) else src
    for k, v in bucket.items():
        if k.isdigit():
            num_q_raw[k] = v

num_qs = []
for qid in sorted(num_q_raw.keys(), key=lambda x: int(x)):
    num_qs.append(parse_q_auto(num_q_raw[qid]))

section_numerique = {
    "id": "competences-numeriques",
    "roman": "V",
    "title": "Compétences numériques de base",
    "statusBadge": "En construction — Aurélie Frankinet",
    "shortDesc": "Test diagnostique de 20 questions + parcours sur Teams, Stockage de fichiers, OneNote, Word, PDF et les emails.",
    "modules": [
        {
            "id": "num-intro",
            "code": "A",
            "title": "Intro & Quiz diagnostique (20 questions)",
            "blocks": [
                {
                    "type": "theory",
                    "title": "Présentation de la section Compétences numériques de base",
                    "text": clean_text((s108.get("s3394Intro") or "") if isinstance(s108, dict) else "") or "Cette section (en construction par Aurélie Frankinet) te permet d'évaluer et renforcer tes compétences numériques essentielles pour tes études à la HECh.",
                },
                {
                    "type": "quiz",
                    "title": "1. Quiz — Test diagnostic (20 questions)",
                    "quiz": {
                        "title": "Quiz diagnostique : Compétences numériques de base",
                        "intro": "Teste tes connaissances sur Teams, OneDrive, Word, PDF, OneNote et les emails.",
                        "questions": num_qs,
                    },
                },
            ],
        },
        {"id": "num-teams", "code": "B", "title": "Teams", "blocks": [{"type": "theory", "title": "Microsoft Teams (en construction)", "text": "Module en cours de construction par Aurélie Frankinet sur Moodle."}]},
        {"id": "num-stockage", "code": "C", "title": "Stockage de fichiers : Bureau et Drive", "blocks": [{"type": "theory", "title": "Stockage de fichiers (en construction)", "text": "Module en cours de construction par Aurélie Frankinet sur Moodle."}]},
        {"id": "num-onenote", "code": "D", "title": "OneNote", "blocks": [{"type": "theory", "title": "Microsoft OneNote (en construction)", "text": "Module en cours de construction par Aurélie Frankinet sur Moodle."}]},
        {"id": "num-word", "code": "E", "title": "Word", "blocks": [{"type": "theory", "title": "Microsoft Word (en construction)", "text": "Module en cours de construction par Aurélie Frankinet sur Moodle."}]},
        {"id": "num-pdf", "code": "F", "title": "PDF", "blocks": [{"type": "theory", "title": "Gestion des PDF (en construction)", "text": "Module en cours de construction par Aurélie Frankinet sur Moodle."}]},
        {"id": "num-emails", "code": "G", "title": "Les emails", "blocks": [{"type": "theory", "title": "Les emails professionnels & étudiants (en construction)", "text": "Module en cours de construction par Aurélie Frankinet sur Moodle."}]},
    ],
}

# =====================================================================
# 6. SECTION VI — ORTHO'EXPRESS
# =====================================================================
s122 = load_step(122)
s124 = load_step(124)
s128 = load_step(128)
s130 = load_step(130)
s138 = load_step(138)
s146 = load_step(146)
s152 = load_step(152)
s201 = load_step(201)
s203 = load_step(203)
s207 = load_step(207)

s3401 = s122.get("s3401", {})
s3402 = s122.get("s3402", {})
s3403 = s122.get("s3403", {})
s3404 = s124.get("s3404", {})
s3405 = s124.get("s3405", {})

# Conjugaison quizzes 11080 (10 q) & 11081 (5 q)
conj_raw = {}
for src in [s201, s203, s207]:
    if not isinstance(src, dict):
        continue
    bucket = src.get("out") or src.get("out11081") or src
    if isinstance(bucket, dict):
        for k, v in bucket.items():
            if k.isdigit():
                conj_raw[k] = v

conj1_qs = [parse_shortanswer(conj_raw[str(i)]) for i in range(41084, 41094) if str(i) in conj_raw]
conj2_qs = [parse_shortanswer(conj_raw[str(i)]) for i in range(41094, 41099) if str(i) in conj_raw]

def collect_labels(d, id_list, titles_map=None):
    blocks = []
    for mid in id_list:
        key = str(mid)
        item = d.get(key)
        if not item:
            continue
        txt = get_label_text(item)
        if not txt:
            continue
        title = (titles_map or {}).get(key) or txt.split("\n")[0][:90]
        blocks.append({"type": "theory", "title": title, "text": txt, "links": get_label_links(item)})
    return blocks

# Homonymes exercises 11105..11117
homo_ex_blocks = []
for src in [s130, s146]:
    if isinstance(src, dict):
        for k in sorted(src.keys(), key=lambda x: int(x) if x.isdigit() else 999999):
            if k.isdigit():
                entry = src[k]
                h = clean_text(entry.get("header") or entry.get("text") or "")
                ex_num = int(k) - 11104
                ex_label = "Exercice récapitulatif" if k == "11117" else f"Exercice {ex_num}"
                homo_ex_blocks.append({
                    "type": "h5p_practice",
                    "title": f"{ex_label} — Homonymes",
                    "text": h,
                    "moodleUrl": f"https://moodle.hech.be/course/section.php?id=3401#module-{k}",
                })

# Accord sujet/verbe H5P exercises 11082..11084
sv_h5p = []
s3404_h5p = s152.get("s3404", {}) if isinstance(s152, dict) else {}
for k, label in [("11082", "Exercice 3 : Conjugaison"), ("11083", "Exercice 4 : Accord des participes passés"), ("11084", "Exercice 5 : Accord des participes passés")]:
    txt = get_label_text(s3404.get(k)) or clean_text(str(s3404_h5p.get(k) or ""))
    sv_h5p.append({
        "type": "h5p_practice",
        "title": label,
        "text": txt or f"{label} (exercice interactif H5P sur Moodle).",
        "moodleUrl": f"https://moodle.hech.be/course/section.php?id=3401#module-{k}",
    })

section_ortho = {
    "id": "ortho-express",
    "roman": "VI",
    "title": "Ortho'Express",
    "statusBadge": "En attente de validation direction",
    "shortDesc": "Check-list de relecture, guide pratique et entraînements ciblés : Ponctuation, Phrases, Accord sujet/verbe, Groupe nominal, Homonymes et Vocabulaire.",
    "modules": [
        {
            "id": "ortho-checklist",
            "code": "A–B",
            "title": "Check-list & Guide de relecture",
            "blocks": [
                {
                    "type": "theory",
                    "title": "Petit guide pour une relecture efficace !",
                    "text": get_label_text(s3401.get("11048")) + "\n\n" + get_label_text(s3401.get("11051")),
                    "links": [
                        {"label": "📄 PDF : Check-list Ortho'Express (liste de relecture)", "url": "https://moodle.hech.be/mod/resource/view.php?id=11049"},
                        {"label": "📄 PDF : Guide d'utilisation de la Check-list", "url": "https://moodle.hech.be/mod/resource/view.php?id=11050"},
                    ],
                }
            ],
        },
        {
            "id": "ortho-ponctuation",
            "code": "C.1",
            "title": "1. Ponctuation",
            "blocks": collect_labels(
                s3402,
                [11053, 11054, 11055, 11056, 11057, 11058, 11059, 11060, 11061, 11062, 11064],
                {
                    "11053": "a) Définition",
                    "11054": "b) Le point",
                    "11055": "c) La virgule",
                    "11056": "d) Le point-virgule",
                    "11057": "e) Les deux-points",
                    "11058": "f) Les parenthèses",
                    "11059": "g) Le point d'interrogation",
                    "11060": "h) Le point d'exclamation",
                    "11061": "i) Les guillemets",
                    "11062": "j) Questions utiles à se poser lors de sa relecture",
                    "11064": "l) Bibliographie",
                },
            ) + [
                {
                    "type": "theory",
                    "title": "k) Exercices en ligne (Ponctuation)",
                    "text": "Entraîne-toi sur la ponctuation grâce aux exercices interactifs du CCDMD :",
                    "links": [{"label": "Exercices en ligne — Ponctuation (CCDMD)", "url": "https://www.ccdmd.qc.ca/fr/exercices_interactifs/index.cgi?id=1030&action=animer"}],
                }
            ],
        },
        {
            "id": "ortho-phrases",
            "code": "C.2",
            "title": "2. Phrases",
            "blocks": collect_labels(
                s3403,
                [11066, 11067, 11068, 11069],
                {
                    "11066": "a) Définition",
                    "11067": "b) Constructions de phrase",
                    "11068": "c) Constructions fautives",
                    "11069": "d) Questions utiles à se poser lors de sa relecture",
                },
            ) + [
                {
                    "type": "theory",
                    "title": "e–f) Exercices en ligne (Phrases)",
                    "text": "Deux séries d'exercices interactifs sur la construction de phrases (CCDMD) :",
                    "links": [
                        {"label": "Ex en ligne 1 — Construction de phrases (CCDMD)", "url": "https://www.ccdmd.qc.ca/fr/exercices_interactifs/index.cgi?id=1085&action=animer"},
                        {"label": "Ex en ligne 2 — Syntaxe & phrases (CCDMD)", "url": "https://www.ccdmd.qc.ca/fr/exercices_interactifs/index.cgi?id=1084&action=animer"},
                    ],
                }
            ],
        },
        {
            "id": "ortho-accord-sv",
            "code": "C.3",
            "title": "3. Accord sujet / verbe",
            "blocks": collect_labels(
                s3404,
                [11073, 11074, 11075, 11076, 11077, 11078, 11079],
                {
                    "11073": "a) Définition",
                    "11074": "b) Conjugaison",
                    "11075": "c) Éléments qui font varier la forme verbale",
                    "11076": "d) Temps simples",
                    "11077": "e) Temps composés",
                    "11078": "f) Accord du participe passé",
                    "11079": "g) Questions utiles à se poser lors de la relecture",
                },
            ) + [
                {
                    "type": "quiz",
                    "title": "h) Exercice 1 : Conjugaison (10 questions)",
                    "quiz": {"title": "Exercice 1 : Conjugaison", "intro": "Conjugue chaque verbe au temps et à la personne demandés.", "questions": conj1_qs},
                },
                {
                    "type": "quiz",
                    "title": "i) Exercice 2 : Conjugaison (5 questions)",
                    "quiz": {"title": "Exercice 2 : Conjugaison", "intro": "Conjugue chaque verbe au temps et à la personne demandés.", "questions": conj2_qs},
                },
            ] + sv_h5p,
        },
        {
            "id": "ortho-accord-gn",
            "code": "C.4",
            "title": "4. Accord dans le groupe nominal (GN)",
            "blocks": collect_labels(
                s3405,
                [11086, 11087, 11089],
                {
                    "11086": "a) Définition",
                    "11087": "b) Accord de l'adjectif",
                    "11089": "d) Questions à se poser lors de la relecture",
                },
            ) + [
                {
                    "type": "theory",
                    "title": "c) Accord du déterminant & e) Exercices",
                    "text": "Accède directement aux exercices interactifs sur l'accord du déterminant et du groupe nominal :",
                    "links": [{"label": "Accord du déterminant — Exercice en ligne (CCDMD)", "url": "https://www.ccdmd.qc.ca/fr/exercices_interactifs/index.cgi?id=1033&action=animer"}],
                }
            ],
        },
        {
            "id": "ortho-homonymes",
            "code": "C.5",
            "title": "5. Homonymes (12 fiches + 13 exercices)",
            "blocks": collect_labels(
                s128,
                [11092, 11093, 11094, 11095, 11096, 11097, 11098, 11099, 11100, 11101, 11102, 11103, 11104],
                {
                    "11092": "a) Définition",
                    "11093": "b) as / a / à",
                    "11094": "c) ce / se",
                    "11095": "d) ces / ses / c'est / s'est / sait / sais",
                    "11096": "e) leur / leurs",
                    "11097": "f) ou / où",
                    "11098": "g) quel(le)(s) / qu'elle(s)",
                    "11099": "h) quoi que / quoique",
                    "11100": "i) d'avantage / davantage",
                    "11101": "j) là / la / l'a",
                    "11102": "k) du / dû",
                    "11103": "l) tout / tous / toute / toutes / touts",
                    "11104": "m) Questions utiles à se poser lors de la relecture",
                },
            ) + homo_ex_blocks,
        },
        {
            "id": "ortho-vocabulaire",
            "code": "C.6",
            "title": "6. Vocabulaire",
            "blocks": collect_labels(
                s138,
                [11119, 11120],
                {
                    "11119": "a) Définition",
                    "11120": "b) Questions utiles à se poser lors de la relecture",
                },
            ),
        },
    ],
}

ALL_SECTIONS = [
    section_langagiere,
    section_methodo,
    section_etudiant,
    section_numerique,
    section_ortho,
]

# Write JS module
js_content = (
    "/**\n"
    " * Miroir complet & fidèle du portail Métabox (Moodle HECh — Remed001)\n"
    " * Généré automatiquement depuis l'extraction authentifiée des sections I à VI.\n"
    " */\n\n"
    f"export const MOODLE_HOME_DATA = {json.dumps(section_home, ensure_ascii=False, indent=2)};\n\n"
    f"export const MOODLE_PORTAL_SECTIONS = {json.dumps(ALL_SECTIONS, ensure_ascii=False, indent=2)};\n"
)

os.makedirs(os.path.dirname(OUT_JS), exist_ok=True)
with open(OUT_JS, "w", encoding="utf-8") as f:
    f.write(js_content)

# Print verification stats
total_modules = sum(len(s["modules"]) for s in ALL_SECTIONS)
total_blocks = sum(len(m["blocks"]) for s in ALL_SECTIONS for m in s["modules"])
total_questions = sum(
    len(b["quiz"]["questions"])
    for s in ALL_SECTIONS
    for m in s["modules"]
    for b in m["blocks"]
    if b["type"] == "quiz"
)
print(f"OK! Wrote {OUT_JS} ({len(js_content):,} bytes)")
print(f"Sections: {len(ALL_SECTIONS)} | Modules: {total_modules} | Blocks: {total_blocks} | Interactive Quiz Questions: {total_questions}")
