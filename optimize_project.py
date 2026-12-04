#!/usr/bin/env python3
"""
π × ARCHITECT — Mobile & Desktop Performance Optimizer
Preserves 100% of business logic, routing, PIN protection, themes, and visual luxury.
Safe, backup-first, and idempotent (safe to re-run).
"""

from __future__ import annotations

import datetime
import re
import shutil
import subprocess
import sys
from pathlib import Path


# ---------------------------------------------------------------------------
# Helpers
# ---------------------------------------------------------------------------

def read_text_preserve_eol(path: Path) -> tuple[str, str]:
    raw = path.read_bytes()
    text = raw.decode("utf-8")
    eol = "\r\n" if "\r\n" in text else "\n"
    return text.replace("\r\n", "\n"), eol


def write_text_with_eol(path: Path, norm_text: str, eol: str) -> None:
    out = norm_text.replace("\n", eol) if eol == "\r\n" else norm_text
    path.write_bytes(out.encode("utf-8"))


def replace_exact_once(text: str, old: str, new: str, label: str) -> str:
    count = text.count(old)
    if count != 1:
        raise RuntimeError(f"[{label}] Expected exactly 1 match, found {count}.")
    return text.replace(old, new, 1)


def replace_between(text: str, start_marker: str, end_marker: str, new_block: str, label: str) -> str:
    s_idx = text.find(start_marker)
    if s_idx == -1:
        raise RuntimeError(f"[{label}] Start marker not found: {start_marker[:60]!r}")
    e_idx = text.find(end_marker, s_idx)
    if e_idx == -1:
        raise RuntimeError(f"[{label}] End marker not found: {end_marker[:60]!r}")
    return text[:s_idx] + new_block + text[e_idx:]


def find_project_file(root: Path, filename: str) -> Path | None:
    direct = root / filename
    if direct.is_file():
        return direct
    matches = [p for p in root.rglob(filename) if ".optimize_backups" not in p.parts]
    return matches[0] if matches else None


# ---------------------------------------------------------------------------
# 1. styles.css
# ---------------------------------------------------------------------------

STYLES_PERF_BLOCK = """
/* === PERF_OPT_START === */
/* Zero-blur radial glow replacement (identical softness, zero offscreen blur layer) */
.god-light-source {
  top: -360px;
  left: -360px;
  width: 1020px;
  height: 1020px;
  background: radial-gradient(
    circle at 50% 50%,
    rgba(255, 250, 232, 0.52) 0%,
    rgba(255, 235, 178, 0.34) 16%,
    rgba(232, 186, 78, 0.17) 32%,
    rgba(212, 160, 36, 0.07) 50%,
    rgba(56, 189, 248, 0.022) 66%,
    transparent 80%
  );
  filter: none !important;
  will-change: transform, opacity;
}

:root[data-theme="light"] .god-light-source {
  background: radial-gradient(
    circle at 50% 50%,
    rgba(255, 255, 255, 0.90) 0%,
    rgba(255, 252, 240, 0.62) 20%,
    rgba(254, 240, 199, 0.24) 40%,
    rgba(245, 212, 130, 0.06) 58%,
    transparent 80%
  );
}

.god-light-haze {
  background: radial-gradient(
    ellipse 74% 66% at 18% 18%,
    rgba(255, 234, 176, 0.14) 0%,
    rgba(235, 188, 76, 0.085) 26%,
    rgba(212, 160, 36, 0.036) 52%,
    rgba(56, 189, 248, 0.012) 72%,
    transparent 90%
  );
  filter: none !important;
  will-change: auto;
}

:root[data-theme="light"] .god-light-haze {
  background: radial-gradient(
    ellipse 74% 66% at 18% 18%,
    rgba(255, 255, 255, 0.48) 0%,
    rgba(255, 251, 240, 0.20) 32%,
    rgba(255, 248, 228, 0.06) 58%,
    transparent 85%
  );
}

.god-light-rim-right {
  background: radial-gradient(
    circle at 60% 45%,
    rgba(56, 189, 248, 0.065) 0%,
    rgba(212, 160, 36, 0.11) 36%,
    transparent 74%
  );
  filter: none !important;
}

:root[data-theme="light"] .god-light-rim-right {
  background: radial-gradient(
    circle at 60% 45%,
    rgba(56, 189, 248, 0.065) 0%,
    rgba(255, 255, 255, 0.22) 40%,
    transparent 74%
  );
}

/* Prevent nested backdrop-filter passes on category wrappers (desktop + mobile) */
.category-group,
:root[data-style-theme="glacier"] .category-group,
:root[data-style-theme="arctic-noir"] .category-group {
  backdrop-filter: none !important;
  -webkit-backdrop-filter: none !important;
}

/* Skip offscreen layout & paint for 56+ project cards and 18 skill cards without clipping hover shadows */
.project-card,
.skill-card {
  content-visibility: auto;
  contain-intrinsic-size: auto 380px;
}

/* Isolate static editorial card layouts on desktop & mobile */
.pillar-card,
.flagship-card,
.portal-card,
.delivery-card,
.deeptech-card,
.opp-card {
  contain: layout style;
}

/* Mobile-tuned frosted blur & blending (preserves full visual sheen without thermal throttling) */
@media (max-width: 768px) {
  :root[data-theme="dark"] .god-light-overlay {
    mix-blend-mode: normal;
    opacity: 0.90;
  }

  .surface-card,
  :root[data-style-theme="glacier"] .surface-card,
  :root[data-style-theme="glacier"] .project-card,
  :root[data-style-theme="arctic-noir"] .surface-card,
  :root[data-style-theme="arctic-noir"] .project-card {
    backdrop-filter: blur(12px) saturate(145%);
    -webkit-backdrop-filter: blur(12px) saturate(145%);
  }
}

/* Prevent sticky hover highlights after tapping on touch devices */
@media (hover: none) {
  .nav-link:hover,
  .filter-pill:hover,
  .btn-secondary:hover,
  .tag-chip:hover {
    transform: none;
  }
}
/* === PERF_OPT_END === */
""".lstrip("\n")


def patch_styles_css(text: str) -> tuple[str, bool]:
    if "/* === PERF_OPT_START === */" in text:
        return text, False

    out, n_html = re.subn(
        r"(html\s*\{[^}]*?)overflow-x:\s*hidden;",
        lambda m: m.group(1) + "overflow-x: clip;",
        text,
        count=1,
    )
    if n_html != 1:
        raise RuntimeError("[styles.css] Could not locate 'html { ... overflow-x: hidden; }'")

    out = re.sub(
        r"(\.god-light-source\s*\{[^}]*?)filter:\s*blur\(36px\);",
        lambda m: m.group(1) + "filter: none;",
        out,
        count=1,
    )
    out = re.sub(
        r"(\.god-light-haze\s*\{[^}]*?)filter:\s*blur\(48px\);",
        lambda m: m.group(1) + "filter: none;",
        out,
        count=1,
    )
    out = re.sub(
        r"(\.god-light-rim-right\s*\{[^}]*?)filter:\s*blur\(42px\);",
        lambda m: m.group(1) + "filter: none;",
        out,
        count=1,
    )

    out = out.rstrip() + "\n\n" + STYLES_PERF_BLOCK
    return out, True


# ---------------------------------------------------------------------------
# 2. index.html
# ---------------------------------------------------------------------------

INDEX_HEAD_BOOT = """  <!-- PERF_THEME_BOOT_START -->
  <script>
    (function () {
      var r = document.documentElement;
      var presets = {
        botanical: ["light", "#eaefe9"],
        champagne: ["light", "#f8efe4"],
        glacier: ["light", "#edf3f8"],
        obsidian: ["dark", "#06080e"],
        "emerald-noir": ["dark", "#070b09"],
        "arctic-noir": ["dark", "#050b14"]
      };
      var pr = "glacier", lg = "ge";
      try {
        pr = localStorage.getItem("pi_theme_preset") || "glacier";
        lg = localStorage.getItem("pi_lang") || "ge";
      } catch (_) {}
      if (pr === "dark") pr = "obsidian";
      else if (pr === "light") pr = "botanical";
      if (!presets[pr]) pr = "glacier";
      r.setAttribute("data-theme", presets[pr][0]);
      r.setAttribute("data-style-theme", pr);
      r.setAttribute("lang", lg === "en" ? "en" : "ka");
      var m = document.getElementById("metaThemeColor");
      if (m) m.setAttribute("content", presets[pr][1]);
    })();
  </script>
  <!-- PERF_THEME_BOOT_END -->"""

INDEX_BODY_BOOT = """<!-- PERF_BODY_STYLE_START --><script>(function(){var d={botanical:"left-bleed",champagne:"corner-inset",glacier:"right-inset",obsidian:"left-bleed","emerald-noir":"left-bleed","arctic-noir":"right-inset"};var pr=document.documentElement.getAttribute("data-style-theme")||"glacier";var st=d[pr]||"left-bleed";try{st=localStorage.getItem("pi_card_style")||st;}catch(_){}if(st!=="left-bleed"&&st!=="right-inset"&&st!=="corner-inset")st="left-bleed";document.body.dataset.cardStyle=st;})();</script><!-- PERF_BODY_STYLE_END -->"""


def patch_index_html(text: str) -> tuple[str, bool]:
    if "<!-- PERF_THEME_BOOT_START -->" in text:
        return text, False

    out = replace_exact_once(
        text,
        '<meta name="theme-color" id="metaThemeColor" content="#06080e" />',
        '<meta name="theme-color" id="metaThemeColor" content="#06080e" />\n' + INDEX_HEAD_BOOT,
        "index.html:metaThemeColor",
    )

    out = replace_exact_once(
        out,
        '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />',
        '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />\n'
        '  <link rel="preconnect" href="https://cdnjs.cloudflare.com" crossorigin />\n'
        '  <link rel="preconnect" href="https://images.unsplash.com" crossorigin />\n'
        '  <link rel="dns-prefetch" href="https://images.unsplash.com" />',
        "index.html:preconnect",
    )

    out = replace_exact_once(
        out,
        'family=Cinzel:wght@600;700;800&family=JetBrains+Mono:wght@400;500;600;700&family=Noto+Sans+Georgian:wght@300;400;500;600;700;800&family=Noto+Serif+Georgian:wght@500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap',
        'family=Cinzel:wght@700;800&family=JetBrains+Mono:wght@500;600;700&family=Noto+Sans+Georgian:wght@400;500;600;700;800&family=Noto+Serif+Georgian:wght@600;700&family=Plus+Jakarta+Sans:wght@400;600;700;800&display=swap',
        "index.html:fonts",
    )

    out = replace_exact_once(
        out,
        '<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css" crossorigin="anonymous" referrerpolicy="no-referrer" />',
        '<link rel="preload" as="style" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css" crossorigin="anonymous" referrerpolicy="no-referrer" onload="this.onload=null;this.rel=\'stylesheet\'" />\n'
        '  <noscript><link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css" crossorigin="anonymous" referrerpolicy="no-referrer" /></noscript>',
        "index.html:fontawesome",
    )

    out = replace_exact_once(
        out,
        "<body>",
        "<body>\n  " + INDEX_BODY_BOOT,
        "index.html:body",
    )

    return out, True


# ---------------------------------------------------------------------------
# 3. app.js
# ---------------------------------------------------------------------------

NEW_AMBIENT_BACKDROP = r'''/* ---------------- VOLUMETRIC GOD LIGHT & COSMIC ORBITAL CANVAS ---------------- */
function initAmbientBackdrop() {
  if (bgController) return bgController;

  const canvas = document.getElementById('bgCanvas');
  if (!canvas) return null;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const staticCanvas = document.createElement('canvas');
  const sctx = staticCanvas.getContext('2d');

  let w = 0, h = 0, dpr = 1;
  let rafId = null;
  let resizeRafId = null;
  let cachedPreset = null;
  let cachedDark = null;

  const orbitalParticles = [];
  const godLightMotes = [];

  // 128x320 sprites cut startup computation 4x with identical ultra-soft ray falloff
  function createBeamSprite(mode) {
    const sw = 128, sh = 320;
    const off = document.createElement('canvas');
    off.width = sw;
    off.height = sh;
    const octx = off.getContext('2d');
    const img = octx.createImageData(sw, sh);
    const data = img.data;

    for (let y = 0; y < sh; y++) {
      const v = y / (sh - 1);
      const entry = Math.sin(Math.min(1, v * 16) * Math.PI * 0.5);
      const decay = Math.pow(1 - v, 2.35);
      const longFade = entry * decay;

      const r = mode === 'dark' ? (255 - v * 28) : 255;
      const gCol = mode === 'dark' ? (246 - v * 62) : (253 - v * 6);
      const b = mode === 'dark' ? (214 - v * 130) : (246 - v * 18);

      for (let x = 0; x < sw; x++) {
        const u = (x / (sw - 1)) * 2 - 1;
        const bell = Math.cos(u * Math.PI * 0.5);
        const transverse = bell > 0 ? Math.pow(bell, 2.75) : 0;
        const intensity = transverse * longFade;
        const dither = (Math.random() - Math.random()) * 0.65;
        const alpha = Math.max(0, Math.min(255, Math.round(intensity * 255 + dither)));
        const idx = (y * sw + x) * 4;
        data[idx] = r;
        data[idx + 1] = gCol;
        data[idx + 2] = b;
        data[idx + 3] = alpha;
      }
    }

    octx.putImageData(img, 0, 0);
    return off;
  }

  let beamSpriteDark = null;
  let beamSpriteLight = null;
  function getBeamSprite(isDark) {
    if (isDark) {
      if (!beamSpriteDark) beamSpriteDark = createBeamSprite('dark');
      return beamSpriteDark;
    }
    if (!beamSpriteLight) beamSpriteLight = createBeamSprite('light');
    return beamSpriteLight;
  }

  const volumetricRays = [
    { angle: 0.24, width: 220, length: 0.92, alpha: 0.16, speed: 0.00028, sway: 0.020, phase: 0.0 },
    { angle: 0.36, width: 110, length: 0.85, alpha: 0.24, speed: 0.00035, sway: 0.015, phase: 1.1 },
    { angle: 0.45, width: 290, length: 1.05, alpha: 0.14, speed: 0.00021, sway: 0.022, phase: 2.3 },
    { angle: 0.56, width: 82,  length: 0.80, alpha: 0.28, speed: 0.00042, sway: 0.014, phase: 0.7 },
    { angle: 0.64, width: 175, length: 0.96, alpha: 0.20, speed: 0.00030, sway: 0.018, phase: 3.4 },
    { angle: 0.76, width: 340, length: 1.12, alpha: 0.13, speed: 0.00019, sway: 0.025, phase: 4.1 },
    { angle: 0.84, width: 96,  length: 0.86, alpha: 0.24, speed: 0.00038, sway: 0.015, phase: 1.9 },
    { angle: 0.96, width: 210, length: 0.95, alpha: 0.16, speed: 0.00026, sway: 0.020, phase: 5.0 },
    { angle: 1.08, width: 135, length: 0.78, alpha: 0.17, speed: 0.00032, sway: 0.017, phase: 2.8 },
    { angle: 1.22, width: 240, length: 0.82, alpha: 0.11, speed: 0.00023, sway: 0.021, phase: 4.7 }
  ];

  const WASH_PALETTES = {
    botanical:      ['#F0F4EF', '#EAEFE9', '#E2EAE2'],
    champagne:      ['#FAF3EA', '#F8EFE4', '#F1E4D5'],
    glacier:        ['#F2F7FB', '#EDF3F8', '#E4EEF7'],
    'emerald-noir': ['#080D0B', '#070B09', '#050806'],
    'arctic-noir':  ['#07101C', '#050B14', '#040810']
  };

  const DOT_MAP = {
    botanical: 'rgba(17, 61, 46, 0.055)',
    champagne: 'rgba(120, 72, 36, 0.055)',
    glacier: 'rgba(14, 116, 144, 0.055)',
    'emerald-noir': 'rgba(52, 211, 153, 0.055)',
    'arctic-noir': 'rgba(56, 189, 248, 0.055)'
  };

  const ORB_PALETTES = {
    botanical:      ['rgba(17, 61, 46, 0.11)',   'rgba(182, 141, 58, 0.14)', 'rgba(182, 141, 58, 0.44)', 'rgba(17, 61, 46, 0.36)'],
    champagne:      ['rgba(155, 94, 46, 0.13)',  'rgba(184, 118, 62, 0.11)', 'rgba(184, 118, 62, 0.44)', 'rgba(98, 74, 58, 0.34)'],
    glacier:        ['rgba(14, 165, 233, 0.13)', 'rgba(13, 148, 136, 0.11)', 'rgba(14, 165, 233, 0.42)', 'rgba(13, 148, 136, 0.36)'],
    'emerald-noir': ['rgba(235, 208, 126, 0.12)','rgba(52, 211, 153, 0.11)', 'rgba(235, 208, 126, 0.72)','rgba(52, 211, 153, 0.66)'],
    'arctic-noir':  ['rgba(56, 189, 248, 0.13)', 'rgba(45, 212, 191, 0.11)', 'rgba(56, 189, 248, 0.72)', 'rgba(45, 212, 191, 0.66)'],
    obsidian:       ['rgba(212, 160, 36, 0.11)', 'rgba(56, 189, 248, 0.10)', 'rgba(235, 185, 68, 0.72)', 'rgba(56, 189, 248, 0.68)']
  };

  for (let i = 0; i < 240; i++) {
    const ring = i % 3;
    orbitalParticles.push({
      angle: Math.random() * Math.PI * 2,
      speed: (0.0006 + Math.random() * 0.0012) * (ring === 1 ? -1 : 1),
      rxFactor: 0.24 + ring * 0.09 + (Math.random() - 0.5) * 0.04,
      ryFactor: 0.14 + ring * 0.06 + (Math.random() - 0.5) * 0.03,
      tilt: -0.42 + ring * 0.28,
      cosT: Math.cos(-0.42 + ring * 0.28),
      sinT: Math.sin(-0.42 + ring * 0.28),
      size: 0.7 + Math.random() * 1.5,
      isGold: Math.random() > 0.38,
      alpha: 0.24 + Math.random() * 0.62
    });
  }
  orbitalParticles.sort((a, b) => (a.isGold ? 0 : 1) - (b.isGold ? 0 : 1));

  for (let i = 0; i < 68; i++) {
    godLightMotes.push({
      angle: 0.18 + Math.random() * 1.12,
      dist: 0.06 + Math.random() * 0.62,
      vAngle: (Math.random() - 0.5) * 0.00018,
      vDist: 0.00008 + Math.random() * 0.00016,
      r: 0.8 + Math.random() * 1.8,
      phase: Math.random() * Math.PI * 2,
      twinkleSpeed: 0.0014 + Math.random() * 0.0018
    });
  }

  function rebuildStaticLayer(preset, isDark) {
    if (!sctx || w <= 0 || h <= 0) return;
    staticCanvas.width = canvas.width;
    staticCanvas.height = canvas.height;
    sctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    sctx.clearRect(0, 0, w, h);

    if (WASH_PALETTES[preset]) {
      const wp = WASH_PALETTES[preset];
      const baseWash = sctx.createLinearGradient(0, 0, w, h);
      baseWash.addColorStop(0, wp[0]);
      baseWash.addColorStop(0.55, wp[1]);
      baseWash.addColorStop(1, wp[2]);
      sctx.fillStyle = baseWash;
      sctx.fillRect(0, 0, w, h);
    }

    const gridStep = 48;
    sctx.fillStyle = DOT_MAP[preset] || (isDark ? 'rgba(255, 255, 255, 0.06)' : 'rgba(15, 23, 42, 0.055)');
    for (let x = 24; x < w; x += gridStep) {
      for (let y = 24; y < h; y += gridStep) {
        sctx.fillRect(x, y, 1.1, 1.1);
      }
    }

    const ox = -32, oy = -32;
    const hazeRadius = Math.max(w, h) * 0.82;
    const rayGrad = sctx.createRadialGradient(ox, oy, 8, ox, oy, hazeRadius);
    if (preset === 'arctic-noir') {
      rayGrad.addColorStop(0.0, 'rgba(224, 247, 255, 0.28)');
      rayGrad.addColorStop(0.14, 'rgba(56, 189, 248, 0.18)');
      rayGrad.addColorStop(0.32, 'rgba(45, 212, 191, 0.09)');
      rayGrad.addColorStop(0.65, 'rgba(14, 165, 233, 0.025)');
      rayGrad.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
    } else if (preset === 'emerald-noir') {
      rayGrad.addColorStop(0.0, 'rgba(255, 246, 214, 0.30)');
      rayGrad.addColorStop(0.14, 'rgba(235, 208, 126, 0.18)');
      rayGrad.addColorStop(0.32, 'rgba(52, 211, 153, 0.08)');
      rayGrad.addColorStop(0.68, 'rgba(16, 185, 129, 0.02)');
      rayGrad.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
    } else if (isDark) {
      rayGrad.addColorStop(0.0, 'rgba(255, 248, 224, 0.34)');
      rayGrad.addColorStop(0.10, 'rgba(255, 228, 158, 0.22)');
      rayGrad.addColorStop(0.24, 'rgba(232, 182, 68, 0.11)');
      rayGrad.addColorStop(0.45, 'rgba(212, 160, 36, 0.045)');
      rayGrad.addColorStop(0.70, 'rgba(56, 189, 248, 0.015)');
      rayGrad.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
    } else if (preset === 'champagne') {
      rayGrad.addColorStop(0.0, 'rgba(255, 251, 244, 0.90)');
      rayGrad.addColorStop(0.18, 'rgba(252, 235, 214, 0.45)');
      rayGrad.addColorStop(0.42, 'rgba(201, 139, 85, 0.14)');
      rayGrad.addColorStop(1.0, 'rgba(255, 255, 255, 0)');
    } else if (preset === 'glacier') {
      rayGrad.addColorStop(0.0, 'rgba(255, 255, 255, 0.94)');
      rayGrad.addColorStop(0.18, 'rgba(224, 242, 254, 0.55)');
      rayGrad.addColorStop(0.44, 'rgba(14, 165, 233, 0.12)');
      rayGrad.addColorStop(1.0, 'rgba(255, 255, 255, 0)');
    } else {
      rayGrad.addColorStop(0.0, 'rgba(255, 255, 255, 0.88)');
      rayGrad.addColorStop(0.16, 'rgba(246, 249, 242, 0.52)');
      rayGrad.addColorStop(0.42, 'rgba(182, 141, 58, 0.11)');
      rayGrad.addColorStop(1.0, 'rgba(255, 255, 255, 0)');
    }
    sctx.fillStyle = rayGrad;
    sctx.fillRect(0, 0, w, h);

    cachedPreset = preset;
    cachedDark = isDark;
  }

  function resize() {
    const nextW = window.innerWidth;
    const nextH = window.innerHeight;
    const nextDpr = nextW <= 768 ? 1 : Math.min(window.devicePixelRatio || 1, 1.25);
    if (nextW === w && nextH === h && nextDpr === dpr) return;

    w = nextW;
    h = nextH;
    dpr = nextDpr;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const preset = document.documentElement.getAttribute('data-style-theme') || 'obsidian';
    const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
    rebuildStaticLayer(preset, isDark);
  }

  function draw(time = 0) {
    if (w <= 0 || h <= 0) resize();
    const preset = document.documentElement.getAttribute('data-style-theme') || 'obsidian';
    const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
    if (preset !== cachedPreset || isDark !== cachedDark) {
      rebuildStaticLayer(preset, isDark);
    }

    ctx.clearRect(0, 0, w, h);
    if (sctx) ctx.drawImage(staticCanvas, 0, 0, w, h);

    const diag = Math.hypot(w, h);
    const ox = -32, oy = -32;

    ctx.save();
    ctx.translate(ox, oy);
    ctx.globalCompositeOperation = 'screen';
    const sprite = getBeamSprite(isDark);
    const rayIntensity = (preset === 'botanical' || preset === 'champagne') ? 0.65 : (isDark ? 1.0 : 1.3);
    const wScale = Math.max(0.75, w / 1280);
    for (let i = 0; i < volumetricRays.length; i++) {
      const ray = volumetricRays[i];
      const swayOffset = Math.sin(time * ray.speed + ray.phase) * ray.sway;
      const shimmer = 0.84 + 0.16 * Math.sin(time * ray.speed * 1.6 + ray.phase * 1.7);
      const theta = ray.angle + swayOffset;
      const len = diag * ray.length;
      const beamW = ray.width * wScale;

      ctx.save();
      ctx.rotate(theta - Math.PI * 0.5);
      ctx.globalAlpha = ray.alpha * shimmer * rayIntensity;
      ctx.drawImage(sprite, -beamW * 0.5, 0, beamW, len);
      ctx.restore();
    }
    ctx.restore();

    const moteBaseRgb = preset === 'arctic-noir'
      ? '186, 230, 253'
      : (isDark ? '255, 240, 192' : '255, 255, 255');
    const moteMaxA = isDark ? 0.65 : 0.60;

    for (let i = 0; i < godLightMotes.length; i++) {
      const m = godLightMotes[i];
      m.dist += m.vDist;
      m.angle += m.vAngle;
      if (m.dist > 0.68) {
        m.dist = 0.04;
        m.angle = 0.18 + Math.random() * 1.12;
      }
      if (m.angle < 0.12 || m.angle > 1.38) m.vAngle *= -1;

      const normDist = (m.dist - 0.04) / 0.64;
      const envelope = Math.sin(Math.max(0, Math.min(1, normDist)) * Math.PI);
      const twinkle = 0.45 + 0.55 * Math.sin(time * m.twinkleSpeed + m.phase);
      const alpha = envelope * twinkle * moteMaxA;

      if (alpha > 0.015) {
        const mx = ox + Math.cos(m.angle) * (m.dist * diag);
        const my = oy + Math.sin(m.angle) * (m.dist * diag);
        if (mx >= -10 && mx <= w + 10 && my >= -10 && my <= h + 10) {
          ctx.beginPath();
          ctx.arc(mx, my, m.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${moteBaseRgb}, ${alpha})`;
          ctx.fill();
        }
      }
    }

    const pal = ORB_PALETTES[preset] || ORB_PALETTES.obsidian;
    const cx = w > 1024 ? w * 0.72 : w * 0.5;
    const cy = h * 0.44;
    const baseRadius = Math.min(w, h) * 0.48;
    ctx.save();
    ctx.translate(cx, cy);

    for (let r = 0; r < 3; r++) {
      ctx.save();
      ctx.rotate(-0.42 + r * 0.28 + Math.sin(time * 0.00015 + r) * 0.04);
      ctx.beginPath();
      ctx.ellipse(0, 0, baseRadius * (0.72 + r * 0.22), baseRadius * (0.42 + r * 0.16), 0, 0, Math.PI * 2);
      ctx.strokeStyle = r % 2 === 0 ? pal[0] : pal[1];
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();
    }

    let lastGold = null;
    for (let i = 0; i < orbitalParticles.length; i++) {
      const p = orbitalParticles[i];
      p.angle += p.speed;
      const rx = baseRadius * p.rxFactor * 2.4;
      const ry = baseRadius * p.ryFactor * 2.4;
      const lx = Math.cos(p.angle) * rx;
      const ly = Math.sin(p.angle) * ry;
      const px = lx * p.cosT - ly * p.sinT;
      const py = lx * p.sinT + ly * p.cosT;
      const sx = cx + px;
      const sy = cy + py;

      if (sx < -6 || sx > w + 6 || sy < -6 || sy > h + 6) continue;

      if (p.isGold !== lastGold) {
        lastGold = p.isGold;
        ctx.fillStyle = p.isGold ? pal[2] : pal[3];
      }
      ctx.beginPath();
      ctx.arc(px, py, p.size, 0, Math.PI * 2);
      ctx.globalAlpha = p.alpha;
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    ctx.restore();
  }

  function loop(ts) {
    if (!document.hidden) {
      draw(ts);
    }
    rafId = requestAnimationFrame(loop);
  }

  function onResize() {
    if (resizeRafId !== null) return;
    resizeRafId = requestAnimationFrame(() => {
      resizeRafId = null;
      resize();
      draw(performance.now());
    });
  }

  resize();
  window.addEventListener('resize', onResize, { passive: true });
  rafId = requestAnimationFrame(loop);

  bgController = {
    redraw: () => draw(performance.now()),
    destroy: () => {
      if (rafId) cancelAnimationFrame(rafId);
      if (resizeRafId) cancelAnimationFrame(resizeRafId);
      window.removeEventListener('resize', onResize);
    }
  };
  return bgController;
}'''

NEW_RK4_BLOCK = r'''  const _k1 = new Float64Array(4), _k2 = new Float64Array(4);
  const _k3 = new Float64Array(4), _k4 = new Float64Array(4);
  const _tmpS = new Float64Array(4);

  function derivativesInto(s, out) {
    const a1 = s[0], a2 = s[1], v1 = s[2], v2 = s[3];
    const delta = a1 - a2;
    const sinD = Math.sin(delta);
    const cosD = Math.cos(delta);
    const denomBase = 2 * m1 + m2 - m2 * Math.cos(2 * delta);

    out[0] = v1;
    out[1] = v2;
    out[2] = (
      -g * (2 * m1 + m2) * Math.sin(a1)
      - m2 * g * Math.sin(a1 - 2 * a2)
      - 2 * sinD * m2 * (v2 * v2 * l2 + v1 * v1 * l1 * cosD)
    ) / (l1 * denomBase);
    out[3] = (
      2 * sinD * (
        v1 * v1 * l1 * (m1 + m2)
        + g * (m1 + m2) * Math.cos(a1)
        + v2 * v2 * l2 * m2 * cosD
      )
    ) / (l2 * denomBase);
  }

  function rk4StepState(s, dt) {
    const hdt = 0.5 * dt;
    derivativesInto(s, _k1);

    _tmpS[0] = s[0] + hdt * _k1[0]; _tmpS[1] = s[1] + hdt * _k1[1];
    _tmpS[2] = s[2] + hdt * _k1[2]; _tmpS[3] = s[3] + hdt * _k1[3];
    derivativesInto(_tmpS, _k2);

    _tmpS[0] = s[0] + hdt * _k2[0]; _tmpS[1] = s[1] + hdt * _k2[1];
    _tmpS[2] = s[2] + hdt * _k2[2]; _tmpS[3] = s[3] + hdt * _k2[3];
    derivativesInto(_tmpS, _k3);

    _tmpS[0] = s[0] + dt * _k3[0]; _tmpS[1] = s[1] + dt * _k3[1];
    _tmpS[2] = s[2] + dt * _k3[2]; _tmpS[3] = s[3] + dt * _k3[3];
    derivativesInto(_tmpS, _k4);

    const dt6 = dt / 6;
    s[0] = wrapPi(s[0] + dt6 * (_k1[0] + 2 * _k2[0] + 2 * _k3[0] + _k4[0]));
    s[1] = wrapPi(s[1] + dt6 * (_k1[1] + 2 * _k2[1] + 2 * _k3[1] + _k4[1]));
    s[2] += dt6 * (_k1[2] + 2 * _k2[2] + 2 * _k3[2] + _k4[2]);
    s[3] += dt6 * (_k1[3] + 2 * _k2[3] + 2 * _k3[3] + _k4[3]);

    if (!Number.isFinite(s[0]) || !Number.isFinite(s[1]) || !Number.isFinite(s[2]) || !Number.isFinite(s[3])) {
      reset();
    }
  }

  function pushTrailPoint(s, zPlane, outerTrail, innerTrail) {
    const x1 = l1 * Math.sin(s[0]);
    const y1 = -l1 * Math.cos(s[0]);

    const ptIn = innerTrail.length >= MAX_INNER_TRAIL ? innerTrail.shift() : { x: 0, y: 0, z: zPlane };
    ptIn.x = x1; ptIn.y = y1; ptIn.z = zPlane;
    innerTrail.push(ptIn);

    const ptOut = outerTrail.length >= MAX_TRAIL_POINTS ? outerTrail.shift() : { x: 0, y: 0, z: zPlane };
    ptOut.x = x1 + l2 * Math.sin(s[1]);
    ptOut.y = y1 - l2 * Math.cos(s[1]);
    ptOut.z = zPlane;
    outerTrail.push(ptOut);
  }

'''

NEW_POINTER_HANDLERS = r'''  function onPointerDown(e) {
    if (!isHomeActive) return;
    if (controlsFloat && controlsFloat.contains(e.target)) return;

    updateNdc(e);
    raycaster.setFromCamera(pointerNdc, camera);
    const hits = raycaster.intersectObjects(hitTargets, false);

    if (hits.length > 0) {
      const data = hits[0].object.userData;
      draggingSystem = { sys: data.sys, bob: data.bob, zPlane: data.zPlane };
      dragPlane.set(new THREE.Vector3(0, 0, 1), -data.zPlane);
      try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
      updateCursorState();
      wakeRenderForInteraction(20);
      return;
    }

    if (e.button === 0 || e.pointerType === 'touch') {
      lastPtrX = e.clientX;
      lastPtrY = e.clientY;
      if (e.pointerType === 'touch') {
        touchIntentPending = true;
      } else {
        isOrbiting = true;
        if (!userOrbited) {
          targetAzimuth = currentAzimuth;
          targetPolar = currentPolar;
          userOrbited = true;
          updateHud();
        }
        try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
        updateCursorState();
        wakeRenderForInteraction(30);
      }
    }
  }

  function onActiveMove(e) {
    if (!isHomeActive) return;
    if (!draggingSystem && !isOrbiting && !touchIntentPending) return;

    if (touchIntentPending) {
      const adx = Math.abs(e.clientX - lastPtrX);
      const ady = Math.abs(e.clientY - lastPtrY);
      if (adx < 8 && ady < 8) return;
      touchIntentPending = false;
      if (adx >= ady) {
        isOrbiting = true;
        if (!userOrbited) {
          targetAzimuth = currentAzimuth;
          targetPolar = currentPolar;
          userOrbited = true;
          updateHud();
        }
        updateCursorState();
        wakeRenderForInteraction(30);
      } else {
        return;
      }
    }

    if (draggingSystem) {
      updateNdc(e);
      if (e.cancelable) e.preventDefault();
      raycaster.setFromCamera(pointerNdc, camera);
      if (raycaster.ray.intersectPlane(dragPlane, dragIntersect)) {
        if (draggingSystem.bob === 1) {
          const newA1 = Math.atan2(dragIntersect.x, -dragIntersect.y);
          stateA[0] = newA1;
          stateB[0] = wrapPi(newA1 + PERTURBATION);
        } else {
          const ref = draggingSystem.sys === 'A' ? stateA : stateB;
          const rx1 = l1 * Math.sin(ref[0]);
          const ry1 = -l1 * Math.cos(ref[0]);
          const newA2 = Math.atan2(dragIntersect.x - rx1, -(dragIntersect.y - ry1));
          stateA[1] = newA2;
          stateB[1] = newA2;
          stateB[0] = wrapPi(stateA[0] + PERTURBATION);
        }

        stateA[2] = 0; stateA[3] = 0;
        stateB[2] = 0; stateB[3] = 0;
        trailA.length = 0; trailB.length = 0;
        innerA.length = 0; innerB.length = 0;
        pushTrailPoint(stateA, Z_A, trailA, innerA);
        pushTrailPoint(stateB, Z_B, trailB, innerB);
        renderScene(0.016);
      }
      return;
    }

    if (isOrbiting) {
      const dx = e.clientX - lastPtrX;
      const dy = e.clientY - lastPtrY;
      lastPtrX = e.clientX;
      lastPtrY = e.clientY;

      targetAzimuth -= dx * 0.0085;
      targetPolar = THREE.MathUtils.clamp(targetPolar - dy * 0.0065, 0.38, Math.PI - 0.38);
      wakeRenderForInteraction(36);
    }
  }

  function onCanvasHoverMove(e) {
    if (!isHomeActive || !isInViewport || draggingSystem || isOrbiting || e.pointerType !== 'mouse') return;
    const now = performance.now();
    if (now - lastHoverRaycastTs < 32) return;
    lastHoverRaycastTs = now;
    updateNdc(e);
    raycaster.setFromCamera(pointerNdc, camera);
    const hits = raycaster.intersectObjects(hitTargets, false);
    const nextHover = hits.length > 0 ? hits[0].object : null;
    if (nextHover !== hoveredBob) {
      hoveredBob = nextHover;
      updateCursorState();
      if (userPaused) wakeRenderForInteraction(14);
    }
  }

  function onPointerUp(e) {
    touchIntentPending = false;
    if (draggingSystem || isOrbiting) {
      draggingSystem = null;
      isOrbiting = false;
      lastTs = null;
      try { canvas.releasePointerCapture(e.pointerId); } catch (_) {}
      updateCursorState();
      wakeRenderForInteraction(30);
    }
  }

'''

NEW_BOTTOM_EVENTS = r'''  // Header Scroll & Engineering Section Scroll-Spy (rAF-coalesced, cached state)
  const header = document.getElementById('siteHeader');
  const engSectionIds = ['practical', 'deeptech', 'opportunities'];
  let scrollTicking = false;
  let lastScrolled = null;
  window.addEventListener('scroll', () => {
    if (scrollTicking) return;
    scrollTicking = true;
    requestAnimationFrame(() => {
      scrollTicking = false;
      const sy = window.scrollY;
      const isScrolled = sy > 12;
      if (header && isScrolled !== lastScrolled) {
        lastScrolled = isScrolled;
        header.classList.toggle('scrolled', isScrolled);
      }
      if (currentView === 'engineering') {
        const y = sy + 160;
        let activeAnchor = 'practical';
        engSectionIds.forEach(id => {
          const sec = document.getElementById(id);
          if (sec && sec.offsetTop <= y) activeAnchor = id;
        });
        setEngJumpActive(activeAnchor);
      }
    });
  }, { passive: true });

  // Desktop mouse-only spotlight coalesced to display refresh rate
  const projGridEl = document.getElementById('projectGrid');
  if (projGridEl) {
    let spotRaf = null;
    let spotCard = null;
    let spotX = 0, spotY = 0;
    projGridEl.addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse') return;
      const card = e.target.closest('.project-card');
      if (!card) return;
      spotCard = card;
      spotX = e.clientX;
      spotY = e.clientY;
      if (spotRaf !== null) return;
      spotRaf = requestAnimationFrame(() => {
        spotRaf = null;
        if (!spotCard) return;
        const r = spotCard.getBoundingClientRect();
        spotCard.style.setProperty('--mx', `${spotX - r.left}px`);
        spotCard.style.setProperty('--my', `${spotY - r.top}px`);
      });
    }, { passive: true });
  }

  observeReveals();'''


def patch_app_js(text: str) -> tuple[str, bool]:
    if "/* === PERF_JS_APPLIED === */" in text:
        return text, False

    # 1. Remove duplicate VINE-MIND-DEAL block inside Project #06
    out = re.sub(
        r'<!-- VINE-MIND-DEAL --><div class="vm-two-col">.*?</ul></div><div class="vm-mini-panel">.*?</ul></div></div>\s*',
        "",
        text,
        flags=re.S,
    )

    # 2. Add dirtyViews & responsive Unsplash image helper
    out = replace_exact_once(
        out,
        "let bgController = null;",
        "let bgController = null;\n"
        "/* === PERF_JS_APPLIED === */\n"
        "const dirtyViews = { capabilities: true, projects: true };\n\n"
        "function buildProjImgAttrs(url, idx) {\n"
        "  const prio = idx < 6 ? '' : ' fetchpriority=\"low\"';\n"
        "  if (!url || !url.includes('images.unsplash.com')) {\n"
        "    return `src=\"${escapeHtmlAttr(url)}\"${prio}`;\n"
        "  }\n"
        "  const w600 = url.replace('w=1400', 'w=600').replace('fm=jpg', 'fm=webp');\n"
        "  const w960 = url.replace('w=1400', 'w=960').replace('fm=jpg', 'fm=webp');\n"
        "  return `src=\"${escapeHtmlAttr(w600)}\" srcset=\"${escapeHtmlAttr(w600)} 600w, ${escapeHtmlAttr(w960)} 960w\" sizes=\"(max-width: 720px) 92vw, 320px\"${prio}`;\n"
        "}",
        "app.js:globals",
    )

    # 3. Lazy-render capabilities & projects inside navigateTo
    out = replace_exact_once(
        out,
        "  setNavActive(safeView);\n\n  if (safeView === 'engineering') {",
        "  setNavActive(safeView);\n\n"
        "  if (safeView === 'capabilities' && dirtyViews.capabilities) {\n"
        "    renderCapabilities();\n"
        "    dirtyViews.capabilities = false;\n"
        "  } else if (safeView === 'projects' && dirtyViews.projects) {\n"
        "    renderProjCategoryTabs();\n"
        "    renderProjects();\n"
        "    dirtyViews.projects = false;\n"
        "  }\n\n"
        "  if (safeView === 'engineering') {",
        "app.js:navigateTo",
    )

    # 4. Lazy-mark dirty views inside applyLanguage
    out = replace_exact_once(
        out,
        "  if (chaosController) chaosController.updateHud();\n"
        "  if (typeof syncThemeDropdownLanguage === 'function') syncThemeDropdownLanguage();\n"
        "  renderCapabilities();\n"
        "/* THEME_SUITE_PATCH:APPLY_LANG_DROPDOWN_END */\n"
        "  renderProjCategoryTabs();\n"
        "  renderProjects();",
        "  if (chaosController) chaosController.updateHud();\n"
        "  if (typeof syncThemeDropdownLanguage === 'function') syncThemeDropdownLanguage();\n"
        "  if (currentView === 'capabilities') { renderCapabilities(); dirtyViews.capabilities = false; }\n"
        "  else dirtyViews.capabilities = true;\n"
        "/* THEME_SUITE_PATCH:APPLY_LANG_DROPDOWN_END */\n"
        "  if (currentView === 'projects') { renderProjCategoryTabs(); renderProjects(); dirtyViews.projects = false; }\n"
        "  else dirtyViews.projects = true;",
        "app.js:applyLanguage",
    )

    # 5. Update runVerifiedDemoGeneration so hidden projects view marks dirty
    out = replace_exact_once(
        out,
        "    project.demoLive = true;\n    renderProjects();",
        "    project.demoLive = true;\n"
        "    if (currentView === 'projects') { renderProjects(); dirtyViews.projects = false; }\n"
        "    else dirtyViews.projects = true;",
        "app.js:runVerifiedDemoGeneration",
    )

    # 6. Responsive WebP srcset in renderProjects
    out = replace_exact_once(
        out,
        "          ${items.map(p => {",
        "          ${items.map((p, pIdx) => {",
        "app.js:renderProjectsMap",
    )
    out = replace_exact_once(
        out,
        '<img src="${escapeHtmlAttr(media.img)}" alt="${safeAlt}" loading="lazy" decoding="async" onerror="this.onerror=null;this.src=window.__projFallbackSvg(\'${p.cat}\',\'${p.id}\');" />',
        '<img ${buildProjImgAttrs(media.img, pIdx)} alt="${safeAlt}" loading="lazy" decoding="async" onerror="this.onerror=null;this.removeAttribute(\'srcset\');this.src=window.__projFallbackSvg(\'${p.cat}\',\'${p.id}\');" />',
        "app.js:renderProjectsImg",
    )

    # 7. Replace initAmbientBackdrop with cached staticCanvas + lazy sprite + smart DPR
    out = replace_between(
        out,
        "/* ---------------- VOLUMETRIC GOD LIGHT & COSMIC ORBITAL CANVAS ---------------- */\nfunction initAmbientBackdrop() {",
        "\n\n/* ---------------- LUXURY 3D THREE.JS CHAOTIC TWIN DOUBLE-PENDULUM",
        NEW_AMBIENT_BACKDROP,
        "app.js:initAmbientBackdrop",
    )

    # 8. initChaosEngine: Viewport visibility + touch intent + DPR + zero-GC RK4 + idle raycast fix
    out = replace_exact_once(
        out,
        "  let isHomeActive = currentView === 'home';",
        "  let isHomeActive = currentView === 'home';\n  let isInViewport = true;",
        "app.js:chaosViewportFlag",
    )
    out = replace_exact_once(
        out,
        "  let hoveredBob = null;",
        "  let hoveredBob = null;\n  let touchIntentPending = false;\n  let lastHoverRaycastTs = 0;",
        "app.js:chaosHoverVars",
    )
    out = replace_exact_once(
        out,
        "  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));\n"
        "  renderer.setClearColor(0x000000, 0);\n"
        "  if ('outputColorSpace' in renderer && THREE.SRGBColorSpace) {\n"
        "    renderer.outputColorSpace = THREE.SRGBColorSpace;\n"
        "  }\n"
        "  renderer.toneMapping = THREE.ACESFilmicToneMapping;\n"
        "  renderer.toneMappingExposure = 1.22;\n"
        "  renderer.shadowMap.enabled = true;\n"
        "  renderer.shadowMap.type = THREE.PCFSoftShadowMap;",
        "  const initIsCompact = (container.clientWidth || window.innerWidth) <= 768;\n"
        "  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, initIsCompact ? 1.5 : 1.75));\n"
        "  renderer.setClearColor(0x000000, 0);\n"
        "  if ('outputColorSpace' in renderer && THREE.SRGBColorSpace) {\n"
        "    renderer.outputColorSpace = THREE.SRGBColorSpace;\n"
        "  }\n"
        "  renderer.toneMapping = THREE.ACESFilmicToneMapping;\n"
        "  renderer.toneMappingExposure = 1.22;\n"
        "  renderer.shadowMap.enabled = true;\n"
        "  renderer.shadowMap.type = initIsCompact ? THREE.PCFShadowMap : THREE.PCFSoftShadowMap;",
        "app.js:chaosRendererDpr",
    )
    out = replace_exact_once(
        out,
        "  keyLight.shadow.mapSize.set(1024, 1024);",
        "  keyLight.shadow.mapSize.set(initIsCompact ? 512 : 1024, initIsCompact ? 512 : 1024);",
        "app.js:chaosShadowMap",
    )
    out = replace_between(
        out,
        "  function derivatives(state) {",
        "  /* --- Sync 3D Geometry with Physics + Camera --- */",
        NEW_RK4_BLOCK,
        "app.js:chaosRK4",
    )
    out = replace_exact_once(
        out,
        "    const nextDpr = Math.min(window.devicePixelRatio || 1, 2);",
        "    const nextDpr = Math.min(window.devicePixelRatio || 1, rect.width <= 768 ? 1.5 : 1.75);",
        "app.js:chaosResizeDpr",
    )
    out = replace_between(
        out,
        "  function onPointerDown(e) {",
        "  function onPointerLeave() {",
        NEW_POINTER_HANDLERS,
        "app.js:chaosPointerHandlers",
    )
    out = replace_exact_once(
        out,
        "  function shouldRun() {\n"
        "    return !contextLost && isHomeActive && isPageVisible && (!userPaused || settleFrames > 0);\n"
        "  }",
        "  function shouldRun() {\n"
        "    return !contextLost && isHomeActive && isPageVisible && isInViewport && (!userPaused || settleFrames > 0);\n"
        "  }",
        "app.js:chaosShouldRun",
    )
    out = replace_exact_once(
        out,
        "  canvas.addEventListener('pointerdown', onPointerDown);\n"
        "  window.addEventListener('pointermove', onPointerMove);\n"
        "  window.addEventListener('pointerup', onPointerUp);\n"
        "  window.addEventListener('pointercancel', onPointerUp);\n"
        "  canvas.addEventListener('pointerleave', onPointerLeave);\n"
        "  canvas.addEventListener('dblclick', onDoubleClick);\n"
        "  canvas.addEventListener('webglcontextlost', onContextLost);\n"
        "  canvas.addEventListener('webglcontextrestored', onContextRestored);\n\n"
        "  let resizeObserver = null;\n"
        "  if ('ResizeObserver' in window) {\n"
        "    resizeObserver = new ResizeObserver(handleResize);\n"
        "    resizeObserver.observe(container);\n"
        "  }",
        "  canvas.addEventListener('pointerdown', onPointerDown);\n"
        "  canvas.addEventListener('pointermove', onCanvasHoverMove, { passive: true });\n"
        "  window.addEventListener('pointermove', onActiveMove);\n"
        "  window.addEventListener('pointerup', onPointerUp);\n"
        "  window.addEventListener('pointercancel', onPointerUp);\n"
        "  canvas.addEventListener('pointerleave', onPointerLeave);\n"
        "  canvas.addEventListener('dblclick', onDoubleClick);\n"
        "  canvas.addEventListener('webglcontextlost', onContextLost);\n"
        "  canvas.addEventListener('webglcontextrestored', onContextRestored);\n\n"
        "  let resizeObserver = null;\n"
        "  if ('ResizeObserver' in window) {\n"
        "    resizeObserver = new ResizeObserver(handleResize);\n"
        "    resizeObserver.observe(container);\n"
        "  }\n"
        "  let visObserver = null;\n"
        "  if ('IntersectionObserver' in window) {\n"
        "    visObserver = new IntersectionObserver((entries) => {\n"
        "      isInViewport = entries[0] ? entries[0].isIntersecting : true;\n"
        "      syncLoop();\n"
        "    }, { rootMargin: '80px 0px' });\n"
        "    visObserver.observe(container);\n"
        "  }",
        "app.js:chaosListeners",
    )
    out = replace_exact_once(
        out,
        "      if (resizeObserver) resizeObserver.disconnect();\n"
        "      window.removeEventListener('resize', handleResize);\n"
        "      document.removeEventListener('visibilitychange', handleVisibilityChange);\n"
        "      canvas.removeEventListener('pointerdown', onPointerDown);\n"
        "      window.removeEventListener('pointermove', onPointerMove);",
        "      if (resizeObserver) resizeObserver.disconnect();\n"
        "      if (visObserver) visObserver.disconnect();\n"
        "      window.removeEventListener('resize', handleResize);\n"
        "      document.removeEventListener('visibilitychange', handleVisibilityChange);\n"
        "      canvas.removeEventListener('pointerdown', onPointerDown);\n"
        "      canvas.removeEventListener('pointermove', onCanvasHoverMove);\n"
        "      window.removeEventListener('pointermove', onActiveMove);",
        "app.js:chaosDestroy",
    )

    # 9. Bottom scroll & spotlight listeners
    out = replace_between(
        out,
        "  // Header Scroll & Engineering Section Scroll-Spy",
        "\n});",
        NEW_BOTTOM_EVENTS,
        "app.js:bottomEvents",
    )

    return out, True


# ---------------------------------------------------------------------------
# 4. demo_shell.html
# ---------------------------------------------------------------------------

DEMO_SHELL_CSS = """
  /* === PERF_SHELL_CSS_START === */
  .sec { content-visibility: auto; contain-intrinsic-size: auto 340px; }
  @media (max-width: 640px) {
    .twin-viewport { display: flex; flex-direction: column; min-height: 0; }
    #stage-canvas-host { position: relative; width: 100%; height: 360px; flex-shrink: 0; }
    .inspect-toast {
      position: static;
      width: 100%;
      border-radius: 0;
      border-left: 0;
      border-right: 0;
      border-bottom: 0;
      border-top: 2px solid var(--accent);
    }
    #compass-pill { display: none; }
  }
  /* === PERF_SHELL_CSS_END === */
"""

DEMO_RESIZE_STAGE = r'''  var lastStageW = 0, lastStageH = 0, lastStageDpr = 0;
  function resizeStage() {
    var hostEl = $("stage-canvas-host") || $("stage-wrap");
    var r = hostEl.getBoundingClientRect();
    if (r.width <= 0 || r.height <= 0) return;
    var nextDpr = Math.min(window.devicePixelRatio || 1, r.width <= 768 ? 1.5 : 1.75);
    var rw = Math.round(r.width), rh = Math.round(r.height);
    if (rw === lastStageW && rh === lastStageH && nextDpr === lastStageDpr) return;
    lastStageW = rw; lastStageH = rh; lastStageDpr = nextDpr;
    camera.aspect = r.width / r.height;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(nextDpr);
    renderer.setSize(r.width, r.height, false);
    if (composer && bloomEnabled) {
      var compDpr = r.width <= 768 ? 1.35 : Math.min(window.devicePixelRatio || 1, 1.5);
      if (composer.setPixelRatio) composer.setPixelRatio(compDpr);
      composer.setSize(r.width, r.height);
    }
  }
  window.addEventListener("resize", resizeStage, { passive: true });
  if ("ResizeObserver" in window) new ResizeObserver(resizeStage).observe($("stage-canvas-host") || $("stage-wrap"));
  resizeStage();'''

DEMO_LOOP_BLOCK = r'''  var isStageVisible = true, stageRafId = null;
  function loop() {
    if (document.hidden || !isStageVisible) {
      stageRafId = null;
      return;
    }
    stageRafId = requestAnimationFrame(loop);
    var dt = Math.min(clock.getDelta(), 0.05);
    if (tourActive && inspectables.length) {
      tourTimer += dt;
      if (tourTimer > 5.0) { tourTimer = 0; tourIdx = (tourIdx + 1) % inspectables.length; focusInspectableForTour(inspectables[tourIdx]); }
    }
    if (camAnim) {
      camAnim.t = Math.min(1, camAnim.t + dt / 1.0);
      var k = camAnim.t < 0.5 ? 4 * Math.pow(camAnim.t, 3) : 1 - Math.pow(-2 * camAnim.t + 2, 3) / 2;
      camera.position.lerpVectors(camAnim.fromP, camAnim.toP, k);
      controls.target.lerpVectors(camAnim.fromT, camAnim.toT, k);
      if (camAnim.t >= 1) camAnim = null;
    }
    if (!PREVIEW) {
      if (!state.paused) state.elapsed += dt;
      var sdt = state.paused ? 0 : dt;
      if (floorMode === "radar") sweep.rotation.z += sdt * 0.6;
      if (dust.visible && !state.paused) {
        var pos = dustG.attributes.position;
        for (var i = 0; i < dustN; i++) { var y = pos.getY(i) + dsp[i] * sdt; if (y > 7.7) y = 0.2; pos.setY(i, y); }
        pos.needsUpdate = true;
      }
      if (reticle.visible) reticleMat.opacity = 0.55 + 0.35 * Math.sin(state.elapsed * 4.5);
      if (hasInjected && !failed) { try { updateWorld(ctx, sdt); } catch (e) { failed = true; showError("updateWorld error: " + e.message); } }
      if (hasOverlayFn && teleCtx && !failed && frames % 2 === 0) { try { drawOverlay(ctx, teleCtx, teleCanvas.width, teleCanvas.height); } catch (_) {} }
      if (performance.now() - lastSparkSample > 240) lastSparkSample = performance.now();
    }
    if (frames % 6 === 0 && compassEl) {
      var azm = Math.round(((Math.atan2(camera.position.x - controls.target.x, camera.position.z - controls.target.z) * 180 / Math.PI) + 360) % 360);
      compassEl.textContent = "AZM " + String(azm).padStart(3, "0") + "° // " + camera.position.distanceTo(controls.target).toFixed(1) + "m";
    }
    controls.update();
    if (composer && bloomEnabled) {
      try { composer.render(); } catch (_) { bloomEnabled = false; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.render(scene, camera); }
    } else { renderer.render(scene, camera); }
    frames++;
  }
  function startStageLoop() {
    if (stageRafId === null && !document.hidden && isStageVisible) {
      clock.getDelta();
      stageRafId = requestAnimationFrame(loop);
    }
  }
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      isStageVisible = entries[0] ? entries[0].isIntersecting : true;
      if (isStageVisible) startStageLoop();
    }, { rootMargin: "80px 0px" }).observe($("stage-wrap"));
  }
  document.addEventListener("visibilitychange", function () {
    if (!document.hidden) startStageLoop();
  });
  startStageLoop();
})();'''


def patch_demo_shell_html(text: str) -> tuple[str, bool]:
    if "/* === PERF_SHELL_CSS_START === */" in text:
        return text, False

    out = replace_exact_once(
        text,
        '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>',
        '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n'
        '<link rel="preconnect" href="https://cdn.jsdelivr.net" crossorigin>',
        "demo_shell.html:preconnect",
    )

    out = replace_exact_once(
        out,
        'family=Cinzel:wght@600;700;800&family=JetBrains+Mono:wght@400;500;600;700&family=Noto+Sans+Georgian:wght@300;400;500;600;700;800&family=Noto+Serif+Georgian:wght@500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800',
        'family=Cinzel:wght@700;800&family=JetBrains+Mono:wght@500;600;700&family=Noto+Sans+Georgian:wght@400;500;600;700;800&family=Noto+Serif+Georgian:wght@600;700&family=Plus+Jakarta+Sans:wght@400;600;700;800',
        "demo_shell.html:fonts",
    )

    out = replace_exact_once(
        out,
        "</style>",
        DEMO_SHELL_CSS + "</style>",
        "demo_shell.html:css",
    )

    out = replace_exact_once(
        out,
        "  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));",
        "  var isMobStage = window.innerWidth <= 768;\n"
        "  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobStage ? 1.5 : 1.75));",
        "demo_shell.html:dpr",
    )

    out = replace_exact_once(
        out,
        "  renderer.shadowMap.type = THREE.PCFSoftShadowMap;",
        "  renderer.shadowMap.type = isMobStage ? THREE.PCFShadowMap : THREE.PCFSoftShadowMap;",
        "demo_shell.html:shadowType",
    )

    out = replace_exact_once(
        out,
        "  keyL.shadow.mapSize.set(1024, 1024);",
        "  keyL.shadow.mapSize.set(isMobStage ? 512 : 1024, isMobStage ? 512 : 1024);",
        "demo_shell.html:shadowSize",
    )

    out = replace_between(
        out,
        "  function resizeStage() {",
        "\n\n  /* ---------- Camera Presets & Tour ---------- */",
        DEMO_RESIZE_STAGE,
        "demo_shell.html:resizeStage",
    )

    out = replace_between(
        out,
        "  (function loop() {",
        "\n</script>",
        DEMO_LOOP_BLOCK,
        "demo_shell.html:loop",
    )

    # Sanity check: ensure template tokens survived untouched
    for token in ("__ACCENT_HEX__", "__PAGE_TITLE__", "__VENTURE_BADGE__", "__SCENE_PAYLOAD_JSON__", "/*__SCENE_BUILD_JS__*/"):
        if token not in out:
            raise RuntimeError(f"[demo_shell.html] Template placeholder lost: {token}")

    return out, True


# ---------------------------------------------------------------------------
# Runner
# ---------------------------------------------------------------------------

def main() -> int:
    root = Path(sys.argv[1]).resolve() if len(sys.argv) > 1 else Path(__file__).resolve().parent
    if not root.is_dir():
        print(f"Error: {root} is not a directory.", file=sys.stderr)
        return 1

    targets = [
        ("styles.css", patch_styles_css),
        ("index.html", patch_index_html),
        ("app.js", patch_app_js),
        ("demo_shell.html", patch_demo_shell_html),
    ]

    found: list[tuple[Path, object]] = []
    for fname, patcher in targets:
        p = find_project_file(root, fname)
        if p is None:
            print(f"[SKIP] {fname} not found under {root}")
        else:
            found.append((p, patcher))

    if not found:
        print("No target project files found.", file=sys.stderr)
        return 1

    stamp = datetime.datetime.now().strftime("%Y%m%d_%H%M%S")
    backup_dir = root / ".optimize_backups" / stamp

    changed_paths: list[Path] = []
    for path, patcher in found:
        orig_text, eol = read_text_preserve_eol(path)
        new_text, changed = patcher(orig_text)
        if not changed:
            print(f"[OK]   {path.relative_to(root)} (already optimized)")
            continue

        backup_dir.mkdir(parents=True, exist_ok=True)
        rel = path.relative_to(root)
        b_dest = backup_dir / rel
        b_dest.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(path, b_dest)

        write_text_with_eol(path, new_text, eol)
        changed_paths.append(path)
        print(f"[DONE] {rel} (backed up -> {b_dest.relative_to(root)})")

    # Optional Node.js syntax check on app.js if node is installed
    app_js_path = find_project_file(root, "app.js")
    if app_js_path and shutil.which("node"):
        res = subprocess.run(["node", "--check", str(app_js_path)], capture_output=True, text=True)
        if res.returncode == 0:
            print("[VERIFIED] node --check app.js passed.")
        else:
            print(f"[ERROR] node --check app.js failed:\n{res.stderr}", file=sys.stderr)
            return 1

    print(f"\nOptimization finished. Updated {len(changed_paths)} file(s).")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())