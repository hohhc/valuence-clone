import type { ContentRepository } from '../repositories/ContentRepository'
import {
  BusinessCategory,
  CountryPresence,
  type BusinessItem,
  type NewsArticle,
  type StatCategory,
  type GroupCompany,
  type HeroSlide,
} from '../models/entities'
import { BrandName } from '../models/value-objects/BrandName'
import { ArticleDate } from '../models/value-objects/ArticleDate'
import { CategoryBadge } from '../models/value-objects/CategoryBadge'
import { StatValue } from '../models/value-objects/StatValue'
import { GeoCoordinate } from '../models/value-objects/GeoCoordinate'
import { StoreCount } from '../models/value-objects/StoreCount'
import { asset, HERO_SLIDES } from './assets'

const item = (
  en: string,
  ja: string,
  description: string,
  image: string,
  logo?: string,
): BusinessItem => ({
  brand: BrandName.create(en, ja),
  description,
  image: asset(image),
  logo: logo ? asset(logo) : undefined,
})

/**
 * 静的データを保持するインメモリ実装（本家の実アセットを使用）。
 */
export class InMemoryContentRepository implements ContentRepository {
  getHeroSlides(): HeroSlide[] {
    return HERO_SLIDES.map((image, i) => ({ image, alt: `Circular Design ${i + 1}` }))
  }

  getBusinessCategories(): BusinessCategory[] {
    return [
      new BusinessCategory('purchasing', 'Purchasing', '買取', [
        item('NANBOYA', 'なんぼや', 'ブランド品・宝飾品・時計などの買取サービス', 'img_03.webp', 'logo-nanboya_01.svg'),
        item('BRAND CONCIER', 'ブランドコンシェル', '百貨店を中心に展開する買取サービス', 'img_02.webp', 'logo-brandconcier_01.svg'),
        item('古美術八光堂', '古美術八光堂', '美術品・骨董品の買取サービス', 'img_04.webp', 'logo-hakkoudou_01.webp'),
      ]),
      new BusinessCategory('retail', 'Retail', '小売', [
        item('ALLU', 'アリュー', 'ブランド品リユースの販売ストア', 'img_05.webp', 'logo-allu_01.svg'),
      ]),
      new BusinessCategory('auction', 'Auction', 'オークション', [
        item('STAR BUYERS AUCTION', 'スターバイヤーズオークション', 'リユース品の法人向けオークション', 'img_06.webp', 'logo-sba_01.svg'),
        item('THE EIGHT AUCTION', 'ジエイトオークション', '美術品オークション', 'img_07.webp', 'logo-tea_01.svg'),
        item('ALLU AUCTION', 'アリューオークション', 'グローバルオークションプラットフォーム', 'img_40.webp', 'logo-allu-auction_01.svg'),
      ]),
      new BusinessCategory('repair', 'Repair', 'リペアサービス', [
        item('修理工房なんぼや', '修理工房なんぼや', 'ブランド品・時計の修理サービス', 'img_41.webp', 'logo-nanboya-repair_01.svg'),
      ]),
      new BusinessCategory('realEstate', 'Real Estate', '不動産', [
        item('なんぼや不動産', 'なんぼや不動産', '不動産の買取・売買サービス', 'img_19.webp', 'logo-nanboya-hudousan_01.svg'),
      ]),
      new BusinessCategory('cars', 'Cars', '自動車', [
        item('Valuence AUTOMOTIVE', 'バリュエンスオートモーティブ', '自動車の買取・販売サービス', 'img_18.webp', 'logo-valuence-automotive_01.svg'),
      ]),
      new BusinessCategory('technologies', 'Technologies', 'テクノロジー', [
        item('helpmeee! 情シス!!', 'ヘルプミー情シス', '情報システム支援サービス', 'img_09.webp', 'logo-helpmeee_01.svg'),
        item('helpmeee! KEIKO', 'ヘルプミーケイコ', '経理・バックオフィス支援サービス', 'img_10.webp', 'logo-keiko_01.svg'),
      ]),
      new BusinessCategory('sports', 'Sports', 'スポーツ', [
        item('HATTRICK', 'ハットトリック', 'スポーツ事業・アスリート支援', 'img_11.webp', 'logo-hattrick_01.svg'),
        item('Valuence INFINITIES', 'バリュエンスインフィニティーズ', 'プロダンスチーム', 'img_12.webp'),
      ]),
    ]
  }

  getCountryPresences(): CountryPresence[] {
    const c = (
      en: string,
      ja: string,
      lat: number,
      lng: number,
      allu: number,
      nanboya = 0,
      others = 0,
    ) => new CountryPresence(en, ja, GeoCoordinate.create(lat, lng), StoreCount.create(allu, nanboya, others))

    return [
      c('Japan', '日本', 36.2, 138.25, 5, 131, 8),
      c('Korea', '韓国', 36.5, 127.85, 2),
      c('Philippines', 'フィリピン', 12.88, 121.77, 5),
      c('Hong Kong', '香港', 22.32, 114.17, 4),
      c('Thailand', 'タイ', 15.87, 100.99, 2),
      c('Singapore', 'シンガポール', 1.35, 103.82, 4),
      c('Indonesia', 'インドネシア', -2.55, 118.01, 20),
      c('UAE', 'アラブ首長国連邦', 23.42, 53.85, 2),
      c('Saudi Arabia', 'サウジアラビア', 23.89, 45.08, 1),
      c('Turkey', 'トルコ', 38.96, 35.24, 2),
      c('France', 'フランス', 46.6, 1.89, 2),
      c('Nigeria', 'ナイジェリア', 9.08, 8.68, 1),
      c('Mauritius', 'モーリシャス', -20.35, 57.55, 1),
      c('Qatar', 'カタール', 25.35, 51.18, 3),
      c('England', 'イギリス', 52.36, -1.17, 0),
      c('United States', 'アメリカ', 37.09, -95.71, 0),
    ]
  }

  getStatCategories(): StatCategory[] {
    return [
      {
        groupEn: 'Business',
        groupJa: '事業',
        items: [
          { labelEn: 'Net Sales', labelJa: '売上高', stat: StatValue.create(848, 0, '億円') },
          { labelEn: 'Store Locations', labelJa: '拠点数', stat: StatValue.create(188, 0, '拠点') },
          { labelEn: 'Countries', labelJa: '海外展開国数', stat: StatValue.create(14, 0, 'カ国') },
        ],
      },
      {
        groupEn: 'People',
        groupJa: '人',
        items: [
          { labelEn: 'Employees', labelJa: '従業員数', stat: StatValue.create(1124, 0, '名') },
          { labelEn: 'Average Age', labelJa: '平均年齢', stat: StatValue.create(31.5, 1, '歳') },
          { labelEn: 'Female Ratio', labelJa: '女性比率', stat: StatValue.create(47.8, 1, '%') },
        ],
      },
    ]
  }

  getNewsArticles(): NewsArticle[] {
    const n = (
      label: string,
      iso: string,
      title: string,
      company: string,
      image: string,
    ): NewsArticle => ({
      category: CategoryBadge.fromString(label),
      date: ArticleDate.fromString(iso),
      title,
      company,
      image: asset(image),
    })

    return [
      n('プレスリリース', '2026-06-08', '【6月】「HATTRICK」プレスリリース配信情報', 'バリュエンスジャパン', 'news_1.jpg'),
      n('プレスリリース', '2026-06-05', 'Valuence INFINITIES、ダンスバトルイベント「BATTLE INFINITIES」をマルイファミリー溝口にて開催！', 'バリュエンスジャパン', 'news_2.jpg'),
      n('プレスリリース', '2026-06-05', 'バリュエンス、シンガポールでブランド買取「ALLU Raffles Place」をオープン！', 'ALLU Hong Kong Limited', 'news_3.jpeg'),
      n('プレスリリース', '2026-05-29', '【5月】「HATTRICK」プレスリリース配信情報', 'バリュエンスジャパン', 'news_1.jpg'),
      n('お知らせ', '2026-05-29', 'インドネシアでブランド買取「ALLU Surabaya Telkom Merr Landmark」をオープン！', 'ALLU Hong Kong Limited', 'news_5.png'),
    ]
  }

  getGroupCompanies(): GroupCompany[] {
    return [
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
  }
}
