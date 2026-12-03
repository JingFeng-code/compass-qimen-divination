import { useLang } from '../i18n.jsx'
import { BaguaRing } from './Talisman.jsx'

// 擲筊：結果由引擎（jiaobei.js）依起局種子與次數算出；此處只負責顯示與按鈕。
export default function JiaobeiStep({ jiaobei, onThrow }) {
  const { t } = useLang()
  const { n, throws, accepted, done } = jiaobei
  const last = throws[n - 1]
  return (
    <section className="panel jb-panel space-y-3 p-5" aria-live="polite">
      <BaguaRing />
      <h3 className="text-base font-bold tracking-widest text-amber-200">{t('jb_title')}</h3>
      {!last && <p className="text-sm leading-relaxed text-amber-100/80">{t('jb_hint')}</p>}

      {last && (
        <div key={last.k} className="jb-stage" role="img"
          aria-label={t('jb_aria', { a: t(last.blocks[0] ? 'jb_round' : 'jb_flat'), b: t(last.blocks[1] ? 'jb_round' : 'jb_flat') })}>
          {last.blocks.map((round, i) => (
            <span key={i} className={`jb-block ${round ? 'jb-round' : 'jb-flat'} jb-toss-${i}`} aria-hidden="true" />
          ))}
        </div>
      )}

      {last && (
        <div className="jb-result">
          <p className="text-sm text-amber-100/60">{t('jb_count', { n })}</p>
          <p className={`font-brush text-2xl ${last.result === 'holy' ? 'text-amber-300' : 'text-amber-100'}`}>{t('jb_' + last.result)}</p>
          <p className="mt-1 text-[15px] leading-7 text-amber-100/90">{t('jb_' + last.result + '_t')}</p>
          {done && !accepted && <p className="mt-1 text-[15px] leading-7 text-amber-100/90">{t('jb_kept')}</p>}
        </div>
      )}

      {!done && (
        <button type="button" onClick={onThrow} className="btn-seal btn-long w-full py-2.5 text-base">
          {n === 0 ? t('jb_throw') : t('jb_again')}
        </button>
      )}
    </section>
  )
}
