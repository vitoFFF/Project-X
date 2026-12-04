#!/usr/bin/env python3
"""
π × ARCHITECT — Full PWA & Native Mobile WebApp Packager
Creates manifest.webmanifest, sw.js, anti-aliased obsidian/gold PNG icons (pure stdlib),
and safely enhances index.html, styles.css, app.js, and demo_shell.html.
"""

from __future__ import annotations

import datetime
import json
import math
import re
import shutil
import struct
import subprocess
import sys
import zlib
from pathlib import Path


# ---------------------------------------------------------------------------
# Pure-Python PNG Generator (Anti-aliased Obsidian + 24K Gold π Icons)
# ---------------------------------------------------------------------------

def _clamp01(x: float) -> float:
    return 0.0 if x < 0.0 else (1.0 if x > 1.0 else x)


def _smoothstep(e0: float, e1: float, x: float) -> float:
    t = _clamp01((x - e0) / (e1 - e0))
    return t * t * (3.0 - 2.0 * t)


def _sd_capsule(px: float, py: float, ax: float, ay: float, bx: float, by: float, r: float) -> float:
    pax, pay = px - ax, py - ay
    bax, bay = bx - ax, by - ay
    denom = bax * bax + bay * bay
    h = _clamp01((pax * bax + pay * bay) / denom) if denom > 0.0 else 0.0
    dx = pax - bax * h
    dy = pay - bay * h
    return math.hypot(dx, dy) - r


def _pi_sdf(u: float, v: float, scale: float) -> float:
    """Signed distance to stylized serif π centered at (0, 0), v pointing down."""
    s = scale
    t = 0.056 * s
    # Top crossbar + slight calligraphic left wing
    d = _sd_capsule(u, v, -0.37 * s, -0.25 * s, 0.38 * s, -0.25 * s, t)
    d = min(d, _sd_capsule(u, v, -0.43 * s, -0.18 * s, -0.35 * s, -0.25 * s, t * 0.78))
    # Left pillar
    d = min(d, _sd_capsule(u, v, -0.155 * s, -0.23 * s, -0.195 * s, 0.34 * s, t))
    # Right pillar with gentle serif foot curve
    d = min(d, _sd_capsule(u, v, 0.165 * s, -0.23 * s, 0.175 * s, 0.23 * s, t))
    d = min(d, _sd_capsule(u, v, 0.175 * s, 0.23 * s, 0.24 * s, 0.335 * s, t * 0.94))
    d = min(d, _sd_capsule(u, v, 0.24 * s, 0.335 * s, 0.33 * s, 0.315 * s, t * 0.80))
    return d


def generate_pi_icon_png(path: Path, size: int, maskable: bool = False) -> None:
    """Renders an opaque obsidian + gold π icon as an RGB/RGBA PNG using pure stdlib."""
    scale = 0.72 if maskable else 0.96
    ring_r = 0.78 * scale
    ring_thick = 0.022 * scale
    edge_px = 2.4 / size
    sub_offsets = (-0.33, 0.0, 0.33)

    rows = bytearray()
    inv_half = 2.0 / size

    for py in range(size):
        rows.append(0)  # PNG filter type 0
        v0 = (py + 0.5) * inv_half - 1.0
        for px in range(size):
            u0 = (px + 0.5) * inv_half - 1.0

            # Obsidian base + warm top-left radial glow
            gdist = math.hypot(u0 + 0.38, v0 + 0.42)
            glow = math.exp(-gdist * gdist * 1.9)
            bg_r = 6.0 + 36.0 * glow
            bg_g = 8.0 + 28.0 * glow
            bg_b = 14.0 + 18.0 * glow

            # Subtle inner blue/cyan rim reflection on bottom-right
            rim_d = math.hypot(u0 - 0.55, v0 - 0.55)
            rim_glow = math.exp(-rim_d * rim_d * 2.5)
            bg_r += 8.0 * rim_glow
            bg_g += 20.0 * rim_glow
            bg_b += 34.0 * rim_glow

            # Coarse check to decide if 3x3 AA supersampling is needed
            rad = math.hypot(u0, v0)
            d_ring_c = abs(rad - ring_r) - ring_thick
            d_pi_c = _pi_sdf(u0, v0, scale)

            if min(d_ring_c, d_pi_c) > edge_px * 2.2:
                rows.append(int(min(255, bg_r)))
                rows.append(int(min(255, bg_g)))
                rows.append(int(min(255, bg_b)))
                rows.append(255)
                continue

            # 3x3 supersampling on gold glyph / bezel edges
            cov_pi = 0.0
            cov_ring = 0.0
            for sy in sub_offsets:
                vv = v0 + sy * inv_half
                for sx in sub_offsets:
                    uu = u0 + sx * inv_half
                    dp = _pi_sdf(uu, vv, scale)
                    cov_pi += 1.0 - _smoothstep(-edge_px, edge_px, dp)
                    dr = abs(math.hypot(uu, vv) - ring_r) - ring_thick
                    cov_ring += 1.0 - _smoothstep(-edge_px, edge_px, dr)
            cov_pi /= 9.0
            cov_ring /= 9.0

            # Gold metallic gradient (#fce08b -> #d4a024 -> #a3720b)
            grad_t = _clamp01((u0 + v0 + 1.1) * 0.45)
            gold_r = 252.0 * (1.0 - grad_t) + 196.0 * grad_t
            gold_g = 220.0 * (1.0 - grad_t) + 144.0 * grad_t
            gold_b = 132.0 * (1.0 - grad_t) + 28.0 * grad_t

            # Composite bezel ring (subtle translucent gold) + solid π glyph
            ring_a = cov_ring * 0.48
            r_col = bg_r * (1.0 - ring_a) + gold_r * ring_a
            g_col = bg_g * (1.0 - ring_a) + gold_g * ring_a
            b_col = bg_b * (1.0 - ring_a) + gold_b * ring_a

            r_col = r_col * (1.0 - cov_pi) + gold_r * cov_pi
            g_col = g_col * (1.0 - cov_pi) + gold_g * cov_pi
            b_col = b_col * (1.0 - cov_pi) + gold_b * cov_pi

            rows.append(int(_clamp01(r_col / 255.0) * 255.0))
            rows.append(int(_clamp01(g_col / 255.0) * 255.0))
            rows.append(int(_clamp01(b_col / 255.0) * 255.0))
            rows.append(255)

    def _chunk(tag: bytes, data: bytes) -> bytes:
        return struct.pack(">I", len(data)) + tag + data + struct.pack(">I", zlib.crc32(tag + data) & 0xFFFFFFFF)

    ihdr = struct.pack(">IIBBBBB", size, size, 8, 6, 0, 0, 0)  # 8-bit RGBA
    idat = zlib.compress(bytes(rows), level=9)
    png_bytes = b"\x89PNG\r\n\x1a\n" + _chunk(b"IHDR", ihdr) + _chunk(b"IDAT", idat) + _chunk(b"IEND", b"")
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_bytes(png_bytes)


# ---------------------------------------------------------------------------
# Helpers
# ---------------------------------------------------------------------------

def read_text_preserve_eol(path: Path) -> tuple[str, str]:
    text = path.read_bytes().decode("utf-8")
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


def find_project_file(root: Path, filename: str) -> Path | None:
    direct = root / filename
    if direct.is_file():
        return direct
    matches = [p for p in root.rglob(filename) if ".pwa_backups" not in p.parts and ".optimize_backups" not in p.parts]
    return matches[0] if matches else None


# ---------------------------------------------------------------------------
# New PWA Files: manifest.webmanifest & sw.js
# ---------------------------------------------------------------------------

MANIFEST_DATA = {
    "id": "./index.html",
    "name": "π × ARCHITECT — DeepTech & Physical AI",
    "short_name": "π × ARCHITECT",
    "description": "Founder DeepTech IP Portfolio: Applied Mathematics, Physical AI, Computer Vision, Robotics & 3D Digital Twins.",
    "start_url": "./index.html",
    "scope": "./",
    "display": "standalone",
    "display_override": ["standalone", "minimal-ui"],
    "orientation": "any",
    "background_color": "#06080e",
    "theme_color": "#06080e",
    "lang": "ka",
    "categories": ["technology", "science", "productivity", "business"],
    "icons": [
        {
            "src": "icons/icon-192.png",
            "sizes": "192x192",
            "type": "image/png",
            "purpose": "any"
        },
        {
            "src": "icons/icon-512.png",
            "sizes": "512x512",
            "type": "image/png",
            "purpose": "any"
        },
        {
            "src": "icons/icon-maskable-512.png",
            "sizes": "512x512",
            "type": "image/png",
            "purpose": "maskable"
        }
    ],
    "shortcuts": [
        {
            "name": "Ventures & IP",
            "short_name": "Projects",
            "url": "./index.html#/projects",
            "icons": [{"src": "icons/icon-192.png", "sizes": "192x192"}]
        },
        {
            "name": "Tech Arsenal (18)",
            "short_name": "Arsenal",
            "url": "./index.html#/capabilities",
            "icons": [{"src": "icons/icon-192.png", "sizes": "192x192"}]
        },
        {
            "name": "Capital & Roadmap",
            "short_name": "Roadmap",
            "url": "./index.html#/engineering",
            "icons": [{"src": "icons/icon-192.png", "sizes": "192x192"}]
        }
    ]
}

SW_JS = r'''/* ==========================================================================
   π × ARCHITECT — Safe Offline & Instant-Launch Service Worker
   - Never interferes with POST requests or /__architect/* local APIs
   - Network-First on localhost (no stale dev files)
   - Stale-While-Revalidate for App Shell on deployed HTTPS (0ms launch)
   - Cache-First (capped) for CDN libraries, fonts, and card media
   ========================================================================== */

const SHELL_CACHE = 'pi-arch-shell-v1';
const RUNTIME_CACHE = 'pi-arch-runtime-v1';
const MEDIA_CACHE = 'pi-arch-media-v1';
const MAX_MEDIA_ENTRIES = 85;

const PRECACHE_URLS = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png'
];

const CDN_HOSTS = new Set([
  'fonts.googleapis.com',
  'fonts.gstatic.com',
  'cdnjs.cloudflare.com',
  'cdn.jsdelivr.net'
]);

const OFFLINE_FALLBACK_HTML = `<!DOCTYPE html>
<html lang="ka">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
  <title>π × ARCHITECT — Offline</title>
  <style>
    body { margin:0; min-height:100vh; display:grid; place-items:center; background:#06080e; color:#f8fafc; font-family:system-ui,sans-serif; padding:24px; }
    .box { max-width:420px; padding:28px; border-radius:22px; background:rgba(19,25,42,.9); border:1px solid rgba(212,160,36,.36); text-align:center; }
    .mark { width:52px; height:52px; margin:0 auto 14px; border-radius:14px; display:grid; place-items:center; font-size:26px; font-weight:800; color:#f3c65f; border:1px solid rgba(212,160,36,.45); background:rgba(212,160,36,.12); }
    h1 { font-size:19px; margin:0 0 8px; }
    p { font-size:13.5px; color:#94a3b8; line-height:1.6; margin:0 0 18px; }
    a { display:inline-block; padding:11px 22px; border-radius:999px; background:linear-gradient(135deg,#f3c65f,#c48f17); color:#090d16; font-weight:700; text-decoration:none; font-size:13px; }
  </style>
</head>
<body>
  <div class="box">
    <div class="mark">π</div>
    <h1>ოფლაინ რეჟიმი / Offline</h1>
    <p>ეს გვერდი ჯერ არ არის შენახული ოფლაინ ქეშში. შეგიძლიათ დაბრუნდეთ მთავარ პორტფოლიოში.</p>
    <a href="./index.html#/projects">← პორტფოლიოში დაბრუნება</a>
  </div>
</body>
</html>`;

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(SHELL_CACHE).then(async (cache) => {
      await Promise.allSettled(
        PRECACHE_URLS.map((u) => cache.add(new Request(u, { cache: 'reload' })))
      );
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  const keep = new Set([SHELL_CACHE, RUNTIME_CACHE, MEDIA_CACHE]);
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => !keep.has(k)).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

async function trimCache(cacheName, maxEntries) {
  const cache = await caches.open(cacheName);
  const keys = await cache.keys();
  if (keys.length <= maxEntries) return;
  const excess = keys.length - maxEntries;
  for (let i = 0; i < excess; i++) {
    await cache.delete(keys[i]);
  }
}

async function networkFirst(req, cacheName) {
  const cache = await caches.open(cacheName);
  try {
    const res = await fetch(req);
    if (res && (res.ok || res.type === 'opaque')) {
      cache.put(req, res.clone());
    }
    return res;
  } catch (_) {
    const cached = await cache.match(req, { ignoreSearch: req.mode === 'navigate' });
    if (cached) return cached;
    if (req.mode === 'navigate') {
      const shellHome = await caches.match('./index.html');
      if (req.url.indexOf('/Demo/') === -1 && shellHome) return shellHome;
      return new Response(OFFLINE_FALLBACK_HTML, { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
    }
    return Response.error();
  }
}

async function staleWhileRevalidate(req, cacheName) {
  const cache = await caches.open(cacheName);
  const cached = await cache.match(req, { ignoreSearch: req.mode === 'navigate' });
  const netPromise = fetch(req).then((res) => {
    if (res && (res.ok || res.type === 'opaque')) {
      cache.put(req, res.clone());
    }
    return res;
  }).catch(() => null);

  if (cached) return cached;
  const netRes = await netPromise;
  if (netRes) return netRes;
  if (req.mode === 'navigate') {
    return new Response(OFFLINE_FALLBACK_HTML, { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
  }
  return Response.error();
}

async function cacheFirst(req, cacheName, capEntries = 0) {
  const cache = await caches.open(cacheName);
  const cached = await cache.match(req);
  if (cached) return cached;
  try {
    const res = await fetch(req);
    if (res && (res.ok || res.type === 'opaque')) {
      await cache.put(req, res.clone());
      if (capEntries > 0) trimCache(cacheName, capEntries);
    }
    return res;
  } catch (_) {
    return Response.error();
  }
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return;
  if (url.pathname.startsWith('/__architect/')) return;

  const isLocalDev = self.location.hostname === 'localhost' || self.location.hostname === '127.0.0.1';

  // Same-origin files (App shell & generated Demo pages)
  if (url.origin === self.location.origin) {
    if (isLocalDev) {
      event.respondWith(networkFirst(req, SHELL_CACHE));
    } else if (/\/Demo\//i.test(url.pathname)) {
      event.respondWith(networkFirst(req, RUNTIME_CACHE));
    } else {
      event.respondWith(staleWhileRevalidate(req, SHELL_CACHE));
    }
    return;
  }

  // Card thumbnails (Unsplash) — capped cache
  if (url.hostname === 'images.unsplash.com') {
    event.respondWith(cacheFirst(req, MEDIA_CACHE, MAX_MEDIA_ENTRIES));
    return;
  }

  // Fonts & Three.js CDN
  if (CDN_HOSTS.has(url.hostname)) {
    event.respondWith(cacheFirst(req, RUNTIME_CACHE));
  }
});
'''


# ---------------------------------------------------------------------------
# 1. Patch index.html
# ---------------------------------------------------------------------------

PWA_HEAD_META = """  <!-- PWA_META_START -->
  <link rel="manifest" href="manifest.webmanifest" />
  <meta name="application-name" content="π × ARCHITECT" />
  <meta name="mobile-web-app-capable" content="yes" />
  <meta name="apple-mobile-web-app-capable" content="yes" />
  <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
  <meta name="apple-mobile-web-app-title" content="π × ARCHITECT" />
  <link rel="apple-touch-icon" sizes="180x180" href="icons/apple-touch-icon-180.png" />
  <!-- PWA_META_END -->"""

PWA_HEADER_BTN = """        <button id="pwaInstallBtn" class="icon-btn pwa-install-btn" type="button" hidden aria-label="Install Web App">
          <i class="fa-solid fa-download" aria-hidden="true"></i>
          <span class="pwa-install-lbl" data-pwa-i18n="pwa_btn">App</span>
        </button>

        <button id="mobileMenuBtn\""""

PWA_DRAWER_BTN = """        <button id="pwaDrawerInstallBtn" class="mobile-nav-link pwa-drawer-install" type="button" hidden>
          <span data-pwa-i18n="pwa_drawer_btn">მთავარ ეკრანზე დამატება (App)</span>
          <i class="fa-solid fa-mobile-screen-button"></i>
        </button>
      </div>"""

PWA_IOS_MODAL = """  <!-- PWA_IOS_MODAL_START -->
  <div class="modal-overlay" id="pwaIosModal" role="dialog" aria-modal="true" aria-labelledby="pwaIosTitle">
    <div class="modal-box" style="width: min(460px, 100%);">
      <div class="modal-header">
        <div>
          <div class="modal-badges">
            <span class="status-pill active" data-pwa-i18n="pwa_ios_badge">WEB APP INSTALL</span>
          </div>
          <h3 id="pwaIosTitle" class="modal-title" data-pwa-i18n="pwa_ios_title">დამატება მთავარ ეკრანზე</h3>
        </div>
        <button id="pwaIosCloseBtn" class="modal-close" type="button" aria-label="Close"><i class="fa-solid fa-xmark"></i></button>
      </div>
      <div class="modal-body" style="gap: 12px;">
        <p class="skill-desc" data-pwa-i18n="pwa_ios_desc">
          დააყენეთ π × ARCHITECT როგორც სრულეკრანიანი ვებ-აპლიკაცია სწრაფი გაშვებისთვის:
        </p>
        <div class="pwa-ios-steps">
          <div class="pwa-ios-step">
            <span class="pwa-step-num">1</span>
            <span data-pwa-i18n="pwa_ios_s1">ბრაუზერის ქვედა პანელში დააჭირეთ <b>Share</b> (⬆) ღილაკს.</span>
          </div>
          <div class="pwa-ios-step">
            <span class="pwa-step-num">2</span>
            <span data-pwa-i18n="pwa_ios_s2">ჩამონათვალში აირჩიეთ <b>Add to Home Screen</b> (+).</span>
          </div>
          <div class="pwa-ios-step">
            <span class="pwa-step-num">3</span>
            <span data-pwa-i18n="pwa_ios_s3">დაადასტურეთ <b>Add</b> — აპი გამოჩნდება თქვენს ეკრანზე.</span>
          </div>
        </div>
      </div>
      <div class="modal-footer" style="justify-content: flex-end;">
        <button type="button" id="pwaIosOkBtn" class="btn-primary modal-btn" data-pwa-i18n="pwa_ios_ok">გასაგებია</button>
      </div>
    </div>
  </div>
  <!-- PWA_IOS_MODAL_END -->"""


def patch_index_html(text: str) -> tuple[str, bool]:
    if "<!-- PWA_META_START -->" in text:
        return text, False

    out = replace_exact_once(
        text,
        '<meta name="viewport" content="width=device-width, initial-scale=1.0" />',
        '<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />\n' + PWA_HEAD_META,
        "index.html:viewport_pwa",
    )

    out = replace_exact_once(
        out,
        '        <button id="mobileMenuBtn"',
        PWA_HEADER_BTN,
        "index.html:header_install_btn",
    )

    out = replace_exact_once(
        out,
        '        <div class="mobile-sub-list">',
        PWA_DRAWER_BTN.replace("      </div>", "") + '\n        <div class="mobile-sub-list">',
        "index.html:drawer_install_btn",
    )

    out = replace_exact_once(
        out,
        "</body>",
        PWA_IOS_MODAL + "\n</body>",
        "index.html:ios_modal",
    )

    return out, True


# ---------------------------------------------------------------------------
# 2. Patch styles.css
# ---------------------------------------------------------------------------

PWA_STYLES_BLOCK = """
/* === PWA_APP_STYLE_START === */
/* Safe-area support for notched iPhones & edge-to-edge Android WebApps */
.site-header {
  padding-top: env(safe-area-inset-top, 0px);
}
.mobile-drawer {
  padding-bottom: calc(20px + env(safe-area-inset-bottom, 0px));
}
.site-footer {
  padding-bottom: calc(32px + env(safe-area-inset-bottom, 0px));
}
.modal-overlay {
  padding: max(10px, env(safe-area-inset-top, 0px)) max(10px, env(safe-area-inset-right, 0px)) max(10px, env(safe-area-inset-bottom, 0px)) max(10px, env(safe-area-inset-left, 0px));
}
.modal-body,
.mobile-drawer,
.theme-menu {
  overscroll-behavior: contain;
}

@media (max-width: 520px) {
  .theme-menu {
    top: calc(72px + env(safe-area-inset-top, 0px));
  }
}

/* Native app feel when launched from mobile Home Screen */
@media (display-mode: standalone) {
  html,
  body {
    overscroll-behavior-y: contain;
  }
  .site-header,
  .btn-primary,
  .btn-secondary,
  .filter-pill,
  .nav-link,
  .mobile-nav-link,
  .hero-metric,
  .icon-btn,
  .sim-icon-btn {
    -webkit-user-select: none;
    user-select: none;
    -webkit-touch-callout: none;
  }
}

/* Unobtrusive Install App Button & iOS Guide */
.pwa-install-btn[hidden],
.pwa-drawer-install[hidden] {
  display: none !important;
}
.pwa-install-btn {
  border-color: var(--border-accent);
  color: var(--gold);
  gap: 6px;
}
.pwa-install-lbl {
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 700;
}
.pwa-drawer-install {
  border-color: var(--border-accent) !important;
  color: var(--gold) !important;
}
@media (max-width: 480px) {
  .pwa-install-lbl { display: none; }
}

.pwa-ios-steps {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.pwa-ios-step {
  display: flex;
  align-items: center;
  gap: 11px;
  padding: 11px 13px;
  border-radius: 13px;
  background: var(--bg-subtle);
  border: 1px solid var(--border-hairline);
  font-size: 13px;
  line-height: 1.5;
  color: var(--text-soft);
}
.pwa-step-num {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  flex-shrink: 0;
  display: grid;
  place-items: center;
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 700;
  background: var(--gold-tint);
  color: var(--gold);
  border: 1px solid var(--border-accent);
}
/* === PWA_APP_STYLE_END === */
""".lstrip("\n")


def patch_styles_css(text: str) -> tuple[str, bool]:
    if "/* === PWA_APP_STYLE_START === */" in text:
        return text, False
    return text.rstrip() + "\n\n" + PWA_STYLES_BLOCK, True


# ---------------------------------------------------------------------------
# 3. Patch app.js
# ---------------------------------------------------------------------------

PWA_JS_RUNTIME = r'''
/* === PWA_RUNTIME_START === */
(function initPwaRuntime() {
  const PWA_I18N = {
    ge: {
      pwa_btn: 'App',
      pwa_drawer_btn: 'მთავარ ეკრანზე დამატება (App)',
      pwa_ios_badge: 'WEB APP INSTALL',
      pwa_ios_title: 'დამატება მთავარ ეკრანზე',
      pwa_ios_desc: 'დააყენეთ π × ARCHITECT როგორც სრულეკრანიანი ვებ-აპლიკაცია სწრაფი გაშვებისთვის:',
      pwa_ios_s1: 'ბრაუზერის პანელში დააჭირეთ <b>Share</b> (⬆) ღილაკს.',
      pwa_ios_s2: 'ჩამონათვალში აირჩიეთ <b>Add to Home Screen</b> (+).',
      pwa_ios_s3: 'დაადასტურეთ <b>Add</b> — აპი გამოჩნდება თქვენს ეკრანზე.',
      pwa_ios_ok: 'გასაგებია'
    },
    en: {
      pwa_btn: 'App',
      pwa_drawer_btn: 'Add to Home Screen (App)',
      pwa_ios_badge: 'WEB APP INSTALL',
      pwa_ios_title: 'Install as Mobile WebApp',
      pwa_ios_desc: 'Install π × ARCHITECT onto your home screen for instant fullscreen launch:',
      pwa_ios_s1: 'Tap the browser <b>Share</b> (⬆) button.',
      pwa_ios_s2: 'Scroll down and tap <b>Add to Home Screen</b> (+).',
      pwa_ios_s3: 'Tap <b>Add</b> — the app icon will appear on your home screen.',
      pwa_ios_ok: 'Got it'
    }
  };

  window.__pwaIsStandalone = function () {
    return window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
  };

  window.__pwaOpenDemo = function (url) {
    const full = `${url}?v=${Date.now()}`;
    if (window.__pwaIsStandalone()) {
      window.location.assign(full);
    } else {
      window.open(full, '_blank', 'noopener');
    }
  };

  function syncPwaLang() {
    const dict = PWA_I18N[typeof currentLang === 'string' && currentLang === 'en' ? 'en' : 'ge'];
    document.querySelectorAll('[data-pwa-i18n]').forEach((el) => {
      const k = el.getAttribute('data-pwa-i18n');
      if (dict[k] !== undefined) el.innerHTML = dict[k];
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    // 1. Register Service Worker cleanly (HTTPS or localhost only)
    if (
      'serviceWorker' in navigator &&
      (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')
    ) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }

    syncPwaLang();
    document.getElementById('langToggle')?.addEventListener('click', () => setTimeout(syncPwaLang, 0));

    // 2. Dismiss mobile keyboard smoothly on Search Enter
    ['skillSearch', 'projSearch'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener('keydown', (e) => {
          if (e.key === 'Enter') el.blur();
        });
      }
    });

    // 3. Install Prompt (Android Chrome/Edge) + iOS Safari Guide
    const installBtn = document.getElementById('pwaInstallBtn');
    const drawerInstallBtn = document.getElementById('pwaDrawerInstallBtn');
    const iosModal = document.getElementById('pwaIosModal');
    const isIos = /iphone|ipad|ipod/i.test(navigator.userAgent) ||
      (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    let deferredPrompt = null;

    function setInstallVisible(visible) {
      const show = Boolean(visible) && !window.__pwaIsStandalone();
      if (installBtn) installBtn.hidden = !show;
      if (drawerInstallBtn) drawerInstallBtn.hidden = !show;
    }

    if (isIos && !window.__pwaIsStandalone()) {
      setInstallVisible(true);
    }

    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredPrompt = e;
      setInstallVisible(true);
    });

    window.addEventListener('appinstalled', () => {
      deferredPrompt = null;
      setInstallVisible(false);
    });

    function openIosModal() {
      syncPwaLang();
      if (iosModal) {
        iosModal.classList.add('open');
        document.body.style.overflow = 'hidden';
      }
    }

    function closeIosModal() {
      if (iosModal) {
        iosModal.classList.remove('open');
        document.body.style.overflow = '';
      }
    }

    async function handleInstallClick() {
      if (deferredPrompt) {
        try {
          deferredPrompt.prompt();
          await deferredPrompt.userChoice;
        } catch (_) {}
        deferredPrompt = null;
        setInstallVisible(false);
      } else if (isIos) {
        openIosModal();
      }
    }

    installBtn?.addEventListener('click', handleInstallClick);
    drawerInstallBtn?.addEventListener('click', () => {
      document.getElementById('mobileMenuBtn')?.click();
      handleInstallClick();
    });
    document.getElementById('pwaIosCloseBtn')?.addEventListener('click', closeIosModal);
    document.getElementById('pwaIosOkBtn')?.addEventListener('click', closeIosModal);
    iosModal?.addEventListener('click', (e) => { if (e.target === iosModal) closeIosModal(); });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && iosModal?.classList.contains('open')) closeIosModal();
    });

    // 4. Native Mobile Back-Button Support for Open Modals
    const modalIds = ['projectModal', 'investorModal', 'pinModal', 'pwaIosModal'];
    let hasModalHistory = false;
    let ignoreNextPop = false;
    let closingFromPop = false;

    const anyModalOpen = () => modalIds.some((id) => document.getElementById(id)?.classList.contains('open'));

    const mo = new MutationObserver(() => {
      const openNow = anyModalOpen();
      if (openNow && !hasModalHistory && !closingFromPop) {
        try {
          history.pushState({ ...(history.state || {}), __pwaModal: true }, '');
          hasModalHistory = true;
        } catch (_) {}
      } else if (!openNow && hasModalHistory && !closingFromPop) {
        hasModalHistory = false;
        ignoreNextPop = true;
        try { history.back(); } catch (_) { ignoreNextPop = false; }
      }
    });

    modalIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) mo.observe(el, { attributes: true, attributeFilter: ['class'] });
    });

    window.addEventListener('popstate', (e) => {
      if (ignoreNextPop) {
        ignoreNextPop = false;
        e.stopImmediatePropagation();
        return;
      }
      if (hasModalHistory && anyModalOpen()) {
        hasModalHistory = false;
        closingFromPop = true;
        if (document.getElementById('pinModal')?.classList.contains('open') && typeof closePinModal === 'function') closePinModal();
        if (document.getElementById('projectModal')?.classList.contains('open') && typeof closeModal === 'function') closeModal();
        if (document.getElementById('investorModal')?.classList.contains('open') && typeof closeInvestorModal === 'function') closeInvestorModal();
        if (iosModal?.classList.contains('open')) closeIosModal();
        closingFromPop = false;
        e.stopImmediatePropagation();
      }
    }, true);
  });
})();
/* === PWA_RUNTIME_END === */
'''.lstrip("\n")


def patch_app_js(text: str) -> tuple[str, bool]:
    if "/* === PWA_RUNTIME_START === */" in text:
        return text, False

    # 1. Preserve scroll position when popstate/back happens on the same view
    out = replace_exact_once(
        text,
        "  const safeView = validViews.has(view) ? view : 'home';\n  currentView = safeView;",
        "  const safeView = validViews.has(view) ? view : 'home';\n  const prevView = currentView;\n  currentView = safeView;",
        "app.js:navigateTo_prevView",
    )
    out = replace_exact_once(
        out,
        "  } else {\n    window.scrollTo({ top: 0, behavior: 'auto' });\n    observeReveals();\n  }",
        "  } else if (prevView !== safeView || pushHash) {\n    window.scrollTo({ top: 0, behavior: 'auto' });\n    observeReveals();\n  } else {\n    observeReveals();\n  }",
        "app.js:navigateTo_scroll",
    )

    # 2. Keep standalone PWA users inside the fullscreen WebApp when opening demos
    out = replace_exact_once(
        out,
        'class="demo-launch-pill ${isFlagship ? \'\' : \'subtle\'}" onclick="event.stopPropagation()"',
        'class="demo-launch-pill ${isFlagship ? \'\' : \'subtle\'}" onclick="event.stopPropagation();if(window.__pwaOpenDemo){event.preventDefault();window.__pwaOpenDemo(\'${p.demo}\');}"',
        "app.js:card_demo_link",
    )

    demo_open_old = "demoBtn.onclick = () => window.open(`${project.demo}?v=${Date.now()}`, '_blank', 'noopener');"
    demo_open_new = "demoBtn.onclick = () => window.__pwaOpenDemo ? window.__pwaOpenDemo(project.demo) : window.open(`${project.demo}?v=${Date.now()}`, '_blank', 'noopener');"
    if out.count(demo_open_old) < 1:
        raise RuntimeError("[app.js:demoBtn_onclick] Could not find demoBtn.onclick pattern.")
    out = out.replace(demo_open_old, demo_open_new)

    # 3. Append PWA runtime
    out = out.rstrip() + "\n\n" + PWA_JS_RUNTIME
    return out, True


# ---------------------------------------------------------------------------
# 4. Patch demo_shell.html
# ---------------------------------------------------------------------------

DEMO_PWA_META = """<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="mobile-web-app-capable" content="yes">"""

DEMO_PWA_CSS = """
  /* === PWA_SHELL_SAFE_START === */
  .topbar { padding-top: env(safe-area-inset-top, 0px); }
  footer { padding-bottom: calc(30px + env(safe-area-inset-bottom, 0px)); }
  @media (display-mode: standalone) {
    html, body { overscroll-behavior-y: contain; }
  }
  /* === PWA_SHELL_SAFE_END === */
"""


def patch_demo_shell_html(text: str) -> tuple[str, bool]:
    if "/* === PWA_SHELL_SAFE_START === */" in text:
        return text, False

    out = replace_exact_once(
        text,
        '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">',
        DEMO_PWA_META,
        "demo_shell.html:pwa_meta",
    )

    out = replace_exact_once(
        out,
        "</style>",
        DEMO_PWA_CSS + "</style>",
        "demo_shell.html:pwa_css",
    )

    return out, True


# ---------------------------------------------------------------------------
# Runner
# ---------------------------------------------------------------------------

def main() -> int:
    root = Path(sys.argv[1]).resolve() if len(sys.argv) > 1 else Path(__file__).resolve().parent
    if not root.is_dir():
        print(f"Error: {root} is not a directory.", file=sys.stderr)
        return 1

    # 1. Generate PNG Icons
    icons_dir = root / "icons"
    icon_specs = [
        ("icon-192.png", 192, False),
        ("icon-512.png", 512, False),
        ("icon-maskable-512.png", 512, True),
        ("apple-touch-icon-180.png", 180, False),
    ]
    for fname, sz, maskable in icon_specs:
        dest = icons_dir / fname
        if not dest.exists():
            generate_pi_icon_png(dest, sz, maskable=maskable)
            print(f"[ICON] Created icons/{fname} ({sz}x{sz}{' maskable' if maskable else ''})")
        else:
            print(f"[OK]   icons/{fname} already exists")

    # 2. Write manifest.webmanifest
    manifest_path = root / "manifest.webmanifest"
    if not manifest_path.exists():
        manifest_path.write_text(json.dumps(MANIFEST_DATA, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        print("[DONE] Created manifest.webmanifest")
    else:
        print("[OK]   manifest.webmanifest already exists")

    # 3. Write sw.js
    sw_path = root / "sw.js"
    if not sw_path.exists():
        sw_path.write_text(SW_JS, encoding="utf-8")
        print("[DONE] Created sw.js")
    else:
        print("[OK]   sw.js already exists")

    # 4. Patch existing project files safely with backups
    stamp = datetime.datetime.now().strftime("%Y%m%d_%H%M%S")
    backup_dir = root / ".pwa_backups" / stamp

    targets = [
        ("index.html", patch_index_html),
        ("styles.css", patch_styles_css),
        ("app.js", patch_app_js),
        ("demo_shell.html", patch_demo_shell_html),
    ]

    for fname, patcher in targets:
        p = find_project_file(root, fname)
        if p is None:
            print(f"[SKIP] {fname} not found under {root}")
            continue

        orig_text, eol = read_text_preserve_eol(p)
        new_text, changed = patcher(orig_text)
        if not changed:
            print(f"[OK]   {p.relative_to(root)} (already PWA-ready)")
            continue

        backup_dir.mkdir(parents=True, exist_ok=True)
        rel = p.relative_to(root)
        b_dest = backup_dir / rel
        b_dest.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(p, b_dest)

        write_text_with_eol(p, new_text, eol)
        print(f"[DONE] {rel} (backed up -> {b_dest.relative_to(root)})")

    # 5. Syntax verification on app.js & sw.js if Node.js is available
    if shutil.which("node"):
        for js_name in ("app.js", "sw.js"):
            jp = find_project_file(root, js_name)
            if jp:
                res = subprocess.run(["node", "--check", str(jp)], capture_output=True, text=True)
                if res.returncode == 0:
                    print(f"[VERIFIED] node --check {jp.relative_to(root)} passed.")
                else:
                    print(f"[ERROR] node --check {jp.relative_to(root)} failed:\n{res.stderr}", file=sys.stderr)
                    return 1

    print("\nPWA setup complete!")
    print("Note: Service Workers & Home Screen installation work over HTTPS (or http://localhost), not file://.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())