/* LAS VEGAS hero + showcase: intro, car turns with the mouse/phone, letters slide on scroll, sideways showcase. No libraries. */
(function(){
const xt=document.querySelector('.xtree[data-until]');if(xt&&new Date()>new Date(xt.dataset.until+'T23:59:59'))xt.hidden=true;
})();
(function(){
const hero=document.querySelector('.arm');if(!hero)return;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const tilt=hero.querySelector('.arm-tilt');
const car=hero.querySelector('#heroCar');
const go=()=>requestAnimationFrame(()=>hero.classList.add('go'));
if(reduce||!car||car.complete)go();else{car.addEventListener('load',go,{once:true});car.addEventListener('error',go,{once:true});setTimeout(go,1500);}
/* showcase */
const show=document.querySelector('.show'),track=show&&show.querySelector('.show-track'),cards=show?[...show.querySelectorAll('.show-card')]:[],count=show&&show.querySelector('.show-count b');
function setOn(i){cards.forEach((c,k)=>c.classList.toggle('on',k===i));if(count)count.textContent=String(i+1).padStart(2,'0');}
if(cards.length)setOn(0);
const wide=()=>innerWidth>900;
function showScroll(){if(!show||!wide())return;const r=show.getBoundingClientRect(),total=show.offsetHeight-innerHeight;
 const p=Math.min(1,Math.max(0,-r.top/total)),last=track.lastElementChild,max=Math.max(0,last.offsetLeft+last.offsetWidth+Math.max(32,(innerWidth-1280)/2)+40-innerWidth);
 track.style.transform=`translateX(${-p*max}px)`;
 const mid=innerWidth/2;let best=0,bd=1e9;cards.forEach((c,k)=>{const b=c.getBoundingClientRect(),d=Math.abs(b.left+b.width/2-mid);if(d<bd){bd=d;best=k;}});setOn(best);}
if(track&&!wide())track.addEventListener('scroll',()=>{const mid=track.scrollLeft+track.clientWidth/2;let best=0,bd=1e9;cards.forEach((c,k)=>{const d=Math.abs(c.offsetLeft+c.offsetWidth/2-mid);if(d<bd){bd=d;best=k;}});setOn(best);},{passive:true});
let tick=false;
addEventListener('scroll',()=>{if(tick)return;tick=true;requestAnimationFrame(()=>{const y=scrollY;
 if(!reduce&&y<innerHeight*1.3)hero.style.setProperty('--gx',(y*.5)+'px');showScroll();tick=false;});},{passive:true});
addEventListener('resize',showScroll);showScroll();
if(reduce)return;
function set(nx,ny){tilt.style.setProperty('--ry',(nx*16)+'deg');tilt.style.setProperty('--rx',(-ny*10)+'deg');}
hero.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const r=hero.getBoundingClientRect();
 set((e.clientX-r.left)/r.width*2-1,(e.clientY-r.top)/r.height*2-1);});
hero.addEventListener('pointerleave',()=>set(0,0));
addEventListener('deviceorientation',e=>{if(e.gamma==null)return;set(Math.max(-1,Math.min(1,e.gamma/30)),Math.max(-1,Math.min(1,(e.beta-45)/30)));},{passive:true});
})();
