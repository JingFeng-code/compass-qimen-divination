# Compass Qimen Divination · 方位經緯奇門占卜

A temple fortune-slip draw with a fortune-teller's reading room, set in a **haunted temple at night**: layers of incense smoke and ground mist drift, pale spirit lights float by, teal ghost-fire burns in the lanterns, yellow Taoist talismans hang and sway, and the ghost fire marks doubt, the void palaces and the Death and Fright Gates. Eerie, never gory. Give it **a time, a place, a facing direction and a question**. It casts a simplified Qimen Dunjia ("Strange Gates") chart, shows you step by step how each input shaped the chart, lands on one of the Eight Gates, and draws one of 24 story-based slips written in archaic Chinese verse with a hidden cipher. Results range from great fortune to doubtful.

The app never explains the slip. It hands you a ready-made prompt, and **any AI** (ChatGPT, Claude, Gemini, a local model) can decode the cipher and read it for you.

100% frontend. Vite + React + Tailwind CSS. No backend, no built-in LLM, no network calls for logic.

> Entertainment only. This is an experimental cultural divination, not a prediction. It is not medical, legal or investment advice. The chart is a **simplified** Qimen Dunjia, not a full professional chart.

![Setup screen: time, place, facing compass and question](docs/screenshots/01-setup.jpg)

![Reading panel with the eight-facings ring and the You and Matter marks](docs/screenshots/02-reading.jpg)

![Final fortune slip card after a holy jiaobei throw](docs/screenshots/03-slip.jpg)

## Try it

```bash
npm install
npm run dev      # http://localhost:5173
npm run test     # 31 unit tests
npm run build    # static site in dist/
```

Live demo: [jingfeng-code.github.io/compass-qimen-divination](https://jingfeng-code.github.io/compass-qimen-divination/)

## How it works

1. **Heaven (time):** the exact second you shake the tube. Day stem/branch, hour branch and minute all change the chart.
2. **Earth (place):** latitude and longitude, by GPS or by hand, become a coarse region band.
3. **Facing:** click a direction, drag the compass, use the slider or the phone compass.
4. **Humanity (question):** your question is part of the hash.
5. The engine (`src/qimen/engine.js`) is **deterministic**: the same inputs give the same slip on every device. There is no `Math.random`.
6. It outputs a fallen gate, a nine-star and an eight-deity on that palace, a **trend** (1-9), a **suspicion** (1-9) and a grade (上上 to 待觀), and picks one slip from those under that gate whose own luck is close to the trend.
7. The **Reading** panel shows every step with the real numbers: day stem-branch and hour branch, place bands, facing, question hash, gate rotation, star and deity, the trend and suspicion sums, and why this slip.

### Eight facings, you and the matter, moon blocks
- **Eight facings:** the reading re-runs the same cast (same time, place, question) through the real engine for N, NE, E, SE, S, SW, W, NW and shows gate, grade and trend for each. Tap one to preview it. Change the facing and the chart changes.
- **You and the matter:** the 3x3 chart marks the palace of "you" (day stem) and of "the matter" (hour stem), and the void palaces (xun kong) of the hour. A row in the reading gives their five-element relation in plain words. It is display-only and does not change trend, suspicion or the cipher. The rules are simplified and written in `design.md`.
- **Jiaobei:** after the slip falls, throw two moon blocks to ask if the slip is for you. One round and one flat is a holy throw and the slip is yours. Otherwise ask again for a new slip, up to 3 throws. Throws come from the cast hash and the throw number, so the same link gives the same sequence. The share link carries the throw count (`j`), and the PNG, prompt and cipher use the final slip.

### Big direction and a small doubt
The overall trend follows the gate, the star and the slip. Like a real temple slip, each one also keeps a small doubt: a visitor whose intent is unclear, a promise not yet kept, a rescue worth a second look. Good slips are allowed to be good, and doubtful ones are allowed to be doubtful.

### The cipher
Each slip carries a seal verse and a code:

```
QM2-H:巳-M:47-LON:6-LAT:7-DIR:南-GATE:休-STAR:任-DEITY:符-TR:8-SU:5-NO:05
```

Hour, minute, longitude band, latitude band, facing, gate, star, deity, trend, suspicion, slip number. The copied prompt includes a decoding table, so an AI needs nothing else.

### One-click AI prompt
The copy button gives: decoding table + slip story and verse + seal + code + your question + three tasks (overall fortune, points of suspicion, advice).

## Features

- 24 slips, every one of the eight gates has at least 2 different stories
- Eight Gates chart (3x3): every gate has its own talisman and effect (gold rays for Open, water rings for Rest, rising leaves for Life, a red crack for Harm, iron chains for Block, flame and sparks for Scenery, a violet lightning flash for Fright, blue ghost fire for Death)
- Interactive compass (click, drag, slider, phone compass)
- Night-temple atmosphere: three layers of incense smoke, low ground mist, a teal edge vignette, floating spirit lights (hitodama), teal ghost-fire lanterns with a halo (two more at the sides on desktop), ghost fire on the Death and Fright Gates, spirit lights on void palaces, and a ghost-blue glow on the doubt gauge when doubt is 7 or more. Visual only, no sound, no gore
- Talismans (fu): yellow paper strips with cinnabar glyphs (such as 敕令, 鎮, 雷, 急急如律令) sway at the header, each lit gate carries its own coloured talisman, a pale grey-blue dusty 空 tag marks void palaces, the Death Gate's torn strip burns blue, the slip carries a red 敕令 seal, and a bagua ring sits behind the jiaobei. **The talismans are decorative design elements inspired by Taiwanese temple culture. They are not working charms and have no effect on the reading.**
- Temple look: lacquer and gold, lanterns, a bamboo slip tube that shakes while your inputs are read out
- Visible reading of the chart, nine-segment gauges, aged-paper slip card
- English / Chinese toggle (top right). Verses stay Chinese. Each slip has an English title
- Save the slip as a PNG, copy a link that reproduces the same slip anywhere
- Reduced-motion support, 390px mobile layout

## Built with Kiro

The `.kiro/` folder is part of the product:

- `specs/compass-qimen-divination/` requirements, design and tasks, updated every iteration
- `steering/` product rules, tech rules, and file-matched UI effect rules
- `hooks/` run tests when the engine changes, keep English and Chinese strings in step, check slip quality

See `docs/SUBMISSION.md` for the full write-up.

## Project layout

```
src/qimen/     data, engine, cipher, labels, tests
src/components Board, CompassDial, Gauge, Steps, PoemCard
src/i18n.jsx   English / Chinese strings
src/share.js   share link and PNG export
```

## License

MIT. See `LICENSE`.

---

**中文簡介：** 輸入時間、經緯度、面朝方位與所問之事，搖籤筒起一局簡化奇門遁甲，並逐步顯示每項輸入如何影響盤面（九星、八神、大勢、猜忌、為何抽到這支籤），落入八門之一，抽出 24 支故事籤中的一支，吉凶有高有低。籤詩帶有暗號，介面不說破，一鍵複製「籤詩＋暗號＋解籤提示詞」，交給任何 AI 解讀。純前端，無後端，無內建 LLM。右上角可切換 EN / 中。僅供娛樂，非醫療、法律或投資建議。

Fonts: Noto Serif TC and Ma Shan Zheng, SIL Open Font License 1.1, bundled via [Fontsource](https://fontsource.org) and subset to the characters this app uses (
pm run fonts rebuilds the subset).
