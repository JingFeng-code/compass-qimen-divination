# Design: Compass Qimen Divination

## Modules

```
src/
  qimen/
    data.js      constants, 24 slips, English slip titles, gate -> effect class map
    engine.js    deterministic chart: day stem/branch, hour, geo bands, gate, trend, suspicion, slip pick
    cipher.js    seal verse, cipher code, decoding legends, AI prompt (en / zh)
    labels.js    display labels for gates, directions, qualities (en / zh)
    qimen.test.js  15 tests
  components/
    Board.jsx  CompassDial.jsx  Gauge.jsx  Steps.jsx  PoemCard.jsx
  i18n.jsx     dictionaries and LangProvider (default English, remembered)
  share.js     share link (URL hash) and slip PNG (Canvas)
  App.jsx      setup -> casting -> plate -> poem
```

## Engine
1. Local time is read from `tzOffsetMin` (casting timezone), not from the viewer's machine.
2. Day stem/branch: anchor 2000-01-07 (Jia-Zi day), difference mod 10 and mod 12.
3. Hour branch: `(hour + 1) % 24 / 2`.
4. Geo bands: latitude 15 degrees each (0-11), longitude 45 degrees each (0-7).
5. Seed: FNV-1a over `timestamp : day branch : hour : latBand : lonBand : facing : question`.
6. Gate: base gate from the day branch, rotated by hour + minute + second + geo bands + seed, then offset by the facing gate.
7. Trend = gate luck (Open/Life 8, Rest 7, Scenery 6, Block 4, Harm/Fright 3, Death 2) + residue (-2..+2) + 1 if the gate equals the facing gate. Clamped to 1-9.
8. Suspicion = 2 + independent residue (0-3), +2 if trend >= 8, +1 if trend >= 6, +1 for Block/Fright/Harm. Clamped to 1-9.
9. Slip = pick among slips whose `doorList` contains the gate, by a second hash residue.
10. No `Math.random`. Same input, same output on every device.

## Chart layout
North up, south down. Fixed palaces: Qian-Open (NW), Kan-Rest (N), Gen-Life (NE), Zhen-Harm (E), Xun-Block (SE), Li-Scenery (S), Kun-Death (SW), Dui-Fright (W), centre shows the fallen gate. This matches the engine's "facing -> gate" table.

## Cipher
- Seal (Chinese, archaic): hour image, stem palace, old gate name, Luoshu star for trend, suspicion digit, bands and facing.
- Code: `QM1-H:巳-M:47-LON:6-LAT:7-DIR:南-GATE:休-TR:8-SU:5-NO:05`.
- The copied prompt carries a decoding table, so any AI can read it without this app.

## Casting ceremony
The result is computed at the click (timestamp fixed). Then lights circle the chart twice, slow down with a cubic ease and stop on the fallen gate. Skipped under `prefers-reduced-motion`.

## Sharing
- Link: `#t=<unix s>&la=&lo=&a=<angle>&z=<tz offset>&q=<question>`. Opening it rebuilds the same chart. Input is validated; bad links are ignored.
- PNG: 760x1060 canvas drawn in the browser with a seeded paper texture, verse, seal, cipher code and numbers.

## Visual design
Dark brown temple background with a slowly turning bagua ring, brass compass, cinnabar seal buttons, wooden copy button, calligraphy title (Ma Shan Zheng) and Noto Serif TC. Eight gate effects are pure CSS (box-shadow, pseudo-elements, keyframes).

## Honest scope
The chart is a simplified Qimen Dunjia built for entertainment. It does not compute the full nine-star, eight-deity and heaven-earth plates.
