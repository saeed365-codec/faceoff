# Faceoff: a free offline shooter game in one HTML file

Faceoff is a first-person arena shooter that runs in Chrome. Download one small file and play against bots with the internet off, or open a room and face your friends online. No installer, no account.

[![Watch the 40-second Faceoff trailer](docs/img/readme-trailer.webp)](docs/trailer.mp4)

**[Play in the browser](https://saeed365-codec.github.io/faceoff/Faceoff.html)** · **[Website](https://saeed365-codec.github.io/faceoff/)**

Trailer, 40 seconds with sound: **[wide 16:9](https://github.com/saeed365-codec/faceoff/raw/main/trailer/Faceoff-trailer-16x9.mp4)**, **[upright 9:16](https://github.com/saeed365-codec/faceoff/raw/main/trailer/Faceoff-trailer-9x16.mp4)** · **[Download the game (zip)](https://github.com/saeed365-codec/faceoff/raw/main/game/Faceoff.zip)** · [العربية](#faceoff-لعبة-شوتر-مجانية-بدون-نت)

## How to play

1. **[Download Faceoff.zip](https://github.com/saeed365-codec/faceoff/raw/main/game/Faceoff.zip)** and take `Faceoff.html` out of it. Or open [game/Faceoff.html](game/Faceoff.html) and press the **Download raw file** arrow on the right, above the code.
2. Open `Faceoff.html` with Chrome. On a computer, double-click it. On Android, open it from your downloads.
3. Pick a bot level, from Noob to Ultra Insane, and press Play.

The game looks here for new versions when you are online. Open Updates in the game to get them, with no second download.

| | Computer | Phone and tablet |
|---|---|---|
| Move | W A S D | Left stick |
| Look and shoot | Mouse, left button | Drag, fire button |
| Aim, reload, jump | Right button, R, Space | Buttons on the screen |

## What is in it

- **49 weapons**: rifles, shotguns, a bazooka, a flame thrower, a bow that lets you jump again, a katana that sends bullets back, and a rifle that freezes people so you can break the ice.
- **26 arenas**: a skating rink, a candy street, a haunted manor, a jungle temple, the face of a giant clock, a sunken ship.
- **29 modes**: 1v1 to 5v5, Free for All, Golden Hat, Hot Floor, Trophy Heist, Supply Drop and more.
- **309 weapon skins, 16 characters and 36 emotes**, plus wraps, charms and finishers. You win the keys and tickets for them by playing.
- **Online rooms** with a short ID, for friends who have the same version. A friend next to you can also join without the internet, over a hotspot.
- **Old machines too**: Windows 8, Android 8 and newer. Strong graphics cards can use the High, Ultra and RTX style settings.

| | |
|---|---|
| ![Sugar Street, an arena made of candy](docs/img/p_candy.jpg) | ![Midnight Square on New Year's Eve](docs/img/p_year.jpg) |
| ![Sandbar Beach](docs/img/p_beach.jpg) | ![Hollow Manor at night](docs/img/p_manor.jpg) |

---

<div dir="rtl">

## Faceoff: لعبة شوتر مجانية بدون نت

Faceoff لعبة شوتر من منظور الشخص الأول تشتغل على Chrome. حمّل ملفًا واحدًا صغيرًا والعب ضد البوتات والنت مقطوع، أو افتح غرفة وواجه أصحابك أونلاين. لا تثبيت ولا حساب.

**[العب من المتصفح](https://saeed365-codec.github.io/faceoff/Faceoff.html)** · **[الموقع بالعربي](https://saeed365-codec.github.io/faceoff/ar.html)**

### كيف تلعب

1. **[حمّل Faceoff.zip](https://github.com/saeed365-codec/faceoff/raw/main/game/Faceoff.zip)** وأخرج منه `Faceoff.html`. أو افتح [game/Faceoff.html](game/Faceoff.html) واضغط سهم **Download raw file** فوق الكود.
2. افتح `Faceoff.html` بـChrome. على الكمبيوتر اضغط عليه مرتين، وعلى الأندرويد افتحه من التنزيلات.
3. اختر مستوى البوت من Noob إلى Ultra Insane واضغط Play.

### ماذا فيها

- **49 سلاحًا**، منها بازوكا وقاذف لهب وكاتانا ترد الرصاص وبندقية تجمّد الخصم حتى تكسر عنه الثلج.
- **26 ساحة** و**29 طورًا** من 1v1 إلى 5v5 وFree for All وGolden Hat وHot Floor.
- **309 سكنات للأسلحة و16 شخصية و36 رقصة**، تكسب مفاتيحها وتذاكرها باللعب.
- **غرف أونلاين** برقم قصير مع أصحابك.
- تشتغل على الأجهزة القديمة أيضًا: ويندوز 8 وأندرويد 8 وأحدث.

</div>

---

## For developers

- `game/src/` is the source, plain JavaScript. Run `cd game/tools && npm install && cd .. && python3 build.py` to join it into one offline file.
- `docs/` is the website, with the game to download or play.
- `site/build_site.py` writes the website: `python3 site/build_site.py https://your-address`.

Faceoff is an original game, with its own characters, weapons, arenas and music. It contains cartoon combat with toy-like characters and no blood. Built with [three.js](https://threejs.org) (MIT) and [PeerJS](https://peerjs.com) (MIT). Some props come from the Kenney Blaster Kit (CC0). Fonts: Barlow and Barlow Condensed (OFL).
