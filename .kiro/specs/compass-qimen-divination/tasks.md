# Tasks: Compass Qimen Divination

## v1.0-1.1 Core
- [x] Frontend-only skeleton (Vite + React + Tailwind 4)
- [x] 24 story-based slips, every gate has at least 2 (R1, R2)
- [x] Deterministic engine: time, place, facing, question -> gate, trend, suspicion, slip (R1.3)
- [x] Archaic seal, cipher code, decoding table, AI prompt (R3, R4)
- [x] Disclaimer footer (R10)

## v1.2 Fixes
- [x] Remove the failed bucket animation and layout
- [x] Interactive compass (R6)
- [x] Second-precision timestamp in the seed; layered trend and suspicion (R5, R2.3)

## v1.3-1.5 Visual quality
- [x] Aged-paper slip card (R8.4)
- [x] Eight distinct gate effects; Death gate gets falling ash and a contracting pulse (R8.2)

## v2.0 Interface rebuild
- [x] 3x3 Eight Gates chart, gauges, casting ceremony, two-column layout, step bar (R8)
- [x] Compass upgrade: metal bezel, 24 ticks, branch ring, drag, shortest-path needle (R6)

## v2.1 Competition polish
- [x] English default with EN / 中 toggle, English slip titles, English AI prompt (R7, R4.2)
- [x] Timezone-independent engine so shared links reproduce the slip (R5.2)
- [x] Save slip as PNG; copy reproducible link (R9)
- [x] 15 unit tests: determinism, time dependence, value spread, every gate reachable, slip library, cipher, prompt, i18n key parity, share link
- [x] Steering (product, tech, ui-effects) and three hooks (tests on engine edit, i18n parity, slip quality)
- [x] MIT license, English README, GitHub Pages workflow

## v3.0 Temple direction and visible analysis
- [x] Steering and spec rewritten first: temple tone, no horror, visible analysis (R11, R12)
- [x] Engine: question hash, nine stars, eight deities, grade, slip luck, `analysis` record; tests
- [x] Cipher QM2 with STAR and DEITY, decoding tables, AI prompt tone
- [x] Temple theme: lacquer palette, lanterns, incense glow, slip tube
- [x] Casting ceremony and Analysis panel rendered from `analysis`; skip; reduced motion
- [x] README and submission text rewritten for the temple direction
- [x] Desktop and 390px screenshots

## Acceptance
- [x] `npm run test` passes
- [x] `npm run build` passes
- [x] Desktop and 390px screenshots checked for every stage, no horizontal overflow

## v3.1 Facing comparison, you vs matter, jiaobei (R13-R15)
- [x] Spec (R13-R15, design) and steering updated first
- [x] Engine: `compareFacings`, `analysis.you` (stems, palaces, element relation, void palaces); tests (R13, R14)
- [x] Jiaobei: deterministic throws, slip redraw within the gate pool, max 3, `settleSlip`; tests incl. share round trip (R15)
- [x] Share link carries `j`; cipher and exports use the final slip
- [x] UI: FacingCompare, you/matter marks and row, JiaobeiStep with animation and reduced-motion fallback; EN/ZH keys
- [x] README and SUBMISSION updated
- [x] Desktop and 390px screenshots, EN and ZH, reduced motion

## v4 Night-temple atmosphere (R16)
- [x] Spec (R16, design) and steering updated first
- [x] Smoke, ghost-fire lanterns, Death/Fright ghost fire and vignette, spirit lights, ghost-blue doubt gauge
- [x] EN/ZH tagline; reduced-motion fallbacks; perf compared with the 4x CPU throttle script
- [x] README, SUBMISSION, DEMO_SCRIPT and screenshots updated

## v4.1 Visible haunting and talismans (R16.8 to 16.13)
- [x] Spec, design, steering updated first
- [x] Stronger smoke, mist, vignette, spirit lights, bigger ghost-fire lanterns
- [x] Talismans: header strips, void stamp, torn strip on Death and Fright, slip seal, jiaobei bagua ring
- [x] Perf at 4x throttle, 390px check, screenshots EN and ZH, docs
## v5 Gate talismans (R16.14, R16.15)
- [x] Spec and steering first; per-gate talisman themes and .gx effects; void marker is a pale grey-blue 空 tag; Death boosted to stay the strongest
