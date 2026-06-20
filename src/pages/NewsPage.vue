<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { fetchJson } from '../composables/useLive'
import { asset } from '../data/assets'
import { NEWS_GROUPS, type NewsGroup } from '../data/newsArchive'
import SplitReveal from '../components/ui/SplitReveal.vue'

const categories = ['All', 'プレスリリース', 'お知らせ', 'メディア掲載']
const activeCat = ref('All')
const keyword = ref('')

// カード用サムネイル（本家はカードグリッド構成）。実画像を循環で割り当て。
const THUMBS = [
  'img_02.webp', 'img_03.webp', 'img_04.webp', 'img_05.webp', 'img_06.webp', 'img_07.webp', 'img_09.webp', 'img_10.webp',
  'img_11.webp', 'img_12.webp', 'img_13.webp', 'img_14.webp', 'img_15.webp', 'img_16.webp', 'img_18.webp', 'img_19.webp',
  'img_30.webp', 'img_31.webp', 'img_40.webp', 'img_41.webp', 'img_43.webp', 'img_44.webp', 'img_45.webp', 'img_46.webp',
]
const thumbFor = (cat: string, i: number) => {
  const off = cat === 'お知らせ' ? 8 : cat === 'メディア掲載' ? 16 : 0
  return asset(THUMBS[(off + i) % THUMBS.length])
}

// ライブRSS(/api/news)で プレスリリース を最新化。失敗時は記録データ。
const groups = ref<NewsGroup[]>(NEWS_GROUPS)
const fmtDate = (s: string) => {
  const d = new Date(s)
  if (Number.isNaN(d.getTime())) return s
  const p = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}.${p(d.getMonth() + 1)}.${p(d.getDate())}`
}
onMounted(async () => {
  const d = await fetchJson<{ items: { title: string; date: string; category: string }[] }>('/api/news', { items: [] })
  if (d.items.length) {
    const pr = d.items.map((it) => ({ date: fmtDate(it.date), title: it.title }))
    groups.value = NEWS_GROUPS.map((g) => (g.cat === 'プレスリリース' ? { cat: g.cat, items: pr } : g))
  }
})

const shown = computed(() => {
  let gs = activeCat.value === 'All' ? groups.value : groups.value.filter((g) => g.cat === activeCat.value)
  const kw = keyword.value.trim()
  if (kw) {
    gs = gs
      .map((g) => ({ cat: g.cat, items: g.items.filter((a) => a.title.includes(kw)) }))
      .filter((g) => g.items.length)
  }
  return gs
})
const archives = ['All', '2026', '2025', '2024', '2023', '2022', '2021', '2020', '2019', '2018', '2017', '2016']
// 本家準拠の実ブランド/カテゴリタグ（15+件）
const tags = ['なんぼや', 'ALLU', 'BRAND CONCIER', 'STAR BUYERS AUCTION', 'ALLU AUCTION', 'バリュエンスジャパン', 'バリュエンステクノロジーズ', 'Valuence INFINITIES', '南葛SC', 'サステナビリティ', 'IR', 'プレスリリース', 'お知らせ', 'メディア掲載', '採用', 'イベント', 'HATTRICK']
</script>

<template>
  <div class="bg-white">
    <div class="container-val pt-[160px] pb-[100px] md:pt-[236px]">
      <!-- 小さな見出し（本家はKVなし） -->
      <header class="mb-12">
        <h1 class="text-[40px] font-bold leading-none tracking-tight text-val-black md:text-[52px]"><SplitReveal text="News" /></h1>
        <p class="mt-2 text-[12px] tracking-[0.25em] text-val-gray">新着情報</p>
      </header>

      <div class="grid gap-12 lg:grid-cols-[220px_1fr]">
        <!-- sidebar -->
        <aside class="space-y-10">
          <div>
            <div class="flex items-center border-b border-black/20 pb-2">
              <input
                v-model="keyword"
                type="text"
                placeholder="Search"
                class="w-full bg-transparent text-[13px] text-val-black outline-none placeholder:text-val-gray/60"
              />
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="shrink-0 text-val-gray"><circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" /></svg>
            </div>
          </div>
          <div>
            <h2 class="mb-4 text-[12px] font-bold tracking-[0.2em] text-val-black">Category</h2>
            <ul class="space-y-2">
              <li v-for="c in categories" :key="c">
                <button class="text-[13px] transition-colors hover:text-val-green" :class="activeCat === c ? 'font-bold text-val-green' : 'text-val-black'" @click="activeCat = c">{{ c }}</button>
              </li>
            </ul>
          </div>
          <div>
            <h2 class="mb-4 text-[12px] font-bold tracking-[0.2em] text-val-black">Archive</h2>
            <ul class="space-y-2">
              <li v-for="m in archives" :key="m">
                <a href="#" class="text-[13px] text-val-black transition-colors hover:text-val-green">{{ m }}</a>
              </li>
            </ul>
          </div>
          <div>
            <h2 class="mb-4 text-[12px] font-bold tracking-[0.2em] text-val-black">Tag</h2>
            <ul class="flex flex-wrap gap-2">
              <li v-for="t in tags" :key="t">
                <a href="#" class="inline-block rounded-full border border-black/15 px-3 py-1 text-[11px] text-val-gray transition-colors hover:border-val-green hover:text-val-green">{{ t }}</a>
              </li>
            </ul>
          </div>
        </aside>

        <!-- main: category card grids -->
        <div class="min-w-0 space-y-16">
          <p v-if="!shown.length" class="text-[14px] text-val-gray">該当する記事がありません。</p>
          <section v-for="g in shown" :key="g.cat">
            <div class="mb-6 flex items-baseline justify-between border-b border-black/10 pb-3">
              <h2 class="text-[18px] font-bold text-val-black">{{ g.cat }}</h2>
              <button class="flex items-center gap-1.5 text-[12px] text-val-gray transition-colors hover:text-val-green" @click="activeCat = g.cat">
                View More
                <svg width="14" height="8" viewBox="0 0 14 8" fill="none" stroke="currentColor" stroke-width="1"><path d="M0 4h13M10 1l3 3-3 3" /></svg>
              </button>
            </div>
            <!-- 横スクロール(本家のswiper構成): カードを1行で並べスクロールバー表示 -->
            <div class="news-rail flex snap-x gap-6 overflow-x-auto pb-5">
              <a v-for="(a, i) in g.items" :key="i" href="#" class="group block w-[260px] shrink-0 snap-start md:w-[290px]">
                <div class="reveal-img aspect-square w-full overflow-hidden rounded-sm bg-[#eee]" v-reveal>
                  <div class="h-full w-full bg-cover bg-center transition-transform duration-500 group-hover:scale-105" :style="{ backgroundImage: `url(${thumbFor(g.cat, i)})` }" />
                </div>
                <div class="mt-3 flex items-center gap-3">
                  <span class="inline-block bg-val-black px-2 py-0.5 text-[10px] tracking-wide text-white">{{ g.cat }}</span>
                  <time class="text-[12px] text-val-gray tabular-nums">{{ a.date }}</time>
                </div>
                <h2 class="mt-2 line-clamp-2 text-[14px] font-bold leading-[18px] text-val-black transition-colors group-hover:text-val-green">{{ a.title }}</h2>
              </a>
            </div>
          </section>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* 本家swiperのスクロールバー(細い線 + 緑のドラッグ部) */
.news-rail {
  scrollbar-width: thin;
  scrollbar-color: #00883f rgba(0, 0, 0, 0.08);
}
.news-rail::-webkit-scrollbar {
  height: 3px;
}
.news-rail::-webkit-scrollbar-track {
  background: rgba(0, 0, 0, 0.08);
}
.news-rail::-webkit-scrollbar-thumb {
  background: #00883f;
}
</style>
