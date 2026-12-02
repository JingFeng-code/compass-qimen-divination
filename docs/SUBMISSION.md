# Devpost write-up (draft)

Paste each section into the Devpost form. Lines marked **[YOU]** need a fact only you know. Fill them in before you submit, and delete anything that is not true.

## Project name
Compass Qimen Divination · 方位經緯奇門占卜

## Tagline
A haunted-temple fortune-slip generator. It casts an ancient chart from your time, place and facing, then hands you a cipher that any AI can read.

## Category
Suggested: **Costume Contest** (the interface is the product: aged paper, brass compass, eight gate effects). Confirm the category name on the 2026 rules page before you pick.

## Inspiration
Taiwanese temples give out short verses on paper slips. People read them with a priest, or with a friend who half-remembers the story behind each one. I wanted the same feeling on the web: a slip that is not plain good news, and a mystery that you take to someone else to decode.

Qimen Dunjia ("Strange Gates") fits Halloween well. Its eight gates include the Death Gate, the Fright Gate and the Harm Gate.

## What it does
- You give a time (taken at the second you press Cast), a place (GPS or latitude/longitude), a facing direction (click, drag a compass, slider, or phone compass) and a question.
- A simplified Qimen chart lands on one of the Eight Gates, with a **trend** (1-9) and a **suspicion** (1-9).
- One of 24 story slips appears, written in archaic Chinese verse. Every gate has at least two different stories. Each slip carries a **big direction** that follows the gate and a **small direction** that keeps a doubt: a visitor with unclear intent, a promise that is still empty, a rescue that may be bait.
- The slip hides a cipher: a seal verse and a code like `QM1-H:巳-M:47-LON:6-LAT:7-DIR:南-GATE:休-TR:8-SU:5-NO:05`.
- The app does not explain the slip. One button copies the slip, the cipher and a prompt with a decoding table. Paste it into ChatGPT, Claude, Gemini or a local model and it reads the fortune, the points of suspicion and advice for your question.
- Save the slip as a PNG, or copy a link that opens the same slip anywhere.
- English by default, Chinese toggle at the top right. The verses stay Chinese on purpose.

It is 100% frontend. There is no backend and no built-in LLM.

## How I built it with Kiro
The project uses Kiro specs, steering files, hooks and tests. The `.kiro/` folder contains:

- **Specs** (`.kiro/specs/compass-qimen-divination/`): `requirements.md` (R1-R10), `design.md` and `tasks.md`. Each round of changes started by updating the spec and ended by ticking tasks. Examples: R2 "big direction right, small direction suspicious", R5 "time must matter", R7 language.
- **Steering** (`.kiro/steering/`):
  - `product.md` (always on): the rules that must not break. The app never explains the slip itself. Every slip carries suspicion. No backend, no LLM.
  - `tech.md` (always on): the engine must be deterministic, no `Math.random`, time read through a timezone offset, all strings through `t('key')`.
  - `ui-effects.md` (loads only when editing CSS or components): the colour and motion of each of the eight gates, so no two gates look alike.
- **Hooks** (`.kiro/hooks/`):
  - run the tests when the engine, cipher, data or i18n files are saved;
  - check that no user-facing string was hard-coded instead of going through the i18n table;
  - check slip tension when a slip is edited: trend matches the gate, suspicion names a concrete doubt, every gate keeps at least two slips.
- **Tests**: 15 Vitest tests cover determinism, time dependence, timezone independence, the spread of trend and suspicion (600 casts, fewer than 2% land on 9/9), every gate reachable, slip library completeness, cipher format, the AI prompt, English/Chinese key parity and share-link round trip.
- **Iterative building in Kiro**: the slip library, casting engine, cipher, compass, paper-slip design, eight gate effects, responsive layout, English/Chinese UI and sharing features were built and revised in Kiro over several rounds.
## Challenges
- **A shared link must give the same slip anywhere.** The first engine read the viewer's local clock, so the same link in another timezone gave a different slip. The fix was to pass the casting timezone offset into the engine and read local time from it. A test now covers it.
- **Numbers that move.** Early versions stuck at 9/9. Trend and suspicion now come from independent hash residues, and a test checks the spread.
- **Eight gates that do not look alike.** The Death Gate first looked like "no effect". It now has falling ash and a contracting pulse.
- **Aged paper without images.** The paper is an SVG noise texture, tea stains, a deckled clip-path and layered shadows. The same look is redrawn on a canvas for the PNG.
- **Two languages without translating the poems.** Verses, seals and gate characters stay Chinese. Everything else goes through one dictionary.

## Accomplishments
- A product whose "AI" lives outside the app: the app makes a puzzle, and any model can solve it.
- Deterministic and shareable by link, with tests.
- Eight distinct gate effects, with reduced-motion fallbacks and a clean 390px mobile layout.

## What I learned
Putting the rules in steering files (never explain the slip, every slip carries doubt) kept later changes from drifting from the idea. Hooks caught small mistakes, such as hard-coded strings, early. Small rounds worked best: check the result, then adjust the visual details.

## What's next
More slips, more languages for the story text, a fuller Qimen chart (nine stars, eight deities), and a gallery of shared slips.

## Honest scope
The chart is a simplified Qimen Dunjia built for entertainment. It is not a full professional chart, not a prediction, and not medical, legal or investment advice.

## Built with
React, Vite, Tailwind CSS, Vitest, HTML Canvas, Kiro (specs, steering, hooks).

## Links
- Live demo: [jingfeng-code.github.io/compass-qimen-divination](https://jingfeng-code.github.io/compass-qimen-divination/)
- Repository: [github.com/JingFeng-code/compass-qimen-divination](https://github.com/JingFeng-code/compass-qimen-divination) (public, MIT license, `.kiro/` folder included)
- Demo video: [compass-qimen-divination-demo.mp4](https://github.com/JingFeng-code/compass-qimen-divination/raw/main/docs/compass-qimen-divination-demo.mp4) (2:50, 1080p, English narration and captions; file at `docs/compass-qimen-divination-demo.mp4`)
