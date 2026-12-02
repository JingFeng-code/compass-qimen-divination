import { useRef } from 'react'
import { FACINGS, ZHI } from '../qimen/data.js'
import { useLang } from '../i18n.jsx'
import { dirName, dirShort } from '../qimen/labels.js'

// 可互動圓形羅盤：金屬外框、24 刻度、十二地支環、八方位圓鈕、指針（走最短路徑）。
// 點方位鈕、拖曳盤面或拉滑桿皆即時更新。angle: 0-359（0=北，順時針）。
const C = 150
const rad = (deg) => ((deg - 90) * Math.PI) / 180
const pt = (deg, r) => [C + r * Math.cos(rad(deg)), C + r * Math.sin(rad(deg))]

export default function CompassDial({ angle, onAngle, facing }) {
  const { lang, t } = useLang()
  const svgRef = useRef(null)
  const dragging = useRef(false)

  // 指針用「展開角度」避免 359→0 時繞遠路
  const unwrapped = useRef(angle)
  const prevMod = useRef(angle)
  const delta = ((angle - prevMod.current + 540) % 360) - 180
  unwrapped.current += delta
  prevMod.current = angle

  function angleFromEvent(e) {
    const r = svgRef.current.getBoundingClientRect()
    const x = e.clientX - (r.left + r.width / 2)
    const y = e.clientY - (r.top + r.height / 2)
    return Math.round(((Math.atan2(x, -y) * 180) / Math.PI + 360) % 360) % 360
  }
  function down(e) {
    if (e.target.closest('[data-dir]')) return
    dragging.current = true
    e.currentTarget.setPointerCapture(e.pointerId)
    onAngle(angleFromEvent(e))
  }
  function move(e) { if (dragging.current) onAngle(angleFromEvent(e)) }
  function up() { dragging.current = false }

  return (
    <div className="flex flex-col items-center gap-3">
      <svg
        ref={svgRef} viewBox="0 0 300 300" className="w-full max-w-[19rem] touch-none select-none"
        role="img" aria-label={`${t('dialAria')}: ${dirName(facing, lang)} ${angle}°`}
        onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}
      >
        <defs>
          <linearGradient id="bezel" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#f3d98a" /><stop offset="0.5" stopColor="#9a7430" /><stop offset="1" stopColor="#e2bd62" />
          </linearGradient>
          <radialGradient id="face" cx="50%" cy="45%" r="60%">
            <stop offset="0" stopColor="#33271a" /><stop offset="1" stopColor="#17110a" />
          </radialGradient>
          <filter id="needle-shadow" x="-30%" y="-30%" width="160%" height="160%">
            <feDropShadow dx="1.5" dy="2.5" stdDeviation="2" floodColor="#000" floodOpacity="0.6" />
          </filter>
        </defs>

        <circle cx={C} cy={C} r="142" fill="url(#face)" stroke="url(#bezel)" strokeWidth="6" />
        <circle cx={C} cy={C} r="134" fill="none" stroke="#5a4620" strokeWidth="1" />
        <circle cx={C} cy={C} r="98" fill="none" stroke="#4a3a22" strokeWidth="1" />

        {/* 十二地支環：子=北(0°)，每 30° 一字 */}
        {ZHI.map((z, i) => {
          const [x, y] = pt(i * 30, 123)
          return <text key={z} x={x} y={y + 4} textAnchor="middle" fontSize="12" fill="#b99a58" opacity="0.85">{z}</text>
        })}

        {/* 24 刻度（每 15°），八方位為長刻度 */}
        {Array.from({ length: 24 }, (_, i) => {
          const deg = i * 15
          const major = deg % 45 === 0
          const [x1, y1] = pt(deg, 111)
          const [x2, y2] = pt(deg, major ? 99 : 105)
          return <line key={deg} x1={x1} y1={y1} x2={x2} y2={y2} stroke={major ? '#e0b858' : '#8a6a33'} strokeWidth={major ? 2.4 : 1} />
        })}

        {/* 八方位圓鈕 */}
        {FACINGS.map((f, i) => {
          const deg = i * 45
          const [x, y] = pt(deg, 76)
          const active = f === facing
          return (
            <g key={f} data-dir={f} role="button" tabIndex={0} aria-label={`${t('c3Title')}: ${dirName(f, lang)}`} aria-pressed={active}
              onClick={() => onAngle(deg)}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onAngle(deg) } }}
              className="cursor-pointer outline-none">
              <circle cx={x} cy={y} r="17" fill={active ? '#a9751f' : '#2b2113'} stroke={active ? '#f6d77a' : '#5a4620'} strokeWidth="2" />
              <text x={x} y={y + 5} textAnchor="middle" fontSize={lang === 'en' ? 12 : f.length > 1 ? 11 : 14} fontWeight="bold" fill={active ? '#14100c' : '#d0b878'}>{dirShort(f, lang)}</text>
            </g>
          )
        })}

        {/* 指針：只畫在方位鈕內圈，避免蓋住鈕上的字 */}
        <g style={{ transform: `rotate(${unwrapped.current}deg)`, transformOrigin: `${C}px ${C}px`, transition: 'transform .35s cubic-bezier(.2,.8,.2,1)' }} filter="url(#needle-shadow)" pointerEvents="none">
          <polygon points={`${C},${C - 56} ${C - 7},${C} ${C + 7},${C}`} fill="#d6322a" />
          <polygon points={`${C},${C + 56} ${C - 7},${C} ${C + 7},${C}`} fill="#d8cfb4" />
        </g>
        <circle cx={C} cy={C} r="8" fill="url(#bezel)" stroke="#3a2a10" strokeWidth="1.5" />
        <circle cx={C} cy={C} r="2.5" fill="#14100c" />
        {/* 面朝方向的外環指示點（紅），讓指向清楚且不遮字 */}
        {(() => {
          const [x, y] = pt(angle, 106)
          return <circle cx={x} cy={y} r="4.5" fill="#e23b30" stroke="#ffd9b0" strokeWidth="1.2" style={{ transition: 'cx .35s, cy .35s' }} pointerEvents="none" />
        })()}
      </svg>

      <div className="flex w-full max-w-sm items-center gap-2">
        <span className="text-xs text-amber-100/50">0°</span>
        <input type="range" min="0" max="359" value={angle} onChange={(e) => onAngle(Number(e.target.value))}
          className="h-2 w-full accent-amber-500" aria-label={t('slider')} />
        <span className="text-xs text-amber-100/50">359°</span>
      </div>
      <p className="text-amber-200/80">
        {t('facingBadge')} <b className="font-brush text-2xl text-amber-300">{facing}</b>{lang === 'en' && <span className="ml-1 text-sm text-amber-100/80">{dirName(facing, lang)}</span>}
        <span className="ml-2 font-mono text-sm text-amber-100/70">{String(angle).padStart(3, '0')}°</span>
      </p>
    </div>
  )
}

