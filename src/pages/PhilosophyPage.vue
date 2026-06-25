<script setup lang="ts">
import SplitReveal from '../components/ui/SplitReveal.vue'
import ArrowLink from '../components/ui/ArrowLink.vue'
import PhilosophySphere from '../components/ui/PhilosophySphere.vue'
import { asset } from '../data/assets'

// パーパス / ミッション / コアバリュー（本家実測の見出し・サブ・画像）
const pillars = [
  {
    en: 'Purpose',
    sub: '私たちの世界に対しての存在意義',
    title: '地球、そして私たちのために\n循環をデザインする。',
    body: '「Circular Design」\n人と地球がともに豊かに、幸せでありつづける、循環型の事業活動をデザインすることです。\nそれは、誰かの不要なモノを、次に必要とする人につないでいくこと。そして、お客さまにモノの廃棄を抑制することで気づきを与え、共感を得て、社会課題をお客さまと共に解決するための事業をデザインしていくことです。',
    img: 'philosophy-img_04.webp',
    aspect: '446 / 623',
    layout: 'imgLeft',
  },
  {
    en: 'Mission',
    sub: '私たちの使命',
    title: '大切なことにフォーカスして\n生きる人を増やす',
    body: 'グローバリゼーションには、光と影があります。経済が発展すると同時に、貧困、環境破壊、格差の拡大、超高齢社会など、日本だけではなく世界で起こるさまざまな問題が、私たちに問いかけます。\n\n「人生において、本当に大切なものは何か？」私たちは、物質的な豊かさだけではなく、一人ひとりの生き方の豊かさを追求する、「大切なことにフォーカスして生きる」ことが、これからの世界の幸せに繋がると考えています。',
    img: 'philosophy-img_05.webp',
    aspect: '796 / 524',
    layout: 'imgRight',
  },
  {
    en: 'Core Value',
    sub: '私たちが提供する価値',
    title: '本当の豊かさを問い、\n可能性を広げるアクションを。',
    body: 'お客さまに提供する、私たちの核となる価値や信念。',
    img: 'philosophy-img_06.webp',
    aspect: '658 / 447',
    layout: 'imgLeft',
  },
] as const

// 企業理念の関係図（現状→Mission→理想 を球サイズで階層表現・本家準拠）
const rinenPillars = [
  { en: 'Core Value', ja: 'コアバリュー', badge: '現状', size: 112, desc: 'お客さまに提供する、<br />私たちの核となる価値や信念。' },
  { en: 'Mission', ja: 'ミッション', badge: '', size: 152, desc: '事業を通じて目指す、<br />私たちの中長期的な使命。' },
  { en: 'Purpose', ja: 'パーパス', badge: '理想', size: 200, desc: '世界に対して掲げる、<br />私たちの存在意義。' },
]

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
  { en: 'Business', ja: 'プロの、誇りを。', caption: 'Be professional.', img: 'img_53.jpg', aspect: '464 / 648' },
  { en: 'Progress', ja: '変化を、進化に。', caption: 'Advance forward with adaptability.', img: 'img_52.jpg', aspect: '359 / 385' },
  { en: 'Team', ja: '思いやる、共に創る。', caption: 'Think of others, design coherently.', img: 'img_51.jpg', aspect: '417 / 345' },
  { en: 'Me', ja: '好きを、究めよ。', caption: 'Pursue your\ntrue purpose.', img: 'img_50.jpg', aspect: '553 / 381' },
]
</script>

<template>
  <div class="relative bg-white">
    <!-- canvas 緑球ジャーニー（fixed・全セクション背後を移動/拡縮/分裂） -->
    <PhilosophySphere />

    <!-- HERO: 白地・黒大見出し（緑球は canvas） -->
    <section data-sphere="hero" class="relative z-10 flex min-h-screen items-center justify-center overflow-hidden pt-[72px]">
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

    <!-- Circular Design for the Earth and Us（本家: コンテンツをピン留めしつつ球をスクラブ） -->
    <section data-sphere="circular" class="relative z-10 min-h-screen md:h-[240vh]">
      <div class="container-val relative z-10 flex min-h-screen flex-col justify-center overflow-hidden py-[120px] md:sticky md:top-0 md:h-screen md:py-[180px]">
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
    <section data-sphere="rinen" class="relative z-10 min-h-screen md:h-[220vh]">
      <div class="container-val relative z-10 flex min-h-screen flex-col justify-center py-[96px] md:sticky md:top-0 md:h-screen md:py-[160px]">
        <h3 class="text-center text-[14px] font-medium leading-[1.6] text-val-black">
          Valuenceグループの企業理念は、<br class="sm:hidden" />パーパス、ミッション、コアバリューの大切な３つから構成されています。
        </h3>
        <!-- 関係図: 現状(Core Value)→Mission→理想(Purpose) を球サイズで階層化、破線で連結 -->
        <div class="relative mt-[60px]">
          <svg class="pointer-events-none absolute inset-x-0 top-0 hidden h-[230px] w-full sm:block" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true">
            <path d="M16,32 Q50,4 84,18" stroke="rgba(0,136,63,0.4)" stroke-width="0.4" stroke-dasharray="1.2 1.2" fill="none" />
          </svg>
          <div class="grid gap-10 text-center sm:grid-cols-3">
            <div v-for="p in rinenPillars" :key="p.en">
              <div class="relative flex h-[150px] items-end justify-center sm:h-[230px]">
                <div class="philo-badge flex items-center justify-center rounded-full text-white" :style="{ width: p.size + 'px', height: p.size + 'px' }">
                  <span v-if="p.badge" class="text-[15px] font-medium">{{ p.badge }}</span>
                </div>
              </div>
              <h2 class="mt-5 text-[22px] font-semibold text-val-green">{{ p.en }}</h2>
              <p class="mt-1 text-[12px] text-val-gray">{{ p.ja }}</p>
              <!-- eslint-disable-next-line vue/no-v-html -->
              <p class="mt-4 text-[13px] leading-[1.9] text-val-gray" v-html="p.desc" />
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Purpose / Mission / Core Value 詳細（画像 + 球バッジ + 大見出し） -->
    <section data-sphere="pillars" class="relative z-10 pb-[60px] md:pb-[120px]">
      <div class="container-val relative z-10 space-y-[100px] md:space-y-[160px]">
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
            <div
              class="flex items-center justify-center rounded-full text-center text-white philo-badge"
              :class="p.en === 'Core Value' ? 'h-[169px] w-[169px]' : 'h-[128px] w-[128px]'"
            >
              <h3 class="text-[16px] font-semibold">{{ p.en }}</h3>
            </div>
            <h2 class="mt-6 text-[12px] font-medium text-[#3ca96c]">{{ p.sub }}</h2>
            <h3
              data-pillar-title
              :data-pillar-en="p.en"
              class="mt-3 whitespace-pre-line text-[24px] font-medium leading-[1.5] text-val-black"
              :class="p.en === 'Purpose' ? 'md:text-[28px]' : ''"
            >{{ p.title }}</h3>
            <p v-if="p.body" data-pillar-body class="mt-6 max-w-[520px] whitespace-pre-line text-[14px] leading-[2] text-val-muted">{{ p.body }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Value Design Map（本家: コンテンツをピン留めしつつ球をスクラブ） -->
    <section data-sphere="vdm" class="relative z-10 min-h-screen md:h-[260vh]">
      <div class="flex min-h-screen flex-col justify-center overflow-hidden py-[120px] md:sticky md:top-0 md:h-screen md:py-[180px]">
      <div class="container-val relative z-10 grid items-center gap-12 lg:grid-cols-[480px_1fr]">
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
      </div>
    </section>

    <!-- 私たちの、行動指針（Value Mind 見出し） -->
    <section data-sphere="valuemind" class="relative z-10 min-h-screen md:h-[220vh]">
      <div class="container-val relative z-10 flex min-h-screen flex-col justify-center overflow-hidden py-[120px] text-center md:sticky md:top-0 md:h-screen md:py-[180px]">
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

    <!-- Value Mind 写真セット（球は退場済み・白地で canvas を覆う） -->
    <section data-sphere="exit" class="relative z-10 bg-white pb-[80px] md:pb-[120px]">
      <div class="container-val grid gap-x-12 gap-y-16 sm:grid-cols-2">
        <div v-for="(m, i) in valueMind" :key="m.en" :class="i % 2 ? 'sm:mt-16' : ''">
          <div
            v-reveal
            class="relative w-full overflow-hidden rounded-sm bg-[#231815] bg-cover bg-center"
            :style="{ aspectRatio: m.aspect, backgroundImage: `url(${asset(m.img)})` }"
          >
            <p data-vm-caption class="absolute inset-0 flex items-center justify-center whitespace-pre-line px-6 text-center text-[18px] font-medium leading-[1.5] text-white">{{ m.caption }}</p>
          </div>
          <p data-vm-for class="mt-4 text-[14px] font-medium text-[#3ea169]">For {{ m.en }}</p>
          <h2 data-vm-value class="mt-1 text-[20px] font-normal text-val-black">{{ m.ja }}</h2>
        </div>
      </div>

      <div class="container-val mt-[60px] flex justify-center">
        <ArrowLink label="Company" href="/company" />
      </div>
    </section>
  </div>
</template>

<style scoped>
/* 装飾の緑球は PhilosophySphere.vue（canvas ジャーニー）へ移行。
   ここに残すのは Purpose/Mission/Core Value の円バッジと VDM 地球儀のみ。 */
.philo-badge {
  background: radial-gradient(circle at 38% 32%, #5bbd6f 0%, #2da14a 55%, #138a3c 90%);
}
.philo-sphere {
  background: radial-gradient(circle at 42% 30%, #6fc77e 0%, #2da14a 48%, #0f7d36 100%);
  box-shadow: 0 30px 80px rgba(15, 125, 54, 0.25);
}
</style>
