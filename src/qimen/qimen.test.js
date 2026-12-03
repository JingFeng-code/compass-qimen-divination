import { describe, it, expect } from 'vitest'
import { castQimen, fnv1a } from './engine.js'
import { makeCipher, makeAiPrompt } from './cipher.js'
import { DOORS, POEMS, POEM_TITLE_EN, SLIP_LUCK, STARS, DEITIES, FACINGS } from './data.js'
import { STRINGS } from '../i18n.jsx'
import { buildLink, readHash } from '../share.js'

// 固定的測試輸入：台北，UTC+8（tzOffsetMin = -480），2026-12-02 02:47:21 UTC = 當地 10:47:21
const BASE = { lat: 25.03, lon: 121.57, facing: '南', question: 'Should I sign?', tzOffsetMin: -480 }
const at = (ms) => new Date(Date.UTC(2026, 11, 2, 2, 47, 21) + ms)

// 簡單的可重現亂數（測試用，不依賴 Math.random）
function rng(seed) {
  let s = seed >>> 0
  return () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296)
}

describe('engine: determinism and time dependence', () => {
  it('same input always gives the same chart', () => {
    const a = castQimen({ ...BASE, date: at(0) })
    const b = castQimen({ ...BASE, date: at(0) })
    expect(b).toEqual(a)
  })

  it('reads local time from tzOffsetMin, not from the machine timezone', () => {
    const c = castQimen({ ...BASE, date: at(0) })
    expect(c.time.clock).toBe('10:47:21')
    expect(c.time.shichen).toBe(5) // 巳 09:00-11:00
    const other = castQimen({ ...BASE, date: at(0), tzOffsetMin: 300 }) // UTC-5 -> 21:47:21 (亥 hour)
    expect(other.time.clock).toBe('21:47:21')
    expect(other.time.shichen).toBe(11)
  })

  it('moving time forward changes the chart', () => {
    const seen = new Set()
    for (let i = 0; i < 60; i++) {
      const c = castQimen({ ...BASE, date: at(i * 37000) })
      seen.add(`${c.door}|${c.poem.id}`)
    }
    expect(seen.size).toBeGreaterThan(15)
  })

  it('changing facing, place or question changes the seed', () => {
    const base = castQimen({ ...BASE, date: at(0) }).seed
    expect(castQimen({ ...BASE, date: at(0), facing: '北' }).seed).not.toBe(base)
    expect(castQimen({ ...BASE, date: at(0), lat: 48.85, lon: 2.35 }).seed).not.toBe(base)
    expect(castQimen({ ...BASE, date: at(0), question: 'other' }).seed).not.toBe(base)
  })
})

describe('engine: trend and suspicion are layered, not stuck', () => {
  it('stay within 1-9, use many values, and are almost never 9/9 together', () => {
    const r = rng(7)
    const trends = new Set(), susp = new Set()
    let nineNine = 0
    const N = 600
    for (let i = 0; i < N; i++) {
      const c = castQimen({ ...BASE, date: at(Math.floor(r() * 4e8)), facing: ['北', '東', '南', '西'][i % 4] })
      expect(c.trend).toBeGreaterThanOrEqual(1); expect(c.trend).toBeLessThanOrEqual(9)
      expect(c.suspicion).toBeGreaterThanOrEqual(1); expect(c.suspicion).toBeLessThanOrEqual(9)
      trends.add(c.trend); susp.add(c.suspicion)
      if (c.trend === 9 && c.suspicion === 9) nineNine++
    }
    expect(trends.size).toBeGreaterThanOrEqual(7)
    expect(susp.size).toBeGreaterThanOrEqual(6)
    expect(nineNine / N).toBeLessThan(0.02)
  })

  it('every gate is reachable and the drawn slip belongs to that gate', () => {
    const r = rng(11)
    const gates = new Set()
    for (let i = 0; i < 800; i++) {
      const c = castQimen({ ...BASE, date: at(Math.floor(r() * 4e8)), facing: ['北', '東北', '東', '東南', '南', '西南', '西', '西北'][i % 8] })
      gates.add(c.door)
      expect(c.poem.doorList).toContain(c.door)
    }
    expect(gates.size).toBe(8)
  })
})

describe('engine: analysis record is the real derivation', () => {
  const r = rng(5)
  const casts = Array.from({ length: 400 }, (_, i) =>
    castQimen({ ...BASE, date: at(Math.floor(r() * 4e8)), facing: FACINGS[i % 8], question: i % 3 ? 'q' + i : '' }))

  it('terms add up to the reported trend and suspicion', () => {
    for (const c of casts) {
      const a = c.analysis
      expect(a.trend.raw).toBe(a.trend.base + a.trend.residue + a.trend.facing + a.trend.starMod)
      expect(a.trend.value).toBe(Math.min(9, Math.max(1, a.trend.raw)))
      expect(c.trend).toBe(a.trend.value)
      expect(a.suspicion.raw).toBe(a.suspicion.base + a.suspicion.residue + a.suspicion.trend + a.suspicion.door + a.suspicion.deityMod)
      expect(c.suspicion).toBe(a.suspicion.value)
      expect(c.star.name).toBe(a.star.name)
      expect(c.deity.name).toBe(a.deity.name)
    }
  })

  it('gate is reproduced from the recorded base door, rotation and facing offset', () => {
    for (const c of casts) {
      const g = c.analysis.gate
      const p = g.rotateParts
      expect(g.rotate).toBe((p.shichen + p.minute + p.second + p.lon2 + p.lat + p.seed3) % 8)
      expect(DOORS[(((DOORS.indexOf(g.baseDoor) + g.rotate + g.facingOffset) % 8) + 8) % 8]).toBe(c.door)
    }
  })

  it('the slip comes from the near-luck pool of the fallen gate', () => {
    const lucks = new Set()
    for (const c of casts) {
      const s = c.analysis.slip
      expect(s.nearIds).toContain(c.poem.id)
      expect(s.gateIds).toEqual(expect.arrayContaining(s.nearIds))
      expect(s.nearIds[s.index]).toBe(c.poem.id)
      const nearest = Math.min(...s.gateIds.map((id) => Math.abs(SLIP_LUCK[id] - c.trend)))
      expect(Math.abs(SLIP_LUCK[c.poem.id] - c.trend)).toBeLessThanOrEqual(Math.max(2, nearest))
      lucks.add(SLIP_LUCK[c.poem.id])
    }
    expect(Math.min(...lucks)).toBeLessThanOrEqual(3)
    expect(Math.max(...lucks)).toBeGreaterThanOrEqual(8)
  })

  it('outcomes range from great to doubtful, and the question hash enters the seed', () => {
    const grades = new Set(casts.map((c) => c.grade))
    expect(grades.has('上上') || grades.has('上吉')).toBe(true)
    expect(grades.has('待觀') || grades.has('中平')).toBe(true)
    const a = castQimen({ ...BASE, date: at(0), question: 'one' })
    expect(a.analysis.question.hash).toBe(fnv1a('one'))
    expect(castQimen({ ...BASE, date: at(0), question: ' one ' }).seed).toBe(a.seed)
  })

  it('uses every star and deity', () => {
    expect(new Set(casts.map((c) => c.star.code)).size).toBe(STARS.length)
    expect(new Set(casts.map((c) => c.deity.code)).size).toBe(DEITIES.length)
  })
})

describe('slip library', () => {
  it('every slip has a luck value 1-9', () => {
    for (const p of POEMS) {
      expect(SLIP_LUCK[p.id]).toBeGreaterThanOrEqual(1)
      expect(SLIP_LUCK[p.id]).toBeLessThanOrEqual(9)
    }
  })

  it('has at least 24 slips with unique ids and complete fields', () => {
    expect(POEMS.length).toBeGreaterThanOrEqual(24)
    const ids = new Set(POEMS.map((p) => p.id))
    expect(ids.size).toBe(POEMS.length)
    for (const p of POEMS) {
      expect(p.title).toBeTruthy()
      expect(p.story.length).toBeGreaterThan(20)
      expect(p.verse).toHaveLength(4)
      expect(p.trend).toBeTruthy()
      expect(p.suspicion).toBeTruthy()
      expect(p.doorList.length).toBeGreaterThan(0)
      expect(POEM_TITLE_EN[p.id]).toBeTruthy()
    }
  })

  it('has at least 2 different slips for every gate', () => {
    for (const d of DOORS) {
      expect(POEMS.filter((p) => p.doorList.includes(d)).length).toBeGreaterThanOrEqual(2)
    }
  })

  it('hashes with FNV-1a consistently', () => {
    expect(fnv1a('qimen')).toBe(fnv1a('qimen'))
    expect(fnv1a('qimen')).not.toBe(fnv1a('qimeN'))
  })
})

describe('cipher and AI prompt', () => {
  const cast = castQimen({ ...BASE, date: at(0) })
  const cipher = makeCipher(cast)

  it('cipher code carries every casting parameter', () => {
    expect(cipher.code).toMatch(/^QM2-H:.-M:\d{2}-LON:\d-LAT:\d{1,2}-DIR:.+-GATE:.-STAR:.-DEITY:.-TR:\d-SU:\d-NO:\d{2}$/)
    expect(cipher.code).toContain(`GATE:${cast.door}`)
    expect(cipher.code).toContain(`STAR:${cast.star.code}`)
    expect(cipher.code).toContain(`DEITY:${cast.deity.code}`)
    expect(cipher.code).toContain(`TR:${cast.trend}`)
    expect(cipher.code).toContain(`SU:${cast.suspicion}`)
    expect(cipher.code).toContain(`NO:${String(cast.poem.id).padStart(2, '0')}`)
    expect(cipher.seal.startsWith('符曰')).toBe(true)
  })

  it('English prompt is self-contained: legend, verse, code and three tasks', () => {
    const p = makeAiPrompt(cast, cipher, 'Should I sign?', 'en')
    expect(p).toContain('DECODING TABLE')
    expect(p).toContain('- STAR:')
    expect(p).toContain('- DEITY:')
    expect(p).toContain(cipher.code)
    for (const line of cast.poem.verse) expect(p).toContain(line)
    expect(p).toContain('Should I sign?')
    expect(p).toMatch(/1\. Overall fortune/)
    expect(p).toMatch(/2\. Points of suspicion/)
    expect(p).toMatch(/3\. Advice/)
    expect(p).toMatch(/not medical, legal or investment advice/i)
  })

  it('Chinese prompt keeps the same structure', () => {
    const p = makeAiPrompt(cast, cipher, '', 'zh')
    expect(p).toContain('解碼表')
    expect(p).toContain(cipher.code)
    expect(p).toContain('非醫療、法律或投資建議')
  })
})

describe('i18n and share link', () => {
  it('English and Chinese dictionaries have exactly the same keys', () => {
    expect(Object.keys(STRINGS.zh).sort()).toEqual(Object.keys(STRINGS.en).sort())
  })

  it('share link round-trips and rejects bad input', () => {
    globalThis.location = { origin: 'https://example.test', pathname: '/app/', hash: '' }
    const link = buildLink({ ts: 1790000000, lat: 25.03, lon: 121.57, angle: 180, question: 'hello', tz: -480 })
    const parsed = readHash(link.slice(link.indexOf('#')))
    expect(parsed).toEqual({ ts: 1790000000, lat: 25.03, lon: 121.57, angle: 180, tz: -480, question: 'hello' })
    expect(readHash('#t=abc&la=1&lo=1&a=1&z=0')).toBeNull()
    expect(readHash('#t=1&la=999&lo=1&a=1&z=0')).toBeNull()
    expect(readHash('')).toBeNull()
  })

  it('a shared link reproduces the same slip in any timezone', () => {
    const first = castQimen({ ...BASE, date: at(0) })
    const again = castQimen({ date: new Date(first.time.timestamp * 1000), lat: first.geo.lat, lon: first.geo.lon, facing: first.facing, question: BASE.question, tzOffsetMin: first.time.tzOffsetMin })
    expect(again.poem.id).toBe(first.poem.id)
    expect(again.door).toBe(first.door)
    expect(again.trend).toBe(first.trend)
  })
})
