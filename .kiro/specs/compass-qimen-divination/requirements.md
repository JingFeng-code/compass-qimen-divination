# Requirements: Compass Qimen Divination

100% frontend (Vite + React + Tailwind CSS). No backend, no built-in LLM inference, no external API for logic.

## R1. Story-based slip library
1.1 At least 24 slips. Each has: number, story background (a fable or historical scene, in the spirit of Taiwanese temple slips), a 4-line archaic verse, a big-direction trend, a small-direction suspicion point, and the gates it appears under.
1.2 It is not one slip per gate. Every one of the eight gates (開 休 生 傷 杜 景 死 驚) has at least 2 different slips.
1.3 The slip drawn is decided by time, place, facing and question. The same inputs always give the same slip (no `Math.random`).

## R2. Big direction right, small direction suspicious
2.1 The overall trend agrees with the gate that fell, the star on that palace and the slip's own luck.
2.2 Local details carry a small doubt, a test or a guard, told as temple wisdom, not as a threat. The slip is not always bad and not always good: results range from great fortune (上上) to doubtful (下).
2.3 The engine outputs two layered 1-9 values: trend and suspicion. They must use many values and must not stick at 9/9.
2.4 Each slip has a luck value 1-9. The slip drawn is chosen among the slips of the fallen gate whose luck is within 2 of the trend (nearest ones if none), so a high trend does not draw a tragic slip.

## R3. Archaic cipher
3.1 Each draw produces two layers: an archaic seal verse (Chinese) and a structured cipher code `QM2-H:..-M:..-LON:..-LAT:..-DIR:..-GATE:..-STAR:..-DEITY:..-TR:..-SU:..-NO:..`.
3.2 The cipher encodes hour and minute of casting, longitude and latitude bands, facing, gate, star, deity, trend, suspicion and slip number. The version prefix changes whenever the layout changes (QM1 had no star or deity).
3.3 The slip card does not spell out its meaning. Any external AI can decode it with the legend that ships in the copied prompt.

## R4. Copy slip + cipher + AI prompt
4.1 One button copies a prompt that contains a decoding table, the slip story and verse, the seal, the cipher code, the question and three tasks: overall fortune, points of suspicion, advice for the question.
4.2 The prompt exists in English (default) and Chinese and follows the interface language. It asks the AI to reply in the language of the question.

## R5. Time must matter
5.1 Time is taken at the moment of casting with second precision. Casting again later changes the chart, the gate and the slip.
5.2 Time is read through the casting timezone offset, so a shared link gives the same slip anywhere.

## R6. Interactive facing compass
6.1 A circular compass with a needle, 0-359 degrees, eight direction marks and twelve branch marks. Click a direction, drag the dial, use the slider or use the phone compass; all update the facing at once.
6.2 GPS location and manual latitude/longitude entry stay available.

## R7. Language
7.1 English is the default. A toggle at the top right switches English and Chinese and is remembered.
7.2 Slip verses, slip titles, seal text and gate characters stay Chinese in both modes. Each slip has an English title.

## R8. Presentation
8.1 Eight Gates chart as a 3x3 grid, with the facing palace marked.
8.2 Each gate has its own colour and motion when it lights up (see steering `ui-effects.md`).
8.3 Trend and suspicion shown as nine-segment gauges.
8.4 The slip is an aged-paper card: SVG noise texture, tea stains, deckled edge, cinnabar seal.
8.5 A casting ceremony (see R11): slip tube shakes, lights circle the chart and slow down onto the fallen gate.
8.6 Works at 390px wide with no horizontal overflow. All motion respects `prefers-reduced-motion`.

## R9. Sharing
9.1 Save the slip as a PNG, drawn locally in the browser.
9.2 Copy a link that reproduces the same chart and slip.

## R11. Visible analysis
11.1 After Cast, a ceremony runs: a bamboo slip tube shakes while each real input is read out in order: day stem-branch, hour branch, place band (latitude and longitude), facing, question hash.
11.2 The result view lists, in order: base gate and rotation, the fallen gate, the nine-star and eight-deity on that palace, trend with its terms, suspicion with its terms, and why this slip was chosen (the pool of slips at the gate, their luck, the hash residue).
11.3 Every value shown is read from `castQimen(...).analysis`. Nothing is computed or invented in components.
11.4 The ceremony can be skipped. With `prefers-reduced-motion` it shows the final state at once.
11.5 The analysis explains how the chart was built. It does not explain what the slip means (R3.3 still holds).

## R12. Temple tone
12.1 The look is a Taiwanese temple and a fortune-teller's room: incense glow, vermilion and gold, lacquered wood, paper, lanterns, a slip tube. No horror imagery or wording.
12.2 The README and the submission text present the project as a temple slip draw. Halloween appears only lightly (the Gates of Life and Death).

## R10. Disclaimer
An entertainment-only notice is always visible: experimental, not a prediction, not medical, legal or investment advice. The README states that the chart is a simplified Qimen Dunjia.
