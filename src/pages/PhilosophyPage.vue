<script setup lang="ts">
import SplitReveal from '../components/ui/SplitReveal.vue'
import ArrowLink from '../components/ui/ArrowLink.vue'
import { asset } from '../data/assets'

// 本家 articleStyle_01 の画像リユース演出をスクロールインで付与（CompanyPage/BusinessSection と同パターン）
const vReveal = {
  mounted(el: HTMLElement) {
    el.classList.add('reveal-img')
    if (typeof IntersectionObserver === 'undefined') {
      el.classList.add('in')
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          el.classList.add('in')
          io.disconnect()
        }
      },
      { threshold: 0.15 },
    )
    io.observe(el)
    setTimeout(() => el.classList.add('in'), 3000)
  },
}

// パーパス / ミッション / コアバリュー（本家実測の見出し・サブ・画像）
const pillars = [
  {
    en: 'Purpose',
    sub: '私たちの世界に対しての存在意義',
    title: '地球、そして私たちのために\n循環をデザインする。',
    img: 'philosophy-img_04.webp',
    aspect: '446 / 623',
    layout: 'imgLeft',
  },
  {
    en: 'Mission',
    sub: '私たちの使命',
    title: '大切なことにフォーカスして\n生きる人を増やす',
    img: 'philosophy-img_05.webp',
    aspect: '796 / 524',
    layout: 'imgRight',
  },
  {
    en: 'Core Value',
    sub: '私たちが提供する価値',
    title: '本当の豊かさを問い、\n可能性を広げるアクションを。',
    img: 'philosophy-img_06.webp',
    aspect: '658 / 447',
    layout: 'imgLeft',
  },
] as const

// Value Design Map 左カラム（理念 → コアバリュー）
const vdmConcepts = [
  { en: 'Purpose', ja: 'Circular Design\nfor the Earth and Us' },
  { en: 'Mission', ja: '大切なことにフォーカスして\n生きる人を増やす' },
  { en: 'Core Value', ja: 'Value Design for Us' },
]
const vdmValues = [
  { en: 'For Society', ja: '豊かさを、繋げよう。' },
  { en: 'For Business', ja: 'プロの、誇りを。' },
  { en: 'For Team', ja: '思いやる、共に創る。' },
  { en: 'For Progress', ja: '変化を、進化に。' },
  { en: 'For Me', ja: '好きを、究めよ。' },
]
// 球の同心円レイヤー（外→内）
const vdmLayers = ['Earth', 'Local', 'Community', 'Family', 'Human']

// Value Mind — 行動指針（写真＋英語キャプション＋For X／日本語バリュー）
const valueMind = [
  { en: 'Society', ja: '豊かさを、繋げよう。', caption: 'Weave the strands of prosperity\nthroughout the world.', img: 'img_54.jpg', aspect: '553 / 428' },
  { en: 'Business', ja: 'プロの、誇りを。', caption: 'Take pride in being\na true professional.', img: 'img_53.jpg', aspect: '464 / 648' },
  { en: 'Progress', ja: '変化を、進化に。', caption: 'Advance forward\nwith curiosity.', img: 'img_52.jpg', aspect: '359 / 385' },
  { en: 'Team', ja: '思いやる、共に創る。', caption: 'There all is to\ndesign collectively.', img: 'img_51.jpg', aspect: '417 / 345' },
  { en: 'Me', ja: '好きを、究めよ。', caption: 'Pursue your\ntrue purpose.', img: 'img_50.jpg', aspect: '553 / 381' },
]
</script>

<template>
  <div class="bg-white">
    <!-- HERO: 白地・緑の球・黒大見出し -->
    <section class="relative flex min-h-[640px] items-center justify-center overflow-hidden bg-white pt-[72px]">
      <div class="philo-orb philo-orb--main" aria-hidden="true" />
      <div class="philo-orb philo-orb--tr" aria-hidden="true" />
      <div class="philo-orb philo-orb--bl" aria-hidden="true" />
      <div class="relative z-10 text-center">
        <h1 class="font-bold leading-none tracking-tight text-val-black text-[56px] md:text-[72px] lg:text-[90px]">
          <SplitReveal text="Philosophy" />
        </h1>
        <h2 class="mt-5 text-[16px] font-bold text-val-black md:text-[22px]">私たちが、大切にしていること。</h2>
      </div>
      <nav class="absolute bottom-12 left-0 right-0 z-10">
        <ul class="container-val flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-[13px] text-val-black">
          <li v-for="(item, i) in ['Philosophy', 'Purpose', 'Mission', 'Core Value', 'Value Design Map', 'Value Mind']" :key="item" class="flex items-center gap-x-3">
            <span v-if="i" class="text-black/20">|</span>
            <a href="#" class="transition-opacity hover:opacity-60">{{ item }}</a>
          </li>
        </ul>
      </nav>
    </section>

    <!-- Circular Design for the Earth and Us -->
    <section class="relative flex min-h-screen flex-col justify-center overflow-hidden bg-white py-[120px] md:py-[180px]">
      <div class="philo-orb philo-orb--cd" aria-hidden="true" />
      <div class="container-val relative z-10">
        <h2 class="font-bold leading-[0.91] tracking-tight text-val-black text-[44px] md:text-[64px] lg:text-[90px]">
          <SplitReveal text="Circular Design&#10;for the Earth&#10;and Us" />
        </h2>
        <h3 class="mt-8 text-[18px] font-medium leading-[1.4] text-val-black md:text-[22px]">
          地球、そして私たちのために<br />循環をデザインする
        </h3>
        <p class="mt-6 text-[13px] leading-[1.9] text-val-gray md:text-[14px]">
          私たちは、循環型社会における重要な取組みの一つである<br />リユースを事業の中核に据え、<br />持続可能な世界の実現を目指しております。
        </p>
      </div>
    </section>

    <!-- 企業理念の構成（Core Value / Mission / Purpose） -->
    <section class="bg-white py-[96px] md:py-[160px]">
      <div class="container-val">
        <h3 class="text-center text-[14px] font-medium leading-[1.6] text-val-black">
          Valuenceグループの企業理念は、<br class="sm:hidden" />パーパス、ミッション、コアバリューの大切な３つから構成されています。
        </h3>
        <div class="mt-[60px] grid gap-10 text-center sm:grid-cols-3">
          <div>
            <h2 class="text-[22px] font-semibold text-val-green">Core Value</h2>
            <p class="mt-1 text-[12px] text-val-gray">コアバリュー</p>
            <p class="mt-4 text-[13px] leading-[1.9] text-val-gray">お客さまに提供する、<br />私たちの核となる価値や信念。</p>
          </div>
          <div>
            <h2 class="text-[22px] font-semibold text-val-green">Mission</h2>
            <p class="mt-1 text-[12px] text-val-gray">ミッション</p>
            <p class="mt-4 text-[13px] leading-[1.9] text-val-gray">事業を通じて目指す、<br />私たちの中長期的な使命。</p>
          </div>
          <div>
            <h2 class="text-[22px] font-semibold text-val-green">Purpose</h2>
            <p class="mt-1 text-[12px] text-val-gray">パーパス</p>
            <p class="mt-4 text-[13px] leading-[1.9] text-val-gray">世界に対して掲げる、<br />私たちの存在意義。</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Purpose / Mission / Core Value 詳細（画像 + 球バッジ + 大見出し） -->
    <section class="bg-white pb-[60px] md:pb-[120px]">
      <div class="container-val space-y-[100px] md:space-y-[160px]">
        <div
          v-for="p in pillars"
          :key="p.en"
          class="grid items-center gap-10 md:min-h-screen md:grid-cols-2 md:gap-16"
        >
          <div :class="p.layout === 'imgRight' ? 'md:order-2' : ''">
            <div
              v-reveal
              class="mx-auto w-full max-w-[560px] overflow-hidden rounded-sm bg-[#e7e7e2] bg-cover bg-center"
              :style="{ aspectRatio: p.aspect, backgroundImage: `url(${asset(p.img)})` }"
            />
          </div>
          <div :class="p.layout === 'imgRight' ? 'md:order-1' : ''">
            <div class="flex h-[128px] w-[128px] items-center justify-center rounded-full text-center text-white philo-badge">
              <h3 class="text-[16px] font-semibold">{{ p.en }}</h3>
            </div>
            <h2 class="mt-6 text-[12px] font-medium text-[#3ca96c]">{{ p.sub }}</h2>
            <h3 class="mt-3 whitespace-pre-line text-[24px] font-medium leading-[1.5] text-val-black md:text-[28px]">{{ p.title }}</h3>
          </div>
        </div>
      </div>
    </section>

    <!-- Value Design Map -->
    <section class="relative flex min-h-screen flex-col justify-center overflow-hidden bg-white py-[120px] md:py-[180px]">
      <div class="container-val relative z-10 grid gap-12 lg:grid-cols-[480px_1fr]">
        <div>
          <h2 class="text-[16px] font-bold text-[#3ca96c]"><SplitReveal text="Value Design Map" /></h2>
          <h3 class="mt-3 text-[20px] font-semibold leading-[1.45] tracking-[0.03em] text-val-black md:text-[22px]">
            人間中心のValue Design Companyから、<br />地球規模のCircular Design Companyへ
          </h3>

          <div class="mt-12 space-y-8">
            <div v-for="c in vdmConcepts" :key="c.en">
              <h2 class="text-[10px] font-normal text-val-green">{{ c.en }}</h2>
              <h3 class="mt-1 whitespace-pre-line text-[14px] font-bold leading-[1.8] text-val-black">{{ c.ja }}</h3>
            </div>
          </div>

          <div class="mt-10 grid grid-cols-2 gap-x-8 gap-y-6">
            <div v-for="v in vdmValues" :key="v.en">
              <h2 class="text-[10px] font-normal text-val-green">{{ v.en }}</h2>
              <h3 class="mt-1 text-[14px] font-bold text-val-black">{{ v.ja }}</h3>
            </div>
          </div>
        </div>

        <!-- 同心球（Earth → Human） -->
        <div class="relative flex items-start justify-center">
          <div class="relative aspect-square w-full max-w-[560px]">
            <div class="absolute inset-0 rounded-full philo-sphere" aria-hidden="true" />
            <div
              v-for="(layer, i) in vdmLayers"
              :key="layer"
              class="absolute left-1/2 flex -translate-x-1/2 items-start justify-center rounded-full border border-white/40"
              :style="{
                width: `${100 - i * 18}%`,
                height: `${100 - i * 18}%`,
                top: `${i * 9}%`,
              }"
            >
              <h2 class="mt-3 text-[17px] font-medium text-white">{{ layer }}</h2>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 私たちの、行動指針（Value Mind 見出し） -->
    <section class="relative flex min-h-screen flex-col justify-center overflow-hidden bg-white py-[120px] md:py-[180px]">
      <div class="philo-orb philo-orb--vm" aria-hidden="true" />
      <div class="container-val relative z-10 text-center">
        <h2 class="text-[44px] font-bold leading-none tracking-tight text-val-black md:text-[64px] lg:text-[80px]">
          <SplitReveal text="Value Mind" />
        </h2>
        <h3 class="mt-8 text-[12px] font-normal leading-[1.9] text-val-black">私たちの、行動指針</h3>
        <p class="mt-2 text-[12px] leading-[1.9] text-val-gray">
          想いは、行動となり、価値をつくる。<br />
          お客さまの人生はもちろん、私たちの人生に新しい価値を<br />
          生み出すために大切な、５つのマインド。
        </p>
      </div>
    </section>

    <!-- Value Mind 写真セット -->
    <section class="bg-white pb-[80px] md:pb-[120px]">
      <div class="container-val grid gap-x-12 gap-y-16 sm:grid-cols-2">
        <div v-for="(m, i) in valueMind" :key="m.en" :class="i % 2 ? 'sm:mt-16' : ''">
          <div
            v-reveal
            class="relative w-full overflow-hidden rounded-sm bg-[#231815] bg-cover bg-center"
            :style="{ aspectRatio: m.aspect, backgroundImage: `url(${asset(m.img)})` }"
          >
            <p class="absolute inset-0 flex items-center justify-center whitespace-pre-line px-6 text-center text-[14px] font-medium leading-[1.5] text-white">{{ m.caption }}</p>
          </div>
          <p class="mt-4 text-[10px] font-normal text-val-green">For {{ m.en }}</p>
          <h2 class="mt-1 text-[14px] font-bold text-val-black">{{ m.ja }}</h2>
        </div>
      </div>

      <div class="container-val mt-[60px] flex justify-center">
        <ArrowLink label="Company" href="/company" />
      </div>
    </section>
  </div>
</template>

<style scoped>
/* 本家のぼかし緑球（背景装飾）。実画像は使わず CSS グラデで近似 */
.philo-orb {
  position: absolute;
  border-radius: 9999px;
  background: radial-gradient(circle at 38% 32%, #5bbd6f 0%, #2da14a 45%, #138a3c 78%);
  filter: blur(28px);
  pointer-events: none;
  opacity: 0.95;
}
.philo-orb--main {
  width: 440px;
  height: 440px;
  top: 18%;
  left: 50%;
  transform: translateX(-58%);
}
.philo-orb--tr {
  width: 90px;
  height: 90px;
  top: 16%;
  right: 18%;
  filter: blur(14px);
}
.philo-orb--bl {
  width: 60px;
  height: 60px;
  bottom: 22%;
  left: 12%;
  filter: blur(12px);
}
.philo-orb--cd {
  width: 360px;
  height: 360px;
  top: 30%;
  left: -60px;
}
.philo-orb--vm {
  width: 520px;
  height: 520px;
  top: -120px;
  left: 50%;
  transform: translateX(-50%);
}
.philo-badge {
  background: radial-gradient(circle at 38% 32%, #5bbd6f 0%, #2da14a 55%, #138a3c 90%);
}
.philo-sphere {
  background: radial-gradient(circle at 42% 30%, #6fc77e 0%, #2da14a 48%, #0f7d36 100%);
  box-shadow: 0 30px 80px rgba(15, 125, 54, 0.25);
}
</style>
