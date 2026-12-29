#!/usr/bin/env python3
"""Voice every pending lecture's scenes with edge-tts and write the paths back.

Runs from a GitHub Actions schedule. Reads lectures with status audio_pending using the
service key, voices each scene that has no audio_path, uploads the mp3 to
lectures/{user_id}/{lecture_id}/audio/{scene_id}.mp3, patches the scene back, then flips the
lecture to audio_ready (all voiced) or audio_partial (some still null). Exits quietly when
nothing is pending, so an idle run costs nothing but a few seconds.
"""
import json, os, subprocess, sys, tempfile, time, urllib.error, urllib.request

URL = os.environ["SUPABASE_URL"].rstrip("/")
KEY = os.environ["SUPABASE_SERVICE_KEY"]
VOICE = os.environ.get("VOICE", "ar-EG-ShakirNeural")
BUCKET = "lectures"
MAX_SCENES_PER_RUN = 40


def req(path, method="GET", body=None, raw=None, content_type="application/json", extra=None):
    url = URL + path
    data = None
    if body is not None:
        data = json.dumps(body).encode("utf-8")
    if raw is not None:
        data = raw
    headers = {"apikey": KEY, "Authorization": "Bearer " + KEY}
    if data is not None:
        headers["Content-Type"] = content_type
    if extra:
        headers.update(extra)
    r = urllib.request.Request(url, data=data, headers=headers, method=method)
    with urllib.request.urlopen(r, timeout=60) as resp:
        payload = resp.read()
        return resp.status, (json.loads(payload) if payload and content_type == "application/json" else payload)


def pending():
    status, rows = req("/rest/v1/lectures?status=eq.audio_pending&select=id,user_id,title,scenes&limit=5")
    return rows if isinstance(rows, list) else []


def speak(text, out_path):
    """edge-tts with two retries; the model is free but the network is not always."""
    for attempt in range(3):
        try:
            subprocess.run(["edge-tts", "--voice", VOICE, "--text", text, "--write-media", out_path],
                           check=True, capture_output=True, timeout=120)
            if os.path.exists(out_path) and os.path.getsize(out_path) > 2000:
                return True
        except Exception as e:
            print("  tts failed (%d): %s" % (attempt + 1, str(e)[:120]))
        time.sleep(3 * (attempt + 1))
    return False


def upload(path, data):
    status, _ = req("/storage/v1/object/%s/%s" % (BUCKET, path), method="POST", raw=data,
                    content_type="audio/mpeg", extra={"x-upsert": "true"})
    return status in (200, 201)


def main():
    rows = pending()
    if not rows:
        print("nothing pending")
        return 0
    for row in rows:
        scenes = row.get("scenes") or []
        if not isinstance(scenes, list) or not scenes:
            print("skip %s: no scenes" % row["id"])
            continue
        print("lecture %s (%d scenes)" % (row["id"], len(scenes)))
        done = 0
        for sc in scenes[:MAX_SCENES_PER_RUN]:
            if sc.get("audio_path"):
                done += 1
                continue
            text = (sc.get("narration") or "").strip()
            if not text:
                done += 1
                continue
            scene_id = sc.get("id") or ("s%d" % (scenes.index(sc) + 1))
            sc["id"] = scene_id
            obj = "%s/%s/audio/%s.mp3" % (row["user_id"], row["id"], scene_id)
            with tempfile.NamedTemporaryFile(suffix=".mp3", delete=False) as fh:
                tmp = fh.name
            try:
                if not speak(text, tmp):
                    print("  scene %s: voice failed, leaving null" % scene_id)
                    continue
                with open(tmp, "rb") as fh:
                    blob = fh.read()
                if not upload(obj, blob):
                    print("  scene %s: upload failed" % scene_id)
                    continue
                sc["audio_path"] = obj
                done += 1
            finally:
                try:
                    os.unlink(tmp)
                except OSError:
                    pass
        all_voiced = all(bool(s.get("audio_path")) or not (s.get("narration") or "").strip() for s in scenes)
        status = "audio_ready" if all_voiced else "audio_partial"
        req("/rest/v1/lectures?id=eq." + row["id"], method="PATCH",
            body={"scenes": scenes, "status": status})
        print("  -> %s (%d/%d voiced)" % (status, done, len(scenes)))
    return 0


if __name__ == "__main__":
    sys.exit(main())
