from pathlib import Path
import re

html_path = Path("index.html")
if not html_path.exists():
    raise SystemExit("Error: index.html not found in current directory.")

content = html_path.read_text(encoding="utf-8")

# If the file had duplicate documents pasted, take the cleanest single copy
matches = re.findall(r"<!DOCTYPE html>.*?</html>", content, flags=re.IGNORECASE | re.DOTALL)
if matches:
    content = matches[-1]

# 1. Add Noto Serif Georgian Google Font for beautiful Georgian book covers
content = re.sub(
    r'<link href="https://fonts\.googleapis\.com/css2\?family=Cormorant\+Garamond[^"]*" rel="stylesheet">',
    '<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,600&family=Inter:wght@400;500;600&family=Noto+Serif+Georgian:wght@500;600;700&display=swap" rel="stylesheet">',
    content
)

# 2. Fix Header CSS for HUD button horizontal alignment
content = content.replace(
    ".top{left:12px;right:68px;top:calc(env(safe-area-inset-top,0px) + 10px);display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;align-items:center}",
    ".top{left:12px;right:12px;top:calc(env(safe-area-inset-top,0px) + 10px);display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;align-items:center}"
)
content = content.replace(
    "#hb{position:fixed;z-index:7;right:12px;top:calc(env(safe-area-inset-top,0px) + 10px)}",
    "body.nohud #hb{opacity:1!important;pointer-events:auto!important;position:fixed;right:12px;top:calc(env(safe-area-inset-top,0px) + 10px);z-index:40}"
)

# 3. Move HUD button inside header flex row
old_header = """    <button class="b" id="bx">Expand View</button>
    <button class="b on" id="bd">Dossier</button>
    <button class="b pri" id="bo">Order / Pilot</button>
  </div>
</header>
<button class="b" id="hb" title="Hide or show the interface">HUD</button>"""

new_header = """    <button class="b" id="bx">Expand View</button>
    <button class="b on" id="bd">Dossier</button>
    <button class="b pri" id="bo">Order / Pilot</button>
    <button class="b" id="hb" title="Hide or show the interface">HUD</button>
  </div>
</header>"""

content = content.replace(old_header, new_header)

# 4. Replace buildBrassCornerGeo with flush luxury triangular corner guard geometry
old_corner_geo = """/* Solid brushed-brass corner guard for luxury book covers */
function buildBrassCornerGeo(thick){
  const s=new T.Shape();
  s.moveTo(0,0);s.lineTo(-0.22,0);s.lineTo(-0.048,-0.048);s.lineTo(-0.048,-0.22);s.lineTo(0,-0.22);s.closePath();
  const g=new T.ExtrudeGeometry(s,{depth:thick,bevelEnabled:true,bevelThickness:0.003,bevelSize:0.003,bevelSegments:1});
  g.rotateX(-Math.PI/2);
  g.translate(0,-thick/2,0);
  return g;
}"""

new_corner_geo = """/* Solid brushed-brass corner guard for luxury book covers */
function buildBrassCornerGeo(thick){
  const s=new T.Shape();
  s.moveTo(0,0);
  s.lineTo(-0.16,0);
  s.quadraticCurveTo(-0.08,-0.035,-0.045,-0.045);
  s.quadraticCurveTo(-0.035,-0.08,0,-0.16);
  s.closePath();
  const g=new T.ExtrudeGeometry(s,{depth:thick,bevelEnabled:true,bevelThickness:0.002,bevelSize:0.002,bevelSegments:1});
  g.rotateX(Math.PI/2);
  return g;
}"""
content = content.replace(old_corner_geo, new_corner_geo)

# 5. Fix corner placements and floating ribbon aglet
old_corners_and_ribbon = """  /* Solid Brushed-Brass Corner Guards on Bottom Board */
  const cornerGeo=buildBrassCornerGeo(0.048);
  const botC1=new T.Mesh(cornerGeo,brassMat);botC1.position.set(1.114,0.035,1.494);G.bookCase.add(botC1);addOutline(botC1,28);
  const botC2=new T.Mesh(cornerGeo,brassMat);botC2.position.set(1.114,0.035,-1.494);botC2.rotation.y=Math.PI/2;G.bookCase.add(botC2);addOutline(botC2,28);"""

new_corners_and_ribbon = """  /* Solid Brushed-Brass Corner Guards on Bottom Board */
  const cornerGeo=buildBrassCornerGeo(0.008);
  const botC1=new T.Mesh(cornerGeo,brassMat);botC1.position.set(1.11,0.014,1.49);G.bookCase.add(botC1);addOutline(botC1,28);
  const botC2=new T.Mesh(cornerGeo,brassMat);botC2.position.set(1.11,0.014,-1.49);botC2.scale.set(1,1,-1);G.bookCase.add(botC2);addOutline(botC2,28);"""
content = content.replace(old_corners_and_ribbon, new_corners_and_ribbon)

old_top_corners = """  /* Solid Brushed-Brass Corner Guards on Top Board */
  const topC1=new T.Mesh(cornerGeo,brassMat);topC1.position.set(1.114,0.376,1.494);G.cover.add(topC1);addOutline(topC1,28);
  const topC2=new T.Mesh(cornerGeo,brassMat);topC2.position.set(1.114,0.376,-1.494);topC2.rotation.y=Math.PI/2;G.cover.add(topC2);addOutline(topC2,28);"""

new_top_corners = """  /* Solid Brushed-Brass Corner Guards on Top Board */
  const topC1=new T.Mesh(cornerGeo,brassMat);topC1.position.set(1.11,0.399,1.49);G.cover.add(topC1);addOutline(topC1,28);
  const topC2=new T.Mesh(cornerGeo,brassMat);topC2.position.set(1.11,0.399,-1.49);topC2.scale.set(1,1,-1);G.cover.add(topC2);addOutline(topC2,28);"""
content = content.replace(old_top_corners, new_top_corners)

old_ribbon = """  /* Silk Ribbon Bookmark with Brushed-Brass Aglet */
  const ribCurve=new T.CatmullRomCurve3([new T.Vector3(0.66,0.19,1.43),new T.Vector3(0.68,0.14,1.54),new T.Vector3(0.71,0.04,1.64)]);
  const ribbon=new T.Mesh(new T.TubeGeometry(ribCurve,10,0.014,6,false),hbMat);
  ribbon.scale.set(1.5,0.38,1);G.bookCase.add(ribbon);
  const aglet=new T.Mesh(new T.CylinderGeometry(0.013,0.013,0.055,10),brassMat);
  aglet.rotation.x=Math.PI/2.4;aglet.position.set(0.715,0.018,1.665);G.bookCase.add(aglet);addOutline(aglet,28);"""

new_ribbon = """  /* Silk Ribbon Bookmark with Brushed-Brass Aglet */
  const ribCurve=new T.CatmullRomCurve3([new T.Vector3(0.55,0.22,1.44),new T.Vector3(0.58,0.12,1.48),new T.Vector3(0.60,0.022,1.52)]);
  const ribbon=new T.Mesh(new T.TubeGeometry(ribCurve,12,0.012,6,false),hbMat);
  ribbon.scale.set(1.5,0.35,1);G.bookCase.add(ribbon);
  const aglet=new T.Mesh(new T.CylinderGeometry(0.011,0.011,0.038,10),brassMat);
  aglet.rotation.x=Math.PI/2.8;aglet.position.set(0.605,0.014,1.535);G.bookCase.add(aglet);"""
content = content.replace(old_ribbon, new_ribbon)

# 6. Georgian Books with authentic Georgian script (titles, authors & descriptions)
old_georgian_books = """  /* Well-Known Georgian Literature Editions */
  {g:'georgian',n:"The Knight in the Panther's Skin",t:"The Knight in the Panther's Skin",a:'Shota Rustaveli',genre:'Georgian Epic',era:'c. 1200',pal:MOOD['Royal Georgian crimson'],motif:'georgian-sun',sh:'sovereignRing',mat:'gold',col:'#e5b84b',motion:'tiltedPrecession',on:'Sovereign Golden Ring',s:'Georgia’s Golden Age national epic paired with a forged solar signet ring in stately mythic precession.'},
  {g:'georgian',n:'The Right Hand of the Grand Master',t:'The Right Hand of the Grand Master',a:'Konstantine Gamsakhurdia',genre:'Historical',era:'1939',pal:MOOD['Svetitskhoveli sandstone'],motif:'caucasus-arch',sh:'platonic',mat:'gold',col:'#e0b14f',motion:'harmonicPulse',on:'Nested Platonic Crystal',s:'Inspired by architect Konstantine Arsakidze of Svetitskhoveli Cathedral: sacred polyhedral geometry suspended in brass.'},
  {g:'georgian',n:'Data Tutashkhia',t:'Data Tutashkhia',a:'Chabua Amirejibi',genre:'Philosophical',era:'1975',pal:MOOD['Caucasus slate'],motif:'caucasus-arch',sh:'blade',mat:'chrome',col:'#d9a441',motion:'pendulumSway',on:'Pendulum Blade',s:'A forged Caucasian steel pendulum poised between conscience and freedom above slate-linen binding.'},
  {g:'georgian',n:'Host and Guest',t:'Host and Guest',a:'Vazha-Pshavela',genre:'Epic Poem',era:'1893',pal:MOOD['Khevsureti pine'],motif:'georgian-sun',sh:'crescent',mat:'ivory',col:'#e6be6a',motion:'moonDrift',on:'Lunar Crescent Totem',s:'High-mountain Khevsureti ballad of sacred hospitality, suspended beneath an alpine crescent moon.'},
  {g:'georgian',n:'The First Garment',t:'The First Garment',a:'Guram Dochanashvili',genre:'Allegory',era:'1975',pal:MOOD['Kakheti indigo'],motif:'colchis-fleece',sh:'knot',mat:'gold',col:'#f2c14e',motion:'celestialBob',on:'Infinity Knot',s:'An eternal golden knot honoring Domenico’s odyssey and Dochanashvili’s timeless hymn to literature.'},
  {g:'georgian',n:'A Man Was Going Down the Road',t:'A Man Was Going Down the Road',a:'Otar Chiladze',genre:'Mythic Realism',era:'1973',pal:MOOD['Colchis Black Sea'],motif:'colchis-fleece',sh:'wave',mat:'gold',col:'#e5b94c',motion:'liquidPulse',on:'Liquid Ocean Sphere',s:'Set in ancient Colchis on the Black Sea coast, crowned by a living golden-fleece ocean sphere.'},
  {g:'georgian',n:'Kvachi Kvachantiradze',t:'Kvachi Kvachantiradze',a:'Mikheil Javakhishvili',genre:'Satire',era:'1924',pal:MOOD['Old Tbilisi burgundy'],motif:'art-deco',sh:'loupe',mat:'gold',col:'#eab94f',motion:'microSpin',on:'Brass Optical Loupe',s:'Twentieth-century Tbilisi’s sharpest picaresque classic paired with a rotating brass optical loupe.'},
  {g:'georgian',n:'Antonio and David',t:'Antonio and David',a:'Jemal Karchkhadze',genre:'Philosophical',era:'1987',pal:MOOD['Copper mine umber'],motif:'georgian-sun',sh:'armillary',mat:'amber',col:'#df8e42',motion:'calmGyro',on:'Stoic Armillary Sphere',s:'Seventeenth-century Colchis meets Renaissance inquiry in a serene counter-rotating amber armillary sphere.'},
  {g:'georgian',n:'The Hermit',t:'The Hermit',a:'Ilia Chavchavadze',genre:'Philosophical Poem',era:'1883',pal:MOOD['Kazbegi glacier'],motif:'caucasus-arch',sh:'monolith',mat:'ivory',col:'#ebd08d',motion:'precession',on:'Spice Monolith',s:'Mount Kazbek’s solitary alabaster peak distilled into a luminous ivory monolith in quiet precession.'},
  {g:'georgian',n:'Me, Grandma, Iliko and Ilarion',t:'Me, Grandma, Iliko and Ilarion',a:'Nodar Dumbadze',genre:'Classic',era:'1960',pal:MOOD['Guria emerald'],motif:'georgian-sun',sh:'chronometer',mat:'gold',col:'#f0c45a',motion:'whimsicalTick',on:'Pocket Chronometer',s:'Sunlit Guria humor and childhood warmth captured in a playful ticking brass chronometer.'}"""

new_georgian_books = """  /* Well-Known Georgian Literature Editions */
  {g:'georgian',n:'ვეფხისტყაოსანი',t:'ვეფხისტყაოსანი',a:'შოთა რუსთაველი',genre:'ქართული ეპოსი',era:'XII ს.',pal:MOOD['Royal Georgian crimson'],motif:'georgian-sun',sh:'sovereignRing',mat:'gold',col:'#e5b84b',motion:'tiltedPrecession',on:'Sovereign Golden Ring',s:'საქართველოს ოქროს ხანის ეროვნული ეპოსი — შოთა რუსთაველის „ვეფხისტყაოსანი“, მითური მოოქროვილი მზის ბეჭდის ლევიტაციით.'},
  {g:'georgian',n:'დიდოსტატის მარჯვენა',t:'დიდოსტატის კონსტანტინეს მარჯვენა',a:'კონსტანტინე გამსახურდია',genre:'ისტორიული',era:'1939',pal:MOOD['Svetitskhoveli sandstone'],motif:'caucasus-arch',sh:'platonic',mat:'gold',col:'#e0b14f',motion:'harmonicPulse',on:'Nested Platonic Crystal',s:'სვეტიცხოვლის ხუროთმოძღვარ კონსტანტინე არსაკიძის ხსოვნა: საკრალური პლატონური გეომეტრია თითბრის ჩარჩოში.'},
  {g:'georgian',n:'დათა თუთაშხია',t:'დათა თუთაშხია',a:'ჭაბუა ამირეჯიბი',genre:'რომანი',era:'1975',pal:MOOD['Caucasus slate'],motif:'caucasus-arch',sh:'blade',mat:'chrome',col:'#d9a441',motion:'pendulumSway',on:'Pendulum Blade',s:'კავკასიური ნაწრთობი ფოლადის ქანქარა სინდისსა და თავისუფლებას შორის წონასწორობაში.'},
  {g:'georgian',n:'სტუმარ-მასპინძელი',t:'სტუმარ-მასპინძელი',a:'ვაჟა-ფშაველა',genre:'პოემა',era:'1893',pal:MOOD['Khevsureti pine'],motif:'georgian-sun',sh:'crescent',mat:'ivory',col:'#e6be6a',motion:'moonDrift',on:'Lunar Crescent Totem',s:'ხევსურული სტუმართმოყვარეობისა და ადამიანობის წმინდა კანონი მთვარის ნამგლის ქვეშ.'},
  {g:'georgian',n:'სამოსელი პირველი',t:'სამოსელი პირველი',a:'გურამ დოჩანაშვილი',genre:'იგავ-რომანი',era:'1975',pal:MOOD['Kakheti indigo'],motif:'colchis-fleece',sh:'knot',mat:'gold',col:'#f2c14e',motion:'celestialBob',on:'Infinity Knot',s:'დომენიკოს ოდისეა და ლიტერატურის მარადიული სიყვარული ოქროს კვანძის ფორმით.'},
  {g:'georgian',n:'გზაზე ერთი კაცი მიდიოდა',t:'გზაზე ერთი კაცი მიდიოდა',a:'ოთარ ჭილაძე',genre:'მითური რომანი',era:'1973',pal:MOOD['Colchis Black Sea'],motif:'colchis-fleece',sh:'wave',mat:'gold',col:'#e5b94c',motion:'liquidPulse',on:'Liquid Ocean Sphere',s:'ანტიკური კოლხეთისა და შავი ზღვის მისტიკა ოქროს საწმისის წყლის სფეროში.'},
  {g:'georgian',n:'კვაჭი კვაჭანტირაძე',t:'კვაჭი კვაჭანტირაძე',a:'მიხეილ ჯავახიშვილი',genre:'სატირა',era:'1924',pal:MOOD['Old Tbilisi burgundy'],motif:'art-deco',sh:'loupe',mat:'gold',col:'#eab94f',motion:'microSpin',on:'Brass Optical Loupe',s:'თბილისის ავანტიურისტული სატირა მოტრიალე თითბრის ოპტიკური ლუპით.'},
  {g:'georgian',n:'ანტონიო და დავითი',t:'ანტონიო და დავითი',a:'ჯემალ ქარჩხაძე',genre:'ფილოსოფიური',era:'1987',pal:MOOD['Copper mine umber'],motif:'georgian-sun',sh:'armillary',mat:'amber',col:'#df8e42',motion:'calmGyro',on:'Stoic Armillary Sphere',s:'XVII საუკუნის კოლხეთისა და რენესანსის შეხვედრა ქარვის არმილარულ სფეროში.'},
  {g:'georgian',n:'განდეგილი',t:'განდეგილი',a:'ილია ჭავჭავაძე',genre:'პოემა',era:'1883',pal:MOOD['Kazbegi glacier'],motif:'caucasus-arch',sh:'monolith',mat:'ivory',col:'#ebd08d',motion:'precession',on:'Spice Monolith',s:'მყინვარწვერის თეთრი სიმშვიდე და განდეგილის სულიერი ბრძოლა სპილოსძვლის მონოლითში.'},
  {g:'georgian',n:'მე, ბებია, ილიკო და ილარიონი',t:'მე, ბებია, ილიკო და ილარიონი',a:'ნოდარ დუმბაძე',genre:'კლასიკა',era:'1960',pal:MOOD['Guria emerald'],motif:'georgian-sun',sh:'chronometer',mat:'gold',col:'#f0c45a',motion:'whimsicalTick',on:'Pocket Chronometer',s:'მზიანი გურიის სიყვარული და იუმორი მექანიკური საათის მხიარულ წიკწიკში.'}"""
content = content.replace(old_georgian_books, new_georgian_books)

# 7. Update drawCover() to use Noto Serif Georgian for Georgian typography
old_draw_typography = """  /* Header, Title & Author */
  cx.textAlign='center';cx.fillStyle=fg;cx.font='600 24px Inter,sans-serif';
  cx.fillText((cur.genre?cur.genre.toUpperCase()+' · ':'')+(cur.era?cur.era+' · ':'')+'LITERARY EDITION',w/2,138);

  const wrap=(t,mx)=>{const L=[];let l='';t.split(' ').forEach(s=>{const n=l?l+' '+s:s;if(cx.measureText(n).width>mx&&l){L.push(l);l=s}else l=n});L.push(l);return L};
  let fs=114,L;
  for(;fs>46;fs-=6){
    cx.font=`700 ${fs}px "Cormorant Garamond",Georgia,serif`;
    L=wrap(cur.t,w-210);
    if(L.length*fs*1.04<=260&&Math.max(...L.map(s=>cx.measureText(s).width))<w-190)break;
  }
  L.forEach((s,i)=>cx.fillText(s,w/2,235+i*fs*1.04));

  cx.fillStyle=f;cx.fillRect(w/2-90,486,180,3);
  cx.fillStyle=fg;cx.font='500 20px Inter,sans-serif';cx.fillText('MAGNETIC LEVITATION TARGET',w/2,975);

  let as=68;do{cx.font=`italic 600 ${as}px "Cormorant Garamond",Georgia,serif`;as-=4}while(cx.measureText(cur.a).width>w-200&&as>30);
  cx.fillText(cur.a,w/2,1115);

  cx.font='500 21px Inter,sans-serif';cx.fillText('Nº 26 · INTEGRATED LUXURY FOLIO',w/2,h-115);

  /* Emboss Bump Map */
  ebCx.fillStyle='#242424';ebCx.fillRect(0,0,w,h);
  ebCx.strokeStyle='#ffffff';ebCx.fillStyle='#ffffff';
  ebCx.lineWidth=11;ebCx.strokeRect(48,48,w-96,h-96);
  ebCx.lineWidth=3;ebCx.strokeRect(72,72,w-144,h-144);
  drawMotif(ebCx,w,h,cur.motif,'#ffffff','#ffffff',true);
  ebCx.lineWidth=4;[168,128,88].forEach((r,i)=>{ebCx.setLineDash(i===1?[14,12]:[]);ebCx.beginPath();ebCx.arc(w/2,740,r,0,7);ebCx.stroke();});
  ebCx.setLineDash([]);ebCx.beginPath();ebCx.arc(w/2,740,22,0,7);ebCx.fill();
  ebCx.textAlign='center';ebCx.font=`700 ${fs}px "Cormorant Garamond",Georgia,serif`;
  L.forEach((s,i)=>ebCx.fillText(s,w/2,235+i*fs*1.04));
  ebCx.font=`italic 600 ${as}px "Cormorant Garamond",Georgia,serif`;ebCx.fillText(cur.a,w/2,1115);

  /* Roughness Map */
  rgCx.fillStyle='#dedede';rgCx.fillRect(0,0,512,704);
  rgCx.save();rgCx.scale(0.5,0.5);
  rgCx.strokeStyle='#2a2a2a';rgCx.fillStyle='#2a2a2a';
  rgCx.lineWidth=11;rgCx.strokeRect(48,48,w-96,h-96);
  rgCx.lineWidth=4;[168,128,88].forEach((r,i)=>{rgCx.setLineDash(i===1?[14,12]:[]);rgCx.beginPath();rgCx.arc(w/2,740,r,0,7);rgCx.stroke();});
  rgCx.setLineDash([]);rgCx.textAlign='center';
  rgCx.font=`700 ${fs}px "Cormorant Garamond",Georgia,serif`;
  L.forEach((s,i)=>rgCx.fillText(s,w/2,235+i*fs*1.04));
  rgCx.restore();

  /* Spine Texture */
  spCx.clearRect(0,0,256,1024);
  spCx.fillStyle=cloth||c2;spCx.fillRect(0,0,256,1024);
  spCx.strokeStyle=ac;spCx.lineWidth=6;spCx.strokeRect(18,22,220,980);
  spCx.save();spCx.translate(128,512);spCx.rotate(Math.PI/2);
  spCx.fillStyle=ac;spCx.textAlign='center';spCx.textBaseline='middle';
  let sfs=54;do{spCx.font=`700 ${sfs}px "Cormorant Garamond",Georgia,serif`;sfs-=3}while(spCx.measureText(cur.t).width>390&&sfs>24);
  spCx.fillText(cur.t,0,0);
  spCx.restore();
  spCx.fillStyle=fg;spCx.textAlign='center';spCx.font='600 24px Inter,sans-serif';
  spCx.fillText('Nº 26',128,940);
  spCx.font='500 20px "Cormorant Garamond",serif';
  spCx.fillText(cur.a.split(' ').slice(-1)[0].toUpperCase(),128,95);"""

new_draw_typography = """  /* Header, Title & Author */
  const isGeo=cur.g==='georgian'||/[\\u10A0-\\u10FF]/.test(cur.t);
  const titleFont=isGeo?'"Noto Serif Georgian","Cormorant Garamond",Georgia,serif':'"Cormorant Garamond",Georgia,serif';
  const authorFont=isGeo?'"Noto Serif Georgian","Cormorant Garamond",Georgia,serif':'"Cormorant Garamond",Georgia,serif';

  cx.textAlign='center';cx.fillStyle=fg;cx.font='600 24px Inter,sans-serif';
  const hdrTxt=isGeo?((cur.genre?cur.genre+' · ':'')+(cur.era?cur.era+' · ':'')+'ქართული გამოცემა'):((cur.genre?cur.genre.toUpperCase()+' · ':'')+(cur.era?cur.era+' · ':'')+'LITERARY EDITION');
  cx.fillText(hdrTxt,w/2,138);

  const wrap=(t,mx)=>{const L=[];let l='';t.split(' ').forEach(s=>{const n=l?l+' '+s:s;if(cx.measureText(n).width>mx&&l){L.push(l);l=s}else l=n});L.push(l);return L};
  let fs=isGeo?92:114,L;
  for(;fs>42;fs-=4){
    cx.font=`700 ${fs}px ${titleFont}`;
    L=wrap(cur.t,w-210);
    if(L.length*fs*1.06<=270&&Math.max(...L.map(s=>cx.measureText(s).width))<w-190)break;
  }
  L.forEach((s,i)=>cx.fillText(s,w/2,235+i*fs*1.06));

  cx.fillStyle=f;cx.fillRect(w/2-90,486,180,3);
  cx.fillStyle=fg;cx.font='500 20px Inter,sans-serif';
  cx.fillText(isGeo?'მაგნიტური ლევიტაციის სამიზნე':'MAGNETIC LEVITATION TARGET',w/2,975);

  let as=isGeo?58:68;do{cx.font=isGeo?`600 ${as}px ${authorFont}`:`italic 600 ${as}px "Cormorant Garamond",Georgia,serif`;as-=3}while(cx.measureText(cur.a).width>w-200&&as>28);
  cx.fillText(cur.a,w/2,1115);

  cx.font='500 21px Inter,sans-serif';
  cx.fillText(isGeo?'Nº 26 · ინტეგრირებული მდიდრული ფოლიო':'Nº 26 · INTEGRATED LUXURY FOLIO',w/2,h-115);

  /* Emboss Bump Map */
  ebCx.fillStyle='#242424';ebCx.fillRect(0,0,w,h);
  ebCx.strokeStyle='#ffffff';ebCx.fillStyle='#ffffff';
  ebCx.lineWidth=11;ebCx.strokeRect(48,48,w-96,h-96);
  ebCx.lineWidth=3;ebCx.strokeRect(72,72,w-144,h-144);
  drawMotif(ebCx,w,h,cur.motif,'#ffffff','#ffffff',true);
  ebCx.lineWidth=4;[168,128,88].forEach((r,i)=>{ebCx.setLineDash(i===1?[14,12]:[]);ebCx.beginPath();ebCx.arc(w/2,740,r,0,7);ebCx.stroke();});
  ebCx.setLineDash([]);ebCx.beginPath();ebCx.arc(w/2,740,22,0,7);ebCx.fill();
  ebCx.textAlign='center';ebCx.font=`700 ${fs}px ${titleFont}`;
  L.forEach((s,i)=>ebCx.fillText(s,w/2,235+i*fs*1.06));
  ebCx.font=isGeo?`600 ${as}px ${authorFont}`:`italic 600 ${as}px "Cormorant Garamond",Georgia,serif`;
  ebCx.fillText(cur.a,w/2,1115);

  /* Roughness Map */
  rgCx.fillStyle='#dedede';rgCx.fillRect(0,0,512,704);
  rgCx.save();rgCx.scale(0.5,0.5);
  rgCx.strokeStyle='#2a2a2a';rgCx.fillStyle='#2a2a2a';
  rgCx.lineWidth=11;rgCx.strokeRect(48,48,w-96,h-96);
  rgCx.lineWidth=4;[168,128,88].forEach((r,i)=>{rgCx.setLineDash(i===1?[14,12]:[]);rgCx.beginPath();rgCx.arc(w/2,740,r,0,7);rgCx.stroke();});
  rgCx.setLineDash([]);rgCx.textAlign='center';
  rgCx.font=`700 ${fs}px ${titleFont}`;
  L.forEach((s,i)=>rgCx.fillText(s,w/2,235+i*fs*1.06));
  rgCx.restore();

  /* Spine Texture */
  spCx.clearRect(0,0,256,1024);
  spCx.fillStyle=cloth||c2;spCx.fillRect(0,0,256,1024);
  spCx.strokeStyle=ac;spCx.lineWidth=6;spCx.strokeRect(18,22,220,980);
  spCx.save();spCx.translate(128,512);spCx.rotate(Math.PI/2);
  spCx.fillStyle=ac;spCx.textAlign='center';spCx.textBaseline='middle';
  let sfs=isGeo?46:54;do{spCx.font=`700 ${sfs}px ${titleFont}`;sfs-=3}while(spCx.measureText(cur.t).width>410&&sfs>22);
  spCx.fillText(cur.t,0,0);
  spCx.restore();
  spCx.fillStyle=fg;spCx.textAlign='center';spCx.font='600 24px Inter,sans-serif';
  spCx.fillText('Nº 26',128,940);
  spCx.font=`500 20px ${authorFont}`;
  spCx.fillText(cur.a.split(' ').slice(-1)[0],128,95);"""
content = content.replace(old_draw_typography, new_draw_typography)

# 8. Add Noto Serif Georgian to font loading
old_font_load = """Promise.all([
  document.fonts.load('700 100px "Cormorant Garamond"'),
  document.fonts.load('italic 600 60px "Cormorant Garamond"'),
  document.fonts.load('600 22px Inter')
]).then(drawCover).catch(()=>{});"""

new_font_load = """Promise.all([
  document.fonts.load('700 100px "Cormorant Garamond"'),
  document.fonts.load('italic 600 60px "Cormorant Garamond"'),
  document.fonts.load('700 80px "Noto Serif Georgian"'),
  document.fonts.load('600 50px "Noto Serif Georgian"'),
  document.fonts.load('600 22px Inter')
]).then(drawCover).catch(()=>{});"""
content = content.replace(old_font_load, new_font_load)

# Write updated index.html
html_path.write_text(content.strip() + "\n", encoding="utf-8")
print("Successfully updated index.html:")
print("  1. HUD button aligned horizontally inside header button row.")
print("  2. Fixed book 3D issue: flush luxury brass corner caps & grounded ribbon aglet.")
print("  3. Added Noto Serif Georgian with authentic Georgian lettering across covers and spines.")