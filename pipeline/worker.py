#!/usr/bin/env python3
"""The worker: one lecture in, one video out, or one lecture pointed at a video
that already exists for the same file.

Design for volume, not for one video:

  queue     a lecture row with status 'waiting' is the work item; a claim takes a
            lease (status 'building' + updated_at) so two workers never take the
            same row, and a lease older than LEASE_MIN is reclaimable.
  dedupe    the same uploaded file is one lecture. source_hash (sha256 of the
            extracted text, written by the app) keys the finished work: a second
            student with the same deck gets the first student's video by copying
            its paths onto their row, and costs no model call, no voice and no
            render. This is what makes free tiers serve a whole batch.
  assets    frames and audio are cached per scene under cache/, keyed by the
            scene text hash, so a re-render after a style change does not re-voice
            anything and a shared lecture voices once.
  voice     swappable: provided wavs, Gemini TTS (needs a key), or the self-hosted
            Qwen voice (no key, unapproved sound). The worker never picks a
            backend that needs a key it does not have: it says which one it is
            missing and stops that row.

Needs SUPABASE_SERVICE_KEY in the environment (the worker reads rows that are not
its own). Without it the worker exits immediately with that message and touches
nothing.
"""
from __future__ import annotations

import datetime
import hashlib
import json
import os
import sys
import urllib.parse
import urllib.request
from typing import Any, Dict, List, Optional

from . import assemble, frames, run as runmod, sb, visuals, voice as voicemod

LEASE_MIN = 30
BATCH = int(os.environ.get("FAHM_BATCH", "1"))


def now_iso() -> str:
    return datetime.datetime.now(datetime.timezone.utc).isoformat()


def service() -> sb.Supa:
    key = os.environ.get("SUPABASE_SERVICE_KEY", "")
    if not key:
        sys.exit("SUPABASE_SERVICE_KEY is not set: the worker cannot see other accounts' rows, so it does nothing.")
    s = sb.Supa(key=key, token=key)
    return s


def claim(s: sb.Supa) -> Optional[Dict[str, Any]]:
    """Take the oldest waiting row whose lease is free. Returns the row or None."""
    stale = (datetime.datetime.now(datetime.timezone.utc) - datetime.timedelta(minutes=LEASE_MIN)).isoformat()
    rows = s._req("/rest/v1/lectures?status=eq.waiting&select=*&order=created_at.asc&limit=5")
    for row in rows or []:
        # a row is claimable when nobody holds a fresh lease on it
        if (row.get("updated_at") or "") > stale and row.get("gen_state") == "building":
            continue
        got = s._req("/rest/v1/lectures?id=eq.%s&gen_state=not.eq.building" % row["id"], "PATCH",
                     {"status": "building", "gen_state": "building", "updated_at": now_iso()},
                     extra={"Prefer": "return=representation"})
        if got:
            return got[0]
    return None


def finished_twin(s: sb.Supa, row: Dict[str, Any]) -> Optional[Dict[str, Any]]:
    """Another row, same file, already has a video. That is the video to reuse."""
    h = row.get("source_hash")
    if not h:
        return None
    rows = s._req("/rest/v1/lectures?source_hash=eq.%s&status=eq.ready&video_path=not.is.null&select=*&limit=1"
                  % urllib.parse.quote(h))
    for r in rows or []:
        if r["id"] != row["id"] and r.get("video_path"):
            return r
    return None


def reuse(s: sb.Supa, row: Dict[str, Any], twin: Dict[str, Any]) -> None:
    patch = {k: twin.get(k) for k in ("video_path", "poster_path", "duration_sec", "chapters", "scenes")}
    patch.update({"status": "ready", "gen_state": "reused", "error": None, "updated_at": now_iso()})
    s.patch_lecture(row["id"], patch)


def extract_text(s: sb.Supa, row: Dict[str, Any]) -> str:
    src = row.get("source_path") or ""
    if not src:
        raise RuntimeError("no source file on the row")
    url = s.sign(src, 600)
    with urllib.request.urlopen(url, timeout=120) as r:
        blob = r.read()
    tmp = "/tmp/fahm_src_%s.pdf" % row["id"]
    with open(tmp, "wb") as f:
        f.write(blob)
    import pymupdf
    doc = pymupdf.open(tmp)
    return "\n".join(p.get_text() for p in doc)


def plan_for(text: str, title: str, subject: str) -> Dict[str, Any]:
    """The explain function already owns the prompt, the gates and the plan cache."""
    key = os.environ.get("SUPABASE_KEY") or sb.DEFAULT_KEY
    body = json.dumps({"text": text, "title": title, "subject": subject}).encode()
    req = urllib.request.Request(
        (os.environ.get("SUPABASE_URL") or sb.DEFAULT_URL) + "/functions/v1/explain",
        data=body, method="POST",
        headers={"apikey": key, "Authorization": "Bearer " + key, "Content-Type": "application/json"})
    with urllib.request.urlopen(req, timeout=300) as r:
        j = json.loads(r.read().decode())
    if j.get("ok") is False or not (j.get("lecture") or j).get("scenes"):
        raise RuntimeError("explain did not return a plan: %s" % (j.get("error") or j.get("status")))
    return j.get("lecture") or j


def build_one(s: sb.Supa, row: Dict[str, Any], voice_kind: str, work_root: str = "/tmp/fahm") -> Dict[str, Any]:
    twin = finished_twin(s, row)
    if twin:
        reuse(s, row, twin)
        return {"id": row["id"], "reused": twin["id"]}

    text = extract_text(s, row)
    plan = plan_for(text, row.get("title") or "lecture", row.get("subject") or "")
    work = os.path.join(work_root, row["id"])
    os.makedirs(work, exist_ok=True)
    plan_path = os.path.join(work, "plan.json")
    with open(plan_path, "w", encoding="utf-8") as f:
        json.dump(plan, f, ensure_ascii=False)

    v = voicemod.make_voice(voice_kind, audio_dir=os.environ.get("FAHM_AUDIO_DIR", ""))
    info = runmod.build(plan_path, os.path.join(work, "lecture.mp4"), work, voice_kind, voice_obj=v)
    info["work"] = work
    return runmod.publish(info, row["id"], s, plan_path)


def main(argv=None) -> int:
    s = service()
    kind = os.environ.get("FAHM_VOICE", "provided")
    done = []
    for _ in range(BATCH):
        row = claim(s)
        if not row:
            break
        try:
            done.append(build_one(s, row, kind))
        except Exception as e:
            s.patch_lecture(row["id"], {"status": "failed", "gen_state": "failed",
                                        "error": str(e)[:500], "updated_at": now_iso()})
            done.append({"id": row["id"], "error": str(e)[:200]})
    print(json.dumps({"processed": done}, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
