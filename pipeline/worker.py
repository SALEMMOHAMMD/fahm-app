#!/usr/bin/env python3
"""The video worker: claim one lecture, build it, hand it back.

It holds no secret. Everything that needs authority goes through the `jobs` edge
function, which carries the service key: claim a lecture, ask for a signed upload
URL per file, and post the result back. The public anon key is the only key here.

  python3 -m pipeline.worker                 # one lecture, then exit
  FAHM_BATCH=3 python3 -m pipeline.worker    # up to three

Text: an Arabic PDF usually comes out of its text layer with the letters
transposed (في prints as يف), which poisons everything written from it. When that
is detected the worker renders the pages and reads them with tesseract instead.

Plan: `explain` first (the app's own function, free while its daily allowance
lasts), then a keyless public text endpoint, so a lecture never sits in the queue
waiting for a quota to reset.

Voice: FAHM_VOICE=provided|gemini|qwen. `qwen` is the keyless self-hosted voice.
Without any of them the worker stops on that row and says so; it never silently
swaps a voice Salem has not heard.
"""
from __future__ import annotations

import json
import os
import re
import signal
import subprocess
import sys
import tempfile
import urllib.error
import urllib.request

from . import assemble, frames, plan_remote, run as runmod, visuals, voice as voicemod

URL_ = (os.environ.get("SUPABASE_URL") or "https://yxdigojoyneujiwewsaa.supabase.co").rstrip("/")
KEY = os.environ.get("SUPABASE_KEY") or "sb_publishable_qkgSaf-53Cm04zm5AnSPZA_UJG2WbFa"
BATCH = int(os.environ.get("FAHM_BATCH", "1"))
WORK = os.environ.get("FAHM_WORK", "/tmp/fahm")

# Arabic that came out of a PDF text layer keeps its letters transposed.
GARBLED = (" يف ", " مني ", " الزم ", " تعاىل ", " التاين ", " صغرية ", " الرتتيب ", "األ", "اإل", "دلوقيت", "بيستىن", "عرشين", "شغالني")


class Busy(Exception):
    """The free model allowance is spent: leave the row waiting for the next run."""


def jobs(payload: dict) -> dict:
    req = urllib.request.Request(
        URL_ + "/functions/v1/jobs",
        data=json.dumps(payload).encode(),
        headers={"apikey": KEY, "Authorization": "Bearer " + KEY, "Content-Type": "application/json"},
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=120) as r:
        return json.loads(r.read().decode())


def download(url: str, path: str) -> str:
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with urllib.request.urlopen(url, timeout=180) as r, open(path, "wb") as f:
        f.write(r.read())
    return path


def upload(url: str, path: str, ctype: str) -> None:
    with open(path, "rb") as f:
        data = f.read()
    req = urllib.request.Request(url, data=data, headers={"Content-Type": ctype}, method="PUT")
    with urllib.request.urlopen(req, timeout=300) as r:
        if r.status not in (200, 201):
            raise RuntimeError("upload %s -> %s" % (os.path.basename(path), r.status))


def looks_garbled(text: str) -> bool:
    t = " " + re.sub(r"\s+", " ", text) + " "
    hits = sum(1 for g in GARBLED if g in t)
    arabic = len(re.findall(r"[\u0600-\u06FF]", text))
    return arabic > 200 and hits >= 2


def ocr_text(pdf: str, work: str) -> str:
    """Read the pages as pictures when the text layer cannot be trusted."""
    import pymupdf
    pages = os.path.join(work, "pages")
    os.makedirs(pages, exist_ok=True)
    doc = pymupdf.open(pdf)
    out = []
    for i, page in enumerate(doc, 1):
        png = os.path.join(pages, "p%02d.png" % i)
        page.get_pixmap(dpi=300).save(png)
        try:
            got = subprocess.run(["tesseract", png, "-", "-l", "ara+eng", "--psm", "6"],
                                 capture_output=True, text=True, timeout=180)
            out.append(got.stdout)
        except Exception:
            return ""
    return "\n".join(out)


def read_lecture(pdf: str, work: str) -> str:
    import pymupdf
    text = "\n".join(p.get_text() for p in pymupdf.open(pdf))
    if looks_garbled(text):
        fixed = ocr_text(pdf, work)
        if len(fixed.strip()) > len(text.strip()) * 0.5:
            print("text layer was transposed; read the pages instead (%d chars)" % len(fixed), flush=True)
            return fixed
    return text


def explain(text: str, title: str, subject: str) -> dict:
    body = json.dumps({"text": text, "title": title, "subject": subject}).encode()
    req = urllib.request.Request(URL_ + "/functions/v1/explain", data=body, method="POST",
                                 headers={"apikey": KEY, "Authorization": "Bearer " + KEY,
                                          "Content-Type": "application/json"})
    with urllib.request.urlopen(req, timeout=600) as r:
        j = json.loads(r.read().decode())
    plan = j.get("lecture") or j
    if not plan.get("scenes"):
        status = str(j.get("status") or j.get("error") or "")
        if status in ("busy", "waiting", "all_spent", "rate_limited"):
            raise Busy("the model is at its free daily limit right now")
        raise RuntimeError("explain returned no plan: %s" % status)
    return plan


def plan_for(text: str, title: str, subject: str) -> dict:
    """The app's own function when it answers, a keyless endpoint after that.

    Any failure falls through, not only a spent allowance: `explain` has answered
    a bare {"status":"failed"} and hung past its timeout, and a lecture must not
    die because the first route is down.
    """
    try:
        return explain(text, title, subject)
    except Busy as e:
        print("explain is %s; asking the keyless endpoint" % e, flush=True)
    except Exception as e:
        print("explain did not answer (%s: %s); asking the keyless endpoint"
              % (type(e).__name__, str(e)[:160]), flush=True)
    return plan_remote.generate(text, title, subject)


def build(job: dict) -> dict:
    lid = job["id"]
    work = os.path.join(WORK, lid)
    os.makedirs(work, exist_ok=True)

    pdf = download(job["source_url"], os.path.join(work, "source.pdf"))
    text = read_lecture(pdf, work)
    if len(text.strip()) < 200:
        raise RuntimeError("the file has no text layer to explain")

    cached = os.environ.get("FAHM_PLAN_JSON", "")
    if cached and os.path.exists(cached):
        with open(cached, encoding="utf-8") as f:
            plan = json.load(f)
    else:
        plan = plan_for(text, job.get("title") or "lecture", job.get("subject") or "")
    plan_path = os.path.join(work, "plan.json")
    with open(plan_path, "w", encoding="utf-8") as f:
        json.dump(plan, f, ensure_ascii=False)

    voice_kind = os.environ.get("FAHM_VOICE", "qwen")
    v = voicemod.make_voice(voice_kind, audio_dir=os.environ.get("FAHM_AUDIO_DIR", ""))
    info = runmod.build(plan_path, os.path.join(work, "lecture.mp4"), work, voice_kind, voice_obj=v)

    # the mp4 first: that is the thing he asked for
    upload(job["upload"]["video"], info["mp4"], "video/mp4")
    upload(job["upload"]["poster"], info["poster"], "image/png")

    # then the per-scene frames and audio the player streams
    plan = visuals.apply(plan)
    by_id = {str(s.get("id")): s for s in plan["scenes"]}
    scenes_out = []
    for row in info["scenes"]:
        sid = row["id"]
        png = os.path.join(work, "frames", sid + ".png")
        wav = os.path.join(work, "audio", sid + ".wav")
        opus = os.path.join(work, "audio", sid + ".opus")
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", wav, "-c:a", "libopus",
                        "-b:a", "40k", "-ar", "48000", "-ac", "1", opus], check=True)
        for path, ctype in ((png, "image/png"), (opus, "audio/ogg")):
            target = job["upload"]["frames"] + sid + os.path.splitext(path)[1] if ctype == "image/png" \
                else job["upload"]["audio"] + sid + ".opus"
            u = jobs({"op": "upload_url", "path": target})["url"]
            upload(u, path, ctype)
        sc = by_id.get(sid, {})
        scenes_out.append({
            "id": sid,
            "chapter_id": sc.get("chapter_id") or row.get("chapter_id") or "",
            "narration": sc.get("narration") or "",
            "on_screen": sc.get("on_screen") or [],
            "callout": sc.get("callout") or "",
            "duration_sec": int(round(row["end_sec"] - row["start_sec"])),
            "image_path": job["upload"]["frames"] + sid + ".png",
            "audio_path": job["upload"]["audio"] + sid + ".opus",
            "audio_path_opus": job["upload"]["audio"] + sid + ".opus",
            "visual": sc.get("visual") or {"kind": "statement"},
        })

    base_video = job["upload"]["video"].split("/object/upload/sign/lectures/")[-1].split("?")[0]
    base_poster = job["upload"]["poster"].split("/object/upload/sign/lectures/")[-1].split("?")[0]
    res = jobs({
        "op": "finish",
        "id": lid,
        "video_path": base_video,
        "poster_path": base_poster,
        "duration_sec": int(round(info["duration_sec"])),
        "chapters": [{"t": c["start_sec"], "title": c["title"] or c["id"]} for c in info["chapters"]],
        "scenes": scenes_out,
    })
    return {"id": lid, "video": base_video, "duration": info["duration_sec"], "finish": res}


def main() -> int:
    done = []
    held = {"id": None}

    def release_on_term(signum, frame):
        # a cancelled job must not leave its lecture leased for the next 40 minutes
        if held["id"]:
            try:
                jobs({"op": "release", "id": held["id"]})
                print("released %s on signal %s" % (held["id"], signum), flush=True)
            except Exception as e:
                print("could not release %s: %s" % (held["id"], e), flush=True)
        raise SystemExit(143)

    signal.signal(signal.SIGTERM, release_on_term)
    signal.signal(signal.SIGINT, release_on_term)

    for _ in range(BATCH):
        only = os.environ.get("FAHM_ONLY_ID", "")
        job = jobs({"op": "claim", **({"id": only} if only else {})})
        if not job.get("id"):
            print("nothing waiting", flush=True)
            break
        held["id"] = job["id"]
        try:
            done.append(build(job))
        except Busy as e:
            jobs({"op": "release", "id": job["id"]})
            done.append({"id": job["id"], "deferred": str(e)})
        except Exception as e:
            jobs({"op": "fail", "id": job["id"], "error": str(e)[:400]})
            done.append({"id": job["id"], "error": str(e)[:200]})
        held["id"] = None
    print(json.dumps({"processed": done}, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
