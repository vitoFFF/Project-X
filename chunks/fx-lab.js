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

      if (BUILD[id] && !window.THREE) { window.__ensureThree().then(() => { if (fxStyle === id) applyFxStyle(id); }).catch(() => {}); }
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

  window.__onDomReady( () => {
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


window.__fxLabChunkLoaded = true;
