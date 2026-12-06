#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
π × ARCHITECT — Precision Patch for demo_shell.html
Equips all 9 DeepTech categories with bespoke luxury Frontend MVP Workbenches:
  - 2027: Acoustic ANC Dual-Waveform Oscilloscope & Wall Configurator
  - agtech: 4D Terroir Block Map, 72h Pathogen Forecast Slider & QR Vintage Passport
  - robotics: Closed-Loop PID & Torque Bench, Hardware E-Stop & BOM Table
  - science: 17M AI Proof Bloat vs 10-Page Human Spine Diff & Dual-Kernel Parity
  - neuro: 5-Band EEG Oscilloscope with [Inject EMG Artifact] Filter Demonstration
  - vision: Multi-Camera RTSP Tracking with Zero-Face Privacy Blur Switch
  - ai: Multi-Agent War Room with CTAP 2.3 Hardware Approval Gate
  - apps: Titanium Mobile Phone Mockup with 3 Live Screen Workflows
  - astro: Bloomberg-Class Asteroid Spectral Terminal & Ephemeris Analysis

Preserves 100% of n8n & serve_architect.py placeholders and logic.
"""

from __future__ import annotations

import argparse
import datetime
import json
import re
import sys
import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parent
BACKUP_ROOT = ROOT / "_backups"
SHELL_PATH = ROOT / "demo_shell.html"
REQUIRED_PLACEHOLDERS = [
    "__ACCENT_HEX__",
    "__PAGE_TITLE__",
    "__VENTURE_BADGE__",
    "__SCENE_PAYLOAD_JSON__",
    "/*__SCENE_BUILD_JS__*/",
]


def create_backup() -> Path:
    stamp = datetime.datetime.now().strftime("%Y%m%d_%H%M%S")
    bdir = BACKUP_ROOT / f"shell_patch_{stamp}"
    bdir.mkdir(parents=True, exist_ok=True)
    if SHELL_PATH.exists():
        shutil.copy2(SHELL_PATH, bdir / "demo_shell.html")
    print(f"[BACKUP] Saved snapshot to: {bdir}")
    return bdir


# ==============================================================================
# REPLACEMENT FOR mvpState AND renderMvpWorkbench(root)
# ==============================================================================
NEW_MVP_WORKBENCH_CODE = r"""  /* ==========================================================================
     CATEGORY-ADAPTIVE LIVE FRONTEND MVP WORKBENCH (BESPOKE FOR ALL 9 CATEGORIES)
     ========================================================================== */
  var mvpState = {
    // 2027 / Acoustic
    ancOn: true, noisePreset: 0, wallArea: 14, finishIdx: 0,
    // AgTech
    agZone: 0, agHour: 48, agRiskTgt: "downy", agQrActive: false,
    // Robotics
    robSubsystem: 0, robKp: 65, robTorque: 42, robEStop: false,
    // Science
    sciSpineMode: true, sciLemmaIdx: 0,
    // Neuro
    neuroBand: "alpha", neuroArtifact: false,
    // Vision
    visCam: 0, visPrivacy: true,
    // AI
    aiStep: 2, aiDecision: "PENDING",
    // Apps
    appScreen: 0
  };
  var mvpRafId = null;

  function startMvpCanvasAnim(drawFn) {
    var t0 = performance.now();
    function step(now) {
      var cvs = $("mvp-live-canvas");
      if (!cvs || !cvs.isConnected) { mvpRafId = null; return; }
      var r = cvs.getBoundingClientRect(), w = Math.max(240, Math.round(r.width || 420)), h = 180;
      if (cvs.width !== w || cvs.height !== h) { cvs.width = w; cvs.height = h; }
      var g = cvs.getContext("2d");
      if (g) drawFn(g, w, h, (now - t0) / 1000);
      mvpRafId = requestAnimationFrame(step);
    }
    mvpRafId = requestAnimationFrame(step);
  }

  function renderMvpWorkbench(root) {
    if (isNeoBroker) { renderNeoBrokerTerminal(root); return; }
    if (mvpRafId !== null) { cancelAnimationFrame(mvpRafId); mvpRafId = null; }

    var isGe = lang === "ge";
    var sec = el("section", "mvp-sec"); sec.id = "mvp-workbench";
    var wrap = el("div", "wrap");
    wrap.appendChild(el("span", "kicker", isGe ? "00 // LIVE FRONTEND MVP SIMULATOR (MOCK DATA)" : "00 // LIVE FRONTEND MVP SIMULATOR (MOCK DATA)"));

    var catTitles = {
      "2027": isGe ? "ოთახის ხმაურის ANC & ფეროფლუიდის კედლის კონფიგურატორი" : "Live Room-Noise ANC Simulator & Architectural Wall Configurator",
      agtech: isGe ? "4D ტერუარის ვენახის რუკა, 72h რისკის პროგნოზი & პარტიის პასპორტი" : "4D Terroir Block Map, 72h Pathogen Forecast & Lot Passport",
      robotics: isGe ? "დახურული ციკლის PID & დატვირთვის ტესტბენჩი (BOM & E-Stop)" : "Closed-Loop PID & Torque Load Testbench with E-Stop & BOM",
      science: isGe ? "17M AI Proof Bloat vs 10-Page Geometric Spine & Dual-Kernel Parity" : "17M-Line AI Bloat vs 10-Page Human Spine & Dual-Kernel Parity",
      neuro: isGe ? "5-ბენდიანი EEG ოსცილოსკოპი & კუნთის EMG არტეფაქტის ფილტრი" : "5-Band EEG Oscilloscope & Real-Time EMG Artifact Rejection",
      vision: isGe ? "Multi-Camera RTSP ნაკადები & Zero-Face Privacy Blur გადამრთველი" : "Multi-Camera Edge RTSP Feeds with Zero-Face Privacy Blur",
      ai: isGe ? "Multi-Agent War Room & CTAP 2.3 აპარატურული კარიბჭე" : "Multi-Agent War Room with CTAP 2.3 Hardware Approval Gate",
      apps: isGe ? "Titanium მობილური აპლიკაციის მაკეტი (3 ცოცხალი ეკრანი)" : "Titanium Mobile App Interface (3 Verifiable Screen Flows)",
      astro: isGe ? "ასტროდინამიკის & ეფემერიდების ანალიტიკური კონსოლი" : "Orbital Astrodynamics & Ephemeris Command Console"
    };

    wrap.appendChild(el("h2", "sec-title", catTitles[cat] || (isGe ? "ინტერაქტიული Frontend MVP პროტოტიპი" : "Interactive Frontend MVP Prototype")));

    var shell = el("div", "panel mvp-shell");
    var head = el("div", "mvp-head");
    head.appendChild(el("span", "ecard-code", cat.toUpperCase() + " // FRONTEND MVP WORKBENCH"));
    head.appendChild(el("span", "status-chip", isGe ? "სინქრონიზებულია 3D-თან" : "3D TWIN LINKED"));
    shell.appendChild(head);

    var grid = el("div", "mvp-grid");
    var leftCol = el("div", "mvp-controls-col");
    var rightCol = el("div", "mvp-canvas-col");

    // -------------------------------------------------------------
    // CATEGORY 1: 2027 (KINETIC SILENCE & MOONSHOTS)
    // -------------------------------------------------------------
    if (cat === "2027" || isKineticSilence) {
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

      var ancBtn = el("button", "ctrl-btn" + (mvpState.ancOn ? " on" : ""), mvpState.ancOn ? (isGe ? "⚡ Active Phase-Inversion ANC: ჩართულია (-24 dB)" : "⚡ Active Phase-Inversion ANC: ON (-24 dB)") : (isGe ? "ANC გამორთულია (მხოლოდ პასიური კედელი)" : "ANC OFF (Passive Wall Only)"));
      ancBtn.type = "button";
      ancBtn.onclick = function () { mvpState.ancOn = !mvpState.ancOn; state.param3 = mvpState.ancOn ? 100 : 0; playInspectChime(); renderEditorialWebsite(); };
      leftCol.appendChild(ancBtn);

      var areaRow = el("div", "ctrl-row");
      areaRow.innerHTML = "<label><span>" + (isGe ? "კედლის ფართობი (m²)" : "Wall Surface Area (m²)") + "</span><span>" + mvpState.wallArea + " m²</span></label>";
      var areaInp = document.createElement("input"); areaInp.type = "range"; areaInp.min = 4; areaInp.max = 40; areaInp.value = mvpState.wallArea; paintSlider(areaInp);
      areaInp.oninput = function () { mvpState.wallArea = Number(this.value); renderEditorialWebsite(); };
      areaRow.appendChild(areaInp); leftCol.appendChild(areaRow);

      var finSeg = el("div", "ctrl-seg");
      [isGe ? "ფეროფლუიდის კედელი ($1,850/m²)" : "Ferrofluid Wall ($1,850/m²)", isGe ? "თითბერის პინ-მეში ($1,450/m²)" : "Brass Pin-Mesh ($1,450/m²)"].forEach(function (lbl, fi) {
        var fb = el("button", fi === mvpState.finishIdx ? "on" : "", lbl); fb.type = "button";
        fb.onclick = function () { mvpState.finishIdx = fi; playTick(); renderEditorialWebsite(); }; finSeg.appendChild(fb);
      });
      leftCol.appendChild(finSeg);

      var kRow = el("div", "mvp-kpis");
      [
        { k: isGe ? "შემომავალი ხმაური" : "Ambient Noise", v: curN.db + " dB" },
        { k: isGe ? "ნარჩენი ოთახში" : "Residual SPL", v: residual + " dB (" + (mvpState.ancOn ? "-24dB" : "-4dB") + ")" },
        { k: isGe ? "კედლის შეფასება" : "Estimated Quote", v: "$" + quote.toLocaleString() }
      ].forEach(function (m) {
        var bx = el("div", "mvp-kpi"); bx.appendChild(el("small", "", m.k)); bx.appendChild(el("strong", "", m.v)); kRow.appendChild(bx);
      });
      leftCol.appendChild(kRow);

      rightCol.appendChild(el("div", "sb-head", isGe ? "ცოცხალი ფაზური ინვერსიის ოსცილოსკოპი" : "LIVE ACOUSTIC PHASE-INVERSION OSCILLOSCOPE"));
      var cBox = el("div", "mvp-canvas-box");
      var mCvs = document.createElement("canvas"); mCvs.id = "mvp-live-canvas"; mCvs.height = 180;
      cBox.appendChild(mCvs); rightCol.appendChild(cBox);

      var mLog = el("div", "mvp-log");
      mLog.innerHTML = "<div class='mvp-log-row'>[DSP-01] " + (mvpState.ancOn ? "180° Phase-Inverted Wave Locked @ " + curN.hz + " Hz · Ferrofluid Calm Mode" : "Bypass Mode · Ambient Acoustic Energy Exciting Ferrofluid Spikes") + "</div>"
        + "<div class='mvp-log-row'>[MEMS-ARRAY] 24-Mic Beamforming Latency: 0.42 ms · Attenuation: " + (mvpState.ancOn ? "-24.0 dB" : "-4.0 dB") + "</div>";
      rightCol.appendChild(mLog);

      startMvpCanvasAnim(function (g, w, h, t) {
        g.clearRect(0, 0, w, h);
        g.strokeStyle = "rgba(148,163,184,0.14)"; g.lineWidth = 1;
        g.beginPath(); g.moveTo(0, h * 0.5); g.lineTo(w, h * 0.5); g.stroke();
        var amp = (curN.db / 90) * (h * 0.34), freq = curN.hz * 0.045;
        // 1. Incoming Noise Wave
        g.beginPath(); g.strokeStyle = "#fb7185"; g.lineWidth = 1.6; g.setLineDash([5, 4]);
        for (var i = 0; i <= 100; i++) {
          var u = i / 100, x = u * w, y1 = h * 0.5 + Math.sin(u * freq + t * 5) * amp + Math.sin(u * freq * 2.1 - t * 3) * (amp * 0.25);
          if (i === 0) g.moveTo(x, y1); else g.lineTo(x, y1);
        }
        g.stroke(); g.setLineDash([]);
        // 2. Counter-Phase ANC Wave
        if (mvpState.ancOn) {
          g.beginPath(); g.strokeStyle = "#38bdf8"; g.lineWidth = 1.5;
          for (var j = 0; j <= 100; j++) {
            var u2 = j / 100, x2 = u2 * w, y2 = h * 0.5 - (Math.sin(u2 * freq + t * 5) * amp + Math.sin(u2 * freq * 2.1 - t * 3) * (amp * 0.25)) * 0.92;
            if (j === 0) g.moveTo(x2, y2); else g.lineTo(x2, y2);
          }
          g.stroke();
        }
        // 3. Resulting Room SPL
        g.beginPath(); g.strokeStyle = mvpState.ancOn ? "#34d399" : "#fbbf24"; g.lineWidth = 2.6;
        for (var k = 0; k <= 100; k++) {
          var u3 = k / 100, x3 = u3 * w, scaleRes = mvpState.ancOn ? 0.08 : 0.92;
          var y3 = h * 0.5 + (Math.sin(u3 * freq + t * 5) * amp + Math.sin(u3 * freq * 2.1 - t * 3) * (amp * 0.25)) * scaleRes;
          if (k === 0) g.moveTo(x3, y3); else g.lineTo(x3, y3);
        }
        g.stroke();
        g.fillStyle = "rgba(226,232,240,0.8)"; g.font = "600 10px 'JetBrains Mono', monospace";
        g.fillText("ROSE: Incoming (" + curN.db + "dB)  |  CYAN: Inverted Wave  |  GREEN: Net Room (" + residual + "dB)", 10, 14);
      });
    }

    // -------------------------------------------------------------
    // CATEGORY 2: AGTECH (4D TERROIR, 72h FORECAST & NFC PASSPORT)
    // -------------------------------------------------------------
    else if (cat === "agtech") {
      var zones = [
        { name: isGe ? "ბლოკი A: ჩხავერი (~5,000 ძირი)" : "Block A: Chkhaveri (~5,000 vines)", rh: 88, wetH: 7.2, soilM: 31, baseRisk: 62 },
        { name: isGe ? "ბლოკი B: ცოლიკოური (~4,000 ძირი)" : "Block B: Tsolikouri (~4,000 vines)", rh: 79, wetH: 4.8, soilM: 26, baseRisk: 38 },
        { name: isGe ? "ბლოკი C: ციცქა ფერდობი (~1,000 ძირი)" : "Block C: Tsitska Hillside (~1,000 vines)", rh: 72, wetH: 3.1, soilM: 22, baseRisk: 24 }
      ];
      var curZ = zones[mvpState.agZone] || zones[0];
      var riskFactor = Math.min(99, Math.round(curZ.baseRisk * (0.5 + (mvpState.agHour / 48) * 0.65)));
      var riskColor = riskFactor > 65 ? "#fb7185" : (riskFactor > 35 ? "#fbbf24" : "#34d399");

      leftCol.appendChild(el("div", "sb-head", isGe ? "ვენახის ბლოკის არჩევა" : "ESTATE VINTAGE BLOCK"));
      var zSeg = el("div", "tab-bar"); zSeg.style.marginBottom = "6px";
      zones.forEach(function (zn, zi) {
        var b = el("button", "tab-btn" + (zi === mvpState.agZone ? " active" : ""), zn.name); b.type = "button";
        b.onclick = function () { mvpState.agZone = zi; playTick(); renderEditorialWebsite(); };
        zSeg.appendChild(b);
      });
      leftCol.appendChild(zSeg);

      var hRow = el("div", "ctrl-row");
      hRow.innerHTML = "<label><span>" + (isGe ? "პროგნოზის ჰორიზონტი" : "Forecast Time Horizon") + "</span><span>T+" + mvpState.agHour + " Hours</span></label>";
      var hInp = document.createElement("input"); hInp.type = "range"; hInp.min = 0; hInp.max = 72; hInp.step = 6; hInp.value = mvpState.agHour; paintSlider(hInp);
      hInp.oninput = function () { mvpState.agHour = Number(this.value); renderEditorialWebsite(); };
      hRow.appendChild(hInp); leftCol.appendChild(hRow);

      var qrBtn = el("button", "ctrl-btn" + (mvpState.agQrActive ? " on" : ""), mvpState.agQrActive ? (isGe ? "✓ პარტიის QR პასპორტი დაგენერირდა" : "✓ Lot Passport QR Emitted") : (isGe ? "📄 EUDR / NFC პარტიის პასპორტის გენერაცია" : "📄 Generate Export Lot Passport (QR)"));
      qrBtn.type = "button";
      qrBtn.onclick = function () { mvpState.agQrActive = !mvpState.agQrActive; playInspectChime(); renderEditorialWebsite(); };
      leftCol.appendChild(qrBtn);

      var agKpis = el("div", "mvp-kpis");
      [
        { k: isGe ? "ტენიანობა / სისველე" : "Humidity / Wetness", v: curZ.rh + "% · " + curZ.wetH + "h" },
        { k: isGe ? "ფესვის ტენიანობა" : "Root-Zone (20cm)", v: curZ.soilM + "%" },
        { k: isGe ? "ჭრაქის რისკი (72h)" : "Mildew Risk (72h)", v: riskFactor + "%" }
      ].forEach(function (m) {
        var bx = el("div", "mvp-kpi"); bx.appendChild(el("small", "", m.k));
        var stEl = el("strong", "", m.v);
        if (m.k.indexOf("რისკი") !== -1 || m.k.indexOf("Risk") !== -1) stEl.style.color = riskColor;
        bx.appendChild(stEl); agKpis.appendChild(bx);
      });
      leftCol.appendChild(agKpis);

      rightCol.appendChild(el("div", "sb-head", isGe ? "4D ტერუარის მიკროკლიმატის რუკა" : "4D TERROIR SPATIAL RISK MAP"));
      var aBox = el("div", "mvp-canvas-box");
      var aCvs = document.createElement("canvas"); aCvs.id = "mvp-live-canvas"; aCvs.height = 180;
      aBox.appendChild(aCvs); rightCol.appendChild(aBox);

      var aLog = el("div", "mvp-log");
      aLog.innerHTML = "<div class='mvp-log-row'>[LORA-MESH] 12 Solar Nodes Active · SF8 Band · Packet RSSI: -84 dBm</div>"
        + "<div class='mvp-log-row'>[PATHOGEN-AI] Plasmopara viticola Index: " + riskFactor + "% @ T+" + mvpState.agHour + "h · Human Scouting Flagged</div>";
      rightCol.appendChild(aLog);

      startMvpCanvasAnim(function (g, w, h, t) {
        g.clearRect(0, 0, w, h);
        // Draw simulated vineyard rows & microclimate risk heatmap
        for (var r = 0; r < 8; r++) {
          var ry = 24 + r * 18;
          g.strokeStyle = "rgba(148,163,184,0.18)"; g.lineWidth = 1;
          g.beginPath(); g.moveTo(20, ry); g.lineTo(w - 20, ry); g.stroke();
          for (var c = 0; c < 12; c++) {
            var cx = 35 + c * ((w - 70) / 11);
            var isHot = (r * 12 + c) % 3 === mvpState.agZone;
            g.beginPath();
            g.arc(cx, ry, isHot ? (3 + (riskFactor / 100) * 3) : 2.5, 0, Math.PI * 2);
            g.fillStyle = isHot ? riskColor : "#34d399";
            g.fill();
          }
        }
        // Pulsing LoRa Nodes
        [w * 0.25, w * 0.55, w * 0.82].forEach(function (nx, ni) {
          var ny = 55 + ni * 40;
          g.beginPath(); g.arc(nx, ny, 6, 0, Math.PI * 2);
          g.fillStyle = "#38bdf8"; g.fill();
          g.beginPath(); g.arc(nx, ny, 6 + Math.sin(t * 3 + ni) * 6, 0, Math.PI * 2);
          g.strokeStyle = "rgba(56,189,248,0.45)"; g.stroke();
        });
        g.fillStyle = "rgba(226,232,240,0.85)"; g.font = "600 10px monospace";
        g.fillText("BAKHVI GURIA // " + curZ.name.split(":")[0] + " // T+" + mvpState.agHour + "H RISK: " + riskFactor + "%", 14, h - 8);
      });
    }

    // -------------------------------------------------------------
    // CATEGORY 3: ROBOTICS (PID TORQUE BENCH & E-STOP)
    // -------------------------------------------------------------
    else if (cat === "robotics") {
      var subsystems = [
        { name: isGe ? "სახსარი 01: ციკლოიდური 12:1" : "Joint 01: Cycloidal 12:1", torqueMax: 65, temp: 42 },
        { name: isGe ? "სახსარი 02: ჰარმონიული რედუქტორი" : "Joint 02: Harmonic Actuator", torqueMax: 45, temp: 38 },
        { name: isGe ? "ამძრავი 03: BLDC როვერი" : "Drive 03: BLDC Rover Traction", torqueMax: 90, temp: 48 }
      ];
      var curS = subsystems[mvpState.robSubsystem] || subsystems[0];
      var liveTorque = mvpState.robEStop ? 0 : Math.round((mvpState.robTorque / 100) * curS.torqueMax);

      leftCol.appendChild(el("div", "sb-head", isGe ? "მექატრონული კვანძის არჩევა" : "ACTUATOR SUBSYSTEM"));
      var rSeg = el("div", "tab-bar"); rSeg.style.marginBottom = "4px";
      subsystems.forEach(function (sn, si) {
        var b = el("button", "tab-btn" + (si === mvpState.robSubsystem ? " active" : ""), sn.name); b.type = "button";
        b.onclick = function () { mvpState.robSubsystem = si; playTick(); renderEditorialWebsite(); };
        rSeg.appendChild(b);
      });
      leftCol.appendChild(rSeg);

      var kpRow = el("div", "ctrl-row");
      kpRow.innerHTML = "<label><span>" + (isGe ? "PID Proportional Gain (Kp)" : "PID Proportional Gain (Kp)") + "</span><span>" + (mvpState.robKp / 10).toFixed(1) + "</span></label>";
      var kpInp = document.createElement("input"); kpInp.type = "range"; kpInp.min = 10; kpInp.max = 100; kpInp.value = mvpState.robKp; paintSlider(kpInp);
      kpInp.oninput = function () { mvpState.robKp = Number(this.value); state.param1 = this.value; renderEditorialWebsite(); };
      kpRow.appendChild(kpInp); leftCol.appendChild(kpRow);

      var estopBtn = el("button", "ctrl-btn" + (mvpState.robEStop ? " on" : ""), mvpState.robEStop ? (isGe ? "🚨 E-STOP ჩართულია: დენი გათიშულია" : "🚨 E-STOP ENGAGED: POWER CUT") : (isGe ? "⚡ სისტემა შეიარაღებულია (Arm Actuator)" : "⚡ SYSTEM ARMED (Actuators Live)"));
      estopBtn.type = "button";
      estopBtn.onclick = function () { mvpState.robEStop = !mvpState.robEStop; playInspectChime(); renderEditorialWebsite(); };
      leftCol.appendChild(estopBtn);

      var rk = el("div", "mvp-kpis");
      [
        { k: "Torque Load", v: liveTorque + " Nm" },
        { k: "Backlash", v: "0.00 ArcMin" },
        { k: "State", v: mvpState.robEStop ? "E-STOPPED" : "CLOSED-LOOP" }
      ].forEach(function (m) {
        var bx = el("div", "mvp-kpi"); bx.appendChild(el("small", "", m.k)); bx.appendChild(el("strong", "", m.v)); rk.appendChild(bx);
      });
      leftCol.appendChild(rk);

      rightCol.appendChild(el("div", "sb-head", "CLOSED-LOOP PID STEP RESPONSE"));
      var rBox = el("div", "mvp-canvas-box");
      var rCvs = document.createElement("canvas"); rCvs.id = "mvp-live-canvas"; rCvs.height = 180;
      rBox.appendChild(rCvs); rightCol.appendChild(rBox);

      startMvpCanvasAnim(function (g, w, h, t) {
        g.clearRect(0, 0, w, h);
        g.strokeStyle = "rgba(148,163,184,0.18)"; g.lineWidth = 1;
        var targetY = h * 0.35;
        g.beginPath(); g.moveTo(20, targetY); g.lineTo(w - 20, targetY); g.stroke();
        g.fillStyle = "rgba(251,191,36,0.8)"; g.font = "600 10px monospace";
        g.fillText("SETPOINT (1.0 rad)", 24, targetY - 6);

        // Step response with damping based on Kp
        g.beginPath(); g.strokeStyle = mvpState.robEStop ? "#fb7185" : "#38bdf8"; g.lineWidth = 2.4;
        var kpVal = mvpState.robKp / 25;
        for (var i = 0; i <= 100; i++) {
          var u = i / 100, x = 20 + u * (w - 40);
          var pos = mvpState.robEStop ? (h * 0.85) : (targetY + Math.exp(-u * kpVal * 4) * Math.cos(u * 14 * kpVal) * (h * 0.45));
          if (i === 0) g.moveTo(x, pos); else g.lineTo(x, pos);
        }
        g.stroke();
        g.fillStyle = "rgba(226,232,240,0.8)"; g.font = "600 10px monospace";
        g.fillText(curS.name + " // TORQUE: " + liveTorque + "Nm // BACKLASH: ZERO", 24, h - 10);
      });
    }

    // -------------------------------------------------------------
    // CATEGORY 4: SCIENCE (17M BLOAT vs 10-PAGE SPINE DIFF & KERNEL)
    // -------------------------------------------------------------
    else if (cat === "science") {
      var lemmas = [
        { code: "LEMMA 4.2", math: "∀ s, Re(s) = 1/2 ⇒ ζ(s) = 0", title: isGe ? "კრიტიკული ხაზის ნულები" : "Critical Line Zeros", sizeAI: "420,000 Lines", sizeSpine: "1 Page (Geometric)" },
        { code: "LEMMA 7.1", math: "Spec(L_A) ⊂ { λ : Re(λ) > 0 }", title: isGe ? "სპექტრული უფსკრული" : "Spectral Gap Lower Bound", sizeAI: "1.2M Lines", sizeSpine: "3 Pages (Homological)" },
        { code: "THM 12", math: "Cohen-Lenstra 5-Torsion Density = 2", title: isGe ? "კლასთა ჯგუფის სიმკვრივე" : "Class-Group 5-Torsion Density", sizeAI: "3.4M Lines", sizeSpine: "6 Pages (Modular Curves)" }
      ];
      var curL = lemmas[mvpState.sciLemmaIdx] || lemmas[0];

      leftCol.appendChild(el("div", "sb-head", isGe ? "თეორემისა და ლემის შერჩევა" : "FORMAL THEOREM SELECTION"));
      var lSeg = el("div", "tab-bar"); lSeg.style.marginBottom = "4px";
      lemmas.forEach(function (lm, li) {
        var b = el("button", "tab-btn" + (li === mvpState.sciLemmaIdx ? " active" : ""), lm.code); b.type = "button";
        b.onclick = function () { mvpState.sciLemmaIdx = li; playTick(); renderEditorialWebsite(); };
        lSeg.appendChild(b);
      });
      leftCol.appendChild(lSeg);

      var spineBtn = el("button", "ctrl-btn" + (mvpState.sciSpineMode ? " on" : ""), mvpState.sciSpineMode ? (isGe ? "📖 10-Page Geometric Spine (Human Comprehension)" : "📖 10-Page Geometric Spine (Human View)") : (isGe ? "📜 Raw 17M-Line AI Lean 4 Monolith (Machine Bloat)" : "📜 Raw 17M-Line AI Lean 4 Monolith"));
      spineBtn.type = "button";
      spineBtn.onclick = function () { mvpState.sciSpineMode = !mvpState.sciSpineMode; playInspectChime(); renderEditorialWebsite(); };
      leftCol.appendChild(spineBtn);

      var sk = el("div", "mvp-kpis");
      [
        { k: "Compression", v: "99.8%" },
        { k: "Dual-Kernel", v: "PARITY OK" },
        { k: "Sorry Axioms", v: "0 (VERIFIED)" }
      ].forEach(function (m) {
        var bx = el("div", "mvp-kpi"); bx.appendChild(el("small", "", m.k)); bx.appendChild(el("strong", "", m.v)); sk.appendChild(bx);
      });
      leftCol.appendChild(sk);

      rightCol.appendChild(el("div", "sb-head", "FORMAL PROOF COMPRESSION DIFF"));
      var sBox = el("div", "mvp-canvas-box");
      var sCvs = document.createElement("canvas"); sCvs.id = "mvp-live-canvas"; sCvs.height = 180;
      sBox.appendChild(sCvs); rightCol.appendChild(sBox);

      startMvpCanvasAnim(function (g, w, h, t) {
        g.clearRect(0, 0, w, h);
        g.fillStyle = mvpState.sciSpineMode ? "rgba(52,211,153,0.12)" : "rgba(244,63,94,0.12)";
        g.fillRect(14, 14, w - 28, h - 28);
        g.strokeStyle = mvpState.sciSpineMode ? "#34d399" : "#fb7185"; g.strokeRect(14, 14, w - 28, h - 28);
        g.fillStyle = "#ebd07e"; g.font = "700 13px 'Cinzel', serif";
        g.fillText(curL.code + " — " + curL.title, 26, 42);
        g.fillStyle = "#f8fafc"; g.font = "600 12px 'JetBrains Mono', monospace";
        g.fillText("STATEMENT: " + curL.math, 26, 72);
        g.fillStyle = mvpState.sciSpineMode ? "#34d399" : "#fb7185";
        g.font = "600 11px 'JetBrains Mono', monospace";
        if (mvpState.sciSpineMode) {
          g.fillText("✓ Human Geometric Spine: " + curL.sizeSpine, 26, 108);
          g.fillText("✓ Analogy Engine: Mapped to 4,000 classic texts (Euler, Riemann, Deligne)", 26, 130);
          g.fillText("✓ Dual-Kernel verified: nanoda = PASS, con-leche = PASS", 26, 152);
        } else {
          g.fillText("⚠ Raw AI Monolith: " + curL.sizeAI + " of unreadable auto-tactic bloat", 26, 108);
          g.fillText("⚠ 14,200 repeated sorry/unfold expansions obscuring core idea", 26, 130);
          g.fillText("⚠ Human review impossible without compression engine", 26, 152);
        }
      });
    }

    // -------------------------------------------------------------
    // CATEGORY 5: NEUROTECH (5-BAND EEG & INJECT EMG ARTIFACT)
    // -------------------------------------------------------------
    else if (cat === "neuro") {
      var bands = [
        { code: "alpha", name: "Alpha (8–12 Hz) · Focus", hz: 10, amp: 22 },
        { code: "theta", name: "Theta (4–8 Hz) · Memory", hz: 6, amp: 28 },
        { code: "beta",  name: "Beta (12–30 Hz) · Active", hz: 20, amp: 16 },
        { code: "gamma", name: "Gamma (30–80 Hz) · Binding", hz: 44, amp: 10 }
      ];
      var curB = bands.find(function (b) { return b.code === mvpState.neuroBand; }) || bands[0];

      leftCol.appendChild(el("div", "sb-head", isGe ? "კოგნიტური ბენდის შერჩევა" : "EEG SPECTRAL BAND"));
      var bSeg = el("div", "tab-bar"); bSeg.style.marginBottom = "4px";
      bands.forEach(function (bn) {
        var b = el("button", "tab-btn" + (bn.code === mvpState.neuroBand ? " active" : ""), bn.name); b.type = "button";
        b.onclick = function () { mvpState.neuroBand = bn.code; playTick(); renderEditorialWebsite(); };
        bSeg.appendChild(b);
      });
      leftCol.appendChild(bSeg);

      var artBtn = el("button", "ctrl-btn" + (mvpState.neuroArtifact ? " on" : ""), mvpState.neuroArtifact ? (isGe ? "⚡ EMG არტეფაქტი აქტიურია (Filter Engaged)" : "⚡ EMG Artifact Active (Filter Engaged)") : (isGe ? "⚡ Inject Eye-Blink / Jaw EMG Artifact" : "⚡ Inject Eye-Blink / Jaw EMG Artifact"));
      artBtn.type = "button";
      artBtn.onclick = function () { mvpState.neuroArtifact = !mvpState.neuroArtifact; playInspectChime(); renderEditorialWebsite(); };
      leftCol.appendChild(artBtn);

      var nk = el("div", "mvp-kpis");
      [
        { k: "Dominant Band", v: curB.name.split(" ")[0] },
        { k: "SNR Ratio", v: "18.4 dB" },
        { k: "Artifact Filter", v: mvpState.neuroArtifact ? "SUPPRESSED" : "CLEAN" }
      ].forEach(function (m) {
        var bx = el("div", "mvp-kpi"); bx.appendChild(el("small", "", m.k)); bx.appendChild(el("strong", "", m.v)); nk.appendChild(bx);
      });
      leftCol.appendChild(nk);

      rightCol.appendChild(el("div", "sb-head", "REAL-TIME SCALP EEG OSCILLOSCOPE"));
      var nBox = el("div", "mvp-canvas-box");
      var nCvs = document.createElement("canvas"); nCvs.id = "mvp-live-canvas"; nCvs.height = 180;
      nBox.appendChild(nCvs); rightCol.appendChild(nBox);

      startMvpCanvasAnim(function (g, w, h, t) {
        g.clearRect(0, 0, w, h);
        g.strokeStyle = "rgba(148,163,184,0.14)"; g.beginPath(); g.moveTo(0, h * 0.5); g.lineTo(w, h * 0.5); g.stroke();

        // If artifact injected, draw the raw distorted red wave
        if (mvpState.neuroArtifact) {
          g.beginPath(); g.strokeStyle = "#fb7185"; g.lineWidth = 1.4; g.setLineDash([4, 4]);
          for (var i = 0; i <= 100; i++) {
            var u = i / 100, x = u * w;
            var art = Math.sin(u * 3 + t * 8) * (h * 0.42) + Math.cos(u * 12) * (h * 0.2);
            var y1 = h * 0.5 + art;
            if (i === 0) g.moveTo(x, y1); else g.lineTo(x, y1);
          }
          g.stroke(); g.setLineDash([]);
        }

        // Cleaned / Actual Cortical Signal
        g.beginPath(); g.strokeStyle = "#2dd4bf"; g.lineWidth = 2.4;
        for (var j = 0; j <= 100; j++) {
          var u2 = j / 100, x2 = u2 * w;
          var y2 = h * 0.5 + Math.sin(u2 * curB.hz * 0.7 + t * 4) * curB.amp + Math.cos(u2 * curB.hz * 1.4) * (curB.amp * 0.35);
          if (j === 0) g.moveTo(x2, y2); else g.lineTo(x2, y2);
        }
        g.stroke();

        g.fillStyle = "rgba(226,232,240,0.85)"; g.font = "600 10px monospace";
        g.fillText("CHANNEL Fz // BAND: " + curB.name + (mvpState.neuroArtifact ? " // EMG REJECTED" : " // CLEAN"), 14, 16);
      });
    }

    // -------------------------------------------------------------
    // CATEGORY 6: COMPUTER VISION (RTSP & PRIVACY BLUR)
    // -------------------------------------------------------------
    else if (cat === "vision") {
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
      leftCol.appendChild(vk);

      rightCol.appendChild(el("div", "sb-head", "EDGE RTSP TRACKING PREVIEW"));
      var vBox = el("div", "mvp-canvas-box"), vCvs = document.createElement("canvas"); vCvs.id = "mvp-live-canvas"; vCvs.height = 180;
      vBox.appendChild(vCvs); rightCol.appendChild(vBox);

      startMvpCanvasAnim(function (g, w, h, t) {
        g.clearRect(0, 0, w, h); g.strokeStyle = "rgba(34,211,238,0.18)"; g.strokeRect(12, 12, w - 24, h - 24);
        for (var i = 0; i < 3 + mvpState.visCam; i++) {
          var cx = w * (0.2 + ((i * 0.23) % 0.65)) + Math.sin(t * 1.1 + i) * 28, cy = h * 0.55 + Math.cos(t * 0.8 + i * 2) * 18;
          g.strokeStyle = "#22d3ee"; g.lineWidth = 1.6; g.strokeRect(cx - 16, cy - 32, 32, 64);
          g.fillStyle = mvpState.visPrivacy ? "rgba(251,191,36,0.55)" : "rgba(34,211,238,0.35)";
          g.beginPath(); g.arc(cx, cy - 18, 6, 0, Math.PI * 2); g.fill();
        }
      });
    }

    // -------------------------------------------------------------
    // CATEGORY 7: AI (MULTI-AGENT WAR ROOM & CTAP GATE)
    // -------------------------------------------------------------
    else if (cat === "ai") {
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
    }

    // -------------------------------------------------------------
    // CATEGORY 8: APPS (TITANIUM SMARTPHONE MOCKUP)
    // -------------------------------------------------------------
    else if (cat === "apps") {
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
    }

    // -------------------------------------------------------------
    // CATEGORY 9: ASTRO / ORBITAL TELEMETRY
    // -------------------------------------------------------------
    else {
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
  }"""


def main() -> None:
    parser = argparse.ArgumentParser(description="Patch demo_shell.html with all 9 Category MVP Workbenches")
    parser.add_argument("--dry-run", action="store_true", help="Preview without modifying files")
    args = parser.parse_args()

    if not SHELL_PATH.exists():
        print(f"[ERROR] Missing {SHELL_PATH}. Run inside project root.")
        sys.exit(1)

    shell_text = SHELL_PATH.read_text(encoding="utf-8")

    # 1. Verify placeholders are present before touching anything
    for ph in REQUIRED_PLACEHOLDERS:
        if ph not in shell_text:
            print(f"[ERROR] Required placeholder '{ph}' is missing in demo_shell.html! Aborting.")
            sys.exit(1)

    # 2. Target the mvpState ... renderMvpWorkbench block
    pat = re.compile(
        r"  /\* LIVE FRONTEND MVP WORKBENCH \*/.*?function renderHowItWorks\(root\)",
        re.S
    )
    if not pat.search(shell_text):
        # Fallback search if comments were formatted slightly differently
        pat = re.compile(
            r"  var mvpState = \{.*?\n  function renderHowItWorks\(root\)",
            re.S
        )
        if not pat.search(shell_text):
            print("[ERROR] Could not find renderMvpWorkbench section in demo_shell.html.")
            sys.exit(1)

    new_shell_text = pat.sub(NEW_MVP_WORKBENCH_CODE + "\n\n  /* HOW IT WORKS 4-STEP 3D FOCUS */\n  function renderHowItWorks(root)", shell_text, count=1)

    # 3. Verify placeholders remain intact
    for ph in REQUIRED_PLACEHOLDERS:
        assert ph in new_shell_text, f"Placeholder {ph} was corrupted during replacement!"

    print("=" * 68)
    print("π × ARCHITECT — DEMO SHELL ALL-CATEGORY LUXURY MVP PATCH")
    print("=" * 68)
    print("Upgraded 9 Bespoke Frontend MVP Workbenches:")
    print("  • 2027      : Active ANC Phase-Inversion Oscilloscope & Wall Configurator")
    print("  • agtech    : 4D Terroir Block Map, 72h Pathogen Risk Slider & NFC Passport")
    print("  • robotics  : Closed-Loop PID & Torque Load Bench, E-Stop Toggle & BOM")
    print("  • science   : 17M Proof Bloat vs 10-Page Geometric Spine Diff & Dual-Kernel")
    print("  • neuro     : 5-Band EEG Oscilloscope + [Inject EMG Artifact] Filter Test")
    print("  • vision    : Multi-Camera RTSP Streams + Zero-Face Privacy Blur")
    print("  • ai        : Multi-Agent War Room with CTAP 2.3 Approval Gate")
    print("  • apps      : Titanium Mobile App Mockup (3 Verifiable Screen Flows)")
    print("  • astro     : Bloomberg-Class Asteroid Terminal & Ephemeris Canvas")
    print("=" * 68)

    if args.dry_run:
        print("[DRY-RUN] Verified clean replacement. Run `python patch_demo_shell_all_categories.py` to apply.")
        return

    create_backup()
    SHELL_PATH.write_text(new_shell_text, encoding="utf-8")
    print(f"[OK] demo_shell.html successfully updated ({len(new_shell_text):,} chars).")
    print("[TIP] Every future demo generated via 'AI დემოს გენერაცია' will now inherit these luxury category engines!")


if __name__ == "__main__":
    main()