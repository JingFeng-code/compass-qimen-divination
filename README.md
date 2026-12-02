# Compass Qimen Divination · 方位經緯奇門占卜

A haunted-temple fortune-slip generator. Give it **a time, a place, a facing direction and a question**. It casts a simplified Qimen Dunjia ("Strange Gates") chart, lands on one of the Eight Gates, and draws one of 24 story-based slips written in archaic Chinese verse with a hidden cipher.

The app never explains the slip. It hands you a ready-made prompt, and **any AI** (ChatGPT, Claude, Gemini, a local model) can decode the cipher and read it for you.

100% frontend. Vite + React + Tailwind CSS. No backend, no built-in LLM, no network calls for logic.

> Entertainment only. This is an experimental cultural divination, not a prediction. It is not medical, legal or investment advice. The chart is a **simplified** Qimen Dunjia, not a full professional chart.

## Try it

```bash
npm install
npm run dev      # http://localhost:5173
npm run test     # 15 unit tests
npm run build    # static site in dist/
```

Live demo: [jingfeng-code.github.io/compass-qimen-divination](https://jingfeng-code.github.io/compass-qimen-divination/)

## How it works

1. **Heaven (time):** the exact second you press Cast. Day stem/branch, hour branch and minute all change the chart.
2. **Earth (place):** latitude and longitude, by GPS or by hand, become a coarse region band.
3. **Facing:** click a direction, drag the compass, use the slider or the phone compass.
4. **Humanity (question):** your question is part of the hash.
5. The engine (`src/qimen/engine.js`) is **deterministic**: the same inputs give the same slip on every device. There is no `Math.random`.
6. It outputs a fallen gate, a **trend** (1-9) and a **suspicion** (1-9), and picks one slip from those that appear under that gate.

### Big direction right, small direction suspicious
The overall trend follows the gate. But every slip also holds a doubtful detail: a visitor whose intent is unclear, a promise that is still empty, a rescue that might be bait. It is never plain good news.

### The cipher
Each slip carries a seal verse and a code:

```
QM1-H:巳-M:47-LON:6-LAT:7-DIR:南-GATE:休-TR:8-SU:5-NO:05
```

Hour, minute, longitude band, latitude band, facing, gate, trend, suspicion, slip number. The copied prompt includes a decoding table, so an AI needs nothing else.

### One-click AI prompt
The copy button gives: decoding table + slip story and verse + seal + code + your question + three tasks (overall fortune, points of suspicion, advice).

## Features

- 24 slips, every one of the eight gates has at least 2 different stories
- Eight Gates chart (3x3) with a distinct colour and motion for each gate
- Interactive compass (click, drag, slider, phone compass)
- Casting ceremony, nine-segment gauges, aged-paper slip card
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

**中文簡介：** 輸入時間、經緯度、面朝方位與所問之事，起一局簡化奇門遁甲，落入八門之一，抽出 24 支故事籤中的一支。籤詩帶有暗號，介面不說破，一鍵複製「籤詩＋暗號＋解籤提示詞」，交給任何 AI 解讀。純前端，無後端，無內建 LLM。右上角可切換 EN / 中。僅供娛樂，非醫療、法律或投資建議。
