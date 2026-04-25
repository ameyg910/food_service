#!/usr/bin/env python3
"""
build.py — Assembles partials/*.html into a single dist/index.html.

Static sites can't <include> HTML files natively, so this build step
concatenates the section partials into a single deployable file that
references css/styles.css and js/main.js.

Run:  python3 build.py
Output: dist/index.html
"""
import os
import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parent
PARTIALS = ROOT / "partials"
DIST = ROOT / "dist"

SECTION_ORDER = [
    "nav.html",
    "hero.html",
    "problem.html",
    "solution.html",
    "transformations.html",
    "how-it-works.html",
    "pricing.html",
    "testimonials.html",
    "demo.html",
    "final-cta.html",
    "footer.html",
]

HEAD = """<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Plated — AI Food Photography for Restaurants | More Orders, Better Visuals</title>
<meta name="description" content="Premium AI-generated food images for Zomato, Swiggy & your menu. Turn boring photos into high-converting visuals that drive +30% more orders." />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Fraunces:wght@400;500;600;700&family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
<link rel="stylesheet" href="css/styles.css" />
<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
</head>
<body>

<!-- Custom cursor -->
<div class="cursor-dot"></div>
<div class="cursor-ring"></div>
"""

TAIL = """
<script type="module" src="js/main.js"></script>
</body>
</html>
"""

def assemble():
    DIST.mkdir(exist_ok=True)
    out = [HEAD]
    for name in SECTION_ORDER:
        path = PARTIALS / name
        if not path.exists():
            raise SystemExit(f"Missing partial: {path}")
        out.append(path.read_text())
        out.append("\n")
    out.append(TAIL)
    final = "".join(out)
    (DIST / "index.html").write_text(final)

    # Copy CSS, JS, and assets into dist so it's self-contained
    for folder in ("css", "js", "assets"):
        src = ROOT / folder
        dst = DIST / folder
        if dst.exists():
            shutil.rmtree(dst)
        shutil.copytree(src, dst)

    size_kb = (DIST / "index.html").stat().st_size / 1024
    print(f"Built dist/index.html ({size_kb:.1f} KB)")
    print(f"Open: {DIST / 'index.html'}")

if __name__ == "__main__":
    assemble()
