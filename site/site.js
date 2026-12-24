'use strict';
/* LAS VEGAS CARWASH website. Business details come from /site/config.js (window.LV_SITE_SERVER);
   packages, reviews, photos and services from /site/data.json. Everything is editable in Management → Website & links. */
(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const tsh=n=>'TSh '+Number(n||0).toLocaleString('en-US');
const S=window.LV_SITE_SERVER||{};
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const I={ // simple line icons
 drop:'<path d="M12 3s7 7.6 7 12.5A7 7 0 0 1 5 15.5C5 10.6 12 3 12 3z"/>',seat:'<path d="M7 4h6a2 2 0 0 1 2 2v7H7z"/><path d="M5 13h12l1 5H6zM7 18v3M16 18v3"/>',car:'<path d="M3 13l2-5a2 2 0 0 1 2-1.3h10A2 2 0 0 1 19 8l2 5v5h-3M3 13v5h3M3 13h18"/><circle cx="7.5" cy="17.5" r="2"/><circle cx="16.5" cy="17.5" r="2"/>',
 vac:'<path d="M4 20h7M7.5 20v-6a5 5 0 0 1 10 0v6"/><path d="M17.5 14H20v6h-4"/><circle cx="7.5" cy="9" r="2"/>',engine:'<path d="M4 10h3l2-2h5l2 2h2v3h2v-2h1v6h-1v-2h-2v3h-3l-2 2H9v-2H4z"/>',spark:'<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>',
 wheel:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/><path d="M12 3v6M12 15v6M3 12h6M15 12h6"/>',polish:'<path d="M4 20l8-8"/><path d="M14 4l6 6-5 5-6-6z"/><path d="M17 3l1 1M21 7l-1-1"/>',
 shield:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',eye:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',flask:'<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-9V3"/><path d="M7.5 15h9"/>',
 smile:'<circle cx="12" cy="12" r="9"/><path d="M8 14s1.5 2 4 2 4-2 4-2M9 9.5h.01M15 9.5h.01"/>',tag:'<path d="M3 12V4a1 1 0 0 1 1-1h8l9 9-9 9z"/><circle cx="8" cy="8" r="1.5"/>',star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.2L12 17l-5.4 3 1-6.2L3.2 9.5l6.1-.9z"/>',
 phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',wa:'<path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/><path d="M9 9.5c.3 1.8 1.7 3.2 3.5 3.8l1-1 2 1-.4 1.4c-3.4 0-6.4-3-6.4-6.4L10.1 8l1 2z"/>',pin:'<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',ig:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r=".6"/>',
 tt:'<path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5"/><path d="M14 3c.4 2.6 2.2 4.4 5 4.6"/>',fb:'<path d="M15 3h-2a4 4 0 0 0-4 4v3H7v4h2v7h4v-7h3l1-4h-4V7.5a.5.5 0 0 1 .5-.5H15z"/>',yt:'<rect x="2" y="5" width="20" height="14" rx="4"/><path d="M10 9l5 3-5 3z"/>'};
const svg=n=>`<svg viewBox="0 0 24 24" aria-hidden="true">${I[n]||''}</svg>`;

/* ---------- static content ---------- */
const SERVICES=[['drop','Exterior Car Wash','Foam pre-wash, careful hand wash, rinse and a streak-free dry for a clean, glossy body.'],
 ['seat','Interior Cleaning','Vacuuming, dashboard and door panels wiped, windows cleaned inside for a fresh cabin.'],
 ['car','Full Car Wash','Outside and inside together: the complete clean most cars need every week or two.'],
 ['vac','Interior Deep Cleaning','Seats, carpets and mats shampooed, stains lifted and hidden dirt removed.'],
 ['engine','Engine Cleaning','A safe degrease of the engine bay so it looks cared for and is easier to inspect.'],
 ['spark','Car Detailing','Inch-by-inch attention for a showroom finish, inside and out.'],
 ['wheel','Tyre and Rim Cleaning','Brake dust and road grime removed from rims, with a rich, even tyre shine.'],
 ['polish','Vehicle Polishing','Hand polish and wax to bring back depth, gloss and protection to your paint.']];
const WHY=[['shield','Professional Car Care','A trained team that knows how to clean every surface safely, from paint to leather.'],
 ['eye','Attention to Every Detail','Door shuts, wheel arches, vents and corners: we check what others skip.'],
 ['flask','Quality Cleaning Products','Paint-safe shampoos, proper microfibre and the right product for each job.'],
 ['smile','Customer Satisfaction','We are not finished until you are happy with your car.'],
 ['tag','Affordable Packages','Clear prices and packages for every car and every budget.'],
 ['star','Excellent Service Experience','Easy booking, a friendly welcome and updates when your car is ready.']];
$('#svcGrid').innerHTML=SERVICES.map(([i,t,d],n)=>`<article class="svc"><span class="num">${String(n+1).padStart(2,'0')}</span><div class="ic">${svg(i)}</div><h3>${t}</h3><p>${d}</p></article>`).join('');
if($('#whyGrid'))$('#whyGrid').innerHTML=WHY.map(([i,t,d])=>`<div class="why-item"><div class="ic">${svg(i)}</div><h3>${t}</h3><p>${d}</p></div>`).join('');
$('#fServices').innerHTML=SERVICES.slice(0,6).map(s=>`<a href="#services">${s[1]}</a>`).join('');
$('#year').textContent=new Date().getFullYear();

/* ---------- contact & business details (from Management) ---------- */
const wa=String(S.whatsapp||'').replace(/\D/g,''),waLink=wa?`https://wa.me/${wa}?text=${encodeURIComponent('Hello LAS VEGAS CARWASH, I would like to book a wash.')}`:'';
const telLink=S.phone?'tel:'+String(S.phone).replace(/[^\d+]/g,''):'';
const mapQ=S.lat&&S.lng?`${S.lat},${S.lng}`:(S.mapQuery||S.address||'');
// LASVEGAS_GROWTH_1: one-tap directions in the hero.
if(mapQ){const h=document.querySelector('.hero-app');if(h&&!h.querySelector('.dir-chip'))h.insertAdjacentHTML('beforeend',`<a class="app-chip plain dir-chip" href="https://lasvegas-carwash.onrender.com/directions" target="_blank" rel="noopener">📍 Get directions</a>`);}
const cards=[];
if(S.phone)cards.push(`<a class="c-card reveal" href="${esc(telLink)}"><span class="ic">${svg('phone')}</span><span><small>Call us</small><b>${esc(S.phone)}</b></span></a>`);
if(wa)cards.push(`<a class="c-card wa reveal" href="${esc(waLink)}" target="_blank" rel="noopener"><span class="ic">${svg('wa')}</span><span><small>WhatsApp</small><b>Chat with us</b></span></a>`);
if(S.address||mapQ)cards.push(`<a class="c-card reveal" href="${S.mapLink?esc(S.mapLink):'/directions'}" target="_blank" rel="noopener"><span class="ic">${svg('pin')}</span><span><small>Location</small><b>${esc(S.address||'Open in Google Maps')}</b></span></a>`);
if(S.email)cards.push(`<a class="c-card reveal" href="mailto:${esc(S.email)}"><span class="ic">${svg('mail')}</span><span><small>Email</small><b>${esc(S.email)}</b></span></a>`);
if(Array.isArray(S.hours)&&S.hours.length)cards.push(`<div class="c-card hours reveal"><span class="ic">${svg('clock')}</span><span><small>Opening hours</small><span class="hours-list">${S.hours.map(h=>`<span>${esc(h[0])}</span><b>${esc(h[1])}</b>`).join('')}</span></span></div>`);
if(!cards.length)cards.push(`<div class="c-card hours reveal"><span class="ic">${svg('phone')}</span><span><small>Contact details</small><b>Coming soon. Book online or send us a message.</b></span></div>`);
$('#cCards').innerHTML=cards.join('');
$('#map').innerHTML=mapQ?`<iframe title="LAS VEGAS CARWASH on the map" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?q=${encodeURIComponent(mapQ)}&z=16&output=embed"></iframe>`:`<div class="nomap">${svg('pin')}<span>Our map location will appear here.</span></div>`;
$('#fContact').innerHTML=[S.phone?`<a href="${esc(telLink)}">${esc(S.phone)}</a>`:'',wa?`<a href="${esc(waLink)}" target="_blank" rel="noopener">WhatsApp us</a>`:'',S.email?`<a href="mailto:${esc(S.email)}">${esc(S.email)}</a>`:'',S.address?`<span class="f-plain">${esc(S.address)}</span>`:''].join('')||'<a href="#contact">Send us a message</a>';
if(waLink){const f=$('#waFloat');f.href=waLink;f.hidden=false;}

/* ---------- dynamic content ---------- */
let DATA={services:[],packages:[],reviews:[],gallery:[],photos:{},socials:{},stats:{}};
const DEFAULT_GALLERY=[['site/img/lc-outdoor.jpg','Land Cruiser, washed and shining'],['site/img/lx-interior.jpg','Dashboard detailing'],['site/img/lx-studio.jpg','Polish and shine'],['site/img/lc-interior.jpg','Interior cleaning'],['site/img/g-front.jpg','Deep shine on a dark saloon'],['site/img/g-headlight.jpg','Headlights crystal clear'],['site/img/g-grille.jpg','Grille detailing'],['site/img/g-bonnet.jpg','Glass and bonnet finish'],['site/img/g-mirror.jpg','Mirrors and trims polished']];
const nice=t=>{t=String(t||'');return t===t.toUpperCase()&&/[A-Z]{3}/.test(t)?t.toLowerCase().replace(/(^|\s)\S/g,c=>c.toUpperCase()):t;};
function renderPlans(){const ps=DATA.packages.length?DATA.packages:[];
 $('#plans').innerHTML=ps.map(p=>`<article class="plan ${p.featured?'feat':''}">${p.featured?'<span class="tag">Most popular</span>':''}<h3>${esc(nice(p.name))}</h3><p class="desc">${esc(p.desc)}</p>
  ${p.price?`<div class="price">${esc(/^\d[\d,. ]*$/.test(p.price)?'TSh '+p.price:p.price)}</div><div class="per">per vehicle</div>`:`<div class="price ask">Price on request</div><div class="per">Ask us for your vehicle</div>`}
  <ul>${(p.items||[]).map(x=>`<li>${esc(x)}</li>`).join('')}</ul><button class="btn ${p.featured?'blue':''}" data-book data-pkg="${esc(p.name)}">Book now</button></article>`).join('');}
function renderGallery(){const up=DATA.gallery||[],items=up.length?up.map(g=>[g.url,g.caption||'LAS VEGAS CARWASH']):DEFAULT_GALLERY;
 const shape=i=>items.length>=5&&i===0?'big':'';
 $('#gGrid').innerHTML=items.map(([u,c],i)=>`<button class="g-item ${shape(i)}" data-i="${i}" data-cap="${esc(c)}" aria-label="View photo: ${esc(c)}"><img src="${esc(u)}" alt="${esc(c)}" loading="lazy"></button>`).join('');GALLERY=items;}
let GALLERY=[];
function renderReviews(){const rs=(DATA.reviews||[]).filter(r=>!r.placeholder);
 $('#rGrid').innerHTML=rs.length?rs.map(r=>`<article class="review">${r.placeholder?'<span class="sample">Sample review · to be replaced</span>':''}<div class="stars" aria-label="${r.stars||5} out of 5 stars">${'★'.repeat(r.stars||5)}${'☆'.repeat(5-(r.stars||5))}</div><p>${esc(r.text)}</p><div class="who"><span class="av">${esc(String(r.name||'?').trim()[0]||'?')}</span><span><b>${esc(r.name)}</b><small>LAS VEGAS customer</small></span></div></article>`).join(''):'';
 $('#reviews').hidden=!rs.length;}
function renderSocial(){const s=DATA.socials||{},l=[];const url=(v,base)=>/^https?:/i.test(v)?v:base+String(v).replace(/^@/,'');
 if(s.instagram)l.push(`<a href="${esc(url(s.instagram,'https://instagram.com/'))}" target="_blank" rel="noopener" aria-label="Instagram">${svg('ig')}</a>`);
 if(s.tiktok)l.push(`<a href="${esc(url(s.tiktok,'https://www.tiktok.com/@'))}" target="_blank" rel="noopener" aria-label="TikTok">${svg('tt')}</a>`);
 if(s.facebook)l.push(`<a href="${esc(url(s.facebook,'https://facebook.com/'))}" target="_blank" rel="noopener" aria-label="Facebook">${svg('fb')}</a>`);
 if(s.youtube)l.push(`<a href="${esc(url(s.youtube,'https://youtube.com/@'))}" target="_blank" rel="noopener" aria-label="YouTube">${svg('yt')}</a>`);
 if(wa)l.push(`<a href="${esc(waLink)}" target="_blank" rel="noopener" aria-label="WhatsApp">${svg('wa')}</a>`);
 $('#socials').innerHTML=l.join('');}
function renderLogos(){const L=(DATA.logos||[]).filter(x=>x&&x.url),box=$('#makesRows');if(!box||!L.length)return;
 const rows=[[],[],[]];L.forEach((x,i)=>rows[i%3].push(x));for(const r of rows)if(!r.length)r.push(...L);
 const item=x=>`<li class="mk lg"><img src="${esc(x.url)}" alt="${esc(x.name||'')}" loading="lazy"></li>`;
 box.innerHTML=rows.map((r,n)=>{let f=r.slice();while(f.length<8)f=f.concat(r);const h=f.map(item).join('');return `<div class="mq r${n+1}"><ul class="mq-track">${h}</ul><ul class="mq-track" aria-hidden="true">${h}</ul></div>`;}).join('');box.classList.add('has-logos');}
function renderPhotos(){const p=DATA.photos||{};if(p.about)$('#aboutPhoto').src=p.about;if(p.cta)$('#ctaPhoto').src=p.cta;}
function renderCounters(){const st=DATA.stats||{},c=[];if(st.washes>=50)c.push(['washes',st.washes,'Cars cleaned']);if(st.customers>=50)c.push(['customers',st.customers,'Customers served']);
 const el=$('#counters');if(!c.length)return;el.hidden=false;el.innerHTML=c.map(([k,n,l])=>`<div><b data-count="${n}">${Number(n).toLocaleString('en-US')}</b><span>${l}</span></div>`).join('');}
function renderServices(){const sel=$('#bService');const list=DATA.services.length?DATA.services:[];
 sel.innerHTML=list.length?list.map(s=>`<option value="${esc(s.id)}" data-price="${Number(s.price)||0}">${esc(s.name)}${s.price?' · '+tsh(s.price):''}</option>`).join(''):'<option value="">Services will appear soon</option>';price();}
function price(){const o=$('#bService').selectedOptions[0];$('#bPrice').textContent=o&&Number(o.dataset.price)?tsh(o.dataset.price):'—';}
let LIPA={on:false};fetch('/site/lipa.json',{cache:'no-cache'}).then(r=>r.json()).then(v=>{LIPA=v||{on:false};}).catch(()=>{});
fetch('/site/data.json',{cache:'no-cache'}).then(r=>r.json()).then(d=>{DATA={...DATA,...d};}).catch(()=>{}).finally(()=>{
 renderPlans();renderGallery();renderReviews();renderSocial();renderPhotos();renderLogos();renderCounters();renderServices();observe();});

/* ---------- nav ---------- */
const nav=$('.nav'),burger=$('.burger'),menu=$('#mobileMenu');
const darkSel='.xtree,.app,.cta,.foot,.lvx-gift-sec,.lvx-cd-sec,[data-dark]';
const isDark=el=>{const m=getComputedStyle(el).backgroundColor.match(/\d+(\.\d+)?/g);if(!m)return false;const[r,g,b,a]=m.map(Number);if(a===0)return false;return (r*299+g*587+b*114)/1000<110;};
const onScroll=()=>{nav.classList.toggle('solid',scrollY>40||!menu.hidden);let dark=false;const y=nav.querySelector('.nav-in').getBoundingClientRect();const mid=(y.top+y.bottom)/2;
 document.querySelectorAll(darkSel).forEach(sec=>{const r=sec.getBoundingClientRect();if(r.top<=mid&&r.bottom>=mid)dark=true;});
 nav.classList.toggle('on-dark',dark&&menu.hidden);};addEventListener('scroll',onScroll,{passive:true});onScroll();
burger.addEventListener('click',()=>{const open=menu.hidden;menu.hidden=!open;burger.setAttribute('aria-expanded',String(open));onScroll();});
menu.addEventListener('click',e=>{if(e.target.closest('a,button')){menu.hidden=true;burger.setAttribute('aria-expanded','false');onScroll();}});
const secs=['home','about','services','pricing','gallery','reviews','contact'].map(id=>document.getElementById(id));
const spy=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)$$('.links a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id));}),{rootMargin:'-45% 0px -50% 0px'});
secs.forEach(s=>s&&spy.observe(s));

/* ---------- reveal, counters, parallax ---------- */
let io;
function observe(){if(reduce||!('IntersectionObserver' in window)){$$('.reveal,.svc,.why-item,.plan,.review,.g-item').forEach(e=>e.classList.add('in'));countUp();return;}
 io=io||new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const el=e.target,sib=[...el.parentElement.children].indexOf(el);
  setTimeout(()=>el.classList.add('in'),Math.min(sib,6)*90);io.unobserve(el);if(el.id==='counters')countUp();}),{rootMargin:'0px 0px -8% 0px',threshold:.08});
 $$('.reveal:not(.in),.svc:not(.in),.why-item:not(.in),.plan:not(.in),.review:not(.in),.g-item:not(.in)').forEach(e=>io.observe(e));}
function countUp(){$$('[data-count]').forEach(b=>{const n=+b.dataset.count,t0=performance.now();const step=t=>{const k=Math.min(1,(t-t0)/1600),v=Math.round(n*(1-Math.pow(1-k,3)));b.textContent=v.toLocaleString('en-US');if(k<1)requestAnimationFrame(step);};reduce?b.textContent=n.toLocaleString('en-US'):requestAnimationFrame(step);});}
observe();
if(!reduce){const car=$('#heroCar'),cta=$('#ctaPhoto'),ctaSec=$('#cta');let tick=false;
 addEventListener('scroll',()=>{if(tick)return;tick=true;requestAnimationFrame(()=>{const y=scrollY;if(car&&y<innerHeight*1.2)car.style.transform=`translateY(${y*.12}px)`;
  if(!ctaSec||!cta){tick=false;return;}const r=ctaSec.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)cta.style.transform=`translateY(${(r.top-innerHeight/2)*-.08}px)`;tick=false;});},{passive:true});}

/* ---------- lightbox ---------- */
const lb=$('#lb');let li=0;
function show(i){li=(i+GALLERY.length)%GALLERY.length;const [u,c]=GALLERY[li];$('img',lb).src=u;$('img',lb).alt=c;$('figcaption',lb).textContent=c;}
document.addEventListener('click',e=>{const g=e.target.closest('.g-item');if(g){show(+g.dataset.i);lb.hidden=false;$('.lb-x').focus();document.body.style.overflow='hidden';}});
const closeLb=()=>{lb.hidden=true;document.body.style.overflow='';};
$('.lb-x').onclick=closeLb;$('.lb-prev').onclick=()=>show(li-1);$('.lb-next').onclick=()=>show(li+1);lb.addEventListener('click',e=>{if(e.target===lb||e.target.tagName==='FIGURE')closeLb();});
document.addEventListener('keydown',e=>{if(lb.hidden)return;if(e.key==='Escape')closeLb();if(e.key==='ArrowRight')show(li+1);if(e.key==='ArrowLeft')show(li-1);});
let tx=0;lb.addEventListener('touchstart',e=>tx=e.touches[0].clientX,{passive:true});lb.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-tx;if(Math.abs(d)>50)show(li+(d<0?1:-1));});

/* ---------- booking ---------- */
const dlg=$('#bookDlg'),bf=$('#bookForm'),bd=$('#bookDone'),bDate=$('#bDate'),bTime=$('#bTime');
const today=()=>new Date(Date.now()+3*3600e3).toISOString().slice(0,10);
function openBook(pkg,svc){bf.hidden=false;bd.hidden=true;$('.form-msg',bf).textContent='';bDate.min=today();bDate.max=new Date(Date.now()+3*3600e3+30*864e5).toISOString().slice(0,10);if(!bDate.value)bDate.value=today();
 if(svc&&[...$('#bService').options].some(o=>o.value===svc)){$('#bService').value=svc;price();}
 else if(pkg){const want=pkg.toLowerCase().split(' ')[0],o=[...$('#bService').options].find(o=>o.textContent.toLowerCase().includes(want));if(o)$('#bService').value=o.value;price();}
 loadTimes();if(typeof dlg.showModal==='function')dlg.showModal();else dlg.setAttribute('open','');setTimeout(()=>bf.elements.name.focus(),60);}
document.addEventListener('click',e=>{const b=e.target.closest('[data-book]');if(!b)return;e.preventDefault();openBook(b.dataset.pkg,b.dataset.svc);});
dlg.addEventListener('click',e=>{if(e.target===dlg||e.target.closest('[data-close]'))dlg.close();});
$('#bService').addEventListener('change',price);bDate.addEventListener('change',loadTimes);
async function loadTimes(){const d=bDate.value;bTime.innerHTML='<option value="">Loading times…</option>';if(!d){bTime.innerHTML='<option value="">Choose a date first</option>';return;}
 try{const r=await fetch('/api/public/availability?date='+d);const v=await r.json();if(!r.ok)throw Error(v.error||'');
  const t=(v.result.times||[]).filter(x=>!x.past);bTime.innerHTML=t.length?'<option value="">Choose a time</option>'+t.map(x=>`<option value="${x.time}" ${x.free?'':'disabled'}>${x.time} · ${x.free?x.free+' bay'+(x.free>1?'s':'')+' free':'full'}</option>`).join(''):'<option value="">No more times this day</option>';}
 catch{bTime.innerHTML='<option value="">Could not load times. Try again.</option>';}}
bf.addEventListener('submit',async e=>{e.preventDefault();const m=$('.form-msg',bf),btn=$('#bSubmit');m.className='form-msg';m.textContent='';
 const d=Object.fromEntries(new FormData(bf));
 if((d.name||'').trim().length<2)return fail('Please enter your full name.');if(String(d.phone||'').replace(/\D/g,'').length<9)return fail('Please enter a valid phone number.');
 if(!d.service)return fail('Please choose a service.');if(!d.date)return fail('Please choose a date.');if(!d.time)return fail('Please choose a time.');
 btn.disabled=true;btn.textContent='BOOKING…';
 try{const r=await fetch('/api/site/book',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(d)});const v=await r.json().catch(()=>({}));if(!r.ok)throw Error(v.error||'Booking failed. Please try again or call us.');
  const k=v.result;bf.hidden=true;bd.hidden=false;
  bd.innerHTML=`<div class="tick">${'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12l5 5 9-10"/></svg>'}</div><h3>You're booked, ${esc(String(k.name).split(' ')[0])}!</h3><p>We've saved your booking.${k.whatsapp?' A confirmation is on its way to your WhatsApp.':''} Please arrive 5 minutes early.</p>
   <div class="b-ticket"><div><small>Reference</small><b>${esc(k.ref)}</b></div><div><small>Service</small><b>${esc(k.service)}</b></div><div><small>Date</small><b>${esc(new Date(k.date+'T12:00:00Z').toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'}))}</b></div><div><small>Time</small><b>${esc(k.time)}</b></div>${k.amount?`<div><small>Estimated price</small><b>${tsh(k.amount)}</b></div>`:''}<div><small>Pay</small><b>${LIPA.on?'Lipa Namba or at the carwash':'At the carwash'}</b></div></div>${LIPA.on&&k.amount?lipaCard(k,d.phone):''}
   <div class="row">${wa?`<a class="btn out" href="https://wa.me/${wa}?text=${encodeURIComponent(`Hello LAS VEGAS CARWASH, I booked online.\nRef: ${k.ref}\nName: ${k.name}\nService: ${k.service}\nDate: ${k.date} at ${k.time}`)}" target="_blank" rel="noopener">${k.whatsapp?'WhatsApp us':'Send my booking to WhatsApp'}</a>`:''}<a class="btn out" href="https://lasvegas-carwash.onrender.com/download">Get the app</a><button class="btn blue" data-close>DONE</button></div>`;
  bf.reset();if(LIPA.on)bd.querySelector('.lipa')?.scrollIntoView({block:'nearest'});}
 catch(x){fail(x.message);if(/full/i.test(x.message))loadTimes();}finally{btn.disabled=false;btn.textContent='CONFIRM BOOKING';}
 function fail(t){m.className='form-msg err';m.textContent=t;}});

/* ---------- pay to the Lipa Namba ---------- */
function lipaCard(k,phone){return `<section class="lipa" data-ref="${esc(k.ref)}" data-phone="${esc(phone)}"><h4>Pay now with your phone</h4>
 <div class="lipa-num"><small>LIPA NAMBA · ${esc(LIPA.networkName)}</small><b>${esc(LIPA.number)}</b>${LIPA.name?`<span>${esc(LIPA.name)}</span>`:''}<button type="button" class="btn out sm" data-copy="${esc(LIPA.number)}">Copy number</button></div>
 <div class="lipa-amt"><small>Amount</small><b>${tsh(k.amount)}</b></div>
 <ol class="lipa-steps"><li>Open your mobile money menu (tap your network):<div class="lipa-ussd">${LIPA.ussd.map(([n,c])=>`<a class="btn out sm" href="tel:${encodeURIComponent(c)}">${esc(n)} <code>${esc(c)}</code></a>`).join('')}</div></li>
  <li>Choose <b>Lipa kwa simu / Pay by phone</b> (to another network if yours is different), enter Lipa Namba <b>${esc(LIPA.number)}</b> and <b>${tsh(k.amount)}</b>, then your PIN.</li>
  <li>Type the transaction code from the SMS you receive:</li></ol>
 <form class="lipa-form"><input name="code" placeholder="e.g. QK72H8XY1" autocapitalize="characters" autocomplete="off" maxlength="30" required><button class="btn blue" type="submit">I HAVE PAID</button></form>
 <p class="form-msg" role="status"></p><small class="lipa-note">We check every payment against our Lipa SMS before marking your wash as paid. You can also pay at the carwash.</small></section>`;}
document.addEventListener('click',e=>{const c=e.target.closest('[data-copy]');if(!c)return;navigator.clipboard?.writeText(c.dataset.copy).then(()=>{c.textContent='Copied ✓';setTimeout(()=>c.textContent='Copy number',1800);}).catch(()=>{});});
document.addEventListener('submit',async e=>{const f=e.target.closest('.lipa-form');if(!f)return;e.preventDefault();const box=f.closest('.lipa'),m=box.querySelector('.form-msg'),btn=f.querySelector('button');
 btn.disabled=true;btn.textContent='SENDING…';m.className='form-msg';m.textContent='';
 try{const r=await fetch('/api/site/paid',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({ref:box.dataset.ref,phone:box.dataset.phone,code:f.elements.code.value})});const v=await r.json().catch(()=>({}));if(!r.ok)throw Error(v.error||'Could not send. Please try again.');
  f.remove();m.className='form-msg ok';m.textContent=`Thank you! We received code ${v.result.code}. Our team will confirm your payment shortly.`;}
 catch(x){m.className='form-msg err';m.textContent=x.message;btn.disabled=false;btn.textContent='I HAVE PAID';}});

/* ---------- contact form ---------- */
const cf=$('#contactForm');
cf.addEventListener('submit',async e=>{e.preventDefault();const m=$('.form-msg',cf),btn=$('button[type=submit]',cf),d=Object.fromEntries(new FormData(cf));m.className='form-msg';
 if((d.name||'').trim().length<2||String(d.phone||'').replace(/\D/g,'').length<9||(d.message||'').trim().length<3){m.className='form-msg err';m.textContent='Please fill in your name, phone number and message.';return;}
 btn.disabled=true;btn.textContent='SENDING…';
 try{const r=await fetch('/api/site/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(d)});const v=await r.json().catch(()=>({}));if(!r.ok)throw Error(v.error||'Could not send. Please try again.');
  cf.reset();m.className='form-msg ok';m.textContent='Thank you! We received your message and will get back to you soon.';}
 catch(x){m.className='form-msg err';m.textContent=x.message;}finally{btn.disabled=false;btn.textContent='SEND MESSAGE';}});
})();
