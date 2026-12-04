# π × ARCHITECT // Venture #06: VINE MIND — Chkhaveri Vineyard Intelligence
<!-- Target: Demo/AgTech/06-vine-mind-chkhaveri-vineyard.html -->

```markdown
# CODING PROMPT — Standalone Single-File HTML Venture Demo

You are to create a **complete, polished, production-like single-file HTML demo** for a flagship AgTech venture concept.  
This must be a **self-contained HTML document** with embedded CSS and JavaScript only — **no backend, no external build tools, no frameworks**.

---

## 1) Project Identity

- **ID:** #06
- **Category:** AgTech (`agtech`)
- **Accent Color:** `#10b981`
- **Status:** Active Flagship / **აქტიური ფლაგმანი**
- **Target Path:** `Demo/AgTech/06-vine-mind-chkhaveri-vineyard.html`

### Titles
- **KA:** **VINE MIND — ჩხავერის ვენახის ინტელექტი**
- **EN:** **VINE MIND — Chkhaveri Vineyard Intelligence**

### Summary
- **KA:** ფლაგმანური ზუსტი აგროტექნოლოგიური პლატფორმა 5–6 ჰექტარი ვენახისთვის: მიკროკლიმატის ტელემეტრია, დრონით გადაღება და 4D ციფრული ტყუპი.
- **EN:** Flagship precision-agriculture platform for a 5–6 hectare vineyard integrating microclimate telemetry, drone mapping, and a 4D digital twin.

### Detail
- **KA:** ვენახის მოცულობა: ~5,000 ჩხავერი, 4,000 ცოლიკოური, 1,000 ციცქა. სრული არქიტექტურა, LoRa ტოპოლოგია, BOM და 3D ციფრული ტყუპის ვიზუალიზაცია.
- **EN:** Scope: ~5,000 mature Chkhaveri, 4,000 Tsolikouri, 1,000 Tsitska. End-to-end architecture, LoRa topology, BOM, and interactive 3D digital twin.

### Tags
```json
["Chkhaveri Guria","~10,000 Vines","ESP32 / LoRa","Drone 3D Mapping","4D Digital Twin"]
```

---

## 2) Core Objective

Build a visually premium, interactive venture demo that feels like a **real operating intelligence platform** for a vineyard.

The page must combine:
- a **hero product narrative**
- **live telemetry visualizations**
- a **domain-specific high-DPI canvas simulation**
- **interactive controls**
- **architecture diagrams**
- **BOM / implementation sections**
- a **4D digital twin visualization**
- **instant bilingual switching** between **KA** and **EN**

The experience should be:
- cinematic, elegant, and technical
- responsive on desktop and tablet
- still functional on mobile with graceful simplification
- fully self-contained in one HTML file

---

## 3) Hard Requirements

### 3.1 Single File Only
- Deliver a **single standalone HTML file**
- Include all CSS and JS inline
- No external JS libraries
- No backend, API calls, or server dependencies
- No framework usage

### 3.2 Language Toggle
Implement an instant **KA / EN** toggle that:
- switches **all visible text**
- preserves layout
- uses clean UTF-8 Georgian **მხედრული**
- updates:
  - headings
  - labels
  - buttons
  - cards
  - tooltips
  - captions
  - section content
  - accessibility labels where relevant

### 3.3 Design System
Use this visual direction:
- **Obsidian theme:** `#07080c`
- **Glassmorphism:** `backdrop-filter: blur(18px) saturate(145%)`
- **Gold highlights:** `#d4a024` and `#f3c65f`
- **Category accent:** `#10b981`
- Add subtle deep-space / premium tech ambience
- Use luminous borders, soft shadows, and restrained gradients

### 3.4 Typography
Load and use Google Fonts:
- **Noto Sans Georgian**
- **Noto Serif Georgian**
- **Cinzel**
- **JetBrains Mono**

Typography guidance:
- Use `Cinzel` for hero title / luxury headings
- Use `Noto Sans Georgian` for UI and body copy
- Use `Noto Serif Georgian` selectively for editorial emphasis
- Use `JetBrains Mono` for telemetry, metrics, BOM, and code-like labels

### 3.5 Interactive Canvas Simulation
Create a domain-specific **high-DPI `<canvas>` simulation** with:
- `requestAnimationFrame`
- crisp rendering on retina/high-DPI displays
- vineyard-style visualization tied to telemetry

The canvas should represent:
- vineyard blocks / rows / nodes / weather influence
- telemetry changes over time
- a **4D effect**: time-based evolution + interactive controls
- optional microclimate overlays, drone scan traces, or spatial clusters

### 3.6 Controls
Include at least **4 working controls**, preferably more. Required control types:
- sliders
- presets
- play/pause
- reset

Recommended control set:
- **Time of day / season slider**
- **Irrigation intensity slider**
- **Wind / microclimate variability slider**
- **Drone scan altitude or scan density slider**
- **Preset selector** (e.g., Spring, Summer, Harvest, Storm Watch)
- **Play/Pause button**
- **Reset button**

These controls must:
- update simulation state immediately
- change telemetry values
- affect canvas rendering
- be clearly labeled in both languages

### 3.7 Live Telemetry Readouts
Show live readouts in the UI, such as:
- soil moisture
- canopy humidity
- leaf temperature
- wind speed
- disease pressure index
- irrigation recommendation
- NDVI-like health index
- sensor packet uptime / latency
- drone coverage percent
- zone alert status

These can be simulated, but they must **feel realistic**, react to controls, and update continuously.

---

## 4) Product Narrative Expectations

This demo should feel like a **serious flagship agriculture intelligence dashboard** for a premium vineyard in Guria.

It should convey:
- vineyard scale and operational sophistication
- sensor-first management
- microclimate optimization
- drone mapping and spatial analytics
- 4D digital twin monitoring
- executive-grade decision support

The user should get the sense that this is a complete platform for:
- vineyard intelligence
- precision irrigation
- disease risk forecasting
- remote monitoring
- drone-assisted survey planning
- digital twin decision-making

---

## 5) Required Page Structure

Create a structured landing/dashboard layout with the following sections.

### 5.1 Hero Section
Include:
- product name in large type
- bilingual subtitle / summary
- status pill: **Active Flagship / აქტიური ფლაგმანი**
- compact tag chips
- strong visual hierarchy
- short “mission statement” copy
- a hero KPI strip

Suggested KPI examples:
- monitored vines
- hectares covered
- active sensor nodes
- drone scan readiness
- irrigation efficiency
- anomaly detection score

### 5.2 System Overview
A section describing:
- platform purpose
- vineyard scale
- sensor layers
- drone mapping
- analytics stack
- digital twin concept

Use a combination of cards, diagram blocks, and concise bilingual copy.

### 5.3 Interactive Telemetry Console
This is where the canvas simulation and controls live.

Include:
- main canvas viewport
- play/pause
- reset
- presets
- sliders
- telemetry cards
- small live trend indicators

### 5.4 Architecture / Topology
Show a visually appealing architecture diagram with:
- edge sensors
- LoRa nodes
- gateway
- edge compute / ESP32
- drone mapping input
- analytics layer
- dashboard output
- digital twin layer

It should resemble a clean system stack / network topology diagram.

### 5.5 BOM / Implementation Section
Include a realistic bill of materials table or cards with items such as:
- ESP32 nodes
- LoRa gateways
- soil moisture sensors
- temp/humidity sensors
- solar power units
- drone mapping service
- edge enclosures
- relay/actuation modules
- gateway power backup

This section should be concise but believable.

### 5.6 4D Digital Twin
Include a visually rich section explaining and previewing:
- spatial blocks or zones
- row clustering
- health gradient
- time progression
- drone overlay path
- temporal change

This can be represented by:
- a secondary canvas
- SVG-like visualization
- CSS grid map
- animated chart/network hybrid

### 5.7 Footer / Venture Metadata
Include:
- project ID
- category
- path
- tags
- language toggle reminder
- copyright/placeholder line if needed

---

## 6) Visual Style Requirements

### Background
Use an obsidian-black base:
- `#07080c`
- layered gradients
- subtle noise or starfield-like micro texture if desired
- faint green/gold glow accents

### Glass Panels
Use premium glass panels with:
- translucent backgrounds
- borders with low-opacity strokes
- `backdrop-filter: blur(18px) saturate(145%)`
- rounded corners
- soft inner highlights

### Color Use
- **Primary accent:** `#10b981`
- **Gold accent:** `#d4a024`
- **Warm highlight:** `#f3c65f`
- Text should be crisp and legible
- Use gradients sparingly and purposefully

### Motion
- smooth fades, float, drift, and pulse effects
- avoid excessive motion overload
- respect accessibility and keep transitions subtle
- the canvas animation should be the main moving element

---

## 7) Data + Simulation Behavior

The simulation must feel dynamic and domain-specific. Use deterministic or semi-random math for:

- day/night cycles
- seasonal shifts
- moisture fluctuation
- irrigation response
- wind gusts
- disease risk pressure
- sensor drift
- drone scan update cycles
- zone stress distribution
- health scoring across vineyard blocks

The system should show cause/effect:
- higher irrigation raises moisture
- heat increases leaf stress
- wind affects variability
- preset changes alter baseline conditions
- play/pause stops or resumes updates
- reset restores defaults

Keep the simulation realistic but stylized.

---

## 8) Language System Requirements

Implement a robust bilingual text system.

### Must include:
- a global locale state: `ka` and `en`
- a single toggle control
- text dictionary or structured content map
- dynamic replacement for all visible copy

### Notes:
- Use actual Georgian text, not transliteration.
- Ensure UI does not break with longer Georgian strings.
- Preserve numeric formatting and units sensibly.
- Update button labels, headers, alt text, and accessibility labels.

---

## 9) Accessibility and Quality Requirements

The demo should be high quality and accessible:
- semantic HTML structure
- readable contrast
- keyboard-accessible controls
- clear focus states
- aria labels where useful
- responsive layout
- no text overflow on standard desktop widths
- mobile-friendly stacking behavior

---

## 10) Implementation Guidance

Use plain vanilla HTML/CSS/JS.

### Suggested JS architecture:
- `state` object for locale, sim parameters, selected preset, animation running state
- `dictionary` object for bilingual content
- `render()` function for UI text updates
- `updateSimulation(dt)` for dynamic values
- `drawCanvas()` for main visual loop
- `resizeCanvas()` for high-DPI support
- event listeners for controls and language toggle

### Suggested performance approach:
- use `requestAnimationFrame`
- keep canvas drawing efficient
- avoid excessive DOM writes
- throttle expensive calculations if needed
- support retina scaling properly

### Data visualization suggestions:
- sparklines
- radial KPI rings
- trend lines
- zone heat map
- timeline markers
- small animated bars

---

## 11) Content Requirements

Include content that reflects the vineyard scope:
- ~5,000 Chkhaveri
- 4,000 Tsolikouri
- 1,000 Tsitska
- total around ~10,000 vines

Mention:
- Guria context
- 5–6 hectare operation
- precision agriculture
- LoRa topology
- sensor network
- drone mapping
- 4D twin intelligence

The copy should sound like a real venture product page, not a generic template.

---

## 12) Suggested UI Copy Themes

Use messaging around:
- “microclimate intelligence”
- “field-level decision support”
- “sensor-to-strategy pipeline”
- “vine health under continuous observation”
- “drone-derived spatial awareness”
- “digital twin for operational foresight”

Keep it elegant, technically credible, and investor/demo friendly.

---

## 13) Deliverable Expectations

The final output should be a **single complete HTML file** containing:
- all markup
- all styling
- all scripting
- the bilingual content system
- the interactive canvas simulation
- the controls
- the telemetry cards
- the architecture and BOM sections
- the digital twin visualization
- a polished footer

The result should look and feel like a **flagship venture demo** worthy of a premium presentation.

---

## 14) Final Build Quality Checklist

Before finishing, ensure:
- [ ] single HTML file only
- [ ] KA/EN toggle works instantly
- [ ] all text switches cleanly
- [ ] high-DPI canvas renders sharply
- [ ] at least 4 controls work
- [ ] play/pause works
- [ ] reset works
- [ ] preset changes affect simulation
- [ ] live telemetry updates
- [ ] glassmorphism and obsidian theme are present
- [ ] gold + green accents are used tastefully
- [ ] fonts are loaded and applied correctly
- [ ] the layout is responsive
- [ ] the page feels premium, technical, and vineyard-specific

---

## 15) Build Instruction

Now generate the complete standalone HTML file for:

**VINE MIND — ჩხავერის ვენახის ინტელექტი**  
**VINE MIND — Chkhaveri Vineyard Intelligence**

Make it visually striking, technically believable, bilingual, and fully interactive.
```
