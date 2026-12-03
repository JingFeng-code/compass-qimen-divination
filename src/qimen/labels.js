// 顯示用標籤：內部一律用中文鍵（門、方位），畫面再依語言轉成英文。
import { DOOR_INFO, POEM_TITLE_EN } from './data.js'

export const DIR_EN = { 北: 'North', 東北: 'Northeast', 東: 'East', 東南: 'Southeast', 南: 'South', 西南: 'Southwest', 西: 'West', 西北: 'Northwest' }
export const DIR_EN_SHORT = { 北: 'N', 東北: 'NE', 東: 'E', 東南: 'SE', 南: 'S', 西南: 'SW', 西: 'W', 西北: 'NW' }
export const GUA_EN = { 乾: 'Qian', 坎: 'Kan', 艮: 'Gen', 震: 'Zhen', 巽: 'Xun', 離: 'Li', 坤: 'Kun', 兌: 'Dui' }
export const ZHI_EN = ['Zi', 'Chou', 'Yin', 'Mao', 'Chen', 'Si', 'Wu', 'Wei', 'Shen', 'You', 'Xu', 'Hai']

export const QUALITY_EN = { 大吉: 'bright', 吉: 'favourable', 中平: 'balanced', 小凶: 'reserved', 凶: 'demanding', 大凶: 'closing' }

export const DOOR_EN = {
  開: { name: 'Open Gate', short: 'Open', note: 'The doors stand open and many ventures can move, but wind blows in with the light.' },
  休: { name: 'Rest Gate', short: 'Rest', note: 'Rest and recover. Favor patience and stillness; linger too long and you sink.' },
  生: { name: 'Life Gate', short: 'Life', note: 'Vitality rises and what you seek comes easily. Guard against losing it afterward.' },
  傷: { name: 'Harm Gate', short: 'Harm', note: 'Not a time to push. Pressing forward costs something; stepping back keeps you whole.' },
  杜: { name: 'Block Gate', short: 'Block', note: 'Shut and sealed. Hold the line instead of attacking; secret matters succeed here.' },
  景: { name: 'Scenery Gate', short: 'Scenery', note: 'Fair to look at: name and documents shine, but hollow fire can burn the one who tends it.' },
  死: { name: 'Death Gate', short: 'Death', note: 'An old chapter closes so a new one can open. A lost horse may turn out not to be a loss.' },
  驚: { name: 'Fright Gate', short: 'Fright', note: 'Alarm and disturbance, with gossip close behind. Speak and listen with care.' },
}

export const gateName = (door, lang) => (lang === 'en' ? DOOR_EN[door].name : DOOR_INFO[door].name)
export const gateShort = (door, lang) => (lang === 'en' ? DOOR_EN[door].short : DOOR_INFO[door].name)
export const gateNote = (door, lang) => (lang === 'en' ? DOOR_EN[door].note : DOOR_INFO[door].note)
export const quality = (door, lang) => (lang === 'en' ? QUALITY_EN[DOOR_INFO[door].quality] : DOOR_INFO[door].quality)
export const dirName = (dir, lang) => (lang === 'en' ? DIR_EN[dir] : dir)
export const dirShort = (dir, lang) => (lang === 'en' ? DIR_EN_SHORT[dir] : dir)
export const poemTitleEn = (id) => POEM_TITLE_EN[id]

// 九星、八神、籤等的英文註解（中文名稱保留）
export const STAR_EN = {
  蓬: 'Peng, heavy and slow', 任: 'Ren, steady and supportive', 沖: 'Chong, quick and impulsive', 輔: 'Fu, helpful and scholarly',
  英: 'Ying, bright and showy', 芮: 'Rui, worry and small snags', 柱: 'Zhu, firm words', 心: 'Xin, wise and healing', 禽: 'Qin, centred and balancing',
}
export const DEITY_EN = {
  符: 'Zhifu, the guardian', 蛇: 'Tengshe, twisting and confusing', 陰: 'Taiyin, quiet help', 合: 'Liuhe, harmony',
  虎: 'Baihu, pressure', 玄: 'Xuanwu, hidden motives', 地: 'Jiudi, steady ground', 天: 'Jiutian, high aims',
}
export const GRADE_EN = { 上上: 'Great fortune', 上吉: 'Good fortune', 中吉: 'Fair fortune', 中平: 'Modest', 待觀: 'Doubtful, wait and watch' }
export const starGloss = (star, lang) => (lang === 'en' ? STAR_EN[star.code] : `天${star.code}`)
export const deityGloss = (deity, lang) => (lang === 'en' ? DEITY_EN[deity.code] : deity.name)
export const gradeName = (grade, lang) => (lang === 'en' ? GRADE_EN[grade] : grade)
export const ELEMENT_EN = { 金: 'Metal', 木: 'Wood', 水: 'Water', 火: 'Fire', 土: 'Earth' }
export const elementName = (el, lang) => (lang === 'en' ? ELEMENT_EN[el] : el)
export const guaName = (gua, lang) => (lang === 'en' ? GUA_EN[gua] : gua)
