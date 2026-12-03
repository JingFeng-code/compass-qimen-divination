// Decorative Taoist talismans (fu), drawn inline. Design elements inspired by Taiwanese temple culture.
// They are not working charms and carry no meaning for the reading. All are aria-hidden.
const INK = '#b3261a'
const PAPER = '#ecc94b'
const GLYPH_FONT = '"Ma Shan Zheng", "Noto Serif TC", serif'

// Three-line trigram: true = solid line, false = broken line.
const TRIGRAMS = { qian: [1, 1, 1], kun: [0, 0, 0], zhen: [0, 0, 1], xun: [1, 1, 0], kan: [0, 1, 0], li: [1, 0, 1], gen: [1, 0, 0], dui: [0, 1, 1] }
export const TRIGRAM_KEYS = Object.keys(TRIGRAMS)

function Trigram({ kind, x, y, w = 20, gap = 4, h = 2.4, color = INK }) {
  return (
    <g fill={color}>
      {TRIGRAMS[kind].map((solid, i) => (
        solid
          ? <rect key={i} x={x} y={y + i * gap} width={w} height={h} />
          : <g key={i}><rect x={x} y={y + i * gap} width={w * 0.42} height={h} /><rect x={x + w * 0.58} y={y + i * gap} width={w * 0.42} height={h} /></g>
      ))}
    </g>
  )
}

// A hanging yellow paper strip: red bars, cinnabar glyphs, trigram, tassel. `torn` gives a ragged lower edge
// with a blue burning edge (the burn is a gradient strip whose opacity pulses, set in CSS by .fu-burn).
export function Talisman({ chars = ['敕', '令'], tri = 'qian', torn = false, cord = 0, className = '' }) {
  const n = chars.length
  const size = n >= 4 ? 13 : n === 3 ? 17 : 24
  const step = n >= 4 ? 15 : n === 3 ? 19 : 26
  const y0 = 38
  const bottom = torn ? 112 : 116
  const edge = torn
    ? `M5 8 H43 V${bottom - 8} L39 ${bottom} L34 ${bottom - 7} L29 ${bottom + 3} L23 ${bottom - 6} L17 ${bottom + 2} L11 ${bottom - 8} L5 ${bottom - 2} Z`
    : `M5 8 H43 V${bottom} H5 Z`
  return (
    <svg className={`fu ${className}`} viewBox={`0 ${-cord} 48 ${134 + cord}`} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`fu-p${torn ? 't' : 'n'}`} x1="0" x2="1">
          <stop offset="0" stopColor="#d9b23a" />
          <stop offset="0.5" stopColor={PAPER} />
          <stop offset="1" stopColor="#d3a82f" />
        </linearGradient>
      </defs>
      <line x1="24" y1={-cord} x2="24" y2="8" stroke="#c9a24a" strokeWidth="1.2" />
      <path d={edge} fill={`url(#fu-p${torn ? 't' : 'n'})`} stroke="#8a6a1a" strokeWidth="0.6" />
      <rect x="5" y="8" width="38" height="4" fill={INK} />
      <path d="M12 17 Q24 13 36 17 M12 22 Q24 18 36 22" fill="none" stroke={INK} strokeWidth="1.1" />
      <g fill={INK} fontFamily={GLYPH_FONT} fontSize={size} textAnchor="middle" fontWeight="700">
        {chars.map((c, i) => <text key={i} x="24" y={y0 + i * step}>{c}</text>)}
      </g>
      <Trigram kind={tri} x={14} y={bottom - 16} />
      {!torn && <rect x="5" y={bottom - 4} width="38" height="4" fill={INK} />}
      {!torn && (
        <g stroke={INK} strokeWidth="1.3" fill="none">
          <line x1="18" y1={bottom} x2="16" y2="131" /><line x1="24" y1={bottom} x2="24" y2="133" /><line x1="30" y1={bottom} x2="32" y2="131" />
        </g>
      )}
      {torn && <rect className="fu-burn" x="3" y={bottom - 12} width="42" height="18" rx="9" fill="url(#fu-burn-g)" />}
      {torn && (
        <defs>
          <radialGradient id="fu-burn-g" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#d6fff6" stopOpacity="0.95" />
            <stop offset="0.5" stopColor="#4fd6d0" stopOpacity="0.7" />
            <stop offset="1" stopColor="#2a8fc9" stopOpacity="0" />
          </radialGradient>
        </defs>
      )}
    </svg>
  )
}

// Square carved seal in cinnabar with cream glyphs (the red 敕令 seal on the slip).
export function ChiSeal({ className = '' }) {
  return (
    <svg className={`fu-seal ${className}`} viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <rect x="2" y="2" width="44" height="44" rx="4" fill="#a82a1c" stroke="#7a1a10" strokeWidth="1.5" />
      <rect x="6" y="6" width="36" height="36" rx="2" fill="none" stroke="#f0d8a0" strokeWidth="1.2" />
      <g fill="#f6e3b0" fontFamily={GLYPH_FONT} fontSize="17" textAnchor="middle" fontWeight="700">
        <text x="24" y="21">敕</text><text x="24" y="38">令</text>
      </g>
    </svg>
  )
}

// Small sealing stamp for a void palace: a short paper strip tilted across the tile, with the glyph 封.
export function SealStamp({ className = '' }) {
  return (
    <svg className={`fu-stamp ${className}`} viewBox="0 0 40 40" aria-hidden="true" focusable="false">
      <g transform="rotate(-14 20 20)">
        <rect x="3" y="11" width="34" height="18" fill={PAPER} stroke="#8a6a1a" strokeWidth="0.8" />
        <rect x="3" y="11" width="34" height="3" fill={INK} />
        <rect x="3" y="26" width="34" height="3" fill={INK} />
        <text x="20" y="25" fill={INK} fontFamily={GLYPH_FONT} fontSize="12" textAnchor="middle" fontWeight="700">封</text>
      </g>
    </svg>
  )
}

// Ring of the eight trigrams for the jiaobei panel. Static; it is drawn behind the blocks.
export function BaguaRing({ className = '' }) {
  const order = ['qian', 'dui', 'li', 'zhen', 'kun', 'gen', 'kan', 'xun']
  return (
    <svg className={`bagua-ring ${className}`} viewBox="-60 -60 120 120" aria-hidden="true" focusable="false">
      <circle r="56" fill="none" stroke="#e0b858" strokeWidth="1" strokeDasharray="1.5 3" />
      <circle r="30" fill="none" stroke="#e0b858" strokeWidth="0.8" />
      {order.map((k, i) => (
        <g key={k} transform={`rotate(${i * 45}) translate(0 -43)`}>
          <Trigram kind={k} x={-7} y={-4} w={14} gap={3.2} h={1.8} color="#e0b858" />
        </g>
      ))}
    </svg>
  )
}
