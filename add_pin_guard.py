#!/usr/bin/env python3
"""
Adds SHA-256 PIN verification modal for the "AI დემოს გენერაცია" button.
Safe, idempotent, and compatible with all 6 themes.
"""

from __future__ import annotations

import getpass
import hashlib
import re
import shutil
import subprocess
import sys
from datetime import datetime
from pathlib import Path

REQUIRED_FILES = ("index.html", "styles.css", "app.js")

HTML_PIN_MODAL = """  <!-- PIN_MODAL_START -->
  <div class="modal-overlay pin-modal-overlay" id="pinModal" role="dialog" aria-modal="true" aria-labelledby="pinModalTitle">
    <div class="modal-box pin-modal-box">
      <div class="modal-header">
        <div>
          <div class="modal-badges">
            <span class="status-pill rnd" data-pin-i18n="pin_badge">ADMIN VERIFICATION</span>
          </div>
          <h3 id="pinModalTitle" class="modal-title" data-pin-i18n="pin_title">შეიყვანეთ PIN კოდი</h3>
        </div>
        <button id="pinCloseBtn" class="modal-close" type="button" aria-label="Close"><i class="fa-solid fa-xmark"></i></button>
      </div>

      <form id="pinForm" class="modal-body" style="gap: 14px;">
        <p class="skill-desc" data-pin-i18n="pin_desc">
          AI დემოს გენერაცია დაცულია ავტორის PIN კოდით. გთხოვთ დაადასტუროთ წვდომა.
        </p>

        <div class="pin-input-wrap">
          <i class="fa-solid fa-lock pin-lock-ico" aria-hidden="true"></i>
          <input
            type="password"
            id="pinInput"
            class="search-input pin-input"
            autocomplete="current-password"
            inputmode="text"
            placeholder="PIN / Password..."
            required
          />
        </div>

        <div id="pinErrorMsg" class="pin-error" aria-live="polite"></div>

        <div class="modal-footer" style="padding: 14px 0 0; background: transparent; border-top: 1px solid var(--border-hairline);">
          <button type="button" id="pinCancelBtn" class="btn-secondary modal-btn" data-pin-i18n="pin_cancel">გაუქმება</button>
          <button type="submit" id="pinConfirmBtn" class="btn-primary modal-btn">
            <i class="fa-solid fa-unlock-keyhole"></i>
            <span data-pin-i18n="pin_confirm">დადასტურება</span>
          </button>
        </div>
      </form>
    </div>
  </div>
  <!-- PIN_MODAL_END -->"""

CSS_PIN_BLOCK = r"""
/* === PIN_GUARD_STYLE_START === */
.pin-modal-overlay {
  z-index: 230;
}

.pin-modal-box {
  width: min(430px, 100%);
}

.pin-input-wrap {
  position: relative;
}

.pin-lock-ico {
  position: absolute;
  left: 16px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--gold);
  font-size: 13px;
  pointer-events: none;
}

.pin-input {
  height: 46px;
  padding-left: 42px;
  padding-right: 16px;
  letter-spacing: 0.14em;
  font-family: var(--font-mono);
  font-size: 15px;
}

.pin-error {
  display: none;
  font-family: var(--font-mono);
  font-size: 11.5px;
  font-weight: 600;
  color: #f43f5e;
  padding: 8px 12px;
  border-radius: 10px;
  background: rgba(244, 63, 94, 0.12);
  border: 1px solid rgba(244, 63, 94, 0.32);
}

.pin-error.visible {
  display: block;
}

.pin-modal-box.shake {
  animation: pinShake 0.34s ease;
}

@keyframes pinShake {
  0%, 100% { transform: translateX(0); }
  22% { transform: translateX(-8px); }
  45% { transform: translateX(8px); }
  68% { transform: translateX(-5px); }
  88% { transform: translateX(4px); }
}
/* === PIN_GUARD_STYLE_END === */
"""

APP_PIN_HELPERS = """/* === PIN_GUARD_START === */
const ARCHITECT_PIN_SHA256 = '__PIN_SHA256__';
let pendingPinRegenFlag = false;
let unlockedSessionPin = '';

const PIN_I18N = {
  ge: {
    pin_badge: 'ადმინის ვერიფიკაცია',
    pin_title: 'შეიყვანეთ PIN კოდი',
    pin_desc: 'AI დემოს გენერაცია დაცულია ავტორის PIN კოდით. გთხოვთ დაადასტუროთ წვდომა.',
    pin_cancel: 'გაუქმება',
    pin_confirm: 'დადასტურება',
    pin_ph: 'შეიყვანეთ PIN...',
    pin_wrong: 'არასწორი PIN კოდი. სცადეთ თავიდან.'
  },
  en: {
    pin_badge: 'ADMIN VERIFICATION',
    pin_title: 'Enter Architect PIN',
    pin_desc: 'AI demo generation is protected by the owner PIN. Verify your identity to continue.',
    pin_cancel: 'Cancel',
    pin_confirm: 'Verify & Run',
    pin_ph: 'Enter PIN...',
    pin_wrong: 'Incorrect PIN code. Please try again.'
  }
};

function syncPinModalLanguage() {
  const dict = PIN_I18N[currentLang] || PIN_I18N.ge;
  document.querySelectorAll('[data-pin-i18n]').forEach(el => {
    const k = el.getAttribute('data-pin-i18n');
    if (dict[k] !== undefined) el.textContent = dict[k];
  });
  const inp = document.getElementById('pinInput');
  if (inp) inp.setAttribute('placeholder', dict.pin_ph);
}

function sha256SyncUtf8(str) {
  const utf8 = unescape(encodeURIComponent(String(str)));
  const words = [];
  for (let i = 0; i < utf8.length; i++) {
    words[i >> 2] |= (utf8.charCodeAt(i) & 0xff) << (24 - (i % 4) * 8);
  }
  const bitLen = utf8.length * 8;
  words[utf8.length >> 2] |= 0x80 << (24 - (utf8.length % 4) * 8);
  const totalWords = (((utf8.length + 8) >> 6) + 1) * 16;
  while (words.length < totalWords) words.push(0);
  words[totalWords - 2] = Math.floor(bitLen / 0x100000000);
  words[totalWords - 1] = bitLen >>> 0;

  const K = [
    0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,
    0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,
    0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,
    0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,
    0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,
    0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,
    0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,
    0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2
  ];
  const H = [0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
  const rotr = (n, x) => (x >>> n) | (x << (32 - n));

  const W = new Array(64);
  for (let i = 0; i < words.length; i += 16) {
    for (let t = 0; t < 16; t++) W[t] = words[i + t] | 0;
    for (let t = 16; t < 64; t++) {
      const s0 = rotr(7, W[t - 15]) ^ rotr(18, W[t - 15]) ^ (W[t - 15] >>> 3);
      const s1 = rotr(17, W[t - 2]) ^ rotr(19, W[t - 2]) ^ (W[t - 2] >>> 10);
      W[t] = (W[t - 16] + s0 + W[t - 7] + s1) | 0;
    }
    let [a, b, c, d, e, f, g, h] = H;
    for (let t = 0; t < 64; t++) {
      const S1 = rotr(6, e) ^ rotr(11, e) ^ rotr(25, e);
      const ch = (e & f) ^ (~e & g);
      const temp1 = (h + S1 + ch + K[t] + W[t]) | 0;
      const S0 = rotr(2, a) ^ rotr(13, a) ^ rotr(22, a);
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const temp2 = (S0 + maj) | 0;
      h = g; g = f; f = e; e = (d + temp1) | 0;
      d = c; c = b; b = a; a = (temp1 + temp2) | 0;
    }
    H[0] = (H[0] + a) | 0; H[1] = (H[1] + b) | 0; H[2] = (H[2] + c) | 0; H[3] = (H[3] + d) | 0;
    H[4] = (H[4] + e) | 0; H[5] = (H[5] + f) | 0; H[6] = (H[6] + g) | 0; H[7] = (H[7] + h) | 0;
  }
  return H.map(w => (w >>> 0).toString(16).padStart(8, '0')).join('');
}

async function hashPinHex(pin) {
  if (window.crypto && window.crypto.subtle && window.isSecureContext) {
    const buf = await window.crypto.subtle.digest('SHA-256', new TextEncoder().encode(pin));
    return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
  }
  return sha256SyncUtf8(pin);
}

function isAdminPinUnlocked() {
  try {
    return sessionStorage.getItem('pi_admin_unlocked') === '1';
  } catch (_) {
    return Boolean(unlockedSessionPin);
  }
}

function openPinModal(regenPrompt) {
  pendingPinRegenFlag = Boolean(regenPrompt);
  syncPinModalLanguage();
  const modal = document.getElementById('pinModal');
  const inp = document.getElementById('pinInput');
  const err = document.getElementById('pinErrorMsg');
  if (!modal) return;
  if (err) { err.textContent = ''; err.classList.remove('visible'); }
  if (inp) inp.value = '';
  modal.classList.add('open');
  setTimeout(() => { inp?.focus(); }, 60);
}

function closePinModal() {
  const modal = document.getElementById('pinModal');
  if (modal) modal.classList.remove('open');
}

function initPinModalHandlers() {
  const modal = document.getElementById('pinModal');
  const form = document.getElementById('pinForm');
  const inp = document.getElementById('pinInput');
  const err = document.getElementById('pinErrorMsg');
  const box = modal?.querySelector('.pin-modal-box');

  document.getElementById('pinCloseBtn')?.addEventListener('click', closePinModal);
  document.getElementById('pinCancelBtn')?.addEventListener('click', closePinModal);
  modal?.addEventListener('click', (e) => { if (e.target === modal) closePinModal(); });

  form?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const entered = inp ? inp.value : '';
    const digest = await hashPinHex(entered);
    if (digest === ARCHITECT_PIN_SHA256) {
      unlockedSessionPin = entered;
      try {
        sessionStorage.setItem('pi_admin_unlocked', '1');
        sessionStorage.setItem('pi_admin_pin', entered);
      } catch (_) {}
      closePinModal();
      await runVerifiedDemoGeneration(pendingPinRegenFlag);
    } else {
      const dict = PIN_I18N[currentLang] || PIN_I18N.ge;
      if (err) {
        err.textContent = dict.pin_wrong;
        err.classList.add('visible');
      }
      if (box) {
        box.classList.remove('shake');
        void box.offsetWidth;
        box.classList.add('shake');
      }
      inp?.select();
    }
  });
}
/* === PIN_GUARD_END === */"""

NEW_GENERATE_DEMO_FN = """async function generateSelectedProjectDemo(event) {
  if (!currentOpenProjectId) return;
  const regenPrompt = Boolean(event && event.shiftKey);
  if (!isAdminPinUnlocked()) {
    openPinModal(regenPrompt);
    return;
  }
  await runVerifiedDemoGeneration(regenPrompt);
}

async function runVerifiedDemoGeneration(regenPrompt) {
  if (!currentOpenProjectId) return;
  const project = allProjects.find(p => p.id === currentOpenProjectId);
  const genBtn = document.getElementById('modalGenerateDemoBtn');
  const demoBtn = document.getElementById('modalDemoBtn');
  const statusEl = document.getElementById('modalGenStatus');
  if (!project || !genBtn || !statusEl) return;

  let activePin = unlockedSessionPin;
  if (!activePin) {
    try { activePin = sessionStorage.getItem('pi_admin_pin') || ''; } catch (_) {}
  }

  const startMs = Date.now();
  const originalHtml = genBtn.innerHTML;
  genBtn.disabled = true;
  genBtn.classList.add('is-busy');

  const updateTimer = () => {
    const sec = Math.floor((Date.now() - startMs) / 1000);
    genBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i><span>${currentLang === 'ge' ? `გენერირდება (${sec}წმ)...` : `Generating (${sec}s)...`}</span>`;
  };
  updateTimer();
  const timerId = setInterval(updateTimer, 1000);

  statusEl.className = 'modal-gen-status visible';
  statusEl.textContent = currentLang === 'ge'
    ? `n8n Cloud ამუშავებს პროექტ #${project.id}-ს${regenPrompt ? ' (პრომპტი + HTML)' : ''}...`
    : `n8n Cloud is building Venture #${project.id}${regenPrompt ? ' (Prompt + HTML)' : ''}...`;

  try {
    const res = await fetch('/__architect/generate', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Architect-Pin': activePin
      },
      body: JSON.stringify({
        project_id: project.id,
        regenerate_prompt: Boolean(regenPrompt)
      })
    });
    const data = await res.json();
    if (!res.ok || !data.ok) throw new Error(data.error || `HTTP ${res.status}`);

    project.demoLive = true;
    renderProjects();
    if (demoBtn) {
      demoBtn.style.display = 'inline-flex';
      demoBtn.onclick = () => window.open(`${project.demo}?v=${Date.now()}`, '_blank', 'noopener');
    }

    const chars = data.qa_stats?.chars || 0;
    statusEl.className = 'modal-gen-status visible ok';
    statusEl.textContent = currentLang === 'ge'
      ? `✔ მზადაა: ${data.demo_path} (${chars.toLocaleString()} სიმბოლო • QA=${data.qa_passed})`
      : `✔ Ready: ${data.demo_path} (${chars.toLocaleString()} chars • QA=${data.qa_passed})`;
  } catch (err) {
    statusEl.className = 'modal-gen-status visible err';
    statusEl.textContent = currentLang === 'ge'
      ? `✖ შეცდომა: ${err.message} (გაუშვით python serve_architect.py)`
      : `✖ Error: ${err.message} (Run via python serve_architect.py)`;
  } finally {
    clearInterval(timerId);
    genBtn.disabled = false;
    genBtn.classList.remove('is-busy');
    genBtn.innerHTML = originalHtml;
  }
}"""


def replace_exact_once(text: str, old: str, new: str, label: str) -> str:
    count = text.count(old)
    if count != 1:
        raise RuntimeError(f"Expected 1 match for [{label}], found {count}.")
    return text.replace(old, new, 1)


def patch_index_html(path: Path) -> None:
    raw = path.read_text(encoding="utf-8")
    nl = "\r\n" if "\r\n" in raw else "\n"
    text = raw.replace("\r\n", "\n")

    pat = re.compile(r"  <!-- PIN_MODAL_START -->.*?<!-- PIN_MODAL_END -->", re.DOTALL)
    if pat.search(text):
        text = pat.sub(lambda _: HTML_PIN_MODAL, text, count=1)
    else:
        anchor = "  <!-- Three.js r160.1 (UMD)."
        text = replace_exact_once(text, anchor, HTML_PIN_MODAL + "\n\n" + anchor, "HTML_PIN_MODAL")

    path.write_text(text.replace("\n", nl), encoding="utf-8")


def patch_styles_css(path: Path) -> None:
    raw = path.read_text(encoding="utf-8")
    nl = "\r\n" if "\r\n" in raw else "\n"
    text = raw.replace("\r\n", "\n")

    pat = re.compile(
        r"/\* === PIN_GUARD_STYLE_START === \*/.*?/\* === PIN_GUARD_STYLE_END === \*/",
        re.DOTALL,
    )
    clean = CSS_PIN_BLOCK.strip()
    if pat.search(text):
        text = pat.sub(lambda _: clean, text, count=1)
    else:
        text = text.rstrip() + "\n\n" + clean + "\n"

    path.write_text(text.replace("\n", nl), encoding="utf-8")


def patch_app_js(path: Path, pin_sha256: str) -> None:
    raw = path.read_text(encoding="utf-8")
    nl = "\r\n" if "\r\n" in raw else "\n"
    text = raw.replace("\r\n", "\n")

    helpers = APP_PIN_HELPERS.replace("__PIN_SHA256__", pin_sha256)
    pat = re.compile(r"/\* === PIN_GUARD_START === \*/.*?/\* === PIN_GUARD_END === \*/", re.DOTALL)
    if pat.search(text):
        text = pat.sub(lambda _: helpers, text, count=1)
    else:
        anchor = "function safeSet(k, v) { try { localStorage.setItem(k, v); } catch (_) {} }"
        text = replace_exact_once(text, anchor, anchor + "\n\n" + helpers, "PIN_HELPERS")

    # Replace generateSelectedProjectDemo function
    gen_pat = re.compile(
        r"(/\* PIN_GUARD_PATCH:GEN_START \*/\n)?async function generateSelectedProjectDemo\(event\) \{.*?(?=\nfunction openInvestorModal\(\))",
        re.DOTALL,
    )
    wrapped_gen = f"/* PIN_GUARD_PATCH:GEN_START */\n{NEW_GENERATE_DEMO_FN}\n/* PIN_GUARD_PATCH:GEN_END */\n"
    if not gen_pat.search(text):
        raise RuntimeError("Could not locate generateSelectedProjectDemo() in app.js")
    text = gen_pat.sub(lambda _: wrapped_gen, text, count=1)

    # Wire initPinModalHandlers + Escape priority in DOMContentLoaded
    esc_old = """  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      if (modal?.classList.contains('open')) closeModal();"""
    esc_new = """  initPinModalHandlers();

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      if (document.getElementById('pinModal')?.classList.contains('open')) { closePinModal(); return; }
      if (modal?.classList.contains('open')) closeModal();"""

    esc_pat = re.compile(
        r"/\* PIN_GUARD_PATCH:ESC_START \*/.*?/\* PIN_GUARD_PATCH:ESC_END \*/",
        re.DOTALL,
    )
    wrapped_esc = f"/* PIN_GUARD_PATCH:ESC_START */\n{esc_new}\n/* PIN_GUARD_PATCH:ESC_END */"
    if esc_pat.search(text):
        text = esc_pat.sub(lambda _: wrapped_esc, text, count=1)
    else:
        text = replace_exact_once(text, esc_old, wrapped_esc, "PIN_ESC_INIT")

    path.write_text(text.replace("\n", nl), encoding="utf-8")


def main() -> int:
    root = Path.cwd()
    missing = [f for f in REQUIRED_FILES if not (root / f).is_file()]
    if missing:
        print(f"ERROR: Missing {', '.join(missing)} in {root}", file=sys.stderr)
        return 1

    pin = getpass.getpass("Enter new Admin PIN/password for 'AI დემოს გენერაცია': ").strip()
    if len(pin) < 4:
        print("ERROR: PIN must be at least 4 characters.", file=sys.stderr)
        return 1
    pin_sha256 = hashlib.sha256(pin.encode("utf-8")).hexdigest()

    ts = datetime.now().strftime("%Y%m%d_%H%M%S")
    backup = root / f"_backup_before_pin_{ts}"
    backup.mkdir(parents=True, exist_ok=True)
    for f in REQUIRED_FILES:
        shutil.copy2(root / f, backup / f)
    print(f"[1/4] Backup saved to: {backup.name}/")

    patch_index_html(root / "index.html")
    print("[2/4] Added #pinModal to index.html.")

    patch_styles_css(root / "styles.css")
    print("[3/4] Added PIN modal styling to styles.css.")

    patch_app_js(root / "app.js", pin_sha256)
    print("[4/4] Added SHA-256 PIN verification to app.js.")

    node = shutil.which("node")
    if node:
        res = subprocess.run([node, "--check", str(root / "app.js")], capture_output=True, text=True)
        if res.returncode == 0:
            print("✔ JS syntax check passed.")
        else:
            print(f"⚠ JS syntax error:\n{res.stderr}", file=sys.stderr)
            return 1

    print("\nDone! Clicking 'AI დემოს გენერაცია' now requires your PIN.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())