# Design: Compass Qimen Divination

## Modules

```
src/
  qimen/
    data.js      constants, 24 slips, slip luck, English slip titles, stars, deities, gate -> effect class map
    engine.js    deterministic chart + `analysis` record of every step
    cipher.js    seal verse, cipher code (QM2), decoding legends, AI prompt (en / zh)
    labels.js    display labels for gates, stars, deities, grades, directions (en / zh)
    qimen.test.js
  components/
    Board.jsx  CompassDial.jsx  Gauge.jsx  Steps.jsx  PoemCard.jsx
    SlipTube.jsx  Analysis.jsx
  i18n.jsx     dictionaries and LangProvider (default English, remembered)
  share.js     share link (URL hash) and slip PNG (Canvas)
  App.jsx      setup -> casting -> plate (analysis) -> poem
```

## Engine
1. Local time is read from `tzOffsetMin` (casting timezone), not from the viewer's machine.
2. Day stem/branch: anchor 2000-01-07 (Jia-Zi day), difference mod 10 and mod 12.
3. Hour branch: `(hour + 1) % 24 / 2`.
4. Geo bands: latitude 15 degrees each (0-11), longitude 45 degrees each (0-7).
5. Question hash: `qHash = FNV-1a(trimmed question)`.
6. Seed: FNV-1a over `timestamp : day branch : hour : latBand : lonBand : facing : qHash`.
7. Gate: base gate from the day branch, rotated by `hour + minute + second + 2*lonBand + latBand + seed%3`, then offset by `facingGateIndex % 3`.
8. Star (nine stars 蓬任沖輔英芮柱心禽): index `(dayBranch + hour + gateIndex) % 9`. Trend modifier: 任 輔 心 禽 +1, 沖 英 柱 0, 蓬 芮 -1.
9. Deity (eight deities 值符 螣蛇 太陰 六合 白虎 玄武 九地 九天): index `(hour + lonBand + latBand + gateIndex) % 8`. Suspicion modifier: 螣蛇 玄武 白虎 +1, 值符 六合 -1, others 0.
10. Trend = gate luck (Open/Life 8, Rest 7, Scenery 6, Block 4, Harm/Fright 3, Death 2) + residue (-2..+2) + 1 if the gate equals the facing gate + star modifier. Clamped to 1-9.
11. Suspicion = 2 + independent residue (0-3), +2 if trend >= 8, +1 if trend >= 6, +1 for Block/Fright/Harm, + deity modifier. Clamped to 1-9.
12. Grade from trend: 9 上上, 7-8 上吉, 5-6 中吉, 3-4 中平, 1-2 待觀 (doubtful).
13. Slip: among slips whose `doorList` contains the gate, keep those with `|SLIP_LUCK - trend| <= 2` (the nearest ones if none), then pick by `seed2 % count`.
14. No `Math.random`. Same input, same output on every device.

`analysis` holds: `time`, `place`, `facing`, `question {text, hash}`, `gate {baseDoor, rotateParts, rotate, facingOffset, index}`, `star`, `deity`, `trend {base, residue, facingBonus, starMod, raw, value}`, `suspicion {base, residue, trendBonus, doorBonus, deityMod, raw, value}`, `slip {gatePool, near, residue, index}`.

## Chart layout
North up, south down. Fixed palaces: Qian-Open (NW), Kan-Rest (N), Gen-Life (NE), Zhen-Harm (E), Xun-Block (SE), Li-Scenery (S), Kun-Death (SW), Dui-Fright (W), centre shows the fallen gate. This matches the engine's "facing -> gate" table.

## Cipher
- Seal (Chinese, archaic): hour image, stem palace, old gate name, Luoshu star for trend, suspicion digit, bands and facing.
- Code (QM2): `QM2-H:巳-M:47-LON:6-LAT:7-DIR:南-GATE:休-STAR:任-DEITY:符-TR:8-SU:5-NO:05`.
- The copied prompt carries a decoding table (including STAR and DEITY), so any AI can read it without this app.

## Casting ceremony
The result is computed at the click (timestamp fixed). A slip tube shakes while the four inputs are read out one by one; lights circle the chart twice, slow down with a cubic ease and stop on the fallen gate. The result view then lists the derived rows with a staggered reveal. A Skip button jumps to the result. Under `prefers-reduced-motion` the final state shows at once.

## Sharing
- Link: `#t=<unix s>&la=&lo=&a=<angle>&z=<tz offset>&q=<question>`. Opening it rebuilds the same chart. Input is validated; bad links are ignored.
- PNG: 760x1060 canvas drawn in the browser with a seeded paper texture, verse, seal, cipher code, grade and numbers.

## Visual design
Lacquer red-brown temple room, vermilion and gold trim, swaying lanterns, a faint incense glow, a slowly turning bagua ring, brass compass, cinnabar seal buttons, wooden copy button, calligraphy title (Ma Shan Zheng) and Noto Serif TC. Eight gate effects are pure CSS (box-shadow, pseudo-elements, keyframes).

## Honest scope
The chart is a simplified Qimen Dunjia built for entertainment. It uses eight gates, nine stars and eight deities by simple index rules. It does not compute the full heaven, earth and human plates.
