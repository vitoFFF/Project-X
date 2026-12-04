/* ==========================================================================
   π × ARCHITECT — DATA, ROUTER, VOLUMETRIC GOD LIGHT & 3D CHAOTIC PENDULUM
   ========================================================================== */

const allSkills = [
  { id: "sk1", track: "foundation", accent: "gold", icon: "∑", status: "rnd", pill: { ge: "ფუნდამენტური ბაზისი", en: "Core Foundation" }, title: { ge: "მათემატიკა & ფორმალური ლოგიკა", en: "Mathematics & Formal Reasoning" }, desc: { ge: "ფორმალური ლოგიკა, რაოდენობრივი მოდელირება, ლის თეორია და ამოცანების დეკომპოზიცია.", en: "Formal reasoning, quantitative modeling, Lie theory, and problem decomposition." }, tags: ["Calculus", "Linear algebra", "Abstract algebra", "Lie algebras", "Galois theory", "Number theory", "Differential equations (ODEs/PDEs)", "Dynamical systems", "Nonlinear dynamics", "Chaos theory", "Fourier analysis", "Wavelets", "Probability & Statistics", "Stochastic processes", "Bayesian inference", "Optimization", "Numerical analysis", "Topology", "Information theory", "Combinatorics", "Mathematical logic", "Wolfram Mathematica"] },
  { id: "sk2", track: "foundation", accent: "gold", icon: "✧", status: "rnd", pill: { ge: "ფუნდამენტი / კვლევა", en: "Core Foundation / Research" }, title: { ge: "ფიზიკა & მეცნიერული მოდელირება", en: "Physics & Scientific Modeling" }, desc: { ge: "ფიზიკური ინტუიცია, გამოთვლითი დინამიკა, ლაგრანჟის მექანიკა და ასტროფიზიკა.", en: "Physical intuition, computational dynamics, Lagrangian mechanics, and astrophysics." }, tags: ["Classical mechanics", "Lagrangian mechanics", "Newtonian dynamics", "Oscillations & waves", "Electrodynamics", "Thermodynamics", "Optics", "Quantum mechanics", "General Relativity", "Astrophysics", "Cosmology", "Orbital mechanics", "Runge-Kutta simulation", "NumPy / SciPy", "Model validation"] },
  { id: "sk3", track: "software", accent: "emerald", icon: "✳", status: "active", pill: { ge: "გამოყენებითი / წარმოება", en: "Applied / Production" }, title: { ge: "ხელოვნური ინტელექტტი & ML", en: "Artificial Intelligence & ML" }, desc: { ge: "LLM ინტეგრაცია, ავტონომიური მრავალაგენტიანი სისტემები, RAG და მოდელების შეფასება.", en: "LLM integration, autonomous multi-agent pipelines, RAG, and model evaluation." }, tags: ["LLM APIs", "Prompt engineering", "RAG architecture", "Embeddings", "Vector search", "Multi-agent systems", "LangGraph", "CrewAI", "Agent Zero", "Hermes agent", "Tool calling", "Worker / verifier patterns", "Local LLMs", "Quantization", "PyTorch", "TensorFlow", "Reinforcement learning", "OpenRouter / Groq"] },
  { id: "sk4", track: "software", accent: "blue", icon: "◉", status: "prototype", pill: { ge: "პროტოტიპი / გამოყენებითი", en: "Prototype / Applied" }, title: { ge: "კომპიუტერული ხედვა & ვიდეოანალიტიკა", en: "Computer Vision & Video Analytics" }, desc: { ge: "ვიზუალური აღქმის მილსადენები, ობიექტების დევნება და CCTV რეალურ დროში ანალიზი.", en: "Visual perception pipelines, object tracking, and real-time CCTV analysis." }, tags: ["OpenCV", "YOLOv8 / YOLOv11", "MediaPipe", "DeepSORT", "Object detection", "Pose estimation", "Face mesh", "Hand tracking", "Semantic segmentation", "RTSP parsing", "Camera occupancy", "Edge vision (Jetson)"] },
  { id: "sk5", track: "software", accent: "blue", icon: "⌘", status: "active", pill: { ge: "პრაქტიკული დეველოპმენტი", en: "Practical Development" }, title: { ge: "პროგრამირების ენები", en: "Programming Languages" }, desc: { ge: "მრავალპარადიგმული პროგრამული ინჟინერია დაბალი დონის C++-დან ასინქრონულ ღრუბლოვან აპლიკაციებამდე.", en: "Cross-paradigm software engineering from bare-metal C++ to asynchronous cloud apps." }, tags: ["Python", "C / C++ (Embedded)", "TypeScript", "JavaScript", "Bash / Shell", "SQL", "C#", "Go", "PHP", "HTML5 / CSS3", "Rust"] },
  { id: "sk6", track: "software", accent: "blue", icon: "▣", status: "active", pill: { ge: "Full-Stack დანერგვა", en: "Full-Stack Delivery" }, title: { ge: "ვებ და Full-Stack სისტემები", en: "Web & Full-Stack Systems" }, desc: { ge: "მაღალმწარმოებლური ინტერფეისები, ტელემეტრიის მართვის პანელები და API სისტემები.", en: "High-performance reactive user interfaces, telemetry dashboards, and API engines." }, tags: ["Next.js", "React", "Node.js", "Express", "Flask", "REST APIs", "WebSockets", "PWA architectures", "Tailwind CSS", "Three.js", "p5.js", "Admin dashboards", "React Native (Concept)"] },
  { id: "sk7", track: "software", accent: "emerald", icon: "◫", status: "active", pill: { ge: "მონაცემთა ინჟინერია", en: "Data Engineering" }, title: { ge: "მონაცემთა ბაზები, ETL & ავტომატიზაცია", en: "Databases, ETL & Workflow Ops" }, desc: { ge: "მონაცემთა შეგროვება, რელაციური სქემები, ვექტორული ბაზები და განმეორებადი ავტომატური პროცესები.", en: "Data acquisition, relational schemas, vector databases, and repeatable automated flows." }, tags: ["PostgreSQL", "Supabase", "SQLite", "pgvector", "Chroma", "MySQL", "n8n Automation", "ETL pipelines", "Web scraping", "Google Maps workflows", "Data enrichment"] },
  { id: "sk8", track: "hardware", accent: "orange", icon: "⌁", status: "prototype", pill: { ge: "ტექნიკური აპარატურა", en: "Hands-On Hardware" }, title: { ge: "ჩაშენებული სისტემები & ელექტრონიკა", en: "Embedded Systems & Electronics" }, desc: { ge: "მიკროკონტროლერების პროგრამული უზრუნველყოფა, ძრავების მართვა, სენსორული ინტერფეისები და PCB დიზაინი.", en: "Microcontroller firmware, motor drives, sensor interfaces, and PCB designs." }, tags: ["ESP32 / ESP32-S3", "STM32", "Arduino", "Raspberry Pi", "NVIDIA Jetson", "GPIO / PWM / ADC", "I²C / SPI / UART", "IMU (MPU6050)", "HX711 load cells", "Relay logic", "EEPROM / NVS", "AP web panels"] },
  { id: "sk9", track: "hardware", accent: "blue", icon: "📡", status: "active", pill: { ge: "კავშირი & ტელემეტრია", en: "Connected Telemetry" }, title: { ge: "IoT, LoRa & უსადენო ქსელები", en: "IoT, LoRa & Wireless Networks" }, desc: { ge: "შორი მანძილის საველე ტელემეტრია, მზის ენერგიაზე მომუშავე კვანძები და ფიჭური გეითვეები.", en: "Long-range field telemetry, solar nodes, and cellular gateway architectures." }, tags: ["LoRa / SX1262", "LoRaWAN", "Wi-Fi & BLE", "MQTT protocol", "4G cellular gateways", "Solar power harvesting", "BMS battery logic", "IP67 enclosures", "Distributed sensor networks"] },
  { id: "sk10", track: "hardware", accent: "orange", icon: "⚙", status: "rnd", pill: { ge: "საინჟინრო კვლევა (R&D)", en: "Engineering R&D" }, title: { ge: "რობოტიკა & მეხატრონიკა", en: "Robotics & Mechatronics" }, desc: { ge: "ციკლოიდური რედუქტორები, შექცეული კინემატიკა, PID მართვა და მოძრაობის კონტროლი.", en: "Cycloidal reduction drives, inverse kinematics, closed-loop PID, and motion control." }, tags: ["Cycloidal drives", "Planetary drives", "Harmonic drive concepts", "Inverse Kinematics (IK)", "PID control", "Kalman filtering", "Sensor fusion", "ROS2 / Nav2 (Studying)", "SLAM principles"] },
  { id: "sk11", track: "hardware", accent: "emerald", icon: "🛸", status: "rnd", pill: { ge: "ავტონომიური სისტემები", en: "Autonomous Systems" }, title: { ge: "დრონები & აეროგადაღება", en: "Drones & Aerial Mapping" }, desc: { ge: "უპილოტო საფრენი აპარატების მისიების დაგეგმვა, ავტოპილოტის სისტემები და აეროინსპექციის მოდელები.", en: "UAV flight mission planning, autopilot stacks, and aerial inspection models." }, tags: ["PX4 Flight Stack", "ArduPilot", "Waypoint navigation", "Photogrammetry surveys", "Aerial computer vision", "Orthomosaic mapping", "Swarm logic concepts"] },
  { id: "sk12", track: "applied", accent: "violet", icon: "⬡", status: "prototype", pill: { ge: "სივრცითი გამოთვლები", en: "Spatial Computing" }, title: { ge: "3D მოდელირება, CAD & ციფრული ტყუპები", en: "3D Modeling, CAD & Digital Twins" }, desc: { ge: "წერტილოვანი ღრუბლები, Structure from Motion, მექანიკური CAD და რელიეფის მოდელირება.", en: "Point cloud synthesis, structure from motion, mechanical CAD, and terrain modeling." }, tags: ["Blender 3D", "RealityCapture", "COLMAP (SfM/MVS)", "Meshroom", "Dense point clouds", "CAD (.STEP/.STL)", "3D printing fabrication", "Digital twin architectures"] },
  { id: "sk13", track: "applied", accent: "blue", icon: "🎮", status: "concept", pill: { ge: "სიმულაციები", en: "Simulations" }, title: { ge: "თამაშის ძრავები & ინტერაქტიული 3D", en: "Game Engines & Interactive 3D" }, desc: { ge: "ფიზიკური სიმულაციების ძრავები, ინტერაქტიული სამეცნიერო დემონსტრატორები და WebGL.", en: "Physics sandbox engines, interactive scientific demonstrators, and WebGL." }, tags: ["Unreal Engine 5", "Unity3D (C#)", "Godot Engine", "OpenXR concepts", "Interactive WebGL", "Procedural physics"] },
  { id: "sk14", track: "applied", accent: "emerald", icon: "🌿", status: "active", pill: { ge: "საველე AgriTech", en: "Field AgriTech" }, title: { ge: "ზუსტი მევენახეობა & AgriTech", en: "Precision Viticulture & AgriTech" }, desc: { ge: "მიკროკლიმატის ტელემეტრია, ფოთლის ტენიანობის დაავადებათა პროგნოზირება და ნიადაგის ტენიანობის ბადეები.", en: "Microclimate telemetry, leaf-wetness disease prediction, and soil moisture grids." }, tags: ["Microclimate stations", "Leaf-wetness sensors", "Soil NPK / Moisture", "Disease models (Mildew)", "Vineyard mapping", "Plant data models", "Automated drip control"] },
  { id: "sk15", track: "software", accent: "violet", icon: "🔐", status: "prototype", pill: { ge: "უსაფრთხოება & ინფრა", en: "Security & Infra" }, title: { ge: "Linux უსაფრთხოება & დიაგნოსტიკა", en: "Linux Security & Diagnostics" }, desc: { ge: "ქსელური პაკეტების ინსპექტირება, კამერების ნაკადების აუდიტი და მოწყვლადობების ტესტირება.", en: "Traffic packet inspection, camera stream auditing, and network vulnerability tests." }, tags: ["Linux (Parrot / Kali)", "Nmap scanning", "Wireshark (PCAP)", "RTSP stream audits", "Docker", "OSINT (Sherlock/Maigret)", "Network architecture", "Post-Quantum Cryptography", "ML-KEM / ML-DSA", "ProVerif", "Zero-Metadata E2EE"] },
  { id: "sk16", track: "hardware", accent: "orange", icon: "🚗", status: "prototype", pill: { ge: "ავტოინჟინერია", en: "Automotive" }, title: { ge: "ავტომობილის დიაგნოსტიკა & CAN", en: "Automotive Diagnostics & CAN" }, desc: { ge: "ECU-ს ცოცხალი ტელემეტრია, DTC შეცდომების კოდების წაკითხვა/გასუფთავება და OBD-II ინტერფეისები.", en: "Live ECU telemetry extraction, DTC fault code clearing, and OBD-II interfaces." }, tags: ["OBD-II Protocol", "ELM327 Bluetooth", "Python CAN communication", "ECU live telemetry", "DTC fault analysis", "Automotive sensors"] },
  { id: "sk17", track: "applied", accent: "gold", icon: "◇", status: "active", pill: { ge: "არქიტექტურა & გრანტები", en: "Architecture & Grants" }, title: { ge: "სისტემური არქიტექტურა & BOM", en: "Systems Architecture & BOMs" }, desc: { ge: "კომპლექსური იდეების დეკომპოზიცია კომპონენტების სპეციფიკაციებად (BOM), MVP-ებად და GITA-ს საგრანტო დოსიეებად.", en: "Decomposing ambiguous ideas into Bills of Materials, MVPs, and GITA grant dossiers." }, tags: ["System Architecture", "MVP Scoping", "Bill of Materials (BOM)", "Proof of Concept", "Cost estimation", "GITA / EU grant dossiers", "Human-in-the-loop"] },
  { id: "sk18", track: "foundation", accent: "violet", icon: "⌬", status: "rnd", pill: { ge: "მომავლის კვლევები", en: "Frontier Research" }, title: { ge: "ინოვაციური კვლევები & BCI", en: "Emerging Research & BCI" }, desc: { ge: "კომპლექსური სისტემები, ტვინი-კომპიუტერის ინტერფეისები (BCI), ნეირო-AI და მაგნიტური ლევიტაცია.", en: "Complex systems, Brain-Computer Interfaces, neuromorphic ideas, and MagLev physics." }, tags: ["EEG / BCI signal processing", "Neuro-AI", "Cellular automata", "Emergent complexity", "Quantum computing basics", "Magnetic levitation", "AGI architectures"] }
];




















const allProjects = [
  {
    "id": "01",
    "cat": "ai",
    "s": "active",
    "flagship": true,
    "n": {
      "ge": "AI Opportunity & Lead Intelligence — ასიმეტრიული ბაზრის რადარი",
      "en": "AI Opportunity & Lead Intelligence — Sovereign Market Radar"
    },
    "statusLabel": {
      "ge": "აქტიური სისტემა • B2B",
      "en": "Active System • B2B"
    },
    "tagline": {
      "ge": "სანამ კონკურენტები ცივ ბაზებს სპამავენ, შენ პოულობ ფულის დამკარგავ კომპანიებს და მზა პიტჩით შედიხარ.",
      "en": "While competitors spam dead lists, detect firms bleeding margin today and strike first with verified unit economics."
    },
    "highlights": {
      "ge": [
        "B2B სააგენტოები",
        "$3.5k + $1.5k/თვე",
        "ბაზრის სიგნალები"
      ],
      "en": [
        "B2B Agencies / M&A",
        "$3.5k + $1.5k/mo",
        "Distress Signal Vault"
      ]
    },
    "d": {
      "ge": "Worker/Verifier აგენტები სკანირებენ ბაზრის ფარულ დეფიციტებს, რანჟირებენ ეკონომიკურ ტკივილს და ამზადებენ ჰიპერ-პერსონალიზებულ B2B წინადადებებს.",
      "en": "Autonomous intelligence engine using worker/verifier patterns to detect friction, rank economic distress, and generate ROI-backed B2B proposals."
    },
    "t": [
      "Python",
      "Worker/Verifier",
      "Lead Enrichment",
      "Asymmetric Intel",
      "n8n"
    ],
    "demo": "Demo/AI-Automation/01-ai-opportunity-lead-intelligence.html",
    "dossier": {
      "buyer": {
        "ge": "B2B სააგენტოები",
        "en": "B2B Agencies / M&A"
      },
      "ticket": {
        "ge": "$3.5k + $1.5k/თვე",
        "en": "$3.5k + $1.5k/mo"
      },
      "moat": {
        "ge": "ბაზრის სიგნალები",
        "en": "Distress Signal Vault"
      },
      "hook": {
        "ge": "შეიყვანე ნიშა და 90 წამში ნახე 10 კომპანია, რომელიც ჩუმად კარგავს შემოსავალს — მზა სადემო პიტჩით.",
        "en": "Enter any vertical and surface 10 firms silently losing margin—paired with custom pitch unit economics in 90 seconds."
      },
      "psych": {
        "ge": "ინფორმაციული ასიმეტრია & FOMO — მყიდველი იძენს პირველი დარტყმის უსამართლო უპირატესობას.",
        "en": "Information Asymmetry & FOMO—buyers pay for an unfair first-strike advantage before rivals notice."
      },
      "luxury": {
        "ge": "Sovereign Market Radar ნებისმიერი მაღალმარჟიანი ვერტიკალისთვის.",
        "en": "Sovereign Market Radar built for elite outbound teams across any vertical."
      },
      "mech": {
        "ge": "მრავალწყაროიანი სკანირება, კანდიდატების ნორმალიზება, ეკონომიკური რანჟირება და ლიდების გამდიდრება.",
        "en": "Multi-source scraping, candidate normalization, distress scoring, and CRM enrichment pipelines."
      },
      "edge": {
        "ge": "Worker vs Verifier ორმაგი კონტროლი ფილტრავს ცრუ ლიდებს და ამზადებს ზუსტ ROI არგუმენტს.",
        "en": "Worker/Verifier dual-pass validation eliminates noisy leads and anchors clear deal economics."
      },
      "guard": {
        "ge": "ყველა დასკვნა და გაგზავნილი შეთავაზება გადის ადამიანის საბოლოო დამოწმებას.",
        "en": "All intelligence outputs and outbound proposals pass strict human review prior to execution."
      }
    },
    "demoLive": true
  },
  {
    "id": "02",
    "cat": "ai",
    "s": "prototype",
    "flagship": false,
    "n": {
      "ge": "ვერტიკალური დემოების ფაბრიკა — მყისიერი კონვერსიის მანქანა",
      "en": "Vertical Lead & Demo Factory — Instant Conversion Engine"
    },
    "statusLabel": {
      "ge": "მოქმედი პროტოტიპი",
      "en": "Working Prototype"
    },
    "tagline": {
      "ge": "კლიენტი ზარამდე ხედავს საკუთარი ბრენდის ცოცხალ AI ბოტს — უარის თქმა ფსიქოლოგიურად რთული ხდება.",
      "en": "Prospects interact with their own live branded AI demo before the first call—turning cold leads into instant ownership."
    },
    "highlights": {
      "ge": [
        "AI სტუდიები / B2B",
        "$900–$2.5k/თვე",
        "ჰოსტირებული დემო ბმულები"
      ],
      "en": [
        "AI Studios / SaaS Teams",
        "$900–$2.5k/mo",
        "Hosted Prospect Telemetry"
      ]
    },
    "d": {
      "ge": "აანალიზებს სამიზნე კომპანიის ციფრულ ნაკვალევს და 60 წამში აგენერირებს მის ბრენდზე მორგებულ მუშა ინტერაქტიულ დემოს.",
      "en": "Analyzes any prospect’s website across clinics, legal, or hospitality and scaffolds a working custom demo bot and dashboard in 60s."
    },
    "t": [
      "Lead Enrichment",
      "n8n",
      "60s Demo Gen",
      "Personalization",
      "WhatsApp / CRM"
    ],
    "demo": "Demo/AI-Automation/02-vertical-lead-demo-factory.html",
    "dossier": {
      "buyer": {
        "ge": "AI სტუდიები / B2B",
        "en": "AI Studios / SaaS Teams"
      },
      "ticket": {
        "ge": "$900–$2.5k/თვე",
        "en": "$900–$2.5k/mo"
      },
      "moat": {
        "ge": "ჰოსტირებული დემო ბმულები",
        "en": "Hosted Prospect Telemetry"
      },
      "hook": {
        "ge": "ჩასვი კლიენტის URL და 60 წამში მიიღე მისივე ლოგოთი და სერვისებით მომუშავე AI დემო.",
        "en": "Paste a cold prospect’s URL—watch a live interactive AI demo carrying their brand spin up in 60 seconds."
      },
      "psych": {
        "ge": "ფლობის ეფექტი (Endowment) — CEO უკვე ატესტირებს თავის სისტემას, რაც მოლაპარაკებას დანერგვაზე გადაიყვანს.",
        "en": "Endowment Effect & Reciprocity—when buyers play with their own live system, sales friction evaporates."
      },
      "luxury": {
        "ge": "ნულოვანი ხახუნის B2B გაყიდვების ფაბრიკა ნებისმიერი ვერტიკალისთვის.",
        "en": "Zero-friction enterprise conversion machine decoupled from single cities or niches."
      },
      "mech": {
        "ge": "საიტის პარსინგი, სეგმენტაცია, ბრენდირებული აგენტის სქაფოლდინგი და ტელემეტრიის ვიტრინა.",
        "en": "Automated footprint extraction, vertical templating, and instant live sandbox provisioning."
      },
      "edge": {
        "ge": "ცივი ტექსტური მეილის ნაცვლად კლიენტი პირდაპირ ხედავს მზა პროდუქტს პირველივე შეხებამდე.",
        "en": "Replaces generic cold text pitches with a personalized working prototype before any discovery call."
      },
      "guard": {
        "ge": "მოქმედი პროტოტიპი — სადემო ბმულები და ვერტიკალური შაბლონები მოწმდება გაშვებამდე.",
        "en": "Working prototype; generated prospect sandboxes are verified prior to outbound distribution."
      }
    },
    "demoLive": true
  },
  {
    "id": "03",
    "cat": "science",
    "s": "concept",
    "flagship": true,
    "n": {
      "ge": "მათემატიკური AI კვლევითი ლაბორატორია — სიმბოლური გონი",
      "en": "Mathematical AI Research Lab — Symbolic Cortex"
    },
    "statusLabel": {
      "ge": "სამეცნიერო ბირთვი",
      "en": "Scientific Core"
    },
    "tagline": {
      "ge": "LLM-ები ალგებრაში იტყუებიან; ~4,000 წიგნის კორპუსი + Wolfram სიზუსტე ქმნის სანდო სამეცნიერო კორტექსს.",
      "en": "Generic LLMs hallucinate proofs; fusing ~4,000 math texts with Wolfram algebra builds verifiable scientific cortex."
    },
    "highlights": {
      "ge": [
        "Quant / R&D ლაბები",
        "$2.5k–$8k/თვე",
        "4,000+ წიგნის RAG"
      ],
      "en": [
        "Quant / Crypto Labs",
        "$2.5k–$8k/mo",
        "4,000-Text Vault"
      ]
    },
    "d": {
      "ge": "მაღალგანზომილებიანი კვლევითი გარემო ~4,000 მათემატიკური წიგნით: აერთიანებს LLM ჰიპოთეზებსა და Wolfram სიმბოლურ ალგებრას.",
      "en": "Formal reasoning lab indexing ~4,000 math books and papers, coupling LLM conjecture synthesis with Wolfram symbolic verification."
    },
    "t": [
      "~4,000 Books",
      "RAG Pipeline",
      "Wolfram Engine",
      "Symbolic Math",
      "Proof Review"
    ],
    "demo": "Demo/Science-Math/03-mathematical-ai-research-lab.html",
    "dossier": {
      "buyer": {
        "ge": "Quant / R&D ლაბები",
        "en": "Quant / Crypto Labs"
      },
      "ticket": {
        "ge": "$2.5k–$8k/თვე",
        "en": "$2.5k–$8k/mo"
      },
      "moat": {
        "ge": "4,000+ წიგნის RAG",
        "en": "4,000-Text Vault"
      },
      "hook": {
        "ge": "დაუსვი ღია ჰიპოთეზა — AI ეძებს კავშირებს 4,000 წიგნში და თავადვე ტესტავს Wolfram-ში.",
        "en": "Pose an open conjecture across 4,000 indexed books—watch AI synthesize lemmas and test them in Wolfram live."
      },
      "psych": {
        "ge": "სიზუსტის ავტორიტეტი — კვლევითი გუნდები იხდიან ფორმალურად გადამოწმებად ინტელექტში.",
        "en": "Certainty Authority—elite research desks despise statistical guesswork and pay for symbolic verification."
      },
      "luxury": {
        "ge": "კერძო სამეცნიერო-საინჟინრო კორტექსი მათემატიკოსის საბოლოო ვერიფიკაციით.",
        "en": "Private Symbolic Cortex built for rigorous mathematical and algorithmic discovery."
      },
      "mech": {
        "ge": "ვექტორული ინდექსაცია, ფორმალური ჰიპოთეზების გამოყოფა და კომპიუტერული ალგებრით შემოწმება.",
        "en": "High-dimensional vector indexing, formal lemma extraction, and computer-algebra stress testing."
      },
      "edge": {
        "ge": "4,000+ ტექსტის კურირებული ბიბლიოთეკა + სიმბოლური ბირთვი, რომელსაც ჩათბოტები ვერ აკოპირებენ.",
        "en": "Curated 4,000-volume math corpus paired with symbolic algebra that thin wrappers cannot copy."
      },
      "guard": {
        "ge": "კონცეპტუალური სამეცნიერო ბირთვი — საბოლოო მტკიცებულება მოითხოვს მათემატიკოსის ვალიდაციას.",
        "en": "Scientific core concept; every formal conjecture and proof requires human mathematician sign-off."
      }
    },
    "demoLive": true
  },
  {
    "id": "04",
    "cat": "ai",
    "s": "concept",
    "flagship": false,
    "n": {
      "ge": "ავტონომიური AI სტარტაპ-ინკუბატორი — ვენჩურული მანქანა",
      "en": "Autonomous AI Venture Machine — Venture Incubator"
    },
    "statusLabel": {
      "ge": "ვენჩურული Moat",
      "en": "Venture Moat"
    },
    "tagline": {
      "ge": "სანამ ინკუბატორები 6 კვირას თათბირებში ხარჯავენ, აგენტები ღამეში ტესტავენ ეკონომიკას და აგებენ MVP-ს.",
      "en": "While incubators waste 6 weeks in slide decks, autonomous agents stress-test unit economics and scaffold MVPs overnight."
    },
    "highlights": {
      "ge": [
        "Venture Studios / FO",
        "$5k–$15k + Carry",
        "უცვლელი აუდიტი"
      ],
      "en": [
        "Venture Studios",
        "$5k–$15k + Equity",
        "Approval Locks"
      ]
    },
    "d": {
      "ge": "მრავალაგენტიანი ვენჩურული ძრავა (Scout, Scientist, Builder): პოულობს დეფიციტს, წერს კოდს და ამოწმებს ეკონომიკას.",
      "en": "Multi-agent architecture connecting market anomaly detection, unit-economics modeling, and code scaffolding behind human approval locks."
    },
    "t": [
      "LangGraph",
      "Supabase",
      "Economic Modeling",
      "Human-in-the-Loop",
      "Approval Gates"
    ],
    "demo": "Demo/AI-Automation/04-autonomous-ai-venture-machine.html",
    "dossier": {
      "buyer": {
        "ge": "Venture Studios / FO",
        "en": "Venture Studios"
      },
      "ticket": {
        "ge": "$5k–$15k + Carry",
        "en": "$5k–$15k + Equity"
      },
      "moat": {
        "ge": "უცვლელი აუდიტი",
        "en": "Approval Locks"
      },
      "hook": {
        "ge": "ბაზრის დეფიციტიდან კოდირებულ MVP-მდე და P&L სტრეს-ტესტამდე ძილში — მხოლოდ დაფინანსების ღილაკი გელოდება.",
        "en": "From raw market anomaly to coded MVP and unit-economics stress test overnight—only the capital gate waits for you."
      },
      "psych": {
        "ge": "ანტი-ბიუროკრატიული ძალაუფლება — მცირე ფონდი იღებს 20-კაციანი პროდუქტის გუნდის სიჩქარეს.",
        "en": "Anti-Bureaucracy Leverage—equips lean partners with 20-person studio velocity and zero payroll drag."
      },
      "luxury": {
        "ge": "ინსტიტუციური Venture Engine შეუქცევადი კარიბჭეებითა და უცვლელი ლოგებით.",
        "en": "Institutional Venture Engine armored with immutable audit trails and strict human sign-offs."
      },
      "mech": {
        "ge": "Scout → Scientist → Builder მილსადენი ერთეულის ეკონომიკის წინასწარი ვალიდაციით.",
        "en": "Sequential Scout, Scientist, and Builder agents validating CAC/LTV math prior to code scale."
      },
      "edge": {
        "ge": "ავტომატური კაპიტალის დისციპლინა და ფონდის წესებზე მორგებული უსაფრთხოების ფილტრები.",
        "en": "Hard-coded capital discipline and proprietary venture rubrics embedded directly in orchestration."
      },
      "guard": {
        "ge": "კონცეფცია — ნებისმიერი ფინანსური ან გარე ტრანზაქცია დაბლოკილია ადამიანის ავტორიზაციამდე.",
        "en": "Venture concept; irreversible deployments and capital actions are strictly gated behind human approval."
      }
    },
    "demoLive": true
  },
  {
    "id": "05",
    "cat": "ai",
    "s": "prototype",
    "flagship": false,
    "n": {
      "ge": "ბიზნეს AI ავტომატიზაციის ფაბრიკა — შემოსავლის ავტოპილოტი",
      "en": "Business AI Automation Factory — Enterprise Autopilot"
    },
    "statusLabel": {
      "ge": "მოქმედი გადაწყვეტა",
      "en": "Deployed Solution"
    },
    "tagline": {
      "ge": "საღამოს 7-ის შემდეგ გაშვებული ყოველი WhatsApp ზარი კონკურენტთან წასული $400-იანი კლიენტია — 24/7 AI ამ ფულს კეტავს.",
      "en": "Every unanswered evening WhatsApp message is a $400 client walking to a rival—24/7 intake and slot recovery locks margin in."
    },
    "highlights": {
      "ge": [
        "კლინიკები / იურიდ.",
        "$1.8k + $750/თვე",
        "CRM & კალენდარი"
      ],
      "en": [
        "Clinics / Legal",
        "$1.8k + $750/mo",
        "Deep CRM Lock"
      ]
    },
    "d": {
      "ge": "ვიწრო ვერტიკალებზე მორგებული B2B ავტოპილოტი: ჯავშნები, პირველადი ტრიაჟი, WhatsApp კომუნიკაცია და გაუქმებული ვიზიტების შევსება.",
      "en": "High-margin vertical B2B autopilot automating client intake triage, WhatsApp engagement, booking, and canceled-slot recovery."
    },
    "t": [
      "n8n",
      "LLM Agents",
      "WhatsApp API",
      "CRM Sync",
      "Recurring Retainer"
    ],
    "demo": "Demo/AI-Automation/05-business-ai-automation-factory.html",
    "dossier": {
      "buyer": {
        "ge": "კლინიკები / იურიდ.",
        "en": "Clinics / Legal"
      },
      "ticket": {
        "ge": "$1.8k + $750/თვე",
        "en": "$1.8k + $750/mo"
      },
      "moat": {
        "ge": "CRM & კალენდარი",
        "en": "Deep CRM Lock"
      },
      "hook": {
        "ge": "კლიენტი აუქმებს ვიზიტს — AI 90 წამში წერს ლოდინის სიას WhatsApp-ში და ფანჯარა ისევ ივსება.",
        "en": "A patient cancels last minute—within 90s AI messages waitlisted leads on WhatsApp and refills the $400 slot."
      },
      "psych": {
        "ge": "ფარული დანაკარგის შიში (Silent Bleed) — 2 აღდგენილი ვიზიტი მთელ თვიურ მომსახურებას ფარავს.",
        "en": "Silent Revenue Bleed—recovering just 2 missed bookings pays for the entire monthly retainer."
      },
      "luxury": {
        "ge": "თეთრხელთათმანიანი 24/7 კონსიერჟი პრემიუმ სამედიცინო და იურიდიული ბრენდებისთვის.",
        "en": "White-glove 24/7 digital concierge built for elite private clinics and law practices."
      },
      "mech": {
        "ge": "WhatsApp API, n8n ორკესტრაცია, ექიმების კალენდრის სინქი და ავტომატური რიგის შევსება.",
        "en": "Deterministic WhatsApp intake flows, live calendar locking, and automated cancellation recovery."
      },
      "edge": {
        "ge": "ღრმა ინტეგრაცია კლინიკის შიდა წესებსა და აღდგენილი შემოსავლის აუდიტთან.",
        "en": "Deep CRM workflow integration paired with direct recovered-revenue attribution."
      },
      "guard": {
        "ge": "მოქმედი პროტოტიპი — სრული აუდიტი და ადამიანური ესკალაცია რთულ სამედიცინო ქეისებზე.",
        "en": "Working solution with full compliance logs and human handoff on edge triage cases."
      }
    },
    "demoLive": true
  },
  {
    "id": "06",
    "cat": "agtech",
    "s": "active",
    "flagship": true,
    "n": {
      "ge": "VINE MIND — ჩხავერის ტერუარის ინტელექტი",
      "en": "VINE MIND — Chkhaveri Terroir Intelligence"
    },
    "statusLabel": {
      "ge": "აქტიური R&D / საველე სისტემა",
      "en": "Active R&D / Field System"
    },
    "tagline": {
      "ge": "გურიის ვენახი გადაიქცევა ცოცხალ 4D მოდელად — მიკროკლიმატი, დაავადების რისკი და საველე გადაწყვეტილებები ერთ სივრცეში.",
      "en": "Turn a Gurian vineyard into a living 4D model—microclimate, disease risk, and field decisions in one spatial intelligence layer."
    },
    "highlights": {
      "ge": [
        "პრემიუმ მარნები / ექსპორტიორები",
        "$4.5k–$12k პილოტი + SaaS ჰიპოთეზა",
        "4D Terroir Twin"
      ],
      "en": [
        "Premium Wineries / Exporters",
        "$4.5k–$12k pilot + SaaS hypothesis",
        "4D Terroir Twin"
      ]
    },
    "d": {
      "ge": "ბახვის 5–6 ჰექტარზე შექმნილი ზუსტი მევენახეობის პლატფორმა: ESP32/SX1262 LoRa ტელემეტრია, მიკროკლიმატური ზონები, დრონის გეოსივრცითი რუკირება და ლოკალურად კალიბრირებული დაავადების რისკის მოდელები ერთიან 4D ციფრულ ტყუპში. საბაზისო მასივი მოიცავს დაახლოებით 10,000 ვაზს: ჩხავერი, ცოლიკოური და ციცქა.",
      "en": "A precision-viticulture platform for a 5–6 hectare estate in Bakhvi: ESP32/SX1262 LoRa telemetry, microclimate zones, drone-derived geospatial mapping, and locally calibrated disease-risk models inside one 4D digital twin. The baseline estate contains approximately 10,000 vines across Chkhaveri, Tsolikouri, and Tsitska."
    },
    "t": [
      "ESP32-S3 / SX1262 LoRa",
      "Solar IP67 Sensor Nodes",
      "Leaf Wetness & Weather",
      "Drone Orthomosaic / DSM / DTM",
      "Probabilistic Disease Models",
      "4D Digital Twin",
      "PostGIS / Time-Series",
      "Human-in-the-Loop Agronomy",
      "Chkhaveri · Bakhvi · Guria"
    ],
    "demo": "Demo/AgTech/06-vine-mind-chkhaveri-vineyard.html",
    "detail": {
      "ge": "<div class=\"vm-dossier\"> <div class=\"vm-quote\"> <div class=\"vm-quote-tag\">VINE-MIND-06 • TERROIR INTELLIGENCE</div> <div class=\"vm-quote-main\">„სადაც 20-წლიანი გურული ჩხავერის ტრადიცია ხვდება 4D სივრცით ინტელექტს.“</div> <p class=\"vm-quote-sub\">ვენახის ცოცხალი ციფრული მოდელი, რომელიც რეალურ გარემოს ზომავს, ცვლილებებს დროში აღრიცხავს და აგრონომიულ გადაწყვეტილებებს გაზომვადი მონაცემებით ამყარებს.</p> </div> <div class=\"vm-stats-grid\"> <div class=\"vm-stat\"><span class=\"vm-stat-k\">ლოკაცია</span><span class=\"vm-stat-v\">ბახვი, გურია</span></div> <div class=\"vm-stat\"><span class=\"vm-stat-k\">ფართობი</span><span class=\"vm-stat-v\">5–6 ჰა</span></div> <div class=\"vm-stat\"><span class=\"vm-stat-k\">სულ ვაზი</span><span class=\"vm-stat-v\">~10,000 ძირი</span></div> <div class=\"vm-stat\"><span class=\"vm-stat-k\">ინტერფეისი</span><span class=\"vm-stat-v\">4D ციფრული ტყუპი</span></div> </div> <div class=\"vm-two-col\"> <div class=\"vm-mini-panel\"> <div class=\"vm-section-title\">🎯 ვირუსული ჰუკი &amp; ლუქს პოზიციონირება</div> <ul class=\"vm-list\"> <li><b>ვირუსული ეფექტი:</b> გაასრიალე დროის სლაიდერი 3D ვენახზე და ნახე როგორ წითლდება ჭრაქის რისკის ზონა მომდევნო 72 საათის რისკის ჰორიზონტზე — საველე დაკვირვებებით გადამოწმებით.</li> <li><b>ფსიქოლოგიური ბერკეტი:</b> მემკვიდრეობის დაცვა &amp; ტერუარის პრესტიჟი — კოლექციური ღვინის ბოთლზე QR-ით მიბმული სეზონის ციფრული პასპორტი ამყარებს მიკვლევადობასა და პრემიუმ ბრენდის ნდობას დადასტურებული მონაცემებით.</li> </ul> </div> <div class=\"vm-mini-panel\"> <div class=\"vm-section-title\">💰 ბიზნეს მოდელი &amp; წებოვნება (Moat)</div> <ul class=\"vm-list\"> <li><b>ვინ იხდის &amp; რამდენს:</b> ექსპორტზე ორიენტირებული მარნები და აგრო-გრანტები ($4,500–$12,000 სენსორული პაკეტი + $350–$850/თვე 4D Twin SaaS).</li> <li><b>Moat:</b> ველზე დამონტაჟებული LoRa კვანძები, დრონის 3D DSM/DTM რუკა და მრავალსეზონური ლოკალური კალიბრაცია.</li> </ul> </div> </div> <!-- VINE-MIND-DEAL --><div class=\"vm-two-col\"><div class=\"vm-mini-panel\"><div class=\"vm-section-title\">🎯 ვირუსული ჰუკი &amp; ლუქს პოზიციონირება</div><ul class=\"vm-list\"><li><b>ვირუსული მომენტი:</b> გაასრიალე დროის სლაიდერი 3D ვენახზე და ნახე როგორ წითლდება ჭრაქის რისკი მომდევნო 72 საათის რისკის ჰორიზონტზე — საველე დაკვირვებებით გადამოწმებით.</li><li><b>ფსიქოლოგიური ბერკეტი:</b> მემკვიდრეობის დაცვა &amp; ტერუარის პრესტიჟი — სეზონის ციფრული პასპორტი ზრდის კოლექციური ღვინის ექსპორტის ფასს.</li></ul></div><div class=\"vm-mini-panel\"><div class=\"vm-section-title\">💰 ბიზნეს მოდელი &amp; წებოვნება (Moat)</div><ul class=\"vm-list\"><li><b>ვინ იხდის &amp; ფასი:</b> პრემიუმ მარნები &amp; აგრო-გრანტები ($4.5k–$12k სენსორული პაკეტი + $350–$850/თვე 4D Twin SaaS).</li><li><b>Moat:</b> საველე LoRa ქსელი, დრონის 3D DSM/DTM რუკა და მრავალსეზონური ლოკალური კალიბრაცია.</li></ul></div></div> <div class=\"vm-block\"> <div class=\"vm-section-title\">ვაზის ჯიშური სტრუქტურა &amp; სრული კონტექსტი</div> <div class=\"vm-varieties\"> <div class=\"vm-var\"><strong>ჩხავერი</strong><span>~5,000 ძირი</span><em>ძირითადი არსებული მასივი</em></div> <div class=\"vm-var\"><strong>ცოლიკოური</strong><span>~4,000 ძირი</span><em>ახალი ნარგაობა</em></div> <div class=\"vm-var\"><strong>ციცქა</strong><span>~1,000 ძირი</span><em>ახალი ნარგაობა</em></div> </div> <p class=\"vm-body-text\">ენერგოეფექტური სენსორული კვანძები და მეტეოსადგურები უწყვეტად აგროვებს გარემოსა და ნიადაგის პარამეტრებს. <b>LoRa (ESP32 + SX1262)</b> რადიოქსელი აკავშირებს ველის კვანძებს, ხოლო ცენტრალური პლატფორმა ტელემეტრიას აერთიანებს დრონის ორთოფოტოებთან, რელიეფის მოდელებთან (DSM/DTM) და 3D რეკონსტრუქციასთან.</p> <p class=\"vm-note-muted\">გრძელვადიან ხედვაში გათვალისწინებულია ჩხავერის მასივის გაფართოება ~10,000 ძირამდე (არ ცვლის მიმდინარე ~10,000 ჯამურ საბაზისო მოცულობას).</p> </div> <div class=\"vm-block\"> <div class=\"vm-section-title\">6-ფენიანი ტექნიკური არქიტექტურა</div> <div class=\"vm-arch-grid\"> <div class=\"vm-arch-card\"><span class=\"vm-arch-num\">01 // FIELD SENSING</span><h5>საველე სენსორები &amp; მეტეოსადგურები</h5><p>ჰაერის ტემპერატურა და ტენიანობა (RH), ფოთლის სისველე, ნალექი, ქარი, მზის რადიაცია, ნიადაგის ტემპერატურა და ტენიანობა.</p></div> <div class=\"vm-arch-card\"><span class=\"vm-arch-num\">02 // EDGE &amp; LORA</span><h5>Edge კვანძები &amp; LoRa ქსელი</h5><p>ESP32 + SX1262, მზის პანელი + BMS აკუმულატორი, IP67 კორპუსი. დაგეგმილი საწყისი ბადე: <code>2.5 m × 1.5 m</code> (საველე RF ტესტით გადასამოწმებელი).</p></div> <div class=\"vm-arch-card\"><span class=\"vm-arch-num\">03 // DRONE 3D</span><h5>დრონით კარტოგრაფირება &amp; 3D</h5><p>გეორეფერენსირებული ორთოფოტო, DSM/DTM რელიეფის მოდელები, 3D წერტილოვანი ღრუბელი/მეში და ბლოკ-რიგების რუკა.</p></div> <div class=\"vm-arch-card\"><span class=\"vm-arch-num\">04 // PREDICTIVE AI</span><h5>დაავადებების პროგნოზული ფენა</h5><p>ზონირებული ალბათური მოდელები და ახსნადი რისკ-ფაქტორები: <b>ჭრაქი</b> (<i>P. viticola</i>), <b>ნაცარი</b> (<i>E. necator</i>) და <b>Botrytis</b> (<i>B. cinerea</i>).</p></div> <div class=\"vm-arch-card\"><span class=\"vm-arch-num\">05 // 4D DIGITAL TWIN</span><h5>ინტერაქტიული 4D ციფრული ტყუპი</h5><p>სივრცე + დრო: რელიეფი, ვაზის რიგები, სენსორების ფენა, მიკროკლიმატის ველები, დროითი სლაიდერი და რისკის სითბური რუკები.</p></div> <div class=\"vm-arch-card\"><span class=\"vm-arch-num\">06 // AGRONOMY OPS</span><h5>გადაწყვეტილების მხარდაჭერა</h5><p>საველე შემოწმებების პრიორიტეტიზაცია, ადრეული გაფრთხილებები და პრევენციული ღონისძიებების დაგეგმვა ადამიანის დამტკიცებით.</p></div> </div> </div> <div class=\"vm-two-col\"> <div class=\"vm-mini-panel\"> <div class=\"vm-section-title\">გურიის სპეციფიკური გამოწვევები</div> <ul class=\"vm-list\"> <li>მაღალი ტენიანობა და ხშირი შემოდგომის ნალექები</li> <li>ჭრაქის, ნაცრისა და Botrytis-ის მაღალი რისკი</li> <li>მკვრივი ვარჯი და ლოკალური მიკროკლიმატური ჯიბეები</li> <li>რელიეფითა და რიგებით გამოწვეული RF დაფარვის ცვალებადობა</li> </ul> </div> <div class=\"vm-mini-panel\"> <div class=\"vm-section-title\">LoRa ტოპოლოგია &amp; BOM სტრუქტურა</div> <ul class=\"vm-list\"> <li><b>ტოპოლოგია:</b> Multi-gateway star / star-of-stars (P2P vs LoRaWAN ტესტირების ეტაპზე)</li> <li><b>მდგრადობა:</b> Store-and-forward კავშირის წყვეტისას, მზის ავტონომია და კვანძების დიაგნოსტიკა</li> <li><b>BOM ჯგუფები:</b> სენსორული კვანძები · მზის კვება · მეტეოსადგურები · კარიბჭე/Backhaul · დრონი &amp; სერვერი</li> </ul> </div> </div> <div class=\"vm-block\"> <div class=\"vm-section-title\">6-ფაზიანი განვითარების გზამკვლევი</div> <div class=\"vm-roadmap-grid\"> <div class=\"vm-step\"><span>01</span><strong>საველე აზომვა</strong><small>საზღვრები, რელიეფი, რიგები და საბაზისო ორთოფოტო</small></div> <div class=\"vm-step\"><span>02</span><strong>სენსორული პილოტი</strong><small>ESP32/SX1262 კვანძები, მეტეო და LoRa დაფარვის ტესტი</small></div> <div class=\"vm-step\"><span>03</span><strong>ტელემეტრიის ბირთვი</strong><small>დროითი შენახვა, QC და მოწყობილობების მონიტორინგი</small></div> <div class=\"vm-step\"><span>04</span><strong>რისკის მოდელები</strong><small>ლოკალური კალიბრაცია, ზონები და ადრეული გაფრთხილებები</small></div> <div class=\"vm-step\"><span>05</span><strong>4D ციფრული ტყუპი</strong><small>3D მოდელი, დროითი სლაიდერი და სითბური რუკები</small></div> <div class=\"vm-step\"><span>06</span><strong>რობოტიკის ინტეგრაცია</strong><small>დრონისა და სახმელეთო როვერის ავტონომიური აღქმა</small></div> </div> </div> <div class=\"vm-principles\"> <span class=\"vm-pr-pill\">საიმედოობა ავტონომიურობაზე წინ</span> <span class=\"vm-pr-pill\">ლოკალური კალიბრაცია</span> <span class=\"vm-pr-pill\">ახსნადი რისკ-ფაქტორები</span> <span class=\"vm-pr-pill\">მოდულური მასშტაბირება</span> <span class=\"vm-pr-pill\">ადამიანის საბოლოო კონტროლი</span> </div> <div class=\"vm-safety-note\"> <i class=\"fa-solid fa-shield-halved\"></i> <span><b>საინჟინრო პრინციპი:</b> პროგნოზული მოდელები წარმოადგენს აგრონომიული გადაწყვეტილების მხარდაჭერას და არა ლაბორატორიულ დიაგნოზს ან ავტომატური შეწამვლის ბრძანებას.</span> </div> </div>",
      "en": "<div class=\"vm-dossier\"> <div class=\"vm-quote\"> <div class=\"vm-quote-tag\">VINE-MIND-06 • TERROIR INTELLIGENCE</div> <div class=\"vm-quote-main\">“Where 20-year heritage Chkhaveri terroir meets 4D spatial intelligence.”</div> <p class=\"vm-quote-sub\">A living digital model of the vineyard that measures field conditions, tracks change across time, and grounds viticultural decisions in explainable data.</p> </div> <div class=\"vm-stats-grid\"> <div class=\"vm-stat\"><span class=\"vm-stat-k\">Location</span><span class=\"vm-stat-v\">Bakhvi, Guria</span></div> <div class=\"vm-stat\"><span class=\"vm-stat-k\">Scale</span><span class=\"vm-stat-v\">5–6 Hectares</span></div> <div class=\"vm-stat\"><span class=\"vm-stat-k\">Vine Count</span><span class=\"vm-stat-v\">~10,000 Vines</span></div> <div class=\"vm-stat\"><span class=\"vm-stat-k\">Interface</span><span class=\"vm-stat-v\">4D Digital Twin</span></div> </div> <div class=\"vm-two-col\"> <div class=\"vm-mini-panel\"> <div class=\"vm-section-title\">🎯 Viral Hook &amp; Luxury Positioning</div> <ul class=\"vm-list\"> <li><b>Viral Moment:</b> Scrub the 4D timeline across 3D vine rows and watch downy-mildew risk glow red across a forecast horizon validated against field observations.</li> <li><b>Dark Psych Angle:</b> Heritage Fear &amp; Terroir Prestige—supports traceability and premium brand trust when backed by verified records.</li> </ul> </div> <div class=\"vm-mini-panel\"> <div class=\"vm-section-title\">💰 Business Model &amp; Sticky Moat</div> <ul class=\"vm-list\"> <li><b>Who Pays &amp; Pricing:</b> Export wineries, luxury estates &amp; agri-grants ($4,500–$12,000 hardware kit + $350–$850/mo 4D Twin SaaS).</li> <li><b>Moat:</b> Physical LoRa mesh, custom DSM/DTM topography, and multi-season locally calibrated fungal curves.</li> </ul> </div> </div> <!-- VINE-MIND-DEAL --><div class=\"vm-two-col\"><div class=\"vm-mini-panel\"><div class=\"vm-section-title\">🎯 Viral Hook &amp; Luxury Positioning</div><ul class=\"vm-list\"><li><b>Viral Moment:</b> Scrub the 4D timeline across 3D vine rows and watch downy-mildew risk glow red across a 72-hour risk horizon, validated against field observations.</li><li><b>Dark Psych Angle:</b> Heritage Fear &amp; Terroir Prestige—digital vintage provenance turns rare bottles into higher-margin exports.</li></ul></div><div class=\"vm-mini-panel\"><div class=\"vm-section-title\">💰 Business Model &amp; Sticky Moat</div><ul class=\"vm-list\"><li><b>Who Pays &amp; Pricing:</b> Luxury wineries, estates &amp; agri-grants ($4.5k–$12k hardware kit + $350–$850/mo 4D Twin SaaS).</li><li><b>Moat:</b> Physical LoRa mesh, custom DSM/DTM terrain geometry, and multi-season locally calibrated pathogen curves.</li></ul></div></div> <div class=\"vm-block\"> <div class=\"vm-section-title\">Varietal Footprint &amp; System Context</div> <div class=\"vm-varieties\"> <div class=\"vm-var\"><strong>Chkhaveri</strong><span>~5,000 vines</span><em>Main established heritage block</em></div> <div class=\"vm-var\"><strong>Tsolikouri</strong><span>~4,000 vines</span><em>Newer planting</em></div> <div class=\"vm-var\"><strong>Tsitska</strong><span>~1,000 vines</span><em>Newer planting</em></div> </div> <p class=\"vm-body-text\">Low-power field nodes and weather stations continuously capture air, canopy, and soil telemetry. An <b>ESP32 + SX1262 LoRa</b> radio network links micro-zones across the terrain, fusing sensor streams with drone orthomosaics, DSM/DTM elevation surfaces, and 3D reconstruction inside a spatio-temporal 4D twin.</p> <p class=\"vm-note-muted\">Long-term expansion considers scaling the Chkhaveri block toward ~10,000 vines (baseline footprint remains ~10,000 vines total across all three varieties).</p> </div> <div class=\"vm-block\"> <div class=\"vm-section-title\">6-Layer Technical Architecture</div> <div class=\"vm-arch-grid\"> <div class=\"vm-arch-card\"><span class=\"vm-arch-num\">01 // FIELD SENSING</span><h5>Field Sensors &amp; Weather Stations</h5><p>Air temperature, relative humidity, leaf wetness, rainfall, wind speed/direction, solar radiation, and soil temperature/moisture.</p></div> <div class=\"vm-arch-card\"><span class=\"vm-arch-num\">02 // EDGE &amp; LORA</span><h5>Edge Nodes &amp; LoRa Network</h5><p>ESP32 + SX1262 transceiver, solar + BMS autonomy, IP67 enclosures. Earlier layout parameter: <code>2.5 m × 1.5 m</code> (pending on-site RF validation).</p></div> <div class=\"vm-arch-card\"><span class=\"vm-arch-num\">03 // DRONE 3D</span><h5>Drone Mapping &amp; 3D Reconstruction</h5><p>Georeferenced orthomosaic, Digital Surface/Terrain Models (DSM/DTM), 3D point cloud/mesh, and row-level block geometry.</p></div> <div class=\"vm-arch-card\"><span class=\"vm-arch-num\">04 // PREDICTIVE AI</span><h5>Predictive Disease Modeling</h5><p>Zonal probabilistic forecasts &amp; explainable drivers for <b>Downy Mildew</b> (<i>P. viticola</i>), <b>Powdery Mildew</b> (<i>E. necator</i>), and <b>Botrytis</b> (<i>B. cinerea</i>).</p></div> <div class=\"vm-arch-card\"><span class=\"vm-arch-num\">05 // 4D DIGITAL TWIN</span><h5>Interactive 4D Digital Twin</h5><p>3D terrain &amp; vine rows + time slider: live/historical telemetry timelines, microclimate fields, and spatial disease-risk heatmaps.</p></div> <div class=\"vm-arch-card\"><span class=\"vm-arch-num\">06 // AGRONOMY OPS</span><h5>Agronomic Decision Support</h5><p>Prioritized field scouting, early-warning notifications, and preventive intervention planning under human oversight.</p></div> </div> </div> <div class=\"vm-two-col\"> <div class=\"vm-mini-panel\"> <div class=\"vm-section-title\">Guria Site-Specific Challenges</div> <ul class=\"vm-list\"> <li>High ambient humidity &amp; frequent autumn rainfall</li> <li>Elevated pressure from downy mildew, powdery mildew &amp; Botrytis</li> <li>Dense canopy creating distinct internal microclimate pockets</li> <li>Terrain &amp; vine-row geometry impacting RF link budgets</li> </ul> </div> <div class=\"vm-mini-panel\"> <div class=\"vm-section-title\">LoRa Topology &amp; 5-Group BOM Scope</div> <ul class=\"vm-list\"> <li><b>Topology:</b> Multi-gateway star / star-of-stars (P2P vs LoRaWAN selected after site RF survey)</li> <li><b>Resilience:</b> Store-and-forward outage buffering, solar autonomy &amp; per-node health monitoring</li> <li><b>BOM Scope:</b> Sensor Nodes · Solar/Battery Power · Weather Stations · Gateways/Backhaul · Drone &amp; Central Compute</li> </ul> </div> </div> <div class=\"vm-block\"> <div class=\"vm-section-title\">6-Phase Development Roadmap</div> <div class=\"vm-roadmap-grid\"> <div class=\"vm-step\"><span>01</span><strong>Site Survey</strong><small>Boundaries, terrain, row map &amp; baseline orthomosaic</small></div> <div class=\"vm-step\"><span>02</span><strong>Network Pilot</strong><small>ESP32/SX1262 pilot nodes, weather station &amp; RF map</small></div> <div class=\"vm-step\"><span>03</span><strong>Data Platform</strong><small>Time-series ingestion, QC &amp; hardware health dashboards</small></div> <div class=\"vm-step\"><span>04</span><strong>Risk Models</strong><small>Locally calibrated probability zones &amp; early warnings</small></div> <div class=\"vm-step\"><span>05</span><strong>4D Digital Twin</strong><small>3D spatial twin, time slider &amp; risk heatmaps</small></div> <div class=\"vm-step\"><span>06</span><strong>Field Robotics</strong><small>Drone &amp; ground-rover perception feeding twin updates</small></div> </div> </div> <div class=\"vm-principles\"> <span class=\"vm-pr-pill\">Reliability before autonomy</span> <span class=\"vm-pr-pill\">Local-data calibration</span> <span class=\"vm-pr-pill\">Explainable risk factors</span> <span class=\"vm-pr-pill\">Modular scaling</span> <span class=\"vm-pr-pill\">Human oversight</span> </div> <div class=\"vm-safety-note\"> <i class=\"fa-solid fa-shield-halved\"></i> <span><b>Safety Guardrail:</b> Predictive models provide agronomic decision support—they are not laboratory diagnoses or autonomous spraying commands.</span> </div> </div>"
    },
    "demoLive": true
  },
  {
    "id": "07",
    "cat": "agtech",
    "s": "prototype",
    "flagship": false,
    "n": {
      "ge": "VINE MIND FieldGrid — ვენახის საველე ავტონომია",
      "en": "VINE MIND FieldGrid — Estate Telemetry & Rover Suite"
    },
    "statusLabel": {
      "ge": "ინტეგრირებული პროტოტიპი",
      "en": "Integrated Prototype"
    },
    "tagline": {
      "ge": "12 მზის კვანძი, ნიადაგის გაზომვები და მობილური სკაუტი ერთ ქსელში — ვენახის თითოეული ზონა გაზომვად ოპერაციულ ერთეულად იქცევა.",
      "en": "Twelve solar nodes, root-zone sensing, and a mobile scout in one network—turn every vineyard zone into a measurable operating unit."
    },
    "highlights": {
      "ge": [
        "ვენახები / აგრო-მამულები",
        "საპილოტე პაკეტი: BOM-ის მიხედვით",
        "LoRa FieldGrid + Rover"
      ],
      "en": [
        "Vineyards / Estate Operators",
        "Pilot package: BOM-based",
        "LoRa FieldGrid + Rover"
      ]
    },
    "d": {
      "ge": "მოდულური საველე ინფრასტრუქტურა, რომელიც აერთიანებს 12-კვანძიან მზის LoRa ქსელს, მიკროკლიმატის სენსორებს, ფესვთა ზონის ტენიანობის/EC მონიტორინგს და როვერის ინსპექციის ფენას. NPK მონაცემები მიიღება კალიბრირებული მეთოდებითა და პერიოდული ლაბორატორიული გადამოწმებით.",
      "en": "Modular field infrastructure combining a 12-node solar LoRa grid, microclimate sensing, root-zone moisture/EC monitoring, and a rover inspection layer. NPK values are handled through calibrated methods and periodic laboratory verification rather than assumed accuracy from low-cost probes."
    },
    "t": [
      "ESP32-S3",
      "SX1262 LoRa",
      "12 Solar Nodes",
      "Leaf Wetness",
      "Root-Zone Moisture / EC",
      "Gateway + MQTT",
      "RTK / Nav2 Interface",
      "Store-and-Forward"
    ],
    "demo": "Demo/AgTech/07-precision-vineyard-systems-suite.html",
    "dossier": {
      "buyer": {
        "ge": "ვენახები, აგრო-მამულები და აგრონომიული სერვისები",
        "en": "Vineyards, agricultural estates, and agronomy service providers"
      },
      "ticket": {
        "ge": "საპილოტე ფასი განისაზღვრება კვანძების რაოდენობითა და საველე BOM-ით",
        "en": "Pilot pricing is scoped by node count and site-specific bill of materials"
      },
      "moat": {
        "ge": "დაგროვილი მიკროზონური ტელემეტრია, მოწყობილობის ჯანმრთელობის ისტორია და ნაკვეთის RF რუკა",
        "en": "Accumulated micro-zone telemetry, device-health history, and site-specific RF maps"
      },
      "hook": {
        "ge": "ერთი რუკა გაჩვენებს სად იცვლება ნიადაგი, მიკროკლიმატი და საველე მდგომარეობა — რიგების დონემდე.",
        "en": "One live field map shows where soil, microclimate, and crop conditions diverge—down to the row level."
      },
      "psych": {
        "ge": "ვარაუდის ნაცვლად ოპერატორს ეძლევა გაზომვადი სურათი და გამჭვირვალე გაურკვევლობა.",
        "en": "Replace guesswork with measured field context and explicit uncertainty."
      },
      "luxury": {
        "ge": "მოდულური, სერვისირებადი საველე ინფრასტრუქტურა კომერციული მამულებისთვის.",
        "en": "A modular, serviceable field-infrastructure suite for commercial estates."
      },
      "mech": {
        "ge": "ESP32-S3 კვანძები, SX1262 LoRa, მზის კვება, IP67 კორპუსები, გეითვეი, MQTT და მონაცემთა ხარისხის კონტროლი.",
        "en": "ESP32-S3 nodes, SX1262 LoRa, solar power, IP67 enclosures, gateway, MQTT, and telemetry quality control."
      },
      "edge": {
        "ge": "კვანძების ჯანმრთელობის მონიტორინგი, Store-and-Forward და ერთიანი მოწყობილობის პროფილი ამცირებს ოპერაციულ ქაოსს.",
        "en": "Node-health monitoring, store-and-forward buffering, and a unified device profile reduce deployment and maintenance friction."
      },
      "guard": {
        "ge": "სენსორების ზუსტი განლაგება, RF დაფარვა და ნიადაგის მაჩვენებლები მოწმდება ადგილზე; NPK-ის გადაწყვეტილებები ლაბორატორიულ კალიბრაციას საჭიროებს.",
        "en": "Sensor placement, RF coverage, and soil readings are validated on site; nutrient decisions require laboratory calibration."
      },
      "extra": {
        "ge": "12-კვანძიანი განლაგება არის საწყისი კონფიგურაცია და არა უნივერსალური წესი. ქსელის ტოპოლოგია შეირჩევა RF survey-ის, რელიეფისა და მცენარეული საფარის მიხედვით.",
        "en": "The 12-node layout is a pilot configuration, not a universal rule. Network topology is selected after an RF survey of terrain and canopy conditions."
      }
    },
    "demoLive": true
  },
  {
    "id": "10",
    "cat": "robotics",
    "s": "prototype",
    "flagship": false,
    "n": {
      "ge": "AirNet — ინდუსტრიული დაცვისა და ტელემეტრიის კონტროლერი",
      "en": "AirNet — Sovereign Industrial Telemetry & Failsafe Box"
    },
    "statusLabel": {
      "ge": "საინჟინრო აგება",
      "en": "Engineering Build"
    },
    "tagline": {
      "ge": "როცა Wi-Fi ითიშება და მარანი ან სამაცივრე ღამის 3-ზე კვდება, იაფი გაჯეტები დუმან — AirNet SMS-ით რეკავს და რელეს თიშავს.",
      "en": "When Wi-Fi dies and cold storage fails at 3 AM, cheap gadgets go silent—AirNet fires cellular SMS alerts and flips safety relays."
    },
    "highlights": {
      "ge": [
        "მარნები / საწყობები",
        "$450–$950 + $39/თვე",
        "DIN-რეილ ფარი"
      ],
      "en": [
        "Wineries / Cold-Chain",
        "$450–$950 + $39/mo",
        "Hardwired Failsafe"
      ]
    },
    "d": {
      "ge": "10-არხიანი ინდუსტრიული კონტროლერი კასტომ PCB-ზე: ზღვრული კონტროლი, ავტომატური რელეები და რეზერვირებული SMS განგაში.",
      "en": "10-channel embedded industrial controller on custom PCB delivering threshold telemetry, relay cutoffs, and cellular SMS alerts."
    },
    "t": [
      "ESP32",
      "10 Sensor Channels",
      "Custom PCB",
      "SMS Alerts",
      "Relay Control"
    ],
    "demo": "Demo/Robotics-Hardware/10-airnet-industrial-monitoring-controller.html",
    "dossier": {
      "buyer": {
        "ge": "მარნები / საწყობები",
        "en": "Wineries / Cold-Chain"
      },
      "ticket": {
        "ge": "$450–$950 + $39/თვე",
        "en": "$450–$950 + $39/mo"
      },
      "moat": {
        "ge": "DIN-რეილ ფარი",
        "en": "Hardwired Failsafe"
      },
      "hook": {
        "ge": "გამოაძრე ინტერნეტის კაბელი — AirNet მაინც გწერს SMS-ს წამებში და იცავს $50k-იან მარაგს.",
        "en": "Cut the internet line—AirNet still fires cellular SMS alarms in seconds and flips physical safety relays."
      },
      "psych": {
        "ge": "კატასტროფის დაზღვევა — ერთი გადარჩენილი ღვინის ტანკი ან სამაცივრე 20x აბრუნებს ფასს.",
        "en": "Catastrophe Insurance—saving one temperature-sensitive tank pays back the unit 20x."
      },
      "luxury": {
        "ge": "უკომპრომისო ინდუსტრიული ფარი მარნების, ფარმა-საწყობებისა და საწარმოებისთვის.",
        "en": "Industrial-grade failsafe guardian engineered for critical storage and processing."
      },
      "mech": {
        "ge": "ESP32 + 10 სენსორული არხი + ფიზიკური რელეს კომუტაცია და ფიჭური რეზერვი.",
        "en": "Custom 10-channel PCB integrating analog/digital sensing, relay switching, and cellular backup."
      },
      "edge": {
        "ge": "ფიზიკური ელექტრო-გაყვანილობა, ზღვრების ლოგიკა და უსაფრთხოების აუდიტ-ლოგები.",
        "en": "Hardwired DIN-rail integration, custom escalation rules, and redundant alert logs."
      },
      "guard": {
        "ge": "საინჟინრო აგება — კვებისა და რელეების დატვირთვა ტესტირდება კონკრეტულ ობიექტზე.",
        "en": "Engineering build; electrical load ratings and failsafe cutoffs are site-validated."
      }
    },
    "demoLive": true
  },
  {
    "id": "63",
    "cat": "vision",
    "s": "active",
    "flagship": true,
    "n": {
      "ge": "Smart View — რესტორნის სივრცითი AI & შემოსავლის ძრავა",
      "en": "Smart View — Spatial Hospitality Intelligence & Revenue Engine"
    },
    "statusLabel": {
      "ge": "აქტიური სისტემა • 10x ROI",
      "en": "Active System • 10x ROI"
    },
    "tagline": {
      "ge": "ნუ დაკარგავთ პარასკევის 20%-იან მარჟას მიმტანის დაგვიანებაზე: არსებული CCTV გადაიქცევა მაგიდების ბრუნვის ტვინად.",
      "en": "Stop losing 20% weekend margin to slow service: turn existing CCTV into an autonomous table-turnover and SLA engine."
    },
    "highlights": {
      "ge": [
        "რესტორნები / ჰოტელი",
        "$299–$799/თვე",
        "7+ RTSP & PWA"
      ],
      "en": [
        "Dining / Hotels",
        "$299–$799/mo",
        "7+ RTSP & PWA"
      ]
    },
    "d": {
      "ge": "რეალურ დროში Edge კომპიუტერული ხედვა რესტორნებისთვის: 7+ კამერის ანალიზი, მისალმების SLA, მაგიდის მკვდარი დრო და ხელის აწევით გამოძახება.",
      "en": "Real-time Edge CV turning legacy restaurant CCTV into a service-speed brain: monitors 7+ feeds concurrently, greeting SLAs, turnover dead time, and hand-raise summons."
    },
    "t": [
      "YOLOv11",
      "GPU Micro-Batch",
      "BoT-SORT",
      "Pose Estimation",
      "Waiter PWA",
      "Privacy Blur"
    ],
    "demo": "Demo/Computer-Vision/63-smart-view-spatial-hospitality.html",
    "dossier": {
      "buyer": {
        "ge": "რესტორნები / ჰოტელი",
        "en": "Dining / Hotels"
      },
      "ticket": {
        "ge": "$299–$799/თვე",
        "en": "$299–$799/mo"
      },
      "moat": {
        "ge": "7+ RTSP & PWA",
        "en": "7+ RTSP & PWA"
      },
      "hook": {
        "ge": "არსებული $90-იანი CCTV კამერები იქცევა ავტონომიურ $5,000/თვიან სერვის-დირექტორად ახალი სენსორების გარეშე.",
        "en": "Legacy $90 CCTV feeds turned into an autonomous revenue director—zero new hardware sensors required."
      },
      "psych": {
        "ge": "დამალული შემოსავლის დაბრუნება — პიკში +1–2 მაგიდის ბრუნი დღეში იძლევა 10x+ თვიურ ROI-ს.",
        "en": "Invisible Margin Recovery—+1–2 extra peak table turns per day yields 10x+ monthly ROI."
      },
      "luxury": {
        "ge": "Edge Efficiency & Service Precision: 7+ ნაკადი ერთ 6GB VRAM სერვერზე სახეების Privacy Blur-ით.",
        "en": "White-glove Spatial Revenue Engine processing 7+ feeds on a 6GB VRAM Edge box with live Privacy Blur."
      },
      "mech": {
        "ge": "1-ნაბიჯიანი პოლიგონის კალიბრაცია, State Machine ტაიმერები, ხელის აწევის რადარი და Waiter PWA.",
        "en": "1-step polygon calibration, deterministic lifecycle state machine, pose hand-raise summons, and Waiter PWA."
      },
      "edge": {
        "ge": "დარბაზის კალიბრირებული პოლიგონები, პერსონალის Waiter PWA ჩვევა და WAL SQLite სტატისტიკა.",
        "en": "Calibrated dining polygons, staff PWA adoption, and Wilson-CI SLA benchmarking."
      },
      "guard": {
        "ge": "აქტიური სისტემა — სახეები იბლარება რეალურ დროში Edge მოწყობილობაზე.",
        "en": "Active system with real-time guest face Privacy Blur and local on-premise execution."
      },
      "extra": {
        "ge": "<b>დამატებითი მოდულები:</b> 1-ნაბიჯიანი კალიბრაცია (მინ. 3 წერტილი) · Multi-Section Mapping (Main Hall, Terrace, VIP) · Reset Dead Time აღრიცხვა · P90 &amp; Wilson 95% CI ანალიტიკა · n8n &amp; Telegram Webhook.",
        "en": "<b>Core Capabilities:</b> 1-Step Calibration (3-pt polygon) · Multi-Section Mapping (Main Hall, Terrace, VIP) · Reset Dead Time Tracking · P90 &amp; Wilson 95% CI Analytics · n8n &amp; Telegram Webhooks."
      }
    },
    "demoLive": true
  },
  {
    "id": "11",
    "cat": "vision",
    "s": "concept",
    "flagship": false,
    "n": {
      "ge": "Smart Gym — პრემიუმ კლუბის AI ბიომექანიკა",
      "en": "Smart Gym — Private Club Biomechanics & Retention OS"
    },
    "statusLabel": {
      "ge": "კონცეფცია / დემო",
      "en": "Concept / Demo"
    },
    "tagline": {
      "ge": "ტრავმირებული ან მოწყენილი წევრი აუქმებს აბონემენტს — კამერა ყოველ დანადგარს VIP პერსონალურ მწვრთნელად აქცევს.",
      "en": "Injured or plateaued members quietly churn—turn overhead cameras into a contactless VIP biomechanics coach."
    },
    "highlights": {
      "ge": [
        "პრემიუმ ფიტნეს კლუბები",
        "$490–$1,190/თვე კლუბზე",
        "წევრის ფორმის ისტორია"
      ],
      "en": [
        "Luxury Health Clubs",
        "$490–$1,190/mo per Club",
        "Member Progress Vault"
      ]
    },
    "d": {
      "ge": "პრემიუმ კლუბების ხედვის სისტემა: ზომავს ვარჯიშის ტექნიკას, ითვლის გამეორებებს და აჩვენებს ტრენაჟორების რეალურ დატვირთვას.",
      "en": "Privacy-preserving computer vision scoring lifting form, counting reps, and exposing equipment bottlenecks without storing faces."
    },
    "t": [
      "YOLOv8",
      "Pose Estimation",
      "MediaPipe",
      "Occupancy AI",
      "B2B Club SaaS"
    ],
    "demo": "Demo/Computer-Vision/11-smart-gym-ai-fitness.html",
    "dossier": {
      "buyer": {
        "ge": "პრემიუმ ფიტნეს კლუბები",
        "en": "Luxury Health Clubs"
      },
      "ticket": {
        "ge": "$490–$1,190/თვე კლუბზე",
        "en": "$490–$1,190/mo per Club"
      },
      "moat": {
        "ge": "წევრის ფორმის ისტორია",
        "en": "Member Progress Vault"
      },
      "hook": {
        "ge": "მიდი შტანგასთან — კამერა ითვლის გამეორებებს, აფასებს კუთხეს და გიგზავნის Story-ში გასაზიარებელ რეპორტს.",
        "en": "Step under any rack—ceiling vision scores depth, counts reps, and sends a shareable biometric summary."
      },
      "psych": {
        "ge": "ეგო და წევრების შენარჩუნება — VIP კონტროლი ზრდის ლოიალობას და ამცირებს ტრავმის რისკს.",
        "en": "Ego Validation & Retention—members crave feedback telemetry while owners stop silent cancellations."
      },
      "luxury": {
        "ge": "უხილავი პერსონალური ბიომექანიკის ოსტატი ბუტიკური და პრემიუმ კლუბებისთვის.",
        "en": "Invisible private biomechanics OS crafted for high-membership luxury clubs."
      },
      "mech": {
        "ge": "პოზის წერტილოვანი შეფასება, გამეორებების კადენცია და დარბაზის დატვირთვის სითბური რუკა.",
        "en": "Real-time skeleton joint tracking, rep cadence extraction, and floor machine occupancy telemetry."
      },
      "edge": {
        "ge": "კლუბის აპლიკაციაში დაგროვილი პროგრესის ისტორია და დანადგარების ROI ანალიტიკა.",
        "en": "Embedded member workout histories and machine utilization heatmaps."
      },
      "guard": {
        "ge": "კონცეფცია — არასამედიცინო ბიომექანიკური უკუკავშირი სახეების შენახვის გარეშე.",
        "en": "Concept stage; non-diagnostic posture feedback preserving strict patron visual privacy."
      }
    },
    "demoLive": true
  },
  {
    "id": "12",
    "cat": "vision",
    "s": "prototype",
    "flagship": false,
    "n": {
      "ge": "AI პარკინგის ოპერაციული ორაკული",
      "en": "AI Parking Oracle & Revenue Telemetry"
    },
    "statusLabel": {
      "ge": "პროტოტიპის მიმართულება",
      "en": "Prototype Direction"
    },
    "tagline": {
      "ge": "ასფალტის სენსორი ადგილზე $400 ღირს — ერთი AI სკრიპტი ძველ კამერას წამებში 120-ადგილიან რუკად აქცევს.",
      "en": "Ground-loop sensors cost $400 per bay and tear up asphalt—one vision script unlocks legacy CCTV across 120 bays in minutes."
    },
    "highlights": {
      "ge": [
        "მოლები / აეროპორტები",
        "$299–$990/თვე ლოკაციაზე",
        "პოლიგონები & შლაგბაუმი"
      ],
      "en": [
        "Malls / Airports / Cities",
        "$299–$990/mo per Lot",
        "Polygon & Barrier API"
      ]
    },
    "d": {
      "ge": "სტანდარტული CCTV ნაკადიდან რეალურ დროში თავისუფალი ადგილების, დგომის დროისა და დატვირთვის აღრიცხვა მიწის გათხრის გარეშე.",
      "en": "Converts ordinary RTSP security feeds into live bay occupancy, dwell monetization, and routing with zero asphalt trenching."
    },
    "t": [
      "YOLOv8",
      "OpenCV",
      "RTSP Stream",
      "Slot Mapping",
      "Zero Retrofit"
    ],
    "demo": "Demo/Computer-Vision/12-ai-parking-monitor-occupancy.html",
    "dossier": {
      "buyer": {
        "ge": "მოლები / აეროპორტები",
        "en": "Malls / Airports / Cities"
      },
      "ticket": {
        "ge": "$299–$990/თვე ლოკაციაზე",
        "en": "$299–$990/mo per Lot"
      },
      "moat": {
        "ge": "პოლიგონები & შლაგბაუმი",
        "en": "Polygon & Barrier API"
      },
      "hook": {
        "ge": "ნახე როგორ იქცევა $90-იანი სათვალთვალო კამერა 120 პარკინგის ადგილის ცოცხალ ორაკულად გათხრის გარეშე.",
        "en": "Watch a single cheap security camera morph into a 120-space live parking oracle with zero digging."
      },
      "psych": {
        "ge": "CAPEX შოკის მოხსნა — მყიდველი ზოგავს ათიათასობით დოლარს ინფრასტრუქტურულ მონტაჟზე.",
        "en": "CAPEX Elimination—removes $50k+ civil trenching costs so commercial estates deploy fast."
      },
      "luxury": {
        "ge": "ნულოვანი რეტროფიტის ურბანული მობილობის ძრავა A-კლასის ობიექტებისთვის.",
        "en": "Zero-retrofit parking intelligence built for Class-A malls, towers, and airports."
      },
      "mech": {
        "ge": "RTSP დეკოდირება, ავტომობილების დეტექცია და პერსპექტიულ პოლიგონებზე დაპროეცირება.",
        "en": "Live RTSP ingestion projecting vehicle detections onto calibrated overhead bay polygons."
      },
      "edge": {
        "ge": "მრავალკამერიანი პოლიგონების კალიბრაცია და შლაგბაუმ/ბილინგ API ინტეგრაცია.",
        "en": "Calibrated lot geometry wired directly into barrier gates and dynamic pricing APIs."
      },
      "guard": {
        "ge": "პროტოტიპის მიმართულება — სიზუსტე კალიბრირდება კამერის კუთხისა და განათების მიხედვით.",
        "en": "Prototype direction; detection thresholds calibrate to site camera elevation and night lighting."
      }
    },
    "demoLive": true
  },
  {
    "id": "13",
    "cat": "vision",
    "s": "prototype",
    "flagship": false,
    "n": {
      "ge": "რეალური დროის ხედვის & დევნის R&D ლაბორატორია",
      "en": "Real-Time Vision & Edge SDK Benchmark Lab"
    },
    "statusLabel": {
      "ge": "მოქმედი ლაბორატორია",
      "en": "Working Lab"
    },
    "tagline": {
      "ge": "Enterprise კლიენტები $100k-ს არ დებენ სლაიდებში — ცოცხალი sub-15ms Edge დემო ტექნიკურ უნდობლობას კლავს.",
      "en": "Enterprise buyers don’t risk budgets on slide decks—live sub-15ms Edge tracking demos close technical due diligence on the spot."
    },
    "highlights": {
      "ge": [
        "OEM / Enterprise R&D",
        "$4.5k–$15k SDK სპრინტი",
        "TensorRT Edge მილსადენი"
      ],
      "en": [
        "Hardware OEMs / R&D",
        "$4.5k–$15k SDK Sprint",
        "Sub-15ms Edge Pipelines"
      ]
    },
    "d": {
      "ge": "ვიზუალური გამოთვლების ბენჩმარკ-ლაბორატორია: მრავალობიექტიანი დევნა, სახის ბადე და ჟესტები დაბალ ლატენტობაზე.",
      "en": "High-speed visual computing lab benchmarking multi-object tracking, 468-point facial meshes, and hand tracking on Edge devices."
    },
    "t": [
      "YOLOv8",
      "DeepSORT",
      "MediaPipe",
      "Face Mesh",
      "Edge SDK"
    ],
    "demo": "Demo/Computer-Vision/13-real-time-vision-tracking-lab.html",
    "dossier": {
      "buyer": {
        "ge": "OEM / Enterprise R&D",
        "en": "Hardware OEMs / R&D"
      },
      "ticket": {
        "ge": "$4.5k–$15k SDK სპრინტი",
        "en": "$4.5k–$15k SDK Sprint"
      },
      "moat": {
        "ge": "TensorRT Edge მილსადენი",
        "en": "Sub-15ms Edge Pipelines"
      },
      "hook": {
        "ge": "YOLOv8 + DeepSORT + 468-წერტილოვანი სახის ბადე ერთ ეკრანზე — ნულოვანი ჯიტერი Edge მოწყობილობაზე.",
        "en": "Live split-screen Edge benchmark: YOLOv8, DeepSORT, and 468-point Face Mesh locked at minimal latency."
      },
      "psych": {
        "ge": "საინჟინრო უპირატესობის დემონსტრირება — ცოცხალი FPS და სტაბილურობა წყვეტს ფასზე ვაჭრობას.",
        "en": "Undeniable Technical Authority—live benchmark stability silences enterprise skepticism instantly."
      },
      "luxury": {
        "ge": "კერძო Computer Vision R&D აქსელერატორი მაღალი დატვირთვის პროდუქტებისთვის.",
        "en": "Proprietary Vision Accelerator powering bespoke high-throughput B2B deployments."
      },
      "mech": {
        "ge": "ინფერენსის სიჩქარის ბენჩმარკინგი, ბოქსების რყევის შემცირება და ოპტიკური ნაკადი.",
        "en": "Edge latency profiling, bounding-box anti-jitter smoothing, and low-latency optical flow."
      },
      "edge": {
        "ge": "აპარატურაზე ოპტიმიზებული TensorRT/Edge კონვეიერები და მრავალჯერ გამოყენებადი SDK.",
        "en": "Hardware-tuned TensorRT weights and modular edge inference SDKs."
      },
      "guard": {
        "ge": "მოქმედი ლაბორატორია შიდა ვალიდაციისა და B2B ტექნიკური დემონსტრაციებისთვის.",
        "en": "Working internal R&D lab designed for live benchmarking and client due diligence."
      }
    },
    "demoLive": true
  },
  {
    "id": "14",
    "cat": "apps",
    "s": "concept",
    "flagship": false,
    "n": {
      "ge": "GuriaGo — რეგიონული კომერციისა და ლოგისტიკის მონოპოლია",
      "en": "GuriaGo — Regional Commerce & Last-Mile Monopoly"
    },
    "statusLabel": {
      "ge": "პროდუქტის კონცეფცია",
      "en": "Product Concept"
    },
    "tagline": {
      "ge": "თბილისური აპები სოფლებში კვდებიან — გურიის რელიეფზე მორგებული სისტემა მთელ რეგიონულ მიწოდებას იპყრობს.",
      "en": "Capital-city delivery clones fail in rural terrain—owning last-mile dispatch across Ozurgeti & Guria builds an unassailable moat."
    },
    "highlights": {
      "ge": [
        "მერჩანტები + მომხმარებელი",
        "12–18% Take-Rate",
        "სოფლის მიკრო-კოორდინატები"
      ],
      "en": [
        "Local Merchants + Users",
        "12–18% Fee + Delivery",
        "Rural Routing & Couriers"
      ]
    },
    "d": {
      "ge": "სამმხრივი რეგიონული კომერციისა და მიტანის არქიტექტურა ოზურგეთისა და სოფლებისთვის: მომხმარებელი, კურიერი და ადმინისტრაცია.",
      "en": "Three-sided regional commerce and delivery OS engineered for Ozurgeti and surrounding villages, built for patchy cellular coverage."
    },
    "t": [
      "React Native",
      "Dispatch Engine",
      "Rural Logistics",
      "Courier Routing",
      "Local Commerce"
    ],
    "demo": "Demo/Apps-Platforms/14-guriago-regional-delivery-platform.html",
    "dossier": {
      "buyer": {
        "ge": "მერჩანტები + მომხმარებელი",
        "en": "Local Merchants + Users"
      },
      "ticket": {
        "ge": "12–18% Take-Rate",
        "en": "12–18% Fee + Delivery"
      },
      "moat": {
        "ge": "სოფლის მიკრო-კოორდინატები",
        "en": "Rural Routing & Couriers"
      },
      "hook": {
        "ge": "პირველი მიტანის აპი, რომელიც სოფლის კარამდე მიდის — იქ, სადაც მეგა-აპები არ მუშაობენ.",
        "en": "Where mega-apps refuse to drive—one tap routes groceries, meds, and hot food straight to rural Guria doorsteps."
      },
      "psych": {
        "ge": "ცისფერი ოკეანის მონოპოლია — კონკურენტების არარსებობა გაძლევს 100%-იან რეგიონულ ლოიალობას.",
        "en": "Blue-Ocean Monopoly—zero big-tech rivalry lets you lock in regional habit and merchant loyalty."
      },
      "luxury": {
        "ge": "რეგიონული ციფრული ინფრასტრუქტურა სოფლის ლოგისტიკასა და ჰიბრიდულ ანგარიშსწორებაზე.",
        "en": "Essential regional commerce infrastructure purpose-built for rugged last-mile reliability."
      },
      "mech": {
        "ge": "შეკვეთების დისპეტჩერი, ნაღდი/უნაღდო ბილინგი და სუსტ ინტერნეტზე ოპტიმიზებული UI.",
        "en": "Multi-village courier dispatch, cash/card settlement, and low-bandwidth mobile workflows."
      },
      "edge": {
        "ge": "სოფლის არაფორმალური მისამართების ბაზა, კურიერების სიმჭიდროვე და მერჩანტის POS კავშირი.",
        "en": "Proprietary village micro-coordinates, local courier density, and merchant order workflows."
      },
      "guard": {
        "ge": "პროდუქტის კონცეფცია — საჭიროებს საწყისი კურიერებისა და მერჩანტების პილოტს ოზურგეთში.",
        "en": "Product concept ready for local merchant onboarding and dispatch unit-economics pilot."
      }
    },
    "demoLive": true
  },
  {
    "id": "15",
    "cat": "apps",
    "s": "concept",
    "flagship": false,
    "n": {
      "ge": "ჭკვიანი სტადიონი — Matchday შემოსავლის ექსპერტ-სისტემა",
      "en": "Smart Stadium — Matchday Revenue & Crowd OS"
    },
    "statusLabel": {
      "ge": "კონცეპტუალური დიზაინი",
      "en": "Concept Design"
    },
    "tagline": {
      "ge": "ფანები შესვენების 20 წუთს რიგში კარგავენ და არაფერს ყიდულობენ — ადგილიდან შეკვეთა 30%-ით ზრდის ხარჯს.",
      "en": "Fans waste halftime trapped in dead queues instead of spending—in-seat ordering and live gate routing boost per-fan spend 30%."
    },
    "highlights": {
      "ge": [
        "კლუბები / არენები",
        "$1.5k–$4k/თვე + 3%",
        "ფანის საფულე & ტურნიკეტი"
      ],
      "en": [
        "Sports Clubs / Arenas",
        "$1.5k–$4k/mo + 3% Fee",
        "Fan Wallets & Gate IoT"
      ]
    },
    "d": {
      "ge": "ციფრული სტადიონის ეკოსისტემა: ელექტრონული ბილეთები, ტურნიკეტების გამტარობა, სერვისები და IoT ტელემეტრია ერთ PWA-ში.",
      "en": "Digital venue platform connecting live match schedules, in-seat concession services, e-ticketing, and stadium crowd telemetry."
    },
    "t": [
      "Mobile PWA",
      "Event Telemetry",
      "Fan Commerce",
      "Crowd Flow",
      "IoT Venue"
    ],
    "demo": "Demo/Apps-Platforms/15-smart-stadium-digital-ecosystem.html",
    "dossier": {
      "buyer": {
        "ge": "კლუბები / არენები",
        "en": "Sports Clubs / Arenas"
      },
      "ticket": {
        "ge": "$1.5k–$4k/თვე + 3%",
        "en": "$1.5k–$4k/mo + 3% Fee"
      },
      "moat": {
        "ge": "ფანის საფულე & ტურნიკეტი",
        "en": "Fan Wallets & Gate IoT"
      },
      "hook": {
        "ge": "შეუკვეთე სასმელი ადგილიდან, გაიარე თავისუფალი შესასვლელით და მიიღე მატჩის დროის VIP შეთავაზება.",
        "en": "Order halftime drinks from your seat, glide through open gates via live telemetry, and unlock matchday drops."
      },
      "psych": {
        "ge": "მატჩის დღის გაშვებული მოგება — ყოველი 20,000-იანი თამაში კარგავს შემოსავალს რიგების გამო.",
        "en": "Matchday Leakage—every 20,000-seat game bleeds concession revenue when fans abandon slow queues."
      },
      "luxury": {
        "ge": "ევროპული დონის Matchday VIP გამოცდილება ნებისმიერი არენისა და კლუბისთვის.",
        "en": "Premier-tier digital venue OS upgrading ordinary stadiums into frictionless revenue arenas."
      },
      "mech": {
        "ge": "მობილური PWA, ტურნიკეტების გამტარობის ანალიტიკა და რეალურ დროში პუშ-შეტყობინებები.",
        "en": "Frictionless mobile PWA paired with gate throughput sensors and dynamic fan notifications."
      },
      "edge": {
        "ge": "ფანების ლოიალობის საფულე, IoT ტურნიკეტების დატა და სპონსორების სარეკლამო ინვენტარი.",
        "en": "Embedded fan loyalty wallets, turnstile sensor feeds, and matchday sponsor inventory."
      },
      "guard": {
        "ge": "კონცეპტუალური დიზაინი — საპილოტე ინტეგრაცია ერთ კონკრეტულ სტადიონზე.",
        "en": "Concept design ready for single-venue pilot deployment and concession POS hookup."
      }
    },
    "demoLive": true
  },
  {
    "id": "16",
    "cat": "apps",
    "s": "concept",
    "flagship": false,
    "n": {
      "ge": "Nino ავტოსკოლა — ქართული AI მართვის ინსტრუქტორი",
      "en": "Nino Driving School — Georgian AI Exam Copilot"
    },
    "statusLabel": {
      "ge": "პროდუქტის დიზაინი",
      "en": "Product Design"
    },
    "tagline": {
      "ge": "გამოცდაზე ჩაჭრა კვირებს, ფულს და თავმოყვარეობას წვავს — ქართული ხმოვანი AI ოფიციალურ მარშრუტებზე გავარჯიშებს.",
      "en": "Failing the driving exam burns weeks, cash, and pride—a calm Georgian voice AI on official routes locks in first-try mastery."
    },
    "highlights": {
      "ge": [
        "მოსწავლეები / ავტოსკოლები",
        "$29–$59 / $299/თვე სკოლა",
        "ოფიციალური GPS მარშრუტები"
      ],
      "en": [
        "Learners / Driving Schools",
        "$29–$59 / $299/mo Fleet",
        "Official Exam GPS Logs"
      ]
    },
    "d": {
      "ge": "მართვის სწავლების პლატფორმა ქართულენოვანი ხმოვანი ასისტენტით, 3 საგამოცდო GPS მარშრუტითა და შეცდომების ავტომატური შეფასებით.",
      "en": "Driving coach tablet app featuring real-time Georgian voice guidance across official exam routes with automated error scoring."
    },
    "t": [
      "Georgian Voice",
      "3 Exam Routes",
      "Tablet Interface",
      "GPS Tracking",
      "Error Scoring"
    ],
    "demo": "Demo/Apps-Platforms/16-nino-driving-school-ai.html",
    "dossier": {
      "buyer": {
        "ge": "მოსწავლეები / ავტოსკოლები",
        "en": "Learners / Driving Schools"
      },
      "ticket": {
        "ge": "$29–$59 / $299/თვე სკოლა",
        "en": "$29–$59 / $299/mo Fleet"
      },
      "moat": {
        "ge": "ოფიციალური GPS მარშრუტები",
        "en": "Official Exam GPS Logs"
      },
      "hook": {
        "ge": "ქართულად მოსაუბრე ციფრული ინსტრუქტორი, რომელიც წამებში გეუბნება რაზე ჩაიჭრებოდი გამოცდაზე.",
        "en": "A calm Georgian voice AI inside your tablet catching every official-route mistake before the examiner does."
      },
      "psych": {
        "ge": "საგამოცდო შფოთვის მოხსნა — მოსწავლე სიამოვნებით იხდის $49-ს სირცხვილისა და გადაბარების თავიდან ასარიდებლად.",
        "en": "Exam Anxiety Relief—learners happily pay $49 to avoid failure waitlists, fees, and embarrassment."
      },
      "luxury": {
        "ge": "პრემიუმ საგამოცდო ტრენაჟორი თანამედროვე ავტოსკოლების ავტოპარკისთვის.",
        "en": "Precision telemetry simulator elevating traditional driving schools into tech-enabled academies."
      },
      "mech": {
        "ge": "ზუსტი GPS ტრეკინგი ოფიციალურ მარშრუტებზე, ქართული ხმოვანი გაიდები და შეცდომების ჟურნალი.",
        "en": "Exact GPS route checkpointing, Georgian voice coaching, and automated penalty logs."
      },
      "edge": {
        "ge": "ოფიციალური მარშრუტების ტელემეტრია, მოსწავლის სითბური რუკა და სკოლის ბრენდინგი.",
        "en": "Official GPS checkpoints, learner mistake heatmaps, and school fleet white-labeling."
      },
      "guard": {
        "ge": "პროდუქტის დიზაინი — არ ანაცვლებს ცოცხალ ინსტრუქტორს, მუშაობს როგორც სასწავლო კოპილოტი.",
        "en": "Product design; acts as an educational training copilot alongside certified instructors."
      }
    },
    "demoLive": true
  },
  {
    "id": "17",
    "cat": "robotics",
    "s": "concept",
    "flagship": false,
    "n": {
      "ge": "MindBar — ვირუსული რობოტიზებული ყავის ბარი",
      "en": "MindBar — Autonomous Robotic Coffee Spectacle"
    },
    "statusLabel": {
      "ge": "GITA-ს საგრანტო კონცეფცია",
      "en": "GITA Grant Concept"
    },
    "tagline": {
      "ge": "რობოტი არ იღლება ღამის 3 საათზე, არ აკლებს დოზას და ყოველი გამვლელი TikTok-ზე უფასოდ გირეკლამებს.",
      "en": "A 6-axis barista pulls flawless espresso at 3 AM with zero payroll—while crowds film it and market your brand free on TikTok."
    },
    "highlights": {
      "ge": [
        "აეროპორტები / ფრენჩაიზი",
        "$35k–$65k + $490/თვე",
        "კინემატიკა & ლოკაციები"
      ],
      "en": [
        "Airports / Tech Hubs",
        "$35k–$65k + $490/mo",
        "Arm Recipes & Prime Spots"
      ]
    },
    "d": {
      "ge": "სასმელების მომზადების ავტონომიური რობოტული კიოსკი სენსორული შეკვეთით, კინემატიკითა და რიგების ჭკვიანი მართვით.",
      "en": "Automated robotic beverage kiosk uniting touch ordering, multi-axis industrial arm kinematics, and smart queue throughput."
    },
    "t": [
      "Robotics Kinematics",
      "Touchscreen Kiosk",
      "GITA Grant",
      "Food Automation",
      "Mechatronics"
    ],
    "demo": "Demo/Robotics-Hardware/17-mindbar-ai-robotic-coffee.html",
    "dossier": {
      "buyer": {
        "ge": "აეროპორტები / ფრენჩაიზი",
        "en": "Airports / Tech Hubs"
      },
      "ticket": {
        "ge": "$35k–$65k + $490/თვე",
        "en": "$35k–$65k + $490/mo"
      },
      "moat": {
        "ge": "კინემატიკა & ლოკაციები",
        "en": "Arm Recipes & Prime Spots"
      },
      "hook": {
        "ge": "უყურე როგორ ასხამს 6-ღერძიანი მკლავი სპეციალურ ყავას აეროპორტში ღამის 4-ზე ბარისტას გარეშე.",
        "en": "Watch a sleek 6-axis robotic arm pull specialty espresso at 4 AM while commuters film it for TikTok."
      },
      "psych": {
        "ge": "ვირუსული სპექტაკლი + ნულოვანი ხელფასი — ცვლის 3 ცვლის ხარჯს და თავად ქმნის უფასო ტრაფიკს.",
        "en": "Viral Spectacle + Zero Payroll—replaces 3 costly barista shifts while generating free organic hype."
      },
      "luxury": {
        "ge": "ფუტურისტული კინეტიკური ლუქს-ბარი აეროპორტების, მოლებისა და ტექ-ჰაბებისთვის.",
        "en": "Futuristic kinetic luxury kiosk built for airports, Class-A lobbies, and campuses."
      },
      "mech": {
        "ge": "სენსორული კიოსკი, მკლავის ტრაექტორიების მართვა და ინგრედიენტების დოზირება.",
        "en": "Touchscreen order orchestration, calibrated robotic trajectories, and automated dosing."
      },
      "edge": {
        "ge": "სასმელების კინემატიკური რეცეპტები, მარაგის ტელემეტრია და პრემიუმ ლოკაციები.",
        "en": "Proprietary arm recipes, supply telemetry, and locked high-footfall real-estate contracts."
      },
      "guard": {
        "ge": "GITA საგრანტო კონცეფცია — სურსათის უვნებლობისა და ჰიგიენური სერტიფიცირების პროტოკოლით.",
        "en": "GITA grant concept engineered around food-safety sanitation and unit margin economics."
      }
    },
    "demoLive": true
  },
  {
    "id": "18",
    "cat": "science",
    "s": "rnd",
    "flagship": false,
    "n": {
      "ge": "დრონით კარტოგრაფია & სუბ-სანტიმეტრიანი 3D რეალობა",
      "en": "Drone Reality Capture & 3D Asset Twins"
    },
    "statusLabel": {
      "ge": "აქტიური კვლევა (R&D)",
      "en": "Active R&D"
    },
    "tagline": {
      "ge": "რასაც 3D-ში ვერ ზომავ, ვერც დააზღვევ და ვერც ძვირად გაყიდი — დრონის ფოტოები ცოცხალ ციფრულ ტყუპად იქცევა.",
      "en": "What estates, quarries, and developers can’t measure in 3D, they underprice—raw drone photos become centimeter-grade twins."
    },
    "highlights": {
      "ge": [
        "დეველოპერები / კარიერები",
        "$1.5k–$5k + $299/თვე",
        "დროითი 3D რელიეფის ისტორია"
      ],
      "en": [
        "Developers / Mines / Farms",
        "$1.5k–$5k + $299/mo",
        "Longitudinal Cut/Fill Logs"
      ]
    },
    "d": {
      "ge": "სივრცითი რეკონსტრუქციის კონვეიერი: დრონის ფოტოების გარდაქმნა წერტილოვან ღრუბლებად, DSM/DTM რელიეფად და 3D მეშებად.",
      "en": "Spatial reconstruction pipeline transforming aerial UAV captures into dense point clouds, DSM/DTM elevation surfaces, and 3D meshes."
    },
    "t": [
      "UAV Photogrammetry",
      "COLMAP",
      "RealityCapture",
      "Point Clouds",
      "Blender 3D"
    ],
    "demo": "Demo/Science-Math/18-drone-mapping-3d-reconstruction.html",
    "dossier": {
      "buyer": {
        "ge": "დეველოპერები / კარიერები",
        "en": "Developers / Mines / Farms"
      },
      "ticket": {
        "ge": "$1.5k–$5k + $299/თვე",
        "en": "$1.5k–$5k + $299/mo"
      },
      "moat": {
        "ge": "დროითი 3D რელიეფის ისტორია",
        "en": "Longitudinal Cut/Fill Logs"
      },
      "hook": {
        "ge": "ჩვეულებრივი დრონის აფრენიდან — მთელი მთის მამულის ან კარიერის გაზომვად 3D ციფრულ ტყუპამდე.",
        "en": "Ordinary drone passes turned into a photorealistic, measurable 3D digital twin of an entire mountain estate."
      },
      "psych": {
        "ge": "აქტივის პრესტიჟი და სიზუსტე — ინვესტორი ფულს სწრაფად დებს, როცა მიწას ინტერაქტიულ 3D-ში ხედავს.",
        "en": "Tangible Asset Authority—investors wire capital faster when inspecting a site interactively in 3D."
      },
      "luxury": {
        "ge": "საწარმოო კლასის Reality Capture ზედმეტი $50k სოფტის ბარიერების გარეშე.",
        "en": "Enterprise Reality Capture delivering precision geometry without bloated legacy license fees."
      },
      "mech": {
        "ge": "Structure from Motion (SfM), კამერის კალიბრაცია და ტექსტურირებული 3D რეკონსტრუქცია.",
        "en": "SfM photogrammetry pipelines, camera matrix calibration, and textured agricultural/terrain meshes."
      },
      "edge": {
        "ge": "ობიექტის მრავალთვიანი 3D ცვლილებების, მოცულობისა და ეროზიის ისტორიული ბაზა.",
        "en": "Historical 3D earthworks, cut/fill volume comparisons, and multi-season terrain drift logs."
      },
      "guard": {
        "ge": "აქტიური კვლევა — GCP საყრდენი წერტილები გამოიყენება სანტიმეტრული გეორეფერენსირებისთვის.",
        "en": "Active R&D; ground control points (GCPs) recommended where survey-grade absolute accuracy is required."
      }
    },
    "demoLive": true
  },
  {
    "id": "19",
    "cat": "robotics",
    "s": "rnd",
    "flagship": false,
    "n": {
      "ge": "ციკლოიდური ამძრავები & სუვერენული რობოტული მკლავი",
      "en": "Zero-Backlash Cycloidal Drives & Robotic Arm IP"
    },
    "statusLabel": {
      "ge": "საინჟინრო კვლევა (R&D)",
      "en": "Engineering R&D"
    },
    "tagline": {
      "ge": "დასავლური ჰარმონიული რედუქტორი სახსარზე $1,500 ღირს — საკუთარი ციკლოიდური CAD ღირებულებას 6-ჯერ ამცირებს.",
      "en": "Imported harmonic actuators cost $1,500 per joint with 6-month delays—bespoke zero-backlash cycloidal CAD slashes cost 6x."
    },
    "highlights": {
      "ge": [
        "რობოტიკის OEM / გრანტები",
        "$600–$1.8k მოდული / IP",
        "კასტომ კბილანების CAD & C++"
      ],
      "en": [
        "Robotics OEMs / Grants",
        "$600–$1.8k Joint / IP",
        "Tooth-Profile CAD & PID"
      ]
    },
    "d": {
      "ge": "მექანიკური CAD და მართვის სისტემა უკუდარტყმის გარეშე მომუშავე ციკლოიდური რედუქტორებისა და მრავალღერძიანი მკლავებისთვის.",
      "en": "Mechanical CAD, custom cycloidal tooth geometry, and closed-loop C++ motor control for zero-backlash robotic manipulators."
    },
    "t": [
      "Cycloidal Drives",
      "Inverse Kinematics",
      "CAD (.STEP)",
      "3D Printing",
      "PID Motor Control"
    ],
    "demo": "Demo/Robotics-Hardware/19-robotic-arm-cycloidal-drive.html",
    "dossier": {
      "buyer": {
        "ge": "რობოტიკის OEM / გრანტები",
        "en": "Robotics OEMs / Grants"
      },
      "ticket": {
        "ge": "$600–$1.8k მოდული / IP",
        "en": "$600–$1.8k Joint / IP"
      },
      "moat": {
        "ge": "კასტომ კბილანების CAD & C++",
        "en": "Tooth-Profile CAD & PID"
      },
      "hook": {
        "ge": "უყურე გამჭვირვალე ციკლოიდურ რედუქტორს დატვირთვის ქვეშ — ნულოვანი ლუფტი ფასის მეექვსედში.",
        "en": "Watch a locally printed & CNC-milled zero-backlash cycloidal gearbox hold torque at 1/6th industrial cost."
      },
      "psych": {
        "ge": "სუვერენული ჰარდვეარ დამოუკიდებლობა — გარღვევა ძვირადღირებულ იმპორტულ მიწოდების ჯაჭვში.",
        "en": "Hardware Sovereignty—breaks expensive foreign actuator bottlenecks with locally engineered IP."
      },
      "luxury": {
        "ge": "მაღალი სიმძლავრის სიმკვრივის საავტორო მექატრონიკა სამრეწველო მკლავებისთვის.",
        "en": "Torque-dense bespoke mechatronics engineered for industrial cobots and robotic arms."
      },
      "mech": {
        "ge": "ციკლოიდური კბილანების პროფილები, შექცეული კინემატიკა და C++ სერვო პოზიციონირება.",
        "en": "Custom cycloidal tooth optimization, inverse kinematics, and C++ stepper/servo position loops."
      },
      "edge": {
        "ge": "დადასტურებული .STEP ტოლერანტობა, ძრავის მრუდები და კასტომ Firmware.",
        "en": "Validated CAD tolerances, torque-density curves, and closed-loop C++ control firmware."
      },
      "guard": {
        "ge": "საინჟინრო R&D — მასალის დაღლილობა და სიმძლავრე მოწმდება სტენდზე სერიულ წარმოებამდე.",
        "en": "Engineering R&D; fatigue life and backlash tolerances require bench validation per alloy/polymer."
      }
    },
    "demoLive": true
  },
  {
    "id": "20",
    "cat": "science",
    "s": "concept",
    "flagship": false,
    "n": {
      "ge": "Universe Clock — სამყაროს 3D მექანიკური ქრონოლოგია",
      "en": "Universe Clock — 3D Mechanical Cosmic Exhibit"
    },
    "statusLabel": {
      "ge": "სამეცნიერო ვიზუალიზაცია",
      "en": "Science Visualization"
    },
    "tagline": {
      "ge": "სტატიკურ სახელმძღვანელოს არავინ უყურებს — 13.8 მილიარდწლიან 3D მექანიკურ საათს კი ჰოლებში 20 წუთი უცქერენ.",
      "en": "Static textbooks put crowds to sleep—an interactive 13.8-billion-year WebGL mechanical clock stops museum lobbies cold."
    },
    "highlights": {
      "ge": [
        "მუზეუმები / ტექ-ჰოლები",
        "$8k–$30k ლიცენზია",
        "WebGL + Blender მექანიკა"
      ],
      "en": [
        "Museums / Planetariums",
        "$8k–$30k Exhibit License",
        "Bespoke 3D Gear Engine"
      ]
    },
    "d": {
      "ge": "ინტერაქტიული 3D WebGL სამეცნიერო პლატფორმა, რომელიც კოსმოსის 13.8 მილიარდწლიან ევოლუციას მექანიკური კბილანებით აცოცხლებს.",
      "en": "Interactive 3D science-communication engine visualizing 13.8 billion years of cosmic history through precision mechanical clockwork."
    },
    "t": [
      "Astrophysics",
      "Three.js 3D",
      "Cosmological Models",
      "Blender CAD",
      "Interactive Exhibit"
    ],
    "demo": "Demo/Science-Math/20-universe-clock-cosmic-solar.html",
    "dossier": {
      "buyer": {
        "ge": "მუზეუმები / ტექ-ჰოლები",
        "en": "Museums / Planetariums"
      },
      "ticket": {
        "ge": "$8k–$30k ლიცენზია",
        "en": "$8k–$30k Exhibit License"
      },
      "moat": {
        "ge": "WebGL + Blender მექანიკა",
        "en": "Bespoke 3D Gear Engine"
      },
      "hook": {
        "ge": "ატრიალე სამყაროს მექანიკური კბილანები ბრაუზერში — თითოეული ბრუნი კოსმოსურ ეპოქას უდრის.",
        "en": "13.8 billion years compressed into glowing 3D clockwork—every gear rotation marks an entire cosmic epoch."
      },
      "psych": {
        "ge": "აღფრთოვანება და პრესტიჟი — მუზეუმები და ტექ-ბრენდები იხდიან ექსპონატში, რომელსაც ყველა სტუმარი იღებს.",
        "en": "Awe & Cultural Prestige—institutions invest in flagship exhibits every guest films and shares."
      },
      "luxury": {
        "ge": "სამუზეუმო კლასის კინეტიკური ციფრული ქანდაკება ასტროფიზიკური სიზუსტით.",
        "en": "Museum-grade kinetic science sculpture combining astrophysical rigor with luxury CAD aesthetic."
      },
      "mech": {
        "ge": "Blender მექანიკური ასამბლეები, სკალაზე დაფუძნებული ეპოქები და WebGL რენდერი.",
        "en": "Scale-aware cosmological timelines, stellar nucleosynthesis milestones, and interactive Three.js clockwork."
      },
      "edge": {
        "ge": "საავტორო 3D კბილანების სისტემა და ადაპტირებული საგანმანათლებლო კურიკულუმი.",
        "en": "Bespoke Blender mechanical gear assets and modular interactive science exhibits."
      },
      "guard": {
        "ge": "სამეცნიერო ვიზუალიზაცია — ეპოქების მასშტაბები და კოსმოლოგიური მუდმივები ეყრდნობა თანამედროვე ასტროფიზიკას.",
        "en": "Science visualization grounded in standard cosmological models for public exhibits and EdTech."
      }
    },
    "demoLive": true
  },
  {
    "id": "21",
    "cat": "science",
    "s": "prototype",
    "flagship": false,
    "n": {
      "ge": "ქაოსისა და ფიზიკური სიმულაციების ვირუსული ლაბორატორია",
      "en": "Chaos & Nonlinear Physics Simulation Lab"
    },
    "statusLabel": {
      "ge": "კვლევითი ლაბორატორია",
      "en": "Research Lab"
    },
    "tagline": {
      "ge": "გადაწიე მაგნიტური ქანქარა 0.001 მმ-ით და უყურე ფრაქტალურ აფეთქებას — ჰიპნოზური მათემატიკური ხელოვნება.",
      "en": "Shift a magnetic pendulum 0.001mm and watch fractal chaos explode live—turning differential equations into viral visual proof."
    },
    "highlights": {
      "ge": [
        "STEM უნივერსიტეტები / მედია",
        "$49/წ + $2k–$8k Embed",
        "ბრაუზერული ODE ძრავა"
      ],
      "en": [
        "STEM Academies / Media",
        "$49/yr + $2k–$8k Embed",
        "Live Browser ODE Engine"
      ]
    },
    "d": {
      "ge": "ინტერაქტიული სიმულაციები: არაწრფივი დინამიკა, ფურიეს ეპიციკლები, მაგნიტური ქანქარა და ორბიტალური მექანიკა.",
      "en": "Interactive browser simulations of nonlinear chaos, Fourier epicycles, magnetic pendulums, and orbital mechanics."
    },
    "t": [
      "Fourier Series",
      "Magnetic Pendulum",
      "Chaos Theory",
      "Runge-Kutta",
      "NumPy / SciPy"
    ],
    "demo": "Demo/Science-Math/21-mathematical-physical-simulation-lab.html",
    "dossier": {
      "buyer": {
        "ge": "STEM უნივერსიტეტები / მედია",
        "en": "STEM Academies / Media"
      },
      "ticket": {
        "ge": "$49/წ + $2k–$8k Embed",
        "en": "$49/yr + $2k–$8k Embed"
      },
      "moat": {
        "ge": "ბრაუზერული ODE ძრავა",
        "en": "Live Browser ODE Engine"
      },
      "hook": {
        "ge": "ფურიეს ეპიციკლებით ნახატი პორტრეტი და მაგნიტური ქანქარას ფრაქტალები პირდაპირ ბრაუზერში.",
        "en": "Drop two pendulums 0.001mm apart and watch diverging phase portraits paint chaotic art live."
      },
      "psych": {
        "ge": "იშვიათი გენიის ეფექტი — ტექნიკური დამკვეთი წამში ხვდება ღრმა მათემატიკურ-საინჟინრო სკოლას.",
        "en": "Rare Genius Signaling—instantly elevates technical credibility far above generic software agencies."
      },
      "luxury": {
        "ge": "ინტერაქტიული მათემატიკური გალერეა და გამოყენებითი ფიზიკის სტენდი.",
        "en": "Interactive mathematical art gallery and precision STEM computation sandbox."
      },
      "mech": {
        "ge": "Runge-Kutta რიცხვითი ინტეგრირება, ფაზური პორტრეტები და საწყის პირობებზე მგრძნობელობა.",
        "en": "Browser-native numerical integration rendering live phase portraits and Lyapunov divergence."
      },
      "edge": {
        "ge": "სწრაფი რიცხვითი ძრავა და გაზიარებადი ინტერაქტიული პრესეტები.",
        "en": "Zero-install browser solver paired with shareable equation presets and custom embeds."
      },
      "guard": {
        "ge": "მოქმედი ლაბორატორია — იდეალურია ტექნიკური სადემო პორტფოლიოსა და STEM სწავლებისთვის.",
        "en": "Working prototype lab suited for interactive EdTech, branded science media, and STEM demos."
      }
    },
    "demoLive": true
  },
  {
    "id": "22",
    "cat": "apps",
    "s": "concept",
    "flagship": false,
    "n": {
      "ge": "WildTrack — ბიომრავალფეროვნების ოფლაინ-სუვერენული PWA",
      "en": "WildTrack — Sovereign Offline Biodiversity PWA"
    },
    "statusLabel": {
      "ge": "პროდუქტის კონცეფცია",
      "en": "Product Concept"
    },
    "tagline": {
      "ge": "მთის ხეობებში ქსელი კვდება და ჩანაწერები იკარგება — უსიგნალო PWA იშვიათ სახეობებს GPS-ით კეტავს.",
      "en": "Mountain rangers lose sightings to paper notes and dead towers—zero-signal Georgian PWA locks geo-tagged field data offline."
    },
    "highlights": {
      "ge": [
        "ნაკრძალები / ეკო-გრანტები",
        "$4k–$15k + $250/თვე",
        "გეო-ბიომონაცემთა ბაზა"
      ],
      "en": [
        "National Parks / NGOs",
        "$4k–$15k + $250/mo",
        "Geo-Tagged Bio Vault"
      ]
    },
    "d": {
      "ge": "ოფლაინ-პირველი PWA ბიოლოგებისთვის: GPS კოორდინატები, ფოტოები და ქართული ტაქსონომია კავშირის არარსებობისას.",
      "en": "Offline-first progressive web app for field biologists logging GPS wildlife sightings with full Georgian localization."
    },
    "t": [
      "Offline PWA",
      "Geospatial Logs",
      "Georgian UI",
      "Species Catalog",
      "Bio Mapping"
    ],
    "demo": "Demo/Apps-Platforms/22-wildtrack-wildlife-observation-pwa.html",
    "dossier": {
      "buyer": {
        "ge": "ნაკრძალები / ეკო-გრანტები",
        "en": "National Parks / NGOs"
      },
      "ticket": {
        "ge": "$4k–$15k + $250/თვე",
        "en": "$4k–$15k + $250/mo"
      },
      "moat": {
        "ge": "გეო-ბიომონაცემთა ბაზა",
        "en": "Geo-Tagged Bio Vault"
      },
      "hook": {
        "ge": "დააფიქსირე იშვიათი სახეობა უსიგნალო კანიონში — GPS და ფოტო სინქრონიზდება ქსელის გამოჩენისთანავე.",
        "en": "Log a rare species in a dead-zone canyon—GPS, timestamp, and photo lock offline and sync on signal return."
      },
      "psych": {
        "ge": "სუვერენული ეკო-დაზვერვა — ფონდები აფინანსებენ ქაოსური ჩანაწერების ეროვნულ რუკად ქცევას.",
        "en": "Sovereign Conservation Data—impact grants fund turning lost field notes into national telemetry."
      },
      "luxury": {
        "ge": "პროფესიული საველე ბიო-პლატფორმა დაცული ტერიტორიებისთვის.",
        "en": "Mission-grade offline field telemetry for national parks and ecological institutes."
      },
      "mech": {
        "ge": "IndexedDB ოფლაინ შენახვა, GPS სიმკვრივის რუკები და ქართული სახეობების კატალოგი.",
        "en": "Zero-signal IndexedDB buffering, species density heatmaps, and localized taxonomic forms."
      },
      "edge": {
        "ge": "მრავალწლიანი გეოლოკაციური არქივი და ეროვნული პარკების რეინჯერების ყოველდღიური ინსტრუმენტი.",
        "en": "Longitudinal geospatial biodiversity database and Georgian field taxonomy lock-in."
      },
      "guard": {
        "ge": "პროდუქტის კონცეფცია — არასენსიტიური საჯარო რუკები იფილტრება იშვიათი სახეობების დასაცავად.",
        "en": "Product concept; exact coordinates of endangered species are masked in public views."
      }
    },
    "demoLive": true
  },
  {
    "id": "24",
    "cat": "apps",
    "s": "concept",
    "flagship": false,
    "n": {
      "ge": "Bakhmaro OS — კურორტის AI კონსიერჟი & უძრავი ქონება",
      "en": "Bakhmaro OS — Alpine Concierge & Property Marketplace"
    },
    "statusLabel": {
      "ge": "პროდუქტის კონცეფცია",
      "en": "Product Concept"
    },
    "tagline": {
      "ge": "ტურისტები ბრმად იხდიან, კოტეჯები კი ქაოსურად იყიდება — ბახმაროს ციფრული გასაღები მაღალჩეკიან ჯავშნებს აკონტროლებს.",
      "en": "Tourists guess blind and chalets trade chaotically—owning Bakhmaro’s digital concierge captures property and tour commissions."
    },
    "highlights": {
      "ge": [
        "ბროკერები / ტურები / ლოჯები",
        "1.5–3% ქონება + 15% ტური",
        "ალპური ინვენტარის ექსკლუზივი"
      ],
      "en": [
        "Chalets / Brokers / Tours",
        "1.5–3% Deal + 15% Tours",
        "Alpine Inventory Lock-In"
      ]
    },
    "d": {
      "ge": "მრავალფუნქციური პლატფორმა ბახმაროსთვის: ტურისტული მეგზური, AI ჩატი, სოკოს იდენტიფიკატორი, ცხენებით ტური და უძრავი ქონება.",
      "en": "Multi-feature alpine OS for Bakhmaro combining travel guide, safety-disclaimed mushroom ID, AI concierge, horse tours, and property listings."
    },
    "t": [
      "Alpine Guide",
      "Mushroom AI",
      "AI Concierge",
      "Horse Tours",
      "Property Market"
    ],
    "demo": "Demo/Apps-Platforms/24-bakhmaro-mountain-guide-local.html",
    "dossier": {
      "buyer": {
        "ge": "ბროკერები / ტურები / ლოჯები",
        "en": "Chalets / Brokers / Tours"
      },
      "ticket": {
        "ge": "1.5–3% ქონება + 15% ტური",
        "en": "1.5–3% Deal + 15% Tours"
      },
      "moat": {
        "ge": "ალპური ინვენტარის ექსკლუზივი",
        "en": "Alpine Inventory Lock-In"
      },
      "hook": {
        "ge": "ერთი აპი მთელი ბახმაროსთვის: ბილიკები, ცხენებით ტური, სოკოს სკანერი და ალპური ვილების ბაზარი.",
        "en": "One alpine OS: instant AI trail concierge, horse-tour booking, safety-screened mushroom ID, and mountain villas."
      },
      "psych": {
        "ge": "ინსაიდერული ექსკლუზიურობა + მაღალი ჩეკი — უფასო გიდი ტურისტულ ტრაფიკს ქონების ლიდებად აქცევს.",
        "en": "Insider Exclusivity + High-Ticket Brokerage—free tourist utility funnels demand straight into property leads."
      },
      "luxury": {
        "ge": "საქართველოს პრემიერ ალპური კურორტის ციფრული კონსიერჟი VIP სტუმრებისთვის.",
        "en": "Digital key to Georgia’s premier alpine resort for travelers and chalet investors."
      },
      "mech": {
        "ge": "AI ასისტენტი, ცხენებით ტურების ჯავშნა, სოკოს კლასიფიკატორი და განცხადებების ბირჟა.",
        "en": "Local AI chat, equestrian tour checkout, educational CV classifier, and verified chalet listings."
      },
      "edge": {
        "ge": "ექსკლუზიური კოტეჯების ბაზა, სანდო გიდების ქსელი და სეზონური მოთხოვნის ფლობა.",
        "en": "Exclusive alpine property inventory, vetted guide network, and seasonal visitor capture."
      },
      "guard": {
        "ge": "სოკოს იდენტიფიკატორი ატარებს მკაცრ საგანმანათლებლო გაფრთხილებას — კვების გადაწყვეტილებას იღებს ექსპერტი.",
        "en": "Mushroom classifier carries strict educational-only disclaimers; never used for foraging safety."
      }
    },
    "demoLive": true
  },
  {
    "id": "26",
    "cat": "agtech",
    "s": "rnd",
    "flagship": false,
    "n": {
      "ge": "HYDRO AUTOPILOT — ჰიდროპონიკის დახურული მართვის სისტემა",
      "en": "HYDRO AUTOPILOT — Closed-Loop Nutrient Intelligence"
    },
    "statusLabel": {
      "ge": "R&D / კონტროლერის პროტოტიპი",
      "en": "R&D / Controller Prototype"
    },
    "tagline": {
      "ge": "საკვები ხსნარი აღარ იმართება ინტუიციით — კონტროლერი ზომავს, ასწორებს და ყველა დოზირებას აუდიტირებად ისტორიად ინახავს.",
      "en": "Stop managing nutrient solution by intuition—the controller measures, corrects, and records every dosing event in an auditable history."
    },
    "highlights": {
      "ge": [
        "ჰიდროპონიკა / სათბურები",
        "საპილოტე კონტროლერი + სერვისი",
        "pH / EC Closed Loop"
      ],
      "en": [
        "Hydroponics / Greenhouses",
        "Pilot controller + service",
        "pH / EC Closed Loop"
      ]
    },
    "d": {
      "ge": "მოდულური კონტროლერი pH-ის, EC-ის, წყლის ტემპერატურისა და ავზის დონის მონიტორინგისთვის; კალიბრაციის შემოწმების შემდეგ მართავს პერისტალტიკურ ტუმბოებს, შერევასა და განათების გრაფიკებს. აქვს დოზირების ლიმიტები, ავარიული გათიშვა და ხელით მართვის რეჟიმი.",
      "en": "A modular controller for pH, EC, water temperature, and reservoir-level monitoring. After probe calibration, it operates peristaltic pumps, mixing cycles, and lighting schedules with dosing limits, emergency shutdown, and manual override."
    },
    "t": [
      "ESP32-S3",
      "pH / EC Probes",
      "Peristaltic Pumps",
      "Flow / Level Sensing",
      "Calibration Workflow",
      "Dose Limits",
      "Fail-Safe Relay",
      "Closed-Loop Control"
    ],
    "demo": "Demo/AgTech/26-hydroponic-ai-farming-controller.html",
    "dossier": {
      "buyer": {
        "ge": "ჰიდროპონიკის ფერმები, სათბურები და სასწავლო ლაბორატორიები",
        "en": "Hydroponic farms, greenhouse operators, and teaching laboratories"
      },
      "ticket": {
        "ge": "საპილოტე მოწყობილობა: $850–$2.4k; ფასი კონფიგურაციით დასადასტურებელია",
        "en": "Pilot unit: $850–$2.4k; final price depends on validated configuration"
      },
      "moat": {
        "ge": "კალიბრაციის ჟურნალი, კულტურის რეცეპტები და კონკრეტული სისტემის დოზირების ისტორია",
        "en": "Calibration history, crop recipes, and system-specific dosing records"
      },
      "hook": {
        "ge": "ნახე pH/EC-ის ცვლილება, მიიღე კონტროლირებადი კორექცია და იცოდე ზუსტად რა რაოდენობა დაემატა ავზს.",
        "en": "See pH/EC drift, apply bounded correction, and know exactly what volume entered the reservoir."
      },
      "psych": {
        "ge": "სანდოობა იქმნება განმეორებადი გაზომვით, კალიბრაციითა და ყველა მოქმედების ლოგით.",
        "en": "Trust comes from repeatable measurement, calibration, and a complete action log."
      },
      "luxury": {
        "ge": "საინჟინრო დონის nutrient-control appliance მცირე და საშუალო კომერციული სათბურებისთვის.",
        "en": "An engineering-grade nutrient-control appliance for small and mid-sized commercial growers."
      },
      "mech": {
        "ge": "pH/EC სენსორები, ტემპერატურა, დონის სენსორი, პერისტალტიკური ტუმბოები, დოზირების იმპულსები და მიკროკონტროლერის watchdog.",
        "en": "pH/EC probes, temperature and level sensing, peristaltic pumps, bounded dosing pulses, and a microcontroller watchdog."
      },
      "edge": {
        "ge": "კალიბრაციის შეხსენებები, ნიმუშის დუბლირებული შემოწმება და მაქსიმალური დოზირების ლიმიტები იცავს სისტემას სენსორის drift-ისგან.",
        "en": "Calibration reminders, plausibility checks, and hard dosing limits protect against probe drift and runaway correction."
      },
      "guard": {
        "ge": "ავტომატური დოზირება ირთვება მხოლოდ ვალიდური სენსორისა და კალიბრაციის სტატუსისას; ქიმიური რეცეპტები მოწმდება სპეციალისტის მიერ.",
        "en": "Automatic dosing is enabled only with valid sensor and calibration status; nutrient recipes require specialist review."
      },
      "extra": {
        "ge": "მართვის ციკლი: Measure → Validate → Calculate → Dose in bounded pulses → Mix → Re-measure. სენსორის გაუმართაობისას სისტემა გადადის უსაფრთხო Hold რეჟიმში.",
        "en": "Control loop: Measure → Validate → Calculate → Dose in bounded pulses → Mix → Re-measure. Sensor faults force a safe Hold state."
      }
    },
    "demoLive": true
  },
  {
    "id": "28",
    "cat": "robotics",
    "s": "rnd",
    "flagship": false,
    "n": {
      "ge": "კასტომ დრონებისა და საფრენი აპარატების ინჟინერია",
      "en": "Bespoke UAV Airframe & Flight Telemetry Engineering"
    },
    "statusLabel": {
      "ge": "საინჟინრო ლაბორატორია",
      "en": "Engineering Lab"
    },
    "tagline": {
      "ge": "სამომხმარებლო დრონები ქარში იყრება და მონაცემებს გარეთ აგზავნის — კასტომ კარბონის პლატფორმა შენს მისიაზე იწყობა.",
      "en": "Consumer drones fail in mountain gusts and leak telemetry—bespoke carbon airframes deliver sovereign mission control."
    },
    "highlights": {
      "ge": [
        "აგრო / კინო / სამაშველო",
        "$3.5k–$18k + Retainer",
        "კასტომ ESC & RF Firmware"
      ],
      "en": [
        "Agri / Film / Rescue / R&D",
        "$3.5k–$18k + Retainer",
        "Custom Airframe Tuning"
      ]
    },
    "d": {
      "ge": "აეროდინამიკური მოდელირება, კარბონის კონსტრუქცია, წევის გათვლა და Failsafe რადიოკონტროლი სპეც-დრონებისა და მოდელებისთვის.",
      "en": "Aerodynamic modeling, carbon fabrication, thrust-curve tuning, and hardened RF telemetry for bespoke UAVs and vehicles."
    },
    "t": [
      "Flight Controllers",
      "Aerodynamics",
      "BLDC / ESC",
      "RF Telemetry",
      "Carbon Chassis"
    ],
    "demo": "Demo/Robotics-Hardware/28-rc-aircraft-car-drone.html",
    "dossier": {
      "buyer": {
        "ge": "აგრო / კინო / სამაშველო",
        "en": "Agri / Film / Rescue / R&D"
      },
      "ticket": {
        "ge": "$3.5k–$18k + Retainer",
        "en": "$3.5k–$18k + Retainer"
      },
      "moat": {
        "ge": "კასტომ ESC & RF Firmware",
        "en": "Custom Airframe Tuning"
      },
      "hook": {
        "ge": "აეროდინამიკური CAD-იდან და წევის მრუდებიდან — კარბონის ავტონომიურ საფრენ აპარატამდე.",
        "en": "From bare aerodynamic CAD and discharge curves to custom carbon airframes engineered around your payload."
      },
      "psych": {
        "ge": "მისიაზე მორგებული უპირატესობა — ასრულებს დატვირთვისა და ქარის იმ ამოცანებს, რასაც მაღაზიის დრონი ვერ ძლევს.",
        "en": "Sovereign Capability—solves extreme payload and wind envelopes consumer drones cannot touch."
      },
      "luxury": {
        "ge": "ბუტიკური აეროკოსმოსური ინჟინერია ინდუსტრიული და კვლევითი მისიებისთვის.",
        "en": "Boutique aerospace fabrication crafted for specialized commercial and R&D operations."
      },
      "mech": {
        "ge": "სიმძლავრე-წონის გათვლა, ბატარეის განმუხტვის მრუდები და Failsafe აღდგენის ლოგიკა.",
        "en": "Thrust-to-weight optimization, LiPo discharge modeling, and redundant failsafe recovery."
      },
      "edge": {
        "ge": "ინდივიდუალური PID ფრენის ტუნინგი, დაცული RF არხები და სათადარიგო მოდულები.",
        "en": "Bespoke PID flight tuning, hardened RF links, and modular spare-part supply."
      },
      "guard": {
        "ge": "საინჟინრო ლაბორატორია — ფრენები სრულდება ადგილობრივი საჰაერო რეგულაციების დაცვით.",
        "en": "Engineering lab; test flights strictly comply with visual-line-of-sight and airspace regulations."
      }
    },
    "demoLive": true
  },
  {
    "id": "29",
    "cat": "robotics",
    "s": "rnd",
    "flagship": false,
    "n": {
      "ge": "ჭკვიანი სენსორული ნაკრებები — Pro-Grade STEM ეკოსისტემა",
      "en": "Smart Sensor Kits — Aerospace-Grade STEM Ecosystem"
    },
    "statusLabel": {
      "ge": "პროდუქტის ხაზის R&D",
      "en": "Product Line R&D"
    },
    "tagline": {
      "ge": "სკოლები ბიუჯეტს ფლანგავენ პლასტმასის სათამაშოებზე — შავი მოდულური PCB ბრაუზერში წამებში ეშვება.",
      "en": "Schools waste budgets on brittle plastic toys—matte-black modular PCBs snap into USB and stream telemetry in Chrome in 10s."
    },
    "highlights": {
      "ge": [
        "სკოლები / STEM",
        "$180–$450 + $99/თვე",
        "ბრაუზერული IDE"
      ],
      "en": [
        "Schools / STEM",
        "$180–$450 + $99/mo",
        "Browser IDE Lab"
      ]
    },
    "d": {
      "ge": "სტანდარტიზებული მოდულური სენსორული პლატები I2C ჰედერებით, გამძლე კორპუსებითა და ბრაუზერიდან კოდის გაშვებით.",
      "en": "Standardized modular sensor PCBs with universal I2C headers, ruggedized enclosures, and instant browser-based code execution."
    },
    "t": [
      "Modular PCB",
      "Plug & Play",
      "STEM Kits",
      "Browser Runner",
      "Custom Enclosures"
    ],
    "demo": "Demo/Robotics-Hardware/29-smart-sensor-product-kits.html",
    "dossier": {
      "buyer": {
        "ge": "სკოლები / STEM",
        "en": "Schools / STEM"
      },
      "ticket": {
        "ge": "$180–$450 + $99/თვე",
        "en": "$180–$450 + $99/mo"
      },
      "moat": {
        "ge": "ბრაუზერული IDE",
        "en": "Browser IDE Lab"
      },
      "hook": {
        "ge": "შეაერთე USB-ზე, გახსენი ბრაუზერი და 10 წამში ნახე ცოცხალი ტელემეტრია დრაივერების გარეშე.",
        "en": "Snap a matte-black PCB into USB, open Chrome, and stream live sensor telemetry in 10s—zero driver hell."
      },
      "psych": {
        "ge": "ინსტიტუციური პრესტიჟი — დირექტორები ყიდულობენ აპარატურას, რომელიც პროფესიულ კვლევით სტენდს ჰგავს.",
        "en": "Institutional Prestige—principals invest in hardware that looks like real aerospace lab gear."
      },
      "luxury": {
        "ge": "პროფესიული ჰარდვეარ-განათლების სტანდარტი უნივერსიტეტებისა და აკადემიებისთვის.",
        "en": "Aerospace-aesthetic modular hardware standard tailored for elite STEM institutions."
      },
      "mech": {
        "ge": "სტანდარტიზებული I2C/ანალოგური კონექტორები, დოკუმენტაცია და ბრაუზერის რანერი.",
        "en": "Standardized I2C/analog headers, step-by-step curriculum, and WebUSB code execution."
      },
      "edge": {
        "ge": "სასწავლო პროგრამასთან მიბმული ლიცენზია და ერთმანეთთან თავსებადი მოდულები.",
        "en": "Integrated semester syllabi, browser IDE access, and expandable I2C hardware ecosystem."
      },
      "guard": {
        "ge": "პროდუქტის ხაზის R&D — შექმნილია მოკლე ჩართვისა და გადატვირთვისგან დაცული პორტებით.",
        "en": "Product line R&D designed with student-proof overcurrent and reverse-polarity protection."
      }
    },
    "demoLive": true
  },
  {
    "id": "30",
    "cat": "neuro",
    "s": "rnd",
    "flagship": false,
    "n": {
      "ge": "EEG & BCI — კოგნიტური ტელემეტრიის ინტერფეისი",
      "en": "EEG & Brain-Computer Interface — Cognitive Telemetry"
    },
    "statusLabel": {
      "ge": "ნეიროტექნოლოგიური კვლევა",
      "en": "NeuroTech Frontier"
    },
    "tagline": {
      "ge": "ტოპ-ლიდერები, ე-სპორტსმენები და კლინიკები ვერ ზომავენ ფოკუსსა და გადაღლას — ცოცხალი FFT ტალღებს ხილულად აქცევს.",
      "en": "Executives, esports pros, and clinics fly blind on fatigue—real-time FFT decoding turns brainwaves into live control."
    },
    "highlights": {
      "ge": [
        "ნეირო-კლინიკები / ლაბები",
        "$1.8k–$5k + Dev Kit",
        "პერსონალური ნეირო-წონები"
      ],
      "en": [
        "Neuro Clinics / Labs",
        "$1.8k–$5k + Dev Kit",
        "User Neural Baselines"
      ]
    },
    "d": {
      "ge": "EEG სიგნალის მიღება, FFT სპექტრული ანალიზი, არტეფაქტების გაწმენდა და მენტალური მდგომარეობის ML კლასიფიკაცია.",
      "en": "Real-time EEG acquisition, FFT spectral analysis, artifact filtering, and ML classification of raw brainwaves."
    },
    "t": [
      "EEG Telemetry",
      "FFT Spectrum",
      "Alpha/Theta",
      "Neuro-AI",
      "Signal Filtering"
    ],
    "demo": "Demo/NeuroTech/30-eeg-brain-computer-interface-bci.html",
    "dossier": {
      "buyer": {
        "ge": "ნეირო-კლინიკები / ლაბები",
        "en": "Neuro Clinics / Labs"
      },
      "ticket": {
        "ge": "$1.8k–$5k + Dev Kit",
        "en": "$1.8k–$5k + Dev Kit"
      },
      "moat": {
        "ge": "პერსონალური ნეირო-წონები",
        "en": "User Neural Baselines"
      },
      "hook": {
        "ge": "უყურე Alpha/Theta ტალღებს ლაივში და მართე ინტერფეისი მხოლოდ კონცენტრაციის შეცვლით.",
        "en": "Watch live scalp EEG split into Alpha/Theta focus gauges—and trigger actions through mental state alone."
      },
      "psych": {
        "ge": "ელიტარული ბიოჰაკინგი & ასისტიური თავისუფლება — პირდაპირი ხიდი გონებასა და ინტერფეისს შორის.",
        "en": "Cognitive Edge & Assistive Freedom—bridges neural intent directly to responsive software."
      },
      "luxury": {
        "ge": "კერძო კოგნიტური დიაგნოსტიკისა და ასისტიური BCI ინჟინერიის ლაბორატორია.",
        "en": "Precision clinical & peak-performance neuro-telemetry R&D workstation."
      },
      "mech": {
        "ge": "სიხშირული ფილტრაცია, თვალის დახამხამების არტეფაქტების მოცილება და კლასიფიკაცია.",
        "en": "Bandpass filtering, blink-artifact scrubbing, and mental-state ML classification."
      },
      "edge": {
        "ge": "ინდივიდუალურ მომხმარებელზე მორგებული ნეირო-კალიბრაციის წონები.",
        "en": "Personalized neural baseline profiles and adaptive artifact-suppression weights."
      },
      "guard": {
        "ge": "კვლევითი ფრონტიერი — არ არის სამედიცინო დიაგნოსტიკური ხელსაწყო; გამოიყენება კვლევაში.",
        "en": "NeuroTech R&D frontier; non-diagnostic research telemetry requiring ethical consent protocols."
      }
    },
    "demoLive": true
  },
  {
    "id": "31",
    "cat": "neuro",
    "s": "rnd",
    "flagship": false,
    "n": {
      "ge": "ნეირო-AI — პოსტ-ტრანსფორმერული კოგნიტური არქიტექტურა",
      "en": "Neuro-AI — Post-Transformer Cognitive Architecture"
    },
    "statusLabel": {
      "ge": "ფუნდამენტური კვლევა",
      "en": "Frontier Research"
    },
    "tagline": {
      "ge": "ტრანსფორმერები მეგავატებს წვავენ — პროგნოზული კოდირება და ბიოლოგიური დინამიკა DeepTech IP მაგნიტად გაქცევს.",
      "en": "Transformers burn megawatts yet lack biological reasoning—predictive coding positions the lab as a frontier IP magnet."
    },
    "highlights": {
      "ge": [
        "Tier-1 გრანტები / DeepTech VC",
        "$50k–$250k R&D / IP",
        "საავტორო სპაიკ-მოდელები"
      ],
      "en": [
        "Frontier Grants / Chip OEMs",
        "$50k–$250k R&D / IP",
        "Novel Cognitive IP"
      ]
    },
    "d": {
      "ge": "ფუნდამენტური კვლევა ბიოლოგიური ნეიროდინამიკის, პროგნოზული კოდირებისა და ემბოდიდ კოგნიტური არქიტექტურების გარშემო.",
      "en": "Theoretical research uniting biological neural dynamics, predictive coding, and spike-timing physics into embodied AI."
    },
    "t": [
      "Embodied AI",
      "Predictive Coding",
      "Cognitive Models",
      "Biological AI",
      "Spike Timing"
    ],
    "demo": "Demo/NeuroTech/31-neuro-ai-cognitive-systems-architecture.html",
    "dossier": {
      "buyer": {
        "ge": "Tier-1 გრანტები / DeepTech VC",
        "en": "Frontier Grants / Chip OEMs"
      },
      "ticket": {
        "ge": "$50k–$250k R&D / IP",
        "en": "$50k–$250k R&D / IP"
      },
      "moat": {
        "ge": "საავტორო სპაიკ-მოდელები",
        "en": "Novel Cognitive IP"
      },
      "hook": {
        "ge": "როცა AI მუშაობს ცოცხალი ქერქის პროგნოზული კოდირებით და არა ბრუტალური Backpropagation-ით.",
        "en": "Replacing brute-force backpropagation with biological predictive coding designed to reason like living cortex."
      },
      "psych": {
        "ge": "პოსტ-ტრანსფორმერული დეფიციტი — სტრატეგიული ფონდები ნადირობენ ენერგო-ეფექტურ არქიტექტურებზე.",
        "en": "Post-Transformer Scarcity—strategic capital hunts architectures breaking today’s energy wall."
      },
      "luxury": {
        "ge": "Moonshot DeepTech ინტელექტუალური საკუთრება ნეირომორფული ეპოქისთვის.",
        "en": "Moonshot Frontier AI IP built for post-transformer neuromorphic systems."
      },
      "mech": {
        "ge": "გამოთვლითი ნეირომეცნიერების მოდელების სინთეზი ტრანსფორმერებთან და RL პრინციპებთან.",
        "en": "Synthesizing computational neuroscience dynamics with predictive coding and embodied RL."
      },
      "edge": {
        "ge": "უნიკალური კოგნიტური ბენჩმარკები, თეორიული ნაშრომები და სიმულაციური IP.",
        "en": "Proprietary cognitive simulation benchmarks and predictive-coding architectural IP."
      },
      "guard": {
        "ge": "ფუნდამენტური კვლევა — ორიენტირებულია გრძელვადიან საერთაშორისო გრანტებსა და IP პარტნიორობაზე.",
        "en": "Fundamental theoretical research aimed at frontier grants and neuromorphic co-development."
      }
    },
    "demoLive": true
  },
  {
    "id": "32",
    "cat": "science",
    "s": "rnd",
    "flagship": false,
    "n": {
      "ge": "AI თეორემების აღმომჩენი — დისკრეტული მათემატიკის ძრავა",
      "en": "AI Theorem Discovery & Counterexample Hunter"
    },
    "statusLabel": {
      "ge": "მათემატიკური კვლევა",
      "en": "Math Frontier"
    },
    "tagline": {
      "ge": "ყველა ჩათბოტს აწყობს — გრაფთა თეორიაში რეალური კონტრმაგალითის პოვნა ლაბს გრანტებსა და ჟურნალებში სვამს.",
      "en": "Everyone builds chatbots—hunting real counterexamples in graph theory lands journals and sovereign grants."
    },
    "highlights": {
      "ge": [
        "ERC / GITA / Crypto ლაბები",
        "$25k–$150k გრანტი",
        "კონტრმაგალითების არქივი"
      ],
      "en": [
        "Grants / Crypto Security",
        "$25k–$150k Grant / R&D",
        "Discrete Search Heuristics"
      ]
    },
    "d": {
      "ge": "მათემატიკური ჰიპოთეზების ავტომატური ფორმულირება, სიმბოლური ძიება და კონტრმაგალითების პოვნა დისკრეტულ სტრუქტურებში.",
      "en": "Automated mathematical conjecture formulation, symbolic search, and counterexample hunting in graph theory and algebra."
    },
    "t": [
      "Hypothesis Gen",
      "Symbolic Math",
      "Formal Verification",
      "Combinatorics",
      "Graph Invariants"
    ],
    "demo": "Demo/Science-Math/32-ai-generated-mathematics-theorem-discovery.html",
    "dossier": {
      "buyer": {
        "ge": "ERC / GITA / Crypto ლაბები",
        "en": "Grants / Crypto Security"
      },
      "ticket": {
        "ge": "$25k–$150k გრანტი",
        "en": "$25k–$150k Grant / R&D"
      },
      "moat": {
        "ge": "კონტრმაგალითების არქივი",
        "en": "Discrete Search Heuristics"
      },
      "hook": {
        "ge": "ავტონომიური მონადირე ღამეში ამოწმებს მილიონობით გრაფს, რათა იპოვოს ზუსტი კონტრმაგალითი.",
        "en": "An autonomous math hunter sweeping millions of graph invariants overnight to kill flawed conjectures."
      },
      "psych": {
        "ge": "ფრონტიერ-პრესტიჟი — ნამდვილი მათემატიკური აღმოჩენა ქმნის უძლეველ რეპუტაციულ კაპიტალს.",
        "en": "Frontier Prestige—authentic mathematical discovery commands unmatched respect from tier-1 grants."
      },
      "luxury": {
        "ge": "დისკრეტული მათემატიკისა და კრიპტოგრაფიის აღმოჩენების სიმბოლური ძრავა.",
        "en": "Pure discovery engine targeting discrete structures, combinatorics, and cryptography."
      },
      "mech": {
        "ge": "LLM ჰიპოთეზების გენერაცია + სიმბოლური ძიების ძრავა აბსტრაქტული ალგებრისა და გრაფებისთვის.",
        "en": "LLM conjecture proposing coupled with formal symbolic verification and counterexample search."
      },
      "edge": {
        "ge": "უნიკალური ევრისტიკული ძიების ალგორითმები და დისკრეტული კონტრმაგალითების ბაზა.",
        "en": "Proprietary search heuristics and curated discrete counterexample repositories."
      },
      "guard": {
        "ge": "მათემატიკური კვლევა — ყოველი ნაპოვნი კონტრმაგალითი და ჰიპოთეზა მოწმდება ფორმალურად.",
        "en": "Mathematical frontier R&D; every discovered invariant or counterexample is formally verified."
      }
    },
    "demoLive": true
  },
  {
    "id": "33",
    "cat": "ai",
    "s": "concept",
    "flagship": false,
    "n": {
      "ge": "AI Reels Factory — ალგორითმული ყურადღების მანქანა",
      "en": "AI Reels Factory — Algorithmic Attention Monopoly"
    },
    "statusLabel": {
      "ge": "კონცეფცია / ზრდა",
      "en": "Concept / Growth"
    },
    "tagline": {
      "ge": "შეწყვიტე კრეატივზე მკითხაობა — მათემატიკური ჰუკები და ფსიქოლოგია 15 არხზე ყოველდღიურ ტრაფიკს ბეჭდავს.",
      "en": "Stop guessing creative vibes—weaponize behavioral psychology and mathematical retention curves across 15 channels at once."
    },
    "highlights": {
      "ge": [
        "D2C ბრენდები / მედია",
        "$1.5k–$4k/თვე ან $499",
        "ჰუკების A/B გენომი"
      ],
      "en": [
        "D2C Brands / Media Houses",
        "$1.5k–$4k/mo or $499",
        "Retention Hook Genome"
      ]
    },
    "d": {
      "ge": "ფსიქოლოგიასა და სტატისტიკურ A/B ტესტირებაზე დაფუძნებული სვარმი, რომელიც მართავს მრავალ არხს ვირუსული მასშტაბირებისთვის.",
      "en": "System grounded in attention math and behavioral psychology orchestrating channel swarms for repeatable viral video reach."
    },
    "t": [
      "Content Swarm",
      "Attention Models",
      "A/B Hook Science",
      "LLM Scripts",
      "Psychology"
    ],
    "demo": "Demo/AI-Automation/33-ai-reels-factory-viral.html",
    "dossier": {
      "buyer": {
        "ge": "D2C ბრენდები / მედია",
        "en": "D2C Brands / Media Houses"
      },
      "ticket": {
        "ge": "$1.5k–$4k/თვე ან $499",
        "en": "$1.5k–$4k/mo or $499"
      },
      "moat": {
        "ge": "ჰუკების A/B გენომი",
        "en": "Retention Hook Genome"
      },
      "hook": {
        "ge": "1 მეცნიერული ჰუკ-ფორმულა × 15 ავტომატური არხი = ყოველდღიური ორგანული ტრაფიკის მონოპოლია.",
        "en": "1 behavioral hook formula × 15 faceless channels = an automated attention engine compounding daily reach."
      },
      "psych": {
        "ge": "დოპამინის ინჟინერია — ბრენდები ყიდულობენ უფასო ორგანულ ნახვებს ძვირი რეკლამის ნაცვლად.",
        "en": "Dopamine Engineering—brands hate burning ad spend and eagerly buy compounding organic distribution."
      },
      "luxury": {
        "ge": "პროგრამირებადი ციფრული მედია-იმპერია ნულოვანი გადაღების ჯგუფით.",
        "en": "Programmable Viral Media Empire operating without camera crews or manual editors."
      },
      "mech": {
        "ge": "ყურადღების მოდელები, ჰუკების ფსიქოლოგია, A/B ტესტირება და LLM სკრიპტების გენერაცია.",
        "en": "Attention decay curves, cognitive hook psychology, statistical A/B testing, and LLM scripting."
      },
      "edge": {
        "ge": "თითოეულ ნიშაში დატესტილი ჰუკების გენომი და აუდიტორიის ვარდნის ტელემეტრია.",
        "en": "Winning A/B hook genome trained on proprietary second-by-second retention telemetry."
      },
      "guard": {
        "ge": "კონცეფცია — ითვალისწინებს პლატფორმების ორიგინალურობისა და ხარისხის სტანდარტებს.",
        "en": "Concept stage; designed around platform originality rules and authentic value-driven hooks."
      }
    },
    "demoLive": true
  },
  {
    "id": "46",
    "cat": "ai",
    "s": "rnd",
    "flagship": true,
    "n": {
      "ge": "ავტონომიური AI კომპანია — Agent Swarm ვენჩურული იმპერია",
      "en": "Autonomous AI Company — Executive Agent Swarm"
    },
    "statusLabel": {
      "ge": "DeepTech R&D",
      "en": "DeepTech R&D"
    },
    "tagline": {
      "ge": "სტარტაპი ადამიანური ბიუროკრატიის გარეშე: Scout, Researcher, Builder, Marketer და Verifier ერთ ეკონომიკურ მარყუჟში.",
      "en": "A corporation without payroll drag: Scout, Researcher, Builder, Marketer, and Verifier running autonomous revenue loops."
    },
    "highlights": {
      "ge": [
        "ფონდები / Founders",
        "$3.5k–$10k/თვე",
        "აგენტთა მეხსიერება"
      ],
      "en": [
        "Sovereign Founders",
        "$3.5k–$10k/mo",
        "Swarm Memory"
      ]
    },
    "d": {
      "ge": "სრული ციკლის ავტონომიური აგენტების გუნდი, რომელიც პოულობს დეფიციტს, წერს კოდს და მართავს გაყიდვებს ადამიანის ფინანსურ კარიბჭეებამდე.",
      "en": "Full-cycle multi-agent venture engine where Scout, Researcher, Builder, and Verifier agents validate ideas, ship code, and run sales under human financial locks."
    },
    "t": [
      "Multi-Agent",
      "LangGraph",
      "Human-in-the-Loop",
      "Worker/Verifier",
      "Approval Gates"
    ],
    "demo": "Demo/AI-Automation/46-autonomous-ai-company-agent.html",
    "dossier": {
      "buyer": {
        "ge": "ფონდები / Founders",
        "en": "Sovereign Founders"
      },
      "ticket": {
        "ge": "$3.5k–$10k/თვე",
        "en": "$3.5k–$10k/mo"
      },
      "moat": {
        "ge": "აგენტთა მეხსიერება",
        "en": "Swarm Memory"
      },
      "hook": {
        "ge": "5 ავტონომიური AI დირექტორი კამათობს სტრატეგიაზე, წერს კოდს და ეძებს კლიენტებს ერთ War-Room-ში.",
        "en": "5 autonomous AI executives debating strategy, shipping code, and hunting revenue inside one live war-room."
      },
      "psych": {
        "ge": "აღმასრულებელი ყოვლისშემძლეობა — მართე კორპორაციის სიმძლავრე სახლიდან პოლიტიკისა და თათბირების გარეშე.",
        "en": "God-Mode Leverage—command corporate execution velocity with zero meetings and strict capital locks."
      },
      "luxury": {
        "ge": "Sovereign Executive Swarm უცვლელი აუდიტ-ლოგებითა და ერთეულის ეკონომიკის კონტროლით.",
        "en": "Sovereign Venture Swarm fortified with immutable audit trails and hard financial approval locks."
      },
      "mech": {
        "ge": "5-აგენტიანი ორკესტრაცია, ერთეულის ეკონომიკის ვალიდაცია და შეუქცევადი კარიბჭეები.",
        "en": "5-agent orchestration enforcing unit-economics verification prior to deployment or spend."
      },
      "edge": {
        "ge": "აგენტების საერთო გრძელვადიანი მეხსიერება, კასტომ ხელსაწყოები და ავტორიზაციის ლოგები.",
        "en": "Cross-agent institutional memory, custom tool graphs, and deterministic human locks."
      },
      "guard": {
        "ge": "DeepTech R&D ფლაგმანი — ყველა შეუქცევადი ტრანზაქცია და ბილინგი საჭიროებს ადამიანის ავტორიზაციას.",
        "en": "DeepTech R&D flagship; mandatory human authorization locked on all irreversible capital actions."
      }
    },
    "demoLive": true
  },
  {
    "id": "47",
    "cat": "ai",
    "s": "rnd",
    "flagship": false,
    "n": {
      "ge": "თვითგანვითარებადი AI სვარმი — მეტა-ევოლუციური ძრავა",
      "en": "Self-Evolving Agent Swarm — Meta-Learning Core"
    },
    "statusLabel": {
      "ge": "Frontier Research",
      "en": "Frontier Research"
    },
    "tagline": {
      "ge": "სტატიკური პრომპტები პირველივე დღეს ძველდება — აგენტი, რომელიც შეცდომებზე თავად იწერს ახალ კოდს, კონკურენტებს კლავს.",
      "en": "Static prompts decay from day one—agents that inspect failures, rewrite prompts, and forge new tools compound weekly."
    },
    "highlights": {
      "ge": [
        "AI-Native ტექ-კომპანიები",
        "$4k–$12k/თვე R&D",
        "დაგროვილი შეცდომების ბანკი"
      ],
      "en": [
        "AI-Native Tech / Funds",
        "$4k–$12k/mo R&D",
        "Self-Authored Tool Bank"
      ]
    },
    "d": {
      "ge": "მეტა-აგენტები აკვირდებიან შეცდომებს, ცვლიან საკუთარ პრომპტებს, ამატებენ ხელსაწყოებს და დროთა განმავლობაში ძლიერდებიან.",
      "en": "Meta-learning agent swarm auditing its own failure logs, evolving system prompts, and synthesizing new tools autonomously."
    },
    "t": [
      "Self-Improvement",
      "Meta-Learning",
      "Prompt Evolution",
      "Tool Creation",
      "Reflection"
    ],
    "demo": "Demo/AI-Automation/47-self-evolving-agent-swarm.html",
    "dossier": {
      "buyer": {
        "ge": "AI-Native ტექ-კომპანიები",
        "en": "AI-Native Tech / Funds"
      },
      "ticket": {
        "ge": "$4k–$12k/თვე R&D",
        "en": "$4k–$12k/mo R&D"
      },
      "moat": {
        "ge": "დაგროვილი შეცდომების ბანკი",
        "en": "Self-Authored Tool Bank"
      },
      "hook": {
        "ge": "უყურე როგორ პოულობს აგენტი თავის ბაგს, ცვლის პრომპტს, წერს ხელსაწყოს და სჯობნის გუშინდელ შედეგს.",
        "en": "Watch an AI catch its own bug, rewrite its prompt, forge a Python tool, and beat yesterday’s score live."
      },
      "psych": {
        "ge": "კომპაუნდური ჩამორჩენის შიში — ფიქსირებულ პრომპტებზე დარჩენა ნიშნავს ყოველკვირეულ მოძველებას.",
        "en": "Compounding Obsolescence Fear—teams tied to static prompts fall further behind every week."
      },
      "luxury": {
        "ge": "თვითოპტიმიზებადი კორპორაციული ინტელექტის ბირთვი.",
        "en": "Self-evolving enterprise intelligence core built for compounding capability."
      },
      "mech": {
        "ge": "მეტა-აგენტური რეფლექსია, წარუმატებელი ქეისების შეგროვება და პრომპტ-ევოლუცია.",
        "en": "Meta-agent reflection loops capturing failure cases and testing evolved instructions safely."
      },
      "edge": {
        "ge": "თვითგენერირებული Python ხელსაწყოები და ვერიფიცირებული შეცდომების მეხსიერება.",
        "en": "Self-authored internal toolchains backed by verified failure-memory regression suites."
      },
      "guard": {
        "ge": "Frontier Research — ყოველი ავტო-ცვლილება გადის Sandbox რეგრესიულ ტესტს გაშვებამდე.",
        "en": "Frontier R&D; prompt and tool mutations execute inside sandboxed regression benchmarks first."
      }
    },
    "demoLive": true
  },
  {
    "id": "48",
    "cat": "ai",
    "s": "prototype",
    "flagship": false,
    "n": {
      "ge": "AI აგენტების ქარხანა — 1-კლიკიანი ოფისი SMB-ებისთვის",
      "en": "AI Agent Factory — One-Click Back-Office for SMBs"
    },
    "statusLabel": {
      "ge": "პროტოტიპი",
      "en": "Prototype"
    },
    "tagline": {
      "ge": "მიეცი 10-კაციან კლინიკას ან მარანს Fortune-500-ის ბექ-ოფისის სიმძლავრე ერთ ღილაკზე დაჭერით.",
      "en": "Give a 10-person boutique clinic, law firm, or winery the operational firepower of a Fortune 500 back office in one click."
    },
    "highlights": {
      "ge": [
        "SMB / სააგენტოები",
        "$990 + $299–$799/თვე",
        "კალენდარი & ბრენდის ტონი"
      ],
      "en": [
        "SMEs / Reseller Agencies",
        "$990 + $299–$799/mo",
        "Brand Voice & CRM Lock"
      ]
    },
    "d": {
      "ge": "პლატფორმა, რომელიც კლინიკების, იურიდიული, ტურიზმისა და ვენახებისთვის ერთ კლიკზე აწყობს მზა აგენტების გუნდს.",
      "en": "Rapid vertical assembly engine configuring tailored multi-agent squads for clinics, legal, tourism, and wineries in minutes."
    },
    "t": [
      "Agent Factory",
      "Vertical Agents",
      "n8n + LangGraph",
      "SMB Automation",
      "One-Click Deploy"
    ],
    "demo": "Demo/AI-Automation/48-ai-agent-factory-smbs.html",
    "dossier": {
      "buyer": {
        "ge": "SMB / სააგენტოები",
        "en": "SMEs / Reseller Agencies"
      },
      "ticket": {
        "ge": "$990 + $299–$799/თვე",
        "en": "$990 + $299–$799/mo"
      },
      "moat": {
        "ge": "კალენდარი & ბრენდის ტონი",
        "en": "Brand Voice & CRM Lock"
      },
      "hook": {
        "ge": "აირჩიე დარგი, დააჭირე Deploy-ს — 3 წუთში მუშაობს გაყიდვებისა და კალენდრის 4-აგენტიანი გუნდი.",
        "en": "Pick your vertical, hit deploy—watch a 4-agent booking and triage squad spin up in under 3 minutes."
      },
      "psych": {
        "ge": "სტატუსური შური — მცირე ბიზნესი მყისიერად იძენს გიგანტი კორპორაციის სისწრაფეს ახალი შტატის გარეშე.",
        "en": "Enterprise Envy—delivers big-company response velocity to lean businesses without new payroll."
      },
      "luxury": {
        "ge": "თეთრხელთათმანიანი ვერტიკალური ავტომატიზაცია ლოკალურ ბაზარზე.",
        "en": "Turnkey vertical AI squads engineered for immediate SMB deployment."
      },
      "mech": {
        "ge": "მზა დარგობრივი შაბლონები + კონფიგურაციის ძრავა კალენდარსა და CRM-თან.",
        "en": "Pre-built industry agent blueprints wired into local calendars, messaging, and CRMs."
      },
      "edge": {
        "ge": "ბრენდის ტონზე მორგებული პრომპტები და ყოველდღიური ბილინგ/ჯავშნის კავშირი.",
        "en": "Months of brand-voice tuning and deeply wired booking/billing integrations."
      },
      "guard": {
        "ge": "პროტოტიპი — შაბლონები ადაპტირდება ადგილობრივ ენასა და სამუშაო პროცესებზე.",
        "en": "Prototype stage; vertical squad templates tailor quickly to client tone and escalation rules."
      }
    },
    "demoLive": true
  },
  {
    "id": "49",
    "cat": "ai",
    "s": "rnd",
    "flagship": false,
    "n": {
      "ge": "გრძელვადიანი სამეცნიერო კვლევის ავტონომიური აგენტი",
      "en": "Long-Horizon Scientific & R&D Discovery Agent"
    },
    "statusLabel": {
      "ge": "სამეცნიერო R&D",
      "en": "Scientific R&D"
    },
    "tagline": {
      "ge": "ადამიანს 30 წუთში ავიწყდება ნაშრომი — ეს სისტემა თვეობით აკონტროლებს 10,000 ჰიპოთეზას დაუღალავად.",
      "en": "Human focus fractures after 30 minutes—this persistent agent tracks 10,000 hypotheses, proofs, and failures across months."
    },
    "highlights": {
      "ge": [
        "Biotech / Quant R&D",
        "$5k–$20k/თვე",
        "ციტატების გრაფი"
      ],
      "en": [
        "Pharma / Quant",
        "$5k–$20k/mo",
        "Citation Graph"
      ]
    },
    "d": {
      "ge": "აგენტი, რომელიც თვეების განმავლობაში აწარმოებს კვლევას: აყალიბებს ჰიპოთეზებს, გეგმავს ექსპერიმენტებს და ეძებს კონტრმაგალითებს.",
      "en": "Long-horizon research agent sustaining multi-month memory across literature RAG, experiment trees, and symbolic checks."
    },
    "t": [
      "Long-Horizon",
      "Scientific Agent",
      "Hypothesis Gen",
      "Literature RAG",
      "Wolfram / Symbolic"
    ],
    "demo": "Demo/AI-Automation/49-long-horizon-research-agent.html",
    "dossier": {
      "buyer": {
        "ge": "Biotech / Quant R&D",
        "en": "Pharma / Quant"
      },
      "ticket": {
        "ge": "$5k–$20k/თვე",
        "en": "$5k–$20k/mo"
      },
      "moat": {
        "ge": "ციტატების გრაფი",
        "en": "Citation Graph"
      },
      "hook": {
        "ge": "დაავალე თეზისი დღეს — 30 დღეში მიიღე დადასტურებული მტკიცებულებებისა და კონტრმაგალითების სრული ხე.",
        "en": "Assign a thesis today—return in 30 days to a verified tree of lemmas, dead ends, and counterexamples."
      },
      "psych": {
        "ge": "კოგნიტური უკვდავება — R&D დირექტორები იღებენ დაუღალავ მეცნიერ-თანაშემწეს ნულოვანი დავიწყებით.",
        "en": "Zero Cognitive Fatigue—arms R&D directors with relentless months-long literature synthesis."
      },
      "luxury": {
        "ge": "ინსტიტუციური სამეცნიერო ინტელექტი მაღალი ბარიერის კვლევებისთვის.",
        "en": "Sovereign Institutional Research Core designed for frontier scientific teams."
      },
      "mech": {
        "ge": "გრძელვადიანი მეხსიერების გრაფი, ლიტერატურის RAG და პერიოდული აღმასრულებელი ანგარიშები.",
        "en": "Persistent citation graphs, literature RAG, and scheduled milestone briefings."
      },
      "edge": {
        "ge": "დახურულ კორპუსზე დაგროვილი მრავალთვიანი ჰიპოთეზებისა და ვერიფიკაციის ხე.",
        "en": "Private institutional citation graphs and verified multi-month hypothesis lineage."
      },
      "guard": {
        "ge": "სამეცნიერო R&D — ყველა შუალედური დასკვნა გადის ექსპერტის შემოწმებას.",
        "en": "Scientific R&D; periodic milestone briefs allow researchers to steer and validate branches."
      }
    },
    "demoLive": true
  },
  {
    "id": "50",
    "cat": "ai",
    "s": "concept",
    "flagship": false,
    "n": {
      "ge": "მრავალაგენტიანი დებატებისა და რისკ-ვერიფიკაციის ფარი",
      "en": "Adversarial Multi-Agent Debate & Risk Firewall"
    },
    "statusLabel": {
      "ge": "კონცეფცია",
      "en": "Concept"
    },
    "tagline": {
      "ge": "ერთი ჰალუცინირებული AI $1M-იან სარჩელს იწვევს — სამი მოწინააღმდეგე აგენტი ბრუტალურად ამოწმებს გადაწყვეტილებას.",
      "en": "One hallucinating AI creates million-dollar liability—adversarial Proponent, Prosecutor, and Judge agents stress-test deals first."
    },
    "highlights": {
      "ge": [
        "იურიდ. / FinTech",
        "$1.5k–$5k/თვე",
        "აუდიტის რუბრიკა"
      ],
      "en": [
        "Legal / FinTech",
        "$1.5k–$5k/mo",
        "Compliance Trails"
      ]
    },
    "d": {
      "ge": "პროპონენტი, ოპონენტი, რედაქტორი და ვერიფიკატორი ეკამათებიან ერთმანეთს კონსენსუსამდე ან ადამიანის საბოლოო დამტკიცებამდე.",
      "en": "Red-teaming verification architecture pitting proponent, opponent, editor, and verifier agents against high-stakes decisions."
    },
    "t": [
      "Adversarial Debate",
      "Red Teaming",
      "Verification",
      "High-Stakes Compliance",
      "Consensus"
    ],
    "demo": "Demo/AI-Automation/50-multi-agent-debate-verification-system.html",
    "dossier": {
      "buyer": {
        "ge": "იურიდ. / FinTech",
        "en": "Legal / FinTech"
      },
      "ticket": {
        "ge": "$1.5k–$5k/თვე",
        "en": "$1.5k–$5k/mo"
      },
      "moat": {
        "ge": "აუდიტის რუბრიკა",
        "en": "Compliance Trails"
      },
      "hook": {
        "ge": "პროპონენტი vs პროკურორი vs მოსამართლე AI: ნახე როგორ გლეჯენ $1M კონტრაქტს ხელმოწერამდე.",
        "en": "Proponent vs. Prosecutor vs. Judge AI: watch three rival models dissect a $1M contract before sign-off."
      },
      "psych": {
        "ge": "პარანოიდული უსაფრთხოება — ბორდები სიამოვნებით ყიდულობენ ფარს AI სკანდალის ასარიდებლად.",
        "en": "Liability Immunity—C-suites fear rogue AI mistakes and gladly fund adversarial safeguards."
      },
      "luxury": {
        "ge": "საბჭოს დონის AI Red-Team კომიტეტი მაღალი რისკის გადაწყვეტილებებისთვის.",
        "en": "Boardroom-grade AI Red-Team Firewall minimizing high-stakes hallucinations."
      },
      "mech": {
        "ge": "მრავალაგენტიანი დაპირისპირება, კონტრარგუმენტების სინთეზი და კონსენსუსის ზღვარი.",
        "en": "Structured adversarial debate scoring, citation cross-checks, and gated human escalation."
      },
      "edge": {
        "ge": "კომპანიის შიდა რისკ-პოლიტიკაზე მორგებული წესები და აუდიტის ლოგები.",
        "en": "Firm-specific risk tolerance rubrics and immutable compliance verification trails."
      },
      "guard": {
        "ge": "კონცეფცია — ამცირებს ერთი მოდელის შეცდომის რისკს, თუმცა საბოლოო ხელმოწერა ადამიანისაა.",
        "en": "Concept stage; sharply lowers single-model error while keeping ultimate sign-off human."
      }
    },
    "demoLive": true
  },
  {
    "id": "51",
    "cat": "ai",
    "s": "concept",
    "flagship": false,
    "n": {
      "ge": "აგენტთაშორისი ეკონომიკა & ავტონომიური ბაზარი",
      "en": "Agent-to-Agent Economy & Settlement Rails"
    },
    "statusLabel": {
      "ge": "კონცეფცია / ჰორიზონტი",
      "en": "Concept / Horizon"
    },
    "tagline": {
      "ge": "ნუ ააწყობ მხოლოდ ერთ მუშა აგენტს — იყავი ბირჟა და ესქრო გზა, სადაც მილიონობით აგენტი ერთმანეთს ქირაობს.",
      "en": "Don’t just build one agent worker—own the clearinghouse, escrow, and reputation rails where millions hire each other."
    },
    "highlights": {
      "ge": [
        "AI ინფრა / API გუნდები",
        "2.5–5% Fee + $990/თვე",
        "ესქრო & ნდობის ლიკვიდობა"
      ],
      "en": [
        "AI Infra / API Teams",
        "2.5–5% Fee + $990/mo",
        "Escrow & Trust Liquidity"
      ]
    },
    "d": {
      "ge": "ეკონომიკური ინფრასტრუქტურა, სადაც აგენტები უხდიან ერთმანეთს, ქირაობენ სპეციალისტ აგენტებს და ასრულებენ ჯაჭვურ ამოცანებს.",
      "en": "Autonomous commerce clearinghouse where specialized agents discover, escrow, verify, and settle micro-contracts autonomously."
    },
    "t": [
      "Agent Economy",
      "Marketplace",
      "x402 Payments",
      "Orchestration",
      "Autonomous Commerce"
    ],
    "demo": "Demo/AI-Automation/51-agent-to-agent-economy-marketplace.html",
    "dossier": {
      "buyer": {
        "ge": "AI ინფრა / API გუნდები",
        "en": "AI Infra / API Teams"
      },
      "ticket": {
        "ge": "2.5–5% Fee + $990/თვე",
        "en": "2.5–5% Fee + $990/mo"
      },
      "moat": {
        "ge": "ესქრო & ნდობის ლიკვიდობა",
        "en": "Escrow & Trust Liquidity"
      },
      "hook": {
        "ge": "კოდის აგენტი მონაცემების გარეშე რჩება — თავად ქირაობს მომპოვებელ აგენტს $0.12-ად წამებში.",
        "en": "A coding agent short on market data hires a scraping agent for $0.12 mid-task—zero human friction."
      },
      "psych": {
        "ge": "პლატფორმული როიალტი — ინვესტორები აფასებენ არა ერთ აპს, არამედ აგენტების საგადახდო რელსებს.",
        "en": "Tollbooth Monopoly—investors prize owning the settlement layer over single agent tools."
      },
      "luxury": {
        "ge": "მომავალი ავტონომიური ეკონომიკის ფინანსური და ვერიფიკაციის ხერხემალი.",
        "en": "Financial clearing and reputation rails for the autonomous agent economy."
      },
      "mech": {
        "ge": "მიკროგადახდები (x402), ავტომატური ესქრო და შესრულების ვერიფიკაცია.",
        "en": "Programmable x402 micro-settlements, automated escrow locks, and output verification."
      },
      "edge": {
        "ge": "ორმხრივი ქსელური ლიკვიდობა, აგენტების რეპუტაციული ქულები და ესქრო არქივი.",
        "en": "Two-sided agent liquidity, cryptographic trust scores, and automated escrow rails."
      },
      "guard": {
        "ge": "ჰორიზონტის კონცეფცია — გათვალისწინებულია საგადახდო კვოტები და ხარჯვის მკაცრი ლიმიტები.",
        "en": "Horizon concept; enforces hard spend caps and human-configured budget ceilings per agent."
      }
    },
    "demoLive": true
  },
  {
    "id": "35",
    "cat": "vision",
    "s": "prototype",
    "flagship": false,
    "n": {
      "ge": "ტრაფიკის & პარკირების 3D Smart-City ტყუპი",
      "en": "Traffic & Parking 3D Smart-City Command Twin"
    },
    "statusLabel": {
      "ge": "პროტოტიპის მიმართულება",
      "en": "Prototype Direction"
    },
    "tagline": {
      "ge": "მუნიციპალური ბიუჯეტები Excel-ზე არ იხსნება — ცოცხალი 3D Unreal/Unity გზაჯვარედინი პირველივე შეხვედრაზე ყიდის.",
      "en": "City budgets don’t unlock for spreadsheets—a live Unreal/Unity 3D intersection powered by real CCTV wins tenders fast."
    },
    "highlights": {
      "ge": [
        "მერიები / დეველოპერები",
        "$12k–$45k + $1.8k/თვე",
        "ქალაქის 3D გეომეტრია"
      ],
      "en": [
        "Cities / Toll Operators",
        "$12k–$45k + $1.8k/mo",
        "Bespoke 3D City Twin"
      ]
    },
    "d": {
      "ge": "რეალურ დროში ტრაფიკისა და პარკირების ანალიტიკა YOLO + 3D სცენით, Unity/Unreal ვიზუალიზაციითა და VR პრევიუთი.",
      "en": "Real-time traffic and parking intelligence fusing YOLO streams into live Unity/Unreal 3D twins and municipal APIs."
    },
    "t": [
      "YOLOv8/v11",
      "3D Scene",
      "Unity / Unreal",
      "RTSP",
      "Municipal API"
    ],
    "demo": "Demo/Computer-Vision/35-traffic-parking-3d-analytics.html",
    "dossier": {
      "buyer": {
        "ge": "მერიები / დეველოპერები",
        "en": "Cities / Toll Operators"
      },
      "ticket": {
        "ge": "$12k–$45k + $1.8k/თვე",
        "en": "$12k–$45k + $1.8k/mo"
      },
      "moat": {
        "ge": "ქალაქის 3D გეომეტრია",
        "en": "Bespoke 3D City Twin"
      },
      "hook": {
        "ge": "ქუჩის კამერები რეალურ დროში აცოცხლებენ მანქანებს ინტერაქტიულ 3D/VR ქალაქის მოდელში.",
        "en": "Live street CCTV feeds spawning real moving vehicles inside an interactive 3D VR intersection live."
      },
      "psych": {
        "ge": "აღმასრულებელი ღმერთის ხედვა — ვიზუალური დომინაცია 3D დაფაზე სწრაფად ხურავს მუნიციპალურ ტენდერებს.",
        "en": "Executive God-View—visual dominance in a 3D command room unlocks municipal capital rapidly."
      },
      "luxury": {
        "ge": "ფუტურისტული Smart-City სივრცითი მართვის ცენტრი.",
        "en": "Flagship Smart-City Spatial Command OS built for urban planners and developers."
      },
      "mech": {
        "ge": "YOLO ობიექტების დეტექცია + 3D რეკონსტრუქცია + მუნიციპალური API და VR პრევიუ.",
        "en": "YOLO multi-camera telemetry projected onto 3D geometry with VR review and city APIs."
      },
      "edge": {
        "ge": "ქალაქის კასტომ 3D რელიეფი და მრავალ-გზაჯვარედინიანი კამერების კალიბრაცია.",
        "en": "Custom 3D municipal geometry paired with calibrated multi-intersection feeds."
      },
      "guard": {
        "ge": "პროტოტიპის მიმართულება — თავსებადია არსებულ საქალაქო RTSP კამერებთან.",
        "en": "Prototype direction compatible with existing municipal RTSP camera networks."
      }
    },
    "demoLive": true
  },
  {
    "id": "37",
    "cat": "vision",
    "s": "concept",
    "flagship": false,
    "n": {
      "ge": "ახალი სენსი — ოფლაინ ასისტიური ხედვის სათვალე",
      "en": "New Sense — Sovereign Offline Assistive Vision"
    },
    "statusLabel": {
      "ge": "კონცეფცია / სოციალური",
      "en": "Concept / Social Impact"
    },
    "tagline": {
      "ge": "მხედველობადაქვეითებულ ადამიანს სჭირდება თავისუფლება და არა ღრუბლოვანი დაყოვნება — sub-100ms ხმოვანი რადარი ოფლაინ მუშაობს.",
      "en": "Visually impaired users need independence, not cloud lag—sub-100ms offline spatial speech guides them privately."
    },
    "highlights": {
      "ge": [
        "დაზღვევა / NGO / გრანტები",
        "გრანტები + $19/თვე Pro",
        "ლოკალური გზების მეხსიერება"
      ],
      "en": [
        "Health Insurers / Grants",
        "Grants + $19/mo Pro",
        "On-Device Spatial Audio"
      ]
    },
    "d": {
      "ge": "მხედველობადაქვეითებულთათვის შექმნილი ოფლაინ ასისტიური ხედვა: ობიექტების ამოცნობა, დაბრკოლებების არიდება და ხმოვანი გიდი.",
      "en": "Privacy-first on-device assistive vision providing real-time object awareness, obstacle cues, and voice guidance offline."
    },
    "t": [
      "YOLOv8",
      "MediaPipe",
      "Edge Device",
      "Voice Feedback",
      "On-Device AI"
    ],
    "demo": "Demo/Computer-Vision/37-new-sense-assistive-computer.html",
    "dossier": {
      "buyer": {
        "ge": "დაზღვევა / NGO / გრანტები",
        "en": "Health Insurers / Grants"
      },
      "ticket": {
        "ge": "გრანტები + $19/თვე Pro",
        "en": "Grants + $19/mo Pro"
      },
      "moat": {
        "ge": "ლოკალური გზების მეხსიერება",
        "en": "On-Device Spatial Audio"
      },
      "hook": {
        "ge": "გადატვირთულ ქუჩაში ინტერნეტის გარეშე სათვალე მშვიდი ხმით გაფრთხილებს ყოველ დაბრკოლებაზე.",
        "en": "Navigate crowded streets 100% offline while subtle spatial voice cues map obstacles in real time."
      },
      "psych": {
        "ge": "ღირსება და სოციალური მისია — ნულოვანი ბიომეტრია და ოფლაინ სისწრაფე მარტივად იზიდავს Impact გრანტებს.",
        "en": "Dignity & Impact—zero cloud snooping or latency wins strong NGO, insurer, and EU grant support."
      },
      "luxury": {
        "ge": "ადამიანზე ორიენტირებული პერსონალური სენსორული გაძლიერების სისტემა.",
        "en": "Human-Centered Sensory Augmentation built on private pocket/glasses silicon."
      },
      "mech": {
        "ge": "Edge ინფერენსი სმარტფონზე ან სათვალეზე დაბალი ლატენტობის ხმოვანი სინთეზით.",
        "en": "On-device quantized vision paired with low-latency directional voice prompts."
      },
      "edge": {
        "ge": "მომხმარებლის ხმოვანი პროფილი და ნაცნობი შენობების ლოკალური მეხსიერება.",
        "en": "Personalized spatial audio cues and private on-device landmark familiarity."
      },
      "guard": {
        "ge": "კონცეფცია — შექმნილია დამხმარე გზამკვლევად და არა ტრადიციული ხელჯოხის შემცვლელად.",
        "en": "Social impact concept; acts as an assistive augmentation layer alongside mobility aids."
      }
    },
    "demoLive": true
  },
  {
    "id": "52",
    "cat": "vision",
    "s": "rnd",
    "flagship": false,
    "n": {
      "ge": "კონტექსტუალური პაციენტის Guardian — ნულოვანი ცრუ განგაში",
      "en": "Contextual Patient Guardian — Zero-False-Alarm Ward AI"
    },
    "statusLabel": {
      "ge": "DeepTech R&D",
      "en": "DeepTech R&D"
    },
    "tagline": {
      "ge": "ექთნები სიგნალების 85%-ს აიგნორებენ, რადგან სენსორები ტყუიან — კონტექსტუალური AI არჩევს დახმარებას დაცემისგან.",
      "en": "Nurses ignore 85% of dumb alarms because sensors cry wolf—contextual pose AI separates staff help from solo collapse."
    },
    "highlights": {
      "ge": [
        "კლინიკები / მოვლა",
        "$35–$65 საწოლი",
        "პალატის ტრიაჟი"
      ],
      "en": [
        "Hospitals / Care",
        "$35–$65/bed/mo",
        "Nurse-Call Sync"
      ]
    },
    "d": {
      "ge": "YOLOv8/v11 + პოზისა და დროითი მოძრაობის ანალიზი განასხვავებს მარტო პაციენტს, პერსონალის დახმარებას და უსაფრთხო აქტივობას.",
      "en": "Temporal pose and context intelligence distinguishing assisted patient movement from real solo collapse—alerting only on genuine risk."
    },
    "t": [
      "YOLOv8/v11",
      "Pose Estimation",
      "Temporal Context",
      "Zero False Alarms",
      "Hospital Edge"
    ],
    "demo": "Demo/Computer-Vision/52-contextual-patient-guardian.html",
    "dossier": {
      "buyer": {
        "ge": "კლინიკები / მოვლა",
        "en": "Hospitals / Care"
      },
      "ticket": {
        "ge": "$35–$65 საწოლი",
        "en": "$35–$65/bed/mo"
      },
      "moat": {
        "ge": "პალატის ტრიაჟი",
        "en": "Nurse-Call Sync"
      },
      "hook": {
        "ge": "ჩვეულებრივი სენსორი ყვირის ექთნის დახმარებაზე; Guardian დუმს — და 0.4 წამში რეკავს მარტო დაცემისას.",
        "en": "Dumb detectors scream when nurses help a patient up; Guardian stays silent—and fires in 0.4s on solo falls."
      },
      "psych": {
        "ge": "პერსონალის გადაწვისა და იურიდიული სარჩელის შიში — განგაში მოდის მხოლოდ ნამდვილ საფრთხეზე.",
        "en": "Alarm Fatigue & Malpractice Relief—eliminates nurse burnout and catastrophic missed-fall claims."
      },
      "luxury": {
        "ge": "პალატის ინტელექტუალური კონტექსტუალური მცველი პრემიუმ ჰოსპიტალებისთვის.",
        "en": "Contextual Clinical Vigilance engineered for private hospitals and senior residences."
      },
      "mech": {
        "ge": "მრავალადამიანიანი კონტექსტი ოთახში + დროითი პოზის ტრაექტორიის კლასიფიკაცია.",
        "en": "Multi-person room context modeling coupled with temporal skeletal velocity scoring."
      },
      "edge": {
        "ge": "პირდაპირი ინტეგრაცია ექთნის პულტთან და ცრუ განგაშებისგან თავისუფალი ნდობა.",
        "en": "Direct nurse-call webhook integration backed by trusted zero-false-alarm reliability."
      },
      "guard": {
        "ge": "DeepTech R&D — კლინიკური გამოცდა საჭიროებს საავადმყოფოს ეთიკურ და ტექნიკურ პროტოკოლს.",
        "en": "DeepTech R&D; deployment follows hospital safety workflows and human nurse confirmation."
      }
    },
    "demoLive": true
  },
  {
    "id": "53",
    "cat": "vision",
    "s": "rnd",
    "flagship": false,
    "n": {
      "ge": "Privacy-First დაცემის დეტექცია — ჩონჩხი ვიდეოს გარეშე",
      "en": "Privacy-First Fall Detection — Skeleton-Only Edge"
    },
    "statusLabel": {
      "ge": "Ethical CV R&D",
      "en": "Ethical CV R&D"
    },
    "tagline": {
      "ge": "საავადმყოფოს იურისტები კამერებს პრივატულობის გამო ბლოკავენ — პიქსელების წაშლა და ჩონჩხის კითხვა ბარიერს ხსნის.",
      "en": "Hospital boards block cameras over privacy lawsuits—discarding raw pixels at the edge and reading only skeletons clears compliance."
    },
    "highlights": {
      "ge": [
        "EU / კერძო კლინიკა",
        "$29–$55 ოთახი",
        "GDPR ჩონჩხი"
      ],
      "en": [
        "Senior Living / Care",
        "$29–$55/room/mo",
        "GDPR Edge Immunity"
      ]
    },
    "d": {
      "ge": "კამერა ამუშავებს მხოლოდ კონტურებსა და ჩონჩხს Edge მოწყობილობაზე. ნედლი ვიდეო არასდროს ინახება და არ იგზავნება.",
      "en": "Processes strictly abstract contours and skeletal joints on Edge silicon—raw video is never stored or transmitted."
    },
    "t": [
      "Privacy-First",
      "Silhouette / Skeleton",
      "Edge AI",
      "Fall Detection",
      "No Raw Video"
    ],
    "demo": "Demo/Computer-Vision/53-privacy-first-fall-detection.html",
    "dossier": {
      "buyer": {
        "ge": "EU / კერძო კლინიკა",
        "en": "Senior Living / Care"
      },
      "ticket": {
        "ge": "$29–$55 ოთახი",
        "en": "$29–$55/room/mo"
      },
      "moat": {
        "ge": "GDPR ჩონჩხი",
        "en": "GDPR Edge Immunity"
      },
      "hook": {
        "ge": "ნულოვანი სახე, ნულოვანი ვიდეო ჩანაწერი — ეკრანზე ჩანს მხოლოდ გეომეტრიული ჩონჩხი, რომელიც იცავს პაციენტს.",
        "en": "Zero faces, zero skin, zero video saved—just pure geometric stick-figures protecting vulnerable patients 24/7."
      },
      "psych": {
        "ge": "იურიდიული იმუნიტეტი — ოჯახები და დირექტორები უარს ამბობენ კამერებზე, მაგრამ ენდობიან ჩონჩხს.",
        "en": "Legal & Ethical Immunity—families reject room cameras yet readily approve anonymous skeleton telemetry."
      },
      "luxury": {
        "ge": "Privacy-by-Design ეთიკური უსაფრთხოების სტანდარტი რეგულირებადი გარემოსთვის.",
        "en": "Zero-surveillance clinical safety appliance engineered for strict GDPR/HIPAA environments."
      },
      "mech": {
        "ge": "ლოკალურ Edge-ზე პიქსელების გადაყრა და მხოლოდ ანონიმური კოორდინატების დამუშავება.",
        "en": "On-device frame buffer purging converting optical feeds directly into skeletal vectors."
      },
      "edge": {
        "ge": "მარეგულირებელთან თავსებადი არქიტექტურა და ავტომატური ექთნის განგაში.",
        "en": "Privacy-by-design compliance certification paired with automated alert routing."
      },
      "guard": {
        "ge": "Ethical CV R&D — ნედლი ვიდეო ფიზიკურად არ გადის მოწყობილობის მეხსიერებიდან.",
        "en": "Ethical CV R&D; guarantees zero raw video egress or cloud visual persistence."
      }
    },
    "demoLive": true
  },
  {
    "id": "54",
    "cat": "vision",
    "s": "rnd",
    "flagship": false,
    "n": {
      "ge": "კონტაქტის გარეშე ვიტალების მონიტორინგი — უკაბელო rPPG",
      "en": "Contactless Multi-Vital Telemetry — Wire-Free ICU Vision"
    },
    "statusLabel": {
      "ge": "R&D მიმართულება",
      "en": "R&D Direction"
    },
    "tagline": {
      "ge": "პაციენტები იხსნიან სენსორებსა და კაბელებს — ერთი კამერა უკონტაქტოდ ზომავს სუნთქვას, პულსის პროქსისა და ტკივილის პოზას.",
      "en": "Restless patients tear off finger clips and leads—one overhead camera reads breathing, pulse proxy, and pain posture wire-free."
    },
    "highlights": {
      "ge": [
        "ICU / ძილის ცენტრი",
        "$80–$150 საწოლი",
        "ვიტალების პროფილი"
      ],
      "en": [
        "ICUs / Telehealth",
        "$80–$150/bed/mo",
        "Vital Baselines"
      ]
    },
    "d": {
      "ge": "ერთი კამერიდან იზომება სუნთქვის სიხშირე, გულისცემის პროქსი (rPPG), პოზა და სტრესის ინდიკატორები კონტაქტის გარეშე.",
      "en": "Simultaneously extracts breathing cadence, rPPG pulse proxy, posture, and distress cues from a single camera without contact."
    },
    "t": [
      "rPPG",
      "Breathing Rate",
      "Pose & Pain",
      "Contactless Vitals",
      "ICU / Ward"
    ],
    "demo": "Demo/Computer-Vision/54-contactless-multi-vital-monitoring.html",
    "dossier": {
      "buyer": {
        "ge": "ICU / ძილის ცენტრი",
        "en": "ICUs / Telehealth"
      },
      "ticket": {
        "ge": "$80–$150 საწოლი",
        "en": "$80–$150/bed/mo"
      },
      "moat": {
        "ge": "ვიტალების პროფილი",
        "en": "Vital Baselines"
      },
      "hook": {
        "ge": "გულმკერდის მიკრო-მოძრაობითა და კანის ტონის ტალღით სისტემა კითხულობს სუნთქვასა და პულსის პროქსის სადენის გარეშე.",
        "en": "Reading respiratory rate and pulse proxy off chest micro-motion and skin-tone shifts—zero wires touching skin."
      },
      "psych": {
        "ge": "ფარული გაუარესების შიში — ფასდაუდებელია ICU, პედიატრიულ და დამწვრობის პალატებში, სადაც კაბელი შეუძლებელია.",
        "en": "Silent Deterioration Fear—crucial in burn, pediatric, and ICU wards where sensors irritate or detach."
      },
      "luxury": {
        "ge": "უკონტაქტო კლინიკური ტელემეტრიის დამხმარე პლატფორმა.",
        "en": "Contactless Clinical Decision Support tailored for high-acuity healthcare."
      },
      "mech": {
        "ge": "rPPG ოპტიკური სიგნალის ექსტრაქცია + გულმკერდის მოძრაობა და პოზის ანალიზი.",
        "en": "Optical rPPG signal extraction fused with chest respiratory kinematics and pain cues."
      },
      "edge": {
        "ge": "პაციენტის დროითი ტრენდების პროფილი და EHR სისტემებთან ინტეგრაცია.",
        "en": "Longitudinal patient baseline curves and EHR vital-trend telemetry integration."
      },
      "guard": {
        "ge": "R&D მიმართულება — წარმოადგენს დამხმარე ტენდენციურ მონიტორინგს და არა სერტიფიცირებულ სამედიცინო ხელსაწყოს.",
        "en": "R&D direction; assistive trend proxy requiring formal clinical calibration before diagnostic claims."
      }
    },
    "demoLive": true
  },
  {
    "id": "55",
    "cat": "vision",
    "s": "concept",
    "flagship": false,
    "n": {
      "ge": "საავადმყოფოს ციფრული ტყუპი — განყოფილების ნაკადის AI",
      "en": "Hospital Motion Digital Twin — Ward Flow Command"
    },
    "statusLabel": {
      "ge": "კონცეფცია",
      "en": "Concept"
    },
    "tagline": {
      "ge": "საავადმყოფოები მილიონებს კარგავენ დერეფნის საცობებში — მრავალკამერიანი ტყუპი უხილავ ქაოსს ერთ ეკრანზე ხატავს.",
      "en": "Hospitals bleed millions to ward bottlenecks—multi-camera motion streams expose abandoned rooms and congestion on one twin."
    },
    "highlights": {
      "ge": [
        "ჰოსპიტალური ქსელები",
        "$2.5k–$8k/თვე ფლიგელზე",
        "შენობის ციფრული გეგმა"
      ],
      "en": [
        "Hospital Networks",
        "$2.5k–$8k/mo per Wing",
        "Facility Flow Benchmarks"
      ]
    },
    "d": {
      "ge": "რამდენიმე კამერიდან ანონიმური პოზები ქმნის მთელი განყოფილების ციფრულ ტყუპს: აჩვენებს გადატვირთვას და პერსონალის მარშრუტებს.",
      "en": "Multi-camera pose streams constructing an anonymous ward digital twin that surfaces overload, solo patients, and staff paths."
    },
    "t": [
      "Digital Twin",
      "Multi-Camera",
      "Pose Streams",
      "Hospital Operations",
      "Analytics"
    ],
    "demo": "Demo/Computer-Vision/55-hospital-motion-digital-twin.html",
    "dossier": {
      "buyer": {
        "ge": "ჰოსპიტალური ქსელები",
        "en": "Hospital Networks"
      },
      "ticket": {
        "ge": "$2.5k–$8k/თვე ფლიგელზე",
        "en": "$2.5k–$8k/mo per Wing"
      },
      "moat": {
        "ge": "შენობის ციფრული გეგმა",
        "en": "Facility Flow Benchmarks"
      },
      "hook": {
        "ge": "მთელი საავადმყოფოს სართული იქცევა მანათობელ ნაკადის რუკად — წამებში ჩანს სად იჭედება პროცესი.",
        "en": "Watch an entire hospital wing turn into an anonymous glowing flow map exposing bottlenecks live."
      },
      "psych": {
        "ge": "ოპერაციული სიბრმავის დასასრული — CEO პირველად ხედავს რეალურ დროში პალატებისა და ექთნების დატვირთვას.",
        "en": "Executive Blindness Cure—hospital leaders see real-time corridor friction and neglect risks instantly."
      },
      "luxury": {
        "ge": "ჰოსპიტალური ქსელების აღმასრულებელი ოპერაციული ციფრული ტყუპი.",
        "en": "Executive Operations Digital Twin designed for multi-wing healthcare campuses."
      },
      "mech": {
        "ge": "მრავალკამერიანი ტრაექტორიების სინთეზი სართულის არქიტექტურულ 2D/3D გეგმაზე.",
        "en": "Multi-camera anonymous trajectory fusion mapped onto architectural floorplans."
      },
      "edge": {
        "ge": "შენობის ციფრული გეგმა და ცვლების დაგეგმვის ისტორიული ბენჩმარკები.",
        "en": "Custom facility digital twin calibration and shift-staffing optimization records."
      },
      "guard": {
        "ge": "კონცეფცია — იყენებს ანონიმურ ნაკადებს ოპერაციული ეფექტურობისა და უსაფრთხოებისთვის.",
        "en": "Concept stage; aggregates anonymized motion trajectories for operational optimization."
      }
    },
    "demoLive": true
  },
  {
    "id": "56",
    "cat": "vision",
    "s": "concept",
    "flagship": false,
    "n": {
      "ge": "ქირურგიული ინსტრუმენტების & სტერილობის OR აუდიტორი",
      "en": "Surgical Instrument & Sterility Black-Box AI"
    },
    "statusLabel": {
      "ge": "კონცეფცია",
      "en": "Concept"
    },
    "tagline": {
      "ge": "დარჩენილი ერთი ინსტრუმენტი ან სტერილობის შეუმჩნეველი დარღვევა $2M სარჩელს იწვევს — OR AI უშეცდომო მოწმეა.",
      "en": "One miscounted instrument or unseen sterility breach triggers huge liability—edge CV acts as an unblinking OR black box."
    },
    "highlights": {
      "ge": [
        "ქირურგიული ცენტრები",
        "$1.2k–$3k/თვე OR-ზე",
        "ინსტრუმენტების ბაზა & ლოგები"
      ],
      "en": [
        "Surgical Centers / Insurers",
        "$1.2k–$3k/mo per OR",
        "Medico-Legal Audit Logs"
      ]
    },
    "d": {
      "ge": "ოპერაციულ ოთახში ითვლის ინსტრუმენტებს, აფიქსირებს სტერილური ზონის დარღვევას და აანალიზებს პერსონალის პროტოკოლს.",
      "en": "Detects and counts surgical instruments, flags sterility-zone violations, and tracks operating-room workflow compliance."
    },
    "t": [
      "Instrument Count",
      "OR Analytics",
      "Sterility Breach",
      "Workflow",
      "Computer Vision"
    ],
    "demo": "Demo/Computer-Vision/56-surgical-instrument-staff-behavior.html",
    "dossier": {
      "buyer": {
        "ge": "ქირურგიული ცენტრები",
        "en": "Surgical Centers / Insurers"
      },
      "ticket": {
        "ge": "$1.2k–$3k/თვე OR-ზე",
        "en": "$1.2k–$3k/mo per OR"
      },
      "moat": {
        "ge": "ინსტრუმენტების ბაზა & ლოგები",
        "en": "Medico-Legal Audit Logs"
      },
      "hook": {
        "ge": "ყველა სკალპელი და მომჭერი ავტომატურად ითვლება — სისტემა წამებში აფრთხილებს სტერილობის დარღვევაზე.",
        "en": "Every scalpel and clamp counted visually in real time—flagging sterility zone breaches before incision."
      },
      "psych": {
        "ge": "მილიონიანი სარჩელის ფარი — საოპერაციო ცენტრები და სადაზღვევოები იხდიან რისკის განულებაში.",
        "en": "Malpractice Shield—surgical groups and insurers gladly pay to prevent catastrophic OR errors."
      },
      "luxury": {
        "ge": "საოპერაციო ბლოკის ავტონომიური ხარისხისა და უსაფრთხოების შავი ყუთი.",
        "en": "Autonomous Operating-Room Safety Black Box engineered for elite surgical suites."
      },
      "mech": {
        "ge": "ინსტრუმენტების ვიზუალური აღრიცხვა და სტერილური პერიმეტრის კვეთის დეტექცია.",
        "en": "Real-time tray tool counting combined with sterile-field boundary monitoring."
      },
      "edge": {
        "ge": "კლინიკის ქირურგიული ნაკრებების მოდელები და მედიკო-ლეგალური აუდიტის ლოგები.",
        "en": "Custom surgical tray vision libraries and immutable OR compliance logs."
      },
      "guard": {
        "ge": "კონცეფცია — ასრულებს აუდიტორული უსაფრთხოების მხარდამჭერ ფუნქციას ქირურგიული გუნდისთვის.",
        "en": "Concept stage; assists scrub nurses and OR leads without overriding surgical judgment."
      }
    },
    "demoLive": true
  },
  {
    "id": "57",
    "cat": "vision",
    "s": "concept",
    "flagship": true,
    "n": {
      "ge": "SmartPlay AI — სკოლებისა და მოედნების ეთიკური უსაფრთხოება",
      "en": "SmartPlay AI — Privacy-First Playground & School Safety"
    },
    "statusLabel": {
      "ge": "სოციალური DeepTech",
      "en": "Social DeepTech"
    },
    "tagline": {
      "ge": "ბავშვთა უსაფრთხოება თვალთვალის გარეშე: ბულინგის, დაცემისა და პერიმეტრის დარღვევის Edge დეტექცია სახეების გარეშე.",
      "en": "Child safety without dystopian surveillance: detecting bullying, falls, and perimeter exits with zero facial ID."
    },
    "highlights": {
      "ge": [
        "სკოლები / მერიები",
        "$390–$950/თვე",
        "Edge გეოფენსინგი"
      ],
      "en": [
        "Private Schools",
        "$390–$950/mo",
        "Zero-Face Edge"
      ]
    },
    "d": {
      "ge": "Edge AI პლატფორმა სკოლებისა და მოედნებისთვის: ამოიცნობს აგრესიას, იზოლაციასა და სახიფათო ზონაში შესვლას — ნედლი ვიდეო არ ტოვებს მოწყობილობას.",
      "en": "Edge AI appliance flagging bullying altercations, falls, isolation, and danger-zone exits without capturing faces or streaming video."
    },
    "t": [
      "Privacy-First",
      "Edge AI",
      "YOLOv8/v11",
      "Pose Estimation",
      "Geofencing",
      "No Face ID"
    ],
    "demo": "Demo/Computer-Vision/57-smartplay-ai-privacy-first-playground.html",
    "dossier": {
      "buyer": {
        "ge": "სკოლები / მერიები",
        "en": "Private Schools"
      },
      "ticket": {
        "ge": "$390–$950/თვე",
        "en": "$390–$950/mo"
      },
      "moat": {
        "ge": "Edge გეოფენსინგი",
        "en": "Zero-Face Edge"
      },
      "hook": {
        "ge": "ბავშვების დაცვა ტოტალური თვალთვალის გარეშე — ნედლი ვიდეო და ბიომეტრია არასდროს ტოვებს სკოლას.",
        "en": "Protect children from bullying and danger zones with zero facial recognition and zero raw cloud video."
      },
      "psych": {
        "ge": "მშობლების ნდობა & SAFETY WITHOUT SURVEILLANCE — სკოლები იღებენ პრემიუმ რეპუტაციას პრივატულობის დაცვით.",
        "en": "Parental Trust—elite schools justify premium tuition with proven safety and strict anti-surveillance privacy."
      },
      "luxury": {
        "ge": "ეთიკური ლოკალური Edge AI სკოლების, ბაღებისა და მუნიციპალური მოედნებისთვის.",
        "en": "Ethical Edge Safety Appliance designed for modern campuses and municipalities."
      },
      "mech": {
        "ge": "ლოკალური Jetson/RPi დამუშავება, ჭკვიანი გეოფენსინგი, კონფლიქტის და იზოლაციის სიგნალები.",
        "en": "Local Jetson/RPi pose analytics, multi-risk geofencing, and supervisor dispatch alerts."
      },
      "edge": {
        "ge": "კამპუსის ვირტუალური უსაფრთხოების ზონები და მშობელთა საბჭოსთან შეთანხმებული პრივატულობა.",
        "en": "Mapped campus geofences, resolution audit trails, and parent-approved privacy rules."
      },
      "guard": {
        "ge": "კონცეფცია — არანაირი სახის ამოცნობა ან ბიომეტრიული ID; ყველა ინციდენტს ამოწმებს ადამიანი.",
        "en": "Concept stage; strictly zero facial ID or biometric profiling—alerts require supervisor verification."
      },
      "extra": {
        "ge": "<b>7 ძირითადი მოდული:</b> 1. უსაფრთხო ზონების კონტროლი · 2. ხანგრძლივი იზოლაციის ინდიკატორები · 3. კონფლიქტების და აგრესიის დეტექცია · 4. ჭკვიანი გეოფენსინგი · 5. პერსონალის შეტყობინებები · 6. ანონიმური ანალიტიკა · 7. Zero-Cloud Edge AI.",
        "en": "<b>7 Core Modules:</b> 1. Child Safety Monitoring · 2. Non-Diagnostic Isolation Indicators · 3. Altercation Detection · 4. Smart Geofencing · 5. Staff Dispatch · 6. Utilization Analytics · 7. Privacy-First Edge AI."
      }
    },
    "demoLive": true
  },
  {
    "id": "59",
    "cat": "vision",
    "s": "rnd",
    "flagship": false,
    "n": {
      "ge": "სპორტული ბიომექანიკა — Pro vs Athlete 3D ანალიზი",
      "en": "Elite Sports Biomechanics — Pro-Overlay Motion Lab"
    },
    "statusLabel": {
      "ge": "R&D მიმართულება",
      "en": "R&D Direction"
    },
    "tagline": {
      "ge": "ევროპული კლუბები $100k-იან მოკაპ-ოთახებს ყიდულობენ — ერთი კამერით ნებისმიერ მოედანზე დადე პროფესიონალური შედარება.",
      "en": "Top European academies spend $100k on mocap rooms—deliver frame-by-frame pro skeleton comparisons on any pitch."
    },
    "highlights": {
      "ge": [
        "აკადემიები / კლუბები",
        "$490–$1.8k/თვე + $29 Pass",
        "მოთამაშის სეზონური პროფილი"
      ],
      "en": [
        "Sports Academies / Clubs",
        "$490–$1.8k/mo + $29 Pass",
        "Multi-Season Athlete Vault"
      ]
    },
    "d": {
      "ge": "რეალურ დროში აკონტროლებს მოთამაშის ტექნიკას, პოულობს არასწორ მოძრაობას და ადარებს პროფესიონალურ მოდელს.",
      "en": "Real-time pose kinematics comparing athlete mechanics against elite pro reference models across football, tennis, and MMA."
    },
    "t": [
      "Pose Estimation",
      "Sports",
      "Pro Overlay",
      "Technique Analysis",
      "Coaching"
    ],
    "demo": "Demo/Computer-Vision/59-intelligent-sports-motion-analysis.html",
    "dossier": {
      "buyer": {
        "ge": "აკადემიები / კლუბები",
        "en": "Sports Academies / Clubs"
      },
      "ticket": {
        "ge": "$490–$1.8k/თვე + $29 Pass",
        "en": "$490–$1.8k/mo + $29 Pass"
      },
      "moat": {
        "ge": "მოთამაშის სეზონური პროფილი",
        "en": "Multi-Season Athlete Vault"
      },
      "hook": {
        "ge": "გვერდიგვერდ ჩონჩხების შედარება: ნახე აკადემიის მოთამაშის დარტყმის კუთხე ჩემპიონთა ლიგის ეტალონთან.",
        "en": "Side-by-side skeleton overlay comparing an academy player’s strike angle against a Champions League curve."
      },
      "psych": {
        "ge": "ტალანტის შური & ამბიცია — აკადემიები და მშობლები სიამოვნებით იხდიან გაზომვად პროგრესში.",
        "en": "Pro Envy & Talent Obsession—academies and parents gladly invest in objective biomechanical proof."
      },
      "luxury": {
        "ge": "პორტატული პროფესიონალური სპორტული ბიომექანიკის სტუდია.",
        "en": "Portable Pro-Club Biomechanics Studio for elite youth and pro development."
      },
      "mech": {
        "ge": "სახსრების კუთხეების ექსტრაქცია, ტრაექტორიის დადება და მწვრთნელის დროითი რჩევები.",
        "en": "Pose keypoint extraction, pro-model curve overlay, and actionable coaching telemetry."
      },
      "edge": {
        "ge": "მოთამაშის წლების განმავლობაში დაგროვილი ტექნიკური ზრდის არქივი კლუბის ბაზაში.",
        "en": "Multi-year athlete biomechanical growth histories locked inside the club vault."
      },
      "guard": {
        "ge": "R&D მიმართულება — თავსებადია ფეხბურთში, კალათბურთში, ჩოგბურთსა და საბრძოლო სპორტში.",
        "en": "R&D direction tuned for football, basketball, tennis, and combat-sports mechanics."
      }
    },
    "demoLive": true
  },
  {
    "id": "60",
    "cat": "vision",
    "s": "concept",
    "flagship": false,
    "n": {
      "ge": "ტრავმების პრევენციის რადარი — ACL & გადაღლის დეტექტორი",
      "en": "Real-Time Sports Injury Shield — Fatigue & ACL Radar"
    },
    "statusLabel": {
      "ge": "კონცეფცია",
      "en": "Concept"
    },
    "tagline": {
      "ge": "ვარსკვლავი ფორვარდის ერთი ჯვარედინი მყესის გაწყვეტა კლუბს $2M უჯდება — AI 68-ე წუთზე აფიქსირებს ასიმეტრიას.",
      "en": "One star ACL tear costs clubs millions—vision tracking catches dangerous 14% landing asymmetry in minute 68 first."
    },
    "highlights": {
      "ge": [
        "Pro კლუბები / დაზღვევა",
        "$1.5k–$4.5k/თვე გუნდზე",
        "ათლეტის დატვირთვის ზღვარი"
      ],
      "en": [
        "Pro Teams / Insurers",
        "$1.5k–$4.5k/mo Team",
        "Individual Fatigue Curves"
      ]
    },
    "d": {
      "ge": "კამერები და პოზის შეფასება აღმოაჩენს გადაღლილობას, არასიმეტრიასა და საშიშ მოძრაობას ტრავმამდე.",
      "en": "Cameras plus pose analytics detecting muscle fatigue, landing asymmetry, and dangerous kinetic compensations before injury occurs."
    },
    "t": [
      "Injury Prevention",
      "Fatigue Detection",
      "Asymmetry",
      "Sports Science",
      "Real-Time"
    ],
    "demo": "Demo/Computer-Vision/60-real-time-sports-injury-prevention.html",
    "dossier": {
      "buyer": {
        "ge": "Pro კლუბები / დაზღვევა",
        "en": "Pro Teams / Insurers"
      },
      "ticket": {
        "ge": "$1.5k–$4.5k/თვე გუნდზე",
        "en": "$1.5k–$4.5k/mo Team"
      },
      "moat": {
        "ge": "ათლეტის დატვირთვის ზღვარი",
        "en": "Individual Fatigue Curves"
      },
      "hook": {
        "ge": "ვარჯიშის 68-ე წუთი: AI აფიქსირებს მუხლის 14%-იან ასიმეტრიას დღეებით ადრე, სანამ მყესი გაწყდება.",
        "en": "Minute 68 of training: AI flags a 14% left-knee landing asymmetry days before structural ligament snap."
      },
      "psych": {
        "ge": "აქტივის დაზღვევა — ერთი გადარჩენილი სეზონი და ტრანსფერის ღირებულება 100x ამართლებს სისტემას.",
        "en": "Asset Protection—preventing a single season-ending injury pays back the system 100x."
      },
      "luxury": {
        "ge": "პროფესიული სპორტული მედიცინის ადრეული გაფრთხილების რადარი.",
        "en": "Elite Sports-Medicine Early Warning System protecting club transfer value."
      },
      "mech": {
        "ge": "დახტომისა და სირბილის ასიმეტრიის სკორინგი რეალურ დროში.",
        "en": "Real-time landing asymmetry scoring and fatigue drift detection."
      },
      "edge": {
        "ge": "თითოეული მოთამაშის დაღლის საბაზისო მრუდები და დატვირთვის ზღვრები.",
        "en": "Athlete-specific fatigue baselines and medical load-ceiling telemetry."
      },
      "guard": {
        "ge": "კონცეფცია — საპილოტე პარტნიორობა გუნდის სპორტულ მედიკოსებთან ერთად.",
        "en": "Concept stage; complements club sports physicians with objective optical load warnings."
      }
    },
    "demoLive": true
  },
  {
    "id": "61",
    "cat": "vision",
    "s": "concept",
    "flagship": false,
    "n": {
      "ge": "პირადი AI რეაბილიტაციისა და ფორმის სარკე",
      "en": "Private AI Fitness & Post-Op Rehab Mirror"
    },
    "statusLabel": {
      "ge": "კონცეფცია",
      "en": "Concept"
    },
    "tagline": {
      "ge": "დაკავებულ ლიდერებსა და პაციენტებს არ სურთ ხალხმრავალი დარბაზი — კამერა სასტუმრო ოთახში ბიომექანიკოსად იქცევა.",
      "en": "Busy execs and post-op patients skip crowded gyms—turn any living-room camera into a 24/7 clinical biomechanics mirror."
    },
    "highlights": {
      "ge": [
        "ფიზიო-კლინიკები / B2C",
        "$399/თვე კლინიკა / $39",
        "აღდგენის ROM მრუდები"
      ],
      "en": [
        "PT Clinics / Consumers",
        "$399/mo Clinic / $39 B2C",
        "Post-Op ROM Curves"
      ]
    },
    "d": {
      "ge": "სახლში ან დარბაზში კამერა ამოწმებს ფორმას, ითვლის გამეორებებს და იძლევა რეალურ დროში ხმოვან უკუკავშირს.",
      "en": "Wearable-free camera coaching verifying exercise form, counting reps, and delivering instant voice corrections at home."
    },
    "t": [
      "Form Check",
      "Rep Counting",
      "Rehab",
      "Fitness",
      "Real-Time Feedback"
    ],
    "demo": "Demo/Computer-Vision/61-personal-fitness-rehab-form.html",
    "dossier": {
      "buyer": {
        "ge": "ფიზიო-კლინიკები / B2C",
        "en": "PT Clinics / Consumers"
      },
      "ticket": {
        "ge": "$399/თვე კლინიკა / $39",
        "en": "$399/mo Clinic / $39 B2C"
      },
      "moat": {
        "ge": "აღდგენის ROM მრუდები",
        "en": "Post-Op ROM Curves"
      },
      "hook": {
        "ge": "ჩართე კამერა საათისა და სენსორის გარეშე — მოისმინე მყისიერი ხმოვანი კორექცია ხერხემლის კუთხეზე.",
        "en": "Zero wearables—point your camera and hear real-time voice corrections on squat depth and posture."
      },
      "psych": {
        "ge": "პრივატული კომფორტი — პოსტ-ოპ პაციენტი სახლში უსაფრთხოდ ვარჯიშობს განმეორებითი ტრავმის შიშის გარეშე.",
        "en": "Shame-Free Private Luxury—eliminates re-injury fear during unsupervised home physiotherapy."
      },
      "luxury": {
        "ge": "პერსონალური კლინიკური ტელე-რეაბილიტაციის სარკე.",
        "en": "Concierge Clinical Tele-Rehab Mirror integrated with personal AI coaching."
      },
      "mech": {
        "ge": "სახსრების კუთხის კონტროლი, გამეორებების თვლა და AI აგენტთან ინტეგრაცია.",
        "en": "Real-time joint range-of-motion tracking, rep counting, and conversational AI coaching."
      },
      "edge": {
        "ge": "პაციენტის აღდგენის დღიური დინამიკა და ექიმის დანიშნული პროტოკოლი.",
        "en": "Daily recovery streaks, joint ROM histories, and clinician exercise prescriptions."
      },
      "guard": {
        "ge": "კონცეფცია — ითვალისწინებს ფიზიოთერაპევტის მიერ დაშვებულ უსაფრთხო ამპლიტუდას.",
        "en": "Concept stage; operates within physiotherapist-approved range-of-motion guardrails."
      }
    },
    "demoLive": true
  },
  {
    "id": "62",
    "cat": "vision",
    "s": "concept",
    "flagship": false,
    "n": {
      "ge": "სტადიონის ბრბოს უსაფრთხოება & პანიკის პრევენცია",
      "en": "Stadium Crowd Dynamics & Crush Prevention AI"
    },
    "statusLabel": {
      "ge": "კონცეფცია",
      "en": "Concept"
    },
    "tagline": {
      "ge": "ტრიბუნაზე ერთი ჭყლეტა ან პანიკა სიცოცხლეს და ლიცენზიას სპობს — AI 90 წამით ადრე ხედავს კრიტიკულ სიმჭიდროვეს.",
      "en": "One stadium crush wave destroys lives and licenses—crowd fluid-dynamics vision spots panic density 90s before security."
    },
    "highlights": {
      "ge": [
        "არენები / ფესტივალები",
        "$3k–$12k ივენთზე",
        "გასასვლელების ფიზიკა"
      ],
      "en": [
        "Arenas / Festivals",
        "$3k–$12k Event / $4.5k/mo",
        "Gate Capacity Physics"
      ]
    },
    "d": {
      "ge": "სტადიონსა და დარბაზში აანალიზებს ბრბოს სიმკვრივეს, ნაკადს და პანიკის/აგრესიის ნიშნებს ნაკადების ოპტიმიზაციისთვის.",
      "en": "Large-venue vision estimating crowd density, detecting counter-flow panic or aggression waves, and optimizing exits."
    },
    "t": [
      "Crowd Analytics",
      "Density",
      "Safety",
      "Stadium",
      "Anomaly Detection"
    ],
    "demo": "Demo/Computer-Vision/62-sports-crowd-analytics-safety.html",
    "dossier": {
      "buyer": {
        "ge": "არენები / ფესტივალები",
        "en": "Arenas / Festivals"
      },
      "ticket": {
        "ge": "$3k–$12k ივენთზე",
        "en": "$3k–$12k Event / $4.5k/mo"
      },
      "moat": {
        "ge": "გასასვლელების ფიზიკა",
        "en": "Gate Capacity Physics"
      },
      "hook": {
        "ge": "40 სტადიონის კამერა იქცევა ერთ ჰიდროდინამიკურ რუკად — წამებში აჩვენებს ჭყლეტის წნევას.",
        "en": "Turning 40 arena cameras into a live fluid-dynamics map that predicts crush pressure before panic spreads."
      },
      "psych": {
        "ge": "კატასტროფის აცილება — უსაფრთხოების დირექტორები არ ვაჭრობენ ფასზე, როცა საქმე 50,000 ადამიანს ეხება.",
        "en": "Catastrophe Aversion—safety chiefs never haggle when 50,000 lives and operating licenses hang on the line."
      },
      "luxury": {
        "ge": "მეგა-ღონისძიებების ავტონომიური ბრბოს უსაფრთხოების ფარი.",
        "en": "Mega-Venue Crowd Safety Shield engineered for stadiums and national festivals."
      },
      "mech": {
        "ge": "სიმჭიდროვის სითბური რუკები, ანომალიური აჩქარების დეტექცია და გასასვლელების ბალანსირება.",
        "en": "Crowd pressure heatmaps, sudden dispersion velocity flags, and turnstile load balancing."
      },
      "edge": {
        "ge": "არენის გასასვლელების ფიზიკური გამტარობის მოდელი და საგანგებო სცენარები.",
        "en": "Calibrated venue gate-capacity physics and emergency dispatch escalation links."
      },
      "guard": {
        "ge": "კონცეფცია — ითვლის ანონიმურ ნაკადებს პიროვნების იდენტიფიკაციის გარეშე.",
        "en": "Concept stage; tracks anonymous crowd flow density without facial surveillance."
      }
    },
    "demoLive": true
  },
  {
    "id": "39",
    "cat": "agtech",
    "s": "rnd",
    "flagship": false,
    "n": {
      "ge": "FIELDSTEER RTK — ტრაქტორის ავტო-სტირინგის რეტროფიტი",
      "en": "FIELDSTEER RTK — Sovereign Auto-Steer Retrofit"
    },
    "statusLabel": {
      "ge": "R&D / მექატრონიკის მიმართულება",
      "en": "R&D / Mechatronics Track"
    },
    "tagline": {
      "ge": "არსებულ ტრაქტორს დაამატე სანტიმეტრული პოზიციონირება და კონტროლირებადი რიგების მიყოლა — ძვირადღირებული სრული პლატფორმის ჩანაცვლების გარეშე.",
      "en": "Add centimeter-class positioning and controlled row guidance to an existing tractor—without replacing the entire machine."
    },
    "highlights": {
      "ge": [
        "ფერმები / ტრაქტორის დილერები",
        "რეტროფიტის პილოტი: კონფიგურაციით",
        "RTK + Steering Control"
      ],
      "en": [
        "Farms / Tractor Dealers",
        "Retrofit pilot: scope-based",
        "RTK + Steering Control"
      ]
    },
    "d": {
      "ge": "რეტროფიტის არქიტექტურა, რომელიც აერთიანებს RTK GNSS-ს, IMU-ს, საჭის კუთხის უკუკავშირს, ბორბლის ენკოდერსა და ვიზუალურ რიგების მიყოლას. კონტროლის ბირთვი იყენებს PID-სა და ROS2 ინტეგრაციის ფენას, ხოლო ოპერატორს ყოველთვის რჩება მექანიკური კონტროლი და ავარიული გამორთვა.",
      "en": "A retrofit architecture combining RTK GNSS, IMU, steering-angle feedback, wheel encoders, and visual row following. The control core uses PID with a ROS2 integration layer while preserving operator control and a physical emergency stop."
    },
    "t": [
      "RTK GNSS",
      "IMU / Wheel Encoder",
      "Steering Angle Sensor",
      "PID Control",
      "ROS2",
      "CAN / Actuator Interface",
      "Visual Row Following",
      "Physical E-Stop"
    ],
    "demo": "Demo/AgTech/39-autonomous-farming-auto-steering.html",
    "dossier": {
      "buyer": {
        "ge": "საშუალო ზომის ფერმები, ტექნიკის დილერები და აგრომომსახურების კომპანიები",
        "en": "Mid-sized farms, machinery dealers, and agricultural service providers"
      },
      "ticket": {
        "ge": "ინჟინერიული პილოტი: ტრაქტორის მოდელისა და აქტუატორის მიხედვით",
        "en": "Engineering pilot: priced by tractor model and actuator scope"
      },
      "moat": {
        "ge": "ტრაქტორის მოდელზე მორგებული კალიბრაცია, უსაფრთხოების პროფილები და სამუშაო ტრაექტორიების ისტორია",
        "en": "Tractor-specific calibration, safety profiles, and work-path history"
      },
      "hook": {
        "ge": "ერთი სატესტო ზოლი აჩვენებს რეალურ გადახრას, კორექციას და ოპერატორის მიერ დადასტურებულ გავლას.",
        "en": "One test row demonstrates measured deviation, steering correction, and operator-verified pass quality."
      },
      "psych": {
        "ge": "მომხმარებელი ინარჩუნებს უკვე შეძენილ ტექნიკას და ეტაპობრივად ამატებს ზუსტ მართვას.",
        "en": "The operator keeps existing machinery and upgrades precision in controlled stages."
      },
      "luxury": {
        "ge": "ღია, სერვისირებადი ზუსტი მართვის რეტროფიტი გამჭვირვალე დიაგნოსტიკით.",
        "en": "Open, serviceable precision-guidance retrofit with transparent diagnostics."
      },
      "mech": {
        "ge": "RTK ბაზა/როვერი, IMU, ბორბლის ენკოდერი, საჭის აქტუატორი, საჭის კუთხის უკუკავშირი, PID კონტროლერი, CAN ინტერფეისი და fail-safe state machine.",
        "en": "RTK base/rover, IMU, wheel encoder, steering actuator, steering-angle feedback, PID controller, CAN interface, and fail-safe state machine."
      },
      "edge": {
        "ge": "მოდულური აქტუატორის ადაპტერი და ტრაქტორის პროფილები ამცირებს კონკრეტულ მწარმოებელზე დამოკიდებულებას.",
        "en": "A modular actuator adapter and tractor profiles reduce dependence on a single machinery vendor."
      },
      "guard": {
        "ge": "საველე ავტონომია დაინერგება მხოლოდ დახურულ სატესტო ზონაში; ოპერატორის კონტროლი, სიჩქარის ზღვარი და დამოუკიდებელი E-stop სავალდებულოა.",
        "en": "Autonomy is introduced only in a controlled test area; operator control, speed limits, and an independent E-stop are mandatory."
      },
      "extra": {
        "ge": "საწყისი ეტაპი: დამხმარე საჭის მართვა → სწორი ხაზის მიყოლა → ზედამხედველობით რიგის მიყოლა → დადასტურებული საველე ოპერაცია. საზოგადოებრივ გზაზე ავტონომია პროექტის ფარგლებს გარეთაა.",
        "en": "Roadmap: assisted steering → guided straight lines → supervised row following → validated field operation. Public-road autonomy is out of scope."
      }
    },
    "demoLive": true
  },
  {
    "id": "41",
    "cat": "agtech",
    "s": "rnd",
    "flagship": false,
    "n": {
      "ge": "STRAWBERRY LIVING LAB — ოთხი მეთოდის ცოცხალი შედარება",
      "en": "STRAWBERRY LIVING LAB — Four-Method Crop Benchmark"
    },
    "statusLabel": {
      "ge": "სამეცნიერო R&D / საცდელი პლატფორმა",
      "en": "Scientific R&D / Experimental Platform"
    },
    "tagline": {
      "ge": "ნიადაგი, ჰიდროპონიკა, აეროპონიკა და აკვაპონიკა ერთ კლიმატში — თითოეული მცენარის მონაცემები ერთ შედარებად ექსპერიმენტად.",
      "en": "Soil, hydroponics, aeroponics, and aquaponics under one climate—plant-level data turned into a comparable experiment."
    },
    "highlights": {
      "ge": [
        "აგრო-R&D / უნივერსიტეტები",
        "კვლევითი პილოტი / გრანტი",
        "Plant Passport Dataset"
      ],
      "en": [
        "Agri R&D / Universities",
        "Research pilot / grant",
        "Plant Passport Dataset"
      ]
    },
    "d": {
      "ge": "ოთხი კულტივაციის მეთოდის კონტროლირებადი საცდელი სტენდი. მცენარის ციფრული ID აკავშირებს ზრდის სურათებს, ფესვთა ზონის ჟანგბადს, EC/pH-ს, წყლისა და ენერგიის მოხმარებას, მოსავლიანობასა და რეფრაქტომეტრით გაზომილ Brix-ს.",
      "en": "A controlled bench for comparing four cultivation methods. Each plant ID links growth imagery, root-zone oxygen, EC/pH, water and energy consumption, yield, and refractometer-measured Brix."
    },
    "t": [
      "Soil / Hydro / Aero / Aqua",
      "ESP32 / LoRa",
      "Root-Zone O₂",
      "pH / EC",
      "Water & Energy Metering",
      "Plant ID",
      "Brix Refractometer",
      "Experimental Design"
    ],
    "demo": "Demo/AgTech/41-strawberry-multi-method-living-lab.html",
    "dossier": {
      "buyer": {
        "ge": "უნივერსიტეტები, აგროტექნოლოგიური კომპანიები და კვლევითი გრანტები",
        "en": "Universities, agritech companies, and research grant programs"
      },
      "ticket": {
        "ge": "კვლევითი პილოტი: $15k–$60k კონფიგურაციისა და ხანგრძლივობის მიხედვით",
        "en": "Research pilot: $15k–$60k depending on configuration and trial duration"
      },
      "moat": {
        "ge": "სხვადასხვა მეთოდის ერთ გარემოში შეგროვებული, სტანდარტიზებული მცენარის დონის მონაცემები",
        "en": "Standardized plant-level data collected across methods in a shared environment"
      },
      "hook": {
        "ge": "ერთ ეკრანზე შეადარე არა მოსაზრებები, არამედ წყლის, ენერგიის, ზრდისა და ხარისხის რეალური მრუდები.",
        "en": "Compare real curves for water, energy, growth, and quality—not opinions—on one experimental dashboard."
      },
      "psych": {
        "ge": "კვლევითი უპირატესობა მოდის განმეორებად ექსპერიმენტსა და მონაცემთა გამჭვირვალობაზე.",
        "en": "Research credibility comes from repeatable trials and transparent measurement."
      },
      "luxury": {
        "ge": "კულტურის მეცნიერებისა და ახალი თაობის წარმოების სისტემებისთვის benchmark-კლასის ცოცხალი ლაბორატორია.",
        "en": "Benchmark-grade living laboratory for crop science and next-generation growing systems."
      },
      "mech": {
        "ge": "დაყოფილი საცდელი ზონები, გარემოს ერთიანი კონტროლი, ცალკე წყლის წრეები, ფესვთა სენსორები, კამერები და პარტიის აღრიცხვა.",
        "en": "Replicated trial zones, shared environmental control, isolated water loops, root sensors, cameras, and batch tracking."
      },
      "edge": {
        "ge": "იდენტური გენეტიკური მასალა, წინასწარ განსაზღვრული პროტოკოლი და ნედლი მონაცემების შენახვა ზრდის კვლევის განმეორებადობას.",
        "en": "Matched plant material, pre-registered protocols, and raw-data retention improve reproducibility."
      },
      "guard": {
        "ge": "მეთოდების შედარება მოითხოვს განმეორებებს, კონტროლირებულ ცვლადებსა და სტატისტიკურ ანალიზს; ერთ მოსავალზე უნივერსალური დასკვნა არ კეთდება.",
        "en": "Method comparisons require replicates, controlled variables, and statistical analysis; one harvest cannot support universal claims."
      },
      "extra": {
        "ge": "პირველი ექსპერიმენტული პროტოკოლი წინასწარ განსაზღვრავს ჯიშს, ნერგის ასაკს, სინათლეს, კვების რეჟიმს, ნიმუშის ზომას და მოსავლის ხარისხის საზომებს.",
        "en": "The first experimental protocol predefines cultivar, plant age, light, nutrient regime, sample size, and harvest-quality metrics."
      }
    },
    "demoLive": true
  },
  {
    "id": "42",
    "cat": "agtech",
    "s": "prototype",
    "flagship": false,
    "n": {
      "ge": "RIPENESS IQ — ნაყოფის სპექტრული ხარისხი & სელექტიური აღება",
      "en": "RIPENESS IQ — Spectral Quality & Selective Harvest"
    },
    "statusLabel": {
      "ge": "პროტოტიპი / Computer Vision",
      "en": "Prototype / Computer Vision"
    },
    "tagline": {
      "ge": "ყუთში მხოლოდ ფერი არ ხვდება — სისტემა აფასებს სიმწიფის კლასს, ხილულ დეფექტებსა და პარტიის ერთგვაროვნებას.",
      "en": "Do not sort by color alone—classify ripeness, visible defects, and batch uniformity before fruit enters the premium pack."
    },
    "highlights": {
      "ge": [
        "მოცვი / მარწყვი / ექსპორტი",
        "საპილოტე ხაზი: კამერების მიხედვით",
        "Vision + Spectral QA"
      ],
      "en": [
        "Blueberry / Strawberry / Export",
        "Pilot line: camera-dependent",
        "Vision + Spectral QA"
      ]
    },
    "d": {
      "ge": "RGB, multispectral ან NIR ხედვისა და Edge AI-ის სისტემა ნაყოფს ანიჭებს სიმწიფის/ხარისხის კლასს, ამოიცნობს ხილულ დაზიანებებს და ქმნის პარტიის ერთგვაროვნების ანგარიშს. Brix-ის შეფასება გამოიყენება მხოლოდ რეფრაქტომეტრთან დაკალიბრებული პროქსის სახით.",
      "en": "An RGB, multispectral, or NIR vision system with Edge AI assigns ripeness and quality classes, detects visible defects, and reports batch uniformity. Any Brix estimate is treated only as a proxy calibrated against refractometer samples."
    },
    "t": [
      "RGB / Multispectral / NIR",
      "Edge AI",
      "YOLO / Segmentation",
      "Ripeness Classification",
      "Defect Detection",
      "Refractometer Calibration",
      "Conveyor / PLC",
      "Selective Harvest Interface"
    ],
    "demo": "Demo/AgTech/42-spectral-ripeness-selective-harvest.html",
    "dossier": {
      "buyer": {
        "ge": "მოცვისა და მარწყვის ექსპორტიორები, შემფუთავი ხაზები და სათბურები",
        "en": "Berry exporters, packing lines, and greenhouse operators"
      },
      "ticket": {
        "ge": "საპილოტე მოდული: $8k–$25k; ოპტიკა და ხაზის წარმადობა განსაზღვრავს ფასს",
        "en": "Pilot module: $8k–$25k; optics and line throughput determine final pricing"
      },
      "moat": {
        "ge": "კულტურისა და ჯიშის მიხედვით შეგროვებული ეტიკეტირებული გამოსახულებები და ლაბორატორიულად დაკალიბრებული ხარისხის მოდელები",
        "en": "Crop- and cultivar-specific labeled imagery with lab-calibrated quality models"
      },
      "hook": {
        "ge": "ერთი კამერის ნაკადი გარდაიქმნება გასაგებ კლასებად: გასაყიდი, გადასამოწმებელი, გადარჩევადი.",
        "en": "One camera stream becomes actionable grades: premium, review, and reject/rework."
      },
      "psych": {
        "ge": "პრემიუმ ხარისხის ფასი გამართლებულია გამჭვირვალე ხარისხის სტანდარტით და პარტიის თანმიმდევრულობით.",
        "en": "Premium positioning is supported by transparent grading and consistent batches."
      },
      "luxury": {
        "ge": "პრემიუმ ახალი პროდუქტის მიწოდების ჯაჭვისთვის ჩაშენებული ხარისხის ინტელექტი.",
        "en": "Inline quality intelligence for premium fresh-produce supply chains."
      },
      "mech": {
        "ge": "კამერა/განათება, კონვეიერის ტრიგერი, ობიექტის სეგმენტაცია, პარტიის ID, კლასიფიკატორი და PLC-სთან ინტეგრაცია.",
        "en": "Camera and controlled lighting, conveyor trigger, object segmentation, lot ID, classifier, and PLC integration."
      },
      "edge": {
        "ge": "ლოკალური კულტურის მონაცემები, განათების სტანდარტიზაცია და რეფრაქტომეტრით შემოწმებული ეტიკეტები ქმნის კონკურენტულ მონაცემთა ფენას.",
        "en": "Local crop data, standardized lighting, and refractometer-checked labels create a defensible dataset."
      },
      "guard": {
        "ge": "კამერა ვერ ადგენს საკვებ უსაფრთხოებას ან აფლატოქსინს; ასეთი შემოწმებები საჭიროებს შესაბამის ლაბორატორიულ ტესტებს.",
        "en": "Vision does not establish food safety or detect aflatoxin reliably; those checks require appropriate laboratory testing."
      },
      "extra": {
        "ge": "პირველი MVP უნდა იყოს დახარისხების მაგიდაზე: ფიქსირებული განათება, ერთი კულტურა, 3–5 კლასი და ოპერატორის მიერ მონიშნული ground-truth ნიმუშები.",
        "en": "The first MVP belongs on a grading bench: fixed lighting, one crop, 3–5 classes, and operator-labeled ground-truth samples."
      }
    },
    "demoLive": true
  },
  {
    "id": "43",
    "cat": "agtech",
    "s": "rnd",
    "flagship": false,
    "n": {
      "ge": "PHYTO RADAR — მცენარის დონის დაავადების ადრეული რისკი",
      "en": "PHYTO RADAR — Plant-Level Disease Risk Intelligence"
    },
    "statusLabel": {
      "ge": "R&D / პროგნოზული მოდელი",
      "en": "R&D / Predictive Model"
    },
    "tagline": {
      "ge": "სიმპტომის ფოტოზე ადრე შეაფასე გარემო, ფოთლის სისველე და მცენარის სტრესი — ახსნადი რისკით და არა ყალბი დიაგნოზით.",
      "en": "Assess weather, leaf wetness, and plant stress before symptoms are obvious—with explainable risk, not a fake diagnosis."
    },
    "highlights": {
      "ge": [
        "ვენახები / კენკრა / სათბურები",
        "მოდელის პილოტი + მონიტორინგი",
        "Explainable Disease Risk"
      ],
      "en": [
        "Vineyards / Berries / Greenhouses",
        "Model pilot + monitoring",
        "Explainable Disease Risk"
      ]
    },
    "d": {
      "ge": "სენსორული ტელემეტრიის, ფოთლის სისველის, ტემპერატურის, RH-ის, ნალექისა და ვიზუალური დაკვირვებების გაერთიანება. მოდელი აფასებს ჭრაქის, ნაცრისა და Botrytis-ის რისკს ზონებისა და დროითი ჰორიზონტების მიხედვით და აჩვენებს შეფასების განმაპირობებელ ფაქტორებს.",
      "en": "A disease-risk engine fusing leaf wetness, temperature, RH, rainfall, sensor telemetry, and visual scouting. It estimates downy mildew, powdery mildew, and Botrytis risk by zone and forecast horizon while exposing the drivers behind each score."
    },
    "t": [
      "Leaf Wetness",
      "Microclimate Telemetry",
      "Weather Forecast",
      "Computer Vision",
      "Bayesian Risk",
      "Explainable ML",
      "Mildew / Botrytis",
      "Field Validation"
    ],
    "demo": "Demo/AgTech/43-plant-level-physiology-early-disease.html",
    "dossier": {
      "buyer": {
        "ge": "ვენახები, კენკრის მწარმოებლები, აგრონომები და სადაზღვევო პარტნიორები",
        "en": "Vineyards, berry growers, agronomists, and insurance partners"
      },
      "ticket": {
        "ge": "საპილოტე მოდელი: $2.5k–$8k ინტეგრაცია; კალიბრაციის ფასი ცალკეა",
        "en": "Pilot model: $2.5k–$8k integration; calibration scope priced separately"
      },
      "moat": {
        "ge": "მრავალსეზონური ადგილობრივი მონაცემები, საველე დადასტურებული ლეიბლები და კულტურის სპეციფიკური რისკის მრუდები",
        "en": "Multi-season local data, field-confirmed labels, and crop-specific risk curves"
      },
      "hook": {
        "ge": "სისტემა აჩვენებს არა მხოლოდ რისკის ფერს, არამედ მის მიზეზებს — ტენიანობას, ფოთლის სისველეს, ტემპერატურასა და პროგნოზს.",
        "en": "The system shows not just a risk color, but its drivers—humidity, leaf wetness, temperature, and forecast conditions."
      },
      "psych": {
        "ge": "აგრონომს ეძლევა პრიორიტეტული შემოწმების სია და არა გაუმჭვირვალე AI ბრძანება.",
        "en": "Agronomists receive prioritized scouting tasks, not opaque AI commands."
      },
      "luxury": {
        "ge": "პრემიუმ მწარმოებლებისა და მონაცემებზე დაფუძნებული აგრონომიის გუნდებისთვის ახსნადი მცენარეთა ჯანმრთელობის ინტელექტი.",
        "en": "Explainable plant-health intelligence for premium growers and data-driven agronomy teams."
      },
      "mech": {
        "ge": "დროითი სენსორული მონაცემები, მეტეოპროგნოზი, რისკის მოდელი, ზონალური სითბური რუკა, შეტყობინება და საველე დაკვირვების უკუკავშირი.",
        "en": "Time-series telemetry, weather forecasts, risk model, zonal heatmap, alerts, and field-scouting feedback."
      },
      "edge": {
        "ge": "ლოკალური კალიბრაცია და ცრუ განგაშების კონტროლი ქმნის უპირატესობას ზოგად ამინდის აპებთან შედარებით.",
        "en": "Local calibration and false-alert control differentiate it from generic weather applications."
      },
      "guard": {
        "ge": "72-საათიანი ან სხვა პროგნოზული ჰორიზონტი მიზნობრივი ჰიპოთეზაა და არა გარანტია; მოდელი ფასდება sensitivity-ით, precision-ით, ცრუ განგაშებითა და საველე დადასტურებით.",
        "en": "A 72-hour or other forecast horizon is a target hypothesis, not a guarantee; evaluate sensitivity, precision, false alerts, and field confirmation."
      },
      "extra": {
        "ge": "რეკომენდებული შეფასება: დროითი train/test გაყოფა, სეზონის მიხედვით backtest, calibration curve, Brier score და დამოუკიდებელი აგრონომის scouting log.",
        "en": "Recommended evaluation: temporal train/test splits, season-based backtesting, calibration curves, Brier score, and independent agronomist scouting logs."
      }
    },
    "demoLive": true
  },
  {
    "id": "44",
    "cat": "agtech",
    "s": "concept",
    "flagship": false,
    "n": {
      "ge": "ROW SCOUT — ავტონომიური მიკროროვერი სათბურისთვის",
      "en": "ROW SCOUT — Autonomous Micro-Rover for Protected Crops"
    },
    "statusLabel": {
      "ge": "კონცეფცია / მექატრონიკის R&D",
      "en": "Concept / Mechatronics R&D"
    },
    "tagline": {
      "ge": "სათბურის ვიწრო რიგებში მოძრავი პატარა სკაუტი ღამით აგროვებს მაკრო-ხედვას, მიკროკლიმატსა და მცენარის ცვლილებებს.",
      "en": "A compact scout navigates narrow greenhouse aisles overnight, capturing close-up imagery, microclimate, and plant changes."
    },
    "highlights": {
      "ge": [
        "კომერციული სათბურები",
        "საპილოტე რობოტი + მომსახურება",
        "Nightly Crop Patrol"
      ],
      "en": [
        "Commercial Greenhouses",
        "Pilot robot + service",
        "Nightly Crop Patrol"
      ]
    },
    "d": {
      "ge": "დაბალი პროფილის ელექტრო როვერი, რომელიც მოძრაობს წინასწარ რუკირებულ რიგებში, იღებს ფოთლისა და ნაყოფის ახლო კადრებს და ატარებს დამატებით სენსორებს. პირველ ვერსიაში გამოიყენება დისტანციური ზედამხედველობა და შეზღუდული ავტონომია; სრული ავტონომია ეტაპობრივად მოწმდება.",
      "en": "A low-profile electric rover navigating mapped greenhouse aisles, capturing close-up leaf and fruit imagery, and carrying modular sensors. The first version uses remote supervision and constrained autonomy; broader autonomy is validated incrementally."
    },
    "t": [
      "ROS2 / Nav2",
      "2D LiDAR",
      "Depth Camera",
      "Wheel Encoders",
      "SLAM",
      "Edge Vision",
      "Modular Sensor Mast",
      "Docking / Charging"
    ],
    "demo": "Demo/AgTech/44-autonomous-micro-rover-protected-crops.html",
    "dossier": {
      "buyer": {
        "ge": "კომერციული სათბურები, სანერგეები და მაღალი ღირებულების კულტურების მწარმოებლები",
        "en": "Commercial greenhouses, nurseries, and high-value protected-crop growers"
      },
      "ticket": {
        "ge": "პილოტი: ფასდება შასის, სენსორებისა და სათბურის რუკის მიხედვით",
        "en": "Pilot: scoped by chassis, sensor payload, and greenhouse layout"
      },
      "moat": {
        "ge": "სათბურის რუკა, მცენარის დროითი სურათები და განმეორებადი ინსპექციის ტრაექტორიები",
        "en": "Greenhouse maps, longitudinal plant imagery, and repeatable inspection routes"
      },
      "hook": {
        "ge": "ყოველ დილით მიიღე გუშინდელთან შედარებული რიგების ანგარიში — რომელი მცენარე შეიცვალა და სად ღირს მისვლა.",
        "en": "Start each morning with a row-by-row comparison against yesterday—what changed and where a person should inspect."
      },
      "psych": {
        "ge": "რობოტი ადამიანს ათავისუფლებს რუტინული სკაუტინგისგან, მაგრამ გადაწყვეტილებას სპეციალისტს უტოვებს.",
        "en": "The robot reduces repetitive scouting while keeping decisions with the grower or agronomist."
      },
      "luxury": {
        "ge": "პრემიუმ დაცული კულტურების მეურნეობებისთვის შექმნილი უხმაურო, ზუსტი ინსპექციის რობოტიკა.",
        "en": "Quiet, precision inspection robotics designed for premium protected-crop operations."
      },
      "mech": {
        "ge": "დიფერენციალური ამძრავი, ენკოდერები, LiDAR/Depth კამერა, Nav2, dock/charge და შეცვლადი სენსორული ანძა.",
        "en": "Differential drive, encoders, LiDAR/depth camera, Nav2, docking/charging, and a swappable sensor mast."
      },
      "edge": {
        "ge": "მცირე შასი და მოდულური დატვირთვა ამცირებს სათბურის ინფრასტრუქტურის შეცვლის საჭიროებას.",
        "en": "A compact chassis and modular payload avoid major changes to existing greenhouse infrastructure."
      },
      "guard": {
        "ge": "მოძრაობა შეზღუდულია რუკირებულ ზონაში; გამოიყენება დაბალი სიჩქარე, bumper/obstacle stop, remote kill და ადამიანური ზედამხედველობა.",
        "en": "Operation is geofenced to mapped aisles with low speed, bumper/obstacle stop, remote kill, and human supervision."
      },
      "extra": {
        "ge": "საწყისი ფუნქცია არის მონაცემთა შეგროვება და განმეორებადი ტრაექტორია — არა შეწამვლა ან მცენარეზე ფიზიკური ჩარევა.",
        "en": "The initial mission is repeatable data collection—not spraying or physical crop intervention."
      }
    },
    "demoLive": true
  },
  {
    "id": "45",
    "cat": "agtech",
    "s": "rnd",
    "flagship": false,
    "n": {
      "ge": "CIRCULAR GROW POD — რეგენერაციული დახურული ციკლის მეურნეობა",
      "en": "CIRCULAR GROW POD — Closed-Loop Regenerative Production"
    },
    "statusLabel": {
      "ge": "Advanced R&D / სისტემური პილოტი",
      "en": "Advanced R&D / Systems Pilot"
    },
    "tagline": {
      "ge": "გაზომე თითოეული ლიტრი, გრამი და კილოვატსაათი — წყლის აღდგენა, ნუტრიენტების მართვა და მოსავლის ხარისხი ერთ ოპერაციულ ციკლში.",
      "en": "Measure every liter, gram, and kilowatt-hour—water recovery, nutrient management, and crop quality in one operating loop."
    },
    "highlights": {
      "ge": [
        "ESG / სათბურები / კურორტები",
        "საპილოტე სისტემა: BOM-ით",
        "Water & Nutrient Recovery"
      ],
      "en": [
        "ESG / Greenhouses / Resorts",
        "Pilot system: BOM-based",
        "Water & Nutrient Recovery"
      ]
    },
    "d": {
      "ge": "დახურული ან ნახევრად დახურული წარმოების მოდული, რომელიც აკონტროლებს წყლის დაბრუნებას, ფილტრაციას, საკვები ხსნარის ხელახალ გამოყენებას, ენერგიის მოხმარებასა და მოსავლის ხარისხს. გარემოსდაცვითი მაჩვენებლები ითვლება გაზომილი მონაცემებით და არა დაუდასტურებელი ნახშირბადის დაპირებებით.",
      "en": "A closed- or semi-closed production module tracking water recovery, filtration, nutrient reuse, energy consumption, and crop quality. Environmental metrics are calculated from measured data rather than unsupported carbon claims."
    },
    "t": [
      "Water Recovery",
      "Filtration",
      "EC / pH",
      "Flow Metering",
      "Energy Metering",
      "Nutrient Balance",
      "Yield / Quality",
      "LCA-Ready Data"
    ],
    "demo": "Demo/AgTech/45-closed-loop-regenerative-strawberry-system.html",
    "dossier": {
      "buyer": {
        "ge": "სათბურები, ეკო-კურორტები, სასწავლო მეურნეობები და ESG პროგრამები",
        "en": "Greenhouses, eco-resorts, teaching farms, and ESG programs"
      },
      "ticket": {
        "ge": "საპილოტე მოდული: $25k–$90k; დამოკიდებულია წყლის წრეზე და წარმადობაზე",
        "en": "Pilot module: $25k–$90k depending on water loop and throughput"
      },
      "moat": {
        "ge": "წყლისა და ნუტრიენტების მასობრივი ბალანსი, ენერგიის ისტორია და კულტურის ხარისხის მონაცემები",
        "en": "Water/nutrient mass balance, energy history, and crop-quality data"
      },
      "hook": {
        "ge": "დაფაზე ნახე რამდენი წყალი დაბრუნდა სისტემაში, რამდენი დაიხარჯა და რა ხარისხის მოსავალი მიიღო.",
        "en": "See how much water was recovered, how much was consumed, and what crop quality the system produced."
      },
      "psych": {
        "ge": "ეკოლოგიური პოზიციონირება ემყარება გაზომვად რესურსეფექტიანობას და არა მარკეტინგულ სლოგანს.",
        "en": "Environmental positioning is grounded in measured resource efficiency rather than marketing slogans."
      },
      "luxury": {
        "ge": "პრემიუმ და რესურსებზე ორიენტირებული მწარმოებლებისთვის გაზომვადი წრიული წარმოების მოდული.",
        "en": "A measurable circular-production pod for premium, resource-conscious growers."
      },
      "mech": {
        "ge": "რეზერვუარები, ნაკადის მრიცხველები, ფილტრაცია, EC/pH კონტროლი, ტუმბოები, ენერგომეტრი და წყლის/ნუტრიენტების ბალანსი.",
        "en": "Reservoirs, flow meters, filtration, EC/pH control, pumps, energy metering, and water/nutrient balance."
      },
      "edge": {
        "ge": "მონაცემთა სრული მასობრივი ბალანსი ქმნის გამჭვირვალე ანგარიშს წყლისა და ენერგიის ინტენსივობაზე.",
        "en": "A full mass balance produces transparent reporting on water and energy intensity."
      },
      "guard": {
        "ge": "წყლის რეცირკულაცია მოითხოვს მიკრობიოლოგიურ და ქიმიურ კონტროლს; ნახშირბადის ან ESG განცხადებები საჭიროებს დამოუკიდებელ მეთოდოლოგიასა და ვერიფიკაციას.",
        "en": "Water recirculation requires microbiological and chemical controls; carbon or ESG claims require independent methodology and verification."
      },
      "extra": {
        "ge": "სავალდებულო KPI: L/kg პროდუქტი, kWh/kg, წყლის დაბრუნების წილი, ნუტრიენტის დანაკარგი, მოსავლიანობა და პროდუქტის ხარისხი.",
        "en": "Core KPIs: L/kg product, kWh/kg, water-recovery ratio, nutrient loss, yield, and product quality."
      }
    },
    "demoLive": true
  },
  {
    "id": "40",
    "cat": "robotics",
    "s": "concept",
    "flagship": false,
    "n": {
      "ge": "სუვერენული ჭკვიანი სახლი — 100% ოფლაინ AI რეზიდენცია",
      "en": "Sovereign Smart Estate — Air-Gapped Local LLM Home"
    },
    "statusLabel": {
      "ge": "კონცეფცია / პროდუქტი",
      "en": "Concept / Product"
    },
    "tagline": {
      "ge": "გიგანტური კომპანიების დინამიკები გისმენენ და Wi-Fi-ს გარეშე კვდებიან — ლუქს-ვილები ითხოვენ 100% ლოკალურ AI-ს.",
      "en": "Big-Tech speakers spy on your home and brick offline—luxury estates demand 100% air-gapped on-premise LLM control."
    },
    "highlights": {
      "ge": [
        "ლუქს-ვილები / სასტუმროები",
        "$4.5k–$15k + $99/თვე",
        "კერძო LoRa & ლოკალური LLM"
      ],
      "en": [
        "Luxury Villas / Hotels",
        "$4.5k–$15k + $99/mo",
        "On-Premise Mesh & Voice"
      ]
    },
    "d": {
      "ge": "სრულად ლოკალური, პრივატული ჭკვიანი სახლის სისტემა ESP32/LoRa კვანძებით, ენერგომონიტორინგითა და ლოკალური LLM ასისტენტით.",
      "en": "Zero-cloud privacy-first home OS combining ESP32/LoRa nodes, energy telemetry, and an on-premise LLM assistant."
    },
    "t": [
      "ESP32 / LoRa",
      "Home Assistant",
      "Local LLM",
      "Energy Monitoring",
      "Privacy-First"
    ],
    "demo": "Demo/Robotics-Hardware/40-smart-home-automation.html",
    "dossier": {
      "buyer": {
        "ge": "ლუქს-ვილები / სასტუმროები",
        "en": "Luxury Villas / Hotels"
      },
      "ticket": {
        "ge": "$4.5k–$15k + $99/თვე",
        "en": "$4.5k–$15k + $99/mo"
      },
      "moat": {
        "ge": "კერძო LoRa & ლოკალური LLM",
        "en": "On-Premise Mesh & Voice"
      },
      "hook": {
        "ge": "გამორთე გარე ინტერნეტი — პენტჰაუსი მაინც ასრულებს ხმოვან ბრძანებებს და მართავს ენერგიას ლოკალურად.",
        "en": "Unplug the WAN cable completely—your estate still obeys voice commands and balances solar energy locally."
      },
      "psych": {
        "ge": "ელიტარული პრივატულობა & სუვერენიტეტი — მდიდარი მფლობელები არ ენდობიან ღრუბელს და იხდიან ავტონომიაში.",
        "en": "Ultra-HNW Privacy Sovereignty—affluent owners reject cloud snooping and pay for air-gapped control."
      },
      "luxury": {
        "ge": "კერძო Air-Gapped ციფრული ბატლერი პენტჰაუსების, ვილებისა და ბუტიკ-სასტუმროებისთვის.",
        "en": "Air-Gapped Private Estate Concierge engineered for high-privacy residences."
      },
      "mech": {
        "ge": "Home Assistant + MQTT + ESP32/LoRa რელეები და ლოკალურ სერვერზე გაშვებული LLM.",
        "en": "Local Home Assistant bus, ESP32/LoRa relays, power monitoring, and on-premise voice LLM."
      },
      "edge": {
        "ge": "კედლებში ჩამონტაჟებული ლოკალური აპარატურა და ოჯახის ჩვევებზე მორგებული მოდელი.",
        "en": "Hardwired ESP32/LoRa estate mesh paired with privately tuned local LLM automations."
      },
      "guard": {
        "ge": "კონცეფცია — ყველა ხმოვანი და სენსორული მონაცემი რჩება სახლის ლოკალურ ქსელში.",
        "en": "Concept / product architecture; zero voice or sensor telemetry ever exits the home LAN."
      }
    },
    "demoLive": true
  },
  {
    "id": "64",
    "cat": "apps",
    "s": "prototype",
    "flagship": true,
    "n": {
      "ge": "AXIOM // PQ — პოსტ-კვანტური Zero-Metadata მესენჯერი",
      "en": "AXIOM // PQ — Sovereign Post-Quantum E2EE Messenger"
    },
    "statusLabel": {
      "ge": "Open-Source პროტოტიპი",
      "en": "Open-Source Prototype"
    },
    "tagline": {
      "ge": "დღევანდელი დაშიფრული ჩატები „Harvest Now, Decrypt Later“ კვანტური ბომბია — AXIOM აერთიანებს 3 უცხო მათემატიკურ სამყაროს, 0% მეტამონაცემს და Rust RAM-ის თვითგანადგურებას.",
      "en": "Every chat sent today is hoarded for tomorrow’s quantum decryption—AXIOM braids 3 alien math worlds, 0% metadata, and self-erasing Rust silicon."
    },
    "highlights": {
      "ge": [
        "Defense / Enterprise / VIP",
        "Open Source + B2B Audit",
        "3-Layer PQC + 4KB Padding"
      ],
      "en": [
        "Defense / Enterprise / VIP",
        "Open Source + B2B Audit",
        "3-Layer PQC + 4KB Padding"
      ]
    },
    "d": {
      "ge": "ტელეფონის ნომრების გარეშე, Rust-ზე ნულიდან აგებული სუვერენული მესენჯერი: X25519 + Module-LWE მესერები (ML-KEM-1024) + HQC კოდები, SPQR Triple Ratchet, Sealed Sender, ფიზიკური შენონის OTP რეჟიმი და Duress PIN.",
      "en": "Zero-phone-number Rust E2EE messenger braiding Curve25519, Module-LWE lattices (ML-KEM-1024), and HQC error-correcting codes with SPQR Triple Ratchet, Sealed Sender, Shannon OTP mode, and Duress PIN."
    },
    "t": [
      "Rust / Zeroize",
      "ML-KEM-1024",
      "X25519 + HQC",
      "SPQR Triple Ratchet",
      "Sealed Sender",
      "ProVerif Formal Proof",
      "Shannon OTP",
      "4KB Fixed Padding"
    ],
    "demo": "Demo/Apps-Platforms/64-axiom-pq-messenger.html",
    "dossier": {
      "buyer": {
        "ge": "Defense / Enterprise / VIP",
        "en": "Defense / Enterprise / VIP"
      },
      "ticket": {
        "ge": "Open Source + B2B ($4.5k–$25k)",
        "en": "Open Source + B2B ($4.5k–$25k)"
      },
      "moat": {
        "ge": "Multi-Math PQC + ProVerif",
        "en": "Multi-Math PQC + ProVerif"
      },
      "hook": {
        "ge": "Signal-იც კი გიმაგრებს ტელეფონის ნომერს — AXIOM-ში სერვერი „ბრმა ფოსტალიონია“, ყოველი მესიჯი 4,096-ბაიტიანი იდენტური კუბია, ხოლო Duress PIN მთავარ საცავს მილიწამში აქრობს.",
        "en": "Even Signal binds your phone number—AXIOM turns the server into a blind postman, pads every message into identical 4,096-byte cubes, and vaporizes vaults in milliseconds under duress."
      },
      "psych": {
        "ge": "პარანოიდული სუვერენიტეტი & კერკჰოფსის ნდობა — დახურულ მესენჯერებში „გჯერა“; აქ ღია Rust კოდთან ერთად ProVerif მათემატიკურად ამტკიცებს, რომ ბექდორი ფიზიკურად შეუძლებელია.",
        "en": "Sovereign Immunity & Kerckhoffs Proof—legacy apps demand blind faith; AXIOM pairs reproducible open-source Rust with machine-checked ProVerif theorems proving backdoors impossible."
      },
      "luxury": {
        "ge": "Titanium Obsidian Edition კომუნიკაციის სისტემა — ინტერაქტიული 3D Module-LWE მესერით, HKDF კომბინატორის შეტევის სიმულატორითა და ბიომეტრიის გარეშე მომუშავე ელიტური მობილური UI-თ.",
        "en": "Titanium Obsidian Edition communication suite featuring an interactive 3D Module-LWE lattice core, live HKDF attack simulator, and zero-biometric sovereign mobile UX."
      },
      "mech": {
        "ge": "4-კრეიტიანი Rust Workspace (core-crypto, protocol, relay-server, cli-client); ტრანსკრიპტზე (pk, ct) მიბმული HKDF-SHA512 კომბინატორი: SS_X25519 ‖ SS_MLKEM ‖ SS_HQC ‖ CustomMathSlot; ასინქრონული PQXDH და SPQR რატჩეტი.",
        "en": "4-crate Rust workspace (core-crypto, protocol, relay-server, cli-client); transcript-bound HKDF-SHA512 combiner fusing SS_X25519 ‖ SS_MLKEM ‖ SS_HQC ‖ CustomMathSlot with async PQXDH and SPQR ratcheting."
      },
      "edge": {
        "ge": "თუ კვანტური შორი გატეხს X25519-ს ან ალგებრული შეტევა გაარღვევს მესერებს, HQC კოდები და საკუთარი მათემატიკური სლოტი 100% იცავს K_final გასაღებს — პლუს ფიზიკური NFC/QR ვერნამის OTP უსასრულო გამოთვლითი სიმძლავრის წინააღმდეგ.",
        "en": "Even if Shor shatters ECC or new math breaks lattices, HQC codes and CustomMathSlot uphold 256-bit security—augmented by offline Shannon One-Time Pad (pad.bin) offering literal unconditional secrecy."
      },
      "guard": {
        "ge": "მხოლოდ აუდიტირებული constant-time Rust კრეიტები (ml-kem, hqc-kem, ml-dsa >= 0.1.2, chacha20poly1305); მეხსიერების ZeroizeOnDrop ჰიგიენა, OsRng და ფორმალური ProVerif ვერიფიკაცია დოლევ-იაოს მოდელში.",
        "en": "Strictly audited constant-time Rust crates (ml-kem, hqc-kem, ml-dsa >= 0.1.2, chacha20poly1305); ZeroizeOnDrop RAM hygiene, OsRng entropy, and Dolev-Yao formal verification in ProVerif."
      },
      "extra": {
        "ge": "<b>AI Demo Showcase მოთხოვნები:</b> შექმენი პრემიუმ Obsidian/Platinum ლუქს-ინტერფეისი ქართულად (Dark/Light გადამრთველით): (1) 3D Three.js Module-LWE მესერის სცენა; (2) ინტერაქტიული HKDF Combiner შეტევის სიმულატორი (X25519 / ML-KEM გატეხვის ტესტი); (3) სმარტფონის მაკეტი 3 ცოცხალი ეკრანით (დაშიფრული ჩატი Ratchet #042 მთვლელით, BLAKE3 Safety Number QR, Duress PIN &amp; OTP საცავი); (4) 6-ფაზიანი ინტერაქტიული Roadmap ჩეკლისტი.",
        "en": "<b>Interactive Demo Showcase Blueprint:</b> Build a luxury Obsidian/Platinum UI (Dark/Light toggle): (1) 3D Three.js Module-LWE Lattice sculpture; (2) Interactive HKDF Combiner Attack Simulator; (3) Titanium Mobile App Mockup with 3 live screens (Encrypted Chat + Ratchet counter, BLAKE3 Safety QR, Duress PIN &amp; OTP Vault); (4) 6-Phase interactive Roadmap checklist."
      }
    },
    "demoLive": false
  },
  {
    "id": "65",
    "cat": "science",
    "s": "rnd",
    "flagship": false,
    "n": {
      "ge": "AXIOM // Core — ჰიბრიდული PQC კომბინატორი & ProVerif ფორმალური ლაბი",
      "en": "AXIOM // Core — Hybrid PQC Combiner & Formal Proof Lab"
    },
    "statusLabel": {
      "ge": "კრიპტო-მათემატიკური R&D",
      "en": "Crypto-Math R&D"
    },
    "tagline": {
      "ge": "მათემატიკოსის უსაფრთხო კვლევითი პოლიგონი: გამოსცადე საკუთარი ალგებრული შიფრები HKDF კომბინატორში რისკის გარეშე და დაამტკიცე პროტოკოლი ProVerif-ით.",
      "en": "A cryptographer’s zero-risk sandbox: inject experimental algebraic primitives into a transcript-bound HKDF combiner and prove secrecy symbolically in ProVerif."
    },
    "highlights": {
      "ge": [
        "Crypto Labs / SecOps",
        "Open-Source SDK + Audits",
        "IND-CCA2 + Dolev-Yao Proof"
      ],
      "en": [
        "Crypto Labs / SecOps",
        "Open-Source SDK + Audits",
        "IND-CCA2 + Dolev-Yao Proof"
      ]
    },
    "d": {
      "ge": "სუფთა მათემატიკური Rust კრიპტო-ბირთვი (`core-crypto`): ციკლოტომური რგოლი R_q = Z_3329[X]/(X^256+1), კვაზი-ციკლური HQC კოდები, CustomMathSlot ტრეიტი და დოლევ-იაოს სიმბოლური ვერიფიკაცია.",
      "en": "Pure mathematical Rust crypto-kernel (`core-crypto`) bridging cyclotomic ring R_q = Z_3329[X]/(X^256+1), quasi-cyclic HQC codes, a CustomMathSlot trait, and Dolev-Yao symbolic verification."
    },
    "t": [
      "Module-LWE",
      "ProVerif .pv",
      "HKDF Combiner",
      "HQC Codes",
      "CustomMathSlot",
      "NIST KATs"
    ],
    "demo": "Demo/Science-Math/65-axiom-pq-formal-lab.html",
    "dossier": {
      "buyer": {
        "ge": "Crypto Labs / SecOps",
        "en": "Crypto Labs / SecOps"
      },
      "ticket": {
        "ge": "Open-Source SDK + Audits",
        "en": "Open-Source SDK + Audits"
      },
      "moat": {
        "ge": "IND-CCA2 + Dolev-Yao Proof",
        "en": "IND-CCA2 + Dolev-Yao Proof"
      },
      "hook": {
        "ge": "კრიპტოგრაფიაში „მე მჯერა“ არ მუშაობს — ჩასვი შენი ახალი ალგებრული სქემა, შეამოწმე ML-KEM-512/768/1024 ხმაურის ზღვრები და მიიღე მანქანური მტკიცებულება.",
        "en": "In cryptography, hope is fatal—inspect ML-KEM-512/768/1024 noise bounds live, wrap novel math inside CustomMathSlot, and run automated ProVerif secrecy proofs."
      },
      "psych": {
        "ge": "ფორმალური აბსოლუტიზმი — კომპანიები და თავდაცვის სექტორი იხდიან იმ ინფრასტრუქტურაში, სადაც უსაფრთხოება დამტკიცებულია სიმბოლური თეორემებით.",
        "en": "Formal Certainty—critical infrastructure buyers trust cryptographic kernels backed by machine-verified symbolic proofs and KAT vectors."
      },
      "luxury": {
        "ge": "აკადემიური თეთრი ფურცლის (Whitepaper) დონის ინტერაქტიული მათემატიკური ლაბორატორია ბრაუზერსა და Rust CLI-ში.",
        "en": "Whitepaper-grade interactive mathematical verification lab engineered for cryptographers and high-assurance architects."
      },
      "mech": {
        "ge": "Random Oracle მოდელში Adv_comb <= min(Adv_ECC, Adv_LWE, Adv_HQC) + negl(λ); ტრანსკრიპტზე მიბმული HKDF და Tamarin/ProVerif მოდელირება.",
        "en": "Random Oracle bound Adv_comb <= min(Adv_ECC, Adv_LWE, Adv_HQC) + negl(λ) via transcript-bound HKDF paired with ProVerif/Tamarin verification."
      },
      "edge": {
        "ge": "ინოვაციური CustomMathSlot არქიტექტურა საშუალებას გაძლევს შექმნა საკუთარი კრიპტო-მეთოდი ნულოვანი რისკით, სტანდარტების დასუსტების გარეშე.",
        "en": "CustomMathSlot trait lets mathematicians pioneer new algebraic assumptions safely without weakening production IND-CCA2 bounds."
      },
      "guard": {
        "ge": "სრული CI/CD ჰიგიენა: cargo-audit, NIST Known Answer Tests (KAT) და ნეგატიური ტესტები დაზიანებულ ciphertext/AAD-ზე.",
        "en": "Full CI/CD hygiene enforcing cargo-audit, NIST Known Answer Tests (KAT), and negative tampered-AAD regression suites."
      }
    },
    "demoLive": false
  },
  {
    "id": "66",
    "cat": "agtech",
    "s": "concept",
    "flagship": false,
    "n": {
      "ge": "AGRO-EDGE OS — სოფლის მეურნეობის ფიზიკური ინტელექტის პლატფორმა",
      "en": "AGRO-EDGE OS — Physical Intelligence Infrastructure"
    },
    "statusLabel": {
      "ge": "პლატფორმის კონცეფცია",
      "en": "Platform Concept"
    },
    "tagline": {
      "ge": "ერთი ტექნოლოგიური ბირთვი აკავშირებს სენსორებს, რობოტებს, დრონებსა და AI-ს — სხვადასხვა კულტურისთვის ინფრასტრუქტურის თავიდან შექმნის გარეშე.",
      "en": "One shared intelligence layer connects sensors, robots, drones, and AI—so each new crop product does not rebuild the infrastructure."
    },
    "highlights": {
      "ge": [
        "აგრო-ჰოლდინგები, ტექნიკის მწარმოებლები და სისტემური ინტეგრატორები",
        "საპილოტე ინტეგრაცია: $2k–$12k; SaaS ფასი მოწყობილობებისა და ობიექტების მიხედვით",
        "ერთიანი მოწყობილობის იდენტობა, ტელემეტრიის სქემა, OTA და მრავალპროდუქტიანი მონაცემთა ინფრასტრუქტურა"
      ],
      "en": [
        "Agricultural estates, equipment makers, and system integrators",
        "Pilot integration: $2k–$12k; SaaS priced by device and site count",
        "Unified device identity, telemetry schema, OTA, and cross-product data infrastructure"
      ]
    },
    "d": {
      "ge": "ერთი სენსორული კვანძი შეიძლება ემსახურებოდეს ვენახს, სათბურს, საწყობსა და რობოტს — ერთი მართვის ფენით.",
      "en": "One sensor node can serve a vineyard, greenhouse, warehouse, or robot through a shared control plane."
    },
    "t": [
      "Device Registry",
      "LoRaWAN / MQTT",
      "ESP32 / STM32",
      "OTA Firmware",
      "Time-Series",
      "PostGIS",
      "Edge AI",
      "RBAC / Audit",
      "Offline-First"
    ],
    "demo": "Demo/AgTech/66-agro-edge-os.html",
    "dossier": {
      "buyer": {
        "ge": "აგრო-ჰოლდინგები, OEM-ები, ინტეგრატორები და მრავალობიექტიანი ფერმები",
        "en": "Agricultural groups, OEMs, integrators, and multi-site farm operators"
      },
      "ticket": {
        "ge": "საპილოტე ინტეგრაცია: $2k–$12k; გამოწერა განისაზღვრება მოწყობილობებისა და ობიექტების რაოდენობით",
        "en": "Pilot integration: $2k–$12k; subscription scales by device and site count"
      },
      "moat": {
        "ge": "ერთიანი მოწყობილობის პროტოკოლი, firmware lifecycle, მონაცემთა ისტორია და ინტეგრაციის SDK",
        "en": "Unified device protocol, firmware lifecycle, telemetry history, and integration SDK"
      },
      "hook": {
        "ge": "დაამატე ახალი სენსორი ან რობოტი — პლატფორმა უკვე იცნობს მოწყობილობას, მის მდგომარეობასა და მონაცემის ისტორიას.",
        "en": "Add a sensor or robot—the platform already knows its identity, health, and telemetry history."
      },
      "psych": {
        "ge": "მყიდველი ყიდულობს ინფრასტრუქტურას, რომელიც ახალ მოწყობილობებთან ერთად იზრდება და არა იზოლირებულ dashboard-ს.",
        "en": "The buyer invests in infrastructure that expands with every device, not another isolated dashboard."
      },
      "luxury": {
        "ge": "დაკავშირებული სოფლის მეურნეობისა და საველე რობოტიკის დამოუკიდებელი, მოდულური ოპერაციული ფენა.",
        "en": "A sovereign, modular operating layer for connected agriculture and field robotics."
      },
      "mech": {
        "ge": "მოწყობილობების რეესტრი, კრიპტოგრაფიულად ავტორიზებული რეგისტრაცია, MQTT/LoRa ადაპტერები, დროითი მონაცემთა საცავი, გეოსივრცითი ფენა, წესები, შეტყობინებები, OTA და როლებზე დაფუძნებული წვდომა.",
        "en": "Device registry, signed provisioning, MQTT/LoRa adapters, time-series storage, geospatial layer, rules, alerts, OTA, and role-based access."
      },
      "edge": {
        "ge": "მონაცემთა ერთიანი კონტრაქტები და მოწყობილობის ჯანმრთელობის ისტორია ამცირებს vendor lock-in-სა და ინტეგრაციის განმეორებით ხარჯს.",
        "en": "Shared data contracts and device-health history reduce vendor lock-in and repeated integration work."
      },
      "guard": {
        "ge": "კრიტიკულ აქტუატორებს სჭირდებათ local fail-safe; ღრუბლოვანი კავშირი არ უნდა იყოს ერთადერთი უსაფრთხოების მექანიზმი.",
        "en": "Critical actuators require local fail-safe behavior; cloud connectivity must never be the only safety mechanism."
      },
      "extra": {
        "ge": "Core services: Identity → Telemetry → State → Rules → Command → Acknowledgement → Audit. ქსელის დაკარგვისას მოწყობილობა აგრძელებს უსაფრთხო ლოკალურ რეჟიმს.",
        "en": "Core services: Identity → Telemetry → State → Rules → Command → Acknowledgement → Audit. During outages, devices retain safe local behavior."
      }
    },
    "demoLive": false
  },
  {
    "id": "67",
    "cat": "agtech",
    "s": "concept",
    "flagship": false,
    "n": {
      "ge": "HAZELNUT IQ — თხილის ხარისხისა და გაშრობის ინტელექტი",
      "en": "HAZELNUT IQ — AI Quality & Drying Intelligence"
    },
    "statusLabel": {
      "ge": "კონცეფცია / სამრეწველო MVP",
      "en": "Concept / Industrial MVP"
    },
    "tagline": {
      "ge": "თხილის თითოეული პარტია იღებს ციფრულ ხარისხის პროფილს — დახარისხება, ტენიანობა, გაშრობის ციკლი და მიკვლევადობა ერთ საწარმოო ხაზზე.",
      "en": "Give every hazelnut lot a digital quality profile—sorting, moisture, drying cycles, and traceability on one production line."
    },
    "highlights": {
      "ge": [
        "თხილის გადამამუშავებლები, ექსპორტიორები და კოოპერატივები",
        "საპილოტე ხაზი: $6k–$25k; შემდგომი მომსახურება წარმადობის მიხედვით",
        "ლოკალური ჯიშებისა და დეფექტების ეტიკეტირებული მონაცემები, კალიბრირებული ტენიანობა და პარტიის ისტორია"
      ],
      "en": [
        "Hazelnut processors, exporters, and cooperatives",
        "Pilot line: $6k–$25k; service scales with throughput",
        "Labeled local-variety and defect data, calibrated moisture readings, and lot history"
      ]
    },
    "d": {
      "ge": "ერთი პარტიის ID აერთიანებს კამერის კლასიფიკაციას, ტენიანობის გაზომვასა და გაშრობის პროფილს — შესყიდვიდან ექსპორტამდე.",
      "en": "One lot ID links visual grading, moisture measurement, and drying profile—from intake to export."
    },
    "t": [
      "Computer Vision",
      "RGB / NIR",
      "Moisture Calibration",
      "Smart Drying",
      "PLC / Conveyor",
      "Batch Traceability",
      "Edge AI",
      "Quality Analytics"
    ],
    "demo": "Demo/AgTech/67-hazelnut-iq.html",
    "dossier": {
      "buyer": {
        "ge": "თხილის გადამამუშავებელი საწარმოები, ექსპორტიორები და კოოპერატივები",
        "en": "Hazelnut processors, exporters, and cooperatives"
      },
      "ticket": {
        "ge": "საპილოტე ხაზი: $6k–$25k; ფასი დამოკიდებულია სიჩქარეზე, ოპტიკასა და ინტეგრაციაზე",
        "en": "Pilot line: $6k–$25k; price depends on line speed, optics, and integration"
      },
      "moat": {
        "ge": "საწარმოს ნიმუშებზე გაწვრთნილი მოდელი და გაშრობის ციკლის ისტორია ქმნის ლოკალურ ხარისხის სტანდარტს.",
        "en": "A model trained on processor samples and drying history creates a local quality standard."
      },
      "hook": {
        "ge": "ყოველ პარტიაზე დაინახე რა შევიდა, რა ხარისხით გამოვიდა და როგორ იმართა გაშრობის ციკლი.",
        "en": "For every lot, see what entered, what quality exited, and how the drying cycle performed."
      },
      "psych": {
        "ge": "ექსპორტიორი იღებს მტკიცებულებაზე დაფუძნებულ ხარისხის ანგარიშს და არა მხოლოდ ვიზუალურ შეფასებას.",
        "en": "Exporters gain evidence-backed quality reporting rather than informal visual grading."
      },
      "luxury": {
        "ge": "პრემიუმ ქართული თხილის გადამუშავებისთვის მიკვლევადი ხარისხის კონტროლის ფენა.",
        "en": "A traceable quality-control layer for premium Georgian hazelnut processing."
      },
      "mech": {
        "ge": "კონტროლირებადი კამერის განათება, სეგმენტაცია, ზომა/ფერი/ხილული დეფექტები, ტენიანობის მეტრი, ტემპერატურა, ჰაერის ნაკადი და PLC.",
        "en": "Controlled camera lighting, segmentation, size/color/visible defects, moisture meter, temperature, airflow, and PLC integration."
      },
      "edge": {
        "ge": "ლოკალური გამოსახულებები, კალიბრირებული ტენიანობა და საწარმოს საკუთარი გაშრობის ისტორია ქმნის მონაცემთა უპირატესობას.",
        "en": "Local imagery, calibrated moisture, and processor-specific drying history create a defensible data advantage."
      },
      "guard": {
        "ge": "Computer Vision ვერ ადასტურებს აფლატოქსინის არარსებობას ან საკვებ უსაფრთხოებას; საჭირო ტესტები ტარდება ლაბორატორიაში.",
        "en": "Computer vision cannot certify absence of aflatoxin or food safety; required tests remain laboratory-based."
      },
      "extra": {
        "ge": "MVP: ერთი კონვეიერი, კონტროლირებადი განათება, 3–5 ვიზუალური კლასი, ტენიანობის კალიბრირებული საზომი და QR პარტიის ჟურნალი. შემდეგ დაემატოს NIR და საშრობი კონტროლი.",
        "en": "MVP: one conveyor, controlled lighting, 3–5 visual classes, calibrated moisture measurement, and QR lot log. Add NIR and drying control later."
      }
    },
    "demoLive": false
  },
  {
    "id": "68",
    "cat": "agtech",
    "s": "concept",
    "flagship": false,
    "n": {
      "ge": "AGRO-ROVER X — მოდულური ავტონომიური საველე რობოტი",
      "en": "AGRO-ROVER X — Modular Autonomous Field Robotics Platform"
    },
    "statusLabel": {
      "ge": "კონცეფცია / რობოტიკის პლატფორმა",
      "en": "Concept / Robotics Platform"
    },
    "tagline": {
      "ge": "ერთი ელექტრო შასი — მრავალი სამუშაო: ინსპექცია, რუკირება და კულტურის მიხედვით შეცვლადი ხელსაწყოები.",
      "en": "One electric chassis, many missions: inspection, mapping, and crop-specific interchangeable tools."
    },
    "highlights": {
      "ge": [
        "ვენახები, ბაღები, სანერგეები და აგრო-ტექნიკის პარტნიორები",
        "პილოტი ფასდება შასის, payload-ისა და რელიეფის მიხედვით",
        "მოდულური შასი, ROS2 სტეკი, რიგების რუკები და ნავიგაციის ოპერაციული მონაცემები"
      ],
      "en": [
        "Vineyards, orchards, nurseries, and agricultural-equipment partners",
        "Pilot priced by chassis, payload, and terrain requirements",
        "Modular chassis, ROS2 stack, crop-row maps, and navigation data"
      ]
    },
    "d": {
      "ge": "დაიწყე დისტანციური მართვით; დაამატე რიგის მიყოლა; ბოლოს ჩართე კონკრეტული დავალების ავტონომია — ეტაპობრივად და გაზომვადად.",
      "en": "Start teleoperated, add row following, then enable task-specific autonomy—incrementally and measurably."
    },
    "t": [
      "ROS2 / Nav2",
      "RTK GNSS",
      "LiDAR / Depth",
      "BLDC Drive",
      "CAN Bus",
      "Modular Payload",
      "Remote Assist",
      "Safety Controller"
    ],
    "demo": "Demo/AgTech/68-agro-rover-x.html",
    "dossier": {
      "buyer": {
        "ge": "ვენახები, ბაღები, სანერგეები და აგროტექნიკის ინტეგრატორები",
        "en": "Vineyards, orchards, nurseries, and agricultural-equipment integrators"
      },
      "ticket": {
        "ge": "პირველი პილოტი განისაზღვრება სამუშაო დავალებით, შასითა და უსაფრთხოების მოთხოვნებით",
        "en": "Initial pilot is scoped by mission, chassis, and safety requirements"
      },
      "moat": {
        "ge": "მოდულური მექანიკა, კულტურის რიგების რუკები, ნავიგაციის ლოგები და ოპერაციული მონაცემები",
        "en": "Modular mechanics, crop-row maps, navigation logs, and operational data"
      },
      "hook": {
        "ge": "ერთი რობოტი იცვლის ინსტრუმენტს და მისიას — ინსპექციიდან რუკირებამდე, შემდეგ კი ზუსტ საველე მოქმედებამდე.",
        "en": "One robot swaps tools and missions—from inspection to mapping, then to precise field operations."
      },
      "psych": {
        "ge": "ინვესტორი ხედავს განმეორებად შასისა და payload ეკოსისტემას და არა ერთჯერად რობოტის პროტოტიპს.",
        "en": "Investors see a repeatable chassis-and-payload ecosystem rather than a one-off robot prototype."
      },
      "luxury": {
        "ge": "რეალური რელიეფისთვის დაპროექტებული, სერვისირებადი და მოდულური საველე რობოტიკის პლატფორმა.",
        "en": "A serviceable, modular field-robotics platform engineered for real terrain."
      },
      "mech": {
        "ge": "ელექტრო შასი, ამძრავები, encoder/IMU fusion, RTK, LiDAR/Depth, Nav2, BMS, tool power/data connector და safety controller.",
        "en": "Electric chassis, drive units, encoder/IMU fusion, RTK, LiDAR/Depth, Nav2, BMS, tool power/data connector, and safety controller."
      },
      "edge": {
        "ge": "საერთო შასი და სტანდარტული payload ინტერფეისი საშუალებას იძლევა კულტურის დანიშნულების მოდული შეიცვალოს.",
        "en": "A shared chassis and standard payload interface allow crop-specific modules to be swapped."
      },
      "guard": {
        "ge": "ავტონომია იწყება დაბალი სიჩქარის დახურულ ზონაში; აუცილებელია ფიზიკური E-stop, remote kill, obstacle stop და ოპერატორის ზედამხედველობა.",
        "en": "Autonomy starts in low-speed controlled areas with physical E-stop, remote kill, obstacle stop, and operator supervision."
      },
      "extra": {
        "ge": "გზამკვლევი: დისტანციური მართვა → დამხმარე რიგის მიყოლა → გეოზონირებული ინსპექცია → დადასტურებული ხელსაწყოს ოპერაცია. შეწამვლისა და მოსავლის მოდულები ცალკე უსაფრთხოების საინჟინრო ეტაპებია.",
        "en": "Roadmap: teleoperation → assisted row following → geofenced inspection → validated tool operation. Spray and harvest modules are separate safety-engineering stages."
      }
    },
    "demoLive": false
  },
  {
    "id": "69",
    "cat": "agtech",
    "s": "concept",
    "flagship": false,
    "n": {
      "ge": "BERRYGUARD — მოსავლის ცივი ჯაჭვის ინტელექტი",
      "en": "BERRYGUARD — Cold-Chain & Fresh Produce Intelligence"
    },
    "statusLabel": {
      "ge": "კონცეფცია / IoT პილოტი",
      "en": "Concept / IoT Pilot"
    },
    "tagline": {
      "ge": "მოცვისა და მალფუჭებადი პროდუქტის ისტორია იწყება მოსავლის აღებიდან — ტემპერატურა, ტენიანობა, გადახრები და პარტიის გზა ერთ უწყვეტ ჩანაწერში.",
      "en": "A berry’s history starts at harvest—temperature, humidity, excursions, and lot movement in one continuous record."
    },
    "highlights": {
      "ge": [
        "მოცვის ექსპორტიორები, საწყობები, მაცივრები და ლოგისტიკური ოპერატორები",
        "საიტის პილოტი: $1.5k–$6k + მონიტორინგის გამოწერა",
        "პარტიისა და ტრანსპორტის პირობების დროითი ისტორია, კალიბრირებული სენსორები და გადახრის მონაცემები"
      ],
      "en": [
        "Berry exporters, cold stores, and logistics operators",
        "Site pilot: $1.5k–$6k + monitoring subscription",
        "Longitudinal lot and transport-condition history, calibrated sensors, and excursion data"
      ]
    },
    "d": {
      "ge": "ერთი QR აჩვენებს პარტიის პირობების ისტორიას — მოსავლის აღებიდან საწყობამდე და ტრანსპორტირებამდე.",
      "en": "One QR reveals the lot’s condition history—from harvest through storage and transport."
    },
    "t": [
      "Cold Chain IoT",
      "Temperature / RH",
      "BLE / LoRa / LTE",
      "GPS Trace",
      "QR Lot Passport",
      "Excursion Alerts",
      "Offline Logger",
      "Warehouse Dashboard"
    ],
    "demo": "Demo/AgTech/69-berryguard.html",
    "dossier": {
      "buyer": {
        "ge": "მოცვის ექსპორტიორები, ცივი საწყობები, გადამზიდავები და შეფუთვის ცენტრები",
        "en": "Berry exporters, cold stores, carriers, and packing centers"
      },
      "ticket": {
        "ge": "საიტის პილოტი: $1.5k–$6k; თვიური მომსახურება მოწყობილობების რაოდენობით",
        "en": "Site pilot: $1.5k–$6k; monthly service scales by logger count"
      },
      "moat": {
        "ge": "პარტიის სრული ტრანსპორტირების ისტორია, სენსორების კალიბრაცია და გადახრის სტატისტიკა",
        "en": "End-to-end lot history, sensor calibration, and excursion analytics"
      },
      "hook": {
        "ge": "ერთი QR აჩვენებს პარტიის პირობების ისტორიას — მოსავლის აღებიდან საწყობამდე და ტრანსპორტირებამდე.",
        "en": "One QR reveals the lot’s condition history—from harvest through storage and transport."
      },
      "psych": {
        "ge": "ექსპორტიორი იღებს მტკიცებულებას პარტნიორებთან დავის, ხარისხის აუდიტისა და პროცესის გაუმჯობესებისთვის.",
        "en": "Exporters gain evidence for partner disputes, quality audits, and process improvement."
      },
      "luxury": {
        "ge": "მაღალი ღირებულების ახალი პროდუქტის მიკვლევადი ცივი ჯაჭვის უზრუნველყოფის ფენა.",
        "en": "A traceable cold-chain assurance layer for high-value fresh produce."
      },
      "mech": {
        "ge": "მრავალწერტილიანი ტემპერატურა/RH, კარის მდგომარეობა, GPS, offline logger, LTE gateway, QR lot ID და excursion rules.",
        "en": "Multi-point temperature/RH, door state, GPS, offline logger, LTE gateway, QR lot ID, and excursion rules."
      },
      "edge": {
        "ge": "მონაცემები პარტიას მიჰყვება სხვადასხვა საწყობსა და გადამზიდავში; ერთი ფერმის dashboard-ით არ შემოიფარგლება.",
        "en": "The record follows a lot across warehouses and carriers rather than stopping at one farm dashboard."
      },
      "guard": {
        "ge": "სენსორი აფიქსირებს შენახვის პირობებს და არა პროდუქტის მიკრობიოლოგიურ უსაფრთხოებას ან გარანტირებულ shelf-life-ს.",
        "en": "Sensors record storage conditions; they do not certify microbiological safety or guarantee shelf life."
      },
      "extra": {
        "ge": "Offline logging: ქსელის გათიშვისას მონაცემები ინახება ლოკალურად და კავშირის დაბრუნებისას სინქრონდება.",
        "en": "Offline logging stores data locally during connectivity loss and synchronizes when service returns."
      }
    },
    "demoLive": false
  },
  {
    "id": "70",
    "cat": "agtech",
    "s": "concept",
    "flagship": false,
    "n": {
      "ge": "PRECISION SPRAY AI — მცენარეზე მორგებული შეწამვლის რეტროფიტი",
      "en": "PRECISION SPRAY AI — Vision-Guided Sprayer Retrofit"
    },
    "statusLabel": {
      "ge": "კონცეფცია / მექატრონიკის MVP",
      "en": "Concept / Mechatronics MVP"
    },
    "tagline": {
      "ge": "კამერა ხედავს ვარჯის მოცულობას, კონტროლერი მართავს სექციურ სარქველებს — ყოველი საქშენი მუშაობს მხოლოდ დადასტურებული მოთხოვნისას.",
      "en": "Vision measures canopy presence and geometry; the controller actuates section valves so each nozzle operates only when required."
    },
    "highlights": {
      "ge": [
        "ვენახები, ხეხილის ბაღები და შემასხურებელი ტექნიკის დილერები",
        "რეტროფიტის პილოტი: $2.5k–$9k; დამოკიდებულია საქშენებისა და კონტროლის არხებზე",
        "კულტურის ვარჯის ლოკალური მონაცემები, სარქველების მართვის რუკა და გაზომილი გამოყენების ისტორია"
      ],
      "en": [
        "Vineyards, orchards, and sprayer-equipment dealers",
        "Retrofit pilot: $2.5k–$9k depending on nozzle and control channels",
        "Local canopy data, valve-control maps, and measured application history"
      ]
    },
    "d": {
      "ge": "ტრაქტორი მოძრაობს, კამერა ხედავს ვაზის რიგს და სარქველები ზონების მიხედვით რეაგირებს — ოპერატორის კონტროლის ქვეშ.",
      "en": "The tractor moves, the camera sees the vine row, and valves respond by zone—under operator control."
    },
    "t": [
      "Computer Vision",
      "Canopy Segmentation",
      "Solenoid Valves",
      "Flow / Pressure",
      "Variable-Rate Control",
      "CAN / PWM",
      "Sprayer Retrofit",
      "Application Audit"
    ],
    "demo": "Demo/AgTech/70-precision-spray-ai.html",
    "dossier": {
      "buyer": {
        "ge": "ვენახები, ხეხილის ბაღები და სასოფლო-სამეურნეო ტექნიკის დილერები",
        "en": "Vineyards, orchards, and agricultural-equipment dealers"
      },
      "ticket": {
        "ge": "რეტროფიტის პილოტი: $2.5k–$9k; ფასი განისაზღვრება საქშენებისა და არხების მიხედვით",
        "en": "Retrofit pilot: $2.5k–$9k; final scope depends on nozzle and channel count"
      },
      "moat": {
        "ge": "ადგილობრივი ვარჯის ხედვის მონაცემები, საქშენის რეაგირების კალიბრაცია და რეალური დაფარვის რუკები",
        "en": "Local canopy-vision data, nozzle-response calibration, and measured coverage maps"
      },
      "hook": {
        "ge": "ნახე მცენარის მონაკვეთი, აქტიური სარქველები და ნაკადის რეალური მაჩვენებელი ერთ live ხედში.",
        "en": "See the canopy segment, active valves, and measured flow in one live operational view."
      },
      "psych": {
        "ge": "კლიენტი იღებს გამჭვირვალე გამოყენების ანგარიშს და შეუძლია შედეგი შეადაროს არსებულ მეთოდს.",
        "en": "The buyer gets a transparent application report and can benchmark against the current method."
      },
      "luxury": {
        "ge": "სერვისირებად რეტროფიტად შექმნილი ზუსტი გამოყენების ტექნოლოგია და არა დახურული ტრაქტორის ეკოსისტემა.",
        "en": "Precision application technology engineered as a serviceable retrofit, not a closed tractor ecosystem."
      },
      "mech": {
        "ge": "ვარჯის კამერა, სიჩქარის ენკოდერი, ნაკადისა და წნევის სენსორები, სოლენოიდების მანიფოლდი, სექციური ECU, ლოგირება, ხელით მართვის რეჟიმი და ავარიული გაჩერების წრე.",
        "en": "Canopy camera, speed encoder, flow/pressure sensing, solenoid manifold, section-control ECU, logging, manual mode, and emergency stop circuit."
      },
      "edge": {
        "ge": "არსებულ შემასხურებელზე მოდულური ინსტალაცია ამცირებს ახალი ტექნიკის შეძენის ბარიერს.",
        "en": "A modular installation on existing sprayers lowers the barrier compared with replacing machinery."
      },
      "guard": {
        "ge": "სისტემა არ ირჩევს პრეპარატს და არ ადგენს დოზას დამოუკიდებლად; გამოყენება მიჰყვება ეტიკეტს, აგრონომის მითითებასა და კანონიერ მოთხოვნებს.",
        "en": "The system does not select chemicals or prescribe rates autonomously; operation follows product labels, agronomist instructions, and applicable rules."
      },
      "extra": {
        "ge": "შედარებითი ტესტი: წყლის მგრძნობიარე ქაღალდი/კოლექტორები, ნაკადის კალიბრაცია, ქარის პირობები და L/ha აღრიცხვა. პირველი ვერსია მუშაობს ზედამხედველობით.",
        "en": "Benchmark with water-sensitive cards/collectors, flow calibration, wind conditions, and L/ha logging. The first version operates under supervision."
      }
    },
    "demoLive": false
  },
  {
    "id": "71",
    "cat": "agtech",
    "s": "concept",
    "flagship": false,
    "n": {
      "ge": "ROOTZONE IQ — ნიადაგისა და ფესვთა ზონის ინტელექტი",
      "en": "ROOTZONE IQ — Soil & Root-Zone Intelligence Network"
    },
    "statusLabel": {
      "ge": "კონცეფცია / საველე სენსორული ქსელი",
      "en": "Concept / Field Sensor Network"
    },
    "tagline": {
      "ge": "ნიადაგი იზომება ფესვის სიღრმეზე და არა მხოლოდ ზედაპირზე — ტენიანობა, ტემპერატურა, EC და წყლის მოძრაობა ირიგაციის გადაწყვეტილებას ამყარებს.",
      "en": "Measure soil where roots live, not only at the surface—moisture, temperature, EC, and water movement inform irrigation decisions."
    },
    "highlights": {
      "ge": [
        "ვენახები, მოცვის მეურნეობები, ბაღები და ირიგაციის ინტეგრატორები",
        "სენსორული ნაკრები: $500–$2.5k; ფასი ზონდებისა და არხების მიხედვით",
        "ფესვთა ზონის სიღრმის პროფილები, ნაკვეთის კალიბრაცია და მრავალსეზონური წყლის ბალანსი"
      ],
      "en": [
        "Vineyards, blueberry farms, orchards, and irrigation integrators",
        "Sensor kit: $500–$2.5k depending on probes and channels",
        "Root-zone depth profiles, site calibration, and multi-season water-balance history"
      ]
    },
    "d": {
      "ge": "ორი ნაკვეთი შეიძლება ერთნაირად გამოიყურებოდეს, მაგრამ ფესვის სიღრმეზე სრულიად განსხვავებული წყლის რეჟიმი ჰქონდეს.",
      "en": "Two blocks can look identical above ground while having very different water conditions at root depth."
    },
    "t": [
      "Soil Moisture Profiles",
      "EC / Temperature",
      "Tensiometer",
      "LoRa / Solar",
      "Flow Metering",
      "Irrigation Logic",
      "Lab Calibration",
      "Root-Zone Maps"
    ],
    "demo": "Demo/AgTech/71-rootzone-iq.html",
    "dossier": {
      "buyer": {
        "ge": "ვენახები, მოცვის მეურნეობები, ბაღები და ირიგაციის ინტეგრატორები",
        "en": "Vineyards, blueberry farms, orchards, and irrigation integrators"
      },
      "ticket": {
        "ge": "სენსორული პაკეტი: $500–$2.5k; საბოლოო BOM განისაზღვრება სიღრმეებითა და ზონდებით",
        "en": "Sensor package: $500–$2.5k; final BOM depends on depths and probe types"
      },
      "moat": {
        "ge": "ნაკვეთის სპეციფიკური სიღრმის პროფილები, ლაბორატორიული კალიბრაცია და წყლის რეალური მოხმარება",
        "en": "Site-specific depth profiles, laboratory calibration, and measured water use"
      },
      "hook": {
        "ge": "გაიგე როდის არის ფესვთა ზონა რეალურად მშრალი — ზედაპირის ფერისა და კალენდრის ვარაუდის გარეშე.",
        "en": "Know when the root zone is actually dry—without relying on surface appearance or calendar guesses."
      },
      "psych": {
        "ge": "ირიგაციის გადაწყვეტილება ეყრდნობა ნიადაგის მდგომარეობასა და ნაკადის გაზომვას.",
        "en": "Irrigation decisions become traceable to soil conditions and measured flow."
      },
      "luxury": {
        "ge": "მაღალი ღირებულების მრავალწლოვანი კულტურებისა და წყლისადმი მგრძნობიარე მამულების ზუსტი ნიადაგის ინტელექტი.",
        "en": "Precision soil intelligence for high-value perennial crops and water-sensitive estates."
      },
      "mech": {
        "ge": "მრავალსიღრმიანი ზონდები, EC/ტემპერატურა, ტენზიომეტრი, LoRa კვანძი, მზის კვება, flow meter და valve-controller interface.",
        "en": "Multi-depth probes, EC/temperature, tensiometer, LoRa node, solar power, flow meter, and valve-controller interface."
      },
      "edge": {
        "ge": "სენსორული მონაცემი უკავშირდება რეალურ ირიგაციის მოცულობასა და ფესვის სიღრმეს; ეს უკეთეს მოდელს ქმნის, ვიდრე ერთი ზედაპირული ზონდი.",
        "en": "Telemetry is linked to actual irrigation volume and root depth, creating a stronger model than a single surface probe."
      },
      "guard": {
        "ge": "იაფი NPK ზონდები არ გამოიყენება ლაბორატორიული ანალიზის შემცვლელად; ნუტრიენტების მართვა საჭიროებს ნიადაგის/ფოთლის ლაბორატორიულ ტესტებს.",
        "en": "Low-cost NPK probes are not treated as laboratory substitutes; nutrient management requires soil/leaf laboratory testing."
      },
      "extra": {
        "ge": "საწყისი გაზომვები: 20/40/60 სმ ტენიანობა (ნაკვეთის მიხედვით), ნიადაგის ტემპერატურა, EC და ირიგაციის შემომავალი მოცულობა.",
        "en": "Initial measurements: 20/40/60 cm moisture profiles as appropriate, soil temperature, EC, and incoming irrigation volume."
      }
    },
    "demoLive": false
  },
  {
    "id": "72",
    "cat": "agtech",
    "s": "concept",
    "flagship": false,
    "n": {
      "ge": "CITRUS VISION — მავნებლების AI მონიტორინგის ქსელი",
      "en": "CITRUS VISION — AI Pest Surveillance Network"
    },
    "statusLabel": {
      "ge": "კონცეფცია / Edge Vision R&D",
      "en": "Concept / Edge Vision R&D"
    },
    "tagline": {
      "ge": "კამერიანი ხაფანგები ითვლის სამიზნე მავნებლებს, ამოწმებს პოპულაციის დინამიკას და აგრონომს აჩვენებს სად არის საველე დათვალიერება პრიორიტეტული.",
      "en": "Smart camera traps count target pests, track population trends, and show agronomists where field scouting should be prioritized."
    },
    "highlights": {
      "ge": [
        "ციტრუსის ბაღები, სანერგეები და მცენარეთა დაცვის სერვისები",
        "საპილოტე კვანძი: $180–$450; პლატფორმის ფასი ნაკვეთის მიხედვით",
        "ადგილობრივი მავნებლების ეტიკეტირებული გამოსახულებები, ხაფანგის ისტორია და დადასტურებული სეზონური დინამიკა"
      ],
      "en": [
        "Citrus orchards, nurseries, and crop-protection services",
        "Pilot node: $180–$450; platform pricing by site",
        "Locally labeled pest imagery, trap history, and confirmed seasonal population trends"
      ]
    },
    "d": {
      "ge": "ხაფანგის თითოეული ახალი კადრი შედარდება წინა კვირებთან — პოპულაციის მატება შეუმჩნეველი აღარ რჩება.",
      "en": "Every new trap image is compared with prior weeks, making population increases harder to miss."
    },
    "t": [
      "Smart Traps",
      "Macro Computer Vision",
      "Edge AI",
      "LoRa / LTE",
      "Pest Counting",
      "Seasonal Trends",
      "Human Verification",
      "Citrus / Subtropical"
    ],
    "demo": "Demo/AgTech/72-citrus-vision.html",
    "dossier": {
      "buyer": {
        "ge": "ციტრუსის ბაღები, სანერგეები, კოოპერატივები და მცენარეთა დაცვის სერვისები",
        "en": "Citrus orchards, nurseries, cooperatives, and crop-protection services"
      },
      "ticket": {
        "ge": "საპილოტე კვანძი: $180–$450; პლატფორმა ფასდება მონიტორინგის ზონებით",
        "en": "Pilot node: $180–$450; platform scales by monitored zones"
      },
      "moat": {
        "ge": "გურიის/სუბტროპიკული ზონის მავნებლების ლოკალური ეტიკეტირებული მონაცემები და სეზონური სერია",
        "en": "Locally labeled subtropical pest data and seasonal time series"
      },
      "hook": {
        "ge": "ერთი ხაფანგის კვირეული სურათები გადაიქცევა პოპულაციის გრაფიკად და პრიორიტეტულ საველე დავალებად.",
        "en": "Weekly images from one trap become a population trend and a prioritized scouting task."
      },
      "psych": {
        "ge": "ფერმერი იღებს დროულ სიგნალს და შეუძლია გადაამოწმოს მიზეზი, ნიმუში და მოდელის სანდოობა.",
        "en": "Growers receive an early signal with access to the evidence, sample, and model confidence."
      },
      "luxury": {
        "ge": "სუბტროპიკული სოფლის მეურნეობისთვის განაწილებული, დაბალი მოვლის მავნებლების ობსერვატორია.",
        "en": "A distributed, low-maintenance pest observatory for subtropical agriculture."
      },
      "mech": {
        "ge": "მაკრო ოპტიკა, თანაბარი განათება, ხაფანგის ავტომატური კადრი, edge inference, LoRa/LTE backhaul და agronomist review.",
        "en": "Macro optics, standardized lighting, scheduled trap imaging, edge inference, LoRa/LTE backhaul, and agronomist review."
      },
      "edge": {
        "ge": "მავნებლის სახეობისა და ადგილობრივი სეზონისთვის გაწვრთნილი მონაცემები ამცირებს უნივერსალური image classifier-ის შეცდომებს.",
        "en": "Pest- and season-specific local datasets reduce errors from generic image classifiers."
      },
      "guard": {
        "ge": "AI-ის სახეობრივი კლასიფიკაცია არის სკაუტინგის დამხმარე სიგნალი; ჩარევა საჭიროებს ექსპერტის დადასტურებას.",
        "en": "Species classification is a scouting aid; consequential interventions require expert confirmation."
      },
      "extra": {
        "ge": "MVP: ერთი ან ორი სამიზნე სახეობა, სტანდარტიზებული ხაფანგი, ფიქსირებული განათება, დღიური ფოტო და ექსპერტის მიერ მონიშნული dataset.",
        "en": "MVP: one or two target species, standardized trap, fixed lighting, daily image capture, and expert-labeled dataset."
      }
    },
    "demoLive": false
  }
];





































const categoryOrder = ['agtech', 'ai', 'vision', 'robotics', 'science', 'apps', 'neuro'];
const categoryMeta = {
  agtech:   { icon: '🌱', ge: 'AgTech', en: 'AgTech' },
  ai:       { icon: '🤖', ge: 'AI & Automation', en: 'AI & Automation' },
  vision:   { icon: '👁️', ge: 'Computer Vision', en: 'Computer Vision' },
  robotics: { icon: '⚙️', ge: 'Robotics & Hardware', en: 'Robotics & Hardware' },
  science:  { icon: '🔬', ge: 'Science', en: 'Science & Math' },
  apps:     { icon: '📱', ge: 'Apps & Platforms', en: 'Apps & Platforms' },
  neuro:    { icon: '🧠', ge: 'NeuroTech', en: 'NeuroTech' }
};

const i18n = {
  ge: {
    brand_sub: "პერსონალური R&D • საინვესტიციო შოუკეისი",
    nav_home: "თეზისი", nav_cap: "არსენალი", nav_proj: "პროექტები &amp; IP", nav_eng: "ხედვა & კაპიტალი",
    nav_deliv: "სწრაფი დანერგვა", nav_deep: "DeepTech მონოპოლია", nav_opp: "კაპიტალი & ROI",
    hero_eyebrow: "FOUNDER SHOWCASE • DEEP-TECH IP ",
    hero_title: '<span>ერთი მცირე ნაბიჯი საკმარისია,</span><span></span><span class="gold-gradient hero-line-accent">რომ მთელი გზა შეიცვალოს</span><span class="gold-gradient"></span>',
    hero_desc: `ჩემი პირადი R&D ეკოსისტემა, ${allProjects.length} ინტელექტუალური პროექტი და გარღვევითი იდეა — თეორიული საზღვრების დასარღვევად, რეალური სამყაროს ავტომატიზაციისთვის და ექსპონენციალური კაპიტალის შესაქმნელად.`,
    hero_btn_proj: `პროექტები & იდეები (${allProjects.length})`,
    hero_btn_caps: "ტექნოლოგიური არსენალი (18)",
    hero_btn_contact: "საინვესტიციო ბრიფი",
    m1_lbl: "სამეცნიერო & AI დომენი", m2_lbl: "პროექტი, იდეა & IP", m3_lbl: "მათემატიკური კორპუსი", m4_lbl: "ვენჩურული მასშტაბის თეზისი",
    sim_pause: "პაუზა", sim_resume: "გაგრძელება", sim_reset: "თავიდან", sim_cam: "3D ხედის გასწორება",
    pil_kicker: "00 // FOUNDER MANIFESTO & UNFAIR MOAT",
    pil_title: "ქაოსიდან მონოპოლიამდე: 0.01 სიზუსტე ქმნის ახალ რეალობას.",
    pil_desc: "დააკვირდით სიმულაციას: 0.01 რადიანის სხვაობა საწყის პირობებში ბადებს სრულიად ახალ ტრაექტორიას. სწორედ ასე გარდაიქმნება ფუნდამენტური მათემატიკა შეუდარებელ კაპიტალად.",
    pil1_t: "ჩაუქრობელი მათემატიკური ბარიერი", pil1_d: "ლის ალგებრა, ლაგრანჟის მექანიკა, არაწრფივი დინამიკა და 4,000+ ტექსტიანი კორპუსი — ინტელექტუალური ბირთვი, რომლის კოპირებაც შეუძლებელია.",
    pil2_t: "ავტონომიური AI & ხედვა", pil2_d: "თვითგანვითარებადი მრავალაგენტიანი გუნდები (LangGraph / Hermes / Agent Zero) და Edge YOLOv8/v11 ხედვა რეალური ეკონომიკური ღირებულების გენერაციისთვის.",
    pil3_t: "ინტელექტი, რომელიც მართავს მატერიას", pil3_d: "ESP32/STM32 სილიკონი, LoRa საველე ქსელები, ციკლოიდური რედუქტორები, PX4 დრონები და ტვინი-კომპიუტერის (BCI) აპარატურული სისტემები.",
    pil4_t: "ექსპონენციალური კაპიტალის გეგმა", pil4_d: "თითოეული R&D გარღვევა — 4D ციფრული ტყუპებიდან ავტონომიურ მეურნეობამდე — აგებულია მაღალმარჟიან B2B ლიცენზირებასა და ვენჩურულ მასშტაბზე.",
    fl_kicker: "00 // FLAGSHIP VENTURE THESES",
    fl_title: "ფლაგმანი ინიციატივები — მზად საინვესტიციო მასშტაბირებისთვის.",
    fl_desc: `შერჩეული გარღვევითი პროექტები ჩემი ${allProjects.length}-პროექტიანი პორტფოლიოდან. დააჭირეთ სრული არქიტექტურული დოსიეს გასახსნელად.`,
    fl1_badge: "აქტიური ფლაგმანი", fl1_t: "VINE MIND — ჩხავერის 4D ტერუარის იმპერია", fl1_d: "72 საათით ადრე დანახული უხილავი საფრთხე: 20-წლიანი ჩხავერი (ბახვი, ~10,000 ძირი) × 4D ნერვული სისტემა & NFC ბოთლის პასპორტი.",
    fl2_badge: "DeepTech R&D", fl2_t: "ავტონომიური AI კომპანია (Agent Swarm)", fl2_d: "Scout, Scientist, Builder, Verifier აგენტების სინთეზი, რომელიც პოულობს ბაზრის ნიშებს, აგებს პროტოტიპს და აწარმოებს გაყიდვებს.",
    fl3_badge: "სამეცნიერო ბირთვი", fl3_t: "მათემატიკური AI კვლევის ლაბორატორია", fl3_d: "~4,000 წიგნისა და ნაშრომის სიმბოლურ-ვექტორული კორპუსი ღია სამეცნიერო თეორემებისა და ალგორითმების აღმოსაჩენად.",
    fl4_badge: "სოციალური Impact", fl4_t: "SmartPlay AI — Privacy-First უსაფრთხოება", fl4_d: "Edge AI პლატფორმა სკოლებისა და ბაღებისთვის: კონფლიქტებისა და საფრთხეების პრევენცია ნედლი ვიდეოს გარეშე.",
    fl_open: "დოსიეს ნახვა",
    pt_kicker: "00 // არქიტექტურული ნავიგაცია", pt_title: "სრული პორტფოლიოს სტრუქტურული ბლოკები.",
    pt_cap_k: "01 // დამფუძნებლის არსენალი", pt_cap_t: "18 მულტიდისციპლინური დომენი", pt_cap_d: "წმინდა მათემატიკა, თეორიული ფიზიკა, AI/ML აგენტები, კომპიუტერული ხედვა, ჩაშენებული სილიკონი, რობოტიკა და აპარატურა — გახსენით ცალკე გვერდზე.", pt_cap_cta: "არსენალის გახსნა",
    pt_proj_k: "02 // ვენჩურების & IP კატალოგი", pt_proj_t: `${allProjects.length} პროექტი, იდეა & პროტოტიპი`, pt_proj_d: "AgTech, AI ავტომატიზაცია, კომპიუტერული ხედვა, რობოტიკა, მეცნიერება, პლატფორმები და ნეიროტექნოლოგია — გახსენით ცალკე გვერდზე.", pt_proj_cta: "პროექტების გახსნა",
    pt_eng_k: "03–05 // აღსრულება & კაპიტალი", pt_eng_t: "მონეტიზაცია, DeepTech & გზამკვლევი", pt_eng_d: "სწრაფი კომერციული დანერგვები, ფუნდამენტური R&D მონოპოლიები, საინვესტიციო ჰიპოთეზები და 4-ფაზიანი კაპიტალის გზამკვლევი.", pt_eng_cta: "გზამკვლევზე გადასვლა",
    cap_kicker: "01 // FOUNDER ARSENAL",
    cap_title: "18-განზომილებიანი ტექნოლოგიური არსენალი.",
    cap_desc: "ყოვლისმომცველი ინჟინერიული მატრიცა 18 სპეციალიზებულ დომენში: წმინდა მათემატიკა, თეორიული ფიზიკა, LLM აგენტები, ჩაშენებული სილიკონი, კომპიუტერული ხედვა და მეხატრონიკა.",
    cap_banner_title: "აბსტრაქტული მათემატიკური ფორმულირებიდან საველე სილიკონამდე და კომერციულ IP-მდე.",
    cap_banner_sub: "რეალური საწარმოო პროდუქტების, აქტიური კვლევებისა და სამომავლო მონოპოლიური ჰორიზონტების სინთეზი.",
    cap_banner_tag: "18 ძირითადი დომენი · უწყვეტი კომპაუნდინგი",
    cap_trk_all: "ყველა დომენი", cap_trk_found: "∑ მათემატიკა & კვლევა", cap_trk_soft: "✳ AI, ხედვა & პროგრამირება", cap_trk_hard: "⚙ სილიკონი, IoT & რობოტიკა", cap_trk_app: "⬡ 3D, AgriTech & არქიტექტურა",
    cap_search_ph: "მოძებნეთ უნარები (მაგ. YOLO, Lie, ESP32, C++)...", cap_empty: "მითითებული ფილტრით კომპეტენცია ვერ მოიძებნა.", cap_reset: "ფილტრის გასუფთავება", tags_less: "შეკეცვა",
    pr_kicker: "02 // VENTURE & IP PORTFOLIO",
    pr_title: `${allProjects.length} პროექტი, პროტოტიპი & იდეა.`,
    pr_desc: "საინვესტიციოდ სტრუქტურირებული პროექტები, მოქმედი პროტოტიპები და DeepTech კონცეფციები ზუსტი აგროტექნოლოგიიდან და კომპიუტერული ხედვიდან ავტონომიურ AI კომპანიებამდე.",
    pr_search_ph: "მოძებნეთ პროექტი, ტეგი, ტექნოლოგია...",
    cat_all: "ყველა", btn_all_status: "ყველა სტატუსი", btn_act: "აქტიური", btn_pro: "პროტოტიპი", btn_con: "კონცეფცია", btn_rnd: "R&D მიმართულება",
    pr_brief: "სრული დოსიე", pr_live_demo: "ლაივ დემო", pr_open_demo: "დემო", pr_empty: "შედეგები ვერ მოიძებნა. სცადეთ სხვა საკვანძო სიტყვა ან ფილტრი.",
    eng_kicker: "03–05 // EXECUTION & CAPITAL ARCHITECTURE",
    eng_title: "აღსრულების ძრავა, DeepTech მონოპოლია & კაპიტალის გეგმა.",
    eng_desc: "პირადი საინჟინრო შესაძლებლობების ტრანსფორმაცია სწრაფ ფულად ნაკადებად, გრძელვადიან ტექნოლოგიურ ბარიერებად და ვენჩურულ მასშტაბად.",
    fb_badge: "FOUNDER & PRINCIPAL ARCHITECT", fb_loc: "TBILISI & GURIA • GLOBAL DEEP-TECH",
    fb_title: "დამფუძნებლის ხედვა, მიზნები და საინვესტიციო პარტნიორობა",
    fb_desc: `მე ვქმნი სისტემებს იქ, სადაც ფუნდამენტური მათემატიკა ხვდება Physical AI-სა და რეალურ ეკონომიკურ ძალას. ეს პლატფორმა აერთიანებს ჩემს ${allProjects.length} კონცეფციასა და პროტოტიპს — სრულად მზად ინვესტორებთან, პილოტურ პარტნიორებთან და სტრატეგიულ კაპიტალთან სამუშაოდ.`,
    fb_cta: "ინვესტორის ბრიფი & დემო",
    eng_jump_deliv: "სწრაფი დანერგვა", eng_jump_deep: "DeepTech მონოპოლია", eng_jump_opp: "კომერცია & გზამკვლევი",
    dl_kicker: "03 // სწრაფი მონეტიზაცია & დანერგვა", dl_title: "რისი აგება და კომერციალიზაციაა შესაძლებელი დღესვე.",
    dl_desc: "კომერციული და საინჟინრო გადაწყვეტები, რომლებიც მზად არის საპილოტე დანერგვისთვის, B2B კონტრაქტებისთვის ან MVP პროდუქტის შესაქმნელად.",
    dl1_t: "AI პროცესების ავტომატიზაცია", dl1_d: "მორგებული n8n და LangGraph მილსადენები მომხმარებელთა მართვის, ვიზიტების ორგანიზების, დოკუმენტების კლასიფიკაციისა და CRM ინტეგრაციისთვის.",
    dl2_t: "კომპიუტერული ხედვის ანალიტიკა", dl2_d: "YOLOv8/v11 რეალურ დროში ხედვა პარკირების მონიტორინგისთვის, ვიზიტორთა ნაკადის აღრიცხვისთვის, მოძრაობის ანალიზისა და ვიდეონაკადიდან ხარისხის კონტროლისთვის.",
    dl3_t: "ჩაშენებული IoT მონიტორინგი", dl3_d: "ESP32 და STM32 სენსორული აპარატურა, ადგილობრივი Wi-Fi მართვის პანელები, LoRaWAN უსადენო ტელემეტრია, მზის კვება და ინდუსტრიული შეტყობინების კონტროლერები.",
    dl4_t: "Full-Stack მართვის პანელები", dl4_d: "სწრაფი და რესპონსიული Next.js, React და Node.js ბიზნეს პორტალები, ტელემეტრიის ვიზუალიზაციის კონსოლები, Supabase მონაცემთა ბაზები, Docker და PWA აპლიკაციები.",
    dl5_t: "სამეცნიერო გამოთვლები", dl5_d: "რიცხვითი მოდელირება, რუნგე-კუტას მეთოდით ODE/PDE სიმულაციები, ტრაექტორიების გათვლა, ოპტიმიზაციის ალგორითმები და ინტერაქტიული ფიზიკური ვიზუალიზაციები.",
    dl6_t: "პროტოტიპების ინჟინერია", dl6_d: "პროდუქტის იდეის გარდაქმნა ფიზიკურ პროტოტიპად: კომპონენტების სპეციფიკაცია (BOM), CAD მოდელირება, 3D ბეჭდვა, სენსორ-აქტუატორების ინტეგრაცია და GITA საგრანტო დოსიეები.",
    dp_kicker: "04 // ინტელექტუალური მონოპოლია & ჰორიზონტები", dp_title: "DeepTech საინჟინრო ბარიერები (Moats).",
    dp_desc: "კომპლექსური საინჟინრო მიმართულებები, რომლებიც ქმნიან მაღალბარიერიან, ინტელექტუალურ საკუთრებაზე დაფუძნებულ მონოპოლიებს.",
    dp1_t: "ციკლოიდური & ჰარმონიული რედუქტორები", dp1_d: "უკუდარტყმის გარეშე მომუშავე რობოტული რედუქტორები, სიმძლავრის სიმკვრივის ოპტიმიზაცია, შექცეული კინემატიკა და ძრავების ზუსტი მართვა.",
    dp2_d: "ვიზუალური SLAM, LiDAR რუკები, კალმანის გაფართოებული ფილტრაცია (EKF) და აგრარულ რიგებში ავტონომიური ნავიგაცია.",
    dp3_t: "ავტონომიური დრონების გუნდი (Swarm)", dp3_d: "PX4/ArduPilot ინტეგრაცია, დაბრკოლებების ვიზუალური არიდება, რელიეფის ავტონომიური მიყოლა და მულტისპექტრული გადაღება.",
    dp4_t: "მიკროსქემები & BMS კვების მართვა", dp4_d: "საკუთარი PCB პროექტირება, მზის MPPT ბატარეის მართვა, ენერგიის ულტრადაბალი მოხმარება და ინდუსტრიული EMC დაცვა.",
    dp5_t: "Gaussian Splatting & 4D ტყუპები", dp5_d: "Structure from Motion, 3D Gaussian Splatting, წერტილოვანი ღრუბლების დამუშავება და სასოფლო-სამეურნეო 4D დროითი მოდელირება.",
    dp6_t: "EEG სიგნალების დამუშავება & BCI", dp6_d: "ტვინის ტალღების ტელემეტრიის FFT სპექტრული ანალიზი, ყურადღების კონცენტრაციის კლასიფიკაცია და ნეირო-აპარატურული უკუკავშირი.",
    dp7_t: "ინდუსტრიული LoRaWAN Mesh ქსელები", dp7_d: "პროგრამული უზრუნველყოფის დისტანციური განახლება (OTA), დეცენტრალიზებული რადიოქსელები და მონაცემთა უდანაკარგო ტელემეტრია.",
    dp8_t: "თეორიული ფიზიკა & მათემატიკა", dp8_d: "ლის ჯგუფების წარმოდგენები, ერგოდიული თეორია, ტენზორული აღრიცხვა, არაწრფივი ფაზური სივრცე და კვანტური გამოთვლითი ლოგიკა.",
    op_kicker: "05 // ვენჩურული შესაძლებლობები & კაპიტალის გეგმა", op_title: "კომერციული მიმართულებები & ზრდის ტრაექტორია.",
    op_desc: "ფოკუსირება მაღალი უკუგების B2B ამოცანებზე, რომელთაც ჰყავთ მკაფიო შემკვეთი, განმეორებადი SaaS/აპარატურული შემოსავალი და გლობალური მასშტაბის პოტენციალი.",
    op1_t: "ვერტიკალური AI ავტომატიზაცია", op1_d: "კონკრეტულ სფეროზე მორგებული AI აგენტები სამედიცინო კლინიკებისა და იურიდიული კომპანიებისთვის: ჯავშნები, პირველადი ტრიაჟი და გაუქმებული ვიზიტების აღდგენა.", op_tag_ret: "ყოველთვიური მომსახურება",
    op2_t: "ჭკვიანი ობიექტების მონიტორინგი", op2_d: "სენსორებისა და კამერების პაკეტი დარბაზებისთვის, საწყობებისა და საწარმოებისთვის: გარემო პარამეტრების ზღვრული კონტროლი და დატვირთვის მონიტორინგი.", op_tag_pilot: "B2B პილოტი",
    op3_t: "ზუსტი მევენახეობის პილოტები", op3_d: "მაღალი ღირებულების სერვისი ვენახებისთვის: ფოთლის ტენიანობის აღრიცხვა და დაავადებათა რისკის პროგნოზირება ქიმიური შეწამვლის ხარჯების შესამცირებად.",
    op4_t: "საინჟინრო ამოცანების გადაჭრა", op4_d: "კონკრეტული ტექნიკური ბლოკერების სწრაფი აღმოფხვრა კონტრაქტით: Python ავტომატიზაცია, აპარატურული პროტოტიპების გამართვა და სამეცნიერო სკრიპტები.", op_tag_fixed: "ფიქსირებული მოცულობა", op_tag_rapid: "სწრაფი შესრულება",
    op5_t: "პრემიუმ ფიტნეს ინტელექტი", op5_d: "დარბაზის დაკავებულობის ანალიზი კომპიუტერული ხედვით, ვარჯიშის ტექნიკის შეფასება და ტრენაჟორების ცვეთის მონიტორინგი პრემიუმ კლუბებისთვის.",
    op6_t: "მათემატიკური კვლევის ხელსაწყოები", op6_d: "AI კვლევითი ასისტენტი, რომელიც აინდექსებს 4,000+ სამეცნიერო ნაშრომს, გამოყოფს ღია პრობლემებს და ეხმარება სიმბოლურ ვერიფიკაციაში მათემატიკოსთან ერთად.", op_tag_sym: "სიმბოლური ვერიფიკაცია",
    rm_kicker: "CAPITAL TRAJECTORY // PHASE 01 → PHASE 04",
    rm_title: "ვენჩურული აღსრულების გზამკვლევი",
    rm1_st: "შესრულებული", rm1_t: "01 // ბირთვი & პროტოტიპები", rm1_d: `18 დომენის ინტეგრაცია, 4,000+ მათემატიკური კორპუსი და ${allProjects.length} პროექტის ტექნიკური არქიტექტურა.`,
    rm2_st: "აქტიური ფაზა", rm2_t: "02 // Pre-Seed & პილოტები", rm2_d: "VINE MIND, SmartPlay AI და ვერტიკალური AI აგენტების კომერციული პილოტები + პირველი B2B შემოსავლები.",
    rm3_st: "2027 H1", rm3_t: "03 // აპარატურული & SaaS მასშტაბი", rm3_d: "საპატენტო IP-ის დაცვა, Edge სილიკონის სერიული წარმოება და საერთაშორისო ლიცენზირება.",
    rm4_st: "HORIZON", rm4_t: "04 // კატეგორიის დომინაცია", rm4_d: "ავტონომიური Physical AI ინფრასტრუქტურის სტანდარტი და ექსპონენციალური ვენჩურული კაპიტალიზაცია.",
    ft_loc: "თბილისი & გურია, საქართველო // მზად ვართ საინვესტიციო & ტექნიკური პარტნიორობისთვის",
    ft_copy: "© 2026 π × ARCHITECT // ფიზიკური AI • ჩაშენებული სილიკონი • გამოყენებითი მათემატიკა",
    mod_stack_lbl: "ტექნოლოგიური სტეკი & საკვანძო სიტყვები:", mod_detail_lbl: "დეტალური აღწერა", mod_prev: "წინა", mod_next: "შემდეგი", mod_btn_demo: "დემოს ნახვა", mod_btn_gen_demo: "AI დემოს გენერაცია",
    inv_badge: "INVESTOR BRIEF // DIRECT ACCESS",
    inv_title: "საინვესტიციო პრეზენტაცია & პარტნიორობა",
    inv_summary: "მზად არის პერსონალური დემონსტრაციისთვის, სრული Pitch Deck-ის განსახილველად და ადრეული სტადიის სტრატეგიული კაპიტალის მოსაზიდად.",
    inv_r1_k: "პორტფოლიოს მოცულობა", inv_r1_v: `${allProjects.length} პროექტი • 7 ვერტიკალი • 18 დომენი`,
    inv_r2_k: "საინვესტიციო ფოკუსი", inv_r2_v: "PRE-SEED / DEEP-TECH R&D & PILOTS",
    inv_r3_k: "პირდაპირი კავშირი",
    inv_btn_proj: "პროექტების დათვალიერება", inv_btn_copy: "კონტაქტის კოპირება", inv_copied: "დაკოპირდა!"
  },
  en: {
    brand_sub: "Personal R&D Lab • Venture Showcase",
    nav_home: "Thesis", nav_cap: "Tech Arsenal", nav_proj: "Ventures & IP", nav_eng: "Roadmap",
    nav_deliv: "Delivery", nav_deep: "DeepTech Moats", nav_opp: "Capital & ROI",
    hero_eyebrow: "FOUNDER SHOWCASE • DEEP-TECH IP •",
    hero_title: '<span>One Small Shift </span><span></span><span class="gold-gradient hero-line-accent">Changes the Whole Road</span><span class="gold-gradient"></span>',
    hero_desc: `My personal R&D engine, ${allProjects.length} deep-tech systems, and moonshot concepts — built from first principles to command physical reality, automate complexity, and generate exponential venture scale.`,
    hero_btn_proj: `Ventures & Projects (${allProjects.length})`,
    hero_btn_caps: "Tech Arsenal (18)",
    hero_btn_contact: "Investor Brief",
    m1_lbl: "Deep-Tech Domains", m2_lbl: "Projects, Ideas & IP", m3_lbl: "Indexed Math Texts", m4_lbl: "Zero-to-One Venture Moat",
    sim_pause: "Pause", sim_resume: "Resume", sim_reset: "Reset", sim_cam: "Reset 3D View",
    pil_kicker: "00 // FOUNDER MANIFESTO & UNFAIR MOAT",
    pil_title: "From Chaos to Category Monopoly: How 0.01 Precision Splits the Future.",
    pil_desc: "Watch the simulation above: a 0.01 radian shift spawns an entirely divergent universe. That exact sensitivity is how first-principles mathematical rigor compounds into unreplicable venture equity.",
    pil1_t: "Unreplicable Mathematical Moat", pil1_d: "Lie algebras, Lagrangian mechanics, nonlinear dynamics, and a 4,000+ indexed math corpus — proprietary depth thin AI wrappers can never replicate.",
    pil2_t: "Autonomous Agent Swarms & Vision", pil2_d: "Self-evolving multi-agent engines (LangGraph / Hermes / Agent Zero) paired with edge YOLOv8/v11 perception generating compounding enterprise value.",
    pil3_t: "Intelligence Commanding Matter", pil3_d: "ESP32/STM32 silicon, LoRa field grids, zero-backlash cycloidal drives, PX4 UAVs, and Brain-Computer Interface (BCI) hardware.",
    pil4_t: "Exponential Venture Execution", pil4_d: "Every R&D breakthrough—from 4D digital twins to autonomous agriculture—is architected for high-margin B2B licensing and venture scale.",
    fl_kicker: "00 // FLAGSHIP VENTURE THESES",
    fl_title: "Flagship Initiatives Ready for Venture Scale.",
    fl_desc: `Curated flagship systems from my ${allProjects.length}-project portfolio. Click any card to inspect its full technical dossier.`,
    fl1_badge: "Active Flagship", fl1_t: "VINE MIND — Sovereign 4D Terroir Intelligence", fl1_d: "A vintage dies 72 hours before a human eye spots a lesion: 20-year heritage Chkhaveri (~10,000 vines) × 4D nervous system & NFC bottle passports.",
    fl2_badge: "DeepTech R&D", fl2_t: "Autonomous AI Company (Agent Swarm)", fl2_d: "Coordinated Scout, Scientist, Builder, and Verifier swarms discovering niches, scaffolding prototypes, and executing sales loops.",
    fl3_badge: "Scientific Core", fl3_t: "Mathematical AI Research Lab", fl3_d: "Symbolic-vector corpus of ~4,000 mathematics books and papers designed to surface open theorems and verify proofs.",
    fl4_badge: "Social Impact", fl4_t: "SmartPlay AI — Privacy-First Safety", fl4_d: "Edge AI safety platform for schools and playgrounds detecting hazards and conflicts without raw video leaving the device.",
    fl_open: "Open Dossier",
    pt_kicker: "00 // Architectural Index", pt_title: "Core Architecture & Dedicated Venture Tracks.",
    pt_cap_k: "01 // Founder Arsenal", pt_cap_t: "18 Multidisciplinary Domains", pt_cap_d: "Pure mathematics, theoretical physics, AI/ML architectures, computer vision, embedded silicon, robotics, and hardware — open dedicated page.", pt_cap_cta: "Explore Arsenal",
    pt_proj_k: "02 // Venture & IP Catalog", pt_proj_t: `${allProjects.length} Projects, Ideas & Prototypes`, pt_proj_d: "AgTech, AI automation, computer vision, robotics, science, platforms, and neurotechnology — open dedicated page.", pt_proj_cta: "Open Portfolio",
    pt_eng_k: "03–05 // Execution & Capital", pt_eng_t: "Monetization, DeepTech & Roadmap", pt_eng_d: "Immediate B2B cashflow engines, defensible DeepTech R&D moats, commercial pathways, and the 4-phase capital roadmap.", pt_eng_cta: "Open Roadmap",
    cap_kicker: "01 // FOUNDER ARSENAL",
    cap_title: "18-Dimensional Deep-Tech Arsenal.",
    cap_desc: "A comprehensive engineering matrix spanning pure mathematics, theoretical physics, autonomous agent swarms, embedded silicon, computer vision, and mechatronics.",
    cap_banner_title: "From Abstract Mathematical Formulation to Field Silicon & Commercial IP.",
    cap_banner_sub: "Synthesizing deployed production systems, active R&D breakthroughs, and high-moat frontier horizons.",
    cap_banner_tag: "18 Master Domains · Compounding Advantage",
    cap_trk_all: "All Domains", cap_trk_found: "∑ Math & Frontier", cap_trk_soft: "✳ AI, Vision & Code", cap_trk_hard: "⚙ Silicon, IoT & Robotics", cap_trk_app: "⬡ 3D, AgriTech & Strategy",
    cap_search_ph: "Search skills (e.g. YOLO, Lie, ESP32, C++)...", cap_empty: "No capabilities matched your current filter.", cap_reset: "Reset Filters", tags_less: "Collapse",
    pr_kicker: "02 // VENTURE & IP PORTFOLIO",
    pr_title: `${allProjects.length} Ventures, Prototypes & Ideas.`,
    pr_desc: "Investor-structured initiatives, active prototypes, and DeepTech concepts spanning precision agriculture, computer vision, multi-agent AI companies, and neurotechnology.",
    pr_search_ph: "Search projects, tags, hardware...",
    cat_all: "All", btn_all_status: "All Statuses", btn_act: "Active", btn_pro: "Prototype", btn_con: "Concept", btn_rnd: "R&D Direction",
    pr_brief: "Full Dossier", pr_live_demo: "Live Demo", pr_open_demo: "Demo", pr_empty: "No matching projects found. Try clearing filters or searching another term.",
    eng_kicker: "03–05 // EXECUTION & CAPITAL ARCHITECTURE",
    eng_title: "Execution Engine, DeepTech Moats & Venture Monetization.",
    eng_desc: "Converting multidisciplinary deep-tech capabilities into immediate B2B cashflow, unreplicable intellectual property, and venture-scale upside.",
    fb_badge: "FOUNDER & PRINCIPAL ARCHITECT", fb_loc: "TBILISI & GURIA • GLOBAL DEEP-TECH",
    fb_title: "Founder Vision, Goals & Strategic Capital Partnership",
    fb_desc: `I engineer systems where foundational mathematics meets Physical AI and real economic leverage. This platform unifies all ${allProjects.length} of my ventures, prototypes, and moonshots—ready for visionary investors and design partners.`,
    fb_cta: "Investor Brief & Demo",
    eng_jump_deliv: "Immediate Delivery", eng_jump_deep: "DeepTech Moats", eng_jump_opp: "Capital & Roadmap",
    dl_kicker: "03 // Immediate Cashflow & Delivery", dl_title: "What Can Be Built & Monetized Today.",
    dl_desc: "Commercial and engineering capabilities ready to be scoped into pilot deployments, B2B contracts, or minimum viable products.",
    dl1_t: "AI Workflow Automation", dl1_d: "Custom n8n and LangGraph pipelines for lead enrichment, appointment triage, document classification, CRM synchronization, and human-in-the-loop copilot agents.",
    dl2_t: "Computer Vision Analytics", dl2_d: "YOLOv8/v11 real-time edge vision for camera-based parking occupancy, foot-traffic analytics, pose estimation, and visual quality inspection from video streams.",
    dl3_t: "Embedded IoT Monitoring", dl3_d: "Custom ESP32 and STM32 sensor hardware, Wi-Fi AP dashboards, LoRaWAN wireless telemetry, solar power harvesting, and industrial alert controllers.",
    dl4_t: "Full-Stack Dashboards", dl4_d: "Responsive Next.js, React, and Node.js business portals, telemetry visualization consoles, Supabase backends, Docker containers, and PWAs.",
    dl5_t: "Scientific Computation", dl5_d: "Numerical modeling, Runge-Kutta ODE/PDE simulations, trajectory calculations, optimization algorithms, and interactive physics visualizations.",
    dl6_t: "Prototype Engineering", dl6_d: "Turning product concepts into physical prototypes: bill of materials (BOM), CAD modeling, 3D printing, sensor-actuator integration, and GITA grant dossiers.",
    dp_kicker: "04 // Intellectual Monopoly & Moats", dp_title: "DeepTech Engineering Barriers (Moats).",
    dp_desc: "Complex engineering pathways building defensible intellectual property and high-barrier industrial monopolies.",
    dp1_t: "Cycloidal & Harmonic Drives", dp1_d: "Zero-backlash robotic gearboxes, torque density optimization, inverse kinematics, and closed-loop motor drivers.",
    dp2_d: "Visual SLAM, LiDAR mapping, Extended Kalman Filtering sensor fusion, and autonomous agricultural row navigation.",
    dp3_t: "Autonomous UAV Swarms", dp3_d: "PX4/ArduPilot custom integration, visual obstacle avoidance, autonomous terrain following, and multispectral survey.",
    dp4_t: "Custom Silicon & Power BMS", dp4_d: "Custom PCB routing, solar MPPT battery management, low-power sleep modes, and industrial EMC robustness.",
    dp5_t: "Gaussian Splatting & 4D Twins", dp5_d: "Structure from Motion, 3D Gaussian Splatting, dense point cloud decimation, and temporal agricultural 4D modeling.",
    dp6_t: "EEG Signal Processing & BCI", dp6_d: "FFT spectrum analysis of raw brainwave telemetry, attention state classification, and neural-hardware feedback.",
    dp7_t: "Industrial LoRaWAN Mesh", dp7_d: "Over-the-air firmware updates (OTA), multi-hop decentralized radio mesh networks, and zero-loss packet telemetry.",
    dp8_t: "Theoretical Physics & Math", dp8_d: "Lie group representations, ergodic theory, tensor calculus, nonlinear phase space, and quantum computational gates.",
    op_kicker: "05 // Venture Opportunities & Capital Plan", op_title: "Commercial Pathways & Growth Trajectory.",
    op_desc: "Targeting high-margin B2B problems with clear buyers, fast proof-of-value, recurring software-hardware revenue, and global venture scale.",
    op1_t: "Vertical AI Automation", op1_d: "Deploy narrow AI agents for medical clinics or law firms handling booking, intake triage, and cancellation recovery. Sold as setup + monthly retainer.", op_tag_ret: "Retainer",
    op2_t: "Smart Facility Monitoring", op2_d: "Sensor & camera occupancy bundles for gyms, storage facilities, or small factories monitoring environmental thresholds and utilization rates.", op_tag_pilot: "B2B Pilot",
    op3_t: "Precision Viticulture Pilots", op3_d: "Commercialize a single high-value vineyard alert: microclimate leaf-wetness logging and pathogen risk scoring to reduce chemical spraying costs.",
    op4_t: "Engineering Problem Solving", op4_d: "High-speed contract delivery for fixed-scope technical blockers: Python automation, hardware prototype debugging, and scientific scripts.", op_tag_fixed: "Fixed Scope", op_tag_rapid: "Rapid Turnaround",
    op5_t: "Premium Gym Intelligence", op5_d: "Demonstrating computer vision occupancy, pose analysis, and equipment wear telemetry for boutique fitness clubs.",
    op6_t: "Mathematical Research Tooling", op6_d: "An AI research assistant that indexes 4,000+ papers, extracts open problems, and assists symbolic verification with a human mathematician.", op_tag_sym: "Symbolic Verification",
    rm_kicker: "CAPITAL TRAJECTORY // PHASE 01 → PHASE 04",
    rm_title: "Venture Execution Roadmap",
    rm1_st: "COMPLETED", rm1_t: "01 // Core & Prototypes", rm1_d: `Integration of 18 domains, 4,000+ math corpus, and technical architecture across ${allProjects.length} projects.`,
    rm2_st: "ACTIVE NOW", rm2_t: "02 // Pre-Seed & Pilots", rm2_d: "Commercial pilots for VINE MIND, SmartPlay AI, and vertical AI agents generating initial B2B revenue.",
    rm3_st: "2027 H1", rm3_t: "03 // Hardware & SaaS Scale", rm3_d: "Patentable IP lock, edge silicon manufacturing rollout, and international enterprise licensing.",
    rm4_st: "HORIZON", rm4_t: "04 // Category Dominance", rm4_d: "Autonomous Physical AI infrastructure standard and exponential venture capitalization.",
    ft_loc: "Tbilisi & Guria, Georgia // Open to Strategic Capital & Technical Partnerships",
    ft_copy: "© 2026 π × ARCHITECT // Physical AI • Embedded Silicon • Applied Mathematics",
    mod_stack_lbl: "Technical Stack & Keywords:", mod_detail_lbl: "Detailed Architecture & Notes", mod_prev: "Prev", mod_next: "Next", mod_btn_demo: "See Demo", mod_btn_gen_demo: "Generate Demo (AI)",
    inv_badge: "INVESTOR BRIEF // DIRECT ACCESS",
    inv_title: "Strategic Capital & Live Demo",
    inv_summary: "Available for live interactive walkthroughs, full Pitch Deck review, and early-stage venture capital partnerships.",
    inv_r1_k: "PORTFOLIO SCOPE", inv_r1_v: `${allProjects.length} Projects • 7 Verticals • 18 Domains`,
    inv_r2_k: "ROUND FOCUS", inv_r2_v: "PRE-SEED / DEEP-TECH R&D & PILOTS",
    inv_r3_k: "DIRECT CHANNEL",
    inv_btn_proj: "Browse Portfolio", inv_btn_copy: "Copy Contact Email", inv_copied: "Copied!"
  }
};
// __LUXURY_I18N_MERGED__
Object.assign(i18n.ge, { deal_buyer: "მყიდველი", deal_ticket: "ფასი", deal_moat: "Moat", pr_flagship: "ფლაგმანი", mod_copy_brief: "ბრიფის კოპირება", mod_copied_brief: "დაკოპირდა!" });
Object.assign(i18n.en, { deal_buyer: "Buyer", deal_ticket: "Ticket", deal_moat: "Moat", pr_flagship: "Flagship", mod_copy_brief: "Copy Brief", mod_copied_brief: "Copied!" });

// __LUXURY_I18N_POLISH_V2__
Object.assign(i18n.ge, { deal_buyer: "მყიდველი", deal_ticket: "ფასი", deal_moat: "უპირატესობა", pr_flagship: "ფლაგმანი", btn_flagship: "★ ფლაგმანები", pr_brief: "სრული დოსიე", pr_brief_flagship: "ბიზნეს-დოსიე", mod_copy_brief: "ბრიფის კოპირება", mod_copied_brief: "დაკოპირდა!", mod_request_pilot: "პილოტის მოთხოვნა" });
Object.assign(i18n.en, { deal_buyer: "Buyer", deal_ticket: "Ticket", deal_moat: "Moat", pr_flagship: "Flagship", btn_flagship: "★ Flagships", pr_brief: "Full Dossier", pr_brief_flagship: "Deal Dossier", mod_copy_brief: "Copy Brief", mod_copied_brief: "Copied!", mod_request_pilot: "Request Pilot" });


let currentLang = 'ge';
let currentView = 'home';
let activeCapTrack = 'all';
let capQuery = '';
const expandedSkillCards = new Set();
let activeProjCat = 'all';
let activeProjStatus = 'all';
let projQuery = '';
let filteredProjectIds = allProjects.map(p => p.id);
let currentOpenProjectId = null;
let chaosController = null;
let bgController = null;
/* === PERF_JS_APPLIED === */
const dirtyViews = { capabilities: true, projects: true };

function buildProjImgAttrs(url, idx) {
  const prio = idx < 6 ? '' : ' fetchpriority="low"';
  if (!url || !url.includes('images.unsplash.com')) {
    return `src="${escapeHtmlAttr(url)}"${prio}`;
  }
  const w600 = url.replace('w=1400', 'w=600').replace('fm=jpg', 'fm=webp');
  const w960 = url.replace('w=1400', 'w=960').replace('fm=jpg', 'fm=webp');
  return `src="${escapeHtmlAttr(w600)}" srcset="${escapeHtmlAttr(w600)} 600w, ${escapeHtmlAttr(w960)} 960w" sizes="(max-width: 720px) 92vw, 320px"${prio}`;
}

function safeGet(k) { try { return localStorage.getItem(k); } catch (_) { return null; } }
function safeSet(k, v) { try { localStorage.setItem(k, v); } catch (_) {} }

/* === PIN_GUARD_START === */
const ARCHITECT_PIN_SHA256 = 'c5b389beb081fe1e43ae92e895deca086b4eed5cf9efc7b78eebbbc9dc75c3f0';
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
/* === PIN_GUARD_END === */

/* === THEME_SUITE_START === */
const THEME_PRESETS = {
  botanical:      { polarity: 'light', label: { ge: 'Botanical', en: 'Botanical' },       meta: '#eaefe9', defaultStyle: 'left-bleed',   icon: 'fa-solid fa-leaf' },
  champagne:      { polarity: 'light', label: { ge: 'Champagne', en: 'Champagne' },       meta: '#f8efe4', defaultStyle: 'corner-inset', icon: 'fa-solid fa-crown' },
  glacier:        { polarity: 'light', label: { ge: 'Arctic Glass', en: 'Arctic Glass' }, meta: '#edf3f8', defaultStyle: 'right-inset',  icon: 'fa-regular fa-snowflake' },
  obsidian:       { polarity: 'dark',  label: { ge: 'Obsidian', en: 'Obsidian' },         meta: '#06080e', defaultStyle: 'left-bleed',   icon: 'fa-solid fa-sun' },
  'emerald-noir': { polarity: 'dark',  label: { ge: 'Emerald Noir', en: 'Emerald Noir' }, meta: '#070b09', defaultStyle: 'left-bleed',   icon: 'fa-solid fa-gem' },
  'arctic-noir':  { polarity: 'dark',  label: { ge: 'Arctic Noir', en: 'Arctic Noir' },   meta: '#050b14', defaultStyle: 'right-inset',  icon: 'fa-solid fa-moon' }
};

const THEME_MENU_I18N = {
  ge: {
    tm_light_lbl: 'ნათელი თემები · LIGHT',
    tm_dark_lbl: 'მუქი თემები · DARK',
    tm_style_lbl: 'ბარათების სტილი · STYLE MODE',
    tm_botanical_sub: 'ალპური ზურმუხტი & ოქრო',
    tm_champagne_sub: 'აბრეშუმის ბრინჯაო & კრემი',
    tm_glacier_sub: 'მინისებრი პრემიუმი & ციანი',
    tm_obsidian_sub: 'ორიგინალი ლაქშერი ოქრო',
    tm_emnoir_sub: '24K ღამის ზურმუხტი',
    tm_arcnoir_sub: 'მუქი კრიო-მინა & ფირუზი',
    tm_st_left: 'მარცხნივ · Bleed',
    tm_st_right: 'მარჯვნივ · Inset',
    tm_st_corner: 'კუთხე · Grand'
  },
  en: {
    tm_light_lbl: 'LIGHT THEMES · 3',
    tm_dark_lbl: 'DARK THEMES · 3',
    tm_style_lbl: 'CARD LAYOUT · STYLE MODE',
    tm_botanical_sub: 'Alpine Emerald & Gold',
    tm_champagne_sub: 'Silk Bronze & Cream',
    tm_glacier_sub: 'Frosted Glass & Cyan',
    tm_obsidian_sub: 'Signature Obsidian Gold',
    tm_emnoir_sub: '24K Nocturnal Emerald',
    tm_arcnoir_sub: 'Cryo Smoked Glass',
    tm_st_left: 'Left · Bleed',
    tm_st_right: 'Right · Inset',
    tm_st_corner: 'Corner · Grand'
  }
};

const PROJECT_MEDIA_MAP = {
  "01": {
    "img": "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?fm=jpg&q=80&w=1400&auto=format&fit=crop",
    "cap": "SOVEREIGN RADAR · WORKER / VERIFIER"
  },
  "02": {
    "img": "https://images.unsplash.com/photo-1551434678-e076c223a692?fm=jpg&q=80&w=1400&auto=format&fit=crop",
    "cap": "60S DEMO ENGINE · ENTERPRISE"
  },
  "03": {
    "img": "https://images.unsplash.com/photo-1758685734226-e5a8327bf502?fm=jpg&q=80&w=1400&auto=format&fit=crop",
    "cap": "4,000-TEXT CORPUS · WOLFRAM"
  },
  "04": {
    "img": "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?fm=jpg&q=80&w=1400&auto=format&fit=crop",
    "cap": "LANGGRAPH · APPROVAL GATES"
  },
  "05": {
    "img": "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?fm=jpg&q=80&w=1400&auto=format&fit=crop",
    "cap": "WHATSAPP API · 24/7 CONCIERGE"
  },
  "06": {
    "img": "https://images.unsplash.com/photo-1760140014362-8f522354ae54?fm=jpg&q=80&w=1400&auto=format&fit=crop",
    "cap": "4D TWIN · GURIA MICROCLIMATE"
  },
  "07": {
    "img": "https://images.unsplash.com/photo-1775153014252-5166948187a6?fm=jpg&q=80&w=1400&auto=format&fit=crop",
    "cap": "12 SOLAR NODES · FIELDGRID MESH"
  },
  "10": {
    "img": "https://images.unsplash.com/photo-1640955785023-1854685dae05?fm=jpg&q=80&w=1400&auto=format&fit=crop",
    "cap": "10-CH PCB · CELLULAR FAILSAFE"
  },
  "11": {
    "img": "https://images.unsplash.com/photo-1728486144678-95cb7c5f7463?fm=jpg&q=80&w=1400&auto=format&fit=crop",
    "cap": "POSE VISION · ZERO-FACE EDGE"
  },
  "12": {
    "img": "https://images.unsplash.com/photo-1514041181368-bca62cceffcd?fm=jpg&q=80&w=1400&auto=format&fit=crop",
    "cap": "RTSP OCCUPANCY · ZERO RETROFIT"
  },
  "13": {
    "img": "https://images.unsplash.com/photo-1453728013993-6d66e9c9123a?fm=jpg&q=80&w=1400&auto=format&fit=crop",
    "cap": "SUB-15MS · TENSORRT TRACKING"
  },
  "14": {
    "img": "https://images.unsplash.com/photo-1695654403915-875c83caf3a2?fm=jpg&q=80&w=1400&auto=format&fit=crop",
    "cap": "LAST-MILE · RURAL DISPATCH"
  },
  "15": {
    "img": "https://images.unsplash.com/photo-1549294413-26f19527c928?fm=jpg&q=80&w=1400&auto=format&fit=crop",
    "cap": "MATCHDAY PWA · GATE TELEMETRY"
  },
  "16": {
    "img": "https://images.unsplash.com/photo-1786575508523-16d8804f598a?fm=jpg&q=80&w=1400&auto=format&fit=crop",
    "cap": "GEORGIAN VOICE · GPS ROUTES"
  },
  "17": {
    "img": "https://images.unsplash.com/photo-1761078658542-ee5754031a85?fm=jpg&q=80&w=1400&auto=format&fit=crop",
    "cap": "6-AXIS BARISTA · KINETIC KIOSK"
  },
  "18": {
    "img": "https://images.unsplash.com/photo-1524676347681-e677a364744f?fm=jpg&q=80&w=1400&auto=format&fit=crop",
    "cap": "UAV SFM · SUB-CM DSM / DTM"
  },
  "19": {
    "img": "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?fm=jpg&q=80&w=1400&auto=format&fit=crop",
    "cap": "ZERO-BACKLASH · CUSTOM CAD"
  },
  "20": {
    "img": "https://images.unsplash.com/photo-1512950050685-b1d4ae63d2df?fm=jpg&q=80&w=1400&auto=format&fit=crop",
    "cap": "13.8B YEARS · WEBGL HOROLOGY"
  },
  "21": {
    "img": "https://images.unsplash.com/photo-1754304342349-ac409efb67c7?fm=jpg&q=80&w=1400&auto=format&fit=crop",
    "cap": "RUNGE-KUTTA · FRACTAL PHASE"
  },
  "22": {
    "img": "https://images.unsplash.com/photo-1523712999610-f77fbcfc3843?fm=jpg&q=80&w=1400&auto=format&fit=crop",
    "cap": "ZERO-SIGNAL · BIO TELEMETRY"
  },
  "24": {
    "img": "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?fm=jpg&q=80&w=1400&auto=format&fit=crop",
    "cap": "ALPINE GUIDE · CHALET MARKET"
  },
  "26": {
    "img": "https://images.unsplash.com/photo-1622548066678-a25ead9d3849?fm=jpg&q=80&w=1400&auto=format&fit=crop",
    "cap": "CLOSED-LOOP · PH / EC AUTOPILOT"
  },
  "28": {
    "img": "https://images.unsplash.com/photo-1508444845599-5c89863b1c44?fm=jpg&q=80&w=1400&auto=format&fit=crop",
    "cap": "CARBON AIRFRAME · PX4 / RF"
  },
  "29": {
    "img": "https://images.unsplash.com/photo-1546552768-9e3a94b38a59?fm=jpg&q=80&w=1400&auto=format&fit=crop",
    "cap": "MODULAR I2C · WEBUSB LAB"
  },
  "30": {
    "img": "https://images.unsplash.com/photo-1709651669999-57741c9bf085?fm=jpg&q=80&w=1400&auto=format&fit=crop",
    "cap": "ALPHA / THETA · FFT NEURO"
  },
  "31": {
    "img": "https://images.unsplash.com/photo-1756083895945-a37995995b2a?fm=jpg&q=80&w=1400&auto=format&fit=crop",
    "cap": "PREDICTIVE CODING · SPIKE IP"
  },
  "32": {
    "img": "https://images.unsplash.com/photo-1758685733737-71f8945decf1?fm=jpg&q=80&w=1400&auto=format&fit=crop",
    "cap": "GRAPH INVARIANTS · FORMAL SEARCH"
  },
  "33": {
    "img": "https://images.unsplash.com/photo-1543872084-c7bd3822856f?fm=jpg&q=80&w=1400&auto=format&fit=crop",
    "cap": "HOOK GENOME · 15-CHANNEL SWARM"
  },
  "35": {
    "img": "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?fm=jpg&q=80&w=1400&auto=format&fit=crop",
    "cap": "UNREAL / UNITY · SMART-CITY"
  },
  "37": {
    "img": "https://images.unsplash.com/photo-1581092800573-6afa755dcdc7?fm=jpg&q=80&w=1400&auto=format&fit=crop",
    "cap": "SUB-100MS · OFFLINE EDGE"
  },
  "39": {
    "img": "https://images.unsplash.com/photo-1774291635000-bb3767455fed?fm=jpg&q=80&w=1400&auto=format&fit=crop",
    "cap": "RTK-GPS · AUTO-STEER PID"
  },
  "40": {
    "img": "https://images.unsplash.com/photo-1560185007-c5ca9d2c014d?fm=jpg&q=80&w=1400&auto=format&fit=crop",
    "cap": "AIR-GAPPED · LOCAL LLM HOME"
  },
  "41": {
    "img": "https://images.unsplash.com/photo-1759509295194-e85b92b24e15?fm=jpg&q=80&w=1400&auto=format&fit=crop",
    "cap": "4-METHOD · STRAWBERRY LIVING LAB"
  },
  "42": {
    "img": "https://images.unsplash.com/photo-1594002348772-bc0cb57ade8b?fm=jpg&q=80&w=1400&auto=format&fit=crop",
    "cap": "SPECTRAL QA · RIPENESS VISION"
  },
  "43": {
    "img": "https://images.unsplash.com/photo-1775416175335-d9bc2fe6adcd?fm=jpg&q=80&w=1400&auto=format&fit=crop",
    "cap": "LEAF WETNESS · DISEASE RADAR"
  },
  "44": {
    "img": "https://images.unsplash.com/photo-1781371002846-cf105a5c678b?fm=jpg&q=80&w=1400&auto=format&fit=crop",
    "cap": "GREENHOUSE AISLE · NAV2 SCOUT"
  },
  "45": {
    "img": "https://images.unsplash.com/photo-1784601758625-9dcefc5a2b71?fm=jpg&q=80&w=1400&auto=format&fit=crop",
    "cap": "CIRCULAR POD · WATER RECOVERY"
  },
  "46": {
    "img": "https://images.unsplash.com/photo-1744640326166-433469d102f2?fm=jpg&q=80&w=1400&auto=format&fit=crop",
    "cap": "5-AGENT SWARM · CAPITAL GATES"
  },
  "47": {
    "img": "https://images.unsplash.com/photo-1782330136873-6dcaf500f366?fm=jpg&q=80&w=1400&auto=format&fit=crop",
    "cap": "META-LEARNING · SELF-AUTHORED"
  },
  "48": {
    "img": "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?fm=jpg&q=80&w=1400&auto=format&fit=crop",
    "cap": "1-CLICK SQUAD · VERTICAL AI"
  },
  "49": {
    "img": "https://images.unsplash.com/photo-1754304342295-6094fe41e60c?fm=jpg&q=80&w=1400&auto=format&fit=crop",
    "cap": "CITATION GRAPH · 30-DAY MEMORY"
  },
  "50": {
    "img": "https://images.unsplash.com/photo-1782330301154-2e030564dc0d?fm=jpg&q=80&w=1400&auto=format&fit=crop",
    "cap": "RED-TEAM · ADVERSARIAL JUDGE"
  },
  "51": {
    "img": "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?fm=jpg&q=80&w=1400&auto=format&fit=crop",
    "cap": "X402 RAILS · ESCROW CLEARING"
  },
  "52": {
    "img": "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?fm=jpg&q=80&w=1400&auto=format&fit=crop",
    "cap": "WARD CONTEXT · ZERO FALSE ALARM"
  },
  "53": {
    "img": "https://images.unsplash.com/photo-1559234938-b60fff04894d?fm=jpg&q=80&w=1400&auto=format&fit=crop",
    "cap": "SKELETON-ONLY · GDPR EDGE"
  },
  "54": {
    "img": "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?fm=jpg&q=80&w=1400&auto=format&fit=crop",
    "cap": "WIRE-FREE rPPG · RESPIRATORY"
  },
  "55": {
    "img": "https://images.unsplash.com/photo-1550792436-181701c71f63?fm=jpg&q=80&w=1400&auto=format&fit=crop",
    "cap": "WARD FLOW · FLOORPLAN TWIN"
  },
  "56": {
    "img": "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?fm=jpg&q=80&w=1400&auto=format&fit=crop",
    "cap": "OR BLACK-BOX · STERILITY AUDIT"
  },
  "57": {
    "img": "https://images.unsplash.com/photo-1689609523729-00a50c278c18?fm=jpg&q=80&w=1400&auto=format&fit=crop",
    "cap": "ZERO-FACE EDGE · GEOFENCING"
  },
  "59": {
    "img": "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?fm=jpg&q=80&w=1400&auto=format&fit=crop",
    "cap": "PRO OVERLAY · 3D KINEMATICS"
  },
  "60": {
    "img": "https://images.unsplash.com/photo-1566577739112-5180d4bf9390?fm=jpg&q=80&w=1400&auto=format&fit=crop",
    "cap": "ACL RADAR · ASYMMETRY SCORE"
  },
  "61": {
    "img": "https://images.unsplash.com/photo-1580869318757-a6c605b061ed?fm=jpg&q=80&w=1400&auto=format&fit=crop",
    "cap": "ROM TRACKING · WEARABLE-FREE"
  },
  "62": {
    "img": "https://images.unsplash.com/photo-1554068865-24cecd4e34b8?fm=jpg&q=80&w=1400&auto=format&fit=crop",
    "cap": "CRUSH PHYSICS · 90S EARLY"
  },
  "63": {
    "img": "https://images.unsplash.com/photo-1517840901100-8179e982acb7?fm=jpg&q=80&w=1400&auto=format&fit=crop",
    "cap": "7+ RTSP · WAITER PWA · 10X ROI"
  },
  "64": {
    "img": "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?fm=jpg&q=80&w=1400&auto=format&fit=crop",
    "cap": "RUST · ML-KEM-1024 · ZERO-METADATA"
  },
  "65": {
    "img": "https://images.unsplash.com/photo-1758685734226-e5a8327bf502?fm=jpg&q=80&w=1400&auto=format&fit=crop",
    "cap": "MODULE-LWE · HQC · PROVERIF"
  },
  "66": {
    "img": "https://images.unsplash.com/photo-1784800612141-39dc10d2578e?fm=jpg&q=80&w=1400&auto=format&fit=crop",
    "cap": "AGRO-EDGE OS · LORAWAN / OTA"
  },
  "67": {
    "img": "https://images.unsplash.com/photo-1767709383373-2e7c2e192e6d?fm=jpg&q=80&w=1400&auto=format&fit=crop",
    "cap": "HAZELNUT IQ · VISION & DRYING"
  },
  "68": {
    "img": "https://upload.wikimedia.org/wikipedia/commons/2/2a/Bakus_3emeGen_Robot_viticole_modeleS.jpg",
    "cap": "AGRO-ROVER X · MODULAR ROS2"
  },
  "69": {
    "img": "https://images.unsplash.com/photo-1770351927348-ad884075c417?fm=jpg&q=80&w=1400&auto=format&fit=crop",
    "cap": "COLD-CHAIN · QR LOT PASSPORT"
  },
  "70": {
    "img": "https://images.unsplash.com/photo-1656407410275-e63e689bcd90?fm=jpg&q=80&w=1400&auto=format&fit=crop",
    "cap": "PRECISION SPRAY · VARIABLE-RATE"
  },
  "71": {
    "img": "https://images.unsplash.com/photo-1758702114010-dfb422534498?fm=jpg&q=80&w=1400&auto=format&fit=crop",
    "cap": "ROOTZONE IQ · 20/40/60 CM PROBE"
  },
  "72": {
    "img": "https://images.unsplash.com/photo-1776781425616-ac439341d953?fm=jpg&q=80&w=1400&auto=format&fit=crop",
    "cap": "CITRUS VISION · PEST SURVEILLANCE"
  }
};

const CATEGORY_SVG_ICONS = {
  agtech: '<svg viewBox="0 0 20 20" width="15" height="15" fill="none"><path d="M10 17V9M10 12C10 8.5 7 6 4 6.5C4 10 6.5 12 10 12ZM10 9.5C10 6 13 3.5 16 4C16 7.5 13.5 9.5 10 9.5Z" stroke="#16a34a" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  ai: '<svg viewBox="0 0 20 20" width="15" height="15" fill="none"><rect x="4" y="6" width="12" height="9" rx="2.5" stroke="#0284c7" stroke-width="1.6"/><path d="M10 3v3M7.5 10.5h.01M12.5 10.5h.01" stroke="#0284c7" stroke-width="2" stroke-linecap="round"/></svg>',
  vision: '<svg viewBox="0 0 20 20" width="15" height="15" fill="none"><circle cx="10" cy="10" r="7" stroke="#dc2626" stroke-width="1.6"/><circle cx="10" cy="10" r="3.5" stroke="#dc2626" stroke-width="1.6"/><circle cx="10" cy="10" r="1.3" fill="#dc2626"/></svg>',
  robotics: '<svg viewBox="0 0 20 20" width="15" height="15" fill="none"><circle cx="10" cy="10" r="3" stroke="#64748b" stroke-width="1.7"/><path d="M10 2.5v2M10 15.5v2M2.5 10h2M15.5 10h2M4.7 4.7l1.4 1.4M13.9 13.9l1.4 1.4M15.3 4.7l-1.4 1.4M6.1 13.9l-1.4 1.4" stroke="#64748b" stroke-width="1.7" stroke-linecap="round"/></svg>',
  science: '<svg viewBox="0 0 20 20" width="15" height="15" fill="none"><path d="M7 3h6M8.5 3v4.5L5 14.5A2 2 0 006.8 17h6.4a2 2 0 001.8-2.5L11.5 7.5V3" stroke="#0d9488" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  apps: '<svg viewBox="0 0 20 20" width="15" height="15" fill="none"><rect x="6" y="2.5" width="8" height="15" rx="2" stroke="#4f46e5" stroke-width="1.6"/><path d="M9.5 14.5h1" stroke="#4f46e5" stroke-width="1.8" stroke-linecap="round"/></svg>',
  neuro: '<svg viewBox="0 0 20 20" width="15" height="15" fill="none"><path d="M7.5 4.5a3 3 0 00-3 3c0 .9.4 1.7 1 2.2a2.8 2.8 0 00.5 5 2.5 2.5 0 004 1.3V4.5a2.5 2.5 0 00-2.5 0ZM12.5 4.5a3 3 0 013 3c0 .9-.4 1.7-1 2.2a2.8 2.8 0 01-.5 5 2.5 2.5 0 01-4 1.3V4.5a2.5 2.5 0 012.5 0Z" stroke="#db2777" stroke-width="1.5" stroke-linejoin="round"/></svg>'
};

function escapeHtmlAttr(str) {
  return String(str || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function getProjectMedia(p) {
  const rec = PROJECT_MEDIA_MAP[p.id];
  const meta = categoryMeta[p.cat] || { en: 'DEEPTECH' };
  const img = p.image || (rec && rec.img) || getProjectFallbackDataUri(p.cat, p.id);
  const cap = p.mediaCaption || (rec && rec.cap) || `${String(meta.en || p.cat).toUpperCase()} · #${p.id}`;
  return { img, cap };
}

function getProjectFallbackDataUri(cat, id) {
  const motifs = {
    agtech: '<path d="M0 320 Q190 250 380 310 T760 270 L760 520 L0 520 Z" fill="#0d2c21"/><circle cx="380" cy="180" r="85" fill="none" stroke="#d8b25d" stroke-opacity="0.35" stroke-width="2"/>',
    ai: '<g stroke="#5eead4" stroke-opacity="0.22" stroke-width="1.5"><line x1="120" y1="120" x2="360" y2="260"/><line x1="120" y1="360" x2="360" y2="260"/><line x1="360" y1="260" x2="540" y2="180"/></g><circle cx="360" cy="260" r="56" fill="none" stroke="#d8b25d" stroke-opacity="0.45" stroke-width="2"/>',
    vision: '<circle cx="300" cy="260" r="140" fill="none" stroke="#5eead4" stroke-opacity="0.24" stroke-width="1.5"/><circle cx="300" cy="260" r="82" fill="none" stroke="#d8b25d" stroke-opacity="0.48" stroke-width="2" stroke-dasharray="10 8"/>',
    robotics: '<circle cx="300" cy="260" r="115" fill="none" stroke="#d8b25d" stroke-opacity="0.38" stroke-width="2"/><circle cx="300" cy="260" r="64" fill="none" stroke="#34d399" stroke-opacity="0.35" stroke-width="2" stroke-dasharray="14 6"/>',
    science: '<path d="M40 260 Q140 110 240 260 T440 260 T640 260" fill="none" stroke="#d8b25d" stroke-opacity="0.45" stroke-width="2.2"/>',
    apps: '<rect x="130" y="95" width="340" height="330" rx="28" fill="none" stroke="#d8b25d" stroke-opacity="0.34" stroke-width="2"/>',
    neuro: '<path d="M60 280 L160 280 L195 180 L235 340 L275 140 L315 320 L355 240 L540 240" fill="none" stroke="#d8b25d" stroke-opacity="0.48" stroke-width="2.2"/>'
  };
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 520"><defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#174e3b"/><stop offset="100%" stop-color="#0b241b"/></linearGradient></defs><rect width="600" height="520" fill="url(#bg)"/>${motifs[cat] || motifs.agtech}<text x="28" y="48" fill="#edd28d" fill-opacity="0.45" font-family="monospace" font-size="20" font-weight="700">#${escapeHtmlAttr(id)}</text></svg>`;
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}

window.__projFallbackSvg = getProjectFallbackDataUri;

function setCardStyle(mode) {
  const valid = new Set(['left-bleed', 'right-inset', 'corner-inset']);
  const safeStyle = valid.has(mode) ? mode : 'left-bleed';
  document.body.dataset.cardStyle = safeStyle;
  safeSet('pi_card_style', safeStyle);
  document.querySelectorAll('#styleModePills [data-set-style]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.setStyle === safeStyle);
  });
}

function syncThemeDropdownUI() {
  const presetId = document.documentElement.getAttribute('data-style-theme') || 'obsidian';
  const cfg = THEME_PRESETS[presetId] || THEME_PRESETS.obsidian;
  const lbl = document.getElementById('themeCurrentLabel');
  if (lbl) lbl.textContent = cfg.label[currentLang] || cfg.label.en;
  document.querySelectorAll('#themeMenu [data-set-theme]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.setTheme === presetId);
  });
}

function syncThemeDropdownLanguage() {
  const dict = THEME_MENU_I18N[currentLang] || THEME_MENU_I18N.ge;
  document.querySelectorAll('[data-tm-i18n]').forEach(el => {
    const key = el.getAttribute('data-tm-i18n');
    if (dict[key] !== undefined) el.textContent = dict[key];
  });
  syncThemeDropdownUI();
}
/* === THEME_SUITE_END === */
/* ---------------- SEPARATE VIEW ROUTER ---------------- */
function setNavActive(targetKey) {
  document.querySelectorAll('.desktop-nav .nav-link').forEach(link => {
    const match = link.dataset.route === targetKey;
    link.classList.toggle('active', match);
    if (match) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  document.querySelectorAll('.mobile-drawer .mobile-nav-link').forEach(link => {
    const match = link.dataset.route === targetKey;
    link.classList.toggle('active', match);
    if (match) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
}

function setEngJumpActive(anchorId) {
  document.querySelectorAll('#engJumpBar [data-eng-anchor]').forEach(el => {
    el.classList.toggle('active', el.dataset.engAnchor === anchorId);
  });
}

function navigateTo(view, anchorId = null, pushHash = true) {
  const validViews = new Set(['home', 'capabilities', 'projects', 'engineering']);
  const safeView = validViews.has(view) ? view : 'home';
  const prevView = currentView;
  currentView = safeView;

  document.querySelectorAll('.page-view').forEach(v => {
    v.classList.toggle('active-view', v.dataset.view === safeView);
  });

  if (pushHash) {
    let newHash = '#/';
    if (safeView === 'engineering' && anchorId) newHash = `#${anchorId}`;
    else if (safeView !== 'home') newHash = `#/${safeView}`;
    if (window.location.hash !== newHash) {
      history.pushState(null, '', newHash);
    }
  }

  setNavActive(safeView);

  if (safeView === 'capabilities' && dirtyViews.capabilities) {
    renderCapabilities();
    dirtyViews.capabilities = false;
  } else if (safeView === 'projects' && dirtyViews.projects) {
    renderProjCategoryTabs();
    renderProjects();
    dirtyViews.projects = false;
  }

  if (safeView === 'engineering') {
    setEngJumpActive(anchorId || 'practical');
  }

  if (chaosController) {
    chaosController.setActiveView(safeView === 'home');
  }

  if (safeView === 'engineering' && anchorId) {
    requestAnimationFrame(() => {
      const target = document.getElementById(anchorId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      observeReveals();
    });
  } else if (prevView !== safeView || pushHash) {
    window.scrollTo({ top: 0, behavior: 'auto' });
    observeReveals();
  } else {
    observeReveals();
  }
}

function syncRouteFromHash() {
  const raw = window.location.hash || '';
  const h = raw.replace(/^#\/?/, '').toLowerCase();

  if (h === 'capabilities') {
    navigateTo('capabilities', null, false);
  } else if (h === 'projects') {
    navigateTo('projects', null, false);
  } else if (h === 'engineering') {
    navigateTo('engineering', null, false);
  } else if (['practical', 'deeptech', 'opportunities'].includes(h)) {
    navigateTo('engineering', h, false);
  } else if (h.startsWith('engineering#') || h.startsWith('engineering/')) {
    const sub = h.split(/[#\/]/)[1];
    navigateTo('engineering', ['practical', 'deeptech', 'opportunities'].includes(sub) ? sub : null, false);
  } else {
    navigateTo('home', null, false);
  }
}

/* ---------------- THEME & LANGUAGE ---------------- */
/* THEME_SUITE_PATCH:SET_THEME_START */
function setTheme(themeInput, opts = {}) {
  let presetId = themeInput;
  if (presetId === 'dark') presetId = 'obsidian';
  else if (presetId === 'light') presetId = 'botanical';
  if (!THEME_PRESETS[presetId]) presetId = 'obsidian';

  const cfg = THEME_PRESETS[presetId];
  const safePolarity = cfg.polarity;

  document.documentElement.setAttribute('data-theme', safePolarity);
  document.documentElement.setAttribute('data-style-theme', presetId);

  const icon = document.getElementById('themeIcon');
  const meta = document.getElementById('metaThemeColor');
  if (icon) icon.className = cfg.icon || (safePolarity === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon');
  if (meta) meta.setAttribute('content', cfg.meta);

  safeSet('pi_theme', safePolarity);
  safeSet('pi_theme_preset', presetId);

  if (opts && opts.applyDefaultStyle && cfg.defaultStyle) {
    setCardStyle(cfg.defaultStyle);
  }
  syncThemeDropdownUI();

  if (chaosController) chaosController.redraw();
  if (bgController) bgController.redraw();
}
/* THEME_SUITE_PATCH:SET_THEME_END */

function applyLanguage(lang) {
  currentLang = lang === 'en' ? 'en' : 'ge';
  safeSet('pi_lang', currentLang);
  document.documentElement.setAttribute('lang', currentLang === 'ge' ? 'ka' : 'en');
  const emoji = document.getElementById('langEmoji');
  const code = document.getElementById('langCode');
  if (emoji) emoji.textContent = currentLang === 'ge' ? '🇬🇪' : '🇺🇸';
  if (code) code.textContent = currentLang === 'ge' ? 'KA' : 'EN';

  const metricProj = document.getElementById('metricProjectCount');
  if (metricProj) metricProj.textContent = String(allProjects.length);

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const k = el.getAttribute('data-i18n');
    if (i18n[currentLang]?.[k] !== undefined) el.innerHTML = i18n[currentLang][k];
  });
  document.querySelectorAll('[data-i18n-ph]').forEach(el => {
    const k = el.getAttribute('data-i18n-ph');
    if (i18n[currentLang]?.[k] !== undefined) el.setAttribute('placeholder', i18n[currentLang][k]);
  });

/* THEME_SUITE_PATCH:APPLY_LANG_DROPDOWN_START */
  if (chaosController) chaosController.updateHud();
  if (typeof syncThemeDropdownLanguage === 'function') syncThemeDropdownLanguage();
  if (currentView === 'capabilities') { renderCapabilities(); dirtyViews.capabilities = false; }
  else dirtyViews.capabilities = true;
/* THEME_SUITE_PATCH:APPLY_LANG_DROPDOWN_END */
  if (currentView === 'projects') { renderProjCategoryTabs(); renderProjects(); dirtyViews.projects = false; }
  else dirtyViews.projects = true;
  if (currentOpenProjectId) openModal(currentOpenProjectId);
}

/* ---------------- CAPABILITIES RENDER ---------------- */
function renderCapabilities() {
  const grid = document.getElementById('skillsGrid');
  if (!grid) return;
  const q = capQuery.toLowerCase().trim();
  const matched = allSkills.filter(sk => {
    if (activeCapTrack !== 'all' && sk.track !== activeCapTrack) return false;
    if (!q) return true;
    return `${sk.title.ge} ${sk.title.en} ${sk.desc.ge} ${sk.desc.en} ${sk.tags.join(' ')}`.toLowerCase().includes(q);
  });

  if (!matched.length) {
    grid.innerHTML = `
      <div class="surface-card empty-state" style="grid-column: 1 / -1;">
        <i class="fa-solid fa-magnifying-glass"></i>
        <p style="color: var(--text-muted);">${i18n[currentLang].cap_empty}</p>
        <button type="button" class="btn-secondary" onclick="resetCapFilters()">${i18n[currentLang].cap_reset}</button>
      </div>`;
    return;
  }

  grid.innerHTML = matched.map(sk => {
    const isExpanded = expandedSkillCards.has(sk.id) || q.length > 0;
    const limit = 8;
    const visibleTags = isExpanded ? sk.tags : sk.tags.slice(0, limit);
    const hiddenCount = sk.tags.length - limit;

    return `
      <article class="surface-card interactive skill-card" data-accent="${sk.accent}">
        <div class="skill-card-head">
          <div class="skill-icon">${sk.icon}</div>
          <span class="status-pill ${sk.status}">${sk.pill[currentLang]}</span>
        </div>
        <h3 class="skill-title">${sk.title[currentLang]}</h3>
        <p class="skill-desc">${sk.desc[currentLang]}</p>
        <div class="chips-wrap">
          ${visibleTags.map(t => `<span class="tag-chip">${t}</span>`).join('')}
          ${hiddenCount > 0 ? `<button type="button" class="tag-more-btn" onclick="toggleSkillTags('${sk.id}')">${isExpanded ? i18n[currentLang].tags_less : `+${hiddenCount}`}</button>` : ''}
        </div>
      </article>`;
  }).join('');
}

function toggleSkillTags(id) {
  if (expandedSkillCards.has(id)) expandedSkillCards.delete(id);
  else expandedSkillCards.add(id);
  renderCapabilities();
}

function resetCapFilters() {
  activeCapTrack = 'all';
  capQuery = '';
  const searchEl = document.getElementById('skillSearch');
  const clearEl = document.getElementById('skillSearchClear');
  if (searchEl) searchEl.value = '';
  if (clearEl) clearEl.classList.remove('visible');
  document.querySelectorAll('#capFilterStrip .filter-pill').forEach(b => b.classList.toggle('active', b.dataset.capTrack === 'all'));
  renderCapabilities();
}

/* ---------------- PROJECTS RENDER ---------------- */
function renderProjCategoryTabs() {
  const strip = document.getElementById('projCatStrip');
  if (!strip) return;
  const counts = {};
  categoryOrder.forEach(c => { counts[c] = 0; });
  allProjects.forEach(p => { counts[p.cat] = (counts[p.cat] || 0) + 1; });

  let html = `<button type="button" class="filter-pill ${activeProjCat === 'all' ? 'active' : ''}" data-cat="all"><span>${i18n[currentLang].cat_all}</span></button>`;
/* THEME_SUITE_PATCH:CATEGORY_TABS_START */
  categoryOrder.forEach(cat => {
    const m = categoryMeta[cat];
    const svgIcon = CATEGORY_SVG_ICONS[cat] ? `<span class="chip-icon">${CATEGORY_SVG_ICONS[cat]}</span>` : `<span>${m.icon}</span>`;
    html += `<button type="button" class="filter-pill ${activeProjCat === cat ? 'active' : ''}" data-cat="${cat}">${svgIcon}<span>${m[currentLang]}</span><span class="count-badge">${counts[cat]}</span></button>`;
  });
/* THEME_SUITE_PATCH:CATEGORY_TABS_END */
  strip.innerHTML = html;

  strip.querySelectorAll('.filter-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      activeProjCat = btn.dataset.cat;
      renderProjCategoryTabs();
      renderProjects();
    });
  });
}

function buildProjectDossierHtml(p, lang) {
  const ds = p.dossier;
  if (!ds) return p.detail?.[lang] || '';
  const meta = categoryMeta[p.cat] || { icon: '◆', ge: p.cat, en: p.cat };
  const isGe = lang === 'ge';

  const lblBuyer = isGe ? 'სამიზნე მყიდველი' : 'Target Buyer';
  const lblTicket = isGe ? 'კომერციული ფასი' : 'Commercial Ticket';
  const lblMoat = isGe ? 'წებოვნება (Moat)' : 'Sticky Moat';
  const lblStage = isGe ? 'სტატუსი' : 'Readiness';

  const tPsych = isGe ? '🧠 ფსიქოლოგია &amp; ლუქს პოზიციონირება' : '🧠 Dark Psych &amp; Luxury Framing';
  const tBiz = isGe ? '💰 ბიზნეს მოდელი &amp; შეუცვლელობა' : '💰 Revenue Engine &amp; Stickiness';
  const tArch = isGe ? 'საინჟინრო &amp; კომერციული არქიტექტურა' : 'Engineering &amp; Commercial Blueprint';

  const kPsych = isGe ? 'ბერკეტი' : 'Trigger';
  const kLux = isGe ? 'პოზიცია' : 'Framing';
  const kPay = isGe ? 'ვინ იხდის' : 'Who Pays';
  const kLock = isGe ? 'რატომ რჩება' : 'Lock-In';

  const c1 = isGe ? '01 // მექანიზმი' : '01 // CORE MECHANISM';
  const h1 = isGe ? 'ტექნიკური ბირთვი' : 'Technical Execution';
  const c2 = isGe ? '02 // ასიმეტრიული უპირატესობა' : '02 // UNFAIR EDGE';
  const h2 = isGe ? 'რატომ ვერ კოპირდება' : 'Why Competitors Fail';
  const c3 = isGe ? '03 // ვირუსული გაყიდვის მარყუჟი' : '03 // VIRAL SALES LOOP';
  const h3 = isGe ? 'როგორ იყიდება მარტივად' : 'Zero-Friction Close';
  const p3 = ds.hook[lang];
  const c4 = isGe ? '04 // სტეკი &amp; მზაობა' : '04 // STACK &amp; READINESS';
  const h4 = isGe ? 'სისტემური რეალიზაცია' : 'Deployment Scope';
  const p4 = p.t.slice(0, 5).join(' · ');

  const extraBlock = ds.extra?.[lang]
    ? `<div class="vm-mini-panel"><div class="vm-section-title">${isGe ? 'ტექნიკური სპეციფიკაციები' : 'Technical Specifications'}</div><p class="vm-body-text">${ds.extra[lang]}</p></div>`
    : '';

  return `
    <div class="vm-dossier cat-theme-${p.cat}">
      <div class="vm-quote">
        <div class="vm-quote-tag">VENTURE-${p.id} • ${meta[lang].toUpperCase()}</div>
        <div class="vm-quote-main">„${ds.hook[lang]}“</div>
        <p class="vm-quote-sub">${p.tagline[lang]}</p>
      </div>

      <div class="vm-stats-grid">
        <div class="vm-stat"><span class="vm-stat-k">${lblBuyer}</span><span class="vm-stat-v">${ds.buyer[lang]}</span></div>
        <div class="vm-stat"><span class="vm-stat-k">${lblTicket}</span><span class="vm-stat-v" style="color: var(--gold);">${ds.ticket[lang]}</span></div>
        <div class="vm-stat"><span class="vm-stat-k">${lblMoat}</span><span class="vm-stat-v">${ds.moat[lang]}</span></div>
        <div class="vm-stat"><span class="vm-stat-k">${lblStage}</span><span class="vm-stat-v">${p.statusLabel[lang]}</span></div>
      </div>

      <div class="vm-two-col">
        <div class="vm-mini-panel">
          <div class="vm-section-title">${tPsych}</div>
          <ul class="vm-list">
            <li><b>${kPsych}:</b> ${ds.psych[lang]}</li>
            <li><b>${kLux}:</b> ${ds.luxury[lang]}</li>
          </ul>
        </div>
        <div class="vm-mini-panel">
          <div class="vm-section-title">${tBiz}</div>
          <ul class="vm-list">
            <li><b>${kPay}:</b> ${ds.buyer[lang]} — <b>${ds.ticket[lang]}</b></li>
            <li><b>${kLock}:</b> ${ds.moat[lang]}</li>
          </ul>
        </div>
      </div>

      <div class="vm-block">
        <div class="vm-section-title">${tArch}</div>
        <div class="vm-arch-grid">
          <div class="vm-arch-card"><span class="vm-arch-num">${c1}</span><h5>${h1}</h5><p>${ds.mech[lang]}</p></div>
          <div class="vm-arch-card"><span class="vm-arch-num">${c2}</span><h5>${h2}</h5><p>${ds.edge[lang]}</p></div>
          <div class="vm-arch-card"><span class="vm-arch-num">${c3}</span><h5>${h3}</h5><p>${p3}</p></div>
          <div class="vm-arch-card"><span class="vm-arch-num">${c4}</span><h5>${h4}</h5><p>${p4}</p></div>
        </div>
      </div>

      ${extraBlock}

      <div class="vm-safety-note">
        <i class="fa-solid fa-shield-halved"></i>
        <span><b>${isGe ? 'საინჟინრო სიზუსტე:' : 'Engineering Guardrail:'}</b> ${ds.guard[lang]}</span>
      </div>
    </div>`;
}

function copyProjectBrief(projectId) {
  const p = allProjects.find(item => item.id === projectId);
  if (!p) return;
  const lang = currentLang;
  const hook = p.dossier?.hook?.[lang] || p.tagline?.[lang] || '';
  const buyer = p.highlights?.[lang]?.[0] || '';
  const ticket = p.highlights?.[lang]?.[1] || '';
  const moat = p.highlights?.[lang]?.[2] || '';
  const text = [
    `#${p.id} — ${p.n[lang]} (${p.statusLabel[lang]})`,
    hook ? `Hook: ${hook}` : '',
    `Summary: ${p.d[lang]}`,
    buyer ? `Buyer: ${buyer} | Ticket: ${ticket} | Moat: ${moat}` : '',
    `Stack: ${p.t.join(', ')}`
  ].filter(Boolean).join('\n');

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).catch(() => {});
  }
  const btn = document.getElementById('modalCopyBriefBtn');
  const span = btn?.querySelector('span');
  if (span) {
    span.textContent = i18n[lang].mod_copied_brief || 'Copied!';
    setTimeout(() => {
      span.textContent = i18n[currentLang].mod_copy_brief || 'Copy Brief';
    }, 1600);
  }
}

function renderProjects() {
  const grid = document.getElementById('projectGrid');
  if (!grid) return;
  const q = projQuery.toLowerCase().trim();
  const filtered = allProjects.filter(p => {
    if (activeProjCat !== 'all' && p.cat !== activeProjCat) return false;
    if (activeProjStatus === 'flagship') {
      if (!p.flagship) return false;
    } else if (activeProjStatus !== 'all' && p.s !== activeProjStatus) {
      return false;
    }
    if (!q) return true;
    const hay = [
      p.id, p.cat, p.n.ge, p.n.en, p.d.ge, p.d.en,
      p.tagline?.ge || '', p.tagline?.en || '',
      ...(p.highlights?.ge || []), ...(p.highlights?.en || []),
      p.dossier?.hook?.ge || '', p.dossier?.hook?.en || '',
      p.dossier?.psych?.ge || '', p.dossier?.psych?.en || '',
      ...p.t
    ].join(' ').toLowerCase();
    return hay.includes(q);
  });

  filteredProjectIds = filtered.map(p => p.id);

  if (!filtered.length) {
    grid.innerHTML = `
      <div class="surface-card empty-state">
        <i class="fa-solid fa-folder-open"></i>
        <p style="color: var(--text-muted);">${i18n[currentLang].pr_empty}</p>
        <button type="button" class="btn-secondary" onclick="resetProjFilters()">${i18n[currentLang].cap_reset}</button>
      </div>`;
    return;
  }

  const groups = {};
  categoryOrder.forEach(c => { groups[c] = []; });
  filtered.forEach(p => { (groups[p.cat] || (groups[p.cat] = [])).push(p); });

  const lblBuyer = i18n[currentLang].deal_buyer || 'Buyer';
  const lblTicket = i18n[currentLang].deal_ticket || 'Ticket';
  const lblMoat = i18n[currentLang].deal_moat || 'Moat';

/* THEME_SUITE_PATCH:RENDER_PROJECTS_START */
  grid.innerHTML = categoryOrder.map(catKey => {
    const items = groups[catKey];
    if (!items || !items.length) return '';
    items.sort((a, b) => (b.flagship ? 1 : 0) - (a.flagship ? 1 : 0));
    const meta = categoryMeta[catKey];
    const headerIcon = CATEGORY_SVG_ICONS[catKey] || meta.icon;
    return `
      <div class="category-group cat-${catKey}">
        <div class="cat-header">
          <div class="cat-title-row">
            <span class="cat-icon-badge">${headerIcon}</span>
            <h3 class="cat-title">${meta[currentLang]}</h3>
          </div>
          <span class="cat-count">${items.length}</span>
        </div>
        <div class="proj-cards">
          ${items.map((p, pIdx) => {
            const visibleTags = p.t.slice(0, 2);
            const extra = p.t.length - visibleTags.length;
            const hasLiveDemo = p.demoLive !== undefined ? Boolean(p.demoLive) : Boolean(p.demo);
            const isFlagship = Boolean(p.flagship);
            const tierCls = isFlagship ? 'is-flagship' : ((p.s === 'active' || p.s === 'prototype') ? 'tier-deploy' : 'tier-horizon');
            const hl = p.highlights?.[currentLang] || [];
            const ctaLabel = isFlagship ? (i18n[currentLang].pr_brief_flagship || i18n[currentLang].pr_brief) : i18n[currentLang].pr_brief;
            const media = getProjectMedia(p);
            const safeAlt = escapeHtmlAttr(p.n[currentLang]);
            return `
              <article role="button" tabindex="0" class="surface-card interactive project-card ${tierCls} ${hasLiveDemo ? 'has-demo' : ''}" onclick="openModal('${p.id}')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();openModal('${p.id}');}">
                <div class="card-media">
                  <img ${buildProjImgAttrs(media.img, pIdx)} alt="${safeAlt}" loading="lazy" decoding="async" onerror="this.onerror=null;this.removeAttribute('srcset');this.src=window.__projFallbackSvg('${p.cat}','${p.id}');" />
                  <span class="media-caption">${escapeHtmlAttr(media.cap)}</span>
                </div>
                <div class="project-card-body">
                  <div class="project-card-top">
                    <span class="status-pill ${p.s}">${p.statusLabel[currentLang]}</span>
                    <div class="project-top-right">
                      ${isFlagship ? `<span class="flagship-pill">★ ${i18n[currentLang].pr_flagship || 'Flagship'}</span>` : ''}
                      <span class="project-id">#${p.id}</span>
                    </div>
                  </div>
                  <div class="project-head-copy">
                    <h4 class="project-title">${p.n[currentLang]}</h4>
                    ${p.tagline ? `<p class="project-tagline">${p.tagline[currentLang]}</p>` : ''}
                  </div>
                  ${hl.length === 3 ? `
                    <div class="deal-ledger">
                      <div class="deal-cell"><span class="deal-k">${lblBuyer}</span><span class="deal-v">${hl[0]}</span></div>
                      <div class="deal-cell is-ticket"><span class="deal-k">${lblTicket}</span><span class="deal-v">${hl[1]}</span></div>
                      <div class="deal-cell"><span class="deal-k">${lblMoat}</span><span class="deal-v">${hl[2]}</span></div>
                    </div>` : ''}
                  <p class="project-desc">${p.d[currentLang]}</p>
                  <div class="project-chips">
                    ${visibleTags.map(tag => `<span class="tag-chip">${tag}</span>`).join('')}
                    ${extra > 0 ? `<span class="tag-chip tag-chip-more">+${extra}</span>` : ''}
                  </div>
                  <div class="project-card-foot">
                    <span class="foot-brief"><span>${ctaLabel}</span><i class="fa-solid fa-arrow-right"></i></span>
                    ${hasLiveDemo
                      ? `<a href="${p.demo}" target="_blank" rel="noopener" class="demo-launch-pill ${isFlagship ? '' : 'subtle'}" onclick="event.stopPropagation();if(window.__pwaOpenDemo){event.preventDefault();window.__pwaOpenDemo('${p.demo}');}"><span class="demo-dot"></span><span>${i18n[currentLang].pr_live_demo}</span><i class="fa-solid fa-arrow-up-right-from-square" style="font-size: 9px;"></i></a>`
                      : `<i class="fa-solid fa-arrow-up-right-from-square foot-ext"></i>`}
                  </div>
                </div>
              </article>`;
          }).join('')}
        </div>
      </div>`;
  }).join('');
/* THEME_SUITE_PATCH:RENDER_PROJECTS_END */
}

function resetProjFilters() {
  activeProjCat = 'all';
  activeProjStatus = 'all';
  projQuery = '';
  const searchEl = document.getElementById('projSearch');
  const clearEl = document.getElementById('projSearchClear');
  if (searchEl) searchEl.value = '';
  if (clearEl) clearEl.classList.remove('visible');
  document.querySelectorAll('#projStatusStrip .filter-pill').forEach(b => b.classList.toggle('active', b.dataset.status === 'all'));
  renderProjCategoryTabs();
  renderProjects();
}

/* ---------------- PROJECT & INVESTOR MODALS ---------------- */
function requestProjectPilot(projectId) {
  const project = allProjects.find(p => p.id === projectId);
  closeModal();
  const ctxEl = document.getElementById('investorContextPill');
  if (ctxEl && project) {
    const lbl = currentLang === 'ge' ? 'არჩეული პროექტი პილოტისთვის' : 'Selected Venture for Pilot';
    ctxEl.textContent = `${lbl}: #${project.id} — ${project.n[currentLang]}`;
    ctxEl.classList.add('visible');
  }
  openInvestorModal();
}

function openModal(projectId) {
  const modal = document.getElementById('projectModal');
  const project = allProjects.find(p => p.id === projectId);
  if (!modal || !project) return;
  currentOpenProjectId = projectId;
  const meta = categoryMeta[project.cat];

  document.getElementById('modalTitle').textContent = project.n[currentLang];
  const kicker = document.getElementById('modalKicker');
  kicker.className = `status-pill ${project.s}`;
  kicker.textContent = project.statusLabel[currentLang];
  document.getElementById('modalCategoryChip').textContent = `${meta.icon} ${meta[currentLang]}`;
  document.getElementById('modalIdChip').textContent = `#${project.id}`;
  document.getElementById('modalSummary').textContent = project.d[currentLang];
  document.getElementById('modalDetailLabel').textContent = i18n[currentLang].mod_detail_lbl;

  const detailHtml = project.detail?.[currentLang]
    ? project.detail[currentLang]
    : buildProjectDossierHtml(project, currentLang);
  document.getElementById('modalDetailText').innerHTML = detailHtml;
  document.getElementById('modalChips').innerHTML = project.t.map(tag => `<span class="tag-chip">${tag}</span>`).join('');

  const copyBtn = document.getElementById('modalCopyBriefBtn');
  if (copyBtn) {
    const cSpan = copyBtn.querySelector('span');
    if (cSpan) cSpan.textContent = i18n[currentLang].mod_copy_brief || 'Copy Brief';
    copyBtn.onclick = () => copyProjectBrief(project.id);
  }

  const pilotBtn = document.getElementById('modalRequestPilotBtn');
  if (pilotBtn) {
    const pSpan = pilotBtn.querySelector('span');
    if (pSpan) pSpan.textContent = i18n[currentLang].mod_request_pilot || 'Request Pilot';
    pilotBtn.onclick = () => requestProjectPilot(project.id);
  }

  const demoBtn = document.getElementById('modalDemoBtn');
  const canOpenDemo = project.demo && (project.demoLive !== false);
  if (canOpenDemo) {
    demoBtn.style.display = 'inline-flex';
    demoBtn.onclick = () => window.__pwaOpenDemo ? window.__pwaOpenDemo(project.demo) : window.open(`${project.demo}?v=${Date.now()}`, '_blank', 'noopener');
  } else {
    demoBtn.style.display = 'none';
    demoBtn.onclick = null;
  }

  const genStatus = document.getElementById('modalGenStatus');
  if (genStatus) { genStatus.className = 'modal-gen-status'; genStatus.textContent = ''; }

  const list = filteredProjectIds.length ? filteredProjectIds : allProjects.map(p => p.id);
  const pos = list.indexOf(projectId);
  const prevBtn = document.getElementById('modalPrevBtn');
  const nextBtn = document.getElementById('modalNextBtn');
  prevBtn.disabled = list.length <= 1;
  nextBtn.disabled = list.length <= 1;
  prevBtn.onclick = () => openModal(list[(pos - 1 + list.length) % list.length]);
  nextBtn.onclick = () => openModal(list[(pos + 1) % list.length]);

  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  const modal = document.getElementById('projectModal');
  currentOpenProjectId = null;
  if (modal) modal.classList.remove('open');
  document.body.style.overflow = '';
}

/* PIN_GUARD_PATCH:GEN_START */
async function generateSelectedProjectDemo(event) {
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
    if (currentView === 'projects') { renderProjects(); dirtyViews.projects = false; }
    else dirtyViews.projects = true;
    if (demoBtn) {
      demoBtn.style.display = 'inline-flex';
      demoBtn.onclick = () => window.__pwaOpenDemo ? window.__pwaOpenDemo(project.demo) : window.open(`${project.demo}?v=${Date.now()}`, '_blank', 'noopener');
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
}
/* PIN_GUARD_PATCH:GEN_END */

function openInvestorModal() {
  const modal = document.getElementById('investorModal');
  if (!modal) return;
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeInvestorModal() {
  const modal = document.getElementById('investorModal');
  if (!modal) return;
  modal.classList.remove('open');
  document.body.style.overflow = '';
}

/* ---------------- VOLUMETRIC GOD LIGHT & COSMIC ORBITAL CANVAS ---------------- */
function initAmbientBackdrop() {
  if (bgController) return bgController;

  const canvas = document.getElementById('bgCanvas');
  if (!canvas) return null;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const staticCanvas = document.createElement('canvas');
  const sctx = staticCanvas.getContext('2d');

  let w = 0, h = 0, dpr = 1;
  let rafId = null;
  let resizeRafId = null;
  let cachedPreset = null;
  let cachedDark = null;

  const orbitalParticles = [];
  const godLightMotes = [];

  // 128x320 sprites cut startup computation 4x with identical ultra-soft ray falloff
  function createBeamSprite(mode) {
    const sw = 128, sh = 320;
    const off = document.createElement('canvas');
    off.width = sw;
    off.height = sh;
    const octx = off.getContext('2d');
    const img = octx.createImageData(sw, sh);
    const data = img.data;

    for (let y = 0; y < sh; y++) {
      const v = y / (sh - 1);
      const entry = Math.sin(Math.min(1, v * 16) * Math.PI * 0.5);
      const decay = Math.pow(1 - v, 2.35);
      const longFade = entry * decay;

      const r = mode === 'dark' ? (255 - v * 28) : 255;
      const gCol = mode === 'dark' ? (246 - v * 62) : (253 - v * 6);
      const b = mode === 'dark' ? (214 - v * 130) : (246 - v * 18);

      for (let x = 0; x < sw; x++) {
        const u = (x / (sw - 1)) * 2 - 1;
        const bell = Math.cos(u * Math.PI * 0.5);
        const transverse = bell > 0 ? Math.pow(bell, 2.75) : 0;
        const intensity = transverse * longFade;
        const dither = (Math.random() - Math.random()) * 0.65;
        const alpha = Math.max(0, Math.min(255, Math.round(intensity * 255 + dither)));
        const idx = (y * sw + x) * 4;
        data[idx] = r;
        data[idx + 1] = gCol;
        data[idx + 2] = b;
        data[idx + 3] = alpha;
      }
    }

    octx.putImageData(img, 0, 0);
    return off;
  }

  let beamSpriteDark = null;
  let beamSpriteLight = null;
  function getBeamSprite(isDark) {
    if (isDark) {
      if (!beamSpriteDark) beamSpriteDark = createBeamSprite('dark');
      return beamSpriteDark;
    }
    if (!beamSpriteLight) beamSpriteLight = createBeamSprite('light');
    return beamSpriteLight;
  }

  const volumetricRays = [
    { angle: 0.24, width: 220, length: 0.92, alpha: 0.16, speed: 0.00028, sway: 0.020, phase: 0.0 },
    { angle: 0.36, width: 110, length: 0.85, alpha: 0.24, speed: 0.00035, sway: 0.015, phase: 1.1 },
    { angle: 0.45, width: 290, length: 1.05, alpha: 0.14, speed: 0.00021, sway: 0.022, phase: 2.3 },
    { angle: 0.56, width: 82,  length: 0.80, alpha: 0.28, speed: 0.00042, sway: 0.014, phase: 0.7 },
    { angle: 0.64, width: 175, length: 0.96, alpha: 0.20, speed: 0.00030, sway: 0.018, phase: 3.4 },
    { angle: 0.76, width: 340, length: 1.12, alpha: 0.13, speed: 0.00019, sway: 0.025, phase: 4.1 },
    { angle: 0.84, width: 96,  length: 0.86, alpha: 0.24, speed: 0.00038, sway: 0.015, phase: 1.9 },
    { angle: 0.96, width: 210, length: 0.95, alpha: 0.16, speed: 0.00026, sway: 0.020, phase: 5.0 },
    { angle: 1.08, width: 135, length: 0.78, alpha: 0.17, speed: 0.00032, sway: 0.017, phase: 2.8 },
    { angle: 1.22, width: 240, length: 0.82, alpha: 0.11, speed: 0.00023, sway: 0.021, phase: 4.7 }
  ];

  const WASH_PALETTES = {
    botanical:      ['#F0F4EF', '#EAEFE9', '#E2EAE2'],
    champagne:      ['#FAF3EA', '#F8EFE4', '#F1E4D5'],
    glacier:        ['#F2F7FB', '#EDF3F8', '#E4EEF7'],
    'emerald-noir': ['#080D0B', '#070B09', '#050806'],
    'arctic-noir':  ['#07101C', '#050B14', '#040810']
  };

  const DOT_MAP = {
    botanical: 'rgba(17, 61, 46, 0.055)',
    champagne: 'rgba(120, 72, 36, 0.055)',
    glacier: 'rgba(14, 116, 144, 0.055)',
    'emerald-noir': 'rgba(52, 211, 153, 0.055)',
    'arctic-noir': 'rgba(56, 189, 248, 0.055)'
  };

  const ORB_PALETTES = {
    botanical:      ['rgba(17, 61, 46, 0.11)',   'rgba(182, 141, 58, 0.14)', 'rgba(182, 141, 58, 0.44)', 'rgba(17, 61, 46, 0.36)'],
    champagne:      ['rgba(155, 94, 46, 0.13)',  'rgba(184, 118, 62, 0.11)', 'rgba(184, 118, 62, 0.44)', 'rgba(98, 74, 58, 0.34)'],
    glacier:        ['rgba(14, 165, 233, 0.13)', 'rgba(13, 148, 136, 0.11)', 'rgba(14, 165, 233, 0.42)', 'rgba(13, 148, 136, 0.36)'],
    'emerald-noir': ['rgba(235, 208, 126, 0.12)','rgba(52, 211, 153, 0.11)', 'rgba(235, 208, 126, 0.72)','rgba(52, 211, 153, 0.66)'],
    'arctic-noir':  ['rgba(56, 189, 248, 0.13)', 'rgba(45, 212, 191, 0.11)', 'rgba(56, 189, 248, 0.72)', 'rgba(45, 212, 191, 0.66)'],
    obsidian:       ['rgba(212, 160, 36, 0.11)', 'rgba(56, 189, 248, 0.10)', 'rgba(235, 185, 68, 0.72)', 'rgba(56, 189, 248, 0.68)']
  };

  for (let i = 0; i < 240; i++) {
    const ring = i % 3;
    orbitalParticles.push({
      angle: Math.random() * Math.PI * 2,
      speed: (0.0006 + Math.random() * 0.0012) * (ring === 1 ? -1 : 1),
      rxFactor: 0.24 + ring * 0.09 + (Math.random() - 0.5) * 0.04,
      ryFactor: 0.14 + ring * 0.06 + (Math.random() - 0.5) * 0.03,
      tilt: -0.42 + ring * 0.28,
      cosT: Math.cos(-0.42 + ring * 0.28),
      sinT: Math.sin(-0.42 + ring * 0.28),
      size: 0.7 + Math.random() * 1.5,
      isGold: Math.random() > 0.38,
      alpha: 0.24 + Math.random() * 0.62
    });
  }
  orbitalParticles.sort((a, b) => (a.isGold ? 0 : 1) - (b.isGold ? 0 : 1));

  for (let i = 0; i < 68; i++) {
    godLightMotes.push({
      angle: 0.18 + Math.random() * 1.12,
      dist: 0.06 + Math.random() * 0.62,
      vAngle: (Math.random() - 0.5) * 0.00018,
      vDist: 0.00008 + Math.random() * 0.00016,
      r: 0.8 + Math.random() * 1.8,
      phase: Math.random() * Math.PI * 2,
      twinkleSpeed: 0.0014 + Math.random() * 0.0018
    });
  }

  function rebuildStaticLayer(preset, isDark) {
    if (!sctx || w <= 0 || h <= 0) return;
    staticCanvas.width = canvas.width;
    staticCanvas.height = canvas.height;
    sctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    sctx.clearRect(0, 0, w, h);

    if (WASH_PALETTES[preset]) {
      const wp = WASH_PALETTES[preset];
      const baseWash = sctx.createLinearGradient(0, 0, w, h);
      baseWash.addColorStop(0, wp[0]);
      baseWash.addColorStop(0.55, wp[1]);
      baseWash.addColorStop(1, wp[2]);
      sctx.fillStyle = baseWash;
      sctx.fillRect(0, 0, w, h);
    }

    const gridStep = 48;
    sctx.fillStyle = DOT_MAP[preset] || (isDark ? 'rgba(255, 255, 255, 0.06)' : 'rgba(15, 23, 42, 0.055)');
    for (let x = 24; x < w; x += gridStep) {
      for (let y = 24; y < h; y += gridStep) {
        sctx.fillRect(x, y, 1.1, 1.1);
      }
    }

    const ox = -32, oy = -32;
    const hazeRadius = Math.max(w, h) * 0.82;
    const rayGrad = sctx.createRadialGradient(ox, oy, 8, ox, oy, hazeRadius);
    if (preset === 'arctic-noir') {
      rayGrad.addColorStop(0.0, 'rgba(224, 247, 255, 0.28)');
      rayGrad.addColorStop(0.14, 'rgba(56, 189, 248, 0.18)');
      rayGrad.addColorStop(0.32, 'rgba(45, 212, 191, 0.09)');
      rayGrad.addColorStop(0.65, 'rgba(14, 165, 233, 0.025)');
      rayGrad.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
    } else if (preset === 'emerald-noir') {
      rayGrad.addColorStop(0.0, 'rgba(255, 246, 214, 0.30)');
      rayGrad.addColorStop(0.14, 'rgba(235, 208, 126, 0.18)');
      rayGrad.addColorStop(0.32, 'rgba(52, 211, 153, 0.08)');
      rayGrad.addColorStop(0.68, 'rgba(16, 185, 129, 0.02)');
      rayGrad.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
    } else if (isDark) {
      rayGrad.addColorStop(0.0, 'rgba(255, 248, 224, 0.34)');
      rayGrad.addColorStop(0.10, 'rgba(255, 228, 158, 0.22)');
      rayGrad.addColorStop(0.24, 'rgba(232, 182, 68, 0.11)');
      rayGrad.addColorStop(0.45, 'rgba(212, 160, 36, 0.045)');
      rayGrad.addColorStop(0.70, 'rgba(56, 189, 248, 0.015)');
      rayGrad.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
    } else if (preset === 'champagne') {
      rayGrad.addColorStop(0.0, 'rgba(255, 251, 244, 0.90)');
      rayGrad.addColorStop(0.18, 'rgba(252, 235, 214, 0.45)');
      rayGrad.addColorStop(0.42, 'rgba(201, 139, 85, 0.14)');
      rayGrad.addColorStop(1.0, 'rgba(255, 255, 255, 0)');
    } else if (preset === 'glacier') {
      rayGrad.addColorStop(0.0, 'rgba(255, 255, 255, 0.94)');
      rayGrad.addColorStop(0.18, 'rgba(224, 242, 254, 0.55)');
      rayGrad.addColorStop(0.44, 'rgba(14, 165, 233, 0.12)');
      rayGrad.addColorStop(1.0, 'rgba(255, 255, 255, 0)');
    } else {
      rayGrad.addColorStop(0.0, 'rgba(255, 255, 255, 0.88)');
      rayGrad.addColorStop(0.16, 'rgba(246, 249, 242, 0.52)');
      rayGrad.addColorStop(0.42, 'rgba(182, 141, 58, 0.11)');
      rayGrad.addColorStop(1.0, 'rgba(255, 255, 255, 0)');
    }
    sctx.fillStyle = rayGrad;
    sctx.fillRect(0, 0, w, h);

    cachedPreset = preset;
    cachedDark = isDark;
  }

  function resize() {
    const nextW = window.innerWidth;
    const nextH = window.innerHeight;
    const nextDpr = nextW <= 768 ? 1 : Math.min(window.devicePixelRatio || 1, 1.25);
    if (nextW === w && nextH === h && nextDpr === dpr) return;

    w = nextW;
    h = nextH;
    dpr = nextDpr;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const preset = document.documentElement.getAttribute('data-style-theme') || 'obsidian';
    const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
    rebuildStaticLayer(preset, isDark);
  }

  function draw(time = 0) {
    if (w <= 0 || h <= 0) resize();
    const preset = document.documentElement.getAttribute('data-style-theme') || 'obsidian';
    const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
    if (preset !== cachedPreset || isDark !== cachedDark) {
      rebuildStaticLayer(preset, isDark);
    }

    ctx.clearRect(0, 0, w, h);
    if (sctx) ctx.drawImage(staticCanvas, 0, 0, w, h);

    const diag = Math.hypot(w, h);
    const ox = -32, oy = -32;

    ctx.save();
    ctx.translate(ox, oy);
    ctx.globalCompositeOperation = 'screen';
    const sprite = getBeamSprite(isDark);
    const rayIntensity = (preset === 'botanical' || preset === 'champagne') ? 0.65 : (isDark ? 1.0 : 1.3);
    const wScale = Math.max(0.75, w / 1280);
    for (let i = 0; i < volumetricRays.length; i++) {
      const ray = volumetricRays[i];
      const swayOffset = Math.sin(time * ray.speed + ray.phase) * ray.sway;
      const shimmer = 0.84 + 0.16 * Math.sin(time * ray.speed * 1.6 + ray.phase * 1.7);
      const theta = ray.angle + swayOffset;
      const len = diag * ray.length;
      const beamW = ray.width * wScale;

      ctx.save();
      ctx.rotate(theta - Math.PI * 0.5);
      ctx.globalAlpha = ray.alpha * shimmer * rayIntensity;
      ctx.drawImage(sprite, -beamW * 0.5, 0, beamW, len);
      ctx.restore();
    }
    ctx.restore();

    const moteBaseRgb = preset === 'arctic-noir'
      ? '186, 230, 253'
      : (isDark ? '255, 240, 192' : '255, 255, 255');
    const moteMaxA = isDark ? 0.65 : 0.60;

    for (let i = 0; i < godLightMotes.length; i++) {
      const m = godLightMotes[i];
      m.dist += m.vDist;
      m.angle += m.vAngle;
      if (m.dist > 0.68) {
        m.dist = 0.04;
        m.angle = 0.18 + Math.random() * 1.12;
      }
      if (m.angle < 0.12 || m.angle > 1.38) m.vAngle *= -1;

      const normDist = (m.dist - 0.04) / 0.64;
      const envelope = Math.sin(Math.max(0, Math.min(1, normDist)) * Math.PI);
      const twinkle = 0.45 + 0.55 * Math.sin(time * m.twinkleSpeed + m.phase);
      const alpha = envelope * twinkle * moteMaxA;

      if (alpha > 0.015) {
        const mx = ox + Math.cos(m.angle) * (m.dist * diag);
        const my = oy + Math.sin(m.angle) * (m.dist * diag);
        if (mx >= -10 && mx <= w + 10 && my >= -10 && my <= h + 10) {
          ctx.beginPath();
          ctx.arc(mx, my, m.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${moteBaseRgb}, ${alpha})`;
          ctx.fill();
        }
      }
    }

    const pal = ORB_PALETTES[preset] || ORB_PALETTES.obsidian;
    const cx = w > 1024 ? w * 0.72 : w * 0.5;
    const cy = h * 0.44;
    const baseRadius = Math.min(w, h) * 0.48;
    ctx.save();
    ctx.translate(cx, cy);

    for (let r = 0; r < 3; r++) {
      ctx.save();
      ctx.rotate(-0.42 + r * 0.28 + Math.sin(time * 0.00015 + r) * 0.04);
      ctx.beginPath();
      ctx.ellipse(0, 0, baseRadius * (0.72 + r * 0.22), baseRadius * (0.42 + r * 0.16), 0, 0, Math.PI * 2);
      ctx.strokeStyle = r % 2 === 0 ? pal[0] : pal[1];
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();
    }

    let lastGold = null;
    for (let i = 0; i < orbitalParticles.length; i++) {
      const p = orbitalParticles[i];
      p.angle += p.speed;
      const rx = baseRadius * p.rxFactor * 2.4;
      const ry = baseRadius * p.ryFactor * 2.4;
      const lx = Math.cos(p.angle) * rx;
      const ly = Math.sin(p.angle) * ry;
      const px = lx * p.cosT - ly * p.sinT;
      const py = lx * p.sinT + ly * p.cosT;
      const sx = cx + px;
      const sy = cy + py;

      if (sx < -6 || sx > w + 6 || sy < -6 || sy > h + 6) continue;

      if (p.isGold !== lastGold) {
        lastGold = p.isGold;
        ctx.fillStyle = p.isGold ? pal[2] : pal[3];
      }
      ctx.beginPath();
      ctx.arc(px, py, p.size, 0, Math.PI * 2);
      ctx.globalAlpha = p.alpha;
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    ctx.restore();
  }

  function loop(ts) {
    if (!document.hidden) {
      draw(ts);
    }
    rafId = requestAnimationFrame(loop);
  }

  function onResize() {
    if (resizeRafId !== null) return;
    resizeRafId = requestAnimationFrame(() => {
      resizeRafId = null;
      resize();
      draw(performance.now());
    });
  }

  resize();
  window.addEventListener('resize', onResize, { passive: true });
  rafId = requestAnimationFrame(loop);

  bgController = {
    redraw: () => draw(performance.now()),
    destroy: () => {
      if (rafId) cancelAnimationFrame(rafId);
      if (resizeRafId) cancelAnimationFrame(resizeRafId);
      window.removeEventListener('resize', onResize);
    }
  };
  return bgController;
}

/* ---------------- LUXURY 3D THREE.JS CHAOTIC TWIN DOUBLE-PENDULUM (Δθ₀ = 0.01 rad) ---------------- */
function initChaosEngine() {
  if (chaosController) return chaosController;

  const canvas = document.getElementById('chaosCanvas');
  const container = document.getElementById('chaosContainer');
  if (!canvas || !container) return null;

  if (typeof THREE === 'undefined') {
    return initChaos2DFallback(canvas, container);
  }

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
  } catch (_) {
    return initChaos2DFallback(canvas, container);
  }

  const toggleBtn = document.getElementById('simToggleBtn');
  const toggleIcon = document.getElementById('simToggleIcon');
  const resetBtn = document.getElementById('simResetBtn');
  const camBtn = document.getElementById('simCamBtn');
  const controlsFloat = container.querySelector('.chaos-controls-float');

  /* --- Physics Constants (Lagrangian RK4 Twin Systems, Δθ₀ = 0.01 rad) --- */
  const m1 = 1.0, m2 = 1.0;
  const l1 = 1.0, l2 = 0.92;
  const g  = 9.80665;
  const PERTURBATION = 0.01;
  const TIME_SCALE = 0.72;
  const Z_A = 0.16;
  const Z_B = -0.16;

  const INIT_A = [2.36, 2.82, 0.35, -0.45];
  const INIT_B = [2.36 + PERTURBATION, 2.82, 0.35, -0.45];

  const FIXED_DT = 0.002;
  const TRAIL_SAMPLE_DT = 0.008;
  const MAX_TRAIL_POINTS = 260;
  const MAX_INNER_TRAIL = 90;

  let stateA = [...INIT_A];
  let stateB = [...INIT_B];
  const trailA = [];
  const trailB = [];
  const innerA = [];
  const innerB = [];

  /* --- Lifecycle & View State --- */
  let w = 0, h = 0, dpr = 1;
  let userPaused = false;
  let isHomeActive = currentView === 'home';
  let isInViewport = true;
  let isPageVisible = !document.hidden;
  let contextLost = false;
  let rafId = null;
  let lastTs = null;
  let accumulator = 0;
  let trailTimer = 0;
  let elapsedSim = 0;
  let settleFrames = 0;

  /* --- Camera & Interaction State --- */
  const HERO_AZIMUTH = 0.28;
  const AUTO_ROTATE_SPEED = -0.26; // 👈 Speed in rad/sec (0 = off, 0.15 = slow, 0.8 = fast, negative = reverse)
  const HERO_POLAR = Math.PI * 0.5 - 0.10;
  let autoAzimuth = HERO_AZIMUTH;
  let targetAzimuth = HERO_AZIMUTH;
  let targetPolar = HERO_POLAR;
  let currentAzimuth = HERO_AZIMUTH;
  let currentPolar = HERO_POLAR;
  let userOrbited = false;
  let hoverParallaxX = 0;
  let hoverParallaxY = 0;
  let isOrbiting = false;
  let lastPtrX = 0;
  let lastPtrY = 0;
  let draggingSystem = null;
  let hoveredBob = null;
  let touchIntentPending = false;
  let lastHoverRaycastTs = 0;

  /* --- WebGL Renderer Configuration --- */
  const initIsCompact = (container.clientWidth || window.innerWidth) <= 768;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, initIsCompact ? 1.5 : 1.75));
  renderer.setClearColor(0x000000, 0);
  if ('outputColorSpace' in renderer && THREE.SRGBColorSpace) {
    renderer.outputColorSpace = THREE.SRGBColorSpace;
  }
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.22;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = initIsCompact ? THREE.PCFShadowMap : THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 45);

  /* --- Procedural In-Memory Textures (Zero External Assets) --- */
  function createBrushedMetalTexture() {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 256;
    const cx = c.getContext('2d');
    cx.fillStyle = '#888888';
    cx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 650; i++) {
      const y = Math.random() * 256;
      const x = Math.random() * 256;
      const len = 24 + Math.random() * 140;
      const shade = 110 + Math.floor(Math.random() * 75);
      cx.strokeStyle = `rgba(${shade},${shade},${shade},0.22)`;
      cx.lineWidth = 0.6 + Math.random() * 1.1;
      cx.beginPath();
      cx.moveTo(x, y);
      cx.lineTo(x + len, y);
      cx.stroke();
    }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(2, 2);
    return tex;
  }

  function createGlowSpriteTexture() {
    const c = document.createElement('canvas');
    c.width = 128;
    c.height = 128;
    const cx = c.getContext('2d');
    const grad = cx.createRadialGradient(64, 64, 2, 64, 64, 62);
    grad.addColorStop(0.0, 'rgba(255,255,255,1.0)');
    grad.addColorStop(0.18, 'rgba(255,255,255,0.68)');
    grad.addColorStop(0.45, 'rgba(255,255,255,0.20)');
    grad.addColorStop(0.75, 'rgba(255,255,255,0.04)');
    grad.addColorStop(1.0, 'rgba(255,255,255,0.0)');
    cx.fillStyle = grad;
    cx.fillRect(0, 0, 128, 128);
    const tex = new THREE.CanvasTexture(c);
    if ('colorSpace' in tex && THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  function createDialTexture() {
    const size = 1024;
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const cx = c.getContext('2d');
    const mid = size * 0.5;
    cx.clearRect(0, 0, size, size);

    const rOut = mid * 0.992;
    const rIn = mid * (1.76 / 2.08);
    cx.strokeStyle = 'rgba(255, 255, 255, 0.45)';
    cx.lineWidth = 2.2;
    cx.beginPath();
    cx.arc(mid, mid, rOut - 4, 0, Math.PI * 2);
    cx.stroke();
    cx.beginPath();
    cx.arc(mid, mid, rIn + 4, 0, Math.PI * 2);
    cx.stroke();

    for (let i = 0; i < 180; i++) {
      const a = (i * Math.PI * 2) / 180;
      const isMajor = i % 15 === 0;
      const isMid = i % 5 === 0;
      const len = isMajor ? 22 : (isMid ? 13 : 6);
      cx.strokeStyle = isMajor ? 'rgba(255, 232, 165, 0.85)' : 'rgba(255, 255, 255, 0.32)';
      cx.lineWidth = isMajor ? 2.6 : 1.2;
      cx.beginPath();
      cx.moveTo(mid + Math.cos(a) * (rOut - 8), mid + Math.sin(a) * (rOut - 8));
      cx.lineTo(mid + Math.cos(a) * (rOut - 8 - len), mid + Math.sin(a) * (rOut - 8 - len));
      cx.stroke();
    }

    const tex = new THREE.CanvasTexture(c);
    tex.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());
    if ('colorSpace' in tex && THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  function buildStudioEnvTarget(pmremGen, mode) {
    const envScene = new THREE.Scene();
    const disposables = [];

    const domeGeo = new THREE.SphereGeometry(14, 24, 16);
    const domeMat = new THREE.MeshBasicMaterial({
      color: mode === 'dark' ? 0x060a14 : 0xdde7f5,
      side: THREE.BackSide
    });
    envScene.add(new THREE.Mesh(domeGeo, domeMat));
    disposables.push(domeGeo, domeMat);

    const panelGeo = new THREE.PlaneGeometry(1, 1);
    disposables.push(panelGeo);

    const panels = mode === 'dark'
      ? [
          { pos: [0, 6.2, 2.5], scale: [9, 6, 1], rgb: [4.8, 4.2, 3.0] },
          { pos: [-6.5, 1.8, 3.5], scale: [4.5, 9, 1], rgb: [3.8, 2.5, 0.8] },
          { pos: [6.5, 1.0, -2.0], scale: [4.5, 9, 1], rgb: [0.9, 2.9, 4.5] },
          { pos: [0, -6.2, 1.5], scale: [8, 4, 1], rgb: [1.5, 0.8, 2.6] }
        ]
      : [
          { pos: [0, 6.2, 2.5], scale: [10, 7, 1], rgb: [3.4, 3.4, 3.6] },
          { pos: [-6.5, 1.8, 3.5], scale: [5, 9, 1], rgb: [2.8, 2.1, 1.1] },
          { pos: [6.5, 1.0, -2.0], scale: [5, 9, 1], rgb: [1.2, 2.4, 3.6] },
          { pos: [0, -6.2, 1.5], scale: [8, 4, 1], rgb: [1.8, 1.9, 2.2] }
        ];

    panels.forEach(p => {
      const m = new THREE.MeshBasicMaterial({
        color: new THREE.Color(p.rgb[0], p.rgb[1], p.rgb[2]),
        toneMapped: false,
        side: THREE.DoubleSide
      });
      const mesh = new THREE.Mesh(panelGeo, m);
      mesh.position.set(p.pos[0], p.pos[1], p.pos[2]);
      mesh.scale.set(p.scale[0], p.scale[1], p.scale[2]);
      mesh.lookAt(0, 0, 0);
      envScene.add(mesh);
      disposables.push(m);
    });

    const rt = pmremGen.fromScene(envScene, 0.04);
    disposables.forEach(d => d.dispose());
    return rt;
  }

  const brushedTex = createBrushedMetalTexture();
  const glowTex = createGlowSpriteTexture();
  const dialTex = createDialTexture();

  const pmremGenerator = new THREE.PMREMGenerator(renderer);
  const envTargetDark = buildStudioEnvTarget(pmremGenerator, 'dark');
  const envTargetLight = buildStudioEnvTarget(pmremGenerator, 'light');
  pmremGenerator.dispose();

  /* --- Studio Lighting --- */
  const hemiLight = new THREE.HemisphereLight(0xdbeafe, 0x1e1b4b, 0.8);
  scene.add(hemiLight);

  const keyLight = new THREE.DirectionalLight(0xfff4d6, 2.4);
  keyLight.position.set(-3.8, 5.2, 6.4);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(initIsCompact ? 512 : 1024, initIsCompact ? 512 : 1024);
  keyLight.shadow.camera.near = 1;
  keyLight.shadow.camera.far = 16;
  keyLight.shadow.camera.left = -3;
  keyLight.shadow.camera.right = 3;
  keyLight.shadow.camera.top = 3;
  keyLight.shadow.camera.bottom = -3;
  keyLight.shadow.bias = -0.0005;
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0x38bdf8, 2.0);
  rimLight.position.set(4.8, -1.6, -4.5);
  scene.add(rimLight);

  const chamberGroup = new THREE.Group();
  scene.add(chamberGroup);

  /* --- Luxury Shared Materials --- */
  const outerBezelMat = new THREE.MeshPhysicalMaterial({
    color: 0x151c2f,
    metalness: 0.90,
    roughness: 0.24,
    clearcoat: 0.65,
    clearcoatRoughness: 0.12,
    roughnessMap: brushedTex,
    bumpMap: brushedTex,
    bumpScale: 0.0035,
    envMapIntensity: 1.45
  });

  const goldTrimMat = new THREE.MeshPhysicalMaterial({
    color: 0xe8bd52,
    metalness: 0.96,
    roughness: 0.16,
    clearcoat: 0.50,
    clearcoatRoughness: 0.08,
    roughnessMap: brushedTex,
    bumpMap: brushedTex,
    bumpScale: 0.0025,
    envMapIntensity: 1.65
  });

  const armMatA = new THREE.MeshPhysicalMaterial({
    color: 0xdfb045,
    metalness: 0.95,
    roughness: 0.19,
    clearcoat: 0.55,
    clearcoatRoughness: 0.10,
    roughnessMap: brushedTex,
    envMapIntensity: 1.55
  });

  const armMatB = new THREE.MeshPhysicalMaterial({
    color: 0x3b4d70,
    metalness: 0.92,
    roughness: 0.20,
    clearcoat: 0.60,
    clearcoatRoughness: 0.10,
    roughnessMap: brushedTex,
    envMapIntensity: 1.55
  });

  const dialPlateMat = new THREE.MeshBasicMaterial({
    map: dialTex,
    color: 0x7dd3fc,
    transparent: true,
    opacity: 0.22,
    depthWrite: false,
    side: THREE.DoubleSide
  });

  const inlayMatA = new THREE.MeshStandardMaterial({
    color: 0xfde68a,
    emissive: 0xf59e0b,
    emissiveIntensity: 1.4,
    roughness: 0.25,
    metalness: 0.2
  });

  const inlayMatB = new THREE.MeshStandardMaterial({
    color: 0xbae6fd,
    emissive: 0x38bdf8,
    emissiveIntensity: 1.4,
    roughness: 0.25,
    metalness: 0.2
  });

  const coreMatA = new THREE.MeshStandardMaterial({
    color: 0xfffbeb,
    emissive: 0xfbbf24,
    emissiveIntensity: 2.3,
    roughness: 0.12,
    metalness: 0.1
  });

  const coreMatB = new THREE.MeshStandardMaterial({
    color: 0xecfeff,
    emissive: 0x22d3ee,
    emissiveIntensity: 2.3,
    roughness: 0.12,
    metalness: 0.1
  });

  const shellMatA = new THREE.MeshPhysicalMaterial({
    color: 0xfb7185,
    metalness: 0.08,
    roughness: 0.04,
    transparent: true,
    opacity: 0.56,
    clearcoat: 1.0,
    clearcoatRoughness: 0.03,
    reflectivity: 1.0,
    envMapIntensity: 2.2
  });

  const shellMatB = new THREE.MeshPhysicalMaterial({
    color: 0x38bdf8,
    metalness: 0.08,
    roughness: 0.04,
    transparent: true,
    opacity: 0.56,
    clearcoat: 1.0,
    clearcoatRoughness: 0.03,
    reflectivity: 1.0,
    envMapIntensity: 2.2
  });

  /* --- 1. Horological Astrolabe Housing --- */
  const sculptureGroup = new THREE.Group();
  chamberGroup.add(sculptureGroup);

  const outerBezel = new THREE.Mesh(new THREE.TorusGeometry(2.16, 0.044, 28, 128), outerBezelMat);
  outerBezel.receiveShadow = true;
  sculptureGroup.add(outerBezel);

  const goldFillet = new THREE.Mesh(new THREE.TorusGeometry(2.085, 0.015, 20, 128), goldTrimMat);
  goldFillet.position.z = 0.02;
  sculptureGroup.add(goldFillet);

  const rearTrack = new THREE.Mesh(new THREE.TorusGeometry(1.94, 0.014, 18, 128), outerBezelMat);
  rearTrack.position.z = -0.30;
  rearTrack.receiveShadow = true;
  sculptureGroup.add(rearTrack);

  const dialRing = new THREE.Mesh(new THREE.RingGeometry(1.76, 2.08, 128), dialPlateMat);
  dialRing.position.z = -0.27;
  sculptureGroup.add(dialRing);

  const tickGeo = new THREE.BoxGeometry(0.016, 0.075, 0.032);
  const tickMesh = new THREE.InstancedMesh(tickGeo, goldTrimMat, 24);
  const dummyObj = new THREE.Object3D();
  for (let i = 0; i < 24; i++) {
    const a = (i * Math.PI * 2) / 24;
    const isMajor = i % 6 === 0;
    dummyObj.position.set(Math.cos(a) * 2.02, Math.sin(a) * 2.02, 0.03);
    dummyObj.rotation.set(0, 0, a + Math.PI * 0.5);
    dummyObj.scale.set(isMajor ? 1.5 : 0.85, isMajor ? 1.45 : 0.85, isMajor ? 1.3 : 1.0);
    dummyObj.updateMatrix();
    tickMesh.setMatrixAt(i, dummyObj.matrix);
  }
  tickMesh.instanceMatrix.needsUpdate = true;
  sculptureGroup.add(tickMesh);

  const jewelGeo = new THREE.OctahedronGeometry(0.052, 0);
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2;
    const jMesh = new THREE.Mesh(jewelGeo, i % 2 === 0 ? shellMatA : shellMatB);
    jMesh.position.set(Math.cos(a) * 2.16, Math.sin(a) * 2.16, 0.05);
    jMesh.scale.set(0.85, 0.85, 0.65);
    sculptureGroup.add(jMesh);
  }

  const bridgeGeo = new THREE.CylinderGeometry(0.013, 0.022, 1.94, 16);
  for (let i = 0; i < 3; i++) {
    const a = Math.PI * 0.5 + (i * Math.PI * 2) / 3;
    const bridge = new THREE.Mesh(bridgeGeo, outerBezelMat);
    bridge.position.set(Math.cos(a) * 0.97, Math.sin(a) * 0.97, -0.30);
    bridge.rotation.z = a - Math.PI * 0.5;
    bridge.receiveShadow = true;
    sculptureGroup.add(bridge);
  }

  const axleShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.64, 32), outerBezelMat);
  axleShaft.rotation.x = Math.PI * 0.5;
  axleShaft.position.z = -0.02;
  sculptureGroup.add(axleShaft);

  [-0.30, Z_B, 0.0, Z_A].forEach((zPos, idx) => {
    const collar = new THREE.Mesh(
      new THREE.CylinderGeometry(idx === 2 ? 0.068 : 0.056, idx === 2 ? 0.068 : 0.056, 0.038, 32),
      goldTrimMat
    );
    collar.rotation.x = Math.PI * 0.5;
    collar.position.z = zPos;
    sculptureGroup.add(collar);
  });

  const pivotJewelCap = new THREE.Mesh(new THREE.SphereGeometry(0.050, 28, 28), shellMatA);
  pivotJewelCap.position.z = 0.27;
  pivotJewelCap.scale.set(1, 1, 0.55);
  sculptureGroup.add(pivotJewelCap);

  const pivotCoreGlow = new THREE.Mesh(new THREE.SphereGeometry(0.026, 20, 20), coreMatA);
  pivotCoreGlow.position.z = 0.255;
  sculptureGroup.add(pivotCoreGlow);

  /* --- 2. Machined Skeleton Pendulum Arms & Hero Jewel Bobs --- */
  function createArmAssembly(length, armMat, inlayMat) {
    const group = new THREE.Group();

    const railLen = length;
    const railGeo = new THREE.CylinderGeometry(0.011, 0.0085, railLen, 16);
    const tilt = Math.atan2(0.011, railLen);

    const leftRail = new THREE.Mesh(railGeo, armMat);
    leftRail.position.set(-0.019, -railLen * 0.5, 0);
    leftRail.rotation.z = tilt;
    leftRail.castShadow = true;
    group.add(leftRail);

    const rightRail = new THREE.Mesh(railGeo, armMat);
    rightRail.position.set(0.019, -railLen * 0.5, 0);
    rightRail.rotation.z = -tilt;
    rightRail.castShadow = true;
    group.add(rightRail);

    const filGeo = new THREE.CylinderGeometry(0.0045, 0.0045, railLen * 0.84, 12);
    const filament = new THREE.Mesh(filGeo, inlayMat);
    filament.position.set(0, -railLen * 0.5, 0);
    group.add(filament);

    [0.35, 0.70].forEach(frac => {
      const wBrace = 0.036 * (1 - frac * 0.35);
      const brace = new THREE.Mesh(new THREE.BoxGeometry(wBrace, 0.014, 0.018), goldTrimMat);
      brace.position.set(0, -railLen * frac, 0);
      group.add(brace);
    });

    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.044, 0.034, 24), armMat);
    hub.rotation.x = Math.PI * 0.5;
    group.add(hub);

    return group;
  }

  function createJoint1(armMat, coreMat, shellMat, spriteTint) {
    const group = new THREE.Group();
    const housing = new THREE.Mesh(new THREE.TorusGeometry(0.056, 0.011, 16, 36), armMat);
    group.add(housing);

    const core = new THREE.Mesh(new THREE.SphereGeometry(0.032, 24, 24), coreMat);
    group.add(core);

    const shell = new THREE.Mesh(new THREE.SphereGeometry(0.052, 28, 28), shellMat);
    group.add(shell);

    const spriteMat = new THREE.SpriteMaterial({
      map: glowTex,
      color: spriteTint,
      transparent: true,
      opacity: 0.42,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const halo = new THREE.Sprite(spriteMat);
    halo.scale.set(0.32, 0.32, 1);
    group.add(halo);

    return { group, halo, spriteMat };
  }

  function createHeroBob(armMat, coreMat, shellMat, spriteTint, lightTint) {
    const group = new THREE.Group();

    const core = new THREE.Mesh(new THREE.SphereGeometry(0.056, 32, 32), coreMat);
    group.add(core);

    const shell = new THREE.Mesh(new THREE.SphereGeometry(0.096, 42, 42), shellMat);
    shell.castShadow = true;
    group.add(shell);

    const gyro1 = new THREE.Mesh(new THREE.TorusGeometry(0.128, 0.008, 16, 48), goldTrimMat);
    gyro1.rotation.x = 0.65;
    group.add(gyro1);

    const gyro2 = new THREE.Mesh(new THREE.TorusGeometry(0.148, 0.006, 14, 48), armMat);
    gyro2.rotation.y = 0.85;
    group.add(gyro2);

    const spriteMat = new THREE.SpriteMaterial({
      map: glowTex,
      color: spriteTint,
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const halo = new THREE.Sprite(spriteMat);
    halo.scale.set(0.68, 0.68, 1);
    group.add(halo);

    const bobLight = new THREE.PointLight(lightTint, 1.5, 3.6, 2.0);
    group.add(bobLight);

    return { group, gyro1, gyro2, halo, spriteMat, bobLight };
  }

  function createPendulumSystem(zPlane, armMat, inlayMat, coreMat, shellMat, spriteTint, lightTint, sysId) {
    const sysGroup = new THREE.Group();
    chamberGroup.add(sysGroup);

    const arm1 = createArmAssembly(l1, armMat, inlayMat);
    arm1.position.z = zPlane;
    sysGroup.add(arm1);

    const joint1 = createJoint1(armMat, coreMat, shellMat, spriteTint);
    joint1.group.position.z = zPlane;
    sysGroup.add(joint1.group);

    const arm2 = createArmAssembly(l2, armMat, inlayMat);
    arm2.position.z = zPlane;
    sysGroup.add(arm2);

    const bob2 = createHeroBob(armMat, coreMat, shellMat, spriteTint, lightTint);
    bob2.group.position.z = zPlane;
    sysGroup.add(bob2.group);

    const hitMat = new THREE.MeshBasicMaterial({ visible: false });
    const hitGeo1 = new THREE.SphereGeometry(0.20, 12, 12);
    const hitGeo2 = new THREE.SphereGeometry(0.25, 12, 12);

    const hit1 = new THREE.Mesh(hitGeo1, hitMat);
    hit1.userData = { sys: sysId, bob: 1, zPlane };
    hit1.position.z = zPlane;
    sysGroup.add(hit1);

    const hit2 = new THREE.Mesh(hitGeo2, hitMat);
    hit2.userData = { sys: sysId, bob: 2, zPlane };
    hit2.position.z = zPlane;
    sysGroup.add(hit2);

    return { sysGroup, arm1, arm2, joint1, bob2, hit1, hit2 };
  }

  const sysA = createPendulumSystem(Z_A, armMatA, inlayMatA, coreMatA, shellMatA, 0xfbbf24, 0xf59e0b, 'A');
  const sysB = createPendulumSystem(Z_B, armMatB, inlayMatB, coreMatB, shellMatB, 0x38bdf8, 0x22d3ee, 'B');
  const hitTargets = [sysA.hit1, sysA.hit2, sysB.hit1, sysB.hit2];

  /* --- 3. Custom GLSL 3D Volumetric Ribbon Trails --- */
  const ribbonVertexShader = /* glsl */`
    attribute float aProgress;
    varying vec2 vUv;
    varying float vProgress;
    void main() {
      vUv = uv;
      vProgress = aProgress;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `;

  const ribbonFragmentShader = /* glsl */`
    uniform vec3 uStop0;
    uniform vec3 uStop1;
    uniform vec3 uStop2;
    uniform vec3 uStop3;
    uniform float uOpacity;
    uniform float uGlowMix;
    varying vec2 vUv;
    varying float vProgress;

    vec3 sampleGradient(float t) {
      float c = clamp(t, 0.0, 1.0) * 3.0;
      if (c < 1.0) return mix(uStop0, uStop1, c);
      if (c < 2.0) return mix(uStop1, uStop2, c - 1.0);
      return mix(uStop2, uStop3, c - 2.0);
    }

    void main() {
      float dist = abs(vUv.x - 0.5) * 2.0;
      float edgeFade = smoothstep(1.0, 0.12, dist);
      float core = exp(-dist * dist * 11.0);
      float aura = pow(max(0.0, 1.0 - dist), 2.1);

      vec3 baseCol = sampleGradient(vProgress);
      vec3 hotCore = mix(baseCol, vec3(1.0), 0.78 * core * vProgress);
      vec3 finalCol = mix(baseCol, hotCore, uGlowMix);

      float tailFade = pow(clamp(vProgress, 0.0, 1.0), 1.45);
      float alpha = tailFade * (aura * 0.56 + core * 0.94) * edgeFade * uOpacity;

      if (alpha < 0.003) discard;
      gl_FragColor = vec4(finalCol, alpha);
    }
  `;

  function createRibbonSystem(maxPts, initialStops, initialOpacity) {
    const positions = new Float32Array(maxPts * 2 * 3);
    const uvs = new Float32Array(maxPts * 2 * 2);
    const progress = new Float32Array(maxPts * 2);
    const indices = new Uint16Array((maxPts - 1) * 6);

    for (let i = 0; i < maxPts - 1; i++) {
      const v0 = i * 2;
      const v1 = i * 2 + 1;
      const v2 = (i + 1) * 2;
      const v3 = (i + 1) * 2 + 1;
      const idx = i * 6;
      indices[idx + 0] = v0;
      indices[idx + 1] = v1;
      indices[idx + 2] = v2;
      indices[idx + 3] = v1;
      indices[idx + 4] = v3;
      indices[idx + 5] = v2;
    }

    const geometry = new THREE.BufferGeometry();
    const posAttr = new THREE.BufferAttribute(positions, 3);
    const uvAttr = new THREE.BufferAttribute(uvs, 2);
    const progAttr = new THREE.BufferAttribute(progress, 1);
    posAttr.setUsage(THREE.DynamicDrawUsage);
    uvAttr.setUsage(THREE.DynamicDrawUsage);
    progAttr.setUsage(THREE.DynamicDrawUsage);

    geometry.setAttribute('position', posAttr);
    geometry.setAttribute('uv', uvAttr);
    geometry.setAttribute('aProgress', progAttr);
    geometry.setIndex(new THREE.BufferAttribute(indices, 1));
    geometry.setDrawRange(0, 0);

    const material = new THREE.ShaderMaterial({
      uniforms: {
        uStop0: { value: new THREE.Color(initialStops[0]) },
        uStop1: { value: new THREE.Color(initialStops[1]) },
        uStop2: { value: new THREE.Color(initialStops[2]) },
        uStop3: { value: new THREE.Color(initialStops[3]) },
        uOpacity: { value: initialOpacity },
        uGlowMix: { value: 1.0 }
      },
      vertexShader: ribbonVertexShader,
      fragmentShader: ribbonFragmentShader,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide
    });

    const mesh = new THREE.Mesh(geometry, material);
    mesh.frustumCulled = false;
    chamberGroup.add(mesh);

    return { mesh, geometry, material, posAttr, uvAttr, progAttr, positions, uvs, progress, maxPts };
  }

  const innerRibbonA = createRibbonSystem(MAX_INNER_TRAIL, [0xb45309, 0xd97706, 0xf59e0b, 0xfef3c7], 0.34);
  const innerRibbonB = createRibbonSystem(MAX_INNER_TRAIL, [0x3730a3, 0x3b82f6, 0x38bdf8, 0xe0f2fe], 0.34);
  const outerRibbonA = createRibbonSystem(MAX_TRAIL_POINTS, [0xbe185d, 0xf43f5e, 0xf97316, 0xfef08a], 0.94);
  const outerRibbonB = createRibbonSystem(MAX_TRAIL_POINTS, [0x7e22ce, 0x6366f1, 0x38bdf8, 0xe0f2fe], 0.96);

  const tmpCamPos = new THREE.Vector3();

  function updateRibbon(points, ribbon, baseHalfWidth) {
    const count = Math.min(points.length, ribbon.maxPts);
    if (count < 2) {
      ribbon.geometry.setDrawRange(0, 0);
      return;
    }

    tmpCamPos.copy(camera.position);
    const { positions, uvs, progress } = ribbon;

    for (let i = 0; i < count; i++) {
      const p = points[i];
      const pPrev = points[i > 0 ? i - 1 : 0];
      const pNext = points[i < count - 1 ? i + 1 : count - 1];

      let tx = pNext.x - pPrev.x;
      let ty = pNext.y - pPrev.y;
      let tz = pNext.z - pPrev.z;
      const tLen = Math.hypot(tx, ty, tz);
      if (tLen > 1e-6) {
        tx /= tLen; ty /= tLen; tz /= tLen;
      } else {
        tx = 1; ty = 0; tz = 0;
      }

      let vx = tmpCamPos.x - p.x;
      let vy = tmpCamPos.y - p.y;
      let vz = tmpCamPos.z - p.z;
      const vLen = Math.hypot(vx, vy, vz) || 1;
      vx /= vLen; vy /= vLen; vz /= vLen;

      let sx = ty * vz - tz * vy;
      let sy = tz * vx - tx * vz;
      let sz = tx * vy - ty * vx;
      const sLen = Math.hypot(sx, sy, sz);
      if (sLen > 1e-5) {
        sx /= sLen; sy /= sLen; sz /= sLen;
      } else {
        sx = 0; sy = 1; sz = 0;
      }

      const u = i / (count - 1);
      const widthScale = 0.22 + 0.78 * Math.pow(u, 0.75);
      const hw = baseHalfWidth * widthScale;

      const vIdx = i * 6;
      positions[vIdx + 0] = p.x - sx * hw;
      positions[vIdx + 1] = p.y - sy * hw;
      positions[vIdx + 2] = p.z - sz * hw;

      positions[vIdx + 3] = p.x + sx * hw;
      positions[vIdx + 4] = p.y + sy * hw;
      positions[vIdx + 5] = p.z + sz * hw;

      const uvIdx = i * 4;
      uvs[uvIdx + 0] = 0; uvs[uvIdx + 1] = u;
      uvs[uvIdx + 2] = 1; uvs[uvIdx + 3] = u;

      const pIdx = i * 2;
      progress[pIdx + 0] = u;
      progress[pIdx + 1] = u;
    }

    ribbon.posAttr.needsUpdate = true;
    ribbon.uvAttr.needsUpdate = true;
    ribbon.progAttr.needsUpdate = true;
    ribbon.geometry.setDrawRange(0, (count - 1) * 6);
  }

  /* --- 4. Floating Volumetric Energy Motes --- */
  const DUST_COUNT = 84;
  const dustPos = new Float32Array(DUST_COUNT * 3);
  const dustPhase = new Float32Array(DUST_COUNT);
  const dustMix = new Float32Array(DUST_COUNT);
  for (let i = 0; i < DUST_COUNT; i++) {
    const r = 1.1 + Math.random() * 1.85;
    const theta = Math.random() * Math.PI * 2;
    dustPos[i * 3 + 0] = Math.cos(theta) * r;
    dustPos[i * 3 + 1] = Math.sin(theta) * r;
    dustPos[i * 3 + 2] = (Math.random() - 0.5) * 2.2;
    dustPhase[i] = Math.random() * Math.PI * 2;
    dustMix[i] = Math.random();
  }
  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
  dustGeo.setAttribute('aPhase', new THREE.BufferAttribute(dustPhase, 1));
  dustGeo.setAttribute('aMix', new THREE.BufferAttribute(dustMix, 1));

  const dustMat = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uColA: { value: new THREE.Color(0xfbbf24) },
      uColB: { value: new THREE.Color(0x38bdf8) },
      uOpacity: { value: 0.72 }
    },
    vertexShader: /* glsl */`
      attribute float aPhase;
      attribute float aMix;
      uniform float uTime;
      varying float vMix;
      varying float vTwinkle;
      void main() {
        vMix = aMix;
        vTwinkle = 0.45 + 0.55 * sin(uTime * 1.4 + aPhase);
        vec3 p = position;
        p.y += sin(uTime * 0.45 + aPhase) * 0.08;
        p.x += cos(uTime * 0.35 + aPhase * 1.3) * 0.06;
        vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
        gl_PointSize = (24.0 + 18.0 * vTwinkle) / -mvPosition.z;
        gl_Position = projectionMatrix * mvPosition;
      }
    `,
    fragmentShader: /* glsl */`
      uniform vec3 uColA;
      uniform vec3 uColB;
      uniform float uOpacity;
      varying float vMix;
      varying float vTwinkle;
      void main() {
        vec2 c = gl_PointCoord - vec2(0.5);
        float d = length(c) * 2.0;
        if (d > 1.0) discard;
        float glow = exp(-d * d * 4.5);
        vec3 col = mix(uColA, uColB, vMix);
        gl_FragColor = vec4(col, glow * vTwinkle * uOpacity);
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending
  });
  const dustPoints = new THREE.Points(dustGeo, dustMat);
  dustPoints.frustumCulled = false;
  chamberGroup.add(dustPoints);

  /* --- Theme Adaptation (Obsidian Luxury Dark vs Satin Platinum Light) --- */
  function applySceneTheme() {
    const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
    scene.environment = isDark ? envTargetDark.texture : envTargetLight.texture;
    renderer.toneMappingExposure = isDark ? 1.22 : 1.04;

    const setRibbonTheme = (r, stops, op, glowMix, blend) => {
      r.material.uniforms.uStop0.value.setHex(stops[0]);
      r.material.uniforms.uStop1.value.setHex(stops[1]);
      r.material.uniforms.uStop2.value.setHex(stops[2]);
      r.material.uniforms.uStop3.value.setHex(stops[3]);
      r.material.uniforms.uOpacity.value = op;
      r.material.uniforms.uGlowMix.value = glowMix;
      if (r.material.blending !== blend) {
        r.material.blending = blend;
        r.material.needsUpdate = true;
      }
    };

    if (isDark) {
      hemiLight.color.setHex(0xdbeafe);
      hemiLight.groundColor.setHex(0x1e1b4b);
      hemiLight.intensity = 0.78;
      keyLight.color.setHex(0xfff4d6);
      keyLight.intensity = 2.45;
      rimLight.color.setHex(0x38bdf8);
      rimLight.intensity = 2.05;

      outerBezelMat.color.setHex(0x151c2f);
      outerBezelMat.roughness = 0.24;
      goldTrimMat.color.setHex(0xe8bd52);
      armMatA.color.setHex(0xdfb045);
      armMatB.color.setHex(0x3b4d70);
      dialPlateMat.color.setHex(0x7dd3fc);
      dialPlateMat.opacity = 0.22;

      coreMatA.emissive.setHex(0xfbbf24);
      coreMatA.emissiveIntensity = 2.3;
      coreMatB.emissive.setHex(0x22d3ee);
      coreMatB.emissiveIntensity = 2.3;
      shellMatA.color.setHex(0xfb7185);
      shellMatB.color.setHex(0x38bdf8);

      sysA.joint1.spriteMat.opacity = 0.44;
      sysA.bob2.spriteMat.opacity = 0.74;
      sysB.joint1.spriteMat.opacity = 0.44;
      sysB.bob2.spriteMat.opacity = 0.74;
      sysA.bob2.bobLight.intensity = 1.55;
      sysB.bob2.bobLight.intensity = 1.55;

      setRibbonTheme(outerRibbonA, [0xbe185d, 0xf43f5e, 0xf97316, 0xfef08a], 0.94, 1.0, THREE.AdditiveBlending);
      setRibbonTheme(outerRibbonB, [0x7e22ce, 0x6366f1, 0x38bdf8, 0xe0f2fe], 0.96, 1.0, THREE.AdditiveBlending);
      setRibbonTheme(innerRibbonA, [0xb45309, 0xd97706, 0xf59e0b, 0xfef3c7], 0.34, 0.85, THREE.AdditiveBlending);
      setRibbonTheme(innerRibbonB, [0x3730a3, 0x3b82f6, 0x38bdf8, 0xe0f2fe], 0.34, 0.85, THREE.AdditiveBlending);

      dustMat.uniforms.uColA.value.setHex(0xfbbf24);
      dustMat.uniforms.uColB.value.setHex(0x38bdf8);
      dustMat.uniforms.uOpacity.value = 0.72;
      if (dustMat.blending !== THREE.AdditiveBlending) {
        dustMat.blending = THREE.AdditiveBlending;
        dustMat.needsUpdate = true;
      }
    } else {
      hemiLight.color.setHex(0xffffff);
      hemiLight.groundColor.setHex(0xcbd5e1);
      hemiLight.intensity = 1.05;
      keyLight.color.setHex(0xfff9ee);
      keyLight.intensity = 2.05;
      rimLight.color.setHex(0x0284c7);
      rimLight.intensity = 1.45;

      outerBezelMat.color.setHex(0xd4dde9);
      outerBezelMat.roughness = 0.19;
      goldTrimMat.color.setHex(0xc88212);
      armMatA.color.setHex(0xc67f12);
      armMatB.color.setHex(0x2d4b7a);
      dialPlateMat.color.setHex(0x1e293b);
      dialPlateMat.opacity = 0.12;

      coreMatA.emissive.setHex(0xd97706);
      coreMatA.emissiveIntensity = 1.65;
      coreMatB.emissive.setHex(0x0284c7);
      coreMatB.emissiveIntensity = 1.65;
      shellMatA.color.setHex(0xe11d48);
      shellMatB.color.setHex(0x0284c7);

      sysA.joint1.spriteMat.opacity = 0.22;
      sysA.bob2.spriteMat.opacity = 0.36;
      sysB.joint1.spriteMat.opacity = 0.22;
      sysB.bob2.spriteMat.opacity = 0.36;
      sysA.bob2.bobLight.intensity = 0.75;
      sysB.bob2.bobLight.intensity = 0.75;

      setRibbonTheme(outerRibbonA, [0x881337, 0xbe123c, 0xd97706, 0xf59e0b], 0.88, 0.22, THREE.NormalBlending);
      setRibbonTheme(outerRibbonB, [0x4c1d95, 0x1d4ed8, 0x0284c7, 0x06b6d4], 0.88, 0.22, THREE.NormalBlending);
      setRibbonTheme(innerRibbonA, [0x92400e, 0xb45309, 0xd97706, 0xf59e0b], 0.26, 0.18, THREE.NormalBlending);
      setRibbonTheme(innerRibbonB, [0x1e3a8a, 0x1d4ed8, 0x0284c7, 0x0891b2], 0.26, 0.18, THREE.NormalBlending);

      dustMat.uniforms.uColA.value.setHex(0xc6770a);
      dustMat.uniforms.uColB.value.setHex(0x0284c7);
      dustMat.uniforms.uOpacity.value = 0.42;
      if (dustMat.blending !== THREE.NormalBlending) {
        dustMat.blending = THREE.NormalBlending;
        dustMat.needsUpdate = true;
      }
    }
  }

  /* --- Physics Integration (Exact RK4) --- */
  function wrapPi(a) {
    return ((((a + Math.PI) % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI)) - Math.PI;
  }

  const _k1 = new Float64Array(4), _k2 = new Float64Array(4);
  const _k3 = new Float64Array(4), _k4 = new Float64Array(4);
  const _tmpS = new Float64Array(4);

  function derivativesInto(s, out) {
    const a1 = s[0], a2 = s[1], v1 = s[2], v2 = s[3];
    const delta = a1 - a2;
    const sinD = Math.sin(delta);
    const cosD = Math.cos(delta);
    const denomBase = 2 * m1 + m2 - m2 * Math.cos(2 * delta);

    out[0] = v1;
    out[1] = v2;
    out[2] = (
      -g * (2 * m1 + m2) * Math.sin(a1)
      - m2 * g * Math.sin(a1 - 2 * a2)
      - 2 * sinD * m2 * (v2 * v2 * l2 + v1 * v1 * l1 * cosD)
    ) / (l1 * denomBase);
    out[3] = (
      2 * sinD * (
        v1 * v1 * l1 * (m1 + m2)
        + g * (m1 + m2) * Math.cos(a1)
        + v2 * v2 * l2 * m2 * cosD
      )
    ) / (l2 * denomBase);
  }

  function rk4StepState(s, dt) {
    const hdt = 0.5 * dt;
    derivativesInto(s, _k1);

    _tmpS[0] = s[0] + hdt * _k1[0]; _tmpS[1] = s[1] + hdt * _k1[1];
    _tmpS[2] = s[2] + hdt * _k1[2]; _tmpS[3] = s[3] + hdt * _k1[3];
    derivativesInto(_tmpS, _k2);

    _tmpS[0] = s[0] + hdt * _k2[0]; _tmpS[1] = s[1] + hdt * _k2[1];
    _tmpS[2] = s[2] + hdt * _k2[2]; _tmpS[3] = s[3] + hdt * _k2[3];
    derivativesInto(_tmpS, _k3);

    _tmpS[0] = s[0] + dt * _k3[0]; _tmpS[1] = s[1] + dt * _k3[1];
    _tmpS[2] = s[2] + dt * _k3[2]; _tmpS[3] = s[3] + dt * _k3[3];
    derivativesInto(_tmpS, _k4);

    const dt6 = dt / 6;
    s[0] = wrapPi(s[0] + dt6 * (_k1[0] + 2 * _k2[0] + 2 * _k3[0] + _k4[0]));
    s[1] = wrapPi(s[1] + dt6 * (_k1[1] + 2 * _k2[1] + 2 * _k3[1] + _k4[1]));
    s[2] += dt6 * (_k1[2] + 2 * _k2[2] + 2 * _k3[2] + _k4[2]);
    s[3] += dt6 * (_k1[3] + 2 * _k2[3] + 2 * _k3[3] + _k4[3]);

    if (!Number.isFinite(s[0]) || !Number.isFinite(s[1]) || !Number.isFinite(s[2]) || !Number.isFinite(s[3])) {
      reset();
    }
  }

  function pushTrailPoint(s, zPlane, outerTrail, innerTrail) {
    const x1 = l1 * Math.sin(s[0]);
    const y1 = -l1 * Math.cos(s[0]);

    const ptIn = innerTrail.length >= MAX_INNER_TRAIL ? innerTrail.shift() : { x: 0, y: 0, z: zPlane };
    ptIn.x = x1; ptIn.y = y1; ptIn.z = zPlane;
    innerTrail.push(ptIn);

    const ptOut = outerTrail.length >= MAX_TRAIL_POINTS ? outerTrail.shift() : { x: 0, y: 0, z: zPlane };
    ptOut.x = x1 + l2 * Math.sin(s[1]);
    ptOut.y = y1 - l2 * Math.cos(s[1]);
    ptOut.z = zPlane;
    outerTrail.push(ptOut);
  }

  /* --- Sync 3D Geometry with Physics + Camera --- */
  function syncSystemMeshes(state, zPlane, sysObj, dtVisual) {
    const t1 = state[0];
    const t2 = state[1];
    const x1 = l1 * Math.sin(t1);
    const y1 = -l1 * Math.cos(t1);
    const x2 = x1 + l2 * Math.sin(t2);
    const y2 = y1 - l2 * Math.cos(t2);

    sysObj.arm1.position.set(0, 0, zPlane);
    sysObj.arm1.rotation.z = t1;

    sysObj.joint1.group.position.set(x1, y1, zPlane);
    sysObj.hit1.position.set(x1, y1, zPlane);

    sysObj.arm2.position.set(x1, y1, zPlane);
    sysObj.arm2.rotation.z = t2;

    sysObj.bob2.group.position.set(x2, y2, zPlane);
    sysObj.hit2.position.set(x2, y2, zPlane);

    const speed = Math.min(1.0, (Math.abs(state[2]) + Math.abs(state[3])) / 14);
    const haloScale = 0.65 + speed * 0.28;
    sysObj.bob2.halo.scale.set(haloScale, haloScale, 1);

    if (dtVisual > 0) {
      sysObj.bob2.gyro1.rotation.x += dtVisual * (1.2 + speed * 3.5);
      sysObj.bob2.gyro1.rotation.z += dtVisual * 0.6;
      sysObj.bob2.gyro2.rotation.y += dtVisual * (1.5 + speed * 4.0);
    }
  }

  function updateCamera(dtReal) {
    const aspect = w > 0 && h > 0 ? w / h : 1.25;
    const dist = 2.44 / (0.3443 * Math.min(1, aspect));

    let goalAz = targetAzimuth;
    let goalPol = targetPolar;

    if (!userOrbited && !isOrbiting) {
      if (!userPaused && dtReal > 0) {
        autoAzimuth += dtReal * AUTO_ROTATE_SPEED;
      }
      goalAz = autoAzimuth;
      goalPol = HERO_POLAR + Math.cos(elapsedSim * 0.26) * 0.05;
    }

    const alpha = dtReal > 0 ? (1 - Math.exp(-9.0 * dtReal)) : 1;
    currentAzimuth += (goalAz - currentAzimuth) * alpha;
    currentPolar += (goalPol - currentPolar) * alpha;

    const sinPol = Math.sin(currentPolar);
    camera.position.set(
      dist * sinPol * Math.sin(currentAzimuth),
      dist * Math.cos(currentPolar),
      dist * sinPol * Math.cos(currentAzimuth)
    );
    camera.lookAt(0, 0, 0);
  }

  function renderScene(dtVisual = 0) {
    if (contextLost) return;
    if (w <= 0 || h <= 0) {
      if (!resize()) return;
    }

    updateCamera(dtVisual);

    if (!userOrbited && dtVisual > 0) {
      sculptureGroup.rotation.y = Math.sin(elapsedSim * 0.25) * 0.025;
    }

    syncSystemMeshes(stateA, Z_A, sysA, dtVisual);
    syncSystemMeshes(stateB, Z_B, sysB, dtVisual);

    updateRibbon(innerA, innerRibbonA, 0.016);
    updateRibbon(innerB, innerRibbonB, 0.016);
    updateRibbon(trailA, outerRibbonA, 0.046);
    updateRibbon(trailB, outerRibbonB, 0.046);

    dustMat.uniforms.uTime.value = elapsedSim;
    renderer.render(scene, camera);
  }

  /* --- HUD & Sizing --- */
  function updateHud() {
    const dict = i18n[currentLang] || i18n.ge;
    if (toggleBtn) {
      const label = userPaused ? dict.sim_resume : dict.sim_pause;
      toggleBtn.setAttribute('aria-pressed', String(userPaused));
      toggleBtn.setAttribute('aria-label', label);
      toggleBtn.setAttribute('title', label);
    }
    if (resetBtn) {
      resetBtn.setAttribute('aria-label', dict.sim_reset);
      resetBtn.setAttribute('title', dict.sim_reset);
    }
    if (camBtn) {
      const camLabel = dict.sim_cam || 'Reset 3D View';
      camBtn.setAttribute('aria-label', camLabel);
      camBtn.setAttribute('title', camLabel);
      camBtn.classList.toggle('is-custom-view', userOrbited);
    }
    if (toggleIcon) toggleIcon.className = userPaused ? 'fa-solid fa-play' : 'fa-solid fa-pause';
  }

  function resize() {
    const rect = container.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return false;
    const nextDpr = Math.min(window.devicePixelRatio || 1, rect.width <= 768 ? 1.5 : 1.75);
    const nextW = rect.width;
    const nextH = rect.height;

    if (nextW !== w || nextH !== h || nextDpr !== dpr) {
      dpr = nextDpr;
      w = nextW;
      h = nextH;
      renderer.setPixelRatio(dpr);
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    }
    return true;
  }

  /* --- Interactive 3D Pointer Raycasting (Bob Grabbing + 3D Orbit) --- */
  const raycaster = new THREE.Raycaster();
  const pointerNdc = new THREE.Vector2();
  const dragPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
  const dragIntersect = new THREE.Vector3();

  function updateNdc(e) {
    const rect = canvas.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    pointerNdc.set(nx, ny);
    return { nx, ny };
  }

  function updateCursorState() {
    canvas.classList.toggle('is-dragging-bob', Boolean(draggingSystem));
    canvas.classList.toggle('is-orbiting', Boolean(isOrbiting));
    canvas.classList.toggle('is-hovering-bob', Boolean(hoveredBob && !draggingSystem && !isOrbiting));
  }

  function wakeRenderForInteraction(frames = 24) {
    settleFrames = Math.max(settleFrames, frames);
    syncLoop();
  }

  function onPointerDown(e) {
    if (!isHomeActive) return;
    if (controlsFloat && controlsFloat.contains(e.target)) return;

    updateNdc(e);
    raycaster.setFromCamera(pointerNdc, camera);
    const hits = raycaster.intersectObjects(hitTargets, false);

    if (hits.length > 0) {
      const data = hits[0].object.userData;
      draggingSystem = { sys: data.sys, bob: data.bob, zPlane: data.zPlane };
      dragPlane.set(new THREE.Vector3(0, 0, 1), -data.zPlane);
      try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
      updateCursorState();
      wakeRenderForInteraction(20);
      return;
    }

    if (e.button === 0 || e.pointerType === 'touch') {
      lastPtrX = e.clientX;
      lastPtrY = e.clientY;
      if (e.pointerType === 'touch') {
        touchIntentPending = true;
      } else {
        isOrbiting = true;
        if (!userOrbited) {
          targetAzimuth = currentAzimuth;
          targetPolar = currentPolar;
          userOrbited = true;
          updateHud();
        }
        try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
        updateCursorState();
        wakeRenderForInteraction(30);
      }
    }
  }

  function onActiveMove(e) {
    if (!isHomeActive) return;
    if (!draggingSystem && !isOrbiting && !touchIntentPending) return;

    if (touchIntentPending) {
      const adx = Math.abs(e.clientX - lastPtrX);
      const ady = Math.abs(e.clientY - lastPtrY);
      if (adx < 8 && ady < 8) return;
      touchIntentPending = false;
      if (adx >= ady) {
        isOrbiting = true;
        if (!userOrbited) {
          targetAzimuth = currentAzimuth;
          targetPolar = currentPolar;
          userOrbited = true;
          updateHud();
        }
        updateCursorState();
        wakeRenderForInteraction(30);
      } else {
        return;
      }
    }

    if (draggingSystem) {
      updateNdc(e);
      if (e.cancelable) e.preventDefault();
      raycaster.setFromCamera(pointerNdc, camera);
      if (raycaster.ray.intersectPlane(dragPlane, dragIntersect)) {
        if (draggingSystem.bob === 1) {
          const newA1 = Math.atan2(dragIntersect.x, -dragIntersect.y);
          stateA[0] = newA1;
          stateB[0] = wrapPi(newA1 + PERTURBATION);
        } else {
          const ref = draggingSystem.sys === 'A' ? stateA : stateB;
          const rx1 = l1 * Math.sin(ref[0]);
          const ry1 = -l1 * Math.cos(ref[0]);
          const newA2 = Math.atan2(dragIntersect.x - rx1, -(dragIntersect.y - ry1));
          stateA[1] = newA2;
          stateB[1] = newA2;
          stateB[0] = wrapPi(stateA[0] + PERTURBATION);
        }

        stateA[2] = 0; stateA[3] = 0;
        stateB[2] = 0; stateB[3] = 0;
        trailA.length = 0; trailB.length = 0;
        innerA.length = 0; innerB.length = 0;
        pushTrailPoint(stateA, Z_A, trailA, innerA);
        pushTrailPoint(stateB, Z_B, trailB, innerB);
        renderScene(0.016);
      }
      return;
    }

    if (isOrbiting) {
      const dx = e.clientX - lastPtrX;
      const dy = e.clientY - lastPtrY;
      lastPtrX = e.clientX;
      lastPtrY = e.clientY;

      targetAzimuth -= dx * 0.0085;
      targetPolar = THREE.MathUtils.clamp(targetPolar - dy * 0.0065, 0.38, Math.PI - 0.38);
      wakeRenderForInteraction(36);
    }
  }

  function onCanvasHoverMove(e) {
    if (!isHomeActive || !isInViewport || draggingSystem || isOrbiting || e.pointerType !== 'mouse') return;
    const now = performance.now();
    if (now - lastHoverRaycastTs < 32) return;
    lastHoverRaycastTs = now;
    updateNdc(e);
    raycaster.setFromCamera(pointerNdc, camera);
    const hits = raycaster.intersectObjects(hitTargets, false);
    const nextHover = hits.length > 0 ? hits[0].object : null;
    if (nextHover !== hoveredBob) {
      hoveredBob = nextHover;
      updateCursorState();
      if (userPaused) wakeRenderForInteraction(14);
    }
  }

  function onPointerUp(e) {
    touchIntentPending = false;
    if (draggingSystem || isOrbiting) {
      draggingSystem = null;
      isOrbiting = false;
      lastTs = null;
      try { canvas.releasePointerCapture(e.pointerId); } catch (_) {}
      updateCursorState();
      wakeRenderForInteraction(30);
    }
  }

  function onPointerLeave() {
    hoverParallaxX = 0;
    hoverParallaxY = 0;
    hoveredBob = null;
    updateCursorState();
    if (userPaused) wakeRenderForInteraction(16);
  }

  function onDoubleClick() {
    recenterCamera();
  }

  function recenterCamera() {
    const twoPi = Math.PI * 2;
    const cycles = Math.round((currentAzimuth - HERO_AZIMUTH) / twoPi);
    const nearestHero = HERO_AZIMUTH + cycles * twoPi;
    userOrbited = false;
    autoAzimuth = nearestHero;
    targetAzimuth = nearestHero;
    targetPolar = HERO_POLAR;
    updateHud();
    wakeRenderForInteraction(45);
  }

  /* --- Render Loop Scheduling --- */
  function shouldRun() {
    return !contextLost && isHomeActive && isPageVisible && isInViewport && (!userPaused || settleFrames > 0);
  }

  function stopLoop() {
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    lastTs = null;
  }

  function startLoop() {
    if (!shouldRun() || rafId !== null) return;
    lastTs = null;
    rafId = requestAnimationFrame(tick);
  }

  function syncLoop() {
    if (shouldRun()) startLoop();
    else stopLoop();
  }

  function tick(ts) {
    if (!shouldRun()) {
      stopLoop();
      return;
    }

    if (lastTs === null) lastTs = ts;
    const rawDt = Math.max(0, Math.min((ts - lastTs) / 1000, 0.04));
    lastTs = ts;

    if (!userPaused) {
      elapsedSim += rawDt;
      if (!draggingSystem) {
        const frameDt = rawDt * TIME_SCALE;
        accumulator += frameDt;
        let steps = 0;
        const maxSteps = 30;
        while (accumulator >= FIXED_DT && steps < maxSteps) {
          rk4StepState(stateA, FIXED_DT);
          rk4StepState(stateB, FIXED_DT);
          accumulator -= FIXED_DT;
          trailTimer += FIXED_DT;
          if (trailTimer >= TRAIL_SAMPLE_DT) {
            trailTimer -= TRAIL_SAMPLE_DT;
            pushTrailPoint(stateA, Z_A, trailA, innerA);
            pushTrailPoint(stateB, Z_B, trailB, innerB);
          }
          steps++;
        }
        if (steps >= maxSteps) accumulator = 0;
      }
    } else if (settleFrames > 0) {
      settleFrames--;
    }

    renderScene(rawDt);

    if (shouldRun()) rafId = requestAnimationFrame(tick);
    else rafId = null;
  }

  /* --- Public Controller API --- */
  function pause() {
    userPaused = true;
    settleFrames = 0;
    syncLoop();
    updateHud();
    renderScene(0);
  }

  function resume() {
    userPaused = false;
    updateHud();
    syncLoop();
  }

  function togglePause() {
    if (userPaused) resume();
    else pause();
  }

  function reset() {
    stateA = [...INIT_A];
    stateB = [...INIT_B];
    trailA.length = 0;
    trailB.length = 0;
    innerA.length = 0;
    innerB.length = 0;
    pushTrailPoint(stateA, Z_A, trailA, innerA);
    pushTrailPoint(stateB, Z_B, trailB, innerB);
    accumulator = 0;
    trailTimer = 0;
    lastTs = null;
    if (userPaused) {
      userPaused = false;
      updateHud();
    }
    syncLoop();
    renderScene(0);
  }

  function handleResize() {
    if (isHomeActive && resize()) {
      renderScene(0);
    }
  }

  function setActiveView(active) {
    isHomeActive = Boolean(active);
    if (isHomeActive) {
      requestAnimationFrame(() => {
        if (!isHomeActive) return;
        resize();
        renderScene(0);
        syncLoop();
      });
    } else {
      stopLoop();
    }
  }

  function handleVisibilityChange() {
    isPageVisible = !document.hidden;
    syncLoop();
  }

  function onContextLost(e) {
    e.preventDefault();
    contextLost = true;
    stopLoop();
  }

  function onContextRestored() {
    contextLost = false;
    applySceneTheme();
    resize();
    renderScene(0);
    syncLoop();
  }

  if (toggleBtn) toggleBtn.addEventListener('click', togglePause);
  if (resetBtn) resetBtn.addEventListener('click', reset);
  if (camBtn) camBtn.addEventListener('click', recenterCamera);

  canvas.addEventListener('pointerdown', onPointerDown);
  canvas.addEventListener('pointermove', onCanvasHoverMove, { passive: true });
  window.addEventListener('pointermove', onActiveMove);
  window.addEventListener('pointerup', onPointerUp);
  window.addEventListener('pointercancel', onPointerUp);
  canvas.addEventListener('pointerleave', onPointerLeave);
  canvas.addEventListener('dblclick', onDoubleClick);
  canvas.addEventListener('webglcontextlost', onContextLost);
  canvas.addEventListener('webglcontextrestored', onContextRestored);

  let resizeObserver = null;
  if ('ResizeObserver' in window) {
    resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);
  }
  let visObserver = null;
  if ('IntersectionObserver' in window) {
    visObserver = new IntersectionObserver((entries) => {
      isInViewport = entries[0] ? entries[0].isIntersecting : true;
      syncLoop();
    }, { rootMargin: '80px 0px' });
    visObserver.observe(container);
  }
  window.addEventListener('resize', handleResize, { passive: true });
  document.addEventListener('visibilitychange', handleVisibilityChange);

  pushTrailPoint(stateA, Z_A, trailA, innerA);
  pushTrailPoint(stateB, Z_B, trailB, innerB);
  applySceneTheme();
  updateHud();
  if (isHomeActive) {
    resize();
    renderScene(0);
    syncLoop();
  }

  chaosController = {
    setActiveView,
    redraw: () => {
      applySceneTheme();
      renderScene(0);
    },
    updateHud,
    pause,
    resume,
    togglePause,
    reset,
    recenterCamera,
    destroy: () => {
      stopLoop();
      if (resizeObserver) resizeObserver.disconnect();
      if (visObserver) visObserver.disconnect();
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onCanvasHoverMove);
      window.removeEventListener('pointermove', onActiveMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
      canvas.removeEventListener('pointerleave', onPointerLeave);
      canvas.removeEventListener('dblclick', onDoubleClick);
      canvas.removeEventListener('webglcontextlost', onContextLost);
      canvas.removeEventListener('webglcontextrestored', onContextRestored);
      if (toggleBtn) toggleBtn.removeEventListener('click', togglePause);
      if (resetBtn) resetBtn.removeEventListener('click', reset);
      if (camBtn) camBtn.removeEventListener('click', recenterCamera);

      scene.traverse(obj => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          if (Array.isArray(obj.material)) obj.material.forEach(m => m.dispose());
          else obj.material.dispose();
        }
      });
      brushedTex.dispose();
      glowTex.dispose();
      dialTex.dispose();
      envTargetDark.dispose();
      envTargetLight.dispose();
      renderer.dispose();
      chaosController = null;
    }
  };

  return chaosController;
}

/* Graceful 2D Canvas fallback only if Three.js cannot load offline or WebGL is disabled */
function initChaos2DFallback(canvas, container) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  let w = 0, h = 0, dpr = 1;
  let stateA = [2.36, 2.82, 0.35, -0.45];
  let stateB = [2.37, 2.82, 0.35, -0.45];
  let userPaused = false, isHomeActive = currentView === 'home', rafId = null, lastTs = null;

  function resize() {
    const r = container.getBoundingClientRect();
    if (r.width <= 0 || r.height <= 0) return false;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = r.width; h = r.height;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return true;
  }

  function step(s, dt) {
    const [a1, a2, v1, v2] = s;
    const d = a1 - a2, den = 3 - Math.cos(2 * d);
    const acc1 = (-29.42 * Math.sin(a1) - 9.806 * Math.sin(a1 - 2 * a2) - 2 * Math.sin(d) * (v2 * v2 * 0.92 + v1 * v1 * Math.cos(d))) / den;
    const acc2 = (2 * Math.sin(d) * (2 * v1 * v1 + 19.613 * Math.cos(a1) + v2 * v2 * 0.92 * Math.cos(d))) / (0.92 * den);
    s[2] += acc1 * dt; s[3] += acc2 * dt; s[0] += s[2] * dt; s[1] += s[3] * dt;
  }

  function draw() {
    if (!w || !h) resize();
    ctx.clearRect(0, 0, w, h);
    const ox = w * 0.5, oy = h * 0.5, sc = Math.min(w, h) * 0.21;
    [[stateA, '#fbbf24'], [stateB, '#38bdf8']].forEach(([s, col]) => {
      const x1 = ox + Math.sin(s[0]) * sc, y1 = oy + Math.cos(s[0]) * sc;
      const x2 = x1 + Math.sin(s[1]) * 0.92 * sc, y2 = y1 + Math.cos(s[1]) * 0.92 * sc;
      ctx.strokeStyle = col; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
      ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x2, y2, 6, 0, Math.PI * 2); ctx.fill();
    });
  }

  function tick(ts) {
    if (userPaused || !isHomeActive || document.hidden) { rafId = null; return; }
    if (lastTs === null) lastTs = ts;
    const dt = Math.min((ts - lastTs) / 1000, 0.03) * 0.72;
    lastTs = ts;
    for (let i = 0; i < 6; i++) { step(stateA, dt / 6); step(stateB, dt / 6); }
    draw();
    rafId = requestAnimationFrame(tick);
  }

  resize(); draw();
  if (isHomeActive) rafId = requestAnimationFrame(tick);

  chaosController = {
    setActiveView: v => { isHomeActive = Boolean(v); if (v && !rafId) { lastTs = null; rafId = requestAnimationFrame(tick); } },
    redraw: draw,
    updateHud: () => {},
    pause: () => { userPaused = true; },
    resume: () => { userPaused = false; if (!rafId) { lastTs = null; rafId = requestAnimationFrame(tick); } },
    togglePause: () => { userPaused ? chaosController.resume() : chaosController.pause(); },
    reset: () => { stateA = [2.36, 2.82, 0.35, -0.45]; stateB = [2.37, 2.82, 0.35, -0.45]; draw(); },
    destroy: () => { if (rafId) cancelAnimationFrame(rafId); chaosController = null; }
  };
  return chaosController;
}

/* ---------------- SCROLL REVEAL OBSERVER ---------------- */
let revealObserver = null;
function observeReveals() {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const activeEls = document.querySelectorAll('.page-view.active-view .reveal');
  if (!('IntersectionObserver' in window) || reduceMotion) {
    activeEls.forEach(el => el.classList.add('visible'));
    return;
  }
  if (!revealObserver) {
    revealObserver = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (en.isIntersecting) {
          en.target.classList.add('visible');
          revealObserver.unobserve(en.target);
        }
      });
    }, { threshold: 0.06, rootMargin: '0px 0px -24px 0px' });
  }
  const vh = window.innerHeight || 900;
  activeEls.forEach(el => {
    if (el.classList.contains('visible')) return;
    const rect = el.getBoundingClientRect();
    if (rect.top < vh * 0.96) {
      el.classList.add('visible');
    } else {
      revealObserver.observe(el);
    }
  });
}

/* ---------------- BOOTSTRAP ---------------- */
document.addEventListener('DOMContentLoaded', () => {
  const savedPreset = safeGet('pi_theme_preset') || 'glacier';
  const savedStyle = safeGet('pi_card_style') || (THEME_PRESETS[savedPreset]?.defaultStyle) || 'left-bleed';

  initAmbientBackdrop();
  setTheme(savedPreset);
  setCardStyle(savedStyle);
  initChaosEngine();
  applyLanguage(safeGet('pi_lang') || 'ge');
  syncThemeDropdownLanguage();
  syncRouteFromHash();

  const themeDropdown = document.getElementById('themeDropdown');
  const themeToggle = document.getElementById('themeToggle');
  if (themeToggle && themeDropdown) {
    themeToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = themeDropdown.classList.toggle('open');
      themeToggle.setAttribute('aria-expanded', String(isOpen));
    });

    document.querySelectorAll('#themeMenu [data-set-theme]').forEach(btn => {
      btn.addEventListener('click', () => {
        setTheme(btn.dataset.setTheme, { applyDefaultStyle: true });
      });
    });

    document.querySelectorAll('#styleModePills [data-set-style]').forEach(btn => {
      btn.addEventListener('click', () => {
        setCardStyle(btn.dataset.setStyle);
      });
    });

    document.addEventListener('click', (e) => {
      if (!themeDropdown.contains(e.target)) {
        themeDropdown.classList.remove('open');
        themeToggle.setAttribute('aria-expanded', 'false');
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && themeDropdown.classList.contains('open')) {
        themeDropdown.classList.remove('open');
        themeToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  const langToggle = document.getElementById('langToggle');
  if (langToggle) {
    langToggle.addEventListener('click', () => {
      applyLanguage(currentLang === 'ge' ? 'en' : 'ge');
    });
  }

  const mobBtn = document.getElementById('mobileMenuBtn');
  const mobDrawer = document.getElementById('mobileDrawer');
  const mobIcon = document.getElementById('mobileMenuIcon');
  function toggleDrawer(force) {
    if (!mobDrawer || !mobBtn || !mobIcon) return;
    const open = force !== undefined ? force : !mobDrawer.classList.contains('open');
    mobDrawer.classList.toggle('open', open);
    mobBtn.setAttribute('aria-expanded', String(open));
    mobDrawer.setAttribute('aria-hidden', String(!open));
    mobIcon.className = open ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
  }
  if (mobBtn) mobBtn.addEventListener('click', () => toggleDrawer());

  // Dedicated Page Route Links
  document.querySelectorAll('[data-route]').forEach(el => {
    el.addEventListener('click', e => {
      e.preventDefault();
      toggleDrawer(false);
      navigateTo(el.dataset.route);
    });
  });

  // Engineering & Research Section Anchor Links
  document.querySelectorAll('[data-eng-anchor]').forEach(el => {
    el.addEventListener('click', e => {
      e.preventDefault();
      toggleDrawer(false);
      navigateTo('engineering', el.dataset.engAnchor);
    });
  });

  window.addEventListener('hashchange', syncRouteFromHash);
  window.addEventListener('popstate', syncRouteFromHash);

  // Capabilities Track & Search
  document.querySelectorAll('#capFilterStrip .filter-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      activeCapTrack = btn.dataset.capTrack;
      document.querySelectorAll('#capFilterStrip .filter-pill').forEach(b => b.classList.toggle('active', b === btn));
      renderCapabilities();
    });
  });

  const skillSearch = document.getElementById('skillSearch');
  const skillClear = document.getElementById('skillSearchClear');
  if (skillSearch && skillClear) {
    skillSearch.addEventListener('input', () => {
      capQuery = skillSearch.value;
      skillClear.classList.toggle('visible', capQuery.trim().length > 0);
      renderCapabilities();
    });
    skillClear.addEventListener('click', () => {
      capQuery = '';
      skillSearch.value = '';
      skillClear.classList.remove('visible');
      renderCapabilities();
      skillSearch.focus();
    });
  }

  // Projects Status & Search
  document.querySelectorAll('#projStatusStrip .filter-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      activeProjStatus = btn.dataset.status;
      document.querySelectorAll('#projStatusStrip .filter-pill').forEach(b => b.classList.toggle('active', b === btn));
      renderProjects();
    });
  });

  const projSearch = document.getElementById('projSearch');
  const projClear = document.getElementById('projSearchClear');
  if (projSearch && projClear) {
    projSearch.addEventListener('input', () => {
      projQuery = projSearch.value;
      projClear.classList.toggle('visible', projQuery.trim().length > 0);
      renderProjects();
    });
    projClear.addEventListener('click', () => {
      projQuery = '';
      projSearch.value = '';
      projClear.classList.remove('visible');
      renderProjects();
      projSearch.focus();
    });
  }

  // Project Dossier Modal
  const modal = document.getElementById('projectModal');
  const modalCloseBtn = document.getElementById('modalClose');
  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);
  document.getElementById('modalGenerateDemoBtn')?.addEventListener('click', generateSelectedProjectDemo);
  if (modal) {
    modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
  }

  // Investor Brief Modal
  const investorModal = document.getElementById('investorModal');
  const heroInvestorBtn = document.getElementById('heroInvestorBtn');
  const engInvestorBtn = document.getElementById('engInvestorBtn');
  const investorCloseBtn = document.getElementById('investorCloseBtn');
  const investorProjectsBtn = document.getElementById('investorProjectsBtn');
  const investorCopyBtn = document.getElementById('investorCopyBtn');

  const clearInvCtx = () => document.getElementById('investorContextPill')?.classList.remove('visible');
  if (heroInvestorBtn) heroInvestorBtn.addEventListener('click', () => { clearInvCtx(); openInvestorModal(); });
  if (engInvestorBtn) engInvestorBtn.addEventListener('click', () => { clearInvCtx(); openInvestorModal(); });
  if (investorCloseBtn) investorCloseBtn.addEventListener('click', closeInvestorModal);
  if (investorModal) {
    investorModal.addEventListener('click', e => { if (e.target === investorModal) closeInvestorModal(); });
  }
  if (investorProjectsBtn) {
    investorProjectsBtn.addEventListener('click', () => {
      closeInvestorModal();
      navigateTo('projects');
    });
  }
  if (investorCopyBtn) {
    investorCopyBtn.addEventListener('click', () => {
      const email = 'founder@architect-ai.io';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).catch(() => {});
      }
      const span = investorCopyBtn.querySelector('span');
      if (span) {
        span.textContent = i18n[currentLang].inv_copied;
        setTimeout(() => {
          span.textContent = i18n[currentLang].inv_btn_copy;
        }, 1800);
      }
    });
  }

/* PIN_GUARD_PATCH:ESC_START */
  initPinModalHandlers();

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      if (document.getElementById('pinModal')?.classList.contains('open')) { closePinModal(); return; }
      if (modal?.classList.contains('open')) closeModal();
/* PIN_GUARD_PATCH:ESC_END */
      if (investorModal?.classList.contains('open')) closeInvestorModal();
      toggleDrawer(false);
    }
  });

  const scrollTopBtn = document.getElementById('scrollTopBtn');
  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  // Header Scroll & Engineering Section Scroll-Spy (rAF-coalesced, cached state)
  const header = document.getElementById('siteHeader');
  const engSectionIds = ['practical', 'deeptech', 'opportunities'];
  let scrollTicking = false;
  let lastScrolled = null;
  window.addEventListener('scroll', () => {
    if (scrollTicking) return;
    scrollTicking = true;
    requestAnimationFrame(() => {
      scrollTicking = false;
      const sy = window.scrollY;
      const isScrolled = sy > 12;
      if (header && isScrolled !== lastScrolled) {
        lastScrolled = isScrolled;
        header.classList.toggle('scrolled', isScrolled);
      }
      if (currentView === 'engineering') {
        const y = sy + 160;
        let activeAnchor = 'practical';
        engSectionIds.forEach(id => {
          const sec = document.getElementById(id);
          if (sec && sec.offsetTop <= y) activeAnchor = id;
        });
        setEngJumpActive(activeAnchor);
      }
    });
  }, { passive: true });

  // Desktop mouse-only spotlight coalesced to display refresh rate
  const projGridEl = document.getElementById('projectGrid');
  if (projGridEl) {
    let spotRaf = null;
    let spotCard = null;
    let spotX = 0, spotY = 0;
    projGridEl.addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse') return;
      const card = e.target.closest('.project-card');
      if (!card) return;
      spotCard = card;
      spotX = e.clientX;
      spotY = e.clientY;
      if (spotRaf !== null) return;
      spotRaf = requestAnimationFrame(() => {
        spotRaf = null;
        if (!spotCard) return;
        const r = spotCard.getBoundingClientRect();
        spotCard.style.setProperty('--mx', `${spotX - r.left}px`);
        spotCard.style.setProperty('--my', `${spotY - r.top}px`);
      });
    }, { passive: true });
  }

  observeReveals();
});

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
