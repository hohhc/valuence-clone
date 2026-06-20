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
