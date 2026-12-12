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
    "name": {
      "ge": "3D სარკისებრი ჭა — AI ოპტიკური პორტალი",
      "en": "3D Mirror Well — Smart AI Optical Portal"
    },
    "tier": "S",
    "score": 10,
    "category": "Smart Home",
    "description": {
      "ge": "ვირუსული AI-ინტეგრირებული ოპტიკური სკულპტურა და მოდულური სარკისებრი პორტალი — 70/30 აკრილის ან 70/11 სტელს-მინის კამერა 3D აგურის უსასრულო გვირაბითა და ESP32-S3 ჭკვიანი ბირთვით. ააგეთ წრიული, კვადრატული ან ჰექსაგონალური ფორმები, მართეთ COB განათება AI განწყობის სცენებით, მუსიკითა და მოძრაობის რადარით. მოჰყვება ცოცხალი 3D Ray-Traced ოპტიკური და მექანიკური სტუდია + Dual BOM მასშტაბირებისთვის.",
      "en": "Viral AI-powered optical abyss sculpture turning ordinary walls, ceilings, or tables into an infinite glowing portal. Built with 70/30 cast acrylic or 70/11 stealth glass, textured 3D brick cavity walls, and an ESP32-S3 smart core that syncs COB spectra to AI mood prompts, room acoustics, and proximity radar. Design modular Circle, Square, or Tessellated Hexagon shapes engineered for 1M+ flat-pack & pre-built scale via the integrated 3D Ray-Traced Optical Studio & Dual BOM."
    },
    "cost": {
      "ge": "$38 (მასობრივი) / $118 DIY",
      "en": "$38 (Scale) / $118 DIY"
    },
    "revenue": {
      "ge": "$149–$299 + $4.99/თვე AI",
      "en": "$149–$299 + $4.99/mo AI"
    },
    "ltv": {
      "ge": "ჰარდვეარი + AI სცენები + ფილები",
      "en": "Hardware + AI Scenes + Tile Packs"
    },
    "highlight": {
      "ge": "ვირუსული 70/11 ეფექტი + ფორმები + AI სინქი",
      "en": "Viral 70/11 Reveal + Modular Shapes + AI"
    },
    "details": {
      "ge": "შექმნილია 1M+ ერთეულის მასობრივი გაყიდვებისთვის: გამორთულზე 70/11 სტელს-მინა ელეგანტურ შავ სარკეს ჰგავს, მიახლოებისას კი 1.1მ+ სიღრმის უსასრულო ჭად იშლება. მოდულური ფორმები (წრე, კვადრატი, ჰექსაგონი) + ცოცხალი 3D ფიზიკის სტუდია (Kirchhoff-Love დრეკა, თერმული გაფართოება, Ray-Tracing) და მზა AliExpress/Temu Dual BOM.",
      "en": "Engineered for 1M+ unit mass-market virality: 70/11 stealth glass looks like a sleek black mirror when idle, then ignites into a 1.1m+ multi-bounce optical abyss on radar wake. Supports DIY flat-pack or smart modular Circle, Square, and Hexagonal tile packs with live 3D Ray-Traced cavity physics, Kirchhoff-Love mechanics, and full Dual BOM."
    },
    "imageUrl": "Demo/toyPgae/images/mirrorwell-studio.svg",
    "demoUrl": "Demo/toyPgae/mirrorwell.html",
    "demoLabel": {
      "ge": "3D სტუდია",
      "en": "3D Studio"
    },
    "demoIcon": "fa-solid fa-cube",
    "uid": 25
  },
  {
    "rank": 2,
    "name": {
      "ge": "PianoAI — „ლასტოჩკა“ 3D ინტერაქტიული პიანინო",
      "en": "PianoAI — Lastochka 3D Interactive PianoMaster"
    },
    "tier": "S",
    "score": 10,
    "category": "Educational",
    "description": {
      "ge": "ვინტაჟური პიანინოს („ლასტოჩკა“) ინტერაქტიული 3D რეკონსტრუქცია და ცოცხალი Web Audio სინთეზატორი. გახსენით კორპუსის პანელები (კლავიატურის სახურავი, ზედა ხუფი, წინა ფარები და პიუპიტრი), დააკვირდით 88 კლავიშისა და ჩაქუჩების მოძრაობას რეალურ დროში, დაუკარით 3D-ში მაუსით ან კლავიატურით (A–L / W–P, ოქტავა Z/X), გამოიყენეთ 3 პედალი და ჩართეთ კლასიკური რეპერტუარის ავტო-დაკვრა.",
      "en": "Interactive 3D reconstruction and Web Audio synthesizer of a Soviet-style Lastochka upright piano. Remove cabinet panels to inspect the harp, tuning pins, hammers, and dampers in real time; play all 88 keys via 3D click/drag or computer keyboard (A–L / W–P, Z/X octave shift); engage Soft, Muffler Felt Rail, and Sustain pedals; switch between Walnut and Ebony finishes; or launch mechanical Repertoire Auto-Play (Tchaikovsky, Sviridov, Beethoven)."
    },
    "cost": {
      "ge": "$45 (LED/სენსორული პანელი)",
      "en": "$45 (Smart Keybar)"
    },
    "revenue": {
      "ge": "$149 + $9.99/თვე Tutor",
      "en": "$149 + $9.99/mo Tutor"
    },
    "ltv": {
      "ge": "ჰარდვეარი + AI გაკვეთილები",
      "en": "Hardware + AI Lessons"
    },
    "highlight": {
      "ge": "88-კლავიშიანი 3D მექანიკა + Live აუდიო",
      "en": "88-Key 3D Action + Live Audio Synth"
    },
    "details": {
      "ge": "სრული 88-კლავიშიანი დაკვრადი 3D პიანინო: რეალური ჩაქუჩების დარტყმა და დემპფერების მექანიკა, 6 კამერის რაკურსი, კაკლის და შავი ლაკის ტექსტურები, მუსიკალური პიესების ავტო-დაკვრა ტემპის რეგულირებით და EN/RU ინტერფეისი.",
      "en": "Full 88-key playable 3D upright piano with live hammer strike physics, damper/muffler-rail kinematics, 6 inspection camera presets, Web Audio vintage synthesis, tempo-adjustable repertoire auto-play, and EN/RU interface."
    },
    "imageUrl": "Demo/toyPgae/images/piano-master.svg",
    "demoUrl": "Demo/toyPgae/PIanoAI/PianoMaster.html",
    "demoLabel": {
      "ge": "3D პიანინო",
      "en": "3D Piano Studio"
    },
    "demoIcon": "fa-solid fa-music",
    "uid": 26
  },
  {
    "rank": 3,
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
    "demoUrl": "Demo/toyPgae/meditation-sandscape.html",
    "demoLabel": {
      "ge": "ლაივ დემო",
      "en": "Sandscape Demo"
    },
    "demoIcon": "fa-solid fa-spa",
    "uid": 0
  },
  {
    "rank": 4,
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
    "uid": 8,
    "demoUrl": "Demo/MagLev/index.html",
    "demoLabel": "MagLev Demo",
    "demoIcon": "fa-solid fa-magnet"
  },
  {
    "rank": 5,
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
    "rank": 6,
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
    "rank": 7,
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
    "rank": 8,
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
    "rank": 9,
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

function toyPickText(v) {
  if (v && typeof v === "object") return v[currentLang] || v.en || v.ge || "";
  return v == null ? "" : String(v);
}

function toySearchText(v) {
  if (v && typeof v === "object") return `${v.ge || ""} ${v.en || ""}`;
  return v == null ? "" : String(v);
}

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
      const hay = `${p.rank} ${toySearchText(p.name)} ${p.category} ${toySearchText(TOY_CATEGORY_META[p.category])} ${p.tier} ${toySearchText(p.highlight)} ${toySearchText(p.details)} ${toySearchText(p.description)} ${toySearchText(p.revenue)}`.toLowerCase();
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
    const pName = toyPickText(p.name);
    const safeName = escapeHtmlAttr(pName);
    const safeCat = escapeHtmlAttr(p.category);
    const safeImg = escapeHtmlAttr(p.imageUrl);
    const demoUrl = p.demoUrl || (pName === "Magnetic Levitation" ? "Demo/MagLev/index.html" : "");
    const demoLabel = p.demoLabel ? toyPickText(p.demoLabel) : (pName === "Magnetic Levitation" ? "MagLev Demo" : (i18n[currentLang]?.pr_live_demo || "Live Demo"));
    const demoIcon = p.demoIcon || (pName === "Magnetic Levitation" ? "fa-solid fa-magnet" : "fa-solid fa-cube");
    const safeDemoUrl = escapeHtmlAttr(demoUrl).replace(/'/g, "\\'");
    const demoBtn = demoUrl
      ? `<button type="button" class="toy-maglev-btn" onclick="event.stopPropagation(); if(window.__pwaOpenDemo){window.__pwaOpenDemo('${safeDemoUrl}');}else{window.open('${safeDemoUrl}', '_blank', 'noopener');}" onkeydown="event.stopPropagation();"><i class="${escapeHtmlAttr(demoIcon)}"></i> ${escapeHtmlAttr(demoLabel)}</button>`
      : "";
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
          <p class="toy-card-desc">${escapeHtmlAttr(toyPickText(p.description))}</p>
          <div class="deal-ledger toy-ledger">
            <div class="deal-cell"><span class="deal-k">${lblCost}</span><span class="deal-v">${escapeHtmlAttr(toyPickText(p.cost))}</span></div>
            <div class="deal-cell is-ticket"><span class="deal-k">${lblPrice}</span><span class="deal-v">${escapeHtmlAttr(toyPickText(p.revenue))}</span></div>
            <div class="deal-cell"><span class="deal-k">${lblLtv}</span><span class="deal-v">${escapeHtmlAttr(toyPickText(p.ltv))}</span></div>
          </div>
          <div class="toy-card-foot">
            <span class="toy-highlight-hint">${escapeHtmlAttr(toyPickText(p.highlight))}</span>
            ${demoBtn}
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

  const pName = toyPickText(p.name);
  const pRev = toyPickText(p.revenue);
  const pCost = toyPickText(p.cost);
  const pLtv = toyPickText(p.ltv);
  const pHighlight = toyPickText(p.highlight);
  const pDetails = toyPickText(p.details);
  const pDesc = toyPickText(p.description);

  document.getElementById("toyModalTitle").textContent = pName;
  document.getElementById("toyModalPrice").textContent = pRev;
  document.getElementById("toyModalCost").textContent = pCost;
  document.getElementById("toyModalLtv").textContent = pLtv;
  document.getElementById("toyModalScoreVal").textContent = `${p.score} / 10`;
  document.getElementById("toyModalHighlight").textContent = pHighlight;
  document.getElementById("toyModalDetails").textContent = pDetails;
  document.getElementById("toyModalDesc").textContent = pDesc;

  const imgEl = document.getElementById("toyModalImg");
  if (imgEl) {
    imgEl.alt = pName;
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
      const txt = `Nº ${p.rank} — ${pName} (Tier ${p.tier}, Score ${p.score}/10)\nPrice: ${pRev} | Cost: ${pCost} | LTV: ${pLtv}\nHighlight: ${pHighlight}\n${pDetails}\n${pDesc}`;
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
    inquireBtn.parentElement.insertBefore(magLevModalBtn, inquireBtn);
  }
  if (magLevModalBtn) {
    const demoUrl = p.demoUrl || (pName === "Magnetic Levitation" ? "Demo/MagLev/index.html" : "");
    const demoLabel = p.demoLabel ? toyPickText(p.demoLabel) : (pName === "Magnetic Levitation" ? "MagLev Demo" : (i18n[currentLang]?.pr_live_demo || "Live Demo"));
    const demoIcon = p.demoIcon || (pName === "Magnetic Levitation" ? "fa-solid fa-magnet" : "fa-solid fa-cube");
    if (demoUrl) {
      magLevModalBtn.style.display = "inline-flex";
      magLevModalBtn.innerHTML = `<i class="${escapeHtmlAttr(demoIcon)}"></i><span>${escapeHtmlAttr(demoLabel)}</span>`;
      magLevModalBtn.onclick = () => (window.__pwaOpenDemo ? window.__pwaOpenDemo(demoUrl) : window.open(demoUrl, "_blank", "noopener"));
    } else {
      magLevModalBtn.style.display = "none";
      magLevModalBtn.onclick = null;
    }
  }
  if (inquireBtn) {
    inquireBtn.onclick = () => {
      closeToyModal();
      const ctxEl = document.getElementById("investorContextPill");
      if (ctxEl) {
        const lbl = currentLang === "ge" ? "არჩეული პროდუქტი" : "Selected Product";
        ctxEl.textContent = `${lbl}: Nº ${p.rank} — ${pName} (${pRev})`;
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
