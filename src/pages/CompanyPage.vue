<script setup lang="ts">
import SplitReveal from '../components/ui/SplitReveal.vue'
import GlobalActionSection from '../components/sections/GlobalActionSection.vue'
import NumbersSection from '../components/sections/NumbersSection.vue'
import { asset } from '../data/assets'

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

const directors = [
  ['嵜本 晋輔', 'Shinsuke Sakimoto', '代表取締役社長 CEO', 'dir_shinsuke_sakimoto.webp'],
  ['六車 進', 'Susumu Muguruma', '取締役 CFO', 'dir_susumu_muguruma.webp'],
  ['佐藤 慎一郎', 'Shinichiro Sato', '取締役', 'dir_shinichiro_sato.webp'],
  ['冨田 光俊', 'Mitsutoshi Tomita', '取締役', 'dir_mitsutoshi_tomita.webp'],
  ['髙見 健多', 'Kenta Takami', '取締役', 'dir_kenta_takami.webp'],
  ['夫馬 賢治', 'Kenji Fuma', '社外取締役', 'dir_kenji_fuma.webp'],
  ['平原 依文', 'Ibun Hirahara', '社外取締役', 'dir_ibun_hirahara.webp'],
  ['蒲地 正英', 'Masahide Kamachi', '社外取締役', 'dir_masahide_kamachi.webp'],
  ['後藤 高志', 'Takashi Goto', '社外取締役', 'dir_takashi_goto.webp'],
  ['小林 美奈', 'Mina Kobayashi', '常勤監査役', ''],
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

const groups = [
  { name: 'バリュエンスジャパン株式会社', img: 'img_13.webp', offices: [['Tokyo Head Office', '〒107-0062 東京都港区南青山5-6-19 MA5'], ['Tokyo Samezu Office', '〒140-0012 東京都品川区勝島1-1-1 東京SRC A棟8階'], ['Osaka Office', '〒530-0011 大阪府大阪市北区大深町4-20 グランフロント大阪 タワーA 16階']] },
  { name: 'ALLU Hong Kong Limited', img: 'img_14.webp', note: '子会社', offices: [['Head Office', 'Hong Kong']] },
  { name: 'バリュエンステクノロジーズ株式会社', img: 'img_15.webp', offices: [['Tokyo Head Office', '〒107-0062 東京都港区南青山5-6-19 MA5']] },
  { name: 'バリュエンスベンチャーズ株式会社', img: 'img_16.webp', offices: [['Tokyo Head Office', '〒107-0062 東京都港区南青山5-6-19 MA5']] },
]
</script>

<template>
  <div>
    <!-- 本家準拠: 白地に黒見出し＋サブ → 下にフル幅バナー画像 -->
    <section class="bg-white pt-[140px]">
      <div class="container-val">
        <h1 class="font-bold leading-none tracking-tight text-val-black text-[44px] md:text-[56.25px]"><SplitReveal text="Company" /></h1>
        <h2 class="mt-5 text-[20px] font-bold text-val-black">循環をデザインする、企業であること。</h2>
        <div class="mt-10 aspect-[1290/509] w-full overflow-hidden rounded-sm bg-cover bg-center" :style="{ backgroundImage: `url(${asset('kv_18.webp')})` }" />
      </div>
    </section>

    <!-- Corporate Information -->
    <section id="corporate" class="bg-white py-[88px] md:py-[140px]">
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

    <!-- CEO -->
    <section id="ceo" class="bg-[#f7f7f5] py-[88px] md:py-[140px]">
      <div class="container-val grid items-center gap-12 lg:grid-cols-[440px_1fr]">
        <div class="aspect-[725/826] overflow-hidden rounded-sm bg-cover bg-center" :style="{ backgroundImage: `url(${asset('kv_19.webp')})` }" />
        <div>
          <p class="text-sm font-medium text-val-gray">CEO Message</p>
          <h2 class="mt-2 font-bold leading-[1.0] tracking-tight text-val-black text-[44px] md:text-[72px] lg:text-[103px] lg:leading-[103px]">
            <SplitReveal text="Shinsuke Sakimoto Profile" />
          </h2>
          <p class="mt-6 leading-[2] text-val-muted">
            私たちは「リユース」を起点に、ものに新たな価値を見出し循環させていきます。一人ひとりが大切なことにフォーカスして生きられる社会へ。人にも地球にもやさしい循環を、デザインの力で世界中に広げてまいります。
          </p>
          <p class="mt-6 text-sm text-val-black">代表取締役社長 CEO　<span class="font-bold">嵜本 晋輔</span></p>
        </div>
      </div>
    </section>

    <!-- Directors -->
    <section id="directors" class="bg-white py-[88px] md:py-[140px]">
      <div class="container-val">
        <h3 class="text-[32px] font-bold leading-none tracking-tight text-val-black"><SplitReveal text="Directors" /></h3>
        <h2 class="mt-3 text-[14px] font-medium text-val-black">役員紹介</h2>
        <div class="mt-10 grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
          <div v-for="d in directors" :key="d[1]">
            <div class="aspect-[360/450] overflow-hidden rounded-sm bg-[#e7e7e2] bg-cover bg-center" :style="d[3] ? { backgroundImage: `url(${asset(d[3])})` } : {}" />
            <p class="mt-3 text-xs text-val-gray">{{ d[2] }}</p>
            <h2 class="text-[12px] font-bold text-val-black">{{ d[0] }} {{ d[1] }}</h2>
          </div>
        </div>
      </div>
    </section>

    <!-- History -->
    <section id="history" class="bg-[#f7f7f5] py-[88px] md:py-[140px]">
      <div class="container-val">
        <h3 class="text-[32px] font-bold leading-none tracking-tight text-val-black"><SplitReveal text="History" /></h3>
        <h2 class="mt-3 text-[14px] font-medium text-val-black">沿革</h2>
        <div class="mt-10 border-t border-black/10">
          <div v-for="[y, ev] in history" :key="y" class="grid gap-2 border-b border-black/10 py-7 md:grid-cols-[160px_1fr] md:gap-10">
            <h2 class="text-[30px] font-bold leading-none text-val-black">{{ y }}</h2>
            <p class="leading-[1.9] text-val-muted">{{ ev }}</p>
          </div>
        </div>
      </div>
    </section>

    <GlobalActionSection />
    <NumbersSection />

    <!-- Group (with offices) -->
    <section id="group" class="bg-white py-[88px] md:py-[140px]">
      <div class="container-val">
        <h2 class="text-[32px] font-bold leading-none tracking-tight text-val-black"><SplitReveal text="Group" /></h2>
        <p class="mt-3 text-sm font-medium text-val-gray">グループ会社</p>
        <div class="mt-10 space-y-12">
          <div v-for="g in groups" :key="g.name" class="grid gap-6 md:grid-cols-[360px_1fr] md:gap-12">
            <div class="aspect-[16/10] overflow-hidden rounded-sm bg-[#231815] bg-cover bg-center" :style="{ backgroundImage: `url(${asset(g.img)})` }" />
            <div>
              <h2 class="text-[14px] font-medium text-val-black">{{ g.name }}</h2>
              <h3 v-if="g.note" class="mt-1 text-[14px] font-medium text-val-black">{{ g.note }}</h3>
              <div class="mt-4 space-y-5">
                <div v-for="o in g.offices" :key="o[0]">
                  <h2 class="text-[22px] font-medium text-val-black">{{ o[0] }}</h2>
                  <p class="mt-1 text-sm leading-relaxed text-val-muted">{{ o[1] }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
