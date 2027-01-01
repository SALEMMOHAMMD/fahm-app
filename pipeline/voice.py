"""The voice step: one interface, two backends.

    voice = make_voice("provided", audio_dir="/downloads")
    wav = voice.synth(scene_id, text, out_path)

`provided` copies in WAVs that already exist (a chapter voiced elsewhere, a
sample set, a re-run). `gemini` calls Gemini TTS with the accepted voice
(Sadaltager) and needs GEMINI_API_KEY. Nothing else in the pipeline knows which
one it is talking to.
"""
from __future__ import annotations

import base64
import glob
import json
import os
import re
import struct
import time
import urllib.error
import urllib.request
import wave

GEMINI_TTS_MODEL = os.environ.get("GEMINI_TTS_MODEL", "gemini-2.5-flash-preview-tts")
ACCEPTED_VOICE = "Sadaltager"

# The narration is written for the ear, not for the reader: nothing to strip but
# stray markdown, and the voice must never read a bullet or a bracket.
#
# A small voice reads a numeral inside a sentence as a different word than a
# person would: "8" comes out as a bare digit or a mangled syllable. Write the
# number the way an Egyptian says it, before it reaches the voice.
ONES = {0: "صفر", 1: "واحد", 2: "اتنين", 3: "تلاتة", 4: "أربعة", 5: "خمسة", 6: "ستة",
        7: "سبعة", 8: "تمانية", 9: "تسعة", 10: "عشرة", 11: "حداشر", 12: "اتناشر",
        13: "تلاتاشر", 14: "أربعتاشر", 15: "خمستاشر", 16: "ستاشر", 17: "سبعتاشر",
        18: "تمنتاشر", 19: "تسعتاشر"}
TENS = {20: "عشرين", 30: "تلاتين", 40: "أربعين", 50: "خمسين", 60: "ستين", 70: "سبعين",
        80: "تمانين", 90: "تسعين"}
HUNDREDS = {100: "مية", 200: "ميتين", 300: "تلتمية", 400: "ربعمية", 500: "خمسمية",
            600: "ستمية", 700: "سبعمية", 800: "تمنمبية", 900: "تسعمية"}


def _int_words(n: int) -> str:
    if n in ONES:
        return ONES[n]
    if n in TENS:
        return TENS[n]
    if n in HUNDREDS:
        return HUNDREDS[n]
    if n < 100:
        ten, one = (n // 10) * 10, n % 10
        return ONES[one] + " و" + TENS[ten]
    if n < 1000:
        rest = n % 100
        head = HUNDREDS[(n // 100) * 100]
        return head + (" و" + _int_words(rest) if rest else "")
    if n == 1000:
        return "ألف"
    if n < 1000000:
        thousands, rest = n // 1000, n % 1000
        head = ("ألف" if thousands == 1 else (_int_words(thousands) + " آلاف" if thousands <= 10 else _int_words(thousands) + " ألف"))
        return head + (" و" + _int_words(rest) if rest else "")
    return str(n)


def speak_numbers(text: str) -> str:
    """Digits that a reader would say out loud, written the way an Egyptian says them.

    Only what is safe: a whole number up to a million, and a half after it. Times,
    versions, codes and anything else with a dot or a letter stays as it is, because
    a wrong reading is worse than a literal one.
    """
    t = str(text or "")

    def half(m):
        return _int_words(int(m.group(1))) + " ونص"

    def whole(m):
        return _int_words(int(m.group(0)))

    t = re.sub(r"(?<![\w.,:/%])0*(\d{1,6})\.5(?![\w.,:/%])", half, t)
    t = re.sub(r"(?<![\d.,:/%])\d{1,6}(?![\w.,:/%])", whole, t)
    return t


def speakable(text: str) -> str:
    t = str(text or "")
    t = re.sub(r"[*_#`>]+", " ", t)
    t = speak_numbers(t)
    t = re.sub(r"\s+", " ", t).strip()
    return t


def wav_duration(path: str) -> float:
    with wave.open(path, "rb") as w:
        return w.getnframes() / float(w.getframerate())


def pcm_to_wav(pcm: bytes, path: str, rate: int = 24000, channels: int = 1, width: int = 2) -> str:
    os.makedirs(os.path.dirname(os.path.abspath(path)), exist_ok=True)
    with wave.open(path, "wb") as w:
        w.setnchannels(channels)
        w.setsampwidth(width)
        w.setframerate(rate)
        w.writeframes(pcm)
    return path


class Voice:
    name = "voice"

    def synth(self, scene_id: str, text: str, out_path: str) -> str:
        raise NotImplementedError


class ProvidedWavs(Voice):
    """A WAV per scene that already exists, matched by scene id.

    Looks for <audio_dir>/<scene_id>.wav and, failing that, any file whose name
    starts with the scene id (the download names carry a hash suffix).
    """

    name = "provided"

    def __init__(self, audio_dir: str):
        self.dir = audio_dir
        self.index = {}
        for p in glob.glob(os.path.join(audio_dir, "*.wav")):
            base = os.path.basename(p)[:-4]
            self.index[base] = p
            m = re.match(r"(.+?)-[0-9a-f]{8}$", base)
            if m:
                self.index.setdefault(m.group(1), p)

    def synth(self, scene_id: str, text: str, out_path: str) -> str:
        src = self.index.get(scene_id) or self.index.get(scene_id.replace("_", ""))
        if not src:
            raise FileNotFoundError("no provided wav for scene %s" % scene_id)
        os.makedirs(os.path.dirname(os.path.abspath(out_path)), exist_ok=True)
        with open(src, "rb") as f:
            data = f.read()
        with open(out_path, "wb") as f:
            f.write(data)
        return out_path


class GeminiTTS(Voice):
    """Gemini TTS, the voice Salem accepted. Free tier, so a 429 is a wait, not a failure."""

    name = "gemini"

    def __init__(self, key: str = None, voice: str = ACCEPTED_VOICE, model: str = GEMINI_TTS_MODEL,
                 retries: int = 4):
        self.key = key or os.environ.get("GEMINI_API_KEY", "")
        if not self.key:
            raise RuntimeError("GEMINI_API_KEY is not set")
        self.voice = voice
        self.model = model
        self.retries = retries

    def synth(self, scene_id: str, text: str, out_path: str) -> str:
        body = {
            "contents": [{"parts": [{"text": speakable(text)}]}],
            "generationConfig": {
                "responseModalities": ["AUDIO"],
                "speechConfig": {"voiceConfig": {"prebuiltVoiceConfig": {"voiceName": self.voice}}},
            },
        }
        url = ("https://generativelanguage.googleapis.com/v1beta/models/%s:generateContent?key=%s"
               % (self.model, self.key))
        delay = 5
        last = ""
        for attempt in range(self.retries):
            req = urllib.request.Request(url, data=json.dumps(body).encode(),
                                         headers={"Content-Type": "application/json"}, method="POST")
            try:
                with urllib.request.urlopen(req, timeout=180) as r:
                    j = json.loads(r.read().decode())
                parts = (((j.get("candidates") or [{}])[0].get("content") or {}).get("parts") or [])
                inline = None
                for p in parts:
                    if (p.get("inlineData") or p.get("inline_data")):
                        inline = p.get("inlineData") or p.get("inline_data")
                        break
                if not inline:
                    last = "no audio in response"
                    raise RuntimeError(last)
                pcm = base64.b64decode(inline.get("data") or "")
                return pcm_to_wav(pcm, out_path)
            except urllib.error.HTTPError as e:
                body_txt = e.read().decode(errors="replace")[:300]
                last = "HTTP %s %s" % (e.code, body_txt)
                if e.code in (429, 500, 503):
                    time.sleep(delay)
                    delay *= 2
                    continue
                raise RuntimeError(last)
            except Exception as e:
                last = str(e)[:300]
                time.sleep(delay)
                delay *= 2
        raise RuntimeError("tts failed after %d tries: %s" % (self.retries, last))


def make_voice(kind: str, **kw) -> Voice:
    if kind in ("provided", "wavs", "stub"):
        return ProvidedWavs(kw.get("audio_dir") or kw.get("dir"))
    if kind in ("gemini", "gemini-tts"):
        return GeminiTTS(kw.get("key"), kw.get("voice", ACCEPTED_VOICE), kw.get("model", GEMINI_TTS_MODEL))
    if kind in ("qwen", "qwen-tts"):
        return QwenTTS(kw.get("cli"), kw.get("model"))
    if kind in ("c3", "voxcpm", "voxcpm2"):
        return VoxCpmTTS(kw.get("bin"), kw.get("model"))
    raise ValueError("unknown voice backend: %s" % kind)


class VoxCpmTTS(Voice):
    """Candidate three: VoxCPM2 fine-tuned on Cairene Egyptian, run by llama-tts.

    A different family from the two voices Salem rejected: a model trained for
    Egyptian Arabic rather than a multilingual voice reading it. No key, no GPU,
    no Python model stack. The weights are cc-by-nc-4.0, so this backend is a
    candidate under test, never the shipped default.
    """

    name = "c3"

    def __init__(self, bin_path: str = None, model: str = None, timeout: int = 1800):
        self.bin = bin_path or os.environ.get("LLAMA_TTS_BIN", "")
        self.model = model or os.environ.get("VOXCPM_MODEL", "rassmos/egyptian-arabic-tts-GGUF:Q8_0")
        if not self.bin or not os.path.exists(self.bin):
            raise RuntimeError("LLAMA_TTS_BIN must point at the llama-tts binary")
        self.timeout = timeout

    def synth(self, scene_id: str, text: str, out_path: str) -> str:
        import subprocess
        os.makedirs(os.path.dirname(os.path.abspath(out_path)), exist_ok=True)
        env = dict(os.environ)
        d = os.path.dirname(os.path.abspath(self.bin))
        env["LD_LIBRARY_PATH"] = d + ":" + env.get("LD_LIBRARY_PATH", "")
        cmd = [self.bin, "-hf", self.model, "-p", speakable(text), "--output", out_path]
        p = subprocess.run(cmd, capture_output=True, text=True, timeout=self.timeout, env=env)
        size = os.path.getsize(out_path) if os.path.exists(out_path) else -1
        if p.returncode != 0 or size < 2000:
            out = ((p.stderr or "") + " | " + (p.stdout or "")).strip()
            raise RuntimeError("c3 tts failed for %s: rc=%s size=%s out=%s" % (
                scene_id, p.returncode, size, out[-500:]))
        return out_path


class QwenTTS(Voice):
    """Self-hosted Egyptian Qwen3-TTS, no key and no quota.

    The sound is not the one Salem approved, so this backend is off unless the
    caller asks for it by name. It runs the audio.cpp CLI on CPU, the same way the
    GitHub Actions probe did, and writes one wav per scene.
    """

    name = "qwen"

    def __init__(self, cli: str = None, model: str = None, speaker: str = "egyptian_speaker",
                 threads: int = 4, timeout: int = 900):
        self.cli = cli or os.environ.get("QWEN_TTS_CLI", "")
        self.model = model or os.environ.get("QWEN_TTS_MODEL", "")
        if not self.cli or not self.model:
            raise RuntimeError("QWEN_TTS_CLI and QWEN_TTS_MODEL must point at the binary and the gguf")
        self.speaker = speaker
        self.threads = threads
        self.timeout = timeout

    def synth(self, scene_id: str, text: str, out_path: str) -> str:
        import subprocess
        os.makedirs(os.path.dirname(os.path.abspath(out_path)), exist_ok=True)
        cmd = [self.cli, "--task", "tts", "--family", "qwen3_tts", "--model", self.model,
               "--backend", "cpu", "--text", speakable(text), "--speaker", self.speaker,
               "--language", "auto", "--log", "--out", out_path]
        p = subprocess.run(cmd, capture_output=True, text=True, timeout=self.timeout)
        size = os.path.getsize(out_path) if os.path.exists(out_path) else -1
        if p.returncode != 0 or size < 2000:
            # say exactly what happened: a silent failure is useless in CI
            out = ((p.stderr or "") + " | " + (p.stdout or "")).strip()
            raise RuntimeError("qwen tts failed for %s: rc=%s size=%s model=%s out=%s" % (
                scene_id, p.returncode, size, os.path.exists(self.model), out[-500:]))
        return out_path
