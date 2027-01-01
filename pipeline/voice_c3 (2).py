#!/usr/bin/env python3
"""Candidate three: the VoxCPM2 Cairene Egyptian voice, one scene, one file.

The two voices Salem rejected were both from the Qwen3-TTS family. This one is a
different family entirely: openbmb/VoxCPM2, fine-tuned on Cairene Egyptian by
Trelis, converted to GGUF by rassmos and run by llama.cpp's own llama-tts. It
needs no key, no GPU and no Python model stack, just the binary and the GGUFs.

    python3 -m pipeline.voice_c3

Writes /tmp/c3/candidate3.mp3 and uploads it, so it can be sent as one file.
"""
from __future__ import annotations

import json
import os
import subprocess
import sys
import urllib.request

TEXT = ("الـ CPU بيشتغل على process واحد في اللحظة، والباقي قاعد في الـ ready queue. "
        "الـ scheduler هو اللي بيختار مين يشتغل، على حسب الـ burst time.")
OUT = os.environ.get("FAHM_C3_OUT", "/tmp/c3")
LLAMA_DIR = os.environ.get("LLAMA_DIR", os.path.expanduser("~/llama"))
MODEL = os.environ.get("VOXCPM_MODEL", "rassmos/egyptian-arabic-tts-GGUF:Q8_0")
URL_ = (os.environ.get("SUPABASE_URL") or "https://yxdigojoyneujiwewsaa.supabase.co").rstrip("/")
KEY = os.environ.get("SUPABASE_KEY") or "sb_publishable_qkgSaf-53Cm04zm5AnSPZA_UJG2WbFa"
TEST_USER = "4a4f894c-a0dc-4a89-938f-d8f422cafdb9"


def jobs(payload: dict) -> dict:
    req = urllib.request.Request(
        URL_ + "/functions/v1/jobs",
        data=json.dumps(payload).encode(),
        headers={"apikey": KEY, "Authorization": "Bearer " + KEY, "Content-Type": "application/json"},
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=120) as r:
        return json.loads(r.read().decode())


def find_bin(name: str) -> str:
    for root, _dirs, files in os.walk(LLAMA_DIR):
        if name in files:
            return os.path.join(root, name)
    raise RuntimeError("%s not found under %s" % (name, LLAMA_DIR))


def main() -> int:
    os.makedirs(OUT, exist_ok=True)
    raw = os.path.join(OUT, "c3_raw.wav")
    bin_path = find_bin("llama-tts")
    cmd = [bin_path, "-hf", MODEL, "-p", TEXT, "--output", raw]
    env = dict(os.environ)
    env["LD_LIBRARY_PATH"] = os.path.dirname(bin_path) + ":" + env.get("LD_LIBRARY_PATH", "")
    p = subprocess.run(cmd, capture_output=True, text=True, timeout=2400, env=env)
    if p.returncode != 0 or not os.path.exists(raw) or os.path.getsize(raw) < 2000:
        raise RuntimeError("llama-tts failed: rc=%s %s" % (p.returncode, ((p.stderr or "") + (p.stdout or ""))[-800:]))
    print((p.stdout or "").strip()[-300:], flush=True)

    mp3 = os.path.join(OUT, "candidate3.mp3")
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", raw,
                    "-af", "silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.05,"
                           "areverse,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.05,areverse",
                    "-ar", "24000", "-ac", "1", "-b:a", "96k", mp3], check=True)
    d = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration",
                        "-of", "csv=p=0", mp3], capture_output=True, text=True)
    print("duration", (d.stdout or "").strip(), flush=True)

    path = TEST_USER + "/ab/candidate3-voxcpm2.mp3"
    url = jobs({"op": "upload_url", "path": path}).get("url")
    with open(mp3, "rb") as f:
        req = urllib.request.Request(url, data=f.read(), headers={"Content-Type": "audio/mpeg"}, method="PUT")
        with urllib.request.urlopen(req, timeout=300) as r:
            print("uploaded", r.status, path, flush=True)
    return 0


if __name__ == "__main__":
    sys.exit(main())
