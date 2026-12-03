// 筊杯（擲筊）：問神「這支籤是不是給你的」。結果只由 起局種子 + 擲筊次數 決定，不用 Math.random。
// 一圓一平 = 聖筊（收下此籤）；兩平 = 笑筊（問題未明，再問）；兩圓 = 陰筊（神明不應此籤）。
import { fnv1a } from './engine.js'
import { POEMS, SLIP_LUCK } from './data.js'
import { makeCipher } from './cipher.js'

export const MAX_THROWS = 3

// 第 k 次（從 1 起算）擲筊。blocks[i] 為 true 表示圓面朝上。
export function jiaobeiThrow(seed, k) {
  const h = fnv1a(`${seed}:jiaobei:${k}`)
  const blocks = [((h >>> 11) & 1) === 1, ((h >>> 19) & 1) === 1]
  const result = blocks[0] !== blocks[1] ? 'holy' : blocks[0] ? 'yin' : 'laughing'
  return { k, blocks, result }
}

// 換籤順序：先是原本抽中的籤，接著同門且運勢相近的其餘籤，再來是同門其餘籤（依與大勢的距離）。
// shortcut: 若同門籤不足 3 支，以全庫中運勢最近者補足，確保三擲三籤不重複；之後若每門皆足 3 支可刪。
export function slipOrder(cast) {
  const s = cast.analysis.slip
  const byId = (id) => POEMS.find((p) => p.id === id)
  const near = s.nearIds.slice(s.index).concat(s.nearIds.slice(0, s.index))
  const dist = (id) => Math.abs(SLIP_LUCK[id] - cast.trend)
  const rank = (a, b) => dist(a) - dist(b) || a - b
  const rest = s.gateIds.filter((id) => !near.includes(id)).sort(rank)
  let ids = [...near, ...rest]
  if (ids.length < MAX_THROWS) {
    const extra = POEMS.map((p) => p.id).filter((id) => !ids.includes(id)).sort(rank)
    ids = ids.concat(extra.slice(0, MAX_THROWS - ids.length))
  }
  return ids.map(byId)
}

// 擲到第 n 次為止的狀態：遇聖筊即停，最多 3 次；n 會被截到停止點。
// 回傳最終籤詩、重建的符碼（NO 與籤一致）與擲筊紀錄。
export function settleSlip(base, n) {
  const throws = []
  let accepted = false
  for (let k = 1; k <= Math.min(Math.max(0, Math.floor(n) || 0), MAX_THROWS); k++) {
    const t = jiaobeiThrow(base.seed, k)
    throws.push(t)
    if (t.result === 'holy') { accepted = true; break }
  }
  const count = throws.length
  const poem = slipOrder(base)[Math.max(0, count - 1)]
  const cast = {
    ...base,
    poem,
    analysis: { ...base.analysis, slip: { ...base.analysis.slip, finalId: poem.id, redraws: Math.max(0, count - 1) } },
    jiaobei: { n: count, throws, accepted, done: accepted || count >= MAX_THROWS },
  }
  cast.cipher = makeCipher(cast)
  return cast
}
