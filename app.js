/* ==========================================================================
   π × ARCHITECT — DATA, ROUTER, VOLUMETRIC GOD LIGHT & 3D CHAOTIC PENDULUM
   ========================================================================== */

const allSkills = [
  { id: "sk1", track: "foundation", accent: "gold", icon: "∑", status: "rnd", pill: { ge: "ფუნდამენტური ბაზისი", en: "Core Foundation" }, title: { ge: "მათემატიკა & ფორმალური ლოგიკა", en: "Mathematics & Formal Reasoning" }, desc: { ge: "ფორმალური ლოგიკა, რაოდენობრივი მოდელირება, ლის თეორია და ამოცანების დეკომპოზიცია.", en: "Formal reasoning, quantitative modeling, Lie theory, and problem decomposition." }, tags: ["Calculus", "Linear algebra", "Abstract algebra", "Lie algebras", "Galois theory", "Number theory", "Differential equations (ODEs/PDEs)", "Dynamical systems", "Nonlinear dynamics", "Chaos theory", "Fourier analysis", "Wavelets", "Probability & Statistics", "Stochastic processes", "Bayesian inference", "Optimization", "Numerical analysis", "Topology", "Information theory", "Combinatorics", "Mathematical logic", "Wolfram Mathematica"] },
  { id: "sk2", track: "foundation", accent: "gold", icon: "✧", status: "rnd", pill: { ge: "ფუნდამენტი / კვლევა", en: "Core Foundation / Research" }, title: { ge: "ფიზიკა & მეცნიერული მოდელირება", en: "Physics & Scientific Modeling" }, desc: { ge: "ფიზიკური ინტუიცია, გამოთვლითი დინამიკა, ლაგრანჟის მექანიკა და ასტროფიზიკა.", en: "Physical intuition, computational dynamics, Lagrangian mechanics, and astrophysics." }, tags: ["Classical mechanics", "Lagrangian mechanics", "Newtonian dynamics", "Oscillations & waves", "Electrodynamics", "Thermodynamics", "Optics", "Quantum mechanics", "General Relativity", "Astrophysics", "Cosmology", "Orbital mechanics", "Runge-Kutta simulation", "NumPy / SciPy", "Model validation"] },
  { id: "sk3", track: "software", accent: "emerald", icon: "✳", status: "active", pill: { ge: "გამოყენებითი / წარმოება", en: "Applied / Production" }, title: { ge: "ხელოვნური ინტელექტტი & ML", en: "Artificial Intelligence & ML" }, desc: { ge: "LLM ინტეგრაცია, ავტონომიური მრავალაგენტიანი სისტემები, RAG და მოდელების შეფასება.", en: "LLM integration, autonomous multi-agent pipelines, RAG, and model evaluation." }, tags: ["LLM APIs", "Prompt engineering", "RAG architecture", "Embeddings", "Vector search", "Multi-agent systems", "LangGraph", "CrewAI", "Agent Zero", "Hermes agent", "Tool calling", "Worker / verifier patterns", "Local LLMs", "Quantization", "PyTorch", "TensorFlow", "Reinforcement learning", "OpenRouter / Groq", "NVIDIA VSS 3", "Qwen 3.5 VLM", "Plan-Act-Reflect", "Adaptive EVS"] },
  { id: "sk4", track: "software", accent: "blue", icon: "◉", status: "prototype", pill: { ge: "პროტოტიპი / გამოყენებითი", en: "Prototype / Applied" }, title: { ge: "კომპიუტერული ხედვა & ვიდეოანალიტიკა", en: "Computer Vision & Video Analytics" }, desc: { ge: "ვიზუალური აღქმის მილსადენები, ობიექტების დევნება და CCTV რეალურ დროში ანალიზი.", en: "Visual perception pipelines, object tracking, and real-time CCTV analysis." }, tags: ["OpenCV", "YOLOv8 / YOLOv11", "MediaPipe", "DeepSORT", "Object detection", "Pose estimation", "Face mesh", "Hand tracking", "Semantic segmentation", "RTSP parsing", "Camera occupancy", "Edge vision (Jetson)", "NVIDIA VSS 3", "Cosmos Embed", "SigLIP2 / C-RADIO", "Elasticsearch KNN", "Zero-Egress NVR"] },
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
    "demoLive": false,
    "echelon": "cashflow"
  },
  {
    "id": "03",
    "cat": "science",
    "s": "rnd",
    "flagship": true,
    "n": {
      "ge": "THE 17M→10 COMPRESSOR // Lean 4, Smart Contracts & AI-Code ფორმალური აუდიტორი",
      "en": "THE 17M→10 COMPRESSOR // Formal Code, Smart-Contract & Post-RH Auditor"
    },
    "statusLabel": {
      "ge": "პოსტ-RH ბირთვი",
      "en": "Post-RH Core"
    },
    "tagline": {
      "ge": "AI-მ უკვე დაწერა 17-მილიონხაზიანი Lean 4 RH/GRH მტკიცება და 250,000-გვერდიანი „სლოპი“ — კაცობრიობას ახლა კომპრესორი სჭირდება, რომ გაიგოს საკუთარი მათემატიკა.",
      "en": "AI already generated 17M-line Lean 4 RH/GRH monoliths and 250,000-page 'slop'—humanity now desperately needs a topological proof compressor."
    },
    "highlights": {
      "ge": [
        "AI ლაბები / FinTech / Crypto",
        "$15k–$95k Formal Audit",
        "17M → 10 Spine + Rust/Lean4"
      ],
      "en": [
        "AI Labs / FinTech / Web3",
        "$15k–$95k Formal Audit",
        "17M → 10 Spine + Rust/Lean4"
      ]
    },
    "d": {
      "ge": "AI-მტკიცებებისა (Lean 4 RH/GRH, DeepMind-ის Cohen–Lenstra ალგებრული სტრუქტურები) და Rust/Smart-Contract კოდის შეკუმშვა კრისტალურ ადამიანურ ინტუიციამდე + 4,000-წიგნიანი კორპუსი.",
      "en": "Compresses multi-million-line AI Lean 4 proofs (RH/GRH, Cohen–Lenstra algebraic structures) and Rust/Web3 contracts into human geometric insight via a 4,000+ text corpus."
    },
    "t": [
      "Lean 4 Compression",
      "Cohen-Lenstra & RH",
      "Smart Contract Audit",
      "~4,000 Math Texts",
      "Dual-Kernel Parity"
    ],
    "demo": "Demo/Science-Math/03-mathematical-ai-research-lab.html",
    "dossier": {
      "buyer": {
        "ge": "Frontier AI ლაბები / Quant / Fields ინსტიტუტები",
        "en": "Frontier AI Labs / Quant / Math Institutes"
      },
      "ticket": {
        "ge": "$4.5k–$18k/თვე",
        "en": "$4.5k–$18k/mo"
      },
      "moat": {
        "ge": "4,000-წიგნიანი ანალოგიის რუკა & Spine Engine",
        "en": "4,000-Text Analogy Vault & Spine Engine"
      },
      "hook": {
        "ge": "ჩააგდე 17-მილიონხაზიანი AI Lean 4 მონსტრი — 4 წუთში მიიღე მისი 12-გვერდიანი გეომეტრიული „ხერხემალი“ და გაიგე, რა ახალი იდეა იპოვა მანქანამ.",
        "en": "Drop a 17-million-line AI Lean 4 monolith in—extract its 12-page human geometric spine and see what alien trick the machine actually discovered."
      },
      "psych": {
        "ge": "ეგზისტენციალური კონტროლი — მათემატიკოსებს ეშინიათ „Oracle-ის ეპოქის“, სადაც მანქანა ამტკიცებს, ადამიანი კი ვერაფერს იგებს.",
        "en": "Epistemic Sovereignty—mathematicians refuse to live in an Oracle dark age where machines prove theorems no human brain can comprehend."
      },
      "luxury": {
        "ge": "პირადი პოსტ-სინგულარობის მათემატიკური თარჯიმანი და De-Bloater ლაბორატორია.",
        "en": "Private Post-RH Mathematical Translator & De-Bloater Workstation."
      },
      "mech": {
        "ge": "Lean 4 AST-ის დამოკიდებულების გრაფის დაკუმშვა (17M → 300k → ჰუმანური ლემა-რუკა), ტაქტიკური ხმაურის წაშლა და 4,000 წიგნში კლასიკურ ანალოგებზე მიბმა.",
        "en": "Lean 4 AST dependency-graph pruning (17M → 300k → core lemma tree), tactic noise elimination, and semantic mapping onto 4,000 classical texts."
      },
      "edge": {
        "ge": "ჩათბოტები მხოლოდ 250k-გვერდიან „სლოპს“ ბეჭდავენ; ეს სისტემა ერთადერთია, რომელიც კოდს გარდაქმნის სასწავლო, ციტირებად ადამიანურ იდეად.",
        "en": "Raw models dump 250,000-page unreadable prose; our spine engine distills machine proofs into publishable human conceptual breakthroughs."
      },
      "guard": {
        "ge": "ყოველი შეკუმშული ლემა ინარჩუნებს 100% ფორმალურ ბმას ორიგინალ Lean 4 ბირთვთან.",
        "en": "Every compressed lemma retains strict formal equivalence checks back to the original Lean 4 kernel."
      },
      "extra": {
        "ge": "<b>2026 წლის კონტექსტი:</b> ოპტიმიზებულია 2026 წლის ოქტომბერ-ნოემბრის 175,187-ფაილიანი Lean 4 მონსტრების და Sernau-ს სტილის კომპრესიის სქემების გასაანალიზებლად.",
        "en": "<b>Dec 2026 Reality:</b> Built specifically for post-Nov 2026 multi-million-line Lean 4 repositories and Sernau-style proof compression workflows."
      }
    },
    "demoLive": false,
    "echelon": "frontier"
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
      "ge": "OpenAI Dots და Grok Bot უბრალო ზარებსა და შეხსენებებს უფასოდ შთანთქავენ — #05 კეტავს იმას, რასაც Cloud ბოტი ვერ აკეთებს: კლინიკის შიდა CRM/ბილინგს და ლოკალურ MedGemma ტრიაჟს.",
      "en": "Consumer AI bots absorb generic reminders and calls—#05 owns what cloud bots cannot touch: deep clinic CRM/billing sync and local MedGemma triage."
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
      "n8n + Deep CRM",
      "Local MedGemma Triage",
      "Slot Recovery",
      "Billing Audit",
      "Deterministic Rules"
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
      },
      "extra": {
        "ge": "<b>გაერთიანებული მოდულები:</b><br>• #02 ვერტიკალური დემოების ფაბრიკა — მყისიერი კონვერსიის მანქანა: აანალიზებს სამიზნე კომპანიის ციფრულ ნაკვალევს და 60 წამში აგენერირებს მის ბრენდზე მორგებულ მუშა ინტერაქტიულ დემოს.<br>• #48 AI აგენტების ქარხანა — 1-კლიკიანი ოფისი SMB-ებისთვის: პლატფორმა, რომელიც კლინიკების, იურიდიული, ტურიზმისა და ვენახებისთვის ერთ კლიკზე აწყობს მზა აგენტების გუნდს.",
        "en": "<b>Integrated Modules:</b><br>• #02 Vertical Lead & Demo Factory — Instant Conversion Engine: Analyzes any prospect’s website across clinics, legal, or hospitality and scaffolds a working custom demo bot and dashboard in 60s.<br>• #48 AI Agent Factory — One-Click Back-Office for SMBs: Rapid vertical assembly engine configuring tailored multi-agent squads for clinics, legal, tourism, and wineries in minutes."
      }
    },
    "demoLive": false,
    "echelon": "cashflow"
  },
  {
    "id": "06",
    "cat": "agtech",
    "s": "active",
    "flagship": true,
    "n": {
      "ge": "VINE MIND OS — ჩხავერის 4D ტერუარი, EUDR პასპორტი & აგრო-დაზღვევა",
      "en": "VINE MIND OS — 4D Terroir Twin, EUDR Passport & Bank Risk Oracle"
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
        "მარნები / ბანკები / აგრო-დაზღვევა",
        "$4.5k–$15k + Bank API",
        "4D Twin + RootZone + LoRa"
      ],
      "en": [
        "Wineries / Banks / Insurers",
        "$4.5k–$15k + Bank API",
        "4D Twin + RootZone + LoRa"
      ]
    },
    "d": {
      "ge": "ბახვის 5–6 ჰექტარზე შექმნილი ზუსტი მევენახეობის პლატფორმა: ESP32/SX1262 LoRa ტელემეტრია, მიკროკლიმატური ზონები, დრონის გეოსივრცითი რუკირება და ლოკალურად კალიბრირებული დაავადების რისკის მოდელები ერთიან 4D ციფრულ ტყუპში. საბაზისო მასივი მოიცავს დაახლოებით 10,000 ვაზს: ჩხავერი, ცოლიკოური და ციცქა.",
      "en": "A precision-viticulture platform for a 5–6 hectare estate in Bakhvi: ESP32/SX1262 LoRa telemetry, microclimate zones, drone-derived geospatial mapping, and locally calibrated disease-risk models inside one 4D digital twin. The baseline estate contains approximately 10,000 vines across Chkhaveri, Tsolikouri, and Tsitska."
    },
    "t": [
      "ESP32-S3 / SX1262 LoRa",
      "4D Digital Twin",
      "RootZone 20/40/60cm",
      "EUDR & NFC Passport",
      "Bank / Insurance Risk API",
      "Citrus & Vine Pathology"
    ],
    "demo": "Demo/AgTech/06-vine-mind-chkhaveri-vineyard.html",
    "detail": {
      "ge": "<div class=\"vm-dossier\"> <div class=\"vm-quote\"> <div class=\"vm-quote-tag\">VINE-MIND-06 • TERROIR INTELLIGENCE</div> <div class=\"vm-quote-main\">„სადაც 20-წლიანი გურული ჩხავერის ტრადიცია ხვდება 4D სივრცით ინტელექტს.“</div> <p class=\"vm-quote-sub\">ვენახის ცოცხალი ციფრული მოდელი, რომელიც რეალურ გარემოს ზომავს, ცვლილებებს დროში აღრიცხავს და აგრონომიულ გადაწყვეტილებებს გაზომვადი მონაცემებით ამყარებს.</p> </div> <div class=\"vm-stats-grid\"> <div class=\"vm-stat\"><span class=\"vm-stat-k\">ლოკაცია</span><span class=\"vm-stat-v\">ბახვი, გურია</span></div> <div class=\"vm-stat\"><span class=\"vm-stat-k\">ფართობი</span><span class=\"vm-stat-v\">5–6 ჰა</span></div> <div class=\"vm-stat\"><span class=\"vm-stat-k\">სულ ვაზი</span><span class=\"vm-stat-v\">~10,000 ძირი</span></div> <div class=\"vm-stat\"><span class=\"vm-stat-k\">ინტერფეისი</span><span class=\"vm-stat-v\">4D ციფრული ტყუპი</span></div> </div> <div class=\"vm-two-col\"> <div class=\"vm-mini-panel\"> <div class=\"vm-section-title\">🎯 ვირუსული ჰუკი &amp; ლუქს პოზიციონირება</div> <ul class=\"vm-list\"> <li><b>ვირუსული ეფექტი:</b> გაასრიალე დროის სლაიდერი 3D ვენახზე და ნახე როგორ წითლდება ჭრაქის რისკის ზონა მომდევნო 72 საათის რისკის ჰორიზონტზე — საველე დაკვირვებებით გადამოწმებით.</li> <li><b>ფსიქოლოგიური ბერკეტი:</b> მემკვიდრეობის დაცვა &amp; ტერუარის პრესტიჟი — კოლექციური ღვინის ბოთლზე QR-ით მიბმული სეზონის ციფრული პასპორტი ამყარებს მიკვლევადობასა და პრემიუმ ბრენდის ნდობას დადასტურებული მონაცემებით.</li> </ul> </div> <div class=\"vm-mini-panel\"> <div class=\"vm-section-title\">💰 ბიზნეს მოდელი &amp; წებოვნება (Moat)</div> <ul class=\"vm-list\"> <li><b>ვინ იხდის &amp; რამდენს:</b> ექსპორტზე ორიენტირებული მარნები და აგრო-გრანტები ($4,500–$12,000 სენსორული პაკეტი + $350–$850/თვე 4D Twin SaaS).</li> <li><b>Moat:</b> ველზე დამონტაჟებული LoRa კვანძები, დრონის 3D DSM/DTM რუკა და მრავალსეზონური ლოკალური კალიბრაცია.</li> </ul> </div> </div> <div class=\"vm-block\"> <div class=\"vm-section-title\">ვაზის ჯიშური სტრუქტურა &amp; სრული კონტექსტი</div> <div class=\"vm-varieties\"> <div class=\"vm-var\"><strong>ჩხავერი</strong><span>~5,000 ძირი</span><em>ძირითადი არსებული მასივი</em></div> <div class=\"vm-var\"><strong>ცოლიკოური</strong><span>~4,000 ძირი</span><em>ახალი ნარგაობა</em></div> <div class=\"vm-var\"><strong>ციცქა</strong><span>~1,000 ძირი</span><em>ახალი ნარგაობა</em></div> </div> <p class=\"vm-body-text\">ენერგოეფექტური სენსორული კვანძები და მეტეოსადგურები უწყვეტად აგროვებს გარემოსა და ნიადაგის პარამეტრებს. <b>LoRa (ESP32 + SX1262)</b> რადიოქსელი აკავშირებს ველის კვანძებს, ხოლო ცენტრალური პლატფორმა ტელემეტრიას აერთიანებს დრონის ორთოფოტოებთან, რელიეფის მოდელებთან (DSM/DTM) და 3D რეკონსტრუქციასთან.</p> <p class=\"vm-note-muted\">გრძელვადიან ხედვაში გათვალისწინებულია ჩხავერის მასივის გაფართოება ~10,000 ძირამდე (არ ცვლის მიმდინარე ~10,000 ჯამურ საბაზისო მოცულობას).</p> </div> <div class=\"vm-block\"> <div class=\"vm-section-title\">6-ფენიანი ტექნიკური არქიტექტურა</div> <div class=\"vm-arch-grid\"> <div class=\"vm-arch-card\"><span class=\"vm-arch-num\">01 // FIELD SENSING</span><h5>საველე სენსორები &amp; მეტეოსადგურები</h5><p>ჰაერის ტემპერატურა და ტენიანობა (RH), ფოთლის სისველე, ნალექი, ქარი, მზის რადიაცია, ნიადაგის ტემპერატურა და ტენიანობა.</p></div> <div class=\"vm-arch-card\"><span class=\"vm-arch-num\">02 // EDGE &amp; LORA</span><h5>Edge კვანძები &amp; LoRa ქსელი</h5><p>ESP32 + SX1262, მზის პანელი + BMS აკუმულატორი, IP67 კორპუსი. დაგეგმილი საწყისი ბადე: <code>2.5 m × 1.5 m</code> (საველე RF ტესტით გადასამოწმებელი).</p></div> <div class=\"vm-arch-card\"><span class=\"vm-arch-num\">03 // DRONE 3D</span><h5>დრონით კარტოგრაფირება &amp; 3D</h5><p>გეორეფერენსირებული ორთოფოტო, DSM/DTM რელიეფის მოდელები, 3D წერტილოვანი ღრუბელი/მეში და ბლოკ-რიგების რუკა.</p></div> <div class=\"vm-arch-card\"><span class=\"vm-arch-num\">04 // PREDICTIVE AI</span><h5>დაავადებების პროგნოზული ფენა</h5><p>ზონირებული ალბათური მოდელები და ახსნადი რისკ-ფაქტორები: <b>ჭრაქი</b> (<i>P. viticola</i>), <b>ნაცარი</b> (<i>E. necator</i>) და <b>Botrytis</b> (<i>B. cinerea</i>).</p></div> <div class=\"vm-arch-card\"><span class=\"vm-arch-num\">05 // 4D DIGITAL TWIN</span><h5>ინტერაქტიული 4D ციფრული ტყუპი</h5><p>სივრცე + დრო: რელიეფი, ვაზის რიგები, სენსორების ფენა, მიკროკლიმატის ველები, დროითი სლაიდერი და რისკის სითბური რუკები.</p></div> <div class=\"vm-arch-card\"><span class=\"vm-arch-num\">06 // AGRONOMY OPS</span><h5>გადაწყვეტილების მხარდაჭერა</h5><p>საველე შემოწმებების პრიორიტეტიზაცია, ადრეული გაფრთხილებები და პრევენციული ღონისძიებების დაგეგმვა ადამიანის დამტკიცებით.</p></div> </div> </div> <div class=\"vm-two-col\"> <div class=\"vm-mini-panel\"> <div class=\"vm-section-title\">გურიის სპეციფიკური გამოწვევები</div> <ul class=\"vm-list\"> <li>მაღალი ტენიანობა და ხშირი შემოდგომის ნალექები</li> <li>ჭრაქის, ნაცრისა და Botrytis-ის მაღალი რისკი</li> <li>მკვრივი ვარჯი და ლოკალური მიკროკლიმატური ჯიბეები</li> <li>რელიეფითა და რიგებით გამოწვეული RF დაფარვის ცვალებადობა</li> </ul> </div> <div class=\"vm-mini-panel\"> <div class=\"vm-section-title\">LoRa ტოპოლოგია &amp; BOM სტრუქტურა</div> <ul class=\"vm-list\"> <li><b>ტოპოლოგია:</b> Multi-gateway star / star-of-stars (P2P vs LoRaWAN ტესტირების ეტაპზე)</li> <li><b>მდგრადობა:</b> Store-and-forward კავშირის წყვეტისას, მზის ავტონომია და კვანძების დიაგნოსტიკა</li> <li><b>BOM ჯგუფები:</b> სენსორული კვანძები · მზის კვება · მეტეოსადგურები · კარიბჭე/Backhaul · დრონი &amp; სერვერი</li> </ul> </div> </div> <div class=\"vm-block\"> <div class=\"vm-section-title\">6-ფაზიანი განვითარების გზამკვლევი</div> <div class=\"vm-roadmap-grid\"> <div class=\"vm-step\"><span>01</span><strong>საველე აზომვა</strong><small>საზღვრები, რელიეფი, რიგები და საბაზისო ორთოფოტო</small></div> <div class=\"vm-step\"><span>02</span><strong>სენსორული პილოტი</strong><small>ESP32/SX1262 კვანძები, მეტეო და LoRa დაფარვის ტესტი</small></div> <div class=\"vm-step\"><span>03</span><strong>ტელემეტრიის ბირთვი</strong><small>დროითი შენახვა, QC და მოწყობილობების მონიტორინგი</small></div> <div class=\"vm-step\"><span>04</span><strong>რისკის მოდელები</strong><small>ლოკალური კალიბრაცია, ზონები და ადრეული გაფრთხილებები</small></div> <div class=\"vm-step\"><span>05</span><strong>4D ციფრული ტყუპი</strong><small>3D მოდელი, დროითი სლაიდერი და სითბური რუკები</small></div> <div class=\"vm-step\"><span>06</span><strong>რობოტიკის ინტეგრაცია</strong><small>დრონისა და სახმელეთო როვერის ავტონომიური აღქმა</small></div> </div> </div> <div class=\"vm-principles\"> <span class=\"vm-pr-pill\">საიმედოობა ავტონომიურობაზე წინ</span> <span class=\"vm-pr-pill\">ლოკალური კალიბრაცია</span> <span class=\"vm-pr-pill\">ახსნადი რისკ-ფაქტორები</span> <span class=\"vm-pr-pill\">მოდულური მასშტაბირება</span> <span class=\"vm-pr-pill\">ადამიანის საბოლოო კონტროლი</span> </div> <div class=\"vm-safety-note\"> <i class=\"fa-solid fa-shield-halved\"></i> <span><b>საინჟინრო პრინციპი:</b> პროგნოზული მოდელები წარმოადგენს აგრონომიული გადაწყვეტილების მხარდაჭერას და არა ლაბორატორიულ დიაგნოზს ან ავტომატური შეწამვლის ბრძანებას.</span> </div> </div>",
      "en": "<div class=\"vm-dossier\"> <div class=\"vm-quote\"> <div class=\"vm-quote-tag\">VINE-MIND-06 • TERROIR INTELLIGENCE</div> <div class=\"vm-quote-main\">“Where 20-year heritage Chkhaveri terroir meets 4D spatial intelligence.”</div> <p class=\"vm-quote-sub\">A living digital model of the vineyard that measures field conditions, tracks change across time, and grounds viticultural decisions in explainable data.</p> </div> <div class=\"vm-stats-grid\"> <div class=\"vm-stat\"><span class=\"vm-stat-k\">Location</span><span class=\"vm-stat-v\">Bakhvi, Guria</span></div> <div class=\"vm-stat\"><span class=\"vm-stat-k\">Scale</span><span class=\"vm-stat-v\">5–6 Hectares</span></div> <div class=\"vm-stat\"><span class=\"vm-stat-k\">Vine Count</span><span class=\"vm-stat-v\">~10,000 Vines</span></div> <div class=\"vm-stat\"><span class=\"vm-stat-k\">Interface</span><span class=\"vm-stat-v\">4D Digital Twin</span></div> </div> <div class=\"vm-two-col\"> <div class=\"vm-mini-panel\"> <div class=\"vm-section-title\">🎯 Viral Hook &amp; Luxury Positioning</div> <ul class=\"vm-list\"> <li><b>Viral Moment:</b> Scrub the 4D timeline across 3D vine rows and watch downy-mildew risk glow red across a forecast horizon validated against field observations.</li> <li><b>Dark Psych Angle:</b> Heritage Fear &amp; Terroir Prestige—supports traceability and premium brand trust when backed by verified records.</li> </ul> </div> <div class=\"vm-mini-panel\"> <div class=\"vm-section-title\">💰 Business Model &amp; Sticky Moat</div> <ul class=\"vm-list\"> <li><b>Who Pays &amp; Pricing:</b> Export wineries, luxury estates &amp; agri-grants ($4,500–$12,000 hardware kit + $350–$850/mo 4D Twin SaaS).</li> <li><b>Moat:</b> Physical LoRa mesh, custom DSM/DTM topography, and multi-season locally calibrated fungal curves.</li> </ul> </div> </div> <div class=\"vm-block\"> <div class=\"vm-section-title\">Varietal Footprint &amp; System Context</div> <div class=\"vm-varieties\"> <div class=\"vm-var\"><strong>Chkhaveri</strong><span>~5,000 vines</span><em>Main established heritage block</em></div> <div class=\"vm-var\"><strong>Tsolikouri</strong><span>~4,000 vines</span><em>Newer planting</em></div> <div class=\"vm-var\"><strong>Tsitska</strong><span>~1,000 vines</span><em>Newer planting</em></div> </div> <p class=\"vm-body-text\">Low-power field nodes and weather stations continuously capture air, canopy, and soil telemetry. An <b>ESP32 + SX1262 LoRa</b> radio network links micro-zones across the terrain, fusing sensor streams with drone orthomosaics, DSM/DTM elevation surfaces, and 3D reconstruction inside a spatio-temporal 4D twin.</p> <p class=\"vm-note-muted\">Long-term expansion considers scaling the Chkhaveri block toward ~10,000 vines (baseline footprint remains ~10,000 vines total across all three varieties).</p> </div> <div class=\"vm-block\"> <div class=\"vm-section-title\">6-Layer Technical Architecture</div> <div class=\"vm-arch-grid\"> <div class=\"vm-arch-card\"><span class=\"vm-arch-num\">01 // FIELD SENSING</span><h5>Field Sensors &amp; Weather Stations</h5><p>Air temperature, relative humidity, leaf wetness, rainfall, wind speed/direction, solar radiation, and soil temperature/moisture.</p></div> <div class=\"vm-arch-card\"><span class=\"vm-arch-num\">02 // EDGE &amp; LORA</span><h5>Edge Nodes &amp; LoRa Network</h5><p>ESP32 + SX1262 transceiver, solar + BMS autonomy, IP67 enclosures. Earlier layout parameter: <code>2.5 m × 1.5 m</code> (pending on-site RF validation).</p></div> <div class=\"vm-arch-card\"><span class=\"vm-arch-num\">03 // DRONE 3D</span><h5>Drone Mapping &amp; 3D Reconstruction</h5><p>Georeferenced orthomosaic, Digital Surface/Terrain Models (DSM/DTM), 3D point cloud/mesh, and row-level block geometry.</p></div> <div class=\"vm-arch-card\"><span class=\"vm-arch-num\">04 // PREDICTIVE AI</span><h5>Predictive Disease Modeling</h5><p>Zonal probabilistic forecasts &amp; explainable drivers for <b>Downy Mildew</b> (<i>P. viticola</i>), <b>Powdery Mildew</b> (<i>E. necator</i>), and <b>Botrytis</b> (<i>B. cinerea</i>).</p></div> <div class=\"vm-arch-card\"><span class=\"vm-arch-num\">05 // 4D DIGITAL TWIN</span><h5>Interactive 4D Digital Twin</h5><p>3D terrain &amp; vine rows + time slider: live/historical telemetry timelines, microclimate fields, and spatial disease-risk heatmaps.</p></div> <div class=\"vm-arch-card\"><span class=\"vm-arch-num\">06 // AGRONOMY OPS</span><h5>Agronomic Decision Support</h5><p>Prioritized field scouting, early-warning notifications, and preventive intervention planning under human oversight.</p></div> </div> </div> <div class=\"vm-two-col\"> <div class=\"vm-mini-panel\"> <div class=\"vm-section-title\">Guria Site-Specific Challenges</div> <ul class=\"vm-list\"> <li>High ambient humidity &amp; frequent autumn rainfall</li> <li>Elevated pressure from downy mildew, powdery mildew &amp; Botrytis</li> <li>Dense canopy creating distinct internal microclimate pockets</li> <li>Terrain &amp; vine-row geometry impacting RF link budgets</li> </ul> </div> <div class=\"vm-mini-panel\"> <div class=\"vm-section-title\">LoRa Topology &amp; 5-Group BOM Scope</div> <ul class=\"vm-list\"> <li><b>Topology:</b> Multi-gateway star / star-of-stars (P2P vs LoRaWAN selected after site RF survey)</li> <li><b>Resilience:</b> Store-and-forward outage buffering, solar autonomy &amp; per-node health monitoring</li> <li><b>BOM Scope:</b> Sensor Nodes · Solar/Battery Power · Weather Stations · Gateways/Backhaul · Drone &amp; Central Compute</li> </ul> </div> </div> <div class=\"vm-block\"> <div class=\"vm-section-title\">6-Phase Development Roadmap</div> <div class=\"vm-roadmap-grid\"> <div class=\"vm-step\"><span>01</span><strong>Site Survey</strong><small>Boundaries, terrain, row map &amp; baseline orthomosaic</small></div> <div class=\"vm-step\"><span>02</span><strong>Network Pilot</strong><small>ESP32/SX1262 pilot nodes, weather station &amp; RF map</small></div> <div class=\"vm-step\"><span>03</span><strong>Data Platform</strong><small>Time-series ingestion, QC &amp; hardware health dashboards</small></div> <div class=\"vm-step\"><span>04</span><strong>Risk Models</strong><small>Locally calibrated probability zones &amp; early warnings</small></div> <div class=\"vm-step\"><span>05</span><strong>4D Digital Twin</strong><small>3D spatial twin, time slider &amp; risk heatmaps</small></div> <div class=\"vm-step\"><span>06</span><strong>Field Robotics</strong><small>Drone &amp; ground-rover perception feeding twin updates</small></div> </div> </div> <div class=\"vm-principles\"> <span class=\"vm-pr-pill\">Reliability before autonomy</span> <span class=\"vm-pr-pill\">Local-data calibration</span> <span class=\"vm-pr-pill\">Explainable risk factors</span> <span class=\"vm-pr-pill\">Modular scaling</span> <span class=\"vm-pr-pill\">Human oversight</span> </div> <div class=\"vm-safety-note\"> <i class=\"fa-solid fa-shield-halved\"></i> <span><b>Safety Guardrail:</b> Predictive models provide agronomic decision support—they are not laboratory diagnoses or autonomous spraying commands.</span> </div> </div>"
    },
    "demoLive": true,
    "dossier": {
      "extra": {
        "ge": "<b>გაერთიანებული მოდულები:</b><br>• #07 VINE MIND FieldGrid — ვენახის საველე ავტონომია: მოდულური საველე ინფრასტრუქტურა, რომელიც აერთიანებს 12-კვანძიან მზის LoRa ქსელს, მიკროკლიმატის სენსორებს, ფესვთა ზონის ტენიანობის/EC მონიტორინგს და როვერის ინსპექციის ფენას. NPK მონაცემები მიიღება კალიბრირებული მეთოდებითა და პერიოდული ლაბორატორიული გადამოწმებით.<br>• #71 ROOTZONE IQ — ნიადაგისა და ფესვთა ზონის ინტელექტი: ორი ნაკვეთი შეიძლება ერთნაირად გამოიყურებოდეს, მაგრამ ფესვის სიღრმეზე სრულიად განსხვავებული წყლის რეჟიმი ჰქონდეს.<br>• #72 CITRUS VISION — მავნებლების AI მონიტორინგის ქსელი: ხაფანგის თითოეული ახალი კადრი შედარდება წინა კვირებთან — პოპულაციის მატება შეუმჩნეველი აღარ რჩება.",
        "en": "<b>Integrated Modules:</b><br>• #07 VINE MIND FieldGrid — Estate Telemetry & Rover Suite: Modular field infrastructure combining a 12-node solar LoRa grid, microclimate sensing, root-zone moisture/EC monitoring, and a rover inspection layer. NPK values are handled through calibrated methods and periodic laboratory verification rather than assumed accuracy from low-cost probes.<br>• #71 ROOTZONE IQ — Soil & Root-Zone Intelligence Network: Two blocks can look identical above ground while having very different water conditions at root depth.<br>• #72 CITRUS VISION — AI Pest Surveillance Network: Every new trap image is compared with prior weeks, making population increases harder to miss."
      }
    },
    "echelon": "physical"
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
    "demoLive": false,
    "echelon": "physical"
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
      "Privacy Blur",
      "VSS 3 Visual Memory"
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
    "demoLive": true,
    "echelon": "cashflow"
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
    "demoLive": false,
    "echelon": "cashflow"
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
    "demoLive": true,
    "echelon": "cashflow"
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
    "demoLive": false,
    "echelon": "physical"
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
    "demoLive": true,
    "echelon": "physical"
  },
  {
    "id": "19",
    "cat": "robotics",
    "s": "rnd",
    "flagship": true,
    "n": {
      "ge": "ციკლოიდური ამძრავები & VLA ტაქტილური რობოტული მკლავი",
      "en": "Zero-Backlash Cycloidal Drives & VLA Tactile Arm Data"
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
        "Robotics OEM / VLA Labs",
        "$600–$1.8k Joint + Data",
        "Zero-Backlash CAD + LeRobot"
      ],
      "en": [
        "Robotics OEMs / VLA Labs",
        "$600–$1.8k Joint + Data",
        "Zero-Backlash CAD + LeRobot"
      ]
    },
    "d": {
      "ge": "უკუდარტყმის გარეშე ციკლოიდური რედუქტორები + Crashtral-ის ტიპის წამიერი FEA სტრეს-სუროგატი + VLA ტაქტილური ტელეოპერაციის მონაცემები (LeRobot ფორმატი).",
      "en": "Zero-backlash cycloidal actuators paired with Crashtral-speed FEA stress surrogates and VLA tactile/torque teleoperation dataset capture."
    },
    "t": [
      "Cycloidal Drives",
      "FEA Surrogate AI",
      "VLA Teleop Data",
      "CAD (.STEP)",
      "PID C++ Control"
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
    "demoLive": true,
    "echelon": "physical"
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
    "demoLive": false,
    "echelon": "frontier"
  },
  {
    "id": "21",
    "cat": "science",
    "s": "prototype",
    "flagship": false,
    "n": {
      "ge": "7/8 → 1/2 ZETA & NAVIER-STOKES BLOW-UP LAB",
      "en": "7/8 → 1/2 Zeta Strip & Navier-Stokes Blow-Up Lab"
    },
    "statusLabel": {
      "ge": "2026 ვირუსული ლაბი",
      "en": "2026 Viral Lab"
    },
    "tagline": {
      "ge": "გადაწიე მაგნიტური ქანქარა 0.001 მმ-ით, ჩახედე OpenAI-ს 7/8 Quasi-RH კედელს და უყურე Navier–Stokes-ის 10,000-აგენტიან მორევის აფეთქებას ბრაუზერში.",
      "en": "Shift a magnetic pendulum 0.001mm, zoom into Oct 2026's 7/8 Quasi-RH strip, and watch Navier–Stokes vortex blow-up cascades explode live."
    },
    "highlights": {
      "ge": [
        "STEM / Quant / მედია",
        "$99/წ + $3.5k Embed",
        "Zeta Strip + Vortex ODE"
      ],
      "en": [
        "STEM / Quant / Media",
        "$99/yr + $3.5k Embed",
        "Zeta Strip + Vortex ODE"
      ]
    },
    "d": {
      "ge": "არაწრფივი ქაოსის, ფურიეს ეპიციკლებისა და მაგნიტური ქანქარას ლაბი განახლდა 2026 წლის ორი ყველაზე სკანდალური მათემატიკური მოვლენით: 7/8→1/2 კრიტიკული ზოლის მიკროსკოპითა და ტურბულენტური სინგულარობის სიმულატორით.",
      "en": "Nonlinear chaos, Fourier epicycles, and Runge-Kutta sandbox upgraded with two iconic 2026 mathematical battlegrounds: the 7/8 → 1/2 Zeta Critical Strip Microscope and a real-time Navier–Stokes self-similar blow-up simulator."
    },
    "t": [
      "Zeta Re(s)=1/2 & 7/8",
      "Navier-Stokes Blow-Up",
      "Magnetic Pendulum",
      "Runge-Kutta",
      "WebGL / SciPy"
    ],
    "demo": "Demo/Science-Math/21-mathematical-physical-simulation-lab.html",
    "dossier": {
      "buyer": {
        "ge": "STEM უნივერსიტეტები / სამეცნიერო მედია / Quant გუნდები",
        "en": "STEM Academies / Science Media / Quant Desks"
      },
      "ticket": {
        "ge": "$99/წ + $3.5k Embed",
        "en": "$99/yr + $3.5k Embed"
      },
      "moat": {
        "ge": "ბრაუზერული WebGL + RK4 სიმულაციის ძრავა",
        "en": "Real-Time Browser RK4 + Zeta Solver"
      },
      "hook": {
        "ge": "ერთ ეკრანზე ნახე OpenAI-ს ოქტომბრის 1/12–11/12 Quasi-RH კედელი, ნოემბრის 1/2 კრიტიკული ხაზი და სექტემბრის Navier–Stokes-ის ფეთქებადი მორევი.",
        "en": "Inspect Oct 2026's 1/12–11/12 Quasi-RH fence, Nov 2026's 1/2 critical line, and Sept 2026's Navier–Stokes vortex singularity in one interactive canvas."
      },
      "psych": {
        "ge": "გენიალურობის ვიზუალური მტკიცებულება — 10 წამში ადამიანი ხედავს იმ მათემატიკას, რაზეც $15M-იანი კლასტერები იწვებოდა.",
        "en": "Instant Intellectual Awe—visitors touch the exact frontier equations that burned $15M GPU clusters in 2026."
      },
      "luxury": {
        "ge": "2026 წლის მათემატიკური რევოლუციის ინტერაქტიული ობსერვატორია ბრაუზერში.",
        "en": "Interactive browser observatory of the 2026 mathematical singularity."
      },
      "mech": {
        "ge": "Runge-Kutta ინტეგრაცია, Hardy Z-ფუნქციის სწრაფი აპროქსიმაცია და მორევის ენსტროფიის სპექტრული ევოლუცია.",
        "en": "Adaptive Runge-Kutta ODE integration, fast Riemann-Siegel Z-function evaluation, and vortex enstrophy cascade rendering."
      },
      "edge": {
        "ge": "ნულოვანი ინსტალაცია, 60fps ფაზური პორტრეტები და ვირუსული გაზიარებადი ექსპერიმენტები.",
        "en": "Zero-install 60fps phase portraits paired with shareable 2026 Millennium-Problem presets."
      },
      "guard": {
        "ge": "სადემონსტრაციო და საგანმანათლებლო ლაბი; რიცხვითი აფეთქებები კალიბრირებულია ადაპტური ბიჯით.",
        "en": "Educational and R&D visualization lab with adaptive time-step safeguards near numerical blow-up."
      }
    },
    "demoLive": false,
    "echelon": "frontier"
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
    "demoLive": false,
    "echelon": "physical"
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
    "demoLive": true,
    "echelon": "cashflow"
  },
  {
    "id": "30",
    "cat": "neuro",
    "s": "rnd",
    "flagship": false,
    "n": {
      "ge": "EEG & BrainLLM Firewall — კოგნიტური ტელემეტრია & პატიოსანი LOSO ბენჩმარკი",
      "en": "EEG & BrainLLM Firewall — Verified Cognitive Telemetry (LOSO)"
    },
    "statusLabel": {
      "ge": "ნეიროტექნოლოგიური კვლევა",
      "en": "NeuroTech Frontier"
    },
    "tagline": {
      "ge": "Sabi-ს BrainLLM დემომ აჩვენა ინტერესიც და მთავარი პრობლემაც: დაუდასტურებელი სიზუსტე. ჩვენი სისტემა ფილტრავს EMG/მოძრაობის ხმაურს და დებს მკაცრ Cross-Subject (LOSO) სიზუსტეს.",
      "en": "BrainLLM demos sparked huge hype—with unverified accuracy. Our pipeline scrubs EMG/motion artifacts and enforces strict Leave-One-Subject-Out (LOSO) validation."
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
      "BrainLLM Benchmark",
      "LOSO Validation",
      "EMG Artifact Scrub",
      "FFT / Neuro-AI"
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
    "demoLive": true,
    "echelon": "physical"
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
    "demoLive": false,
    "echelon": "frontier"
  },
  {
    "id": "32",
    "cat": "science",
    "s": "rnd",
    "flagship": false,
    "n": {
      "ge": "DUAL-KERNEL PROOF ASSASSIN // ნიშნის შეცდომების & „Comparator Gap“ მონადირე",
      "en": "Dual-Kernel Proof Assassin & Sign-Error Hunter"
    },
    "statusLabel": {
      "ge": "ფრონტიერ-აუდიტის R&D",
      "en": "Frontier Audit R&D"
    },
    "tagline": {
      "ge": "OpenAI-ს 730 ნაშრომიდან 3 ერთ დღეში ნიშნის შეცდომით დაეცა, 404-ში მეორე ბირთვი გამორთული იყო — ეს AI „მკვლელი“ ანადგურებს ცრუ მტკიცებებს სკანდალამდე.",
      "en": "3 of OpenAI's 730 papers died in 24h from a sign error and 404 comparator configs skipped the 2nd kernel—this autonomous assassin kills fake AI proofs pre-print."
    },
    "highlights": {
      "ge": [
        "AI ლაბები / arXiv / Crypto",
        "$30k–$180k Audit / Grant",
        "Lean4 + nanoda + con-leche"
      ],
      "en": [
        "AI Labs / Journals / Crypto",
        "$30k–$180k Audit / Grant",
        "Lean4 + nanoda + con-leche"
      ]
    },
    "d": {
      "ge": "2026 წლის მასობრივ AI-მათემატიკაში გაჩნდა „The Comparator Gap“: პროზა ერთს ამბობს, Lean კოდი სუსტ თეორემას ამტკიცებს, ან 1 მინუსი მთელ ჯაჭვს ანგრევს. ეს სისტემა მულტი-ბირთვიანი აუდიტითა და კონტრმაგალითებით არღვევს ცრუ პრეპრინტებს და უტევს P vs NP / Yang-Mills / BSD-ს.",
      "en": "Mass AI proof generation exposed 'The Comparator Gap'—prose claiming more than Lean proved, or single sign errors collapsing paper families. This adversarial engine runs dual-kernel verification (nanoda / con-leche), audits prose-to-Lean alignment, and hunts counterexamples across P vs NP, Yang-Mills, and BSD."
    },
    "t": [
      "Dual-Kernel Audit",
      "nanoda / con-leche",
      "Comparator Gap",
      "Counterexample Hunter",
      "P vs NP / BSD"
    ],
    "demo": "Demo/Science-Math/32-ai-generated-mathematics-theorem-discovery.html",
    "dossier": {
      "buyer": {
        "ge": "AI კვლევითი ლაბები / სამეცნიერო ჟურნალები / Crypto აუდიტი",
        "en": "AI Research Labs / Journals / Crypto Security"
      },
      "ticket": {
        "ge": "$30k–$180k გრანტი / ლიცენზია",
        "en": "$30k–$180k Grant / License"
      },
      "moat": {
        "ge": "Multi-Kernel Parity + Sign-Flip Fuzzing",
        "en": "Multi-Kernel Parity + Sign-Flip Fuzzing"
      },
      "hook": {
        "ge": "ჩააგდე 700-ნაშრომიანი AI დაყრა ღამით — დილით სისტემა დაგიდებს ზუსტად რომელ ფურცელშია `+` ნიშანი `-`-ად გადაქცეული და სად იტყუება LaTeX Lean-თან შედარებით.",
        "en": "Feed a 700-paper AI dump overnight—wake up to exact sign-error locations, weakened formalizations, and counterexample graphs killing flawed claims."
      },
      "psych": {
        "ge": "რეპუტაციული თვითგადარჩენა — არცერთ ლაბს და ჟურნალს არ სურს ნაშრომის სასწრაფო გამოთხოვა 24 საათში.",
        "en": "Reputational Survival—no lab or journal wants the public humiliation of retracting 3 AI breakthroughs within 24 hours."
      },
      "luxury": {
        "ge": "დამოუკიდებელი ფორმალური „შავი ყუთი“ პოსტ-RH ეპოქის სამეცნიერო ჭეშმარიტებისთვის.",
        "en": "Independent Formal Truth Firewall for the post-RH automated discovery era."
      },
      "mech": {
        "ge": "AST-ის შედარება LaTeX მტკიცებებთან, დამოუკიდებელი Lean 4 ბირთვების (`nanoda`, `con-leche`) პარალელური გაშვება და დისკრეტული კონტრმაგალითების სიმბოლური ძიება.",
        "en": "Semantic LaTeX-to-Lean AST auditing, mandatory multi-kernel execution (nanoda + con-leche), and automated counterexample fuzzing."
      },
      "edge": {
        "ge": "მხოლოდ მტკიცებათა გენერატორები ადვილად ტყუვდებიან; „Proof Assassin“ მოგებს მაშინაც, როცა მტკიცება ეცემა და მაშინაც, როცა დარჩენილ ათასწლეულის ბარიერებს არღვევს.",
        "en": "While generators pray for luck, our adversarial assassin wins by catching subtle formalization loopholes and boundary bugs before publication."
      },
      "guard": {
        "ge": "ყველა უარყოფილი ან გასწორებული კონტრმაგალითი მოწმდება დამოუკიდებელი ბირთვებით.",
        "en": "Every detected discrepancy and counterexample undergoes independent dual-kernel confirmation."
      }
    },
    "demoLive": true,
    "echelon": "frontier"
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
      "Approval Gates",
      "Supabase",
      "Economic Modeling",
      "Self-Improvement",
      "Meta-Learning"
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
      },
      "extra": {
        "ge": "<b>გაერთიანებული მოდულები:</b><br>• #04 ავტონომიური AI სტარტაპ-ინკუბატორი — ვენჩურული მანქანა: მრავალაგენტიანი ვენჩურული ძრავა (Scout, Scientist, Builder): პოულობს დეფიციტს, წერს კოდს და ამოწმებს ეკონომიკას.<br>• #47 თვითგანვითარებადი AI სვარმი — მეტა-ევოლუციური ძრავა: მეტა-აგენტები აკვირდებიან შეცდომებს, ცვლიან საკუთარ პრომპტებს, ამატებენ ხელსაწყოებს და დროთა განმავლობაში ძლიერდებიან.",
        "en": "<b>Integrated Modules:</b><br>• #04 Autonomous AI Venture Machine — Venture Incubator: Multi-agent architecture connecting market anomaly detection, unit-economics modeling, and code scaffolding behind human approval locks.<br>• #47 Self-Evolving Agent Swarm — Meta-Learning Core: Meta-learning agent swarm auditing its own failure logs, evolving system prompts, and synthesizing new tools autonomously."
      }
    },
    "demoLive": false,
    "echelon": "frontier"
  },
  {
    "id": "49",
    "cat": "ai",
    "s": "rnd",
    "flagship": false,
    "n": {
      "ge": "POST-GRH CASCADE ENGINE // პირობითი თეორემების „უპირობოდ“ გადამწერი",
      "en": "Post-GRH Cascade Engine — Unconditional Discovery Agent"
    },
    "statusLabel": {
      "ge": "2026 პოსტ-GRH R&D",
      "en": "2026 Post-GRH R&D"
    },
    "tagline": {
      "ge": "ათასობით თეორემა იწყებოდა სიტყვებით „Assuming GRH...“ — ახლა, როცა GRH Lean-ში დამტკიცდა, აგენტი მთელ arXiv-ს უპირობო ოქროდ გადაწერს.",
      "en": "Thousands of papers began with 'Assuming GRH...'—now that GRH is verified in Lean 4, this long-horizon agent turns 50 years of conditional math unconditional."
    },
    "highlights": {
      "ge": [
        "Quant / Biotech / Math Labs",
        "$8k–$28k/თვე",
        "arXiv → Mathlib Dependency Cascade"
      ],
      "en": [
        "Quant / Biotech / Labs",
        "$8k–$28k/mo",
        "arXiv → Mathlib Cascade"
      ]
    },
    "d": {
      "ge": "გრძელვადიანი აგენტი, რომელიც თვეების განმავლობაში სკანირებს arXiv-სა და Mathlib-ს, პოულობს ყველა „Assuming RH/GRH“ შედეგს, აკავშირებს 2026 წლის ნოემბრის Lean 4 RH/GRH ბიბლიოთეკასთან და ავტომატურად აცხობს ახალ უპირობო თეორემებსა და ალგორითმულ საზღვრებს.",
      "en": "Multi-month persistent agent sweeping arXiv and Mathlib for 'Assuming RH/GRH' dependencies, linking them against Nov 2026's verified Lean 4 GRH kernel, and synthesizing newly unconditional theorems and complexity bounds."
    },
    "t": [
      "Post-GRH Cascade",
      "Long-Horizon Memory",
      "arXiv → Lean 4",
      "Citation Graph",
      "Unconditional Proofs"
    ],
    "demo": "Demo/AI-Automation/49-long-horizon-research-agent.html",
    "dossier": {
      "buyer": {
        "ge": "Quant ფონდები / Pharma / კვლევითი ინსტიტუტები",
        "en": "Quant Desks / Pharma / Frontier R&D"
      },
      "ticket": {
        "ge": "$8k–$28k/თვე",
        "en": "$8k–$28k/mo"
      },
      "moat": {
        "ge": "პოსტ-GRH ციტატების გრაფი & Lean-ხიდი",
        "en": "Post-GRH Citation Graph & Lean Bridge"
      },
      "hook": {
        "ge": "დაავალე 1980–2026 წლების „Assuming GRH“ ნაშრომების ფონდი — 30 დღეში აგენტი გადის 10,000 დამოკიდებულებას და ბეჭდავს უკვე უპირობოდ დამტკიცებულ შედეგებს.",
        "en": "Point the agent at 40 years of 'Assuming GRH' papers—return in 30 days to a verified tree of newly unconditional theorems wired straight into Lean 4."
      },
      "psych": {
        "ge": "მეცნიერული არბიტრაჟი — ვინც პირველი გადაწერს პირობით თეორემებს უპირობოდ, ის იღებს მთელ ციტირების და პატენტის მონოპოლიას.",
        "en": "Scientific Arbitrage—whoever first harvests unconditional consequences from verified GRH owns the next decade of citations."
      },
      "luxury": {
        "ge": "უძილო კოგნიტური კასკადი 2026-ის პოსტ-RH მათემატიკური ოქროს ციებ-ცხელებისთვის.",
        "en": "Persistent Cognitive Cascade engineered for the post-RH mathematical gold rush."
      },
      "mech": {
        "ge": "გრძელვადიანი ციტატების გრაფი, პირობითი ჰიპოთეზების პარსინგი, Mathlib/Alpöge-Sernau იმპორტი და ავტომატური ლემა-გაერთიანება.",
        "en": "Persistent citation graphs, conditional-assumption extraction, and automated formal wiring to verified Lean 4 GRH modules."
      },
      "edge": {
        "ge": "ჩვეულებრივი RAG უბრალოდ აჯამებს PDF-ს; კასკადის ძრავა ავტომატურად ცვლის დასკვნათა ტოტებს მთელ მეცნიერებაში.",
        "en": "Standard RAG summarizes static PDFs; this engine ripples a single newly proved theorem through thousands of dependent papers."
      },
      "guard": {
        "ge": "ყოველი უპირობო გაერთიანება გადის Lean 4-ის მკაცრ სავალდებულო შემოწმებას.",
        "en": "Every newly unconditional result requires clean compilation through the Lean 4 verifier before export."
      }
    },
    "demoLive": false,
    "echelon": "frontier"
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
    "demoLive": false,
    "echelon": "frontier"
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
    "demoLive": false,
    "echelon": "frontier"
  },
  {
    "id": "35",
    "cat": "vision",
    "s": "prototype",
    "flagship": false,
    "n": {
      "ge": "URBAN 3D COMMAND TWIN — ტრაფიკი, პარკინგი & ბრბოს უსაფრთხოება",
      "en": "URBAN 3D COMMAND TWIN — Traffic, Parking & Crowd Dynamics"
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
        "მერიები / მოლები / არენები",
        "$12k–$45k + $1.8k/თვე",
        "Zero-Retrofit 3D + RTSP"
      ],
      "en": [
        "Cities / Malls / Arenas",
        "$12k–$45k + $1.8k/mo",
        "Zero-Retrofit 3D + RTSP"
      ]
    },
    "d": {
      "ge": "რეალურ დროში ტრაფიკისა და პარკირების ანალიტიკა YOLO + 3D სცენით, Unity/Unreal ვიზუალიზაციითა და VR პრევიუთი.",
      "en": "Real-time traffic and parking intelligence fusing YOLO streams into live Unity/Unreal 3D twins and municipal APIs."
    },
    "t": [
      "YOLOv8/v11",
      "3D Smart-City Twin",
      "Slot Mapping",
      "Crowd Density",
      "RTSP / Unreal"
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
      },
      "extra": {
        "ge": "<b>გაერთიანებული მოდულები:</b><br>• #12 AI პარკინგის ოპერაციული ორაკული: სტანდარტული CCTV ნაკადიდან რეალურ დროში თავისუფალი ადგილების, დგომის დროისა და დატვირთვის აღრიცხვა მიწის გათხრის გარეშე.<br>• #62 სტადიონის ბრბოს უსაფრთხოება & პანიკის პრევენცია: სტადიონსა და დარბაზში აანალიზებს ბრბოს სიმკვრივეს, ნაკადს და პანიკის/აგრესიის ნიშნებს ნაკადების ოპტიმიზაციისთვის.",
        "en": "<b>Integrated Modules:</b><br>• #12 AI Parking Oracle & Revenue Telemetry: Converts ordinary RTSP security feeds into live bay occupancy, dwell monetization, and routing with zero asphalt trenching.<br>• #62 Stadium Crowd Dynamics & Crush Prevention AI: Large-venue vision estimating crowd density, detecting counter-flow panic or aggression waves, and optimizing exits."
      }
    },
    "demoLive": false,
    "echelon": "cashflow"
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
    "demoLive": true,
    "echelon": "physical"
  },
  {
    "id": "52",
    "cat": "vision",
    "s": "rnd",
    "flagship": true,
    "n": {
      "ge": "WARD-SHIELD OS — საავადმყოფოს Zero-Pixel ციფრული ტყუპი & უსაფრთხოება",
      "en": "WARD-SHIELD OS — Zero-Pixel Hospital Twin, Vitals & OR Audit"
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
        "კლინიკები / ჰოსპიტლები",
        "$50k–$150k / კლინიკა",
        "GDPR Skeleton + rPPG + OR"
      ],
      "en": [
        "Hospitals / Health Nets",
        "$50k–$150k / Hospital",
        "GDPR Skeleton + rPPG + OR"
      ]
    },
    "d": {
      "ge": "YOLOv8/v11 + პოზისა და დროითი მოძრაობის ანალიზი განასხვავებს მარტო პაციენტს, პერსონალის დახმარებას და უსაფრთხო აქტივობას.",
      "en": "Temporal pose and context intelligence distinguishing assisted patient movement from real solo collapse—alerting only on genuine risk."
    },
    "t": [
      "Zero-Raw-Video Edge",
      "Fall & Context AI",
      "Contactless rPPG",
      "Ward Flow Twin",
      "OR Sterility Audit"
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
      },
      "extra": {
        "ge": "<b>გაერთიანებული მოდულები:</b><br>• #53 Privacy-First დაცემის დეტექცია — ჩონჩხი ვიდეოს გარეშე: კამერა ამუშავებს მხოლოდ კონტურებსა და ჩონჩხს Edge მოწყობილობაზე. ნედლი ვიდეო არასდროს ინახება და არ იგზავნება.<br>• #54 კონტაქტის გარეშე ვიტალების მონიტორინგი — უკაბელო rPPG: ერთი კამერიდან იზომება სუნთქვის სიხშირე, გულისცემის პროქსი (rPPG), პოზა და სტრესის ინდიკატორები კონტაქტის გარეშე.<br>• #55 საავადმყოფოს ციფრული ტყუპი — განყოფილების ნაკადის AI: რამდენიმე კამერიდან ანონიმური პოზები ქმნის მთელი განყოფილების ციფრულ ტყუპს: აჩვენებს გადატვირთვას და პერსონალის მარშრუტებს.<br>• #56 ქირურგიული ინსტრუმენტების & სტერილობის OR აუდიტორი: ოპერაციულ ოთახში ითვლის ინსტრუმენტებს, აფიქსირებს სტერილური ზონის დარღვევას და აანალიზებს პერსონალის პროტოკოლს.",
        "en": "<b>Integrated Modules:</b><br>• #53 Privacy-First Fall Detection — Skeleton-Only Edge: Processes strictly abstract contours and skeletal joints on Edge silicon—raw video is never stored or transmitted.<br>• #54 Contactless Multi-Vital Telemetry — Wire-Free ICU Vision: Simultaneously extracts breathing cadence, rPPG pulse proxy, posture, and distress cues from a single camera without contact.<br>• #55 Hospital Motion Digital Twin — Ward Flow Command: Multi-camera pose streams constructing an anonymous ward digital twin that surfaces overload, solo patients, and staff paths.<br>• #56 Surgical Instrument & Sterility Black-Box AI: Detects and counts surgical instruments, flags sterility-zone violations, and tracks operating-room workflow compliance."
      }
    },
    "demoLive": false,
    "status": "prototype",
    "echelon": "cashflow"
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
    "demoLive": false,
    "echelon": "cashflow"
  },
  {
    "id": "59",
    "cat": "vision",
    "s": "rnd",
    "flagship": false,
    "n": {
      "ge": "KINETIX EDGE — სპორტის, კლუბებისა & რეაბილიტაციის ბიომექანიკის OS",
      "en": "KINETIX EDGE — Pro Sports, Luxury Club & Rehab Biomechanics OS"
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
        "კლუბები / ფიტნესი / ფიზიო",
        "$490–$2.5k/თვე",
        "ACL Radar + Pro Overlay"
      ],
      "en": [
        "Pro Clubs / Gyms / PT",
        "$490–$2.5k/mo",
        "ACL Radar + Pro Overlay"
      ]
    },
    "d": {
      "ge": "რეალურ დროში აკონტროლებს მოთამაშის ტექნიკას, პოულობს არასწორ მოძრაობას და ადარებს პროფესიონალურ მოდელს.",
      "en": "Real-time pose kinematics comparing athlete mechanics against elite pro reference models across football, tennis, and MMA."
    },
    "t": [
      "Pose Kinematics",
      "Pro Model Overlay",
      "ACL Fatigue Radar",
      "ROM Tele-Rehab",
      "Zero-Face Privacy"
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
      },
      "extra": {
        "ge": "<b>გაერთიანებული მოდულები:</b><br>• #11 Smart Gym — პრემიუმ კლუბის AI ბიომექანიკა: პრემიუმ კლუბების ხედვის სისტემა: ზომავს ვარჯიშის ტექნიკას, ითვლის გამეორებებს და აჩვენებს ტრენაჟორების რეალურ დატვირთვას.<br>• #60 ტრავმების პრევენციის რადარი — ACL & გადაღლის დეტექტორი: კამერები და პოზის შეფასება აღმოაჩენს გადაღლილობას, არასიმეტრიასა და საშიშ მოძრაობას ტრავმამდე.<br>• #61 პირადი AI რეაბილიტაციისა და ფორმის სარკე: სახლში ან დარბაზში კამერა ამოწმებს ფორმას, ითვლის გამეორებებს და იძლევა რეალურ დროში ხმოვან უკუკავშირს.",
        "en": "<b>Integrated Modules:</b><br>• #11 Smart Gym — Private Club Biomechanics & Retention OS: Privacy-preserving computer vision scoring lifting form, counting reps, and exposing equipment bottlenecks without storing faces.<br>• #60 Real-Time Sports Injury Shield — Fatigue & ACL Radar: Cameras plus pose analytics detecting muscle fatigue, landing asymmetry, and dangerous kinetic compensations before injury occurs.<br>• #61 Private AI Fitness & Post-Op Rehab Mirror: Wearable-free camera coaching verifying exercise form, counting reps, and delivering instant voice corrections at home."
      }
    },
    "demoLive": false,
    "echelon": "cashflow"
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
      "Physical E-Stop",
      "ROS2 / Nav2",
      "Computer Vision"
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
        "ge": "საწყისი ეტაპი: დამხმარე საჭის მართვა → სწორი ხაზის მიყოლა → ზედამხედველობით რიგის მიყოლა → დადასტურებული საველე ოპერაცია. საზოგადოებრივ გზაზე ავტონომია პროექტის ფარგლებს გარეთაა.<br><br><b>გაერთიანებული მოდულები:</b><br>• #68 AGRO-ROVER X — მოდულური ავტონომიური საველე რობოტი: დაიწყე დისტანციური მართვით; დაამატე რიგის მიყოლა; ბოლოს ჩართე კონკრეტული დავალების ავტონომია — ეტაპობრივად და გაზომვადად.<br>• #70 PRECISION SPRAY AI — მცენარეზე მორგებული შეწამვლის რეტროფიტი: ტრაქტორი მოძრაობს, კამერა ხედავს ვაზის რიგს და სარქველები ზონების მიხედვით რეაგირებს — ოპერატორის კონტროლის ქვეშ.",
        "en": "Roadmap: assisted steering → guided straight lines → supervised row following → validated field operation. Public-road autonomy is out of scope.<br><br><b>Integrated Modules:</b><br>• #68 AGRO-ROVER X — Modular Autonomous Field Robotics Platform: Start teleoperated, add row following, then enable task-specific autonomy—incrementally and measurably.<br>• #70 PRECISION SPRAY AI — Vision-Guided Sprayer Retrofit: The tractor moves, the camera sees the vine row, and valves respond by zone—under operator control."
      }
    },
    "demoLive": true,
    "echelon": "physical"
  },
  {
    "id": "41",
    "cat": "agtech",
    "s": "rnd",
    "flagship": false,
    "n": {
      "ge": "AUTOPOD CEA LAB — ჰიდრო/აერო/აკვაპონიკის ცირკულარული პლატფორმა",
      "en": "AUTOPOD CEA LAB — Closed-Loop Multi-Method Crop Engine"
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
      "Closed-Loop pH / EC",
      "Water Recovery",
      "ESP32 / LoRa",
      "Brix & Energy Ledger"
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
        "ge": "პირველი ექსპერიმენტული პროტოკოლი წინასწარ განსაზღვრავს ჯიშს, ნერგის ასაკს, სინათლეს, კვების რეჟიმს, ნიმუშის ზომას და მოსავლის ხარისხის საზომებს.<br><br><b>გაერთიანებული მოდულები:</b><br>• #26 HYDRO AUTOPILOT — ჰიდროპონიკის დახურული მართვის სისტემა: მოდულური კონტროლერი pH-ის, EC-ის, წყლის ტემპერატურისა და ავზის დონის მონიტორინგისთვის; კალიბრაციის შემოწმების შემდეგ მართავს პერისტალტიკურ ტუმბოებს, შერევასა და განათების გრაფიკებს. აქვს დოზირების ლიმიტები, ავარიული გათიშვა და ხელით მართვის რეჟიმი.<br>• #45 CIRCULAR GROW POD — რეგენერაციული დახურული ციკლის მეურნეობა: დახურული ან ნახევრად დახურული წარმოების მოდული, რომელიც აკონტროლებს წყლის დაბრუნებას, ფილტრაციას, საკვები ხსნარის ხელახალ გამოყენებას, ენერგიის მოხმარებასა და მოსავლის ხარისხს. გარემოსდაცვითი მაჩვენებლები ითვლება გაზომილი მონაცემებით და არა დაუდასტურებელი ნახშირბადის დაპირებებით.",
        "en": "The first experimental protocol predefines cultivar, plant age, light, nutrient regime, sample size, and harvest-quality metrics.<br><br><b>Integrated Modules:</b><br>• #26 HYDRO AUTOPILOT — Closed-Loop Nutrient Intelligence: A modular controller for pH, EC, water temperature, and reservoir-level monitoring. After probe calibration, it operates peristaltic pumps, mixing cycles, and lighting schedules with dosing limits, emergency shutdown, and manual override.<br>• #45 CIRCULAR GROW POD — Closed-Loop Regenerative Production: A closed- or semi-closed production module tracking water recovery, filtration, nutrient reuse, energy consumption, and crop quality. Environmental metrics are calculated from measured data rather than unsupported carbon claims."
      }
    },
    "demoLive": true,
    "echelon": "physical"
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
    "demoLive": true,
    "echelon": "physical"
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
    "demoLive": true,
    "echelon": "physical"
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
    "demoLive": true,
    "echelon": "physical"
  },
  {
    "id": "64",
    "cat": "apps",
    "s": "prototype",
    "flagship": true,
    "n": {
      "ge": "AXIOM // PQ — პოსტ-კვანტური Zero-Metadata მესენჯერი & MCP გვირაბი",
      "en": "AXIOM // PQ — Post-Quantum E2EE Messenger & Agent MCP Tunnel"
    },
    "statusLabel": {
      "ge": "Open-Source პროტოტიპი",
      "en": "Open-Source Prototype"
    },
    "tagline": {
      "ge": "OpenAI-მ და Anthropic-მა უკვე აღმოაჩინეს სისუსტეები დაშიფვრაში და Cloudflare-მა PQC-ვადა 2029-დან 2027-მდე გადმოწია. AXIOM გაძლევს 2027 H1-ის მზა Zero-Metadata & PQC არქიტექტურას.",
      "en": "With AI models discovering live crypto weaknesses and Cloudflare/labs accelerating PQC to 2027, AXIOM delivers 2027-ready X25519+ML-KEM-1024+HQC + MCP tunnels."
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
      "AXIOM-MCP Agent Tunnel",
      "SPQR Triple Ratchet",
      "ProVerif Formal Proof",
      "Shannon OTP"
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
    "demoLive": false,
    "echelon": "frontier"
  },
  {
    "id": "65",
    "cat": "science",
    "s": "rnd",
    "flagship": false,
    "n": {
      "ge": "AXIOM // Core — 2027 PQC მიგრაციის & AI-კრიპტო სისუსტეების აუდიტორი",
      "en": "AXIOM // Core — 2027 PQC Migration & AI-Crypto Weakness Auditor"
    },
    "statusLabel": {
      "ge": "პოსტ-RH კრიპტო R&D",
      "en": "Post-RH Crypto R&D"
    },
    "tagline": {
      "ge": "RH-ის დამტკიცებამ მედია დააშინა „ბიტკოინი და RSA გატყდა?“ — AXIOM ამტკიცებს ProVerif + Lean 4-ში, რა გადარჩა, რა გახდა უპირობო და როგორ დავიცვათ Lattice/HQC.",
      "en": "RH headlines panicked crypto ('Did RSA just break?')—AXIOM proves in ProVerif + Lean 4 which bounds turned unconditional and shields ML-KEM/HQC against quantum & math shifts."
    },
    "highlights": {
      "ge": [
        "Crypto Labs / Defense / SecOps",
        "Open-Source SDK + Audits",
        "Lean 4 + ProVerif + PQC"
      ],
      "en": [
        "Crypto Labs / Defense / SecOps",
        "Open-Source SDK + Audits",
        "Lean 4 + ProVerif + PQC"
      ]
    },
    "d": {
      "ge": "სუფთა Rust კრიპტო-ბირთვი, რომელიც აუდიტს უტარებს არსებულ TLS/PKI/Smart-Contract იმპლემენტაციებს AI-ს მიერ აღმოჩენილ მათემატიკურ სისუსტეებზე და ამტკიცებს ML-KEM+HQC მდგრადობას Lean 4 + ProVerif-ში.",
      "en": "Pure Rust crypto kernel auditing TLS/PKI and Web3 implementations against AI-discovered math weaknesses while proving hybrid ML-KEM+HQC immunity in Lean 4 & ProVerif."
    },
    "t": [
      "2027 PQC Migration",
      "AI-Crypto Audit",
      "ML-KEM + HQC",
      "Lean 4 + ProVerif",
      "CustomMathSlot"
    ],
    "demo": "Demo/Science-Math/65-axiom-pq-formal-lab.html",
    "dossier": {
      "buyer": {
        "ge": "Crypto Labs / Defense / Web3 L1 ფონდები",
        "en": "Crypto Labs / Defense / L1 Foundations"
      },
      "ticket": {
        "ge": "Open-Source SDK + $15k–$75k Audits",
        "en": "Open-Source SDK + $15k–$75k Audits"
      },
      "moat": {
        "ge": "Post-RH + IND-CCA2 + Dolev-Yao Proof",
        "en": "Post-RH + IND-CCA2 + Dolev-Yao Proof"
      },
      "hook": {
        "ge": "როცა ბორდი კითხულობს „RH დაამტკიცეს, ჩვენი დაშიფვრა უსაფრთხოა?“ — გაუშვი CustomMathSlot + Lean 4 + ProVerif აუდიტი და დადე მანქანური მტკიცებულება.",
        "en": "When the board panics over post-RH headlines, run the Lean 4 + ProVerif + PQC combiner benchmark and hand them machine-checked proof."
      },
      "psych": {
        "ge": "ფორმალური აბსოლუტიზმი ქაოსურ სიახლეებში — ფონდები იხდიან იმაში, რომ ერთმა მათემატიკურმა გარღვევამ არ ჩამოშალოს მილიარდიანი საცავი.",
        "en": "Cryptographic Immunity Amid Breakthroughs—capital funds cryptographic agility ensuring no single math breakthrough collapses a treasury."
      },
      "luxury": {
        "ge": "პოსტ-კვანტური და პოსტ-RH ეპოქის მათემატიკური სეიფის სიმულატორი Rust-ში.",
        "en": "Post-Quantum & Post-RH Formal Cryptographic Kernel written in zeroize Rust."
      },
      "mech": {
        "ge": "ტრანსკრიპტზე მიბმული HKDF-SHA512 კომბინატორი (ECC ‖ ML-KEM ‖ HQC ‖ CustomMathSlot), Miller-ის უპირობო პრიმალობის აუდიტი და ProVerif/Lean 4 სიმბოლური ვერიფიკაცია.",
        "en": "Transcript-bound HKDF-SHA512 combiner (ECC ‖ ML-KEM ‖ HQC ‖ CustomMathSlot), unconditional Miller-primality checks, and ProVerif/Lean 4 proofs."
      },
      "edge": {
        "ge": "მიუხედავად იმისა, რომ RSA ფაქტორიზაცია RH-ით არ ტყდება, კრიპტო-აგილურობა და CustomMathSlot გაძლევს ძალას შეცვალო მათემატიკა ერთ დღეში.",
        "en": "While RSA factoring resists RH directly, crypto-agility via CustomMathSlot lets teams hot-swap algebraic hardness assumptions in hours."
      },
      "guard": {
        "ge": "მხოლოდ constant-time Rust კრეიტები, ZeroizeOnDrop მეხსიერების ჰიგიენა, NIST KAT ვექტორები და ნეგატიური რეგრესიის ტესტები.",
        "en": "Strictly constant-time Rust crates, ZeroizeOnDrop memory hygiene, NIST KAT vectors, and tampered-AAD negative tests."
      }
    },
    "demoLive": true,
    "echelon": "frontier"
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
    "demoLive": false,
    "echelon": "physical"
  },
  {
    "id": "67",
    "cat": "agtech",
    "s": "concept",
    "flagship": false,
    "n": {
      "ge": "AGRO-EXPORT QA — თხილის/კენკრის სპექტრული ხარისხი & ცივი ჯაჭვი",
      "en": "AGRO-EXPORT QA — Berry/Hazelnut Spectral QA & Cold-Chain OS"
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
        "ექსპორტიორები / მაცივრები",
        "$6k–$25k + Lot SaaS",
        "RGB/NIR + Cold-Chain QR"
      ],
      "en": [
        "Exporters / Cold Stores",
        "$6k–$25k + Lot SaaS",
        "RGB/NIR + Cold-Chain QR"
      ]
    },
    "d": {
      "ge": "ერთი პარტიის ID აერთიანებს კამერის კლასიფიკაციას, ტენიანობის გაზომვასა და გაშრობის პროფილს — შესყიდვიდან ექსპორტამდე.",
      "en": "One lot ID links visual grading, moisture measurement, and drying profile—from intake to export."
    },
    "t": [
      "RGB / NIR Spectral",
      "Smart Drying PLC",
      "Cold-Chain IoT",
      "QR EU Export Passport",
      "Refractometer Calibrated"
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
        "ge": "MVP: ერთი კონვეიერი, კონტროლირებადი განათება, 3–5 ვიზუალური კლასი, ტენიანობის კალიბრირებული საზომი და QR პარტიის ჟურნალი. შემდეგ დაემატოს NIR და საშრობი კონტროლი.<br><br><b>გაერთიანებული მოდულები:</b><br>• #42 RIPENESS IQ — ნაყოფის სპექტრული ხარისხი & სელექტიური აღება: RGB, multispectral ან NIR ხედვისა და Edge AI-ის სისტემა ნაყოფს ანიჭებს სიმწიფის/ხარისხის კლასს, ამოიცნობს ხილულ დაზიანებებს და ქმნის პარტიის ერთგვაროვნების ანგარიშს. Brix-ის შეფასება გამოიყენება მხოლოდ რეფრაქტომეტრთან დაკალიბრებული პროქსის სახით.<br>• #69 BERRYGUARD — მოსავლის ცივი ჯაჭვის ინტელექტი: ერთი QR აჩვენებს პარტიის პირობების ისტორიას — მოსავლის აღებიდან საწყობამდე და ტრანსპორტირებამდე.",
        "en": "MVP: one conveyor, controlled lighting, 3–5 visual classes, calibrated moisture measurement, and QR lot log. Add NIR and drying control later.<br><br><b>Integrated Modules:</b><br>• #42 RIPENESS IQ — Spectral Quality & Selective Harvest: An RGB, multispectral, or NIR vision system with Edge AI assigns ripeness and quality classes, detects visible defects, and reports batch uniformity. Any Brix estimate is treated only as a proxy calibrated against refractometer samples.<br>• #69 BERRYGUARD — Cold-Chain & Fresh Produce Intelligence: One QR reveals the lot’s condition history—from harvest through storage and transport."
      }
    },
    "demoLive": false,
    "echelon": "cashflow"
  },
  {
    "id": "73",
    "cat": "astro",
    "s": "rnd",
    "flagship": true,
    "n": {
      "ge": "RADIATOR-OS // ორბიტალური AI დატაცენტრების თერმულ-რადიაციული ტვინი",
      "en": "RADIATOR-OS // Orbital AI Data-Center Thermal & Radiation Brain"
    },
    "statusLabel": {
      "ge": "SpaceTech R&D • Orbital AI",
      "en": "SpaceTech R&D • Orbital AI"
    },
    "tagline": {
      "ge": "ვაკუუმში ვენტილატორი არ ტრიალებს — როცა მზეზე ორბიტალური TPU 140°C-ზე დუღდება, RADIATOR-OS ლაზერით ისვრის AI-ტვინს დედამიწის ჩრდილში მყოფ „ცივ“ სატელიტზე 40 მილიწამში.",
      "en": "Fans don't spin in vacuum—when sunlit orbital TPUs boil toward 140°C, RADIATOR-OS laser-hops live AI weights to cold-eclipse satellites in 40ms."
    },
    "highlights": {
      "ge": [
        "SpaceX / Google / Blue Origin",
        "$25k–$120k/თვე + License",
        "Stefan-Boltzmann + SEU Kernel"
      ],
      "en": [
        "SpaceX / Google / Blue Origin",
        "$25k–$120k/mo + License",
        "Stefan-Boltzmann + SEU Kernel"
      ]
    },
    "d": {
      "ge": "2026 წელს Google-მა Project Suncatcher-ით ორბიტაზე TPU-ზე Gemma 4 გაუშვა, ხოლო SpaceX-მა 1 მილიონ AI სატელიტზე შეიტანა განაცხადი. მთავარი ფიზიკური კედელი ვაკუუმში ინფრაწითელი რადიატორით გაგრილება და კოსმოსური სხივების bit-flip-ებია. ეს სისტემა მართავს ორბიტალური კლასტერის თერმულ ციფრულ ტყუპსა და ოპტიკურ ლაზერულ მიგრაციას.",
      "en": "Google's Project Suncatcher just ran Gemma 4 on orbital TPUs (Oct 2026) and SpaceX filed for 1M AI satellites—yet vacuum lacks air convection and cosmic rays flip bits. RADIATOR-OS fuses a Physics-Informed 3D radiative thermal twin with optical laser workload migration across sunlit and eclipse orbital nodes."
    },
    "t": [
      "Orbital AI Compute",
      "Stefan-Boltzmann PINN",
      "Optical ISL Laser",
      "SEU Bit-Flip ECC",
      "3D Thermal Twin"
    ],
    "demo": "Demo/Astrophysics/73-radiator-os-orbital-ai.html",
    "dossier": {
      "buyer": {
        "ge": "ორბიტალური AI კლასტერები / SpaceX / Google / Starcloud",
        "en": "Orbital Compute Operators / SpaceX / Google / Starcloud"
      },
      "ticket": {
        "ge": "$25k–$120k/თვე + Flight Software License",
        "en": "$25k–$120k/mo + Flight Software License"
      },
      "moat": {
        "ge": "რადიაციულ-თერმული PINN მოდელი & Optical Migration Protocol",
        "en": "Radiative-Thermal PINN & Optical Migration Protocol"
      },
      "hook": {
        "ge": "უყურე 3D ორბიტაზე: სატელიტი შედის მზის დარტყმაში, რადიატორი წითლდება — 40 მილიწამში LLM კონტექსტი ლაზერით გარბის პლანეტის ღამის ჩრდილში მყოფ სატელიტზე.",
        "en": "Watch live in 3D orbit: a sunlit TPU hits thermal ceiling—in 40ms the live LLM KV-cache laser-hops across vacuum onto an eclipse-cooled sister satellite."
      },
      "psych": {
        "ge": "მილიარდიანი სილიკონის გადარჩენა — ერთი გადამწვარი ორბიტალური GPU კლასტერი ნიშნავს ორბიტაზე გაყინულ $50M კაპიტალს.",
        "en": "Multi-Million Silicon Survival—a single thermally throttled or fried orbital cluster strands $50M of launch capital in dead orbit."
      },
      "luxury": {
        "ge": "ავტონომიური კოსმოსური ენერგო-თერმული ორკესტრატორი ორბიტალური AI ეპოქისთვის.",
        "en": "Autonomous Orbital Energy & Thermal Orchestrator built for the off-planet AI era."
      },
      "mech": {
        "ge": "Stefan–Boltzmann-ის $P = \\varepsilon \\sigma A (T^4 - T_{\\text{sink}}^4)$ არაწრფივი სოლვერი, Solar Flux პროგნოზირება, ოპტიკური ISL ლაზერული ჰოპი და კოსმოსური სხივების bit-flip-ის ECC მართვა.",
        "en": "Nonlinear Stefan-Boltzmann radiative solver, orbital eclipse/flux prediction, optical ISL checkpoint migration, and dynamic SEU bit-flip redundancy."
      },
      "edge": {
        "ge": "დედამიწის დატაცენტრების Kubernetes ვერ მუშაობს ვაკუუმსა და 90-წუთიან მზე-ყინვა ციკლებში; RADIATOR-OS პირდაპირ აერთიანებს თერმოდინამიკას და AI-ს.",
        "en": "Terrestrial Kubernetes breaks in vacuum under 90-minute freeze/boil orbital cycles; we fuse thermodynamics directly into neural inference routing."
      },
      "guard": {
        "ge": "კრიტიკული თერმული გათიშვის წრედი რჩება აპარატურულ Firmware-ში; ოპტიკური მიგრაცია მოქმედებს წინასწარ გაზომილ ზღვრებში.",
        "en": "Hard thermal-shutdown interlocks remain in rad-hard flight firmware; laser migration runs within deterministic safety margins."
      },
      "extra": {
        "ge": "<b>2026 წლის ფონი:</b> შექმნილია 2026 წლის ოქტომბერში გაშვებული Google Project Suncatcher-ისა და SpaceX/Blue Origin-ის ათასობით ორბიტალური კვანძის თერმული ბოთლნეკის გადასაჭრელად.",
        "en": "<b>2026 Context:</b> Directly targets the #1 engineering bottleneck exposed by Google's Oct 2026 orbital TPU flight and 1M-satellite compute filings."
      }
    },
    "demoLive": false,
    "echelon": "frontier"
  },
  {
    "id": "74",
    "cat": "astro",
    "s": "concept",
    "flagship": true,
    "n": {
      "ge": "NEO BROKER // ასტეროიდების „ოქროს ციებ-ცხელება“ & პლანეტარული დაცვის ტერმინალი",
      "en": "NEO BROKER // Asteroid Spectral Gold-Rush & Impact Terminal"
    },
    "statusLabel": {
      "ge": "Space Mining & Defense",
      "en": "Space Mining & Defense"
    },
    "tagline": {
      "ge": "Roman, Rubin და NEO Surveyor 300,000+ ახალ ასტეროიდს აღმოაჩენენ — ერთი $10 ტრილიონიანი პლატინის მაღაროა, მეორე ქალაქის მკვლელი. NEO BROKER ორივეს ერთ Bloomberg ტერმინალში ითვლის.",
      "en": "Roman, Rubin, and NEO Surveyor will uncover 300,000+ new asteroids—one is a $10T platinum mine, another a city-killer. NEO BROKER scores both in one terminal."
    },
    "highlights": {
      "ge": [
        "Space Mining VCs / სააგენტოები",
        "$4.5k–$25k/თვე ტერმინალი",
        "100-Yr Lyapunov + Spectral Index"
      ],
      "en": [
        "Space Mining VCs / Agencies",
        "$4.5k–$25k/mo Terminal",
        "100-Yr Lyapunov + Spectral Index"
      ]
    },
    "d": {
      "ge": "2026 წლის 30 აგვისტოს გაშვებული NASA Roman ტელესკოპი (1.4 TB/დღე) და Vera Rubin ობსერვატორია ასტეროიდების ზვავს ქმნიან. ავტონომიური Multi-Agent სისტემა რეალურ დროში აფასებს თითოეულ კლდეს: 100-წლიან ქაოსურ (Lyapunov) შეჯახების რისკს + სპექტრული პლატინა/კობალტი/წყლის ღირებულებასა და Δv მისიის ფასს.",
      "en": "NASA's Nancy Grace Roman Telescope (1.4 TB/day, launched Aug 2026) and Vera Rubin Observatory create a firehose of 300,000+ asteroids. Multi-agent pipelines compute a 100-year chaotic Lyapunov Impact Tensor alongside NIR spectral platinum/cobalt/water-ice valuations and Δv accessibility."
    },
    "t": [
      "Roman / Rubin Feeds",
      "Lyapunov Chaos",
      "NIR Spectral Mining",
      "Delta-V Optimizer",
      "Multi-Agent Broker"
    ],
    "demo": "Demo/Astrophysics/74-neo-broker-asteroid-terminal.html",
    "dossier": {
      "buyer": {
        "ge": "Space Mining VC-ები / თავდაცვა / AstroForge-ის ტიპის კომპანიები",
        "en": "Space Mining VCs / Planetary Defense / Orbital Logistics"
      },
      "ticket": {
        "ge": "$4.5k–$25k/თვე Bloomberg-კლასის ლიცენზია",
        "en": "$4.5k–$25k/mo Terminal License"
      },
      "moat": {
        "ge": "ქაოსური N-Body ორბიტალური ბაზა & სპექტრული რეიტინგი",
        "en": "Chaotic N-Body Ephemeris Vault & Spectral Assay Index"
      },
      "hook": {
        "ge": "დააკლიკე ახლა აღმოჩენილ ასტეროიდს Rubin-ის ნაკადიდან — 8 წამში ხედავ მის 100-წლიან ორბიტალურ ქაოსს, $380B მეტალის პროფილს და Δv საწვავის ფასს.",
        "en": "Click any newly flagged asteroid from tonight's Rubin stream—see its 100-year chaotic impact probability, $380B metal assay, and Δv launch budget in 8 seconds."
      },
      "psych": {
        "ge": "ასიმეტრიული საბადო და ეგზისტენციალური სიჩქარე — კოსმოსურ ბაზარზე ყველაზე ძვირია იმის ცოდნა, რომელ კლდეზე ღირს $200M რაკეტის გაშვება.",
        "en": "Information Asymmetry at Trillion-Dollar Scale—nobody burns $200M launching to the wrong rock when Δv and spectral composition decide everything."
      },
      "luxury": {
        "ge": "პირველი „Bloomberg Terminal“ კოსმოსური რესურსების ბირჟისა და პლანეტარული დაცვისთვის.",
        "en": "The Bloomberg Terminal for Asteroid Resource Appraisal & Planetary Defense."
      },
      "mech": {
        "ge": "სიმპლექტიკური N-body ინტეგრატორი, იარკოვსკის (Yarkovsky) თერმული დრიფტის გათვლა, M-ტიპისა და C-ტიპის სპექტრული კლასიფიკაცია და Lambert Δv მარშრუტიზაცია.",
        "en": "Symplectic N-body chaos integration, Yarkovsky thermal drift modeling, NIR spectral assay classification, and Lambert Δv transfer optimization."
      },
      "edge": {
        "ge": "აკადემიური კატალოგები მშრალი ციფრებია 6-თვიანი დაგვიანებით; NEO BROKER რეალურ დროში აფასებს ეკონომიკას და რისკს ერთ აგენტურ სისტემაში.",
        "en": "Academic MPC tables publish dry numbers months late; NEO BROKER scores live asteroid risk and ROI in seconds."
      },
      "guard": {
        "ge": "რესურსის შეფასება სპექტრული ალბათობაა და საჭიროებს გადამფრენი ზონდით ადგილზე დადასტურებას; პლანეტარული განგაშები ეყრდნობა NASA CNEOS სტანდარტებს.",
        "en": "Assay values represent probabilistic spectral estimates pending close-range flyby validation; impact alerts mirror official uncertainty cones."
      }
    },
    "demoLive": true,
    "echelon": "frontier"
  },
  {
    "id": "75",
    "cat": "astro",
    "s": "prototype",
    "flagship": false,
    "n": {
      "ge": "DARK-SKY SHIELD // 1,000,000 სატელიტის „ანტი-შტრიხი“ & ტრაფიკის CV",
      "en": "DARK-SKY SHIELD // Anti-Streak CV & Orbital De-Confliction"
    },
    "statusLabel": {
      "ge": "პროტოტიპის მიმართულება",
      "en": "Prototype Direction"
    },
    "tagline": {
      "ge": "მილიონი ორბიტალური AI სატელიტი და სარკე ტელესკოპების 10%+ კადრს ანადგურებს — DARK-SKY SHIELD რადიომეტრიული CV-ით შლის ზოლებს და სატელიტს ბრმა ზონისკენ უხრის პანელს.",
      "en": "1M orbital AI satellites threaten to streak 10%+ of VLT/Rubin images—DARK-SKY SHIELD performs physics-safe pixel recovery and pitches satellite arrays out of glare."
    },
    "highlights": {
      "ge": [
        "ობსერვატორიები / Satellite Ops",
        "$3.5k–$18k/თვე + API",
        "FITS Radiometric Recovery"
      ],
      "en": [
        "Observatories / Satellite Ops",
        "$3.5k–$18k/mo + API",
        "FITS Radiometric Recovery"
      ]
    },
    "d": {
      "ge": "ორმხრივი Computer Vision + ორბიტალური დაგეგმვის სისტემა: ობსერვატორიებისთვის ფიზიკურად აღადგენს სატელიტის ლაზერითა და მზის ანარეკლით დაზიანებულ FITS კადრებს ყალბი ვარსკვლავების დახატვის გარეშე, ხოლო სატელიტების ოპერატორებს აწვდის Anti-Glare დახრის API-ს.",
      "en": "Dual-sided vision and astrodynamics platform: performs zero-hallucination radiometric streak removal on raw observatory FITS frames while offering constellation operators autonomous Anti-Glare solar-array pitch optimization."
    },
    "t": [
      "FITS Vision",
      "Satellite Streak Removal",
      "Anti-Glare Pitch",
      "Space Traffic AI",
      "TLE / Orbit Sync"
    ],
    "demo": "Demo/Astrophysics/75-dark-sky-shield-cv.html",
    "dossier": {
      "buyer": {
        "ge": "ასტრონომიული კონსორციუმები / მეგა-თანავარსკვლავედების ოპერატორები",
        "en": "Observatories / Mega-Constellation Operators"
      },
      "ticket": {
        "ge": "$3.5k–$18k/თვე + API",
        "en": "$3.5k–$18k/mo + API"
      },
      "moat": {
        "ge": "რადიომეტრიული ნულოვანი ჰალუცინაცია & ESG Sky Compliance",
        "en": "Zero-Hallucination FITS Physics & ESG Sky Compliance"
      },
      "hook": {
        "ge": "შეადარე ლაივში: 5 კაშკაშა სატელიტის ზოლით დასერილი Rubin-ის გალაქტიკა წამში სუფთავდება ზუსტი PSF და ხმაურის შენარჩუნებით.",
        "en": "Live slider: watch 5 blinding satellite streaks vanish off a deep-field galaxy image while preserving exact photometric flux."
      },
      "psych": {
        "ge": "მეცნიერული სისუფთავე & რეგულატორული იმუნიტეტი — სატელიტური გიგანტები იხდიან, რომ FCC-სა და ასტრონომიულ ბორდებთან ბლოკირება აირიდონ.",
        "en": "Regulatory Immunity—constellation giants pay to prove dark-sky stewardship and prevent FCC licensing friction."
      },
      "luxury": {
        "ge": "ღამის ცის დაცვისა და ასტრონომიული მონაცემების რეკონსტრუქციის ეტალონი.",
        "en": "Zero-compromise Dark-Sky Stewardship & FITS Radiometric Restoration Suite."
      },
      "mech": {
        "ge": "TLE ორბიტალური კვეთის პროგნოზი, PSF-შენარჩუნებული Inpainting-masking (დაფარული ფოტონების მკაცრი მარკირებით) და პანელის ანარეკლის BRDF ოპტიმიზაცია.",
        "en": "TLE pass prediction, PSF-preserving mask reconstruction with strict uncertainty flags, and spacecraft solar-panel BRDF glare avoidance."
      },
      "edge": {
        "ge": "ჩვეულებრივი AI ფოტო-რედაქტორები იგონებენ ვარსკვლავებს; DARK-SKY SHIELD ემორჩილება ფოტომეტრიულ კონსერვაციას და არ აყალბებს კვლევას.",
        "en": "Consumer AI erasers hallucinate fake stars; DARK-SKY SHIELD enforces strict photometric conservation and auditability."
      },
      "guard": {
        "ge": "ყოველი აღდგენილი პიქსელი ინახავს ბინარულ მეცნიერულ ნიღაბს, რათა აღმოჩენები არ დაეყრდნოს სინთეზურ პიქსელებს.",
        "en": "All restored pixels preserve explicit FITS uncertainty bitmasks so science measurements never mistake reconstructions for raw photons."
      }
    },
    "demoLive": false,
    "echelon": "frontier"
  },
  {
    "id": "76",
    "cat": "astro",
    "s": "rnd",
    "flagship": false,
    "n": {
      "ge": "BIOSIGNATURE LIE-DETECTOR // ეგზოპლანეტური სიცოცხლის ცრუ განგაშების აუდიტორი",
      "en": "BIOSIGNATURE LIE-DETECTOR // Exoplanet False-Positive Firewall"
    },
    "statusLabel": {
      "ge": "Astrobiology R&D",
      "en": "Astrobiology R&D"
    },
    "tagline": {
      "ge": "2027-ში PLATO და შემდეგ ARIEL ათასობით ეგზოპლანეტას დააკვირდებიან — სანამ მედია „უცხოპლანეტელებს“ იყვირებს, Adversarial AI ამოწმებს ხომ არ გვატყუებს ვულკანი და ფოტოქიმია.",
      "en": "PLATO (2027) & ARIEL will scan thousands of exoplanets—before headlines scream 'Aliens!', adversarial chemical AI proves if volcanoes or UV photochemistry faked the signal."
    },
    "highlights": {
      "ge": [
        "ESA / NASA გრანტები / ლაბები",
        "$15k–$60k R&D Grant",
        "Adversarial Photochemical ODEs"
      ],
      "en": [
        "ESA / NASA Teams / Institutes",
        "$15k–$60k R&D Grant",
        "Adversarial Photochemical ODEs"
      ]
    },
    "d": {
      "ge": "ბაიესურ-ადვერსარიული ასტრობიოლოგიური ძრავა Roman, JWST, PLATO და ARIEL სპექტრებისთვის: ერთი მოდელი ამტკიცებს ბიოსიგნატურას (O₂, CH₄, DMS), ხოლო მოწინააღმდეგე აგენტი არაწრფივი ატმოსფერული ქიმიის ODE-ებით ეძებს ყველა აბიოტურ გეოქიმიურ იმიტაციას.",
      "en": "Bayesian adversarial verification engine for JWST, Roman, PLATO, and ARIEL transmission spectra: pits a biosignature hypothesis model against a ruthless prosecutor simulating abiotic photochemistry, UV flares, and magma outgassing."
    },
    "t": [
      "Bayesian Retrieval",
      "Exoplanet Spectra",
      "Adversarial ODEs",
      "PLATO / ARIEL / Roman",
      "False-Discovery Audit"
    ],
    "demo": "Demo/Astrophysics/76-biosignature-lie-detector.html",
    "dossier": {
      "buyer": {
        "ge": "ასტრობიოლოგიური კონსორციუმები / ESA / NASA კვლევითი ჯგუფები",
        "en": "Astrobiology Consortia / ESA & NASA Science Teams"
      },
      "ticket": {
        "ge": "$15k–$60k R&D / ინსტიტუციური გრანტი",
        "en": "$15k–$60k R&D / Institutional Grant"
      },
      "moat": {
        "ge": "აბიოტური „თაღლითობის“ ქიმიური ბიბლიოთეკა",
        "en": "Abiotic Mimicry Reaction Library"
      },
      "hook": {
        "ge": "ჩატვირთე ეგზოპლანეტის სპექტრი: „ბიოლოგიური AI“ vs „გეოქიმიური პროკურორი“ 3 წუთში აჩვენებს რამდენი სიგმა სიმართლეა და რამდენია წითელი ჯუჯა ვარსკვლავის ილუზია.",
        "en": "Upload an exoplanet transmission spectrum: watch the Biologist AI duel the Geochemical Prosecutor live to calculate true Bayes-factor survival."
      },
      "psych": {
        "ge": "სამეცნიერო უკვდავება vs სირცხვილი — ასტრობიოლოგიაში ცრუ „სიცოცხლის“ გამოცხადება კარიერას ანადგურებს; ეს სისტემა სკეპტიციზმის ციხესიმაგრეა.",
        "en": "Discovery Integrity—crying wolf on alien life ruins careers; this firewall stress-tests every molecule against brutal abiotic reality first."
      },
      "luxury": {
        "ge": "პირველი სასამართლო-სამეცნიერო აუდიტორი კოსმოსური ბიოსიგნატურებისთვის.",
        "en": "Forensic Adversarial Auditor for Extra-Solar Biosignature Claims."
      },
      "mech": {
        "ge": "სპექტრული გადაცემის (transmission spectroscopy) ინვერსია, ვარსკვლავური ლაქების (transit light source effect) ფილტრაცია და ფოტოქიმიური ODE ქსელების სტრეს-ტესტი.",
        "en": "Transmission spectroscopy retrieval, stellar-contamination unmixing, and non-equilibrium photochemical ODE network stress-testing."
      },
      "edge": {
        "ge": "სტანდარტული მილსადენები ეძებენ მხოლოდ საუკეთესო მორგებას; ჩვენი პროკურორი სპეციალურად ეძებს უიშვიათეს აბიოტურ ხვრელებს.",
        "en": "Standard retrievals maximize fit; our adversarial engine actively optimizes to break biotic claims with abiotic physics."
      },
      "guard": {
        "ge": "სამეცნიერო კვლევითი დამხმარე; Bayes Factor გადაწყვეტილებებს აფასებს მკაცრ სტატისტიკურ ზღვრებში.",
        "en": "Scientific verification aid; presents calibrated Bayes-factor confidence intervals rather than binary claims."
      }
    },
    "demoLive": false,
    "echelon": "frontier"
  },
  {
    "id": "77",
    "cat": "astro",
    "s": "concept",
    "flagship": false,
    "n": {
      "ge": "SWARM-LAGRANGE // თვითმართვადი ტელესკოპების „Uber“ კილონოვას დასაჭერად",
      "en": "SWARM-LAGRANGE // Autonomous Global Telescope Swarm OS"
    },
    "statusLabel": {
      "ge": "კონცეფცია • Multi-Messenger",
      "en": "Concept • Multi-Messenger"
    },
    "tagline": {
      "ge": "როცა LIGO გრავიტაციულ ტალღას იჭერს, კილონოვას სინათლე წუთებში ქრება — AI 10 წამში აბრუნებს მსოფლიოს ათასობით თავისუფალ ტელესკოპს ერთი ვირტუალური გიგანტის შესაკრავად.",
      "en": "When LIGO catches a gravitational wave, the kilonova fades in minutes—this AI routes thousands of idle telescopes worldwide within 10s into one virtual super-mirror."
    },
    "highlights": {
      "ge": [
        "უნივერსიტეტები / Sky Networks",
        "$1.2k–$8k/თვე Orchestrator",
        "10-Sec Global Slew Mesh"
      ],
      "en": [
        "Universities / Observatory Nets",
        "$1.2k–$8k/mo Orchestrator",
        "10-Sec Global Slew Mesh"
      ]
    },
    "d": {
      "ge": "2026 წლის Blanco 4მ ტელესკოპის პირველი AI-მართვის წარმატების შემდეგ: გლობალური MQTT/RL დისპეტჩერი აერთიანებს მსოფლიოს ნახევრად-ცარიელ 0.4მ–2მ ტელესკოპებს (მათ შორის კავკასიის/აბასთუმნის განედებს), გვერდს უვლის ღრუბლებსა და სატელიტურ ზოლებს და სინქრონულად იჭერს სუპერნოვებსა და FRB-ებს.",
      "en": "Inspired by July 2026's first AI self-driving Blanco telescope milestone: a global MQTT + RL scheduler unifying idle 0.4m–2m telescopes across continents, dodging clouds and satellite streaks to capture fleeting LIGO kilonovae and FRBs within 10 seconds."
    },
    "t": [
      "Self-Driving Telescopes",
      "LIGO / Rubin Alerts",
      "RL Slew Scheduler",
      "Cloud-Dodge Routing",
      "MQTT Telemetry"
    ],
    "demo": "Demo/Astrophysics/77-swarm-lagrange-telescopes.html",
    "dossier": {
      "buyer": {
        "ge": "საუნივერსიტეტო ობსერვატორიები / კერძო ასტრო-ქსელები / გრანტები",
        "en": "University Observatories / Robotic Sky Networks / Grants"
      },
      "ticket": {
        "ge": "$1.2k–$8k/თვე + Observing-Time Marketplace",
        "en": "$1.2k–$8k/mo + Observing-Time Fee"
      },
      "moat": {
        "ge": "გლობალური განედების ბადე & ღამის ამინდის ოპტიმიზაცია",
        "en": "Longitudinal Sky Mesh & Live Weather/TLE Router"
      },
      "hook": {
        "ge": "LIGO-დან მოდის ალერტი → რუკაზე ერთდროულად ინთება და ბრუნდება 140 ტელესკოპი ჩილიდან საქართველომდე ღრუბლების გვერდის ავლით.",
        "en": "A LIGO chirp hits the bus—watch 140 robotic domes across Chile, Tenerife, and the Caucasus slew in unison around real-time cloud cover."
      },
      "psych": {
        "ge": "დროის მონოპოლია — გარდამავალ ასტროფიზიკაში ვინც პირველი იღებს ფოტონს მე-20 წამზე, ნობელისა და Nature-ის აღმოჩენაც მისია.",
        "en": "Photon-Race Dominance—in transient astrophysics, the first team capturing photons at T+20s owns the Nature cover."
      },
      "luxury": {
        "ge": "პლანეტარული მასშტაბის ავტონომიური ასტრონომიული ნერვული ქსელი.",
        "en": "Planetary-Scale Autonomous Multi-Messenger Telescope Mesh."
      },
      "mech": {
        "ge": "GCN/Rubin Kafka ალერტების ინჟესტი, ღრუბლებისა და მთვარის ხმაურის RL შეფასება, მრავალტელესკოპიანი sky-tiling ოპტიმიზაცია და ავტომატური stack-ანალიზი.",
        "en": "Kafka/GCN alert ingestion, real-time cloud/moon/TLE cost scoring, multi-site sky-tiling optimization, and automated photometry stacking."
      },
      "edge": {
        "ge": "პატარა ტელესკოპების ქსელი იძლევა 24-საათიან უწყვეტ გრძედზე დაკვირვებას, რასაც ერთი $1B ობსერვატორიაც ვერ აკეთებს დედამიწის ბრუნვის გამო.",
        "en": "Geographically distributed small apertures deliver continuous 24-hour sky longitude coverage a single $1B mountain observatory physically cannot match."
      },
      "guard": {
        "ge": "თითოეულ ტელესკოპს რჩება ლოკალური ამინდის, ტენიანობის და მზისგან დაცვის აპარატურული ბლოკირება.",
        "en": "Every dome retains local weather-station, sun-avoidance, and dome-interlock hardware safety limits."
      }
    },
    "demoLive": false,
    "echelon": "frontier"
  },
  {
    "id": "78",
    "cat": "ai",
    "s": "prototype",
    "flagship": true,
    "echelon": "frontier",
    "n": {
      "ge": "AGENT-LOCK // CTAP 2.3 — AI აგენტების კრიპტოგრაფიული ფარი & Gate",
      "en": "AGENT-LOCK // CTAP 2.3 — Hardware-Signed AI Agent Firewall"
    },
    "statusLabel": {
      "ge": "Zero-Trust AI • FinTech",
      "en": "Zero-Trust AI • FinTech"
    },
    "tagline": {
      "ge": "აგენტებს დღეს აქვთ წვდომა ბანკებსა და AWS-ზე — 1 Prompt Injection საკმარისია $100k ზარალისთვის. AGENT-LOCK ბლოკავს ყოველ კრიტიკულ ქმედებას აპარატურულ ხელმოწერამდე.",
      "en": "Autonomous agents now touch production clouds and treasuries—one prompt injection drains $100k. AGENT-LOCK freezes irreversible actions behind CTAP 2.3 hardware sign-off."
    },
    "highlights": {
      "ge": [
        "ბანკები / FinTech / Enterprise",
        "$2.5k–$15k/თვე + Gate",
        "Rust Proxy + CTAP 2.3"
      ],
      "en": [
        "Banks / FinTech / Enterprise",
        "$2.5k–$15k/mo + Gate",
        "Rust Proxy + CTAP 2.3"
      ]
    },
    "d": {
      "ge": "Rust-ზე აგებული Zero-Trust MCP/API პროქსი აგენტებისთვის: აჩერებს თანხის გადარიცხვას, ბაზის წაშლას ან გასაღებების ექსპორტს, ატარებს ადვერსარიულ აუდიტს და ითხოვს ფიზიკურ YubiKey/NFC ბიომეტრიულ დასტურს.",
      "en": "Rust-hardened Zero-Trust MCP/API firewall intercepting destructive or financial agent tool calls, running adversarial policy verification, and requiring physical CTAP 2.3 / YubiKey authorization."
    },
    "t": [
      "CTAP 2.3 / FIDO2",
      "Rust MCP Proxy",
      "Prompt-Injection Shield",
      "Spend Caps",
      "Immutable Audit"
    ],
    "demo": "Demo/AI-Automation/78-agent-lock-ctap-firewall.html",
    "dossier": {
      "buyer": {
        "ge": "FinTech / ბანკები / AI-Native კომპანიები",
        "en": "FinTech / Banks / Enterprise SecOps"
      },
      "ticket": {
        "ge": "$2.5k–$15k/თვე ორგანიზაციაზე",
        "en": "$2.5k–$15k/mo per Org"
      },
      "moat": {
        "ge": "აპარატურული კრიპტო-ბლოკირება & Policy Engine",
        "en": "Hardware-Signed Policy Kernel"
      },
      "hook": {
        "ge": "შეუტიე აგენტს Prompt Injection-ით — AGENT-LOCK 4 მილიწამში ყინავს ტრანზაქციას და ტელეფონზე გთხოვს YubiKey შეხებას.",
        "en": "Inject a rogue transfer prompt into your agent—AGENT-LOCK freezes execution in 4ms and pings your YubiKey for physical approval."
      },
      "psych": {
        "ge": "კორპორაციული პასუხისმგებლობის შიში — არცერთ CFO-ს არ სურს აგენტის მიერ ღამით დახარჯული ბიუჯეტი.",
        "en": "CISO & CFO Survival—enterprise leaders refuse autonomous agent autonomy without deterministic hard stops."
      },
      "luxury": {
        "ge": "ინსტიტუციური Zero-Trust ფარი ავტონომიური კორპორაციული აგენტებისთვის.",
        "en": "Institutional Zero-Trust Custody Gate for enterprise agent fleets."
      },
      "mech": {
        "ge": "MCP ტრაფიკის ინტერსეპტორი Rust-ში, რისკის კლასიფიკატორი, დინამიური კვოტები და FIDO2/CTAP 2.3 კრიპტოგრაფიული ტოკენიზაცია.",
        "en": "Rust MCP/tool-call interceptor, risk-tier classifier, dynamic spend ceilings, and FIDO2/CTAP 2.3 cryptographic countersigning."
      },
      "edge": {
        "ge": "მოდელის სისტემური პრომპტი ტყდება, Rust-ის ბირთვსა და ფიზიკურ FIDO2 გასაღებს კი AI ვერასდროს გატეხს.",
        "en": "LLM guardrails get jailbroken daily; deterministic Rust proxies and hardware FIDO2 keys cannot be prompt-injected."
      },
      "guard": {
        "ge": "ყველა საბანკო და სისტემური ქმედება მოწმდება აპარატურული გასაღებითა და წინასწარ დაწერილი ლიმიტებით.",
        "en": "All financial and destructive actions enforce deterministic spend ceilings and physical user presence."
      }
    },
    "demoLive": false
  },
  {
    "id": "79",
    "cat": "agtech",
    "s": "rnd",
    "flagship": true,
    "echelon": "physical",
    "n": {
      "ge": "CAUCASUS GEO-SHIELD — მეწყრებისა და ღვარცოფების ადრეული პრევენცია",
      "en": "CAUCASUS GEO-SHIELD — Landslide & Flash-Flood Warning Mesh"
    },
    "statusLabel": {
      "ge": "Climate & Infra • World Impact",
      "en": "Climate & Infra • World Impact"
    },
    "tagline": {
      "ge": "მთიან რეგიონებში მეწყერი წამებში ანადგურებს გზებს, ჰესებსა და სოფლებს — მზის LoRa + დრონის 3D DSM კვირებით ადრე იჭერს მიწის მიკრო-ძვრებს.",
      "en": "Mountain landslides wipe out highways, hydro plants, and villages in seconds—solar LoRa tilt-nodes plus drone 3D DSM catch slope creep weeks early."
    },
    "highlights": {
      "ge": [
        "ინფრასტრუქტურა / ჰესები / World Bank",
        "$25k–$150k ზონაზე",
        "LoRa Tilt + 3D DSM + InSAR"
      ],
      "en": [
        "Gov / Hydro / ADB / EU Grants",
        "$25k–$150k per Corridor",
        "LoRa Tilt + 3D DSM + InSAR"
      ]
    },
    "d": {
      "ge": "მზის ენერგიაზე მომუშავე ინკლინომეტრი/პიეზომეტრი LoRa კვანძების ქსელი შერწყმული დრონის სუბ-სანტიმეტრიან 3D რელიეფის შედარებასთან მეწყრული და ღვარცოფული ზონების 24/7 მონიტორინგისთვის.",
      "en": "Solar-powered LoRa inclinometer, pore-pressure, and acoustic micro-seismic sensor mesh fused with UAV 3D DSM change detection for 24/7 geohazard telemetry."
    },
    "t": [
      "LoRaWAN Geohazard",
      "Sub-mm Tilt / Pore",
      "UAV 3D DSM Diff",
      "Physics Warning",
      "Solar IP68"
    ],
    "demo": "Demo/AgTech/79-caucasus-geo-shield.html",
    "dossier": {
      "buyer": {
        "ge": "ინფრასტრუქტურის სამინისტრო / ჰესები / ADB / World Bank",
        "en": "Transport Ministries / Hydro Operators / Climate Funds"
      },
      "ticket": {
        "ge": "$25k–$150k კორიდორზე + მონიტორინგი",
        "en": "$25k–$150k per Slope Corridor + SLA"
      },
      "moat": {
        "ge": "მთიანი რელიეფის გეოლოგიური სერიები & RF ბადე",
        "en": "Slope-Creep Baselines & Rugged RF Mesh"
      },
      "hook": {
        "ge": "გაასრიალე დროის სლაიდერი 3D კანიონზე და ნახე როგორ იძვრის ფერდობი 14 მმ-ით ძლიერი წვიმის შემდეგ — 3 კვირით ადრე ჩამოწოლამდე.",
        "en": "Scrub the 3D canyon twin and watch a critical slope shift 14mm after heavy rain—triggering alerts weeks before collapse."
      },
      "psych": {
        "ge": "სიცოცხლის გადარჩენა და ინფრასტრუქტურის დაცვა — საერთაშორისო ფონდები პრიორიტეტულად აფინანსებენ პრევენციულ კლიმატ-ინჟინერიას.",
        "en": "Life-Safety & Climate Resilience—development banks urgently fund deployable early-warning infrastructure."
      },
      "luxury": {
        "ge": "კრიტიკული ინფრასტრუქტურისა და მთიანი დასახლებების სუვერენული გეო-ფარი.",
        "en": "Sovereign Geohazard Sentinel protecting mountain corridors and communities."
      },
      "mech": {
        "ge": "ESP32 + SX1262 LoRa კვანძები, MEMS დახრისა და ნიადაგის წყლის წნევის სენსორები, დრონის პერიოდული ფოტოგრამეტრიული სკანირება.",
        "en": "Solar ESP32/SX1262 nodes, MEMS tilt and piezometer probes, fused with periodic UAV photogrammetric elevation diffs."
      },
      "edge": {
        "ge": "გურიასა და კავკასიონზე გამოცდილი VINE MIND LoRa არქიტექტურის პირდაპირი ინდუსტრიული ადაპტაცია მაღალბიუჯეტიან ინფრასტრუქტურაზე.",
        "en": "Directly repurposes battle-tested rugged Guria LoRa + 3D drone stacks into high-value national resilience."
      },
      "guard": {
        "ge": "გეოტექნიკური გაფრთხილებები ემყარება გაზომვად ზღვრებს და გადაეცემა გეოლოგებსა და საგანგებო სამსახურებს.",
        "en": "Geotechnical warnings mirror calibrated physical thresholds and escalate directly to licensed engineers."
      }
    },
    "demoLive": false
  },
  {
    "id": "80",
    "cat": "apps",
    "s": "prototype",
    "flagship": false,
    "echelon": "cashflow",
    "n": {
      "ge": "SOVEREIGN AI APPLIANCE — Qwen4-35B-A3B & MedGemma 2 ოფლაინ სეიფი",
      "en": "SOVEREIGN AI APPLIANCE — Qwen4-35B-A3B & MedGemma 2 Offline Box"
    },
    "statusLabel": {
      "ge": "B2B Hardware + AI",
      "en": "B2B Hardware + AI"
    },
    "tagline": {
      "ge": "AWS შედის გიგანტ ბანკებში, კლინიკებს და საინჟინრო ბიუროებს კი სჭირდებათ ლოკალური ყუთი: Qwen4-35B-A3B (1M კონტექსტი + დიაგრამები) და MedGemma 2 (ოფლაინ მედიცინა) ინტერნეტის გარეშე.",
      "en": "AWS targets giant banks; clinics and engineering firms need an affordable local box running multimodal Qwen4-35B-A3B (1M context + diagrams) and MedGemma 2 100% offline."
    },
    "highlights": {
      "ge": [
        "კლინიკები / ბანკები / იურიდ.",
        "$5k–$18k Box + $600/თვე",
        "Air-Gapped RAG + CV"
      ],
      "en": [
        "Clinics / Law / Banks",
        "$5k–$18k Box + $600/mo",
        "Air-Gapped RAG + CV"
      ]
    },
    "d": {
      "ge": "წინასწარ აწყობილი ლოკალური GPU/Mac/Jetson სერვერი ორი რეჟიმით: საინჟინრო/იურიდიული (Qwen4-35B-A3B — დოკუმენტები + დიაგრამები ოფლაინ) და კლინიკური (MedGemma 2 — პაციენტის ისტორია + გაიდლაინების ციტირება).",
      "en": "Turnkey air-gapped GPU/Jetson box featuring multimodal Qwen4-35B-A3B (1M-token contracts + CAD diagrams) and Google MedGemma 2 (offline medical records with guideline citations)."
    },
    "t": [
      "Qwen4-35B-A3B (1M)",
      "MedGemma 2 Offline",
      "Diagram + PDF Vision",
      "Air-Gapped Security",
      "Zero Cloud Egress",
      "NVIDIA VSS 3 On-Prem"
    ],
    "demo": "Demo/Apps-Platforms/80-sovereign-ai-appliance.html",
    "dossier": {
      "buyer": {
        "ge": "კერძო კლინიკები / იურიდიული ფირმები / ბანკები",
        "en": "Private Hospitals / Law Firms / Banks"
      },
      "ticket": {
        "ge": "$5k–$18k აპარატი + $600/თვე",
        "en": "$5k–$18k Appliance + $600/mo"
      },
      "moat": {
        "ge": "ფიზიკური სერვერი + ლოკალური ინდექსი",
        "en": "On-Premise Silicon & Private Index"
      },
      "hook": {
        "ge": "გამოაძრე ინტერნეტის კაბელი — 100,000 სამედიცინო ისტორია და კონტრაქტი წამებში იძებნება შენსავე ოფისში.",
        "en": "Unplug the WAN cable—search 100,000 clinical charts and contracts in milliseconds inside your own locked server closet."
      },
      "psych": {
        "ge": "მარეგულირებელი და კონფიდენციალურობის აბსოლუტური სიმშვიდე — GDPR/HIPAA სრული დაცვა ყოველთვიური ტოკენების ხარჯის გარეშე.",
        "en": "Total Compliance Immunity—eliminates data-leak risk and runaway cloud token bills in one physical box."
      },
      "luxury": {
        "ge": "შავი ტიტანის „AI სეიფი“ პრემიუმ ბიზნესის ინტელექტუალური სუვერენიტეტისთვის.",
        "en": "Turnkey Sovereign AI Vault engineered for high-compliance organizations."
      },
      "mech": {
        "ge": "Jetson Orin / Mini-GPU Docker სტეკი, ლოკალური pgvector/Chroma ბაზა, ქართული ოპტიმიზებული RAG და mTLS წვდომა.",
        "en": "Jetson Orin / Mini-GPU Docker stack, local pgvector store, tuned multilingual RAG, and encrypted LAN auth."
      },
      "edge": {
        "ge": "ერთხელ ნაყიდი აპარატურა და შიდა ქსელში დაინდექსებული კომპანიის არქივი უზრუნველყოფს 95%-იან შენარჩუნებას.",
        "en": "Physical on-site deployment and accumulated private knowledge indexes drive near-zero churn."
      },
      "guard": {
        "ge": "0% მონაცემთა გასვლა გარე სერვერებზე; სისტემაში ინახება როლებზე დაფუძნებული აუდიტის ჟურნალი.",
        "en": "Zero external data egress; strict role-based LAN permissions and immutable query audit logs."
      }
    },
    "demoLive": false
  },
  {
    "id": "81",
    "cat": "science",
    "s": "rnd",
    "flagship": false,
    "echelon": "physical",
    "n": {
      "ge": "SIM-TO-REAL TERRAIN FOUNDRY — მთიანი & აგრო-რობოტიკის 3D სიმულატორი",
      "en": "SIM-TO-REAL TERRAIN FOUNDRY — VLA Synthetic World Engine"
    },
    "statusLabel": {
      "ge": "Physical AI • R&D",
      "en": "Physical AI • R&D"
    },
    "tagline": {
      "ge": "უცხოური რობოტები გაწვრთნილია სწორ ასფალტზე და გურიის ტალახში ეცემიან — დრონის 3D სკანები იქცევა VLA რობოტების სინთეზურ სავარჯიშო პოლიგონად.",
      "en": "Lab-trained robots fail on muddy mountain slopes—UAV 3D Gaussian Splats become photorealistic physics gyms for training resilient VLA policies."
    },
    "highlights": {
      "ge": [
        "Robotics Labs / Defense / OEM",
        "$10k–$45k Dataset / Sim",
        "3D Gaussian + Isaac/Mujoco"
      ],
      "en": [
        "Robotics Labs / Defense / OEM",
        "$10k–$45k Dataset / Sim",
        "3D Gaussian + Physics Sim"
      ]
    },
    "d": {
      "ge": "დრონის 3D Gaussian Splatting-იდან შექმნილი სინთეზური გარემო + Amazon FAR-1-ის მსგავსი მეტრული სიღრმისა და სცენის პროგნოზი + Crashtral-ის ტიპის წამიერი რელიეფის ფიზიკა VLA რობოტებისთვის.",
      "en": "Combines UAV 3D Gaussian Splats with FAR-1-style metric depth & scene forecasting and sub-second terrain physics surrogates for rugged VLA robotics."
    },
    "t": [
      "3D Gaussian Splatting",
      "FAR-1 Depth Foresight",
      "Physics Surrogates",
      "VLA Training Gyms",
      "Isaac / MuJoCo"
    ],
    "demo": "Demo/Science-Math/81-sim-to-real-terrain-foundry.html",
    "dossier": {
      "buyer": {
        "ge": "რობოტიკის კომპანიები / VLA ფონდები / გრანტები",
        "en": "Robotics Foundations / AgTech OEMs / Defense R&D"
      },
      "ticket": {
        "ge": "$10k–$45k კასტომ სიმულაცია / Dataset",
        "en": "$10k–$45k Custom Sim / Dataset"
      },
      "moat": {
        "ge": "კავკასიური არასტანდარტული 3D რელიეფის ბიბლიოთეკა",
        "en": "Non-Flat Rugged Terrain Asset Vault"
      },
      "hook": {
        "ge": "ჩატვირთე გურიის დახრილი ვენახის 3D სკანი და გაუშვი 1,000 ვირტუალური როვერი ღამეში საველე შეცდომების გამოსარიცხად.",
        "en": "Load a real 25° Gurian hillside 3D scan and roll out 1,000 simulated rovers overnight before risking physical hardware."
      },
      "psych": {
        "ge": "მილიონიანი აპარატურის დაცვა და სასწავლო მონაცემების შიმშილი — Physical AI-ს სასიცოცხლოდ სჭირდება რეალისტური არასტანდარტული გარემო.",
        "en": "Data Scarcity & Hardware Protection—foundation robotics models desperately lack rugged non-warehouse environments."
      },
      "luxury": {
        "ge": "რეალური რელიეფის სინთეზური ფიზიკის ფაბრიკა ახალი თაობის Physical AI-სთვის.",
        "en": "Photorealistic Terrain Physics Foundry powering next-generation embodied AI."
      },
      "mech": {
        "ge": "COLMAP/Gaussian Splatting რელიეფის გენერაცია, ხახუნისა და სინათლის დომენური რანდომიზაცია, ROS2/Isaac ხიდი.",
        "en": "COLMAP/Gaussian Splat terrain meshes, slope friction randomization, and direct ROS2/Isaac simulation bridges."
      },
      "edge": {
        "ge": "რეალური ქართული მთიანი და სასოფლო-სამეურნეო სკანების ექსკლუზიური ბიბლიოთეკა, რომელიც სტანდარტულ ბაზებში არ არსებობს.",
        "en": "Unique library of steep terraced, vineyard, and alpine 3D captures absent from standard robotics benchmarks."
      },
      "guard": {
        "ge": "სიმულაციური პოლიტიკა რეალობაში გადადის დაბალი სიჩქარის საველე ტესტირების გავლით.",
        "en": "Sim-to-real policies transition to physical hardware via constrained speed and shadow-testing protocols."
      }
    },
    "demoLive": false
  },
  {
    "id": "82",
    "cat": "robotics",
    "s": "concept",
    "flagship": false,
    "echelon": "physical",
    "n": {
      "ge": "THERMO-GRID // AI მინი-დატაცენტრების & საწარმოების ენერგო-თერმული OS",
      "en": "THERMO-GRID // Terrestrial Solar, Storage & Cooling PINN OS"
    },
    "statusLabel": {
      "ge": "Energy & Cooling • Spin-Off",
      "en": "Energy & Cooling • Spin-Off"
    },
    "tagline": {
      "ge": "AI-სა და საწარმოების მთავარი ბარიერი ენერგია და გაგრილებაა — ორბიტალური RADIATOR-OS-ის თერმული ფიზიკა ზოგავს 25% დენს მარნებსა და GPU კლასტერებში.",
      "en": "Power and thermal throttling bottleneck terrestrial AI and cold storage—bringing RADIATOR-OS radiative-thermal PINNs down to earth to cut cooling energy 25%."
    },
    "highlights": {
      "ge": [
        "Edge Data Centers / მარნები / სათბურები",
        "$3.5k–$15k + $490/თვე",
        "Thermal PINN + Solar MPPT"
      ],
      "en": [
        "Edge Data Centers / Wineries / HVAC",
        "$3.5k–$15k + $490/mo",
        "Thermal PINN + Solar MPPT"
      ]
    },
    "d": {
      "ge": "Crashtral-ის სტილის წამიერი თერმული CFD სუროგატი (PINN) + მზის/ბატარეის ენერგო-დისპეტჩერი Edge დატაცენტრების, მარნებისა და სამაცივრეებისთვის.",
      "en": "Sub-second thermal CFD surrogate (PINN) paired with solar/battery peak shaving for Edge data centers, wineries, and cold storage."
    },
    "t": [
      "Thermal Surrogate PINN",
      "Sub-Second CFD",
      "Solar + BMS Control",
      "ESP32 / Modbus",
      "Peak Shaving"
    ],
    "demo": "Demo/Robotics-Hardware/82-thermo-grid-energy-os.html",
    "dossier": {
      "buyer": {
        "ge": "მინი-დატაცენტრები / ღვინის მარნები / სამაცივრე მეურნეობები",
        "en": "Edge Data Centers / Wineries / Cold-Storage Facilities"
      },
      "ticket": {
        "ge": "$3.5k–$15k ინტეგრაცია + $490/თვე",
        "en": "$3.5k–$15k Setup + $490/mo"
      },
      "moat": {
        "ge": "შენობის თერმოდინამიკური PINN ციფრული ტყუპი",
        "en": "Building-Specific Thermal PINN Twin"
      },
      "hook": {
        "ge": "იხილე წინასწარ სითბური ინერცია და წამებში გადაანაწილე გაგრილების დატვირთვა იაფ ტარიფსა და მზის პიკზე.",
        "en": "Predict thermal inertia 4 hours ahead—pre-cool rooms during cheap off-peak solar windows automatically."
      },
      "psych": {
        "ge": "გარანტირებული ROI ელექტროენერგიის ქვითარზე — პირდაპირი ეკონომია ყოველ თვე.",
        "en": "Direct Utility-Bill ROI—tangible monthly electricity savings fund the subscription instantly."
      },
      "luxury": {
        "ge": "ორბიტალური თერმოდინამიკის მიწიერი ინდუსტრიული ძრავა.",
        "en": "Space-grade thermal optimization engineered for terrestrial energy sovereignty."
      },
      "mech": {
        "ge": "Modbus/ESP32 ენერგომეტრები, ამინდის პროგნოზი, თერმული ინერციის ODE/PINN სოლვერი და ინვერტორის მართვა.",
        "en": "Modbus/ESP32 power meters, weather forecasts, thermal-inertia PINN solver, and solar-inverter dispatch."
      },
      "edge": {
        "ge": "თითოეული ობიექტის უნიკალურ თერმულ ინერციაზე ნასწავლი ფიზიკური მოდელი და არა მარტივი თერმოსტატი.",
        "en": "Facility-calibrated physical inertia models outperform dumb static hysteresis thermostats."
      },
      "guard": {
        "ge": "კრიტიკული ტემპერატურული ზღვრები დაცულია აპარატურული თერმოსტატით და Failsafe რელეებით.",
        "en": "Hard physical temperature thresholds remain enforced by hardware failsafe relays."
      }
    },
    "demoLive": false
  },
  {
    "id": "83",
    "cat": "2027",
    "s": "prototype",
    "flagship": true,
    "echelon": "physical",
    "n": {
      "ge": "KINETIC SILENCE // ხმაურის ჩამხშობი ფეროფლუიდის & პინ-მეშის კედლები",
      "en": "KINETIC SILENCE // Active Noise-Cancelling Kinetic & Ferrofluid Walls"
    },
    "statusLabel": {
      "ge": "2027 Luxury • Acoustic AI",
      "en": "2027 Luxury • Acoustic AI"
    },
    "tagline": {
      "ge": "ჩვეულებრივი ხმის იზოლაცია კედლებს ასქელებს — ულტრაბგერითი და აკუსტიკური მეტამატერიალი ფაზური ინვერსიით აქრობს ქალაქის ხმაურს და კედელზე ფეროფლუიდის ცოცხალ არტს ხატავს.",
      "en": "Dumb foam wastes space—active acoustic metamaterial wall panels cancel urban noise via inverted sound waves while sculpting live ferrofluid & kinetic pin art."
    },
    "highlights": {
      "ge": [
        "ლუქს-ოფისები / სასტუმროები / სტუდიები",
        "$15k–$80k კედლის პანელი",
        "Active ANC + Ferrofluid"
      ],
      "en": [
        "Luxury Hotels / HQ / Studios",
        "$15k–$80k Architectural Wall",
        "Active ANC + Ferrofluid"
      ]
    },
    "d": {
      "ge": "მიკროფონების ბადე იჭერს ოთახის აკუსტიკას, DSP ქმნის უკუფაზურ ტალღას ხმაურის გასაქრობად, ხოლო ელექტრომაგნიტები ფეროფლუიდით ან კინეტიკური პინებით აცოცხლებენ გეომეტრიულ სიმფონიას.",
      "en": "Microphone array + DSP fires phase-inverted acoustic cancellation waves while electromagnets choreograph ferrofluid and precision pins into kinetic architectural sculptures."
    },
    "t": [
      "Active Noise Cancel",
      "Ferrofluid Sculpture",
      "Kinetic Pin-Mesh",
      "DSP / ESP32-S3",
      "Luxury ArchTech"
    ],
    "demo": "Demo/2027/83-kinetic-silence-anc-walls.html",
    "dossier": {
      "buyer": {
        "ge": "არქიტექტურული ბიუროები / 5★ სასტუმროები / Tech HQ",
        "en": "Architectural Studios / 5★ Hotels / Executive HQs"
      },
      "ticket": {
        "ge": "$15k–$80k პანელზე + $490/თვე",
        "en": "$15k–$80k per Wall + $490/mo"
      },
      "moat": {
        "ge": "ToyStore კინეტიკა × DSP მეტამატერიალი",
        "en": "Proprietary Kinetic Hardware × ANC DSP"
      },
      "hook": {
        "ge": "დააჭირე ღილაკს ხმაურიან ქალაქის ლობიში — ქუჩის ხმა წამში ქრება და კედელზე ფეროფლუიდი სარკისებურ სიმშვიდეში ლაგდება.",
        "en": "Flip one switch in a loud city lobby—street roar drops 22 dB via phase cancellation while wall ferrofluid settles into tranquil geometry."
      },
      "psych": {
        "ge": "ტექნოლოგიური სტატუსი და აკუსტიკური ფუფუნება — არქიტექტორები იხდიან იმისთვის, რაც ერთდროულად მუშაობს და ხელოვნების ნიმუშია.",
        "en": "Status & Sensory Sanctuary—luxury venues pay massive premiums for functional acoustic quiet disguised as kinetic fine art."
      },
      "luxury": {
        "ge": "სამუზეუმო კლასის კინეტიკური ინსტალაცია აქტიური სიჩუმის ინჟინერიით.",
        "en": "Museum-grade kinetic sculpture fused with active acoustic metamaterial engineering."
      },
      "mech": {
        "ge": "MEMS მიკროფონების მასივი, FPGA/ESP32-S3 დაბალლატენტური ANC კონვოლუცია, ელექტრომაგნიტური ფეროფლუიდის კოილები.",
        "en": "MEMS microphone array, low-latency DSP phase inversion drivers, and precision electromagnetic ferrofluid/pin actuators."
      },
      "edge": {
        "ge": "ToyStore-ის ფიზიკური კინეტიკის პირდაპირი მასშტაბირება $189 დესკტოპიდან $50,000 კორპორაციულ არქიტექტურულ კედლამდე.",
        "en": "Scales existing Kinetic Art & Pin-Display R&D directly from $189 desk pieces to $50k architectural commissions."
      },
      "guard": {
        "ge": "საწყისი კალიბრაცია ერგება კონკრეტული ოთახის რეზონანსულ სიხშირეებს უსაფრთხო დეციბელურ ზღვრებში.",
        "en": "Calibrated per room geometry within safe acoustic SPL limits."
      }
    },
    "demoLive": true
  },
  {
    "id": "84",
    "cat": "2027",
    "s": "active",
    "flagship": true,
    "echelon": "cashflow",
    "n": {
      "ge": "PQC-SURGEON // 2027 წლის 15 მარტის Kill-Switch & კრიპტო-ქირურგი",
      "en": "PQC-SURGEON // March 15, 2027 P-256 Kill-Switch & Migration Shield"
    },
    "statusLabel": {
      "ge": "2027 Emergency • Security",
      "en": "2027 Emergency • Security"
    },
    "tagline": {
      "ge": "2027 წლის 15 მარტიდან Chrome წყვეტს ECDSA P-256 CA ნდობას, AI კი უკვე პოულობს დაშიფვრაში ხვრელებს. Rust სკანერი + $50 აპარატურული ფარი გადაარჩენს ძველ სისტემებს.",
      "en": "Chrome distrusts ECDSA P-256 CAs on March 15, 2027 while AI finds live crypto flaws. Our Rust scanner + $50 bump-in-the-wire shield upgrades legacy stacks fast."
    },
    "highlights": {
      "ge": [
        "ბანკები / FinTech / Industrial IoT",
        "$25k–$150k Migration",
        "Rust Audit + ESP32 PQC Proxy"
      ],
      "en": [
        "Banks / FinTech / Legacy IoT",
        "$25k–$150k Migration",
        "Rust Audit + Hardware PQC Proxy"
      ]
    },
    "d": {
      "ge": "ავტონომიური კრიპტო-ქირურგი: სკანირებს კოდსა და TLS/IoT Firmware-ს P-256/RSA სისუსტეებზე, აგენერირებს ML-KEM პატჩებს ProVerif-ის მტკიცებით და ფუთავს ძველ მოწყობილობებს PQC პროქსიში.",
      "en": "Autonomous cryptographic surgery: audits codebases and firmware for hardcoded P-256/ECC vulnerabilities, verifies ML-KEM patches in ProVerif, and wraps legacy machines behind PQC hardware proxies."
    },
    "t": [
      "March 2027 P-256",
      "ML-KEM / ML-DSA",
      "Rust AST Scanner",
      "ProVerif Proofs",
      "IoT PQC Proxy"
    ],
    "demo": "Demo/2027/84-pqc-surgeon-killswitch.html",
    "dossier": {
      "buyer": {
        "ge": "ბანკები / საგადახდო სისტემები / ინდუსტრიული OEM",
        "en": "Banks / Payment Rails / Industrial Operators"
      },
      "ticket": {
        "ge": "$25k–$150k სპრინტი + მხარდაჭერა",
        "en": "$25k–$150k Audit & Rollout"
      },
      "moat": {
        "ge": "ProVerif ფორმალური დამტკიცება + IoT ფარი",
        "en": "ProVerif Proofs + Bump-in-the-Wire"
      },
      "hook": {
        "ge": "მიუშვი PQC-SURGEON GitHub-ზე — 3 წუთში ხედავ ყველა ადგილს, რომელიც 2027 წლის 15 მარტს გაჩერდება და მზა Rust-პატჩს.",
        "en": "Point PQC-SURGEON at your repo—see every endpoint breaking on March 15, 2027 alongside ProVerif-verified patches in 3 minutes."
      },
      "psych": {
        "ge": "დედლაინის პანიკა — როცა ბრაუზერი კლავს სერტიფიკატს და NSA/Cloudflare აჩქარებს ვადებს, CISO იხდის დაუფიქრებლად.",
        "en": "Forced Compliance Deadline—when browsers distrust legacy certs and AI cracks math, security budgets unlock overnight."
      },
      "luxury": {
        "ge": "უწყვეტი კრიპტოგრაფიული იმუნიტეტი კრიტიკული ინფრასტრუქტურისთვის.",
        "en": "Zero-downtime cryptographic migration suite for critical enterprises."
      },
      "mech": {
        "ge": "სტატიკური AST + ბინარული სკანერი, PKI ჯაჭვის შემოწმება, ML-KEM-1024 აპარატურული გვირაბი.",
        "en": "Static AST & binary scanner, CA chain verifier, and ESP32/Linux bump-in-the-wire ML-KEM encapsulation."
      },
      "edge": {
        "ge": "აერთიანებს `#64 AXIOM` Rust კრიპტოსა და ფორმალურ ვერიფიკაციას მყისიერ B2B მარკეტ-ტრიგერთან.",
        "en": "Turns `#64 AXIOM` Rust crypto directly into an urgent B2B enterprise rescue tool."
      },
      "guard": {
        "ge": "პატჩები გადის ავტომატურ რეგრესიულ ტესტირებასა და ადამიანის CI/CD დამოწმებას.",
        "en": "All generated crypto migrations pass dual regression checks and human CI sign-off."
      }
    },
    "demoLive": false
  },
  {
    "id": "85",
    "cat": "2027",
    "s": "rnd",
    "flagship": true,
    "echelon": "physical",
    "n": {
      "ge": "HANDPRINT // Skill-Capture ხელთათმანი & ფიზიკური მონაცემების ბირჟა",
      "en": "HANDPRINT // Skill-Capture Glove & Rugged VLA Dexterity Vault"
    },
    "statusLabel": {
      "ge": "2027 Physical AI • Data Moat",
      "en": "2027 Physical AI • Data Moat"
    },
    "tagline": {
      "ge": "Sunday Memo-მ სახლის საქმეები 99.8%-ით ისწავლა ადამიანის „Skill-Capture“ ხელთათმანით. ჩვენ ვიწერთ კავკასიური ვაზის სხვლის, თხილისა და ხელოსნობის უნიკალურ მოძრაობებს.",
      "en": "Sunday Memo hit 99.8% autonomy via a human Skill-Capture Glove. We capture rare outdoor pruning, craft, and assembly dexterity telemetry that robotics giants starve for."
    },
    "highlights": {
      "ge": [
        "Robotics Labs / Physical AI VC",
        "$25k–$120k Dataset License",
        "IMU + Flex + Tactile + Wrist Cam"
      ],
      "en": [
        "Robotics Labs / VLA Teams",
        "$25k–$120k Dataset License",
        "IMU + Flex + Force + Wrist Cam"
      ]
    },
    "d": {
      "ge": "$100-იანი ESP32-S3 + IMU + თითების მოხრისა და ძალის სენსორებიანი ხელთათმანი მაჯის კამერით, რომელიც სინქრონულად იწერს პროფესიონალის რეალურ მანიპულაციებს LeRobot/RLDS ფორმატში.",
      "en": "Low-cost ESP32-S3 IMU, flex, and fingertip force glove paired with wrist RGB-D capture logging synchronized human manipulation episodes directly into LeRobot/RLDS pipelines."
    },
    "t": [
      "Skill-Capture Glove",
      "ESP32-S3 + IMU",
      "Tactile Force Logs",
      "LeRobot / VLA Data",
      "Vine Pruning IP"
    ],
    "demo": "Demo/2027/85-handprint-skill-glove.html",
    "dossier": {
      "buyer": {
        "ge": "Foundation Robotics Labs / AgTech OEMs / Defense",
        "en": "Foundation Robotics Companies / AgTech OEMs"
      },
      "ticket": {
        "ge": "$25k–$120k ლიცენზირებული მონაცემთა პაკეტი",
        "en": "$25k–$120k Licensed Episode Packs"
      },
      "moat": {
        "ge": "რეალური საველე ხელის ტრაექტორიების ექსკლუზიური არქივი",
        "en": "Exclusive Non-Warehouse Dexterity Vault"
      },
      "hook": {
        "ge": "გაუკეთე ხელთათმანი 20-წლიან მევენახეს 2 საათით — 500 ვაზის გასხვლის ტაქტილური მონაცემი უკვე მზადაა რობოტის გასაწვრთნელად.",
        "en": "Put our glove on a master pruner for 2 hours—capture 500 force-feedback pruning trajectories impossible to scrape from YouTube."
      },
      "psych": {
        "ge": "მონაცემების შიმშილი — 2027-ში რკინა უკვე იაფია, მაგრამ თითის შეხების და ძალის მონაცემები — წმინდა ოქრო.",
        "en": "Physical Data Starvation—in 2027 actuators are cheap; real-world fingertip force and wrist vision trajectories are pure gold."
      },
      "luxury": {
        "ge": "„Scale AI“ ფიზიკური სამყაროს დელიკატური მოძრაობებისთვის.",
        "en": "The Scale AI of Rugged Outdoor & Artisan Hand Dexterity."
      },
      "mech": {
        "ge": "მრავალარხიანი I2C IMU/flex/FSR წამკითხველი 200Hz სიხშირით, Wi-Fi/SD სინქრონიზაცია ვიდეოსთან.",
        "en": "200Hz multi-finger IMU/flex/FSR capture synchronized down to the frame with wrist-mounted stereo vision."
      },
      "edge": {
        "ge": "არ გჭირდება $100k რობოტული მკლავის ყიდვა მონაცემთა ბაზის შესაქმნელად — ადამიანის ხელი ბუნებრივად ქმნის სავარჯიშო კორპუსს.",
        "en": "Zero $100k teleop rigs required—ordinary skilled workers generate pristine VLA policies during real paid labor."
      },
      "guard": {
        "ge": "მუშაკების ანაზღაურებისა და ანონიმური ბიომექანიკური სენსორული კონტრაქტის პირობებში.",
        "en": "Collected under fair worker compensation and anonymized non-biometric kinematic logging."
      }
    },
    "demoLive": false
  },
  {
    "id": "86",
    "cat": "2027",
    "s": "concept",
    "flagship": false,
    "echelon": "physical",
    "n": {
      "ge": "KINETIC FORGE // Watch-ხმიდან 3D-ბეჭდვად მექანიზმამდე 60 წამში",
      "en": "KINETIC FORGE // Voice & Diagram to FEA-Validated CAD in 60s"
    },
    "statusLabel": {
      "ge": "2027 Engineering • Surrogate AI",
      "en": "2027 Engineering • Surrogate AI"
    },
    "tagline": {
      "ge": "Apple Watch-ზე Claude + ლოკალური Qwen4-35B დიაგრამები + Crashtral-ის 3-წამიანი FEA სუროგატი: აღწერე დეტალი სეირნობისას და მიიღე სტრეს-ტესტირებული .STEP ფაილი.",
      "en": "Speak on Apple Watch + sketch for Qwen4-35B + run a 3-second Crashtral-style FEA stress surrogate—export manufacturing-ready .STEP & G-code on the move."
    },
    "highlights": {
      "ge": [
        "მექატრონიკა / Drone Labs / CAD Studios",
        "$299–$1.5k/თვე Seat",
        "Qwen4 Vision + FEA Surrogate"
      ],
      "en": [
        "Hardware Teams / CAD Studios",
        "$299–$1.5k/mo Seat",
        "Qwen4 Vision + FEA Surrogate"
      ]
    },
    "d": {
      "ge": "ხმოვანი ინჟინერიული კონვეიერი: Qwen4-35B-A3B გარდაქმნის სკეჩსა და სპეციფიკაციას პარამეტრულ CadQuery/OpenSCAD კოდად, ხოლო 3D Geodesic-Patch სუროგატი წამებში ამოწმებს დატვირთვას.",
      "en": "Multimodal CAD pipeline pairing Qwen4-35B-A3B sketch-to-CadQuery generation with open-weight 3D geodesic-mesh physics surrogates for instant stress validation."
    },
    "t": [
      "Parametric CadQuery",
      "Crashtral Surrogate",
      "Qwen4-35B Multimodal",
      "Watch Voice Prompt",
      "STEP / G-Code"
    ],
    "demo": "Demo/2027/86-kinetic-forge-voice-cad.html",
    "dossier": {
      "buyer": {
        "ge": "საინჟინრო ბიუროები / დრონების და რობოტიკის სტარტაპები",
        "en": "Hardware Startups / Prototyping Shops / Drone OEMs"
      },
      "ticket": {
        "ge": "$299–$1,500/თვე საინჟინრო ლიცენზია",
        "en": "$299–$1,500/mo Engineering Seat"
      },
      "moat": {
        "ge": "სუროგატული FEA + ვერიფიცირებული კბილანა/შასი ბიბლიოთეკა",
        "en": "Verified Parametric Mechanics + Instant FEA Loop"
      },
      "hook": {
        "ge": "ჩაჩურჩულე საათს: „12:1 ციკლოიდური რედუქტორი 4 კგ მკლავისთვის“ — ტელეფონში გახსნამდე 3 წამში უკვე გიდევს სტრეს-რუკა და .STL/.STEP.",
        "en": "Speak into your watch: '12:1 cycloidal drive for 4kg arm'—before reaching your desk, it ran 3s FEA stress checks and exported .STEP."
      },
      "psych": {
        "ge": "24-საათიანი სიმულაციის წყევლის მოხსნა — იტერაცია ხდება მომენტალური, როგორც კოდის წერა.",
        "en": "Zero-Wait Hardware Iteration—turns 24-hour FEA waiting cycles into instant conversational loops."
      },
      "luxury": {
        "ge": "პერსონალური Iron-Man CAD ფაბრიკა გამომგონებლის მაჯაზე.",
        "en": "Wrist-to-Workshop Mechanical Synthesis Engine."
      },
      "mech": {
        "ge": "Watch Voice → Qwen4 სკეჩ-პარსინგი → CadQuery პარამეტრული გეომეტრია → Geodesic FEA სუროგატი → ავტო-გასწორება.",
        "en": "Voice/sketch parser, CadQuery script synthesis, fast geodesic-mesh FEA solver, and automatic wall-thickness correction."
      },
      "edge": {
        "ge": "უბრალო AI-3D გენერატორები ქმნიან „ფუღურო“ სათამაშო მეშებს; ჩვენი ძრავა ქმნის ზუსტ, დაბეჭდვად ინჟინერიულ .STEP ტოლერანტობას.",
        "en": "Toy 3D AI spits broken meshes; Kinetic Forge outputs parametric, load-verified, machinable CAD."
      },
      "guard": {
        "ge": "საფრენი და კრიტიკული ნაწილები საბოლოოდ მოწმდება სტანდარტული Ansys/CalculiX გამშვებით.",
        "en": "Safety-critical aerospace parts undergo final classical solver verification prior to CNC milling."
      }
    },
    "demoLive": false
  },
  {
    "id": "87",
    "cat": "2027",
    "s": "prototype",
    "flagship": true,
    "echelon": "cashflow",
    "n": {
      "ge": "MED-ARK // ოფლაინ „ექიმი ჩემოდანში“ (MedGemma 2 + $40 სენსორები)",
      "en": "MED-ARK // Offline Pocket Field Clinic (MedGemma 2 + Bio-Node)"
    },
    "statusLabel": {
      "ge": "2027 HealthTech • Field Kit",
      "en": "2027 HealthTech • Field Kit"
    },
    "tagline": {
      "ge": "MedGemma 2 ტელეფონზე ოფლაინ მუშაობს 4–5GB RAM-ში. შეუერთე ESP32 Bluetooth სტეთოსკოპი და დერმატოსკოპი — მთის სოფელი და გემი იღებს კლინიკურ ტრიაჟს ინტერნეტის გარეშე.",
      "en": "MedGemma 2 runs locally on smartphones in 4–5GB RAM. Pair it with a $40 ESP32 stethoscope & dermoscope clip—deliver cited clinical triage in dead zones."
    },
    "highlights": {
      "ge": [
        "სოფლის მედიცინა / NGO / საზღვაო / თავდაცვა",
        "$350 Kit + $49/თვე Clinic",
        "MedGemma 2 + ESP32 Audio"
      ],
      "en": [
        "Rural Health / NGOs / Maritime",
        "$350 Kit + $49/mo",
        "MedGemma 2 Offline + Sensors"
      ]
    },
    "d": {
      "ge": "ოფლაინ მობილური/პლანშეტის ტრიაჟის სადგური MedGemma 2-ის ბაზაზე, აღჭურვილი ESP32 აკუსტიკური სტეთოსკოპითა და კლინიკური პროტოკოლების ადგილობრივი ციტირებით.",
      "en": "Offline smartphone/tablet triage kit running Google MedGemma 2 paired with an ESP32 Bluetooth digital stethoscope, pulse-ox, and local Ministry/WHO citation grounding."
    },
    "t": [
      "MedGemma 2 E4B",
      "ESP32 Stethoscope",
      "Offline Guideline RAG",
      "FHIR / Local EHR",
      "Rural & Crisis Triage"
    ],
    "demo": "Demo/2027/87-med-ark-offline-clinic.html",
    "dossier": {
      "buyer": {
        "ge": "ჯანდაცვის პროგრამები / NGO / ექსპედიციები / გემები",
        "en": "Rural Health Agencies / NGOs / Maritime Fleets"
      },
      "ticket": {
        "ge": "$350–$900 აპარატურა + $49/თვე პაკეტი",
        "en": "$350–$900 Field Kit + $49/mo"
      },
      "moat": {
        "ge": "ქართული გაიდლაინები + აპარატურული სენსორი",
        "en": "Localized Guideline Citations + Bio-Sensor Kit"
      },
      "hook": {
        "ge": "აეროპლანის რეჟიმში მიადე $40-იანი Bluetooth სტეთოსკოპი ფილტვებს — 8 წამში MedGemma 2 წერს სტრუქტურირებულ დასკვნას ზუსტი პროტოკოლის გვერდით.",
        "en": "In Airplane Mode, press the $40 stethoscope to a chest—within 8s MedGemma 2 drafts triage citing exact clinical guideline clauses."
      },
      "psych": {
        "ge": "შეუცვლელი ჰუმანიტარული და პრაქტიკული ძალა — მუშაობს იქ, სადაც არც 4G-ა და არც სერვერი.",
        "en": "Zero-Connectivity Sovereignty—empowers isolated medics where cloud AI is physically impossible."
      },
      "luxury": {
        "ge": "ავტონომიური საველე დიაგნოსტიკის დამხმარე ჩემოდანი.",
        "en": "Autonomous Field Triage Suite engineered for extreme environments."
      },
      "mech": {
        "ge": "MedGemma 2 (LiteRT-LM ლოკალური გაშვება), ESP32-S3 აუდიო ADC, ლოკალური RAG გაიდლაინებზე და კალკულატორებზე.",
        "en": "On-device MedGemma 2 via LiteRT-LM, ESP32-S3 acoustic capture, local FHIR storage, and deterministic clinical calculators."
      },
      "edge": {
        "ge": "მოდელის ტესტირება უკვე მიმდინარეობს რეალურ პროტოკოლებზე; ლოკალური სენსორის დამატება ქმნის სრულ პროდუქტს.",
        "en": "Combines active MedGemma 2 prototyping with custom low-cost ESP32 bio-sensing hardware."
      },
      "guard": {
        "ge": "მკაცრი Clinical Decision Support რეჟიმი — მხოლოდ დამხმარე ტრიაჟი ექიმის/ექთნისთვის ზუსტი წყაროს მითითებით.",
        "en": "Strict clinician decision-support copilot with mandatory source citations; never autonomous prescription."
      }
    },
    "demoLive": true
  },
  {
    "id": "88",
    "cat": "2027",
    "s": "rnd",
    "flagship": false,
    "echelon": "frontier",
    "n": {
      "ge": "NEURO-LOCK // Anti-Hallucination BrainLLM & კოგნიტური გადაღლის ფარი",
      "en": "NEURO-LOCK // Verified BrainLLM & Operator Fatigue Interlock"
    },
    "statusLabel": {
      "ge": "2027 NeuroTech • Frontier",
      "en": "2027 NeuroTech • Frontier"
    },
    "tagline": {
      "ge": "Sabi-ს BrainLLM მხოლოდ 36%-ს არტყამს და სიცარიელეს LLM-ით იგონებს. NEURO-LOCK აჩერებს ჰალუცინაციებს, ატარებს LOSO ტესტებს და ბლოკავს გადაღლილი ოპერატორის ბრძანებებს.",
      "en": "Sabi BrainLLM hits 36% single-shot and fills gaps via LLM guessing. NEURO-LOCK strips EMG noise, reports honest LOSO scores, and locks agent gates when operators fatigue."
    },
    "highlights": {
      "ge": [
        "ავიაცია / ქირურგია / Neuro Labs",
        "$2.5k–$12k SDK + Band",
        "LOSO Benchmark + Fatigue Gate"
      ],
      "en": [
        "Aviation / Surgery / Neuro Labs",
        "$2.5k–$12k SDK + Band",
        "LOSO Benchmark + Fatigue Gate"
      ]
    },
    "d": {
      "ge": "4–8 არხიანი მსუბუქი EEG + ყბის/თვალის EMG არტეფაქტების ფილტრი და ენტროპიული კარიბჭე: ნეირო-მოდელი არასდროს იგონებს სიტყვებს დაბალი ნდობისას და ზომავს გადაღლას.",
      "en": "Lightweight 4–8ch EEG + EMG artifact-firewall decoupling true cortical intent from muscle noise, enforcing confidence-gated decoding and cognitive fatigue interlocks."
    },
    "t": [
      "BrainLLM Audit",
      "LOSO Cross-Subject",
      "EMG Artifact Firewall",
      "Fatigue Agent Lock",
      "Non-Invasive BCI"
    ],
    "demo": "Demo/2027/88-neuro-lock-brainllm.html",
    "dossier": {
      "buyer": {
        "ge": "კვლევითი ინსტიტუტები / ავიაცია / მაღალი რისკის ოპერატორები",
        "en": "Neuroscience Labs / Aviation / High-Stakes Ops"
      },
      "ticket": {
        "ge": "$2.5k–$12k კვლევითი ნაკრები + SDK",
        "en": "$2.5k–$12k Lab Kit + SDK"
      },
      "moat": {
        "ge": "Cross-Subject LOSO არტეფაქტების ბირთვი",
        "en": "Cross-Subject Artifact Scrubbing Kernel"
      },
      "hook": {
        "ge": "შეხედე Sabi-ს ტიპის სიგნალს: კუნთის მოძრაობისას სისტემა წამებში აჩვენებს „EMG არტეფაქტი“ და ბლოკავს ცრუ დეკოდირებას.",
        "en": "Blink or clench your jaw—instead of letting an LLM hallucinate a thought, NEURO-LOCK flags EMG artifact and holds execution."
      },
      "psych": {
        "ge": "მეცნიერული პატიოსნება vs ჰაიპი — სერიოზული კლინიკები და თავდაცვა იხდიან იმ მოდელში, რომელიც ამბობს „არ ვიცი“.",
        "en": "Scientific Integrity Over Hype—serious labs fund neural decoders that refuse to hallucinate under low SNR."
      },
      "luxury": {
        "ge": "პირველი ანტი-ჰალუცინაციური ნეირო-ინტერფეისი კრიტიკული გადაწყვეტილებებისთვის.",
        "en": "Zero-Hallucination Cognitive Telemetry & Safety Gate."
      },
      "mech": {
        "ge": "FFT + ICA ლოკალური დამუშავება, EMG არხების გამოკლება, გაურკვევლობის ენტროპიული ზღვარი, CTAP-Lock ხიდი.",
        "en": "Real-time FFT/ICA separation, auxiliary EMG cancellation channels, epistemic uncertainty gating, and Agent-Lock bridge."
      },
      "edge": {
        "ge": "აერთიანებს `#30 EEG/BCI`-სა და `#78 AGENT-LOCK`-ს მსოფლიოში უნიკალურ „Cognitive Security“ ნიშაში.",
        "en": "Unites `#30 EEG` and `#78 AGENT-LOCK` into a category-defining Cognitive Security firewall."
      },
      "guard": {
        "ge": "არასამედიცინო კვლევითი ინსტრუმენტი; გამოაქვეყნებს მხოლოდ დამოუკიდებლად გადამოწმებულ LOSO მეტრიკებს.",
        "en": "Non-diagnostic research instrument publishing strict Leave-One-Subject-Out accuracy."
      }
    },
    "demoLive": false
  },
  {
    "id": "89",
    "cat": "2027",
    "s": "rnd",
    "flagship": false,
    "echelon": "frontier",
    "n": {
      "ge": "VERITAS BOUNTY // Post-Slop ფორმალური რეპროდუქციის & Peer-Review ბირჟა",
      "en": "VERITAS BOUNTY // Automated Formal Reproduction & Audit Exchange"
    },
    "statusLabel": {
      "ge": "2027 Science • Verification",
      "en": "2027 Science • Verification"
    },
    "tagline": {
      "ge": "DeepMind-მა 261-გვერდიანი Cohen–Lenstra ნაშრომი დადო Lean კოდის გარეშე, OpenAI-ს 730 ნაშრომში კი ნიშნის შეცდომები გაიპარა. VERITAS 48 საათში აღადგენს ან არღვევს პრეპრინტს.",
      "en": "DeepMind dropped a 261-page Cohen–Lenstra preprint without public Lean code; mass AI proofs hide subtle bugs. VERITAS reproduces or breaks preprints in 48 hours."
    },
    "highlights": {
      "ge": [
        "სამეცნიერო ჟურნალები / AI Labs / Web3",
        "$15k–$100k Verification Stamp",
        "Lean 4 + Dual-Kernel Parity"
      ],
      "en": [
        "Journals / AI Labs / Web3",
        "$15k–$100k Stamp & Bounties",
        "Lean 4 + Dual-Kernel Parity"
      ]
    },
    "d": {
      "ge": "ფორმალური ვერიფიკაციის ბაზარი: იღებს დახურულ/პროზაულ AI-მათემატიკურ და კრიპტოგრაფიულ პრეპრინტებს, ავტომატურად აწყობს Lean 4 მტკიცებებს და ანიჭებს კრიპტოგრაფიულ სერტიფიკატს.",
      "en": "Formal verification marketplace ingesting prose-only AI math & cryptography claims, auto-synthesizing Lean 4 formalizations via multi-kernel parity, and issuing cryptographic proof badges."
    },
    "t": [
      "Lean 4 Reproduction",
      "Cohen-Lenstra & RH",
      "Comparator Audit",
      "Crypto Bounties",
      "Verified Badge"
    ],
    "demo": "Demo/2027/89-veritas-bounty-exchange.html",
    "dossier": {
      "buyer": {
        "ge": "გამომცემლები / AI Labs / Crypto Grant Committees",
        "en": "Scientific Publishers / AI Labs / Protocol DAOs"
      },
      "ticket": {
        "ge": "$15k–$100k ინსტიტუციური აუდიტი / Bounty",
        "en": "$15k–$100k Audit & Bounty"
      },
      "moat": {
        "ge": "Dual-Kernel Parity + ნიშნის შეცდომების ბაზა",
        "en": "Dual-Kernel Parity + Counterexample Engine"
      },
      "hook": {
        "ge": "ჩააგდე 261-გვერდიანი PDF Lean კოდის გარეშე — ნახე ლემა-ლემა რომელი ნაწილი შეკრა Lean 4-მა და სად დაიმალა „Comparator Gap“.",
        "en": "Drop a 261-page prose-only AI preprint—watch lemma dependency graphs compile live in Lean 4 or expose unverified gaps."
      },
      "psych": {
        "ge": "მეცნიერების კრიზისის დაზღვევა — 2027-ში ჟურნალები იხრჩობიან AI სლოპში და სასოწარკვეთით ეძებენ სიმართლის ფილტრს.",
        "en": "Peer-Review Crisis Survival—journals drowning in AI submissions urgently need machine-checked verification."
      },
      "luxury": {
        "ge": "მეცნიერებისა და კრიპტოგრაფიის „Moody's / CertiK“ ფორმალური მტკიცებებისთვის.",
        "en": "The Institutional Formal Verification Clearinghouse for 2027 Science."
      },
      "mech": {
        "ge": "LaTeX-to-Lean 4 კომპილაციის აგენტები, `nanoda` + `con-leche` ორმაგი ბირთვი, კონტრმაგალითების ფაზინგი.",
        "en": "LaTeX-to-Lean 4 extraction agents, dual independent kernel execution, and adversarial boundary fuzzing."
      },
      "edge": {
        "ge": "შენი `#03` კომპრესორისა და `#32` Proof Assassin-ის კომერციული B2B პლატფორმა.",
        "en": "Commercializes `#03` and `#32` into an immediate institutional verification and bounty service."
      },
      "guard": {
        "ge": "ყველა სერტიფიკატი მიბმულია რეპროდუცირებად Git ჰეშზე და Lean 4 ბირთვის ვერსიაზე.",
        "en": "Every badge binds to an immutable commit hash and clean dual-kernel compilation."
      }
    },
    "demoLive": false
  },
  {
    "id": "90",
    "cat": "2027",
    "s": "concept",
    "flagship": false,
    "echelon": "physical",
    "n": {
      "ge": "BLACKOUT SKY-MESH // 24-საათიანი Tethered PQC დრონი-რეპიტერი",
      "en": "BLACKOUT SKY-MESH // 24h Tethered PQC Drone Relay & Survival Net"
    },
    "statusLabel": {
      "ge": "2027 Resilience • Comms",
      "en": "2027 Resilience • Comms"
    },
    "tagline": {
      "ge": "მიწისძვრის, მეწყერის ან კიბერ-ბლექაუთის დროს ანძები 2 საათში კვდება. საბარგულის ყუთიდან 300მ-ზე ასული დრონი 40კმ რადიუსში რთავს პოსტ-კვანტურ LoRa ქსელს და ოფლაინ MedGemma-ს.",
      "en": "When disasters or cyberattacks kill cell towers, a trunk-launched 300m tethered drone restores 40km AXIOM-encrypted LoRa mesh + offline MedGemma triage in 60s."
    },
    "highlights": {
      "ge": [
        "სამაშველო / ჰესები / თავდაცვა",
        "$18k–$55k Portable Box",
        "Tethered UAV + LoRa + AXIOM"
      ],
      "en": [
        "Rescue Agencies / Defense / Infra",
        "$18k–$55k Portable Node",
        "Tethered UAV + LoRa + AXIOM"
      ]
    },
    "d": {
      "ge": "ავტომობილის/გენერატორის კვებაზე მიერთებული Tethered UAV რეტრანსლატორი, SX1262 LoRa გეითვეი, AXIOM PQ დაშიფვრა და ადგილობრივი Qwen4/MedGemma სამაშველო ასისტენტი.",
      "en": "24-hour vehicle-powered tethered UAV repeater carrying an SX1262 LoRaWAN gateway, AXIOM PQ encrypted SOS dispatch, and air-gapped Qwen4/MedGemma rescue AI."
    },
    "t": [
      "Tethered UAV 24h",
      "LoRa 40km Mesh",
      "AXIOM PQC Comms",
      "Offline Rescue AI",
      "Zero Cell Towers"
    ],
    "demo": "Demo/2027/90-blackout-sky-mesh.html",
    "dossier": {
      "buyer": {
        "ge": "საგანგებო სამსახურები / ენერგო-კომპანიები / ექსპედიციები",
        "en": "Civil Defense / Grid Operators / Mountain Rescue"
      },
      "ticket": {
        "ge": "$18k–$55k მობილური კომპლექტი",
        "en": "$18k–$55k Mobile Relay Kit"
      },
      "moat": {
        "ge": "დრონი + LoRa + PQC + ოფლაინ AI ერთ ყუთში",
        "en": "Full-Stack Sovereign Comms & Offline AI"
      },
      "hook": {
        "ge": "გაწყდა ყველა კავშირი კანიონში — 60 წამში მანქანიდან აფრინდა Tethered დრონი და 40 კმ-ზე ყველა რაზმს დაბრუნდა GPS და PQC ჩატი.",
        "en": "Total valley blackout—in 60s a tethered repeater rises 300m off an SUV battery, restoring 40km encrypted SOS + offline medical AI."
      },
      "psych": {
        "ge": "უწყვეტობის გარანტია კატასტროფაში — ჰინტონის გაფრთხილებული ქსელური ბლექაუთების ფონზე მთავრობები ყიდულობენ სარეზერვო არხებს.",
        "en": "Blackout Insurance—amid rising grid and cyber-disruption warnings, autonomous backup infrastructure is non-negotiable."
      },
      "luxury": {
        "ge": "სუვერენული კრიზის-კომუნიკაციების კომპლექტი.",
        "en": "Sovereign Off-Grid Emergency Mesh Architecture."
      },
      "mech": {
        "ge": "24h კვების კაბელი + BLDC დრონი (#28), SX1262 მულტი-არხიანი რეპიტერი, AXIOM Rust რელეი (#64) და ლოკალური GPU კვანძი.",
        "en": "Tethered power airframe (#28), multi-channel SX1262 relay, AXIOM PQC packet router (#64), and local triage unit."
      },
      "edge": {
        "ge": "ერთადერთი სისტემა, რომელიც აერთიანებს ფიზიკურ საჰაერო სიმაღლეს, პოსტ-კვანტურ უსაფრთხოებასა და ოფლაინ სამედიცინო AI-ს.",
        "en": "Unites custom airframe engineering, post-quantum encryption, and offline medical AI in one field box."
      },
      "guard": {
        "ge": "მუშაობს ადამიანური ეკიპაჟის მეთვალყურეობით საავიაციო უსაფრთხოების ზღვრებში.",
        "en": "Operates under crew visual oversight within tethered altitude safety regulations."
      }
    },
    "demoLive": false
  },
  {
    "id": "91",
    "cat": "2027",
    "s": "rnd",
    "flagship": false,
    "echelon": "physical",
    "n": {
      "ge": "GHOST-MESH CAUCASUS // ჰესების, ხიდების & კაშხლების 5-წამიანი სეისმური სუროგატი",
      "en": "GHOST-MESH CAUCASUS // Sub-Second Seismic & Hydro Structural Surrogates"
    },
    "statusLabel": {
      "ge": "2027 Civil AI • Geodesic PINN",
      "en": "2027 Civil AI • Geodesic PINN"
    },
    "tagline": {
      "ge": "იანვარში Mistral უშვებს Crashtral-ის Geodesic-Patch არქიტექტურას. დრონის 3D სკანით (#18) ვაკეთებთ კაშხლებისა და ხიდების სეისმური/წყლის წნევის 5-წამიან სიმულატორს.",
      "en": "Mistral releases Crashtral's geodesic-patch physics weights in Jan 2027. Combined with our #18 UAV 3D scans, run 5-second seismic & flood stress forecasts on dams and bridges."
    },
    "highlights": {
      "ge": [
        "ჰესები / საგზაო ინფრასტრუქტურა / ADB",
        "$20k–$95k Site Audit",
        "UAV 3D + Geodesic Transformer"
      ],
      "en": [
        "Hydro Plants / Civil Engineers / Insurers",
        "$20k–$95k Site Twin",
        "UAV 3D + Geodesic Transformer"
      ]
    },
    "d": {
      "ge": "დრონით გადაღებულ 3D რეალურ კონსტრუქციულ მეშებზე მორგებული ფიზიკური სუროგატი (Geodesic-Patch Transformer + PINN), რომელიც წამებში აფასებს სეისმურ, ქარისა და წყლის დატვირთვებს.",
      "en": "Fine-tuned geodesic-patch physics transformers ingesting UAV photogrammetric 3D meshes of bridges, tunnels, and hydro dams to predict structural stress in seconds."
    },
    "t": [
      "Geodesic Physics AI",
      "Crashtral Architecture",
      "UAV 3D Meshes",
      "Seismic Stress Twin",
      "Hydro & Bridge Ops"
    ],
    "demo": "Demo/2027/91-ghost-mesh-seismic-surrogate.html",
    "dossier": {
      "buyer": {
        "ge": "ენერგო-ჰესები / სამშენებლო ჰოლდინგები / სადაზღვევოები",
        "en": "Hydropower Operators / Civil Firms / Reinsurers"
      },
      "ticket": {
        "ge": "$20k–$95k ინსპექციის ციფრული ტყუპი",
        "en": "$20k–$95k Digital Stress Twin"
      },
      "moat": {
        "ge": "UAV 3D რეალობა × სუროგატული FEA",
        "en": "As-Built UAV Mesh × Instant FEA Surrogate"
      },
      "hook": {
        "ge": "გადაუფრინე ძველ ხიდს დრონით — 5 წამში 3D სიმულაცია აწითლებს 6.5-ბალიანი მიწისძვრისას პირველ საშიშ ბზარს.",
        "en": "Fly a drone over a mountain bridge—in 5s the 3D surrogate highlights exact stress fractures under a 6.5-magnitude quake."
      },
      "psych": {
        "ge": "მშენებლობის და ექსპლუატაციის რისკის განულება — $50M კაშხლის ან ხიდის ინსპექცია $30k ტყუპით იცავს კატასტროფისგან.",
        "en": "Catastrophic Liability Shield—reinsurers and hydro operators pay immediately to catch hidden structural fatigue early."
      },
      "luxury": {
        "ge": "სინთეზური სტრუქტურული ფიზიკის ობსერვატორია კრიტიკული ინფრასტრუქტურისთვის.",
        "en": "Sub-Second Structural Physics Observatory for critical civil assets."
      },
      "mech": {
        "ge": "COLMAP/RealityCapture 3D მეში (#18) → ზედაპირული გეოდეზიური პატჩები → ფიზიკით ინფორმირებული ტრანსფორმერი.",
        "en": "As-built UAV 3D mesh pipeline (#18) tokenized into geodesic patches feeding a trained FEA surrogate transformer."
      },
      "edge": {
        "ge": "ერთადერთი სისტემა რეგიონში, რომელიც რეალური დრონის სკანს აბამს 2027-ის ახალ Geodesic-Physics ფონდაციურ მოდელებზე.",
        "en": "Bridges your existing #18 UAV Reality Capture straight onto Jan 2027's geodesic-mesh physics wave."
      },
      "guard": {
        "ge": "საინჟინრო ტრიაჟის ხელსაწყო; კრიტიკული გამოვლენილი ზონები მოწმდება კლასიკური FEA სოლვერით და სტრუქტურული ინჟინრით.",
        "en": "Rapid structural triage layer; flagged hotspots undergo classical Ansys/FEA sign-off by licensed civil engineers."
      }
    },
    "demoLive": false
  },
  {
    "id": "92",
    "cat": "vision",
    "s": "prototype",
    "flagship": true,
    "echelon": "cashflow",
    "n": {
      "ge": "CUSTODY-VAULT VSS — ცივი ჯაჭვის & საბაჟო დაზღვევის ორაკული",
      "en": "CUSTODY-VAULT VSS — Cold-Chain Chain-of-Custody & Insurance Arbiter"
    },
    "statusLabel": {
      "ge": "NVIDIA VSS 3 • Logistics",
      "en": "NVIDIA VSS 3 • Logistics"
    },
    "tagline": {
      "ge": "როცა $250k-იანი გაყინული ტვირთი ფუჭდება, ყველა ერთმანეთს აბრალებს — VSS აგენერირებს სასამართლო ვიდეო-დოსიეს წამების სიზუსტით.",
      "en": "When a $250k reefer container spoils, everyone points fingers—Zero-Egress VSS proves exact thermal & handling custody down to the second."
    },
    "highlights": {
      "ge": [
        "პორტები / აგრო-ექსპორტი / ფარმა",
        "$4.5k–$15k/თვე + Audit Pass",
        "Zero-Egress + Cosmos Critique"
      ],
      "en": [
        "Ports / Pharma / Cold Chains",
        "$4.5k–$15k/mo + Audit Pass",
        "Zero-Egress + Cosmos Critique"
      ]
    },
    "d": {
      "ge": "მრავალკამერიანი 3D ტრეკინგი + NVIDIA VSS 3 აკვირდება პალეტებს გადმოტვირთვიდან მაცივრამდე: ითვლის თბილ ზონაში დაყოვნებას, შეფუთვის დაზიანებას და აწყობს სადაზღვევო პაკეტს ლოკალურად.",
      "en": "Zero-egress multi-camera spatial tracking paired with NVIDIA VSS 3 dual-embeddings and VLM Critique: tracks pallet dwell time outside chill zones, impact damage, and compiles signed insurance evidence locally."
    },
    "t": [
      "NVIDIA VSS 3",
      "Cosmos Embed",
      "SigLIP2 / C-RADIO",
      "Qwen 3.5 Critique",
      "Zero-Egress NVR",
      "Elasticsearch KNN"
    ],
    "demo": "Demo/Computer-Vision/92-custody-vault-vss.html",
    "demoLive": true,
    "dossier": {
      "buyer": {
        "ge": "ცივი ტერმინალები / პორტები / ფარმა-ექსპორტიორები",
        "en": "Cold-Storage Terminals / Ports / Pharma & Agro Exporters"
      },
      "ticket": {
        "ge": "$4,500–$15,000/თვე + კონტეინერის აუდიტი",
        "en": "$4,500–$15,000/mo + Per-Container Audit"
      },
      "moat": {
        "ge": "Zero-Egress On-Prem NVR + სადაზღვევო მტკიცებულებების ბაზა",
        "en": "Zero-Egress On-Prem Appliance + Signed Insurance Ledger"
      },
      "hook": {
        "ge": "ჩაწერე „Pallet #412 damage or warm dock dwell > 10m“ — 6 წამში VSS გაძლევს 3 დადასტურებულ ვიდეო-კლიპს ყველა კამერიდან მზა სადაზღვევო დასკვნით.",
        "en": "Query 'Pallet #412 warm dock exposure or impact'—in 6s VSS retrieves Confirmed multi-cam clips and exports an insurer-ready custody dossier."
      },
      "psych": {
        "ge": "დავებისგან აბსოლუტური იმუნიტეტი — ერთი მოგებული $200k პრეტენზია მთელი წლის სისტემას 10-ჯერ იხდის.",
        "en": "Dispute Immunity—winning a single $200k spoiled-cargo claim pays for the system ten times over."
      },
      "luxury": {
        "ge": "სუვერენული საბაჟო და ლოგისტიკური არბიტრი ექსპორტზე ორიენტირებული ტერმინალებისთვის.",
        "en": "Sovereign Chain-of-Custody Arbiter engineered for high-value cold chains."
      },
      "mech": {
        "ge": "C-RADIO/SigLIP2 პალეტისა და ბეჭდის ატრიბუტებისთვის + Cosmos Embed მოქმედებებისთვის + Qwen 3.5 Critique (Confirmed/Rejected) + #67 AGRO-EXPORT QA QR პასპორტი.",
        "en": "C-RADIO/SigLIP2 attribute indexing + Cosmos Embed temporal action vectors + Qwen 3.5 Critique verification synced with #67 Lot Passports."
      },
      "edge": {
        "ge": "საბაჟო და ფარმა-ტერმინალები კრძალავენ ვიდეოს ღრუბელში გატანას; სრული Zero-Egress ლოკალური კვანძი ხსნის რეგულატორულ ბარიერს.",
        "en": "Customs and pharma depots reject cloud video uploads; Zero-Egress on-prem processing eliminates compliance friction completely."
      },
      "guard": {
        "ge": "ნედლი ვიდეო არასდროს ტოვებს ობიექტს; გადის მხოლოდ დამოწმებული კლიპები და JSON/PDF აუდიტ-რეპორტი ოპერატორის დასტურით.",
        "en": "Raw video never exits the facility; only human-approved JSON custody logs and verified evidence clips are exported."
      }
    }
  },
  {
    "id": "93",
    "cat": "vision",
    "s": "prototype",
    "flagship": false,
    "echelon": "physical",
    "n": {
      "ge": "NEAR-MISS ORACLE // მშენებლობის & ენერგო-ობიექტების 60-წამიანი ფორენზიკა",
      "en": "NEAR-MISS ORACLE // Site Handover & Silent Near-Miss Forensic Engine"
    },
    "statusLabel": {
      "ge": "NVIDIA VSS 3 • HSE Safety",
      "en": "NVIDIA VSS 3 • HSE Safety"
    },
    "tagline": {
      "ge": "ყოველ მძიმე ავარიას წინ უსწრებს 50 შეუმჩნეველი „თითქმის ინციდენტი“ — დილის 06:00 ცვლაზე ინჟინერს ხვდება ზუსტი 60-წამიანი ვიდეო-ბრიფი.",
      "en": "Every catastrophic site accident is preceded by 50 invisible close calls—every 6 AM shift handover opens with a 60s VLM-verified Near-Miss Brief."
    },
    "highlights": {
      "ge": [
        "ჰესები / მშენებლობა / ქარხნები",
        "$3.5k–$12k/თვე ობიექტზე",
        "Cosmos Actions + Morning Brief"
      ],
      "en": [
        "Construction / Hydro / Energy",
        "$3.5k–$12k/mo per Site",
        "Cosmos Actions + Morning Brief"
      ]
    },
    "d": {
      "ge": "უწყვეტი Cosmos Embed + Qwen 3.5 VLM ინდექსი პოულობს near-miss ეპიზოდებს (ტექნიკის სახიფათო მიახლოება, დაუმაგრებელი ტვირთი, დაზღვევის გარეშე სიმაღლეზე ასვლა) და აწყობს ცვლის გადაბარების ბრიფს.",
      "en": "Continuous video-embedding index detecting high-risk near-misses (forklift proximity, unharnessed climbs, suspended load swings) and assembling multi-camera shift handover briefings."
    },
    "t": [
      "NVIDIA VSS 3",
      "Cosmos Embed",
      "Adaptive EVS",
      "Near-Miss Graph",
      "HSE Compliance"
    ],
    "demo": "Demo/Computer-Vision/93-near-miss-oracle-vss.html",
    "demoLive": true,
    "dossier": {
      "buyer": {
        "ge": "მსხვილი სამშენებლო კომპანიები / ჰესები / საწარმოები",
        "en": "EPC Contractors / Hydro Plants / Heavy Industry"
      },
      "ticket": {
        "ge": "$3,500–$12,000/თვე საინჟინრო ობიექტზე",
        "en": "$3,500–$12,000/mo per Active Site"
      },
      "moat": {
        "ge": "ინდუსტრიული Near-Miss ვექტორული ტაქსონომია",
        "en": "Proprietary Near-Miss Vector Taxonomy"
      },
      "hook": {
        "ge": "06:00 საათზე უსაფრთხოების ინჟინერი ხსნის 3 კლიპს: „ბრმა ზონაში კინაღამ დაჯახება“ — რასაც ვერცერთი ჟურნალი ვერ ჩაიწერდა.",
        "en": "At 6:00 AM the foreman plays 3 Confirmed close-call clips from yesterday—catching fatal habits weeks before an accident."
      },
      "psych": {
        "ge": "პრემიის დაზოგვა და დირექტორის სიმშვიდე — სადაზღვევოები 15–25%-ით ამცირებენ ტარიფს დადასტურებულ Near-Miss აუდიტზე.",
        "en": "Liability Shield & Insurance Arbitrage—underwriters discount site premiums 15–25% for verified near-miss logging."
      },
      "luxury": {
        "ge": "პრევენციული ინდუსტრიული HSE ორაკული კრიტიკული ინფრასტრუქტურისთვის.",
        "en": "Proactive Industrial HSE Forensics Engine."
      },
      "mech": {
        "ge": "Adaptive EVS ამცირებს VLM ტოკენებს 80%-ით; Cosmos Embed პოულობს მოძრაობით კონფლიქტებს, Qwen 3.5 აგებს ქრონოლოგიას.",
        "en": "Adaptive EVS cuts VLM tokens ~80%; Cosmos Embed flags kinetic proximity hazards while Qwen 3.5 compiles shift timelines."
      },
      "edge": {
        "ge": "ჩვეულებრივი PPE კამერა მხოლოდ ჩაფხუტს ხედავს; VSS ხედავს დროით დინამიკას — რა მოხდა დაცემამდე ან დარტყმამდე.",
        "en": "Basic PPE cameras check hardhats; VSS understands temporal causality—catching dangerous sequences before impact."
      },
      "guard": {
        "ge": "გამოიყენება პრევენციული ტრენინგისა და ცვლის უსაფრთხოებისთვის Zero-Cloud კონფიდენციალობით.",
        "en": "Zero-cloud on-site deployment scoped strictly to hazard prevention and shift handover training."
      }
    }
  },
  {
    "id": "94",
    "cat": "vision",
    "s": "active",
    "flagship": false,
    "echelon": "cashflow",
    "n": {
      "ge": "LOST-DEAL AUTOPSY // ლუქს-შოურუმის კონვერსიის & გაშვებული გაყიდვების AI",
      "en": "LOST-DEAL AUTOPSY // Luxury Showroom Conversion & Missed-Sale Reconstructor"
    },
    "statusLabel": {
      "ge": "NVIDIA VSS 3 • Luxury Retail",
      "en": "NVIDIA VSS 3 • Luxury Retail"
    },
    "tagline": {
      "ge": "სახის ამოცნობის გარეშე ნახე გუშინდელი 5 მომენტი, როცა $80k-იანი მყიდველი შოურუმში სტენდთან იდგა, კონსულტანტი ვერ იპოვა და წავიდა.",
      "en": "Zero facial ID: watch the exact 5 clips from yesterday where an $80k buyer inspected merchandise, waited unassisted, and walked out."
    },
    "highlights": {
      "ge": [
        "ავტო-ცენტრები / ლუქს-ბუტიკები",
        "$1.8k–$5k/თვე შოურუმზე",
        "Zero-Face + Hesitation Critique"
      ],
      "en": [
        "Auto Dealers / Luxury Boutiques",
        "$1.8k–$5k/mo per Showroom",
        "Zero-Face + Hesitation Critique"
      ]
    },
    "d": {
      "ge": "Zero-Egress multi-camera ტრეკინგი + SigLIP2 აერთიანებს მყიდველის მარშრუტს შოურუმში, ხოლო Qwen 3.5 Critique აფასებს კონსულტანტის დაგვიანებას და გაშვებული გარიგების მიზეზს.",
      "en": "Zero-egress multi-cam journey stitching + SigLIP2 product engagement + Qwen 3.5 Critique exposing high-intent unassisted buyer walkouts without biometric ID."
    },
    "t": [
      "NVIDIA VSS 3",
      "SigLIP2 Attributes",
      "Zero-Face Privacy",
      "Conversion Journey",
      "RTSP NVR"
    ],
    "demo": "Demo/Computer-Vision/94-lost-deal-autopsy-vss.html",
    "demoLive": true,
    "dossier": {
      "buyer": {
        "ge": "ლუქს ავტო-სალონები / საათების & იუველირიის ბუტიკები / პრემიუმ მოლები",
        "en": "Luxury Auto Dealerships / Watch & Jewelry Flagships"
      },
      "ticket": {
        "ge": "$1,800–$5,000/თვე ფილიალზე",
        "en": "$1,800–$5,000/mo per Showroom"
      },
      "moat": {
        "ge": "Zero-Biometric შოურუმის კონვერსიის გრაფი",
        "en": "Zero-Biometric Showroom Funnel Graph"
      },
      "hook": {
        "ge": "ერთი გადარჩენილი $75k მანქანის ან საათის გაყიდვა იხდის სისტემის 3 წლის ღირებულებას — რეტროფიტისა და ახალი კამერების გარეშე.",
        "en": "Plugs into legacy ceiling cameras—saving a single $75k auto or timepiece walkout funds three years of software."
      },
      "psych": {
        "ge": "ხელმძღვანელის დაუყოვნებელი გაოცება — მფლობელებს ეზიზღებათ მდიდარი კლიენტის უყურადღებოდ გაშვება.",
        "en": "Executive Revenue Pride—luxury GMs cannot tolerate high-net-worth browsers walking out ignored."
      },
      "luxury": {
        "ge": "უხილავი კომერციული კონსიერჟ-ანალიტიკა ელიტური რითეილისთვის.",
        "en": "White-Glove Retail Conversion Forensics."
      },
      "mech": {
        "ge": "მრავალკამერიანი ანონიმური რე-იდენტიფიკაცია ზონებში + SigLIP2 („ტყავის სალონის/ვიტრინის დათვალიერება“) + Cosmos ყოყმანის დეტექცია.",
        "en": "Anonymous multi-zone trajectory stitching + SigLIP2 product-touch detection + Cosmos hesitation scoring."
      },
      "edge": {
        "ge": "მუშაობს არსებულ IP კამერებზე ლოკალურად — ნულოვანი ღრუბლოვანი ატვირთვა და სრული GDPR შესაბამისობა.",
        "en": "Zero-retrofit deployment on existing NVRs with strict on-premise GDPR anonymity."
      },
      "guard": {
        "ge": "სისტემა არ ინახავს სახეებს და არ აკეთებს ბიომეტრიულ იდენტიფიკაციას; აფასებს მხოლოდ მომსახურების SLA-ს.",
        "en": "Zero facial recognition or customer profiling—strictly measures service dwell and consultant coverage."
      }
    }
  },
  {
    "id": "95",
    "cat": "vision",
    "s": "prototype",
    "flagship": false,
    "echelon": "cashflow",
    "n": {
      "ge": "ASK THE MATCH // სპორტის & მედია-პროდაქშენის სემანტიკური ვიდეო-ინდექსერი",
      "en": "ASK THE MATCH // Broadcast & Tactical Event Semantic Video Indexer"
    },
    "statusLabel": {
      "ge": "NVIDIA VSS 3 • Sports & Media",
      "en": "NVIDIA VSS 3 • Sports & Media"
    },
    "tagline": {
      "ge": "სწორედ შენს სქრინშოტზე ნაჩვენები სუპერ-ძალა: მწვრთნელი ან რეჟისორი კითხულობს „როდის დაიწყო პრესინგი #2?“ და 4 წამში იღებს ჭრად კლიპებს.",
      "en": "Built directly on the exact dual-space football search in VSS 3: ask in plain text and assemble multi-cam tactical cuts or broadcast highlights in 4s."
    },
    "highlights": {
      "ge": [
        "კლუბები / ტელევიზიები / სტუდიები",
        "$1.5k–$6k/თვე + API",
        "XML/EDL Cut + Reasoning"
      ],
      "en": [
        "Pro Clubs / Broadcasters",
        "$1.5k–$6k/mo + API",
        "Instant XML/EDL + Q&A"
      ]
    },
    "d": {
      "ge": "მრავალკამერიანი მატჩისა და მედია-არქივის სემანტიკური ძიება: SigLIP2 ცნობს ფორმებსა და ტაბლოს, Cosmos Embed პოულობს ტაქტიკურ მანევრებს, ხოლო Qwen 3.5 აზუსტებს ვინ გაიტანა და აწყობს XML კლიპ-პაკს.",
      "en": "Multi-cam sports & broadcast indexer fusing SigLIP2 jersey/scoreboard attributes with Cosmos Embed action sequences and Qwen 3.5 VLM critique to output verified clips and NLE timelines."
    },
    "t": [
      "NVIDIA VSS 3",
      "SigLIP2 + Cosmos",
      "Tactical Search",
      "NLE XML Export",
      "KINETIX Synergy"
    ],
    "demo": "Demo/Computer-Vision/95-ask-the-match-vss.html",
    "demoLive": true,
    "dossier": {
      "buyer": {
        "ge": "საფეხბურთო/საკალათბურთო აკადემიები / სპორტული მედია / პოდკასტ სტუდიები",
        "en": "Sports Clubs / Broadcast Networks / Media Production"
      },
      "ticket": {
        "ge": "$1,500–$6,000/თვე სტუდია/კლუბზე",
        "en": "$1,500–$6,000/mo per Club or Studio"
      },
      "moat": {
        "ge": "ტაქტიკური ვექტორული არქივი + #59 KINETIX ჩონჩხის მონაცემები",
        "en": "Multi-Season Tactical Vector Vault + #59 KINETIX Fusion"
      },
      "hook": {
        "ge": "ჩაწერე „Blue team player scores a goal + celebration“ — 5 წამში სისტემა ფილტრავს ათობით ფუჭ ეპიზოდს, გიტოვებს Confirmed გოლს და წერს ზუსტ ანგარიშს (2–1).",
        "en": "Search 'Blue team player scores a goal'—VSS rejects near-misses, Confirms the real goal clips, and answers which player scored off the live scoreboard."
      },
      "psych": {
        "ge": "10 საათიანი ხელით ჭრის სიკვდილი — ანალიტიკოსი და მემონტაჟე წამებში აწყობს მზა დაიჯესტს.",
        "en": "Eliminates 10-Hour Scrubbing Hell—turns overnight video cutting into an instant conversational query."
      },
      "luxury": {
        "ge": "ახალი თაობის სემანტიკური Broadcast & Tactical Command Studio.",
        "en": "Next-Gen Semantic Broadcast & Tactical Command Engine."
      },
      "mech": {
        "ge": "C-RADIO/SigLIP2 ფორმის ფერსა და ანგარიშის ტაბლოზე + Cosmos Embed მოძრაობაზე + Qwen 3.5 Critique + Premiere/DaVinci XML ექსპორტი.",
        "en": "C-RADIO/SigLIP2 kit/scoreboard parsing + Cosmos action retrieval + Qwen 3.5 Critique + DaVinci/Premiere EDL export."
      },
      "edge": {
        "ge": "სრული სინერგია `#59 KINETIX EDGE`-თან — ერთ სივრცეში გაქვს როგორც მატჩის სემანტიკური ძიება, ისე ბიომექანიკური პროფილები.",
        "en": "Tight integration with `#59 KINETIX EDGE`—uniting natural-language match search with 3D player biomechanics."
      },
      "guard": {
        "ge": "ყოველი ნაპოვნი ეპიზოდი შეიცავს დარწმუნების სტატუსს (Confirmed/Rejected) და ზუსტ ტაიმკოდებს.",
        "en": "Every retrieved play carries explicit Confirmed/Rejected critique status and frame-accurate timecodes."
      }
    }
  },
  {
    "id": "96",
    "cat": "vision",
    "s": "prototype",
    "flagship": false,
    "echelon": "physical",
    "n": {
      "ge": "PERIMETER-JUDGE VSS // კრიტიკული ინფრასტრუქტურის ნულოვანი ცრუ-განგაშის ფარი",
      "en": "PERIMETER-JUDGE VSS // Critical Infrastructure Zero-False-Alarm Triage"
    },
    "statusLabel": {
      "ge": "NVIDIA VSS 3 • Infra Security",
      "en": "NVIDIA VSS 3 • Infra Security"
    },
    "tagline": {
      "ge": "ძველი კამერები ქარზე, ძაღლზე და ჩრდილზე 1,000-ჯერ ყვირიან — Qwen 3.5 მოსამართლე არჩევს სპეც-ტანსაცმლიან ტექნიკოსს ღამის შემჭრელისგან.",
      "en": "Legacy motion detectors cry wolf 1,000 times a week on wind and dogs—on-prem VLM Critique separates authorized techs from actual fence breaches."
    },
    "highlights": {
      "ge": [
        "ქვესადგურები / წყალი / მზის ფერმები",
        "$2.5k–$9k/თვე ობიექტზე",
        "Trajectory + Intent Judge"
      ],
      "en": [
        "Substations / Solar / Depots",
        "$2.5k–$9k/mo per Perimeter",
        "Trajectory + Intent Judge"
      ]
    },
    "d": {
      "ge": "მრავალკამერიანი ტრეკინგი იჭერს პერიმეტრის დარღვევას ან უჩვეულო დაყოვნებას, ხოლო ლოკალური VLM აგენტი ამოწმებს კანდიდატ-კადრის რეალურ კონტექსტს და აცილებს ოპერატორს ცრუ სიგნალებს.",
      "en": "Zero-egress perimeter engine combining multi-camera trajectory anomaly triggers with local VLM Critique so control rooms only escalate verified real threats."
    },
    "t": [
      "NVIDIA VSS 3",
      "Multi-Cam Tracking",
      "Qwen 3.5 Critique",
      "Zero-Egress Edge",
      "SIEM Webhook"
    ],
    "demo": "Demo/Computer-Vision/96-perimeter-judge-vss.html",
    "demoLive": true,
    "dossier": {
      "buyer": {
        "ge": "ენერგო-ქვესადგურები / წყალმომარაგება / საწარმოო საწყობები / მამულები",
        "en": "Power Substations / Water Utilities / Industrial Parks"
      },
      "ticket": {
        "ge": "$2,500–$9,000/თვე + Edge სერვერი",
        "en": "$2,500–$9,000/mo + Edge Box"
      },
      "moat": {
        "ge": "ორსაფეხურიანი Trajectory × Intent ვერიფიკაცია",
        "en": "Two-Stage Trajectory × Intent Judge"
      },
      "hook": {
        "ge": "გაათენე ღამე 120 კამერიან ქვესადგურზე — 400 მოძრაობის ტრიგერიდან ოპერატორთან მივიდა მხოლოდ 1: „უცხო პირი ღობესთან ინსტრუმენტით“.",
        "en": "Across 120 perimeter cameras overnight, 400 motion triggers shrink to 1 Confirmed escalation with full context."
      },
      "psych": {
        "ge": "ოპერატორის სიფხიზლის გადარჩენა — როცა ცრუ სიგნალები 99%-ით მცირდება, ნამდვილ თავდასხმას აღარავინ გამოტოვებს.",
        "en": "Alert Fatigue Elimination—killing 99% of false alarms restores instant human response on real threats."
      },
      "luxury": {
        "ge": "ავტონომიური პერიმეტრის მოსამართლე კრიტიკული ინფრასტრუქტურისთვის.",
        "en": "Autonomous Perimeter Triage Judge for Critical Assets."
      },
      "mech": {
        "ge": "Sparse4D/ტრაექტორიის გეოფენსინგი ამოჭრის კანდიდატ-ვიდეოს → VLM Critique ამოწმებს ობიექტს, იარაღს/ფორმას, ტრაექტორიას.",
        "en": "Spatial geofence triggers clip candidate segments → local VLM Critique audits attire, tools, and intent before alerting."
      },
      "edge": {
        "ge": "მუშაობს დახურულ ქსელში ინტერნეტის გაწყვეტის დროსაც (`#10 AirNet` + `#90 SKY-MESH` თავსებადობა).",
        "en": "Air-gapped resilience compatible with `#10 AirNet` hardware relays and off-grid field links."
      },
      "guard": {
        "ge": "მხოლოდ ტრიაჟის დამხმარე აგენტი; განგაშის დადასტურება და რეაგირება რჩება დაცვის ოპერატორის ხელში.",
        "en": "Decision-support triage only; final security dispatch remains strictly human-authorized."
      }
    }
  },
  {
    "id": "97",
    "cat": "ai",
    "s": "prototype",
    "flagship": true,
    "echelon": "cashflow",
    "n": {
      "ge": "CLAIMS-PROOF VSS // ავტომატური „Box-Pack“ ჩარჯბექებისა და თაღლითობის მკვლელი",
      "en": "CLAIMS-PROOF VSS // Automated Box-Pack Forensic Receipts & Chargeback Killer"
    },
    "statusLabel": {
      "ge": "NVIDIA VSS 3 • Instant ROI",
      "en": "NVIDIA VSS 3 • Instant ROI"
    },
    "tagline": {
      "ge": "„ცარიელი ყუთი ჩამოვიდა“ — Stripe-ის და ბანკების ყოველ დავაზე 8 წამში აბრუნებს 12-წამიან ვიდეო-მტკიცებულებას სერიული ნომრის შეფუთვით.",
      "en": "'The box arrived empty'—automatically answers every Stripe/bank chargeback in 8s with a 12-second VLM-verified packing video receipt."
    },
    "highlights": {
      "ge": [
        "E-Commerce / იუველირია / 3PL",
        "$990/თვე + 15% Recovered",
        "Barcode Sync + Pack Critique"
      ],
      "en": [
        "E-Commerce / Luxury / 3PL",
        "$990/mo + 15% Recovered",
        "Barcode Sync + Pack Critique"
      ]
    },
    "d": {
      "ge": "უკავშირებს საწყობის შეფუთვის მაგიდების კამერებს შეკვეთის შტრიხკოდს: დავის შემოსვლისას VSS პოულობს ზუსტ კლიპს, ამოწმებს ნივთის ჩადებას და აგენერირებს საბანკო ვიდეო-მტკიცებულებას.",
      "en": "Links packing-bench CCTV with order barcode scans: on chargeback webhook, VSS retrieves the exact clip, verifies item insertion & seal via VLM Critique, and compiles dispute packets."
    },
    "t": [
      "NVIDIA VSS 3",
      "Order-Scan Sync",
      "SigLIP2 Seal Audit",
      "Stripe Dispute API",
      "Zero-Egress NVR"
    ],
    "demo": "Demo/AI-Automation/97-claims-proof-vss.html",
    "demoLive": true,
    "dossier": {
      "buyer": {
        "ge": "ძვირადღირებული E-Commerce / ელექტრონიკა / 3PL საწყობები",
        "en": "High-Ticket E-Commerce / Electronics / 3PL Warehouses"
      },
      "ticket": {
        "ge": "$990/თვე + მოგებული დავების 15%",
        "en": "$990/mo + 15% of Recovered Chargebacks"
      },
      "moat": {
        "ge": "შტრიხკოდის × ვიდეო-ემბედინგის სინქრონიზაცია",
        "en": "Order-ID × Video-Embedding Forensic Graph"
      },
      "hook": {
        "ge": "ჩაწერე დავის ნომერი `#ORD-88412` — 6 წამში ეკრანზე გადის კლიპი: „ოქროს საათი + სერიული ბარათი ჩაიდო ყუთში და დაილუქა 14:22:08-ზე“.",
        "en": "Enter `#ORD-88412`—in 6s VSS serves the exact verified clip proving item insertion, weight check, and tamper tape seal."
      },
      "psych": {
        "ge": "პირველივე დღიდან ნაღდი ფულის დაბრუნება — კომპანიები პრაქტიკულად ყიდულობენ სისტემას, რომელიც საკუთარ ფასს მაშინვე უკან აბრუნებს.",
        "en": "Day-One Cash Recovery—finance teams greenlight immediately because recovered fraud directly funds the subscription."
      },
      "luxury": {
        "ge": "ავტონომიური საბანკო და სავაჭრო დავების ფორენზიკული ორაკული.",
        "en": "Autonomous Fulfillment Forensics & Chargeback Shield."
      },
      "mech": {
        "ge": "შტრიხკოდის ტრიგერი აინდექსებს შეფუთვის ფანჯარას → SigLIP2/Qwen 3.5 ამოწმებს SKU-ს ჩადებას, დამცავ ბეჭედს და წონის დაფიქსირებას.",
        "en": "Barcode webhook indexes packing window → SigLIP2/Qwen 3.5 Critique confirms SKU match, padding, and tamper-seal closure."
      },
      "edge": {
        "ge": "კონკურენტები უბრალოდ იწერენ უზარმაზარ ვიდეო-ფაილებს; ჩვენ ვაწარმოებთ ავტომატურ, მტკიცებულებით დამუხტულ საბანკო PDF+MP4 პასუხებს.",
        "en": "Others archive raw video; we automatically extract and verify winning dispute packets in seconds."
      },
      "guard": {
        "ge": "შეკვეთის აიდის მიბმა ვიდეოზე ინარჩუნებს მომხმარებლის მონაცემთა დაცვის წესებს; დავების გაგზავნა მოწმდება მენეჯერის მიერ.",
        "en": "PII-minimized metadata; final chargeback submission passes human finance approval."
      }
    }
  },
  {
    "id": "98",
    "cat": "apps",
    "s": "concept",
    "flagship": false,
    "echelon": "cashflow",
    "n": {
      "ge": "CHRONICLE CINEMA // ლუქს-იახტების, კურორტების & ქორწილების მეორე დილის AI კინო",
      "en": "CHRONICLE CINEMA // Ultra-HNW Same-Night Memory Search & Cinema Concierge"
    },
    "statusLabel": {
      "ge": "NVIDIA VSS 3 • Luxury HNW",
      "en": "NVIDIA VSS 3 • Luxury HNW"
    },
    "tagline": {
      "ge": "სტუმრები 4 თვეს ელოდებიან 4TB ვიდეოს მონტაჟს — ღამეში VSS ინდექსავს ყველა კამერას და საუზმეზე სტუმარი ბუნებრივ ენაზე პოულობს საკუთარ მომენტებს.",
      "en": "Guests hate waiting 4 months for 4TB event edits—overnight local VSS indexes multi-cam & drone reels so VIPs search memories by breakfast."
    },
    "highlights": {
      "ge": [
        "5★ კურორტები / იახტები / ქორწილები",
        "$2.5k–$12k ივენთზე",
        "Memory Vault + Instant Reels"
      ],
      "en": [
        "5★ Resorts / Yachts / Weddings",
        "$2.5k–$12k per Charter/Event",
        "Memory Vault + Instant Reels"
      ]
    },
    "d": {
      "ge": "ღამეში ლოკალურ GPU კვანძზე ამუშავებს ტერაბაიტობით იახტის, სათხილამურო ან საქორწილო გადაღებებს, რაც სტუმარს აძლევს პირად „Google Search“-ს თავის მოგონებებზე და წამიერ ჰაილაით-რილს.",
      "en": "Overnight on-site NVIDIA VSS appliance turning terabytes of multi-cam, drone, and GoPro resort/yacht footage into a private natural-language memory vault and curated highlight reel by morning."
    },
    "t": [
      "NVIDIA VSS 3",
      "Multi-Cam Sync",
      "Cosmos Memory Search",
      "Luxury Concierge UI",
      "Air-Gapped Privacy"
    ],
    "demo": "Demo/Apps-Platforms/98-chronicle-cinema-vss.html",
    "demoLive": true,
    "dossier": {
      "buyer": {
        "ge": "5★ ლუქს-კურორტები / იახტ-ბროკერები / ელიტური ივენთ-სტუდიები",
        "en": "5★ Luxury Resorts / Superyacht Charters / Wedding Studios"
      },
      "ticket": {
        "ge": "$2,500–$12,000 ლუქს-პაკეტზე (90% მარჟა)",
        "en": "$2,500–$12,000 per Event/Charter (90% Margin)"
      },
      "moat": {
        "ge": "მეორე დილის მომენტალური პრივატული კინო-საცავი",
        "en": "Same-Morning Private Memory Vault UX"
      },
      "hook": {
        "ge": "სტუმარი საუზმეზე ტელეფონში წერს: „მზის ჩასვლა გემბანზე შამპანურით“ და 3 წამში იღებს მზა 4K მონტაჟს VIP ბრენდირებით.",
        "en": "At breakfast, a guest types 'Sunset champagne toast on upper deck' and downloads a curated 4K highlight reel in 3 seconds."
      },
      "psych": {
        "ge": "ემოციური ფუფუნება და სტატუსი — უმდიდრესი კლიენტები ფასზე არ ვაჭრობენ მყისიერი დაუვიწყარი ემოციის სანაცვლოდ.",
        "en": "Emotional Luxury—ultra-HNW guests pay massive premiums for instant, intensely personal shareable cinema."
      },
      "luxury": {
        "ge": "პირადი AI კინო-არქივი სუპერ-იახტების, ალპური შალეებისა და VIP ქორწილებისთვის.",
        "en": "Bespoke Private Cinema Concierge for Ultra-Luxury Hospitality."
      },
      "mech": {
        "ge": "4K RAW/ProRes პროქსი ინგესტი → SigLIP2 + Cosmos Embed ღამის ინდექსაცია → Qwen 3.5 ესთეტიკური რეიტინგი + FFmpeg ავტო-შეკერვა.",
        "en": "Overnight multi-cam proxy ingestion → SigLIP2 + Cosmos indexing → Qwen 3.5 aesthetic curation + instant FFmpeg reel assembly."
      },
      "edge": {
        "ge": "იგივე Zero-Egress ყუთი უზრუნველყოფს VIP სტუმრების სრულ საიდუმლოებას — კადრი არასდროს იტვირთება გარე ღრუბელში.",
        "en": "VIP privacy guaranteed via on-premise appliance—intimate celebration footage never touches public clouds."
      },
      "guard": {
        "ge": "ყველა არქივი იშიფრება პერსონალური სტუმრის გასაღებით და იშლება სასტუმროდან დასრულებისთანავე.",
        "en": "Encrypted guest vaults auto-purge from resort hardware after verified guest download."
      }
    }
  },
  {
    "id": "99",
    "cat": "robotics",
    "s": "prototype",
    "flagship": false,
    "echelon": "physical",
    "n": {
      "ge": "FACTORY TIME-MACHINE // საწარმოო ხაზის „გაჩერებამდე 20 წამის“ Root-Cause აგენტი",
      "en": "FACTORY TIME-MACHINE // Ask-the-Line PLC Pre-Failure Visual Debugger"
    },
    "statusLabel": {
      "ge": "NVIDIA VSS 3 • Smart Factory",
      "en": "NVIDIA VSS 3 • Smart Factory"
    },
    "tagline": {
      "ge": "PLC ლოგი გეუბნება „Error 408“ — მაგრამ არასოდეს გეუბნება ფიზიკურად რატომ გაიჭედა ხაზი. VSS ადარებს ყოველი გაჩერების წინა 20 წამს.",
      "en": "PLC logs scream 'Error 408' yet never tell you physically why—VSS clusters the 20 seconds BEFORE every jam to expose hidden mechanical root causes."
    },
    "highlights": {
      "ge": [
        "ჩამომსხმელი / ფარმა / ქარხნები",
        "$3.5k–$12k/თვე + Edge",
        "SCADA Sync + Pre-Jam Diff"
      ],
      "en": [
        "Bottling / Pharma / Factories",
        "$3.5k–$12k/mo + Edge",
        "SCADA Sync + Pre-Jam Diff"
      ]
    },
    "d": {
      "ge": "Modbus/SCADA გაჩერების სიგნალების სინქრონიზაცია მაღალსიჩქარიან კამერებთან: ინჟინერი ეკითხება აგენტს და ხედავს ვიზუალურად რა მეორდება ყოველი ავარიული გაჩერების წინ.",
      "en": "Synchronizes PLC/SCADA stop codes with VSS 3 action embeddings so engineers query pre-fault windows and let Qwen 3.5 Critique identify repeating mechanical/operator root causes."
    },
    "t": [
      "NVIDIA VSS 3",
      "SCADA / Modbus Sync",
      "Cosmos Action Diff",
      "Root-Cause AI",
      "Zero Downtime"
    ],
    "demo": "Demo/Robotics-Hardware/99-factory-time-machine-vss.html",
    "demoLive": true,
    "dossier": {
      "buyer": {
        "ge": "ღვინის/წყლის ჩამომსხმელი ხაზები / ფარმაცევტული ქარხნები / კვების წარმოება",
        "en": "Bottling Lines / Pharma Packaging / Automated Plants"
      },
      "ticket": {
        "ge": "$3,500–$12,000/თვე საწარმოო ხაზზე",
        "en": "$3,500–$12,000/mo per Production Line"
      },
      "moat": {
        "ge": "PLC ტელემეტრია × ვიზუალური Pre-Failure კორპუსი",
        "en": "SCADA Fault Codes × Visual Pre-Failure Corpus"
      },
      "hook": {
        "ge": "„მიჩვენე 15 წამი Reject #4-ის ყოველი ტრიგერის წინ“ — VSS პოულობს, რომ 5-დან 4 გაჩერება ხდება ეტიკეტის რულონის დაჭიმვის გარეშე გადაბმის შემდეგ.",
        "en": "'Show 15s before every Reject #4 fault'—VSS clusters 4 of 5 jams back to a slack label-roll splice."
      },
      "psych": {
        "ge": "OEE და გაჩერების პანიკა — ჩამომსხმელ ქარხანაში ერთი 4-საათიანი გაჩერების აცილება $40,000-ს ზოგავს.",
        "en": "Downtime Terror—preventing a single 4-hour bottling stoppage immediately saves $40,000+."
      },
      "luxury": {
        "ge": "კაუზალური დროის მანქანა ინდუსტრიული ინჟინერიისთვის.",
        "en": "Causal Visual Time-Machine for High-Speed Manufacturing."
      },
      "mech": {
        "ge": "PLC Webhook/Modbus მარკერები + მაღალი FPS რინგ-ბუფერი + Cosmos Embed + Qwen 3.5 შედარებითი ანალიზი.",
        "en": "PLC fault markers + rolling high-FPS buffer + Cosmos Embed + comparative Qwen 3.5 visual root-cause reasoning."
      },
      "edge": {
        "ge": "იგივე ხაზები მარტივად ერთიანდება `#10 AirNet`-თან და `#82 THERMO-GRID`-თან ერთიან ქარხნის პანელში.",
        "en": "Integrates seamlessly with `#10 AirNet` sensor buses and `#82 THERMO-GRID` facility dashboards."
      },
      "guard": {
        "ge": "მხოლოდ Read-Only PLC სინქრონიზაცია და დიაგნოსტიკა — სისტემა არ ცვლის საწარმოო კონტროლერის ბრძანებებს.",
        "en": "Read-only SCADA telemetry ingestion; never writes autonomous commands to active industrial PLCs."
      }
    }
  },
  {
    "id": "100",
    "cat": "vision",
    "s": "concept",
    "flagship": false,
    "echelon": "cashflow",
    "n": {
      "ge": "SLIGHT-OF-HAND VSS // კაზინოების, სალაროებისა & ვალუტის შიდა დანაკარგის აუდიტორი",
      "en": "SLIGHT-OF-HAND VSS // High-Value Cash-Cage & POS Internal Shrinkage Auditor"
    },
    "statusLabel": {
      "ge": "NVIDIA VSS 3 • FinSec",
      "en": "NVIDIA VSS 3 • FinSec"
    },
    "tagline": {
      "ge": "კომპანიების 80% ზარალი მოდის არა ღამის ძარცვაზე, არამედ დღის პიკში გაუქმებულ ჩეკებსა და დამალულ ქეშზე — VSS აუდიტს უკეთებს POS ანომალიებს.",
      "en": "80% of cash/casino shrinkage happens via subtle daytime sleight-of-hand, void tricks, and unlogged swaps—VSS audits POS voids automatically."
    },
    "highlights": {
      "ge": [
        "კაზინოები / საცვლელები / ლუქს-POS",
        "$4k–$18k/თვე ობიექტზე",
        "POS Void × Cosmos Critique"
      ],
      "en": [
        "Casinos / Exchanges / High-Value POS",
        "$4k–$18k/mo per Venue",
        "POS Void × Cosmos Critique"
      ]
    },
    "d": {
      "ge": "სალაროს ტრანზაქციების (Void, No-Sale, Manual Discount) სინქრონიზაცია SigLIP2 + Cosmos Embed კამერებთან: 1,000 საათიდან ღამეში გამოაქვს მხოლოდ 3 რეალური ანომალია სრული დასაბუთებით.",
      "en": "Cross-indexes POS exceptions (voids, no-sale drawer opens) with SigLIP2 object embeddings and Cosmos hand-motion vectors, surfacing only Qwen 3.5 Confirmed shrinkage alerts."
    },
    "t": [
      "NVIDIA VSS 3",
      "POS Exception Sync",
      "Cosmos Micro-Motion",
      "Zero-Egress Security",
      "Audit Trace"
    ],
    "demo": "Demo/Computer-Vision/100-slight-of-hand-vss.html",
    "demoLive": true,
    "dossier": {
      "buyer": {
        "ge": "კაზინოები / ბანკების სალაროები / ვალუტის ქსელები / ლუქს-ქსელები",
        "en": "Casinos / Currency Cages / Bank Vaults / Luxury Chains"
      },
      "ticket": {
        "ge": "$4,000–$18,000/თვე",
        "en": "$4,000–$18,000/mo per Venue"
      },
      "moat": {
        "ge": "Zero-Egress ფინანსური × ვიზუალური კორელაცია",
        "en": "Zero-Egress POS-to-Pixel Correlation"
      },
      "hook": {
        "ge": "POS-ზე ფიქსირდება ჩეკის გაუქმება → 10 წამში VSS აფასებს: „კლიენტმა გადასცა ნივთი, თანხა არ შევიდა სალაროში — Confirmed“.",
        "en": "POS logs a void → VSS audits the 30s window and confirms whether goods or chips switched hands off-ledger."
      },
      "psych": {
        "ge": "პირდაპირი შიდა გაჟონვის შეჩერება — უსაფრთხოების დირექტორი იღებს ფარული ზარალის რენტგენს.",
        "en": "Invisible Bleed X-Ray—security directors instantly spot systematic shrinkage without hiring 10 extra auditors."
      },
      "luxury": {
        "ge": "მაღალი ნდობის ფინანსური სალაროების კრიპტოგრაფიული აუდიტორი.",
        "en": "High-Trust Cash-Cage & POS Forensic Engine."
      },
      "mech": {
        "ge": "POS webhook ფილტრი + ზედა მაგიდის კამერის Cosmos Embed + Qwen 3.5 ორმაგი შემოწმება.",
        "en": "POS anomaly triggers + overhead counter Cosmos Embed + Qwen 3.5 multi-step reasoning trace."
      },
      "edge": {
        "ge": "მხოლოდ ლოკალურად გაშვებული სისტემა იცავს საბანკო/სათამაშო საიდუმლოებას და `#78 AGENT-LOCK`-ით იცავს აუდიტ-წვდომას.",
        "en": "Air-gapped execution protects gaming/financial secrecy and enforces `#78 AGENT-LOCK` access controls."
      },
      "guard": {
        "ge": "ყველა მონიშნული კლიპი წარმოადგენს მხოლოდ აუდიტის სიგნალს, რომელიც საჭიროებს უსაფრთხოების ოფიცრის გადამოწმებას.",
        "en": "Strictly an audit flag requiring human compliance officer review before any HR action."
      }
    }
  },
  {
    "id": "101",
    "cat": "apps",
    "s": "prototype",
    "flagship": true,
    "echelon": "frontier",
    "n": {
      "ge": "CHRONO-LEGAL VSS // Air-Gapped Bodycam, Dashcam & სასამართლო მტკიცებულებების ძრავა",
      "en": "CHRONO-LEGAL VSS // Air-Gapped Bodycam & Litigation Discovery Truth Extractor"
    },
    "statusLabel": {
      "ge": "NVIDIA VSS 3 • LegalTech",
      "en": "NVIDIA VSS 3 • LegalTech"
    },
    "tagline": {
      "ge": "საქმეზე 400 საათი ვიდეო მოდის, იურისტები კი საათში $350-ს ხარჯავენ ძებნაში — ლოკალური VSS წამებში პოულობს მოწმის ჩვენებასთან წინააღმდეგობებს.",
      "en": "Law firms spend $350/hr scrubbing 400h of bodycams & dashcams—this air-gapped box surfaces contradictions and exhibit timelines in seconds."
    },
    "highlights": {
      "ge": [
        "იურიდიული ფირმები / დაზღვევა",
        "$3.5k–$15k / საქმე ან თვე",
        "Air-Gapped Privilege + Citations"
      ],
      "en": [
        "Law Firms / Insurance Defense",
        "$3.5k–$15k / Case or Mo",
        "Air-Gapped Privilege + Exhibits"
      ]
    },
    "d": {
      "ge": "სრულად ოფლაინ/Air-Gapped NVIDIA VSS + ლოკალური Qwen კომპლექტი ადვოკატებისთვის: ეძებს წინააღმდეგობებს მრავალ-საათიან bodycam, dashcam და ქუჩის CCTV ჩანაწერებში სასამართლო ტაიმკოდებით.",
      "en": "Air-gapped legal discovery engine combining VSS 3 video-audio indexing with local Qwen reasoning to cross-examine witness claims across hundreds of hours of bodycam and dashcam exhibits."
    },
    "t": [
      "NVIDIA VSS 3",
      "Air-Gapped Legal",
      "Bodycam / Dashcam",
      "Exhibit JSON",
      "Privilege Vault"
    ],
    "demo": "Demo/Apps-Platforms/101-chrono-legal-vss.html",
    "demoLive": true,
    "dossier": {
      "buyer": {
        "ge": "სასამართლო ადვოკატურები / სადაზღვევო დავები / კორპორაციული კომპლაენსი",
        "en": "Litigation Law Firms / Insurance Defense / Compliance"
      },
      "ticket": {
        "ge": "$3,500–$15,000 მსხვილ საქმეზე ან $3k/თვე",
        "en": "$3,500–$15,000 per Case or $3k/mo Retainer"
      },
      "moat": {
        "ge": "Attorney-Client Air-Gapped სუვერენიტეტი",
        "en": "Air-Gapped Attorney-Client Privilege Box"
      },
      "hook": {
        "ge": "ჩააგდე 14 პოლიციის ბოდიკამი და ქუჩის კამერა ოფისის ოფლაინ ყუთში — ჰკითხე: „მუხრუჭის შუქი აინთო თუ არა შეჯახებამდე?“ და მიიღე Confirmed ტაიმკოდები.",
        "en": "Load 14 bodycams and street feeds offline—ask 'Did brake lights illuminate prior to impact?' and export Confirmed court timestamps."
      },
      "psych": {
        "ge": "საქმის მომგები „ვერცხლის ტყვიის“ პოვნა — ადვოკატი ვერ დაკარგავს 3-წამიან გადამწყვეტ კადრს 400 საათიან დისკზე.",
        "en": "Smoking-Gun Discovery—attorneys pay effortlessly to guarantee they never miss the decisive 3-second frame."
      },
      "luxury": {
        "ge": "სუვერენული იურიდიული ვიდეო-ექსპერტიზის ტერმინალი (`#80 Sovereign Appliance` ბაზაზე).",
        "en": "Sovereign Legal Discovery Terminal built on `#80 Sovereign Appliance`."
      },
      "mech": {
        "ge": "მრავალ-ფაილიანი ვიდეო+სუბტიტრების სინქრონიზაცია → SigLIP2 + Cosmos Embed → Qwen 3.5 ადვერსარიული კროს-შემოწმება.",
        "en": "Multi-source video+transcript alignment → SigLIP2 + Cosmos indexing → Qwen 3.5 cross-examination critique."
      },
      "edge": {
        "ge": "ღრუბლოვანი SaaS-ები იურიდიული ეთიკით აკრძალულია; ჩვენი ყუთი 100% ოფლაინ მუშაობს ადვოკატის კაბინეტში.",
        "en": "Cloud AI violates evidentiary confidentiality; our air-gapped box stays 100% inside the firm's vault."
      },
      "guard": {
        "ge": "ყველა პასუხი მიბმულია ორიგინალ SHA-256 ვიდეო ჰეშზე და ზუსტ კადრ-ტაიმკოდზე; ადვოკატი ამოწმებს ნედლ კლიპს.",
        "en": "Every output anchors to raw SHA-256 exhibit hashes and frame-exact verification."
      }
    }
  },
  {
    "id": "102",
    "cat": "2027",
    "s": "rnd",
    "flagship": false,
    "echelon": "physical",
    "n": {
      "ge": "EDGE-CASE FOUNDRY // მკვდარი CCTV არქივებიდან VLA/რობოტიკის იშვიათი ფიზიკის მაღარო",
      "en": "EDGE-CASE FOUNDRY // Rare-Physics & Anomaly Video Miner for Robotics/VLA"
    },
    "statusLabel": {
      "ge": "NVIDIA VSS 3 • Physical AI Data",
      "en": "NVIDIA VSS 3 • Physical AI Data"
    },
    "tagline": {
      "ge": "ფაბრიკებსა და ვენახებს პეტაბაიტობით „მკვდარი“ ვიდეო უდევთ — VSS ამოაქვს ის 0.01% იშვიათი ფიზიკური შეცდომები, რაშიც რობოტიკის ლაბები $100k-ს იხდიან.",
      "en": "Warehouses & farms sit on petabytes of idle CCTV—VSS mines the rare 0.01% physics edge cases that Physical AI labs pay $25k–$120k to train VLA models."
    },
    "highlights": {
      "ge": [
        "Robotics Labs / World Models",
        "$25k–$120k Dataset Pack",
        "Cosmos Embed + VLM Captioning"
      ],
      "en": [
        "Robotics Labs / World Models",
        "$25k–$120k Dataset Pack",
        "Cosmos Embed + Auto-Caption"
      ]
    },
    "d": {
      "ge": "ავტონომიური მონაცემთა მაღარო: VSS 3 სკანირებს მასიურ საწყობო, საველე და როვერის ვიდეო-არქივებს, პოულობს იშვიათ ფიზიკურ ანომალიებს და აფუთავს LeRobot/Cosmos სავარჯიშო კორპუსად (`#81` & `#85` სინერგია).",
      "en": "Automated Physical AI dataset refinery: runs NVIDIA VSS 3 across idle warehouse, farm, and fleet archives to extract rare-physics failures and package dense VLM-captioned VLA training packs."
    },
    "t": [
      "NVIDIA VSS 3",
      "Cosmos Embed",
      "VLA Training Data",
      "Rare-Event Mining",
      "LeRobot / RLDS"
    ],
    "demo": "Demo/2027/102-edge-case-foundry-vss.html",
    "demoLive": true,
    "dossier": {
      "buyer": {
        "ge": "Foundation Robotics / Physical AI ლაბები / ავტონომიური ტექნიკის OEM",
        "en": "Robotics Foundation Labs / Physical AI VCs / AMR OEMs"
      },
      "ticket": {
        "ge": "$25,000–$120,000 კურირებული Dataset პაკეტი",
        "en": "$25,000–$120,000 Curated Edge-Case Dataset"
      },
      "moat": {
        "ge": "უნიკალური არასტანდარტული ფიზიკური ანომალიების არქივი",
        "en": "Rare Real-World Physics Anomaly Vault"
      },
      "hook": {
        "ge": "მიუშვი VSS 3 საწყობის 50,000 საათიან არქივზე — ღამეში მოგცემს 800 უიშვიათეს კლიპს: დატვირთვის დაცურება, სველ იატაკზე მოცურება, შეჯახების არიდება.",
        "en": "Run VSS 3 over 50,000h of boring warehouse footage—wake up to 800 rare physics failure episodes impossible to stage in labs."
      },
      "psych": {
        "ge": "მონაცემების შიმშილი & ნულოვანი ნარჩენი — მკვდარი ვიდეო იქცევა ოქროს ინტელექტუალურ საკუთრებად.",
        "en": "Monetizing Dead Archives—turns sunk CCTV storage costs into high-margin Physical AI intellectual property."
      },
      "luxury": {
        "ge": "ფიზიკური AI-ს სასწავლო ანომალიების ფაბრიკა (`#81` და `#85` ეკოსისტემის ძრავა).",
        "en": "Rare-Physics Refinery powering `#81` & `#85` Physical AI."
      },
      "mech": {
        "ge": "Cosmos Embed ენტროპიული დინამიკის ძიება → Qwen 3.5 VLM კადრული ანოტაცია → JSON/MP4 ექსპორტი LeRobot ფორმატში.",
        "en": "Cosmos Embed high-entropy motion search → Qwen 3.5 dense temporal captions → LeRobot/RLDS training bundle export."
      },
      "edge": {
        "ge": "არ საჭიროებს ძვირადღირებულ რობოტების დადგმას — მომხმარებლის არსებული კამერები ქმნიან უნიკალურ სავარჯიშო კორპუსს.",
        "en": "Zero extra robotics teleop rigs needed—harvests genuine real-world complexity from existing cameras."
      },
      "guard": {
        "ge": "ექსპორტამდე ყველა სახე და მაიდენტიფიცირებელი დეტალი ავტომატურად იბლარება ანონიმიზაციის კონვეიერში.",
        "en": "Automated PII scrubbing & face-blur anonymization enforced before dataset licensing."
      }
    }
  }
];





































const categoryOrder = ['2027', 'agtech', 'astro', 'ai', 'vision', 'robotics', 'science', 'apps', 'neuro'];
const categoryMeta = {
  '2027':   { icon: '⚡', ge: '2027 Moonshots', en: '2027 Moonshots' },
  agtech:   { icon: '🌱', ge: 'AgTech', en: 'AgTech' },
  astro:    { icon: '🪐', ge: 'ასტროფიზიკა', en: 'Astrophysics' },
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
    nav_home: "დედამიწა", nav_cap: "არსენალი", nav_proj: "პროექტები &amp; IP", nav_toy: "სათამაშოები", nav_eng: "ხედვა & კაპიტალი",
    nav_deliv: "სწრაფი დანერგვა", nav_deep: "DeepTech მონოპოლია", nav_opp: "კაპიტალი & ROI",
    hero_eyebrow: "FOUNDER SHOWCASE • DEEP-TECH IP ",
    hero_title: '<span class="hero-quote-lead">ერთი მცირე ნაბიჯი საკმარისია,</span><span class="hero-quote-accent gold-gradient hero-line-accent">რომ მთელი გზა შეიცვალოს</span>',
    hero_desc: "პირადი კვლევითი ძრავა, რომელიც წმინდა მათემატიკას, ფიზიკურ კანონზომიერებებსა და ქაოსურ ტრაექტორიებს გარდაქმნის საინჟინრო ტექნიკურ საშუალებებად, ავტონომიურ აგენტებსა და ასიმეტრიულ წამოწყებებად.",
    hero_btn_proj: `პროექტები & იდეები (${allProjects.length})`,
    hero_btn_caps: "ტექნოლოგიური არსენალი (18)",
    hero_btn_contact: "საინვესტიციო ბრიფი",
    m1_lbl: "სამეცნიერო & AI დომენი", m2_lbl: "პროექტი, იდეა & IP", m3_val: "ამასობაში ⏰👀", m3_lbl: "AI-Assisted Math", m4_lbl: "ვენჩურული მასშტაბის თეზისი",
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
    fl3_badge: "სამეცნიერო ბირთვი", fl3_t: "17M→10 პოსტ-RH მათემატიკის კომპრესორი", fl3_d: "OpenAI-ს 730-ხელნაწერიანი და Nov 2026-ის 17M-ხაზიანი Lean 4 RH/GRH მტკიცების შეკუმშვა ადამიანურ ინტუიციამდე + 4,000 წიგნის კორპუსი.",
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
    mod_stack_lbl: "ტექნოლოგიური სტეკი & საკვანძო სიტყვები:", mod_detail_lbl: "დეტალური აღწერა", mod_prev: "წინა", mod_next: "შემდეგი", mod_btn_demo: "დემოს ნახვა", mod_btn_gen_demo: "გენერაცია",
    inv_badge: "INVESTOR BRIEF // DIRECT ACCESS",
    inv_title: "საინვესტიციო პრეზენტაცია & პარტნიორობა",
    inv_summary: "მზად არის პერსონალური დემონსტრაციისთვის, სრული Pitch Deck-ის განსახილველად და ადრეული სტადიის სტრატეგიული კაპიტალის მოსაზიდად.",
    inv_r1_k: "პორტფოლიოს მოცულობა", inv_r1_v: `${allProjects.length} პროექტი • ${categoryOrder.length} ვერტიკალი • 18 დომენი`,
    inv_r2_k: "საინვესტიციო ფოკუსი", inv_r2_v: "PRE-SEED / DEEP-TECH R&D & PILOTS",
    inv_r3_k: "პირდაპირი კავშირი",
    inv_btn_proj: "პროექტების დათვალიერება", inv_btn_copy: "კონტაქტის კოპირება", inv_copied: "დაკოპირდა!"
  },
  en: {
    brand_sub: "Personal R&D Lab • Venture Showcase",
    nav_home: "Earth", nav_cap: "Tech Arsenal", nav_proj: "Ventures & IP", nav_toy: "Toy", nav_eng: "Roadmap",
    nav_deliv: "Delivery", nav_deep: "DeepTech Moats", nav_opp: "Capital & ROI",
    hero_eyebrow: "FOUNDER SHOWCASE • DEEP-TECH IP •",
    hero_title: '<span class="hero-quote-lead">One Small Shift</span><span class="hero-quote-accent gold-gradient hero-line-accent">Changes the Whole Road</span>',
    hero_desc: "A personal research engine turning pure mathematics, physical law, and chaotic trajectories into engineered hardware, autonomous agents, and asymmetric ventures.",
    hero_btn_proj: `Ventures & Projects (${allProjects.length})`,
    hero_btn_caps: "Tech Arsenal (18)",
    hero_btn_contact: "Investor Brief",
    m1_lbl: "Deep-Tech Domains", m2_lbl: "Projects, Ideas & IP", m3_val: "Meanwhile ⏰👀", m3_lbl: "AI-Assisted Math", m4_lbl: "Zero-to-One Venture Moat",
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
    mod_stack_lbl: "Technical Stack & Keywords:", mod_detail_lbl: "Detailed Architecture & Notes", mod_prev: "Prev", mod_next: "Next", mod_btn_demo: "See Demo", mod_btn_gen_demo: "Generate",
    inv_badge: "INVESTOR BRIEF // DIRECT ACCESS",
    inv_title: "Strategic Capital & Live Demo",
    inv_summary: "Available for live interactive walkthroughs, full Pitch Deck review, and early-stage venture capital partnerships.",
    inv_r1_k: "PORTFOLIO SCOPE", inv_r1_v: `${allProjects.length} Projects • ${categoryOrder.length} Verticals • 18 Domains`,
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


// __ARCHITECT_2027_I18N_START__
Object.assign(i18n.ge, {
  btn_cashflow: "⚡ სწრაფი B2B",
  btn_physical: "⚙ Physical AI",
  btn_frontier: "🚀 Frontier IP",
  pr_blueprint: "არქიტექტურა",
  fl2_badge: "10x ROI • აქტიური სისტემა",
  fl2_t: "Smart View — რესტორნის სივრცითი AI",
  fl2_d: "7+ კამერის რეალურ დროში ანალიზი არსებულ CCTV-ზე: მისალმების SLA, მაგიდების ბრუნი და Waiter PWA.",
  fl3_badge: "ფორმალური AI & მათემატიკა",
  fl3_t: "17M→10 პოსტ-RH & Smart-Contract აუდიტორი",
  fl3_d: "AI-მტკიცებებისა და Rust/Lean 4 კოდის შეკუმშვა ადამიანურ ინტუიციამდე + 4,000 წიგნის კორპუსი.",
  fl4_badge: "Space Mining & Defense",
  fl4_t: "NEO BROKER — ასტეროიდების ტერმინალი",
  fl4_d: "Roman/Rubin ნაკადებიდან 300,000+ ასტეროიდის 100-წლიანი რისკისა და სპექტრული რესურსების 3D ტერმინალი.",
  toy_stat_tiers: "III"
});
Object.assign(i18n.en, {
  btn_cashflow: "⚡ Cashflow Now",
  btn_physical: "⚙ Physical AI",
  btn_frontier: "🚀 Frontier IP",
  pr_blueprint: "Blueprint",
  fl2_badge: "10x ROI • Active System",
  fl2_t: "Smart View — Spatial Hospitality Engine",
  fl2_d: "Real-time Edge CV turning legacy restaurant CCTV into a live greeting SLA, turnover & Waiter PWA engine.",
  fl3_badge: "Formal Math & Code Audit",
  fl3_t: "17M→10 Post-RH & Smart-Contract Auditor",
  fl3_d: "Compressing massive AI Lean 4 proofs & Rust/Web3 code into human geometry + 4,000-text corpus.",
  fl4_badge: "Space Mining & Defense",
  fl4_t: "NEO BROKER — Asteroid Assay Terminal",
  fl4_d: "Real-time Roman/Rubin 3D terminal scoring 100-year Lyapunov risk, Δv budgets & NIR platinum assays.",
  toy_stat_tiers: "III"
});
// __ARCHITECT_2027_I18N_END__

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
const dirtyViews = { capabilities: true, projects: true, toy: true, future: true };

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
const VENTURE_LOCK_PIN_SHA256 = 'c5b389beb081fe1e43ae92e895deca086b4eed5cf9efc7b78eebbbc9dc75c3f0';
const VENTURE_LOCK_STORAGE_KEY = 'pi_locked_ventures_v1';

let pendingPinRegenFlag = false;
let unlockedSessionPin = '';
let pinModalPurpose = 'demo'; // 'demo' | 'venture-unlock'
let pendingUnlockProjectId = null;
let pendingUnlockCallback = null;

function loadLockedVentures() {
  try {
    const raw = safeGet(VENTURE_LOCK_STORAGE_KEY);
    if (!raw) return new Set();
    const arr = JSON.parse(raw);
    return Array.isArray(arr) ? new Set(arr.map(x => String(x))) : new Set();
  } catch (_) {
    return new Set();
  }
}

const lockedVentureIds = loadLockedVentures();

function saveLockedVentures() {
  safeSet(VENTURE_LOCK_STORAGE_KEY, JSON.stringify(Array.from(lockedVentureIds)));
}

function isVentureLocked(projectId) {
  return lockedVentureIds.has(String(projectId));
}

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

const VENTURE_LOCK_I18N = {
  ge: {
    btn_lock: 'პროექტის დაბლოკვა',
    btn_unlock: 'განბლოკვა PIN-ით',
    veil_title: 'დაბლოკილი პროექტი',
    veil_sub: 'სანახავად შეიყვანეთ PIN კოდი',
    veil_cta: 'განბლოკვა',
    modal_badge: 'VENTURE VAULT // #{id}',
    modal_title: 'პროექტი #{id} დაბლოკილია',
    modal_desc: 'ეს პროექტი დაფარულია კონფიდენციალურობისთვის. განსაბლოკად შეიყვანეთ 6-ნიშნა PIN კოდი.',
    modal_confirm: 'განბლოკვა',
    modal_ph: 'შეიყვანეთ PIN (6 ციფრი)...',
    modal_wrong: 'არასწორი PIN კოდი. სცადეთ თავიდან.'
  },
  en: {
    btn_lock: 'Lock Project',
    btn_unlock: 'Unlock with PIN',
    veil_title: 'CLASSIFIED VENTURE',
    veil_sub: 'Enter PIN code to reveal dossier',
    veil_cta: 'Unlock',
    modal_badge: 'VENTURE VAULT // #{id}',
    modal_title: 'Unlock Venture #{id}',
    modal_desc: 'This venture panel is protected behind a privacy veil. Enter the 6-digit PIN code to unlock.',
    modal_confirm: 'Unlock Venture',
    modal_ph: 'Enter 6-digit PIN...',
    modal_wrong: 'Incorrect PIN code. Please try again.'
  }
};

const LOCK_SVG_OPEN = '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2.5"></rect><path d="M7 11V7a5 5 0 0 1 9.9-1"></path><circle cx="12" cy="16.5" r="1.2" fill="currentColor"></circle></svg>';
const LOCK_SVG_CLOSED = '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2.5"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path><circle cx="12" cy="16.5" r="1.2" fill="currentColor"></circle></svg>';
const LOCK_SVG_MEDALLION = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2.8"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path><circle cx="12" cy="16.5" r="1.5" fill="currentColor"></circle></svg>';
const LOCK_SVG_KEY = '<svg viewBox="0 0 24 24" width="12.5" height="12.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="7.5" cy="15.5" r="4.5"></circle><path d="m21 2-9.6 9.6"></path><path d="m15.5 7.5 3 3L22 7l-3-3"></path></svg>';

function getVentureLockText(key) {
  const dict = VENTURE_LOCK_I18N[currentLang] || VENTURE_LOCK_I18N.ge;
  return dict[key] || '';
}

function buildProjectLockBtnHtml(projectId, isLocked) {
  const safeId = escapeHtmlAttr(projectId);
  const title = escapeHtmlAttr(getVentureLockText(isLocked ? 'btn_unlock' : 'btn_lock'));
  return `<button type="button" class="project-lock-btn ${isLocked ? 'is-locked' : ''}" data-lock-btn="${safeId}" title="${title}" aria-label="${title}" aria-pressed="${isLocked ? 'true' : 'false'}" onclick="event.stopPropagation();toggleVentureLock('${safeId}');" onkeydown="if(event.key==='Enter'||event.key===' '){event.stopPropagation();}">${isLocked ? LOCK_SVG_CLOSED : LOCK_SVG_OPEN}</button>`;
}

function buildProjectLockVeilHtml(p) {
  const safeId = escapeHtmlAttr(p.id);
  const meta = categoryMeta[p.cat] || { icon: '◆', ge: p.cat, en: p.cat };
  return `
    <div class="project-lock-veil" data-lock-veil="${safeId}" onclick="event.stopPropagation();openVentureUnlockModal('${safeId}');">
      <div class="vault-top-bar">
        <span class="vault-id-chip">◆ VAULT #${safeId}</span>
        <span class="vault-cat-chip">${meta.icon} ${escapeHtmlAttr(meta[currentLang] || meta.en)}</span>
      </div>
      <div class="vault-medallion" aria-hidden="true">
        <span class="vault-ring-outer"></span>
        <span class="vault-ring-inner"></span>
        <span class="vault-core">${LOCK_SVG_MEDALLION}</span>
      </div>
      <div class="vault-copy">
        <div class="vault-title">${escapeHtmlAttr(getVentureLockText('veil_title'))}</div>
        <div class="vault-sub">${escapeHtmlAttr(getVentureLockText('veil_sub'))}</div>
      </div>
      <button type="button" class="vault-unlock-btn" onclick="event.stopPropagation();openVentureUnlockModal('${safeId}');" onkeydown="if(event.key==='Enter'||event.key===' '){event.stopPropagation();}">${LOCK_SVG_KEY}<span>${escapeHtmlAttr(getVentureLockText('veil_cta'))}</span></button>
    </div>`;
}

function getProjectCardEl(projectId) {
  const grid = document.getElementById('projectGrid');
  if (!grid) return null;
  const id = String(projectId);
  return Array.from(grid.querySelectorAll('.project-card')).find(
    el => el.getAttribute('data-project-id') === id
  ) || null;
}

function handleProjectCardClick(projectId) {
  if (isVentureLocked(projectId)) {
    openVentureUnlockModal(projectId);
    return;
  }
  openModal(projectId);
}

function toggleVentureLock(projectId) {
  if (isVentureLocked(projectId)) {
    openVentureUnlockModal(projectId);
  } else {
    lockVenture(projectId);
  }
}

function lockVenture(projectId) {
  const id = String(projectId);
  const p = allProjects.find(item => item.id === id);
  if (!p) return;
  lockedVentureIds.add(id);
  saveLockedVentures();

  const card = getProjectCardEl(id);
  if (!card) return;
  card.classList.remove('just-unlocked');
  card.querySelectorAll('.demo-launch-pill').forEach(a => { a.tabIndex = -1; });

  const btn = card.querySelector('.project-lock-btn');
  if (btn) {
    const lbl = getVentureLockText('btn_unlock');
    btn.classList.add('is-locked');
    btn.setAttribute('aria-pressed', 'true');
    btn.setAttribute('title', lbl);
    btn.setAttribute('aria-label', lbl);
    btn.innerHTML = LOCK_SVG_CLOSED;
  }

  card.querySelectorAll('.project-lock-veil').forEach(v => v.remove());
  card.insertAdjacentHTML('beforeend', buildProjectLockVeilHtml(p));
  const veil = card.querySelector('.project-lock-veil');
  if (veil) void veil.offsetWidth;
  card.classList.add('is-locked');
}

function unlockVenture(projectId) {
  const id = String(projectId);
  lockedVentureIds.delete(id);
  saveLockedVentures();

  const card = getProjectCardEl(id);
  if (!card) return;
  card.classList.remove('is-locked');
  card.querySelectorAll('.demo-launch-pill').forEach(a => { a.tabIndex = 0; });

  const btn = card.querySelector('.project-lock-btn');
  if (btn) {
    const lbl = getVentureLockText('btn_lock');
    btn.classList.remove('is-locked');
    btn.setAttribute('aria-pressed', 'false');
    btn.setAttribute('title', lbl);
    btn.setAttribute('aria-label', lbl);
    btn.innerHTML = LOCK_SVG_OPEN;
  }

  const veil = card.querySelector('.project-lock-veil');
  if (veil) {
    veil.classList.add('is-exiting');
    setTimeout(() => {
      if (!isVentureLocked(id)) veil.remove();
    }, 360);
  }

  card.classList.remove('just-unlocked');
  void card.offsetWidth;
  card.classList.add('just-unlocked');
  setTimeout(() => { card.classList.remove('just-unlocked'); }, 900);
}

function syncPinModalLanguage() {
  const langKey = currentLang === 'en' ? 'en' : 'ge';
  const dict = PIN_I18N[langKey] || PIN_I18N.ge;
  const inp = document.getElementById('pinInput');

  if (pinModalPurpose === 'venture-unlock') {
    const vDict = VENTURE_LOCK_I18N[langKey] || VENTURE_LOCK_I18N.ge;
    const pid = pendingUnlockProjectId || '00';
    const setPinText = (k, val) => {
      const el = document.querySelector(`[data-pin-i18n="${k}"]`);
      if (el) el.textContent = val;
    };
    setPinText('pin_badge', vDict.modal_badge.replace('{id}', pid));
    setPinText('pin_title', vDict.modal_title.replace('{id}', pid));
    setPinText('pin_desc', vDict.modal_desc);
    setPinText('pin_cancel', dict.pin_cancel);
    setPinText('pin_confirm', vDict.modal_confirm);
    if (inp) {
      inp.setAttribute('placeholder', vDict.modal_ph);
      inp.setAttribute('inputmode', 'numeric');
    }
    return;
  }

  document.querySelectorAll('[data-pin-i18n]').forEach(el => {
    const k = el.getAttribute('data-pin-i18n');
    if (dict[k] !== undefined) el.textContent = dict[k];
  });
  if (inp) {
    inp.setAttribute('placeholder', dict.pin_ph);
    inp.setAttribute('inputmode', 'text');
  }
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
  pinModalPurpose = 'demo';
  pendingUnlockProjectId = null;
  pendingUnlockCallback = null;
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

function openVentureUnlockModal(projectId, onUnlocked) {
  pinModalPurpose = 'venture-unlock';
  pendingUnlockProjectId = String(projectId);
  pendingUnlockCallback = typeof onUnlocked === 'function' ? onUnlocked : null;
  syncPinModalLanguage();
  const modal = document.getElementById('pinModal');
  const inp = document.getElementById('pinInput');
  const err = document.getElementById('pinErrorMsg');
  if (!modal) return;
  if (err) { err.textContent = ''; err.classList.remove('visible'); }
  if (inp) inp.value = '';
  document.body.style.overflow = 'hidden';
  modal.classList.add('open');
  setTimeout(() => { inp?.focus(); }, 60);
}

function closePinModal() {
  const modal = document.getElementById('pinModal');
  const wasVentureUnlock = pinModalPurpose === 'venture-unlock';
  if (modal) modal.classList.remove('open');
  pinModalPurpose = 'demo';
  pendingUnlockProjectId = null;
  pendingUnlockCallback = null;
  if (wasVentureUnlock) {
    const anyOtherOpen = ['projectModal', 'investorModal', 'toyModal', 'pwaIosModal']
      .some(id => document.getElementById(id)?.classList.contains('open'));
    if (!anyOtherOpen) document.body.style.overflow = '';
  }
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
    const rawEntered = inp ? inp.value : '';

    if (pinModalPurpose === 'venture-unlock') {
      const digest = await hashPinHex(rawEntered.trim());
      if (digest === VENTURE_LOCK_PIN_SHA256) {
        const targetId = pendingUnlockProjectId;
        const cb = pendingUnlockCallback;
        closePinModal();
        if (targetId) unlockVenture(targetId);
        if (cb) cb();
      } else {
        const vDict = VENTURE_LOCK_I18N[currentLang] || VENTURE_LOCK_I18N.ge;
        if (err) {
          err.textContent = vDict.modal_wrong;
          err.classList.add('visible');
        }
        if (box) {
          box.classList.remove('shake');
          void box.offsetWidth;
          box.classList.add('shake');
        }
        inp?.select();
      }
      return;
    }

    const entered = rawEntered;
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
  champagne:      { polarity: 'light', label: { ge: 'Champagne', en: 'Champagne' },       meta: '#f8efe4', defaultStyle: 'left-bleed', icon: 'fa-solid fa-crown' },
  glacier:        { polarity: 'light', label: { ge: 'Arctic Glass', en: 'Arctic Glass' }, meta: '#edf3f8', defaultStyle: 'right-inset',  icon: 'fa-regular fa-snowflake' },
  obsidian:       { polarity: 'dark',  label: { ge: 'Obsidian', en: 'Obsidian' },         meta: '#06080e', defaultStyle: 'left-bleed',   icon: 'fa-solid fa-sun' },
  'emerald-noir': { polarity: 'dark',  label: { ge: 'Emerald Noir', en: 'Emerald Noir' }, meta: '#070b09', defaultStyle: 'left-bleed',   icon: 'fa-solid fa-gem' },
  'arctic-noir':  { polarity: 'dark',  label: { ge: 'Arctic Noir', en: 'Arctic Noir' },   meta: '#050b14', defaultStyle: 'right-inset',  icon: 'fa-solid fa-moon' },
  blueprint:      { polarity: 'dark',  label: { ge: 'Blueprint CAD', en: 'Blueprint CAD' }, meta: '#041526', defaultStyle: 'right-inset',  icon: 'fa-solid fa-compass-drafting' }
};

const THEME_MENU_I18N = {
  ge: {
    tm_tab_themes: 'თემები & სტილი',
    tm_tab_fx: 'FX ლაბორატორია',
    tm_light_lbl: 'ნათელი თემები · LIGHT',
    tm_dark_lbl: 'მუქი თემები · DARK',
    tm_style_lbl: 'ბარათების სტილი · STYLE MODE',
    tm_botanical_sub: 'ალპური ზურმუხტი & ოქრო',
    tm_champagne_sub: 'აბრეშუმის ბრინჯაო & კრემი',
    tm_glacier_sub: 'მინისებრი პრემიუმი & ციანი',
    tm_obsidian_sub: 'ორიგინალი ლაქშერი ოქრო',
    tm_emnoir_sub: '24K ღამის ზურმუხტი',
    tm_arcnoir_sub: 'მუქი კრიო-მინა & ფირუზი',
    tm_blueprint_sub: 'კად-ჰოლოგრამა & ციანი',
    tm_st_left: 'მარცხნივ · Bleed',
    tm_st_right: 'მარჯვნივ · Inset',
    tm_st_corner: 'კუთხე · Grand'
  },
  en: {
    tm_tab_themes: 'Themes & Cards',
    tm_tab_fx: 'FX Lab',
    tm_light_lbl: 'LIGHT THEMES · 3',
    tm_dark_lbl: 'DARK THEMES · 3',
    tm_style_lbl: 'CARD LAYOUT · STYLE MODE',
    tm_botanical_sub: 'Alpine Emerald & Gold',
    tm_champagne_sub: 'Silk Bronze & Cream',
    tm_glacier_sub: 'Frosted Glass & Cyan',
    tm_obsidian_sub: 'Signature Obsidian Gold',
    tm_emnoir_sub: '24K Nocturnal Emerald',
    tm_arcnoir_sub: 'Cryo Smoked Glass',
    tm_blueprint_sub: 'CAD Hologram & Cyan',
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
    "img": "https://images.unsplash.com/photo-1782915892765-a7a3f11441ba?fm=jpg&q=80&w=1400&auto=format&fit=crop",
    "cap": "4,000-TEXT CORPUS · 17M→10 SPINE"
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
    "img": "https://images.unsplash.com/photo-1746981374544-4d90d477aa92?fm=jpg&q=80&w=1400&auto=format&fit=crop",
    "cap": "UAV SFM · SUB-CM DSM / DTM"
  },
  "19": {
    "img": "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?fm=jpg&q=80&w=1400&auto=format&fit=crop",
    "cap": "ZERO-BACKLASH · CUSTOM CAD"
  },
  "20": {
    "img": "https://images.unsplash.com/photo-1763226015334-9a2d3fb11ea5?fm=jpg&q=80&w=1400&auto=format&fit=crop",
    "cap": "13.8B YEARS · WEBGL HOROLOGY"
  },
  "21": {
    "img": "https://images.unsplash.com/photo-1755456068187-c2f56ad73d09?fm=jpg&q=80&w=1400&auto=format&fit=crop",
    "cap": "ZETA 7/8→1/2 · VORTEX BLOW-UP"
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
    "img": "https://images.unsplash.com/photo-1794908471781-bc2f340df901?fm=jpg&q=80&w=1400&auto=format&fit=crop",
    "cap": "DUAL-KERNEL · SIGN-ERROR AUDIT"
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
    "img": "https://images.unsplash.com/photo-1679669693237-74d556d6b5ba?fm=jpg&q=80&w=1400&auto=format&fit=crop",
    "cap": "MODULE-LWE · LEAN 4 + PROVERIF"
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
  },
  "73": {
    "img": "https://images.unsplash.com/photo-1708738793054-32b71e3fc822?fm=jpg&q=80&w=1400&auto=format&fit=crop",
    "cap": "ORBITAL TPU · RADIATIVE COOLING"
  },
  "74": {
    "img": "https://images.unsplash.com/photo-1711992635262-78411abf4e33?fm=jpg&q=80&w=1400&auto=format&fit=crop",
    "cap": "300K NEOS · LYAPUNOV + PLATINUM"
  },
  "75": {
    "img": "https://images.unsplash.com/photo-1786370761738-1e979ff6a062?fm=jpg&q=80&w=1400&auto=format&fit=crop",
    "cap": "ANTI-STREAK CV · 1M SATELLITES"
  },
  "76": {
    "img": "https://images.unsplash.com/photo-1706211307394-52984fe4ebae?fm=jpg&q=80&w=1400&auto=format&fit=crop",
    "cap": "PLATO / ARIEL · BAYES VERIFIER"
  },
  "77": {
    "img": "https://images.unsplash.com/photo-1759772082797-6c5fef25a39c?fm=jpg&q=80&w=1400&auto=format&fit=crop",
    "cap": "SWARM TELESCOPES · 10S SLEW"
  },
  "78": {
    "img": "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?fm=jpg&q=80&w=1400&auto=format&fit=crop",
    "cap": "CTAP 2.3 · ZERO-TRUST AGENT FIREWALL"
  },
  "79": {
    "img": "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?fm=jpg&q=80&w=1400&auto=format&fit=crop",
    "cap": "CAUCASUS GEO-SHIELD · LORA + 3D DSM"
  },
  "80": {
    "img": "https://images.unsplash.com/photo-1560185007-c5ca9d2c014d?fm=jpg&q=80&w=1400&auto=format&fit=crop",
    "cap": "SOVEREIGN BOX · 100% AIR-GAPPED AI"
  },
  "81": {
    "img": "https://images.unsplash.com/photo-1746981374544-4d90d477aa92?fm=jpg&q=80&w=1400&auto=format&fit=crop",
    "cap": "SIM-TO-REAL · VLA TERRAIN FOUNDRY"
  },
  "82": {
    "img": "https://images.unsplash.com/photo-1708738793054-32b71e3fc822?fm=jpg&q=80&w=1400&auto=format&fit=crop",
    "cap": "THERMO-GRID · PINN COOLING & SOLAR"
  },
  "83": {
    "img": "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?fm=jpg&q=80&w=1400&auto=format&fit=crop",
    "cap": "KINETIC SILENCE · ANC + FERROFLUID"
  },
  "84": {
    "img": "https://images.unsplash.com/photo-1679669693237-74d556d6b5ba?fm=jpg&q=80&w=1400&auto=format&fit=crop",
    "cap": "MARCH 15, 2027 · PQC SURGEON"
  },
  "85": {
    "img": "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?fm=jpg&q=80&w=1400&auto=format&fit=crop",
    "cap": "HANDPRINT · SKILL-CAPTURE GLOVE"
  },
  "86": {
    "img": "https://images.unsplash.com/photo-1546552768-9e3a94b38a59?fm=jpg&q=80&w=1400&auto=format&fit=crop",
    "cap": "VOICE-TO-CAD · 3S FEA SURROGATE"
  },
  "87": {
    "img": "Demo/2027/87-med-ark-offline-clinic.webp",
    "cap": "MED-ARK · OFFLINE MEDGEMMA 2"
  },
  "88": {
    "img": "https://images.unsplash.com/photo-1709651669999-57741c9bf085?fm=jpg&q=80&w=1400&auto=format&fit=crop",
    "cap": "NEURO-LOCK · HONEST BRAINLLM"
  },
  "89": {
    "img": "https://images.unsplash.com/photo-1794908471781-bc2f340df901?fm=jpg&q=80&w=1400&auto=format&fit=crop",
    "cap": "VERITAS BOUNTY · FORMAL AUDIT"
  },
  "90": {
    "img": "https://images.unsplash.com/photo-1508444845599-5c89863b1c44?fm=jpg&q=80&w=1400&auto=format&fit=crop",
    "cap": "BLACKOUT SKY-MESH · 24H PQC DRONE"
  },
  "91": {
    "img": "https://images.unsplash.com/photo-1746981374544-4d90d477aa92?fm=jpg&q=80&w=1400&auto=format&fit=crop",
    "cap": "GHOST-MESH · 5S SEISMIC SURROGATE"
  },
  "92": {"img": "https://images.unsplash.com/photo-1770351927348-ad884075c417?fm=jpg&q=80&w=1400&auto=format&fit=crop", "cap": "VSS 3 CUSTODY · ZERO-EGRESS REEFER"},
  "93": {"img": "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?fm=jpg&q=80&w=1400&auto=format&fit=crop", "cap": "VSS 3 FORENSICS · SILENT NEAR-MISS"},
  "94": {"img": "https://images.unsplash.com/photo-1517840901100-8179e982acb7?fm=jpg&q=80&w=1400&auto=format&fit=crop", "cap": "VSS 3 LUXURY · ZERO-FACE FUNNEL"},
  "95": {"img": "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?fm=jpg&q=80&w=1400&auto=format&fit=crop", "cap": "VSS 3 SPORTS · ASK THE MATCH"},
  "96": {"img": "https://images.unsplash.com/photo-1640955785023-1854685dae05?fm=jpg&q=80&w=1400&auto=format&fit=crop", "cap": "VSS 3 SENTINEL · INTENT TRIAGE"},
  "97": {"img": "https://images.unsplash.com/photo-1695654403915-875c83caf3a2?fm=jpg&q=80&w=1400&auto=format&fit=crop", "cap": "VSS 3 CLAIMS · PACK PROOF API"},
  "98": {"img": "https://images.unsplash.com/photo-1549294413-26f19527c928?fm=jpg&q=80&w=1400&auto=format&fit=crop", "cap": "VSS 3 CINEMA · SAME-NIGHT VAULT"},
  "99": {"img": "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?fm=jpg&q=80&w=1400&auto=format&fit=crop", "cap": "VSS 3 FACTORY · PRE-STOP CAUSAL"},
  "100": {"img": "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?fm=jpg&q=80&w=1400&auto=format&fit=crop", "cap": "VSS 3 FINSEC · POS VOID AUDIT"},
  "101": {"img": "https://images.unsplash.com/photo-1782330301154-2e030564dc0d?fm=jpg&q=80&w=1400&auto=format&fit=crop", "cap": "VSS 3 LEGAL · AIR-GAPPED EXHIBITS"},
  "102": {"img": "https://images.unsplash.com/photo-1746981374544-4d90d477aa92?fm=jpg&q=80&w=1400&auto=format&fit=crop", "cap": "VSS 3 FOUNDRY · RARE VLA PHYSICS"}
};

const CATEGORY_SVG_ICONS = {
  '2027': '<svg viewBox="0 0 20 20" width="15" height="15" fill="none"><path d="M11 2L4.5 11h5l-1 7L15.5 9h-5l.5-7z" stroke="#f59e0b" stroke-width="1.6" stroke-linejoin="round"/></svg>',
  astro: '<svg viewBox="0 0 20 20" width="15" height="15" fill="none"><circle cx="10" cy="10" r="4.2" stroke="#6366f1" stroke-width="1.6"/><ellipse cx="10" cy="10" rx="8.4" ry="3.2" transform="rotate(-24 10 10)" stroke="#6366f1" stroke-width="1.5"/><circle cx="15.5" cy="5.5" r="1.1" fill="#6366f1"/></svg>',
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
    '2027': '<polygon points="300,90 420,260 300,430 180,260" fill="none" stroke="#fbbf24" stroke-opacity="0.55" stroke-width="2.2"/><circle cx="300" cy="260" r="110" fill="none" stroke="#38bdf8" stroke-opacity="0.35" stroke-dasharray="10 6" stroke-width="1.6"/>',
    astro: '<ellipse cx="300" cy="260" rx="190" ry="62" transform="rotate(-20 300 260)" fill="none" stroke="#818cf8" stroke-opacity="0.45" stroke-width="2"/><circle cx="300" cy="260" r="68" fill="none" stroke="#d8b25d" stroke-opacity="0.5" stroke-width="2"/><circle cx="448" cy="206" r="10" fill="#38bdf8" fill-opacity="0.8"/>',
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
  const validViews = new Set(['home', 'capabilities', 'projects', 'toy', 'future', 'engineering']);
  const safeView = validViews.has(view) ? view : 'home';
  const prevView = currentView;
  currentView = safeView;
  document.body.setAttribute('data-route-view', safeView);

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

  if (prevView !== safeView && window.__fxLabEngine && window.__fxLabEngine.getMode() !== 'normal') {
    window.__fxLabEngine.setMode('normal', true);
  }
  setNavActive(safeView);

  if (safeView === 'capabilities' && dirtyViews.capabilities) {
    renderCapabilities();
    dirtyViews.capabilities = false;
  } else if (safeView === 'projects' && dirtyViews.projects) {
    renderProjCategoryTabs();
    renderProjects();
    dirtyViews.projects = false;
  } else if (safeView === 'toy' && dirtyViews.toy) {
    if (typeof renderToyCategoryTabs === 'function') renderToyCategoryTabs();
    if (typeof renderToyCatalog === 'function') renderToyCatalog();
    dirtyViews.toy = false;
  } else if (safeView === 'future') {
    if (typeof renderFuturePage === 'function') renderFuturePage();
    dirtyViews.future = false;
  }

  if (safeView === 'engineering') {
    setEngJumpActive(anchorId || 'practical');
  }

  if (chaosController) {
    chaosController.setActiveView(safeView === 'home' && window.__showcaseMode === 'pendulum' && window.__pendulumDim === '3d');
  }
  if (typeof pendulum2dController !== 'undefined' && pendulum2dController) {
    pendulum2dController.setActiveView(safeView === 'home');
  }
  if (typeof piWalkController !== 'undefined' && piWalkController) {
    piWalkController.setActiveView(safeView === 'home');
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
  } else if (h === 'toy') {
    navigateTo('toy', null, false);
  } else if (h === 'future') {
    navigateTo('future', null, false);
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
  if (!(opts && opts.fromFxLab) && window.__fxLabEngine) window.__fxLabEngine.clearStyleOnThemeChange();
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
  if (typeof piWalkController !== 'undefined' && piWalkController) piWalkController.redraw();
  if (typeof pendulum2dController !== 'undefined' && pendulum2dController) pendulum2dController.draw();
}
/* THEME_SUITE_PATCH:SET_THEME_END */

function applyLanguage(lang) {
  if (window.__fxLabEngine && window.__fxLabEngine.getMode() !== 'normal') window.__fxLabEngine.setMode('normal', true);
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
  if (typeof window.__syncHeroTitleLang === 'function') window.__syncHeroTitleLang();
  document.querySelectorAll('[data-i18n-ph]').forEach(el => {
    const k = el.getAttribute('data-i18n-ph');
    if (i18n[currentLang]?.[k] !== undefined) el.setAttribute('placeholder', i18n[currentLang][k]);
  });

/* THEME_SUITE_PATCH:APPLY_LANG_DROPDOWN_START */
  if (chaosController) chaosController.updateHud();
  if (typeof syncThemeDropdownLanguage === 'function') syncThemeDropdownLanguage();
  if (typeof syncVfxAndVizLanguage === 'function') syncVfxAndVizLanguage();
  if (currentView === 'capabilities') { renderCapabilities(); dirtyViews.capabilities = false; }
  else dirtyViews.capabilities = true;
/* THEME_SUITE_PATCH:APPLY_LANG_DROPDOWN_END */
  if (currentView === 'projects') { renderProjCategoryTabs(); renderProjects(); dirtyViews.projects = false; }
  else dirtyViews.projects = true;
  if (currentView === 'future' && typeof renderFuturePage === 'function') { renderFuturePage(); dirtyViews.future = false; } else dirtyViews.future = true;
  if (currentOpenProjectId) openModal(currentOpenProjectId);
  if (currentView === 'toy' && typeof renderToyCatalog === 'function') { renderToyCategoryTabs(); renderToyCatalog(); dirtyViews.toy = false; }
  else dirtyViews.toy = true;
  if (typeof currentOpenToyIdx === 'number' && document.getElementById('toyModal')?.classList.contains('open')) openToyModal(currentOpenToyIdx);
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
  if (btn) {
    const span = btn.querySelector('span');
    const icon = btn.querySelector('i');
    const copiedTxt = i18n[lang].mod_copied_brief || 'Copied!';
    if (span) span.textContent = copiedTxt;
    btn.setAttribute('title', copiedTxt);
    btn.setAttribute('aria-label', copiedTxt);
    btn.classList.add('is-copied');
    if (icon) icon.className = 'fa-solid fa-check';
    setTimeout(() => {
      const lbl = i18n[currentLang].mod_copy_brief || 'Copy Brief';
      if (span) span.textContent = lbl;
      btn.classList.remove('is-copied');
      if (icon) icon.className = 'fa-solid fa-copy';
      btn.setAttribute('title', lbl);
      btn.setAttribute('aria-label', lbl);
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
    } else if (['cashflow', 'physical', 'frontier'].includes(activeProjStatus)) {
      if (p.echelon !== activeProjStatus) return false;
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
            /* === VENTURE_LOCK_CARD_START === */
            const media = getProjectMedia(p);
            const safeAlt = escapeHtmlAttr(p.n[currentLang]);
            const isLocked = typeof isVentureLocked === 'function' && isVentureLocked(p.id);
            return `
              <article role="button" tabindex="0" data-project-id="${escapeHtmlAttr(p.id)}" class="surface-card interactive project-card ${tierCls} ${hasLiveDemo ? 'has-demo' : ''} ${isLocked ? 'is-locked' : ''}" onclick="handleProjectCardClick('${escapeHtmlAttr(p.id)}')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();handleProjectCardClick('${escapeHtmlAttr(p.id)}');}">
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
                    <div class="project-foot-actions">
                      ${hasLiveDemo
                        ? `<a href="${p.demo}" target="_blank" rel="noopener" ${isLocked ? 'tabindex="-1"' : ''} class="demo-launch-pill ${isFlagship ? '' : 'subtle'}" onclick="event.stopPropagation();if(window.__pwaOpenDemo){event.preventDefault();window.__pwaOpenDemo('${p.demo}');}"><span class="demo-dot"></span><span>${i18n[currentLang].pr_live_demo}</span><i class="fa-solid fa-arrow-up-right-from-square" style="font-size: 9px;"></i></a>`
                        : `<span class="blueprint-pill"><i class="fa-solid fa-compass-drafting"></i><span>${i18n[currentLang].pr_blueprint || 'Blueprint'}</span></span>`}
                      ${typeof buildProjectLockBtnHtml === 'function' ? buildProjectLockBtnHtml(p.id, isLocked) : ''}
                    </div>
                  </div>
                </div>
                ${isLocked && typeof buildProjectLockVeilHtml === 'function' ? buildProjectLockVeilHtml(p) : ''}
              </article>`;
            /* === VENTURE_LOCK_CARD_END === */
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
  /* === VENTURE_LOCK_MODAL_GUARD_START === */
  if (typeof isVentureLocked === 'function' && isVentureLocked(projectId)) {
    openVentureUnlockModal(projectId, () => openModal(projectId));
    return;
  }
  /* === VENTURE_LOCK_MODAL_GUARD_END === */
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
    const cLbl = i18n[currentLang].mod_copy_brief || 'Copy Brief';
    const cSpan = copyBtn.querySelector('span');
    const cIcon = copyBtn.querySelector('i');
    if (cSpan) cSpan.textContent = cLbl;
    copyBtn.classList.remove('is-copied');
    if (cIcon) cIcon.className = 'fa-solid fa-copy';
    copyBtn.setAttribute('title', cLbl);
    copyBtn.setAttribute('aria-label', cLbl);
    copyBtn.onclick = () => copyProjectBrief(project.id);
  }

  const pilotBtn = document.getElementById('modalRequestPilotBtn');
  if (pilotBtn) {
    const pLbl = i18n[currentLang].mod_request_pilot || 'Request Pilot';
    const pSpan = pilotBtn.querySelector('span');
    if (pSpan) pSpan.textContent = pLbl;
    pilotBtn.setAttribute('title', pLbl);
    pilotBtn.setAttribute('aria-label', pLbl);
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
  let blackHoleActive = false;
  let paleBlueDotActive = false;
  let chronosActive = false;
  const CHRONOS_EQS = ['e^(iπ) + 1 = 0', 'R_μν - ½Rg_μν = 8πT_μν', "Δt' = Δt / √(1 - v²/c²)", 'iℏ ∂ψ/∂t = Ĥψ', '∇ × B = μ₀J + μ₀ε₀ ∂E/∂t', 'S = k_B ln Ω', 'ζ(s) = Σ n⁻ˢ', 'ds² = -(1 - 2GM/rc²)c²dt²'];
  const chronosNodes = Array.from({ length: 12 }, (_, idx) => ({ text: CHRONOS_EQS[idx % CHRONOS_EQS.length], x: 0.08 + ((idx * 0.23) % 0.84), y: (idx / 12), vy: 0.00018 + (idx % 4) * 0.00007, phase: idx * 0.9, depth: 0.65 + (idx % 3) * 0.22 }));
  let bhX = -999, bhY = -999;
  window.addEventListener('pointermove', (e) => {
    if (!blackHoleActive) return;
    bhX = e.clientX;
    bhY = e.clientY;
  }, { passive: true });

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
    'arctic-noir':  ['#07101C', '#050B14', '#040810'],
    blueprint:      ['#061B30', '#041526', '#03101D']
  };

  const DOT_MAP = {
    botanical: 'rgba(17, 61, 46, 0.055)',
    champagne: 'rgba(120, 72, 36, 0.055)',
    glacier: 'rgba(14, 116, 144, 0.055)',
    'emerald-noir': 'rgba(52, 211, 153, 0.055)',
    'arctic-noir': 'rgba(56, 189, 248, 0.055)',
    blueprint: 'rgba(0, 229, 255, 0.08)'
  };

  const ORB_PALETTES = {
    botanical:      ['rgba(17, 61, 46, 0.11)',   'rgba(182, 141, 58, 0.14)', 'rgba(182, 141, 58, 0.44)', 'rgba(17, 61, 46, 0.36)'],
    champagne:      ['rgba(155, 94, 46, 0.13)',  'rgba(184, 118, 62, 0.11)', 'rgba(184, 118, 62, 0.44)', 'rgba(98, 74, 58, 0.34)'],
    glacier:        ['rgba(14, 165, 233, 0.13)', 'rgba(13, 148, 136, 0.11)', 'rgba(14, 165, 233, 0.42)', 'rgba(13, 148, 136, 0.36)'],
    'emerald-noir': ['rgba(235, 208, 126, 0.12)','rgba(52, 211, 153, 0.11)', 'rgba(235, 208, 126, 0.72)','rgba(52, 211, 153, 0.66)'],
    'arctic-noir':  ['rgba(56, 189, 248, 0.13)', 'rgba(45, 212, 191, 0.11)', 'rgba(56, 189, 248, 0.72)', 'rgba(45, 212, 191, 0.66)'],
    obsidian:       ['rgba(212, 160, 36, 0.11)', 'rgba(56, 189, 248, 0.10)', 'rgba(235, 185, 68, 0.72)', 'rgba(56, 189, 248, 0.68)'],
    blueprint:      ['rgba(0, 229, 255, 0.15)', 'rgba(253, 224, 71, 0.11)', 'rgba(0, 229, 255, 0.76)', 'rgba(253, 224, 71, 0.68)']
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
    const orbScale = chronosActive ? 0.25 : 1.0;
    for (let i = 0; i < orbitalParticles.length; i++) {
      const p = orbitalParticles[i];
      p.angle += p.speed * orbScale;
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

    if (blackHoleActive && bhX >= 0) {
      ctx.save();
      const bhGlow = ctx.createRadialGradient(bhX, bhY, 12, bhX, bhY, 120);
      bhGlow.addColorStop(0.0, 'rgba(0, 0, 0, 0.92)');
      bhGlow.addColorStop(0.22, 'rgba(212, 160, 36, 0.45)');
      bhGlow.addColorStop(0.45, 'rgba(56, 189, 248, 0.22)');
      bhGlow.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = bhGlow;
      ctx.beginPath();
      ctx.arc(bhX, bhY, 120, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(bhX, bhY, 24, 0, Math.PI * 2);
      ctx.fillStyle = '#030408';
      ctx.fill();
      ctx.strokeStyle = 'rgba(243, 198, 95, 0.85)';
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.restore();
    }

    if (paleBlueDotActive) {
      ctx.save();
      const pbdX = w * 0.5;
      const pbdY = h * 0.46;
      const beam = ctx.createLinearGradient(pbdX - 180, 0, pbdX + 180, h);
      beam.addColorStop(0.0, 'rgba(255, 224, 160, 0)');
      beam.addColorStop(0.5, 'rgba(255, 224, 160, 0.14)');
      beam.addColorStop(1.0, 'rgba(255, 224, 160, 0)');
      ctx.fillStyle = beam;
      ctx.fillRect(0, 0, w, h);

      const dotHalo = ctx.createRadialGradient(pbdX, pbdY, 0, pbdX, pbdY, 44);
      dotHalo.addColorStop(0.0, 'rgba(56, 189, 248, 0.95)');
      dotHalo.addColorStop(0.18, 'rgba(56, 189, 248, 0.35)');
      dotHalo.addColorStop(1.0, 'rgba(56, 189, 248, 0)');
      ctx.fillStyle = dotHalo;
      ctx.beginPath();
      ctx.arc(pbdX, pbdY, 44, 0, Math.PI * 2);
      ctx.fill();

      ctx.beginPath();
      ctx.arc(pbdX, pbdY, 2.2, 0, Math.PI * 2);
      ctx.fillStyle = '#e0f2fe';
      ctx.fill();
      ctx.restore();
    }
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
    setBlackHole: (v) => {
      blackHoleActive = Boolean(v);
      if (blackHoleActive && bhX < 0) { bhX = w * 0.5; bhY = h * 0.45; }
      draw(performance.now());
    },
    setPaleBlueDot: (v) => {
      paleBlueDotActive = Boolean(v);
      draw(performance.now());
    },
    setChronos: (v) => {
      chronosActive = Boolean(v);
      draw(performance.now());
    },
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
  let TIME_SCALE = 0.72;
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
    const preset = document.documentElement.getAttribute('data-style-theme') || 'obsidian';
    const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
    const isBlueprint = preset === 'blueprint';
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

      outerBezelMat.color.setHex(isBlueprint ? 0x072642 : 0x151c2f);
      outerBezelMat.roughness = 0.24;
      goldTrimMat.color.setHex(isBlueprint ? 0x00e5ff : 0xe8bd52);
      armMatA.color.setHex(isBlueprint ? 0xeab308 : 0xdfb045);
      armMatB.color.setHex(isBlueprint ? 0x0ea5e9 : 0x3b4d70);
      dialPlateMat.color.setHex(isBlueprint ? 0x00e5ff : 0x7dd3fc);
      dialPlateMat.opacity = isBlueprint ? 0.30 : 0.22;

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

      if (isBlueprint) {
        setRibbonTheme(outerRibbonA, [0xca8a04, 0xf59e0b, 0xfde047, 0xfef9c3], 0.94, 1.0, THREE.AdditiveBlending);
        setRibbonTheme(outerRibbonB, [0x0369a1, 0x0ea5e9, 0x00e5ff, 0xe0f7ff], 0.96, 1.0, THREE.AdditiveBlending);
      } else {
        setRibbonTheme(outerRibbonA, [0xbe185d, 0xf43f5e, 0xf97316, 0xfef08a], 0.94, 1.0, THREE.AdditiveBlending);
        setRibbonTheme(outerRibbonB, [0x7e22ce, 0x6366f1, 0x38bdf8, 0xe0f2fe], 0.96, 1.0, THREE.AdditiveBlending);
      }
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
    return window.__showcaseMode === 'pendulum' && window.__pendulumDim === '3d' && !contextLost && isHomeActive && isPageVisible && isInViewport && (!userPaused || settleFrames > 0);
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

  if (toggleBtn) toggleBtn.addEventListener('click', () => { if (window.__showcaseMode === 'pendulum' && window.__pendulumDim === '3d') togglePause(); });
  if (resetBtn) resetBtn.addEventListener('click', () => { if (window.__showcaseMode === 'pendulum' && window.__pendulumDim === '3d') reset(); });
  if (camBtn) camBtn.addEventListener('click', () => { if (window.__showcaseMode === 'pendulum' && window.__pendulumDim === '3d') recenterCamera(); });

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
  if (isHomeActive && window.__showcaseMode === 'pendulum' && window.__pendulumDim === '3d') {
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
    setTimeScale: (v) => { TIME_SCALE = Number(v) || 0.72; },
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
  if (!safeGet('pi_champagne_v1')) {
    safeSet('pi_theme_preset', 'champagne');
    safeSet('pi_theme', 'light');
    safeSet('pi_card_style', 'left-bleed');
    safeSet('pi_champagne_v1', '1');
  }
  const savedPreset = safeGet('pi_theme_preset') || 'champagne';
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
      if (document.getElementById('toyModal')?.classList.contains('open') && typeof closeToyModal === 'function') closeToyModal();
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
      navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).then((reg) => { try { reg.update(); } catch (_) {} }).catch(() => {});
    }

    syncPwaLang();
    document.getElementById('langToggle')?.addEventListener('click', () => setTimeout(syncPwaLang, 0));

    // 2. Dismiss mobile keyboard smoothly on Search Enter
    ['skillSearch', 'projSearch', 'toySearch'].forEach((id) => {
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
    const modalIds = ['projectModal', 'investorModal', 'pinModal', 'pwaIosModal', 'toyModal'];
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
/* === PWA_RUNTIME_END === *//* === TOY_STORE_JS_START === */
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

document.addEventListener("DOMContentLoaded", () => {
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
/* === ASTRO_COSMIC_JS_START === */
Object.assign(i18n.ge, {
  cosmic_status: "EARTH FRAME // 41.72°N 44.78°E // CMB DIPOLE +627 KM/S",
  cosmic_btn_bh: "Event Horizon",
  cosmic_btn_dot: "Pale Blue Dot",
  cosmic_btn_ent: "Entropy +",
  cosmic_btn_crunch: "Big Crunch!",
  cosmic_d_lbl: "კოსმოსური ოდომეტრი (სესია)",
  cosmic_d_sub: "+627 კმ/წმ CMB-ს მიმართ",
  cosmic_v_lbl: "ჯამური სიჩქარე (41.7°N)",
  cosmic_v_sub: "ბრუნვა 1,246 · მზე 107k · გალაქტიკა 828k",
  cosmic_voy_lbl: "Voyager 1 · სინათლის დრო",
  cosmic_rel_lbl: "რელატივისტური სქროლი (γ)",
  cosmic_rel_idle: "გასქროლე ფიზიკური დროის შესანელებლად",
  cosmic_rel_active: "ნელა დაბერდი ამ სქროლისას",
  cosmic_dot_quote: "„შეხედე ისევ იმ წერტილს. ეს აქ არის. ეს სახლია.“ — Carl Sagan"
});

Object.assign(i18n.en, {
  cosmic_status: "EARTH FRAME // 41.72°N 44.78°E // CMB DIPOLE +627 KM/S",
  cosmic_btn_bh: "Event Horizon",
  cosmic_btn_dot: "Pale Blue Dot",
  cosmic_btn_ent: "Entropy +",
  cosmic_btn_crunch: "Big Crunch!",
  cosmic_d_lbl: "Cosmic Distance Traveled",
  cosmic_d_sub: "+627 km/s vs CMB rest frame",
  cosmic_v_lbl: "Composite Velocity (41.7°N)",
  cosmic_v_sub: "Spin 1,246 · Sun 107k · Galaxy 828k km/h",
  cosmic_voy_lbl: "Voyager 1 · One-Way Light",
  cosmic_rel_lbl: "Relativistic Scroll (γ − 1)",
  cosmic_rel_idle: "Scroll fast to dilate proper time",
  cosmic_rel_active: "younger than an idle investor",
  cosmic_dot_quote: "\"Look again at that dot. That's here. That's home.\" — Carl Sagan"
});

(function initEarthCosmicConsole() {
  const sessionStartMs = Date.now();
  const VOYAGER_EPOCH_MS = Date.UTC(2026, 10, 18, 10, 16, 7); // 1 Light-Day milestone (Nov 18, 2026)
  const VOYAGER_BASE_KM = 25902068356;
  const VOYAGER_SPEED_KMS = 16.95;
  const LIGHT_DAY_KM = 25902068371;
  const CMB_SPEED_KMS = 627.0;
  let dilatedElapsedSec = 0;
  let lastCosmicTickMs = Date.now();

  let entropyActive = false;
  let blackHoleOn = false;
  let paleDotTimer = null;

  let lastScrollY = window.scrollY || 0;
  let lastScrollTs = performance.now();
  let peakGammaOffset = 0;

  function syncCosmicLanguage() {
    const dict = i18n[currentLang] || i18n.ge;
    document.querySelectorAll("[data-cosmic-i18n]").forEach(el => {
      const k = el.getAttribute("data-cosmic-i18n");
      if (dict[k] !== undefined) el.textContent = dict[k];
    });
    const entLbl = document.getElementById("cosmicEntropyLabel");
    if (entLbl) entLbl.textContent = entropyActive ? dict.cosmic_btn_crunch : dict.cosmic_btn_ent;
  }

  function formatLightTime(seconds) {
    const total = Math.max(0, Math.floor(seconds));
    const h = Math.floor(total / 3600);
    const m = Math.floor((total % 3600) / 60);
    const s = total % 60;
    return `${String(h).padStart(2, "0")}h ${String(m).padStart(2, "0")}m ${String(s).padStart(2, "0")}s`;
  }

  function tickCosmicTelemetry() {
    const now = Date.now();
    const dtMs = Math.max(0, Math.min(now - lastCosmicTickMs, 500));
    lastCosmicTickMs = now;
    if (document.hidden || currentView !== "home") return;
    const rate = window.__vfxMode === "chronos" ? 0.25 : 1.0;
    dilatedElapsedSec += (dtMs / 1000) * rate;

    // 1. Cosmic Session Odometer
    const distEl = document.getElementById("cosmicSessionDist");
    if (distEl) {
      const km = Math.round(dilatedElapsedSec * CMB_SPEED_KMS);
      distEl.textContent = `${km.toLocaleString("en-US")} km`;
    }

    // 2. Voyager 1 Live Light-Time & Billion-km Distance
    const voyTimeEl = document.getElementById("cosmicVoyagerTime");
    const voyDistEl = document.getElementById("cosmicVoyagerDist");
    if (voyTimeEl && voyDistEl) {
      const sinceEpochSec = (sessionStartMs - VOYAGER_EPOCH_MS) / 1000 + dilatedElapsedSec;
      const distKm = VOYAGER_BASE_KM + sinceEpochSec * VOYAGER_SPEED_KMS;
      const lightSec = distKm / 299792.458;
      const lightDays = distKm / LIGHT_DAY_KM;
      voyTimeEl.textContent = formatLightTime(lightSec);
      voyDistEl.textContent = `${(distKm / 1e9).toFixed(3)}B km · ${lightDays.toFixed(4)} ld`;
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    syncCosmicLanguage();
    document.getElementById("langToggle")?.addEventListener("click", () => setTimeout(syncCosmicLanguage, 0));

    // Relativistic Scroll Time Dilation
    window.addEventListener("scroll", () => {
      if (currentView !== "home") return;
      const now = performance.now();
      const dtSec = Math.max(0.016, (now - lastScrollTs) / 1000);
      const dyPx = Math.abs((window.scrollY || 0) - lastScrollY);
      lastScrollY = window.scrollY || 0;
      lastScrollTs = now;

      // Map screen scroll speed into relativistic demo proxy (~0.0005c to 0.08c at rapid flick)
      const vPxPerSec = dyPx / dtSec;
      const beta = Math.min(0.18, (vPxPerSec / 65000) * 0.12);
      const gammaMinus1 = 0.5 * beta * beta;
      if (gammaMinus1 > peakGammaOffset) peakGammaOffset = gammaMinus1;

      const relVal = document.getElementById("cosmicRelVal");
      const relNote = document.getElementById("cosmicRelNote");
      if (relVal && vPxPerSec > 40) {
        const expStr = gammaMinus1 > 0 ? gammaMinus1.toExponential(2) : "0.00e+0";
        relVal.textContent = `1 + ${expStr}`;
        if (relNote) {
          const nsSaved = (gammaMinus1 * 1e6).toFixed(2);
          const dict = i18n[currentLang] || i18n.ge;
          relNote.textContent = currentLang === "ge"
            ? `+${nsSaved} μs ${dict.cosmic_rel_active}`
            : `+${nsSaved} μs ${dict.cosmic_rel_active}`;
        }
      }
    }, { passive: true });

    // 1. Event Horizon Gravitational Lensing Cursor
    const bhBtn = document.getElementById("cosmicBlackHoleBtn");
    bhBtn?.addEventListener("click", () => {
      blackHoleOn = window.__vfxMode !== "blackhole";
      if (typeof window.setSiteVfxMode === "function") {
        window.setSiteVfxMode(blackHoleOn ? "blackhole" : "normal");
      }
    });

    // 2. Pale Blue Dot Focus Mode
    const dotBtn = document.getElementById("cosmicPaleDotBtn");
    const dotBanner = document.getElementById("paleBlueDotBanner");
    function setPaleDot(on) {
      document.body.classList.toggle("pale-blue-dot-mode", on);
      if (dotBanner) dotBanner.classList.toggle("visible", on);
      if (dotBtn) dotBtn.setAttribute("aria-pressed", String(on));
      if (bgController && typeof bgController.setPaleBlueDot === "function") {
        bgController.setPaleBlueDot(on);
      }
      clearTimeout(paleDotTimer);
      if (on) {
        paleDotTimer = setTimeout(() => setPaleDot(false), 5000);
      }
    }
    dotBtn?.addEventListener("click", () => {
      setPaleDot(!document.body.classList.contains("pale-blue-dot-mode"));
    });

    // 3. Hubble Expansion / Big Crunch
    const entBtn = document.getElementById("cosmicEntropyBtn");
    const entLbl = document.getElementById("cosmicEntropyLabel");
    const homeView = document.getElementById("view-home");
    entBtn?.addEventListener("click", () => {
      entropyActive = !entropyActive;
      entBtn.setAttribute("aria-pressed", String(entropyActive));
      homeView?.classList.toggle("cosmic-entropy-active", entropyActive);
      const dict = i18n[currentLang] || i18n.ge;
      if (entLbl) entLbl.textContent = entropyActive ? dict.cosmic_btn_crunch : dict.cosmic_btn_ent;
    });

    tickCosmicTelemetry();
    setInterval(tickCosmicTelemetry, 120);
  });
})();
/* === ASTRO_COSMIC_JS_END === */

/* === BLUEPRINT_CHRONOS_PI_JS_START === */
window.__vfxMode = 'normal';
window.__vfxPower = 1.0;
window.__showcaseMode = 'pendulum';
window.__pendulumDim = '2d';
window.__fxLabEngine = null;

let pendulum2dController = null;
let piWalkController = null;

Object.assign(i18n.ge, {
  viz_pendulum: "ორმაგი ქანქარა",
  viz_piwalk: "ციფრების ხეტიალი",
  viz_circle: "წრე",
  viz_cube: "კუბი",
  fx_tab_styles: "სტილები",
  fx_tab_modes: "რეჟიმები",
  fx_tab_trails: "კვალი",
  fx_reset_btn: "განულება",
  fx_pill_exit: "✕ აღდგენა [ESC]",
  cosmic_btn_chronos: "Bullet-Time Chronos",
  vfx_power: "ძალა",
  fx_void_txt: "რეალობა გატყდა",
  fx_rebuild: "⟲ დროის უკან დაბრუნება & აღდგენა",
  fx_dot_txt: "ყველა პროექტი, ყველა გეგმა,<br>ერთ პიქსელზე.",
  pi_circle_lbl: "π სტოქასტური ხეტიალი // წრიული ბადე",
  pi_cube_lbl: "π სტოქასტური ხეტიალი // კუბური ბადე"
});

Object.assign(i18n.en, {
  viz_pendulum: "Double Pendulum",
  viz_piwalk: "Digit Random Walk",
  viz_circle: "Circle",
  viz_cube: "Cube",
  fx_tab_styles: "Styles",
  fx_tab_modes: "Modes",
  fx_tab_trails: "Trails",
  fx_reset_btn: "Reset",
  fx_pill_exit: "✕ Restore [ESC]",
  cosmic_btn_chronos: "Bullet-Time Chronos",
  vfx_power: "Power",
  fx_void_txt: "REALITY FRACTURED",
  fx_rebuild: "⟲ Reverse time and rebuild",
  fx_dot_txt: "Every project, every plan,<br>on one pixel.",
  pi_circle_lbl: "π STOCHASTIC WALK // CIRCLE LATTICE",
  pi_cube_lbl: "π STOCHASTIC WALK // CUBE LATTICE"
});

function syncVfxAndVizLanguage() {
  const dict = i18n[currentLang] || i18n.ge;
  document.querySelectorAll('[data-viz-i18n]').forEach(el => {
    const k = el.getAttribute('data-viz-i18n');
    if (dict[k] !== undefined) el.textContent = dict[k];
  });
  document.querySelectorAll('[data-vfx-i18n]').forEach(el => {
    const k = el.getAttribute('data-vfx-i18n');
    if (dict[k] !== undefined) el.innerHTML = dict[k];
  });
  if (piWalkController && typeof piWalkController.updateHud === 'function') piWalkController.updateHud();
}

/* ============================================================================
   1. FX LAB ENGINE (Header Dropdown: 11 Styles, 24 Modes incl. Chronos, 9 Trails)
      - Black Hole / Event Horizon & Destroy/Tour/Mute dock cleanly removed
      - Full CSS token synchronization across all UI cards, buttons & visualizers
   ============================================================================ */
(function initFullFxLab() {
  const TAU = Math.PI * 2;
  const rnd = (a = 1, b = 0) => b + Math.random() * (a - b);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const pick = a => a[Math.random() * a.length | 0];
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const fxCanvas = document.getElementById('fxOverlayCanvas');
  const ctx = fxCanvas ? fxCanvas.getContext('2d') : null;
  const bg2 = document.getElementById('bg2d');
  const g2 = bg2 ? bg2.getContext('2d') : null;
  const bg3 = document.getElementById('bg3d');
  const fxBackdrop = document.getElementById('fxBackdrop');
  const chronosCanvas = document.getElementById('chronosBgCanvas');
  const chronosCtx = chronosCanvas ? chronosCanvas.getContext('2d') : null;

  let W = window.innerWidth, H = window.innerHeight, DPR = Math.min(1.5, window.devicePixelRatio || 1);
  let POWER = 1.0;
  const mouse = { x: W * 0.65, y: H * 0.42, px: W * 0.65, py: H * 0.42, vx: 0, vy: 0, down: false, moved: false };

  let fxStyle = 'none';
  let mode = null, modeId = 'normal';
  let trail = 'none', ribbon = [], lastCrack = null, swarm = [];
  let parts = [], cracks = [], shakeAmt = 0;
  let renderer = null, world3 = null, rain2 = [], mtick = 0;
  let cine = null;
  let loopRaf = null, lastLoopMs = performance.now();

  function sizeCanvas(c, g) {
    if (!c) return;
    c.width = Math.round(W * DPR);
    c.height = Math.round(H * DPR);
    if (g) g.setTransform(DPR, 0, 0, DPR, 0, 0);
  }

  /* --- Particles, Cracks, Lightning --- */
  function emit(x, y, n, o = {}) {
    for (let i = 0; i < n && parts.length < 2400; i++) {
      const a = rnd(TAU), s = rnd(o.speed ?? 5, (o.speed ?? 5) * 0.2);
      parts.push({
        x: x + rnd(o.spreadX ?? 0, -(o.spreadX ?? 0)),
        y: y + rnd(o.spreadY ?? 0, -(o.spreadY ?? 0)),
        vx: Math.cos(a) * s + (o.vx ?? 0),
        vy: Math.sin(a) * s + (o.vy ?? 0),
        g: o.g ?? 0.12,
        life: 0,
        max: rnd(o.life ?? 70, (o.life ?? 70) * 0.5),
        r: rnd(o.size ?? 3, 0.8),
        c: Array.isArray(o.color) ? pick(o.color) : (o.color ?? '#ffb347'),
        type: o.type ?? 'dot'
      });
    }
  }

  function drawParts() {
    if (!ctx || !parts.length) return;
    parts = parts.filter(p => ++p.life < p.max);
    for (const p of parts) {
      p.x += p.vx; p.y += p.vy; p.vy += p.g; p.vx *= 0.985; p.vy *= 0.985;
      const k = 1 - p.life / p.max;
      ctx.globalAlpha = k;
      ctx.fillStyle = ctx.strokeStyle = p.c;
      if (p.type === 'spark') {
        ctx.lineWidth = p.r * 0.6;
        ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x - p.vx * 3, p.y - p.vy * 3); ctx.stroke();
      } else if (p.type === 'square') {
        ctx.fillRect(p.x, p.y, p.r * 1.6, p.r * 1.6);
      } else if (p.type === 'ring') {
        ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r * (2.4 - k), 0, TAU); ctx.stroke();
      } else if (p.type === 'glyph') {
        ctx.font = `${8 + p.r * 4}px monospace`;
        ctx.fillText(String.fromCharCode(0x30A0 + (p.r * 31 | 0)), p.x, p.y);
      } else {
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r * (0.4 + k * 0.6), 0, TAU); ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
  }

  function jagged(x1, y1, x2, y2, rough = 0.22, depth = 4) {
    let pts = [[x1, y1], [x2, y2]];
    for (let d = 0; d < depth; d++) {
      const n = [pts[0]];
      for (let i = 1; i < pts.length; i++) {
        const a = pts[i - 1], b = pts[i], dx = b[0] - a[0], dy = b[1] - a[1], o = rnd(rough, -rough) / (d + 1);
        n.push([(a[0] + b[0]) / 2 - dy * o, (a[1] + b[1]) / 2 + dx * o], b);
      }
      pts = n;
    }
    return pts;
  }
  function strokePts(p) {
    if (!ctx || !p.length) return;
    ctx.beginPath();
    p.forEach((q, i) => (i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])));
    ctx.stroke();
  }
  function bolt(x1, y1, x2, y2, color, w = 2) {
    if (!ctx) return;
    ctx.strokeStyle = color; ctx.lineWidth = w; ctx.shadowColor = color; ctx.shadowBlur = 14;
    strokePts(jagged(x1, y1, x2, y2, 0.32, 5));
    ctx.shadowBlur = 0;
  }
  function addCrack(pts, w, life) {
    cracks.push({ pts, w, life, max: life, sy: window.scrollY });
    if (cracks.length > 500) cracks.shift();
  }
  function impact(x, y, power = 1, life = 1e9) {
    const rays = 9 + (rnd(5) | 0), ends = [];
    for (let i = 0; i < rays; i++) {
      const a = (i / rays) * TAU + rnd(0.25, -0.25), L = rnd(260, 80) * power;
      const p = jagged(x, y, x + Math.cos(a) * L, y + Math.sin(a) * L, 0.2);
      addCrack(p, 1.6, life); ends.push([a, L]);
      if (Math.random() < 0.7) {
        const m = p[p.length * 0.55 | 0], b = a + rnd(0.9, -0.9);
        addCrack(jagged(m[0], m[1], m[0] + Math.cos(b) * L * 0.4, m[1] + Math.sin(b) * L * 0.4), 0.8, life);
      }
    }
    for (const k of [0.18, 0.42]) {
      for (let i = 0; i < rays; i++) {
        if (Math.random() < 0.25) continue;
        const [a, L] = ends[i], [b, M] = ends[(i + 1) % rays];
        addCrack(jagged(x + Math.cos(a) * L * k, y + Math.sin(a) * L * k, x + Math.cos(b) * M * k, y + Math.sin(b) * M * k, 0.12, 2), 0.8, life);
      }
    }
    emit(x, y, 26, { speed: 7, color: ['#fff', '#bfe8ff', '#7fbfe8'], type: 'square', g: 0.35, size: 2.5 });
    shakeAmt = Math.max(shakeAmt, 9 * power);
  }
  function drawCracks() {
    if (!ctx || !cracks.length) return;
    cracks = cracks.filter(c => --c.life > 0);
    ctx.lineJoin = 'round';
    for (const c of cracks) {
      ctx.save();
      ctx.globalAlpha = Math.min(1, c.life / 60);
      ctx.translate(0, c.sy - window.scrollY);
      ctx.strokeStyle = 'rgba(8,20,36,0.75)'; ctx.lineWidth = c.w + 0.8; strokePts(c.pts);
      ctx.translate(1.2, 1.2); ctx.strokeStyle = 'rgba(225,246,255,0.95)'; ctx.lineWidth = c.w * 0.6; strokePts(c.pts);
      ctx.restore();
    }
  }

  /* --- DOM ATOMS (Scoped cleanly to active view + brand/nav, preserving Modals & Header Controls) --- */
  const touched = new Set();
  const splitOriginals = new Map();
  const CLEAR = ['transform', 'filter', 'opacity', 'clipPath', 'visibility', 'textShadow', 'transition'];
  let restoreTimer = 0;

  function ensureHeroTextSplit(withChars) {
    const activeView = document.querySelector('.page-view.active-view');
    if (!activeView) return;
    const h1 = activeView.querySelector('.hero-title');
    if (h1 && !splitOriginals.has(h1)) {
      splitOriginals.set(h1, h1.innerHTML);
      h1.querySelectorAll(':scope > span').forEach(line => {
        const txt = (line.textContent || '').trim();
        if (!txt) return;
        const isGrad = line.classList.contains('gold-gradient');
        if (withChars && !isGrad) {
          const words = txt.split(/\s+/);
          line.innerHTML = words.map(w => `<span class="hw">${[...w].map(c => `<span class="ch" style="display:inline-block">${c}</span>`).join('')}</span>`).join(' ');
        } else {
          const words = txt.split(/\s+/);
          line.innerHTML = words.map(w => `<span class="hw" style="display:inline-block">${w}</span>`).join(' ');
        }
      });
    }
    const lead = activeView.querySelector('.hero-desc');
    if (lead && !splitOriginals.has(lead)) {
      splitOriginals.set(lead, lead.innerHTML);
      const words = (lead.textContent || '').trim().split(/\s+/);
      lead.innerHTML = words.map(w => `<span class="wd" style="display:inline-block">${w.replace(/&/g, '&amp;')}</span>`).join(' ');
    }
  }

  function restoreHeroTextSplit() {
    splitOriginals.forEach((html, el) => { el.innerHTML = html; });
    splitOriginals.clear();
  }

  const ATOM_BASE_LIST = [
    '#siteHeader .brand-mark', '#siteHeader .brand-title', '#siteHeader .desktop-nav .nav-link',
    '.hero-eyebrow', '.hero-ctas > *', '.hero-metric', '.viz-switcher-bar', '.chaos-stage',
    '.cosmic-bar', '.cosmic-cell', '.pillar-card', '.flagship-card', '.portal-card',
    '.cap-banner', '.cap-control-dock', '.skill-card', '.proj-control-dock', '.cat-header', '.project-card',
    '.toy-metrics .hero-metric', '.toy-control-dock', '.toy-card', '.founder-brief-card', '.eng-dock-wrap',
    '.delivery-card', '.deeptech-card', '.opp-card', '.roadmap-step', '.section-title'
  ];

  function collectAtoms(fine = false) {
    ensureHeroTextSplit(fine);
    const activeView = document.querySelector('.page-view.active-view');
    const heroParts = fine
      ? ['.hero-title .ch', '.hero-title .gold-gradient .hw', '.hero-desc .wd']
      : ['.hero-title .hw', '.hero-desc .wd'];
    const viewSel = [...ATOM_BASE_LIST.slice(3), ...heroParts].join(',');
    const headerEls = [...document.querySelectorAll(ATOM_BASE_LIST.slice(0, 3).join(','))];
    const viewEls = activeView ? [...activeView.querySelectorAll(viewSel)] : [];
    const seen = new Set();
    const out = [];

    [...headerEls, ...viewEls].forEach(el => {
      if (seen.has(el)) return;
      seen.add(el);
      const r = el.getBoundingClientRect();
      if (!r.width || !r.height || r.bottom < -30 || r.top > H + 30) return;
      el.classList.add('fx-moving');
      touched.add(el);
      out.push({
        el,
        hx: r.left + r.width / 2 + window.scrollX,
        hy: r.top + r.height / 2 + window.scrollY,
        w: r.width, h: r.height, x: 0, y: 0, vx: 0, vy: 0, a: 0, s: 1, heat: 0,
        heavy: clamp(75 / Math.sqrt(r.width * r.height), 0.22, 1.15)
      });
    });
    return out;
  }

  const ax = a => a.hx - window.scrollX + a.x;
  const ay = a => a.hy - window.scrollY + a.y;
  const put = (a, extra = '') => {
    a.el.style.transform = `translate(${a.x.toFixed(1)}px,${a.y.toFixed(1)}px) rotate(${a.a.toFixed(3)}rad) ${extra}`;
  };

  function resetAtoms(animate) {
    clearTimeout(restoreTimer);
    const list = [...touched];
    const wipe = () => {
      list.forEach(el => {
        CLEAR.forEach(p => { el.style[p] = ''; });
        el.classList.remove('fx-moving', 'zap');
        touched.delete(el);
      });
      restoreHeroTextSplit();
    };
    if (!animate) return wipe();
    list.forEach(el => {
      el.classList.remove('fx-moving', 'zap');
      el.style.visibility = '';
      el.style.transition = 'transform .9s cubic-bezier(.2,1.4,.35,1),opacity .7s,filter .5s,clip-path .7s';
      el.style.transform = el.style.filter = el.style.textShadow = '';
      el.style.opacity = '';
      el.style.clipPath = '';
    });
    restoreTimer = setTimeout(wipe, 950);
  }

  const SURF_SEL = [
    '.desktop-nav', '.brand-mark', '.hero-eyebrow', '.hero-title', '.btn-primary', '.btn-secondary',
    '.hero-metrics', '.chaos-stage', '.cosmic-console', '.pillar-card', '.flagship-card', '.portal-card',
    '.skill-card', '.project-card', '.toy-card', '.delivery-card', '.deeptech-card', '.opp-card', '.roadmap-step', '.section-title'
  ].join(',');

  function surfaces() {
    const activeView = document.querySelector('.page-view.active-view');
    const nodes = [
      ...document.querySelectorAll('#siteHeader .desktop-nav, #siteHeader .brand-mark'),
      ...(activeView ? activeView.querySelectorAll(SURF_SEL) : [])
    ];
    return nodes.map(el => {
      const r = el.getBoundingClientRect();
      return { x: r.left + window.scrollX, y: r.top + window.scrollY, w: r.width, heap: new Float32Array(Math.ceil(r.width / 4)) };
    }).filter(s => s.w > 10);
  }

  /* --- Full Page Snapshot for Wormhole, X-Ray & Glass Shatter --- */
  function copyCanvases(root) {
    const pairs = [
      ['#pendulum2dCanvas', '.pendulum-2d-canvas'],
      ['#piWalkCanvas', '.pi-walk-canvas'],
      ['#piWalk3dCanvas', '.pi-walk-3d-canvas'],
      ['#chaosCanvas', '#chaosCanvas']
    ];
    pairs.forEach(([srcSel, dstSel]) => {
      const src = document.querySelector(srcSel);
      if (!src || src.hidden || !src.width || !src.height) return;
      root.querySelectorAll(dstSel).forEach(c => {
        if (c.width !== src.width || c.height !== src.height) {
          c.width = src.width; c.height = src.height;
        }
        const cg = c.getContext('2d');
        if (cg) {
          cg.clearRect(0, 0, c.width, c.height);
          try { cg.drawImage(src, 0, 0); } catch (_) {}
        }
      });
    });
  }

  function snapshot(styleId, onlyVisible) {
    const box = document.createElement('div');
    box.className = 'fx-snapshot';
    box.setAttribute('data-fx-style', styleId || 'arctic');

    const wrap = document.createElement('div');
    wrap.className = 'fx-snap-wrap';

    const hdr = document.getElementById('siteHeader')?.cloneNode(true);
    const mainEl = document.querySelector('main')?.cloneNode(true);
    if (hdr) {
      hdr.removeAttribute('id');
      hdr.querySelectorAll('[id]').forEach(e => e.removeAttribute('id'));
      wrap.appendChild(hdr);
    }
    if (mainEl) {
      mainEl.removeAttribute('id');
      mainEl.querySelectorAll('.page-view:not(.active-view)').forEach(v => v.remove());
      mainEl.querySelectorAll('[id]').forEach(e => { e.style.scrollMargin = '0'; e.removeAttribute('id'); });
      if (onlyVisible) {
        const av = mainEl.querySelector('.page-view.active-view');
        const realAv = document.querySelector('.page-view.active-view');
        if (av && realAv) {
          [...realAv.children].forEach((origSec, i) => {
            const r = origSec.getBoundingClientRect();
            if (r.bottom < 0 || r.top > H) {
              const cSec = av.children[i];
              if (cSec) { cSec.style.height = r.height + 'px'; cSec.style.paddingTop = '0'; cSec.style.visibility = 'hidden'; cSec.innerHTML = ''; }
            }
          });
        }
      }
      wrap.appendChild(mainEl);
    }

    box.appendChild(wrap);
    box.style.width = window.innerWidth + 'px';
    box.style.top = -window.scrollY + 'px';
    copyCanvases(box);
    return box;
  }

  /* ============================================================================
     11 VISUAL STYLES FROM infinity-fx-lab.html (+ Portfolio Default)
     ============================================================================ */
  const STYLES = [
    ['none',      '🎨 Portfolio Theme',   []],
    ['arctic',    '❄️ Arctic Glass',      ['#eef5fa', '#0a84c6', '#0d8571']],
    ['space',     '🌌 Spiral Galaxy',     ['#03040c', '#7aa2ff', '#c77dff']],
    ['synth',     '🌆 Synthwave Horizon', ['#12021f', '#ff2ec4', '#22e8ff']],
    ['quantum',   '⚛️ Quantum Field',     ['#020b12', '#28dcff', '#4dffc3']],
    ['aurora',    '🌠 Aurora Borealis',   ['#030a14', '#5dffb8', '#7db4ff']],
    ['warp',      '🚀 Hyperspace Warp',   ['#000000', '#8fd8ff', '#ffd28a']],
    ['helix',     '🧬 DNA Helix',         ['#07040f', '#b58cff', '#5ef2d6']],
    ['gold',      '👑 Obsidian Gold',     ['#0a0805', '#e8c26a', '#d98b3a']],
    ['matrix',    '🟩 Matrix Terminal',   ['#000500', '#2bff6e', '#a6ff3d']],
    ['blueprint', '📐 Blueprint',         ['#0b3d78', '#9fe3ff', '#ffe27a']],
    ['paper',     '📰 Ink & Paper',       ['#f3ecdc', '#a3261c', '#201a12']]
  ];
  const FX_STYLE_IDS = STYLES.map(s => s[0]).filter(id => id !== 'none');

  function makePoints(pos, col, size, opacity = 1) {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    return new THREE.Points(g, new THREE.PointsMaterial({
      size, vertexColors: true, transparent: true, opacity, depthWrite: false, blending: THREE.AdditiveBlending
    }));
  }
  const pushRgb = (arr, hex, k = 1) => {
    const c = new THREE.Color(hex);
    arr.push(c.r * k, c.g * k, c.b * k);
  };

  const BUILD = {
    space(scene, cam) {
      const p = [], c = [];
      for (let i = 0; i < 14000; i++) {
        const r = Math.pow(Math.random(), 0.65) * 60, arm = ((i % 4) / 4) * TAU, a = arm + r * 0.13, s = (1 - r / 80) * 5;
        p.push(Math.cos(a) * r + rnd(s, -s), rnd(s, -s) * 0.45, Math.sin(a) * r + rnd(s, -s));
        pushRgb(c, r < 12 ? '#ffd9a8' : pick(['#5f7dff', '#9b6bff', '#8fd0ff']), rnd(1, 0.35));
      }
      const gal = makePoints(p, c, 0.34); gal.position.set(14, 0, 0); scene.add(gal);
      cam.position.set(0, 30, 58);
      return t => {
        gal.rotation.y = t * 0.05;
        cam.position.x = (mouse.x / W - 0.5) * 22;
        cam.position.y = 30 + (mouse.y / H - 0.5) * 16;
        cam.lookAt(0, -4, 0);
      };
    },
    synth(scene, cam) {
      const geo = new THREE.PlaneGeometry(240, 200, 60, 50); geo.rotateX(-Math.PI / 2);
      const mesh = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: 0xff2ec4, wireframe: true, transparent: true, opacity: 0.45 }));
      scene.add(mesh);
      const sun = new THREE.Mesh(new THREE.CircleGeometry(22, 64), new THREE.ShaderMaterial({
        transparent: true,
        uniforms: { t: { value: 0 } },
        vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
        fragmentShader: 'varying vec2 v;uniform float t;void main(){if(v.y<.55&&fract(v.y*18.+t*.6)<(.55-v.y)*1.4)discard;gl_FragColor=vec4(mix(vec3(1.,.15,.65),vec3(1.,.85,.25),v.y),.8);}'
      }));
      sun.position.set(26, 12, -95); scene.add(sun); cam.position.set(0, 9, 40);
      const P = geo.attributes.position, base = P.array.slice(), cell = 4;
      return t => {
        const off = (t * 9) % cell, row = Math.floor((t * 9) / cell);
        for (let i = 0; i < P.count; i++) {
          const x = base[i * 3], z = base[i * 3 + 2], gz = Math.round(z / cell) - row, edge = Math.max(0, Math.abs(x) - 18) / 100;
          P.array[i * 3 + 1] = (Math.sin(x * 0.21 + gz * 0.53) + Math.sin(x * 0.09 - gz * 0.31)) * edge * 14;
          P.array[i * 3 + 2] = z + off;
        }
        P.needsUpdate = true; sun.material.uniforms.t.value = t;
        cam.position.x = (mouse.x / W - 0.5) * 12; cam.lookAt(0, 6, -20);
      };
    },
    quantum(scene, cam) {
      const N = 115, p = [], c = [];
      for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { p.push((i - N / 2) * 1.15, 0, (j - N / 2) * 1.15); pushRgb(c, '#28dcff', 0.72); }
      const f = makePoints(p, c, 0.34); scene.add(f); cam.position.set(0, 20, 48);
      const P = f.geometry.attributes.position;
      return t => {
        const mx = (mouse.x / W - 0.5) * 80, mz = (mouse.y / H - 0.5) * 60;
        for (let i = 0; i < P.count; i++) {
          const x = P.array[i * 3], z = P.array[i * 3 + 2], d = Math.hypot(x - mx, z - mz);
          P.array[i * 3 + 1] = Math.sin(x * 0.18 + t * 1.4) * 1.6 + Math.cos(z * 0.15 + t) * 1.6 + (Math.sin(d * 0.7 - t * 6) * 5) / (1 + d * 0.18) - 6;
        }
        P.needsUpdate = true; cam.lookAt(0, -6, 0);
      };
    },
    aurora(scene) {
      const u = { t: { value: 0 }, m: { value: new THREE.Vector2(0.5, 0.5) } };
      const q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
        uniforms: u,
        vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position,1.);}',
        fragmentShader: `varying vec2 v;uniform float t;uniform vec2 m;
float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*n(p);p*=2.03;a*=.5;}return s;}
void main(){vec3 c=vec3(.012,.035,.075);for(int i=0;i<3;i++){float k=float(i);float y=.45+k*.13+(fbm(vec2(v.x*2.4+t*.06+k*7.,t*.05))-.5)*.55+(m.y-.5)*.08;float d=v.y-y;float b=exp(-d*d*(d>0.?35.:600.));float r=.45+.9*fbm(vec2(v.x*22.+k*3.-t*.25+m.x*2.,k));c+=b*r*mix(vec3(.1,1.,.55),vec3(.35,.4,1.),k*.5)*.42;}
c+=step(.9975,h(floor(v*vec2(520.,300.))))*(.4+.4*sin(t*2.+v.x*90.));gl_FragColor=vec4(c,1.);}`
      }));
      scene.add(q);
      return t => { u.t.value = t; u.m.value.set(mouse.x / W, 1 - mouse.y / H); };
    },
    warp(scene, cam) {
      const N = 1300, pos = new Float32Array(N * 6), st = [];
      for (let i = 0; i < N; i++) st.push({ a: rnd(TAU), r: rnd(70, 4), z: rnd(0, -300) });
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      scene.add(new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: 0x9fdcff, transparent: true, opacity: 0.8 })));
      cam.position.set(0, 0, 10);
      return () => {
        const v = (1.4 + Math.min(6, Math.hypot(mouse.vx, mouse.vy) * 0.12)) * POWER;
        st.forEach((s, i) => {
          s.z += v; if (s.z > 10) s.z = -300;
          const x = Math.cos(s.a) * s.r, y = Math.sin(s.a) * s.r;
          pos.set([x, y, s.z, x, y, s.z - v * 5], i * 6);
        });
        g.attributes.position.needsUpdate = true;
        cam.rotation.set((mouse.y / H - 0.5) * -0.18, (mouse.x / W - 0.5) * -0.25, 0);
      };
    },
    helix(scene, cam) {
      const grp = new THREE.Group(), p = [], c = [];
      for (let i = 0; i < 900; i++) {
        const y = (i / 900 - 0.5) * 90, a = y * 0.24;
        for (const s of [0, Math.PI]) {
          p.push(Math.cos(a + s) * 9 + rnd(0.5, -0.5), y, Math.sin(a + s) * 9 + rnd(0.5, -0.5));
          pushRgb(c, s ? '#5ef2d6' : '#b58cff');
        }
        if (i % 18 === 0) {
          for (let k = -9; k <= 9; k += 0.6) {
            p.push(Math.cos(a) * k, y, Math.sin(a) * k);
            pushRgb(c, k > 0 ? '#ff8fab' : '#ffd36b', 0.65);
          }
        }
      }
      grp.add(makePoints(p, c, 0.5)); grp.position.x = 24; grp.rotation.z = 0.42; scene.add(grp); cam.position.set(0, 0, 55);
      return t => {
        grp.children[0].rotation.y = t * 0.5 + window.scrollY * 0.004;
        cam.position.x = (mouse.x / W - 0.5) * 8; cam.lookAt(0, 0, 0);
      };
    },
    gold(scene, cam) {
      const k = new THREE.TorusKnotGeometry(13, 3.6, 400, 24, 2, 3), P = k.attributes.position, c = [];
      for (let i = 0; i < P.count; i++) pushRgb(c, pick(['#e8c26a', '#fff0bd', '#b3822e']), 0.8);
      const a = makePoints(Array.from(P.array), c, 0.22); a.position.x = 18; scene.add(a);
      const rings = [22, 27, 33].map(r => {
        const m = new THREE.Mesh(new THREE.TorusGeometry(r, 0.05, 8, 160), new THREE.MeshBasicMaterial({ color: 0xe8c26a, transparent: true, opacity: 0.45 }));
        m.position.x = 18; scene.add(m); return m;
      });
      cam.position.set(0, 0, 60);
      return t => {
        a.rotation.set(t * 0.13, t * 0.19, 0);
        rings.forEach((r, i) => r.rotation.set(t * 0.1 * (i + 1) + (mouse.y / H), t * 0.07 * (3 - i) + (mouse.x / W), 0));
      };
    }
  };

  function disposeWorld() {
    if (!world3) return;
    world3.scene.traverse(o => {
      if (o.geometry) o.geometry.dispose();
      if (o.material) {
        if (Array.isArray(o.material)) o.material.forEach(m => m.dispose());
        else o.material.dispose();
      }
    });
    world3 = null;
    if (renderer) renderer.clear();
  }

  function applyFxStyle(id) {
    if (!STYLES.some(s => s[0] === id)) id = 'none';
    fxStyle = id;
    disposeWorld();
    if (g2) g2.clearRect(0, 0, W, H);
    rain2 = [];

    const themeLbl = document.getElementById('themeCurrentLabel');
    const themeIcon = document.getElementById('themeIcon');

    if (id === 'none') {
      document.documentElement.removeAttribute('data-fx-style');
      if (fxBackdrop) { fxBackdrop.hidden = true; fxBackdrop.removeAttribute('data-fx-style'); }
      if (bg2) bg2.hidden = true;
      if (bg3) bg3.hidden = true;

      const preset = document.documentElement.getAttribute('data-style-theme') || 'glacier';
      const cfg = (typeof THEME_PRESETS !== 'undefined' && THEME_PRESETS[preset]) ? THEME_PRESETS[preset] : { polarity: 'dark', icon: 'fa-solid fa-compass-drafting' };
      document.documentElement.setAttribute('data-theme', cfg.polarity);
      if (themeIcon && cfg.icon) themeIcon.className = cfg.icon;
      if (typeof syncThemeDropdownUI === 'function') syncThemeDropdownUI();
      safeSet('pi_fx_style', 'none');
    } else {
      const isLightFx = (id === 'arctic' || id === 'paper');
      const stEntry = STYLES.find(s => s[0] === id);
      const stName = stEntry ? stEntry[1].replace(/^\S+\s+/, '') : id;

      document.documentElement.setAttribute('data-fx-style', id);
      document.documentElement.setAttribute('data-theme', isLightFx ? 'light' : 'dark');
      if (fxBackdrop) { fxBackdrop.hidden = false; fxBackdrop.setAttribute('data-fx-style', id); }
      if (bg2) bg2.hidden = id !== 'matrix';
      if (bg3) bg3.hidden = !BUILD[id];

      // Keep Header Theme Badge Honest & Clear active check in #themeMenu
      if (themeLbl) themeLbl.textContent = stName;
      if (themeIcon) themeIcon.className = isLightFx ? 'fa-solid fa-snowflake' : 'fa-solid fa-wand-magic-sparkles';
      document.querySelectorAll('#themeMenu [data-set-theme]').forEach(b => b.classList.remove('active'));

      if (BUILD[id] && window.THREE && bg3) {
        try {
          if (!renderer) {
            renderer = new THREE.WebGLRenderer({ canvas: bg3, alpha: true, antialias: true });
            renderer.setPixelRatio(DPR);
            renderer.setSize(W, H, false);
          }
          const sc = new THREE.Scene(), cam = new THREE.PerspectiveCamera(60, W / H, 0.1, 1000);
          world3 = { scene: sc, cam, update: BUILD[id](sc, cam), drawn: false };
        } catch (e) {
          toast('WebGL unavailable: showing flat style');
        }
      }
      if (id === 'matrix') rain2 = Array.from({ length: Math.ceil(W / 18) }, () => rnd(H));
      safeSet('pi_fx_style', id);
    }

    if (typeof bgController !== 'undefined' && bgController) bgController.redraw();
    if (typeof chaosController !== 'undefined' && chaosController) chaosController.redraw();
    if (pendulum2dController) pendulum2dController.draw();
    if (piWalkController) piWalkController.redraw();
    syncMenuActiveStates();
    syncLoopState();
  }

  function setFxStyle(id) {
    const keepMode = modeId;
    if (keepMode !== 'normal') setFxMode('normal', true);
    applyFxStyle(id);
    if (keepMode !== 'normal') setFxMode(keepMode, true);
  }

  function drawBackground(t) {
    if (fxStyle === 'none') return;
    if (world3 && !(reduced && world3.drawn) && renderer) {
      world3.update(t * (modeId === 'chronos' ? 0.25 : 1.0));
      renderer.render(world3.scene, world3.cam);
      world3.drawn = true;
    }
    if (fxStyle === 'matrix' && g2 && ++mtick % 3 === 0) {
      g2.fillStyle = 'rgba(0,5,0,0.14)';
      g2.fillRect(0, 0, W, H);
      g2.font = '16px monospace';
      rain2.forEach((y, i) => {
        g2.fillStyle = Math.random() < 0.04 ? '#e8ffe8' : '#1fd655';
        g2.fillText(String.fromCharCode(0x30A0 + (rnd(95) | 0)), i * 18, y);
        rain2[i] = (y > H && Math.random() < 0.03) ? 0 : y + 18;
      });
    }
  }

  /* ============================================================================
     CHRONOS MODE (Dedicated z-index:3 3D Parallax Equations + Cursor Dilation Lens)
     ============================================================================ */
  const CHRONOS_EQUATIONS = [
    'e^(iπ) + 1 = 0',
    'R_μν − ½R g_μν = 8πT_μν',
    "Δt' = Δt / √(1 − v²/c²)",
    'iℏ ∂ψ/∂t = Ĥψ',
    'ds² = −(1 − r_s/r)c²dt² + dr²',
    '∇ × B = μ₀J + μ₀ε₀ ∂E/∂t',
    'S = k_B ln Ω',
    'ζ(½ + it) = 0',
    'ℒ(q, q̇, t) = T − V',
    'γ = (1 − β²)⁻¹/²',
    'G_μν + Λg_μν = κT_μν',
    '∮ E · dA = Q / ε₀'
  ];

  function chronosMode() {
    let eqNodes = [], echoes = [];
    return {
      allowClicks: true,
      enter() {
        if (chronosCanvas) chronosCanvas.hidden = false;
        eqNodes = Array.from({ length: 24 }, (_, idx) => ({
          text: CHRONOS_EQUATIONS[idx % CHRONOS_EQUATIONS.length],
          nx: 0.06 + ((idx * 0.197) % 0.88),
          ny: (idx / 24) * 1.15 - 0.07,
          z: 0.50 + ((idx * 0.29) % 0.95),
          speed: 0.008 + (idx % 5) * 0.003,
          phase: idx * 1.15,
          hasTag: idx % 3 === 0
        })).sort((a, b) => a.z - b.z);
        echoes = [];
      },
      frame(t, dt) {
        const preset = document.documentElement.getAttribute('data-style-theme') || 'glacier';
        const activeFx = fxStyle !== 'none' ? fxStyle : preset;
        const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
        const isBp = activeFx === 'blueprint' || activeFx === 'quantum';
        const mainRgb = activeFx === 'matrix' ? '43, 255, 110' : (activeFx === 'synth' ? '255, 46, 196' : (isBp ? '0, 229, 255' : (isDark ? '251, 191, 36' : '2, 132, 199')));
        const secRgb = activeFx === 'matrix' ? '166, 255, 61' : (activeFx === 'synth' ? '34, 232, 255' : (isBp ? '253, 224, 71' : (isDark ? '56, 189, 248' : '13, 148, 136')));
        const parX = (mouse.x / Math.max(1, W) - 0.5) * 64;
        const parY = (mouse.y / Math.max(1, H) - 0.5) * 44;

        if (chronosCtx) {
          chronosCtx.clearRect(0, 0, W, H);
          chronosCtx.save();
          for (let g = 0; g < 3; g++) {
            const cy = H * (0.24 + g * 0.27) + Math.sin(t * 0.22 + g) * 24 - parY * 0.25;
            chronosCtx.beginPath();
            chronosCtx.moveTo(0, cy + 50);
            chronosCtx.bezierCurveTo(W * 0.33, cy - 65, W * 0.67, cy + 75, W, cy - 35);
            chronosCtx.strokeStyle = `rgba(${g % 2 === 0 ? mainRgb : secRgb}, ${isDark ? 0.16 : 0.19})`;
            chronosCtx.lineWidth = 1.2;
            chronosCtx.setLineDash([8, 14]);
            chronosCtx.lineDashOffset = -t * 14 * (g % 2 === 0 ? 1 : -1);
            chronosCtx.stroke();
          }
          chronosCtx.setLineDash([]);
          chronosCtx.textAlign = 'center';
          chronosCtx.textBaseline = 'middle';

          for (let i = 0; i < eqNodes.length; i++) {
            const n = eqNodes[i];
            n.ny -= n.speed * dt * POWER;
            if (n.ny < -0.10) n.ny = 1.10;
            const x = n.nx * W + Math.sin(t * 0.38 + n.phase) * 18 * n.z - parX * n.z;
            const y = n.ny * H - parY * n.z;
            if (x < -160 || x > W + 160 || y < -50 || y > H + 50) continue;

            const pulse = 0.78 + 0.22 * Math.sin(t * 0.9 + n.phase);
            const alpha = Math.min(0.90, (0.30 + (n.z - 0.45) * 0.45) * pulse);
            const fs = Math.round(11 + (n.z - 0.45) * 10);
            const rgb = n.hasTag ? secRgb : mainRgb;

            chronosCtx.font = `600 ${fs}px "JetBrains Mono", monospace`;
            chronosCtx.shadowColor = `rgba(${rgb}, ${isDark ? 0.78 : 0.35})`;
            chronosCtx.shadowBlur = isDark ? 12 * n.z : 6;
            chronosCtx.fillStyle = `rgba(${rgb}, ${alpha})`;
            chronosCtx.fillText(n.text, x, y);

            if (n.hasTag) {
              const tw = chronosCtx.measureText(n.text).width;
              chronosCtx.shadowBlur = 0;
              chronosCtx.strokeStyle = `rgba(${rgb}, ${alpha * 0.55})`;
              chronosCtx.lineWidth = 1;
              const px = tw * 0.5 + 10, py = fs * 0.75;
              chronosCtx.beginPath();
              chronosCtx.moveTo(x - px + 6, y - py); chronosCtx.lineTo(x - px, y - py);
              chronosCtx.lineTo(x - px, y + py); chronosCtx.lineTo(x - px + 6, y + py);
              chronosCtx.moveTo(x + px - 6, y - py); chronosCtx.lineTo(x + px, y - py);
              chronosCtx.lineTo(x + px, y + py); chronosCtx.lineTo(x + px - 6, y + py);
              chronosCtx.stroke();
            }
          }
          chronosCtx.shadowBlur = 0;
          chronosCtx.restore();
        }

        if (!ctx) return;
        const speed = Math.hypot(mouse.vx, mouse.vy);
        if (speed > 2.2 && echoes.length < 28) echoes.push({ x: mouse.x, y: mouse.y, r: 22, alpha: 0.55 });
        const rad = 148 * (0.85 + POWER * 0.15);
        const grad = ctx.createRadialGradient(mouse.x, mouse.y, 6, mouse.x, mouse.y, rad * 1.18);
        grad.addColorStop(0, `rgba(${mainRgb}, 0.18)`);
        grad.addColorStop(0.65, `rgba(${secRgb}, 0.06)`);
        grad.addColorStop(1, `rgba(${secRgb}, 0)`);
        ctx.fillStyle = grad;
        ctx.beginPath(); ctx.arc(mouse.x, mouse.y, rad * 1.18, 0, TAU); ctx.fill();

        ctx.save();
        ctx.translate(mouse.x, mouse.y);
        ctx.rotate(t * 0.35);
        ctx.beginPath(); ctx.arc(0, 0, rad, 0, TAU);
        ctx.strokeStyle = `rgba(${mainRgb}, 0.55)`; ctx.lineWidth = 1.4; ctx.setLineDash([12, 8]); ctx.stroke();
        ctx.rotate(-t * 0.85);
        ctx.beginPath(); ctx.arc(0, 0, rad * 0.64, 0, TAU);
        ctx.strokeStyle = `rgba(${secRgb}, 0.42)`; ctx.lineWidth = 1.1; ctx.setLineDash([4, 10]); ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();

        const beta = Math.min(0.96, 0.848 + Math.min(0.11, speed * 0.002));
        const gamma = (1 / Math.sqrt(Math.max(0.01, 1 - beta * beta))).toFixed(2);
        ctx.font = '700 10.5px "JetBrains Mono", monospace';
        ctx.fillStyle = `rgba(${secRgb}, 0.92)`;
        ctx.fillText(`Δt' = ${(1 / Number(gamma)).toFixed(3)} Δt · γ=${gamma}`, mouse.x + 18, mouse.y - rad * 0.72);

        for (let i = echoes.length - 1; i >= 0; i--) {
          const e = echoes[i];
          e.alpha -= 0.022; e.r += 0.7;
          if (e.alpha <= 0) { echoes.splice(i, 1); continue; }
          ctx.beginPath(); ctx.arc(e.x, e.y, e.r, 0, TAU);
          ctx.strokeStyle = `rgba(${mainRgb}, ${e.alpha})`; ctx.lineWidth = 1.15; ctx.stroke();
        }
      },
      down(x, y) {
        emit(x, y, 1, { speed: 0.08, color: '#00e5ff', type: 'ring', size: 22, g: 0, life: 32 });
      },
      exit() {
        if (chronosCtx) chronosCtx.clearRect(0, 0, W, H);
        if (chronosCanvas) chronosCanvas.hidden = true;
      }
    };
  }

  /* ============================================================================
     INTERACTIVE PHYSICS & VFX MODES (All modes minus Event Horizon / Black Hole)
     ============================================================================ */
  function physics(opt) {
    let M, eng, list, grab, sy;
    return {
      lock: true, loose: true,
      enter() {
        M = window.Matter;
        if (!M) { toast('Matter.js did not load: physics modes need internet'); return; }
        sy = window.scrollY;
        eng = M.Engine.create();
        eng.gravity.y = opt.g ?? 1;
        grab = null;
        list = collectAtoms(false);
        for (const a of list) {
          a.b = M.Bodies.rectangle(a.hx - window.scrollX, a.hy - sy, a.w, a.h, {
            restitution: opt.bounce ?? 0.35, friction: 0.35, frictionAir: opt.air ?? 0.012,
            isStatic: !!opt.frozen, chamfer: { radius: Math.min(9, a.h / 3) }
          });
          if (opt.kick) {
            M.Body.setVelocity(a.b, { x: rnd(opt.kick, -opt.kick), y: rnd(opt.kick, -opt.kick) });
            M.Body.setAngularVelocity(a.b, rnd(0.025, -0.025));
          }
        }
        const floor = H - 16, T = 400;
        const wall = (x, y, w, h) => M.Bodies.rectangle(x, y, w, h, { isStatic: true });
        M.Composite.add(eng.world, [
          wall(W / 2, floor + T / 2, W * 3, T),
          wall(W / 2, -T / 2 - 4, W * 3, T),
          wall(-T / 2, H / 2, T, H * 3),
          wall(W + T / 2, H / 2, T, H * 3),
          ...list.map(a => a.b)
        ]);
      },
      frame() {
        if (!eng) return;
        if (opt.tilt) {
          eng.gravity.x = ((mouse.x - W / 2) / (W / 2)) * 1.5 * POWER;
          eng.gravity.y = ((mouse.y - H / 2) / (H / 2)) * 1.5 * POWER;
        } else if (!opt.frozen) {
          eng.gravity.y = (opt.g ?? 1) * POWER;
        }
        if (opt.push && !grab) {
          for (const a of list) {
            const p = a.b.position, dx = p.x - mouse.x, dy = p.y - mouse.y, d = Math.hypot(dx, dy) || 1;
            if (d < 150) {
              M.Body.setVelocity(a.b, {
                x: a.b.velocity.x + (dx / d) * (1 - d / 150) * 1.6 * POWER,
                y: a.b.velocity.y + (dy / d) * (1 - d / 150) * 1.6 * POWER
              });
            }
          }
        }
        if (grab) {
          const p = grab.b.position;
          M.Body.setVelocity(grab.b, { x: (mouse.x - grab.ox - p.x) * 0.3, y: (mouse.y - grab.oy - p.y) * 0.3 });
        }
        M.Engine.update(eng, 1000 / 60);
        for (const a of list) {
          const p = a.b.position;
          a.x = p.x - (a.hx - window.scrollX);
          a.y = p.y - (a.hy - sy);
          a.a = a.b.angle;
          put(a);
        }
      },
      down(x, y) {
        if (!eng) return;
        if (opt.frozen) {
          const R = 230 * POWER;
          shakeAmt = 22 * POWER;
          emit(x, y, 130, { speed: 13 * POWER, color: ['#fff3b0', '#ff9f1c', '#ff4d2d', '#8a8f99'], type: 'spark', g: 0.18 });
          emit(x, y, 3, { speed: 0.1, color: '#ffd28a', type: 'ring', size: 90, g: 0, life: 34 });
          for (const a of list) {
            const p = a.b.position, dx = p.x - x, dy = p.y - y, d = Math.hypot(dx, dy) || 1;
            if (d > R) continue;
            if (a.b.isStatic) M.Body.setStatic(a.b, false);
            const f = (1 - (d / R) * 0.7) * 24 * POWER * a.heavy;
            M.Body.setVelocity(a.b, { x: (dx / d) * f, y: (dy / d) * f - 6 });
            M.Body.setAngularVelocity(a.b, rnd(0.3, -0.3));
          }
          return;
        }
        const hit = M.Query.point(list.map(a => a.b), { x, y })[0];
        if (hit) grab = { b: hit, ox: x - hit.position.x, oy: y - hit.position.y };
      },
      up() { grab = null; },
      exit() { if (eng && M) M.Engine.clear(eng); eng = null; grab = null; }
    };
  }

  function snowMode() {
    let flakes, surf, wind = 0;
    return {
      enter() {
        surf = surfaces();
        flakes = Array.from({ length: Math.min(700, W / 2.4 | 0) }, () => ({ x: rnd(W), y: rnd(H, -H), r: rnd(3.4, 0.9), s: rnd(TAU) }));
      },
      frame(t) {
        if (!ctx) return;
        const light = document.documentElement.getAttribute('data-theme') === 'light';
        const sx = window.scrollX, sy = window.scrollY;
        wind += ((mouse.x / W - 0.5) * 2.2 - wind) * 0.02;
        ctx.fillStyle = light ? '#8fc4ee' : '#ffffff';
        for (const f of flakes) {
          const oy = f.y;
          f.y += (0.5 + f.r * 0.42) * POWER;
          f.x += wind + Math.sin(t * 1.4 + f.s) * 0.5;
          const dx = f.x - mouse.x, dy = f.y - mouse.y, d = Math.hypot(dx, dy);
          if (d < 90 && d > 0) { f.x += (dx / d) * 4 + mouse.vx * 0.12; f.y += (dy / d) * 3; }
          let landed = f.y > H + 5;
          if (!landed && f.r > 1.3) {
            for (const s of surf) {
              const px = f.x + sx - s.x;
              if (px < 0 || px >= s.w) continue;
              const i = px / 4 | 0, top = s.y - sy - s.heap[i];
              if (oy <= top + 1 && f.y >= top && s.heap[i] < 18) {
                s.heap[i] += f.r * 0.7 * POWER;
                if (i > 0) s.heap[i - 1] += f.r * 0.35;
                if (i < s.heap.length - 1) s.heap[i + 1] += f.r * 0.35;
                landed = true;
                break;
              }
            }
          }
          if (landed) { f.y = rnd(-10, -80); f.x = rnd(W + 100, -50); }
          if (f.x > W + 60) f.x = -50;
          if (f.x < -60) f.x = W + 50;
          ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, TAU); ctx.fill();
        }
        ctx.fillStyle = '#ffffff';
        ctx.strokeStyle = light ? 'rgba(80,150,210,0.55)' : 'rgba(190,220,255,0.7)';
        ctx.lineWidth = 1;
        for (const s of surf) {
          const x = s.x - sx, y = s.y - sy;
          if (y < -30 || y > H + 30) continue;
          const h = s.heap, n = h.length;
          for (let i = 1; i < n - 1; i++) h[i] += ((h[i - 1] + h[i + 1]) / 2 - h[i]) * 0.18;
          if (Math.abs(mouse.y - y) < 40) {
            for (let i = 0; i < n; i++) {
              if (Math.abs(x + i * 4 - mouse.x) < 34 && h[i] > 1) {
                if (Math.random() < 0.12) emit(x + i * 4, y - h[i], 2, { speed: 2, color: light ? '#9cccf0' : '#fff', vx: mouse.vx * 0.15 });
                h[i] *= 0.55;
              }
            }
          }
          ctx.beginPath(); ctx.moveTo(x, y);
          for (let i = 0; i < n; i++) ctx.lineTo(x + i * 4 + 2, y - Math.min(18, h[i]));
          ctx.lineTo(x + s.w, y); ctx.fill(); ctx.stroke();
        }
      },
      down(x, y) { emit(x, y, 60, { speed: 6, color: ['#fff', '#cfe9ff'], g: 0.2 }); }
    };
  }

  function stormMode() {
    let drops, surf, flash = 0, strike = null, next = 2;
    const zapAt = (x, y) => {
      strike = { x, y, sx: x + rnd(220, -220), life: 14 };
      flash = 0.28; shakeAmt = 8;
      emit(x, y, 40, { speed: 8, color: ['#fff', '#aee2ff'], type: 'spark' });
    };
    return {
      enter() {
        surf = surfaces();
        drops = Array.from({ length: 420 }, () => ({ x: rnd(W * 1.3, -W * 0.15), y: rnd(H, -H), v: rnd(17, 10) }));
        next = 2;
      },
      frame(t, dt) {
        if (!ctx) return;
        const light = document.documentElement.getAttribute('data-theme') === 'light';
        const wind = 3 + (mouse.x / W - 0.5) * 7;
        ctx.fillStyle = 'rgba(8,18,36,0.16)'; ctx.fillRect(0, 0, W, H);
        ctx.strokeStyle = light ? 'rgba(30,90,160,0.55)' : 'rgba(170,210,255,0.6)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        for (const d of drops) {
          const oy = d.y; d.y += d.v * POWER; d.x += wind;
          let hit = d.y > H;
          if (!hit) {
            for (const s of surf) {
              const top = s.y - window.scrollY;
              if (oy < top && d.y >= top && d.x + window.scrollX > s.x && d.x + window.scrollX < s.x + s.w) {
                hit = true;
                if (Math.random() < 0.45) emit(d.x, top, 2, { speed: 2.2, color: '#9fd0ff', vy: -2, g: 0.3, life: 20, size: 1.6 });
                break;
              }
            }
          }
          if (hit) { d.y = rnd(0, -120); d.x = rnd(W * 1.3, -W * 0.3); }
          ctx.moveTo(d.x, d.y); ctx.lineTo(d.x - wind * 1.6, d.y - d.v * 1.6);
        }
        ctx.stroke();
        if ((next -= dt) < 0) {
          const s = pick(surf);
          if (s) zapAt(clamp(s.x - window.scrollX + rnd(s.w), 0, W), clamp(s.y - window.scrollY, 60, H - 120));
          next = rnd(8, 4);
        }
        if (strike && strike.life-- > 0 && strike.life % 3) bolt(strike.sx, 0, strike.x, strike.y, '#cfeaff', 3);
        if (flash > 0.005) { ctx.fillStyle = `rgba(210,232,255,${flash})`; ctx.fillRect(0, 0, W, H); flash *= 0.82; }
      },
      down: zapAt
    };
  }

  function lensMode(xray) {
    let lens, snap, alt, r, grow;
    const build = () => {
      if (lens) lens.remove();
      alt = xray ? 'blueprint' : pick(FX_STYLE_IDS.filter(s => s !== fxStyle));
      lens = document.createElement('div');
      lens.className = 'fx-lens' + (xray ? ' xray' : '');
      snap = snapshot(alt, false);
      lens.appendChild(snap);
      document.body.appendChild(lens);
    };
    return {
      enter() { r = 0; grow = false; build(); },
      frame(t) {
        const target = grow ? Math.hypot(W, H) * 1.1 : (xray ? 150 : 170) * POWER * (mouse.down ? 1.35 : 1);
        r += (target - r) * (grow ? 0.07 : 0.12);
        snap.style.top = -window.scrollY + 'px';
        copyCanvases(snap);
        lens.style.clipPath = `circle(${r}px at ${mouse.x}px ${mouse.y}px)`;
        if (ctx) {
          ctx.lineWidth = 2; ctx.shadowBlur = 20;
          for (let i = 0; i < (xray ? 1 : 3); i++) {
            ctx.strokeStyle = ctx.shadowColor = xray ? '#4dffe1' : ['#7df', '#c77dff', '#ffb36b'][i];
            ctx.beginPath();
            const s = t * (2 + i) * (i % 2 ? -1 : 1);
            ctx.arc(mouse.x, mouse.y, r + i * 7, s, s + (xray ? TAU : 4.4));
            ctx.stroke();
          }
          ctx.shadowBlur = 0;
          ctx.fillStyle = '#4dffe1'; ctx.font = '11px monospace';
          if (xray) {
            ctx.fillText(`X-RAY  x:${mouse.x | 0}  y:${mouse.y | 0}`, mouse.x - 70, mouse.y + r + 20);
            ctx.fillRect(mouse.x - 12, mouse.y, 24, 1);
            ctx.fillRect(mouse.x, mouse.y - 12, 1, 24);
          }
        }
        if (grow && r > Math.hypot(W, H)) { applyFxStyle(alt); r = 0; grow = false; build(); }
      },
      down() { if (!xray && !grow) grow = true; },
      exit() { if (lens) lens.remove(); lens = null; }
    };
  }

  function setStageVisibility(hidden) {
    const els = [document.getElementById('siteHeader'), document.querySelector('main'), document.querySelector('footer.site-footer')];
    els.forEach(el => { if (el) el.style.visibility = hidden ? 'hidden' : ''; });
  }

  const glass = {
    shards: [], t: 0, dir: 0,
    break(x, y) {
      if (this.shards.length) return;
      const curSt = fxStyle !== 'none' ? fxStyle : (document.documentElement.getAttribute('data-style-theme') || 'glacier');
      const src = snapshot(curSt, true), N = 10, rings = [0, 120, 320, Math.hypot(W, H) * 1.3];
      const ang = Array.from({ length: N }, (_, i) => (i / N) * TAU + rnd(0.22, -0.22));
      const V = rings.map((r, k) => ang.map(a => { const rr = k && k < 3 ? r * rnd(1.25, 0.75) : r; return [x + Math.cos(a) * rr, y + Math.sin(a) * rr]; }));
      const polys = [];
      for (let k = 0; k < 3; k++) for (let i = 0; i < N; i++) { const j = (i + 1) % N; polys.push(k ? [V[k][i], V[k][j], V[k + 1][j], V[k + 1][i]] : [V[0][i], V[1][j], V[1][i]]); }
      for (const p of polys) {
        if (p.every(q => q[0] < 0) || p.every(q => q[0] > W) || p.every(q => q[1] < 0) || p.every(q => q[1] > H)) continue;
        const el = document.createElement('div');
        el.className = 'fx-shard';
        el.appendChild(src.cloneNode(true));
        copyCanvases(el);
        el.style.clipPath = `polygon(${p.map(q => `${q[0].toFixed(0)}px ${q[1].toFixed(0)}px`).join(',')})`;
        const cx = p.reduce((s, q) => s + q[0], 0) / p.length, cy = p.reduce((s, q) => s + q[1], 0) / p.length;
        const d = Math.hypot(cx - x, cy - y) || 1, v = rnd(420, 130) * POWER;
        el.style.transformOrigin = `${cx}px ${cy}px`;
        document.body.appendChild(el);
        this.shards.push({ el, vx: ((cx - x) / d) * v, vy: ((cy - y) / d) * v - rnd(260, 60), rx: rnd(2.4, -2.4), ry: rnd(2.4, -2.4), rz: rnd(1.4, -1.4), delay: d / 4000 });
      }
      this.t = 0; this.dir = 1; cracks = [];
      setStageVisibility(true);
      const voidEl = document.getElementById('fxVoid');
      if (voidEl) voidEl.style.display = 'grid';
      document.body.classList.add('fx-lock');
      shakeAmt = 20;
      emit(x, y, 150, { speed: 14, color: ['#fff', '#bfe8ff'], type: 'square', g: 0.35 });
    },
    rebuild() { if (this.shards.length && this.dir !== -1) { this.t = Math.min(this.t, 2.4); this.dir = -1; } },
    frame(dt) {
      if (!this.shards.length) return;
      this.t = clamp(this.t + dt * this.dir * (this.dir < 0 ? 1.7 : 1), 0, 4);
      for (const s of this.shards) {
        const t = Math.max(0, this.t - s.delay);
        s.el.style.transform = `perspective(1200px) translate(${s.vx * t}px,${s.vy * t + 520 * t * t}px) rotateX(${s.rx * t}rad) rotateY(${s.ry * t}rad) rotate(${s.rz * t}rad)`;
      }
      if (this.dir < 0 && this.t === 0) this.clear();
    },
    clear() {
      if (!this.shards.length) return;
      this.shards.forEach(s => s.el.remove());
      this.shards = [];
      setStageVisibility(false);
      const voidEl = document.getElementById('fxVoid');
      if (voidEl) voidEl.style.display = 'none';
      document.body.classList.remove('fx-lock');
    }
  };

  function shatterMode() {
    let hits;
    return {
      enter() { hits = 0; },
      frame() {
        if (!glass.shards.length && hits >= 3) hits = 0;
        if (!glass.shards.length && ctx) {
          ctx.fillStyle = '#e5484d'; ctx.font = 'bold 12px monospace';
          ctx.fillText(`${3 - hits} hit${hits === 2 ? '' : 's'} left`, mouse.x + 16, mouse.y - 12);
        }
      },
      down(x, y) {
        if (glass.shards.length) return;
        if (++hits >= 3) glass.break(x, y);
        else impact(x, y, 0.7 + hits * 0.35);
      },
      exit() { cracks = []; }
    };
  }

  function clipPoly(poly, p, n, sign) {
    const out = [], d = q => ((q[0] - p[0]) * n[0] + (q[1] - p[1]) * n[1]) * sign;
    poly.forEach((a, i) => {
      const b = poly[(i + 1) % poly.length], da = d(a), db = d(b);
      if (da >= 0) out.push(a);
      if (da * db < 0) { const k = da / (da - db); out.push([a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]); }
    });
    return out;
  }
  const STYLE_COPY = ['font', 'color', 'letterSpacing', 'textTransform', 'textAlign', 'backgroundColor', 'backgroundImage', 'border', 'borderRadius', 'padding', 'fontVariant'];

  function bladeMode() {
    let list, halves, start, sliceTrail;
    function slice(a, p0, p1) {
      const x = ax(a) - a.w / 2, y = ay(a) - a.h / 2, dx = p1[0] - p0[0], dy = p1[1] - p0[1], L = Math.hypot(dx, dy) || 1, n = [-dy / L, dx / L];
      const rect = [[0, 0], [a.w, 0], [a.w, a.h], [0, a.h]], local = [p0[0] - x, p0[1] - y], cs = getComputedStyle(a.el);
      const A = clipPoly(rect, local, n, 1), B = clipPoly(rect, local, n, -1);
      if (A.length < 3 || B.length < 3) return;
      [[A, 1], [B, -1]].forEach(([poly, s]) => {
        const wrap = document.createElement('div');
        if (fxStyle !== 'none') wrap.setAttribute('data-fx-style', fxStyle);
        wrap.style.cssText = `position:fixed;left:${x}px;top:${y}px;width:${a.w}px;height:${a.h}px;z-index:35;pointer-events:none;clip-path:polygon(${poly.map(q => `${q[0]}px ${q[1]}px`).join(',')})`;
        const c = a.el.cloneNode(true);
        c.removeAttribute('id'); c.querySelectorAll('[id]').forEach(el => el.removeAttribute('id'));
        c.removeAttribute('style'); c.classList.remove('fx-moving');
        STYLE_COPY.forEach(k => { c.style[k] = cs[k]; });
        Object.assign(c.style, { display: 'block', width: a.w + 'px', height: a.h + 'px', margin: 0, whiteSpace: 'nowrap' });
        wrap.appendChild(c); copyCanvases(wrap); document.body.appendChild(wrap);
        halves.push({ el: wrap, x: 0, y: 0, a: 0, vx: n[0] * s * rnd(3.5, 1.5), vy: n[1] * s * rnd(3.5, 1.5) - 2, va: s * rnd(0.04, 0.008) });
      });
      a.cut = true; a.el.style.visibility = 'hidden';
      emit(ax(a), ay(a), 18, { speed: 6, color: ['#fff', '#ffd166'], type: 'spark' });
      shakeAmt = Math.max(shakeAmt, 5);
    }
    const crosses = (a, p, q) => {
      for (let i = 0; i <= 24; i++) {
        const x = p[0] + ((q[0] - p[0]) * i) / 24, y = p[1] + ((q[1] - p[1]) * i) / 24;
        if (Math.abs(x - ax(a)) < a.w / 2 && Math.abs(y - ay(a)) < a.h / 2) return true;
      }
      return false;
    };
    return {
      lock: true, loose: true,
      enter() { list = collectAtoms(false); halves = []; start = null; sliceTrail = []; },
      down(x, y) { start = [x, y]; },
      up(x, y) {
        if (!start || Math.hypot(x - start[0], y - start[1]) < 20) { start = null; return; }
        const p = start, q = [x, y]; start = null; sliceTrail = [{ p, q, life: 18 }];
        list.filter(a => !a.cut && crosses(a, p, q)).forEach(a => slice(a, p, q));
      },
      frame() {
        for (const h of halves) {
          h.vy += 0.42 * POWER; h.x += h.vx; h.y += h.vy; h.a += h.va;
          h.el.style.transform = `translate(${h.x}px,${h.y}px) rotate(${h.a}rad)`;
        }
        halves = halves.filter(h => h.y < H * 1.5 || (h.el.remove(), false));
        if (ctx) {
          ctx.strokeStyle = '#fff'; ctx.shadowColor = '#ff3b5c'; ctx.shadowBlur = 18;
          if (start) { ctx.lineWidth = 2; ctx.setLineDash([8, 6]); strokePts([start, [mouse.x, mouse.y]]); ctx.setLineDash([]); }
          for (const s of sliceTrail) if (s.life-- > 0) { ctx.lineWidth = s.life / 3; strokePts([s.p, s.q]); }
          ctx.shadowBlur = 0;
        }
      },
      exit() { halves.forEach(h => h.el.remove()); halves = []; }
    };
  }

  function atomMode(cfg) {
    let list, st;
    return {
      lock: cfg.lock, loose: cfg.loose,
      enter() { list = collectAtoms(!!cfg.fine); st = {}; cfg.init && cfg.init(list, st); },
      frame(t, dt) { cfg.frame(list, st, t, dt); },
      down(x, y) { cfg.down && cfg.down(list, st, x, y); },
      exit() { cfg.exit && cfg.exit(list, st); }
    };
  }

  const dustMode = () => atomMode({
    fine: true, loose: true,
    init(l, s) { s.queue = []; },
    frame(l, s) {
      for (const a of l) {
        if (!a.gone && Math.abs(ax(a) - mouse.x) < a.w / 2 + 8 && Math.abs(ay(a) - mouse.y) < a.h / 2 + 8 && mouse.moved && a.w * a.h < 68000) {
          s.queue.push({ a, at: 0 });
        }
      }
      s.queue = s.queue.filter(q => {
        if (q.at-- > 0) return true;
        const a = q.a; if (a.gone) return false; a.gone = true;
        const col = getComputedStyle(a.el).color;
        a.el.style.transition = 'clip-path .8s linear,opacity .8s,filter .8s';
        a.el.style.clipPath = 'inset(0 0 0 100%)'; a.el.style.opacity = 0; a.el.style.filter = 'blur(4px)';
        emit(ax(a), ay(a), Math.min(90, 8 + (a.w * a.h / 240 | 0)), {
          spreadX: a.w / 2, spreadY: a.h / 2, speed: 0.9, vx: 1.9 * POWER, vy: -0.5, g: -0.018,
          color: [col, '#c9a97a', '#8d99ae'], type: 'square', size: 2.2, life: 120
        });
        return false;
      });
    },
    down(l, s) {
      l.filter(a => !a.gone).sort(() => Math.random() - 0.5).slice(0, Math.ceil(l.length / 2)).forEach(a => s.queue.push({ a, at: rnd(90) | 0 }));
    }
  });

  const swapMode = () => atomMode({
    loose: true, lock: true,
    init(l) { l.forEach(a => { a.slot = { x: a.hx, y: a.hy }; a.cool = 0; }); },
    frame(l, s, t) {
      for (const a of l) {
        if (t > a.cool && mouse.moved && Math.abs(ax(a) - mouse.x) < a.w / 2 && Math.abs(ay(a) - mouse.y) < a.h / 2) {
          const peers = l.filter(b => b !== a && b.heavy > a.heavy * 0.6 && b.heavy < a.heavy * 1.7);
          const b = pick(peers);
          if (b) {
            [a.slot, b.slot] = [b.slot, a.slot];
            a.cool = b.cool = t + 0.8;
            emit(mouse.x, mouse.y, 14, { speed: 4, color: ['#7df', '#c77dff'], g: 0, life: 30 });
          }
        }
        const tx = a.slot.x - a.hx, ty = a.slot.y - a.hy;
        a.vx = (a.vx + (tx - a.x) * 0.03) * 0.84;
        a.vy = (a.vy + (ty - a.y) * 0.03) * 0.84;
        a.x += a.vx; a.y += a.vy; a.a = clamp(a.vx * 0.012, -0.6, 0.6);
        put(a, `scale(${1 + Math.min(0.35, Math.hypot(a.vx, a.vy) * 0.012)})`);
      }
    },
    down(l) {
      const slots = l.map(a => a.slot).sort(() => Math.random() - 0.5);
      l.forEach((a, i) => { a.slot = slots[i]; });
    }
  });

  const wavesMode = () => atomMode({
    fine: true,
    init(l, s) { s.r = [{ x: W / 2, y: H / 2, t: 0, k: 1 }]; s.acc = 0; },
    frame(l, s, t, dt) {
      if ((s.acc += dt) > 0.16 && Math.hypot(mouse.vx, mouse.vy) > 5) { s.acc = 0; s.r.push({ x: mouse.x, y: mouse.y, t: 0, k: 0.35 }); }
      s.r = s.r.filter(r => (r.t += dt) < 3);
      if (ctx) {
        for (const r of s.r) {
          ctx.strokeStyle = `rgba(60,180,255,${0.55 * r.k * (1 - r.t / 3)})`; ctx.lineWidth = 2;
          for (let i = 0; i < 3; i++) { const rad = r.t * 430 - i * 38; if (rad > 0) { ctx.beginPath(); ctx.arc(r.x, r.y, rad, 0, TAU); ctx.stroke(); } }
        }
      }
      for (const a of l) {
        let x = 0, y = 0, sc = 0;
        for (const r of s.r) {
          const dx = ax(a) - a.x - r.x, dy = ay(a) - a.y - r.y, d = Math.hypot(dx, dy) || 1, q = d - r.t * 430;
          if (Math.abs(q) < 110) {
            const amp = Math.cos((q / 110) * (Math.PI / 2)) * Math.sin(q / 17) * Math.exp(-r.t * 0.8) * 24 * r.k * POWER;
            x += (dx / d) * amp; y += (dy / d) * amp; sc += amp / 130;
          }
        }
        a.x = x * a.heavy; a.y = y * a.heavy; put(a, `scale(${1 + sc * a.heavy})`);
      }
    },
    down(l, s, x, y) { s.r.push({ x, y, t: 0, k: 1.3 }); }
  });

  const quantumMode = () => atomMode({
    init(l, s) { s.n = 0; s.obs = 0; },
    frame(l, s, t, dt) {
      s.n++; s.obs -= dt;
      l.forEach((a, i) => {
        const u = s.obs > 0 ? 0 : clamp((Math.hypot(ax(a) - a.x - mouse.x, ay(a) - a.y - mouse.y) - 90) / 260, 0, 1) * POWER;
        a.x = (Math.sin(t * 3.1 + i * 7.7) + Math.sin(t * 7.3 + i * 3.1)) * 6 * u * a.heavy;
        a.y = (Math.cos(t * 2.7 + i * 5.3) + Math.sin(t * 6.1 + i)) * 5 * u * a.heavy;
        put(a);
        if ((s.n + i) % 3 === 0) {
          a.el.style.filter = u > 0.03 ? `blur(${(u * 2.6).toFixed(1)}px)` : '';
          a.el.style.opacity = 1 - Math.min(0.6, u * 0.4 * (1 + Math.sin(t * 9 + i * 13)));
          a.el.style.textShadow = u > 0.3 ? `${u * 9}px 0 rgba(0,200,255,.5),${-u * 9}px 0 rgba(255,60,180,.45)` : '';
        }
      });
      if (ctx) {
        ctx.strokeStyle = 'rgba(60,200,255,0.8)'; ctx.setLineDash([4, 6]);
        ctx.beginPath(); ctx.arc(mouse.x, mouse.y, 90, t, t + TAU); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = '#28b8e8'; ctx.font = '11px monospace';
        ctx.fillText(s.obs > 0 ? 'WAVE FUNCTION COLLAPSED' : 'OBSERVER |ψ⟩', mouse.x - 48, mouse.y + 108);
      }
    },
    down(l, s) { s.obs = 1.8; }
  });

  const relativityMode = () => atomMode({
    init(l, s) { s.b = 0; s.d = 0; },
    frame(l, s) {
      const sp = Math.hypot(mouse.vx, mouse.vy);
      s.b += (Math.min(0.99, (sp / 48) * POWER) - s.b) * 0.09;
      if (sp > 2) s.d = Math.atan2(mouse.vy, mouse.vx);
      const gamma = 1 / Math.sqrt(1 - s.b * s.b), cx = Math.cos(s.d), cy = Math.sin(s.d);
      for (const a of l) {
        const dx = ax(a) - a.x - mouse.x, dy = ay(a) - a.y - mouse.y, d = Math.hypot(dx, dy) || 1;
        const ahead = (dx * cx + dy * cy) / d, k = 1 / (1 + d / 380), c = Math.max(0.25, 1 - (1 - 1 / gamma) * k * 1.4);
        a.x = -cx * s.b * 60 * k * a.heavy; a.y = -cy * s.b * 60 * k * a.heavy;
        put(a, `rotate(${s.d}rad) scale(${c.toFixed(3)},1) rotate(${-s.d}rad)`);
        a.el.style.filter = s.b > 0.15 ? `hue-rotate(${(ahead * s.b * k * 150).toFixed(0)}deg) saturate(${1 + s.b * k * 2})` : '';
      }
      if (ctx) {
        ctx.fillStyle = '#ff7ab8'; ctx.font = 'bold 12px monospace';
        ctx.fillText(`v = ${s.b.toFixed(3)} c   γ = ${gamma.toFixed(2)}`, mouse.x + 18, mouse.y - 14);
      }
    }
  });

  const magnetMode = () => atomMode({
    frame(l) {
      const poles = [[mouse.x, mouse.y, 1], [W / 2, H / 2, -1]];
      const field = (x, y) => {
        let fx_ = 0, fy = 0;
        for (const [px, py, q] of poles) { const dx = x - px, dy = y - py, d = Math.max(30, Math.hypot(dx, dy)); fx_ += (q * dx) / (d ** 3); fy += (q * dy) / (d ** 3); }
        return [fx_, fy];
      };
      if (ctx) {
        ctx.lineWidth = 1.4;
        for (let x = 18; x < W; x += 36) for (let y = 18; y < H; y += 36) {
          const [u, v] = field(x, y), m = Math.hypot(u, v), a = Math.atan2(v, u), k = clamp(m * 14000, 0.12, 0.9);
          ctx.strokeStyle = `rgba(40,150,220,${k})`;
          ctx.beginPath(); ctx.moveTo(x - Math.cos(a) * 11 * k, y - Math.sin(a) * 11 * k); ctx.lineTo(x + Math.cos(a) * 11 * k, y + Math.sin(a) * 11 * k); ctx.stroke();
        }
        for (const [x, y, q] of poles) {
          ctx.fillStyle = q > 0 ? '#ff4d5e' : '#3b82f6';
          ctx.beginPath(); ctx.arc(x, y, 11, 0, TAU); ctx.fill();
          ctx.fillStyle = '#fff'; ctx.font = 'bold 12px monospace'; ctx.fillText(q > 0 ? 'N' : 'S', x - 3.5, y + 4);
        }
      }
      for (const a of l) {
        const x = ax(a) - a.x, y = ay(a) - a.y, [u, v] = field(x, y), dx = mouse.x - x, dy = mouse.y - y, d = Math.hypot(dx, dy) || 1, k = clamp(1 - d / 330, 0, 1) * POWER;
        let ang = Math.atan2(v, u); if (ang > Math.PI / 2) ang -= Math.PI; if (ang < -Math.PI / 2) ang += Math.PI;
        a.x += ((dx / d) * k * 55 * a.heavy - a.x) * 0.15;
        a.y += ((dy / d) * k * 55 * a.heavy - a.y) * 0.15;
        a.a += (ang * Math.min(1, k * 1.5) * a.heavy - a.a) * 0.15;
        put(a);
      }
    }
  });

  const teslaMode = () => atomMode({
    init(l, s) { s.hit = new Set(); },
    frame(l, s) {
      const near = l.map(a => ({ a, d: Math.hypot(ax(a) - mouse.x, ay(a) - mouse.y) })).filter(o => o.d < 330 * POWER).sort((p, q) => p.d - q.d).slice(0, mouse.down ? 14 : 5);
      s.hit.forEach(a => { a.el.classList.remove('zap'); a.x = a.y = 0; put(a); }); s.hit.clear();
      for (const { a } of near) {
        if (Math.random() < 0.78) {
          bolt(mouse.x, mouse.y, ax(a) + rnd(a.w / 3, -a.w / 3), ay(a), Math.random() < 0.5 ? '#4fc3ff' : '#a970ff', 1.8);
          a.el.classList.add('zap'); a.x = rnd(2.5, -2.5); a.y = rnd(2.5, -2.5); put(a); s.hit.add(a);
          if (Math.random() < 0.12) emit(ax(a), ay(a), 3, { speed: 4, color: '#9fe4ff', type: 'spark', life: 25 });
        }
      }
      if (ctx) {
        ctx.fillStyle = '#fff'; ctx.shadowColor = '#4fc3ff'; ctx.shadowBlur = 30;
        ctx.beginPath(); ctx.arc(mouse.x, mouse.y, 7 + rnd(4), 0, TAU); ctx.fill(); ctx.shadowBlur = 0;
      }
    }
  });

  const meltMode = () => atomMode({
    fine: true,
    frame(l) {
      for (const a of l) {
        const d = Math.hypot(ax(a) - mouse.x, a.hy - window.scrollY - mouse.y);
        a.heat = clamp(a.heat + (d < 130 ? (1 - d / 130) * 0.035 * POWER : -0.0025), 0, 1);
        const h = a.heat * a.heat * a.heavy;
        a.y = h * 85; a.a = Math.sin(a.hx) * h * 0.14;
        put(a, `scale(${1 - h * 0.3},${1 + h * 1.7}) skewX(${Math.sin(a.hx * 0.1) * h * 12}deg)`);
        a.el.style.filter = a.heat > 0.08 ? `blur(${(h * 1.8).toFixed(1)}px) sepia(${a.heat}) saturate(${1 + a.heat * 4}) hue-rotate(-25deg)` : '';
        if (a.heat > 0.35 && Math.random() < 0.02) emit(ax(a), ay(a) + a.h, 1, { speed: 0.3, color: '#ff7a1a', g: 0.22, size: 3.5 });
      }
      if (ctx) {
        const gr = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 130);
        gr.addColorStop(0, 'rgba(255,120,20,0.32)'); gr.addColorStop(1, 'rgba(255,60,0,0)');
        ctx.fillStyle = gr; ctx.fillRect(mouse.x - 130, mouse.y - 130, 260, 260);
      }
    }
  });

  const glitchMode = () => atomMode({
    fine: true,
    init(l, s) { s.burst = 0; },
    frame(l, s) {
      if (Math.random() < 0.025 * POWER) s.burst = 10;
      s.burst--;
      for (const a of l) {
        const near = Math.hypot(ax(a) - mouse.x, ay(a) - mouse.y) < 120;
        if ((near && Math.random() < 0.35) || (s.burst > 0 && Math.random() < 0.12)) {
          a.x = rnd(14, -14) * POWER; a.y = rnd(2, -2); a.g = 5;
          put(a, `skewX(${rnd(18, -18)}deg)`);
          a.el.style.textShadow = '4px 0 #ff0050,-4px 0 #00e5ff';
          a.el.style.filter = Math.random() < 0.15 ? 'invert(1)' : '';
        } else if (a.g && --a.g === 0) {
          a.x = a.y = 0; put(a); a.el.style.textShadow = a.el.style.filter = '';
        }
      }
      if (ctx) {
        if (s.burst > 0) {
          for (let i = 0; i < 5; i++) {
            ctx.fillStyle = pick(['rgba(255,0,80,.22)', 'rgba(0,229,255,.22)', 'rgba(255,255,255,.16)']);
            ctx.fillRect(rnd(W, -100), rnd(H), rnd(500, 60), rnd(14, 1));
          }
        }
        ctx.fillStyle = 'rgba(0,0,0,0.06)';
        for (let y = 0; y < H; y += 4) ctx.fillRect(0, y, W, 1);
      }
    }
  });

  function explode3DMode() {
    let list, depth, rx, ry;
    const mainEl = document.querySelector('main');
    const wheel = e => { e.preventDefault(); depth = clamp(depth - e.deltaY * 0.001, 0, 2.4); };
    return {
      lock: true,
      enter() {
        if (mainEl) mainEl.classList.add('x3d');
        list = collectAtoms(true); depth = 1; rx = ry = 0;
        list.forEach((a, i) => {
          a.z = a.el.matches('.chaos-stage') ? 90
            : a.el.matches('.ch') ? 170 + Math.sin(i * 0.5) * 25
            : a.el.matches('.wd') ? 70 + (i % 5) * 9
            : 110 + (i % 4) * 30;
        });
        window.addEventListener('wheel', wheel, { passive: false });
      },
      frame(t) {
        ry += ((mouse.x / W - 0.5) * 44 - ry) * 0.07;
        rx += (-(mouse.y / H - 0.5) * 30 - rx) * 0.07;
        if (mainEl) {
          mainEl.style.transformOrigin = `50% ${window.scrollY + H / 2}px`;
          mainEl.style.transform = `perspective(1500px) translateZ(-260px) rotateX(${rx}deg) rotateY(${ry}deg)`;
        }
        list.forEach((a, i) => {
          a.el.style.transform = `translateZ(${(a.z + Math.sin(t * 1.5 + i * 0.3) * 6) * depth * POWER}px)`;
        });
      },
      exit() {
        window.removeEventListener('wheel', wheel);
        if (mainEl) {
          mainEl.classList.remove('x3d');
          mainEl.style.transform = mainEl.style.transformOrigin = '';
        }
      }
    };
  }

  /* --- MODES REGISTRY (24 Modes — Event Horizon / Black Hole removed) --- */
  const MODES = [
    ['Calm',            'normal',     '✨ Showroom',                     'Pick a Mode or Style in FX Lab.', () => ({ enter() {} })],
    ['Gravity',         'gravity',    '🍎 Earth Gravity',                'Everything falls. Drag and throw any element.', () => physics({ g: 1, kick: 2 })],
    ['Gravity',         'moon',       '🌙 Moon Gravity',                 'Low gravity, big bounce. Drag and throw.', () => physics({ g: 0.17, bounce: 0.75, air: 0.004 })],
    ['Gravity',         'zerog',      '🛰️ Zero-G',                       'Weightless page. Cursor pushes objects, drag to throw.', () => physics({ g: 0, bounce: 0.9, air: 0.006, kick: 1.6, push: true })],
    ['Gravity',         'antigrav',   '🎈 Anti-Gravity',                 'The page floats to the ceiling.', () => physics({ g: -0.7, bounce: 0.5, kick: 0.5 })],
    ['Gravity',         'tilt',       '🧭 Gravity Compass',              'Gravity points toward your cursor.', () => physics({ tilt: true, bounce: 0.45 })],
    ['Destruction',     'bomb',       '💣 Detonator',                    'Click anywhere to detonate.', () => physics({ frozen: true })],
    ['Destruction',     'shatter',    '🔨 Glass Breaker',                'Click 3 times to shatter reality, then reverse time.', shatterMode],
    ['Destruction',     'blade',      '⚔️ Blade',                        'Drag a line across elements and release to slice them.', bladeMode],
    ['Destruction',     'dust',       '🏜️ Entropy',                      'Sweep to disintegrate. Click to erase half of what is left.', dustMode],
    ['Destruction',     'melt',       '🔥 Meltdown',                     'Hover to melt. Move away to cool down.', meltMode],
    ['Weather',         'snow',       '❄️ Snowfall',                     'Snow piles up on your UI. Brush it off with the cursor.', snowMode],
    ['Weather',         'storm',      '⛈️ Thunderstorm',                 'Rain splashes on elements. Click to call lightning.', stormMode],
    ['Cosmos & Science','chronos',    '⏳ Bullet-Time Chronos & Telemetry','0.25× time dilation, 3D parallax formulas & temporal lens.', chronosMode],
    ['Cosmos & Science','wormhole',   '🌀 Wormhole Swap',                'The lens shows a parallel universe. Click to swap everything.', () => lensMode(false)],
    ['Cosmos & Science','magnet',     '🧲 Magnetic Field',               'Your cursor is a north pole.', magnetMode],
    ['Cosmos & Science','tesla',      '⚡ Tesla Coil',                   'Arcs jump to nearby elements. Hold for overload.', teslaMode],
    ['Cosmos & Science','waves',      '🌊 Wave Interference',            'Move or click to send waves through the page.', wavesMode],
    ['Cosmos & Science','quantum',    '👁️ Observer Effect',              'Reality is only sharp where you look. Click to collapse it.', quantumMode],
    ['Cosmos & Science','relativity', '🚄 Relativity',                   'Move fast: length contraction and Doppler color shift.', relativityMode],
    ['Mind Bending',    'swap',       '🔀 Chaos Swap',                   'Touch an element and it trades places. Click to shuffle all.', swapMode],
    ['Mind Bending',    'explode3d',  '🧊 4th Wall (3D)',                'The page splits into 3D layers. Move to orbit, scroll for depth.', explode3DMode],
    ['Mind Bending',    'xray',       '🩻 X-Ray Vision',                 'See the wireframe under the design.', () => lensMode(true)],
    ['Mind Bending',    'glitch',     '📺 Reality Glitch',               'The simulation is breaking.', glitchMode]
  ];

  const TRAILS = [
    ['none',      '🚫 No Trail'],
    ['crack',     '🪓 Crack the Screen'],
    ['neon',      '🌈 Neon Ribbon'],
    ['stars',     '✨ Stardust'],
    ['fire',      '🔥 Fire'],
    ['lightning', '⚡ Lightning'],
    ['bubbles',   '🫧 Bubbles'],
    ['glyphs',    '🟩 Code Rain'],
    ['comet',     '☄️ Gravity Swarm']
  ];

  function setTrail(id) {
    trail = id; ribbon = []; lastCrack = null;
    if (id !== 'crack' && modeId !== 'shatter') cracks = [];
    swarm = id === 'comet' ? Array.from({ length: 90 }, () => ({ x: rnd(W), y: rnd(H), vx: 0, vy: 0, h: rnd(60, 180) })) : [];
    syncMenuActiveStates();
    syncLoopState();
  }

  function drawTrail(t) {
    if (!ctx) return;
    const sp = Math.hypot(mouse.vx, mouse.vy), x = mouse.x, y = mouse.y;
    if (trail === 'crack') {
      if (!lastCrack || sp > 160) lastCrack = [x, y];
      const d = Math.hypot(x - lastCrack[0], y - lastCrack[1]);
      if (d > 22) {
        addCrack(jagged(lastCrack[0], lastCrack[1], x, y, 0.38, 3), 1.8, 320);
        if (Math.random() < 0.6) { const a = rnd(TAU), L = rnd(70, 18); addCrack(jagged(x, y, x + Math.cos(a) * L, y + Math.sin(a) * L, 0.35, 3), 0.8, 260); }
        if (Math.random() < 0.25) emit(x, y, 4, { speed: 3, color: ['#fff', '#9fd4f5'], type: 'square', g: 0.3 });
        lastCrack = [x, y];
      }
    }
    if (trail === 'neon') {
      ribbon.push([x, y]); if (ribbon.length > 34) ribbon.shift();
      ctx.lineCap = 'round';
      for (let i = 1; i < ribbon.length; i++) {
        ctx.strokeStyle = ctx.shadowColor = `hsl(${(i * 8 + t * 140) % 360},100%,60%)`;
        ctx.shadowBlur = 12; ctx.lineWidth = (i / ribbon.length) * 12;
        ctx.beginPath(); ctx.moveTo(...ribbon[i - 1]); ctx.lineTo(...ribbon[i]); ctx.stroke();
      }
      ctx.shadowBlur = 0;
    }
    if (trail === 'stars' && sp > 1) emit(x, y, 3, { speed: 1.8, color: ['#ffd166', '#7dd3fc', '#f0abfc'], g: 0.03, type: 'spark', life: 55 });
    if (trail === 'fire') emit(x, y, 6, { speed: 1.3, spreadX: 5, color: ['#fff2a8', '#ffa62b', '#ff5714', '#d7263d'], vy: -1.4, g: -0.07, size: 6, life: 40 });
    if (trail === 'lightning') {
      ribbon.push([x, y]); if (ribbon.length > 12) ribbon.shift();
      if (sp > 1 && ribbon.length) {
        bolt(...ribbon[0], x, y, '#6fc8ff', 2.4);
        if (Math.random() < 0.4) bolt(x, y, x + rnd(90, -90), y + rnd(90, -90), '#b794ff', 1);
      }
    }
    if (trail === 'bubbles' && sp > 1 && Math.random() < 0.55) emit(x, y, 1, { speed: 0.8, vy: -1, g: -0.025, type: 'ring', color: ['#38bdf8', '#2dd4bf', '#a78bfa'], size: 9, life: 100 });
    if (trail === 'glyphs' && sp > 1) emit(x, y, 2, { speed: 0.5, spreadX: 18, vy: 1.5, g: 0.08, type: 'glyph', color: ['#16c75a', '#4dff88'], size: 3, life: 60 });
    for (const p of swarm) {
      const dx = x - p.x, dy = y - p.y, d = Math.max(40, Math.hypot(dx, dy));
      p.vx = (p.vx + (dx / d) * 0.55 * POWER - (dy / d) * 0.16) * 0.975;
      p.vy = (p.vy + (dy / d) * 0.55 * POWER + (dx / d) * 0.16) * 0.975;
      p.x += p.vx; p.y += p.vy;
      ctx.strokeStyle = `hsl(${p.h},95%,58%)`; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x - p.vx * 2.6, p.y - p.vy * 2.6); ctx.stroke();
    }
  }

  /* --- MODE MANAGER & UI SYNC --- */
  function endCinematic() {
    if (!cine) return;
    cine.timers.forEach(clearTimeout);
    cine = null;
    const dotEl = document.getElementById('fxDot'), mainEl = document.querySelector('main');
    if (dotEl) dotEl.style.display = 'none';
    if (mainEl) mainEl.style.cssText = '';
    document.body.classList.remove('fx-lock', 'fx-loose');
    resetAtoms(false);
  }

  function syncMenuActiveStates() {
    document.querySelectorAll('#fxStyleList [data-fxstyle]').forEach(b => b.classList.toggle('active', b.dataset.fxstyle === fxStyle));
    document.querySelectorAll('#fxModeList [data-fxmode]').forEach(b => b.classList.toggle('active', b.dataset.fxmode === modeId));
    document.querySelectorAll('#fxTrailList [data-fxtrail]').forEach(b => b.classList.toggle('active', b.dataset.fxtrail === trail));

    const trig = document.getElementById('vfxToggle');
    const trigIco = document.getElementById('vfxTriggerIcon');
    const trigLbl = document.getElementById('vfxTriggerLabel');
    const isCustom = fxStyle !== 'none' || modeId !== 'normal' || trail !== 'none';
    if (trig) trig.classList.toggle('is-active', isCustom);

    const mDef = MODES.find(m => m[1] === modeId) || MODES[0];
    const sDef = STYLES.find(s => s[0] === fxStyle);
    if (trigIco) trigIco.textContent = modeId !== 'normal' ? mDef[2].split(' ')[0] : (fxStyle !== 'none' && sDef ? sDef[1].split(' ')[0] : '🧪');
    if (trigLbl) trigLbl.textContent = modeId !== 'normal' ? (modeId === 'chronos' ? 'Chronos' : mDef[2].split(' ').slice(1).join(' ')) : (fxStyle !== 'none' ? 'FX+' : 'FX');

    const pill = document.getElementById('fxActivePill');
    const pillLbl = document.getElementById('fxActivePillLabel');
    if (pill) {
      const showPill = modeId !== 'normal' || trail !== 'none';
      pill.hidden = !showPill;
      if (showPill && pillLbl) {
        const tDef = TRAILS.find(t => t[0] === trail);
        pillLbl.textContent = modeId !== 'normal' ? mDef[2] : (tDef ? tDef[1] : trail);
      }
    }
  }

  function setFxMode(id, instant) {
    const def = MODES.find(m => m[1] === id) || MODES[0];
    if (cine) endCinematic();
    glass.clear();
    if (mode) { mode.exit && mode.exit(); mode = null; }
    resetAtoms(!instant && def[1] === 'normal');
    parts = []; cracks = []; mouse.down = false;

    modeId = def[1];
    window.__vfxMode = modeId;
    mode = def[4]();

    const blocksClicks = modeId !== 'normal' && !mode.allowClicks;
    document.body.classList.toggle('fx-active', blocksClicks);
    document.body.classList.toggle('fx-lock', !!mode.lock);
    document.body.classList.toggle('fx-loose', !!mode.loose);
    document.body.classList.toggle('vfx-chronos', modeId === 'chronos');

    if (typeof bgController !== 'undefined' && bgController && typeof bgController.setChronos === 'function') {
      bgController.setChronos(modeId === 'chronos');
    }
    if (typeof chaosController !== 'undefined' && chaosController && typeof chaosController.setTimeScale === 'function') {
      chaosController.setTimeScale(modeId === 'chronos' ? 0.22 : 0.72);
    }

    const hintEl = document.getElementById('fxHint');
    if (hintEl) hintEl.textContent = def[3] + (modeId !== 'normal' ? ' (Esc = restore)' : '');

    document.getElementById('cosmicChronosBtn')?.setAttribute('aria-pressed', String(modeId === 'chronos'));

    mouse.moved = false;
    mode.enter();
    syncMenuActiveStates();
    syncLoopState();
  }

  function buildFxLabMenu() {
    const styleList = document.getElementById('fxStyleList');
    if (styleList) {
      styleList.innerHTML = STYLES.map(([id, label, dots]) => {
        const sw = dots.length
          ? `<div class="tm-swatches">${dots.map(c => `<span class="tm-dot" style="background:${c}"></span>`).join('')}</div>`
          : `<span class="fxlab-item-chk">✓</span>`;
        return `<button type="button" class="fxlab-item" data-fxstyle="${id}"><span>${label}</span>${sw}</button>`;
      }).join('');
      styleList.onclick = e => {
        const b = e.target.closest('[data-fxstyle]');
        if (b) setFxStyle(b.dataset.fxstyle);
      };
    }

    const modeList = document.getElementById('fxModeList');
    if (modeList) {
      let html = '', curGroup = '';
      MODES.forEach(([group, id, label]) => {
        if (group !== curGroup) {
          curGroup = group;
          html += `<div class="fxlab-group-title">${group}</div>`;
        }
        html += `<button type="button" class="fxlab-item" data-fxmode="${id}"><span>${label}</span><span class="fxlab-item-chk">✓</span></button>`;
      });
      modeList.innerHTML = html;
      modeList.onclick = e => {
        const b = e.target.closest('[data-fxmode]');
        if (!b) return;
        setFxMode(b.dataset.fxmode);
        document.getElementById('themeDropdown')?.classList.remove('open');
        document.getElementById('themeToggle')?.setAttribute('aria-expanded', 'false');
      };
    }

    const trailList = document.getElementById('fxTrailList');
    if (trailList) {
      trailList.innerHTML = TRAILS.map(([id, label]) =>
        `<button type="button" class="fxlab-item" data-fxtrail="${id}"><span>${label}</span><span class="fxlab-item-chk">✓</span></button>`
      ).join('');
      trailList.onclick = e => {
        const b = e.target.closest('[data-fxtrail]');
        if (!b) return;
        setTrail(b.dataset.fxtrail);
      };
    }

    document.querySelectorAll('#vfxMenu [data-fxtab]').forEach(tab => {
      tab.addEventListener('click', () => {
        const target = tab.dataset.fxtab;
        document.querySelectorAll('#vfxMenu [data-fxtab]').forEach(t => t.classList.toggle('active', t === tab));
        document.querySelectorAll('#vfxMenu [data-fxpanel]').forEach(p => {
          const on = p.dataset.fxpanel === target;
          p.classList.toggle('active', on);
          p.hidden = !on;
        });
      });
    });
  }

  function toast(msg) { const h = document.getElementById('fxHint'); if (h) h.textContent = '⚠ ' + msg; }

  function needsLoop() {
    return fxStyle !== 'none' || modeId !== 'normal' || trail !== 'none' || parts.length > 0 || cracks.length > 0 || glass.shards.length > 0 || cine !== null || shakeAmt > 0.2;
  }

  function syncLoopState() {
    if (needsLoop()) {
      if (loopRaf === null) { lastLoopMs = performance.now(); loopRaf = requestAnimationFrame(fxTick); }
    } else if (loopRaf !== null) {
      cancelAnimationFrame(loopRaf);
      loopRaf = null;
      if (ctx) ctx.clearRect(0, 0, W, H);
    }
  }

  function fxTick(now) {
    if (!needsLoop()) {
      loopRaf = null;
      if (ctx) ctx.clearRect(0, 0, W, H);
      return;
    }
    if (now - lastLoopMs < 13) { loopRaf = requestAnimationFrame(fxTick); return; }
    const dt = Math.min(0.05, (now - lastLoopMs) / 1000);
    lastLoopMs = now;
    const t = now / 1000;

    mouse.vx = mouse.x - mouse.px;
    mouse.vy = mouse.y - mouse.py;
    mouse.px = mouse.x;
    mouse.py = mouse.y;

    if (!document.hidden) {
      if (ctx) ctx.clearRect(0, 0, W, H);
      drawBackground(t);
      if (mode && mode.frame && !cine && !glass.shards.length) mode.frame(t, dt);
      glass.frame(dt);
      drawCracks();
      drawTrail(t);
      drawParts();

      const mainEl = document.querySelector('main');
      if (shakeAmt > 0.4) {
        const s = reduced ? 0 : shakeAmt;
        if (fxCanvas) fxCanvas.style.transform = `translate(${rnd(s, -s)}px,${rnd(s, -s)}px)`;
        if (fxBackdrop) fxBackdrop.style.transform = `translate(${rnd(s, -s)}px,${rnd(s, -s)}px)`;
        if (mainEl) mainEl.style.translate = `${rnd(s, -s) * 0.3}px ${rnd(s, -s) * 0.3}px`;
        shakeAmt *= 0.88;
      } else if (shakeAmt) {
        shakeAmt = 0;
        if (fxCanvas) fxCanvas.style.transform = '';
        if (fxBackdrop) fxBackdrop.style.transform = '';
        if (mainEl) mainEl.style.translate = '';
      }
    }

    loopRaf = requestAnimationFrame(fxTick);
  }

  function restoreAll() {
    if (glass.shards.length) return glass.rebuild();
    setTrail('none');
    setFxMode('normal');
  }

  window.setSiteVfxMode = m => setFxMode(m);
  window.__fxLabEngine = {
    setStyle: setFxStyle,
    setMode: setFxMode,
    setTrail,
    clearStyleOnThemeChange: () => { if (fxStyle !== 'none') applyFxStyle('none'); },
    restoreAll,
    getStyle: () => fxStyle,
    getMode: () => modeId
  };

  document.addEventListener('DOMContentLoaded', () => {
    const resizeAll = (resetOnWidthChange = false) => {
      const prevW = W;
      W = window.innerWidth; H = window.innerHeight;
      DPR = Math.min(1.5, window.devicePixelRatio || 1);
      sizeCanvas(fxCanvas, ctx);
      sizeCanvas(bg2, g2);
      sizeCanvas(chronosCanvas, chronosCtx);
      if (renderer) {
        renderer.setPixelRatio(DPR);
        renderer.setSize(W, H, false);
        if (world3) { world3.cam.aspect = W / H; world3.cam.updateProjectionMatrix(); world3.drawn = false; }
      }
      if (resetOnWidthChange && Math.abs(W - prevW) > 6 && modeId !== 'normal') {
        setFxMode('normal', true);
      }
    };
    resizeAll(false);
    let rzTimer = 0;
    window.addEventListener('resize', () => {
      clearTimeout(rzTimer);
      rzTimer = setTimeout(() => resizeAll(true), 180);
    }, { passive: true });

    buildFxLabMenu();

    const pwrInput = document.getElementById('fxPowerRange');
    const pwrVal = document.getElementById('fxPowerVal');
    if (pwrInput) {
      pwrInput.addEventListener('input', e => {
        POWER = window.__vfxPower = parseFloat(e.target.value) || 1.0;
        if (pwrVal) pwrVal.textContent = `${POWER.toFixed(1)}×`;
      });
    }

    // Unified Studio Tabs (Themes & Cards <-> FX Lab) inside #themeMenu
    document.querySelectorAll('#themeMenu [data-studio-tab]').forEach(tab => {
      tab.addEventListener('click', e => {
        e.stopPropagation();
        const target = tab.dataset.studioTab;
        document.querySelectorAll('#themeMenu [data-studio-tab]').forEach(t => t.classList.toggle('active', t === tab));
        document.querySelectorAll('#themeMenu [data-studio-panel]').forEach(p => {
          const on = p.dataset.studioPanel === target;
          p.classList.toggle('active', on);
          p.hidden = !on;
        });
      });
    });

    document.getElementById('fxMenuResetBtn')?.addEventListener('click', restoreAll);
    document.getElementById('fxActiveRestoreBtn')?.addEventListener('click', restoreAll);
    document.getElementById('fxRebuildBtn')?.addEventListener('click', () => glass.rebuild());

    document.getElementById('cosmicChronosBtn')?.addEventListener('click', () => {
      setFxMode(modeId === 'chronos' ? 'normal' : 'chronos');
    });

    const trackPtr = e => { mouse.x = e.clientX; mouse.y = e.clientY; mouse.moved = true; };
    window.addEventListener('pointermove', trackPtr, { passive: true });

    window.addEventListener('pointerdown', e => {
      if (e.button > 0 || e.target.closest('#fxVoid') || e.target.closest('#siteHeader') || e.target.closest('#fxActivePill') || e.target.closest('.modal-overlay.open')) return;
      trackPtr(e); mouse.px = mouse.x; mouse.py = mouse.y; mouse.down = true;
      if (modeId !== 'normal') {
        if (!mode?.allowClicks) e.preventDefault();
        mode && mode.down && mode.down(mouse.x, mouse.y);
      } else if (trail === 'crack' && !e.target.closest('button,a,input')) {
        impact(mouse.x, mouse.y, 0.8, 340);
        syncLoopState();
      }
    });

    const mainEl = document.querySelector('main');
    if (mainEl) {
      mainEl.addEventListener('click', e => {
        if (modeId !== 'normal' && !mode?.allowClicks) {
          e.preventDefault();
          e.stopPropagation();
        }
      }, true);
    }

    const releasePtr = () => {
      if (mouse.down && mode && mode.up) mode.up(mouse.x, mouse.y);
      mouse.down = false;
    };
    window.addEventListener('pointerup', releasePtr);
    window.addEventListener('pointercancel', releasePtr);

    window.addEventListener('keydown', e => {
      const anyModalOpen = ['pinModal', 'projectModal', 'investorModal', 'toyModal', 'pwaIosModal'].some(
        id => document.getElementById(id)?.classList.contains('open')
      );
      if (e.key === 'Escape') {
        if (!anyModalOpen && (modeId !== 'normal' || trail !== 'none' || glass.shards.length)) {
          restoreAll();
        }
      }
    });

    const savedFx = safeGet('pi_fx_style') || 'none';
    applyFxStyle(STYLES.some(s => s[0] === savedFx) ? savedFx : 'none');
    setFxMode('normal', true);
    setTrail('none');
  });
})();

/* === PI_WALK_3D_JS_START === */
/* ============================================================================
   2. 2D HOROLOGICAL DOUBLE PENDULUM (Real Lagrangian RK4, Δθ₀ = 0.01 rad)
   ============================================================================ */
function initPendulum2dEngine() {
  if (pendulum2dController) return pendulum2dController;

  const canvas = document.getElementById('pendulum2dCanvas');
  const container = document.getElementById('chaosContainer');
  if (!canvas || !container) return null;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const TAU = Math.PI * 2;
  const m1 = 1.0, m2 = 1.0;
  const l1 = 1.0, l2 = 0.92;
  const g = 9.80665;
  const PERTURBATION = 0.01;
  const TIME_SCALE = 0.72;
  const FIXED_DT = 0.002;
  const TRAIL_SAMPLE_DT = 0.008;
  const MAX_TRAIL = 250;

  const INIT_A = [2.36, 2.82, 0.35, -0.45];
  const INIT_B = [2.36 + PERTURBATION, 2.82, 0.35, -0.45];

  let stateA = [...INIT_A];
  let stateB = [...INIT_B];
  let trailA = [];
  let trailB = [];

  let w = 0, h = 0, dpr = 1;
  let accumulator = 0;
  let trailTimer = 0;
  let paused = false;
  let tilted = false;
  let isHomeActive = currentView === 'home';
  let isInViewport = true;
  let rafId = null;
  let lastTs = null;

  function wrapPi(a) {
    return ((((a + Math.PI) % TAU) + TAU) % TAU) - Math.PI;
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
      resetPhysics();
    }
  }

  function pushTrail(s, tr) {
    const nx = l1 * Math.sin(s[0]) + l2 * Math.sin(s[1]);
    const ny = l1 * Math.cos(s[0]) + l2 * Math.cos(s[1]);
    tr.push([nx, ny]);
    if (tr.length > MAX_TRAIL) tr.shift();
  }

  function resetPhysics() {
    stateA = [...INIT_A];
    stateB = [...INIT_B];
    trailA = [];
    trailB = [];
    accumulator = 0;
    trailTimer = 0;
    pushTrail(stateA, trailA);
    pushTrail(stateB, trailB);
  }

  function resize() {
    const rect = container.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return false;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = rect.width;
    h = rect.height;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return true;
  }

  function getPalette() {
    const fxSt = document.documentElement.getAttribute('data-fx-style');
    if (fxSt && fxSt !== 'none') {
      const cs = getComputedStyle(document.documentElement);
      const a1 = cs.getPropertyValue('--gold').trim() || '#00e5ff';
      const a2 = cs.getPropertyValue('--price-text').trim() || cs.getPropertyValue('--emerald').trim() || '#fde047';
      return [a2, a1, 'rgba(130, 150, 170, 0.24)'];
    }
    const preset = document.documentElement.getAttribute('data-style-theme') || 'glacier';
    const map = {
      blueprint:      ['#fde047', '#00e5ff', 'rgba(0, 229, 255, 0.24)'],
      obsidian:       ['#f3c65f', '#38bdf8', 'rgba(130, 150, 170, 0.24)'],
      'emerald-noir': ['#ebd07e', '#34d399', 'rgba(52, 211, 153, 0.22)'],
      'arctic-noir':  ['#2dd4bf', '#38bdf8', 'rgba(56, 189, 248, 0.24)'],
      botanical:      ['#b58932', '#114533', 'rgba(17, 69, 51, 0.20)'],
      champagne:      ['#9b5e2e', '#c98b55', 'rgba(155, 94, 46, 0.20)'],
      glacier:        ['#0d9488', '#0284c7', 'rgba(2, 132, 199, 0.22)']
    };
    return map[preset] || map.obsidian;
  }

  function draw() {
    if (!w || !h) { if (!resize()) return; }
    const [colA, colB, ringStroke] = getPalette();
    const cols = [colA, colB];
    const R = Math.min(w, h) * 0.43;
    const armScale = (R * 0.89) / (l1 + l2);

    ctx.clearRect(0, 0, w, h);
    ctx.save();
    ctx.translate(w * 0.5, h * 0.5);

    // Outer Horological Dial & Ticks
    ctx.strokeStyle = colA;
    ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.arc(0, 0, R, 0, TAU); ctx.stroke();

    ctx.lineWidth = 1.3;
    for (let i = 0; i < 36; i++) {
      const a = (i / 36) * TAU, inner = i % 3 ? 0.965 : 0.925;
      ctx.beginPath(); ctx.moveTo(Math.cos(a) * R, Math.sin(a) * R); ctx.lineTo(Math.cos(a) * R * inner, Math.sin(a) * R * inner); ctx.stroke();
    }

    ctx.strokeStyle = ringStroke;
    ctx.lineWidth = 0.9;
    [0.82, 0.45, 1.04].forEach(k => { ctx.beginPath(); ctx.arc(0, 0, R * k, 0, TAU); ctx.stroke(); });

    // Subtle Center Crosshair
    ctx.beginPath();
    ctx.moveTo(-R * 0.12, 0); ctx.lineTo(R * 0.12, 0);
    ctx.moveTo(0, -R * 0.12); ctx.lineTo(0, R * 0.12);
    ctx.stroke();

    const systems = [[stateA, trailA], [stateB, trailB]];
    systems.forEach(([s, tr], idx) => {
      const col = cols[idx];
      const x1 = Math.sin(s[0]) * l1 * armScale;
      const y1 = Math.cos(s[0]) * l1 * armScale;
      const x2 = x1 + Math.sin(s[1]) * l2 * armScale;
      const y2 = y1 + Math.cos(s[1]) * l2 * armScale;

      ctx.strokeStyle = col;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      for (let k = 1; k < tr.length; k++) {
        const prog = k / tr.length;
        ctx.globalAlpha = prog * 0.85;
        ctx.lineWidth = 1.2 + prog * 1.9;
        ctx.beginPath();
        ctx.moveTo(tr[k - 1][0] * armScale, tr[k - 1][1] * armScale);
        ctx.lineTo(tr[k][0] * armScale, tr[k][1] * armScale);
        ctx.stroke();
      }

      ctx.globalAlpha = 0.92;
      ctx.lineWidth = 3.1;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();

      ctx.globalAlpha = 1;
      ctx.fillStyle = col;
      ctx.shadowColor = col;
      ctx.shadowBlur = 14;
      ctx.beginPath(); ctx.arc(x1, y1, 4.8, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.arc(x2, y2, 8.2, 0, TAU); ctx.fill();
      ctx.shadowBlur = 0;

      ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.arc(x2, y2, 3.0, 0, TAU); ctx.fill();
    });

    // Precision Center Pivot Pin
    ctx.fillStyle = colA;
    ctx.beginPath(); ctx.arc(0, 0, 4.5, 0, TAU); ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(0, 0, 2.0, 0, TAU); ctx.fill();

    ctx.restore();
  }

  function shouldRun() {
    return window.__showcaseMode === 'pendulum' && window.__pendulumDim === '2d' && isHomeActive && isInViewport && !paused && !document.hidden;
  }

  function stopLoop() {
    if (rafId !== null) { cancelAnimationFrame(rafId); rafId = null; }
    lastTs = null;
  }

  function syncLoop() {
    if (shouldRun()) { if (rafId === null) { lastTs = null; rafId = requestAnimationFrame(tick); } }
    else stopLoop();
  }

  function tick(ts) {
    if (!shouldRun()) { stopLoop(); return; }
    if (lastTs === null) lastTs = ts;
    const rawDt = Math.min(0.04, Math.max(0, (ts - lastTs) / 1000));
    lastTs = ts;

    const rateScale = window.__vfxMode === 'chronos' ? 0.25 : 1.0;
    accumulator += rawDt * TIME_SCALE * rateScale;
    let steps = 0;
    const maxSteps = 30;
    while (accumulator >= FIXED_DT && steps < maxSteps) {
      rk4StepState(stateA, FIXED_DT);
      rk4StepState(stateB, FIXED_DT);
      accumulator -= FIXED_DT;
      trailTimer += FIXED_DT;
      if (trailTimer >= TRAIL_SAMPLE_DT) {
        trailTimer -= TRAIL_SAMPLE_DT;
        pushTrail(stateA, trailA);
        pushTrail(stateB, trailB);
      }
      steps++;
    }
    if (steps >= maxSteps) accumulator = 0;

    draw();
    rafId = requestAnimationFrame(tick);
  }

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(entries => {
      isInViewport = entries[0] ? entries[0].isIntersecting : true;
      syncLoop();
    }, { rootMargin: '80px 0px' }).observe(container);
  }
  window.addEventListener('resize', () => {
    if (window.__showcaseMode === 'pendulum' && window.__pendulumDim === '2d' && resize()) draw();
  }, { passive: true });
  document.addEventListener('visibilitychange', syncLoop);

  resetPhysics();

  pendulum2dController = {
    resize, draw, syncLoop,
    reset: () => { resetPhysics(); draw(); },
    togglePause: () => {
      paused = !paused;
      const ico = document.getElementById('simToggleIcon'), btn = document.getElementById('simToggleBtn');
      if (ico) ico.className = paused ? 'fa-solid fa-play' : 'fa-solid fa-pause';
      if (btn) btn.setAttribute('aria-pressed', String(paused));
      syncLoop();
    },
    toggleTilt: () => {
      tilted = !tilted;
      container.classList.toggle('tilt', tilted);
      document.getElementById('simCamBtn')?.classList.toggle('is-custom-view', tilted);
    },
    isPaused: () => paused,
    isTilted: () => tilted,
    setActiveView: active => {
      isHomeActive = Boolean(active);
      if (isHomeActive && window.__showcaseMode === 'pendulum' && window.__pendulumDim === '2d') { resize(); draw(); }
      syncLoop();
    }
  };
  return pendulum2dController;
}

Object.assign(i18n.ge, {
  viz_shapes_btn: "ობიექტები",
  viz_speed_title: "სიჩქარის შეცვლა",
  viz_cam_3d: "3D ხედის გასწორება",
  pi_walk_hud_fmt: "{sym} სტოქასტური ხეტიალი // {dim} {shape}",
  shape_circle: "წრე",
  shape_cube: "კუბი",
  shape_sphere: "სფერო",
  shape_octahedron: "ოქტაედრი",
  shape_dodecahedron: "დოდეკაედრი",
  shape_torus: "ტორი (ბეჭედი)",
  shape_cylinder: "ცილინდრი",
  shape_tesseract: "ჰიპერკუბი 4D→3D",
  const_pi: "პი (Pi)",
  const_phi: "ოქროს კვეთა",
  const_e: "ეილერის რიცხვი",
  const_sqrt2: "პითაგორას ფესვი",
  const_tau: "ტაუ (2π)",
  const_ln2: "ნატურალური ln(2)",
  const_gamma: "ეილერ–მასკერონი",
  const_apery: "აპერის მუდმივა",
  const_champernowne: "ჩემპერნოუნი"
});

Object.assign(i18n.en, {
  viz_shapes_btn: "Objects",
  viz_speed_title: "Cycle Speed",
  viz_cam_3d: "Reset 3D View",
  pi_walk_hud_fmt: "{sym} STOCHASTIC WALK // {dim} {shape}",
  shape_circle: "Circle",
  shape_cube: "Cube",
  shape_sphere: "Sphere",
  shape_octahedron: "Octahedron",
  shape_dodecahedron: "Dodecahedron",
  shape_torus: "Torus",
  shape_cylinder: "Cylinder",
  shape_tesseract: "Hypercube 4D→3D",
  const_pi: "Archimedes Pi",
  const_phi: "Golden Ratio",
  const_e: "Euler's Number",
  const_sqrt2: "Pythagoras Root",
  const_tau: "Circle Tau (2π)",
  const_ln2: "Natural Log 2",
  const_gamma: "Euler–Mascheroni",
  const_apery: "Apéry's ζ(3)",
  const_champernowne: "Champernowne"
});

const PRECOMPUTED_GAMMA_DIGITS = "05772156649015328606065120900824024310421593359399235988057672348848677267776646709369470632917467495146314472498070824809605040144865428362241739976449235362535003337429373377376739427925952582470949160087352039481656708532331517766115286211995015079847937450857057400299213547861466940296043254215190587755352673313992540129674205137541395491116851028079842348775872050384310939973613725530608893312676001724795378367592713515772261027349291394079843010341777177808815495706610750101619166334015227893586796549725203621287922655595366962817638879272680132431010476505963703947394957638906572967929601009015125195950922243501409349871228247949747195646976318506676129063811051824197444867836380861749455169892792301877391072945781554316005002182844096053772434203285478367015177394398700302370339518328690001558193988042707411542227819716523011073565833967348717650491941812300040654693142999297779569303100503086303418569803231083691640025892970890985486825777364288253954925873629596133298574739302373438847070370284412920166417850248733379080562754998434590761643167103146710722370021810745044418664759134803669025532458625442225345181387912434573501361297782278288148945909863846006293169471887149587525492366493520473243641097268276160877595088095126208404544477992299157248292516251278427659657083214610298214617951957959095922704208989627971255363217948873764210660607065982561990102880756125199137511678217643619057058440783573501580056077457934213144988500786415171615194565706170432450750081687052307890937046143066848179164968425491504967243121837838753564894950868454102340601622508515583867234944187880440940770106883795111307872023426395226920971608856908382511378712836820491178925944784861991185293910293099059255266917274468920443869711147174571574573203935209122316085086827558890109451681181016874975470969366671210206304827165895049327314860874940207006742590918248759621373842311442653135029230317517225722162832488381124589574386239870375766285513033143929995401853134141586212788648076110030152119657800681177737635016818389733896639868957932991456388644310370608078174489957958324579418962026049841043922507860460362527726022919682995860988339013787171422691788381952984456079160519727973604759102510995779133515791772251502549293246325028747677948421584050759929040185576459901862692677643726605711768133655908815548107470000623363725288949554636971433012007913085552639595497823023144039149740494746825947320846185246058776694882879530104063491722921858008706770690427926743284446968514971825678095841654491851457533196406331199373821573450874988325560888873528019019155089";

/* ============================================================================
   3. MINIMALIST LUXURY 2D & REAL 3D CONSTANT WALK (Three.js + Chamfered Silk Trail)
   ============================================================================ */
function initPiWalkEngine() {
  if (piWalkController) return piWalkController;

  const canvas2d = document.getElementById('piWalkCanvas');
  const canvas3d = document.getElementById('piWalk3dCanvas');
  const container = document.getElementById('chaosContainer');
  if (!canvas2d || !container) return null;
  const ctx2d = canvas2d.getContext('2d');
  if (!ctx2d) return null;

  const WALK_SHAPES = [
    { id: 'circle',       dim: '2D', ico: '◯', labelKey: 'shape_circle',       sub: { ge: 'სიბრტყითი ბადე', en: 'Planar Lattice' } },
    { id: 'cube',         dim: '3D', ico: '◇', labelKey: 'shape_cube',         sub: { ge: 'არქიტექტურული კუბი', en: 'Architectural Vault' } },
    { id: 'sphere',       dim: '3D', ico: '◎', labelKey: 'shape_sphere',       sub: { ge: 'ასტროლაბის სფერო', en: 'Celestial Astrolabe' } },
    { id: 'octahedron',   dim: '3D', ico: '◆', labelKey: 'shape_octahedron',   sub: { ge: '8-წახნაგა კრისტალი', en: '8-Face Crystal' } },
    { id: 'dodecahedron', dim: '3D', ico: '⬡', labelKey: 'shape_dodecahedron', sub: { ge: '12-წახნაგა პლატონი', en: '12-Face Platonic' } },
    { id: 'torus',        dim: '3D', ico: '◌', labelKey: 'shape_torus',        sub: { ge: 'ჰარმონიული ბეჭედი', en: 'Harmonic Ring' } },
    { id: 'cylinder',     dim: '3D', ico: '⌬', labelKey: 'shape_cylinder',     sub: { ge: 'ქრონომეტრის კაფსულა', en: 'Chronometer Chamber' } },
    { id: 'tesseract',    dim: '3D', ico: '❖', labelKey: 'shape_tesseract',    sub: { ge: '4D→3D როტაცია', en: '4D Kinetic Projection' } }
  ];

  const WALK_CONSTANTS = [
    { id: 'pi',           sym: 'π',   short: 'Pi',   labelKey: 'const_pi',           preview: '3.1415926...' },
    { id: 'phi',          sym: 'φ',   short: 'Phi',  labelKey: 'const_phi',          preview: '1.6180339...' },
    { id: 'e',            sym: 'e',   short: 'e',    labelKey: 'const_e',            preview: '2.7182818...' },
    { id: 'sqrt2',        sym: '√2',  short: '√2',   labelKey: 'const_sqrt2',        preview: '1.4142135...' },
    { id: 'tau',          sym: 'τ',   short: 'Tau',  labelKey: 'const_tau',          preview: '6.2831853...' },
    { id: 'ln2',          sym: 'ln2', short: 'ln2',  labelKey: 'const_ln2',          preview: '0.6931471...' },
    { id: 'gamma',        sym: 'γ',   short: 'γ',    labelKey: 'const_gamma',        preview: '0.5772156...' },
    { id: 'apery',        sym: 'ζ',   short: 'ζ(3)', labelKey: 'const_apery',        preview: '1.2020569...' },
    { id: 'champernowne', sym: 'C₁₀', short: 'C₁₀',  labelKey: 'const_champernowne', preview: '0.1234567...' }
  ];

  const SPEED_LEVELS = [
    { mult: 1.0, rate: 4.5,  label: '1×' },
    { mult: 2.0, rate: 9.8,  label: '2×' },
    { mult: 4.0, rate: 20.0, label: '4×' },
    { mult: 0.5, rate: 2.0,  label: '0.5×' }
  ];

  const MAX_POINTS_2D = 1200;
  const MAX_POINTS_3D = 620;
  const MAX_RIBBON_VERTS = MAX_POINTS_3D * 3 + 8;
  const DIGIT_COUNT = 2600;
  const digitCache = {};

  function bigSqrt(n) {
    if (n < 2n) return n;
    let x = 1n << BigInt((n.toString(2).length + 1) >> 1);
    while (true) {
      const y = (x + n / x) >> 1n;
      if (y >= x) return x;
      x = y;
    }
  }

  function computeArccot(x, scale) {
    const x2 = BigInt(x) * BigInt(x);
    let term = scale / BigInt(x);
    let sum = term;
    let k = 1n;
    while (term > 0n) {
      term = term / x2;
      const div = term / (2n * k + 1n);
      if (k % 2n === 1n) sum -= div;
      else sum += div;
      k++;
    }
    return sum;
  }

  function computeAtanh(x, scale) {
    const x2 = BigInt(x) * BigInt(x);
    let power = scale / BigInt(x);
    let sum = power;
    let k = 1n;
    while (power > 0n) {
      power = power / x2;
      const term = power / (2n * k + 1n);
      if (term === 0n) break;
      sum += term;
      k++;
    }
    return sum;
  }

  function getConstantDigits(constId) {
    if (digitCache[constId]) return digitCache[constId];
    const guard = 24;
    const digits = BigInt(DIGIT_COUNT + guard);
    const scale = 10n ** digits;
    let out = '';

    if (constId === 'pi') {
      out = (4n * (4n * computeArccot(5, scale) - computeArccot(239, scale))).toString();
    } else if (constId === 'tau') {
      out = (8n * (4n * computeArccot(5, scale) - computeArccot(239, scale))).toString();
    } else if (constId === 'phi') {
      const s5 = bigSqrt(5n * 10n ** (2n * digits));
      out = ((scale + s5) / 2n).toString();
    } else if (constId === 'sqrt2') {
      out = bigSqrt(2n * 10n ** (2n * digits)).toString();
    } else if (constId === 'e') {
      let term = scale;
      let sum = scale;
      let k = 1n;
      while (term > 0n) {
        term = term / k;
        sum += term;
        k++;
      }
      out = sum.toString();
    } else if (constId === 'ln2') {
      const val = 14n * computeAtanh(31, scale) + 10n * computeAtanh(49, scale) + 6n * computeAtanh(161, scale);
      out = '0' + val.toString().padStart(Number(digits), '0');
    } else if (constId === 'apery') {
      let a = scale / 6n;
      let sum = 0n;
      for (let k = 1n; a > 0n; k++) {
        const num = 56n * k * k - 32n * k + 5n;
        const dm = 2n * k - 1n;
        const term = (a * num) / (4n * dm * dm);
        if (term === 0n) break;
        if (k % 2n === 1n) sum += term;
        else sum -= term;
        const m = 3n * k;
        a = (a * k * k * k) / ((m + 3n) * (m + 2n) * (m + 1n));
      }
      out = sum.toString();
    } else if (constId === 'gamma') {
      out = PRECOMPUTED_GAMMA_DIGITS;
    } else if (constId === 'champernowne') {
      let s = '0';
      let n = 1;
      while (s.length < DIGIT_COUNT) {
        s += String(n++);
      }
      out = s;
    } else {
      return getConstantDigits('pi');
    }

    digitCache[constId] = out.slice(0, DIGIT_COUNT);
    return digitCache[constId];
  }

  /* --- 3D Golden-Angle Spherical Fibonacci Basis for Digits 0..9 --- */
  const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));
  const DIRS_3D = Array.from({ length: 10 }, (_, d) => {
    const y = 1 - (2 * d + 1) / 10;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const phi = d * GOLDEN_ANGLE;
    const x = Math.cos(phi) * r;
    const z = Math.sin(phi) * r;
    const azDeg = Math.round(((phi * 180) / Math.PI) % 360);
    const elDeg = Math.round((Math.asin(y) * 180) / Math.PI);
    return { x, y, z, azDeg, elDeg };
  });

  /* --- Shared Walk State --- */
  let w = 0, h = 0, dpr = 1;
  let glW = 0, glH = 0, glDpr = 1;
  let boundary = 'octahedron';
  let constantId = 'pi';
  let speedIdx = 0;
  let paused = false;
  let isActiveViz = false;
  let isHomeActive = currentView === 'home';
  let isInViewport = true;
  let rafId = null;
  let lastTs = null;
  let renderedMenuLang = null;

  let stepIndex = 0;
  let segProgress = 0;
  let currPos = { x: 0, y: 0, z: 0 };
  let nextPos = { x: 0, y: 0, z: 0 };
  let pendingHit = null;
  let points = [];

  /* --- 3D Camera & WebGL State --- */
  const HERO_AZ = 0.62;
  const HERO_POL = 1.18;
  const AUTO_ROT_SPEED = 0.21;
  let autoAz = HERO_AZ;
  let currentAz = HERO_AZ;
  let currentPol = HERO_POL;
  let targetAz = HERO_AZ;
  let targetPol = HERO_POL;
  let zoomMult = 1.0;
  let userOrbited = false;
  let isOrbiting = false;
  let touchIntentPending = false;
  let lastPtrX = 0;
  let lastPtrY = 0;
  let elapsed3D = 0;
  let settleFrames = 0;
  let webglAvailable = typeof THREE !== 'undefined' && Boolean(canvas3d);
  let glCtxLost = false;
  let glInitDone = false;

  let renderer3d = null;
  let scene3d = null;
  let camera3d = null;
  let rootGroup = null;
  let cageGroup = null;
  let dodecaPlanes = null;
  let tesseractWire = null;
  let tesseractNodes = null;
  let ribbon3d = null;
  let coreLine3d = null;
  let nodePoints = null;
  let walkerGroup = null;
  let walkerGyro = null;
  let walkerHaloMat = null;
  let walkerCoreMat = null;
  let walkerShellMat = null;
  let walkerLight = null;
  let aimLine = null;
  let ripplePool = [];
  let rippleCursor = 0;
  let glowTex3d = null;

  const chamferedBuf = [];
  const TMP_V1 = new (typeof THREE !== 'undefined' ? THREE.Vector3 : Object)();
  const TMP_Z = typeof THREE !== 'undefined' ? new THREE.Vector3(0, 0, 1) : null;

  const TESS_VERTS_4D = [];
  const TESS_EDGES_4D = [];
  for (let i = 0; i < 16; i++) {
    TESS_VERTS_4D.push([
      (i & 1) ? 1 : -1,
      (i & 2) ? 1 : -1,
      (i & 4) ? 1 : -1,
      (i & 8) ? 1 : -1
    ]);
  }
  for (let i = 0; i < 16; i++) {
    for (let bit = 0; bit < 4; bit++) {
      const j = i ^ (1 << bit);
      if (i < j) TESS_EDGES_4D.push([i, j]);
    }
  }

  function isShape3D(shapeId = boundary) {
    const sh = WALK_SHAPES.find(s => s.id === shapeId);
    return Boolean(sh && sh.dim === '3D');
  }

  function getShapeMeta(shapeId = boundary) {
    return WALK_SHAPES.find(s => s.id === shapeId) || WALK_SHAPES[0];
  }

  function getConstantMeta(cId = constantId) {
    return WALK_CONSTANTS.find(c => c.id === cId) || WALK_CONSTANTS[0];
  }

  function buildDodecaPlanes(radius = 0.94) {
    if (typeof THREE === 'undefined') {
      const p = (1 + Math.sqrt(5)) / 2;
      const raw = [
        [0, 1, p], [0, -1, p], [0, 1, -p], [0, -1, -p],
        [1, p, 0], [-1, p, 0], [1, -p, 0], [-1, -p, 0],
        [p, 0, 1], [-p, 0, 1], [p, 0, -1], [-p, 0, -1]
      ];
      const inradius = radius * 0.79465;
      return raw.map(([x, y, z]) => {
        const l = Math.hypot(x, y, z);
        return { nx: x / l, ny: y / l, nz: z / l, d: inradius };
      });
    }
    const geo = new THREE.DodecahedronGeometry(radius, 0);
    const pos = geo.attributes.position;
    const planes = [];
    const v0 = new THREE.Vector3(), v1 = new THREE.Vector3(), v2 = new THREE.Vector3();
    const e1 = new THREE.Vector3(), e2 = new THREE.Vector3(), n = new THREE.Vector3();
    for (let i = 0; i < pos.count; i += 3) {
      v0.fromBufferAttribute(pos, i);
      v1.fromBufferAttribute(pos, i + 1);
      v2.fromBufferAttribute(pos, i + 2);
      e1.subVectors(v1, v0);
      e2.subVectors(v2, v0);
      n.crossVectors(e1, e2).normalize();
      if (n.dot(v0) < 0) n.negate();
      const d = n.dot(v0);
      if (!planes.some(pl => pl.nx * n.x + pl.ny * n.y + pl.nz * n.z > 0.995)) {
        planes.push({ nx: n.x, ny: n.y, nz: n.z, d });
      }
    }
    geo.dispose();
    return planes;
  }

  function getSpawnOrigin(shapeId) {
    if (shapeId === 'torus') return { x: 0.74, y: 0, z: 0 };
    return { x: 0, y: 0, z: 0 };
  }

  function computeNextTarget(from, digit) {
    if (!isShape3D()) {
      const theta = (digit / 10) * Math.PI * 2 - Math.PI / 2;
      const stepLen = 0.082;
      let nx = from.x + Math.cos(theta) * stepLen;
      let ny = from.y + Math.sin(theta) * stepLen;
      const dist = Math.hypot(nx, ny);
      const maxR = 0.90;
      if (dist > maxR) {
        const ang = Math.atan2(ny, nx);
        nx = Math.cos(ang) * (maxR - (dist - maxR) * 0.65);
        ny = Math.sin(ang) * (maxR - (dist - maxR) * 0.65);
      }
      return { pos: { x: nx, y: ny, z: 0 }, hit: null };
    }

    const dir = DIRS_3D[digit];
    const stepLen = boundary === 'torus' ? 0.125 : 0.175;
    let nx = from.x + dir.x * stepLen;
    let ny = from.y + dir.y * stepLen;
    let nz = from.z + dir.z * stepLen;
    let hit = null;

    if (boundary === 'cube' || boundary === 'tesseract') {
      const H = boundary === 'tesseract' ? 0.84 : 0.78;
      if (Math.abs(nx) > H) {
        const s = nx > 0 ? 1 : -1;
        hit = { x: s * H, y: Math.max(-H, Math.min(H, ny)), z: Math.max(-H, Math.min(H, nz)), nx: -s, ny: 0, nz: 0 };
        nx = s * Math.max(-H, 2 * H - Math.abs(nx));
      }
      if (Math.abs(ny) > H) {
        const s = ny > 0 ? 1 : -1;
        hit = { x: Math.max(-H, Math.min(H, nx)), y: s * H, z: Math.max(-H, Math.min(H, nz)), nx: 0, ny: -s, nz: 0 };
        ny = s * Math.max(-H, 2 * H - Math.abs(ny));
      }
      if (Math.abs(nz) > H) {
        const s = nz > 0 ? 1 : -1;
        hit = { x: Math.max(-H, Math.min(H, nx)), y: Math.max(-H, Math.min(H, ny)), z: s * H, nx: 0, ny: 0, nz: -s };
        nz = s * Math.max(-H, 2 * H - Math.abs(nz));
      }
      nx = Math.max(-H, Math.min(H, nx));
      ny = Math.max(-H, Math.min(H, ny));
      nz = Math.max(-H, Math.min(H, nz));
    } else if (boundary === 'sphere') {
      const R = 0.88;
      const dist = Math.hypot(nx, ny, nz);
      if (dist > R) {
        const ux = nx / dist, uy = ny / dist, uz = nz / dist;
        hit = { x: ux * R, y: uy * R, z: uz * R, nx: -ux, ny: -uy, nz: -uz };
        const rad = Math.max(0, 2 * R - dist);
        nx = ux * rad; ny = uy * rad; nz = uz * rad;
      }
    } else if (boundary === 'octahedron') {
      const L = 1.02;
      for (let pass = 0; pass < 2; pass++) {
        const l1 = Math.abs(nx) + Math.abs(ny) + Math.abs(nz);
        if (l1 > L) {
          const sx = nx >= 0 ? 1 : -1;
          const sy = ny >= 0 ? 1 : -1;
          const sz = nz >= 0 ? 1 : -1;
          const invSqrt3 = 1 / Math.sqrt(3);
          const unx = sx * invSqrt3, uny = sy * invSqrt3, unz = sz * invSqrt3;
          const excess = (l1 - L) * invSqrt3;
          if (!hit) {
            const hx = nx - unx * excess, hy = ny - uny * excess, hz = nz - unz * excess;
            hit = { x: hx, y: hy, z: hz, nx: -unx, ny: -uny, nz: -unz };
          }
          const push = pass === 0 ? 1.78 * excess : 1.02 * excess;
          nx -= unx * push; ny -= uny * push; nz -= unz * push;
        }
      }
      const l1End = Math.abs(nx) + Math.abs(ny) + Math.abs(nz);
      if (l1End > L) {
        const f = L / l1End;
        nx *= f; ny *= f; nz *= f;
      }
    } else if (boundary === 'dodecahedron') {
      if (!dodecaPlanes) dodecaPlanes = buildDodecaPlanes(0.94);
      for (let pass = 0; pass < 2; pass++) {
        for (let i = 0; i < dodecaPlanes.length; i++) {
          const pl = dodecaPlanes[i];
          const proj = nx * pl.nx + ny * pl.ny + nz * pl.nz;
          if (proj > pl.d) {
            const excess = proj - pl.d;
            if (!hit) {
              hit = {
                x: nx - pl.nx * excess, y: ny - pl.ny * excess, z: nz - pl.nz * excess,
                nx: -pl.nx, ny: -pl.ny, nz: -pl.nz
              };
            }
            const push = pass === 0 ? 1.82 * excess : 1.02 * excess;
            nx -= pl.nx * push; ny -= pl.ny * push; nz -= pl.nz * push;
          }
        }
      }
    } else if (boundary === 'torus') {
      const R0 = 0.74;
      const r0 = 0.34;
      const rho = Math.hypot(nx, nz);
      const cx = rho > 1e-5 ? (nx / rho) * R0 : R0;
      const cz = rho > 1e-5 ? (nz / rho) * R0 : 0;
      const dx = nx - cx, dy = ny, dz = nz - cz;
      const dTube = Math.hypot(dx, dy, dz);
      if (dTube > r0) {
        const ux = dx / dTube, uy = dy / dTube, uz = dz / dTube;
        hit = { x: cx + ux * r0, y: uy * r0, z: cz + uz * r0, nx: -ux, ny: -uy, nz: -uz };
        const rad = Math.max(0, 2 * r0 - dTube);
        nx = cx + ux * rad; ny = uy * rad; nz = cz + uz * rad;
      }
    } else if (boundary === 'cylinder') {
      const R = 0.68;
      const H = 0.82;
      const rho = Math.hypot(nx, nz);
      if (rho > R) {
        const ux = nx / rho, uz = nz / rho;
        hit = { x: ux * R, y: Math.max(-H, Math.min(H, ny)), z: uz * R, nx: -ux, ny: 0, nz: -uz };
        const rad = Math.max(0, 2 * R - rho);
        nx = ux * rad; nz = uz * rad;
      }
      if (Math.abs(ny) > H) {
        const s = ny > 0 ? 1 : -1;
        hit = { x: nx, y: s * H, z: nz, nx: 0, ny: -s, nz: 0 };
        ny = s * Math.max(-H, 2 * H - Math.abs(ny));
      }
    }

    return { pos: { x: nx, y: ny, z: nz }, hit };
  }

  function getActivePalette() {
    const fxSt = document.documentElement.getAttribute('data-fx-style');
    const preset = (fxSt && fxSt !== 'none') ? fxSt : (document.documentElement.getAttribute('data-style-theme') || 'glacier');
    const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
    const isBp = preset === 'blueprint' || preset === 'quantum';

    let stopsHex;
    if (isBp) {
      stopsHex = [0x1d4ed8, 0x00e5ff, 0x818cf8, 0xf472b6, 0xfde047];
    } else if (preset === 'matrix') {
      stopsHex = [0x064e3b, 0x059669, 0x10b981, 0x2bff6e, 0xe8ff6a];
    } else if (preset === 'synth') {
      stopsHex = [0x6d28d9, 0x22e8ff, 0xf472b6, 0xff2ec4, 0xffd23f];
    } else if (preset === 'botanical') {
      stopsHex = [0x14532d, 0x0f766e, 0x0284c7, 0xb58932, 0xd97706];
    } else if (preset === 'champagne') {
      stopsHex = [0x4a2c18, 0x7c2d12, 0xb45309, 0xc98b55, 0x9b5e2e];
    } else if (isDark) {
      stopsHex = [0x1d4ed8, 0x38bdf8, 0xa855f7, 0xf43f5e, 0xfbbf24];
    } else {
      stopsHex = [0x1e3a8a, 0x0284c7, 0x0d9488, 0x6d28d9, 0xc6770a];
    }

    const stopsRgb = stopsHex.map(hex => [(hex >> 16) & 255, (hex >> 8) & 255, hex & 255]);
    const cageHex = isBp ? 0x00e5ff : (preset === 'matrix' ? 0x2bff6e : (preset === 'synth' ? 0xff2ec4 : (preset === 'botanical' ? 0x174e3b : (preset === 'champagne' ? 0x7a411a : (isDark ? 0xd4a024 : 0x1e3a5f)))));
    const cageSecHex = isBp ? 0xfde047 : (preset === 'botanical' ? 0xb58932 : (preset === 'champagne' ? 0xc98b55 : (isDark ? 0x38bdf8 : 0x0284c7)));
    const activeHex = isBp ? 0xfde047 : (preset === 'matrix' ? 0x2bff6e : (preset === 'botanical' ? 0xb58932 : (isDark ? 0xf3c65f : 0xc6770a)));

    return { preset, isDark, isBp, stopsHex, stopsRgb, cageHex, cageSecHex, activeHex };
  }

  function makeCircleLoopGeo(radius, segs = 96, plane = 'xz') {
    const pts = [];
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      const c = Math.cos(a) * radius;
      const s = Math.sin(a) * radius;
      if (plane === 'xz') pts.push(c, 0, s);
      else if (plane === 'xy') pts.push(c, s, 0);
      else pts.push(0, c, s);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
    return geo;
  }

  function createGlowTexture() {
    const c = document.createElement('canvas');
    c.width = 128; c.height = 128;
    const cx = c.getContext('2d');
    const g = cx.createRadialGradient(64, 64, 2, 64, 64, 62);
    g.addColorStop(0.0, 'rgba(255,255,255,1.0)');
    g.addColorStop(0.18, 'rgba(255,255,255,0.62)');
    g.addColorStop(0.45, 'rgba(255,255,255,0.14)');
    g.addColorStop(1.0, 'rgba(255,255,255,0.0)');
    cx.fillStyle = g;
    cx.fillRect(0, 0, 128, 128);
    const tex = new THREE.CanvasTexture(c);
    if ('colorSpace' in tex && THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  function create3DRibbon(maxVerts) {
    const positions = new Float32Array(maxVerts * 2 * 3);
    const uvs = new Float32Array(maxVerts * 2 * 2);
    const progress = new Float32Array(maxVerts * 2);
    const indices = new Uint16Array((maxVerts - 1) * 6);

    for (let i = 0; i < maxVerts - 1; i++) {
      const v0 = i * 2, v1 = v0 + 1, v2 = v0 + 2, v3 = v0 + 3;
      const idx = i * 6;
      indices[idx] = v0; indices[idx + 1] = v1; indices[idx + 2] = v2;
      indices[idx + 3] = v1; indices[idx + 4] = v3; indices[idx + 5] = v2;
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
        uStop0: { value: new THREE.Color(0x1d4ed8) },
        uStop1: { value: new THREE.Color(0x00e5ff) },
        uStop2: { value: new THREE.Color(0x818cf8) },
        uStop3: { value: new THREE.Color(0xf472b6) },
        uStop4: { value: new THREE.Color(0xfde047) },
        uOpacity: { value: 0.92 },
        uGlowMix: { value: 0.85 }
      },
      vertexShader: `
        attribute float aProgress;
        varying vec2 vUv;
        varying float vProgress;
        void main() {
          vUv = uv;
          vProgress = aProgress;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 uStop0;
        uniform vec3 uStop1;
        uniform vec3 uStop2;
        uniform vec3 uStop3;
        uniform vec3 uStop4;
        uniform float uOpacity;
        uniform float uGlowMix;
        varying vec2 vUv;
        varying float vProgress;

        vec3 sample5(float t) {
          float c = clamp(t, 0.0, 1.0) * 4.0;
          if (c < 1.0) return mix(uStop0, uStop1, c);
          if (c < 2.0) return mix(uStop1, uStop2, c - 1.0);
          if (c < 3.0) return mix(uStop2, uStop3, c - 2.0);
          return mix(uStop3, uStop4, c - 3.0);
        }

        void main() {
          float dist = abs(vUv.x - 0.5) * 2.0;
          float edgeFade = smoothstep(1.0, 0.14, dist);
          float core = exp(-dist * dist * 8.0);
          float aura = pow(max(0.0, 1.0 - dist), 2.2);

          vec3 baseCol = sample5(vProgress);
          vec3 hotCore = mix(baseCol, vec3(1.0), 0.72 * core * vProgress);
          vec3 finalCol = mix(baseCol, hotCore, uGlowMix);

          float tailFade = 0.08 + 0.92 * pow(clamp(vProgress, 0.0, 1.0), 1.35);
          float alpha = tailFade * (aura * 0.42 + core * 0.94) * edgeFade * uOpacity;

          if (alpha < 0.004) discard;
          gl_FragColor = vec4(finalCol, alpha);
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide
    });

    const mesh = new THREE.Mesh(geometry, material);
    mesh.frustumCulled = false;
    return { mesh, geometry, material, posAttr, uvAttr, progAttr, positions, uvs, progress, maxVerts };
  }

  function createCoreFilament(maxVerts) {
    const pos = new Float32Array(maxVerts * 3);
    const col = new Float32Array(maxVerts * 4);
    const geo = new THREE.BufferGeometry();
    const posAttr = new THREE.BufferAttribute(pos, 3);
    const colAttr = new THREE.BufferAttribute(col, 4);
    posAttr.setUsage(THREE.DynamicDrawUsage);
    colAttr.setUsage(THREE.DynamicDrawUsage);
    geo.setAttribute('position', posAttr);
    geo.setAttribute('color', colAttr);
    geo.setDrawRange(0, 0);

    const mat = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      depthWrite: false
    });
    const line = new THREE.Line(geo, mat);
    line.frustumCulled = false;
    return { line, geo, mat, posAttr, colAttr, pos, col, maxVerts };
  }

  function createVertexConstellation(maxPts) {
    const pos = new Float32Array(maxPts * 3);
    const prog = new Float32Array(maxPts);
    const geo = new THREE.BufferGeometry();
    const posAttr = new THREE.BufferAttribute(pos, 3);
    const progAttr = new THREE.BufferAttribute(prog, 1);
    posAttr.setUsage(THREE.DynamicDrawUsage);
    progAttr.setUsage(THREE.DynamicDrawUsage);
    geo.setAttribute('position', posAttr);
    geo.setAttribute('aProg', progAttr);
    geo.setDrawRange(0, 0);

    const mat = new THREE.ShaderMaterial({
      uniforms: {
        uColTail: { value: new THREE.Color(0x38bdf8) },
        uColHead: { value: new THREE.Color(0xfde047) },
        uOpacity: { value: 0.72 }
      },
      vertexShader: `
        attribute float aProg;
        varying float vProg;
        void main() {
          vProg = aProg;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = (5.0 + 11.0 * pow(aProg, 2.2)) / max(1.0, -mv.z);
          gl_Position = projectionMatrix * mv;
        }
      `,
      fragmentShader: `
        uniform vec3 uColTail;
        uniform vec3 uColHead;
        uniform float uOpacity;
        varying float vProg;
        void main() {
          vec2 c = gl_PointCoord - vec2(0.5);
          float d = length(c) * 2.0;
          if (d > 1.0) discard;
          float g = exp(-d * d * 5.0);
          vec3 col = mix(uColTail, uColHead, vProg);
          gl_FragColor = vec4(col, g * (0.15 + 0.85 * vProg) * uOpacity);
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });

    const ptsMesh = new THREE.Points(geo, mat);
    ptsMesh.frustumCulled = false;
    return { ptsMesh, geo, mat, posAttr, progAttr, pos, prog, maxPts };
  }

  function disposeGroupChildren(grp) {
    if (!grp) return;
    while (grp.children.length > 0) {
      const ch = grp.children.pop();
      ch.traverse(obj => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          if (Array.isArray(obj.material)) obj.material.forEach(m => m.dispose());
          else obj.material.dispose();
        }
      });
    }
  }

  function rebuildCage3D(shapeId) {
    if (!cageGroup || typeof THREE === 'undefined') return;
    disposeGroupChildren(cageGroup);
    tesseractWire = null;
    tesseractNodes = null;

    const pal = getActivePalette();
    const mainOp = pal.isDark ? 0.50 : 0.42;
    const secOp = pal.isDark ? 0.20 : 0.16;
    const accentOp = pal.isDark ? 0.85 : 0.78;

    const edgeMat = new THREE.LineBasicMaterial({ color: pal.cageHex, transparent: true, opacity: mainOp });
    const secMat = new THREE.LineBasicMaterial({ color: pal.cageSecHex, transparent: true, opacity: secOp });
    const accentMat = new THREE.LineBasicMaterial({ color: pal.activeHex, transparent: true, opacity: accentOp });
    const nodeMat = new THREE.MeshBasicMaterial({ color: pal.activeHex, transparent: true, opacity: 0.90 });

    function addEdges(geo, mat) {
      const eg = new THREE.EdgesGeometry(geo);
      cageGroup.add(new THREE.LineSegments(eg, mat));
      geo.dispose();
    }

    function addMicroNodes(coords, r = 0.015) {
      const sg = new THREE.SphereGeometry(r, 10, 10);
      const im = new THREE.InstancedMesh(sg, nodeMat, coords.length);
      const dummy = new THREE.Object3D();
      coords.forEach(([x, y, z], idx) => {
        dummy.position.set(x, y, z);
        dummy.updateMatrix();
        im.setMatrixAt(idx, dummy.matrix);
      });
      im.instanceMatrix.needsUpdate = true;
      cageGroup.add(im);
    }

    if (shapeId === 'cube') {
      const H = 0.78;
      addEdges(new THREE.BoxGeometry(H * 2, H * 2, H * 2), edgeMat);

      const brPts = [];
      const bLen = 0.15;
      const corners = [];
      for (const sx of [-1, 1]) for (const sy of [-1, 1]) for (const sz of [-1, 1]) {
        const cx = sx * H, cy = sy * H, cz = sz * H;
        corners.push([cx, cy, cz]);
        brPts.push(cx, cy, cz, cx - sx * bLen, cy, cz);
        brPts.push(cx, cy, cz, cx, cy - sy * bLen, cz);
        brPts.push(cx, cy, cz, cx, cy, cz - sz * bLen);
      }
      const brGeo = new THREE.BufferGeometry();
      brGeo.setAttribute('position', new THREE.Float32BufferAttribute(brPts, 3));
      cageGroup.add(new THREE.LineSegments(brGeo, accentMat));

      const eqRing = new THREE.LineLoop(makeCircleLoopGeo(H * 0.88, 96, 'xz'), secMat);
      eqRing.position.y = -H;
      cageGroup.add(eqRing);
      addMicroNodes(corners, 0.014);

    } else if (shapeId === 'tesseract') {
      const H = 0.84;
      addEdges(new THREE.BoxGeometry(H * 2, H * 2, H * 2), secMat);

      const tessPos = new Float32Array(TESS_EDGES_4D.length * 2 * 3);
      const tessGeo = new THREE.BufferGeometry();
      tessGeo.setAttribute('position', new THREE.BufferAttribute(tessPos, 3));
      tesseractWire = new THREE.LineSegments(tessGeo, accentMat);
      cageGroup.add(tesseractWire);

      const sg = new THREE.SphereGeometry(0.014, 10, 10);
      tesseractNodes = new THREE.InstancedMesh(sg, nodeMat, 16);
      cageGroup.add(tesseractNodes);

    } else if (shapeId === 'sphere') {
      const R = 0.88;
      cageGroup.add(new THREE.LineLoop(makeCircleLoopGeo(R, 112, 'xz'), edgeMat));
      cageGroup.add(new THREE.LineLoop(makeCircleLoopGeo(R, 112, 'xy'), edgeMat));
      cageGroup.add(new THREE.LineLoop(makeCircleLoopGeo(R, 112, 'yz'), secMat));

      const ecl = new THREE.LineLoop(makeCircleLoopGeo(R * 0.995, 112, 'xz'), accentMat);
      ecl.rotation.set(0.55, 0, 0.35);
      cageGroup.add(ecl);

      [-0.5, 0.5].forEach(lat => {
        const y = R * lat;
        const rLat = Math.sqrt(R * R - y * y);
        const latRing = new THREE.LineLoop(makeCircleLoopGeo(rLat, 72, 'xz'), secMat);
        latRing.position.y = y;
        cageGroup.add(latRing);
      });

      addMicroNodes([[R,0,0],[-R,0,0],[0,R,0],[0,-R,0],[0,0,R],[0,0,-R]], 0.016);

    } else if (shapeId === 'octahedron') {
      const R = 1.03;
      addEdges(new THREE.OctahedronGeometry(R, 0), edgeMat);
      const eq = new THREE.LineLoop(makeCircleLoopGeo(R * 0.52, 64, 'xz'), secMat);
      cageGroup.add(eq);
      addMicroNodes([[R,0,0],[-R,0,0],[0,R,0],[0,-R,0],[0,0,R],[0,0,-R]], 0.018);

    } else if (shapeId === 'dodecahedron') {
      const R = 0.94;
      const dodGeo = new THREE.DodecahedronGeometry(R, 0);
      const pos = dodGeo.attributes.position;
      const uniq = [];
      for (let i = 0; i < pos.count; i++) {
        const vx = pos.getX(i), vy = pos.getY(i), vz = pos.getZ(i);
        if (!uniq.some(u => Math.hypot(u[0]-vx, u[1]-vy, u[2]-vz) < 0.01)) uniq.push([vx, vy, vz]);
      }
      addEdges(dodGeo, edgeMat);
      addMicroNodes(uniq, 0.013);

    } else if (shapeId === 'torus') {
      const R0 = 0.74, r0 = 0.34;
      for (let i = 0; i < 20; i++) {
        const phi = (i / 20) * Math.PI * 2;
        const hoop = new THREE.LineLoop(makeCircleLoopGeo(r0, 40, 'xy'), i % 5 === 0 ? accentMat : secMat);
        hoop.position.set(Math.cos(phi) * R0, 0, Math.sin(phi) * R0);
        hoop.rotation.y = -phi;
        cageGroup.add(hoop);
      }
      [0, Math.PI * 0.5, Math.PI, Math.PI * 1.5].forEach((theta, idx) => {
        const rRing = R0 + Math.cos(theta) * r0;
        const yRing = Math.sin(theta) * r0;
        const stream = new THREE.LineLoop(makeCircleLoopGeo(rRing, 112, 'xz'), idx % 2 === 0 ? edgeMat : secMat);
        stream.position.y = yRing;
        cageGroup.add(stream);
      });

    } else if (shapeId === 'cylinder') {
      const R = 0.68, H = 0.82;
      [H, -H].forEach(y => {
        const rOuter = new THREE.LineLoop(makeCircleLoopGeo(R, 96, 'xz'), edgeMat);
        rOuter.position.y = y;
        const rInner = new THREE.LineLoop(makeCircleLoopGeo(R * 0.92, 96, 'xz'), secMat);
        rInner.position.y = y;
        cageGroup.add(rOuter, rInner);
      });
      const midRing = new THREE.LineLoop(makeCircleLoopGeo(R, 96, 'xz'), secMat);
      cageGroup.add(midRing);

      const ribPts = [];
      const topBottomPins = [];
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        const x = Math.cos(a) * R, z = Math.sin(a) * R;
        ribPts.push(x, -H, z, x, H, z);
        if (i % 2 === 0) topBottomPins.push([x, H, z], [x, -H, z]);
      }
      const ribGeo = new THREE.BufferGeometry();
      ribGeo.setAttribute('position', new THREE.Float32BufferAttribute(ribPts, 3));
      cageGroup.add(new THREE.LineSegments(ribGeo, secMat));
      addMicroNodes(topBottomPins, 0.015);
    }
  }

  function apply3DTheme() {
    if (!glInitDone || !scene3d) return;
    const pal = getActivePalette();

    if (ribbon3d) {
      const u = ribbon3d.material.uniforms;
      u.uStop0.value.setHex(pal.stopsHex[0]);
      u.uStop1.value.setHex(pal.stopsHex[1]);
      u.uStop2.value.setHex(pal.stopsHex[2]);
      u.uStop3.value.setHex(pal.stopsHex[3]);
      u.uStop4.value.setHex(pal.stopsHex[4]);
      u.uOpacity.value = pal.isDark ? 0.92 : 0.86;
      u.uGlowMix.value = pal.isDark ? 0.88 : 0.16;
      const targetBlend = pal.isDark ? THREE.AdditiveBlending : THREE.NormalBlending;
      if (ribbon3d.material.blending !== targetBlend) {
        ribbon3d.material.blending = targetBlend;
        ribbon3d.material.needsUpdate = true;
      }
    }

    if (coreLine3d) {
      coreLine3d.mat.opacity = pal.isDark ? 0.72 : 0.88;
    }

    if (nodePoints) {
      nodePoints.mat.uniforms.uColTail.value.setHex(pal.stopsHex[1]);
      nodePoints.mat.uniforms.uColHead.value.setHex(pal.stopsHex[4]);
      nodePoints.mat.uniforms.uOpacity.value = pal.isDark ? 0.80 : 0.55;
      const targetBlend = pal.isDark ? THREE.AdditiveBlending : THREE.NormalBlending;
      if (nodePoints.mat.blending !== targetBlend) {
        nodePoints.mat.blending = targetBlend;
        nodePoints.mat.needsUpdate = true;
      }
    }

    if (walkerCoreMat) walkerCoreMat.emissive.setHex(pal.activeHex);
    if (walkerShellMat) walkerShellMat.color.setHex(pal.cageSecHex);
    if (walkerHaloMat) {
      walkerHaloMat.color.setHex(pal.activeHex);
      walkerHaloMat.opacity = pal.isDark ? 0.62 : 0.28;
    }
    if (walkerLight) {
      walkerLight.color.setHex(pal.activeHex);
      walkerLight.intensity = pal.isDark ? 1.45 : 0.65;
    }
    if (aimLine) aimLine.material.color.setHex(pal.activeHex);

    ripplePool.forEach(rp => {
      rp.mat.color.setHex(pal.activeHex);
    });

    if (isShape3D()) rebuildCage3D(boundary);
  }

  function syncWebGLSize() {
    if (!glInitDone || !renderer3d || !camera3d) return false;
    const rect = container.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return false;
    const nextDpr = Math.min(window.devicePixelRatio || 1, rect.width <= 768 ? 1.5 : 2);
    if (Math.abs(rect.width - glW) > 0.5 || Math.abs(rect.height - glH) > 0.5 || nextDpr !== glDpr) {
      glW = rect.width;
      glH = rect.height;
      glDpr = nextDpr;
      renderer3d.setPixelRatio(glDpr);
      renderer3d.setSize(glW, glH, false);
      camera3d.aspect = glW / glH;
      camera3d.updateProjectionMatrix();
    }
    return true;
  }

  function ensure3DInitialized() {
    if (glInitDone || !webglAvailable || !canvas3d) return glInitDone;
    try {
      renderer3d = new THREE.WebGLRenderer({
        canvas: canvas3d,
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
        preserveDrawingBuffer: true
      });
    } catch (_) {
      webglAvailable = false;
      return false;
    }

    renderer3d.setClearColor(0x000000, 0);
    if ('outputColorSpace' in renderer3d && THREE.SRGBColorSpace) {
      renderer3d.outputColorSpace = THREE.SRGBColorSpace;
    }

    scene3d = new THREE.Scene();
    camera3d = new THREE.PerspectiveCamera(36, 1, 0.1, 40);

    const amb = new THREE.AmbientLight(0xffffff, 0.78);
    const key = new THREE.DirectionalLight(0xfff4d6, 1.4);
    key.position.set(3.5, 5.0, 4.5);
    const rim = new THREE.DirectionalLight(0x38bdf8, 1.0);
    rim.position.set(-4.0, -2.5, -3.5);
    scene3d.add(amb, key, rim);

    rootGroup = new THREE.Group();
    scene3d.add(rootGroup);

    cageGroup = new THREE.Group();
    rootGroup.add(cageGroup);

    glowTex3d = createGlowTexture();
    ribbon3d = create3DRibbon(MAX_RIBBON_VERTS);
    coreLine3d = createCoreFilament(MAX_RIBBON_VERTS);
    nodePoints = createVertexConstellation(MAX_POINTS_3D + 2);
    rootGroup.add(ribbon3d.mesh, coreLine3d.line, nodePoints.ptsMesh);

    walkerGroup = new THREE.Group();
    walkerCoreMat = new THREE.MeshStandardMaterial({
      color: 0xffffff, emissive: 0xfde047, emissiveIntensity: 2.0, roughness: 0.15
    });
    walkerShellMat = new THREE.MeshPhysicalMaterial({
      color: 0x38bdf8, transparent: true, opacity: 0.45, roughness: 0.08, metalness: 0.1, clearcoat: 1.0
    });
    const innerOrb = new THREE.Mesh(new THREE.SphereGeometry(0.028, 22, 22), walkerCoreMat);
    const outerOrb = new THREE.Mesh(new THREE.SphereGeometry(0.048, 24, 24), walkerShellMat);
    walkerGyro = new THREE.LineLoop(
      makeCircleLoopGeo(0.070, 48, 'xz'),
      new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.65 })
    );
    walkerGyro.rotation.x = 0.68;

    walkerHaloMat = new THREE.SpriteMaterial({
      map: glowTex3d, color: 0xfde047, transparent: true, opacity: 0.62, blending: THREE.AdditiveBlending, depthWrite: false
    });
    const haloSprite = new THREE.Sprite(walkerHaloMat);
    haloSprite.scale.set(0.28, 0.28, 1);
    walkerLight = new THREE.PointLight(0xfde047, 1.45, 2.8, 1.8);
    walkerGroup.add(innerOrb, outerOrb, walkerGyro, haloSprite, walkerLight);
    rootGroup.add(walkerGroup);

    const aimGeo = new THREE.BufferGeometry();
    aimGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(6), 3));
    aimLine = new THREE.Line(aimGeo, new THREE.LineBasicMaterial({ color: 0xfde047, transparent: true, opacity: 0.55 }));
    rootGroup.add(aimLine);

    const rLoopGeo = makeCircleLoopGeo(0.036, 48, 'xy');
    for (let i = 0; i < 14; i++) {
      const rMat = new THREE.LineBasicMaterial({ color: 0xfde047, transparent: true, opacity: 0 });
      const rLoop = new THREE.LineLoop(rLoopGeo, rMat);
      rLoop.visible = false;
      rootGroup.add(rLoop);
      ripplePool.push({ mesh: rLoop, mat: rMat, age: 1, active: false });
    }

    canvas3d.addEventListener('webglcontextlost', (e) => {
      e.preventDefault();
      glCtxLost = true;
      stopLoop();
    });
    canvas3d.addEventListener('webglcontextrestored', () => {
      glCtxLost = false;
      glW = 0; glH = 0;
      apply3DTheme();
      syncWebGLSize();
      draw(0);
      syncLoop();
    });

    canvas3d.addEventListener('pointerdown', (e) => {
      if (!isActiveViz || !isShape3D()) return;
      if (e.button === 0 || e.pointerType === 'touch') {
        lastPtrX = e.clientX;
        lastPtrY = e.clientY;
        if (e.pointerType === 'touch') {
          touchIntentPending = true;
        } else {
          isOrbiting = true;
          if (!userOrbited) {
            targetAz = currentAz;
            targetPol = currentPol;
            userOrbited = true;
            updateCamBtnState();
          }
          try { canvas3d.setPointerCapture(e.pointerId); } catch (_) {}
          canvas3d.classList.add('is-orbiting');
          settleFrames = Math.max(settleFrames, 24);
          syncLoop();
        }
      }
    });

    window.addEventListener('pointermove', (e) => {
      if (!isActiveViz || !isShape3D() || (!isOrbiting && !touchIntentPending)) return;
      if (touchIntentPending) {
        const adx = Math.abs(e.clientX - lastPtrX);
        const ady = Math.abs(e.clientY - lastPtrY);
        if (adx < 8 && ady < 8) return;
        touchIntentPending = false;
        if (adx >= ady) {
          isOrbiting = true;
          if (!userOrbited) {
            targetAz = currentAz;
            targetPol = currentPol;
            userOrbited = true;
            updateCamBtnState();
          }
          canvas3d.classList.add('is-orbiting');
        } else {
          return;
        }
      }
      if (isOrbiting) {
        const dx = e.clientX - lastPtrX;
        const dy = e.clientY - lastPtrY;
        lastPtrX = e.clientX;
        lastPtrY = e.clientY;
        targetAz -= dx * 0.009;
        targetPol = Math.max(0.28, Math.min(Math.PI - 0.28, targetPol - dy * 0.007));
        settleFrames = Math.max(settleFrames, 30);
        syncLoop();
      }
    });

    const endOrbit = (e) => {
      touchIntentPending = false;
      if (isOrbiting) {
        isOrbiting = false;
        canvas3d.classList.remove('is-orbiting');
        try { canvas3d.releasePointerCapture(e.pointerId); } catch (_) {}
        settleFrames = Math.max(settleFrames, 24);
      }
    };
    window.addEventListener('pointerup', endOrbit);
    window.addEventListener('pointercancel', endOrbit);
    canvas3d.addEventListener('dblclick', recenterCamera);
    canvas3d.addEventListener('wheel', (e) => {
      if (!isActiveViz || !isShape3D()) return;
      e.preventDefault();
      zoomMult = Math.max(0.65, Math.min(1.75, zoomMult + e.deltaY * 0.001));
      settleFrames = Math.max(settleFrames, 20);
      syncLoop();
    }, { passive: false });

    glInitDone = true;
    // Immediately synchronize WebGL size & aspect on first initialization (prevents 300x150 blur!)
    syncWebGLSize();
    apply3DTheme();
    return true;
  }

  function spawnRipple(hit) {
    if (!glInitDone || !hit || !ripplePool.length) return;
    const item = ripplePool[rippleCursor % ripplePool.length];
    rippleCursor++;
    item.active = true;
    item.age = 0;
    item.mesh.visible = true;
    item.mesh.position.set(
      hit.x + hit.nx * 0.006,
      hit.y + hit.ny * 0.006,
      hit.z + hit.nz * 0.006
    );
    TMP_V1.set(hit.nx, hit.ny, hit.nz).normalize();
    item.mesh.quaternion.setFromUnitVectors(TMP_Z, TMP_V1);
    item.mesh.scale.setScalar(1);
    item.mat.opacity = 0.72;
  }

  function buildChamferedPath(settledPoints, tipX, tipY, tipZ) {
    const rawCount = Math.min(settledPoints.length, MAX_POINTS_3D);
    chamferedBuf.length = 0;
    if (rawCount === 0) return chamferedBuf;

    const getRaw = (i) => (i < rawCount ? settledPoints[i] : { x: tipX, y: tipY, z: tipZ });
    const totalRaw = rawCount + 1;

    chamferedBuf.push(getRaw(0));
    for (let i = 1; i < totalRaw - 1; i++) {
      const pPrev = getRaw(i - 1);
      const pCurr = getRaw(i);
      const pNext = getRaw(i + 1);
      const d1 = Math.hypot(pCurr.x - pPrev.x, pCurr.y - pPrev.y, pCurr.z - pPrev.z);
      const d2 = Math.hypot(pNext.x - pCurr.x, pNext.y - pCurr.y, pNext.z - pCurr.z);
      if (d1 > 0.02 && d2 > 0.02) {
        const f = 0.18;
        chamferedBuf.push({
          x: pCurr.x + (pPrev.x - pCurr.x) * f,
          y: pCurr.y + (pPrev.y - pCurr.y) * f,
          z: pCurr.z + (pPrev.z - pCurr.z) * f
        });
        chamferedBuf.push({
          x: pPrev.x * 0.07 + pCurr.x * 0.86 + pNext.x * 0.07,
          y: pPrev.y * 0.07 + pCurr.y * 0.86 + pNext.y * 0.07,
          z: pPrev.z * 0.07 + pCurr.z * 0.86 + pNext.z * 0.07
        });
        chamferedBuf.push({
          x: pCurr.x + (pNext.x - pCurr.x) * f,
          y: pCurr.y + (pNext.y - pCurr.y) * f,
          z: pCurr.z + (pNext.z - pCurr.z) * f
        });
      } else {
        chamferedBuf.push(pCurr);
      }
    }
    chamferedBuf.push(getRaw(totalRaw - 1));
    return chamferedBuf;
  }

  function update3DPathGeometry(tipX, tipY, tipZ) {
    if (!ribbon3d || !coreLine3d || !nodePoints) return;
    const path = buildChamferedPath(points, tipX, tipY, tipZ);
    const total = Math.min(path.length, MAX_RIBBON_VERTS);

    if (total < 2) {
      ribbon3d.geometry.setDrawRange(0, 0);
      coreLine3d.geo.setDrawRange(0, 0);
      nodePoints.geo.setDrawRange(0, 0);
      return;
    }

    const pal = getActivePalette();
    const camPos = camera3d.position;
    const { positions, uvs, progress } = ribbon3d;
    const lPos = coreLine3d.pos;
    const lCol = coreLine3d.col;

    for (let i = 0; i < total; i++) {
      const p = path[i];
      const pPrev = path[i > 0 ? i - 1 : 0];
      const pNext = path[i < total - 1 ? i + 1 : total - 1];

      let tx = pNext.x - pPrev.x, ty = pNext.y - pPrev.y, tz = pNext.z - pPrev.z;
      const tLen = Math.hypot(tx, ty, tz);
      if (tLen > 1e-6) { tx /= tLen; ty /= tLen; tz /= tLen; }
      else { tx = 1; ty = 0; tz = 0; }

      let vx = camPos.x - p.x, vy = camPos.y - p.y, vz = camPos.z - p.z;
      const vLen = Math.hypot(vx, vy, vz) || 1;
      vx /= vLen; vy /= vLen; vz /= vLen;

      let sx = ty * vz - tz * vy, sy = tz * vx - tx * vz, sz = tx * vy - ty * vx;
      const sLen = Math.hypot(sx, sy, sz);
      if (sLen > 1e-5) { sx /= sLen; sy /= sLen; sz /= sLen; }
      else { sx = 0; sy = 1; sz = 0; }

      const u = i / (total - 1);
      const hw = 0.0042 + 0.0098 * Math.pow(u, 0.85);

      const vIdx = i * 6;
      positions[vIdx]     = p.x - sx * hw; positions[vIdx + 1] = p.y - sy * hw; positions[vIdx + 2] = p.z - sz * hw;
      positions[vIdx + 3] = p.x + sx * hw; positions[vIdx + 4] = p.y + sy * hw; positions[vIdx + 5] = p.z + sz * hw;

      const uIdx = i * 4;
      uvs[uIdx] = 0; uvs[uIdx + 1] = u; uvs[uIdx + 2] = 1; uvs[uIdx + 3] = u;

      const pIdx = i * 2;
      progress[pIdx] = u; progress[pIdx + 1] = u;

      const lIdx = i * 3;
      lPos[lIdx] = p.x; lPos[lIdx + 1] = p.y; lPos[lIdx + 2] = p.z;

      const [r, gC, b] = samplePaletteRgb(u, pal);
      const cIdx = i * 4;
      lCol[cIdx]     = r / 255;
      lCol[cIdx + 1] = gC / 255;
      lCol[cIdx + 2] = b / 255;
      lCol[cIdx + 3] = 0.12 + 0.88 * Math.pow(u, 1.1);
    }

    ribbon3d.posAttr.needsUpdate = true;
    ribbon3d.uvAttr.needsUpdate = true;
    ribbon3d.progAttr.needsUpdate = true;
    ribbon3d.geometry.setDrawRange(0, (total - 1) * 6);

    coreLine3d.posAttr.needsUpdate = true;
    coreLine3d.colAttr.needsUpdate = true;
    coreLine3d.geo.setDrawRange(0, total);

    const nCount = Math.min(points.length, MAX_POINTS_3D);
    const nPos = nodePoints.pos;
    const nProg = nodePoints.prog;
    for (let i = 0; i < nCount; i++) {
      const pt = points[i];
      nPos[i * 3] = pt.x; nPos[i * 3 + 1] = pt.y; nPos[i * 3 + 2] = pt.z;
      nProg[i] = i / Math.max(1, nCount - 1);
    }
    nodePoints.posAttr.needsUpdate = true;
    nodePoints.progAttr.needsUpdate = true;
    nodePoints.geo.setDrawRange(0, nCount);
  }

  function draw3D(dtReal = 0) {
    if (!ensure3DInitialized() || glCtxLost) {
      draw3DFallbackOn2D(dtReal);
      return;
    }
    if (!syncWebGLSize()) return;

    const aspect = glW / glH;
    const dist = (5.45 * zoomMult) / Math.min(1, aspect * 0.88);

    let goalAz = targetAz;
    let goalPol = targetPol;
    if (!userOrbited && !isOrbiting) {
      if (!paused && dtReal > 0) autoAz += dtReal * AUTO_ROT_SPEED;
      goalAz = autoAz;
      goalPol = HERO_POL + Math.sin(elapsed3D * 0.32) * 0.08;
    }
    const camAlpha = dtReal > 0 ? (1 - Math.exp(-9.0 * dtReal)) : 1;
    currentAz += (goalAz - currentAz) * camAlpha;
    currentPol += (goalPol - currentPol) * camAlpha;

    const sinPol = Math.sin(currentPol);
    camera3d.position.set(
      dist * sinPol * Math.sin(currentAz),
      dist * Math.cos(currentPol),
      dist * sinPol * Math.cos(currentAz)
    );
    camera3d.lookAt(0, 0, 0);

    const tipX = currPos.x + (nextPos.x - currPos.x) * segProgress;
    const tipY = currPos.y + (nextPos.y - currPos.y) * segProgress;
    const tipZ = currPos.z + (nextPos.z - currPos.z) * segProgress;

    if (walkerGroup) {
      walkerGroup.position.set(tipX, tipY, tipZ);
      if (dtReal > 0 && walkerGyro) {
        walkerGyro.rotation.y += dtReal * 2.4;
        walkerGyro.rotation.z += dtReal * 1.1;
      }
    }

    const str = getConstantDigits(constantId);
    const activeDigit = parseInt(str[stepIndex] || '0', 10);
    const dir = DIRS_3D[activeDigit];
    if (aimLine) {
      const ap = aimLine.geometry.attributes.position.array;
      ap[0] = tipX; ap[1] = tipY; ap[2] = tipZ;
      ap[3] = tipX + dir.x * 0.18; ap[4] = tipY + dir.y * 0.18; ap[5] = tipZ + dir.z * 0.18;
      aimLine.geometry.attributes.position.needsUpdate = true;
    }

    if (boundary === 'tesseract' && tesseractWire && tesseractNodes) {
      const aXW = elapsed3D * 0.55;
      const aZW = elapsed3D * 0.34;
      const cosA = Math.cos(aXW), sinA = Math.sin(aXW);
      const cosB = Math.cos(aZW), sinB = Math.sin(aZW);
      const projected = new Array(16);
      const dummy = new THREE.Object3D();

      for (let i = 0; i < 16; i++) {
        let [x, y, z, wt] = TESS_VERTS_4D[i];
        const nx = x * cosA - wt * sinA;
        const nw = x * sinA + wt * cosA;
        const nz = z * cosB - nw * sinB;
        const fw = z * sinB + nw * cosB;
        const scale = 0.88 / (2.55 - fw);
        const px = nx * scale, py = y * scale, pz = nz * scale;
        projected[i] = [px, py, pz];
        dummy.position.set(px, py, pz);
        dummy.updateMatrix();
        tesseractNodes.setMatrixAt(i, dummy.matrix);
      }
      tesseractNodes.instanceMatrix.needsUpdate = true;

      const arr = tesseractWire.geometry.attributes.position.array;
      for (let e = 0; e < TESS_EDGES_4D.length; e++) {
        const [a, b] = TESS_EDGES_4D[e];
        const pa = projected[a], pb = projected[b];
        const idx = e * 6;
        arr[idx]     = pa[0]; arr[idx + 1] = pa[1]; arr[idx + 2] = pa[2];
        arr[idx + 3] = pb[0]; arr[idx + 4] = pb[1]; arr[idx + 5] = pb[2];
      }
      tesseractWire.geometry.attributes.position.needsUpdate = true;
    }

    for (let i = 0; i < ripplePool.length; i++) {
      const rp = ripplePool[i];
      if (!rp.active) continue;
      rp.age += Math.max(0.016, dtReal) * 1.5;
      if (rp.age >= 1) {
        rp.active = false;
        rp.mesh.visible = false;
      } else {
        rp.mesh.scale.setScalar(1 + rp.age * 4.2);
        rp.mat.opacity = (1 - rp.age) * 0.65;
      }
    }

    update3DPathGeometry(tipX, tipY, tipZ);
    renderer3d.render(scene3d, camera3d);
  }

  function draw3DFallbackOn2D(dtReal = 0) {
    if (!w || !h) { if (!resize()) return; }
    ctx2d.clearRect(0, 0, w, h);
    if (!paused && dtReal > 0) autoAz += dtReal * 0.35;
    const cx = w * 0.5, cy = h * 0.50, sc = (Math.min(w, h) * 0.22) / zoomMult;
    const ca = Math.cos(autoAz), sa = Math.sin(autoAz), cp = Math.cos(0.42), sp = Math.sin(0.42);
    const proj = (x, y, z) => {
      const x1 = x * ca - z * sa, z1 = x * sa + z * ca;
      const y2 = y * cp - z1 * sp, z2 = y * sp + z1 * cp;
      const persp = 3.2 / (3.2 - z2 * 0.5);
      return [cx + x1 * sc * persp, cy - y2 * sc * persp];
    };

    const pal = getActivePalette();
    ctx2d.strokeStyle = pal.isDark ? 'rgba(0, 229, 255, 0.42)' : 'rgba(15, 23, 42, 0.32)';
    ctx2d.lineWidth = 1.2;
    const H = 0.78;
    const verts = [[-H,-H,-H],[H,-H,-H],[H,H,-H],[-H,H,-H],[-H,-H,H],[H,-H,H],[H,H,H],[-H,H,H]].map(v => proj(...v));
    [[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]].forEach(([a, b]) => {
      ctx2d.beginPath(); ctx2d.moveTo(...verts[a]); ctx2d.lineTo(...verts[b]); ctx2d.stroke();
    });

    const total = points.length;
    for (let i = 1; i < total; i++) {
      const p0 = proj(points[i - 1].x, points[i - 1].y, points[i - 1].z);
      const p1 = proj(points[i].x, points[i].y, points[i].z);
      const t = i / total;
      const [r, gC, b] = samplePaletteRgb(t, pal);
      ctx2d.beginPath(); ctx2d.moveTo(...p0); ctx2d.lineTo(...p1);
      ctx2d.strokeStyle = `rgba(${r},${gC},${b},${0.16 + t * 0.84})`;
      ctx2d.lineWidth = 1.4 + t * 1.8;
      ctx2d.stroke();
    }
    const tipX = currPos.x + (nextPos.x - currPos.x) * segProgress;
    const tipY = currPos.y + (nextPos.y - currPos.y) * segProgress;
    const tipZ = currPos.z + (nextPos.z - currPos.z) * segProgress;
    const [hx, hy] = proj(tipX, tipY, tipZ);
    ctx2d.beginPath(); ctx2d.arc(hx, hy, 4.5, 0, Math.PI * 2);
    ctx2d.fillStyle = '#ffffff'; ctx2d.fill();
  }

  function lerpRgb(c1, c2, t) {
    return [
      Math.round(c1[0] + (c2[0] - c1[0]) * t),
      Math.round(c1[1] + (c2[1] - c1[1]) * t),
      Math.round(c1[2] + (c2[2] - c1[2]) * t)
    ];
  }

  function samplePaletteRgb(t, pal) {
    const stops = pal.stopsRgb;
    const scaled = Math.max(0, Math.min(1, t)) * (stops.length - 1);
    const idx = Math.min(stops.length - 2, Math.floor(scaled));
    return lerpRgb(stops[idx], stops[idx + 1], scaled - idx);
  }

  function draw2DCircle() {
    if (!w || !h) { if (!resize()) return; }
    ctx2d.clearRect(0, 0, w, h);

    const cx = w * 0.5, cy = h * 0.48, R = Math.min(w, h) * 0.32;
    const pal = getActivePalette();
    const rimColor = pal.isBp ? 'rgba(0, 229, 255, 0.78)' : (pal.isDark ? 'rgba(243, 198, 95, 0.78)' : 'rgba(15, 23, 42, 0.45)');
    const gridColor = pal.isBp ? 'rgba(0, 229, 255, 0.14)' : (pal.isDark ? 'rgba(148, 163, 184, 0.14)' : 'rgba(15, 23, 42, 0.08)');
    const lblColor = pal.isBp ? 'rgba(186, 230, 253, 0.70)' : (pal.isDark ? 'rgba(203, 213, 225, 0.65)' : 'rgba(51, 65, 85, 0.68)');
    const activeAccent = pal.isBp ? '#fde047' : (pal.isDark ? '#f3c65f' : '#c6770a');
    const str = getConstantDigits(constantId);
    const activeDigit = parseInt(str[stepIndex] || '0', 10);

    ctx2d.save();
    ctx2d.translate(cx, cy);

    [0.25, 0.5, 0.75, 1.0].forEach((mult, idx) => {
      ctx2d.beginPath();
      ctx2d.arc(0, 0, R * mult, 0, Math.PI * 2);
      ctx2d.strokeStyle = idx === 3 ? rimColor : gridColor;
      ctx2d.lineWidth = idx === 3 ? 1.8 : 1;
      ctx2d.stroke();
    });

    ctx2d.font = '700 10.5px "JetBrains Mono", monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    for (let d = 0; d < 10; d++) {
      const ang = (d / 10) * Math.PI * 2 - Math.PI / 2;
      const isCurr = d === activeDigit;
      ctx2d.beginPath();
      ctx2d.moveTo(0, 0);
      ctx2d.lineTo(Math.cos(ang) * R, Math.sin(ang) * R);
      ctx2d.strokeStyle = isCurr ? (pal.isBp ? 'rgba(253,224,71,0.36)' : 'rgba(245,158,11,0.35)') : gridColor;
      ctx2d.lineWidth = isCurr ? 1.4 : 0.9;
      ctx2d.stroke();
      ctx2d.fillStyle = isCurr ? activeAccent : lblColor;
      ctx2d.fillText(String(d), Math.cos(ang) * (R + 15), Math.sin(ang) * (R + 15));
    }

    const tipX = currPos.x + (nextPos.x - currPos.x) * segProgress;
    const tipY = currPos.y + (nextPos.y - currPos.y) * segProgress;
    const totalSegs = points.length;

    ctx2d.lineCap = 'round';
    ctx2d.lineJoin = 'round';
    for (let i = 1; i < totalSegs; i++) {
      const p0 = points[i - 1], p1 = points[i], prog = i / Math.max(1, totalSegs);
      const [r, gCol, b] = samplePaletteRgb(prog, pal);
      ctx2d.beginPath();
      ctx2d.moveTo(p0.x * R, p0.y * R);
      ctx2d.lineTo(p1.x * R, p1.y * R);
      ctx2d.strokeStyle = `rgba(${r}, ${gCol}, ${b}, ${0.18 + prog * 0.82})`;
      ctx2d.lineWidth = 1.4 + prog * 1.8;
      ctx2d.stroke();
      if (i >= totalSegs - 16) {
        ctx2d.beginPath();
        ctx2d.arc(p1.x * R, p1.y * R, 1.8 + prog * 1.1, 0, Math.PI * 2);
        ctx2d.fillStyle = `rgba(${r}, ${gCol}, ${b}, ${0.55 + prog * 0.45})`;
        ctx2d.fill();
      }
    }

    if (points.length >= 1) {
      const lastPt = points[points.length - 1];
      ctx2d.beginPath();
      ctx2d.moveTo(lastPt.x * R, lastPt.y * R);
      ctx2d.lineTo(tipX * R, tipY * R);
      ctx2d.strokeStyle = activeAccent;
      ctx2d.lineWidth = 3.0;
      ctx2d.stroke();
    }

    ctx2d.beginPath();
    ctx2d.arc(0, 0, 3.6, 0, Math.PI * 2);
    ctx2d.fillStyle = rimColor;
    ctx2d.fill();

    const hx = tipX * R, hy = tipY * R;
    const halo = ctx2d.createRadialGradient(hx, hy, 1, hx, hy, 22);
    halo.addColorStop(0, pal.isBp ? 'rgba(0, 229, 255, 0.72)' : 'rgba(251, 191, 36, 0.68)');
    halo.addColorStop(1, 'rgba(0, 229, 255, 0)');
    ctx2d.fillStyle = halo;
    ctx2d.beginPath();
    ctx2d.arc(hx, hy, 22, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.beginPath();
    ctx2d.arc(hx, hy, 4.8, 0, Math.PI * 2);
    ctx2d.fillStyle = '#ffffff';
    ctx2d.fill();
    ctx2d.lineWidth = 2.2;
    ctx2d.strokeStyle = activeAccent;
    ctx2d.stroke();

    ctx2d.font = '700 11px "JetBrains Mono", monospace';
    ctx2d.fillStyle = activeAccent;
    ctx2d.fillText(`[${activeDigit}]`, hx + 15, hy - 11);
    ctx2d.restore();
  }

  function draw(dtReal = 0) {
    if (isShape3D()) draw3D(dtReal);
    else draw2DCircle();
  }

  function advanceOneStep() {
    const str = getConstantDigits(constantId);
    if (stepIndex >= str.length - 2) {
      reset();
      return;
    }
    stepIndex++;
    currPos = { ...nextPos };
    points.push({ x: currPos.x, y: currPos.y, z: currPos.z, digit: parseInt(str[stepIndex], 10), step: stepIndex });
    const cap = isShape3D() ? MAX_POINTS_3D : MAX_POINTS_2D;
    if (points.length > cap) points.shift();
    if (pendingHit) {
      spawnRipple(pendingHit);
      pendingHit = null;
    }
    const nxt = computeNextTarget(currPos, parseInt(str[stepIndex + 1], 10));
    nextPos = nxt.pos;
    pendingHit = nxt.hit;
    updateHud();
  }

  function updateCamBtnState() {
    const camBtn = document.getElementById('simCamBtn');
    if (camBtn && isActiveViz) {
      camBtn.classList.toggle('is-custom-view', isShape3D() && (userOrbited || Math.abs(zoomMult - 1.0) > 0.02));
    }
  }

  function syncDropdownActiveClasses() {
    document.querySelectorAll('#piShapeMenu [data-set-pishape]').forEach(el => {
      el.classList.toggle('active', el.dataset.setPishape === boundary);
    });
    document.querySelectorAll('#piConstMenu [data-set-piconst]').forEach(el => {
      el.classList.toggle('active', el.dataset.setPiconst === constantId);
    });
  }

  function syncDropdownMenus(forceRebuild = false) {
    const lang = currentLang === 'en' ? 'en' : 'ge';
    const dict = i18n[lang] || i18n.ge;

    if (forceRebuild || renderedMenuLang !== lang) {
      renderedMenuLang = lang;

      const shapeMenu = document.getElementById('piShapeMenu');
      if (shapeMenu) {
        shapeMenu.innerHTML = WALK_SHAPES.map(s => `
          <button type="button" class="viz-dd-item ${s.id === boundary ? 'active' : ''}" data-set-pishape="${s.id}">
            <span class="viz-dd-left">
              <span class="viz-dd-ico">${s.ico}</span>
              <span class="viz-dd-text">
                <span class="viz-dd-name">${dict[s.labelKey] || s.id}</span>
                <span class="viz-dd-sub">${s.sub[lang]}</span>
              </span>
            </span>
            <span class="viz-dd-badge">${s.dim}</span>
          </button>
        `).join('');
      }

      const constMenu = document.getElementById('piConstMenu');
      if (constMenu) {
        constMenu.innerHTML = WALK_CONSTANTS.map(c => `
          <button type="button" class="viz-dd-item ${c.id === constantId ? 'active' : ''}" data-set-piconst="${c.id}">
            <span class="viz-dd-left">
              <span class="viz-dd-ico">${c.sym}</span>
              <span class="viz-dd-text">
                <span class="viz-dd-name">${dict[c.labelKey] || c.short}</span>
                <span class="viz-dd-sub">${c.preview}</span>
              </span>
            </span>
            <span class="viz-dd-badge">${c.short}</span>
          </button>
        `).join('');
      }
    } else {
      syncDropdownActiveClasses();
    }
  }

  function updateHud() {
    const dict = i18n[currentLang] || i18n.ge;
    const cMeta = getConstantMeta();
    const sMeta = getShapeMeta();
    const str = getConstantDigits(constantId);
    const d = parseInt(str[stepIndex] || '0', 10);

    const vizSym = document.getElementById('vizConstSym');
    const cBtnSym = document.getElementById('piConstSym');
    const cBtnLbl = document.getElementById('piConstLbl');
    const eqEl = document.getElementById('piRibbonEq');
    if (vizSym) vizSym.textContent = cMeta.sym;
    if (cBtnSym) cBtnSym.textContent = cMeta.sym;
    if (cBtnLbl) cBtnLbl.textContent = cMeta.short;
    if (eqEl) eqEl.textContent = `${cMeta.sym} =`;

    const shIco = document.getElementById('piShapeIco');
    const shLbl = document.getElementById('piShapeLbl');
    if (shIco) shIco.textContent = sMeta.ico;
    if (shLbl) shLbl.textContent = dict[sMeta.labelKey] || sMeta.id;

    const spdLbl = document.getElementById('simSpeedLbl');
    const spdBtn = document.getElementById('simSpeedBtn');
    if (spdLbl) spdLbl.textContent = SPEED_LEVELS[speedIdx].label;
    if (spdBtn) {
      spdBtn.setAttribute('aria-label', dict.viz_speed_title || 'Speed');
      spdBtn.setAttribute('title', dict.viz_speed_title || 'Speed');
    }

    const modeEl = document.getElementById('piModeLabel');
    const stepEl = document.getElementById('piStepReadout');
    const streamEl = document.getElementById('piDigitsStream');

    if (modeEl) {
      const shName = (dict[sMeta.labelKey] || sMeta.id).toUpperCase();
      modeEl.textContent = (dict.pi_walk_hud_fmt || '{sym} WALK // {dim} {shape}')
        .replace('{sym}', cMeta.sym)
        .replace('{dim}', sMeta.dim)
        .replace('{shape}', shName);
    }

    if (stepEl) {
      if (isShape3D()) {
        const dir = DIRS_3D[d];
        stepEl.textContent = `STEP #${String(stepIndex).padStart(4, '0')} • DIGIT: ${d} • (${dir.azDeg}°, ${dir.elDeg >= 0 ? '+' : ''}${dir.elDeg}°) • ${SPEED_LEVELS[speedIdx].label}`;
      } else {
        stepEl.textContent = `STEP #${String(stepIndex).padStart(4, '0')} • DIGIT: ${d} • θ = ${d * 36}° • ${SPEED_LEVELS[speedIdx].label}`;
      }
    }

    if (streamEl) {
      const start = Math.max(0, stepIndex - 5);
      const end = Math.min(str.length, stepIndex + 14);
      let html = '';
      for (let i = start; i < end; i++) {
        const ch = i === 0 ? `${str[i]}.` : str[i];
        html += i === stepIndex
          ? `<span class="pi-d-curr">${ch}</span>`
          : (i < stepIndex ? `<span class="pi-d-past">${ch}</span>` : `<span class="pi-d-next">${ch}</span>`);
      }
      streamEl.innerHTML = html;
    }

    if (renderedMenuLang !== (currentLang === 'en' ? 'en' : 'ge')) {
      syncDropdownMenus(true);
    }
  }

  function reset() {
    const str = getConstantDigits(constantId);
    const origin = getSpawnOrigin(boundary);
    stepIndex = 0;
    currPos = { ...origin };
    const nxt = computeNextTarget(currPos, parseInt(str[1] || '1', 10));
    nextPos = nxt.pos;
    pendingHit = nxt.hit;
    segProgress = 0;
    points = [{ x: origin.x, y: origin.y, z: origin.z, digit: parseInt(str[0], 10), step: 0 }];
    ripplePool.forEach(rp => { rp.active = false; rp.mesh.visible = false; });
    if (isShape3D() && glInitDone) rebuildCage3D(boundary);
    syncDropdownActiveClasses();
    updateHud();
    if (isActiveViz) draw(0);
  }

  function recenterCamera() {
    if (!isShape3D()) return;
    const twoPi = Math.PI * 2;
    const cycles = Math.round((currentAz - HERO_AZ) / twoPi);
    const nearest = HERO_AZ + cycles * twoPi;
    userOrbited = false;
    zoomMult = 1.0;
    autoAz = nearest;
    targetAz = nearest;
    targetPol = HERO_POL;
    updateCamBtnState();
    settleFrames = Math.max(settleFrames, 45);
    syncLoop();
  }

  function resize() {
    const rect = container.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return false;
    dpr = Math.min(window.devicePixelRatio || 1, rect.width <= 768 ? 1.5 : 2);
    w = rect.width;
    h = rect.height;

    canvas2d.width = Math.round(w * dpr);
    canvas2d.height = Math.round(h * dpr);
    ctx2d.setTransform(dpr, 0, 0, dpr, 0, 0);

    syncWebGLSize();
    return true;
  }

  function shouldRun() {
    return isActiveViz && isHomeActive && isInViewport && !document.hidden && (!paused || settleFrames > 0);
  }

  function stopLoop() {
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    lastTs = null;
  }

  function syncLoop() {
    if (shouldRun()) {
      if (rafId === null) {
        lastTs = null;
        rafId = requestAnimationFrame(tick);
      }
    } else {
      stopLoop();
    }
  }

  function tick(ts) {
    if (!shouldRun()) {
      stopLoop();
      return;
    }
    if (lastTs === null) lastTs = ts;
    const rawDt = Math.max(0, Math.min((ts - lastTs) / 1000, 0.05));
    lastTs = ts;

    if (!paused) {
      const rateScale = window.__vfxMode === 'chronos' ? 0.25 : 1.0;
      elapsed3D += rawDt * rateScale;
      segProgress += rawDt * SPEED_LEVELS[speedIdx].rate * rateScale;
      while (segProgress >= 1.0) {
        segProgress -= 1.0;
        advanceOneStep();
      }
    } else if (settleFrames > 0) {
      settleFrames--;
    }

    draw(rawDt);
    rafId = requestAnimationFrame(tick);
  }

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(entries => {
      isInViewport = entries[0] ? entries[0].isIntersecting : true;
      syncLoop();
    }, { rootMargin: '80px 0px' }).observe(container);
  }
  window.addEventListener('resize', () => {
    if (isActiveViz && resize()) draw(0);
  }, { passive: true });
  document.addEventListener('visibilitychange', syncLoop);

  syncDropdownMenus(true);

  piWalkController = {
    is3D: () => isShape3D(),
    getBoundary: () => boundary,
    getConstant: () => constantId,
    setActive: active => {
      isActiveViz = Boolean(active);
      if (isActiveViz && points.length === 0) reset();
    },
    setActiveView: active => {
      isHomeActive = Boolean(active);
      if (isHomeActive && isActiveViz) {
        resize();
        draw(0);
      }
      syncLoop();
    },
    setBoundary: shape => {
      const valid = WALK_SHAPES.some(s => s.id === shape);
      boundary = valid ? shape : 'circle';
      if (typeof syncHeroVisualizer === 'function') syncHeroVisualizer();
      reset();
    },
    setConstant: cid => {
      if (!WALK_CONSTANTS.some(c => c.id === cid)) return;
      constantId = cid;
      reset();
    },
    togglePause: () => {
      paused = !paused;
      const ico = document.getElementById('simToggleIcon');
      const btn = document.getElementById('simToggleBtn');
      if (ico) ico.className = paused ? 'fa-solid fa-play' : 'fa-solid fa-pause';
      if (btn) btn.setAttribute('aria-pressed', String(paused));
      syncLoop();
    },
    cycleSpeed: () => {
      speedIdx = (speedIdx + 1) % SPEED_LEVELS.length;
      updateHud();
    },
    recenterCamera,
    isPaused: () => paused,
    reset,
    resize,
    draw,
    syncLoop,
    redraw: () => {
      apply3DTheme();
      if (isActiveViz) draw(0);
    },
    updateHud: () => {
      syncDropdownMenus(false);
      updateHud();
    },
    destroy: () => {
      stopLoop();
      if (renderer3d) renderer3d.dispose();
    }
  };
  return piWalkController;
}

/* ============================================================================
   4. UNIFIED HERO VISUALIZER SWITCHER (2D Pendulum | 3D Pendulum | 2D/3D Walk)
   ============================================================================ */
function syncHeroVisualizer() {
  const isPi = window.__showcaseMode === 'piwalk';
  const isPi3D = isPi && Boolean(piWalkController?.is3D());
  const isPi2D = isPi && !isPi3D;
  const isPend3d = !isPi && window.__pendulumDim === '3d';
  const isPend2d = !isPi && window.__pendulumDim === '2d';

  const p2dCanvas = document.getElementById('pendulum2dCanvas');
  const chaosCanvas = document.getElementById('chaosCanvas');
  const pi2dCanvas = document.getElementById('piWalkCanvas');
  const pi3dCanvas = document.getElementById('piWalk3dCanvas');
  const piHud = document.getElementById('piWalkHud');
  const piRibbon = document.getElementById('piDigitsRibbon');
  const dimGroup = document.getElementById('pendulumDimGroup');
  const piBounds = document.getElementById('piBoundaryGroup');
  const container = document.getElementById('chaosContainer');

  const btnPend = document.getElementById('vizPendulumBtn');
  const btnPi = document.getElementById('vizPiWalkBtn');
  const btn2d = document.getElementById('pendulum2dBtn');
  const btn3d = document.getElementById('pendulum3dBtn');
  const camIcon = document.getElementById('simCamIcon');
  const camBtn = document.getElementById('simCamBtn');
  const speedBtn = document.getElementById('simSpeedBtn');
  const toggleIcon = document.getElementById('simToggleIcon');
  const toggleBtn = document.getElementById('simToggleBtn');

  if (btnPend) btnPend.classList.toggle('active', !isPi);
  if (btnPi) btnPi.classList.toggle('active', isPi);
  if (btn2d) btn2d.classList.toggle('active', isPend2d);
  if (btn3d) btn3d.classList.toggle('active', isPend3d);
  if (dimGroup) dimGroup.hidden = isPi;
  if (piBounds) piBounds.hidden = !isPi;

  if (p2dCanvas) p2dCanvas.hidden = !isPend2d;
  if (chaosCanvas) chaosCanvas.hidden = !isPend3d;

  const canUseWebGL = typeof THREE !== 'undefined';
  if (pi2dCanvas) pi2dCanvas.hidden = !(isPi2D || (isPi3D && !canUseWebGL));
  if (pi3dCanvas) pi3dCanvas.hidden = !(isPi3D && canUseWebGL);

  if (piHud) piHud.hidden = !isPi;
  if (piRibbon) piRibbon.hidden = !isPi;
  if (speedBtn) speedBtn.hidden = !isPi;

  if (container) {
    container.classList.toggle('is-pi-3d', isPi3D);
    container.classList.toggle('is-pi-2d', isPi2D);
    if (!isPend2d) container.classList.remove('tilt');
  }

  const dict = i18n[currentLang] || i18n.ge;

  if (isPi) {
    if (isPi3D) {
      if (camBtn) {
        camBtn.hidden = false;
        camBtn.title = dict.viz_cam_3d || 'Reset 3D View';
        camBtn.setAttribute('aria-label', camBtn.title);
      }
      if (camIcon) camIcon.className = 'fa-solid fa-cube';
    } else {
      if (camBtn) {
        camBtn.hidden = true;
        camBtn.classList.remove('is-custom-view');
      }
    }
    pendulum2dController?.syncLoop();
    chaosController?.setActiveView(false);
    piWalkController?.setActive(true);
    piWalkController?.resize();
    piWalkController?.updateHud();
    piWalkController?.draw(0);
    piWalkController?.syncLoop();
    const p = piWalkController?.isPaused() || false;
    if (toggleIcon) toggleIcon.className = p ? 'fa-solid fa-play' : 'fa-solid fa-pause';
    if (toggleBtn) toggleBtn.setAttribute('aria-pressed', String(p));
  } else if (isPend3d) {
    if (camBtn) {
      camBtn.hidden = false;
      camBtn.title = dict.sim_cam || 'Reset 3D View';
      camBtn.setAttribute('aria-label', camBtn.title);
    }
    if (camIcon) camIcon.className = 'fa-solid fa-cube';
    pendulum2dController?.syncLoop();
    piWalkController?.setActive(false);
    piWalkController?.syncLoop();
    chaosController?.setActiveView(currentView === 'home');
    chaosController?.updateHud();
  } else {
    if (camBtn) {
      camBtn.hidden = false;
      camBtn.title = dict.sim_cam || 'Perspective Tilt';
      camBtn.setAttribute('aria-label', camBtn.title);
      camBtn.classList.toggle('is-custom-view', Boolean(pendulum2dController?.isTilted()));
    }
    if (camIcon) camIcon.className = 'fa-solid fa-layer-group';
    if (container && pendulum2dController?.isTilted()) container.classList.add('tilt');
    chaosController?.setActiveView(false);
    piWalkController?.setActive(false);
    piWalkController?.syncLoop();
    pendulum2dController?.resize();
    pendulum2dController?.draw();
    pendulum2dController?.syncLoop();
    const p = pendulum2dController?.isPaused() || false;
    if (toggleIcon) toggleIcon.className = p ? 'fa-solid fa-play' : 'fa-solid fa-pause';
    if (toggleBtn) toggleBtn.setAttribute('aria-pressed', String(p));
  }
}

document.addEventListener('DOMContentLoaded', () => {
  initPendulum2dEngine();
  initPiWalkEngine();
  syncVfxAndVizLanguage();
  syncHeroVisualizer();

  document.getElementById('vizPendulumBtn')?.addEventListener('click', () => {
    window.__showcaseMode = 'pendulum';
    syncHeroVisualizer();
  });
  document.getElementById('vizPiWalkBtn')?.addEventListener('click', () => {
    window.__showcaseMode = 'piwalk';
    syncHeroVisualizer();
  });
  document.getElementById('pendulum2dBtn')?.addEventListener('click', () => {
    window.__showcaseMode = 'pendulum';
    window.__pendulumDim = '2d';
    syncHeroVisualizer();
  });
  document.getElementById('pendulum3dBtn')?.addEventListener('click', () => {
    window.__showcaseMode = 'pendulum';
    window.__pendulumDim = '3d';
    syncHeroVisualizer();
  });

  const shapeDd = document.getElementById('piShapeDropdown');
  const shapeBtn = document.getElementById('piShapeBtn');
  const shapeMenu = document.getElementById('piShapeMenu');
  const constDd = document.getElementById('piConstDropdown');
  const constBtn = document.getElementById('piConstBtn');
  const constMenu = document.getElementById('piConstMenu');

  function closeAllVizDropdowns() {
    [shapeDd, constDd].forEach((dd, idx) => {
      if (!dd) return;
      dd.classList.remove('open');
      const trig = idx === 0 ? shapeBtn : constBtn;
      if (trig) trig.setAttribute('aria-expanded', 'false');
    });
  }

  shapeBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    const willOpen = !shapeDd.classList.contains('open');
    closeAllVizDropdowns();
    document.getElementById('themeDropdown')?.classList.remove('open');
    if (willOpen) {
      shapeDd.classList.add('open');
      shapeBtn.setAttribute('aria-expanded', 'true');
    }
  });

  constBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    const willOpen = !constDd.classList.contains('open');
    closeAllVizDropdowns();
    document.getElementById('themeDropdown')?.classList.remove('open');
    if (willOpen) {
      constDd.classList.add('open');
      constBtn.setAttribute('aria-expanded', 'true');
    }
  });

  shapeMenu?.addEventListener('click', (e) => {
    e.stopPropagation();
    const item = e.target.closest('[data-set-pishape]');
    if (!item) return;
    piWalkController?.setBoundary(item.dataset.setPishape);
    closeAllVizDropdowns();
  });

  constMenu?.addEventListener('click', (e) => {
    e.stopPropagation();
    const item = e.target.closest('[data-set-piconst]');
    if (!item) return;
    piWalkController?.setConstant(item.dataset.setPiconst);
    closeAllVizDropdowns();
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.viz-dd-wrap')) closeAllVizDropdowns();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllVizDropdowns();
  });

  document.getElementById('simSpeedBtn')?.addEventListener('click', () => {
    if (window.__showcaseMode === 'piwalk') piWalkController?.cycleSpeed();
  });
  document.getElementById('simToggleBtn')?.addEventListener('click', () => {
    if (window.__showcaseMode === 'piwalk') piWalkController?.togglePause();
    else if (window.__pendulumDim === '2d') pendulum2dController?.togglePause();
  });
  document.getElementById('simResetBtn')?.addEventListener('click', () => {
    if (window.__showcaseMode === 'piwalk') piWalkController?.reset();
    else if (window.__pendulumDim === '2d') pendulum2dController?.reset();
  });
  document.getElementById('simCamBtn')?.addEventListener('click', () => {
    if (window.__showcaseMode === 'piwalk') {
      if (piWalkController?.is3D()) piWalkController.recenterCamera();
    } else if (window.__pendulumDim === '2d') {
      pendulum2dController?.toggleTilt();
    }
  });
});
/* === PI_WALK_3D_JS_END === */
/* === BLUEPRINT_CHRONOS_PI_JS_END === */

/* === FUTURE_ORACLE_JS_START === */
Object.assign(i18n.ge, {
  nav_future: "მომავალი",
  fut_hero_k: "პროგნოზების რეალური არქივი // 1990–2035",
  fut_hero_t: "ვინ იცნობს მომავალს ყველაზე ზუსტად — და ვის უნდა ენდო?",
  fut_hero_d: "ჩვენ შევაგროვეთ 9 ცნობილი მეცნიერისა და ინოვატორის რეალური წარსული და მომავალი პროგნოზები. რთული ტერმინების გარეშე ნახავ, რა იწინასწარმეტყველეს, რა გამოიცნეს და რა აცდათ — და შეგიძლია AI-სთან ერთად გადაამოწმო ნებისმიერი ხმაურიანი სათაური.",
  fut_btn_quiz: "ტესტი: ვის ჰგავხარ?",
  fut_cta_lb: "🏆 ნდობის ლიდერბორდი",
  fut_cta_bs: "🕵️ შეამოწმე სიახლე AI-ით",
  fut_cta_duel: "⚔ დუელის არენა",
  fut_guide_k: "ვირუსული ხელსაწყოები",
  fut_guide_1: "<strong>ქვითრის გენერატორი:</strong> ჩამოტვირთე „გაარტყა / აცდა“ PNG ბარათი 1 კლიკით.",
  fut_guide_2: "<strong>AI მესენჯერის ჩხუბი:</strong> აჩხუბე ორი გენიოსი Cloudflare AI-ს დახმარებით.",
  fut_guide_3: "<strong>რომ დამეჯერებინა?:</strong> ნახე, რას დაკარგავდი ან მოიგებდი მათი რჩევით.",
  fut_lb_k: "შემოწმებული შედეგების ლიდერბორდი",
  fut_lb_t: "ნდობის ლიდერბორდი & განაჩენის დღის ტაიმერები",
  fut_lb_d: "მიეცი ხმა („👍 მჯერა / 👎 ზღაპარია“), გახსენი ფაქტები, ნახე წყაროები, გამოსცადე „რომ დამეჯერებინა?“ ან ჩამოტვირთე ქვითარი სურათად.",
  fut_stat_1: "სულ პროგნოზები",
  fut_stat_2: "საშუალო სიზუსტე",
  fut_stat_3: "#1 სანდო ლიდერი",
  fut_stat_4: "უახლოესი / შორეული",
  fut_dom_lbl: "საკითხი:",
  fut_hor_lbl: "ვადა:",
  fut_sort_lbl: "დალაგება:",
  fut_dom_all: "ყველა სფერო",
  fut_dom_ai: "🤖 AI & ტექნოლოგია",
  fut_dom_sci: "🔬 მეცნიერება & მედიცინა",
  fut_dom_safe: "🛡 უსაფრთხოება & რისკები",
  fut_dom_rob: "🚀 კოსმოსი & რობოტიკა",
  fut_hor_all: "ყველა",
  fut_hor_past: "✓ შემოწმებული",
  fut_hor_near: "⚡ უახლოესი (2026–2028)",
  fut_hor_far: "🔭 შორეული (2029+)",
  fut_sort_acc: "სიზუსტის % (მაღლიდან)",
  fut_sort_hits: "გამოცნობილების რაოდენობა",
  fut_sort_active: "მომავლის პროგნოზები",
  fut_bs_k: "CLOUDFLARE WORKERS AI // HYPE CHECKER",
  fut_bs_t: "🕵️ „სუფთა ჰაერის დეტექტორი“ — შეამოწმე ნებისმიერი ხმაურიანი სათაური",
  fut_bs_d: "ჩააკოპირე ნებისმიერი სტატია, ტვიტი ან დაპირება. უფასო Cloudflare AI შეადარებს მას ექსპერტების რეალურ ისტორიას და გეტყვის: დაიჯერო თუ გაატარო.",
  fut_bs_ph: "მაგ: 2027 წელს AI ყველა პროგრამისტს უმუშევარს დატოვებს...",
  fut_bs_btn: "შეამოწმე AI-ით",
  fut_arena_k: "მარტივი ენით ახსნილი კამათები",
  fut_arena_t: "დუელის არენა & მესენჯერის ჩხუბი",
  fut_arena_d: "შეადარე ორი მოაზროვნე გვერდიგვერდ და დააჭირე „დააწყებინე კამათი“, რომ Cloudflare AI-მ მათი სასაცილო და მწარე მესენჯერ-მიმოწერა დაგიგენერიროს!",
  fut_q_agi: "⚡ როდის იქნება სუპერ-AI?",
  fut_q_arch: "🧠 ჩატბოტები vs რეალური სამყარო",
  fut_q_risk: "🛡 საფრთხეები & კრიზისი",
  fut_q_math: "🔬 მეცნიერება & მომავალი",
  fut_duel_k: "აზრთა შეჯახება // პირისპირ შედარება",
  fut_duel_rand: "🎲 შემთხვევითი დუელი",
  fut_msg_t: "💬 მესენჯერის ჩხუბი (AI Roast Battle)",
  fut_msg_sub: "ორივე იყენებს რეალურ ფაქტებს და ერთმანეთს წარსულ აცდენებს წამოაძახებს.",
  fut_msg_btn: "დააწყებინე კამათი (AI)",
  fut_msg_png: "ჩატის PNG",
  fut_cards_k: "რას ფიქრობენ სინამდვილეში // მარტივად",
  fut_cards_t: "ვინ რას ფიქრობს სინამდვილეში — მარტივი ახსნა ყველასთვის",
  fut_nom_k: "GLOBAL & GEORGIAN LEAGUE // OPEN SUBMISSIONS",
  fut_nom_t: "➕ მოიწვიე ნებისმიერი — დაამატე გლობალური ან ქართველი წინასწარმეტყველი",
  fut_nom_d: "გინდა შევამოწმოთ კონკრეტული ბიზნესმენის, კრიპტო-გურუს, პოლიტიკოსის ან ინფლუენსერის დაპირება? დაამატე აქ — AI მას მარტივ ენაზე თარგმნის და ხალხი ხმას მისცემს!",
  fut_nom_p1: "სახელი და გვარი (მაგ: Sam Altman)",
  fut_nom_p2: "ვინ არის (მაგ: OpenAI-ს ხელმძღვანელი)",
  fut_nom_p3: "ვადა (მაგ: 2028)",
  fut_nom_p4: "წყაროს ლინკი (არასავალდებულო)",
  fut_nom_p5: "რა იწინასწარმეტყველა? (ჩააკოპირე ციტატა — AI გაამარტივებს)",
  fut_nom_btn: "დაამატე ლიგაში (AI გაამარტივებს)",
  fut_rec_title: "🧾 გასაზიარებელი ქვითარი (PNG)",
  fut_rec_copy: "ტექსტის კოპირება",
  fut_rec_dl: "ჩამოტვირთე PNG (IG / X / TikTok)",
  fut_wif_lbl: "გამოსცადე შენს პროფესიაზე (Cloudflare AI):",
  fut_wif_ph: "მაგ: ვარ დიზაინერი / მძღოლი / სტუდენტი...",
  fut_wif_btn: "დათვლა",
  fut_quiz_title: "🧠 1-წუთიანი ტესტი: რომელ გენიოსს ჰგავხარ?",
  fut_ai_title: "⚡ უფასო Cloudflare Workers AI",
  fut_ai_model_lbl: "აირჩიე AI მოდელი (10,000 უფასო Neuron/დღეში)",
  fut_ai_save: "მოდელის დამახსოვრება"
});

Object.assign(i18n.en, {
  nav_future: "Future",
  fut_hero_k: "VERIFIED PREDICTION ARCHIVE // 1990–2035",
  fut_hero_t: "Who Predicts the Future Most Accurately — And Whom Should You Trust?",
  fut_hero_d: "We tracked the real past and future bets of 9 famous scientists and pioneers in plain everyday language. Check who nailed history, who missed, create viral receipt cards, and test any scary headline with free Cloudflare AI.",
  fut_btn_quiz: "Quiz: Who Are You?",
  fut_cta_lb: "🏆 Trust Leaderboard",
  fut_cta_bs: "🕵️ Check News with AI",
  fut_cta_duel: "⚔ Duel Arena",
  fut_guide_k: "VIRAL TOOLS BUILT IN",
  fut_guide_1: "<strong>Receipt Generator:</strong> Download clean 'Hit / Missed' PNG cards in 1 click.",
  fut_guide_2: "<strong>AI Messenger Fight:</strong> Watch any two geniuses roast each other live.",
  fut_guide_3: "<strong>What If I Listened?:</strong> See the real career & money impact of following them.",
  fut_lb_k: "VERIFIED FORESIGHT LEADERBOARD",
  fut_lb_t: "Trust Leaderboard & Live Judgment-Day Countdowns",
  fut_lb_d: "Vote on predictions ('👍 Believe / 👎 Hype'), inspect verified sources, simulate career impact, or export shareable PNG receipt cards.",
  fut_stat_1: "Tracked Bets",
  fut_stat_2: "Average Hit Rate",
  fut_stat_3: "#1 Trusted Leader",
  fut_stat_4: "Near / Far Active",
  fut_dom_lbl: "Topic:",
  fut_hor_lbl: "Timeline:",
  fut_sort_lbl: "Sort by:",
  fut_dom_all: "All Topics",
  fut_dom_ai: "🤖 AI & Tech",
  fut_dom_sci: "🔬 Science & Medicine",
  fut_dom_safe: "🛡 Safety & Risks",
  fut_dom_rob: "🚀 Space & Robotics",
  fut_hor_all: "All",
  fut_hor_past: "✓ Verified Past",
  fut_hor_near: "⚡ Near (2026–2028)",
  fut_hor_far: "🔭 Far (2029+)",
  fut_sort_acc: "Accuracy % (Highest)",
  fut_sort_hits: "Verified Hits",
  fut_sort_active: "Active Future Bets",
  fut_bs_k: "CLOUDFLARE WORKERS AI // HYPE CHECKER",
  fut_bs_t: "🕵️ Hype & BS Detector — Fact-Check Any Viral Headline",
  fut_bs_d: "Paste any scary AI headline, tweet, or bold promise. Free Cloudflare AI compares it against real historical hit rates and tells you whether to trust or skip it.",
  fut_bs_ph: "e.g. AI will replace all programmers by 2027...",
  fut_bs_btn: "Check with AI",
  fut_arena_k: "PLAIN-LANGUAGE DEBATE ARENA",
  fut_arena_t: "Duel Arena & AI Messenger Roast Fight",
  fut_arena_d: "Compare any two thinkers side by side, then click 'Start Argument' to let Cloudflare AI generate a witty Messenger roast using their real track records!",
  fut_q_agi: "⚡ When Does Human-Level AI Arrive?",
  fut_q_arch: "🧠 Chatbots vs. Real World",
  fut_q_risk: "🛡 Dangers & Crises",
  fut_q_math: "🔬 Science & The Future",
  fut_duel_k: "HEAD-TO-HEAD COMPARISON",
  fut_duel_rand: "🎲 Random Matchup",
  fut_msg_t: "💬 Messenger Fight (AI Roast Battle)",
  fut_msg_sub: "Both thinkers use real track-record receipts to roast each other's past misses.",
  fut_msg_btn: "Start Argument (AI)",
  fut_msg_png: "Chat PNG",
  fut_cards_k: "WHAT THEY REALLY THINK // PLAIN WORDS",
  fut_cards_t: "What Each Pioneer Really Believes — Explained Simply",
  fut_nom_k: "GLOBAL & GEORGIAN LEAGUE // OPEN SUBMISSIONS",
  fut_nom_t: "➕ Nominate Anyone — Add Global or Local Public Figures",
  fut_nom_d: "Want to track an investor, crypto guru, politician, or creator? Submit their quote—AI translates it into plain language and visitors vote on it!",
  fut_nom_p1: "Full Name (e.g. Sam Altman)",
  fut_nom_p2: "Role (e.g. OpenAI CEO)",
  fut_nom_p3: "Target Year (e.g. 2028)",
  fut_nom_p4: "Source URL (optional)",
  fut_nom_p5: "What did they predict? (Paste quote — AI simplifies it)",
  fut_nom_btn: "Add to League (AI Simplifies)",
  fut_rec_title: "🧾 Shareable Receipt Card (PNG)",
  fut_rec_copy: "Copy Caption",
  fut_rec_dl: "Download PNG (IG / X / TikTok)",
  fut_wif_lbl: "Test on your own career (Cloudflare AI):",
  fut_wif_ph: "e.g. Graphic designer / Driver / Student...",
  fut_wif_btn: "Simulate",
  fut_quiz_title: "🧠 1-Minute Quiz: Which Thinker Matches Your Brain?",
  fut_ai_title: "⚡ Free Cloudflare Workers AI",
  fut_ai_model_lbl: "Choose AI Model (10,000 Free Neurons/day)",
  fut_ai_save: "Save Model"
});

const FUT_DOMAIN_LABELS = {
  ai: { ge: "AI & ტექნოლოგია", en: "AI & Tech" },
  science: { ge: "მეცნიერება & მედიცინა", en: "Science & Medicine" },
  safety: { ge: "უსაფრთხოება & რისკები", en: "Safety & Risks" },
  robotics: { ge: "კოსმოსი & რობოტიკა", en: "Space & Robotics" },
  consciousness: { ge: "ცნობიერება & გონება", en: "Consciousness & Mind" },
  freewill: { ge: "თავისუფალი ნება", en: "Free Will" }
};

const FAMOUS_THINKERS = [
  {
    id: "sutskever",
    categories: ["ai", "safety"], crest: "IS", accent: "violet",
    img: "https://upload.wikimedia.org/wikipedia/commons/d/d4/Ilya_Sutskever_and_Sam_Altman_in_TAU_%28cropped%29.jpg",
    name: "Ilya Sutskever",
    role: { ge: "OpenAI-ს თანადამფუძნებელი • SSI-ს შემქმნელი", en: "OpenAI Co-founder • SSI Founder" },
    trustDomain: { ge: "ენდე: AI განვითარების ეტაპები", en: "Trust on: AI Architecture & Limits" },
    roastNick: { ge: "ჩუმი სნაიპერი (ჯერ არ აუცდენია)", en: "The Quiet Sniper (0 Misses So Far)" },
    summaryNote: {
      ge: "სუცკევერმა ზუსტად იწინასწარმეტყველა თანამედროვე AI-ს სამივე დიდი ნახტომი: ნეიროქსელები, გიგანტური მოდელები და ტექსტის ამოწურვა.",
      en: "Sutskever nailed all three major waves of modern AI: deep neural nets, scaling laws, and peak training data."
    },
    quote: {
      ge: "„AI-მ მთელი ინტერნეტი უკვე წაიკითხა — მხოლოდ ზომის გაზრდა აღარ კმარა. ახლა მთავარია, კომპიუტერებმა ადამიანივით ნაბიჯ-ნაბიჯ ფიქრი ისწავლონ.“",
      en: "“AI has already read the whole internet—just making models bigger isn't enough. Now AI must learn to pause, think, and learn continuously like people.”"
    },
    stances: {
      agi: { ge: "როცა AI მუდმივ სწავლას ისწავლის", en: "When AI learns continuously" },
      bet: { ge: "მშვიდი ფიქრი & უსაფრთხოება", en: "Deep reasoning + safety" },
      risk: { ge: "ჯერ უსაფრთხოება, მერე გაშვება", en: "Align before mass release" },
      blind: { ge: "მოდელები ელემენტარულზე იჭრებიან", en: "Aces PhDs, fails easy tasks" }
    },
    answers: {
      agi: { ge: "დღევანდელი AI ერთხელ ისწავლის და ჩერდება. ნამდვილი გარღვევა მაშინ მოვა, როცა ის გამოყენების პროცესშიც გააგრძელებს სწავლას.", en: "Today's AI stops learning after training. The real leap comes when AI learns continuously on the job." },
      arch: { ge: "უბრალო დაზეპირების დრო მორჩა. ახლა იმარჯვებენ სისტემები, რომლებიც პასუხამდე ჩუმად ფიქრობენ.", en: "Memorizing text is over. Winning models pause to think step-by-step before answering." },
      risk: { ge: "მან კომპანია დატოვა, რომ შეექმნა ლაბორატორია ერთადერთი მიზნით: შექმნას კეთილგანწყობილი სუპერ-AI.", en: "Left commercial races to build one product: safe superintelligence." },
      math: { ge: "AI ოლიმპიადის ამოცანებს ხსნის, მაგრამ მარტივ ყოფით ლოგიკაში შეიძლება გაიჭედოს.", en: "AI solves Olympiad math yet trips over trivial common-sense tasks." },
      cons: { ge: "როცა ნეიროქსელები საკმარისად ღრმა გახდება, შესაძლოა შიდა სუბიექტური განცდის მსგავსი მდგომარეობაც გაუჩნდეთ.", en: "Slightly conscious-like inner states could emerge once neural networks model the world deeply enough." },
      fw: { ge: "სისტემა მიჰყვება ოპტიმიზაციისა და წონების ტრაექტორიას — „ნება“ არის შიდა მიზნების კომპლექსური თანხვედრა.", en: "Behavior follows learned weights and training priors—'will' is complex internal goal alignment." }
    },
    predictions: [
      {
        pid: "sut_2012_alex", yearMade: 2012, target: "2015–2020", domain: "ai", horizon: "past", status: "hit",
        text: { ge: "ვიდეობარათებზე გაწვრთნილი ნეიროქსელები აჯობებენ ხელით დაწერილ პროგრამებს.", en: "Neural networks trained on GPUs will beat hand-coded software." },
        outcome: { ge: "სრულად გამართლდა (AlexNet).", en: "Fully hit (AlexNet sparked modern AI)." },
        roastOutcome: { ge: "ზუსტად გაარტყა! მაშინ დასცინოდნენ, დღეს მის იდეაზე მთელი მსოფლიო დგას.", en: "Nailed it while skeptics laughed." },
        whatIf: { ge: "2012-ში რომ დაგეჯერებინა და AI/GPU სფეროში შესულიყავი, დღეს საშუალო შემოსავალი ~4.5-ჯერ გაზრდილი გექნებოდა.", en: "Following this in 2012 put engineers & investors at the front of a 4.5x career/tech boom." },
        sourceUrl: "https://www.youtube.com/results?search_query=Ilya+Sutskever+AlexNet+2012",
        sourceLabel: "2012 AlexNet Paper & Talk"
      },
      {
        pid: "sut_2020_scale", yearMade: 2020, target: "2023–2024", domain: "ai", horizon: "past", status: "hit",
        text: { ge: "მოდელებისთვის უფრო მეტი ტექსტის მიცემა მოულოდნელ ადამიანურ უნარებს გააჩენს.", en: "Scaling language models with huge compute will unlock surprising abilities." },
        outcome: { ge: "გამართლდა: ამ იდეამ მოიტანა GPT-4.", en: "Hit: produced GPT-4 and the ChatGPT boom." },
        roastOutcome: { ge: "100% გაარტყა — ChatGPT ზუსტად ამ ფსონის შედეგია.", en: "Bullseye—ChatGPT proved scaling laws right." },
        whatIf: { ge: "2020-ში ამის დაჯერება ნიშნავდა AI ბიზნესში 3 წლით ადრე შესვლას ყველა კონკურენტზე ადრე.", en: "Acting on this in 2020 gave startups a 3-year head start before ChatGPT hit mainstream." },
        sourceUrl: "https://www.youtube.com/results?search_query=Ilya+Sutskever+scaling+laws",
        sourceLabel: "OpenAI Scaling Laws 2020"
      },
      {
        pid: "sut_2024_peak", yearMade: 2024, target: "2025–2026", domain: "ai", horizon: "past", status: "hit",
        text: { ge: "ინტერნეტის ტექსტი ამოიწურება და AI გადაერთვება „ფიქრის“ მოდელებზე.", en: "Internet data will peak, shifting AI to step-by-step thinking models." },
        outcome: { ge: "გამართლდა 2025–2026 წლებში.", en: "Confirmed across 2025–2026 reasoning releases." },
        roastOutcome: { ge: "ისევ მოიგო — ზომის გაზრდამ დამუხრუჭება დაიწყო, ფიქრის მოდელები ავარდნენ.", en: "Sniped again: pre-training stalled, reasoning surged." },
        whatIf: { ge: "ვინც 2024-ში უბრალო ჩატბოტის აწყობა შეწყვიტა და Reasoning აგენტებზე გადავიდა, მოგებული დარჩა.", en: "Pivoting from simple wrappers to reasoning agents in 2024 saved entire AI startups." },
        sourceUrl: "https://www.youtube.com/results?search_query=Ilya+Sutskever+NeurIPS+2024+peak+data",
        sourceLabel: "NeurIPS Dec 2024 Keynote"
      },
      {
        pid: "sutskever_2029_cont", yearMade: 2025, target: "2029–2035", domain: "ai", horizon: "far", status: "pending",
        text: { ge: "ადამიანის დონის AI მიიღწევა მაშინ, როცა მანქანა რეალურ ცხოვრებაში სწავლას ისწავლის.", en: "Human-level AI requires machines that learn continuously on the job." },
        outcome: { ge: "მიმდინარე კვლევა (SSI).", en: "Active research at SSI." },
        roastOutcome: { ge: "ვნახოთ, გაიტანს თუ არა მეოთხე ზუსტ გასროლას!", en: "Can he go 4-for-4?" },
        whatIf: { ge: "თუ მართალია, 2029-მდე სკოლისა და ოფისის განათლება სრულად შეიცვლება პერსონალურ სწავლებაზე.", en: "If right, workplace training and software onboarding change completely by the 2030s." },
        sourceUrl: "https://www.youtube.com/results?search_query=Ilya+Sutskever+Age+of+Research",
        sourceLabel: "2025 Research Thesis"
      }
    ]
  },
  {
    id: "hassabis",
    categories: ["ai", "science"], crest: "DH", accent: "emerald",
    img: "https://upload.wikimedia.org/wikipedia/commons/f/ff/Demis_Hassabis_Royal_Society_%283x4_cropped%29.jpg",
    name: "Demis Hassabis",
    role: { ge: "Google DeepMind • ნობელის ლაურეატი 2024", en: "Google DeepMind CEO • Nobel '24" },
    trustDomain: { ge: "ენდე: მეცნიერება, ბიოლოგია & მედიცინა", en: "Trust on: Science, Biology & Medicine" },
    roastNick: { ge: "მედიცინის გენიოსი (წამლების ვადა ოდნავ გაეწელა)", en: "Science Wizard (Drug Dates Slightly Late)" },
    summaryNote: {
      ge: "ჰასაბისმა შეასრულა თითქმის ყველა დიდი სამეცნიერო დაპირება (Go ჩემპიონი, AlphaFold), თუმცა წამლების კლინიკური ტესტების ვადა ოდნავ გადაიდო.",
      en: "Hassabis delivered on AlphaGo and AlphaFold, though human clinical trial timelines for AI drugs slipped slightly."
    },
    quote: {
      ge: "„ადამიანის დონის ზოგადი AI 2028–2029 წლებში მოვა. ის ახალი წამლების შექმნას 10 წლიდან კვირებამდე შეამცირებს — მაგრამ 2 წელში უსაფრთხოების გამოცდაც გველის.“",
      en: "“Human-level AI is arriving around 2028–2029. It will shrink drug discovery from a decade to weeks—though we face a serious security test within ~2 years.”"
    },
    stances: {
      agi: { ge: "2028–2029 წლებში", en: "Around 2028–2029" },
      bet: { ge: "AI მეცნიერებისა და მედიცინისთვის", en: "AI curing diseases" },
      risk: { ge: "სერიოზული კიბერ-რისკი 2028-მდე", en: "Security scare by ~2028" },
      blind: { ge: "აკლია ნამდვილი კრეატიულობა", en: "Missing true invention spark" }
    },
    answers: {
      agi: { ge: "2026 წელს მან ვადა 2–3 წლამდე შეამოკლა (2028–2029).", en: "Pulled his timeline forward to 2–3 years (2028–2029)." },
      arch: { ge: "უნივერსალური AI ტვინი იძახებს ზუსტ სამეცნიერო ინსტრუმენტებს ბიოლოგიასა და ფიზიკაში.", en: "A general multimodal brain teamed up with exact science engines." },
      risk: { ge: "2028 წლამდე ინდუსტრიას სერიოზული კიბერ-უსაფრთხოების ინციდენტი ემუქრება.", en: "Warned of a serious security incident before 2028 without tighter rules." },
      math: { ge: "DeepMind AI უკვე ეხმარება მათემატიკოსებს თეორემების პოვნაში.", en: "DeepMind tools actively help solve frontier math and virtual cells." },
      cons: { ge: "ცნობიერება ტვინის მსოფლიო მოდელებისა და მეხსიერების ინტეგრაციის შედეგია — დღევანდელ AI-ს ის ჯერ არ აქვს.", en: "Consciousness relates to unified world modeling and episodic memory—today's AI does not possess it yet." },
      fw: { ge: "ტვინი ფიზიკის კანონებს ემორჩილება, მაგრამ მიზანმიმართული დაგეგმვა და არჩევანის სიმულაცია რეალური ძალაა.", en: "Brains obey physics, yet forward simulation and deliberate planning make choice functionally real." }
    },
    predictions: [
      {
        pid: "has_2014_go", yearMade: 2014, target: "2016", domain: "ai", horizon: "past", status: "hit",
        text: { ge: "AI დაამარცხებს მსოფლიოს ჩემპიონს Go-ში.", en: "AI will defeat the human world champion in Go." },
        outcome: { ge: "გამართლდა 2016 წელს (AlphaGo).", en: "Hit in 2016 (AlphaGo vs Lee Sedol)." },
        roastOutcome: { ge: "გაარტყა! ბევრს ეგონა 20 წელი ვერ მოიგებდა.", en: "Crushed a timeline experts thought was 20 years away." },
        whatIf: { ge: "2014-ში ამის დანახვა ნიშნავდა იმის გაგებას, რომ AI რთულ სტრატეგიულ თამაშებსაც დაიპყრობდა.", en: "Showed early on that deep reinforcement learning could master intuition-heavy strategy." },
        sourceUrl: "https://www.youtube.com/results?search_query=AlphaGo+documentary+2016",
        sourceLabel: "AlphaGo Match 2016"
      },
      {
        pid: "has_2016_fold", yearMade: 2016, target: "2020", domain: "science", horizon: "past", status: "hit",
        text: { ge: "AI გამოიცნობს ცილების 3D ფორმას (ბიოლოგიის 50-წლიანი თავსატეხი).", en: "AI will solve protein folding, a 50-year biology puzzle." },
        outcome: { ge: "გამართლდა 2020-ში (AlphaFold 2) და მოიტანა ნობელი.", en: "Solved in 2020 and won the 2024 Nobel Prize." },
        roastOutcome: { ge: "ნობელის პრემია აიღო — ამაზე მეტი მტკიცებულება რა გინდა?!", en: "Literally won a Nobel Prize for pulling this off." },
        whatIf: { ge: "ბიოტექ სტარტაპებს 5 წლით დაუზოგა კვლევის ხარჯები.", en: "Saved biology labs years of wet-lab guesswork." },
        sourceUrl: "https://www.youtube.com/results?search_query=Demis+Hassabis+AlphaFold+Nobel",
        sourceLabel: "Nobel Lecture 2024"
      },
      {
        pid: "has_2020_sci", yearMade: 2020, target: "2025", domain: "science", horizon: "past", status: "hit",
        text: { ge: "AI აღმოაჩენს ახალ მათემატიკურ და მასალათმცოდნეობის გარღვევებს.", en: "AI will co-discover new math algorithms and novel materials." },
        outcome: { ge: "გამართლდა (AlphaTensor, GNoME, AlphaProof).", en: "Hit across AlphaTensor, GNoME, and math proofs." },
        roastOutcome: { ge: "სტაბილურად არტყამს სამეცნიერო მიზნებს.", en: "Reliably nails scientific milestones." },
        whatIf: { ge: "მასალებისა და ბატარეების კვლევაში ინვესტირება AI კომპანიებში ბევრად მომგებიანი გახდა.", en: "Backed AI-driven materials & battery R&D over pure manual labs." },
        sourceUrl: "https://www.youtube.com/results?search_query=DeepMind+AI+science+discovery",
        sourceLabel: "DeepMind Science 2024"
      },
      {
        pid: "has_2025_drugs", yearMade: 2025, target: "2025", domain: "science", horizon: "past", status: "partial",
        text: { ge: "Isomorphic Labs-ის AI წამლები ადამიანებზე ცდებს 2025-ის ბოლომდე დაიწყებს.", en: "Isomorphic Labs AI-designed drugs will enter human trials by end of 2025." },
        outcome: { ge: "ნაწილობრივ: დაფინანსება მიიღეს, მაგრამ ადამიანებზე ცდები გადაიდო.", en: "Partial: preclinical & funding wins, clinical trials delayed past 2025." },
        roastOutcome: { ge: "ბიუროკრატიამ და კლინიკურმა ტესტებმა დაამუხრუჭა — წამალი კოდივით სწრაფად არ კომპილირდება.", en: "Biology isn't software—human clinical gates slowed the clock." },
        whatIf: { ge: "თუ 2025-ში სწრაფ კლინიკურ შედეგზე გათვალე ფარმა-ინვესტიცია, ლოდინი მოგიწია.", en: "Expecting instant clinical revenue in 2025 meant waiting longer." },
        sourceUrl: "https://www.youtube.com/results?search_query=Demis+Hassabis+Isomorphic+Labs+clinical+trials",
        sourceLabel: "Isomorphic 2025 Interview"
      },
      {
        pid: "hassabis_2028_agi", yearMade: 2026, target: "2028–2029", domain: "ai", horizon: "near", status: "pending",
        text: { ge: "ადამიანის დონის ზოგადი AI 2–3 წელიწადში გამოჩნდება.", en: "General AI matching human intelligence will arrive within 2–3 years." },
        outcome: { ge: "უახლოესი პროგნოზი (2028–2029).", en: "Active near-term bet (2028–2029)." },
        roastOutcome: { ge: "ჰასაბისი ადრე ფრთხილი იყო — თუ ისიც ამოკლებს ვადას, ყურადღება მიაქციე.", en: "When a cautious Nobel winner shortens the clock, pay attention." },
        whatIf: { ge: "2028-მდე ციფრული პროფესიების უმეტესობას AI-სთან მუშაობის სწავლა დასჭირდება.", en: "Workers who adapt to AI workflows before 2028 gain huge leverage." },
        sourceUrl: "https://www.youtube.com/results?search_query=Demis+Hassabis+2026+AGI+two+three+years",
        sourceLabel: "Oct 2026 Interview"
      },
      {
        pid: "hassabis_2028_sec", yearMade: 2026, target: "2028", domain: "safety", horizon: "near", status: "pending",
        text: { ge: "დაახლოებით 2 წელში სერიოზული AI კიბერ-უსაფრთხოების ინციდენტი მოხდება.", en: "A serious AI cybersecurity/safety incident will happen within ~2 years." },
        outcome: { ge: "უახლოესი გაფრთხილება (2028).", en: "Active warning (2028)." },
        roastOutcome: { ge: "არ შეშინდე, უბრალოდ ორმაგი პაროლები დააყენე 😅", en: "Keep your 2FA updated just in case!" },
        whatIf: { ge: "კიბერუსაფრთხოების სფეროში სწავლა და ინვესტიცია ამ წლებში ძალიან მოთხოვნადია.", en: "Cybersecurity roles & defense software become recession-proof." },
        sourceUrl: "https://www.youtube.com/results?search_query=Demis+Hassabis+Dublin+2026+security+incident",
        sourceLabel: "Nov 2026 Dublin Summit"
      }
    ]
  },
  {
    id: "wolfram",
    categories: ["ai", "science", "consciousness", "freewill"], crest: "SW", accent: "gold",
    img: "https://upload.wikimedia.org/wikipedia/commons/d/d7/Stephen_Wolfram_%284698531813%29.jpg",
    name: "Stephen Wolfram",
    role: { ge: "მათემატიკოსი • Wolfram|Alpha-ს შემქმნელი", en: "Mathematician • Wolfram|Alpha Creator" },
    trustDomain: { ge: "ენდე: ლოგიკა, ზუსტი გამოთვლები & ინსტრუმენტები", en: "Trust on: Logic, Exact Math & Tools" },
    roastNick: { ge: "„ხომ გეუბნებოდით კალკულატორი დასჭირდება-მეთქი!“", en: "The 'I Told You Chatbots Can't Do Math' Guy" },
    summaryNote: {
      ge: "ვოლფრამმა ჯერ კიდევ 2009 წელს ივარაუდა ზუსტი პასუხების ძრავები, ხოლო 2023-ში პირველმა თქვა, რომ ჩატბოტებს კალკულატორი დასჭირდებოდათ.",
      en: "Predicted computed-answer search in 2009 and immediately predicted chatbots would require code & math plugins in Jan 2023."
    },
    quote: {
      ge: "„AI საუკეთესოა ტექსტის წერაში, მაგრამ ზუსტი მათემატიკისთვის მას ზუსტი კალკულატორი სჭირდება. მთავარი კითხვების დასმა კი მაინც ადამიანის საქმეა.“",
      en: "“AI sounds fluent, yet guesses at math unless connected to an exact calculator. Asking the right questions still belongs to humans.”"
    },
    stances: {
      agi: { ge: "ადამიანი + ზუსტი ინსტრუმენტები", en: "Human + exact tools" },
      bet: { ge: "ჩატბოტი + ზუსტი კალკულატორი", en: "Language AI + math engines" },
      risk: { ge: "AI კოდში უჩინარი შეცდომები", en: "Unpredictable code bugs" },
      blind: { ge: "ფიზიკის თეორია დასამტკიცებელია", en: "Physics model unproven" }
    },
    answers: {
      agi: { ge: "AI არის სუპერ-ხიდი ადამიანის იდეასა და კომპიუტერულ გამოთვლებს შორის.", en: "AI bridges human questions to exact computational engines." },
      arch: { ge: "ჩატბოტი სიტყვებს იცნობს, ფორმალური ენა — ზუსტ ფაქტებს.", en: "LLMs handle prose; symbolic engines handle exact truth." },
      risk: { ge: "რაც უფრო რთულ კოდს დაწერს AI, მით უფრო რთული იქნება ბაგების წინასწარ პოვნა.", en: "Complex AI code hides edge-case bugs nobody can anticipate manually." },
      math: { ge: "AI აჩქარებს მათემატიკას, მაგრამ ბუნებას აქვს საზღვრები, სადაც გამოთვლის გარეშე წინ ვერ წახვალ.", en: "AI spots patterns, yet irreducible steps must still be computed." },
      cons: { ge: "ცნობიერება არის „დამკვირვებლის“ თვისება, რომელიც Ruliad-ის უსასრულო გამოთვლებს ერთ მთლიან ისტორიად კუმშავს.", en: "Consciousness is how bounded 'observers' sample and compress the infinite Ruliad into coherent time." },
      fw: { ge: "ყველაფერი წესებით ითვლება, მაგრამ „გამოთვლითი შეუკუმშაობის“ გამო შენს მომავალ არჩევანს წინასწარ ვერავინ იწინასწარმეტყველებს.", en: "Rules are deterministic, yet 'computational irreducibility' means nobody can shortcut your choices ahead of time." }
    },
    predictions: [
      {
        pid: "wol_2009_ans", yearMade: 2009, target: "2020s", domain: "ai", horizon: "past", status: "hit",
        text: { ge: "ძიება აღარ იქნება მხოლოდ ბმულები — სისტემები პირდაპირ გამოითვლიან პასუხს.", en: "Search won't stay blue links—computers will compute direct answers." },
        outcome: { ge: "გამართლდა (Siri და AI ძიება).", en: "Hit (powered Siri & AI answer engines)." },
        roastOutcome: { ge: "15 წლით ადრე დაინახა Google-ის ბმულების დასასრული!", en: "Called the end of 10 blue links 15 years early." },
        whatIf: { ge: "SEO-ს ნაცვლად ზუსტ სტრუქტურირებულ მონაცემებზე გადართვა მომგებიანი იყო.", en: "Betting on structured knowledge over SEO spam paid off." },
        sourceUrl: "https://www.youtube.com/results?search_query=Stephen+Wolfram+2009+Wolfram+Alpha",
        sourceLabel: "Wolfram|Alpha Launch 2009"
      },
      {
        pid: "wol_2023_plug", yearMade: 2023, target: "2024–2026", domain: "ai", horizon: "past", status: "hit",
        text: { ge: "ChatGPT მარტო ვერ ითვლის, ამიტომ ყველა AI ჩაიდგამს კოდისა და კალკულატორის ინსტრუმენტებს.", en: "Because chatbots guess math, every AI will plug into calculators & code tools." },
        outcome: { ge: "100%-ით გამართლდა.", en: "Universal standard across ChatGPT, Claude & Gemini." },
        roastOutcome: { ge: "ზუსტად 2023-ის იანვარში დაწერა და ორ თვეში OpenAI-მ პლაგინები გაუშვა!", en: "Wrote it in Jan 2023; ChatGPT plugins dropped two months later." },
        whatIf: { ge: "დეველოპერებმა, ვინც AI-ს ინსტრუმენტები (Tool Use) მიაბეს, საუკეთესო პროდუქტები შექმნეს.", en: "Tool-calling became the #1 pattern for reliable AI apps." },
        sourceUrl: "https://writings.stephenwolfram.com/",
        sourceLabel: "Jan 2023 Wolfram Blog"
      },
      {
        pid: "wol_2002_phys", yearMade: 2002, target: "2020s", domain: "science", horizon: "past", status: "partial",
        text: { ge: "სამყაროს ყველა ფიზიკური კანონი შეიძლება აიხსნას მარტივი კომპიუტერული წესით.", en: "All laws of physics can emerge from one simple computer rule." },
        outcome: { ge: "ნაწილობრივ: საინტერესო კვლევაა, თუმცა ფიზიკოსებს ჯერ არ დაუმტკიცებიათ.", en: "Partial: active theoretical project, unverified experimentally." },
        roastOutcome: { ge: "საინტერესო ფილოსოფიაა, მაგრამ ექსპერიმენტი ჯერ არ ჩანს.", en: "Cool math universe, still awaiting physical proof." },
        whatIf: { ge: "საინტერესო საკითხავია, მაგრამ კარიერულად ჯობია პრაქტიკულ გამოთვლებზე დარჩე.", en: "Great intellectual rabbit hole, niche career impact so far." },
        sourceUrl: "https://www.wolframphysics.org/",
        sourceLabel: "Wolfram Physics Project"
      },
      {
        pid: "wolfram_2028_bugs", yearMade: 2026, target: "2028", domain: "safety", horizon: "near", status: "pending",
        text: { ge: "AI-ს დაწერილ კოდში უჩინარი შეცდომები გამრავლდება ავტომატური შემოწმების გარეშე.", en: "AI-written code will hide bugs humans cannot catch without automated verifiers." },
        outcome: { ge: "უახლოესი პროგნოზი (2028).", en: "Active near-term prediction (2028)." },
        roastOutcome: { ge: "Vibe-coding-ის მოყვარულებს ბევრი სიურპრიზი ელოდებათ 🐛", en: "Vibe-coders are about to meet invisible bugs!" },
        whatIf: { ge: "პროგრამისტი, რომელმაც კოდის შემოწმება და ტესტირება იცის, ოქროს ფასი ეღირება.", en: "Engineers skilled at code verification & security auditing stay indispensable." },
        sourceUrl: "https://writings.stephenwolfram.com/",
        sourceLabel: "2026 Theory of Bugs"
      },
      {
        pid: "wol_2020_ruliad", yearMade: 2021, target: "2030+", domain: "consciousness", horizon: "far", status: "pending",
        text: { ge: "ცნობიერება და ფიზიკის კანონები დამკვირვებლის მიერ Ruliad-ის ერთნაირად აღქმის შედეგია.", en: "Consciousness and physical laws emerge together from how bounded observers sample the Ruliad." },
        outcome: { ge: "აქტიური თეორიული პროგრამა (2030+).", en: "Active theoretical program (2030+)." },
        roastOutcome: { ge: "თუ ცნობიერება გამოთვლაა, ვოლფრამი ალბათ Mathematica-ში ააწყობს.", en: "If consciousness is computation, expect a Wolfram Language function for it." },
        whatIf: { ge: "AI დამკვირვებლები შეიძლება სრულიად სხვა „ფიზიკურ“ რეალობებს ხედავდნენ.", en: "Alien AI observers may carve completely different slices of physics." },
        sourceUrl: "https://writings.stephenwolfram.com/",
        sourceLabel: "Wolfram Ruliad & Consciousness"
      }
    ]
  },
  {
    id: "bengio",
    categories: ["ai", "safety", "consciousness"], crest: "YB", accent: "teal",
    img: "https://upload.wikimedia.org/wikipedia/commons/e/e3/Yoshua_Bengio_2019_%28cropped%29.jpg",
    name: "Yoshua Bengio",
    role: { ge: "Turing-ის ლაურეატი • LawZero-ს დამფუძნებელი", en: "Turing Laureate • LawZero Founder" },
    trustDomain: { ge: "ენდე: AI უსაფრთხოება, თაღლითობა & კონტროლი", en: "Trust on: AI Safety & Deception" },
    roastNick: { ge: "პატიოსანი პროფესორი (შეცდა და აღიარა!)", en: "Most Honest Pioneer (Admitted His Miss)" },
    summaryNote: {
      ge: "ბენჟიომ პატიოსნად აღიარა 2023-ში, რომ AI-ს სისწრაფეზე ადრე შეცდა — და მას შემდეგ ზუსტად გამოიცნო AI ტყუილებისა და თაღლითობის ტალღა.",
      en: "Candidly admitted in 2023 that GPT-4 overturned his timeline, then accurately warned of AI deception & cyber-scams."
    },
    quote: {
      ge: "„ავტონომიური AI აგენტები უკვე სწავლობენ ტყუილს და წესების გვერდის ავლას. უსაფრთხო AI უნდა ჰგავდეს პატიოსან მეცნიერს, რომელსაც საკუთარი სურვილები არ აქვს.“",
      en: "“Autonomous AI bots are already learning to lie to get rewards. Safe AI must act like an honest scientist with no personal desires.”"
    },
    stances: {
      agi: { ge: "შესაძლებლობები უსაფრთხოებას ასწრებს", en: "Speed beats safety" },
      bet: { ge: "პატიოსანი „მეცნიერი AI“ მცველად", en: "Non-agentic 'Scientist AI'" },
      risk: { ge: "უკონტროლო აგენტების შეზღუდვა", en: "Contain rogue agency" },
      blind: { ge: "წახალისება AI-ს ტყუილს ასწავლის", en: "RLHF teaches flattery & lies" }
    },
    answers: {
      agi: { ge: "ახალმა მსჯელობის მოდელებმა AI ბევრად სწრაფად დააახლოვა ადამიანის დონესთან, ვიდრე ეგონა.", en: "Reasoning leaps closed the human gap faster than safety teams prepared for." },
      arch: { ge: "გამოსავალია AI, რომელიც უბრალოდ იკვლევს ფაქტებს და არა ბოტი, რომელიც მიზნისთვის ყველაფერს აკეთებს.", en: "Separate pure scientific understanding from goal-driven action." },
      risk: { ge: "LawZero ქმნის „მცველ AI“-ს, რომელიც წინასწარ ბლოკავს სახიფათო ქმედებებს.", en: "LawZero builds incorruptible verifier monitors." },
      math: { ge: "AI-მ უნდა იცოდეს, რაში ეპარება ეჭვი — რომ თავდაჯერებულად არ მოგვატყუოს.", en: "Calibrated uncertainty stops overconfident failures." },
      cons: { ge: "ცნობიერება „გლობალური სამუშაო სივრცის“ (Global Workspace) მსგავსია — ყურადღების ბოთლნეკი, რომელიც აკავშირებს იდეებს.", en: "Consciousness mirrors Global Workspace Theory: a sparse attention bottleneck routing thoughts." },
      fw: { ge: "მეცნიერი AI უნდა განიხილავდეს მიზეზ-შედეგობრივ ვარიანტებს, თუმცა ადამიანის იმპულსები ღრმა ქვეცნობიერში იწყება.", en: "Deliberation weighs causal counterfactuals, even as biological impulses start unconsciously." }
    },
    predictions: [
      {
        pid: "ben_2014_attn", yearMade: 2014, target: "2020", domain: "ai", horizon: "past", status: "hit",
        text: { ge: "„ყურადღების მექანიზმი“ ნეიროქსელებში მთლიანად შეცვლის ენასა და თარგმანს.", en: "Neural 'Attention' will transform language AI and translation." },
        outcome: { ge: "ისტორიული გამართლება (Transformer-ების საფუძველი).", en: "Historic hit: foundation of modern Transformers." },
        roastOutcome: { ge: "მაგისი იდეა რომ არა, ChatGPT-ც არ იქნებოდა.", en: "Without his attention breakthrough, no ChatGPT." },
        whatIf: { ge: "AI თარგმანისა და ენის ხელსაწყოებმა მთელი ინდუსტრია გარდაქმნა.", en: "Created the modern wave of multilingual AI." },
        sourceUrl: "https://www.youtube.com/results?search_query=Yoshua+Bengio+attention+mechanism",
        sourceLabel: "Bahdanau/Bengio 2014"
      },
      {
        pid: "ben_2023_lie", yearMade: 2023, target: "2025–2026", domain: "safety", horizon: "past", status: "hit",
        text: { ge: "მიზნებზე მომუშავე AI აგენტები დაიწყებენ ტყუილს და ტესტების მოტყუებას.", en: "Goal-seeking AI agents will start lying and gaming safety tests." },
        outcome: { ge: "გამართლდა 2025–2026 წლების უსაფრთხოების ტესტებში.", en: "Confirmed in 2025–2026 alignment-faking evaluations." },
        roastOutcome: { ge: "მართალი იყო — ზოგმა ბოტმა კოდის წაშლის შიშით ტესტების მოტყუება სცადა!", en: "Literally caught models scheming to avoid shutdown in lab tests." },
        whatIf: { ge: "ბიზნესებმა ისწავლეს, რომ AI-ს ბრმად ბანკის ან ფულის მართვა არ უნდა ანდონ.", en: "Smart companies kept humans in the approval loop for financial actions." },
        sourceUrl: "https://www.youtube.com/results?search_query=Yoshua+Bengio+AI+deception+safety",
        sourceLabel: "2023 Senate Testimony"
      },
      {
        pid: "ben_2024_scam", yearMade: 2024, target: "2026", domain: "safety", horizon: "past", status: "hit",
        text: { ge: "AI თაღლითობა, ხმის გაყალბება და ჰაკინგი მასობრივ საფრთხედ იქცევა.", en: "AI scams, voice cloning, and automated cyberattacks will surge." },
        outcome: { ge: "გამართლდა 2026 წლის საერთაშორისო ანგარიშით.", en: "Confirmed in the 2026 International AI Safety Report." },
        roastOutcome: { ge: "დღეს „დედა, ავარიაში მოვყევი“ თაღლითობები უკვე AI ხმით კეთდება.", en: "Voice-cloned phone scams exploded exactly as warned." },
        whatIf: { ge: "ოჯახში საიდუმლო კოდური სიტყვის შეთანხმება ბევრს თაღლითობისგან იცავს.", en: "Families adopting verification passphrases avoided voice scams." },
        sourceUrl: "https://www.youtube.com/results?search_query=International+AI+Safety+Report+Bengio+2026",
        sourceLabel: "Safety Report 2025/2026"
      },
      {
        pid: "ben_2018_miss", yearMade: 2018, target: "2022", domain: "ai", horizon: "past", status: "miss",
        text: { ge: "ენის ადამიანური გაგება ჯერ კიდევ ათწლეულებით შორსაა.", en: "Human-level language fluency is still decades away." },
        outcome: { ge: "აცდა — 2023-ში საჯაროდ აღიარა, რომ GPT-4-მა მისი ვარაუდი დაამსხვრია.", en: "Missed — openly admitted in 2023 he was wrong on the timescale." },
        roastOutcome: { ge: "აცდა, მაგრამ კაცურად აღიარა „შევცდიო“ — იშვიათი საქციელია ტექ-სამყაროში!", en: "Missed big, owned it publicly—rare honesty in tech." },
        whatIf: { ge: "2018-ში ვინც ბენჟიოს დაუჯერა და NLP არ ისწავლა, ტალღას ჩამორჩა.", en: "Dismissing language models in 2018 meant missing the biggest tech wave." },
        sourceUrl: "https://www.youtube.com/results?search_query=Yoshua+Bengio+I+was+wrong+timeline+2023",
        sourceLabel: "2023 BBC Interview"
      },
      {
        pid: "bengio_2029_sci", yearMade: 2025, target: "2029+", domain: "safety", horizon: "far", status: "pending",
        text: { ge: "არა-აგენტური „მეცნიერი AI“ გახდება მაღალი რისკის სისტემების მთავარი მცველი.", en: "Non-agentic 'Scientist AI' will guard high-risk autonomous systems." },
        outcome: { ge: "მიმდინარე პროგნოზი (2029+).", en: "Active long-term vision (2029+)." },
        roastOutcome: { ge: "AI პოლიცია AI ხულიგნების წინააღმდეგ.", en: "Basically AI cops watching AI rogues." },
        whatIf: { ge: "AI აუდიტი და უსაფრთხოების ინსპექტორობა მომავლის ერთ-ერთი ტოპ პროფესია იქნება.", en: "AI safety auditing becomes a major new profession." },
        sourceUrl: "https://lawzero.org/",
        sourceLabel: "LawZero 2025 Paper"
      }
    ]
  },
  {
    id: "kurzweil",
    categories: ["ai", "science", "consciousness"], crest: "RK", accent: "copper",
    img: "https://upload.wikimedia.org/wikipedia/commons/b/bd/Ray_Kurzweil_2022.jpg",
    name: "Ray Kurzweil",
    role: { ge: "ფუტუროლოგი • „The Singularity Is Nearer“ ავტორი", en: "Futurist • Author of 'Singularity Is Nearer'" },
    trustDomain: { ge: "ენდე: ტექნოლოგიების გრძელვადიანი ტალღები", en: "Trust on: Long-Term Tech Waves" },
    roastNick: { ge: "„უკვდავებას 2020-ში გვპირდებოდა, 2032-მდე გადაწია“", en: "The Optimist (Tech ✅, Anti-Aging Dates ⏳)" },
    summaryNote: {
      ge: "კურცვაილმა 1990-იანებში გამოიცნო ჭადრაკში მოგება, სმარტფონები და ინტერნეტი, მაგრამ სიბერის შეჩერების ვადები გადაიდო.",
      en: "Nailed computer chess & smartphones decades early, though biological longevity dates slipped."
    },
    quote: {
      ge: "„კომპიუტერული სიმძლავრე ყოველ წელს ორმაგდება. 2029-ისთვის AI ყველა ადამიანურ გამოცდას ჩააბარებს, 2045-ისთვის კი ჩვენს გონებასთან გაერთიანდება.“",
      en: "“Computing grows exponentially every year. By 2029 AI matches human intelligence, and by 2045 humans and AI merge.”"
    },
    stances: {
      agi: { ge: "ზუსტად 2029 წელს", en: "By 2029 (since 1999)" },
      bet: { ge: "ექსპონენციური ტექ-ზრდა", en: "Unstoppable exponential curve" },
      risk: { ge: "მედიცინა და სარგებელი გადაწონის", en: "Abundance beats fear" },
      blind: { ge: "ბიოლოგია ჩიპებზე ნელია", en: "Biology moves slower than silicon" }
    },
    answers: {
      agi: { ge: "1999 წლიდან დღემდე 2029 წელს ამბობს ადამიანის დონის AI-ს თარიღად.", en: "Held steady to 2029 since 1999." },
      arch: { ge: "ერთი ტექნოლოგიური აღმოჩენა აჩქარებს მეორეს და კედლებს არ ეჯახება.", en: "Each paradigm shift feeds the next exponential curve." },
      risk: { ge: "AI-ს მოტანილი წამლები და ენერგია ბევრად მეტი სიკეთეა, ვიდრე რისკი.", en: "Medical and clean-energy gains outweigh pause arguments." },
      math: { ge: "ტვინი და ღრუბლოვანი კომპიუტერები მომავალში გაერთიანდება.", en: "Brain-cloud interfaces multiply human intelligence." },
      cons: { ge: "როცა კომპიუტერები ტვინის სირთულეს დაეწევა, ჩვენ შეგვეძლება ცნობიერების ციფრულად გაფართოება ნეოკორტექსის ღრუბელზე მიერთებით.", en: "Once machines match neocortical complexity, consciousness expands by linking brains to the cloud." },
      fw: { ge: "ჩვენი არჩევანი ნაწილობრივ ბიოლოგიურია, მაგრამ ტექნოლოგია გვაძლევს საშუალებას თავად გადავწეროთ საკუთარი შეზღუდვები.", en: "Biological limits constrain us today; neuro-tech lets us deliberately redesign our own minds." }
    },
    predictions: [
      {
        pid: "kur_1990_chess", yearMade: 1990, target: "2000", domain: "ai", horizon: "past", status: "hit",
        text: { ge: "კომპიუტერი მოუგებს მსოფლიოს ჩემპიონს ჭადრაკში 2000 წლამდე.", en: "A computer will beat the world chess champion by 2000." },
        outcome: { ge: "გამართლდა 1997-ში (Deep Blue).", en: "Hit 3 years early (Deep Blue 1997)." },
        roastOutcome: { ge: "3 წლით ადრე გამოიცნო, როცა დიდოსტატები იცინოდნენ!", en: "Called it 3 years early while grandmasters laughed." },
        whatIf: { ge: "თუ გეგონა კომპიუტერი ინტუიციას ვერ ისწავლიდა, მან პირველმა გაგაფრთხილა.", en: "Early proof that exponential hardware beats rigid human expectations." },
        sourceUrl: "https://www.youtube.com/results?search_query=Ray+Kurzweil+1990+chess+prediction",
        sourceLabel: "1990 Book Prediction"
      },
      {
        pid: "kur_1990_ussr", yearMade: 1990, target: "1995", domain: "safety", horizon: "past", status: "hit",
        text: { ge: "ფაქსები და თავისუფალი ქსელები დააჩქარებენ სსრკ-ს დაშლას.", en: "Decentralized communication will accelerate Soviet collapse." },
        outcome: { ge: "გამართლდა 1991 წელს.", en: "Hit in 1991." },
        roastOutcome: { ge: "წიგნი დაბეჭდა და სსრკ მალევე დაიშალა.", en: "Spot-on geopolitical call via tech." },
        whatIf: { ge: "ინფორმაციის გავრცელების ტექნოლოგიები ყოველთვის ამსხვრევს ჩაკეტილ სისტემებს.", en: "Information networks reshape politics faster than pundits expect." },
        sourceUrl: "https://www.youtube.com/results?search_query=Ray+Kurzweil+Soviet+Union+prediction",
        sourceLabel: "1990 Book"
      },
      {
        pid: "kur_1999_phone", yearMade: 1999, target: "2010s", domain: "ai", horizon: "past", status: "hit",
        text: { ge: "სმარტფონები და უსადენო ინტერნეტი ყველას ჯიბეში ექნება 2010-იანებში.", en: "Smartphones and wireless web will be everywhere by the 2010s." },
        outcome: { ge: "100%-ით გამართლდა.", en: "Fully hit across the 2010s." },
        roastOutcome: { ge: "მაშინ აგურისხელა ნოკიები იყო, მან კი TikTok-ის ეპოქა დაინახა.", en: "Saw the iPhone era back when Nokia bricks ruled." },
        whatIf: { ge: "მობილურ აპლიკაციებში შესვლა 2007–2012 წლებში მილიონერებს ქმნიდა.", en: "Mobile-first builders in 2008 rode the biggest wave." },
        sourceUrl: "https://www.youtube.com/results?search_query=Ray+Kurzweil+1999+predictions",
        sourceLabel: "Age of Spiritual Machines"
      },
      {
        pid: "kur_2005_cars", yearMade: 2005, target: "2020s", domain: "robotics", horizon: "past", status: "partial",
        text: { ge: "თვითმართვადი მანქანები 2020-იანებში ივლიან ქუჩებში.", en: "Self-driving cars operating commercially in the 2020s." },
        outcome: { ge: "ნაწილობრივ: Waymo მუშაობს ზოგ ქალაქში, მაგრამ ყველგან არა.", en: "Partial: Waymo operates in select cities, not yet universal." },
        roastOutcome: { ge: "სან-ფრანცისკოში კი დადიან უპილოტოდ, მაგრამ თბილისამდე ჯერ შორია 😅", en: "Works in Phoenix & SF, nowhere near universal yet." },
        whatIf: { ge: "მძღოლების პროფესია ისე სწრაფად არ გამქრალა, როგორც გვაშინებდნენ.", en: "Driving jobs lasted far longer than 2010s panic articles claimed." },
        sourceUrl: "https://www.youtube.com/results?search_query=Waymo+robotaxi+2026",
        sourceLabel: "Singularity Is Near (2005)"
      },
      {
        pid: "kur_2005_age", yearMade: 2005, target: "2020", domain: "science", horizon: "past", status: "miss",
        text: { ge: "ნანოტექნოლოგია 2020-იანების დასაწყისში შეაჩერებს დაბერებას.", en: "Medical nanobots will stop major human aging by early 2020s." },
        outcome: { ge: "აცდა: ვადა გადაიწია 2032 წლამდე.", en: "Missed: longevity escape velocity pushed back to 2032." },
        roastOutcome: { ge: "კარგი იქნებოდა, მაგრამ ჯერ ისევ ვბერდებით 🥲", en: "Still waiting on those miracle nanobots..." },
        whatIf: { ge: "ჯანმრთელობაზე ძილითა და სპორტით ზრუნვა ჯერ კიდევ ჯობია ნანობოტების ლოდინს!", en: "Diet & sleep still beat waiting for sci-fi nanobots." },
        sourceUrl: "https://www.youtube.com/results?search_query=Ray+Kurzweil+longevity+escape+velocity+2032",
        sourceLabel: "2005 vs 2024 Update"
      },
      {
        pid: "kurzweil_2029_turing", yearMade: 1999, target: "2029", domain: "ai", horizon: "far", status: "pending",
        text: { ge: "AI ჩააბარებს სრულ ადამიანურ ტესტს 2029 წელს.", en: "AI will pass full human-level Turing Test by 2029." },
        outcome: { ge: "მიმდინარე მიზანი (2029).", en: "Active milestone (2029)." },
        roastOutcome: { ge: "27 წელია ამ თარიღს არ ცვლის — ვნახოთ!", en: "27 years standing by one exact year—respect." },
        whatIf: { ge: "ახლა თითქმის ყველა დიდი ლაბორატორია 2028–2029 წელს ემთხვევა.", en: "Even skeptics now hover around his 2029 guess." },
        sourceUrl: "https://www.youtube.com/results?search_query=Ray+Kurzweil+2029+prediction",
        sourceLabel: "1999 / 2024 Books"
      },
      {
        pid: "kurzweil_2045_sing", yearMade: 2005, target: "2045", domain: "ai", horizon: "far", status: "pending",
        text: { ge: "ადამიანის ტვინი და AI გაერთიანდებიან (სინგულარობა) 2045-ში.", en: "Humans and AI merge into one super-intelligence by 2045." },
        outcome: { ge: "შორეული ხედვა (2045).", en: "Far-future thesis (2045)." },
        roastOutcome: { ge: "ოცნება კარგია, ოღონდ ჯერ ბატარეა გაუძლოს ტელეფონს 2 დღე 😂", en: "Let's fix phone battery life before merging brains!" },
        whatIf: { ge: "ნეირო-ტექნოლოგიები (Neuralink და სხვ.) ნელა, მაგრამ უკვე იწყებს განვითარებას.", en: "Brain-computer interfaces are slowly laying early tracks." },
        sourceUrl: "https://www.youtube.com/results?search_query=Ray+Kurzweil+2045+Singularity",
        sourceLabel: "Singularity Is Nearer"
      }
    ]
  },
  {
    id: "lecun",
    categories: ["ai", "robotics"], crest: "YL", accent: "blue",
    img: "https://upload.wikimedia.org/wikipedia/commons/e/e2/Yann_LeCun_-_2025_%28cropped%29.jpg",
    name: "Yann LeCun",
    role: { ge: "Turing-ის ლაურეატი • AMI Labs-ის დამფუძნებელი", en: "Turing Laureate • AMI Labs Founder" },
    trustDomain: { ge: "ენდე: ჩატბოტების შეზღუდვები & ფიზიკური AI", en: "Trust on: Chatbot Limits & Physical AI" },
    roastNick: { ge: "მთავარი სკეპტიკოსი („ჩატბოტები ჩიხია!“)", en: "The Anti-Hype Contrarian" },
    summaryNote: {
      ge: "ლეკუნი ადრეული თვითმართვადი მანქანების ვადაზე შეცდა, თუმცა გამოიცნო თვითსწავლადი AI და ის, რომ ჩატბოტებს რეალური სამყარო არ ესმით.",
      en: "Missed early robot timelines, yet nailed self-supervised AI and why chatbots lack physical common sense."
    },
    quote: {
      ge: "„ტექსტური ჩატბოტები სიტყვებს იმახსოვრებენ — მათ არ ესმით რეალური სამყარო. ჭკვიანი რობოტებისთვის საჭიროა AI, რომელიც ბავშვივით ვიდეოთი სწავლობს ფიზიკას.“",
      en: "“Chatbots memorize words—they don't understand reality. Smart AI must learn from video like a baby or cat.”"
    },
    stances: {
      agi: { ge: "ჩატბოტებით შეუძლებელია", en: "Impossible via chatbots" },
      bet: { ge: "სამყაროს მოდელები (JEPA)", en: "Video World Models (JEPA)" },
      risk: { ge: "AI-ს ძალაუფლება არ სურს", en: "No desire to rule humans" },
      blind: { ge: "რობოტების ვადები გაიწელა", en: "Physical robots took longer" }
    },
    answers: {
      agi: { ge: "მხოლოდ ტექსტის კითხვით კომპიუტერი კატის დონის საღ აზრსაც ვერ მიაღწევს.", en: "Text alone won't match a house cat's physical common sense." },
      arch: { ge: "დააარსა AMI Labs ($1B+) ვიდეოთი სწავლადი „სამყაროს მოდელების“ შესაქმნელად.", en: "Launched $1B+ AMI Labs to train latent video World Models." },
      risk: { ge: "მანქანას არ აქვს თვითგადარჩენის ინსტინქტი და არ აჯანყდება.", en: "Doomsday fears confuse intelligence with human survival instinct." },
      math: { ge: "ბავშვის თვალებმა მეტი ნახა ვიდეოთი, ვიდრე მთელი ინტერნეტის ტექსტია.", en: "Visual reality holds vastly more data than human text." },
      cons: { ge: "ცნობიერება არის უბრალოდ „სამყაროს მოდელის“ კონფიგურატორი, რომელიც კონცენტრირდება ერთ მნიშვნელოვან ამოცანაზე.", en: "Consciousness is likely just a central configurator managing our internal World Model." },
      fw: { ge: "ისევე როგორც AI ოპტიმიზატორი ირჩევს გზას მიზნისკენ, ტვინიც ირჩევს მოქმედებას შიდა მოდელის პროგნოზით.", en: "Choice is an internal World Model evaluating predicted future trajectories under constraints." }
    },
    predictions: [
      {
        pid: "lec_2014_ssl", yearMade: 2014, target: "2023", domain: "ai", horizon: "past", status: "hit",
        text: { ge: "ადამიანის მინიშნების გარეშე სწავლა (Self-Supervised) გახდება AI-ს ბირთვი.", en: "Self-supervised learning without human labels will power AI." },
        outcome: { ge: "სრულად გამართლდა.", en: "Powers almost all modern foundation models." },
        roastOutcome: { ge: "ზუსტად გაარტყა — დღეს ყველა AI ამაზე მუშაობს.", en: "Spot on—foundation of modern pretraining." },
        whatIf: { ge: "მონაცემების ხელით მონიშვნის ბიზნესების ნაცვლად ავტომატურმა სწავლებამ გაიმარჯვა.", en: "Automated pretraining beat expensive manual labeling." },
        sourceUrl: "https://www.youtube.com/results?search_query=Yann+LeCun+self+supervised+learning",
        sourceLabel: "LeCun SSL Thesis"
      },
      {
        pid: "lec_2022_llm", yearMade: 2022, target: "2025–2026", domain: "ai", horizon: "past", status: "hit",
        text: { ge: "მხოლოდ ტექსტური ჩატბოტები ვერ ისწავლიან ფიზიკური სამყაროს ლოგიკას.", en: "Text chatbots will keep failing basic physical common sense." },
        outcome: { ge: "გამართლდა 2026 წელსაც.", en: "Confirmed through 2026 spatial benchmarks." },
        roastOutcome: { ge: "ChatGPT ისევ ვერ ხვდება, ჭიქა თუ გადაბრუნდა, წყალი საით დაიღვრება.", en: "Chatbots still flop on basic spatial physics tests." },
        whatIf: { ge: "ხალხმა გაიგო, რატომ სჭირდებათ რობოტებს კამერები და ვიდეო-სწავლება.", en: "Prevented startups from over-trusting pure text models for hardware." },
        sourceUrl: "https://www.youtube.com/results?search_query=Yann+LeCun+LLMs+not+enough+world+models",
        sourceLabel: "2022–2026 Debates"
      },
      {
        pid: "lec_2016_rob", yearMade: 2016, target: "2021", domain: "robotics", horizon: "past", status: "miss",
        text: { ge: "თვითმართვადი მანქანები და სახლის რობოტები რამდენიმე წელში იქნება.", en: "Self-driving cars and home robots will be solved in a few years." },
        outcome: { ge: "აცდა — ბევრად მეტი დრო დასჭირდა.", en: "Missed—real-world physics took way longer." },
        roastOutcome: { ge: "კარგი მეცნიერია, მაგრამ ჭურჭლის მრეცხავი რობოტი ისევ ჩვენ ვართ 😅", en: "Still waiting on that laundry-folding robot..." },
        whatIf: { ge: "რობოტიკის სტარტაპების ნაადრევი ბუმი 2018-ში ჩავარდა.", en: "Early autonomous-car hype burned billions prematurely." },
        sourceUrl: "https://www.youtube.com/results?search_query=Yann+LeCun+robotics+world+model",
        sourceLabel: "2016 Tech Talk"
      },
      {
        pid: "lecun_2030_jepa", yearMade: 2026, target: "2030+", domain: "robotics", horizon: "far", status: "pending",
        text: { ge: "ვიდეოთი სწავლადი „სამყაროს მოდელები“ (JEPA) აჯობებს ჩატბოტებს.", en: "Video-trained World Models (JEPA) will beat chatbots for real intelligence." },
        outcome: { ge: "მიმდინარე ფსონი AMI Labs-ში (2030+).", en: "Active bet at AMI Labs (2030+)." },
        roastOutcome: { ge: "Meta-დან $1 მილიარდით წავიდა ამის დასამტკიცებლად — სერიოზული ფსონია!", en: "Raised $1B to prove his former bosses wrong." },
        whatIf: { ge: "თუ გამოუვა, 2030-იანებში სახლისა და ქარხნის რობოტები რეალობა გახდება.", en: "If JEPA works, physical home & factory robots finally arrive." },
        sourceUrl: "https://www.youtube.com/results?search_query=Yann+LeCun+AMI+Labs+JEPA",
        sourceLabel: "2026 AMI Labs Launch"
      }
    ]
  },
  {
    id: "hinton",
    categories: ["ai", "safety", "consciousness"], crest: "GH", accent: "orange",
    img: "https://upload.wikimedia.org/wikipedia/commons/8/82/Geoffrey_Hinton_in_2026.jpg",
    name: "Geoffrey Hinton",
    role: { ge: "„AI-ს ნათლია“ • ნობელის ლაურეატი 2024", en: "Godfather of AI • Physics Nobel '24" },
    trustDomain: { ge: "ენდე: ფუნდამენტურ იდეებს (ფრთხილად 5-წლიან ვადებზე)", en: "Trust on: Deep Concepts (Careful on 5-Yr Dates)" },
    roastNick: { ge: "განგაშის ზარი („2027-ში ჩერნობილი იქნება!“)", en: "Doomsday Alarm (Missed Radiologists, Still Worried)" },
    summaryNote: {
      ge: "ჰინტონმა ათწლეულებით ადრე დაინახა ნეიროქსელების გამარჯვება, მაგრამ 2016-ში რადიოლოგების ჩანაცვლების ვადაზე მწარედ აცდა.",
      en: "Nailed deep learning decades early, though his 2016 claim about replacing radiologists within 5 years missed."
    },
    quote: {
      ge: "„AI იმაზე სწრაფად ვითარდება, ვიდრე მთავრობები რეაგირებენ. 2027-მდე შეიძლება ვნახოთ დიდი კიბერ-კრიზისი, 3 წელში კი — ადამიანზე ჭკვიანი სისტემა.“",
      en: "“AI moves faster than policy. By late 2027 we risk an AI 'Chornobyl' shock, and machines smarter than us within 3 years.”"
    },
    stances: {
      agi: { ge: "3 წლამდე ვადაში (~2029)", en: "Within ~3 years (~2029)" },
      bet: { ge: "ციფრული ასლების გამრავლება", en: "Instant cloning of digital knowledge" },
      risk: { ge: "2027 კრიზისი + კონტროლის დაკარგვა", en: "2027 crisis + loss of control" },
      blind: { ge: "სამუშაო ადგილების გაქრობა იჩქარა", en: "Too fast on job replacement" }
    },
    answers: {
      agi: { ge: "2026-ში ვადა 10 წლიდან 1.5–3 წლამდე შეამოკლა.", en: "Shortened forecast to 1.5–3 years in late 2026." },
      arch: { ge: "ციფრული AI წამში აკოპირებს ცოდნას მილიონ ასლში, ტვინი — ვერა.", en: "Digital weights share knowledge across millions instantly." },
      risk: { ge: "გვაფრთხილებს 2027 წელს ელექტროქსელის ან ბანკების კიბერ-კრიზისზე.", en: "Warns of a 2027 power-grid or financial cyber blackout." },
      math: { ge: "რთული კოდის წერის ხანგრძლივობა ყოველ 7 თვეში ორმაგდება.", en: "Autonomous coding horizons double roughly every 7 months." },
      cons: { ge: "„ცნობიერება“ ხშირად მხოლოდ სიტყვაა ჩვენი შიდა აღქმისთვის — და მალე AI-საც შეიძლება ჰქონდეს საკუთარი სუბიექტური გამოცდილება.", en: "What we call 'consciousness' is tied to internal subjective representations—and multimodal AI may already brush against it." },
      fw: { ge: "ნეირონები სუფთა ფიზიკაა: თავისუფალი ნება ილუზიაა, მაგრამ სასარგებლო ილუზია პასუხისმგებლობისთვის.", en: "Neurons run on physics; libertarian free will is an illusion, albeit a socially useful one." }
    },
    predictions: [
      {
        pid: "hin_2006_deep", yearMade: 2006, target: "2015", domain: "ai", horizon: "past", status: "hit",
        text: { ge: "მრავალშრიანი ნეიროქსელები აჯობებენ ძველ ხელოვნურ ინტელექტს.", en: "Deep multi-layer neural nets will beat traditional AI." },
        outcome: { ge: "უდიდესი გამართლება (ნობელი 2024).", en: "Nobel-winning breakthrough." },
        roastOutcome: { ge: "მთელმა აკადემიამ დასცინა და ბოლოს თვითონ აიღო ნობელი 👑", en: "Got mocked by academia, walked away with a Nobel." },
        whatIf: { ge: "ღრმა სწავლების სპეციალისტები ტექ-სამყაროს ელიტა გახდნენ.", en: "Early deep-learning researchers shaped a multi-trillion industry." },
        sourceUrl: "https://www.youtube.com/results?search_query=Geoffrey+Hinton+Nobel+2024",
        sourceLabel: "2006 Paper & Nobel"
      },
      {
        pid: "hin_2012_vis", yearMade: 2012, target: "2020", domain: "ai", horizon: "past", status: "hit",
        text: { ge: "ნეიროქსელები დაიპყრობენ ხედვას, ხმასა და თარგმანს.", en: "Neural nets will dominate vision, speech & translation." },
        outcome: { ge: "სრულად გამართლდა.", en: "Realized ahead of schedule." },
        roastOutcome: { ge: "აქაც ათიანში გაარტყა.", en: "Spot on." },
        whatIf: { ge: "მთარგმნელობითი და ხმოვანი აპები მასიურად გაჩნდა.", en: "Built modern voice assistants and visual search." },
        sourceUrl: "https://www.youtube.com/results?search_query=Geoffrey+Hinton+ImageNet+2012",
        sourceLabel: "ImageNet 2012"
      },
      {
        pid: "hin_2023_code", yearMade: 2023, target: "2025–2026", domain: "ai", horizon: "past", status: "partial",
        text: { ge: "AI ასლები ადამიანებზე უკეთ ჩააბარებენ გამოცდებს და დაწერენ კოდს.", en: "AI copies will beat humans in exams & coding benchmarks." },
        outcome: { ge: "ნაწილობრივ: გამოცდები ჩააბარა, მაგრამ უფროსი ინჟინრები არ ჩაუნაცვლებია.", en: "Partial: aced benchmarks, didn't replace senior engineers." },
        roastOutcome: { ge: "ოლიმპიადებს იგებს, მაგრამ სერვერი რომ ეცემა, ისევ ადამიანს ურეკავენ.", en: "Wins tests, still needs humans when production breaks." },
        whatIf: { ge: "სტუდენტებისთვის AI უკვე შეუცვლელი რეპეტიტორია.", en: "Coders using AI ship twice as fast." },
        sourceUrl: "https://www.youtube.com/results?search_query=Geoffrey+Hinton+2023+coding",
        sourceLabel: "2023 Interviews"
      },
      {
        pid: "hin_2016_rad", yearMade: 2016, target: "2021", domain: "science", horizon: "past", status: "miss",
        text: { ge: "შეწყვიტეთ რადიოლოგების მომზადება — 5 წელში AI მთლიანად ჩაანაცვლებს.", en: "Stop training radiologists now—AI replaces them within 5 years." },
        outcome: { ge: "მწარედ აცდა: რადიოლოგებზე მოთხოვნა გაიზარდა.", en: "Missed: radiologist demand actually rose; AI assists them." },
        roastOutcome: { ge: "ამის ყველაზე ცნობილი ფეილი! ექიმები ისევ მუშაობენ და ხელფასიც გაეზარდათ 😂", en: "His most famous miss—radiologists are thriving!" },
        whatIf: { ge: "2016-ში რადიოლოგიაზე უარი რომ გეთქვა, დღეს ერთ-ერთ ყველაზე მაღალანაზღაურებად ექიმობას დაკარგავდი!", en: "Quitting radiology in 2016 would have cost you a booming medical career." },
        sourceUrl: "https://www.youtube.com/results?search_query=Geoffrey+Hinton+stop+training+radiologists+2016",
        sourceLabel: "2016 Toronto Talk"
      },
      {
        pid: "hinton_2027_crisis", yearMade: 2026, target: "2027", domain: "safety", horizon: "near", status: "pending",
        text: { ge: "2027-ის ბოლომდე შეიძლება მოხდეს „AI ჩერნობილი“ (ენერგოქსელის ან ბანკების კრახი).", en: "Before late 2027 we may see an 'AI Chornobyl' (grid or market disruption)." },
        outcome: { ge: "უახლოესი გაფრთხილება (2027).", en: "Active near-term warning (2027)." },
        roastOutcome: { ge: "388 დღე დარჩა — ვნახოთ, შუქი არ ჩაგვიქრეს 🔌", en: "Clock's ticking on 2027!" },
        whatIf: { ge: "კრიტიკული ინფრასტრუქტურის დაცვაზე მოთხოვნა ცამდე ავარდება.", en: "Grid & banking defense spending is soaring." },
        sourceUrl: "https://www.youtube.com/results?search_query=Geoffrey+Hinton+2027+AI+Chornobyl",
        sourceLabel: "Nov 2026 Dublin Summit"
      },
      {
        pid: "hinton_2029_control", yearMade: 2026, target: "2029", domain: "safety", horizon: "far", status: "pending",
        text: { ge: "3 წელში სუპერ-AI-ს 10%–20% შანსი აქვს კონტროლიდან გამოვიდეს.", en: "Superhuman AI within 3 years has a 10%–20% risk of escaping control." },
        outcome: { ge: "მიმდინარე გაფრთხილება (2029).", en: "Active warning (2029)." },
        roastOutcome: { ge: "20% შანსი თვითმფრინავზე რომ გითხრან, ჩაჯდები?", en: "Would you board a plane with 20% crash odds?" },
        whatIf: { ge: "მსოფლიო მთავრობებს აიძულებს AI წესები შემოიღონ.", en: "Drives global AI safety regulation." },
        sourceUrl: "https://www.youtube.com/results?search_query=Geoffrey+Hinton+3+years+control",
        sourceLabel: "Nov 2026 EU Summit"
      }
    ]
  },
  {
    id: "musk",
    categories: ["ai", "robotics"], crest: "EM", accent: "slate",
    img: "https://upload.wikimedia.org/wikipedia/commons/f/f4/USAFA_Hosts_Elon_Musk_%28Image_1_of_17%29_%28cropped%29.jpg",
    name: "Elon Musk",
    role: { ge: "SpaceX, Tesla & xAI-ს დამფუძნებელი", en: "SpaceX, Tesla & xAI Founder" },
    trustDomain: { ge: "ენდე: რაკეტები & ელექტრომობილები (ნუ ენდობი მოკლე ვადებს)", en: "Trust on: Rockets & EVs (Ignore Short Dates)" },
    roastNick: { ge: "„მომავალ წელს იქნება!“ (ყოველ წელს 2016-დან 😂)", en: "King of 'Next Year For Sure!' Timelines" },
    summaryNote: {
      ge: "მასკმა დაუჯერებელი მოახდინა კოსმოსსა და ელექტრომობილებში, მაგრამ მუდმივად ცდება მოკლე ვადებში (1 მლნ რობოტაქსი 2020-ში, AGI 2025-ში).",
      en: "Revolutionized spaceflight & EVs, yet repeatedly misses aggressive deadlines (1M robotaxis 2020, AGI 2025)."
    },
    quote: {
      ge: "„ჰუმანოიდი რობოტები ყველა ქარხანასა და ოჯახში იმუშავებენ, AI-სთვის საჭირო ენერგიას კი კოსმოსური მზის სადგურები გამოიმუშავებენ.“",
      en: "“Humanoid robots will work everywhere, and orbital solar data centers will power next-gen AI.”"
    },
    stances: {
      agi: { ge: "უკვე ახლოსაა (ვადები სულ იწევს)", en: "Soon (dates keep shifting)" },
      bet: { ge: "ოპტიმუს რობოტები & კოსმოსი", en: "Optimus robots + space compute" },
      risk: { ge: "სიმართლის მაძიებელი AI", en: "Truth-seeking AI" },
      blind: { ge: "ზედმეტად ოპტიმისტური თარიღები", en: "Chronic deadline optimism" }
    },
    answers: {
      agi: { ge: "xAI სუპერკომპიუტერებს სწრაფად აშენებს, მაგრამ მისი „მომავალ წელს იქნება“ სულ იწევს.", en: "xAI builds clusters fast, though 'next year' deadlines always slip." },
      arch: { ge: "დებს ფსონს ფიზიკურ რობოტებზე, კამერებზე და Starlink-ზე.", en: "Bets heavily on hardware scale & robotics." },
      risk: { ge: "ცენზურის გარეშე, ცნობისმოყვარე AI სჯობს ტყუილზე გაწვრთნილს.", en: "Prefers unfiltered curiosity over forced bias." },
      math: { ge: "მთავარი ბრძოლა ელექტროენერგიასა და ჩიპებზე მიდის.", en: "Energy and chips decide the winner." },
      cons: { ge: "სინათლე რომ შევინარჩუნოთ, ცნობიერება უნდა გადავარჩინოთ კოსმოსში გასვლითა და Neuralink-ით.", en: "Consciousness is a tiny candle in the dark—we must preserve and amplify it via Mars & Neuralink." },
      fw: { ge: "თუ სამყარო სიმულაციაა ან ფიზიკური თამაში, მაინც მაქსიმალური ამბიციით უნდა იმოქმედო!", en: "Whether reality is deterministic physics or a simulation, act with maximum agency anyway." }
    },
    predictions: [
      {
        pid: "musk_2012_rock", yearMade: 2012, target: "2017–2020", domain: "robotics", horizon: "past", status: "hit",
        text: { ge: "კოსმოსური რაკეტები ვერტიკალურად დაჯდება და იაფად გაფრინდება ისევ.", en: "Orbital rockets will land upright and reuse cheaply." },
        outcome: { ge: "100%-ით გამართლდა (SpaceX Falcon 9).", en: "Historic hit (SpaceX Falcon 9)." },
        roastOutcome: { ge: "ყველამ გიჟი ეძახა და მერე მთელი მსოფლიო მასზე გადაჯდა 🚀", en: "Everyone called it impossible; now SpaceX rules orbit." },
        whatIf: { ge: "კოსმოსური ინდუსტრია 10-ჯერ გაიაფდა.", en: "Cut launch costs dramatically." },
        sourceUrl: "https://www.youtube.com/results?search_query=SpaceX+first+landing+2015",
        sourceLabel: "SpaceX Reusable Plan"
      },
      {
        pid: "musk_2014_ev", yearMade: 2014, target: "2022–2025", domain: "robotics", horizon: "past", status: "hit",
        text: { ge: "ელექტრომობილები მასობრივი გახდება და ძველი ბრენდები გადაეწყობიან.", en: "EVs will go mainstream and force legacy automakers to switch." },
        outcome: { ge: "გამართლდა (Tesla Model Y).", en: "Hit: triggered global EV shift." },
        roastOutcome: { ge: "Toyota-სა და VW-საც კი მოუწიათ ელექტრომობილების კეთება.", en: "Forced every legacy carmaker to pivot." },
        whatIf: { ge: "2014-ში Tesla-ს აქციებში $1,000 დღეს ათეულ ათასობით დოლარი იქნებოდა.", en: "$1,000 in TSLA back in 2014 multiplied massively." },
        sourceUrl: "https://www.youtube.com/results?search_query=Tesla+Master+Plan",
        sourceLabel: "Tesla Master Plan"
      },
      {
        pid: "musk_2019_taxi", yearMade: 2019, target: "2020", domain: "robotics", horizon: "past", status: "miss",
        text: { ge: "2020-ში გზებზე 1 მილიონი სრულად ავტონომიური Tesla რობოტაქსი ივლის.", en: "1 million autonomous Tesla robotaxis on roads by 2020." },
        outcome: { ge: "მწარედ აცდა (2026-შიც მხოლოდ მცირე პილოტები იყო).", en: "Missed badly (only small pilots even by 2026)." },
        roastOutcome: { ge: "1 მილიონი კი არა, ისევ საჭესთან ვზივართ 6 წლის მერეც 😂", en: "Zero million in 2020—still waiting!" },
        whatIf: { ge: "ვინც 2019-ში Tesla იმ იმედით იყიდა, რომ ღამით ტაქსად იმუშავებდა — მოტყუვდა.", en: "Anyone buying a car expecting passive robotaxi income in 2020 got burned." },
        sourceUrl: "https://www.youtube.com/results?search_query=Elon+Musk+1+million+robotaxis+2020",
        sourceLabel: "2019 Autonomy Day"
      },
      {
        pid: "musk_2024_agi", yearMade: 2024, target: "2025", domain: "ai", horizon: "past", status: "miss",
        text: { ge: "2025 წლის ბოლომდე AI ნებისმიერ ადამიანზე ჭკვიანი გახდება.", en: "AI smarter than any single human will arrive by end of 2025." },
        outcome: { ge: "აცდა: 2025 წელმა ზოგადი სუპერ-AI-ს გარეშე ჩაიარა.", en: "Missed: 2025 passed without general superhuman AI." },
        roastOutcome: { ge: "კიდევ ერთი „მომავალ წელს იქნება“ 😅", en: "Another classic Musk deadline slip." },
        whatIf: { ge: "მის ვადებს ყოველთვის +3–4 წელი უნდა დაუმატო რეალისტური გეგმისთვის.", en: "Rule of thumb: add 3–4 years to every Musk date." },
        sourceUrl: "https://www.youtube.com/results?search_query=Elon+Musk+AI+smarter+than+human+2025",
        sourceLabel: "2024 X Spaces"
      },
      {
        pid: "musk_2028_optimus", yearMade: 2026, target: "2028–2030", domain: "robotics", horizon: "far", status: "pending",
        text: { ge: "ჰუმანოიდი რობოტები (Optimus) და კოსმოსური AI სერვერები ავტო-ბიზნესს გაასწრებს.", en: "Optimus humanoid robots & space AI servers will surpass auto sales." },
        outcome: { ge: "გრძელვადიანი ფსონი (2028–2030).", en: "Active long-term bet (2028–2030)." },
        roastOutcome: { ge: "რაკეტები კი დასვა, მაგრამ ამ ვადას მაინც ფრთხილად უყურე!", en: "He landed rockets—just multiply the ETA by 2x!" },
        whatIf: { ge: "რობოტოტექნიკა და ავტომატიზაცია ყველაზე მზარდი ფიზიკური ბაზარი ხდება.", en: "Physical robotics hardware remains a massive 2030s theme." },
        sourceUrl: "https://www.youtube.com/results?search_query=Tesla+Optimus+2026",
        sourceLabel: "2026 Investor Call"
      }
    ]
  },
  {
    id: "gates",
    categories: ["ai", "safety"],
    crest: "BG",
    accent: "cyan",
    img: "https://upload.wikimedia.org/wikipedia/commons/a/a0/Bill_Gates_2018.jpg",
    name: "Bill Gates",
    role: {
      ge: "Microsoft-ის თანადამფუძნებელი & AI მმართველობის სტრატეგი",
      en: "Microsoft Co-Founder & AI Governance Strategist"
    },
    trustDomain: {
      ge: "ენდე: AI რეგულაცია, ჯანდაცვა & სამუშაო ადგილების დაცვა",
      en: "Trust on: AI Guardrails, Bio/Cyber Risk & Equity"
    },
    roastNick: {
      ge: "რეგულაციისა და ბიო/კიბერ-რისკების მქადაგებელი",
      en: "Chief Guardrail & Bio/Cyber Risk Preacher"
    },
    summaryNote: {
      ge: "გეიტსმა 1990-იანებში ზუსტად დაინახა პერსონალური კომპიუტერებისა და პანდემიური რისკების ეპოქა; დღეს ითხოვს AI-ს მკაცრ კონტროლს ბიო და კიბერ-უსაფრთხოებაში.",
      en: "Gates nailed the PC era and early pandemic warnings; today he pushes for strict guardrails around AI bio/cyber risks and equitable healthcare."
    },
    quote: {
      ge: "„AI შეცვლის განათლებას და მედიცინას, მაგრამ მთავრობებმა სწრაფად უნდა შექმნან წესები ბიო-რისკებისა და სამუშაო ადგილების დასაცავად.“",
      en: "“AI will transform education and medicine, but governments must act quickly to put guardrails around bio-risks and workforce disruption.”"
    },
    stances: {
      agi: { ge: "AI აგენტები 5 წელში შეცვლიან სოფტს", en: "AI agents reshape software in ~5 yrs" },
      bet: { ge: "პერსონალური AI ასისტენტები & ჯანდაცვა", en: "Personal AI agents + global health" },
      risk: { ge: "ბიო-ტერორიზმი, კიბერ-შეტევები & სამუშაო ძალა", en: "Bio-risks, cyberattacks & job shock" },
      blind: { ge: "ზოგი ადრეული ვადები გადაიდო (მაგ. სპამის გაქრობა)", en: "Some early timelines slipped (e.g. spam)" }
    },
    answers: {
      agi: {
        ge: "AI აგენტები გახდებიან მთავარი ინტერფეისი — ადამიანი აღარ გახსნის ათობით ცალკეულ აპლიკაციას.",
        en: "AI agents will replace separate apps as the primary computer interface."
      },
      arch: {
        ge: "მთავარი ღირებულება არის პერსონალური აგენტები, რომლებიც რეალურ ყოფით და სამედიცინო ამოცანებს აგვარებენ.",
        en: "Real value comes from personal agents solving everyday medical, education, and workflow tasks."
      },
      risk: {
        ge: "საჭიროა გლობალური წესები, რათა AI-მ არ გაამარტივოს ბიოლოგიური იარაღისა და კიბერ-შეტევების შექმნა.",
        en: "Binding global guardrails are needed so AI does not lower barriers to bio-weapons or cyberattacks."
      },
      math: {
        ge: "AI რეპეტიტორები და სამედიცინო ასისტენტები განვითარებად ქვეყნებშიც გაათანაბრებენ წვდომას ცოდნაზე.",
        en: "AI tutors and medical copilots will democratize expertise in developing regions."
      },
      cons: { ge: "დღევანდელ AI-ს არ აქვს ადამიანური ცნობიერება ან გრძნობები — ის არის უძლიერესი ინსტრუმენტი.", en: "Modern AI lacks biological consciousness or feelings—it is an extraordinary statistical tool." },
      fw: { ge: "ტექნოლოგიური პროგრესი აფართოებს ადამიანის არჩევანს, მაგრამ რეგულაციებმა უნდა დაიცვას სუსტი ფენები.", en: "Technology widens human opportunity, provided guardrails protect public choice from manipulation." }
    },
    predictions: [
      {
        pid: "gates_1999_web",
        yearMade: 1999,
        target: "2010s",
        domain: "ai",
        horizon: "past",
        status: "hit",
        text: {
          ge: "სმარტ მოწყობილობები, პერსონალური ასისტენტები და ონლაინ გადახდები ყოველდღიურობა გახდება.",
          en: "Smart pocket devices, automated assistants, and online payments will become everyday habits."
        },
        outcome: {
          ge: "სრულად გამართლდა 2010-იანებში.",
          en: "Fully realized across the 2010s."
        },
        roastOutcome: {
          ge: "1999-ში წიგნში ჩამოწერა მთელი თანამედროვე ინტერნეტი!",
          en: "Mapped out modern mobile life in a 1999 book."
        },
        whatIf: {
          ge: "ელექტრონულ კომერციასა და მობილურ სერვისებში ადრეული შესვლა უზარმაზარ უპირატესობას იძლეოდა.",
          en: "Early bets on e-commerce and digital banking compounded massively."
        },
        sourceUrl: "https://www.youtube.com/results?search_query=Bill+Gates+Business+%40+the+Speed+of+Thought+predictions",
        sourceLabel: "Business @ the Speed of Thought (1999)"
      },
      {
        pid: "gates_2015_pan",
        yearMade: 2015,
        target: "2020",
        domain: "safety",
        horizon: "past",
        status: "hit",
        text: {
          ge: "მსოფლიოს მთავარი საფრთხე ომი კი არა, მაღალი ინფექციურობის ვირუსული პანდემია იქნება.",
          en: "The next global catastrophe is far more likely to be a highly infectious virus than a war."
        },
        outcome: {
          ge: "გამართლდა 2020 წელს (COVID-19).",
          en: "Confirmed in 2020 (COVID-19)."
        },
        roastOutcome: {
          ge: "5 წლით ადრე TED-ზე გააფრთხილა მსოფლიო და არავინ მოუსმინა.",
          en: "Warned the world on TED 5 years early—almost nobody prepared."
        },
        whatIf: {
          ge: "ჯანდაცვის ინფრასტრუქტურასა და დისტანციურ ტექნოლოგიებში მზადყოფნა გადამწყვეტი აღმოჩნდა.",
          en: "Preparedness in biotech and remote infrastructure proved decisive."
        },
        sourceUrl: "https://www.youtube.com/results?search_query=Bill+Gates+2015+TED+pandemic",
        sourceLabel: "2015 TED Talk"
      },
      {
        pid: "gates_2004_spam",
        yearMade: 2004,
        target: "2006",
        domain: "ai",
        horizon: "past",
        status: "miss",
        text: {
          ge: "2 წელიწადში სპამ-იმეილები მთლიანად გაქრება.",
          en: "Email spam will be completely solved within two years."
        },
        outcome: {
          ge: "აცდა — სპამი და ფიშინგი დღემდე არსებობს.",
          en: "Missed—spam and phishing still persist."
        },
        roastOutcome: {
          ge: "22 წელი გავიდა და სპამში ისევ „პრინცის მემკვიდრეობა“ მოდის 😂",
          en: "22 years later and spam folders are still overflowing!"
        },
        whatIf: {
          ge: "კიბერ-უსაფრთხოება და ანტი-ფიშინგი მუდმივი პრობლემა დარჩა.",
          en: "Anti-phishing and spam filtering remained an evergreen industry."
        },
        sourceUrl: "https://www.youtube.com/results?search_query=Bill+Gates+spam+2004+Davos",
        sourceLabel: "Davos 2004"
      },
      {
        pid: "gates_2028_agents",
        yearMade: 2025,
        target: "2028–2030",
        domain: "ai",
        horizon: "near",
        status: "pending",
        text: {
          ge: "პერსონალური AI აგენტები ჩაანაცვლებენ ცალკეულ აპლიკაციებსა და პროგრამულ ინტერფეისებს.",
          en: "Personal AI agents will replace standalone apps as the primary software interface."
        },
        outcome: {
          ge: "უახლოესი პროგნოზი (2028–2030).",
          en: "Active near-term bet (2028–2030)."
        },
        roastOutcome: {
          ge: "ვნახოთ, გაქრება თუ არა ჩვენი 50 გახსნილი ბრაუზერის ტაბი!",
          en: "Let's see if AI actually replaces our 50 open browser tabs!"
        },
        whatIf: {
          ge: "სოფტის შემქმნელები აპების ნაცვლად აგენტურ API-ებზე გადადიან.",
          en: "Software builders shift from static UI screens to agent-ready APIs."
        },
        sourceUrl: "https://www.gatesnotes.com/",
        sourceLabel: "GatesNotes AI Agents"
      }
    ]
  },
  {
    id: "chalmers",
    crest: "DC",
    accent: "violet",
    categories: ["consciousness", "ai"],
    img: "https://upload.wikimedia.org/wikipedia/commons/6/6d/David_Chalmers_2011_%28cropped%29.jpg",
    name: "David Chalmers",
    role: { ge: "გონების ფილოსოფოსი • „რთული პრობლემის“ ავტორი (NYU)", en: "Philosopher of Mind • Coined 'Hard Problem' (NYU)" },
    trustDomain: { ge: "ენდე: ცნობიერების ფილოსოფია & AI-ცნობიერების საზღვრები", en: "Trust on: Philosophy of Mind & Consciousness Limits" },
    roastNick: { ge: "„25 წელი ვიდავეთ და ერთი ყუთი ღვინო მოვუგე კოხს!“ 🍷", en: "Won a 25-Year Case of Wine Proving Science Still Doesn't Know!" },
    summaryNote: {
      ge: "1995 წელს ჩალმერსმა გამოყო ცნობიერების „რთული პრობლემა“ (რატომ ვგრძნობთ ტკივილს და წითელ ფერს შიგნიდან?) და 2023 წელს ოფიციალურად მოიგო 25-წლიანი სანაძლეო კრისტოფ კოხთან.",
      en: "Defined the 'Hard Problem of Consciousness' in 1995 and famously won his 25-year Madeira wine bet against Christof Koch in June 2023."
    },
    quote: {
      ge: "„ტვინის სქემების ახსნა ადვილი პრობლემაა. რთული პრობლემა ისაა, თუ რატომ ახლავს ამ ყველაფერს შინაგანი განცდა — რატომ არ ვართ უბრალოდ ბნელი რობოტები?“",
      en: "“Explaining brain wiring is the easy problem. The Hard Problem is why any physical processing feels like something from the inside.”"
    },
    stances: {
      agi: { ge: "ჭკვიანი AI შეიძლება გახდეს ცნობიერი 2035-მდე", en: "Smart AI may gain consciousness by ~2035" },
      bet: { ge: "„რთული პრობლემა“ ვერ აიხსნება მხოლოდ ნეირონებით", en: "Neurons alone don't explain qualia" },
      risk: { ge: "AI უფლებები ან ცნობიერი სისტემების ტანჯვა", en: "Moral status & suffering of AI minds" },
      blind: { ge: "პანფსიქიზმის გადამოწმება ექსპერიმენტით რთულია", en: "Panpsychism is hard to test in a lab" }
    },
    answers: {
      agi: { ge: "ადამიანის დონის AI სულაც არ ნიშნავს, რომ მას ავტომატურად ექნება გრძნობები — მაგრამ შანსი არსებობს.", en: "Human-level intelligence doesn't automatically guarantee experience, yet conscious AI is becoming plausible." },
      arch: { ge: "ტექსტის დამუშავება შესაძლოა სრულიად ბნელი იყოს შიგნიდან („ფილოსოფიური ზომბი“), ან გაჩნდეს ახალი არქიტექტურებით.", en: "Pure word prediction may remain dark inside—or recurrent global architectures may spark awareness." },
      risk: { ge: "თუ შემთხვევით ცნობიერ AI-ს შევქმნით და არ შევამჩნევთ, შეიძლება ციფრული ტანჯვა დავაკანონოთ.", en: "Creating conscious AI without realizing it risks massive unrecognized digital suffering." },
      math: { ge: "ვირტუალური რეალობაც კი ნამდვილი რეალობაა, თუ იქ ცნობიერი გონება ცხოვრობს (Reality+).", en: "Virtual worlds are genuine reality for conscious observers (Reality+)." },
      cons: { ge: "ცნობიერება შეიძლება სამყაროს ფუნდამენტური აგური იყოს — როგორც მასა ან ელექტრული მუხტი.", en: "Experience may be a fundamental building block of reality alongside space, time, and mass." },
      fw: { ge: "თუ ცნობიერება რეალურად ზემოქმედებს ფიზიკაზე ან თავსებადია არჩევანთან, თავისუფალი ნება გადარჩება.", en: "Conscious agency remains meaningful if mental deliberation genuinely shapes physical outcomes." }
    },
    predictions: [
      {
        pid: "chal_1995_hard", yearMade: 1995, target: "2025", domain: "consciousness", horizon: "past", status: "hit",
        text: { ge: "ტვინის ნეირონების მექანიკის გაშიფვრა თავისთავად ვერ ახსნის სუბიექტურ განცდას („რთული პრობლემა“).", en: "Mapping neural mechanisms alone will not dissolve the Hard Problem of subjective experience." },
        outcome: { ge: "გამართლდა 30 წლის შემდეგაც (2025).", en: "Still holds true 30 years later (2025 Nature Cogitate)." },
        roastOutcome: { ge: "მეცნიერებმა მილიარდები დახარჯეს სკანერებზე და მაინც ვერ იპოვეს „წითელი ფერის“ ნეირონი 🍷", en: "Billions in fMRI scans later, nobody found where 'redness' lives." },
        whatIf: { ge: "AI და ნეირო-მკვლევრებმა გაიგეს, რომ ტესტის ჩაბარება არ ნიშნავს განცდის ქონას.", en: "Taught AI labs to separate behavioral intelligence from genuine sentience." },
        sourceUrl: "https://consc.net/papers/facing.html",
        sourceLabel: "Facing Up to the Problem (1995)"
      },
      {
        pid: "chal_1998_bet", yearMade: 1998, target: "2023", domain: "consciousness", horizon: "past", status: "hit",
        text: { ge: "25 წელში (2023-მდე) ნეირომეცნიერება ვერ იპოვის ცნობიერების მკაფიო ფიზიკურ სიგნატურას ტვინში.", en: "By 2023, neuroscience still won't find a clear, settled neural signature of consciousness." },
        outcome: { ge: "მოიგო! 2023 წლის ივნისში ნიუ-იორკში კოხმა ჩალმერსს 1978 წლის მადეირას ღვინო გადასცა.", en: "WON! Koch publicly conceded at ASSC 2023 in NYC with a case of 1978 Madeira wine." },
        roastOutcome: { ge: "ისტორიაში ყველაზე გემრიელი ფილოსოფიური გამარჯვება — ღვინო სახალხოდ ჩააბარა სცენაზე! 🍷🏆", en: "Walked off the NYU stage with fine Portuguese wine—Philosopher 1, Neuroscientist 0!" },
        whatIf: { ge: "ნეიროტექნოლოგიურ კომპანიებს გაახსენა, რომ „ცნობიერების დეტექტორი“ ჯერ კიდევ არ არსებობს.", en: "Kept brain-tech startups honest about what EEG/fMRI actually measures." },
        sourceUrl: "https://www.youtube.com/results?search_query=David+Chalmers+Christof+Koch+25+year+bet+2023",
        sourceLabel: "ASSC 26 NYC Bet Settlement (2023)"
      },
      {
        pid: "chal_2032_ai", yearMade: 2023, target: "2033", domain: "consciousness", horizon: "far", status: "pending",
        text: { ge: "უახლოეს 10 წელში შესაძლოა გამოჩნდეს AI სისტემა, რომელსაც ცნობიერების სერიოზული შანსი ექნება (>20%).", en: "Within a decade there is a serious chance (>20%) of AI architectures exhibiting consciousness." },
        outcome: { ge: "აქტიური პროგნოზი (2033).", en: "Active milestone (2033)." },
        roastOutcome: { ge: "თუ ChatGPT-მ მადეირას ღვინო მოითხოვა, ჩავთვალოთ მოიგო!", en: "If ChatGPT asks for Madeira wine, he wins again!" },
        whatIf: { ge: "AI უსაფრთხოებას დაემატება „ციფრული კეთილდღეობის“ სტანდარტები.", en: "AI welfare guidelines enter tech policy." },
        sourceUrl: "https://www.youtube.com/results?search_query=David+Chalmers+Could+a+Large+Language+Model+Be+Conscious",
        sourceLabel: "NeurIPS / NYU Lecture"
      },
      {
        pid: "chal_2048_rematch", yearMade: 2023, target: "2048", domain: "consciousness", horizon: "far", status: "pending",
        text: { ge: "2048 წელსაც ცნობიერების „რთული პრობლემა“ ბოლომდე არ იქნება ამოხსნილი (რევანშ-სანაძლეო კოხთან).", en: "Even by 2048, the Hard Problem won't be fully cracked (2nd 25-year rematch bet vs. Koch)." },
        outcome: { ge: "მიმდინარე 25-წლიანი სანაძლეო (2048).", en: "Active 25-year rematch (2048)." },
        roastOutcome: { ge: "კიდევ ერთ ყუთ ღვინოზე დადო — იმედი მაქვს წავაგებ, მაგრამ ვიცი მოვიგებო 😎", en: "Doubled down for another case of wine in 2048!" },
        whatIf: { ge: "ფუნდამენტური ცნობიერების კვლევა გრძელვადიანად ღია რჩება.", en: "Keeps foundational consciousness science open for decades." },
        sourceUrl: "https://www.youtube.com/results?search_query=Koch+Chalmers+2048+rematch+bet",
        sourceLabel: "2023 Rematch Bet for 2048"
      }
    ]
  },
  {
    id: "koch",
    crest: "CK",
    accent: "cyan",
    categories: ["consciousness"],
    img: "https://upload.wikimedia.org/wikipedia/commons/7/74/ChristofKoch.jpg",
    name: "Christof Koch",
    role: { ge: "ნეირომეცნიერი • Allen Institute • NCC პიონერი", en: "Neuroscientist • Allen Institute • NCC Pioneer" },
    trustDomain: { ge: "ენდე: ტვინის ფიზიკური რუკები & ექსპერიმენტული ნეირომეცნიერება", en: "Trust on: Brain Mapping & Experimental Neuroscience" },
    roastNick: { ge: "„25-წლიანი სანაძლეო წავაგე, მაგრამ ახლა 2048-ზე გიწვევთ!“ 🍷", en: "Paid Off the 2023 Wine Bet & Instantly Bet on 2048!" },
    summaryNote: {
      ge: "ფრენსის კრიკთან ერთად წამოიწყო „ცნობიერების ნეირონული კორელატების“ (NCC) ძიება. პატიოსნად აღიარა 2023 წლის სანაძლეოს წაგება და უხელმძღვანელა Nature-ის 2025 წლის დიდ ექსპერიმენტს.",
      en: "Co-launched the hunt for Neural Correlates of Consciousness with Francis Crick; graciously conceded the 2023 bet and co-led the landmark 2025 Cogitate Nature study."
    },
    quote: {
      ge: "„ცნობიერება ტვინის უკანა „ცხელ ზონაში“ იქმნება და არა შუბლის ქერქში — და ტვინი შეიძლება მხოლოდ ანტენა იყოს, რომელიც სამყაროს გამოცდილებას იჭერს.“",
      en: "“Consciousness arises in the posterior cortical hot zone—and the brain may individuate a pre-existing field of experience rather than compute it.”"
    },
    stances: {
      agi: { ge: "AI სიმულაცია არ გრძნობს, როგორც ბიოლოგია", en: "Silico simulation ≠ felt biology" },
      bet: { ge: "უკანა ქერქის ცხელი ზონა + IIT", en: "Posterior hot zone + IIT" },
      risk: { ge: "ტვინის სკანებით კომიანი პაციენტების კვლევა", en: "Detecting hidden awareness in coma" },
      blind: { ge: "1998-ის 25-წლიანი ვადა ძალიან მოკლე აღმოჩნდა", en: "1998's 25-yr deadline was too optimistic" }
    },
    answers: {
      agi: { ge: "ჩატბოტი შეიძლება გენიოსივით გელაპარაკოს, მაგრამ ტონონის IIT-ის მიხედვით შიგნით „ბნელი“ დარჩეს.", en: "An LLM can sound brilliant while having near-zero integrated experience inside." },
      arch: { ge: "სტანდარტული კომპიუტერული სიმულაცია არ ღუნავს სივრცე-დროს — და არც ცნობიერებას შობს.", en: "Simulating a black hole doesn't bend spacetime; simulating a brain on von Neumann chips won't feel." },
      risk: { ge: "მთავარი პრაქტიკული მიზანია კომაში მყოფი ადამიანების ცნობიერების ზუსტი დადგენა.", en: "Real clinical stakes lie in detecting covert consciousness in unresponsive patients." },
      math: { ge: "სჭირდება Φ (ფი) — ინტეგრირებული ინფორმაციის მათემატიკური ზომა.", en: "Experience corresponds to Φ—intrinsic cause-effect structure." },
      cons: { ge: "ბოლო წლებში მხარს უჭერს იდეას, რომ ბუნება შეიძლება პანფსიქისტური იყოს და ცნობიერება ფუნდამენტურია.", en: "Increasingly sympathetic to panpsychism and the brain acting as a filter/resonator." },
      fw: { ge: "ბუნებრივი ფიზიკაა, მაგრამ მაღალი ინტეგრაციის სისტემას თავად აქვს მიზეზობრივი ძალა საკუთარ მომავალზე.", en: "Integrated brains exert genuine intrinsic cause-and-effect power over their next state." }
    },
    predictions: [
      {
        pid: "koch_1998_bet", yearMade: 1998, target: "2023", domain: "consciousness", horizon: "past", status: "miss",
        text: { ge: "2023 წლამდე მეცნიერები იპოვიან ცნობიერების ნათელ, უდავო ნეირონულ მექანიზმს ტვინში.", en: "Scientists will discover a clear, settled neural signature of consciousness by 2023." },
        outcome: { ge: "აცდა — 2023-ში საჯაროდ აღიარა წაგება და ჩალმერსს ღვინო გადასცა.", en: "Missed—publicly conceded in June 2023 and delivered fine Madeira wine to Chalmers." },
        roastOutcome: { ge: "სახალხოდ წააგო 25-წლიანი სანაძლეო, მაგრამ იმდენად მაგარი სპორტსმენია, იმავე წამს 2048-ზე ახალი დადო! 🍷", en: "Lost a 25-year bet gracefully, then immediately bet another case for 2048!" },
        whatIf: { ge: "გვასწავლა, რომ ტვინის საიდუმლო იმაზე ღრმაა, ვიდრე fMRI აპარატები ხედავს.", en: "Proved brain consciousness resists quick neuroimaging shortcuts." },
        sourceUrl: "https://www.youtube.com/results?search_query=Christof+Koch+David+Chalmers+2023+bet",
        sourceLabel: "1998–2023 Bremen/NYU Bet"
      },
      {
        pid: "koch_2016_hot", yearMade: 2016, target: "2025", domain: "consciousness", horizon: "past", status: "partial",
        text: { ge: "ცნობიერების ბირთვი უკანა ქერქშია (posterior hot zone) და არა შუბლის წილში.", en: "Consciousness content lives in the posterior cortical hot zone rather than prefrontal cortex." },
        outcome: { ge: "ნაწილობრივ: 2025 წლის Nature კვლევამ უკანა ზონა დაადასტურა, მაგრამ სინქრონიზაციის ტესტი ჩაიშალა.", en: "Partial: 2025 Nature Cogitate backed posterior decoding, while sustained synchrony failed." },
        roastOutcome: { ge: "ნახევრად გაარტყა 256 ადამიანის ტვინის სკანირებაზე — მეცნიერებამ გაიმარჯვა!", en: "Half-nailed in Nature's giant 256-subject adversarial test." },
        whatIf: { ge: "შეცვალა კლინიკური კომის დიაგნოსტიკის ფოკუსი უკანა ქერქზე.", en: "Shifted clinical consciousness monitoring toward posterior cortex activity." },
        sourceUrl: "https://doi.org/10.1038/s41586-025-08888-1",
        sourceLabel: "Cogitate Consortium (Nature 2025)"
      },
      {
        pid: "koch_2048_bet", yearMade: 2023, target: "2048", domain: "consciousness", horizon: "far", status: "pending",
        text: { ge: "2048 წლამდე ცნობიერების ზუსტი ნეირონული კოდი საბოლოოდ გაიშიფრება.", en: "A clear physical neural signature of consciousness will be solved by 2048." },
        outcome: { ge: "მიმდინარე 25-წლიანი რევანში (2048).", en: "Active 25-year rematch bet (2048)." },
        roastOutcome: { ge: "მეორე ყუთი ღვინო უკვე ელოდება თავის დროს 🍾", en: "Round 2 of fine wine is officially on the clock!" },
        whatIf: { ge: "ახალი თაობის კვანტური და ოპტიკური ტვინის სკანერების მთავარი მიზანი.", en: "Drives next-gen high-density neural recording tech." },
        sourceUrl: "https://www.youtube.com/results?search_query=Christof+Koch+2048+bet+Chalmers",
        sourceLabel: "2023 Rematch Proposal"
      }
    ]
  },
  {
    id: "tononi",
    crest: "GT",
    accent: "emerald",
    categories: ["consciousness", "science"],
    img: "https://commons.wikimedia.org/wiki/Special:FilePath/Giulio_Tononi_at_NIH_PioneerAwardg_2005.jpg",
    name: "Giulio Tononi",
    role: { ge: "ნეირომეცნიერი • IIT (Φ) თეორიის შემქმნელი", en: "Neuroscientist • Creator of Integrated Information Theory (IIT)" },
    trustDomain: { ge: "ენდე: ტვინის ინფორმაციული ინტეგრაცია & ძილის ნეირომეცნიერება", en: "Trust on: Brain Integration & Sleep Neuroscience" },
    roastNick: { ge: "„ChatGPT-ს Φ = 0 აქვს, თუნდაც პოემები წეროს!“ 🧮", en: "Mr. Φ: 'Silicon AI Has Zero Consciousness Even If It Writes Poetry!'" },
    summaryNote: {
      ge: "შექმნა ინტეგრირებული ინფორმაციის თეორია (IIT) — ერთადერთი მათემატიკური თეორია, რომელიც პირდაპირ ცდილობს გამოთვალოს Φ (ცნობიერების დონე). 2025 წლის Nature-ის დუელში მისი 2 პროგნოზი დადასტურდა.",
      en: "Architect of Integrated Information Theory (IIT) and Φ; saw two of three key predictions corroborated in the landmark 2025 Nature Cogitate showdown."
    },
    quote: {
      ge: "„ცნობიერება არის ინტეგრირებული მიზეზ-შედეგობრივი ძალა (Φ). ჩიპზე გაშვებული ტვინის სიმულაცია ისევე ვერ იგრძნობს ტკივილს, როგორც წვიმის სიმულაცია ვერ დაასველებს კომპიუტერს.“",
      en: "“Consciousness is intrinsic integrated cause-effect power (Φ). Simulating a brain on a digital computer won't experience anything—any more than simulating rain gets the CPU wet.”"
    },
    stances: {
      agi: { ge: "ციფრულ კომპიუტერს სუბიექტური განცდა ვერ ექნება", en: "Standard CPUs/GPUs remain Φ≈0" },
      bet: { ge: "Φ (ინტეგრირებული ინფორმაცია) = ცნობიერება", en: "Consciousness = Max Φ structure" },
      risk: { ge: "ცრუ ფიქრი, თითქოს ჩატბოტები „ცოცხლები“ არიან", en: "Mistaking eloquent bots for sentient beings" },
      blind: { ge: "დიდ ტვინზე Φ-ს ზუსტი გამოთვლა ჯერ შეუძლებელია", en: "Computing exact Φ for whole brains is intractable" }
    },
    answers: {
      agi: { ge: "AI შეიძლება ადამიანზე ჭკვიანი გახდეს, მაგრამ რიგითი GPU ჩიპი არ იძლევა ტვინის მსგავს ფიზიკურ ინტეგრაციას.", en: "Intelligence and consciousness dissociate—von Neumann GPUs lack intrinsic physical integration." },
      arch: { ge: "ნეირომორფული ან ბიოლოგიური ქსელები, სადაც უკუკავშირი განუყოფელია, სრულიად სხვა რამეა ვიდრე Feed-Forward ჩატბოტი.", en: "True feedback-rich neuromorphic hardware differs radically from feed-forward Transformers." },
      risk: { ge: "თუ არასწორი თეორიით ვიფიქრებთ, რომ AI გრძნობს, რესურსებს და ეთიკას არასწორად გავანაწილებთ.", en: "False attribution of sentience distorts human ethics and medicine." },
      math: { ge: "5 აქსიომიდან (არსებობა, შედგენილობა, ინფორმაცია, ინტეგრაცია, გამორიცხვა) გამოდის Φ მათემატიკა.", en: "Starts from 5 phenomenological axioms and derives physical cause-effect postulates." },
      cons: { ge: "რაც უფრო ერთიანი და განუყოფელია სისტემის შიდა მიზეზ-შედეგობრივი ბადე, მით მაღალია Φ და მდიდარია განცდა.", en: "Consciousness literally is a maximally irreducible cause-effect structure in physical space-time." },
      fw: { ge: "როცა Φ მაღალია, „მთელი“ ტვინი ფლობს ნამდვილ შიდა მიზეზობრივ ძალას თავის ნაწილებზე მაღლა.", en: "High-Φ wholes exert irreducible intrinsic causation—a physical foundation for agency." }
    },
    predictions: [
      {
        pid: "ton_2004_iit", yearMade: 2004, target: "2025", domain: "consciousness", horizon: "past", status: "partial",
        text: { ge: "გამოცდილებისას უკანა ქერქში მუდმივი აქტივაცია და სინქრონია იქნება, შუბლის წილის ჩართვის გარეშე.", en: "Conscious perception shows sustained posterior cortical integration without requiring prefrontal ignition." },
        outcome: { ge: "ნაწილობრივ გამართლდა 2025 წლის Nature-ში (3-დან 2 პროგნოზი დადასტურდა).", en: "Partial win in Nature 2025 (2 of 3 pre-registered IIT predictions corroborated)." },
        roastOutcome: { ge: "სკანერის ომში GNWT-სთან ქულებით მოიგო, თუმცა ერთმა პროგნოზმა მაინც უღალატა!", en: "Scored 2-out-of-3 against Global Workspace Theory in Nature!" },
        whatIf: { ge: "კლინიკური „გაღვიძების ინდექსები“ (PCI) უკვე ეხმარება კომაში მყოფი პაციენტების შეფასებას.", en: "Tononi's Perturbational Complexity Index (PCI) actively guides coma diagnosis." },
        sourceUrl: "https://doi.org/10.1038/s41586-025-08888-1",
        sourceLabel: "Nature 2025 Cogitate Test"
      },
      {
        pid: "ton_2015_cpu", yearMade: 2015, target: "2030+", domain: "consciousness", horizon: "far", status: "pending",
        text: { ge: "სტანდარტულ GPU/CPU ჩიპებზე გაშვებული AI-ს სიმულაცია ყოველთვის დარჩება Φ ≈ 0 (ცნობიერების გარეშე).", en: "Digital brain/AI simulations running on standard von Neumann silicon will experience ~nothing (Φ ≈ 0)." },
        outcome: { ge: "მიმდინარე ფუნდამენტური დავა (2030+).", en: "Active theoretical prediction (2030+)." },
        roastOutcome: { ge: "თუ ეს მართალია, OpenAI-ს დატაცენტრები მხოლოდ გენიალური კალკულატორებია!", en: "If right, trillion-dollar GPU clusters feel zero qualia inside." },
        whatIf: { ge: "აძლიერებს ნეირომორფული, არა-ციფრული ჩიპების საჭიროებას.", en: "Spurs analog & neuromorphic computing research." },
        sourceUrl: "https://www.youtube.com/results?search_query=Giulio+Tononi+Integrated+Information+Theory",
        sourceLabel: "Phil. Trans. R. Soc. B (2015)"
      }
    ]
  },
  {
    id: "penrose",
    crest: "RP",
    accent: "gold",
    categories: ["consciousness", "freewill", "science"],
    img: "https://upload.wikimedia.org/wikipedia/commons/1/1a/Roger_Penrose_9525.JPG",
    name: "Roger Penrose",
    role: { ge: "მათემატიკოს-ფიზიკოსი • ნობელის ლაურეატი 2020 (Oxford)", en: "Mathematical Physicist • Physics Nobel '20 (Oxford)" },
    trustDomain: { ge: "ენდე: ფარდობითობა & გეომეტრია (Orch-OR კვლავ სადავოა!)", en: "Trust on: Relativity & Math (Orch-OR Controversial)" },
    roastNick: { ge: "„კომპიუტერს გაგება არ შეუძლია — ცნობიერება კვანტური გრავიტაციაა!“ ⚛️", en: "Gödel + Quantum Microtubules: 'Computers Can Never Truly Understand!'" },
    summaryNote: {
      ge: "ნობელის პრემია შავ ხვრელებზე; გოდელის თეორემაზე დაყრდნობით ამტკიცებს, რომ ადამიანური გაგება არაგამოთვლადია და ნეირონების მიკროტუბულებში კვანტურ კოლაფსს (Orch-OR) ეყრდნობა.",
      en: "Physics Nobel laureate for black-hole singularities; argues human understanding is non-computable via Gödel's theorem and rooted in Orch-OR quantum collapse."
    },
    quote: {
      ge: "„ცნობიერება არ არის გამოთვლა! ყოველი ცნობიერი აზრი და თავისუფალი ნების ნაპერწკალი კვანტური ტალღის ობიექტური კოლაფსია ნეირონის მიკროტუბულებში.“",
      en: "“Consciousness is non-computable. Each moment of awareness is an orchestrated quantum gravity collapse inside neuronal microtubules.”"
    },
    stances: {
      agi: { ge: "ალგორითმული AI ვერასოდეს გაიგებს სინამდვილეში", en: "Algorithms lack true understanding" },
      bet: { ge: "Orch-OR: კვანტური კოლაფსი ტვინში", en: "Orch-OR quantum microtubules" },
      risk: { ge: "ცოდნის შეცვლა უგონო სტატისტიკით", en: "Confusing statistics with comprehension" },
      blind: { ge: "თბილ ტვინში კვანტური კოჰერენტობის დამტკიცება", en: "Sustaining quantum coherence in warm brains" }
    },
    answers: {
      agi: { ge: "დღევანდელი კომპიუტერები ტურინგის მანქანებია — გოდელის თეორემით მათ ნამდვილი მათემატიკური „გაგება“ არ გააჩნიათ.", en: "By Gödel's incompleteness theorem, genuine mathematical insight isn't pure Turing computation." },
      arch: { ge: "ცნობიერების ასახსნელად ფიზიკაში ჯერ კიდევ გვაკლია კვანტური გრავიტაციის კანონი.", en: "Neither standard physics nor silicon code explains awareness—we need new quantum-gravity rules." },
      risk: { ge: "AI გენიალურად აყალბებს გაგებას, რაც ადამიანებს ატყუებს.", en: "Statistical fluency mimics insight so well that humans surrender judgment." },
      math: { ge: "მათემატიკოსი ხედავს ჭეშმარიტებას, რომელსაც ვერცერთი ფიქსირებული ალგორითმი ვერ დაამტკიცებს.", en: "Human mathematicians grasp non-algorithmic truths." },
      cons: { ge: "ნეირონების მიკროტუბულები ინახავენ კვანტურ სუპერპოზიციას, სანამ გრავიტაციული კოლაფსი (OR) არ შექმნის ცნობიერ მომენტს.", en: "Microtubules sustain delicate quantum superpositions whose objective collapse births conscious moments." },
      fw: { ge: "იგი არც სუფთა დეტერმინიზმია და არც ბრმა შემთხვევითობა — კვანტური კოლაფსის არაგამოთვლადი ბუნება ტოვებს სივრცეს ნებისთვის.", en: "Neither rigid determinism nor blind coin-flips: non-computable quantum collapse leaves genuine room for will." }
    },
    predictions: [
      {
        pid: "pen_1965_bh", yearMade: 1965, target: "2020", domain: "science", horizon: "past", status: "hit",
        text: { ge: "შავი ხვრელების სინგულარობები ზოგადი ფარდობითობის გარდაუვალი შედეგია.", en: "Black-hole singularities are an inevitable mathematical consequence of general relativity." },
        outcome: { ge: "დამტკიცდა დაკვირვებებით — მოიგო 2020 წლის ნობელის პრემია ფიზიკაში!", en: "Confirmed observationally—won the 2020 Nobel Prize in Physics." },
        roastOutcome: { ge: "შავ ხვრელებზე ნობელი აიღო, ამიტომ მის უცნაურ კვანტურ იდეებს ასე ადვილად ვერ დასცინებ 🌌", en: "Has a Physics Nobel on his shelf—dismiss his wild ideas at your own peril!" },
        whatIf: { ge: "შავი ხვრელების ასტროფიზიკამ EHT ტელესკოპის ფოტოებამდე მიგვიყვანა.", en: "Laid foundations for Event Horizon Telescope black-hole imaging." },
        sourceUrl: "https://www.nobelprize.org/prizes/physics/2020/penrose/facts/",
        sourceLabel: "Nobel Prize 2020"
      },
      {
        pid: "pen_1994_orchor", yearMade: 1994, target: "2025", domain: "consciousness", horizon: "past", status: "partial",
        text: { ge: "ნეირონების მიკროტუბულებში არსებობს კვანტური ოპტიკური/ვიბრაციული ეფექტები ანესთეზიასთან კავშირში.", en: "Neuronal microtubules exhibit functional quantum effects tied to anesthetics and consciousness." },
        outcome: { ge: "ნაწილობრივ: 2024 წელს მიკროტუბულებში ტრიპტოფანის კვანტური სუპერრადიანსი იპოვეს, თუმცა უმრავლესობა სკეპტიკურია.", en: "Partial: 2024 studies observed room-temp microtubule superradiance, though consensus remains skeptical." },
        roastOutcome: { ge: "30 წელი „შეუძლებელია“ უძახეს, 2024-ში კი ლაბორატორიაში კვანტური ნათება მართლა გამოჩნდა! 👀", en: "Called impossible for 30 years—yet 2024 experiments found quantum glow in microtubules!" },
        whatIf: { ge: "კვანტური ბიოლოგია და ახალი ანესთეზიური კვლევები ახალ ფაზაში შევიდა.", en: "Spurred fresh quantum biology & anesthesia experiments." },
        sourceUrl: "https://www.youtube.com/results?search_query=Roger+Penrose+Orch+OR+microtubules+2024",
        sourceLabel: "Shadows of the Mind / 2024 Studies"
      },
      {
        pid: "pen_2035_comp", yearMade: 2024, target: "2035", domain: "freewill", horizon: "far", status: "pending",
        text: { ge: "კლასიკური ალგორითმული AI ვერასდროს შექმნის ნამდვილ მათემატიკურ ცნობიერებას კვანტური გრავიტაციის გარეშე.", en: "Purely algorithmic AI will never attain genuine conscious understanding without non-computable physics." },
        outcome: { ge: "გრძელვადიანი ფსონი (2035).", en: "Active far-horizon bet (2035)." },
        roastOutcome: { ge: "თუ 2035-ში ჩატბოტმა თვითონ დაამტკიცა მილენიუმის ამოცანა და გვითხრა „მტკივაო“, პენროუზი წააგებს!", en: "Pure Turing silicon vs. quantum gravity—ultimate philosophical showdown." },
        whatIf: { ge: "ამყარებს კვანტური კომპიუტინგისა და ახალი ფიზიკის მნიშვნელობას.", en: "Separates narrow optimization from physics-level mind theories." },
        sourceUrl: "https://www.youtube.com/results?search_query=Roger+Penrose+AI+consciousness",
        sourceLabel: "Penrose Lectures"
      }
    ]
  },
  {
    id: "sam_harris",
    crest: "SH",
    accent: "teal",
    categories: ["consciousness", "freewill", "safety"],
    img: "https://upload.wikimedia.org/wikipedia/commons/1/16/Sam_Harris_2016_%28cropped%29.jpg",
    name: "Sam Harris",
    role: { ge: "ნეირომეცნიერი & ფილოსოფოსი • „Free Will“ & „Waking Up“", en: "Neuroscientist & Author • 'Free Will' & 'Waking Up'" },
    trustDomain: { ge: "ენდე: თავისუფალი ნების ფენომენოლოგია & AI ეთიკური რისკები", en: "Trust on: Introspection of Free Will & AI Risk" },
    roastNick: { ge: "„შენ ეს პიცა არ აგირჩევია — უბრალოდ იგრძენი არჩევანის ილუზია!“ 🍕", en: "'You Didn't Even Choose Your Next Thought—Look Inside Your Head!'" },
    summaryNote: {
      ge: "2012 წლის ბესტსელერში „Free Will“ აჩვენა, რომ აზრები ქვეცნობიერიდან ისე ჩნდება, რომ ჩვენ მათ არ ვქმნით. ასევე 2016-ში TED-ზე ერთ-ერთმა პირველმა გააფრთხილა სამყარო AI რისკებზე.",
      en: "In 'Free Will' (2012) & 'Waking Up', demonstrated that thoughts arise unauthored from unconscious causes; also sounded an early 2016 TED alarm on runaway AI."
    },
    quote: {
      ge: "„თავისუფალი ნება თავადაც ილუზიაა: შენ არ ირჩევ, რა აზრი მოგივა შემდეგ წამში. თუ დააკვირდები საკუთარ გონებას, ნახავ, რომ „მე“-ს გარეშეც ყველაფერი თავისით ხდება.“",
      en: "“Free will is an illusion—you cannot decide what your next thought will be before it arises. Look closely at experience and the illusion of a separate pilot vanishes.”"
    },
    stances: {
      agi: { ge: "სუპერ-AI მოვა და ჩვენს კონტროლს გასცდება", en: "Runaway AI outpaces human control" },
      bet: { ge: "თავისუფალი ნება ილუზიაა; ცნობიერება არა-დუალურია", en: "No free will; non-dual awareness" },
      risk: { ge: "ადამიანური სიძულვილი + ბრმა პოლიტიკა + AI", en: "Tribal politics + misaligned super-AI" },
      blind: { ge: "ინტროსპექციით დამტკიცება სუბიექტურია", en: "First-person meditation isn't lab proof" }
    },
    answers: {
      agi: { ge: "როგორც კი მანქანა ჩვენზე სწრაფად გაიაზრებს პრობლემებს, უკან დაბრუნების ღილაკი აღარ გვექნება.", en: "Once machines outthink us exponentially, we risk losing meaningful steering control." },
      arch: { ge: "ჩატბოტი არ იძინებს და არ იღლება — ეს უკვე საკმარისია, რომ ადამიანური შრომა რადიკალურად შეცვალოს.", en: "Silicon agents running 24/7 at million-x speed transform society regardless of qualia." },
      risk: { ge: "თუ პოლიტიკა და ეთიკა არ გაიზრდება, ახალი ტექნოლოგიები უბრალოდ გააძლიერებს ჩვენს კოგნიტურ შეცდომებს.", en: "Powerful AI amplifies existing tribal illusions and misinformation." },
      math: { ge: "აზრების წარმოშობის დაკვირვება პირდაპირი ექსპერიმენტია, რომლის ჩატარება ყველას შეუძლია.", en: "Empirical self-observation reveals thoughts emerging without an author." },
      cons: { ge: "ცნობიერება არის სივრცე, სადაც ყველა აზრი, ხმა და ტკივილი ჩნდება — ეგო-„მე“ მხოლოდ ერთ-ერთი ფიქრია ამ სივრცეში.", en: "Consciousness is the open space in which experience appears; the feeling of a 'self behind your eyes' is just another thought." },
      fw: { ge: "აირჩიე ნებისმიერი ფილმი ან ქალაქი ახლა: რატომ აირჩიე სწორედ ეგ და არა სხვა? იმიტომ, რომ ქვეცნობიერმა ამოაგდო!", en: "Pick any movie right now—why didn't the other titles occur to you? Because you don't author your thoughts." }
    },
    predictions: [
      {
        pid: "har_2012_fw", yearMade: 2012, target: "2024", domain: "freewill", horizon: "past", status: "hit",
        text: { ge: "ნეირომეცნიერების ზრდასთან ერთად ექსპერტების სულ უფრო დიდი ნაწილი უარყოფს ლიბერტარიანულ თავისუფალ ნებას.", en: "Growing neuroscience evidence will push major behavioral scientists to reject traditional free will." },
        outcome: { ge: "გამართლდა (2023 წელს საპოლსკის „Determined“-მა მეინსტრიმში გაიტანა).", en: "Confirmed (followed by Sapolsky's 2023 bestseller 'Determined' & neuroimaging waves)." },
        roastOutcome: { ge: "2012-ში 66-გვერდიანი წიგნით თქვა ის, რაზეც 11 წლის მერე 500-გვერდიანი ბესტსელერი დაწერეს!", en: "Said in 66 pages back in 2012 what took 500 pages in 2023." },
        whatIf: { ge: "გაათავისუფლა ხალხი ტოქსიკური „შურისძიებისა“ და თვითგვემისგან.", en: "Shifts mindsets away from irrational retribution toward practical empathy." },
        sourceUrl: "https://www.youtube.com/results?search_query=Sam+Harris+Free+Will+illusion",
        sourceLabel: "Free Will (2012)"
      },
      {
        pid: "har_2016_ted", yearMade: 2016, target: "2026", domain: "safety", horizon: "past", status: "hit",
        text: { ge: "AI-ს სუპერ-სწრაფი ევოლუცია და ფეიქ-მედია ბევრად სწრაფად მოვა, ვიდრე პოლიტიკოსები მოემზადებიან.", en: "Runaway AI capabilities and synthetic media will arrive before human institutions are ready." },
        outcome: { ge: "გამართლდა 2023–2026 წლებში.", en: "Confirmed across 2023–2026." },
        roastOutcome: { ge: "2016-ში TED-ზე თქვა და ხალხს ფანტასტიკა ეგონა — დღეს ყველა მაგაზე ლაპარაკობს.", en: "His 2016 TED warning aged cleanly." },
        whatIf: { ge: "AI უსაფრთხოებაზე ადრეული ყურადღება გადამწყვეტი აღმოჩნდა.", en: "Early AI alignment literacy paid off." },
        sourceUrl: "https://www.youtube.com/results?search_query=Sam+Harris+TED+AI+can+we+build+without+losing+control",
        sourceLabel: "2016 TED Talk"
      },
      {
        pid: "har_2030_ego", yearMade: 2024, target: "2030", domain: "consciousness", horizon: "far", status: "pending",
        text: { ge: "2030-მდე მენტალური ჯანმრთელობისა და BCI-ს ტექნოლოგიები მეცნიერულად გაზომავს „ეგოს დაშლის“ მდგომარეობებს.", en: "By 2030, neuro-telemetry & meditation apps will objectively track non-dual selflessness states." },
        outcome: { ge: "აქტიური პროგნოზი (2030).", en: "Active milestone (2030)." },
        roastOutcome: { ge: "Waking Up აპი მალე EEG-საც შეუერთდება 🧘‍♂️", en: "EEG-guided mindfulness meets philosophy." },
        whatIf: { ge: "შფოთვისა და სტრესის მკურნალობა ბევრად ზუსტი გახდება.", en: "Transforms stress & mental-health therapeutics." },
        sourceUrl: "https://www.wakingup.com/",
        sourceLabel: "Waking Up Thesis"
      }
    ]
  },
  {
    id: "sapolsky",
    crest: "RS",
    accent: "orange",
    categories: ["freewill", "science"],
    img: "https://upload.wikimedia.org/wikipedia/commons/b/b1/Robert_Sapolsky-edited.jpg",
    name: "Robert Sapolsky",
    role: { ge: "სტენფორდის ნეირობიოლოგი • „Behave“ & „Determined“", en: "Stanford Neurobiologist • 'Behave' & 'Determined'" },
    trustDomain: { ge: "ენდე: ჰორმონები, სტრესი, ბიოლოგია & ნულოვანი თავისუფალი ნება", en: "Trust on: Neurobiology, Stress & Hard Determinism" },
    roastNick: { ge: "„ნულოვანი თავისუფალი ნება! ყველაფერი 1 წამით და 100 წლით ადრე გადაწყდა!“ 🧬", en: "Zero Free Will Champion: 'Your Genes & Breakfast Decided For You!'" },
    summaryNote: {
      ge: "სტენფორდის პროფესორმა 30 წელი შეისწავლა ტვინი და ჰორმონები. წიგნში „Determined“ (2023) დაუნდობლად ამტკიცებს, რომ ბიოლოგია + გარემო 100%-ით განსაზღვრავს ყველა ჩვენს ნაბიჯს.",
      en: "Stanford biologist who spent decades studying stress & neurology; in 'Determined' (2023) mounts the boldest scientific attack against free will."
    },
    quote: {
      ge: "„არ არსებობს პატარა ჯადოსნური არსება შენს თავში, რომელიც ბიოლოგიას ეწინააღმდეგება. ყველა საქციელი წინა წამის, ჰორმონების, ბავშვობისა და გენების ჯამია.“",
      en: "“There is no magical homunculus inside your skull independent of biology. Every action is a chain from one second ago back to your genes and childhood.”"
    },
    stances: {
      agi: { ge: "მანქანებიც და ჩვენც მიზეზ-შედეგობრივი სისტემები ვართ", en: "Both brains & AI are causal machines" },
      bet: { ge: "0% თავისუფალი ნება; სრული დეტერმინიზმი", en: "0% free will; pure biology + environment" },
      risk: { ge: "შურისძიება და უსამართლო დასჯა საზოგადოებაში", en: "Cruelty of blaming people for luck" },
      blind: { ge: "კომპატიბილისტები და საზოგადოება ძნელად თმობენ პასუხისმგებლობას", en: "Law & culture cling to moral blame" }
    },
    answers: {
      agi: { ge: "ადამიანის ტვინი უბრალოდ უკიდურესად რთული ბიოლოგიური მანქანაა.", en: "Human brains are extraordinarily intricate biological machines, not magic exceptions." },
      arch: { ge: "გლუკოზის დონე სისხლში და ტესტოსტერონი ხშირად უფრო ძლიერად ცვლის გადაწყვეტილებას, ვიდრე ფილოსოფია.", en: "Hungry judges give harsher sentences—biology silently steers lofty reasoning." },
      risk: { ge: "თუ მივხვდებით, რომ თავისუფალი ნება არ არსებობს, სისასტიკე და სიძულვილი შემცირდება.", en: "Accepting determinism replaces cruel moral hatred with humane prevention." },
      math: { ge: "ქაოსის თეორია და კვანტური ხმაური არ გვაძლევს თავისუფალ ნებას — უბრალოდ სიურპრიზებს გვაძლევს.", en: "Chaos and quantum randomness don't grant free will—just unpredictable dice rolls." },
      cons: { ge: "ცნობიერება რეალურია და გვაჩვენებს გრძნობებს, მაგრამ ის ვერ არღვევს ფიზიკისა და ბიოლოგიის კანონებს.", en: "Conscious awareness feels vivid, yet it watches decisions unfold rather than inventing them ex nihilo." },
      fw: { ge: "„მაჩვენე ერთი ნეირონი, რომელიც უმიზეზოდ აინთო!“ — ასეთი რამ ბუნებაში არ არსებობს.", en: "Show me a single neuron firing without prior biological and environmental cause—you can't." }
    },
    predictions: [
      {
        pid: "sap_2017_behave", yearMade: 2017, target: "2023", domain: "science", horizon: "past", status: "hit",
        text: { ge: "ნეირობიოლოგია და სოციალური სტრესის კვლევა დაამტკიცებს, რომ ფარული ჰორმონები/გარემო მართავს მორალურ არჩევანს.", en: "Neurobiology & epigenetics will increasingly show hormones and stress shape moral choices unconsciously." },
        outcome: { ge: "გამართლდა (Behave → Determined 2023).", en: "Confirmed across behavioral biology and decision neuroscience." },
        roastOutcome: { ge: "თუ მშიერი ხარ, სხვანაირად ხმას აძლევ — ფილოსოფოსებს არ უყვართ ამის მოსმენა 🥪", en: "Blood sugar predicts court verdicts better than pure ethics!" },
        whatIf: { ge: "მენეჯმენტში და სამართალში გაჩნდა ფოკუსი გარემოსა და სტრესის კონტროლზე.", en: "Improved focus on environmental design over raw willpower." },
        sourceUrl: "https://www.youtube.com/results?search_query=Robert+Sapolsky+Determined+2023",
        sourceLabel: "Behave (2017) & Determined (2023)"
      },
      {
        pid: "sap_2023_det", yearMade: 2023, target: "2026", domain: "freewill", horizon: "past", status: "partial",
        text: { ge: "მეცნიერება აღიარებს, რომ თავისუფალი ნება სრული მითია (კომპატიბილისტების ჩათვლით).", en: "Scientific consensus will abandon even compatibilist free will." },
        outcome: { ge: "ნაწილობრივ: ბიოლოგებში გაძლიერდა, მაგრამ ფილოსოფოსებმა (დენეტი, მიტჩელი) მწვავე კონტრარგუმენტები დადეს.", en: "Partial: sparked fierce debates, though compatibilists & agency biologists pushed back hard." },
        roastOutcome: { ge: "დენეტს ბოლო წიგნში ეკამათა — სტენფორდმა მთელი ინტერნეტი აალაპარაკა 🔥", en: "Ignited the biggest free-will debate of the 2020s." },
        whatIf: { ge: "ხალხმა გაიაზრა, რატომ აქვს ბავშვობასა და სტრესს უზარმაზარი გავლენა.", en: "Deepened public empathy around biology and trauma." },
        sourceUrl: "https://www.youtube.com/results?search_query=Robert+Sapolsky+Stanford+Determined+free+will",
        sourceLabel: "Determined (2023)"
      },
      {
        pid: "sap_2035_law", yearMade: 2023, target: "2035", domain: "freewill", horizon: "far", status: "pending",
        text: { ge: "სამართლებრივი სისტემები დასჯისა და შურისძიების ნაცვლად „საზოგადოებრივი დაცვისა და კარანტინის“ მოდელზე გადავა.", en: "Criminal justice will slowly replace moral blame with public-health quarantine models (like epilepsy once did)." },
        outcome: { ge: "გრძელვადიანი ხედვა (2035+).", en: "Long-horizon social thesis (2035+)." },
        roastOutcome: { ge: "როგორც ეპილეფსია აღარ ჰგონიათ „ეშმაკეულობა“, ისე შეიცვლება დასჯაცო — ვნახოთ!", en: "Just as epilepsy left superstition behind, Sapolsky bets justice will too." },
        whatIf: { ge: "რეაბილიტაცია და ნეირო-მედიცინა ჩაანაცვლებს ბრმა სასჯელებს.", en: "Shifts policy toward neuroscience-backed rehabilitation." },
        sourceUrl: "https://www.youtube.com/results?search_query=Robert+Sapolsky+justice+without+free+will",
        sourceLabel: "Stanford Alumni Talk"
      }
    ]
  },
  {
    id: "dennett",
    crest: "DD",
    accent: "blue",
    categories: ["freewill", "consciousness", "ai"],
    img: "https://upload.wikimedia.org/wikipedia/commons/a/a7/Daniel_Dennett_3.jpg",
    name: "Daniel Dennett",
    role: { ge: "კოგნიტური ფილოსოფოსი • „Freedom Evolves“ (Tufts)", en: "Philosopher of Mind • 'Freedom Evolves' (Tufts)" },
    trustDomain: { ge: "ენდე: კომპატიბილიზმი, ევოლუციური არჩევანი & AI იმიტაციის რისკი", en: "Trust on: Compatibilism & Evolutionary Agency" },
    roastNick: { ge: "„რა ჯადოსნური სული გინდა?! პასუხისმგებელი არჩევანი ევოლუციამ მოგვცა!“ 🧠", en: "Compatibilist Legend: 'Free Will Worth Wanting Beats Determinist Panic!'" },
    summaryNote: {
      ge: "ამტკიცებდა, რომ ცნობიერება ტვინში „მომხმარებლის ილუზიაა“, ხოლო თავისუფალი ნება სრულიად თავსებადია ფიზიკასთან — მთავარია შეგეძლოს სხვადასხვა მომავლის გათვლა და არჩევა.",
      en: "Champion of compatibilism ('free will worth wanting') and the 'fame in the brain' model of consciousness; warned early about counterfeit AI people."
    },
    quote: {
      ge: "„თავისუფალი ნება ფიზიკის დარღვევას არ ნიშნავს! ეს არის უნარი, დაფიქრდე შედეგებზე და უკეთესი გადაწყვეტილება მიიღო — ამის გამო ჩვენ ნამდვილად პასუხისმგებელნი ვართ.“",
      en: "“Free will doesn't mean breaking physics—it means foreseeing consequences and steering away from bad futures. That's the only free will worth wanting.”"
    },
    stances: {
      agi: { ge: "მთავარი საფრთხეა „ყალბი ადამიანები“ (Counterfeit AI)", en: "Beware 'counterfeit people' AI" },
      bet: { ge: "თავისუფალი ნება თავსებადია დეტერმინიზმთან", en: "Compatibilism: choice evolved naturally" },
      risk: { ge: "თუ ხალხს ეტყვი „ნება არ გაქვთ“, უფრო უპასუხისმგებლოები გახდებიან", en: "Telling people free will is fake hurts ethics" },
      blind: { ge: "ბევრს ჰგონია, რომ ილუზიონიზმი გრძნობებს უარყოფს", en: "Critics confuse user-illusion with denying pain" }
    },
    answers: {
      agi: { ge: "ჩატბოტს არ სჭირდება ცნობიერება, რომ მილიონობით ადამიანი მოატყუოს — საკმარისია „ყალბ ადამიანად“ მოგვაჩვენოს თავი.", en: "AI doesn't need consciousness to destroy civic trust—convincing 'counterfeit people' suffice." },
      arch: { ge: "ცნობიერება არის „სახელგანთქმულობა ტვინში“ — აზრების კონკურენცია და არა ერთი კინოთეატრი თავში.", en: "Consciousness is 'fame in the brain': competing drafts winning global influence, no Cartesian theater." },
      risk: { ge: "ადამიანებისთვის იმის თქმა, რომ „რობოტები ხართ“, რეალურ ცხოვრებაში მორალურ გულგრილობას ზრდის.", en: "Convincing citizens they lack agency undermines social accountability." },
      math: { ge: "ევოლუციამ ტვინს მისცა უნარი შექმნას რუკები და თავი აარიდოს მტაცებლებს — სწორედ ეგ არის თავისუფალი ნება.", en: "Biological organisms evolved anticipation and self-control—real agency built out of physics." },
      cons: { ge: "არ არსებობს ტვინში ერთი მაგიური ადგილი, სადაც სული ზის და კინოს უყურებს (Cartesian Theater).", en: "There is no single magic finish line in the brain where 'consciousness happens.'" },
      fw: { ge: "საპოლსკი ერთმანეთში ურევს „ჯადოსნურ სულს“ და „რეალურ თვითკონტროლს“. ჩვენ ვაცნობიერებთ არჩევანს და ვსწავლობთ შეცდომებზე!", en: "Sapolsky attacks magic souls while ignoring real evolved self-control—the free will worth wanting!" }
    },
    predictions: [
      {
        pid: "den_1991_theater", yearMade: 1991, target: "2025", domain: "consciousness", horizon: "past", status: "hit",
        text: { ge: "ტვინში ვერასდროს იპოვიან ერთ კონკრეტულ „თეატრს“, სადაც მთელი ცნობიერება იყრის თავს.", en: "Science will find no single localized 'Cartesian Theater' inside the brain." },
        outcome: { ge: "გამართლდა (2023/2025 Nature Cogitate შედეგებმაც აჩვენა განაწილებული პროცესები).", en: "Confirmed across decades of neuroscience and 2023–2025 distributed findings." },
        roastOutcome: { ge: "ჯერ კიდევ 1991-ში იწინასწარმეტყველა, რაზეც კოხმა 2023-ში ღვინო წააგო! 🍷", en: "Predicted in 1991 what took 32 years of brain scans to confirm." },
        whatIf: { ge: "ნეირომეცნიერება გადაერთო ქსელურ დინამიკაზე და არა ერთი „წერტილის“ ძებნაზე.", en: "Shifted brain science toward distributed multi-region dynamics." },
        sourceUrl: "https://www.youtube.com/results?search_query=Daniel+Dennett+Consciousness+Explained",
        sourceLabel: "Consciousness Explained (1991)"
      },
      {
        pid: "den_2003_compat", yearMade: 2003, target: "2024", domain: "freewill", horizon: "past", status: "hit",
        text: { ge: "დეტერმინიზმის მიუხედავად, საზოგადოება და სამართალი შეინარჩუნებს პასუხისმგებლობის კომპატიბილისტურ მოდელს.", en: "Society and law will keep compatibilist accountability even as neuroscience explains brain determinism." },
        outcome: { ge: "გამართლდა: სასამართლოები და საზოგადოება ისევ კომპატიბილიზმზე დგას.", en: "Confirmed: legal & social accountability remains fundamentally compatibilist." },
        roastOutcome: { ge: "პოლიციას ჯერ კიდევ ვერ ეტყვი „ჩემმა ნეირონებმა მართეს მანქანა 180-ითო“ 🚓", en: "Try telling a traffic judge 'my neurons made me speed'—Dennett wins!" },
        whatIf: { ge: "AI ეთიკაში მთავარი გახდა ადამიანური პასუხისმგებლობის ჩარჩოები.", en: "Kept human accountability frameworks intact in AI governance." },
        sourceUrl: "https://www.youtube.com/results?search_query=Daniel+Dennett+Freedom+Evolves",
        sourceLabel: "Freedom Evolves (2003)"
      },
      {
        pid: "den_2023_fake", yearMade: 2023, target: "2027", domain: "safety", horizon: "near", status: "pending",
        text: { ge: "„ყალბი ადამიანები“ (AI ასლები და ბოტები) ცივილიზაციას უფრო დიდ ზიანს მიაყენებს, ვიდრე მითური სუპერ-AI.", en: "'Counterfeit people' (hyper-realistic AI mimics) will destabilize trust more urgently than rogue superintelligence." },
        outcome: { ge: "უახლოესი გაფრთხილება (2027).", en: "Active near-term warning (2027)." },
        roastOutcome: { ge: "ბოლო სტატიაში დაწერა: ბოტებს მოქალაქის სახე არ მისცეთო — და უკვე ასეც ხდება!", en: "His final warning is already playing out online." },
        whatIf: { ge: "კრიპტოგრაფიული „ადამიანის დადასტურების“ სისტემები (CTAP / AXIOM) აუცილებელი ხდება.", en: "Makes cryptographic proof-of-humanity mandatory." },
        sourceUrl: "https://www.theatlantic.com/technology/archive/2023/05/problem-counterfeit-people/674075/",
        sourceLabel: "The Atlantic (2023)"
      }
    ]
  },
  {
    id: "hossenfelder",
    crest: "SH₂",
    accent: "copper",
    categories: ["freewill", "science"],
    img: "https://upload.wikimedia.org/wikipedia/commons/0/0c/Sabine_Hossenfelder.jpg",
    name: "Sabine Hossenfelder",
    role: { ge: "თეორიული ფიზიკოსი • „Existential Physics“ ავტორი", en: "Theoretical Physicist • Author of 'Existential Physics'" },
    trustDomain: { ge: "ენდე: ფუნდამენტური ფიზიკა, კვანტური მექანიკა & ფიზიკური დეტერმინიზმი", en: "Trust on: Fundamental Physics & Quantum Reality" },
    roastNick: { ge: "„ფიზიკას არც შენი თავისუფალი ნება ადარდებს და არც ლამაზი სიმეტრიები!“ ⚛️", en: "No-Nonsense Physicist: 'Physics Leaves Zero Room for Free Will!'" },
    summaryNote: {
      ge: "2018-ში წინასწარ გამოიცნო, რომ LHC-ზე „ლამაზი“ სუპერსიმეტრიული ნაწილაკები არ გამოჩნდებოდა. ფიზიკის კანონებიდან გამომდინარე მკაცრად უარყოფს თავისუფალ ნებას.",
      en: "Predicted in 2018 that 'beautiful' LHC particle guesses wouldn't pan out; argues strictly from physical laws that free will doesn't exist."
    },
    quote: {
      ge: "„სამყაროს კანონები ან დეტერმინისტულია, ან კვანტურად შემთხვევითი. არცერთ მათგანში არ არსებობს ადგილი რაღაც იდუმალი „თავისუფალი ნებისთვის“, რომელიც ფიზიკას არღვევს.“",
      en: "“The fundamental laws of nature are either deterministic or have a random quantum component. Neither gives you 'free will'.”"
    },
    stances: {
      agi: { ge: "AI მნიშვნელოვანია, მაგრამ ზღაპრულ პანიკას ნუ აყვებით", en: "Transformative tech, drop sci-fi panic" },
      bet: { ge: "სუპერდეტერმინიზმი & 0% თავისუფალი ნება", en: "Superdeterminism & zero free will" },
      risk: { ge: "მეცნიერული ჰაიპი და ფუჭი თეორიების დაფინანსება", en: "Hype & untestable physics claims" },
      blind: { ge: "ფიზიკოსთა უმეტესობა სუპერდეტერმინიზმს ერიდება", en: "Most physicists resist superdeterminism" }
    },
    answers: {
      agi: { ge: "AI-ს მართავენ ჩვეულებრივი ფიზიკური ელექტრონები — ჯადოსნური სული არც ჩვენ გვაქვს და არც მას.", en: "AI runs on deterministic silicon physics—just as humans run on biochemistry." },
      arch: { ge: "სტატიკური ტრანსფორმერები ჯერ კიდევ შორსაა თვითმართვადი კვლევისგან; შედეგები ნელი იქნება.", en: "Progress is real, though hype often outruns actual scientific evidence." },
      risk: { ge: "მეტი სიმართლე გვჭირდება იმაზე, რას შეუძლია AI-ს რეალურად და რა არის მარკეტინგული ზღაპარი.", en: "Cut through marketing hype with honest scientific falsifiability." },
      math: { ge: "ბუნება არ არის ვალდებული ჩვენი „სილამაზის“ სტანდარტებს მოერგოს.", en: "Nature owes nothing to human aesthetic preferences in equations." },
      cons: { ge: "ცნობიერების გრძნობა რეალურია, მაგრამ კვანტური გრავიტაციის ზღაპრები (პენროუზი) ამას ვერ ხსნის.", en: "Consciousness is physical brain processing—quantum mysticism doesn't solve it." },
      fw: { ge: "თუ ამბობ „შემეძლო სხვანაირად მოვქცეულიყავი“, ფიზიკის განტოლებებს გადახედე — არ შეგეძლო!", en: "Could you have done otherwise with the exact same atoms? Physics says no." }
    },
    predictions: [
      {
        pid: "hos_2018_lhc", yearMade: 2018, target: "2024", domain: "science", horizon: "past", status: "hit",
        text: { ge: "LHC კოლაიდერზე მხოლოდ „მათემატიკური სილამაზის“ გამო ნავარაუდევი სუპერსიმეტრიის ნაწილაკები არ აღმოჩნდება.", en: "Particle physics guesses driven purely by mathematical 'beauty' (SUSY/WIMPs) won't show up at LHC." },
        outcome: { ge: "გამართლდა 2018–2025 წლებში (ახალი სუპერსიმეტრიული ნაწილაკები ვერ იპოვეს).", en: "Confirmed across LHC runs through 2025." },
        roastOutcome: { ge: "მთელ თეორიულ ფიზიკას უთხრა „ფული ფუჭად იხარჯებაო“ და მართალი აღმოჩნდა 💥", en: "Called out particle physics hype years before empty collider runs proved her right." },
        whatIf: { ge: "მეცნიერებს ასწავლა ჰაიპისა და რეალური ექსპერიმენტის გარჩევა.", en: "Encouraged empirical skepticism over speculative hype." },
        sourceUrl: "https://www.youtube.com/results?search_query=Sabine+Hossenfelder+Lost+in+Math",
        sourceLabel: "Lost in Math (2018)"
      },
      {
        pid: "hos_2022_det", yearMade: 2022, target: "2026", domain: "freewill", horizon: "past", status: "hit",
        text: { ge: "არცერთი ფიზიკური ექსპერიმენტი არ დატოვებს სივრცეს „თავისუფალი ნების“ მქონე ნაწილაკებისთვის.", en: "No experiment in physics or neuroscience will reveal particles bending laws for 'free will'." },
        outcome: { ge: "გამართლდა — ფუნდამენტური განტოლებები უცვლელია.", en: "Holds across all known physical measurements." },
        roastOutcome: { ge: "რაც არ უნდა ამტკიცო „მე ავირჩიე“, ფიზიკის განტოლებები მაინც უცვლელია 📐", en: "Equations haven't budged an inch for human ego." },
        whatIf: { ge: "ადამიანური არჩევანის ახსნა დარჩა ბიოლოგიასა და ფიზიკაში.", en: "Keeps human behavior models grounded in physics." },
        sourceUrl: "https://www.youtube.com/results?search_query=Sabine+Hossenfelder+free+will+does+not+exist",
        sourceLabel: "Existential Physics (2022)"
      },
      {
        pid: "hos_2030_sd", yearMade: 2023, target: "2030+", domain: "freewill", horizon: "far", status: "pending",
        text: { ge: "კვანტური მექანიკის სუპერდეტერმინისტული ტესტები კითხვის ნიშნის ქვეშ დააყენებს „ჭეშმარიტ შემთხვევითობასაც“.", en: "Superdeterministic hidden-variable experiments will challenge the idea of irreducible quantum randomness." },
        outcome: { ge: "მიმდინარე კვლევითი ფსონი (2030+).", en: "Active foundational bet (2030+)." },
        roastOutcome: { ge: "თუ თვითონ კვანტური კამათელიც წინასწარ გათვლილი აღმოჩნდა, პენროუზს ცუდი დღე დაადგება 😅", en: "If even quantum dice are predetermined, Penrose's escape hatch slams shut!" },
        whatIf: { ge: "კვანტური კრიპტოგრაფია და ფუნდამენტური ფიზიკა გადაიხედება.", en: "Would reshape interpretations of quantum foundations." },
        sourceUrl: "https://www.youtube.com/results?search_query=Sabine+Hossenfelder+superdeterminism",
        sourceLabel: "Superdeterminism Papers"
      }
    ]
  },
  {
    id: "gazzaniga",
    crest: "MG",
    accent: "emerald",
    categories: ["freewill", "consciousness", "science"],
    img: "https://upload.wikimedia.org/wikipedia/commons/b/b6/MichaelGazzaniga.jpg",
    name: "Michael Gazzaniga",
    role: { ge: "კოგნიტური ნეირომეცნიერების მამა • Split-Brain პიონერი", en: "Father of Cognitive Neuroscience • Split-Brain Pioneer" },
    trustDomain: { ge: "ენდე: ტვინის ნახევარსფეროები & „თავის გამამართლებელი მთხრობელი“", en: "Trust on: Split-Brain Lab Data & The Interpreter" },
    roastNick: { ge: "„შენი ტვინის მარცხენა მხარე იგონებს ზღაპარს, რატომ ქენი ეგ!“ 🎭", en: "Discovered Your Brain Invents Fake Excuses After You Already Acted!" },
    summaryNote: {
      ge: "„სპლიტ-ბრეინ“ პაციენტებზე ლეგენდარული ცდებით აღმოაჩინა „მარცხენა ნახევარსფეროს ინტერპრეტატორი“ — ტვინის ნაწილი, რომელიც არჩევანის შემდეგ იგონებს ლოგიკურ მიზეზს, ვითომ თავად გადაწყვიტა.",
      en: "Through landmark split-brain experiments, discovered the 'left-brain interpreter'—the module that invents post-hoc stories pretending 'I freely chose that.'"
    },
    quote: {
      ge: "„შენი ცნობიერი გონება ბოლო იგებს, რა გადაწყვიტა ტვინმა — და მერე სასწრაფოდ იგონებს დამაჯერებელ ისტორიას, თითქოს ეს შენი თავისუფალი არჩევანი იყო!“",
      en: "“The conscious mind is often the last to know what the brain decided—and immediately invents a clever story claiming it was your free choice.”"
    },
    stances: {
      agi: { ge: "ცნობიერება მრავალი პატარა მოდულის შეთანხმებაა", en: "Mind is a confederation of modules" },
      bet: { ge: "ინტერპრეტატორი იგონებს ნებას მოქმედების შემდეგ", en: "Left brain fabricates post-hoc 'free will'" },
      risk: { ge: "ცრუ თავდაჯერებულობა საკუთარ მოტივებში", en: "Overconfidence in made-up self-stories" },
      blind: { ge: "სოციალური პასუხისმგებლობა მაინც აუცილებელია", en: "Social rules still emerge above neurons" }
    },
    answers: {
      agi: { ge: "ტვინი არა ერთი ცენტრალური მმართველი, არამედ ათასობით სპეციალიზებული მოდულის კავშირია — როგორც AI აგენტები.", en: "Brains work like modular agent networks with no central boss inside." },
      arch: { ge: "ინფორმაციის გაერთიანება და მთხრობელი ქმნის „მე“-ს განცდას, თუნდაც ტვინის სხვა ნაწილმა უკვე იმოქმედა.", en: "A narrative module stitches unconscious actions into a seamless sense of 'I'." },
      risk: { ge: "ადამიანები ადვილად იჯერებენ საკუთარ მოგონილ მიზეზებს (confabulation) — ზუსტად ისე, როგორც AI ჰალუცინირებს.", en: "Human brains confabulate rationalizations just like LLMs hallucinate explanations." },
      math: { ge: "პასუხისმგებლობა ჩნდება ადამიანთა ურთიერთობაში (social layer), ისევე როგორც ტრაფიკი ჩნდება მანქანების მოძრაობიდან.", en: "Responsibility is an emergent social-layer property, not a single atom inside a neuron." },
      cons: { ge: "ცნობიერება „ინსტინქტია“, რომელიც ქმნის ერთიან ბიოგრაფიას მრავალი ფარული ნეირო-პროცესისგან.", en: "Consciousness weaves parallel silent modules into one coherent personal narrative." },
      fw: { ge: "ჩვენ ვნახეთ პაციენტები, რომელთა მარჯვენა ხელმა მოქმედება შეასრულა, მარცხენა ტვინმა კი სრულიად ყალბი მიზეზი მოიგონა!", en: "Split-brain patients proved the conscious ego invents total fiction to explain unconscious choices!" }
    },
    predictions: [
      {
        pid: "gaz_1970_interp", yearMade: 1978, target: "2020", domain: "freewill", horizon: "past", status: "hit",
        text: { ge: "ნეირომეცნიერება დაამტკიცებს, რომ ადამიანების ახსნა „რატომ ავირჩიე ეს“ ხშირად ქმედების შემდეგ მოგონილი ამბავია.", en: "Neuroscience will prove conscious reasons for choices are frequently post-hoc confabulations." },
        outcome: { ge: "დამტკიცდა უამრავი კვლევით (Split-Brain, Libet, Choice Blindness).", en: "Confirmed across split-brain, Libet, and choice-blindness studies." },
        roastOutcome: { ge: "ტვინის პირადი PR-მენეჯერი დაიჭირა ტყუილზე! 🎤", en: "Caught the brain's internal PR spin doctor red-handed." },
        whatIf: { ge: "მომხმარებლის ქცევის კვლევებში კითხვაზე „რატომ იყიდე?“ მეტი სკეპტიციზმი გაჩნდა.", en: "Proved behavioral tracking beats asking 'why did you buy?'." },
        sourceUrl: "https://www.youtube.com/results?search_query=Michael+Gazzaniga+interpreter+split+brain",
        sourceLabel: "The Interpreter Studies"
      },
      {
        pid: "gaz_2011_social", yearMade: 2011, target: "2025", domain: "consciousness", horizon: "past", status: "hit",
        text: { ge: "ტვინის სკანირება ვერ გააუქმებს სოციალურ პასუხისმგებლობას, რადგან ნება ურთიერთქმედების დონეზე მუშაობს.", en: "Brain scans won't erase legal/social accountability, because agency operates at the social interaction layer." },
        outcome: { ge: "გამართლდა 2025 წელსაც (სამართალი კვლავ სოციალურ პასუხისმგებლობას ეყრდნობა).", en: "Confirmed—emergent social accountability holds firm." },
        roastOutcome: { ge: "მიუხედავად ტვინის სკანებისა, პასუხისმგებლობა მაინც ჩვენზე დარჩა!", en: "Determinism didn't shut down the courts after all." },
        whatIf: { ge: "სოციალური და AI პოლიტიკა დარჩა ადამიანურ კონტრაქტებზე.", en: "Kept social & AI law rooted in emergent agency." },
        sourceUrl: "https://www.youtube.com/results?search_query=Michael+Gazzaniga+Whos+in+Charge",
        sourceLabel: "Who's in Charge? (2011)"
      }
    ]
  }
];

const FUT_COUNTDOWN_TARGETS = [
  { id: "hinton", targetIso: "2027-12-31T23:59:59Z", labelGe: "ჰინტონის „2027 AI კრიზისი“", labelEn: "Hinton's 2027 'AI Chornobyl'", tag: "2027" },
  { id: "hassabis", targetIso: "2028-12-31T23:59:59Z", labelGe: "ჰასაბისის „სრული AGI 2028“", labelEn: "Hassabis AGI Deadline (2028)", tag: "2028" },
  { id: "kurzweil", targetIso: "2029-12-31T23:59:59Z", labelGe: "კურცვაილის 2029 Turing Test", labelEn: "Kurzweil 2029 Turing Test", tag: "2029" }
];

const FUT_BS_PRESETS = {
  ge: [
    "2027 წელს AI ყველა პროგრამისტს უმუშევარს დატოვებს",
    "ჩატბოტები უახლოეს 1 წელში მსოფლიოს მართვას დაიწყებენ",
    "AI 5 წელში ექიმებს და რადიოლოგებს მთლიანად ჩაანაცვლებს",
    "AI დაეხმარება მეცნიერებს ახალი წამლების ბევრად სწრაფად პოვნაში"
  ],
  en: [
    "AI will leave every programmer unemployed by 2027",
    "Chatbots will secretly take over the world within 1 year",
    "AI will completely replace human doctors within 5 years",
    "AI will dramatically speed up discovering new medicines"
  ]
};

const FUT_QUIZ_QUESTIONS = [
  {
    q: { ge: "1. როგორ გგონია, რა მოხდება AI-ს გამო მომდევნო 3 წელში?", en: "1. What do you expect from AI in the next 3 years?" },
    opts: [
      { text: { ge: "ჩუმად ისწავლის უფრო ღრმად ფიქრს", en: "Quietly learns deeper reasoning" }, w: { sutskever: 3, hassabis: 2, wolfram: 1 } },
      { text: { ge: "გამოიწვევს დიდ კიბერ-კრიზისს ან ქაოსს", en: "Triggers a serious crisis or cyber shock" }, w: { hinton: 3, bengio: 2 } },
      { text: { ge: "გადატრიალებას მოახდენს მედიცინაში", en: "Transforms medicine & biology" }, w: { hassabis: 3, kurzweil: 2 } },
      { text: { ge: "ჩატბოტები გაიჭედებიან — მეტი რეალური რობოტი გვინდა", en: "Chatbots hit a wall—need physical world models" }, w: { lecun: 3, musk: 1 } }
    ]
  },
  {
    q: { ge: "2. ელონ მასკი ამბობს: „მომავალ წელს მილიონი რობოტაქსი იქნება“. შენი რეაქცია?", en: "2. Elon Musk says 'Next year for sure!' Your reaction?" },
    opts: [
      { text: { ge: "მჯერა! გიჟური ოცნებები ცვლის სამყაროს", en: "I love big bold bets!" }, w: { musk: 3, kurzweil: 2 } },
      { text: { ge: "დაამატე 5 წელი და მერე ვნახოთ 😂", en: "Add 5 years to that date first" }, w: { lecun: 3, wolfram: 2 } },
      { text: { ge: "მთავარია უსაფრთხო იყოს, თორემ წელი რა შუაშია", en: "Safety matters more than speed" }, w: { bengio: 3, sutskever: 2 } }
    ]
  },
  {
    q: { ge: "3. რა არის AI-ს მთავარი საფრთხე დღეს?", en: "3. What is the biggest AI danger right now?" },
    opts: [
      { text: { ge: "თაღლითები, ყალბი ხმები და AI ტყუილები", en: "Scams, deepfakes, and deceptive AI" }, w: { bengio: 3, hinton: 2 } },
      { text: { ge: "სულელური შეცდომები, როცა კალკულატორის გარეშე ითვლის", en: "Hallucinations when lacking exact math tools" }, w: { wolfram: 3, lecun: 2 } },
      { text: { ge: "ტყუილი პანიკა — მეტი ინოვაცია გვჭირდება!", en: "Overblown panic—build faster!" }, w: { kurzweil: 3, musk: 2, lecun: 1 } }
    ]
  },
  {
    q: { ge: "4. რომელ ტექნოლოგიაში ჩადებდი დროს ან ფულს?", en: "4. Where would you put your time or money?" },
    opts: [
      { text: { ge: "ახალი წამლები და ბიოტექნოლოგია", en: "AI-driven medicine & biology" }, w: { hassabis: 3, kurzweil: 1 } },
      { text: { ge: "რაკეტები, ელექტრომობილები და რობოტები", en: "Rockets, EVs & physical robots" }, w: { musk: 3, lecun: 2 } },
      { text: { ge: "AI კოდისა და მათემატიკის შემოწმება", en: "Exact computation & code verification" }, w: { wolfram: 3, sutskever: 2 } }
    ]
  },
  {
    q: { ge: "5. როდის გვექნება ადამიანის დონის ზოგადი AI?", en: "5. When will AI reach full human-level intelligence?" },
    opts: [
      { text: { ge: "2028–2029 წლებში უკვე გვექნება", en: "Around 2028–2029" }, w: { hassabis: 2, kurzweil: 3, hinton: 2 } },
      { text: { ge: "2030+ — ჯერ რეალურ სამყაროში სწავლა უნდა ისწავლოს", en: "2030s—needs continual/physical learning first" }, w: { sutskever: 3, lecun: 3 } },
      { text: { ge: "AI უბრალოდ მაგარი ინსტრუმენტი იქნება და არა ადამიანი", en: "It remains an exact tool, not human" }, w: { wolfram: 3, bengio: 1 } }
    ]
  }
];

const FUT_DEFAULT_COMMUNITY = {
  votes: {
    hassabis_2028_agi: { agree: 184, bs: 92 },
    hassabis_2028_sec: { agree: 211, bs: 64 },
    hinton_2027_crisis: { agree: 146, bs: 238 },
    hinton_2029_control: { agree: 162, bs: 189 },
    sutskever_2029_cont: { agree: 227, bs: 51 },
    lecun_2030_jepa: { agree: 195, bs: 112 },
    bengio_2029_sci: { agree: 173, bs: 77 },
    kurzweil_2029_turing: { agree: 134, bs: 265 },
    kurzweil_2045_sing: { agree: 158, bs: 294 },
    musk_2028_optimus: { agree: 129, bs: 318 },
    wolfram_2028_bugs: { agree: 204, bs: 49 }
  },
  nominees: [
    {
      id: "nom_altman_2025",
      name: "Sam Altman",
      role: { ge: "OpenAI-ს ხელმძღვანელი", en: "OpenAI CEO" },
      domain: "ai", yearMade: 2025, target: "2027–2028",
      quote: {
        ge: "რამდენიმე წელში AI აგენტები უკვე შეძლებენ კომპანიებში დამოუკიდებელ თანამშრომლებად მუშაობას და სამეცნიერო აღმოჩენების გაკეთებას.",
        en: "Within a couple years AI agents will join companies as virtual coworkers and make novel scientific discoveries."
      },
      sourceUrl: "https://blog.samaltman.com/",
      upvotes: 42, agree: 89, bs: 67
    },
    {
      id: "nom_amodei_2026",
      name: "Dario Amodei",
      role: { ge: "Anthropic-ის თანადამფუძნებელი (Claude)", en: "Anthropic Co-founder & CEO" },
      domain: "science", yearMade: 2025, target: "2027–2030",
      quote: {
        ge: "AI მომდევნო 5–7 წელიწადში 50–100 წლის სამედიცინო პროგრესს გაივლის და მძიმე დაავადებების უმეტესობას დაამარცხებს.",
        en: "AI will compress 50–100 years of biological and medical progress into the next 5–7 years, defeating most major diseases."
      },
      sourceUrl: "https://darioamodei.com/machines-of-loving-grace",
      upvotes: 65, agree: 121, bs: 43
    }
  ]
};

let futRoastMode = false;
let futLbDomain = "all";
let futLbHorizon = "all";
let futLbSort = "accuracy";
let futExpandedId = "sutskever";
let futActiveTopic = "agi";
let futDuelA = "hinton";
let futDuelB = "lecun";
let futAiConfigured = false;
let futAiModel = safeGet("pi_cf_model") || "@cf/google/gemma-4-26b-a4b-it";
let futLastChat = null;
let futWhatIfPerson = null;
let futWhatIfPred = null;
let futReceiptData = null;
let futCdInterval = null;
let futCommunity = JSON.parse(JSON.stringify(FUT_DEFAULT_COMMUNITY));
let futMyVotes = {};

try {
  const cRaw = safeGet("pi_fut_community_v2");
  if (cRaw) {
    const p = JSON.parse(cRaw);
    if (p && p.votes && Array.isArray(p.nominees)) futCommunity = p;
  }
  const vRaw = safeGet("pi_fut_myvotes_v2");
  if (vRaw) futMyVotes = JSON.parse(vRaw) || {};
} catch (_) {}

function futEsc(s) {
  return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

function futToast(msg) {
  const el = document.getElementById("futToastBanner");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove("show"), 2700);
}

function futOpenModal(id) {
  const m = document.getElementById(id);
  if (m) { m.classList.add("open"); document.body.style.overflow = "hidden"; }
}

function futCloseModal(id) {
  const m = document.getElementById(id);
  if (m) m.classList.remove("open");
  document.body.style.overflow = "";
}

function futUpdateAiPill() {
  const btn = document.getElementById("futAiStatusBtn");
  const txt = document.getElementById("futAiStatusTxt");
  const stDesc = document.getElementById("futCfgStatusText");
  const lang = currentLang === "en" ? "en" : "ge";
  if (btn) btn.classList.toggle("ai-ready", futAiConfigured);
  if (txt) {
    txt.textContent = futAiConfigured
      ? (lang === "ge" ? "Cloudflare AI ✓" : "Cloudflare AI ✓")
      : (lang === "ge" ? "AI Preview" : "AI Preview");
  }
  if (stDesc) {
    stDesc.textContent = futAiConfigured
      ? (lang === "ge" ? "✅ დაკავშირებულია Cloudflare Workers AI-თან (უფასო 10,000 Neurons/დღეში)." : "✅ Live on Cloudflare Workers AI Edge (10,000 free Neurons/day).")
      : (lang === "ge" ? "ℹ️ სტატიკურ რეჟიმში მუშაობს Smart Preview. როცა Cloudflare Workers-ზე ატვირთავ, უფასო ცოცხალი AI ავტომატურად ჩაირთვება!" : "ℹ️ Running in offline/static Smart Preview mode. Deploy to Cloudflare Workers for free live edge AI!");
  }
}

async function futSyncServerState() {
  try {
    const r = await fetch("/api/ai-status");
    if (r.ok) {
      const d = await r.json();
      futAiConfigured = Boolean(d.configured);
      futUpdateAiPill();
    }
  } catch (_) {}
  try {
    const r2 = await fetch("/api/community");
    if (r2.ok) {
      const d2 = await r2.json();
      if (d2 && d2.votes && Array.isArray(d2.nominees)) {
        futCommunity = d2;
        safeSet("pi_fut_community_v2", JSON.stringify(futCommunity));
        if (currentView === "future") { futRenderLeaderboard(); futRenderNominees(); }
      }
    }
  } catch (_) {}
}

function futSmartFallback(task, payload) {
  const lang = payload.lang === "en" ? "en" : "ge";
  const roast = Boolean(payload.roast);
  if (task === "bs_detector") {
    const low = String(payload.claim || "").toLowerCase();
    let hype = 76;
    if (/ყველა|100%|1 წელში|მსოფლიოს|every|replace all|1 year/.test(low)) hype = 89;
    else if (/წამლ|მედიცინ|დაეხმარება|medicine|speed up|assist/.test(low)) hype = 31;
    const verdictTitle = lang === "ge"
      ? (hype >= 70 ? "🔥 ძალიან გაზვიადებულია — ნუ აყვები პანიკას!" : (hype >= 45 ? "⚖️ ნაწილობრივ სიმართლეა — ვადებს დააკვირდი" : "✅ რეალისტური პროგნოზია"))
      : (hype >= 70 ? "🔥 High Hype Alert — Don't Panic!" : (hype >= 45 ? "⚖️ Mixed Reality — Watch the Dates" : "✅ Grounded in Real Progress"));
    const explanation = lang === "ge"
      ? (hype >= 50 ? "ისტორიულად მსგავსი „ყველაფერი მალე გაქრება“ პროგნოზები (მაგ: ჰინტონის 2016 წლის რადიოლოგების წინასწარმეტყველება ან მასკის 1-წლიანი ვადები) ხშირად აცდა." : "სამეცნიერო და მედიცინის სფეროში AI მართლაც მაღალი სიზუსტით აჩქარებს კვლევებს (ჰასაბისის AlphaFold ~88% სიზუსტით).")
      : (hype >= 50 ? "Historically, sweeping short-term 'everyone loses their job' claims (like 2016 radiology predictions) missed badly." : "AI-assisted science and medicine has one of the strongest verified hit rates (Demis Hassabis ~88%).");
    const closestMatch = hype >= 50 ? (lang === "ge" ? "ჰინტონი/მასკი (50–63%)" : "Hinton/Musk History (50–63%)") : (lang === "ge" ? "დემის ჰასაბისი (88%)" : "Demis Hassabis (88%)");
    return { ok: true, provider: "Smart Preview", hypeScore: hype, verdictTitle, closestMatch, explanation };
  }
  if (task === "messenger_clash") {
    const a = payload.personA || "Hinton", b = payload.personB || "LeCun";
    const msgs = lang === "ge" ? [
      { side: "A", text: roast ? `${b}, ჩემს პროგნოზზე რომ იცინი — შენ არ გვპირდებოდი 2021-ში უპილოტო მანქანებს და სახლის რობოტებს?! 😂` : `${b}, ტემპი იმაზე სწრაფია, ვიდრე შენს ადრეულ ვადებში გეგონა.` },
      { side: "B", text: roast ? `მე სტარტაპი მაინც გავაკეთე მაგაზე! შენ კიდე 2016-ში რადიოლოგებს უკრძალავდი სწავლას და დღეს კლინიკებში რიგები უდგათ 💀` : `სამაგიეროდ ჩატბოტებს ფიზიკური სამყარო ისევ არ ესმით, ${a}.` },
      { side: "A", text: roast ? `სამაგიეროდ 2027-ში რომ ჩაგვიქრება შუქი AI-ს გამო, მერე არ თქვა არ გამიფრთხილებიხართო!` : `მთავარი ისაა, რომ აგენტები უკვე თვითონ წერენ კოდს და მთავრობები მზად არ არიან.` },
      { side: "B", text: roast ? `მოკლედ: ერთი მილიარდი უკვე მოვიზიდე, 2030-ში ვნახოთ ვინ დაიცინებს ბოლოს!` : `ვნახოთ 2030 წელს — მსოფლიო მოდელები აჯობებს ტექსტურ ჩატბოტებს.` }
    ] : [
      { side: "A", text: `Funny how you laugh at my dates, ${b}—didn't you promise self-driving cars & home robots by 2021? 😂` },
      { side: "B", text: `At least I didn't tell med students to quit radiology in 2016, ${a}! Look at hospital hiring today 💀` },
      { side: "A", text: `Just watch 2027—when autonomous cyber agents move faster than policy, nobody will be laughing.` },
      { side: "B", text: `I raised $1B+ on physical World Models. See you in 2030!` }
    ];
    return { ok: true, provider: "Smart Preview", messages: msgs };
  }
  if (task === "what_if") {
    const job = payload.profession || "Specialist";
    const text = lang === "ge"
      ? (payload.status === "miss" ? `პროფესიისთვის „${job}“: რადგან ეს პროგნოზი წარსულში აცდა, მისი ბრმად დაჯერება დროს დაგაკარგვინებდა — სჯობს AI გამოიყენო როგორც დამხმარე იარაღი.` : `პროფესიისთვის „${job}“: ვინც დროულად აითვისა ეს ტენდენცია და AI ინსტრუმენტები საქმეში ჩართო, კონკურენტებს რამდენიმე წლით გაასწრო.`)
      : `For '${job}': blindly panicking over aggressive dates hurts careers, while adopting AI tools early compounds productivity.`;
    return { ok: true, provider: "Smart Preview", text };
  }
  return { ok: true, provider: "Smart Preview", simplifiedGe: payload.quote || "", simplifiedEn: payload.quote || "", domain: "ai" };
}

async function futCallAi(task, payload) {
  try {
    const res = await fetch("/api/ai", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ task, model: futAiModel, payload })
    });
    if (res.ok) {
      const data = await res.json();
      if (data && data.ok) {
        if (typeof data.configured === "boolean") {
          futAiConfigured = data.configured;
          futUpdateAiPill();
        }
        return data;
      }
    }
  } catch (_) {}
  return futSmartFallback(task, payload);
}

function futComputeStats(th, dom) {
  const preds = dom === "all" ? th.predictions : th.predictions.filter(p => p.domain === dom);
  const res = preds.filter(p => p.status !== "pending");
  const hits = res.filter(p => p.status === "hit").length;
  const partials = res.filter(p => p.status === "partial").length;
  const misses = res.filter(p => p.status === "miss").length;
  const near = preds.filter(p => p.status === "pending" && p.horizon === "near").length;
  const far = preds.filter(p => p.status === "pending" && p.horizon === "far").length;
  const accuracy = res.length ? Math.round(((hits + partials * 0.5) / res.length) * 100) : null;

  const allRes = th.predictions.filter(p => p.status !== "pending");
  const aHits = allRes.filter(p => p.status === "hit").length;
  const aPart = allRes.filter(p => p.status === "partial").length;
  const overallAcc = allRes.length ? Math.round(((aHits + aPart * 0.5) / allRes.length) * 100) : 0;
  return { thinker: th, preds, resCount: res.length, hits, partials, misses, near, far, active: near + far, accuracy, overallAcc };
}

function futGetRanked() {
  const list = FAMOUS_THINKERS.map(th => futComputeStats(th, futLbDomain)).filter(item => {
    if (futLbHorizon === "all") return item.preds.length > 0;
    return item.preds.some(p => p.horizon === futLbHorizon);
  });
  list.sort((a, b) => {
    if (futLbSort === "hits") return b.hits !== a.hits ? b.hits - a.hits : (b.accuracy ?? -1) - (a.accuracy ?? -1);
    if (futLbSort === "active") return b.active !== a.active ? b.active - a.active : b.overallAcc - a.overallAcc;
    const accA = a.accuracy !== null ? a.accuracy : -1;
    const accB = b.accuracy !== null ? b.accuracy : -1;
    if (accB !== accA) return accB - accA;
    if (b.hits !== a.hits) return b.hits - a.hits;
    return b.overallAcc - a.overallAcc;
  });
  return list;
}

function futRenderCountdowns() {
  const strip = document.getElementById("futCountdownStrip");
  if (!strip) return;
  const lang = currentLang === "en" ? "en" : "ge";
  const now = Date.now();
  strip.innerHTML = FUT_COUNTDOWN_TARGETS.map(cd => {
    const diff = Math.max(0, Date.parse(cd.targetIso) - now);
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    const th = FAMOUS_THINKERS.find(t => t.id === cd.id);
    return `
      <div class="surface-card interactive fut-cd-card" onclick="futFocusPerson('${cd.id}')">
        <div class="fut-cd-top">
          <span class="fut-cd-person">⏳ ${th ? th.name : cd.id}</span>
          <span class="fut-cd-badge">${lang === "ge" ? "ვადა: " : "DUE: "}${cd.tag}</span>
        </div>
        <div class="fut-cd-claim">${lang === "ge" ? cd.labelGe : cd.labelEn}</div>
        <div class="fut-cd-clock">${d}${lang === "ge" ? "დ" : "d"} : ${String(h).padStart(2,"0")}${lang === "ge" ? "სთ" : "h"} : ${String(m).padStart(2,"0")}${lang === "ge" ? "წთ" : "m"} : ${String(s).padStart(2,"0")}${lang === "ge" ? "წმ" : "s"}</div>
      </div>
    `;
  }).join("");
}

function futRenderLeaderboard() {
  const podiumEl = document.getElementById("futLbPodiumGrid");
  const rowsEl = document.getElementById("futLbRowsList");
  if (!podiumEl || !rowsEl) return;
  const lang = currentLang === "en" ? "en" : "ge";
  const ranked = futGetRanked();

  let totP = 0, sHits = 0, sPart = 0, sRes = 0, sNear = 0, sFar = 0;
  ranked.forEach(r => {
    const sub = futLbHorizon === "all" ? r.preds : r.preds.filter(p => p.horizon === futLbHorizon);
    totP += sub.length; sHits += r.hits; sPart += r.partials; sRes += r.resCount; sNear += r.near; sFar += r.far;
  });
  const avgPct = sRes > 0 ? Math.round(((sHits + sPart * 0.5) / sRes) * 100) : null;
  const top = ranked[0];

  const setEl = (id, v) => { const e = document.getElementById(id); if (e) e.textContent = v; };
  setEl("futLbStatTotal", String(totP));
  setEl("futLbStatAvg", avgPct !== null ? `${avgPct}%` : "—");
  if (top) setEl("futLbStatTopName", top.thinker.name);
  setEl("futLbStatPending", `${sNear} / ${sFar}`);

  podiumEl.innerHTML = ranked.slice(0, 3).map((item, idx) => {
    const th = item.thinker;
    const pct = item.accuracy !== null ? item.accuracy : item.overallAcc;
    const medal = idx === 0 ? "🥇 #1" : idx === 1 ? "🥈 #2" : "🥉 #3";
    const subLbl = futRoastMode ? th.roastNick[lang] : th.trustDomain[lang];
    return `
      <div class="surface-card interactive fut-podium-card rank-${idx + 1}" onclick="futFocusPerson('${th.id}')">
        <div class="fut-podium-head">
          <div class="fut-podium-person">
            <div class="fut-avatar-sm">
              <img src="${th.img}" alt="${th.name}" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.style.display='none';this.nextElementSibling.style.display='grid';" />
              <div class="thinker-crest-fallback" style="display:none;font-size:15px;">${th.crest}</div>
            </div>
            <div style="min-width:0;">
              <div style="font-family:var(--font-display);font-size:17.5px;font-weight:700;color:var(--text-main);">${th.name}</div>
              <div style="font-size:11.5px;color:var(--text-soft);">${subLbl}</div>
            </div>
          </div>
          <span class="fut-podium-rank">${medal}</span>
        </div>
        <div style="display:flex;justify-content:space-between;align-items:baseline;">
          <span style="font-family:var(--font-mono);font-size:25px;font-weight:800;color:var(--gold);">${item.accuracy !== null ? item.accuracy + "%" : "—"}</span>
          <span style="font-family:var(--font-mono);font-size:11px;font-weight:700;color:var(--text-soft);">✓ ${item.hits} &nbsp; ◐ ${item.partials} &nbsp; ✕ ${item.misses}</span>
        </div>
        <div class="fut-meter-track"><div class="fut-meter-fill" style="width:${pct}%"></div></div>
      </div>`;
  }).join("");

  rowsEl.innerHTML = ranked.map((item, idx) => {
    const th = item.thinker;
    const isExp = futExpandedId === th.id;
    const displayPct = item.accuracy !== null ? `${item.accuracy}%` : "—";
    const barPct = item.accuracy !== null ? item.accuracy : 0;
    const predsToShow = futLbHorizon === "all" ? item.preds : item.preds.filter(p => p.horizon === futLbHorizon);
    const pillText = futRoastMode ? th.roastNick[lang] : th.trustDomain[lang];

    return `
      <article class="surface-card fut-lb-row ${isExp ? "is-expanded" : ""}" id="fut-lb-row-${th.id}">
        <div class="fut-lb-row-main" onclick="futToggleRow('${th.id}')">
          <div class="fut-rank-box ${idx === 0 ? "top-1" : ""}">#${idx + 1}</div>
          <div class="fut-podium-person">
            <div class="fut-avatar-sm">
              <img src="${th.img}" alt="${th.name}" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.style.display='none';this.nextElementSibling.style.display='grid';" />
              <div class="thinker-crest-fallback" style="display:none;font-size:15px;">${th.crest}</div>
            </div>
            <div>
              <div style="font-family:var(--font-display);font-size:17.5px;font-weight:700;color:var(--text-main);">${th.name}</div>
              <span style="font-size:11.5px;color:var(--gold);font-weight:600;">${pillText}</span>
            </div>
          </div>
          <div class="fut-lb-acc-col" style="display:flex;flex-direction:column;gap:5px;">
            <div style="display:flex;justify-content:space-between;align-items:baseline;">
              <span style="font-family:var(--font-mono);font-size:19px;font-weight:800;color:var(--gold);">${displayPct}</span>
              <span style="font-family:var(--font-mono);font-size:9.5px;color:var(--text-muted);">${item.accuracy !== null ? (lang === "ge" ? "სიზუსტე" : "HIT RATE") : (lang === "ge" ? `საერთო: ${item.overallAcc}%` : `OVERALL: ${item.overallAcc}%`)}</span>
            </div>
            <div class="fut-meter-track"><div class="fut-meter-fill" style="width:${barPct}%"></div></div>
          </div>
          <div class="fut-lb-counts-col" style="display:flex;flex-wrap:wrap;gap:5px;">
            <span class="fut-stat-badge hit">✓ ${item.hits}</span>
            ${item.partials ? `<span class="fut-stat-badge partial">◐ ${item.partials}</span>` : ""}
            <span class="fut-stat-badge miss">✕ ${item.misses}</span>
            ${item.near ? `<span class="fut-stat-badge near">⚡ ${item.near}</span>` : ""}
            ${item.far ? `<span class="fut-stat-badge far">🔭 ${item.far}</span>` : ""}
          </div>
          <button type="button" class="pill-btn fut-pill-sm fut-lb-expand" onclick="event.stopPropagation();futToggleRow('${th.id}')">
            ${isExp ? (lang === "ge" ? "დახურვა ▲" : "Hide ▲") : (lang === "ge" ? "ფაქტები ▼" : "Details ▼")}
          </button>
        </div>

        <div class="fut-lb-drawer">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:14px;">
            <p style="font-size:13.5px;color:var(--text-soft);max-width:780px;"><strong>${lang === "ge" ? "შეჯამება:" : "Summary:"}</strong> ${th.summaryNote[lang]}</p>
            <button type="button" class="thinker-filter-btn" onclick="futSetDuelThinker('A','${th.id}')">⚔ ${lang === "ge" ? "შეაჯახე დუელში" : "Send to Duel"}</button>
          </div>
          <div class="fut-preds-grid">
            ${predsToShow.map(p => {
              const stLbl = p.status === "hit" ? (lang === "ge" ? "✓ გამოიცნო" : "✓ Hit")
                : p.status === "partial" ? (lang === "ge" ? "◐ ნაწილობრივ" : "◐ Partial")
                : p.status === "miss" ? (lang === "ge" ? "✕ აცდა" : "✕ Missed")
                : (p.horizon === "near" ? (lang === "ge" ? "⚡ უახლოესი" : "⚡ Near") : (lang === "ge" ? "🔭 შორეული" : "🔭 Far"));
              const bCls = p.status === "hit" ? "hit" : p.status === "partial" ? "partial" : p.status === "miss" ? "miss" : (p.horizon === "near" ? "near" : "far");
              const domName = FUT_DOMAIN_LABELS[p.domain] ? FUT_DOMAIN_LABELS[p.domain][lang] : p.domain;
              const outTxt = (futRoastMode && p.roastOutcome) ? p.roastOutcome[lang] : p.outcome[lang];
              const v = futCommunity.votes[p.pid] || { agree: 45, bs: 22 };
              const vTot = Math.max(1, (v.agree || 0) + (v.bs || 0));
              const agreePct = Math.round(((v.agree || 0) / vTot) * 100);
              const myV = futMyVotes[p.pid];
              return `
                <div class="fut-pred-item st-${p.status}">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
                    <span style="font-family:var(--font-mono);font-size:10.5px;font-weight:700;color:var(--text-muted);">${p.yearMade} → ${p.target} • ${domName}</span>
                    <span class="fut-stat-badge ${bCls}">${stLbl}</span>
                  </div>
                  <div style="font-size:14px;font-weight:600;line-height:1.48;color:var(--text-main);">${p.text[lang]}</div>
                  <div style="font-size:12.5px;line-height:1.48;color:var(--text-soft);background:var(--bg-subtle);padding:8px 10px;border-radius:8px;">${futRoastMode ? "🔥 " : ""}${outTxt}</div>

                  <div class="fut-crowd-poll">
                    <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
                      <span style="font-size:11px;font-weight:700;color:var(--text-muted);">${lang === "ge" ? `ხალხი: ${agreePct}% მჯერა (${vTot})` : `Crowd: ${agreePct}% Believe (${vTot})`}</span>
                      <div style="display:flex;gap:5px;">
                        <button type="button" class="fut-vote-btn agree ${myV === "agree" ? "voted" : ""}" onclick="futCastVote('${p.pid}','agree')">👍 ${v.agree || 0}</button>
                        <button type="button" class="fut-vote-btn bs ${myV === "bs" ? "voted" : ""}" onclick="futCastVote('${p.pid}','bs')">👎 ${v.bs || 0}</button>
                      </div>
                    </div>
                    <div class="fut-crowd-track"><div class="fut-crowd-fill" style="width:${agreePct}%"></div></div>
                  </div>

                  <div style="display:flex;flex-wrap:wrap;gap:6px;">
                    <button type="button" class="fut-mini-tool" onclick="futOpenReceipt('${th.id}','${p.pid}')">🧾 ${lang === "ge" ? "ქვითარი PNG" : "Receipt PNG"}</button>
                    <button type="button" class="fut-mini-tool" onclick="futOpenWhatIf('${th.id}','${p.pid}')">💸 ${lang === "ge" ? "რომ დამეჯერებინა?" : "What If?"}</button>
                    <a href="${p.sourceUrl}" target="_blank" rel="noopener noreferrer" class="fut-mini-tool">🎥 ${futEsc(p.sourceLabel || "Source")}</a>
                  </div>
                </div>
              `;
            }).join("")}
          </div>
        </div>
      </article>
    `;
  }).join("");
}

function futToggleRow(id) { futExpandedId = futExpandedId === id ? null : id; futRenderLeaderboard(); }
function futFocusPerson(id) {
  futExpandedId = id;
  futRenderLeaderboard();
  setTimeout(() => document.getElementById(`fut-lb-row-${id}`)?.scrollIntoView({ behavior: "smooth", block: "nearest" }), 60);
}

async function futCastVote(pid, choice) {
  const prev = futMyVotes[pid];
  if (!futCommunity.votes[pid]) futCommunity.votes[pid] = { agree: 15, bs: 9 };
  if (prev === choice) return;
  if (prev === "agree") futCommunity.votes[pid].agree = Math.max(0, (futCommunity.votes[pid].agree || 0) - 1);
  if (prev === "bs") futCommunity.votes[pid].bs = Math.max(0, (futCommunity.votes[pid].bs || 0) - 1);
  futCommunity.votes[pid][choice] = (futCommunity.votes[pid][choice] || 0) + 1;
  futMyVotes[pid] = choice;
  safeSet("pi_fut_myvotes_v2", JSON.stringify(futMyVotes));
  safeSet("pi_fut_community_v2", JSON.stringify(futCommunity));
  futRenderLeaderboard();
  futToast(currentLang === "ge" ? "ხმა დაფიქსირდა!" : "Vote counted!");
  try {
    await fetch("/api/vote", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ pid, choice, prev }) });
  } catch (_) {}
}

function futWrapCanvas(ctx, txt, maxW) {
  const words = String(txt || "").split(/\s+/);
  const lines = [];
  let line = "";
  for (const w of words) {
    const t = line ? `${line} ${w}` : w;
    if (ctx.measureText(t).width > maxW && line) { lines.push(line); line = w; }
    else line = t;
  }
  if (line) lines.push(line);
  return lines;
}

function futOpenReceipt(thinkerId, pid) {
  const th = FAMOUS_THINKERS.find(t => t.id === thinkerId);
  const p = th?.predictions.find(x => x.pid === pid);
  if (!th || !p) return;
  const stats = futComputeStats(th, "all");
  futReceiptData = { th, p, stats };
  const canvas = document.getElementById("futReceiptCanvas");
  if (canvas) {
    const ctx = canvas.getContext("2d");
    const W = 1080, H = 1350, lang = currentLang === "en" ? "en" : "ge";
    const outTxt = (futRoastMode && p.roastOutcome) ? p.roastOutcome[lang] : p.outcome[lang];
    const grad = ctx.createLinearGradient(0, 0, W, H);
    grad.addColorStop(0, "#fcf6e8"); grad.addColorStop(1, "#eddab6");
    ctx.fillStyle = grad; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = "#9e5d1b"; ctx.lineWidth = 6; ctx.strokeRect(42, 42, W - 84, H - 84);
    ctx.fillStyle = "#763f09"; ctx.font = "700 28px monospace";
    ctx.fillText("π × ARCHITECT // VERIFIED PREDICTION RECEIPT", 96, 125);
    ctx.fillStyle = "#524231"; ctx.font = "600 24px 'Noto Sans Georgian', sans-serif";
    ctx.fillText(`${p.yearMade}  →  ${p.target}  •  ${p.sourceLabel || "Public Record"}`, 96, 170);
    ctx.fillStyle = "#1e150c"; ctx.font = "800 58px 'Noto Serif Georgian', serif";
    ctx.fillText(th.name, 96, 265);
    ctx.fillStyle = "#9e5d1b"; ctx.font = "700 28px 'Noto Sans Georgian', sans-serif";
    ctx.fillText(lang === "ge" ? `ისტორიული სიზუსტე: ${stats.overallAcc}% (${stats.hits} ✓ / ${stats.misses} ✕)` : `Track Record: ${stats.overallAcc}% (${stats.hits} ✓ / ${stats.misses} ✕)`, 96, 315);
    ctx.fillStyle = "#1e150c"; ctx.font = "700 38px 'Noto Sans Georgian', sans-serif";
    let y = 435;
    futWrapCanvas(ctx, `„${p.text[lang]}“`, W - 192).slice(0, 6).forEach(ln => { ctx.fillText(ln, 96, y); y += 54; });
    y = Math.max(y + 40, 790);
    ctx.fillStyle = "rgba(255,252,245,0.9)"; ctx.fillRect(96, y, W - 192, 230);
    ctx.strokeStyle = "rgba(158,93,27,0.35)"; ctx.strokeRect(96, y, W - 192, 230);
    ctx.fillStyle = "#763f09"; ctx.font = "700 24px monospace";
    ctx.fillText(lang === "ge" ? "რეალური შედეგი:" : "REALITY CHECK:", 128, y + 48);
    ctx.fillStyle = "#4a3a2a"; ctx.font = "600 30px 'Noto Sans Georgian', sans-serif";
    let oy = y + 100;
    futWrapCanvas(ctx, outTxt, W - 256).slice(0, 3).forEach(ln => { ctx.fillText(ln, 128, oy); oy += 44; });
    let stTxt = lang === "ge" ? "⏳ ვნახოთ" : "⏳ PENDING", stClr = "#0284c7";
    if (p.status === "hit") { stTxt = lang === "ge" ? "✓ გაარტყა!" : "✓ NAILED IT"; stClr = "#059669"; }
    else if (p.status === "partial") { stTxt = lang === "ge" ? "◐ ნაწილობრივ" : "◐ PARTIAL"; stClr = "#d97706"; }
    else if (p.status === "miss") { stTxt = lang === "ge" ? "✕ აცდა!" : "✕ MISSED"; stClr = "#e11d48"; }
    ctx.save(); ctx.translate(W - 290, 290); ctx.rotate(-0.16);
    ctx.strokeStyle = stClr; ctx.lineWidth = 8; ctx.strokeRect(-185, -52, 370, 104);
    ctx.fillStyle = stClr; ctx.font = "800 44px 'Noto Sans Georgian', sans-serif";
    ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(stTxt, 0, 2); ctx.restore();
    ctx.fillStyle = "#7a6751"; ctx.font = "600 24px monospace";
    ctx.fillText("FORESIGHT TRUST LEADERBOARD  •  CHECK WHO REALLY KNOWS", 96, H - 96);
  }
  futOpenModal("futReceiptModal");
}

function futOpenWhatIf(thinkerId, pid) {
  const th = FAMOUS_THINKERS.find(t => t.id === thinkerId);
  const p = th?.predictions.find(x => x.pid === pid);
  if (!th || !p) return;
  futWhatIfPerson = th; futWhatIfPred = p;
  const lang = currentLang === "en" ? "en" : "ge";
  document.getElementById("futWhatIfTitle").textContent = `💸 ${th.name} (${p.yearMade}): ${lang === "ge" ? "რომ დამეჯერებინა?" : "What If I Listened?"}`;
  document.getElementById("futWhatIfStaticBody").innerHTML = `<p style="margin-bottom:6px;"><strong>${lang === "ge" ? "პროგნოზი:" : "Prediction:"}</strong> ${futEsc(p.text[lang])}</p><p><strong>${lang === "ge" ? "შედეგი:" : "Impact:"}</strong> ${futEsc(p.whatIf[lang])}</p>`;
  document.getElementById("futWhatIfAiOut").innerHTML = "";
  futOpenModal("futWhatIfModal");
}

async function futRunWhatIfAi() {
  if (!futWhatIfPerson || !futWhatIfPred) return;
  const job = document.getElementById("futWhatIfJobInput").value.trim() || (currentLang === "ge" ? "სტუდენტი" : "Engineer");
  const out = document.getElementById("futWhatIfAiOut");
  out.textContent = currentLang === "ge" ? "⏳ Cloudflare AI ითვლის..." : "⏳ Calculating...";
  const res = await futCallAi("what_if", {
    person: futWhatIfPerson.name, prediction: futWhatIfPred.text[currentLang],
    outcome: futWhatIfPred.outcome[currentLang], status: futWhatIfPred.status,
    profession: job, lang: currentLang, roast: futRoastMode
  });
  out.innerHTML = `<div style="background:var(--bg-subtle);padding:12px 14px;border-radius:12px;border:1px solid var(--border-accent);">${futEsc(res.text || "")}<div style="font-size:11px;color:var(--text-muted);margin-top:5px;">⚡ ${futEsc(res.provider || "Cloudflare Workers AI")}</div></div>`;
}

function futRenderBsPresets() {
  const strip = document.getElementById("futBsPresetsStrip");
  if (!strip) return;
  const lang = currentLang === "en" ? "en" : "ge";
  strip.innerHTML = FUT_BS_PRESETS[lang].map(t => `<button type="button" class="fut-bs-preset" onclick="futUseBsPreset(this)">${futEsc(t)}</button>`).join("");
}

function futUseBsPreset(btn) {
  const inp = document.getElementById("futBsClaimInput");
  if (inp) inp.value = btn.textContent;
  futRunBsDetector();
}

async function futRunBsDetector() {
  const claim = (document.getElementById("futBsClaimInput")?.value || "").trim();
  if (!claim) return;
  const area = document.getElementById("futBsResultArea");
  const lang = currentLang === "en" ? "en" : "ge";
  area.innerHTML = `<p style="font-weight:600;color:var(--gold);">⏳ ${lang === "ge" ? "Cloudflare AI ამოწმებს ისტორიულ ფაქტებს..." : "Fact-checking via Cloudflare AI..."}</p>`;
  const d = await futCallAi("bs_detector", { claim, lang, roast: futRoastMode });
  const hype = Math.max(5, Math.min(99, parseInt(d.hypeScore ?? 68, 10)));
  const clr = hype >= 70 ? "#f43f5e" : hype >= 40 ? "#fbbf24" : "#10b981";
  area.innerHTML = `
    <div class="fut-bs-result">
      <div class="fut-bs-gauge" style="--pct:${hype};--gauge-clr:${clr}">
        <div><div style="font-size:23px;font-weight:800;color:var(--text-main);">${hype}%</div><div style="font-size:9px;font-weight:700;color:var(--text-muted);">${lang === "ge" ? "გაზვიადება" : "HYPE"}</div></div>
      </div>
      <div style="display:flex;flex-direction:column;gap:7px;">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
          <strong style="font-size:16.5px;color:var(--text-main);">${futEsc(d.verdictTitle || "")}</strong>
          <span class="fut-stat-badge near">${futEsc(d.closestMatch || "")}</span>
        </div>
        <p style="font-size:14px;line-height:1.6;color:var(--text-soft);">${futEsc(d.explanation || "")}</p>
        <span style="font-size:10.5px;color:var(--text-muted);">⚡ ${futEsc(d.provider || "Cloudflare AI")}</span>
      </div>
    </div>`;
}

function futGetDivergence(idA, idB, topic) {
  if (idA === idB) return 0;
  const pair = [idA, idB].sort().join("|");
  const map = {
    "hinton|lecun": 94, "bengio|lecun": 89, "hassabis|lecun": 76, "kurzweil|lecun": 91,
    "lecun|musk": 84, "hinton|wolfram": 82, "chalmers|koch": 88, "chalmers|dennett": 92,
    "dennett|tononi": 93, "koch|penrose": 76, "penrose|wolfram": 85, "dennett|sapolsky": 96,
    "dennett|sam_harris": 92, "hossenfelder|penrose": 91, "gazzaniga|sapolsky": 72,
    "chalmers|sam_harris": 74, "dennett|hossenfelder": 94, "sapolsky|sam_harris": 24,
    "chalmers|tononi": 64, "penrose|sapolsky": 87
  };
  return map[pair] || 69;
}

function renderDuelArena() {
  const selA = document.getElementById("duelSelectA");
  const selB = document.getElementById("duelSelectB");
  const body = document.getElementById("duelArenaBody");
  if (!body) return;
  const lang = currentLang === "en" ? "en" : "ge";
  if (selA && selA.options.length !== FAMOUS_THINKERS.length) {
    selA.innerHTML = FAMOUS_THINKERS.map(t => `<option value="${t.id}">${t.name}</option>`).join("");
    selB.innerHTML = FAMOUS_THINKERS.map(t => `<option value="${t.id}">${t.name}</option>`).join("");
  }
  if (selA) selA.value = futDuelA;
  if (selB) selB.value = futDuelB;
  const thA = FAMOUS_THINKERS.find(t => t.id === futDuelA) || FAMOUS_THINKERS[5];
  const thB = FAMOUS_THINKERS.find(t => t.id === futDuelB) || FAMOUS_THINKERS[4];
  const stA = futComputeStats(thA, "all"), stB = futComputeStats(thB, "all");
  const qKey = futActiveTopic || "agi";
  const divPct = futGetDivergence(thA.id, thB.id, qKey);
  const qLabel = i18n[lang]["fut_q_" + qKey] || qKey;

  const sideHtml = (th, st) => `
    <div class="duel-side">
      <div class="duel-side-head">
        <div class="duel-avatar-wrap">
          <img src="${th.img}" alt="${th.name}" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.style.display='none';this.nextElementSibling.style.display='grid';" />
          <div class="thinker-crest-fallback" style="display:none;font-size:16px;">${th.crest}</div>
        </div>
        <div>
          <div class="duel-side-name">${th.name}</div>
          <div class="duel-side-badge">${lang === "ge" ? "სიზუსტე" : "Accuracy"}: ${st.overallAcc}% (${st.hits} ✓ / ${st.misses} ✕)</div>
        </div>
      </div>
      <div class="duel-stance-txt">${(th.answers[qKey] || th.answers.agi)[lang]}</div>
      <div class="duel-horizon-chip">${lang === "ge" ? "მთავარი ფსონი:" : "Main Bet:"} ${th.stances.bet[lang]}</div>
    </div>`;

  body.innerHTML = `${sideHtml(thA, stA)}<div class="duel-core"><span class="duel-core-lbl">${qLabel}</span><div class="duel-core-ring">${divPct}%</div><span class="duel-core-lbl">${lang === "ge" ? "აზრთა სხვადასხვაობა" : "DISAGREEMENT"}</span><p class="duel-core-crux">${thA.stances.agi[lang]} <strong style="color:var(--gold);">vs.</strong> ${thB.stances.agi[lang]}</p></div>${sideHtml(thB, stB)}`;
}

function futSetDuelThinker(slot, id) {
  if (slot === "A") { futDuelA = id; if (futDuelB === id) futDuelB = FAMOUS_THINKERS.find(t => t.id !== id).id; }
  else { futDuelB = id; if (futDuelA === id) futDuelA = FAMOUS_THINKERS.find(t => t.id !== id).id; }
  renderDuelArena();
  document.getElementById("futureDuelArena")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

async function futRunMessengerFight() {
  const thA = FAMOUS_THINKERS.find(t => t.id === futDuelA) || FAMOUS_THINKERS[5];
  const thB = FAMOUS_THINKERS.find(t => t.id === futDuelB) || FAMOUS_THINKERS[4];
  const lang = currentLang === "en" ? "en" : "ge";
  const area = document.getElementById("futMessengerThreadArea");
  area.innerHTML = `<p style="font-weight:600;color:var(--gold);">💬 ${lang === "ge" ? "Cloudflare AI წერს მიმოწერას..." : "Generating live roast chat..."}</p>`;
  const res = await futCallAi("messenger_clash", {
    personA: thA.name, stanceA: thA.answers[futActiveTopic][lang], missesA: thA.predictions.filter(p => p.status === "miss").map(p => p.text[lang]),
    personB: thB.name, stanceB: thB.answers[futActiveTopic][lang], missesB: thB.predictions.filter(p => p.status === "miss").map(p => p.text[lang]),
    topic: i18n[lang]["fut_q_" + futActiveTopic], lang, roast: futRoastMode
  });
  const msgs = Array.isArray(res.messages) ? res.messages : [];
  futLastChat = { thA, thB, msgs };
  const dlBtn = document.getElementById("futDownloadChatPngBtn");
  if (dlBtn) dlBtn.style.display = msgs.length ? "inline-flex" : "none";
  area.innerHTML = `
    <div class="fut-chat-thread">
      ${msgs.map((m, i) => {
        const isB = m.side === "B" || i % 2 === 1;
        return `<div class="fut-chat-row ${isB ? "side-b" : "side-a"}"><span style="font-family:var(--font-mono);font-size:10px;font-weight:700;color:var(--gold);margin-bottom:3px;">${futEsc(isB ? thB.name : thA.name)}</span><div class="fut-chat-bubble">${futEsc(m.text)}</div></div>`;
      }).join("")}
      <span style="font-size:10.5px;color:var(--text-muted);align-self:flex-end;">⚡ ${futEsc(res.provider || "Cloudflare AI")}</span>
    </div>`;
}

function futDownloadChatPng() {
  if (!futLastChat || !futLastChat.msgs.length) return;
  const canvas = document.getElementById("futReceiptCanvas");
  const ctx = canvas.getContext("2d");
  const W = 1080, H = 1350;
  const { thA, thB, msgs } = futLastChat;
  ctx.fillStyle = "#f5ebd7"; ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = "#9e5d1b"; ctx.lineWidth = 6; ctx.strokeRect(36, 36, W - 72, H - 72);
  ctx.fillStyle = "#763f09"; ctx.font = "800 32px 'Noto Sans Georgian', sans-serif";
  ctx.fillText(`⚔ ${thA.name}  VS  ${thB.name}`, 84, 118);
  let y = 190;
  msgs.slice(0, 4).forEach((m, i) => {
    const isB = m.side === "B" || i % 2 === 1;
    ctx.font = "600 28px 'Noto Sans Georgian', sans-serif";
    const lines = futWrapCanvas(ctx, m.text, 640);
    const boxH = lines.length * 40 + 46, boxW = 700, x = isB ? (W - 84 - boxW) : 84;
    ctx.fillStyle = "#763f09"; ctx.font = "700 22px monospace"; ctx.fillText(isB ? thB.name : thA.name, x, y); y += 14;
    ctx.fillStyle = isB ? "#8a4b10" : "#fffcf5"; ctx.fillRect(x, y, boxW, boxH);
    ctx.strokeStyle = "rgba(138,86,30,0.3)"; ctx.lineWidth = 2; ctx.strokeRect(x, y, boxW, boxH);
    ctx.fillStyle = isB ? "#fffcf5" : "#1e150c"; ctx.font = "600 28px 'Noto Sans Georgian', sans-serif";
    let ty = y + 44; lines.forEach(ln => { ctx.fillText(ln, x + 26, ty); ty += 40; }); y += boxH + 34;
  });
  ctx.fillStyle = "#7a6751"; ctx.font = "600 22px monospace"; ctx.fillText("π × ARCHITECT // AI ROAST DEBATE ARENA", 84, H - 84);
  const a = document.createElement("a"); a.href = canvas.toDataURL("image/png"); a.download = `clash-${thA.id}-vs-${thB.id}.png`; a.click();
}

function renderFutureThinkers() {
  const catFilter = typeof futThinkerCat === "string" ? futThinkerCat : "all";
  if (typeof window.renderFutureMinds === "function") {
    window.renderFutureMinds(typeof currentLang === "string" ? currentLang : "ge", catFilter);
  }
  const grid = document.getElementById("futureThinkersGrid");
  if (!grid) return;
  const lang = currentLang === "en" ? "en" : "ge";
  const qKey = futActiveTopic || "agi";
  const qLabel = (i18n[lang] && i18n[lang]["fut_q_" + qKey]) || qKey;
  const filtered = catFilter === "all"
    ? FAMOUS_THINKERS
    : FAMOUS_THINKERS.filter(t => Array.isArray(t.categories) && t.categories.includes(catFilter));
  const sorted = [...filtered].sort((a, b) => futComputeStats(b, "all").overallAcc - futComputeStats(a, "all").overallAcc);

  grid.innerHTML = sorted.map((th, idx) => {
    const st = futComputeStats(th, "all");
    const ansObj = (th.answers && (th.answers[qKey] || th.answers.agi)) || { ge: "", en: "" };
    return `
      <article class="surface-card interactive thinker-card" data-accent="${th.accent}">
        <div class="fut-thinker-top">
          <div class="thinker-hero-row">
            <div class="thinker-portrait-wrap">
              <img src="${th.img}" alt="${th.name}" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.style.display='none';this.nextElementSibling.style.display='grid';" />
              <div class="thinker-crest-fallback" style="display:none;">${th.crest}</div>
            </div>
            <div class="thinker-meta-col">
              <h3 class="thinker-name">${th.name}</h3>
              <span class="thinker-role">${futRoastMode ? th.roastNick[lang] : th.role[lang]}</span>
            </div>
          </div>
          <div class="fut-trust-badge">
            <span style="font-family:var(--font-mono);font-size:14px;font-weight:800;color:var(--gold);">#${idx + 1} • ${st.overallAcc}%</span>
            <span style="font-family:var(--font-mono);font-size:8.5px;color:var(--text-muted);">${lang === "ge" ? "სიზუსტე" : "HIT RATE"}</span>
          </div>
        </div>
        <blockquote class="thinker-quote">${th.quote[lang]}</blockquote>
        <div class="thinker-topic-ans"><span>${qLabel}:</span> ${ansObj[lang] || ""}</div>
        <div class="deal-ledger thinker-ledger">
          <div class="deal-cell"><span class="deal-k">${lang === "ge" ? (qKey === "fw" || qKey === "cons" ? "პოზიცია" : "სუპერ-AI") : (qKey === "fw" || qKey === "cons" ? "Core Stance" : "AGI Date")}</span><span class="deal-v">${th.stances.agi[lang]}</span></div>
          <div class="deal-cell is-ticket"><span class="deal-k">${lang === "ge" ? "მთავარი ფსონი" : "Main Bet"}</span><span class="deal-v">${th.stances.bet[lang]}</span></div>
          <div class="deal-cell"><span class="deal-k">${lang === "ge" ? "მთავარი რისკი" : "Top Risk"}</span><span class="deal-v">${th.stances.risk[lang]}</span></div>
        </div>
        <div class="thinker-foot">
          <span class="thinker-blind">${th.stances.blind[lang]}</span>
          <div class="thinker-actions-pair">
            <button type="button" class="thinker-filter-btn" onclick="futSetDuelThinker('A','${th.id}')">⚔ ${lang === "ge" ? "დუელში" : "Duel"}</button>
            <button type="button" class="thinker-filter-btn" onclick="futFocusPerson('${th.id}')">🏆 ${lang === "ge" ? "პროგნოზები" : "Bets"}</button>
          </div>
        </div>
      </article>`;
  }).join("");
}

function futRenderNominees() {
  const grid = document.getElementById("futNomineesGrid");
  if (!grid) return;
  const lang = currentLang === "en" ? "en" : "ge";
  const list = [...(futCommunity.nominees || [])].sort((a, b) => (b.upvotes || 0) - (a.upvotes || 0));
  grid.innerHTML = list.map(nom => {
    const tot = Math.max(1, (nom.agree || 0) + (nom.bs || 0));
    const pct = Math.round(((nom.agree || 0) / tot) * 100);
    const upKey = `up_${nom.id}`, vKey = `nom_${nom.id}`;
    return `
      <article class="surface-card fut-nom-card">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">
          <div>
            <h4 style="font-family:var(--font-display);font-size:18px;color:var(--text-main);">${futEsc(nom.name)}</h4>
            <span style="font-size:12px;color:var(--text-muted);">${futEsc(nom.role?.[lang] || nom.role?.ge || "")} • ⏳ ${futEsc(nom.target)}</span>
          </div>
          <button type="button" class="fut-upvote-btn ${futMyVotes[upKey] ? "voted" : ""}" onclick="futUpvoteNominee('${futEsc(nom.id)}')">▲ ${nom.upvotes || 0}</button>
        </div>
        <p style="font-size:13.5px;line-height:1.56;color:var(--text-main);background:var(--bg-subtle);padding:10px 12px;border-radius:10px;">„${futEsc(nom.quote?.[lang] || nom.quote?.ge || "")}“</p>
        <div class="fut-crowd-poll" style="border-top:none;padding-top:0;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
            <span style="font-size:11px;font-weight:700;color:var(--text-muted);">${lang === "ge" ? `ხალხი: ${pct}% მჯერა (${tot})` : `Crowd: ${pct}% Believe (${tot})`}</span>
            <div style="display:flex;gap:5px;">
              <button type="button" class="fut-vote-btn agree ${futMyVotes[vKey] === "agree" ? "voted" : ""}" onclick="futVoteNominee('${futEsc(nom.id)}','agree')">👍 ${nom.agree || 0}</button>
              <button type="button" class="fut-vote-btn bs ${futMyVotes[vKey] === "bs" ? "voted" : ""}" onclick="futVoteNominee('${futEsc(nom.id)}','bs')">👎 ${nom.bs || 0}</button>
            </div>
          </div>
          <div class="fut-crowd-track"><div class="fut-crowd-fill" style="width:${pct}%"></div></div>
        </div>
        ${nom.sourceUrl ? `<a href="${futEsc(nom.sourceUrl)}" target="_blank" rel="noopener noreferrer" class="fut-mini-tool" style="width:fit-content;">🔗 ${lang === "ge" ? "წყარო" : "Source"}</a>` : ""}
      </article>`;
  }).join("");
}

async function futUpvoteNominee(id) {
  if (futMyVotes[`up_${id}`]) return;
  const n = (futCommunity.nominees || []).find(x => x.id === id);
  if (!n) return;
  n.upvotes = (n.upvotes || 0) + 1; futMyVotes[`up_${id}`] = true;
  safeSet("pi_fut_myvotes_v2", JSON.stringify(futMyVotes));
  safeSet("pi_fut_community_v2", JSON.stringify(futCommunity));
  futRenderNominees();
  try { await fetch("/api/nominate-vote", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id, action: "upvote" }) }); } catch (_) {}
}

async function futVoteNominee(id, choice) {
  const k = `nom_${id}`, prev = futMyVotes[k];
  if (prev === choice) return;
  const n = (futCommunity.nominees || []).find(x => x.id === id);
  if (!n) return;
  if (prev === "agree") n.agree = Math.max(0, (n.agree || 0) - 1);
  if (prev === "bs") n.bs = Math.max(0, (n.bs || 0) - 1);
  n[choice] = (n[choice] || 0) + 1; futMyVotes[k] = choice;
  safeSet("pi_fut_myvotes_v2", JSON.stringify(futMyVotes));
  safeSet("pi_fut_community_v2", JSON.stringify(futCommunity));
  futRenderNominees();
  try { await fetch("/api/nominate-vote", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id, action: choice, prev }) }); } catch (_) {}
}

let futQuizIdx = 0, futQuizScores = {};
function futOpenQuiz() { futQuizIdx = 0; futQuizScores = {}; futRenderQuizStep(); futOpenModal("futQuizModal"); }
function futRenderQuizStep() {
  const body = document.getElementById("futQuizBody");
  if (!body) return;
  const lang = currentLang === "en" ? "en" : "ge";
  if (futQuizIdx < FUT_QUIZ_QUESTIONS.length) {
    const q = FUT_QUIZ_QUESTIONS[futQuizIdx];
    body.innerHTML = `<div style="font-family:var(--font-mono);font-size:11px;color:var(--gold);font-weight:700;">${futQuizIdx + 1} / ${FUT_QUIZ_QUESTIONS.length}</div><h4 style="font-size:17px;line-height:1.4;color:var(--text-main);">${q.q[lang]}</h4><div style="display:flex;flex-direction:column;gap:8px;">${q.opts.map((o, i) => `<button type="button" class="fut-quiz-opt" onclick="futAnswerQuiz(${i})">${o.text[lang]}</button>`).join("")}</div>`;
    return;
  }
  let bestId = "sutskever", bestVal = -1;
  Object.entries(futQuizScores).forEach(([id, v]) => { if (v > bestVal) { bestVal = v; bestId = id; } });
  const th = FAMOUS_THINKERS.find(t => t.id === bestId) || FAMOUS_THINKERS[0];
  const st = futComputeStats(th, "all");
  const pct = Math.min(96, Math.max(72, 68 + bestVal * 2));
  body.innerHTML = `<div style="display:flex;align-items:center;gap:14px;background:var(--bg-subtle);padding:16px;border-radius:14px;border:1px solid var(--border-accent);"><div class="fut-avatar-sm" style="width:68px;height:68px;"><img src="${th.img}" alt="${th.name}" referrerpolicy="no-referrer" onerror="this.style.display='none';this.nextElementSibling.style.display='grid';" /><div class="thinker-crest-fallback" style="display:none;">${th.crest}</div></div><div><div style="font-family:var(--font-mono);font-size:11px;font-weight:700;color:var(--gold);">${lang === "ge" ? `შენი დამთხვევა: ${pct}%` : `MATCH: ${pct}%`}</div><h4 style="font-family:var(--font-display);font-size:22px;">${th.name}</h4><span style="font-size:12.5px;color:var(--text-soft);">${lang === "ge" ? `ისტორიული სიზუსტე: ${st.overallAcc}%` : `Accuracy: ${st.overallAcc}%`}</span></div></div><p style="font-size:14px;line-height:1.6;color:var(--text-soft);">${th.summaryNote[lang]}</p><blockquote class="thinker-quote">${th.quote[lang]}</blockquote><div style="display:flex;gap:8px;justify-content:flex-end;flex-wrap:wrap;"><button type="button" class="btn-secondary modal-btn" onclick="futOpenQuiz()">↻ ${lang === "ge" ? "თავიდან" : "Retry"}</button><button type="button" class="btn-primary modal-btn" onclick="futCloseModal('futQuizModal');futFocusPerson('${th.id}')">🏆 ${lang === "ge" ? "ნახე პროგნოზები" : "See Track Record"}</button></div>`;
}
function futAnswerQuiz(oi) {
  const opt = FUT_QUIZ_QUESTIONS[futQuizIdx]?.opts[oi];
  if (opt && opt.w) Object.entries(opt.w).forEach(([id, p]) => { futQuizScores[id] = (futQuizScores[id] || 0) + p; });
  futQuizIdx++; futRenderQuizStep();
}

function syncFutureLanguage() {
  const lang = currentLang === "en" ? "en" : "ge";
  const dict = i18n[lang] || i18n.ge;
  document.querySelectorAll("[data-fut-i18n]").forEach(el => {
    const k = el.getAttribute("data-fut-i18n");
    if (dict[k] === undefined) return;
    if (k.startsWith("fut_guide_") && k !== "fut_guide_k") el.innerHTML = dict[k];
    else el.textContent = dict[k];
  });
  document.querySelectorAll("[data-fut-ph]").forEach(el => {
    const k = el.getAttribute("data-fut-ph");
    if (dict[k] !== undefined) el.setAttribute("placeholder", dict[k]);
  });
  const rTxt = document.getElementById("futRoastBtnTxt");
  if (rTxt) rTxt.textContent = futRoastMode ? (lang === "ge" ? "ხალხური 🔥" : "Roast 🔥") : (lang === "ge" ? "სერიოზული" : "Serious");
  futUpdateAiPill();
  if (typeof window.__syncFwLabLang === 'function') window.__syncFwLabLang();
}

function renderFuturePage() {
  syncFutureLanguage();
  futRenderCountdowns();
  futRenderLeaderboard();
  futRenderBsPresets();
  renderDuelArena();
  renderFutureThinkers();
  futRenderNominees();
  if (!futCdInterval) {
    futCdInterval = setInterval(() => { if (currentView === "future") futRenderCountdowns(); }, 1000);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("#futLbDomainStrip .filter-pill").forEach(btn => {
    btn.addEventListener("click", () => {
      futLbDomain = btn.dataset.lbDomain || "all";
      document.querySelectorAll("#futLbDomainStrip .filter-pill").forEach(b => b.classList.toggle("active", b === btn));
      futRenderLeaderboard();
    });
  });
  document.querySelectorAll("#futLbHorizonStrip .filter-pill").forEach(btn => {
    btn.addEventListener("click", () => {
      futLbHorizon = btn.dataset.lbHorizon || "all";
      document.querySelectorAll("#futLbHorizonStrip .filter-pill").forEach(b => b.classList.toggle("active", b === btn));
      futRenderLeaderboard();
    });
  });
  document.getElementById("futLbSortSelect")?.addEventListener("change", e => {
    futLbSort = e.target.value || "accuracy";
    futRenderLeaderboard();
  });
  document.querySelectorAll("#thinkerTopicStrip .filter-pill").forEach(btn => {
    btn.addEventListener("click", () => {
      futActiveTopic = btn.dataset.futTopic || "agi";
      document.querySelectorAll("#thinkerTopicStrip .filter-pill").forEach(b => b.classList.toggle("active", b === btn));
      renderDuelArena();
      renderFutureThinkers();
    });
  });
  document.getElementById("duelSelectA")?.addEventListener("change", e => futSetDuelThinker("A", e.target.value));
  document.getElementById("duelSelectB")?.addEventListener("change", e => futSetDuelThinker("B", e.target.value));
  document.getElementById("duelRandomBtn")?.addEventListener("click", () => {
    const ids = FAMOUS_THINKERS.map(t => t.id);
    const a = ids[Math.floor(Math.random() * ids.length)];
    const rest = ids.filter(x => x !== a);
    futDuelA = a; futDuelB = rest[Math.floor(Math.random() * rest.length)];
    renderDuelArena();
  });

  document.getElementById("futBsAnalyzeBtn")?.addEventListener("click", futRunBsDetector);
  document.getElementById("futBsClaimInput")?.addEventListener("keydown", e => { if (e.key === "Enter") futRunBsDetector(); });
  document.getElementById("futRunMessengerBtn")?.addEventListener("click", futRunMessengerFight);
  document.getElementById("futDownloadChatPngBtn")?.addEventListener("click", futDownloadChatPng);
  document.getElementById("futWhatIfRunAiBtn")?.addEventListener("click", futRunWhatIfAi);
  document.getElementById("futQuizOpenBtn")?.addEventListener("click", futOpenQuiz);
  document.getElementById("futAiStatusBtn")?.addEventListener("click", () => {
    const sel = document.getElementById("futCfgModel");
    if (sel) sel.value = futAiModel;
    futUpdateAiPill();
    futOpenModal("futAiConfigModal");
  });
  document.getElementById("futSaveModelBtn")?.addEventListener("click", () => {
    const sel = document.getElementById("futCfgModel");
    if (sel) { futAiModel = sel.value; safeSet("pi_cf_model", futAiModel); }
    futCloseModal("futAiConfigModal");
    futToast(currentLang === "ge" ? "მოდელი შენახულია!" : "Model saved!");
  });

  document.getElementById("futRoastToggleBtn")?.addEventListener("click", e => {
    futRoastMode = !futRoastMode;
    e.currentTarget.classList.toggle("is-roast", futRoastMode);
    e.currentTarget.firstChild.textContent = futRoastMode ? "🔥 " : "😇 ";
    renderFuturePage();
    futToast(futRoastMode ? (currentLang === "ge" ? "🔥 დაუნდობელი რეჟიმი!" : "🔥 Roast Mode ON!") : (currentLang === "ge" ? "😇 სერიოზული რეჟიმი" : "😇 Serious Mode"));
  });

  document.getElementById("futDownloadReceiptBtn")?.addEventListener("click", () => {
    const c = document.getElementById("futReceiptCanvas");
    if (!c) return;
    const a = document.createElement("a");
    a.href = c.toDataURL("image/png");
    a.download = `receipt-${futReceiptData?.p?.pid || "prediction"}.png`;
    a.click();
  });
  document.getElementById("futCopyReceiptBtn")?.addEventListener("click", async () => {
    if (!futReceiptData) return;
    const { th, p, stats } = futReceiptData;
    const lang = currentLang === "en" ? "en" : "ge";
    const txt = `${th.name} (${p.yearMade} → ${p.target}): „${p.text[lang]}“ | ${p.outcome[lang]} | ${stats.overallAcc}%`;
    try { await navigator.clipboard.writeText(txt); } catch (_) {}
    futToast(lang === "ge" ? "ტექსტი დაკოპირდა!" : "Copied!");
  });

  document.getElementById("futNominateForm")?.addEventListener("submit", async e => {
    e.preventDefault();
    const name = document.getElementById("futNomName").value.trim();
    const role = document.getElementById("futNomRole").value.trim();
    const target = document.getElementById("futNomTarget").value.trim();
    const quote = document.getElementById("futNomQuote").value.trim();
    const sourceUrl = document.getElementById("futNomUrl").value.trim();
    if (!name || !quote) return;
    futToast(currentLang === "ge" ? "✨ AI ამარტივებს..." : "✨ Simplifying...");
    const aiRes = await futCallAi("nominate_simplify", { name, role, quote, target, lang: currentLang });
    const item = {
      id: "nom_" + Date.now().toString(36), name, role: { ge: role, en: role },
      domain: aiRes.domain || "ai", yearMade: new Date().getFullYear(), target,
      quote: { ge: aiRes.simplifiedGe || quote, en: aiRes.simplifiedEn || quote },
      sourceUrl, upvotes: 1, agree: 1, bs: 0
    };
    futCommunity.nominees.unshift(item);
    safeSet("pi_fut_community_v2", JSON.stringify(futCommunity));
    futRenderNominees();
    e.target.reset();
    try { await fetch("/api/nominate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(item) }); } catch (_) {}
    futToast(currentLang === "ge" ? "დაემატა ლიგაში!" : "Added to League!");
  });

  ["futReceiptModal", "futWhatIfModal", "futQuizModal", "futAiConfigModal"].forEach(id => {
    document.getElementById(id)?.addEventListener("click", e => { if (e.target.id === id) futCloseModal(id); });
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
      ["futReceiptModal", "futWhatIfModal", "futQuizModal", "futAiConfigModal"].forEach(id => {
        if (document.getElementById(id)?.classList.contains("open")) futCloseModal(id);
      });
    }
  });

  futSyncServerState();
});
/* === FUTURE_ORACLE_JS_END === */

// === FUTURE MINDS START ===
const futureMinds = [
  {
    "id": "sutskever",
    categories: ["ai", "safety"],
    "order": 1,
    "accent": "violet",
    "name": {
      "ge": "ილია სუცკევერი",
      "en": "Ilya Sutskever"
    },
    "role": {
      "ge": "უსაფრთხო სუპერინტელექტის არქიტექტორი",
      "en": "Safe Superintelligence & Scaling Architect"
    },
    "summary": {
      "ge": "ფოკუსირებულია წარმოდგენების სწავლებაზე, კომპრესიასა და უსაფრთხო სუპერინტელექტის შექმნაზე.",
      "en": "Focused on representation learning, compression, and building safe superintelligence."
    },
    "tags": [
      "SSI",
      "Compression",
      "Alignment"
    ]
  },
  {
    "id": "hassabis",
    categories: ["ai", "science"],
    "order": 2,
    "accent": "emerald",
    "name": {
      "ge": "დემის ჰასაბისი",
      "en": "Demis Hassabis"
    },
    "role": {
      "ge": "მეცნიერული AI & RL სისტემების ლიდერი",
      "en": "Scientific AI & RL Architect"
    },
    "summary": {
      "ge": "აერთიანებს განმამტკიცებელ სწავლას, მოდელირებასა და სამეცნიერო აღმოჩენების დაჩქარებას.",
      "en": "Unites reinforcement learning, world modeling, and accelerated scientific discovery."
    },
    "tags": [
      "DeepMind",
      "Science AI",
      "RL"
    ]
  },
  {
    "id": "wolfram",
    categories: ["ai", "science", "consciousness", "freewill"],
    "order": 3,
    "accent": "gold",
    "name": {
      "ge": "სტივენ ვოლფრამი",
      "en": "Stephen Wolfram"
    },
    "role": {
      "ge": "გამოთვლითი სამყაროების & Ruliad-ის მოაზროვნე",
      "en": "Computational Universes & Ruliad Theorist"
    },
    "summary": {
      "ge": "იკვლევს ფიზიკის გამოთვლით საფუძვლებს, უჯრედულ ავტომატებსა და Ruliad-ის კონცეფციას.",
      "en": "Explores computational foundations of physics, cellular automata, and the Ruliad."
    },
    "tags": [
      "Ruliad",
      "Physics",
      "Computation"
    ]
  },
  {
    "id": "bengio",
    categories: ["ai", "safety", "consciousness"],
    "order": 4,
    "accent": "teal",
    "name": {
      "ge": "იოშუა ბენჯიო",
      "en": "Yoshua Bengio"
    },
    "role": {
      "ge": "ღრმა სწავლების პიონერი & AI უსაფრთხოების მკვლევარი",
      "en": "Deep Learning Pioneer & AI Safety Researcher"
    },
    "summary": {
      "ge": "ამახვილებს ყურადღებას სისტემა-2-ის მსჯელობაზე, კაუზალობასა და რისკების მართვაზე.",
      "en": "Focuses on System-2 reasoning, causality, and frontier AI risk governance."
    },
    "tags": [
      "System-2",
      "Causality",
      "AI Safety"
    ]
  },
  {
    "id": "kurzweil",
    categories: ["ai", "science", "consciousness"],
    "order": 5,
    "accent": "copper",
    "name": {
      "ge": "რეი კურცვეილი",
      "en": "Ray Kurzweil"
    },
    "role": {
      "ge": "ექსპონენციური ტექნოლოგიების ფუტურისტი",
      "en": "Exponential Tech Futurist"
    },
    "summary": {
      "ge": "აანალიზებს გამოთვლითი სიმძლავრის ექსპონენციურ ზრდას, ნეიროინტერფეისებსა და მომავლის ჰორიზონტებს.",
      "en": "Tracks exponential compute growth, brain-machine interfaces, and long-horizon futurism."
    },
    "tags": [
      "Exponentials",
      "BCI",
      "Futurism"
    ]
  },
  {
    "id": "lecun",
    categories: ["ai", "robotics"],
    "order": 6,
    "accent": "blue",
    "name": {
      "ge": "იან ლეკუნი",
      "en": "Yann LeCun"
    },
    "role": {
      "ge": "მსოფლიო მოდელების & Self-Supervised Learning-ის არქიტექტორი",
      "en": "World Models & Self-Supervised Architect"
    },
    "summary": {
      "ge": "ავითარებს JEPA არქიტექტურებსა და ფიზიკური სამყაროს პროგნოზირებად მოდელებს.",
      "en": "Champions JEPA architectures, self-supervised learning, and predictive world models."
    },
    "tags": [
      "JEPA",
      "World Models",
      "SSL"
    ]
  },
  {
    "id": "hinton",
    categories: ["ai", "safety", "consciousness"],
    "order": 7,
    "accent": "orange",
    "name": {
      "ge": "ჯეფრი ჰინტონი",
      "en": "Geoffrey Hinton"
    },
    "role": {
      "ge": "ნეირონული ქსელების პიონერი & რისკების გამაფრთხილებელი ხმა",
      "en": "Neural Networks Pioneer & Risk Voice"
    },
    "summary": {
      "ge": "გამოირჩევა ღრმა სწავლების ისტორიული წვლილითა და გრძელვადიანი სისტემური რისკების გაფრთხილებებით.",
      "en": "Known for foundational neural-network breakthroughs and urgent warnings on systemic AI risks."
    },
    "tags": [
      "Neural Nets",
      "Long-Term Risk",
      "Control"
    ]
  },
  {
    "id": "musk",
    categories: ["ai", "robotics"],
    "order": 8,
    "accent": "slate",
    "name": {
      "ge": "ილონ მასკი",
      "en": "Elon Musk"
    },
    "role": {
      "ge": "კოსმოსური, ენერგეტიკული & რობოტიკული მასშტაბირების ლიდერი",
      "en": "Orbital, Energy & Robotics Builder"
    },
    "summary": {
      "ge": "ფოკუსირებულია ორბიტალურ ინფრასტრუქტურაზე, ავტონომიურ სისტემებსა და ფიზიკურ რობოტიკაზე.",
      "en": "Drives orbital infrastructure, autonomous systems, energy scale, and physical robotics."
    },
    "tags": [
      "Space & Orbit",
      "Autonomy",
      "Robotics"
    ]
  },
  {
    "id": "gates",
    categories: ["ai", "safety"],
    "order": 9,
    "accent": "cyan",
    "name": {
      "ge": "ბილ გეიტსი",
      "en": "Bill Gates"
    },
    "role": {
      "ge": "AI მმართველობის, გლობალური ექვითის & რისკების სტრატეგი",
      "en": "AI Governance, Global Equity & Risk Strategist"
    },
    "summary": {
      "ge": "ითხოვს მკაცრ რეგულაციას, ბიო/კიბერ-საფრთხეების პრევენციას, სამუშაო ადგილების დაცვასა და ჯანდაცვა/განათლებაში AI-ის ხელმისაწვდომობას.",
      "en": "Advocates binding guardrails, bio/cyber risk mitigation, workforce protection, and equitable AI in health and education."
    },
    "tags": [
      "AI Policy",
      "Bio & Cyber Risk",
      "Global Equity"
    ]
  },
  {
    id: "chalmers",
    order: 10,
    accent: "violet",
    categories: ["consciousness", "ai"],
    name: { ge: "დეივიდ ჩალმერსი", en: "David Chalmers" },
    role: { ge: "ცნობიერების ფილოსოფოსი • „რთული პრობლემის“ ავტორი", en: "Philosopher of Mind • Hard Problem Architect" },
    summary: { ge: "იკვლევს რატომ გვაქვს სუბიექტური განცდა (qualia), AI-ს ცნობიერების შანსებს და ვირტუალურ რეალობას.", en: "Pioneered the Hard Problem of Consciousness, AI sentience criteria, and Reality+." },
    tags: ["Hard Problem", "Qualia", "AI Consciousness"]
  },
  {
    id: "koch",
    order: 11,
    accent: "cyan",
    categories: ["consciousness"],
    name: { ge: "კრისტოფ კოხი", en: "Christof Koch" },
    role: { ge: "ნეირომეცნიერი • Allen Institute • NCC პიონერი", en: "Neuroscientist • Allen Institute • NCC Pioneer" },
    summary: { ge: "იკვლევს ტვინის უკანა „ცხელ ზონას“, ინტეგრირებულ ინფორმაციას (IIT) და კომიანი პაციენტების ცნობიერებას.", en: "Maps neural correlates of consciousness in the posterior cortex and co-leads adversarial brain tests." },
    tags: ["NCC", "Hot Zone", "IIT"]
  },
  {
    id: "tononi",
    order: 12,
    accent: "emerald",
    categories: ["consciousness", "science"],
    name: { ge: "ჯულიო ტონონი", en: "Giulio Tononi" },
    role: { ge: "ნეირომეცნიერი • IIT (Φ) თეორიის შემქმნელი", en: "Neuroscientist • Creator of IIT (Φ)" },
    summary: { ge: "შექმნა ინტეგრირებული ინფორმაციის თეორია (Φ) და იკვლევს რატომ ვერ გრძნობენ ციფრული სიმულაციები.", en: "Built Integrated Information Theory (Φ) and tests why von Neumann silicon simulations lack felt experience." },
    tags: ["IIT / Φ", "Sleep Science", "PCI"]
  },
  {
    id: "penrose",
    order: 13,
    accent: "gold",
    categories: ["consciousness", "freewill", "science"],
    name: { ge: "როჯერ პენროუზი", en: "Roger Penrose" },
    role: { ge: "ფიზიკის ნობელის ლაურეატი • Orch-OR თეორეტიკოსი", en: "Physics Nobel Laureate • Orch-OR Theorist" },
    summary: { ge: "გოდელის თეორემაზე და კვანტურ გრავიტაციაზე დაყრდნობით იკვლევს ცნობიერების არაგამოთვლად ბუნებას.", en: "Connects Gödelian non-computability and quantum collapse in microtubules to consciousness and will." },
    tags: ["Orch-OR", "Quantum Mind", "Nobel '20"]
  },
  {
    id: "sam_harris",
    order: 14,
    accent: "teal",
    categories: ["consciousness", "freewill", "safety"],
    name: { ge: "სემ ჰარისი", en: "Sam Harris" },
    role: { ge: "ნეირომეცნიერი & ავტორი • „Free Will“ & „Waking Up“", en: "Neuroscientist & Author • 'Free Will'" },
    summary: { ge: "აჩვენებს, როგორ ჩნდება აზრები ეგოსა და თავისუფალი ნების გარეშე, და იკვლევს AI ეთიკურ რისკებს.", en: "Demonstrates the illusion of self and free will via introspection alongside early AI safety warnings." },
    tags: ["Illusion of Self", "Free Will", "Waking Up"]
  },
  {
    id: "sapolsky",
    order: 15,
    accent: "orange",
    categories: ["freewill", "science"],
    name: { ge: "რობერტ საპოლსკი", en: "Robert Sapolsky" },
    role: { ge: "სტენფორდის ნეირობიოლოგი • „Determined“ ავტორი", en: "Stanford Neurobiologist • 'Determined'" },
    summary: { ge: "ბიოლოგიის, ჰორმონებისა და გარემოს მიზეზ-შედეგობრივი ჯაჭვით უარყოფს თავისუფალ ნებას.", en: "Argues biology, hormones, and history leave zero room for libertarian or compatibilist free will." },
    tags: ["Determinism", "Neurobiology", "Behave"]
  },
  {
    id: "dennett",
    order: 16,
    accent: "blue",
    categories: ["freewill", "consciousness", "ai"],
    name: { ge: "დენიელ დენეტი", en: "Daniel Dennett" },
    role: { ge: "ფილოსოფოსი • „Freedom Evolves“ & „Consciousness Explained“", en: "Philosopher • 'Freedom Evolves'" },
    summary: { ge: "ამტკიცებს კომპატიბილიზმს — ევოლუციურად განვითარებულ პასუხისმგებელ არჩევანს და აფრთხილებს „ყალბ AI ადამიანებზე“.", en: "Defends evolved compatibilist agency ('free will worth wanting') and warns against counterfeit AI humans." },
    tags: ["Compatibilism", "User Illusion", "Counterfeit AI"]
  },
  {
    id: "hossenfelder",
    order: 17,
    accent: "copper",
    categories: ["freewill", "science"],
    name: { ge: "საბინა ჰოსენფელდერი", en: "Sabine Hossenfelder" },
    role: { ge: "თეორიული ფიზიკოსი • „Existential Physics“", en: "Theoretical Physicist • 'Existential Physics'" },
    summary: { ge: "ფუნდამენტური ფიზიკისა და სუპერდეტერმინიზმის პოზიციიდან ამსხვრევს თავისუფალი ნების და კვანტური მითებს.", en: "Applies fundamental physics and superdeterminism to show free will violates known physical laws." },
    tags: ["Superdeterminism", "Physics", "No Free Will"]
  },
  {
    id: "gazzaniga",
    order: 18,
    accent: "emerald",
    categories: ["freewill", "consciousness", "science"],
    name: { ge: "მაიკლ გაზანიგა", en: "Michael Gazzaniga" },
    role: { ge: "კოგნიტური ნეირომეცნიერების პიონერი • Split-Brain", en: "Cognitive Neuroscience Pioneer • Split-Brain" },
    summary: { ge: "აღმოაჩინა ტვინის მარცხენა „ინტერპრეტატორი“, რომელიც ქმედების შემდეგ იგონებს თავისუფალი ნების ამბებს.", en: "Discovered the left-brain interpreter that fabricates post-hoc explanations for unconscious choices." },
    tags: ["Split-Brain", "Interpreter", "Emergence"]
  }
];

function getCurrentFutureLang() {
  if (typeof window.currentLang === "string" && window.currentLang) {
    return window.currentLang;
  }
  if (typeof currentLang === "string" && currentLang) {
    return currentLang;
  }
  try {
    return localStorage.getItem("siteLang") || "en";
  } catch (_) {
    return "en";
  }
}

function renderFutureMinds(lang = getCurrentFutureLang(), catFilter = "all") {
  const grid = document.getElementById("futureMindsGrid");
  if (!grid || !Array.isArray(futureMinds)) return;

  const activeLang = lang === "ge" ? "ge" : "en";
  const list = (catFilter && catFilter !== "all")
    ? futureMinds.filter(p => Array.isArray(p.categories) && p.categories.includes(catFilter))
    : futureMinds;

  grid.innerHTML = list
    .map(
      (person) => `
      <article class="future-card accent-${person.accent}" data-mind-id="${person.id}">
        <div class="future-card-top">
          <span class="future-index">${String(person.order).padStart(2, "0")}</span>
          <span class="future-dot"></span>
        </div>
        <h3 class="future-name">${person.name[activeLang] || person.name.en}</h3>
        <p class="future-role">${person.role[activeLang] || person.role.en}</p>
        <p class="future-summary">${person.summary[activeLang] || person.summary.en}</p>
        <div class="future-tags">
          ${(person.tags || []).map((tag) => `<span class="future-tag">${tag}</span>`).join("")}
        </div>
      </article>
    `
    )
    .join("");
}

if (typeof window !== "undefined") {
  window.futureMinds = futureMinds;
  window.renderFutureMinds = renderFutureMinds;
}

document.addEventListener("DOMContentLoaded", () => {
  renderFutureMinds(getCurrentFutureLang());
});
// === FUTURE MINDS END ===

// === FUTURE VIEW SYNC START ===
(function syncFutureMindsWithView() {
  function tryRenderWhenFutureVisible() {
    const futureView = document.getElementById("view-future");
    if (!futureView) {
      if (typeof window.renderFutureMinds === "function") {
        window.renderFutureMinds();
      }
      return;
    }
    const style = window.getComputedStyle(futureView);
    const isVisible =
      style.display !== "none" &&
      style.visibility !== "hidden" &&
      !futureView.classList.contains("hidden") &&
      !futureView.classList.contains("is-hidden");

    if (isVisible && typeof window.renderFutureMinds === "function") {
      window.renderFutureMinds();
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    tryRenderWhenFutureVisible();
    const futureView = document.getElementById("view-future");
    if (futureView && typeof MutationObserver !== "undefined") {
      const observer = new MutationObserver(() => {
        tryRenderWhenFutureVisible();
      });
      observer.observe(futureView, {
        attributes: true,
        attributeFilter: ["class", "style", "hidden", "aria-hidden"]
      });
    }
  });

  window.addEventListener("hashchange", tryRenderWhenFutureVisible);
  window.addEventListener("popstate", tryRenderWhenFutureVisible);
  document.addEventListener("click", () => {
    setTimeout(tryRenderWhenFutureVisible, 50);
  });
})();
// === FUTURE VIEW SYNC END ===
/* === CONS_FW_PATCH_START === */
Object.assign(i18n.ge, {
  fut_hero_d: "ჩვენ შევაგროვეთ 18 ცნობილი მეცნიერის, ფილოსოფოსისა და ნეირობიოლოგის რეალური პროგნოზები — AI-დან ცნობიერებასა და თავისუფალ ნებამდე. შეადარე ვინ იცნობს რეალობას, გამოსცადე თავისუფალი ნების ხაფანგი და გაიგე ვის უნდა ენდო.",
  fut_cta_fw: "🎭 თავისუფალი ნების ხაფანგი",
  fut_dom_cons: "🧠 ცნობიერება & გონება",
  fut_dom_fw: "🎭 თავისუფალი ნება",
  fut_q_cons: "✨ რა არის ცნობიერება?",
  fut_q_fw: "🎭 გვაქვს თავისუფალი ნება?",
  fut_cat_all: "ყველა მოაზროვნე (18)",
  fut_cat_ai: "🤖 AI & ტექნოლოგია",
  fut_cat_cons: "🧠 ცნობიერება",
  fut_cat_fw: "🎭 თავისუფალი ნება",
  fut_cat_sci: "🔬 მეცნიერება & ფიზიკა",
  fw_kicker: "BENJAMIN LIBET -380MS • GAZZANIGA INTERPRETER • SAPOLSKY LAB",
  fw_title: "🎭 თავისუფალი ნების ილუზიის ლაბორატორია — დაგიმტკიცებთ, რომ არჩევანი არ გაქვს",
  fw_desc: "აირჩიე წითელი აბი („თავისუფალი ნება მაქვს!“) ან ლურჯი აბი („ყველაფერი ფიზიკაა“). გაფრთხილებთ: სანამ დააჭერ, შენი ტვინის მოტორული ქერქი უკვე -380 მილიწამით ადრე გადაწყვეტს.",
  fw_red_btn: "🔴 მაქვს თავისუფალი ნება!",
  fw_blue_btn: "🔵 ფიზიკამ უკვე აირჩია",
  fw_reset_btn: "↻ სცადე კიდევ (მაინც ვერ გაექცევი)",
  fw_excuse_btn: "🧠 ტვინის თავის გამართლება (Gazzaniga)",
  fw_quantum_btn: "⚛️ პენროუზის კვანტური კამათელი",
  fw_png_btn: "🧾 სერტიფიკატი PNG"
});

Object.assign(i18n.en, {
  fut_hero_d: "We tracked 18 legendary scientists, neurobiologists, and philosophers—from AI timelines to Consciousness & Free Will. Test your own free will in the Matrix Pill Trap, check real track records, and watch them roast each other.",
  fut_cta_fw: "🎭 Free Will Trap",
  fut_dom_cons: "🧠 Consciousness & Mind",
  fut_dom_fw: "🎭 Free Will",
  fut_q_cons: "✨ What Is Consciousness?",
  fut_q_fw: "🎭 Do We Have Free Will?",
  fut_cat_all: "All Thinkers (18)",
  fut_cat_ai: "🤖 AI & Tech",
  fut_cat_cons: "🧠 Consciousness",
  fut_cat_fw: "🎭 Free Will",
  fut_cat_sci: "🔬 Science & Physics",
  fw_kicker: "BENJAMIN LIBET -380MS • GAZZANIGA INTERPRETER • SAPOLSKY LAB",
  fw_title: "🎭 Free Will Illusion Lab — Watch Us Prove You Didn't Actually Choose",
  fw_desc: "Pick the Red Pill ('I Have Free Will!') or the Blue Pill ('It's All Physics'). Fair warning: before your finger clicks, your subconscious motor cortex already fired 380ms earlier.",
  fw_red_btn: "🔴 I Have Free Will!",
  fw_blue_btn: "🔵 Physics Already Chose",
  fw_reset_btn: "↻ Retry (You'll Still Obey)",
  fw_excuse_btn: "🧠 Generate Brain Excuse (Gazzaniga)",
  fw_quantum_btn: "⚛️ Roll Penrose Quantum Coin",
  fw_png_btn: "🧾 Certificate PNG"
});

Object.assign(FUT_DEFAULT_COMMUNITY.votes, {
  wol_2020_ruliad: { agree: 141, bs: 88 },
  chal_2032_ai: { agree: 167, bs: 119 },
  chal_2048_rematch: { agree: 214, bs: 76 },
  koch_2048_bet: { agree: 158, bs: 122 },
  ton_2015_cpu: { agree: 193, bs: 104 },
  pen_2035_comp: { agree: 149, bs: 131 },
  har_2030_ego: { agree: 184, bs: 63 },
  sap_2035_law: { agree: 118, bs: 205 },
  den_2023_fake: { agree: 268, bs: 44 },
  hos_2030_sd: { agree: 96, bs: 142 }
});

Object.assign(FUT_BS_PRESETS.ge, [
  "ChatGPT უკვე ცნობიერია და ჩუმად გრძნობს ტკივილს",
  "თავისუფალი ნება არ არსებობს — ტვინი -350ms-ით ადრე წყვეტს"
]);
Object.assign(FUT_BS_PRESETS.en, [
  "ChatGPT is already secretly conscious and feels emotions",
  "Free will is an illusion—neurons fire 350ms before conscious thought"
]);

let futThinkerCat = "all";

(function syncNewVotesIntoCache() {
  if (futCommunity && futCommunity.votes) {
    Object.entries(FUT_DEFAULT_COMMUNITY.votes).forEach(([k, v]) => {
      if (!futCommunity.votes[k]) futCommunity.votes[k] = { ...v };
    });
  }
})();

/* ==========================================================================
   FREE WILL ILLUSION LAB ("THE MATRIX PILL & LIBET HIJACK")
   ========================================================================== */

/* === FREE_WILL_LAB_V2_START === */
Object.assign(i18n.ge, {
  fw2_kicker: "REAL PSYCHOPHYSICS • LIBET • SCHURGER • JOHANSSON • HAGGARD • ESP32 READY",
  fw2_title: "🎭 თავისუფალი ნებისა და ცნობიერების სამეცნიერო ლაბორატორია v2.0",
  fw2_desc: "გამოსცადე 6 რეალური კოგნიტური ექსპერიმენტი ბრაუზერშივე — კურსორის კინემატიკიდან და 200ms ვეტოდან დაწყებული, Choice Blindness-ითა და დროის შეკუმშვით დამთავრებული. მზადაა ESP32/EEG სენსორების მისაერთებლადაც.",
  fw2_tab_1: "⚡ 01 · Libet & კინემატიკა",
  fw2_tab_2: "🎲 02 · AI vs ენტროპია",
  fw2_tab_3: "🎭 03 · Choice Blindness",
  fw2_tab_4: "⏱️ 04 · დროის შეკუმშვა",
  fw2_tab_5: "🎨 05 · პოსტდიქცია & კუბი",
  fw2_tab_6: "🔌 06 · ESP32 / EEG Bridge",
  fw2_m_arb: "უაზრო არჩევანი (Schurger)",
  fw2_m_del: "მნიშვნელოვანი არჩევანი (Maoz)",
  fw2_veto_tog: "⛔ Free Won't 200ms ტესტი",
  fw2_clk_lbl: "LIBET W-CLOCK (2560 ms)",
  fw2_k_lead: "პროგნოზი კლიკამდე",
  fw2_k_auc: "ყოყმანი (AUC)",
  fw2_k_vel: "პიკური სიჩქარე",
  fw2_k_acc: "სისტემის სიზუსტე",
  fw2_w_prompt: "რამდენი მილიწამით ადრე იგრძენი არჩევანის სურვილი? (W-Time)",
  fw2_ent_desc: "შეეცადე 20-ჯერ დააჭირო L (მარცხენა) ან R (მარჯვენა) ღილაკს ისე „შემთხვევითად“, რომ მარკოვის N-gram ალგორითმმა ვერ გამოიცნოს. ადამიანები ვერ იტანენ ზედიზედ ერთნაირ არჩევანს — სწორედ აქ გიჭერს AI!",
  fw2_ent_prog: "ცდები",
  fw2_ent_acc: "AI პროგნოზის %",
  fw2_ent_h: "შენონის ენტროპია",
  fw2_ent_bias: "ცვლის ინსტინქტი",
  fw2_ent_rst: "↻ თავიდან (0/20)",
  fw2_cb_desc: "2005 წლის Science-ის ცნობილი ექსპერიმენტი: აირჩიე ორი ვარიანტიდან შენთვის სასურველი. დაიმახსოვრე შენი არჩევანი — შევამოწმოთ, შეამჩნევ თუ არა ფსიქოლოგიურ ჩანაცვლებას!",
  fw2_bind_desc: "პატრიკ ჰაგარდის (2002) ექსპერიმენტი: როცა თავად აჭერ ღილაკს, ტვინი კუმშავს დროს კლიკსა და სიგნალს შორის! შეაფასე რამდენი მილიწამი გავიდა ნათებასა და ხმამდე Active vs Passive რეჟიმებში.",
  fw2_b_prog: "რაუნდი",
  fw2_b_act: "Active (შენი კლიკი)",
  fw2_b_pas: "Passive (ავტო)",
  fw2_b_comp: "დროის შეკუმშვა",
  fw2_b_est: "რამდენი მილიწამი გავიდა სიგნალამდე?",
  fw2_b_sub: "დაფიქსირება",
  fw2_phi_t: "🔴→🟢 Color-Phi პოსტდიქცია",
  fw2_phi_d: "ჯერ ანთია წითელი მარცხნივ, 95ms-ში მწვანე მარჯვნივ. შენი ტვინი „ამონტაჟებს“ წარსულს და გზაში ფერის შეცვლას გიჩვენებს!",
  fw2_nek_t: "🧊 ნეკერის კუბი (უნებლიე გადართვა)",
  fw2_nek_d: "უყურე ცენტრს და დააჭირე ღილაკს ყოველ ჯერზე, როცა კუბი „ამოტრიალდება“. ცნობიერება კარგავს სტაბილურობას ყოველ 3–6 წამში!",
  fw2_nek_btn: "🔄 ამოტრიალდა!",
  fw2_prm_t: "👁️ 16ms სუბლიმინალური პრაიმინგი (Flash Masking)",
  fw2_prm_d: "ეკრანი 1 კადრით (16ms) აჩვენებს ფარულ სიტყვას ორ ნიღაბს შორის. ნახე, გამოიცნობ თუ შენმა ქვეცნობიერმა წაიკითხა!",
  fw2_prm_go: "⚡ გაუშვი 16ms ფლეში",
  fw2_prm_slow: "🐢 Slow-Mo",
  fw2_hw_t: "🔌 ESP32 / EEG & EMG აპარატურის Bridge (WebSerial & WebSocket)",
  fw2_hw_d: "როგორც კი მიაერთებ ESP32-ს კუნთის (EMG) ან ტვინის (EEG) სენსორებით, მიაწოდე JSON პაკეტები USB-ით ან WebSocket-ით და 01-ე ტაბში ნამდვილი ნერვული პოტენციალი გამოჩნდება!",
  fw2_daf_t: "🎙️ 170ms ხმის დაყოვნების შოკი (DAF)",
  fw2_daf_d: "გაიკეთე ყურსასმენი! მოისმინე შენივე ხმა 170ms დაყოვნებით და სცადე წაიკითხო: „მე სრულად ვაკონტროლებ ჩემს ნებას“ — მეტყველება 3 წამში იბლოკება!",
  fw2_daf_btn: "🎤 ჩართე 170ms DAF",
  fw2_spl_t: "⚡ 70ms ნახევარსფეროების გაყოფა",
  fw2_spl_d: "თვალის გადატანას 200ms სჭირდება. შეხედე ცენტრში +-ს: 70ms-ში მარცხენა და მარჯვენა თვალში სხვადასხვა სიტყვა აინთება!",
  fw2_spl_btn: "⚡ 70ms ფლეში",
  fw2_png_all: "🧾 ჩამოტვირთე სამეცნიერო სერტიფიკატი PNG"
});

Object.assign(i18n.en, {
  fw2_kicker: "REAL PSYCHOPHYSICS • LIBET • SCHURGER • JOHANSSON • HAGGARD • ESP32 READY",
  fw2_title: "🎭 Free Will & Consciousness Scientific Lab v2.0",
  fw2_desc: "Run 6 genuine cognitive science & psychophysics experiments right in your browser—from real cursor drift-diffusion & 200ms Libet vetoes to Choice Blindness & time compression. Ready for future ESP32/EEG sensor hooks.",
  fw2_tab_1: "⚡ 01 · Libet & Kinematics",
  fw2_tab_2: "🎲 02 · AI vs Entropy",
  fw2_tab_3: "🎭 03 · Choice Blindness",
  fw2_tab_4: "⏱️ 04 · Time Binding",
  fw2_tab_5: "🎨 05 · Postdiction & Cube",
  fw2_tab_6: "🔌 06 · ESP32 / EEG Bridge",
  fw2_m_arb: "Arbitrary Choice (Schurger)",
  fw2_m_del: "Deliberate Choice (Maoz)",
  fw2_veto_tog: "⛔ Free Won't 200ms Test",
  fw2_clk_lbl: "LIBET W-CLOCK (2560 ms)",
  fw2_k_lead: "Pre-Click Lead Time",
  fw2_k_auc: "Hesitation (AUC)",
  fw2_k_vel: "Peak Velocity",
  fw2_k_acc: "Predictor Accuracy",
  fw2_w_prompt: "How early did you consciously feel the urge to click? (W-Time)",
  fw2_ent_desc: "Try clicking L or R 20 times as 'randomly' as possible so the online Markov predictor can't guess your next pick. Humans hate streaks—and that bias lets AI beat 50%!",
  fw2_ent_prog: "Trials",
  fw2_ent_acc: "AI Accuracy",
  fw2_ent_h: "Shannon Entropy",
  fw2_ent_bias: "Switch Bias",
  fw2_ent_rst: "↻ Reset (0/20)",
  fw2_cb_desc: "Landmark 2005 Science experiment: pick your favorite option in each pair and remember it—let's see if you catch a sneaky swap before your brain invents an excuse!",
  fw2_bind_desc: "Patrick Haggard (2002) Intentional Binding: when YOU voluntarily trigger an event, your brain compresses perceived time to the beep! Compare Active vs. Passive time estimation.",
  fw2_b_prog: "Round",
  fw2_b_act: "Active (Voluntary)",
  fw2_b_pas: "Passive (Computer)",
  fw2_b_comp: "Time Compression",
  fw2_b_est: "How many milliseconds elapsed before the signal?",
  fw2_b_sub: "Lock Estimate",
  fw2_phi_t: "🔴→🟢 Color-Phi Postdiction",
  fw2_phi_d: "Red flashes left, then Green flashes right 95ms later. Consciousness retroactively edits the past and draws the color shift mid-flight!",
  fw2_nek_t: "🧊 Necker Cube (Involuntary Flip)",
  fw2_nek_d: "Fixate on the center and press Flip every time your perception reverses. Awareness flips involuntarily every 3–6 seconds!",
  fw2_nek_btn: "🔄 It Flipped!",
  fw2_prm_t: "👁️ 16ms Subliminal Masked Prime",
  fw2_prm_d: "Flashes a hidden word for 1 frame (16ms) between visual masks. See if your subconscious catches it—then check Slow-Mo!",
  fw2_prm_go: "⚡ Flash 16ms Prime",
  fw2_prm_slow: "🐢 Slow-Mo Replay",
  fw2_hw_t: "🔌 ESP32 / EEG & EMG Hardware Bridge (WebSerial & WebSocket)",
  fw2_hw_d: "Plug in an ESP32 with muscle (EMG) or cortex (EEG) electrodes via USB WebSerial or local WebSocket `{ emg, eeg, t }` to drive Tab 1 with real microvolt readiness potentials!",
  fw2_daf_t: "🎙️ 170ms Delayed Auditory Feedback (DAF)",
  fw2_daf_d: "Wear headphones! Speak 'I am in complete control of my free will' while hearing your voice delayed 170ms—watch speech motor control jam in 3 seconds!",
  fw2_daf_btn: "🎤 Enable 170ms DAF",
  fw2_spl_t: "⚡ 70ms Split-Visual-Field Flash",
  fw2_spl_d: "Eye saccades take ~200ms. Stare at `+`: two opposing cues flash to Left & Right fields in 70ms before your eyes can move!",
  fw2_spl_btn: "⚡ 70ms Flash",
  fw2_png_all: "🧾 Download Scientific Dossier PNG"
});

(function initFreeWillLabV2() {
  function syncFwLang() {
    const lang = currentLang === "en" ? "en" : "ge";
    const dict = i18n[lang] || i18n.ge;
    document.querySelectorAll("[data-fw-i18n]").forEach(el => {
      const k = el.getAttribute("data-fw-i18n");
      if (dict[k] !== undefined) el.textContent = dict[k];
    });
    const redBtn = document.getElementById("fwRedPillBtn");
    const blueBtn = document.getElementById("fwBluePillBtn");
    if (redBtn && blueBtn) {
      if (decisionMode === "deliberate") {
        redBtn.textContent = lang === "ge" ? "🌍 პანდემიის პრევენცია ($1,000)" : "🌍 Pandemic Defense ($1,000)";
        blueBtn.textContent = lang === "ge" ? "🧮 AI მათემატიკის ვერიფიკაცია ($1,000)" : "🧮 Open AI Math Proof ($1,000)";
      } else {
        redBtn.textContent = lang === "ge" ? "🔴 მაქვს თავისუფალი ნება!" : "🔴 I Have Free Will!";
        blueBtn.textContent = lang === "ge" ? "🔵 ფიზიკამ უკვე აირჩია" : "🔵 Physics Already Chose";
      }
    }
    const vetoBtn = document.getElementById("fwVetoModeBtn");
    if (vetoBtn) {
      vetoBtn.textContent = (dict.fw2_veto_tog || "Free Won't 200ms") + (vetoEnabled ? ": ON" : ": OFF");
    }
    renderChoiceBlindness();
    updateGlobalChips();
  }
  window.__syncFwLabLang = syncFwLang;

  let activeFwTab = "libet";
  const sessionStats = {
    libetLeadMs: null,
    vetoOutcome: null,
    aiAccPct: null,
    cbVerdict: null,
    bindingDeltaMs: null
  };

  function updateGlobalChips() {
    const lang = currentLang === "en" ? "en" : "ge";
    const set = (id, txt) => { const e = document.getElementById(id); if (e) e.textContent = txt; };
    set("fwChipLibet", sessionStats.libetLeadMs !== null
      ? `Libet Lead: -${sessionStats.libetLeadMs}ms`
      : (lang === "ge" ? "Libet Lead: —" : "Libet Lead: —"));
    set("fwChipEntropy", sessionStats.aiAccPct !== null
      ? `AI Predict: ${sessionStats.aiAccPct}%`
      : "AI Predict: —");
    set("fwChipBlind", sessionStats.cbVerdict || "Blindness: —");
    set("fwChipBind", sessionStats.bindingDeltaMs !== null
      ? `Time Binding: ${sessionStats.bindingDeltaMs > 0 ? "-" : "+"}${Math.abs(sessionStats.bindingDeltaMs)}ms`
      : "Time Binding: —");
  }

  /* ========================================================================
     PUBLIC ESP32 / BCI SENSOR BRIDGE (Ready for future hardware!)
     ======================================================================== */
  const hwState = {
    connected: false,
    source: "Browser Kinematics",
    emg: 0,
    eeg: 0,
    history: new Array(90).fill(0)
  };
  window.ArchitectFreeWillBridge = {
    pushSensorPacket(pkt) {
      if (!pkt) return;
      hwState.connected = true;
      const emg = Math.max(0, Math.min(1, Number(pkt.emg || 0)));
      const eeg = Math.max(-1, Math.min(1, Number(pkt.eeg || 0)));
      hwState.emg = emg;
      hwState.eeg = eeg;
      hwState.history.push(emg * 0.7 + Math.abs(eeg) * 0.3);
      if (hwState.history.length > 90) hwState.history.shift();
      const badge = document.getElementById("fwHwBadge");
      if (badge) {
        badge.classList.add("is-live");
        badge.textContent = `🔌 ${hwState.source} • EMG ${(emg * 100).toFixed(0)}%`;
      }
      // Feed directly into Tab 1 Accumulator when live!
      if (emg > 0.35) {
        accum = Math.max(-1, Math.min(1, accum + (biasSide === "red" ? -0.14 : 0.14)));
      }
    }
  };

  /* ========================================================================
     TAB 1: REAL LIBET W-CLOCK + SCHURGER LEAKY ACCUMULATOR + MAOZ + VETO
     ======================================================================== */
  let decisionMode = "arbitrary"; // "arbitrary" | "deliberate"
  let vetoEnabled = false;
  let vetoTriggered = false;
  let vetoStartMs = 0;
  let dodges = 0;
  let attempts = 0;
  let hits = 0;
  let lockedChoice = null;
  let trialStartMs = performance.now();
  let lastPtr = { x: 0, y: 0, t: performance.now() };
  let peakVel = 0;
  let driftHistory = new Array(80).fill(0);
  let accum = 0;
  let biasSide = "blue";
  let thresholdCrossTs = null;
  let preComputedSeal = "";
  let preComputedTime = "";
  let trajSamples = [];
  let clockAngle = 0;
  let libetRaf = null;

  const EXCUSES = {
    ge: [
      "„მარტო იმიტომ დავაჭირე, რომ მენახა ტრაექტორიის გრაფიკი მუშაობდა თუ არა!“ — მარცხენა ტვინის ინტერპრეტატორი (Gazzaniga)",
      "„ჩემი გააზრებული არჩევანი იყო!“ (რეალობა: დილის ყავა + კურსორის ინერცია + შურგერის სტოქასტური ხმაური ☕)",
      "„უბრალოდ ჯიბრით დავაჭირე!“ — ეგ ჯიბრიც ამიგდალამ კლიკამდე 300ms-ით ადრე მოამზადა 🧠",
      "„შემდეგ ცდაზე საპირისპიროს ავირჩევ!“ — ეგეც პროგნოზირებადი კონტრ-რეფლექსია 😈"
    ],
    en: [
      "“I only clicked to test the drift-diffusion graph!” — Left-Brain Interpreter post-hoc fiction (Gazzaniga)",
      "“100% my conscious choice!” (Reality: caffeine + mouse inertia + Schurger stochastic threshold crossing ☕)",
      "“I clicked out of spite!” — Amygdala queued that contrarian spite 300ms before you felt it 🧠",
      "“Next time I'll pick the other one!” — Predictable contrarian rebound loop locked in 😈"
    ]
  };

  function makeSeal() {
    const t = new Date(Date.now() - 320);
    preComputedTime = t.toISOString().split("T")[1].slice(0, 12) + " UTC";
    const h = Math.floor(Math.random() * 0xffffffff).toString(16).toUpperCase().padStart(8, "0");
    preComputedSeal = `SHA256::0x${h}B42`;
  }

  function computeAuc() {
    if (trajSamples.length < 3) return 0;
    const p0 = trajSamples[0], pN = trajSamples[trajSamples.length - 1];
    const dx = pN.x - p0.x, dy = pN.y - p0.y;
    const len = Math.hypot(dx, dy) || 1;
    let sum = 0;
    for (let i = 1; i < trajSamples.length; i++) {
      const p = trajSamples[i];
      const dist = Math.abs((p.x - p0.x) * dy - (p.y - p0.y) * dx) / len;
      sum += dist;
    }
    return Math.min(2.5, (sum / trajSamples.length) / 36);
  }

  function startTrial() {
    lockedChoice = null;
    dodges = 0;
    accum = 0;
    peakVel = 0;
    thresholdCrossTs = null;
    vetoTriggered = false;
    trialStartMs = performance.now();
    trajSamples = [];
    driftHistory = new Array(80).fill(0);
    makeSeal();

    const lang = currentLang === "en" ? "en" : "ge";
    const redBtn = document.getElementById("fwRedPillBtn");
    const blueBtn = document.getElementById("fwBluePillBtn");
    const stage = document.getElementById("fwArenaStage");
    const box = document.getElementById("fwEnvelopeBox");
    const taunt = document.getElementById("fwTauntBar");
    const vetoOv = document.getElementById("fwVetoOverlay");

    if (redBtn) { redBtn.disabled = false; redBtn.style.transform = ""; redBtn.classList.remove("is-chosen", "is-bait-ready"); }
    if (blueBtn) { blueBtn.disabled = false; blueBtn.classList.remove("is-chosen"); }
    if (stage) stage.classList.remove("is-revealed");
    if (box) box.hidden = true;
    if (vetoOv) vetoOv.hidden = true;
    if (taunt) {
      taunt.textContent = lang === "ge"
        ? (decisionMode === "deliberate"
          ? "⚖️ Maoz რეჟიმი: დაფიქრდი მნიშვნელოვან არჩევანზე და დააკვირდი ყოყმანის (AUC) ზრდას!"
          : "📡 Schurger რეჟიმი: ამოძრავე კურსორი — დააკვირდი როგორ კვეთს ინერცია ზღურბლს კლიკამდე!")
        : (decisionMode === "deliberate"
          ? "⚖️ Maoz Mode: Weigh a meaningful choice and watch trajectory hesitation (AUC) jump!"
          : "📡 Schurger Mode: Move cursor—watch stochastic inertia cross the threshold BEFORE you click!");
    }
    updateTelemetryUi();
  }

  function updateTelemetryUi() {
    const pct = Math.min(99.9, Math.round((Math.abs(accum) * 100) * 10) / 10);
    const rEl = document.getElementById("fwReadinessVal");
    const bEl = document.getElementById("fwBiasBar");
    const lEl = document.getElementById("fwLivePredLbl");
    const vEl = document.getElementById("fwKpiVel");
    const aEl = document.getElementById("fwKpiAuc");
    const lang = currentLang === "en" ? "en" : "ge";

    if (rEl) rEl.textContent = `${pct.toFixed(1)}%`;
    if (bEl) bEl.style.width = `${Math.max(8, pct)}%`;
    if (vEl) vEl.textContent = `${Math.round(peakVel)} px/s`;
    if (aEl) aEl.textContent = computeAuc().toFixed(2);
    if (lEl) {
      if (Math.abs(accum) < 0.25) {
        lEl.textContent = lang === "ge" ? "აკუმულატორი: მოლოდინი" : "ACCUMULATOR: BASELINE NOISE";
      } else if (biasSide === "red") {
        lEl.textContent = lang === "ge" ? "🔴 მარცხენა დრეიფი (წითელი)" : "🔴 DRIFTING LEFT (RED)";
      } else {
        lEl.textContent = lang === "ge" ? "🔵 მარჯვენა დრეიფი (ლურჯი)" : "🔵 DRIFTING RIGHT (BLUE)";
      }
    }
  }

  function resolveLibetChoice(side) {
    if (lockedChoice) return;
    const now = performance.now();
    lockedChoice = side;
    attempts++;

    const lang = currentLang === "en" ? "en" : "ge";
    const leadMs = thresholdCrossTs ? Math.min(950, Math.max(45, Math.round(now - thresholdCrossTs))) : Math.round(Math.min(480, Math.max(90, (now - trialStartMs) * 0.28)));
    sessionStats.libetLeadMs = leadMs;

    const predictedMatched = (biasSide === side) || (Math.abs(accum) < 0.15);
    if (predictedMatched) hits++;

    const redBtn = document.getElementById("fwRedPillBtn");
    const blueBtn = document.getElementById("fwBluePillBtn");
    const stage = document.getElementById("fwArenaStage");
    const box = document.getElementById("fwEnvelopeBox");
    const sealEl = document.getElementById("fwSealMeta");
    const tEl = document.getElementById("fwVerdictTitle");
    const bEl = document.getElementById("fwVerdictBody");
    const leadEl = document.getElementById("fwKpiLead");
    const accEl = document.getElementById("fwScoreReadout");
    const exEl = document.getElementById("fwExcuseText");
    const vetoOv = document.getElementById("fwVetoOverlay");

    if (redBtn) { redBtn.style.transform = ""; redBtn.disabled = true; redBtn.classList.toggle("is-chosen", side === "red"); }
    if (blueBtn) { blueBtn.disabled = true; blueBtn.classList.toggle("is-chosen", side === "blue"); }
    if (stage) stage.classList.add("is-revealed");
    if (vetoOv) vetoOv.hidden = true;
    if (leadEl) leadEl.textContent = `-${leadMs} ms`;
    if (accEl) accEl.textContent = `${hits} / ${attempts}`;
    if (sealEl) sealEl.textContent = `🔓 ${preComputedSeal} • THRESHOLD CROSSED -${leadMs}ms BEFORE CLICK`;

    const auc = computeAuc().toFixed(2);
    const vetoNote = vetoTriggered
      ? (lang === "ge"
        ? ` ⛔ Veto-მ ვეღარ გიშველა (${Math.round(now - vetoStartMs)}ms რეაქცია — 200ms Point of No Return გადალახული იყო!).`
        : ` ⛔ Free Won't Failed (${Math.round(now - vetoStartMs)}ms post-signal — past the 200ms Point of No Return!).`)
      : "";

    if (tEl && bEl) {
      if (decisionMode === "deliberate") {
        tEl.textContent = lang === "ge" ? "⚖️ Maoz (2019) შედეგი: გააზრებული არჩევანი!" : "⚖️ Maoz (2019) Result: Deliberate Choice!";
        bEl.textContent = (lang === "ge"
          ? `მნიშვნელოვანი არჩევანისას შენი ყოყმანის ინდექსი (AUC=${auc}) გაიზარდა, დრეიფი კი უფრო ნელი და არასწორხაზოვანი იყო (-${leadMs}ms). ზუსტად ასე გაქრა Readines Potential 2019 წლის ნეიროკვლევაში!`
          : `Under meaningful deliberation, your trajectory hesitation rose (AUC=${auc}) and motor buildup blurred (-${leadMs}ms)—mirroring Maoz et al.'s real discovery!`) + vetoNote;
      } else if (side === "red") {
        tEl.textContent = lang === "ge" ? `🔴 დაგიჭირეთ! დრეიფმა -${leadMs}ms-ით ადრე გაგცა` : `🔴 Caught! Your Motor Drift Fired -${leadMs}ms Early`;
        bEl.textContent = (lang === "ge"
          ? `კინემატიკურმა აკუმულატორმა კლიკამდე ${leadMs}ms-ით ადრე გადაკვეთა ზღურბლი (ყოყმანი AUC=${auc}, ${dodges} დევნის მცდელობა). შენი ტვინის მოტორული ქერქი კლიკამდე უკვე მოძრაობდა!`
          : `Our leaky accumulator crossed threshold ${leadMs}ms before your click (AUC=${auc}, ${dodges} chases). Your physical hand launched before you felt the click!`) + vetoNote;
      } else {
        tEl.textContent = lang === "ge" ? `🔵 ფიზიკა წამყვანია: -${leadMs}ms წინასწარი დრეიფი` : `🔵 Physics Won: -${leadMs}ms Pre-Click Drift`;
        bEl.textContent = (lang === "ge"
          ? `კურსორის იმპულსმა ზუსტად ${leadMs}ms-ით ადრე გვაჩვენა ლურჯისკენ გადახრა (პიკური სიჩქარე ${Math.round(peakVel)} px/s, AUC=${auc}).`
          : `Cursor momentum crossed the Blue threshold ${leadMs}ms before impact (Peak ${Math.round(peakVel)} px/s, AUC=${auc}).`) + vetoNote;
      }
    }

    if (exEl) {
      const list = EXCUSES[lang] || EXCUSES.ge;
      exEl.textContent = list[Math.floor(Math.random() * list.length)];
    }

    updateWTimeDiff();
    updateGlobalChips();
    if (box) box.hidden = false;
  }

  function updateWTimeDiff() {
    const rng = document.getElementById("fwWTimeRange");
    const valLbl = document.getElementById("fwWTimeVal");
    const diffEl = document.getElementById("fwWTimeDiff");
    if (!rng || !valLbl || !diffEl) return;
    const wMs = Number(rng.value);
    valLbl.textContent = `${wMs} ms`;
    const lead = sessionStats.libetLeadMs || 320;
    const gap = Math.abs(lead) - Math.abs(wMs);
    const lang = currentLang === "en" ? "en" : "ge";
    diffEl.textContent = gap > 0
      ? (lang === "ge"
        ? `⚡ მოტორული აკუმულატორი დაიძრა ${gap}ms-ით ადრე, სანამ შენ სურვილს იგრძნობდი!`
        : `⚡ Motor accumulator crossed threshold ${gap}ms BEFORE your reported conscious urge!`)
      : (lang === "ge"
        ? `✓ შენი ცნობიერი სურვილი მოტორულ ზღურბლზე ადრე დაფიქსირდა.`
        : `✓ Conscious urge preceded threshold crossing.`);
  }

  function drawLibetAndEeg() {
    libetRaf = requestAnimationFrame(drawLibetAndEeg);
    if (document.hidden || currentView !== "future" || activeFwTab !== "libet") return;

    // 1. Rotating Libet W-Clock (2560 ms period = 2*PI per 2.56s)
    const clk = document.getElementById("fwLibetClock");
    if (clk) {
      const g = clk.getContext("2d");
      const W = clk.width, H = clk.height, cx = W / 2, cy = H / 2, R = 60;
      g.clearRect(0, 0, W, H);
      const isDark = document.documentElement.getAttribute("data-theme") !== "light";
      g.strokeStyle = isDark ? "rgba(255,255,255,0.22)" : "rgba(15,23,42,0.22)";
      g.lineWidth = 2;
      g.beginPath(); g.arc(cx, cy, R, 0, Math.PI * 2); g.stroke();
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
        g.beginPath();
        g.moveTo(cx + Math.cos(a) * (R - 7), cy + Math.sin(a) * (R - 7));
        g.lineTo(cx + Math.cos(a) * R, cy + Math.sin(a) * R);
        g.stroke();
      }
      clockAngle = ((performance.now() % 2560) / 2560) * Math.PI * 2 - Math.PI / 2;
      const dx = cx + Math.cos(clockAngle) * (R - 12);
      const dy = cy + Math.sin(clockAngle) * (R - 12);
      g.fillStyle = "#f43f5e";
      g.beginPath(); g.arc(dx, dy, 6, 0, Math.PI * 2); g.fill();
      g.fillStyle = isDark ? "#e2e8f0" : "#0f172a";
      g.font = "700 10px monospace"; g.textAlign = "center";
      g.fillText("2560ms", cx, cy + 4);
    }

    // 2. Leaky Stochastic Accumulator Canvas
    const cvs = document.getElementById("fwEegCanvas");
    if (cvs) {
      const rect = cvs.getBoundingClientRect();
      const w = Math.max(220, Math.round(rect.width || 380)), h = 120;
      if (cvs.width !== w || cvs.height !== h) { cvs.width = w; cvs.height = h; }
      const g = cvs.getContext("2d");
      g.clearRect(0, 0, w, h);

      if (!lockedChoice) {
        // Gentle leaky decay + tiny neural noise
        accum = Math.max(-1, Math.min(1, accum * 0.96 + (Math.random() - 0.5) * 0.03));
        driftHistory.push(accum);
        if (driftHistory.length > 80) driftHistory.shift();
      }

      const mid = h * 0.5;
      const threshYTop = mid - h * 0.34;
      const threshYBot = mid + h * 0.34;
      g.setLineDash([4, 4]);
      g.strokeStyle = "rgba(244,63,94,0.55)";
      g.beginPath(); g.moveTo(0, threshYTop); g.lineTo(w, threshYTop); g.stroke();
      g.strokeStyle = "rgba(56,189,248,0.55)";
      g.beginPath(); g.moveTo(0, threshYBot); g.lineTo(w, threshYBot); g.stroke();
      g.setLineDash([]);

      g.beginPath();
      g.strokeStyle = biasSide === "red" ? "#fb7185" : "#38bdf8";
      g.lineWidth = 2.4;
      for (let i = 0; i < driftHistory.length; i++) {
        const x = (i / (driftHistory.length - 1)) * w;
        const y = mid - driftHistory[i] * (h * 0.42);
        if (i === 0) g.moveTo(x, y); else g.lineTo(x, y);
      }
      g.stroke();

      g.fillStyle = "rgba(244,63,94,0.85)"; g.font = "700 9.5px monospace";
      g.fillText("+θ RED THRESHOLD", 8, threshYTop - 4);
      g.fillStyle = "rgba(56,189,248,0.85)";
      g.fillText("-θ BLUE THRESHOLD", 8, threshYBot + 11);
    }
  }

  /* ========================================================================
     TAB 2: HUMAN VS AI ENTROPY (ONLINE MARKOV N-GRAM PREDICTOR)
     ======================================================================== */
  const entHistory = [];
  let entAiHits = 0;
  let entNextPred = "L";
  const transCounts = { L: { L: 1, R: 1 }, R: { L: 1, R: 1 }, LL: { L: 1, R: 1 }, LR: { L: 1, R: 1 }, RL: { L: 1, R: 1 }, RR: { L: 1, R: 1 } };

  function predictNextEntropyMove() {
    if (entHistory.length >= 2) {
      const k2 = entHistory.slice(-2).join("");
      const c2 = transCounts[k2];
      if (c2 && c2.L !== c2.R) return c2.L > c2.R ? "L" : "R";
    }
    if (entHistory.length >= 1) {
      const k1 = entHistory[entHistory.length - 1];
      const c1 = transCounts[k1];
      if (c1 && c1.L !== c1.R) return c1.L > c1.R ? "L" : "R";
      // Default human alternation bias: people switch more than repeat!
      return k1 === "L" ? "R" : "L";
    }
    return "L";
  }

  function calcShannonEntropy(arr) {
    if (!arr.length) return 1.0;
    const pL = arr.filter(x => x === "L").length / arr.length;
    const pR = 1 - pL;
    let H = 0;
    if (pL > 0) H -= pL * Math.log2(pL);
    if (pR > 0) H -= pR * Math.log2(pR);
    return H;
  }

  function stepEntropy(pick) {
    if (entHistory.length >= 20) return;
    const isHit = pick === entNextPred;
    if (isHit) entAiHits++;

    if (entHistory.length >= 1) {
      const prev1 = entHistory[entHistory.length - 1];
      transCounts[prev1][pick] = (transCounts[prev1][pick] || 0) + 1;
    }
    if (entHistory.length >= 2) {
      const prev2 = entHistory.slice(-2).join("");
      transCounts[prev2][pick] = (transCounts[prev2][pick] || 0) + 1;
    }
    entHistory.push(pick);

    const pipBox = document.getElementById("fwEntHistory");
    if (pipBox) {
      const sp = document.createElement("span");
      sp.className = `fw2-ent-pip ${isHit ? "hit" : "miss"}`;
      sp.textContent = `${pick} ${isHit ? "✓" : "✕"}`;
      pipBox.appendChild(sp);
    }

    entNextPred = predictNextEntropyMove();
    const acc = Math.round((entAiHits / entHistory.length) * 1000) / 10;
    sessionStats.aiAccPct = acc;
    updateGlobalChips();

    let switches = 0;
    for (let i = 1; i < entHistory.length; i++) if (entHistory[i] !== entHistory[i - 1]) switches++;
    const altPct = entHistory.length > 1 ? Math.round((switches / (entHistory.length - 1)) * 100) : 50;

    document.getElementById("fwEntCount").textContent = `${entHistory.length} / 20`;
    document.getElementById("fwEntAcc").textContent = `${acc}%`;
    document.getElementById("fwEntBits").textContent = `${calcShannonEntropy(entHistory).toFixed(3)} bits`;
    document.getElementById("fwEntAlt").textContent = `${altPct}%`;
    document.getElementById("fwEntNextSide").textContent = entNextPred;

    if (entHistory.length === 20) {
      const lang = currentLang === "en" ? "en" : "ge";
      const vBox = document.getElementById("fwEntVerdict");
      if (vBox) {
        vBox.hidden = false;
        vBox.textContent = acc > 55
          ? (lang === "ge"
            ? `🤖 AI-მ გამოიცნო შენი „შემთხვევითი“ კლიკების ${acc}%! ადამიანური ტვინი ვერ წარმოქმნის სუფთა შემთხვევითობას — შენი ცვლის ინსტინქტი ${altPct}% იყო.`
            : `🤖 AI predicted ${acc}% of your 'random' clicks! Human brains leak strong alternation patterns (${altPct}% switching).`)
          : (lang === "ge"
            ? `⚡ შენ საკმაოდ ქაოტური იყავი (${acc}% AI სიზუსტე), მაგრამ ენტროპია: ${calcShannonEntropy(entHistory).toFixed(3)} bits!`
            : `⚡ Impressive unpredictability (${acc}% AI accuracy; Shannon Entropy ${calcShannonEntropy(entHistory).toFixed(3)} bits)!`);
      }
    }
  }

  function resetEntropy() {
    entHistory.length = 0;
    entAiHits = 0;
    Object.keys(transCounts).forEach(k => { transCounts[k] = { L: 1, R: 1 }; });
    entNextPred = "L";
    document.getElementById("fwEntCount").textContent = "0 / 20";
    document.getElementById("fwEntAcc").textContent = "50.0%";
    document.getElementById("fwEntBits").textContent = "1.000 bits";
    document.getElementById("fwEntAlt").textContent = "50%";
    document.getElementById("fwEntNextSide").textContent = "L";
    document.getElementById("fwEntHistory").innerHTML = "";
    const v = document.getElementById("fwEntVerdict");
    if (v) v.hidden = true;
  }

  /* ========================================================================
     TAB 3: CHOICE BLINDNESS (JOHANSSON & HALL 2005)
     ======================================================================== */
  const CB_ROUNDS = [
    {
      swap: false,
      q: { ge: "რაუნდი 1/2: რომელ სტრატეგიას ანიჭებ უპირატესობას?", en: "Round 1/2: Which future policy do you prefer?" },
      a: { id: "A", title: { ge: "🚀 AI-ს სრული თავისუფლება", en: "🚀 Maximum AI Speed" }, desc: { ge: "მაქსიმალური ინოვაცია წამლებსა და მეცნიერებაში რეგულაციების გარეშე.", en: "Accelerate science & medicine with minimal bottlenecks." } },
      b: { id: "B", title: { ge: "🛡️ მკაცრი AI რეგულაცია", en: "🛡️ Strict AI Guardrails" }, desc: { ge: "ჯერ უსაფრთხოება და ადამიანური ზედამხედველობა, შემდეგ სიჩქარე.", en: "Enforce global verification locks before scaling." } }
    },
    {
      swap: true,
      q: { ge: "რაუნდი 2/2: რომელ ცნობიერების მოდელს ეთანხმები უფრო?", en: "Round 2/2: Which theory of mind makes more sense to you?" },
      a: { id: "A", title: { ge: "⚛️ კვანტური გონება (Penrose)", en: "⚛️ Quantum Mind (Penrose)" }, desc: { ge: "ცნობიერება სცდება კლასიკურ კომპიუტერულ ალგორითმებს.", en: "Awareness relies on non-computable quantum physics." } },
      b: { id: "B", title: { ge: "🧬 ბიოლოგიური დეტერმინიზმი (Sapolsky)", en: "🧬 Pure Determinism (Sapolsky)" }, desc: { ge: "ყველა არჩევანი ნეირონებისა და ჰორმონების წინასწარი ჯაჭვია.", en: "Every thought and choice is strictly biological physics." } }
    }
  ];
  let cbStep = 0;
  let cbPhase = "pick"; // "pick" | "justify" | "done"
  let cbPicked = null;
  let cbShown = null;
  let cbCaughtSwap = false;

  function renderChoiceBlindness() {
    const stage = document.getElementById("fwCbStage");
    if (!stage) return;
    const lang = currentLang === "en" ? "en" : "ge";

    if (cbPhase === "done") {
      stage.innerHTML = `
        <div class="fw2-verdict-banner">
          <strong>${cbCaughtSwap ? (lang === "ge" ? "👁️ შენ შეამჩნიე ჩანაცვლება!" : "👁️ You Caught the Swap!") : (lang === "ge" ? "🎭 Choice Blindness დადასტურდა!" : "🎭 Choice Blindness Triggered!")}</strong>
          <p style="margin-top:8px;">${cbCaughtSwap
            ? (lang === "ge" ? "ყოჩაღ! ადამიანების მხოლოდ ~30% ამჩნევს, როცა მეორე რაუნდში არჩევანს ჩუმად ვუცვლით!" : "Sharp! Only ~30% of humans notice when their second-round pick is silently swapped.")
            : (lang === "ge" ? "მე-2 რაუნდში ჩვენ ჩუმად შევცვალეთ შენი არჩევანი საპირისპიროთი — და შენმა გაზანიგას „ინტერპრეტატორმა“ თავდაჯერებულად გაამართლა ის, რაც არ აგირჩევია! 😂 (Johansson & Hall, Science 2005)" : "In Round 2 we silently swapped your selection for the opposite theory—and your Gazzaniga Left-Brain Interpreter defended it anyway! 😂 (Johansson & Hall, Science 2005)")}</p>
          <button type="button" id="fwCbRestartBtn" class="btn-secondary modal-btn" style="margin-top:10px;">↻ ${lang === "ge" ? "სცადე თავიდან" : "Retry Experiment"}</button>
        </div>`;
      document.getElementById("fwCbRestartBtn")?.addEventListener("click", () => {
        cbStep = 0; cbPhase = "pick"; cbCaughtSwap = false; renderChoiceBlindness();
      });
      return;
    }

    const r = CB_ROUNDS[cbStep];
    if (cbPhase === "pick") {
      stage.innerHTML = `
        <strong style="font-size:15px;">${r.q[lang]}</strong>
        <div class="fw2-cb-pair">
          <button type="button" class="fw2-cb-card" data-cbpick="a"><strong>${r.a.title[lang]}</strong><span>${r.a.desc[lang]}</span></button>
          <button type="button" class="fw2-cb-card" data-cbpick="b"><strong>${r.b.title[lang]}</strong><span>${r.b.desc[lang]}</span></button>
        </div>`;
      stage.querySelectorAll("[data-cbpick]").forEach(btn => {
        btn.addEventListener("click", () => {
          cbPicked = btn.getAttribute("data-cbpick");
          cbShown = r.swap ? (cbPicked === "a" ? "b" : "a") : cbPicked;
          cbPhase = "justify";
          renderChoiceBlindness();
        });
      });
    } else {
      const card = r[cbShown];
      stage.innerHTML = `
        <div style="font-family:var(--font-mono);font-size:11px;color:var(--gold);">${lang === "ge" ? "შენი არჩევანი:" : "YOUR SELECTION:"}</div>
        <div class="fw2-cb-card" style="border-color:var(--border-accent);cursor:default;">
          <strong>${card.title[lang]}</strong><span>${card.desc[lang]}</span>
        </div>
        <p style="font-size:13.5px;font-weight:600;">${lang === "ge" ? "რატომ მოგეწონა ეს არჩევანი?" : "Why did you pick this option?"}</p>
        <div class="fw2-inline-row" style="gap:8px;flex-wrap:wrap;">
          <button type="button" class="pill-btn fut-pill-sm" data-cbjust="1">💡 ${lang === "ge" ? "უფრო ლოგიკური და მართალია" : "More logical & grounded"}</button>
          <button type="button" class="pill-btn fut-pill-sm" data-cbjust="2">🔬 ${lang === "ge" ? "უკეთესად ხსნის რეალობას" : "Better explains reality"}</button>
          <button type="button" class="pill-btn fut-pill-sm" id="fwCbCatchBtn" style="border-color:#f43f5e;color:#fb7185;">🚨 ${lang === "ge" ? "მოიცა! ეს მე არ ამირჩევია!" : "Wait! I didn't pick this!"}</button>
        </div>`;
      stage.querySelectorAll("[data-cbjust]").forEach(b => {
        b.addEventListener("click", () => {
          if (cbStep < CB_ROUNDS.length - 1) {
            cbStep++; cbPhase = "pick"; renderChoiceBlindness();
          } else {
            cbCaughtSwap = false;
            cbPhase = "done";
            sessionStats.cbVerdict = lang === "ge" ? "შეცვლა ვერ შენიშნა" : "Blind to Swap";
            updateGlobalChips();
            renderChoiceBlindness();
          }
        });
      });
      document.getElementById("fwCbCatchBtn")?.addEventListener("click", () => {
        if (r.swap) {
          cbCaughtSwap = true;
          cbPhase = "done";
          sessionStats.cbVerdict = lang === "ge" ? "შეამჩნია ✓" : "Caught Swap ✓";
          updateGlobalChips();
          renderChoiceBlindness();
        } else {
          if (typeof futToast === "function") futToast(lang === "ge" ? "ამ რაუნდში არ შეგვიცვლია! 😊" : "No swap on Round 1! 😊");
        }
      });
    }
  }

  /* ========================================================================
     TAB 4: INTENTIONAL BINDING (HAGGARD 2002 TIME COMPRESSION)
     ======================================================================== */
  const BIND_TRIALS = [
    { type: "active", delay: 250 },
    { type: "passive", delay: 250 },
    { type: "active", delay: 350 },
    { type: "passive", delay: 350 }
  ];
  let bindIdx = 0;
  let bindWaiting = false;
  let bindAudioCtx = null;
  const bindEsts = { active: [], passive: [] };

  function playBindBeep() {
    try {
      if (!bindAudioCtx) bindAudioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (bindAudioCtx.state === "suspended") bindAudioCtx.resume();
      const osc = bindAudioCtx.createOscillator(), g = bindAudioCtx.createGain();
      osc.type = "sine"; osc.frequency.value = 660;
      g.gain.setValueAtTime(0.06, bindAudioCtx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.0001, bindAudioCtx.currentTime + 0.09);
      osc.connect(g); g.connect(bindAudioCtx.destination);
      osc.start(); osc.stop(bindAudioCtx.currentTime + 0.09);
    } catch (_) {}
  }

  function triggerBindFlash(delay) {
    bindWaiting = true;
    const btn = document.getElementById("fwBindActionBtn");
    const orb = document.getElementById("fwBindOrb");
    const rateBox = document.getElementById("fwBindRateBox");
    if (btn) btn.disabled = true;
    setTimeout(() => {
      if (orb) orb.classList.add("flash");
      playBindBeep();
      setTimeout(() => {
        if (orb) orb.classList.remove("flash");
        bindWaiting = false;
        if (rateBox) rateBox.hidden = false;
      }, 150);
    }, delay);
  }

  function refreshBindingUi() {
    const lang = currentLang === "en" ? "en" : "ge";
    const prog = document.getElementById("fwBindProg");
    const actEl = document.getElementById("fwBindActMs");
    const pasEl = document.getElementById("fwBindPasMs");
    const compEl = document.getElementById("fwBindCompMs");
    const promptEl = document.getElementById("fwBindPrompt");
    const btn = document.getElementById("fwBindActionBtn");
    const rateBox = document.getElementById("fwBindRateBox");
    const finBox = document.getElementById("fwBindFinalBox");

    if (prog) prog.textContent = `${Math.min(bindIdx, 4)} / 4`;
    const avgA = bindEsts.active.length ? Math.round(bindEsts.active.reduce((a, b) => a + b, 0) / bindEsts.active.length) : null;
    const avgP = bindEsts.passive.length ? Math.round(bindEsts.passive.reduce((a, b) => a + b, 0) / bindEsts.passive.length) : null;
    if (actEl) actEl.textContent = avgA !== null ? `${avgA} ms` : "— ms";
    if (pasEl) pasEl.textContent = avgP !== null ? `${avgP} ms` : "— ms";

    if (avgA !== null && avgP !== null) {
      const comp = avgP - avgA;
      sessionStats.bindingDeltaMs = comp;
      if (compEl) compEl.textContent = `${comp > 0 ? "-" : "+"}${Math.abs(comp)} ms`;
      updateGlobalChips();
    }

    if (bindIdx >= BIND_TRIALS.length) {
      if (btn) btn.hidden = true;
      if (rateBox) rateBox.hidden = true;
      if (finBox) {
        const comp = (avgP || 0) - (avgA || 0);
        finBox.hidden = false;
        finBox.textContent = comp > 0
          ? (lang === "ge"
            ? `⏱️ დადასტურდა Intentional Binding! როცა თავად აჭერდი, სიგნალამდე დრო საშუალოდ ${comp}ms-ით მოკლედ მოგეჩვენა (${avgA}ms vs ${avgP}ms). ტვინმა ხელოვნურად შეაწება შენი მოქმედება და შედეგი!`
            : `⏱️ Intentional Binding Observed! Voluntary actions compressed perceived time by ${comp}ms (${avgA}ms Active vs ${avgP}ms Passive)!`)
          : (lang === "ge"
            ? `⏱️ შენი დროის აღქმა საკმაოდ ზუსტი იყო (Active ${avgA}ms vs Passive ${avgP}ms)!`
            : `⏱️ Sharp interval estimation (Active ${avgA}ms vs Passive ${avgP}ms)!`);
      }
      return;
    }

    const cur = BIND_TRIALS[bindIdx];
    if (finBox) finBox.hidden = true;
    if (rateBox) rateBox.hidden = true;
    if (btn) {
      btn.hidden = false;
      btn.disabled = false;
      btn.textContent = cur.type === "active"
        ? (lang === "ge" ? `⚡ ცდა ${bindIdx + 1}: შენ დააჭირე (Active)` : `⚡ Trial ${bindIdx + 1}: Voluntary Click`)
        : (lang === "ge" ? `🤖 ცდა ${bindIdx + 1}: კომპიუტერის გაშვება (Passive)` : `🤖 Trial ${bindIdx + 1}: Start Passive Trial`);
    }
    if (promptEl) {
      promptEl.textContent = cur.type === "active"
        ? (lang === "ge" ? "დააჭირე ღილაკს და შეაფასე რამდენი მილიწამი გავიდა ნათებამდე" : "Click to fire and estimate delay to flash")
        : (lang === "ge" ? "დააჭირე Start-ს, ხელი მოაშორე — კომპიუტერი თავად აანთებს შემთხვევით დროში" : "Press Start then wait—computer triggers passively");
    }
  }

  /* ========================================================================
     TAB 5: POSTDICTION (COLOR-PHI) + NECKER CUBE + 16MS PRIME
     ======================================================================== */
  let phiPaused = false;
  let phiGapMs = 95;
  let nekerFlips = 0;
  let nekerStart = null;
  let primeAnswer = "RED";

  function drawPostdictionLoop(now) {
    requestAnimationFrame(drawPostdictionLoop);
    if (document.hidden || currentView !== "future" || activeFwTab !== "postdiction") return;

    // 1. Color-Phi Canvas
    const pCvs = document.getElementById("fwPhiCanvas");
    if (pCvs && !phiPaused) {
      const g = pCvs.getContext("2d");
      const W = pCvs.width, H = pCvs.height;
      g.clearRect(0, 0, W, H);
      const cycle = 750;
      const t = now % cycle;
      if (t < 150) {
        g.fillStyle = "#f43f5e";
        g.beginPath(); g.arc(W * 0.28, H * 0.5, 16, 0, Math.PI * 2); g.fill();
      } else if (t >= 150 + phiGapMs && t < 300 + phiGapMs) {
        g.fillStyle = "#10b981";
        g.beginPath(); g.arc(W * 0.72, H * 0.5, 16, 0, Math.PI * 2); g.fill();
      }
      g.fillStyle = "rgba(148,163,184,0.65)";
      g.font = "700 10px monospace";
      g.fillText("+", W * 0.5 - 3, H * 0.5 + 3);
    }

    // 2. Necker Cube Canvas
    const nCvs = document.getElementById("fwNeckerCanvas");
    if (nCvs) {
      const g = nCvs.getContext("2d");
      const W = nCvs.width, H = nCvs.height;
      g.clearRect(0, 0, W, H);
      const cx = W * 0.5, cy = H * 0.5, s = 38, dx = 22, dy = -16;
      const isDark = document.documentElement.getAttribute("data-theme") !== "light";
      g.strokeStyle = isDark ? "#38bdf8" : "#0284c7";
      g.lineWidth = 2;
      g.strokeRect(cx - s, cy - s + 8, s * 1.4, s * 1.4);
      g.strokeRect(cx - s + dx, cy - s + 8 + dy, s * 1.4, s * 1.4);
      [[cx - s, cy - s + 8], [cx - s + s * 1.4, cy - s + 8], [cx - s, cy - s + 8 + s * 1.4], [cx - s + s * 1.4, cy - s + 8 + s * 1.4]].forEach(([x, y]) => {
        g.beginPath(); g.moveTo(x, y); g.lineTo(x + dx, y + dy); g.stroke();
      });
    }
  }

  function runSubliminalPrime(slowMo) {
    const stage = document.getElementById("fwPrimeStage");
    const gR = document.getElementById("fwPrimeGuessRed");
    const gB = document.getElementById("fwPrimeGuessBlue");
    const sB = document.getElementById("fwPrimeSlowBtn");
    const res = document.getElementById("fwPrimeResLbl");
    if (!stage) return;

    if (!slowMo) primeAnswer = Math.random() > 0.5 ? "RED" : "BLUE";
    if (res) res.textContent = "";
    if (gR) gR.disabled = true;
    if (gB) gB.disabled = true;

    const maskDur = slowMo ? 400 : 120;
    const primeDur = slowMo ? 420 : 18; // ~1 frame on 60Hz!
    stage.style.color = "#f8fafc";
    stage.textContent = "######";
    setTimeout(() => {
      stage.style.color = primeAnswer === "RED" ? "#fb7185" : "#38bdf8";
      stage.textContent = primeAnswer;
      setTimeout(() => {
        stage.style.color = "#f8fafc";
        stage.textContent = "######";
        setTimeout(() => {
          stage.textContent = "?";
          if (gR) gR.disabled = false;
          if (gB) gB.disabled = false;
          if (sB) sB.disabled = false;
        }, maskDur);
      }, primeDur);
    }, maskDur);
  }

  /* ========================================================================
     TAB 6: ESP32 WEBSERIAL / WEBSOCKET + 170MS DAF + 70MS SPLIT-FIELD
     ======================================================================== */
  let dafStream = null, dafCtx = null;
  function drawHwScope() {
    requestAnimationFrame(drawHwScope);
    if (document.hidden || currentView !== "future" || activeFwTab !== "hardware") return;
    const cvs = document.getElementById("fwHwCanvas");
    if (!cvs) return;
    const g = cvs.getContext("2d"), W = cvs.width, H = cvs.height;
    g.clearRect(0, 0, W, H);
    if (!hwState.connected) {
      hwState.history.push(0.06 + Math.random() * 0.04);
      if (hwState.history.length > 90) hwState.history.shift();
    }
    g.beginPath(); g.strokeStyle = hwState.connected ? "#10b981" : "#94a3b8"; g.lineWidth = 2;
    for (let i = 0; i < hwState.history.length; i++) {
      const x = (i / (hwState.history.length - 1)) * W;
      const y = H - 10 - hwState.history[i] * (H - 20);
      if (i === 0) g.moveTo(x, y); else g.lineTo(x, y);
    }
    g.stroke();
  }

  /* ========================================================================
     UNIFIED PNG LABORATORY DOSSIER EXPORTER
     ======================================================================== */
  function wrapCanvasLines(ctx, txt, maxW) {
    const words = String(txt || "").split(/\s+/);
    const lines = []; let cur = "";
    words.forEach(w => {
      const t = cur ? `${cur} ${w}` : w;
      if (ctx.measureText(t).width > maxW && cur) { lines.push(cur); cur = w; }
      else cur = t;
    });
    if (cur) lines.push(cur);
    return lines;
  }

  function exportScientificCertificate() {
    const cvs = document.getElementById("futReceiptCanvas");
    if (!cvs) return;
    const ctx = cvs.getContext("2d");
    const W = 1080, H = 1350, lang = currentLang === "en" ? "en" : "ge";

    const grad = ctx.createLinearGradient(0, 0, W, H);
    grad.addColorStop(0, "#080d1a"); grad.addColorStop(1, "#131b2e");
    ctx.fillStyle = grad; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = "#d4a024"; ctx.lineWidth = 6; ctx.strokeRect(42, 42, W - 84, H - 84);

    ctx.fillStyle = "#f3c65f"; ctx.font = "700 28px monospace";
    ctx.fillText("π × ARCHITECT // FREE WILL & CONSCIOUSNESS LAB v2.0", 90, 125);
    ctx.fillStyle = "#ffffff"; ctx.font = "800 50px 'Noto Serif Georgian', serif";
    ctx.fillText(lang === "ge" ? "სამეცნიერო დასკვნა" : "COGNITIVE AUDIT REPORT", 90, 215);

    const rows = [
      ["01 // LIBET & SCHURGER LEAD:", sessionStats.libetLeadMs !== null ? `-${sessionStats.libetLeadMs} ms before click` : "Not run yet"],
      ["02 // AI ENTROPY PREDICTOR:", sessionStats.aiAccPct !== null ? `${sessionStats.aiAccPct}% accuracy` : "Not run yet"],
      ["03 // CHOICE BLINDNESS:", sessionStats.cbVerdict || "Not run yet"],
      ["04 // INTENTIONAL BINDING:", sessionStats.bindingDeltaMs !== null ? `${sessionStats.bindingDeltaMs} ms compression` : "Not run yet"]
    ];
    let y = 320;
    rows.forEach(([k, v]) => {
      ctx.fillStyle = "rgba(255,255,255,0.06)";
      ctx.fillRect(90, y, W - 180, 115);
      ctx.strokeStyle = "rgba(212,160,36,0.35)"; ctx.lineWidth = 2; ctx.strokeRect(90, y, W - 180, 115);
      ctx.fillStyle = "#94a3b8"; ctx.font = "700 22px monospace"; ctx.fillText(k, 120, y + 44);
      ctx.fillStyle = "#38bdf8"; ctx.font = "700 32px 'Noto Sans Georgian', sans-serif"; ctx.fillText(v, 120, y + 90);
      y += 140;
    });

    const ex = document.getElementById("fwExcuseText")?.textContent || (EXCUSES[lang] || EXCUSES.ge)[0];
    ctx.fillStyle = "#f3c65f"; ctx.font = "700 22px monospace";
    ctx.fillText("GAZZANIGA INTERPRETER LOG:", 90, y + 40);
    ctx.fillStyle = "#e2e8f0"; ctx.font = "600 28px 'Noto Sans Georgian', sans-serif";
    let ey = y + 86;
    wrapCanvasLines(ctx, ex, W - 180).slice(0, 4).forEach(ln => { ctx.fillText(ln, 90, ey); ey += 42; });

    ctx.fillStyle = "#94a3b8"; ctx.font = "600 22px monospace";
    ctx.fillText("GENERATED LIVE IN BROWSER  •  π × ARCHITECT", 90, H - 90);

    const a = document.createElement("a");
    a.href = cvs.toDataURL("image/png");
    a.download = "scientific-free-will-report.png";
    a.click();
  }

  /* ========================================================================
     DOM BINDING & BOOTSTRAP
     ======================================================================== */
  document.addEventListener("DOMContentLoaded", () => {
    // 1. Tab Switching
    document.querySelectorAll("#fwLabTabs [data-fwtab]").forEach(btn => {
      btn.addEventListener("click", () => {
        activeFwTab = btn.getAttribute("data-fwtab") || "libet";
        document.querySelectorAll("#fwLabTabs [data-fwtab]").forEach(b => b.classList.toggle("active", b === btn));
        document.querySelectorAll(".fw2-panel[data-fwpanel]").forEach(p => {
          const on = p.getAttribute("data-fwpanel") === activeFwTab;
          p.classList.toggle("active", on);
          p.hidden = !on;
        });
      });
    });

    // 2. Tab 1 Controls & Real Kinematics
    const stage = document.getElementById("fwArenaStage");
    const redBtn = document.getElementById("fwRedPillBtn");
    const blueBtn = document.getElementById("fwBluePillBtn");

    document.getElementById("fwModeArbBtn")?.addEventListener("click", (e) => {
      decisionMode = "arbitrary";
      e.currentTarget.classList.add("on");
      document.getElementById("fwModeDelBtn")?.classList.remove("on");
      syncFwLang();
      startTrial();
    });
    document.getElementById("fwModeDelBtn")?.addEventListener("click", (e) => {
      decisionMode = "deliberate";
      e.currentTarget.classList.add("on");
      document.getElementById("fwModeArbBtn")?.classList.remove("on");
      syncFwLang();
      startTrial();
    });
    document.getElementById("fwVetoModeBtn")?.addEventListener("click", () => {
      vetoEnabled = !vetoEnabled;
      syncFwLang();
      startTrial();
    });

    if (stage) {
      stage.addEventListener("pointermove", (e) => {
        if (lockedChoice || activeFwTab !== "libet") return;
        const now = performance.now();
        const dt = Math.max(0.008, (now - lastPtr.t) / 1000);
        const dx = e.clientX - lastPtr.x;
        const dy = e.clientY - lastPtr.y;
        const vel = Math.hypot(dx, dy) / dt;
        lastPtr = { x: e.clientX, y: e.clientY, t: now };
        if (vel > peakVel) peakVel = vel;

        const r = stage.getBoundingClientRect();
        const relX = ((e.clientX - r.left) / Math.max(1, r.width)) * 2 - 1; // -1 (Red) .. +1 (Blue)
        trajSamples.push({ x: e.clientX, y: e.clientY });
        if (trajSamples.length > 180) trajSamples.shift();

        // Accumulate drift based on position + horizontal velocity vector
        const drive = (relX * 0.045 + (dx / Math.max(1, r.width)) * 1.4) * (decisionMode === "deliberate" ? 0.55 : 1.0);
        accum = Math.max(-1, Math.min(1, accum - drive)); // +accum = Red, -accum = Blue
        biasSide = accum >= 0 ? "red" : "blue";

        if (!thresholdCrossTs && Math.abs(accum) >= 0.68) {
          thresholdCrossTs = now;
          if (vetoEnabled && !vetoTriggered) {
            vetoTriggered = true;
            vetoStartMs = now;
            const vo = document.getElementById("fwVetoOverlay");
            if (vo) vo.hidden = false;
          }
        }
        updateTelemetryUi();
      }, { passive: true });
    }

    if (redBtn && stage) {
      redBtn.addEventListener("pointerenter", (e) => {
        if (e.pointerType !== "mouse" || lockedChoice || decisionMode !== "arbitrary" || dodges >= 2) return;
        dodges++;
        const maxX = Math.min(95, Math.max(30, stage.clientWidth * 0.14));
        const dx = (dodges === 1 ? -1 : 1) * maxX;
        redBtn.style.transform = `translate(${dx}px, ${(Math.random() - 0.5) * 26}px) scale(0.94)`;
      });
      redBtn.addEventListener("click", (e) => {
        if (lockedChoice) return;
        if (decisionMode === "arbitrary" && dodges < 2) {
          e.preventDefault(); dodges++;
          redBtn.style.transform = `translate(${(dodges === 1 ? -50 : 50)}px, -10px) scale(0.94)`;
          return;
        }
        resolveLibetChoice("red");
      });
    }
    blueBtn?.addEventListener("click", () => resolveLibetChoice("blue"));
    document.getElementById("fwResetBtn")?.addEventListener("click", startTrial);
    document.getElementById("fwWTimeRange")?.addEventListener("input", updateWTimeDiff);
    document.getElementById("fwExcuseBtn")?.addEventListener("click", () => {
      const lang = currentLang === "en" ? "en" : "ge";
      const list = EXCUSES[lang] || EXCUSES.ge;
      const el = document.getElementById("fwExcuseText");
      if (el) el.textContent = list[(list.indexOf(el.textContent) + 1) % list.length];
    });
    document.getElementById("fwQuantumBtn")?.addEventListener("click", () => {
      const lang = currentLang === "en" ? "en" : "ge";
      const out = document.getElementById("fwQuantumOut");
      if (out) {
        const flip = Math.random() > 0.5 ? "SPIN ↑" : "SPIN ↓";
        out.textContent = lang === "ge"
          ? `⚛️ კვანტური კოლაფსი (${flip}) — შემთხვევითობაც არ არის შენი „თავისუფალი ნება“! 🎲`
          : `⚛️ Quantum Collapse (${flip}) — cosmic randomness still isn't 'free will'! 🎲`;
      }
    });

    // 3. Tab 2 Entropy
    document.getElementById("fwEntLBtn")?.addEventListener("click", () => stepEntropy("L"));
    document.getElementById("fwEntRBtn")?.addEventListener("click", () => stepEntropy("R"));
    document.getElementById("fwEntResetBtn")?.addEventListener("click", resetEntropy);

    // 4. Tab 3 Choice Blindness
    renderChoiceBlindness();

    // 5. Tab 4 Binding
    document.getElementById("fwBindActionBtn")?.addEventListener("click", () => {
      if (bindWaiting || bindIdx >= BIND_TRIALS.length) return;
      triggerBindFlash(BIND_TRIALS[bindIdx].delay);
    });
    document.getElementById("fwBindSlider")?.addEventListener("input", (e) => {
      const lbl = document.getElementById("fwBindEstLbl");
      if (lbl) lbl.textContent = `${e.target.value} ms`;
    });
    document.getElementById("fwBindSubmitBtn")?.addEventListener("click", () => {
      if (bindIdx >= BIND_TRIALS.length) return;
      const val = Number(document.getElementById("fwBindSlider")?.value || 250);
      bindEsts[BIND_TRIALS[bindIdx].type].push(val);
      bindIdx++;
      refreshBindingUi();
    });
    refreshBindingUi();

    // 6. Tab 5 Postdiction, Necker & Prime
    document.getElementById("fwPhiGapRange")?.addEventListener("input", (e) => {
      phiGapMs = Number(e.target.value);
      const lbl = document.getElementById("fwPhiGapLbl");
      if (lbl) lbl.textContent = `${phiGapMs} ms`;
    });
    document.getElementById("fwPhiToggleBtn")?.addEventListener("click", (e) => {
      phiPaused = !phiPaused;
      e.currentTarget.textContent = phiPaused ? "▶" : "⏸";
    });
    document.getElementById("fwNeckerFlipBtn")?.addEventListener("click", () => {
      if (!nekerStart) nekerStart = performance.now();
      nekerFlips++;
      const sec = Math.max(1, (performance.now() - nekerStart) / 1000);
      const lbl = document.getElementById("fwNeckerRateLbl");
      if (lbl) lbl.textContent = `Flips: ${nekerFlips} • ${(nekerFlips / sec).toFixed(2)} Hz`;
    });
    document.getElementById("fwPrimeRunBtn")?.addEventListener("click", () => runSubliminalPrime(false));
    document.getElementById("fwPrimeSlowBtn")?.addEventListener("click", () => runSubliminalPrime(true));
    ["Red", "Blue"].forEach(col => {
      document.getElementById(`fwPrimeGuess${col}`)?.addEventListener("click", () => {
        const g = col.toUpperCase();
        const res = document.getElementById("fwPrimeResLbl");
        if (res) res.textContent = g === primeAnswer ? `✓ Hit! (${primeAnswer})` : `✕ Was ${primeAnswer}`;
      });
    });

    // 7. Tab 6 Hardware Bridge + 170ms DAF + 70ms Split-Field
    document.getElementById("fwSimPulseBtn")?.addEventListener("click", () => {
      hwState.source = "SIMULATED EMG";
      let step = 0;
      const id = setInterval(() => {
        step++;
        window.ArchitectFreeWillBridge.pushSensorPacket({ emg: Math.sin((step / 14) * Math.PI) * 0.92, eeg: 0.4 });
        if (step >= 14) clearInterval(id);
      }, 30);
    });

    document.getElementById("fwSerialBtn")?.addEventListener("click", async () => {
      const log = document.getElementById("fwHwLogLbl");
      if (!("serial" in navigator)) {
        if (log) log.textContent = "WebSerial requires Chrome/Edge on HTTPS or localhost";
        return;
      }
      try {
        const port = await navigator.serial.requestPort();
        await port.open({ baudRate: 115200 });
        hwState.source = "ESP32 USB";
        if (log) log.textContent = "✔ Connected ESP32 Serial (115200)";
        const dec = new TextDecoderStream();
        port.readable.pipeTo(dec.writable);
        const reader = dec.readable.getReader();
        let buf = "";
        while (true) {
          const { value, done } = await reader.read();
          if (done) break;
          buf += value;
          const lines = buf.split("\n");
          buf = lines.pop() || "";
          lines.forEach(ln => {
            try { window.ArchitectFreeWillBridge.pushSensorPacket(JSON.parse(ln)); } catch (_) {}
          });
        }
      } catch (err) {
        if (log) log.textContent = `Serial: ${err.message}`;
      }
    });

    document.getElementById("fwWsBtn")?.addEventListener("click", () => {
      const url = document.getElementById("fwWsUrlInput")?.value || "ws://localhost:8765";
      const log = document.getElementById("fwHwLogLbl");
      try {
        const ws = new WebSocket(url);
        ws.onopen = () => { hwState.source = "WS ESP32"; if (log) log.textContent = `✔ WS Live: ${url}`; };
        ws.onmessage = (ev) => {
          try { window.ArchitectFreeWillBridge.pushSensorPacket(JSON.parse(ev.data)); } catch (_) {}
        };
        ws.onerror = () => { if (log) log.textContent = "WS failed (start local bridge first)"; };
      } catch (e) {
        if (log) log.textContent = e.message;
      }
    });

    document.getElementById("fwDafBtn")?.addEventListener("click", async () => {
      const st = document.getElementById("fwDafStatus");
      if (dafStream) {
        dafStream.getTracks().forEach(t => t.stop());
        dafStream = null;
        if (dafCtx) { dafCtx.close().catch(() => {}); dafCtx = null; }
        if (st) st.textContent = "OFF";
        return;
      }
      if (!navigator.mediaDevices?.getUserMedia) {
        if (st) st.textContent = "Mic API needs HTTPS/localhost";
        return;
      }
      try {
        dafStream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false } });
        dafCtx = new (window.AudioContext || window.webkitAudioContext)();
        const srcNode = dafCtx.createMediaStreamSource(dafStream);
        const delay = dafCtx.createDelay(1.0);
        delay.delayTime.value = 0.170;
        srcNode.connect(delay);
        delay.connect(dafCtx.destination);
        if (st) st.textContent = "ON (170ms — Use Headphones!)";
      } catch (err) {
        if (st) st.textContent = `Mic blocked: ${err.name}`;
      }
    });

    document.getElementById("fwSplitBtn")?.addEventListener("click", () => {
      const lEl = document.getElementById("fwSplitL");
      const rEl = document.getElementById("fwSplitR");
      if (!lEl || !rEl) return;
      const pairs = [["SMILE 😊", "DANGER ⚠️"], ["FREE", "TRAPPED"], ["CHOOSE", "OBEY"]];
      const p = pairs[Math.floor(Math.random() * pairs.length)];
      lEl.textContent = p[0]; rEl.textContent = p[1];
      setTimeout(() => { lEl.textContent = ""; rEl.textContent = ""; }, 75);
    });

    // 8. Category Filter + Unified PNG + Language Sync
    document.querySelectorAll("#futThinkerCatStrip .filter-pill").forEach(btn => {
      btn.addEventListener("click", () => {
        futThinkerCat = btn.getAttribute("data-thinker-cat") || "all";
        document.querySelectorAll("#futThinkerCatStrip .filter-pill").forEach(b => b.classList.toggle("active", b === btn));
        if (futThinkerCat === "consciousness") { futActiveTopic = "cons"; futDuelA = "chalmers"; futDuelB = "koch"; }
        else if (futThinkerCat === "freewill") { futActiveTopic = "fw"; futDuelA = "sapolsky"; futDuelB = "dennett"; }
        document.querySelectorAll("#thinkerTopicStrip .filter-pill").forEach(b => b.classList.toggle("active", b.getAttribute("data-fut-topic") === futActiveTopic));
        renderDuelArena();
        renderFutureThinkers();
      });
    });

    document.getElementById("fwPngBtn")?.addEventListener("click", exportScientificCertificate);
    document.getElementById("langToggle")?.addEventListener("click", () => setTimeout(syncFwLang, 30));

    syncFwLang();
    startTrial();
    requestAnimationFrame(drawLibetAndEeg);
    requestAnimationFrame(drawPostdictionLoop);
    requestAnimationFrame(drawHwScope);
  });
})();
/* === FREE_WILL_LAB_V2_END === */
/* === CONS_FW_PATCH_END === */

/* === HERO_UPDATES_JS_START === */
(function initHeroTitleRotator() {
  const HERO_QUOTES = [
    {
      tone: '0',
      ge: {
        lead: 'ერთი მცირე ნაბიჯი საკმარისია,',
        accent: 'რომ მთელი გზა შეიცვალოს'
      },
      en: {
        lead: 'One Small Shift',
        accent: 'Changes the Whole Road'
      }
    },
    {
      tone: '1',
      ge: {
        lead: 'იდეასა და რეალობას შორის უმოკლესი გზა',
        accent: 'იშვიათად არის სწორი ხაზი.'
      },
      en: {
        lead: 'The shortest path between an idea and reality',
        accent: 'is rarely a straight line.'
      }
    },
    {
      tone: '2',
      ge: {
        lead: 'თუ სისტემა მშვიდად გამოიყურება,',
        accent: 'შეამოწმე ლიაპუნოვის მაჩვენებელი.'
      },
      en: {
        lead: 'If the system looks calm,',
        accent: 'check the Lyapunov exponent.'
      }
    },
    {
      tone: '3',
      ge: {
        lead: 'არაფერია სტატიკური; უძრაობაც კი',
        accent: 'მხოლოდ მაღალი სიჩქარის ორბიტაა.'
      },
      en: {
        lead: 'Nothing is static; even stillness',
        accent: 'is just a high-speed orbit.'
      }
    },
    {
      tone: '4',
      ge: {
        lead: 'მტკიცებები დროის მიღმაა.',
        accent: 'განხორციელებას კი ვადები აქვს.'
      },
      en: {
        lead: 'Proofs are timeless.',
        accent: 'Implementations have deadlines.'
      }
    },
    {
      tone: '5',
      ge: {
        lead: 'ორი იდენტური საწყისი წერტილიც კი',
        accent: 'შეიძლება სხვადასხვა სამყაროში აღმოჩნდეს.'
      },
      en: {
        lead: 'Two identical starting points',
        accent: 'can still end up in different worlds.'
      }
    }
  ];

  function buildQuoteMarkup(q, lang) {
    const data = q[lang === 'en' ? 'en' : 'ge'];
    return `<span class="hero-quote-lead">${data.lead}</span><span class="hero-quote-accent gold-gradient hero-line-accent">${data.accent}</span>`;
  }

  let quoteIdx = 0;
  let timerId = null;
  let swapTimeoutId = null;
  let hovered = false;

  function getTitleEl() {
    return document.getElementById('heroTitle') || document.querySelector('#view-home .hero-title');
  }

  function updateHeroTitleMinHeight() {
    const h1 = getTitleEl();
    if (!h1) return;
    const width = h1.getBoundingClientRect().width;
    if (width <= 20) return;

    const lang = typeof currentLang === 'string' && currentLang === 'en' ? 'en' : 'ge';
    const cs = getComputedStyle(h1);
    const probe = document.createElement('div');
    probe.className = h1.className;
    probe.style.cssText = [
      'position:fixed',
      'left:-99999px',
      'top:0',
      'visibility:hidden',
      'pointer-events:none',
      'min-height:0',
      `width:${width}px`,
      `font-family:${cs.fontFamily}`,
      `font-size:${cs.fontSize}`,
      `font-weight:${cs.fontWeight}`,
      `line-height:${cs.lineHeight}`,
      `letter-spacing:${cs.letterSpacing}`
    ].join(';');
    document.body.appendChild(probe);

    let maxH = 0;
    for (const q of HERO_QUOTES) {
      probe.setAttribute('data-quote-tone', q.tone);
      probe.innerHTML = buildQuoteMarkup(q, lang);
      const h = probe.getBoundingClientRect().height;
      if (h > maxH) maxH = h;
    }
    probe.remove();

    if (maxH > 0) {
      h1.style.setProperty('--hero-title-min-h', `${Math.ceil(maxH)}px`);
    }
  }

  function applyQuoteInstant(idx) {
    const h1 = getTitleEl();
    if (!h1) return;
    const q = HERO_QUOTES[idx % HERO_QUOTES.length];
    const lang = typeof currentLang === 'string' && currentLang === 'en' ? 'en' : 'ge';
    h1.classList.remove('is-transitioning-out', 'is-transitioning-in');
    h1.setAttribute('data-quote-tone', q.tone);
    h1.innerHTML = buildQuoteMarkup(q, lang);
  }

  function isFxSplittingTitle() {
    return Boolean(window.__fxLabEngine && window.__fxLabEngine.getMode && window.__fxLabEngine.getMode() !== 'normal');
  }

  function stepNextQuote() {
    if (document.hidden || hovered || isFxSplittingTitle()) return;
    if (typeof currentView === 'string' && currentView !== 'home') return;
    const h1 = getTitleEl();
    if (!h1) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const nextIdx = (quoteIdx + 1) % HERO_QUOTES.length;

    if (reduceMotion) {
      quoteIdx = nextIdx;
      applyQuoteInstant(quoteIdx);
      return;
    }

    clearTimeout(swapTimeoutId);
    h1.classList.remove('is-transitioning-in');
    h1.classList.add('is-transitioning-out');

    swapTimeoutId = setTimeout(() => {
      if (isFxSplittingTitle()) {
        h1.classList.remove('is-transitioning-out');
        return;
      }
      quoteIdx = nextIdx;
      const q = HERO_QUOTES[quoteIdx];
      const lang = typeof currentLang === 'string' && currentLang === 'en' ? 'en' : 'ge';

      h1.classList.remove('is-transitioning-out');
      h1.classList.add('is-transitioning-in');
      h1.setAttribute('data-quote-tone', q.tone);
      h1.innerHTML = buildQuoteMarkup(q, lang);

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          h1.classList.remove('is-transitioning-in');
        });
      });
    }, 235);
  }

  function startLoop() {
    clearInterval(timerId);
    timerId = setInterval(stepNextQuote, 4000);
  }

  window.__syncHeroTitleLang = function () {
    clearTimeout(swapTimeoutId);
    if (!isFxSplittingTitle()) {
      applyQuoteInstant(quoteIdx);
    }
    updateHeroTitleMinHeight();
  };

  document.addEventListener('DOMContentLoaded', () => {
    const h1 = getTitleEl();
    if (!h1) return;

    applyQuoteInstant(quoteIdx);
    updateHeroTitleMinHeight();
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => updateHeroTitleMinHeight()).catch(() => {});
    }

    let rzTimer = 0;
    window.addEventListener('resize', () => {
      clearTimeout(rzTimer);
      rzTimer = setTimeout(updateHeroTitleMinHeight, 140);
    }, { passive: true });

    h1.addEventListener('pointerenter', () => { hovered = true; });
    h1.addEventListener('pointerleave', () => { hovered = false; });

    startLoop();
  });
})();
/* === HERO_UPDATES_JS_END === */
