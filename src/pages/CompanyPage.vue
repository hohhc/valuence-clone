<script setup lang="ts">
import { ref } from 'vue'
import SplitReveal from '../components/ui/SplitReveal.vue'
import GlobalActionSection from '../components/sections/GlobalActionSection.vue'
import NumbersSection from '../components/sections/NumbersSection.vue'
import { asset } from '../data/assets'
import { COMPANY_NAV, DIRECTORS, GROUP_COMPANIES, type Director } from '../data/company'

const profile: [string, string][] = [
  ['社名', 'バリュエンスホールディングス株式会社 ／ Valuence Holdings Inc.'],
  ['設立', '2011年12月28日'],
  ['代表取締役', '嵜本 晋輔'],
  ['事業内容', 'グループ全体の経営・マネジメント強化、戦略立案・策定、企業価値の最大化'],
  ['東京オフィス', '〒107-0062 東京都港区南青山5-6-19 MA5 ／ TEL:03-4580-9983'],
  ['鮫洲オフィス', '〒140-0012 東京都品川区勝島1-1-1 東京SRC A棟8階'],
  ['大阪オフィス', '〒530-0011 大阪府大阪市北区大深町4-20 グランフロント大阪 タワーA 16階 ／ TEL:06-6636-1200'],
  ['アートギャラリー', 'VALON BY VALUENCE'],
  ['資本金', '1,373百万円（2025年8月末）'],
  ['従業員数', '連結：1,124名（2025年8月末）※連結、正社員のみ'],
  ['売上高', '連結：84,841百万円（2025年8月期）'],
  ['関連会社', '株式会社南葛SC'],
  ['主要取引銀行', '株式会社三菱UFJ銀行／株式会社三井住友銀行／株式会社みずほ銀行／株式会社りそな銀行'],
]

const history: [string, string][] = [
  ['2025', '11月「ALLU」で越境ECサービス「ALLU Global Online Store」開始／10月「STAR BUYERS AUCTION」で「Auction Pay」提供開始／9月 複合施設「Valuence AUTOMOTIVE YOKOHAMA」をグランドオープン'],
  ['2024', '10月 プレオウンド・ブランドショップ「ALLU SHINJUKU」をオープン／3月「TWISTED JAPAN」をローンチ'],
  ['2023', '12月「ALLU 心斎橋 ANNEX」オープン／7月「ALLU Fashion Market」提供開始／2月 本社を東京都港区南青山に移転／1月 公開型toCオークション「ALLU AUCTION」開始'],
  ['2022', '11月 ALLU MEA TRADING L.L.C を設立／10月 海外の「Nanboya」を「ALLU」へ変更、修理サービスを立ち上げ／6月「D.LEAGUE」参入、「Valuence INFINITIES」結成'],
  ['2021', '10月 三越伊勢丹「I’m green」の買取業務サポートを本格化／7月 株式会社南葛SCを持分法適用関連会社化／5月 リユース事業の環境フットプリント削減貢献量を算出・公開'],
  ['2020', '11月 ALLU Shanghai を設立／9月 Valuence International UK を設立／6月「なんぼや不動産」開始／3月 持株会社体制へ移行し、バリュエンスホールディングス株式会社に'],
  ['2019', '12月 ALLU SGP（シンガポール）設立／11月 バリュエンステクノロジーズ設立、システム開発事業を移管／10月 ALLU USA 設立'],
  ['2018', '3月 東京証券取引所マザーズ市場へ株式上場／骨董品・美術品のオークション「THE EIGHT AUCTION」スタート'],
  ['2017', '3月「STAR BUYERS AUCTION」香港大会スタート／2月 株式会社古美術八光堂を完全子会社化'],
  ['2016', '10月 小売ブランド「ALLU」を銀座にオープン'],
  ['2015', '9月 香港法人 STAR BUYERS LIMITED（現 ALLU Hong Kong Limited）を完全子会社化／3月 業界初「LINEで査定」を提供開始'],
  ['2014', '12月 予約もできる買取専門店1号店「BRAND CONCIER 銀座店」スタート'],
  ['2013', '4月 BtoBオークション「東京スターオークション（現 STAR BUYERS AUCTION）」開始'],
  ['2012', '4月 東京オフィス開設（東京都港区南青山）'],
  ['2011', '12月 株式会社SOU（現 バリュエンスホールディングス株式会社）を設立（資本金500万円、本社：大阪府大阪市浪速区）'],
  ['2004', '6月 ブランドリユース1号店「ナンバdeなんぼ屋」オープン'],
]

// 本家沿革の per-entry サムネ（年|月 → ローカル画像。scripts/gen-history-thumbs.mjs でDL）
const HISTORY_THUMBS: Record<string, string> = {
  '2025|9月': 'history/Automotive-TOP.jpg',
  '2025|7月': 'history/5ff38c971cb27f1cd5cd89a88cb2a9a7.jpg',
  '2023|1月': 'history/history-img_01.jpg',
  '2022|6月': 'history/history-img_05.jpg',
  '2021|10月': 'history/history-img_11.jpg',
  '2021|5月': 'history/history-img_10.jpg',
  '2017|2月': 'history/history-img_18.jpg',
  '2016|10月': 'history/history-img_22.jpg',
  '2014|12月': 'history/history-img_28.jpg',
  '2013|4月': 'history/history-img_29.jpg',
  '2011|12月': 'history/history-img_30.jpg',
}

// 本家の中央軸タイムライン用に「年 → 月別エントリ」へ分解（／区切り、先頭の「N月」を抽出）+ サムネ紐付け
const historyEntries = history.map(([year, ev]) => ({
  year,
  months: ev.split('／').map((seg) => {
    const m = seg.match(/^\s*(\d{1,2}月)\s*(.*)$/)
    const month = m ? m[1] : ''
    return { month, text: m ? m[2] : seg.trim(), thumb: month ? HISTORY_THUMBS[`${year}|${month}`] : undefined }
  }),
}))

const selected = ref<Director | null>(null)
const open = (d: Director) => (selected.value = d)
const close = () => (selected.value = null)
</script>

<template>
  <div>
    <!-- 本家準拠: 白地に黒見出し＋サブ → 下にフル幅バナー画像 -->
    <section class="overflow-hidden bg-white pt-[140px]">
      <div class="container-val">
        <h1 class="font-bold leading-none tracking-tight text-val-black text-[44px] md:text-[56.25px]"><SplitReveal text="Company" /></h1>
        <h2 class="mt-5 text-[20px] font-bold text-val-black">循環をデザインする、企業であること。</h2>
        <div class="mt-10 aspect-[1290/509] overflow-hidden rounded-l-sm bg-cover bg-center md:mr-[calc(50%-50vw)]" :style="{ backgroundImage: `url(${asset('kv_18.webp')})` }" />
      </div>
    </section>

    <!-- 企業内アンカーナビ（menuSection / 本家は静的・非sticky） -->
    <nav data-anchor-nav class="border-y border-black/10 bg-white">
      <div class="container-val flex flex-wrap gap-x-7 gap-y-2 py-4 text-[12px] text-val-gray">
        <a v-for="n in COMPANY_NAV" :key="n.href" :href="n.href" class="lk-underline transition-colors hover:text-val-green">{{ n.label }}</a>
      </div>
    </nav>

    <!-- Corporate Information -->
    <section id="holding" class="bg-white py-[88px] md:py-[140px]">
      <div class="container-val">
        <h3 class="text-[32px] font-bold leading-none tracking-tight text-val-black"><SplitReveal text="Corporate Information" /></h3>
        <h2 class="mt-3 text-[14px] font-medium text-val-black">会社情報</h2>
        <dl class="mt-10 border-t border-black/10">
          <div v-for="[k, v] in profile" :key="k" class="flex flex-col gap-1 border-b border-black/10 py-5 sm:flex-row sm:gap-8">
            <dt class="shrink-0 text-sm font-bold text-val-black sm:w-[180px]">{{ k }}</dt>
            <dd class="text-sm leading-relaxed text-val-muted">{{ v }}</dd>
          </div>
        </dl>
      </div>
    </section>

    <!-- CEO（本家: 巨大タイトルが大判写真に重なる editorial レイアウト） -->
    <section id="ceo" class="overflow-hidden bg-[#f7f7f5] py-[88px] md:py-[140px]">
      <div class="container-val">
        <p class="text-sm font-medium text-val-gray">CEO Message</p>
        <div class="relative mt-6">
          <!-- 写真（左・大判 725×826相当） -->
          <div class="aspect-[725/826] w-full max-w-[600px] overflow-hidden rounded-sm bg-cover bg-center" :style="{ backgroundImage: `url(${asset('kv_19.webp')})` }" />
          <!-- 巨大タイトル: 単語単位で3行（途中改行バグ是正）／lg で写真に重ねる -->
          <h2 class="mt-6 font-bold leading-[0.98] tracking-tight text-val-black text-[40px] md:text-[80px] lg:absolute lg:left-[330px] lg:top-[48px] lg:z-10 lg:mt-0 lg:max-w-[860px] lg:text-[108px]">
            <SplitReveal :text="'Shinsuke\nSakimoto\nProfile'" />
          </h2>
        </div>
        <div class="mt-10 lg:ml-auto lg:max-w-[640px]">
          <p class="leading-[2] text-val-muted">
            私たちは「リユース」を起点に、ものに新たな価値を見出し循環させていきます。一人ひとりが大切なことにフォーカスして生きられる社会へ。人にも地球にもやさしい循環を、デザインの力で世界中に広げてまいります。
          </p>
          <p class="mt-6 text-sm text-val-black">代表取締役社長 CEO　<span class="font-bold">嵜本 晋輔</span></p>
        </div>
      </div>
    </section>

    <!-- Directors（本家: 全幅連続グレー帯に大判人物→白地に氏名／クリックでモーダル） -->
    <section id="directors" class="bg-white py-[88px] md:py-[140px]">
      <div class="container-val">
        <h3 class="text-[32px] font-bold leading-none tracking-tight text-val-black"><SplitReveal text="Directors" /></h3>
        <h2 class="mt-3 text-[14px] font-medium text-val-black">役員紹介</h2>
      </div>
      <!-- 全幅: 列間の隙間なしでグレーが連続する帯になる -->
      <div class="mt-10 grid grid-cols-2 md:grid-cols-4">
        <button v-for="d in DIRECTORS" :key="d.en" data-director type="button" class="group block text-left" @click="open(d)">
          <div class="aspect-[360/450] overflow-hidden bg-[#e7e7e2] bg-cover bg-center transition-transform duration-500 group-hover:scale-[1.03]" :style="d.img ? { backgroundImage: `url(${asset(d.img)})` } : {}" />
          <div class="bg-white px-4 pb-2 pt-3 md:px-6">
            <p class="text-xs text-val-gray">{{ d.role }}</p>
            <h2 class="text-[13px] font-bold text-val-black">{{ d.ja }} <span class="text-val-gray">{{ d.en }}</span></h2>
          </div>
        </button>
      </div>
    </section>

    <!-- 役員モーダル -->
    <Teleport to="body">
      <div v-if="selected" data-director-modal class="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-black/60 p-4 md:p-10" @click.self="close">
        <div class="relative my-auto w-full max-w-[820px] bg-white p-6 md:p-12">
          <button type="button" class="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-black/20 text-val-black transition-transform hover:scale-110" aria-label="閉じる" @click="close">×</button>
          <div class="grid gap-8 md:grid-cols-[260px_1fr]">
            <div class="aspect-[360/450] overflow-hidden rounded-sm bg-[#e7e7e2] bg-cover bg-center" :style="selected.img ? { backgroundImage: `url(${asset(selected.img)})` } : {}" />
            <div>
              <p class="text-xs text-val-gray">{{ selected.role }}</p>
              <h2 class="mt-1 text-[24px] font-bold text-val-black">{{ selected.ja }}</h2>
              <p class="text-sm text-val-gray">{{ selected.en }}</p>
              <dl class="mt-6 space-y-2 border-t border-black/10 pt-6 text-[13px] leading-[1.7]">
                <div v-for="([date, text], i) in selected.bio" :key="i" class="flex flex-col gap-1 sm:flex-row sm:gap-4">
                  <dt class="shrink-0 font-medium text-val-black sm:w-[100px]">{{ date }}</dt>
                  <dd class="text-val-muted">{{ text }}</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </Teleport>

    <!-- History（本家: 中央軸の縦タイムライン／年が左右交互・年ノードにドット・月別サブエントリ） -->
    <section id="history" class="bg-[#f7f7f5] py-[88px] md:py-[140px]">
      <div class="container-val">
        <h3 class="text-[32px] font-bold leading-none tracking-tight text-val-black"><SplitReveal text="History" /></h3>
        <h2 class="mt-3 text-[14px] font-medium text-val-black">沿革</h2>

        <div class="relative mt-12 md:mt-16">
          <!-- 中央の縦ライン -->
          <span class="absolute left-4 top-0 h-full w-px bg-black/15 md:left-1/2" aria-hidden="true" />
          <div class="space-y-12 md:space-y-20">
            <div
              v-for="(entry, i) in historyEntries"
              :key="entry.year"
              class="relative pl-12 md:grid md:grid-cols-2 md:gap-x-16 md:pl-0"
              :class="i % 2 === 0 ? 'md:[&>*]:col-start-2' : ''"
            >
              <!-- 年ノードのドット -->
              <span class="absolute left-4 top-2 z-10 h-3 w-3 -translate-x-1/2 rounded-full bg-val-green md:left-1/2" aria-hidden="true" />
              <!-- 年＋月別エントリ（偶数=右 / 奇数=左 交互） -->
              <div :class="i % 2 === 0 ? 'md:pl-12' : 'md:pr-12 md:text-right'">
                <h2 data-history-year class="text-[30px] font-bold leading-none text-val-black">{{ entry.year }}</h2>
                <dl class="mt-5 space-y-5">
                  <div v-for="(m, mi) in entry.months" :key="mi" data-history-month>
                    <dt v-if="m.month" class="text-[15px] font-bold text-val-black">{{ m.month }}</dt>
                    <dd class="mt-1 text-[13px] leading-[1.8] text-val-muted">{{ m.text }}</dd>
                    <img
                      v-if="m.thumb"
                      :src="asset(m.thumb)"
                      :alt="m.text.slice(0, 30)"
                      loading="lazy"
                      data-history-thumb
                      class="mt-3 aspect-[16/10] w-full max-w-[260px] rounded-sm object-cover"
                      :class="i % 2 === 0 ? '' : 'md:ml-auto'"
                    />
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <div id="globalAction"><GlobalActionSection /></div>
    <div id="vin"><NumbersSection /></div>

    <!-- Group（ブランドロゴ＋拠点Maps＋Contactピル） -->
    <section id="group" class="bg-white py-[88px] md:py-[140px]">
      <div class="container-val">
        <h2 class="text-[32px] font-bold leading-none tracking-tight text-val-black"><SplitReveal text="Group" /></h2>
        <p class="mt-3 text-sm font-medium text-val-gray">グループ会社</p>

        <!-- グループ集合写真 -->
        <div class="reveal-img mt-10 aspect-[1200/497] w-full overflow-hidden rounded-sm bg-cover bg-center" v-reveal :style="{ backgroundImage: `url(${asset('img_55.webp')})` }" />

        <!-- グループサブナビ -->
        <div class="mt-10 flex flex-wrap gap-x-6 gap-y-2 border-y border-black/10 py-4 text-[13px] text-val-gray">
          <a v-for="g in GROUP_COMPANIES" :key="g.id" :href="`#${g.id}`" class="lk-underline transition-colors hover:text-val-green">{{ g.name }}</a>
        </div>

        <div class="mt-12 space-y-20">
          <div v-for="g in GROUP_COMPANIES" :id="g.id" :key="g.id" class="scroll-mt-[140px] border-t border-black/10 pt-10 lg:grid lg:grid-cols-[280px_1fr] lg:gap-x-12">
            <!-- 左カラム: ロゴ + Contact ピル（本家配置） -->
            <div class="flex flex-col items-start gap-5">
              <img :src="asset(g.logo)" :alt="g.name" class="h-9 w-auto object-contain" />
              <router-link :to="`/contact?${g.contactQuery}`" class="btn-pill h-[40px] w-[160px] border border-val-black text-[12px] text-val-black transition-colors hover:bg-val-black hover:text-white">Contact</router-link>
            </div>

            <!-- 右カラム: 社名見出し + 説明 + ブランドロゴ + 拠点 -->
            <div class="mt-8 lg:mt-0">
              <h2 class="text-[20px] font-bold text-val-black">{{ g.name }}</h2>
              <p class="mt-4 max-w-3xl leading-[2] text-val-muted">{{ g.description }}</p>

              <!-- ブランドロゴ -->
              <div v-if="g.brandLogos.length" class="mt-8 flex flex-wrap items-center gap-x-8 gap-y-6">
                <img v-for="b in g.brandLogos" :key="b" data-brand-logo :src="asset(b)" alt="" class="h-7 w-auto object-contain md:h-8" />
              </div>

              <!-- 子会社 -->
              <div v-if="g.subsidiaries" class="mt-8">
                <h3 class="text-[14px] font-bold text-val-black">子会社</h3>
                <ul class="mt-3 flex flex-wrap gap-x-8 gap-y-1 text-sm text-val-muted">
                  <li v-for="s in g.subsidiaries" :key="s">{{ s }}</li>
                </ul>
              </div>

              <!-- 拠点（Google Maps）本家準拠: 全幅1列・縦積み・ワイド比率(704×328) -->
              <div data-office-maps class="mt-10 space-y-[52px]">
                <div v-for="o in g.offices" :key="o.name">
                  <h3 class="text-[22px] font-medium text-val-black">{{ o.name }}</h3>
                  <p class="mt-1 text-sm leading-relaxed text-val-muted">{{ o.address }}</p>
                  <iframe
                    :src="o.map"
                    class="mt-3 aspect-[704/328] w-full rounded-sm border-0"
                    loading="lazy"
                    referrerpolicy="no-referrer-when-downgrade"
                    :title="`${g.name} ${o.name} 地図`"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
