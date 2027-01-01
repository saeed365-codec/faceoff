// ---------- 2.1.5: the Tommy Gun, the Pixel Bundle V2 and the laurel set. Everything here is an original design ----------
// same axes and slots as weapons.js
sk('tommy',{0:'#262b33',1:'#343a43',2:'#5f2c12',4:'#aab2bd',5:'#14171b',6:'#c4923c',7:'#74391a',9:'#d7dce2'},{0:[.92,.27,0],1:[.95,.33,0],2:[.05,.3,0],7:[.05,.3,0],4:[1,.2,0],5:[.6,.45,0],6:[1,.25,0]},k=>{
 // receiver: a long milled block with a round top, screws and an engraved panel
 k.E(0,[[.155,.014],[.155,.056],[.13,.07],[-.165,.07],[-.19,.058],[-.192,.02],[-.06,.006],[.02,.004]],.041);k.C(0,.0185,.32,0,.053,-.02,.0185,18);k.B(1,.0425,.018,.15,0,.034,-.02);for(const s of[1,-1]){for(const z of[.13,.03,-.085,-.17])k.X(4,.0035,.004,s*.0212,.026,z,8);k.B(6,.0015,.011,.07,s*.0216,.034,-.03);k.X(1,.009,.006,s*.022,.012,.035,14);k.B(4,.004,.006,.022,s*.0255,.012,.045,.5)}
 // finned barrel and the slotted brake in front
 k.C(1,.0118,.3,0,.047,-.335,.0112,16);for(let i=0;i<15;i++)k.C(0,.0185-i*.00012,.0032,0,.047,-.204-i*.0098,.0185-i*.00012,18);k.C(1,.0165,.064,0,.047,-.5,.0165,18);for(let i=0;i<4;i++)k.B(5,.02,.01,.005,0,.0595,-.479-i*.0135);k.C(5,.0085,.003,0,.047,-.5325,.0085,14);k.B(1,.0045,.026,.012,0,.072,-.468);
 // walnut: front grip with finger grooves, rear grip, stock with a steel plate
 k.E(2,[[-.212,.03],[-.286,.03],[-.29,-.008],[-.281,-.022],[-.291,-.037],[-.282,-.051],[-.291,-.066],[-.28,-.086],[-.246,-.088],[-.236,-.05],[-.226,-.012]],.031,0,.009);k.C(4,.0055,.014,0,.03,-.295,.0055,10);k.E(2,[[.088,.008],[.042,.008],[.05,-.03],[.071,-.084],[.108,-.088],[.101,-.045],[.094,-.016]],.032,0,.009);for(const s of[1,-1])k.X(6,.0045,.003,s*.016,-.04,.08,10);
 k.guard(.02,-.008,.025);k.E(1,[[.15,.05],[.19,.046],[.19,.018],[.15,.012]],.026);k.E(2,[[.178,.05],[.25,.046],[.345,.026],[.412,.014],[.424,-.108],[.392,-.112],[.282,-.05],[.2,-.006],[.178,.006]],.036,0,.01);k.E(1,[[.418,.016],[.43,.014],[.438,-.108],[.426,-.11]],.037,0,.003);k.T(4,.009,.0018,TAU,0,-.088,.34,0,Math.PI/2);
 // sights: a small ladder at the back, a blade in front
 k.B(1,.022,.008,.03,0,.074,.115);for(const s of[1,-1])k.B(1,.0035,.02,.006,s*.0085,.087,.12);k.B(4,.0135,.0025,.004,0,.0785,.12);
 // the drum
 k.part('mag',0,-.03,-.09);k.X(0,.0565,.036,0,-.054,-.09,30);for(const s of[1,-1]){k.X(1,.058,.005,s*.0175,-.054,-.09,30);k.X(4,.049,.002,s*.0203,-.054,-.09,30);k.X(0,.046,.003,s*.0206,-.054,-.09,30);for(let i=0;i<8;i++){const a=i/8*TAU;k.B(1,.003,.034,.005,s*.0218,-.054+Math.cos(a)*.026,-.09+Math.sin(a)*.026,a)}k.X(6,.0125,.007,s*.022,-.054,-.09,16)}k.B(4,.006,.007,.03,.0265,-.054,-.09,.7);k.B(1,.026,.03,.04,0,.002,-.09);
 k.part('bolt',0,.078,-.07);k.B(1,.012,.006,.024,0,.0745,-.07);k.U(4,.0065,.014,0,.083,-.07,.0055,12);k.S(4,.0075,0,.0905,-.07,1,.7,1);
 return{mz:[0,.047,-.54],lh:[0,-.035,-.262],sight:.0965,ej:[.022,.052,-.06],r:'mag',side:0,open:1}});

// ----- Pixel Bundle V2: built out of little cubes, like the first one -----
const PXM=[0,.7,.1],PXG=[0,.5,.85];
// four arrow keys and a bow that climbs like stairs
sk('p2_bow',{0:'#3346e8',1:'#171440',2:'#272066',3:'#3df0ff',5:'#0e0c2c',6:'#ffd23f',7:'#ff4f9a',9:'#f3f0ff'},{0:PXM,1:PXM,2:PXM,3:PXG,6:PXM,7:PXM,9:PXM},k=>({...voxel(k,'nettle',.0115,q=>{q.B(2,.046,.05,.36,0,.025,-.13);q.B(1,.046,.04,.3,0,.02,.2);q.B(2,.046,.11,.04,0,-.01,.37);q.B(1,.036,.09,.045,0,-.045,.05,-.2);q.B(5,.012,.012,.08,0,-.035,-.03);
  for(const s of[1,-1]){[[.055,-.31,.07],[.11,-.286,.06],[.16,-.25,.06],[.2,-.212,.05],[.235,-.172,.04]].forEach(([x,z,w],i)=>q.B(i%2?0:7,w,.03,.032,s*x,.05,z));q.B(6,.03,.042,.036,s*.255,.05,-.15)}
  q.B(0,.05,.04,.05,0,.05,-.31);for(const[x,z]of[[0,-.215],[0,-.165]])q.B(9,.04,.016,.036,x,.062,z);q.B(3,.014,.008,.012,0,.072,-.215);q.B(3,.014,.008,.012,0,.072,-.165);for(const s of[1,-1]){q.B(9,.012,.03,.036,s*.03,.03,-.19);q.B(3,.006,.01,.012,s*.037,.03,-.19)}
  q.B(1,.04,.04,.13,0,.114,-.03);q.B(0,.046,.046,.03,0,.114,-.1);q.B(0,.046,.046,.03,0,.114,.04);q.B(3,.024,.024,.008,0,.114,-.118);q.B(1,.02,.04,.03,0,.085,-.03);
  q.part('string',0,.06,-.19);for(const s of[1,-1])q.K(6,.003,[s*.25,.058,-.15],[0,.064,-.0]);
  q.part('rocket',0,.066,-.19);q.B(9,.01,.01,.33,0,.072,-.17);q.B(7,.03,.012,.03,0,.072,-.35);q.B(7,.012,.012,.05,0,.072,-.375);q.B(3,.03,.012,.03,0,.072,-.02);return{mz:[0,.07,-.4],lh:[0,0,-.13],sight:.114,ej:null,r:'xbow',opt:1}})}));
// the barrel is the health bar of a final enemy, with a crowned skull in front
sk('p2_boss',{0:'#ff3355',1:'#1a1233',2:'#3b2a7a',3:'#ff6a80',5:'#0d0820',6:'#ffd23f',7:'#5a3fc0',9:'#f5f1ff'},{0:[0,.55,.45],1:PXM,2:PXM,3:PXG,6:PXM,7:PXM,9:PXM},k=>({...voxel(k,'longcast',.0125,q=>{
  q.B(2,.05,.06,.44,0,.03,.0);q.B(7,.05,.1,.16,0,.0,.34);q.B(1,.05,.15,.025,0,-.015,.43);q.B(2,.05,.035,.1,0,.06,.28);q.B(1,.04,.1,.05,0,-.05,.07,-.25);q.B(5,.012,.012,.09,0,-.035,-.02);q.B(6,.055,.014,.06,0,.005,.34);
  // the bar: a white frame, ten full hearts of health, two empty ones
  for(const y of[.078,.028])q.B(9,.036,.01,.55,0,y,-.48);for(const s of[1,-1])q.B(9,.01,.055,.55,s*.018,.053,-.48);q.B(9,.046,.062,.014,0,.053,-.215);for(let i=0;i<12;i++)q.B(i<10?0:5,.05,.026,.034,0,.053,-.25-i*.042);
  // the skull
  q.B(9,.075,.07,.06,0,.062,-.79);q.B(9,.05,.025,.05,0,.015,-.79);for(const s of[1,-1]){q.B(5,.018,.022,.014,s*.02,.062,-.822);q.B(3,.008,.008,.012,s*.02,.062,-.828)}for(const x of[-.03,0,.03])q.B(6,.014,.03,.02,x,.108,-.79);q.B(6,.075,.014,.03,0,.1,-.79);
  q.B(1,.05,.05,.26,0,.13,-.03);q.B(7,.062,.062,.04,0,.13,-.17);q.B(7,.062,.062,.04,0,.13,.1);q.B(3,.035,.035,.01,0,.13,-.196);q.B(1,.02,.04,.03,0,.09,-.1);q.B(1,.02,.04,.03,0,.09,.05);
  q.part('mag',0,-.03,-.1);q.B(1,.036,.07,.08,0,-.03,-.1);q.B(6,.04,.014,.084,0,-.06,-.1);q.part('bolt',0,.055,.06);q.B(6,.05,.014,.014,.035,.05,.07);q.B(9,.02,.02,.02,.065,.045,.07);return{mz:[0,.053,-.83],lh:[0,.0,-.24],sight:.13,ej:[.03,.055,-.02],r:metaOf('longcast').r,cyc:metaOf('longcast').cyc,opt:1}})}));
// two little consoles that shoot
sk('p2_duo',{0:'#ff4fa0',1:'#21184f',2:'#31246f',3:'#62ff9a',5:'#120c30',6:'#ffd23f',7:'#4cc3ff',9:'#f5f1ff'},{0:PXM,1:PXM,2:PXM,3:PXG,6:PXM,7:PXM,9:PXM},k=>({...voxel(k,'fireflies',.0082,q=>{
  q.B(0,.034,.062,.13,0,.05,-.04);q.B(1,.022,.022,.06,0,.055,-.13);q.B(3,.012,.012,.05,0,.055,-.15);q.B(7,.03,.03,.014,0,.055,-.115);q.B(2,.032,.095,.036,0,-.03,.02,-.25);q.B(1,.01,.01,.045,0,-.01,-.03);q.B(1,.01,.03,.01,0,.0,-.055);
  for(const s of[1,-1]){q.B(5,.006,.036,.05,s*.0175,.056,-.055);q.B(3,.004,.024,.036,s*.0205,.056,-.055);q.B(9,.006,.026,.0085,s*.0175,.05,.0);q.B(9,.006,.0085,.026,s*.0175,.05,.0);q.B(6,.006,.01,.01,s*.0175,.032,-.03)}
  q.B(9,.012,.012,.012,0,.087,-.085);q.B(6,.012,.018,.012,0,.09,.0);return{mz:[0,.055,-.18],lh:[-.004,-.045,.03],sight:.108,ej:null,r:'pistol',two:1,dual:1}})}));
// a blade that is not drawn quite right: its pieces sit a little beside each other
sk('p2_glitch',{0:'#5ce8ff',1:'#ff3fa4',2:'#241a5c',3:'#c8ffff',5:'#0f0a2c',6:'#ffd23f',7:'#3b5bff',9:'#f5f1ff'},{0:[0,.4,.35],1:[0,.5,.55],3:PXG,2:PXM,6:PXM,7:PXM},k=>({...voxel(k,'needle',.0098,q=>{
  q.B(2,.028,.03,.25,0,0,.09);for(let i=0;i<5;i++)q.B(i%2?6:1,.032,.034,.014,0,0,.0+i*.045);q.B(6,.032,.034,.018,0,0,.215);q.B(6,.03,.075,.02,0,0,-.045);q.B(7,.03,.05,.014,0,0,-.065);
  [[0,0],[.014,0],[-.008,.008],[.012,.01],[0,.014],[.02,.018],[.006,.024],[.03,.03]].forEach(([y,c],i)=>{const z=-.12-i*.085;q.B(i===1||i===5?1:0,.014,.034,.086,0,y+c,z);q.B(3,.016,.009,.086,0,y+c-.016,z);if(i%3===1)q.B(1,.012,.01,.03,0,y+c+.03,z+.02);if(i===3||i===6)q.B(7,.012,.01,.04,0,y+c-.034,z)});q.B(0,.014,.02,.03,0,.068,-.77);return{...metaOf('needle'),mz:[0,.05,-.79]}})}));
// a small sun with sunglasses, for the flash
sk('p2_sun',{0:'#ffc928',1:'#f2803b',2:'#171440',3:'#fff3b0',5:'#0e0c2c',4:'#d5dbe2',9:'#ffffff'},{0:[0,.5,.45],1:[0,.5,.4],3:PXG,2:PXM,4:PXM,9:PXG},k=>({...voxel(k,'blink',.0068,q=>{q.S(0,.04,0,0,0);for(let i=0;i<8;i++){const a=i/8*TAU;q.B(i%2?1:3,.014,.02,.014,Math.cos(a)*.054,Math.sin(a)*.054,0,0,0,a-Math.PI/2)}for(const s of[1,-1]){q.B(2,.026,.018,.012,s*.016,.008,-.038);q.B(9,.007,.007,.01,s*.02,.012,-.043)}q.B(2,.06,.007,.012,0,.016,-.037);for(const x of[-.012,0,.012])q.B(5,.01,.007,.01,x,x?-.014:-.02,-.038);
  q.U(4,.01,.02,0,.05,.0);q.part('pin',0,.066,0);q.T(4,.014,.0035,TAU,-.022,.066,0);return{mz:[0,0,0],style:'throw'}})}));

// ----- the laurel set: every weapon in ivory, green and gold, with a branch of laurel growing along it -----
const LAU_COL={0:'#f1ebdb',1:'#c9962f',2:'#1d5a3c',4:'#ffe3a0',5:'#123626',6:'#e5b544',7:'#236846',9:'#2f8a58'},LAU_MR={0:[.08,.24,0],1:[1,.24,0],2:[.1,.36,0],4:[1,.14,0],5:[.25,.42,0],6:[1,.16,0],7:[.1,.36,0],9:[.1,.3,.03]};
// where the surface is when you look from one side: the outermost point of the model in a slice through z
function skinOf(L,z,s){let bx=-1,by=0,n=0;const P=new Float32Array(9);for(const[g]of L){const p=g.attributes.position.array,I=g.index&&g.index.array,c=I?I.length:p.length/3;for(let i=0;i<c;i+=3){let lo=1e9,hi=-1e9;for(let j=0;j<3;j++){const a=(I?I[i+j]:i+j)*3;P[j*3]=p[a]*s;P[j*3+1]=p[a+1];P[j*3+2]=p[a+2];lo=Math.min(lo,p[a+2]);hi=Math.max(hi,p[a+2])}if(z<lo||z>hi||hi-lo<1e-6)continue;for(let j=0;j<3;j++){const a=j*3,b=(j+1)%3*3,d=P[b+2]-P[a+2];if(Math.abs(d)<1e-7)continue;const u=(z-P[a+2])/d;if(u<0||u>1)continue;const x=P[a]+(P[b]-P[a])*u,y=P[a+1]+(P[b+1]-P[a+1])*u;if(x>bx+.0008){bx=x;by=y;n=1}else if(x>bx-.0008){by+=y;n++}}}}return n?[bx,by/n]:null}
const leafG=(l,w,t)=>new T.OctahedronGeometry(1,0).scale(t,w,l).translate(0,0,-l*.8);
function laurel(k,id){const meta=MODEL[id](k);k.root();const L=k.P.root.L.slice(),b=new T.Box3();for(const[g]of L){g.computeBoundingBox();b.union(g.boundingBox)}const z=b.getSize(V3()),c=b.getCenter(V3()),w=WEAPONS[id];
 if(id!=='c4'&&(w.util||z.z<z.y*1.15||id==='gate'||id==='mitts')){// short things wear a wreath
  const R=Math.max(z.x,z.z)*.5,y=id==='gate'?.16:c.y+z.y*.12,n=Math.max(9,Math.round(R*260)),q=id==='gate'||id==='barrier'||id==='patch';for(let i=0;i<Math.min(18,n);i++){const a=i/Math.min(18,n)*TAU,l=q?.03:Math.min(.017,R*.5),g=leafG(l,l*.42,l*.16);if(q){const r=id==='gate'?.085:Math.min(z.x,z.y)*.33;g.rotateX(Math.PI/2).rotateZ(a+(i%2?.5:-.5));k.put(g,i%3?9:6,c.x+Math.cos(a)*r,y+Math.sin(a)*r,b.min.z-.002)}else{g.rotateX(i%2?.5:-.35).rotateY(-a+Math.PI*.92);k.put(g,i%3?9:6,c.x+Math.cos(a)*(R+.001)*(z.x<z.z?z.x/z.z:1),y,c.z+Math.sin(a)*(R+.001)*(z.z<z.x?z.z/z.x:1))}}
  if(!q)k.put(new T.TorusGeometry(R*1.0,.0016,6,26).rotateX(Math.PI/2).scale(z.x<z.z?z.x/z.z:1,1,z.z<z.x?z.z/z.x:1),6,c.x,y,c.z);return meta}
 const thin=w.slot===2||w.melee,z0=thin?c.z+z.z*.06:Math.min(b.max.z-.02,.1),z1=thin?Math.min(-.02,c.z-z.z*.18):b.min.z+z.z*.12,n=clamp(Math.round(Math.abs(z0-z1)/.03),5,15),l=thin?.016:.0195;
 for(const s of[1,-1]){let p=null;for(let i=0;i<=n;i++){const q=z0+(z1-z0)*i/n,h=skinOf(L,q,s);if(!h||h[0]<.002)continue;const at=[h[0]*s,h[1],q],sz=l*(1-.45*i/n);for(const u of[1,-1]){const g=leafG(sz,sz*.36,sz*.14);g.rotateX(u*(.62+(i%2)*.14)).rotateY(-s*.16);k.put(g,(i+(u>0?0:1))%3?9:6,at[0]+s*.0005,at[1],at[2])}if(i%4===2)k.S(6,sz*.2,at[0]+s*.002,at[1]+sz*.3,q);if(p&&Math.hypot(p[0]-at[0],p[1]-at[1])<.02)k.K(6,.0011,p,at);p=at}}
 return meta}
for(const id in WEAPONS)SKIN_MODEL['la_'+id]={col:{...LAU_COL,...(WEAPONS[id].col&&WEAPONS[id].col[3]?{3:WEAPONS[id].col[3]}:{})},mr:LAU_MR,make:k=>laurel(k,id)};
AIMLESS.add('p2_duo');
