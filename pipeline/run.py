#!/usr/bin/env python3
"""Lecture in, video out - the whole chain, one command.

  python3 -m pipeline.run build --plan plan.json --voice provided \
      --audio-dir /downloads --out out/bst-ch1.mp4

Steps: plan -> designed frames -> voice per scene -> mp4 + poster + chapters.
Then, for a real lecture row:

  python3 -m pipeline.run publish --build out/bst-ch1 --lecture-id <id> --token <user jwt>

which uploads video/poster to the lecture's own storage folder and flips the row
to video_ready with the duration and chapters the player needs.
"""
from __future__ import annotations

import argparse
import json
import os
import sys
from typing import Any, Dict, List

from . import assemble, frames, sb, visuals, voice as voicemod


def load_plan(path: str) -> Dict[str, Any]:
    with open(path, encoding="utf-8") as f:
        plan = json.load(f)
    if "lecture" in plan and isinstance(plan["lecture"], dict):
        plan = plan["lecture"]
    plan.setdefault("scenes", [])
    plan.setdefault("chapters", [])
    return visuals.apply(plan)


def build(plan_path: str, out_mp4: str, work: str, voice_kind: str, audio_dir: str = "",
          voice_obj=None, limit: int = 0) -> Dict[str, Any]:
    plan = load_plan(plan_path)
    scenes = plan["scenes"][:limit] if limit else plan["scenes"]
    chapters = plan.get("chapters") or []
    title = plan.get("title") or ""
    print("plan: %d scenes, %d chapters" % (len(scenes), len(chapters)))

    png_dir = os.path.join(work, "frames")
    wav_dir = os.path.join(work, "audio")
    os.makedirs(png_dir, exist_ok=True)
    os.makedirs(wav_dir, exist_ok=True)

    v = voice_obj or voicemod.make_voice(voice_kind, audio_dir=audio_dir)
    ch_titles = {str(c.get("id")): str(c.get("title") or "") for c in chapters}

    items: List[Dict[str, Any]] = []
    for i, sc in enumerate(scenes, 1):
        sid = str(sc.get("id") or ("s%d" % i))
        cid = str(sc.get("chapter_id") or "")
        png = frames.render(sc, os.path.join(png_dir, sid + ".png"),
                            chapter_title=ch_titles.get(cid, ""), idx=i, total=len(scenes), title=title)
        wav = os.path.join(wav_dir, sid + ".wav")
        v.synth(sid, sc.get("narration") or "", wav)
        items.append({"id": sid, "png": png, "wav": wav, "chapter_id": cid,
                      "chapter_title": ch_titles.get(cid, "")})
        print("  %s  %-9s %6.2fs  %s" % (sid, (sc.get("visual") or {}).get("kind", "?"),
                                         voicemod.wav_duration(wav), (sc.get("callout") or "")[:40]))

    info = assemble.build(items, out_mp4, os.path.join(work, "seg"), chapters)
    poster_png = assemble.poster(out_mp4, os.path.join(work, "poster.png"))
    info.update({"mp4": out_mp4, "poster": poster_png, "title": title,
                 "chapters": info["chapters"], "scenes": info["scenes"]})
    with open(os.path.join(work, "build.json"), "w", encoding="utf-8") as f:
        json.dump(info, f, ensure_ascii=False, indent=1)
    print("video: %s  %.1fs  %d chapters" % (out_mp4, info["duration_sec"], len(info["chapters"])))
    return info


def _opus(wav: str, out: str) -> str:
    """The player streams opus; a 12s scene drops from 600KB to ~40KB."""
    import subprocess
    r = subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", wav, "-c:a", "libopus",
                        "-b:a", "40k", "-ar", "48000", "-ac", "1", out], capture_output=True, text=True)
    if r.returncode != 0:
        raise RuntimeError("opus encode failed: " + (r.stderr or "")[-400:])
    return out


def publish(info: Dict[str, Any], lecture_id: str, supa: sb.Supa, plan_path: str = "plan.json") -> Dict[str, Any]:
    """Upload the video, and the per-scene frames + audio the player streams.

    The app's player walks the lecture scene by scene (frame image, then its own
    audio), so the same build is published twice: once as the mp4 a student can
    download or share, once as the scenes the player already knows how to play.
    """
    uid = supa.user_id()
    base = "%s/%s" % (uid, lecture_id)
    with open(info["mp4"], "rb") as f:
        video_path = base + "/video.mp4"
        supa.upload(video_path, f.read(), "video/mp4")
    with open(info["poster"], "rb") as f:
        poster_path = base + "/poster.png"
        supa.upload(poster_path, f.read(), "image/png")

    plan = load_plan(plan_path)
    by_id = {str(s.get("id")): s for s in plan["scenes"]}
    work = os.path.dirname(os.path.abspath(info["mp4"]))
    work = info.get("work") or "work"
    scenes_out = []
    for row in info["scenes"]:
        sid = row["id"]
        sc = by_id.get(sid, {})
        png = os.path.join(work, "frames", sid + ".png")
        wav = os.path.join(work, "audio", sid + ".wav")
        img_path = base + "/frames/" + sid + ".png"
        with open(png, "rb") as f:
            supa.upload(img_path, f.read(), "image/png")
        opus_path = base + "/audio/" + sid + ".opus"
        tmp = os.path.join(work, "audio", sid + ".opus")
        _opus(wav, tmp)
        with open(tmp, "rb") as f:
            supa.upload(opus_path, f.read(), "audio/ogg")
        scenes_out.append({
            "id": sid,
            "chapter_id": sc.get("chapter_id") or row.get("chapter_id") or "",
            "narration": sc.get("narration") or "",
            "on_screen": sc.get("on_screen") or [],
            "callout": sc.get("callout") or "",
            "duration_sec": int(round(row["end_sec"] - row["start_sec"])),
            "image_path": img_path,
            "audio_path": opus_path,
            "audio_path_opus": opus_path,
            # the frame already carries the picture: the player must not draw it twice
            "visual": {"kind": "statement"},
        })

    patch = {
        "scenes": scenes_out,
        "status": "audio_ready",
        "gen_state": "video_ready",
        "video_path": video_path,
        "poster_path": poster_path,
        "duration_sec": int(round(info["duration_sec"])),
        "chapters": [{"t": c["start_sec"], "title": c["title"] or c["id"]} for c in info["chapters"]],
        "updated_at": None,
    }
    import datetime
    patch["updated_at"] = datetime.datetime.now(datetime.timezone.utc).isoformat()
    supa.patch_lecture(lecture_id, patch)
    return {"video_path": video_path, "poster_path": poster_path, "duration_sec": int(round(info["duration_sec"])),
            "video_url": supa.sign(video_path, 3600)}


def main(argv=None):
    ap = argparse.ArgumentParser()
    sub = ap.add_subparsers(dest="cmd", required=True)

    b = sub.add_parser("build")
    b.add_argument("--plan", required=True)
    b.add_argument("--out", required=True)
    b.add_argument("--work", default="work")
    b.add_argument("--voice", default="provided", choices=["provided", "gemini"])
    b.add_argument("--audio-dir", default="")
    b.add_argument("--limit", type=int, default=0)

    p = sub.add_parser("publish")
    p.add_argument("--build", required=True, help="work dir holding build.json")
    p.add_argument("--lecture-id", required=True)
    p.add_argument("--token", required=True, help="the user's access token")
    a = ap.parse_args(argv)

    if a.cmd == "build":
        build(a.plan, a.out, a.work, a.voice, a.audio_dir, limit=a.limit)
    elif a.cmd == "publish":
        with open(os.path.join(a.build, "build.json"), encoding="utf-8") as f:
            info = json.load(f)
        supa = sb.Supa(token=a.token)
        print(json.dumps(publish(info, a.lecture_id, supa), ensure_ascii=False, indent=1))
    return 0


if __name__ == "__main__":
    sys.exit(main())
