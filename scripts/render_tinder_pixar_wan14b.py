"""
Rendu batch Wan 2.1 14B (720p Tiled VAE + 4x-UltraSharp + FFmpeg CRF 15)
Pour les 9 keyframes Frame-0 Pixar validées du « Tinder des IA » (Metabox---IA)
Avec surveillance thermique GPU automatique (RTX 4070 Ti).
"""

import json
import os
import shutil
import subprocess
import time
import urllib.request

COMFY_URL = "http://127.0.0.1:8188"
COMFY_INPUT = r"E:\ComfyUI\input"
COMFY_OUTPUT = r"E:\ComfyUI\output"
FFMPEG_EXE = "ffmpeg"

KEYFRAMES_DIR = r"C:\Users\TrendingPC\.gemini\antigravity\scratch\Metabox---IA\public\images\tinder-keyframes"
VIDEOS_OUT_DIR = r"C:\Users\TrendingPC\.gemini\antigravity\scratch\Metabox---IA\public\videos\tinder-pixar"
os.makedirs(VIDEOS_OUT_DIR, exist_ok=True)

NEG_PROMPT = (
    "blurry, out of focus, motion blur, low resolution, ugly, deformed face, morphing face, "
    "warping background, shaking camera, camera pan, camera zoom, jittery, flickering, "
    "photorealistic, real human, 2d flat cartoon, text, letters, watermark, artifacts"
)

PLANS = [
    {
        "id": "plan01_cafe_intro",
        "image": "plan01_cafe_intro.jpg",
        "prompt": (
            "Masterpiece 3D Disney Pixar animation, locked tripod camera, completely static background, "
            "the two smiling college students sit warmly at the sunlit campus cafe table, gentle natural breathing, "
            "subtle warm smiles and tiny relaxed head nods, delicate steam gently rising from the two coffee mugs, "
            "soft warm string lights glowing peacefully, crisp sharp focus, fluid subtle motion."
        ),
        "seed": 41001,
    },
    {
        "id": "plan02_fille_curieuse",
        "image": "plan02_fille_curieuse.jpg",
        "prompt": (
            "Masterpiece 3D Disney Pixar animation, locked tripod camera, completely static background, "
            "the smiling college girl with ponytail in coral knit sweater sits at the cafe table, "
            "subtle curious blinking eyes, gentle playful smile, fingers lightly tapping her notebook, "
            "crisp sharp facial focus, no face morphing, smooth natural micro-expressions."
        ),
        "seed": 41002,
    },
    {
        "id": "plan03_garcon_curieux",
        "image": "plan03_garcon_curieux.jpg",
        "prompt": (
            "Masterpiece 3D Disney Pixar animation, locked tripod camera, completely static background, "
            "the friendly college boy in blue zip hoodie sits at the cafe table, subtle curious head tilt, "
            "gentle blinking eyes and warm encouraging smile, soft steam rising from coffee mug, "
            "crisp sharp facial focus, no face morphing, smooth natural micro-expressions."
        ),
        "seed": 41003,
    },
    {
        "id": "plan04_match_joie",
        "image": "plan04_match_joie.jpg",
        "prompt": (
            "Masterpiece 3D Disney Pixar animation, locked tripod camera, completely static cafe background, "
            "the two happy college students celebrate warmly, the girl clapping gently and the boy smiling with enthusiastic thumbs up, "
            "the glossy glowing emerald green 3D heart floating gently upward with twinkling golden sparkles, "
            "crisp sharp focus, joyful Pixar celebration, stable faces."
        ),
        "seed": 41004,
    },
    {
        "id": "plan05_miss_humour",
        "image": "plan05_miss_humour.jpg",
        "prompt": (
            "Masterpiece 3D Disney Pixar animation, locked tripod camera, completely static cafe background, "
            "the two college students share a funny playful awkward shrug with raised eyebrows and amused friendly smiles, "
            "the soft coral X badge hovering gently above the table, crisp sharp focus, charming Pixar comedy, stable faces."
        ),
        "seed": 41005,
    },
    {
        "id": "plan06_tfe_victoire",
        "image": "plan06_tfe_victoire.jpg",
        "prompt": (
            "Masterpiece 3D Disney Pixar animation, locked tripod camera, completely static cafe background, "
            "the two proud college students beam happily while holding up their bound thesis folder, "
            "the five small glowing icons orbiting gently with shimmering golden sparkles, crisp sharp focus, uplifting Pixar finale."
        ),
        "seed": 41006,
    },
    {
        "id": "plan07_react_copilot",
        "image": "plan07_react_copilot.jpg",
        "prompt": (
            "Masterpiece 3D Disney Pixar animation, locked tripod camera, completely static cafe background, "
            "the friendly glowing blue holographic robot hovers cheerfully above the chair, winking warmly as its radiant "
            "emerald-green protective shield aura pulses gently around the floating blank documents, crisp sharp focus."
        ),
        "seed": 41007,
    },
    {
        "id": "plan08_react_suisse_rgpd",
        "image": "plan08_react_suisse_rgpd.jpg",
        "prompt": (
            "Masterpiece 3D Disney Pixar animation, locked tripod camera, completely static cafe background, "
            "the calm emerald-green and white holographic robot hovers peacefully above the chair, gently holding its glowing green leaf "
            "as golden eco-friendly sparkles drift upward around the golden privacy padlock, crisp sharp focus."
        ),
        "seed": 41008,
    },
    {
        "id": "plan09_react_gemini",
        "image": "plan09_react_gemini.jpg",
        "prompt": (
            "Masterpiece 3D Disney Pixar animation, locked tripod camera, completely static cafe background, "
            "the cute glowing blue-violet holographic robot hovers smoothly up and down above the chair, "
            "beaming a shimmering rainbow hologram ray as the 3D geometric plant hologram rotates gently in the air, "
            "crisp sharp focus, smooth floating motion."
        ),
        "seed": 41009,
    },
    {
        "id": "plan10_react_notebooklm",
        "image": "plan10_react_notebooklm.jpg",
        "prompt": (
            "Masterpiece 3D Disney Pixar animation, locked tripod camera, completely static cafe background, "
            "the studious indigo holographic librarian robot wearing round glasses hovers cheerfully above the chair, "
            "opening the glowing book as holographic headphones and luminous musical soundwaves float upward, crisp sharp focus."
        ),
        "seed": 41010,
    },
    {
        "id": "plan11_react_claude",
        "image": "plan11_react_claude.jpg",
        "prompt": (
            "Masterpiece 3D Disney Pixar animation, locked tripod camera, completely static cafe background, "
            "the elegant warm amber-copper holographic robot hovers gracefully above the chair, "
            "gently waving its glowing golden quill as colorful floating 3D bar charts and geometric blocks shimmer softly, "
            "crisp sharp focus, smooth floating motion."
        ),
        "seed": 41011,
    },
    {
        "id": "plan12_react_chatgpt",
        "image": "plan12_react_chatgpt.jpg",
        "prompt": (
            "Masterpiece 3D Disney Pixar animation, locked tripod camera, completely static cafe background, "
            "the energetic turquoise holographic robot hovers happily above the chair holding its glowing microphone "
            "as cheerful concentric soundwaves pulse rhythmically outward, crisp sharp focus, smooth motion."
        ),
        "seed": 41012,
    },
    {
        "id": "plan13_react_maths_hors_ue",
        "image": "plan13_react_maths_hors_ue.jpg",
        "prompt": (
            "Masterpiece 3D Disney Pixar animation, locked tripod camera, completely static cafe background, "
            "the deep midnight-blue holographic math robot hovers nervously above the chair with a cute sheepish expression, "
            "glowing geometric shapes orbiting slowly while the small red warning shield icon pulses softly beside it, "
            "crisp sharp focus, smooth charming animation."
        ),
        "seed": 41013,
    },
    {
        "id": "plan14_react_detective_web",
        "image": "plan14_react_detective_web.jpg",
        "prompt": (
            "Masterpiece 3D Disney Pixar animation, locked tripod camera, completely static cafe background, "
            "the sharp cyan holographic detective robot in its tiny futuristic cap hovers smoothly above the chair, "
            "raising its glowing golden magnifying glass as green verified checkmark badges shimmer gently, crisp sharp focus."
        ),
        "seed": 41014,
    },
]

def get_gpu_temp():
    try:
        out = subprocess.check_output(
            ["nvidia-smi", "--query-gpu=temperature.gpu", "--format=csv,noheader"],
            text=True,
        ).strip()
        return int(out.splitlines()[0])
    except Exception:
        return 50

def wait_for_comfy(timeout=120):
    t0 = time.time()
    while time.time() - t0 < timeout:
        try:
            with urllib.request.urlopen(f"{COMFY_URL}/system_stats", timeout=3) as r:
                if r.status == 200:
                    return True
        except Exception:
            pass
        time.sleep(2)
    return False

def cool_down_gpu(max_temp=72, target_temp=64):
    temp = get_gpu_temp()
    if temp >= max_temp:
        print(f"  [THERMAL] GPU at {temp}C >= {max_temp}C — cooling down to {target_temp}C...", flush=True)
        while temp > target_temp:
            time.sleep(10)
            temp = get_gpu_temp()
            print(f"    [THERMAL] GPU now {temp}C", flush=True)
    else:
        print(f"  [THERMAL] GPU OK ({temp}C)", flush=True)

def build_workflow(image_name, prompt, prefix, seed):
    return {
        "1": {"inputs": {"image": image_name, "upload": "image"}, "class_type": "LoadImage"},
        "2": {"inputs": {"unet_name": "wan2.1_i2v_480p_14B_fp8_e4m3fn.safetensors", "weight_dtype": "fp8_e4m3fn"}, "class_type": "UNETLoader"},
        "3": {"inputs": {"clip_name": "umt5_xxl_fp8_e4m3fn_scaled.safetensors", "type": "wan"}, "class_type": "CLIPLoader"},
        "4": {"inputs": {"vae_name": "wan_2.1_vae.safetensors"}, "class_type": "VAELoader"},
        "5": {"inputs": {"clip_name": "clip_vision_h.safetensors"}, "class_type": "CLIPVisionLoader"},
        "6": {"inputs": {"clip_vision": ["5", 0], "image": ["1", 0], "crop": "center"}, "class_type": "CLIPVisionEncode"},
        "7": {"inputs": {"text": prompt, "clip": ["3", 0]}, "class_type": "CLIPTextEncode"},
        "8": {"inputs": {"text": NEG_PROMPT, "clip": ["3", 0]}, "class_type": "CLIPTextEncode"},
        "9": {
            "inputs": {
                "positive": ["7", 0],
                "negative": ["8", 0],
                "vae": ["4", 0],
                "start_image": ["1", 0],
                "clip_vision_output": ["6", 0],
                "width": 832,
                "height": 480,
                "length": 33,
                "batch_size": 1,
            },
            "class_type": "WanImageToVideo",
        },
        "10": {
            "inputs": {
                "model": ["2", 0],
                "positive": ["9", 0],
                "negative": ["9", 1],
                "latent_image": ["9", 2],
                "seed": seed,
                "steps": 20,
                "cfg": 5.5,
                "sampler_name": "uni_pc",
                "scheduler": "simple",
                "denoise": 1.0,
            },
            "class_type": "KSampler",
        },
        "11": {
            "inputs": {"samples": ["10", 0], "vae": ["4", 0], "tile_size": 512, "overlap": 64, "temporal_size": 64, "temporal_overlap": 8},
            "class_type": "VAEDecodeTiled",
        },
        "12": {"inputs": {"model_name": "4x-UltraSharp.pth"}, "class_type": "UpscaleModelLoader"},
        "13": {"inputs": {"upscale_model": ["12", 0], "image": ["11", 0]}, "class_type": "ImageUpscaleWithModel"},
        "14": {"inputs": {"image": ["13", 0], "upscale_method": "lanczos", "width": 1280, "height": 720, "crop": "disabled"}, "class_type": "ImageScale"},
        "15": {
            "inputs": {
                "images": ["14", 0],
                "frame_rate": 16.0,
                "loop_count": 0,
                "filename_prefix": prefix,
                "format": "video/h264-mp4",
                "pix_fmt": "yuv420p",
                "crf": 16,
                "save_metadata": False,
                "pingpong": False,
                "save_output": True,
            },
            "class_type": "VHS_VideoCombine",
        },
    }

def queue_and_wait(wf):
    req = urllib.request.Request(
        f"{COMFY_URL}/prompt",
        data=json.dumps({"prompt": wf}).encode("utf-8"),
        headers={"Content-Type": "application/json"},
    )
    with urllib.request.urlopen(req) as resp:
        prompt_id = json.loads(resp.read().decode("utf-8"))["prompt_id"]
    while True:
        time.sleep(5)
        with urllib.request.urlopen(f"{COMFY_URL}/history/{prompt_id}") as r:
            hist = json.loads(r.read().decode("utf-8"))
        if prompt_id in hist:
            return hist[prompt_id]

def main():
    print("Waiting for ComfyUI on 127.0.0.1:8188...", flush=True)
    if not wait_for_comfy(120):
        print("ERROR: ComfyUI did not respond in 120s.", flush=True)
        return

    print("ComfyUI is UP! Starting batch Wan 14B render of 9 Pixar Tinder plans...", flush=True)
    for idx, p in enumerate(PLANS, 1):
        out_mp4 = os.path.join(VIDEOS_OUT_DIR, f"{p['id']}.mp4")
        if os.path.exists(out_mp4) and os.path.getsize(out_mp4) > 50000:
            print(f"[{idx}/9] Skipping {p['id']} (already exists)", flush=True)
            continue

        cool_down_gpu()
        src_img = os.path.join(KEYFRAMES_DIR, p["image"])
        dst_img = os.path.join(COMFY_INPUT, p["image"])
        shutil.copy2(src_img, dst_img)

        prefix = f"TinderPixar_{p['id']}"
        print(f"[{idx}/9] Rendering {p['id']} with Wan 14B (720p Tiled VAE + 4x-UltraSharp)...", flush=True)
        t0 = time.time()
        wf = build_workflow(p["image"], p["prompt"], prefix, p["seed"])
        hist = queue_and_wait(wf)
        dt = time.time() - t0

        # Find generated mp4 in outputs
        gifs = hist.get("outputs", {}).get("15", {}).get("gifs", [])
        if gifs:
            fname = gifs[0]["filename"]
            raw_mp4 = os.path.join(COMFY_OUTPUT, fname)
            subprocess.run(
                [
                    FFMPEG_EXE, "-y", "-i", raw_mp4,
                    "-c:v", "libx264", "-crf", "15", "-pix_fmt", "yuv420p", "-movflags", "+faststart", "-an",
                    out_mp4,
                ],
                check=True,
                stdout=subprocess.DEVNULL,
                stderr=subprocess.DEVNULL,
            )
            print(f"  [OK] {p['id']}.mp4 ready in {dt:.1f}s ({os.path.getsize(out_mp4)//1024} KB) | GPU {get_gpu_temp()}C", flush=True)
        else:
            print(f"  [WARN] No video output found for {p['id']}!", flush=True)

        # Gentle 15s thermal rest between plans
        time.sleep(15)

    print("ALL 9 PIXAR TINDER PLANS RENDERED!", flush=True)

if __name__ == "__main__":
    main()
