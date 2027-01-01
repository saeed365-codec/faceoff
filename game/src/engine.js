// ---------- renderer, effects, icons ----------
const G={match:null,time:0,fps:60,auto:1,touch:false,lite:LITE,slow:0,noSh:0,wantNoSh:0};
try{G.auto=clamp(+localStorage.getItem('faceoff-auto')||(WEAK?.6:G.lite?.8:1),.4,1);G.noSh=G.wantNoSh=+localStorage.getItem('faceoff-nosh')||0}catch(e){}
const TEAMC=['#2e6bff','#f2503b'];
const canvas=document.getElementById('view');
const renderer=new T.WebGLRenderer({canvas,antialias:S.set.gfx!=='potato'&&!(G.lite&&(devicePixelRatio||1)>2.4),powerPreference:'high-performance',stencil:false});
renderer.outputEncoding=T.sRGBEncoding;renderer.autoClear=false;/* asking for the report of every effect makes the game wait for it */renderer.debug.checkShaderErrors=!!window.FO_CHECK;renderer.shadowMap.type=G.lite?T.PCFShadowMap:T.PCFSoftShadowMap;renderer.shadowMap.autoUpdate=false;
const scene=new T.Scene(),cam=new T.PerspectiveCamera(60,1,.08,300),vmScene=new T.Scene(),vmCam=new T.PerspectiveCamera(52,1,.01,10);
const vmHemi=new T.HemisphereLight('#ffffff','#a89c90',.9),vmSun=new T.DirectionalLight('#fff4e0',1.1);vmSun.position.set(2,4,3);vmScene.add(vmHemi,vmSun);
let W=1,H=1;
// Shadows are never switched during a match (that rebuilds every shader and causes a hitch). The automatic mode trades pixels first, then shadow refresh rate.
function applyGraphics(){const o=S.set,g=GRAPHICS[o.gfx];W=innerWidth;H=innerHeight;const cu=o.gfx==='custom';let sc=(cu?o.cScale/100:g.scale)*(g.auto||LITE&&!g.real&&!cu?G.auto:1);const dpr=devicePixelRatio||1,base=RES[o.res].h?RES[o.res].h/Math.min(H,W<H?W:H):Math.min(dpr,G.lite?1.6:2);
 const pr=clamp(base*sc,.2,4);if(renderer.getPixelRatio()!==pr)renderer.setPixelRatio(pr);const z=renderer.getSize(new T.Vector2());if(z.x!==W||z.y!==H)renderer.setSize(W,H,false);let sh=!G.noSh&&o.shadows&&!o.oShadow&&(cu?+o.cShadow:g.sh);if(sh&&G.lite&&!cu)sh=Math.min(sh,1024);renderer.shadowMap.enabled=!!sh;
 G.shadowEvery=!sh?0:G.lite?(G.auto<.7?4:3):g.auto?(G.auto<.6?3:G.auto<.8?2:1):1;
 if(G.match){const s=G.match.map.sun;s.castShadow=!!sh;if(sh&&s.shadow.mapSize.x!==sh){s.shadow.mapSize.set(sh,sh);if(s.shadow.map){s.shadow.map.dispose();s.shadow.map=null}}}renderer.shadowMap.needsUpdate=true;
 cam.aspect=vmCam.aspect=W/H;cam.updateProjectionMatrix();vmCam.fov=W<H?70:52;vmCam.updateProjectionMatrix()}
{const f=()=>{G.dirty=performance.now()+50;if(G.touch){const u=innerHeight>innerWidth;if(u!==G.upright){G.upright=u;$('tbs').innerHTML=touchButtons()}}};addEventListener('resize',f);addEventListener('orientationchange',()=>{f();setTimeout(f,250)})}
// Windows, a phone or a driver can take the graphics card away after a while. Then everything is built again and the match goes on
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();G.lost=1;Shots.lost();const n=$('glost');if(n)n.hidden=false});
canvas.addEventListener('webglcontextrestored',()=>{G.lost=0;const n=$('glost');if(n)n.hidden=true;ENV=studioEnv();envTex=null;for(const k in WARM)delete WARM[k];setEnv(G.match?G.match.map:null);renderer.outputEncoding=T.sRGBEncoding;G.dirty=1;if(G.match){const s=G.match.map.sun.shadow;if(s.map){s.map.dispose();s.map=null}}});
// Automatic quality. It lowers the picture quickly when the computer cannot keep up, and raises it slowly.
// A level that turned out too heavy is tried again later and later, so the picture does not keep changing size
const Auto={low:0,high:0,wait:6,hold:0,
 tick(fps){const tg=Math.min(+S.set.fps||60,60),o=G.auto;if(this.hold>0){this.hold--;return}
  if(fps<tg*.8){this.high=0;if(++this.low<2)return;this.low=0;this.hold=2;if(this.up&&performance.now()-this.up<25e3)this.wait=Math.min(180,this.wait*2.5);G.auto=Math.max(.4,Math.round((o-(fps<tg*.55?.2:.1))*100)/100);if(o<=.41&&fps<tg*.7&&++G.slow>2&&!G.wantNoSh){G.wantNoSh=1;try{localStorage.setItem('faceoff-nosh','1')}catch(e){}}}
  else if(fps>tg*.96&&o<1){this.low=0;if(++this.high<this.wait)return;this.high=0;this.hold=2;this.up=performance.now();G.auto=Math.min(1,Math.round((o+.1)*100)/100)}else this.low=0;
  if(o!==G.auto){applyGraphics();try{localStorage.setItem('faceoff-auto',G.auto)}catch(e){}}}};
// soft studio light that makes metal look like metal
function studioEnv(){const p=new T.PMREMGenerator(renderer),s=new T.Scene();s.background=new T.Color('#3b3f47');const b=(c,i,x,y,z,w,h)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i),side:T.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);s.add(m)};b('#fff6e6',5,0,9,2,12,7);b('#cfe0ff',2.4,-9,3,0,5,9);b('#ffe2c2',2.6,9,2,3,4,9);b('#ffffff',1.6,0,2,-9,9,2);b('#6b5a4a',1,0,-8,0,16,16);const t=p.fromScene(s,.03).texture;p.dispose();return t}
ENV=studioEnv();
let envTex=null;function setEnv(map){scene.environment=null;if(map&&map.real)Real.env(map);else if(envTex){envTex.dispose();envTex=null}for(const k in gunMats)gunMats[k].envMap=envTex||ENV;const r=!!envTex;FX.mesh.material.color.setScalar(r?1.7:1);FX.tr.material.color.setScalar(r?4:1);vmSun.intensity=r?2:1.1;vmHemi.intensity=r?.35:.9;if(!r)Post.free()}

// instanced particles and bullet trails. Only the live ones are written and drawn
const FX={N:G.lite?360:700,p:[],B:G.lite?90:160,n:0,
 init(){const g=new T.BoxGeometry(1,1,1);this.mesh=new T.InstancedMesh(g,new T.MeshBasicMaterial({color:'#fff'}),this.N);this.mesh.frustumCulled=false;const c=new T.Color('#fff');for(let i=0;i<this.N;i++){this.p.push({life:0,v:V3(),x:V3(),s:0,g:0,m:1,c:new T.Color(),r:i});this.mesh.setColorAt(i,c)}this.tr=new T.InstancedMesh(g,new T.MeshBasicMaterial({color:'#fff'}),this.B);this.tr.frustumCulled=false;for(let i=0;i<this.B;i++)this.tr.setColorAt(i,c);for(const m of[this.mesh,this.tr]){m.instanceMatrix.setUsage(T.DynamicDrawUsage);m.instanceColor.setUsage(T.DynamicDrawUsage);m.matrixAutoUpdate=false}this.d=new T.Object3D();this.c=new T.Color();this.clear()},
 clear(){this.n=0;this.mesh.count=this.tr.count=0;this.mesh.visible=this.tr.visible=false},
 add(x,v,col,s=.07,life=.6,g=14,px=0){let p;if(this.n<this.N)p=this.p[this.n++];else p=this.p[Math.random()*this.N|0];p.x.copy(x);p.v.copy(v);p.s=s;p.life=p.m=life;p.g=g;p.px=px;p.c.set(col)},
 burst(x,n,cols,v,g,s=.08,life=.8){const d=fxV;if(G.lite)n=Math.ceil(n*.6);for(let i=0;i<n;i++){d.set(rnd(-1,1),rnd(-.4,1.2),rnd(-1,1)).normalize().multiplyScalar(v*rnd(.3,1));this.add(x,d,pick(cols),s*rnd(.5,1.4),life*rnd(.5,1.2),g)}},
 update(dt){const d=this.d,P=this.p;for(let i=0;i<this.n;){const p=P[i];p.life-=dt;if(p.life<=0){this.n--;P[i]=P[this.n];P[this.n]=p;continue}p.v.y-=p.g*dt;p.x.addScaledVector(p.v,dt);if(p.x.y<.03){p.x.y=.03;p.v.y*=-.35;p.v.x*=.7;p.v.z*=.7}if(p.px){const u=p.s;d.position.set(Math.round(p.x.x/u)*u,Math.round(p.x.y/u)*u,Math.round(p.x.z/u)*u);d.rotation.set(0,0,0);d.scale.setScalar(u*Math.ceil(Math.min(1,p.life/p.m*2)*3)/3)}else{d.position.copy(p.x);d.rotation.set(p.life*7,p.life*5+p.r,0);d.scale.setScalar(p.s*Math.min(1,p.life/p.m*2))}d.updateMatrix();d.matrix.toArray(this.mesh.instanceMatrix.array,i*16);p.c.toArray(this.mesh.instanceColor.array,i*3);i++}
  const m=this.mesh;m.count=this.n;m.visible=this.n>0;if(this.n){m.instanceMatrix.updateRange.count=this.n*16;m.instanceColor.updateRange.count=this.n*3;m.instanceMatrix.needsUpdate=m.instanceColor.needsUpdate=true}}
},fxV=V3();FX.init();

// small pictures of weapons, characters and maps
const icons={};
// The graphics card draws the picture and hands it over when it is ready. Waiting for it would stop the game for a moment
const Shots={L:[],pend:{},ask:{},
 // pixels to a small picture with smooth edges
 cut(px,w,h,w0,h0,jpg,cb){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d'),im=x.createImageData(w,h);for(let y=0;y<h;y++)im.data.set(px.subarray((h-1-y)*w*4,(h-y)*w*4),y*w*4);if(!jpg)for(let i=0,d=im.data;i<d.length;i+=4){const a=d[i+3];if(a&&a<255){const q=255/a;d[i]*=q;d[i+1]*=q;d[i+2]*=q}}x.putImageData(im,0,0);const e=document.createElement('canvas');e.width=w0;e.height=h0;const y=e.getContext('2d');y.imageSmoothingQuality='high';y.drawImage(c,0,0,w0,h0);const ty=jpg?'image/jpeg':'image/png';
  if(!cb||!e.toBlob)return cb?cb(e.toDataURL(ty,.8)):e.toDataURL(ty,.8);e.toBlob(b=>{const r=new FileReader();r.onload=()=>cb(r.result);r.readAsDataURL(b)},ty,.8)},
 done(key,u){delete this.pend[key];icons[key]=u;for(const e of document.querySelectorAll(`img[data-k="${key}"]`)){e.src=u;e.removeAttribute('data-k')}},
 tick(ms){const t=performance.now();while(this.L.length&&this.take()&&performance.now()-t<ms);},
 take(){const q=this.L[0],g=renderer.getContext(),s=g.clientWaitSync(q.f,0,0);if(s===g.TIMEOUT_EXPIRED&&q.n++<240)return false;this.L.shift();const px=new Uint8Array(q.w*q.h*4);g.bindBuffer(g.PIXEL_PACK_BUFFER,q.b);g.getBufferSubData(g.PIXEL_PACK_BUFFER,0,px);g.bindBuffer(g.PIXEL_PACK_BUFFER,null);g.deleteBuffer(q.b);g.deleteSync(q.f);this.cut(px,q.w,q.h,q.w0,q.h0,q.jpg,u=>this.done(q.key,u));return true},
 lost(){this.L=[];this.pend={};this.ask={}}};
function snap3D(sc,ca,w0,h0,jpg,key){const z=G.lite?1.5:2,w=Math.round(w0*z),h=Math.round(h0*z),rt=new T.WebGLRenderTarget(w,h);rt.texture.encoding=T.sRGBEncoding;const en=renderer.shadowMap.enabled;renderer.shadowMap.enabled=false;renderer.setRenderTarget(rt);renderer.setClearColor(0,0);renderer.clear();renderer.render(sc,ca);let out=BLANK;
 if(key&&GL2){const g=renderer.getContext(),b=g.createBuffer();g.bindBuffer(g.PIXEL_PACK_BUFFER,b);g.bufferData(g.PIXEL_PACK_BUFFER,w*h*4,g.STREAM_READ);g.readPixels(0,0,w,h,g.RGBA,g.UNSIGNED_BYTE,0);g.bindBuffer(g.PIXEL_PACK_BUFFER,null);const f=g.fenceSync(g.SYNC_GPU_COMMANDS_COMPLETE,0);g.flush();Shots.pend[key]=1;Shots.L.push({key,b,f,w,h,w0,h0,jpg,n:0})}
 else{const px=new Uint8Array(w*h*4);renderer.readRenderTargetPixels(rt,0,0,w,h,px);out=Shots.cut(px,w,h,w0,h0,jpg);if(key)icons[key]=out}
 renderer.setRenderTarget(null);renderer.setClearColor(0,1);renderer.shadowMap.enabled=en;rt.dispose();return out}
// pictures not made yet are filled in a few per frame, so menus open at once
const picQ=[];const BLANK='data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';
function pic(key,make,cls=''){if(icons[key])return`<img alt="" ${cls} src="${icons[key]}">`;if(!Shots.pend[key]&&!Shots.ask[key]){Shots.ask[key]=1;picQ.push([key,make])}return`<img alt="" ${cls} data-k="${key}" src="${BLANK}">`}
function picTick(ms){Shots.tick(ms);const t=performance.now();while(picQ.length&&Shots.L.length<12&&performance.now()-t<ms){const[n,f]=picQ.shift();delete Shots.ask[n];if(n&&!document.querySelector(`img[data-k="${n}"]`))continue;const s=f();if(n&&s&&s!==BLANK)Shots.done(n,s)}}
function litScene(){const s=new T.Scene();s.add(new T.HemisphereLight('#fff','#b5aaa2',.95));const l=new T.DirectionalLight('#fff',.95);l.position.set(3,5,4);s.add(l);return s}
const wKey=(id,g)=>id+(g.skin||'none')+(g.wrap||'none')+(S.set.oWraps?'o':''),weaponPic=(id,gear)=>{gear=gear||gearOf(id);return pic(wKey(id,gear),()=>weaponIcon(id,gear))},charPic=id=>pic('c'+id,()=>charIcon(id)),mapPic=id=>MAP_PIC[id]?`<img alt="" src="${MAP_PIC[id]}">`:pic('m'+id,()=>mapIcon(id));
function weaponIcon(id,gear){gear=gear||gearOf(id);const k=wKey(id,gear);if(icons[k]||Shots.pend[k])return icons[k]||BLANK;const s=litScene(),g=buildWeapon(id,{...gear,charm:'none'}),b=g.userData.box,c=b.getCenter(V3()),z=b.getSize(V3());s.add(g);const h=Math.max(z.y*1.05,z.z/2,z.x)*.56,ca=new T.OrthographicCamera(-h*2,h*2,h,-h,.01,10);const u=WEAPONS[id].util;if(metaOf(id).style==='shield')ca.position.set(c.x+1.7,c.y+.5,c.z-3);else ca.position.set(c.x+3,c.y+(u?1.4:.45),c.z-(u?1.6:.7));ca.lookAt(c);const u2=snap3D(s,ca,256,128,0,k);if(!G.match)g.traverse(q=>q.isMesh&&q.geometry.dispose());return u2}
function charIcon(id){const k='c'+id;if(icons[k]||Shots.pend[k])return icons[k]||BLANK;const s=litScene(),g=buildCharacter(id);poseCharacter(g,{t:0});s.add(g);const ca=new T.PerspectiveCamera(26,1,.1,20);g.updateMatrixWorld(true);const top=Math.max(2,new T.Box3().setFromObject(g.userData.P.head).max.y+.05),h=(top-.84)/1.16,cy=(top+.84)/2;ca.position.set(.8*h,cy+.23*h,-2.4*h);ca.lookAt(0,cy,0);return snap3D(s,ca,128,128,0,k)}
function mapIcon(id){const k='m'+id;if(icons[k]||Shots.pend[k])return icons[k]||BLANK;const m=buildMap(id),s=new T.Scene();s.background=new T.Color(m.hor);s.add(m.group);const ca=new T.PerspectiveCamera(46,16/9,.1,300);ca.position.set(m.hx*1.35,m.hz*.95,m.hz*1.35);ca.lookAt(0,-2,0);const u=snap3D(s,ca,384,216,1,k);m.dispose();return u}

// menu stage: backdrop + one turning model placed behind whichever element has class "stage"
const Menu={scene:new T.Scene(),cam:new T.PerspectiveCamera(30,1,.1,200),model:null,key:'',emote:null,
 init(){const s=this.scene;s.background=new T.Color('#ee4b36');s.add(new T.HemisphereLight('#ffffff','#f0a898',.85));const l=new T.DirectionalLight('#fff3dc',.95);l.position.set(3,6,-5);s.add(l);
  const flat=c=>new T.MeshBasicMaterial({color:c}),d=(r1,r2,c,y)=>{const m=new T.Mesh(r1?new T.RingGeometry(r1,r2,80):new T.CircleGeometry(r2,80),flat(c));m.rotation.x=-Math.PI/2;m.position.y=y;s.add(m);return m};
  this.floor=[d(0,60,'#ee4b36',-.03),d(0,3.4,'#fff6e6',-.02),d(2.9,3.1,'#ee4b36',-.015),d(0,.98,'#ffc928',-.01),d(5.2,5.5,'#ff8a72',-.02),d(9,9.4,'#ff8a72',-.02)];
  this.sh=d(0,.5,'#d99a1c',-.005);this.pivot=new T.Group();s.add(this.pivot);
  // paper shapes that drift by far behind the model
  this.drift=[];if(!G.lite&&!matchMedia('(prefers-reduced-motion:reduce)').matches){const sh=[new T.CircleGeometry(.5,3),new T.PlaneGeometry(.8,.8),new T.RingGeometry(.3,.52,24),new T.CircleGeometry(.42,24)];for(let i=0;i<16;i++){const m=new T.Mesh(sh[i%4],new T.MeshBasicMaterial({color:['#ffc928','#ffffff','#1c1633','#63c6ff'][(i*3+(i>>2))%4],side:T.DoubleSide,transparent:true,opacity:i%4===2?.5:.34,depthWrite:false}));m.position.set((i%8-3.5)*3.3+(i%3)*.7,rnd(-1,9),15+(i%5)*2.4);m.scale.setScalar(.5+(i%4)*.24);m.userData.v=[.16+(i%5)*.05,.12+(i%3)*.1,i];s.add(m);this.drift.push(m)}}},
 // every page has its own colors, and they blend into each other
 tone:{home:['#ee4b36','#ff8a72','#fff6e6'],shop:['#7a3fe0','#b08af8','#fff0fb'],tasks:['#d9661f','#ffb066','#fff6e6'],weapons:['#2a5fe0','#7ea4ff','#f3f6ff'],backpack:['#c9307c','#f58abc','#fff2f8'],online:['#0c8a68','#58cfa9','#f0fff8'],blue:['#1f6fe0','#6fb4ff','#f0f8ff'],ranked:['#3a2a86','#8672e0','#f4f0ff'],settings:['#3c4f86','#8296cf','#f5f7ff'],maps:['#0f7f8c','#5cc8cf','#effeff'],updates:['#7a3fe0','#d98af0','#fff0fb'],codes:['#0f7f8c','#5cc8cf','#effeff'],profile:['#c9307c','#f58abc','#fff2f8'],wipe:['#9c1f16','#e2604c','#fff1ec']},
 look(p){const T2={server:'online',touchedit:'settings',crossedit:'settings',news:'updates',cosmetics:'profile',today:'shop',limited:'shop',bundles:'shop',real:'shop',boxes:'shop',emotes:'shop',idea:'codes',bug:'codes',league:'tasks',rkshop:'ranked',rkrew:'ranked'},c=this.tone[p]||this.tone[T2[p]]||this.tone.home;if(this.to===c)return;const first=!this.to;this.to=c;this.tw=first?1:0;if(first)this.paint(1)},
 paint(k){const c=this.to,C=this._c||(this._c=new T.Color()),f=this.floor,z=(x,h)=>x.lerp(C.set(h),k);z(this.scene.background,c[0]);z(f[0].material.color,c[0]);z(f[2].material.color,c[0]);z(f[4].material.color,c[1]);z(f[5].material.color,c[1]);z(f[1].material.color,c[2]);this.mix=k},
 show(key,make,o={}){if(key===this.key)return;this.key=key;this.pivot.clear();this.model=make();this.o=o;this.pivot.add(this.model);if(o.weapon){const b=this.model.userData.box,c=b.getCenter(V3()),z=b.getSize(V3());const f=1.5/Math.max(z.z,z.y,z.x);this.model.scale.setScalar(f);this.model.position.copy(c).multiplyScalar(-f)}},
 char(id,emote){this.show('c'+id,()=>buildCharacter(id),{char:1});this.emote=emote},
 weapon(id,gear){gear=gear||gearOf(id);this.show('w'+id+JSON.stringify(gear)+S.set.oWraps,()=>{const g=buildWeapon(id,gear,(gear||{}).skin==='orrery');g.traverse(m=>m.castShadow=false);return g},{weapon:1})},
 crate(id){this.show('b'+id,()=>baked('crate'+id,()=>{const k=kit([pmat({wrap:'#2e6bff',charm:'#3fb68b',finisher:'#7a4be0',skin:'#1c1633',skin2:'#c2602a',skin3:'#1f7f9c'}[id]),pmat('#1c1633'),pmat('#ffc928',{shine:1}),pmat('#ffffff',{glow:.4})]);k.B(0,1.2,.8,.9,0,0,0);k.B(2,1.26,.14,.96,0,.2,0);k.B(1,1.24,.22,.94,0,.42,0);for(const x of[-.42,.42])k.B(2,.12,.96,.98,x,.03,0);k.U(3,.13,.06,0,.12,-.5,.13,Math.PI/2);return k.g}),{weapon:1})},
 render(dt){if(this.to&&this.tw<1){this.tw+=dt;this.paint(this.tw>=1?1:1-Math.exp(-7*dt))}for(const m of this.drift){const v=m.userData.v;m.position.y+=v[0]*dt;m.rotation.z+=v[1]*dt;m.rotation.y=Math.sin(G.time*v[1]*1.3+v[2])*.9;if(m.position.y>10)m.position.y=-1.5}const el=document.querySelector('.stage'),r=el?el.getBoundingClientRect():{left:0,top:0,width:W,height:H};const c=this.cam,t=G.time,o=this.o||{};const sz=o.weapon?1.75:2.35,hh=o.weapon?0:.93;
  if(this.model){this.pivot.position.y=o.weapon?1.05+Math.sin(t*1.4)*.05:0;this.pivot.rotation.y=o.weapon?t*.5:Math.sin(t*.5)*.45+.15;if(o.char){this.model.position.set(0,0,0);this.model.rotation.set(0,0,0);poseCharacter(this.model,{t,emote:this.emote})}const P=this.model.userData.P;if(P&&P.orb0)runSky(this.orr||(this.orr={a:0,v:1}),P,dt)}this.pivot.visible=this.sh.visible=!!this.model&&!!el;
  const vis=Math.min(r.height,r.width*(o.weapon?1.05:1.5)),d=sz/(2*Math.tan(c.fov*Math.PI/360))*H/Math.max(60,vis);const cy=o.weapon?1.05:hh;c.position.set(0,cy+d*.16,-d);c.lookAt(0,cy,0);c.aspect=W/H;c.setViewOffset(W,H,W/2-(r.left+r.width/2),H/2-(r.top+r.height/2),W,H);
  renderer.clear();renderer.render(this.scene,c)},
 busy(){return UI.page==='maps'||UI.page==='loadout'||UI.page==='cosmetics'||UI.page==='codes'||UI.page==='rewards'||UI.page==='settings'||UI.page==='tasks'}
};Menu.init();
