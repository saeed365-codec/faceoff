// ---------- one reload per weapon. r runs 0 to 1. x: P parts, L left hand, R right hand, b body, m model, o left hand target ----------
// carry: moves the magazine by an offset with the left hand under it (or without the hand when free)
const carry=(x,dx,dy,dz,rx=0,rz=0,free)=>{const M=x.P.mag,o=M.userData.o;M.visible=true;M.position.set(o.x+dx,o.y+dy,o.z+dz);M.rotation.set(rx,0,rz);if(!free){const h=.115;x.o.set(o.x+dx+Math.sin(rz)*h,o.y+dy-Math.cos(rx)*h,o.z+dz-Math.sin(rx)*h);x.L.pose('grip');x.L.g.rotation.x=rx*.8}};
const path=(x,r,K)=>kv(x.o,r,K);
const done=x=>x.L.g.position.copy(x.o);
const rightTo=(x,X,Y,Z,g)=>{x.R.pose(g>.35?'grip':'trig');x.R.g.position.lerp(x.v.set(X,Y,Z),g);x.R.g.rotation.x*=1-g};
const boltHand=(x,u,z,g)=>{const B=x.P.bolt;if(!B)return;const o=B.userData.o,a=-.45+u;B.rotation.z=u;B.position.z=o.z+z;rightTo(x,o.x+Math.cos(a)*.056+.01,o.y+Math.sin(a)*.056-.03,o.z+z+.03,g)};
const RELOAD_BY={
 // calm swap, look at the side, long pull on the charging handle
 kestrel:RELOAD.mag,
 // the new magazine knocks the old one out sideways, then a palm chop on the locked handle
 rattler(x,r){const{P,b,m}=x,M=P.mag.userData.o,B=P.bolt?P.bolt.userData.o:V3(M.x+.03,M.y+.1,M.z+.06);go(b,r,[[0],[.1,-.03,.03,0,.22,.05,-.6],[.52,-.03,.03,0,.25,.1,-.5],[.66,.01,.01,0,.08,-.3,.35],[.79,.01,-.012,0,.02,-.3,.3],[1]]);x.L.pose(x.lp);if(r<.1)path(x,r,[[0,...m.lh],[.1,-.02,-.12,-.05]]);
  else if(r<.3){const k=Math.max(0,r-.19)*9;carry(x,-.5*k,-.35*k*k,-.1*k,0,2.6*k,1);path(x,r,[[.1,-.02,-.2,.0],[.19,.05,-.12,-.1],[.3,-.16,-.3,.05]]);x.L.pose('grip');P.mag.visible=k<1}
  else if(r<.54){const k=kf(r,.3,1,.46,.22,.5,.05,.54,0);carry(x,-.26*k,-.42*k,.1*k,.5*k,0)}
  else{carry(x,0,0,0,0,0,1);path(x,r,[[.54,M.x,M.y-.115,M.z],[.7,B.x-.02,B.y+.12,B.z+.03],[.735,B.x-.02,B.y+.125,B.z+.03],[.78,B.x-.01,B.y-.05,B.z-.01],[.86,B.x-.02,B.y-.06,B.z],[1,...m.lh]]);x.L.pose(r<.9?'grip':x.lp)}
  if(P.bolt){P.bolt.position.z=B.z+kf(r,0,x.empty?.06:0,.05,.06,.765,.06,.785,0);P.bolt.position.y=B.y+kf(r,0,0,.05,.012,.765,.012,.785,0)}done(x);x.cue(r,.2,'out',.53,'in',.77,'bolt')},
 // barrel to the sky, magazine drops by itself, new one is slapped home twice
 triplet(x,r){const{P,b,m}=x,M=P.mag.userData.o;go(b,r,[[0],[.13,-.06,-.06,-.1,.95,.2,.15],[.62,-.06,-.06,-.1,.9,.2,.2],[.78,0,.02,-.02,.1,0,.2],[.9,0,.02,0,.06,0,.15],[1]]);x.L.pose(x.lp);
  if(r<.36){const k=Math.max(0,r-.12)**2*22;carry(x,0,-k*.35,k*.6,.7*k,0,1);P.mag.visible=k<.9;path(x,r,[[0,...m.lh],[.14,-.04,-.16,.05],[.35,-.12,-.36,.32]])}
  else if(r<.54){const k=kf(r,.36,1,.5,.1,.54,0);carry(x,-.12*k,-.26*k,.2*k,.35*k)}
  else{carry(x,0,0,0,0,0,1);const p=kf(r,.54,0,.58,.05,.61,-.004,.65,.045,.68,-.004,.72,.02);path(x,r,[[.54,M.x,M.y-.17,M.z],[.72,M.x,M.y-.185,M.z],[.82,0,.12,-.1],[.88,0,.12,-.05],[1,...m.lh]]);if(r<.72){x.o.y=M.y-.172-p;b.position.y+=bump(r,.6,.65)*.014+bump(r,.67,.72)*.014}x.L.pose(r<.9?'grip':x.lp);if(P.bolt)P.bolt.position.z=P.bolt.userData.o.z+kf(r,.8,0,.875,.06,.88,.06,.9,0)}
  done(x);x.cue(r,.14,'out',.53,'in',.61,'close',.68,'close',.89,'bolt')},
 // rock the magazine forward to free it, rock the new one in, right hand works the bolt
 warden(x,r){const{P,b,m}=x,B=P.bolt&&P.bolt.userData.o;go(b,r,[[0],[.13,-.03,.04,0,.16,.12,-.4],[.56,-.03,.04,0,.2,.12,-.34],[.7,-.03,.03,-.02,.08,.25,.28],[.88,-.03,.03,-.02,.08,.25,.28],[1]]);x.L.pose(x.lp);const M=P.mag.userData.o;
  if(r<.12)path(x,r,[[0,...m.lh],[.12,M.x,M.y-.115,M.z]]);else if(r<.34){const a=kf(r,.13,0,.2,-.65),k=kf(r,.19,0,.33,1);carry(x,-.12*k,-.4*k-.01,-.05*Math.min(1,-a)-.02*k,a)}else if(r<.56){const k=kf(r,.35,1,.47,0),a=kf(r,.35,-.8,.48,-.6,.55,0);carry(x,-.12*k,-.38*k+a*.02,a*.07,a)}else{carry(x,0,0,0,0,0,1);path(x,r,[[.56,M.x,M.y-.115,M.z],[.7,...m.lh],[1,...m.lh]]);x.L.pose(r<.64?'grip':x.lp)}
  if(B){const z=kf(r,.73,0,.8,.07,.83,.07,.86,0);P.bolt.position.z=B.z+z;rightTo(x,B.x+.045,B.y-.02,B.z+z,kf(r,.62,0,.72,1,.87,1,.96,0))}done(x);x.cue(r,.19,'out',.545,'in',.8,'pump1',.86,'bolt')},
 // bolt open, magazine down and in, bolt closed
 longcast(x,r){const{P,b,m}=x,M=P.mag.userData.o;go(b,r,[[0],[.12,-.01,.03,0,.06,0,-.22],[.26,-.03,.05,0,.2,.1,-.5],[.6,-.03,.05,0,.22,.1,-.45],[.74,-.01,.03,0,.06,0,-.2],[.9,-.01,.02,0,.04,0,-.18],[1]]);boltHand(x,kf(r,.07,0,.12,1.05,.82,1.05,.89,0),kf(r,.12,0,.19,.085,.73,.085,.82,0),kf(r,0,0,.07,1,.19,1,.26,0,.64,0,.72,1,.89,1,.97,0));x.L.pose(x.lp);
  if(r<.26)path(x,r,[[0,...m.lh],[.16,...m.lh],[.26,M.x,M.y-.115,M.z]]);else if(r<.4){const k=kf(r,.26,0,.39,1);carry(x,-.08*k,-.4*k,.12*k,.3*k)}else if(r<.6){const k=kf(r,.41,1,.53,.12,.56,.12,.59,0);carry(x,-.08*k,-.4*k,.1*k,.3*k)}else{carry(x,0,0,0,0,0,1);path(x,r,[[.6,M.x,M.y-.115,M.z],[.74,...m.lh],[1,...m.lh]]);x.L.pose(r<.68?'grip':x.lp)}done(x);x.cue(r,.19,'pump1',.27,'out',.585,'in',.82,'bolt')},
 // one shell at a time, then one strong pump
 barnstorm:RELOAD.shells,hornet:RELOAD.belt,comet:RELOAD.rocket,heron:RELOAD.bow,
 // big drum: every shell is pushed in by hand while the drum turns
 lobber(x,r){const{P,b,m}=x,C=P.cyl,O=C.userData.o,s=P.shell,n=x.n,a=.2,z=.76;go(b,r,[[0],[.12,-.05,.06,-.05,.5,.35,.3],[.2,-.05,.06,-.05,.25,.4,.2],[.76,-.05,.06,-.05,.25,.4,.2],[.84,-.01,.03,0,.05,-.1,-.3],[1]]);const k=kf(r,.05,0,.13,1,.78,1,.85,0);C.position.set(O.x-.1*k,O.y-.05*k,O.z);const cx=C.position.x,cy=C.position.y+.042;s.visible=false;x.L.pose('grip');let turn=0;
  if(r>.12&&!x.st.ej){x.st.ej=1;for(let i=0;i<n;i++)x.casing(cx,cy-.05,O.z+.09,2.2,1)}if(r<.1)x.st.ej=0;
  if(r<a)path(x,r,[[0,...m.lh],[.08,cx-.05,cy-.06,O.z],[a,-.16,-.26,.08]]);
  else if(r<z){const q=(r-a)/(z-a)*n,i=Math.floor(q),f=q-i;turn=i+kf(f,.72,0,.95,1);path(x,f,[[0,-.18,-.26,.1],[.42,cx,cy-.05,O.z+.17],[.68,cx,cy-.05,O.z+.09],[1,-.18,-.26,.1]]);s.visible=f<.7;s.position.set(x.o.x,x.o.y+.05,x.o.z-.03);if(i!==x.st.shell&&f>.66){x.st.shell=i;Snd.mech('shell')}}
  else{turn=n;path(x,r,[[z,-.12,-.1,.05],[.8,cx-.06,C.position.y,O.z],[.86,-.06,O.y,O.z],[1,...m.lh]])}C.rotation.z=x.st.cy+turn*Math.PI/3+kf(r,.85,0,1,Math.PI*2);done(x);x.cue(r,.06,'open',.13,'out',.85,'close')},
 // quick tactical drop, thumb on the slide
 tack:RELOAD.pistol,
 // spun sideways to throw the magazine clear, new one slammed in, slide racked over the top
 anvil(x,r){const{P,b,m}=x,M=P.mag.userData.o,S1=P.slide&&P.slide.userData.o;go(b,r,[[0],[.1,-.02,.05,0,.35,0,1.0],[.2,-.03,.04,0,.3,0,.2],[.5,-.03,.05,0,.5,.1,-.35],[.545,-.03,.08,0,.58,.1,-.35],[.64,-.03,.04,-.03,.05,.3,.45],[.84,-.03,.04,-.03,.05,.3,.45],[1]]);
  if(r<.34){const k=Math.max(0,r-.07)*6;carry(x,.55*k,-.5*k*k,.12*k,.4*k,-3*k,1);P.mag.visible=k<1.3;path(x,r,[[0,...m.lh],[.12,-.06,-.16,.05],[.33,-.12,-.42,.12]])}else if(r<.54){const k=kf(r,.34,1,.47,.2,.5,.2,.535,0);carry(x,-.1*k,-.4*k,.12*k,-.25*k)}
  else{carry(x,0,0,0,0,0,1);const z=kf(r,.72,0,.8,.045,.82,.045,.835,0);if(S1){path(x,r,[[.54,M.x,M.y-.115,M.z],[.68,0,S1.y+.045,S1.z+.0],[.84,0,S1.y+.045,S1.z],[.96,...m.lh],[1,...m.lh]]);if(r>.68&&r<.84)x.o.z+=z;P.slide.position.z=S1.z+Math.max(z,x.empty&&r<.8?.032:0)}else path(x,r,[[.54,M.x,M.y-.115,M.z],[.8,...m.lh],[1,...m.lh]])}
  if(r<.54&&S1&&x.empty)P.slide.position.z=S1.z+.032;done(x);x.cue(r,.08,'out',.53,'in',.8,'pump1',.835,'bolt')},
 // cylinder out, brass on the floor, six rounds at once, snapped shut with the wrist
 duke(x,r){const{P,b,m}=x,C=P.cyl,O=C.userData.o,l=P.loader;go(b,r,[[0],[.1,-.03,.04,0,.2,.1,.35],[.2,-.03,.07,0,1.15,.1,.2],[.3,-.03,.07,0,1.15,.1,.2],[.42,-.04,.04,-.02,-.12,.15,.35],[.68,-.04,.04,-.02,-.12,.15,.35],[.76,.01,.04,0,.1,0,-.55],[.84,0,.02,0,.05,0,.1],[1]]);const k=kf(r,.05,0,.12,1,.7,1,.76,0);C.position.set(O.x-.046*k,O.y-.02*k,O.z);C.rotation.z=x.st.cy+kf(r,.44,0,.6,.5)+kf(r,.76,0,.98,TAU);const X=C.position.x,Y=C.position.y;if(r>.21&&!x.st.ej){x.st.ej=1;for(let i=0;i<6;i++)x.casing(X,Y,O.z+.04,1.25,1)}if(r<.1)x.st.ej=0;
  x.L.pose('grip');path(x,r,[[0,...m.lh],[.12,X-.045,Y-.05,O.z],[.2,X-.03,Y-.03,O.z-.07],[.23,X-.03,Y-.03,O.z-.04],[.36,-.16,-.36,.1],[.5,X,Y-.02,O.z+.15],[.58,X,Y-.02,O.z+.085],[.62,X,Y-.02,O.z+.085],[.7,X-.1,Y-.2,O.z+.14],[.88,...m.lh],[1,...m.lh]]);if(l){l.visible=r>.34&&r<.7;l.position.set(x.o.x,x.o.y+.02,x.o.z-.055);if(r>.61)l.position.y-=(r-.61)**2*40}done(x);x.cue(r,.07,'open',.22,'out',.575,'in',.75,'close')},
 // wrist flick throws the magazine, a long new one goes up through the grip, knob on top
 wasp(x,r){const{P,b,m}=x,M=P.mag.userData.o,B=P.bolt&&P.bolt.userData.o;go(b,r,[[0],[.09,-.02,.04,0,.2,0,.6],[.17,-.02,.02,0,.1,0,-1.15],[.3,-.03,.06,0,.35,0,-.3],[.52,-.03,.07,0,.35,0,-.25],[.66,-.01,.01,0,-.04,.1,.1],[.8,-.01,.01,0,-.04,.1,.1],[1]]);
  if(r<.3){const k=Math.max(0,r-.13)*8;carry(x,-.15*k,-.7*k,.2*k,.3*k,k,1);P.mag.visible=k<1.2;path(x,r,[[0,...m.lh],[.12,-.05,-.12,-.05],[.3,-.1,-.45,.12]])}else if(r<.52){const k=kf(r,.3,1,.43,.32,.52,0);carry(x,-.05*Math.max(0,k-.32),-.42*k,.12*k,0)}else{carry(x,0,0,0,0,0,1);const z=kf(r,.7,0,.77,.05,.79,.05,.81,0);if(B){path(x,r,[[.52,M.x,M.y-.115,M.z],[.67,B.x,B.y+.015,B.z+.01],[.81,B.x,B.y+.015,B.z+.01],[1,...m.lh]]);if(r>.67&&r<.81)x.o.z+=z;P.bolt.position.z=B.z+z}else path(x,r,[[.52,M.x,M.y-.115,M.z],[.8,...m.lh],[1,...m.lh]]);x.L.pose(r<.88?'grip':x.lp)}
  done(x);x.cue(r,.14,'out',.51,'in',.805,'bolt')},
 // breaks open over the knee, two shells pushed in by the thumb, thrown shut
 stubby:RELOAD.break,
 // flipped on its side, one fat flare, closed against the palm
 sparkler(x,r){const{P,b,m}=x,s=P.shell,o=s.userData.o,a=kf(r,.06,0,.16,-1.0,.66,-1.0,.74,.04,.78,0);go(b,r,[[0],[.13,-.03,.05,0,.15,.2,.95],[.62,-.03,.05,0,.15,.2,.9],[.74,-.01,.03,0,.05,0,-.15],[.84,0,.01,0,-.05],[1]]);crack(P,a);const c=Math.cos(a),n=Math.sin(a);s.visible=r<.17||r>.34;if(r>.17&&!x.st.ej){x.st.ej=1;x.casing(0,.06,.03,3.2,2)}if(r<.1)x.st.ej=0;
  if(r>.34){const k=kf(r,.34,1,.5,.3,.56,0);s.position.y+=.0-n*k*.2-.0;s.position.z+=c*k*.2;s.position.x-=k*k*.16}x.L.pose('grip');if(r<.34)path(x,r,[[0,...m.lh],[.14,-.03,.01,-.12],[.33,-.18,-.3,.12]]);else if(r<.58)x.o.set(s.position.x-.02,s.position.y-.03,s.position.z+.03);else path(x,r,[[.58,-.02,.04,.03],[.67,-.02,-.06,-.14],[.75,-.01,-.0,-.12],[.92,...m.lh],[1,...m.lh]]);done(x);x.cue(r,.08,'open',.18,'out',.55,'in',.74,'close')}
,
 // empty cell pops up and out, a glowing one is twisted in
 storm(x,r){const{P,b,m}=x,M=P.mag.userData.o,B=P.bolt.userData.o;go(b,r,[[0],[.12,-.03,.05,0,.1,.3,-.75],[.6,-.03,.05,0,.14,.3,-.7],[.72,0,.02,0,.05,-.1,.2],[.88,0,.02,0,.05,-.1,.2],[1]]);x.L.pose(x.lp);if(r<.13)path(x,r,[[0,...m.lh],[.13,M.x,M.y-.12,M.z]]);else if(r<.34){const k=kf(r,.18,0,.33,1);carry(x,-.3*k,-.3*k,.05*k,0,k*1.2)}else if(r<.58){const k=kf(r,.35,1,.47,.08,.53,0);carry(x,-.1*k,-.4*k,.1*k);P.mag.rotation.y=kf(r,.48,-1.6,.57,0)}else{carry(x,0,0,0,0,0,1);P.mag.rotation.y=0;const z=kf(r,.74,0,.8,.05,.84,.05,.86,0);path(x,r,[[.58,M.x,M.y-.115,M.z],[.72,B.x-.04,B.y+.01,B.z+.02],[.87,B.x-.04,B.y+.01,B.z+.02],[1,...m.lh]]);if(r>.72&&r<.87)x.o.z+=z;P.bolt.position.z=B.z+z;x.L.pose(r<.92?'grip':x.lp)}if(r<.35)P.mag.rotation.y=kf(r,.12,0,.18,1.6);done(x);x.cue(r,.18,'out',.56,'in',.86,'bolt');if(r>.86&&!x.st.zap){x.st.zap=1;Snd.zap(0)}if(r<.5)x.st.zap=0},
 // rails swing up like a drawbridge, slug block changed from above
 rail(x,r){const{P,b,m}=x,M=P.mag.userData.o,B=P.bolt.userData.o;go(b,r,[[0],[.14,-.05,-.03,-.03,.75,.4,.25],[.56,-.05,-.03,-.03,.7,.4,.3],[.7,-.02,.04,-.04,-.05,.15,-.15],[.9,-.02,.03,-.04,0,.15,-.12],[1]]);x.L.pose(x.lp);if(r<.14)path(x,r,[[0,...m.lh],[.14,M.x,M.y-.11,M.z-.03]]);else if(r<.33){const k=kf(r,.15,0,.32,1);carry(x,-.2*k,-.12*k-.2*k*k,-.05*k,-.3*k)}else if(r<.56){const k=kf(r,.34,1,.48,.15,.55,0);carry(x,-.2*k,-.34*k,0,-.3*k)}else{carry(x,0,0,0,0,0,1);const z=kf(r,.74,0,.8,.06,.84,.06,.87,0);path(x,r,[[.56,M.x,M.y-.115,M.z],[.72,B.x-.035,B.y,B.z+.03],[.88,B.x-.035,B.y,B.z+.03],[1,...m.lh]]);if(r>.72&&r<.88)x.o.z+=z;P.bolt.position.z=B.z+z;x.L.pose(r<.92?'grip':x.lp)}done(x);x.cue(r,.16,'out',.54,'in',.8,'pump1',.87,'bolt')},
 // a new orb is dropped between the claws and starts to float
 marble(x,r){const{P,b,m}=x,M=P.mag,o=M.userData.o;go(b,r,[[0],[.16,-.03,.0,-.02,.75,.15,.15],[.62,-.03,.0,-.02,.8,.15,.15],[.8,0,.03,0,-.06],[1]]);M.visible=r>.22;const k=kf(r,.24,1,.5,.32,.58,.3,.72,0);M.position.set(o.x-.2*Math.max(0,k-.32),o.y+.0-.3*Math.max(0,k-.32),o.z-.24*k);M.rotation.y=r*14;x.L.pose('grip');if(r<.24)path(x,r,[[0,...m.lh],[.24,-.2,-.3,-.1]]);else if(r<.58)x.o.set(M.position.x-.01,M.position.y-.05,M.position.z-.01);else path(x,r,[[.58,o.x-.01,o.y-.05,o.z-.08],[.7,-.08,.0,-.2],[.9,...m.lh],[1,...m.lh]]);if(P.barrel){P.barrel.rotation.y=r*9;P.barrel.rotation.x=r*5}done(x);x.cue(r,.2,'open',.57,'shell',.74,'close')}
};
