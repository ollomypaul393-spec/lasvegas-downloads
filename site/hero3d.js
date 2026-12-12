/* LAS VEGAS 3D hero: soap bubbles at different depths, tilt with the mouse or phone, scroll depth. No libraries. */
(function(){
const hero=document.querySelector('.h3d');if(!hero)return;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const tilt=hero.querySelector('.h3d-tilt'),ghost=hero.querySelector('.h3d-ghost span');
hero.querySelectorAll('.fc').forEach(c=>c.style.setProperty('--z',(c.dataset.z||80)+'px'));
const back=hero.querySelector('.fx-back'),front=hero.querySelector('.fx-front');
const bx=back.getContext('2d'),fx=front.getContext('2d');
let W=0,H=0,dpr=1,mx=0,my=0,tx=0,ty=0,sy=0,visible=true,bubbles=[];
function size(){const r=hero.getBoundingClientRect();dpr=Math.min(devicePixelRatio||1,2);W=r.width;H=r.height;
 for(const c of [back,front]){c.width=W*dpr;c.height=H*dpr;}bx.setTransform(dpr,0,0,dpr,0,0);fx.setTransform(dpr,0,0,dpr,0,0);
 const n=Math.round(Math.min(46,Math.max(18,W*H/26000)));bubbles=Array.from({length:n},()=>make(true));}
function make(any){const z=Math.random()*1.6+.2;return{x:Math.random()*W,y:any?Math.random()*H:H+60,z,r:(6+Math.random()*16)*z,
 v:(.18+Math.random()*.35)*z,ph:Math.random()*6.28,sw:.4+Math.random()*.8,hue:Math.random()<.25?330:200};}
function bubble(c,b,x,y){const r=b.r,soft=b.z>1.25;c.globalAlpha=soft?.35:Math.min(.9,.35+b.z*.4);
 const g=c.createRadialGradient(x-r*.35,y-r*.4,r*.1,x,y,r);
 g.addColorStop(0,'rgba(255,255,255,.95)');g.addColorStop(.25,'rgba(255,255,255,.18)');
 g.addColorStop(.8,b.hue===330?'rgba(255,160,210,.22)':'rgba(120,200,255,.25)');g.addColorStop(1,'rgba(27,163,240,.55)');
 c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,6.283);c.fill();
 c.globalAlpha*=.9;c.strokeStyle='rgba(255,255,255,.85)';c.lineWidth=Math.max(1,r*.06);c.beginPath();c.arc(x,y,r*.72,3.6,4.5);c.stroke();}
function frame(t){if(!visible){requestAnimationFrame(frame);return;}
 tx+=(mx-tx)*.06;ty+=(my-ty)*.06;
 bx.clearRect(0,0,W,H);fx.clearRect(0,0,W,H);
 for(const b of bubbles){b.y-=b.v;b.ph+=.01*b.sw;if(b.y<-60){Object.assign(b,make(false));}
  const x=b.x+Math.sin(b.ph)*14*b.z+tx*28*b.z,y=b.y+ty*18*b.z-sy*.25*b.z;
  bubble(b.z>1?fx:bx,b,x,y);}
 bx.globalAlpha=fx.globalAlpha=1;requestAnimationFrame(frame);}
function setTilt(nx,ny){mx=nx;my=ny;tilt.style.setProperty('--ry',(nx*14)+'deg');tilt.style.setProperty('--rx',(-ny*10)+'deg');}
hero.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const r=hero.getBoundingClientRect();
 setTilt((e.clientX-r.left)/r.width*2-1,(e.clientY-r.top)/r.height*2-1);});
hero.addEventListener('pointerleave',()=>setTilt(0,0));
addEventListener('deviceorientation',e=>{if(e.gamma==null)return;setTilt(Math.max(-1,Math.min(1,e.gamma/30)),Math.max(-1,Math.min(1,(e.beta-45)/30)));},{passive:true});
addEventListener('scroll',()=>{sy=scrollY;if(ghost&&sy<H*1.2)hero.style.setProperty('--gx',(sy*.6)+'px');},{passive:true});
if('IntersectionObserver' in window)new IntersectionObserver(es=>{visible=es[0].isIntersecting;}).observe(hero);
addEventListener('resize',()=>{clearTimeout(size.t);size.t=setTimeout(size,150);});
size();
if(reduce){for(const b of bubbles)bubble(b.z>1?fx:bx,b,b.x,b.y);return;}
requestAnimationFrame(frame);
})();
