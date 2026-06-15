export interface NavChild {
  label: string
  href: string
  subs?: string[]
}
export interface NavItem {
  label: string
  ja?: string
  href: string
  children?: NavChild[]
}

const c = (label: string, href = '#', subs?: string[]): NavChild => ({ label, href, subs })

// 本家メガメニューの実測（en/ja見出し・各itemの入れ子サブリンク含む）に準拠
export const NAV_ITEMS: NavItem[] = [
  {
    label: 'Company',
    ja: '企業情報',
    href: '#company',
    children: [
      c('会社概要'),
      c('CEO'),
      c('役員紹介'),
      c('沿革'),
      c('Global Action', '#global'),
      c('Valuence in Numbers', '#numbers'),
      c('Group', '#group', ['Valuence Japan', 'ALLU Hong Kong', 'Valuence Technologies', 'Valuence Ventures']),
    ],
  },
  {
    label: 'Philosophy',
    ja: '企業理念',
    href: '#philosophy',
    children: [c('Our Philosophy', '#philosophy'), c('Purpose'), c('Mission'), c('Core Value'), c('Value Design Map'), c('Value Mind')],
  },
  {
    label: 'Business',
    ja: '事業紹介',
    href: '#business',
    children: [
      c('買取事業', '#business-purchasing'),
      c('小売事業', '#business-retail'),
      c('オークション事業', '#business-auction'),
      c('不動産事業', '#business-realEstate'),
      c('自動車事業', '#business-cars'),
      c('テクノロジー事業', '#business-technologies'),
      c('スポーツ事業', '#business-sports'),
    ],
  },
  {
    label: 'News',
    ja: 'ニュース',
    href: '#news',
    children: [c('All', '#news'), c('プレスリリース'), c('お知らせ'), c('メディア掲載')],
  },
  {
    label: 'IR',
    ja: 'IR・投資家情報',
    href: '#numbers',
    children: [
      c('経営方針', '#', ['トップメッセージ', 'コーポレート・ガバナンス', 'ディスクロージャー・ポリシー', 'リスク情報']),
      c('財務・業績情報', '#', ['財務サマリ', '経営成績', '財務状況', 'キャッシュ・フローの状況']),
      c('投資家の皆さまへ', '#', ['バリュエンスのあゆみ', 'バリュエンスの事業', '中期経営計画', '数字で見るバリュエンス']),
      c('IR Topics'),
      c('IRライブラリ', '#', ['決算短信・決算説明資料', '有価証券報告書・四半期報告書', '適時開示情報']),
      c('株式・株主情報', '#', ['銘柄基本情報', '株価情報', '株主総会関連情報', '配当情報', '株式手続き', '定款・株式取扱規則', '電子公告']),
      c('IRカレンダー'),
      c('株価情報'),
      c('免責事項'),
      c('FAQ'),
    ],
  },
  {
    label: 'Sustainability',
    ja: 'サステナビリティ',
    href: '#philosophy',
    children: [
      c('サステナビリティ', '#', ['Sustainability News', 'Message', '重点テーマとめざす姿', 'マテリアリティ特定のプロセス', '指標と目標と進捗状況', 'FY25 進捗状況と取り組み', '価値創造ストーリー', 'ステークホルダーエンゲージメント', 'コラボレーションネットワークと外部評価', '基本方針']),
      c('Environment', '#', ['Resale Impact', '気候変動対策', 'TCFD提言に沿った情報開示', 'アップサイクル', '環境に配慮した店舗デザイン']),
      c('Social', '#', ['人権尊重', '人材育成戦略・方針', '健康経営', '社内環境整備方針・取り組み', 'ダイバーシティ＆インクルージョン']),
      c('Governance', '#', ['コーポレートガバナンス', 'コンプライアンス', 'データプライバシー＆セキュリティ']),
      c('価値創造ストーリー'),
      c('ESGデータ', '#', ['Environment', 'Social', 'Governance']),
      c('コミュニティとの共存共栄'),
    ],
  },
  {
    label: 'Recruit',
    ja: '採用情報',
    href: '#recruit',
    children: [c('新卒採用'), c('中途採用'), c('アスリート採用'), c('バリューデザイナー採用'), c('Valuence Records')],
  },
]
