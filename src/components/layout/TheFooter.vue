<script setup lang="ts">
import BaseLogo from '../ui/BaseLogo.vue'

const columns: { title: string; links: string[] }[] = [
  { title: 'Company', links: ['会社概要', 'CEOメッセージ', '役員紹介', 'グループ会社', '沿革'] },
  { title: 'Philosophy', links: ['パーパス', 'バリュー', 'ブランドストーリー'] },
  { title: 'Business', links: ['Purchasing', 'Retail', 'Auction', 'Technologies', 'Sports'] },
  { title: 'News', links: ['プレスリリース', 'お知らせ', 'IR情報'] },
  { title: 'Sustainability', links: ['サステナビリティ方針', '環境への取り組み', 'ガバナンス'] },
  { title: 'Recruit', links: ['新卒採用', '中途採用', 'アスリート採用', 'バリューデザイナー採用'] },
]

const legal = [
  'お問い合わせ',
  'プライバシーポリシー',
  '個人情報の取扱いについて',
  '反社会的勢力排除宣言',
  '外部通報制度',
]
</script>

<template>
  <footer class="border-t border-black/10 bg-white text-val-black">
    <div class="container-val py-16 md:py-20">
      <div class="grid grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-3 lg:grid-cols-6">
        <div v-for="col in columns" :key="col.title">
          <h3 class="mb-4 text-sm font-bold tracking-wide">{{ col.title }}</h3>
          <ul class="space-y-2.5">
            <li v-for="link in col.links" :key="link">
              <a href="#" class="text-[13px] text-val-gray transition-colors hover:text-val-green">{{ link }}</a>
            </li>
          </ul>
        </div>
      </div>

      <div class="mt-16 flex flex-col gap-8 border-t border-black/10 pt-8 md:flex-row md:items-center md:justify-between">
        <BaseLogo dark />
        <div class="flex flex-wrap gap-x-6 gap-y-2">
          <a
            v-for="l in legal"
            :key="l"
            href="#"
            class="text-[12px] text-val-gray transition-colors hover:text-val-green"
          >
            {{ l }}
          </a>
        </div>
        <a href="#" aria-label="X" class="text-val-gray transition-colors hover:text-val-black">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
          </svg>
        </a>
      </div>

      <p class="mt-8 text-[12px] text-val-gray">© Valuence Holdings Inc.</p>
    </div>
  </footer>
</template>
