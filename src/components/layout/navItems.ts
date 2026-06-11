export interface NavItem {
  label: string
  href: string
  children?: { label: string; href: string }[]
}

export const NAV_ITEMS: NavItem[] = [
  {
    label: 'Company',
    href: '#company',
    children: [
      { label: '会社概要', href: '#company' },
      { label: 'CEOメッセージ', href: '#company' },
      { label: '役員紹介', href: '#company' },
      { label: 'グループ会社', href: '#group' },
    ],
  },
  {
    label: 'Philosophy',
    href: '#philosophy',
    children: [
      { label: 'パーパス', href: '#philosophy' },
      { label: 'バリュー', href: '#philosophy' },
    ],
  },
  {
    label: 'Business',
    href: '#business',
    children: [
      { label: 'Purchasing', href: '#business' },
      { label: 'Retail', href: '#business' },
      { label: 'Auction', href: '#business' },
      { label: 'Technologies', href: '#business' },
    ],
  },
  { label: 'News', href: '#news' },
  { label: 'IR', href: '#numbers' },
  { label: 'Sustainability', href: '#philosophy' },
  { label: 'Recruit', href: '#recruit' },
]
