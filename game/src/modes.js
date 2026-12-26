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
 fog:{init(m){m.x={};const c=new T.Color(m.map.hor).lerp(new T.Color('#dfe6ea'),.45);scene.fog=new T.Fog(c,1.5,m.mode.fog);scene.background=c.clone();m.map.group.traverse(o=>{if(o.isMesh&&o.renderOrder>=5)o.visible=false})},note(){return'Listen for steps'}}
};
