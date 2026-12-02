import { createContext, useContext, useEffect, useState } from 'react'

// 介面字串：英文為預設。籤詩本文與暗號符記刻意保持中文。
export const STRINGS = {
  en: {
    docTitle: 'Compass Qimen Divination',
    tag: 'Heaven · Earth · Humanity',
    subtitle: 'Fortune slips cast from your time, place and facing',
    steps: ['Set up', 'Reading', 'Fortune slip'],
    c1Title: "Heaven's Time", c1Hint: 'Taken the moment you cast the chart',
    dayWord: 'day', hourWord: 'hour', hourOf: 'Hour of {zhi}',
    c2Title: "Earth's Place", c2Hint: 'Latitude and longitude set your region',
    lat: 'Lat', lon: 'Lon', useLoc: 'Use my location', source: 'Source',
    geo_default: 'Default (Taipei)', geo_manual: 'Manual', geo_device: 'Device location', geo_locating: 'Locating…',
    geo_unsupported: 'Location not supported; keeping current values', geo_denied: 'Location failed or denied; keeping current values',
    c3Title: 'Facing', c3Hint: 'Click a direction, drag the dial, or use the slider',
    phoneCompass: 'Use phone compass',
    face_manual: 'manual', face_device: 'phone compass',
    face_device_try: 'phone compass (if nothing moves, pick a direction by hand)',
    face_denied: 'compass denied, pick a direction by hand', face_unsupported: 'no compass on this device, pick a direction by hand',
    c4Title: 'Humanity', c4Hint: 'The question you carry', qPlaceholder: 'e.g. Should I sign this partnership?',
    cast: 'Cast the Chart', casting: 'Casting', castingSub: 'The eight gates turn while heaven and earth settle…',
    boardTitle: 'Eight Gates Chart', boardCaption: 'North up · South down · West left · East right',
    facingBadge: 'Facing', facingHint: 'Facing {dir}: this direction stirs the {gate}',
    plateInfo: '{gz} day · {sc} hour · {clock} · lat band {lat} · lon band {lon} · facing {dir}',
    gateLabel: 'Active gate',
    poemsAtGate: '{n} slips can appear at this gate. Cast again a moment later and the chart changes.',
    drawSlip: 'Draw a Fortune Slip', recast: 'Cast again',
    trend: 'Trend', suspicion: 'Suspicion',
    trendWords: ['Weak', 'Steady', 'Strong'], suspWords: ['Faint', 'Moderate', 'Heavy'],
    slipNo: 'Slip No. {n}', sealCaption: 'Archaic cipher verse. It encodes your casting parameters.',
    cipherLabel: 'Cipher code', gateChip: 'Gate: {gate}',
    hiddenNote: 'The meaning, fortune and points of suspicion are not spelled out here. Take this slip to any AI to read it.',
    copy: 'Copy slip + cipher + AI prompt', copied: '✓ Copied. Paste it into any AI',
    again: 'Ask again', saveImg: 'Save image', saving: 'Saving…',
    copyLink: 'Copy link', linkCopied: '✓ Link copied', asked: 'Question: {q}',
    dialAria: 'Facing compass', slider: 'Facing angle',
    disclaimer1: 'An experimental, entertainment-only divination and cultural creative project. Slips, ciphers and charts are generated deterministically by code and are not predictions of fact.',
    disclaimer2: 'Not medical, legal or investment advice. Consult a professional for important decisions.',
    toggleAria: 'Switch language',
  },
  zh: {
    docTitle: '方位經緯奇門占卜',
    tag: '天 時 · 地 利 · 人 和',
    subtitle: '依你的時間、所在與面向，抽一支密碼籤詩',
    steps: ['起局設定', '盤面推演', '籤詩'],
    c1Title: '天時', c1Hint: '每次起局即時取用當下時間',
    dayWord: '日', hourWord: '時', hourOf: '{zhi}時',
    c2Title: '地利', c2Hint: '經緯度決定地區段',
    lat: '緯', lon: '經', useLoc: '用我的位置', source: '來源',
    geo_default: '預設（台北）', geo_manual: '手動', geo_device: '裝置定位', geo_locating: '定位中…',
    geo_unsupported: '此瀏覽器不支援定位，已留預設值', geo_denied: '定位失敗或遭拒，已留現值',
    c3Title: '面朝方位', c3Hint: '點方位、拖曳盤面或拉滑桿',
    phoneCompass: '啟用手機羅盤',
    face_manual: '手動', face_device: '裝置羅盤',
    face_device_try: '裝置羅盤（若無反應請手動選向）',
    face_denied: '羅盤遭拒，請手動選向', face_unsupported: '此裝置不支援羅盤，請手動選向',
    c4Title: '人和', c4Hint: '所問之事', qPlaceholder: '例如：這份合作該不該簽？',
    cast: '起　局', casting: '起局中', castingSub: '八門流轉，天時地利正在落定……',
    boardTitle: '八 門 盤', boardCaption: '上北 · 下南 · 左西 · 右東',
    facingBadge: '面朝', facingHint: '面朝 {dir}，此向帶動 {gate}',
    plateInfo: '{gz}日 · {sc}時 · {clock} · 緯帶{lat} 經帶{lon} · 面朝{dir}',
    gateLabel: '落門',
    poemsAtGate: '此門共有 {n} 支籤常現。時辰流轉、分秒推移，再起一局即另一局面。',
    drawSlip: '入殿求籤', recast: '重起',
    trend: '大勢', suspicion: '猜忌',
    trendWords: ['低迷', '平穩', '興旺'], suspWords: ['淡', '中', '濃'],
    slipNo: '第{n}籤', sealCaption: '擬古符記，編碼了你的起局參數。',
    cipherLabel: '籤符碼', gateChip: '落門 {gate}',
    hiddenNote: '籤中寓意與此局之吉凶、猜忌點，不在此處說破。請攜此籤符，交予任一 AI 解讀。',
    copy: '一鍵複製：籤詩＋暗號＋AI 解籤提示詞', copied: '✓ 已複製，貼給任何 AI 即可解籤',
    again: '再問一事', saveImg: '存成圖片', saving: '製圖中…',
    copyLink: '複製連結', linkCopied: '✓ 已複製連結', asked: '所問：{q}',
    dialAria: '面朝方位羅盤', slider: '面朝角度',
    disclaimer1: '本工具為實驗性占卜與文化趣味創作，所有籤詩、符記與推演皆為程式確定性生成，並非事實預測。',
    disclaimer2: '內容不構成醫療、法律或投資建議；重大決策請諮詢專業人士。',
    toggleAria: '切換語言',
  },
}

const LangCtx = createContext({ lang: 'en', setLang() {}, t: (k) => k })

function readStoredLang() {
  try {
    const v = typeof localStorage !== 'undefined' ? localStorage.getItem('qm-lang') : null
    if (v === 'en' || v === 'zh') return v
  } catch { /* ignore */ }
  return 'en'
}

export function LangProvider({ children }) {
  const [lang, setLangState] = useState(readStoredLang)
  const setLang = (l) => {
    setLangState(l)
    try { localStorage.setItem('qm-lang', l) } catch { /* ignore */ }
  }
  useEffect(() => {
    document.documentElement.lang = lang === 'zh' ? 'zh-Hant' : 'en'
    document.title = STRINGS[lang].docTitle
  }, [lang])
  const t = (key, vars) => {
    const v = STRINGS[lang][key]
    if (typeof v !== 'string') return v ?? key
    return vars ? v.replace(/\{(\w+)\}/g, (_, k) => (vars[k] ?? '')) : v
  }
  return <LangCtx.Provider value={{ lang, setLang, t }}>{children}</LangCtx.Provider>
}

export const useLang = () => useContext(LangCtx)
