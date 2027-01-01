// ---------- reloads by rarity. The time stays the same for everybody, only the show changes ----------
// Common: the plain reload of the weapon. Rare: a quick trick at the end and a few sparks. Epic: lights circle the weapon,
// jump into it with the new magazine, then it is thrown up and caught. Legendary: the weapon leaves the hands, turns inside
// golden rings and the magazine flies in by itself. Mythic: all of that above a small planet with moons and a comet
const RR={rare:1,epic:2,legend:3,mythic:4},rrWay={};
const part01=(r,a,b)=>clamp((r-a)/(b-a),0,1);
// how this skin does it: tier, colours of the skin, direction, and a number that no other skin of the weapon and tier has
function rrOf(id,sk){if(!sk)return null;const K=id+sk;if(K in rrWay)return rrWay[K];const rr=rarOf('skin',sk),t=RR[rr]||0;if(!t)return rrWay[K]=null;
 const mates=Object.keys(SKINS).filter(s=>SKINS[s].w===id&&RR[rarOf('skin',s)]===t),n=mates.indexOf(sk)+seedInt(id+t,60),M=SKIN_MODEL[sk],L=[...new Set(Object.values(M&&M.col||{}))].filter(c=>/^#[0-9a-f]{6}$/i.test(c)).map(c=>{const h={};new T.Color(c).getHSL(h);return[c,h.s*(.3+Math.min(h.l,.6))]}).sort((a,b)=>b[1]-a[1]),ok=i=>L[i]&&L[i][1]>.16,c=[ok(0)?L[0][0]:RARITY[rr].c,ok(1)?L[1][0]:'#ffffff',RARITY[rr].c];
 /* every mythic skin has a planet of its own */const pk=Object.keys(SKINS).filter(s=>rarOf('skin',s)==='mythic'&&WEAPONS[SKINS[s].w].slot!==2).indexOf(sk);
 return rrWay[K]={id,sk,t,n,pk:Math.max(0,pk),d:n%2?1:-1,c:c.map(x=>new T.Color(x).convertSRGBToLinear()),hex:c,note:[392,440,494,523,587][seedInt(sk+'n',5)]}}
// a small planet in the colours of the skin. Five kinds: bands, craters, glowing cracks, sea and land, swirl
function planetGeo(S){const K='pl'+S.sk;if(cgeo[K])return cgeo[K];const g=new T.SphereGeometry(1,40,26),p=g.attributes.position,C=new Float32Array(p.count*3),kind=S.pk%5,A=S.c[0].clone(),B=S.c[1].clone(),D=A.clone().multiplyScalar(.28),q=new T.Color(),s=seedInt(S.sk+'p',50)*.37;
 const cr=[...Array(11).keys()].map(i=>V3(Math.sin(i*2.4+s),Math.cos(i*1.7+s*2),Math.sin(i*3.1-s)).normalize());
 for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),w=Math.sin(x*4+s)*Math.cos(z*3.4-s)+Math.sin(y*5+x*2.3+s)*.6;
  if(kind===0){const b=Math.sin(y*13+w*.9);q.copy(b>.35?B:b>-.25?A:D)}
  else if(kind===1){let m=9;for(const k of cr)m=Math.min(m,Math.hypot(x-k.x,y-k.y,z-k.z)/(.22+(k.x+1)*.13));q.copy(A).lerp(B,.35+w*.16);if(m<.8)q.copy(D);else if(m<1.08)q.copy(B)}
  else if(kind===2){q.copy(D).multiplyScalar(.6);if(Math.abs(w)<.17)q.copy(B).multiplyScalar(1.6);else if(Math.abs(w)<.3)q.copy(A)}
  else if(kind===3){q.copy(w>.25?B:w>.05?q.copy(A).lerp(B,.5):A);if(Math.abs(y)>.86)q.set('#ffffff')}
  else{const a=Math.atan2(z,x)*3+y*6;q.copy(Math.sin(a)>.1?A:B)}
  q.toArray(C,i*3)}
 g.setAttribute('color',new T.BufferAttribute(C,3));return cgeo[K]=g}
// lights, rings and the planet. One set for the whole view, always there but hidden, so nothing has to be built in a fight
class RareRig{constructor(root){const G=cgeo.rr||(cgeo.rr={mote:new T.OctahedronGeometry(1,0),ring:new T.TorusGeometry(1,.02,6,60),halo:new T.RingGeometry(1.4,2,56)});this.g=new T.Group();this.g.visible=false;root.add(this.g);this.m=[];const mat=o=>{const m=new T.MeshBasicMaterial(o);this.m.push(m);return m};
  this.mo=new T.InstancedMesh(G.mote,mat({color:'#ffffff'}),40);this.mo.frustumCulled=false;for(let i=0;i<40;i++)this.mo.setColorAt(i,FX.c.set('#ffffff'));this.ring=[0,1,2,3].map(()=>new T.Mesh(G.ring,mat({transparent:true,depthWrite:false})));this.pl=new T.Mesh(new T.SphereGeometry(1,8,6),new T.MeshStandardMaterial({vertexColors:true,roughness:.8,metalness:0}));this.pl.geometry.setAttribute('color',new T.BufferAttribute(new Float32Array(this.pl.geometry.attributes.position.count*3).fill(1),3));this.m.push(this.pl.material);this.ha=new T.Mesh(G.halo,mat({transparent:true,opacity:.75,side:T.DoubleSide,depthWrite:false}));this.g.add(this.mo,...this.ring,this.pl,this.ha);this.n=0;this.last=0}
 off(){this.g.visible=false}
 dispose(){for(const m of this.m)m.dispose();this.mo.dispose()}
 dot(x,y,z,s,c){if(this.n>=40||s<=.0004)return;const d=FX.d;d.position.set(x,y,z);d.rotation.set(G.time*3+this.n,G.time*2+this.n*2,0);d.scale.setScalar(s);d.updateMatrix();this.mo.setMatrixAt(this.n,d.matrix);this.mo.setColorAt(this.n++,c)}
 circle(i,c,s,o,col,rx,ry,rz){const q=this.ring[i];q.visible=s>.001&&o>.01;if(!q.visible)return;q.position.copy(c);q.scale.setScalar(s);q.rotation.set(rx,ry,rz);q.material.opacity=Math.min(1,o);q.material.color.copy(col)}
 // bells in the key of the skin, each one once
 bells(S,r,L){const a=this.last;this.last=r;if(r<a||!Snd.ctx)return;for(const[t,k,v]of L)if(a<t&&r>=t)Snd.bell(S.note*k,v,Snd.ctx.currentTime)}
 // c: where the weapon is, r: how far the reload is, on: how much of the show is there, sn: when the new round goes in, z: size, trail: points of the flying round
 show(S,c,r,on,sn,z=1,trail){const t=G.time,T0=S.t,C=S.c,d=S.d,W=this;this.g.visible=true;this.n=0;this.pl.visible=this.ha.visible=false;for(const q of this.ring)q.visible=false;const e=part01(r,sn,sn+.2),out=1-(1-e)**3,hit=e>0&&e<1;
  // the burst
  if(hit){const n=[0,7,12,16,20][T0],k=[0,.1,.16,.24,.28][T0]*z;for(let i=0;i<n;i++){const a=i/n*TAU+S.n,u=Math.sin(i*2.4+S.n)*.6,h=Math.cos(Math.asin(u));this.dot(c.x+Math.cos(a)*h*out*k,c.y+Math.sin(a)*h*out*k-e*e*.03,c.z+u*out*k*.6,[0,.0075,.0085,.0078,.0078][T0]*(1-e)*z,C[i%3===2?2:i%2])}}
  if(T0===1)return this.end();
  if(T0===2){// epic: three ways to circle, then everything is pulled in
   const n=10,way=S.n%3,pull=1-ez2(part01(r,sn-.12,sn));for(let i=0;i<n&&r<sn;i++){const a=i/n*TAU*(way===2?2:1)+t*5.2*d*(way===1&&i%2?-1:1),R=(.125+(way===1&&i%2?.04:0))*on*pull*z;const y=way===0?0:way===2?(i/n-.5)*.02:0;this.dot(c.x+Math.cos(a)*R,c.y+Math.sin(a)*R+y,c.z+(way===0?Math.sin(a*2)*.03:way===1?(i%2?.05:-.05):(i/n-.5)*.24)*pull,.0088*on*(.7+.3*Math.sin(t*9+i))*z,C[i%3===2?2:i%2])}
   if(hit)this.circle(0,c,.02+out*.15*z,1-e,C[2],way?0:1.1,0,0);return this.end()}
  // legendary and mythic
  if(trail)trail.forEach((p,i)=>this.dot(p.x,p.y,p.z,(.0085-i*.0008)*z,C[i%2]));
  const a=t*2.6*d;
  if(T0===3){const R=.17*on*z,way=S.n%3;if(way===0){this.circle(0,c,R,on,C[2],a,.4,0);this.circle(1,c,R*.86,on,C[0],.6,a*1.3,0);this.circle(2,c,R*1.12,on*.8,C[1],1.57,0,a)}else if(way===1){for(let i=0;i<3;i++){const u=((t*.55+i/3)%1);W.v=(W.v||V3()).copy(c);W.v.y+=(u-.5)*.26*z;this.circle(i,W.v,R*(.75+.25*Math.sin(u*Math.PI)),on*Math.sin(u*Math.PI),C[i%2?0:2],1.57-.25,0,0)}}else for(let i=0;i<3;i++){W.v=(W.v||V3()).copy(c);W.v.x+=(i-1)*.1*on*z;this.circle(i,W.v,R*(.5+.12*(i===1)),on,C[i===1?2:0],a+i,1.57-.5+Math.sin(a+i)*.25,0)}
   for(let i=0;i<12;i++){const q=i/12*TAU+a*(way===1?.5:1);this.dot(c.x+Math.cos(q)*R*1.25,c.y+(way===1?((i*.37+t*.5)%1-.5)*.24*z:Math.sin(q*2+t)*.05),c.z+Math.sin(q)*R*.9,.0048*on*z,C[i%2])}}
  else{// mythic: the weapon floats above its own planet
   const E=kf(r,.05,0,.22,1,.64,1,.78,0),B=E*(1+(hit?Math.sin(e*Math.PI)*.16:0)),R=.074*B*z,tl=[.35,-.3,.55,-.5,.2][S.pk%5];W.v=(W.v||V3()).copy(c);W.v.y-=(.125-.03*(1-E))*z;W.v.z-=.02;const p=W.v,P=this.pl;if(R>.002){P.visible=true;P.geometry=planetGeo(S);P.position.copy(p);P.scale.setScalar(R);P.rotation.set(.35,t*.9*d,tl);if(S.pk%3!==1){const h=this.ha;h.visible=true;h.position.copy(p);h.scale.setScalar(R);h.rotation.set(1.57-.38,tl*.6,0);h.material.color.copy(C[1]).lerp(C[2],.3)}
     for(let i=0;i<3;i++){const q=t*(1.9-i*.35)*d+i*2.1,k=R*(2.3+i*.5);this.dot(p.x+Math.cos(q)*k,p.y+Math.sin(q)*k*(.3-i*.28),p.z+Math.sin(q)*k*.8,R*(.16-i*.03),C[(i+1)%3])}}
   // stars come out around it, and go again
   for(let i=0;i<13;i++){const q=i*2.399+S.n,k=(.14+(i%5)*.032)*z;this.dot(c.x+Math.cos(q)*k*1.25,c.y-.03+Math.sin(q)*k*.8,c.z-.1-(i%3)*.05,.0036*on*(.45+.55*Math.abs(Math.sin(t*2.3+i*1.7)))*z,i%4?C[1]:C[2])}}
  if(hit)this.circle(3,c,.03+out*.19*z,(1-e)*.9,C[2],T0===4?1.2:0,0,0);this.end()}
 end(){this.mo.count=this.n;if(this.n){this.mo.instanceMatrix.needsUpdate=true;this.mo.instanceColor.needsUpdate=true}this.mo.visible=this.n>0}}
// every part back in its place, after a show or when it was cut short
function restParts(q){const M=q.meta;q.g.position.set(0,0,0);q.g.rotation.set(0,0,0);q.g.scale.setScalar(1);for(const n in q.P)if(n!=='root'&&q.P[n].userData.o){const o=q.P[n];o.position.copy(o.userData.o);o.rotation.set(0,0,0);o.visible=!M.hide||n!=='mag'}if(q.P.shell&&M.r!=='break')q.P.shell.visible=false;if(q.P.loader)q.P.loader.visible=false}
const gunCentre=q=>{if(!q.c){const B=new T.Box3(),b=new T.Box3();q.g.updateMatrixWorld(true);const inv=new T.Matrix4().copy(q.g.matrixWorld).invert();q.g.traverse(o=>{if(!o.isMesh||!o.geometry.attributes.position||!o.geometry.attributes.position.count)return;if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();b.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld).applyMatrix4(inv);B.union(b)});q.c=B.isEmpty()?V3():B.getCenter(V3());q.len=B.isEmpty()?.3:Math.max(.12,B.max.z-B.min.z,B.max.y-B.min.y)}return q.c};
const SNAP={shells:.88,belt:.52,rocket:.64,orb:.72,cyl:.58,break:.58,xbow:.7,bow:.74};
// ----- rare and epic: the own reload of the weapon runs a little faster, and the time it saves is for a trick -----
const rareCut=(w,S)=>!S?0:clamp((S.t===2?.6:.4)/w.reload,.14,.34);
function rareTrick(v,w,q,r,f,S){const b=v.b,g=q.g,u=(r-(1-f))/f,sn=(SNAP[q.meta.r]||.57)*(1-f);g.position.set(0,0,0);g.rotation.set(0,0,0);if(u>0&&u<1){const K=S.t===1?[1,7,8,6,9,5]:[2,3,4,10],k=K[S.n%K.length];TRICKS[k](v,b,g,u,S.d);/* a long weapon turns further away, so it does not swing through the face */gunCentre(q);if(q.len>.34&&k<5)b.position.z-=Math.sin(u*Math.PI)*Math.min(.34,q.len*.55);if(S.t===2){const h=Math.sin(u*Math.PI);b.rotation.y+=h*.28*S.d;b.position.y+=h*.02}}
 if(S.t===2){b.rotation.z+=bump(r,0,.13)*.55*S.d;b.position.y+=bump(r,0,.13)*.03}b.updateMatrix();const P=q.P,A=P.mag||P.cyl||P.shell||P.rocket,c=v.rc.copy(gunCentre(q));/* between the magazine and the middle of the weapon, so it is in the picture */if(A&&A.userData.o)c.lerp(A.userData.o,.5);c.applyMatrix4(b.matrix);
 if(S.t===1){v.rig.show(S,c,r,1,sn);v.rig.bells(S,r,[[sn,2,.12]])}else{v.rig.show(S,c,r,kf(r,.02,0,.16,1,sn,1,sn+.05,0),sn);v.rig.bells(S,r,[[.03,1,.1],[sn,2,.16],[sn+.03,3,.1],[.985,1.5,.1]])}}
// ----- legendary and mythic: nobody touches the weapon -----
const mA=new T.Matrix4(),mB=new T.Matrix4(),qA=new T.Quaternion(),qB=new T.Quaternion(),eA=new T.Euler(),AX=[V3(1,0,0),V3(0,1,0),V3(0,0,1)];
function magicReload(v,w,q,r,S){const{b,x,L,R}=v,g=q.g,P=q.P,M=q.meta,my=S.t===4,C=gunCentre(q),sn=.57,t=G.time,D=S.d;v.rq=q;
 // the place where it floats: beside and below the aim point, also on a narrow screen
 const half=Math.tan(vmCam.fov*Math.PI/360)*.62,to=v.rv3.set(Math.min(.2,half*vmCam.aspect*.48),my?-.1:-.13,-.62),up=kf(r,.03,0,.18,1,.7,1,.87,0),sz=lerp(1,Math.min(1,.4/q.len),up);
 b.updateMatrix();mA.copy(b.matrix).invert();to.applyMatrix4(mA);const c=v.rc.copy(C).lerp(to,up);c.y+=Math.sin(t*2.3)*.007*up;if(my)c.y+=Math.sin(t*1.3)*.004*up;
 // it shows its side while the round goes in, and turns on the way there and back
 const side=kf(r,.05,0,.26,1,.6,1,.84,0),s1=ez2(part01(r,.05,.3)),s2=ez2(part01(r,.61,.87)),ax=AX[S.n%3];qA.setFromEuler(eA.set(.1*side+(my?Math.sin(t*1.1)*.07*side:0),1.22*side,my?Math.sin(t*.9)*.09*side:0));qB.setFromAxisAngle(ax,(s1+s2*(my?2:1))*TAU*D);g.quaternion.copy(qA).multiply(qB);g.scale.setScalar(sz);g.position.copy(c).sub(v.v.copy(C).multiplyScalar(sz).applyQuaternion(g.quaternion));
 // the moving parts
 const old=part01(r,.2,.33),neu=part01(r,.35,sn),full=o=>!!o&&o.children.length>0||!!o&&o.isMesh,big=!M.two;let trail=null;
 if(P.cyl){const k=kf(r,.22,0,.3,1,.5,1,.56,0);swingOut(P,k,big);P.cyl.rotation.z=v.st.cy+ez2(part01(r,.22,.62))*TAU*3}
 else if(P.barrel&&P.shell&&M.r==='break'){crack(P,-.8*kf(r,.2,0,.27,1,.52,1,.58,0));P.shell.visible=r<.3||r>.36;if(r>.36&&r<sn){const k=(1-ez2(neu))*.26;P.shell.position.z+=k;P.shell.position.y+=k*.5;P.shell.rotation.z=k*20}}
 const A=P.cyl||M.r==='break'?null:P.pump&&P.shell?P.shell:['mag','rocket','arrow','shell'].map(n=>P[n]).find(full);
 // camera space and back: the round comes in on a curve around the weapon, whatever way the weapon turns
 g.updateMatrix();mB.multiplyMatrices(b.matrix,g.matrix);const o=A?A.userData.o:C,home=v.rh.copy(o).applyMatrix4(mB),n3=A&&A===P.shell&&P.pump?3:1,lap=n3>1?(neu*n3)%1:neu,at=(u,V)=>{const e=ez2(clamp(u,0,1)),k=1-e,way=Math.floor(S.n/3)%3,a=k*TAU*(my?1.35:way===1?.9:.6)*D+S.n;return V.set(home.x+Math.cos(a)*k*(my?.27:.24),home.y+(way===2&&!my?k*.3:Math.sin(a)*k*(my?.13:.2))+(my?-k*.05:0),home.z+Math.sin(a)*k*.16)};
 if(A){if(old<1&&r<.35){if(!M.hide||r>.2)A.visible=true;A.position.copy(o).add(v.v.set(-.1*D*old,-.5*old*old+.03*old,.12*old));A.rotation.set(old*3,0,old*2.4*D);if(n3>1)A.visible=false}else if(r<sn){A.visible=true;mB.invert();A.position.copy(at(lap,v.v)).applyMatrix4(mB);A.rotation.set((1-ez2(lap))*TAU,(1-ez2(lap))*4*D,0)}else if(M.hide&&A===P.mag||n3>1)A.visible=false}
 if(r>.35&&r<sn){trail=v.tr;for(let i=0;i<trail.length;i++)at(lap-(i+1)*.045,trail[i])}
 if(P.pump)P.pump.position.z=P.pump.userData.o.z+bump(r,.6,.72)*.085;if(P.slide)P.slide.position.z=P.slide.userData.o.z+kf(r,.2,0,.24,.034,.6,.034,.63,0);if(P.bolt)P.bolt.position.z=P.bolt.userData.o.z+bump(r,.59,.69)*.06;if(P.cover)P.cover.rotation.x=kf(r,.2,0,.28,1.15,.52,1.15,sn,0);if(P.belt)P.belt.visible=r<.24||r>.52;
 // mythic: what is loose drifts away from the body without gravity and clicks back
 if(my){const k=kf(r,.16,0,.34,1,.5,1,sn,0);let i=0;for(const n in P){if(n==='root'||P[n]===A||/^(bit|orb|wheel|sun|string|loader|shell)/.test(n)||!P[n].userData.o)continue;const a=i++*2.1+S.n;P[n].position.x+=Math.cos(a)*.05*k;P[n].position.y+=(.06+.02*Math.sin(t*1.7+i))*k;P[n].rotation.x+=Math.sin(t*1.2+i)*.5*k;P[n].rotation.z+=k*.7*D}}
 // open hands hold it up with nothing
 const op=kf(r,.04,0,.13,1,.77,1,.87,0),w2=Math.sin(t*3.1)*.008;R.pose(op>.45?'hold':'trig');L.pose(op>.45?'hold':x.lp);R.g.position.set(.15*op,-.052+.012*op+w2*op,.022-.13*op);R.g.rotation.set(-.26*(1-op)+.35*op,0,.45*op);L.g.position.copy(x.o.set(...(M.lh||[0,0,0]))).lerp(v.v.set(-.13,-.04-w2,-.11),op);L.g.rotation.set(.35*op,0,-.45*op);
 const land=bump(r,.85,.97);b.position.y-=land*.032;b.rotation.x-=land*.11;b.rotation.z+=land*.06*D;
 v.rig.show(S,c.applyMatrix4(b.matrix),r,kf(r,.06,0,.2,1,.66,1,.82,0),sn,1,trail);x.cue(r,.05,'draw',.21,'out',sn-.01,'in',.65,'bolt',.87,'close');
 v.rig.bells(S,r,my?[[.06,.5,.16],[.14,.75,.12],[.24,1,.12],[.36,1.5,.1],[.45,2,.1],[sn,2,.2],[sn+.03,2.5,.16],[sn+.06,3,.16],[sn+.1,4,.14],[.87,1,.16]]:[[.06,1,.12],[.2,1.25,.1],[sn,2,.18],[sn+.03,2.5,.14],[sn+.07,3,.12],[.87,1.5,.12]])}
// ----- the bow is too quick to let go of: it is spun around the hand -----
function rareBow(v,w,q,r,S){const b=v.b,u=ez2(part01(r,.02,.94));if(S.t===1)b.rotation.z+=Math.sin(r*Math.PI)*.6*S.d;else{/* it turns in the air, so no arm swings through the picture */b.rotation.z+=u*TAU*S.d;b.position.z-=Math.sin(r*Math.PI)*(S.t>2?.22:.14);if(r>.05&&r<.9)v.L.g.visible=v.R.g.visible=false}b.updateMatrix();v.rig.show(S,v.rc.set(0,.02,-.02).applyMatrix4(b.matrix),r,Math.sin(r*Math.PI),.72,S.t>2?1.15:1);v.rig.bells(S,r,S.t===1?[[.72,2,.1]]:[[.05,1,.1],[.72,2,.14],[.8,3,.1]])}
// ----- utilities: the same five steps for a throw, a Patch Kit, a mine and the rest. It is over when the thing leaves the hand -----
const LEAVE={throw:.34,blow:.26,dart:.16,gadget:.18,heal:.62,c4:.24};
function rareUse(v,w,q,s,S){const b=v.b,g=q.g,sn=LEAVE[q.meta.style]||.24,u=ez2(part01(s,0,sn)),h=Math.sin(part01(s,0,sn)*Math.PI),T0=S.t,ax=S.n%3;const turn=u*TAU*(T0>2?2:1)*S.d;if(ax===0)g.rotation.y+=turn;else if(ax===1)g.rotation.z+=turn;else if(w.util==='heal')g.rotation.y-=turn;else g.rotation.x+=turn;g.position.y+=h*[0,.018,.045,.065,.085][T0];if(T0>2){g.position.z-=h*.05;v.L.pose('hold');v.R.pose('hold')}
 b.updateMatrix();v.rig.show(S,v.rc.copy(g.position).applyMatrix4(b.matrix),s,kf(s,0,0,sn*.4,1,sn,1,sn+.18,0),sn,T0>2?.85:.9);v.rig.bells(S,s,[[.01,1,T0>1?.1:0],[sn,2,.14],...(T0>1?[[sn+.05,2.5,.12]]:[]),...(T0>2?[[sn+.1,3,.12]]:[]),...(T0>3?[[sn+.16,4,.12]]:[])])}
