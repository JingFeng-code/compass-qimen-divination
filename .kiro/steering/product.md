---
inclusion: always
---

# Product rules: Compass Qimen Divination

A temple fortune-slip draw with a fortune-teller's reading room. The user gives a time (taken at the moment of casting), a place (latitude and longitude), a facing direction and a question. The app casts a simplified Qimen Dunjia chart, shows how each input shaped it, lands on one of the Eight Gates, and draws one of 24 story-based slips written in archaic Chinese verse.

## Non-negotiables
- 100% frontend: Vite + React + Tailwind CSS. No backend, no network calls for logic, no built-in LLM inference.
- The analysis is visible and real. After Cast, the app shows each input (day stem-branch, hour branch, place band, facing, question hash) and how it moved the chart: gate, star, deity, trend, suspicion, and why this slip was chosen. Every number shown comes from `castQimen`. Never invent display numbers.
- The app never explains the slip itself. It shows the verse, a cipher seal and a structured cipher code, then lets the user copy a ready-made prompt for any external AI. Do not add plain-language spoilers to the slip card. (The analysis explains how the chart was built, not what the slip means.)
- Outcomes range from great fortune to doubtful. A slip is not always bad news and not always good news. The overall trend follows the gate, the star and the slip's own luck. Every slip also carries a "small direction" point: a detail that is not fully clear, a test, a guard. Present it as temple wisdom ("look twice before you cross the bridge"), never as a threat.
- The reading also shows the same cast under all eight facings (so the user sees that the facing changes the chart), marks the "you" and "the matter" palaces and the void palaces, and offers a jiaobei (moon block) step to accept the slip. Facing comparison and you/matter are shown only from engine output. The relation is display-only and never changes trend, suspicion or the cipher.
- Jiaobei is deterministic (seed + throw number), at most 3 throws, and a refused slip is never a bad omen. The accepted slip (or the third one) is what the PNG, prompt, cipher and share link use.
- Always show the entertainment-only notice: experimental, not a prediction, not medical, legal or investment advice.
- Be honest about scope: the chart is a simplified Qimen Dunjia (eight gates, nine stars, eight deities, no full heaven and earth plates), not a full professional chart.

## Tone
A Taiwanese temple and a fortune-teller's consultation room. Warm incense, vermilion and gold, lacquered wood, paper slips, hanging lanterns, a bamboo slip tube (籤筒) that shakes before a slip falls out. A temple at night: warm and calm, eerie but not gory. Allowed: drifting incense smoke, ghost-fire (blue-green spirit flames), faint spirit lanterns, a Ghost Festival paper-offering feeling. Still no skulls, blood, jump scares or loud effects, and no sound. The haunting elements carry meaning (ghost fire marks doubt, void palaces and the Death and Fright Gates). The Death Gate and Fright Gate are read as endings and sudden news, with a hopeful turn where the slip allows. Motion is restrained and never blocks reading or clicking. Every animation has a `prefers-reduced-motion` fallback.

## Language
English is the default UI language, with a Chinese toggle at the top right. The slip verses, slip titles, seal text and the Chinese gate characters stay in Chinese in both modes. Each slip has an English title. Star and deity names are shown in Chinese with an English gloss in English mode.

The haunting must be obvious in the first 3 seconds (smoke, mist, spirit lights, teal ghost-fire lanterns, blue vignette) and Taoist talismans (fu) hang as decorative design elements inspired by Taiwanese temple culture, never as working charms. Still no gore, jump scares or sound.
