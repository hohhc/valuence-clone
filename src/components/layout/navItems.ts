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

// サブリンクはクローン内の実ページ/アンカーへ。JA見出しは本家メガメニューの実測。
export const NAV_ITEMS: NavItem[] = [
  {
    label: 'Company',
    ja: '企業情報',
    href: '/company',
    children: [
      c('会社概要', '/company#corporate'),
      c('CEO', '/company#ceo'),
      c('役員紹介', '/company#directors'),
      c('沿革', '/company#history'),
      c('Global Action', '/#global'),
      c('Valuence in Numbers', '/#numbers'),
      c('Group', '/company#group', ['Valuence Japan', 'ALLU Hong Kong', 'Valuence Technologies', 'Valuence Ventures']),
    ],
  },
  {
    label: 'Philosophy',
    ja: '企業理念',
    href: '/philosophy',
    children: [
      c('Our Philosophy', '/philosophy'),
      c('Purpose', '/philosophy'),
      c('Mission', '/philosophy'),
      c('Core Value', '/philosophy'),
      c('Value Design Map', '/philosophy'),
      c('Value Mind', '/philosophy'),
    ],
  },
  {
    label: 'Business',
    ja: '事業紹介',
    href: '/business',
    children: [
      c('買取事業', '/business'),
      c('小売事業', '/business'),
      c('オークション事業', '/business'),
      c('不動産事業', '/business'),
      c('自動車事業', '/business'),
      c('テクノロジー事業', '/business'),
      c('スポーツ事業', '/business'),
    ],
  },
  {
    label: 'News',
    ja: 'ニュース',
    href: '/news',
    children: [c('All', '/news'), c('プレスリリース', '/news'), c('お知らせ', '/news'), c('メディア掲載', '/news')],
  },
  {
    label: 'IR',
    ja: 'IR・投資家情報',
    href: '/ir',
    children: [
      c('経営方針', '/ir', ['トップメッセージ', 'コーポレート・ガバナンス', 'ディスクロージャー・ポリシー', 'リスク情報']),
      c('財務・業績情報', '/ir', ['財務サマリ', '経営成績', '財務状況', 'キャッシュ・フローの状況']),
      c('投資家の皆さまへ', '/ir', ['バリュエンスのあゆみ', 'バリュエンスの事業', '中期経営計画', '数字で見るバリュエンス']),
      c('IR Topics', '/ir'),
      c('IRライブラリ', '/ir', ['決算短信・決算説明資料', '有価証券報告書・四半期報告書', '適時開示情報']),
      c('株式・株主情報', '/ir', ['銘柄基本情報', '株価情報', '株主総会関連情報', '配当情報', '株式手続き', '定款・株式取扱規則', '電子公告']),
      c('IRカレンダー', '/ir'),
      c('株価情報', '/ir'),
      c('免責事項', '/ir'),
      c('FAQ', '/ir'),
    ],
  },
  {
    label: 'Sustainability',
    ja: 'サステナビリティ',
    href: '/sustainability',
    children: [
      c('サステナビリティ', '/sustainability', ['Sustainability News', 'Message', '重点テーマとめざす姿', 'マテリアリティ特定のプロセス', '指標と目標と進捗状況', 'FY25 進捗状況と取り組み', '価値創造ストーリー', 'ステークホルダーエンゲージメント', 'コラボレーションネットワークと外部評価', '基本方針']),
      c('Environment', '/sustainability', ['Resale Impact', '気候変動対策', 'TCFD提言に沿った情報開示', 'アップサイクル', '環境に配慮した店舗デザイン']),
      c('Social', '/sustainability', ['人権尊重', '人材育成戦略・方針', '健康経営', '社内環境整備方針・取り組み', 'ダイバーシティ＆インクルージョン']),
      c('Governance', '/sustainability', ['コーポレートガバナンス', 'コンプライアンス', 'データプライバシー＆セキュリティ']),
      c('価値創造ストーリー', '/sustainability'),
      c('ESGデータ', '/sustainability', ['Environment', 'Social', 'Governance']),
      c('コミュニティとの共存共栄', '/sustainability'),
    ],
  },
  {
    label: 'Recruit',
    ja: '採用情報',
    href: '/recruit',
    children: [c('新卒採用', '/recruit'), c('中途採用', '/recruit'), c('アスリート採用', '/recruit'), c('バリューデザイナー採用', '/recruit'), c('Valuence Records', '/recruit')],
  },
]
