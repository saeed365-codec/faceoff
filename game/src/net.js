// ---------- online: direct player-to-player rooms (PeerJS). The host keeps health, score and rounds. ----------
// what a player can give to another one: the amounts on the buttons, the most at once and the most that one player gets in a day
const GIFTS={k:{n:'key',i:'key',by:[1,5,10,25],max:100,day:500},t:{n:'ticket',i:'tix',by:[1,5,10,25],max:100,day:500},l:{n:'laurel',i:'leaf',by:[10,50,100,500],max:500,day:5000}};
const giftKind=k=>k==='k'||k==='t'||k==='l'?k:'',giftWord=(k,n)=>`${n} ${GIFTS[k].n}${n===1?'':'s'}`,giftHave=k=>k==='l'?S.rk.lau:k==='t'?S.tickets:S.keys;
function giftAdd(k,n){const v=Math.max(0,giftHave(k)+n);if(k==='l')S.rk.lau=v;else if(k==='t')S.tickets=v;else S.keys=v}
const num=(v,a,b)=>Number.isFinite(+v)?clamp(+v,a,b):0;
const cleanName=s=>String(s||'Player').replace(/[^\p{L}\p{N} _.-]/gu,'').trim().slice(0,14)||'Player';
const cleanLoad=l=>Array.isArray(l)&&l.length===4&&l.every((x,i)=>WEAPONS[x]&&WEAPONS[x].slot===i)?l.slice():DEFAULT_SAVE().loadout;
const cleanGear=g=>{const o={};if(g&&typeof g==='object')for(const k in WEAPONS)if(g[k])o[k]={skin:SKINS[g[k].skin]&&SKINS[g[k].skin].w===k?g[k].skin:'none',wrap:WRAPS[g[k].wrap]?g[k].wrap:'none',charm:CHARMS[g[k].charm]?g[k].charm:'none',finisher:FINISHERS[g[k].finisher]?g[k].finisher:'none'};return o};
const Net={role:null,peer:null,conns:[],lobby:[],id:'',mode:'1v1',up:0,status:'',
 opts(){try{const h=localStorage.getItem('faceoff-peer-server');if(h){const[a,p]=h.split(':');return{host:a,port:+p,path:'/',secure:false,key:'peerjs'}}}catch(e){}return{}},
 supported(){return typeof Peer!=='undefined'&&!!window.RTCPeerConnection},
 mine(){return{v:VERSION,name:cleanName(S.name),char:S.char,loadout:S.loadout,gear:S.gear,finisher:S.finisher}},
 say(t){this.status=t;UI.netStatus()},
 host(mode){this.close();this.via='online';this.rate=.05;this.role='host';this.mode=mode;this.lobby=[{...this.mine(),id:0}];this.id='';this.say('Opening your server...');if(!this.supported())return this.say('This browser window does not allow online play. Open the downloaded file in Chrome.');
  const code=Array.from(crypto.getRandomValues(new Uint8Array(6)),b=>'ABCDEFGHJKMNPQRSTUVWXYZ23456789'[b%31]).join('');const p=this.peer=new Peer('faceoff-'+code,this.opts());p.on('open',()=>{this.id=code;this.say('Waiting for players to join...')});p.on('error',e=>this.fail(e));
  p.on('connection',c=>this.take(c))},
 // a guest at the door, over the internet or directly
 take(c){c.on('open',()=>{if(G.match||this.lobby.length>=this.max()){c.send({t:'full'});setTimeout(()=>c.close(),400);return}c.pid=1+Math.max(0,...this.lobby.map(l=>l.id));this.conns.push(c)});c.on('data',d=>{c.last=performance.now();try{this.fromClient(c,d)}catch(e){console.warn('bad message',e)}});const gone=()=>this.drop(c);c.on('close',gone);c.on('error',gone)},
 max(){return MODES[this.mode].n*2},
 join(code){this.close();this.via='online';this.rate=.05;this.role='client';code=String(code).toUpperCase().replace(/[^A-Z0-9]/g,'');if(code.length!==6)return this.say('A server ID has 6 letters and numbers.');this.say('Joining...');if(!this.supported())return this.say('This browser window does not allow online play. Open the downloaded file in Chrome.');
  const p=this.peer=new Peer(this.opts());p.on('error',e=>this.fail(e));p.on('open',()=>this.enter(p.connect('faceoff-'+code,{reliable:true}),code))},
 enter(c,code){this.conns=[c];c.on('open',()=>{rollRandom();c.send({t:'hello',...this.mine()});this.id=code;this.say('Joined. Waiting for the host to start...')});c.on('data',d=>{c.last=performance.now();try{this.fromHost(d)}catch(e){console.warn('bad message',e)}});c.on('close',()=>{if(this.role==='client')this.hostGone()})},
 hostGone(){const m=G.match,duel=m&&m.mode.n===1,who=m?m.actors[0].name:'The host';this.close();if(duel){if(m.phase!=='over')m.finish(m.me.team);UI.res.left=who;UI.draw();return}if(m)leaveMatch(1);if(this.via==='blue'){Direct.end();Direct.mode='join';UI.go('blue');Direct.tell('The link to the host is gone.');return}UI.go('online');this.say('The host closed the server.')},
 fail(e){const m={'peer-unavailable':'No server found with that ID.',network:'Cannot reach the online service. Check your internet, and play from the downloaded file in Chrome.','unavailable-id':'That ID was taken. Try again.'}[e.type]||'Connection problem. Please try again.';this.say(m)},
 close(){const D=this.conns.filter(c=>c.direct);this.role=null;this.owe={k:0,t:0,l:0};this.wait=0;this.rtt=0;this.pings={};const p=this.peer;this.peer=null;this.conns=[];this.me=0;for(const c of D)c.close();if(this.via==='blue')Direct.end();this.lobby=[];this.id='';if(p)p.destroy()},
 cast(d,skip){for(const c of this.conns)if(c.open&&c.pid&&c!==skip)c.send(d)},
 send(d){if(this.role==='client'){const c=this.conns[0];if(c&&c.open)c.send(d)}else this.cast(d)},
 act(id){return G.match&&G.match.actors.find(a=>a.id===id)},
 drop(c){const i=this.conns.indexOf(c);if(i<0)return;this.conns.splice(i,1);const l=this.lobby.find(x=>x.id===c.pid);this.lobby=this.lobby.filter(x=>x.id!==c.pid);const a=this.act(c.pid),m=G.match,who=l?l.name:'Your rival';
  // one against one: whoever stays wins, and can let somebody else in
  if(m&&m.mode.n===1&&a){if(m.phase!=='over')m.finish(m.me.team);if(UI.res){UI.res.left=who;UI.draw()}}else if(a&&m){a.remote=false;a.isBot=true;a.skill=SKILLS[S.skill];a.np=null;HUD.chat('',`${l?l.name:'A player'} left. A bot took over.`)}this.sync()},
 sync(){for(const c of this.conns)if(c.open&&c.pid)c.send({t:'lobby',l:this.lobby.map(x=>x.name),i:this.lobby.map(x=>x.id),you:c.pid,mode:this.mode});UI.netStatus()},
 // the host runs the evening: another match for everyone, or everyone goes home
 bye(){this.cast({t:'bye'});leaveMatch();UI.go('home');setTimeout(()=>this.close(),350)},
 start(){if(S.rnd.mode){const L=Object.keys(MODES).filter(k=>!MODES[k].range&&MODES[k].n*2>=this.lobby.length);S.mode=this.mode=pick(L)}const md=MODES[this.mode],R=[];rollRandom({map:1});this.lobby[0]={...this.mine(),id:0};this.lobby.forEach((l,i)=>R.push({...l,team:md.solo?i:i%2}));const names=shuffle(BOT_NAMES);while(R.length<md.n*2){const i=R.length;R.push(makeBot(100+i,names.pop(),md.solo?i:i%2,!md.solo&&i%2&&R[i-1].isBot?R[i-1].loadout:0))}const map=S.map;
  for(const c of this.conns)c.send({t:'start',mode:this.mode,map,you:c.pid,r:R.map(({id,name,char,team,loadout,gear,finisher})=>({id,name,char,team,loadout,gear,finisher}))});startMatch({mode:this.mode,map,net:'host',roster:R.map(r=>({...r,local:r.id===0,remote:r.id>0&&r.id<100}))})},
 fromClient(c,d){const m=G.match;if(d.t==='hello'){if(this.lobby.some(l=>l.id===c.pid)||m)return;if(this.lobby.length>=this.max()){c.send({t:'full'});return}if(d.v!==VERSION){c.send({t:'old',v:VERSION});return}this.lobby.push({id:c.pid,name:cleanName(d.name),char:CHARS[d.char]?d.char:'rook',loadout:cleanLoad(d.loadout),gear:cleanGear(d.gear),finisher:FINISHERS[d.finisher]?d.finisher:'none'});this.sync();return}
  if(d.t==='pong'){c.rtt=lerp(c.rtt||num(performance.now()-d.s,0,3000),num(performance.now()-d.s,0,3000),.35);return}if(d.t==='ping'){c.send({t:'pong',s:+d.s});return}if(d.t==='give'){this.gift(c.pid,num(d.to,0,999)|0,num(d.n,0,999)|0,c,giftKind(d.k));return}
  const a=this.act(c.pid);if(!m||!a)return;
  if(d.t==='st'){if(d.tp!==a.tp||!a.alive)return;this.state(a,d.s)}
  else if(d.t==='shot'){this.remoteShot(a,d);this.cast({...d,id:a.id},c)}
  else if(d.t==='dmg'){const t=this.act(d.id),w=WEAPONS[d.w];if(!t||!w)return;const mx=Math.max(w.assassin?MAX_HP:0,Math.abs(w.dmg)*(w.head||w.back||1)*(w.back||1)*(w.pellets||1),(w.act?w.act.dmg:0)*(w.back||1),(w.dash?w.dash.dmg:0),w.stab||0)+1;m.damage(t,w.util==='heal'?(t===a?w.dmg:0):num(d.a,0,mx),a,w.id,!!d.h,t.eye(),d.o?1:0)}
  else if(d.t==='ice'){const t=this.act(d.id),w=WEAPONS[d.w];if(t&&w&&(w.ice||w.ray))m.frost(t,a,w.id,num(d.s,0,w.ice||w.ray.s))}
  else if(d.t==='push'){const t=this.act(d.id);if(t&&t!==a&&Array.isArray(d.v))m.shove(t,num(d.v[0],-20,20),num(d.v[1],-5,12),num(d.v[2],-20,20))}
  else if(d.t==='load'){a.next=cleanLoad(d.l);const l=this.lobby.find(x=>x.id===c.pid);if(l)l.loadout=cleanLoad(d.l)}else if(d.t==='chat'){const x=String(d.x||'').slice(0,120);HUD.chat(a.name,x);this.cast({t:'chat',n:a.name,x},c)}},
 state(a,s){if(!Array.isArray(s))return;a.np=V3(num(s[0],-60,60),num(s[1],-10,60),num(s[2],-60,60));a.nyaw=num(s[3],-10,10);a.nl=num(s[4],-2,2);a.nc=num(s[5],0,1);const sl=num(s[6],0,3)|0;if(sl!==a.slot||a.held!==a.loadout[sl]){a.slot=sl;G.match.hold(a)}a.emote=EMOTES[s[7]]?s[7]:null},
 // freezing, cold, the shield and what still burns: only the host decides them
 extra(m,a){const L=m.burns;return[+a.ice.toFixed(1),Math.round(a.chill),Math.round(a.shield),L?L.reduce((s,b)=>b.t===a?s|(WEAPONS[b.wid].poison?2:1):s,0):0]},
 takeExtra(m,x,e){if(!Array.isArray(e))return;const i=num(e[0],0,12);if(i>0&&!(x.ice>0)&&x.alive){x.ice=i;m.iced(x)}else if(!(i<=0&&x.ice>0&&x.ice<.4))x.ice=i;x.chill=num(e[1],0,100);if(x.chill>0)x.chT=.5;x.shield=num(e[2],0,2000);x.fx=num(e[3],0,3)|0},
 pack(a){const r=v=>Math.round(v*100)/100;return[r(a.pos.x),r(a.pos.y),r(a.pos.z),r(a.yaw),r(a.pitch),r(a.crouch),a.slot,a.emote||0]},
 shot(a,w,o,D,x){this.send({t:'shot',id:a.id,w,...(x?{x:1}:{}),o:o.toArray().map(v=>+v.toFixed(2)),d:D.map(d=>d.toArray().map(v=>+v.toFixed(4)))})},
 remoteShot(a,d){const w=WEAPONS[d.w],m=G.match;if(!w||!Array.isArray(d.o)||!Array.isArray(d.d))return;if(w.util==='rush'){const g=G.match;if(a.alive&&!(a.rushT>.5))g.rush(a);return}if(w.util==='c4'&&!d.d.length){m.detonate(a);return}if(w.parry&&!d.d.length){m.parry(a,w,true);return}if(w.ray&&d.x){const q=d.d[0]||[0,0,-1];m.frostRay(a,w,true,V3(num(q[0],-1,1),num(q[1],-1,1),num(q[2],-1,1)));return}if(w.act&&d.x){m.act(a,w,true);if(w.act.k==='throw')return;return}if(w.melee){a.swing=1;Snd.shot(w.id,a.pos.distanceTo(m.me.pos));return}const v=q=>V3(num(q[0],-99,99),num(q[1],-99,99),num(q[2],-99,99));m.launch(a,w,v(d.o),d.d.slice(0,12).map(v),true)},
 fromHost(d){const m=G.match;switch(d.t){
  case'bye':if(G.match&&G.match.mode.n===1&&G.match.phase!=='over'){this.hostGone();return}this.close();if(G.match)leaveMatch(1);UI.res=null;UI.go('home');toast('The host ended the game');return;case'old':this.say(`You and the host have different versions of Faceoff (yours is ${VERSION}, the host has ${cleanName(d.v)}). Both need the newest one.`);break;case'full':this.say('That server is full or already playing.');break;case'lobby':this.lobby=(d.l||[]).slice(0,10).map((n,i)=>({name:cleanName(n),id:Array.isArray(d.i)?num(d.i[i],0,999)|0:-1}));this.me=num(d.you,0,999)|0;if(MODES[d.mode])this.mode=d.mode;UI.netStatus();break;
  case'start':if(!MODES[d.mode]||!MAPS[d.map])return;startMatch({mode:d.mode,map:d.map,net:'client',roster:d.r.slice(0,10).map(r=>({id:+r.id,name:cleanName(r.name),char:CHARS[r.char]?r.char:'rook',team:+r.team,loadout:cleanLoad(r.loadout),gear:cleanGear(r.gear),finisher:r.finisher,local:r.id===d.you,remote:r.id!==d.you}))});break;
  case'ping':this.send({t:'pong',s:+d.s});return;case'pong':this.rtt=lerp(this.rtt||num(performance.now()-d.s,0,3000),num(performance.now()-d.s,0,3000),.35);return;
  case'pings':this.pings={};if(d.p&&typeof d.p==='object')for(const k of Object.keys(d.p).slice(0,12))this.pings[+k]=num(d.p[k],0,3000);UI.netPings();return;
  case'gift':this.gotGift(cleanName(d.f),num(d.n,0,500)|0,giftKind(d.k));return;case'gave':{const k=giftKind(d.k),n=k?Math.min(num(d.n,0,500)|0,this.owe[k]):0;if(!n)return;this.owe[k]-=n;this.sent(d.ok?n:0,cleanName(d.w),k);return};
  case'chat':HUD.chat(cleanName(d.n),String(d.x||'').slice(0,120));break}
  if(!m)return;const a=this.act(d.id);switch(d.t){
  case'round':m.round=+d.n;m.score=d.score;for(const x of m.actors)if(d.pos[x.id])m.place(x,d.pos[x.id].map(v=>num(v,-99,99)));m.applyRound();break;
  case'spawn':if(a)m.place(a,d.p.map(v=>num(v,-99,99)));break;case'shot':if(a&&a!==m.me)this.remoteShot(a,d);break;case'hurt':{const b=this.act(d.by);if(a===m.me&&b)m.hurt(b);break}
  case'kill':{const v=this.act(d.v),k=this.act(d.k);if(v&&k&&v.alive){m.kill(v,k,d.w,d.h);k.kills=+d.ks;m.score=d.score}break}
  case'end':m.phase='end';m.t=9;m.score=d.score;m.showEnd(d.team);break;case'over':m.score=d.score;for(const s of d.st){const x=this.act(s[0]);if(x)[x.kills,x.deaths,x.dmg]=s.slice(1)}m.finish(d.team);break;
  case'snap':m.stop=!!d.z;if(d.x&&typeof d.x==='object'&&!Array.isArray(d.x))m.x=d.x;if(Array.isArray(d.sc)&&m.mode.own)m.score=d.sc.slice(0,2).map(v=>num(v,0,999));/* this side counted down a moment faster than the host: the match does not start twice */const early=d.p==='count'&&m.phase==='play'&&+d.c<.6;if(!early&&(Math.abs(m.t-d.c)>.3||m.phase!==d.p))m.t=num(d.c,0,999);if(!early&&m.phase!=='over'&&['count','play','end'].includes(d.p))m.phase=d.p;for(const s of d.a){const x=this.act(s[0]);if(!x)continue;x.hp=num(s[1],0,MAX_HP);x.kills=+s[2];x.deaths=+s[3];x.dmg=+s[4];if(Array.isArray(s[6])&&s[6].length===4&&!m.mode.lock&&s[6].every(w=>WEAPONS[w])){if(x!==m.me)x.loadout=s[6];else if(m.mode.noload&&x.alive&&s[6].join()!==x.loadout.join()){x.loadout=s[6];x.refill();m.hold(x)}}if(x!==m.me)this.state(x,s[5]);this.takeExtra(m,x,s[7])}break;
  case'push':if(a===m.me&&Array.isArray(d.v)&&a.alive)m.shove(a,num(d.v[0],-20,20),num(d.v[1],-5,12),num(d.v[2],-20,20));break;}},
 // ----- donations: keys from one player to another. Only while somebody else is on the server, and never more than you have -----
 others(){const me=this.role==='host'?0:this.me;return this.role?this.lobby.filter(l=>l.id!==me&&l.id>=0):[]},
 give(to,n,k='k'){n=Math.floor(n);const G=GIFTS[k];if(!G||!(n>0&&n<=G.max)||giftHave(k)<n||!this.others().some(l=>l.id===to)||this.wait)return;if(this.role==='host'){const w=this.lobby.find(l=>l.id===to);if(this.gift(0,to,n,null,k))this.sent(n,w.name,k);return}this.wait=n;clearTimeout(this.waitT);this.waitT=setTimeout(()=>{this.wait=0},4000);/* what was sent and not answered yet: the host cannot take more than this */this.owe[k]+=n;this.send({t:'give',to,n,k})},owe:{k:0,t:0,l:0},
 // the host passes it on. True when it arrived
 gift(from,to,n,c,k){const f=this.lobby.find(l=>l.id===from),w=this.lobby.find(l=>l.id===to);let ok=!!(k&&f&&w&&from!==to&&n>0&&n<=GIFTS[k].max);if(ok){if(to===0)this.gotGift(f.name,n,k);else{const q=this.conns.find(x=>x.pid===to&&x.open);if(q)q.send({t:'gift',f:f.name,n,k});else ok=false}}if(c)c.send({t:'gave',ok:ok?1:0,n,k,w:w?w.name:''});return ok},
 sent(n,who,k){this.wait=0;if(!n||!k)return toast('The donation did not arrive. Nothing was taken.');giftAdd(k,-n);/* thank you: every donation that arrives gives the Bubbles wrap for one random weapon */const w=freeWeapon('wrap','bubbles');if(w)S.bag.push('wrap:bubbles@'+w);save();Snd.prize(w?3:1);toast(`You donated ${giftWord(k,n)} to ${who}.${w?` The Bubbles wrap for your ${WEAPONS[w].name} is in your Backpack!`:''}`);UI.netStatus()},
 gotGift(who,n,k){if(!(n>0)||!k)return;/* only so many a day, so that nobody can break the game for somebody else */const d=Math.floor(Date.now()/864e5),q=S.don&&S.don.d===d?S.don:S.don={d,n:0},f=k==='k'?'n':k;n=Math.min(n,GIFTS[k].day-(q[f]||0));if(n<=0)return;q[f]=(q[f]||0)+n;giftAdd(k,n);save();Snd.prize(3);giftNote(who,n,k);UI.netStatus()},
 // milliseconds there and back: a guest measures the way to the host, the host shows the slowest guest
 pings:{},pingOf(id){const n=id===0?0:this.pings[id];return n?` <small class="${n<90?'good':n<180?'mid':'bad'}">${Math.round(n)} ms</small>`:id===0?' <small>Host</small>':''},
 // once a second: how long the way to everybody is. The host tells all of them
 feel(){this.send({t:'ping',s:performance.now()});if(this.role==='host'){const p={};for(const c of this.conns)if(c.pid&&c.rtt)p[c.pid]=Math.round(c.rtt);this.pings=p;this.cast({t:'pings',p})}},
 ping(){return this.role==='host'?Math.max(0,...this.conns.map(c=>c.rtt||0)):this.rtt||0},
 tick(dt){const m=G.match;if(!m||!m.net||!this.role||(this.up-=dt)>0)return;this.up=this.rate||(this.rate=.05);
  // a closed tab or a lost connection: twelve silent seconds count as leaving
  const now=performance.now(),late=now-(this.seen||0)>1500;this.seen=now;for(const c of this.conns.slice()){if(late||!c.last)c.last=now;else if(now-c.last>12000){if(this.role==='host'){c.close();this.drop(c)}else{this.hostGone();return}}}
  if((this.pg=(this.pg||0)-this.rate)<=0){this.pg=1;this.feel()}
  if(this.role==='host')this.cast({t:'snap',z:m.stop?1:0,...(m.rule?{x:m.x,sc:m.score}:{}),p:m.phase,c:+m.t.toFixed(2),a:m.actors.map(a=>[a.id,Math.ceil(a.hp),a.kills,a.deaths,Math.round(a.dmg),this.pack(a),a.loadout,this.extra(m,a)])});else this.send(m.me.alive?{t:'st',tp:m.me.tp,s:this.pack(m.me)}:{t:'hi'})}
};
