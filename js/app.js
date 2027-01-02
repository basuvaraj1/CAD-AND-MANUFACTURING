/* Pages, navigation, search, quiz, hire form and the 3D home page. */
(()=>{
const main=$('dBody'),esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])),plain=h=>{const d=document.createElement('div');d.innerHTML=h;return d.textContent};
const store={get(k){try{return JSON.parse(localStorage.getItem('cm-'+k))}catch(e){return null}},set(k,v){try{localStorage.setItem('cm-'+k,JSON.stringify(v))}catch(e){}}};
const copy=async t=>{try{await navigator.clipboard.writeText(t);return true}catch(e){return false}};
/* Search: same result for US and UK spelling, short forms and joined or hyphenated words (gcode, g-code, G code). */
const ALT=[['mold','mould'],['center','centre'],['color','colour'],['alumini?um','aluminium'],['fiber','fibre'],['micrometre','micrometer'],['gage|guage','gauge'],['toler[ea]nce','tolerance'],['feedrate','feed rate'],['v-belt','v belt'],['mrr\\b','removal rate'],['fos\\b','factor of safety'],['gdt\\b|gd and t\\b','gd&t']].map(([a,b])=>[new RegExp('\\b(?:'+a+')','g'),b]);
const norm=s=>ALT.reduce((t,[a,b])=>t.replace(a,b),s.toLowerCase());
const matcher=q=>{const n=norm(q.trim()),w=n.split(/\s+/),j=n.replace(/[^a-z0-9]/g,''),re=j.length>2&&new RegExp('\\b'+[...j].join('[^a-z0-9]*'));return k=>w.every(y=>k.includes(y))||!!re&&re.test(k)};
const old=n=>SLIDES.find(s=>s.name===n).html().replace('<h2>','<h1 tabindex="-1">').replace('</h2>','</h1>');
const wrap=(t,l,b,c)=>`${c||''}<h1 tabindex="-1">${t}</h1><p class="lead">${l}</p>${b}`;

/* ----- Simulations ----- */
const nameOf={mould:'Injection mould cycle',updown:'Climb (down) and conventional (up) milling'},SIMG=[['Machines',MACH.map(m=>(nameOf[m.id]=m.t,m.id))],['Manufacturing processes',[...PROC.map(p=>(nameOf[p.id]=p.n,p.id)),'updown']],['Measuring and testing',[...TOOLS,...NDT].map(m=>(nameOf[m.id]=m.t,m.id))],['Injection moulding',['mould',...DEFECTS.map(d=>(nameOf[d.id]=d.t,d.id))]]].map(([t,a])=>[t,a.filter(i=>MANIM[i])]);
const LIVE=CALCS.filter(c=>c.an),NSIM=SIMG.reduce((n,g)=>n+g[1].length,0)+LIVE.length,NIV=IVQ.reduce((n,t)=>n+t.q.length,0),NQ=QUIZ.reduce((n,t)=>n+t.q.length,0);
const simFig=id=>`<div class="fig anim" data-anim="${id}"><button type="button" class="playb" aria-label="Play the ${nameOf[id]} simulation">&#9654; Play</button>${snapA(id,MANIM[id].dur*.45)}</div>`;
const simCard=id=>`<article id="sim-${id}">${simFig(id)}<h3>${nameOf[id]}</h3></article>`;
const simPage=()=>wrap('Simulations','Tap a picture to watch the machine, process or defect work step by step. You can pause and replay each one.',
 SIMG.map(([t,a],i)=>`<h2 id="sg-${i}">${t}</h2><div class="sims">${a.map(simCard).join('')}</div>`).join('')+`<h2 id="sg-live">Run with your own numbers</h2><p>These five move at the speed you calculate.</p><div class="links">${LIVE.map(c=>`<a href="#/calculators/${c.id}">${c.t}</a>`).join('')}</div>`);

/* ----- Calculators ----- */
const calcList=()=>wrap('Calculators',`${CALCS.length} calculators for the shop, the drawing office and the exam. Each one shows its formula and checks your inputs.`,
 `<div class="filter"><input id="cq" type="search" placeholder="Filter, e.g. gear, tonnage, pressure" aria-label="Filter calculators"></div><div class="idx" id="cidx">${CGROUPS.map(([g,t])=>`<section><h2>${t}</h2>${CALCS.filter(c=>c.g===g).map(c=>`<a href="#/calculators/${c.id}"><b>${c.t}</b><span>${c.d}</span></a>`).join('')}</section>`).join('')}</div><p id="cnone" hidden>No calculator matches that. Try a shorter word.</p><h2 id="reference">Cutting data and formulas</h2>`+SLIDES.find(s=>s.name==='Calculation').html());
const calcOne=c=>{const g=CGROUPS.find(x=>x[0]===c.g),h=calcHtmlNew(c);return wrap(c.t,c.d+'.',h+`<div class="acts"><button class="btn alt" type="button" id="cReset">Reset</button><button class="btn alt" type="button" id="cCopy">Copy result</button><button class="btn alt" type="button" id="cLink">Copy link</button><span id="cMsg" role="status"></span></div><h2>More in ${g[1].toLowerCase()}</h2><div class="links">${CALCS.filter(x=>x.g===c.g&&x!==c).map(x=>`<a href="#/calculators/${x.id}">${x.t}</a>`).join('')}</div>`,'<a class="crumb" href="#/calculators">All calculators</a>')};
function calcHtmlNew(c){if(c.an||c.fig)return calcHtml(c).replace(/<h4>.*?<\/h4>/,'');return `<div class="calc" id="k-${c.id}"><div class="plate">${c.fm}</div><form onsubmit="return false">${c.f.map(f=>calcFld(c,f)).join('')}</form><dl class="out" id="${c.id}_out" aria-live="polite"></dl></div>`}
function wireCalc(c){
 const fig=document.querySelector(`.fig.canim[data-c="${c.id}"]`),upd=()=>{const v={};c.f.forEach(([id])=>{const e=$(c.id+'_'+id);v[id]=e.tagName==='SELECT'?e.value:parseFloat(e.value)});
  if(c.mode)c.f.forEach(f=>{if(f[4]&&f[4].only)$(c.id+'_'+f[0]).parentNode.hidden=f[4].only.indexOf(v[c.mode])<0});
  let rows;if(c.r){const r=c.r(v);if(typeof r==='string')rows=r;else{rows=c.o(v,r);if(fig)CPLAY.set(fig,c,v,r)}}else rows=c.o(v);
  $(c.id+'_out').innerHTML=typeof rows==='string'?`<dt>Check the inputs</dt><dd class="err">${rows}</dd>`:rows.map(([k,x])=>`<dt>${k}</dt><dd>${x}</dd>`).join('')};
 const inp=c.f.map(([id,,,,x])=>{const e=$(c.id+'_'+id);if(x&&x.any)e.removeAttribute('min');e.addEventListener('input',upd);e.addEventListener('change',upd);return e});upd();
 const say=t=>$('cMsg').textContent=t;
 $('cReset').onclick=()=>{inp.forEach((e,i)=>e.value=c.f[i][2]);upd();say('Back to the example values.')};
 $('cCopy').onclick=async()=>{const t=c.t+'\n'+c.f.filter(f=>!$(c.id+'_'+f[0]).parentNode.hidden).map(f=>{const e=$(c.id+'_'+f[0]);return plain(f[1])+': '+(e.tagName==='SELECT'?e.selectedOptions[0].text:e.value)}).join('\n')+'\n\n'+[...$(c.id+'_out').querySelectorAll('dt')].map(d=>{const x=d.nextElementSibling.cloneNode(true),s=x.querySelector('small');if(s)s.remove();return d.textContent+': '+x.textContent.trim()}).join('\n');say(await copy(t)?'Result copied.':'Copying is blocked in this browser.')};
 $('cLink').onclick=async()=>say(await copy(location.href)?'Link copied.':'Copy the address from the browser bar.');
}

/* ----- Subjects ----- */
const subList=()=>wrap('Subjects','The full mechanical engineering syllabus in short: key ideas, formulas, common mistakes and the tools that go with each subject.',`<div class="subs">${SUBJECTS.map(s=>`<a href="#/subjects/${s.id}"><b>${s.t}</b>${s.d}</a>`).join('')}</div>`);
const subOne=s=>{const i=SUBJECTS.indexOf(s),nx=SUBJECTS[(i+1)%SUBJECTS.length];return wrap(s.t,s.d,
 (s.fig?`<div class="fig subfig">${FIG[s.fig]()}<small>${s.cap}</small></div>`:'')+
 `<h2 id="s-ideas">Key ideas</h2><div class="topics">${s.tp.map(([h,p])=>`<section><h3>${h}</h3><p>${p}</p></section>`).join('')}</div><h2 id="s-formulas">Formulas</h2><ul class="fx">${s.fx.map(([n,f,u])=>`<li><b>${n}</b><span>${f}</span><small>${u}</small></li>`).join('')}</ul>`+
 (s.tb?`<h2 id="s-table">${s.tb.t}</h2><table class="mat"><thead><tr>${s.tb.h.map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${s.tb.r.map(r=>`<tr>${r.map(x=>`<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table>`:'')+(s.extra||'')+
 (s.sim?`<h2 id="s-sim">Watch it work</h2><div class="sims">${s.sim.map(simCard).join('')}</div>`:'')+
 vidHtml(s.id)+`<h2 id="s-mist">Common mistakes</h2><ul class="mist">${s.mis.map(x=>`<li>${x}</li>`).join('')}</ul><h2 id="s-calc">Calculators for this subject</h2><div class="links">${s.calcs.map(c=>`<a href="#/calculators/${c}">${CALCS.find(x=>x.id===c).t}</a>`).join('')}</div><p style="margin-top:2.4rem"><a class="btn" href="#/subjects/${nx.id}">Next subject: ${nx.t}</a></p>`,'<a class="crumb" href="#/subjects">All subjects</a>')};

/* ----- Quiz ----- */
const quizList=()=>{const b=store.get('quiz')||{};return wrap('Quiz',`${NQ} questions in ${QUIZ.length} topics. Every answer comes with the reason, so you learn as you go.`,`<div class="subs"><a href="#/quiz/mixed"><b>Mixed test</b>10 random questions from every topic${b.mixed!=null?'. Your best: '+b.mixed+' of 10':''}</a>${QUIZ.map(t=>`<a href="#/quiz/${t.id}"><b>${t.t}</b>${t.q.length} questions${b[t.id]!=null?'. Your best: '+b[t.id]+' of '+t.q.length:''}</a>`).join('')}</div>`)};
const mix=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function runQuiz(id){
 const T=QUIZ.find(t=>t.id===id),qs=T?mix(T.q):mix(QUIZ.flatMap(t=>t.q)).slice(0,10),box=$('qz');let i=0,ok=0;const wrong=[];
 function ask(){const [q,o,w]=qs[i];box.innerHTML=`<div class="prog"><i style="width:${100*i/qs.length}%"></i></div><p style="margin-top:.8rem">Question ${i+1} of ${qs.length}</p><h2 tabindex="-1">${q}</h2>${mix(o).map(x=>`<button class="opt" type="button">${x}</button>`).join('')}<div id="qa" aria-live="polite"></div>`;if(i)box.querySelector('h2').focus({preventScroll:true});
  box.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{const good=b.textContent===plain(o[0]);if(good)ok++;else wrong.push([q,o[0]]);box.querySelectorAll('.opt').forEach(x=>{x.disabled=true;if(x.textContent===plain(o[0]))x.classList.add('ok')});if(!good)b.classList.add('no');
   $('qa').innerHTML=`<p class="why"><b>${good?'Correct.':'Not quite.'}</b> ${w}</p><button class="btn" type="button" id="qn">${i+1<qs.length?'Next question':'See my score'}</button>`;$('qn').onclick=()=>{i++;i<qs.length?ask():end()};$('qn').focus({preventScroll:true});$('qn').scrollIntoView({block:'nearest'})})}
 function end(){const b=store.get('quiz')||{};if(!(b[id]>=ok)){b[id]=ok;store.set('quiz',b)}box.innerHTML=`<h2 tabindex="-1">You scored ${ok} of ${qs.length}</h2>${wrong.length?`<p>Revise these:</p><ul class="mist">${wrong.map(([q,a])=>`<li>${q} <b>${a}</b></li>`).join('')}</ul>`:'<p>Every answer correct. Try another topic.</p>'}<div class="acts" style="margin:1.4rem 0 0"><button class="btn" type="button" id="qr">Try again</button><a class="btn alt" href="#/quiz">All topics</a></div>`;$('qr').onclick=()=>runQuiz(id);box.querySelector('h2').focus()}
 ask()}

/* ----- Hire ----- */
const hirePage=()=>wrap('Hire me for CAD work','Need a drawing, a 3D model or a fixture design? Send the details and you will get a reply on Instagram with questions, a price and a delivery date.',
`<div class="hire"><div><h2 style="margin-top:0">What I can do</h2><dl class="svc"><dt>2D drawings</dt><dd>Part and assembly drawings with dimensions, tolerances and GD&amp;T, from your sketch, sample or old print.</dd><dt>3D modelling</dt><dd>Parts and assemblies in SolidWorks, delivered with STEP and PDF files.</dd><dt>Jigs, fixtures and SPM design</dt><dd>Locating, clamping and welding fixtures, and special purpose machine layouts.</dd><dt>Injection mould design</dt><dd>Core, cavity, ejection and cooling layout with a general arrangement drawing.</dd><dt>Pneumatic circuits</dt><dd>Circuit diagram and cylinder list for your machine sequence.</dd></dl>
<h2>What to send</h2><ul class="mist good"><li>A sketch, photo or existing file</li><li>Overall sizes and the material</li><li>Quantity and what the part does</li><li>The file format you need, and the date</li></ul><p class="note" style="margin-top:1rem">Do not send confidential customer drawings in a first message.</p></div>
<form id="hf"><h2>Write your enquiry</h2><label>Your name<input name="n" required autocomplete="name"></label><label>Type of work<select name="w"><option>2D drawing</option><option>3D model</option><option>Jig, fixture or SPM</option><option>Injection mould</option><option>Pneumatic circuit</option><option>Something else</option></select></label><label>What do you need?<textarea name="d" rows="5" required placeholder="Example: fixture for a 120 × 80 mm steel bracket, 200 parts a day"></textarea></label><label>Needed by<input name="t" placeholder="Example: 15 January"></label><label>File format<input name="f" placeholder="Example: DWG and PDF"></label><button class="btn" type="submit">Copy message and open Instagram</button><p id="hm" role="status" style="margin-top:.8rem"></p><p class="note">Nothing is stored on this website. Paste the message into the Instagram chat to send it.</p></form></div>`);
function wireHire(){$('hf').onsubmit=async e=>{e.preventDefault();const f=new FormData(e.target),t=`Hello, I have a CAD enquiry.\nName: ${f.get('n')}\nWork: ${f.get('w')}\nDetails: ${f.get('d')}`+(f.get('t')?`\nNeeded by: ${f.get('t')}`:'')+(f.get('f')?`\nFormat: ${f.get('f')}`:'');const p=copy(t);window.open('https://www.instagram.com/cad_with_manufacturing/','_blank','noopener');if(await p)$('hm').textContent='Message copied. Paste it into the Instagram chat.';else{$('hm').innerHTML='Copy this message and paste it into the Instagram chat:<textarea rows="7" readonly></textarea>';$('hm').querySelector('textarea').value=t}}}

/* ----- Books ----- */
const BOOK='https://hosamani307.myinstamojo.com/product/mechanical-engineering-interview-questions-a/';
const booksPage=()=>wrap('Books','PDF eBooks you can keep on your phone. The notes, calculators and quiz on this website are free.',
`<div class="book"><div class="cover" aria-hidden="true"><small>CAD &amp; Manufacturing</small><b>Mechanical Engineering Interview Questions &amp; Answers</b></div><div><h2>Mechanical Engineering Interview Questions &amp; Answers</h2><p class="price">₹99</p><ul class="mist good"><li>104 questions with answers in 8 subjects</li><li>14 solved numericals and 5 diagrams</li><li>HR questions, formula sheet and final checklist</li><li>22-page PDF in simple English</li></ul><p><a class="btn" href="${BOOK}" target="_blank" rel="noopener">Buy on Instamojo</a></p><p class="note">This is a PDF download, not a printed book. Payment is handled by Instamojo.</p></div></div><p>Not ready to buy? Read the <a href="#/interview">${NIV} free interview questions</a> first.</p>`);

/* ----- Sections ----- */
const S=[
 {id:'subjects',t:'Subjects',d:'Strength of materials to CNC: ideas, formulas and mistakes',n:SUBJECTS.length+' subjects',list:subList,one:x=>{const s=SUBJECTS.find(y=>y.id===x);return s&&{t:s.t,h:subOne(s),toc:1}}},
 {id:'calculators',t:'Calculators',d:'Machining, strength, moulding, hydraulics, thermal and cost',n:CALCS.length+' calculators',list:calcList,wire:()=>{const q=$('cq');q.oninput=()=>{const ok=matcher(q.value);let n=0;$('cidx').querySelectorAll('section').forEach(s=>{let k=0;const g=ok(norm(s.querySelector('h2').textContent));s.querySelectorAll('a').forEach(a=>{const o=g||ok(norm(a.textContent));a.hidden=!o;if(o)k++});s.hidden=!k;n+=k});$('cnone').hidden=n>0}},one:x=>{const c=CALCS.find(y=>y.id===x);return c&&{t:c.t,h:calcOne(c),wire:()=>wireCalc(c)}}},
 {id:'simulations',t:'Simulations',d:'Machines, processes and defects that move',n:NSIM+' simulations',list:simPage,toc:1},
 {id:'design',t:'Design',d:'Design process, machines, elements and mechanisms',n:MACH.length+ELEM.length+' machines and elements',list:()=>old('Design'),toc:1},
 {id:'manufacturing',t:'Manufacturing',d:'Casting to finishing, plus the instrument gallery',n:PROC.length+' processes',list:()=>old('Manufacturing'),toc:1},
 {id:'quality',t:'Quality',d:'Measuring tools, hardness, NDT and control charts',n:TOOLS.length+NDT.length+' tools and tests',list:()=>old('Quality'),toc:1},
 {id:'notes',t:'Notes',d:'GD&amp;T symbol by symbol, fits, threads and drawing views',n:GDT.length+' GD&amp;T notes',list:()=>old('Notes'),toc:1},
 {id:'cad',t:'CAD tutorials',d:'SolidWorks, AutoCAD, mould design and practice parts',n:'3 courses',list:()=>old('CAD Tutorials'),toc:1},
 {id:'quiz',t:'Quiz',d:'Test yourself, with a reason for every answer',n:NQ+' questions',list:quizList,one:x=>(x==='mixed'||QUIZ.find(t=>t.id===x))&&{t:'Quiz',h:'<a class="crumb" href="#/quiz">All topics</a><h1 tabindex="-1">'+(x==='mixed'?'Mixed test':QUIZ.find(t=>t.id===x).t)+'</h1><div class="quiz" id="qz" style="margin-top:1.2rem"></div>',wire:()=>runQuiz(x)}},
 {id:'interview',t:'Interview',d:'Questions with model answers, technical and HR',n:NIV+' questions',list:()=>old('Interview')+vidHtml('interview')+'<p class="note">Want them in one PDF, with solved numericals? See the <a href="#/books">interview eBook</a>.</p>',wire:wireIv,toc:1},
 {id:'downloads',t:'Downloads',d:'Slide decks and PDFs to keep',n:(DLHTML.match(/<h4>/g)||[]).length+' files',list:()=>old('Downloads'),toc:1},
 {id:'hire',t:'Hire me',d:'2D drawings, 3D models, fixtures and mould design',n:'Freelance work',list:hirePage,wire:wireHire},
 {id:'books',t:'Books',d:'Interview preparation PDF eBook',n:'1 book',list:booksPage},
 {id:'connect',t:'Connect',d:'Follow, share and install as an app',n:'',list:()=>old('Connect'),wire:wireShare}];
const PARTS=S.slice(0,12);
function wireShare(){const b=$('shareBtn');if(b)b.onclick=async()=>{const u=location.href.split('#')[0];try{if(navigator.share)await navigator.share({title:'CAD & Manufacturing',url:u});else $('shareMsg').textContent=await copy(u)?' Link copied.':' Copy the address from the browser bar.'}catch(e){}}}
function wireIv(){const q=$('ivQ'),all=[...main.querySelectorAll('details.qa')],secs=[...main.querySelectorAll('.ivt')],vis=()=>all.filter(d=>!d.hidden);
 q.oninput=()=>{const t=q.value.trim(),hit=matcher(t);let n=0;all.forEach(d=>{const ok=hit(norm(d.textContent));d.hidden=!ok;if(ok)n++});secs.forEach(s=>s.hidden=!s.querySelector('details.qa:not([hidden])'));$('ivNone').hidden=n>0;$('ivCount').textContent=t?n+' of '+all.length+' questions match':all.length+' questions in '+secs.length+' topics'};
 $('ivOpen').onclick=()=>vis().forEach(d=>d.open=true);$('ivShut').onclick=()=>all.forEach(d=>d.open=false);
 $('ivRand').onclick=()=>{const v=vis();if(!v.length)return;all.forEach(d=>{d.classList.remove('pick');d.open=false});const d=v[Math.floor(Math.random()*v.length)];d.classList.add('pick');d.scrollIntoView({behavior:RM?'auto':'smooth',block:'center'});d.querySelector('summary').focus({preventScroll:true})}}

/* ----- Home ----- */
const CUT={'Mild steel':[[25,35],[150,250]],'Alloy steel (EN24)':[[15,25],[100,180]],'Stainless steel 304':[[10,20],[80,150]],'Grey cast iron':[[15,25],[80,150]],'Aluminium':[[60,150],[200,600]],'Brass':[[40,80],[150,300]]};
const home=()=>`<section class="hero"><div class="copy"><h1 tabindex="-1">Mechanical engineering, taken apart</h1><div><p>${CALCS.length} calculators, ${SUBJECTS.length} subjects, ${NSIM} working simulations and ${NIV} interview questions. Free for diploma holders and engineers.</p><a class="btn" href="#/calculators">Open calculators</a> <a class="btn alt" href="#/subjects">Study a subject</a></div></div>
<div class="asm" id="asm"><canvas aria-hidden="true"></canvas><svg aria-hidden="true"></svg>${PARTS.map((s,i)=>`<a class="bal${i%2?' low':''}" href="#/${s.id}"><i>${i+1}</i>${s.t}</a>`).join('')}<button type="button" class="asmtog" hidden>Put it back together</button></div></section>
<section class="band"><h2>What speed should I run?</h2><p>Pick the material and tool, enter the diameter, and set the spindle inside this range.</p><form class="quick" onsubmit="return false"><label>Material<select id="qm">${Object.keys(CUT).map(k=>`<option>${k}</option>`).join('')}</select></label><label>Tool<select id="qt"><option value="0">HSS</option><option value="1" selected>Carbide</option></select></label><label>Diameter (mm)<input id="qd" type="number" inputmode="decimal" min="0" step="any" value="12"></label><output id="qo" aria-live="polite"></output></form></section>
<section class="band" style="padding-top:0"><h2>Parts list</h2><p>Everything on the site, numbered as in the drawing above.</p><table class="plist"><thead><tr><th>No.</th><th>Section</th><th>What is in it</th><th>Quantity</th></tr></thead><tbody>${PARTS.map((s,i)=>`<tr><td>${i+1}</td><th scope="row"><a href="#/${s.id}">${s.t}</a></th><td>${s.d}</td><td>${s.n}</td></tr>`).join('')}</tbody></table></section>`;
function wireHome(){const u=()=>{const r=CUT[$('qm').value][+$('qt').value],d=parseFloat($('qd').value),n=v=>Math.round(1000*v/PI/d).toLocaleString('en-IN');$('qo').innerHTML=d>0?`<b>${n(r[0])} to ${n(r[1])} rpm</b><small>${r[0]} to ${r[1]} m/min. Start at the low end and stay under your machine's limit.</small>`:'<b>Enter a diameter</b><small>It must be above 0 mm.</small>'};['qm','qt','qd'].forEach(i=>$(i).oninput=u);u();assembly()}

/* ----- 3D assembly ----- */
let live=null,threeP=null;
const load3=()=>threeP||(threeP=new Promise((y,n)=>{const s=document.createElement('script');s.src='js/three.min.js';s.onload=y;s.onerror=n;document.head.appendChild(s)}));
async function assembly(){
 const box=$('asm'),cv=box.querySelector('canvas'),sv=box.querySelector('svg'),bal=[...box.querySelectorAll('.bal')],tog=box.querySelector('.asmtog'),flat=()=>box.classList.add('flat');
 const place=()=>{const w=box.clientWidth,h=box.clientHeight,m=innerWidth<=900;bal.forEach((b,i)=>{if(m){b.style.left='54%';b.style.top=(i+.5)*(h-30)/12+'px'}else{b.style.left=(i+.5)*100/12+'%';b.style.top=i%2?h-44+'px':'40px'}});return{w,h,m}};
 place();sv.innerHTML=bal.map(()=>'<line/>').join('');const ln=[...sv.children];
 try{await load3()}catch(e){flat();return}if(!box.isConnected)return;
 let R3;try{R3=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true})}catch(e){flat();return}
 R3.setPixelRatio(Math.min(devicePixelRatio,2));R3.outputEncoding=THREE.sRGBEncoding;
 const sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(11,1,.1,200),G=new THREE.Group();sc.add(G,new THREE.HemisphereLight(0xffffff,0x9db0cc,.85));
 [[5,8,9,.75],[-8,3,4,.3]].forEach(([x,y,z,i])=>{const l=new THREE.DirectionalLight(0xffffff,i);l.position.set(x,y,z);sc.add(l)});
 const mats={st:0xb4c0cf,dk:0x5d6f88,bl:0x2a5fd0,br:0xe0b04a,lt:0xdbe2ec},mt=c=>new THREE.MeshStandardMaterial({color:mats[c],metalness:.25,roughness:.45}),lm=new THREE.LineBasicMaterial({color:0x0d1f3c});
 const add=(g,geo,c,x=0)=>{const m=new THREE.Mesh(geo,mt(c));m.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo,32),lm));m.position.x=x;g.add(m);return m};
 const ext=(sh,w)=>{const e=new THREE.ExtrudeGeometry(sh,{depth:w,bevelEnabled:false,curveSegments:28});e.translate(0,0,-w/2);e.rotateY(PI/2);return e};
 const circ=(r,x=0,y=0)=>{const p=new THREE.Path();p.absarc(x,y,r,0,PI*2,true);return p};
 const disc=(R,r,w,n=0,pr=0,hr=0)=>{const s=new THREE.Shape();s.absarc(0,0,R,0,PI*2,false);if(r)s.holes.push(circ(r));for(let i=0;i<n;i++)s.holes.push(circ(hr,pr*Math.cos(i*2*PI/n),pr*Math.sin(i*2*PI/n)));return ext(s,w)};
 const poly=(n,R,r,w)=>{const s=new THREE.Shape();for(let i=0;i<n;i++){const a=(i+.5)*2*PI/n;s[i?'lineTo':'moveTo'](R*Math.cos(a),R*Math.sin(a))}s.closePath();if(r)s.holes.push(circ(r));return ext(s,w)};
 const gear=(N,R,r,w)=>{const s=new THREE.Shape(),m=2*R/N,p=2*PI/N;for(let i=0;i<N;i++)[[R-1.25*m,-.3],[R+m,-.13],[R+m,.13],[R-1.25*m,.3]].forEach(([q,k],j)=>s[i||j?'lineTo':'moveTo'](q*Math.cos((i+k)*p),q*Math.sin((i+k)*p)));s.closePath();s.holes.push(circ(r));if(R>.9)for(let i=0;i<5;i++)s.holes.push(circ(.17,.66*Math.cos(i*2*PI/5),.66*Math.sin(i*2*PI/5)));return ext(s,w)};
 const bearing=g=>{add(g,disc(.82,.66,.3),'st');add(g,disc(.46,.32,.3),'st');for(let i=0;i<9;i++){const b=new THREE.Mesh(new THREE.SphereGeometry(.125,18,14),mt('lt')),a=i*2*PI/9;b.position.set(0,.56*Math.cos(a),.56*Math.sin(a));g.add(b)}};
 const def=[[.9,g=>{add(g,poly(6,.36,0,.24),'dk',-.33);add(g,disc(.17,0,.7),'st',.13)}],[.3,g=>{add(g,disc(1.2,.34,.16,6,.98,.1),'bl');add(g,disc(.6,.34,.22),'bl',-.17)}],[.3,bearing],[.45,g=>add(g,disc(.46,.33,.42),'br')],[.4,g=>add(g,gear(28,1.12,.3,.34),'st')],[1.9,g=>{add(g,disc(.3,0,.95),'lt',-.5);add(g,disc(.4,0,.5),'lt',.22);add(g,disc(.26,0,.5),'lt',.72)}],[.4,g=>add(g,gear(16,.62,.26,.4),'br')],[.5,g=>{add(g,disc(.85,.26,.1),'dk',-.2);add(g,disc(.62,.26,.3),'dk');add(g,disc(.85,.26,.1),'dk',.2)}],[.3,bearing],[.3,g=>{add(g,poly(4,1.65,.5,.22),'bl');[[1,1],[1,-1],[-1,1],[-1,-1]].forEach(([y,z])=>add(g,disc(.12,.05,.3),'dk').position.set(0,y*.9,z*.9))}],[.12,g=>add(g,disc(.44,.2,.08),'br')],[.36,g=>add(g,poly(6,.42,.18,.3),'dk')]];
 const gap=.55,tot=def.reduce((s,d)=>s+d[0]+gap,-gap),grp=[],ex=[],as=[-1.35,-1.12,-.86,-.55,-.2,.15,.45,.85,1.2,1.45,1.62,1.82];let x=-tot/2;
 def.forEach(([w,f],i)=>{const g=new THREE.Group();f(g);g.userData.i=i;grp.push(g);ex.push(x+w/2);x+=w+gap;G.add(g)});
 let D=place(),k=RM?1:0,to=k,yaw=0,raf=0,last=0,hot=-1,dead=false;
 const v=new THREE.Vector3(),ease=t=>t<.5?4*t*t*t:1-Math.pow(2-2*t,3)/2;
 function size(){D=place();R3.setSize(D.w,D.h,false);cam.aspect=D.w/D.h;const t=Math.tan(cam.fov*PI/360);if(D.m){cam.position.set(0,0,tot*.545*D.h/(D.h-30)/t)}else cam.position.set(0,0,Math.max(tot*.645/(t*cam.aspect),2.5/t));cam.updateProjectionMatrix();draw()}
 function draw(){
  const e=ease(k);G.rotation.set(0,0,0);
  if(D.m){G.rotation.order='XYZ';G.rotation.set(.32,.5+yaw*.3,-PI/2);cam.setViewOffset(D.w,D.h,D.w*.27,0,D.w,D.h)}else{G.rotation.order='YXZ';G.rotation.set(.16,.42*(1-.0*e)+yaw*.3,0)}
  grp.forEach((g,i)=>{g.position.x=as[i]+(ex[i]*(D.m?1:1.2)-as[i])*e;g.rotation.x=yaw+(i%2?.2:0)+(hot===i?.5:0);const s=hot===i?1.12:1;g.scale.setScalar(s)});
  R3.render(sc,cam);
  grp.forEach((g,i)=>{g.updateWorldMatrix(true,false);v.setFromMatrixPosition(g.matrixWorld).project(cam);const X=(v.x+1)/2*D.w,Y=(1-v.y)/2*D.h,b=bal[i],l=ln[i];let bx,by;if(D.m){bx=D.w*.54;by=(i+.5)*(D.h-30)/12}else{bx=(i+.5)*D.w/12;by=i%2?D.h-88:84}
   l.setAttribute('x1',X);l.setAttribute('y1',Y);l.setAttribute('x2',bx);l.setAttribute('y2',by);l.style.opacity=Math.max(0,(e-.6)/.4);l.classList.toggle('on',hot===i)})}
 function step(n){raf=0;if(dead||!box.isConnected){kill();return}const dt=last?Math.min(.05,(n-last)/1000):0;last=n;if(k!==to){k=to>k?Math.min(to,k+dt/1.7):Math.max(to,k-dt/1.2)}draw();if(k!==to)raf=requestAnimationFrame(step);else last=0}
 const kick=()=>{if(!raf)raf=requestAnimationFrame(step)};
 function kill(){if(dead)return;dead=true;removeEventListener('resize',size);if(raf)cancelAnimationFrame(raf);sc.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material)o.material.dispose()});R3.dispose();if(R3.forceContextLoss)R3.forceContextLoss()}
 live={kill};addEventListener('resize',size);size();
 tog.hidden=false;const lab=()=>tog.textContent=to?'Put it back together':'Take it apart';lab();tog.onclick=()=>{to=to?0:1;lab();if(RM)k=to;kick()};
 bal.forEach((b,i)=>{const on=()=>{hot=i;kick()},off=()=>{if(hot===i){hot=-1;kick()}};b.onpointerenter=on;b.onfocus=on;b.onpointerleave=off;b.onblur=off});
 const ray=new THREE.Raycaster(),hit=e=>{const r=cv.getBoundingClientRect();let mx=(e.clientX-r.left)/r.width*2-1,my=1-(e.clientY-r.top)/r.height*2;ray.setFromCamera({x:mx,y:my},cam);const h=ray.intersectObjects(grp,true)[0];if(!h)return -1;let o=h.object;while(o&&o.userData.i===undefined)o=o.parent;return o?o.userData.i:-1};
 let dn=null;cv.onpointerdown=e=>{dn={x:e.clientX,y:e.clientY,w:yaw};};
 cv.onpointermove=e=>{if(dn&&e.buttons){yaw=dn.w+(e.clientX-dn.x)/120;kick()}else if(e.pointerType==='mouse'){const i=k>.9?hit(e):-1;cv.style.cursor=i>=0?'pointer':'grab';if(i!==hot){hot=i;kick()}}};
 cv.onpointerup=e=>{if(dn&&Math.hypot(e.clientX-dn.x,e.clientY-dn.y)<8){if(k<.5){to=1;lab();kick()}else{const i=hit(e);if(i>=0)location.hash='#/'+PARTS[i].id}}dn=null};cv.onpointercancel=()=>dn=null;
 if(!RM)setTimeout(()=>{to=1;lab();kick()},700);
}

/* ----- Router ----- */
let cur='';const spy='IntersectionObserver' in window?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const a=main.querySelector(`.toc a[data-t="${CSS.escape(e.target.id)}"]`);if(a){main.querySelectorAll('.toc a.on').forEach(x=>x.classList.remove('on'));a.classList.add('on')}}}),{rootMargin:'-15% 0px -75% 0px'}):null;
function show(id){let e=$(id);if(!e)return;const g=$('instGal');if(id==='instruments'&&g&&g.hidden)$('instBtn').click();if(e.tagName==='DETAILS')e.open=true;e.scrollIntoView({behavior:'auto',block:'start'})}
function toc(){
 const w=main.querySelector('.wrap');w.querySelectorAll('.flow').forEach(f=>{if(f.querySelector('[data-go]')){const p=f.previousElementSibling;if(p&&/^Jump to/.test(p.textContent))p.remove();f.remove()}});
 const seen=new Set(),a=[];w.querySelectorAll('h2,h3').forEach(h=>{if(h.closest('.topics,.sims,.ilb'))return;const o=h.closest('article[id],section[id]');let id=h.id||(o&&o.id)||'t-'+h.textContent.toLowerCase().replace(/[^a-z0-9]+/g,'-');if(seen.has(id))return;seen.add(id);if(!$(id))h.id=id;const c=h.cloneNode(true);c.querySelectorAll('.ivc').forEach(x=>x.remove());a.push([id,c.innerHTML])});
 const n=document.createElement('aside');n.className='toc';n.innerHTML=`<details${innerWidth>900?' open':''}><summary>On this page</summary>${a.map(([i,t])=>`<a href="#/${cur}/${i}" data-t="${i}">${t}</a>`).join('')}</details>`;main.querySelector('.shell').classList.add('toc2');w.before(n);if(spy){spy.disconnect();a.forEach(([i])=>spy.observe($(i)))}}
let shown='';
function route(){
 const p=location.hash.replace(/^#\/?/,'').split('/').map(decodeURIComponent),s=S.find(x=>x.id===p[0]);
 document.querySelectorAll('dialog[open]').forEach(d=>d.close());
 document.querySelectorAll('.bar nav a,.dock a').forEach(a=>{const h=a.getAttribute('href').slice(2);h===(s?s.id:'')?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')});
 const one=s&&s.one&&p[1]?s.one(p[1]):null;let anchor=one?p[2]:p[1];const key=(s?s.id:'')+'/'+(one?p[1]:'');cur=key.replace(/\/$/,'');
 if(key===shown){if(anchor)show(anchor);else scrollTo(0,0);const d=main.querySelector('.toc details');if(d&&innerWidth<=900)d.open=false;return}
 if(live){live.kill();live=null}const first=!shown;shown=key;
 if(!s){main.innerHTML=home();document.title='CAD & Manufacturing | Mechanical engineering calculators, notes and simulations';wireHome();scrollTo(0,0);return}
 let h=one?one.h:s.list();if(!/^<div class="wrap">/.test(h))h='<div class="wrap">'+h+'</div>';main.innerHTML='<div class="shell">'+h+'</div>';document.title=(one?one.t:s.t)+' | CAD & Manufacturing';
 if(one?one.toc:s.toc)toc();const wr=one?one.wire:s.wire;if(wr)wr();
 if(anchor&&$(anchor))show(anchor);else{scrollTo({top:0,behavior:'instant'});if(!first){const t=main.querySelector('h1');if(t)t.focus({preventScroll:true})}}
}
main.addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(b)show(b.dataset.go)});

/* ----- Search and menu ----- */
let IX=null;const index=()=>{const a=[],p=(t,w,h,k='')=>a.push({t:plain(t),w,h:'#/'+h,k:norm(plain(t)+' '+plain(k)+' '+w)});
 S.forEach(s=>p(s.t,'Section',s.id,s.d));CALCS.forEach(c=>p(c.t,'Calculator','calculators/'+c.id,c.d+' '+(c.s||'')+' '+c.f.map(f=>f[1]).join(' ')));
 SUBJECTS.forEach(s=>{p(s.t,'Subject','subjects/'+s.id,s.d);s.tp.forEach(([h,x])=>p(h,s.t,'subjects/'+s.id+'/s-ideas',x));s.fx.forEach(([n,f])=>p(n+': '+f,s.t,'subjects/'+s.id+'/s-formulas'));if(s.tb)s.tb.r.forEach(r=>p(r.join(', '),s.t,'subjects/'+s.id+'/s-table'))});
 Object.entries(VIDEOS).forEach(([k,v])=>v.forEach(([,t])=>p(t,'Video',k==='interview'?'interview/s-videos':'subjects/'+k+'/s-videos')));
 SIMG.forEach(([t,x])=>x.forEach(i=>p(nameOf[i],'Simulation','simulations/sim-'+i)));MACH.forEach(m=>p(m.t,'Design','design/m-'+m.id,m.sum));ELEM.forEach(m=>p(m.t,'Design','design/e-'+m.id,m.sum));PROC.forEach(m=>p(m.n,'Manufacturing','manufacturing/p-'+m.id,m.sum));[...TOOLS,...NDT].forEach(m=>p(m.t,'Quality','quality/q-'+m.id,m.sum));
 INST.I.forEach(m=>p(m.n,'Instrument','manufacturing/instruments',m.what));GDT.forEach(m=>p(m.t,'GD&T note','notes/g-'+m.id,m.sum));[['Limits and fits','n-fits'],['Metric threads','n-thread'],['Stress-strain and materials','n-ssc'],['Surface roughness','n-rough'],['Drawing views and projection','n-ortho']].forEach(([t,i])=>p(t,'Notes','notes/'+i));
 DEFECTS.forEach(m=>p(m.t,'Moulding defect','cad/c-'+m.id,m.sum));IVQ.forEach(t=>t.q.forEach(([q],j)=>p(q,'Interview','interview/iv-'+t.id+'-'+(j+1))));const d=document.createElement('div');d.innerHTML=DLHTML;d.querySelectorAll('h4').forEach(h=>p(h.innerHTML,'Download','downloads'));return a};
function find(){const q=norm($('sq').value.trim()),r=$('sres');IX=IX||index();if(q.length<2){r.innerHTML='<p>Search calculators, subjects, formulas, G codes, instruments and interview questions.</p>';return}
 const w=q.split(/\s+/),ok=matcher(q),m=IX.map(x=>{if(!ok(x.k))return null;const t=norm(x.t);return[x,(t===q?12:0)+(t.startsWith(q)?5:0)+(w.every(y=>t.includes(y))?4:0)+(x.w==='Calculator'?6:0)]}).filter(Boolean).sort((a,b)=>b[1]-a[1]).slice(0,30);
 r.innerHTML=m.length?m.map(([x])=>`<a href="${x.h}">${esc(x.t)}<span>${esc(x.w)}</span></a>`).join(''):'<p>Nothing matches that. Try one word, such as gear or pressure.</p>'}
$('sq').oninput=find;$('sq').onkeydown=e=>{if(e.key==='Enter'){const a=$('sres').querySelector('a');if(a){location.hash=a.getAttribute('href');$('search').close()}}};
$('sres').onclick=e=>{if(e.target.closest('a'))$('search').close()};
$('mlist').innerHTML='<a href="#/">Home</a>'+S.map(s=>`<a href="#/${s.id}">${s.t}</a>`).join('');$('mlist').onclick=e=>{if(e.target.closest('a'))$('menu').close()};
const open=i=>{const d=$(i);if(!d.open)d.showModal();if(i==='search'){find();$('sq').select()}};
document.addEventListener('click',e=>{const o=e.target.closest('[data-open]');if(o)open(o.dataset.open);if(e.target.closest('[data-close]')||e.target.tagName==='DIALOG')e.target.closest('dialog').close()});
addEventListener('keydown',e=>{if(e.key==='/'&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)){e.preventDefault();open('search')}});
$('skipl').onclick=e=>{e.preventDefault();main.focus()};
addEventListener('hashchange',route);route();
if('serviceWorker' in navigator&&location.protocol==='https:')addEventListener('load',()=>navigator.serviceWorker.register('./service-worker.js').catch(()=>{}));
})();
