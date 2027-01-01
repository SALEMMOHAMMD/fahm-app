"""Designed frames for a lecture scene, drawn from the plan's scene object.

One frame per scene, 1280x720, in the same look as the app: paper / plate / ink /
muted / accent, IBM Plex Sans Arabic, right-to-left Arabic with Latin terms kept
in Latin letters.

The scene shape is the one the explain function already produces:

  {id, chapter_id, narration, on_screen: [..], callout, highlight, duration_sec,
   visual: {kind: code|table|steps|diagram|tree|statement, ...}}

Nothing here reads the source PDF: the frame is designed from the plan, which is
what the app renders on screen today.
"""
from __future__ import annotations

import os
import re
from typing import Any, Dict, List, Tuple

from PIL import Image, ImageDraw, ImageFont
from PIL import features as _pil_features

# a Pillow built with libraqm (the CI wheel, and this machine) shapes and orders
# Arabic itself; a Pillow without it needs the manual reshaper + bidi pass.
_HAS_RAQM = bool(_pil_features.check("raqm"))

try:  # Arabic shaping is optional at import time so the module can be inspected
    import arabic_reshaper
    from bidi.algorithm import get_display
    _HAS_SHAPING = True
except Exception:  # pragma: no cover
    _HAS_SHAPING = False

W, H = 1280, 720

PAPER = (231, 222, 201)
PLATE = (211, 198, 169)
INK = (42, 38, 32)
MUTED = (87, 78, 63)
ACCENT = (122, 61, 14)
PAPER_SOFT = (238, 231, 214)
HAIRLINE = (198, 186, 161)
INK_SOFT = (108, 99, 84)

FONT_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "fonts")
FONT_FILES = {
    "regular": "IBMPlexSansArabic-Regular.ttf",
    "medium": "IBMPlexSansArabic-Medium.ttf",
    "semibold": "IBMPlexSansArabic-SemiBold.ttf",
    "bold": "IBMPlexSansArabic-Bold.ttf",
    "mono": "IBMPlexMono-Regular.ttf",
    "mono_bold": "IBMPlexMono-Medium.ttf",
}
_font_cache: Dict[Tuple[str, int], ImageFont.FreeTypeFont] = {}


def font(weight: str, size: int) -> ImageFont.FreeTypeFont:
    key = (weight, size)
    if key in _font_cache:
        return _font_cache[key]
    path = os.path.join(FONT_DIR, FONT_FILES.get(weight, FONT_FILES["regular"]))
    if not os.path.exists(path):
        path = os.path.join(FONT_DIR, FONT_FILES["regular"])
    f = ImageFont.truetype(path, size)
    _font_cache[key] = f
    return f


ARABIC_RE = re.compile(r"[\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFF]")


def shape(text: str) -> str:
    """Arabic that PIL draws the way a reader sees it.

    The two routes must never both run: handing pre-reordered text to a raqm
    build reverses it, which is exactly how the first CI video came out mirrored.
    """
    text = str(text or "")
    if _HAS_RAQM or not _HAS_SHAPING or not ARABIC_RE.search(text):
        return text
    return get_display(arabic_reshaper.reshape(text))


def wrap(draw: ImageDraw.ImageDraw, text: str, f: ImageFont.FreeTypeFont, max_w: float) -> List[str]:
    """Wrap on the logical text (word by word), then shape each line for drawing."""
    words = str(text or "").split()
    if not words:
        return []
    lines, cur = [], words[0]
    for w in words[1:]:
        trial = cur + " " + w
        if draw.textlength(shape(trial), font=f) <= max_w:
            cur = trial
        else:
            lines.append(cur)
            cur = w
    lines.append(cur)
    return lines


def draw_rtl(draw, xy_right_top, text, f, fill, line_gap=1.35, max_w=None):
    x, y = xy_right_top
    lines = wrap(draw, text, f, max_w) if max_w else [text]
    lh = int(f.size * line_gap)
    for ln in lines:
        s = shape(ln)
        wpx = draw.textlength(s, font=f)
        draw.text((x - wpx, y), s, font=f, fill=fill)
        y += lh
    return y


def center_line(draw, text, f, fill, y):
    s = shape(text)
    wpx = draw.textlength(s, font=f)
    draw.text((W / 2 - wpx / 2, y), s, font=f, fill=fill)


# ---------------------------------------------------------------- visual kinds

def _nodes_edges(visual: Dict[str, Any]):
    v = visual or {}
    for key in ("tree", "diagram"):
        if isinstance(v.get(key), dict):
            v = v[key]
            break
    nodes = v.get("nodes") or []
    edges = v.get("edges") or []
    clean_nodes = []
    for i, n in enumerate(nodes):
        if isinstance(n, dict):
            clean_nodes.append({"id": str(n.get("id", i)),
                                "value": str(n.get("value", n.get("label", n.get("id", i))))})
        else:
            clean_nodes.append({"id": str(i), "value": str(n)})
    ids = {n["id"] for n in clean_nodes}
    clean_edges = []
    for e in edges:
        if isinstance(e, dict):
            a, b = str(e.get("from", e.get("source", ""))), str(e.get("to", e.get("target", "")))
        elif isinstance(e, (list, tuple)) and len(e) >= 2:
            a, b = str(e[0]), str(e[1])
        else:
            continue
        if a in ids and b in ids:
            clean_edges.append({"from": a, "to": b})
    return clean_nodes, clean_edges, (v.get("state") or {})


def _layout(nodes, edges, box) -> Dict[str, Tuple[float, float]]:
    """Tidy tree: x from the in-order position, y from the depth.

    A child whose value is smaller than its parent sits on the left, which is what
    a reader of a search tree expects and what keeps the edges from crossing.
    """
    bx, by, bw, bh = box
    ids = [n["id"] for n in nodes]
    value = {n["id"]: n["value"] for n in nodes}
    kids: Dict[str, List[str]] = {}
    has_parent = set()
    for e in edges:
        kids.setdefault(e["from"], []).append(e["to"])
        has_parent.add(e["to"])

    def order_key(a, b):
        try:
            return float(value[a]) - float(value[b])
        except Exception:
            return 0
    for k in kids:
        kids[k].sort(key=lambda c: (float(value[c]) if re.match(r"^-?\d+(\.\d+)?$", value[c]) else 0))

    roots = [i for i in ids if i not in has_parent] or ids[:1]
    depth: Dict[str, int] = {}
    inorder: List[str] = []

    def walk(nid, d, guard=0):
        if nid in depth or guard > 64:
            return
        depth[nid] = d
        ch = kids.get(nid, [])
        if ch:
            walk(ch[0], d + 1, guard + 1)
        inorder.append(nid)
        for c in ch[1:]:
            walk(c, d + 1, guard + 1)

    for r in roots:
        walk(r, 0)
    for i in ids:
        if i not in depth:
            depth[i] = 0
            inorder.append(i)

    max_d = max(depth.values()) if depth else 0
    n = max(1, len(inorder))
    pos: Dict[str, Tuple[float, float]] = {}
    for idx, nid in enumerate(inorder):
        x = bx + bw * ((idx + 0.5) / n)
        y = by + bh * ((depth[nid] + 0.5) / (max_d + 1))
        pos[nid] = (x, y)
    return pos


def draw_tree(draw, visual, box, state_override=None):
    nodes, edges, state = _nodes_edges(visual)
    if not nodes:
        return
    if state_override:
        state = {**state, **state_override}
    pos = _layout(nodes, edges, box)
    r = 34 if len(nodes) <= 10 else 26
    cur = str(state.get("current")) if state.get("current") is not None else None
    visited = {str(v) for v in (state.get("visited") or [])}
    pending = {str(v) for v in (state.get("pending") or [])}

    for e in edges:
        a, b = pos[e["from"]], pos[e["to"]]
        draw.line([a, b], fill=(160, 147, 122), width=3)
    for n in nodes:
        x, y = pos[n["id"]]
        if n["id"] == cur:
            fill, outline, width = (245, 234, 208), ACCENT, 6
        elif n["id"] in visited:
            fill, outline, width = INK, INK, 2
        elif n["id"] in pending:
            fill, outline, width = PLATE, MUTED, 2
        else:
            fill, outline, width = PAPER_SOFT, INK, 3
        draw.ellipse([x - r, y - r, x + r, y + r], fill=fill, outline=outline, width=width)
        f = font("semibold", 26 if r > 30 else 20)
        s = shape(n["value"])
        wpx = draw.textlength(s, font=f)
        draw.text((x - wpx / 2, y - f.size * 0.66), s, font=f, fill=PAPER if fill == INK else INK)


def draw_code(draw, visual, box):
    v = visual or {}
    code = v.get("code") if isinstance(v.get("code"), dict) else v
    lines = code.get("lines") or code.get("code") or []
    hl = code.get("highlight")
    if isinstance(hl, str) and hl.isdigit():
        hl = int(hl)
    if not lines:
        return
    bx, by, bw, bh = box
    f = font("mono", 25)
    lh = 38
    pad = 26
    block_h = min(bh, lh * len(lines) + pad * 2)
    draw.rounded_rectangle([bx, by, bx + bw, by + block_h], radius=16, fill=(250, 247, 238),
                           outline=HAIRLINE, width=2)
    y = by + pad
    for i, ln in enumerate(lines):
        if hl == i:
            draw.rounded_rectangle([bx + 10, y - 6, bx + bw - 10, y + lh - 8], radius=8, fill=(232, 219, 190))
        draw.text((bx + pad, y), str(ln), font=f, fill=INK)
        y += lh


def draw_table(draw, visual, box):
    v = visual or {}
    t = v.get("table") if isinstance(v.get("table"), dict) else v
    headers = t.get("headers") or []
    rows = t.get("rows") or []
    if not headers and rows and isinstance(rows[0], list):
        headers, rows = rows[0], rows[1:]
    if not headers and not rows:
        return
    bx, by, bw, bh = box
    cols = max([len(headers)] + [len(r) for r in rows]) if (headers or rows) else 0
    if cols == 0:
        return
    fh = font("semibold", 23)
    fr = font("regular", 22)
    row_h = 48
    col_w = bw / cols
    y = by
    if headers:
        draw.rounded_rectangle([bx, y, bx + bw, y + row_h], radius=10, fill=INK)
        for c, h in enumerate(headers):
            cx = bx + bw - col_w * (c + 0.5)
            s = shape(str(h))
            draw.text((cx - draw.textlength(s, font=fh) / 2, y + 12), s, font=fh, fill=PAPER)
        y += row_h + 4
    for i, r in enumerate(rows):
        if y + row_h > by + bh:
            break
        if i % 2 == 0:
            draw.rounded_rectangle([bx, y, bx + bw, y + row_h], radius=8, fill=(236, 228, 209))
        for c, cell in enumerate(r):
            cx = bx + bw - col_w * (c + 0.5)
            s = shape(str(cell))
            draw.text((cx - draw.textlength(s, font=fr) / 2, y + 12), s, font=fr, fill=INK)
        y += row_h + 4


def draw_steps(draw, visual, box):
    v = visual or {}
    st = v.get("steps") if isinstance(v.get("steps"), dict) else v
    items = st.get("items") or []
    cur = st.get("current")
    if not items:
        return
    bx, by, bw, bh = box
    f = font("medium", 26)
    fn = font("bold", 21)
    y = by
    step_h = min(84, int(bh / max(1, len(items))))
    for i, it in enumerate(items):
        active = (cur is not None and int(cur) == i)
        fill = (240, 226, 197) if active else (246, 242, 231)
        outline = ACCENT if active else HAIRLINE
        draw.rounded_rectangle([bx, y, bx + bw, y + step_h - 10], radius=14, fill=fill, outline=outline,
                               width=4 if active else 2)
        cx, cy = bx + bw - 34, y + (step_h - 10) / 2
        draw.ellipse([cx - 18, cy - 18, cx + 18, cy + 18], fill=ACCENT if active else PLATE)
        s = shape(str(i + 1))
        draw.text((cx - draw.textlength(s, font=fn) / 2, cy - 13), s, font=fn,
                  fill=PAPER if active else INK)
        draw_rtl(draw, (bx + bw - 70, y + 14), str(it), f, INK, max_w=bw - 120)
        y += step_h


# ---------------------------------------------------------------- the frame

def _visual_kind(scene: Dict[str, Any]) -> str:
    v = scene.get("visual") or {}
    k = str(v.get("kind") or scene.get("visual_kind") or scene.get("kind") or "statement").lower()
    return k if k in ("tree", "code", "table", "steps", "diagram", "statement") else "statement"


def render(scene: Dict[str, Any], out_path: str, chapter_title: str = "", idx: int = 1, total: int = 1,
           title: str = "", footer: str = "") -> str:
    img = Image.new("RGB", (W, H), PAPER)
    draw = ImageDraw.Draw(img)

    draw.rectangle([0, 0, W, 6], fill=ACCENT)

    # header: chapter on the right, counter on the left, hairline under both
    if chapter_title:
        draw_rtl(draw, (W - 64, 38), chapter_title, font("medium", 24), MUTED, max_w=780)
    counter = "%02d / %02d" % (idx, total)
    f_cnt = font("mono", 20)
    draw.text((64, 42), counter, font=f_cnt, fill=INK_SOFT)
    draw.text((64 + draw.textlength(counter, font=f_cnt) + 16, 42), "FAHM", font=font("mono", 18), fill=(170, 158, 134))
    draw.line([(64, 88), (W - 64, 88)], fill=HAIRLINE, width=1)

    kind = _visual_kind(scene)
    callout = str(scene.get("callout") or "").strip()
    on_screen = [str(x) for x in (scene.get("on_screen") or []) if str(x).strip()]
    highlight = str(scene.get("highlight") or "").strip()

    top = 116
    bottom = H - 64

    if kind == "statement":
        # a statement frame is the one line the scene is about, said big
        body = callout or (on_screen[0] if on_screen else "") or str(scene.get("narration") or "")
        secondary = highlight if highlight and highlight != body else ""
        f_big = font("semibold", 68)
        lines = wrap(draw, body, f_big, W - 300)
        while len(lines) > 3 and f_big.size > 34:
            f_big = font("semibold", f_big.size - 6)
            lines = wrap(draw, body, f_big, W - 300)
        lh = int(f_big.size * 1.45)
        block_h = lh * len(lines) + (70 if secondary else 0)
        y = top + max(0, int((bottom - top - block_h) * 0.44))
        draw.rectangle([W / 2 - 40, y - 34, W / 2 + 40, y - 28], fill=ACCENT)
        for ln in lines:
            center_line(draw, ln, f_big, INK, y)
            y += lh
        if secondary:
            center_line(draw, secondary, font("medium", 30), MUTED, y + 24)
        img.save(out_path, "PNG")
        return out_path

    # a picture scene: labels top-right, the picture in the middle, the takeaway below
    y = top
    if on_screen:
        f_lab = font("semibold", 26)
        # RTL list: the bullets sit on one right-hand line and the labels run left
        # from it, whatever their length.
        bullet_x = W - 64
        for lab in on_screen[:3]:
            s = shape(lab)
            wpx = draw.textlength(s, font=f_lab)
            draw.ellipse([bullet_x - 12, y + 13, bullet_x - 2, y + 23], fill=ACCENT)
            draw.text((bullet_x - 30 - wpx, y), s, font=f_lab, fill=INK)
            y += 44

    callout_h = 0
    if callout:
        f_call = font("medium", 28)
        lines = wrap(draw, callout, f_call, W - 260)
        callout_h = 36 + int(f_call.size * 1.45) * len(lines)
        band_top = H - 48 - callout_h
        draw.rounded_rectangle([64, band_top, W - 64, H - 48], radius=16, fill=PAPER_SOFT, outline=HAIRLINE, width=2)
        draw.rectangle([W - 70, band_top + 12, W - 64, H - 56], fill=ACCENT)
        yy = band_top + 18
        for ln in lines:
            s = shape(ln)
            draw.text((W - 88 - draw.textlength(s, font=f_call), yy), s, font=f_call, fill=ACCENT)
            yy += int(f_call.size * 1.45)

    visual_top = max(y, top) + 10
    visual_bottom = (H - 48 - callout_h - 20) if callout_h else bottom
    box = (150, visual_top, W - 320, max(140, visual_bottom - visual_top))
    if kind in ("tree", "diagram"):
        # centre the tree inside the frame instead of stretching it edge to edge
        draw_tree(draw, scene.get("visual") or {}, (140, visual_top, W - 280, max(140, visual_bottom - visual_top)))
    elif kind == "code":
        draw_code(draw, scene.get("visual") or {}, box)
    elif kind == "table":
        draw_table(draw, scene.get("visual") or {}, box)
    elif kind == "steps":
        draw_steps(draw, scene.get("visual") or {}, box)

    if footer:
        draw.text((64, H - 34), footer[:80], font=font("regular", 18), fill=INK_SOFT)

    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    img.save(out_path, "PNG")
    return out_path


def render_all(scenes: List[Dict[str, Any]], out_dir: str, chapters: List[Dict[str, Any]] = None,
               title: str = "") -> List[Dict[str, Any]]:
    chapters = chapters or []
    ch_titles = {str(c.get("id")): str(c.get("title") or "") for c in chapters}
    out = []
    total = len(scenes)
    for i, sc in enumerate(scenes, 1):
        sid = str(sc.get("id") or ("s%d" % i))
        ch = ch_titles.get(str(sc.get("chapter_id")), "")
        png = os.path.join(out_dir, "%s.png" % sid)
        render(sc, png, chapter_title=ch, idx=i, total=total, title=title)
        out.append({"id": sid, "png": png, "chapter_id": str(sc.get("chapter_id") or "")})
    return out
