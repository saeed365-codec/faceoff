// ---------- every weapon has its own inspect and its own quick draw ----------
// go: moves the held weapon through key poses [time, x,y,z, tilt up, turn left, roll]; missing numbers are 0
const go=(b,r,K)=>{for(let c=1;c<7;c++){const a=[];for(const p of K)a.push(p[0],p[c]||0);const v=kf(r,...a);if(c<4)b.position['xyz'[c-1]]+=v;else b.rotation['xyz'[c-4]]+=v}};
const bump=(r,a,b)=>r<=a||r>=b?0:Math.sin((r-a)/(b-a)*Math.PI);
// left hand travels to a point and back while k is above zero
const reach=(v,x,y,z,k,p='grip')=>{if(k<=0)return;v.L.pose(k>.35?p:v.x.lp);v.L.g.position.lerp(v.v.set(x,y,z),k)};
const span=(r,a,b,e=.06)=>kf(r,a-e,0,a,1,b,1,b+e,0);
const peek=(v,P,r,a,b,drop=.08)=>{const M=P.mag;if(!M||v.x.m.hide)return;const o=M.userData.o,k=kf(r,a,0,a+(b-a)*.35,1,a+(b-a)*.65,1,b,0);M.position.y=o.y-k*drop;reach(v,o.x,M.position.y-.115,o.z,span(r,a,b));v.at(a,'out');v.at(b-.01,'in')};
const rack=(v,P,r,a,b,n='bolt',d=.05)=>{const B=P[n];if(!B)return;const o=B.userData.o,z=kf(r,a,0,a+(b-a)*.6,d,b-.012,d,b,0);B.position.z=o.z+z;reach(v,o.x-.012,o.y+.005,o.z+.015+z,span(r,a,b,.05));v.at(a+(b-a)*.6,'pump1');v.at(b,'bolt')};
const crack=(P,a)=>{const B=P.barrel;if(!B)return;const O=B.userData.o,s=P.shell,c=Math.cos(a),n=Math.sin(a);B.rotation.x=a;if(s){const q=s.userData.o,y=q.y-O.y,z=q.z-O.z;s.position.set(q.x,O.y+y*c-z*n,O.z+y*n+z*c);s.rotation.x=a}};
const swingOut=(P,k,big)=>{const C=P.cyl;if(!C)return;const o=C.userData.o,w=big?.095:.045;C.position.set(o.x-w*k,o.y-w*.45*k,o.z)};
// [seconds, animation(view, progress 0-1, body, parts, model)]
const INSPECT={
 kestrel:[2.9,(v,r,b,P)=>{go(b,r,[[0],[.16,-.05,.05,-.07,.14,.95,.28],[.46,-.05,.05,-.07,.22,.85,.5],[.62,-.04,.05,-.09,.16,-.75,-.4],[.84,-.04,.05,-.09,.2,-.65,-.6],[1]]);peek(v,P,r,.22,.44)}],
 rattler:[1.8,(v,r,b,P)=>{go(b,r,[[0],[.2,-.07,.06,-.08,.35,.2,0],[.75,-.07,.06,-.08,.35,.2,0],[1]]);b.rotation.z+=kf(r,.2,0,.62,TAU);v.L.g.position.y-=span(r,.2,.62)*.3;rack(v,P,r,.76,.88)}],
 triplet:[2.7,(v,r,b,P)=>{go(b,r,[[0],[.2,-.06,-.04,-.05,1.05,.25,.1],[.5,-.06,-.04,-.05,1.05,-.45,.1],[.68,-.03,.04,-.08,.1,.8,.35],[.85,-.03,.04,-.08,.1,.75,.3],[1]]);rack(v,P,r,.72,.84)}],
 warden:[2.8,(v,r,b,P)=>{go(b,r,[[0],[.18,-.04,.04,-.1,.05,-.85,-.35],[.5,-.04,.05,-.1,.12,-.8,-.7],[.72,-.05,.02,-.06,.55,.5,.2],[.86,-.05,.02,-.06,.5,.5,.2],[1]]);rack(v,P,r,.26,.44);if(P.mag)peek(v,P,r,.6,.8,.06)}],
 longcast:[3,(v,r,b,P)=>{go(b,r,[[0],[.18,-.04,.05,-.08,.1,.12,-.5],[.62,-.04,.06,-.08,.16,.12,-.55],[.78,-.04,.03,-.08,.1,.75,.3],[.88,-.04,.03,-.08,.1,.75,.3],[1]]);const B=P.bolt;if(!B)return;const o=B.userData.o,u=kf(r,.2,0,.27,1.05,.56,1.05,.62,0),z=kf(r,.27,0,.37,.085,.48,.085,.56,0),a=-.45+u,g=span(r,.2,.62,.05);B.rotation.z=u;B.position.z=o.z+z;v.R.pose(g>.4?'grip':'trig');v.R.g.position.lerp(v.v.set(o.x+Math.cos(a)*.056+.01,o.y+Math.sin(a)*.056-.03,o.z+z+.03),g);v.at(.37,'pump1');v.at(.56,'bolt')}],
 barnstorm:[1.9,(v,r,b,P)=>{go(b,r,[[0],[.16,-.05,.09,-.1,.25,0,0],[.66,-.05,.09,-.1,.1,0,0],[1]]);b.rotation.x+=kf(r,.16,0,.6,TAU);v.L.g.position.y-=span(r,.16,.6)*.35;const p=kf(r,.72,0,.8,.085,.83,.085,.9,0);if(P.pump){P.pump.position.z=P.pump.userData.o.z+p;v.L.g.position.z+=p}v.at(.8,'pump1');v.at(.9,'pump2')}],
 hornet:[3.1,(v,r,b,P)=>{go(b,r,[[0],[.15,-.05,.05,-.06,.25,.3,-.3],[.7,-.05,.05,-.06,.3,.35,-.35],[.84,-.05,.06,-.05,.1,.7,.3],[1]]);const C=P.cover,k=kf(r,.18,0,.28,1.1,.56,1.1,.62,0);if(C)C.rotation.x=k;if(P.belt)P.belt.position.y=P.belt.userData.o.y+bump(r,.32,.52)*.05;reach(v,-.03,.1+k*.07,-.06,span(r,.18,.62));v.at(.2,'open');v.at(.4,'shell');v.at(.61,'close')}],
 comet:[2.8,(v,r,b,P)=>{go(b,r,[[0],[.2,-.02,-.02,-.16,.1,.95,0],[.62,-.02,-.02,-.16,.1,.95,0],[.8,-.03,.05,-.05,.6,.15,0],[1]]);const R=P.rocket;if(R){const o=R.userData.o,z=kf(r,.24,0,.38,-.13,.5,-.13,.6,0);R.position.z=o.z+z;R.rotation.z=kf(r,.38,0,.5,2);reach(v,o.x,o.y,o.z-.16+z,span(r,.24,.6),'hold')}v.at(.26,'open');v.at(.59,'in')}],
 lobber:[2.4,(v,r,b,P)=>{go(b,r,[[0],[.18,-.06,.06,-.08,.15,.75,.25],[.8,-.06,.06,-.08,.2,.7,.3],[1]]);const C=P.cyl;if(C){C.rotation.z+=(1-(1-clamp((r-.24)/.5,0,1))**3)*TAU*3;reach(v,-.08,.03+bump(r,.18,.28)*-.06,-.11,span(r,.16,.26))}for(const t of[.25,.29,.34,.4,.48,.6])v.at(t,'shell')}],
 heron:[2.3,(v,r,b,P)=>{go(b,r,[[0],[.2,-.05,.02,-.04,.2,.9,.35],[.45,-.05,.02,-.04,.2,.8,.4],[.7,-.05,.0,-.02,0,-.6,-.9],[.85,-.05,.0,-.02,0,-.55,-.9],[1]]);const q=span(r,.28,.4,.04);if(P.arrow)P.arrow.rotation.z=kf(r,.5,0,.8,TAU);v.R.g.position.z+=q*.05;if(r>.42&&r<.6)v.x.nock.z+=Math.sin(r*220)*.01*(1-(r-.42)/.18);v.at(.42,'arrow')}],
 tack:[1.7,(v,r,b,P)=>{go(b,r,[[0],[.2,-.05,.05,-.02,.3,.55,-.35],[.48,-.05,.05,-.02,.3,.55,-.35],[.6,-.04,.06,-.04,.1,0,0],[.9,-.04,.06,-.04,.1,0,0],[1]]);rack(v,P,r,.24,.42,'slide',.02);b.rotation.x+=kf(r,.56,0,.86,TAU);v.L.g.position.y-=span(r,.55,.88)*.3}],
 anvil:[2.2,(v,r,b,P)=>{go(b,r,[[0],[.18,-.05,.07,-.02,.5,.4,-.5],[.66,-.05,.07,-.02,.5,.35,-.55],[.8,-.04,.05,-.04,.1,-.7,-.4],[.9,-.04,.05,-.04,.1,-.7,-.4],[1]]);peek(v,P,r,.22,.6,.12)}],
 duke:[2.6,(v,r,b,P)=>{go(b,r,[[0],[.12,-.05,.06,-.03,.3,.35,.4],[.44,-.05,.06,-.03,.3,.35,.4],[.52,-.05,.07,-.04,.1,0,-.35],[.58,-.05,.07,-.04,.1,0,0],[.94,-.04,.07,-.04,.05,0,0],[1]]);swingOut(P,kf(r,.1,0,.16,1,.44,1,.5,0));if(P.cyl)P.cyl.rotation.z+=(1-(1-clamp((r-.17)/.26,0,1))**2)*TAU*2;reach(v,-.075,-.02,-.06,span(r,.12,.44));b.rotation.x+=kf(r,.58,0,.92,-TAU*2);v.L.g.position.y-=span(r,.58,.92)*.3;v.at(.13,'open');for(const t of[.2,.24,.29,.36])v.at(t,'shell');v.at(.5,'close')}],
 wasp:[1.6,(v,r,b,P)=>{go(b,r,[[0],[.2,-.06,-.03,-.03,.1,0,0],[.45,-.06,.12,-.06,.1,0,0],[.7,-.06,-.02,-.03,.1,0,0],[1]]);v.q.g.rotation.y=kf(r,.2,0,.68,TAU);v.q.g.position.y=bump(r,.2,.7)*.05;v.L.g.position.y-=span(r,.16,.72)*.35;v.at(.7,'draw')}],
 stubby:[2.2,(v,r,b,P)=>{go(b,r,[[0],[.18,-.06,.08,-.03,.55,.12,-.15],[.6,-.06,.08,-.03,.6,.12,-.15],[.7,-.05,.06,-.05,-.12,.1,.2],[.85,-.05,.05,-.05,.05,.75,.25],[1]]);const a=kf(r,.14,0,.24,-.72,.6,-.72,.68,0);crack(P,a);reach(v,0,-.02-Math.sin(-a)*.09,-.13,span(r,.14,.7,.02),'hold');v.at(.16,'open');v.at(.67,'close')}],
 sparkler:[1.7,(v,r,b,P)=>{go(b,r,[[0],[.2,-.06,.07,-.03,.1,.15,1.2],[.6,-.06,.07,-.03,.1,.15,1.2],[1]]);b.rotation.x+=kf(r,.22,0,.6,TAU);v.L.g.position.y-=span(r,.18,.62)*.3;crack(P,kf(r,.7,0,.76,-.4,.82,-.4,.87,0));v.at(.72,'open');v.at(.86,'close')}],
 // melees
 fang:[1.4,(v,r,b,P,g)=>{go(b,r,[[0],[.2,-.05,.05,0],[.8,-.05,.05,0],[1]]);g.position.y+=bump(r,.22,.62)*.16;g.rotation.x+=kf(r,.22,0,.62,TAU*2);v.at(.62,'draw')}],
 crescent:[1.5,(v,r,b,P,g)=>{go(b,r,[[0],[.15,-.06,.05,0,0,.3,-.3],[.82,-.06,.05,0,0,.3,-.3],[1]]);g.rotation.x+=kf(r,.12,0,.85,-TAU*3)}],
 thicket:[1.7,(v,r,b,P,g)=>{go(b,r,[[0],[.2,-.14,.05,-.02,.1,.7,.9],[.75,-.14,.05,-.02,.1,.7,.9],[1]]);const q=bump(r,.28,.44)+bump(r,.5,.66);b.position.y+=q*.05;b.rotation.z-=q*.28;v.at(.43,'shell');v.at(.65,'shell')}],
 needle:[2.4,(v,r,b,P,g)=>{go(b,r,[[0],[.22,-.12,.09,-.05,-.1,.5,1.25],[.5,-.12,.09,-.05,-.1,.35,1.4],[.68,-.08,.02,0,.2,-.5,-.5],[.84,-.08,.02,0,.2,-.4,-.4],[1]]);v.at(.24,'draw')}],
 splitter:[1.8,(v,r,b,P,g)=>{go(b,r,[[0],[.2,-.02,-.04,0],[.42,-.02,.06,0],[.72,-.02,-.05,0],[1]]);g.position.y+=bump(r,.22,.7)*.12;g.rotation.y+=kf(r,.22,0,.7,TAU);v.L.g.position.y-=span(r,.2,.72)*.35;v.at(.7,'close')}],
 mallet:[2,(v,r,b,P,g)=>{go(b,r,[[0],[.22,.05,.05,.1,1.05,.1,-.35],[.8,.05,.05,.1,1.05,.1,-.35],[1]]);const q=bump(r,.3,.5)+bump(r,.52,.72);b.position.y+=q*.045;b.rotation.x-=q*.2;v.at(.49,'in');v.at(.71,'in')}],
 mitts:[1.7,(v,r,b)=>{const B=v.b2,k=kf(r,0,0,.2,1,.8,1,1,0),h=bump(r,.26,.42)+bump(r,.46,.62);for(const[o,s]of[[b,1],[B,-1]]){o.position.x-=s*k*(.06+.055*h);o.position.y+=k*.05;o.rotation.y+=s*k*1.0;o.rotation.z+=s*kf(r,.64,0,.74,.9,.84,.9,1,0)}v.at(.35,'shell');v.at(.55,'shell')}],
 gale:[1.6,(v,r,b,P,g,g2)=>{go(b,r,[[0],[.2,-.02,.05,0],[.8,-.02,.05,0],[1]]);go(v.b2,r,[[0],[.2,.02,.05,0],[.8,.02,.05,0],[1]]);g.rotation.x+=kf(r,.12,0,.58,-TAU*2);if(g2)g2.rotation.x+=kf(r,.36,0,.84,TAU*2)}],
 harrow:[2.3,(v,r,b,P,g)=>{go(b,r,[[0],[.18,-.04,-.02,-.04,.1,.5,.4],[.42,-.04,-.02,-.04,.1,.4,.5],[.8,-.02,.04,0,0,0,0],[1]]);g.rotation.y+=kf(r,.16,0,.44,TAU);b.rotation.z+=kf(r,.46,0,.78,-TAU);v.L.g.position.y-=span(r,.46,.78)*.3;v.at(.44,'draw');v.at(.78,'in')}],
 lancer:[1.8,(v,r,b,P,g)=>{go(b,r,[[0],[.2,-.12,.02,-.1,.1,0,0],[.8,-.12,.02,-.1,.1,0,0],[1]]);const k=kf(r,.18,0,.8,TAU*2);b.rotation.z+=k;b.rotation.y+=bump(r,.15,.85)*1.25;v.L.g.position.y-=span(r,.2,.78)*.3}],
 // utilities
 frag:[1.6,(v,r,b,P,g)=>{g.position.y+=bump(r,.15,.5)*.17+bump(r,.55,.85)*.1;g.rotation.x=kf(r,.15,0,.5,TAU,.55,TAU,.85,TAU*2);b.position.y-=bump(r,.05,.18)*.03;v.at(.5,'shell');v.at(.85,'shell')}],
 scorch:[1.7,(v,r,b,P,g)=>{go(b,r,[[0],[.2,-.05,.05,-.02,0,.2,-.25],[.8,-.05,.05,-.02,0,.2,-.25],[1]]);b.rotation.z+=Math.sin(r*46)*.22*span(r,.25,.7);b.position.y+=Math.sin(r*46)*.008*span(r,.25,.7)}],
 blink:[1.5,(v,r,b,P,g)=>{go(b,r,[[0],[.2,-.05,.04,0,0,.2,1.35],[.8,-.05,.04,0,0,.2,1.35],[1]]);g.rotation.y=kf(r,.2,0,.8,TAU*2)}],
 fogger:[1.6,(v,r,b,P,g)=>{go(b,r,[[0],[.2,-.06,.05,-.02],[.8,-.06,.05,-.02],[1]]);const k=bump(r,.2,.72);g.position.x-=k*.16;g.position.y+=k*.1;g.rotation.z=kf(r,.2,0,.72,TAU);v.at(.72,'shell')}],
 c4:[2,(v,r,b,P,g)=>{go(b,r,[[0],[.2,0,.06,.03,.5,.3,0],[.5,0,.07,.03,.2,-.4,.2],[.8,0,.06,.03,.5,.2,0],[1]]);g.rotation.y+=kf(r,.15,0,.45,Math.PI,.55,Math.PI,.85,TAU);v.at(.2,'shell');v.at(.62,'arrow')}],
 mine:[1.8,(v,r,b,P,g)=>{go(b,r,[[0],[.2,0,.07,.04,.55,0,0],[.8,0,.07,.04,.55,0,0],[1]]);g.rotation.y=kf(r,.2,0,.8,TAU);v.at(.3,'shell');v.at(.6,'shell')}],
 barrier:[1.7,(v,r,b,P,g)=>{go(b,r,[[0],[.2,0,.07,.03,-.2,.5,0],[.5,0,.07,.03,-.2,-.5,0],[.8,0,.07,.03,0,0,0],[1]]);v.R.g.position.z+=(bump(r,.55,.63)+bump(r,.66,.74))*-.05;v.at(.6,'close');v.at(.71,'close')}],
 dart:[1.4,(v,r,b,P,g)=>{go(b,r,[[0],[.2,-.06,.05,0,0,.2,-.2],[.8,-.06,.05,0,0,.2,-.2],[1]]);g.rotation.x=kf(r,.1,0,.85,TAU*4)}],
 tailwind:[1.9,(v,r,b,P,g)=>{go(b,r,[[0],[.16,-.05,.06,-.02],[.84,-.05,.06,-.02],[1]]);const k=kf(r,.14,0,.62,TAU*3);g.position.x+=Math.sin(k)*.055;g.position.y+=(1-Math.cos(k))*.045;g.rotation.z=-k;g.rotation.y=kf(r,.66,0,.8,-.9,.9,0);v.at(.2,'draw');v.at(.62,'shell')}],
 patch:[1.8,(v,r,b,P,g)=>{go(b,r,[[0],[.2,0,.06,.03,.1,.6,0],[.5,0,.06,.03,.1,-.6,0],[.8,0,.06,.03],[1]]);g.position.y+=bump(r,.6,.8)*.09;v.at(.8,'draw')}],
 spring:[1.6,(v,r,b,P,g)=>{go(b,r,[[0],[.2,0,.08,.02,.25],[.8,0,.08,.02,.25],[1]]);const k=bump(r,.25,.5)+bump(r,.52,.77);g.scale.y=.75*(1-k*.45);v.R.g.position.y+=k*.03;v.L.g.position.y+=k*.03;v.at(.5,'pump2');v.at(.77,'pump2')}]
,
 storm:[2.4,(v,r,b,P)=>{go(b,r,[[0],[.2,-.05,.05,-.06,.12,.8,.3],[.55,-.05,.05,-.06,.2,.7,.4],[.72,-.04,.02,-.02,.8,.1,0],[.86,-.04,.02,-.02,.8,.1,0],[1]]);if(P.mag){P.mag.rotation.y=kf(r,.22,0,.5,TAU)}for(const t of[.3,.45,.74,.8])v.at(t,'zap')}],
 rail:[2.6,(v,r,b,P)=>{go(b,r,[[0],[.2,-.03,.05,-.12,.05,.95,-.2],[.5,-.03,.05,-.12,.05,.8,-.9],[.7,-.04,.05,-.1,.05,-.8,.3],[.85,-.04,.05,-.1,.05,-.75,.3],[1]]);rack(v,P,r,.26,.42);v.at(.7,'zap')}],
 marble:[2.2,(v,r,b,P)=>{go(b,r,[[0],[.2,-.05,.04,-.03,.7,.1,.1],[.8,-.05,.04,-.03,.7,.1,.1],[1]]);const k=bump(r,.22,.78);if(P.mag){P.mag.position.z-=k*.16;P.mag.position.y+=Math.sin(r*30)*.006*k}if(P.barrel)P.barrel.rotation.y+=k*8}],
 buzzard:[1.8,(v,r,b,P)=>{go(b,r,[[0],[.2,-.1,.06,-.02,.1,.8,.4],[.8,-.1,.06,-.02,.1,.8,.4],[1]]);const q=bump(r,.25,.45)+bump(r,.5,.72);v.saw=Math.max(v.saw||0,q*30);v.at(.27,'rev');v.at(.52,'rev')}],
 dome:[1.7,(v,r,b,P,g)=>{go(b,r,[[0],[.2,-.05,.06,0],[.8,-.05,.06,0],[1]]);g.rotation.z=kf(r,.2,0,.4,Math.PI,.6,Math.PI,.8,TAU);v.at(.4,'shell');v.at(.8,'shell')}]
};
// quick draws, about half a second. Firing cuts them short
const EQUIP={
 kestrel:(v,r,b,P)=>{go(b,r,[[0,.02,0,0,-.2,0,.7],[.45,-.01,0,0,.12,0,.12],[1]]);rack(v,P,r,.5,.8)},
 rattler:(v,r,b,P)=>{go(b,r,[[0,.12,0,0,0,-1.2,-.5],[.5,0,.01,0,.05,.1,.15],[1]]);rack(v,P,r,.52,.78,'bolt',.06)},
 triplet:(v,r,b)=>{go(b,r,[[0,0,0,.05,1.3,.3,0],[.5,0,.01,-.02,-.08],[1]]);reach(v,0,-.1,.18,span(r,.35,.6));v.at(.55,'in')},
 warden:(v,r,b,P)=>{go(b,r,[[0,.05,0,.05,.9,-.4,-.4],[.5,0,.01,-.03,-.05],[1]]);rack(v,P,r,.5,.82)},
 longcast:(v,r,b,P)=>{go(b,r,[[0,.06,0,.1,-.7,.5,.5],[.45,0,.01,0,.08,0,-.2],[.85,0,.01,0,.05,0,-.2],[1]]);const B=P.bolt;if(!B)return;const o=B.userData.o,u=kf(r,.42,1.05,.72,1.05,.84,0),z=kf(r,.42,.08,.56,.08,.72,0),g=span(r,.3,.84,.1),a=-.45+u;B.rotation.z=u;B.position.z=o.z+z;v.R.pose(g>.5?'grip':'trig');v.R.g.position.lerp(v.v.set(o.x+Math.cos(a)*.056+.01,o.y+Math.sin(a)*.056-.03,o.z+z+.03),g);v.at(.72,'bolt')},
 barnstorm:(v,r,b,P)=>{go(b,r,[[0,0,.02,0,1.0,0,0],[.4,0,.04,0,.55],[.75,0,.01,0,-.06],[1]]);const p=kf(r,.3,0,.46,.09,.52,.09,.7,0);if(P.pump){P.pump.position.z=P.pump.userData.o.z+p;v.L.g.position.z+=p}v.at(.46,'pump1');v.at(.7,'pump2')},
 hornet:(v,r,b,P)=>{go(b,r,[[0,.05,-.06,.08,-.5,.2,.25],[.55,0,-.02,0,.08,0,-.06],[1]]);if(P.belt)P.belt.position.y=P.belt.userData.o.y+Math.sin(r*30)*.006*(1-r);v.at(.5,'close')},
 comet:(v,r,b)=>{go(b,r,[[0,.12,-.05,.18,.5,-.7,.5],[.55,-.01,.02,0,-.06,.06,0],[1]]);v.at(.5,'close')},
 lobber:(v,r,b,P)=>{go(b,r,[[0,-.05,0,0,.2,1.1,.4],[.5,0,.01,0,.03],[1]]);if(P.cyl)P.cyl.rotation.z+=(1-(1-r)**2)*TAU;for(const t of[.2,.4,.65])v.at(t,'shell')},
 heron:(v,r,b,P)=>{go(b,r,[[0,.05,0,.05,-.4,-.9,-1.3],[.55,0,.01,0,0,.05,.1],[1]]);if(P.arrow){const k=1-clamp((r-.25)/.4,0,1);P.arrow.position.x+=k*.14;P.arrow.position.y+=k*.1;P.arrow.position.z+=k*.2;v.x.nock.copy(P.arrow.position);v.x.free=k>.2}v.at(.62,'arrow')},
 tack:(v,r,b,P)=>{go(b,r,[[0,.05,0,.04,-.5,0,.5],[.4,0,.02,0,.25,0,-.12],[1]]);rack(v,P,r,.42,.7,'slide',.032)},
 anvil:(v,r,b,P)=>{go(b,r,[[0,0,-.05,.05,1.1,0,0],[.5,0,.015,-.03,-.1],[1]]);if(P.slide)P.slide.position.z+=kf(r,0,.032,.42,.032,.48,0);v.at(.48,'bolt')},
 duke:(v,r,b,P)=>{b.rotation.x+=kf(r,0,-TAU,.6,0);b.position.y+=bump(r,.0,.6)*.03;v.L.g.position.y-=kf(r,0,.3,.6,.25,.85,0);if(P.hammer)P.hammer.rotation.x=kf(r,.65,0,.8,-.9);v.at(.78,'shell')},
 wasp:(v,r,b)=>{go(b,r,[[0,.14,-.02,.02,0,-.9,1.3],[.5,0,.01,0,.06,.05,-.1],[1]]);reach(v,0,-.13,.04,span(r,.4,.55));v.at(.5,'in')},
 stubby:(v,r,b,P)=>{crack(P,kf(r,0,-.72,.4,-.72,.55,0));go(b,r,[[0,0,.02,0,.5,0,-.5],[.4,0,.03,0,.45,0,-.3],[.58,0,0,0,-.12],[1]]);v.at(.54,'close')},
 sparkler:(v,r,b)=>{b.rotation.z+=kf(r,0,2.4,.55,0);b.rotation.x+=kf(r,0,.6,.55,0);v.L.g.position.y-=kf(r,0,.3,.5,.2,.8,0);v.at(.5,'close')},
 fang:(v,r,b,P,g)=>{g.rotation.x+=kf(r,0,-Math.PI,.55,0);g.position.y+=bump(r,.05,.55)*.06;go(b,r,[[0,.04,0,0,0,0,-.4],[.6],[1]])},
 crescent:(v,r,b,P,g)=>{g.rotation.x+=kf(r,0,TAU*1.5,.8,0);go(b,r,[[0,.05,0,0,0,-.4,-.4],[.7],[1]])},
 thicket:(v,r,b)=>{go(b,r,[[0,.1,.12,.12,1.0,-.4,-.7],[.5,-.03,-.01,-.03,-.25,.15,.2],[1]])},
 needle:(v,r,b)=>{go(b,r,[[0,-.3,-.05,.05,-.2,1.2,1.7],[.55,.02,.02,0,.05,-.2,-.2],[1]]);v.at(.12,'draw')},
 splitter:(v,r,b,P,g)=>{go(b,r,[[0,.08,.05,.1,.9,0,-.5],[.5,0,-.02,0,-.1],[1]]);g.rotation.y+=kf(r,.1,Math.PI,.55,0);v.at(.52,'close')},
 mallet:(v,r,b)=>{go(b,r,[[0,.12,.06,.16,1.4,-.2,-.3],[.55,0,-.035,0,-.15],[.75,0,.008,0,.03],[1]]);v.at(.55,'in')},
 mitts:(v,r,b)=>{for(const[o,s]of[[b,1],[v.b2,-1]]){o.position.x-=s*bump(r,.15,.75)*.11;o.rotation.y+=s*bump(r,.15,.75)*.9}v.at(.45,'shell')},
 gale:(v,r,b,P,g,g2)=>{for(const[o,s,h]of[[b,1,g],[v.b2,-1,g2]]){o.position.x-=s*kf(r,0,.26,.5,0);o.rotation.z+=s*kf(r,0,1.1,.5,0);if(h)h.rotation.x+=kf(r,.1,-TAU,.75,0)}v.at(.3,'draw')},
 harrow:(v,r,b)=>{b.rotation.z+=kf(r,0,TAU*.8,.55,0);b.rotation.x+=kf(r,0,.5,.55,0);b.position.x+=kf(r,0,.12,.55,0);v.at(.5,'draw')},
 lancer:(v,r,b)=>{b.rotation.z+=kf(r,0,-TAU*.75,.6,0);b.rotation.y+=kf(r,0,1.1,.6,0);b.position.x-=kf(r,0,.1,.6,0);v.at(.55,'in')},
 frag:(v,r,b,P,g)=>{g.position.y+=bump(r,.1,.65)*.1;g.rotation.x+=kf(r,.1,0,.65,TAU);v.at(.65,'shell')},
 scorch:(v,r,b)=>{go(b,r,[[0,.05,0,0,0,0,-1.2],[.5,0,0,0,0,0,.2],[.75,0,0,0,0,0,-.08],[1]])},
 blink:(v,r,b,P,g)=>{g.rotation.y+=kf(r,0,-TAU,.7,0);go(b,r,[[0,0,0,0,0,0,1.2],[.6],[1]])},
 fogger:(v,r,b,P,g)=>{g.rotation.z+=kf(r,.05,-TAU,.6,0);g.position.y+=bump(r,.05,.6)*.05;v.at(.6,'shell')},
 c4:(v,r,b,P,g)=>{go(b,r,[[0,.05,-.08,0,.8,0,.5],[.55,0,.015],[1]]);g.rotation.z+=kf(r,0,-1.2,.55,0);v.at(.5,'shell')},
 mine:(v,r,b,P,g)=>{go(b,r,[[0,0,-.05,0,1.0],[.6,0,.01],[1]]);g.rotation.y+=kf(r,0,2.5,.7,0);v.at(.6,'in')},
 barrier:(v,r,b)=>{go(b,r,[[0,0,0,.1,0,1.3,0],[.55,0,.01,0,0,-.08],[1]]);v.at(.5,'close')},
 dart:(v,r,b,P,g)=>{g.rotation.x+=kf(r,0,TAU*2,.7,0);go(b,r,[[0,.05,0,0,0,0,-.5],[.6],[1]])},
 tailwind:(v,r,b,P,g)=>{go(b,r,[[0,.1,-.04,0,.4,0,-.9],[.6,0,.012],[1]]);g.rotation.z+=kf(r,0,-2.6,.6,0);v.at(.55,'draw')},
 patch:(v,r,b,P,g)=>{go(b,r,[[0,-.1,0,0,0,-.8,.5],[.55,0,.012],[1]]);v.at(.5,'draw')},
 spring:(v,r,b,P,g)=>{const k=bump(r,.3,.6);g.scale.y=.75*(1+k*.5);go(b,r,[[0,0,-.04,0,.8],[.5],[1]]);v.at(.35,'pump2')}
,
 storm:(v,r,b,P)=>{go(b,r,[[0,0,0,.04,-.2,.6,-.9],[.5,0,.01,0,.06],[1]]);if(P.mag)P.mag.rotation.y=kf(r,0,-TAU,.7,0);v.at(.55,'zap')},
 rail:(v,r,b,P)=>{go(b,r,[[0,.03,-.05,.1,1.2,-.3,0],[.5,0,.01,0,-.07],[1]]);rack(v,P,r,.5,.8)},
 marble:(v,r,b,P)=>{go(b,r,[[0,0,0,0,.9,0,1],[.5,0,.01],[1]]);if(P.mag)P.mag.position.z-=kf(r,0,.16,.65,0);if(P.barrel)P.barrel.rotation.y+=(1-r)*10;v.at(.6,'close')},
 buzzard:(v,r,b)=>{go(b,r,[[0,.05,0,.1,.6,0,-.6],[.5,0,-.01,0,-.1],[1]]);v.saw=Math.max(v.saw||0,26*bump(r,.2,1));v.at(.25,'rev')},
 dome:(v,r,b,P,g)=>{g.rotation.z+=kf(r,.05,-TAU,.65,0);v.at(.6,'shell')}
};
