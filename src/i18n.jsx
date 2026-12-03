import { createContext, useContext, useEffect, useState } from 'react'

// 介面字串：英文為預設。籤詩本文與暗號符記刻意保持中文。
export const STRINGS = {
  en: {
    docTitle: 'Compass Qimen Divination',
    tag: 'Heaven · Earth · Humanity',
    subtitle: 'A midnight temple fortune slip, read from your time, place and facing',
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
    cast: 'Shake the Tube', casting: 'Shaking the slip tube', castingSub: 'Reading your time, place, facing and question, one by one…',
    skip: 'Skip to the reading', an_title: 'How the chart was read', an_hint: 'Each line: what was read, then the number it gave.',
    gradeLabel: 'Grade', slipFalls: 'A slip falls from the tube',
    an_time: 'HEAVEN · TIME', an_time_why: 'The {name} hour (no. {sc}), minute {m} and second {s} turn the gate wheel.',
    an_place: 'EARTH · PLACE', an_place_val: 'Lon band {lon} · Lat band {lat}', an_place_why: 'At {lat}, {lon}. The bands add {add} steps to the wheel.',
    an_facing: 'FACING', an_facing_why: 'This facing shifts the wheel by {off}, and adds 1 to trend if its gate falls.',
    an_question: 'QUESTION HASH', an_question_why: 'Your words "{q}" are hashed into the seed.',
    an_question_empty: 'No question given. Empty text still seeds the chart.',
    an_gate: 'FALLEN GATE', an_gate_why: 'Base gate {base}, turned ({sum}) mod 8 = {rot} steps, falls on {gate} ({gua} palace, {dir}).',
    an_star: 'STAR AND DEITY', an_star_why: 'Star {star} moves trend {sm}. Deity {deity} moves doubt {dm}.',
    an_trend: 'TREND', an_trend_why: 'Gate base + hash + facing + star = {v} of 9.',
    an_susp: 'DOUBT', an_susp_why: 'Base + hash + trend + risky gate + deity = {v} of 9.',
    an_slip: 'WHY THIS SLIP', an_slip_val: 'No. {n} (luck {luck})',
    an_slip_why: 'Slips at gate {gate}: {all}. Close to trend {trend}: {near}. The hash picks one of them: No. {id}.', an_slip_redraw: ' After the cowry-block throws the slip changed to No. {final}.',
    boardTitle: 'Eight Gates Chart', boardCaption: 'North up · South down · West left · East right',
    facingBadge: 'Facing', facingHint: 'Facing {dir}: this direction stirs the {gate}',
    plateInfo: '{gz} day · {sc} hour · {clock} · lat band {lat} · lon band {lon} · facing {dir}',
    gateLabel: 'Active gate',
    gateNature: 'gate nature',
    gradeWhy: 'The gate sets only the starting point. Star, deity and your facing then raise or lower the trend, so the grade can differ from the gate nature.',
    poemsAtGate: '{n} slips can appear at this gate. Cast again a moment later and the chart changes.',
    drawSlip: 'Draw the Fortune Slip', recast: 'Cast again',
    trend: 'Trend', suspicion: 'Suspicion',
    trendWords: ['Weak', 'Steady', 'Strong'], suspWords: ['Faint', 'Moderate', 'Heavy'],
    slipNo: 'Slip No. {n}', sealCaption: 'A sealed note. Paste it into any AI and it can decode the verse and the code.',
    cipherLabel: 'Cipher code', gateChip: 'Gate: {gate}',
    hiddenNote: 'What the slip means is not spelled out here. Take it to any AI, as you would ask the temple keeper.',
    copy: 'Copy slip + cipher + AI prompt', copied: '✓ Copied. Paste it into any AI',
    again: 'Start over', saveImg: 'Save image', saving: 'Saving…',
    copyLink: 'Copy link', linkCopied: '✓ Link copied', asked: 'Question: {q}',
    dialAria: 'Facing compass', slider: 'Facing angle',
    disclaimer1: 'An experimental, entertainment-only divination and cultural creative project. Slips, ciphers and charts are generated deterministically by code and are not predictions of fact.',
    disclaimer2: 'Not medical, legal or investment advice. Consult a professional for important decisions.',
    toggleAria: 'Switch language',
    fc_title: 'Eight facings, same question', fc_aria: 'Eight facings compared',
    fc_line: 'Change the facing and the chart changes. Time, place and question stay; only the facing turns.',
    fc_chosen: 'Yours', fc_best: 'Best', fc_trend: 'trend',
    fc_preview: '{dir}: {gate}, {grade}, trend {trend}/9, doubt {susp}/9.', fc_preview_note: 'A preview only. Your slip does not change.',
    you_title: 'YOU AND THE MATTER', you_val: 'You {y} · Matter {m}',
    you_why: '"You" (day stem {ds}) stand in the {yg} palace, {ye}. "The matter" (hour stem {hs}) stands in the {mg} palace, {me}. {rel}',
    rel_same: 'Same element: you and the matter move together.',
    rel_generates: 'You feed the matter: your effort goes into it.',
    rel_generatedBy: 'The matter feeds you: it gives support back.',
    rel_overcomes: 'You press on the matter: you hold the upper hand.',
    rel_overcomeBy: 'The matter presses on you: it weighs more than you.',
    you_void: 'Void palaces (xun kong) this hour: {list}. They follow the ten-hour cycle (xun), not your facing, so they change only every few hours.',
    mark_you: 'You', mark_matter: 'Matter', mark_void: 'Void',
    marksCaption: 'You = day stem palace · Matter = hour stem palace · Void = empty palace this hour (xun kong)',
    jb_title: 'Ask the deity: is this slip for you?',
    jb_hint: 'Throw two moon blocks (jiaobei). One round and one flat means yes.',
    jb_throw: 'Throw the moon blocks', jb_again: 'Ask again with a new slip', jb_count: 'Throw {n} of 3',
    jb_holy: 'Holy throw (聖筊)', jb_holy_t: 'One round, one flat. The deity says yes. This slip is for you.',
    jb_laughing: 'Laughing throw (笑筊)', jb_laughing_t: 'Both flat. The deity smiles: the question is not yet clear. Ask again, more plainly.',
    jb_yin: 'Yin throw (陰筊)', jb_yin_t: 'Both round. The deity says not this one. Ask again and another slip will fall.',
    jb_kept: 'Three throws are done. The last slip stays with you.',
    jb_round: 'round up', jb_flat: 'flat up', jb_aria: 'Moon blocks: {a} and {b}',
  },
  zh: {
    docTitle: '方位經緯奇門占卜',
    tag: '天 時 · 地 利 · 人 和',
    subtitle: '子夜廟中，依你的時間、所在與面向，抽一支籤',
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
    cast: '搖　籤', casting: '搖籤中', castingSub: '依序讀取你的時間、地點、面向與所問之事……',
    skip: '跳過，直接看推演', an_title: '本局推演', an_hint: '每一行：讀了什麼，得出哪個數字。',
    gradeLabel: '籤等', slipFalls: '籤筒落下一支籤',
    an_time: '天時', an_time_why: '{name}時（第 {sc} 位）、{m} 分、{s} 秒，轉動八門輪。',
    an_place: '地利', an_place_val: '經帶 {lon} · 緯帶 {lat}', an_place_why: '位於 {lat}、{lon}，兩個地帶為八門輪加 {add} 步。',
    an_facing: '面朝', an_facing_why: '此向使八門輪偏移 {off} 步；若同一門落下，大勢加 1。',
    an_question: '所問雜湊', an_question_why: '你所問「{q}」被雜湊進種子。',
    an_question_empty: '未寫所問，空字串仍會參與起局。',
    an_gate: '落門', an_gate_why: '值使門{base}，輪轉 ({sum}) 除以 8 餘 {rot} 步，落在{gate}門（{gua}宮，{dir}）。',
    an_star: '九星與八神', an_star_why: '星{star}使大勢{sm}，神{deity}使猜忌{dm}。',
    an_trend: '大勢', an_trend_why: '門之底分＋雜湊＋面朝＋九星＝{v}／9。',
    an_susp: '猜忌', an_susp_why: '底分＋雜湊＋大勢＋險門＋八神＝{v}／9。',
    an_slip: '為何是這支籤', an_slip_val: '第 {n} 籤（運勢 {luck}）',
    an_slip_why: '{gate}門有籤：{all}。與大勢{trend}相近：{near}。雜湊選中第 {id} 籤。', an_slip_redraw: '擲筊後換籤，最終為第 {final} 籤。',
    boardTitle: '八 門 盤', boardCaption: '上北 · 下南 · 左西 · 右東',
    facingBadge: '面朝', facingHint: '面朝 {dir}，此向帶動 {gate}',
    plateInfo: '{gz}日 · {sc}時 · {clock} · 緯帶{lat} 經帶{lon} · 面朝{dir}',
    gateLabel: '落門',
    gateNature: '門性',
    gradeWhy: '門性只是起點。九星、八神與你的面向會再加減大勢，所以籤等可以和門性不同。',
    poemsAtGate: '此門共有 {n} 支籤常現。時辰流轉、分秒推移，再起一局即另一局面。',
    drawSlip: '出　籤', recast: '重起',
    trend: '大勢', suspicion: '猜忌',
    trendWords: ['低迷', '平穩', '興旺'], suspWords: ['淡', '中', '濃'],
    slipNo: '第{n}籤', sealCaption: '這是一封封緘的密函，交給任一 AI 即可解碼。',
    cipherLabel: '籤符碼', gateChip: '落門 {gate}',
    hiddenNote: '籤中寓意不在此處說破。請攜此籤，如問廟祝一般，交予任一 AI 解讀。',
    copy: '一鍵複製：籤詩＋暗號＋AI 解籤提示詞', copied: '✓ 已複製，貼給任何 AI 即可解籤',
    again: '重新開始', saveImg: '存成圖片', saving: '製圖中…',
    copyLink: '複製連結', linkCopied: '✓ 已複製連結', asked: '所問：{q}',
    dialAria: '面朝方位羅盤', slider: '面朝角度',
    disclaimer1: '本工具為實驗性占卜與文化趣味創作，所有籤詩、符記與推演皆為程式確定性生成，並非事實預測。',
    disclaimer2: '內容不構成醫療、法律或投資建議；重大決策請諮詢專業人士。',
    toggleAria: '切換語言',
    fc_title: '八向同問', fc_aria: '八個面向比較',
    fc_line: '換一個面向，盤就不同。時間、地點、所問不變，只轉面向。',
    fc_chosen: '你的', fc_best: '最佳', fc_trend: '大勢',
    fc_preview: '{dir}：{gate}，{grade}，大勢 {trend}/9，猜忌 {susp}/9。', fc_preview_note: '僅供預覽，你的籤不變。',
    you_title: '你與所問之事', you_val: '你 {y} · 事 {m}',
    you_why: '「你」（日干{ds}）落{yg}宮，屬{ye}；「所問之事」（時干{hs}）落{mg}宮，屬{me}。{rel}',
    rel_same: '五行相同：你與此事同步而行。',
    rel_generates: '你生此事：你的心力會投入其中。',
    rel_generatedBy: '此事生你：它會回頭扶持你。',
    rel_overcomes: '你剋此事：你佔上風。',
    rel_overcomeBy: '此事剋你：它的分量重於你。',
    you_void: '此時辰空亡之宮：{list}。空亡隨「旬」而定，不隨面朝方位改變，所以每隔數個時辰才會換。',
    mark_you: '你', mark_matter: '事', mark_void: '空',
    marksCaption: '你＝日干宮 · 事＝時干宮 · 空 = 此時辰空亡之宮',
    jb_title: '請問神明：此籤是否屬於你？',
    jb_hint: '擲兩枚筊杯。一圓一平，便是聖筊。',
    jb_throw: '擲　筊', jb_again: '再問一次，換一支籤', jb_count: '第 {n} 擲（共三擲）',
    jb_holy: '聖筊', jb_holy_t: '一圓一平，神明應允。此籤屬於你。',
    jb_laughing: '笑筊', jb_laughing_t: '兩平，神明微笑：所問尚未明朗，請說得更清楚再問。',
    jb_yin: '陰筊', jb_yin_t: '兩圓，神明示意不是這支。再問一次，另有一籤落下。',
    jb_kept: '三擲已畢，最後這支籤留給你。',
    jb_round: '圓面朝上', jb_flat: '平面朝上', jb_aria: '筊杯：{a}、{b}',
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
