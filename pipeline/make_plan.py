#!/usr/bin/env python3
"""Build a plan.json from the chapter-one scene table and the v2 narration.

Used to prove the chain on the ten already-voiced scenes of the Data Structures
BST lecture: same scene shape the explain function returns, so the renderer and
the assembler do not care where the plan came from.
"""
from __future__ import annotations

import csv
import json
import sys

from . import visuals

BLOCKS = "/downloads/scene_blocks-dd44bfb8.tsv"
NARR = "/downloads/bst_narration_v2-b60e2fb1.tsv"

CHAPTER_TITLES = {"c1": "إيه الـ BST", "c2": "البحث في الـ BST"}


def main(out_path: str = "plan.json", limit: int = 10, chapter: str = "c1"):
    blocks = list(csv.DictReader(open(BLOCKS, encoding="utf-8"), delimiter="\t"))
    narr = {r["scene_id"]: r["new_narration"] for r in csv.DictReader(open(NARR, encoding="utf-8"), delimiter="\t")}
    rows = [b for b in blocks if b["chapter"] == chapter][:limit]
    scenes = []
    for b in rows:
        sid = b["scene_id"]
        scenes.append({
            "id": sid,
            "chapter_id": b["chapter"],
            "page": int(float(b["page"])) if b.get("page") else None,
            "narration": (narr.get(sid) or b["narration"]).strip(),
            "callout": (b.get("callout") or "").strip(),
            "highlight": (b.get("highlight") or "").strip(),
            "on_screen": [],
            "duration_sec": None,
            "visual": None,
            "slot": (b.get("slot") or "").strip(),
        })
    plan = {
        "title": "Binary Search Tree",
        "subject": "Data Structures",
        "lang": "ar-EG",
        "chapters": [{"id": chapter, "title": CHAPTER_TITLES.get(chapter, ""), "summary": ""}],
        "scenes": scenes,
    }
    plan = visuals.apply(plan)
    with open(out_path, "w", encoding="utf-8") as f:
        json.dump(plan, f, ensure_ascii=False, indent=1)
    for s in plan["scenes"]:
        print(s["id"], (s["visual"] or {}).get("kind"), "|", s["on_screen"], "|", s["callout"][:40])
    print("wrote", out_path, len(plan["scenes"]), "scenes")


if __name__ == "__main__":
    args = sys.argv[1:]
    out = args[0] if len(args) > 0 else "plan.json"
    lim = int(args[1]) if len(args) > 1 else 10
    ch = args[2] if len(args) > 2 else "c1"
    main(out, lim, ch)
