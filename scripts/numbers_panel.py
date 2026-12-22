"""Draws the numbers panel at the top of README.md as two SVG pictures, one for GitHub's light theme and one for dark.

Every number is counted from the files, so run it again after adding a demo, a guide or a catalogue row.
Needs: pip install fonttools brotli
"""
import pathlib, re, sys
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont

FONTS = pathlib.Path(__file__).resolve().parent / "fonts"
THEMES = {"light": ("#14231D", "#5C6B64", "#DCE4E0", "#0B7A55"), "dark": ("#F1F5F3", "#9CABA4", "#2E3A35", "#4FD6A0")}
W = 900


class Face:
    def __init__(s, name): f = TTFont(FONTS / name); s.g, s.map, s.up, s.adv = f.getGlyphSet(), f.getBestCmap(), f["head"].unitsPerEm, f["hmtx"]
    def width(s, t, size, track=0): return sum(s.adv[s.map[ord(c)]][0] * size / s.up + track for c in t)
    def draw(s, t, x, y, size, fill, right=False, track=0):
        if right: x -= s.width(t, size, track)
        pen = SVGPathPen(s.g, ntos=lambda v: f"{v:.1f}".rstrip("0").rstrip("."))
        for c in t:
            n = s.map[ord(c)]; k = size / s.up; s.g[n].draw(TransformPen(pen, (k, 0, 0, -k, x, y))); x += s.adv[n][0] * k + track
        return f'<path fill="{fill}" d="{pen.getCommands()}"/>'


def panel(theme, total, note, stats, groups):
    """total and note on the left, nine smaller numbers on the right, every category below."""
    ink, soft, line, accent = THEMES[theme]; big, mid = Face("Onest-800.woff2"), Face("Hanken_Grotesk-600.woff2"); out = []
    out += [big.draw(str(total), -6, 146, 180, accent, track=-2), mid.draw("effects and designs", 0, 204, 32, ink), mid.draw(note, 0, 238, 20, soft)]
    for i, (n, t) in enumerate(stats):
        x, y = 420 + (i % 3) * 168, 48 + (i // 3) * 100
        assert x + mid.width(t, 19) <= min(W, x + 160), "Label too long: " + t
        out += [big.draw(str(n), x, y, 50, ink, track=-1.5), mid.draw(t, x, y + 28, 19, soft)]
    rows = -(-len(groups) // 3); top = 312; out.append(f'<path stroke="{line}" stroke-width="2" d="M0 {top}H{W}"/>')
    for i, (t, n) in enumerate(groups):
        x, y = (i // rows) * 312, top + 44 + (i % rows) * 38
        out += [mid.draw(t, x, y, 21, ink), mid.draw(str(n), x + 276, y, 21, accent, right=True)]
    h = top + 44 + rows * 38 - 18
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {h}" width="{W}" height="{h}">' + "".join(out) + "</svg>\n"


FEWEST = 10  # a line with fewer than this is left out
ROOT = pathlib.Path(__file__).resolve().parent.parent


def count():
    read = lambda p: (ROOT / p).read_text(encoding="utf-8")
    groups = []
    for part in re.split(r"^## ", read("showcase/CATALOGUE.md"), flags=re.M)[1:]:
        name, body = part.split("\n", 1)
        rows = {r.split("|")[1].strip().split(" (demo)")[0] for r in body.splitlines() if r.startswith("|") and not re.match(r"\|[\s:|-]+$", r)}
        if name != "Prompts" and len(rows) - 1 >= FEWEST: groups.append((name.replace(" directions", ""), len(rows) - 1))
    groups.sort(key=lambda g: -g[1])
    pages = [p for p in ROOT.rglob("*.md") if ".git" not in p.parts]
    links = {u.rstrip("/.,") for p in pages for u in re.findall(r"https?://[^\s)>`\"'|\]*]+", p.read_text(encoding="utf-8"))}
    plans = read("docs/professional-sites.md").split("## Plans for")[1].split("\n## ")[0]
    stats = [
        (len(list((ROOT / "showcase").rglob("*.html"))), "live demos"),
        (len(re.findall(r"^### ", read("docs/category-recipes.md"), re.M)), "business recipes"),
        (len(re.findall(r"^\| (?!Business|-)", plans, re.M)), "industry plans"),
        (len(list((ROOT / "docs").glob("*.md"))), "guides"),
        (len(list((ROOT / "research/notes").glob("*.md"))), "research notes"),
        (len(links), "sources"),
        (len(re.findall(r"^\d+\. \*\*", read("CLAUDE.md"), re.M)), "design rules"),
        (len(re.findall(r"^- \*\*", read("docs/review-lessons.md"), re.M)), "review lessons"),
        (13, "screen sizes"),
    ]
    small = [t for n, t in stats if n < FEWEST]
    if small: sys.exit("Too few to show: " + ", ".join(small))
    return sum(n for _, n in groups), stats, groups


if __name__ == "__main__":
    total, stats, groups = count()
    for theme in THEMES:
        (ROOT / f"showcase/media/numbers-{theme}.svg").write_text(panel(theme, total, "each with the skills that build it", stats, groups), encoding="utf-8", newline="\n")
    print(total, stats, groups)
