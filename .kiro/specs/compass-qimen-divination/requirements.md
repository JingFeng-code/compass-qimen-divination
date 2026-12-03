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
12.1 The look is a Taiwanese temple and a fortune-teller's room: incense glow, vermilion and gold, lacquered wood, paper, lanterns, a slip tube. No gore or horror imagery or wording. The temple at night (R16) is the only 'haunting' layer allowed.
12.2 The README and the submission text present the project as a temple slip draw. Halloween appears through the night-temple atmosphere (R16) and the Gates of Life and Death.

## R10. Disclaimer
An entertainment-only notice is always visible: experimental, not a prediction, not medical, legal or investment advice. The README states that the chart is a simplified Qimen Dunjia.

## R13. Eight-facing comparison
13.1 After a cast, the reading panel shows all eight facings (N, NE, E, SE, S, SW, W, NW). Each one is the same cast run again through `castQimen` with the same time, place, timezone and question. Only the facing changes. For each facing it shows the fallen gate, the grade and the trend.
13.2 The chosen facing and the best facing are highlighted. Best means the highest trend; a tie goes to the lower suspicion, then to the order N, NE, E, ...
13.3 Tapping a facing previews its numbers. It never recasts the slip.
13.4 One line tells the reader: change the facing and the chart changes.
13.5 The eight results come from `compareFacings`, which calls `castQimen`. There is no lookup table of results. The chosen facing's result equals the main cast.

## R14. You and the matter
14.1 The 3x3 gate chart marks the palace of "you" (from the day stem) and the palace of "the matter" (from the hour stem). The simplified rule is in design.md.
14.2 The palaces left empty by the hour's xun (xun kong, void palaces) read as "this palace is empty this hour", separate from the gate's identity: the whole tile is dimmed and desaturated like grey ash, while the gate glyph and label stay readable (label contrast at least 4.5:1). The 空 tag is small (about 60% of the old size), tilted, in the tile's top-right corner, and never covers the gate glyph or the bottom label. The "Void" badge stays top-left under the You and Matter badges. If the lit gate is also void, the tile stays lit and themed (talisman and effect stay) under a lighter veil, and the tag moves to the bottom-right corner above the label baseline. The chart caption explains it: "Void = empty palace this hour (xun kong)" / "空 = 此時辰空亡之宮". Void palaces change only with the xun (every several hours), so the same tile may stay void for a whole session; this is correct.
14.3 The reading panel has one row "You and the matter": the two palaces and their five-element relation in plain words (same, you generate the matter, the matter generates you, you overcome the matter, the matter overcomes you).
14.4 The relation is display-only. It does not change trend, suspicion, the slip or the cipher (QM2 stays). It is recorded in `analysis.you` so the UI never computes it.

## R15. Jiaobei (moon blocks) step
15.1 After the slip falls, a step asks the deity: is this slip for you? The user throws two moon blocks. Each block lands round side up or flat side up.
15.2 One round, one flat is a holy throw (shengbei): the slip is accepted. Both flat is a laughing throw (xiaobei): the deity smiles, the question was not clear, ask again. Both round is a yin throw (yinbei): the deity says not this one.
15.3 After a laughing or yin throw the user may ask again. Asking again draws a different slip of the same gate (from the same luck pool when it has one) and throws again. At most 3 throws. After the third, the last slip stays, whatever the result.
15.4 Throw results come from the cast seed and the throw number (FNV-1a). No `Math.random`. The same link gives the same sequence.
15.5 The throw shows a small animation. With `prefers-reduced-motion` it shows the result at once.
15.6 The accepted (or last) slip is the one used by the PNG, the copied prompt and the share link. The cipher `NO` field equals that slip's number. The share link carries the number of throws (`j`) so it opens on the same final slip.
15.7 The tone stays temple-like and warm. A refused slip is not a bad omen.

## R16. Night-temple atmosphere
16.1 The room is a temple at night: warm and calm, eerie but not gory. Allowed: drifting incense smoke, ghost-fire (pale blue-green spirit flames), faint spirit lanterns, a Ghost Festival (paper offerings) feeling. Not allowed: skulls, blood, jump scares, loud effects, sound.
16.2 Slow incense smoke drifts in the background and above the slip tube. It sits behind all text and never lowers text contrast below readable.
16.3 The two hanging lanterns keep their warm red glow and gain a pale blue-green ghost flame that flickers slowly.
16.4 When the Death Gate or Fright Gate is active, its tile shows pale blue ghost fire and the page gets a faint blue-tinted vignette. The existing ash and flash effects stay.
16.5 The haunting elements carry meaning: the doubt gauge glows ghost-blue when suspicion is 7 or more; void palaces show a faint spirit light; during the shake, candle flames lean and a few spirit lights drift up. Visual only, no sound.
16.6 Only transform and opacity are animated, about 12 animated elements at most. Under prefers-reduced-motion the smoke and lights do not move; a faint static glow remains.
16.7 The title line frames the app as a temple at night (EN and ZH). Product text stays calm, not scary.
16.8 Visible within 3 seconds. A stranger who opens the page must see a haunted temple at night without scrolling: three or more layers of incense smoke at different speeds (bottom wisps, tube wisps), a low drifting ground mist, a clear blue-teal vignette at the edges, 8 to 12 pale-blue spirit lights (hitodama) floating across the page, and ghost-fire lanterns with a teal flame and a visible halo (two hanging lanterns, plus two spirit lanterns at the sides on desktop). The page background is a little darker (night) and body text keeps AA contrast.
16.9 Taoist talismans (fu) are decorative. Yellow paper strips with cinnabar glyphs (such as 敕令, 鎮, 雷, 急急如律令) and bagua trigrams hang at the header corners and sway slowly: 2 to 4 strips on desktop, 2 on mobile. They are drawn inline (SVG or CSS), use no new fonts beyond the existing subset, never sit on top of body text or buttons (pointer-events none), and are never presented as working charms.
16.10 Talismans carry meaning: void palaces on the eight-gate chart show a small sealing talisman stamp; the lit Death Gate and Fright Gate tiles show a torn talisman strip whose edge burns blue; the slip card has a red 敕令 seal and a small talisman on a corner; the jiaobei panel has a bagua ring.
16.11 Performance: only transform and opacity animate, no animated filters, about 25 animated elements at once, CSS only (no JS per frame). Reading paint stays under about 60 ms at 4x CPU throttle and no new layout work is added.
16.14 Every gate has a signature talisman and effect. When a gate is lit, its tile shows its own decorative talisman (Open gold 開, Rest deep-blue 水, Life green 生, Harm red 傷 with a tear, Block iron-grey 杜 with a bar, Scenery orange 火, Fright violet-white 雷, Death the torn 鎮 strip with blue fire) and a matching effect: gold rays, water rings and drops, rising leaves, red crack and embers, chains and dull stone glow, flame and sparks, short lightning flash, ghost fire. Death stays the strongest look. The effects never cover the gate glyph or label, use transform and opacity only, and under reduced motion show a static talisman and colour.
16.15 Void palaces use their own marker: a pale grey-blue dusty paper strip with the glyph 空, different in shape and colour from every gate talisman and from the red seal, so it never reads as a gate's own seal.
16.12 Reduced motion: nothing moves, but the talismans, ghost fire, smoke, mist, spirit lights and vignette stay visible as a static picture.
16.13 No overflow at 390px and no covered text. README and the submission text say the talismans are decorative design elements inspired by Taiwanese temple culture, not working charms.