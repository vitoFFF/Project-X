# π × ARCHITECT (`Infinity`)

> **Bilingual (KA / EN) DeepTech Founder Portfolio, Interactive Physics & Math Observatory, and Venture IP Showcase**  
> Built with zero-build vanilla HTML/CSS/JS, lazy-loaded feature chunks, Three.js / Matter.js visualizers, PWA offline support, a local Python + n8n 3D Demo Builder, and Cloudflare Workers AI.

---

## Key Highlights

- **Bilingual Experience (`KA` / `EN`)** — Full Georgian (`Noto Serif Georgian` / `Noto Sans Georgian`) and English (`Playfair Display` / `Plus Jakarta Sans`) support across UI, dossiers, and rotating hero aphorisms.
- **Interactive Hero Visualizers**
  - **2D & 3D Chaotic Double Pendulum** — Real Lagrangian RK4 twin-pendulum simulation ($\Delta\theta_0 = 0.01\text{ rad}$), bob grabbing, perspective tilt, and 3D orbit.
  - **Constant Stochastic Walk (2D & 3D)** — Step-by-step random walks across 9 mathematical constants ($\pi, \varphi, e, \sqrt{2}, \tau, \ln(2), \gamma, \zeta(3), C_{10}$) inside 2D Circle and 7 3D geometries (`Cube`, `Sphere`, `Octahedron`, `Dodecahedron`, `Torus`, `Cylinder`, `4D→3D Hypercube`) with pinch-to-zoom.
  - **Earth Frame Cosmic Telemetry Console** — Live CMB dipole session odometer (`+627 km/s`), Voyager 1 light-time tracker, relativistic scroll $\gamma$ proxy, *Pale Blue Dot*, and *Entropy* modes.
- **Ventures & IP Portfolio (`#/projects`)** — 66 ventures, active prototypes, and R&D blueprints across 9 verticals (`2027 Moonshots`, `AgTech`, `Astrophysics`, `AI & Automation`, `Computer Vision`, `Robotics & Hardware`, `Science & Math`, `Apps & Platforms`, `NeuroTech`) with category/status/echelon filters, deal ledgers, full dossiers, PIN-guarded vault locks, and interactive live demos in `Demo/`.
- **18-Dimensional Tech Arsenal (`#/capabilities`)** — Searchable engineering matrix spanning applied mathematics, physics, AI agents, computer vision, embedded electronics, LoRa, robotics, and 3D digital twins.
- **Curated Physical Tech & Kinetic Portfolio (`#/toy`)** — 25 hardware & kinetic sculpture products ranked by tier and unit economics.
- **Future Oracle & Free Will Lab v2.0 (`#/future`)**
  - Track-record leaderboard & countdowns for 18 scientists and thinkers across AI, physics, neuroscience, consciousness, and free will.
  - **Cloudflare Workers AI** Hype/BS Detector & Messenger Roast Arena (with automatic offline Smart Preview fallback).
  - **6 Interactive Psychophysics Experiments** — Libet W-Clock & Schurger/Maoz drift kinematics + 200ms Free Won't veto, AI vs. Human Entropy predictor, Choice Blindness, Haggard Intentional Binding, Color-Phi / Necker Cube / 16ms Subliminal Prime, and ESP32/EEG WebSerial & WebSocket bridge.
- **Standalone Exhibit — Global AI-Assisted Math Registry** — Accessible directly from the hero (`Meanwhile ⏰👀 / AI-Assisted Math`), featuring a 5-theme Three.js registry of breakthroughs from 1976 to 2026 (`Demo/mathematics/Breakthroughs in AI-Assisted Mathematics_ Global Registry.html`).
- **Theme Studio & Interactive FX Lab** — 7 core themes (`Champagne Haute Couture` default + `Botanical`, `Arctic Glass`, `Obsidian`, `Emerald Noir`, `Arctic Noir`, `Blueprint CAD`), 3 card layouts (`Left · Bleed` default, `Right · Inset`, `Corner · Grand`), and lazy-loaded FX Lab (11 backgrounds, 24 physics/visual modes, 9 cursor trails).
- **Mobile & PWA Ready** — Installable WebApp (`manifest.webmanifest` + `sw.js`), mobile bottom tab bar, swipeable modal navigation, 16px iOS-safe inputs, and on-demand chunk loading.

---

## Project Structure

```text
.
├── index.html                  # Main SPA shell & theme/manifest boot scripts
├── styles.css                  # Design system, 7 themes, 3 card styles & mobile polish
├── app.js                      # Core router, hero visualizers, capabilities, projects & lazy loaders
├── chunks/                     # Lazy-loaded feature bundles (classic scripts, file:// & HTTP safe)
│   ├── toy-store.js            # Curated Toy Store catalog & modal
│   ├── future-oracle.js        # Future leaderboard, Workers AI tools & Free Will Lab v2.0
│   └── fx-lab.js               # 11 backgrounds, 24 interactive modes & 9 cursor trails
├── sw.js                       # Service Worker (offline fallback & runtime/media caching)
├── manifest.webmanifest        # PWA manifest & shortcuts
├── worker.js                   # Cloudflare Worker (Static Assets + /api/* Workers AI & votes)
├── wrangler.toml               # Cloudflare Workers config ([assets] + [ai] binding)
├── serve_architect.py          # Local dev server & n8n Cloud 3D Demo Generator
├── extract_ventures.py         # Venture metadata extraction helper
├── demo_shell.html             # Base shell template for generated 3D venture demos
├── ventures.json               # Structured venture manifest
├── Demo/                       # Live standalone venture demos, images & Math Registry
│   ├── 2027/                   # 2027 Moonshots demos & local assets (e.g. MED-ARK WebP)
│   ├── mathematics/            # Breakthroughs in AI-Assisted Mathematics Global Registry
│   └── ...                     # Category-organized live demo pages
└── icons/                      # PWA & Apple Touch icons
```

---

## Local Development

### Option 1: Static + AI Demo Builder Server (Recommended)
Requires **Python 3.10+**:

```bash
python serve_architect.py
```

Open `http://127.0.0.1:8080` in your browser.  
`serve_architect.py` serves all static files and exposes `POST /__architect/generate` to build new category-dynamic 3D digital twin demos via n8n Cloud (saving backups into `Demo_backup/`).

### Option 2: Cloudflare Local Worker Preview
Requires **Node.js** and **Wrangler** to test both static assets and Workers AI `/api/*` endpoints locally:

```bash
npx wrangler dev
```

---

## Deployment (Cloudflare Workers + Static Assets)

This project is configured in `wrangler.toml` (`name = "project-x-architect"`) with `[assets] directory = "."` and `[ai] binding = "AI"`.

### Manual Deploy
```bash
npx wrangler deploy
```

### Automatic Deploy via GitHub (Workers Builds)
1. Push this repository (including `chunks/`, `Demo/`, and `icons/`) to GitHub.
2. In **Cloudflare Dashboard → Workers & Pages → `project-x-architect` → Settings → Build**, connect your GitHub repository and select your production branch (`main`).
3. Leave the **Build command** blank and keep the **Deploy command** as `npx wrangler deploy`.

Every push to `main` will automatically deploy updated static assets and `worker.js`.

---

## License & Notice

© 2026 **π × ARCHITECT** — DeepTech Portfolio & Interactive Research Showcase. All rights reserved unless otherwise noted inside individual sub-modules.