# π × ARCHITECT // Venture #41: Strawberry Multi-Method Living Lab
<!-- Target: Demo/AgTech/41-strawberry-multi-method-living-lab.html -->

# Coding Prompt — Three.js r147 — Luxury Interactive 3D WebGL Venture Demo
ID: #41  
Category: AgTech (agtech) · Accent: #10b981  
Status: Scientific R&D / სამეცნიერო R&D  
Target Path & Filename: Demo/AgTech/41-strawberry-multi-method-living-lab.html  
Title (KA): მარწყვის მრავალმეთოდიანი ცოცხალი ლაბორატორია  
Title (EN): Strawberry Multi-Method Living Lab  
Summary (KA): ნიადაგი, ჰიდროპონიკა, აეროპონიკა და აკვაპონიკა ერთ პლატფორმაზე. ყოველი მცენარე იღებს ციფრულ იდენტობას და სრულ სენსორულ მონიტორინგს მეცნიერული შედარებისთვის.  
Summary (EN): Soil, hydroponics, aeroponics and aquaponics on one platform. Every plant receives a digital identity and full sensor monitoring for rigorous scientific comparison.

Goal
- Production-grade, zero-backend, single-file (HTML+embedded CSS+JS) demo using Three.js r147 from local vendor files.
- Clean Obsidian aesthetic: background color #07080c + FogExp2, metallic PBR materials (gold accents #d4a024 / #f3c65f) and scientific accent glow #10b981.
- Bilingual UI (UTF‑8 Georgian / English), crisp HUD with backdrop-filter blur(18px), instant KA/EN toggle, accessible camera presets, Play/Pause/Reset, sliders + 4 live KPIs.
- Clickable demo modules (soil / hydro / aero / aqua) via THREE.Raycaster showing digital twin details and simulated live sensors.

Required local libs (exact paths)
- ../../vendor/three/three.min.js
- ../../vendor/three/OrbitControls.js

HTML skeleton (include exact script tags)
- Place this file at: Demo/AgTech/41-strawberry-multi-method-living-lab.html
- Top of <body> should include:
  <script src="../../vendor/three/three.min.js"></script>
  <script src="../../vendor/three/OrbitControls.js"></script>

Global constants (use these exact values)
- BACKGROUND_COLOR = '#07080c'
- FOG_DENSITY = 0.06
- GOLD1 = '#d4a024'
- GOLD2 = '#f3c65f'
- ACCENT_GREEN = '#10b981'
- RADAR_RADIUS = 4.8 (meters scene units)
- MODULE_COUNT = 4 (soil, hydro, aero, aqua)
- PLANTS_PER_MODULE = 6
- PARTICLE_COUNT = 900
- CAMERA_PRESETS:
  - Overview: pos(0, 6.8, 9.0), lookAt(0, 0, 0)
  - Close-Up Module: pos(3.5, 2.4, 2.8), lookAt(module center)
  - Root-Scan: pos(0, 1.6, 3.0), lookAt(0, 0.6, 0)

Scene & renderer setup (must follow these instructions)
- Create WebGLRenderer({ antialias: true, powerPreference: "high-performance" }), set outputEncoding = THREE.sRGBEncoding, physicallyCorrectLights = true.
- renderer.setClearColor(BACKGROUND_COLOR)
- renderer.setPixelRatio(window.devicePixelRatio ? Math.min(2, window.devicePixelRatio) : 1)
- scene.fog = new THREE.FogExp2(BACKGROUND_COLOR, FOG_DENSITY)

Camera & OrbitControls (exact config)
- PerspectiveCamera(45, innerWidth/innerHeight, 0.1, 100)
- Controls:
  const controls = new THREE.OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.enablePan = true;
  controls.autoRotate = true;
  controls.autoRotateSpeed = 0.3;
  controls.minDistance = 1.5;
  controls.maxDistance = 20;

Core Lighting (PBR-friendly)
- HemisphereLight(color: 0x88aaff, groundColor: 0x102022, intensity: 0.55)
- DirectionalLight(0xffffff, 1.2) with shadow enabled (mapSize 2048), position (4, 9, 6)
- Small fill RectAreaLight or PointLight near each module (color ACCENT_GREEN, intensity 0.6) to create the scientific glow

Materials (PBR guidelines — use MeshStandardMaterial)
- Gold metallic accent (two variants):
  - goldMetalA = new THREE.MeshStandardMaterial({ color: GOLD1, metalness: 0.95, roughness: 0.18, emissive: 0x000000 })
  - goldMetalB = new THREE.MeshStandardMaterial({ color: GOLD2, metalness: 0.85, roughness: 0.25, emissive: 0x0a0a00 })
- Base matte lab material:
  - labMat = new THREE.MeshStandardMaterial({ color: 0x0f1a1a, metalness: 0.06, roughness: 0.6 })
- Green glow material (for emissive highlights / sensor LEDs):
  - glowMat = new THREE.MeshStandardMaterial({ color: ACCENT_GREEN, emissive: ACCENT_GREEN, emissiveIntensity: 0.9, metalness: 0.1, roughness: 0.6 })
- Leaf material (subtle sheen):
  - leafMat = new THREE.MeshStandardMaterial({ color: 0x1b7a49, metalness: 0.02, roughness: 0.34, emissive: 0x003010, emissiveIntensity: 0.12 })

Bespoke 3D world geometry (exact objects & sizes)
- Central radar platform:
  - CylinderGeometry(radiusTop=RADAR_RADIUS, radiusBottom=RADAR_RADIUS, height=0.08, radialSegments=64)
  - Material: labMat with slight emissive ring using a torus or ring mesh with glowMat
  - Position y = -0.04 (so top flush at y=0)
- Radar ground grid:
  - Create concentric ring Lines: for r in [0.6, 1.2, 1.8, ... up to RADAR_RADIUS], draw CircleBufferGeometry(r, 128) as THREE.Line with material color ACCENT_GREEN at low opacity (0.12). Add radial spokes every 12° (30 spokes). Use additive blending and depthWrite=false for soft overlay effect.
  - Add subtle shader-like pulsation: scale rings by 1.002 * sin(time*0.8 + rIndex)
- Four module platforms (arranged in a cross around center):
  - Module geometry: BoxGeometry(1.6, 0.18, 1.0) — raised bed base; position y=0.09
  - Spacing: angle offsets [45°,135°,225°,315°], distance 3.2 units from center
  - Names/IDs: 'module-soil', 'module-hydro', 'module-aero', 'module-aqua'
  - Visual accent: goldMetalA trim on top rim; green LED ring (glowMat) embedded front-left
- Plant models (per module):
  - Each plant = group:
    - pot: CylinderGeometry(0.12,0.12,0.16), material goldMetalB (or dark ceramic by module), position y=0.18
    - stem: CylinderGeometry(0.02,0.02,0.26), material leafMat, position y=0.35
    - leaves: 3 PlaneGeometry(0.32, 0.14) with leafMat, rotated and offset → use MeshPhongMaterial? Use leafMat with doubleSided true
    - strawberry fruit: SphereGeometry(0.07, 16, 12), color 0xe34b58, small seed bump via emissive dots optional
  - Arrange plants in two rows across the module platform; use a small per-plant seed to set growth scale and digital ID
- Digital twin marker:
  - Small floating panel (sprite or plane) above each plant with id e.g., 'STW-41-01-SOIL' (use both scripts as hover text based on language toggle)
  - Use THREE.Sprite with canvasTexture (sharp text in both languages)

Particles (ambient pollen / micro-aerosol)
- Create a Points system:
  - BufferGeometry with PARTICLE_COUNT positions uniformly distributed in a dome above modules (y between 0.4 and 3.2)
  - Colors array biased toward ACCENT_GREEN mixed with warm gold highlights
  - PointsMaterial size 2.2 (screen-space), map created from small soft circle canvas, transparent true, blending AdditiveBlending, depthWrite false, vertexColors true
  - Animate by shifting positions using per-particle velocity vectors derived from seeded RNG to create gentle drift

Clickable Raycaster objects (exact instructions)
- Raycaster interacts with:
  - module bases (module-* meshes)
  - each pot mesh (plant groups)
  - central radar ring
- On pointermove: highlight candidate object by adding a thin gold outline (duplicate scaled mesh with goldMaterial using depthTest=false and renderOrder=1). Remove on leave.
- On click:
  - stop controls.autoRotate = false (until Play resumed)
  - Open HUD panel showing:
    - Digital Twin ID (e.g., "STW-41-01-SOIL")
    - Module Type (KA / EN)
    - Live simulated sensors: root O2 (mg/L), EC (mS/cm), pH, leaf wetness (%), growthRate (cm/day), flavourScore (0–100 proxy)
    - Timestamp of simulation tick
  - Provide "Center Camera" button that triggers tweening camera to the Camera Preset: Close-Up Module for that module (interpolate with 600ms ease)

Sensor simulation (zero-backend, deterministic seeded RNG)
- Implement a seeded PRNG (e.g., mulberry32) using module ID seed to create reproducible sensor streams.
- Each module has base parameters:
  - Soil: rootO2 base 6.2 mg/L, EC 1.2 mS/cm, pH 5.8
  - Hydro: rootO2 7.8, EC 1.8, pH 6.0
  - Aero: rootO2 9.4, EC 1.1, pH 6.2
  - Aqua: rootO2 5.5, EC 1.6, pH 6.5
- Simulate live readings every 400ms with small noise, and apply slider modifiers (see UI).
- Map sensor values to visuals:
  - rootO2 → bubble particle emission rate at pot base (more O2 = more visible bubbles)
  - EC → nutrient bath color saturation on hydro module (tint between GOLD2 and ACCENT_GREEN)
  - pH → leaf hue shift (slightly more yellow at lower pH)
  - growthRate → plant scale interpolation per tick

HUD & UI (exact behavior)
- Floating glass HUD (position: top-right, fixed overlay) — CSS:
  .hud { position: fixed; right: 28px; top: 24px; width: 360px; backdrop-filter: blur(18px); background: rgba(12,10,12,0.38); border: 1px solid rgba(212,160,36,0.06); padding: 14px; border-radius: 12px; color: #e6eef0; font-family: Inter, system-ui, "Noto Sans Georgian", sans-serif; }
- HUD contents:
  - Top row: Back link: « ../../index.html#/projects » (display text: “⟵ Projects / პროექტები”); instant KA/EN toggle (two letters KA | EN) with immediate text swap
  - Title row: bilingual scene title (show KA if KA selected else EN)
  - Buttons row: Camera presets (Overview | Module | Root-Scan) with icons and tooltips in both languages; Play / Pause / Reset
    - Play: resumes autoRotate and simulation ticks
    - Pause: stops autoRotate and freezes KPI animation (but still allows manual camera navigation)
    - Reset: return to default camera preset Overview, reset all simulated seeds to initial state
  - Controls: 3–4 sliders (exact labels and ranges):
    - Light Intensity (Lux) — range 200 → 1800 (default 800)
    - Nutrient EC Modifier (%) — range -40 → +40 (default 0)
    - Root O2 Modifier (%) — range -40 → +40 (default 0)
    - pH Offset — range -1.2 → +1.2 (default 0)
    - Sliders update simulation in real time and change visuals described above
  - Live KPI block (4 KPIs; update at simulation tick):
    - KPI1: Root O2 — label "Root O₂" / "ფესვის O₂" — value mg/L (one decimal)
    - KPI2: EC — label "EC" / "ელექტრო გამტარობა" — mS/cm (two decimals)
    - KPI3: pH — label "pH" / "პჰ" — one decimal
    - KPI4: Growth Rate — label "Growth" / "გამოებობა" — cm/day (one decimal)
    - KPI visual style: numeric large, caption small, colored accent border left using ACCENT_GREEN
- Buttons must be accessible (aria-label in both languages)

Camera Presets & Tweening
- Use THREE.Clock and a simple exponential lerp to interpolate camera.position and controls.target over 600ms.
- On preset click, set controls.autoRotate = false and tween to target coordinates.
- Keep three presets exactly as above (Overview,
