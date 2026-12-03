// 分享：可重現連結（參數放在網址 hash）與籤紙 PNG（Canvas 繪製，純前端）。
import { POEM_TITLE_EN } from './qimen/data.js'
import { DOOR_INFO } from './qimen/data.js'
import { gateName } from './qimen/labels.js'

// ---------- 可重現連結 ----------
export function buildLink({ ts, lat, lon, angle, question, tz, j = 0 }) {
  const p = new URLSearchParams({ t: String(ts), la: String(lat), lo: String(lon), a: String(angle), z: String(tz) })
  if (j > 0) p.set('j', String(j)) // 擲筊次數：連結開啟後落在同一支最終籤
  if (question && question.trim()) p.set('q', question.trim().slice(0, 200))
  return `${location.origin}${location.pathname}#${p.toString()}`
}

export function readHash(hash = typeof location !== 'undefined' ? location.hash : '') {
  if (!hash || hash.length < 2) return null
  const p = new URLSearchParams(hash.slice(1))
  const ts = Number(p.get('t'))
  const lat = Number(p.get('la'))
  const lon = Number(p.get('lo'))
  const angle = Number(p.get('a'))
  const tz = Number(p.get('z'))
  if (![ts, lat, lon, angle, tz].every(Number.isFinite)) return null
  if (lat < -90 || lat > 90 || lon < -180 || lon > 180 || angle < 0 || angle > 359) return null
  const j = Number(p.get('j'))
  return { ts, lat, lon, angle: Math.round(angle), tz, question: p.get('q') || '', j: Number.isInteger(j) && j >= 1 && j <= 3 ? j : 0 }
}

// ---------- 籤紙 PNG ----------
function lcg(seed) {
  let s = seed >>> 0 || 1
  return () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296)
}

function wrap(ctx, text, maxW) {
  const lines = []
  let line = ''
  for (const ch of text) {
    if (ctx.measureText(line + ch).width > maxW && line) { lines.push(line); line = ch } else line += ch
  }
  if (line) lines.push(line)
  return lines
}

// 黃符：黃紙、朱砂框、頂端三爻、直書符字。僅為裝飾，非真符。
function drawTalisman(ctx, cx, top, w, h, chars, tilt, font) {
  ctx.save()
  ctx.translate(cx, top); ctx.rotate(tilt)
  ctx.shadowColor = 'rgba(40,22,4,0.35)'; ctx.shadowBlur = 10; ctx.shadowOffsetY = 4
  const g = ctx.createLinearGradient(-w / 2, 0, w / 2, h)
  g.addColorStop(0, '#f1cf55'); g.addColorStop(1, '#d9aa2c')
  ctx.fillStyle = g; ctx.fillRect(-w / 2, 0, w, h)
  ctx.shadowColor = 'transparent'
  ctx.strokeStyle = '#b3261e'; ctx.lineWidth = 3; ctx.strokeRect(-w / 2 + 5, 5, w - 10, h - 10)
  // 頂端三爻（乾）
  ctx.fillStyle = '#b3261e'
  for (let i = 0; i < 3; i++) ctx.fillRect(-w / 2 + 14, 16 + i * 9, w - 28, 4)
  // 直書符字
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#b3261e'
  const size = Math.min(w - 26, (h - 70) / chars.length)
  ctx.font = `${size}px ${font}`
  chars.forEach((ch, i) => ctx.fillText(ch, 0, 62 + size * (i + 0.5)))
  // 流蘇
  ctx.strokeStyle = '#b3261e'; ctx.lineWidth = 2
  for (let i = -1; i <= 1; i++) { ctx.beginPath(); ctx.moveTo(i * 10, h); ctx.lineTo(i * 10, h + 16); ctx.stroke() }
  ctx.restore()
  ctx.textBaseline = 'alphabetic'
}

export async function slipToBlob(cast, lang) {
  try {
    // load with the real text so the unicode-range slices for these characters are fetched
    const sample = '籤詩敕令鎮雷急如律' + cast.poem.title + cast.poem.verse.join('') + cast.cipher.seal + cast.grade
    await Promise.all([
      document.fonts.load('34px "Noto Serif TC"', sample),
      document.fonts.load('bold 26px "Noto Serif TC"', sample),
      document.fonts.load('40px "Ma Shan Zheng"', sample),
    ])
  } catch { /* 字型載入失敗則使用備援字型 */ }

  const W = 760, H = 1060
  const c = document.createElement('canvas')
  c.width = W; c.height = H
  const ctx = c.getContext('2d')
  const rnd = lcg(cast.seed)
  const SERIF = '"Noto Serif TC", "Songti TC", serif'
  const BRUSH = '"Ma Shan Zheng", "Noto Serif TC", serif'

  // 紙底
  const g = ctx.createLinearGradient(0, 0, W, H)
  g.addColorStop(0, '#efe0b8'); g.addColorStop(0.5, '#e2cfa0'); g.addColorStop(1, '#d3bc86')
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H)
  // 茶漬與紙纖
  for (let i = 0; i < 7; i++) {
    const x = rnd() * W, y = rnd() * H, r = 60 + rnd() * 120
    const s = ctx.createRadialGradient(x, y, 0, x, y, r)
    s.addColorStop(0, `rgba(120,74,20,${0.10 + rnd() * 0.12})`); s.addColorStop(1, 'rgba(120,74,20,0)')
    ctx.fillStyle = s; ctx.fillRect(0, 0, W, H)
  }
  for (let i = 0; i < 2600; i++) {
    ctx.fillStyle = `rgba(110,78,34,${rnd() * 0.12})`
    ctx.fillRect(rnd() * W, rnd() * H, 1 + rnd() * 1.5, 1 + rnd() * 1.5)
  }
  // 四角暗角
  for (const [x, y] of [[0, 0], [W, 0], [W, H], [0, H]]) {
    const v = ctx.createRadialGradient(x, y, 0, x, y, 340)
    v.addColorStop(0, 'rgba(70,42,12,0.38)'); v.addColorStop(1, 'rgba(70,42,12,0)')
    ctx.fillStyle = v; ctx.fillRect(0, 0, W, H)
  }
  // 雙層框
  ctx.strokeStyle = 'rgba(120,74,20,0.6)'; ctx.lineWidth = 3; ctx.strokeRect(34, 34, W - 68, H - 68)
  ctx.lineWidth = 1; ctx.strokeRect(44, 44, W - 88, H - 88)

  ctx.textBaseline = 'alphabetic'
  const ink = '#33230e', soft = '#5c4522', red = '#8c2b1e'
  const p = cast.poem

  // 籤號與標題
  ctx.fillStyle = ink; ctx.textAlign = 'left'
  ctx.font = `bold 46px ${BRUSH}`
  ctx.fillText(`第${p.id}籤`, 84, 132)
  const numW = ctx.measureText(`第${p.id}籤`).width
  ctx.fillStyle = red; ctx.font = `30px ${BRUSH}`
  ctx.fillText(cast.grade, 84 + numW + 18, 132)
  ctx.fillStyle = ink
  ctx.fillStyle = soft; ctx.font = `22px ${SERIF}`
  ctx.fillText(`〔${p.title}〕`, 86, 172)
  ctx.font = `italic 19px ${SERIF}`
  ctx.fillText(POEM_TITLE_EN[p.id], 86, 202)

  // 朱砂印
  ctx.save(); ctx.translate(W - 140, 130); ctx.rotate(0.1)
  ctx.strokeStyle = 'rgba(150,34,24,0.9)'; ctx.lineWidth = 5; ctx.strokeRect(-40, -40, 80, 80)
  ctx.fillStyle = '#9e291b'; ctx.textAlign = 'center'; ctx.font = `bold 26px ${SERIF}`
  ctx.fillText('玉局', 0, -4); ctx.fillText('天機', 0, 28)
  ctx.restore()

  // 兩側黃符（裝飾）
  drawTalisman(ctx, 138, 262, 76, 300, ['敕', '令'], -0.04, BRUSH)
  drawTalisman(ctx, W - 138, 262, 76, 300, ['鎮', '雷', '令'], 0.04, BRUSH)

  // 詩句
  ctx.fillStyle = ink; ctx.textAlign = 'center'; ctx.font = `36px ${SERIF}`
  p.verse.forEach((line, i) => ctx.fillText(line, W / 2, 330 + i * 78))

  // 分隔線
  ctx.strokeStyle = 'rgba(120,74,20,0.45)'; ctx.lineWidth = 1
  ctx.beginPath(); ctx.moveTo(90, 664); ctx.lineTo(W - 90, 664); ctx.stroke()

  // 符記（自動換行）
  ctx.fillStyle = soft; ctx.textAlign = 'left'; ctx.font = `20px ${SERIF}`
  wrap(ctx, cast.cipher.seal, W - 190).forEach((l, i) => ctx.fillText(l, 90, 706 + i * 32))

  // 籤符碼框
  ctx.font = '17px "Courier New", monospace'
  // 依「-」分段換行，避免把 NO:18 之類的欄位從中間切斷
  const codeLines = []
  let cur = ''
  for (const tok of cast.cipher.code.split('-')) {
    const next = cur ? `${cur}-${tok}` : tok
    if (cur && ctx.measureText(next).width > W - 220) { codeLines.push(`${cur}-`); cur = tok } else cur = next
  }
  if (cur) codeLines.push(cur)
  const boxH = 24 + codeLines.length * 26
  ctx.fillStyle = 'rgba(140,43,30,0.10)'; ctx.fillRect(90, 800, W - 180, boxH)
  ctx.strokeStyle = 'rgba(140,43,30,0.45)'; ctx.strokeRect(90, 800, W - 180, boxH)
  ctx.fillStyle = red
  codeLines.forEach((l, i) => ctx.fillText(l, 106, 832 + i * 26))

  // 落門與數值
  ctx.textAlign = 'center'; ctx.fillStyle = ink; ctx.font = `bold 24px ${SERIF}`
  const gate = lang === 'en' ? `${gateName(cast.door, 'en')} ${cast.door}` : DOOR_INFO[cast.door].name
  const tLabel = lang === 'en' ? 'Trend' : '大勢'
  const sLabel = lang === 'en' ? 'Suspicion' : '猜忌'
  ctx.fillText(`${gate}   ·   ${tLabel} ${cast.trend}/9   ·   ${sLabel} ${cast.suspicion}/9`, W / 2, 800 + boxH + 52)

  // 敕令印（右側符下，避開狀態列與頁尾）
  ctx.save(); ctx.translate(W - 138, 624); ctx.rotate(-0.08); ctx.scale(0.8, 0.8)
  ctx.strokeStyle = 'rgba(150,34,24,0.85)'; ctx.lineWidth = 4; ctx.strokeRect(-34, -34, 68, 68)
  ctx.fillStyle = 'rgba(158,41,27,0.9)'; ctx.textAlign = 'center'; ctx.font = `bold 26px ${SERIF}`
  ctx.fillText('敕', 0, -6); ctx.fillText('令', 0, 24)
  ctx.restore()

  // 頁尾
  ctx.fillStyle = soft; ctx.font = `15px ${SERIF}`
  ctx.fillText(lang === 'en'
    ? 'Entertainment-only cultural divination. Not medical, legal or investment advice.'
    : '實驗性文化占卜，非醫療、法律或投資建議。', W / 2, H - 70)
  ctx.fillText('Compass Qimen Divination', W / 2, H - 48)

  return new Promise((resolve) => c.toBlob(resolve, 'image/png'))
}

export function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url; a.download = filename
  document.body.appendChild(a); a.click(); a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 2000)
}
