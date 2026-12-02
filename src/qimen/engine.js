// 簡化奇門起局引擎：完全確定性的前端計算，零隨機、零後端。
// 輸入：時間（天時）、經緯度（地利）、面朝方位（人和之位）、所問之事。
// 輸出：落門、大勢（1-9）、猜忌（1-9）、選中籤詩。

import { DOORS, DOOR_INFO, POEMS, ZHI, GAN } from './data.js'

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

// 日支 → 值使門（簡化定表）
const ZHI_DOOR = ['開', '休', '生', '傷', '杜', '景', '死', '驚', '開', '休', '生', '驚']
// 面朝方位 → 該向所「帶動」之門（簡化定表：北→休、東北→生、東→傷、東南→杜、南→景、西南→死、西→驚、西北→開）
const FACING_DOOR = { 北: '休', 東北: '生', 東: '傷', 東南: '杜', 南: '景', 西南: '死', 西: '驚', 西北: '開' }
// 門吉度（大勢基本分 1-9）
const DOOR_LUCK = { 開: 8, 休: 7, 生: 8, 傷: 3, 杜: 4, 景: 6, 死: 2, 驚: 3 }

// 主起局
// tzOffsetMin：起局當地的時區偏移（同 Date#getTimezoneOffset，UTC 減當地，分鐘）。
// 分享連結會帶上它，讓不同時區的人打開同一連結也得到同一支籤。
export function castQimen({ date, lat, lon, facing, question, tzOffsetMin }) {
  const d = date instanceof Date ? date : new Date(date)
  const off = typeof tzOffsetMin === 'number' ? tzOffsetMin : d.getTimezoneOffset()
  const u = new Date(d.getTime() - off * 60000) // 以 UTC getter 讀出「起局當地時間」
  const ld = new Date(u.getUTCFullYear(), u.getUTCMonth(), u.getUTCDate(), u.getUTCHours(), u.getUTCMinutes(), u.getUTCSeconds())
  const dg = dayGanzhi(ld)
  const sc = shichenIndex(ld)
  const minute = ld.getMinutes()
  const second = ld.getSeconds()
  const ts = Math.floor(d.getTime() / 1000) // 每次起局的當下時間戳記（秒級）
  const { latBand, lonBand } = geoBands(lat, lon)
  const facingDoor = FACING_DOOR[facing] || FACING_DOOR['北']
  const seed = fnv1a(
    `${ts}:${dg.zhiIndex}:${sc}:${latBand}:${lonBand}:${facing}:${(question || '').trim()}`
  )
  const seed2 = (seed >>> 7) >>> 0
  const seed3 = (seed >>> 17) >>> 0

  // 落門：值使門隨時辰、分秒與地利旋轉，再被面朝方位偏移
  const rotate = (sc + minute + second + lonBand * 2 + latBand + (seed % 3)) % 8
  const baseDoorIdx = DOORS.indexOf(ZHI_DOOR[dg.zhiIndex])
  const facingIdx = DOORS.indexOf(facingDoor)
  const doorIdx = ((baseDoorIdx + rotate + (facingIdx % 3)) % 8 + 8) % 8
  const door = DOORS[doorIdx]

  // 大勢（1-9）：門吉度為底，雜湊殘差作 ±2 層次起伏，面朝同門 +1
  let trend = DOOR_LUCK[door] + (seed2 % 5) - 2
  if (door === facingDoor) trend += 1
  trend = Math.min(9, Math.max(1, trend))

  // 猜忌（1-9）：以獨立雜湊殘差分層，大勢愈旺伏鉤愈深，凶門再加一分
  let suspicion = 2 + (seed3 % 4)
  if (trend >= 8) suspicion += 2
  else if (trend >= 6) suspicion += 1
  if (door === '杜' || door === '驚' || door === '傷') suspicion += 1
  suspicion = Math.min(9, Math.max(1, suspicion))

  // 選籤：該門之下的多支故事中，以（天時＋地利＋人和）雜湊擇一
  const candidates = POEMS.filter((p) => p.doorList.includes(door))
  const pool = candidates.length > 0 ? candidates : POEMS
  const poem = pool[seed2 % pool.length]

  const pad = (n) => String(n).padStart(2, '0')
  const clock = `${pad(ld.getHours())}:${pad(minute)}:${pad(second)}`
  return {
    time: {
      label: `${dg.gan}${dg.zhi}日 · ${ZHI[sc]}時 · ${clock}`,
      ganzhi: dg,
      shichen: sc,
      minute,
      clock,
      tzOffsetMin: off,
      timestamp: ts,
    },
    geo: { lat, lon, latBand, lonBand },
    facing,
    facingDoor,
    door,
    doorInfo: DOOR_INFO[door],
    trend,
    suspicion,
    poem,
    seed,
  }
}
