/**
 * 本家 valuence.inc/business/ の事業カテゴリデータ。BusinessPage.vue から移設（本文・実測値は不変）。
 */
import { asset } from '@/content/assets'

export interface Logo {
  src: string
  alt: string
  h: number
}
export interface Category {
  en: string
  ja: string
  tagline: string
  body: string
  image: string
  logos: Logo[]
}

export const categories: Category[] = [
  {
    en: 'Purchasing',
    ja: '買取事業',
    tagline: 'モノをつなぎ、人生を変えるきっかけを生み出す',
    body: '単にお客さまが使わなくなったモノ、不要となったモノに金額をつけることではありません。モノに込められた思い出や、ストーリーまでお聞きした上で、価値の目利きをさせていただき、納得感のあるお取引を大切にしています。',
    image: asset('img_43.webp'),
    logos: [
      { src: asset('logo-nanboya_02.svg'), alt: 'なんぼや', h: 15 },
      { src: asset('logo-brandconcier_02.svg'), alt: 'BRAND CONCIER', h: 29 },
      { src: asset('logo-hakkoudou_02.png'), alt: '古美術八光堂', h: 15 },
      { src: asset('logo-allu_02.svg'), alt: 'ALLU', h: 13 },
    ],
  },
  {
    en: 'Retail',
    ja: '小売事業',
    tagline: 'お客さまの新しい出会いをつくる場所',
    body: '人々がモノと出会いときめく瞬間をつくり出したい。この想いからBtoCの販売事業を2016年に新規事業としてスタートしました。新品と同等の商品をお得な価格で購入することができたり、普通では目にすることのない逸品に出会えたり、価値を見抜く確かな力を持つバリュエンスだからこそ提供できる「新しい出会い」を届ける場所を目指します。',
    image: asset('img_44.webp'),
    logos: [{ src: asset('logo-allu_02.svg'), alt: 'ALLU', h: 13 }],
  },
  {
    en: 'Auction',
    ja: 'オークション事業',
    tagline: '業界のハブとして、日本の「リユース」を世界へ',
    body: '国内ではブランド品、骨董・美術品のオークションを、香港ではダイヤモンド、ジュエリーのBtoBオークションを運営。スタートして以来、登録業者さまも増え続け、現在では世界各国のバイヤーさまからもご支持をいただくようになりました。自社仕入れの強みを活かした、圧倒的な品揃えと品質で、業界のハブとして「日本発のリユース」という価値観が世界でも当たり前になることを目指します。',
    image: asset('img_45.webp'),
    logos: [
      { src: asset('logo-sba_02.svg'), alt: 'STAR BUYERS AUCTION', h: 24 },
      { src: asset('logo-tea_02.svg'), alt: 'THE EIGHT AUCTION', h: 17 },
      { src: asset('logo-allu-auction_02.svg'), alt: 'ALLU AUCTION', h: 18 },
    ],
  },
  {
    en: 'Real Estate',
    ja: '不動産事業',
    tagline: 'お客さま一人ひとりと、生涯のお付き合いを',
    body: '人生で手にする大切な資産の運用・管理を一括して相談してもらえる存在になりたいという想いから、2020年6月にスタートした「なんぼや不動産」。一人ひとりのライフステージに合わせて、「賃貸と購入はどちらがいいのか」「物件の売り時・買い時」をアドバイスすることで、皆さまの人生に寄り添い、サポートしています。',
    image: asset('img_47.webp'),
    logos: [{ src: asset('logo-nanboya-hudousan_02.svg'), alt: 'なんぼや不動産', h: 31 }],
  },
  {
    en: 'Cars',
    ja: '自動車事業',
    tagline: 'お客さまのさまざまなこだわりを叶える、モビリティライフパートナー',
    body: '自動車購入前の相談から、整備工場でのメンテナンス、車検、保険、資産としての運用、ご売却時のお乗換までオールインワンでサービスを提供。お客さまのさまざまなこだわりを実現する高いメンテナンス技術を提供し、豊かなモビリティライフを支えていきます。',
    image: asset('img_56.webp'),
    logos: [{ src: asset('logo-valuence-automotive_02.svg'), alt: 'Valuence AUTOMOTIVE', h: 15 }],
  },
  {
    en: 'Technologies',
    ja: 'テクノロジー事業',
    tagline: '培ってきた提案力とテクノロジーで、企業の課題を解決する',
    body: '私たちはこれまで、オークションシステムやリユース品の買取・査定・販売を支える管理システム、実物資産管理アプリなどのシステム・アプリの企画・開発を、自社で手がけてきました。この経験で培われたAI技術や情報システム技術を皆さまの役に立てたい。そんな想いから2019年11月に誕生したのが「バリュエンステクノロジーズ」です。企画から開発、現場への実装までを一気通貫して担うことで、皆さまのAIやDXの活用・推進をサポートします。',
    image: asset('img_46.webp'),
    logos: [
      { src: asset('logo-keiko_02.svg'), alt: 'helpmeee!KEIKO', h: 28 },
      { src: asset('logo-helpmeee_02.svg'), alt: 'helpmeee!情シス', h: 37 },
    ],
  },
  {
    en: 'Sports',
    ja: 'スポーツ事業',
    tagline: '新しい価値を届け、可能性を広げる。',
    body: '私たちは、スポーツ事業を通じて、挑戦する意欲を持つさまざまな人が自らの可能性を発揮し、「大切なことにフォーカスして生きる」ことの重要性を実感できる環境を提供しています。人々の生き方を豊かにする取り組みを行い、より豊かな未来の創造に貢献していきます。',
    image: asset('img_57.webp'),
    logos: [
      { src: asset('logo-hattrick_02.svg'), alt: 'HATTRICK', h: 18 },
      { src: asset('logo-infinities_02.svg'), alt: 'INFINITIES', h: 18 },
    ],
  },
]

// カテゴリ → アンカーID（スティッキータブナビ用）
export const catId = (en: string) => en.toLowerCase().replace(/\s+/g, '-')

// 本家のタブナビ順は本文セクション順と異なる（Technologies が Real Estate/Cars より前）
const NAV_ORDER = ['Purchasing', 'Retail', 'Auction', 'Technologies', 'Real Estate', 'Cars', 'Sports']
export const navCategories = NAV_ORDER.map((en) => categories.find((c) => c.en === en)).filter((c): c is Category => !!c)

// View More の実リンク先（本家 /business/<slug>/。クローン未実装のため外部リンク）
const BIZ_SLUG: Record<string, string> = {
  Purchasing: 'purchasing',
  Retail: 'retail',
  Auction: 'auction',
  'Real Estate': 'realestate',
  Cars: 'cars',
  Technologies: 'technologies',
  Sports: 'sports',
}
export const viewMoreHref = (en: string) => `https://www.valuence.inc/business/${BIZ_SLUG[en]}/`
