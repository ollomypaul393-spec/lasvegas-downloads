/* LAS VEGAS hero: the car turns with the mouse (or the phone), the big letters slide as you scroll. No libraries. */
(function(){
const hero=document.querySelector('.arm');if(!hero)return;
const tilt=hero.querySelector('.arm-tilt');
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
function set(nx,ny){tilt.style.setProperty('--ry',(nx*16)+'deg');tilt.style.setProperty('--rx',(-ny*10)+'deg');}
hero.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const r=hero.getBoundingClientRect();
 set((e.clientX-r.left)/r.width*2-1,(e.clientY-r.top)/r.height*2-1);});
hero.addEventListener('pointerleave',()=>set(0,0));
addEventListener('deviceorientation',e=>{if(e.gamma==null)return;set(Math.max(-1,Math.min(1,e.gamma/30)),Math.max(-1,Math.min(1,(e.beta-45)/30)));},{passive:true});
addEventListener('scroll',()=>{const y=scrollY;if(y<innerHeight*1.3)hero.style.setProperty('--gx',(y*.5)+'px');},{passive:true});
})();
