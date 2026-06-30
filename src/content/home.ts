/**
 * HomePage の静的コンテンツ（本家実データ）と、表示用 DTO を生成する selector 群。
 * 旧 DDD配管（InMemoryContentRepository + usecases + GlobalPresenceService）を
 * Vue イディオムな「型付きデータ + 純関数 selector」に統一したもの（選択肢A）。
 * 振る舞いは @/domain の純関数に委譲する。
 */
import { asset, HERO_SLIDES } from '@/content/assets'
import { parseArticleDate, formatArticleDate, isRecent } from '@/domain/articleDate'
import { formatStatValue } from '@/domain/statValue'
import { toSvgX, toSvgY } from '@/domain/geoCoordinate'
import { storeTotal, hasStores } from '@/domain/storeCount'
import { normalizeCategoryLabel } from '@/domain/newsCategory'
import { totalLocations, totalCountries } from '@/domain/presence'

// ───────────────── 公開型（旧 usecases/dto・entities の公開型を内包） ─────────────────
export type BusinessCategoryKey =
  | 'purchasing'
  | 'retail'
  | 'auction'
  | 'repair'
  | 'realEstate'
  | 'cars'
  | 'technologies'
  | 'sports'

export interface BusinessItemDTO {
  nameEn: string
  nameJa: string
  description: string
  image: string
  logo?: string
  url?: string
}

export interface BusinessCategoryDTO {
  key: BusinessCategoryKey
  labelEn: string
  labelJa: string
  count: number
  items: BusinessItemDTO[]
}

export interface CountryPresenceDTO {
  nameEn: string
  nameJa: string
  lat: number
  lng: number
  svgX: number
  svgY: number
  total: number
  hasStores: boolean
}

export interface GlobalPresenceDTO {
  countries: CountryPresenceDTO[]
  totalLocations: number
  totalCountries: number
}

export interface NewsArticleDTO {
  categoryLabel: string
  date: string
  title: string
  company: string
  image: string
  isRecent: boolean
  url?: string
}

export interface StatItemDTO {
  labelEn: string
  labelJa: string
  target: number
  decimals: number
  suffix: string
  formatted: string
}

export interface StatCategoryDTO {
  groupEn: string
  groupJa: string
  items: StatItemDTO[]
}

export interface GroupCompanyDTO {
  nameEn: string
  nameJa: string
  description: string
  image: string
  logo?: string
  url?: string
}

export interface HeroSlideDTO {
  image: string
  alt: string
}

// ───────────────── 生コンテンツ（本家実アセット） ─────────────────
const bizItem = (
  nameEn: string,
  nameJa: string,
  description: string,
  image: string,
  logo?: string,
): BusinessItemDTO => ({
  nameEn,
  nameJa,
  description,
  image: asset(image),
  logo: logo ? asset(logo) : undefined,
})

const bizCat = (
  key: BusinessCategoryKey,
  labelEn: string,
  labelJa: string,
  items: BusinessItemDTO[],
): BusinessCategoryDTO => ({ key, labelEn, labelJa, count: items.length, items })

const BUSINESS_CATEGORIES: BusinessCategoryDTO[] = [
  bizCat('purchasing', 'Purchasing', '買取', [
    bizItem('NANBOYA', 'なんぼや', '不要になったモノを捨てるのではなく、次に必要な方へとつなげる。日本、そして世界各国で、リユースによるサステナブルなライフスタイルを提案します。', 'img_03.webp', 'logo-nanboya_01.svg'),
    bizItem('BRAND CONCIER', 'ブランドコンシェル', '日本国内の百貨店を中心に展開する「なんぼや」の姉妹ブランド。「なんぼや」の大切にするスタンスはそのままに、お客さま一人ひとりの細やかなニーズに対応しています。', 'img_02.webp', 'logo-brandconcier_01.svg'),
    bizItem('古美術八光堂', '古美術八光堂', '伝統美術やアートの素晴らしさを現在、そして未来へと継承する。人から人へ、お客さまの想いとともに、大切なお品物を次の方へとつなぐ骨董・美術品の買取専門店です。', 'img_04.webp', 'logo-hakkoudou_01.webp'),
  ]),
  bizCat('retail', 'Retail', '小売', [
    bizItem('ALLU', 'アリュー', 'ハイブランドの希少アイテムや、タイムレスな価値を持つ一点物のプレオウンド（リユース）品を豊富に取り揃え、国内5店舗を展開しています。オンラインストアでは「使いながら売れる」新しい仕組みを提供し、より自由で循環型のショッピング体験を実現しています。', 'img_05.webp', 'logo-allu_01.svg'),
  ]),
  bizCat('auction', 'Auction', 'オークション', [
    bizItem('STAR BUYERS AUCTION', 'スターバイヤーズオークション', '国内外のバイヤーの方々へ、最高の品質と品数をお届けするラグジュアリーブランドオークション。完全オンライン開催で全商品において国内外からの入札を可能とする環境を整備しています。', 'img_06.webp', 'logo-sba_01.svg'),
    bizItem('THE EIGHT AUCTION', 'ジエイトオークション', '骨董・美術品のオンラインオークション。なんぼやと古美術八光堂の買取を活かし、日本全国から集めた魅力あふれる商品を出品。お客さまへ「一期一宝」を提供します。', 'img_07.webp', 'logo-tea_01.svg'),
    bizItem('ALLU AUCTION', 'アリューオークション', '世界的にも質が高いといわれる、日本のコレクターの高級時計を中心に集めたオークション。上質な空間でオークションを楽しむ、プレミアムな体験を提供しています。', 'img_40.webp', 'logo-allu-auction_01.svg'),
  ]),
  bizCat('repair', 'Repair', 'リペアサービス', [
    bizItem('修理工房なんぼや', '修理工房なんぼや', '時計やバッグ、靴などの修理サービスをご提供。国内トップレベルの修理設備にて、熟練の時計技師や修理師が対応します。', 'img_41.webp', 'logo-nanboya-repair_01.svg'),
  ]),
  bizCat('realEstate', 'Real Estate', '不動産', [
    bizItem('なんぼや不動産', 'なんぼや不動産', 'マンション、戸建、土地、アパートなど、お客さまの大切な不動産資産に関するお悩みをワンストップでサポート。グループの強みを生かし、さまざまな実物資産のご相談もお受けします。', 'img_19.webp', 'logo-nanboya-hudousan_01.svg'),
  ]),
  bizCat('cars', 'Cars', '自動車', [
    bizItem('Valuence AUTOMOTIVE', 'バリュエンスオートモーティブ', '輸入車をメインとした高級車のリユース事業として、購入前の相談から、メンテナンス、車検、保険、資産としての運用、ご売却時のお乗り換えまで。オールインワンでサービスを提供。', 'img_18.webp', 'logo-valuence-automotive_01.svg'),
  ]),
  bizCat('technologies', 'Technologies', 'テクノロジー', [
    bizItem('helpmeee! 情シス!!', 'ヘルプミー情シス', 'サーバー死活監視やルーターセキュリティー管理など、情報システムに関する業務をクラウド上でワンストップで行える環境を提供。上場企業水準のセキュアなリモートワーク環境を実現します。', 'img_09.webp', 'logo-helpmeee_01.svg'),
    bizItem('helpmeee! KEIKO', 'ヘルプミーケイコ', 'AIチャットボット社員KEIKOは、バックオフィスのDXに貢献する、社内問い合わせやヘルプデスク対応の効率化ソリューションです。自動応答や自動チケット起票、有人チャット機能を通して、バックオフィスのデジタル化を推進します。', 'img_10.webp', 'logo-keiko_01.svg'),
  ]),
  bizCat('sports', 'Sports', 'スポーツ', [
    bizItem('HATTRICK', 'ハットトリック', '日本トップクラスのスポーツチーム公認オークションの運営を中心に、アスリートやチームと伴走しながら、ファンづくり、そして収益の可能性を高めるさまざまな取り組みを展開しています。', 'img_11.webp', 'logo-hattrick_01.svg'),
    bizItem('Valuence INFINITIES', 'バリュエンスインフィニティーズ', '日本発のプロダンスリーグ「D.LEAGUE」に所属するプロダンスチーム。BREAKIN\'、HIPHOP、HOUSEの精鋭メンバーを招集し、新たな可能性に挑戦しています。', 'img_12.webp'),
  ]),
]

interface CountryRaw {
  nameEn: string
  nameJa: string
  lat: number
  lng: number
  allu: number
  nanboya?: number
  others?: number
}

const COUNTRIES: CountryRaw[] = [
  { nameEn: 'Japan', nameJa: '日本', lat: 36.2, lng: 138.25, allu: 5, nanboya: 131, others: 8 },
  { nameEn: 'Korea', nameJa: '韓国', lat: 36.5, lng: 127.85, allu: 2 },
  { nameEn: 'Philippines', nameJa: 'フィリピン', lat: 12.88, lng: 121.77, allu: 5 },
  { nameEn: 'Hong Kong', nameJa: '香港', lat: 22.32, lng: 114.17, allu: 4 },
  { nameEn: 'Thailand', nameJa: 'タイ', lat: 15.87, lng: 100.99, allu: 2 },
  { nameEn: 'Singapore', nameJa: 'シンガポール', lat: 1.35, lng: 103.82, allu: 4 },
  { nameEn: 'Indonesia', nameJa: 'インドネシア', lat: -2.55, lng: 118.01, allu: 20 },
  { nameEn: 'UAE', nameJa: 'アラブ首長国連邦', lat: 23.42, lng: 53.85, allu: 2 },
  { nameEn: 'Saudi Arabia', nameJa: 'サウジアラビア', lat: 23.89, lng: 45.08, allu: 1 },
  { nameEn: 'Turkey', nameJa: 'トルコ', lat: 38.96, lng: 35.24, allu: 2 },
  { nameEn: 'France', nameJa: 'フランス', lat: 46.6, lng: 1.89, allu: 2 },
  { nameEn: 'Nigeria', nameJa: 'ナイジェリア', lat: 9.08, lng: 8.68, allu: 1 },
  { nameEn: 'Mauritius', nameJa: 'モーリシャス', lat: -20.35, lng: 57.55, allu: 1 },
  { nameEn: 'Qatar', nameJa: 'カタール', lat: 25.35, lng: 51.18, allu: 3 },
  { nameEn: 'England', nameJa: 'イギリス', lat: 52.36, lng: -1.17, allu: 0 },
  { nameEn: 'United States', nameJa: 'アメリカ', lat: 37.09, lng: -95.71, allu: 0 },
]

interface StatRaw {
  labelEn: string
  labelJa: string
  amount: number
  decimals: number
  suffix: string
}

const STAT_GROUPS: { groupEn: string; groupJa: string; items: StatRaw[] }[] = [
  {
    groupEn: 'Business',
    groupJa: '事業',
    items: [
      { labelEn: 'Net Sales', labelJa: '売上高', amount: 848, decimals: 0, suffix: '億円' },
      { labelEn: 'Store Locations', labelJa: '拠点数', amount: 188, decimals: 0, suffix: '拠点' },
      { labelEn: 'Countries', labelJa: '海外展開国数', amount: 14, decimals: 0, suffix: 'カ国' },
    ],
  },
  {
    groupEn: 'People',
    groupJa: '人',
    items: [
      { labelEn: 'Employees', labelJa: '従業員数', amount: 1124, decimals: 0, suffix: '名' },
      { labelEn: 'Average Age', labelJa: '平均年齢', amount: 31.5, decimals: 1, suffix: '歳' },
      { labelEn: 'Female Ratio', labelJa: '女性比率', amount: 47.8, decimals: 1, suffix: '%' },
    ],
  },
]

interface NewsRaw {
  label: string
  iso: string
  title: string
  company: string
  image: string
}

const NEWS: NewsRaw[] = [
  { label: 'プレスリリース', iso: '2026-06-08', title: '【6月】「HATTRICK」プレスリリース配信情報', company: 'バリュエンスジャパン', image: 'news_1.jpg' },
  { label: 'プレスリリース', iso: '2026-06-05', title: 'Valuence INFINITIES、ダンスバトルイベント「BATTLE INFINITIES」をマルイファミリー溝口にて開催！', company: 'バリュエンスジャパン', image: 'news_2.jpg' },
  { label: 'プレスリリース', iso: '2026-06-05', title: 'バリュエンス、シンガポールでブランド買取「ALLU Raffles Place」をオープン！', company: 'ALLU Hong Kong Limited', image: 'news_3.jpeg' },
  { label: 'プレスリリース', iso: '2026-05-29', title: '【5月】「HATTRICK」プレスリリース配信情報', company: 'バリュエンスジャパン', image: 'news_1.jpg' },
  { label: 'お知らせ', iso: '2026-05-29', title: 'インドネシアでブランド買取「ALLU Surabaya Telkom Merr Landmark」をオープン！', company: 'ALLU Hong Kong Limited', image: 'news_5.png' },
]

const GROUP_COMPANIES: GroupCompanyDTO[] = [
  {
    nameEn: 'Valuence Japan Inc.',
    nameJa: 'バリュエンスジャパン株式会社',
    description:
      '日本国内でブランド品・宝飾品、車などの買取・販売をメインに、リユースを通じたサステナブルなライフスタイルを提案しています。',
    image: asset('img_13.webp'),
    logo: asset('logo-valuance-japan_01.svg'),
  },
  {
    nameEn: 'ALLU Hong Kong Limited',
    nameJa: 'アリューホンコンリミテッド',
    description:
      '香港を中心に、アジア、欧米、中近東などへ拠点を展開、世界各国におけるリユースの普及促進を行っています。',
    image: asset('img_14.webp'),
    logo: asset('logo-allu-hk.png'),
  },
  {
    nameEn: 'Valuence Technologies Inc.',
    nameJa: 'バリュエンステクノロジーズ株式会社',
    description:
      '最新技術を活用し、価値の可視化・最大化に向けたアプリ開発やシステム開発、AI導入支援などを行っています。',
    image: asset('img_15.webp'),
    logo: asset('logo-valuance-technologies_01.svg'),
  },
  {
    nameEn: 'Valuence Ventures Inc.',
    nameJa: 'バリュエンスベンチャーズ株式会社',
    description: 'バリュエンスグループと同じ志をもつ企業の成長と育成を促進していきます。',
    image: asset('img_16.webp'),
    logo: asset('logo-valuance-ventures_01.svg'),
  },
]

// ───────────────── selector（旧 usecases。表示用 DTO を生成） ─────────────────
export function getHeroSlides(): HeroSlideDTO[] {
  return HERO_SLIDES.map((image, i) => ({ image, alt: `Circular Design ${i + 1}` }))
}

export function getBusinessCategories(): BusinessCategoryDTO[] {
  return BUSINESS_CATEGORIES
}

export function getGlobalPresence(): GlobalPresenceDTO {
  return {
    countries: COUNTRIES.map((c) => ({
      nameEn: c.nameEn,
      nameJa: c.nameJa,
      lat: c.lat,
      lng: c.lng,
      svgX: toSvgX(c.lng),
      svgY: toSvgY(c.lat),
      total: storeTotal(c.allu, c.nanboya, c.others),
      hasStores: hasStores(c.allu, c.nanboya, c.others),
    })),
    totalLocations: totalLocations(COUNTRIES),
    totalCountries: totalCountries(COUNTRIES),
  }
}

export function getRecentNews(now: Date): NewsArticleDTO[] {
  return NEWS.map((a) => {
    const date = parseArticleDate(a.iso)
    return {
      categoryLabel: normalizeCategoryLabel(a.label),
      date: formatArticleDate(date),
      title: a.title,
      company: a.company,
      image: asset(a.image),
      isRecent: isRecent(date, now),
    }
  })
}

export function getCorporateStats(): StatCategoryDTO[] {
  return STAT_GROUPS.map((cat) => ({
    groupEn: cat.groupEn,
    groupJa: cat.groupJa,
    items: cat.items.map((it) => ({
      labelEn: it.labelEn,
      labelJa: it.labelJa,
      target: it.amount,
      decimals: it.decimals,
      suffix: it.suffix,
      formatted: formatStatValue(it.amount, it.decimals, it.suffix),
    })),
  }))
}

export function getGroupCompanies(): GroupCompanyDTO[] {
  return GROUP_COMPANIES.map((g) => ({ ...g }))
}
