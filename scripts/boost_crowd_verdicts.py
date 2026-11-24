"""
Remasterise et amplifie fortement les réactions du public au moment des verdicts (-8.5 LUFS) :
- applause_cheers.mp3 : Salve d'applaudissements dense + acclamations claires 'Bravo ! Ouais ! Bien joué !'
- crowd_ovation_big.mp3 : Grande ovation debout 7s (paliers garantis & victoire 60 ECTS)
- groan_disappointment.mp3 : Grand 'Ohhhhhh non ! Ohhhhh... Dommage !' collectif de 10 voix en arène
"""
import os
import asyncio
import subprocess
import tempfile
import wave
import numpy as np
import truststore

truststore.inject_into_ssl()
import edge_tts

PROJECT_DIR = r"C:\Users\TrendingPC\.gemini\antigravity\scratch\Metabox---IA"
SFX_DIR = os.path.join(PROJECT_DIR, "public", "audio", "sfx")
os.makedirs(SFX_DIR, exist_ok=True)

def synth_dense_applause(duration=4.8, density=720, sr=44100):
    n = int(sr * duration)
    left = np.zeros(n, dtype=np.float32)
    right = np.zeros(n, dtype=np.float32)
    rng = np.random.default_rng(101)

    total_claps = int(duration * density)
    for _ in range(total_claps):
        # Attaque très rapide (le public explose tout de suite au verdict!)
        t_pos = rng.beta(1.2, 2.2) * (duration - 0.12)
        idx = int(t_pos * sr)
        clap_len = int(sr * rng.uniform(0.016, 0.038))
        if idx + clap_len >= n:
            continue
        env = np.exp(-np.linspace(0, rng.uniform(6.0, 10.5), clap_len))
        raw = rng.normal(0, 1.0, clap_len)
        clap = np.convolve(raw, [0.3, 0.55, -0.55, -0.3], mode="same") * env
        amp = rng.uniform(0.45, 1.0)
        pan = rng.uniform(0.05, 0.95)
        left[idx:idx + clap_len] += clap * amp * (1.0 - pan)
        right[idx:idx + clap_len] += clap * amp * pan

    t = np.linspace(0, duration, n)
    global_env = np.minimum(t / 0.12, 1.0) * np.minimum((duration - t) / 0.85, 1.0)
    stereo = np.stack([left * global_env, right * global_env], axis=1)
    peak = np.max(np.abs(stereo))
    if peak > 0:
        stereo = stereo / peak * 0.92
    return stereo

def save_stereo_wav(path, stereo, sr=44100):
    data = (np.clip(stereo, -1.0, 1.0) * 32767).astype(np.int16)
    with wave.open(path, "w") as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(sr)
        w.writeframes(data.tobytes())

async def main():
    voices = [
        "fr-FR-VivienneMultilingualNeural",
        "fr-FR-DeniseNeural",
        "fr-FR-HenriNeural",
        "fr-FR-EloiseNeural",
        "fr-FR-RemyMultilingualNeural",
        "fr-BE-CharlineNeural",
        "fr-BE-GerardNeural",
    ]
    print("👏 Remastering PUISSANT des réactions du public (-8.5 LUFS)...", flush=True)
    with tempfile.TemporaryDirectory() as tmp:
        # 1. APPLAUDISSEMENTS VERDICT BONNE RÉPONSE
        c1 = os.path.join(tmp, "claps1.wav")
        save_stereo_wav(c1, synth_dense_applause(duration=4.8, density=780))
        cheers = [
            (voices[0], "Bravo !", "+8%", "+4Hz", 40),
            (voices[1], "Oui ! Bravo !", "+10%", "+3Hz", 180),
            (voices[2], "Ouais ! Bien joué !", "+6%", "+2Hz", 290),
            (voices[5], "Super ! Bravo !", "+12%", "+5Hz", 450),
            (voices[6], "Magnifique !", "+6%", "+1Hz", 620),
            (voices[3], "Bravo !", "+9%", "+4Hz", 820),
        ]
        c_files = []
        for i, (v, txt, r, p, d) in enumerate(cheers):
            fp = os.path.join(tmp, f"ch_{i}.mp3")
            await edge_tts.Communicate(txt, v, rate=r, pitch=p).save(fp)
            c_files.append((fp, d))

        inputs = ["-i", c1]
        filters = ["[0:a]bandpass=f=1800:width_type=o:width=2.2,aecho=0.8:0.88:40|70:0.42|0.3,volume=1.6[claps]"]
        labels = ["[claps]"]
        for i, (fp, d) in enumerate(c_files, start=1):
            inputs.extend(["-i", fp])
            filters.append(f"[{i}:a]adelay={d}|{d},aecho=0.8:0.86:50:0.38,volume=0.85[v{i}]")
            labels.append(f"[v{i}]")
        fc = ";".join(filters) + f";{''.join(labels)}amix=inputs={len(labels)}:duration=first:normalize=0,loudnorm=I=-8.5:TP=-0.5[out]"
        subprocess.run(["ffmpeg", "-y", *inputs, "-filter_complex", fc, "-map", "[out]", "-b:a", "192k", os.path.join(SFX_DIR, "applause_cheers.mp3")], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=True)
        print("   ✅ applause_cheers.mp3 (-8.5 LUFS, fort et immédiat)")

        # 2. GRANDE OVATION DEBOUT (PALIERS GARANTIS & VICTOIRE 60 ECTS)
        c2 = os.path.join(tmp, "claps2.wav")
        save_stereo_wav(c2, synth_dense_applause(duration=7.0, density=1000))
        ovations = [
            (voices[0], "Bravo ! Incroyable !", "+10%", "+5Hz", 40),
            (voices[1], "Ouais ! Génial !", "+12%", "+4Hz", 220),
            (voices[2], "Bravo ! Magnifique !", "+8%", "+2Hz", 480),
            (voices[3], "Bravo ! Extraordinaire !", "+10%", "+5Hz", 750),
            (voices[5], "Chapeau ! Bravo !", "+8%", "+4Hz", 1100),
            (voices[6], "Quelle victoire ! Bravo !", "+6%", "+2Hz", 1500),
        ]
        o_files = []
        for i, (v, txt, r, p, d) in enumerate(ovations):
            fp = os.path.join(tmp, f"ov_{i}.mp3")
            await edge_tts.Communicate(txt, v, rate=r, pitch=p).save(fp)
            o_files.append((fp, d))

        inputs = ["-i", c2]
        filters = ["[0:a]bandpass=f=1800:width_type=o:width=2.2,aecho=0.8:0.9:45|80:0.45|0.35,volume=1.7[claps]"]
        labels = ["[claps]"]
        for i, (fp, d) in enumerate(o_files, start=1):
            inputs.extend(["-i", fp])
            filters.append(f"[{i}:a]adelay={d}|{d},aecho=0.8:0.88:55:0.42,volume=0.9[v{i}]")
            labels.append(f"[v{i}]")
        fc = ";".join(filters) + f";{''.join(labels)}amix=inputs={len(labels)}:duration=first:normalize=0,loudnorm=I=-8.0:TP=-0.5[out]"
        subprocess.run(["ffmpeg", "-y", *inputs, "-filter_complex", fc, "-map", "[out]", "-b:a", "192k", os.path.join(SFX_DIR, "crowd_ovation_big.mp3")], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=True)
        print("   ✅ crowd_ovation_big.mp3 (-8.0 LUFS, 7s ovation debout)")

        # 3. GRAND 'OHHHHH...' COLLECTIF DE DÉCEPTION (MAUVAISE RÉPONSE / DÉFAITE)
        groans = [
            (voices[0], "Ohhhh non !", "-16%", "-4Hz", 20),
            (voices[1], "Ohhhh... quel dommage !", "-18%", "-4Hz", 90),
            (voices[2], "Ohhhh non...", "-20%", "-6Hz", 50),
            (voices[3], "Ohhhh !", "-18%", "-3Hz", 140),
            (voices[5], "Aïe aïe aïe... ohhhh non !", "-16%", "-4Hz", 200),
            (voices[6], "Ohhhh... dommage...", "-20%", "-7Hz", 260),
            (voices[4], "Ohhhh non !", "-18%", "-5Hz", 110),
            (voices[1], "Ohhhh...", "-22%", "-6Hz", 340),
        ]
        g_files = []
        for i, (v, txt, r, p, d) in enumerate(groans):
            fp = os.path.join(tmp, f"gr_{i}.mp3")
            await edge_tts.Communicate(txt, v, rate=r, pitch=p).save(fp)
            g_files.append((fp, d))

        inputs = []
        filters = []
        labels = []
        for i, (fp, d) in enumerate(g_files):
            inputs.extend(["-i", fp])
            filters.append(f"[{i}:a]adelay={d}|{d},lowpass=f=3800,aecho=0.8:0.9:50|85:0.48|0.35,volume=0.95[g{i}]")
            labels.append(f"[g{i}]")
        fc = ";".join(filters) + f";{''.join(labels)}amix=inputs={len(labels)}:duration=longest:normalize=0,loudnorm=I=-8.5:TP=-0.5[out]"
        subprocess.run(["ffmpeg", "-y", *inputs, "-filter_complex", fc, "-map", "[out]", "-b:a", "192k", os.path.join(SFX_DIR, "groan_disappointment.mp3")], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=True)
        print("   ✅ groan_disappointment.mp3 (-8.5 LUFS, grand 'Ohhhh' collectif impossible à manquer)")

if __name__ == "__main__":
    asyncio.run(main())
