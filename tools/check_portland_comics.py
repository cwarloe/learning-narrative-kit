#!/usr/bin/env python3
"""Static preflight for unpublished Portland Desk comic-page review assets.

Run from any directory. This checks packaging, not narrative fidelity or visual
quality; review each plate against its matching brief before owner sign-off.
"""

from __future__ import annotations

import re
import struct
import sys
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
ART = ROOT / "docs/portland-desk/assets/comics"
BRIEFS = ROOT / "research/comics"
GALLERY = BRIEFS / "gallery"
EXPECTED = tuple(f"ep{i:02d}" for i in range(13))


def png_dimensions(path: Path) -> tuple[int, int]:
    with path.open("rb") as image:
        header = image.read(24)
    if len(header) < 24 or header[:8] != b"\x89PNG\r\n\x1a\n" or header[12:16] != b"IHDR":
        raise ValueError("not a valid PNG header")
    return struct.unpack(">II", header[16:24])


def main() -> int:
    errors: list[str] = []
    warnings: list[str] = []
    js_path = GALLERY / "gallery.js"
    html_path = GALLERY / "index.html"
    css_path = GALLERY / "gallery.css"

    for path in (js_path, html_path, css_path):
        if not path.is_file():
            errors.append(f"missing gallery file: {path.relative_to(ROOT)}")

    if js_path.is_file():
        js = js_path.read_text(encoding="utf-8")
        ids = re.findall(r'\bid:\s*["\'](ep\d\d)["\']', js)
        if ids != list(EXPECTED):
            errors.append(f"gallery chapter order is {ids!r}, expected {list(EXPECTED)!r}")

    for id_ in EXPECTED:
        path = ART / f"{id_}-page.png"
        brief = BRIEFS / f"episode-{id_[2:]}.md"
        if not brief.is_file():
            errors.append(f"missing source-grounded brief: {brief.relative_to(ROOT)}")
        if not path.is_file():
            errors.append(f"missing page art: {path.relative_to(ROOT)}")
            continue
        try:
            width, height = png_dimensions(path)
        except ValueError as exc:
            errors.append(f"{path.name}: {exc}")
            continue
        if width < 900 or height < 1350:
            errors.append(f"{path.name}: too small for readable review ({width}x{height})")
        if abs(width / height - 2 / 3) > 0.03:
            warnings.append(f"{path.name}: unusual portrait aspect ratio {width}x{height}")
        print(f"ok {path.name:18s} {width}x{height} {path.stat().st_size / 1024 / 1024:.1f} MiB")

    for filename in ("characters-ethan-jules-v1.png", "characters-supporting-v1.png"):
        path = ART / filename
        if not path.is_file():
            warnings.append(f"reference not present: {filename}")
        else:
            try:
                png_dimensions(path)
            except ValueError as exc:
                errors.append(f"{filename}: {exc}")

    for message in warnings:
        print(f"WARN: {message}", file=sys.stderr)
    for message in errors:
        print(f"FAIL: {message}", file=sys.stderr)
    if errors:
        print(f"Comic preflight: FAIL ({len(errors)} errors, {len(warnings)} warnings)")
        return 1
    print(f"Comic preflight: PASS ({len(EXPECTED)} pages, {len(warnings)} warnings)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
