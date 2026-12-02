---
inclusion: always
---

# Product rules: Compass Qimen Divination

A haunted-temple fortune-slip generator. The user gives a time (taken at the moment of casting), a place (latitude and longitude), a facing direction and a question. The app casts a simplified Qimen Dunjia chart, lands on one of the Eight Gates, and draws one of 24 story-based slips written in archaic Chinese verse.

## Non-negotiables
- 100% frontend: Vite + React + Tailwind CSS. No backend, no network calls for logic, no built-in LLM inference.
- The app never explains the slip itself. It shows the verse, a cipher seal and a structured cipher code, then lets the user copy a ready-made prompt for any external AI. Do not add plain-language spoilers to the slip card.
- Big direction and small direction must disagree on purpose. The overall trend follows the gate that fell. Every slip also carries a "suspicion" point: a detail that is not fully clear, a test, a guard. Slips must never read as plain good news.
- Always show the entertainment-only notice: experimental, not a prediction, not medical, legal or investment advice.
- Be honest about scope: the chart is a simplified Qimen Dunjia, not a full professional chart.

## Tone
Dark temple, aged paper, cinnabar seals, brass compass. Motion is restrained and never blocks reading or clicking. Every animation has a `prefers-reduced-motion` fallback.

## Language
English is the default UI language, with a Chinese toggle at the top right. The slip verses, slip titles, seal text and the Chinese gate characters stay in Chinese in both modes. Each slip has an English title.
