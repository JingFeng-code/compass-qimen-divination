import { SHICHEN_NAMES, ZHI } from '../qimen/data.js'
import { useLang } from '../i18n.jsx'
import { ZHI_EN, dirName, gateName, starGloss, deityGloss, elementName, guaName } from '../qimen/labels.js'

const sgn = (n) => (n >= 0 ? `+${n}` : `${n}`)

// 逐步推演列表：所有數字皆讀自 cast.analysis（引擎紀錄），元件內不重算。
// count：只顯示前 count 列（起局過場逐列揭示用）；stagger：從第幾列起以延遲淡入。
export function buildRows(cast, t, lang) {
  const a = cast.analysis
  const T = cast.time
  const hourName = lang === 'en' ? `${ZHI_EN[T.shichen]} ${ZHI[T.shichen]}` : `${ZHI[T.shichen]}`
  const p = a.gate.rotateParts
  return [
    {
      key: 'time', title: t('an_time'),
      value: `${T.ganzhi.gan}${T.ganzhi.zhi}${t('dayWord')} · ${hourName}${t('hourWord')} · ${T.clock}`,
      why: t('an_time_why', { name: SHICHEN_NAMES[T.shichen], sc: T.shichen, m: T.minute, s: T.second }),
    },
    {
      key: 'place', title: t('an_place'),
      value: t('an_place_val', { lon: cast.geo.lonBand, lat: cast.geo.latBand }),
      why: t('an_place_why', { lat: cast.geo.lat.toFixed(2), lon: cast.geo.lon.toFixed(2), add: p.lon2 + p.lat }),
    },
    {
      key: 'facing', title: t('an_facing'),
      value: `${dirName(cast.facing, lang)} → ${gateName(a.gate.facingDoor, lang)} ${a.gate.facingDoor}`,
      why: t('an_facing_why', { off: a.gate.facingOffset }),
    },
    {
      key: 'question', title: t('an_question'),
      value: `#${a.question.hash.toString(16).padStart(8, '0')}`,
      why: a.question.text ? t('an_question_why', { q: a.question.text.slice(0, 40) }) : t('an_question_empty'),
    },
    {
      key: 'gate', title: t('an_gate'),
      value: `${a.gate.baseDoor} ↻ ${a.gate.rotate} ${a.gate.facingOffset ? `+ ${a.gate.facingOffset} ` : ''}→ ${cast.door}${lang === 'zh' ? '門' : ''}`,
      why: t('an_gate_why', {
        sum: `${p.shichen} + ${p.minute} + ${p.second} + ${p.lon2} + ${p.lat} + ${p.seed3}`, rot: a.gate.rotate,
        base: a.gate.baseDoor, gate: cast.door, gua: a.gate.palace.gua, dir: dirName(a.gate.palace.dir, lang),
      }),
    },
    {
      key: 'star', title: t('an_star'),
      value: `${cast.star.name} · ${cast.deity.name}`,
      why: t('an_star_why', {
        star: starGloss(cast.star, lang), sm: sgn(cast.star.mod), deity: deityGloss(cast.deity, lang), dm: sgn(cast.deity.mod),
      }),
    },
    {
      key: 'you', title: t('you_title'),
      value: t('you_val', { y: guaName(a.you.you.gua, lang), m: guaName(a.you.matter.gua, lang) }),
      why: `${t('you_why', {
        ds: a.you.dayStem, hs: a.you.hourStem, yg: guaName(a.you.you.gua, lang), mg: guaName(a.you.matter.gua, lang),
        ye: elementName(a.you.you.element, lang), me: elementName(a.you.matter.element, lang), rel: t('rel_' + a.you.relation),
      })} ${t('you_void', { list: a.you.voidPalaces.map((g) => guaName(g, lang)).join(lang === 'en' ? ', ' : '、') })}`,
    },
    {
      key: 'trend', title: t('an_trend'),
      value: `${a.trend.base} ${sgn(a.trend.residue)} ${sgn(a.trend.facing)} ${sgn(a.trend.starMod)} = ${a.trend.raw}${a.trend.raw !== a.trend.value ? ` → ${a.trend.value}` : ''}`,
      why: t('an_trend_why', { v: a.trend.value }),
    },
    {
      key: 'susp', title: t('an_susp'),
      value: `${a.suspicion.base} ${sgn(a.suspicion.residue)} ${sgn(a.suspicion.trend)} ${sgn(a.suspicion.door)} ${sgn(a.suspicion.deityMod)} = ${a.suspicion.raw}${a.suspicion.raw !== a.suspicion.value ? ` → ${a.suspicion.value}` : ''}`,
      why: t('an_susp_why', { v: a.suspicion.value }),
    },
    {
      key: 'slip', title: t('an_slip'),
      value: t('an_slip_val', { n: a.slip.id, luck: a.slip.luck }),
      why: t('an_slip_why', {
        gate: cast.door, all: a.slip.gateIds.join(', '), trend: cast.trend, near: a.slip.nearIds.join(', '),
        id: a.slip.id,
      }) + (a.slip.finalId && a.slip.finalId !== a.slip.id ? t('an_slip_redraw', { final: a.slip.finalId }) : ''),
    },
  ]
}

export default function Analysis({ cast, count = 99, stagger = 0 }) {
  const { lang, t } = useLang()
  const rows = buildRows(cast, t, lang).slice(0, count)
  return (
    <ol className="space-y-5" aria-label={t('an_title')}>
      {rows.map((r, i) => (
        <li
          key={r.key}
          className={`an-row ${i >= stagger || stagger >= 99 ? 'an-row-in' : ''}`}
          style={i >= stagger && stagger < 99 ? { animationDelay: `${(i - stagger) * 420}ms` } : undefined}
        >
          <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
            <span className="text-[13px] font-bold tracking-[0.2em] text-amber-300">{r.title}</span>
            <span className="font-mono text-base font-bold text-amber-50 break-words">{r.value}</span>
          </div>
          <p className="mt-1.5 text-[15px] leading-7 text-amber-100/90">{r.why}</p>
        </li>
      ))}
    </ol>
  )
}
