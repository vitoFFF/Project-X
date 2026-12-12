#!/usr/bin/env python3
"""
Finds which files in the project define the 6 Toy Store projects
and shows exact line numbers + surrounding structure.
"""

from pathlib import Path

TARGETS = [
    "RetroFlip Clock",
    "FireFly Jar Swarm",
    "Kinetic Display",
    "Modular Smart Home Command Center",
    "Geometric Shadow Mapper",
    "Connected Woodworks Monthly Club",
]

SKIP_DIRS = {".git", "node_modules", ".next", ".venv", "__pycache__"}
EXTS = {".html", ".htm", ".js", ".mjs", ".cjs", ".ts", ".tsx", ".jsx", ".json", ".vue", ".svelte", ".md"}

def main():
    # Start two levels up (matching ../../index.html#/toy), fallback to current dir
    root = Path("../..").resolve()
    if not (root / "index.html").exists():
        root = Path(".").resolve()

    print(f"Scanning under: {root}\n")
    found_any = False

    for path in sorted(root.rglob("*")):
        if not path.is_file():
            continue
        if any(part in SKIP_DIRS for part in path.parts):
            continue
        if path.suffix.lower() not in EXTS or ".bak" in path.name:
            continue

        try:
            text = path.read_text(encoding="utf-8", errors="ignore")
        except OSError:
            continue

        hits = [t for t in TARGETS if t.lower() in text.lower()]
        if not hits:
            continue

        found_any = True
        print(f"=== FILE: {path} ===")
        print(f"    Matches ({len(hits)}): {', '.join(hits)}")

        lines = text.splitlines()
        for t in hits:
            for idx, line in enumerate(lines, start=1):
                if t.lower() in line.lower():
                    if len(line) > 400:
                        pos = line.lower().find(t.lower())
                        snippet = line[max(0, pos - 90): pos + len(t) + 90]
                        print(f"    Line {idx} [MINIFIED BUNDLE]: ...{snippet}...")
                    else:
                        start = max(0, idx - 3)
                        end = min(len(lines), idx + 3)
                        print(f"    --- Around line {idx} ({t}) ---")
                        for n in range(start, end):
                            print(f"      {n + 1:4d}: {lines[n]}")
                    break
        print()

    if not found_any:
        print("No matches found under that root. Try running this script from your site's root folder.")

if __name__ == "__main__":
    main()