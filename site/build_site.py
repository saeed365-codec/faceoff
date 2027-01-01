#!/usr/bin/env python3
"""Writes the Faceoff website into out/.
  python3 build_site.py https://your-address.example     (address known: adds the search-engine files)
  python3 build_site.py                                  (no address yet)"""
import hashlib, json, pathlib, shutil, sys, html, re
R=pathlib.Path(__file__).parent; O=R/'out'; URL=(sys.argv[1].rstrip('/')+'/') if len(sys.argv)>1 else ''
e=html.escape
DAY='2026-12-28'  # the day of the last change, for the search engines
VIDEO=(R/'trailer.mp4').exists()
WEAPONS=[('kestrel','Key Rifle'),('storm','Stormcaller'),('comet','Comet Tube'),('lobber','Gumball Gunner'),('longcast','Longcast'),('marble','Black Marble'),('barnstorm','Barnstorm'),('crescent','Crescent'),('glacier','Glacier'),('torch','Flame Machine'),('fireflies','Fireflies'),('gate','Gatekeeper')]
MAPS=['Center Ice','Lantern Pier','Four Corners','Fossil Hall','Old Rampart','Night Office','Tide Pool','Dune Fort','Last Train','Toy Attic','Midnight Square','Sandbar Beach','Sugar Street','Hollow Manor','Blossom Yard','Glass Garden','Neon Arcade','Ember Forge','Orbit Dock','Sunken Galleon','Rooftop Row']
EN=dict(lang='en',dir='ltr',file='index.html',other='ar.html',otherl='العربية',otherc='ar',
 title='Faceoff: free offline shooter game in one HTML file',
 desc='Faceoff is a free offline shooter game for PC, Android and iPad. 49 weapons, 26 arenas, bots and online rooms with friends, all in one small HTML file. Download it or play in your browser.',
 nav=[('#trailer','Trailer'),('#game','The game'),('#weapons','Weapons'),('#maps','Maps'),('#start','How to start'),('#faq','Questions')],
 h1='The offline shooter that fits in one file',
 sub='Pick a weapon, pick an arena and play. Faceoff needs no installer, no account and no internet. When a friend is around, open a room and face off online.',
 dl='Download Faceoff',play='Play in the browser',size='Free, {mb} MB, one HTML file',crew='Five Faceoff characters holding their weapons',
 trh='Forty seconds of Faceoff',trp='Every shot was made with the game itself. Turn the sound on.',trd='The 40-second trailer of Faceoff, a free offline shooter game: weapons, freezing and breaking opponents, triple jumps, 26 arenas, 29 modes, characters and skins, all recorded in the game.',
 gameh='Rounds are short. One more is always tempting.',gamep='You have 150 health, four weapon slots and ninety seconds. First team to five rounds wins.',
 shots=[('p_candy.jpg','Sugar Street, with the Key Rifle'),('p_year.jpg','Midnight Square, with the Ultranova wrap'),('p_beach.jpg','Sandbar Beach, with the Barnstorm'),('p_manor.jpg','Hollow Manor, where the lights are off')],
 prev='Previous picture',next='Next picture',
 facts=[('49','weapons'),('21','arenas'),('24','match types'),('8','bot levels')],
 modesh='Twenty-nine ways to play',modes=[('1v1 to 5v5','The classic. Knock out the other team, first to five rounds.'),('Free for All','Eight players, everyone alone. First to 200 points.'),('Golden Hat','Wear the hat and earn a point a second.'),('Hot Potato','Touch someone to pass it on before it goes off.'),('Lucky Dip','Everyone gets the same surprise weapons every 20 seconds.'),('Trade Day','A knockout swaps your weapons with theirs.'),('Hot Floor','Orange circles turn into fire. Keep moving.'),('Pea Soup','Fog so thick you see fifteen metres.'),('Gun Climb','Every knockout hands you the next weapon.'),('Moon Bounce','Very low gravity, very long jumps.'),('One Tap','Any hit is a knockout.'),('Swarm','4v4 with respawns, first to thirty.'),('Spotlight','Stand in the moving light for a point a second.'),('Coin Drop','Knocked out players drop coins. Pick them up for your team.'),('Freeze Tag','You freeze instead of falling. Stand next to a team mate to thaw them.'),('Low Battery','Your health runs down. Every hit charges it.'),('Bobble Heads','Enormous heads, easy to hit.'),('Blades Out','Only the melee weapon you brought.'),('Boom Room','Rockets, flares and frags that never run out.'),('Long Shot','Everyone gets the same sniper rifle.'),('Special Delivery','Stand under the drone and it carries your parcel.'),('Captains','Knock out the captain and the round is yours.'),('Supply Drop','Crates with heavy weapons come down on parachutes.'),('Trophy Heist','Take their trophy and bring it home.'),('Color Pads','Paint three pads in your color.'),('Ranked','Opens at level 50. Win to climb from Bronze to the top.')],
 weph='49 weapons, each with its own way to draw, reload and show off',wepp='Rifles, a bazooka, a bow that lets you jump twice, a katana that sends bullets back, sticky C4, a rifle that freezes people and a shield with 1000 health. Earn keys by winning, then change the look of every weapon.',
 mapsh='Twenty-one arenas, from a skating rink to a space dock',
 starth='Playing in under a minute',steps=[('Download','Press the button. You get one file called Faceoff.html.'),('Open it','On a computer, double-click it and choose Chrome. On Android, open it with Chrome from your downloads.'),('Face off','Choose a bot level from Noob to Ultra Insane and press Play. It keeps working with the internet off.')],
 ios='On iPhone and iPad, use “Play in the browser”. iOS does not run a downloaded HTML file as a game.',
 friend='Playing with a friend: one of you opens Online mode and creates a server, the other joins with the ID. You both need internet and the same version of the game.',
 needsh='Made for old machines too',needs=[('Windows','Windows 8 and newer, with Chrome 109 or newer'),('Android','Android 8 and newer, with Chrome'),('iPhone and iPad','Written for iOS 12 and newer, best on iOS 15 or newer')],needsp='The game lowers its own graphics on a slow phone. On a strong graphics card, try High, Ultra or RTX style in the settings.',
 faqh='Questions',faq=[('Is it free?','Yes. Every weapon can be earned by playing. The shop has a page for optional purchases, and nothing there is needed to win.'),('Does it work without internet?','Yes. After the download, bots, the shooting range, the shop and your progress all work offline. Only Online mode needs a connection.'),('Is Faceoff the best offline shooter game?','You decide. If you are looking for the best offline shooter game or the best HTML shooter game, Faceoff costs nothing to try and takes less than a minute to start.'),('What are the random boxes?','You open them with keys and tickets, which you earn in matches, in daily tasks and from the daily reward. The chances are printed on every box, and a skin box only gives skins for weapons you own.'),('Where is my progress kept?','In the browser on your own device. Clearing the browser data clears it too.')],
 endh='Your team is waiting',foot='Faceoff is an original game, with its own characters, weapons, arenas and music. It contains cartoon combat with toy-like characters and no blood. Built with three.js and PeerJS; some props from the Kenney Blaster Kit (CC0).',
 fail='The download did not start here. Open the site in your browser and try again.')
AR=dict(EN,lang='ar',dir='rtl',file='ar.html',other='index.html',otherl='English',otherc='en',
 title='Faceoff: لعبة شوتر مجانية بدون نت في ملف واحد',
 desc='حمّل Faceoff، لعبة شوتر مجانية تشتغل بدون نت على الكمبيوتر والأندرويد والآيباد. 49 سلاحًا و26 ساحة وبوتات، وأونلاين مع أصحابك، كلها في ملف HTML صغير.',
 nav=[('#trailer','التريلر'),('#game','اللعبة'),('#weapons','الأسلحة'),('#maps','الساحات'),('#start','كيف تبدأ'),('#faq','أسئلة')],
 h1='لعبة شوتر كاملة بدون نت، في ملف واحد',
 sub='اختر سلاحك وساحتك والعب. لا تثبيت ولا حساب ولا إنترنت. ولما يكون صاحبك موجودًا، افتح غرفة والعبا أونلاين.',
 dl='حمّل Faceoff',play='العب من المتصفح',size='مجانية، {mb} ميجابايت، ملف HTML واحد',crew='خمس شخصيات من Faceoff تحمل أسلحتها',
 trh='أربعون ثانية من Faceoff',trp='كل لقطة مصنوعة من اللعبة نفسها. شغّل الصوت.',trd='تريلر Faceoff في 40 ثانية، لعبة شوتر مجانية بدون نت: الأسلحة وتجميد الخصم وكسره والقفزة الثلاثية و26 ساحة و29 طورًا والشخصيات والسكنات، وكلها مصوّرة من اللعبة.',
 gameh='الجولة قصيرة، ودائمًا تقول: واحدة كمان',gamep='عندك 150 صحة وأربع خانات سلاح وتسعون ثانية. أول فريق يفوز بخمس جولات يكسب.',
 shots=[('p_candy.jpg','Sugar Street مع سكن Key Rifle'),('p_year.jpg','Midnight Square مع راب Ultranova'),('p_beach.jpg','Sandbar Beach مع Barnstorm'),('p_manor.jpg','Hollow Manor، والأنوار مطفأة')],
 prev='الصورة السابقة',next='الصورة التالية',
 facts=[('49','سلاحًا'),('21','ساحة'),('24','نوع مباراة'),('8','مستويات بوت')],
 modesh='تسع وعشرون طريقة للعب',modes=[('1v1 إلى 5v5','الطور الأساسي: اهزم الفريق الثاني، وأول من يصل خمس جولات يفوز.'),('Free for All','ثمانية لاعبين، كل واحد لنفسه. أول من يصل إلى 200 نقطة يفوز.'),('Golden Hat','البس القبعة الذهبية واكسب نقطة كل ثانية.'),('Hot Potato','المس لاعبًا لتعطيه البطاطس قبل ما تنفجر.'),('Lucky Dip','أسلحة مفاجئة للجميع كل 20 ثانية.'),('Trade Day','كل من تهزمه تتبادل معه الأسلحة.'),('Hot Floor','الدوائر البرتقالية تتحول إلى نار، لا تقف.'),('Pea Soup','ضباب كثيف، ترى خمسة عشر مترًا فقط.'),('Gun Climb','كل هزيمة تعطيك السلاح التالي.'),('Moon Bounce','جاذبية ضعيفة وقفزات طويلة.'),('One Tap','أي إصابة تكفي.'),('Swarm','4v4 مع رجوع مستمر، وأول من يصل ثلاثين.'),('Spotlight','قف داخل دائرة الضوء المتحركة واكسب نقطة كل ثانية.'),('Coin Drop','المهزوم تسقط منه عملات، اجمعها لفريقك.'),('Freeze Tag','تتجمد بدل ما تخرج، وقف بجانب زميلك حتى يذوب.'),('Low Battery','صحتك تنقص مثل البطارية، وكل إصابة تشحنها.'),('Bobble Heads','رؤوس ضخمة، إصابتها سهلة.'),('Blades Out','بالسلاح القريب اللي معك فقط.'),('Boom Room','صواريخ وقنابل لا تنتهي.'),('Long Shot','قناصة واحدة للجميع.'),('Special Delivery','قف تحت الدرون لتحرك طردك إلى الأمام.'),('Captains','اهزم الكابتن وتفوز بالجولة.'),('Supply Drop','صناديق أسلحة ثقيلة تنزل بالمظلات.'),('Trophy Heist','خذ كأسهم وارجع به إلى قاعدتك.'),('Color Pads','لوّن ثلاث منصات بلون فريقك.'),('Ranked','يفتح عند المستوى 50. افوز واطلع من Bronze للقمة.')],
 weph='49 سلاحًا، لكل واحد حركة سحب وتلقيم واستعراض خاصة به',wepp='بنادق وبازوكا وقوس يقفز بك مرتين وكاتانا ترد الرصاص وC4 لاصقة وبندقية تجمّد الخصم ودرع صحته 1000. اكسب المفاتيح بالفوز ثم غيّر شكل كل سلاح.',
 mapsh='إحدى وعشرون ساحة، من حلبة الجليد إلى محطة الفضاء',
 starth='تلعب خلال أقل من دقيقة',steps=[('حمّل','اضغط الزر، وينزل لك ملف واحد اسمه Faceoff.html.'),('افتحه','على الكمبيوتر اضغط عليه مرتين واختر Chrome. على الأندرويد افتحه بـChrome من التنزيلات.'),('العب','اختر مستوى البوت من Noob إلى Ultra Insane واضغط Play. تستمر اللعبة حتى والنت مقطوع.')],
 ios='على الآيفون والآيباد استعمل «العب من المتصفح»، لأن iOS لا يشغّل ملف HTML المحمّل كلعبة.',
 friend='للعب مع صاحبك: واحد يفتح Online mode وينشئ سيرفرًا، والثاني يدخل بالرقم ID. تحتاجان إلى إنترنت ونفس نسخة اللعبة.',
 needsh='تشتغل على الأجهزة القديمة أيضًا',needs=[('ويندوز','ويندوز 8 وأحدث، مع Chrome 109 أو أحدث'),('أندرويد','أندرويد 8 وأحدث، مع Chrome'),('آيفون وآيباد','مكتوبة لـiOS 12 وأحدث، والأفضل iOS 15 أو أحدث')],needsp='اللعبة تخفف الجرافيكس وحدها على التلفون البطيء. وعلى كرت شاشة قوي جرّب High أو Ultra أو RTX style من الإعدادات.',
 faqh='أسئلة',faq=[('هل هي مجانية؟','نعم. كل الأسلحة تقدر تكسبها باللعب. في المتجر صفحة مشتريات اختيارية، ولا تحتاج منها شيئًا لتفوز.'),('هل تشتغل بدون نت؟','نعم. بعد التحميل تعمل البوتات وساحة التدريب والمتجر وتقدمك بدون إنترنت. طور الأونلاين فقط يحتاج اتصالًا.'),('هل Faceoff أفضل لعبة شوتر بدون نت؟','أنت تحكم. إذا كنت تبحث عن أفضل لعبة شوتر أوفلاين، فتجربتها مجانية وتبدأ في أقل من دقيقة.'),('ما هي الصناديق العشوائية؟','تفتحها بمفاتيح وتذاكر تكسبها من المباريات والمهام والمكافأة اليومية، والنسب مكتوبة على كل صندوق، وصندوق السكنات يعطيك سكنات لأسلحتك فقط.'),('أين يُحفظ تقدمي؟','في المتصفح على جهازك. إذا مسحت بيانات المتصفح يُمسح معها.')],
 endh='فريقك ينتظرك',foot='Faceoff لعبة أصلية بشخصياتها وأسلحتها وساحاتها وموسيقاها. فيها قتال كرتوني بشخصيات تشبه الألعاب وبدون دم. بُنيت بـthree.js وPeerJS، وبعض القطع من Kenney Blaster Kit (رخصة CC0).',
 fail='لم يبدأ التحميل هنا. افتح الموقع في متصفحك وجرّب مرة ثانية.')
CSS='''@font-face{font-family:Barlow;font-weight:500;src:url(fonts/barlow-500.woff2) format("woff2");font-display:swap}
@font-face{font-family:Barlow;font-weight:700;src:url(fonts/barlow-700.woff2) format("woff2");font-display:swap}
@font-face{font-family:"Barlow Condensed";font-weight:800;font-style:italic;src:url(fonts/barlow-condensed-800i.woff2) format("woff2");font-display:swap}
:root{color-scheme:light;--ink:#1c1633;--paper:#fff6e6;--red:#ee4b36;--yel:#ffc928;--blue:#2447c9;--h:"Barlow Condensed",Impact,sans-serif}
*{box-sizing:border-box;min-width:0}html{scroll-behavior:smooth;scroll-padding-top:20px}
body{margin:0;background:var(--red);color:var(--ink);font:500 17px/1.55 Barlow,system-ui,sans-serif;overflow-x:hidden}
[lang=ar] body{--h:Changa,Tahoma,sans-serif;font-family:Changa,Tahoma,sans-serif}
h1,h2,h3{font-family:var(--h);font-style:italic;font-weight:800;line-height:1.05;margin:0;text-wrap:balance}[lang=ar] :is(h1,h2,h3,.btn,.logo,dt){font-style:normal;line-height:1.3}
h1{font-size:clamp(38px,5.4vw,68px)}h2{font-size:clamp(32px,4vw,50px);max-width:22em}h3{font-size:24px}p{margin:0;max-width:62ch}a{color:inherit}img{max-width:100%;height:auto;display:block}
.in{width:min(1240px,100% - 40px);margin-inline:auto}section,footer{padding-block:clamp(44px,6vw,84px)}
:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
header{padding-top:16px;color:#fff;overflow:hidden}nav{display:flex;align-items:center;gap:6px 22px;flex-wrap:wrap}nav a{text-decoration:none;font-weight:700;padding:10px 0}nav a:hover{text-decoration:underline;text-underline-offset:5px}
.logo{font:italic 800 36px/1 "Barlow Condensed",Impact,sans-serif;margin-inline-end:auto}.lang{border:2px solid #fff;border-radius:99px;padding:6px 16px!important}
.hero{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);align-items:center;gap:20px;padding-top:clamp(20px,3vw,40px)}.hero p{margin:18px 0 26px;font-size:19px}
.crew{position:relative;align-self:end}.crew::before{content:"";position:absolute;inset:auto -14% -34% -14%;height:62%;border-radius:50%;background:var(--yel)}.crew img{position:relative;width:100%}
.btns{display:flex;flex-wrap:wrap;gap:12px}.btn{font:italic 800 26px/1 var(--h);text-decoration:none;padding:17px 26px 19px;border-radius:12px;background:var(--yel);color:var(--ink);box-shadow:0 5px 0 var(--ink);border:0;cursor:pointer}.btn:hover{transform:translateY(2px);box-shadow:0 3px 0 var(--ink)}.btn.two{background:var(--ink);color:#fff;box-shadow:0 5px 0 #0c0918}
.hero small,.end small{display:block;margin-top:16px;font-size:16px;font-weight:700}.msg{min-height:1.5em;font-weight:700}
#trailer{background:var(--ink);color:#fff;padding-bottom:0}#trailer p{margin:12px 0 26px;color:#d9d3ea}#trailer video{display:block;width:100%;height:auto;aspect-ratio:16/9;background:#000;border-radius:14px}
#game{background:var(--ink);color:#fff}#game p{margin:12px 0 28px;color:#d9d3ea}
.reel{display:flex;gap:16px;overflow-x:auto;scroll-snap-type:x mandatory;padding-inline:max(20px,(100vw - 1240px)/2);scroll-padding-inline:max(20px,(100vw - 1240px)/2);scrollbar-width:none}.reel figure{flex:0 0 min(1000px,86vw);margin:0;scroll-snap-align:start}.reel img{width:100%;border-radius:14px;aspect-ratio:16/9;object-fit:cover}.reel figcaption{padding-top:10px;font-weight:700}
.arrows{display:flex;gap:10px;margin-top:18px}.arrows button{width:48px;height:48px;border-radius:12px;border:0;background:var(--yel);color:var(--ink);font:700 22px/1 Barlow,sans-serif;cursor:pointer}
.facts{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));margin-top:44px;border-top:2px solid #ffffff3a}.facts div{padding-top:18px;font-size:18px}.facts b{display:block;font:italic 800 clamp(52px,8vw,104px)/.9 "Barlow Condensed",Impact,sans-serif;color:var(--yel)}
#modes{background:var(--paper)}dl{margin:28px 0 0;columns:3;column-gap:40px}dl div{break-inside:avoid;padding:13px 0;border-top:2px solid var(--ink)}dt{font:italic 800 25px/1.1 var(--h)}dd{margin:3px 0 0}
#weapons{background:var(--yel)}#weapons p{margin-top:14px;font-size:18px}.guns{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:26px 22px;margin-top:34px}.guns figure{margin:0;text-align:center}.guns figcaption{font:italic 800 23px/1 "Barlow Condensed",Impact,sans-serif;margin-top:4px}
#maps{background:var(--blue);color:#fff}.mapg{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:14px;margin-top:30px}.mapg figure{margin:0;position:relative;grid-column:span 2;border-radius:14px;overflow:hidden}.mapg figure:nth-child(-n+2){grid-column:span 3}.mapg img{width:100%;height:100%!important;aspect-ratio:16/9;object-fit:cover}.mapg figcaption{position:absolute;inset:auto auto 0 0;background:var(--ink);padding:6px 16px 8px;border-start-end-radius:12px;font:italic 800 22px/1 "Barlow Condensed",Impact,sans-serif}.also{margin-top:22px;font-size:18px;max-width:none}
#start{background:var(--paper)}ol{list-style:none;margin:30px 0 26px;padding:0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:22px}ol li{background:var(--ink);color:#fff;border-radius:14px;padding:22px 24px 26px}ol h3{color:var(--yel);margin-bottom:8px;font-size:30px}#start p+p{margin-top:12px}
.needs{margin-top:44px;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:20px 48px}.needs ul{list-style:none;margin:0;padding:0}.needs li{border-top:2px solid var(--ink);padding:12px 0}.needs li b{display:block}.needs p{margin-top:14px}
#faq{background:#fff}details{border-top:2px solid var(--ink);max-width:880px}details:last-child{border-bottom:2px solid var(--ink)}summary{font-weight:700;font-size:20px;padding:15px 0;cursor:pointer}details p{padding-bottom:18px}#faq h2{margin-bottom:24px}
.end{background:var(--red);color:#fff;text-align:center}.end .btns{justify-content:center;margin-top:26px}.end h2{margin-inline:auto}footer{background:var(--ink);color:#d9d3ea;padding-block:34px;font-size:15px}footer p{max-width:90ch}
@media(max-width:900px){.hero{grid-template-columns:minmax(0,1fr)}.crew{margin-inline:-6%}dl{columns:2}.guns{grid-template-columns:repeat(2,minmax(0,1fr))}ol,.needs{grid-template-columns:minmax(0,1fr)}}
@media(max-width:560px){dl{columns:1}.facts{grid-template-columns:repeat(2,minmax(0,1fr));row-gap:14px}.mapg figure,.mapg figure:nth-child(-n+2){grid-column:1/-1}nav a:not(.logo):not(.lang){display:none}.btn{flex:1 1 100%;text-align:center}}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}.btn:hover{transform:none}}
'''
JS='''{const r=document.querySelector('.reel'),s=document.dir==='rtl'?-1:1,go=d=>r.scrollBy({left:d*s*r.firstElementChild.offsetWidth,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
document.getElementById('prev').onclick=()=>go(-1);document.getElementById('next').onclick=()=>go(1);r.onkeydown=e=>{if(e.key==='ArrowRight'){e.preventDefault();go(s)}if(e.key==='ArrowLeft'){e.preventDefault();go(-s)}}}
'''
# only for the preview on claude.ai, where a page may not start a download by itself
PRE='''{const m=document.querySelectorAll('.msg');for(const a of document.querySelectorAll('[download]'))a.addEventListener('click',async e=>{if(!window.claude)return;e.preventDefault();try{const d=await claude.use('downloads');if(!d)throw 0;const b=await(await fetch('Faceoff.html')).blob();await d.save({filename:'Faceoff.html',data:b})}catch(x){if(!x||x.code!=='declined')m.forEach(q=>q.textContent=q.dataset.t)}})}
'''
def page(L,mb,preview):
    x=lambda k:e(L[k]); alt=EN if L is AR else AR
    fig=lambda s,c,ex='':f'<figure><img src="img/{s}" alt="{e(c)}" width="1600" height="900" loading="lazy" decoding="async"><figcaption>{e(c)}</figcaption></figure>'
    ld=[{'@context':'https://schema.org','@type':'VideoGame','name':'Faceoff','description':L['desc'],'genre':['First-person shooter','Arena shooter'],'gamePlatform':['Web browser','Windows','Android','iOS'],'applicationCategory':'Game','operatingSystem':'Windows 8+, Android 8+, iOS 12+','playMode':['SinglePlayer','MultiPlayer'],'inLanguage':'en','isAccessibleForFree':True,'offers':{'@type':'Offer','price':'0','priceCurrency':'USD'},**({'url':URL+L['file'].replace('index.html',''),'image':URL+'img/og.jpg'} if URL else {})}]
    if URL and VIDEO: ld.append({'@context':'https://schema.org','@type':'VideoObject','name':L['trh'],'description':L['trd'],'thumbnailUrl':[URL+'img/trailer.jpg'],'uploadDate':DAY+'T12:00:00+00:00','duration':'PT40S','contentUrl':URL+'trailer.mp4','width':1280,'height':720})
    ld=json.dumps(ld,ensure_ascii=False).replace('<','\\u003c')
    u=lambda f:URL+f.replace('index.html','')
    seo=(f'<link rel="canonical" href="{u(L["file"])}">\n<link rel="alternate" hreflang="en" href="{u("index.html")}">\n<link rel="alternate" hreflang="ar" href="{u("ar.html")}">\n<meta property="og:url" content="{u(L["file"])}">\n<meta property="og:image" content="{URL}img/og.jpg">\n<meta property="og:image:width" content="1200">\n<meta property="og:image:height" content="630">\n' if URL else '')
    btns=f'<div class="btns"><a class="btn" href="Faceoff.html" download>{x("dl")}</a><a class="btn two" href="Faceoff.html">{x("play")}</a></div><small>{e(L["size"].format(mb=mb))}</small>'+(f'<div class="msg" role="status" data-t="{x("fail")}"></div>' if preview else '')
    arf='<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Changa:wght@500;700;800&display=swap">\n' if L is AR else ''
    names=[('hero.jpg','Midnight Square'),('manor.jpg','Hollow Manor'),('beach.jpg','Sandbar Beach'),('candy.jpg','Sugar Street'),('blossom.jpg','Blossom Yard')]
    rest=[m for m in MAPS if m not in [n for _,n in names]]
    return f'''<!DOCTYPE html>
<html lang="{L['lang']}" dir="{L['dir']}"><head><meta charset="utf-8"><title>{x('title')}</title>
<meta name="description" content="{x('desc')}">
{'<meta name="claude:search" content="The download website for Faceoff, an original offline first-person arena shooter in one HTML file. It shows real pictures of the game, its weapons, modes and arenas, explains how to start, and has buttons to download the game or play it in the browser. Red, yellow and dark purple poster look, in English and Arabic.">' if preview else ''}
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#ee4b36">
<meta property="og:type" content="website"><meta property="og:site_name" content="Faceoff"><meta property="og:title" content="{x('title')}"><meta property="og:description" content="{x('desc')}"><meta name="twitter:card" content="summary_large_image">
{seo}<link rel="icon" href="img/icon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="img/icon-180.png">
{arf}<link rel="stylesheet" href="site.css"><script type="application/ld+json">{ld}</script></head><body>
<header><div class="in"><nav><a class="logo" href="#top" id="top">Faceoff</a>{''.join(f'<a href="{h}">{e(t)}</a>' for h,t in L['nav'])}<a class="lang" href="{L['other']}" lang="{L['otherc']}" hreflang="{L['otherc']}">{L['otherl']}</a></nav>
<div class="hero"><div><h1>{x('h1')}</h1><p>{x('sub')}</p>{btns}</div><div class="crew"><img src="img/crew.webp" alt="{x('crew')}" width="1440" height="900" fetchpriority="high"></div></div></div></header>
<main>{f'<section id="trailer"><div class="in"><h2>{x("trh")}</h2><p>{x("trp")}</p><video controls playsinline preload="none" width="1280" height="720" poster="img/trailer.jpg" aria-label="{x("trd")}"><source src="trailer.mp4" type="video/mp4"></video></div></section>' if VIDEO else ''}<section id="game"><div class="in"><h2>{x('gameh')}</h2><p>{x('gamep')}</p></div><div class="reel" tabindex="0" role="region" aria-label="{e(L['nav'][1][1])}">{''.join(fig(s,c) for s,c in L['shots'])}</div>
<div class="in"><div class="arrows"><button id="prev" aria-label="{x('prev')}">{'→' if L is AR else '←'}</button><button id="next" aria-label="{x('next')}">{'←' if L is AR else '→'}</button></div><div class="facts">{''.join(f'<div><b>{a}</b>{e(b)}</div>' for a,b in L['facts'])}</div></div></section>
<section id="modes"><div class="in"><h2>{x('modesh')}</h2><dl>{''.join(f'<div><dt>{e(a)}</dt><dd>{e(b)}</dd></div>' for a,b in L['modes'])}</dl></div></section>
<section id="weapons"><div class="in"><h2>{x('weph')}</h2><p>{x('wepp')}</p><div class="guns">{''.join(f'<figure><img src="img/w_{i}.webp" alt="{n}" width="560" height="280" loading="lazy"><figcaption>{n}</figcaption></figure>' for i,n in WEAPONS)}</div></div></section>
<section id="maps"><div class="in"><h2>{x('mapsh')}</h2><div class="mapg">{''.join(fig(s,c) for s,c in names)}</div><p class="also" dir="ltr">{', '.join(rest[:-1])} and {rest[-1]}.</p></div></section>
<section id="start"><div class="in"><h2>{x('starth')}</h2><ol>{''.join(f'<li><h3>{e(a)}</h3>{e(b)}</li>' for a,b in L['steps'])}</ol><p>{x('ios')}</p><p>{x('friend')}</p><div class="needs"><div><h2>{x('needsh')}</h2><p>{x('needsp')}</p></div><ul>{''.join(f'<li><b>{e(a)}</b>{e(b)}</li>' for a,b in L['needs'])}</ul></div></div></section>
<section id="faq"><div class="in"><h2>{x('faqh')}</h2>{''.join(f'<details{" open" if i==0 else ""}><summary>{e(a)}</summary><p>{e(b)}</p></details>' for i,(a,b) in enumerate(L['faq']))}</div></section>
<section class="end"><div class="in"><h2>{x('endh')}</h2>{btns}</div></section></main>
<footer><div class="in"><p>{x('foot')}</p></div></footer>
<script>{JS}{PRE if preview else ''}</script></body></html>'''
def build(out,preview):
    if out.exists(): shutil.rmtree(out)
    shutil.copytree(R/'img',out/'img'); shutil.copytree(R/'fonts',out/'fonts'); shutil.copy(R.parent/'faceoff/Faceoff.html',out/'Faceoff.html')
    if VIDEO: shutil.copy(R/'trailer.mp4',out/'trailer.mp4')
    mb='%.1f'%((out/'Faceoff.html').stat().st_size/1e6); (out/'site.css').write_text(CSS,encoding='utf-8')
    for L in(EN,AR): (out/L['file']).write_text(page(L,mb,preview),encoding='utf-8')
    if not preview:
        (out/'robots.txt').write_text('User-agent: *\nAllow: /\n'+(f'Sitemap: {URL}sitemap.xml\n' if URL else ''))
        if URL: (out/'sitemap.xml').write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">\n'+''.join(f'<url><loc>{URL}{f}</loc><lastmod>{DAY}</lastmod>'+(f'<video:video><video:thumbnail_loc>{URL}img/trailer.jpg</video:thumbnail_loc><video:title>{e(L["trh"])}</video:title><video:description>{e(L["trd"])}</video:description><video:content_loc>{URL}trailer.mp4</video:content_loc><video:duration>40</video:duration></video:video>' if VIDEO else '')+'</url>\n' for f,L in(('',EN),('ar.html',AR)))+'</urlset>\n')
build(O,False); V=re.search(r"\bVERSION=[\"'`]([^\"'`]+)",(O/'Faceoff.html').read_text(encoding='utf-8')); assert V; B=(O/'Faceoff.html').read_bytes(); (O/'version.json').write_text(json.dumps({'version':V[1],'text':'No more glowing squares while you shoot, and repaired buttons and charm pictures. With everything from Fixes & odds: five new maps, five new modes, the Pixel Bundle V2, a laurel skin for every weapon, glass and plastic wraps, a prize wheel with new chances, your own crosshair, donations and ping online, and many fixes. Read everything under New update catalog.','size':len(B),'sha256':hashlib.sha256(B).hexdigest()})+'\n'); build(R/'preview',True); print('ok',URL or '(no address yet)')
