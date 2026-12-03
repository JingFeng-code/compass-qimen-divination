import { useState } from 'react'
import { useLang } from '../i18n.jsx'
import { dirShort, dirName, gateName, gradeName } from '../qimen/labels.js'

// 八向比較：同一時間、地點、所問，只換面朝。數字全部來自 compareFacings（引擎），點選只做預覽。
const LAYOUT = ['西北', '北', '東北', '西', null, '東', '西南', '南', '東南']

export default function FacingCompare({ compare, chosen }) {
  const { lang, t } = useLang()
  const [sel, setSel] = useState(chosen)
  const byDir = Object.fromEntries(compare.results.map((r) => [r.facing, r]))
  const cur = byDir[sel]
  return (
    <div>
      <h3 className="mb-1 text-base font-bold tracking-widest text-amber-200">{t('fc_title')}</h3>
      <p className="mb-3 text-sm leading-relaxed text-amber-100/80">{t('fc_line')}</p>
      <div className="mx-auto grid max-w-[21rem] grid-cols-3 gap-1.5" role="group" aria-label={t('fc_aria')}>
        {LAYOUT.map((dir, i) => {
          if (!dir) return <div key="c" className="board-center" aria-hidden="true"><span className="text-xl">◈</span></div>
          const r = byDir[dir]
          const cls = ['fc-cell', dir === chosen ? 'fc-chosen' : '', dir === compare.best ? 'fc-best' : '', dir === sel ? 'fc-sel' : ''].filter(Boolean).join(' ')
          return (
            <button key={dir} type="button" className={cls} onClick={() => setSel(dir)} aria-pressed={dir === sel}
              aria-label={`${dirName(dir, lang)}: ${gateName(r.door, lang)}, ${gradeName(r.grade, lang)}, ${t('fc_trend')} ${r.trend}`}>
              <span className="fc-dir">{dirShort(dir, lang)}</span>
              <span className="fc-gate font-brush">{r.door}</span>
              <span className="fc-grade">{r.grade} · {r.trend}</span>
              {(dir === chosen || dir === compare.best) && (
                <span className="fc-tags">
                  {dir === chosen && <span className="fc-tag fc-tag-you">{t('fc_chosen')}</span>}
                  {dir === compare.best && <span className="fc-tag fc-tag-best">★ {t('fc_best')}</span>}
                </span>
              )}
            </button>
          )
        })}
      </div>
      <p className="mt-3 text-sm leading-relaxed text-amber-100/90" aria-live="polite">
        {t('fc_preview', {
          dir: dirName(cur.facing, lang), gate: `${lang === 'en' ? `${gateName(cur.door, 'en')} ` : ''}${cur.door}`,
          grade: lang === 'en' ? `${cur.grade} ${gradeName(cur.grade, 'en')}` : cur.grade, trend: cur.trend, susp: cur.suspicion,
        })}
        {sel !== chosen && <span className="text-amber-100/55"> {t('fc_preview_note')}</span>}
      </p>
    </div>
  )
}
