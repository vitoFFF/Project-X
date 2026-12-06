#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
π × ARCHITECT — Luxury Demo Shell v2 + #83 KINETIC SILENCE Flagship Demo
Preserves 100% compatibility with serve_architect.py & n8n injection placeholders:
  __ACCENT_HEX__, __PAGE_TITLE__, __VENTURE_BADGE__, __SCENE_PAYLOAD_JSON__, /*__SCENE_BUILD_JS__*/

Usage:
  python upgrade_demo_shell.py --dry-run
  python upgrade_demo_shell.py
"""

from __future__ import annotations

import argparse
import datetime
import json
import re
import shutil
import subprocess
import sys
from pathlib import Path
from typing import Any, Dict, List, Tuple

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
if hasattr(sys.stderr, "reconfigure"):
    sys.stderr.reconfigure(encoding="utf-8", errors="replace")

ROOT = Path(__file__).resolve().parent
BACKUP_ROOT = ROOT / "_backups"
TARGET_FILES = ["demo_shell.html", "app.js", "ventures.json"]

# ==============================================================================
# 1. COMPLETE LUXURY demo_shell.html TEMPLATE
# ==============================================================================
UPGRADED_DEMO_SHELL_HTML = r"""<!DOCTYPE html>
<html lang="ka" data-theme="dark" data-style-theme="emerald-noir">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="mobile-web-app-capable" content="yes">
<meta name="architect-accent" content="__ACCENT_HEX__">
<title>__PAGE_TITLE__</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="preconnect" href="https://cdn.jsdelivr.net" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@700;800&family=JetBrains+Mono:wght@500;600;700&family=Noto+Sans+Georgian:wght@400;500;600;700;800&family=Noto+Serif+Georgian:wght@600;700&family=Plus+Jakarta+Sans:wght@400;600;700;800&display=swap" rel="stylesheet">
<script>
  (function () {
    var root = document.documentElement;
    var lightPresets = { botanical: 1, champagne: 1, glacier: 1 };
    var darkPresets = { "emerald-noir": 1, obsidian: 1, "arctic-noir": 1, blueprint: 1 };
    var theme = "dark", preset = "";
    try { theme = localStorage.getItem("pi_theme") || "dark"; preset = localStorage.getItem("pi_theme_preset") || ""; } catch (_) {}
    if (!lightPresets[preset] && !darkPresets[preset]) preset = theme === "light" ? "botanical" : "emerald-noir";
    root.setAttribute("data-theme", lightPresets[preset] ? "light" : "dark");
    root.setAttribute("data-style-theme", preset);
    var meta = document.querySelector('meta[name="architect-accent"]');
    var raw = meta ? (meta.getAttribute("content") || "").trim() : "";
    root.style.setProperty("--accent", /^#[0-9a-fA-F]{6}$/.test(raw) ? raw : "#34d399");
  })();
</script>
<style>
  :root {
    --accent:#34d399; --gold:#ebd07e; --gold-b:#f3da8b; --gold-m:#c69534;
    --bg:#070b09; --bg-elevated:rgba(13,20,17,0.86); --bg-nav:rgba(7,11,9,0.86);
    --glass:linear-gradient(158deg,rgba(18,28,23,0.90),rgba(9,14,12,0.96)); --panel-solid:#0f1613;
    --line:rgba(52,211,153,0.14); --line-strong:rgba(235,208,126,0.26); --line-gold:rgba(232,192,92,0.44);
    --text:#f6f1e6; --text-soft:#b8c6be; --muted:#7f9288; --pill-bg:rgba(255,255,255,0.045);
    --btn-active-bg:linear-gradient(135deg,#ebd07e 0%,#c69534 100%); --btn-active-text:#120e05;
    --btn-active-shadow:0 6px 18px -4px rgba(226,184,87,0.34);
    --brand-bg:linear-gradient(145deg,#272013 0%,#141916 100%); --brand-border:rgba(226,184,87,0.46); --brand-text:#ebd07e;
    --hero-title-grad:linear-gradient(125deg,#f6f1e6 25%,#f3da8b 68%,var(--accent) 100%);
    --guard-bg:rgba(226,184,87,0.12); --stage-bg:#060b09; --tele-bg:rgba(7,14,11,0.92);
    --shadow:0 24px 56px -18px rgba(0,0,0,0.84),inset 0 1px 0 rgba(255,255,255,0.07); --radius-panel:20px;
    --serif:"Noto Serif Georgian","Cinzel",Georgia,serif;
    --sans:"Noto Sans Georgian","Plus Jakarta Sans",system-ui,-apple-system,sans-serif;
    --mono:"JetBrains Mono","Noto Sans Georgian",ui-monospace,monospace;
    --ease:cubic-bezier(0.16,1,0.3,1);
  }
  :root[data-style-theme="obsidian"] {
    --gold:#d4a024; --gold-b:#f3c65f; --gold-m:#c48f17; --bg:#05080f; --bg-elevated:rgba(13,19,32,0.82); --bg-nav:rgba(5,8,15,0.84);
    --glass:linear-gradient(155deg,rgba(17,24,40,0.86),rgba(8,12,22,0.94)); --panel-solid:#0d1220; --line:rgba(255,255,255,0.088);
    --line-strong:rgba(255,255,255,0.16); --line-gold:rgba(212,160,36,0.36); --text:#f8fafc; --text-soft:#cbd5e1; --muted:#94a3b8;
    --btn-active-bg:linear-gradient(135deg,#f3c65f 0%,#c48f17 100%); --btn-active-text:#090d16; --btn-active-shadow:0 8px 22px -6px rgba(212,160,36,0.35);
    --brand-bg:linear-gradient(135deg,rgba(212,160,36,0.16),color-mix(in srgb,var(--accent) 16%,transparent));
    --brand-border:rgba(212,160,36,0.36); --brand-text:#f3c65f; --hero-title-grad:linear-gradient(125deg,#f8fafc 25%,#f3c65f 70%,var(--accent) 100%);
    --guard-bg:rgba(212,160,36,0.12); --stage-bg:#060912; --tele-bg:rgba(6,10,19,0.88);
  }
  :root[data-style-theme="arctic-noir"] {
    --gold:#38bdf8; --gold-b:#7dd3fc; --gold-m:#0d9488; --bg:#050b14; --bg-elevated:rgba(11,21,36,0.78); --bg-nav:rgba(5,11,20,0.80);
    --glass:linear-gradient(158deg,rgba(14,28,48,0.80),rgba(7,14,26,0.90)); --panel-solid:#0a1626; --line:rgba(56,189,248,0.15);
    --line-strong:rgba(56,189,248,0.28); --line-gold:rgba(45,212,191,0.46); --text:#eef6ff; --text-soft:#bcd0e3; --muted:#7893ad;
    --pill-bg:rgba(56,189,248,0.055); --btn-active-bg:linear-gradient(135deg,#38bdf8 0%,#0d9488 100%); --btn-active-text:#04131c;
    --btn-active-shadow:0 6px 20px rgba(56,189,248,0.30); --brand-bg:linear-gradient(145deg,#0d2236 0%,#071422 100%);
    --brand-border:rgba(56,189,248,0.42); --brand-text:#38bdf8; --hero-title-grad:linear-gradient(125deg,#eef6ff 25%,#7dd3fc 66%,#2dd4bf 100%);
    --guard-bg:rgba(56,189,248,0.11); --stage-bg:#040912; --tele-bg:rgba(5,13,24,0.92);
  }
  :root[data-style-theme="blueprint"] {
    --gold:#00e5ff; --gold-b:#38bdf8; --gold-m:#0284c7; --bg:#041526; --bg-elevated:rgba(6,28,48,0.80); --bg-nav:rgba(4,21,38,0.86);
    --glass:linear-gradient(158deg,rgba(6,30,52,0.84),rgba(4,21,38,0.94)); --panel-solid:#061c30; --line:rgba(56,189,248,0.22);
    --line-strong:rgba(0,229,255,0.44); --line-gold:rgba(0,229,255,0.56); --text:#e0f7ff; --text-soft:#bae6fd; --muted:#7dd3fc;
    --pill-bg:rgba(0,229,255,0.065); --btn-active-bg:linear-gradient(135deg,#00e5ff 0%,#0284c7 100%); --btn-active-text:#031525;
    --btn-active-shadow:0 0 22px rgba(0,229,255,0.42); --brand-bg:linear-gradient(145deg,rgba(0,229,255,0.18) 0%,rgba(2,132,199,0.12) 100%);
    --brand-border:rgba(0,229,255,0.50); --brand-text:#00e5ff; --hero-title-grad:linear-gradient(125deg,#e0f7ff 25%,#00e5ff 66%,#fde047 100%);
    --guard-bg:rgba(0,229,255,0.10); --stage-bg:#041526; --tele-bg:rgba(4,18,34,0.94);
  }
  :root[data-theme="light"],:root[data-style-theme="botanical"] {
    --gold:#966a17; --gold-b:#d8b25d; --gold-m:#b58932; --bg:#eaefe9; --bg-elevated:rgba(250,252,249,0.92); --bg-nav:rgba(234,239,233,0.88);
    --glass:linear-gradient(160deg,#fcfdfb 0%,#f4f8f4 100%); --panel-solid:#fcfdfb; --line:#cddbd0; --line-strong:#b4c8b8; --line-gold:#b58932;
    --text:#0e281e; --text-soft:#3f574c; --muted:#657b70; --pill-bg:#f1f6f1; --btn-active-bg:linear-gradient(135deg,#d8b25d 0%,#b58932 100%);
    --btn-active-text:#0f241c; --btn-active-shadow:0 4px 12px rgba(181,137,50,0.30); --brand-bg:linear-gradient(145deg,#174e3b 0%,#0d3125 100%);
    --brand-border:#b68d3a; --brand-text:#edd28d; --hero-title-grad:linear-gradient(125deg,#0e281e 30%,#113d2e 65%,#966a17 100%);
    --guard-bg:#f7f2e3; --stage-bg:#dbe5db; --tele-bg:rgba(12,34,25,0.94); --shadow:0 14px 36px -14px rgba(14,48,36,0.12),inset 0 1px 0 rgba(255,255,255,0.95);
  }
  :root[data-style-theme="champagne"] {
    --gold:#9c5b27; --gold-b:#c98b55; --gold-m:#9b5e2e; --bg:#f8efe4; --bg-elevated:rgba(255,251,245,0.92); --bg-nav:rgba(248,239,228,0.88);
    --glass:linear-gradient(160deg,#fffcf8 0%,#faf1e6 100%); --panel-solid:#fffcf8; --line:#e7d4bf; --line-strong:#d9bfa3; --line-gold:#be7b42;
    --text:#2c1d13; --text-soft:#624a3a; --muted:#8b715f; --pill-bg:#f6ebde; --btn-active-bg:linear-gradient(135deg,#c98b55 0%,#9b5e2e 100%);
    --btn-active-text:#fffcf7; --btn-active-shadow:0 4px 14px rgba(155,94,46,0.28); --brand-bg:linear-gradient(145deg,#f3dec8 0%,#e1bd98 100%);
    --brand-border:#cfa073; --brand-text:#6a3b18; --hero-title-grad:linear-gradient(125deg,#2c1d13 30%,#7a411a 68%,#b87339 100%);
    --guard-bg:#fbeee0; --stage-bg:#eee0cf; --tele-bg:rgba(34,21,14,0.93); --shadow:0 16px 38px -14px rgba(96,56,26,0.12),inset 0 1px 0 rgba(255,255,255,0.96);
  }
  :root[data-style-theme="glacier"] {
    --gold:#0369a1; --gold-b:#0ea5e9; --gold-m:#0d9488; --bg:#edf3f8; --bg-elevated:rgba(255,255,255,0.78); --bg-nav:rgba(237,243,248,0.76);
    --glass:linear-gradient(155deg,rgba(255,255,255,0.84),rgba(240,248,255,0.74)); --panel-solid:rgba(255,255,255,0.96); --line:rgba(191,219,238,0.90);
    --line-strong:rgba(147,197,253,0.88); --line-gold:#0ea5e9; --text:#0f2236; --text-soft:#435b72; --muted:#6b8197; --pill-bg:rgba(240,247,253,0.86);
    --btn-active-bg:linear-gradient(135deg,#0ea5e9 0%,#0d9488 100%); --btn-active-text:#ffffff; --btn-active-shadow:0 4px 14px rgba(14,165,233,0.28);
    --brand-bg:linear-gradient(145deg,#e0f2fe 0%,#bae6fd 100%); --brand-border:#7dd3fc; --brand-text:#0369a1;
    --hero-title-grad:linear-gradient(125deg,#0f2236 30%,#0369a1 68%,#0d9488 100%); --guard-bg:rgba(224,242,254,0.76); --stage-bg:#d7e6f2; --tele-bg:rgba(10,25,41,0.92);
    --shadow:0 18px 42px -16px rgba(14,58,94,0.12),inset 0 1px 0 rgba(255,255,255,0.96);
  }
  *,*::before,*::after { box-sizing:border-box; margin:0; padding:0; }
  html { scroll-behavior:smooth; scroll-padding-top:82px; overflow-x:hidden; }
  body { background:var(--bg); color:var(--text); font-family:var(--sans); font-size:15px; line-height:1.65; -webkit-font-smoothing:antialiased; overflow-x:clip; transition:background-color .35s var(--ease),color .3s ease; }
  a,button,input,select { font:inherit; color:inherit; }
  a { text-decoration:none; }
  button { background:none; border:none; cursor:pointer; }
  .ambient-glow { position:fixed; inset:0; pointer-events:none; z-index:0; background:radial-gradient(ellipse 68% 54% at 15% 10%,color-mix(in srgb,var(--gold-b) 14%,transparent),transparent 65%),radial-gradient(ellipse 60% 52% at 86% 24%,color-mix(in srgb,var(--accent) 14%,transparent),transparent 68%); }
  .wrap { width:min(1360px,calc(100% - 44px)); margin-inline:auto; position:relative; z-index:2; }
  @media (max-width:720px){ .wrap{ width:calc(100% - 28px); } }
  body[data-category="vision"]{--radius-panel:12px;} body[data-category="robotics"]{--radius-panel:14px;}
  body[data-category="astro"],body[data-category="science"]{--radius-panel:16px;}
  body[data-category="2027"]{--radius-panel:20px;} body[data-category="agtech"]{--radius-panel:22px;} body[data-category="apps"]{--radius-panel:24px;}

  .panel { position:relative; background:var(--glass); border:1px solid var(--line); border-radius:var(--radius-panel); backdrop-filter:blur(18px) saturate(145%); -webkit-backdrop-filter:blur(18px) saturate(145%); box-shadow:var(--shadow); overflow:hidden; transition:border-color .25s ease,transform .28s var(--ease); }
  .panel::before { content:""; position:absolute; left:20px; right:20px; top:0; height:1.5px; background:linear-gradient(90deg,transparent,var(--accent),var(--gold-b),transparent); opacity:.48; pointer-events:none; }
  .panel.spotlight-card::after { content:""; position:absolute; inset:0; pointer-events:none; opacity:0; background:radial-gradient(280px circle at var(--mx,50%) var(--my,15%),color-mix(in srgb,var(--gold-b) 12%,transparent),transparent 72%); transition:opacity .28s ease; }
  .panel.spotlight-card:hover::after { opacity:1; }
  .twin-viewport::after { content:""; position:absolute; inset:12px; pointer-events:none; z-index:3; opacity:0; }
  body[data-category="vision"] .twin-viewport::after { opacity:.72; background:linear-gradient(var(--accent),var(--accent)) 0 0/22px 2px no-repeat,linear-gradient(var(--accent),var(--accent)) 0 0/2px 22px no-repeat,linear-gradient(var(--accent),var(--accent)) 100% 0/22px 2px no-repeat,linear-gradient(var(--accent),var(--accent)) 100% 0/2px 22px no-repeat,linear-gradient(var(--accent),var(--accent)) 0 100%/22px 2px no-repeat,linear-gradient(var(--accent),var(--accent)) 0 100%/2px 22px no-repeat,linear-gradient(var(--accent),var(--accent)) 100% 100%/22px 2px no-repeat,linear-gradient(var(--accent),var(--accent)) 100% 100%/2px 22px no-repeat; }
  body[data-category="2027"] .twin-viewport::after { opacity:.45; border:1px solid color-mix(in srgb,var(--gold-b) 24%,transparent); border-radius:12px; }

  .cat-ribbon { display:inline-flex; align-items:center; flex-wrap:wrap; gap:8px; padding:5px 12px; border-radius:999px; margin-bottom:12px; background:color-mix(in srgb,var(--accent) 10%,var(--bg-elevated)); border:1px solid color-mix(in srgb,var(--accent) 34%,transparent); font-family:var(--mono); font-size:10.5px; font-weight:700; color:var(--text-soft); }
  .cat-ribbon strong { color:var(--gold); }
  .topbar { position:sticky; top:0; z-index:60; background:var(--bg-nav); backdrop-filter:blur(22px) saturate(165%); -webkit-backdrop-filter:blur(22px) saturate(165%); border-bottom:1px solid var(--line); padding-top:env(safe-area-inset-top,0px); }
  .topbar-inner { height:68px; display:flex; align-items:center; justify-content:space-between; gap:12px; }
  .brand { display:flex; align-items:center; gap:11px; min-width:0; }
  .brand-mark { width:38px; height:38px; border-radius:11px; display:grid; place-items:center; font-family:"Cinzel",serif; font-weight:800; font-size:19px; color:var(--brand-text); background:var(--brand-bg); border:1px solid var(--brand-border); flex-shrink:0; }
  .brand-txt { display:flex; flex-direction:column; line-height:1.15; min-width:0; }
  .brand-txt strong { font-family:"Cinzel",serif; font-size:13px; letter-spacing:.08em; white-space:nowrap; color:var(--text); }
  .brand-txt span { font-family:var(--mono); font-size:10px; color:var(--muted); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
  .nav-links { display:flex; align-items:center; gap:3px; padding:4px; border-radius:999px; background:var(--bg-elevated); border:1px solid var(--line); }
  .nav-links a { padding:6px 12px; border-radius:999px; font-size:11.8px; font-weight:600; color:var(--text-soft); white-space:nowrap; transition:all .2s var(--ease); }
  .nav-links a:hover { color:var(--text); background:var(--pill-bg); }
  @media (max-width:1120px){ .nav-links{ display:none; } }
  .actions { display:flex; align-items:center; gap:6px; flex-shrink:0; }
  .pill-btn { height:34px; padding:0 11px; border-radius:999px; border:1px solid var(--line); background:var(--bg-elevated); font-family:var(--mono); font-size:10.5px; font-weight:700; color:var(--text-soft); display:inline-flex; align-items:center; gap:5px; transition:all .2s var(--ease); white-space:nowrap; }
  .pill-btn:hover { border-color:var(--line-gold); color:var(--text); transform:translateY(-1px); }
  .pill-btn.on { border-color:color-mix(in srgb,var(--accent) 50%,transparent); color:var(--accent); background:color-mix(in srgb,var(--accent) 12%,transparent); }
  .pill-btn.gold { background:var(--btn-active-bg); color:var(--btn-active-text); border-color:transparent; box-shadow:var(--btn-active-shadow); }
  @media (max-width:600px){ .hide-xs{ display:none; } }
  .theme-dd { position:relative; }
  .theme-menu { position:absolute; top:calc(100% + 9px); right:0; width:min(310px,calc(100vw - 24px)); padding:13px; border-radius:16px; background:var(--panel-solid); border:1px solid var(--line-gold); box-shadow:var(--shadow); backdrop-filter:blur(22px); opacity:0; visibility:hidden; transform:translateY(-6px) scale(.98); transform-origin:top right; transition:opacity .2s var(--ease),transform .2s var(--ease),visibility .2s; z-index:120; }
  .theme-dd.open .theme-menu { opacity:1; visibility:visible; transform:translateY(0) scale(1); }
  .tm-lbl { font-family:var(--mono); font-size:9.5px; font-weight:700; letter-spacing:.08em; text-transform:uppercase; color:var(--muted); margin-bottom:6px; display:flex; justify-content:space-between; }
  .tm-list { display:flex; flex-direction:column; gap:4px; }
  .tm-item { display:flex; align-items:center; justify-content:space-between; gap:8px; width:100%; padding:7px 10px; border-radius:10px; border:1px solid var(--line); background:var(--pill-bg); font-size:11.5px; font-weight:600; color:var(--text); text-align:left; transition:all .18s; }
  .tm-item:hover { border-color:var(--line-gold); transform:translateX(2px); }
  .tm-item.active { border-color:var(--line-gold); background:color-mix(in srgb,var(--gold-b) 16%,transparent); }
  .tm-dots { display:flex; gap:3px; flex-shrink:0; }
  .tm-dots i { width:10px; height:10px; border-radius:50%; display:block; border:1px solid rgba(128,128,128,0.3); }
  .tm-div { height:1px; background:var(--line); margin:9px 0; }

  .hero { padding:30px 0 42px; }
  .hero-head { display:flex; align-items:flex-end; justify-content:space-between; flex-wrap:wrap; gap:20px; margin-bottom:20px; }
  .badge-row { display:flex; flex-wrap:wrap; align-items:center; gap:8px; margin-bottom:10px; }
  .badge-code { padding:5px 12px; border-radius:999px; font-family:var(--mono); font-size:10.5px; font-weight:700; background:color-mix(in srgb,var(--gold-b) 15%,transparent); color:var(--gold); border:1px solid var(--line-gold); }
  .status-chip { display:inline-flex; align-items:center; gap:6px; padding:5px 11px; border-radius:999px; font-family:var(--mono); font-size:10.5px; font-weight:700; background:color-mix(in srgb,var(--accent) 14%,transparent); color:var(--accent); border:1px solid color-mix(in srgb,var(--accent) 36%,transparent); }
  .status-chip i { width:6px; height:6px; border-radius:50%; background:currentColor; box-shadow:0 0 8px currentColor; }
  h1.hero-title { font-family:var(--serif); font-size:clamp(25px,3.6vw,42px); font-weight:700; line-height:1.22; letter-spacing:-.02em; margin-bottom:10px; background:var(--hero-title-grad); -webkit-background-clip:text; background-clip:text; -webkit-text-fill-color:transparent; }
  .hero-tagline { font-size:clamp(14.5px,1.7vw,17px); color:var(--text-soft); max-width:780px; margin-bottom:12px; }
  .hero-tags { display:flex; flex-wrap:wrap; gap:6px; }
  .hero-tags span { font-family:var(--mono); font-size:10.5px; padding:3.5px 9px; border-radius:7px; background:var(--pill-bg); border:1px solid var(--line); color:var(--text-soft); }
  .hero-metrics { display:grid; grid-template-columns:repeat(2,minmax(135px,1fr)); gap:9px; min-width:285px; }
  @media (max-width:820px){ .hero-metrics{ width:100%; } }
  .hmetric { padding:11px 13px; border-radius:13px; background:var(--bg-elevated); border:1px solid var(--line); }
  .hmetric small { display:block; font-family:var(--mono); font-size:9.5px; color:var(--muted); text-transform:uppercase; letter-spacing:.05em; }
  .hmetric strong { display:block; font-family:var(--serif); font-size:16.5px; color:var(--gold); margin-top:2px; }

  .twin-shell { border-radius:var(--radius-panel); border:1px solid var(--line-gold); }
  .twin-shell::before { display:none; }
  .twin-grid { display:grid; grid-template-columns:minmax(0,1fr) 365px; min-height:575px; }
  @media (max-width:1080px){ .twin-grid{ grid-template-columns:1fr; } }
  .twin-viewport { position:relative; min-height:575px; background:var(--stage-bg); }
  @media (max-width:720px){ .twin-viewport{ min-height:400px; } }
  #stage-canvas-host { position:absolute; inset:0; }
  #stage-canvas-host canvas { display:block; width:100% !important; height:100% !important; outline:none; }
  .twin-hud-top { position:absolute; top:14px; left:14px; right:14px; z-index:4; display:flex; justify-content:space-between; align-items:flex-start; gap:8px; flex-wrap:wrap; pointer-events:none; }
  .twin-bar { pointer-events:auto; display:inline-flex; flex-wrap:wrap; gap:4px; padding:4px; border-radius:13px; background:var(--bg-elevated); border:1px solid var(--line); backdrop-filter:blur(12px); }
  .cam-btn { padding:6px 10px; border-radius:9px; font-family:var(--mono); font-size:10px; font-weight:700; color:var(--text-soft); transition:all .2s; }
  .cam-btn:hover { background:var(--pill-bg); color:var(--text); }
  .cam-btn.on { background:var(--btn-active-bg); color:var(--btn-active-text); box-shadow:var(--btn-active-shadow); }
  #compass-pill { pointer-events:auto; padding:7px 11px; border-radius:11px; background:var(--bg-elevated); border:1px solid var(--line); font-family:var(--mono); font-size:10px; font-weight:700; color:var(--gold); font-variant-numeric:tabular-nums; backdrop-filter:blur(12px); }
  .inspect-toast { position:absolute; left:14px; bottom:14px; width:min(390px,calc(100% - 28px)); padding:12px 15px; border-radius:15px; background:var(--bg-elevated); border:1px solid var(--line-gold); border-left:4px solid var(--accent); backdrop-filter:blur(16px); z-index:4; transition:opacity .25s; }
  .ins-head { display:flex; justify-content:space-between; align-items:flex-start; gap:8px; margin-bottom:3px; }
  .ins-k { font-family:var(--mono); font-size:9.5px; font-weight:700; color:var(--gold); letter-spacing:.08em; text-transform:uppercase; }
  .ins-t { font-family:var(--serif); font-size:15px; font-weight:700; margin-bottom:3px; color:var(--text); }
  .ins-d { font-size:12px; color:var(--text-soft); line-height:1.5; }
  .ins-close { display:none; font-family:var(--mono); font-size:11px; color:var(--muted); padding:2px 6px; border-radius:6px; background:var(--pill-bg); }
  .inspect-toast.selected .ins-close { display:inline-block; }

  body.pitch-mode .twin-shell { position:fixed; inset:14px; z-index:150; }
  body.pitch-mode .twin-grid { grid-template-columns:1fr; height:100%; }
  body.pitch-mode .twin-sidebar { display:none; }
  .pitch-caption { display:none; position:absolute; right:16px; bottom:16px; width:min(460px,calc(100% - 32px)); padding:14px 18px; border-radius:15px; background:var(--bg-elevated); border:1px solid var(--line-gold); backdrop-filter:blur(18px); z-index:5; }
  body.pitch-mode .pitch-caption { display:block; }
  .pitch-caption small { display:block; font-family:var(--mono); font-size:10px; color:var(--gold); margin-bottom:3px; }
  .pitch-caption strong { display:block; font-family:var(--serif); font-size:16px; color:var(--text); margin-bottom:4px; }
  .pitch-caption p { font-size:12.5px; color:var(--text-soft); line-height:1.5; }

  .twin-sidebar { padding:18px; border-left:1px solid var(--line); background:color-mix(in srgb,var(--bg-elevated) 92%,transparent); display:flex; flex-direction:column; gap:13px; }
  @media (max-width:1080px){ .twin-sidebar{ border-left:0; border-top:1px solid var(--line); } }
  .sb-head { font-family:var(--mono); font-size:10px; font-weight:700; letter-spacing:.08em; text-transform:uppercase; color:var(--gold); display:flex; justify-content:space-between; align-items:center; }
  .ctrl-box { padding:12px; border-radius:13px; background:var(--pill-bg); border:1px solid var(--line); display:flex; flex-direction:column; gap:11px; }
  .ctrl-row label { display:flex; justify-content:space-between; font-size:11.5px; font-weight:600; margin-bottom:5px; }
  .ctrl-row label span:last-child { font-family:var(--mono); color:var(--gold); font-size:11px; font-variant-numeric:tabular-nums; }
  .ctrl-seg { display:flex; gap:4px; background:var(--bg-elevated); padding:3px; border-radius:999px; border:1px solid var(--line); }
  .ctrl-seg button { flex:1; height:24px; border-radius:999px; font-family:var(--mono); font-size:10px; font-weight:600; color:var(--text-soft); padding:0 5px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; transition:all .18s; }
  .ctrl-seg button.on { background:var(--btn-active-bg); color:var(--btn-active-text); font-weight:700; }
  .ctrl-btn { width:100%; height:30px; border-radius:999px; border:1px solid var(--line-gold); background:color-mix(in srgb,var(--gold-b) 12%,transparent); font-family:var(--mono); font-size:10.5px; font-weight:700; color:var(--text); transition:all .18s; }
  .ctrl-btn.on { background:var(--btn-active-bg); color:var(--btn-active-text); border-color:transparent; }
  input[type=range] { -webkit-appearance:none; appearance:none; width:100%; height:4.5px; border-radius:99px; cursor:pointer; background:linear-gradient(90deg,var(--gold-b) var(--p,50%),var(--line-strong) var(--p,50%)); }
  input[type=range]::-webkit-slider-thumb { -webkit-appearance:none; width:14px; height:14px; border-radius:50%; background:var(--gold-b); border:2px solid var(--panel-solid); box-shadow:0 2px 6px rgba(0,0,0,0.35); }
  .kpi-grid { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:7px; }
  .kpi { padding:9px 10px 7px; border-radius:11px; background:var(--pill-bg); border:1px solid var(--line); }
  .kpi small { display:block; font-family:var(--mono); font-size:9px; text-transform:uppercase; color:var(--muted); min-height:22px; line-height:1.25; }
  .kpi b { display:block; font-family:var(--mono); font-size:14.5px; font-variant-numeric:tabular-nums; color:var(--gold); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
  .kpi-spark { display:block; width:100%; height:16px; margin-top:3px; opacity:.85; }
  .kpi-spark path { fill:none; stroke:var(--gold-b); stroke-width:1.6; stroke-linecap:round; }
  #telemetry-card { display:none; padding:10px; border-radius:12px; background:var(--pill-bg); border:1px solid var(--line); }
  #telemetry-card.show { display:block; }
  #tele-canvas { display:none; width:100%; height:80px; border-radius:8px; background:var(--tele-bg); border:1px solid var(--line); }
  #tele-ticker { display:none; flex-direction:column; gap:4px; font-family:var(--mono); font-size:10px; color:var(--text-soft); margin-top:6px; }
  .tele-line { padding:3px 7px; border-radius:5px; background:var(--bg-elevated); border-left:2px solid var(--gold-b); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }

  /* MVP WORKBENCH + HOW IT WORKS + INVESTOR ROI */
  .mvp-sec { padding:44px 0; border-top:1px solid var(--line); }
  .mvp-shell { padding:24px; border:1px solid var(--line-gold); }
  .mvp-head { display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:12px; padding-bottom:14px; margin-bottom:18px; border-bottom:1px solid var(--line); }
  .mvp-grid { display:grid; grid-template-columns:minmax(0,0.92fr) minmax(0,1.08fr); gap:20px; align-items:stretch; }
  @media (max-width:960px){ .mvp-grid{ grid-template-columns:1fr; } }
  .mvp-controls-col,.mvp-canvas-col { display:flex; flex-direction:column; gap:12px; padding:16px; border-radius:15px; background:var(--pill-bg); border:1px solid var(--line); }
  .mvp-canvas-box { border-radius:12px; overflow:hidden; border:1px solid var(--line); background:var(--tele-bg); padding:10px; }
  .mvp-canvas-box canvas { display:block; width:100%; height:180px; }
  .mvp-kpis { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:8px; }
  @media (max-width:520px){ .mvp-kpis{ grid-template-columns:1fr; } }
  .mvp-kpi { padding:10px 12px; border-radius:11px; background:var(--bg-elevated); border:1px solid var(--line); }
  .mvp-kpi small { display:block; font-family:var(--mono); font-size:9px; color:var(--muted); text-transform:uppercase; }
  .mvp-kpi strong { display:block; font-family:var(--mono); font-size:14.5px; color:var(--gold); margin-top:2px; font-variant-numeric:tabular-nums; }
  .mvp-log { display:flex; flex-direction:column; gap:5px; font-family:var(--mono); font-size:11px; max-height:150px; overflow-y:auto; }
  .mvp-log-row { padding:6px 10px; border-radius:8px; background:var(--bg-elevated); border-left:3px solid var(--accent); color:var(--text-soft); }
  .phone-mockup { margin-inline:auto; width:min(310px,100%); padding:12px; border-radius:30px; background:linear-gradient(155deg,#1b2232,#090c14); border:2px solid var(--line-gold); box-shadow:0 22px 48px rgba(0,0,0,0.55); display:flex; flex-direction:column; gap:10px; }
  .phone-notch { width:88px; height:14px; border-radius:99px; background:#04060a; margin:0 auto 4px; }
  .phone-screen { padding:14px; border-radius:20px; background:var(--panel-solid); border:1px solid var(--line); min-height:210px; display:flex; flex-direction:column; gap:8px; }

  .hiw-grid { display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:12px; margin-bottom:16px; }
  @media (max-width:960px){ .hiw-grid{ grid-template-columns:repeat(2,minmax(0,1fr)); } }
  @media (max-width:540px){ .hiw-grid{ grid-template-columns:1fr; } }
  .hiw-step { padding:16px; border-radius:16px; background:var(--pill-bg); border:1px solid var(--line); text-align:left; display:flex; flex-direction:column; gap:6px; transition:all .22s var(--ease); }
  .hiw-step:hover { border-color:var(--line-gold); transform:translateY(-2px); }
  .hiw-step.active { border-color:var(--line-gold); background:color-mix(in srgb,var(--gold-b) 14%,var(--pill-bg)); box-shadow:var(--shadow); }
  .hiw-step small { font-family:var(--mono); font-size:10px; font-weight:700; color:var(--gold); }
  .hiw-step strong { font-family:var(--serif); font-size:15.5px; color:var(--text); }
  .hiw-step span { font-size:12px; color:var(--text-soft); line-height:1.45; }
  .hiw-detail { padding:18px 20px; border-radius:16px; background:var(--bg-elevated); border:1px solid var(--line-strong); display:grid; grid-template-columns:1.15fr 0.85fr; gap:16px; align-items:center; }
  @media (max-width:780px){ .hiw-detail{ grid-template-columns:1fr; } }
  .hiw-code { padding:12px; border-radius:10px; background:var(--tele-bg); border:1px solid var(--line); font-family:var(--mono); font-size:11px; color:var(--accent); overflow-x:auto; white-space:pre-wrap; }

  .roi-grid { display:grid; grid-template-columns:minmax(0,0.95fr) minmax(0,1.05fr); gap:18px; align-items:stretch; }
  @media (max-width:900px){ .roi-grid{ grid-template-columns:1fr; } }
  .roi-kpis { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:10px; margin-bottom:12px; }
  .roi-kpi { padding:12px 14px; border-radius:13px; background:var(--pill-bg); border:1px solid var(--line); }
  .roi-kpi small { display:block; font-family:var(--mono); font-size:9.5px; color:var(--muted); text-transform:uppercase; }
  .roi-kpi strong { display:block; font-family:var(--serif); font-size:19px; color:var(--gold); margin-top:2px; }
  .roi-svg-wrap { border-radius:12px; background:var(--tele-bg); border:1px solid var(--line); padding:10px; }
  .roi-svg-wrap svg { display:block; width:100%; height:120px; }

  /* NEO BROKER + EDITORIAL */
  .neo-sec { padding:42px 0; border-top:1px solid var(--line); }
  .neo-term { padding:22px; border:1px solid var(--line-gold); }
  .neo-grid { display:grid; grid-template-columns:minmax(0,1.15fr) minmax(0,0.85fr); gap:18px; align-items:start; }
  @media (max-width:1024px){ .neo-grid{ grid-template-columns:1fr; } }
  .neo-table-wrap { overflow-x:auto; border-radius:13px; border:1px solid var(--line); background:var(--pill-bg); }
  .neo-table { width:100%; border-collapse:collapse; font-family:var(--mono); font-size:11.5px; }
  .neo-table th { text-align:left; padding:10px 12px; font-size:9.5px; text-transform:uppercase; color:var(--muted); border-bottom:1px solid var(--line); }
  .neo-table td { padding:11px 12px; border-bottom:1px solid var(--line); color:var(--text-soft); white-space:nowrap; }
  .neo-row { cursor:pointer; } .neo-row.active { background:color-mix(in srgb,var(--gold-b) 15%,transparent); }
  .neo-cls { display:inline-block; padding:2px 7px; border-radius:6px; font-size:10px; font-weight:700; }
  .neo-cls.m { background:color-mix(in srgb,var(--gold-b) 18%,transparent); color:var(--gold); }
  .neo-cls.c { background:color-mix(in srgb,var(--accent) 16%,transparent); color:var(--accent); }
  .neo-cls.pha { background:rgba(244,63,94,0.16); color:#fb7185; }
  .neo-assay { padding:16px; border-radius:14px; background:var(--pill-bg); border:1px solid var(--line-strong); display:flex; flex-direction:column; gap:13px; }
  .neo-assay-name { font-family:var(--serif); font-size:18px; font-weight:700; color:var(--text); }
  .neo-canvas-wrap { border-radius:11px; overflow:hidden; border:1px solid var(--line); background:var(--tele-bg); padding:8px; }
  #neo-spec-canvas { display:block; width:100%; height:110px; }

  .sec { padding:50px 0; border-top:1px solid var(--line); content-visibility:auto; contain-intrinsic-size:auto 340px; }
  @media (max-width:720px){ .sec{ padding:36px 0; } }
  .kicker { display:inline-flex; padding:5px 12px; border-radius:999px; background:color-mix(in srgb,var(--gold-b) 15%,transparent); border:1px solid var(--line-gold); color:var(--gold); font-family:var(--mono); font-size:11px; font-weight:700; letter-spacing:.06em; margin-bottom:11px; }
  .sec-title { font-family:var(--serif); font-size:clamp(23px,3.2vw,34px); font-weight:700; line-height:1.24; margin-bottom:10px; color:var(--text); }
  .sec-desc { color:var(--muted); max-width:780px; margin-bottom:24px; font-size:15px; }
  .grid-2 { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:18px; }
  .grid-3 { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:18px; }
  .grid-asym { display:grid; grid-template-columns:minmax(0,1.35fr) minmax(0,0.85fr); gap:18px; }
  @media (max-width:1000px){ .grid-3,.grid-asym{ grid-template-columns:repeat(2,minmax(0,1fr)); } }
  @media (max-width:640px){ .grid-2,.grid-3,.grid-asym{ grid-template-columns:1fr; } }
  .ecard { padding:23px; display:flex; flex-direction:column; gap:8px; }
  .ecard-num { font-family:"Cinzel",serif; font-size:26px; font-weight:800; color:var(--gold); line-height:1.1; }
  .ecard-code { font-family:var(--mono); font-size:10.5px; font-weight:700; color:var(--gold); letter-spacing:.07em; }
  .ecard-title { font-family:var(--serif); font-size:17.5px; font-weight:700; color:var(--text); }
  .ecard-desc { font-size:13.4px; color:var(--text-soft); line-height:1.62; }
  .chips { display:flex; flex-wrap:wrap; gap:6px; margin-top:auto; padding-top:6px; }
  .chip { font-family:var(--mono); font-size:10.5px; padding:3.5px 9px; border-radius:7px; background:var(--pill-bg); border:1px solid var(--line); color:var(--text-soft); }
  .guardrail { margin-top:18px; padding:16px 20px; border-radius:16px; background:var(--guard-bg); border:1px solid var(--line-gold); border-left:4px solid var(--gold-m); font-size:13.5px; line-height:1.6; color:var(--text); }
  .tab-bar { display:flex; flex-wrap:wrap; gap:8px; margin-bottom:14px; }
  .tab-btn { padding:8px 14px; border-radius:999px; border:1px solid var(--line); background:var(--bg-elevated); font-family:var(--mono); font-size:11px; font-weight:700; color:var(--text-soft); transition:all .2s; }
  .tab-btn.active { background:var(--btn-active-bg); color:var(--btn-active-text); border-color:transparent; box-shadow:var(--btn-active-shadow); }
  .tab-list { list-style:none; display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:10px; }
  @media (max-width:680px){ .tab-list{ grid-template-columns:1fr; } }
  .tab-list li { padding:12px 14px; border-radius:12px; background:var(--pill-bg); border:1px solid var(--line); font-family:var(--mono); font-size:12px; color:var(--text); display:flex; align-items:center; gap:9px; }
  .tab-list li::before { content:"◆"; color:var(--gold); font-size:10px; }
  .principle-pill { padding:15px 17px; border-radius:15px; background:var(--pill-bg); border:1px solid var(--line); font-size:13.3px; line-height:1.56; color:var(--text-soft); }
  .deal-strip { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:10px; margin-bottom:16px; }
  @media (max-width:640px){ .deal-strip{ grid-template-columns:1fr; } }
  .deal-box { padding:13px 15px; border-radius:13px; background:var(--pill-bg); border:1px solid var(--line); }
  .deal-box small { display:block; font-family:var(--mono); font-size:9.5px; color:var(--muted); text-transform:uppercase; }
  .deal-box strong { display:block; font-family:var(--serif); font-size:15px; color:var(--gold); margin-top:3px; }
  #err { position:fixed; z-index:90; left:20px; right:20px; bottom:20px; display:none; padding:12px 16px; border-radius:12px; background:rgba(68,14,22,0.94); border:1px solid #e11d48; color:#ffe4e6; font-family:var(--mono); font-size:12px; }
  footer { padding:30px 0 calc(30px + env(safe-area-inset-bottom,0px)); border-top:1px solid var(--line); font-family:var(--mono); font-size:11.5px; color:var(--muted); }
  .foot-inner { display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:14px; }
  @media (max-width:640px){ .twin-viewport{ display:flex; flex-direction:column; min-height:0; } #stage-canvas-host{ position:relative; width:100%; height:360px; flex-shrink:0; } .inspect-toast{ position:static; width:100%; border-radius:0; border-left:0; border-right:0; border-bottom:0; border-top:2px solid var(--accent); } #compass-pill{ display:none; } }
</style>
</head>
<body>
<div class="ambient-glow" aria-hidden="true"></div>
<header class="topbar">
  <div class="wrap topbar-inner">
    <a id="brand-back" href="../../index.html#/projects" class="brand">
      <div class="brand-mark">π</div>
      <div class="brand-txt"><strong id="nav-brand-code">__VENTURE_BADGE__</strong><span id="nav-brand-sub">π × ARCHITECT // DeepTech Showcase</span></div>
    </a>
    <nav class="nav-links" aria-label="Section Navigation">
      <a href="#twin" id="nav-twin">3D Twin</a>
      <a href="#mvp-workbench" id="nav-mvp">Live MVP</a>
      <a href="#how-it-works" id="nav-hiw">How It Works</a>
      <a href="#investor-roi" id="nav-roi">Investor ROI</a>
      <a href="#vision" id="nav-vision">Vision</a>
      <a href="#architecture" id="nav-arch">Architecture</a>
    </nav>
    <div class="actions">
      <button type="button" id="btn-mode" class="pill-btn hide-xs" title="Render Mode (M)">PBR</button>
      <button type="button" id="btn-shot" class="pill-btn hide-xs" title="Snapshot PNG">PNG</button>
      <button type="button" id="btn-audio" class="pill-btn hide-xs" title="Audio (S)">SFX</button>
      <div class="theme-dd" id="theme-dd">
        <button type="button" id="btn-theme" class="pill-btn" title="Theme &amp; Palette (T)" aria-expanded="false" aria-haspopup="true">☾</button>
        <div class="theme-menu" id="theme-menu" role="menu">
          <div class="tm-lbl"><span>LIGHT</span><span>3</span></div>
          <div class="tm-list">
            <button type="button" class="tm-item" data-preset="botanical"><span>Royal Botanical Emerald</span><span class="tm-dots"><i style="background:#eaefe9"></i><i style="background:#113d2e"></i><i style="background:#d8b25d"></i></span></button>
            <button type="button" class="tm-item" data-preset="champagne"><span>Champagne Haute Couture</span><span class="tm-dots"><i style="background:#f8efe4"></i><i style="background:#c98b55"></i><i style="background:#2c1d13"></i></span></button>
            <button type="button" class="tm-item" data-preset="glacier"><span>Arctic Frosted Glass</span><span class="tm-dots"><i style="background:#edf3f8"></i><i style="background:#0ea5e9"></i><i style="background:#0d9488"></i></span></button>
          </div>
          <div class="tm-div"></div>
          <div class="tm-lbl"><span>DARK</span><span>4</span></div>
          <div class="tm-list">
            <button type="button" class="tm-item" data-preset="emerald-noir"><span>Emerald Sovereign Noir</span><span class="tm-dots"><i style="background:#070b09"></i><i style="background:#ebd07e"></i><i style="background:#34d399"></i></span></button>
            <button type="button" class="tm-item" data-preset="obsidian"><span>Obsidian Sovereign</span><span class="tm-dots"><i style="background:#05080f"></i><i style="background:#d4a024"></i><i style="background:#38bdf8"></i></span></button>
            <button type="button" class="tm-item" data-preset="arctic-noir"><span>Arctic Midnight Glass</span><span class="tm-dots"><i style="background:#050b14"></i><i style="background:#38bdf8"></i><i style="background:#2dd4bf"></i></span></button>
            <button type="button" class="tm-item" data-preset="blueprint"><span>Blueprint CAD Hologram</span><span class="tm-dots"><i style="background:#041526"></i><i style="background:#00e5ff"></i><i style="background:#fde047"></i></span></button>
          </div>
        </div>
      </div>
      <button type="button" id="btn-lang" class="pill-btn" title="Language (L)">KA</button>
      <a id="btn-back-link" href="../../index.html#/projects" class="pill-btn gold">← Portfolio</a>
    </div>
  </div>
</header>
<main>
  <section class="hero" id="twin">
    <div class="wrap">
      <div class="hero-head">
        <div>
          <div class="cat-ribbon" id="cat-ribbon"></div>
          <div class="badge-row"><span id="badge" class="badge-code">__VENTURE_BADGE__</span><span class="status-chip"><i></i><span id="status">ACTIVE</span></span></div>
          <h1 class="hero-title" id="title"></h1>
          <p class="hero-tagline" id="subtitle"></p>
          <div class="hero-tags" id="tags"></div>
        </div>
        <div class="hero-metrics" id="hero-metrics"></div>
      </div>
      <div class="panel twin-shell">
        <div class="twin-grid">
          <div class="twin-viewport" id="stage-wrap">
            <div id="stage-canvas-host"></div>
            <div class="twin-hud-top">
              <div class="twin-bar" id="cam-pills"></div>
              <div class="twin-bar">
                <button type="button" class="cam-btn" id="btn-zoom-in">+</button>
                <button type="button" class="cam-btn" id="btn-zoom-out">−</button>
                <button type="button" class="cam-btn" id="btn-explode">Explode</button>
                <button type="button" class="cam-btn" id="btn-tour">Tour</button>
                <button type="button" class="cam-btn" id="btn-pitch">Pitch</button>
                <button type="button" class="cam-btn" id="btn-pause">❚❚</button>
                <button type="button" class="cam-btn" id="btn-reset">⟲</button>
              </div>
              <div id="compass-pill">AZM 042°</div>
            </div>
            <div class="inspect-toast" id="inspect">
              <div class="ins-head"><span class="ins-k" id="ins-kicker">3D TWIN INSPECTOR</span><button type="button" id="ins-close" class="ins-close">✕</button></div>
              <div class="ins-t" id="ins-title"></div>
              <div class="ins-d" id="ins-desc"></div>
            </div>
            <div class="pitch-caption" id="pitch-caption"><small id="pitch-kicker">INVESTOR THESIS</small><strong id="pitch-title"></strong><p id="pitch-desc"></p></div>
          </div>
          <aside class="twin-sidebar">
            <div class="sb-head"><span id="sb-ctrl-lbl">INTERACTIVE PARAMETERS</span><span style="color:var(--accent);">● LIVE 3D</span></div>
            <div class="ctrl-box" id="controls"></div>
            <div class="sb-head"><span id="sb-kpi-lbl">LIVE TELEMETRY &amp; METRICS</span></div>
            <div class="kpi-grid" id="kpis"></div>
            <div id="telemetry-card">
              <div class="sb-head" style="margin-bottom:6px;"><span id="tele-title">SIGNAL MONITOR</span><span>SYNC</span></div>
              <canvas id="tele-canvas" width="320" height="80"></canvas>
              <div id="tele-ticker"></div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  </section>
  <div id="editorial-root"></div>
</main>
<footer><div class="wrap foot-inner"><div>π × ARCHITECT // DeepTech Interactive Venture Showcase</div><a id="foot-back" href="../../index.html#/projects" class="pill-btn">← Portfolio</a></div></footer>
<div id="err"></div>

<script src="https://cdn.jsdelivr.net/npm/three@0.147.0/build/three.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/three@0.147.0/examples/js/controls/OrbitControls.js"></script>
<script src="https://cdn.jsdelivr.net/npm/three@0.147.0/examples/js/shaders/CopyShader.js"></script>
<script src="https://cdn.jsdelivr.net/npm/three@0.147.0/examples/js/shaders/LuminosityHighPassShader.js"></script>
<script src="https://cdn.jsdelivr.net/npm/three@0.147.0/examples/js/postprocessing/EffectComposer.js"></script>
<script src="https://cdn.jsdelivr.net/npm/three@0.147.0/examples/js/postprocessing/MaskPass.js"></script>
<script src="https://cdn.jsdelivr.net/npm/three@0.147.0/examples/js/postprocessing/ShaderPass.js"></script>
<script src="https://cdn.jsdelivr.net/npm/three@0.147.0/examples/js/postprocessing/RenderPass.js"></script>
<script src="https://cdn.jsdelivr.net/npm/three@0.147.0/examples/js/postprocessing/UnrealBloomPass.js"></script>
<script type="application/json" id="payload">__SCENE_PAYLOAD_JSON__</script>
<script>
/*__SCENE_BUILD_JS__*/
</script>
<script>
(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var errBox = $("err");
  function showError(msg) { errBox.style.display = "block"; errBox.textContent = "⚠ " + msg; console.error(msg); }
  if (typeof THREE === "undefined") { showError("Three.js r147 failed to load."); return; }

  var backHref = /\/demo\//i.test(location.pathname) ? "../../index.html#/projects" : "./index.html#/projects";
  $("brand-back").href = backHref; $("btn-back-link").href = backHref; $("foot-back").href = backHref;

  var PAYLOAD = null, PREVIEW = false;
  try { PAYLOAD = JSON.parse($("payload").textContent); } catch (_) { PREVIEW = true; }
  if (PREVIEW) {
    PAYLOAD = {
      archetype: "orbital-terminal", stageFloor: "radar",
      i18n: {
        ge: { title: "[ Luxury Demo Shell v2 ]", subtitle: "ინტერაქტიული 3D + Live Frontend MVP + Investor ROI.", status: "TEMPLATE", inspectHint: "დააკლიკეთ 3D კომპონენტებს.", kpis: ["Throughput", "Latency", "Accuracy", "ARR Est."], controls: ["Signal Gain", "Frequency", "Explode"], cameras: ["3D Hero", "Close-Up", "Top View"] },
        en: { title: "[ Luxury Demo Shell v2 ]", subtitle: "Interactive 3D Twin + Live Frontend MVP + Investor ROI Showcase.", status: "TEMPLATE", inspectHint: "Click any 3D component to inspect.", kpis: ["Throughput", "Latency", "Accuracy", "ARR Est."], controls: ["Signal Gain", "Frequency", "Explode"], cameras: ["3D Hero", "Close-Up", "Top View"] }
      },
      sliders: [{ key: "param1", min: 0, max: 100, step: 1, val: 65, unit: "%" }, { key: "param2", min: 10, max: 200, step: 5, val: 85, unit: " Hz" }, { key: "param3", min: 0, max: 100, step: 1, val: 0, unit: "%" }],
      cameraPresets: [{ pos: [8.5, 5.2, 9.5], target: [0, 1.0, 0] }, { pos: [4.2, 2.5, 4.8], target: [0, 1.2, 0] }, { pos: [0.1, 11.5, 0.1], target: [0, 0, 0] }],
      tags: ["3D Twin", "Frontend MVP", "Investor ROI", "9 Categories"],
      dossier: { id: "00", cat: "2027", buyer: { ge: "Enterprise", en: "Enterprise" }, ticket: { ge: "$5k + $1,500/თვე", en: "$5k + $1,500/mo" }, moat: { ge: "3D + Edge IP", en: "3D + Edge IP" } }
    };
  }

  var CAT_PROFILES = {
    "2027": { archetype: "orbital-terminal", defaultFloor: "radar", order: ["vision", "architecture", "challenges", "tabs", "roadmap"],
      ge: { sub: "2027 MOONSHOTS & FRONTIER LAB", ribbon: "2027 WAVE // PHYSICAL + CRYPTO + SURROGATE AI", twinNav: "3D მოდელი", ctrl: "2027 სისტემის პარამეტრები", kpi: "ექსპერიმენტული მეტრიკები", sig: "FRONTIER TELEMETRY", ins: "2027 ინსპექტორი", coord: "2027", kVis: "03 // 2027 მისია & ბაზარი", kChal: "04 // გამოწვევები & გარანტიები", kArch: "05 // არქიტექტურული ფენები", kMod: "06 // ტექნოლოგიური სტეკი", kRoad: "07 // 2027–2028 გზამკვლევი" },
      en: { sub: "2027 MOONSHOTS & FRONTIER LAB", ribbon: "2027 WAVE // PHYSICAL + CRYPTO + SURROGATE AI", twinNav: "3D Twin", ctrl: "2027 SYSTEM CONTROLS", kpi: "FRONTIER TELEMETRY", sig: "LIVE SIGNAL BUS", ins: "2027 INSPECTOR", coord: "2027", kVis: "03 // 2027 Thesis & Impact", kChal: "04 // Challenges & Guardrails", kArch: "05 // System Architecture Layers", kMod: "06 // Modules & Stack", kRoad: "07 // 2027–2028 Roadmap" } },
    astro: { archetype: "orbital-terminal", defaultFloor: "orbital", order: ["vision", "tabs", "architecture", "challenges", "roadmap"],
      ge: { sub: "ASTROPHYSICS & ORBITAL COMMAND", ribbon: "ORBITAL TERMINAL // J2000 ECLIPTIC // SPECTRAL + Δv", twinNav: "3D ორბიტა", ctrl: "ორბიტის & სპექტრის პარამეტრები", kpi: "ორბიტალური ტელემეტრია", sig: "ეფემერიდების ნაკადი", ins: "ასტრო-ინსპექტორი", coord: "J2000", kVis: "03 // მისიის ხედვა", kChal: "04 // CNEOS სტანდარტი", kArch: "05 // ასტროდინამიკა", kMod: "06 // ტელემეტრია", kRoad: "07 // გეგმა" },
      en: { sub: "ASTROPHYSICS & ORBITAL COMMAND", ribbon: "ORBITAL TERMINAL // J2000 ECLIPTIC // SPECTRAL + Δv", twinNav: "3D Orbit", ctrl: "ORBITAL & SPECTRAL CONTROLS", kpi: "ORBITAL TELEMETRY", sig: "EPHEMERIS FEED", ins: "ORBITAL INSPECTOR", coord: "J2000", kVis: "03 // Mission Thesis", kChal: "04 // CNEOS Guardrails", kArch: "05 // Astrodynamics", kMod: "06 // Spectral Feeds", kRoad: "07 // Roadmap" } },
    agtech: { archetype: "spatial-atlas", defaultFloor: "minimal", order: ["vision", "challenges", "architecture", "tabs", "roadmap"],
      ge: { sub: "PRECISION AGTECH & 4D TERROIR", ribbon: "FIELD ATLAS // LORA MESH // 4D DIGITAL TWIN", twinNav: "4D ტყუპი", ctrl: "მიკროკლიმატის პარამეტრები", kpi: "ველის ტელემეტრია", sig: "LoRa სიგნალი", ins: "ველის ინსპექტორი", coord: "FIELD", kVis: "03 // აგრო ხედვა", kChal: "04 // გარემო გამოწვევები", kArch: "05 // საველე არქიტექტურა", kMod: "06 // სენსორების BOM", kRoad: "07 // დანერგვის გეგმა" },
      en: { sub: "PRECISION AGTECH & 4D TERROIR", ribbon: "FIELD ATLAS // LORA MESH // 4D DIGITAL TWIN", twinNav: "4D Twin", ctrl: "FIELD CONTROLS", kpi: "ESTATE TELEMETRY", sig: "LORA TELEMETRY BUS", ins: "FIELD INSPECTOR", coord: "AZM", kVis: "03 // Terroir Vision", kChal: "04 // Site Challenges", kArch: "05 // Twin Architecture", kMod: "06 // Hardware BOM", kRoad: "07 // Rollout" } },
    ai: { archetype: "swarm-nexus", defaultFloor: "radar", order: ["vision", "architecture", "challenges", "tabs", "roadmap"],
      ge: { sub: "AUTONOMOUS AI & MULTI-AGENT OPS", ribbon: "SWARM NEXUS // WORKER-VERIFIER // APPROVAL GATES", twinNav: "აგენტთა ქსელი", ctrl: "ორკესტრაციის პარამეტრები", kpi: "აგენტების KPI", sig: "SWARM EVENT BUS", ins: "აგენტის ინსპექტორი", coord: "NODE", kVis: "03 // ეკონომიკური თეზისი", kChal: "04 // რისკ-ფილტრები", kArch: "05 // აგენტური მილსადენი", kMod: "06 // LLM სტეკი", kRoad: "07 // გზამკვლევი" },
      en: { sub: "AUTONOMOUS AI & MULTI-AGENT OPS", ribbon: "SWARM NEXUS // WORKER-VERIFIER // APPROVAL GATES", twinNav: "Swarm 3D", ctrl: "ORCHESTRATION", kpi: "AGENT THROUGHPUT", sig: "SWARM DISPATCH LOG", ins: "NODE INSPECTOR", coord: "AZM", kVis: "03 // Venture Thesis", kChal: "04 // Risk Firewalls", kArch: "05 // Agent Pipeline", kMod: "06 // Stack & APIs", kRoad: "07 // Roadmap" } },
    vision: { archetype: "tactical-cv", defaultFloor: "grid", order: ["vision", "architecture", "challenges", "tabs", "roadmap"],
      ge: { sub: "EDGE COMPUTER VISION & VIDEO AI", ribbon: "TACTICAL CV // EDGE RTSP // PRIVACY-BY-DESIGN", twinNav: "3D სცენა", ctrl: "ხედვის კონტროლი", kpi: "დეტექციის მეტრიკები", sig: "EDGE RTSP STREAM", ins: "ობიექტის ინსპექტორი", coord: "FOV", kVis: "03 // ოპერაციული ხედვა", kChal: "04 // პრივატულობა", kArch: "05 // Edge CV კონვეიერი", kMod: "06 // მოდელები & SDK", kRoad: "07 // დანერგვა" },
      en: { sub: "EDGE COMPUTER VISION & VIDEO AI", ribbon: "TACTICAL CV // EDGE RTSP // PRIVACY-BY-DESIGN", twinNav: "3D Scene", ctrl: "VISION CONTROLS", kpi: "INFERENCE METRICS", sig: "RTSP STREAM", ins: "TARGET INSPECTOR", coord: "FOV", kVis: "03 // Spatial Vision", kChal: "04 // Privacy", kArch: "05 // Inference Pipeline", kMod: "06 // Hardware & APIs", kRoad: "07 // Roadmap" } },
    robotics: { archetype: "cad-horology", defaultFloor: "grid", order: ["vision", "tabs", "architecture", "challenges", "roadmap"],
      ge: { sub: "MECHATRONICS, CAD & EMBEDDED", ribbon: "CAD BENCH // CLOSED-LOOP PID // HARDWARE FAILSAFE", twinNav: "3D CAD", ctrl: "კინემატიკა & PID", kpi: "მექატრონული ტელემეტრია", sig: "ACTUATOR BUS", ins: "CAD ინსპექტორი", coord: "CAD", kVis: "03 // საინჟინრო ხედვა", kChal: "04 // Failsafe ზღვრები", kArch: "05 // CAD არქიტექტურა", kMod: "06 // BOM & Firmware", kRoad: "07 // გზამკვლევი" },
      en: { sub: "MECHATRONICS, CAD & EMBEDDED", ribbon: "CAD BENCH // CLOSED-LOOP PID // HARDWARE FAILSAFE", twinNav: "3D CAD", ctrl: "KINEMATICS & PID", kpi: "HARDWARE TELEMETRY", sig: "CONTROLLER BUS", ins: "CAD INSPECTOR", coord: "CAD", kVis: "03 // Mechatronic Specs", kChal: "04 // Mechanical Limits", kArch: "05 // Hardware Architecture", kMod: "06 // BOM & Firmware", kRoad: "07 // Roadmap" } },
    science: { archetype: "science-monograph", defaultFloor: "minimal", order: ["vision", "architecture", "challenges", "tabs", "roadmap"],
      ge: { sub: "APPLIED MATH & SCIENTIFIC LAB", ribbon: "FORMAL MONOGRAPH // RK4 & LEAN 4 // VERIFIED KERNEL", twinNav: "3D მოდელი", ctrl: "მათემატიკური პარამეტრები", kpi: "სიმულაციის ინდექსები", sig: "PHASE MONITOR", ins: "თეორემის ინსპექტორი", coord: "PHASE", kVis: "03 // სამეცნიერო თეზისი", kChal: "04 // ვერიფიკაცია", kArch: "05 // ალგებრული ფენები", kMod: "06 // კორპუსი & ბირთვი", kRoad: "07 // გზამკვლევი" },
      en: { sub: "APPLIED MATH & SCIENTIFIC LAB", ribbon: "FORMAL MONOGRAPH // RK4 & LEAN 4 // VERIFIED KERNEL", twinNav: "3D Model", ctrl: "MATH PARAMETERS", kpi: "SIMULATION INDICES", sig: "PHASE MONITOR", ins: "MATH INSPECTOR", coord: "PHASE", kVis: "03 // Abstract & Thesis", kChal: "04 // Proof Guardrails", kArch: "05 // Computational Layers", kMod: "06 // Kernels & Corpus", kRoad: "07 // Roadmap" } },
    neuro: { archetype: "neuro-oscilloscope", defaultFloor: "minimal", order: ["vision", "architecture", "challenges", "tabs", "roadmap"],
      ge: { sub: "NEUROTECH, EEG & COGNITIVE AI", ribbon: "NEURO LAB // FFT SPECTRUM // NON-DIAGNOSTIC R&D", twinNav: "3D კორტექსი", ctrl: "ნეირო-სპექტრი", kpi: "FFT ბენდები", sig: "EEG OSCILLOSCOPE", ins: "არხის ინსპექტორი", coord: "EEG", kVis: "03 // კოგნიტური ხედვა", kChal: "04 // არტეფაქტების ფილტრი", kArch: "05 // სიგნალის კონვეიერი", kMod: "06 // სენსორული სტეკი", kRoad: "07 // გზამკვლევი" },
      en: { sub: "NEUROTECH, EEG & COGNITIVE AI", ribbon: "NEURO LAB // FFT SPECTRUM // NON-DIAGNOSTIC R&D", twinNav: "3D Cortex", ctrl: "SPECTRAL CONTROLS", kpi: "NEURAL BANDS", sig: "EEG OSCILLOSCOPE", ins: "ELECTRODE INSPECTOR", coord: "EEG", kVis: "03 // Cognitive Vision", kChal: "04 // Noise & Ethics", kArch: "05 // Decoding Pipeline", kMod: "06 // Neuro-ML Stack", kRoad: "07 // Roadmap" } },
    apps: { archetype: "product-stage", defaultFloor: "radar", order: ["vision", "tabs", "architecture", "challenges", "roadmap"],
      ge: { sub: "SOVEREIGN PLATFORMS & APPS", ribbon: "PRODUCT OS // OFFLINE / E2EE // SCALE ARCHITECTURE", twinNav: "3D პლატფორმა", ctrl: "სისტემის პარამეტრები", kpi: "პლატფორმის ტელემეტრია", sig: "LIVE EVENT BUS", ins: "მოდულის ინსპექტორი", coord: "SYS", kVis: "03 // პროდუქტის ხედვა", kChal: "04 // უსაფრთხოება", kArch: "05 // Full-Stack & კრიპტო", kMod: "06 // ფუნქციური მოდულები", kRoad: "07 // გზამკვლევი" },
      en: { sub: "SOVEREIGN PLATFORMS & APPS", ribbon: "PRODUCT OS // OFFLINE / E2EE // SCALE ARCHITECTURE", twinNav: "3D System", ctrl: "PLATFORM CONTROLS", kpi: "SYSTEM METRICS", sig: "PLATFORM TELEMETRY", ins: "MODULE INSPECTOR", coord: "SYS", kVis: "03 // Product Narrative", kChal: "04 // Reliability & Security", kArch: "05 // Platform Layers", kMod: "06 // Modules & Stack", kRoad: "07 // Roadmap" } }
  };

  function resolveCategory() {
    var dCat = PAYLOAD.dossier && PAYLOAD.dossier.cat ? String(PAYLOAD.dossier.cat).toLowerCase().trim() : "";
    if (CAT_PROFILES[dCat]) return dCat;
    var b = ($("badge").textContent || "").toUpperCase();
    if (b.indexOf("2027") !== -1) return "2027";
    if (b.indexOf("ASTRO") !== -1 || b.indexOf("SPACE") !== -1) return "astro";
    if (b.indexOf("AGTECH") !== -1) return "agtech";
    if (b.indexOf("VISION") !== -1) return "vision";
    if (b.indexOf("ROBOTICS") !== -1 || b.indexOf("HARDWARE") !== -1) return "robotics";
    if (b.indexOf("SCIENCE") !== -1 || b.indexOf("MATH") !== -1) return "science";
    if (b.indexOf("NEURO") !== -1) return "neuro";
    if (b.indexOf("AI") !== -1) return "ai";
    return "apps";
  }

  var cat = resolveCategory();
  var catProf = CAT_PROFILES[cat] || CAT_PROFILES.apps;
  document.body.dataset.category = cat;
  document.body.dataset.archetype = (PAYLOAD.archetype && String(PAYLOAD.archetype).trim()) || catProf.archetype;

  var isNeoBroker = ((PAYLOAD.dossier && String(PAYLOAD.dossier.id) === "74") || /neo\s*broker/i.test(($("badge").textContent || "") + " " + JSON.stringify(PAYLOAD.i18n || {})));
  var isKineticSilence = ((PAYLOAD.dossier && String(PAYLOAD.dossier.id) === "83") || (PAYLOAD.mvp && PAYLOAD.mvp.type === "kinetic-silence") || /kinetic\s*silence/i.test(($("badge").textContent || "") + " " + JSON.stringify(PAYLOAD.i18n || {})));

  var SCENE_THEMES = {
    "emerald-noir": { polarity:"dark", bg:0x060b09, disc:0x0a1410, gold:0xebd07e, reticle:0xebd07e, glyph:"◆" },
    "obsidian":     { polarity:"dark", bg:0x060912, disc:0x080b12, gold:0xd4a024, reticle:0xf3c65f, glyph:"☀" },
    "arctic-noir":  { polarity:"dark", bg:0x040912, disc:0x091628, gold:0x38bdf8, reticle:0x2dd4bf, glyph:"☾" },
    "blueprint":    { polarity:"dark", bg:0x041526, disc:0x061c30, gold:0x00e5ff, reticle:0xfde047, glyph:"📐" },
    "botanical":    { polarity:"light", bg:0xdbe5db, disc:0x16382b, gold:0xb58932, reticle:0xb58932, glyph:"✦" },
    "champagne":    { polarity:"light", bg:0xeee0cf, disc:0x3a2618, gold:0xc98b55, reticle:0x9b5e2e, glyph:"✧" },
    "glacier":      { polarity:"light", bg:0xd7e6f2, disc:0x1e354d, gold:0x0ea5e9, reticle:0x0d9488, glyph:"❄" }
  };

  var cssAccent = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim();
  var accentHex = parseInt(cssAccent.replace("#", ""), 16) || 0x34d399;
  var currentPreset = document.documentElement.getAttribute("data-style-theme") || "emerald-noir";
  if (!SCENE_THEMES[currentPreset]) currentPreset = "emerald-noir";
  var currentTheme = SCENE_THEMES[currentPreset].polarity;

  var lang = "ge";
  try { lang = localStorage.getItem("pi_lang") || localStorage.getItem("architect_lang") || "ge"; } catch (_) {}
  if (!PAYLOAD.i18n || !PAYLOAD.i18n[lang]) lang = PAYLOAD.i18n && PAYLOAD.i18n.en ? "en" : "ge";

  var audioCtx = null, audioOn = false, lastTick = 0;
  function playTone(freq, dur, type, gainVal) {
    if (!audioOn) return;
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === "suspended") audioCtx.resume();
      var osc = audioCtx.createOscillator(), g = audioCtx.createGain();
      osc.type = type || "sine"; osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      g.gain.setValueAtTime(gainVal || 0.025, audioCtx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + (dur || 0.12));
      osc.connect(g); g.connect(audioCtx.destination); osc.start(); osc.stop(audioCtx.currentTime + (dur || 0.12));
    } catch (_) {}
  }
  function playTick() { var now = performance.now(); if (now - lastTick > 50) { lastTick = now; playTone(860, 0.035, "triangle", 0.015); } }
  function playInspectChime() { playTone(523.25, 0.22, "sine", 0.028); setTimeout(function () { playTone(659.25, 0.24, "sine", 0.022); }, 55); }
  function toCssColor(col, fallback) { return typeof col === "number" ? ("#" + ("000000" + col.toString(16)).slice(-6)) : ((typeof col === "string" && col.trim()) ? col : (fallback || "#f8fafc")); }
  function makeGlowSpriteTex() {
    var c = document.createElement("canvas"); c.width = 64; c.height = 64;
    var g = c.getContext("2d"), grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    grd.addColorStop(0, "rgba(255,255,255,1)"); grd.addColorStop(0.28, "rgba(255,255,255,0.6)"); grd.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = grd; g.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c);
  }
  var softGlowTex = makeGlowSpriteTex();

  var host = $("stage-canvas-host");
  var renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
  var isMobStage = window.innerWidth <= 768;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobStage ? 1.5 : 1.75));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = isMobStage ? THREE.PCFShadowMap : THREE.PCFSoftShadowMap;
  host.appendChild(renderer.domElement);

  var initCfg = SCENE_THEMES[currentPreset];
  var scene = new THREE.Scene();
  scene.background = new THREE.Color(initCfg.bg);
  scene.fog = new THREE.FogExp2(initCfg.bg, cat === "astro" ? 0.004 : (currentTheme === "light" ? 0.007 : 0.021));
  var camera = new THREE.PerspectiveCamera(44, 1.4, 0.1, 260);
  var controls = new THREE.OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true; controls.dampingFactor = 0.065; controls.enableZoom = false;
  controls.minDistance = 2.5; controls.maxDistance = 36; controls.maxPolarAngle = cat === "astro" ? Math.PI * 0.85 : Math.PI * 0.49;
  controls.autoRotate = true; controls.autoRotateSpeed = cat === "astro" ? 0.28 : 0.36;
  renderer.domElement.style.touchAction = "pan-y";

  var envTexture = null;
  function buildStudioEnv(hex) {
    try {
      var env = new THREE.Scene(); env.background = new THREE.Color(currentTheme === "light" ? 0x1e293b : 0x05070d);
      var addPanel = function (w, h, pos, rgb) {
        var m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(rgb[0], rgb[1], rgb[2]), side: THREE.DoubleSide }));
        m.position.set(pos[0], pos[1], pos[2]); m.lookAt(0, 0, 0); env.add(m);
      };
      var a = new THREE.Color(hex), k = currentTheme === "light" ? 0.65 : 1.0;
      addPanel(14, 5, [0, 9.5, 2], [3.6 * k, 3.2 * k, 2.3 * k]);
      addPanel(7, 9, [-10, 3.5, -2], [1.4 * k, 1.1 * k, 0.65 * k]);
      addPanel(7, 9, [10, 3.5, 4], [a.r * 2.8 * k, a.g * 2.8 * k, a.b * 2.8 * k]);
      var pm = new THREE.PMREMGenerator(renderer); if (envTexture) envTexture.dispose();
      envTexture = pm.fromScene(env, 0.04).texture; scene.environment = envTexture; pm.dispose();
    } catch (_) {}
  }
  buildStudioEnv(accentHex);

  var hemiL = new THREE.HemisphereLight(0xdbeafe, 0x0b101d, 0.65); scene.add(hemiL);
  var keyL = new THREE.DirectionalLight(0xfff2dc, 1.9); keyL.position.set(7.5, 12.5, 6.5); keyL.castShadow = true;
  keyL.shadow.mapSize.set(isMobStage ? 512 : 1024, isMobStage ? 512 : 1024);
  keyL.shadow.camera.near = 1.5; keyL.shadow.camera.far = 34; keyL.shadow.camera.left = -8.5; keyL.shadow.camera.right = 8.5; keyL.shadow.camera.top = 8.5; keyL.shadow.camera.bottom = -8.5;
  scene.add(keyL);
  var rimL = new THREE.DirectionalLight(accentHex, 0.95); rimL.position.set(-8, 5, -7); scene.add(rimL);
  var goldL = new THREE.PointLight(initCfg.gold, 1.0, 36); goldL.position.set(-6, 4.5, 5); scene.add(goldL);

  var floor = new THREE.Group(); scene.add(floor);
  var radarGrp = new THREE.Group(); floor.add(radarGrp);
  var radarRingsGold = [];
  for (var r = 2; r <= 14; r += 2) {
    var ringMat = new THREE.MeshBasicMaterial({ color: r % 4 === 0 ? initCfg.gold : accentHex, transparent: true, opacity: r % 4 === 0 ? 0.28 : 0.13, side: THREE.DoubleSide, depthWrite: false });
    var ring = new THREE.Mesh(new THREE.RingGeometry(r - 0.015, r, 128), ringMat); ring.rotation.x = -Math.PI / 2; ring.position.y = 0.005; radarGrp.add(ring);
    if (r % 4 === 0) radarRingsGold.push(ringMat);
  }
  var discMat = new THREE.MeshStandardMaterial({ color: initCfg.disc, metalness: 0.78, roughness: 0.42 });
  var disc = new THREE.Mesh(new THREE.CircleGeometry(14.6, 96), discMat); disc.rotation.x = -Math.PI / 2; disc.position.y = -0.02; disc.receiveShadow = true; radarGrp.add(disc);
  var sweepMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
    uniforms: { c: { value: new THREE.Color(accentHex) }, maxR: { value: 14.0 }, opacityScale: { value: 0.20 } },
    vertexShader: "varying vec2 vPos; void main(){ vPos = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
    fragmentShader: "uniform vec3 c; uniform float maxR; uniform float opacityScale; varying vec2 vPos; void main(){ float r = length(vPos) / maxR; float a = atan(vPos.y, vPos.x); if(a < 0.0) a += 6.2831853; float s = smoothstep(0.0, 0.785398, a); float rd = smoothstep(0.08, 0.22, r) * (1.0 - smoothstep(0.82, 1.0, r)); gl_FragColor = vec4(c, s * rd * opacityScale); }"
  });
  var sweep = new THREE.Mesh(new THREE.CircleGeometry(14, 64, 0, Math.PI / 4), sweepMat); sweep.rotation.x = -Math.PI / 2; sweep.position.y = 0.01; radarGrp.add(sweep);

  var gridGrp = new THREE.Group();
  var gridHelper = new THREE.GridHelper(22, 22, initCfg.gold, 0x334155); gridHelper.material.transparent = true; gridHelper.material.opacity = 0.24;
  var gridPlane = new THREE.Mesh(new THREE.PlaneGeometry(22, 22), new THREE.ShadowMaterial({ opacity: 0.35 })); gridPlane.rotation.x = -Math.PI / 2; gridPlane.position.y = -0.005; gridPlane.receiveShadow = true;
  gridGrp.add(gridHelper, gridPlane); floor.add(gridGrp);

  var minimalGrp = new THREE.Group();
  var minDiscMat = new THREE.MeshStandardMaterial({ color: initCfg.disc, metalness: 0.65, roughness: 0.55, transparent: true, opacity: 0.92 });
  var minDisc = new THREE.Mesh(new THREE.CircleGeometry(7.2, 96), minDiscMat); minDisc.rotation.x = -Math.PI / 2; minDisc.position.y = -0.025; minDisc.receiveShadow = true;
  var minRingMat = new THREE.MeshBasicMaterial({ color: initCfg.gold, transparent: true, opacity: 0.38, side: THREE.DoubleSide, depthWrite: false });
  var minRing = new THREE.Mesh(new THREE.RingGeometry(5.15, 5.19, 128), minRingMat); minRing.rotation.x = -Math.PI / 2;
  minimalGrp.add(minDisc, minRing); floor.add(minimalGrp);

  var orbitalGrp = new THREE.Group();
  var orbRingMats = [];
  [3.4, 6.4, 9.6, 13.0].forEach(function (rad, idx) {
    var orm = new THREE.MeshBasicMaterial({ color: idx % 2 === 0 ? initCfg.gold : accentHex, transparent: true, opacity: idx % 2 === 0 ? 0.32 : 0.20, side: THREE.DoubleSide, depthWrite: false });
    var orbR = new THREE.Mesh(new THREE.RingGeometry(rad - 0.018, rad, 128), orm); orbR.rotation.x = -Math.PI / 2; orbR.position.y = -0.04; orbitalGrp.add(orbR); orbRingMats.push(orm);
  });
  var axisPts = [];
  for (var ai = 0; ai < 12; ai++) { var ang = (ai / 12) * Math.PI * 2; axisPts.push(Math.cos(ang) * 2.2, -0.04, Math.sin(ang) * 2.2, Math.cos(ang) * 13.2, -0.04, Math.sin(ang) * 13.2); }
  var axisGeo = new THREE.BufferGeometry(); axisGeo.setAttribute("position", new THREE.Float32BufferAttribute(axisPts, 3));
  var axisMat = new THREE.LineBasicMaterial({ color: accentHex, transparent: true, opacity: 0.16 });
  orbitalGrp.add(new THREE.LineSegments(axisGeo, axisMat));
  var starN = 1000, stPos = new Float32Array(starN * 3), stCol = new Float32Array(starN * 3);
  for (var si = 0; si < starN; si++) {
    var sr = 36 + Math.random() * 44, stTheta = Math.random() * Math.PI * 2, stPhi = Math.acos(2 * Math.random() - 1);
    stPos[si * 3] = sr * Math.sin(stPhi) * Math.cos(stTheta); stPos[si * 3 + 1] = sr * Math.cos(stPhi); stPos[si * 3 + 2] = sr * Math.sin(stPhi) * Math.sin(stTheta);
    var cPick = si % 5 === 0 ? new THREE.Color(initCfg.gold) : (si % 3 === 0 ? new THREE.Color(0x93c5fd) : new THREE.Color(0xf8fafc));
    stCol[si * 3] = cPick.r; stCol[si * 3 + 1] = cPick.g; stCol[si * 3 + 2] = cPick.b;
  }
  var starGeo = new THREE.BufferGeometry(); starGeo.setAttribute("position", new THREE.BufferAttribute(stPos, 3)); starGeo.setAttribute("color", new THREE.BufferAttribute(stCol, 3));
  var starMat = new THREE.PointsMaterial({ size: 0.42, vertexColors: true, map: softGlowTex, transparent: true, opacity: 0.85, depthWrite: false, blending: THREE.AdditiveBlending });
  var spaceStars = new THREE.Points(starGeo, starMat); orbitalGrp.add(spaceStars); floor.add(orbitalGrp);

  var dustN = 120, dp = new Float32Array(dustN * 3), dsp = new Float32Array(dustN);
  for (var di = 0; di < dustN; di++) { var dr = 2 + Math.random() * 11, da = Math.random() * 6.283; dp[di * 3] = Math.cos(da) * dr; dp[di * 3 + 1] = 0.2 + Math.random() * 7.5; dp[di * 3 + 2] = Math.sin(da) * dr; dsp[di] = 0.10 + Math.random() * 0.26; }
  var dustG = new THREE.BufferGeometry(), dustAttr = new THREE.BufferAttribute(dp, 3); dustAttr.setUsage(THREE.DynamicDrawUsage); dustG.setAttribute("position", dustAttr);
  var dustMat = new THREE.PointsMaterial({ color: initCfg.reticle, map: softGlowTex, size: 0.14, transparent: true, opacity: 0.48, blending: THREE.AdditiveBlending, depthWrite: false });
  var dust = new THREE.Points(dustG, dustMat); scene.add(dust);

  var floorMode = PAYLOAD.stageFloor || catProf.defaultFloor || "radar";
  function setFloor(mode) {
    var m = mode || catProf.defaultFloor || "radar";
    if (cat === "astro" && (m === "radar" || m === "minimal" || m === "space")) m = "orbital";
    floorMode = m;
    radarGrp.visible = (floorMode === "radar"); gridGrp.visible = (floorMode === "grid");
    minimalGrp.visible = (floorMode === "minimal"); orbitalGrp.visible = (floorMode === "orbital");
    sweep.visible = (floorMode === "radar"); dust.visible = (floorMode !== "none" && floorMode !== "orbital");
  }
  setFloor(floorMode);

  var reticleMat = new THREE.MeshBasicMaterial({ color: initCfg.reticle, transparent: true, opacity: 0.85, side: THREE.DoubleSide, depthWrite: false });
  var reticle = new THREE.Mesh(new THREE.RingGeometry(0.62, 0.70, 64), reticleMat); reticle.rotation.x = -Math.PI / 2; reticle.visible = false; scene.add(reticle);
  var selectedObj = null, world = new THREE.Group(); scene.add(world);

  var explodeRegistry = [];
  function toVec3(v) { return v && v.isVector3 ? v.clone() : new THREE.Vector3(v[0], v[1], v[2]); }
  function makeKit() {
    var kit = {
      clamp01: function (v) { return Math.max(0, Math.min(1, v)); },
      lerp: function (a, b, t) { return a + (b - a) * t; },
      smoothstep: function (e0, e1, x) { var t = kit.clamp01((x - e0) / (e1 - e0)); return t * t * (3 - 2 * t); },
      mat: {
        metal: function (hex, m, r) { return new THREE.MeshStandardMaterial({ color: hex !== undefined ? hex : 0x161c28, metalness: m !== undefined ? m : 0.80, roughness: r !== undefined ? r : 0.25 }); },
        obsidian: function () { return kit.mat.metal(0x0c101b, 0.65, 0.35); },
        gold: function () { return kit.mat.metal(0xd4a024, 0.88, 0.20); },
        glass: function (hex, op) { return new THREE.MeshStandardMaterial({ color: hex !== undefined ? hex : 0x94a3b8, metalness: 0.12, roughness: 0.08, transparent: true, opacity: op !== undefined ? op : 0.26 }); },
        glow: function (hex, intensity) { var col = hex !== undefined ? hex : ctx.accent; return new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: intensity !== undefined ? intensity : 2.0, metalness: 0.15, roughness: 0.25, toneMapped: false }); },
        wire: function (hex, op) { return new THREE.MeshBasicMaterial({ color: hex !== undefined ? hex : ctx.accent, wireframe: true, transparent: true, opacity: op !== undefined ? op : 0.30 }); }
      },
      explodeRegister: function (obj, offsetVec) { explodeRegistry.push({ obj: obj, base: obj.position.clone(), offset: toVec3(offsetVec) }); return obj; },
      setExplode: function (factor) { var f = kit.clamp01(factor); for (var i = 0; i < explodeRegistry.length; i++) { var e = explodeRegistry[i]; e.obj.position.copy(e.base).addScaledVector(e.offset, f); } },
      screenCanvas: function (w, h, drawFn) {
        var cvs = document.createElement("canvas"); cvs.width = w || 512; cvs.height = h || 320;
        var c2 = cvs.getContext("2d"), tex = new THREE.CanvasTexture(cvs); tex.anisotropy = 4;
        var mat = new THREE.MeshBasicMaterial({ map: tex, toneMapped: false });
        var redraw = function () { if (drawFn) drawFn(c2, cvs.width, cvs.height); tex.needsUpdate = true; };
        redraw(); return { canvas: cvs, ctx2d: c2, texture: tex, material: mat, update: redraw };
      },
      pedestal: function (radius, height) {
        var r = radius || 2.8, h = height || 0.42, grp = new THREE.Group();
        var lower = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.94, r, h * 0.55, 64), kit.mat.metal(0x131823, 0.8, 0.28)); lower.position.y = h * 0.275;
        var upper = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.82, r * 0.88, h * 0.45, 64), kit.mat.obsidian()); upper.position.y = h * 0.775;
        var trim = new THREE.Mesh(new THREE.TorusGeometry(r * 0.83, 0.028, 12, 128), kit.mat.glow(0xd4a024, 1.8)); trim.rotation.x = Math.PI / 2; trim.position.y = h;
        grp.add(lower, upper, trim); return { group: grp, topY: h };
      },
      beacon: function (x, y, z, color, inspectInfo) {
        var col = color !== undefined ? color : ctx.accent, grp = new THREE.Group(); grp.position.set(x, y, z);
        var pad = new THREE.Mesh(new THREE.CylinderGeometry(0.20, 0.26, 0.07, 24), kit.mat.metal(0x141a26, 0.82, 0.28)); pad.position.y = 0.035;
        var stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.04, 0.68, 16), kit.mat.metal(0x1e2636, 0.75, 0.3)); stalk.position.y = 0.41;
        var orb = new THREE.Mesh(new THREE.OctahedronGeometry(0.11, 1), kit.mat.glow(col, 2.2)); orb.position.y = 0.84;
        var aura = new THREE.Sprite(new THREE.SpriteMaterial({ map: softGlowTex, color: col, transparent: true, opacity: 0.72, blending: THREE.AdditiveBlending, depthWrite: false }));
        aura.position.y = 0.84; aura.scale.set(0.72, 0.72, 1);
        var halo = new THREE.Mesh(new THREE.RingGeometry(0.26, 0.30, 32), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.42, side: THREE.DoubleSide }));
        halo.rotation.x = -Math.PI / 2; halo.position.y = 0.018; grp.add(pad, stalk, orb, aura, halo);
        if (inspectInfo) ctx.makeInspectable(grp, inspectInfo);
        return { group: grp, orb: orb, halo: halo };
      },
      conduit: function (p1, p2, arcHeight, color, radius) {
        var v1 = toVec3(p1), v2 = toVec3(p2), mid = v1.clone().add(v2).multiplyScalar(0.5); mid.y += (arcHeight !== undefined ? arcHeight : 1.1);
        var curve = new THREE.QuadraticBezierCurve3(v1, mid, v2);
        return { mesh: new THREE.Mesh(new THREE.TubeGeometry(curve, 32, radius || 0.014, 8, false), new THREE.MeshBasicMaterial({ color: color !== undefined ? color : ctx.accent, transparent: true, opacity: 0.42 })), curve: curve };
      },
      flow: function (curve, count, color, size) {
        var n = count || 4, col = color !== undefined ? color : ctx.goldBright, grp = new THREE.Group(), sz = size || 0.045;
        var geo = new THREE.SphereGeometry(sz, 10, 10), mat = kit.mat.glow(col, 2.4);
        var haloMat = new THREE.SpriteMaterial({ map: softGlowTex, color: col, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false });
        var beads = [];
        for (var i = 0; i < n; i++) { var node = new THREE.Group(); node.add(new THREE.Mesh(geo, mat)); var sp = new THREE.Sprite(haloMat); sp.scale.set(sz * 5, sz * 5, 1); node.add(sp); grp.add(node); beads.push({ mesh: node, t: i / n }); }
        return { group: grp, update: function (dt, speed) { var sp = speed !== undefined ? speed : 0.35; for (var j = 0; j < beads.length; j++) { beads[j].t = (beads[j].t + dt * sp) % 1; curve.getPointAt(beads[j].t, beads[j].mesh.position); } } };
      },
      bbox: function (w, h, d, color) {
        var col = color !== undefined ? color : ctx.accent, grp = new THREE.Group(), boxGeo = new THREE.BoxGeometry(w, h, d);
        grp.add(new THREE.LineSegments(new THREE.EdgesGeometry(boxGeo), new THREE.LineBasicMaterial({ color: col, transparent: true, opacity: 0.88 })));
        grp.add(new THREE.Mesh(boxGeo, new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.06, depthWrite: false })));
        return grp;
      },
      frustum: function (fovDeg, range, color) {
        var col = color !== undefined ? color : ctx.accent, len = range || 3.2, endR = Math.tan(THREE.MathUtils.degToRad((fovDeg || 42) * 0.5)) * len, grp = new THREE.Group();
        var body = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.20, 0.34), kit.mat.metal(0x161d2b)); body.position.z = -0.17;
        var lens = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.09, 0.08, 24), kit.mat.glow(col, 1.9)); lens.rotation.x = Math.PI / 2;
        var coneGeo = new THREE.CylinderGeometry(0.02, endR, len, 4, 1, true); coneGeo.rotateY(Math.PI / 4); coneGeo.translate(0, -len * 0.5, 0); coneGeo.rotateX(-Math.PI / 2);
        grp.add(body, lens); grp.add(new THREE.Mesh(coneGeo, new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.06, side: THREE.DoubleSide, depthWrite: false })));
        grp.add(new THREE.LineSegments(new THREE.EdgesGeometry(coneGeo), new THREE.LineBasicMaterial({ color: col, transparent: true, opacity: 0.48 })));
        return grp;
      },
      terrain: function (size, segs, heightFn, color) {
        var sz = size || 8, sg = Math.min(segs || 28, 36), fn = heightFn || function (x, y) { return Math.sin(x * 0.6) * Math.cos(y * 0.6) * 0.45; };
        var geo = new THREE.PlaneGeometry(sz, sz, sg, sg); geo.rotateX(-Math.PI / 2);
        var pos = geo.attributes.position; for (var i = 0; i < pos.count; i++) pos.setY(i, fn(pos.getX(i), pos.getZ(i)));
        geo.computeVertexNormals(); var grp = new THREE.Group();
        var solid = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: 0x101723, metalness: 0.42, roughness: 0.58 })); solid.receiveShadow = true; grp.add(solid);
        return grp;
      },
      orbitRing: function (radius, tube, color) { return new THREE.Mesh(new THREE.TorusGeometry(radius, tube || 0.02, 12, 128), kit.mat.glow(color !== undefined ? color : 0xd4a024, 1.8)); },
      label: function (text, pos, opts) {
        var o = opts || {}, cvs = document.createElement("canvas"); cvs.width = 640; cvs.height = 144;
        var c2 = cvs.getContext("2d"), bgCol = toCssColor(o.bg, "rgba(7,11,21,0.88)"), borderCol = toCssColor(o.border, "#d4a024"), textCol = toCssColor(o.color, "#f8fafc");
        c2.fillStyle = bgCol; c2.strokeStyle = borderCol; c2.lineWidth = 3; c2.beginPath();
        if (c2.roundRect) c2.roundRect(16, 22, 608, 100, 50); else c2.rect(16, 22, 608, 100); c2.fill(); c2.stroke();
        c2.fillStyle = textCol; c2.font = "600 30px 'Noto Sans Georgian', sans-serif"; c2.textAlign = "center"; c2.textBaseline = "middle"; c2.fillText(String(text || "").trim(), 320, 74, 530);
        var spr = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(cvs), transparent: true, depthTest: o.depthTest !== false }));
        spr.position.set(pos[0], pos[1], pos[2]); var sc = o.scale || 2.1; spr.scale.set(sc, sc * 0.225, 1); spr.renderOrder = 8; return spr;
      }
    };
    return kit;
  }

  var rawControls = (PAYLOAD.controls && PAYLOAD.controls.length)
    ? PAYLOAD.controls
    : (PAYLOAD.sliders || []).map(function (s, idx) { return { type: "slider", key: s.key || ("param" + (idx + 1)), min: s.min, max: s.max, step: s.step || 1, val: s.val, unit: s.unit || "" }; });
  var state = { param1: 60, param2: 85, param3: 0, elapsed: 0, paused: false };
  rawControls.forEach(function (c, idx) { var iv = Number(c.val !== undefined ? c.val : 0); state["param" + (idx + 1)] = iv; if (c.key) state[c.key] = iv; });

  var inspectables = [], kpiEls = [], kpiLast = [], kpiPaths = [], kpiHistory = [], lastSparkSample = 0;
  function updateSparkline(idx, text, explicitNum) {
    var pathEl = kpiPaths[idx]; if (!pathEl) return;
    var num = explicitNum !== undefined ? Number(explicitNum) : parseFloat(String(text).replace(/,/g, "").replace(/[^\d.-]+/g, " ").trim().split(/\s+/)[0]);
    if (!Number.isFinite(num)) { pathEl.setAttribute("d", ""); return; }
    var arr = kpiHistory[idx] || (kpiHistory[idx] = []); arr.push(num); if (arr.length > 26) arr.shift();
    if (arr.length < 2) return;
    var minV = Math.min.apply(null, arr), maxV = Math.max.apply(null, arr), span = (maxV - minV) || 1;
    pathEl.setAttribute("d", arr.map(function (v, i) { return (i === 0 ? "M" : "L") + ((i / (arr.length - 1)) * 100).toFixed(1) + " " + (14 - ((v - minV) / span) * 11).toFixed(1); }).join(" "));
  }

  var ctx = {
    THREE: THREE, world: world, state: state, scene: scene, camera: camera, renderer: renderer, floor: floor, setFloor: setFloor,
    accent: accentHex, gold: initCfg.gold, goldBright: 0xf3c65f,
    makeInspectable: function (mesh, info) { mesh.userData.inspect = info || {}; inspectables.push(mesh); return mesh; },
    setKpi: function (idx, text, numericOpt) {
      var val = String(text);
      if (kpiEls[idx] && kpiLast[idx] !== val) { kpiLast[idx] = val; kpiEls[idx].textContent = val; }
      if (performance.now() - lastSparkSample > 180 || numericOpt !== undefined) updateSparkline(idx, val, numericOpt);
    }
  };
  ctx.kit = makeKit();

  var fbCore = null, fbRing1 = null, fbRing2 = null, fbBeacons = [];
  function buildFallbackHeroWorld() {
    var ped = ctx.kit.pedestal(3.0, 0.44); world.add(ped.group);
    var coreGrp = new THREE.Group(); coreGrp.position.y = 2.0;
    fbCore = new THREE.Mesh(new THREE.OctahedronGeometry(0.68, 1), ctx.kit.mat.glow(accentHex, 1.8));
    var shell = new THREE.Mesh(new THREE.IcosahedronGeometry(0.95, 1), ctx.kit.mat.wire(initCfg.gold, 0.45));
    fbRing1 = ctx.kit.orbitRing(1.55, 0.025, initCfg.gold); fbRing1.rotation.x = 0.7;
    fbRing2 = ctx.kit.orbitRing(2.05, 0.018, accentHex); fbRing2.rotation.y = 0.8;
    coreGrp.add(fbCore, shell, fbRing1, fbRing2);
    ctx.makeInspectable(coreGrp, { geTitle: "Core Engine", enTitle: "Core Intelligence Engine", geDesc: "პარამეტრული 3D ბირთვი.", enDesc: "Parametric 3D core synchronized with MVP workbench." });
    ctx.kit.explodeRegister(fbRing1, [0, 0.8, 0]); ctx.kit.explodeRegister(fbRing2, [0, -0.6, 0]);
    world.add(coreGrp);
    for (var i = 0; i < 4; i++) {
      var a = (i / 4) * Math.PI * 2, bx = Math.cos(a) * 2.1, bz = Math.sin(a) * 2.1;
      var bc = ctx.kit.beacon(bx, ped.topY, bz, i % 2 === 0 ? accentHex : initCfg.gold, { geTitle: "Node 0" + (i + 1), enTitle: "Subsystem Node 0" + (i + 1), geDesc: "სენსორული კვანძი.", enDesc: "Autonomous subsystem node." });
      world.add(bc.group); ctx.kit.explodeRegister(bc.group, [bx * 0.45, 0.4, bz * 0.45]);
      var cd = ctx.kit.conduit([bx, ped.topY + 0.84, bz], [0, 2.0, 0], 0.4, i % 2 === 0 ? accentHex : initCfg.gold); world.add(cd.mesh);
      fbBeacons.push(ctx.kit.flow(cd.curve, 3, initCfg.gold, 0.04)); world.add(fbBeacons[i].group);
    }
  }
  function updateFallbackWorld(dt) {
    if (!fbCore) return;
    var g = (state.param1 || 50) / 50, f = (state.param2 || 80) / 80;
    fbCore.rotation.y += dt * 0.7 * f; fbCore.rotation.x += dt * 0.3; fbRing1.rotation.z += dt * 0.5 * f; fbRing2.rotation.x -= dt * 0.4 * f;
    fbCore.scale.setScalar(0.85 + g * 0.25); fbBeacons.forEach(function (fl) { fl.update(dt, 0.35 * f); });
    ctx.setKpi(0, Math.round(state.param1) + "%", state.param1); ctx.setKpi(1, Math.round(12 / Math.max(0.2, f)) + " ms");
    ctx.setKpi(2, (98.2 + (g * 0.9)).toFixed(1) + "%"); ctx.setKpi(3, "$" + Math.round(state.param1 * 18) + "K");
  }

  var hasInjected = (typeof buildWorld === "function" && typeof updateWorld === "function");
  var hasOverlayFn = (typeof drawOverlay === "function");
  if (hasInjected) {
    try {
      buildWorld(ctx);
      world.traverse(function (obj) {
        if (obj.isMesh) {
          var mat = obj.material, isTrans = Array.isArray(mat) ? mat.some(function (m) { return m && m.transparent; }) : (mat && mat.transparent);
          if (!isTrans) obj.castShadow = true;
          obj.receiveShadow = true;
        }
      });
    } catch (e) { showError("buildWorld error: " + e.message); }
  } else { buildFallbackHeroWorld(); }

  var renderModeIdx = 0, renderModeLabels = ["PBR", "CAD", "WIRE"];
  var blueprintMat = new THREE.MeshBasicMaterial({ color: accentHex, wireframe: true, transparent: true, opacity: 0.42 });
  var cadSolidMat = new THREE.MeshStandardMaterial({ color: 0x0b1a2e, emissive: accentHex, emissiveIntensity: 0.22, roughness: 0.5, metalness: 0.2, transparent: true, opacity: 0.85 });
  function cycleRenderMode() {
    renderModeIdx = (renderModeIdx + 1) % 3; $("btn-mode").textContent = renderModeLabels[renderModeIdx]; $("btn-mode").classList.toggle("on", renderModeIdx !== 0); playTick();
    world.traverse(function (obj) {
      if (!obj.isMesh) return;
      if (!obj.userData.__origMat) obj.userData.__origMat = obj.material;
      obj.material = renderModeIdx === 0 ? obj.userData.__origMat : (renderModeIdx === 1 ? cadSolidMat : blueprintMat);
    });
  }

  var composer = null, bloomPass = null, exposurePass = null, bloomEnabled = false;
  try {
    if (THREE.EffectComposer && THREE.UnrealBloomPass && THREE.RenderPass && THREE.ShaderPass) {
      composer = new THREE.EffectComposer(renderer); composer.addPass(new THREE.RenderPass(scene, camera));
      bloomPass = new THREE.UnrealBloomPass(new THREE.Vector2(512, 512), 0.38, 0.5, 0.88); bloomPass.enabled = currentTheme !== "light"; composer.addPass(bloomPass);
      exposurePass = new THREE.ShaderPass({
        uniforms: { tDiffuse: { value: null }, exposure: { value: currentTheme === "light" ? 0.90 : 1.04 } },
        vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
        fragmentShader: "uniform sampler2D tDiffuse; uniform float exposure; varying vec2 vUv; vec3 aces(vec3 x){ return clamp((x*(2.51*x+0.03))/(x*(2.43*x+0.59)+0.14),0.0,1.0); } void main(){ vec3 c = texture2D(tDiffuse, vUv).rgb * exposure; gl_FragColor = vec4(aces(c), 1.0); }"
      });
      composer.addPass(exposurePass); renderer.toneMapping = THREE.NoToneMapping; bloomEnabled = true;
    }
  } catch (_) { composer = null; bloomEnabled = false; }

  var lastStageW = 0, lastStageH = 0, lastStageDpr = 0;
  function resizeStage() {
    var hostEl = $("stage-canvas-host") || $("stage-wrap"), r = hostEl.getBoundingClientRect();
    if (r.width <= 0 || r.height <= 0) return;
    var nextDpr = Math.min(window.devicePixelRatio || 1, r.width <= 768 ? 1.5 : 1.75), rw = Math.round(r.width), rh = Math.round(r.height);
    if (rw === lastStageW && rh === lastStageH && nextDpr === lastStageDpr) return;
    lastStageW = rw; lastStageH = rh; lastStageDpr = nextDpr;
    camera.aspect = r.width / r.height; camera.updateProjectionMatrix();
    renderer.setPixelRatio(nextDpr); renderer.setSize(r.width, r.height, false);
    if (composer && bloomEnabled) { if (composer.setPixelRatio) composer.setPixelRatio(Math.min(nextDpr, 1.5)); composer.setSize(r.width, r.height); }
    drawNeoSpectrum();
  }
  window.addEventListener("resize", resizeStage, { passive: true });
  if ("ResizeObserver" in window) new ResizeObserver(resizeStage).observe($("stage-canvas-host") || $("stage-wrap"));
  resizeStage();

  var presets = (PAYLOAD.cameraPresets && PAYLOAD.cameraPresets.length >= 1) ? PAYLOAD.cameraPresets : [{ pos: [9, 5.5, 10], target: [0, 1.2, 0] }];
  var camAnim = null, activePresetIdx = 0, tourActive = false, tourIdx = 0, tourTimer = 0;
  var explodeActive = false, explodeVal = 0, pitchMode = false;

  function goPreset(idx) {
    stopTour(); var p = presets[idx]; if (!p || !p.pos || !p.target) return;
    activePresetIdx = idx; $("cam-pills").querySelectorAll(".cam-btn").forEach(function (b, bi) { b.classList.toggle("on", bi === idx); });
    camAnim = { t: 0, fromP: camera.position.clone(), fromT: controls.target.clone(), toP: new THREE.Vector3(p.pos[0], p.pos[1], p.pos[2]), toT: new THREE.Vector3(p.target[0], p.target[1], p.target[2]) };
    playTick();
  }
  function focusInspectable(obj, angleOffset) {
    if (!obj) return; showInspectCard(obj);
    var b = new THREE.Box3().setFromObject(obj); if (b.isEmpty()) return;
    var ctr = b.getCenter(new THREE.Vector3()), sz = b.getSize(new THREE.Vector3()), dist = Math.max(3.4, Math.max(sz.x, sz.y, sz.z) * 2.8), angle = (angleOffset || 0) * 1.15 + 0.6;
    camAnim = { t: 0, fromP: camera.position.clone(), fromT: controls.target.clone(), toP: new THREE.Vector3(ctr.x + Math.cos(angle) * dist, Math.max(2.0, ctr.y + dist * 0.55), ctr.z + Math.sin(angle) * dist), toT: ctr };
  }
  function stopTour() { if (tourActive) { tourActive = false; $("btn-tour").classList.remove("on"); } }
  function toggleTour() {
    if (!inspectables.length) return;
    tourActive = !tourActive; $("btn-tour").classList.toggle("on", tourActive);
    if (tourActive) { controls.autoRotate = false; tourIdx = 0; tourTimer = 0; focusInspectable(inspectables[0], 0); }
  }
  function toggleExplode() {
    explodeActive = !explodeActive; $("btn-explode").classList.toggle("on", explodeActive);
    if (!explodeRegistry.length) {
      world.children.forEach(function (ch, idx) {
        var a = (idx / Math.max(1, world.children.length)) * Math.PI * 2;
        ctx.kit.explodeRegister(ch, [Math.cos(a) * 0.9, idx * 0.35 + 0.2, Math.sin(a) * 0.9]);
      });
    }
    playInspectChime();
  }
  function togglePitchMode() {
    pitchMode = !pitchMode; document.body.classList.toggle("pitch-mode", pitchMode); $("btn-pitch").classList.toggle("on", pitchMode);
    if (pitchMode) { updatePitchCaption(0); if (!tourActive && inspectables.length) toggleTour(); } else stopTour();
    setTimeout(resizeStage, 60);
  }
  function updatePitchCaption(idx) {
    var dos = PAYLOAD.dossier || {}, L = (PAYLOAD.i18n && PAYLOAD.i18n[lang]) || {};
    var slides = [
      { k: "01 // HOOK", t: L.title || "", d: (dos.hook && dos.hook[lang]) || L.subtitle || "" },
      { k: "02 // MECHANISM", t: (dos.moat && dos.moat[lang]) || "Technical Core", d: (dos.mech && dos.mech[lang]) || "" },
      { k: "03 // COMMERCIAL DEAL", t: (dos.ticket && dos.ticket[lang]) || "B2B Scale", d: (dos.edge && dos.edge[lang]) || "" },
      { k: "04 // GUARDRAIL", t: (dos.buyer && dos.buyer[lang]) || "Safety First", d: (dos.guard && dos.guard[lang]) || "" }
    ];
    var s = slides[idx % slides.length];
    if ($("pitch-kicker")) $("pitch-kicker").textContent = s.k;
    if ($("pitch-title")) $("pitch-title").textContent = s.t;
    if ($("pitch-desc")) $("pitch-desc").textContent = s.d;
  }

  camera.position.set(presets[0].pos[0], presets[0].pos[1], presets[0].pos[2]);
  controls.target.set(presets[0].target[0], presets[0].target[1], presets[0].target[2]); controls.update();
  var idleTimer = null;
  controls.addEventListener("start", function () { controls.autoRotate = false; stopTour(); clearTimeout(idleTimer); });
  controls.addEventListener("end", function () { clearTimeout(idleTimer); idleTimer = setTimeout(function () { if (!tourActive) controls.autoRotate = true; }, 5500); });
  $("btn-zoom-in").onclick = function () { var d = camera.position.clone().sub(controls.target); if (d.length() > 3.2) { d.multiplyScalar(0.82); camera.position.copy(controls.target).add(d); } };
  $("btn-zoom-out").onclick = function () { var d = camera.position.clone().sub(controls.target); if (d.length() < 32) { d.multiplyScalar(1.20); camera.position.copy(controls.target).add(d); } };

  function deepenColor(col, maxL) {
    if (!col || !col.isColor) return; var hsl = {}; col.getHSL(hsl);
    if (hsl.s < 0.08 && hsl.l > 0.72) col.setHSL(hsl.h, hsl.s, 0.28); else if (hsl.l > maxL) col.setHSL(hsl.h, Math.min(1, hsl.s * 1.18), maxL);
  }
  function adaptSceneForTheme(isLight) {
    var cfg = SCENE_THEMES[currentPreset] || SCENE_THEMES["emerald-noir"];
    sweepMat.blending = isLight ? THREE.NormalBlending : THREE.AdditiveBlending; sweepMat.uniforms.opacityScale.value = isLight ? 0.30 : 0.20;
    dustMat.blending = isLight ? THREE.NormalBlending : THREE.AdditiveBlending; dustMat.color.setHex(cfg.reticle); dustMat.opacity = isLight ? 0.45 : 0.48;
    starMat.blending = isLight ? THREE.NormalBlending : THREE.AdditiveBlending; starMat.opacity = isLight ? 0.42 : 0.85;
    axisMat.opacity = isLight ? 0.28 : 0.16;
    orbRingMats.forEach(function (om, idx) { om.color.setHex(idx % 2 === 0 ? cfg.gold : accentHex); om.opacity = isLight ? 0.42 : (idx % 2 === 0 ? 0.32 : 0.20); });
    reticleMat.color.setHex(cfg.reticle); minRingMat.color.setHex(cfg.gold);
    for (var ri = 0; ri < radarRingsGold.length; ri++) radarRingsGold[ri].color.setHex(cfg.gold);
    if (gridHelper.material) gridHelper.material.opacity = isLight ? 0.42 : 0.24;
    var visited = new Set();
    var handleMat = function (mat, isLineOrWire) {
      if (!mat || visited.has(mat) || mat.isShaderMaterial) return; visited.add(mat);
      if (!mat.userData.__darkCache) mat.userData.__darkCache = { color: mat.color ? mat.color.clone() : null, emissive: mat.emissive ? mat.emissive.clone() : null, emissiveIntensity: mat.emissiveIntensity, opacity: mat.opacity, blending: mat.blending, toneMapped: mat.toneMapped };
      var c = mat.userData.__darkCache;
      if (!isLight) { if (c.color && mat.color) mat.color.copy(c.color); if (c.emissive && mat.emissive) mat.emissive.copy(c.emissive); if (c.emissiveIntensity !== undefined) mat.emissiveIntensity = c.emissiveIntensity; mat.opacity = c.opacity; mat.blending = c.blending; mat.toneMapped = c.toneMapped; mat.needsUpdate = true; return; }
      if (mat.map && c.blending !== THREE.AdditiveBlending) return;
      if (c.blending === THREE.AdditiveBlending) { mat.blending = THREE.NormalBlending; mat.opacity = Math.min(0.85, c.opacity * 0.95); }
      if (isLineOrWire || mat.wireframe || mat.isLineBasicMaterial || mat.isPointsMaterial || mat.isSpriteMaterial || mat.isMeshBasicMaterial) { if (c.color && mat.color) { mat.color.copy(c.color); deepenColor(mat.color, 0.36); } if (mat.transparent && c.opacity < 0.78) mat.opacity = Math.min(0.90, c.opacity * 1.65); }
      else if (mat.isMeshStandardMaterial || mat.isMeshPhysicalMaterial) {
        var hasEm = c.emissive && (c.emissive.r + c.emissive.g + c.emissive.b) > 0.02;
        if (hasEm && c.emissiveIntensity > 0.3) { mat.toneMapped = true; mat.emissiveIntensity = Math.min(c.emissiveIntensity, 0.75); mat.emissive.copy(c.emissive); deepenColor(mat.emissive, 0.40); if (c.color && mat.color) { mat.color.copy(c.color); deepenColor(mat.color, 0.42); } }
        else if (c.color && mat.color) { mat.color.copy(c.color); var hsl = {}; mat.color.getHSL(hsl); if (hsl.l > 0.68) mat.color.setHSL(hsl.h, hsl.s, 0.52); }
      }
      mat.needsUpdate = true;
    };
    world.traverse(function (obj) {
      if (!obj.material) return; var isLW = Boolean(obj.isLine || obj.isLineSegments || obj.isPoints);
      (Array.isArray(obj.material) ? obj.material : [obj.material]).forEach(function (m) { handleMat(m, isLW); });
      if (obj.userData && obj.userData.__origMat) (Array.isArray(obj.userData.__origMat) ? obj.userData.__origMat : [obj.userData.__origMat]).forEach(function (m) { handleMat(m, isLW); });
    });
  }

  function syncThemeMenuUI() {
    var cfg = SCENE_THEMES[currentPreset] || SCENE_THEMES["emerald-noir"];
    var btn = $("btn-theme"); if (btn) btn.textContent = cfg.glyph || "☾";
    document.querySelectorAll("#theme-menu .tm-item").forEach(function (elBtn) { elBtn.classList.toggle("active", elBtn.getAttribute("data-preset") === currentPreset); });
  }
  function applySceneTheme(themeOrPreset) {
    var presetId = themeOrPreset === "light" ? "botanical" : (themeOrPreset === "dark" ? "emerald-noir" : themeOrPreset);
    if (!SCENE_THEMES[presetId]) presetId = "emerald-noir"; currentPreset = presetId;
    var cfg = SCENE_THEMES[presetId]; currentTheme = cfg.polarity; var isLight = currentTheme === "light";
    document.documentElement.setAttribute("data-theme", currentTheme); document.documentElement.setAttribute("data-style-theme", currentPreset);
    try { localStorage.setItem("pi_theme", currentTheme); localStorage.setItem("pi_theme_preset", currentPreset); } catch (_) {}
    scene.background.setHex(cfg.bg); scene.fog.color.setHex(cfg.bg);
    scene.fog.density = cat === "astro" ? (isLight ? 0.003 : 0.004) : (isLight ? 0.007 : 0.021);
    discMat.color.setHex(cfg.disc); minDiscMat.color.setHex(cfg.disc); goldL.color.setHex(cfg.gold);
    hemiL.color.setHex(isLight ? 0xf8fafc : 0xdbeafe); hemiL.groundColor.setHex(isLight ? 0x334155 : 0x0b101d);
    hemiL.intensity = isLight ? 0.44 : 0.56; keyL.intensity = isLight ? 1.82 : 1.92; rimL.intensity = isLight ? 0.75 : 0.95; goldL.intensity = isLight ? 0.65 : 1.05;
    renderer.toneMappingExposure = isLight ? 0.90 : 1.08;
    if (exposurePass) exposurePass.uniforms.exposure.value = isLight ? 0.90 : 1.04;
    if (bloomPass) { bloomPass.enabled = !isLight; bloomPass.strength = isLight ? 0 : 0.38; }
    buildStudioEnv(accentHex); adaptSceneForTheme(isLight); syncThemeMenuUI(); drawNeoSpectrum();
  }

  function el(tag, cls, text) {
    var node = document.createElement(tag); if (cls) node.className = cls;
    if (text !== undefined && text !== null) node.textContent = String(text); return node;
  }

  /* NEO BROKER (#74) */
  var NEO_TARGETS = [
    { id: "2026 XR4", cls: "M-Type", badge: "m", value: "$1.42T", dv: "4.8 km/s", risk: "1 : 185,000", score: "96 / 100", slope: 0.28, dip1: 0.04, dip2: 0.05, summary: { ge: "მაღალი სიმკვრივის მეტალური ბირთვი: პლატინის (PGM) და კობალტის ანომალია.", en: "Dense metallic core candidate showing elevated Platinum-Group (PGM) & Cobalt NIR reflectance." } },
    { id: "2026 KV9", cls: "C-Type", badge: "c", value: "$380B", dv: "3.9 km/s", risk: "1 : 940,000", score: "93 / 100", slope: -0.06, dip1: 0.14, dip2: 0.26, summary: { ge: "წყლის ყინულის დეპო — იდეალურია ორბიტალური საწვავის სადგურისთვის.", en: "Volatile-rich carbonaceous depot ideal for low-Δv orbital water-ice propellant harvesting." } },
    { id: "2026 AP12", cls: "PHA-S", badge: "pha", value: "$95B", dv: "5.6 km/s", risk: "Torino 1 · 1:4.2k", score: "88 / 100", slope: 0.12, dip1: 0.34, dip2: 0.28, summary: { ge: "პოტენციურად საშიში ობიექტი (PHA): იარკოვსკის თერმული დრიფტი.", en: "Potentially Hazardous Asteroid (PHA): Yarkovsky drift widens 2074–2118 impact cones." } }
  ];
  var neoSelectedIdx = 0;
  function drawNeoSpectrum() {
    var cvs = $("neo-spec-canvas"); if (!cvs) return;
    var r = cvs.getBoundingClientRect(), w = Math.max(240, Math.round(r.width || 360)), h = 110;
    if (cvs.width !== w || cvs.height !== h) { cvs.width = w; cvs.height = h; }
    var g = cvs.getContext("2d"); if (!g) return;
    var tgt = NEO_TARGETS[neoSelectedIdx] || NEO_TARGETS[0];
    g.clearRect(0, 0, w, h); g.beginPath(); g.strokeStyle = tgt.badge === "pha" ? "#fb7185" : "#ebd07e"; g.lineWidth = 2.2;
    for (var i = 0; i <= 80; i++) {
      var u = i / 80, wl = 0.4 + u * 2.1, refl = 0.48 + tgt.slope * u - tgt.dip1 * Math.exp(-Math.pow((wl - 0.95) / 0.14, 2)) - tgt.dip2 * Math.exp(-Math.pow((wl - 1.95) / 0.20, 2));
      var px = u * (w - 16) + 8, py = h - 18 - Math.max(0.08, Math.min(0.88, refl)) * (h - 32);
      if (i === 0) g.moveTo(px, py); else g.lineTo(px, py);
    }
    g.stroke();
  }
  function renderNeoBrokerTerminal(root) {
    var sec = el("section", "neo-sec"); sec.id = "mvp-workbench"; var wrap = el("div", "wrap");
    wrap.appendChild(el("span", "kicker", "00 // LIVE BLOOMBERG ASTEROID TERMINAL"));
    wrap.appendChild(el("h2", "sec-title", lang === "ge" ? "ასტეროიდების სპექტრული შეფასება & Δv ტერმინალი" : "Live Asteroid Spectral Assay & Impact Terminal"));
    var term = el("div", "panel neo-term"), grid = el("div", "neo-grid"), tblWrap = el("div", "neo-table-wrap");
    var tbl = document.createElement("table"); tbl.className = "neo-table";
    tbl.innerHTML = "<thead><tr><th>Target</th><th>Class</th><th>Assay</th><th>Δv</th><th>100Y Risk</th><th>Score</th></tr></thead>";
    var tbody = document.createElement("tbody");
    NEO_TARGETS.forEach(function (t, idx) {
      var tr = document.createElement("tr"); tr.className = "neo-row" + (idx === neoSelectedIdx ? " active" : "");
      tr.innerHTML = "<td>" + t.id + "</td><td><span class='neo-cls " + t.badge + "'>" + t.cls + "</span></td><td>" + t.value + "</td><td>" + t.dv + "</td><td>" + t.risk + "</td><td>" + t.score + "</td>";
      tr.onclick = function () { neoSelectedIdx = idx; playInspectChime(); renderEditorialWebsite(); }; tbody.appendChild(tr);
    });
    tbl.appendChild(tbody); tblWrap.appendChild(tbl); grid.appendChild(tblWrap);
    var sel = NEO_TARGETS[neoSelectedIdx] || NEO_TARGETS[0], assay = el("div", "neo-assay");
    assay.appendChild(el("div", "neo-assay-name", sel.id + " — " + sel.cls)); assay.appendChild(el("p", "ecard-desc", sel.summary[lang] || sel.summary.en));
    var cWrap = el("div", "neo-canvas-wrap"), cEl = document.createElement("canvas"); cEl.id = "neo-spec-canvas"; cEl.height = 110;
    cWrap.appendChild(cEl); assay.appendChild(cWrap); grid.appendChild(assay); term.appendChild(grid); wrap.appendChild(term); sec.appendChild(wrap); root.appendChild(sec);
    requestAnimationFrame(drawNeoSpectrum);
  }

  /* LIVE FRONTEND MVP WORKBENCH */
  var mvpState = { ancOn: true, noisePreset: 0, wallArea: 14, finishIdx: 0, agZone: 0, visCam: 0, visPrivacy: true, aiStep: 2, aiDecision: "PENDING", appScreen: 0 };
  var mvpRafId = null;
  function startMvpCanvasAnim(drawFn) {
    var t0 = performance.now();
    function step(now) {
      var cvs = $("mvp-live-canvas"); if (!cvs || !cvs.isConnected) { mvpRafId = null; return; }
      var r = cvs.getBoundingClientRect(), w = Math.max(240, Math.round(r.width || 420)), h = 180;
      if (cvs.width !== w || cvs.height !== h) { cvs.width = w; cvs.height = h; }
      var g = cvs.getContext("2d"); if (g) drawFn(g, w, h, (now - t0) / 1000);
      mvpRafId = requestAnimationFrame(step);
    }
    mvpRafId = requestAnimationFrame(step);
  }
  function renderMvpWorkbench(root) {
    if (isNeoBroker) { renderNeoBrokerTerminal(root); return; }
    if (mvpRafId !== null) { cancelAnimationFrame(mvpRafId); mvpRafId = null; }
    var isGe = lang === "ge", sec = el("section", "mvp-sec"); sec.id = "mvp-workbench"; var wrap = el("div", "wrap");
    wrap.appendChild(el("span", "kicker", "00 // LIVE FRONTEND MVP SIMULATOR (MOCK DATA)"));
    wrap.appendChild(el("h2", "sec-title", isKineticSilence ? (isGe ? "ოთახის ხმაურის ANC & ფეროფლუიდის კედლის კონფიგურატორი" : "Live Room-Noise ANC Simulator & Architectural Wall Configurator") : (isGe ? "ინტერაქტიული Frontend MVP პროტოტიპი" : "Interactive Live Frontend MVP Workbench")));
    var shell = el("div", "panel mvp-shell"), head = el("div", "mvp-head");
    head.appendChild(el("span", "ecard-code", cat.toUpperCase() + " // FRONTEND MVP WORKBENCH"));
    head.appendChild(el("span", "status-chip", isGe ? "სინქრონიზებულია 3D-თან" : "3D TWIN LINKED"));
    shell.appendChild(head);
    var grid = el("div", "mvp-grid"), leftCol = el("div", "mvp-controls-col"), rightCol = el("div", "mvp-canvas-col");

    if (isKineticSilence) {
      var presetsNoise = [
        { name: isGe ? "ქალაქის ტრაფიკი (78 dB)" : "City Traffic (78 dB)", db: 78, hz: 92 },
        { name: isGe ? "ხმაურიანი ლობი (66 dB)" : "Open Lobby (66 dB)", db: 66, hz: 145 },
        { name: isGe ? "HVAC გუგუნი (56 dB)" : "HVAC Hum (56 dB)", db: 56, hz: 58 },
        { name: isGe ? "ღონისძიება (86 dB)" : "Event Spill (86 dB)", db: 86, hz: 118 }
      ];
      var curN = presetsNoise[mvpState.noisePreset] || presetsNoise[0];
      var residual = Math.max(28, curN.db - (mvpState.ancOn ? 24 : 4));
      var quote = mvpState.wallArea * (mvpState.finishIdx === 0 ? 1850 : 1450);
      leftCol.appendChild(el("div", "sb-head", isGe ? "ოთახის აკუსტიკური სცენარი" : "ROOM ACOUSTIC SCENARIO"));
      var nSeg = el("div", "tab-bar"); nSeg.style.marginBottom = "4px";
      presetsNoise.forEach(function (np, ni) {
        var b = el("button", "tab-btn" + (ni === mvpState.noisePreset ? " active" : ""), np.name); b.type = "button";
        b.onclick = function () { mvpState.noisePreset = ni; state.param1 = np.db; state.param2 = np.hz; playTick(); renderEditorialWebsite(); };
        nSeg.appendChild(b);
      });
      leftCol.appendChild(nSeg);
      var ancBtn = el("button", "ctrl-btn" + (mvpState.ancOn ? " on" : ""), mvpState.ancOn ? (isGe ? "⚡ Active Phase-Inversion ANC: ON (-24 dB)" : "⚡ Active Phase-Inversion ANC: ON (-24 dB)") : (isGe ? "ANC OFF (მხოლოდ პასიური კედელი)" : "ANC OFF (Passive Only)"));
      ancBtn.type = "button"; ancBtn.onclick = function () { mvpState.ancOn = !mvpState.ancOn; state.param3 = mvpState.ancOn ? 100 : 0; playInspectChime(); renderEditorialWebsite(); };
      leftCol.appendChild(ancBtn);
      var areaRow = el("div", "ctrl-row"); areaRow.innerHTML = "<label><span>" + (isGe ? "კედლის ფართობი" : "Wall Area") + "</span><span>" + mvpState.wallArea + " m²</span></label>";
      var areaInp = document.createElement("input"); areaInp.type = "range"; areaInp.min = 4; areaInp.max = 40; areaInp.value = mvpState.wallArea; paintSlider(areaInp);
      areaInp.oninput = function () { mvpState.wallArea = Number(this.value); renderEditorialWebsite(); }; areaRow.appendChild(areaInp); leftCol.appendChild(areaRow);
      var finSeg = el("div", "ctrl-seg");
      [isGe ? "ფეროფლუიდი ($1,850/m²)" : "Ferrofluid ($1,850/m²)", isGe ? "თითბერის პინ-მეში ($1,450/m²)" : "Brass Pin-Mesh ($1,450/m²)"].forEach(function (lbl, fi) {
        var fb = el("button", fi === mvpState.finishIdx ? "on" : "", lbl); fb.type = "button";
        fb.onclick = function () { mvpState.finishIdx = fi; playTick(); renderEditorialWebsite(); }; finSeg.appendChild(fb);
      });
      leftCol.appendChild(finSeg);
      var kRow = el("div", "mvp-kpis");
      [{ k: isGe ? "შემომავალი" : "Incoming", v: curN.db + " dB" }, { k: isGe ? "ნარჩენი ოთახში" : "Residual SPL", v: residual + " dB" }, { k: isGe ? "კედლის ფასი" : "Wall Quote", v: "$" + quote.toLocaleString() }].forEach(function (m) {
        var bx = el("div", "mvp-kpi"); bx.appendChild(el("small", "", m.k)); bx.appendChild(el("strong", "", m.v)); kRow.appendChild(bx);
      });
      leftCol.appendChild(kRow);
      rightCol.appendChild(el("div", "sb-head", isGe ? "ცოცხალი ფაზური ინვერსიის ოსცილოსკოპი" : "LIVE PHASE-INVERSION OSCILLOSCOPE"));
      var cBox = el("div", "mvp-canvas-box"), mCvs = document.createElement("canvas"); mCvs.id = "mvp-live-canvas"; mCvs.height = 180; cBox.appendChild(mCvs); rightCol.appendChild(cBox);
      var mLog = el("div", "mvp-log");
      mLog.innerHTML = "<div class='mvp-log-row'>[DSP-01] " + (mvpState.ancOn ? "180° Counter-Wave Locked @ " + curN.hz + " Hz · Ferrofluid Calm" : "Bypass Mode · Acoustic Wave Exciting Ferrofluid Peaks") + "</div><div class='mvp-log-row'>[MEMS-24] Beamforming Latency: 0.42 ms · Attenuation: " + (mvpState.ancOn ? "-24.0 dB" : "-4.0 dB") + "</div>";
      rightCol.appendChild(mLog);
      startMvpCanvasAnim(function (g, w, h, t) {
        g.clearRect(0, 0, w, h); g.strokeStyle = "rgba(148,163,184,0.14)"; g.beginPath(); g.moveTo(0, h * 0.5); g.lineTo(w, h * 0.5); g.stroke();
        var amp = (curN.db / 90) * (h * 0.34), freq = curN.hz * 0.045;
        g.beginPath(); g.strokeStyle = "#fb7185"; g.lineWidth = 1.6; g.setLineDash([5, 4]);
        for (var i = 0; i <= 100; i++) { var u = i / 100, y1 = h * 0.5 + Math.sin(u * freq + t * 5) * amp + Math.sin(u * freq * 2.1 - t * 3) * (amp * 0.25); if (i === 0) g.moveTo(u * w, y1); else g.lineTo(u * w, y1); }
        g.stroke(); g.setLineDash([]);
        if (mvpState.ancOn) {
          g.beginPath(); g.strokeStyle = "#38bdf8"; g.lineWidth = 1.5;
          for (var j = 0; j <= 100; j++) { var u2 = j / 100, y2 = h * 0.5 - (Math.sin(u2 * freq + t * 5) * amp + Math.sin(u2 * freq * 2.1 - t * 3) * (amp * 0.25)) * 0.92; if (j === 0) g.moveTo(u2 * w, y2); else g.lineTo(u2 * w, y2); }
          g.stroke();
        }
        g.beginPath(); g.strokeStyle = mvpState.ancOn ? "#34d399" : "#fbbf24"; g.lineWidth = 2.6;
        for (var k = 0; k <= 100; k++) { var u3 = k / 100, scR = mvpState.ancOn ? 0.08 : 0.92, y3 = h * 0.5 + (Math.sin(u3 * freq + t * 5) * amp + Math.sin(u3 * freq * 2.1 - t * 3) * (amp * 0.25)) * scR; if (k === 0) g.moveTo(u3 * w, y3); else g.lineTo(u3 * w, y3); }
        g.stroke(); g.fillStyle = "rgba(226,232,240,0.85)"; g.font = "600 10px monospace";
        g.fillText("ROSE: Incoming (" + curN.db + "dB) | CYAN: Inverted | GREEN: Room (" + residual + "dB)", 10, 14);
      });
    } else if (cat === "vision") {
      leftCol.appendChild(el("div", "sb-head", "MULTI-CAM & PRIVACY CONTROLS"));
      var camSeg = el("div", "tab-bar");
      ["CAM-01 Main", "CAM-02 Entry", "CAM-03 Zone B", "CAM-04 VIP"].forEach(function (cm, ci) {
        var b = el("button", "tab-btn" + (ci === mvpState.visCam ? " active" : ""), cm); b.type = "button";
        b.onclick = function () { mvpState.visCam = ci; playTick(); renderEditorialWebsite(); }; camSeg.appendChild(b);
      });
      leftCol.appendChild(camSeg);
      var privBtn = el("button", "ctrl-btn" + (mvpState.visPrivacy ? " on" : ""), mvpState.visPrivacy ? "🔒 Zero-Face Privacy Blur: ON" : "Raw Stream (Audit)");
      privBtn.type = "button"; privBtn.onclick = function () { mvpState.visPrivacy = !mvpState.visPrivacy; playTick(); renderEditorialWebsite(); };
      leftCol.appendChild(privBtn);
      var vk = el("div", "mvp-kpis");
      [{ k: "Latency", v: "11.4 ms" }, { k: "Tracks", v: String(6 + mvpState.visCam * 3) }, { k: "Mode", v: mvpState.visPrivacy ? "ZERO-FACE" : "AUDIT" }].forEach(function (m) {
        var bx = el("div", "mvp-kpi"); bx.appendChild(el("small", "", m.k)); bx.appendChild(el("strong", "", m.v)); vk.appendChild(bx);
      });
      leftCol.appendChild(vk); rightCol.appendChild(el("div", "sb-head", "EDGE RTSP TRACKING PREVIEW"));
      var vBox = el("div", "mvp-canvas-box"), vCvs = document.createElement("canvas"); vCvs.id = "mvp-live-canvas"; vCvs.height = 180; vBox.appendChild(vCvs); rightCol.appendChild(vBox);
      startMvpCanvasAnim(function (g, w, h, t) {
        g.clearRect(0, 0, w, h); g.strokeStyle = "rgba(34,211,238,0.18)"; g.strokeRect(12, 12, w - 24, h - 24);
        for (var i = 0; i < 3 + mvpState.visCam; i++) {
          var cx = w * (0.2 + ((i * 0.23) % 0.65)) + Math.sin(t * 1.1 + i) * 28, cy = h * 0.55 + Math.cos(t * 0.8 + i * 2) * 18;
          g.strokeStyle = "#22d3ee"; g.lineWidth = 1.6; g.strokeRect(cx - 16, cy - 32, 32, 64);
          g.fillStyle = mvpState.visPrivacy ? "rgba(251,191,36,0.55)" : "rgba(34,211,238,0.35)";
          g.beginPath(); g.arc(cx, cy - 18, 6, 0, Math.PI * 2); g.fill();
        }
      });
    } else if (cat === "ai") {
      var stages = [
        { s: "01 // SCOUT", m: isGe ? "გამოვლინდა ბაზრის ანომალია" : "Market anomaly & friction vector detected" },
        { s: "02 // SCIENTIST", m: isGe ? "გაიარა ROI სტრეს-ტესტი" : "Unit economics & risk stress-test verified" },
        { s: "03 // BUILDER", m: isGe ? "მომზადდა პატჩი / კონტრაქტი" : "Execution payload & schema scaffolded" },
        { s: "04 // HARDWARE GATE", m: isGe ? "დაბლოკილია CTAP 2.3 დასტურამდე" : "Paused at CTAP 2.3 / Human Approval Gate" }
      ];
      leftCol.appendChild(el("div", "sb-head", "AUTONOMOUS SWARM CONTROLS"));
      var runBtn = el("button", "ctrl-btn on", "▶ Advance Swarm Step"); runBtn.type = "button";
      runBtn.onclick = function () { mvpState.aiStep = (mvpState.aiStep + 1) % 4; playInspectChime(); renderEditorialWebsite(); }; leftCol.appendChild(runBtn);
      var gateRow = el("div", "ctrl-seg");
      var appB = el("button", mvpState.aiDecision === "APPROVED" ? "on" : "", "🔐 Approve"); appB.type = "button"; appB.onclick = function () { mvpState.aiDecision = "APPROVED"; playInspectChime(); renderEditorialWebsite(); };
      var blkB = el("button", mvpState.aiDecision === "BLOCKED" ? "on" : "", "✕ Block"); blkB.type = "button"; blkB.onclick = function () { mvpState.aiDecision = "BLOCKED"; playTick(); renderEditorialWebsite(); };
      gateRow.appendChild(appB); gateRow.appendChild(blkB); leftCol.appendChild(gateRow);
      rightCol.appendChild(el("div", "sb-head", "SWARM EXECUTION LOG"));
      var aLog = el("div", "mvp-log"); aLog.style.maxHeight = "220px";
      stages.forEach(function (st, si) { var row = el("div", "mvp-log-row", st.s + " — " + st.m + (si === mvpState.aiStep ? " ◀ ACTIVE" : "")); if (si <= mvpState.aiStep) row.style.borderLeftColor = "#fbbf24"; aLog.appendChild(row); });
      rightCol.appendChild(aLog);
    } else if (cat === "apps") {
      leftCol.appendChild(el("div", "sb-head", "INTERACTIVE PRODUCT SCREENS"));
      var screens = [
        { lbl: "01 // Live Core", title: "Local Telemetry & Sync", desc: isGe ? "ავტონომიური მუშაობა ოფლაინ/E2EE რეჟიმში." : "Autonomous local/E2EE execution with zero external cloud leaks." },
        { lbl: "02 // Crypto Guard", title: "BLAKE3 & Key Guard", desc: isGe ? "კრიპტოგრაფიული გასაღებების ვერიფიკაცია." : "Cryptographic verification & immutable compliance trails." },
        { lbl: "03 // Audit QR", title: "Verified Passport", desc: isGe ? "ექსპორტირებადი ციფრული პასპორტი." : "Instant verifiable digital passport exported for clients." }
      ];
      screens.forEach(function (sc, si) {
        var b = el("button", "tab-btn" + (si === mvpState.appScreen ? " active" : ""), sc.lbl); b.type = "button";
        b.onclick = function () { mvpState.appScreen = si; playTick(); renderEditorialWebsite(); }; leftCol.appendChild(b);
      });
      var curSc = screens[mvpState.appScreen] || screens[0], pm = el("div", "phone-mockup"); pm.appendChild(el("div", "phone-notch"));
      var pSc = el("div", "phone-screen"); pSc.appendChild(el("span", "ecard-code", curSc.lbl)); pSc.appendChild(el("strong", "ecard-title", curSc.title)); pSc.appendChild(el("p", "ecard-desc", curSc.desc)); pSc.appendChild(el("div", "status-chip", "● VERIFIED ENGINE"));
      pm.appendChild(pSc); rightCol.appendChild(pm);
    } else {
      leftCol.appendChild(el("div", "sb-head", "SCENARIO & TELEMETRY SIMULATOR"));
      var scNames = [isGe ? "ნორმალური ოპერაცია" : "Nominal Ops", isGe ? "პიკური დატვირთვა" : "Peak Stress", isGe ? "Fail-Safe დაცვა" : "Fail-Safe Lock"];
      var scSeg = el("div", "tab-bar");
      scNames.forEach(function (nm, si) {
        var b = el("button", "tab-btn" + (si === mvpState.agZone ? " active" : ""), nm); b.type = "button";
        b.onclick = function () { mvpState.agZone = si; state.param1 = 40 + si * 28; playTick(); renderEditorialWebsite(); }; scSeg.appendChild(b);
      });
      leftCol.appendChild(scSeg);
      var uk = el("div", "mvp-kpis");
      [{ k: "Scenario", v: scNames[mvpState.agZone] }, { k: "Signal Gain", v: Math.round(state.param1) + "%" }, { k: "Status", v: mvpState.agZone === 2 ? "FAILSAFE OK" : "NOMINAL" }].forEach(function (m) {
        var bx = el("div", "mvp-kpi"); bx.appendChild(el("small", "", m.k)); bx.appendChild(el("strong", "", m.v)); uk.appendChild(bx);
      });
      leftCol.appendChild(uk); rightCol.appendChild(el("div", "sb-head", "REAL-TIME TELEMETRY WAVEFORM"));
      var uBox = el("div", "mvp-canvas-box"), uCvs = document.createElement("canvas"); uCvs.id = "mvp-live-canvas"; uCvs.height = 180; uBox.appendChild(uCvs); rightCol.appendChild(uBox);
      startMvpCanvasAnim(function (g, w, h, t) {
        g.clearRect(0, 0, w, h); var amp = (0.2 + mvpState.agZone * 0.14) * h; g.beginPath(); g.strokeStyle = "#34d399"; g.lineWidth = 2.2;
        for (var i = 0; i <= 100; i++) { var u = i / 100, y = h * 0.5 + Math.sin(u * 12 + t * 4) * amp * 0.5 + Math.cos(u * 27 - t * 2.5) * amp * 0.25; if (i === 0) g.moveTo(u * w, y); else g.lineTo(u * w, y); }
        g.stroke();
      });
    }
    grid.appendChild(leftCol); grid.appendChild(rightCol); shell.appendChild(grid); wrap.appendChild(shell); sec.appendChild(wrap); root.appendChild(sec);
  }

  /* HOW IT WORKS 4-STEP 3D FOCUS */
  var hiwActiveIdx = 0;
  function renderHowItWorks(root) {
    var isGe = lang === "ge", dos = PAYLOAD.dossier || {};
    var steps = (PAYLOAD.howItWorks && PAYLOAD.howItWorks[lang]) || [
      { k: "01 // CAPTURE", t: isGe ? "სენსორული / მონაცემთა მიღება" : "Edge & Signal Capture", d: isGe ? "ფიზიკური სენსორები, კამერები ან API-ები აგროვებენ ნედლ სიგნალს." : "Physical sensors, edge vision, or APIs ingest high-frequency raw telemetry.", payload: '{ "stage": "01_capture", "latency_ms": 0.42, "status": "LOCKED" }' },
      { k: "02 // CORE ENGINE", t: isGe ? "მათემატიკური & AI ბირთვი" : "Core Physics / Math Engine", d: (dos.mech && dos.mech[lang]) || "Deterministic kernel execution.", payload: '{ "stage": "02_kernel", "solver": "real_time", "confidence": 0.984 }' },
      { k: "03 // GUARDRAIL", t: isGe ? "უსაფრთხოება & ვერიფიკაცია" : "Zero-Trust Guardrail", d: (dos.guard && dos.guard[lang]) || "Hard-coded safety bounds.", payload: '{ "stage": "03_guardrail", "human_gate": true, "failsafe": "ARMED" }' },
      { k: "04 // COMMERCIAL ROI", t: isGe ? "ბიზნეს-შედეგი & ავტომატიზაცია" : "Commercial Execution & ROI", d: (dos.edge && dos.edge[lang]) || "Compounding proprietary moat.", payload: '{ "stage": "04_value", "buyer": "' + ((dos.buyer && dos.buyer[lang]) || "Enterprise") + '", "status": "DEPLOY_READY" }' }
    ];
    var sec = el("section", "sec"); sec.id = "how-it-works"; var wrap = el("div", "wrap");
    wrap.appendChild(el("span", "kicker", "01 // HOW IT WORKS — 3D INTERACTIVE FLOW"));
    wrap.appendChild(el("h2", "sec-title", isGe ? "როგორ მუშაობს სისტემა ნაბიჯ-ნაბიჯ (დააკლიკეთ 3D ფოკუსისთვის)" : "How the System Operates Step-by-Step (Click to Focus 3D Twin)"));
    var grid = el("div", "hiw-grid");
    steps.forEach(function (st, idx) {
      var b = el("button", "hiw-step" + (idx === hiwActiveIdx ? " active" : "")); b.type = "button";
      b.appendChild(el("small", "", st.k)); b.appendChild(el("strong", "", st.t)); b.appendChild(el("span", "", st.d));
      b.onclick = function () { hiwActiveIdx = idx; if (inspectables.length) focusInspectable(inspectables[idx % inspectables.length], idx); renderEditorialWebsite(); };
      grid.appendChild(b);
    });
    wrap.appendChild(grid);
    var activeStep = steps[hiwActiveIdx] || steps[0], det = el("div", "hiw-detail"), txtCol = el("div");
    txtCol.appendChild(el("span", "ecard-code", activeStep.k)); txtCol.appendChild(el("h3", "ecard-title", activeStep.t)); txtCol.appendChild(el("p", "ecard-desc", activeStep.d));
    det.appendChild(txtCol); det.appendChild(el("pre", "hiw-code", activeStep.payload || ""));
    wrap.appendChild(det); sec.appendChild(wrap); root.appendChild(sec);
  }

  /* INVESTOR UNIT ECONOMICS */
  function parseEconomicsDefaults() {
    var dos = PAYLOAD.dossier || {}, raw = (dos.ticket && (dos.ticket.en || dos.ticket.ge)) || "$1,200/mo";
    var mo = 1200, setup = 5000, nums = raw.match(/[\d,.]+k?/gi) || [];
    if (nums.length) {
      var pN = function (s) { return parseFloat(s.replace(/[,kK]/g, "")) * (/k$/i.test(s) ? 1000 : 1); };
      var v0 = pN(nums[0]);
      if (/mo|თვე/i.test(raw) && nums.length === 1) { mo = v0; setup = 0; }
      else if (nums.length >= 2) { setup = v0; mo = pN(nums[1]) < 20000 ? pN(nums[1]) : Math.round(v0 * 0.08); }
      else { setup = v0; mo = Math.max(299, Math.round(v0 * 0.05)); }
    }
    return { clients: 18, mo: Math.max(99, Math.min(25000, Math.round(mo))), setup: Math.max(0, Math.min(100000, Math.round(setup))) };
  }
  var roiState = parseEconomicsDefaults();
  function renderInvestorEconomics(root) {
    var isGe = lang === "ge", sec = el("section", "sec"); sec.id = "investor-roi"; var wrap = el("div", "wrap");
    wrap.appendChild(el("span", "kicker", "02 // INVESTOR UNIT ECONOMICS & ARR SIMULATOR"));
    wrap.appendChild(el("h2", "sec-title", isGe ? "საინვესტიციო ეკონომიკა და 36-თვიანი ARR მოდელი" : "Interactive Investor Unit Economics & 36-Month ARR Simulator"));
    var box = el("div", "panel ecard"), grid = el("div", "roi-grid"), left = el("div", "mvp-controls-col"), right = el("div", "mvp-canvas-col");
    var addRange = function (lbl, min, max, step, val, fmt, onChg) {
      var row = el("div", "ctrl-row"), lab = el("label"); lab.appendChild(el("span", "", lbl)); var vSp = el("span", "", fmt(val)); lab.appendChild(vSp);
      var inp = document.createElement("input"); inp.type = "range"; inp.min = min; inp.max = max; inp.step = step; inp.value = val; paintSlider(inp);
      inp.oninput = function () { var nv = Number(this.value); vSp.textContent = fmt(nv); paintSlider(this); onChg(nv); updateRoiOutputs(); };
      row.appendChild(lab); row.appendChild(inp); left.appendChild(row);
    };
    addRange(isGe ? "აქტიური კლიენტები / ობიექტები" : "Active Clients / Deployments", 1, 200, 1, roiState.clients, function (v) { return v; }, function (v) { roiState.clients = v; });
    addRange(isGe ? "თვიური SaaS / მომსახურება ($)" : "Monthly Recurring ($)", 50, 25000, 50, roiState.mo, function (v) { return "$" + v.toLocaleString(); }, function (v) { roiState.mo = v; });
    addRange(isGe ? "საწყისი Setup / Hardware ($)" : "Upfront Setup / HW ($)", 0, 100000, 500, roiState.setup, function (v) { return "$" + v.toLocaleString(); }, function (v) { roiState.setup = v; });
    var kpiWrap = el("div", "roi-kpis");
    kpiWrap.innerHTML = "<div class='roi-kpi'><small>Year-1 ARR</small><strong id='roi-arr1'>—</strong></div><div class='roi-kpi'><small>Year-3 ARR (2.8×)</small><strong id='roi-arr3'>—</strong></div><div class='roi-kpi'><small>Upfront Setup/HW</small><strong id='roi-upfront'>—</strong></div><div class='roi-kpi'><small>Gross Margin</small><strong id='roi-margin'>—</strong></div>";
    right.appendChild(kpiWrap);
    var svgWrap = el("div", "roi-svg-wrap");
    svgWrap.innerHTML = "<svg id='roi-svg' viewBox='0 0 360 110' preserveAspectRatio='none'><path id='roi-area' fill='rgba(52,211,153,0.16)'></path><path id='roi-line' fill='none' stroke='#ebd07e' stroke-width='2.5' stroke-linecap='round'></path></svg>";
    right.appendChild(svgWrap);
    function updateRoiOutputs() {
      var arr1 = roiState.clients * roiState.mo * 12, arr3 = Math.round(roiState.clients * 2.8) * roiState.mo * 12, upfront = roiState.clients * roiState.setup;
      if ($("roi-arr1")) $("roi-arr1").textContent = "$" + arr1.toLocaleString();
      if ($("roi-arr3")) $("roi-arr3").textContent = "$" + arr3.toLocaleString();
      if ($("roi-upfront")) $("roi-upfront").textContent = "$" + upfront.toLocaleString();
      if ($("roi-margin")) $("roi-margin").textContent = roiState.setup > roiState.mo * 12 ? "68% (HW+SaaS)" : "84% (SaaS-Led)";
      var pts = []; for (var m = 0; m <= 36; m += 3) pts.push(roiState.clients * (0.25 + (m / 36) * 2.55) * roiState.mo * 12);
      var maxV = Math.max.apply(null, pts) || 1;
      var lineD = pts.map(function (v, idx) { return (idx === 0 ? "M" : "L") + ((idx / (pts.length - 1)) * 360).toFixed(1) + " " + (100 - (v / maxV) * 86).toFixed(1); }).join(" ");
      if ($("roi-line")) $("roi-line").setAttribute("d", lineD); if ($("roi-area")) $("roi-area").setAttribute("d", lineD + " L360 110 L0 110 Z");
    }
    grid.appendChild(left); grid.appendChild(right); box.appendChild(grid); wrap.appendChild(box); sec.appendChild(wrap); root.appendChild(sec); updateRoiOutputs();
  }

  var UI_TXT = {
    ge: { back: "← პორტფოლიო", mvp: "Live MVP", hiw: "მუშაობა", roi: "ეკონომიკა", vision: "ხედვა", arch: "არქიტექტურა", defInsT: "დააკლიკეთ 3D კომპონენტებს" },
    en: { back: "← Portfolio", mvp: "Live MVP", hiw: "How It Works", roi: "Investor ROI", vision: "Vision", arch: "Architecture", defInsT: "Click Any 3D Component" }
  };

  function renderEditorialWebsite() {
    var root = $("editorial-root"); root.innerHTML = "";
    var ct = catProf[lang] || catProf.en, W = (PAYLOAD.website && (PAYLOAD.website[lang] || PAYLOAD.website.en || PAYLOAD.website.ge)) || null, dos = PAYLOAD.dossier || {};
    var hm = $("hero-metrics"); hm.innerHTML = "";
    var heroStats = (W && Array.isArray(W.heroMetrics) && W.heroMetrics.length) ? W.heroMetrics : [{ label: lang === "ge" ? "დომენი" : "Domain", value: cat.toUpperCase() }, { label: lang === "ge" ? "ფასი" : "Ticket", value: (dos.ticket && (dos.ticket[lang] || dos.ticket.en)) || "Active" }];
    heroStats.slice(0, 4).forEach(function (m) { var box = el("div", "hmetric"); box.appendChild(el("small", "", m.label || "")); box.appendChild(el("strong", "", m.value || "—")); hm.appendChild(box); });

    renderMvpWorkbench(root); renderHowItWorks(root); renderInvestorEconomics(root);

    if (W) {
      var builders = {
        vision: function () {
          if (!((W.pillars && W.pillars.length) || W.vision || W.positioning)) return;
          var s1 = el("section", "sec"); s1.id = "vision"; var w1 = el("div", "wrap");
          w1.appendChild(el("span", "kicker", ct.kVis)); w1.appendChild(el("h2", "sec-title", W.visionTitle || ""));
          if (W.executiveSummary) w1.appendChild(el("p", "sec-desc", W.executiveSummary));
          if (W.pillars && W.pillars.length) {
            var g3 = el("div", "grid-3"); g3.style.marginBottom = "18px";
            W.pillars.forEach(function (p) { var c = el("article", "panel spotlight-card ecard"); if (p.metric) c.appendChild(el("div", "ecard-num", p.metric)); c.appendChild(el("h3", "ecard-title", p.title || "")); c.appendChild(el("p", "ecard-desc", p.desc || "")); g3.appendChild(c); });
            w1.appendChild(g3);
          }
          if (W.vision || W.positioning) {
            var g2 = el("div", "grid-asym");
            if (W.vision) { var cv = el("div", "panel spotlight-card ecard"); cv.appendChild(el("span", "ecard-code", "PROJECT VISION")); cv.appendChild(el("h3", "ecard-title", W.vision.title || "")); cv.appendChild(el("p", "ecard-desc", W.vision.desc || "")); g2.appendChild(cv); }
            if (W.positioning) { var cp = el("div", "panel spotlight-card ecard"); cp.appendChild(el("span", "ecard-code", "STRATEGIC MOAT")); cp.appendChild(el("h3", "ecard-title", W.positioning.title || "")); cp.appendChild(el("p", "ecard-desc", W.positioning.desc || "")); g2.appendChild(cp); }
            w1.appendChild(g2);
          }
          s1.appendChild(w1); root.appendChild(s1);
        },
        challenges: function () {
          if (!((W.challenges && W.challenges.length) || W.guardrail)) return;
          var s2 = el("section", "sec"); s2.id = "challenges"; var w2 = el("div", "wrap");
          w2.appendChild(el("span", "kicker", ct.kChal)); w2.appendChild(el("h2", "sec-title", W.challengesTitle || ""));
          if (W.challenges && W.challenges.length) {
            var gc = el("div", "grid-3");
            W.challenges.forEach(function (ch, idx) { var cc = el("article", "panel spotlight-card ecard"); cc.appendChild(el("span", "ecard-code", ch.code || ("TARGET 0" + (idx + 1)))); cc.appendChild(el("h3", "ecard-title", ch.title || "")); cc.appendChild(el("p", "ecard-desc", ch.desc || "")); gc.appendChild(cc); });
            w2.appendChild(gc);
          }
          if (W.guardrail) w2.appendChild(el("div", "guardrail", W.guardrail));
          s2.appendChild(w2); root.appendChild(s2);
        },
        architecture: function () {
          if (!(W.architecture && W.architecture.length)) return;
          var s3 = el("section", "sec"); s3.id = "architecture"; var w3 = el("div", "wrap");
          w3.appendChild(el("span", "kicker", ct.kArch)); w3.appendChild(el("h2", "sec-title", W.architectureTitle || ""));
          var ga = el("div", "grid-3");
          W.architecture.forEach(function (ly, idx) {
            var ca = el("article", "panel spotlight-card ecard"); ca.appendChild(el("span", "ecard-code", ly.code || ("LAYER 0" + (idx + 1)))); ca.appendChild(el("h3", "ecard-title", ly.title || "")); ca.appendChild(el("p", "ecard-desc", ly.desc || ""));
            if (Array.isArray(ly.tags)) { var chp = el("div", "chips"); ly.tags.forEach(function (tg) { chp.appendChild(el("span", "chip", tg)); }); ca.appendChild(chp); }
            ga.appendChild(ca);
          });
          w3.appendChild(ga); s3.appendChild(w3); root.appendChild(s3);
        },
        tabs: function () {
          if (!(W.tabs && W.tabs.length)) return;
          var s4 = el("section", "sec"); s4.id = "modules"; var w4 = el("div", "wrap");
          w4.appendChild(el("span", "kicker", ct.kMod)); w4.appendChild(el("h2", "sec-title", W.tabsTitle || ""));
          var card4 = el("div", "panel ecard"), bar = el("div", "tab-bar"), ul = el("ul", "tab-list");
          function selectTab(idx) { bar.querySelectorAll(".tab-btn").forEach(function (b, j) { b.classList.toggle("active", j === idx); }); ul.innerHTML = ""; (W.tabs[idx].items || []).forEach(function (item) { ul.appendChild(el("li", "", item)); }); }
          W.tabs.forEach(function (tb, idx) { var b = el("button", "tab-btn" + (idx === 0 ? " active" : ""), tb.label || ("Tab " + (idx + 1))); b.type = "button"; b.onclick = function () { selectTab(idx); }; bar.appendChild(b); });
          card4.appendChild(bar); card4.appendChild(ul); selectTab(0); w4.appendChild(card4); s4.appendChild(w4); root.appendChild(s4);
        },
        roadmap: function () {
          if (!((W.roadmap && W.roadmap.length) || (W.principles && W.principles.length))) return;
          var s5 = el("section", "sec"); s5.id = "roadmap"; var w5 = el("div", "wrap");
          w5.appendChild(el("span", "kicker", ct.kRoad)); w5.appendChild(el("h2", "sec-title", W.roadmapTitle || ""));
          if (W.roadmap && W.roadmap.length) {
            var gr = el("div", "grid-3"); gr.style.marginBottom = "20px";
            W.roadmap.forEach(function (ph, idx) { var cr = el("article", "panel spotlight-card ecard"); cr.appendChild(el("span", "ecard-code", ph.phase || ("PHASE 0" + (idx + 1)))); cr.appendChild(el("h3", "ecard-title", ph.title || "")); cr.appendChild(el("p", "ecard-desc", ph.desc || "")); gr.appendChild(cr); });
            w5.appendChild(gr);
          }
          if (W.principles && W.principles.length) { var gp = el("div", "grid-3"); W.principles.forEach(function (pr) { gp.appendChild(el("div", "principle-pill", pr)); }); w5.appendChild(gp); }
          s5.appendChild(w5); root.appendChild(s5);
        }
      };
      (catProf.order || ["vision", "challenges", "architecture", "tabs", "roadmap"]).forEach(function (k) { if (builders[k]) builders[k](); });
    } else if (dos && (dos.hook || dos.mech)) {
      var sf = el("section", "sec"); sf.id = "vision"; var wf = el("div", "wrap");
      wf.appendChild(el("span", "kicker", ct.kVis)); wf.appendChild(el("h2", "sec-title", (dos.title && (dos.title[lang] || dos.title.en)) || ""));
      var cf = el("div", "panel ecard"), gFallback = el("div", "grid-2");
      [{ c: "01 // HOOK", t: dos.hook && dos.hook[lang] }, { c: "02 // MECHANISM", t: dos.mech && dos.mech[lang] }, { c: "03 // UNFAIR EDGE", t: dos.edge && dos.edge[lang] }, { c: "04 // GUARDRAIL", t: dos.guard && dos.guard[lang] }].forEach(function (blk) {
        if (!blk.t) return; var bc = el("div", "panel spotlight-card ecard"); bc.appendChild(el("span", "ecard-code", blk.c)); bc.appendChild(el("p", "ecard-desc", blk.t)); gFallback.appendChild(bc);
      });
      cf.appendChild(gFallback); wf.appendChild(cf); sf.appendChild(wf); root.appendChild(sf);
    }

    root.onpointermove = function (e) {
      if (e.pointerType !== "mouse") return;
      var card = e.target.closest(".spotlight-card"); if (!card) return;
      var r = card.getBoundingClientRect(); card.style.setProperty("--mx", (e.clientX - r.left) + "px"); card.style.setProperty("--my", (e.clientY - r.top) + "px");
    };
  }

  function paintSlider(inp) { var span = (Number(inp.max) - Number(inp.min)) || 1; inp.style.setProperty("--p", ((Number(inp.value) - Number(inp.min)) / span) * 100 + "%"); }
  function initTelemetryWidget() {
    var lines = Array.isArray(PAYLOAD.tickerLines) ? PAYLOAD.tickerLines : [], card = $("telemetry-card");
    if (!hasOverlayFn && !lines.length) { card.classList.remove("show"); return; }
    card.classList.add("show"); if (hasOverlayFn) $("tele-canvas").style.display = "block";
    if (lines.length) { var tk = $("tele-ticker"); tk.style.display = "flex"; tk.innerHTML = ""; lines.slice(0, 4).forEach(function (l) { tk.appendChild(el("div", "tele-line", l)); }); }
  }
  initTelemetryWidget();

  function buildUI() {
    var L = (PAYLOAD.i18n && PAYLOAD.i18n[lang]) || {}, t = UI_TXT[lang] || UI_TXT.en, ct = catProf[lang] || catProf.en;
    document.documentElement.lang = lang === "ge" ? "ka" : "en";
    $("nav-brand-sub").textContent = ct.sub;
    $("cat-ribbon").innerHTML = "<strong>" + cat.toUpperCase() + "</strong><span>//</span><span>" + ct.ribbon + "</span>";
    $("btn-back-link").textContent = t.back; $("foot-back").textContent = t.back;
    $("nav-twin").textContent = ct.twinNav; $("nav-mvp").textContent = t.mvp; $("nav-hiw").textContent = t.hiw;
    $("nav-roi").textContent = t.roi; $("nav-vision").textContent = t.vision; $("nav-arch").textContent = t.arch;
    $("sb-ctrl-lbl").textContent = ct.ctrl; $("sb-kpi-lbl").textContent = ct.kpi; $("tele-title").textContent = ct.sig;
    $("btn-lang").textContent = lang === "ge" ? "EN" : "KA";
    $("title").textContent = L.title || ""; $("subtitle").textContent = L.subtitle || ""; $("status").textContent = L.status || "ACTIVE";
    if (!selectedObj) { $("ins-kicker").textContent = ct.ins; $("ins-title").textContent = t.defInsT; $("ins-desc").textContent = L.inspectHint || ""; }
    var tg = $("tags"); tg.innerHTML = ""; (PAYLOAD.tags || []).forEach(function (tag) { tg.appendChild(el("span", "", tag)); });
    var kp = $("kpis"); kp.innerHTML = ""; kpiEls.length = 0; kpiLast.length = 0; kpiPaths.length = 0;
    (L.kpis || []).forEach(function (name, idx) {
      var box = el("div", "kpi"); box.appendChild(el("small", "", name)); var b = el("b", "", "—"); box.appendChild(b);
      var svg = document.createElementNS("http://www.w3.org/2000/svg", "svg"); svg.setAttribute("class", "kpi-spark"); svg.setAttribute("viewBox", "0 0 100 16"); svg.setAttribute("preserveAspectRatio", "none");
      var path = document.createElementNS("http://www.w3.org/2000/svg", "path"); svg.appendChild(path); box.appendChild(svg); kp.appendChild(box);
      kpiEls.push(b); kpiLast.push(""); kpiPaths.push(path); if (!kpiHistory[idx]) kpiHistory[idx] = [];
    });
    var ctrl = $("controls"); ctrl.innerHTML = ""; var ctrlLabels = L.controls || L.sliders || [];
    rawControls.forEach(function (c, idx) {
      var pKey = "param" + (idx + 1), row = el("div", "ctrl-row"), lab = el("label"), n = el("span", "", ctrlLabels[idx] || c.label || pKey), v = el("span");
      lab.appendChild(n); lab.appendChild(v); row.appendChild(lab);
      var setVal = function (val) { state[pKey] = val; if (c.key) state[c.key] = val; };
      if (c.type === "segmented" && Array.isArray(c.options)) {
        v.textContent = c.options[state[pKey]] || ""; var seg = el("div", "ctrl-seg");
        c.options.forEach(function (optText, oi) { var b = el("button", oi === Number(state[pKey]) ? "on" : "", optText); b.type = "button"; b.onclick = function () { setVal(oi); v.textContent = optText; playTick(); seg.querySelectorAll("button").forEach(function (b2, j) { b2.classList.toggle("on", j === oi); }); }; seg.appendChild(b); });
        row.appendChild(seg);
      } else {
        v.textContent = state[pKey] + (c.unit || "");
        var inp = document.createElement("input"); inp.type = "range"; inp.min = c.min !== undefined ? c.min : 0; inp.max = c.max !== undefined ? c.max : 100; inp.step = c.step || 1; inp.value = state[pKey]; paintSlider(inp);
        inp.oninput = function () { setVal(Number(inp.value)); v.textContent = inp.value + (c.unit || ""); paintSlider(inp); playTick(); };
        row.appendChild(inp);
      }
      ctrl.appendChild(row);
    });
    var camRow = $("cam-pills"); camRow.innerHTML = "";
    (L.cameras || []).forEach(function (name, idx) { var btn = el("button", "cam-btn" + (idx === activePresetIdx ? " on" : ""), name); btn.type = "button"; btn.onclick = function () { goPreset(idx); }; camRow.appendChild(btn); });
    renderEditorialWebsite();
  }

  applySceneTheme(currentPreset);
  buildUI();

  function showInspectCard(obj) {
    var info = (obj && obj.userData && obj.userData.inspect) || {}, ct = catProf[lang] || catProf.en;
    $("ins-kicker").textContent = ct.ins;
    $("ins-title").textContent = (lang === "ge" ? info.geTitle : info.enTitle) || info.enTitle || info.geTitle || "";
    $("ins-desc").textContent = (lang === "ge" ? info.geDesc : info.enDesc) || info.enDesc || info.geDesc || "";
    $("inspect").classList.add("selected"); selectedObj = obj;
    var box3 = new THREE.Box3().setFromObject(obj), ctr = box3.getCenter(new THREE.Vector3()), sz = box3.getSize(new THREE.Vector3());
    reticle.position.set(ctr.x, Math.max(0.04, box3.min.y + 0.03), ctr.z);
    reticle.scale.setScalar(Math.max(0.55, Math.max(sz.x, sz.z) * 0.72)); reticle.visible = true;
    playInspectChime();
  }
  $("ins-close").onclick = function () { selectedObj = null; reticle.visible = false; $("inspect").classList.remove("selected"); buildUI(); };
  $("btn-explode").onclick = toggleExplode;
  $("btn-tour").onclick = toggleTour;
  $("btn-pitch").onclick = togglePitchMode;
  $("btn-mode").onclick = cycleRenderMode;
  $("btn-audio").onclick = function () { audioOn = !audioOn; this.classList.toggle("on", audioOn); if (audioOn) playInspectChime(); };
  $("btn-pause").onclick = function () { state.paused = !state.paused; this.classList.toggle("on", state.paused); this.textContent = state.paused ? "▶" : "❚❚"; };
  $("btn-reset").onclick = function () { stopTour(); if (explodeActive) toggleExplode(); if (pitchMode) togglePitchMode(); controls.autoRotate = true; goPreset(0); };

  var themeDd = $("theme-dd");
  $("btn-theme").onclick = function (e) { e.stopPropagation(); var isOpen = themeDd.classList.toggle("open"); this.setAttribute("aria-expanded", String(isOpen)); };
  document.querySelectorAll("#theme-menu .tm-item").forEach(function (item) {
    item.onclick = function (e) { e.stopPropagation(); applySceneTheme(item.getAttribute("data-preset")); themeDd.classList.remove("open"); $("btn-theme").setAttribute("aria-expanded", "false"); };
  });
  document.addEventListener("click", function (e) { if (themeDd && !themeDd.contains(e.target)) { themeDd.classList.remove("open"); $("btn-theme").setAttribute("aria-expanded", "false"); } });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") { if (pitchMode) togglePitchMode(); if (themeDd && themeDd.classList.contains("open")) themeDd.classList.remove("open"); } });
  window.addEventListener("storage", function (e) { if (e.key === "pi_theme_preset" && e.newValue && SCENE_THEMES[e.newValue]) applySceneTheme(e.newValue); });

  $("btn-lang").onclick = function () {
    lang = lang === "ge" ? "en" : "ge";
    try { localStorage.setItem("pi_lang", lang); localStorage.setItem("architect_lang", lang); } catch (_) {}
    buildUI(); if (selectedObj) showInspectCard(selectedObj);
  };
  $("btn-shot").onclick = function () {
    if (composer && bloomEnabled) composer.render(); else renderer.render(scene, camera);
    var a = document.createElement("a"); a.download = "architect-3d-" + Date.now() + ".png"; a.href = renderer.domElement.toDataURL("image/png"); a.click();
  };

  var ray = new THREE.Raycaster(), mouse = new THREE.Vector2(), downAt = null;
  renderer.domElement.addEventListener("pointerdown", function (e) { downAt = [e.clientX, e.clientY]; });
  renderer.domElement.addEventListener("pointerup", function (e) {
    if (!inspectables.length || !downAt || Math.hypot(e.clientX - downAt[0], e.clientY - downAt[1]) > 6) { downAt = null; return; }
    downAt = null; var rect = renderer.domElement.getBoundingClientRect();
    mouse.set(((e.clientX - rect.left) / rect.width) * 2 - 1, -((e.clientY - rect.top) / rect.height) * 2 + 1);
    ray.setFromCamera(mouse, camera); var hit = ray.intersectObjects(inspectables, true)[0];
    if (!hit) { $("ins-close").click(); return; }
    var cur = hit.object; while (cur && !cur.userData.inspect) cur = cur.parent;
    if (cur) showInspectCard(cur);
  });

  var clock = new THREE.Clock(), failed = false, frames = 0;
  var compassEl = $("compass-pill"), teleCanvas = $("tele-canvas"), teleCtx = teleCanvas ? teleCanvas.getContext("2d") : null;
  var isStageVisible = true, stageRafId = null;

  function loop() {
    if (document.hidden || !isStageVisible) { stageRafId = null; return; }
    stageRafId = requestAnimationFrame(loop);
    var dt = Math.min(clock.getDelta(), 0.05);
    if (tourActive && inspectables.length) {
      tourTimer += dt;
      if (tourTimer > 4.8) { tourTimer = 0; tourIdx = (tourIdx + 1) % inspectables.length; focusInspectable(inspectables[tourIdx], tourIdx); if (pitchMode) updatePitchCaption(tourIdx); }
    }
    if (camAnim) {
      camAnim.t = Math.min(1, camAnim.t + dt / 1.0);
      var k = camAnim.t < 0.5 ? 4 * Math.pow(camAnim.t, 3) : 1 - Math.pow(-2 * camAnim.t + 2, 3) / 2;
      camera.position.lerpVectors(camAnim.fromP, camAnim.toP, k); controls.target.lerpVectors(camAnim.fromT, camAnim.toT, k);
      if (camAnim.t >= 1) camAnim = null;
    }
    var targetExpl = explodeActive ? 1.0 : 0.0;
    if (Math.abs(explodeVal - targetExpl) > 0.002) {
      explodeVal += (targetExpl - explodeVal) * Math.min(1, dt * 6.5);
      ctx.kit.setExplode(explodeVal);
    }
    if (!state.paused) state.elapsed += dt;
    var sdt = state.paused ? 0 : dt;
    if (floorMode === "radar") sweep.rotation.z += sdt * 0.6;
    if (floorMode === "orbital") spaceStars.rotation.y += sdt * 0.012;
    if (dust.visible && !state.paused) {
      var pos = dustG.attributes.position;
      for (var i = 0; i < dustN; i++) { var y = pos.getY(i) + dsp[i] * sdt; if (y > 7.7) y = 0.2; pos.setY(i, y); }
      pos.needsUpdate = true;
    }
    if (reticle.visible) reticleMat.opacity = 0.55 + 0.35 * Math.sin(state.elapsed * 4.5);
    if (hasInjected && !failed) { try { updateWorld(ctx, sdt); } catch (e) { failed = true; showError("updateWorld error: " + e.message); } }
    else if (!hasInjected) updateFallbackWorld(sdt);
    if (hasOverlayFn && teleCtx && !failed && frames % 2 === 0) { try { drawOverlay(ctx, teleCtx, teleCanvas.width, teleCanvas.height); } catch (_) {} }
    if (performance.now() - lastSparkSample > 240) lastSparkSample = performance.now();
    if (frames % 6 === 0 && compassEl) {
      var azm = Math.round(((Math.atan2(camera.position.x - controls.target.x, camera.position.z - controls.target.z) * 180 / Math.PI) + 360) % 360);
      var ct = catProf[lang] || catProf.en;
      compassEl.textContent = (ct.coord || "AZM") + " " + String(azm).padStart(3, "0") + "° // " + camera.position.distanceTo(controls.target).toFixed(1) + "m";
    }
    controls.update();
    if (composer && bloomEnabled) { try { composer.render(); } catch (_) { bloomEnabled = false; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.render(scene, camera); } }
    else renderer.render(scene, camera);
    frames++;
  }
  function startStageLoop() { if (stageRafId === null && !document.hidden && isStageVisible) { clock.getDelta(); stageRafId = requestAnimationFrame(loop); } }
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) { isStageVisible = entries[0] ? entries[0].isIntersecting : true; if (isStageVisible) startStageLoop(); }, { rootMargin: "80px 0px" }).observe($("stage-wrap"));
  }
  document.addEventListener("visibilitychange", function () { if (!document.hidden) startStageLoop(); });
  startStageLoop();
})();
</script>
</body>
</html>"""

# ==============================================================================
# 2. FLAGSHIP #83 KINETIC SILENCE PAYLOAD + CUSTOM THREE.JS 3D SCENE
# ==============================================================================
KINETIC_83_PAYLOAD: Dict[str, Any] = {
    "archetype": "orbital-terminal",
    "stageFloor": "radar",
    "mvp": {"type": "kinetic-silence"},
    "tags": ["Active ANC -24 dB", "Ferrofluid Wall", "64 Kinetic Pins", "DSP 0.42ms", "Luxury ArchTech"],
    "tickerLines": [
        "DSP-LOCK: 180° Phase-Inverted Wave Active (-24.0 dB)",
        "MEMS-24: Directional Beamforming SNR 31.4 dB",
        "FERROFLUID: Coils Stabilized @ 92 Hz Harmonic",
        "SPEC: Titanium & Obsidian Acoustic Wall (5–40 m²)"
    ],
    "controls": [
        {"type": "slider", "key": "param1", "min": 40, "max": 95, "step": 1, "val": 78, "unit": " dB"},
        {"type": "slider", "key": "param2", "min": 40, "max": 220, "step": 5, "val": 92, "unit": " Hz"},
        {"type": "slider", "key": "param3", "min": 0, "max": 100, "step": 5, "val": 100, "unit": " %"}
    ],
    "cameraPresets": [
        {"pos": [6.8, 3.6, 7.2], "target": [0, 1.8, 0]},
        {"pos": [2.4, 2.2, 3.8], "target": [0, 1.9, 0.2]},
        {"pos": [-5.2, 2.4, 4.2], "target": [0, 1.8, -0.3]},
        {"pos": [0.2, 8.8, 0.4], "target": [0, 1.5, 0]}
    ],
    "dossier": {
        "id": "83",
        "cat": "2027",
        "title": {"ge": "KINETIC SILENCE // ხმაურის ჩამხშობი კინეტიკური კედლები", "en": "KINETIC SILENCE // Active Noise-Cancelling Kinetic Walls"},
        "buyer": {"ge": "არქიტექტურული ბიუროები / 5★ სასტუმროები / Tech HQ", "en": "Architectural Studios / 5★ Hotels / Executive HQs"},
        "ticket": {"ge": "$15k–$80k კედლის პანელი + $490/თვე", "en": "$15k–$80k Architectural Wall + $490/mo"},
        "moat": {"ge": "ToyStore კინეტიკა × ANC მეტამატერიალი", "en": "Proprietary Kinetic Hardware × ANC DSP"},
        "hook": {"ge": "დააჭირე ღილაკს ხმაურიან ლობიში — ქუჩის ხმა წამში ქრება და კედელზე ფეროფლუიდი სარკისებურ სიმშვიდეში ლაგდება.", "en": "Flip one switch in a loud city lobby—street roar drops 24 dB via phase cancellation while wall ferrofluid settles into tranquil geometry."},
        "mech": {"ge": "24-მიკროფონიანი MEMS ბადე იჭერს ხმაურს, 0.42ms DSP ქმნის უკუფაზურ ტალღას, ხოლო მაგნიტური კოილები აცოცხლებენ ფეროფლუიდს.", "en": "24-mic MEMS beamforming array captures ambient roar; 0.42ms DSP drives phase-inverted cancellation waves and ferrofluid magnetic coils."},
        "edge": {"ge": "ToyStore-ის ფიზიკური კინეტიკის მასშტაბირება $189 დესკტოპიდან $50,000 არქიტექტურულ ინსტალაციაზე.", "en": "Scales battle-tested Kinetic Art & Pin-Mesh mechanics directly into $15k–$80k luxury architectural walls."},
        "guard": {"ge": "თითოეული კედელი კალიბრირდება ოთახის რეზონანსულ სიხშირეებზე უსაფრთხო SPL ზღვრებში.", "en": "Calibrated per room geometry within safe architectural SPL tolerances."}
    },
    "howItWorks": {
        "ge": [
            {"k": "01 // MEMS SENSE", "t": "24-მიკროფონიანი აკუსტიკური ბადე", "d": "ფარული MEMS სენსორები 0.42 ms-ში კითხულობენ შემომავალი ხმაურის სიხშირეს და ფაზას.", "payload": '{\n  "mems_array": 24,\n  "ambient_spl_db": 78.2,\n  "dominant_hz": 92\n}'},
            {"k": "02 // PHASE DSP", "t": "უკუფაზური ტალღის სინთეზი", "d": "FPGA/DSP ბირთვი წამებში აგენერირებს 180°-ით შებრუნებულ აკუსტიკურ ტალღას.", "payload": '{\n  "phase_shift_deg": 180.0,\n  "cancel_gain_db": -24.1,\n  "latency_ms": 0.42\n}'},
            {"k": "03 // FERRO & PINS", "t": "ფეროფლუიდის & პინების ქორეოგრაფია", "d": "მაგნიტური კოილები გარდაქმნიან ოთახის აკუსტიკას ცოცხალ კინეტიკურ არქიტექტურად.", "payload": '{\n  "kinetic_pins": 64,\n  "ferrofluid_peaks": 9,\n  "mode": "TRANQUIL_HARMONIC"\n}'},
            {"k": "04 // SANCTUARY", "t": "აკუსტიკური სიჩუმე + $50k ლუქს არტი", "d": "ქუჩის ხმაური ეცემა ჩურჩულამდე, კედელი კი იქცევა სასტუმროს/ოფისის სავიზიტო ბარათად.", "payload": '{\n  "residual_room_db": 54.0,\n  "wall_quote_usd": 25900,\n  "roi_tier": "B2B_LUXURY"\n}'}
        ],
        "en": [
            {"k": "01 // MEMS SENSE", "t": "24-Mic Beamforming Array", "d": "Flush perimeter MEMS transducers sample incoming room acoustic pressure in 0.42 ms.", "payload": '{\n  "mems_array": 24,\n  "ambient_spl_db": 78.2,\n  "dominant_hz": 92\n}'},
            {"k": "02 // PHASE DSP", "t": "180° Phase-Inverted Synthesis", "d": "Real-time DSP engine fires an inverted acoustic cancellation wave matching incoming frequency.", "payload": '{\n  "phase_shift_deg": 180.0,\n  "cancel_gain_db": -24.1,\n  "latency_ms": 0.42\n}'},
            {"k": "03 // FERRO & PINS", "t": "Ferrofluid & Pin Choreography", "d": "Electromagnetic coils translate residual acoustic vectors into living obsidian & brass geometry.", "payload": '{\n  "kinetic_pins": 64,\n  "ferrofluid_peaks": 9,\n  "mode": "TRANQUIL_HARMONIC"\n}'},
            {"k": "04 // SANCTUARY", "t": "Quiet Luxury + $50k ArchTech", "d": "Street roar collapses -24 dB while the wall anchors the visual identity of 5★ venues.", "payload": '{\n  "residual_room_db": 54.0,\n  "wall_quote_usd": 25900,\n  "roi_tier": "B2B_LUXURY"\n}'}
        ]
    },
    "i18n": {
        "ge": {
            "title": "KINETIC SILENCE — ხმაურის ჩამხშობი კინეტიკური კედლები",
            "subtitle": "აქტიური აკუსტიკური მეტამატერიალი: ფაზური ინვერსიით აქრობს ქალაქის ხმაურს (-24 dB) და კედელზე ფეროფლუიდისა და თითბერის ცოცხალ სკულპტურას აცოცხლებს.",
            "status": "2027 PROTOTYPE",
            "inspectHint": "დააკლიკეთ 3D კედლის პინებს, ფეროფლუიდის ბირთვს ან DSP კონტროლერს; დააჭირეთ Explode-ს ფენების გასაშლელად.",
            "kpis": ["შემომავალი SPL", "ნარჩენი ოთახში", "ANC ჩახშობა", "DSP ლატენტობა"],
            "controls": ["ოთახის ხმაური (dB)", "რეზონანსის სიხშირე", "ANC ფაზური ჩახშობა (%)"],
            "cameras": ["გალერეის ხედი", "პინ-მეში ახლოდან", "DSP ბირთვი", "ზედა ხედი"]
        },
        "en": {
            "title": "KINETIC SILENCE — Active Noise-Cancelling Kinetic Walls",
            "subtitle": "Active acoustic metamaterial wall panels cancelling urban noise (-24 dB) via phase inversion while sculpting live ferrofluid & brass kinetic art.",
            "status": "2027 PROTOTYPE",
            "inspectHint": "Click the kinetic pin array, ferrofluid magnetic core, or DSP rack; hit Explode to inspect internal layers.",
            "kpis": ["Ambient SPL", "Residual Room", "ANC Attenuation", "DSP Latency"],
            "controls": ["Ambient Noise (dB)", "Coil Frequency", "ANC Phase Lock (%)"],
            "cameras": ["Gallery View", "Pin Matrix", "DSP Core", "Top Acoustic"]
        }
    },
    "website": {
        "ge": {
            "heroMetrics": [
                {"label": "ხმაურის ჩახშობა", "value": "-24 dB"},
                {"label": "DSP რეაგირება", "value": "0.42 ms"},
                {"label": "კინეტიკური პინები", "value": "64–1,024"},
                {"label": "B2B ჩეკი", "value": "$15k–$80k"}
            ],
            "visionTitle": "სიჩუმე, რომელიც მოძრაობს: ფიზიკა როგორც ლუქს-არქიტექტურა",
            "executiveSummary": "თანამედროვე ლუქს-სასტუმროებსა და მინის ოფისებში ხმაური მთავარი პრობლემაა, პენოპლასტის კედლები კი სივრცეს აუშნოებს. KINETIC SILENCE აქცევს ხმაურის დამხშობ მეტამატერიალს ოთახის მთავარ ხელოვნების ნიმუშად.",
            "pillars": [
                {"metric": "-24 dB", "title": "ფაზური ინვერსიის ძრავა", "desc": "24-არხიანი მიკროფონული მასივი და უკუფაზური ტრანსდუსერები ანეიტრალებს ქუჩის და HVAC ხმაურს."},
                {"metric": "2-in-1", "title": "ფეროფლუიდი + კინეტიკური პინები", "desc": "კედლის ცენტრში მბზინავი ფეროფლუიდი, გარშემო კი CNC თითბერისა და ტიტანის მოძრავი პინები."},
                {"metric": "$50k", "title": "მაღალმარჟიანი ArchTech ბაზარი", "desc": "ToyStore-ის $189 პროტოტიპებიდან პირდაპირი ნახტომი $15k–$80k კორპორაციულ კონტრაქტებზე."}
            ],
            "architectureTitle": "4-ფენიანი აკუსტიკურ-მაგნიტური არქიტექტურა",
            "architecture": [
                {"code": "LAYER 01", "title": "MEMS სენსორული პერიმეტრი", "desc": "ულტრა-დაბალი ხმაურის ციფრული მიკროფონები კითხულობენ ტალღის მიმართულებასა და ფაზას.", "tags": ["24 MEMS", "I2S Bus"]},
                {"code": "LAYER 02", "title": "FPGA + ESP32-S3 ANC ბირთვი", "desc": "0.42 მილიწამში ითვლის უკუფაზურ სიგნალს და მართავს მაგნიტური კოილების PWM-ს.", "tags": ["0.42ms DSP", "180° Phase"]},
                {"code": "LAYER 03", "title": "ფეროფლუიდის & პინების მატრიცა", "desc": "ჰერმეტული კვარცის კამერა ფეროფლუიდით და უხმაურო ხაზოვანი მაგნიტური პინებით.", "tags": ["Ferrofluid", "64–1,024 Pins"]}
            ],
            "roadmapTitle": "კომერციალიზაციის 3 ეტაპი",
            "roadmap": [
                {"phase": "PHASE 01", "title": "1×1მ საჩვენებელი პროტოტიპი", "desc": "ლაბორატორიული 1 მ² პანელი 64 პინით, ფეროფლუიდის კაფსულით და Live dB ტესტით."},
                {"phase": "PHASE 02", "title": "პირველი 5★ სასტუმროს ლობი", "desc": "საპილოტე ინსტალაცია თბილისში პრემიუმ ბუტიკ-სასტუმროში ან ტექ-ოფისში."},
                {"phase": "PHASE 03", "title": "მოდულური B2B ფრენჩაიზი", "desc": "სტანდარტიზებული 1×1მ აკუსტიკური პანელები გლობალური არქიტექტურული ბიუროებისთვის."}
            ]
        },
        "en": {
            "heroMetrics": [
                {"label": "Noise Attenuation", "value": "-24 dB"},
                {"label": "DSP Latency", "value": "0.42 ms"},
                {"label": "Kinetic Actuators", "value": "64–1,024"},
                {"label": "Architectural Ticket", "value": "$15k–$80k"}
            ],
            "visionTitle": "Silence Made Sculptural: Acoustic Physics as Luxury Architecture",
            "executiveSummary": "Glass towers and 5-star lobbies suffer from relentless urban noise, while acoustic foam looks cheap. KINETIC SILENCE transforms active phase-inverted noise cancellation into an unmissable kinetic centerpiece.",
            "pillars": [
                {"metric": "-24 dB", "title": "Active Phase-Inversion Core", "desc": "24-mic perimeter beamforming array and flat-panel transducers neutralize street & HVAC roar."},
                {"metric": "2-in-1", "title": "Ferrofluid + Brass Pin Matrix", "desc": "Obsidian ferrofluid core surrounded by whisper-quiet linear electromagnetic kinetic pins."},
                {"metric": "$50k", "title": "High-Margin ArchTech Scale", "desc": "Directly scales $189 desktop kinetic art R&D into $15k–$80k corporate & hospitality installations."}
            ],
            "architectureTitle": "Acoustic-Magnetic Hardware Layers",
            "architecture": [
                {"code": "LAYER 01", "title": "MEMS Sensing Perimeter", "desc": "Flush microphone ring capturing directional wavefront amplitude and phase in real time.", "tags": ["24 MEMS", "I2S Audio"]},
                {"code": "LAYER 02", "title": "0.42ms Phase-Lock DSP", "desc": "Synthesizes 180° inverted acoustic wavefronts alongside coil PWM waveforms.", "tags": ["DSP Core", "180° Phase"]},
                {"code": "LAYER 03", "title": "Ferrofluid & Pin Matrix", "desc": "Hermetic optical glass ferrofluid core framed by silent electromagnetic brass pins.", "tags": ["Ferrofluid", "Brass Matrix"]}
            ],
            "roadmapTitle": "2027 Rollout Plan",
            "roadmap": [
                {"phase": "PHASE 01", "title": "1×1m Gallery Prototype", "desc": "Working 1m² demonstration panel with calibrated decibel-drop telemetry."},
                {"phase": "PHASE 02", "title": "Flagship Boutique Hotel Pilot", "desc": "First commercial commission inside a luxury lobby or executive boardroom."},
                {"phase": "PHASE 03", "title": "Modular Architectural Licensing", "desc": "Tileable 1×1m smart acoustic panels supplied to global design studios."}
            ]
        }
    }
}

KINETIC_83_SCENE_JS = r"""
var ksWallGrp, ksFrame, ksBack, ksDsp, ksMicBar, ksFerroGrp;
var ksPins = [], ksFerroCones = [], ksInWaves = [], ksOutWaves = [], ksScreen = null;

function buildWorld(ctx) {
  var T = ctx.THREE, kit = ctx.kit;
  var ped = kit.pedestal(3.1, 0.38);
  ctx.world.add(ped.group);

  ksWallGrp = new T.Group();
  ksWallGrp.position.y = 2.05;
  ctx.world.add(ksWallGrp);

  // 1. Rear Acoustic Enclosure & Backing
  ksBack = new T.Mesh(new T.BoxGeometry(3.8, 2.7, 0.22), kit.mat.obsidian());
  ksBack.position.z = -0.34;
  ctx.makeInspectable(ksBack, {
    geTitle: "აკუსტიკური მეტამატერიალის კორპუსი", enTitle: "Metamaterial Acoustic Backing",
    geDesc: "მრავალფენიანი რეზონანსული კამერა დაბალი სიხშირეების შთანთქმისთვის.", enDesc: "Multi-cavity acoustic metamaterial backing tuned for low-frequency attenuation."
  });
  kit.explodeRegister(ksBack, [0, 0, -1.2]);
  ksWallGrp.add(ksBack);

  // 2. DSP Phase-Inversion Rack + Live Canvas Display
  ksDsp = new T.Group();
  ksDsp.position.set(0, -1.05, 0.25);
  var dspBox = new T.Mesh(new T.BoxGeometry(1.75, 0.42, 0.34), kit.mat.metal(0x131a29, 0.85, 0.22));
  ksScreen = kit.screenCanvas(512, 160, function (c, w, h) {
    c.fillStyle = "#060b14"; c.fillRect(0, 0, w, h);
    c.strokeStyle = "#ebd07e"; c.lineWidth = 3; c.strokeRect(4, 4, w - 8, h - 8);
    c.fillStyle = "#34d399"; c.font = "700 26px monospace"; c.fillText("ANC DSP LOCK // 0.42ms", 24, 58);
    c.fillStyle = "#ebd07e"; c.font = "600 22px monospace"; c.fillText("180° PHASE INVERSION ACTIVE", 24, 112);
  });
  var scrPlane = new T.Mesh(new T.PlaneGeometry(1.45, 0.28), ksScreen.material);
  scrPlane.position.z = 0.175;
  ksDsp.add(dspBox, scrPlane);
  ctx.makeInspectable(ksDsp, {
    geTitle: "DSP ფაზური ინვერსიის ბირთვი", enTitle: "0.42ms Phase-Inversion DSP Core",
    geDesc: "აანალიზებს შემომავალ ხმაურს და აგენერირებს 180° უკუფაზურ ტალღას.", enDesc: "Synthesizes real-time 180° phase-inverted acoustic waves and coil PWM."
  });
  kit.explodeRegister(ksDsp, [0, -0.75, 0.9]);
  ksWallGrp.add(ksDsp);

  // 3. Outer Brushed Brass Frame
  ksFrame = new T.Group();
  var topBar = new T.Mesh(new T.BoxGeometry(4.0, 0.14, 0.38), kit.mat.gold()); topBar.position.y = 1.38;
  var botBar = new T.Mesh(new T.BoxGeometry(4.0, 0.14, 0.38), kit.mat.gold()); botBar.position.y = -1.38;
  var leftBar = new T.Mesh(new T.BoxGeometry(0.14, 2.9, 0.38), kit.mat.gold()); leftBar.position.x = -1.93;
  var rightBar = new T.Mesh(new T.BoxGeometry(0.14, 2.9, 0.38), kit.mat.gold()); rightBar.position.x = 1.93;
  ksFrame.add(topBar, botBar, leftBar, rightBar);
  ctx.makeInspectable(ksFrame, {
    geTitle: "თითბერის არქიტექტურული ჩარჩო", enTitle: "Brushed Brass Architectural Frame",
    geDesc: "პრემიუმ მოდულური 1×1მ პანელის ჩარჩო ფარული ტრანსდუსერებით.", enDesc: "Modular luxury frame housing perimeter acoustic transducers."
  });
  kit.explodeRegister(ksFrame, [0, 0.4, 0.85]);
  ksWallGrp.add(ksFrame);

  // 4. 24-Mic MEMS Beamforming Top Bar
  ksMicBar = new T.Group(); ksMicBar.position.set(0, 1.50, 0.14);
  var micStrip = new T.Mesh(new T.BoxGeometry(3.4, 0.08, 0.10), kit.mat.metal(0x1f2937, 0.85, 0.25));
  ksMicBar.add(micStrip);
  for (var m = -5; m <= 5; m++) {
    var led = new T.Mesh(new T.SphereGeometry(0.028, 12, 12), kit.mat.glow(0x38bdf8, 2.2));
    led.position.set(m * 0.30, 0, 0.06);
    ksMicBar.add(led);
  }
  ctx.makeInspectable(ksMicBar, {
    geTitle: "24-არხიანი MEMS მიკროფონული მასივი", enTitle: "24-Mic MEMS Beamforming Array",
    geDesc: "იჭერს ოთახის შემომავალ ტალღებს მიმართულების ზუსტი განსაზღვრით.", enDesc: "Samples room noise amplitude, phase, and angle of arrival in sub-milliseconds."
  });
  kit.explodeRegister(ksMicBar, [0, 0.95, 0.45]);
  ksWallGrp.add(ksMicBar);

  // 5. 64 Animated Kinetic Brass/Titanium Pins Matrix
  var pinGrp = new T.Group();
  var pinGeo = new T.CylinderGeometry(0.042, 0.042, 0.42, 16);
  pinGeo.rotateX(Math.PI / 2);
  var pinMatA = kit.mat.gold(), pinMatB = kit.mat.metal(0x64748b, 0.88, 0.22);
  for (var row = 0; row < 6; row++) {
    for (var col = 0; col < 10; col++) {
      var x = (col - 4.5) * 0.34, y = (row - 2.5) * 0.34;
      if (Math.abs(x) < 0.72 && Math.abs(y) < 0.72) continue; // reserve center for ferrofluid
      var mesh = new T.Mesh(pinGeo, (row + col) % 2 === 0 ? pinMatA : pinMatB);
      mesh.position.set(x, y, 0.04);
      pinGrp.add(mesh);
      ksPins.push({ mesh: mesh, x: x, y: y, baseZ: 0.04 });
    }
  }
  ctx.makeInspectable(pinGrp, {
    geTitle: "კინეტიკური პინ-მეშის მატრიცა", enTitle: "Kinetic Brass & Titanium Pin Matrix",
    geDesc: "უხმაურო ხაზოვანი ამძრავები ვიზუალურად ასახავენ აკუსტიკურ ველს.", enDesc: "Silent electromagnetic pin actuators visualizing live acoustic standing waves."
  });
  kit.explodeRegister(pinGrp, [0, 0, 0.45]);
  ksWallGrp.add(pinGrp);

  // 6. Central Ferrofluid Chamber & Magnetic Peaks
  ksFerroGrp = new T.Group(); ksFerroGrp.position.z = 0.08;
  var chamberDisc = new T.Mesh(new T.CylinderGeometry(0.68, 0.68, 0.12, 48), kit.mat.metal(0x05070c, 0.95, 0.08));
  chamberDisc.rotation.x = Math.PI / 2;
  var chamberRim = new T.Mesh(new T.TorusGeometry(0.69, 0.025, 16, 64), kit.mat.glow(0xebd07e, 1.8));
  var glassCap = new T.Mesh(new T.CylinderGeometry(0.66, 0.66, 0.16, 48), kit.mat.glass(0x93c5fd, 0.20));
  glassCap.rotation.x = Math.PI / 2; glassCap.position.z = 0.08;
  ksFerroGrp.add(chamberDisc, chamberRim, glassCap);

  var coneGeo = new T.ConeGeometry(0.095, 0.28, 20);
  coneGeo.rotateX(Math.PI / 2);
  var ferroMat = new T.MeshStandardMaterial({ color: 0x0b0f17, metalness: 0.98, roughness: 0.06, envMapIntensity: 2.0 });
  for (var fi = 0; fi < 9; fi++) {
    var angF = (fi / 8) * Math.PI * 2, radF = fi === 0 ? 0 : 0.34;
    var cone = new T.Mesh(coneGeo, ferroMat);
    cone.position.set(Math.cos(angF) * radF, Math.sin(angF) * radF, 0.11);
    ksFerroGrp.add(cone);
    ksFerroCones.push({ mesh: cone, phase: fi * 0.7 });
  }
  ctx.makeInspectable(ksFerroGrp, {
    geTitle: "ფეროფლუიდის მაგნიტური ბირთვი", enTitle: "Ferrofluid Electromagnetic Chamber",
    geDesc: "ხმაურისას ფეროფლუიდი იძენს მახვილ პიკებს, ხოლო ANC ჩახშობისას მშვიდდება.", enDesc: "Spikes under raw ambient noise and settles into calm symmetry when ANC engages."
  });
  kit.explodeRegister(ksFerroGrp, [0, 0, 1.15]);
  ksWallGrp.add(ksFerroGrp);

  // 7. Visible Incoming Noise Waves (Rose) vs Phase-Inverted ANC Waves (Cyan)
  for (var wi = 0; wi < 4; wi++) {
    var inW = new T.Mesh(new T.TorusGeometry(1.0 + wi * 0.22, 0.014, 12, 64), new T.MeshBasicMaterial({ color: 0xfb7185, transparent: true, opacity: 0.55 }));
    inW.position.z = 1.6 + wi * 0.5;
    ksWallGrp.add(inW); ksInWaves.push({ mesh: inW, idx: wi });

    var outW = new T.Mesh(new T.TorusGeometry(0.95 + wi * 0.20, 0.016, 12, 64), new T.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.65 }));
    outW.position.z = 0.35 + wi * 0.45;
    ksWallGrp.add(outW); ksOutWaves.push({ mesh: outW, idx: wi });
  }
}

function updateWorld(ctx, dt) {
  var t = ctx.state.elapsed;
  var noiseDb = ctx.state.param1 || 78;
  var freqHz = ctx.state.param2 || 92;
  var ancPct = (ctx.state.param3 !== undefined ? ctx.state.param3 : 100) / 100;

  var amp = ((noiseDb - 35) / 60) * (1.0 - ancPct * 0.80);
  var freq = freqHz * 0.06;

  for (var i = 0; i < ksPins.length; i++) {
    var p = ksPins[i];
    var wave = Math.sin(p.x * 2.2 + p.y * 1.5 - t * (1.8 + freq * 0.3)) * (0.04 + amp * 0.24);
    p.mesh.position.z = p.baseZ + wave;
  }

  for (var j = 0; j < ksFerroCones.length; j++) {
    var fc = ksFerroCones[j];
    var spikeScale = 0.35 + amp * 1.45 + 0.12 * Math.sin(t * 4.2 + fc.phase);
    fc.mesh.scale.set(1, 1, Math.max(0.25, spikeScale));
  }

  for (var w = 0; w < ksInWaves.length; w++) {
    var iw = ksInWaves[w];
    var zPos = 2.6 - ((t * 1.1 + iw.idx * 0.65) % 2.4);
    iw.mesh.position.z = zPos;
    iw.mesh.scale.setScalar(0.55 + (2.6 - zPos) * 0.28);
    iw.mesh.material.opacity = Math.max(0, (zPos / 2.6) * ((noiseDb - 35) / 60) * 0.65);

    var ow = ksOutWaves[w];
    var oz = 0.22 + ((t * 1.1 + ow.idx * 0.65) % 2.2);
    ow.mesh.position.z = oz;
    ow.mesh.scale.setScalar(0.55 + oz * 0.28);
    ow.mesh.material.opacity = ancPct * Math.max(0, (1 - oz / 2.4) * 0.72);
  }

  var dropDb = Math.round(ancPct * 24 + (1 - ancPct) * 4);
  var resDb = Math.max(28, Math.round(noiseDb - dropDb));
  ctx.setKpi(0, Math.round(noiseDb) + " dB", noiseDb);
  ctx.setKpi(1, resDb + " dB", resDb);
  ctx.setKpi(2, "-" + dropDb + " dB", dropDb);
  ctx.setKpi(3, (0.38 + (freqHz / 1000)).toFixed(2) + " ms");
}

function drawOverlay(ctx, c2, w, h) {
  var t = ctx.state.elapsed;
  var noiseDb = ctx.state.param1 || 78;
  var ancPct = (ctx.state.param3 !== undefined ? ctx.state.param3 : 100) / 100;
  c2.clearRect(0, 0, w, h);
  var bars = 24, bw = (w - 16) / bars;
  for (var i = 0; i < bars; i++) {
    var rawH = (0.25 + 0.65 * Math.abs(Math.sin(i * 0.45 + t * 4.5))) * (noiseDb / 95) * (h - 14);
    var resH = rawH * (1 - ancPct * 0.78);
    c2.fillStyle = "rgba(251,113,133,0.38)";
    c2.fillRect(8 + i * bw, h - rawH - 4, bw - 3, rawH);
    c2.fillStyle = ancPct > 0.5 ? "#34d399" : "#fbbf24";
    c2.fillRect(8 + i * bw, h - resH - 4, bw - 3, resH);
  }
}
"""


# ==============================================================================
# HELPERS
# ==============================================================================
def find_bracket_bounds(text: str, marker: str, open_ch: str, close_ch: str) -> Tuple[int, int]:
    pos = text.find(marker)
    if pos == -1:
        raise ValueError(f"Marker not found: {marker}")
    start = text.find(open_ch, pos)
    depth, in_str, esc = 0, None, False
    for i in range(start, len(text)):
        ch = text[i]
        if in_str is not None:
            if esc:
                esc = False
            elif ch == "\\":
                esc = True
            elif ch == in_str:
                in_str = None
        else:
            if ch in ('"', "'", "`"):
                in_str = ch
            elif ch == open_ch:
                depth += 1
            elif ch == close_ch:
                depth -= 1
                if depth == 0:
                    return start, i + 1
    raise ValueError(f"Unbalanced brackets after {marker}")


def create_backup() -> Path:
    stamp = datetime.datetime.now().strftime("%Y%m%d_%H%M%S")
    bdir = BACKUP_ROOT / f"demo_shell_v2_{stamp}"
    bdir.mkdir(parents=True, exist_ok=True)
    for rel in TARGET_FILES:
        src = ROOT / rel
        if src.exists():
            shutil.copy2(src, bdir / rel)
    print(f"[BACKUP] Saved snapshot to: {bdir}")
    return bdir


def render_demo_from_shell(shell_html: str, badge: str, title: str, accent: str, payload: Dict[str, Any], scene_js: str) -> str:
    payload_str = json.dumps(payload, ensure_ascii=False, indent=2)
    out = shell_html
    out = out.replace("__ACCENT_HEX__", accent)
    out = out.replace("__PAGE_TITLE__", title)
    out = out.replace("__VENTURE_BADGE__", badge)
    out = out.replace("__SCENE_PAYLOAD_JSON__", payload_str)
    out = out.replace("/*__SCENE_BUILD_JS__*/", scene_js.strip())
    return out


def main() -> None:
    parser = argparse.ArgumentParser(description="Upgrade demo_shell.html & generate #83 KINETIC SILENCE demo")
    parser.add_argument("--dry-run", action="store_true", help="Preview without modifying files")
    args = parser.parse_args()

    for req in ["demo_shell.html", "app.js", "ventures.json"]:
        if not (ROOT / req).exists():
            print(f"[ERROR] Missing {req}. Run inside project root.")
            sys.exit(1)

    for ph in ["__ACCENT_HEX__", "__PAGE_TITLE__", "__VENTURE_BADGE__", "__SCENE_PAYLOAD_JSON__", "/*__SCENE_BUILD_JS__*/"]:
        assert ph in UPGRADED_DEMO_SHELL_HTML, f"Missing placeholder {ph} in template!"

    demo_83_path = ROOT / "Demo" / "2027" / "83-kinetic-silence-anc-walls.html"
    demo_83_html = render_demo_from_shell(
        UPGRADED_DEMO_SHELL_HTML,
        badge="2027 // #83",
        title="KINETIC SILENCE // Active ANC Kinetic Walls — π × ARCHITECT",
        accent="#f59e0b",
        payload=KINETIC_83_PAYLOAD,
        scene_js=KINETIC_83_SCENE_JS,
    )

    print("=" * 68)
    print("π × ARCHITECT — LUXURY DEMO SHELL v2 & #83 FLAGSHIP DEMO")
    print("=" * 68)
    print(f"demo_shell.html : Upgraded ({len(UPGRADED_DEMO_SHELL_HTML):,} chars, 5/5 n8n placeholders preserved)")
    print(f"New #83 Demo    : {demo_83_path.relative_to(ROOT)} ({len(demo_83_html.encode('utf-8')):,} bytes)")
    print("=" * 68)

    if args.dry_run:
        print("[DRY-RUN] Preview passed cleanly. Run `python upgrade_demo_shell.py` to apply.")
        return

    create_backup()

    # 1. Write upgraded demo_shell.html
    (ROOT / "demo_shell.html").write_text(UPGRADED_DEMO_SHELL_HTML, encoding="utf-8")

    # 2. Write #83 KINETIC SILENCE showcase HTML
    demo_83_path.parent.mkdir(parents=True, exist_ok=True)
    demo_83_path.write_text(demo_83_html, encoding="utf-8")
    demo_83_bytes = demo_83_path.stat().st_size

    # 3. Mark #83 demoLive: true in app.js
    app_path = ROOT / "app.js"
    app_text = app_path.read_text(encoding="utf-8")
    ps, pe = find_bracket_bounds(app_text, "const allProjects =", "[", "]")
    projects = json.loads(app_text[ps:pe])
    for p in projects:
        if p.get("id") == "83":
            p["demoLive"] = True
    app_path.write_text(
        app_text[:ps] + json.dumps(projects, ensure_ascii=False, indent=2) + app_text[pe:],
        encoding="utf-8",
    )

    # 4. Update ventures.json for #83 cleanly
    vj_path = ROOT / "ventures.json"
    vj = json.loads(vj_path.read_text(encoding="utf-8"))
    real_c, miss_c = 0, 0
    for v in vj.get("ventures", []):
        if v.get("id") == "83":
            v["demo_exists"] = True
            v["demo_size_bytes"] = demo_83_bytes
        if v.get("demo_exists"):
            real_c += 1
        else:
            miss_c += 1
    vj["meta"]["existing_demos"] = real_c
    vj["meta"]["missing_demos"] = miss_c
    vj["meta"]["generated_at"] = datetime.datetime.now(datetime.timezone.utc).isoformat()
    vj_path.write_text(json.dumps(vj, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    # 5. Optional Node syntax validation
    node_bin = shutil.which("node")
    if node_bin:
        res_app = subprocess.run([node_bin, "--check", str(app_path)], capture_output=True, text=True)
        if res_app.returncode != 0:
            raise RuntimeError(f"Node syntax check failed on app.js:\n{res_app.stderr}")
        scripts = re.findall(r"<script>(.*?)</script>", demo_83_html, re.S)
        if scripts:
            tmp_js = BACKUP_ROOT / "_verify_83.js"
            tmp_js.write_text("\n".join(scripts), encoding="utf-8")
            res_83 = subprocess.run([node_bin, "--check", str(tmp_js)], capture_output=True, text=True)
            tmp_js.unlink(missing_ok=True)
            if res_83.returncode != 0:
                raise RuntimeError(f"Node syntax check failed on #83 demo script:\n{res_83.stderr}")
        print("[VERIFY] Node.js syntax checks passed cleanly for app.js & #83 demo.")

    print("[OK] demo_shell.html upgraded + #83 KINETIC SILENCE demo generated & marked Live!")
    print("[OPEN] Demo/2027/83-kinetic-silence-anc-walls.html")


if __name__ == "__main__":
    main()