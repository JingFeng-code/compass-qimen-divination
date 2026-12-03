// 籤筒：朱漆竹筒，內插竹籤。shaking 時整筒搖晃、籤條上下錯動（reduced-motion 時靜止，見 index.css）。
export default function SlipTube({ shaking }) {
  const sticks = [
    { x: 38, h: 34, tip: 0 }, { x: 48, h: 44, tip: 1 }, { x: 58, h: 30, tip: 0 },
    { x: 68, h: 48, tip: 1 }, { x: 78, h: 36, tip: 0 },
  ]
  return (
    // 每支竹籤放在自己的 HTML 層上，動畫只作用於該層（compositor）；
    // 若直接動畫 SVG 內的 <g>，每一幀都會重算 SVG 版面與重繪。
    <div className={`relative mx-auto h-40 w-32 ${shaking ? 'tube-shake' : ''}`} aria-hidden="true">
      <span className="tube-smoke" />
      {sticks.map((s, i) => (
        <span key={i} className="tube-stick absolute inset-0 block" style={{ animationDelay: `${i * 90}ms` }}>
          <svg viewBox="0 0 120 150" className="h-full w-full">
            <defs>
              <linearGradient id={`tube-bamboo-${i}`} x1="0" x2="1">
                <stop offset="0" stopColor="#e9d49a" /><stop offset="1" stopColor="#c9a95f" />
              </linearGradient>
            </defs>
            <g transform={`rotate(${(i - 2) * 4} ${s.x} 70)`}>
              <rect x={s.x - 3} y={70 - s.h} width="6" height={s.h + 20} rx="2" fill={`url(#tube-bamboo-${i})`} stroke="#8a6a2c" strokeWidth="0.6" />
              <rect x={s.x - 3} y={70 - s.h} width="6" height="9" rx="2" fill={s.tip ? '#b8392b' : '#8c2b1e'} />
            </g>
          </svg>
        </span>
      ))}
      <svg viewBox="0 0 120 150" className="absolute inset-0 h-full w-full">
        <defs>
          <linearGradient id="tube-lacquer" x1="0" x2="1">
            <stop offset="0" stopColor="#6d1a10" /><stop offset="0.35" stopColor="#b8392b" />
            <stop offset="0.55" stopColor="#a02a1c" /><stop offset="1" stopColor="#5a140c" />
          </linearGradient>
        </defs>
        <path d="M26 66 H94 L90 138 Q60 148 30 138 Z" fill="url(#tube-lacquer)" stroke="#d9a441" strokeWidth="1.5" />
        <rect x="24" y="62" width="72" height="9" rx="3" fill="#d9a441" />
        <rect x="29" y="126" width="62" height="7" rx="3" fill="#d9a441" />
        <ellipse cx="42" cy="100" rx="4" ry="24" fill="#fff" opacity="0.1" />
        <text x="60" y="108" textAnchor="middle" fontSize="30" fill="#f6dc9a" fontFamily='"Ma Shan Zheng","Noto Serif TC",serif'>籤</text>
      </svg>
    </div>
  )
}
