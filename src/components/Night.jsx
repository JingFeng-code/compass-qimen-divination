import { Talisman } from './Talisman.jsx'

// Night-temple layers (R16.8 to 16.13). Everything is CSS-animated (transform and opacity only), aria-hidden,
// and pointer-events none, so it never blocks reading or clicking.
// Animated budget: 3 smoke + 2 mist + 8 spirit lights + 2 side lanterns here; 2 lanterns + 4 talismans in the header.
const ORBS = [
  { l: 6, s: 9, d: 26, t: -3 }, { l: 17, s: 6, d: 31, t: -14 }, { l: 29, s: 8, d: 24, t: -9 }, { l: 41, s: 5, d: 34, t: -21 },
  { l: 58, s: 9, d: 28, t: -6 }, { l: 69, s: 6, d: 33, t: -18 }, { l: 82, s: 8, d: 25, t: -12 }, { l: 93, s: 7, d: 30, t: -24 },
]

export function NightLayer() {
  return (
    <>
      <div className="night-smoke" aria-hidden="true"><span /><span /><span /></div>
      <div className="night-vignette" aria-hidden="true" />
      <div className="ground-mist" aria-hidden="true"><span /><span /></div>
      <div className="spirit-lights" aria-hidden="true">
        {ORBS.map((o, i) => (
          <i key={i} className={i > 4 ? 'orb orb-wide' : 'orb'} style={{ left: `${o.l}%`, '--s': `${o.s}px`, animationDuration: `${o.d}s`, animationDelay: `${o.t}s` }} />
        ))}
      </div>
      <span className="lantern lantern-s lantern-sl" aria-hidden="true"><i className="lantern-ghost" /></span>
      <span className="lantern lantern-s lantern-sr" aria-hidden="true"><i className="lantern-ghost" /></span>
    </>
  )
}

// Hanging strips at the header corners; two are hidden on narrow screens.
export function HeaderTalismans() {
  return (
    <div className="fu-row" aria-hidden="true">
      <Talisman className="fu-h fu-1" chars={['敕', '令']} tri="qian" />
      <Talisman className="fu-h fu-2 fu-wide" chars={['鎮']} tri="gen" />
      <Talisman className="fu-h fu-3 fu-wide" chars={['雷']} tri="zhen" />
      <Talisman className="fu-h fu-4" cord={70} chars={['急', '急', '如', '律', '令']} tri="kan" />
    </div>
  )
}
