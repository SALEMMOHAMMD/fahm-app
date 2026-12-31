"""Derive the on-screen part of a scene from its narration.

The explain function returns a `visual` block per scene. Plans that come from
anywhere else (a hand-voiced chapter, an older plan) carry no visual, and the
frame still has to show something true to the narration. This module is the
fallback: it reads the narration and picks the kind and the content that the
words actually describe.

Nothing here invents facts: a tree is only built when the narration names a root
and says which side each number sits on, a code block only when the narration is
about code, and everything else is a statement.
"""
from __future__ import annotations

import re
from typing import Any, Dict, List

LATIN_TERM = re.compile(r"[A-Za-z][A-Za-z0-9_+\-#.]{1,}")
NUM = r"([0-9]+)"

TREE_HINTS = ("root", "شمال", "يمين", "subtree", "node", "شجرة", "ابنين", "ابن")
CODE_HINTS = ("if ", "return", "while", "for (", "function", "code", "الكود", "loop", "==")
STEP_HINTS = ("أول", "اول", "بعدين", "تاني", "تالت", "الخطوة", "step")


def english_terms(narration: str, limit: int = 3) -> List[str]:
    """The English technical terms a scene says, in the order they appear."""
    seen: List[str] = []
    for m in LATIN_TERM.finditer(str(narration or "")):
        w = m.group(0).strip(".-")
        if len(w) < 3:
            continue
        low = w.lower()
        if low in ("the", "and", "is", "this", "that", "a", "an"):
            continue
        if low not in [s.lower() for s in seen]:
            seen.append(w)
    return seen[:limit]


def _find_relations(text: str) -> Dict[str, Any]:
    """Pull a tree out of Arabic tree-talk.

    Understands: 'الـroot هو 4' / 'root هو 4', 'على شماله 1', 'وعلى يمينه 7',
    'تحت الـ7 فيه 6 و8', 'تحت الـ6 فيه 3'.
    Returns {nodes: [...], edges: [...]} with ids n<value>.
    """
    t = str(text or "")
    nodes: List[Dict[str, str]] = []
    edges: List[Dict[str, str]] = []

    def add(v: str) -> str:
        nid = "n%s" % v
        if not any(n["id"] == nid for n in nodes):
            nodes.append({"id": nid, "value": v})
        return nid

    root = None
    m = re.search(r"root\s*(?:هو|بتاعها|=\s*)\s*" + NUM, t) or re.search(r"الـ?root\s+" + NUM, t)
    if m:
        root = m.group(1)
        add(root)

    # "على شماله X" / "على يمينه Y" right after the root is named
    if root:
        for side, word in (("left", "شمال"), ("right", "يمين")):
            m = re.search(word + r"(?:ه|ها|ه\s*)?\s*" + NUM, t)
            if m:
                child = m.group(1)
                edges.append({"from": add(root), "to": add(child)})

    # "تحت الـA فيه B وC" — A's children
    for m in re.finditer(r"تحت\s+الـ?" + NUM + r"[^.]*?فيه\s+([0-9]+)(?:\s*(?:و|,)\s*([0-9]+))?", t):
        parent = m.group(1)
        for child in (m.group(2), m.group(3)):
            if child:
                edges.append({"from": add(parent), "to": add(child)})

    return {"nodes": nodes, "edges": edges}


def derive(scene: Dict[str, Any], chapter_state: Dict[str, Any] = None) -> Dict[str, Any]:
    """Return the visual block for a scene that has none."""
    narration = str(scene.get("narration") or "")
    highlight = str(scene.get("highlight") or "").strip()
    on_screen = [str(x) for x in (scene.get("on_screen") or [])]

    tree = _find_relations(narration)
    tree_words = sum(1 for w in TREE_HINTS if w in narration)
    if len(tree["nodes"]) >= 3 and tree_words >= 2:
        state = dict((chapter_state or {}).get("state") or {})
        if highlight.isdigit() and any(n["value"] == highlight for n in tree["nodes"]):
            state["current"] = "n" + highlight
        return {"kind": "tree", "tree": {"nodes": tree["nodes"], "edges": tree["edges"], "state": state}}

    if any(h in narration for h in CODE_HINTS):
        lines = [ln for ln in re.split(r"[.;،]", narration) if ln.strip()][:5]
        return {"kind": "code", "code": {"lines": lines, "highlight": 0}}

    if any(h in narration for h in STEP_HINTS) and len(on_screen) >= 2:
        return {"kind": "steps", "steps": {"items": on_screen, "current": 0}}

    return {"kind": "statement"}


def apply(plan: Dict[str, Any]) -> Dict[str, Any]:
    """Fill in on_screen and visual for every scene that lacks them.

    A chapter that opens a picture keeps that picture: once a tree is drawn, the
    rest of the chapter shows the same tree and only moves the marked node, which
    is how the app renders a visual chapter.
    """
    scenes = plan.get("scenes") or []
    visited: List[str] = []
    chapter_tree: Dict[str, Any] = {}
    for sc in scenes:
        if not sc.get("on_screen"):
            terms = english_terms(sc.get("narration") or "")
            sc["on_screen"] = terms[:3]
        cid = str(sc.get("chapter_id") or "")
        hl = str(sc.get("highlight") or "").strip()
        have = (sc.get("visual") or {}).get("kind")
        if not have:
            state = {"visited": [("n" + v) for v in visited if v]}
            sc["visual"] = derive(sc, {"state": state})
            if (sc["visual"].get("kind")) == "tree":
                chapter_tree[cid] = sc["visual"]["tree"]
            elif chapter_tree.get(cid) and (
                    (hl.isdigit() and any(n["value"] == hl for n in chapter_tree[cid]["nodes"]))
                    or any(w in (sc.get("narration") or "") for w in ("الشجرة", "tree", "BST", "node"))):
                # the chapter already has its picture and this scene walks it
                cur = ("n" + hl) if hl.isdigit() else None
                sc["visual"] = {"kind": "tree", "tree": {
                    "nodes": chapter_tree[cid]["nodes"],
                    "edges": chapter_tree[cid]["edges"],
                    "state": {"current": cur,
                              "visited": [("n" + v) for v in visited if v]},
                }}
        if hl.isdigit() and str(sc.get("slot") or "").upper() == "TEST":
            visited.append(hl)
    return plan
