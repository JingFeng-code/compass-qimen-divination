import { useLang } from '../i18n.jsx'

// 三步進度條：current = 0 | 1 | 2
export default function Steps({ current }) {
  const { t } = useLang()
  const STEPS = t('steps')
  return (
    <ol className="mx-auto mb-7 flex max-w-xl items-center justify-center text-sm" aria-label="Progress">
      {STEPS.map((s, i) => {
        const done = i < current
        const now = i === current
        return (
          <li key={s} className="flex items-center" aria-current={now ? 'step' : undefined}>
            <span
              className={`flex h-7 w-7 items-center justify-center rounded-full border text-xs font-bold ${
                now ? 'border-[#d9a441] bg-gradient-to-b from-[#b3382a] to-[#8c2417] text-[#ffe9b8] shadow-[0_0_10px_rgba(190,60,40,.6)]'
                  : done ? 'border-amber-500/70 bg-amber-700/50 text-amber-100'
                  : 'border-amber-900/60 text-amber-100/35'
              }`}
            >
              {done ? '✓' : i + 1}
            </span>
            <span className={`ml-2 tracking-widest ${now ? 'text-amber-200' : 'hidden sm:inline'} ${done ? 'text-amber-100/70' : 'text-amber-100/35'}`}>{s}</span>
            {i < STEPS.length - 1 && <span className={`mx-2 h-px w-6 sm:mx-3 sm:w-16 ${done ? 'bg-amber-500/60' : 'bg-amber-900/50'}`} />}
          </li>
        )
      })}
    </ol>
  )
}
