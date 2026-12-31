"""Frames + audio -> one mp4, with chapters timed from the real audio.

Each scene becomes a segment whose length is its own WAV length plus a short
breath at each end, so the picture never runs ahead of the voice. Segments are
encoded with identical settings and concatenated without re-encoding.
"""
from __future__ import annotations

import json
import os
import subprocess
from typing import Any, Dict, List

from .voice import wav_duration

LEAD = 0.25      # silence before the voice starts
TAIL = 0.40      # silence after it ends
FPS = 30
SIZE = "1280x720"


def run(cmd: List[str]) -> None:
    p = subprocess.run(cmd, capture_output=True, text=True)
    if p.returncode != 0:
        raise RuntimeError("ffmpeg failed: %s\n%s" % (" ".join(cmd[:8]), (p.stderr or "")[-1200:]))


def make_segment(png: str, wav: str, out: str) -> float:
    dur = wav_duration(wav) + LEAD + TAIL
    cmd = [
        "ffmpeg", "-y", "-loglevel", "error",
        "-loop", "1", "-framerate", str(FPS), "-i", png,
        "-i", wav,
        "-af", "adelay=%d|%d,apad" % (int(LEAD * 1000), int(LEAD * 1000)),
        "-c:v", "libx264", "-preset", "veryfast", "-tune", "stillimage",
        "-pix_fmt", "yuv420p", "-r", str(FPS), "-g", str(FPS * 2),
        "-c:a", "aac", "-b:a", "128k", "-ar", "44100", "-ac", "1",
        "-t", "%.3f" % dur, "-movflags", "+faststart", out,
    ]
    run(cmd)
    return dur


def concat(segments: List[str], out: str, work: str) -> None:
    listing = os.path.join(work, "concat.txt")
    with open(listing, "w") as f:
        for s in segments:
            f.write("file '%s'\n" % os.path.abspath(s).replace("'", "'\\''"))
    run(["ffmpeg", "-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", listing,
         "-c", "copy", "-movflags", "+faststart", out])


def poster(mp4: str, out_png: str) -> str:
    run(["ffmpeg", "-y", "-loglevel", "error", "-ss", "0.4", "-i", mp4, "-frames:v", "1", out_png])
    return out_png


def build(items: List[Dict[str, Any]], out_mp4: str, work: str,
          chapters: List[Dict[str, Any]] = None) -> Dict[str, Any]:
    """items: [{id, png, wav, chapter_id, chapter_title}] in order."""
    os.makedirs(work, exist_ok=True)
    os.makedirs(os.path.dirname(os.path.abspath(out_mp4)) or ".", exist_ok=True)
    segments: List[str] = []
    timeline: List[Dict[str, Any]] = []
    t = 0.0
    for i, it in enumerate(items):
        seg = os.path.join(work, "seg_%03d.mp4" % i)
        dur = make_segment(it["png"], it["wav"], seg)
        segments.append(seg)
        timeline.append({"id": it["id"], "start_sec": round(t, 2), "end_sec": round(t + dur, 2),
                         "chapter_id": it.get("chapter_id") or ""})
        t += dur
    concat(segments, out_mp4, work)

    # chapters start where their first scene starts
    chs: List[Dict[str, Any]] = []
    seen = set()
    titles = {str(c.get("id")): str(c.get("title") or "") for c in (chapters or [])}
    for row in timeline:
        cid = row["chapter_id"]
        if cid and cid not in seen:
            seen.add(cid)
            chs.append({"id": cid, "title": titles.get(cid, ""), "start_sec": row["start_sec"]})
    for i, c in enumerate(chs):
        c["end_sec"] = chs[i + 1]["start_sec"] if i + 1 < len(chs) else round(t, 2)

    return {"duration_sec": round(t, 2), "chapters": chs, "scenes": timeline}
