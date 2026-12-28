// ---------- moves of the new weapons, the aim-button moves of every melee, and an own inspect and reload for every skin ----------
Object.assign(SWING,{
 butter:{d:.3,hit:.05,a:[[.07,.06,.05,.3,-.65,-.8,-.35,-.02,-.13,-.3,.95,1.1],[-.3,.03,.02,.15,.9,1.2,.1,-.03,-.13,-.3,-.55,-.95],[.0,-.06,.1,-.9,-.1,.1,-.12,.09,-.26,.35,.15,-.2]]},
 shield:{d:.5,hit:.12,a:[[.05,-.02,.1,.05,-.35,.1,-.04,.14,-.3,-.12,.12,-.05],[-.1,-.04,.1,.05,.45,-.15,.1,.13,-.28,-.1,-.25,.12]]}
});
RELOAD_BY.glacier=(x,r)=>{// the empty cell hisses out to the left, a fresh one is screwed in from below
 const{P,b,m}=x,M=P.mag.userData.o,B=P.bolt&&P.bolt.userData.o;go(b,r,[[0],[.12,-.04,.05,-.02,.22,.2,-.55],[.34,-.04,.05,-.02,.26,.2,-.5],[.6,-.04,.06,-.02,.3,.1,-.35],[.74,.0,.02,0,.05,-.15,.2],[.88,.0,.02,0,.05,-.12,.18],[1]]);x.L.pose(x.lp);
 if(r<.13)path(x,r,[[0,...m.lh],[.13,M.x,M.y-.115,M.z]]);else if(r<.34){const k=kf(r,.17,0,.33,1);carry(x,-.34*k,-.3*k,.05*k,0,-1.1*k)}else if(r<.6){const k=kf(r,.35,1,.46,.12,.5,.1,.58,0);carry(x,-.12*k,-.5*k,.08*k);P.mag.rotation.y=kf(r,.46,-3,.59,0)}
 else{carry(x,0,0,0,0,0,1);P.mag.rotation.y=0;const z=kf(r,.75,0,.81,.045,.84,.045,.86,0);if(B){path(x,r,[[.6,M.x,M.y-.115,M.z],[.73,B.x-.025,B.y+.005,B.z+.015],[.87,B.x-.025,B.y+.005,B.z+.015],[1,...m.lh]]);if(r>.73&&r<.87)x.o.z+=z;P.bolt.position.z=B.z+z}else path(x,r,[[.6,M.x,M.y-.115,M.z],[.8,...m.lh],[1,...m.lh]]);x.L.pose(r<.9?'grip':x.lp)}
 done(x);x.cue(r,.16,'out',.56,'in',.86,'bolt')};
RELOAD_BY.torch=(x,r)=>{// tank unhooked, thrown aside, the next one is pushed up and its valve opened
 const{P,b,m}=x,M=P.mag.userData.o;go(b,r,[[0],[.12,-.05,.09,-.05,.35,.35,.35],[.32,-.05,.09,-.05,.4,.35,.4],[.62,-.05,.08,-.05,.36,.3,.32],[.7,-.03,.04,-.04,.1,.2,-.2],[.88,-.03,.04,-.04,.12,.2,-.2],[1]]);x.L.pose(x.lp);
 if(r<.13)path(x,r,[[0,...m.lh],[.13,M.x,M.y-.15,M.z]]);else if(r<.33){const k=Math.max(0,r-.15)*5.5;carry(x,-.45*k,-.5*k*k,.1*k,.3*k,1.6*k,r>.24);P.mag.visible=k<1;if(r>.24){path(x,r,[[.24,-.16,-.2,.0],[.33,-.2,-.42,.1]]);x.L.pose('grip')}}
 else if(r<.62){const k=kf(r,.33,1,.47,.24,.52,.2,.57,-.02,.6,0);carry(x,-.16*Math.max(0,k),-.62*k,.14*k,.25*k)}
 else{carry(x,0,0,0,0,0,1);const w=Math.sin((r-.72)*60)*.02*span(r,.72,.86,.03);path(x,r,[[.62,M.x,M.y-.15,M.z],[.71,M.x-.045+w,M.y+.02,M.z+.09],[.86,M.x-.045+w,M.y+.02,M.z+.09],[1,...m.lh]]);x.L.pose(r<.9?'grip':x.lp)}
 done(x);x.cue(r,.15,'open',.26,'out',.57,'in',.76,'pump1',.84,'close')};
RELOAD.xbow=(x,r)=>{// foot of the bow down, string pulled back with one hand, new bolt laid in the rail
 const{P,b,m}=x,q=P.rocket,O=q.userData.o,S=P.string,s=S&&S.userData.o;go(b,r,[[0],[.14,-.03,-.07,-.1,-.24,.12,.12],[.44,-.03,-.075,-.08,-.28,.12,.12],[.6,-.04,.05,-.03,.28,.12,.4],[.84,-.04,.05,-.03,.26,.1,.36],[1]]);
 const p=kf(r,.14,.05,.4,1.05,.43,1);if(S)S.scale.z=p;x.L.pose('grip');q.visible=r>.5;const k=kf(r,.5,1,.68,.25,.8,0);q.position.set(O.x-.2*k,O.y-.26*k+.03*bump(r,.62,.8),O.z+.12*k);q.rotation.set(.5*k,-.4*k,0);
 const zz=s?s.z+.19*p:0,yy=s?s.y+.004:.06;if(r<.46)path(x,r,[[0,...m.lh],[.12,-.03,yy,s?s.z+.02:-.1],[.46,-.03,yy,.01]]);if(r>=.12&&r<.44)x.o.set(-.028,yy+.004,zz+.005);if(r>=.44&&r<.82)x.o.copy(kv(x.v,r,[[.44,-.03,yy,.0],[.5,O.x-.2,O.y-.31,O.z+.13]]));if(r>=.5&&r<.82)x.o.set(q.position.x-.012,q.position.y-.035,q.position.z+.02);if(r>=.82)path(x,r,[[.82,O.x-.012,O.y-.035,O.z+.02],[.94,...m.lh],[1,...m.lh]]);if(r>.9)x.L.pose(x.lp);done(x);x.cue(r,.16,'pump1',.4,'bolt',.52,'arrow',.79,'in')};
RELOAD_BY.nettle=RELOAD.xbow;
Object.assign(INSPECT,{
 glacier:[2.6,(v,r,b,P)=>{go(b,r,[[0],[.18,-.05,.05,-.07,.12,.9,.3],[.46,-.05,.05,-.07,.2,.8,.45],[.64,-.04,.05,-.08,.12,-.8,-.3],[.84,-.04,.05,-.08,.16,-.7,-.45],[1]]);if(P.mag){P.mag.rotation.y=kf(r,.24,0,.44,TAU);const o=P.mag.userData.o;reach(v,o.x,o.y-.115,o.z,span(r,.22,.46))}rack(v,P,r,.68,.8,'bolt',.04);v.at(.3,'glass');v.at(.42,'in')}],
 nettle:[2.5,(v,r,b,P)=>{go(b,r,[[0],[.2,-.03,.06,-.06,.75,.1,.1],[.42,-.03,.06,-.06,.8,-.1,-.1],[.62,-.05,.05,-.06,.15,.85,.5],[.85,-.05,.05,-.06,.15,.8,.55],[1]]);if(P.rocket){const o=P.rocket.userData.o,k=bump(r,.52,.86);P.rocket.position.z=o.z+k*.1;P.rocket.rotation.z=kf(r,.55,0,.83,TAU*2);reach(v,o.x-.01,o.y-.03,o.z+.12+k*.1,span(r,.5,.86))}v.at(.52,'arrow');v.at(.86,'in')}],
 torch:[2.7,(v,r,b,P)=>{go(b,r,[[0],[.18,-.04,.04,-.08,.1,.85,.2],[.5,-.04,.04,-.08,.15,.8,.3],[.66,-.04,.09,-.03,.75,.15,0],[.86,-.04,.09,-.03,.7,.1,0],[1]]);if(P.mag){const o=P.mag.userData.o,k=span(r,.24,.46);P.mag.rotation.z=Math.sin(r*60)*.12*k;reach(v,o.x-.02,o.y-.1,o.z,k)}v.at(.26,'open');v.at(.46,'close');v.at(.7,'pump1')}],
 fireflies:[2,(v,r,b,P,g,g2)=>{const B=v.b2;go(b,r,[[0],[.2,-.03,.06,-.02,.15,.3,.2],[.8,-.03,.06,-.02,.15,.3,.2],[1]]);if(!g2)return;go(B,r,[[0],[.2,.03,.06,-.02,.15,-.3,-.2],[.8,.03,.06,-.02,.15,-.3,-.2],[1]]);g.rotation.x+=kf(r,.18,0,.56,TAU*2);g2.rotation.x+=kf(r,.32,0,.72,TAU*2);v.at(.56,'zap');v.at(.72,'zap')}],
 flutter:[4.6,(v,r,b,P,g)=>flipShow(v,r,b,P,g,[0,3,4,1,5])],
 gate:[2,(v,r,b,P,g)=>{go(b,r,[[0],[.2,-.02,.12,-.08,0,.9,.1],[.5,-.02,.12,-.08,0,-.7,-.1],[.7,0,.14,-.04,.15,0,0],[.85,0,.14,-.04,.15,0,0],[1]]);const q=bump(r,.7,.76)+bump(r,.78,.84);b.position.z-=q*.04;v.at(.73,'close');v.at(.81,'close')}],
 coldsnap:[1.8,(v,r,b,P,g)=>{go(b,r,[[0],[.2,-.05,.05,-.02,.25,.6,-.4],[.55,-.05,.05,-.02,.3,.5,-.5],[.75,-.04,.07,-.02,.9,0,0],[.88,-.04,.07,-.02,.9,0,0],[1]]);b.rotation.z+=Math.sin(r*70)*.09*span(r,.25,.5);v.at(.3,'glass');v.at(.42,'glass');v.at(.78,'pump2')}]
});
Object.assign(EQUIP,{
 glacier:(v,r,b,P)=>{go(b,r,[[0,.03,-.04,.05,-.4,.5,.6],[.5,0,.012,0,.05,0,-.05],[1]]);rack(v,P,r,.52,.78,'bolt',.045)},
 nettle:(v,r,b,P)=>{go(b,r,[[0,.0,-.05,.06,.9,0,-.7],[.5,0,.01,0,-.06,0,.06],[1]]);v.at(.5,'arrow')},
 torch:(v,r,b)=>{go(b,r,[[0,.08,-.04,.06,.5,-.8,.3],[.55,0,.012,0,-.05,.05,0],[1]]);v.at(.35,'open');v.at(.6,'close')},
 fireflies:(v,r,b,P,g,g2)=>{for(const[o,s,h]of[[b,1,g],[v.b2,-1,g2]]){o.position.x+=s*kf(r,0,.12,.5,0);o.position.y-=kf(r,0,.08,.5,0);if(h)h.rotation.x+=kf(r,.05,-TAU,.65,0)}v.at(.5,'zap')},
 flutter:(v,r,b,P,g)=>{fold(P,g,kf(r,0,-Math.PI,.12,-Math.PI,.5,0),kf(r,0,Math.PI,.12,Math.PI,.42,-Math.PI*.9,.8,-TAU));go(b,r,[[0,.04,-.05,0,.3,-.2,-.8],[.42,-.01,.03,-.02,-.1,.05,.28],[.8,0,0,0,0,0,0],[1]]);v.at(.16,'shell');v.at(.45,'shell');v.at(.78,'close')},
 gate:(v,r,b)=>{go(b,r,[[0,.1,-.2,.1,.4,-.9,.4],[.5,0,.03,-.02,-.05,.05,0],[1]]);v.at(.48,'in')},
 coldsnap:(v,r,b)=>{go(b,r,[[0,.06,-.02,0,.4,0,1.4],[.5,0,.012,0,-.06,0,-.08],[1]]);v.at(.5,'glass')}
});
// ----- the aim button of a melee: how long it takes and what the hands do. s runs 0 to 1, t is in seconds -----
const ACT_T={hurl:1.1,hook:.62,spin:.62,leap:.95,quake:1,upper:.6,throw:.95,rev:.62,flurry:.62,bash:.5};
const ACT_VIEW={
 hook(v,s,t,b){const o=kf(t,0,0,.08,-.25,.19,1,.42,.2,.6,0),p=kf(t,.19,0,.36,1,.6,0);b.position.x-=o*.16;b.position.z-=o*.36;b.position.y+=o*.09+p*.02;b.position.z+=p*.12;b.rotation.y+=o*.9-p*.5;b.rotation.z+=o*1.5;b.rotation.x-=o*.5;v.trail(t/.6,.2,1,.8)},
 spin(v,s,t,b){const u=kf(t,.03,0,.5,1),w=kf(t,0,0,.05,1,.5,1,.62,0),x=u<.5?-u*1.9:(1-u)*1.9;b.position.x+=x*.55*w;b.position.z-=(.12+Math.sin(u*Math.PI)*-.02)*w;b.position.y+=.06*w;b.rotation.z+=1.15*w;b.rotation.y+=(u<.5?u*2.4:-(1-u)*2.4)*w;v.trail(clamp(u*.9,0,1),.2,1,1.6);if(u>.5)v.trail(clamp(u-.35,0,1),.2,1,1.6)},
 leap(v,s,t,b){const u=kf(t,0,0,.16,1,.36,1.12,.46,0),e=kf(t,.36,0,.46,1,.62,1,.95,0);b.position.y+=u*.16-e*.13;b.position.x-=(u+e)*.1;b.position.z+=u*.02-e*.34;b.rotation.x+=u*.95-e*.42;b.rotation.y+=(u+e)*.08;v.trail(t/.95,.46/.95,1,1.1,1)},
 quake(v,s,t,b){const u=kf(t,0,0,.24,1,.38,1.15,.47,0),e=kf(t,.38,0,.47,1,.7,1,1,0),h=t>.47&&t<.75?Math.sin(t*90)*.012*(1-(t-.47)/.28):0;b.position.y+=u*.18-e*.16+h;b.position.x-=(u+e)*.12;b.position.z+=u*.02-e*.36;b.rotation.x+=u*1-e*.46+h*2;v.trail(t,.47,1,1.2,1)},
 upper(v,s,t,b,b2){const u=kf(t,0,0,.08,-1,.17,1,.34,.8,.6,0),n=Math.max(0,u),d=Math.max(0,-u);b.position.x-=n*.16+d*.0;b.position.y+=n*.24-d*.14;b.position.z-=n*.22-d*.08;b.rotation.x+=n*1.0-d*.3;b.rotation.z+=n*.4;b2.position.y-=n*.05;b2.position.z+=n*.05},
 throw(v,s,t,b,b2,q){const u=kf(t,0,0,.1,-1,.19,1,.4,.25,.62,0),n=Math.max(0,u),d=Math.max(0,-u),on=t<.16||t>.7,c=kf(t,.7,1,.95,0);for(const[o,m,h]of[[b,1,q.g],[b2,-1,q.g2]]){o.position.z+=d*.12-n*.26;o.position.y+=d*.1+n*.06;o.position.x-=m*n*.08;o.rotation.x+=d*.7-n*.3;if(h){h.visible=on;if(t>.7)h.rotation.x-=c*TAU}}if(t>.7&&!v.caught){v.caught=1;Snd.mech('draw')}if(t<.5)v.caught=0},
 // over the shoulder, a step into it, then the next one comes up from below
 hurl(v,s,t,b,b2,q){const u=kf(t,0,0,.15,1,.2,1.05,.28,-.9,.42,-.75,.6,0),d=Math.max(0,u),n=Math.max(0,-u),c=kf(t,.72,1,1.05,0),L=v.L.g,R=v.R.g;b.position.y+=d*.2+n*.05-(t>.7?c*.5:0);b.position.x+=d*.05-n*.12;b.position.z+=d*.34-n*.34;b.rotation.x+=d*.1-n*.16+(t>.7?c*.9:0);b.rotation.y+=d*.05;if(d)L.position.lerp(v.v.set(-.3,-.16,-.34),Math.min(1,d));q.g.visible=t<.24||t>.72;if(t>.24&&t<.72){L.position.set(-.3,-.3-n*.1,-.1);R.position.y-=.02}if(t>.72&&!v.caught){v.caught=1;Snd.mech('draw')}if(t<.5)v.caught=0},
 flurry(v,s,t,b,b2,q){const i=Math.floor(t/.1),f=t/.1-i,n=i<5?1:0,k=i%2?1:-1,e=ez2(f),w=kf(t,0,0,.05,1,.5,1,.62,0);b.position.x+=(-.12+k*(e-.5)*.3)*w;b.position.y+=(.05+((i*3)%4-1.5)*.03)*w;b.position.z-=(.12+Math.sin(f*Math.PI)*.14*n)*w;b.rotation.y-=k*(e-.5)*1.5*w;b.rotation.z+=k*(e-.5)*-1.8*w;b.rotation.x-=.25*w;if(q.P.hb){if(n)q.P.hb.rotation.x=k*e*TAU;else fold(q.P,q.g,-Math.sin(clamp((t-.5)/.12,0,1)*Math.PI)*2.6,0)}if(n)v.trail(f*.5,.12,k<0?1:-1,.7)},
 bash(v,s,t,b){const u=kf(t,0,0,.07,-.5,.15,1,.36,1,.5,0);b.position.y+=Math.max(0,u)*.2;b.position.z-=u*.2;b.rotation.x-=u*.08;b.position.x+=Math.sin(t*70)*.004*Math.max(0,u)},
 rev(){}
};
const ez2=x=>x*x*(3-2*x);
// ----- every skin looks at itself in its own way: two of these views, one trick, one moving part, its own length and side -----
const seedInt=(s,m)=>{let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619);h^=h>>>13;h=Math.imul(h,1540483477);h^=h>>>15;return(h>>>0)%m};
// ----- the butterfly knife: one handle stays in the hand, the blade and the other handle go round -----
// bl: blade against the held handle, fr: the free handle against the blade. Half a turn is folded
const fold=(P,g,bl,fr)=>{const a=g.rotation.x,y=.0068,z=-.046,c0=Math.cos(a),s0=Math.sin(a),c1=Math.cos(a+bl),s1=Math.sin(a+bl);g.position.y+=y*(c0-c1)-z*(s0-s1);g.position.z+=y*(s0-s1)+z*(c0-c1);g.rotation.x+=bl;if(P.ha)P.ha.rotation.x=-bl;if(P.hb)P.hb.rotation.x=fr},
 // the whole knife turns around a finger, p is how far back along the handles that finger is
 around=(g,ang,p)=>{const a=g.rotation.x;g.position.y+=p*(Math.sin(a+ang)-Math.sin(a));g.position.z-=p*(Math.cos(a+ang)-Math.cos(a));g.rotation.x+=ang};
const FLIPS=[
 // fan: fold away from you, free handle round, open again
 (v,b,P,g,u)=>{fold(P,g,-kf(u,0,0,.3,Math.PI,.46,Math.PI,.82,0),kf(u,0,0,.3,Math.PI,.62,Math.PI*2.1,1,TAU));b.rotation.z+=Math.sin(u*TAU)*.42;b.rotation.x+=Math.sin(u*Math.PI)*.16;b.position.y+=Math.sin(u*Math.PI)*.02},
 // whip: twice over the knuckles, blade and handle against each other
 (v,b,P,g,u)=>{const w=u*2%1,k=u<.5?1:-1;fold(P,g,k*-Math.PI*.96*Math.sin(w*Math.PI),k*ez2(w)*TAU);b.rotation.z+=Math.sin(u*TAU*2)*.3;b.rotation.y+=Math.sin(u*Math.PI)*.35;b.position.y+=Math.abs(Math.sin(u*TAU))*.018},
 // roll: three turns around one finger
 (v,b,P,g,u)=>{around(g,-ez2(u)*TAU*3,.055);const q=Math.sin(u*Math.PI);if(P.hb)P.hb.rotation.x=q*.45;if(P.ha)P.ha.rotation.x=-q*.45;b.position.x-=q*.03;b.rotation.z+=q*.5+Math.sin(u*TAU*3)*.05},
 // over the thumb: turns flat like a propeller
 (v,b,P,g,u)=>{const q=Math.sin(u*Math.PI);g.rotation.z+=ez2(u)*TAU*2;b.rotation.x+=q*.75;b.rotation.y-=q*.2;b.position.y+=q*.035;if(P.hb)P.hb.rotation.x=-q*Math.PI*.55},
 // up in the air with open wings, then back into the hand
 (v,b,P,g,u)=>{const q=Math.sin(u*Math.PI),R=v.R.g;g.position.y+=q*.2;around(g,ez2(u)*TAU*2,-.02);if(P.ha)P.ha.rotation.x=-q*(1.05+Math.sin(u*34)*.35);if(P.hb)P.hb.rotation.x=q*(1.05+Math.sin(u*34)*.35);R.position.y-=bump(u,.08,.55)*.05;if(u>.12&&u<.9)R.position.y+=.012},
 // across to the left hand and back
 (v,b,P,g,u)=>{const o=u<.5?u*2:2-u*2,q=Math.sin(Math.PI*(u*2%1)),L=v.L.g;g.position.x-=ez2(o)*.27;g.position.y+=q*.13;g.rotation.z+=(u<.5?ez2(u*2):2-ez2(2-u*2))*TAU;const h=ez2(clamp(o*1.6,0,1));L.position.lerp(v.v.set(-.27,-.01,0),h);if(P.hb)P.hb.rotation.x=q*1.2;if(P.ha)P.ha.rotation.x=-q*.5}
],FLIP_T=[.85,.8,.85,.8,1,1.15];
// an inspect is a row of tricks
function flipShow(v,r,b,P,g,L){go(b,r,[[0],[.07,-.075,.075,-.01,.05,.12,-.1],[.93,-.075,.075,-.01,.05,.12,-.1],[1]]);const u=clamp((r-.06)/.88,0,.9999)*L.length,i=Math.floor(u),x=u-i;FLIPS[L[i]](v,b,P,g,r>.06&&r<.94?ez2(clamp(x*1.12-.06,0,1))*.35+clamp(x*1.12-.06,0,1)*.65:0);for(let k=0;k<L.length;k++){const t=.06+.88*(k+.32)/L.length;v.at(t,'shell');v.at(.06+.88*(k+.62)/L.length,'shell');v.at(.06+.88*(k+.92)/L.length,k%2?'shell':'close')}}
// between fights the knife does not keep still. s: seconds since the last cut ended
function flipIdle(v,b,P,g,dt){const f=v.fi||(v.fi={w:rnd(1.6,3),t:-1,k:0});if(f.t<0){if((f.w-=dt)<=0){f.t=0;f.k=f.q?[0,1][Math.random()*2|0]:[0,1,2,3,0,1][Math.random()*6|0];f.q=0}else return}const D=FLIP_T[f.k]*.82,o=f.t;f.t+=dt;if(f.t>=D){f.t=-1;f.w=rnd(2.6,5);Snd.mech('close');return}FLIPS[f.k](v,b,P,g,f.t/D);for(const c of[.3,.62])if(o<D*c&&f.t>=D*c)Snd.mech('shell')}
const LOOKS={
 gun:[[-.05,.05,-.07,.15,.95,.3],[-.05,.05,-.08,.2,.8,.55],[-.04,.05,-.09,.14,-.8,-.4],[-.04,.05,-.09,.2,-.65,-.7],[-.06,-.03,-.05,1.0,.25,.1],[-.05,.08,-.04,.55,.1,-.4],[-.03,.05,-.12,.05,.6,1.0],[-.04,.06,-.08,-.25,.35,.2],[-.02,.07,-.02,.35,-.3,.6],[-.05,.02,-.1,.1,1.25,.1]],
 pistol:[[-.05,.06,-.02,.3,.55,-.35],[-.05,.07,-.03,.15,.9,.4],[-.05,.07,-.03,.2,-.7,-.4],[-.06,.08,-.03,.6,.1,-.2],[-.05,.07,-.02,.1,.15,1.2],[-.04,.06,-.04,-.2,.3,.1],[-.06,.05,-.04,.95,.0,.2],[-.05,.06,-.05,.1,1.3,.0],[-.04,.08,-.02,.4,-.4,.7],[-.05,.05,-.06,.05,.0,-1.1]],
 melee:[[-.08,.06,0,0,.5,.5],[-.1,.08,-.03,-.1,.6,1.2],[-.06,.06,0,.3,-.4,-.4],[-.05,.09,-.02,-.4,.2,.1],[-.12,.05,-.03,.1,.9,.6],[-.07,.03,.02,.5,.1,-.7],[-.1,.1,-.05,-.2,-.3,1.5],[-.04,.05,-.04,.0,-.7,.2]],
 util:[[-.05,.05,0,0,.6,.3],[-.05,.06,-.02,.4,.2,-.3],[-.04,.06,0,0,-.7,-.2],[-.06,.04,-.01,-.3,.4,.6],[-.04,.07,.02,.6,0,0],[-.05,.05,-.02,.1,1.1,.2],[-.03,.06,0,.2,-.3,.9],[-.05,.06,.01,-.2,-.2,-.6]],
 box:[[0,.06,.03,.4,.4,0],[0,.07,.02,.2,-.5,.1],[0,.06,.03,.6,0,0],[0,.07,.03,.1,.6,.2],[0,.06,.02,.3,-.2,-.3],[0,.08,.02,.0,.2,.3]]
};
// a trick happens while u goes 0 to 1. h is the thing itself, o moves with the hands
const away=(v,u)=>{if(!v.b2.visible)v.L.g.position.y-=Math.sin(clamp(u,0,1)*Math.PI)*.34};
const TRICKS=[
 (v,o,h,u,d)=>{o.rotation.x+=ez2(u)*TAU*d;away(v,u)},
 (v,o,h,u,d)=>{o.rotation.z+=ez2(u)*TAU*d;away(v,u)},
 (v,o,h,u,d)=>{h.position.y+=Math.sin(u*Math.PI)*.13;h.rotation.x+=ez2(u)*TAU*d;away(v,u)},
 (v,o,h,u,d)=>{h.position.y+=Math.sin(u*Math.PI)*.12;h.rotation.y+=ez2(u)*TAU*d;away(v,u)},
 (v,o,h,u,d)=>{h.position.y+=Math.sin(u*Math.PI)*.11;h.position.x-=Math.sin(u*Math.PI)*.07*d;h.rotation.z+=ez2(u)*TAU*d;away(v,u)},
 (v,o,h,u,d)=>{const q=Math.sin(u*Math.PI);o.rotation.z+=Math.sin(u*TAU*3)*.22*q;o.position.y+=Math.abs(Math.sin(u*TAU*3))*.014*q},
 (v,o,h,u,d)=>{const q=Math.sin(u*Math.PI);o.position.x+=Math.sin(u*TAU*2)*.05*q*d;o.position.y+=Math.sin(u*TAU*4)*.028*q;o.rotation.z-=Math.sin(u*TAU*2)*.3*q*d},
 (v,o,h,u,d)=>{const q=Math.sin(u*Math.PI);o.position.x-=.03*q;o.position.y+=.1*q;o.position.z+=.07*q;o.rotation.z+=(d*1.1+Math.sin(u*46)*.1)*q},
 (v,o,h,u,d)=>{const q=Math.sin(u*Math.PI);o.position.y+=.1*q;o.rotation.x-=.7*q;o.rotation.y+=Math.sin(u*TAU)*.5*d},
 (v,o,h,u,d)=>{for(const c of[.2,.5,.8]){const q=bump(u,c-.13,c+.13);o.position.z+=q*.05;o.rotation.x+=q*.2;o.position.y+=q*.012}},
 (v,o,h,u,d)=>{h.position.y+=Math.sin(u*Math.PI)*.2;h.rotation.x+=ez2(u)*TAU*2*d;away(v,u)},
 (v,o,h,u,d)=>{const q=Math.sin(u*Math.PI);o.position.y-=.12*bump(u,.05,.5);o.position.y+=.09*bump(u,.45,.95);o.rotation.x+=q*.5*d;o.rotation.y+=ez2(u)*TAU*d;away(v,u)}
];
const TRICK_SND=[['shell'],['draw'],['shell','close'],['draw','shell'],['shell','in'],['shell','shell'],['draw'],['shell','arrow'],['draw','in'],['in','in'],['draw','close'],['draw','shell']];
const skinWay={};
function skinMoves(id,sk){const k=id+sk;if(skinWay[k])return skinWay[k];const w=WEAPONS[id],M=metaOf(id),ty=w.melee?(M.style==='shield'?'box':'melee'):w.slot===0?'gun':w.slot===1?'pistol':/place|heal|c4/.test(M.style)?'box':'util',L=LOOKS[ty],mates=Object.keys(SKINS).filter(s=>SKINS[s].w===id),i=mates.indexOf(sk),o=seedInt(id,97),n=L.length;
 // neighbours never share a first view, and no two skins of one weapon share view, trick and view together
 const a=(i+o)%n,c=(a+1+(i*3+seedInt(sk,n-1))%(n-1))%n,T0=ty==='box'?[5,6,8,9,3]:M.style==='fists'?[5,6,9]:ty==='gun'?[1,4,5,6,7,8,9]:[...TRICKS.keys()],t=T0[(i*5+o)%T0.length];
 return skinWay[k]={flips:id==='flutter'?[0,1,2,3].map(j=>(i+[0,2,4,1][j])%6):0,ty,a:L[a],c:L[c],t,sec:id==='flutter'?3.7+seedInt(sk+'l',5)*.12:1.75+seedInt(sk+'l',9)*.13,d:seedInt(sk+'d',2)?1:-1,part:seedInt(sk+'p',2),at:.36+seedInt(sk+'w',5)*.03,rl:(i*3+o)%8,wp:(seedInt(sk+'r',9)-4)/4*.075,key:[a,c,t].join()}}
function skinInspect(v,id,sk,r){const W=skinMoves(id,sk),b=v.b,B=v.b2,q=v.w,P=q.P;if(P.ha&&P.hb){flipShow(v,r,b,P,q.g,W.flips);return}const at=W.at,e=at+.3,A=W.a,C=W.c;const K=[[0],[at-.18,...A],[at,...A.map((x,i)=>x+(i>2?.06:0))],[e,...C],[.88,...C.map((x,i)=>x+(i>2?-.05:0))],[1]];go(b,r,K);if(B.visible){const m=K.map(p=>p.map((x,i)=>i===1||i===5||i===6?-x:x));go(B,r,m)}
 const u=clamp((r-at)/(e-at),0,1);if(u>0&&u<1){TRICKS[W.t](v,b,q.g,u,W.d);if(B.visible&&q.g2)TRICKS[W.t](v,B,q.g2,clamp(u*1.15-.1,0,1),-W.d)}const s=TRICK_SND[W.t];v.at(at+.06,s[0]);if(s[1])v.at(e-.02,s[1]);
 // the part that moves
 const x0=W.part?.03:e+.02,x1=W.part?at-.03:.9;if(P.cyl&&P.loader){const k=kf(r,x0,0,x0+.05,1,x1-.05,1,x1,0);swingOut(P,k);P.cyl.rotation.z+=k*8*(r-x0)}else if(P.cyl)P.cyl.rotation.z+=kf(r,x0,0,x1,TAU*2);else if(P.pump){const p=bump(r,x0,x1)*.08;P.pump.position.z=P.pump.userData.o.z+p;v.L.g.position.z+=p;v.at((x0+x1)/2,'pump1');v.at(x1,'pump2')}else if(P.barrel&&P.shell)crack(P,-.6*bump(r,x0,x1));else if(P.rocket&&!P.string){const o=P.rocket.userData.o;P.rocket.position.z=o.z-bump(r,x0,x1)*.09}else if(P.string){if(P.rocket)P.rocket.rotation.z=kf(r,x0,0,x1,TAU)}else if(P.mag&&x1-x0>.16&&W.d>0)peek(v,P,r,x0,x1);else if(P.bolt||P.slide)rack(v,P,r,x0+.02,x1,P.slide?'slide':'bolt',P.slide?.026:.045);else if(P.hb){P.hb.rotation.x=kf(r,x0,0,(x0+x1)/2,Math.PI*W.d,x1,0)}else if(P.saw)v.saw=Math.max(v.saw||0,bump(r,x0,x1)*28);else if(P.pin)P.pin.rotation.x=Math.sin(r*40)*.25*bump(r,x0,x1);
 v.wink=u>0?1:0}
// a reload keeps the hands where they belong, so a skin changes its rhythm and how the whole weapon is carried
const CARRY=[
 (o,r)=>{o.rotation.z+=bump(r,.86,1)*-.7;o.position.y+=bump(r,.86,1)*.03},
 (o,r)=>{const q=span(r,.15,.7,.12);o.position.y+=q*.045;o.rotation.x+=q*.18},
 (o,r)=>{const q=span(r,.15,.75,.12);o.rotation.y-=q*.3;o.position.x-=q*.03},
 (o,r)=>{const q=span(r,.1,.8,.1);o.rotation.z+=q*.3;o.position.y-=q*.015},
 (o,r)=>{for(const c of[.82,.92])o.position.z+=bump(r,c-.04,c+.04)*.035;o.rotation.x+=bump(r,.78,.96)*.14},
 (o,r)=>{const q=span(r,.2,.8,.15);o.position.z-=q*.06;o.rotation.z-=q*.22;o.rotation.y+=q*.12},
 (o,r)=>{o.rotation.x-=bump(r,.0,.16)*.4;o.rotation.x+=bump(r,.86,1)*.45},
 (o,r)=>{const q=span(r,.1,.85,.1);o.position.y+=Math.sin(r*TAU*2.5)*.012*q;o.rotation.z+=Math.sin(r*TAU*2.5)*.09*q}
];
const skinReload=(v,id,sk,r)=>CARRY[skinMoves(id,sk).rl](v.b,r),skinBeat=(id,sk,r)=>r+Math.sin(r*TAU)*skinMoves(id,sk).wp;
