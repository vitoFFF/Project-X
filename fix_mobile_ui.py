#!/usr/bin/env python3
"""
Fixes the mobile search-box vertical stretch bug and polishes all views & modals
for mobile screens (320px–768px) without breaking any desktop layouts.
"""

from __future__ import annotations

import re
import shutil
import sys
from datetime import datetime
from pathlib import Path

MOBILE_CSS_BLOCK = r"""
/* === MOBILE_UI_FIX_START === */
/* Global modal footer wrapping across viewports */
.modal-nav-group {
  flex-wrap: wrap;
}

.vm-dossier .vm-stat-v {
  overflow-wrap: anywhere;
}

/* Fix: prevent flex-basis: 260px from becoming 260px HEIGHT when stacked vertically */
@media (max-width: 760px) {
  .proj-subbar,
  .toolbar-top {
    flex-direction: column;
    align-items: stretch;
  }

  .search-box,
  .proj-search-box {
    flex: 0 0 auto !important;
    width: 100% !important;
    max-width: 100% !important;
    height: auto !important;
    min-height: 0 !important;
  }

  .search-box .search-input,
  body[data-route-view="projects"][data-projects-theme="botanical"] #view-projects .search-input {
    height: 42px;
    font-size: 16px; /* Prevents iOS Safari auto-zoom on focus */
  }
}

/* Mobile Header, Drawer, Engineering Bar & Modals */
@media (max-width: 640px) {
  .header-inner {
    height: 62px;
    gap: 8px;
  }

  .header-actions {
    gap: 6px;
  }

  .theme-trigger {
    padding: 0 9px;
    min-width: 38px;
    gap: 5px;
  }

  .mobile-drawer {
    max-height: calc(100dvh - 64px);
    overflow-y: auto;
    -webkit-overflow-scrolling: touch;
  }

  :root[data-style-theme] .mobile-drawer {
    background: var(--bg-nav);
    border-top-color: var(--border-hairline);
  }

  :root[data-style-theme] .mobile-nav-link {
    background: var(--bg-elevated);
    border-color: var(--border-hairline);
    color: var(--text-main);
  }

  :root[data-style-theme] .mobile-sub-link {
    background: var(--bg-subtle);
    border-color: var(--border-hairline);
    color: var(--text-soft);
  }

  /* Engineering Jump Bar safe wrapping on small screens */
  .eng-dock-wrap {
    width: 100%;
  }

  .eng-jumpbar {
    display: flex;
    flex-wrap: wrap;
    width: 100%;
    border-radius: 16px;
    gap: 4px;
  }

  .eng-jumpbar .filter-pill {
    flex: 1 1 auto;
    justify-content: center;
    height: 36px;
    padding: 0 12px;
    font-size: 11.5px;
  }

  /* Modal Mobile Layout & Button Wrapping */
  .modal-overlay {
    padding: 8px;
  }

  .modal-box {
    max-height: 92dvh;
    border-radius: 20px;
  }

  .modal-footer {
    flex-direction: column;
    align-items: stretch;
    gap: 8px;
  }

  .modal-nav-group {
    width: 100%;
    justify-content: space-between;
  }

  .modal-nav-group .modal-btn {
    flex: 1 1 auto;
    justify-content: center;
    min-height: 38px;
    padding: 7px 12px;
  }

  .pin-input {
    font-size: 16px;
  }
}

/* Fix double spacing under card images & polish small-screen card padding */
@media (max-width: 720px) {
  body[data-card-style="left-bleed"] #view-projects .project-card,
  body[data-card-style="right-inset"] #view-projects .project-card {
    gap: 0;
  }

  body[data-card-style="left-bleed"] #view-projects .project-card .card-media {
    margin: -20px -20px 14px -20px;
  }

  body[data-card-style="right-inset"] #view-projects .project-card .card-media {
    margin: 0 0 14px 0;
  }
}

@media (max-width: 520px) {
  body[data-card-style="left-bleed"] #view-projects .project-card,
  body[data-card-style="right-inset"] #view-projects .project-card,
  body[data-card-style="corner-inset"] #view-projects .project-card {
    padding: 16px;
  }

  body[data-card-style="left-bleed"] #view-projects .project-card .card-media {
    width: calc(100% + 32px);
    height: 178px;
    margin: -16px -16px 14px -16px;
  }

  .project-title {
    font-size: 16.5px;
  }
}

@media (max-width: 440px) {
  :root[data-style-theme="botanical"] .brand-title {
    letter-spacing: 0.08em;
    font-size: 14px;
  }

  .deal-ledger {
    grid-template-columns: 1fr;
  }

  .deal-cell {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    padding: 8px 11px;
  }

  .deal-v {
    text-align: right;
  }

  .project-card-foot {
    flex-wrap: wrap;
    gap: 10px;
  }
}
/* === MOBILE_UI_FIX_END === */
"""


def main() -> int:
    root = Path.cwd()
    css_path = root / "styles.css"
    if not css_path.is_file():
        print(f"ERROR: styles.css not found in {root}", file=sys.stderr)
        return 1

    ts = datetime.now().strftime("%Y%m%d_%H%M%S")
    backup = root / f"_backup_before_mobile_fix_{ts}"
    backup.mkdir(parents=True, exist_ok=True)
    shutil.copy2(css_path, backup / "styles.css")
    print(f"[1/2] Backup saved to: {backup.name}/styles.css")

    raw = css_path.read_text(encoding="utf-8")
    nl = "\r\n" if "\r\n" in raw else "\n"
    text = raw.replace("\r\n", "\n")

    pat = re.compile(
        r"/\* === MOBILE_UI_FIX_START === \*/.*?/\* === MOBILE_UI_FIX_END === \*/",
        re.DOTALL,
    )
    clean = MOBILE_CSS_BLOCK.strip()
    if pat.search(text):
        updated = pat.sub(lambda _: clean, text, count=1)
    else:
        updated = text.rstrip() + "\n\n" + clean + "\n"

    css_path.write_text(updated.replace("\n", nl), encoding="utf-8")
    print("[2/2] Applied mobile responsiveness fixes to styles.css.")
    print("\nDone! Hard-refresh (Ctrl+Shift+R) and test in mobile view.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())