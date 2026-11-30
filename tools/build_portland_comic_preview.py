#!/usr/bin/env python3
"""Stage a new, independent static Sites preview for Portland Desk comics.

This script never registers, publishes, or updates a Site. It copies the
already-authored Docsify reader and the separate comic review gallery into a
new staging project alongside this repository. It is safe to re-run as new
wordless page PNGs arrive. The existing private prototype is untouched.

Usage from the Learning Narrative Kit repository root:

    python3 tools/build_portland_comic_preview.py --allow-incomplete
    python3 tools/build_portland_comic_preview.py

The first form stages whatever artwork exists; the second refuses to stage
unless all thirteen episode plates are present and valid PNG files.
"""

from __future__ import annotations

import argparse
import json
import shutil
import sys
from pathlib import Path


ROOT = Path(__file__).resolve().parent.parent
DEFAULT_STAGE = ROOT.parent / "harrowmere-comic-review-site"
EPISODES = tuple(f"ep{number:02d}-page.png" for number in range(13))
GALLERY_FILES = ("index.html", "gallery.css", "gallery.js")
PNG_SIGNATURE = b"\x89PNG\r\n\x1a\n"

ROOT_REDIRECT = """<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta http-equiv="refresh" content="0;url=docs/portland-desk/comic-review/">
  <title>Portland Desk · Comic Review</title>
</head>
<body>
  <main>
    <h1>Portland Desk comic review</h1>
    <p>Continue to the <a href="docs/portland-desk/comic-review/">private comic gallery</a>.</p>
  </main>
</body>
</html>
"""


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "--staging-dir",
        type=Path,
        default=DEFAULT_STAGE,
        help=f"Separate Sites staging project directory (default: {DEFAULT_STAGE})",
    )
    parser.add_argument(
        "--allow-incomplete",
        action="store_true",
        help="Stage available art while some episode PNGs are still being generated",
    )
    return parser.parse_args()


def require_source(path: Path) -> None:
    if not path.is_file():
        raise ValueError(f"Required source file is missing: {path}")


def check_episode_art(art_dir: Path, allow_incomplete: bool) -> list[str]:
    missing: list[str] = []
    for filename in EPISODES:
        source = art_dir / filename
        if not source.is_file():
            missing.append(filename)
            continue
        with source.open("rb") as stream:
            if stream.read(len(PNG_SIGNATURE)) != PNG_SIGNATURE:
                raise ValueError(f"Invalid PNG signature: {source}")
    if missing and not allow_incomplete:
        raise ValueError(
            f"{len(missing)} comic page PNGs are missing: {', '.join(missing)}. "
            "Use --allow-incomplete for a staged preflight preview."
        )
    return missing


def ensure_manifest(stage: Path) -> Path:
    manifest_path = stage / ".openai" / "hosting.json"
    manifest_path.parent.mkdir(parents=True, exist_ok=True)
    if manifest_path.exists():
        try:
            manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
        except (ValueError, UnicodeError) as exc:
            raise ValueError(f"Invalid existing hosting manifest: {manifest_path}") from exc
        static = manifest.get("static") if isinstance(manifest, dict) else None
        if not isinstance(static, dict) or static.get("directory") != "dist":
            raise ValueError(
                f"Existing hosting manifest differs from static.directory='dist': {manifest_path}. "
                "Refusing to overwrite Site identity or deployment settings."
            )
        # Preserve a project_id or other configuration after the owner creates
        # and privately registers the NEW Site. Never inject an ID here.
    else:
        manifest_path.write_text(
            json.dumps({"static": {"directory": "dist"}}, indent=2) + "\n",
            encoding="utf-8",
        )
    return manifest_path


def stage_preview(stage: Path, missing: list[str]) -> Path:
    docs_source = ROOT / "docs" / "portland-desk"
    gallery_source = ROOT / "research" / "comics" / "gallery"
    dist = stage / "dist"
    portland_dest = dist / "docs" / "portland-desk"
    gallery_dest = portland_dest / "comic-review"

    stage.mkdir(parents=True, exist_ok=True)
    ensure_manifest(stage)

    # The staging project is a generated copy; existing .git and .openai files
    # remain untouched. `dirs_exist_ok` updates artwork incrementally, without
    # removing other files that might be present in this separate Site source.
    shutil.copytree(docs_source, portland_dest, dirs_exist_ok=True)
    gallery_dest.mkdir(parents=True, exist_ok=True)
    for filename in GALLERY_FILES:
        shutil.copy2(gallery_source / filename, gallery_dest / filename)
    shutil.copy2(ROOT / "docs" / "tokens.css", dist / "docs" / "tokens.css")
    (dist / "index.html").write_text(ROOT_REDIRECT, encoding="utf-8")

    # Assert all paths used by the gallery, root redirect, and Docsify reading
    # links are present before reporting a usable staging output.
    expected = [
        dist / "index.html",
        dist / "docs" / "tokens.css",
        portland_dest / "index.html",
        portland_dest / "narrative" / "00-the-four-rubber-bands.md",
        portland_dest / "narrative" / "12-when-the-ticket-escalates.md",
        portland_dest / "assets" / "fonts" / "gagalin.otf",
        *(gallery_dest / filename for filename in GALLERY_FILES),
    ]
    for item in expected:
        require_source(item)
    for filename in EPISODES:
        if filename not in missing:
            require_source(portland_dest / "assets" / "comics" / filename)
    return dist


def main() -> int:
    args = parse_args()
    stage = args.staging_dir.resolve()
    if stage == ROOT or ROOT in stage.parents or stage in ROOT.parents:
        raise ValueError("Staging must be a separate project, not the source repository or its parent.")

    gallery = ROOT / "research" / "comics" / "gallery"
    for name in GALLERY_FILES:
        require_source(gallery / name)
    require_source(ROOT / "docs" / "tokens.css")
    require_source(ROOT / "docs" / "portland-desk" / "index.html")

    missing = check_episode_art(
        ROOT / "docs" / "portland-desk" / "assets" / "comics",
        args.allow_incomplete,
    )
    dist = stage_preview(stage, missing)
    print(f"STAGED: {dist}")
    print(f"SITE MANIFEST: {stage / '.openai' / 'hosting.json'}")
    print("PREVIEW ROOT: / (redirects to /docs/portland-desk/comic-review/)")
    print("CHAPTER READER: /docs/portland-desk/index.html#/narrative/00-the-four-rubber-bands")
    print(f"ART: {len(EPISODES) - len(missing)}/{len(EPISODES)} PNG pages staged")
    if missing:
        print(f"INCOMPLETE ART: {', '.join(missing)}")
    print("No Site registered or published. Existing Sites and source docs unchanged.")
    return 0


if __name__ == "__main__":
    try:
        raise SystemExit(main())
    except ValueError as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        raise SystemExit(2) from exc
