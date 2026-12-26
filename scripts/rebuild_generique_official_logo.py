"""
Régénère public/videos/generique_metabox.mp4 avec le logo officiel exact
"Logo Haute École Charlemagne couleur.png" dans la première partie (0s -> 6.8s) :
- Sol 3D en perspective + particules lumineuses flottantes
- Tracé néon violet lumineux du contour "heCh"
- Apparition dynamique des carrés colorés et petits carrés gris
- Apparition nette de "HAUTE ÉCOLE CHARLEMAGNE" + balayage spéculaire brillant
- Transition en particules lumineuses vers la séquence METABOX originale (6.8s -> 14.3s)
- Conservation de la piste audio originale exacte.
"""

import os
import shutil
import subprocess
import numpy as np
import cv2
from PIL import Image

LOGO_SRC = r"C:\Google Drive\Prépas light\HECh\Logo Haute École Charlemagne couleur.png"
PUBLIC_LOGO = r"C:\Users\TrendingPC\.gemini\antigravity\scratch\Metabox---IA\public\images\hech_logo_officiel.png"
ORIG_VIDEO = r"C:\Users\TrendingPC\.gemini\antigravity\scratch\Metabox---IA\public\videos\generique_metabox.mp4"
BACKUP_VIDEO = r"C:\Users\TrendingPC\.gemini\antigravity\brain\65bbf4ad-fe19-4bd2-8780-ee6d91efae74\scratch\generique_metabox_orig_backup.mp4"
TEMP_VIDEO = r"C:\Users\TrendingPC\.gemini\antigravity\brain\65bbf4ad-fe19-4bd2-8780-ee6d91efae74\scratch\generique_new_noaudio.mp4"
OUT_VIDEO = ORIG_VIDEO

W, H, FPS = 1280, 720, 30

def ease_out_cubic(x):
    x = np.clip(x, 0.0, 1.0)
    return 1.0 - (1.0 - x) ** 3

def ease_out_back(x):
    x = np.clip(x, 0.0, 1.0)
    c1 = 1.70158
    c3 = c1 + 1.0
    return 1.0 + c3 * ((x - 1.0) ** 3) + c1 * ((x - 1.0) ** 2)

def make_grid_background():
    bg = np.zeros((H, W, 3), dtype=np.float32)
    yy, xx = np.mgrid[0:H, 0:W]
    # Radial studio charcoal vignette
    cx, cy = W * 0.5, H * 0.42
    dist = np.sqrt(((xx - cx) / (W * 0.65)) ** 2 + ((yy - cy) / (H * 0.65)) ** 2)
    val = np.clip(38.0 - 26.0 * dist, 10.0, 42.0)
    bg[:, :, 0] = val + 3.0
    bg[:, :, 1] = val
    bg[:, :, 2] = val + 5.0

    # Perspective floor grid in bottom 30%
    horizon_y = int(H * 0.68)
    grid_layer = np.zeros((H, W, 3), dtype=np.float32)
    for k in range(1, 14):
        t = (k / 14.0) ** 1.75
        y = int(horizon_y + t * (H - horizon_y))
        alpha = 0.08 + 0.20 * t
        cv2.line(grid_layer, (0, y), (W, y), (95 * alpha, 80 * alpha, 110 * alpha), 1, cv2.LINE_AA)
    for i in range(-10, 11):
        x_top = int(cx + i * 70)
        x_bot = int(cx + i * 260)
        cv2.line(grid_layer, (x_top, horizon_y), (x_bot, H), (35, 28, 42), 1, cv2.LINE_AA)

    # Fade grid smoothly near horizon
    fade = np.zeros((H, 1, 1), dtype=np.float32)
    for y in range(horizon_y, H):
        fade[y, 0, 0] = min(1.0, (y - horizon_y) / 70.0)
    bg = bg + grid_layer * fade
    return np.clip(bg, 0, 255).astype(np.float32)

def prepare_logo_layers():
    # Update official logo asset first
    shutil.copy2(LOGO_SRC, PUBLIC_LOGO)

    pil = Image.open(LOGO_SRC).convert("RGBA")
    # Crop transparent border tightly, then scale cleanly to fit 470px tall centered
    bbox = pil.getbbox()
    if bbox:
        pil = pil.crop(bbox)
    target_h = 430
    scale = target_h / pil.height
    target_w = int(pil.width * scale)
    pil_resized = pil.resize((target_w, target_h), Image.Resampling.LANCZOS)

    rgba = np.array(pil_resized).astype(np.float32)
    # Create canvas-sized RGBA
    canvas = np.zeros((H, W, 4), dtype=np.float32)
    x0 = (W - target_w) // 2
    y0 = (H - target_h) // 2 - 20
    canvas[y0:y0 + target_h, x0:x0 + target_w] = rgba

    # Zone masks inside resized logo:
    # heCh letters: top 0%..41%
    # Colored & grey squares: 41%..74%
    # HAUTE ECOLE CHARLEMAGNE text: 74%..100%
    h_hech = y0 + int(target_h * 0.42)
    h_sq = y0 + int(target_h * 0.745)

    # Brighten dark plum & dark grey subtly for dark stage legibility while keeping exact hue & shapes
    rgb_bgr = canvas[:, :, [2, 1, 0]].copy()
    alpha = canvas[:, :, 3:4] / 255.0

    # For text zone (bottom), brighten dark grey (#6d6e71) to crisp silver-white (#dce2ee)
    text_mask = np.zeros((H, W, 1), dtype=np.float32)
    text_mask[h_sq:, :, 0] = 1.0
    rgb_bgr = rgb_bgr * (1.0 - text_mask) + np.clip(rgb_bgr * 2.05, 0, 235) * text_mask

    # For heCh zone (top), lift plum luminance slightly + create violet neon edge glow
    hech_mask = np.zeros((H, W, 1), dtype=np.float32)
    hech_mask[:h_hech, :, 0] = 1.0
    rgb_bgr = rgb_bgr * (1.0 - hech_mask) + np.clip(rgb_bgr * 1.45 + 18, 0, 255) * hech_mask

    # Subtle outer violet/white aura for heCh so it pops crisply on dark studio floor
    hech_alpha = (alpha * hech_mask)[:, :, 0]
    edges = cv2.Canny((hech_alpha * 255).astype(np.uint8), 60, 180).astype(np.float32) / 255.0
    edge_glow = cv2.GaussianBlur(edges, (15, 15), 4.0)
    hech_halo = cv2.GaussianBlur(hech_alpha, (21, 21), 8.0)

    sq_mask = np.zeros((H, W, 1), dtype=np.float32)
    sq_mask[h_hech:h_sq, :, 0] = 1.0

    return {
        "bgr": rgb_bgr,
        "alpha": alpha,
        "hech_mask": hech_mask,
        "sq_mask": sq_mask,
        "text_mask": text_mask,
        "edges": edges,
        "edge_glow": edge_glow,
        "hech_halo": hech_halo,
        "x0": x0,
        "x1": x0 + target_w,
        "y0": y0,
        "h_hech": h_hech,
        "h_sq": h_sq,
    }

def main():
    os.makedirs(os.path.dirname(BACKUP_VIDEO), exist_ok=True)
    if not os.path.exists(BACKUP_VIDEO):
        shutil.copy2(ORIG_VIDEO, BACKUP_VIDEO)

    bg_base = make_grid_background()
    layers = prepare_logo_layers()

    # Deterministic ambient dust motes
    rng = np.random.default_rng(2026)
    n_dust = 75
    dust_x = rng.uniform(0, W, n_dust)
    dust_y = rng.uniform(0, H * 0.85, n_dust)
    dust_vx = rng.uniform(-12, 12, n_dust)
    dust_vy = rng.uniform(-22, -5, n_dust)
    dust_r = rng.uniform(1.0, 2.8, n_dust)
    dust_a = rng.uniform(0.15, 0.55, n_dust)

    # Sample logo pixels for particle dissolve (frames 150..208)
    alpha_flat = layers["alpha"][:, :, 0]
    ys, xs = np.where(alpha_flat > 0.45)
    pick_idx = rng.choice(len(xs), size=min(2800, len(xs)), replace=False)
    px = xs[pick_idx].astype(np.float32)
    py = ys[pick_idx].astype(np.float32)
    pcol = layers["bgr"][ys[pick_idx], xs[pick_idx]]
    # Mix some bright violet neon glow into heCh dissolve particles
    is_hech_p = ys[pick_idx] < layers["h_hech"]
    pcol[is_hech_p] = pcol[is_hech_p] * 0.4 + np.array([255, 165, 225], dtype=np.float32) * 0.6
    pvx = rng.uniform(-75, 75, len(px))
    pvy = rng.uniform(-180, -35, len(px))
    pdelay = ((px - layers["x0"]) / max(1, layers["x1"] - layers["x0"])) * 0.45 + rng.uniform(0, 0.25, len(px))

    cap_orig = cv2.VideoCapture(BACKUP_VIDEO)
    total_orig = int(cap_orig.get(cv2.CAP_PROP_FRAME_COUNT))

    fourcc = cv2.VideoWriter_fourcc(*"mp4v")
    writer = cv2.VideoWriter(TEMP_VIDEO, fourcc, FPS, (W, H))

    # Transition blend zone: frames 196..218 blend cleanly into original METABOX frames
    TRANS_START = 196
    TRANS_END = 216

    for f_idx in range(total_orig):
        ret, orig_frame = cap_orig.read()
        if not ret:
            break

        if f_idx >= TRANS_END:
            writer.write(orig_frame)
            continue

        t = f_idx / float(FPS)
        frame = bg_base.copy()

        # Subtle center violet/blue stage backlight
        backlight = np.clip(1.0 - np.hypot((np.arange(W)[None, :] - W * 0.5) / 480.0, (np.arange(H)[:, None] - H * 0.44) / 280.0), 0, 1)
        frame[:, :, 0] += backlight * 38.0
        frame[:, :, 1] += backlight * 16.0
        frame[:, :, 2] += backlight * 42.0

        # Ambient floating dust motes
        for i in range(n_dust):
            dx = int((dust_x[i] + dust_vx[i] * t) % W)
            dy = int((dust_y[i] + dust_vy[i] * t) % (H * 0.85))
            c = 220 * dust_a[i]
            cv2.circle(frame, (dx, dy), int(round(dust_r[i])), (c + 20, c, c + 30), -1, cv2.LINE_AA)

        # 1) Neon contour trace on heCh (0.0s -> 1.5s)
        sweep_p = np.clip(t / 1.35, 0.0, 1.2)
        sweep_x = layers["x0"] + (layers["x1"] - layers["x0"]) * sweep_p
        xx_row = np.arange(W, dtype=np.float32)[None, :]
        # Bright trace front + fading trail
        trace_front = np.exp(-((xx_row - sweep_x) ** 2) / (2.0 * 48.0 ** 2))
        trace_revealed = np.clip((sweep_x - xx_row + 20.0) / 80.0, 0.0, 1.0)
        neon_fade_out = 1.0 - np.clip((t - 1.45) / 0.8, 0.0, 1.0)
        if neon_fade_out > 0.01:
            neon_intensity = layers["edge_glow"] * (0.45 * trace_revealed + 1.9 * trace_front) * neon_fade_out
            neon_intensity = np.clip(neon_intensity, 0.0, 1.6)[:, :, None]
            frame += neon_intensity * np.array([255.0, 145.0, 235.0], dtype=np.float32)

        # 2) Progressive visibility of the 3 zones
        hech_vis = ease_out_cubic((t - 0.55) / 0.9)
        sq_vis = ease_out_cubic((t - 1.05) / 0.55)
        text_vis = ease_out_cubic((t - 1.75) / 0.65)

        # Particle dissolve wipe progress (5.0s -> 6.65s)
        dissolve_p = np.clip((t - 4.95) / 1.65, 0.0, 1.0)
        wipe_x = layers["x0"] + (layers["x1"] - layers["x0"]) * np.clip(dissolve_p * 1.15, 0.0, 1.05)
        solid_wipe_mask = 1.0 - np.clip((wipe_x - xx_row) / 60.0, 0.0, 1.0)
        solid_wipe_mask = solid_wipe_mask[:, :, None]

        # Ambient rim halo behind heCh
        if hech_vis > 0.01:
            halo = (layers["hech_halo"][:, :, None] * solid_wipe_mask) * (0.28 * hech_vis)
            frame += halo * np.array([210.0, 110.0, 195.0], dtype=np.float32)

        # Combine logo zones
        combined_alpha = (
            layers["hech_mask"] * hech_vis
            + layers["sq_mask"] * sq_vis
            + layers["text_mask"] * text_vis
        ) * layers["alpha"] * solid_wipe_mask

        # Specular glossy light sweep across logo (2.5s -> 4.6s)
        logo_bgr = layers["bgr"].copy()
        if 2.4 <= t <= 4.8:
            glint_p = (t - 2.4) / 2.2
            glint_x = layers["x0"] - 120 + (layers["x1"] - layers["x0"] + 260) * glint_p
            yy_col = np.arange(H, dtype=np.float32)[:, None]
            band = np.exp(-(((xx_row - yy_col * 0.45) - (glint_x - H * 0.22)) ** 2) / (2.0 * 42.0 ** 2))
            logo_bgr = np.clip(logo_bgr + band[:, :, None] * 115.0, 0, 255)

        frame = frame * (1.0 - combined_alpha) + logo_bgr * combined_alpha

        # Glowing dissolving particles during 4.95s -> 6.8s
        if dissolve_p > 0.0:
            active_t = np.clip((dissolve_p - pdelay) * 1.9, 0.0, 1.0)
            moving = active_t > 0.02
            if np.any(moving):
                mx = px[moving] + pvx[moving] * active_t[moving]
                my = py[moving] + pvy[moving] * active_t[moving]
                ma = (1.0 - active_t[moving]) ** 0.7
                mc = pcol[moving]
                for x_i, y_i, a_i, c_i in zip(mx, my, ma, mc):
                    xi, yi = int(x_i), int(y_i)
                    if 0 <= xi < W and 0 <= yi < H and a_i > 0.05:
                        cv2.circle(frame, (xi, yi), 2, (float(c_i[0] * a_i + frame[yi, xi, 0] * (1 - a_i)),
                                                        float(c_i[1] * a_i + frame[yi, xi, 1] * (1 - a_i)),
                                                        float(c_i[2] * a_i + frame[yi, xi, 2] * (1 - a_i))), -1)

        # Smooth crossfade into the METABOX original segment (frames 196..216)
        if f_idx >= TRANS_START:
            blend = ease_out_cubic((f_idx - TRANS_START) / float(TRANS_END - TRANS_START))
            frame = frame * (1.0 - blend) + orig_frame.astype(np.float32) * blend

        writer.write(np.clip(frame, 0, 255).astype(np.uint8))

    cap_orig.release()
    writer.release()

    # Mux with exact original AAC audio + faststart H.264
    subprocess.run(
        [
            "ffmpeg", "-y",
            "-i", TEMP_VIDEO,
            "-i", BACKUP_VIDEO,
            "-map", "0:v:0",
            "-map", "1:a:0",
            "-c:v", "libx264", "-crf", "15", "-pix_fmt", "yuv420p", "-movflags", "+faststart",
            "-c:a", "copy",
            "-shortest",
            OUT_VIDEO,
        ],
        check=True,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )
    print(f"OK! Updated {OUT_VIDEO} ({os.path.getsize(OUT_VIDEO)//1024} KB) and {PUBLIC_LOGO}")

if __name__ == "__main__":
    main()
