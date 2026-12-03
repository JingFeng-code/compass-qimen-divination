// Decorative Taoist talismans (fu), drawn inline. Design elements inspired by Taiwanese temple culture.
// They are not working charms and carry no meaning for the reading. All are aria-hidden.
const INK = '#b3261a'
const PAPER = '#ecc94b'
// Colour sets for the gate talismans (paper gradient, edge, ink, burn glow). `paper` is the original yellow strip.
const THEMES = {
  paper: { paper: ['#d9b23a', PAPER, '#d3a82f'], edge: '#8a6a1a', ink: INK, glow: ['#d6fff6', '#4fd6d0', '#2a8fc9'] },
  kai: { paper: ['#e0b52e', '#fff0a0', '#d6a21e'], edge: '#7a5410', ink: '#9a2a10', glow: ['#fff6c0', '#ffd24a', '#e89a10'] },
  xiu: { paper: ['#1b3a78', '#3566b6', '#183266'], edge: '#9fc4f0', ink: '#d9edff', glow: ['#e0f4ff', '#6aaaf0', '#2a5ac9'] },
  sheng: { paper: ['#2a8236', '#5ec65c', '#27742f'], edge: '#164e1c', ink: '#f0fff0', glow: ['#e0ffd8', '#6ee060', '#2aa030'] },
  shang: { paper: ['#b02416', '#e44c32', '#9a1c10'], edge: '#5a0c06', ink: '#fff0d0', glow: ['#fff0c8', '#ff7a3a', '#d82a10'], mark: 'crack' },
  du: { paper: ['#444a52', '#6e7680', '#3a4048'], edge: '#1c2026', ink: '#111418', glow: ['#cfd6de', '#7a838e', '#3a4048'], mark: 'bar' },
  jing: { paper: ['#e0620f', '#ffb347', '#d2540a'], edge: '#7a2c06', ink: '#6e1604', glow: ['#fff0c0', '#ffa030', '#e04a0a'] },
  jing2: { paper: ['#6446bd', '#ece6ff', '#5638a6'], edge: '#2e1a78', ink: '#2a1470', glow: ['#ffffff', '#b8a0ff', '#6a48d8'] },
}
// One talisman per gate: glyph, trigram of its palace, theme. Death keeps the torn yellow strip with blue ghost fire.
export const GATE_TALISMAN = {
  開: { chars: ['開'], tri: 'qian', theme: 'kai' },
  休: { chars: ['水'], tri: 'kan', theme: 'xiu' },
  生: { chars: ['生'], tri: 'gen', theme: 'sheng' },
  傷: { chars: ['傷'], tri: 'zhen', theme: 'shang', torn: true },
  杜: { chars: ['杜'], tri: 'xun', theme: 'du' },
  景: { chars: ['火'], tri: 'li', theme: 'jing' },
  驚: { chars: ['雷'], tri: 'dui', theme: 'jing2' },
  死: { chars: ['鎮'], tri: 'kun', theme: 'paper', torn: true },
}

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
export function Talisman({ chars = ['敕', '令'], tri = 'qian', torn = false, cord = 0, className = '', theme = 'paper' }) {
  const th = THEMES[theme] || THEMES.paper
  const INK = th.ink
  const pid = `${theme}${torn ? 't' : 'n'}`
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
        <linearGradient id={`fu-p${pid}`} x1="0" x2="1">
          <stop offset="0" stopColor={th.paper[0]} />
          <stop offset="0.5" stopColor={th.paper[1]} />
          <stop offset="1" stopColor={th.paper[2]} />
        </linearGradient>
      </defs>
      <line x1="24" y1={-cord} x2="24" y2="8" stroke="#c9a24a" strokeWidth="1.2" />
      <path d={edge} fill={`url(#fu-p${pid})`} stroke={th.edge} strokeWidth="0.6" />
      <rect x="5" y="8" width="38" height="4" fill={INK} />
      <path d="M12 17 Q24 13 36 17 M12 22 Q24 18 36 22" fill="none" stroke={INK} strokeWidth="1.1" />
      <g fill={INK} fontFamily={GLYPH_FONT} fontSize={size} textAnchor="middle" fontWeight="700">
        {chars.map((c, i) => <text key={i} x="24" y={y0 + i * step}>{c}</text>)}
      </g>
      <Trigram kind={tri} x={14} y={bottom - 16} color={INK} />
      {th.mark === 'crack' && <path d="M43 40 L31 58 L36 60 L21 82 L27 84 L5 108" fill="none" stroke="#2a0805" strokeWidth="2.2" />}
      {th.mark === 'bar' && (
        <g>
          <rect x="3" y="58" width="42" height="9" fill="#14171b" stroke="#8c949e" strokeWidth="0.8" />
          <rect x="19" y="52" width="10" height="21" rx="2" fill="#2a2f36" stroke="#8c949e" strokeWidth="0.8" />
          <circle cx="24" cy="62.5" r="2" fill="#8c949e" />
        </g>
      )}
      {!torn && <rect x="5" y={bottom - 4} width="38" height="4" fill={INK} />}
      {!torn && (
        <g stroke={INK} strokeWidth="1.3" fill="none">
          <line x1="18" y1={bottom} x2="16" y2="131" /><line x1="24" y1={bottom} x2="24" y2="133" /><line x1="30" y1={bottom} x2="32" y2="131" />
        </g>
      )}
      {torn && <rect className="fu-burn" x="3" y={bottom - 12} width="42" height="18" rx="9" fill={`url(#fu-burn-${theme})`} />}
      {torn && (
        <defs>
          <radialGradient id={`fu-burn-${theme}`} cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor={th.glow[0]} stopOpacity="0.95" />
            <stop offset="0.5" stopColor={th.glow[1]} stopOpacity="0.7" />
            <stop offset="1" stopColor={th.glow[2]} stopOpacity="0" />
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

// Marker for a void palace (xun kong): a pale grey-blue paper tag with swallow-tail ends, dust specks and the glyph 空.
// Deliberately unlike the gate talismans (hanging yellow or coloured strips) and the red square seal.
export function SealStamp({ className = '' }) {
  return (
    <svg className={`fu-stamp ${className}`} viewBox="0 0 64 36" aria-hidden="true" focusable="false">
      <g transform="rotate(-9 32 18)">
        <path d="M2 6 H62 L57 18 L62 30 H2 L7 18 Z" fill="#c6d1db" stroke="#7d8c9a" strokeWidth="1" strokeDasharray="3 2" />
        <ellipse cx="22" cy="24" rx="14" ry="4" fill="#9fb0bf" opacity="0.35" />
        <g fill="#6f7f8e" opacity="0.55">
          <circle cx="13" cy="11" r="0.9" /><circle cx="49" cy="25" r="1" /><circle cx="42" cy="10" r="0.7" /><circle cx="54" cy="16" r="0.8" /><circle cx="19" cy="27" r="0.8" />
        </g>
        <text x="32" y="25" fill="#3e4a56" fontFamily={GLYPH_FONT} fontSize="19" textAnchor="middle" fontWeight="700">空</text>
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
