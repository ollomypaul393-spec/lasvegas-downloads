'use strict';
/* LASVEGAS_CHRISTMAS_1: festive look + "Gift a wash" for the website and the customer app.
   Only does anything while Christmas is switched on in Management → Christmas 🎄. */
(()=>{
const $=(s,r=document)=>r.querySelector(s);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const tsh=n=>'TSh '+Number(n||0).toLocaleString('en-US');
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
new MutationObserver(()=>{if(S?.active&&document.querySelector('[data-lvx-cd]:empty'))paintCd();}).observe(document.documentElement,{childList:true,subtree:true});
const isApp=location.pathname.startsWith('/customer')||location.pathname==='/app'||location.pathname.startsWith('/app/');
const KEY='lvMyGifts';
let S=null;

function css(){const st=document.createElement('style');st.textContent=`
.lvx-snow{position:fixed;inset:0;pointer-events:none;z-index:45}
.lvx-ribbon{position:relative;z-index:2;display:flex;align-items:center;justify-content:center;gap:12px;flex-wrap:wrap;padding:10px 16px;background:linear-gradient(90deg,#8e0f22,#c8102e 50%,#8e0f22);color:#fff;font:600 14px/1.3 system-ui,sans-serif;text-align:center;box-shadow:inset 0 -3px 0 #d4a017}
.lvx-ribbon button,.lvx-ribbon a{border:0;border-radius:999px;padding:7px 14px;background:#fff;color:#8e0f22;font:700 13px system-ui,sans-serif;cursor:pointer;text-decoration:none}
.lvx-ribbon .gold{background:#d4a017;color:#2a1a00}
.lvx-site-ribbon{position:fixed;left:0;right:0;top:78px;z-index:49}
.lvx-cd-sec{background:linear-gradient(180deg,#101318,#1d0a10);padding:46px 20px 50px;text-align:center;color:#fff;position:relative;overflow:hidden}
.lvx-cd-title{font:800 clamp(18px,2.4vw,26px)/1.2 InterDisplay,Inter,system-ui,sans-serif;letter-spacing:.06em;text-transform:uppercase;margin-bottom:18px}
.lvx-cd-boxes{display:flex;justify-content:center;gap:clamp(8px,2vw,18px)}.lvx-cd-boxes div{min-width:clamp(66px,12vw,120px);padding:14px 8px;border-radius:18px;background:linear-gradient(160deg,#c8102e,#8e0f22);box-shadow:inset 0 -4px 0 #d4a017,0 14px 30px #0006}
.lvx-cd-boxes b{display:block;font:800 clamp(30px,6vw,58px)/1 ui-monospace,Menlo,monospace}.lvx-cd-boxes small{display:block;margin-top:6px;font:600 11px system-ui,sans-serif;letter-spacing:.14em;text-transform:uppercase;opacity:.9}
.lvx-cd-done b{display:block;font:800 clamp(28px,5vw,52px)/1.1 InterDisplay,Inter,system-ui,sans-serif}.lvx-cd-done small{display:block;margin-top:8px;font-size:15px;opacity:.85}
.x-xmas [data-lvx-cd] .lvx-cd-title{font-size:12px;margin:12px 0 8px;letter-spacing:.12em}.x-xmas .lvx-cd-boxes{justify-content:flex-start;gap:6px}.x-xmas .lvx-cd-boxes div{min-width:0;flex:1;padding:8px 4px;border-radius:12px;background:#ffffff26;box-shadow:none}
.x-xmas .lvx-cd-boxes b{font-size:22px}.x-xmas .lvx-cd-boxes small{font-size:9px;margin-top:3px}.x-xmas .lvx-cd-done{margin-top:10px}.x-xmas .lvx-cd-done b{font-size:20px}
.lvx-ribbon [data-lvx-cd]{background:#ffffff1f;border-radius:999px;padding:5px 12px;font-variant-numeric:tabular-nums}
.lvx-plan{border:2px solid #c8102e!important;background:linear-gradient(180deg,#fff7f7,#fff)!important;color:#101318!important}.lvx-plan h3{color:#c8102e!important}.lvx-plan .tag{background:#c8102e!important}
.lvx-plan .btn{background:#c8102e!important;color:#fff!important}
.lvx-gift-sec{background:radial-gradient(100% 120% at 0% 0%,#c8102e,#5c0714);color:#fff;padding:clamp(70px,9vw,110px) 0;position:relative;overflow:hidden}
.lvx-gift-in{width:min(1200px,100% - 40px);margin:0 auto;display:grid;grid-template-columns:1.2fr .8fr;gap:40px;align-items:center}
.lvx-gift-in h2{font:800 clamp(30px,4.4vw,50px)/1.05 InterDisplay,Inter,system-ui,sans-serif;margin:0 0 14px}.lvx-gift-in p{color:#ffe1e1;font-size:17px;max-width:540px}
.lvx-gift-card{background:#fff;color:#101318;border-radius:26px;padding:26px;text-align:center;box-shadow:0 30px 70px #0006;transform:rotate(-3deg)}.lvx-gift-card b{display:block;font-size:34px;color:#0a7a3d}
.lvx-btn{display:inline-flex;align-items:center;gap:8px;border:0;border-radius:999px;padding:16px 28px;background:#d4a017;color:#2a1a00;font:800 15px system-ui,sans-serif;cursor:pointer}
dialog.lvx-dlg{width:min(520px,100% - 20px);max-height:calc(100% - 20px);border:0;border-radius:26px;padding:0;overflow:auto;color:#101318;background:#fff;box-shadow:0 40px 100px #0008}
dialog.lvx-dlg::backdrop{background:#2a0309b3;backdrop-filter:blur(4px)}
.lvx-head{background:linear-gradient(120deg,#8e0f22,#c8102e);color:#fff;padding:22px 24px 18px;position:relative}.lvx-head h3{margin:0;font:800 24px system-ui,sans-serif}.lvx-head p{margin:4px 0 0;color:#ffe1e1;font-size:14px}
.lvx-x{position:absolute;right:14px;top:14px;width:36px;height:36px;border-radius:12px;border:0;background:#ffffff26;color:#fff;font-size:16px;cursor:pointer}
.lvx-body{padding:18px 24px 24px;display:grid;gap:12px;font:15px/1.45 system-ui,sans-serif}.lvx-body label{display:grid;gap:6px;font-size:13px;font-weight:600}
.lvx-body input,.lvx-body textarea{font:16px system-ui,sans-serif;padding:12px 14px;border-radius:12px;border:1.5px solid #e3e7ee;width:100%;box-sizing:border-box}
.lvx-amts{display:flex;flex-wrap:wrap;gap:8px}.lvx-amts button{flex:1 1 30%;padding:14px 8px;border-radius:14px;border:2px solid #e3e7ee;background:#fff;font:800 15px system-ui,sans-serif;cursor:pointer}.lvx-amts button.on{border-color:#c8102e;background:#fff1f1;color:#c8102e}
.lvx-go{border:0;border-radius:14px;padding:15px;background:#c8102e;color:#fff;font:800 15px system-ui,sans-serif;cursor:pointer}.lvx-go:disabled{opacity:.6}.lvx-go.alt{background:#eef2f8;color:#101318}
.lvx-body input::placeholder{text-transform:none}.lvx-err{color:#d93838;font-size:13.5px;min-height:1px;margin:0}.lvx-ok{color:#0a7a3d;font-weight:700;margin:0}.lvx-hp{position:absolute;left:-9999px}
.lvx-pay{background:#fff7e6;border-radius:16px;padding:14px;display:grid;gap:6px}.lvx-pay b.num{font:800 26px ui-monospace,monospace;color:#126BDE;letter-spacing:.06em}.lvx-pay small{color:#5d6675}
.lvx-share{display:grid;gap:8px}.lvx-share a{text-align:center;text-decoration:none}
body.lv-xmas .x-famcard:after{content:"🎄 Merry Christmas";position:absolute;top:14px;right:-38px;transform:rotate(35deg);background:#c8102e;color:#fff;font:800 10px system-ui,sans-serif;letter-spacing:.08em;padding:5px 40px;box-shadow:0 2px 8px #0005}
body.lv-xmas .x-famcard{background-image:radial-gradient(circle at 20% 30%,#ffffff22 0 2px,transparent 3px),radial-gradient(circle at 70% 60%,#ffffff1c 0 2px,transparent 3px),radial-gradient(circle at 40% 85%,#ffffff22 0 1.5px,transparent 2.5px),linear-gradient(160deg,#0a2342,#14357d 60%,#126BDE)!important;background-size:60px 60px,80px 80px,50px 50px,auto!important}
.x-xmas{margin:14px 16px 0;border-radius:22px;padding:18px;color:#fff;background:linear-gradient(130deg,#8e0f22,#c8102e 60%,#e0303f);box-shadow:0 12px 30px #c8102e40;position:relative;overflow:hidden}
.x-xmas:after{content:"🎄";position:absolute;right:-6px;bottom:-14px;font-size:84px;opacity:.25}.x-xmas b{display:block;font-size:17px}.x-xmas small{opacity:.9}
.x-xmas-row{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;position:relative;z-index:1}.x-xmas-row button{border:0;border-radius:999px;padding:9px 14px;background:#fff;color:#8e0f22;font-weight:700;cursor:pointer}.x-xmas-row button.gold{background:#d4a017;color:#2a1a00}
.x-days{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}.x-day{aspect-ratio:1;border-radius:18px;border:0;display:grid;place-items:center;align-content:center;gap:4px;font-weight:800;color:#fff;background:linear-gradient(145deg,#c8102e,#8e0f22)!important;color:#fff!important;position:relative;overflow:hidden;cursor:default;padding:6px;text-align:center}
.x-day small{font-size:10.5px;font-weight:600;opacity:.95;line-height:1.2}.x-day.locked{background:linear-gradient(145deg,#4b5565,#1f2733)!important;opacity:.75}.x-day.missed{background:#d6dce6!important;color:#7a8494!important}.x-day.opened{background:linear-gradient(145deg,#14a05a,#0a7a3d)!important}
.x-day.today{cursor:pointer;animation:lvxpulse 1.4s infinite;box-shadow:0 0 0 3px #d4a017}.x-day.today:before{content:"";position:absolute;inset:0;background:linear-gradient(90deg,transparent 45%,#d4a017 45% 55%,transparent 55%),linear-gradient(transparent 45%,#d4a017 45% 55%,transparent 55%)}.x-day.today>*{position:relative}
@keyframes lvxpulse{50%{transform:scale(1.04)}}
@media(max-width:900px){.lvx-gift-in{grid-template-columns:1fr}.lvx-gift-card{transform:none}.lvx-site-ribbon{top:78px}}
@media(prefers-reduced-motion:reduce){.x-day.today{animation:none}}`;document.head.append(st);}

function snow(){if(reduce)return;const c=document.createElement('canvas');c.className='lvx-snow';document.body.append(c);const x=c.getContext('2d');let w,h,f=[];
 const size=()=>{w=c.width=innerWidth;h=c.height=innerHeight;const n=Math.min(90,Math.round(w/14));f=Array.from({length:n},()=>({x:Math.random()*w,y:Math.random()*h,r:1+Math.random()*2.6,s:.4+Math.random()*1.1,d:Math.random()*6}));};
 size();addEventListener('resize',size);let t=0;(function tick(){t+=.01;x.clearRect(0,0,w,h);x.fillStyle='rgba(255,255,255,.85)';for(const p of f){p.y+=p.s;p.x+=Math.sin(t+p.d)*.5;if(p.y>h){p.y=-5;p.x=Math.random()*w;}x.beginPath();x.arc(p.x,p.y,p.r,0,7);x.fill();}if(!document.hidden)requestAnimationFrame(tick);else setTimeout(()=>requestAnimationFrame(tick),800);})();}

function ribbon(){if(isApp)return;const r=document.createElement('div');r.className='lvx-ribbon lvx-site-ribbon';r.innerHTML=`<span>🎄 ${esc(S.banner||'Merry Christmas from LAS VEGAS Car Wash!')}</span><span data-lvx-cd="short"></span>${S.gift?'<button type="button" data-lvx-gift class="gold">🎁 Gift a wash</button>':''}${S.package?`<a href="#pricing">✨ ${esc(S.package.name)}</a>`:''}`;document.body.append(r);}
function sitePackage(){const plans=$('#plans');if(!plans||!S.package)return;const p=S.package;const card=document.createElement('article');card.className='plan lvx-plan in';
 card.innerHTML=`<span class="tag">🎄 Christmas special</span><h3>${esc(String(p.name)===String(p.name).toUpperCase()?String(p.name).toLowerCase().replace(/(^|\s)\S/g,c=>c.toUpperCase()):p.name)}</h3><p class="desc">${esc(p.desc)}</p>${p.price?`<div class="price">${esc(/^\d[\d,. ]*$/.test(p.price)?'TSh '+p.price:p.price)}</div><div class="per">Christmas price</div>`:'<div class="price ask">Price on request</div><div class="per">Ask us for your vehicle</div>'}<ul>${p.items.map(i=>`<li>${esc(i)}</li>`).join('')}</ul><button class="btn" data-book data-pkg="${esc(p.name)}" data-svc="${esc(p.serviceId||'')}">Book Christmas Shine</button>`;
 const put=()=>{if(!plans.querySelector('.lvx-plan')&&plans.children.length){plans.prepend(card);plans.style.gridTemplateColumns='repeat(auto-fit,minmax(260px,1fr))';}};put();new MutationObserver(put).observe(plans,{childList:true});}
function siteGiftSection(){if(!S.gift)return;const app=$('#app');if(!app)return;const sec=document.createElement('section');sec.className='lvx-gift-sec';sec.id='gift';
 sec.innerHTML=`<div class="lvx-gift-in"><div><p style="font-weight:600;color:#ffd166;margin:0 0 12px">🎁 Christmas gift</p><h2>Give the gift of a sparkling car</h2><p>Buy a LAS VEGAS gift voucher for family, friends or your team. They get a festive gift card with a QR to use at the carwash.</p><button class="lvx-btn" data-lvx-gift>🎁 Gift a wash</button></div>
 <div class="lvx-gift-card"><img src="site/img/logo.png" alt="" width="64" style="border-radius:12px"><p style="color:#c8102e;letter-spacing:.2em;font-weight:800;margin:8px 0 0">A CHRISTMAS GIFT</p><b>${tsh(S.gift.amounts[Math.min(1,S.gift.amounts.length-1)])}</b><small>Valid ${S.gift.validDays} days · used at LAS VEGAS</small></div></div>`;app.before(sec);}

// ---------- Countdown to Christmas and New Year ----------
function countdown(){if(!S?.christmasAt)return null;const now=Date.now(),c=S.christmasAt,n=S.newYearAt,y=new Date(n+3*3600e3).getUTCFullYear();
 if(now<c)return {title:'Countdown to Christmas',emoji:'🎄',ms:c-now};
 if(now<c+864e5)return {done:'🎄 Merry Christmas!',sub:'From all of us at LAS VEGAS Car Wash'};
 if(now<n)return {title:'Countdown to New Year '+y,emoji:'🎆',ms:n-now};
 if(now<n+864e5)return {done:'🎆 Happy New Year '+y+'!',sub:'Thank you for shining with LAS VEGAS'};return null;}
const parts=ms=>{const t=Math.max(0,Math.floor(ms/1000));return [Math.floor(t/86400),Math.floor(t%86400/3600),Math.floor(t%3600/60),t%60];};
const pad=n=>String(n).padStart(2,'0');
function paintCd(){const c=countdown();document.querySelectorAll('[data-lvx-cd]').forEach(el=>{const kind=el.dataset.lvxCd;if(!c){el.hidden=true;return;}el.hidden=false;
 if(c.done){el.innerHTML=kind==='short'?`<b>${esc(c.done)}</b>`:`<div class="lvx-cd-done"><b>${esc(c.done)}</b><small>${esc(c.sub)}</small></div>`;return;}
 const [d,h,m,sec]=parts(c.ms);
 if(kind==='short'){el.innerHTML=`${c.emoji} <b>${d}d ${pad(h)}h ${pad(m)}m ${pad(sec)}s</b> ${c.title.replace('Countdown to','to')}`;return;}
 el.innerHTML=`<div class="lvx-cd-title">${c.emoji} ${esc(c.title)}</div><div class="lvx-cd-boxes">${[[d,'Days'],[h,'Hours'],[m,'Minutes'],[sec,'Seconds']].map(([v,l],i)=>`<div><b>${i?pad(v):v}</b><small>${l}</small></div>`).join('')}</div>`;});}
function siteCountdown(){const home=document.getElementById('home');if(!home||!countdown())return;const sec=document.createElement('section');sec.className='lvx-cd-sec';sec.innerHTML='<div data-lvx-cd="big"></div>';home.after(sec);}

// ---------- Gift a wash dialog ----------
async function authHeader(){try{if(window.pcUser){const t=await window.pcUser.getIdToken();return {Authorization:'Bearer '+t};}}catch{}return {};}
function saveMine(g){try{const l=JSON.parse(localStorage.getItem(KEY)||'[]').filter(x=>x.code!==g.code);l.unshift({code:g.code,link:g.link,toName:g.toName,amount:g.amount,phone:g.fromPhone,at:Date.now()});localStorage.setItem(KEY,JSON.stringify(l.slice(0,20)));}catch{}}
function openGift(){if(!S?.gift)return;let d=$('#lvxGift');if(!d){d=document.createElement('dialog');d.id='lvxGift';d.className='lvx-dlg';document.body.append(d);d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-lvx-close]'))d.close();});}
 let amount=S.gift.amounts[Math.min(1,S.gift.amounts.length-1)];
 d.innerHTML=`<div class="lvx-head"><h3>🎁 Gift a wash</h3><p>A festive LAS VEGAS gift voucher, valid ${S.gift.validDays} days.</p><button class="lvx-x" data-lvx-close aria-label="Close">✕</button></div>
 <form class="lvx-body" id="lvxGiftForm"><div><b style="font-size:13px">Gift amount</b><div class="lvx-amts">${S.gift.amounts.map(a=>`<button type="button" data-amt="${a}" class="${a===amount?'on':''}">${tsh(a)}</button>`).join('')}</div></div>
 <label>Who is the gift for?<input name="toName" maxlength="60" placeholder="e.g. Mama Asha" required></label>
 <label>Their phone (optional)<input name="toPhone" type="tel" maxlength="24" placeholder="0754 123 456"></label>
 <label>Your name<input name="fromName" maxlength="60" autocomplete="name" required></label>
 <label>Your phone<input name="fromPhone" type="tel" maxlength="24" autocomplete="tel" placeholder="0754 123 456" required></label>
 <label>Message (optional)<textarea name="message" rows="2" maxlength="240" placeholder="Merry Christmas! Enjoy a sparkling car 🎄"></textarea></label>
 <input class="lvx-hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
 <p class="lvx-err" role="alert"></p><button class="lvx-go" type="submit">Continue to payment · <span id="lvxAmt">${tsh(amount)}</span></button></form>`;
 d.querySelectorAll('[data-amt]').forEach(b=>b.onclick=()=>{amount=Number(b.dataset.amt);d.querySelectorAll('[data-amt]').forEach(x=>x.classList.toggle('on',x===b));$('#lvxAmt').textContent=tsh(amount);});
 $('#lvxGiftForm').onsubmit=async e=>{e.preventDefault();const f=e.target,btn=f.querySelector('.lvx-go'),err=f.querySelector('.lvx-err');err.textContent='';btn.disabled=true;
  try{const body={amount,...Object.fromEntries(new FormData(f))};const r=await fetch('/api/gift/buy',{method:'POST',headers:{'Content-Type':'application/json',...await authHeader()},body:JSON.stringify(body)});const v=await r.json().catch(()=>({}));if(!r.ok)throw Error(v.error||'Please try again.');
   saveMine(v.result);payStep(d,v.result);}catch(x){err.textContent=x.message;btn.disabled=false;}};
 d.showModal?d.showModal():d.setAttribute('open','');}
function shareText(g){return `🎄 Merry Christmas ${g.toName}! I got you a LAS VEGAS Car Wash gift of ${tsh(g.amount)}. Open your gift: ${window.LV_API||location.origin}${g.link}`;}
function payStep(d,g){const L=g.lipa||{};const wa=String(g.toPhone||'').replace(/\D/g,'').replace(/^0(\d{9})$/,'255$1');
 d.innerHTML=`<div class="lvx-head"><h3>Almost done! 🎄</h3><p>Gift for ${esc(g.toName)} · ${tsh(g.amount)} · code ${esc(g.code)}</p><button class="lvx-x" data-lvx-close aria-label="Close">✕</button></div>
 <div class="lvx-body">${L.on?`<div class="lvx-pay"><small>PAY TO OUR LIPA NAMBA · ${esc(L.networkName||'')}</small><b class="num">${esc(L.number)}</b>${L.name?`<small>${esc(L.name)}</small>`:''}
  <small>Dial your mobile money menu (${(L.ussd||[]).map(u=>`${esc(u[0])} <b>${esc(u[1])}</b>`).join(' · ')}), choose <b>Lipa kwa simu</b>, enter <b>${esc(L.number)}</b> and <b>${tsh(g.amount)}</b>.</small></div>
  <form id="lvxPaid" style="display:grid;gap:8px"><label>Transaction code from your SMS<input name="tx" maxlength="30" placeholder="e.g. QK72H8XY1" autocapitalize="characters" required></label><button class="lvx-go" type="submit">I HAVE PAID</button><p class="lvx-err" role="alert"></p></form>
  <p style="text-align:center;color:#5d6675;font-size:13px;margin:0">Or pay at the carwash with code <b>${esc(g.code)}</b>.</p>`:`<div class="lvx-pay"><b>Pay at LAS VEGAS Car Wash</b><small>Tell the cashier your gift code <b>${esc(g.code)}</b> and pay ${tsh(g.amount)}. The gift opens as soon as it is paid.</small></div>`}
  <div class="lvx-share"><b style="font-size:13px">Send the gift</b><small style="color:#5d6675">Share the link now. It shows the gift QR as soon as your payment is confirmed.</small>
   <a class="lvx-go" style="background:#25d366" target="_blank" rel="noopener" href="https://wa.me/${wa}?text=${encodeURIComponent(shareText(g))}">Send on WhatsApp</a>
   <a class="lvx-go alt" target="_blank" rel="noopener" href="${esc(g.link)}">Open the gift card</a></div></div>`;
 const pf=$('#lvxPaid');if(pf)pf.onsubmit=async e=>{e.preventDefault();const err=pf.querySelector('.lvx-err'),btn=pf.querySelector('.lvx-go');btn.disabled=true;err.textContent='';
  try{const r=await fetch('/api/gift/paid',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({code:g.code,phone:g.fromPhone,tx:pf.tx.value})});const v=await r.json().catch(()=>({}));if(!r.ok)throw Error(v.error||'Please try again.');
   pf.outerHTML='<p class="lvx-ok">Thank you! We received your code. The gift opens as soon as LAS VEGAS confirms the payment.</p>';}catch(x){err.textContent=x.message;btn.disabled=false;}};}
document.addEventListener('click',e=>{if(e.target.closest('[data-lvx-gift]')){e.preventDefault();openGift();}});


// LASVEGAS_FIREWORKS_1: fireworks over the page on Christmas Day and New Year's Day (once per visit, ~8 s),
// and again the moment the countdown reaches zero while someone is watching.
function fireworks(secs=8){if(matchMedia('(prefers-reduced-motion:reduce)').matches||document.getElementById('lvxFw'))return;
 const c=document.createElement('canvas');c.id='lvxFw';c.setAttribute('aria-hidden','true');c.style.cssText='position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:9999';document.body.appendChild(c);
 const x=c.getContext('2d'),R=Math.min(1.5,devicePixelRatio||1);let W,H;const size=()=>{W=innerWidth;H=innerHeight;c.width=W*R;c.height=H*R;x.setTransform(R,0,0,R,0,0);};size();addEventListener('resize',size);
 const C=['#ffd55a','#ff5b7f','#7fd3ff','#9bff8f','#ffffff','#c49bff','#1ea7ff'],end=Date.now()+secs*1000;let rk=[],sp=[],next=0;
 (function f(){const t=Date.now();if(t<end&&t>next){rk.push({x:W*(.15+Math.random()*.7),y:H,vx:(Math.random()-.5)*1.4,vy:-(H*.011+Math.random()*H*.004),c:C[Math.random()*C.length|0]});next=t+260+Math.random()*420;}
  x.globalCompositeOperation='destination-out';x.fillStyle='rgba(0,0,0,.25)';x.fillRect(0,0,W,H);x.globalCompositeOperation='lighter';
  for(const r of rk){r.x+=r.vx;r.y+=r.vy;r.vy+=H*.00012;x.fillStyle=r.c;x.beginPath();x.arc(r.x,r.y,2,0,6.283);x.fill();if(r.vy>=-1||r.y<H*.2){r.d=1;const n=60+Math.random()*50|0;for(let i=0;i<n;i++){const a=6.283*i/n,s=1+Math.random()*3.4;sp.push({x:r.x,y:r.y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:1,c:Math.random()<.5?r.c:C[Math.random()*C.length|0]});}}}
  rk=rk.filter(r=>!r.d);for(const p of sp){p.x+=p.vx;p.y+=p.vy;p.vx*=.985;p.vy=p.vy*.985+.045;p.l-=.016;x.globalAlpha=Math.max(0,p.l);x.fillStyle=p.c;x.beginPath();x.arc(p.x,p.y,1.7,0,6.283);x.fill();}x.globalAlpha=1;sp=sp.filter(p=>p.l>0);
  if(t<end||rk.length||sp.length)requestAnimationFrame(f);else{c.remove();removeEventListener('resize',size);}})();}
let lvxFwState=null;
function fireworksCheck(){const c=countdown(),k=c?.done?c.done:'';if(lvxFwState===null){lvxFwState=k;if(k){let seen='';try{seen=sessionStorage.getItem('lvxFw')||'';}catch{}if(seen!==k){fireworks(8);try{sessionStorage.setItem('lvxFw',k);}catch{}}}return;}
 if(k&&k!==lvxFwState){fireworks(12);try{sessionStorage.setItem('lvxFw',k);}catch{}}lvxFwState=k;}
window.LVSeason={get:()=>S,openGift,countdown:()=>countdown(),fireworks};
fetch('/site/season.json',{cache:'no-cache'}).then(r=>r.json()).then(v=>{S=v;if(!v.active)return;document.body.classList.add('lv-xmas');css();snow();if(!isApp){ribbon();siteCountdown();sitePackage();siteGiftSection();}paintCd();setInterval(paintCd,1000);fireworksCheck();setInterval(fireworksCheck,1000);
 try{if(typeof window.render==='function'&&isApp)window.render();}catch{}}).catch(()=>{});
})();
