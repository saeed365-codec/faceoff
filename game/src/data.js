// ---------- Faceoff: all game data (every weapon, name and number here is original) ----------
const VERSION='2.0.0';
// the website: the game asks it for the newest version, and sends the player there to update
const SITE='https://saeed365-codec.github.io/faceoff/';
// bug reports and ideas: the player's own mail program opens with the text, the player sends it
const MAILTO='yahiaelite750@gmail.com';
const TAU=Math.PI*2, clamp=(v,a,b)=>v<a?a:v>b?b:v, lerp=(a,b,t)=>a+(b-a)*t, rnd=(a=1,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
const pick=a=>a[Math.floor(Math.random()*a.length)], shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

// speed = metres per second. blast = explosion radius. head = headshot multiplier. fall = [full damage until, minimum damage share]
// col: factory colours by model slot (see weapons.js). dash: right-click lunge for dash melees
const WEAPONS={
 kestrel:{name:'Kestrel',type:'Assault rifle',slot:0,dmg:15,rpm:600,mag:30,reload:2.2,speed:300,spread:.016,auto:1,head:1.6,zoom:1.4,kick:.0105,bullet:'Rifle round',tip:'Steady at any range. A good first pick.',col:{0:'#3b3e43',2:'#24262a'}},
 rattler:{cost:8,name:'Rattler',type:'Submachine gun',slot:0,dmg:11,rpm:820,mag:32,reload:1.9,speed:220,spread:.026,auto:1,head:1.5,zoom:1.25,kick:.007,bullet:'Pistol round',tip:'Light on your feet, best up close.',col:{0:'#2b2d31'}},
 triplet:{cost:9,name:'Triplet',type:'Burst rifle',slot:0,dmg:14,rpm:170,burst:3,mag:27,reload:2.3,speed:310,spread:.008,auto:1,head:1.7,zoom:1.8,kick:.009,bullet:'Rifle round',tip:'Three tight shots per click.',col:{0:'#5d6350',2:'#3f4438'}},
 warden:{cost:10,name:'Warden',type:'Marksman rifle',slot:0,dmg:36,rpm:230,mag:10,reload:2.4,speed:380,spread:.022,ads:.08,head:1.8,zoom:2.4,kick:.026,bullet:'Full-power round',tip:'Three headshots, or five calm body shots.'},
 longcast:{cost:15,name:'Longcast',type:'Sniper rifle',slot:0,dmg:80,rpm:46,mag:5,reload:2.9,speed:460,spread:.05,ads:0,head:2,zoom:4,scope:1,kick:.05,bullet:'Magnum round',tip:'One headshot ends it. Aim before you fire.',col:{2:'#8a7a58'}},
 barnstorm:{cost:8,name:'Barnstorm',type:'Pump shotgun',slot:0,dmg:11,pellets:9,rpm:68,mag:6,reload:3,speed:190,spread:.055,head:1.3,zoom:1.15,kick:.045,bullet:'9 pellets',tip:'Wins doorways. Loses open fields.'},
 hornet:{cost:15,name:'Hornet Nest',type:'Machine gun',slot:0,dmg:11,rpm:760,mag:90,reload:4.4,speed:290,spread:.032,auto:1,head:1.4,zoom:1.3,kick:.007,bullet:'Belt-fed round',tip:'Heavy to carry, hard to argue with.',col:{0:'#3f4238',2:'#4a4f3c'}},
 comet:{cost:18,name:'Comet Tube',type:'Rocket launcher',slot:0,dmg:105,rpm:50,mag:1,reload:2,speed:36,spread:.004,blast:4.4,head:1,zoom:1.3,kick:.05,bullet:'Rocket',tip:'One rocket, then it reloads by itself. Jump on your own blast to fly.',col:{0:'#4e5540',2:'#5b6148'}},
 lobber:{cost:15,name:'Lobber',type:'Grenade launcher',slot:0,dmg:62,rpm:95,mag:6,reload:3.4,speed:32,grav:11,spread:.006,auto:1,blast:3.2,head:1,zoom:1.25,kick:.028,bullet:'40 mm shell',tip:'Hold the button to keep firing. Shells fly in an arc and burst on contact.',col:{0:'#3a3d42'}},
 heron:{cost:11,name:'Heron Bow',type:'Bow',slot:0,jump2:1,dmg:64,rpm:84,mag:1,reload:.5,speed:92,grav:9,spread:.002,head:1.9,zoom:1.5,kick:.012,quiet:1,bullet:'Arrow',tip:'Arrows drop. Aim above far targets.',col:{0:'#33363b',2:'#1f2124'}},
 tack:{name:'Tack',type:'Pistol',slot:1,dmg:20,rpm:360,mag:15,reload:1.5,speed:240,spread:.01,head:1.6,zoom:1.25,kick:.016,bullet:'Pistol round',tip:'Quick to draw and quick to reload.',col:{2:'#26282c'}},
 anvil:{cost:6,name:'Anvil',type:'Heavy pistol',slot:1,dmg:38,rpm:190,mag:8,reload:1.8,speed:290,spread:.012,head:1.7,zoom:1.35,kick:.034,bullet:'Magnum round',tip:'Kicks like a door. Hits like one too.',col:{0:'#8d939b',1:'#7d838b'}},
 duke:{cost:6,name:'Old Duke',type:'Revolver',slot:1,dmg:50,rpm:125,mag:6,reload:2.4,speed:290,spread:.009,head:1.8,zoom:1.5,kick:.04,bullet:'Magnum round',tip:'Three body shots, or two headshots.',col:{1:'#5a5f66'}},
 wasp:{cost:5,name:'Wasp',type:'Machine pistol',slot:1,dmg:10,rpm:950,mag:24,reload:1.7,speed:210,spread:.038,auto:1,head:1.4,zoom:1.15,kick:.008,bullet:'Pistol round',tip:'Empties fast. Stay close.',col:{0:'#303237'}},
 stubby:{cost:6,name:'Stubby',type:'Sawn-off shotgun',slot:1,dmg:12,pellets:8,rpm:150,mag:2,reload:2,speed:170,spread:.08,head:1.2,zoom:1.1,kick:.05,bullet:'8 pellets',tip:'Two loud answers to a close problem.',col:{1:'#54575c'}},
 sparkler:{cost:8,name:'Sparkler',type:'Flare gun',slot:1,dmg:28,rpm:80,mag:1,reload:1.6,speed:46,grav:5,spread:.004,burn:36,head:1.3,zoom:1.2,kick:.03,bullet:'Burning flare',tip:'Leaves a burning patch for ten seconds. Wood catches fire too.',col:{0:'#e2581c'}},
 fang:{name:'Fang',type:'Combat knife',slot:2,melee:1,dmg:40,rpm:150,reach:2.4,back:2,stab:66,assassin:1,bullet:'Blade',tip:'The aim button is a heavy stab. From behind every hit takes everything.'},
 crescent:{cost:6,name:'Crescent',type:'Hooked knife',slot:2,melee:1,dmg:30,rpm:215,reach:2.2,back:2.2,assassin:1,act:{k:'hook',cd:4,dmg:44,reach:5},bullet:'Blade',tip:'Aim button: hook a rival and pull them to you. From behind it takes everything.',col:{2:'#b7352a'}},
 thicket:{cost:5,name:'Thicket',type:'Machete',slot:2,melee:1,dmg:46,rpm:115,reach:2.7,back:2,act:{k:'spin',cd:4.5,dmg:52,reach:3.2},bullet:'Blade',tip:'Wide cuts. Aim button: a full turn that hits everyone around you.'},
 needle:{cost:10,name:'Long Needle',type:'Long sword',slot:2,melee:1,dmg:54,rpm:92,reach:3.3,back:2,parry:{t:2,cd:7},bullet:'Blade',tip:'Aim button: guard for two seconds and send hits back. Not blasts or fire.',col:{2:'#5a1d24'}},
 splitter:{cost:8,name:'Splitter',type:'Fire axe',slot:2,melee:1,dmg:75,rpm:62,reach:2.8,back:2,act:{k:'leap',cd:5,dmg:105,reach:3.3},bullet:'Blade',tip:'Two clean swings are enough. Aim button: leap and chop from above.'},
 mallet:{cost:8,name:'Mallet',type:'Sledgehammer',slot:2,melee:1,dmg:66,rpm:56,reach:2.8,back:1.6,act:{k:'quake',cd:6,dmg:58,reach:4.6},push:10,bullet:'Blunt',tip:'It sends people flying. Aim button: hit the ground and shake everyone near you.'},
 mitts:{cost:5,name:'Mitts',type:'Knuckle dusters',slot:2,jump2:1,melee:1,dmg:26,rpm:250,reach:1.9,back:1.8,act:{k:'upper',cd:4.5,dmg:48,reach:2.6},bullet:'Knuckles',tip:'Left, right, left, right. Aim button: an uppercut that lifts you both.'},
 gale:{cost:12,name:'Gale',type:'Twin daggers',slot:2,melee:1,jump2:1,dmg:34,rpm:185,reach:2.3,back:1.8,assassin:1,act:{k:'throw',cd:2.2,dmg:46},bullet:'Twin blades',tip:'Jump twice. Aim button: throw both daggers. They come back to your hands.',col:{2:'#7a5a24'}},
 harrow:{cost:17,name:'Harrow',type:'Dash scythe',slot:2,melee:1,dmg:52,rpm:78,reach:3.2,back:1.8,dash:{v:25,t:.22,cd:3,dmg:62},bullet:'Hooked blade',tip:'Aim button: rush in and reap everyone on the way.',col:{0:'#2f3b46',7:'#6b4226',9:'#c8452f'},mr:{0:[.8,.35,0]}},
 lancer:{cost:12,name:'Lancer',type:'Dash spear',slot:2,melee:1,dmg:46,rpm:88,reach:3.6,back:1.7,dash:{v:27,t:.26,cd:3.6,dmg:72},bullet:'Spear point',tip:'Aim button: a long charge with the point first.'},
 frag:{name:'Pinecone',type:'Frag grenade',slot:3,util:'blast',dmg:110,blast:5,mag:1,fuse:2.1,speed:19,bullet:'Explosive',tip:'Bounces, then bursts after two seconds.',col:{0:'#4c5a34'}},
 scorch:{cost:5,name:'Scorcher',type:'Fire bottle',slot:3,util:'fire',dmg:12,blast:3,mag:1,fuse:9,speed:17,impact:1,bullet:'Fire',tip:'Burns the floor for ten seconds. Wood catches fire too.',col:{0:'#6b3d14',2:'#e8dcc0',7:'#d8ccb4'},mr:{0:[.2,.12,0]}},
 blink:{cost:4,name:'Blinker',type:'Flashbang',slot:3,util:'flash',dmg:0,blast:18,mag:2,fuse:1.1,speed:22,bullet:'Light',tip:'Look away before it pops.'},
 fogger:{cost:4,name:'Fogger',type:'Smoke grenade',slot:3,util:'smoke',dmg:0,blast:3.6,mag:1,fuse:1.2,speed:17,bullet:'Smoke',tip:'Bots cannot see through it either.',col:{0:'#7f868c',9:'#e8c33a'}},
 mine:{cost:8,name:'Doorstep',type:'Proximity mine',slot:3,util:'mine',place:1,dmg:100,blast:3.6,mag:2,speed:9,bullet:'Explosive',tip:'Two for each round. Goes off when a rival walks close.',col:{0:'#565d42'}},
 c4:{cost:10,name:'C4',type:'Remote charge',slot:3,util:'c4',dmg:120,blast:5.2,mag:3,fuse:14,speed:13,bullet:'Explosive',tip:'Three charges that stick to anything. The aim button sets them all off.',col:{0:'#c9b98f',1:'#2b2e33',3:'#ff3b2e',5:'#1d1f22',6:'#e0b13c',9:'#c23a2c'}},
 barrier:{cost:6,name:'Bulwark',type:'Barricade',slot:3,util:'wall',place:1,dmg:0,mag:1,speed:9,bullet:'Cover',tip:'Drops a steel barricade for twelve seconds.'},
 dart:{cost:5,name:'Quill',type:'Throwing knives',slot:3,util:'dart',dmg:44,mag:10,speed:44,grav:7,head:1.8,bullet:'Thrown blade',tip:'Ten quiet knives. They drop a little.'},
 tailwind:{cost:8,name:'Tailwind',type:'Whistle',slot:3,util:'rush',boost:[1.2,20],dmg:0,mag:1,bullet:'+20% run speed',tip:'One whistle, and you and your whole team run 20% faster for 20 seconds.',col:{0:'#c8ced6',2:'#f2503b',5:'#1c1d20',6:'#e0b13c',9:'#f2503b'},mr:{0:[1,.16,0],9:[0,.6,0]}},
 patch:{cost:6,name:'Patch Kit',type:'First aid',slot:3,util:'heal',dmg:-75,mag:2,bullet:'+75 health',tip:'Two uses. Each gives back 75 health on the spot.',col:{0:'#eef0ee',2:'#2f9a5f'}},
 // special weapons: expensive, each breaks a rule
 storm:{cost:53,special:1,name:'Stormcaller',type:'Arc rifle',slot:0,dmg:10,rpm:520,mag:40,reload:2.6,speed:300,arc:17,spread:.01,auto:1,head:1,zoom:1.2,kick:.003,bullet:'Lightning',tip:'Bends toward rivals and jumps to a second one nearby.',col:{0:'#2b3350',1:'#3a3d48',3:'#6fe3ff',9:'#e9b13c'},mr:{9:[1,.25,0]}},
 rail:{cost:58,special:1,name:'Glasscutter',type:'Rail rifle',slot:0,dmg:88,rpm:48,mag:3,reload:2.8,speed:700,pierce:1,spread:.03,ads:0,head:1.5,zoom:2.4,kick:.045,bullet:'Rail slug',tip:'One slug goes through everyone in line.',col:{0:'#dfe6ea',1:'#3c4149',2:'#24272d',3:'#8dffcf',9:'#1f8f74'}},
 marble:{cost:41,special:1,name:'Black Marble',type:'Gravity pistol',slot:1,dmg:70,rpm:60,mag:2,reload:2.2,speed:15,blast:4,pull:7,spread:.004,head:1,zoom:1.2,kick:.03,bullet:'Gravity orb',tip:'The orb drags rivals in before it bursts.',col:{0:'#3b2a5a',1:'#30323a',3:'#c79bff',9:'#d8b04a'},mr:{9:[1,.25,0]}},
 buzzard:{cost:47,special:1,name:'Buzzard',type:'Power saw',slot:2,melee:1,auto:1,dmg:15,rpm:480,reach:2.5,back:1.6,act:{k:'rev',cd:5,dmg:15,reach:2.9},bullet:'Saw blade',tip:'Hold the button and keep walking. Aim button: full power and a charge forward.',col:{0:'#e0a41c'}},
 dome:{cost:35,special:1,name:'Slow Dome',type:'Time bubble',slot:3,util:'dome',dmg:0,blast:4.6,mag:1,fuse:.9,speed:18,bullet:'Slowed time',jump2:1,tip:'Jump twice while you hold it. Rivals inside move at less than half speed.',col:{0:'#d9b45a',1:'#6d5324',3:'#a9f0ff'},mr:{0:[1,.22,0],1:[1,.3,0]}},
 // the second wave
 glacier:{cost:18,name:'Glacier',type:'Freeze rifle',slot:0,dmg:11,rpm:500,mag:24,reload:2.3,speed:210,spread:.015,auto:1,head:1.4,zoom:1.35,kick:.007,cold:13,bullet:'Ice round',tip:'Every hit slows a rival down. Eight in a row freeze them solid.',col:{0:'#dfeef5',1:'#36485a',2:'#22303d',3:'#7fe3ff',9:'#4aa8d8'},mr:{0:[.15,.35,0],9:[.1,.2,.1]}},
 nettle:{cost:16,name:'Nettle',type:'Poison crossbow',slot:0,dmg:46,rpm:80,mag:1,reload:.95,speed:105,grav:6,spread:.002,head:1.7,zoom:1.6,kick:.014,quiet:1,poison:[9,4],bullet:'Poisoned bolt',tip:'The bolt hurts, and the poison keeps going for four seconds.',col:{0:'#3a4430',1:'#2b2e2c',2:'#5a4028',3:'#9dff57',9:'#6fae35'}},
 torch:{cost:18,name:'Flame Machine',type:'Flamethrower',slot:1,dmg:5,rpm:800,mag:100,reload:2.8,speed:23,spread:.075,auto:1,head:1,zoom:1.1,kick:.002,flame:[7,4],bullet:'Burning fuel',tip:'A hundred rounds of fire. Whoever touches it burns for four more seconds.',col:{0:'#c8421f',1:'#3a3c40',2:'#24262a',3:'#ffb347',9:'#e8a63a'},mr:{0:[.3,.4,0],9:[1,.3,0]}},
 fireflies:{cost:14,name:'Fireflies',type:'Energy pistols',slot:1,dmg:9,rpm:430,mag:999,reload:1.2,speed:190,spread:.02,auto:1,inf:1,head:1.4,zoom:1.15,kick:.006,bullet:'Light bolt',tip:'Two little pistols that never run dry. Weaker than a Wasp, but it never stops.',col:{0:'#2c2f45',1:'#4a4e63',2:'#1b1d2b',3:'#c8ff4d',9:'#e9b13c'},mr:{9:[1,.25,0]}},
 flutter:{cost:16,name:'Flutter',type:'Butterfly knife',slot:2,melee:1,dmg:32,rpm:225,reach:2.3,back:2,assassin:1,act:{k:'flurry',cd:4,dmg:17,reach:2.8},bullet:'Blade',tip:'Aim button: five cuts in half a second. From behind every hit takes everything.',col:{0:'#c9ced8',2:'#5b2a8f',4:'#e3e8ef',9:'#c79bff'},mr:{0:[1,.2,0]}},
 gate:{cost:20,name:'Gatekeeper',type:'Shield',slot:2,melee:1,dmg:44,rpm:78,reach:2.4,back:1.5,push:7,shield:1000,act:{k:'bash',cd:4,dmg:56,reach:2.9},bullet:'Steel edge',tip:'1,000 health in front of you. Stops bullets and blades, not blasts or fire. Aim button: charge.',col:{0:'#4d5d70',1:'#2b323c',2:'#1f2329',9:'#ffc928'},mr:{0:[.8,.35,0]}},
 coldsnap:{cost:16,name:'Cold Snap',type:'Freeze gun',slot:3,util:'ice',dmg:12,mag:2,speed:62,head:1,ice:10,bullet:'Frost shot',tip:'Two shots. A hit freezes someone for ten seconds, and they can still be hurt.',col:{0:'#e8f3f8',1:'#3a4b5c',2:'#263440',3:'#7fe3ff',9:'#ff8a3d'},mr:{0:[.1,.3,0]}},
 spring:{cost:5,name:'Spring Pad',type:'Launch pad',slot:3,util:'pad',place:1,dmg:0,mag:2,speed:9,bullet:'Launch pad',tip:'Throws anyone who steps on it into the air.',col:{0:'#d8a321',3:'#ffd34d',9:'#1c1d20'},mr:{9:[0,.6,0]}}
};
// what you cannot hurt anyone with shows how often it was used
const harmless=w=>w.dmg<=0;
// how fast you run with the weapon in your hands: light ones speed you up, heavy ones slow you down
const PACE={kestrel:1,rattler:1.06,triplet:.98,warden:.95,longcast:.88,barnstorm:.96,hornet:.82,comet:.84,lobber:.88,heron:1.04,storm:.94,rail:.88,
 tack:1.1,anvil:1.04,duke:1.06,wasp:1.1,stubby:1.06,sparkler:1.1,marble:1.04,
 glacier:.96,nettle:1.02,torch:.92,fireflies:1.12,flutter:1.28,gate:.86,
 fang:1.24,crescent:1.22,thicket:1.16,needle:1.14,splitter:1.06,mallet:1,mitts:1.22,gale:1.24,harrow:1.1,lancer:1.12,buzzard:.98};
for(const k in WEAPONS)WEAPONS[k].pace=PACE[k]?+(1+(PACE[k]-1)*1.3).toFixed(2):1.12;
const paceText=w=>{const p=Math.round(w.pace*100-100);return p>0?`+${p}%`:p<0?`-${-p}%`:'Normal'};
for(const k in WEAPONS){WEAPONS[k].id=k;WEAPONS[k].cost=WEAPONS[k].cost||0}
// what a match pays
const PAY={win:3,lose:0};
// limited bundle: on sale until its end date, then it leaves the shop for good
const BUNDLES={
 troll:{name:'Troll Bundle',keys:30,tickets:4,end:Date.UTC(2026,11,28+90+365,18),skin:['tr_chick','tr_soaker','tr_blower','tr_squeak','tr_snakes','tr_flower'],wrap:['giggle'],charm:['googly'],finisher:['pie'],emote:['gotcha'],text:'For people who cannot be serious: six prank skins, a wrap that giggles, the Googly Eyes charm, the Pie in the Face finisher and the Gotcha! emote.'},
 money:{name:'Money Bundle',keys:150,tickets:20,end:Date.UTC(2026,11,26+300+365,18),skin:['mo_press','mo_vault','mo_rings','mo_pig','mo_change'],wrap:['oldmoney'],charm:['coinc'],finisher:['cashout'],emote:['payday'],text:'For players who are rich in keys: five golden skins, a wrap engraved like a banknote, the Lucky Coin charm, the Cash Out finisher and the Payday emote.'},
 candy:{name:'Candy Bundle',keys:60,tickets:12,end:Date.UTC(2026,11,26+200+365,18),skin:['ca_gum','ca_wafer','ca_twist','ca_hook','ca_sweet'],wrap:['swirl'],charm:['donut'],finisher:['sweetend'],emote:['freeze'],text:'Do not eat the weapons: five sweet skins, a wrap of turning lollipops, the Tiny Donut charm, the Sweet Ending finisher and the Brain Freeze emote.'},
 diy:{name:'DIY Bundle',keys:50,tickets:7,end:Date.UTC(2026,11,26+150+365,18),skin:['diy_box','diy_pipe','diy_roller','diy_glue','diy_soda'],wrap:['scraps'],charm:['tape'],finisher:['flatpack'],emote:['thumb'],text:'Made at home from whatever was in the garage: five skins, a hand drawn wrap that never sits still, the Roll of Tape charm, the Flat Pack finisher and the Ow, My Thumb emote.'},
 claude:{name:'Claude Bundle',keys:60,tickets:6,end:Date.UTC(2027,1,24+365,18),skin:['cl_type','cl_pen','cl_ask','cl_pencil','cl_candle'],wrap:['thought'],charm:['bubble'],finisher:['dots'],emote:['idea'],text:'A writer\'s desk that fights back: five skins, a wrap where thoughts light up and join, the Hello There charm, the Dot Dot Dot finisher and the Got It! emote.'},
 newyear:{name:'New Year Bundle',keys:75,tickets:15,end:Date.UTC(2027,1,9+365,18),skin:['ny_rifle','ny_rocket','ny_clock','ny_popper','ny_ball'],wrap:['midnight'],charm:['party27'],finisher:['countdown'],emote:['count'],text:'Five party skins, a wrap where fireworks never stop, the 2027 charm, the Last Second finisher and the Three, Two, One emote.'},
 pixel:{name:'Pixel Bundle',keys:100,tickets:10,end:Date.UTC(2027,1,9+365,18),skin:['px_rifle','px_pump','px_pistol','px_knife','px_frag'],wrap:['pixels'],charm:['cabinet'],finisher:['pixel'],emote:['coin'],text:'Five skins built from little blocks, a wrap that fits every weapon, the Tiny Arcade charm, the Pixel Burst finisher and the Insert Coin emote.'}};
const bundleLeft=b=>Math.max(0,BUNDLES[b].end-Date.now()),hasBundle=b=>['skin','wrap','charm','finisher','emote'].every(k=>BUNDLES[b][k].every(i=>S.own[k].includes(i))),bundlesNow=()=>Object.keys(BUNDLES).filter(b=>bundleLeft(b)),daysText=b=>{const n=Math.ceil(bundleLeft(b)/864e5);return n>3650?'always here':n===1?'last day':n+' days left'};
const hasChar=id=>!CHARS[id].cost||S.own.char.includes(id);
const MULTI=['Double knockout','Triple knockout','Four in a row','Five in a row','Unstoppable'];
// ----- league: points from round matches. First time in a new division pays keys -----
const LEAGUE=[['Pebble',0,0,'#8a8f98'],['Timber',100,5,'#a8703c'],['Copper',250,8,'#d07a3e'],['Slate',450,10,'#5f7d95'],['Cobalt',700,14,'#2e6bff'],['Amber',1000,18,'#ffb300'],['Garnet',1400,24,'#d5315a'],['Zenith',2000,40,'#8f5cff']];
const leagueOf=p=>{let i=0;while(i<LEAGUE.length-1&&p>=LEAGUE[i+1][1])i++;return i};
// ----- mastery: knockouts with one weapon -----
const MASTERY=[[10,1],[30,2],[75,4],[150,6],[300,10]];
const masteryOf=id=>{const n=S.mast[id]||0;let l=0;while(l<5&&n>=MASTERY[l][0])l++;return{n,l,next:l<5?MASTERY[l][0]:0}};
// ----- three tasks a day -----
// the first three come every day, the rest take turns, two a day
const TASKS=[{k:'modes',n:5,t:'Play 5 different game modes',p:3},{k:'ko',n:15,t:'Get 15 eliminations',p:5},{k:'win',n:3,t:'Win 3 matches',p:7,tix:1},{k:'head',n:6,t:'Get 6 headshot eliminations',p:4},{k:'side',n:5,t:'Get 5 eliminations with a secondary',p:4},{k:'melee',n:4,t:'Get 4 melee eliminations',p:4},{k:'util',n:3,t:'Get 3 eliminations with a utility',p:4},{k:'dmg',n:2500,t:'Deal 2500 damage',p:4},{k:'multi',n:1,t:'Get a double elimination',p:3},
 {k:'ko',n:25,t:'Rare: get 25 eliminations',wrap:'nova'},{k:'win',n:5,t:'Rare: win 5 matches',wrap:'supernova'},{k:'win',n:8,t:'Rare: win 8 matches',wrap:'ultranova'}];
// at most one rare task a day, the rarest first; a wrap you own does not come again
function rareTask(x=Math.random()*100){let a=0;for(const i of[11,10,9]){const w=TASKS[i].wrap;a+=WRAPS[w].task;if(x<a)return S.own.wrap.includes(w)?[]:[i]}return[]}
const dayNo=()=>{const d=new Date();return Math.floor((d.getTime()-d.getTimezoneOffset()*6e4)/864e5)};
const seeded=n=>{let x=(n*2654435761>>>0)||1;return()=>{x^=x<<13;x>>>=0;x^=x>>>17;x^=x<<5;x>>>=0;return x/4294967296}};
const pickN=(L,n,r)=>{L=L.slice();const o=[];while(o.length<n&&L.length)o.push(L.splice(Math.floor(r()*L.length),1)[0]);return o};
const taskPay=t=>t.wrap?WRAPS[t.wrap].name+' wrap':`${t.p} keys`+(t.tk?' and 1 ticket':'');
function todayTasks(){const d=dayNo();if(S.tasks.d!==d||S.tasks.r!==3){const r=seeded(d+11);S.tasks={r:3,d,v:{},m:[],got:[],bonus:0,tk:r()<.3?1:0,ids:[0,1,2,...pickN([3,4,5,6,7,8],2,r),...rareTask()]};save()}return S.tasks.ids.map(i=>({i,...TASKS[i],tk:TASKS[i].tix&&S.tasks.tk?1:0,v:Math.min(TASKS[i].n,S.tasks.v[TASKS[i].k]||0),got:S.tasks.got.includes(i)}))}
// ----- six things sold directly, new ones every day -----
const PRICE={wrap:[6,10,18,30],charm:[5,8,14,24],finisher:[8,14,24,40],skin:[15,25,45,80]};
function dayPicks(){const r=seeded(dayNo()*7+3),o=[];for(const[k,n]of[['skin',2],['wrap',2],['charm',1],['finisher',1]]){const L=k==='skin'?{...BOXES.skin.pool,...BOXES.skin2.pool,...BOXES.skin3.pool}:BOXES[k].pool;for(const id of pickN(Object.keys(L).filter(i=>L[i].r&&!L[i].src),n,r))o.push({k,id,it:L[id],cost:PRICE[k][Object.keys(RARITY).indexOf(L[id].r)]})}return o}
const hasWeapon=id=>!WEAPONS[id].cost||S.own.weapon.includes(id);
const SLOTS=['Primaries','Secondaries','Melees','Utilities'];
const bySlot=s=>Object.values(WEAPONS).filter(w=>w.slot===s);

// ----- ranked: against bots, opens at level 50. [name, from this elo, bot skill (between two skills is allowed), colour] -----
const RANK_LEVEL=50,PLACE=10,ELO_WIN=25,ELO_LOSE=10;
const RANKS=[['Bronze',400,1,'#a8703c','easy'],['Copper',600,1.5,'#d07a3e','a little above easy'],['Silver',800,2,'#8f9db0','medium'],['Gold',1000,3,'#e0a020','average'],['Platinum',1200,3.5,'#3fb6b0','above average'],['Diamond',1400,4,'#4cb8ff','hard'],['Emerald',1600,4.5,'#22a565','very hard'],['Obsidian',1800,5,'#4b3f72','pro'],['Titan',2000,5.5,'#c2473a','better than pro'],['High Titan',2200,6,'#e0522e','insane'],['Faceoff Legend',2400,7,'#8f5cff','ultra insane']];
const rankAt=e=>{let i=0;while(i<RANKS.length-1&&e>=RANKS[i+1][1])i++;return i};
const placed=()=>S.rk.m>=PLACE,rankName=()=>placed()?RANKS[rankAt(S.rk.elo)][0]:'Unranked',rankSkill=()=>placed()?RANKS[rankAt(S.rk.elo)][2]:0;
const rankOpen=()=>levelInfo().l>=RANK_LEVEL;
// free rewards: 10 points a win. lau: laurels, the ranked money
const REWARDS=[[50,{charm:'stomp'}],[100,{lau:50}],[150,{wrap:'redgreen'}],[200,{lau:100}],[250,{finisher:'bigboom'}],[350,{lau:150}],[450,{finisher:'icebound'}],[550,{lau:200}],[650,{skin:'toy'}],[700,{lau:250}]];
// presents for a rank: [rank, present]. -1 is for the first ranked match
const RANK_GIFT=[[-1,'charm','starter'],[9,'emote','final'],[10,'wrap','toprank']];
const LAUREL={box:[['charm',10],['wrap',30],['finisher',50],['skin',150]],all:[['charm','king',300],['wrap','blackglass',500],['finisher','theend',750],['emote','no1',1000]],skin:[['my_comet',1500],['my_flutter',2000],['my_longcast',2500],['my_kestrel',3000]]};
// ----- free codes. show:0 are secrets and never written in the game -----
const CODES={freekey:{keys:3,show:1},faceoffrelease:{tix:1,show:1},beggarfreewrap:{wrap:'beggar',one:1,show:1},pleasedisableaimhelper:{charm:'nope',show:1},onemoregame:{emote:'winone',show:1},'10bjustforbytes':{skin:'bytes'},havebug:{skin:'bugnet'},freeitems:{finisher:'needfly'}};
const DISCORD='';
const RARITY={common:{name:'Common',w:55,c:'#7f8ea3',refund:.2},rare:{name:'Rare',w:28,c:'#2e6bff',refund:.3},epic:{name:'Epic',w:13,c:'#c23bd6',refund:.5},legend:{name:'Legendary',w:4,c:'#ffb300',refund:1},mythic:{name:'Mythic',w:0,c:'#ff2f5e',refund:1}};
// every cosmetic has a rarity, also the ones that never come from a box
function rarOf(k,id){if(id==='none')return'';const x={skin:SKINS,wrap:WRAPS,charm:CHARMS,finisher:FINISHERS,emote:EMOTES,char:CHARS}[k][id];if(!x)return'';if(x.r)return x.r;if(x.bundle)return k==='skin'?'epic':'legend';if(k==='emote'||k==='char'){const c=x.cost||0;return id==='dev'?'mythic':c<=15?'common':c<=30?'rare':c<=45?'epic':'legend'}return x.nova&&!x.task||x.wheel||x.tix?'mythic':x.task>10?'epic':'legend'}
const rarTag=(k,id)=>{const r=rarOf(k,id);return r?`<i class="rar" style="--r:${RARITY[r].c}">${RARITY[r].name}</i>`:''};
// Skins swap the whole weapon model. k: a Kenney blaster, own: a model from skins.js
const SKINS={
 k_d:{w:'kestrel',name:'Grape Soda',r:'common',k:'blaster-d'},k_n:{w:'kestrel',name:'Red Arrow',r:'epic',k:'blaster-n'},k_j:{w:'rattler',name:'Tangerine',r:'common',k:'blaster-j'},k_g:{w:'triplet',name:'Sunray',r:'rare',k:'blaster-g'},k_q:{w:'triplet',name:'Snapjaw',r:'legend',k:'blaster-q'},
 k_f:{w:'warden',name:'Violet Eye',r:'rare',k:'blaster-f'},k_e:{w:'longcast',name:'Sunspot',r:'epic',k:'blaster-e'},k_r:{w:'barnstorm',name:'Leaf Blower',r:'rare',k:'blaster-r'},k_p:{w:'hornet',name:'Green Storm',r:'epic',k:'blaster-p'},k_h:{w:'comet',name:'Red Pipe',r:'common',k:'blaster-h'},k_b:{w:'lobber',name:'Big Tomato',r:'common',k:'blaster-b'},k_o:{w:'lobber',name:'Four Square',r:'rare',k:'blaster-o'},
 k_k:{w:'tack',name:'Lemon Drop',r:'common',k:'blaster-k'},k_m:{w:'anvil',name:'Honey Block',r:'rare',k:'blaster-m'},k_c:{w:'duke',name:'Chili',r:'common',k:'blaster-c'},k_a:{w:'wasp',name:'Plum Stinger',r:'rare',k:'blaster-a'},k_l:{w:'stubby',name:'Double Berry',r:'epic',k:'blaster-l'},k_i:{w:'sparkler',name:'Purple Plug',r:'common',k:'blaster-i'},
 trumpet:{w:'kestrel',name:'Brass Band',r:'legend',own:1},telescope:{w:'longcast',name:'Stargazer',r:'legend',own:1},carpet:{w:'comet',name:'Rolled Carpet',r:'epic',own:1},stapler:{w:'tack',name:'Desk Stapler',r:'epic',own:1},mill:{w:'anvil',name:'Pepper Mill',r:'epic',own:1},
 branch:{w:'heron',name:'Driftwood',r:'epic',own:1},carrot:{w:'fang',name:'Carrot',r:'common',own:1},croissant:{w:'crescent',name:'Croissant',r:'rare',own:1},paddle:{w:'thicket',name:'Canoe Paddle',r:'common',own:1},icicle:{w:'needle',name:'Icicle',r:'legend',own:1},sign:{w:'splitter',name:'Road Sign',r:'rare',own:1},dipper:{w:'mallet',name:'Honey Dipper',r:'epic',own:1},oven:{w:'mitts',name:'Oven Mitts',r:'common',own:1},forks:{w:'gale',name:'Salad Forks',r:'rare',own:1},parasol:{w:'lancer',name:'Beach Parasol',r:'legend',own:1},
 k_ga:{w:'frag',name:'Canister',r:'common',k:'grenade-a'},k_gb:{w:'fogger',name:'Old Bomb',r:'rare',k:'grenade-b'},hotsauce:{w:'scorch',name:'Hot Sauce',r:'common',own:1},lantern:{w:'blink',name:'Little Lighthouse',r:'epic',own:1},donut:{w:'mine',name:'Pink Donut',r:'epic',own:1},pizza:{w:'barrier',name:'Pizza Box',r:'rare',own:1},pencil:{w:'dart',name:'Sharp Pencils',r:'common',own:1},lunch:{w:'patch',name:'Lunchbox',r:'rare',own:1},pancake:{w:'spring',name:'Pancake Stack',r:'legend',own:1},
 zapper:{w:'storm',name:'Bug Zapper',r:'epic',own:1},flute:{w:'rail',name:'Concert Flute',r:'legend',own:1},globe:{w:'marble',name:'Snow Globe',r:'epic',own:1},slicer:{w:'buzzard',name:'Pizza Cutter',r:'rare',own:1},egg:{w:'dome',name:'Egg Timer',r:'common',own:1},
// one for each new weapon in the first crate
 icebox:{w:'glacier',name:'Old Icebox',r:'rare',own:1},dragon:{w:'torch',name:'Paper Dragon',r:'legend',own:1},remotes:{w:'fireflies',name:'TV Remotes',r:'common',own:1},snowcone:{w:'coldsnap',name:'Snow Cone',r:'common',own:1},scissors:{w:'flutter',name:'Sewing Scissors',r:'rare',own:1},picket:{w:'gate',name:'Garden Gate',r:'common',own:1},rose:{w:'nettle',name:'Rose Thorn',r:'epic',own:1},
 // crate 2: kitchen and market
 avocado:{w:'frag',name:'Avocado',r:'rare',cr:2,own:1},honey:{w:'scorch',name:'Honey Jar',r:'common',cr:2,own:1},bikelamp:{w:'blink',name:'Bike Light',r:'common',cr:2,own:1},shaker:{w:'fogger',name:'Pepper Shaker',r:'common',cr:2,own:1},turtle:{w:'mine',name:'Sleepy Turtle',r:'epic',cr:2,own:1},club:{w:'c4',name:'Club Sandwich',r:'rare',cr:2,own:1},books:{w:'barrier',name:'Bookshelf',r:'epic',cr:2,own:1},sticks:{w:'dart',name:'Chopsticks',r:'common',cr:2,own:1},duckcall:{w:'tailwind',name:'Duck Call',r:'rare',cr:2,own:1},juice:{w:'patch',name:'Juice Box',r:'common',cr:2,own:1},snail:{w:'dome',name:'Sleepy Snail',r:'legend',cr:2,own:1},pudding:{w:'spring',name:'Wobbly Pudding',r:'rare',cr:2,own:1},icepop:{w:'coldsnap',name:'Ice Pop',r:'rare',cr:2,own:1},
 penguin:{w:'glacier',name:'Penguin Post',r:'legend',cr:2,own:1},grill:{w:'torch',name:'Backyard Grill',r:'epic',cr:2,own:1},pocket:{w:'fireflies',name:'Pocket Torches',r:'common',cr:2,own:1},barber:{w:'flutter',name:'Barber\'s Comb',r:'common',cr:2,own:1},potlid:{w:'gate',name:'Pot Lid',r:'rare',cr:2,own:1},cactusbow:{w:'nettle',name:'Prickly Pear',r:'rare',cr:2,own:1},sewing:{w:'rattler',name:'Sewing Machine',r:'epic',cr:2,own:1},cane:{w:'warden',name:'Walking Stick',r:'rare',cr:2,own:1},handle:{w:'duke',name:'Door Handle',r:'common',cr:2,own:1},organ:{w:'hornet',name:'Pipe Organ',r:'legend',cr:2,own:1},vane:{w:'splitter',name:'Weather Vane',r:'epic',cr:2,own:1},
 // crate 3: sea and sky
 puffer:{w:'frag',name:'Pufferfish',r:'epic',cr:3,own:1},perfume:{w:'scorch',name:'Perfume Bottle',r:'rare',cr:3,own:1},sun:{w:'blink',name:'Pocket Sun',r:'rare',cr:3,own:1},cloud:{w:'fogger',name:'Cloud in a Jar',r:'epic',cr:3,own:1},starfish:{w:'mine',name:'Starfish',r:'common',cr:3,own:1},radio:{w:'c4',name:'Kitchen Radio',r:'common',cr:3,own:1},clam:{w:'barrier',name:'Giant Clam',r:'legend',cr:3,own:1},kites:{w:'dart',name:'Little Kites',r:'rare',cr:3,own:1},conch:{w:'tailwind',name:'Conch',r:'epic',cr:3,own:1},thermos:{w:'patch',name:'Thermos',r:'common',cr:3,own:1},jelly:{w:'dome',name:'Jellyfish',r:'legend',cr:3,own:1},lily:{w:'spring',name:'Lily Pad',r:'common',cr:3,own:1},narwhal:{w:'coldsnap',name:'Narwhal',r:'epic',cr:3,own:1},
 sub:{w:'glacier',name:'Little Submarine',r:'epic',cr:3,own:1},angler:{w:'torch',name:'Angler Fish',r:'legend',cr:3,own:1},crabs:{w:'fireflies',name:'Crab Claws',r:'rare',cr:3,own:1},flyfish:{w:'flutter',name:'Flying Fish',r:'rare',cr:3,own:1},shellback:{w:'gate',name:'Turtle Shell',r:'epic',cr:3,own:1},manta:{w:'nettle',name:'Manta Ray',r:'legend',cr:3,own:1},seahorse:{w:'tack',name:'Seahorse',r:'rare',cr:3,own:1},bottle:{w:'comet',name:'Message in a Bottle',r:'rare',cr:3,own:1},buoy:{w:'mallet',name:'Harbour Buoy',r:'common',cr:3,own:1},surf:{w:'thicket',name:'Surfboard',r:'common',cr:3,own:1},binocs:{w:'stubby',name:'Binoculars',r:'rare',cr:3,own:1},
 fe_icicles:{w:'glacier',name:'Icicle Row',r:'rare',fest:1,own:1},fe_chimney:{w:'torch',name:'Chimney',r:'epic',fest:1,own:1},fe_lights:{w:'fireflies',name:'Fairy Lights',r:'rare',fest:1,own:1},fe_shake:{w:'coldsnap',name:'Snow Shaker',r:'common',fest:1,own:1},fe_cutter:{w:'flutter',name:'Cookie Cutters',r:'common',fest:1,own:1},fe_window:{w:'gate',name:'Frosted Window',r:'rare',fest:1,own:1},fe_holly:{w:'nettle',name:'Holly',r:'rare',fest:1,own:1},
 tr_chick:{w:'fireflies',name:'Rubber Chicken',bundle:'troll',own:1},tr_soaker:{w:'glacier',name:'Garden Soaker',bundle:'troll',own:1},tr_blower:{w:'tailwind',name:'Party Blower',bundle:'troll',own:1},tr_squeak:{w:'mallet',name:'Squeaky Toy',bundle:'troll',own:1},tr_snakes:{w:'frag',name:'Can of Snakes',bundle:'troll',own:1},tr_flower:{w:'tack',name:'Squirt Flower',bundle:'troll',own:1},
 // ranked, codes and one for tickets
 my_comet:{w:'comet',name:'Crown Jewel',r:'mythic',src:'laurel',own:1},my_flutter:{w:'flutter',name:'Royal Wings',r:'mythic',src:'laurel',own:1},my_longcast:{w:'longcast',name:'The Last Word',r:'mythic',src:'laurel',own:1},my_kestrel:{w:'kestrel',name:'First Place',r:'mythic',src:'laurel',own:1},toy:{w:'kestrel',name:'Toy Rifle',r:'common',src:'ranked',own:1},bytes:{w:'kestrel',name:'Loose Bits',r:'rare',src:'code',own:1},bugnet:{w:'harrow',name:'Bug Net',r:'rare',src:'code',own:1},wound:{w:'kestrel',name:'Clockwork',tix:20,own:1},
 broom:{w:'barnstorm',name:'Push Broom',r:'epic',own:1},dryer:{w:'wasp',name:'Hair Dryer',r:'legend',own:1},glue:{w:'sparkler',name:'Glue Gun',r:'rare',own:1},moonlet:{w:'harrow',name:'Paper Moon',r:'epic',own:1},butter:{w:'c4',name:'Butter Stick',r:'rare',own:1},
 key_rifle:{w:'kestrel',name:'Key Rifle',tix:50,end:Date.UTC(2026,11,26+100+365,18),own:1},
 fe_snow:{w:'frag',name:'Snowball',r:'common',fest:1,own:1},fe_bauble:{w:'blink',name:'Shiny Bauble',r:'common',fest:1,own:1},fe_gift:{w:'barrier',name:'Big Present',r:'common',fest:1,own:1},fe_shovel:{w:'splitter',name:'Snow Shovel',r:'rare',fest:1,own:1},fe_mits:{w:'mitts',name:'Woolly Mittens',r:'rare',fest:1,own:1},fe_cabin:{w:'triplet',name:'Log Cabin',r:'epic',fest:1,own:1},fe_fire:{w:'tack',name:'Fireside',r:'epic',fest:1,own:1},fe_ski:{w:'longcast',name:'First Tracks',r:'legend',fest:1,own:1},
 fe_igloo:{w:'kestrel',name:'Igloo',r:'rare',fest:1,own:1},fe_maker:{w:'rattler',name:'Snow Maker',r:'rare',fest:1,own:1},fe_fisher:{w:'warden',name:'Ice Fisher',r:'rare',fest:1,own:1},fe_birch:{w:'barnstorm',name:'Birch Log',r:'rare',fest:1,own:1},fe_plough:{w:'hornet',name:'Snow Plough',r:'epic',fest:1,own:1},fe_sleepy:{w:'comet',name:'Sleepy Snowman',r:'epic',fest:1,own:1},fe_roast:{w:'lobber',name:'Chestnut Roaster',r:'rare',fest:1,own:1},fe_antler:{w:'heron',name:'Antlers',r:'rare',fest:1,own:1},fe_catch:{w:'anvil',name:'Catch of the Day',r:'epic',fest:1,own:1},fe_bells:{w:'duke',name:'Sleigh Bells',r:'rare',fest:1,own:1},fe_soldier:{w:'wasp',name:'Wooden Soldier',r:'epic',fest:1,own:1},fe_candles:{w:'stubby',name:'Two Candles',r:'common',fest:1,own:1},fe_lamp:{w:'sparkler',name:'Street Lamp',r:'common',fest:1,own:1},fe_lantern:{w:'marble',name:'Ice Lantern',r:'rare',fest:1,own:1},fe_skate:{w:'fang',name:'Skate Blade',r:'common',fest:1,own:1},fe_hook:{w:'crescent',name:'Frost Hook',r:'common',fest:1,own:1},fe_hockey:{w:'thicket',name:'Hockey Stick',r:'common',fest:1,own:1},fe_fir:{w:'needle',name:'Fir Branch',r:'rare',fest:1,own:1},fe_drum:{w:'mallet',name:'Toy Drum',r:'epic',fest:1,own:1},fe_knit:{w:'gale',name:'Knitting Needles',r:'rare',fest:1,own:1},fe_runner:{w:'harrow',name:'Sledge Runner',r:'epic',fest:1,own:1},fe_pole:{w:'lancer',name:'Ski Pole',r:'common',fest:1,own:1},fe_flake:{w:'buzzard',name:'Snowflake Saw',r:'legend',fest:1,own:1},fe_apple:{w:'scorch',name:'Spiced Apple',r:'common',fest:1,own:1},fe_canned:{w:'fogger',name:'Canned Blizzard',r:'common',fest:1,own:1},fe_wreath:{w:'mine',name:'Door Wreath',r:'rare',fest:1,own:1},fe_train:{w:'c4',name:'Toy Train',r:'epic',fest:1,own:1},fe_star:{w:'dart',name:'Snow Stars',r:'common',fest:1,own:1},fe_kettle:{w:'tailwind',name:'Tea Kettle',r:'rare',fest:1,own:1},fe_choc:{w:'patch',name:'Hot Chocolate',r:'common',fest:1,own:1},fe_box:{w:'dome',name:'Music Box',r:'epic',fest:1,own:1},fe_pond:{w:'spring',name:'Frozen Pond',r:'common',fest:1,own:1},fe_aurora:{w:'storm',name:'Northern Lights',r:'legend',fest:1,own:1},fe_bob:{w:'rail',name:'Bobsleigh',r:'epic',fest:1,own:1},
 mo_press:{w:'hornet',name:'Cash Press',bundle:'money',own:1},mo_vault:{w:'warden',name:'Vault Breaker',bundle:'money',own:1},mo_rings:{w:'mitts',name:'Big Spender',bundle:'money',own:1},mo_pig:{w:'c4',name:'Piggy Bank',bundle:'money',own:1},mo_change:{w:'stubby',name:'Loose Change',bundle:'money',own:1},
 ca_gum:{w:'lobber',name:'Gumball Gunner',bundle:'candy',own:1},ca_wafer:{w:'wasp',name:'Wafer Works',bundle:'candy',own:1},ca_twist:{w:'needle',name:'Candy Twist',bundle:'candy',own:1},ca_hook:{w:'crescent',name:'Minty Hook',bundle:'candy',own:1},ca_sweet:{w:'blink',name:'Boiled Sweet',bundle:'candy',own:1},
 diy_box:{w:'triplet',name:'Cardboard Carbine',bundle:'diy',own:1},diy_pipe:{w:'barnstorm',name:'Under the Sink',bundle:'diy',own:1},diy_roller:{w:'splitter',name:'Second Coat',bundle:'diy',own:1},diy_glue:{w:'anvil',name:'Hot Glue',bundle:'diy',own:1},diy_soda:{w:'fogger',name:'Shaken Soda',bundle:'diy',own:1},
 fifty:{w:'longcast',name:'Light Fifty',wheel:1,own:1},songbird:{w:'tailwind',name:'Songbird',r:'epic',own:1},cl_type:{w:'rattler',name:'Night Shift',bundle:'claude',own:1},cl_pen:{w:'longcast',name:'Long Thought',bundle:'claude',own:1},cl_ask:{w:'harrow',name:'Open Question',bundle:'claude',own:1},cl_pencil:{w:'fang',name:'Red Pencil',bundle:'claude',own:1},cl_candle:{w:'scorch',name:'Late Candle',bundle:'claude',own:1},
 ny_rifle:{w:'kestrel',name:'Confetti Press',bundle:'newyear',own:1},ny_rocket:{w:'comet',name:'Midnight Rocket',bundle:'newyear',own:1},ny_clock:{w:'mallet',name:'Twelve O\'Clock',bundle:'newyear',own:1},ny_popper:{w:'tack',name:'Party Popper',bundle:'newyear',own:1},ny_ball:{w:'frag',name:'Disco Drop',bundle:'newyear',own:1},
 px_rifle:{w:'kestrel',name:'Blocky Falcon',bundle:'pixel',own:1},px_pump:{w:'barnstorm',name:'Final Level',bundle:'pixel',own:1},px_pistol:{w:'tack',name:'Coin Slot',bundle:'pixel',own:1},px_knife:{w:'fang',name:'Jagged Edge',bundle:'pixel',own:1},px_frag:{w:'frag',name:'Last Life',bundle:'pixel',own:1}
};
const WRAPS={
 none:{name:'No wrap'},
 // finishes: body, metal, furniture, sight
 f_moss:{name:'Moss Walk',r:'common',p:['#6f8a4b','#27301f','#d9c28a','#f0ffb0']},f_harbor:{name:'Harbor',r:'common',p:['#2f6f95','#142a3a','#f4f1e6','#9fe7ff']},f_clay:{name:'Wet Clay',r:'common',p:['#b8663f','#3b221b','#f0c9a0','#ffe0b0']},f_sorbet:{name:'Sorbet',r:'rare',p:['#ff9fb4','#7b3a64','#fff0a8','#ffffff']},f_lagoon:{name:'Lagoon',r:'rare',p:['#19b8a6','#0b3c49','#ffde59','#c9fff5']},f_plum:{name:'Plum Jam',r:'rare',p:['#6b2d7e','#2a1033','#ff8f5c','#ffd1f3']},
 f_circuit:{name:'Circuit',r:'epic',p:['#10312b','#06120f','#39ff9c','#39ff9c'],glow:1},f_magma:{name:'Magma Core',r:'epic',p:['#2a1414','#120808','#ff5a1f','#ffb347'],glow:1},f_aurora:{name:'Aurora',r:'legend',p:['#dff7ff','#33307a','#7c5cff','#5dffd8'],glow:1},f_gilded:{name:'Gilded',r:'legend',p:['#e8b23a','#5a3208','#fff3c4','#ffffff'],shine:1},
 dots:{name:'Polka',r:'common',c:['#ffc928','#f2503b']},checks:{name:'Checkers',r:'common',c:['#ffffff','#1c1633']},stripe:{name:'Barber',r:'common',c:['#ffffff','#e2342b']},
 leaves:{name:'Undergrowth',r:'common',c:['#5b7d3a','#2f4a24']},waves:{name:'High Tide',r:'rare',c:['#1c7fd1','#bfeaff']},zig:{name:'Zigzag',r:'rare',c:['#ff7ab6','#4b1f6f']},
 stars:{name:'Night Sky',r:'rare',c:['#1a1c4b','#ffe88a']},bricks:{name:'Brickwork',r:'epic',c:['#b2452f','#f1d8b8']},topo:{name:'Contour',r:'epic',c:['#0e3b36','#7dffcf']},
 prism:{name:'Prism',r:'legend',c:['#ff4d6d','#4d7cff']},
 candy:{name:'Peppermint',r:'common',c:['#ffffff','#ff5a6e']},graph:{name:'Graph Paper',r:'common',c:['#f4f7fb','#5b8fd1']},comb:{name:'Honeycomb',r:'rare',c:['#ffb31f','#7a4208']},pebble:{name:'Pebbles',r:'rare',c:['#6d7b86','#aeb9c2']},
 drip:{name:'Paint Drip',r:'epic',c:['#1c1633','#ff4fa0']},bloom:{name:'Blossom',r:'epic',c:['#2f6f5b','#ffc4d6']},lava:{name:'Lava Lamp',r:'legend',c:['#5a1fb8','#ff7a2f']},
 f_frost:{name:'First Frost',r:'epic',p:['#cfe9f7','#3a5a78','#7fb4d9','#ffffff'],shine:1},f_taxi:{name:'Taxi',r:'rare',p:['#ffc21a','#17181c','#17181c','#ff7a2f']},
 // living wraps, only from a rare daily task: chance in percent that the task shows up on a day
 nova:{name:'Nova',nova:1,task:20,c:['#0b1140','#7fe9ff']},supernova:{name:'Supernova',nova:2,task:5,c:['#22040f','#ff8a2b']},ultranova:{name:'Ultranova',nova:3,task:1,c:['#2a0f66','#ffffff']},
 // earned with one weapon, for that weapon: eliminations needed
 gold:{name:'Gold',nova:4,kills:500,c:['#e0a020','#fff3c0']},diamond:{name:'Diamond',nova:5,kills:1000,c:['#9fe0ff','#ffffff']},darkmatter:{name:'Dark Matter',nova:6,kills:2500,c:['#050507','#19e0b0']},
 oldmoney:{name:'Old Money',nova:12,bundle:'money',c:['#1d5c40','#ffd76a']},swirl:{name:'Lollipop Lane',nova:11,bundle:'candy',c:['#ff7fb5','#fff3e4']},scraps:{name:'Odds and Ends',nova:10,bundle:'diy',c:['#b98a58','#3f8fd0']},rainbow:{name:'Rainbow',nova:9,wheel:5,c:['#ff4f79','#4cc3ff']},thought:{name:'Train of Thought',nova:8,bundle:'claude',c:['#7a3220','#ffe3b8']},midnight:{name:'Midnight Show',nova:7,bundle:'newyear',c:['#0a0f2e','#ffd34d']},
 pixels:{name:'Big Pixels',bundle:'pixel',c:['#2b1f6b','#37e6a2']},giggle:{name:'Giggles',bundle:'troll',c:['#ffd23f','#2a1c3a']},
 beggar:{name:'Beggar',r:'common',src:'code',c:['#8a7256','#5d7a94']},redgreen:{name:'Red and Green',r:'common',src:'ranked',c:['#d8342c','#1f9a4d']},blackglass:{name:'Black Glass',r:'legend',src:'laurel',p:['#131826','#1a2133','#1f2739','#8fd8ff'],shine:1,glass:1},toprank:{name:'Top Rank',r:'mythic',src:'ranked',nova:13,c:['#1a0b3d','#ffd34d']},
 f_master:{name:'Mastered',p:['#15171d','#2a2d36','#e8b23a','#ffe9a6'],shine:1,mastery:5}
};
const CHARMS={
 none:{name:'No charm'},
 puck:{name:'Lucky Puck',r:'common'},bell:{name:'Bell',r:'common'},dice:{name:'Die',r:'common'},mug:{name:'Tiny Mug',r:'common'},
 fish:{name:'Tin Fish',r:'rare'},shroom:{name:'Mushroom',r:'rare'},moon:{name:'Pocket Moon',r:'epic'},gem:{name:'Big Gem',r:'epic'},crown:{name:'Crown',r:'legend'},
 duck:{name:'Bath Duck',r:'common'},star:{name:'Paper Star',r:'common'},cactus:{name:'Small Cactus',r:'rare'},anchor:{name:'Anchor',r:'rare'},bulb:{name:'Bright Idea',r:'epic'},ufo:{name:'Tiny Saucer',r:'legend'},cabinet:{name:'Tiny Arcade',bundle:'pixel'},party27:{name:'Hello 2027',bundle:'newyear'},bubble:{name:'Hello There',bundle:'claude'},tape:{name:'Roll of Tape',bundle:'diy'},coinc:{name:'Lucky Coin',bundle:'money'},donut:{name:'Tiny Donut',bundle:'candy'},googly:{name:'Googly Eyes',bundle:'troll'},nope:{name:'NO',r:'rare',src:'code'},starter:{name:'Starter',r:'common',src:'ranked'},stomp:{name:'Ranked Stomp',r:'common',src:'ranked'},king:{name:'King',r:'legend',src:'laurel'}
};
const FINISHERS={
 none:{name:'Plain'},
 confetti:{name:'Confetti',r:'common',col:['#ffc928','#f2503b','#2e6bff','#ffffff'],n:70,v:7,g:9},shatter:{name:'Shatter',r:'common',col:['#cfd8e6','#8fa3bf'],n:60,v:9,g:20},
 bubbles:{name:'Bubbles',r:'rare',col:['#aef1ff','#ffffff','#6fd0ff'],n:60,v:3,g:-4},ink:{name:'Ink Splash',r:'rare',col:['#1c1633','#5b2aa8'],n:80,v:8,g:16},
 embers:{name:'Embers',r:'epic',col:['#ff5a1f','#ffc928','#ffffff'],n:90,v:5,g:-6},frost:{name:'Deep Frost',r:'epic',col:['#e8fbff','#9fe0ff'],n:90,v:4,g:4,ring:'#bff1ff'},
 nova:{name:'Supernova',r:'legend',col:['#ffffff','#ffe88a','#ff5ad1','#5dffd8'],n:140,v:14,g:0,ring:'#ffe88a'},
 petals:{name:'Petals',r:'common',col:['#ffc4d6','#ffffff','#ff8fb0'],n:70,v:4,g:2},coins:{name:'Jackpot',r:'rare',col:['#ffc928','#ffe88a','#d99a1c'],n:80,v:9,g:18},blocks:{name:'Toy Blocks',r:'epic',col:['#e2342b','#2e6bff','#ffc928','#3fb68b'],n:60,v:8,g:16},cashout:{name:'Cash Out',bundle:'money',ca:1,col:['#ffd23f','#ffe88a','#d99a1c'],n:46,v:9,g:18,ring:'#ffd23f'},sweetend:{name:'Sweet Ending',bundle:'candy',col:['#ff6fa8','#48b8e8','#ffc928','#5fd08a','#ffffff'],n:120,v:7,g:7,ring:'#ff9ccb'},flatpack:{name:'Flat Pack',bundle:'diy',fp:1,col:['#c89a63','#a87a48','#e2bd8a'],n:16,v:5,g:12},dots:{name:'Dot Dot Dot',bundle:'claude',dd:1,col:['#f4ead8','#d9774f','#2a2438'],n:26,v:4,g:6},countdown:{name:'Last Second',bundle:'newyear',fw:1,col:['#ffd34d','#ffffff','#ff4f79','#4cc3ff'],n:46,v:7,g:9,ring:'#ffd34d'},pixel:{name:'Pixel Burst',bundle:'pixel',px:1,col:['#37e6a2','#ffd23f','#ff4f79','#4cc3ff']},pie:{name:'Pie in the Face',bundle:'troll',col:['#fff6e6','#ffffff','#f3d9a4','#e2342b'],n:110,v:6,g:14},needfly:{name:'Need to Fly',r:'rare',src:'code',col:['#ffffff','#cfe9ff','#ffd34d'],n:70,v:4,g:-9,up:1},bigboom:{name:'Big Explosion',r:'common',src:'ranked',col:['#ffc04a','#ff5a1f','#3a3430','#ffffff'],n:170,v:15,g:9,ring:'#ff8a2b'},icebound:{name:'Freeze',r:'common',src:'ranked',col:['#e8fbff','#9fe0ff','#ffffff'],n:60,v:3,g:5,ice:1},theend:{name:'This Is the End',r:'legend',src:'laurel',col:['#0b0614','#8f5cff','#ffffff','#ffd34d'],n:190,v:12,g:-1,ring:'#8f5cff',end:1},short:{name:'Short Circuit',r:'legend',col:['#8fefff','#ffffff','#2e6bff'],n:150,v:17,g:0,ring:'#8fefff'}
};
const EMOTES={wave:{name:'Wave',cost:0},salute:{name:'Salute',cost:8},kneel:{name:'Kneel',cost:10},bow:{name:'Stage Bow',cost:12},clap:{name:'Slow Clap',cost:12},march:{name:'Marching Band',cost:15},jacks:{name:'Warm Up',cost:15},dizzy:{name:'Seeing Stars',cost:16},spin:{name:'Spin',cost:18},side:{name:'Side to Side',cost:20},box:{name:'Shadow Boxing',cost:20},swim:{name:'Dry Swim',cost:22},conduct:{name:'Conductor',cost:22},sway:{name:'Slow Breeze',cost:24},drum:{name:'Air Drums',cost:24},flex:{name:'Flex',cost:25},stomp:{name:'Heel and Stomp',cost:26},robot:{name:'Rusty Robot',cost:28},hop:{name:'Victory Hop',cost:30},sit:{name:'Take a Seat',cost:35},cart:{name:'Cartwheel',cost:35},tea:{name:'Tea Break',cost:40},brella:{name:'Rainy Walk',cost:40},juggle:{name:'Juggler',cost:45},nap:{name:'Cloud Nap',cost:50},coin:{name:'Insert Coin',bundle:'pixel'},count:{name:'Three, Two, One',bundle:'newyear'},idea:{name:'Got It!',bundle:'claude'},thumb:{name:'Ow, My Thumb',bundle:'diy'},payday:{name:'Payday',bundle:'money'},freeze:{name:'Brain Freeze',bundle:'candy'},gotcha:{name:'Gotcha!',bundle:'troll'},winone:{name:'Win a Game',r:'rare',src:'code'},final:{name:'Finally, the Final Rank',r:'mythic',src:'ranked'},no1:{name:'I Am No. 1',r:'legend',src:'laurel'}};
const cratePool=n=>Object.fromEntries(Object.entries(SKINS).filter(([,v])=>v.r&&!v.fest&&!v.src&&(v.cr||1)===n));
const BOXES={wrap:{name:'Wrap box',cost:5,cur:'keys',pool:WRAPS},charm:{name:'Charm box',cost:3,cur:'keys',pool:CHARMS},finisher:{name:'Finisher box',cost:10,cur:'keys',pool:FINISHERS},skin:{name:'Skin crate 1',cost:10,cur:'tickets',pool:cratePool(1)},skin2:{name:'Skin crate 2',sub:'Kitchen and market',cost:10,cur:'tickets',kind:'skin',pool:cratePool(2)},skin3:{name:'Skin crate 3',sub:'Sea and sky',cost:10,cur:'tickets',kind:'skin',pool:cratePool(3)},
 // limited: sold until its end date. The first one is a present and waits in the Backpack
 festive:{name:'Festive Skin Crate',cost:10,cur:'tickets',kind:'skin',end:Date.UTC(2026,11,26+60+365,18),pool:Object.fromEntries(Object.entries(SKINS).filter(([,v])=>v.fest))}};
const onSale=x=>!x.end||x.end>Date.now(),endText=x=>{const n=Math.ceil((x.end-Date.now())/864e5);return n>3650?'always here':n<=1?'last day':n+' days left'};
let GIFT=false;
// ---------- real money: paid on the seller's own store page, never inside the game ----------
// url: the page where a buyer pays and gets a code. An empty url shows "Not on sale yet"
const STORE={pub:'BGEPhDpAA0OMdbB9rHjrMREnLGMJ1TDM6SqBxiRl1Fqyt8NFG775NW4AqtzjOVYMDv1AFGymm6m--Es2CBnxSD4',items:{all:{t:'A',name:'Get Everything',price:'$15.99',url:'',text:'Every weapon, skin, wrap, charm, finisher, emote and character in the game, the limited ones too.'},keys:{t:'K',name:'1,000 keys',price:'$1.99',url:'',keys:1000,text:'For weapons, boxes, characters and emotes.'},tix:{t:'T',name:'500 tickets',price:'$2.99',url:'',tix:500,text:'For skin crates, bundles and the Key Rifle.'}}};
// ---------- an ad beside the home screen (Google AdSense) ----------
// needs a publisher ID (ca-pub-...) and a 160 x 600 ad unit, the internet, and the game on a website that Google approved.
// Google does not allow its ads in a downloaded file, so there this stays hidden
const ADS={client:'',slot:''};

const CHARS={
 rook:{name:'Rookie',skin:'#ffd08a',suit:'#3fb68b',trim:'#ffffff',hair:'#ff7a3d',extra:'cap'},
 ember:{name:'Ember',skin:'#c98255',suit:'#e0402f',trim:'#ffc928',hair:'#ffb01f',extra:'crest'},
 juno:{name:'Juno',skin:'#8d5a3c',suit:'#7a4be0',trim:'#ffd9f2',hair:'#2a1533',extra:'puffs'},
 volt:{name:'Volt',skin:'#9fe7ff',suit:'#27324f',trim:'#58ffd2',hair:'#58ffd2',extra:'antenna'},
 pip:{cost:25,name:'Pip',skin:'#f6c89f',suit:'#2f8fd0',trim:'#ffd34d',hair:'#d5432f',extra:'beanie'},
 bramble:{cost:40,name:'Bramble',skin:'#a8c98a',suit:'#4b6b3a',trim:'#f1e3b0',hair:'#7a5a3a',extra:'horns'},
 orbit:{cost:60,name:'Orbit',skin:'#2f3346',suit:'#e9edf5',trim:'#ff7a3d',hair:'#bfe9ff',extra:'dome'},
 sprout:{cost:30,name:'Sprout',skin:'#e6b98a',suit:'#8a5a3c',trim:'#7fc45a',hair:'#c8693c',extra:'plant'},
 crumb:{cost:30,name:'Crumb',skin:'#f2c7a0',suit:'#f4ead6',trim:'#c0563d',hair:'#6b3f26',extra:'baker'},
 puddle:{cost:35,name:'Puddle',skin:'#7a4a30',suit:'#f0b81f',trim:'#2f6fa8',hair:'#f0b81f',extra:'raincoat'},
 patch:{cost:40,name:'Haystack',skin:'#d9b27a',suit:'#5a6e9c',trim:'#e8c55a',hair:'#8a5a2c',extra:'straw'},
 kettle:{cost:45,name:'Kettle',skin:'#d8e4e8',suit:'#3a4f63',trim:'#e07a5f',hair:'#d8e4e8',extra:'kettle'},
 lumen:{cost:55,name:'Lumen',skin:'#ffe2a0',suit:'#5b3a5e',trim:'#e8b04a',hair:'#f0d9b0',extra:'lamp'},
 tock:{cost:70,name:'Tock',skin:'#e9e0c8',suit:'#4a3328',trim:'#c9973b',hair:'#c9973b',extra:'clock'},
 nimbus:{cost:80,name:'Nimbus',skin:'#6f7fb0',suit:'#26304f',trim:'#ffd34d',hair:'#eef4fb',extra:'storm'},
 dev:{name:'Dev',skin:'#e8b98c',suit:'#2b2f3c',trim:'#ffc928',hair:'#4a3a35',extra:'mesh'}
};
const BOT_NAMES=['Waffle','Nova','Carlo','Tom','Mark','Ben','Karla','Sara','Bean'];
// react: seconds before firing, err: aim error in radians, turn: turn speed, move: dodge skill, head: chance to aim at the head
const SKILLS=[
 {id:'noob',pay:[1,0],name:'Noob',react:1.1,err:.13,turn:3,move:.1,head:0},{id:'easy',pay:[2,0],name:'Easy',react:.8,err:.09,turn:4,move:.25,head:.05},
 {id:'medium',pay:[3,0],name:'Medium',react:.6,err:.062,turn:5.5,move:.4,head:.1},{id:'average',pay:[4,0],name:'Average',react:.48,err:.046,turn:7,move:.55,head:.15},
 {id:'hard',pay:[5,0],name:'Hard',react:.36,err:.032,turn:9,move:.7,head:.25},{id:'pro',pay:[6,0],name:'Pro',react:.26,err:.021,turn:12,move:.85,head:.35},
 {id:'insane',pay:[7,0],name:'Insane',react:.18,err:.013,turn:16,move:1,head:.5},{id:'ultra',pay:[10,1],name:'Ultra Insane',react:.1,err:.006,turn:24,move:1,head:.7}];
// what a win pays: by bot skill offline. Online is for fun, it pays and costs nothing
const winPay=m=>m&&m.net?[0,0]:SKILLS[m?m.lvl:S.skill].pay,payText=([k,t])=>`${k} key${k>1?'s':''}`+(t?` and ${t} ticket${t>1?'s':''}`:'');
const MODES={
 '1v1':{name:'1v1',n:1},'2v2':{name:'2v2',n:2},'3v3':{name:'3v3',n:3},'4v4':{name:'4v4',n:4},'5v5':{name:'5v5',n:5},
 hat:{name:'Golden Hat',n:3,arcade:1,respawn:1,own:1,win:60,time:240,desc:'Wear the golden hat to earn a point a second. First team to sixty.'},
 potato:{name:'Hot Potato',n:3,arcade:1,solo:1,peace:1,kit:'mitts',lock:1,time:300,desc:'Six players, one ticking potato. Touch someone to pass it on. Last one standing wins.'},
 dip:{name:'Lucky Dip',n:3,arcade:1,respawn:1,noload:1,win:25,time:240,desc:'Everyone gets the same surprise weapons, new ones every 20 seconds. First team to 25.'},
 trade:{name:'Trade Day',n:3,arcade:1,solo:1,noload:1,back:1,win:10,time:300,desc:'Everyone for themselves. A knockout swaps your weapons with theirs. First to ten.'},
 floor:{name:'Hot Floor',n:3,arcade:1,desc:'3v3 rounds. Orange circles on the floor turn into fire, faster and faster.'},
 fog:{name:'Pea Soup',n:2,arcade:1,fog:15,desc:'2v2 rounds in fog so thick you see fifteen metres.'},
 climb:{name:'Gun Climb',n:3,arcade:1,ffa:1,solo:1,lock:1,back:1,noload:1,win:10,time:300,desc:'Every kill gives you the next weapon. First to ten wins.'},
 moon:{name:'Moon Bounce',n:2,arcade:1,grav:.35,desc:'2v2 rounds with very low gravity.'},
 onetap:{name:'One Tap',n:3,arcade:1,lethal:1,desc:'3v3 rounds. Any hit is a knockout.'},
 swarm:{name:'Swarm',n:4,arcade:1,respawn:1,win:30,time:240,desc:'4v4 with respawns. First team to thirty.'},
 range:{name:'Shooting range',n:1,range:1,desc:'Endless targets and ammo. Try every weapon.'}
};
const CLIMB=['wasp','kestrel','triplet','barnstorm','hornet','duke','lobber','heron','longcast','fang'];
const MAX_HP=150, WIN_ROUNDS=5, ROUND_TIME=90;

const GRAPHICS={
 potato:{name:'Potato',d:'best for very old computers',scale:.45,sh:0,tex:0},low:{name:'Low',d:'better than Potato',scale:.65,sh:0,tex:1},
 medium:{name:'Medium',d:'good for Intel graphics',scale:.85,sh:1024,tex:1},original:{name:'Original',d:'the game adjusts itself for you',scale:1,sh:2048,tex:1,auto:1},
 high:{name:'High',d:'a realistic look: real surfaces, sky and light. Strong graphics card',scale:1,sh:2048,tex:1,real:1},ultra:{name:'Ultra',d:'realistic, with sun shafts and finer shadows. For a monster PC',scale:1.25,sh:4096,tex:1,real:2},
 rtx:{name:'RTX style',d:'everything in Ultra plus live reflections. RTX 2050 or better. Not true ray tracing',scale:1.4,sh:4096,tex:1,real:3},custom:{name:'Custom',d:'make your own settings',scale:1,sh:2048,tex:1}
};
const RES={original:{name:'Original',d:'matches your screen',h:0},low:{name:'Low',d:'480p, for a struggling PC',h:480},med:{name:'Medium',d:'720p, playable on a 2010 PC',h:720},avg:{name:'Average',d:'Full HD',h:1080},high:{name:'High',d:'2K',h:1440},ultra:{name:'Ultra',d:'4K, very sharp',h:2160},max:{name:'Supersampled',d:'5K, external graphics cards only',h:2880}};
const FPS={30:'how is this playable?',60:'like most games',120:'smooth frames',180:'think about your PC first',0:'no limit, up to your screen'};
const BINDS={fire:['Fire','Mouse0'],aim:['Aim / dash / stab / guard','Mouse2'],reload:['Reload','KeyR'],crouch:['Crouch / slide','KeyC','ControlLeft'],inspect:['Inspect','KeyV'],melee:['Quick melee','KeyF'],utility:['Quick utility','KeyG'],loadout:['Switch weapons','KeyM'],camera:['Camera view','KeyB'],emote:['Emote list','KeyT'],chat:['Chat (online only)','KeyP'],score:['Scoreboard','Tab'],pause:['Pause','Escape'],s1:['Weapon slot 1','Digit1'],s2:['Weapon slot 2','Digit2'],s3:['Weapon slot 3','Digit3'],s4:['Weapon slot 4','Digit4'],jump:['Jump','Space'],backpack:['Open backpack','KeyI'],fwd:['Forward','KeyW'],back:['Back','KeyS'],left:['Left','KeyA'],right:['Right','KeyD']};
const TOUCH={fire:['Fire',66,50,88],aim:['Aim',75,62,74],crouch:['Crouch',71,82,78],jump:['Jump',86,82,92],reload:['Reload',90,42,68],inspect:['Inspect',74,14,62],melee:['Melee',82,14,54],utility:['Utility',90,14,54],emote:['Emote',66,14,54],pause:['Pause',25,14,54],score:['Score',33,14,54]};

// ---------- save file ----------
const SAVE_KEY='faceoff-save-1';
// the daily prize wheel: one spin for finishing all five daily tasks. w is the chance in percent
const WHEEL=[{t:'5 keys',w:40,keys:5,c:'#ffc928'},{t:'1 ticket',w:10,tix:1,c:'#f2503b'},{t:'10 keys',w:20,keys:10,c:'#fff6e6'},{t:'Rainbow wrap',w:5,give:['wrap','rainbow'],dup:10,c:'#7a4be0'},{t:'7 keys',w:20,keys:7,c:'#ffc928'},{t:'50 keys',w:4,keys:50,c:'#2e6bff'},{t:'Light Fifty',w:1,give:['skin','fifty'],dup:50,c:'#1a7a55'}];
const spinWheel=()=>{let r=Math.random()*100,i=0;while(i<WHEEL.length-1&&(r-=WHEEL[i].w)>0)i++;return i};
const DEFAULT_SAVE=()=>({name:'Player 1',char:'rook',mode:'1v1',map:'rink',skill:2,keys:10,tickets:5,xp:0,wins:0,losses:0,streak:0,best:0,kills:0,lastDaily:0,spins:0,fest:0,all:0,codes:[],bag:[],used:{},
 loadout:['kestrel','tack','fang','frag'],own:{weapon:[],wrap:[],charm:[],finisher:[],skin:[],emote:['wave'],char:[]},rank:0,rankTop:0,rk:{m:0,w:0,elo:400,top:-1,pts:0,lau:0,got:[],gift:[],map:'any'},rnd:{slot:[0,0,0,0],map:0,mode:0,g:{}},mast:{},tasks:{},emote:'wave',finisher:'none',gear:{},
 set:{gfx:'original',shadows:true,fps:60,res:'original',oWraps:false,oTex:false,oSky:false,oShadow:false,sens:100,fov:60,cam:0,aimHelp:true,fireHelp:true,aimAnim:true,vol:70,music:35,full:true,cScale:100,cShadow:2048,showFps:false,showRam:false,showCpu:false,showGpu:false,tex1k:false,fhd:true},binds:{},touch:{}});
// older saves: recolour skins became wraps, the Skipper became the Lobber
function fixSave(s){s.bag=(Array.isArray(s.bag)?s.bag:[]).filter(x=>{const[k,i0]=String(x).split(':'),[id,wp]=String(i0).split('@');if(wp&&!WEAPONS[wp])return false;return k==='box'?!!BOXES[id]:!!({char:CHARS,skin:SKINS,wrap:WRAPS,charm:CHARMS,finisher:FINISHERS}[k]||{})[id]});const old=['moss','harbor','clay','sorbet','lagoon','plum','circuit','magma','aurora','gilded'],K=[];s.own.weapon=(s.own.weapon||s.loadout.concat(Object.keys(s.gear))).map(k=>k==='skipper'?'lobber':k).filter(k=>WEAPONS[k]&&WEAPONS[k].cost);for(const k of s.own.skin){const[w,id]=k.split(':');if(old.includes(id)){if(!s.own.wrap.includes('f_'+id))s.own.wrap.push('f_'+id)}else if(SKINS[id||w])K.push(id||w)}s.own.skin=[...new Set(K)];for(const[k,P]of[['wrap',WRAPS],['charm',CHARMS],['finisher',FINISHERS],['emote',EMOTES]])s.own[k]=[...new Set(s.own[k]||[])].filter(x=>{const[i,w]=String(x).split('@');return P[i]&&(!w||WEAPONS[w])});{const d=DEFAULT_SAVE().rk;s.rk={...d,...(s.rk||{})};for(const k of['got','gift'])if(!Array.isArray(s.rk[k]))s.rk[k]=[];if(!s.rnd||!Array.isArray(s.rnd.slot)||!s.rnd.g)s.rnd=DEFAULT_SAVE().rnd}s.own.char=(s.own.char||[]).filter(k=>CHARS[k]);if(!CHARS[s.char]||(CHARS[s.char].cost&&!s.own.char.includes(s.char)))s.char='rook';if(s.gear.skipper){s.gear.lobber=s.gear.skipper;delete s.gear.skipper}
 for(const w in s.gear){const g=s.gear[w];if(!WEAPONS[w]){delete s.gear[w];continue}if(old.includes(g.skin)){if(!g.wrap||g.wrap==='none')g.wrap='f_'+g.skin;g.skin='none'}if(!SKINS[g.skin]||SKINS[g.skin].w!==w)g.skin='none';if(!WRAPS[g.wrap])g.wrap='none';if(!FINISHERS[g.finisher])g.finisher='none'}
 s.loadout=[0,1,2,3].map(i=>{const x=s.loadout[i]==='skipper'?'lobber':s.loadout[i];return WEAPONS[x]&&WEAPONS[x].slot===i&&(!WEAPONS[x].cost||s.own.weapon.includes(x))?x:['kestrel','tack','fang','frag'][i]});if(s.finisher&&s.finisher!=='none'&&FINISHERS[s.finisher]){for(const w of s.loadout){const g=s.gear[w]||(s.gear[w]={});if(!g.finisher||g.finisher==='none')g.finisher=s.finisher}}s.finisher='none'}
let S=DEFAULT_SAVE();
try{const o=JSON.parse(localStorage.getItem(SAVE_KEY)||'null');if(!o&&WEAK)S.set.gfx='low';if(o)S={...S,...o,set:{...S.set,...o.set},own:{...S.own,weapon:undefined,...o.own}}}catch(e){}
fixSave(S);
function grantAll(){S.all=1;for(const[k,P]of[['weapon',WEAPONS],['char',CHARS],['emote',EMOTES]])S.own[k]=[...new Set([...S.own[k],...Object.keys(P).filter(i=>P[i].cost||P[i].bundle||P[i].src)])];for(const[k,P]of[['skin',SKINS],['wrap',WRAPS],['charm',CHARMS],['finisher',FINISHERS]])S.own[k]=[...new Set([...S.own[k],...Object.keys(P).filter(i=>i!=='none')])]}
if(!Array.isArray(S.codes))S.codes=[];if(S.all)grantAll();
if(!S.fest&&onSale(BOXES.festive)){S.fest=1;S.bag.push('box:festive');GIFT=true}
const save=()=>{try{localStorage.setItem(SAVE_KEY,JSON.stringify(S))}catch(e){}};
// your own record with each weapon: [seconds in your hands, damage dealt]. Eliminations are in S.mast
const usedOf=id=>S.used[id]||(S.used[id]=[0,0,0]);
// a weapon's own level grows with eliminations, or with uses when it cannot hurt anyone
const weaponScore=id=>harmless(WEAPONS[id])?(usedOf(id)[2]||0)/2:S.mast[id]||0;
function weaponLevel(id){const n=weaponScore(id);let l=1;while(n>=2.5*l*(l+1))l++;const a=2.5*l*(l-1),b=2.5*l*(l+1);return{l,p:(n-a)/(b-a),n:harmless(WEAPONS[id])?usedOf(id)[2]||0:n}}
const countText=id=>{const q=weaponLevel(id),h=harmless(WEAPONS[id]);return h?`Used ${q.n} time${q.n===1?'':'s'}`:`${q.n} elimination${q.n===1?'':'s'}`};
// wraps, charms and finishers: 'id' fits every weapon you have, 'id@weapon' only that weapon
const hasFor=(k,id,w)=>id==='none'||S.own[k].includes(id)||!!w&&S.own[k].includes(id+'@'+w);
const weaponsOf=(k,id)=>S.own[k].filter(x=>x.startsWith(id+'@')).map(x=>x.split('@')[1]);
const myWeapons=()=>Object.keys(WEAPONS).filter(w=>!WEAPONS[w].cost||S.own.weapon.includes(w));
// a random weapon of yours that does not have it yet, nothing when all of them do
function freeWeapon(k,id){if(S.own[k].includes(id)||S.bag.includes(k+':'+id))return null;const L=myWeapons().filter(w=>!hasFor(k,id,w)&&!S.bag.includes(`${k}:${id}@${w}`));return L.length?pick(L):null}
const timeText=s=>s<60?`${Math.floor(s)} s`:s<3600?`${Math.floor(s/60)} min`:`${Math.floor(s/3600)}h ${Math.floor(s/60)%60}m`;
const gearOf=id=>({skin:'none',wrap:'none',charm:'none',finisher:'none',...(S.gear[id]||{})});
const levelInfo=()=>{let l=1,x=S.xp,n=100;while(x>=n){x-=n;l++;n=100+(l-1)*10}return{l,x,n}};
const bindsOf=k=>S.binds[k]?[S.binds[k]]:BINDS[k].slice(1);
const keyName=c=>({Mouse0:'Left click',Mouse1:'Middle click',Mouse2:'Right click',Space:'Space',ControlLeft:'Ctrl',ShiftLeft:'Shift',AltLeft:'Alt'}[c]||c.replace(/^(Key|Digit)/,''));
