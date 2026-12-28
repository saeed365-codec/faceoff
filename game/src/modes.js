// ---------- Faceoff's own arcade rules. m.x is the small shared state: the host changes it, everyone draws it ----------
const midOf=m=>{let b=null,d=1e9;for(let i=0;i<m.nav.ok.length;i++)if(m.nav.ok[i]){const p=m.nav.pos(i),l=Math.hypot(p.x,p.z)+p.y*.6;if(l<d){d=l;b=p}}return b||V3()};
const actOf=(m,id)=>m.actors.find(a=>a.id===id);
const RULES={
 // a golden hat: whoever wears it earns a point a second for the team
 hat:{init(m){const p=midOf(m);m.x={h:-1,p:[p.x,p.y,p.z],home:[p.x,p.y,p.z],s:[0,0],cd:0,lie:0}},
  tick(m,dt){const x=m.x;x.cd-=dt;const w=x.h>=0&&actOf(m,x.h);if(x.h>=0&&(!w||!w.alive)){if(w)x.p=[w.pos.x,Math.max(0,w.pos.y),w.pos.z];x.h=-1;x.cd=.5;x.lie=0}
   if(w&&w.alive){x.s[w.team]+=dt;m.score[w.team]=Math.floor(x.s[w.team])}else{x.lie+=dt;if(x.lie>14){x.p=x.home.slice();x.lie=0}if(x.cd<=0)for(const a of m.actors)if(a.alive&&Math.hypot(a.pos.x-x.p[0],a.pos.z-x.p[2])<1.15&&Math.abs(a.pos.y-x.p[1])<1.6){x.h=a.id;break}}},
  goal(m,a){const x=m.x,w=x.h>=0&&actOf(m,x.h);if(!w)return V3(...x.p);if(w===a)return null;return w.team===a.team&&w.pos.distanceTo(a.pos)<6?null:w.pos},
  view(m,dt){const x=m.x,R=m.rv;if(!R.g){const k=kit([pmat('#ffc928',{shine:1}),pmat('#f2503b')]);k.U(0,.42,.035,0,0,0,.42,26);k.U(0,.2,.26,0,.14,0,.235,22);k.U(1,.238,.06,0,.05,0,.238,22);R.g=k.g;R.b=new T.Mesh(new T.CylinderGeometry(.32,.32,30,16,1,true),new T.MeshBasicMaterial({color:'#ffc928',transparent:true,opacity:.2,depthWrite:false,side:T.DoubleSide,fog:false}));scene.add(R.g,R.b)}
   const w=x.h>=0&&actOf(m,x.h);R.g.visible=!(w===m.me&&m.me.cam===0&&!m.me.emote);if(w){R.g.position.set(w.pos.x,w.pos.y+1.93-w.crouch*.42,w.pos.z);R.g.rotation.y=w.yaw;R.g.scale.setScalar(.72)}else{R.g.position.set(x.p[0],x.p[1]+.55+Math.sin(G.time*2)*.08,x.p[2]);R.g.rotation.y=G.time*1.6;R.g.scale.setScalar(1)}R.b.visible=w!==m.me;R.b.position.set(R.g.position.x,R.g.position.y+15.6,R.g.position.z);R.b.material.color.set(!w?'#ffc928':w.team===m.me.team?'#4c8dff':'#ff5a4e');
   if(R.h!==x.h){if(R.h!==undefined&&w){Snd.prize(w.team===m.me.team?1:0);HUD.banner(w===m.me?'You have the hat':w.name+' has the hat',w.team===m.me.team?'Keep it on for points':'Knock it off',1.5,w.team===m.me.team)}R.h=x.h}},
  note(m){const x=m.x,w=x.h>=0&&actOf(m,x.h);return!w?'The hat is free':w===m.me?'You wear the hat':w.team===m.me.team?'Protect '+w.name:'Get '+w.name}},
 // a ticking potato: touch someone to get rid of it
 potato:{init(m){m.x={h:-1,t:0,n:0,cd:0,last:-1}},
  give(m,a){const x=m.x;x.last=x.h;x.h=a.id;x.cd=.9},
  tick(m,dt){const x=m.x,L=m.actors.filter(a=>a.alive);if(L.length<2){m.finish(L[0]?L[0].team:m.me.team);return}const fast=m.net||m.me.alive?1:2.6;let h=actOf(m,x.h);if(!h||!h.alive){h=pick(L);x.last=-1;x.h=h.id;x.t=Math.max(9,17-x.n*1.5);x.cd=1.2}
   x.cd-=dt*fast;x.t-=dt*fast;if(x.cd<=0)for(const b of L)if(b!==h&&Math.hypot(b.pos.x-h.pos.x,b.pos.z-h.pos.z)<1.25&&Math.abs(b.pos.y-h.pos.y)<1.6){this.give(m,b);break}
   if(x.t<=0){x.n++;h.hp=0;m.kill(h,h,'frag',false);if(m.net)Net.cast({t:'kill',v:h.id,k:h.id,w:'frag',h:false,ks:h.kills,score:m.score});x.h=-1}},
  touch(m,by,t){if(m.x.h===by.id&&m.x.cd<=0&&t.alive)this.give(m,t)},
  gone(m,t){const p=t.pos.clone();p.y+=1;Snd.boom(p.distanceTo(m.me.pos),p);m.ring(p,3.4,'#ffd98a');FX.burst(p,34,['#d9a563','#ffc928','#ff7a2f','#fff6e6'],9,13,.15,.9);m.shake=Math.max(m.shake,.05)},
  speed(m,a){return m.x.h===a.id?1.16:1},
  goal(m,a){const A=a.ai,x=m.x,h=actOf(m,x.h);if(!h)return null;if(h===a){let b=null,d=1e9;for(const c of m.actors)if(c.alive&&c!==a&&!(c.id===x.last&&x.cd>0)){const l=c.pos.distanceTo(a.pos)+(A.chase===c?-3:0);if(l<d){d=l;b=c}}A.chase=b;return b&&b.pos}
   A.fl=(A.fl||0)-.016;if(!A.flee||A.fl<=0||A.flee.distanceTo(a.pos)<1.5||h.pos.distanceTo(a.pos)<5&&A.fl<1.6){A.fl=2.4;let b=null,d=-1e9;for(let i=0;i<9;i++){const p=m.nav.rand(),l=p.distanceTo(h.pos)-p.distanceTo(a.pos)*.55;if(l>d){d=l;b=p}}A.flee=b}return A.flee},
  view(m,dt){const x=m.x,R=m.rv,h=actOf(m,x.h);if(!R.g){const k=kit([pmat('#b9834a'),pmat('#1c1633'),pmat('#ffb300',{glow:1})]);k.S(0,.2,0,0,0,1.25,.95,1);for(const[a,b]of[[.12,.1],[-.16,.06],[.02,-.12],[-.08,-.08]])k.S(1,.02,a,b,-.17);k.C(1,.012,.1,0,.2,0);k.S(2,.035,0,.27,0);R.g=k.g;scene.add(R.g)}R.g.visible=!!h&&!(h===m.me&&m.me.cam===0&&!m.me.emote);if(!h)return;R.g.position.set(h.pos.x,h.pos.y+2.15+Math.sin(G.time*9)*.03,h.pos.z);R.g.rotation.y=G.time*3;const u=x.t<5?1+Math.max(0,Math.sin(G.time*(x.t<2.5?24:13)))*.35:1;R.g.scale.setScalar(u);FX.add(R.g.position.clone().add(V3(0,.3*u,0)),V3(rnd(-1,1),rnd(1,2.4),rnd(-1,1)),'#ffd34d',.04,.3,5);
   R.k=(R.k||0)-dt;if(R.k<=0&&x.t>0){R.k=x.t<2.5?.16:x.t<5?.32:.75;const d=h.pos.distanceTo(m.me.pos);if(d<26)Snd.tickK(x.t<2.5?1500:1150,.5/(1+d*.12))}if(R.h!==x.h){if(h===m.me){Snd.beep(true);HUD.banner('You have the potato','Touch someone, quick',1.3,false)}else if(R.h===m.me.id)HUD.banner('Passed it','Now run',1,true);R.h=x.h}},
  note(m){const x=m.x,h=actOf(m,x.h);return h?`${h===m.me?'You have':h.name+' has'} it: ${Math.max(0,x.t).toFixed(0)}`:''},
  mine(m){return m.x.h===m.me.id}},
 // everyone for themselves: points for knockouts, more for the head
 solo:{init(m){m.x={p:{}};m.rv.say={}},
  gone(m,t,by,head){if(by===t)return;const p=m.x.p||(m.x.p={}),n=p[by.id]=(p[by.id]||0)+m.mode.pts[head?1:0],left=m.mode.win-n;if(left>0&&left<=50&&!m.rv.say[by.id]){m.rv.say[by.id]=1;Snd.beep(by!==m.me);HUD.banner(by===m.me?`${left} points to go`:`${by.name}: ${left} points to go`,by===m.me?'One more push':'Stop them',1.6,by===m.me)}},
  note(m){const b=m.actors.slice().sort((x,y)=>m.points(y)-m.points(x))[0],n=m.points(b);return!n?`First to ${m.mode.win} points`:b===m.me?`You lead with ${n} of ${m.mode.win}`:`${b.name} leads with ${n} of ${m.mode.win}`},
  mine(m){const n=m.points(m.me);return n>0&&m.actors.every(a=>m.points(a)<=n)}},
 // the same surprise weapons for everyone, new ones every twenty seconds
 dip:{init(m){m.x={n:1+(Math.random()*1e6|0),t:20}},tick(m,dt){const x=m.x;x.t-=dt;if(x.t<=0){x.n++;x.t=20}},
  kit(n){const r=seeded(n*31+7);return[0,1,2,3].map(s=>pickN(bySlot(s).filter(w=>w.id!=='patch'),1,r)[0].id)},
  give(m,a){a.loadout=this.kit(m.x.n).slice();a.refill();a.reloadT=0;a.parryT=0;a.dashT=0;a.burst=0;a.held=null;a.drawT=.25;m.hold(a)},placed(m,a){this.give(m,a)},
  view(m){const R=m.rv;if(R.n===m.x.n)return;const first=R.n===undefined;R.n=m.x.n;for(const a of m.actors)if(a.alive)this.give(m,a);if(m.phase==='play'||!first){Snd.prize(0);HUD.banner(WEAPONS[m.me.loadout[0]].name,'New weapons for everyone',1.5)}},
  note(m){return`New weapons in ${Math.max(0,Math.ceil(m.x.t))}`}},
 // a knockout trades weapons: the winner takes what the other one carried
 trade:{init(m){m.x={}},gone(m,t,by){if(by===t||!by.alive)return;const a=t.loadout,b=by.loadout;t.next=b.slice();const s=by.slot;by.loadout=a.slice();by.refill();by.reloadT=by.parryT=by.dashT=0;by.hitQ=by.utilQ=null;by.burst=0;by.slot=s;by.held=null;by.drawT=.25;m.hold(by);if(by===m.me)HUD.banner(WEAPONS[a[0]].name,'Taken from '+t.name,1.3,true)},note(){return'Knock out, take over'}},
 // parts of the floor light up, then burn
 floor:{init(m){m.x={z:[],n:0,t:2.5}},reset(m){m.x.z=[];m.x.t=3;m.rv.z=[]},
  tick(m,dt){const x=m.x;if((x.t-=dt)>0)return;const late=1-clamp(m.t/ROUND_TIME,0,1);x.t=lerp(3.4,1.5,late);const L=m.actors.filter(a=>a.alive);for(let i=0;i<(late>.45?3:2);i++){const p=i||!L.length?m.nav.rand():pick(L).pos;x.z.push([++x.n,+p.x.toFixed(1),+Math.max(0,p.y).toFixed(1),+p.z.toFixed(1)])}if(x.z.length>9)x.z.splice(0,x.z.length-9)},
  view(m,dt){const R=m.rv;R.z=R.z||[];R.seen=R.seen||0;for(const[n,X,Y,Z]of m.x.z)if(n>R.seen){R.seen=n;const o=V3(X,Y+.4,Z),f=m.ray(o,V3(0,-1,0),12),y=o.y-f.t+.03,g=new T.Mesh(cgeo.warn||(cgeo.warn=new T.RingGeometry(.86,1,40).rotateX(-Math.PI/2)),new T.MeshBasicMaterial({color:'#ff5a1f',transparent:true,depthWrite:false}));g.position.set(X,y,Z);scene.add(g);R.z.push({g,t:0,p:V3(X,y,Z)})}
   for(let i=R.z.length-1;i>=0;i--){const q=R.z[i];q.t+=dt;q.g.scale.setScalar(2.7*Math.min(1,q.t*3));q.g.material.opacity=.55+Math.sin(q.t*18)*.4;if(q.t>1.7||m.phase!=='play'){scene.remove(q.g);q.g.material.dispose();R.z.splice(i,1);if(m.phase==='play')m.addFire(q.p,{w:WEAPONS.scorch,a:null,ghost:m.client},2.7,13)}}},
  note(){return'Leave the orange circles'}},
 // a circle of light that pays whoever stands in it alone
 spot:{R:2.9,init(m){const p=midOf(m);m.x={p:[p.x,p.y,p.z],t:25,s:[0,0],w:-1,n:0}},
  tick(m,dt){const x=m.x;if((x.t-=dt)<=0){x.t=25;x.n++;let b=null,d=-1;for(let i=0;i<12;i++){const p=m.nav.rand(),l=Math.min(16,Math.hypot(p.x-x.p[0],p.z-x.p[2]))-Math.abs(p.x)*.3-Math.max(0,Math.abs(p.z)-m.map.hz*.55)*2.4-p.y*1.5;if(l>d||!b){d=l;b=p}}x.p=[+b.x.toFixed(2),+b.y.toFixed(2),+b.z.toFixed(2)]}
   const n=[0,0];for(const a of m.actors)if(a.alive&&this.inside(m,a))n[a.team]++;x.w=n[0]&&n[1]?2:n[0]?0:n[1]?1:-1;if(x.w===0||x.w===1){x.s[x.w]+=dt;m.score[x.w]=Math.floor(x.s[x.w])}},
  inside(m,a){const p=m.x.p;return Math.hypot(a.pos.x-p[0],a.pos.z-p[2])<this.R&&Math.abs(a.pos.y-p[1])<2},
  goal(m,a){const p=m.x.p,A=a.ai;if(this.inside(m,a)&&Math.hypot(a.pos.x-p[0],a.pos.z-p[2])<1.9)return null;return A.tgt&&A.tgt.pos.distanceTo(a.pos)<4?null:V3(...p)},
  view(m){const x=m.x,R=m.rv;if(!R.g){R.g=new T.Mesh(new T.RingGeometry(.93,1,56).rotateX(-Math.PI/2),new T.MeshBasicMaterial({transparent:true,opacity:.95,depthWrite:false,fog:false}));R.d=new T.Mesh(new T.CircleGeometry(.93,48).rotateX(-Math.PI/2),new T.MeshBasicMaterial({transparent:true,opacity:.24,depthWrite:false,fog:false}));R.b=new T.Mesh(new T.CylinderGeometry(.34,1,26,40,1,true),new T.MeshBasicMaterial({transparent:true,opacity:.13,depthWrite:false,side:T.DoubleSide,fog:false}));scene.add(R.g,R.d,R.b);R.p=V3(...x.p)}
   R.p.lerp(R.v||(R.v=V3()).set(...x.p),.12);R.v.set(...x.p);const us=m.me.team,c=x.w===2?'#ffffff':x.w<0?'#ffe27a':x.w===us?'#4c8dff':'#ff5a4e';for(const o of[R.g,R.d,R.b]){o.material.color.set(c);o.position.copy(R.p);o.position.y+=.05;o.scale.set(this.R,1,this.R)}R.b.position.y+=13;if(R.n!==undefined&&R.n!==x.n){Snd.prize(0);HUD.banner('The light moves','Follow it',1.3)}R.n=x.n},
  note(m){const x=m.x,us=m.me.team;return x.w===2?'Both teams in the light':x.w===us?'Your team has the light':x.w>=0?'They have the light':'The light is free: '+Math.ceil(x.t)},
  mine(m){return m.x.w===m.me.team}},
 // knocked out players drop coins, anyone may pick them up
 coins:{init(m){m.x={c:[],n:0,s:[0,0]}},
  gone(m,t){if(!m.auth)return;const x=m.x;for(let i=0;i<3;i++){const a=i*2.1+t.id,p=m.nav.pos(m.nav.cell(t.pos.x+Math.cos(a)*.9,t.pos.z+Math.sin(a)*.9)),ok=Math.abs(p.y-t.pos.y)<1.3;x.c.push([++x.n,+(ok?p.x:t.pos.x).toFixed(1),+(ok?p.y:Math.max(0,t.pos.y)).toFixed(1),+(ok?p.z:t.pos.z).toFixed(1)])}if(x.c.length>27)x.c.splice(0,x.c.length-27)},
  tick(m){const x=m.x;for(let i=x.c.length-1;i>=0;i--){const c=x.c[i];for(const a of m.actors)if(a.alive&&Math.hypot(a.pos.x-c[1],a.pos.z-c[3])<1.05&&Math.abs(a.pos.y-c[2])<1.5){x.c.splice(i,1);m.score[a.team]=++x.s[a.team];x.l=[c[0],a.id];break}}},
  goal(m,a){if(a.ai.tgt&&a.ai.tgt.pos.distanceTo(a.pos)<7)return null;let b=null,d=26;for(const c of m.x.c){const l=Math.hypot(a.pos.x-c[1],a.pos.z-c[3])+Math.abs(a.pos.y-c[2])*2;if(l<d){d=l;b=c}}return b&&V3(b[1],b[2],b[3])},
  view(m,dt){const R=m.rv,x=m.x;if(!R.m){const g=new T.CylinderGeometry(.27,.27,.07,20).rotateX(Math.PI/2);R.m=new Map();R.g=g;R.mt=pmat('#ffc928',{shine:1})}const on=new Set();for(const[n,X,Y,Z]of x.c){on.add(n);let o=R.m.get(n);if(!o){o=new T.Mesh(R.g,R.mt);o.userData.t=0;R.m.set(n,o);scene.add(o)}o.userData.t+=dt;const u=Math.min(1,o.userData.t*2.4);o.position.set(X,Y+.5+Math.sin(u*Math.PI)*1.1+Math.sin(G.time*3+n)*.05,Z);o.rotation.y=G.time*3.4+n}
   for(const[n,o]of R.m)if(!on.has(n)){scene.remove(o);R.m.delete(n);const a=x.l&&x.l[0]===n&&actOf(m,x.l[1]);FX.burst(o.position,8,['#ffc928','#fff1b0'],3,6,.07,.45);if(a===m.me)Snd.prize(0)}},
  note(m){const n=m.x.c.length;return n?n+(n===1?' coin':' coins')+' on the floor':'Knock someone out for coins'}},
 // nobody leaves the round: at zero health you freeze until a team mate stands next to you
 thaw:{init(m){m.x={f:{}}},reset(m){m.x.f={}},safe(m,t){return m.x.f[t.id]!==undefined},
  down(m,t,by){t.hp=1;t.ice=0;t.thaw=0;t.chill=0;m.x.f[t.id]=0;if(by!==t)by.kills++;t.deaths++;m.freeze(t,12);if(by===m.me&&by!==t){Snd.kill();HUD.kill(t.name,false,'Frozen')}},
  tick(m,dt){const f=m.x.f,L=[0,0],F=[0,0];for(const a of m.actors)if(a.alive)L[a.team]++;for(const k in f){const a=actOf(m,+k);if(!a||!a.alive){delete f[k];continue}const h=m.actors.some(b=>b!==a&&b.alive&&b.team===a.team&&f[b.id]===undefined&&b.pos.distanceTo(a.pos)<2.1);f[k]=clamp(f[k]+(h?dt/1.5:-dt*.5),0,1);if(f[k]>=1){delete f[k];a.hp=80;a.ice=.01}else{a.ice=12;a.hp=1;F[a.team]++}}
   for(const t of[0,1])if(L[t]&&F[t]>=L[t]){m.endRound(F[1-t]>=L[1-t]?-1:1-t);return}},
  goal(m,a){const f=m.x.f;let b=null,d=30;for(const c of m.actors)if(c.alive&&c!==a&&c.team===a.team&&f[c.id]!==undefined){const l=c.pos.distanceTo(a.pos);if(l<d){d=l;b=c}}if(!b)return null;return d<1.7?a.pos.clone():b.pos},
  view(m){const R=m.rv,f=m.x.f;R.o=R.o||{};for(const k in f){let o=R.o[k];const a=actOf(m,+k);if(!a)continue;if(!o){o=R.o[k]=new T.Mesh(cgeo.warn||(cgeo.warn=new T.RingGeometry(.86,1,40).rotateX(-Math.PI/2)),new T.MeshBasicMaterial({color:a.team===m.me.team?'#7fe3ff':'#ffffff',transparent:true,depthWrite:false}));scene.add(o)}o.visible=true;o.position.copy(a.pos);o.position.y+=.06;o.scale.setScalar(2.1*(1-f[k]*.7));o.material.opacity=.35+f[k]*.6}for(const k in R.o)if(f[k]===undefined)R.o[k].visible=false},
  note(m){const f=m.x.f,n=[0,0];for(const k in f){const a=actOf(m,+k);if(a)n[a.team===m.me.team?0:1]++}return n[0]?`${n[0]} of your team frozen, thaw them`:n[1]?`${n[1]} of them frozen`:'Freeze them all'},
  mine(m){const f=m.x.f;return m.actors.some(a=>a.team===m.me.team&&f[a.id]!==undefined)}},
 // health runs down, hits charge it
 battery:{init(m){m.x={}},tick(m,dt){for(const a of m.actors)if(a.alive&&a.hp>12)a.hp=Math.max(12,a.hp-dt*4.5)},hit(m,by,t,n){if(by.alive)by.hp=Math.min(MAX_HP,by.hp+n*.6)},gone(m,t,by){if(m.auth&&by!==t&&by.alive)by.hp=MAX_HP},note(m){const u=Math.round(clamp(m.me.hp/MAX_HP,0,1)*100);return u<30?'Battery low: hit someone':'Battery '+u+'%'},mine(m){return m.me.hp<MAX_HP*.3}},
 fog:{init(m){m.x={};const c=new T.Color(m.map.hor).lerp(new T.Color('#dfe6ea'),.45);scene.fog=new T.Fog(c,1.5,m.mode.fog);scene.background=c.clone();m.map.group.traverse(o=>{if(o.isMesh&&o.renderOrder>=5)o.visible=false})},note(){return'Listen for steps'}}
};
