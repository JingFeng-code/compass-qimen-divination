# Devpost write-up (draft)

Paste each section into the Devpost form. Lines marked **[YOU]** need a fact only you know. Fill them in before you submit, and delete anything that is not true.

## Project name
Compass Qimen Divination · 方位經緯奇門占卜

## Tagline
A midnight-temple fortune-slip draw. Shake the tube, watch the chart being read from your time, place and facing, then take home a cipher slip that any AI can read.

## Category
Suggested: **Costume Contest** (the interface is the product: a lacquered temple room with lanterns, a slip tube, aged paper, a brass compass and eight gate effects). The haunting layer is a temple at night, and each spooky element carries meaning: every gate has its own talisman and effect (blue ghost fire on the Death Gate), void palaces carry a pale 空 tag and a faint spirit light, and the doubt gauge turns ghost-blue when doubt is 7 or more. Layered incense smoke, ground mist, floating spirit lights and teal ghost-fire lanterns set the mood, and yellow Taoist talismans hang at the top of the page. The talismans are decorative design elements inspired by Taiwanese temple culture, not working charms. It is eerie but not gory, with no sound. Confirm the category name on the 2026 rules page before you pick.

## Project dates
Started on 2026-12-02, inside the Submission Period. The git history in the repository shows every step.

## Inspiration
Taiwanese temples give out short verses on paper slips. People read them with a priest, or with a friend who half-remembers the story behind each one. I wanted the same feeling on the web: the tube, the shake, the slip that falls, and a verse you take to someone else to decode. Slips range from great fortune to doubtful, and each keeps one small point to look at twice, like a temple slip does.

I set it in a temple at midnight, with the feeling of the Ghost Festival: incense smoke, paper offerings, pale spirit lights and teal flames in the lanterns, with decorative talismans (inspired by Taiwanese temple culture) swaying overhead. It is calm and a little eerie, not a horror show. For Halloween, a light link: Qimen Dunjia ("Strange Gates") has eight gates, and two of them are the Gate of Life and the Gate of Death.

## What it does
- You give a time (taken at the second you shake the tube), a place (GPS or latitude/longitude), a facing direction (click, drag a compass, slider, or phone compass) and a question.
- A slip tube shakes while each real input is read out: day stem-branch and hour branch, place band, facing, question hash. The reading panel then shows how they moved the chart: the fallen gate, nine-star, eight-deity, a **trend** (1-9), a **suspicion** (1-9) and why this slip was chosen. Every number comes from the engine.
- **Eight facings, same question.** The reading shows a ring of all eight facings, each re-run through the same engine with the same time, place and question. Turn to another direction and the gate and grade change, so you can see the analysis is real.
- **You and the matter.** The chart marks the palace of "you" (day stem) and the palace of "the matter" (hour stem), mutes the void palaces, and reads how the two relate (one feeds, holds back or matches the other). It is a simplified rule, written in `design.md`.
- One of 24 story slips appears, written in archaic Chinese verse. Every gate has at least two different stories. Each slip carries a **big direction** that follows the gate, star and slip, and a **small direction** that keeps a doubt to look at twice: a visitor with unclear intent, a promise not yet kept, a rescue worth checking.
- The slip hides a cipher: a seal verse and a code like `QM2-H:巳-M:47-LON:6-LAT:7-DIR:南-GATE:休-STAR:任-DEITY:符-TR:8-SU:5-NO:05`.
- **Jiaobei (moon blocks).** After the slip falls you ask the deity "is this slip for me?" and throw two moon blocks. A holy throw keeps the slip. A laughing or yin throw lets you ask again and a different slip falls, up to three throws. The throws are fixed by the casting, so a shared link reopens on the same final slip.
- The app does not explain the slip. One button copies the slip, the cipher and a prompt with a decoding table. Paste it into ChatGPT, Claude, Gemini or a local model and it reads the fortune, the points of suspicion and advice for your question.
- Save the final slip as a PNG, or copy a link that opens the same slip anywhere.
- English by default, Chinese toggle at the top right. The verses stay Chinese on purpose.

It is 100% frontend. There is no backend and no built-in LLM.

## How I built it with Kiro
The direction changed in the last days, from a dark look to a warm temple and fortune-teller room. The change started in the steering files and the spec (R11 visible analysis, R12 temple tone), then the engine, tests and UI followed. The project uses Kiro specs, steering files, hooks and tests. The `.kiro/` folder contains:

- **Specs** (`.kiro/specs/compass-qimen-divination/`): `requirements.md` (R1-R15), `design.md` and `tasks.md`. Each round of changes started by updating the spec and ended by ticking tasks. Examples: R2 "big direction right, small direction suspicious", R5 "time must matter", R7 language. The latest round added R13 (eight-facing comparison through the real engine), R14 (you and the matter palaces, void palaces, a simplified rule written in `design.md`) and R15 (jiaobei moon blocks, deterministic, at most 3 throws, share link carries the throw count). The test suite now has 31 tests, including the facing comparison, the palace rules, jiaobei determinism and the share round trip.
- **Steering** (`.kiro/steering/`):
  - `product.md` (always on): the rules that must not break. The app never explains the slip itself. Every slip carries suspicion. No backend, no LLM.
  - `tech.md` (always on): the engine must be deterministic, no `Math.random`, time read through a timezone offset, all strings through `t('key')`.
  - `ui-effects.md` (loads only when editing CSS or components): the colour and motion of each of the eight gates, so no two gates look alike.
- **Hooks** (`.kiro/hooks/`):
  - run the tests when the engine, cipher, data or i18n files are saved;
  - check that no user-facing string was hard-coded instead of going through the i18n table;
  - check slip tension when a slip is edited: trend matches the gate, suspicion names a concrete doubt, every gate keeps at least two slips.
- **Tests**: 31 Vitest tests cover determinism, time dependence, timezone independence, the spread of trend and suspicion (600 casts, fewer than 2% land on 9/9), every gate reachable, slip library completeness, cipher format, the AI prompt, English/Chinese key parity and share-link round trip. They also check that the analysis record is the real derivation (the shown terms add up to trend and suspicion, and the gate can be rebuilt from the recorded steps), that the eight-facing comparison runs the real engine once per facing and agrees with the main cast, the you-and-the-matter palace rules and all five element relations, and the jiaobei throws (deterministic, at most three, a refused slip is replaced, and a shared link reopens on the same final slip).
- **Iterative building in Kiro**: the slip library, casting engine, cipher, compass, paper-slip design, eight gate effects, responsive layout, English/Chinese UI and sharing features were built and revised in Kiro over several rounds.
## Challenges
- **A shared link must give the same slip anywhere.** The first engine read the viewer's local clock, so the same link in another timezone gave a different slip. The fix was to pass the casting timezone offset into the engine and read local time from it. A test now covers it.
- **Numbers that move.** Early versions stuck at 9/9. Trend and suspicion now come from independent hash residues, and a test checks the spread.
- **Eight gates that do not look alike.** The Death Gate first looked like "no effect". It now has falling ash and a contracting pulse.
- **Aged paper without images.** The paper is an SVG noise texture, tea stains, a deckled clip-path and layered shadows. The same look is redrawn on a canvas for the PNG.
- **Smooth on a slow laptop.** The gate glows animated `box-shadow` and the tube sticks animated inside an SVG, which cost many repaints and layouts on a throttled CPU. I measured with headless Chrome at 4x CPU slowdown, moved the glow onto opacity layers and the sticks onto HTML layers. Paint time on the reading screen fell from 315 ms to 16 ms.
- **No network for fonts.** The Chinese web fonts are large. A small script cuts Noto Serif TC and Ma Shan Zheng (both SIL OFL) down to the characters the app uses, so the fonts ship with the app (about 1.2 MB) and the page makes no outside request.
- **Two languages without translating the poems.** Verses, seals and gate characters stay Chinese. Everything else goes through one dictionary.

## Accomplishments
- A product whose "AI" lives outside the app: the app makes a puzzle, and any model can solve it.
- Deterministic and shareable by link, with tests.
- A visible, honest analysis: the screen shows the real engine terms, and tests check that the terms add up.
- Turning the facing visibly changes the chart, which answers "is this just a random draw?".
- Every gate has its own talisman and effect, with reduced-motion fallbacks and a clean 390px mobile layout.

## What I learned
Putting the rules in steering files (never explain the slip, every slip carries doubt) kept later changes from drifting from the idea. Hooks caught small mistakes, such as hard-coded strings, early. Small rounds worked best: check the result, then adjust the visual details.

## What's next
More slips, more languages for the story text, a fuller Qimen chart (full heaven, earth and human plates), and a gallery of shared slips.

## Honest scope
The chart is a simplified Qimen Dunjia built for entertainment (eight gates, nine stars and eight deities by simple index rules). It is not a full professional chart, not a prediction, and not medical, legal or investment advice.

## Built with
React, Vite, Tailwind CSS, Vitest, HTML Canvas, Kiro (specs, steering, hooks).

## Links
- Live demo: [jingfeng-code.github.io/compass-qimen-divination](https://jingfeng-code.github.io/compass-qimen-divination/)
- Repository: [github.com/JingFeng-code/compass-qimen-divination](https://github.com/JingFeng-code/compass-qimen-divination) (public, MIT license, `.kiro/` folder included)
- Demo video: [youtu.be/ZGDch4794Sg](https://youtu.be/ZGDch4794Sg) (2:55, 1080p, English narration and captions, public on YouTube). The file `docs/compass-qimen-divination-demo.mp4` in the repository is an older recording of the earlier look; the YouTube video is the one to judge.
