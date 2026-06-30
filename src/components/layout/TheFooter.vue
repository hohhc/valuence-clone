<script setup lang="ts">
import BaseLogo from '@/components/ui/BaseLogo.vue'
import { asset } from '@/content/assets'

// 本家実測の4カラム構成（各カラムにブロックを縦積み）
const columns: { title: string; links: string[] }[][] = [
  [
    { title: 'Company', links: ['会社概要', 'CEO', '役員紹介', '沿革', 'Global Action', 'Valuence in Numbers', 'Group'] },
    { title: 'IR', links: ['経営方針', '財務・業績情報', '投資家の皆さまへ', 'IR Topics', 'IRライブラリ', '株式・株主情報', 'IRカレンダー', '株価情報', '免責事項', 'FAQ'] },
  ],
  [
    { title: 'Philosophy', links: ['Our Philosophy', 'Purpose', 'Mission', 'Core Value', 'Value Design Map', 'Value Mind'] },
    { title: 'Sustainability', links: ['サステナビリティ', 'Environment', 'Social', 'Governance', '価値創造ストーリー', 'ESGデータ', 'コミュニティとの共存共栄'] },
  ],
  [
    { title: 'Business', links: ['買取事業', '小売事業', 'オークション事業', '不動産事業', '自動車事業', 'テクノロジー事業', 'スポーツ事業'] },
    { title: 'Recruit', links: ['新卒採用', '中途採用', 'アスリート採用', 'バリューデザイナー採用', 'Valuence Records'] },
  ],
  [{ title: 'News', links: ['All', 'プレスリリース', 'お知らせ', 'メディア掲載'] }],
]

// 法務リンク（本家 valuence.inc の各ページへ。clone 未再現ページは絶対URLで外部リンク）
const legal: { label: string; to?: string; href?: string }[] = [
  { label: 'お問い合わせ', to: '/contact' },
  { label: 'プライバシーポリシー', href: 'https://www.valuence.inc/privacy/' },
  { label: '個人情報の取扱いについて', href: 'https://www.valuence.inc/explanatory-matter/' },
  { label: '反社会的勢力排除宣言', href: 'https://www.valuence.inc/declaration/' },
  { label: '外部通報制度', href: 'https://www.valuence.inc/external-reporting-system/' },
]
const X_URL = 'https://x.com/Valuence_group'
const NANKATSU_URL = 'https://www.nankatsu-sc.com/'

// フッター各列タイトル → クローン内ルート
const ROUTES: Record<string, string> = {
  Company: '/company',
  IR: '/ir',
  Philosophy: '/philosophy',
  Sustainability: '/sustainability',
  Business: '/business',
  Recruit: '/recruit',
  News: '/news',
}
const routeFor = (title: string) => ROUTES[title] ?? '/'
</script>

<template>
  <footer class="bg-white text-val-black">
    <div class="container-val pt-20 pb-10">
      <div class="flex flex-col gap-12 lg:flex-row lg:gap-8">
        <!-- logo -->
        <div class="lg:w-[33%]">
          <BaseLogo dark />
        </div>

        <!-- 4-column nav -->
        <div class="grid flex-1 grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-4">
          <div v-for="(col, ci) in columns" :key="ci" class="space-y-10">
            <div v-for="block in col" :key="block.title">
              <router-link :to="routeFor(block.title)" class="mb-4 block text-[15px] font-medium text-val-black transition-colors hover:text-val-green">{{ block.title }}</router-link>
              <ul class="space-y-2.5">
                <li v-for="link in block.links" :key="link">
                  <router-link :to="routeFor(block.title)" class="text-[13px] text-val-gray transition-colors hover:text-val-green">{{ link }}</router-link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <!-- bottom row: marks / legal / copyright -->
      <div class="mt-16 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <!-- 3 marks -->
        <div class="flex items-center gap-4">
          <img :src="asset('foot-mark_01.svg')" alt="mark" class="h-8 w-8 object-contain" />
          <a :href="NANKATSU_URL" target="_blank" rel="noopener" aria-label="南葛SC">
            <img :src="asset('foot-mark_03.svg')" alt="南葛SC" class="h-8 w-8 object-contain" />
          </a>
          <a :href="X_URL" target="_blank" rel="noopener" aria-label="X (旧Twitter)" class="text-val-black">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          </a>
        </div>

        <!-- legal links -->
        <div class="flex flex-wrap gap-x-6 gap-y-2">
          <template v-for="l in legal" :key="l.label">
            <router-link
              v-if="l.to"
              :to="l.to"
              class="text-[12px] text-val-gray transition-colors hover:text-val-green"
            >
              {{ l.label }}
            </router-link>
            <a
              v-else
              :href="l.href"
              target="_blank"
              rel="noopener"
              class="text-[12px] text-val-gray transition-colors hover:text-val-green"
            >
              {{ l.label }}
            </a>
          </template>
        </div>

        <!-- copyright -->
        <p class="text-[12px] text-val-gray">© Valuence Holdings Inc.</p>
      </div>
    </div>
  </footer>
</template>
