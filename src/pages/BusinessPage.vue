<script setup lang="ts">
import SplitReveal from '../components/ui/SplitReveal.vue'
import { asset } from '../data/assets'

interface Logo {
  src: string
  alt: string
  h: number
}
interface Category {
  en: string
  ja: string
  tagline: string
  body: string
  image: string
  logos: Logo[]
}

const categories: Category[] = [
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
const catId = (en: string) => en.toLowerCase().replace(/\s+/g, '-')

// 本家のタブナビ順は本文セクション順と異なる（Technologies が Real Estate/Cars より前）
const NAV_ORDER = ['Purchasing', 'Retail', 'Auction', 'Technologies', 'Real Estate', 'Cars', 'Sports']
const navCategories = NAV_ORDER.map((en) => categories.find((c) => c.en === en)).filter((c): c is Category => !!c)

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
const viewMoreHref = (en: string) => `https://www.valuence.inc/business/${BIZ_SLUG[en]}/`
</script>

<template>
  <div>
    <!-- Hero: 白地に Business 見出し → 左ガター/右ブリードの KV 画像（本家準拠） -->
    <section class="overflow-hidden bg-white pt-[140px] md:pt-[186px]">
      <div class="container-bleed">
        <h1 class="font-bold leading-none tracking-tight text-val-black text-[44px] md:text-[56.25px]">
          <SplitReveal text="Business" />
        </h1>
        <div
          v-reveal
          class="mt-[44px] -mr-6 aspect-[1290/509] overflow-hidden rounded-l-sm bg-cover bg-center md:-mr-[70px]"
          :style="{ backgroundImage: `url(${asset('kv_20.webp')})` }"
        />
      </div>
    </section>

    <!-- ステートメント -->
    <section class="bg-white pt-[64px] md:pt-[64px]">
      <div class="container-bleed">
        <h2 class="max-w-[1140px] text-[20px] font-medium leading-[1.6] text-val-black md:text-[22px] md:leading-[30px]">
          リユースという言葉を、世の中のあたりまえに。<br />そして、一人ひとりが大切なことにフォーカスしていける環境づくりを目指して。
        </h2>
        <p class="mt-8 max-w-[1140px] text-[14px] leading-[2] text-val-muted">
          私たちバリュエンスグループが考えるリユースは、お金に困ったからモノを売るのではなく、大切にしてきたモノの価値を、次に必要とする誰かへとつなぐこと。もしも今、あなたがモノを手放すとしたら、それはどんな理由でしょうか。私たちは、お客さまの「価値あるモノ」を、その価値を必要とする次の方へとつなぐことで、循環する社会の実現を目指しています。
        </p>

        <h3 class="mt-[64px] text-[18px] font-medium leading-[26px] tracking-[0.54px] text-val-black">
          リユース品の売買だけにとどまらない、付加価値の提供
        </h3>
      </div>
    </section>

    <!-- カテゴリタブナビ（本家は静的・非sticky / 12px） -->
    <nav data-tab-nav class="border-y border-black/10 bg-white text-[12px]">
      <div class="container-bleed flex flex-wrap gap-x-7 gap-y-2 py-4 text-val-gray">
        <a v-for="cat in navCategories" :key="cat.en" :href="`#${catId(cat.en)}`" class="lk-underline navStyle whitespace-nowrap transition-colors hover:text-val-green">{{ cat.en }}</a>
      </div>
    </nav>

    <!-- 8つの事業領域 -->
    <section class="bg-white pt-[40px] pb-[80px] md:pt-[56px]">
      <div
        v-for="cat in categories"
        :id="catId(cat.en)"
        :key="cat.en"
        class="mb-[80px] scroll-mt-[140px] last:mb-0 md:mb-[80px]"
      >
        <div class="container-bleed">
          <div class="flex flex-col gap-6 md:flex-row md:items-start md:gap-10">
            <!-- 左: EN タイトル + JP ラベル + View More（本家: スクロール中ピン留め top:150px） -->
            <div data-cat-side class="md:w-[368px] md:shrink-0 md:self-start md:sticky md:top-[150px]">
              <h3 class="text-[36px] font-bold leading-none tracking-tight text-val-black md:text-[40px]">
                <SplitReveal :text="cat.en" />
              </h3>
              <h2 class="mt-3 text-[14px] font-medium leading-[22px] text-val-black">{{ cat.ja }}</h2>
              <a :href="viewMoreHref(cat.en)" data-view-more target="_blank" rel="noopener" class="group/vm mt-5 inline-block text-[12px] font-medium text-val-black">
                <span class="border-b border-val-black/70 pb-1 transition-colors group-hover/vm:border-val-green group-hover/vm:text-val-green">
                  View More
                </span>
              </a>
            </div>

            <!-- 右: タグライン + ブランドロゴ -->
            <div class="md:flex-1">
              <h3 class="text-[18px] font-medium leading-[26px] tracking-[0.54px] text-val-black">{{ cat.tagline }}</h3>
              <p class="mt-5 text-[14px] leading-[2] text-val-muted">{{ cat.body }}</p>
              <div class="mt-8 flex flex-wrap items-end gap-x-9 gap-y-5">
                <img
                  v-for="logo in cat.logos"
                  :key="logo.alt"
                  :src="logo.src"
                  :alt="logo.alt"
                  loading="lazy"
                  class="w-auto object-contain"
                  :style="{ height: logo.h + 'px' }"
                />
              </div>
            </div>
          </div>
        </div>

        <!-- フル幅バンド画像 -->
        <div class="mt-[44px] overflow-hidden">
          <div
            v-reveal
            class="aspect-[1541/662] w-full bg-cover bg-center"
            :style="{ backgroundImage: `url(${cat.image})` }"
          />
        </div>
      </div>
    </section>
  </div>
</template>
