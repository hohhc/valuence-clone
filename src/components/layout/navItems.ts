export interface NavItem {
  label: string
  ja?: string
  href: string
  children?: { label: string; href: string }[]
}

const c = (label: string, href = '#') => ({ label, href })

// サブリンク・JA見出しは本家メガメニューの実測に準拠
export const NAV_ITEMS: NavItem[] = [
  {
    label: 'Company',
    ja: '企業情報',
    href: '#company',
    children: [
      c('会社概要'), c('CEO'), c('役員紹介'), c('沿革'),
      c('Global Action', '#global'), c('Valuence in Numbers', '#numbers'), c('Group', '#group'),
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
      c('買取事業', '#business-purchasing'), c('小売事業', '#business-retail'), c('オークション事業', '#business-auction'),
      c('不動産事業', '#business-realEstate'), c('自動車事業', '#business-cars'),
      c('テクノロジー事業', '#business-technologies'), c('スポーツ事業', '#business-sports'),
    ],
  },
  { label: 'News', ja: 'ニュース', href: '#news', children: [c('All', '#news'), c('プレスリリース'), c('お知らせ'), c('メディア掲載')] },
  {
    label: 'IR',
    ja: 'IR・投資家情報',
    href: '#numbers',
    children: [c('経営方針'), c('財務・業績情報'), c('投資家の皆さまへ'), c('IR Topics'), c('IRライブラリ'), c('株式・株主情報'), c('IRカレンダー'), c('株価情報'), c('免責事項'), c('FAQ')],
  },
  {
    label: 'Sustainability',
    ja: 'サステナビリティ',
    href: '#philosophy',
    children: [c('サステナビリティ'), c('Environment'), c('Social'), c('Governance'), c('価値創造ストーリー'), c('ESGデータ'), c('コミュニティとの共存共栄')],
  },
  {
    label: 'Recruit',
    ja: '採用情報',
    href: '#recruit',
    children: [c('新卒採用'), c('中途採用'), c('アスリート採用'), c('バリューデザイナー採用'), c('Valuence Records')],
  },
]
