<script setup lang="ts">
import SplitReveal from '@/components/ui/SplitReveal.vue'
import { asset } from '@/content/assets'

type Category = {
  en: string
  label: string
  ja: string
  body: string
  img: string
  href: string
}

const categories: Category[] = [
  {
    en: 'New Graduates',
    label: '新卒採用',
    ja: '求む！サステナブルな\n社会を創るメンバー',
    body: 'リユースのメガベンチャーとしてグローバル展開するバリュエンスでは、活躍のフィールドは無限大。あなたの挑戦したいことを教えてください。',
    img: 'recruit-img_01.webp',
    href: 'https://recruit.valuence.inc/',
  },
  {
    en: 'Mid-Career Professionals',
    label: '中途採用',
    ja: '異業種の知識、経験を活かし\nシナジーを生み出す',
    body: 'バリュエンスへの中途採用社員は、そのほとんどが異業種からの転職です。リユースの概念にとらわれず、異業種からの新しい視点やアイデアを積極的に取り入れ、相乗効果を生み出しながら成長を続けています。',
    img: 'recruit-img_02.webp',
    href: 'https://valuence-recruit.snar.jp/index.aspx',
  },
  {
    en: 'Athletes',
    label: 'アスリート採用',
    ja: 'アスリート活動と\nキャリアの両立を応援',
    body: 'バリュエンスでは、アスリートのデュアルキャリア（複業）をサポートする「アスリート採用」を行っています。練習や試合と仕事を両立し、スポーツとキャリア両方の経験を積むアスリートを応援します。',
    img: 'recruit-img_03.webp',
    href: 'https://www.wantedly.com/projects/467836',
  },
  {
    en: 'Value Designers',
    label: 'バリューデザイナー採用',
    ja: '提供するのは\n「人生を変える価値」',
    body: 'バリュエンスのビジネスの起点ともなる「バリューデザイナー」。お客さまの一生に寄り添い、ブランド品や骨董・美術品、車、不動産など、あらゆる実物資産に関する相談窓口として活躍します。',
    img: 'recruit-img_04.webp',
    href: 'https://www.valuence.inc/value_designer/index.html',
  },
]

// Valuence Records 写真コラージュ（本家 recruit-img_05〜11 を 890×498 ボックス内で実測）
// top/left/w/h は本家計測値の % 比率。DOM 順 = z 重なり（後が上）で中央を扇状に重ねる
const recordCollage = [
  { img: 'recruit-img_05.webp', top: 69.08, left: 0.0, w: 25.96, h: 30.92 },
  { img: 'recruit-img_06.webp', top: 35.94, left: 31.8, w: 45.84, h: 54.62 },
  { img: 'recruit-img_07.webp', top: 0.0, left: 19.78, w: 30.22, h: 35.94 },
  { img: 'recruit-img_08.webp', top: 29.92, left: 34.94, w: 45.84, h: 54.62 },
  { img: 'recruit-img_09.webp', top: 16.06, left: 84.27, w: 22.47, h: 26.71 },
  { img: 'recruit-img_10.webp', top: 20.08, left: 33.26, w: 45.84, h: 54.62 },
  { img: 'recruit-img_11.webp', top: 66.27, left: 70.0, w: 30.0, h: 35.74 },
].map((p) => ({
  img: p.img,
  style: `top:${p.top}%;left:${p.left}%;width:${p.w}%;height:${p.h}%`,
}))
</script>

<template>
  <div>
    <!-- Hero: 白地に黒見出し → フル幅バナー画像 -->
    <section class="overflow-hidden bg-white pt-[140px]">
      <div class="container-val">
        <h1 class="font-bold leading-none tracking-tight text-val-black text-[44px] md:text-[56.25px]">
          <SplitReveal text="Recruit" />
        </h1>
        <div
          class="mt-9 aspect-[1290/509] overflow-hidden rounded-l-sm bg-cover bg-center md:mr-[calc(50%-50vw)]"
          :style="{ backgroundImage: `url(${asset('kv_28.webp')})` }"
        />
      </div>
    </section>

    <!-- Intro -->
    <section class="bg-white pt-[64px]">
      <div class="container-val">
        <h2 class="max-w-[1140px] text-[18px] font-medium leading-[1.6] text-val-black md:text-[22px] md:leading-[30px]">
          「大切なことにフォーカスして生きる人」を増やしたい。 人生の選択肢が広がる価値提供を目指して。
        </h2>
      </div>
    </section>

    <!-- Category sections -->
    <section class="bg-white pt-[40px] md:pt-[60px]">
      <article
        v-for="cat in categories"
        :key="cat.en"
        class="relative mb-16 md:mb-24"
      >
        <!-- full-bleed image -->
        <a
          :href="cat.href"
          target="_blank"
          rel="noopener"
          class="group block aspect-[1440/600] w-full overflow-hidden bg-val-black"
        >
          <img
            :src="asset(cat.img)"
            :alt="cat.en"
            loading="lazy"
            class="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-105"
          />
        </a>

        <!-- overlapping white card（本家: EN見出し→ラベル / カード全体がリンク / View More無し） -->
        <div class="container-val pointer-events-none relative">
          <a
            :href="cat.href"
            target="_blank"
            rel="noopener"
            data-cat-card
            class="pointer-events-auto block -mt-[200px] w-full max-w-[360px] bg-white px-7 py-8 shadow-[0_18px_50px_rgba(0,0,0,0.08)] md:-mt-[260px]"
          >
            <h2 data-cat-en class="text-[28px] font-bold leading-[1.0] text-black md:text-[36px]">
              <SplitReveal :text="cat.en" />
            </h2>
            <p data-cat-label class="mt-2 text-[13px] font-medium text-val-gray">{{ cat.label }}</p>
            <h3
              class="mt-4 whitespace-pre-line text-[19px] font-medium leading-[30px] tracking-[0.63px] text-val-black md:text-[21px]"
            >{{ cat.ja }}</h3>
            <p class="mt-4 text-[13px] leading-[1.9] text-val-gray">{{ cat.body }}</p>
          </a>
        </div>
      </article>
    </section>

    <!-- Valuence Records（本家: 散らし重ねコラージュ(890×498)を背面に・大見出しを重ねる / 装飾球・薄WM無し） -->
    <section class="relative overflow-hidden bg-white pb-[80px] pt-[220px] md:pb-[120px] md:pt-[298px]">
      <!-- 写真コラージュ（テキスト背面・絶対配置の散らし重ね・中央を扇状に） -->
      <div
        data-record-collage
        aria-hidden="true"
        class="pointer-events-none absolute left-1/2 top-[60px] aspect-[890/498] w-[890px] max-w-[92vw] -translate-x-1/2"
      >
        <figure
          v-for="p in recordCollage"
          :key="p.img"
          data-record-photo
          class="reveal-img absolute overflow-hidden bg-val-img"
          :style="p.style"
          v-reveal
        >
          <img :src="asset(p.img)" alt="" loading="lazy" class="h-full w-full object-cover" />
        </figure>
      </div>

      <div class="container-val relative z-10">
        <!-- 大見出し（写真コラージュに重ねる） -->
        <h2 class="font-bold leading-none tracking-tight text-val-black text-[52px] md:text-[80px] lg:text-[100px]">
          <SplitReveal text="Valuence Records" />
        </h2>
        <h3 class="mt-8 text-[18px] font-medium leading-[30px] text-val-black md:text-[22px]">
          進化し続けるバリュエンスの想いと挑戦の記録
        </h3>
        <h3 class="mt-1 text-[18px] font-medium leading-[30px] text-val-black md:text-[22px]">バリュエンスレコード</h3>
        <p class="mt-3 max-w-[620px] text-[13px] leading-[1.9] text-val-gray">
          さまざまな職種で働く個性豊かな社員の仕事や価値観、働き方について紹介します。あなた自身もバリュエンスでどんな挑戦ができそうか、想像を広げてみてください。
        </p>
        <div class="mt-7">
          <a href="https://sg.wantedly.com/companies/valuenceinc" target="_blank" rel="noopener" class="btn-pill inline-flex h-[45px] w-[185px] items-center justify-center border border-val-black text-[14px] text-val-black transition-colors hover:bg-val-black hover:text-white">View More</a>
        </div>
      </div>
    </section>

    <!-- companySphereBnr: 本家=白背景＋中央の緑グラデ球体（メイン＋右上サテライト）＋ピル「Company」 -->
    <section data-company-cta class="relative flex h-[562px] items-center justify-center overflow-hidden bg-white text-center">
      <div
        class="cta-sphere pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full"
        aria-hidden="true"
      />
      <div
        class="cta-sphere pointer-events-none absolute left-[calc(50%+205px)] top-[calc(50%-165px)] h-[170px] w-[170px] rounded-full"
        aria-hidden="true"
      />
      <div class="relative z-10 px-6">
        <p class="text-[14px] font-medium text-white md:text-[16px]">循環をデザインする、企業であること。</p>
        <div class="mt-8 flex justify-center">
          <a href="/company" class="btn-pill inline-flex h-[45px] w-[185px] items-center justify-center border border-white text-[14px] text-white transition-colors hover:bg-white hover:text-val-green">Company</a>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
/* Company CTA の緑グラデーション球体（本家の球体バナーを CSS 再現） */
.cta-sphere {
  background: radial-gradient(circle at 42% 32%, #5bbd6f 0%, #2da14a 52%, #0f7d36 92%);
}
</style>
