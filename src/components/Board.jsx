import { DOOR_FX } from '../qimen/data.js'
import { GATE_TALISMAN, SealStamp, Talisman } from './Talisman.jsx'
import { useLang } from '../i18n.jsx'
import { GUA_EN, dirShort, gateName, gateShort, quality } from '../qimen/labels.js'

// 九宮格盤面（上北下南、左西右東，與羅盤同向）。八門依固定宮位：
// 乾開、坎休、艮生、震傷、巽杜、離景、坤死、兌驚；與引擎的「面朝→帶動門」對照表一致。
export const PALACES = [
  { dir: '西北', door: '開', gua: '乾' }, { dir: '北', door: '休', gua: '坎' }, { dir: '東北', door: '生', gua: '艮' },
  { dir: '西', door: '驚', gua: '兌' }, null, { dir: '東', door: '傷', gua: '震' },
  { dir: '西南', door: '死', gua: '坤' }, { dir: '南', door: '景', gua: '離' }, { dir: '東南', door: '杜', gua: '巽' },
]
// 繞盤一圈的順序（起局過場掃描用）
export const RING_ORDER = ['休', '生', '傷', '杜', '景', '死', '驚', '開']
export const DOOR_BY_DIR = Object.fromEntries(PALACES.filter(Boolean).map((p) => [p.dir, p.door]))

export default function Board({ activeDoor, scanDoor, facing, casting, marks }) {
  const { lang, t } = useLang()
  return (
    <div>
      <div className="grid grid-cols-3 gap-2" role="group" aria-label={t('boardTitle')}>
        {PALACES.map((p) => {
          if (!p) {
            return (
              <div key="center" className="board-center">
                {activeDoor ? (
                  <span className="font-brush leading-none" style={{ fontSize: 'clamp(1.8rem, 7vw, 2.6rem)', textShadow: '0 0 12px rgba(233,196,106,.6)' }}>{activeDoor}</span>
                ) : (
                  <span className={casting ? 'taiji-fast' : 'taiji-slow'} style={{ fontSize: 'clamp(1.8rem, 7vw, 2.4rem)' }} aria-hidden="true">☯</span>
                )}
              </div>
            )
          }
          const lit = activeDoor === p.door
          const isYou = marks && marks.you.gua === p.gua
          const isMatter = marks && marks.matter.gua === p.gua
          const isVoid = marks && marks.voidPalaces.includes(p.gua)
          const cls = ['door-tile', 'palace', lit ? DOOR_FX[p.door] : '', scanDoor === p.door ? 'scan-hit' : '', p.dir === facing ? 'palace-facing' : '', isVoid ? 'palace-void' : '', lit ? 'palace-lit' : '']
            .filter(Boolean).join(' ')
          return (
            <div key={p.dir} className={cls} aria-label={`${dirShort(p.dir, lang)} ${gateName(p.door, lang)}${lit ? ' *' : ''}${isYou ? ` ${t('mark_you')}` : ''}${isMatter ? ` ${t('mark_matter')}` : ''}${isVoid ? ` ${t('mark_void')}` : ''}`}>
              {lit && p.door === '死' && <span className="ghost-flame" aria-hidden="true" />}
              {lit && <span className={`gx gx-${GATE_TALISMAN[p.door].theme}`} aria-hidden="true" />}
              {lit && <Talisman className={p.door === '死' ? 'fu-tile fu-big' : 'fu-tile'} {...GATE_TALISMAN[p.door]} />}
              {isVoid && <span className="spirit-light" aria-hidden="true" />}
              {isVoid && <SealStamp />}
              {(isYou || isMatter || isVoid) && (
                <span className="palace-marks">
                  {isYou && <span className="mark mark-you">{t('mark_you')}</span>}
                  {isMatter && <span className="mark mark-matter">{t('mark_matter')}</span>}
                  {isVoid && <span className="mark mark-void">{t('mark_void')}</span>}
                </span>
              )}
              <span className="palace-gua">{lang === 'en' ? GUA_EN[p.gua] : p.gua} · {dirShort(p.dir, lang)}</span>
              <span className="palace-name font-brush">{p.door}</span>
              <span className="palace-q">{lang === 'en' ? gateShort(p.door, 'en') : quality(p.door, 'zh')}</span>
              {p.dir === facing && <span className="palace-badge">{t('facingBadge')}</span>}
            </div>
          )
        })}
      </div>
      <p className="mt-2 text-center text-[11px] tracking-widest text-amber-100/40">{t('boardCaption')}</p>
      {marks && <p className="mt-1 text-center text-[11px] text-amber-100/55">{t('marksCaption')}</p>}
    </div>
  )
}
