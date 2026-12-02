// 九格條狀量表：大勢（金→綠）、猜忌（琥珀→赤紅）。格子依序亮起。
export default function Gauge({ label, value, kind, words }) {
  const word = words[value <= 3 ? 0 : value <= 6 ? 1 : 2]
  return (
    <div>
      <div className="mb-1.5 flex items-baseline justify-between">
        <span className="text-sm tracking-widest text-amber-100/80">{label}</span>
        <span>
          <b className="text-xl text-amber-200">{value}</b>
          <span className="text-xs text-amber-100/50"> / 9 · {word}</span>
        </span>
      </div>
      <div className="flex gap-1" role="meter" aria-label={label} aria-valuemin={1} aria-valuemax={9} aria-valuenow={value}>
        {Array.from({ length: 9 }, (_, i) => {
          const on = i < value
          const hue = kind === 'trend' ? 42 + i * 10 : 40 - i * 4.5
          return (
            <span
              key={i}
              className={`h-3.5 flex-1 rounded-sm ${on ? 'gauge-cell' : ''}`}
              style={{
                background: on ? `hsl(${hue} 78% 50%)` : 'rgba(255,255,255,0.07)',
                boxShadow: on ? `0 0 8px hsl(${hue} 80% 50% / 0.55)` : 'none',
                animationDelay: `${i * 70}ms`,
              }}
            />
          )
        })}
      </div>
    </div>
  )
}
