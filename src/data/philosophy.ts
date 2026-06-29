/**
 * 本家 valuence.inc/philosophy/ の理念データ。PhilosophyPage.vue から移設（本文・実測値は不変）。
 */

// パーパス / ミッション / コアバリュー（本家実測の見出し・サブ・画像）
export const pillars = [
  {
    en: 'Purpose',
    sub: '私たちの世界に対しての存在意義',
    title: '地球、そして私たちのために\n循環をデザインする。',
    body: '「Circular Design」\n人と地球がともに豊かに、幸せでありつづける、循環型の事業活動をデザインすることです。\nそれは、誰かの不要なモノを、次に必要とする人につないでいくこと。そして、お客さまにモノの廃棄を抑制することで気づきを与え、共感を得て、社会課題をお客さまと共に解決するための事業をデザインしていくことです。',
    img: 'philosophy-img_04.webp',
    aspect: '446 / 623',
    layout: 'imgLeft',
  },
  {
    en: 'Mission',
    sub: '私たちの使命',
    title: '大切なことにフォーカスして\n生きる人を増やす',
    body: 'グローバリゼーションには、光と影があります。経済が発展すると同時に、貧困、環境破壊、格差の拡大、超高齢社会など、日本だけではなく世界で起こるさまざまな問題が、私たちに問いかけます。\n\n「人生において、本当に大切なものは何か？」私たちは、物質的な豊かさだけではなく、一人ひとりの生き方の豊かさを追求する、「大切なことにフォーカスして生きる」ことが、これからの世界の幸せに繋がると考えています。',
    img: 'philosophy-img_05.webp',
    aspect: '796 / 524',
    layout: 'imgRight',
  },
  {
    en: 'Core Value',
    sub: '私たちが提供する価値',
    title: '本当の豊かさを問い、\n可能性を広げるアクションを。',
    body: 'お客さまに提供する、私たちの核となる価値や信念。',
    img: 'philosophy-img_06.webp',
    aspect: '658 / 447',
    layout: 'imgLeft',
  },
] as const

// 企業理念の関係図（現状→Mission→理想 を球サイズで階層表現・本家準拠）
export const rinenPillars = [
  { en: 'Core Value', ja: 'コアバリュー', badge: '現状', size: 112, desc: 'お客さまに提供する、<br />私たちの核となる価値や信念。' },
  { en: 'Mission', ja: 'ミッション', badge: '', size: 152, desc: '事業を通じて目指す、<br />私たちの中長期的な使命。' },
  { en: 'Purpose', ja: 'パーパス', badge: '理想', size: 200, desc: '世界に対して掲げる、<br />私たちの存在意義。' },
]

// Value Design Map 左カラム（理念 → コアバリュー）
export const vdmConcepts = [
  { en: 'Purpose', ja: 'Circular Design\nfor the Earth and Us' },
  { en: 'Mission', ja: '大切なことにフォーカスして\n生きる人を増やす' },
  { en: 'Core Value', ja: 'Value Design for Us' },
]
export const vdmValues = [
  { en: 'For Society', ja: '豊かさを、繋げよう。' },
  { en: 'For Business', ja: 'プロの、誇りを。' },
  { en: 'For Team', ja: '思いやる、共に創る。' },
  { en: 'For Progress', ja: '変化を、進化に。' },
  { en: 'For Me', ja: '好きを、究めよ。' },
]
// 球の同心円レイヤー（外→内）
export const vdmLayers = ['Earth', 'Local', 'Community', 'Family', 'Human']

// Value Mind — 行動指針（写真＋英語キャプション＋For X／日本語バリュー）
export const valueMind = [
  { en: 'Society', ja: '豊かさを、繋げよう。', caption: 'Weave the strands of prosperity\nthroughout the world.', img: 'img_54.jpg', aspect: '553 / 428' },
  { en: 'Business', ja: 'プロの、誇りを。', caption: 'Be professional.', img: 'img_53.jpg', aspect: '464 / 648' },
  { en: 'Progress', ja: '変化を、進化に。', caption: 'Advance forward with adaptability.', img: 'img_52.jpg', aspect: '359 / 385' },
  { en: 'Team', ja: '思いやる、共に創る。', caption: 'Think of others, design coherently.', img: 'img_51.jpg', aspect: '417 / 345' },
  { en: 'Me', ja: '好きを、究めよ。', caption: 'Pursue your\ntrue purpose.', img: 'img_50.jpg', aspect: '553 / 381' },
]
