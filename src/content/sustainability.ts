/**
 * 本家 valuence.inc/sustainability/ から実測抽出した構造化データ（2026-06-21）。
 * 推測・創作なし。空セルは原本の空白（目標未設定）を表す。
 */

// ヒーロー直下サブナビ（本家10項目・実アンカー）
export const SUB_NAV: [string, string][] = [
  ['Sustainability News', '#sustainabilityNews'],
  ['Message', '#message'],
  ['Key Themes and Our Aim to be', '#keyThemes'],
  ['Materiality and its Process of Identification', '#materialityProcess'],
  ['Indicators, targets and their progress', '#indicators'],
  ['Value Creation Story', '#vcs'],
  ['Basic Policy', '#basicPolicy'],
  ['Promotion System', '#promotionSystem'],
  ['Corporate Philanthropy', '#corporatePhilanthropy'],
  ['ESG Data', '#esgData'],
]

export interface IndicatorRow {
  theme: string
  materiality: string
  indicator: string
  fy27: string
  fy30: string
  fy24: string
  fy25: string
}

// 指標と目標と進捗状況（#indicators）— 29行・4重点テーマ×17マテリアリティ
export const INDICATOR_ROWS: IndicatorRow[] = [
  { theme: '01. ⼈⽣の選択肢が広がる価値提供', materiality: '1. 持続可能な消費の促進', indicator: 'Resale Impact（GHG排出削減貢献量）※1', fy27: '-', fy30: '-', fy24: '-', fy25: '7,486 t-CO₂e' },
  { theme: '01. ⼈⽣の選択肢が広がる価値提供', materiality: '1. 持続可能な消費の促進', indicator: 'リペアサービス提供件数', fy27: '5万件以上', fy30: '', fy24: '約4万件', fy25: '約4.5万件' },
  { theme: '01. ⼈⽣の選択肢が広がる価値提供', materiality: '2. 人生の選択肢が広がる商品とサービスの提供', indicator: 'なんぼや以外（海外含む）の仕入高比率', fy27: '25%以上', fy30: '', fy24: '16.1%', fy25: '18.4%' },
  { theme: '01. ⼈⽣の選択肢が広がる価値提供', materiality: '5. 顧客のファン化と長期的な顧客関係', indicator: '買取顧客リピーター比率※2', fy27: '50%以上', fy30: '', fy24: '46.8%', fy25: '49.3%' },
  { theme: '02. モノと思いが循環するグローバル経済圏', materiality: '3. 革新的・創造的なマーケットのデザイン', indicator: 'オークション委託比率', fy27: '40%以上', fy30: '', fy24: '29.0%', fy25: '38.3%' },
  { theme: '02. モノと思いが循環するグローバル経済圏', materiality: '3. 革新的・創造的なマーケットのデザイン', indicator: '小売売上高比率', fy27: '25%以上', fy30: '', fy24: '16.7%', fy25: '20.6%' },
  { theme: '02. モノと思いが循環するグローバル経済圏', materiality: '3. 革新的・創造的なマーケットのデザイン', indicator: '海外仕入高成長率', fy27: 'CAGR 25%以上', fy30: '', fy24: '-', fy25: '-' },
  { theme: '02. モノと思いが循環するグローバル経済圏', materiality: '7. データプライバシーとサイバーセキュリティ', indicator: '情報セキュリティに関する従業員研修の実施率', fy27: '100%', fy30: '100%継続', fy24: '95%', fy25: '95%' },
  { theme: '02. モノと思いが循環するグローバル経済圏', materiality: '7. データプライバシーとサイバーセキュリティ', indicator: '個人情報漏洩に関するヒューマンエラー件数', fy27: '0件', fy30: '0件継続', fy24: '5件', fy25: '5件' },
  { theme: '02. モノと思いが循環するグローバル経済圏', materiality: '10. コミュニティとの共存共栄', indicator: '事業活動と社会貢献活動を通じたコミュニティエンゲージメント状況', fy27: '-', fy30: '-', fy24: '地域の子供たちを対象にしたお仕事体験ワークショップの実施（なんぼや鹿児島センテラス天文館店）／Valuence INFINITIESを通じたダンス業界のエンパワーメント／社会貢献活動', fy25: '地域の子供たちを対象にしたお仕事体験ワークショップの実施（11件）／Valuence INFINITIESを通じたダンス業界のエンパワーメント／HATTRICK Auctionを通じたチャリティオークションの開催（106件）' },
  { theme: '02. モノと思いが循環するグローバル経済圏', materiality: '13. 責任あるマーケティングと消費者意識', indicator: '法令を遵守したマーケティングと消費者への有用な情報提供状況', fy27: '-', fy30: '-', fy24: 'グリーンクレームに関する従業員研修の実施', fy25: '当社グループのすべてのマーケティングコミュニケーションを対象とした「責任あるマーケティング方針」の策定／責任あるマーケティング方針' },
  { theme: '03. Value Designの源泉となる文化と人材力', materiality: '8. 労働安全衛生と従業員のウェルビーイング', indicator: '従業員エンゲージメントスコア', fy27: '4.0', fy30: '4.2', fy24: '3.6', fy25: '3.7' },
  { theme: '03. Value Designの源泉となる文化と人材力', materiality: '9. 人材獲得・定着・人材開発', indicator: 'eNPS', fy27: '-50', fy30: '-40', fy24: '-63', fy25: '-62' },
  { theme: '03. Value Designの源泉となる文化と人材力', materiality: '9. 人材獲得・定着・人材開発', indicator: '離職率', fy27: '14%', fy30: '12%', fy24: '16.1%', fy25: '15.4%' },
  { theme: '03. Value Designの源泉となる文化と人材力', materiality: '9. 人材獲得・定着・人材開発', indicator: '一人あたり教育時間', fy27: '80時間', fy30: '90時間', fy24: '74時間', fy25: '63時間' },
  { theme: '03. Value Designの源泉となる文化と人材力', materiality: '9. 人材獲得・定着・人材開発', indicator: 'My Missionの設定率', fy27: '100%', fy30: '100％継続', fy24: '86%', fy25: '92%' },
  { theme: '03. Value Designの源泉となる文化と人材力', materiality: '14. DEIB', indicator: '女性管理職比率※3', fy27: '25%', fy30: '30%', fy24: '13.6%', fy25: '14.6%' },
  { theme: '03. Value Designの源泉となる文化と人材力', materiality: '14. DEIB', indicator: '女性取締役比率', fy27: '-', fy30: '30%', fy24: '16.7%', fy25: '18.2%' },
  { theme: '03. Value Designの源泉となる文化と人材力', materiality: '14. DEIB', indicator: '男性育休取得率', fy27: '80%', fy30: '100%', fy24: '76.9%', fy25: '100%' },
  { theme: '03. Value Designの源泉となる文化と人材力', materiality: '14. DEIB', indicator: '男女間賃金格差※4', fy27: '80%', fy30: '85%', fy24: '70.9%', fy25: '72.8%' },
  { theme: '04. 地球・社会にとって誠実な事業運営', materiality: '4. ガバナンス・コンプライアンス・ビジネス倫理', indicator: 'グループ行動規範の従業員研修受講率', fy27: '100%', fy30: '100%継続', fy24: '-', fy25: '100%' },
  { theme: '04. 地球・社会にとって誠実な事業運営', materiality: '4. ガバナンス・コンプライアンス・ビジネス倫理', indicator: 'CGコード※プライム基準', fy27: '-', fy30: '全項目コンプライ', fy24: '-', fy25: '-' },
  { theme: '04. 地球・社会にとって誠実な事業運営', materiality: '6. 人権尊重', indicator: '人権デューデリジェンスの仕組みの構築状況', fy27: '-', fy30: '-', fy24: 'グループ人権方針策定／人権に関する従業員研修の実施', fy25: '人権に関する従業員研修の継続' },
  { theme: '04. 地球・社会にとって誠実な事業運営', materiality: '11. 気候変動対策', indicator: 'GHG排出量削減率（スコープ1,2）（基準年：FY23）', fy27: '50%', fy30: '90%', fy24: '13.4%増', fy25: '22.2%増' },
  { theme: '04. 地球・社会にとって誠実な事業運営', materiality: '11. 気候変動対策', indicator: '再生可能エネルギー電力比率', fy27: '50%', fy30: '100%', fy24: '1.3%', fy25: '12.8%' },
  { theme: '04. 地球・社会にとって誠実な事業運営', materiality: '11. 気候変動対策', indicator: 'GHG排出量（スコープ1,2,3）', fy27: '-', fy30: 'カーボンニュートラル', fy24: '96,416 t-CO₂e', fy25: '89,420 t-CO₂e' },
  { theme: '04. 地球・社会にとって誠実な事業運営', materiality: '12. ステークホルダーエンゲージメント', indicator: 'ステークホルダーエンゲージメントを経営に反映させるための仕組みの構築状況', fy27: '-', fy30: '-', fy24: '-', fy25: '当社事業活動への影響度評価を踏まえ、8つの主要なステークホルダーを特定／ステークホルダーエンゲージメント' },
  { theme: '04. 地球・社会にとって誠実な事業運営', materiality: '15. 廃棄物管理', indicator: 'プラスチック梱包材におけるリサイクル素材使用比率※5', fy27: '-', fy30: '50%', fy24: '-', fy25: '65%' },
  { theme: '04. 地球・社会にとって誠実な事業運営', materiality: '16. 水資源管理', indicator: '水使用量・排水量把握状況※6', fy27: '-', fy30: '-', fy24: '-', fy25: '水使用量 61,709㎥' },
  { theme: '04. 地球・社会にとって誠実な事業運営', materiality: '17. 生物多様性', indicator: '生物多様性への対応状況', fy27: '-', fy30: '-', fy24: '-', fy25: '自然資本との関係を評価するため枠組・手法等の情報収集の実施' },
]

export interface StakeholderRow {
  stakeholder: string
  value: string
  dialogue: string
}

// ステークホルダー・エンゲージメント（#stakeholderEngagement）— 8ステークホルダー
export const STAKEHOLDER_ROWS: StakeholderRow[] = [
  { stakeholder: 'お客さま', value: '⼈⽣の選択肢が広がる商品・サービスの提供／対話を通じたご要望やニーズの把握と満足度の向上／安心して利用できるグローバルプラットフォームの提供／サステナビリティに関する意識啓発', dialogue: 'お客さまアンケート／営業活動、カスタマーサービス、口コミ等による日々の対話／ホームページやメディア等での情報発信' },
  { stakeholder: '従業員', value: '企業理念の浸透／人権尊重と多様性を大切にする職場環境の形成／透明性のある公平・公正な人事評価／個性や才能を発揮し、成長できる教育体制の整備／夢やキャリアを追求し、新たな可能性に挑戦できる環境の整備', dialogue: '従業員エンゲージメント調査／社内イントラサイトでの情報発信／各種研修・セミナーを通じた能力開発機会の提供と事後アンケートの実施／経営層による理念浸透研修・四半期報告会' },
  { stakeholder: '株主・投資家/金融機関', value: '経営戦略の妥当性と一貫性／適切な株主還元／透明性と信頼性のある情報開示', dialogue: '株主総会、決算説明会、個別ミーティング／ホームページ、株主通信、各種説明会資料等の情報発信／ESG等に関連する評価・調査機関からのアンケート対応／取引金融機関との定期的な対話・関係構築' },
  { stakeholder: 'ビジネスパートナー', value: '公正で公平な取引関係の構築／リユース業界の発展への貢献／サステナビリティに関する意識啓発', dialogue: '日々の対話、個別ミーティング／ホームページやメディア等での情報発信' },
  { stakeholder: '政府関係機関', value: '各種関係法令、規制の遵守及び報告・届け出', dialogue: '専門・関係部署を通じた対話／業界団体を通じた政策提言' },
  { stakeholder: '地域社会', value: '地域の社会課題解決への貢献', dialogue: '地元コミュニティとの対話' },
  { stakeholder: '業界団体', value: 'リユース業界の変革推進／気候変動、生物多様性などの課題に対する自社及び業界全体の意識向上と対応の推進', dialogue: '業界団体の活動・勉強会等への参画' },
  { stakeholder: 'Mission「大切なことにフォーカスして生きる人を増やす」の体現者', value: '人々の心を動かし、理念への共感と行動を生み出す活動の支援', dialogue: '南葛SCへの運営支援／Valuence INFINITIESやデュアルキャリアメンバーとの日々の対話、理念浸透研修' },
]

export interface PolicyGroup {
  en: string
  ja: string
  items: string[]
}

// 基本方針（#basicPolicy）— E/S/G の3ブロックと方針リスト（Governance に人権方針・行動規範を含む7件）
export const POLICY_GROUPS: PolicyGroup[] = [
  { en: 'Environment', ja: '環境', items: ['環境基本方針'] },
  { en: 'Social', ja: '社会', items: ['ダイバーシティポリシー', '人材育成方針', '社会貢献活動方針', 'カスタマーハラスメントに対する基本方針', '責任あるマーケティング方針'] },
  { en: 'Governance', ja: 'ガバナンス', items: ['コーポレート・ガバナンス基本方針', '社外取締役の独立性判断基準', '内部統制システムの基本方針', 'サプライヤー行動規範', '情報セキュリティポリシー', '人権方針', '行動規範'] },
]

// ───────────────────────────────────────────────────────────
// SustainabilityPage.vue から移設したプレゼン用データ（実測・実データ）。
// ───────────────────────────────────────────────────────────

// 段違い2枚重ね写真コラージュの本家実測座標（container 幅 1140 基準・%）。
export const OVERLAP = {
  intro: {
    aspect: '1140/606',
    back: { src: 'img_59.webp', left: '30.1%', top: '0%', width: '59.8%', ratio: '682/471' },
    front: { src: 'img_60.webp', left: '10.1%', top: '57.1%', width: '34.2%', ratio: '390/260' },
  },
  materiality: {
    aspect: '1140/531',
    back: { src: 'img_31.webp', left: '53.4%', top: '0%', width: '46.6%', ratio: '1/1' },
    front: { src: 'img_30.webp', left: '19.8%', top: '24.1%', width: '31.9%', ratio: '1/1' },
  },
  esgTop: {
    aspect: '1140/524',
    back: { src: 'img_61.webp', left: '40.2%', top: '29%', width: '48.9%', ratio: '558/372' },
    front: { src: 'img_62.webp', left: '17%', top: '0%', width: '31.9%', ratio: '364/237' },
  },
} as const

// 矢印リング: vcs-arrow.webp は1セグメント(1本の矢印)。本家どおり5枚を
// 回転(実測: 親34.797° + 個別5/70/138/205/285°)+スケール違いで重ね、五角の循環リングを形成。
export const VCS_ARROWS = [
  { rot: 39.8, w: '100%' },
  { rot: 104.8, w: '86.7%' },
  { rot: 172.8, w: '79.6%' },
  { rot: 239.8, w: '97%' },
  { rot: 319.8, w: '100%' },
]

// 価値創造ストーリー: 5イラストを本家実測の五角頂点に配置（container 1140 / 高さ1103 基準の center %）。
export const VCS_ILLUST = [
  { no: '1', label: 'Input', illust: 'vcs-illust_01.webp', cx: '53%', cy: '13.9%', w: '29.7%' },
  { no: '2', label: 'Business activities', illust: 'vcs-illust_02.webp', cx: '89.6%', cy: '41.3%', w: '23.5%' },
  { no: '3', label: 'Output', illust: 'vcs-illust_03.webp', cx: '76.3%', cy: '85.8%', w: '27.4%' },
  { no: '4', label: 'Outcome', illust: 'vcs-illust_04.webp', cx: '28.5%', cy: '85.4%', w: '24.8%' },
  { no: '5', label: 'Circular Design for the Earth and Us', illust: 'vcs-illust_05.webp', cx: '14.6%', cy: '43.4%', w: '31.8%' },
]

// Sustainability News（実データ・実記事URL）
const O = 'https://www.valuence.inc'
export const news = [
  { date: '2026.04.10', title: 'バリュエンス、ブランドリセールの環境価値を可視化 「Resale Impact」の算定方法を更新、2025年度実績も開示', img: 'Resale-impact2025.jpg', url: O + '/news/2026/04/10/resale-impact-2025/' },
  { date: '2026.01.09', title: '2025年度の環境関連指標の進捗状況を公開', img: '20250227_release_thumbnail_Valuence-1080x720.jpg', url: O + '/news/2026/01/09/environment-related_indicators_2025/' },
  { date: '2025.03.21', title: '2024年度の温室効果ガス排出量を算定', img: '20250227_release_thumbnail_Valuence-1080x720.jpg', url: O + '/news/2025/03/21/fy24-ghg/' },
  { date: '2025.01.10', title: 'バリュエンス、2024年度の環境負荷の削減貢献量を算出！リユースによるCO₂排出削減貢献量は531万トン', img: '250109_sastena_LCA_JP-1080x720.jpg', url: O + '/news/2025/01/10/resale-impact-2024/' },
  { date: '2024.04.12', title: '2023年度の温室効果ガス排出量を算定', img: 'TOP-1.jpg', url: O + '/news/2024/04/12/valuence_2023_ghg/' },
  { date: '2024.01.12', title: 'バリュエンス、2023年度の環境負荷の削減貢献量を算出！リユースによるCO₂排出削減貢献量は482万トン', img: 'Resale-Impact-top-jp_2.jpg', url: O + '/news/2024/01/12/fy23-resale-impact/' },
]

// 4つの重点テーマ（実データ）
export const themes = [
  { no: '01', title: '⼈⽣の選択肢が広がる価値提供', body: '人々が「大切なことにフォーカスして生きていける」未来をつくるためには、一人ひとりが自分にとっての豊かな生き方について追求する必要があります。バリュエンスは、お客さまの人生で起こるさまざまな選択や場面に寄り添い、豊かさを育み、人生における選択肢が広がる商品・サービスを提供することを目指します。' },
  { no: '02', title: 'モノと思いが循環するグローバル経済圏', body: '世界中の人々が「大切なことにフォーカス」できるようになる結果、人と地球がともに豊かになりつづけ、世界の幸せにつながると考えています。バリュエンスは、すべての人が安心して利用できるマーケットプレイスのもと、コミュニティとの共存共栄を通じて、実物資産の循環と心の豊かさが波及するグローバル経済圏を構築し、拡大させることを目指します。' },
  { no: '03', title: 'Value Designの源泉となる文化と人材力', body: '従業員一人ひとりが、夢やキャリアを追求し、可能性を広げていくアクションを模索しつづけることが、Valuenceに関わるすべての人が大切なことにフォーカスするためのValue Designの起点となります。バリュエンスは、従業員一人ひとりが心身ともに健康で、個性や才能を発揮できるような応援やサポートと、全員が居場所を感じられる文化の醸成を目指します。' },
  { no: '04', title: '地球・社会にとって誠実な事業運営', body: '私たちが中長期にわたり循環をデザインするためには、豊かな地球環境や社会のもと、強靭なガバナンス体制を構築し持続的に企業を成長させることが必要不可欠です。バリュエンスは、地球環境、社会を含むステークホルダーと誠実に向き合いながら、倫理的かつ公正な判断のもとで事業を運営することを目指します。' },
]

// マテリアリティ特定のプロセス（実データ）
export const steps = [
  { no: 'STEP 1', title: 'ESG課題／機会の把握と抽出', body: 'ESGに関連する国際的なガイドライン、評価機関などを参考に、マテリアリティの候補となるESG課題／機会を抽出しました。' },
  { no: 'STEP 2', title: 'ステークホルダーの声の収集', body: '顧客及び海外を含む全従業員にアンケートを実施し、当社に期待する課題を評価してもらいました。' },
  { no: 'STEP 3', title: 'マテリアリティの特定', body: '経営陣及び有志社員によるワークショップを開催し、重要度の評価を行いました。それらの結果をもとに、マテリアリティ・マトリックスにマッピングし、17のマテリアリティを特定しました。' },
  { no: 'STEP 4', title: '承認と分科会の設置', body: '17のマテリアリティはESG推進委員会で審議し、取締役会で承認しました。これに基づき、マテリアリティを４つの重点テーマに整理しました。各テーマごとに分科会を設置し、ESG推進委員を責任者として選任しています。' },
  { no: 'STEP 5', title: '指標、目標、アクションプランの策定', body: '関連部門から選出された代表者で構成される各分科会では、マテリアリティごとに達成度を測るための指標と目標、およびアクションプランを策定しました。目標の達成に向け、ESG推進委員会と関連部門との連携を深めていきます。' },
]

// マテリアリティ・マトリクス（本家STEP5の2軸チャート: 17項目を ●◆■▲ でプロット）
// 重点テーマ→マーカー: c=人生の選択肢…(●緑) / d=モノと思い…(◆緑) / s=Value Design…(■青) / t=地球・社会…(▲黄)
export const MM_THEME: Record<string, { glyph: string; color: string }> = {
  c: { glyph: '●', color: '#3ca96c' },
  d: { glyph: '◆', color: '#3ca96c' },
  s: { glyph: '■', color: '#6fb3d6' },
  t: { glyph: '▲', color: '#e0c61f' },
}
// row: 0=重大 / 1=大 / 2=中（縦・地球社会への影響度）, col: 0=中 / 1=大 / 2=重大（横・事業への影響度）
export const MATERIALITY = [
  { no: 1, label: '持続可能な消費の促進', th: 'c', row: 0, col: 2 },
  { no: 2, label: '人生の選択肢が広がる商品とサービスの提供', th: 'c', row: 0, col: 2 },
  { no: 3, label: '革新的・創造的なマーケットのデザイン', th: 'd', row: 0, col: 2 },
  { no: 4, label: 'ガバナンス・コンプライアンス・ビジネス倫理', th: 't', row: 0, col: 2 },
  { no: 5, label: '顧客のファン化と長期的な顧客関係', th: 'c', row: 0, col: 2 },
  { no: 10, label: 'コミュニティとの共存共栄', th: 'd', row: 0, col: 1 },
  { no: 6, label: '人権尊重', th: 't', row: 1, col: 2 },
  { no: 7, label: 'データプライバシーとサイバーセキュリティ', th: 'd', row: 1, col: 2 },
  { no: 8, label: '労働安全衛生と従業員のウェルビーイング', th: 's', row: 1, col: 2 },
  { no: 11, label: '気候変動対策', th: 't', row: 1, col: 1 },
  { no: 12, label: 'ステークホルダー・エンゲージメント', th: 't', row: 1, col: 1 },
  { no: 13, label: '責任あるマーケティングと消費者意識', th: 'd', row: 1, col: 1 },
  { no: 14, label: 'DEIB', th: 's', row: 1, col: 1 },
  { no: 9, label: '人材獲得・定着・人材開発', th: 's', row: 2, col: 2 },
  { no: 15, label: '廃棄物管理', th: 't', row: 2, col: 1 },
  { no: 16, label: '水資源管理', th: 't', row: 2, col: 1 },
  { no: 17, label: '生物多様性', th: 't', row: 2, col: 0 },
]
export const mmCell = (row: number, col: number) =>
  MATERIALITY.filter((m) => m.row === row && m.col === col).sort((a, b) => a.no - b.no)
export const MM_LEGEND = [
  { th: 'c', label: '人生の選択肢が広がる価値提供' },
  { th: 'd', label: 'モノと思いが循環するグローバル経済圏' },
  { th: 's', label: 'Value Designの源泉となる文化と人材力' },
  { th: 't', label: '地球・社会にとって誠実な事業運営' },
]

// E / S / G フルバナー（実データ）
export const esg = [
  { en: 'Environment', kv: 'kv_30.webp', body: 'バリュエンスグループは循環型経済への移行、気候変動の抑制、自然との共生を環境課題と認識し、環境基本方針を定めました。さらに、リユースによる環境フットプリントの削減貢献量を可視化した「Resale Impact」の開発や国内外イニシアチブへの加盟、2030年までのカーボンニュートラル実現に向けた活動など、脱炭素と環境負荷の低減に取り組んでいます。', mb: 'u-mb8' },
  { en: 'Social', kv: 'kv_31.webp', body: 'バリュエンスグループの理念および中期ビジョンの達成に向けて、人材の専門性の強化と組織の多様性の確保に取り組み、人材の価値を最大限に引き出すことは、バリュエンスにとって最も重要な経営課題の一つであると考えています。「労働安全衛生と従業員のウェルビーイング」「人材獲得・定着・人材開発」「DEIB」を人的資本に関するマテリアリティとして、さまざまな取り組みを推進しています。', mb: 'u-mb8' },
  { en: 'Governance', kv: 'kv_32.webp', body: 'バリュエンスグループは、コーポレートガバナンスの充実、強化を重要課題の１つとして掲げており、各種方針のもと、経営の効率性、透明性を高め、迅速かつ公正な意思決定を確保し、持続的な企業価値向上を目指しています。', mb: 'u-mb140' },
]

// イニシアチブ（実データ）
export const initiatives = [
  { name: 'Japan Sustainable Fashion Alliance', img: 'planet-img_03.webp', href: 'https://jsfa.info/' },
  { name: 'Ellen MacArthur Foundation', img: 'planet-img_04.webp', href: 'https://www.ellenmacarthurfoundation.org/' },
  { name: 'The Fashion Pact', img: 'planet-img_05.webp', href: 'https://www.thefashionpact.org/' },
  { name: 'GX フューチャー・コンソーシアム', img: 'planet-gx_future_consortium-20260428.webp', href: 'https://gx-future-consortium.go.jp/' },
]
// 外部評価（実データ）
export const evaluations = [
  { name: 'CDP「気候変動」分野でB評価を獲得', img: 'evaluation-img_cdp.webp' },
  { name: '日経SDGs経営調査で★3評価を獲得', img: 'evaluation-img_sdgs.webp' },
  { name: '健康経営優良法人2026（大規模法人部門）に認定', img: 'evaluation-img_kenkoukeiei-2026.webp' },
]

// コミュニティとの共存共栄（実データ）
export const community = [
  { title: 'BLUE BATON 子どもたちと地球のために、 今すぐできること', img: 'community-bluebaton-2026.webp', body: '2018年5月5日、子どもの日にスタートした、すべての子どもが平等にチャンスを得られる社会を願う寄付プログラム。お客さまの着なくなった服の売上全額を、「公益社団法人チャンス・フォー・チルドレン」へ寄付し、日本の子どもの貧困連鎖をくいとめる活動に貢献します。', link: 'BLUE BATON' },
  { title: '査定士のおしごと体験会 小学生とその保護者を対象に、 親子で楽しめるおしごと体験会を開催', img: 'community-img_oshigototaiken.webp', body: '「なんぼや」の査定士になりきり、本物の金や宝石を鑑定しながら、リユースを楽しく学べる機会を提供し、「モノを大切に使い続けること」を伝えています。2025年までに全国12か所で開催し、今後も継続的に多くの子どもたちに学びの機会を届けていきます。' },
  { title: '教育支援（2026年） 学校法人花沢学園 明聖高等学校 ダンス教育パートナーシップ', img: 'community-img_meisei.webp', body: '「Valuence INFINITIES」のダンサーが特別授業を担当。ダンスを通じた身体表現により、生徒の表現力・コミュニケーション力・協調性を育み、一人ひとりの個性と可能性の開花をサポートしています。', link: 'Valuence INFINITIES × 明聖高等学校 ダンスカリキュラム 成果発表会を開催' },
  { title: '教育支援（2026年） テキサス・クリスチャン大学 国際ビジネス講義', img: 'community-img_texas_christian_univ.webp', body: 'MBAの学生を対象に、日本のラグジュアリーリユース市場とサーキュラーなサプライチェーン戦略についてのディスカッションや講義を実施しました。', link: 'Texas Christian University' },
  { title: '教育支援（2025年） 多摩美術大学 統合デザイン学科 「物質と価値の循環デザイン」授業', img: 'community-img_tamabi.webp', body: '当社の施設を訪問し、リユースやアップサイクルの現場を体感しながら、循環型の価値創造の可能性について探究する授業を実施しました。', link: '多摩美術大学　統合デザイン学科' },
  { title: '教育支援（2025年） ノーステキサス大学 国際ビジネス講義', img: 'community-img_north_texas.webp', body: 'マーチャンダイジングを専門とする教員に対し、日本のラグジュアリーリユース市場とサーキュラーエコノミーのビジネスモデルについて講義を行いました。', link: 'University of North Texas' },
]
