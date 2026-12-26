// ---------- old phones, old iPads and old browsers: missing features, and lighter shapes ----------
// Runs first. Everything here is skipped where the browser already has it.
if(typeof globalThis==='undefined')window.globalThis=window;
if(!Array.prototype.flat)Object.defineProperty(Array.prototype,'flat',{value(d=1){const o=[];for(const x of this)if(Array.isArray(x)&&d>0)o.push(...x.flat(d-1));else o.push(x);return o}});
if(!Array.prototype.flatMap)Object.defineProperty(Array.prototype,'flatMap',{value(f,t){return this.map(f,t).flat()}});
if(!Object.fromEntries)Object.fromEntries=L=>{const o={};for(const[k,v]of L)o[k]=v;return o};
if(!Blob.prototype.arrayBuffer)Blob.prototype.arrayBuffer=function(){return new Response(this).arrayBuffer()};
// iOS 12 has no pointer events: make them from touches
if(!window.PointerEvent&&!('onpointerdown'in window)){const mk=(n,to)=>addEventListener(n,e=>{const t=e.changedTouches[0];if(!t)return;const p=new Event(to,{bubbles:true,cancelable:true});p.clientX=t.clientX;p.clientY=t.clientY;p.pointerType='touch';p.pointerId=t.identifier;t.target.dispatchEvent(p);if(p.defaultPrevented&&e.cancelable)e.preventDefault()},{passive:false,capture:true});mk('touchstart','pointerdown');mk('touchmove','pointermove');mk('touchend','pointerup');mk('touchcancel','pointerup');Element.prototype.setPointerCapture=()=>{}}
// what this machine can do. LITE: a phone or tablet. WEAK: an old one, or a very old computer
const LITE=matchMedia('(pointer: coarse)').matches&&!matchMedia('(any-pointer: fine)').matches;
const GL2=(()=>{try{return!!document.createElement('canvas').getContext('webgl2')}catch(e){return false}})();
const WEAK=!GL2||(navigator.deviceMemory||8)<=(LITE?3:2)||(LITE&&/Android/.test(navigator.userAgent)&&(navigator.hardwareConcurrency||8)<=4);
{const d=document.createElement('div');d.style.cssText='display:flex;flex-direction:column;row-gap:1px;position:absolute;visibility:hidden';d.append(document.createElement('div'),document.createElement('div'));document.body.append(d);if(d.scrollHeight!==1)document.documentElement.classList.add('nogap');d.remove()}
// fewer corners on round shapes: on a small screen nobody sees it, and a phone draws about half
if(LITE){const q=(n,k,m)=>n===undefined?n:Math.max(Math.min(n,m),Math.ceil(n*k)),K=WEAK?.5:.65;
 const wrap=(n,f)=>{const A=THREE[n];if(A)THREE[n]=class extends A{constructor(...a){super(...f(a))}}};
 wrap('SphereGeometry',a=>{a[1]=q(a[1]===undefined?32:a[1],K,8);a[2]=q(a[2]===undefined?16:a[2],K,6);return a});
 wrap('CapsuleGeometry',a=>{a[2]=q(a[2]===undefined?4:a[2],.5,3);a[3]=q(a[3]===undefined?8:a[3],K,8);return a});
 wrap('TorusGeometry',a=>{a[2]=q(a[2]===undefined?8:a[2],K,5);a[3]=q(a[3]===undefined?6:a[3],K,8);return a});
 wrap('CylinderGeometry',a=>{a[3]=q(a[3]===undefined?8:a[3],.8,9);return a})}
