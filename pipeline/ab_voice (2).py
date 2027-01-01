#!/usr/bin/env python3
"""One A/B of two Egyptian voices on one scene, in one file.

A is the self-hosted Qwen3-TTS Egyptian GGUF that the pipeline runs today.
B is the Higgs-Audio-2 Egyptian 102M model (non-commercial weights: free for this
app as long as Salem never charges for it, which is why the voice stays a one-line
swap).

    python3 -m pipeline.ab_voice            # writes /tmp/ab/qwen-vs-higgs.mp3 and uploads it

The result is A, then a short gap, then B. Same text, same order, nothing else.
"""
from __future__ import annotations

import json
import os
import subprocess
import sys
import urllib.request

from . import voice as voicemod

TEXT = ("جهازك فيه معالج واحد، وعليه عشرين برنامج شغالين في نفس الوقت. "
        "مين فيهم بيشتغل دلوقتي؟ ومين بيستنى؟")
OUT = os.environ.get("FAHM_AB_OUT", "/tmp/ab")
HIGGS_DIR = os.environ.get("HIGGS_DIR", "/tmp/higgs")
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


def norm(src: str, dst: str, seconds: float = 0.0) -> str:
    """One format for both: 24 kHz mono, quiet part trimmed off the ends."""
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", src,
                    "-af", "silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.05,"
                           "areverse,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.05,areverse",
                    "-ar", "24000", "-ac", "1", dst], check=True)
    return dst


def higgs(text: str, out: str) -> str:
    """The 102M model, through its own speak.py (it needs its espeak arz build)."""
    env = dict(os.environ)
    env.setdefault("ARZ_ESPEAK_ROOT", os.path.expanduser("~/espeak/build"))
    env.setdefault("DIZIONE_DATA", os.path.join(HIGGS_DIR, "phonemizer"))
    env.setdefault("XDG_CACHE_HOME", os.path.join(HIGGS_DIR, "cache"))
    cmd = [sys.executable, "speak.py", text, "--emotion", "neutral", "--threads", "4", "--output", out]
    p = subprocess.run(cmd, cwd=HIGGS_DIR, capture_output=True, text=True, timeout=1800, env=env)
    if p.returncode != 0 or not os.path.exists(out):
        raise RuntimeError("higgs failed: rc=%s %s" % (p.returncode, ((p.stderr or "") + (p.stdout or ""))[-600:]))
    print("higgs:", (p.stdout or "").strip()[-200:], flush=True)
    return out


def main() -> int:
    os.makedirs(OUT, exist_ok=True)
    a_raw, b_raw = os.path.join(OUT, "a_raw.wav"), os.path.join(OUT, "b_raw.wav")
    a, b = os.path.join(OUT, "a.wav"), os.path.join(OUT, "b.wav")

    q = voicemod.QwenTTS()
    q.synth("ab", TEXT, a_raw)
    print("qwen done", flush=True)
    higgs(TEXT, b_raw)
    norm(a_raw, a)
    norm(b_raw, b)

    gap = os.path.join(OUT, "gap.wav")
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "lavfi", "-i",
                    "anullsrc=r=24000:cl=mono", "-t", "0.9", gap], check=True)
    lst = os.path.join(OUT, "list.txt")
    with open(lst, "w") as f:
        for p in (a, gap, b):
            f.write("file '%s'\n" % p)
    ab = os.path.join(OUT, "qwen-vs-higgs.wav")
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "concat", "-safe", "0",
                    "-i", lst, "-ar", "24000", "-ac", "1", ab], check=True)
    mp3 = os.path.join(OUT, "qwen-vs-higgs.mp3")
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", ab, "-b:a", "96k", mp3], check=True)

    for name, path in (("A qwen", a), ("B higgs", b)):
        d = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration",
                            "-of", "csv=p=0", path], capture_output=True, text=True)
        print("%s: %ss" % (name, (d.stdout or "").strip()), flush=True)

    path = TEST_USER + "/ab/qwen-vs-higgs.mp3"
    url = jobs({"op": "upload_url", "path": path}).get("url")
    with open(mp3, "rb") as f:
        req = urllib.request.Request(url, data=f.read(), headers={"Content-Type": "audio/mpeg"}, method="PUT")
        with urllib.request.urlopen(req, timeout=300) as r:
            print("uploaded", r.status, path, flush=True)
    print("path", path)
    return 0


if __name__ == "__main__":
    sys.exit(main())
