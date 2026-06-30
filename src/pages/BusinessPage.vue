<script setup lang="ts">
import SplitReveal from '@/components/ui/SplitReveal.vue'
import { asset } from '@/content/assets'
import { categories, navCategories, catId, viewMoreHref } from '@/content/business'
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
