#!/usr/bin/env python3
"""
π × ARCHITECT — Safe Read-Only Project Inspector
Extracts directory inventory, demoLive disk alignment, sw.js/serve_architect.py snippets,
and prompt format into `project_inspection_report.txt` without modifying any project files.
"""

from __future__ import annotations

import json
import re
import sys
from pathlib import Path

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")


def read_text_safe(path: Path, max_chars: int = 12000) -> str:
    try:
        txt = path.read_text(encoding="utf-8")
        return txt[:max_chars] + ("\n... [truncated]" if len(txt) > max_chars else "")
    except Exception as exc:
        return f"<unreadable: {exc}>"


def main() -> int:
    root = Path(".").resolve()
    lines: list[str] = [
        f"=== π × ARCHITECT READ-ONLY INSPECTION ===",
        f"Root: {root}",
        "",
        "--- 1. TOP-LEVEL FILES ---",
    ]

    for item in sorted(root.iterdir(), key=lambda p: (p.is_file(), p.name.lower())):
        if item.name.startswith("."):
            continue
        kind = "DIR " if item.is_dir() else "FILE"
        size = f"{item.stat().st_size:,} B" if item.is_file() else ""
        lines.append(f"  [{kind}] {item.name} {size}".rstrip())

    # 2. Demo/ inventory
    demo_dir = root / "Demo"
    lines.append("\n--- 2. DEMO HTML FILES ON DISK ---")
    if demo_dir.is_dir():
        demos = sorted(demo_dir.rglob("*.html"))
        lines.append(f"Total .html files in Demo/: {len(demos)}")
        for d in demos:
            lines.append(f"  - {d.relative_to(root).as_posix()} ({d.stat().st_size:,} B)")
    else:
        lines.append("  Demo/ folder not found.")

    # 3. prompts/ inventory + 1 sample header
    prompts_dir = root / "prompts"
    lines.append("\n--- 3. PROMPTS INVENTORY & SAMPLE ---")
    if prompts_dir.is_dir():
        pfiles = sorted(prompts_dir.glob("*"))
        lines.append(f"Total files in prompts/: {len(pfiles)}")
        for p in pfiles[:15]:
            lines.append(f"  - {p.name} ({p.stat().st_size:,} B)")
        if len(pfiles) > 15:
            lines.append(f"  ... (+{len(pfiles) - 15} more)")
        if pfiles:
            lines.append(f"\n[Sample: {pfiles[0].name}]")
            lines.append(read_text_safe(pfiles[0], max_chars=2500))
    else:
        lines.append("  prompts/ folder not found.")

    # 4. Check app.js demoLive vs disk reality
    app_js = root / "app.js"
    lines.append("\n--- 4. APP.JS DEMO-LIVE VS DISK AUDIT ---")
    if app_js.is_file():
        js_txt = app_js.read_text(encoding="utf-8")
        # Quick regex summary per project block
        ids = re.findall(r'["\']?id["\']?\s*:\s*"(\d+)"', js_txt)
        demos_ref = re.findall(r'["\']?demo["\']?\s*:\s*"([^"]+)"', js_txt)
        lines.append(f"Detected project IDs in app.js: {len(ids)} ({', '.join(ids)})")
        missing_on_disk = [d for d in demos_ref if not (root / d).is_file()]
        existing_on_disk = [d for d in demos_ref if (root / d).is_file()]
        lines.append(f"Referenced demo paths existing on disk: {len(existing_on_disk)}")
        lines.append(f"Referenced demo paths missing on disk:  {len(missing_on_disk)}")
    else:
        lines.append("  app.js not found.")

    # 5. Unseen infrastructure files (serve_architect.py, sw.js, manifest.webmanifest)
    for extra_name in ("serve_architect.py", "sw.js", "manifest.webmanifest"):
        p = root / extra_name
        lines.append(f"\n--- 5. {extra_name.upper()} ---")
        if p.is_file():
            lines.append(read_text_safe(p, max_chars=8000))
        else:
            lines.append(f"  {extra_name} not found.")

    report = "\n".join(lines)
    out_file = root / "project_inspection_report.txt"
    out_file.write_text(report, encoding="utf-8")
    print(f"✔ Read-only report saved to: {out_file.name}")
    print("  No project files were modified.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())