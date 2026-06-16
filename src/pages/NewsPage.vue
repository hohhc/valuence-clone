<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import PageHero from '../components/ui/PageHero.vue'
import { fetchJson } from '../composables/useLive'
import { asset } from '../data/assets'
import { NEWS_GROUPS, type NewsGroup } from '../data/newsArchive'

const categories = ['All', 'プレスリリース', 'お知らせ', 'メディア掲載']
const activeCat = ref('All')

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

const shown = computed(() => (activeCat.value === 'All' ? groups.value : groups.value.filter((g) => g.cat === activeCat.value)))
const archives = ['2026.06', '2026.05', '2026.04', '2026.03', '2026.02']
</script>

<template>
  <div>
    <PageHero title-en="News" subtitle="新着情報" :kv="asset('news_2.jpg')" compact />

    <section class="bg-white py-[40px] md:py-[56px]">
      <div class="container-val grid gap-12 lg:grid-cols-[200px_1fr]">
        <!-- sidebar -->
        <aside class="space-y-10">
          <div>
            <h2 class="mb-4 text-[12px] font-bold tracking-[0.2em] text-val-black">Category</h2>
            <ul class="space-y-1.5">
              <li v-for="c in categories" :key="c">
                <button class="text-[13px] transition-colors hover:text-val-green" :class="activeCat === c ? 'font-bold text-val-green' : 'text-val-black'" @click="activeCat = c">{{ c }}</button>
              </li>
            </ul>
          </div>
          <div>
            <h2 class="mb-4 text-[12px] font-bold tracking-[0.2em] text-val-black">Archive</h2>
            <ul class="space-y-1.5">
              <li v-for="m in archives" :key="m">
                <a href="#" class="text-[13px] text-val-black transition-colors hover:text-val-green">{{ m }}</a>
              </li>
            </ul>
          </div>
        </aside>

        <!-- category-grouped compact list -->
        <div class="space-y-6">
          <div v-for="g in shown" :key="g.cat">
            <h2 class="mb-4 text-[18px] font-bold text-val-black">{{ g.cat }}</h2>
            <div class="divide-y divide-black/10 border-t border-black/10">
              <a v-for="(a, i) in g.items" :key="i" href="#" class="group flex flex-col gap-1 py-[9px] sm:flex-row sm:items-baseline sm:gap-6">
                <time class="shrink-0 text-sm text-val-gray tabular-nums">{{ a.date }}</time>
                <h2 class="text-[14px] font-bold leading-relaxed text-val-black transition-colors group-hover:text-val-green">{{ a.title }}</h2>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
