/* === TOY_STORE_JS_START === */
Object.assign(i18n.ge, {
  toy_title: "კურატორული ინვესტიციების & ფიზიკური ტექნიკის კოლექცია.",
  toy_desc: "საინჟინრო ხელოვნება, კინეტიკური სკულპტურები, ჭკვიანი სახლის მოწყობილობები და სამეცნიერო ექსპონატები — ადაპტირებული ყოველ თემაზე.",
  toy_stat_items: "შერჩეული პროდუქტი",
  toy_stat_rev: "წლიური პოტენციალი",
  toy_stat_tiers: "საინვესტიციო დონე",
  toy_stat_cats: "კოლექცია",
  toy_cat_all: "ყველა კოლექცია",
  toy_tier_all: "ყველა Tier",
  toy_search_ph: "მოძებნეთ პროდუქტი, კატეგორია, Tier...",
  toy_empty: "მითითებული ფილტრით პროდუქტი ვერ მოიძებნა.",
  toy_inspect: "დეტალურად",
  toy_score: "შეფასება",
  toy_cost: "თვითღირებულება",
  toy_price: "ფასი / შემოსავალი",
  toy_ltv: "LTV / მოდელი",
  toy_details: "ინჟინერიული & ბაზრის დეტალები",
  toy_description: "სრული აღწერა",
  toy_inquire: "ინვესტიცია / პილოტი",
  toy_copy_brief: "კოპირება",
  toy_copied: "დაკოპირდა!"
});

Object.assign(i18n.en, {
  toy_title: "Curated Physical Tech & Kinetic Investment Portfolio.",
  toy_desc: "Kinetic sculptures, smart-home hardware, botanical instruments, and museum-grade scientific exhibits — ranked by return potential.",
  toy_stat_items: "Acquisitions",
  toy_stat_rev: "Annual Revenue",
  toy_stat_tiers: "Investment Tiers",
  toy_stat_cats: "Collections",
  toy_cat_all: "All Collections",
  toy_tier_all: "All Tiers",
  toy_search_ph: "Search toys, categories, Tier S/A...",
  toy_empty: "No products matched your current filter.",
  toy_inspect: "Inspect",
  toy_score: "Score",
  toy_cost: "Unit Cost",
  toy_price: "Price / Revenue",
  toy_ltv: "LTV / Model",
  toy_details: "Engineering & Market Details",
  toy_description: "Full Description",
  toy_inquire: "Inquire / Pilot",
  toy_copy_brief: "Copy Brief",
  toy_copied: "Copied!"
});

const TOY_CATEGORY_META = {
  "Tech toys and gadgets": { ge: "ტექ-გაჯეტები", en: "Tech & Gadgets" },
  "Smart Home":            { ge: "ჭკვიანი სახლი", en: "Smart Home" },
  "Home Decor":            { ge: "ინტერიერის დეკორი", en: "Home Décor" },
  "Educational":           { ge: "საგანმანათლებლო", en: "Educational" },
  "Plants & Nature":       { ge: "ბოტანიკა", en: "Botanicals" },
  "SciToy":                { ge: "სამეცნიერო", en: "Scientific" }
};
const TOY_CATEGORY_ORDER = [
  "Tech toys and gadgets",
  "Smart Home",
  "Home Decor",
  "Educational",
  "Plants & Nature",
  "SciToy"
];

const TOY_PRODUCTS = [
  {
    "rank": 1,
    "name": "Meditation Sandscape",
    "tier": "S",
    "score": 10,
    "category": "Tech toys and gadgets",
    "description": "An exquisite autonomous kinetic sculpture that transforms meditation into art. Premium hardwood craftsmanship houses precision robotics that orchestrate eternal sand patterns—each session creating unique mandalas controlled via your executive device. Curated for corner offices and private sanctuaries where tranquility commands premium value.",
    "cost": "$360",
    "revenue": "$??/month",
    "ltv": "$??/year",
    "highlight": "Recurring revenue + simplest manufacturing",
    "details": "Unique in market with no direct competitors. Best for making BIG money through subscription model.",
    "imageUrl": "Demo/toyPgae/images/product_111.webp",
    "uid": 0
  },
  {
    "rank": 2,
    "name": "Kinetic Art",
    "tier": "S",
    "score": 10,
    "category": "Tech toys and gadgets",
    "description": "Museum-grade kinetic sculpture that translates acoustic energy into mesmerizing liquid architecture. Bespoke hardwood framing encloses patented ferrofluid choreography—a living artwork that responds to your environment, voice, or curated soundscapes. The definitive statement piece for collectors who demand innovation meets artisanship.",
    "cost": "$360",
    "revenue": "$??/month",
    "ltv": "$??/year",
    "highlight": "Recurring revenue + simplest manufacturing",
    "details": "Unique in market with no direct competitors. Best for making BIG money through subscription model.",
    "imageUrl": "Demo/toyPgae/images/product_222.webp",
    "uid": 1
  },
  {
    "rank": 3,
    "name": "Connected Woodworks Monthly Club",
    "tier": "S",
    "score": 10,
    "category": "Tech toys and gadgets",
    "description": "An exclusive members-only collection delivering premium IoT experiences monthly. Each delivery combines artisan woodcraft with cutting-edge smart technology—curated projects that elevate your living spaces while mastering emerging innovations. For the executive who values continuous refinement and technological sophistication.",
    "cost": "$8/kit",
    "revenue": "$29.99/month",
    "ltv": "$180-360/year",
    "highlight": "Recurring revenue + simplest manufacturing",
    "details": "Unique in market with no direct competitors. Best for making BIG money through subscription model.",
    "imageUrl": "Demo/toyPgae/images/product_1.webp",
    "uid": 2
  },
  {
    "rank": 4,
    "name": "EdgeLit World Map",
    "tier": "S",
    "score": 10,
    "category": "Home Decor",
    "description": "Illuminate your global achievements with this architectural world map featuring 300+ precision-edge LEDs. Hand-crafted from premium hardwood with laser-etched continental details, each territory glows to mark your journeys, conquests, or corporate expansions. A sophisticated chronicle of ambition for the globally-minded executive.",
    "cost": "$38-95",
    "revenue": "$179-499",
    "ltv": "Single purchase",
    "highlight": "300 LEDs + TikTok-friendly + influencer potential",
    "details": "Perfect for Airbnb décor, gifts, luxury wall art. Massive creator potential. Can go viral instantly.",
    "imageUrl": "Demo/toyPgae/images/product_2.webp",
    "uid": 3
  },
  {
    "rank": 5,
    "name": "RetroFlip Clock",
    "tier": "S",
    "score": 10,
    "category": "Tech toys and gadgets",
    "description": "Where timeless elegance meets mechanical precision. This handcrafted timepiece features authentic flip-card animation paired with custom wood cabinetry—each minute announced with the satisfying mechanics of a bygone era, elevated by contemporary design. The executive's choice for offices where heritage and innovation converge.",
    "cost": "$48",
    "revenue": "$179",
    "ltv": "Single purchase",
    "highlight": "Mechanical ASMR + memes + daily viral moments",
    "details": "Zero competition in wooden flip-clock niche. Guaranteed viral category leader.",
    "imageUrl": "Demo/toyPgae/images/product_3.webp",
    "uid": 4
  },
  {
    "rank": 6,
    "name": "FireFly Jar Swarm",
    "tier": "S",
    "score": 10,
    "category": "Home Decor",
    "description": "Capture ethereal magic with this set of six synchronized illumination vessels. Each handblown glass dome houses intelligent LED choreography that mimics nature's nocturnal ballet—creating ambient swarms that transform private spaces into enchanted landscapes. Sophisticated ambiance for luxury residences and boutique hospitality.",
    "cost": "$38",
    "revenue": "$149",
    "ltv": "Single purchase",
    "highlight": "Group behavior = WOW factor",
    "details": "Photogenic + very easy to mass produce. Fastest to sell 10,000 units.",
    "imageUrl": "Demo/toyPgae/images/product_4.webp",
    "uid": 5
  },
  {
    "rank": 7,
    "name": "Ultrasonic Levitation",
    "tier": "S",
    "score": 10,
    "category": "SciToy",
    "description": "Acoustic physics achieving the impossible. Precision-phased ultrasonic transducers create standing wave fields that suspend objects in mid-air through pure sound pressure—no magnets, no tricks, just advanced wave mechanics made visible. The ultimate demonstration piece for innovation labs and executive spaces that demand conversation-commanding presence.",
    "cost": "$68",
    "revenue": "$249",
    "ltv": "Single purchase",
    "highlight": "Mind-blowing acoustic demonstration",
    "details": "Uses standing sound waves to levitate objects. Extremely viral potential.",
    "imageUrl": "Demo/toyPgae/images/product_42.webp",
    "uid": 6
  },
  {
    "rank": 8,
    "name": "Kinetic Display",
    "tier": "S",
    "score": 10,
    "category": "SciToy",
    "description": "Electromagnetic choreography creating dimensional art. Hundreds of precision-controlled metal pins rise and fall in perfect synchronization, transforming digital data into tactile 3D sculptures—waves, portraits, animations all rendered in physical space. Museum-caliber kinetic installation for corporate lobbies and private collections demanding unparalleled visual impact.",
    "cost": "$85",
    "revenue": "$299",
    "ltv": "Single purchase",
    "highlight": "Ultra-premium kinetic art",
    "details": "Metal rods controlled by electromagnets create 3D displays. Extremely viral.",
    "imageUrl": "Demo/toyPgae/images/product_45.webp",
    "uid": 7
  },
  {
    "rank": 9,
    "name": "Magnetic Levitation",
    "tier": "S",
    "score": 9.5,
    "category": "SciToy",
    "description": "Defy convention with this electromagnetic levitation display platform. Precision-engineered magnetic suspension creates weightless product showcases or displays your most treasured objects in mid-air. Silent operation, exhibition-grade stability, and commanding presence make this essential for luxury retail environments and executive showrooms.",
    "cost": "$45",
    "revenue": "$189",
    "ltv": "Single purchase",
    "highlight": "High wow factor, perfect for viral content",
    "details": "Visually stunning, works great for product displays and demonstrations.",
    "imageUrl": "Demo/toyPgae/images/product_66.webp",
    "uid": 8
  },
  {
    "rank": 10,
    "name": "Electromagnetic Coil Accelerator",
    "tier": "A",
    "score": 9.5,
    "category": "SciToy",
    "description": "Witness electromagnetic physics in dramatic action. This precision coilgun demonstration harnesses sequential magnetic fields to accelerate projectiles with measurable force—a tangible display of electromagnetic induction principles. Engineered for technical demonstrations where theoretical physics demands visceral proof.",
    "cost": "$58",
    "revenue": "$199",
    "ltv": "Single purchase",
    "highlight": "High-tech physics demonstration",
    "details": "Shows electromagnetic induction and projectile acceleration principles.",
    "imageUrl": "Demo/toyPgae/images/product_34.webp",
    "uid": 9
  },
  {
    "rank": 11,
    "name": "LunaDream Lamp",
    "tier": "A",
    "score": 9.5,
    "category": "Smart Home",
    "description": "Your personal lunar companion, expertly crafted from premium materials with AI-powered sleep intelligence. This sophisticated bedside sentinel analyzes your circadian rhythms, curates ambient soundscapes, and whispers bedtime narratives tailored to your preferences. The ultimate sleep concierge for those who recognize rest as performance optimization.",
    "cost": "$32",
    "revenue": "$149",
    "ltv": "App upsell",
    "highlight": "High TikTok shareability",
    "details": "Sleep products sell extremely well. Moon watching you sleep concept. AI stories = recurring revenue.",
    "imageUrl": "Demo/toyPgae/images/product_5.webp",
    "uid": 10
  },
  {
    "rank": 12,
    "name": "PlantPal",
    "tier": "A",
    "score": 9.5,
    "category": "Plants & Nature",
    "description": "Biophilic design meets digital companionship in this intelligent planter system. Precision moisture sensors and LED expression panels give your botanical investments personality and voice—ensuring your greenery thrives while adding character to minimalist interiors. For the discerning plant enthusiast who expects technology to enhance nature, not replace it.",
    "cost": "$28",
    "revenue": "$119",
    "ltv": "Single purchase",
    "highlight": "Gen Z target + guaranteed viral",
    "details": "Plant niche is huge. Meme marketing engine potential.",
    "imageUrl": "Demo/toyPgae/images/product_6.webp",
    "uid": 11
  },
  {
    "rank": 13,
    "name": "Vortex Lamp",
    "tier": "A",
    "score": 9.5,
    "category": "SciToy",
    "description": "Fluid dynamics transformed into living illumination. Precision airflow engineering generates perpetual atmospheric vortices—mesmerizing tornado simulations that visualize turbulent flow patterns with hypnotic beauty. Premium materials and architectural lighting create an ambient centerpiece for sophisticated environments demanding both science and aesthetics.",
    "cost": "$48",
    "revenue": "$179",
    "ltv": "Single purchase",
    "highlight": "Beautiful fluid dynamics display",
    "details": "Creates mesmerizing vortex patterns. High visual appeal for viral content.",
    "imageUrl": "Demo/toyPgae/images/product_44.webp",
    "uid": 12
  },
  {
    "rank": 14,
    "name": "The Nebula Core",
    "tier": "A",
    "score": 9,
    "category": "SciToy",
    "description": "Premium dark-walnut woodcraft meets advanced ESP32 robotics in this stunning self-built kinetic art installation. Watch a wirelessly glowing orb float silently on a visible column of ultrasonic mist, locked in place by millimeter-precise PID stabilization. Command gravity via mobile app to sync levitation to your music's beat, or adjust hover height using touchless hand gestures. Experience the exclusive Zen Mode where sensors read your real-time heart rate and synchronize the ball's floating rhythm to your breathing. Far more than a model kit—this is a sophisticated, programmable display of code and mechanics that redefines luxury desk decor.",
    "cost": "$52",
    "revenue": "$179",
    "ltv": "Single purchase",
    "highlight": "Fascinating mechanical demonstration",
    "details": "The Nebula Core elevates the standard Bernoulli air-suspension experiment into a sophisticated, luxury IoT device. By integrating an ESP32 microcontroller with industrial-grade sensors and a mobile application, this device transforms a floating ball into an interactive display of physics, data, and biology. It features millimeter-precision stability via PID algorithms, wireless power transmission for a glowing sphere, atmospheric mist generation, and bio-metric feedback",
    "imageUrl": "Demo/toyPgae/images/product_555.webp",
    "uid": 13
  },
  {
    "rank": 15,
    "name": "Perpetual Machine Simulator",
    "tier": "A",
    "score": 9,
    "category": "SciToy",
    "description": "Engineering philosophy crystallized in kinetic sculpture. This perpetual motion demonstrator features precision bearings and balanced momentum transfer that appears to defy thermodynamics—a mesmerizing testament to energy conservation principles. Exhibition-quality construction makes this essential for executive spaces celebrating the intersection of science and art.",
    "cost": "$52",
    "revenue": "$179",
    "ltv": "Single purchase",
    "highlight": "Fascinating mechanical demonstration",
    "details": "Beautiful desktop sculpture that demonstrates energy conservation principles.",
    "imageUrl": "Demo/toyPgae/images/product_27.webp",
    "uid": 14
  },
  {
    "rank": 16,
    "name": "Deep Time - Time to Death of Sun",
    "tier": "A",
    "score": 9,
    "category": "SciToy",
    "description": "Contemplate cosmic timescales through precision horology. Astronomical gear ratios visualize the 5-billion-year countdown to solar extinction—each rotation representing epochs beyond human comprehension. A philosophical timepiece for visionaries and thought leaders who measure success against universal timelines, not quarterly earnings.",
    "cost": "$52",
    "revenue": "$189",
    "ltv": "Single purchase",
    "highlight": "Philosophical and scientific appeal",
    "details": "Gear ratios demonstrate astronomical time scales. Unique concept with viral potential.",
    "imageUrl": "Demo/toyPgae/images/product_51.webp",
    "uid": 15
  },
  {
    "rank": 17,
    "name": "Ball Balance on the Plane",
    "tier": "A",
    "score": 9,
    "category": "SciToy",
    "description": "Real-time control systems engineering made visible. This active balancing platform employs PID algorithms and precision servo motors to maintain sphere equilibrium on a dynamic plane—demonstrating the feedback control principles that govern everything from aerospace to industrial automation. Essential for technical demonstrations demanding hands-on systems engineering education.",
    "cost": "$42",
    "revenue": "$159",
    "ltv": "Single purchase",
    "highlight": "Engineering education tool",
    "details": "Demonstrates control systems and robotics principles in real-time.",
    "imageUrl": "Demo/toyPgae/images/product_30.webp",
    "uid": 16
  },
  {
    "rank": 18,
    "name": "Algorithmic String Art",
    "tier": "A",
    "score": 9,
    "category": "Home Decor",
    "description": "Computational geometry woven into physical reality. A single continuous thread, kilometers long, traverses thousands of anchor points to render photorealistic portraits and geometric abstractions. Driven by complex algorithms, this piece represents the convergence of digital code and analog craftsmanship—a sophisticated statement for interiors that value mathematical beauty.",
    "cost": "$45",
    "revenue": "$189",
    "ltv": "Single purchase",
    "highlight": "High perceived value + art niche",
    "details": "Generated by algorithm, woven by robot or hand. Unique aesthetic.",
    "imageUrl": "Demo/toyPgae/images/product_57.webp",
    "uid": 17
  },
  {
    "rank": 19,
    "name": "MoodMirror",
    "tier": "A",
    "score": 9,
    "category": "Smart Home",
    "description": "An AI-enhanced vanity experience housed in artisan hardwood framing. Advanced facial analysis delivers personalized affirmations, skincare insights, and emotional intelligence—transforming your daily routine into a moment of self-recognition. Sophisticated technology for those who view personal development as an investment, not indulgence.",
    "cost": "$38",
    "revenue": "$169",
    "ltv": "Single purchase",
    "highlight": "Strong viral hook",
    "details": "Perfect TikTok before-after mood detection content.",
    "imageUrl": "Demo/toyPgae/images/product_8.webp",
    "uid": 18
  },
  {
    "rank": 20,
    "name": "Modular Smart Home Command Center",
    "tier": "A",
    "score": 9,
    "category": "Smart Home",
    "description": "Your residence deserves unified command. This modular control architecture combines premium wood cabinetry with expandable smart home integration—climate, security, entertainment, all orchestrated from one elegant touchpoint. Each module seamlessly extends your domain's intelligence. The executive dashboard for sophisticated living environments.",
    "cost": "$79 base",
    "revenue": "$79 + modules",
    "ltv": "$15-20/module",
    "highlight": "Modular expansions = infinite revenue",
    "details": "Wood aesthetic + practical utility. Smart home market grows yearly.",
    "imageUrl": "Demo/toyPgae/images/product_9.webp",
    "uid": 19
  },
  {
    "rank": 21,
    "name": "Geometric Shadow Mapper",
    "tier": "A",
    "score": 9,
    "category": "SciToy",
    "description": "Topology and cartography unified through light. This precision instrument projects 3D geometric forms onto 2D planes—demonstrating how map projections inevitably distort reality. An elegant educational tool for spaces valuing the intersection of mathematics, geography, and visual design thinking.",
    "cost": "$35",
    "revenue": "$149",
    "ltv": "Single purchase",
    "highlight": "Mathematical art meets science",
    "details": "Projects sphere onto plane, demonstrates map projections and topology.",
    "imageUrl": "Demo/toyPgae/images/product_43.webp",
    "uid": 20
  },
  {
    "rank": 22,
    "name": "Double Pendulum Chaotic Spinner",
    "tier": "A",
    "score": 9,
    "category": "SciToy",
    "description": "Chaos theory made beautifully tangible. This double-pendulum system demonstrates deterministic unpredictability—identical launches yielding wildly different trajectories, visualizing how small variations cascade into chaos. Precision bearings and balanced construction create an elegant demonstration piece for those fascinated by complexity science and nonlinear dynamics.",
    "cost": "$32",
    "revenue": "$129",
    "ltv": "Single purchase",
    "highlight": "Chaos theory visualization",
    "details": "Beautiful demonstration of deterministic chaos and sensitive dependence.",
    "imageUrl": "Demo/toyPgae/images/product_46.webp",
    "uid": 21
  },
  {
    "rank": 23,
    "name": "Cube Balance",
    "tier": "B",
    "score": 8.5,
    "category": "SciToy",
    "description": "Gyroscopic engineering defying equilibrium expectations. This self-balancing cube employs precision reaction wheels and real-time control algorithms to maintain impossible poses on any corner or edge. A compelling demonstration of modern robotics principles—active stabilization made mesmerizing through elegant mechanical design.",
    "cost": "$35",
    "revenue": "$129",
    "ltv": "Single purchase",
    "highlight": "Mesmerizing physics demonstration",
    "details": "Great educational tool showing gyroscopic principles and balance.",
    "imageUrl": "Demo/toyPgae/images/product_25.webp",
    "uid": 22
  },
  {
    "rank": 24,
    "name": "Kinetic wave generator",
    "tier": "B",
    "score": 8.5,
    "category": "SciToy",
    "description": "Mathematical beauty rendered in perpetual motion. Precision-machined elements create flowing sine and cosine wave patterns—transforming abstract trigonometry into hypnotic visual poetry. An elegant teaching instrument for technical environments where mathematics deserves to be experienced, not merely calculated.",
    "cost": "$38",
    "revenue": "$139",
    "ltv": "Single purchase",
    "highlight": "STEM education excellence",
    "details": "Creates mesmerizing sine and cosine wave patterns, perfect for math education.",
    "imageUrl": "Demo/toyPgae/images/product_29.webp",
    "uid": 23
  },
  {
    "rank": 25,
    "name": "Relativity Watch/Wall Clock",
    "tier": "B",
    "score": 8.5,
    "category": "SciToy",
    "description": "Einstein's theory translated into functional artistry. Multiple clock faces display time at different relativistic velocities—visualizing how speed warps temporal perception. A conversation-commanding timepiece for intellectually curious spaces where physics serves as both education and elegant provocation.",
    "cost": "$45",
    "revenue": "$169",
    "ltv": "Single purchase",
    "highlight": "Unique physics-themed timepiece",
    "details": "Shows time at different relativistic speeds, great conversation starter.",
    "imageUrl": "Demo/toyPgae/images/product_36.webp",
    "uid": 24
  }
];

let activeToyCat = "all";
let activeToyTier = "all";
let toyQuery = "";
let filteredToyIndices = TOY_PRODUCTS.map((_, idx) => idx);
let currentOpenToyIdx = null;

window.__toyFallbackSvg = function (category, rank) {
  const label = escapeHtmlAttr(category || "TOY");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 360"><defs><linearGradient id="tg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#141e30"/><stop offset="100%" stop-color="#0b101b"/></linearGradient></defs><rect width="600" height="360" fill="url(#tg)"/><circle cx="300" cy="180" r="88" fill="none" stroke="#d4a024" stroke-opacity="0.45" stroke-width="2"/><circle cx="300" cy="180" r="52" fill="none" stroke="#38bdf8" stroke-opacity="0.35" stroke-width="1.5" stroke-dasharray="8 6"/><text x="28" y="42" fill="#f3c65f" fill-opacity="0.7" font-family="monospace" font-size="16" font-weight="700">Nº ${escapeHtmlAttr(rank)} // ${label.toUpperCase()}</text></svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
};

function getToyCatLabel(cat) {
  const meta = TOY_CATEGORY_META[cat];
  return meta ? (meta[currentLang] || meta.en) : cat;
}

function renderToyCategoryTabs() {
  const strip = document.getElementById("toyCatStrip");
  if (!strip) return;
  const counts = {};
  TOY_CATEGORY_ORDER.forEach(c => { counts[c] = 0; });
  TOY_PRODUCTS.forEach(p => { counts[p.category] = (counts[p.category] || 0) + 1; });

  let html = `<button type="button" class="filter-pill ${activeToyCat === "all" ? "active" : ""}" data-toy-cat="all"><span>${i18n[currentLang].toy_cat_all}</span><span class="count-badge">${TOY_PRODUCTS.length}</span></button>`;
  TOY_CATEGORY_ORDER.forEach(cat => {
    html += `<button type="button" class="filter-pill ${activeToyCat === cat ? "active" : ""}" data-toy-cat="${escapeHtmlAttr(cat)}"><span>${escapeHtmlAttr(getToyCatLabel(cat))}</span><span class="count-badge">${counts[cat] || 0}</span></button>`;
  });
  strip.innerHTML = html;

  strip.querySelectorAll("[data-toy-cat]").forEach(btn => {
    btn.addEventListener("click", () => {
      activeToyCat = btn.getAttribute("data-toy-cat") || "all";
      renderToyCategoryTabs();
      renderToyCatalog();
    });
  });
}

function renderToyCatalog() {
  const grid = document.getElementById("toyGrid");
  const metricEl = document.getElementById("toyMetricCount");
  if (metricEl) metricEl.textContent = String(TOY_PRODUCTS.length);
  if (!grid) return;

  const q = toyQuery.toLowerCase().trim();
  const matched = [];
  TOY_PRODUCTS.forEach((p, idx) => {
    if (activeToyCat !== "all" && p.category !== activeToyCat) return;
    if (activeToyTier !== "all" && p.tier !== activeToyTier) return;
    if (q) {
      const hay = `${p.rank} ${p.name} ${p.category} ${p.tier} ${p.highlight} ${p.details} ${p.description} ${p.revenue}`.toLowerCase();
      if (!hay.includes(q)) return;
    }
    matched.push({ p, idx });
  });

  filteredToyIndices = matched.map(item => item.idx);

  if (!matched.length) {
    grid.innerHTML = `
      <div class="surface-card empty-state" style="grid-column: 1 / -1;">
        <i class="fa-solid fa-magnifying-glass"></i>
        <p style="color: var(--text-muted);">${i18n[currentLang].toy_empty}</p>
        <button type="button" class="btn-secondary" onclick="resetToyFilters()">${i18n[currentLang].cap_reset}</button>
      </div>`;
    return;
  }

  const lblCost = i18n[currentLang].toy_cost || "Cost";
  const lblPrice = i18n[currentLang].toy_price || "Price";
  const lblLtv = i18n[currentLang].toy_ltv || "LTV";
  const lblInspect = i18n[currentLang].toy_inspect || "Inspect";

  grid.innerHTML = matched.map(({ p, idx }) => {
    const tierLow = String(p.tier || "b").toLowerCase();
    const isTierS = tierLow === "s";
    const safeName = escapeHtmlAttr(p.name);
    const safeCat = escapeHtmlAttr(p.category);
    const safeImg = escapeHtmlAttr(p.imageUrl);
    const isMagLev = p.name === "Magnetic Levitation";
    const magLevBtn = isMagLev ? `<button type="button" class="toy-maglev-btn" onclick="event.stopPropagation(); window.open('Demo/MagLev/index.html', '_blank', 'noopener')" onkeydown="event.stopPropagation();"><i class="fa-solid fa-magnet"></i> MagLev Demo</button>` : "";
    return `
      <article role="button" tabindex="0" class="surface-card interactive toy-card ${isTierS ? "is-tier-s" : ""}" onclick="openToyModal(${idx})" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();openToyModal(${idx});}">
        <div class="toy-card-media">
          <img src="${safeImg}" alt="${safeName}" loading="lazy" decoding="async" onerror="this.onerror=null;this.src=window.__toyFallbackSvg('${safeCat}','${p.rank}');" />
          <span class="toy-rank-pill">Nº ${p.rank}</span>
          <span class="toy-tier-badge tier-${tierLow}">Tier ${escapeHtmlAttr(p.tier)}</span>
        </div>
        <div class="toy-card-body">
          <div class="toy-card-meta">
            <span class="tag-chip">${escapeHtmlAttr(getToyCatLabel(p.category))}</span>
            <span class="toy-score-pill">◆ ${p.score}/10</span>
          </div>
          <h3 class="toy-card-title">${safeName}</h3>
          <p class="toy-card-desc">${escapeHtmlAttr(p.description)}</p>
          <div class="deal-ledger toy-ledger">
            <div class="deal-cell"><span class="deal-k">${lblCost}</span><span class="deal-v">${escapeHtmlAttr(p.cost)}</span></div>
            <div class="deal-cell is-ticket"><span class="deal-k">${lblPrice}</span><span class="deal-v">${escapeHtmlAttr(p.revenue)}</span></div>
            <div class="deal-cell"><span class="deal-k">${lblLtv}</span><span class="deal-v">${escapeHtmlAttr(p.ltv)}</span></div>
          </div>
          <div class="toy-card-foot">
            <span class="toy-highlight-hint">${escapeHtmlAttr(p.highlight)}</span>
            ${magLevBtn}
            <span class="foot-brief"><span>${lblInspect}</span><i class="fa-solid fa-arrow-right"></i></span>
          </div>
        </div>
      </article>`;
  }).join("");
}

function resetToyFilters() {
  activeToyCat = "all";
  activeToyTier = "all";
  toyQuery = "";
  const searchEl = document.getElementById("toySearch");
  const clearEl = document.getElementById("toySearchClear");
  if (searchEl) searchEl.value = "";
  if (clearEl) clearEl.classList.remove("visible");
  document.querySelectorAll("#toyTierStrip .filter-pill").forEach(b => b.classList.toggle("active", b.getAttribute("data-toy-tier") === "all"));
  renderToyCategoryTabs();
  renderToyCatalog();
}

function openToyModal(idx) {
  const modal = document.getElementById("toyModal");
  const p = TOY_PRODUCTS[idx];
  if (!modal || !p) return;
  currentOpenToyIdx = idx;

  const tierMap = { S: "rnd", A: "prototype", B: "active", C: "concept", D: "concept" };
  const tierPill = document.getElementById("toyModalTierPill");
  if (tierPill) {
    tierPill.className = `status-pill ${tierMap[p.tier] || "prototype"}`;
    tierPill.textContent = `Tier ${p.tier}`;
  }

  const catChip = document.getElementById("toyModalCatChip");
  const rankChip = document.getElementById("toyModalRankChip");
  const scoreChip = document.getElementById("toyModalScoreChip");
  if (catChip) catChip.textContent = getToyCatLabel(p.category);
  if (rankChip) rankChip.textContent = `Nº ${p.rank}`;
  if (scoreChip) scoreChip.textContent = `◆ ${p.score}/10`;

  document.getElementById("toyModalTitle").textContent = p.name;
  document.getElementById("toyModalPrice").textContent = p.revenue;
  document.getElementById("toyModalCost").textContent = p.cost;
  document.getElementById("toyModalLtv").textContent = p.ltv;
  document.getElementById("toyModalScoreVal").textContent = `${p.score} / 10`;
  document.getElementById("toyModalHighlight").textContent = p.highlight;
  document.getElementById("toyModalDetails").textContent = p.details;
  document.getElementById("toyModalDesc").textContent = p.description;

  const imgEl = document.getElementById("toyModalImg");
  if (imgEl) {
    imgEl.alt = p.name;
    imgEl.onerror = function () {
      this.onerror = null;
      this.src = window.__toyFallbackSvg(p.category, p.rank);
    };
    imgEl.src = p.imageUrl;
  }

  const list = filteredToyIndices.length ? filteredToyIndices : TOY_PRODUCTS.map((_, i) => i);
  const pos = Math.max(0, list.indexOf(idx));
  const prevBtn = document.getElementById("toyModalPrevBtn");
  const nextBtn = document.getElementById("toyModalNextBtn");
  if (prevBtn && nextBtn) {
    prevBtn.disabled = list.length <= 1;
    nextBtn.disabled = list.length <= 1;
    prevBtn.onclick = () => openToyModal(list[(pos - 1 + list.length) % list.length]);
    nextBtn.onclick = () => openToyModal(list[(pos + 1) % list.length]);
  }

  const copyBtn = document.getElementById("toyModalCopyBtn");
  if (copyBtn) {
    const cSpan = copyBtn.querySelector("span");
    if (cSpan) cSpan.textContent = i18n[currentLang].toy_copy_brief || "Copy Brief";
    copyBtn.onclick = () => {
      const txt = `Nº ${p.rank} — ${p.name} (Tier ${p.tier}, Score ${p.score}/10)\nPrice: ${p.revenue} | Cost: ${p.cost} | LTV: ${p.ltv}\nHighlight: ${p.highlight}\n${p.details}\n${p.description}`;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).catch(() => {});
      }
      if (cSpan) {
        cSpan.textContent = i18n[currentLang].toy_copied || "Copied!";
        setTimeout(() => {
          cSpan.textContent = i18n[currentLang].toy_copy_brief || "Copy Brief";
        }, 1600);
      }
    };
  }

  const inquireBtn = document.getElementById("toyModalInquireBtn");
  let magLevModalBtn = document.getElementById("toyModalMagLevBtn");
  if (!magLevModalBtn && inquireBtn && inquireBtn.parentElement) {
    magLevModalBtn = document.createElement("button");
    magLevModalBtn.type = "button";
    magLevModalBtn.id = "toyModalMagLevBtn";
    magLevModalBtn.className = "btn-secondary modal-btn";
    magLevModalBtn.style.borderColor = "var(--border-accent)";
    magLevModalBtn.style.color = "var(--gold)";
    magLevModalBtn.innerHTML = '<i class="fa-solid fa-magnet"></i><span>MagLev Demo</span>';
    inquireBtn.parentElement.insertBefore(magLevModalBtn, inquireBtn);
  }
  if (magLevModalBtn) {
    const isMagLev = p.name === "Magnetic Levitation";
    magLevModalBtn.style.display = isMagLev ? "inline-flex" : "none";
    magLevModalBtn.onclick = isMagLev ? () => window.open("Demo/MagLev/index.html", "_blank") : null;
  }
  if (inquireBtn) {
    inquireBtn.onclick = () => {
      closeToyModal();
      const ctxEl = document.getElementById("investorContextPill");
      if (ctxEl) {
        const lbl = currentLang === "ge" ? "არჩეული პროდუქტი" : "Selected Product";
        ctxEl.textContent = `${lbl}: Nº ${p.rank} — ${p.name} (${p.revenue})`;
        ctxEl.classList.add("visible");
      }
      openInvestorModal();
    };
  }

  modal.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeToyModal() {
  const modal = document.getElementById("toyModal");
  currentOpenToyIdx = null;
  if (modal) modal.classList.remove("open");
  document.body.style.overflow = "";
}

window.__onDomReady( () => {
  document.querySelectorAll("#toyTierStrip .filter-pill").forEach(btn => {
    btn.addEventListener("click", () => {
      activeToyTier = btn.getAttribute("data-toy-tier") || "all";
      document.querySelectorAll("#toyTierStrip .filter-pill").forEach(b => b.classList.toggle("active", b === btn));
      renderToyCatalog();
    });
  });

  const toySearch = document.getElementById("toySearch");
  const toyClear = document.getElementById("toySearchClear");
  if (toySearch && toyClear) {
    toySearch.addEventListener("input", () => {
      toyQuery = toySearch.value;
      toyClear.classList.toggle("visible", toyQuery.trim().length > 0);
      renderToyCatalog();
    });
    toyClear.addEventListener("click", () => {
      toyQuery = "";
      toySearch.value = "";
      toyClear.classList.remove("visible");
      renderToyCatalog();
      toySearch.focus();
    });
  }

  const toyModal = document.getElementById("toyModal");
  document.getElementById("toyModalClose")?.addEventListener("click", closeToyModal);
  toyModal?.addEventListener("click", e => { if (e.target === toyModal) closeToyModal(); });

  const toyGridEl = document.getElementById("toyGrid");
  if (toyGridEl) {
    let spotRaf = null;
    let spotCard = null;
    let spotX = 0, spotY = 0;
    toyGridEl.addEventListener("pointermove", e => {
      if (e.pointerType !== "mouse") return;
      const card = e.target.closest(".toy-card");
      if (!card) return;
      spotCard = card;
      spotX = e.clientX;
      spotY = e.clientY;
      if (spotRaf !== null) return;
      spotRaf = requestAnimationFrame(() => {
        spotRaf = null;
        if (!spotCard) return;
        const r = spotCard.getBoundingClientRect();
        spotCard.style.setProperty("--mx", `${spotX - r.left}px`);
        spotCard.style.setProperty("--my", `${spotY - r.top}px`);
      });
    }, { passive: true });
  }
});
/* === TOY_STORE_JS_END === */
window.__toyChunkLoaded = true;
