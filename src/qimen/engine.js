// 簡化奇門引擎：完全確定性的前端計算，零隨機、零後端。
// 輸入：時間（天時）、經緯度（地利）、面朝方位（人和之向）、所問之事。
// 輸出：落門、九星、八神、大勢（1-9）、猜忌（1-9）、籤等、抽中籤詩，以及逐步推演紀錄 analysis（介面直接顯示）。

import { DOORS, DOOR_INFO, DOOR_PALACE, POEMS, ZHI, GAN, STARS, DEITIES, SLIP_LUCK, FACINGS, STEM_GUA, GUA_ELEMENT, ZHI_GUA, gradeOf } from './data.js'

// FNV-1a 雜湊（純前端、跨裝置一致）
export function fnv1a(str) {
  let h = 0x811c9dc5
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i)
    h = (h + ((h << 1) + (h << 4) + (h << 7) + (h << 8) + (h << 24))) >>> 0
  }
  return h >>> 0
}

const DAY_MS = 86400000
const ANCHOR_JZ = Date.UTC(2000, 0, 7) // 2000-01-07 為甲子日

// 日干支
export function dayGanzhi(date) {
  const days = Math.floor((Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) - ANCHOR_JZ) / DAY_MS)
  return {
    gan: GAN[((days % 10) + 10) % 10],
    zhi: ZHI[((days % 12) + 12) % 12],
    zhiIndex: ((days % 12) + 12) % 12,
  }
}

// 時辰（0=子 … 11=亥）
export function shichenIndex(date) {
  const h = date.getHours()
  return Math.floor(((h + 1) % 24) / 2)
}

// 經緯度帶（地利粗分段）：緯 15 度一段（-90..90 → 0..11），經 45 度一段（-180..180 → 0..7）
export function geoBands(lat, lon) {
  const latBand = Math.min(11, Math.max(0, Math.floor((lat + 90) / 15)))
  const lonBand = Math.min(7, Math.max(0, Math.floor((lon + 180) / 45)))
  return { latBand, lonBand }
}

// 日支 → 值使門（簡化定義）
const ZHI_DOOR = ['開', '休', '生', '傷', '杜', '景', '死', '驚', '開', '休', '生', '驚']
// 面朝方位 → 該向「帶動」的門（簡化定義：北休、東北生、東傷、東南杜、南景、西南死、西驚、西北開）
const FACING_DOOR = { 北: '休', 東北: '生', 東: '傷', 東南: '杜', 南: '景', 西南: '死', 西: '驚', 西北: '開' }
// 門的吉凶底數（大勢基本分 1-9）
const DOOR_LUCK = { 開: 8, 休: 7, 生: 8, 傷: 3, 杜: 4, 景: 6, 死: 2, 驚: 3 }

// 五行相生相剋（生：木火土金水木；剋：木土水火金木）
const GEN = { 木: '火', 火: '土', 土: '金', 金: '水', 水: '木' }
const OVER = { 木: '土', 土: '水', 水: '火', 火: '金', 金: '木' }
export function elementRelation(a, b) {
  if (a === b) return 'same'
  if (GEN[a] === b) return 'generates'
  if (GEN[b] === a) return 'generatedBy'
  if (OVER[a] === b) return 'overcomes'
  return 'overcomeBy'
}

// 你（日干宮）與所問之事（時干宮）、空亡落宮。簡化規則見 design.md。
// shortcut: 23:00-01:00 的子時仍算同一天；中宮無門，壬寄坤。
export function youAndMatter(dayGan, hourZhi) {
  const dayStem = GAN.indexOf(dayGan)
  const hourStem = ((dayStem % 5) * 2 + hourZhi) % 10
  const palace = (gua) => {
    const door = DOORS.find((d) => DOOR_PALACE[d].gua === gua)
    return { gua, dir: DOOR_PALACE[door].dir, door, element: GUA_ELEMENT[gua] }
  }
  const you = palace(STEM_GUA[dayGan])
  const matter = palace(STEM_GUA[GAN[hourStem]])
  const start = (((hourZhi - hourStem) % 12) + 12) % 12 // 本旬旬首（甲）之支
  const voidZhi = [(start + 10) % 12, (start + 11) % 12]
  return {
    dayStem: dayGan, hourStem: GAN[hourStem], you, matter,
    relation: elementRelation(you.element, matter.element),
    xun: { startZhi: start, voidZhi },
    voidPalaces: [...new Set(voidZhi.map((z) => ZHI_GUA[z]))],
  }
}

// 八向比較：同一時間、地點、所問，只換面朝方位，逐一走完整引擎。
export function compareFacings({ date, lat, lon, question, tzOffsetMin }) {
  const results = FACINGS.map((facing) => {
    const c = castQimen({ date, lat, lon, facing, question, tzOffsetMin })
    return { facing, door: c.door, grade: c.grade, trend: c.trend, suspicion: c.suspicion }
  })
  // 最佳：大勢最高；同分取猜忌較低；再同分取先出現者
  let best = results[0]
  for (const r of results) {
    if (r.trend > best.trend || (r.trend === best.trend && r.suspicion < best.suspicion)) best = r
  }
  return { results, best: best.facing }
}

// 主起局
// tzOffsetMin：起局當地的時區偏移（同 Date#getTimezoneOffset，UTC 減當地，單位分鐘）。
// 分享連結會帶上它，讓不同時區的人打開同一連結得到同一個盤。
export function castQimen({ date, lat, lon, facing, question, tzOffsetMin }) {
  const d = date instanceof Date ? date : new Date(date)
  const off = typeof tzOffsetMin === 'number' ? tzOffsetMin : d.getTimezoneOffset()
  const u = new Date(d.getTime() - off * 60000) // 以 UTC getter 讀出「起局當地時間」
  const ld = new Date(u.getUTCFullYear(), u.getUTCMonth(), u.getUTCDate(), u.getUTCHours(), u.getUTCMinutes(), u.getUTCSeconds())
  const dg = dayGanzhi(ld)
  const sc = shichenIndex(ld)
  const minute = ld.getMinutes()
  const second = ld.getSeconds()
  const ts = Math.floor(d.getTime() / 1000) // 每次起局的絕對時間戳記（秒）
  const { latBand, lonBand } = geoBands(lat, lon)
  const facingDoor = FACING_DOOR[facing] || FACING_DOOR['北']
  const qText = (question || '').trim()
  const qHash = fnv1a(qText)
  const seed = fnv1a(`${ts}:${dg.zhiIndex}:${sc}:${latBand}:${lonBand}:${facing}:${qHash}`)
  const seed2 = (seed >>> 7) >>> 0
  const seed3 = (seed >>> 17) >>> 0

  // 落門：值使門隨時辰、分秒與地利旋轉，再被面朝方位偏移
  const rotateParts = { shichen: sc, minute, second, lon2: lonBand * 2, lat: latBand, seed3: seed % 3 }
  const rotate = (sc + minute + second + lonBand * 2 + latBand + (seed % 3)) % 8
  const baseDoor = ZHI_DOOR[dg.zhiIndex]
  const baseDoorIdx = DOORS.indexOf(baseDoor)
  const facingIdx = DOORS.indexOf(facingDoor)
  const facingOffset = facingIdx % 3
  const doorIdx = (((baseDoorIdx + rotate + facingOffset) % 8) + 8) % 8
  const door = DOORS[doorIdx]

  // 九星、八神（簡化索引規則；星影響大勢、神影響猜忌）
  const starIdx = (dg.zhiIndex + sc + doorIdx) % 9
  const deityIdx = (sc + lonBand + latBand + doorIdx) % 8
  const star = STARS[starIdx]
  const deity = DEITIES[deityIdx]

  // 大勢（1-9）：門之吉凶為底，加雜湊餘數 -2..+2，面朝同門 +1，九星加減
  const trendBase = DOOR_LUCK[door]
  const trendResidue = (seed2 % 5) - 2
  const trendFacing = door === facingDoor ? 1 : 0
  const trendRaw = trendBase + trendResidue + trendFacing + star.mod
  const trend = Math.min(9, Math.max(1, trendRaw))

  // 猜忌（1-9）：以獨立餘數另起，大勢越旺越要多看一眼；險門再 +1；八神加減
  const suspBase = 2
  const suspResidue = seed3 % 4
  const suspTrend = trend >= 8 ? 2 : trend >= 6 ? 1 : 0
  const suspDoor = door === '杜' || door === '驚' || door === '傷' ? 1 : 0
  const suspRaw = suspBase + suspResidue + suspTrend + suspDoor + deity.mod
  const suspicion = Math.min(9, Math.max(1, suspRaw))

  // 抽籤：該門所有籤中，取運勢與大勢相差 ≤2 者（若無則取最近者），再以雜湊餘數擇一
  const gatePool = POEMS.filter((p) => p.doorList.includes(door))
  const pool = gatePool.length > 0 ? gatePool : POEMS
  const dist = (p) => Math.abs(SLIP_LUCK[p.id] - trend)
  let near = pool.filter((p) => dist(p) <= 2)
  if (near.length === 0) {
    const best = Math.min(...pool.map(dist))
    near = pool.filter((p) => dist(p) === best)
  }
  const slipIndex = seed2 % near.length
  const poem = near[slipIndex]

  const pad = (n) => String(n).padStart(2, '0')
  const clock = `${pad(ld.getHours())}:${pad(minute)}:${pad(second)}`
  return {
    time: {
      label: `${dg.gan}${dg.zhi}日 · ${ZHI[sc]}時 · ${clock}`,
      ganzhi: dg,
      shichen: sc,
      minute,
      second,
      clock,
      tzOffsetMin: off,
      timestamp: ts,
    },
    geo: { lat, lon, latBand, lonBand },
    facing,
    facingDoor,
    door,
    doorInfo: DOOR_INFO[door],
    star,
    deity,
    trend,
    suspicion,
    grade: gradeOf(trend),
    poem,
    seed,
    // 逐步推演紀錄：介面逐項顯示，不得在元件內重算或杜撰
    analysis: {
      question: { text: qText, hash: qHash },
      gate: { baseDoor, rotateParts, rotate, facingDoor, facingOffset, index: doorIdx, palace: DOOR_PALACE[door] },
      you: youAndMatter(dg.gan, sc),
      star: { index: starIdx, ...star },
      deity: { index: deityIdx, ...deity },
      trend: { base: trendBase, residue: trendResidue, facing: trendFacing, starMod: star.mod, raw: trendRaw, value: trend },
      suspicion: { base: suspBase, residue: suspResidue, trend: suspTrend, door: suspDoor, deityMod: deity.mod, raw: suspRaw, value: suspicion },
      slip: {
        gateIds: pool.map((p) => p.id),
        nearIds: near.map((p) => p.id),
        luck: SLIP_LUCK[poem.id],
        residue: seed2 % near.length,
        index: slipIndex,
        id: poem.id,
      },
    },
  }
}
