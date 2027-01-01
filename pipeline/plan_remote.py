#!/usr/bin/env python3
"""Plan generation without a key.

`explain` (the app's own edge function) is the first choice: it returns the plan
shape the app already uses and it is free while its daily allowance lasts. When
that allowance is gone, this module asks a keyless public text endpoint instead,
so a lecture never sits in the queue waiting for a quota to reset.

    python3 -m pipeline.plan_remote source.txt "CPU Scheduling" "OS" out.json

The prompt is the quality bar: narration in Egyptian colloquial, technical terms
left in English letters, one idea per scene, and a visual kind the frame
renderer actually knows.
"""
from __future__ import annotations

import json
import os
import re
import sys
import time
import urllib.error
import urllib.request

POLLINATIONS = "https://text.pollinations.ai/openai"

KINDS = ("statement", "steps", "table", "diagram", "tree", "code")

SYSTEM = """You write the scene plan for a study video that a student watches instead of re-reading a lecture.

Hard rules:
1. narration is Egyptian colloquial Arabic, the way students actually talk. Never fus'ha, never a formal newsreader tone.
2. Technical terms stay in English letters exactly as a student writes them: CPU, process, ready queue, burst time, O(log n). Never write them in Arabic letters and never translate them.
3. One idea per scene. Each narration is 2 to 4 short sentences, 25 to 55 words. It must teach, not announce.
4. The first scene opens with the question or situation the lecture starts from. The last scene says what the student should be able to do now.
5. The source text comes out of a PDF, so its Arabic letters are often transposed: في prints as يف, مين as مني, لازم as الزم, التاني as التاين, صغيرة as صغرية. Read it for meaning only. Never copy a phrase, a word or a spelling from the source; every sentence must be your own, spelled normally, as a person would type it.
6. callout is 2 to 5 words, what the frame shows in big type. on_screen is 0 to 5 short labels.
7. visual.kind is one of: statement, steps, table, diagram, tree, code. Use statement for an idea, steps for a procedure, table for a comparison, diagram for parts of one thing, tree for a hierarchy, code for code.

Answer with JSON only, no markdown fence, exactly this shape:
{"title":"...","subject":"...","chapters":[{"id":"c1","title":"..."}],
 "scenes":[{"id":"s1","chapter_id":"c1","narration":"...","callout":"...","on_screen":["..."],"visual":{"kind":"statement"}}]}"""

# Arabic that came out of a PDF text layer keeps its letters transposed. These are
# the tell-tales: a narration that contains one copied the source instead of
# writing it, so it is worth one more try with a blunter instruction.
GARBLED = (" يف ", " مني ", " الزم ", " تعاىل ", " التاين ", " صغرية ", " الرتتيب ", "األ", "اإل", "دلوقيت", "بيستىن", "عرشين", "شغالني")


def _post(url: str, payload: dict, timeout: int = 240) -> dict:
    body = json.dumps(payload, ensure_ascii=False).encode()
    for attempt in range(4):
        req = urllib.request.Request(
            url,
            data=body,
            headers={"Content-Type": "application/json"},
            method="POST",
        )
        try:
            with urllib.request.urlopen(req, timeout=timeout) as r:
                return json.loads(r.read().decode())
        except urllib.error.HTTPError as e:
            raw = e.read().decode()[:400]
            # the keyless endpoint allows one reply every 45 seconds per network
            m = re.search(r"Retry after (\d+)s", raw)
            if e.code == 402 and m and attempt < 3:
                time.sleep(int(m.group(1)) + 3)
                continue
            raise RuntimeError("text endpoint %s: %s" % (e.code, raw[:200]))
    raise RuntimeError("text endpoint kept refusing")


def _extract_json(raw: str) -> dict:
    t = str(raw or "").strip()
    t = re.sub(r"^```(?:json)?|```$", "", t, flags=re.M).strip()
    i, j = t.find("{"), t.rfind("}")
    if i < 0 or j < 0:
        raise ValueError("no json in answer")
    return json.loads(t[i : j + 1])


def _clean(plan: dict, title: str, subject: str) -> dict:
    chapters = plan.get("chapters") or [{"id": "c1", "title": title}]
    cid = chapters[0].get("id") or "c1"
    scenes = []
    for n, s in enumerate(plan.get("scenes") or [], 1):
        narr = re.sub(r"\s+", " ", str(s.get("narration") or "")).strip()
        if len(narr) < 20:
            continue
        kind = str((s.get("visual") or {}).get("kind") or "statement").lower()
        if kind not in KINDS:
            kind = "statement"
        scenes.append({
            "id": "s%d" % n,
            "chapter_id": s.get("chapter_id") or cid,
            "narration": narr,
            "callout": re.sub(r"\s+", " ", str(s.get("callout") or "")).strip()[:60],
            "highlight": "",
            "on_screen": [str(x)[:40] for x in (s.get("on_screen") or [])][:5],
            "duration_sec": None,
            "visual": {"kind": kind},
        })
    if len(scenes) < 4:
        raise ValueError("plan came back with %d usable scenes" % len(scenes))
    return {
        "title": plan.get("title") or title,
        "subject": plan.get("subject") or subject,
        "lang": "ar-EG",
        "chapters": chapters,
        "scenes": scenes,
    }


def garbled(plan: dict) -> list:
    """Narration that still carries the PDF's transposed letters."""
    bad = []
    for s in plan.get("scenes") or []:
        text = " " + (s.get("narration") or "") + " "
        hits = [g for g in GARBLED if g in text]
        if hits:
            bad.append((s.get("id"), hits))
    return bad


def via_pollinations(text: str, title: str, subject: str, timeout: int = 240, tries: int = 2) -> dict:
    last = None
    for attempt in range(tries):
        note = "" if attempt == 0 else "\n\nThe last answer copied the source's broken spelling. Write it again from scratch, in normal Arabic spelling, in your own words."
        body = {
            "model": "openai",
            "messages": [
                {"role": "system", "content": SYSTEM},
                {"role": "user", "content": "Lecture title: %s\nSubject: %s\n\nSource text:\n%s%s" % (title, subject, text[:24000], note)},
            ],
            "temperature": 0.4 + 0.2 * attempt,
            "max_tokens": 4000,
        }
        j = _post(POLLINATIONS, body, timeout=timeout)
        raw = ((j.get("choices") or [{}])[0].get("message") or {}).get("content") or ""
        plan = _clean(_extract_json(raw), title, subject)
        bad = garbled(plan)
        if not bad:
            return plan
        last = plan
        print("attempt %d still copied the source in %d scenes" % (attempt + 1, len(bad)), file=sys.stderr)
    return last


PROVIDERS = {"pollinations": via_pollinations}


def generate(text: str, title: str, subject: str, provider: str = "pollinations") -> dict:
    return PROVIDERS[provider](text, title, subject)


def main() -> int:
    args = sys.argv[1:]
    src, title, subject, out = args[0], args[1], args[2], args[3]
    text = open(src, encoding="utf-8").read()
    plan = generate(text, title, subject)
    with open(out, "w", encoding="utf-8") as f:
        json.dump(plan, f, ensure_ascii=False, indent=1)
    print("scenes", len(plan["scenes"]), "garbled", len(garbled(plan)))
    for s in plan["scenes"]:
        print("-", s["id"], s["visual"]["kind"], "|", s["callout"], "|", s["narration"][:110])
    return 0


if __name__ == "__main__":
    sys.exit(main())
