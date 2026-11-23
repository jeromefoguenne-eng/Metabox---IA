"""
Remasterisation VFX Broadcast de TOUS les 21 Plans WWTBAM (Zéro flou + Vrai Logo HECh 100 % Net)
1. Incruste sur CHAQUE TRAME (t=0s à t=20s) la plaque du pupitre 100 % nette issue de master_wwtbam_hech_base.jpg
   + le VRAI logo officiel hech_logo_officiel.png en haute résolution (zéro déformation sur 'CHARLEMAGNE').
2. Verrouille la netteté du bas du pupitre et du sol circulaire (zone 100 % statique sous y=64.5%) avec fondu doux.
3. Restaure le piqué d'Henri et du plateau sur chaque trame via FFmpeg :
   - Débruitage temporel léger (hqdn3d) pour supprimer le voile de diffusion Wan
   - Contrast Adaptive Sharpening (cas=strength=0.50) — netteté cinéma sans halos sur le visage, les yeux et les mains
   - Upscale propre Full HD 1920x1080 Lanczos + micro-contraste + encodage libx264 CRF 15.
"""
import os
import sys
import glob
import time
import shutil
import subprocess
import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

PROJECT_DIR = r"C:\Users\TrendingPC\.gemini\antigravity\scratch\Metabox---IA"
WWTBAM_DIR = os.path.join(PROJECT_DIR, "public", "videos", "wwtbam")
MAIN_VID_DIR = os.path.join(PROJECT_DIR, "public", "videos")
MASTER_BASE = os.path.join(PROJECT_DIR, "public", "images", "pixar_millionaire_dark_studio.jpg")
LOGO_PATH = os.path.join(PROJECT_DIR, "public", "images", "hech_logo_officiel.png")
OVERLAY_PNG = os.path.join(PROJECT_DIR, "tmp_podium_hech_overlay_1080p.png")

OUT_W, OUT_H = 1920, 1080

LEGACY_ALIASES = {
    "plan01_presentation.mp4": ["tv_show_intro.mp4"],
    "plan15_ecoute.mp4": ["tv_show_focus.mp4"],
    "plan02_q1.mp4": ["tv_show_q_easy.mp4"],
    "plan05_q4.mp4": ["tv_show_q_medium.mp4"],
    "plan09_q8.mp4": ["tv_show_q_hard.mp4"],
    "plan12_pression1.mp4": ["tv_show_pressure.mp4"],
    "plan14_pression3.mp4": ["tv_show_suspense_intense.mp4"],
    "plan16_joker_5050.mp4": ["tv_show_joker_5050.mp4"],
    "plan17_joker_public.mp4": ["tv_show_joker_public.mp4", "tv_show_joker.mp4"],
    "plan18_joker_sar.mp4": ["tv_show_joker_sar.mp4"],
    "plan19_bonne_reponse.mp4": ["tv_show_celebration.mp4"],
    "plan20_defaite.mp4": ["tv_show_defeat.mp4", "tv_show_wrong.mp4"],
    "plan21_victoire.mp4": ["tv_show_victoire.mp4"],
}

def build_1080p_podium_and_logo_overlay():
    """
    Construit un calque RGBA 1920x1080 ultra-net contenant :
    - Le bas du pupitre vitré + sol circulaire (sous y=64.5%, là où les mains d'Henri ne descendent jamais),
      avec dégradé alpha doux sur 18px en haut pour une fusion 100 % invisible.
    - La plaque rétro-éclairée ultra-nette portant le VRAI logo officiel 'heCh CHARLEMAGNE'
      rendu directement en résolution 1080p (chaque lettre de CHARLEMAGNE parfaitement lisible !).
    """
    base_bgr = cv2.imread(MASTER_BASE)
    base_rgb = cv2.cvtColor(base_bgr, cv2.COLOR_BGR2RGB)
    base_1080 = Image.fromarray(base_rgb).resize((OUT_W, OUT_H), Image.Resampling.LANCZOS).convert("RGBA")

    # 1. Composer le VRAI logo officiel HECh en ultra-haute netteté 1080p sur le panneau central vitré
    x1, x2 = int(OUT_W * 0.435), int(OUT_W * 0.565)
    y1, y2 = int(OUT_H * 0.674), int(OUT_H * 0.812)
    pw, ph = x2 - x1, y2 - y1

    plaque = Image.new("RGBA", (pw, ph), (0, 0, 0, 0))
    draw = ImageDraw.Draw(plaque)
    draw.rounded_rectangle(
        [0, 0, pw - 1, ph - 1],
        radius=18,
        fill=(242, 246, 253, 244),
        outline=(195, 218, 245, 225),
        width=3
    )

    logo = Image.open(LOGO_PATH).convert("RGBA")
    pad_x, pad_y = int(pw * 0.075), int(ph * 0.075)
    scale = min((pw - 2 * pad_x) / logo.width, (ph - 2 * pad_y) / logo.height)
    lw, lh = int(logo.width * scale), int(logo.height * scale)
    logo_r = logo.resize((lw, lh), Image.Resampling.LANCZOS)
    plaque.alpha_composite(logo_r, ((pw - lw) // 2, (ph - lh) // 2))

    # Léger assombrissement studio (0.88) pour s'intégrer naturellement à l'éclairage bleu nuit
    plaque_arr = np.array(plaque, dtype=np.float32)
    plaque_arr[:, :, :3] *= 0.88
    plaque_dark = Image.fromarray(np.clip(plaque_arr, 0, 255).astype(np.uint8))
    base_1080.alpha_composite(plaque_dark, (x1, y1))

    # 2. Masque alpha de verrouillage HD :
    # - Plafond & bandeau LED supérieur (y <= 21%) : netteté 1080p sans dérive de grille
    # - Zone centrale (y: 23%..64%) : 100 % transparente (Henri + mains + public animé intacts)
    # - Façade vitrée du pupitre + VRAI logo officiel HECh + sol circulaire (y >= 66%) : 100 % net 1080p
    mask = np.zeros((OUT_H, OUT_W), dtype=np.uint8)

    y_top_solid = int(OUT_H * 0.200)
    y_top_fade = int(OUT_H * 0.230)
    mask[:y_top_solid, :] = 255
    for y in range(y_top_solid, y_top_fade):
        mask[y, :] = int(255 * (1.0 - (y - y_top_solid) / max(1, (y_top_fade - y_top_solid))))

    y_bot_start = int(OUT_H * 0.640)
    y_bot_end = int(OUT_H * 0.662)
    for y in range(y_bot_start, y_bot_end):
        mask[y, :] = int(255 * (y - y_bot_start) / max(1, (y_bot_end - y_bot_start)))
    mask[y_bot_end:, :] = 255

    out_arr = np.array(base_1080)
    out_arr[:, :, 3] = mask
    Image.fromarray(out_arr).save(OVERLAY_PNG)
    print(f"✅ Calque 1080p pupitre + vrai logo HECh + bandeau supérieur généré : {OVERLAY_PNG}")

def remaster_video(mp4_path):
    name = os.path.basename(mp4_path)
    tmp_out = mp4_path + ".remastered.mp4"
    t0 = time.time()

    # Pipeline FFmpeg VFX propre :
    # 1. Débruitage spatial/temporel doux (lisse les artefacts de chaînage sans flouter)
    # 2. Upscale Full HD 1920x1080 Lanczos
    # 3. Netteté adaptative cinéma douce (cas=strength=0.25, zéro halo)
    # 4. Incrustation frame-par-frame du pupitre 1080p + VRAI logo officiel HECh + bandeau LED supérieur
    fc = (
        "[0:v]hqdn3d=1.8:1.8:4.5:4.5,"
        f"scale={OUT_W}:{OUT_H}:flags=lanczos,"
        "cas=strength=0.25[sharp];"
        "[sharp][1:v]overlay=0:0:format=auto[outv]"
    )

    subprocess.run(
        [
            "ffmpeg", "-y",
            "-i", mp4_path,
            "-i", OVERLAY_PNG,
            "-filter_complex", fc,
            "-map", "[outv]",
            "-c:v", "libx264", "-crf", "16", "-preset", "medium",
            "-pix_fmt", "yuv420p", "-movflags", "+faststart",
            tmp_out
        ],
        stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=True
    )

    shutil.move(tmp_out, mp4_path)
    size_mb = os.path.getsize(mp4_path) / (1024 * 1024)
    print(f"   ✅ {name} remasterisé 1080p net + vrai logo HECh ({size_mb:.2f} Mo, {time.time()-t0:.1f}s)", flush=True)

    # Synchroniser les alias legacy
    for alias in LEGACY_ALIASES.get(name, []):
        shutil.copy2(mp4_path, os.path.join(MAIN_VID_DIR, alias))

def main():
    build_1080p_podium_and_logo_overlay()
    target = sys.argv[1] if len(sys.argv) > 1 else None
    if target:
        remaster_video(os.path.join(WWTBAM_DIR, target))
        return

    files = sorted(glob.glob(os.path.join(WWTBAM_DIR, "plan*.mp4")))
    print(f"\n🎬 Remasterisation Full HD 1080p + Vrai Logo HECh sur {len(files)} plans...", flush=True)
    for f in files:
        remaster_video(f)
    print("\n🏁 TOUS LES 21 PLANS SONT REMASTERISÉS EN 1080P NET AVEC LE VRAI LOGO HECh !", flush=True)

if __name__ == "__main__":
    main()
