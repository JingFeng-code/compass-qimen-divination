---
inclusion: always
---

# Tech rules

## Stack and commands
- Vite 5, React 18, Tailwind CSS 4 (`@tailwindcss/vite`), Vitest 2.
- `npm run dev`, `npm run build`, `npm run test`. Run `npm run test` and `npm run build` before declaring any change done.

## Engine rules (`src/qimen/`)
- The engine is deterministic. Never use `Math.random` or the machine clock inside `castQimen`. Every input comes in through arguments, including `tzOffsetMin`.
- Time is read through `tzOffsetMin`, never through the viewer's timezone, so a shared link opens to the same slip anywhere.
- Trend and suspicion are layered from independent hash residues. They must stay within 1-9 and must not collapse to 9/9.
- `castQimen` returns an `analysis` object that records every intermediate value (base gate, rotation parts, star, deity, trend and suspicion terms, slip pool). The UI renders from it. Never recompute or fake these in components.
- Facing comparison calls `castQimen` once per facing (`compareFacings`); never a hand-made table. `analysis.you` carries the stems, palaces, relation and void palaces; components only read it.
- Jiaobei lives in `src/qimen/jiaobei.js`: results come from `fnv1a(seed:jiaobei:k)`, never `Math.random`. The share link carries `j` (throw count). Tests cover determinism, the 3-throw cap and the share round trip.
- The cipher is versioned (`QM2-` now). Changing the code layout means bumping the version, the decoding tables in `cipher.js` and the tests together.
- Internal keys are Chinese (`開 休 生 傷 杜 景 死 驚`, `北 東北 ...`). Translate only at the display layer, through `src/qimen/labels.js`.

## Data rules (`src/qimen/data.js`)
- At least 24 slips. Every gate has at least 2 different slips. Each slip has: id, title, story, 4-line verse, trend, suspicion, doorList. Each id has an English title in `POEM_TITLE_EN` and a luck value 1-9 in `SLIP_LUCK`. Across all slips the luck values must span from low (<=3) to high (>=8), and each gate keeps a mix.

## UI rules
- All user-facing strings go through `src/i18n.jsx` (`t('key')`). Add every key to both `en` and `zh`; a test enforces identical key sets.
- Gate effects live in `src/index.css` as `.fx-*-active` classes and are mapped by `DOOR_FX`. Keep each gate visually distinct.
