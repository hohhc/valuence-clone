<script setup lang="ts">
import { onMounted, ref } from 'vue'
import PageHero from '../components/ui/PageHero.vue'
import { fetchJson } from '../composables/useLive'
import { asset } from '../data/assets'

interface Stock { name: string; price: number; prevClose: number; change: number; changePct: number; currency: string; time?: number }
// ローカルdev用フォールバック(直近スナップショット)。デプロイ後は /api/stock がライブ値を返す。
const stock = ref<Stock>({ name: 'VALUENCE HOLDINGS INC', price: 2398, prevClose: 2459, change: -61, changePct: -2.48, currency: 'JPY' })
const live = ref(false)

onMounted(async () => {
  const d = await fetchJson<Stock | null>('/api/stock', null)
  if (d && d.price) {
    stock.value = d
    live.value = true
  }
})

const fmtTime = (t?: number) => (t ? new Date(t * 1000).toLocaleString('ja-JP', { month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }) : '')

const O = 'https://www.valuence.inc'
// 左サイドバー（本家IRナビ構成・実URL）。href は本家ページ（クローン未実装）なので外部リンク。
const sidebar: { title: string; links: { label: string; href: string }[] }[] = [
  { title: '経営方針', links: [
    { label: 'トップメッセージ', href: O + '/ir/management/message/' },
    { label: 'コーポレート・ガバナンス', href: O + '/ir/management/governance/' },
    { label: 'ディスクロージャー・ポリシー', href: O + '/ir/management/policy/' },
    { label: 'リスク情報', href: O + '/ir/management/risk-info/' },
  ] },
  { title: '財務・業績情報', links: [
    { label: '財務サマリ', href: O + '/ir/finance/summary/' },
    { label: '経営成績', href: O + '/ir/finance/pl/' },
    { label: '財務状況', href: O + '/ir/finance/bs/' },
    { label: 'キャッシュ・フローの状況', href: O + '/ir/finance/cf/' },
  ] },
  { title: '投資家の皆さまへ', links: [
    { label: '中期経営計画', href: O + '/ir/investor/plan/' },
    { label: '数字で見るバリュエンス', href: O + '/ir/investor/numbers/' },
    { label: '電子公告', href: O + '/ir/investor/publicnotice/' },
  ] },
  { title: 'IRライブラリ', links: [
    { label: '決算短信・決算説明資料', href: O + '/ir/library/results/' },
    { label: '有価証券報告書・四半期報告書', href: O + '/ir/library/securities/' },
    { label: '適時開示情報', href: O + '/ir/library/other/' },
  ] },
  { title: '株式・株主情報', links: [
    { label: '銘柄基本情報', href: O + '/ir/stock/basic_info/' },
    { label: '株価情報', href: O + '/ir/stock/price/' },
    { label: '株主総会関連情報', href: O + '/ir/stock/meeting/' },
    { label: '配当情報', href: O + '/ir/stock/dividend/' },
    { label: '株式手続き', href: O + '/ir/stock/procedure/' },
    { label: '定款・株式取扱規則', href: O + '/ir/stock/regulation/' },
  ] },
  { title: '免責事項', links: [{ label: '免責事項', href: O + '/ir/legalnotice/' }] },
  { title: 'FAQ', links: [{ label: 'FAQ', href: O + '/ir/faq/' }] },
]

// 右カラム 大型画像カード（本家: 大きい英字 + 小さい和文 14px/600 白）・実URL
const cards: { en: string; ja: string; img: string; href: string }[] = [
  { en: 'Top Message', ja: 'トップメッセージ', img: 'ir-img_04.webp', href: O + '/ir/management/message/' },
  { en: 'Management Plan', ja: '中期経営企画', img: 'ir-img_05.webp', href: O + '/ir/investor/plan/' },
  { en: 'Data Download', ja: 'データ一括ダウンロード', img: 'ir-img_06.webp', href: 'https://ssl4.eir-parts.net/doc/9270/new_release/1.zip' },
  { en: 'IR Calendar', ja: 'IRカレンダー', img: 'img_58.webp', href: O + '/ir/calendar/' },
]

// IR Topics（本家 適時開示情報の実データ: 実日付 + 実PDF URL）
const topics: { date: string; title: string; href: string }[] = [
  { date: '2026.05.28', title: '新株予約権（ストックオプション）の消却に関するお知らせ', href: 'https://ssl4.eir-parts.net/doc/9270/tdnet/2824769/00.pdf' },
  { date: '2026.04.10', title: '2026年8月期 第2四半期決算説明資料', href: 'https://ssl4.eir-parts.net/doc/9270/tdnet/2789087/00.pdf' },
  { date: '2026.04.10', title: '通期連結業績予想及び配当予想の修正に関するお知らせ', href: 'https://ssl4.eir-parts.net/doc/9270/tdnet/2789077/00.pdf' },
  { date: '2026.02.25', title: '新株予約権（ストックオプション）の消却に関するお知らせ', href: 'https://ssl4.eir-parts.net/doc/9270/tdnet/2767629/00.pdf' },
  { date: '2026.01.30', title: '自己株式立会外買付取引（ToSTNeT-3）による自己株式の取得結果及び取得終了に関するお知らせ', href: 'https://ssl4.eir-parts.net/doc/9270/tdnet/2745828/00.pdf' },
  { date: '2026.01.09', title: '2026年8月期 第1四半期決算説明資料', href: 'https://ssl4.eir-parts.net/doc/9270/tdnet/2739225/00.pdf' },
]
</script>

<template>
  <div>
    <PageHero title-en="Investor Relations" subtitle="IR・投資家情報" :kv="asset('kv_29.webp')" />

    <section class="bg-white py-[64px] md:py-[96px]">
      <div class="container-val grid gap-12 lg:grid-cols-[260px_1fr]">
        <!-- 左サイドバー（本家IRナビ・実URL/外部リンク） -->
        <aside class="space-y-7">
          <div v-for="s in sidebar" :key="s.title">
            <p class="text-[14px] font-bold text-val-black">{{ s.title }}</p>
            <ul v-if="s.links.length" class="mt-2.5 space-y-1.5">
              <li v-for="l in s.links" :key="l.label">
                <a :href="l.href" target="_blank" rel="noopener" class="text-[13px] text-val-gray transition-colors hover:text-val-green">{{ l.label }}</a>
              </li>
            </ul>
          </div>
          <div class="space-y-3 pt-2">
            <a href="/contact" class="btn-pill h-[44px] w-full border border-val-black text-[13px] text-val-black transition-colors hover:bg-val-black hover:text-white">お問い合わせ</a>
            <a :href="O + '/ir/'" target="_blank" rel="noopener" class="btn-pill h-[44px] w-full border border-val-black text-[13px] text-val-black transition-colors hover:bg-val-black hover:text-white">メール配信登録</a>
          </div>
        </aside>

        <!-- 右カラム: IR Topics先頭 → 株価 → 大型画像カード（本家並び） -->
        <div class="space-y-6">
          <!-- IR Topics（実適時開示・実PDFリンク） -->
          <div class="mb-[176px]">
            <h2 class="text-[32px] font-bold leading-none tracking-tight text-val-black">IR Topics</h2>
            <div class="mt-6 divide-y divide-black/10 border-t border-black/10">
              <a v-for="t in topics" :key="t.title + t.date" :href="t.href" target="_blank" rel="noopener" class="group flex flex-col gap-1 py-5 sm:flex-row sm:items-center sm:gap-8">
                <time class="shrink-0 text-sm text-val-gray tabular-nums">{{ t.date }}</time>
                <span class="text-[15px] text-val-black transition-colors group-hover:text-val-green">{{ t.title }}</span>
              </a>
            </div>
          </div>

          <!-- Stock Price Information（本家: StockWeather株価チャート画像を背景に / 東証グロース 9270） -->
          <div class="relative block aspect-[1290/300] w-full overflow-hidden rounded-sm">
            <div class="absolute inset-0 bg-cover bg-center blur-[2px]" :style="{ backgroundImage: `url(${asset('9270j_01.png')})` }" />
            <div class="absolute inset-0 bg-black/65" />
            <div class="absolute inset-0 flex flex-col justify-center gap-2 px-8 md:px-12">
              <div class="flex items-baseline gap-3">
                <p class="text-[20px] font-semibold text-white md:text-[24px]">Stock Price Information</p>
                <span v-if="live" class="flex items-center gap-1 text-[10px] font-medium text-val-green">
                  <span class="inline-block h-1.5 w-1.5 rounded-full bg-val-green" />LIVE
                </span>
              </div>
              <p class="text-[12px] tracking-wide text-white/70">株価情報（東証グロース市場：9270）</p>
              <div class="mt-1 flex items-baseline gap-3">
                <span class="text-[13px] text-white/70">現在値</span>
                <span class="text-[40px] font-bold tabular-nums leading-none text-white md:text-[52px]">{{ stock.price.toLocaleString() }}<span class="ml-1 text-[16px] font-normal text-white/80">円</span></span>
                <span class="text-[14px] font-medium tabular-nums" :class="stock.change >= 0 ? 'text-[#ff6b6b]' : 'text-[#7fd6a0]'">
                  前日比 {{ stock.change >= 0 ? '+' : '' }}{{ stock.change }}（{{ stock.changePct >= 0 ? '+' : '' }}{{ stock.changePct }}%）
                </span>
              </div>
              <span v-if="fmtTime(stock.time)" class="text-[11px] text-white/60">{{ fmtTime(stock.time) }}（リアルタイム）</span>
            </div>
          </div>

          <!-- 大型画像カード（英字大 + 和文 14px/600 白）・実URL/外部リンク -->
          <a
            v-for="c in cards"
            :key="c.ja"
            :href="c.href"
            target="_blank"
            rel="noopener"
            v-reveal
            class="reveal-img group relative block aspect-[1290/300] w-full overflow-hidden rounded-sm"
          >
            <div class="absolute inset-0 bg-cover bg-center" :style="{ backgroundImage: `url(${asset(c.img)})` }" />
            <div class="absolute inset-0 bg-black/40 transition-colors group-hover:bg-black/50" />
            <div class="absolute inset-0 flex flex-col justify-center px-8 md:px-12">
              <p class="text-[34px] font-bold leading-none text-white/95 md:text-[44px]">{{ c.en }}</p>
              <h2 class="mt-3 text-[14px] font-semibold text-white">{{ c.ja }}</h2>
            </div>
            <span class="absolute bottom-6 right-8 flex items-center gap-1.5 text-[12px] text-white/90">
              View More
              <svg width="14" height="8" viewBox="0 0 14 8" fill="none" stroke="currentColor" stroke-width="1"><path d="M0 4h13M10 1l3 3-3 3" /></svg>
            </span>
          </a>
        </div>
      </div>
    </section>
  </div>
</template>
