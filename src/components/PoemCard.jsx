import { DOOR_FX } from '../qimen/data.js'
import { useLang } from '../i18n.jsx'
import { ChiSeal, Talisman } from './Talisman.jsx'
import { gateName, gateShort, poemTitleEn } from '../qimen/labels.js'

// 抽中的籤：古老紙質感籤紙卡（SVG 雜訊紋理、茶漬泛黃、毛邊、朱砂印）。
// 籤詩與符記刻意保持中文；寓意與猜忌點不在此說破，交給外部 AI 解讀。
export default function PoemCard({ cast, question, copied, linkCopied, saving, onCopy, onCopyLink, onSaveImage, onReset, children }) {
  const { lang, t } = useLang()
  const { poem, cipher, trend, suspicion, door } = cast
  const gateText = lang === 'en' ? `${gateShort(door, 'en')} ${door}` : gateName(door, 'zh')
  return (
    <section className="animate-fade-in space-y-5">
      <p className="text-center text-xs tracking-widest text-amber-200/70">{t('slipFalls')}</p>
      <div key={poem.id} className="slip-wrap slip-drop mx-auto max-w-xl">
        <Talisman className="fu-slip" chars={['敕', '令']} tri="li" />
        <ChiSeal className="fu-chi" />
        <div className="paper-slip">
        <div className="slip-frame p-7 sm:p-9">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="ink font-brush text-3xl font-bold tracking-[0.2em]">第{poem.id}籤 <span className="ink-seal whitespace-nowrap text-xl">{cast.grade}</span></h2>
              <p className="ink-soft mt-1 text-sm">〔{poem.title}〕</p>
              <p className="ink-soft mt-0.5 text-sm italic">{lang === 'en' ? `${t('slipNo', { n: poem.id })} · ` : ''}{poemTitleEn(poem.id)}</p>
            </div>
            <div className="cinnabar-seal shrink-0" aria-hidden="true"><span>玉局</span><span>天機</span></div>
          </div>

          <div className="my-6 space-y-1.5 text-center">
            {poem.verse.map((line, i) => (
              <p key={i} className="ink text-xl leading-loose sm:text-2xl">{line}</p>
            ))}
          </div>

          <div className="mt-4 space-y-3">
            <p className="ink-soft text-base leading-7">{cipher.seal}</p>
            <div className="ink-seal rounded border border-[#8c2b1e]/50 bg-[#8c2b1e]/10 px-3 py-2.5">
              <p className="text-xs font-bold tracking-widest">{t('cipherLabel')}</p>
              <p className="mt-1 font-mono text-sm leading-6 font-bold">{cipher.code.split('-').map((part, i, all) => (<span key={i}>{part}{i < all.length - 1 ? <>-<wbr /></> : null}</span>))}</p>
            </div>
            <p className="ink-soft text-sm leading-6 italic">{t('sealCaption')}</p>
          </div>

          <div className="mt-5 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
            <span className={`door-tile rounded border border-[#b99b62]/60 px-2 py-0.5 ${DOOR_FX[door]}`}>
              <span>{t('gateChip', { gate: gateText })}</span>
            </span>
            <span className="ink">{t('trend')} <b className="text-[#7a4a08]">{trend}/9</b></span>
            <span className="ink">{t('suspicion')} <b className="text-[#8c2b1e]">{suspicion}/9</b></span>
          </div>
          <p className="mt-4 text-center text-sm leading-6 ink-soft">{t('hiddenNote')}</p>
        </div>
        </div>
      </div>

      {children}

      <div className="flex flex-wrap gap-3">
        <button onClick={onCopy} className="btn-wood min-w-0 flex-1 basis-full px-3 py-3.5 text-base">
          {copied ? t('copied') : t('copy')}
        </button>
        <button onClick={onSaveImage} disabled={saving} className="btn-ghost flex-1 px-4 py-2.5 text-sm">{saving ? t('saving') : t('saveImg')}</button>
        <button onClick={onCopyLink} className="btn-ghost flex-1 px-4 py-2.5 text-sm">{linkCopied ? t('linkCopied') : t('copyLink')}</button>
        <button onClick={onReset} className="btn-ghost flex-1 px-4 py-2.5 text-sm">{t('again')}</button>
      </div>
      {question && <p className="text-center text-xs text-amber-100/40">{t('asked', { q: question })}</p>}
    </section>
  )
}
