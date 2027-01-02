/* Site content: diagrams, simulations, notes, interview questions and the first set of calculators. */
const $=id=>document.getElementById(id);
const RM=window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ================= Diagram helpers (SVG figures) ================= */
const svg=(t,b)=>`<svg class="dg" viewBox="0 0 420 230" role="img" aria-label="${t}">${b}</svg>`;
const R=(x,y,w,h,c='st')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" class="o ${c}"/>`;
const P=(pts,c='st')=>`<polygon points="${pts}" class="o ${c}"/>`;
const A=(x1,y1,x2,y2)=>`<path d="M${x1} ${y1}L${x2} ${y2}" class="ar"/>`;
const T=(x,y,t,a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}">${t}</text>`;
const L=(x,y,tx,ty,t)=>`<path d="M${x} ${y}L${tx} ${ty}" class="ld"/><circle cx="${x}" cy="${y}" r="2.5" class="dot"/><text x="${tx+(tx<x?-3:3)}" y="${ty+4}" text-anchor="${tx<x?'end':'start'}" class="lbt">${t}</text>`;

const FIG={
casting:()=>svg('Sand casting mould, cross-section',
  R(80,70,200,45,'sand')+R(80,115,200,50,'sand')+'<path d="M70 115H290" class="dash"/>'+
  R(140,100,90,30,'hot')+R(104,60,14,65,'hot')+P('92,40 130,40 118,60 104,60','hot')+R(111,115,29,12,'hot')+R(206,68,14,32,'hot')+
  A(111,14,111,36)+T(124,22,'Molten metal pour','start')+
  L(97,46,78,50,'Pouring basin')+L(104,95,78,95,'Sprue')+L(120,121,78,135,'Runner')+
  L(220,80,300,62,'Riser')+L(270,92,300,92,'Cope (upper)')+L(230,115,300,115,'Part cavity')+L(270,150,300,150,'Drag (lower)')),
forging:()=>svg('Open-die forging',
  R(110,175,180,35,'dk')+R(140,160,120,15,'st')+P('150,130 250,130 255,160 145,160','hot')+R(150,100,100,30,'st')+R(190,30,20,70,'st')+
  A(200,8,200,28)+
  L(200,55,300,42,'Ram')+L(240,115,300,105,'Upper die')+L(250,146,300,150,'Hot billet')+L(150,167,100,160,'Lower die')+L(120,192,90,200,'Anvil')),
sheet:()=>svg('Punching a blank from sheet metal',
  R(80,140,110,60,'dk')+R(230,140,110,60,'dk')+R(60,128,280,12,'st')+R(80,112,100,16,'br')+R(240,112,100,16,'br')+R(195,40,30,88,'st')+
  A(210,12,210,38)+
  L(210,60,300,48,'Punch')+L(120,120,85,95,'Blank holder')+L(330,134,297,105,'Sheet')+L(95,175,70,182,'Die')+L(210,190,250,218,'Die opening (clearance)')),
turning:()=>svg('Turning on a lathe',
  R(15,60,40,100,'dk')+R(55,70,30,80,'dk')+R(85,80,10,14,'st')+R(85,136,10,14,'st')+R(95,85,105,60,'st')+R(200,95,95,40,'st')+
  R(225,40,60,28,'dk')+P('232,68 260,68 238,95','br')+P('295,107 320,115 295,123','dk')+R(320,95,50,40,'dk')+
  '<path d="M115 80Q145 55 180 80" class="ar"/>'+T(148,50,'Spindle rotation')+A(262,165,192,165)+T(228,182,'Feed along the axis')+
  L(70,72,57,40,'Chuck')+L(150,145,112,205,'Workpiece')+L(262,52,305,34,'Cutting tool')+L(350,98,352,62,'Tailstock')),
milling:()=>svg('End milling a slot',
  R(60,170,260,16,'dk')+R(110,130,180,40,'st')+R(190,130,24,22,'air')+R(175,28,54,24,'dk')+R(193,52,18,33,'dk')+R(194,85,16,67,'br')+
  '<path d="M194 100l16-8M194 112l16-8M194 124l16-8M194 136l16-8" class="o"/>'+P('218,132 226,127 228,136','hot')+P('180,134 172,128 170,138','hot')+
  '<path d="M165 26Q202 4 239 26" class="ar"/>'+A(125,205,215,205)+T(170,223,'Table feed')+
  L(229,40,275,38,'Spindle')+L(210,100,275,100,'End mill')+L(228,134,275,130,'Chips')+L(130,150,92,118,'Workpiece')+L(80,178,50,200,'Table')),
drilling:()=>svg('Drilling a hole',
  R(60,180,280,14,'dk')+R(100,140,200,40,'st')+R(194,140,12,40,'air')+R(192,15,16,25,'dk')+R(180,40,40,30,'dk')+R(194,70,12,95,'br')+
  '<path d="M194 85l12-6M194 100l12-6M194 115l12-6M194 130l12-6M194 145l12-6" class="o"/>'+P('208,138 216,130 218,140','hot')+P('192,138 184,131 182,141','hot')+
  '<path d="M165 28Q200 6 235 28" class="ar"/>'+A(130,50,130,112)+T(130,128,'Feed')+
  L(220,55,275,45,'Chuck')+L(206,100,275,100,'Drill bit (flutes)')+L(216,134,275,128,'Chips')+L(200,165,275,165,'Drilled hole')+L(120,160,95,205,'Workpiece')),
welding:()=>svg('MIG welding two plates',
  R(50,150,125,22,'st')+R(225,150,125,22,'st')+'<ellipse cx="200" cy="150" rx="34" ry="11" class="o hot"/>'+'<ellipse cx="200" cy="122" rx="52" ry="32" class="gas"/>'+
  P('250,25 280,40 222,112 205,100','dk')+'<path d="M214 106L200 142" class="o" stroke-width="3"/>'+
  P('200,131 204,139 213,140 206,146 208,154 200,149 192,154 194,146 187,140 196,139','yel')+A(150,198,90,198)+T(120,216,'Travel direction')+
  L(268,32,305,26,'Torch nozzle')+L(211,114,305,92,'Filler wire')+L(250,122,305,128,'Shielding gas')+L(228,156,305,190,'Weld pool and bead')+L(90,150,70,125,'Base metal')),
printing:()=>svg('FDM 3D printing',
  R(70,185,280,12,'dk')+R(140,120,140,65,'st')+`<path d="${[...Array(12)].map((_,i)=>`M140 ${125+i*5}H280`).join('')}" class="o thin"/>`+
  R(185,50,50,30,'dk')+R(202,80,16,22,'br')+P('202,102 218,102 210,114','hot')+'<path d="M210 50V12" class="o" stroke-width="3"/>'+R(165,116,45,4,'hot')+
  L(210,25,255,20,'Filament')+L(235,62,285,58,'Extruder')+L(218,92,285,92,'Hot end (melts plastic)')+L(212,108,285,118,'Nozzle (0.4 mm)')+L(280,160,305,160,'Printed layers')+L(100,191,78,215,'Build plate')),
heat:()=>svg('Hardening and tempering cycle',
  '<path d="M50 20V190H400" class="axis"/><path d="M50 185L120 65H200L225 185L275 115H335L380 185" class="curve"/>'+
  T(100,140,'Heat','start')+T(160,52,'Soak at austenitising temperature')+T(205,125,'Quench','end')+T(305,102,'Temper (reheat)')+T(355,175,'Air cool','end')+
  T(225,212,'Time')+'<text transform="rotate(-90 18 105)" x="18" y="105" text-anchor="middle">Temperature</text>'),
finish:()=>svg('Coating layers and surface roughness',
  R(40,150,220,50,'st')+R(40,138,220,12,'br')+R(40,122,220,16,'sky')+'<path d="M40 122q10 -7 20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0" class="o"/>'+
  L(255,178,290,182,'Substrate (base metal)')+L(255,144,290,148,'Plating / anodised')+L(255,130,290,112,'Paint / powder coat')+L(100,118,130,80,'Surface roughness (Ra)'))
};

/* ================= Extra drawing helpers ================= */
const svgW=(t,b,w,h)=>`<svg class="dg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${t}">${b}</svg>`;
const C=(cx,cy,r,c='st')=>`<circle cx="${cx}" cy="${cy}" r="${r}" class="o ${c}"/>`;
const Ln=(x1,y1,x2,y2,c='')=>`<path d="M${x1} ${y1}L${x2} ${y2}" class="o ${c}"/>`;
const Pa=(d,c='')=>`<path d="${d}" class="o ${c}"/>`;
const T2=(x,y,t,a='middle',fs=11,w=400)=>`<text x="${x}" y="${y}" text-anchor="${a}" style="font-size:${fs}px;font-weight:${w}">${t}</text>`;
const RA=(cx,cy,r,a1,a2)=>{const p=a=>[cx+r*Math.cos(a*Math.PI/180),cy+r*Math.sin(a*Math.PI/180)],[x1,y1]=p(a1),[x2,y2]=p(a2),d=a2-a1;return `<path d="M${x1.toFixed(1)} ${y1.toFixed(1)}A${r} ${r} 0 ${Math.abs(d)>180?1:0} ${d>0?1:0} ${x2.toFixed(1)} ${y2.toFixed(1)}" class="ar"/>`};
const Bar=(x1,y1,x2,y2,w=10,col='#9fb3c2')=>`<path d="M${x1} ${y1}L${x2} ${y2}" style="stroke:#14222e;stroke-width:${w+3};stroke-linecap:round;fill:none"/><path d="M${x1} ${y1}L${x2} ${y2}" style="stroke:${col};stroke-width:${w};stroke-linecap:round;fill:none"/>`;
const Gr=(cx,cy,r,n,c='st')=>{const d=(Math.PI*r/n).toFixed(2);return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#6b8296" stroke-width="9" stroke-dasharray="${d} ${d}"/><circle cx="${cx}" cy="${cy}" r="${r-4.5}" class="o ${c}"/><circle cx="${cx}" cy="${cy}" r="5" class="o air"/>`};
const Sp=(x1,y1,x2,y2,n=6,w=7)=>{const dx=x2-x1,dy=y2-y1,len=Math.hypot(dx,dy),ux=dx/len,uy=dy/len,px=-uy,py=ux,pad=len*.12;let d=`M${x1} ${y1}L${(x1+ux*pad).toFixed(1)} ${(y1+uy*pad).toFixed(1)}`;for(let i=0;i<n;i++){const t=pad+(len-2*pad)*(i+.5)/n,s=i%2?-w:w;d+=`L${(x1+ux*t+px*s).toFixed(1)} ${(y1+uy*t+py*s).toFixed(1)}`}d+=`L${(x2-ux*pad).toFixed(1)} ${(y2-uy*pad).toFixed(1)}L${x2} ${y2}`;return `<path d="${d}" class="o"/>`};
const Hatch=(x,y,w)=>`<path d="${Array.from({length:Math.floor(w/8)},(_,i)=>`M${x+i*8} ${y}l-6 8`).join('')}" class="o thin"/>`;
const Iso=(x,y,w,h,d,cls='st',rx=0)=>{const dx=d,dy=-d*.55;return P(`${x},${y} ${x+dx},${y+dy} ${x+w+dx},${y+dy} ${x+w},${y}`,'sky')+P(`${x+w},${y} ${x+w+dx},${y+dy} ${x+w+dx},${y+h+dy} ${x+w},${y+h}`,'dk')+`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" class="o ${cls}"/>`};
const Flow=(t,items,o={})=>{const n=items.length,gap=18,w=(840-gap*(n-1))/n,y=14,h=62;let s='';
  items.forEach((it,i)=>{const x=i*(w+gap),[a,b]=it.split('|');
    s+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" class="bx"/>`+(b?T2(x+w/2,y+30,a,'middle',13,600)+T2(x+w/2,y+48,b,'middle',13,600):T2(x+w/2,y+40,a,'middle',13,600));
    if(o.num)s+=`<circle cx="${x+12}" cy="${y+12}" r="9" fill="#0b7fa6"/><text x="${x+12}" y="${y+16}" text-anchor="middle" style="font-size:11px;font-weight:600;fill:#fff">${i+1}</text>`;
    if(i<n-1)s+=`<path d="M${x+w+1} ${y+h/2}H${x+w+gap-3}" class="ar"/>`});
  let H=y+h+12;
  if(o.loop){const [f,tt,lab]=o.loop,xf=f*(w+gap)+w/2,xt=tt*(w+gap)+w/2,yy=y+h;s+=`<path d="M${xf} ${yy}V${yy+24}H${xt}V${yy+3}" class="ar"/>`+T2((xf+xt)/2,yy+42,lab,'middle',12);H=yy+54}
  return svgW(t,s,840,H)};

/* ================= Design figures ================= */
const BELTPATH='M108.8 76.2L317.2 94.1A26 26 0 0 1 317.2 145.9L108.8 163.8A44 44 0 0 1 108.8 76.2Z';
Object.assign(FIG,{
/* ---- machine elements ---- */
gear:()=>svg('Spur gear pair',
  Gr(120,115,40,16,'br')+Gr(222,115,62,24,'st')+RA(120,115,26,205,335)+RA(222,115,44,-30,-150)+
  L(112,88,115,30,'Pinion (driver)')+L(160,115,218,40,'Teeth in mesh')+L(250,160,300,200,'Gear (driven)')+T2(210,224,'Gears turn in opposite directions')),
belt:()=>svg('Belt drive',
  `<path d="${BELTPATH}" class="o" style="stroke-width:5;fill:#eef2f4"/>`+C(105,120,40,'st')+C(105,120,8,'dk')+C(315,120,23,'st')+C(315,120,5,'dk')+
  RA(105,120,24,200,330)+RA(315,120,14,200,330)+T2(210,126,'Speed ratio = D2 ÷ D1','middle',11,600)+
  L(100,92,110,44,'Driver pulley')+L(318,105,330,60,'Driven pulley')+L(210,85,228,26,'Slack side')+L(230,154,262,194,'Tight side')+
  `<path d="M105 202V214M315 202V214M105 208H315" class="ld"/>`+T2(210,224,'Centre distance C')),
chain:()=>svg('Chain drive',
  `<path d="${BELTPATH}" fill="none" stroke="#14222e" stroke-width="5" stroke-dasharray="7 3"/>`+Gr(105,120,39,18,'st')+Gr(315,120,22,11,'st')+
  T2(210,126,'No slip: ratio = N2 ÷ N1','middle',11,600)+
  L(100,92,110,44,'Drive sprocket')+L(318,105,330,60,'Driven sprocket')+L(210,85,228,26,'Roller chain')+L(230,154,262,194,'Tight side')),
cam:()=>svg('Cam and follower',
  C(200,150,42,'br')+C(214,150,5,'dk')+R(194,16,12,76,'st')+R(176,48,18,22,'dk')+R(206,48,18,22,'dk')+R(186,12,28,6,'dk')+Sp(200,18,200,48,5,9)+C(200,100,8,'st')+RA(214,150,60,20,160)+
  L(206,34,265,34,'Return spring')+L(224,60,265,60,'Guide')+L(206,82,265,84,'Follower rod')+L(208,100,265,110,'Roller')+L(175,165,120,200,'Cam (eccentric disc)')+L(214,150,300,166,'Camshaft axis')+
  T2(20,70,'Follower lift','start',11,600)+T2(20,86,'= 2 × eccentricity','start')),
crank:()=>svg('Slider-crank mechanism',
  R(250,120,150,8,'st')+R(250,172,150,8,'st')+R(392,120,8,60,'st')+R(296,128,96,44,'gas')+R(268,128,28,44,'dk')+
  `<circle cx="110" cy="150" r="38" class="dash"/>`+Bar(110,150,134.4,120.9,12,'#e0b05c')+Bar(134.4,120.9,281.5,150,8,'#9fb3c2')+
  C(110,150,7,'dk')+C(134.4,120.9,5,'br')+C(281.5,150,5,'br')+
  L(110,150,70,200,'Crankshaft')+L(122,135,80,95,'Crank arm')+L(134,121,175,74,'Crank pin')+L(205,135,218,99,'Connecting rod')+L(282,135,312,64,'Piston')+L(345,120,345,100,'Cylinder')+L(345,160,350,200,'Gas pressure')+
  T2(210,222,'Stroke = 2 × crank radius')),
fourbar:()=>svg('Four-bar linkage',
  R(110,190,260,8,'dk')+Hatch(112,198,256)+Bar(150,190,120,140,10,'#e0b05c')+Bar(120,140,290,100,8,'#9fb3c2')+Bar(340,190,290,100,10,'#9fb3c2')+
  C(150,190,6,'dk')+C(340,190,6,'dk')+C(120,140,5,'br')+C(290,100,5,'br')+RA(150,190,70,-150,-110)+
  L(135,165,80,170,'Crank')+L(205,120,208,64,'Coupler')+L(315,145,353,130,'Rocker')+L(290,100,333,60,'Pivot')+L(240,194,243,222,'Fixed frame (ground link)')),
jack:()=>svg('Screw jack',
  R(100,196,220,14,'dk')+P('135,196 285,196 262,140 158,140','st')+R(168,118,84,24,'br')+R(198,46,24,132,'st')+
  `<path d="${Array.from({length:10},(_,i)=>`M198 ${62+i*12}l24 -6`).join('')}" class="o thin"/>`+
  R(176,34,68,12,'dk')+A(210,6,210,32)+T2(222,20,'Load W','start',11,600)+R(104,66,212,9,'br')+C(104,70,6,'dk')+C(316,70,6,'dk')+A(330,42,330,64)+T2(338,46,'Effort P','start',11,600)+
  L(130,70,80,44,'Handle')+L(184,40,130,18,'Load cup')+L(222,110,303,114,'Screw spindle')+L(250,130,313,154,'Nut')+L(270,170,313,184,'Body (frame)')+L(110,203,60,222,'Base')),
clutch:()=>svg('Friction clutch',
  R(15,108,90,14,'dk')+R(105,52,30,126,'dk')+R(142,60,10,110,'br')+R(140,100,14,30,'dk')+R(158,52,26,126,'st')+Sp(184,70,236,70,5,7)+Sp(184,160,236,160,5,7)+R(236,46,12,138,'dk')+R(148,108,262,14,'st')+R(250,96,14,38,'br')+
  A(330,52,268,96)+T2(300,44,'Release fork','start',11,600)+
  L(40,108,43,42,'Engine shaft')+L(120,60,100,24,'Flywheel')+L(147,66,163,34,'Friction disc (lined)')+L(171,170,150,206,'Pressure plate')+L(210,160,233,200,'Springs')+L(242,184,293,214,'Clutch cover')+L(390,115,380,160,'To gearbox')),
hyd:()=>svg('Hydraulic cylinder',
  R(70,92,194,60,'st')+R(76,98,182,48,'air')+R(76,98,92,48,'sky')+R(168,98,12,48,'dk')+R(58,92,12,60,'dk')+R(264,92,12,60,'dk')+R(180,114,160,16,'st')+R(340,106,30,32,'dk')+R(90,70,16,22,'dk')+R(226,70,16,22,'dk')+
  A(98,42,98,68)+T2(106,38,'Oil in (pressure p)','start',11,600)+A(234,68,234,44)+T2(240,40,'Oil out','start',11,600)+
  A(372,122,412,122)+T2(392,110,'F','middle',12,600)+`<path d="M40 98V146M36 98H44M36 146H44" class="ld"/>`+T2(34,126,'D','end',11,600)+T2(122,126,'Pressurised oil','middle',10)+
  L(120,152,123,194,'Barrel')+L(174,146,177,200,'Piston')+L(300,130,303,174,'Piston rod')+L(270,152,288,214,'End cap and seal')+T2(210,226,'F = p × A, where A = π D² ÷ 4','middle',12,600)),
shaft:()=>svg('Shaft, bearings, key and coupling',
  R(50,144,90,12,'dk')+R(62,92,60,54,'dk')+C(92,104,5,'air')+C(92,128,5,'air')+R(250,144,90,12,'dk')+R(262,92,60,54,'dk')+C(292,104,5,'air')+C(292,128,5,'air')+
  R(170,72,32,88,'br')+R(20,108,330,16,'st')+R(180,104,14,7,'hot')+R(350,98,28,36,'br')+R(380,98,28,36,'br')+R(364,104,30,5,'dk')+
  L(40,116,43,184,'Shaft')+L(92,95,103,54,'Bearing in housing')+L(172,78,175,34,'Gear')+L(187,104,233,68,'Key in keyway')+L(365,98,373,54,'Coupling')+L(95,150,123,204,'Bearing base')+
  T2(210,224,'The shaft carries torque; bearings let it spin and carry the load','middle',10)),
/* ---- complete machines ---- */
lathe:()=>svg('Centre lathe',
  R(40,192,30,28,'st')+R(350,192,28,28,'st')+R(30,176,360,16,'dk')+R(90,196,250,5,'br')+
  R(30,94,88,82,'st')+R(118,110,18,54,'dk')+R(136,106,10,12,'dk')+R(136,156,10,12,'dk')+R(146,124,110,30,'br')+
  R(300,112,62,64,'st')+R(262,128,40,12,'st')+P('256,139 264,133 264,145','dk')+
  R(186,150,72,26,'st')+R(196,138,52,12,'dk')+R(208,108,26,30,'dk')+P('208,132 196,132 208,142','hot')+
  L(70,100,73,50,'Headstock (spindle, gearbox)')+L(127,115,153,82,'Chuck')+L(165,128,203,64,'Workpiece')+L(234,118,265,90,'Tool post and tool')+L(330,112,343,74,'Tailstock')+L(240,170,273,214,'Carriage')+L(95,199,103,226,'Lead screw')),
mill:()=>svg('Vertical milling machine',
  R(30,208,270,12,'dk')+R(40,32,44,176,'st')+R(40,32,176,40,'st')+R(128,8,56,24,'dk')+R(168,72,16,36,'dk')+R(171,108,10,32,'br')+
  `<path d="M171 112l10 -5M171 120l10 -5M171 128l10 -5" class="o thin"/>`+R(84,186,70,22,'st')+R(92,172,196,14,'dk')+R(108,154,180,18,'st')+R(150,138,90,16,'sky')+
  L(84,110,113,110,'Column')+L(184,18,233,18,'Motor')+L(205,52,253,50,'Head and spindle drive')+L(176,90,253,90,'Spindle')+L(181,125,253,122,'End mill')+L(238,146,303,140,'Workpiece')+L(280,163,303,182,'Table: X and Y feed')+L(250,214,303,218,'Base')),
press:()=>svg('Hydraulic press',
  R(70,204,280,12,'dk')+R(86,52,16,152,'st')+R(318,52,16,152,'st')+R(70,30,280,22,'dk')+R(185,52,50,48,'st')+R(200,100,20,40,'st')+R(150,138,120,16,'st')+R(110,196,200,8,'dk')+R(170,184,80,12,'hot')+
  `<path d="M382 150V64H236" class="ld" style="stroke-width:3"/>`+R(355,150,55,52,'dk')+T2(382,216,'Pump and tank','middle',10,600)+
  L(100,34,113,18,'Crosshead')+L(94,90,133,94,'Column')+L(235,78,273,82,'Cylinder')+L(220,118,273,118,'Ram')+L(240,150,250,172,'Platen')+L(180,190,130,222,'Workpiece and die')),
pump:()=>svg('Centrifugal pump',
  C(170,132,66,'st')+R(236,46,34,86,'st')+R(232,38,42,8,'dk')+C(170,132,46,'br')+
  (()=>Array.from({length:6},(_,k)=>{const a=k*60,p=(r,d)=>[(170+r*Math.cos((a+d)*Math.PI/180)).toFixed(1),(132+r*Math.sin((a+d)*Math.PI/180)).toFixed(1)],[x1,y1]=p(18,0),[x2,y2]=p(32,22),[x3,y3]=p(45,44);return `<path d="M${x1} ${y1}Q${x2} ${y2} ${x3} ${y3}" class="o"/>`}).join(''))()+
  C(170,132,18,'air')+C(170,132,5,'dk')+RA(170,132,56,175,105)+A(253,34,253,10)+
  L(130,180,90,212,'Volute casing')+L(195,165,265,194,'Impeller with vanes')+L(176,128,303,154,'Suction eye (inlet)')+L(270,70,313,74,'Discharge pipe')),
conveyor:()=>svg('Belt conveyor',
  R(30,208,360,6,'dk')+R(140,138,8,70,'dk')+R(300,138,8,70,'dk')+
  `<path d="M70 84H350A26 26 0 0 1 350 136H70A26 26 0 0 1 70 84Z" class="o" style="stroke-width:5;fill:#eef2f4"/>`+
  C(70,110,23,'st')+C(70,110,5,'dk')+C(350,110,23,'st')+C(350,110,5,'dk')+
  [110,170,230,290].map(x=>C(x,90,4,'dk')).join('')+[130,220,300].map(x=>C(x,130,4,'dk')).join('')+
  R(130,60,34,24,'br')+R(210,66,26,18,'br')+R(280,56,34,28,'br')+R(380,98,30,34,'dk')+Ln(373,115,380,115)+T2(215,198,'Belt moves →','middle',11,600)+
  L(350,90,330,24,'Drive pulley')+L(70,125,73,184,'Tail pulley')+L(200,136,203,174,'Belt (return side)')+L(147,60,153,28,'Load')+L(395,132,385,170,'Motor')),
crane:()=>svg('Overhead bridge crane',
  R(10,214,400,6,'dk')+R(26,62,16,152,'st')+R(378,62,16,152,'st')+R(14,54,40,10,'dk')+R(366,54,40,10,'dk')+R(20,64,380,16,'st')+
  R(170,48,60,16,'br')+C(182,68,4,'dk')+C(218,68,4,'dk')+R(188,34,28,14,'dk')+
  `<path d="M202 64V138" style="stroke:#14222e;stroke-width:2"/>`+R(190,138,24,14,'dk')+R(160,162,84,46,'hot')+T2(202,190,'Load','middle',12,600)+Ln(202,152,202,162)+
  A(240,44,296,44)+T2(300,48,'Trolley travel','start',10,600)+A(330,100,330,150)+T2(336,128,'Hoist','start',10,600)+
  L(90,72,113,36,'Bridge girder')+L(230,56,253,22,'Trolley and hoist')+L(202,110,253,114,'Wire rope')+L(214,146,263,154,'Hook block')+L(34,150,63,189,'Runway column')),
robot:()=>svg('Articulated robot arm',
  R(60,198,140,12,'dk')+R(105,160,40,38,'st')+Bar(125,150,190,80,14)+Bar(190,80,290,100,12)+C(125,150,13,'br')+C(190,80,12,'br')+C(290,100,9,'br')+
  R(296,90,10,20,'dk')+R(306,88,30,5,'dk')+R(306,107,30,5,'dk')+R(320,94,14,12,'hot')+
  `<path d="M72 192Q125 216 178 192" class="ar"/>`+RA(125,150,28,-170,-115)+RA(190,80,24,-165,-110)+RA(290,100,16,-90,-30)+
  L(160,206,203,222,'Base turns (axis 1)')+L(118,144,70,124,'Shoulder')+L(160,115,120,64,'Upper arm')+L(190,72,218,34,'Elbow')+L(240,90,265,60,'Forearm')+L(290,108,313,154,'Wrist (axes 4 to 6)')+L(330,100,363,64,'Gripper')),
engine:()=>svg('Single-cylinder four-stroke engine',
  R(138,36,84,110,'st')+R(148,44,64,102,'air')+R(148,44,64,44,'hot')+R(138,22,84,22,'dk')+R(176,4,8,20,'st')+
  R(158,44,4,18,'dk')+R(152,60,16,3,'dk')+R(198,44,4,18,'dk')+R(192,60,16,3,'dk')+
  R(150,88,60,34,'dk')+Ln(150,95,210,95,'thin')+Ln(150,100,210,100,'thin')+
  Bar(180,106,174.8,166.5,8)+C(180,196,32,'st')+C(180,196,6,'dk')+C(174.8,166.5,7,'br')+C(180,106,4,'br')+
  T2(14,60,'Four strokes','start',11,600)+T2(14,80,'1 Intake','start')+T2(14,96,'2 Compression','start')+T2(14,112,'3 Power','start')+T2(14,128,'4 Exhaust','start')+
  L(184,12,243,14,'Spark plug')+L(202,52,243,44,'Intake and exhaust valves')+L(212,70,243,72,'Combustion chamber')+L(208,108,243,104,'Piston with rings')+L(222,135,243,138,'Cylinder block')+L(178,140,243,170,'Connecting rod')+L(205,200,243,205,'Crankshaft and web')),
/* ---- design process ---- */
flowdesign:()=>Flow('Design process',['Define|requirement','Sketch|profile','Build|features','Assemble|parts','Simulate|and check','Detail|drawing','Release|to shop'],{num:true,loop:[4,2,'Redesign if the check fails']}),
sk2solid:()=>svgW('From sketch to solid',
  R(30,60,130,80,'air')+C(95,100,18,'air')+Ln(95,75,95,125,'dash')+Ln(70,100,120,100,'dash')+
  `<path d="M30 48H160M30 44V52M160 44V52M172 60V140M168 60H176M168 140H176" class="ld"/>`+T2(95,42,'80')+T2(184,104,'50','start')+T2(95,160,'Ø 20 hole')+T2(95,200,'Sketch','middle',14,600)+A(192,110,212,110)+
  Iso(246,80,110,66,40,'st')+C(301,113,16,'air')+T2(311,200,'Extrude','middle',14,600)+A(408,110,428,110)+
  Iso(462,80,110,66,40,'st',12)+C(517,113,16,'air')+T2(527,200,'Fillet the corners','middle',14,600)+A(624,110,644,110)+
  Iso(678,80,110,66,40,'st',12)+C(703,100,8,'air')+C(763,100,8,'air')+C(703,126,8,'air')+C(763,126,8,'air')+T2(743,200,'Pattern the holes','middle',14,600),840,220),
drawing:()=>svg('Detail drawing sheet',
  R(6,6,408,218,'air')+R(12,12,396,206,'air')+
  C(105,100,62,'air')+C(105,100,20,'air')+`<circle cx="105" cy="100" r="42" class="dash"/>`+[[0,-42],[42,0],[0,42],[-42,0]].map(([dx,dy])=>C(105+dx,100+dy,7,'air')).join('')+
  Ln(35,100,175,100,'dash')+Ln(105,30,105,170,'dash')+
  `<path d="M43 182H167M43 176V188M167 176V188" class="ld"/>`+T2(105,198,'Ø124')+T2(105,24,'Front view','middle',11,600)+
  R(215,38,16,124,'st')+R(231,70,46,60,'st')+R(215,80,62,40,'air')+T2(246,28,'Side view (section)','middle',11,600)+
  `<path d="M215 175H231M215 170V180M231 170V180" class="ld"/>`+T2(223,192,'16','middle',10)+
  T2(300,60,'4 holes Ø14 on Ø84','start',10)+T2(300,76,'Bore Ø40 H7','start',10)+T2(300,92,'Surface finish Ra 1.6','start',10)+T2(300,108,'Chamfer 1 × 45°','start',10)+
  R(250,168,158,46,'air')+Ln(250,184,408,184)+Ln(250,199,408,199)+Ln(320,184,320,214)+
  T2(256,180,'Flange, part 101','start',10,600)+T2(256,195,'Material: EN8','start',10)+T2(256,210,'Scale 1:1','start',10)+T2(326,195,'Tol ±0.1','start',10)+T2(326,210,'Sheet 1 of 1','start',10)),
tree:()=>svgW('Families of machines',(()=>{
  const fam=[['Prime movers','Engines','Turbines','Electric motors'],['Power|transmission','Gearboxes','Belts and chains','Clutches, brakes'],['Machine tools','Lathe','Milling machine','Drill, grinder'],['Material|handling','Cranes, hoists','Conveyors','Forklifts'],['Fluid machines','Pumps','Compressors','Hydraulic presses'],['Forming and|automation','Presses','Injection moulding','Robots']];
  let s=`<rect x="350" y="8" width="140" height="34" rx="6" class="bx"/>`+T2(420,30,'Machines','middle',14,600)+`<path d="M420 42V70M70 70H770" class="o"/>`;
  fam.forEach((f,i)=>{const x=6+i*140,cx=x+64,[a,b]=f[0].split('|');
    s+=`<path d="M${cx} 70V96" class="o"/><rect x="${x}" y="96" width="128" height="122" rx="6" class="bx"/>`+(b?T2(cx,118,a,'middle',13,600)+T2(cx,134,b,'middle',13,600):T2(cx,124,a,'middle',13,600));
    s+=`<path d="M${x+10} 142H${x+118}" class="o thin"/>`+T2(cx,164,f[1])+T2(cx,184,f[2])+T2(cx,204,f[3])});
  return s})(),840,226)
});

/* ================= Quality figures ================= */
Object.assign(FIG,{
flowquality:()=>Flow('Inspection flow',['Incoming|material check','In-process|checks','Final|inspection','First article|report','Ship|or reject'],{loop:[2,1,'Out of tolerance: rework or scrap']}),
caliper:()=>svg('Vernier caliper',
  R(40,92,350,22,'st')+R(40,114,14,80,'st')+R(40,64,14,28,'st')+R(124,80,96,40,'br')+R(124,120,14,74,'br')+R(124,60,14,20,'br')+R(180,68,16,12,'dk')+
  R(54,140,70,40,'sky')+T2(89,163,'Part','middle',11,600)+
  `<path d="${Array.from({length:30},(_,i)=>`M${60+i*10} 92v${i%5?4:8}`).join('')}" class="o" style="stroke-width:.9"/>`+
  `<path d="${Array.from({length:10},(_,i)=>`M${132+i*8} 112v-6`).join('')}" class="o" style="stroke-width:.9"/>`+
  L(47,185,53,218,'Fixed jaw')+L(131,160,134,208,'Sliding jaw')+L(200,82,233,34,'Vernier scale (0.02 mm)')+L(340,95,343,64,'Main scale')+L(47,78,100,22,'Inside jaws')),
micro:()=>svg('Micrometer',
  R(50,62,16,100,'st')+R(50,62,202,16,'st')+R(236,62,16,100,'st')+R(66,144,34,12,'dk')+R(100,140,36,20,'sky')+R(136,146,140,8,'st')+R(252,138,70,24,'st')+R(318,128,56,44,'br')+R(374,134,28,32,'dk')+
  `<path d="${Array.from({length:10},(_,i)=>`M${258+i*6} 138v5`).join('')}" class="o" style="stroke-width:.9"/>`+
  `<path d="${Array.from({length:8},(_,i)=>`M${324+i*6} 128v44`).join('')}" class="o thin"/>`+
  L(83,144,89,104,'Anvil')+L(160,150,166,114,'Spindle')+L(118,160,100,204,'Workpiece')+L(150,70,153,30,'Frame')+L(285,140,293,104,'Sleeve (mm scale)')+L(340,170,320,205,'Thimble (0.01 mm)')+L(388,166,380,200,'Ratchet')),
dial:()=>svg('Dial indicator',
  C(190,96,64,'dk')+C(190,96,54,'air')+
  `<path d="${Array.from({length:50},(_,i)=>{const a=i*7.2*Math.PI/180,r1=i%5?50:46;return `M${(190+r1*Math.sin(a)).toFixed(1)} ${(96-r1*Math.cos(a)).toFixed(1)}L${(190+53*Math.sin(a)).toFixed(1)} ${(96-53*Math.cos(a)).toFixed(1)}`}).join('')}" class="o" style="stroke-width:.9"/>`+
  Pa('M190 96L220 62','nd')+C(190,96,4,'dk')+R(184,160,12,44,'st')+C(190,208,5,'dk')+R(100,214,180,8,'dk')+R(184,26,12,10,'dk')+
  A(222,200,222,178)+T2(230,192,'Travel','start',10,600)+
  L(244,70,293,44,'Bezel (turn to zero)')+L(213,66,293,74,'Needle (pointer)')+L(215,112,293,114,'Dial (0.01 mm per mark)')+L(196,182,147,186,'Plunger')+L(185,208,127,204,'Contact tip')+L(250,218,303,208,'Work surface')),
gauge:()=>svg('Go / no-go plug gauge',
  R(150,98,120,32,'dk')+R(60,106,90,16,'st')+R(270,110,36,10,'br')+T2(105,100,'GO','middle',11,600)+T2(288,106,'NO GO','middle',10,600)+
  L(100,114,103,64,'GO end: smallest allowed hole')+L(288,120,257,164,'NO GO end: largest hole')+L(210,130,213,189,'Handle')+
  T2(210,216,'Good hole: the GO end enters and the NO GO end does not','middle',11,600)),
cmm:()=>svg('Coordinate measuring machine',
  R(40,196,340,14,'dk')+R(80,70,14,126,'st')+R(326,70,14,126,'st')+R(80,56,260,18,'st')+R(176,74,40,24,'br')+R(190,98,12,50,'dk')+R(194,148,4,28,'st')+C(196,180,6,'hot')+R(150,182,100,14,'sky')+
  A(110,44,160,44)+T2(166,48,'X','start',11,600)+A(250,118,250,150)+T2(258,138,'Z','start',11,600)+
  L(120,56,123,28,'Bridge beam (moves in Y)')+L(196,86,253,82,'Probe head')+L(198,165,253,164,'Stylus')+L(160,192,100,218,'Workpiece')+L(300,203,303,224,'Granite table')),
hardness:()=>svg('Rockwell hardness test',
  R(100,152,220,34,'st')+R(80,186,260,16,'dk')+R(204,48,12,60,'st')+R(198,108,24,22,'dk')+P('202,130 218,130 210,162','br')+
  A(210,8,210,46)+T2(220,24,'Major load (150 kgf for HRC)','start',11,600)+`<path d="M150 152H270" class="dash"/>`+`<path d="M244 152V162M240 152H248M240 162H248" class="ld"/>`+
  L(204,140,150,114,'Diamond cone indenter')+L(300,172,333,172,'Specimen')+L(335,194,343,214,'Anvil')+L(244,157,303,134,'Penetration depth h')+
  T2(210,222,'The depth h gives the hardness number: smaller h means harder','middle',10)),
dpi:()=>svgW('Dye penetrant steps',(()=>{
  const names=[['Clean',''],['Apply','penetrant'],['Wipe off','excess'],['Apply','developer'],['Inspect','']];let s='';
  names.forEach((n,i)=>{const x=i*86,cx=x+38;
    s+=R(x,110,76,50,'st')+Pa(`M${cx} 110l-4 14l6 12l-3 10`,'')+
      (i===0?C(x+14,107,2,'dk')+C(x+34,108,2,'dk')+C(x+56,107,2,'dk')+C(x+66,108,2,'dk'):'')+
      (i===1?R(x,100,76,10,'red')+`<path d="M${cx} 110l-4 14l6 12l-3 10" style="stroke:#e0453a;stroke-width:3;fill:none"/>`:'')+
      (i===2?`<path d="M${cx} 110l-4 14l6 12l-3 10" style="stroke:#e0453a;stroke-width:3;fill:none"/>`:'')+
      (i===3?R(x,102,76,8,'wh')+C(cx,106,5,'red')+`<path d="M${cx} 110l-4 14l6 12l-3 10" style="stroke:#e0453a;stroke-width:3;fill:none"/>`:'')+
      (i===4?`<path d="M${cx-6} 108h12" style="stroke:#e0453a;stroke-width:4"/>`+C(x+56,84,12,'air')+Ln(x+64,93,x+72,102):'')+
      `<circle cx="${cx}" cy="70" r="10" fill="#0b7fa6"/><text x="${cx}" y="74" text-anchor="middle" style="font-size:11px;font-weight:600;fill:#fff">${i+1}</text>`+
      T2(cx,182,n[0],'middle',11,600)+(n[1]?T2(cx,196,n[1],'middle',11,600):'')});
  return '<g transform="translate(4 0)">'+s+T2(215,226,'Dwell time 5 to 30 minutes after step 2. Only finds cracks open to the surface.','middle',11)+'</g>'})(),438,236),
ultra:()=>svg('Ultrasonic flaw detection',
  R(60,120,200,70,'st')+R(130,88,48,32,'dk')+R(130,119,48,3,'sky')+P('138,122 170,122 182,190 126,190','gas')+`<ellipse cx="152" cy="155" rx="8" ry="4" class="o air"/>`+
  `<path d="M152 151V122" class="dash"/>`+R(285,70,125,90,'dk')+
  `<path d="M292 140H302L306 85L310 140H335L339 120L343 140H365L369 100L373 140H402" style="stroke:#ffd54a;stroke-width:2;fill:none"/>`+
  T2(306,176,'Pulse','middle',10)+T2(343,176,'Flaw','middle',10)+T2(372,190,'Back wall','middle',10)+T2(347,60,'Display','middle',11,600)+
  L(134,121,57,92,'Couplant')+L(155,88,190,50,'Probe (transducer)')+L(145,185,100,215,'Sound beam')+L(160,155,205,152,'Flaw')+L(230,190,238,219,'Back wall')),
ctrl:()=>svg('Control chart',
  `<path d="M50 20V190H300M50 50H300M50 160H300" class="axis"/>`+
  `<path d="M50 50H300M50 160H300" class="dash"/><path d="M50 105H300" class="o" style="stroke:#0b7fa6"/>`+
  (()=>{const ys=[108,98,114,92,106,100,120,96,38,110];const pts=ys.map((y,i)=>[70+i*24,y]);
   return `<path d="M${pts.map(p=>p.join(' ')).join('L')}" class="curve" style="stroke-width:1.5"/>`+pts.map((p,i)=>`<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="${i===8?'#e0453a':'#0b7fa6'}"/>`).join('')})()+
  T2(306,54,'UCL = mean + 3σ','start',10)+T2(306,109,'Centre line = mean','start',10)+T2(306,164,'LCL = mean − 3σ','start',10)+
  L(262,38,200,16,'Out of control: investigate')+T2(175,212,'Sample number','middle',11)+`<text transform="rotate(-90 18 105)" x="18" y="105" text-anchor="middle">Measurement</text>`)
});

/* ================= Calculation and notes figures ================= */
Object.assign(FIG,{
cgear:()=>svg('Gear train',
  Gr(110,112,40,16,'br')+Gr(210,112,60,24,'st')+RA(110,112,24,205,335)+RA(210,112,42,-30,-150)+
  T2(110,140,'N1','middle',14,600)+T2(210,146,'N2','middle',14,600)+T2(110,172,'Driver','middle',11)+T2(210,190,'Driven','middle',11)+
  T2(290,70,'Ratio i = N2 ÷ N1','start',12,600)+T2(290,94,'n2 = n1 ÷ i','start',12)+T2(290,114,'T2 = T1 × i','start',12)+T2(290,134,'(no losses)','start',11)),
cspindle:()=>svg('Milling cutter and feed',
  R(30,150,190,50,'sky')+Gr(120,110,40,8,'st')+C(120,110,5,'dk')+RA(120,110,56,200,320)+
  `<path d="M76 110H164M76 105V115M164 105V115" class="ld"/>`+T2(120,100,'D','middle',11,600)+A(50,214,140,214)+T2(100,224,'Feed vf','middle',11)+
  T2(238,60,'N = 1000·V ÷ (π·D)','start',12,600)+T2(238,82,'F = fz × z × N','start',12,600)+T2(238,112,'V: cutting speed (m/min)','start',10)+T2(238,128,'D: cutter diameter (mm)','start',10)+T2(238,144,'z: number of teeth','start',10)+T2(238,160,'fz: feed per tooth (mm)','start',10)),
cstress:()=>svg('Tensile test bar',
  R(120,98,180,34,'st')+R(96,88,24,54,'dk')+R(300,88,24,54,'dk')+A(96,115,40,115)+A(324,115,380,115)+T2(50,104,'F','middle',13,600)+T2(370,104,'F','middle',13,600)+
  `<path d="M120 72H300M120 66V78M300 66V78" class="ld"/>`+T2(210,64,'Length L (stretches by δ)')+
  C(210,172,16,'st')+`<path d="M194 172H226" class="ld"/>`+T2(240,170,'Area A = π d² ÷ 4','start',11)+T2(240,186,'d: bar diameter','start',10)+
  T2(210,218,'σ = F ÷ A  ·  ε = δ ÷ L  ·  Factor of safety = yield ÷ σ','middle',12,600)),
cshaft:()=>svg('Motor and shaft',
  R(30,86,70,60,'dk')+R(100,108,180,14,'st')+C(320,115,40,'br')+C(320,115,6,'dk')+RA(320,115,52,-150,-30)+
  T2(65,78,'Motor (P, N)','middle',11,600)+T2(190,98,'Shaft, diameter d','middle',11)+T2(320,176,'Load','middle',11)+T2(345,56,'Torque T','middle',11,600)+
  T2(210,208,'T = 9549 × P ÷ N','middle',12,600)+T2(210,226,'d = (16·T ÷ (π·τ))^(1/3)','middle',12,600)),
cbeam:()=>svg('Simply supported beam',
  R(70,110,280,16,'st')+P('70,126 58,150 82,150','dk')+P('350,126 338,150 362,150','dk')+A(210,44,210,106)+T2(222,58,'W','start',13,600)+
  A(70,176,70,152)+A(350,176,350,152)+T2(82,170,'W ÷ 2','start',10)+T2(338,170,'W ÷ 2','end',10)+
  `<path d="M70 118Q210 146 350 118" class="dash"/>`+`<path d="M70 184H350M70 178V190M350 178V190" class="ld"/>`+T2(210,200,'Span L')+
  T2(210,24,'Max moment M = W·L ÷ 4','middle',12,600)+T2(210,222,'σ = M·(h/2) ÷ I  ·  δ = W·L³ ÷ (48·E·I)','middle',11,600)),
cspring:()=>svg('Helical compression spring',(()=>{
  let bk='',fr='';for(let i=0;i<7;i++){const x=100+i*27;fr+=`M${x} 72L${x+13} 138`;if(i<6)bk+=`M${x+13} 138L${x+27} 72`}
  const w=(d,c,n)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${n}" stroke-linecap="round"/>`;
  return w(bk,'#14222e',11)+w(bk,'#7f919e',8)+w(fr,'#14222e',13)+w(fr,'#b9c6cf',10)+
  R(80,52,12,106,'dk')+R(284,52,12,106,'dk')+A(28,105,74,105)+T2(50,95,'F','middle',13,600)+
  L(154,72,176,30,'Wire diameter d')+
  `<path d="M282 72H324M282 138H324M318 72V138M92 162V176M284 162V176M92 170H284" class="ld"/>`+T2(330,102,'Mean coil','start',11)+T2(330,116,'diameter D','start',11)+T2(188,187,'Free length L0')+
  T2(210,206,'k = G·d⁴ ÷ (8·D³·Na)  ·  δ = F ÷ k','middle',12,600)+T2(210,223,'τ = K × 8·F·D ÷ (π·d³)','middle',12,600)})()),
cmrr:()=>svg('Material removal',
  R(80,110,260,80,'st')+`<rect x="170" y="110" width="80" height="30" class="o air" style="stroke-dasharray:4 3"/>`+
  `<path d="M170 98H250M170 94V102M250 94V102M264 110V140M260 110H268M260 140H268" class="ld"/>`+T2(210,90,'ae (width of cut)')+T2(272,129,'ap (depth)','start')+
  C(120,60,12,'air')+Ln(112,52,128,68)+Ln(128,52,112,68)+T2(142,64,'Feed vf: into the page','start',11)+
  T2(210,216,'MRR = ae × ap × vf ÷ 1000 (cm³/min)','middle',12,600)),
gdt:()=>svg('GD&amp;T symbols',(()=>{
  const sy=[
   ['Straightness',x=>Ln(x-14,0,x+14,0)],
   ['Flatness',x=>Pa(`M${x-14} 8L${x-8} -8H${x+14}L${x+8} 8Z`)],
   ['Circularity',x=>C(x,0,12,'')],
   ['Cylindricity',x=>C(x,0,9,'')+Ln(x-19,11,x-9,-11)+Ln(x+9,11,x+19,-11)],
   ['Line profile',x=>Pa(`M${x-14} 8A14 14 0 0 1 ${x+14} 8`)],
   ['Surface profile',x=>Pa(`M${x-14} 8A14 14 0 0 1 ${x+14} 8Z`)],
   ['Perpendicularity',x=>Ln(x-14,10,x+14,10)+Ln(x,10,x,-12)],
   ['Angularity',x=>Ln(x-14,10,x+14,10)+Ln(x-14,10,x+8,-12)],
   ['Parallelism',x=>Ln(x-8,10,x+2,-10)+Ln(x+4,10,x+14,-10)],
   ['Position',x=>C(x,0,11,'')+Ln(x-16,0,x+16,0)+Ln(x,-16,x,16)],
   ['Concentricity',x=>C(x,0,12,'')+C(x,0,6,'')],
   ['Symmetry',x=>Ln(x-14,-8,x+14,-8)+Ln(x-14,8,x+14,8)+Ln(x-20,0,x+20,0)],
   ['Circular runout',x=>Ln(x-10,10,x+12,-12)+Pa(`M${x+12} -12l-9 1l7 7Z`,'dk')],
   ['Total runout',x=>Ln(x-14,10,x+8,-12)+Pa(`M${x+8} -12l-9 1l7 7Z`,'dk')+Ln(x-4,10,x+18,-12)+Pa(`M${x+18} -12l-9 1l7 7Z`,'dk')],
   ['Datum A',x=>R(x-11,-14,22,22,'air')+T2(x,3,'A','middle',13,600)+Ln(x,8,x,16)+P(`${x-8},16 ${x+8},16 ${x},4`,'dk')]
  ];let s='';
  sy.forEach(([n,f],i)=>{const cx=42+84*(i%5),cy=34+68*Math.floor(i/5);s+=`<g transform="translate(0 ${cy})">${f(cx)}</g>`+T2(cx,cy+34,n,'middle',9.5)});
  return s})(),420,230),
fits:()=>svg('Limits and fits',
  T2(210,16,'Tolerance zones relative to the basic size (dashed zero line)','middle',11)+(()=>{
  const P3=[['Clearance fit','H7/g6',118,140,'Always a gap'],['Transition fit','H7/k6',98,124,'Gap or squeeze'],['Interference fit','H7/p6',58,82,'Always a squeeze']];let s='';
  P3.forEach(([a,b,y1,y2,c],i)=>{const x0=i*145;
    s+=`<path d="M${x0+5} 110H${x0+125}" class="dash"/>`+R(x0+15,85,45,25,'br')+T2(x0+37,80,'Hole','middle',10)+R(x0+70,y1,45,y2-y1,'sky')+T2(x0+92,i===2?y1-4:y2+13,'Shaft','middle',10)+
      T2(x0+65,186,a,'middle',12,600)+T2(x0+65,202,b,'middle',12,600)+T2(x0+65,220,c,'middle',10)});
  return s})()),
thread:()=>svg('Thread terms',(()=>{
  let top='',bot='';for(let i=0;i<8;i++){const x=80+30*i;top+=`L${x+2} 100L${x+14} 80L${x+16} 80L${x+28} 100L${x+30} 100`;}
  const bp=[];for(let i=7;i>=0;i--){const x=80+30*i;bp.push(`L${x+30} 160L${x+28} 160L${x+16} 180L${x+14} 180L${x+2} 160L${x} 160`)}
  return Pa(`M80 100${top}L320 160${bp.join('').replace(/^L320 160/,'')}Z`,'st')+
   `<path d="M95 56H125M95 50V80M125 50V80" class="ld"/>`+T2(110,46,'Pitch P')+
   `<path d="M345 80V180M340 80H350M340 180H350" class="ld"/>`+T2(352,134,'Major Ø','start',10,600)+
   `<path d="M60 100V160M55 100H65M55 160H65" class="ld"/>`+T2(56,134,'Minor Ø','end',10,600)+
   L(215,80,218,44,'Crest')+L(244,160,273,204,'Root')+L(162,90,233,64,'Flank (thread angle 60°)')+T2(210,226,'Metric thread: M8 × 1.25 means major Ø 8 mm, pitch 1.25 mm','middle',10)})()),
ssc:()=>svg('Stress-strain curve',
  `<path d="M60 20V190H400" class="axis"/><path d="M60 190L125 90Q135 78 150 82L165 84Q235 40 280 38Q320 40 345 80" class="curve"/>`+
  C(125,90,4,'red')+C(280,38,4,'red')+C(345,80,4,'red')+
  L(125,92,173,135,'Yield strength')+L(280,38,240,18,'Ultimate tensile strength')+L(345,80,373,130,'Fracture')+L(92,140,143,179,'Elastic: slope = E')+L(310,50,343,28,'Necking')+
  T2(230,210,'Strain ε','middle',11)+`<text transform="rotate(-90 22 105)" x="22" y="105" text-anchor="middle">Stress σ</text>`),
rough:()=>svg('Surface roughness',
  (()=>{const h=[0,-8,6,-4,10,-6,4,-10,8,-3,5,-7,9,-5,3];const pts=h.map((v,i)=>[50+i*23,100-v*1.8]);
   return `<path d="M${pts.map(p=>p.map(n=>n.toFixed(1)).join(' ')).join('L')}" class="curve" style="stroke-width:2"/>`})()+
  `<path d="M40 100H380" class="dash" style="stroke:#c8501e"/>`+
  L(188,118,230,150,'Valley')+L(142,82,190,40,'Peak')+L(380,100,330,60,'Mean line')+
  T2(210,24,'Magnified surface profile','middle',11,600)+
  `<path d="M60 205l8 14l14 -30h70" class="o" style="stroke-width:2"/>`+T2(120,200,'Ra 1.6','middle',12,600)+
  T2(250,200,'Ra = average distance of the peaks','start',10)+T2(250,214,'and valleys from the mean line (µm)','start',10)),
ortho:()=>svg('First-angle and third-angle projection',(()=>{
  const lay=(x0,third)=>{const fw=70,fh=45,d=30,g=8,fx=x0+(third?60:80),fy=100;let s='';
    s+=Pa(`M${fx} ${fy+fh}H${fx+fw}V${fy+24}H${fx+42}V${fy}H${fx}Z`,'st')+T2(fx+fw/2,third?fy+fh+14:fy-5,'Front','middle',9);
    const ty=third?fy-g-d:fy+fh+g+4;
    s+=R(fx,ty,fw,d,'st')+Ln(fx+42,ty,fx+42,ty+d)+T2(fx+fw/2,third?ty-4:ty+d+12,'Top','middle',9);
    const sx=third?fx+fw+g:fx-g-d;
    s+=R(sx,fy,d,fh,'st')+Ln(sx,fy+24,sx+d,fy+24,third?'':'dash')+T2(sx+d/2,fy+fh+14,third?'Right':'Right','middle',9);
    return s};
  return lay(0,true)+lay(215,false)+T2(105,30,'Third angle (USA, Canada)','middle',11,600)+T2(105,44,'Top view sits above the front','middle',10)+T2(320,30,'First angle (India, Europe)','middle',11,600)+T2(320,44,'Top view sits below the front','middle',10)+
   T2(210,222,'Both show the same part. Check the projection symbol in the title block.','middle',10)})())
});

/* ================= GD&T symbol notes ================= */
const GS={
 straight:x=>Ln(x-14,0,x+14,0),
 flat:x=>Pa(`M${x-14} 8L${x-8} -8H${x+14}L${x+8} 8Z`),
 circ:x=>C(x,0,12,''),
 cyl:x=>C(x,0,9,'')+Ln(x-19,11,x-9,-11)+Ln(x+9,11,x+19,-11),
 pline:x=>Pa(`M${x-14} 8A14 14 0 0 1 ${x+14} 8`),
 psurf:x=>Pa(`M${x-14} 8A14 14 0 0 1 ${x+14} 8Z`),
 perp:x=>Ln(x-14,10,x+14,10)+Ln(x,10,x,-12),
 ang:x=>Ln(x-14,10,x+14,10)+Ln(x-14,10,x+8,-12),
 par:x=>Ln(x-8,10,x+2,-10)+Ln(x+4,10,x+14,-10),
 pos:x=>C(x,0,11,'')+Ln(x-16,0,x+16,0)+Ln(x,-16,x,16),
 conc:x=>C(x,0,12,'')+C(x,0,6,''),
 sym:x=>Ln(x-14,-8,x+14,-8)+Ln(x-14,8,x+14,8)+Ln(x-20,0,x+20,0),
 crun:x=>Ln(x-10,10,x+12,-12)+Pa(`M${x+12} -12l-9 1l7 7Z`,'dk'),
 trun:x=>Ln(x-14,10,x+8,-12)+Pa(`M${x+8} -12l-9 1l7 7Z`,'dk')+Ln(x-4,10,x+18,-12)+Pa(`M${x+18} -12l-9 1l7 7Z`,'dk')
};
/* Feature control frame: symbol, tolerance, optional datums and circled M */
const FCF=(x,y,k,tol,d=[],m=false)=>{const h=24,tw=tol.length*7+14+(m?18:0);
 let s=R(x,y,30,h,'wh')+`<g transform="translate(${x+15} ${y+h/2}) scale(.6)">${GS[k](0)}</g>`+R(x+30,y,tw,h,'wh')+T2(x+30+(tw-(m?18:0))/2,y+16,tol,'middle',11,600);
 if(m)s+=`<circle cx="${x+30+tw-14}" cy="${y+h/2}" r="7" class="o"/>`+T2(x+30+tw-14,y+h/2+3.5,'M','middle',9,600);
 let cx=x+30+tw;d.forEach(l=>{s+=R(cx,y,22,h,'wh')+T2(cx+11,y+16,l,'middle',11,600);cx+=22});return s};
/* Datum feature symbols: on a horizontal edge (box below or above) and on a vertical edge (box left or right) */
const DFv=(x,y,l,up=false)=>{const s=up?-1:1,by=up?y-38:y+18;return P(`${x-7},${y} ${x+7},${y} ${x},${y+10*s}`,'dk')+Ln(x,y+10*s,x,y+18*s)+R(x-10,by,20,20,'wh')+T2(x,by+15,l,'middle',12,600)};
const DFh=(x,y,l,right=false)=>{const s=right?1:-1,bx=right?x+18:x-38;return P(`${x},${y-7} ${x},${y+7} ${x+10*s},${y}`,'dk')+Ln(x+10*s,y,x+18*s,y)+R(bx,y-10,20,20,'wh')+T2(bx+10,y+5,l,'middle',12,600)};
const Wv=(x1,x2,y,a=3,n=10)=>{const w=(x2-x1)/n;let d=`M${x1} ${y}`;for(let i=0;i<n;i++)d+=`Q${(x1+w*i+w/2).toFixed(1)} ${y+(i%2?a:-a)*2} ${(x1+w*(i+1)).toFixed(1)} ${y}`;return `<path d="${d}" class="curve" style="stroke-width:2"/>`};
const Zn=d=>`<path d="${d}" class="gas"/>`;
const Zd=(x,y1,y2,t)=>`<path d="M${x-14} ${y1}H${x+4}M${x-14} ${y2}H${x+4}" class="ld"/>`+T2(x+8,(y1+y2)/2+4,t,'start',11,600);
const Bx=(x,y,t)=>{const w=t.length*7+10;return `<rect x="${x-w/2}" y="${y-13}" width="${w}" height="18" class="o wh"/>`+T2(x,y,t,'middle',11,600)};
const Nt=(a,b)=>T2(210,b?204:214,a,'middle',10.5)+(b?T2(210,219,b,'middle',10.5):'');
const Dial=(x,y,ghost)=>`<g${ghost?' style="opacity:.35"':''}>`+R(x-7,y-48,14,10,'dk')+C(x,y-58,13,'wh')+Ln(x,y-58,x+6,y-65)+Ln(x,y-38,x,y-4)+C(x,y-2,2.5,'dk')+'</g>';

Object.assign(FIG,{
g_straight:()=>svg('Straightness tolerance zone',
  FCF(20,14,'straight','0.05')+A(60,38,110,102)+
  Zn('M50 104H350V120H50Z')+'<path d="M50 104H350M50 120H350" class="dash"/>'+R(60,112,280,50,'st')+Wv(60,340,112,2.2,12)+
  Zd(372,104,120,'0.05')+L(250,140,300,176,'Pin')+L(200,112,230,72,'Line on the surface')+
  Nt('Every line along the surface must lie between two parallel lines 0.05 apart.','No datum is needed.')),
g_flat:()=>svg('Flatness tolerance zone',
  FCF(20,14,'flat','0.05')+A(60,38,168,114)+
  P('90,150 140,122.5 360,122.5 310,150','sky')+P('310,150 360,122.5 360,162.5 310,190','dk')+R(90,150,220,40,'st')+
  Zn('M90 138L140 110.5H360L310 138Z')+'<path d="M90 138L140 110.5H360L310 138Z" class="dash"/>'+'<path d="M90 150L140 122.5H360L310 150Z" class="dash"/>'+
  Wv(90,310,144,1.6,10)+Zd(374,138,150,'0.05')+'<path d="M312 138H360M312 150H360" class="ld thin"/>'+
  L(200,144,230,76,'Top face')+
  Nt('All points of the face must lie between two parallel planes 0.05 apart.','No datum is needed.')),
g_circ:()=>svg('Circularity tolerance zone',(()=>{
  let d='';for(let i=0;i<=72;i++){const a=i*5*Math.PI/180,r=50+3.5*Math.cos(3*a);d+=(i?'L':'M')+(130+r*Math.cos(a)).toFixed(1)+' '+(125+r*Math.sin(a)).toFixed(1)}
  return FCF(20,14,'circ','0.02')+A(80,38,104,82)+
   `<path d="M130 70a55 55 0 1 0 .1 0ZM130 80a45 45 0 1 0 .1 0Z" class="gas" fill-rule="evenodd"/>`+C(130,125,55,'dash')+C(130,125,45,'dash')+
   `<path d="${d}Z" class="o st"/>`+`<path d="${d}Z" class="curve" style="stroke-width:2;fill:none"/>`+
   `<path d="M65 125H195M130 60V190" class="dash thin"/>`+
   T2(220,96,'One cross-section of a shaft','start',11,600)+T2(220,114,'Zone: two concentric circles,','start',11)+T2(220,130,'0.02 apart in radius','start',11)+T2(220,152,'Each section is checked on','start',11)+T2(220,168,'its own. No datum.','start',11)+
   Nt('The outline of every cross-section must fit between the two circles.')})()),
g_cyl:()=>svg('Cylindricity tolerance zone',
  FCF(20,14,'cyl','0.01')+A(60,38,110,82)+
  Zn('M60 84H290V96H60Z')+Zn('M60 154H290V166H60Z')+'<path d="M60 84H290M60 96H290M60 154H290M60 166H290" class="dash"/>'+
  R(60,90,230,70,'st')+Wv(60,290,90,1.5,9)+Wv(60,290,160,1.5,9)+'<path d="M45 125H305" class="dash thin"/>'+
  `<path d="M350 85a40 40 0 1 0 .1 0ZM350 95a30 30 0 1 0 .1 0Z" class="gas" fill-rule="evenodd"/>`+C(350,125,35,'st')+C(350,125,40,'dash')+C(350,125,30,'dash')+
  T2(175,184,'Side view','middle',10)+T2(350,184,'End view','middle',10)+
  Nt('The whole surface must lie between two coaxial cylinders 0.01 apart.','Roundness, straightness and taper are all controlled.')),
g_pline:()=>svg('Profile of a line tolerance zone',
  FCF(20,14,'pline','0.1')+A(60,38,112,96)+
  Pa('M60 165C120 70 260 70 330 165V180H60Z','st')+
  Zn('M60 157C120 62 260 62 330 157L330 173C260 78 120 78 60 173Z')+'<path d="M60 157C120 62 260 62 330 157M60 173C120 78 260 78 330 173" class="dash"/>'+
  '<path d="M60 165C120 70 260 70 330 165" class="curve" style="stroke-width:2"/>'+
  L(255,92,285,52,'True profile')+L(318,152,345,124,'Zone 0.1')+
  Nt('Each cross-section must stay within 0.05 either side of the','true curve, which is set by basic dimensions.')),
g_psurf:()=>svg('Profile of a surface tolerance zone',
  FCF(20,14,'psurf','0.2',['A'])+A(60,38,104,96)+
  Pa('M60 150C110 75 230 75 280 150L320 128C270 53 150 53 100 128Z','sky')+Pa('M60 150C110 75 230 75 280 150V158H60Z','st')+Pa('M280 150L320 128V136L280 158Z','dk')+
  Zn('M60 142C110 67 230 67 280 142L280 158C230 83 110 83 60 158Z')+'<path d="M60 142C110 67 230 67 280 142M60 158C110 83 230 83 280 158" class="dash"/>'+
  DFv(170,158,'A')+L(210,70,240,42,'Whole curved surface')+L(272,145,300,180,'Zone 0.2 wide')+
  Nt('Every point of the surface must lie within 0.1 either side','of the true surface, located from datum A.')),
g_perp:()=>svg('Perpendicularity tolerance zone',
  FCF(20,14,'perp','0.05',['A'])+A(150,38,231,74)+
  R(70,120,250,30,'st')+R(240,56,60,64,'st')+
  Zn('M233 48H247V120H233Z')+'<path d="M233 48V120M247 48V120" class="dash"/>'+
  '<path d="M240 58Q237 72 241 86T239 118" class="curve" style="stroke-width:2;fill:none"/>'+
  '<path d="M233 44V36M247 44V36" class="ld"/>'+T2(252,42,'0.05','start',11,600)+
  '<path d="M240 110H252V120" class="ld"/>'+T2(258,112,'90°','start',10,600)+
  DFv(130,150,'A')+L(300,90,335,74,'Side face')+
  Nt('The face must lie between two planes 0.05 apart, at exactly','90° to datum A.')),
g_ang:()=>svg('Angularity tolerance zone',(()=>{
  const ux=130/150.08,uy=75/150.08,nx=-uy*7,ny=ux*7,p=(t,s)=>`${(200+ux*t+nx*s).toFixed(1)} ${(55+uy*t+ny*s).toFixed(1)}`;
  return FCF(20,14,'ang','0.1',['A'])+A(150,38,244,72)+
   P('70,150 330,150 330,130 200,55 70,55','st')+
   Zn(`M${p(-10,-1)}L${p(160,-1)}L${p(160,1)}L${p(-10,1)}Z`)+`<path d="M${p(-10,-1)}L${p(160,-1)}M${p(-10,1)}L${p(160,1)}" class="dash"/>`+
   '<path d="M200 55Q236 72 266 94T330 130" class="curve" style="stroke-width:2;fill:none"/>'+
   '<path d="M330 130H376" class="dash thin"/>'+'<path d="M362 130A32 32 0 0 1 357.7 146" class="ld"/>'+Bx(388,150,'30°')+
   DFv(130,150,'A')+L(270,95,300,70,'Sloped face')+
   Nt('The face must lie between two planes 0.1 apart, tilted at','exactly 30° to datum A. The 30° is a basic (boxed) angle.')})()),
g_par:()=>svg('Parallelism tolerance zone',
  FCF(20,14,'par','0.05',['A'])+A(150,38,200,80)+
  Zn('M60 82H340V98H60Z')+'<path d="M60 82H340M60 98H340" class="dash"/>'+R(70,90,260,50,'st')+Wv(70,330,90,2,12)+
  Zd(372,82,98,'0.05')+DFv(130,140,'A')+L(280,90,300,58,'Top face')+
  Nt('The top face must lie between two planes 0.05 apart,','parallel to datum A.')),
g_pos:()=>svg('Position tolerance zone',
  FCF(20,14,'pos','Ø0.1',['A','B','C'])+
  R(60,66,240,90,'st')+C(200,108,22,'air')+'<path d="M170 108H230M200 78V138" class="dash thin"/>'+
  Zn('M200 99a9 9 0 1 0 .1 0Z')+C(200,108,9,'')+C(204,105,2.6,'red')+
  '<path d="M60 62V46M200 84V46M60 52H200" class="ld"/>'+Bx(130,57,'70')+
  '<path d="M304 156H384M226 108H384M376 156V108" class="ld"/>'+Bx(392,136,'38')+
  DFv(120,156,'B')+DFh(60,130,'C')+L(209,101,250,40,'Zone Ø0.1')+L(204,105,250,128,'Actual hole centre')+
  Nt('Boxed sizes locate the true position from datums B and C.','The hole axis must stay inside a Ø0.1 cylinder there.')),
g_conc:()=>svg('Concentricity tolerance zone',
  FCF(20,14,'conc','Ø0.05',['A'])+A(150,38,250,84)+
  R(60,70,120,80,'st')+R(180,86,150,48,'st')+'<path d="M40 110H350" class="dash thin"/>'+
  Zn('M180 105H330V115H180Z')+'<path d="M180 105H330M180 115H330" class="dash"/>'+
  [190,205,220,235,250,265,280,295,310,322].map((x,i)=>C(x,110+[2,-3,1,-2,3,-1,2,-3,0,2][i],2.2,'red')).join('')+
  DFv(120,150,'A')+L(265,109,300,162,'Median points')+
  Nt('Median points of the small diameter must lie inside a Ø0.05 cylinder','on datum axis A. Removed from ASME Y14.5-2018.')),
g_sym:()=>svg('Symmetry tolerance zone',
  FCF(20,14,'sym','0.1',['A'])+A(150,38,194,50)+
  Pa('M80 60H170V120H230V60H320V155H80Z','st')+'<path d="M200 44V170" class="dash thin"/>'+
  Zn('M195 60H205V120H195Z')+'<path d="M195 52V126M205 52V126" class="dash"/>'+
  [66,76,86,96,106,116].map((y,i)=>C(200+[2,-2,1,-3,2,-1][i],y,2.2,'red')).join('')+
  DFv(140,155,'A')+L(202,86,250,84,'Median points')+
  Nt('Slot median points must lie between two planes 0.1 apart,','centred on datum plane A. Removed from ASME Y14.5-2018.')),
g_crun:()=>svg('Circular runout check',
  FCF(20,14,'crun','0.05',['A'])+
  R(80,105,240,50,'st')+R(60,115,20,30,'dk')+'<path d="M40 130H360" class="dash thin"/>'+P('40,130 54,121 54,139','dk')+P('360,130 346,121 346,139','dk')+
  Dial(230,105)+'<path d="M332 100Q350 112 334 128" class="ar"/>'+T2(342,96,'Turn once','start',10,600)+
  DFv(120,155,'A')+L(230,58,268,42,'Dial indicator')+
  Nt('At each section the dial may move at most 0.05 in one turn','about datum axis A. Repeat at several sections.')),
g_trun:()=>svg('Total runout check',
  FCF(20,14,'trun','0.03',['A'])+
  R(80,105,240,50,'st')+R(60,115,20,30,'dk')+'<path d="M40 130H360" class="dash thin"/>'+P('40,130 54,121 54,139','dk')+P('360,130 346,121 346,139','dk')+
  Dial(130,105)+Dial(290,105,true)+A(150,40,270,40)+T2(210,32,'Move along the whole surface','middle',10,600)+
  '<path d="M332 100Q350 112 334 128" class="ar"/>'+T2(342,96,'Turn','start',10,600)+
  DFv(220,155,'A')+
  Nt('Turn the part on axis A while the dial travels the full length.','The total reading may move at most 0.03.')),
g_datum:()=>svg('Datum reference frame',
  FCF(250,14,'pos','Ø0.1',['A','B','C'])+T2(320,52,'Datums in order of priority','middle',10)+
  P('120,120 180,87 330,87 270,120','sky')+P('270,120 330,87 330,123 270,156','dk')+R(120,120,150,36,'st')+
  [[145,156],[245,156],[120,130],[120,146],[315,110]].map(([x,y])=>C(x,y,3,'red')).join('')+
  DFv(195,156,'A')+DFh(120,138,'B')+DFh(330,100,'C',true)+
  T2(20,70,'A: rests on 3 points','start',11,600)+T2(20,86,'B: touches 2 points','start',11,600)+T2(20,102,'C: touches 1 point','start',11,600)+
  Nt('Three datums lock all six ways the part can move (3-2-1 rule).')),
g_mmc:()=>svg('Maximum material condition and bonus tolerance',
  FCF(20,14,'pos','Ø0.1',['A','B','C'],true)+
  R(30,70,170,110,'st')+C(115,125,30,'air')+'<path d="M75 125H155M115 85V165" class="dash thin"/>'+L(136,104,160,60,'Ø10.0 to 10.2')+
  '<path d="M240 190H400M240 190V70" class="axis"/>'+
  [[265,'Ø10.0',30,'0.1'],[315,'Ø10.1',60,'0.2'],[365,'Ø10.2',90,'0.3']].map(([x,l,h,v])=>R(x-14,190-h,28,h,'br')+T2(x,184-h,v,'middle',11,600)+T2(x,204,l,'middle',10)).join('')+
  T2(320,66,'Allowed position tolerance','middle',10,600)+T2(320,218,'Actual hole size','middle',10)+
  T2(115,200,'MMC = smallest hole, Ø10.0','middle',10,600)+T2(115,216,'Bonus = actual size − 10.0','middle',10))
});

const GDT=[
{id:'straight',tag:'Form',t:'Straightness',cap:'Straightness of a line on a pin.',
 sum:'Straightness controls how straight a line on a surface, or the axis of a pin, must be. It is a form control, so it needs no datum.',
 secs:[['Tolerance zone','p','For a line on a surface: two parallel lines, the tolerance apart, in each section along the feature. For an axis: a cylinder of the tolerance diameter, written with Ø.'],
  ['Example','p','Straightness 0.05 on the side of a Ø20 pin means each line along the pin must sit between two lines 0.05 mm apart.'],
  ['How to check','ul',['Line elements: run a dial indicator along the surface on a surface plate, or use a CMM.','Axis straightness: a CMM, or a functional gauge when the frame uses MMC.']],
  ['Key points','ul',['Straightness of a surface must be smaller than the size tolerance.','Placed under the size dimension (with Ø), it controls the axis instead, and may then be larger than the size tolerance.','Used on shafts, pins, guide rails and long thin parts.']]]},
{id:'flat',tag:'Form',t:'Flatness',cap:'Flatness of the top face of a plate.',
 sum:'Flatness controls how flat a surface must be. All points of the surface must lie between two parallel planes. No datum is used.',
 secs:[['Tolerance zone','p','Two parallel planes, the tolerance apart. The planes can sit at any angle, because only the shape of the surface counts.'],
  ['Example','p','Flatness 0.05 on the top face of a plate: once the face is levelled, its highest and lowest points may be at most 0.05 mm apart.'],
  ['How to check','ul',['Set the part on three adjustable supports on a surface plate, level the face, then sweep it with a dial indicator.','A CMM can probe a grid of points and fit the two planes.','Small lapped faces can be checked with an optical flat.']],
  ['Key points','ul',['Flatness must be smaller than the thickness tolerance.','It does not control the angle of the face. Use parallelism or perpendicularity for that.','Common on mating faces, sealing faces, base plates and mould parting surfaces.']]]},
{id:'circ',tag:'Form',t:'Circularity (roundness)',cap:'One cross-section of a shaft between two concentric circles.',
 sum:'Circularity controls how round each cross-section of a cylinder, cone or sphere must be. Each section is checked on its own, without a datum.',
 secs:[['Tolerance zone','p','Two concentric circles in each cross-section, the tolerance apart in radius.'],
  ['Example','p','Circularity 0.02 on a Ø30 shaft: in every section, the outline must fit between two circles whose radii differ by 0.02 mm.'],
  ['How to check','ul',['A roundness tester turns the part on a precise spindle and plots the outline.','A micrometer can miss three-sided (lobed) shapes. A V-block helps but is not exact.']],
  ['Key points','ul',['It does not control taper or bending along the length. Cylindricity does.','Must be smaller than the size tolerance.','Used on bearing seats, pistons, seals and O-ring grooves.']]]},
{id:'cyl',tag:'Form',t:'Cylindricity',cap:'The whole surface of a cylinder between two coaxial cylinders.',
 sum:'Cylindricity controls the whole surface of a cylinder at once: roundness, straightness and taper together. It needs no datum.',
 secs:[['Tolerance zone','p','Two coaxial cylinders, the tolerance apart in radius. The whole surface must lie between them.'],
  ['Example','p','Cylindricity 0.01 on a Ø25 bearing journal: every point of the journal must sit between two cylinders whose radii differ by 0.01 mm.'],
  ['How to check','ul',['A roundness tester checks several sections and combines them.','A CMM can scan the surface and fit the two cylinders.']],
  ['Key points','ul',['It is the strictest form control for a round feature, and the most costly to check.','Use it only where the whole surface matters, such as bearing fits and hydraulic bores.','Must be smaller than the size tolerance.']]]},
{id:'pline',tag:'Profile',t:'Profile of a line',cap:'A curved outline with its zone, checked section by section.',
 sum:'Profile of a line controls the shape of a curved outline, one cross-section at a time. The true shape is set with basic dimensions.',
 secs:[['Tolerance zone','p','Two lines, the tolerance apart, one each side of the true profile in each cross-section. By default the zone is split equally.'],
  ['Example','p','Profile of a line 0.1 on a cam outline: each section of the cam must stay within 0.05 mm either side of the true curve.'],
  ['How to check','ul',['Compare sections on a profile projector with an overlay chart.','A CMM or a contour tracer can scan each section.']],
  ['Key points','ul',['Without datums it controls form only. With datums it also controls orientation and location.','Good for extrusions, cams and blade sections, where each section matters.','The true profile must be defined with basic (boxed) dimensions.']]]},
{id:'psurf',tag:'Profile',t:'Profile of a surface',cap:'A curved surface with a 3D zone, located from datum A.',
 sum:'Profile of a surface controls a whole surface in 3D. With datums, one frame can control its form, orientation, location and size together.',
 secs:[['Tolerance zone','p','A band, the tolerance wide, around the true surface. By default it is split equally each side. An unequal split is shown with the U modifier.'],
  ['Example','p','Profile of a surface 0.2 to A on a curved cover: every point must lie within 0.1 mm either side of the CAD surface, located from datum A.'],
  ['How to check','ul',['A CMM compares measured points with the CAD model.','A 3D scan gives a colour map of the error.','Simple shapes can use a checking fixture and feeler gauges.']],
  ['Key points','ul',['It is the most versatile GD&amp;T control, widely used on castings, mouldings and sheet metal.','The true surface is defined by basic dimensions or the CAD model.','It can replace many plus-and-minus dimensions on complex shapes.']]]},
{id:'perp',tag:'Orientation',t:'Perpendicularity',cap:'A side face held square to the base, datum A.',
 sum:'Perpendicularity controls how close a surface or an axis is to exactly 90° from a datum.',
 secs:[['Tolerance zone','p','For a surface: two parallel planes, the tolerance apart, at exactly 90° to the datum. For an axis: a cylinder of the tolerance diameter at 90° to the datum.'],
  ['Example','p','Perpendicularity 0.05 to A on the side face of a bracket: the face must lie between two planes 0.05 mm apart that stand square to the base A.'],
  ['How to check','ul',['Stand datum A on a surface plate and run a dial indicator up the face against a precision square.','A CMM measures the face and the datum and reports the result.']],
  ['Key points','ul',['It also controls the flatness of the face, because the face must fit inside the zone.','It must be smaller than any location tolerance on the same face.','Used on bores for shafts, mounting faces and welded frames.']]]},
{id:'ang',tag:'Orientation',t:'Angularity',cap:'A sloped face held at a basic angle of 30° to datum A.',
 sum:'Angularity controls a surface or axis set at a basic angle to a datum, usually an angle other than 0° or 90°.',
 secs:[['Tolerance zone','p','Two parallel planes, the tolerance apart, tilted at the exact basic angle to the datum.'],
  ['Example','p','Angularity 0.1 to A on a 30° face: the face must lie between two planes 0.1 mm apart, set at exactly 30° to datum A.'],
  ['How to check','ul',['Set the part on a sine bar or angle plate at the basic angle, then sweep the face with a dial indicator.','A CMM can measure it directly.']],
  ['Key points','ul',['The angle is a basic (boxed) dimension with no ± tolerance of its own. The zone does the controlling.','The tolerance is a width in millimetres, not degrees.','Used on chamfered seats, angled holes and inclined faces of fixtures.']]]},
{id:'par',tag:'Orientation',t:'Parallelism',cap:'The top face of a plate held parallel to the bottom face, datum A.',
 sum:'Parallelism controls how close a surface or an axis is to being parallel with a datum.',
 secs:[['Tolerance zone','p','Two planes, the tolerance apart, parallel to the datum. For an axis, a cylinder written with Ø.'],
  ['Example','p','Parallelism 0.05 to A on the top face of a plate: with the bottom face A on a surface plate, the top face must fit between two planes 0.05 mm apart.'],
  ['How to check','ul',['Rest datum A on a surface plate and sweep the top face with a dial indicator. The full movement of the dial is the parallelism error.']],
  ['Key points','ul',['It also controls the flatness of the face, but not its distance from the datum.','It must be smaller than the thickness tolerance to have any effect.','Used on guide ways, die sets, spacers and gauge blocks.']]]},
{id:'pos',tag:'Location',t:'Position',cap:'A hole located by basic dimensions from datums B and C. Datum A is the back face.',
 sum:'Position controls where a feature, such as a hole or pin, sits compared with its exact (true) position from the datums.',
 secs:[['Tolerance zone','p','Usually a cylinder of the tolerance diameter, centred on the true position. The true position is set by basic dimensions from the datums.'],
  ['Example','p','Position Ø0.1 to A, B and C on a hole: the axis of the hole must lie inside a Ø0.1 mm cylinder at its exact location.'],
  ['How to check','ul',['A CMM measures the hole centre from the datums. The position error is 2 × the distance from the true centre.','A functional gauge with fixed pins checks holes quickly when the frame uses MMC.']],
  ['Key points','ul',['A round zone that just encloses the square zone of equal ± limits has 57% more area, so more good parts pass.','Add MMC (circled M) to get bonus tolerance as the hole grows.','The most used GD&amp;T control, for bolt holes, dowels and hole patterns.']]]},
{id:'conc',tag:'Location',t:'Concentricity',cap:'Median points of a small diameter around datum axis A.',
 sum:'Concentricity controls how well the median points of a round feature line up with a datum axis.',
 secs:[['Tolerance zone','p','A cylinder of the tolerance diameter on the datum axis. The midpoints of opposite points on the surface must fall inside it.'],
  ['Example','p','Concentricity Ø0.05 to A on a stepped shaft: the midpoints of the small diameter must lie within a Ø0.05 mm cylinder on the axis of the large diameter A.'],
  ['How to check','ul',['It needs many pairs of opposite points, so it is checked on a CMM or a roundness tester with software. It is slow and costly.']],
  ['Key points','ul',['ASME Y14.5-2018 removed concentricity. Use position, runout or profile instead.','It is still found on older drawings and in ISO practice, so it is worth knowing.','Used where balance matters, such as fast rotating parts.']]]},
{id:'sym',tag:'Location',t:'Symmetry',cap:'Median points of a slot centred on datum plane A.',
 sum:'Symmetry controls how well the median points of a slot or tab are centred on a datum centre plane.',
 secs:[['Tolerance zone','p','Two parallel planes, the tolerance apart, centred on the datum centre plane.'],
  ['Example','p','Symmetry 0.1 to A on a slot: the midpoints between the two slot walls must lie between two planes 0.1 mm apart, centred on the middle of the part.'],
  ['How to check','ul',['Measure both slot walls from each side of the part and compare the midpoints. A CMM makes this easier.']],
  ['Key points','ul',['ASME Y14.5-2018 removed symmetry. Use position (often with MMC) or profile instead.','It is still found on older drawings and in ISO practice.','Used on keyways, slots and centred tabs.']]]},
{id:'crun',tag:'Runout',t:'Circular runout',cap:'A shaft turned once on its datum axis under a dial indicator.',
 sum:'Circular runout controls how much a round surface wobbles when the part turns once about a datum axis. Each circular section is checked on its own.',
 secs:[['Tolerance zone','p','At each section, the dial movement in one full turn (full indicator movement, FIM) must not exceed the tolerance.'],
  ['Example','p','Circular runout 0.05 to A on a pulley seat: with the shaft turning on datum axis A, the dial may move at most 0.05 mm at any one section.'],
  ['How to check','ul',['Hold the part on the datum in V-blocks or between centres, set a dial indicator on the surface, turn the part once and read the movement.','Repeat at several sections.']],
  ['Key points','ul',['It catches roundness and off-centre errors at each section together.','On a face, it controls the wobble of each circle on the face.','Used on shafts, pulleys, gears and bearing seats.']]]},
{id:'trun',tag:'Runout',t:'Total runout',cap:'The dial travels the full length while the shaft turns.',
 sum:'Total runout controls the whole surface at once while the part turns about a datum axis.',
 secs:[['Tolerance zone','p','The dial moves along the whole surface while the part turns. The total movement over the whole surface must not exceed the tolerance.'],
  ['Example','p','Total runout 0.03 to A on a motor shaft: turning the shaft on axis A and sweeping the dial along its full length, the reading may move at most 0.03 mm.'],
  ['How to check','ul',['Between centres or in V-blocks, turn the part while the dial travels along the surface, parallel to the datum axis.']],
  ['Key points','ul',['It is stricter than circular runout, because it also catches taper, bending and straightness errors.','On a face, it controls flatness and squareness of the face to the axis.','Used on high-speed shafts, spindles and rollers.']]]},
{id:'datum',tag:'Basics',t:'Datums',cap:'Datum features A, B and C and the points they touch.',
 sum:'Datums are the exact reference planes, axes and points that GD&amp;T measures from. They are set up from real features of the part, called datum features.',
 secs:[['Primary, secondary, tertiary','ul',['Primary datum A: the part rests on it at 3 points.','Secondary datum B: touches at 2 points.','Tertiary datum C: touches at 1 point.','Together they lock all six degrees of freedom (the 3-2-1 rule).']],
  ['On the drawing','p','A datum feature is shown by a letter in a box joined to a filled triangle on the surface or on the size dimension. The feature control frame lists datums in order of priority, left to right.'],
  ['Key points','ul',['Pick datums from how the part is located when it is assembled, made and measured.','A surface plate, a vice or a gauge pin stands in for the exact datum during inspection.','Form controls (straightness, flatness, circularity, cylindricity) never use datums.']]]},
{id:'mmc',tag:'Basics',t:'Maximum material condition (MMC)',cap:'Bonus tolerance grows as the hole moves away from MMC.',
 sum:'MMC is the size at which a feature holds the most material: the smallest hole or the largest shaft. A circled M in a frame gives bonus tolerance as the feature moves away from MMC.',
 secs:[['Bonus tolerance','p','For a hole, bonus = actual size − MMC size. For a shaft, bonus = MMC size − actual size. The bonus is added to the tolerance in the frame.'],
  ['Example: hole Ø10.0 to 10.2, position Ø0.1 at MMC','ul',['At Ø10.0 (MMC): position tolerance Ø0.1.','At Ø10.1: Ø0.1 + 0.1 bonus = Ø0.2.','At Ø10.2 (LMC): Ø0.1 + 0.2 bonus = Ø0.3.']],
  ['Key points','ul',['The virtual condition of this hole is 10.0 − 0.1 = Ø9.9, so a Ø9.9 gauge pin always fits.','MMC suits clearance fits such as bolts in holes, and allows fixed functional gauges.','LMC (circled L) is the opposite: the largest hole or the smallest shaft. It protects wall thickness.']]]}
];
const gdtNotes=()=>'<h3 id="g-list" style="scroll-margin-top:4.5rem">GD&amp;T symbol by symbol</h3><p class="sub">One note for each symbol and idea in the GD&amp;T post series, with its tolerance zone drawn out.</p>'+
 jump(GDT.map(g=>['g-'+g.id,g.t.replace(/ \(.*\)/,'')]))+
 GDT.map(g=>art('g-'+g.id,FIG['g_'+g.id](),g.cap,g.tag,g.t,g.sum,g.secs)).join('')+
 '<p class="note" style="margin-bottom:1.6rem">These notes follow ASME Y14.5. ISO 1101 differs in places, so check the standard named on the drawing.</p>';

/* ================= Slide content ================= */
const PROC=[
{id:'casting',n:'Casting',g:'Primary shaping',cap:'Sand casting mould. The dashed line is the parting line between cope and drag.',
 sum:'Molten metal is poured into a mould cavity, left to solidify, then removed as a rough shape of the part.',
 steps:['Make a pattern slightly larger than the part (shrinkage allowance), with draft angles so it lifts out of the sand.','Pack moulding sand around the pattern in the cope and drag, then remove the pattern to leave a cavity.','Add sand cores where the part needs internal holes, and cut the sprue, runner and riser.','Close the mould and pour molten metal into the pouring basin.','Let it solidify, break out the casting, cut off the gating and riser, then clean it up.'],
 parts:'Engine blocks, pump housings, manifolds, machine bases, valve bodies.',
 keys:['Metals: grey iron, ductile iron, aluminium alloys, bronze, steel.','Allow roughly 1 % shrinkage for grey iron, up to about 2 % for steel.','The riser holds extra liquid metal to feed shrinkage so the part has no cavity.','Common defects: porosity, shrinkage cavities, cold shuts, sand inclusions.']},
{id:'forging',n:'Forging',g:'Primary shaping',cap:'Open-die forging: the ram drives the upper die onto a hot billet.',
 sum:'Heated metal is squeezed or hammered between dies. The grain flows along the shape, which makes forged parts tough and fatigue resistant.',
 steps:['Cut a billet from bar stock and heat it (steel: about 1100 to 1250 °C).','Place the hot billet on the lower die.','Hammer or press with the upper die. Open-die forging shapes it by repeated blows; closed-die forces it into a cavity.','Trim off the flash, the excess metal squeezed out between the dies.','Normalise or heat treat, then machine the critical surfaces.'],
 parts:'Crankshafts, connecting rods, gear blanks, spanners, flanges.',
 keys:['Types: open-die, closed-die (impression), upset and ring rolling.','Cold forging is done at room temperature for small, accurate parts such as bolts.','Forged parts usually need less machining than parts cut from solid bar.']},
{id:'sheet',n:'Sheet metal forming',g:'Primary shaping',cap:'Blanking: the punch shears a slug out through the die opening.',
 sum:'Flat sheet is cut, bent and drawn into shape with punches and dies, usually on a press brake or stamping press.',
 steps:['Cut the blank from sheet by laser, punching or shearing.','In blanking or piercing, the punch shears the sheet through the die opening while the blank holder keeps it flat.','Bend on a press brake, allowing for springback.','Deep draw or form cups and panels.','Deburr, then join by welding, riveting or fasteners.'],
 parts:'Brackets, enclosures, car body panels, ducts, cans.',
 keys:['Die clearance is commonly 5 to 10 % of sheet thickness per side.','Keep the bend radius at least about equal to the thickness for mild steel.','Keep holes about two thicknesses away from a bend line.','Bend allowance sets the flat length of the blank.']},
{id:'turning',n:'Turning',g:'Machining',cap:'Turning on a lathe. The tool feeds along the axis while the work spins.',
 sum:'The workpiece spins while a single-point tool moves along or across it, removing material to make round parts.',
 steps:['Grip the bar in the chuck, or between centres for long parts.','Set the spindle speed: N = 1000 × V ÷ (π × D).','Face the end, then turn the diameters with roughing and finishing cuts.','Cut grooves, threads and tapers; drill or bore on the axis.','Part off the finished piece.'],
 parts:'Shafts, bushes, pins, bolts, pulleys.',
 keys:['V is cutting speed in m/min and D is the diameter in mm.','Starting values for carbide on mild steel: about 150 to 250 m/min and 0.1 to 0.4 mm/rev. Always check the tool maker data.','CNC lathes run these steps from a G-code program.']},
{id:'milling',n:'Milling',g:'Machining',cap:'End milling a slot. The table feeds the workpiece under the rotating cutter.',
 sum:'A rotating multi-tooth cutter moves across a clamped workpiece to cut flat faces, slots, pockets and profiles.',
 steps:['Clamp the part in a vice or fixture and set the work zero.','Choose the cutter and set the speed: N = 1000 × V ÷ (π × D).','Set the feed per tooth fz. Table feed F = fz × z × N.','Face the top, then cut slots, pockets and contours in roughing then finishing passes.','Deburr and check the dimensions.'],
 parts:'Housings, brackets, moulds, keyways, gear teeth.',
 keys:['z is the number of cutter teeth.','Climb milling gives a better finish and is preferred on rigid CNC machines.','3-axis machines move X, Y and Z; 5-axis adds two rotations for complex shapes.','Use coolant or air to clear chips.']},
{id:'drilling',n:'Drilling and reaming',g:'Machining',cap:'A twist drill cutting a through hole. Flutes carry chips out.',
 sum:'A rotating twist drill is fed along its axis to make round holes. Reaming and tapping finish them.',
 steps:['Mark the position and start with a centre drill or spot drill.','Clamp the work and drill. For depth over about 3 × diameter, use peck drilling to clear chips.','Ream when a tight tolerance such as H7 is needed (leave about 0.2 to 0.5 mm).','Tap threads or counterbore as needed.','Chamfer and deburr the hole edge.'],
 parts:'Flanges, plates, bolt patterns, engine blocks.',
 keys:['Typical point angle: 118° for general work, 135° for harder materials.','Tap drill size is about the major diameter minus the pitch (M8 × 1.25 uses a 6.8 mm drill).','Support the underside of the work to avoid burrs at the exit.']},
{id:'welding',n:'Welding',g:'Joining',cap:'MIG welding. The wire feeds through the torch and shielding gas protects the pool.',
 sum:'Metals are joined by melting the edges with an arc, usually adding filler metal, so they fuse as they cool.',
 steps:['Prepare the joint: cut, bevel thick plate, clean off rust and oil.','Fit up and tack weld to hold alignment.','Set current, voltage, wire speed and shielding gas (an argon and CO₂ mix for MIG on steel).','Weld in one or more passes at a steady travel speed.','Clean off slag and spatter, then inspect visually or with NDT.'],
 parts:'Frames, pressure vessels, pipelines, chassis.',
 keys:['Joint types: butt, lap, tee, corner.','Processes: MIG/MAG, TIG, stick (SMAW), spot welding.','Common defects: porosity, undercut, lack of fusion, cracks.','Heat causes distortion, so clamp the work and balance the weld sequence.']},
{id:'printing',n:'3D printing (additive)',g:'Additive',cap:'FDM printing. The nozzle lays molten plastic layer by layer.',
 sum:'The part is built layer by layer from a CAD model. Plastic, resin or metal powder is added only where it is needed.',
 steps:['Export the CAD model as STL or 3MF.','Slice it into layers (typically 0.1 to 0.3 mm for FDM) and add supports.','Print: the nozzle melts filament and lays each layer on the one below.','Remove the supports and clean the part.','Post-process: sand, machine, heat treat or coat as needed.'],
 parts:'Prototypes, jigs and fixtures, lattice parts, custom tooling.',
 keys:['Good for prototypes and complex internal shapes.','Main types: FDM, SLA, SLS and metal powder bed fusion.','Parts can be weaker between layers, so orient the print along the load.']},
{id:'heat',n:'Heat treatment',g:'Property control',cap:'Hardening and tempering cycle for a medium-carbon steel.',
 sum:'Controlled heating and cooling changes the metal structure to set hardness, strength and toughness.',
 steps:['Heat the steel to its austenitising temperature (roughly 800 to 870 °C for medium-carbon steel).','Soak so the temperature is even through the section.','Quench in oil, water or polymer to harden it.','Temper by reheating at a lower temperature to reduce brittleness.','Check hardness (HRC) and straightness.'],
 parts:'Gears, shafts, springs, cutting tools, bearings.',
 keys:['Annealing softens the metal and relieves stress; normalising refines the grain.','Case hardening and nitriding harden only the surface.','Machine before hardening, grind after.']},
{id:'finish',n:'Surface finishing',g:'Finishing',cap:'Cross-section of a coated surface. The wavy line is the roughness profile.',
 sum:'Final treatments set the surface texture, corrosion resistance and appearance of the part.',
 steps:['Grind or hone critical surfaces to size.','Polish or blast for the required texture.','Clean and degrease.','Plate, anodise, paint or powder coat.','Do the final inspection and pack the part.'],
 parts:'Shafts, hydraulic rods, housings, fasteners.',
 keys:['Typical roughness Ra: turning and milling about 0.8 to 6.3 µm, grinding about 0.1 to 1.6 µm.','Anodising is for aluminium; zinc plating protects steel; black oxide gives light protection.','Shot peening improves fatigue life.']}
];

/* ================= CAD, downloads and connect figures ================= */
const treeRows=a=>a.map(([n,l],i)=>`<rect x="${20+l*12}" y="${26+i*26}" width="9" height="9" rx="2" class="o ${l?'sky':'br'}"/>`+T2(36+l*12,35+i*26,n,'start')).join('');
Object.assign(FIG,{
skcon:()=>svg('A SolidWorks sketch with relations and dimensions',
  R(50,44,150,100,'air')+C(125,94,22,'air')+Ln(125,76,125,112,'dash')+Ln(107,94,143,94,'dash')+
  '<path d="M28 44V144M22 44H34M22 144H34M50 166H200M50 160V172M200 160V172" class="axis"/>'+
  '<text transform="rotate(-90 17 94)" x="17" y="94" text-anchor="middle">50 mm</text>'+T2(125,184,'75 mm')+
  L(170,44,252,24,'Horizontal edge')+L(200,70,252,58,'Vertical edge')+L(147,94,252,92,'Diameter 44 mm')+L(125,94,252,126,'Centre: midpoint')+
  '<path d="M252 166h20" style="stroke:#1d4fd8;stroke-width:2"/>'+T2(278,170,'Blue: still free to move','start')+
  '<path d="M252 186h20" style="stroke:#14222e;stroke-width:2"/>'+T2(278,190,'Black: fully defined','start')),
ftree:()=>svg('A SolidWorks feature tree and the part it builds',
  R(10,10,150,208,'air')+treeRows([['Part1',0],['Sketch1',1],['Boss-Extrude1',1],['Sketch2',1],['Cut-Extrude1',1],['Fillet1',1],['LPattern1',1]])+
  Iso(215,150,100,50,55,'st')+'<ellipse cx="265" cy="135" rx="14" ry="5.5" class="o dk"/><ellipse cx="320" cy="135" rx="14" ry="5.5" class="o dk"/>'+'<path d="M315 150V200" class="nd"/>'+
  L(265,135,240,92,'Cut-Extrude')+L(320,135,350,98,'Pattern')+L(315,178,372,205,'Fillet')+L(250,192,300,220,'Boss-Extrude')),
mould:()=>svg('Cross-section of a two-plate injection mould',
  R(20,14,230,16,'dk')+R(20,30,70,46,'st')+R(180,30,70,46,'st')+R(90,30,90,20,'st')+R(90,50,90,26,'hot')+P('126,14 138,14 136,50 128,50','hot')+
  '<path d="M20 76H250" class="dash"/>'+R(20,76,230,40,'st')+R(105,62,60,14,'st')+R(70,116,130,10,'st')+R(70,126,130,10,'dk')+
  R(20,116,40,60,'st')+R(210,116,40,60,'st')+R(20,176,230,16,'dk')+R(113,62,4,64,'dk')+R(153,62,4,64,'dk')+R(32,52,10,56,'dk')+
  C(60,44,5,'sky')+C(210,44,5,'sky')+C(60,96,5,'sky')+C(210,96,5,'sky')+
  L(132,20,268,16,'Sprue (plastic enters)')+L(240,40,268,38,'Cavity plate (fixed half)')+L(178,60,268,62,'Plastic part')+L(250,76,268,86,'Parting line')+
  L(240,102,268,108,'Core plate (moving half)')+L(210,96,268,130,'Cooling channel')+L(153,120,268,152,'Ejector pins')+L(200,131,268,174,'Ejector plate')+L(240,184,268,208,'Moving clamp plate')),
acad:()=>{const pn=(x,n,s)=>R(x,8,260,194,'air')+T2(x+130,30,n,'middle',15,600)+T2(x+130,48,s,'middle',11,400);
  return svgW('Three stages of a 2D AutoCAD drawing: draw, modify, annotate',
  pn(10,'1. Draw','LINE, RECTANGLE, CIRCLE')+R(50,66,180,92,'bx')+C(140,112,26,'bx')+Ln(140,80,140,144,'dash')+Ln(108,112,172,112,'dash')+T2(140,184,'Outline at full size (1:1)')+
  pn(290,'2. Modify','OFFSET, FILLET')+'<rect x="330" y="66" width="180" height="92" rx="14" class="o bx"/><rect x="345" y="81" width="150" height="62" rx="6" class="o dash"/>'+T2(420,184,'Offset 15 mm, then round the corners')+
  pn(570,'3. Annotate','DIMLINEAR, DIMDIAMETER')+R(610,66,160,92,'bx')+C(690,112,26,'bx')+'<path d="M610 176H770M610 170V182M770 170V182M788 66V158M782 66H794M782 158H794" class="axis"/>'+T2(690,192,'160')+T2(800,116,'92','start')+L(708,126,722,146,'Dia 52'),840,210)},
cadpath:()=>Flow('Learning path for CAD',['Sketch|and dimension','3D parts|and features','Assembly|and mates','Drawing|views and GD&amp;T','Simulation|stress checks','CAM|toolpaths'],{num:true}),
flowmould:()=>Flow('Order of work for an injection mould',['Check the|part','Draft and|wall thickness','Parting|line','Core and|cavity','Runner|and gate','Cooling and|ejection'],{num:true})
});

/* ================= Page builders ================= */
const cards=a=>`<div class="grid">${a.map(([h,p])=>`<div class="tool"><h4>${h}</h4><p>${p}</p></div>`).join('')}</div>`;
const page=(t,l,b)=>`<div class="wrap"><h2>${t}</h2><p class="lead">${l}</p>${b}</div>`;
const steps=a=>`<ol class="steps">${a.map(([h,p])=>`<li><b>${h}</b>${p}</li>`).join('')}</ol>`;
const li=a=>a.map(x=>`<li>${x}</li>`).join('');
const sec=(h,t,d)=>`<h5>${h}</h5>`+(t==='p'?`<p>${d}</p>`:t==='ol'?`<ol>${li(d)}</ol>`:`<ul>${li(d)}</ul>`);
const art=(id,fig,cap,tag,title,sum,secs)=>`<article class="proc" id="${id}"><div class="fig">${fig}<small>${cap}</small></div><div><span class="tag">${tag}</span><h3>${title}</h3><p>${sum}</p>${secs.map(s=>sec(...s)).join('')}</div></article>`;
const wide=(fig,cap)=>`<div class="wide wfig">${fig}<small>${cap}</small></div>`;
const jump=a=>`<div class="flow">${a.map(([id,n])=>`<button data-go="${id}">${n}</button>`).join('')}</div>`;
const mk=(o,p)=>art(p+o.id,FIG[o.fig||o.id](),o.cap,o.tag,o.t,o.sum,[['How it works','ol',o.how],...(o.parts?[['Main parts','ul',o.parts]]:[]),['Where it is used','p',o.uses],['Key points','ul',o.keys]]);
const f1=(x,d=1)=>isFinite(x)?x.toFixed(d):'–';

/* ================= Design data ================= */
const MACH=[
{id:'lathe',tag:'Machine tool',t:'Lathe',cap:'Centre lathe (front view). The work spins and the tool feeds along the bed.',
 sum:'A lathe spins the workpiece while a fixed cutting tool removes material. It makes round parts such as shafts, bushes and threads.',
 how:['The motor turns the spindle through a belt and gearbox, which sets the speed.','The chuck grips the workpiece and spins it with the spindle.','The carriage moves the tool along the bed. The lead screw or feed rod drives it.','The cross slide moves the tool in or out to set the depth of cut.','The tailstock supports long parts and holds drills and centres.'],
 parts:['Bed: rigid base with hardened guide ways.','Headstock: spindle, bearings and speed gearbox.','Carriage and cross slide: carry the tool post.','Tailstock: supports the far end of the work.'],
 uses:'Shafts, pins, bushes, pulleys, threaded parts. CNC lathes run the same motions from a program.',
 keys:['Bed stiffness and damping decide accuracy. Cast iron is common.','Spindle bearings set the runout, often a few microns.','Spindle power is about cutting force × cutting speed.','Guards and an emergency stop are required.']},
{id:'mill',tag:'Machine tool',t:'Vertical milling machine',cap:'Vertical mill. The cutter turns while the table moves the work in X, Y and Z.',
 sum:'A milling machine turns a multi-tooth cutter in the spindle while the table moves the workpiece into it. It cuts flats, slots, pockets and profiles.',
 how:['The motor turns the spindle and the end mill.','The table moves left and right (X) and in and out (Y) on its saddle.','The head or knee moves up and down (Z) to set the depth.','The cutter removes chips as the work feeds into it; coolant clears the chips.','On a CNC machine, ball screws and servo motors move the axes from a program.'],
 parts:['Column: vertical backbone, holds the head.','Head and spindle: motor, belts or gears, quill.','Table and saddle: carry the work in X and Y.','Base: holds coolant and absorbs vibration.'],
 uses:'Housings, brackets, moulds, keyways, gear teeth, any flat or pocketed part.',
 keys:['Rigidity prevents chatter and gives a good finish.','Ball screws reduce backlash on CNC axes.','3-axis machines cut X, Y and Z. 5-axis adds two rotations.','Climb milling gives a better finish on rigid machines.']},
{id:'press',tag:'Forming machine',t:'Hydraulic press',cap:'Four-column hydraulic press. Oil pressure on the piston drives the platen down.',
 sum:'A hydraulic press uses oil pressure in a cylinder to make a very large force. It forms, bends, straightens and presses parts together.',
 how:['The pump pushes oil into the top of the cylinder.','Pressure acts on the piston area and pushes the ram down: F = p × A.','The platen presses the part against the die on the bed.','A valve reverses the flow and the ram returns.','A relief valve limits the pressure so the machine is not overloaded.'],
 parts:['Frame (columns and crossheads): carries the load.','Cylinder, piston and ram.','Moving platen and fixed bed with die.','Pump, tank and control valves.'],
 uses:'Sheet metal forming, deep drawing, straightening shafts, pressing bearings, forging.',
 keys:['Example: 20 MPa on a 200 mm piston gives about 628 kN.','The frame must be stiff. Large deflection ruins accuracy.','Use two-hand controls and guards.','Seals and oil cleanliness decide the life.']},
{id:'pump',tag:'Fluid machine',t:'Centrifugal pump',cap:'Centrifugal pump (front view). Liquid enters at the eye and leaves at the discharge.',
 sum:'A spinning impeller throws liquid outwards. The casing turns that speed into pressure and sends the liquid through the discharge pipe.',
 how:['Liquid enters the impeller at the centre, called the eye.','The curved vanes push it outwards.','The volute casing collects the fast liquid and slows it down.','Slowing down raises the pressure and the liquid leaves through the discharge.','The motor turns the impeller through the shaft; a seal keeps the liquid in.'],
 parts:['Impeller with vanes.','Volute casing.','Shaft, bearings and mechanical seal.','Suction and discharge pipes.'],
 uses:'Water supply, cooling circuits, irrigation, chemical plants, boiler feed.',
 keys:['Choose the pump from its head and flow curve.','Motor power is about ρ × g × Q × H ÷ η.','Keep the inlet pressure high enough to avoid cavitation (NPSH).','Never run a pump dry. The seal overheats.']},
{id:'conveyor',tag:'Material handling',t:'Belt conveyor',cap:'Belt conveyor. The motor turns the drive pulley and friction pulls the belt.',
 sum:'An endless belt moves loads horizontally or up a slope. It is the standard way to move bulk goods and boxes.',
 how:['The motor and gearbox turn the drive (head) pulley.','Friction between the pulley and belt pulls the belt along.','Idler rollers support the loaded belt and the return belt.','The tail pulley or take-up keeps the belt tight.','The load falls off at the head pulley.'],
 parts:['Belt and splice.','Drive pulley, tail pulley, take-up.','Idler rollers.','Frame, motor and gearbox.'],
 uses:'Factories, packing lines, airports, mines, quarries, warehouses.',
 keys:['The belt drives without slipping while T1 ÷ T2 ≤ e^(μθ).','Belt speed and width set the capacity.','Keep the incline below the angle where the load slides back.','Idler spacing prevents belt sag.']},
{id:'crane',tag:'Material handling',t:'Overhead crane',cap:'Overhead bridge crane. Three motions: bridge, trolley and hoist.',
 sum:'A bridge runs on rails along the workshop. A trolley travels across the bridge and a hoist lifts the load, so any point in the area can be reached.',
 how:['The bridge travels along the runway rails (long travel).','The trolley travels across the bridge (cross travel).','The hoist winds the wire rope to lift or lower the hook.','The operator controls all three motions from a pendant or cabin.','Limit switches stop each motion at its end.'],
 parts:['Bridge girder and end trucks.','Trolley.','Hoist, wire rope and hook.','Runway beams and columns.'],
 uses:'Workshops, steel plants, power stations, warehouses.',
 keys:['Girder deflection is commonly limited to about span ÷ 800 to ÷ 1000.','Wire rope needs a high factor of safety.','Brakes must hold the full rated load.','Mark the rated load on the crane.']},
{id:'robot',tag:'Automation',t:'Robot arm',cap:'Articulated robot arm with a base, shoulder, elbow, wrist and gripper.',
 sum:'A robot arm is a chain of links and motorised joints. The controller moves each joint so the tool reaches the position the program asks for.',
 how:['The base joint (axis 1) turns the whole arm.','The shoulder (axis 2) raises the upper arm.','The elbow (axis 3) bends the forearm.','The wrist (axes 4 to 6) turns and tilts the tool.','The controller sends joint angles from a program, and encoders feed back the real position.'],
 parts:['Base and joints with motors and gearboxes.','Upper arm and forearm links.','Wrist and end effector (gripper, welding torch).','Controller and teach pendant.'],
 uses:'Welding, painting, pick and place, machine loading, assembly.',
 keys:['Choose by payload, reach and repeatability. Repeatability is often ±0.02 to ±0.1 mm.','Joint torque = weight × distance, so a long reach needs strong joints.','Use fences or light curtains for safety.','Stiff links and low-backlash gearboxes improve accuracy.']},
{id:'engine',tag:'Prime mover',t:'Four-stroke engine',cap:'Single-cylinder four-stroke engine in section.',
 sum:'An engine burns fuel in a cylinder. The gas pressure pushes the piston, and the crank turns that push into rotation.',
 how:['Intake: the piston moves down and draws in the air and fuel mixture.','Compression: the piston moves up and squeezes the mixture.','Power: the spark ignites it and the pressure pushes the piston down.','Exhaust: the piston moves up and pushes the burnt gas out.','Four strokes take two crank revolutions for one power stroke.'],
 parts:['Cylinder block and head.','Piston, rings and connecting rod.','Crankshaft and flywheel.','Valves, camshaft and spark plug.'],
 uses:'Motorcycles, cars, generators, pumps, small tractors.',
 keys:['Compression ratio sets the efficiency.','Counterweights balance the crank.','The oil and coolant systems must remove heat and wear.','Piston speed limits how fast the engine can safely turn.']}
];
const ELEM=[
{id:'gear',tag:'Power transmission',t:'Gear drive',cap:'A pinion drives a larger gear. Speed falls and torque rises.',
 sum:'Meshing teeth transmit rotation and torque between shafts at an exact ratio.',
 how:['The driver gear (pinion) turns the driven gear through its teeth.','The speed ratio is N2 ÷ N1, the ratio of the tooth counts.','The two gears turn in opposite directions.','A bigger driven gear gives lower speed and more torque.'],
 uses:'Gearboxes, lathes, clocks, vehicles, wind turbines.',
 keys:['Gears that mesh must have the same module m.','Centre distance = m × (N1 + N2) ÷ 2.','Efficiency is about 95 to 98 % per mesh.','Types: spur, helical, bevel, worm.']},
{id:'belt',tag:'Power transmission',t:'Belt drive',cap:'Open belt drive. The tight side pulls and the slack side follows.',
 sum:'A belt wraps around two pulleys and carries power by friction. It is quiet and absorbs shock.',
 how:['The driver pulley turns and friction drags the belt.','The belt turns the driven pulley.','The speed ratio is D2 ÷ D1, ignoring slip.','A tensioner keeps the belt tight enough to grip.'],
 uses:'Motors to fans, pumps and compressors; machine tool spindles.',
 keys:['Belt length L ≈ 2C + π(D1 + D2) ÷ 2 + (D2 − D1)² ÷ (4C).','V belts carry more power than flat belts.','Some slip is normal, so the ratio is not exact.','Too little tension slips; too much wears the bearings.']},
{id:'chain',tag:'Power transmission',t:'Chain drive',cap:'Roller chain on two sprockets. The links engage the teeth.',
 sum:'A roller chain engages sprocket teeth. It does not slip, so the speed ratio is fixed.',
 how:['The drive sprocket pulls the chain.','The chain links engage the teeth of the driven sprocket.','The ratio is N2 ÷ N1, the ratio of the tooth counts.','The slack side hangs loose and needs little tension.'],
 uses:'Bicycles, motorcycles, conveyors, agricultural machines.',
 keys:['Use at least 17 teeth on the small sprocket to keep the speed smooth.','Chains need lubrication.','Chain pitch p is the distance between roller centres.','Chains stretch with wear, so allow adjustment.']},
{id:'cam',tag:'Mechanism',t:'Cam and follower',cap:'An eccentric cam lifts a roller follower. The spring keeps contact.',
 sum:'A cam turns rotation into a precisely shaped push and return motion.',
 how:['The cam turns on the camshaft.','The follower rides on the cam outline.','The cam profile sets lift, dwell and return.','The spring holds the follower against the cam.'],
 uses:'Engine valves, packaging machines, sewing machines, automatic lathes.',
 keys:['For this eccentric disc, lift = 2 × eccentricity.','Keep the pressure angle below about 30° for a translating follower.','Follower types: roller, flat and knife edge.','Roller followers wear less than sliding ones.']},
{id:'crank',tag:'Mechanism',t:'Slider-crank',cap:'Slider-crank. The piston reciprocates and the crank rotates.',
 sum:'A slider-crank turns reciprocating motion into rotation, or the reverse.',
 how:['Gas pressure pushes the piston along the cylinder.','The connecting rod transmits the force to the crank pin.','The force at an offset from the shaft makes torque.','The crank turns the crankshaft and the piston returns.'],
 uses:'Engines, compressors, pumps, presses.',
 keys:['Stroke = 2 × crank radius.','The rod is usually 3 to 5 times the crank radius.','At top and bottom dead centre the crank gets no torque, so a flywheel carries it through.','Balance the crank with counterweights.']},
{id:'fourbar',tag:'Mechanism',t:'Four-bar linkage',cap:'Crank-rocker four-bar linkage. Crank turns, rocker swings.',
 sum:'Four rigid links joined by four pivots turn a turning crank into a swinging rocker.',
 how:['The crank turns about its fixed pivot.','The coupler transmits the motion.','The rocker swings back and forth about its own fixed pivot.','The fixed frame is the fourth link.'],
 uses:'Windscreen wipers, car suspension, excavator arms, pliers.',
 keys:['Grashof rule: shortest + longest ≤ sum of the other two, so one link can turn fully.','Keep the transmission angle above about 40°.','Link lengths set the swing angle.','Pin joints need lubrication.']},
{id:'jack',tag:'Power transmission',t:'Screw jack',cap:'Screw jack. Turning the handle raises the load.',
 sum:'A power screw turns a small turning effort into a large straight push.',
 how:['The operator turns the handle.','The spindle turns inside a fixed nut and rises.','The load cup lifts the load.','Friction in the thread stops the load sliding back down.'],
 uses:'Car jacks, vices, presses, lead screws, machine slides.',
 keys:['Lead = pitch × number of starts.','Self-locking when the friction angle is larger than the lead angle.','Efficiency is only about 30 to 50 %.','Square and ACME threads are common.']},
{id:'clutch',tag:'Power transmission',t:'Clutch',cap:'Friction clutch. Springs clamp the disc between the flywheel and pressure plate.',
 sum:'A clutch connects and disconnects two shafts while they turn, so a machine can start and shift smoothly.',
 how:['Springs push the pressure plate onto the friction disc.','The disc is clamped to the flywheel and turns with it.','The disc drives the output shaft.','The release fork pulls the plate back. The drive is cut.'],
 uses:'Cars, presses, hoists, machine tools.',
 keys:['Torque T = μ × W × Rm × n (uniform wear).','Rm is the mean radius and n the number of friction surfaces.','Heat from slipping must be dissipated.','Brakes use the same friction principle to stop a shaft.']},
{id:'hyd',tag:'Fluid power',t:'Hydraulic cylinder',cap:'Double-acting hydraulic cylinder.',
 sum:'A hydraulic cylinder turns oil pressure into a strong straight push or pull.',
 how:['Oil enters the port on the piston side.','Pressure acts on the piston area.','The piston and rod extend with force F = p × A.','Oil on the other side flows out. Reversing the flow retracts it.'],
 uses:'Excavators, presses, lifts, tippers, machine tools.',
 keys:['Retract force uses the smaller area: A minus the rod area.','Speed v = flow Q ÷ piston area.','Check the long rod for buckling.','Industrial pressures are commonly 7 to 25 MPa.']},
{id:'shaft',tag:'Machine element',t:'Shaft, key and bearings',cap:'A shaft carries a gear on a key, runs in two bearings and ends in a coupling.',
 sum:'The shaft carries torque and bending. Keys lock gears and pulleys to it, and bearings let it turn.',
 how:['The shaft carries torque from the source to the load.','Bearings at each end support it and carry the load.','A key locks the gear or pulley so it turns with the shaft.','A coupling joins the shaft to the next machine.'],
 uses:'Every rotating machine.',
 keys:['For pure torsion, d = (16 T ÷ (π τ))^(1/3).','Ball bearing life L10 = (C ÷ P)³ million revolutions.','The key must resist shear and crushing.','Keep shafts short and stiff to limit deflection.']}
];

/* ================= Quality data ================= */
const TOOLS=[
{id:'caliper',tag:'Measuring tool',t:'Vernier caliper',cap:'Vernier caliper with main scale, vernier scale and jaws.',
 sum:'The caliper measures outside size, inside size and depth to 0.02 mm. It is the everyday workshop tool.',
 how:['Close the jaws and check the zero.','Clean the part and slide the jaws gently round it.','Lock the screw so the reading does not move.','Read the main scale just before the vernier zero.','Add the vernier line that lines up × 0.02 mm.'],
 uses:'Shaft diameters, lengths, steps and hole sizes where ±0.05 mm is enough.',
 keys:['Least count = 1 mm ÷ 50 divisions = 0.02 mm.','Measure close to the jaw root for the best accuracy.','For tolerances tighter than about ±0.05 mm, use a micrometer.','Do not use the jaws to scribe or turn parts.']},
{id:'micro',tag:'Measuring tool',t:'Micrometer',cap:'Outside micrometer with sleeve, thimble and ratchet.',
 sum:'The micrometer measures to 0.01 mm. A precise screw turns the spindle towards the anvil.',
 how:['Clean the anvil and spindle and check the zero.','Place the part against the anvil.','Turn the ratchet until it clicks. This gives a steady force.','Lock the spindle if needed.','Read the sleeve in mm and add the thimble reading × 0.01 mm.'],
 uses:'Shaft diameters and thicknesses with tolerances of ±0.01 mm.',
 keys:['The screw pitch is 0.5 mm and the thimble has 50 divisions.','Always use the ratchet; do not force the thimble.','Check against a gauge block regularly.','Do not hold the frame; body heat expands it.']},
{id:'dial',tag:'Measuring tool',t:'Dial indicator',cap:'Dial indicator on its plunger, reading small movements.',
 sum:'The dial indicator turns a tiny plunger movement into a large pointer movement. It checks runout, flatness and alignment.',
 how:['Fix the indicator on a magnetic stand.','Touch the plunger on the surface with a little preload.','Turn the bezel so the pointer reads zero.','Rotate or move the part.','Read the largest and smallest values. The difference is the total indicator reading (TIR).'],
 uses:'Runout of shafts, flatness of plates, aligning vices and workpieces on machines.',
 keys:['Typical resolution is 0.01 mm. Test indicators read 0.001 mm.','The plunger must be square to the surface.','Rigid mounting gives repeatable readings.','TIR includes both roundness and centre error.']},
{id:'gauge',tag:'Gauge',t:'Go / no-go gauge',cap:'Plug gauge with a GO end and a shorter NO GO end.',
 sum:'A go / no-go gauge gives a fast pass or fail. It does not measure the size; it checks that the size is within tolerance.',
 how:['Offer the GO end to the hole. It must enter.','Offer the NO GO end. It must not enter.','If both conditions are met, the hole is in tolerance.','If GO does not enter the hole is too small. If NO GO enters, the hole is too big.'],
 uses:'Mass production of holes, shafts and threads.',
 keys:['The GO end is the minimum hole size. The NO GO end is the maximum.','Gauge makers\' tolerance is typically about 10 % of the part tolerance.','Gauges wear, so calibrate them on schedule.','Thread plug gauges and ring gauges work the same way.']},
{id:'cmm',tag:'Measuring machine',t:'Coordinate measuring machine',cap:'Bridge-type CMM with a touch probe on a granite table.',
 sum:'A CMM touches the part with a probe and records the X, Y and Z position of each point. The software compares them with the CAD model.',
 how:['Place the part on the granite table and fix it.','The probe touches points on each feature.','The machine records the coordinates.','The software fits planes, circles and cylinders to the points.','It reports every dimension and GD&amp;T tolerance against the drawing.'],
 uses:'First article inspection, checking position and flatness, reverse engineering.',
 keys:['Typical accuracy is a few microns.','The room is kept near 20 °C because heat changes sizes.','Programs run automatically for repeat parts.','Probe calibration is essential.']},
{id:'hardness',tag:'Testing',t:'Hardness tester (Rockwell)',cap:'Rockwell test. The depth h under the major load gives the hardness number.',
 sum:'The tester presses an indenter into the metal and measures how deep it goes. A shallow dent means a harder material.',
 how:['Apply the minor load (10 kgf) to seat the indenter. This sets zero.','Apply the major load (for example 150 kgf for HRC).','Remove the major load but keep the minor load.','Read the depth difference as the hardness number.'],
 uses:'Checking heat treatment on shafts, gears, tools and bearings.',
 keys:['HRC uses a 120° diamond cone and 150 kgf. HRB uses a 1/16 in steel ball and 100 kgf.','The surface must be smooth, flat and clean.','The part should be at least 10 times thicker than the dent depth.','Brinell (HB) and Vickers (HV) suit castings and thin sections.']}
];
const NDT=[
{id:'dpi',tag:'Non-destructive testing',t:'Dye penetrant test',cap:'Five steps of a liquid penetrant inspection.',wide:true,
 sum:'A coloured liquid enters surface cracks. A white developer draws it back out so the crack shows as a red line.',
 how:['Clean the surface completely.','Apply the penetrant and wait 5 to 30 minutes.','Wipe off the excess penetrant.','Spray the developer.','Inspect under good light and note the indications.'],
 uses:'Welds, castings, forgings and machined parts in any non-porous material.',
 keys:['Finds only cracks that are open to the surface.','Low cost and easy to do.','Clean the part again after inspection.']},
{id:'ultra',tag:'Non-destructive testing',t:'Ultrasonic test',cap:'The probe sends sound into the part. A flaw reflects it back early.',
 sum:'High-frequency sound travels through the metal and reflects from the back wall or from any flaw. The time of the echo shows how deep the flaw is.',
 how:['Put couplant gel on the part so the sound enters.','Place the probe and send a pulse.','The display shows the initial pulse, then any flaw echo, then the back wall echo.','Depth = sound speed × time ÷ 2.'],
 uses:'Internal flaws in welds and forgings, thickness gauging on pipes and tanks.',
 keys:['Sound speed in steel is about 5900 m/s.','Typical probe frequencies are 2 to 5 MHz.','Finds flaws deep inside the part.','The operator needs training to read the screen.']},
{id:'ctrl',tag:'Statistical control',t:'Control chart',cap:'Control chart with upper and lower limits. One point is out of control.',
 sum:'A control chart plots the measurements over time. It shows when a process drifts before bad parts are made.',
 how:['Measure a small sample at regular intervals.','Plot the average of each sample.','Draw the centre line (mean) and the limits at the mean ± 3σ.','Investigate when a point falls outside the limits or a long run lies on one side.'],
 uses:'Machining diameters, filling weights, any repeated process.',
 keys:['Cp = (USL − LSL) ÷ (6σ) measures the process spread against the tolerance.','Cpk = the smaller of (USL − mean) ÷ 3σ and (mean − LSL) ÷ 3σ.','A Cpk of 1.33 or more is a common target.','Fix the cause; do not just adjust the machine.']}
];

/* ================= Calculators ================= */
const CALCS=[
{id:'pn',an:'pn',s:'Pneumatic cylinder',t:'Pneumatic cylinder: force and air use',cap:'Double-acting cylinder with a 5/2 solenoid valve. Tap it to watch it extend and retract with your numbers.',
 f:[['D','Bore diameter D (mm)',50],['d','Rod diameter d (mm)',20],['p','Supply pressure p (gauge)',6],['u','Pressure unit','bar','',{sel:[['bar','bar'],['MPa','MPa']]}],['s','Stroke (mm)',100],['n','Cycles per minute',10]],
 r:v=>{if(!(v.D>0))return 'Enter a bore diameter above 0.';if(!(v.d>0&&v.d<v.D))return 'The rod diameter must be above 0 and smaller than the bore.';if(!(v.p>0))return 'Enter a pressure above 0.';if(!(v.s>0&&v.n>0))return 'Enter a stroke and cycles per minute above 0.';
  const pm=v.u==='MPa'?v.p:v.p/10,pb=pm*10,A=Math.PI*v.D*v.D/4,An=A-Math.PI*v.d*v.d/4,Vc=(A+An)*v.s/1e6,Vf=Vc*(pb+1.013)/1.013;return{pm,pb,A,An,Fe:pm*A,Fr:pm*An,Vc,Vf,Q:Vf*v.n}},
 o:(v,r)=>[['Piston area A = π D² ÷ 4',f1(r.A)+' mm²'],['Rod-end area = π (D² − d²) ÷ 4',f1(r.An)+' mm²'],['Push force F = p × A',f1(r.Fe,0)+' N <small>about '+f1(r.Fe/9.81,0)+' kgf</small>'],['Pull force = p × rod-end area',f1(r.Fr,0)+' N <small>about '+f1(r.Fr/9.81,0)+' kgf</small>'],
  ['Free air per cycle = (A + rod-end area) × stroke × (p + 1.013) ÷ 1.013',f1(r.Vf,2)+' L <small>'+f1(r.Vc,3)+' L of compressed air</small>'],['Air consumption = free air per cycle × cycles per minute',f1(r.Q,1)+' L/min <small>free air (ANR)'+(r.pb>10?'. Most pneumatic cylinders are rated to about 10 bar.':'')+'</small>']]},
{id:'hy',an:'hy',s:'Hydraulic cylinder',t:'Hydraulic cylinder: force, speed and power',cap:'Double-acting cylinder with a pump and a 4/2 solenoid valve. Tap it to watch the speeds your flow gives.',
 f:[['D','Bore diameter D (mm)',63],['d','Rod diameter d (mm)',36],['p','Working pressure p',100],['u','Pressure unit','bar','',{sel:[['bar','bar'],['MPa','MPa']]}],['Q','Pump flow Q (L/min)',20],['s','Stroke (mm)',200]],
 r:v=>{if(!(v.D>0))return 'Enter a bore diameter above 0.';if(!(v.d>0&&v.d<v.D))return 'The rod diameter must be above 0 and smaller than the bore.';if(!(v.p>0&&v.Q>0&&v.s>0))return 'Enter a pressure, flow and stroke above 0.';
  const pm=v.u==='MPa'?v.p:v.p/10,A=Math.PI*v.D*v.D/4,An=A-Math.PI*v.d*v.d/4,q=v.Q*1e6/60,ve=q/A,vr=q/An;return{pm,A,An,Fe:pm*A,Fr:pm*An,ve,vr,te:v.s/ve,tr:v.s/vr,kW:pm*v.Q/60}},
 o:(v,r)=>[['Piston area A = π D² ÷ 4',f1(r.A)+' mm²'],['Rod-end area = π (D² − d²) ÷ 4',f1(r.An)+' mm²'],['Push force F = p × A',f1(r.Fe/1000,2)+' kN <small>about '+f1(r.Fe/9810,2)+' tonnes</small>'],['Pull force = p × rod-end area',f1(r.Fr/1000,2)+' kN <small>about '+f1(r.Fr/9810,2)+' tonnes</small>'],
  ['Extend speed v = Q ÷ A',f1(r.ve,1)+' mm/s'],['Retract speed v = Q ÷ rod-end area',f1(r.vr,1)+' mm/s'],['Time to extend and to retract',f1(r.te,2)+' s and '+f1(r.tr,2)+' s'],['Hydraulic power = p × Q',f1(r.kW,2)+' kW <small>input power is higher, because the pump is not 100% efficient</small>']]},
{id:'rp',an:'rp',s:'Lathe RPM',t:'Lathe RPM from cutting speed',cap:'Turning: the job turns and the tool stays still. Tap it to watch the job turn at your speed.',
 f:[['V','Cutting speed V (m/min)',150],['D','Job diameter D (mm)',50],['Ns','Speed set on the lathe (rpm, optional)',0]],
 r:v=>{if(!(v.V>0&&v.D>0))return 'Enter a cutting speed and a diameter above 0.';if(v.Ns<0||isNaN(v.Ns))return 'Leave the set speed at 0, or enter the rpm you will use.';
  const N=1000*v.V/(Math.PI*v.D),set=v.Ns>0,Nu=set?v.Ns:N;return{N,set,Nu,Va:Math.PI*v.D*Nu/1000}},
 o:(v,r)=>[['Spindle speed N = 1000 × V ÷ (π × D)',f1(r.N,0)+' rpm'],['Turns per second = N ÷ 60',f1(r.N/60,1)+' rev/s'],r.set?['Cutting speed at '+v.Ns+' rpm: V = π × D × N ÷ 1000',f1(r.Va,0)+' m/min']:['On the machine','Pick the nearest lower speed the gearbox has']]},
{id:'sp',an:'sp',s:'Spindle speed',t:'Spindle speed for milling and drilling',cap:'Milling and drilling: the tool turns. Tap it to watch the tool turn at your speed.',
 f:[['t','Tool','mill','',{sel:[['mill','Milling cutter'],['drill','Drill']]}],['V','Cutting speed V (m/min)',150],['D','Tool diameter D (mm)',10],['Nm','Machine maximum speed (rpm, 0 if no limit)',6000]],
 r:v=>{if(!(v.V>0&&v.D>0))return 'Enter a cutting speed and a tool diameter above 0.';if(v.Nm<0||isNaN(v.Nm))return 'Enter the machine maximum, or 0 if there is no limit.';
  const N=1000*v.V/(Math.PI*v.D),lim=v.Nm>0&&N>v.Nm,Nu=lim?v.Nm:N;return{N,lim,Nu,Va:Math.PI*v.D*Nu/1000}},
 o:(v,r)=>[['Spindle speed N = 1000 × V ÷ (π × D)',f1(r.N,0)+' rpm'],r.lim?['Set on the machine',v.Nm+' rpm <small>the maximum; the cutting speed drops to '+f1(r.Va,0)+' m/min</small>']:['Set on the machine',f1(r.N,0)+' rpm <small>or the nearest lower speed</small>']]},
{id:'fd',an:'fd',s:'Feed rate',t:'Feed rate and time for the cut',mode:'m',cap:'Tap it to watch the tool or table feed with your numbers.',
 f:[['m','Operation','turn','',{sel:[['turn','Turning (lathe)'],['drill','Drilling'],['mill','Milling']]}],['N','Spindle speed N (rpm)',955],['f','Feed per revolution f (mm/rev)',0.2,'0.01',{only:['turn','drill']}],['fz','Feed per tooth fz (mm)',0.05,'0.01',{only:['mill']}],['z','Number of teeth z',4,'1',{only:['mill'],min:1}],['L','Length of cut L (mm)',100]],
 r:v=>{if(!(v.N>0))return 'Enter a spindle speed above 0.';const mill=v.m==='mill';if(mill?!(v.fz>0&&v.z>=1):!(v.f>0))return mill?'Enter a feed per tooth above 0 and at least 1 tooth.':'Enter a feed per revolution above 0.';if(!(v.L>0))return 'Enter a length of cut above 0.';
  const fr=mill?v.fz*v.z:v.f,F=fr*v.N;return{fr,F,T:v.L/F*60}},
 o:(v,r)=>{const t=Math.round(r.T),tt=r.T<60?f1(r.T,1)+' s':Math.floor(t/60)+' min '+(t%60)+' s';return(v.m==='mill'?[['Feed per revolution = fz × z',f1(r.fr,2)+' mm/rev'],['Table feed F = fz × z × N',f1(r.F,0)+' mm/min']]:[['Feed rate F = f × N',f1(r.F,0)+' mm/min']]).concat([['Time for the cut = L ÷ F',tt+(v.m==='drill'?' <small>add the drill point and the approach to L</small>':'')]])}},
{id:'gr',s:'Gear train',t:'Gear train',fig:'cgear',cap:'A gear pair: speed falls and torque rises by the ratio.',f:[['n1','Driver gear teeth N1',20],['n2','Driven gear teeth N2',30],['rpm','Input speed (rpm)',1200],['tq','Input torque (N·m)',10]],
 o:v=>{if(!(v.n1>0&&v.n2>0))return 'Enter the number of teeth on both gears, above 0.';if(!(v.rpm>=0&&v.tq>=0))return 'Enter a speed and a torque of 0 or more.';const r=v.n2/v.n1;return[['Gear ratio i = N2 ÷ N1',r.toFixed(2)+' : 1'],['Output speed',f1(v.rpm/r,0)+' rpm'],['Output torque (no losses)',f1(v.tq*r)+' N·m'],['Rotation','Opposite direction']]}},
{id:'st',s:'Stress',t:'Stress, strain and factor of safety',fig:'cstress',cap:'Round bar in tension.',f:[['F','Axial force F (N)',20000],['d','Bar diameter d (mm)',20],['L','Length L (mm)',500],['E','Young\'s modulus E (GPa)',200],['sy','Yield strength (MPa)',250]],
 o:v=>{if(!(v.d>0&&v.L>0))return 'Enter a bar diameter and a length above 0.';if(!(v.E>0&&v.sy>0))return 'Enter a Young\'s modulus and a yield strength above 0.';if(!(v.F>=0))return 'Enter an axial force of 0 or more.';const A=Math.PI*v.d*v.d/4,s=v.F/A;return[['Area A = π d² ÷ 4',f1(A)+' mm²'],['Stress σ = F ÷ A',f1(s)+' MPa'],['Elongation δ = σ L ÷ E',(s*v.L/(v.E*1000)).toFixed(3)+' mm'],['Factor of safety = yield ÷ σ',s>0?f1(v.sy/s,2):'–']]}},
{id:'sh',s:'Shaft',t:'Shaft torque and minimum diameter',fig:'cshaft',cap:'Motor driving a load through a shaft.',f:[['P','Power P (kW)',7.5],['N','Speed N (rpm)',1440],['tau','Allowable shear stress (MPa)',40]],
 o:v=>{if(!(v.P>0&&v.N>0))return 'Enter a power and a speed above 0.';if(!(v.tau>0))return 'Enter an allowable shear stress above 0.';const T=9549*v.P/v.N,d=Math.cbrt(16*T*1000/(Math.PI*v.tau));return[['Torque T = 9549 × P ÷ N',f1(T)+' N·m'],['Minimum diameter (torsion only)',f1(d)+' mm'],['Next step','Round up to a standard size']]}},
{id:'bm',s:'Beam',t:'Beam with a load at the centre',fig:'cbeam',cap:'Simply supported beam with a central point load.',f:[['W','Load W (N)',2000],['L','Span L (mm)',800],['b','Width b (mm)',40],['h','Depth h (mm)',60],['E','Young\'s modulus E (GPa)',200]],
 o:v=>{if(!(v.L>0&&v.b>0&&v.h>0))return 'Enter a span, width and depth above 0.';if(!(v.E>0))return 'Enter a Young\'s modulus above 0.';if(!(v.W>=0))return 'Enter a load of 0 or more.';const M=v.W*v.L/4,I=v.b*Math.pow(v.h,3)/12,s=M*(v.h/2)/I,dl=v.W*Math.pow(v.L,3)/(48*v.E*1000*I);return[['Max moment M = W L ÷ 4',f1(M/1000)+' N·m'],['Second moment I = b h³ ÷ 12',f1(I,0)+' mm⁴'],['Max stress σ = M (h/2) ÷ I',f1(s)+' MPa'],['Max deflection δ = W L³ ÷ (48 E I)',dl.toFixed(3)+' mm']]}},
{id:'cs',s:'Spring',t:'Helical compression spring',fig:'cspring',cap:'Round-wire compression spring between two flat plates.',f:[['d','Wire diameter d (mm)',4],['D','Mean coil diameter D (mm) = outside diameter − d',32],['Na','Active coils Na',8],['e','Spring ends','cg','',{sel:[['cg','Closed and ground'],['c','Closed, not ground'],['pg','Plain, ground'],['p','Plain, not ground']]}],['L0','Free length L0 (mm)',80],['F','Load F (N)',300],['G','Shear modulus G (GPa), about 79 for spring steel',79],['ta','Allowable shear stress (MPa, 0 if not known)',0]],
 o:v=>{if(!(v.d>0&&v.D>v.d))return 'Enter a wire diameter above 0 and a mean coil diameter larger than the wire.';if(!(v.Na>0&&v.G>0))return 'Enter the active coils and a shear modulus above 0.';if(!(v.F>=0&&v.ta>=0))return 'Enter a load and an allowable stress of 0 or more.';
  const Nt=v.Na+{cg:2,c:2,pg:1,p:0}[v.e],Ls=v.d*(Nt+(v.e==='c'||v.e==='p'?1:0));if(!(v.L0>Ls))return 'The free length must be more than the solid length, which is '+f1(Ls)+' mm for this spring.';
  const C=v.D/v.d,k=v.G*1000*Math.pow(v.d,4)/(8*Math.pow(v.D,3)*v.Na),y=v.F/k,K=(4*C-1)/(4*C-4)+.615/C,tau=K*8*v.F*v.D/(Math.PI*Math.pow(v.d,3)),Fs=k*(v.L0-Ls),shut=v.F>=Fs;
  return[['Stiffness k = G d⁴ ÷ (8 D³ Na)',f1(k,2)+' N/mm']].concat(shut?[['Deflection','Spring is fully closed <small>this load is at or above '+f1(Fs,0)+' N, the load that closes it. Use a stiffer or longer spring.</small>']]:[['Deflection δ = F ÷ k',f1(y)+' mm'],['Length under load = L0 − δ',f1(v.L0-y)+' mm']],[['Solid length',f1(Ls)+' mm <small>'+f1(Nt,Nt%1?1:0)+' total coils. Closes at about '+f1(Fs,0)+' N.</small>'],['Spring index C = D ÷ d',f1(C)+(C<4||C>12?' <small>outside the usual 4 to 12, so it is harder to make</small>':'')],['Wahl factor K = (4C − 1) ÷ (4C − 4) + 0.615 ÷ C',f1(K,3)]],
   shut?[]:[['Shear stress τ = K × 8 F D ÷ (π d³)',f1(tau,0)+' MPa']].concat(v.ta>0&&tau>0?[['Factor of safety = allowable ÷ τ',f1(v.ta/tau,2)+(v.ta<tau?' <small>below 1: the stress is above the allowable value</small>':'')]]:[]),v.L0/v.D>4?[['Buckling','Check it <small>L0 is more than 4 × D, so the spring may bend sideways. Use a guide rod or a tube.</small>']]:[])}},
{id:'mr',s:'Removal rate',t:'Material removal rate and cutting time',fig:'cmrr',cap:'Cross-section of a milling cut.',f:[['ae','Width of cut ae (mm)',8],['ap','Depth of cut ap (mm)',3],['vf','Table feed vf (mm/min)',600],['len','Length of cut (mm)',200]],
 o:v=>{if(!(v.ae>0&&v.ap>0))return 'Enter a width and a depth of cut above 0.';if(!(v.vf>0&&v.len>0))return 'Enter a table feed and a length of cut above 0.';const mrr=v.ae*v.ap*v.vf/1000;return[['MRR = ae × ap × vf',f1(mrr)+' cm³/min'],['Cutting time = length ÷ vf',f1(v.len/v.vf*60,0)+' s']]}}
];
const calcFld=(c,[id,l,v,s,x])=>{x=x||{};const o=x.only?` data-only="${x.only.join(' ')}"`:'';return x.sel?`<label${o}>${l}<select id="${c.id}_${id}">${x.sel.map(([a,b])=>`<option value="${a}"${a===v?' selected':''}>${b}</option>`).join('')}</select></label>`:`<label${o}>${l}<input id="${c.id}_${id}" type="number" inputmode="decimal" step="${s||'any'}" min="${'min' in x?x.min:0}" value="${v}"></label>`};
const calcHtml=c=>`<div class="calc" id="k-${c.id}"><h4>${c.t}</h4>${c.an?`<div class="fig canim" data-c="${c.id}"><button type="button" class="playb" aria-label="Play the ${c.s} animation">&#9654; See it work</button><div class="cv"></div><small>${c.cap}</small></div>`:`<div class="fig">${FIG[c.fig]()}<small>${c.cap}</small></div>`}<form onsubmit="return false">${c.f.map(f=>calcFld(c,f)).join('')}</form><dl class="out" id="${c.id}_out"></dl></div>`;

/* ================= Interview preparation ================= */
const IVQ=[
{id:'basics',t:'Engineering basics',d:'Units, stress and strain, torque and power. Almost every technical round starts here.',q:[
[`What is the difference between stress and strain?`,
`<p>Stress is the internal resisting force per unit area, σ = F ÷ A. Its unit is N/mm², which is the same as MPa.</p><p>Strain is the change in length divided by the original length, ε = ΔL ÷ L. It is a ratio, so it has no unit.</p>`],
[`State Hooke's law.`,
`<p>Within the elastic limit, stress is proportional to strain: σ = E × ε. The constant E is Young's modulus. For steel it is about 200 GPa, for aluminium about 70 GPa.</p><p class="tip"><b>Tip:</b> Strictly, the straight line ends at the limit of proportionality, which lies just below the elastic limit.</p>`],
[`What is factor of safety and how do you choose it?`,
`<p>Factor of safety = failure stress ÷ working stress. For ductile metals the failure stress is usually the yield strength; for brittle metals such as cast iron it is the ultimate strength.</p><p>A higher factor is used when loads are uncertain, shock loads are present, the material is less consistent or a failure would hurt someone. Static machine parts often use about 1.5 to 3, and lifting equipment uses more, as its standard requires.</p>`],
[`What is Poisson's ratio?`,
`<p>When a bar is stretched it gets thinner. Poisson's ratio is lateral strain ÷ longitudinal strain (taken as a positive number). It is about 0.3 for steel and about 0.33 for aluminium.</p>`],
[`What is the difference between mass and weight?`,
`<p>Mass is the amount of matter, in kg, and does not change from place to place. Weight is the force of gravity on that mass, W = m × g, in newtons. A 10 kg part weighs about 98.1 N on Earth.</p>`],
[`How are power, torque and speed related?`,
`<p>P = 2πNT ÷ 60, with P in watts, N in rpm and T in N·m.</p><p>Example: a 7.5 kW motor at 1440 rpm gives T = 7500 × 60 ÷ (2π × 1440) ≈ 49.7 N·m. At the same power, a slower shaft carries more torque, so it needs a bigger diameter.</p>`],
[`What is the difference between ductile and brittle materials?`,
`<p>A ductile material, such as mild steel, copper or aluminium, stretches a lot and necks before it breaks, so it gives a warning. A brittle material, such as grey cast iron or glass, breaks with little or no plastic deformation and is weak in tension but strong in compression.</p>`],
[`What are fatigue and creep?`,
`<p>Fatigue is failure under repeated or fluctuating loads at a stress well below the ultimate strength. Cracks start at notches, sharp corners and rough surfaces, so shafts and springs are designed with fillets and good finish. Steel has an endurance limit below which it can survive a very large number of cycles.</p><p>Creep is slow, permanent deformation under a steady load over time, mostly at high temperature, as in turbine blades and boiler tubes.</p>`]]},
{id:'materials',t:'Materials and heat treatment',d:'Steels, cast iron, mould steels and what each heat treatment does.',q:[
[`What is the difference between steel and cast iron?`,
`<p>Both are iron with carbon. Steel has up to about 2% carbon (most engineering steels have much less), and it is tough and can be forged, rolled and welded.</p><p>Cast iron has about 2 to 4% carbon. It melts more easily and flows well, so it is good for complex castings such as machine beds. Grey cast iron is brittle in tension but strong in compression and damps vibration well.</p>`],
[`What is the difference between hardness, toughness and strength?`,
`<ul><li>Hardness: resistance to indentation, scratching and wear. Measured in HRC, HB or HV.</li><li>Toughness: the energy a material absorbs before it fractures. Checked with Charpy or Izod impact tests.</li><li>Strength: the stress a material can carry, such as yield strength and ultimate tensile strength.</li></ul><p>A file is hard but not tough. A hammer handle must be tough.</p>`],
[`Explain annealing, normalizing, hardening and tempering.`,
`<ul><li>Annealing: heat above the critical temperature, hold, then cool slowly in the furnace. The steel becomes soft and ductile and internal stresses are relieved.</li><li>Normalizing: heat above the upper critical temperature and cool in still air. Grains become finer and the steel is a little stronger and harder than when annealed.</li><li>Hardening: heat above the critical temperature and quench in water or oil. Martensite forms, which is very hard but brittle.</li><li>Tempering: reheat hardened steel to a lower temperature (roughly 150 to 650 °C) and cool. Brittleness falls and toughness rises, with some loss of hardness.</li></ul>`],
[`What is case hardening and where is it used?`,
`<p>Case hardening makes a hard, wear-resistant surface while the core stays tough. Common methods are carburizing, nitriding, and induction or flame hardening. It is used for gears, cams, camshafts and pins that need a hard surface but must take shock loads.</p>`],
[`What makes stainless steel stainless?`,
`<p>It contains at least about 10.5% chromium. The chromium forms a thin, self-repairing oxide film on the surface that stops rusting. Grades such as 304 are used in food and chemical plant, and 420 is a hardenable stainless steel used for knives and some moulds.</p>`],
[`What are EN8 and EN24 used for?`,
`<p>EN8 (080M40) is a medium-carbon steel with about 0.4% carbon. It is used for shafts, studs, bolts and general machine parts.</p><p>EN24 (817M40) is a nickel-chromium-molybdenum alloy steel. It can be hardened through to high strength and is used for heavily loaded shafts, gears and axles.</p>`],
[`Which steels are used for injection moulds?`,
`<ul><li>P20: supplied pre-hardened to about 28 to 32 HRC, so it can be machined without heat treatment. Common for medium-volume moulds.</li><li>H13: a hot-work steel, hardened to about 48 to 52 HRC for long-running, high-volume moulds.</li><li>Stainless grades such as 420: for corrosive plastics like PVC, medical parts and mirror polish.</li></ul><p>Plates and parts that do not touch the plastic are often made from mild or medium-carbon steel.</p>`],
[`How do you choose a material for a part?`,
`<p>Start from the function: load and stress, wear, corrosion, temperature, weight and stiffness. Then check how it will be made (machining, casting, welding, moulding), the quantity and the cost. Finally check availability in the sizes you need. State the grade and heat treatment clearly on the drawing.</p>`]]},
{id:'mfg',t:'Manufacturing and machining',d:'Lathe, milling, drilling, welding, casting and CNC basics.',q:[
[`How do you calculate spindle speed?`,
`<p>N = 1000 × V ÷ (π × D), where N is in rpm, V is the cutting speed in m/min and D is the work or cutter diameter in mm.</p><p>Example: V = 30 m/min and D = 10 mm gives N ≈ 955 rpm. Set the nearest machine speed below it. Cutting speed depends on the tool and work material, so take it from the tool maker's data.</p>`],
[`Name the common lathe operations.`,
`<p>Turning, facing, taper turning, grooving, parting off, chamfering, threading, knurling, drilling, boring and reaming. In turning the work rotates and the single-point tool feeds along it.</p>`],
[`Why is coolant used in machining?`,
`<p>It cools the tool and the work, lubricates the cut, flushes chips away and protects the surface from rust. The result is longer tool life, better surface finish and more accurate sizes, because the work does not grow from heat.</p>`],
[`What is the difference between up milling and down milling?`,
`<p>In up (conventional) milling the cutter turns against the feed. Each chip starts thin and ends thick, and the cutter tends to lift the work. It suits older machines with backlash in the leadscrew.</p><p>In down (climb) milling the cutter turns with the feed. Each chip starts thick, which gives a better finish and longer tool life, but the machine must have no backlash. CNC machines with ball screws usually climb mill.</p>`],
[`What is the difference between drilling, reaming and boring?`,
`<ul><li>Drilling makes a hole in solid material.</li><li>Reaming takes a small amount off a drilled hole to give an accurate size and a good finish.</li><li>Boring enlarges an existing hole with a single-point tool and can correct its position and straightness.</li></ul>`],
[`What is the difference between welding, brazing and soldering?`,
`<p>Welding melts the base metals and fuses them, usually with a filler. Brazing and soldering do not melt the base metal: the filler melts and flows into the joint. Brazing filler melts above about 450 °C, soldering filler below it. Welding gives the strongest joint.</p>`],
[`Name some casting defects and their causes.`,
`<ul><li>Blowholes: trapped gas from wet sand or poor venting.</li><li>Shrinkage cavity: no liquid metal to feed the casting as it shrinks. Fix with a riser.</li><li>Cold shut and misrun: metal too cold or poured too slowly, so streams do not fuse or the mould does not fill.</li><li>Hot tear: cracks while cooling because the mould resists shrinkage.</li><li>Sand inclusion: loose sand washed into the casting.</li></ul>`],
[`What do G00, G01, G02, G03, M03 and M06 mean in CNC?`,
`<ul><li>G00: rapid move. G01: straight-line cutting move at the feed rate.</li><li>G02 and G03: arcs, clockwise and counter-clockwise.</li><li>M03: spindle on clockwise. M05: spindle stop. M06: tool change. M08: coolant on. M30: program end and reset.</li></ul><p>These are common Fanuc-style codes. Exact meanings depend on the controller, so always check the machine manual.</p>`],
[`What is the tap drill size for an M8 × 1.25 thread?`,
`<p>Tap drill ≈ major diameter − pitch = 8 − 1.25 = 6.75 mm, so a 6.8 mm drill is used. For M10 × 1.5 it is 8.5 mm, and for M6 × 1 it is 5 mm.</p>`]]},
{id:'fits',t:'Limits, fits and tolerances',d:'Tolerance, allowance, hole basis and reading H7/g6.',q:[
[`What is the difference between tolerance and allowance?`,
`<p>Tolerance is the permitted variation in one dimension: upper limit − lower limit.</p><p>Allowance is the intended difference between two mating parts at their maximum material sizes: smallest hole − largest shaft. It is positive for a clearance fit and negative for an interference fit.</p>`],
[`Explain clearance, transition and interference fits.`,
`<ul><li>Clearance fit: the shaft is always smaller than the hole. Example H7/g6 for sliding parts.</li><li>Transition fit: depending on the actual sizes there may be a small clearance or a small interference. Example H7/k6 for locating parts.</li><li>Interference fit: the shaft is always larger, so it is pressed in or the hole is heated. Example H7/p6 for bushes and gears on shafts.</li></ul>`],
[`What does H7/g6 mean?`,
`<p>Capital letters are holes and small letters are shafts. The letter gives the position of the tolerance zone and the number gives its size (the IT grade).</p><p>For Ø25: the H7 hole is 25.000 to 25.021 mm and the g6 shaft is 24.980 to 24.993 mm, so the clearance is 0.007 to 0.041 mm.</p>`],
[`Why is the hole-basis system preferred?`,
`<p>Holes are made with fixed-size tools such as drills and reamers and checked with fixed plug gauges. Keeping the hole at H and changing only the shaft letter means fewer tools and gauges. Shaft sizes are easy to change by turning or grinding.</p>`],
[`How does a go / no-go gauge work?`,
`<p>For a hole, the GO end is made to the lower limit and must enter. The NO GO end is made to the upper limit and must not enter. If GO enters and NO GO does not, the hole is within limits.</p><p>Taylor's principle: the GO gauge checks the whole form at once, and the NO GO gauge checks one size at a time.</p>`],
[`What is the difference between unilateral and bilateral tolerance?`,
`<p>Unilateral tolerance varies in one direction only, such as 20 +0.1/0. Bilateral tolerance varies both ways, such as 20 ±0.05. Fits normally use unilateral tolerances.</p>`],
[`What is tolerance stack-up?`,
`<p>When several dimensions add up to give one result, their tolerances add too. In the worst case the result can vary by the sum of all the tolerances. Dimensioning from a common datum (baseline dimensioning) instead of chaining dimensions keeps the stack short.</p>`]]},
{id:'drawing',t:'Engineering drawing',d:'Projections, lines, sections, title block and surface finish.',q:[
[`What is the difference between first-angle and third-angle projection?`,
`<p>In first-angle projection the top view is drawn below the front view and the left view is drawn on the right. In third-angle projection the top view is above the front view and the right view is on the right.</p><p>India and Europe mainly use first angle; the USA uses third angle. Always check the projection symbol in the title block.</p>`],
[`Name the main types of lines on a drawing.`,
`<ul><li>Continuous thick: visible outlines and edges.</li><li>Continuous thin: dimension lines, leader lines and hatching.</li><li>Dashed: hidden edges.</li><li>Thin chain (long dash, dot): centre lines and lines of symmetry.</li><li>Chain thin with thick ends: cutting planes for sections.</li></ul>`],
[`What types of section views are there?`,
`<p>Full section, half section, offset section, aligned section, revolved and removed sections, and broken-out (partial) sections. Sections show internal features clearly without hidden lines.</p>`],
[`What information is in a title block?`,
`<p>Part name and number, material, scale, units, projection symbol, revision, general tolerances, sheet size, drawn and checked by, and the date. Before making a part, check the revision, units, material, heat treatment and notes.</p>`],
[`What do N7 and Ra 1.6 mean?`,
`<p>Ra is the average deviation of the surface profile from its mean line, in micrometres. N grades are an older way of writing it: N6 = 0.8 µm, N7 = 1.6 µm, N8 = 3.2 µm. So N7 and Ra 1.6 mean the same finish, typical of good turning or fine milling.</p>`],
[`What is the difference between chain and baseline dimensioning?`,
`<p>Chain dimensioning gives each feature from the one before it, so tolerances add up along the chain. Baseline dimensioning gives every feature from one datum, so each dimension carries only its own tolerance. Use baseline where position matters.</p>`]]},
{id:'gdt',t:'GD&amp;T',d:'Symbols, datums, MMC and bonus tolerance. The detailed notes are on the Notes slide.',q:[
[`What is GD&amp;T and why is it used?`,
`<p>Geometric dimensioning and tolerancing is a symbol language for how much a feature may vary in form, orientation, location and runout, measured from datums. It states the function of the part, gives the shop the largest tolerance that still works and makes inspection repeatable. The standards are ASME Y14.5 and ISO 1101.</p>`],
[`How many GD&amp;T symbols are there?`,
`<p>Traditionally 14, in five groups: form (straightness, flatness, circularity, cylindricity), profile (line, surface), orientation (perpendicularity, angularity, parallelism), location (position, concentricity, symmetry) and runout (circular, total).</p><p>ASME Y14.5-2018 removed concentricity and symmetry, leaving 12. ISO 1101 still uses them.</p>`],
[`How do you read a feature control frame?`,
`<p>Left to right: the symbol, then the tolerance (with Ø if the zone is cylindrical, and a modifier such as Ⓜ for MMC), then the datums in order of precedence: primary, secondary, tertiary.</p><p>Example: position, Ø0.2 Ⓜ, A, B, C means the hole axis must lie in a Ø0.2 cylinder at MMC, located from datums A, B and C.</p>`],
[`What is a datum and what is the 3-2-1 rule?`,
`<p>A datum is a theoretically exact plane, axis or point that measurements start from. It is set up from a real datum feature on the part.</p><p>3-2-1: the primary datum touches the part at three points, the secondary at two and the tertiary at one. Together they remove all six degrees of freedom so the part sits the same way every time.</p>`],
[`Explain MMC, LMC and RFS.`,
`<ul><li>MMC (maximum material condition): the size with the most material, which is the largest shaft or the smallest hole.</li><li>LMC (least material condition): the smallest shaft or the largest hole.</li><li>RFS (regardless of feature size): the geometric tolerance stays the same at any size. This is the default when no modifier is shown.</li></ul>`],
[`What is bonus tolerance? Give an example.`,
`<p>When a tolerance is applied at MMC, the feature gains extra tolerance as it moves away from MMC.</p><p>Example: a hole Ø10.0 to Ø10.4 with position Ø0.2 at MMC. At Ø10.0 the position tolerance is 0.2. If the hole is made at Ø10.3, the bonus is 0.3 and the total position tolerance is 0.5.</p>`],
[`What is virtual condition?`,
`<p>The worst-case boundary made by size and geometric tolerance together. For a hole: MMC size − geometric tolerance. For a shaft: MMC size + geometric tolerance. In the example above the hole's virtual condition is 10.0 − 0.2 = Ø9.8, which is the pin size for a functional gauge.</p>`],
[`What is the difference between flatness and parallelism?`,
`<p>Flatness controls one surface by itself and needs no datum. Parallelism controls a surface relative to a datum, so it also limits flatness. A plate can be perfectly flat but tilted; only parallelism would catch the tilt.</p>`],
[`Why is a position tolerance better than ± coordinates for holes?`,
`<p>± coordinates give a square zone, but the hole only needs to be within a distance of its true position in any direction. A round position zone that touches the corners of that square has about 57% more area, so more good parts pass. It also links the tolerance to datums and allows MMC bonus.</p>`],
[`What is Rule #1 (the envelope principle)?`,
`<p>In ASME Y14.5, a feature of size may not go beyond a perfect form boundary at MMC. A shaft at its largest size must be perfectly straight, and form error is only allowed as it gets smaller. ISO works the other way by default (independency principle, ISO 8015) and needs the Ⓔ symbol to apply the envelope.</p>`]]},
{id:'cad',t:'SolidWorks and CAD modelling',d:'Sketches, features, assemblies, drawings and file formats.',q:[
[`What is parametric modelling and design intent?`,
`<p>In parametric modelling, dimensions and relations drive the geometry, so changing one value updates the model, the assembly and the drawing. Design intent is how the model should behave when it changes: for example, holes stay centred, or a wall stays a fixed thickness. Good relations and dimensions capture that intent.</p>`],
[`What do the sketch colours mean in SolidWorks?`,
`<p>Blue: under-defined, it can still move. Black: fully defined by dimensions and relations. Red: over-defined, with conflicting relations or dimensions. Aim for fully defined sketches so the model rebuilds predictably.</p>`],
[`What is the difference between sweep and loft?`,
`<p>Sweep moves one profile along a path, such as a spring, a handrail or a pipe. Loft blends between two or more different profiles, such as a bottle neck or a duct that goes from square to round. Guide curves help control the shape in both.</p>`],
[`Name the main part features you use.`,
`<p>Extruded Boss/Base and Cut, Revolved Boss and Cut, Sweep, Loft, Fillet, Chamfer, Hole Wizard, Shell, Rib, Draft, Linear and Circular Pattern, and Mirror.</p>`],
[`Which mates do you use in assemblies?`,
`<ul><li>Standard: coincident, parallel, perpendicular, tangent, concentric, distance, angle and lock.</li><li>Advanced: width, symmetric, limit distance and limit angle, path and profile centre.</li><li>Mechanical: gear, rack and pinion, screw, cam, hinge, slot and universal joint.</li></ul><p>Fix the first part and fully constrain the rest unless they are meant to move.</p>`],
[`What is the difference between bottom-up and top-down assembly?`,
`<p>Bottom-up: parts are modelled on their own, then brought into the assembly and mated. This is the most common way. Top-down: parts are created or edited inside the assembly, referencing other parts, so they update together. It is useful for covers, brackets and moulds, but external references must be managed carefully.</p>`],
[`What are configurations and design tables?`,
`<p>Configurations are versions of one part or assembly with different sizes or suppressed features, such as M6, M8 and M10 versions of one bolt. A design table is an Excel sheet that drives the configurations, which is quick for a family of standard parts.</p>`],
[`What file formats do you know?`,
`<p>SolidWorks: .SLDPRT (part), .SLDASM (assembly), .SLDDRW (drawing). Neutral formats for sharing: STEP (.step or .stp), IGES (.igs) and Parasolid (.x_t). STL is a triangle mesh for 3D printing, and DXF or DWG for 2D drawings and laser cutting.</p>`],
[`How do you check a model before releasing it?`,
`<p>Check that sketches are fully defined, there are no rebuild errors, the mass and material are set, there is no interference in the assembly (Interference Detection), drafts are correct for moulded or cast parts (Draft Analysis), and the drawing has every dimension, tolerance and note needed to make and check the part.</p>`],
[`What is K-factor in sheet metal?`,
`<p>K-factor is the position of the neutral axis as a fraction of the sheet thickness. It sets the bend allowance, which decides the flat pattern length. It is usually between about 0.3 and 0.5 and depends on the material, bend radius and process, so the shop's value should be used.</p>`]]},
{id:'quality',t:'Metrology and quality',d:'Instruments, least count, calibration, QA and QC tools.',q:[
[`What is the least count of a vernier caliper and a micrometer?`,
`<p>Vernier: one main scale division − one vernier scale division. With 1 mm main divisions and 50 vernier divisions over 49 mm, the least count is 1 ÷ 50 = 0.02 mm.</p><p>Micrometer: pitch ÷ thimble divisions = 0.5 ÷ 50 = 0.01 mm.</p>`],
[`What is zero error and how do you correct it?`,
`<p>Zero error is the reading when the jaws or anvils are closed. It is positive if the zero is past the main zero and negative if it is behind. Correct reading = observed reading − zero error, keeping the sign.</p>`],
[`What is the difference between accuracy and precision?`,
`<p>Accuracy is how close a measurement is to the true value. Precision is how close repeated measurements are to each other. An instrument can be precise but not accurate if it has a constant error, which calibration corrects.</p>`],
[`What is calibration?`,
`<p>Comparing an instrument against a reference standard of known value, which is traceable to a national standard, and recording or correcting the error. Instruments carry a calibration label with the due date; an instrument past its due date must not be used.</p>`],
[`What is the difference between QA and QC?`,
`<p>Quality assurance is about the process: planning, procedures, training and audits that prevent defects. Quality control is about the product: inspecting and testing parts to find defects. QA prevents, QC detects.</p>`],
[`What are the 7 QC tools?`,
`<p>Check sheet, Pareto chart, cause-and-effect (fishbone) diagram, histogram, scatter diagram, control chart, and stratification (some lists use a flow chart instead).</p>`],
[`What do 5S, Kaizen and Poka-yoke mean?`,
`<ul><li>5S: Sort, Set in order, Shine, Standardize, Sustain. A clean, organised workplace.</li><li>Kaizen: small, continuous improvements made by everyone.</li><li>Poka-yoke: mistake-proofing, such as a fixture that only accepts the part the right way round.</li></ul>`],
[`What are Cp and Cpk?`,
`<p>Both compare the process spread with the tolerance. Cp = (USL − LSL) ÷ 6σ shows how capable the process could be. Cpk = the smaller of (USL − mean) ÷ 3σ and (mean − LSL) ÷ 3σ, so it also shows whether the process is centred. Many customers ask for Cpk of at least 1.33.</p>`],
[`What is FMEA?`,
`<p>Failure Mode and Effects Analysis lists how a design or process could fail, the effect, the cause and the current controls. Each is rated for severity, occurrence and detection. The older method multiplies them into an RPN; the AIAG-VDA handbook of 2019 uses Action Priority instead. The highest risks get actions first.</p>`]]},
{id:'mould',t:'Injection moulding and mould design',d:'Mould parts, gates, draft, shrinkage, tonnage and defects.',q:[
[`Name the main parts of an injection mould.`,
`<p>Core and cavity, sprue bush, locating ring, runner and gate, guide pillars and bushes, ejector pins, ejector and ejector retainer plates, return pins, cooling channels, support pillars, and the top and bottom clamp plates.</p>`],
[`What is the difference between a two-plate and a three-plate mould?`,
`<p>A two-plate mould has one parting line; the runner and the part come out together and the gate is usually at the edge. A three-plate mould has a second opening that separates the runner from the part, so pin-point gates can be placed on the top of the part and the runner is removed automatically.</p>`],
[`What types of gates are there?`,
`<p>Edge (side) gate, submarine or tunnel gate, pin-point gate, fan gate, film gate, direct or sprue gate, diaphragm gate, and hot-runner valve or tip gates. The gate is placed at the thickest section so the part can be packed, and away from areas that must look good.</p>`],
[`Why is draft needed and how much?`,
`<p>Draft is a taper on faces in the direction of mould opening, so the part releases without scratches or sticking. About 1° to 2° is common; 0.5° is a usual minimum on smooth faces, and textured faces need more, roughly 1° to 1.5° extra for each 0.025 mm of texture depth.</p>`],
[`What is shrinkage and how is it handled?`,
`<p>Plastic shrinks as it cools, so the cavity is made larger than the part by the material's shrinkage. Typical values are about 0.4 to 0.7% for ABS and 1 to 2.5% for PP. Use the material supplier's value and keep wall thickness even so shrinkage is uniform.</p>`],
[`How do you estimate clamp tonnage?`,
`<p>Clamp force = projected area of the parts and runner × cavity pressure, plus a margin of about 10 to 20%.</p><p>Example: 100 cm² projected area × 400 kg/cm² = 40,000 kg, so about 40 t, or about 45 to 50 t with the margin. Cavity pressure depends on the material, wall thickness and flow length, so use mould flow results or supplier data where you can.</p>`],
[`What are sink marks and how do you avoid them?`,
`<p>Sink marks are dents over thick sections where the inside keeps shrinking after the skin has frozen. Keep walls uniform, make ribs about 50 to 60% of the wall thickness, core out thick bosses, gate into the thick section and hold the packing pressure longer.</p>`],
[`What causes short shot, flash and burn marks?`,
`<ul><li>Short shot: not enough material, pressure or temperature, or trapped air. Increase shot size or pressure, raise melt temperature, or enlarge the gate.</li><li>Flash: plastic escapes at the parting line because of low clamp force, worn shut-offs or too much pressure.</li><li>Burn marks: trapped air is compressed and burns the plastic. Add or clean vents and reduce injection speed.</li></ul>`],
[`Why does the mould need vents?`,
`<p>Air in the cavity must escape as plastic fills it, or it causes short shots and burn marks. Vents are very shallow slots, roughly 0.01 to 0.05 mm deep depending on the plastic, so air escapes but plastic does not. Thin-flowing plastics such as nylon need the shallowest vents.</p>`],
[`How do you mould an undercut?`,
`<p>An undercut is a feature that stops the part coming straight out. External undercuts use side actions (sliders) moved by angle pins or cylinders. Internal undercuts use lifters on the ejector plate, collapsible cores or unscrewing cores for threads. Small, flexible undercuts can sometimes be stripped off.</p>`],
[`What is the difference between a hot runner and a cold runner?`,
`<p>A cold runner solidifies with each shot and is removed as scrap or regrind. A hot runner keeps the plastic molten in a heated manifold, so there is no runner waste and the cycle can be shorter, but the mould costs more and needs temperature control and maintenance.</p>`]]},
{id:'shop',t:'Troubleshooting and safety',d:'Practical questions where they check how you think on the shop floor.',q:[
[`A drilled hole is oversized. What would you check?`,
`<p>First make sure the measurement is right. Then check the drill: correct size, sharp, and both lips ground to equal length and angle. Check spindle and chuck runout, whether the work is clamped firmly, the feed and speed, and whether a centre or pilot hole was used. If the size must be accurate, drill undersize and ream.</p>`],
[`A bearing is running hot. What could be the cause?`,
`<p>Too much or too little grease, the wrong lubricant, contamination, misalignment, too tight a fit or preload, belt tension too high, or a damaged bearing. Stop and isolate the machine safely, check temperature, noise and vibration, look at the lubrication and alignment, and record what you find.</p>`],
[`A part fails inspection. What is your first action?`,
`<p>Stop and contain: tag and separate the part and any others made the same way so they cannot move on. Inform the supervisor or quality team. Recheck the measurement with a calibrated instrument. Then find the root cause, for example with 5 Whys or a fishbone diagram, and fix it before restarting.</p>`],
[`The drawing and a verbal instruction do not match. What do you do?`,
`<p>Follow the latest released drawing and do not change it on a verbal instruction. Ask the supervisor or design engineer to confirm, and get the change in writing through a revised drawing or change note before making the part.</p>`],
[`What is lockout/tagout?`,
`<p>Before maintenance, every energy source (electrical, hydraulic, pneumatic, stored springs and gravity) is switched off and locked, and a tag with your name is fitted. You then test that the machine cannot start before working. Only the person who fitted the lock removes it.</p>`],
[`What is the difference between preventive, predictive and breakdown maintenance?`,
`<ul><li>Breakdown: repair after the machine fails.</li><li>Preventive: scheduled work, such as lubrication and part replacement at fixed intervals.</li><li>Predictive: work planned from the machine's condition, such as vibration, temperature or oil analysis.</li></ul>`],
[`What safety rules do you follow on a lathe or drilling machine?`,
`<p>Wear safety glasses and safety shoes, tie back long hair and remove loose clothing and jewellery. Do not wear gloves near rotating parts. Clamp the work; never hold it by hand while drilling. Keep guards in place, never leave the chuck key in the chuck, and stop the machine before measuring or clearing chips.</p>`]]},
{id:'hr',t:'HR and general',d:'The questions in every interview. Prepare true answers with one example each.',q:[
[`Tell me about yourself.`,
`<p>Keep it to 45 to 60 seconds: your qualification and year, two or three subjects or skills that fit the job, one real project, internship or workshop task, and the role you want.</p><p class="tip"><b>Template:</b> "I completed a Diploma in Mechanical Engineering in [year]. I enjoy [design or manufacturing], and I use [SolidWorks, AutoCAD, measuring instruments]. In [project or training] I [one specific task and result]. I'm looking for a role where I can apply this and keep learning."</p>`],
[`Why did you choose mechanical engineering?`,
`<p>Give a real reason and connect it to the job: for example, you like seeing how machines and parts are made, and you enjoy turning a drawing into a real part. A short story from your college workshop or a project makes it believable.</p>`],
[`What are your strengths and weaknesses?`,
`<p>For each strength, give one example that proves it, such as finishing a SolidWorks project on time or finding the cause of a fault.</p><p>For a weakness, choose a real one that does not block the job, and say what you are doing about it. For example: "I was slow in AutoCAD, so I practise drawings every day and now use shortcuts."</p>`],
[`Why should we hire you?`,
`<p>Link three things to the job description: the basics you know, the tools you can use, and your attitude to learning and safety. Keep it short and specific to this company.</p>`],
[`Where do you see yourself in five years?`,
`<p>Show that you want to grow in this field: for example, becoming strong in design or tool room work, handling projects on your own, and taking on more responsibility in the company.</p>`],
[`What are your salary expectations?`,
`<p>Research the usual range for the role and city first. Say you are flexible and ask about the range for the role and the full package. If you must give a number, give a realistic range.</p>`],
[`What if you do not know the answer to a technical question?`,
`<p>Say so honestly, explain what you do know about the topic and how you would find the answer, for example from the standard, the drawing or a senior engineer. Never guess with confidence.</p>`],
[`What questions should I ask the interviewer?`,
`<p>Ask about the work: what a normal day looks like, what software and machines the team uses, what training is given to new joiners, and how performance is reviewed. Avoid asking only about salary and leave in the first round.</p>`]]}
];
const IVN=IVQ.reduce((s,t)=>s+t.q.length,0);
const ivPage=()=>page('Interview','Questions with model answers for mechanical, CAD and manufacturing interviews. Read a question, answer it aloud, then open the answer and compare.',
 '<h3>How to answer a technical question</h3>'+steps([['Define it in one sentence','Start with a clear definition, with the formula and unit if there is one.'],['Explain how it works','Say why it matters or how it behaves, in simple words.'],['Give a real example','A machine, part or project from your workshop, internship or CAD work.'],['Add a check or limit','Mention a tolerance, safety point or quality check where it fits.'],['For a problem question','Go in order: make it safe, look at the symptoms, list likely causes, test, fix, then record it.']])+
 `<div class="ivbar"><input id="ivQ" type="search" placeholder="Search questions, e.g. fit, draft, MMC" aria-label="Search interview questions"><button type="button" id="ivRand">Random question</button><button type="button" id="ivOpen">Open all</button><button type="button" id="ivShut">Close all</button><span class="ivcount" id="ivCount" aria-live="polite">${IVN} questions in ${IVQ.length} topics</span></div>`+
 jump(IVQ.map(t=>['iv-'+t.id,t.t]))+
 IVQ.map(t=>`<section class="ivt" id="iv-${t.id}"><h3>${t.t}<span class="ivc">${t.q.length} questions</span></h3><p class="sub">${t.d}</p>${t.q.map(([q,a],j)=>`<details class="qa" id="iv-${t.id}-${j+1}"><summary>${q}</summary><div class="ans">${a}</div></details>`).join('')}</section>`).join('')+
 '<p class="note" id="ivNone" hidden>No question matches that search. Try a shorter word.</p>'+
 '<h3>Take it with you</h3><div class="grid"><div class="tool dl"><span class="tag">PPTX 91 KB</span><h4>Diploma Mechanical Engineer Interview Preparation</h4><p>The full slide deck with formulas, workshop topics, HR questions and two mock interview rounds.</p><div><a class="get" href="Diploma_Mechanical_Engineer_Interview_Preparation_Complete.pptx" download>Download PPTX</a></div></div><div class="tool"><h4>Revise GD&amp;T</h4><p>The Notes page has a note for every GD&amp;T symbol with its tolerance zone drawn out, and the Calculators page has working calculators for the formulas above.</p></div></div>'+
 '<p class="note" style="margin-top:1.2rem">Model answers are a starting point. Say them in your own words and back them with your own examples. Never claim a skill or experience you do not have.</p>');

/* ================= Slides ================= */
/* ================= Machine concept animations (tap an image to play) ================= */
const MANIM=(()=>{
  const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ez=x=>{x=cl(x);return x*x*(3-2*x)},sg=(t,a,b)=>ez((t-a)/(b-a));
  const fr=x=>x-Math.floor(x),n=v=>+v.toFixed(2),TAU=Math.PI*2;
  const Rk=(k,x,y,w,h,c)=>`<rect data-k="${k}" x="${x}" y="${y}" width="${w}" height="${h}" class="o ${c}"/>`;
  const Pk=(k,d,c='o',st='')=>`<path data-k="${k}" d="${d}" class="${c}"${st?` style="${st}"`:''}/>`;
  const Ck=(k,cx,cy,r,c)=>`<circle data-k="${k}" cx="${cx}" cy="${cy}" r="${r}" class="o ${c}"/>`;
  const G=(k,b)=>`<g data-k="${k}">${b}</g>`;
  const LF=(k,x,y,tx,ty,t)=>`<path data-k="${k}L" d="M${x} ${y}L${tx} ${ty}" class="ld"/><circle data-k="${k}D" cx="${x}" cy="${y}" r="2.5" class="dot"/><text x="${tx+(tx<x?-3:3)}" y="${ty+4}" text-anchor="${tx<x?'end':'start'}" class="lbt">${t}</text>`;
  const TG=(k,t,a='start')=>`<text data-k="${k}" text-anchor="${a}" class="lbt">${t}</text>`;
  const mvT=(K,k,x,y,a)=>{const e=K[k];e.setAttribute('x',n(cl(x,6,414)));e.setAttribute('y',n(y));if(a)e.setAttribute('text-anchor',a)};
  const mvL=(K,k,x,y,tx,ty)=>{K[k+'L'].setAttribute('d',`M${n(x)} ${n(y)}L${tx} ${ty}`);K[k+'D'].setAttribute('cx',n(x));K[k+'D'].setAttribute('cy',n(y))};
  const at=(e,o)=>{for(const k in o)e.setAttribute(k,typeof o[k]==='number'?n(o[k]):o[k])};
  const tr=(e,x,y)=>e.setAttribute('transform',`translate(${n(x)} ${n(y)})`);
  const rot=(e,a,cx,cy)=>e.setAttribute('transform',`rotate(${n(a)} ${cx} ${cy})`);
  const op=(e,v)=>e.setAttribute('opacity',n(cl(v)));
  const dots=(p,m,c)=>Array.from({length:m},(_,i)=>`<circle data-k="${p}${i}" cx="-20" cy="-20" r="2" style="fill:${c}" opacity="0"/>`).join('');
  /* angle of a spindle that spins up over 1 s, runs, and slows over 1 s at the end */
  const spin=(t,w,t1,t2)=>t<1?.5*w*t*t:t<t1?.5*w+w*(t-1):t<t2?.5*w+w*(t1-1)+w*(t-t1)-.5*w*(t-t1)*(t-t1)/(t2-t1):.5*w+w*(t1-1)+.5*w*(t2-t1);
  const chips=(K,p,m,on,t,x,y,dir=1)=>{for(let i=0;i<m;i++){const q=fr(t*2.4+i/m),s=1+(i%3)*.35;at(K[p+i],{cx:x+dir*q*16*s,cy:y-q*20*s+q*q*34});op(K[p+i],on?1-q:0)}};

  const M={};

  /* ---------- Lathe ---------- */
  M.lathe={dur:13,steps:[[0,'The motor turns the spindle. The chuck grips the bar and spins it.'],[1.3,'The cross slide moves the tool in to set the depth of cut.'],[2.5,'The lead screw drives the carriage along the bed. Behind the tool the bar is now a smaller diameter.'],[9,'The tool backs out and the carriage returns to the start.'],[12,'The spindle stops, ready for the next bar.']],
  build:()=>svg('Centre lathe working: the bar spins and the tool feeds along it',
    R(40,192,30,28,'st')+R(350,192,28,28,'st')+R(30,176,360,16,'dk')+R(90,196,250,5,'br')+Pk('ls','M90 198.5H340','','stroke:#6d4f17;stroke-width:5;stroke-dasharray:2 5;fill:none')+
    R(30,94,88,82,'st')+R(118,110,18,54,'dk')+Rk('j0',136,106,10,12,'dk')+Rk('j1',136,156,10,12,'dk')+Rk('j2',136,130,10,12,'dk')+
    G('car',R(186,150,60,26,'st')+R(196,138,44,12,'dk')+R(208,108,26,30,'dk'))+
    Rk('wf',146,124,110,30,'br')+Rk('wc',256,128,0,22,'br')+Pk('m0','','o thin')+Pk('m1','','o thin')+
    R(300,112,62,64,'st')+R(262,128,40,12,'st')+P('256,139 264,133 264,145','dk')+
    G('tool',R(206,112,6,10,'dk')+P('209,113 209,123 200,128','hot'))+
    dots('c',6,'#c8501e')+RA(127,139,34,200,245)+
    L(70,100,73,50,'Headstock (spindle, gearbox)')+L(127,115,153,82,'Chuck')+L(165,128,203,64,'Workpiece')+LF('tp',234,118,265,90,'Tool post and tool')+L(330,112,343,74,'Tailstock')+LF('ca',240,170,273,214,'Carriage')+L(95,199,103,226,'Lead screw')),
  frame(t,K){
    const th=spin(t,TAU*1.1,12,13);
    for(let k=0;k<3;k++){const a=th+k*TAU/3;at(K['j'+k],{y:139-27*Math.cos(a)-6});op(K['j'+k],Math.sin(a)>0?1:.35)}
    const dx=t<2.5?50:t<9?50-85*sg(t,2.5,9):t<10?-35:-35+85*sg(t,10,12);
    const dy=t<9?-8+8*sg(t,1.3,2.4):-8*sg(t,9,9.8);
    const cutX=t<2.4?256:200+(t<9?Math.min(50,dx):-35);
    at(K.wf,{width:cutX-146});at(K.wc,{x:cutX,width:256-cutX});
    for(let k=0;k<2;k++){const a=th*1+k*Math.PI,y=139-13*Math.cos(a);K['m'+k].setAttribute('d',Math.sin(a)>0?`M147 ${n(y)}H${Math.abs(y-139)>10.5?n(cutX):255}`:'')}
    tr(K.car,dx,0);tr(K.tool,dx,dy);
    K.ls.setAttribute('stroke-dashoffset',n(dx*.7));
    chips(K,'c',6,t>2.4&&t<9,t,200+dx,127,1);
    mvL(K,'tp',234+dx,118+dy,265,90);mvL(K,'ca',240+dx,170,273,214);
  }};

  /* ---------- Vertical milling machine ---------- */
  M.mill={dur:12,steps:[[0,'The motor turns the spindle and the end mill.'],[1,'The table moves the work under the cutter (X axis).'],[2.4,'The head lowers the turning cutter into the work to set the depth (Z axis).'],[3.6,'The table feeds the work past the cutter. The flutes cut chips and leave a slot.'],[9,'The cutter lifts clear and the table returns.'],[11.5,'The spindle stops.']],
  build:()=>{const id='mc'+Math.random().toString(36).slice(2,8);return svg('Vertical milling machine working: the cutter turns and the table feeds the work',
    R(30,208,270,12,'dk')+R(40,32,44,176,'st')+R(40,32,176,40,'st')+R(128,8,56,24,'dk')+R(84,186,70,22,'st')+R(92,172,196,14,'dk')+
    G('tb',R(108,154,180,18,'st')+R(150,138,90,16,'sky')+Rk('sl',155,138,10,0,'air'))+
    R(168,72,16,36,'dk')+
    G('q',`<clipPath id="${id}"><rect x="171" y="108" width="10" height="32"/></clipPath>`+R(171,108,10,32,'br')+`<path data-k="fl" d="" class="o" clip-path="url(#${id})"/>`)+
    dots('c',6,'#c8501e')+
    L(84,110,113,110,'Column')+L(184,18,233,18,'Motor')+L(205,52,253,50,'Head and spindle drive')+L(176,90,253,90,'Spindle')+LF('em',181,125,253,122,'End mill')+LF('wk',238,146,303,140,'Workpiece')+LF('tt',280,163,303,182,'Table: X and Y feed')+L(250,214,303,218,'Base'))},
  frame(t,K){
    const th=spin(t,TAU*1.6,11.5,12),ph=fr(th/TAU)*12;
    let d='';for(let y=112;y<=144;y+=8)for(const s of[-12,0,12])d+=`M${n(171+ph+s-6)} ${y}l7 -5`;K.fl.setAttribute('d',d);
    const dx=t<1?40:t<2.4?40-24*sg(t,1,2.4):t<3.6?16:t<9?16-70*sg(t,3.6,9):t<10?-54:-54+94*sg(t,10,11.5);
    const dz=t<2.4?-10:t<9?-10+14*sg(t,2.4,3.6):4-14*sg(t,9,10);
    tr(K.tb,dx,0);tr(K.q,0,dz);
    const cut=t>=2.4;at(K.sl,{x:155,width:cut?Math.max(10,(t<9?181-dx:235)-155):0,height:cut?(t<9?cl(dz+2,0,6):6):0});
    chips(K,'c',6,t>3.2&&t<9,t,181,140+Math.min(dz,4)-2,1);
    mvL(K,'em',181,125+dz,253,122);mvL(K,'wk',238+dx,146,303,140);mvL(K,'tt',280+dx,163,303,182);
  }};

  /* ---------- Climb and conventional milling ---------- */
  /* Six teeth and a 60 degree arc of cut, so one tooth is always cutting. Feed per tooth is drawn large so the chip can be seen. */
  const UD={R:44,f:9,y:72,x:[88,314]};
  M.updown={dur:20,steps:[[0,'Slow motion. Both cutters turn the same way. Only the feed direction of the work is different.'],[4,'Left, climb (down) milling: the work moves the same way as the cutting tooth. The chip starts thick and ends thin.'],[8,'Right, conventional (up) milling: the work moves against the tooth. The tooth rubs first, then the chip gets thicker.'],[12,'With the cutter above the work, climb milling pushes the work down. Conventional milling tries to lift it, so clamp it well.'],[16,'Use climb milling on a rigid CNC for a better finish. Use conventional milling on an old machine with play (backlash) in the feed screw.']],
  build:()=>{const id='ud'+Math.random().toString(36).slice(2,8),q=a=>a*Math.PI/180,
    teeth=Array.from({length:6},(_,i)=>[[44,0],[28,4],[28,-38],[39,-14]].map(([r,a])=>`${n(r*Math.cos(q(i*60+a)))},${n(r*Math.sin(q(i*60+a)))}`)).map(t=>[t[2],t[3],t[0],t[1]].join(' ')).join(' ');
    return svg('Climb milling and conventional milling side by side, with the chip each one makes',
    ['Climb (down) milling','Conventional (up) milling'].map((h,i)=>{const cx=UD.x[i],l=i?216:6,d=i?1:-1;return T2(l+99,16,h,'middle',12.5,600)+
     `<clipPath id="${id+i}"><rect x="${l}" y="20" width="198" height="126"/></clipPath><g clip-path="url(#${id+i})">`+Pk('w'+i,'','o sky')+Pk('g'+i,'','o thin')+Pk('h'+i,'','o hot')+'</g>'+
     `<g transform="translate(${cx} ${UD.y})"><g data-k="c${i}">${P(teeth)}</g>${C(0,0,4,'dk')}</g>`+RA(cx,UD.y,17,200,340)+
     A(l+99-d*16,132,l+99+d*22,132)+T2(l+99-d*22,136,'Work feed',i?'end':'start',11,600)+
     G('f'+i,(i?A(238,114,238,76)+T2(246,62,'Lifts'):A(168,64,168,104)+T2(168,56,'Pushes down')))+
     P(i?'250,186 380,164 380,186':'40,164 40,186 170,186','hot')+Pk('m'+i,'','curve')+
     T2(l+99,204,i?'Chip starts thin, ends thick':'Chip starts thick, ends thin','middle',11.5,600)}).join('')+
    Ln(210,24,210,206,'thin')+T2(210,222,'Chip shape is drawn larger. The blue line shows how far the tooth has cut.','middle',10.5))},
  frame(t,K){
    const s=fr(t),{R:r,f,y}=UD;
    UD.x.forEach((cx,i)=>{const d=i?-1:1,l=i?216:6,far=i?l-4:l+202,near=i?l+202:l-4;
      /* k runs from 0 to 1 along one cut. The part behind the tooth is cut, the part ahead still has the chip on it. */
      const pt=(k,o)=>{const a=(i?k:1-k)*Math.PI/3;return `${n(cx+d*(r*Math.sin(a)+f*(k-s-o)))} ${n(y+r*Math.cos(a))}`};
      const ks=Array.from({length:21},(_,j)=>j/20),done=ks.filter(k=>k<s).concat(s),left=[s].concat(ks.filter(k=>k>s));
      const now=done.map(k=>pt(k,0)).concat(left.map(k=>pt(k,0))),edge=i?now:now.slice().reverse();
      K['w'+i].setAttribute('d',`M${near} 146V116L${edge.join('L')}L${far} 94V146Z`);
      /* The chip ends along the face of the tooth, so its outer edge starts where that face meets the last cut. */
      const a=(i?s:1-s)*Math.PI/3,k2=cl(s-d*Math.asin(f*Math.cos(a)/r)*3/Math.PI),last=[k2].concat(ks.filter(k=>k>k2));
      K['h'+i].setAttribute('d','M'+left.map(k=>pt(k,0)).concat(last.reverse().map(k=>pt(k,1))).join('L')+'Z');
      let g='';for(let x=l-20+(i?1:-1)*(t*f%20)+(i?0:20);x<l+220;x+=20)g+=`M${n(x)} 120v6`;K['g'+i].setAttribute('d',g);
      K['c'+i].setAttribute('transform',`rotate(${n(30+60*s)})`);
      const mx=(i?250:40)+130*s,top=i?186-22*s:164+22*s;K['m'+i].setAttribute('d',`M${n(mx)} ${n(top-4)}V190`);
      op(K['f'+i],t>=12&&t<16?1:0)});
  }};

  /* ---------- Hydraulic press ---------- */
  M.press={dur:11,steps:[[0,'The pump starts and pushes oil along the pipe to the top of the cylinder.'],[1,'Oil fills the cylinder above the piston and drives the ram and platen down.'],[4,'The platen meets the part. Pressure rises and the force F = p × A squeezes it into the die.'],[5.8,'The relief valve caps the pressure while the press holds.'],[6.8,'The valve reverses the flow, oil goes back to the tank and the ram returns.'],[10,'The pressed part is taken out.']],
  build:()=>svg('Hydraulic press working: oil pressure drives the ram down onto the part',
    R(70,204,280,12,'dk')+R(86,52,16,152,'st')+R(318,52,16,152,'st')+R(70,30,280,22,'dk')+
    R(185,52,50,48,'st')+R(188,55,44,42,'air')+`<rect data-k="oil" x="188" y="55" width="44" height="3" style="fill:#7fb2ff"/>`+Rk('pi',188,58,44,6,'dk')+Rk('ram',200,64,20,74,'st')+Rk('pl',150,138,120,16,'st')+
    R(110,196,200,8,'dk')+Rk('wk',170,184,80,12,'hot')+
    G('fa',A(165,112,165,134)+A(255,112,255,134))+
    `<path d="M382 150V64H236" class="ld" style="stroke-width:3"/>`+Pk('fw','M382 150V64H236','','stroke:#4f86ff;stroke-width:3;stroke-dasharray:6 8;fill:none')+
    R(355,150,55,52,'dk')+C(382,170,9,'st')+Pk('pr','M382 170V162','o')+
    Ln(382,100,387,100)+`<circle cx="398" cy="100" r="11" class="o wh"/>`+Pk('gn','M398 100L398 91','nd')+T2(398,84,'Gauge','middle',9,600)+
    T2(382,216,'Pump and tank','middle',10,600)+
    L(100,34,113,18,'Crosshead')+L(94,90,133,94,'Column')+L(235,78,273,82,'Cylinder')+LF('rm',220,118,273,118,'Ram')+LF('pt',240,150,250,172,'Platen')+L(180,190,130,222,'Workpiece and die')),
  frame(t,K){
    const d=t<1?0:t<4?30*sg(t,1,4):t<5.8?30+4*sg(t,4,5.8):t<7.3?34:34-34*sg(t,7.3,10);
    const p=t<1?.1*sg(t,0,1):t<4?.15:t<5.8?.15+.85*sg(t,4,5.8):t<6.8?1:t<7.3?1-.85*sg(t,6.8,7.3):t<10?.15:.15-.15*sg(t,10,10.6);
    at(K.oil,{height:3+d});at(K.pi,{y:58+d});at(K.ram,{y:64+d});at(K.pl,{y:138+d});
    const h=12-(t<4?0:4*sg(t,4,5.8)),w=80*12/h;at(K.wk,{x:210-w/2,y:196-h,width:w,height:h});
    tr(K.fa,0,d);op(K.fa,(p-.2)/.6);
    const flow=t<6.8?sg(t,0,1)*(t<5.8?1:.2):t<10?-1:0;
    K.fw.setAttribute('stroke-dashoffset',n(-(t<6.8?t*28:6.8*28-(t-6.8)*28)));op(K.fw,Math.abs(flow)>.05?1:.25);
    rot(K.pr,t*400*(t<10.5?1:0),382,170);
    const ga=(-120+240*p)*Math.PI/180;K.gn.setAttribute('d',`M398 100L${n(398+9*Math.sin(ga))} ${n(100-9*Math.cos(ga))}`);
    mvL(K,'rm',220,118+d,273,118);mvL(K,'pt',240,150+d,250,172);
  }};

  /* ---------- Centrifugal pump ---------- */
  const HL=['M190 132A20 20 0 1 1 150 132A20 20 0 1 1 190 132','M218 132A48 48 0 1 1 122 132A48 48 0 1 1 218 132','M238 132A68 68 0 1 1 102 132A68 68 0 1 1 238 132','M231 4H275V132H231Z'];
  M.pump={dur:8,steps:[[0,'The motor turns the impeller. Liquid enters at the centre, called the eye.'],[2,'The curved vanes throw the liquid outwards at high speed.'],[4,'The volute casing widens. The liquid slows down and its pressure rises.'],[6,'The liquid leaves through the discharge pipe under pressure.']],
  build:()=>svg('Centrifugal pump working: the impeller throws liquid out to the discharge',
    C(170,132,66,'st')+R(236,46,34,86,'st')+R(232,38,42,8,'dk')+
    G('imp',C(170,132,46,'br')+Array.from({length:6},(_,k)=>{const a=k*60,p=(r,d)=>[(170+r*Math.cos((a+d)*Math.PI/180)).toFixed(1),(132+r*Math.sin((a+d)*Math.PI/180)).toFixed(1)],[x1,y1]=p(18,0),[x2,y2]=p(32,22),[x3,y3]=p(45,44);return `<path d="M${x1} ${y1}Q${x2} ${y2} ${x3} ${y3}" class="o"/>`}).join('')+C(170,132,18,'air')+C(170,132,5,'dk')+Ln(170,132,170,120))+
    RA(170,132,56,175,105)+A(253,34,253,10)+dots('p',18,'#4f86ff')+
    Pk('hl',HL[0],'','fill:none;stroke:#f08a3c;stroke-width:2.5;stroke-dasharray:6 4')+
    L(130,180,90,212,'Volute casing')+L(195,165,265,194,'Impeller with vanes')+L(176,128,303,154,'Suction eye (inlet)')+L(270,70,313,74,'Discharge pipe')),
  frame(t,K,st){
    rot(K.imp,-t*270,170,132);
    const col=['#9ec3ff','#4f86ff','#2a63d4','#163f99'];
    for(let i=0;i<18;i++){const u=fr(t/4+i/18),a0=(i*137.5)%360;let x,y,c;
      if(u<.35){const q=u/.35,r=12+34*q,a=(a0-80*q)*Math.PI/180;x=170+r*Math.cos(a);y=132+r*Math.sin(a);c=q<.4?0:1}
      else if(u<.8){const a1=a0-80,aT=360*Math.floor((a1-20)/360),q=(u-.35)/.45,a=(a1-(a1-aT)*q)*Math.PI/180,r=49+9*q;x=170+r*Math.cos(a);y=132+r*Math.sin(a);c=2}
      else{const q=(u-.8)/.2;if(q<.25){x=228+25*q/.25;y=132-14*q/.25}else{x=253;y=118-106*(q-.25)/.75}c=3}
      at(K['p'+i],{cx:x,cy:y,r:2.6});K['p'+i].style.fill=col[c];op(K['p'+i],Math.min(u/.06,y<24?(y-10)/14:1))}
    K.hl.setAttribute('d',HL[Math.min(3,Math.floor(t/2))]);
  }};

  /* ---------- Belt conveyor ---------- */
  const BELT='M70 84H350A26 26 0 0 1 350 136H70A26 26 0 0 1 70 84Z',CV=8*(TAU/3)*26/12,BX=[[34,24],[26,18],[34,28]];
  const HC=['M381 110A31 31 0 1 1 319 110A31 31 0 1 1 381 110','M64 78H356V90H64Z','M101 110A31 31 0 1 1 39 110A31 31 0 1 1 101 110M96 84H344V96H96Z','M366 40H418V110H366Z'];
  M.conveyor={dur:12,steps:[[0,'The motor and gearbox turn the drive pulley at the head end.'],[3,'Friction between the drive pulley and the belt pulls the belt. The top side carries the loads.'],[6,'Idler rollers hold up the belt and the tail pulley keeps it tight.'],[9,'At the head end the loads drop off onto the next station.']],
  build:()=>svg('Belt conveyor working: the drive pulley pulls the belt and the loads ride along',
    R(30,208,360,6,'dk')+R(140,138,8,70,'dk')+R(300,138,8,70,'dk')+
    `<path d="${BELT}" class="o" style="stroke-width:5;fill:#eef2f4"/>`+Pk('bd',BELT,'',`fill:none;stroke:#9fb3c2;stroke-width:2.5;stroke-dasharray:12 ${n(CV*12/18-12)}`)+
    C(70,110,23,'st')+Pk('s1','','o')+C(70,110,5,'dk')+C(350,110,23,'st')+Pk('s2','','o')+C(350,110,5,'dk')+
    [110,170,230,290].map(x=>C(x,90,4,'dk')).join('')+[130,220,300].map(x=>C(x,130,4,'dk')).join('')+
    BX.map(([w,h],i)=>Rk('b'+i,0,0,w,h,'br')).join('')+
    R(380,98,30,34,'dk')+Ln(373,115,380,115)+C(395,115,8,'st')+Pk('mm','','o')+T2(215,198,'Belt moves →','middle',11,600)+
    Pk('hl',HC[0],'','fill:none;stroke:#f08a3c;stroke-width:2.5;stroke-dasharray:6 4')+
    L(350,90,330,24,'Drive pulley')+L(70,125,73,184,'Tail pulley')+L(200,136,203,174,'Belt (return side)')+LF('lo',147,60,153,28,'Load')+L(395,132,385,170,'Motor')),
  frame(t,K){
    K.bd.setAttribute('stroke-dashoffset',n(-CV*t));
    const a=CV*t/26,sp=(cx,cy,r)=>[0,1,2].map(k=>{const b=a+k*TAU/3;return `M${cx} ${cy}L${n(cx+r*Math.cos(b))} ${n(cy+r*Math.sin(b))}`}).join('');
    K.s1.setAttribute('d',sp(70,110,20));K.s2.setAttribute('d',sp(350,110,20));K.mm.setAttribute('d',sp(395,115,7).split('M').slice(0,2).join('M'));
    let best=null;BX.forEach(([w,h],i)=>{const s=(t+i*4)%12,e=K['b'+i];let x,y,o=1,r=0;
      if(s<8.26){x=60+CV*s;y=84-30*(1-ez(s/.5));o=s/.3}
      else{const q=Math.min(.6,s-8.26);x=360+CV*q;y=84+300*q*q;r=q*90;o=1-q/.6}
      at(e,{x:x-w/2,y:y-h});e.setAttribute('transform',`rotate(${n(r)} ${n(x)} ${n(y-h/2)})`);op(e,o);
      if(s>.5&&s<8.26&&(!best||Math.abs(x-200)<Math.abs(best[0]-200)))best=[x,y-h]});
    if(best)mvL(K,'lo',best[0],best[1],153,28);
    K.hl.setAttribute('d',HC[Math.min(3,Math.floor(t/3))]);
  }};

  /* ---------- Overhead crane ---------- */
  M.crane={dur:20,steps:[[0,'The hoist winds the wire rope and lifts the load.'],[3,'The trolley runs across the bridge girder (cross travel).'],[6.5,'The whole bridge runs along the runway rails, away from you (long travel). The top view shows it.'],[10,'The hoist lowers the load at its new place and the sling is released.'],[13,'The empty hook goes back, ready for the next load.']],
  build:()=>svg('Overhead crane working: hoist, trolley and bridge motions',
    R(10,214,400,6,'dk')+R(26,62,16,152,'st')+R(378,62,16,152,'st')+R(14,54,40,10,'dk')+R(366,54,40,10,'dk')+R(20,64,380,16,'st')+
    G('ld',R(160,162,84,46,'hot')+T2(202,190,'Load','middle',12,600))+G('ln',R(160,162,84,46,'hot')+T2(202,190,'Load','middle',12,600))+
    G('tr',R(170,48,60,16,'br')+C(182,68,4,'dk')+C(218,68,4,'dk')+R(188,34,28,14,'dk'))+
    Pk('rp','M202 64V138','','stroke:#14222e;stroke-width:2;fill:none')+Rk('hb',190,138,24,14,'dk')+Pk('sl','M202 152V162','o')+
    `<rect x="352" y="0" width="62" height="42" class="o wh"/>`+T2(383,9,'Top view','middle',8,600)+Ln(358,12,358,40)+Ln(408,12,408,40)+
    Rk('mb',358,34,50,4,'st')+Ck('ml',383,36,3,'hot')+Ck('mt',383,36,2.2,'dk')+
    L(90,72,100,104,'Bridge girder')+TG('tt','Trolley and hoist','middle')+TG('wr','Wire rope')+TG('hk','Hook block')+L(34,150,63,189,'Runway column')),
  frame(t,K){
    const h=t<.5?0:t<3?40*sg(t,.5,3):t<10?40:t<12.5?40-40*sg(t,10,12.5):t<13?0:t<14.5?40*sg(t,13,14.5):t<18?40:40-40*sg(t,18,19.5);
    const dx=t<3?0:t<6.5?110*sg(t,3,6.5):t<14.5?110:110-110*sg(t,14.5,18);
    const b=t<6.5?0:t<10?sg(t,6.5,10):t<14.5?1:1-sg(t,14.5,18);
    const hooked=t<12.6;
    tr(K.tr,dx,0);K.rp.setAttribute('d',`M${n(202+dx)} 64V${n(138-h)}`);at(K.hb,{x:190+dx,y:138-h});
    K.sl.setAttribute('d',hooked?`M${n(202+dx)} ${n(152-h)}V${n(162-h)}`:'');
    tr(K.ld,hooked?dx:110,hooked?-h:0);op(K.ld,t<19.5?1:1-sg(t,19.5,20));
    tr(K.ln,0,0);op(K.ln,t<19.5?0:sg(t,19.5,20));
    const by=34-22*b,mx=v=>358+50*((202+v-34)/352);
    at(K.mb,{y:by});at(K.mt,{cx:mx(dx),cy:by+2});
    if(hooked)at(K.ml,{cx:mx(dx),cy:by+2});op(K.ml,t<19.5?1:1-sg(t,19.5,20));
    mvT(K,'tt',Math.min(300,200+dx),26);mvT(K,'wr',207+dx,94);dx>60?mvT(K,'hk',185+dx,149-h,'end'):mvT(K,'hk',219+dx,149-h,'start');
  }};

  /* ---------- Robot arm ---------- */
  const RK=[[0,193,100,0,0],[1.6,200,140,0,0],[2.3,200,170,0,0],[2.9,200,170,1,0],[3.8,190,110,1,0],[4.6,118,92,1,0],[7,118,92,1,180],[7.9,87,140,1,180],[8.6,87,170,1,180],[9.2,87,170,0,180],[10.1,118,100,0,180],[12.5,118,100,0,0],[13.6,193,100,0,0],[15,193,100,0,0]];
  const L1=95,L2=102,SX=125,SY=150;
  const pose=t=>{let i=0;while(i<RK.length-2&&t>=RK[i+1][0])i++;const a=RK[i],b=RK[i+1],q=ez((t-a[0])/(b[0]-a[0]));return a.map((v,j)=>j?v+(b[j]-v)*q:t)};
  const ik=(r,y)=>{const dy=y-SY,d=Math.min(Math.hypot(r,dy),L1+L2-.5),a=Math.atan2(dy,r),c=Math.acos(cl((L1*L1+d*d-L2*L2)/(2*L1*d),-1,1));return [L1*Math.cos(a-c),SY+L1*Math.sin(a-c)]};
  M.robot={dur:15,steps:[[0,'The shoulder (axis 2) and elbow (axis 3) swing the gripper over the part.'],[1.6,'The arm lowers and the gripper closes on the part.'],[2.9,'The arm lifts and folds in. The wrist (axis 5) keeps the gripper level.'],[4.6,'The base (axis 1) turns 180°. In this side view the arm swings toward you and out the other side.'],[7,'The arm reaches down and the gripper opens to place the part.'],[9.2,'The arm folds, the base turns back and the robot returns home for the next part.']],
  build:()=>{const bar=(k,w,c)=>Pk(k+'1','','',`stroke:#14222e;stroke-width:${w+3};stroke-linecap:round;fill:none`)+Pk(k+'2','','',`stroke:${c};stroke-width:${w};stroke-linecap:round;fill:none`);
    return svg('Robot arm working: pick a part, turn the base and place it',
    R(60,198,140,12,'dk')+R(310,176,30,34,'st')+R(23,176,30,34,'st')+R(105,160,40,38,'st')+Pk('tm','','o thin')+
    `<path d="M72 192Q125 216 178 192" class="ar"/>`+
    Rk('pt',318,164,14,12,'hot')+Rk('pn',318,164,14,12,'hot')+
    bar('ua',14,'#9fb3c2')+bar('fa',12,'#9fb3c2')+C(125,150,13,'br')+Ck('je',190,80,12,'br')+
    Pk('gh','','o dk')+Pk('g1','','',`stroke:#4a5d6c;stroke-width:5;fill:none`)+Pk('g2','','',`stroke:#4a5d6c;stroke-width:5;fill:none`)+Ck('jw',290,100,9,'br')+
    L(160,206,203,222,'Base turns (axis 1)')+L(118,144,70,124,'Shoulder')+TG('ua','Upper arm')+TG('el','Elbow','middle')+TG('fo','Forearm','middle')+TG('wr','Wrist (axes 4 to 6)','middle')+TG('gr','Gripper','middle'))},
  frame(t,K){
    const [,rc,y,g,ph]=pose(t),s=Math.cos(ph*Math.PI/180),X=r=>SX+r*s;
    const [er,ey]=ik(rc-28,y),ex=X(er),wx=X(rc-28),wy=y;
    const ln=(k,x1,y1,x2,y2)=>{const d=`M${n(x1)} ${n(y1)}L${n(x2)} ${n(y2)}`;K[k+'1'].setAttribute('d',d);K[k+'2'].setAttribute('d',d)};
    ln('ua',SX,SY,ex,ey);ln('fa',ex,ey,wx,wy);at(K.je,{cx:ex,cy:ey});at(K.jw,{cx:wx,cy:wy});
    K.gh.setAttribute('d',`M${n(wx)} ${n(wy-10)}H${n(wx+10*s)}V${n(wy+10)}H${n(wx)}Z`);
    const gap=12+12*(1-g);
    K.g1.setAttribute('d',`M${n(wx+10*s)} ${n(wy-gap/2-2.5)}H${n(wx+40*s)}`);K.g2.setAttribute('d',`M${n(wx+10*s)} ${n(wy+gap/2+2.5)}H${n(wx+40*s)}`);
    const held=t>=2.9&&t<9.2,px=t<2.9?325:held?wx+28*s:38,py=t<2.9?170:held?wy:170;
    at(K.pt,{x:px-7,y:py-6});op(K.pt,t<13?1:1-sg(t,13,14));op(K.pn,t<13?0:sg(t,13,14));
    const tm=125+17*Math.sin(ph*Math.PI/180);K.tm.setAttribute('d',`M${n(tm)} 162V196`);
    const ux=(SX+ex)/2,uy=(SY+ey)/2,sd=ex>=SX?-1:1;mvT(K,'ua',ux+sd*12,uy+4,sd<0?'end':'start');
    mvT(K,'el',ex,ey-17);mvT(K,'fo',(ex+wx)/2,Math.min(ey,wy)-12);mvT(K,'wr',wx-14*s,wy+20,s>0?'end':'start');mvT(K,'gr',wx+28*s,wy-gap/2-11);
    const tv=t<3.8?1:t<4.1?1-sg(t,3.8,4.1):t<12.6?0:sg(t,12.6,12.9);['ua','el','fo','wr','gr'].forEach(k=>op(K[k],tv));
  }};

  /* ---------- Four-stroke engine ---------- */
  const ER=30,EL=60.7;
  M.engine={dur:8,steps:[[0,'Intake: the piston moves down with the intake valve open. Air and fuel are drawn in.'],[2,'Compression: both valves are closed and the piston moves up, squeezing the mixture.'],[4,'Power: the spark ignites the mixture and the hot gas pushes the piston down.'],[6,'Exhaust: the exhaust valve opens and the piston pushes the burnt gas out. The crank has turned twice.']],
  build:()=>svg('Four-stroke engine working through intake, compression, power and exhaust',
    C(180,196,32,'st')+C(180,196,6,'dk')+RA(180,196,42,200,250)+
    R(138,36,84,110,'st')+R(148,44,64,102,'air')+`<rect data-k="gas" x="148" y="44" width="64" height="44" style="fill:#9ec3ff"/>`+
    R(138,22,84,22,'dk')+R(176,4,8,20,'st')+Pk('spk','M180 44l-6 8l5 -1l-3 8l8 -10l-5 1l4 -6Z','','fill:#ffd54a;stroke:#c8501e;stroke-width:1')+
    Pk('iv','','',`stroke:#4a5d6c;stroke-width:4;fill:none`)+Pk('ev','','',`stroke:#4a5d6c;stroke-width:4;fill:none`)+
    G('ia',A(140,6,156,22))+G('ea',A(204,22,220,6))+
    G('pis',R(150,88,60,34,'dk')+Ln(150,95,210,95,'thin')+Ln(150,100,210,100,'thin'))+
    Pk('rod1','','',`stroke:#14222e;stroke-width:11;stroke-linecap:round;fill:none`)+Pk('rod2','','',`stroke:#9fb3c2;stroke-width:8;stroke-linecap:round;fill:none`)+
    Pk('crk','','',`stroke:#14222e;stroke-width:5;fill:none`)+Ck('cp',174.8,166.5,7,'br')+Ck('wp',180,106,4,'br')+
    T2(14,60,'Four strokes','start',11,600)+[['1 Intake',80],['2 Compression',96],['3 Power',112],['4 Exhaust',128]].map(([s,y],i)=>`<text data-k="s${i}" x="14" y="${y}" text-anchor="start">${s}</text>`).join('')+
    L(184,12,243,14,'Spark plug')+L(202,52,243,44,'Intake and exhaust valves')+L(212,70,243,72,'Combustion chamber')+LF('pw',208,108,243,104,'Piston with rings')+LF('cr',178,140,243,170,'Connecting rod')+L(205,200,243,205,'Crankshaft and web')),
  frame(t,K){
    const deg=720*t/8,th=deg*Math.PI/180,px=180+ER*Math.sin(th),py=196-ER*Math.cos(th);
    const wy=196-(ER*Math.cos(th)+Math.sqrt(EL*EL-ER*ER*Math.sin(th)**2)),top=wy-18,dy=top-88;
    tr(K.pis,0,dy);at(K.cp,{cx:px,cy:py});at(K.wp,{cy:wy});
    const rd=`M${n(px)} ${n(py)}L180 ${n(wy)}`;K.rod1.setAttribute('d',rd);K.rod2.setAttribute('d',rd);K.crk.setAttribute('d',`M180 196L${n(px)} ${n(py)}`);
    const li=deg<180?9*Math.sin(th):0,le=deg>=540?9*Math.sin((deg-540)*Math.PI/180):0;
    K.iv.setAttribute('d',`M160 24V${n(44+li)}M152 ${n(45.5+li)}H168`);K.ev.setAttribute('d',`M200 24V${n(44+le)}M192 ${n(45.5+le)}H208`);
    op(K.ia,li/5);op(K.ea,le/5);
    let c='#9ec3ff',o;
    if(deg<180)o=.25+.25*deg/180;else if(deg<360){c='#5d8fe8';o=.5+.35*(deg-180)/180}
    else if(deg<540){const q=(deg-360)/180;c=q<.08?'#ffe27a':q<.5?'#f08a3c':'#c79a6a';o=.95-.35*q}
    else{c='#9aa5ad';o=.6-.5*(deg-540)/180}
    K.gas.style.fill=c;op(K.gas,o);at(K.gas,{height:Math.max(0,top-44)});
    op(K.spk,deg>=352&&deg<378?1:0);
    const sI=Math.min(3,Math.floor(deg/180));for(let i=0;i<4;i++){K['s'+i].style.fill=i===sI?'#c8501e':'#14222e';K['s'+i].style.fontWeight=i===sI?'700':'400'}
    mvL(K,'pw',208,108+dy,243,104);mvL(K,'cr',(px+180)/2,(py+wy)/2,243,170);
  }};

  /* ================= Manufacturing process animations ================= */
  const hx=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),mix=(a,b,q)=>{q=cl(q);const A=hx(a),B=hx(b);return '#'+A.map((v,i)=>Math.round(v+(B[i]-v)*q).toString(16).padStart(2,'0')).join('')};
  const glow=f=>f<.3?mix('#9aa8b2','#7a4a3a',f/.3):f<.6?mix('#7a4a3a','#c8501e',(f-.3)/.3):f<.85?mix('#c8501e','#f08a3c',(f-.6)/.25):mix('#f08a3c','#ffd54a',(f-.85)/.15);
  const fillK=(e,c)=>{e.style.fill=c};

  /* ---------- Sand casting ---------- */
  M.casting={dur:12,steps:[[0,'The ladle tilts and pours molten metal into the pouring basin.'],[1.4,'The metal runs down the sprue and along the runner into the part cavity.'],[3,'The cavity fills from the bottom up. The riser fills last.'],[6.4,'The metal cools and freezes from the mould walls inward. The riser feeds the shrinkage.'],[9,'The sand mould is broken away. The casting comes out with its sprue, runner and riser attached, ready to be cut off.']],
  build:()=>svg('Sand casting working: pour, fill, cool and break out',
    Rk('dr',80,115,200,50,'sand')+G('cp',R(80,70,200,45,'sand'))+
    G('ai',P('92,40 130,40 118,60 104,60','air')+R(104,60,14,65,'air')+R(111,115,29,12,'air')+R(140,100,90,30,'air')+R(206,68,14,32,'air')+'<path d="M70 115H290" class="dash"/>')+
    Pk('fb','','o')+Rk('fs',104,60,14,0,'hot')+Rk('fr',111,115,0,12,'hot')+Rk('fc',140,130,90,0,'hot')+Rk('fi',206,100,14,0,'hot')+
    Pk('sm','','','stroke:#f08a3c;stroke-width:5;stroke-linecap:round;fill:none')+
    G('la',P('52,20 90,20 86,42 56,42','dk')+R(55,20,35,5,'hot'))+
    L(62,38,40,62,'Ladle')+L(126,44,160,30,'Pouring basin')+L(104,95,78,95,'Sprue')+L(120,121,78,135,'Runner')+
    L(220,80,300,62,'Riser')+G('lb',L(270,92,300,92,'Cope (upper)')+L(270,150,300,150,'Drag (lower)'))+L(230,115,300,115,'Part cavity')),
  frame(t,K){
    const out=t<9?0:t<10?sg(t,9,10):t<11.3?1:1-sg(t,11.3,12);
    const tilt=t<.2?0:t<1?30*sg(t,.2,1):t<6?30:t<6.8?30-30*sg(t,6,6.8):0;rot(K.la,tilt,90,22);
    const pour=t>1&&t<6.2,lx=90;
    K.sm.setAttribute('d',pour?`M${n(lx+2)} 26Q${n(lx+12)} 32 111 ${t<1.3?n(26+22*(t-1)/.3):48}`:'');
    const q=(a,b)=>sg(t,a,b);
    const fb=t<1.2?0:t<6.4?1:1,bas=t<1.2?0:q(1.2,1.5);
    K.fb.setAttribute('d',bas>0?`M${n(104-12*bas)} ${n(60-20*bas*fb)}L${n(118+12*bas)} ${n(60-20*bas)}L118 60L104 60Z`:'');
    at(K.fs,{height:65*q(1.3,2.1)});at(K.fr,{width:29*q(2.1,2.7)});
    const hc=30*q(2.7,5.6),hr=32*q(5.4,6.3);at(K.fc,{y:130-hc,height:hc});at(K.fi,{y:100-hr,height:hr});
    const tmp=t<6.4?1:1-.85*q(6.4,9.5),c=glow(tmp);['fb','fs','fr','fc','fi'].forEach(k=>{fillK(K[k],c);op(K[k],t<11.3?1:1-q(11.3,11.8))});
    tr(K.cp,0,-40*out);op(K.cp,1-out);op(K.dr,1-out);op(K.ai,1-out);op(K.lb,1-out);
  }};

  /* ---------- Open-die forging ---------- */
  const FB=[1.2,3.2,5.2,7.2],FH=[30,25.5,21.5,18.5,16];
  const fH=t=>{let h=30;FB.forEach((b,i)=>{h-=(FH[i]-FH[i+1])*sg(t,b+.35,b+.45)});return h};
  M.forging={dur:10,steps:[[0,'A billet heated to about 1200 °C sits on the lower die.'],[1.2,'The ram drives the upper die down onto the hot billet.'],[1.6,'Each blow squeezes the billet thinner and spreads it sideways. The grain flows with the new shape.'],[5.2,'The billet cools as it is worked, so it glows less. It goes back in the furnace if it gets too cold to work.'],[9,'The die lifts. The forged part is ready to trim and heat treat.']],
  build:()=>svg('Open-die forging working: repeated blows flatten a hot billet',
    R(110,175,180,35,'dk')+R(140,160,120,15,'st')+Pk('bl','','o hot')+R(160,0,80,14,'dk')+Rk('rm',190,14,20,86,'st')+Rk('ud',150,100,100,30,'st')+
    dots('k',8,'#ffb347')+
    LF('rm',200,55,300,42,'Ram')+LF('ud',240,115,300,105,'Upper die')+LF('bi',250,146,300,150,'Hot billet')+L(150,167,100,160,'Lower die')+L(120,192,90,200,'Anvil')),
  frame(t,K){
    const h=fH(t),w=Math.min(176,100*30/h);
    let dy=-25,hit=-1;FB.forEach((b,i)=>{const hh=FH[i+1],c=30-hh;if(t>=b&&t<b+1.6){const u=t-b;dy=u<.4?-25+(c+25)*(u/.4)**2:u<.55?c:c-(c+25)*sg(u,.55,1.6);if(u>=.4&&u<.9)hit=u-.4}});
    at(K.rm,{height:86+dy});at(K.ud,{y:100+dy});
    const top=160-h,x0=200-w/2;K.bl.setAttribute('d',`M${n(x0)} ${n(top)}H${n(x0+w)}L${n(x0+w+5)} 160H${n(x0-5)}Z`);
    fillK(K.bl,glow(1-.55*sg(t,1,9)));
    for(let i=0;i<8;i++){const s=i<4?-1:1,v=1+(i%4)*.4;if(hit>=0){const q=hit/.5;at(K['k'+i],{cx:200+s*(w/2+5+q*30*v),cy:top+4-q*18*v+q*q*30});op(K['k'+i],1-q)}else op(K['k'+i],0)}
    mvL(K,'rm',200,(14+100+dy)/2,300,42);mvL(K,'ud',240,115+dy,300,105);mvL(K,'bi',Math.min(x0+w,250),top+h/2,300,150);
  }};

  /* ---------- Sheet metal blanking ---------- */
  M.sheet={dur:7,steps:[[0,'The blank holder clamps the sheet flat on the die.'],[1,'The punch comes down and shears through the sheet. The small gap between punch and die is the clearance.'],[1.8,'The cut-out piece (the blank or slug) is pushed through the die opening and drops out.'],[2.8,'The punch lifts out and the blank holder lets go.'],[4.6,'The strip moves forward one step, ready for the next hit.']],
  build:()=>svg('Sheet metal blanking working: the punch shears a blank out of the strip',
    Rk('sg',195,128,30,12,'st')+R(80,140,110,60,'dk')+R(230,140,110,60,'dk')+
    G('sp',R(-100,128,570,12,'st')+R(135,128,30,12,'air')+R(75,128,30,12,'air')+R(15,128,30,12,'air')+R(-45,128,30,12,'air')+Rk('hn',195,128,30,12,'air'))+
    G('bh',R(80,112,100,16,'br')+R(240,112,100,16,'br'))+Rk('pu',195,40,30,88,'st')+
    A(210,12,210,38)+
    LF('pu',210,60,300,48,'Punch')+LF('bh',120,120,85,95,'Blank holder')+L(355,134,362,162,'Sheet')+L(95,175,70,182,'Die')+L(210,190,250,218,'Die opening (clearance)')+TG('sl','Blank','end')),
  frame(t,K){
    const hd=t<.3?-8:t<.9?-8+8*sg(t,.3,.9):t<3.8?0:-8*sg(t,3.8,4.4);tr(K.bh,0,hd);
    const dy=t<1?0:t<2?20*sg(t,1,2):t<2.8?20:20-20*sg(t,2.8,3.8);at(K.pu,{y:40+dy});
    const fall=t<2?0:t<3?(t-2)**2*120:999,sy=128+Math.max(0,Math.min(dy,20))+fall;
    at(K.sg,{y:Math.min(sy,260)});op(K.sg,t<1.05||t>3?0:1);
    op(K.hn,t<1.6?0:1);tr(K.sp,-60*sg(t,4.6,6),0);
    mvL(K,'pu',210,60+dy,300,48);mvL(K,'bh',120,120+hd,85,95);
    mvT(K,'sl',190,Math.min(sy,240)+10,'end');op(K.sl,sy>205&&t<3?1:0);
  }};

  /* ---------- Turning ---------- */
  M.turning={dur:10,steps:[[0,'The chuck grips the bar and the spindle spins it.'],[.8,'The tool feeds along the axis toward the chuck. Behind it the bar is cut to a smaller diameter.'],[7,'At the end of the cut the tool backs off and returns for the next pass.']],
  build:()=>svg('Turning working: the bar spins while the tool feeds along it',
    R(15,60,40,100,'dk')+R(55,70,30,80,'dk')+Rk('j0',85,80,10,14,'st')+Rk('j1',85,136,10,14,'st')+Rk('j2',85,108,10,14,'st')+
    Rk('wb',95,85,195,60,'st')+Rk('ws',290,95,5,40,'st')+Pk('m0','','o thin')+Pk('m1','','o thin')+
    P('295,107 320,115 295,123','dk')+R(320,95,50,40,'dk')+
    G('tl',R(225,40,60,28,'dk')+P('232,68 260,68 238,95','br'))+dots('c',6,'#c8501e')+
    '<path d="M115 80Q145 55 180 80" class="ar"/>'+T(148,50,'Spindle rotation')+A(262,165,192,165)+T(228,182,'Feed along the axis')+
    L(70,72,57,40,'Chuck')+L(150,145,112,205,'Workpiece')+LF('tl',262,52,300,14,'Cutting tool')+L(350,98,352,62,'Tailstock')),
  frame(t,K){
    const th=t*TAU*1.4;
    for(let k=0;k<3;k++){const a=th+k*TAU/3;at(K['j'+k],{y:115-28*Math.cos(a)-7});op(K['j'+k],Math.sin(a)>0?1:.35)}
    const x=t<.8?292:t<7?292-87*sg(t,.8,7):t<7.6?205:t<9?205+87*sg(t,7.6,9):292;
    const dy=t<7?0:t<7.6?-14*sg(t,7,7.6):t<9?-14:-14+14*sg(t,9,9.6);
    const cx=t<9.6?Math.min(292,x):292;
    at(K.wb,{width:cx-95});at(K.ws,{x:cx,width:295-cx});
    for(let k=0;k<2;k++){const a=th+k*Math.PI,y=115-28*Math.cos(a);K['m'+k].setAttribute('d',Math.sin(a)>0?`M96 ${n(y)}H${Math.abs(y-115)>19?n(cx):294}`:'')}
    tr(K.tl,x-238,dy);chips(K,'c',6,t>.8&&t<7,t,x,94,1);
    mvL(K,'tl',262+x-238,52+dy,300,14);
  }};

  /* ---------- Milling a slot ---------- */
  M.milling={dur:10,steps:[[0,'The spindle spins the end mill.'],[.6,'The table feeds the workpiece toward the turning cutter.'],[1.3,'The cutter teeth cut a slot as the work moves past. Chips fly off the cutting edges.'],[8.6,'At the end of the cut the table stops, and the next part goes on.']],
  build:()=>{const id='pm'+Math.random().toString(36).slice(2,8);return svg('End milling working: the table feeds the work under the turning cutter',
    `<defs><clipPath id="${id}"><rect x="194" y="85" width="16" height="67"/></clipPath></defs>`+
    G('wk',R(60,170,260,16,'dk')+R(110,130,180,40,'st'))+Rk('sl',194,130,0,22,'air')+
    R(175,28,54,24,'dk')+R(193,52,18,33,'dk')+R(194,85,16,67,'br')+`<g clip-path="url(#${id})">${Pk('fl','','o')}</g>`+dots('c',8,'#c8501e')+
    '<path d="M165 26Q202 4 239 26" class="ar"/>'+A(125,205,215,205)+T(170,223,'Table feed')+
    L(229,40,275,38,'Spindle')+L(210,100,275,100,'End mill')+TG('ch','Chips')+LF('wk',130,150,92,118,'Workpiece')+LF('tb',80,178,50,200,'Table'))},
  frame(t,K){
    const dx=t<.6?-100:t<8.6?-100+140*sg(t,.6,8.6):t<9.2?40:-100,o=t<8.6?1:t<9.2?1-sg(t,8.6,9.2):sg(t,9.2,10);
    tr(K.wk,dx,0);op(K.wk,o);at(K.sl,{width:Math.max(0,96+dx)});op(K.sl,o);
    const f=(t*60)%12;let d='';for(let y=86+f;y<166;y+=12)d+=`M194 ${n(y)}l16 -8`;K.fl.setAttribute('d',d);
    const on=dx>-96&&t<8.6;for(let i=0;i<8;i++){const q=fr(t*2.6+i/8),s=1+(i%3)*.4,side=i%2?1:-1;at(K['c'+i],{cx:(side>0?212:192)+side*q*18*s,cy:132-q*22*s+q*q*36});op(K['c'+i],on?1-q:0)}
    mvT(K,'ch',238,128);op(K.ch,on?1:0);
    mvL(K,'wk',Math.max(30,130+dx),150,92,118);mvL(K,'tb',Math.max(12,80+dx),178,50,200);
  }};

  /* ---------- Drilling ---------- */
  M.drilling={dur:9,steps:[[0,'The spindle spins the drill.'],[1,'The drill feeds down. The point cuts and the flutes carry the chips up and out of the hole.'],[5.3,'The drill breaks through the bottom of the workpiece.'],[6,'The drill is pulled back out, leaving a clean through hole.'],[8,'The next part goes on the table.']],
  build:()=>{const id='pd'+Math.random().toString(36).slice(2,8);return svg('Drilling working: the turning drill feeds down through the work',
    `<defs><clipPath id="${id}"><rect data-k="cr" x="194" y="70" width="12" height="102"/></clipPath></defs>`+
    R(60,180,280,14,'dk')+Rk('wk',100,140,200,40,'st')+Rk('ho',194,140,12,0,'air')+
    G('dr',R(192,15,16,25,'dk')+R(180,40,40,30,'dk')+R(194,70,12,95,'br')+P('194,165 206,165 200,172','br')+'<path d="M170 62Q200 84 230 62" class="ar"/>')+`<g clip-path="url(#${id})">${Pk('fl','','o')}</g>`+dots('c',8,'#c8501e')+
    A(130,50,130,112)+T(130,128,'Feed')+
    LF('ck',220,55,275,45,'Chuck')+LF('db',206,100,275,100,'Drill bit (flutes)')+TG('ch','Chips')+LF('dh',200,165,275,165,'Drilled hole')+L(120,160,95,205,'Workpiece'))},
  frame(t,K){
    const dy=t<1?-30:t<6?-30+44*(t-1)/5:t<7?14-44*sg(t,6,7):-30,tip=172+dy;
    tr(K.dr,0,dy);at(K.cr,{y:70+dy});
    const dep=t<8?cl(Math.max(0,t<6?tip-140:40),0,40):40*(1-sg(t,8,8.6));at(K.ho,{height:dep});
    const f=(t*50)%12;let d='';for(let y=172-f;y>60;y-=12)d+=`M194 ${n(y+dy)}l12 -6`;K.fl.setAttribute('d',d);
    const on=t>1.6&&t<6&&tip>140;for(let i=0;i<8;i++){const q=fr(t*2.4+i/8),s=1+(i%3)*.4,side=i%2?1:-1;at(K['c'+i],{cx:200+side*(6+q*20*s),cy:138-q*18*s+q*q*30});op(K['c'+i],on?1-q:0)}
    mvT(K,'ch',232,128);op(K.ch,on?1:0);
    mvL(K,'ck',220,55+dy,275,45);mvL(K,'db',206,Math.min(100+dy,130),275,100);mvL(K,'dh',200,140+Math.max(4,dep/2),275,165);op(K.dhL,dep>3?1:0);op(K.dhD,dep>3?1:0);
  }};

  /* ---------- MIG welding ---------- */
  M.welding={dur:10,steps:[[0,'The arc strikes between the wire and the plates and melts a small pool.'],[1,'The torch travels along the joint. The wire feeds in and melts into the weld pool.'],[3,'Shielding gas from the nozzle keeps air away from the hot metal.'],[5,'Behind the torch the pool cools and freezes into the weld bead.'],[9,'At the end of the joint the arc stops.']],
  build:()=>svg('MIG welding working: the torch travels along the joint and lays a bead',
    R(30,150,330,22,'st')+'<path d="M30 161H360" class="dash"/>'+
    Pk('bd','','o','fill:#8fa3b3')+Pk('bh','','o hot')+Pk('rp','','o thin')+
    G('to','<ellipse cx="200" cy="122" rx="52" ry="32" class="gas"/>'+P('250,25 280,40 222,112 205,100','dk')+'<path d="M214 106L200 142" class="o" stroke-width="3"/>'+
      Pk('wf','M214 106L200 142','','stroke:#ffd54a;stroke-width:1.5;stroke-dasharray:2 4;fill:none')+'<ellipse cx="200" cy="149" rx="12" ry="5" class="o hot"/>'+
      `<g data-k="ar">${P('200,131 204,139 213,140 206,146 208,154 200,149 192,154 194,146 187,140 196,139','yel')}</g>`)+dots('s',6,'#ffb347')+
    A(120,20,60,20)+T(90,36,'Travel direction')+
    TG('tt','Torch and filler wire')+TG('gs','Shielding gas','end')+TG('wp','Weld pool','middle')+TG('wb','Weld bead','middle')+L(330,168,350,200,'Base metal')),
  frame(t,K){
    const x=t<1?310:t<9?310-220*sg(t,1,9):90,dx=x-200,arc=t>.3&&t<9.1,fade=t<9.4?1:1-sg(t,9.4,10);
    tr(K.to,dx,0);op(K.ar,arc?1:0);if(arc){const s=.7+.5*fr(Math.sin(t*91)*43758);K.ar.setAttribute('transform',`translate(${n(200*(1-s))} ${n(145*(1-s))}) scale(${n(s)})`)}
    K.wf.setAttribute('stroke-dashoffset',n(-t*30));
    const L=310-x;K.bd.setAttribute('d',L>2?`M${n(x)} 150Q${n(x)} 143 ${n(x+6)} 143H${n(310)}Q316 143 316 150Z`:'');
    const hl=Math.min(L,40);K.bh.setAttribute('d',hl>2?`M${n(x)} 150Q${n(x)} 143 ${n(x+6)} 143H${n(x+hl)}V150Z`:'');
    let rp='';for(let u=x+10;u<310;u+=7)rp+=`M${n(u)} 144q3 3 0 6`;K.rp.setAttribute('d',rp);
    ['bd','bh','rp'].forEach(k=>op(K[k],fade));
    for(let i=0;i<6;i++){const q=fr(t*3+i/6),s=i%2?1:-1;at(K['s'+i],{cx:x+s*q*22*(1+(i%3)*.3),cy:146-q*20+q*q*26});op(K['s'+i],arc?1-q:0)}
    mvT(K,'tt',284+dx,30,'start');if(dx>40)mvT(K,'tt',246+dx,18,'end');
    dx<-60?mvT(K,'gs',256+dx,106,'start'):mvT(K,'gs',146+dx,106,'end');mvT(K,'wp',x,188,'middle');
    mvT(K,'wb',(x+44+316)/2,188,'middle');op(K.wb,L>110?fade:0);
  }};

  /* ---------- FDM 3D printing ---------- */
  const PL=11,PT=.9,P0=.5;
  M.printing={dur:12,steps:[[0,'The hot end melts the filament, and the nozzle starts the first layer on the build plate.'],[1.4,'The nozzle moves across and lays a thin line of molten plastic, which cools and sets.'],[2.3,'After each layer the nozzle steps up one layer height and the next layer goes on top.'],[P0+PL*PT,'When the last layer is done the nozzle moves away and the part is taken off the plate.']],
  build:()=>svg('FDM 3D printing working: the nozzle lays the part down layer by layer',
    R(70,185,280,12,'dk')+Rk('pb',140,185,140,0,'st')+Pk('ly','','o thin')+Rk('hl',140,180,0,5,'hot')+
    Pk('fm','','o','stroke-width:3')+Pk('fd','','','stroke:#e0b05c;stroke-width:1.5;stroke-dasharray:3 5;fill:none')+
    G('ex',R(185,50,50,30,'dk')+R(202,80,16,22,'br')+P('202,102 218,102 210,114','hot'))+
    LF('fi',210,25,320,16,'Filament')+LF('ex',235,62,320,36,'Extruder')+LF('he',218,92,320,56,'Hot end')+LF('nz',212,108,320,76,'Nozzle (0.4 mm)')+LF('pl',280,160,320,160,'Printed layers')+L(100,191,78,215,'Build plate')),
  frame(t,K){
    const u=(t-P0)/PT,k=t<P0?0:Math.min(PL,Math.floor(u)),pq=t<P0?0:k>=PL?1:u-k,done=Math.min(k,PL),end=t>=P0+PL*PT;
    const dir=k%2?-1:1,x=end?280+80*sg(t,P0+PL*PT,P0+PL*PT+.8):(dir>0?140+140*pq:280-140*pq);
    const layer=Math.min(k,PL-1),dy=end?(178-5*PL)-114-20*sg(t,P0+PL*PT,P0+PL*PT+.8):(178-5*layer)-114,fadeP=t<11.4?1:1-sg(t,11.4,11.9);
    tr(K.ex,x-210,dy);
    const hb=5*done;at(K.pb,{y:185-hb,height:hb});op(K.pb,fadeP);
    let d='';for(let i=1;i<done;i++)d+=`M140 ${185-5*i}H280`;K.ly.setAttribute('d',d);op(K.ly,fadeP);
    if(!end&&t>=P0){const y=180-5*k;at(K.hl,{y,x:dir>0?140:x,width:dir>0?x-140:280-x});op(K.hl,1)}else op(K.hl,0);
    K.fm.setAttribute('d',`M210 0V${n(50+dy)}`);K.fm.setAttribute('transform',`translate(${n(x-210)} 0)`);
    K.fd.setAttribute('d',`M${n(x)} 0V${n(50+dy)}`);K.fd.setAttribute('stroke-dashoffset',n(end?0:-t*12));
    mvL(K,'fi',x,Math.min(25,50+dy-6),320,16);mvL(K,'ex',x+25,62+dy,320,36);mvL(K,'he',x+8,92+dy,320,56);mvL(K,'nz',x+2,108+dy,320,76);
    mvL(K,'pl',280,185-Math.max(hb,2)/2,320,160);op(K.plL,hb>0?fadeP:0);op(K.plD,hb>0?fadeP:0);
  }};

  /* ---------- Heat treatment ---------- */
  const HP=[[0,50,185],[2,120,65],[4,200,65],[4.6,225,185],[6,275,115],[7.6,335,115],[9.2,380,185],[10,380,185]];
  const hAt=t=>{let i=0;while(i<HP.length-2&&t>=HP[i+1][0])i++;const a=HP[i],b=HP[i+1],q=cl((t-a[0])/(b[0]-a[0]));return [i,a[1]+(b[1]-a[1])*q,a[2]+(b[2]-a[2])*q]};
  M.heat={dur:10,steps:[[0,'Heat: the steel is heated in a furnace to its austenitising temperature (about 850 °C).'],[2,'Soak: it is held there so the whole section reaches the same temperature.'],[4,'Quench: it is plunged into oil or water. The fast cooling makes it very hard (martensite) but brittle.'],[4.6,'Temper: it is reheated to a lower temperature to trade a little hardness for toughness.'],[7.6,'Air cool: it cools in still air. The part is now hard and tough.']],
  build:()=>svg('Heat treatment working: the temperature follows the hardening and tempering cycle',
    '<path d="M50 20V190H400" class="axis"/><path d="M50 185L120 65H200L225 185L275 115H335L380 185" class="curve" style="stroke:#c4dde7;stroke-dasharray:4 4"/>'+Pk('cv','','curve')+Ck('mk',50,185,5,'hot')+
    `<text data-k="p0" x="100" y="140" text-anchor="start">Heat</text><text data-k="p1" x="160" y="52" text-anchor="middle">Soak at austenitising temperature</text><text data-k="p2" x="205" y="125" text-anchor="end">Quench</text><text data-k="p3" x="305" y="102" text-anchor="middle">Temper (reheat)</text><text data-k="p4" x="355" y="175" text-anchor="end">Air cool</text>`+
    T(225,212,'Time')+'<text transform="rotate(-90 18 105)" x="18" y="105" text-anchor="middle">Temperature</text>'+
    R(296,8,112,58,'air')+Rk('fg',300,24,104,38,'hot')+Rk('tk',300,40,104,22,'sky')+dots('b',6,'#f6f8f9')+Rk('pt',322,38,60,9,'st')+TG('ev','Furnace','middle')),
  frame(t,K){
    const [i,x,y]=hAt(t),f=(185-y)/120;
    let d=`M${HP[0][1]} ${HP[0][2]}`;for(let j=1;j<=i;j++)d+=`L${HP[j][1]} ${HP[j][2]}`;d+=`L${n(x)} ${n(y)}`;K.cv.setAttribute('d',d);
    at(K.mk,{cx:x,cy:y});fillK(K.mk,glow(f));
    const ph=i<2?(i===0?0:1):i===2?2:i<5?3:4;for(let j=0;j<5;j++){K['p'+j].style.fill=j===ph?'#c8501e':'#14222e';K['p'+j].style.fontWeight=j===ph?'700':'400'}
    const furn=ph<2||ph===3,quen=ph===2;
    op(K.fg,furn?.35+.4*f:0);op(K.tk,quen?1:0);
    at(K.pt,{y:quen?46:38});fillK(K.pt,glow(f));
    for(let j=0;j<6;j++){const q=fr(t*3+j/6);at(K['b'+j],{cx:328+j*9,cy:58-q*14,r:1.6});K['b'+j].style.stroke='#4f86ff';op(K['b'+j],quen&&f>.05?1-q:0)}
    K.ev.textContent=quen?'Oil quench':ph===3?'Temper furnace':furn?'Furnace':'Still air';mvT(K,'ev',352,20,'middle');
  }};

  /* ================= Quality animations ================= */
  const way=(P,t)=>{let i=0;while(i<P.length-2&&t>=P[i+1][0])i++;const a=P[i],b=P[i+1],q=ez((t-a[0])/(b[0]-a[0]));return a.map((v,j)=>j?v+(b[j]-v)*q:t)};
  const tc=(k,c,fw)=>(e=>{e.style.fill=c;if(fw)e.style.fontWeight=fw});

  /* ---------- Vernier caliper ---------- */
  M.caliper={dur:10,steps:[[0,'Close the jaws and check that the two zero lines match.'],[2.4,'Open the jaws and place the part between them.'],[4.6,'Slide the jaw gently onto the part and lock the screw.'],[6.6,'Read the main scale just before the vernier zero (red mark on the main scale).'],[8,'Add the vernier line that lines up with a main scale line (red), times 0.02 mm.']],
  build:()=>svg('Vernier caliper working: zero, close on the part, lock and read',
    R(40,92,350,22,'st')+R(40,114,14,80,'st')+R(40,64,14,28,'st')+
    `<path d="${Array.from({length:30},(_,i)=>`M${60+i*10} 92v${i%5?4:8}`).join('')}" class="o" style="stroke-width:.9"/>`+
    G('pt',R(54,140,70,40,'sky')+T2(89,163,'Part','middle',11,600))+
    G('sj',R(124,80,96,40,'br')+R(124,120,14,74,'br')+R(124,60,14,20,'br')+Rk('sc',180,68,16,12,'dk')+
      `<path d="${Array.from({length:10},(_,i)=>`M${132+i*8} 112v-6`).join('')}" class="o" style="stroke-width:.9"/>`+Pk('m2','M140 117V103','','stroke:#e0453a;stroke-width:2.5'))+
    Pk('m1','M130 88V101','','stroke:#e0453a;stroke-width:2.5')+
    L(47,185,53,218,'Fixed jaw')+LF('sj',131,160,134,208,'Sliding jaw')+LF('vs',200,82,233,34,'Vernier scale (0.02 mm)')+L(340,95,343,64,'Main scale')+L(47,78,100,22,'Inside jaws')+
    TG('rd','Reading = main + vernier line × 0.02','middle')),
  frame(t,K){
    const dx=t<1.5?50-120*sg(t,0,1.5):t<2.4?-70:t<3.6?-70+110*sg(t,2.4,3.6):t<4.6?40:t<6?40-40*sg(t,4.6,6):t<9.4?0:50*sg(t,9.4,10);
    tr(K.sj,dx,0);const pin=t<3.6?0:t<4.6?sg(t,3.6,4.6):t<9.4?1:1-sg(t,9.4,10);tr(K.pt,0,40*(1-pin));op(K.pt,pin);
    fillK(K.sc,t>6&&t<9.4?'#c8501e':'#4a5d6c');
    op(K.m1,t>6.6&&t<9.4?1:0);op(K.m2,t>8&&t<9.4?1:0);
    mvL(K,'sj',131+dx,160,134,208);mvL(K,'vs',200+dx,82,233,34);
    mvT(K,'rd',290,150);op(K.rd,t>8&&t<9.4?1:0);
  }};

  /* ---------- Micrometer ---------- */
  M.micro={dur:9,steps:[[0,'Check the zero: close the spindle on the anvil. It should read 0.00 mm.'],[2,'Open it and place the part against the anvil.'],[3.8,'Turn the thimble. The screw moves the spindle onto the part.'],[5.6,'Finish with the ratchet until it clicks, so the force is always the same.'],[6.6,'Read the sleeve in mm, then add the thimble line on the sleeve line × 0.01 mm.']],
  build:()=>{const id='mi'+Math.random().toString(36).slice(2,8);return svg('Micrometer working: zero, close on the part with the ratchet and read',
    `<defs><clipPath id="${id}"><rect data-k="cp" x="318" y="128" width="56" height="44"/></clipPath></defs>`+
    R(50,62,16,100,'st')+R(50,62,202,16,'st')+R(236,62,16,100,'st')+R(66,144,34,12,'dk')+
    G('wp',R(100,140,36,20,'sky')+L(118,160,100,204,'Workpiece'))+
    Rk('sp',136,146,140,8,'st')+R(252,138,70,24,'st')+
    `<path d="${Array.from({length:10},(_,i)=>`M${258+i*6} 138v5`).join('')}" class="o" style="stroke-width:.9"/>`+'<path d="M252 150H322" class="o thin"/>'+
    Rk('th',318,128,56,44,'br')+`<g clip-path="url(#${id})">${Pk('tl','','o thin')}</g>`+Rk('ra',374,134,28,32,'dk')+
    L(83,144,89,104,'Anvil')+L(160,150,166,114,'Spindle')+L(150,70,153,30,'Frame')+L(285,140,293,104,'Sleeve (mm scale)')+LF('th',340,170,320,205,'Thimble (0.01 mm)')+LF('ra',388,166,380,200,'Ratchet')+
    TG('ck','click','middle')+TG('rd','Reading = sleeve mm + thimble line × 0.01 mm','middle'))},
  frame(t,K){
    const dx=t<1.4?14-50*sg(t,0,1.4):t<2?-36:t<3?-36+50*sg(t,2,3):t<3.8?14:t<5.6?14-14*sg(t,3.8,5.6):t<8.4?0:14*sg(t,8.4,9);
    at(K.sp,{x:136+dx});['th','ra'].forEach(k=>at(K[k],{x:(k==='th'?318:374)+dx}));at(K.cp,{x:318+dx});
    const ph=fr(-dx/11)*8;let d='';for(let y=128+ph;y<172;y+=8)d+=`M${n(318+dx)} ${n(y)}h56`;K.tl.setAttribute('d',d);
    const pin=t<3?0:t<3.8?sg(t,3,3.8):t<8.4?1:1-sg(t,8.4,9);tr(K.wp,0,40*(1-pin));op(K.wp,pin);
    const clk=t>5.6&&t<6.4;fillK(K.ra,clk&&fr(t*6)<.5?'#c8501e':'#4a5d6c');mvT(K,'ck',388+dx,124,'middle');op(K.ck,clk?1:0);
    mvL(K,'th',340+dx,170,320,205);mvL(K,'ra',388+dx,166,380,200);
    mvT(K,'rd',215,224);op(K.rd,t>6.6&&t<8.4?1:0);
  }};

  /* ---------- Dial indicator ---------- */
  const DA=r=>41+r*12;
  const dPre=t=>t<1?2*sg(t,0,1):2,dAmp=t=>t<3?0:t<3.6?sg(t,3,3.6):t<7.4?1:1-sg(t,7.4,8),dWave=(x,t)=>dAmp(t)*2.5*(1+Math.sin((x-190)/18+(t-3)*2.2-1.57));
  M.dial={dur:9,steps:[[0,'The plunger is pressed onto the surface with a little preload.'],[1.4,'Turn the bezel so the needle reads zero.'],[3,'Move the part under the tip. The plunger rises and falls with the surface.'],[3.6,'Each small rise turns the needle. One mark is 0.01 mm.'],[7.4,'The difference between the highest and lowest reading is the total indicator reading (TIR).']],
  build:()=>svg('Dial indicator working: preload, zero the bezel, then read the movement',
    C(190,96,64,'dk')+C(190,96,54,'air')+
    G('dl',`<path d="${Array.from({length:50},(_,i)=>{const a=i*7.2*Math.PI/180,r1=i%5?50:46;return `M${(190+r1*Math.sin(a)).toFixed(1)} ${(96-r1*Math.cos(a)).toFixed(1)}L${(190+53*Math.sin(a)).toFixed(1)} ${(96-53*Math.cos(a)).toFixed(1)}`}).join('')}" class="o" style="stroke-width:.9"/>`+'<path d="M190 43V54" style="stroke:#e0453a;stroke-width:3"/>'+T2(190,64,'0','middle',9,700))+
    Pk('nd','M190 96L220 62','nd')+C(190,96,4,'dk')+R(184,26,12,10,'dk')+
    G('pl',R(184,160,12,44,'st')+C(190,208,5,'dk'))+Pk('sf','','o dk')+
    A(222,200,222,178)+T2(230,192,'Travel','start',10,600)+
    L(244,70,293,44,'Bezel (turn to zero)')+LF('nd',213,66,293,74,'Needle (pointer)')+L(215,112,293,114,'Dial (0.01 mm per mark)')+LF('pl',196,182,147,186,'Plunger')+LF('ct',185,208,127,204,'Contact tip')+L(250,218,303,208,'Work surface')+
    TG('tir','TIR = highest − lowest','start')),
  frame(t,K){
    const pre=dPre(t),r=pre+dWave(190,t),a=DA(r),bz=t<1.4?0:t<3?DA(2)*sg(t,1.4,3):DA(2);
    rot(K.dl,bz,190,96);rot(K.nd,a-41,190,96);
    tr(K.pl,0,-r);
    const base=214-1.5*pre;let d='M100 222';
    for(let x=100;x<=280;x+=4)d+=`L${x} ${n(base-dWave(x,t))}`;
    d+='L280 222Z';K.sf.setAttribute('d',d);
    mvL(K,'nd',190+20*Math.sin(a*Math.PI/180),96-20*Math.cos(a*Math.PI/180),293,74);mvL(K,'pl',196,182-r,147,186);mvL(K,'ct',185,208-r,127,204);
    mvT(K,'tir',6,168);op(K.tir,t>7.4&&t<8.8?1:0);
  }};

  /* ---------- Go / no-go plug gauge ---------- */
  M.gauge={dur:10,steps:[[0,'Offer the GO end to the hole. The GO end is the smallest size the hole may be.'],[1.2,'The GO end enters, so the hole is not too small.'],[3,'Pull the gauge out and turn it round.'],[5,'Offer the NO GO end. It is the largest size the hole may be.'],[6,'The NO GO end does not enter, so the hole is not too big.'],[7.6,'Both checks pass: the hole is in tolerance.']],
  build:()=>svg('Go / no-go gauge working: the GO end enters and the NO GO end does not',
    R(14,60,50,45,'st')+R(14,123,50,45,'st')+R(14,105,50,18,'air')+L(30,160,40,200,'Part with a hole')+
    G('gg',R(150,98,120,32,'dk')+R(60,106,90,16,'st')+R(270,104,36,20,'br'))+
    TG('go','GO','middle')+TG('ng','NO GO','middle')+LF('hd',210,130,213,189,'Handle')+
    TG('r1','GO end enters: not too small','start')+TG('r2','NO GO end stops: not too big','start')+TG('r3','Hole in tolerance','middle')),
  frame(t,K){
    let dx=t<1.2?60-100*sg(t,0,1.2):t<2?-40:t<3?-40+100*sg(t,2,3):t<5?60:t<6?60-110*sg(t,5,6):t<9.4?-50:-50+110*sg(t,9.4,10);
    if(t>6&&t<6.4)dx+=3*Math.sin((t-6)/.4*Math.PI);
    const s=t<3?1:t<4.4?Math.cos(Math.PI*sg(t,3,4.4)):t<9.4?-1:-Math.cos(Math.PI*sg(t,9.4,10));
    K.gg.setAttribute('transform',`translate(${n(dx)} 0) translate(210 0) scale(${n(s)} 1) translate(-210 0)`);
    const X=x=>210+s*(x-210)+dx;
    mvT(K,'go',X(105),101,'middle');mvT(K,'ng',X(288),99,'middle');op(K.go,Math.abs(s)>.3?1:0);op(K.ng,Math.abs(s)>.3?1:0);
    mvL(K,'hd',210+dx,130,213,189);
    tc(0,'#1f8a4c','600')(K.r1);tc(0,'#1f8a4c','600')(K.r2);tc(0,'#1f8a4c','700')(K.r3);
    mvT(K,'r1',120,40);op(K.r1,t>1.2&&t<9.4?1:0);mvT(K,'r2',120,58);op(K.r2,t>6&&t<9.4?1:0);mvT(K,'r3',210,216);op(K.r3,t>7.6&&t<9.4?1:0);
  }};

  /* ---------- CMM ---------- */
  const CP=[[0,196,150],[1,165,150],[1.8,165,176],[2.4,165,150],[3.2,235,150],[4,235,176],[4.6,235,150],[5.4,136,150],[6.2,136,189],[6.8,144,189],[7.2,136,189],[7.8,136,150],[8.8,264,150],[9.6,264,189],[10.2,256,189],[10.6,264,189],[11.2,264,150],[12,196,150]];
  const CT=[[1.8,165,182],[4,235,182],[6.8,150,189],[10.2,250,189]];
  M.cmm={dur:12,steps:[[0,'The part is fixed on the granite table.'],[1,'The probe moves down and touches a point. The machine records its X, Y and Z coordinates.'],[2.4,'It touches more points on each feature, on the top and on both sides.'],[10.4,'The software fits planes through the points and reports the size against the drawing.']],
  build:()=>svg('Coordinate measuring machine working: the probe touches points and the software fits the part',
    R(40,196,340,14,'dk')+R(80,70,14,126,'st')+R(326,70,14,126,'st')+R(150,182,100,14,'sky')+
    G('pr',R(190,98,12,50,'dk')+R(194,148,4,28,'st'))+Ck('bl',196,180,6,'hot')+R(80,56,260,18,'st')+Rk('ca',176,74,40,24,'br')+
    CT.map((_,i)=>Ck('p'+i,-20,-20,3,'red')).join('')+Pk('ft','M146 182H254M150 178V200M250 178V200','','stroke:#0b7fa6;stroke-width:1.5;stroke-dasharray:4 3;fill:none')+
    A(110,44,160,44)+T2(166,48,'X','start',11,600)+A(312,118,312,150)+T2(318,138,'Z','start',11,600)+
    R(346,96,70,40,'air')+TG('pn','Points: 0','middle')+TG('rs','Width 100.02','middle')+
    L(120,56,123,28,'Bridge beam (moves in Y)')+G('phg',LF('ph',196,86,253,82,'Probe head'))+G('stg',LF('st',198,165,253,164,'Stylus'))+L(160,192,100,218,'Workpiece')+L(300,203,303,224,'Granite table')),
  frame(t,K){
    const [,bx,by]=way(CP,t),dx=bx-196,dz=by-180;
    tr(K.pr,dx,dz);at(K.bl,{cx:bx,cy:by});at(K.ca,{x:176+dx});
    let np=0;CT.forEach(([tt,x,y],i)=>{const on=t>=tt;if(on)np++;at(K['p'+i],{cx:on?x:-20,cy:on?y:-20})});
    const touch=CT.some(([tt])=>t>=tt-.05&&t<tt+.3);fillK(K.bl,touch?'#e0453a':'#f08a3c');
    K.pn.textContent=`Points: ${np}`;mvT(K,'pn',381,112,'middle');mvT(K,'rs',381,128,'middle');op(K.rs,t>10.6?1:0);op(K.ft,t>10.6?1:0);
    mvL(K,'ph',196+dx,86,253,82);mvL(K,'st',198+dx,165+dz,253,164);const lv=1-cl((dx-12)/14);op(K.phg,lv);op(K.stg,lv);
  }};

  /* ---------- Rockwell hardness ---------- */
  M.hardness={dur:10,steps:[[0,'The diamond cone indenter comes down to the specimen.'],[1,'The minor load (10 kgf) seats the indenter. This depth is the zero.'],[3,'The major load (150 kgf for HRC) pushes the cone deeper.'],[6,'The major load comes off. The minor load stays, and the metal springs back a little.'],[7,'The extra depth h left behind gives the hardness number. A smaller h means a harder metal.']],
  build:()=>svg('Rockwell hardness test working: minor load, major load, then read the depth',
    Pk('sp','','o st')+R(80,186,260,16,'dk')+
    G('id',R(204,48,12,60,'st')+R(198,108,24,22,'dk')+P('202,130 218,130 210,162','br'))+
    G('ar',A(210,8,210,46))+TG('ld','','start')+Pk('zl','M150 154H270','dash')+Pk('hd','','ld')+
    LF('in',204,140,150,114,'Diamond cone indenter')+L(300,172,333,172,'Specimen')+L(335,194,343,214,'Anvil')+G('hl',L(244,157,284,132,'Penetration depth h'))+
    T2(210,222,'The depth h gives the hardness number: smaller h means harder','middle',10)),
  frame(t,K){
    const tip=t<1?132+22*sg(t,0,1):t<3?154:t<5?154+10*sg(t,3,5):t<6?164:t<7?164-3*sg(t,6,7):t<9?161:161-29*sg(t,9,10);
    const dent=t<9?Math.max(0,tip-152):9*(1-sg(t,9.6,10)),w=dent*.25;
    tr(K.id,0,tip-162);
    K.sp.setAttribute('d',`M100 152H${n(210-w)}L210 ${n(152+dent)}L${n(210+w)} 152H320V186H100Z`);
    const lt=t>=1&&t<3?'Minor load 10 kgf':t>=3&&t<6?'Major load 150 kgf':t>=6&&t<9?'Minor load 10 kgf':'';K.ld.textContent=lt;mvT(K,'ld',220,24,'start');op(K.ar,lt?1:0);
    op(K.zl,t>1.5&&t<9.6?1:0);
    const show=t>7&&t<9.6;K.hd.setAttribute('d',show?'M244 154V161M240 154H248M240 161H248':'');op(K.hl,show?1:0);
    mvL(K,'in',204,140+tip-162,150,114);
  }};

  /* ---------- Dye penetrant ---------- */
  M.dpi={dur:11,steps:[[0,'Clean: remove dirt, oil and paint so any crack is open.'],[2,'Apply the penetrant. It soaks into any crack open to the surface (wait 5 to 30 minutes).'],[4.2,'Wipe the excess penetrant off the surface. The penetrant stays in the crack.'],[6,'Spray a thin white developer. It draws the penetrant back out of the crack.'],[8.2,'Inspect: a red line on the white coat shows the crack.']],
  build:()=>{const names=[['Clean',''],['Apply','penetrant'],['Wipe off','excess'],['Apply','developer'],['Inspect','']];let s='';
    names.forEach((nm,i)=>{const x=i*86,cx=x+38,ck=`M${cx} 110l-4 14l6 12l-3 10`;
      s+=R(x,110,76,50,'st')+Pa(ck,'')+Pk('cr'+i,i?ck:'','',`stroke:#e0453a;stroke-width:3;fill:none;stroke-dasharray:46;stroke-dashoffset:46`)+
        (i===0?[14,34,56,66].map((d,j)=>Ck('dt'+j,x+d,107,2,'dk')).join('')+Rk('cl0',x,96,14,10,'wh'):'')+
        (i===1?Rk('pl1',x,100,0,10,'red'):'')+
        (i===2?Rk('pl2',x,100,76,10,'red')+Rk('cl2',x-14,96,14,10,'wh'):'')+
        (i===3?Rk('dv3',x,102,0,8,'wh')+Ck('bl3',cx,106,0,'red'):'')+
        (i===4?Rk('dv4',x,102,76,8,'wh')+Pk('in4',`M${cx-6} 108h12`,'','stroke:#e0453a;stroke-width:4')+G('mg',C(x+56,84,12,'air')+Ln(x+64,93,x+72,102)):'')+
        `<circle data-k="n${i}" cx="${cx}" cy="70" r="10" fill="#0b7fa6"/><text x="${cx}" y="74" text-anchor="middle" style="font-size:11px;font-weight:600;fill:#fff">${i+1}</text>`+
        T2(cx,182,nm[0],'middle',11,600)+(nm[1]?T2(cx,196,nm[1],'middle',11,600):'')});
    return svgW('Dye penetrant test working: clean, penetrant, wipe, developer, inspect','<g transform="translate(4 0)">'+s+T2(215,226,'Dwell time 5 to 30 minutes after step 2. Only finds cracks open to the surface.','middle',11)+'</g>',438,236)},
  frame(t,K){
    const st=t<2?0:t<4.2?1:t<6?2:t<8.2?3:4;
    for(let i=0;i<5;i++){K['n'+i].setAttribute('fill',i===st?'#c8501e':i<st?'#1f8a4c':'#0b7fa6');op(K['n'+i],1)}
    const c0=sg(t,.3,1.8);at(K.cl0,{x:-4+80*c0});op(K.cl0,t>.3&&t<1.9?1:0);for(let j=0;j<4;j++)op(K['dt'+j],1-sg(t,.4+j*.3,.8+j*.3));
    at(K.pl1,{width:76*sg(t,2.2,3)});
    const seep=sg(t,3,4);for(let i=1;i<5;i++){const v=i===1?seep:i===2?(t>=4.2?1:0):i===3?(t>=6?1:0):1;K['cr'+i].style.strokeDashoffset=n(46*(1-v))}
    const w2=sg(t,4.4,5.6);at(K.pl2,{x:172+76*w2,width:76*(1-w2)});op(K.pl2,t>=4.2?1:0);at(K.cl2,{x:158+80*w2});op(K.cl2,t>4.4&&t<5.7?1:0);
    op(K.cr2,t>=4.2?1:0);op(K.cr3,t>=6?1:0);op(K.cr4,0);
    at(K.dv3,{width:76*sg(t,6.2,7)});op(K.dv3,t>=6?1:0);at(K.bl3,{r:5*sg(t,7,8)});
    op(K.dv4,t>=8.2?1:0);op(K.in4,t>=8.2?1:0);const m=sg(t,8.4,9.6);tr(K.mg,-10*(1-m),-24*(1-m));op(K.mg,t>=8.2?1:0);
  }};

  /* ---------- Ultrasonic ---------- */
  const UV=230,U0=.127,UF=U0+66/UV,UB=U0+136/UV;
  const uX=tau=>292+tau*110;
  M.ultra={dur:9,steps:[[0,'Couplant gel lets the sound pass from the probe into the part.'],[.4,'The probe sends a short pulse of sound into the part.'],[1.2,'Part of the sound bounces off the flaw and comes back first.'],[2.1,'The rest bounces off the back wall and comes back later.'],[3,'The display plots each echo against time. Depth = sound speed × time ÷ 2. The probe keeps pulsing.']],
  build:()=>svg('Ultrasonic test working: a sound pulse echoes from the flaw and the back wall',
    R(60,120,200,70,'st')+R(130,88,48,32,'dk')+R(130,119,48,3,'sky')+P('138,122 170,122 182,190 126,190','gas')+`<ellipse cx="152" cy="155" rx="8" ry="4" class="o air"/>`+
    Pk('w1','','','stroke:#4f86ff;stroke-width:2.5;fill:none')+Pk('w2','','','stroke:#e0453a;stroke-width:2.5;fill:none')+Pk('w3','','','stroke:#4f86ff;stroke-width:2.5;fill:none')+
    R(285,70,125,90,'dk')+Pk('tr','','','stroke:#ffd54a;stroke-width:2;fill:none')+
    T2(306,176,'Pulse','middle',10)+T2(343,176,'Flaw','middle',10)+T2(372,190,'Back wall','middle',10)+T2(347,60,'Display','middle',11,600)+
    L(134,121,57,92,'Couplant')+L(155,88,190,50,'Probe (transducer)')+L(145,185,100,215,'Sound beam')+L(160,155,205,152,'Flaw')+L(230,190,238,219,'Back wall')),
  frame(t,K){
    const tau=fr(t/3),hw=y=>16+(y-122)*12/68,arc=(y,a,b)=>`M${n(a)} ${n(y)}Q${n((a+b)/2)} ${n(y+5)} ${n(b)} ${n(y)}`;
    const d=(tau-U0)*UV;
    K.w1.setAttribute('d',d>0&&d<68?arc(122+d,154-hw(122+d),154+hw(122+d)):'');
    const df=(tau-U0)*UV-33;K.w2.setAttribute('d',df>0&&df<33?arc(155-df,144,160):'');
    const db=(tau-U0)*UV-68;K.w3.setAttribute('d',db>0&&db<68?arc(190-db,154-hw(190-db),154+hw(190-db)):'');
    const sp=(x0,h)=>`L${n(x0-3)} 140L${n(x0)} ${140-h}L${n(x0+3)} 140`;
    let p=`M292 140`;[[U0,55],[UF,20],[UB,40]].forEach(([tt,h])=>{if(tau>tt)p+=sp(uX(tt),h)});p+=`L${n(uX(tau))} 140`;K.tr.setAttribute('d',p);
  }};

  /* ---------- Control chart ---------- */
  const CY=[108,98,114,92,106,100,120,96,38,110];
  M.ctrl={dur:12,steps:[[0,'Take a small sample at regular intervals and measure it.'],[.5,'Plot the average of each sample. Points between the limits show normal variation.'],[8.5,'This point is above the upper control limit. Stop and investigate the cause.'],[10.2,'Fix the cause, then keep plotting to confirm the process is back in control.']],
  build:()=>svg('Control chart working: points are plotted one by one and one falls outside the limits',
    `<path d="M50 20V190H300" class="axis"/>`+`<path d="M50 50H300M50 160H300" class="dash"/><path d="M50 105H300" class="o" style="stroke:#0b7fa6"/>`+
    Pk('ln','','curve','stroke-width:1.5')+CY.map((y,i)=>`<circle data-k="p${i}" cx="${70+i*24}" cy="${y}" r="4" fill="${i===8?'#e0453a':'#0b7fa6'}" opacity="0"/>`).join('')+
    `<circle data-k="rg" cx="262" cy="38" r="8" style="fill:none;stroke:#e0453a;stroke-width:2" opacity="0"/>`+
    T2(306,54,'UCL = mean + 3σ','start',10)+T2(306,109,'Centre line = mean','start',10)+T2(306,164,'LCL = mean − 3σ','start',10)+
    G('lb',L(262,38,200,16,'Out of control: investigate'))+T2(175,212,'Sample number','middle',11)+`<text transform="rotate(-90 18 105)" x="18" y="105" text-anchor="middle">Measurement</text>`),
  frame(t,K){
    const raw=t<.5?0:Math.floor(t-.5)+1,k=Math.min(10,raw),q=raw>10?1:t<.5?0:Math.min(1,(t-.5)%1/.3);
    let d='';for(let i=0;i<k;i++){const x=70+i*24,y=CY[i];if(i===k-1&&i>0){const px=70+(i-1)*24,py=CY[i-1];d+=`L${n(px+(x-px)*q)} ${n(py+(y-py)*q)}`}else d+=(i?'L':'M')+`${x} ${y}`}
    K.ln.setAttribute('d',d);for(let i=0;i<10;i++)op(K['p'+i],i<k-1||(i===k-1&&q>=1)?1:0);
    const on=k>=9;op(K.lb,on?1:0);const r=fr(t*1.2);at(K.rg,{r:6+10*r});op(K.rg,on&&t<10.2?1-r:0);
  }};

  /* ================= Injection mould cycle and defects ================= */
  const uid=()=>'u'+Math.random().toString(36).slice(2,8);
  const PH='#f08a3c',PC='#8fb3d9';
  const pcol=c=>mix(PH,PC,c);

  /* ---------- Injection mould cycle ---------- */
  M.mould={dur:14,steps:[[0,'The moving half closes and the clamp holds the two halves shut along the parting line.'],[1.6,'The screw pushes molten plastic from the nozzle into the sprue.'],[2.8,'Plastic flows through the gate and fills the gap between the cavity and the core.'],[5.4,'Holding pressure packs in a little more plastic while it shrinks.'],[7,'Water in the cooling channels takes the heat away until the part is solid.'],[9.4,'The moving half opens along the parting line. The part stays on the core.'],[11,'The ejector plate pushes the pins forward and they push the part off the core.'],[12.6,'The part drops out, the pins go back, and the cycle starts again.']],
  build:()=>{const id=uid();return svg('Injection mould working: close, fill, hold, cool, open and eject',
    `<defs><clipPath id="${id}"><rect data-k="fc" x="135" y="40" width="0" height="40"/></clipPath></defs>`+
    G('mv',R(20,76,230,40,'st')+R(105,62,60,14,'st')+R(20,116,40,60,'st')+R(210,116,40,60,'st')+R(20,176,230,16,'dk')+R(32,52,10,56,'dk')+Ck('c2',60,96,5,'sky')+Ck('c3',210,96,5,'sky')+
      G('ej',R(70,116,130,10,'st')+R(70,126,130,10,'dk')+R(113,62,4,64,'dk')+R(153,62,4,64,'dk')))+
    G('pt',`<g clip-path="url(#${id})">${Pk('pp','M90 50H180V76H165V62H105V76H90Z','o')}</g>`+Pk('sp','','o'))+
    R(20,14,230,16,'dk')+R(20,30,70,46,'st')+R(180,30,70,46,'st')+R(90,30,90,20,'st')+P('126,14 138,14 136,50 128,50','air')+Pk('sp2','','o')+Ck('c0',60,44,5,'sky')+Ck('c1',210,44,5,'sky')+
    '<path d="M20 76H250" class="dash"/>'+G('nz',P('122,0 142,0 135,13 129,13','dk'))+TG('ph','','start')+
    L(132,20,268,16,'Sprue (plastic enters)')+L(240,40,268,38,'Cavity plate (fixed half)')+G('pag',LF('pa',178,60,268,62,'Plastic part'))+L(250,76,268,86,'Parting line')+
    LF('cp',240,102,268,108,'Core plate (moving half)')+LF('cc',210,96,268,130,'Cooling channel')+LF('ep',157,120,268,152,'Ejector pins')+LF('el',200,131,268,174,'Ejector plate')+LF('mc',240,184,268,208,'Moving clamp plate'))},
  frame(t,K){
    const g=t<1.5?36-36*sg(t,0,1.5):t<9.4?0:36*sg(t,9.4,10.8);
    const e=t<11?0:t<12?-12*sg(t,11,12):t<13.2?-12+12*sg(t,12.6,13.2):0;
    tr(K.mv,0,g);tr(K.ej,0,e);
    const sf=sg(t,1.6,2.8),cf=sg(t,2.8,5.2),hold=t>=5.4&&t<7,cool=sg(t,7,9.4),c=pcol(cool);
    const yb=14+36*sf,w=(yb-14)/36*2,sd=sf>0?`M126 14H138L${n(138-w)} ${n(yb)}H${n(126+w)}Z`:'';
    const fall=t<12.6?0:sg(t,12.6,13.4);
    const on=t<13.4;K.sp2.setAttribute('d',t<9.4?sd:'');K.sp.setAttribute('d',t>=9.4&&on?sd:'');
    [K.pp,K.sp,K.sp2].forEach(x=>fillK(x,c));
    at(K.fc,{x:135-46*cf,width:92*cf});
    tr(K.pt,0,(t>=9.4?g+e:0)+60*fall);op(K.pt,on?1:0);
    for(let i=0;i<4;i++)fillK(K['c'+i],t>=7&&t<9.6?mix('#9ec3ff','#3f6fd8',.5+.5*Math.sin(t*8+i)):'#9ec3ff');
    tr(K.nz,0,t>1.2&&t<7.2?0:-6);
    const lb=t<1.5?'Clamp closes':t<5.4&&t>=1.6?'Injecting':hold?'Holding pressure':t>=7&&t<9.4?'Cooling':t>=9.4&&t<11?'Mould opens':t>=11&&t<12.6?'Ejecting':'';
    K.ph.textContent=lb;mvT(K,'ph',150,11,'start');
    mvL(K,'cp',240,102+g,268,108);mvL(K,'cc',210,96+g,268,130);mvL(K,'ep',157,120+g+e,268,152);mvL(K,'el',200,131+g+e,268,174);mvL(K,'mc',240,184+g,268,208);
    mvL(K,'pa',178,60+(t>=9.4?g+e:0)+60*fall,268,62);op(K.pag,on&&cf>.5?1:0);
  }};

  /* ---------- shared top view of a plate cavity ---------- */
  const PX=60,PY=60,PW=280,PH2=100;
  const plate=(id,inner)=>`<defs><clipPath id="${id}"><rect x="${PX}" y="${PY}" width="${PW}" height="${PH2}"/></clipPath></defs>`+
    R(PX,PY,PW,PH2,'air')+R(14,102,12,16,'dk')+Rk('rn',26,106,34,8,'')+`<g clip-path="url(#${id})">${inner}</g>`+
    `<rect x="${PX}" y="${PY}" width="${PW}" height="${PH2}" class="o" style="fill:none"/>`+L(40,114,40,146,'Runner and gate');
  const melt=(k,cx,cy)=>`<circle data-k="${k}" cx="${cx}" cy="${cy}" r="0" class="o" style="stroke:#c8501e"/>`;

  /* ---------- Short shot ---------- */
  M.dshort={dur:10,steps:[[0,'Molten plastic enters the cavity through the gate.'],[1.5,'The flow front slows down as the plastic touches the cold mould and cools.'],[4.4,'The front freezes before the cavity is full. The part is missing material: a short shot.'],[6.2,'Cause: too little plastic or pressure, a cold melt or mould, thin walls far from the gate, or blocked vents.'],[8.2,'Fix: raise the shot size and injection pressure or speed, raise melt and mould temperature, and add vents.']],
  build:()=>{const id=uid();return svg('Short shot forming: the plastic freezes before the cavity is full',
    plate(id,melt('m',PX,110)+Pk('ms','','','fill:rgba(224,69,58,.18);stroke:#e0453a;stroke-width:2;stroke-dasharray:5 4;fill-rule:evenodd'))+
    TG('tg','Missing material','middle')+L(80,62,90,36,'Cavity (top view)'))},
  frame(t,K){
    const r=8+222*(1-Math.pow(1-cl(t/4.4),2.2)),c=pcol(sg(t,3,6));at(K.m,{r});fillK(K.m,c);fillK(K.rn,c);
    K.ms.setAttribute('d',t>=4.4?`M${PX} ${PY}h${PW}v${PH2}h-${PW}Z M${PX+r} 110a${n(r)} ${n(r)} 0 1 0 -${n(2*r)} 0a${n(r)} ${n(r)} 0 1 0 ${n(2*r)} 0Z`:'');
    mvT(K,'tg',338,178,'end');op(K.tg,t>=4.4?1:0);tc(0,'#e0453a','700')(K.tg);
  }};

  /* ---------- Flash ---------- */
  M.dflash={dur:10,steps:[[0,'The clamp holds the two mould halves together along the parting line.'],[1,'Plastic fills the cavity under high injection pressure.'],[3.4,'The pressure pushes the halves apart a little and plastic squeezes into the gap.'],[5,'It freezes as a thin fin on the parting line: flash. It has to be trimmed off.'],[6.6,'Cause: clamp force too low for the part area, worn or damaged parting faces, or too much injection or holding pressure.'],[8.4,'Fix: raise the clamp tonnage, repair and clean the parting faces, and lower the injection or holding pressure.']],
  build:()=>svg('Flash forming: plastic squeezes out along the parting line',
    R(40,40,340,58,'st')+R(100,80,200,18,'air')+L(330,60,350,30,'Fixed half')+
    G('mv',R(40,98,340,58,'st')+R(100,98,200,18,'air')+L(330,140,300,182,'Moving half')+G('ca',A(210,206,210,166))+T2(218,200,'Clamp force','start',10,600))+
    R(40,94,60,8,'air')+Rk('rn',40,94,60,8,'')+Rk('pl',100,80,0,36,'')+Rk('fl',300,97,0,6,'')+
    '<path d="M40 98H100M300 98H380" class="dash"/>'+L(60,98,70,180,'Parting line')+
    TG('a1','','middle')+G('flg',LF('fl',330,100,350,72,'Flash'))),
  frame(t,K){
    const f=sg(t,1,3.4),open=t<3.4?0:t<5?3*sg(t,3.4,4.2):t<9.4?3:3-3*sg(t,9.4,10),c=pcol(sg(t,5,7));
    tr(K.mv,0,open);at(K.pl,{width:200*f,height:36+open});[K.pl,K.rn,K.fl].forEach(x=>fillK(x,c));
    const fw=t<3.6?0:60*sg(t,3.6,5);at(K.fl,{width:fw,height:2+open});op(K.fl,t<9.4?1:1-sg(t,9.4,10));
    K.a1.textContent=t>=2&&t<5?'Injection pressure pushes the halves apart':'';mvT(K,'a1',150,224,'middle');
    op(K.flg,fw>20?1:0);
  }};

  /* ---------- Sink marks ---------- */
  const sinkTop=(d)=>{let p='';for(let x=60;x<=340;x+=4){const y=100+d*Math.exp(-(((x-200)/26)**2));p+=(x===60?'M':'L')+`${x} ${n(y)}`}return p};
  M.dsink={dur:10,steps:[[0,'Cross-section of a part with a thick rib under the wall, just after filling.'],[1,'The outside cools first and forms a solid skin. The thick rib stays hot inside longest.'],[3.6,'As the hot core cools it shrinks and pulls the surface in above the rib.'],[5.4,'A shallow dent is left on the show face: a sink mark.'],[6.6,'Cause: a thick section next to a thin one, low or short holding pressure, or too short a cooling time.'],[8.4,'Fix: core out thick ribs (rib about 0.5 to 0.6 of the wall), raise holding pressure and time, and gate near the thick section.']],
  build:()=>svg('Sink mark forming over a thick rib as the part cools',
    Pk('sec','','o')+Ck('core',200,140,0,'')+Pk('wc','','','fill:none;stroke-width:6;stroke-linecap:round')+
    G('skg',LF('sk',200,100,240,50,'Sink mark'))+L(230,160,280,186,'Thick rib')+L(90,110,70,150,'Wall')+TG('tg','Hot core shrinks','middle')),
  frame(t,K){
    const d=t<3.6?0:5*sg(t,3.6,5.4)*(t<9.4?1:1-sg(t,9.4,10)),cool=sg(t,.6,3),c=pcol(cool);
    K.sec.setAttribute('d',sinkTop(d)+'L340 120H222V178H178V120H60Z');fillK(K.sec,c);
    const hc=t<1?1:1-sg(t,1,6);at(K.core,{r:16*hc+.01});fillK(K.core,PH);K.core.style.stroke='none';op(K.core,hc>.02?1:0);
    K.wc.setAttribute('d','M66 110H172M228 110H334');K.wc.style.stroke=PH;op(K.wc,1-sg(t,.8,2.6));
    op(K.skg,d>2?1:0);at(K.skD,{cy:100+d});K.skL.setAttribute('d',`M200 ${n(100+d)}L240 50`);
    mvT(K,'tg',200,212,'middle');op(K.tg,t>1.4&&t<5.4?1:0);
  }};

  /* ---------- Warpage ---------- */
  M.dwarp={dur:10,steps:[[0,'A flat plate cools in the mould. One side of the mould is hotter than the other.'],[2,'The mould opens and the part is ejected while it is still warm.'],[3.4,'The hotter side keeps cooling and shrinking after the colder side has stopped.'],[4.4,'The uneven shrinkage bends the part out of flat: warpage.'],[6.4,'Cause: uneven cooling, uneven wall thickness, or uneven fibre orientation and shrinkage.'],[8.4,'Fix: balance the cooling on both halves, keep walls even, cool longer, and add ribs to stiffen the part.']],
  build:()=>svg('Warpage: uneven shrinkage bends a flat plate',
    G('mt',R(50,40,320,60,'st')+'<rect x="50" y="40" width="320" height="60" style="fill:rgba(224,69,58,.25)"/>'+T2(210,62,'Hotter mould half','middle',10,600))+
    G('mb',R(50,124,320,60,'st')+'<rect x="50" y="124" width="320" height="60" style="fill:rgba(79,134,255,.22)"/>'+T2(210,170,'Colder mould half','middle',10,600))+
    Pk('pt','','o')+Pk('ht','','','fill:none;stroke-width:5;stroke-linecap:round')+
    '<path d="M60 112H360" class="dash" data-k="fl"/>'+TG('tg','Flat shape it should have','start')+TG('t2','Hot side shrinks more','middle')),
  frame(t,K){
    const op1=sg(t,2,3.2);tr(K.mt,0,-40*op1);tr(K.mb,0,46*op1);op(K.mt,1-op1*.6);op(K.mb,1-op1*.6);
    const k=t<3.4?0:.0011*sg(t,3.4,5.6)*(t<9.4?1:1-sg(t,9.4,10));
    const yc=x=>112-k*(x-210)**2;let a='',b='';
    for(let x=60;x<=360;x+=6){a+=(x===60?'M':'L')+`${x} ${n(yc(x)-6)}`;b=`L${x} ${n(yc(x)+6)}`+b}
    K.pt.setAttribute('d',a+b+'Z');fillK(K.pt,pcol(sg(t,1,4)));
    let h='';for(let x=66;x<=354;x+=6)h+=(x===66?'M':'L')+`${x} ${n(yc(x)-4)}`;K.ht.setAttribute('d',h);K.ht.style.stroke=PH;op(K.ht,t<5.6?1-sg(t,4,5.6)*.6:.4*(t<9.4?1:0));
    op(K.fl,k>0?1:0);mvT(K,'tg',250,132);op(K.tg,k>.0005?1:0);mvT(K,'t2',210,82,'middle');op(K.t2,t>3.4&&t<8?1:0);
  }};

  /* ---------- Weld line ---------- */
  M.dweld={dur:10,steps:[[0,'Plastic flows from the gate towards a hole in the part.'],[1.8,'The pin that forms the hole splits the flow into two fronts.'],[3.2,'The two fronts flow round the pin and meet behind it.'],[4.4,'Their cooled skins do not fully mix, so a weak line is left: a weld line.'],[6.2,'Cause: flow fronts meeting round holes or from two gates, with the melt or mould too cold to fuse them.'],[8.2,'Fix: raise melt and mould temperature and injection speed, move the gate, and add a vent where the fronts meet.']],
  build:()=>{const id=uid(),i2=uid();return svg('Weld line forming where two flow fronts meet behind a hole',
    `<defs><clipPath id="${i2}"><path d="M${PX} ${PY}H${PX+PW}V88H200V132H${PX+PW}V${PY+PH2}H${PX}Z"/></clipPath></defs>`+
    plate(id,`<g clip-path="url(#${i2})">${melt('m',PX,110)}</g>`+Rk('ft',200,88,140,0,'')+Rk('fb',200,132,140,0,''))+
    C(200,110,20,'dk')+Pk('wl','M222 110H340','','stroke:#e0453a;stroke-width:3;stroke-dasharray:6 4')+L(190,96,170,36,'Core pin (makes the hole)')+G('wlg',LF('wl',290,110,300,186,'Weld line')))},
  frame(t,K){
    const r=8+320*sg(t,0,4.4),c=pcol(sg(t,4,7));at(K.m,{r});[K.m,K.rn,K.ft,K.fb].forEach(x=>fillK(x,c));K.ft.style.stroke=K.fb.style.stroke='none';
    const x0=Math.max(200,Math.min(340,PX+r-30)),h=22*sg(t,2.4,4.4);
    at(K.ft,{x:200,width:x0-200,height:h});at(K.fb,{x:200,y:132-h,width:x0-200,height:h});
    const s=t>=4.4?1:0;op(K.wl,s);op(K.wlg,s);
  }};

  /* ---------- Voids ---------- */
  M.dvoid={dur:10,steps:[[0,'Cross-section of a thick part just after filling.'],[1,'The outside freezes first into a rigid skin.'],[3,'The hot core keeps shrinking, but the stiff skin does not move in.'],[4.6,'The shrinking core pulls apart inside and leaves a bubble: a void. The surface looks fine.'],[6.4,'Cause: thick sections, low or short holding pressure, a gate that freezes too early, or wet material.'],[8.4,'Fix: raise holding pressure and time, make the gate bigger, dry the material, and design thinner, even walls.']],
  build:()=>svg('Void forming inside a thick section as the core shrinks',
    Pk('pt','M90 60H330V170H90Z','o')+
    `<ellipse data-k="core" cx="210" cy="115" rx="0" ry="0" class="o" style="stroke:none"/>`+`<ellipse data-k="vd" cx="210" cy="115" rx="0" ry="0" class="o dk"/>`+
    G('vdg',LF('vd',220,115,280,200,'Void (empty bubble)'))+L(320,64,350,40,'Rigid skin')+TG('tg','Hot core shrinks','middle')),
  frame(t,K){
    const c=pcol(sg(t,.6,3));fillK(K.pt,c);
    const hc=t<1?1:1-sg(t,1,6.4);at(K.core,{rx:110*hc,ry:48*hc});fillK(K.core,PH);
    const v=t<3?0:sg(t,3,5)*(t<9.4?1:1-sg(t,9.4,10));at(K.vd,{rx:16*v+.01,ry:9*v+.01});op(K.vd,v>.02?1:0);
    op(K.vdg,v>.5?1:0);mvT(K,'tg',210,36,'middle');op(K.tg,t>1&&t<5?1:0);
  }};

  /* ---------- Burn marks ---------- */
  M.dburn={dur:10,steps:[[0,'Plastic enters from the gate and pushes the air in the cavity ahead of it.'],[1.8,'The last corner to fill has no vent, so the air is trapped there.'],[3.4,'The plastic squeezes the trapped air so fast that it gets very hot, like a diesel engine.'],[4.6,'The hot air scorches the plastic and leaves a black or brown mark: a burn mark.'],[6.2,'Cause: trapped air with no vent, injection too fast at the end of fill, or melt too hot or held too long.'],[8.2,'Fix: add or clean vents at the last place to fill, slow the injection at the end, and lower the melt temperature.']],
  build:()=>{const id=uid();return svg('Burn mark forming where trapped air is squeezed and heated',
    plate(id,melt('m',PX,110)+Ck('air',322,144,12,'')+Ck('bm',324,146,0,''))+
    G('arg',LF('ar',318,140,300,196,'Trapped air'))+TG('tg','No vent here','end'))},
  frame(t,K){
    const r=8+290*(1-Math.pow(1-cl(t/4.6),1.6)),c=pcol(sg(t,5,7.5));at(K.m,{r});fillK(K.m,c);fillK(K.rn,c);
    const d=Math.hypot(322-PX,144-110),q=cl((r-(d-60))/60),ar=12-8*q;
    at(K.air,{r:ar});fillK(K.air,mix('#e8f1ff','#ffd54a',q));K.air.style.fill=q<.95?mix(mix('#e8f1ff','#ffd54a',q),'#ff6a00',cl((q-.6)/.4)):'#ff6a00';op(K.air,t<4.8?1:0);
    const b=t<4.6?0:sg(t,4.6,5.4)*(t<9.4?1:1-sg(t,9.4,10));at(K.bm,{r:8*b+.01});fillK(K.bm,'#2b1d14');op(K.bm,b>.02?1:0);
    op(K.arg,t>.5&&t<4.6?1:0);mvL(K,'ar',322-ar*.6,144-ar*.6,300,196);
    mvT(K,'tg',334,52,'end');op(K.tg,t>1.8&&t<6?1:0);
  }};

  /* ---------- Flow lines ---------- */
  M.dflow={dur:10,steps:[[0,'Plastic enters the cavity through a small gate.'],[1,'The melt is too cool, so its outer skin freezes against the mould as it flows.'],[2,'The front stops and starts, and each pause leaves a ripple on the surface.'],[4.6,'Wavy bands or rings near the gate stay on the part: flow lines.'],[6.2,'Cause: low melt or mould temperature, slow injection, or a small or sharp gate.'],[8.2,'Fix: raise injection speed, melt and mould temperature, and make the gate bigger with rounded corners.']],
  build:()=>{const id=uid();return svg('Flow lines forming as ripples near the gate',
    plate(id,melt('m',PX,110)+Array.from({length:10},(_,i)=>`<circle data-k="w${i}" cx="${PX}" cy="110" r="${24+i*15}" style="fill:none;stroke:#9c4a18;stroke-width:1.6" opacity="0"/>`).join(''))+
    G('fwg',LF('fw',150,100,190,36,'Flow lines (ripples)'))+L(300,150,280,196,'Smooth area further on'))},
  frame(t,K){
    const r=8+300*sg(t,0,4.6),c=pcol(sg(t,4.6,7));at(K.m,{r});fillK(K.m,c);fillK(K.rn,c);
    for(let i=0;i<10;i++){const R0=24+i*15;op(K['w'+i],r>R0?(1-i*.09):0);K['w'+i].style.stroke=mix('#9c4a18','#5a7ea8',sg(t,4.6,7))}
    const s=t>4.6?1:0;op(K.fwg,s);
  }};
  return M;
})();

const snapA=(id,t)=>{const A=MANIM[id],d=document.createElement('div');d.innerHTML=A.build();const K={};d.querySelectorAll('[data-k]').forEach(e=>K[e.dataset.k]=e);A.frame(t,K);return d.innerHTML};
const animW=(id,name,h)=>h.replace('<div class="fig">',`<div class="fig anim" data-anim="${id}"><button type="button" class="playb" aria-label="Play the ${name} animation">&#9654; See it work</button>`);
const DEFECTS=[
 {id:'dshort',t:'Short shot',at:6,cap:'The flow front freezes before the cavity is full.',sum:'The part comes out incomplete because the plastic stopped flowing before it reached every corner of the cavity.',look:'Missing corners, thin ribs or edges far from the gate.',cause:['Shot size too small, or too little injection pressure or speed.','Melt or mould too cold, so the plastic freezes early.','Walls too thin, or the flow path from the gate too long.','Vents blocked, so trapped air stops the flow.'],fix:['Raise the shot size and the injection pressure or speed.','Raise the melt and mould temperature.','Thicken thin walls or add a gate nearer the far end.','Clean the vents or add new ones at the last place to fill.']},
 {id:'dflash',t:'Flash',at:6,cap:'Plastic squeezes into the parting line gap and freezes as a thin fin.',sum:'A thin fin of extra plastic forms where the two mould halves meet, or round ejector pins and inserts.',look:'Thin, sharp fins along the parting line or round pins.',cause:['Clamp force too low for the projected area of the part.','Parting faces worn, damaged or dirty, so they do not seal.','Injection or holding pressure too high, or the melt too hot and runny.'],fix:['Raise the clamp tonnage, or use a bigger machine.','Repair, clean and re-fit the parting faces.','Lower the injection and holding pressure, and lower the melt temperature.']},
 {id:'dsink',t:'Sink marks',at:7,cap:'The hot core of the thick rib shrinks and pulls the surface in.',sum:'A shallow dent on the surface, usually opposite a thick rib, boss or wall junction.',look:'Small dips or dull patches on a flat face, right above ribs and bosses.',cause:['A thick section next to a thin one, so the thick part cools and shrinks later.','Holding pressure too low or held too short a time.','Gate too small or too far away, so it freezes before the thick area is packed.'],fix:['Core out thick areas and keep ribs to about 0.5 to 0.6 of the wall thickness.','Raise the holding pressure and holding time.','Make the gate bigger or put it near the thick section, and cool longer.']},
 {id:'dwarp',t:'Warpage',at:7,cap:'The hotter side shrinks more after ejection and bends the plate.',sum:'The part twists or bends out of its intended shape after it leaves the mould.',look:'A plate that rocks on a flat table, or a box whose walls bow in or out.',cause:['One mould half hotter than the other, so the two sides shrink by different amounts.','Uneven wall thickness.','Glass fibres lining up with the flow, so shrinkage differs along and across the flow.','Ejected too hot, before the part is stiff enough.'],fix:['Balance the cooling so both halves are at the same temperature.','Keep wall thickness even and add ribs to stiffen flat areas.','Move the gate to change the flow and fibre direction.','Cool longer before ejection.']},
 {id:'dweld',t:'Weld lines',at:6,cap:'Two flow fronts meet behind the core pin and leave a line.',sum:'A visible line, and a weak spot, where two flow fronts meet and do not fully fuse.',look:'A thin line or V-notch behind holes, or between two gates.',cause:['The flow splits round a core pin or comes from two gates.','Melt or mould too cold, so the fronts have a cooled skin when they meet.','Air trapped where the fronts meet.'],fix:['Raise the melt and mould temperature and the injection speed.','Move the gate so the fronts meet in a less loaded, less visible place.','Add a vent or an overflow well where the fronts meet.']},
 {id:'dvoid',t:'Voids',at:7,cap:'The shrinking core pulls apart inside the rigid skin.',sum:'An empty bubble inside a thick section. The outside often looks fine, so it is found by cutting the part or with an X-ray.',look:'Bubbles in clear parts, or holes when a thick part is cut open.',cause:['Thick sections that shrink a lot inside.','Holding pressure too low or too short, or a gate that freezes early.','Moisture in the material that turns to gas.'],fix:['Raise the holding pressure and time, and make the gate bigger.','Dry the material before moulding.','Design thinner, even walls and core out thick areas.']},
 {id:'dburn',t:'Burn marks',at:7,cap:'Trapped air is squeezed, heats up and scorches the plastic.',sum:'Black or brown scorch marks, usually at the last place to fill or at the end of a rib.',look:'Dark spots or streaks at corners, rib ends and blind pockets.',cause:['Air trapped with no vent, so it is squeezed and heats up (the diesel effect).','Injection too fast at the end of the fill.','Melt too hot, or held too long in the barrel.'],fix:['Add or clean vents at the last place to fill.','Slow the injection speed near the end of the fill.','Lower the melt temperature and shorten the time in the barrel.']},
 {id:'dflow',t:'Flow lines',at:7,cap:'The front stops and starts and leaves ripples near the gate.',sum:'Wavy lines, bands or rings on the surface, usually near the gate.',look:'Ripples or rings round the gate, or streaks that follow the flow.',cause:['Melt or mould too cold, so the skin freezes in waves.','Injection speed too slow.','Gate too small or with sharp corners.'],fix:['Raise the injection speed.','Raise the melt and mould temperature.','Make the gate bigger and round its corners.']}];
const mkA=(m,p)=>mk(m,p).replace('<div class="fig">',`<div class="fig anim" data-anim="${m.id}"><button type="button" class="playb" aria-label="Play the ${m.t} working animation">&#9654; See it work</button>`);

(()=>{
  const ST=new Map(),io='IntersectionObserver' in window?new IntersectionObserver(es=>es.forEach(en=>{const s=ST.get(en.target);if(s){s.vis=en.isIntersecting;if(s.vis&&!s.paused)resume(en.target)}})):null;
  function draw(s){const {A,K,t}=s;A.frame(t,K);let i=0;A.steps.forEach((x,j)=>{if(t>=x[0])i=j});if(i!==s.step){s.step=i;s.stepEl.textContent=`${i+1}. ${A.steps[i][1]}`}s.bar.style.width=(100*t/A.dur).toFixed(1)+'%'}
  function tick(f,now){
    const s=ST.get(f);if(!s)return;
    if(!f.isConnected){ST.delete(f);if(io)io.unobserve(f);return}
    if(s.paused||!s.vis){s.raf=0;s.last=0;return}
    const dt=s.last?Math.min(.1,(now-s.last)/1000):0;s.last=now;s.t=(s.t+dt)%s.A.dur;draw(s);
    s.raf=requestAnimationFrame(n=>tick(f,n));
  }
  function resume(f){const s=ST.get(f);if(s&&!s.raf&&!s.paused){s.last=0;s.raf=requestAnimationFrame(n=>tick(f,n))}}
  function start(f){
    const A=MANIM[f.dataset.anim];if(!A)return;
    const html=f.innerHTML,cap=f.querySelector('small');
    f.innerHTML=A.build()+`<div class="actl"><button type="button" data-act="pause">&#10074;&#10074; Pause</button><button type="button" data-act="replay">&#8634; Replay</button><button type="button" data-act="stop">&#9632; Stop</button><span class="abar"><i></i></span><p class="astep" aria-live="polite"></p></div>`+(cap?cap.outerHTML:'');
    f.classList.add('playing');
    const K={};f.querySelectorAll('[data-k]').forEach(e=>K[e.dataset.k]=e);
    const s={A,K,html,t:0,last:0,paused:false,step:-1,vis:true,raf:0,bar:f.querySelector('.abar i'),stepEl:f.querySelector('.astep'),pb:f.querySelector('[data-act=pause]')};
    ST.set(f,s);draw(s);if(io)io.observe(f);resume(f);
  }
  function stop(f){const s=ST.get(f);if(!s)return;if(s.raf)cancelAnimationFrame(s.raf);ST.delete(f);if(io)io.unobserve(f);f.classList.remove('playing');f.innerHTML=s.html;const b=f.querySelector('.playb');if(b)b.focus()}
  function pause(f,v){const s=ST.get(f);if(!s)return;s.paused=v;s.pb.innerHTML=v?'&#9654; Play':'&#10074;&#10074; Pause';if(!v)resume(f)}
  $('dBody').addEventListener('click',e=>{
    const f=e.target.closest('.fig.anim');if(!f)return;
    if(!f.classList.contains('playing')){start(f);return}
    const s=ST.get(f),b=e.target.closest('[data-act]');
    if(b){const a=b.dataset.act;if(a==='stop')stop(f);else if(a==='replay'){s.t=0;draw(s);pause(f,false)}else pause(f,!s.paused);return}
    if(e.target.closest('svg'))pause(f,!s.paused);
  });
  window.MANIM_TEST={ST,start,stop,pause};
})();

/* ================= Calculator animations ================= */
const CANIM=(()=>{
  const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ez=x=>{x=cl(x);return x*x*(3-2*x)},fr=x=>x-Math.floor(x),n=v=>+(+v).toFixed(2),TAU=Math.PI*2;
  let uid=0;
  const at=(e,o)=>{if(e)for(const k in o)e.setAttribute(k,typeof o[k]==='number'?n(o[k]):o[k])};
  const tr=(e,x,y)=>{if(e)e.setAttribute('transform',`translate(${n(x)} ${n(y)})`)};
  const op=(e,v)=>{if(e)e.setAttribute('opacity',n(cl(v)))};
  const cs=(e,c)=>{if(e)e.setAttribute('class','o '+c)};
  const Rk=(k,x,y,w,h,c)=>`<rect data-k="${k}" x="${n(x)}" y="${n(y)}" width="${n(Math.max(0,w))}" height="${n(h)}" class="o ${c}"/>`;
  const Pk=(k,d,st)=>`<path data-k="${k}" d="${d}" style="${st}"/>`;
  const Tk=(k,x,y,t,a='start',fs=11,w=400,col)=>`<text${k?` data-k="${k}"`:''} x="${n(x)}" y="${n(y)}" text-anchor="${a}" style="font-size:${fs}px;font-weight:${w}${col?';fill:'+col:''}">${t}</text>`;
  const G=(k,b)=>`<g data-k="${k}">${b}</g>`;
  const dots=(p,m,c,r=2.3)=>Array.from({length:m},(_,i)=>`<circle data-k="${p}${i}" cx="-20" cy="-20" r="${r}" style="fill:${c}" opacity="0"/>`).join('');
  const pipe=d=>`<path d="${d}" style="fill:none;stroke:#14222e;stroke-width:2"/>`;
  const hd=(x1,y1,x2,y2,c='#14222e',w=1.2,s=5)=>{const a=Math.atan2(y2-y1,x2-x1),p=d=>`${n(x2-s*Math.cos(a+d))},${n(y2-s*Math.sin(a+d))}`;return `<path d="M${n(x1)} ${n(y1)}L${n(x2)} ${n(y2)}" style="stroke:${c};stroke-width:${w};fill:none"/><polygon points="${n(x2)},${n(y2)} ${p(.45)} ${p(-.45)}" style="fill:${c}"/>`};
  const RED='#c8501e',BLUE='#0b7fa6';
  /* point at fraction q along a polyline */
  const along=(pts,q)=>{const sg=[];let L=0;for(let i=1;i<pts.length;i++){const d=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);sg.push(d);L+=d}
    let s=cl(q)*L;for(let i=0;i<sg.length;i++){if(s<=sg[i]||i===sg.length-1){const u=sg[i]?cl(s/sg[i]):0;return[pts[i][0]+(pts[i+1][0]-pts[i][0])*u,pts[i][1]+(pts[i+1][1]-pts[i][1])*u]}s-=sg[i]}};
  const flow=(K,p,m,pts,t,on,rate=1)=>{for(let i=0;i<m;i++){const [x,y]=along(pts,fr(t*rate+i/m));at(K[p+i],{cx:x,cy:y});op(K[p+i],on?1:0)}};
  const chips=(K,p,m,on,t,x,y,dx=1,dy=1)=>{for(let i=0;i<m;i++){const q=fr(t*2.2+i/m),s=1+(i%3)*.35;at(K[p+i],{cx:x+dx*q*16*s,cy:y+dy*q*20*s+q*q*14});op(K[p+i],on?1-q:0)}};
  /* speed scales: a spindle is slowed to about one turn a second at most; a stroke is shown between lo and hi seconds */
  const KL=[1,2,5,10,20,50,100,200,500,1000,2000,5000];
  const slowK=rps=>{for(const k of KL)if(rps/k<=1.05)return k;return 10000};
  const tsc=(T,lo,hi)=>{if(T>=lo&&T<=hi)return 1;if(T<lo){for(const k of KL)if(T*k>=lo)return k;return 10000}for(const k of KL)if(T/k<=hi)return 1/k;return 1/10000};
  const sTxt=m=>m===1?'Shown at real speed':m>1?`Shown ${m}× slower`:`Shown ${n(1/m)}× faster`;
  const f0=x=>isFinite(x)?Math.round(x).toString():'–',f1=(x,d=1)=>isFinite(x)?x.toFixed(d):'–';
  const fN=(F,k)=>k||F>=10000?f1(F/1000,1)+' kN':f0(F)+' N';
  const tStr=s=>{if(!isFinite(s))return '–';if(s<60)return f1(s,1)+' s';const a=Math.round(s);return `${Math.floor(a/60)} min ${a%60} s`};
  const pS=v=>`${v.p} ${v.u}`;

  /* ---------- shared cylinder drawing (pneumatic and hydraulic) ---------- */
  const X0=48,STK=120,RL=190;
  const cylPaths={
    pn:{eS:[[150,224],[150,194],[140,168],[140,150],[56,150],[56,122]],eX:[[214,122],[214,150],[160,150],[160,168],[160,206]],
        rS:[[150,224],[150,194],[160,168],[160,150],[214,150],[214,122]],rX:[[56,122],[56,150],[140,150],[140,168],[140,206]]},
    hy:{eS:[[140,222],[140,194],[140,168],[140,150],[56,150],[56,122]],eX:[[214,122],[214,150],[160,150],[160,168],[160,194],[160,204],[196,204],[196,216]],
        rS:[[140,222],[140,194],[160,168],[160,150],[214,150],[214,122]],rX:[[56,122],[56,150],[140,150],[140,168],[160,194],[160,204],[196,204],[196,216]]}};
  function cylBuild(v,r,hyd,head1){
    const th=cl(52*v.d/v.D,3,46),pc=hyd?'hot':'sky',ec=hyd?'yel':'air';
    const sol=x=>`<rect x="${x}" y="172" width="10" height="18" class="o st"/><path d="M${x} 190L${x+10} 172" style="stroke:#14222e;stroke-width:1"/>`;
    const sq=hyd?R(0,168,40,26,'air')+R(40,168,40,26,'air')+hd(10,193,10,170)+hd(30,170,30,193)+hd(50,193,70,170)+hd(50,170,70,193)
                :R(0,168,40,26,'air')+R(40,168,40,26,'air')+hd(20,193,10,170)+hd(30,170,30,193)+hd(60,193,70,170)+hd(50,170,50,193);
    const below=hyd?pipe('M140 194V206')+C(140,214,8,'air')+P('140,207 135.5,213 144.5,213','dk')+pipe('M160 194V204H196V212')+`<path d="M186 209V222H206V209" style="fill:none;stroke:#14222e;stroke-width:1.5"/>`+
        Tk('',128,218,'Pump','end',10)+Tk('',210,220,'Tank','start',10)
      :`<polygon points="135,197 145,197 140,205" class="o air"/><polygon points="155,197 165,197 160,205" class="o air"/>`+pipe('M150 194V212')+C(150,218,5,'air')+C(150,218,1.6,'dk')+
        Tk('',130,204,'Exhaust','end',10)+Tk('',159,222,'Supply','start',10);
    return svg((hyd?'Hydraulic':'Pneumatic')+' cylinder working with your numbers',
      Tk('',10,17,head1,'start',12,600)+Tk('h2',10,31,'','start',10,400,'#4a5d6c')+
      Tk('',52,55,'Cap end','start',10)+Tk('',218,55,'Rod end','end',10)+
      R(40,60,8,60,'dk')+R(222,60,8,60,'dk')+R(48,60,174,4,'dk')+R(48,116,174,4,'dk')+
      Rk('c1',X0,64,10,52,pc)+Rk('c2',60,64,162,52,ec)+
      Rk('rod',60,90-th/2,RL,th,'st')+Rk('pis',X0,64,12,52,'dk')+
      G('ld',R(0,72,30,36,'br')+Tk('',15,94,'Load','middle',10,600))+
      G('fa','')+Tk('ft',0,40,'','middle',11,600,RED)+
      Tk('',135,137,`Bore Ø${v.D} · rod Ø${v.d}`,'middle',10)+
      pipe('M140 168V150H56V120')+pipe('M160 168V150H214V120')+
      G('vb',sq+sol(-10)+sol(80))+below+Tk('',232,184,hyd?'4/2 solenoid valve':'5/2 solenoid valve','start',10)+
      dots('s',8,hyd?'#c8501e':'#2f6fe0')+dots('x',8,hyd?'#b8902c':'#8a9aa6'));
  }
  function cylFrame(K,t,ph,pos,bx,on,v,r,hyd){
    const xp=X0+STK*pos,ext=ph<2;
    at(K.c1,{width:xp-X0});at(K.c2,{x:xp+12,width:222-xp-12});at(K.pis,{x:xp});at(K.rod,{x:xp+12});
    const re=xp+12+RL;tr(K.ld,re,0);
    cs(K.c1,ext?(hyd?'hot':'sky'):(hyd?'yel':'air'));cs(K.c2,ext?(hyd?'yel':'air'):(hyd?'hot':'sky'));
    tr(K.vb,bx,0);
    const P=cylPaths[hyd?'hy':'pn'];
    flow(K,'s',8,ext?P.eS:P.rS,t,on,hyd?.8:1.3);flow(K,'x',8,ext?P.eX:P.rX,t,on,hyd?.8:1.3);
    const cx=re+15,d=ext?1:-1,strong=ph===0||ph===2;
    K.fa.innerHTML=hd(cx-20*d,49,cx+20*d,49,RED,2.2,7);op(K.fa,strong?1:.45);
    at(K.ft,{x:cl(cx,46,362)});K.ft.textContent=(ext?'Push ':'Pull ')+fN(ext?r.Fe:r.Fr,hyd);op(K.ft,strong?1:.6);
  }

  const M={};

  /* ---------- Pneumatic cylinder ---------- */
  const pnT=v=>{const T=60/v.n,m=tsc(T,1.6,12);return{T,m,S:T*m}};
  M.pn={dur:v=>pnT(v).S,snap:v=>pnT(v).S*.22,
    build:(v,r)=>cylBuild(v,r,false,`p = ${pS(v)} · ${v.n} cycles a minute`),
    frame(t,K,v,r){const {S,m}=pnT(v),u=fr(t/S);
      const ph=u<.4?0:u<.5?1:u<.9?2:3,pos=ph===0?ez(u/.4):ph===1?1:ph===2?1-ez((u-.5)/.4):0;
      const bx=u<.5?90+40*ez(u/.03):130-40*ez((u-.5)/.03);
      cylFrame(K,t,ph,pos,bx,ph===0||ph===2,v,r,false);K.h2.textContent=sTxt(m);
      return ['Extending. The valve sends air at '+pS(v)+' to the cap end, which pushes on the full piston area: '+fN(r.Fe)+'. Air in the rod end goes out through the exhaust.',
        'Fully out. The air holds the load with '+fN(r.Fe)+'.',
        'Retracting. Air now fills the rod end. The rod takes up part of the area, so the pull is smaller: '+fN(r.Fr)+'.',
        'Fully back. Each cycle used '+f1(r.Vf,2)+' litres of free air, so '+v.n+' cycles a minute use '+f1(r.Q,1)+' L/min.'][ph]}};

  /* ---------- Hydraulic cylinder ---------- */
  const hyT=r=>{const m=tsc(r.te,.8,8),E=r.te*m,Rt=r.tr*m,H=.7;return{m,E,Rt,H,S:E+H+Rt+H}};
  M.hy={dur:(v,r)=>hyT(r).S,snap:(v,r)=>hyT(r).E*.45,
    build:(v,r)=>cylBuild(v,r,true,`p = ${pS(v)} · Q = ${v.Q} L/min`),
    frame(t,K,v,r){const {m,E,Rt,H,S}=hyT(r);t=t%S;
      const ph=t<E?0:t<E+H?1:t<E+H+Rt?2:3,pos=ph===0?t/E:ph===1?1:ph===2?1-(t-E-H)/Rt:0;
      const sh=.15,bx=ph<2?90+40*ez(t/sh):130-40*ez((t-E-H)/sh);
      cylFrame(K,t,ph,cl(pos),bx,ph===0||ph===2,v,r,true);K.h2.textContent=sTxt(m)+(m===1?'':', so the speeds compare fairly');
      return ['Extending at '+f0(r.ve)+' mm/s. The pump\'s '+v.Q+' L/min fills the full bore, and oil at '+pS(v)+' pushes '+fN(r.Fe,1)+'.',
        'Fully out after '+f1(r.te,2)+' s. Oil from the rod end has gone back to the tank.',
        'Retracting at '+f0(r.vr)+' mm/s. The same flow fills the smaller rod-end area, so it moves faster but pulls only '+fN(r.Fr,1)+'.',
        'Fully back after '+f1(r.tr,2)+' s.'][ph]}};

  /* ---------- turning job, used by Lathe RPM and Feed (turning) ---------- */
  const jobStripes=(p)=>Array.from({length:6},(_,i)=>Pk(p+i,'','stroke:#6d4f17;stroke-width:1.2;fill:none')).join('');
  const setStripes=(K,p,th,cy,rw,x1,x2)=>{for(let i=0;i<6;i++){const a=-th+i*TAU/6,s=Math.sin(a),y=cy+rw*Math.cos(a)*.92;K[p+i].setAttribute('d',s>0&&x2>x1?`M${n(x1)} ${n(y)}H${n(x2)}`:'');op(K[p+i],.25+.75*s)}};
  const chuck=(cy)=>R(24,cy-60,40,120,'st')+R(64,cy-46,12,92,'dk')+Rk('j0',64,0,13,12,'dk')+Rk('j1',64,0,13,12,'dk')+Rk('j2',64,0,13,12,'dk');
  const setJaws=(K,th,cy,rj)=>{for(let k=0;k<3;k++){const a=-th+k*TAU/3;at(K['j'+k],{y:cy+rj*Math.cos(a)-6});op(K['j'+k],Math.sin(a)>0?1:.3)}};
  const revT=rps=>{const k=slowK(rps),s=rps/k,turns=Math.max(1,Math.round(4*s));return{k,s,S:s>0?turns/s:4}};

  /* ---------- Lathe RPM ---------- */
  M.rp={dur:(v,r)=>revT(r.Nu/60).S,snap:()=>.3,
    build(v,r){const cy=110,rw=cl(6*Math.sqrt(v.D),8,48),ex=350,xt=ex-rw;
      return svg('Lathe job turning at the calculated speed',
        Tk('',10,16,`N = ${f0(r.Nu)} rpm`,'start',14,600)+Tk('',10,30,r.set?`Set speed. V = ${f1(r.Va,0)} m/min on Ø${v.D}`:`V = ${v.V} m/min on Ø${v.D} mm`,'start',10)+Tk('h2',10,43,'','start',10,400,'#4a5d6c')+
        chuck(cy)+Rk('',76,cy-rw,174,2*rw,'br')+jobStripes('m')+
        Tk('',163,cy-rw-7,`Job Ø${v.D}`,'middle',10,600)+Tk('',44,cy+74,'Chuck','middle',10)+
        P(`200,${cy+rw} 214,${cy+rw+10} 214,${cy+rw+44} 198,${cy+rw+44} 196,${cy+rw+8}`,'dk')+Tk('',220,cy+rw+34,'Tool','start',10)+dots('c',6,RED)+
        C(ex,cy,rw,'br')+C(ex,cy,2.5,'dk')+Pk('spk','','stroke:#6d4f17;stroke-width:2;fill:none')+`<circle data-k="mk" r="4" cx="0" cy="0" style="fill:${RED}"/>`+
        RA(ex,cy,rw+8,-40,-140)+
        P(`${xt},${cy} ${xt-36},${cy} ${xt-36},${cy+11} ${xt-8},${cy+11}`,'dk')+hd(xt+7,cy-18,xt+7,cy-3,RED,1.6,5)+
        Tk('',ex,cy+rw+16,`Surface speed V`,'middle',10,600,RED)+Tk('',ex,cy+rw+29,'End view from the tailstock','middle',10));},
    frame(t,K,v,r){const cy=110,rw=cl(6*Math.sqrt(v.D),8,48),ex=350,{k,s}=revT(r.Nu/60),th=TAU*s*t;
      setStripes(K,'m',th,cy,rw,77,249);setJaws(K,th,cy,Math.min(rw+8,52));
      const a=-th;K.spk.setAttribute('d',`M${ex} ${cy}L${n(ex+rw*.92*Math.cos(a))} ${n(cy+rw*.92*Math.sin(a))}`);at(K.mk,{cx:ex+rw*.92*Math.cos(a),cy:cy+rw*.92*Math.sin(a)});
      chips(K,'c',6,true,t,200,cy+rw+2,1,1);K.h2.textContent=sTxt(k);
      return `The job turns at ${f0(r.Nu)} rpm, ${f1(r.Nu/60,1)} turns a second. Each turn moves π × ${v.D} = ${f0(Math.PI*v.D)} mm of surface past the tool, so ${f0(r.Nu)} turns a minute give ${f1(r.Va,0)} m/min. ${sTxt(k)}.`}};

  /* ---------- rotating tool helpers ---------- */
  const helix=(id,x,y,w,h,tip)=>{const cp=`<clipPath id="${id}"><path d="M${n(x)} ${y}H${n(x+w)}V${y+h}${tip?`L${n(x+w/2)} ${n(y+h+tip)}`:''}L${n(x)} ${y+h}Z"/></clipPath>`;
    let l='';for(let i=-6;i<w/9+4;i++)l+=`<path d="M${n(x+i*9)} ${y}L${n(x+i*9+26)} ${n(y+h+tip)}" style="stroke:#14222e;stroke-width:2.2;fill:none;opacity:.55"/>`;
    return `<defs>${cp}</defs><path d="M${n(x)} ${y}H${n(x+w)}V${y+h}${tip?`L${n(x+w/2)} ${n(y+h+tip)}`:''}L${n(x)} ${y+h}Z" class="o st"/><g clip-path="url(#${id})">${G('hx',l)}</g><path d="M${n(x)} ${y}H${n(x+w)}V${y+h}${tip?`L${n(x+w/2)} ${n(y+h+tip)}`:''}L${n(x)} ${y+h}Z" style="fill:none;stroke:#14222e;stroke-width:1.5"/>`};
  const setHelix=(K,th,z)=>tr(K.hx,-fr(th/TAU*z)*9,0);

  /* ---------- Spindle speed (milling and drilling) ---------- */
  M.sp={dur:(v,r)=>revT(r.Nu/60).S,snap:()=>.3,
    build(v,r){const cx=205,dw=cl(7.5*Math.sqrt(v.D),10,56),drill=v.t==='drill',tip=drill?n(.3*dw):0,hw=Math.max(32,dw+8),tb=156+tip,ox=348,oy=96,rt=cl(dw*.85,14,46),z=drill?2:4;
      let teeth='';for(let i=0;i<z;i++){const a=i*TAU/z,c=Math.cos(a),s=Math.sin(a);teeth+=`<path d="M${ox} ${oy}L${n(ox+rt*c)} ${n(oy+rt*s)}" style="stroke:#14222e;stroke-width:1.5"/><polygon points="${n(ox+rt*c)},${n(oy+rt*s)} ${n(ox+(rt-7)*Math.cos(a-.35))},${n(oy+(rt-7)*Math.sin(a-.35))} ${n(ox+(rt-9)*Math.cos(a+.1))},${n(oy+(rt-9)*Math.sin(a+.1))}" class="o dk"/>`}
      return svg((drill?'Drill':'Milling cutter')+' turning at the calculated spindle speed',
        Tk('',10,16,`N = ${f0(r.N)} rpm`,'start',14,600)+Tk('',10,30,r.lim?`Machine max ${v.Nm} rpm`:`V = ${v.V} m/min on Ø${v.D} mm`,'start',10,r.lim?600:400,r.lim?RED:'')+Tk('h2',10,43,'','start',10,400,'#4a5d6c')+
        R(cx-45,4,90,30,'dk')+Tk('',cx+49,22,'Spindle','start',10)+R(cx-20,34,40,14,'st')+R(cx-hw/2,48,hw,22,'st')+R(cx-dw/2,70,dw,26,'st')+
        helix('hx'+(++uid),cx-dw/2,96,dw,60,tip)+
        Tk('',cx-dw/2-8,128,`${drill?'Drill':'End mill'} Ø${v.D}`,'end',10,600)+
        R(cx-85,tb,170,40,'st')+Tk('',cx,tb+24,'Work','middle',10)+
        C(ox,oy,rt,'st')+G('tv',teeth)+C(ox,oy,3,'dk')+RA(ox,oy,rt+9,-70,30)+
        Tk('',ox,oy+rt+20,'Top view','middle',10)+Tk('',ox,oy+rt+33,`V = ${f1(r.Va,0)} m/min`,'middle',10,600,RED));},
    frame(t,K,v,r){const {k,s}=revT(r.Nu/60),th=TAU*s*t;setHelix(K,th,v.t==='drill'?2:4);K.tv.setAttribute('transform',`rotate(${n(th*180/Math.PI)} 348 96)`);K.h2.textContent=sTxt(k);
      const tool=v.t==='drill'?'drill':'cutter';
      return r.lim?`The ${tool} needs ${f0(r.N)} rpm for ${v.V} m/min, but the machine stops at ${v.Nm} rpm. At that speed the cutting edge moves at ${f1(r.Va,0)} m/min. ${sTxt(k)}.`
        :`The ${tool} turns at ${f0(r.N)} rpm. Each turn its cutting edge travels π × ${v.D} = ${f0(Math.PI*v.D)} mm, so ${f0(r.N)} turns a minute give ${v.V} m/min. ${sTxt(k)}.`}};

  /* ---------- Feed rate ---------- */
  const fdT=r=>{const m=tsc(r.T,2.5,8),C=r.T*m;return{m,C,S:C+2}};
  const fdPh=(t,C)=>t<C?[0,t/C]:t<C+.6?[1,1]:t<C+1.5?[2,(t-C-.6)/.9]:[3,0];
  M.fd={dur:(v,r)=>fdT(r).S,snap:(v,r)=>fdT(r).C*.45,
    build(v,r){const {m}=fdT(r),hdr=Tk('',10,16,`F = ${f0(r.F)} mm/min`,'start',14,600)+Tk('',10,30,v.m==='mill'?`${v.fz} mm/tooth × ${v.z} teeth × ${v.N} rpm`:`${v.f} mm/rev × ${v.N} rpm`,'start',10)+
        Tk('',10,43,`Cut time ${tStr(r.T)} · ${sTxt(m)}`,'start',10,400,'#4a5d6c');
      if(v.m==='turn'){const cy=110;
        return svg('Turning: the tool feeds along the turning job',hdr+chuck(cy)+Rk('bu',76,cy-34,274,68,'br')+Rk('bc',350,cy-29,0,58,'br')+jobStripes('m')+jobStripes('q')+
          G('tool',P(`0,${cy+29} 14,${cy+39} 14,${cy+80} -2,${cy+80} -4,${cy+37}`,'dk')+hd(-6,cy+60,-32,cy+60,RED,1.8,6)+Tk('',-36,cy+64,'Feed','end',10,600,RED))+dots('c',6,RED)+
          `<path d="M150 210H350M150 205V215M350 205V215" class="ld"/>`+Tk('',250,224,`L = ${v.L} mm`,'middle',10,600)+Tk('',44,cy+74,'Chuck','middle',10))}
      if(v.m==='drill'){const cx=260,yb=154,dw=22,tip=n(.3*dw);
        return svg('Drilling: the drill feeds down into the work',hdr+R(170,yb,180,60,'st')+`<path data-k="hole" d="" class="o dk"/>`+
          G('dr',R(cx-40,4,80,22,'dk')+R(cx-15,26,30,10,'st')+R(cx-dw/2,36,dw,24,'st')+helix('hx'+(++uid),cx-dw/2,60,dw,86,tip))+
          dots('c',6,RED)+hd(cx+30,70,cx+30,96,RED,1.8,6)+Tk('',cx+36,86,'Feed','start',10,600,RED)+
          `<path d="M150 ${yb}V${yb+56}M145 ${yb}H155M145 ${yb+56}H155" class="ld"/>`+Tk('',142,yb+32,`L = ${v.L} mm`,'end',10,600)+Tk('',310,yb+36,'Work','middle',10))}
      const cx=290,dw=26;
      return svg('Milling: the table feeds the work under the turning cutter',hdr+
        R(cx-40,4,80,22,'dk')+R(cx-15,26,30,10,'st')+R(cx-16,36,32,22,'st')+R(cx-dw/2,58,dw,22,'st')+
        G('tb',R(-60,172,280,14,'dk')+R(0,128,100,44,'st')+`<rect data-k="slot" x="0" y="127" width="0" height="9" style="fill:#f6f8f9"/>`+Pk('sl','','fill:none;stroke:#14222e;stroke-width:1.5')+Tk('',50,156,'Work','middle',10))+
        helix('hx'+(++uid),cx-dw/2,80,dw,56,0)+dots('c',6,RED)+hd(cx-40,200,cx-80,200,RED,1.8,6)+Tk('',cx-86,204,'Table feed','end',10,600,RED)+
        Tk('',cx+dw/2+6,110,`${v.z} teeth`,'start',10,600)+Tk('',cx,222,`Table travel L = ${v.L} mm`,'middle',10))},
    frame(t,K,v,r){const {m,C,S}=fdT(r);t=t%S;const [ph,q]=fdPh(t,C),{k,s}=revT(v.N/60),th=TAU*s*t;
      if(v.m==='turn'){const cy=110,xs=350,xe=150,x=ph===0?xs-(xs-xe)*q:ph===1?xe:ph===2?xe+(xs-xe)*ez(q):xs;
        const cut=ph===0||ph===1?x:ph===2?xe:xs;
        at(K.bu,{width:cut-76});at(K.bc,{x:cut,width:350-cut});
        setStripes(K,'m',th,cy,34,77,cut-1);setStripes(K,'q',th,cy,29,cut,349);setJaws(K,th,cy,42);
        tr(K.tool,x,ph===2?14*Math.sin(Math.PI*cl(q*1.2)):0);chips(K,'c',6,ph===0,t,x-2,cy+30,-1,1);
        return ph===0?`The job turns at ${v.N} rpm and the tool moves ${v.f} mm along it each turn: ${f0(r.F)} mm/min. The ${v.L} mm cut takes ${tStr(r.T)}.`:'The tool backs off and returns for the next cut.'}
      if(v.m==='drill'){const cx=260,yb=154,dw=22,tip=.3*dw,d=ph===0?56*q:ph===1?56:ph===2?56*(1-ez(q)):0,ty=146+tip+d,hy=146+tip+(ph===0?d:ph===3?0:56);
        tr(K.dr,0,d);setHelix(K,th,2);
        const hb=Math.max(yb,hy-tip);K.hole.setAttribute('d',hy>yb?`M${cx-dw/2} ${yb}V${n(hb)}L${cx} ${n(Math.max(yb,hy))}L${cx+dw/2} ${n(hb)}V${yb}Z`:'');
        chips(K,'c',6,ph===0&&ty>yb,t,cx+(fr(t*1.1)>.5?dw/2:-dw/2),yb-2,fr(t*1.1)>.5?1:-1,-1);
        return ph===0?`The drill turns at ${v.N} rpm and moves ${v.f} mm deeper each turn: ${f0(r.F)} mm/min. The ${v.L} mm hole takes ${tStr(r.T)}.`:ph===3?'Ready for the next hole.':'The drill pulls out to clear the chips.'}
      const cx=290,dw=26,x0=cx+dw/2+8,x=ph===0?x0-140*q:ph===1?x0-140:ph===2?x0-140+140*ez(q):x0;
      tr(K.tb,x,0);const sw=ph===3?0:cl(cx+dw/2-(ph===2?x0-140:x),0,100);at(K.slot,{width:sw});K.sl.setAttribute('d',sw>0?`M0 128V136H${n(sw)}${sw<100?'V128':''}`:'');setHelix(K,th,v.z);
      chips(K,'c',6,ph===0&&cx+dw/2>x&&cx-dw/2<x+100,t,cx-dw/2,127,-1,-1);
      return ph===0?`The cutter turns at ${v.N} rpm. Each of its ${v.z} teeth takes ${v.fz} mm, so the table feeds ${f1(r.fr,2)} mm a turn: ${f0(r.F)} mm/min. The ${v.L} mm pass takes ${tStr(r.T)}.`:'The table returns for the next part.'}};
  return M;
})();

const CPLAY=(()=>{
  const ST=new Map(),io='IntersectionObserver' in window?new IntersectionObserver(es=>es.forEach(en=>{const s=ST.get(en.target);if(s){s.vis=en.isIntersecting;if(s.vis)resume(en.target)}})):null;
  function render(f,s){const A=CANIM[s.c.an],cv=f.querySelector('.cv');cv.innerHTML=A.build(s.v,s.r);s.K={};cv.querySelectorAll('[data-k]').forEach(e=>s.K[e.dataset.k]=e);s.dur=A.dur(s.v,s.r)}
  function draw(s){const m=CANIM[s.c.an].frame(s.t,s.K,s.v,s.r);if(s.stepEl&&m&&s.stepEl.textContent!==m)s.stepEl.textContent=m}
  function set(f,c,v,r){ST.forEach((x,g)=>{if(!g.isConnected)ST.delete(g)});let s=ST.get(f);if(!s){s={c,t:0,playing:false,paused:false,vis:true,raf:0,last:0};ST.set(f,s)}
    s.v=v;s.r=r;render(f,s);s.t=s.playing?s.t%s.dur:CANIM[c.an].snap(v,r);draw(s)}
  function tick(f,now){const s=ST.get(f);if(!s)return;if(!f.isConnected){ST.delete(f);if(io)io.unobserve(f);return}
    if(!s.playing||s.paused||!s.vis){s.raf=0;s.last=0;return}
    const dt=s.last?Math.min(.1,(now-s.last)/1000):0;s.last=now;s.t=(s.t+dt)%s.dur;draw(s);s.raf=requestAnimationFrame(n=>tick(f,n))}
  function resume(f){const s=ST.get(f);if(s&&s.playing&&!s.paused&&!s.raf){s.last=0;s.raf=requestAnimationFrame(n=>tick(f,n))}}
  function start(f){const s=ST.get(f);if(!s||s.playing)return;s.playing=true;s.paused=false;s.t=0;f.classList.add('playing');const b=f.querySelector('.playb');if(b)b.hidden=true;
    f.querySelector('.cv').insertAdjacentHTML('afterend','<div class="actl"><button type="button" data-act="pause">&#10074;&#10074; Pause</button><button type="button" data-act="stop">&#9632; Stop</button><p class="astep" aria-live="polite"></p></div>');
    s.stepEl=f.querySelector('.astep');s.pb=f.querySelector('[data-act=pause]');draw(s);if(io)io.observe(f);resume(f)}
  function stop(f){const s=ST.get(f);if(!s||!s.playing)return;if(s.raf)cancelAnimationFrame(s.raf);s.raf=0;s.playing=false;s.paused=false;if(io)io.unobserve(f);f.classList.remove('playing');
    const a=f.querySelector('.actl');if(a)a.remove();s.stepEl=null;s.t=CANIM[s.c.an].snap(s.v,s.r);draw(s);const b=f.querySelector('.playb');if(b){b.hidden=false;b.focus()}}
  function pause(f,p){const s=ST.get(f);if(!s||!s.playing)return;s.paused=p;s.pb.innerHTML=p?'&#9654; Play':'&#10074;&#10074; Pause';if(!p)resume(f)}
  $('dBody').addEventListener('click',e=>{const f=e.target.closest('.fig.canim');if(!f)return;const s=ST.get(f);if(!s)return;
    if(!s.playing){start(f);return}const b=e.target.closest('[data-act]');if(b){if(b.dataset.act==='stop')stop(f);else pause(f,!s.paused);return}
    if(e.target.closest('svg'))pause(f,!s.paused)});
  return {set,start,stop,pause,ST};
})();

/* ================= Measuring instruments (Manufacturing slide) ================= */
const INST=(()=>{
  const rot=(cx,cy,len,w,ang,off=0)=>{const a=ang*Math.PI/180,ux=Math.cos(a),uy=Math.sin(a),px=-uy,py=ux,h=w/2;
    const p=[[off,-h],[off+len,-h],[off+len,h],[off,h]].map(([s,t])=>`${(cx+ux*s+px*t).toFixed(1)},${(cy+uy*s+py*t).toFixed(1)}`);return p.join(' ')};
  const ticks=(cx,cy,r1,r2,a1,a2,n,maj=5)=>`<path d="${Array.from({length:n+1},(_,i)=>{const a=(a1+(a2-a1)*i/n)*Math.PI/180,r=i%maj?r1:r1-4;return `M${(cx+r*Math.cos(a)).toFixed(1)} ${(cy+r*Math.sin(a)).toFixed(1)}L${(cx+r2*Math.cos(a)).toFixed(1)} ${(cy+r2*Math.sin(a)).toFixed(1)}`}).join('')}" class="o" style="stroke-width:.9"/>`;
  const zig=(x1,x2,step,yc,yr)=>{const pts=[];for(let x=x1;x<=x2;x+=step)pts.push(`${x},${((x-120)/step)%2?yr:yc}`);return pts};
  const F={
  rule:()=>svg('Steel rule',R(30,92,360,40,'st')+`<path d="${Array.from({length:31},(_,i)=>`M${45+i*10} 92v${i%10?(i%5?7:11):16}`).join('')}" class="o" style="stroke-width:.9"/>`+
    [0,1,2,3].map(i=>T2(45+i*100,122,i*10,'middle',10,600)).join('')+C(372,112,6,'air')+
    L(46,100,60,40,'Zero end (datum face)')+L(150,98,170,66,'Graduations: 1 mm and 0.5 mm')+L(372,112,340,200,'Hang hole')+L(120,128,140,175,'Numbers every 10 mm (cm)')),
  digital:()=>svg('Digital caliper',R(40,92,350,22,'st')+R(40,114,14,80,'st')+R(40,64,14,28,'st')+R(124,70,104,50,'br')+R(124,120,14,74,'br')+R(124,56,14,14,'br')+
    R(134,78,64,24,'wh')+T2(166,96,'25.40','middle',15,600)+C(212,82,5,'dk')+C(212,104,5,'dk')+R(390,100,24,4,'dk')+C(176,112,6,'dk')+
    R(54,140,70,40,'sky')+T2(89,163,'Part','middle',11,600)+
    L(166,80,190,34,'LCD display (0.01 mm)')+L(212,82,262,52,'ON/OFF and ZERO')+L(176,112,250,150,'Thumb roller')+L(402,102,396,72,'Depth rod')+L(47,185,53,218,'Fixed jaw')+L(131,175,150,214,'Sliding jaw')),
  insmic:()=>svg('Inside micrometer in a bore',R(30,40,40,150,'dk')+R(350,40,40,150,'dk')+R(70,104,12,12,'st')+R(82,106,118,8,'st')+R(200,98,66,24,'st')+
    `<path d="${Array.from({length:9},(_,i)=>`M${206+i*7} 98v${i%2?4:7}`).join('')}" class="o" style="stroke-width:.9"/>`+R(266,94,54,32,'br')+`<path d="${Array.from({length:7},(_,i)=>`M${272+i*7} 94v32`).join('')}" class="o thin"/>`+R(320,104,30,12,'st')+
    A(150,160,72,160)+A(270,160,348,160)+T2(210,164,'Bore size','middle',11,600)+
    L(50,60,90,30,'Bore wall')+L(140,110,150,140,'Extension rod')+L(230,100,230,70,'Sleeve (mm)')+L(293,124,293,200,'Thimble (0.01 mm)')+L(76,110,120,200,'Contact point')),
  depth:()=>svg('Depth micrometer on a slot',R(40,120,340,90,'sky')+R(180,120,60,62,'air')+Pa('M180 120V182H240V120','')+R(110,106,200,14,'st')+R(200,40,20,66,'st')+
    `<path d="${Array.from({length:8},(_,i)=>`M200 ${50+i*7}h${i%2?4:7}`).join('')}" class="o" style="stroke-width:.9"/>`+R(195,16,30,24,'br')+R(206,120,8,62,'dk')+
    A(270,130,270,180)+A(270,170,270,124)+T2(278,158,'Depth','start',11,600)+
    L(296,113,318,98,'Base')+L(210,170,150,198,'Rod touches the bottom')+L(220,28,260,26,'Thimble')+L(214,70,262,62,'Sleeve (reads in reverse)')),
  height:()=>svg('Vernier height gauge on a surface plate',R(20,200,380,14,'dk')+R(56,180,90,20,'dk')+R(92,24,18,156,'st')+
    `<path d="${Array.from({length:15},(_,i)=>`M92 ${34+i*10}h${i%5?5:9}`).join('')}" class="o" style="stroke-width:.9"/>`+R(80,92,42,40,'br')+R(80,140,42,14,'br')+R(122,104,118,8,'st')+P('240,104 262,108 240,112')+R(250,112,100,88,'sky')+
    L(101,40,150,30,'Beam with main scale')+L(116,100,170,70,'Slider with vernier (0.02 mm)')+L(200,108,232,86,'Scriber')+L(110,147,150,150,'Fine adjust')+L(120,190,150,178,'Heavy base')+L(300,207,330,222,'Surface plate')+L(320,160,370,140,'Part')),
  dti:()=>svg('Dial test indicator (lever type)',C(170,86,44,'dk')+C(170,86,37,'air')+ticks(170,86,30,36,-90,270,50)+Pa('M170 86L188 62','nd')+C(170,86,4,'dk')+R(212,80,90,14,'st')+R(302,60,14,60,'dk')+
    R(110,108,40,14,'st')+P(rot(112,116,62,4,130))+C(72,163,5,'red')+R(40,168,220,40,'sky')+
    L(205,70,250,40,'Dial (0.01 or 0.002 mm)')+L(93,139,130,150,'Lever stylus')+L(72,163,60,140,'Ball tip')+L(260,87,280,140,'Dovetail to holder')+L(200,190,290,190,'Part')),
  bore:()=>svg('Dial bore gauge in a bore',C(208,40,26,'dk')+C(208,40,21,'air')+ticks(208,40,16,20,-90,270,40)+Pa('M208 40L218 27','nd')+R(200,66,16,94,'dk')+
    R(110,140,40,70,'dk')+R(266,140,40,70,'dk')+R(166,160,84,22,'st')+R(150,165,16,12,'st')+R(250,165,16,12,'br')+
    RA(208,170,70,-155,-125)+
    L(230,40,290,30,'Dial indicator')+L(208,110,260,100,'Handle')+L(158,171,150,215,'Fixed anvil')+L(258,171,316,130,'Moving plunger')+L(290,200,320,212,'Bore wall')),
  feeler:()=>{const ang=[-30,-24,-18,-12,-6,0],th=['1.00','0.50','0.30','0.20','0.10','0.05'];
    return svg('Feeler gauge set',ang.map((a,i)=>P(rot(90,150,235,22,a),i%2?'st':'wh')+`<text x="0" y="0" transform="translate(${(90+Math.cos(a*Math.PI/180)*205).toFixed(1)} ${(154+Math.sin(a*Math.PI/180)*205).toFixed(1)}) rotate(${a})" text-anchor="middle" style="font-size:10px;font-weight:600">${th[i]}</text>`).join('')+
      R(50,132,80,36,'dk')+C(90,150,6,'br')+
      L(239,134,250,195,'Leaves, thickness in mm')+L(90,150,80,200,'Pivot screw')+L(115,140,150,205,'Case'))},
  pitch:()=>{const top=zig(60,360,10,140,150),leaf=zig(120,320,10,140,150);
    return svg('Thread pitch gauge on a bolt',R(132,84,190,10,'st')+R(126,90,196,8,'wh')+P(top.concat(['360,200','60,200']).join(' '),'st')+P(['120,96','320,96'].concat(leaf.reverse()).join(' '),'br')+
      T2(220,124,'1.5','middle',14,600)+
      L(140,104,150,40,'Leaf with thread form')+L(236,118,270,64,'Pitch in mm')+L(330,180,300,218,'Bolt thread')+L(200,145,180,218,'Teeth must sit fully'))},
  radius:()=>svg('Radius gauge leaves',C(105,170,30,'sky')+Pa('M65 60H145V170H135A30 30 0 0 0 75 170H65Z','br')+T2(105,110,'R6','middle',13,600)+
    Pa('M230 80H270V145A25 25 0 0 0 295 170H390V200H230Z','sky')+Pa('M312.7 162.7L390.5 84.9L355.1 49.5L277.3 127.3A25 25 0 0 0 312.7 162.7Z','st')+`<text transform="translate(338 102) rotate(-45)" text-anchor="middle" style="font-size:13px;font-weight:600">R5</text>`+
    L(140,70,170,40,'Concave leaf')+L(120,195,140,222,'Round bar')+L(360,62,330,30,'Convex leaf')+L(300,190,320,222,'Inside fillet')),
  slip:()=>svg('Slip gauges wrung into a stack',Iso(80,140,100,50,26)+Iso(80,115,100,25,26)+Iso(80,103,100,12,26)+Iso(80,95,100,8,26)+
    T2(130,170,'40','middle',12,600)+T2(130,132,'20','middle',11,600)+T2(130,113,'1.5','middle',9,600)+
    R(250,120,150,70,'dk')+[0,1,2,3,4,5,6].map(i=>R(260+i*19,130,13,i%3?24:40,'st')).join('')+R(252,172,146,12,'st')+
    T2(130,212,'40 + 20 + 1.5 + 1.005 = 62.505 mm','middle',11,600)+
    L(170,99,220,70,'Top block 1.005')+L(85,125,100,40,'Blocks wrung together')+L(390,125,380,100,'Box set M87 / M112')),
  plate:()=>svg('Surface plate with a part and dial stand',R(92,150,16,60,'dk')+R(292,150,16,60,'dk')+R(70,196,260,10,'dk')+Iso(70,120,260,30,30,'dk')+
    R(120,90,70,30,'sky')+R(230,106,50,14,'dk')+R(250,40,8,66,'st')+R(214,40,44,8,'st')+Dial(210,100)+
    L(200,145,200,222,'Granite or cast iron plate')+L(150,100,120,60,'Part')+L(254,60,300,44,'Dial on a stand')+L(300,180,340,200,'Stand')),
  straight:()=>svg('Straight edge on a surface',Pa('M40 210V132Q210 150 380 132V210Z','sky')+R(50,104,320,28,'st')+P('50,104 70,96 350,96 370,104')+
    `<path d="M120 132V140M160 132V142M200 132V143M240 132V143M280 132V141" style="stroke:#ffd54a;stroke-width:3"/>`+P(rot(210,140,90,3,8,0),'br')+
    L(330,112,300,70,'Straight edge')+L(160,139,170,185,'Light gap shows the error')+L(296,151,310,175,'Feeler leaf')+L(60,190,70,222,'Surface under test')),
  square:()=>svg('Try square on a part',R(40,40,30,150,'dk')+R(70,40,220,16,'st')+C(55,90,4,'br')+C(55,140,4,'br')+R(70,56,140,134,'sky')+
    RA(70,56,34,90,0)+T2(100,96,'90°','middle',12,600)+
    L(55,170,100,215,'Stock on the reference face')+L(240,48,300,80,'Blade')+L(160,140,250,150,'Part')+L(210,60,280,110,'Look for a light gap')),
  bevel:()=>{const b=rot(220,140,320,14,-30,-160);
    return svg('Universal bevel protractor',R(100,150,220,22,'dk')+C(220,140,46,'st')+C(220,140,36,'air')+ticks(220,140,28,36,-180,0,18,3)+P(b,'st')+C(220,140,6,'dk')+R(184,104,60,10,'br')+
      RA(220,140,60,0,-30)+T2(292,128,'θ','middle',13,600)+
      L(130,161,100,200,'Stock')+L(330,77,360,40,'Blade')+L(194,125,150,110,'Main scale (degrees)')+L(200,109,160,80,'Vernier (5 minutes)')+L(220,140,180,212,'Lock nut'))},
  sine:()=>{const p1=[110,188],p2=[320,133],dx=p2[0]-p1[0],dy=p2[1]-p1[1],l=Math.hypot(dx,dy),ux=dx/l,uy=dy/l,nx=uy,ny=-ux,
      pt=(b,s,t)=>`${(b[0]+ux*s+nx*t).toFixed(1)},${(b[1]+uy*s+ny*t).toFixed(1)}`;
    return svg('Sine bar set to an angle',R(20,195,380,15,'dk')+R(300,140,40,55,'br')+Ln(300,158,340,158)+Ln(300,176,340,176)+
      P([pt(p1,-26,7),pt(p2,26,7),pt(p2,26,24),pt(p1,-26,24)].join(' '))+C(p1[0],p1[1],7,'dk')+C(p2[0],p2[1],7,'dk')+P([pt(p1,90,24),pt(p1,160,24),pt(p1,160,48),pt(p1,90,48)].join(' '),'sky')+
      Ln(40,188,180,188,'thin')+T2(150,184,'θ','middle',13,600)+
      L(210,148,190,110,'Sine bar (L = 100 or 200 mm)')+L(110,188,70,160,'Roller')+L(320,190,330,222,'Slip gauges')+L(150,203,170,222,'Surface plate')+T2(330,40,'sin θ = h ÷ L','middle',12,600))},
  rough:()=>svg('Surface roughness tester',R(30,160,370,50,'sky')+Pa('M30 160'+Array.from({length:37},(_,i)=>`L${40+i*10} ${i%2?156:162}`).join(''),'')+R(50,84,140,66,'st')+R(66,94,84,30,'wh')+T2(108,114,'Ra 0.8 µm','middle',12,600)+C(170,104,5,'dk')+C(170,124,5,'dk')+
    R(190,112,60,14,'dk')+R(250,116,80,8,'st')+Ln(326,124,328,156)+A(320,90,260,90)+
    L(108,100,120,40,'Ra display')+L(220,116,220,60,'Drive unit')+L(290,120,300,60,'Pickup')+L(327,152,290,195,'Diamond stylus')+T2(290,84,'Traverse','middle',10,600)),
  tacho:()=>svg('Laser tachometer reading a shaft',R(50,70,120,70,'dk')+R(64,82,76,30,'wh')+T2(102,102,'1450 rpm','middle',12,600)+R(86,140,40,60,'dk')+
    `<path d="M170 100L322 92" style="stroke:#e0453a;stroke-width:2;stroke-dasharray:6 4"/>`+C(330,100,48,'st')+C(330,100,14,'dk')+R(320,86,12,10,'yel')+RA(330,100,62,-60,20)+
    L(102,108,150,160,'Reading in rpm')+L(240,96,230,60,'Laser beam')+L(326,91,300,30,'Reflective tape')+L(350,130,300,205,'Rotating shaft')+L(106,180,60,212,'Handle')),
  irtemp:()=>svg('Infrared thermometer on a hot surface',P('60,80 200,80 210,92 210,112 120,112 108,176 78,176 90,112 60,112','dk')+R(70,88,60,18,'wh')+T2(100,101,'215 °C','middle',11,600)+P('110,112 118,112 114,132 108,128','br')+
    P('210,94 340,62 340,148 210,110','gas')+R(340,50,40,110,'hot')+
    L(100,90,80,50,'Display')+L(210,100,240,40,'Lens')+L(280,110,250,190,'Spot grows with distance (D:S ratio)')+L(360,120,330,205,'Hot surface')+L(114,124,50,150,'Trigger')),
  pressure:()=>{const n=10;
    return svg('Bourdon tube pressure gauge',C(170,100,72,'dk')+C(170,100,63,'wh')+ticks(170,100,52,60,135,405,50)+
      Array.from({length:n+1},(_,i)=>{const a=(135+27*i)*Math.PI/180;return T2((170+42*Math.cos(a)).toFixed(1),(104+42*Math.sin(a)).toFixed(1),i,'middle',10,600)}).join('')+
      `<path d="M157 122.5A26 26 0 1 1 186.7 119.9" style="fill:none;stroke:#9fb3c2;stroke-width:5;stroke-dasharray:6 4"/>`+Pa('M170 100L136 64','nd')+C(170,100,5,'dk')+T2(170,150,'bar','middle',11,600)+
      R(160,172,20,14,'br')+R(164,186,12,26,'st')+
      L(222,60,290,40,'Scale in bar')+L(150,79,110,30,'Needle')+L(186,120,270,150,'Bourdon tube inside')+L(170,180,230,190,'Hex for spanner')+L(170,205,120,214,'Thread to the pipe'))},
  torque:()=>svg('Click-type torque wrench',C(70,115,22,'st')+R(63,108,14,14,'dk')+R(90,105,240,20,'st')+`<path d="${Array.from({length:11},(_,i)=>`M${250+i*7} 105v${i%5?5:9}`).join('')}" class="o" style="stroke-width:.9"/>`+
    R(330,101,64,28,'dk')+R(394,106,14,18,'br')+RA(70,115,36,200,320)+
    L(70,115,90,170,'Square drive')+L(70,96,90,40,'Ratchet head')+L(270,110,250,60,'Scale in N·m')+L(360,128,330,180,'Handle: turn to set')+L(401,116,380,70,'Lock')+T2(210,212,'It clicks when the set torque is reached','middle',11,600)),
  scale:()=>svg('Platform scale with load cell',R(150,64,80,46,'sky')+A(190,20,190,60)+R(80,110,220,16,'st')+R(140,126,100,22,'br')+R(150,132,16,10,'wh')+R(210,132,16,10,'wh')+R(70,148,240,40,'dk')+
    Pa('M310 160C330 160 340 150 340 140','')+R(312,96,96,44,'wh')+T2(360,123,'12.50 kg','middle',13,600)+
    L(110,118,80,90,'Platform')+L(158,137,110,206,'Strain gauges')+L(230,137,260,206,'Load cell')+L(360,100,350,60,'Display with TARE')+L(290,175,330,206,'Base'))
  };
  const G=['Length and depth','Comparators','Fixed gauges','Reference, angle and surface','Workshop and machine checks'];
  const I=[
  {id:'rule',g:0,n:'Steel rule',f:F.rule,what:'Quick lengths and marking out where 0.5 mm is close enough.',range:'150, 300, 600 and 1000 mm',lc:'0.5 mm',use:'Put the zero end against a firm face, or measure from the 10 mm mark if the end is worn. Look straight down at the mark.',tip:'Looking at the scale from an angle (parallax) adds error.'},
  {id:'caliper',g:0,n:'Vernier caliper',f:()=>FIG.caliper(),what:'Outside, inside, step and depth sizes with one tool.',range:'0 to 150, 200 or 300 mm',lc:'0.02 mm (also 0.05 mm)',use:'Reading = main scale reading + (matching vernier line × least count). Close the jaws first and check the zero.',tip:'Measure near the root of the jaws, not at the tips, and do not force the slider.'},
  {id:'digital',g:0,n:'Digital caliper',f:F.digital,what:'The same jobs as a vernier caliper, read straight from a display.',range:'0 to 150, 200 or 300 mm',lc:'0.01 mm resolution',use:'Clean the jaws, close them, press ZERO, then measure. Switch mm or inch as needed.',tip:'A resolution of 0.01 mm is not an accuracy of 0.01 mm. A weak battery gives jumpy readings.'},
  {id:'micro',g:0,n:'Outside micrometer',f:()=>FIG.micro(),what:'Precise outside diameters and thicknesses.',range:'0 to 25 mm, then 25 to 50 mm and so on in 25 mm steps',lc:'0.01 mm (0.5 mm pitch ÷ 50 thimble lines). Vernier type 0.001 mm.',use:'Reading = sleeve reading + (thimble line × 0.01 mm). Close with the ratchet so the pressure is the same every time.',tip:'Check the zero with the setting standard and hold it by the frame pad, as hand heat makes it grow.'},
  {id:'insmic',g:0,n:'Inside micrometer',f:F.insmic,what:'Large bores and the distance between two inside faces.',range:'Tubular type from about 50 mm upward with extension rods. Caliper type 5 to 30 mm.',lc:'0.01 mm',use:'Hold one end still and swing the other across the bore to find the largest reading, then rock it along the axis to find the smallest.',tip:'Add up the rod length and the head reading carefully, and check the setting with a ring gauge or micrometer.'},
  {id:'depth',g:0,n:'Depth gauge / depth micrometer',f:F.depth,what:'Depths of holes, slots, steps and recesses.',range:'0 to 25 mm per rod, with rods to 150 or 300 mm',lc:'Depth micrometer 0.01 mm. Vernier depth gauge 0.02 mm.',use:'Press the base flat on the top face and lower the rod until it just touches the bottom. Use the ratchet.',tip:'The depth micrometer sleeve reads in reverse, so the numbers grow as the rod goes down.'},
  {id:'height',g:0,n:'Vernier height gauge',f:F.height,what:'Heights from a surface plate, and scribing layout lines.',range:'0 to 300, 600 or 1000 mm',lc:'0.02 mm vernier, 0.01 mm digital',use:'Set the zero on the surface plate, raise the scriber to the size, lock, then scribe or measure.',tip:'Keep the base and the plate clean, and slide the gauge on the plate, never lift and drop it.'},
  {id:'dial',g:1,n:'Dial indicator',f:()=>FIG.dial(),what:'Small movements: runout, flatness, height differences and machine alignment.',range:'Plunger travel usually 10 mm',lc:'0.01 mm per mark (also 0.001 mm)',use:'Fix it on a magnetic stand, preload the plunger a little, turn the bezel to zero, then move the part.',tip:'Keep the plunger square to the surface, or the reading is wrong.'},
  {id:'dti',g:1,n:'Dial test indicator',f:F.dti,what:'Runout and alignment in tight places, such as centring a part in a lathe chuck.',range:'About ±0.4 mm',lc:'0.01 or 0.002 mm',use:'Set the lever nearly parallel to the surface, touch on, zero the dial and turn the part slowly.',tip:'A steep lever angle reads low (cosine error). Use it to compare, not to measure size.'},
  {id:'bore',g:1,n:'Dial bore gauge',f:F.bore,what:'Bore diameter, taper and ovality, compared with a set size.',range:'Sets such as 18 to 35, 35 to 60 and 50 to 160 mm',lc:'0.01 or 0.001 mm',use:'Set zero in a ring gauge or on a micrometer, put it in the bore and rock it gently. The smallest reading is the true diameter.',tip:'Check at the top, middle and bottom of the bore, in two directions, to find taper and ovality.'},
  {id:'feeler',g:2,n:'Feeler gauge',f:F.feeler,what:'Small gaps such as valve clearance, tool setting and fit-up gaps.',range:'Leaves from about 0.03 to 1.00 mm',lc:'Fixed sizes, combine leaves for other values',use:'Slide the leaf into the gap. The right size goes in with a slight drag.',tip:'Do not force or bend the leaves, and wipe them with a little oil to stop rust.'},
  {id:'pitch',g:2,n:'Thread pitch gauge',f:F.pitch,what:'Which pitch a thread has, metric or inch.',range:'Metric 0.25 to 6 mm pitch. 55° and 60° sets.',lc:'Fixed sizes',use:'Try leaves along the thread until one sits in the full length with no light between the teeth.',tip:'Check over several threads, because close pitches like 1.25 and 1.5 look the same on one tooth.'},
  {id:'radius',g:2,n:'Radius gauge',f:F.radius,what:'Fillets and rounded edges, inside and outside.',range:'Sets of 1 to 7 mm, 7.5 to 15 mm and 15.5 to 25 mm',lc:'Fixed sizes',use:'Use a concave leaf on outside rounds and a convex leaf in inside fillets. Hold it square and look for light.',tip:'Hold the part against a light background so small gaps show.'},
  {id:'slip',g:2,n:'Slip gauges (gauge blocks)',f:F.slip,what:'Exact reference lengths for setting and calibrating other instruments.',range:'Sets such as M87 and M112, grades 00, 0, 1 and 2',lc:'Sizes down to 0.001 mm steps',use:'Build the size from the fewest blocks, starting with the smallest decimal, and wring them together.',tip:'Handle them with gloves or tweezers, clean them, and oil them before putting them away.'},
  {id:'gauge',g:2,n:'Plug and ring gauges (go / no-go)',f:()=>FIG.gauge(),what:'Whether a hole or shaft is inside its tolerance, without reading a number.',range:'One gauge for each size and tolerance',lc:'None, the result is pass or fail',use:'The GO end must enter, the NO GO end must not. Ring gauges do the same for shafts.',tip:'GO ends wear with use, so check gauges on a schedule.'},
  {id:'plate',g:3,n:'Surface plate',f:F.plate,what:'A flat reference surface for marking out and inspection.',range:'Common sizes from 300 × 300 mm up to 2000 × 1000 mm',lc:'Not a measuring tool, flatness grades 00, 0, 1 and 2',use:'Rest the part and the height gauge or dial stand on it, and measure from it as the datum.',tip:'Keep it covered, use the whole area evenly, and never hammer on it.'},
  {id:'straight',g:3,n:'Straight edge',f:F.straight,what:'Straightness and flatness of beds, slideways and faces.',range:'Lengths from about 100 mm to 2 m',lc:'Measure the gap with a feeler gauge',use:'Lay the edge on the surface and look for light underneath, then size the gap with a feeler leaf.',tip:'Support a long straight edge at its two marked points so it does not sag.'},
  {id:'square',g:3,n:'Try square',f:F.square,what:'Whether two faces are at 90°.',range:'Blades from about 75 to 300 mm',lc:'A light gap shows the error',use:'Hold the stock firmly on the reference face, slide the blade down onto the other face and look for light.',tip:'Check the square itself now and then by drawing a line, flipping it over and drawing again.'},
  {id:'bevel',g:3,n:'Bevel protractor',f:F.bevel,what:'Any angle between two faces.',range:'0° to 360° (four quadrants of 90°)',lc:'5 minutes (0° 5′)',use:'Set the stock on one face, swing the blade onto the other, lock it and read degrees plus the vernier minutes.',tip:'Note which quadrant you are in, or you may read 180° minus the angle.'},
  {id:'sine',g:3,n:'Sine bar',f:F.sine,what:'Setting or checking an exact angle with slip gauges.',range:'Roller centres of 100 or 200 mm',lc:'Set by the slip gauge height',use:'Work out h = L × sin θ, build h with slip gauges under one roller, then check the part with a dial.',tip:'It is most accurate below about 45°, and the rollers and plate must be clean.'},
  {id:'rough',g:3,n:'Surface roughness tester',f:F.rough,what:'Surface finish as Ra and other values.',range:'Ra about 0.05 to 40 µm',lc:'0.01 µm',use:'Set the stylus across the lay of the machining marks, pick the cut-off (often 0.8 mm), and start the trace.',tip:'Check it on the reference specimen before use, and keep the stylus away from knocks.'},
  {id:'tacho',g:4,n:'Tachometer',f:F.tacho,what:'Speed of spindles, shafts, pulleys and motors in rpm.',range:'Laser types about 2.5 to 99,999 rpm',lc:'0.1 to 1 rpm',use:'Stick reflective tape on the shaft, aim the beam at it and hold steady until the reading settles. Contact types touch the shaft centre.',tip:'Keep hands and loose clothes clear of rotating parts.'},
  {id:'irtemp',g:4,n:'Infrared thermometer',f:F.irtemp,what:'Surface temperature without touching, such as moulds, bearings, motors and heaters.',range:'About −50 to 550 °C, more for pyrometers',lc:'0.1 °C display',use:'Get close enough that the spot is smaller than the target, set the emissivity and pull the trigger.',tip:'Shiny metal reads low. Put tape or paint on it, or set a lower emissivity.'},
  {id:'pressure',g:4,n:'Pressure gauge',f:F.pressure,what:'Air, oil and water pressure in pneumatic and hydraulic circuits.',range:'Pick a range so the working pressure sits in the middle of the dial',lc:'Depends on the dial, often 0.1 or 0.2 bar',use:'Fit it with the right thread and seal, read with your eye level with the needle.',tip:'Use a glycerine-filled gauge or a snubber where the pressure pulses, as on hydraulic pumps.'},
  {id:'torque',g:4,n:'Torque wrench',f:F.torque,what:'Tightening bolts to a set torque.',range:'Sizes such as 5 to 25, 20 to 100 and 40 to 200 N·m',lc:'Marks every 0.5 to 1 N·m on the scale',use:'Set the torque, pull smoothly on the handle at right angles until it clicks, then stop.',tip:'Wind it back to its lowest setting after use, and never use it to loosen bolts.'},
  {id:'scale',g:4,n:'Weighing scale and load cell',f:F.scale,what:'Mass of parts and material, and force or load in fixtures and tests.',range:'From grams up to many tonnes',lc:'Depends on the scale, such as 1 g or 10 g',use:'Place the scale level, press TARE with the empty container on it, then add the load in the centre.',tip:'Do not drop loads or go over the capacity, as the load cell can be damaged.'}
  ];
  const card=(m,k)=>`<div class="tool icard" data-g="${m.g}"><button type="button" class="ifig" data-ik="${k}" aria-label="Open the ${m.n} picture">${m.f()}</button><span class="tag">${G[m.g]}</span><h4>${m.n}</h4><p>${m.what}</p></div>`;
  const html=()=>'<h3 id="instruments">Instruments</h3><button type="button" class="instbtn" id="instBtn" aria-expanded="false" aria-controls="instGal">'+
    `<span class="ib-ic"><svg viewBox="0 0 80 48" aria-hidden="true"><rect x="4" y="16" width="72" height="7" rx="1" fill="#b9c6cf"/><rect x="4" y="23" width="5" height="20" fill="#b9c6cf"/><rect x="4" y="6" width="5" height="10" fill="#b9c6cf"/><rect x="26" y="12" width="20" height="14" rx="2" fill="#ffad5a"/><rect x="26" y="26" width="5" height="17" fill="#ffad5a"/><rect x="26" y="4" width="5" height="8" fill="#ffad5a"/><path d="M12 16v3M16 16v3M20 16v4M24 16v3M50 16v3M54 16v3M58 16v4M62 16v3M66 16v3M70 16v4" stroke="#14222e"/></svg></span><span><b>Instruments</b><small>${I.length} mechanical measuring instruments with pictures. Tap to open.</small></span><i aria-hidden="true">›</i></button>`+
    '<div id="instGal" hidden><p class="sub" style="margin-top:.8rem">Tap a picture to see it large, with the range, least count, how to use it and a tip.</p><div class="flow ichips" role="group" aria-label="Filter instruments"><button type="button" data-ig="all" aria-pressed="true">All</button>'+
    G.map((g,i)=>`<button type="button" data-ig="${i}" aria-pressed="false">${g}</button>`).join('')+'</div><div class="igrid">'+I.map(card).join('')+'</div></div>';
  let cur=-1,lastFocus=null;
  function box(){let b=document.getElementById('instLb');if(b)return b;
    document.body.insertAdjacentHTML('beforeend','<div id="instLb" class="ilb" role="dialog" aria-modal="true" aria-labelledby="ilbT" hidden><div class="ilbin"><div class="ilbbar"><button type="button" data-il="prev" aria-label="Previous instrument">‹ Prev</button><span class="ilbn"></span><button type="button" data-il="next" aria-label="Next instrument">Next ›</button><button type="button" data-il="close" class="ilbx" aria-label="Close">✕ Close</button></div><div class="ilbfig"></div><span class="tag ilbg"></span><h3 id="ilbT"></h3><p class="ilbw"></p><dl class="ilbd"></dl></div></div>');
    b=document.getElementById('instLb');
    b.addEventListener('click',e=>{const x=e.target.closest('[data-il]');if(x){const a=x.dataset.il;if(a==='close')close();else step(a==='next'?1:-1);return}if(e.target===b)close()});
    return b}
  function vis(){return [...document.querySelectorAll('#instGal .icard')].filter(c=>!c.hidden).map(c=>+c.querySelector('.ifig').dataset.ik)}
  function show(k){const b=box(),m=I[k];cur=k;const v=vis(),p=v.indexOf(k);
    b.querySelector('.ilbfig').innerHTML=m.f();b.querySelector('.ilbg').textContent=G[m.g];b.querySelector('#ilbT').textContent=m.n;b.querySelector('.ilbw').textContent=m.what;
    b.querySelector('.ilbn').textContent=(p+1)+' of '+v.length;
    b.querySelector('.ilbd').innerHTML=[['Range',m.range],['Least count',m.lc],['How to use it',m.use],['Tip',m.tip]].map(([t,d])=>`<dt>${t}</dt><dd>${d}</dd>`).join('');
    if(b.hidden){lastFocus=document.activeElement;b.hidden=false;b.querySelector('.ilbx').focus()}}
  function step(d){const v=vis();if(!v.length)return;let p=v.indexOf(cur);p=(p+d+v.length)%v.length;show(v[p])}
  function close(){const b=document.getElementById('instLb');if(!b||b.hidden)return;b.hidden=true;cur=-1;if(lastFocus&&lastFocus.isConnected)lastFocus.focus()}
  function isOpen(){const b=document.getElementById('instLb');return !!(b&&!b.hidden)}
  function wire(root){root.addEventListener('click',e=>{
      const t=e.target.closest('#instBtn');if(t){const g=document.getElementById('instGal'),o=g.hidden;g.hidden=!o;t.setAttribute('aria-expanded',o);if(o)g.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});return}
      const c=e.target.closest('[data-ig]');if(c){const v=c.dataset.ig;c.parentNode.querySelectorAll('[data-ig]').forEach(x=>x.setAttribute('aria-pressed',x===c));
        document.querySelectorAll('#instGal .icard').forEach(x=>x.hidden=!(v==='all'||x.dataset.g===v));return}
      const f=e.target.closest('.ifig');if(f)show(+f.dataset.ik)});
    addEventListener('keydown',e=>{if(!isOpen())return;
      if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();close()}
      else if(e.key==='ArrowRight'){e.stopImmediatePropagation();step(1)}else if(e.key==='ArrowLeft'){e.stopImmediatePropagation();step(-1)}
      else if(e.key==='Tab'){const f=[...document.querySelectorAll('#instLb button')],a=f.indexOf(document.activeElement);if(e.shiftKey&&a<=0){e.preventDefault();f[f.length-1].focus()}else if(!e.shiftKey&&a===f.length-1){e.preventDefault();f[0].focus()}}},true)}
  return {I,G,html,wire,show,close,isOpen};
})();
INST.wire($('dBody'));

const SLIDES=[
{name:'Design',desc:'Design process, machine families, machine concepts and elements.',html:()=>page('Design','How a machine idea becomes a design a shop can build: the process, the families of machines, and the parts they are made from.',
 '<h3>Design process</h3>'+wide(FIG.flowdesign(),'The seven stages of mechanical design. A failed check sends the design back to the model.')+
 steps([['Define the requirement','Loads, size limits, material, quantity, cost target and how the part will be made.'],['Sketch the profile','Draw on a plane, add dimensions and relations until the sketch is fully defined.'],['Build features','Extrude, revolve, cut, hole, fillet, shell and pattern. Keep the feature tree short and name the features.'],['Assemble','Mate the parts, then check interference, motion and clearances.'],['Check with simulation','Run static stress and deflection checks and confirm the factor of safety before anything is made.'],['Detail the drawing','Views, dimensions, tolerances, GD&amp;T, material, surface finish and title block.'],['Release for manufacturing','Export STEP, DXF or STL plus the PDF drawing. CAM programmers work from the model.']])+
 wide(FIG.sk2solid(),'How a CAD model grows: sketch, extrude, add fillets, then pattern the features.')+
 art('d-drawing',FIG.drawing(),'A detail drawing sheet for a flange.','Drawing','Detail drawing','The drawing is the contract between the designer and the shop. It must say everything needed to make and check the part.',[['What goes on the sheet','ul',['Views: front, top and side views, plus sections for hidden features.','Dimensions: size, location and tolerance of every feature, shown once.','Notes: material, heat treatment, surface finish and general tolerances.','Title block: part name, number, material, scale, units and revision.']],['Tips','ul',['Pick datum surfaces from how the part is made and measured.','Use a section view instead of many hidden lines.','Show the projection symbol (first angle or third angle).']]])+
 '<h3>Types of machines</h3><p class="sub">Machines fall into six families. Each family is built from the same machine elements shown further down.</p>'+wide(FIG.tree(),'Six families of machines with common examples.')+
 cards([['Prime movers','Change energy into motion: engines, turbines and electric motors.'],['Power transmission','Carry motion and torque: gears, belts, chains, clutches and brakes.'],['Machine tools','Shape metal by cutting: lathes, milling machines, drills and grinders.'],['Material handling','Move loads: cranes, hoists, conveyors and forklifts.'],['Fluid machines','Move or use fluids: pumps, compressors and hydraulic presses.'],['Forming and automation','Shape or assemble parts: presses, moulding machines and robots.']])+
 '<h3>Machine concepts</h3><p class="sub">Eight complete machines with a labelled concept image, how each works, its main parts and what to check when designing it. Tap an image to watch the machine work.</p>'+jump(MACH.map(m=>['m-'+m.id,m.t]))+MACH.map(m=>mkA(m,'m-')).join('')+
 '<h3>Machine elements and mechanisms</h3><p class="sub">The building blocks inside every machine.</p>'+jump(ELEM.map(m=>['e-'+m.id,m.t]))+ELEM.map(m=>mk(m,'e-')).join('')+
 '<h3>Design for manufacturing</h3>'+cards([['Castings','Use draft angles and keep wall thickness even. Add generous fillets at corners.'],['Machined parts','Use inside radii that match standard cutters and avoid deep, narrow pockets.'],['Sheet metal','Keep bend radius near the thickness and holes away from bend lines.'],['Tolerances','Tighten only where function needs it. Every extra decimal place adds cost.']]))},
{name:'Manufacturing',desc:'How raw metal becomes a finished part, process by process, and the instruments that measure it.',html:()=>page('Manufacturing','The complete route from raw material to finished part. Each process has a labelled diagram, the steps, typical parts and key points. Tap a process image to watch it work. Open Instruments to see the measuring instruments used in the shop.',
 INST.html()+'<h3>Process map</h3><div class="flow"><span>Raw material</span><i>›</i><span>Primary shaping</span><i>›</i><span>Machining</span><i>›</i><span>Joining</span><i>›</i><span>Heat treatment</span><i>›</i><span>Finishing</span><i>›</i><span>Inspection</span><i>›</i><span>Assembly</span></div>'+
 '<p class="lead" style="margin:.2rem 0 .6rem">Jump to a process:</p><div class="flow">'+PROC.map(p=>`<button data-go="p-${p.id}">${p.n}</button>`).join('')+'</div>'+
 '<h3>Example route: a stepped shaft</h3><div class="flow"><span>Bar stock</span><i>›</i><span>Turning</span><i>›</i><span>Milling a keyway</span><i>›</i><span>Drilling a cross hole</span><i>›</i><span>Heat treatment</span><i>›</i><span>Grinding</span><i>›</i><span>Inspection</span></div>'+
 PROC.map(p=>`<article class="proc" id="p-${p.id}"><div class="fig${MANIM[p.id]?' anim':''}" data-anim="${p.id}">${MANIM[p.id]?`<button type="button" class="playb" aria-label="Play the ${p.n} working animation">&#9654; See it work</button>`:''}${FIG[p.id]()}<small>${p.cap}</small></div><div><span class="tag">${p.g}</span><h3>${p.n}</h3><p>${p.sum}</p><h5>How it works</h5><ol>${li(p.steps)}</ol><h5>Typical parts</h5><p>${p.parts}</p><h5>Key points</h5><ul>${li(p.keys)}</ul></div></article>`).join(''))},
{name:'Quality',desc:'Measure, inspect and prove the part is right.',html:()=>page('Quality','Inspection confirms the part matches the drawing before it ships. Each tool and test below has a labelled image. Tap an image to watch it work.',
 '<h3>Inspection flow</h3>'+wide(FIG.flowquality(),'Where inspection happens from material arrival to shipping.')+
 '<h3>Measuring tools</h3>'+jump(TOOLS.map(m=>['q-'+m.id,m.t]))+TOOLS.map(m=>mkA(m,'q-')).join('')+
 '<h3>Non-destructive testing and process control</h3>'+jump(NDT.map(m=>['q-'+m.id,m.t]))+
 NDT.map(m=>m.wide?`<article class="proc" id="q-${m.id}" style="grid-template-columns:1fr"><div class="fig anim" data-anim="${m.id}" style="max-width:760px"><button type="button" class="playb" aria-label="Play the ${m.t} working animation">&#9654; See it work</button>${FIG[m.id]()}<small>${m.cap}</small></div><div><span class="tag">${m.tag}</span><h3>${m.t}</h3><p>${m.sum}</p>${sec('How it works','ol',m.how)}${sec('Where it is used','p',m.uses)}${sec('Key points','ul',m.keys)}</div></article>`:mkA(m,'q-')).join('')+
 '<h3>Other tests</h3>'+cards([['Magnetic particle','Finds surface and near-surface cracks in magnetic steels.'],['Radiography','X-rays or gamma rays reveal internal voids and weld defects.'],['Roughness tester','A stylus traces the surface and reports Ra in µm.'],['Height gauge','Measures heights and scribes layout lines from a surface plate.']]))},
{name:'Calculation',html:()=>'<h3>Typical cutting speeds</h3><p class="sub">Starting values in m/min. Check the tool maker\'s data, then adjust for the machine, the coolant and the depth of cut.</p><table class="mat"><thead><tr><th>Material</th><th>HSS tool</th><th>Carbide tool</th></tr></thead><tbody><tr><td>Mild steel</td><td>25 to 35</td><td>150 to 250</td></tr><tr><td>Alloy steel (EN24)</td><td>15 to 25</td><td>100 to 180</td></tr><tr><td>Stainless steel 304</td><td>10 to 20</td><td>80 to 150</td></tr><tr><td>Grey cast iron</td><td>15 to 25</td><td>80 to 150</td></tr><tr><td>Aluminium</td><td>60 to 150</td><td>200 to 600</td></tr><tr><td>Brass</td><td>40 to 80</td><td>150 to 300</td></tr></tbody></table>'+
 '<h3>Typical feeds and sizing tips</h3>'+cards([['Turning feed','Roughing 0.2 to 0.4 mm/rev. Finishing 0.05 to 0.15 mm/rev.'],['Drilling feed','About 0.01 to 0.02 × the drill diameter, in mm/rev, for HSS drills in steel.'],['Milling feed per tooth','About 0.02 to 0.1 mm for small carbide end mills in steel. Bigger cutters take more.'],['Pneumatic cylinder size','Seal friction makes the real force lower than p × A. Choose a bore that needs only about 50 to 70% of its theoretical force to move the load.'],['Hydraulic speed and force','Pressure sets the force and pump flow sets the speed. The rod side has less area, so the cylinder retracts faster and pulls less.']])+
 '<h3>Formulas</h3>'+cards([['Cylinder force','F = p × A. With p in MPa and A in mm², F is in N. 1 MPa = 10 bar.'],['Cylinder speed','v = Q ÷ A. 1 L/min = 1,000,000 mm³ ÷ 60 s, so v (mm/s) = Q × 16,667 ÷ A.'],['Spindle speed','N = 1000 × V ÷ (π × D), with V in m/min and D in mm.'],['Feed rate','Turning and drilling: F = f × N. Milling: F = fz × z × N, in mm/min.'],['Gear ratio','Driven teeth ÷ driver teeth. Output speed = input speed ÷ ratio.'],['Torque','Output torque = input torque × ratio, before friction losses.'],['Stress','σ = F ÷ A, in MPa when force is in N and area in mm².'],['Spring stiffness','k = G × d⁴ ÷ (8 × D³ × Na), in N/mm when G is in MPa and d and D are in mm.'],['Material removal rate','Width of cut × depth of cut × feed rate, in mm³/min. Divide by 1000 for cm³/min.']])},
{name:'Notes',desc:'GD&T symbol by symbol, fits, threads, materials, roughness and safety.',html:()=>page('Notes','Short references to keep beside the machine or the CAD screen, each with an image.',
 jump([['n-gdt','GD&amp;T'],['g-list','GD&amp;T by symbol'],['n-fits','Limits and fits'],['n-thread','Threads'],['n-ssc','Materials'],['n-rough','Roughness'],['n-ortho','Drawing views']])+
 art('n-gdt',FIG.gdt(),'The common GD&amp;T symbols.','Drawings','GD&amp;T symbols','Geometric dimensioning and tolerancing says how far a feature may vary in form, orientation and location, measured from datums.',[['Groups','ul',['Form: straightness, flatness, circularity, cylindricity. No datum needed.','Orientation: perpendicularity, angularity, parallelism. A datum is needed.','Location: position, concentricity, symmetry.','Runout: circular and total runout about a datum axis.','Profile: profile of a line and of a surface.']],['Reading a feature control frame','ol',['First box: the symbol, for example position.','Second box: the tolerance value, with Ø if the zone is a cylinder.','Remaining boxes: the datums A, B and C in order of priority.']],['Tip','p','Use position with datums for holes. It gives a round tolerance zone, which is larger than the square zone made by plus and minus limits.']])+
 gdtNotes()+
 art('n-fits',FIG.fits(),'Tolerance zones of the hole and the shaft for three kinds of fit.','Tolerances','Limits and fits','A fit describes how tightly a shaft sits in a hole. The letter gives the position of the tolerance zone and the number gives its size.',[['Common fits','ul',['Clearance: H7/g6 sliding, H7/f7 running.','Transition: H7/k6 for locating parts.','Interference: H7/p6 press fit.']],['Example, Ø25 H7/g6','ul',['Hole: 25.000 to 25.021 mm.','Shaft: 24.980 to 24.993 mm.','Clearance: 0.007 to 0.041 mm.']],['Key points','ul',['In the hole-basis system the hole is H and the shaft letter changes. Holes are made with fixed tools such as reamers.','A smaller IT number means tighter tolerance and higher cost.','Check the values in a standard table for your size range.']]])+
 art('n-thread',FIG.thread(),'Parts of a metric external thread.','Fasteners','Metric threads','A metric thread is written M, the major diameter, then the pitch. For example M8 × 1.25.',[['Terms','ul',['Major diameter: the largest diameter, across the crests.','Minor diameter: the smallest diameter, at the roots.','Pitch: the distance from one crest to the next.','Thread angle: 60° between the flanks.']],['Key points','ul',['Coarse and fine: M8 × 1.25 is coarse; M8 × 1 is fine.','Tap drill is about the major diameter minus the pitch. M8 × 1.25 uses 6.8 mm.','Thread depth is about 0.61 × the pitch.','In steel, engage about 1 to 1.5 × the diameter.']]])+
 art('n-ssc',FIG.ssc(),'Stress-strain curve of a ductile steel.','Materials','Stress-strain and materials','The tensile test pulls a bar until it breaks. The curve shows how the metal behaves.',[['Reading the curve','ul',['Elastic region: the bar returns to its shape. The slope is Young\'s modulus E.','Yield strength: where permanent stretching starts. Designs stay below it.','Ultimate tensile strength (UTS): the highest stress reached.','Fracture: the bar breaks. Ductile metals neck first; brittle metals do not.']]])+
 `<table class="mat"><thead><tr><th>Material</th><th>E (GPa)</th><th>Yield (MPa)</th><th>Density (kg/m³)</th></tr></thead><tbody><tr><td>Mild steel</td><td>200</td><td>about 250</td><td>7850</td></tr><tr><td>Medium-carbon steel (EN8)</td><td>200</td><td>about 300 to 450</td><td>7850</td></tr><tr><td>Aluminium 6061-T6</td><td>69</td><td>about 275</td><td>2700</td></tr><tr><td>Stainless steel 304</td><td>193</td><td>about 215</td><td>8000</td></tr><tr><td>Grey cast iron</td><td>100 to 120</td><td>brittle (tensile 150 to 300)</td><td>7200</td></tr><tr><td>Brass</td><td>100</td><td>about 100 to 400</td><td>8500</td></tr></tbody></table><p class="note">Typical values. Check the supplier datasheet before designing.</p>`+
 art('n-rough',FIG.rough(),'Surface profile and the Ra symbol.','Surface','Surface roughness','Ra is the average distance of the surface profile from its mean line, in micrometres.',[['Typical Ra','ul',['Sand casting: 12.5 to 25 µm.','Turning and milling: 0.8 to 6.3 µm.','Grinding: 0.1 to 1.6 µm.']],['Key points','ul',['A lower Ra costs more.','Specify it only where function needs it, such as seals, bearings and sliding fits.']]])+
 art('n-ortho',FIG.ortho(),'The same part drawn in first-angle and third-angle projection.','Drawings','Drawing views','A drawing shows the part in views, each looking straight at one face. Two layouts are in use.',[['Layouts','ul',['Third angle: the top view sits above the front view. Used in the USA and Canada.','First angle: the top view sits below the front view. Used in India and Europe.','Always check the projection symbol in the title block.']],['Key points','ul',['Visible edges are solid lines and hidden edges are dashed.','Add a section view for internal features.']]])+
 '<h3>More references</h3>'+[['Hardness scales',['HRC for hardened steel.','HRB for softer metals.','HB (Brinell) for castings and forgings.','HV (Vickers) for thin sections and coatings.']],['Unit conversions',['1 in = 25.4 mm.','1 MPa = 1 N/mm².','1 kgf = 9.81 N.','1 hp = 0.746 kW.']],['Workshop safety',['Wear eye protection; tie back hair and remove loose clothing.','No gloves near rotating tools.','Keep guards in place and clamp the work securely.','Never leave the chuck key in the chuck.']]].map(([h,a])=>`<details><summary>${h}</summary><ul>${li(a)}</ul></details>`).join(''))},
{name:'CAD Tutorials',desc:'SolidWorks, AutoCAD and injection mould design, with labelled diagrams.',html:()=>page('CAD Tutorials','The three skills behind the channel: SolidWorks modelling, AutoCAD drafting and injection mould design. Full slide decks are on the Downloads page. Tap the mould and moulding defect images to watch them work.',
 '<h3>Learning path</h3>'+wide(FIG.cadpath(),'A sensible order for learning CAD, from the first sketch to toolpaths.')+
 jump([['c-sw','SolidWorks sketching'],['c-feat','Features'],['c-acad','AutoCAD'],['c-mould','Mould design'],['c-defects','Moulding defects']])+
 '<h3>SolidWorks</h3>'+
 art('c-sw',FIG.skcon(),'A sketch with relations and dimensions. Black lines are fully defined.','SolidWorks','Sketching in SolidWorks','Every part starts as a 2D sketch on a plane. A well-defined sketch rebuilds correctly when you change a dimension.',[['Steps','ol',['Start a new part and pick a plane: Front, Top or Right.','Open the Sketch tab and choose Line, Rectangle or Circle.','Draw the shape roughly, then add relations: horizontal, vertical, equal, concentric or midpoint.','Use Smart Dimension to give each size a value.','Check that the sketch is fully defined, then exit the sketch.']],['Useful tools','ul',['Trim Entities and Offset Entities clean up and copy outlines.','Mirror Entities makes symmetric shapes.','A centreline is needed for revolve profiles and mirroring.','Sketch Fillet rounds corners inside the sketch.']],['Key points','ul',['Add relations first and dimensions second.','Start the sketch at the origin so the part is easy to place later.','A fully defined sketch turns black. Blue lines can still move.']]])+
 art('c-feat',FIG.ftree(),'A feature tree. Each feature builds on the one above it.','SolidWorks','Features and the feature tree','Features are the building steps of a 3D model. The feature tree lists them in order, and the order matters.',[['Common features','ul',['Extruded Boss/Base adds material by pushing a sketch along a direction.','Extruded Cut removes material.','Revolved Boss/Base spins a profile about an axis, for shafts and pulleys.','Fillet and Chamfer finish the edges.','Shell hollows a part to a wall thickness.','Linear and Circular Pattern repeat a feature.']],['Key points','ul',['Rename important features so the tree can be read.','Add fillets last. Early fillets often fail when a sketch is edited.','Use patterns instead of copying features by hand.','Roll the tree back to edit an early feature, then roll forward.']]])+
 '<h3 id="c-acad" style="scroll-margin-top:4.5rem">AutoCAD</h3><p class="sub">2D drafting works in three stages. Draw the outline, modify it, then add dimensions.</p>'+wide(FIG.acad(),'The three stages of a 2D drawing in AutoCAD.')+
 cards([['LINE (L)','Draws straight segments. Turn on Ortho (F8) to keep them horizontal or vertical.'],['CIRCLE (C)','Draws a circle from its centre and a radius or diameter.'],['OFFSET (O)','Copies a line or shape at a set distance. Fast for walls and slots.'],['TRIM (TR)','Cuts lines back to a cutting edge.'],['FILLET (F)','Rounds a corner with a set radius.'],['DIMLINEAR (DLI)','Adds a horizontal or vertical dimension.']])+
 '<p class="sub" style="margin-top:1.2rem">A clean drawing workflow:</p>'+steps([['Set units and layers','Choose millimetres, then make layers for outline, centrelines, dimensions and text.'],['Draw at full size','Always draw 1:1. The scale is set when you plot.'],['Use object snaps','Turn on endpoint, midpoint, centre and intersection snaps (F3) to be exact.'],['Dimension and annotate','Add dimensions, tolerances and notes on their own layers.'],['Plot','Use a layout, set the scale on the viewport and plot to PDF.']])+
 '<h3>Injection mould design</h3>'+
 animW('mould','injection mould cycle',art('c-mould',FIG.mould(),'Cross-section of a two-plate injection mould. Tap it to watch one moulding cycle.','Mould design','How an injection mould works','Molten plastic is injected into a closed steel mould and cools. The mould then opens and ejector pins push the part out.',[['The cycle','ol',['The mould closes and the clamp holds it shut.','Plastic is injected through the sprue, runner and gate into the cavity.','Pressure is held while the plastic shrinks, and cooling water takes the heat away.','The moving half opens along the parting line.','Ejector pins push the part off the core.']],['Main parts','ul',['Cavity and core form the outside and inside of the part.','The sprue bush and gate feed the plastic.','Cooling channels keep the mould at an even temperature.','Ejector pins and the ejector plate push the part out.','Guide pins keep the two halves in line.']],['Key points','ul',['Add 1 to 2 degrees of draft on walls so the part releases.','Keep wall thickness even to avoid sink marks and warping.','Put the gate where the part fills well and where its mark is acceptable.']]]))+
 '<h3 id="c-defects" style="scroll-margin-top:4.5rem">Moulding defects</h3><p class="sub">The eight most common faults in moulded parts, what causes each one and how to fix it. Tap an image to watch the defect form.</p>'+jump(DEFECTS.map(d=>['c-'+d.id,d.t]))+
 DEFECTS.map(d=>animW(d.id,d.t+' defect',art('c-'+d.id,snapA(d.id,d.at),d.cap,'Moulding defect',d.t,d.sum,[['What it looks like','p',d.look],['Causes','ul',d.cause],['Fixes','ul',d.fix]]))).join('')+
 wide(FIG.flowmould(),'A typical order of work when designing a mould.')+
 '<h3>Common moulding defects</h3>'+cards([['Short shot','The cavity does not fill. Raise injection pressure or melt temperature, or enlarge the gate.'],['Flash','Thin extra plastic at the parting line. Check clamp force and how well the halves fit.'],['Sink marks','Dents over thick sections. Thin the section and hold the packing pressure longer.'],['Warpage','The part bends after ejection. Cool evenly and keep the walls uniform.'],['Weld lines','Lines where two flows meet. Raise the melt temperature or move the gate.'],['Burn marks','Dark spots from trapped air. Add vents.']])+
 '<p class="note">The full troubleshooting deck is on the Downloads slide.</p>'+
 '<h3>Practice projects</h3>'+cards([['1. L-bracket','Sketch, extrude, add two holes and a fillet. Then make the drawing.'],['2. Flange','Revolve a profile, cut a bolt-hole circle and add a pattern.'],['3. Shaft with keyway','Use a revolve, a keyway cut and a chamfer. Add a fit tolerance.'],['4. Simple vice','Model three parts, add mates and check the motion.'],['5. Moulded cap','Shell a cap, add draft and ribs, then split core and cavity.']]))},
{name:'Interview',desc:'Interview questions with model answers, by topic, with search and practice.',html:ivPage},
{name:'Downloads',desc:'Slide decks and PDFs from the channel. Free to download.',html:()=>page('Downloads','Slide decks and PDFs from the channel, grouped by topic. Tap Download to save a file.',DLHTML)},
{name:'Connect',desc:'Instagram, Facebook, sharing and installing this site as an app.',html:()=>page('Connect','Follow the channel, ask for a topic, and keep this website on your phone or computer.',
 '<h3>Follow</h3><div class="grid">'+
 '<div class="tool dl"><span class="tag">Instagram</span><h4>@cad_with_manufacturing</h4><p>Short posts on GD&amp;T, CAD and manufacturing.</p><div><a class="get" href="https://www.instagram.com/cad_with_manufacturing/" target="_blank" rel="noopener">Open Instagram</a></div></div>'+
 '<div class="tool dl"><span class="tag">Facebook</span><h4>CAD &amp; Manufacturing page</h4><p>The same lessons on Facebook, with the latest posts.</p><div><a class="get" href="https://www.facebook.com/share/1E3mvhk1dt/" target="_blank" rel="noopener">Open Facebook</a><a class="get alt" href="facebook-updates.html">Latest posts</a></div></div></div>'+
 '<h3>Ask for a topic</h3><p class="lead" style="margin-bottom:.8rem">The quickest way to reach the channel is a direct message on Instagram or Facebook. Tell us which CAD, GD&amp;T or manufacturing topic you want next.</p>'+
 '<button class="get" id="shareBtn" type="button">Share this website</button><span id="shareMsg" class="note"></span>'+
 '<h3>Install as an app</h3>'+cards([['Android (Chrome)','Open the menu, then tap Install app or Add to Home screen.'],['iPhone (Safari)','Tap the Share button, then Add to Home Screen.'],['Windows or Mac (Chrome or Edge)','Click the install icon at the right end of the address bar.']])+
 '<h3>About</h3><p class="note">Calculators and notes on this site are educational estimates. They are not certified design instructions. Check results against the standards and the drawing before making a part.</p>')}
];
const DLHTML="<h3>CAD tutorials</h3><p class=\"sub\">Step-by-step decks from the first sketch to advanced work.</p><div class=\"grid\"><div class=\"tool dl\"><span class=\"tag\">PPTX 97 KB</span><h4>SOLIDWORKS Beginner to Advanced</h4><p>A full SolidWorks course in slides: sketching, features, assemblies and drawings.</p><div><a class=\"get\" href=\"SOLIDWORKS_Beginner_to_Advanced_Tutorial.pptx\" download>Download PPTX</a></div></div><div class=\"tool dl\"><span class=\"tag\">PPTX 87 KB</span><h4>AutoCAD Beginner to Advanced</h4><p>AutoCAD 2D drafting from the first line to finished drawings.</p><div><a class=\"get\" href=\"AutoCAD_Beginner_to_Advanced_Tutorial.pptx\" download>Download PPTX</a></div></div><div class=\"tool dl\"><span class=\"tag\">PPTX 72 KB</span><h4>CAD, Mould Design and Manufacturing</h4><p>How CAD, mould design and manufacturing connect.</p><div><a class=\"get\" href=\"CAD_Mould_Design_Manufacturing_Engineering_Presentation.pptx\" download>Download PPTX</a></div></div></div><h3>Injection mould design</h3><p class=\"sub\">Mould parts, calculations, defects and the full tool design.</p><div class=\"grid\"><div class=\"tool dl\"><span class=\"tag\">PPTX 85 KB</span><h4>Complete Mould Manufacturing Process</h4><p>The route from mould design to a finished tool, with illustrations.</p><div><a class=\"get\" href=\"Complete_Mould_Manufacturing_Process_Illustrated.pptx\" download>Download PPTX</a></div></div><div class=\"tool dl\"><span class=\"tag\">PPTX 78 KB</span><h4>Injection Mould Design Calculations, A to Z</h4><p>A toolkit of the calculations used in mould design.</p><div><a class=\"get\" href=\"Injection_Mould_Design_Calculations_A_to_Z_Toolkit.pptx\" download>Download PPTX</a></div></div><div class=\"tool dl\"><span class=\"tag\">PPTX 73 KB</span><h4>Injection Mould Parts, Illustrated</h4><p>Each part of an injection mould explained with pictures.</p><div><a class=\"get\" href=\"Injection_Mould_Parts_Illustrated_Explanation.pptx\" download>Download PPTX</a></div></div><div class=\"tool dl\"><span class=\"tag\">PPTX 75 KB</span><h4>Injection Moulding Defects, Troubleshooting Guide</h4><p>Common moulding defects, their causes and fixes.</p><div><a class=\"get\" href=\"Injection_Moulding_Defects_Troubleshooting_Guide.pptx\" download>Download PPTX</a></div></div><div class=\"tool dl\"><span class=\"tag\">PDF 1.4 MB</span><h4>Injection Moulding Tool Design and Manufacturing</h4><p>A reference book on injection moulding tool design and manufacture.</p><div><a class=\"get\" href=\"Injection%20Moulding%20Tool%20Design%20Manufacturing.pdf\" download>Download PDF</a><a class=\"get alt\" href=\"Injection%20Moulding%20Tool%20Design%20Manufacturing.pdf\" target=\"_blank\" rel=\"noopener\">Open PDF</a></div></div></div><h3>Mechanical engineering</h3><p class=\"sub\">Calculations, measuring instruments, GD&amp;T and interview preparation.</p><div class=\"grid\"><div class=\"tool dl\"><span class=\"tag\">PPTX 121 KB</span><h4>Mechanical Engineering Calculations</h4><p>The main mechanical engineering calculations in one deck.</p><div><a class=\"get\" href=\"Mechanical_Engineering_Calculations_Complete_PPT.pptx\" download>Download PPTX</a></div></div><div class=\"tool dl\"><span class=\"tag\">PPTX 96 KB</span><h4>Measuring Instruments, Illustrated</h4><p>Measuring instruments with illustrated explanations.</p><div><a class=\"get\" href=\"Mechanical_Engineering_Measuring_Instruments_Complete_Illustrated_PPT.pptx\" download>Download PPTX</a></div></div><div class=\"tool dl\"><span class=\"tag\">PPTX 121 KB \u00b7 PDF 788 KB</span><h4>GD&amp;T, Complete Details</h4><p>Geometric dimensioning and tolerancing in slides and as a PDF.</p><div><a class=\"get\" href=\"GD_T_Complete_Details_Mechanical_Engineering.pptx\" download>Download PPTX</a><a class=\"get\" href=\"GD_T_Complete_Details_Mechanical_Engineering.pdf\" download>Download PDF</a><a class=\"get alt\" href=\"GD_T_Complete_Details_Mechanical_Engineering.pdf\" target=\"_blank\" rel=\"noopener\">Open PDF</a></div></div><div class=\"tool dl\"><span class=\"tag\">PPTX 91 KB</span><h4>Diploma Mechanical Engineer Interview Preparation</h4><p>Interview questions and answers for diploma mechanical engineers.</p><div><a class=\"get\" href=\"Diploma_Mechanical_Engineer_Interview_Preparation_Complete.pptx\" download>Download PPTX</a></div></div></div><p class=\"note\" style=\"margin-top:1.4rem\">Files open in PowerPoint, Google Slides or LibreOffice. On a phone, PDFs open in the browser.</p>";
