---
inclusion: fileMatch
fileMatchPattern: "src/**/*.{css,jsx}"
---

# UI effect rules (loaded when editing styles or components)

## Temple look
- Palette: lacquer red-brown background, vermilion and gold trim, warm paper slips, brass compass. No cold black or horror greys for the page itself; cold blue-green appears only as small ghost-fire accents.
- Page furniture: hanging lanterns that sway gently, a faint incense glow at the top, a lacquered slip tube (籤筒) for the casting step.
- Casting ceremony: the tube shakes while the inputs are read out one by one (time, place, facing, question). The chart lights circle and settle on the fallen gate. Then the analysis rows appear in order: gate, star, deity, trend, suspicion, slip choice. A Skip control is always available.
- Analysis rows show real engine numbers only. Each row has a one-line "because" in plain words.
- Reduced motion: no shaking, no sway, no staggered reveals; show the final state at once.

## Night temple (R16)
- Warm and calm temple at night, eerie but not gory. Allowed: incense smoke, ghost-fire, spirit lanterns, paper-offering feel. Not allowed: skulls, blood, jump scares, loud effects, sound.
- Animate only transform and opacity. At most about 12 animated elements at once. No filter, box-shadow or background-position animation.
- Smoke stays behind text, low opacity. Ghost-blue marks meaning: doubt >= 7, void palaces, Death and Fright Gates.
- Reduced motion: no drift or flicker, a faint static glow.

## Reading panel extras
- Facing ring: 3x3 compass layout, chosen facing outlined, best facing with a gold mark; readable at 390px.
- You / matter marks and void palaces: small badges on the chart; void palaces are muted, not hidden.
- Jiaobei: two crescent blocks toss and settle (about 1s). Reduced motion: no toss, result at once. Wording is warm; no omen language.

## Eight gates
- Each of the eight gates has its own colour family and motion. Do not make two gates share an effect:
  - Open: champagne gold, light rays.
  - Rest: deep indigo, slow breathing glow and a quiet ripple.
  - Life: bright green, light motes rising upward.
  - Harm: crimson, short jolt and red pulse (a lantern flaring, not blood).
  - Block: slate iron, chains and dull stone glow.
  - Scenery: orange flame flicker and sparks.
  - Death: cold silver-grey, incense ash falling downward and a contracting pulse.
  - Fright: violet-white lightning flash and light sweep.
- Unselected gates stay dim and quiet so the active gate is obvious at a glance.
- Text must keep contrast on the aged-paper slip: dark ink (`#33230e`) on warm paper, cinnabar only for the seal and cipher code.
- Check 390px wide screens: no horizontal overflow, no overlapping buttons.

## Every gate has a signature talisman and effect (R16.14)
- The lit tile carries a decorative talisman (reuse `Talisman` with a `theme`) plus one effect layer (`.gx-*`). Death is the quality bar: ghost fire and a torn, blue-burning strip.
  - Open: gold 開 talisman, golden rays from the top edge. Rest: deep-blue 水, water rings and drifting drops. Life: green 生, leaf motes rising. Harm: red 傷 with a tear, red crack flash and embers. Block: iron-grey 杜 with a bar, chain lines and a dull stone glow (never red). Scenery: orange 火, flame and sparks. Fright: violet-white 雷, lightning edge flash, at most 2 flashes per second. Death: 鎮, blue ghost fire.
- Never cover the gate glyph or label; pointer-events none; transform and opacity only; reduced motion = static talisman and colour.
- The void-palace marker is a pale grey-blue dusty strip with 空. It must not look like a gate talisman or the red seal.
- Void tile (R14.2): the whole tile is dimmed and desaturated (ash veil), glyph and label stay readable (>= 4.5:1). The 空 tag is small, tilted, top-right, never over the glyph or label. If the void tile is also the lit gate, keep its talisman and effect, use a lighter veil, and move the tag to the bottom-right above the label baseline. Static: no animation on the tile or tag beyond the existing faint spirit light (opacity only).

## Haunting must be obvious (R16.8 to 16.13)
- A stranger should say "haunted temple at night" within 3 seconds, in a screenshot and on video. Subtle is a failure. Still no gore, no jump scares, no sound.
- Layers: 3 smoke wisps at different speeds, a ground mist band, a teal edge vignette, 8 to 12 pale-blue spirit lights, teal ghost-fire lanterns with a halo (bigger; two extra at the sides on desktop).
- Talismans (fu) are decorative: yellow paper, cinnabar glyphs, tassel, sway slowly. Never over body text or buttons (pointer-events none). Never claim they work as charms.
- Performance: transform and opacity only, about 25 animated elements, CSS only. Reduced motion shows a static version; talismans and ghost fire stay visible.