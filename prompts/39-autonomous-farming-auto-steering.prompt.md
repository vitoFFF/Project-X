# π × ARCHITECT // Venture #39: Autonomous Farming & Auto-Steering
<!-- Target: Demo/AgTech/39-autonomous-farming-auto-steering.html -->

# Coding Prompt — Single-file HTML Demo
ID: #39  
Category: AgTech (agtech) | Accent: #10b981  
Status: R&D Direction / R&D მიმართულება  
Target Path: Demo/AgTech/39-autonomous-farming-auto-steering.html  
Title (KA): ავტონომიური მეურნეობა & ავტო-სტირინგი  
Title (EN): Autonomous Farming & Auto-Steering

Short summary  
- Summary (KA): ავტონომიური ტრაქტორებისა და მინი-როვერების ავტო-სტირინგი, რიგების მიყოლა და საველე სამუშაოების ავტომატიზაცია.  
- Summary (EN): Auto-steering for tractors and mini-rovers, row following, and automation of field operations.

Detail / Aim  
- Detail (KA): RTK GPS + ვიზუალური რიგების დეტექცია + PID კონტროლი. მიზანი — ხელმისაწვდომი ავტონომია მცირე და საშუალო ფერმებისთვის.  
- Detail (EN): RTK GPS + visual row detection + PID control. Aimed at affordable autonomy for small and medium farms.

Tags: ["Auto-Steer","RTK GPS","Computer Vision","ROS2","Agri Robotics","Path Planning"]

Objective
- Produce a single standalone HTML file (no backend, no bundlers) that demonstrates a high-DPI interactive simulation of an agricultural vehicle performing auto-steering and row following. The demo must be polished and usable for R&D direction, not a research paper. Include an instant language toggle (KA/EN) switching *all* UI and textual content between UTF-8 Georgian (მხედრული) and English.

Design & UX Requirements (must follow)
1. Theme and styling
   - Base background: Obsidian theme color #07080c.
   - Glassmorphism UI panels: use `backdrop-filter: blur(18px) saturate(145%)`, semi-transparent panels, soft borders.
   - Accent colors: gold tones `#d4a024` and `#f3c65f`, plus category accent `#10b981` for primary actions and highlights.
   - Fonts: Google Fonts — Noto Sans Georgian, Noto Serif Georgian, Cinzel, JetBrains Mono.
   - Provide a dark, high-contrast, visually rich single-file layout that looks like an R&D demo card.

2. Canvas & Simulation
   - Provide a domain-specific interactive high-DPI `<canvas>` simulation using `requestAnimationFrame`.
   - Properly scale the canvas by devicePixelRatio for crisp rendering on high-DPI displays.
   - Simulate a field with rows (parallel crop rows), a tractor / mini-rover (bicycle or simple Ackermann model), and a camera/RTK GPS sensor model.
   - Real-time render at 60fps (or best-effort) with smooth motion and simple shadows/reflections for readability.

3. Controls & Interactivity
   - Provide 4+ working controls (minimum):
     - Sliders: speed (m/s), steering gain (Kp), integral & derivative (Ki, Kd) or a steering gain + damping if simpler, camera FOV/row detection threshold, GPS noise.
     - Presets: at least 3 presets (e.g., Demo: Straight Rows, Windy/Noisy GPS, Broken Row / Occlusions).
     - Play / Pause button and Reset button.
     - Optional: Step-by-step (single step) or slow-motion slider.
   - All controls should be accessible, keyboard operable, and have tooltips (text must switch with KA/EN).
   - Provide live telemetry readouts (DOM text) updated every simulation tick (or 10 Hz):
     - Position (x, y), heading (deg), speed (m/s), cross-track error (m), lateral error to nearest row, PID output (steering angle), RTK GPS fix quality / simulated baseline, simulated camera detection confidence.
   - Allow exporting telemetry as CSV (optional but recommended).

4. Language (KA / EN) Toggle
   - Instantly switch all UI text to Georgian (მხედრული) and English with zero reload, zero backend.
   - Provide a compact language map / dictionary in the JS: all UI strings must be read from that object.
   - Ensure Georgian uses the Google Georgian fonts and text remains UTF-8.
   - Show examples and full list of required UI strings below.

5. File constraints
   - Single file: index at Demo/AgTech/39-autonomous-farming-auto-steering.html (deliver one .html).
   - No external JS frameworks (no React, Vue). Ok to pull Google Fonts with <link>.
   - No server required. All assets inline or referenced from CDNs (fonts allowed). No build step.

Functional Simulation Requirements
- Vehicle model:
  - Bicycle model or simplified Ackermann-like steering:
    - State: x, y, heading θ, speed v.
    - Controls: throttle (set v target) and steering angle δ (controlled by PID).
  - Time step: dt ~ 0.016s (60Hz) or less; integrate kinematics.

- Sensor models:
  - RTK GPS:
    - Provide two qualities: Fix (RTK) with low noise (cm-level) and standard GPS with higher noise.
    - Simulate GPS noise, occasional dropouts, latency (~0–200ms jitter).
    - Show "RTK baseline" estimation as telemetry that affects lateral accuracy.
  - Camera / Visual Row Detection:
    - Simulate a downward / forward camera slice or use a "synthetic camera image" derived from field row geometry.
    - Implement a very lightweight image-processing step on the canvas pixel data OR a mathematical ray-sampling to detect the local row centerline.
    - Output detection confidence and lateral offset relative to vehicle centerline.
    - Must be deterministic and cheap — no heavy ML models.

- Control:
  - PID controller regulates steering angle to minimize lateral cross-track error to the chosen row centerline.
  - Expose Kp, Ki, Kd sliders and show internal PID term values in telemetry.
  - Provide anti-windup and saturation for steering.

Computer Vision Details (simplified)
- Two approaches permitted; implement at least one:
  1) Simulated pixel-scan:
     - When rendering the field, also render an offscreen camera slice ahead of the vehicle.
     - Use getImageData on a narrow strip and compute column intensity histogram to find row lines.
     - Compute lateral offset from image center as pixel -> meters mapping.
  2) Geometric ray-casting:
     - Use geometric knowledge of rendered rows to project their intersection with the vehicle's forward frustum and compute nearest row centerline.
- The demo should clearly indicate when vision fails (occlusion, low confidence), and show how RTK + vision fuse (simple weighted average) to produce estimated lateral error.

UI Layout & Elements (must include)
- Header: Title in KA/EN, small subtitle summary; language toggle KA/EN switch (prominent).
- Left column / top: Canvas (large, center of attention) with field view and optional minimap.
- Right column / bottom: Control panel card (glassmorphism) with:
  - Play / Pause, Reset, Step
  - Presets dropdown buttons (3+)
  - Sliders (speed, Kp, Ki, Kd, camera threshold, GPS noise)
  - Buttons to toggle sensor availability (RTK on/off, camera on/off)
  - Export telemetry CSV button (optional)
  - Telemetry readout card (glass)
- Footer: short instructions and credits (fonts, no backend).

Accessibility & UX
- Keyboard shortcuts: Space = Play/Pause, R = Reset, L = Toggle language.
- All controls labeled and associated with <label> elements; tooltips appear on hover and accessible for screen readers.
- Contrast ratios must be readable on dark theme.

Performance & High-DPI Canvas tips
- Use devicePixelRatio to set canvas width/height internal buffer:
  - const ratio = Math.min(window.devicePixelRatio || 1, 2);
  - canvas.width = clientWidth * ratio; canvas.height = clientHeight * ratio; ctx.scale(ratio, ratio);
- Avoid heavy pixel ops every frame — for camera-scan use a narrow strip and sample every Nth pixel.
- Use offscreen canvas (if supported) for pre-rendered static field tiles.

Implementation Architecture (suggested)
- Single IIFE module in <script> at bottom.
- Main objects:
  - App (init, startLoop, stopLoop)
  - Simulator (state, step(dt), reset)
  - Vehicle (kinematics, draw)
  - Field (rows generation, draw)
  - Sensors: GPSModel, CameraModel
  - Controller: PID (update(error, dt) -> steering)
  - UI: Bindings for sliders/presets, telem update, language manager
  - Lang: dictionary object { en: {...}, ka: {...} }, method setLang(lang)

Language Dictionary (complete UI strings)
- Provide a dictionary mapping for all UI strings. Below is a full required set. Implementers must reference these keys in UI rendering:

en:
- title: "Autonomous Farming & Auto-Steering"
- subtitle: "RTK GPS + visual row detection + PID control — affordable autonomy for small farms"
- play: "Play"
- pause: "Pause"
- reset: "Reset"
- step: "Step"
- presets: "Presets"
- preset_straight: "Straight Rows"
- preset_noisy: "Noisy GPS"
- preset_occluded: "Broken Row / Occlusion"
- speed: "Speed (m/s)"
- kp: "Kp (proportional)"
- ki: "Ki (integral)"
- kd: "Kd (derivative)"
- camera_threshold: "Camera Threshold"
- gps_noise: "GPS Noise (m)"
- rtk_toggle: "RTK GPS"
- camera_toggle: "Camera"
- export_csv: "Export Telemetry"
- telemetry_title: "Telemetry"
- pos: "Position (x, y) m"
- heading: "Heading °"
- speed_read: "Speed m/s"
- cross_track: "Cross-track Error m"
- lateral_error: "Lateral Error m"
- pid_output: "PID Output (deg)"
- gps_quality: "GPS Quality"
- camera_conf: "Camera Confidence"
- lang_en: "EN"
- lang_ka: "KA"
- instructions: "Space: Play/Pause — R: Reset — L: Toggle KA/EN"
- credits: "Fonts: Noto Sans/Serif Georgian, Cinzel, JetBrains Mono"

ka:
- title: "ავტონომიური მეურნეობა & ავტო-სტირინგი"
- subtitle: "RTK GPS + ვიზუალური რიგების დეტექცია + PID კონტროლი — ხელმისაწვდომი ავტონომია მცირე ფერმებისთვის"
- play: "საწყი"
- pause: "შეჩერება"
- reset: "ხარისხის დაბრუნება"  (or use "პარამეტრების ნულიდან" — choose culturally appropriate)
  - Better: "რესეტირება" (use loanword)
- step: "ნაბიჯი"
- presets: "პრესეტები"
- preset_straight: "სწორი რიგები"
- preset_noisy: "მაღალი GPS ხმაური"
- preset_occluded: "დაბრკოლებული რიგი"
- speed: "სიჩქარე (მ/წ)"
- kp: "Kp (პროპ.)"
- ki: "Ki (ინტეგრალი)"
- kd: "Kd (დერივ.)"
- camera_threshold: "კამერას ზღვრითი"
- gps_noise: "GPS ხმაური (მ)"
- rtk_toggle: "RTK GPS"
- camera_toggle: "კამერა"
- export_csv: "ტელემტრიის ექსპორტი"
- telemetry_title: "ტელეტრიმია"
- pos: "პოზიცია (x, y) მ"
- heading: "კუთხე °"
- speed_read: "სიჩქარე მ/წ"
- cross_track: "გაჩერება (cross-track) მ"
- lateral_error: "გვერდითი შეცდომა მ"
- pid_output: "PID გამომავალი (°)"
- gps_quality: "GPS ხარისხი"
- camera_conf: "კამერის ნდობა"
- lang_en: "EN"
- lang_ka: "KA"
- instructions: "Space: დაწყება/შეჩერება — R: რესეტი — L: ენა"
- credits: "ფონტები: Noto Sans/Serif Georgian, Cinzel, JetBrains Mono"

(Implementor liberty: Slight wording variations in Georgian acceptable but ensure full coverage of keys.)

Style & Visual Details (CSS hints)
- Root background: #07080c
- Card background: rgba(255,255,255,0.04) with border 1px solid rgba(243,198,95,0.08) and box-shadow subtle
- Accent button primary: background gradient from #10b981 -> #d4a024 on hover use #f3c65f highlight
- Glass panels: use backdrop-filter and -webkit-backdrop-filter for Safari compatibility
- Monospace telemetry values in JetBrains Mono; headings in Cinzel or Noto Serif Georgian

Suggested Demo Behaviors / Scenarios
- Preset Straight Rows: clean row geometry, RTK ON, low noise — vehicle follows rows with little correction.
- Preset Noisy GPS: RTK OFF, increased GPS noise to show reliance on vision; demonstrate oscillations if PID tuned poorly.
- Preset Occluded: camera confidence low or occluded rows ahead — show fallback to GPS or slower behavior and telemetry showing detection failure.

Acceptance Criteria (what to deliver)
- One single-file HTML (path provided) that runs by opening in a modern browser.
- A visually polished UI matching theme rules (obsidian + glassmorphism + gold + #10b981).
- A high-DPI canvas simulation using requestAnimationFrame with >4 interactive controls functioning.
- Fully working KA/EN toggle switching all UI text instantly, all Georgian text stored in UTF-8 and correctly rendered with Noto Georgian fonts.
- Telemetry readouts live and clear.
- Minimal, readable inline comments and a short top-of-file README block (in both KA & EN) explaining how to use and where to adjust key parameters.
- No external JS libraries; Google Fonts OK.

Example HTML skeleton (single-file) — include in deliverable (implementer should expand)
```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>Autonomous Farming & Auto-Steering — Demo #39</title>
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <!-- Google Fonts -->
  <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+Georgian&family=Noto+Serif+Georgian&family=Cinzel:wght@400;700&family=JetBrains+Mono&display=swap" rel="stylesheet">
  <style>
    /* Basic reset and obsidian background */
    :root{
      --bg: #07080c;
      --accent: #10b981;
      --gold1: #d4a024;
      --gold2: #f3c65f;
    }
    html,body{height:100%;margin:0;background:var(--bg);font-family:"Noto Sans Georgian",system-ui,Arial;color:#e6eef0;}
    /* Glass card, canvas sizing, controls layout */
    /* ... implement glassmorphism with backdrop-filter: blur(18px) saturate(145%) ... */
  </style>
</head>
<body>
  <!-- Header with language toggle -->
  <header id="header" class="glass-card">
    <h1 id="title"></h1>
    <p id="subtitle"></p>
    <div id="lang-toggle">
      <button id="btn-ka">KA</button>
      <button id="btn-en">EN</button>
    </div>
  </header>

  <!-- Main layout: canvas and controls -->
  <main>
    <canvas id="simCanvas"></canvas>
    <aside id="controls" class="glass-card">
      <!-- Play/Pause, Reset, Presets -->
      <!-- Sliders (labels derived from lang dict) -->
      <!-- Telemetry panel -->
    </aside>
  </main>

  <footer id="footer" class="glass-card">
    <small id="instructions"></small>
    <small id="credits"></small>
  </footer>

  <script>
  (function(){
    // Top-of-file bilingual README block (KA & EN)
    // LANG DICTIONARY
    const LANG = {
      en: { title: "Autonomous Farming & Auto-Steering", /* ... */ },
      ka: { title: "ავტონომიური მეურნეობა & ავტო-სტირინგი", /* ... */ }
    };
    let curLang = 'en';
    function t(key){ return (LANG[curLang] && LANG[curLang][key]) || LANG['en'][key] || key; }

    // Basic UI binding: populate labels using t('key'), and set up event listeners for language toggle
    // Canvas high-DPI setup:
    const canvas = document.getElementById('simCanvas');
    const ctx = canvas.getContext('2d');
    function resizeCanvas(){
      const w = Math.max(window.innerWidth * 0.6, 640);
      const h = Math.max(window.innerHeight * 0.65, 480);
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.style.width = w + 'px';
      canvas.style.height = h + 'px';
      canvas.width = Math.floor(w * ratio);
      canvas.height = Math.floor(h * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    }
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    // Simulator objects: Field, Vehicle, Sensors, PID controller
    // Implement Vehicle.step(dt), Field.draw(ctx), Sensors.read(state), PID.update(error, dt)
    // Implement main loop with requestAnimationFrame calling simulate(dt) and render()

    // Bind sliders, presets, play/pause, reset
    // Implement telemetry DOM updates at 10Hz
    // Implement CSV export by joining telemetry array

    // Language switching
    function setLang(lang){
      curLang = lang;
      // update all labels/texts
      document.getElementById('title').textContent = t('title');
      document.getElementById('subtitle').textContent = t('subtitle');
      document.getElementById('instructions').textContent = t('instructions');
      document.getElementById('credits').textContent = t('credits');
      // update control labels and tooltips...
    }
    document.getElementById('btn-en').onclick = ()=>setLang('en');
    document.getElementById('btn-ka').onclick = ()=>setLang('ka');
    setLang('en');

    // Provide implementor placeholders and recommended functions to fill in below
    // function createField() { ... }
    // function createVehicle() { ... }
    // function createSensors() { ... }
    // function createController() { ... }
    // function simulate(dt) { ... }
    // function render() { ... }

  })();
  </script>
</body>
</html>
```

Developer notes and tips
- Keep the UI strings entirely driven from the LANG object — no stray hard-coded labels.
- Use CSS variables for color palette; provide hover/focus states using the gold and green accents.
- For FPS and CPU budget: do heavy computations at lower frequency (e.g., vision at 10–20 Hz) and render at display frame rate.
- Keep telemetry history in an array with a capacity cap (e.g., last 10k samples) to allow CSV export.
- Make sure anti-aliasing and scaling considerations are correct for high-DPI canvases.
- Test language toggle thoroughly: directionality remains LTR; Georgian is also LTR, so no rtl handling required.

Deliverables checklist (what to submit)
- One single HTML file at the specified path (Demo/AgTech/39-autonomous-farming-auto-steering.html).
- Inline short README (KA & EN) near top of the file describing usage and keys to tune (Kp/Ki/Kd default values).
- Screenshot PNG (optional) demonstrating both KA and EN UI states (if possible).
- A short notes block in the file about known limitations and future improvements (e.g., fusing RTK+vision with Kalman filter as next step).

Estimated minimal implementation time
- Prototype: 6–12 hours to implement a basic working demo with clean UI and language toggle.
- Polished demo: 1–2 days for polishing visuals, telemetry, CSV export, and presets.

End of Prompt

If you want, I can also:
- Generate the complete single-file HTML implementation per this prompt (full code).
- Produce sample default PID parameters and presets (values) to drop into the simulation.
Which would you prefer next?
