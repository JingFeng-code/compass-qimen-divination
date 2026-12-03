// 暗號編碼：把起局參數（時間、經緯帶、面朝、落門、大勢、猜忌、籤號）編成兩層：
// 1) 「擬古符記」——人眼看是一句帶暗號的讖語（刻意保持中文古風）；
// 2) 「籤符碼」——結構化短碼（ASCII 欄名＋中文值），任何外部 AI 依解碼表即可還原。
import { SHICHEN_NAMES, ZHI, LUOSHU_STARS } from './data.js'
import { POEM_TITLE_EN } from './data.js'

// 天干配卦位（僅供符記粧點）
const GAN_GUA = { 甲: '震', 乙: '巽', 丙: '離', 丁: '離', 戊: '中', 己: '坤', 庚: '兌', 辛: '兌', 壬: '坎', 癸: '坎' }
// 門之古稱
const DOOR_OLD = { 開: '天門', 休: '玄沼', 生: '厚土', 傷: '折木', 杜: '幽塞', 景: '離火', 死: '闔戶', 驚: '兌鋒' }

export function makeCipher(cast) {
  const { ganzhi, shichen, minute } = cast.time
  const { latBand, lonBand } = cast.geo
  const { facing, door, trend, suspicion, poem, star, deity } = cast
  const mm = String(minute).padStart(2, '0')

  const seal = `符曰：${SHICHEN_NAMES[shichen]}之雲起于${GAN_GUA[ganzhi.gan]}隅，` +
    `門棲于${DOOR_OLD[door]}；${LUOSHU_STARS[trend - 1]}導勢，${suspicion}窺潛行；` +
    `${star.name}臨宮，${deity.name}隨行；經${lonBand}緯${latBand}，其向${facing}，其兆未全，執籤者三思而行。`

  // QM2：QM1 加上 STAR（九星）與 DEITY（八神）；版本號隨欄位更動
  const code = `QM2-H:${ZHI[shichen]}-M:${mm}-LON:${lonBand}-LAT:${latBand}-DIR:${facing}-GATE:${door}-STAR:${star.code}-DEITY:${deity.code}-TR:${trend}-SU:${suspicion}-NO:${String(poem.id).padStart(2, '0')}`

  return { seal, code }
}

export const DECODE_LEGEND_EN = `DECODING TABLE
- H: hour branch of the casting, 2-hour blocks in local time (子 Zi 23-01, 丑 Chou 01-03, 寅 Yin 03-05, 卯 Mao 05-07, 辰 Chen 07-09, 巳 Si 09-11, 午 Wu 11-13, 未 Wei 13-15, 申 Shen 15-17, 酉 You 17-19, 戌 Xu 19-21, 亥 Hai 21-23). M: minute of the casting.
- LON / LAT: longitude band 0-7 (45 degrees each, from -180) and latitude band 0-11 (15 degrees each, from -90). A coarse region of the asker.
- DIR: direction the asker faces (北 North, 東北 NE, 東 East, 東南 SE, 南 South, 西南 SW, 西 West, 西北 NW).
- GATE: the Qimen gate that fell. 開 Open (very auspicious), 休 Rest (auspicious; be patient and still), 生 Life (very auspicious), 傷 Harm (inauspicious; loss, injury), 杜 Block (closed; hold, keep secrets), 景 Scenery (neutral; reputation, documents, show), 死 Death (very inauspicious; an ending), 驚 Fright (inauspicious; alarm, gossip, disputes).
- STAR: the Nine Stars palace star, one character after 天: 蓬 Peng (heavy, slows things), 任 Ren (steady, supportive), 沖 Chong (quick, impulsive), 輔 Fu (helpful, scholarly), 英 Ying (bright, showy), 芮 Rui (worry, small illness of plans), 柱 Zhu (cutting words, firm stance), 心 Xin (wise, healing), 禽 Qin (centre, balancing). In this chart 任 輔 心 禽 add to the trend, 蓬 芮 subtract, the rest are neutral.
- DEITY: the Eight Deities: 符 Zhifu (the guardian, lowers suspicion), 蛇 Tengshe (twisting, confusing), 陰 Taiyin (hidden help), 合 Liuhe (harmony, lowers suspicion), 虎 Baihu (forceful, pressure), 玄 Xuanwu (slippery, hidden motives), 地 Jiudi (steady ground), 天 Jiutian (high ambition). In this chart 蛇 虎 玄 raise suspicion, 符 合 lower it.
- TR: overall trend 1-9 (9 = strongest favorable momentum; 1-2 doubtful, 3-4 modest, 5-6 fair, 7-8 good, 9 great).
- SU: suspicion 1-9 (9 = heaviest need to test, verify and guard against hidden hooks).
- NO: slip number.`

export const DECODE_LEGEND_ZH = `解碼表：
- H：起局時辰（子丑寅卯辰巳午未申酉戌亥，當地時間 2 小時一段，子=23:00-01:00）。M：起局當下之分鐘。
- LON/LAT：經度帶 0-7（每 45° 一段，自 -180° 起算）、緯度帶 0-11（每 15° 一段，自 -90° 起算），為求籤者所在地的粗略區段。
- DIR：面朝方位（北/東北/東/東南/南/西南/西/西北）。
- GATE：奇門八門落門（開=大吉、休=吉宜靜、生=大吉、傷=凶主損、杜=閉塞宜守密、景=中平主名聲文書、死=大凶主終局、驚=凶主口舌驚擾）。
- STAR：九星（天字省略）：蓬=沉滯、任=穩厚、沖=急進、輔=相助文雅、英=外顯、芮=憂慮、柱=口舌強硬、心=智慧療癒、禽=中宮調和。本局任輔心禽為大勢加分，蓬芮減分，其餘中性。
- DEITY：八神：符=值符守護（降猜忌）、蛇=糾纏迷惑、陰=暗中相助、合=和合（降猜忌）、虎=威壓、玄=暗藏心思、地=穩厚、天=高遠志向。本局蛇虎玄使猜忌加一，符合減一。
- TR：大方向吉凶強度 1-9（9 最旺；1-2 待觀、3-4 平緩、5-6 尚可、7-8 吉、9 大吉）。
- SU：小方向猜忌/防備強度 1-9（9 猜忌最重、最需設防試探）。
- NO：籤詩編號。`

const DISCLAIMER_EN = 'This is an experimental, entertainment-only cultural divination. It is not medical, legal or investment advice; consult a professional for important decisions.'
const DISCLAIMER_ZH = '（本籤詩為實驗性文化占卜之趣味創作，非醫療、法律或投資建議；重大決策請諮詢專業人士。）'

// 一鍵複製內容：籤詩＋符記＋籤符碼＋給外部 AI 的解讀提示詞
export function makeAiPrompt(cast, cipher, question, lang = 'en') {
  const p = cast.poem
  const verse = p.verse.join('\n')
  if (lang === 'zh') {
    return `請解讀以下「廟宇密碼籤詩」。這支籤由一套「方位經緯奇門起局」抽得：大方向吉凶由奇門八門落門決定，小方向則像廟裡的籤，留一個「過橋前再看一眼」的提醒；吉就說吉，存疑就說存疑。暗號編碼了起局參數。

${DECODE_LEGEND_ZH}

【籤題】第${p.id}籤 · ${p.title}（${POEM_TITLE_EN[p.id]}）
【故事】${p.story}
【籤詩】
${verse}
【擬古符記】${cipher.seal}
【籤符碼】${cipher.code}
【大方向】${p.trend}
【所問之事】${question || '（求籤者未具體書明，請依籤面通論）'}

請依下列三段解讀，語氣持平、具體、不迴避矛盾：
1. 大方向吉凶：依落門「${cast.door}門」、大勢${cast.trend}/9 與籤詩故事，論此事整體順逆。
2. 小方向猜忌與防備：依猜忌${cast.suspicion}/9 與籤中故事的可疑之處，指出此刻最該試探、防備或查證的具體人事物，以及「看似順利處暗藏的鉤子」。
3. 對所問之事的建議：給出可執行的下一步，並說明若情勢反轉時的退路。

${DISCLAIMER_ZH}`
  }
  return `Please interpret the following "temple cipher fortune slip". It was drawn by a simplified Qimen Dunjia ("Strange Gates") chart cast from the asker's time, place and facing direction. The overall fortune follows the gate that fell. Like a temple slip, it also keeps one small point of doubt ("look twice before you cross the bridge"), so read it with warmth and honesty: good fortune can be called good, and a doubtful slip can be called doubtful. The cipher encodes the casting parameters.

${DECODE_LEGEND_EN}

SLIP
No. ${p.id}: ${POEM_TITLE_EN[p.id]} (${p.title})
Story (Chinese): ${p.story}
Verse (Chinese, archaic style):
${verse}
Archaic seal (Chinese; encodes the same parameters): ${cipher.seal}
Cipher code: ${cipher.code}
Overall direction (Chinese): ${p.trend}
Question: ${question || '(none given; read the slip in general terms)'}

Please answer in three parts, in a balanced, concrete tone that does not hide contradictions:
1. Overall fortune: using the gate "${cast.door}" and trend ${cast.trend}/9 plus the story, say how favorable or unfavorable the matter looks overall.
2. Points of suspicion and caution: using suspicion ${cast.suspicion}/9 and the doubtful details in the story, name what to test, verify or guard against right now, and which seemingly smooth parts hide a hook.
3. Advice for the question: give a concrete next step and a way out if things turn.

Translate the Chinese verse and story as needed. Reply in the language of the question (English if none was given).
${DISCLAIMER_EN}`
}
