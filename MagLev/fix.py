from pathlib import Path
import shutil
import subprocess
import tempfile

p = Path(r"c:\Users\vito\Desktop\Personal Website\MagLev\index.html")
text = p.read_text(encoding="utf-8")

def must_replace(src: str, old: str, new: str, label: str) -> str:
    if old not in src:
        raise SystemExit(f"Could not find target block for: {label}")
    return src.replace(old, new, 1)

# 1. Remove '+' hotspots overlay, toggle button, and hint from Buy page
text = must_replace(text, '<div class="sf-hotspots" id="sfHotspots"></div>', '', 'sfHotspots div')
text = must_replace(text, '<button class="sf-tbtn on" id="sfToggleHs" title="Toggle hotspots">◉</button>', '', 'sfToggleHs btn')
text = must_replace(text, '<span><b>Tap a +</b> hotspot</span>', '', 'hotspot hint')

text = must_replace(
    text,
    'let buyOpen=false,sfShowHotspots=true,sfActiveDetail=-1;',
    'let buyOpen=false,sfShowHotspots=false,sfActiveDetail=-1;',
    'sfShowHotspots flag'
)

text = must_replace(
    text,
    """  $('#sfHotspots').innerHTML=SF_DETAILS.map((d,i)=>`
    <button class="sf-hs" data-hs="${i}" title="${d.title}">+</button>
  `).join('');""",
    '',
    'buildStorefrontControls sfHotspots'
)

text = must_replace(
    text,
    """$('#sfHotspots').onclick=e=>{
  const btn=e.target.closest('.sf-hs');if(!btn)return;
  focusDetail(+btn.dataset.hs);
};""",
    '',
    'sfHotspots onclick'
)

text = must_replace(
    text,
    """$('#sfToggleHs').onclick=function(){
  sfShowHotspots=!sfShowHotspots;
  this.classList.toggle('on',sfShowHotspots);
  $('#sfHotspots').style.display=sfShowHotspots?'block':'none';
  if(!sfShowHotspots)$('#sfHsTip').classList.remove('show');
};""",
    '',
    'sfToggleHs onclick'
)

# 2. Make FOUNDERS' COLLECTION panel collapsible & default closed, with 1984 as 01/04
collapse_css = """
.hero-eyebrow{cursor:pointer;user-select:none}
.hero-eyebrow-right{display:inline-flex;align-items:center;gap:7px}
.hero-chev{width:13px;height:13px;color:#d4bd8d;transition:transform .25s ease;transform:rotate(180deg)}
.hero-panel.collapsed{width:auto;min-width:252px;padding:10px 16px;border-radius:999px}
.hero-panel.collapsed .hero-chev{transform:rotate(0deg)}
.hero-panel.collapsed .hero-body{display:none}
</style>"""
text = must_replace(text, "</style>", collapse_css, "collapse css")

hero_start = '<section class="hero-panel hud" id="heroPanel" aria-label="Featured Nº 26 collector edition">'
hero_end = '</section>'
s_idx = text.find(hero_start)
e_idx = text.find(hero_end, s_idx)
if s_idx == -1 or e_idx == -1:
    raise SystemExit("Could not find #heroPanel section")

new_hero = """<section class="hero-panel hud collapsed" id="heroPanel" aria-label="Featured Nº 26 collector edition">
  <div class="hero-eyebrow" id="heroToggle" role="button" tabindex="0" aria-expanded="false" title="Expand or collapse Founders' Collection">
    <span class="status"><i></i> FOUNDERS' COLLECTION</span>
    <span class="hero-eyebrow-right">
      <b class="hero-number" id="heroNo">01 / 04</b>
      <svg class="hero-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
    </span>
  </div>
  <div class="hero-body" id="heroBody">
    <div class="hero-kicker" id="heroKicker">FOUNDERS' EDITION · 01</div>
    <h1 id="heroTitle">Nineteen Eighty-Four</h1>
    <div class="hero-author" id="heroAuthor">GEORGE ORWELL</div>
    <p class="hero-copy" id="heroCopy">Twelve articulated shutter blades breathing around a crimson optical retina inside brutalist counter-rotating gimbals.</p>
    <div class="hero-object"><span>LEVITATING ARTIFACT</span><strong id="heroObject">PANOPTICON MECHANICAL IRIS</strong></div>
    <div class="hero-commercial"><div class="hero-price"><small>COLLECTOR EDITION</small><strong>$189</strong><em>repulsive maglev</em></div></div>
    <div class="hero-actions">
      <button class="b pri" id="heroReserve">Configure &amp; Buy ↗</button>
      <button class="b" id="heroDossier">Inspect Internals</button>
    </div>
    <div class="hero-choices" aria-label="Featured editions">
      <button class="hero-choice on" data-featured="1984">01 · 1984</button>
      <button class="hero-choice" data-featured="Little Prince">02 · ROSE</button>
      <button class="hero-choice" data-featured="The Great Gatsby">03 · GATSBY</button>
      <button class="hero-choice" data-featured="ვეფხისტყაოსანი">04 · PANTHER</button>
    </div>
    <div class="hero-foot">28 MM EQUILIBRIUM FLOAT · CLOSED-LOOP PID MAGLEV</div>
  </div>
</section>"""

text = text[:s_idx] + new_hero + text[e_idx + len(hero_end):]

# 3. Set 1984 as default edition + add collapse toggle listener
text = must_replace(
    text,
    "const FEATURED = ['Little Prince','The Great Gatsby','ვეფხისტყაოსანი'];",
    "const FEATURED = ['1984','Little Prince','The Great Gatsby','ვეფხისტყაოსანი'];",
    "FEATURED list"
)

text = must_replace(
    text,
    "const defaultEditionIndex=B.findIndex(b=>b.n==='Little Prince');",
    "const defaultEditionIndex=B.findIndex(b=>b.n==='1984');",
    "defaultEditionIndex"
)

text = must_replace(
    text,
    "const wrd=B.map((b,i)=>[b,i]).filter(([b])=>b.g!=='georgian').sort((a,b)=>rank(['Little Prince','The Great Gatsby'],a[0])-rank(['Little Prince','The Great Gatsby'],b[0])).map(([b,i])=>mkItem(b,i)).join('');",
    "const wrd=B.map((b,i)=>[b,i]).filter(([b])=>b.g!=='georgian').sort((a,b)=>rank(['1984','Little Prince','The Great Gatsby'],a[0])-rank(['1984','Little Prince','The Great Gatsby'],b[0])).map(([b,i])=>mkItem(b,i)).join('');",
    "book menu rank"
)

text = must_replace(
    text,
    "$('#heroNo').textContent=featureIndex>=0?`0${featureIndex+1} / 03`:'ATELIER';",
    "$('#heroNo').textContent=featureIndex>=0?`0${featureIndex+1} / 0${FEATURED.length}`:'ATELIER';",
    "heroNo count"
)

hero_toggle_js = """
const heroPanel=$('#heroPanel'),heroToggle=$('#heroToggle');
const toggleHero=()=>{
  const collapsed=heroPanel.classList.toggle('collapsed');
  heroToggle.setAttribute('aria-expanded',String(!collapsed));
};
heroToggle.addEventListener('click',toggleHero);
heroToggle.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();toggleHero();}});
document.querySelectorAll('[data-featured]').forEach"""

text = must_replace(text, "document.querySelectorAll('[data-featured]').forEach", hero_toggle_js, "heroToggle js")

p.write_text(text, encoding="utf-8")
print("Updated index.html successfully.")

script_code = text.split("<script>")[1].rsplit("</script>", 1)[0]
if shutil.which("node"):
    with tempfile.NamedTemporaryFile("w", suffix=".js", encoding="utf-8", delete=False) as tf:
        tf.write(script_code)
        tmp_path = tf.name
    res = subprocess.run(["node", "--check", tmp_path], capture_output=True, text=True)
    Path(tmp_path).unlink(missing_ok=True)
    print("Node syntax check:", "PASSED (0 errors)" if res.returncode == 0 else res.stderr)