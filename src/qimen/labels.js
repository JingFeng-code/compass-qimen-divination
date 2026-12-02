// 顯示用標籤：內部一律用中文鍵（門、方位），畫面再依語言轉成英文。
import { DOOR_INFO, POEM_TITLE_EN } from './data.js'

export const DIR_EN = { 北: 'North', 東北: 'Northeast', 東: 'East', 東南: 'Southeast', 南: 'South', 西南: 'Southwest', 西: 'West', 西北: 'Northwest' }
export const DIR_EN_SHORT = { 北: 'N', 東北: 'NE', 東: 'E', 東南: 'SE', 南: 'S', 西南: 'SW', 西: 'W', 西北: 'NW' }
export const GUA_EN = { 乾: 'Qian', 坎: 'Kan', 艮: 'Gen', 震: 'Zhen', 巽: 'Xun', 離: 'Li', 坤: 'Kun', 兌: 'Dui' }
export const ZHI_EN = ['Zi', 'Chou', 'Yin', 'Mao', 'Chen', 'Si', 'Wu', 'Wei', 'Shen', 'You', 'Xu', 'Hai']

export const QUALITY_EN = { 大吉: 'Very good', 吉: 'Good', 中平: 'Neutral', 小凶: 'Slightly bad', 凶: 'Bad', 大凶: 'Very bad' }

export const DOOR_EN = {
  開: { name: 'Open Gate', short: 'Open', note: 'The doors stand open and many ventures can move, but wind blows in with the light.' },
  休: { name: 'Rest Gate', short: 'Rest', note: 'Rest and recover. Favor patience and stillness; linger too long and you sink.' },
  生: { name: 'Life Gate', short: 'Life', note: 'Vitality rises and what you seek comes easily. Guard against losing it afterward.' },
  傷: { name: 'Harm Gate', short: 'Harm', note: 'Blades are out. Pressing forward draws blood; stepping back keeps you whole.' },
  杜: { name: 'Block Gate', short: 'Block', note: 'Shut and sealed. Hold the line instead of attacking; secret matters succeed here.' },
  景: { name: 'Scenery Gate', short: 'Scenery', note: 'Fair to look at: name and documents shine, but hollow fire can burn the one who tends it.' },
  死: { name: 'Death Gate', short: 'Death', note: 'An old chapter must close. A lost horse may turn out not to be a loss.' },
  驚: { name: 'Fright Gate', short: 'Fright', note: 'Alarm and disturbance, with gossip close behind. Speak and listen with care.' },
}

export const gateName = (door, lang) => (lang === 'en' ? DOOR_EN[door].name : DOOR_INFO[door].name)
export const gateShort = (door, lang) => (lang === 'en' ? DOOR_EN[door].short : DOOR_INFO[door].name)
export const gateNote = (door, lang) => (lang === 'en' ? DOOR_EN[door].note : DOOR_INFO[door].note)
export const quality = (door, lang) => (lang === 'en' ? QUALITY_EN[DOOR_INFO[door].quality] : DOOR_INFO[door].quality)
export const dirName = (dir, lang) => (lang === 'en' ? DIR_EN[dir] : dir)
export const dirShort = (dir, lang) => (lang === 'en' ? DIR_EN_SHORT[dir] : dir)
export const poemTitleEn = (id) => POEM_TITLE_EN[id]
