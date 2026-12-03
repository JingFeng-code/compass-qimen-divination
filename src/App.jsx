import { useState, useRef, useEffect } from 'react'
import { useMemo } from 'react'
import { castQimen, compareFacings, dayGanzhi, shichenIndex } from './qimen/engine.js'
import { settleSlip } from './qimen/jiaobei.js'
import { makeCipher, makeAiPrompt } from './qimen/cipher.js'
import { DOOR_FX, POEMS, FACINGS, ZHI, SHICHEN_NAMES } from './qimen/data.js'
import { ZHI_EN, dirName, gateName, gateNote, quality, gradeName } from './qimen/labels.js'
import { buildLink, readHash, slipToBlob, downloadBlob } from './share.js'
import { useLang } from './i18n.jsx'
import PoemCard from './components/PoemCard.jsx'
import { NightLayer, HeaderTalismans } from './components/Night.jsx'
import CompassDial from './components/CompassDial.jsx'
import Board, { RING_ORDER, DOOR_BY_DIR } from './components/Board.jsx'
import Gauge from './components/Gauge.jsx'
import Steps from './components/Steps.jsx'
import Analysis from './components/Analysis.jsx'
import FacingCompare from './components/FacingCompare.jsx'
import JiaobeiStep from './components/JiaobeiStep.jsx'
import SlipTube from './components/SlipTube.jsx'

const facingFromAngle = (a) => FACINGS[Math.round((((a % 360) + 360) % 360) / 45) % 8]

function buildCast({ ts, lat, lon, angle, question, tz }) {
  const date = new Date(ts * 1000)
  const c = castQimen({ date, lat, lon, facing: facingFromAngle(angle), question, tzOffsetMin: tz })
  return { ...c, cipher: makeCipher(c), angle, compare: compareFacings({ date, lat, lon, question, tzOffsetMin: tz }) }
}

function Card({ n, title, hint, children }) {
  return (
    <section className="panel p-5">
      <h2 className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1">
        <span className="cinnabar-dot">{n}</span>
        <span className="text-base font-bold tracking-widest text-amber-200">{title}</span>
        {hint && <span className="text-xs text-amber-100/45">{hint}</span>}
      </h2>
      {children}
    </section>
  )
}

function LangToggle() {
  const { lang, setLang, t } = useLang()
  const base = 'px-3 py-1 text-xs font-bold tracking-wider transition-colors'
  return (
    <div className="absolute right-4 top-4 flex overflow-hidden rounded-full border border-amber-600/50 bg-[#2a0f09]/85" role="group" aria-label={t('toggleAria')}>
      <button onClick={() => setLang('en')} aria-pressed={lang === 'en'} className={`${base} ${lang === 'en' ? 'bg-amber-600 text-[#14100c]' : 'text-amber-200/70 hover:text-amber-100'}`}>EN</button>
      <button onClick={() => setLang('zh')} aria-pressed={lang === 'zh'} className={`${base} ${lang === 'zh' ? 'bg-amber-600 text-[#14100c]' : 'text-amber-200/70 hover:text-amber-100'}`}>中</button>
    </div>
  )
}

// 起局前的即時時鐘：自己持有 now，每秒只重繪這一小塊，不牽動整個 App（九宮盤、分析、CSS 動畫）。
function LiveClock() {
  const { lang, t } = useLang()
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(id)
  }, [])
  const dg = dayGanzhi(now)
  const sc = shichenIndex(now)
  const locale = lang === 'en' ? 'en-GB' : 'zh-TW'
  return (
    <div className="flex flex-wrap items-end justify-between gap-3">
      <div>
        <p className="font-mono text-4xl tracking-wider text-amber-200">
          {now.toLocaleTimeString(locale, { hour12: false })}
        </p>
        <p className="mt-1 text-xs text-amber-100/55">{now.toLocaleDateString(locale, { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' })}</p>
      </div>
      <p className="text-right text-sm text-amber-100/75">
        <span className="font-brush text-2xl text-amber-300">{dg.gan}{dg.zhi}</span> {t('dayWord')}<br />
        {lang === 'en' ? t('hourOf', { zhi: `${ZHI_EN[sc]} ${ZHI[sc]}` }) : `${ZHI[sc]}時 · ${SHICHEN_NAMES[sc]}`}
      </p>
    </div>
  )
}

export default function App() {
  const { lang, t } = useLang()
  const [boot] = useState(() => readHash()) // 分享連結：直接重現同一局

  const [lat, setLat] = useState(boot ? boot.lat : 25.03)
  const [lon, setLon] = useState(boot ? boot.lon : 121.57)
  const [geoSource, setGeoSource] = useState(boot ? 'manual' : 'default')
  const [angle, setAngle] = useState(boot ? boot.angle : 180)
  const [question, setQuestion] = useState(boot ? boot.question : '')
  const [cast, setCast] = useState(() => (boot ? buildCast(boot) : null))
  const [jb, setJb] = useState(boot ? boot.j : 0) // 擲筊次數（顯示時由 settleSlip 截到停止點）
  const [stage, setStage] = useState(boot ? (boot.j ? 'poem' : 'plate') : 'setup') // setup | casting | plate | poem
  const [scanDoor, setScanDoor] = useState(null)
  const [copied, setCopied] = useState(false)
  const [linkCopied, setLinkCopied] = useState(false)
  const [saving, setSaving] = useState(false)
  const [facingSource, setFacingSource] = useState('manual')
  const [pending, setPending] = useState(null) // 搖籤過場中的盤（逐項揭示輸入）
  const [revealN, setRevealN] = useState(0)
  const castRef = useRef(cast)
  const timerRef = useRef(null)
  const revealTimerRef = useRef(null)
  const skipRef = useRef(null)

  useEffect(() => () => { clearTimeout(timerRef.current); clearInterval(revealTimerRef.current) }, [])

  // 目前顯示的籤：依擲筊次數換籤；匯出、複製、連結一律用這個盤
  const view = useMemo(() => (cast ? settleSlip(cast, jb) : null), [cast, jb])
  castRef.current = view

  const facing = facingFromAngle(angle)

  function useMyLocation() {
    if (!navigator.geolocation) { setGeoSource('unsupported'); return }
    setGeoSource('locating')
    navigator.geolocation.getCurrentPosition(
      (p) => {
        setLat(Number(p.coords.latitude.toFixed(4)))
        setLon(Number(p.coords.longitude.toFixed(4)))
        setGeoSource('device')
      },
      () => setGeoSource('denied')
    )
  }

  function enableCompass() {
    const handler = (e) => {
      const a = e.webkitCompassHeading != null ? e.webkitCompassHeading : (e.alpha != null ? 360 - e.alpha : null)
      if (a == null) return
      setAngle(Math.round(((a % 360) + 360) % 360) % 360)
      setFacingSource('device')
    }
    if (typeof DeviceOrientationEvent !== 'undefined' &&
        typeof DeviceOrientationEvent.requestPermission === 'function') {
      DeviceOrientationEvent.requestPermission()
        .then((r) => { if (r === 'granted') { window.addEventListener('deviceorientation', handler, true); setFacingSource('device') } })
        .catch(() => setFacingSource('denied'))
    } else if (typeof DeviceOrientationEvent !== 'undefined') {
      window.addEventListener('deviceorientationabsolute', handler, true)
      window.addEventListener('deviceorientation', handler, true)
      setFacingSource('device_try')
    } else {
      setFacingSource('unsupported')
    }
  }

  function linkFor(c) {
    return buildLink({ ts: c.time.timestamp, lat: c.geo.lat, lon: c.geo.lon, angle: c.angle, question, tz: c.time.tzOffsetMin, j: c.jiaobei ? c.jiaobei.n : 0 })
  }

  function throwBlocks() {
    if (!view || view.jiaobei.done) return
    const n = view.jiaobei.n + 1
    setJb(n)
    try { history.replaceState(null, '', linkFor(settleSlip(cast, n))) } catch { /* ignore */ }
  }

  // 起局：先以「當下時間戳」算出結果，再用過場掃描繞盤一圈、減速停在落門
  function doCast() {
    const full = buildCast({ ts: Math.floor(Date.now() / 1000), lat, lon, angle, question, tz: new Date().getTimezoneOffset() })
    castRef.current = full
    setJb(0)
    const reveal = () => {
      clearTimeout(timerRef.current); clearInterval(revealTimerRef.current)
      skipRef.current = null
      setScanDoor(null); setPending(null); setCast(full); setStage('plate')
      try { history.replaceState(null, '', linkFor(full)) } catch { /* ignore */ }
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { reveal(); return }

    skipRef.current = reveal
    setCast(null)
    setPending(full)
    setRevealN(0)
    clearInterval(revealTimerRef.current)
    let n = 0
    revealTimerRef.current = setInterval(() => { n += 1; setRevealN(n); if (n >= 4) clearInterval(revealTimerRef.current) }, 650)
    setStage('casting')
    const target = RING_ORDER.indexOf(full.door)
    const total = 16 + target + 1 // 繞兩圈再走到落門，最後一步恰為落門
    let step = 0
    const tick = () => {
      setScanDoor(RING_ORDER[step % 8])
      step += 1
      if (step >= total) { timerRef.current = setTimeout(reveal, 550); return }
      timerRef.current = setTimeout(tick, 55 + Math.pow(step / total, 3) * 230)
    }
    tick()
  }

  function reset() {
    clearTimeout(timerRef.current)
    clearInterval(revealTimerRef.current)
    setPending(null)
    setCast(null)
    setScanDoor(null)
    castRef.current = null
    setJb(0)
    setStage('setup')
    setCopied(false)
    try { history.replaceState(null, '', location.pathname) } catch { /* ignore */ }
  }

  async function writeClipboard(text) {
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      const ta = document.createElement('textarea')
      ta.value = text
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      ta.remove()
    }
  }

  async function copyAll() {
    const c = castRef.current
    if (!c) return
    await writeClipboard(makeAiPrompt(c, c.cipher, question, lang))
    setCopied(true)
    setTimeout(() => setCopied(false), 2500)
  }

  async function copyLink() {
    const c = castRef.current
    if (!c) return
    await writeClipboard(linkFor(c))
    setLinkCopied(true)
    setTimeout(() => setLinkCopied(false), 2500)
  }

  async function saveImage() {
    const c = castRef.current
    if (!c || saving) return
    setSaving(true)
    try {
      const blob = await slipToBlob(c, lang)
      if (blob) downloadBlob(blob, `qimen-slip-${c.poem.id}.png`)
    } finally {
      setSaving(false)
    }
  }

  const stepIndex = stage === 'setup' ? 0 : stage === 'poem' ? 2 : 1
  const facingDoor = DOOR_BY_DIR[facing]
  const ghostGate = cast && (cast.door === '死' || cast.door === '驚')
  const boardHiddenOnMobile = stage === 'setup' || stage === 'poem'

  return (
    <div className="min-h-screen text-[#e8dcc0]">
      <NightLayer />
      {ghostGate && (stage === 'plate' || stage === 'poem') && <div className="ghost-vignette" aria-hidden="true" />}
      <header className="relative px-6 pb-2 pt-14 text-center sm:pt-8">
        <LangToggle />
        <HeaderTalismans />
        <span className="lantern lantern-l" aria-hidden="true"><i className="lantern-ghost" /></span>
        <span className="lantern lantern-r" aria-hidden="true"><i className="lantern-ghost" /></span>
        <p className="text-xs tracking-[0.5em] text-amber-300/60">{t('tag')}</p>
        <h1 className="font-brush mt-1 text-3xl tracking-[0.12em] text-amber-200 sm:text-5xl sm:tracking-[0.25em]" style={{ textShadow: '0 2px 14px rgba(224,184,88,.35)' }}>
          方位經緯奇門占卜
        </h1>
        {lang === 'en' && <p className="mt-1 text-base uppercase tracking-[0.35em] text-amber-100/75 sm:text-lg">Compass Qimen Divination</p>}
        <div className="mx-auto mt-3 flex max-w-xs items-center gap-3 text-amber-500/60" aria-hidden="true">
          <span className="h-px flex-1 bg-gradient-to-r from-transparent to-amber-600/60" />
          <span>◈</span>
          <span className="h-px flex-1 bg-gradient-to-l from-transparent to-amber-600/60" />
        </div>
        <p className="mt-3 text-sm text-amber-100/55">{t('subtitle')}</p>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6">
        <Steps current={stepIndex} />

        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_25rem]">
          {/* 左欄：隨階段切換 */}
          <div className="space-y-5">
            {stage === 'setup' && (
              <>
                <Card n="1" title={t('c1Title')} hint={t('c1Hint')}>
                  <LiveClock />
                </Card>

                <Card n="2" title={t('c2Title')} hint={t('c2Hint')}>
                  <div className="flex flex-wrap items-center gap-2">
                    <label className="flex items-center gap-1.5 text-xs text-amber-100/60">{t('lat')}
                      <input type="number" step="0.0001" value={lat} onChange={(e) => { setLat(parseFloat(e.target.value) || 0); setGeoSource('manual') }}
                        className="field w-28" aria-label={t('lat')} />
                    </label>
                    <label className="flex items-center gap-1.5 text-xs text-amber-100/60">{t('lon')}
                      <input type="number" step="0.0001" value={lon} onChange={(e) => { setLon(parseFloat(e.target.value) || 0); setGeoSource('manual') }}
                        className="field w-28" aria-label={t('lon')} />
                    </label>
                    <button onClick={useMyLocation} className="btn-ghost px-3 py-1.5 text-sm">{t('useLoc')}</button>
                  </div>
                  <p className="mt-2 text-xs text-amber-100/45">{t('source')}: {t('geo_' + geoSource)}</p>
                </Card>

                <Card n="3" title={t('c3Title')} hint={t('c3Hint')}>
                  <CompassDial angle={angle} onAngle={(a) => { setAngle(a); setFacingSource('manual') }} facing={facing} />
                  <div className="mt-3 text-center">
                    <button onClick={enableCompass} className="btn-ghost px-3 py-1.5 text-xs">{t('phoneCompass')} ({t('face_' + facingSource)})</button>
                  </div>
                </Card>

                <Card n="4" title={t('c4Title')} hint={t('c4Hint')}>
                  <textarea value={question} onChange={(e) => setQuestion(e.target.value)} rows={3} placeholder={t('qPlaceholder')}
                    className="field w-full" maxLength={200} />
                </Card>

                <div className="sticky bottom-3 z-20 lg:hidden">
                  <button onClick={doCast} className="btn-seal w-full py-3.5 text-lg">{t('cast')}</button>
                </div>
              </>
            )}

            {stage === 'casting' && (
              <section className="panel p-6 sm:p-8" aria-live="polite">
                <div className="relative">
                  <SlipTube shaking />
                  <span className="candle candle-l" aria-hidden="true" /><span className="candle candle-r" aria-hidden="true" />
                  <span className="spirit-mote m1" aria-hidden="true" /><span className="spirit-mote m2" aria-hidden="true" /><span className="spirit-mote m3" aria-hidden="true" />
                </div>
                <p className="font-brush mt-2 text-center text-3xl tracking-widest text-amber-200">{t('casting')}</p>
                <p className="mb-5 mt-2 text-center text-sm text-amber-100/60">{t('castingSub')}</p>
                {pending && <Analysis cast={pending} count={revealN} stagger={99} />}
                <div className="mt-5 text-center">
                  <button onClick={() => skipRef.current && skipRef.current()} className="btn-ghost px-4 py-1.5 text-sm">{t('skip')}</button>
                </div>
              </section>
            )}

            {stage === 'plate' && cast && (
              <section className="panel animate-fade-in space-y-4 p-6">
                <p className="text-sm text-amber-100/65">
                  {t('plateInfo', {
                    gz: `${cast.time.ganzhi.gan}${cast.time.ganzhi.zhi}`, sc: ZHI[cast.time.shichen], clock: cast.time.clock,
                    lat: cast.geo.latBand, lon: cast.geo.lonBand, dir: dirName(cast.facing, lang),
                  })}
                  <span className="text-amber-100/40"> ({cast.geo.lat.toFixed(2)}, {cast.geo.lon.toFixed(2)})</span>
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-sm text-amber-100/70">{t('gateLabel')}</span>
                  <span className={`door-tile font-brush rounded-lg px-4 py-1.5 text-3xl ${DOOR_FX[cast.door]}`}>
                    <span className="relative z-[1]">{cast.door}門</span>
                  </span>
                  <span className="text-base text-amber-100">
                    {lang === 'en' ? `${gateName(cast.door, 'en')} · ` : ''}{t('gateNature')}: {quality(cast.door, lang)}
                  </span>
                </div>
                <p className="text-base leading-relaxed text-amber-100/90">{gateNote(cast.door, lang)}</p>
                <div className="rounded-lg border border-amber-500/30 bg-black/20 p-3">
                  <p className="text-base text-amber-100">
                    {t('gradeLabel')}: <b className="font-brush text-2xl text-amber-300">{cast.grade}</b>
                    {lang === 'en' && <span> · {gradeName(cast.grade, 'en')}</span>}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-amber-100/80">{t('gradeWhy')}</p>
                </div>
                <div className="rounded-lg border border-amber-600/30 bg-black/20 p-4">
                  <h3 className="mb-1 text-base font-bold tracking-widest text-amber-200">{t('an_title')}</h3>
                  <p className="mb-4 text-sm text-amber-100/70">{t('an_hint')}</p>
                  <Analysis cast={cast} stagger={4} />
                </div>
                <div className="rounded-lg border border-amber-600/30 bg-black/20 p-4">
                  <FacingCompare compare={cast.compare} chosen={cast.facing} />
                </div>
                <p className="text-sm text-amber-100/60">
                  {t('poemsAtGate', { n: POEMS.filter((p) => p.doorList.includes(cast.door)).length })}
                </p>
                <div className="flex gap-3 pt-1">
                  <button onClick={() => setStage('poem')} className="btn-seal btn-long flex-1 py-3 text-lg">{t('drawSlip')}</button>
                  <button onClick={reset} className="btn-ghost px-5 text-sm">{t('recast')}</button>
                </div>
              </section>
            )}

            {stage === 'poem' && cast && (
              <PoemCard
                cast={view} question={question} copied={copied} linkCopied={linkCopied} saving={saving}
                onCopy={copyAll} onCopyLink={copyLink} onSaveImage={saveImage} onReset={reset}
              >
                <JiaobeiStep jiaobei={view.jiaobei} onThrow={throwBlocks} />
              </PoemCard>
            )}
          </div>

          {/* 右欄：九宮盤（桌機常駐、手機於起局/盤面階段顯示） */}
          <aside className={`${boardHiddenOnMobile ? 'hidden lg:block' : 'order-first lg:order-none'}`}>
            <div className="space-y-4 lg:sticky lg:top-6">
              <div className="panel p-4">
                <h2 className="mb-3 text-center text-sm tracking-[0.4em] text-amber-300/80">{t('boardTitle')}</h2>
                <Board
                  activeDoor={cast && (stage === 'plate' || stage === 'poem') ? cast.door : null}
                  scanDoor={scanDoor}
                  facing={cast ? cast.facing : facing}
                  casting={stage === 'casting'}
                  marks={cast && (stage === 'plate' || stage === 'poem') ? cast.analysis.you : null}
                />
                {stage === 'setup' && (
                  <p className="mt-3 text-center text-xs text-amber-100/55">
                    {t('facingHint', { dir: dirName(facing, lang), gate: gateName(facingDoor, lang) })}
                  </p>
                )}
              </div>

              {cast && (stage === 'plate' || stage === 'poem') && (
                <div className="panel animate-fade-in space-y-4 p-4">
                  <Gauge label={t('trend')} value={cast.trend} kind="trend" words={t('trendWords')} />
                  <Gauge label={t('suspicion')} value={cast.suspicion} kind="suspicion" words={t('suspWords')} />
                </div>
              )}

              {stage === 'setup' && (
                <button onClick={doCast} className="btn-seal hidden w-full py-3.5 text-lg lg:block">{t('cast')}</button>
              )}
            </div>
          </aside>
        </div>

        <footer className="mt-10 border-t border-amber-900/30 pt-4 text-center text-xs leading-relaxed text-amber-100/40">
          {t('disclaimer1')}<br />
          {t('disclaimer2')}
        </footer>
      </main>
    </div>
  )
}
