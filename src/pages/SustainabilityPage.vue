<script setup lang="ts">
import { computed } from 'vue'
import SplitReveal from '../components/ui/SplitReveal.vue'
import ArrowLink from '../components/ui/ArrowLink.vue'
import SusOverlapPair from '../components/sections/SusOverlapPair.vue'
import { asset } from '../data/assets'
import { SUB_NAV as subNav, INDICATOR_ROWS, STAKEHOLDER_ROWS, POLICY_GROUPS as policies } from '../data/sustainability'

// 段違い2枚重ね写真コラージュの本家実測座標（container 幅 1140 基準・%）。
const OVERLAP = {
  intro: {
    aspect: '1140/606',
    back: { src: 'img_59.webp', left: '30.1%', top: '0%', width: '59.8%', ratio: '682/471' },
    front: { src: 'img_60.webp', left: '10.1%', top: '57.1%', width: '34.2%', ratio: '390/260' },
  },
  materiality: {
    aspect: '1140/531',
    back: { src: 'img_31.webp', left: '53.4%', top: '0%', width: '46.6%', ratio: '1/1' },
    front: { src: 'img_30.webp', left: '19.8%', top: '24.1%', width: '31.9%', ratio: '1/1' },
  },
  esgTop: {
    aspect: '1140/524',
    back: { src: 'img_61.webp', left: '40.2%', top: '29%', width: '48.9%', ratio: '558/372' },
    front: { src: 'img_62.webp', left: '17%', top: '0%', width: '31.9%', ratio: '364/237' },
  },
} as const

// 矢印リング: vcs-arrow.webp は1セグメント(1本の矢印)。本家どおり5枚を
// 回転(実測: 親34.797° + 個別5/70/138/205/285°)+スケール違いで重ね、五角の循環リングを形成。
const VCS_ARROWS = [
  { rot: 39.8, w: '100%' },
  { rot: 104.8, w: '86.7%' },
  { rot: 172.8, w: '79.6%' },
  { rot: 239.8, w: '97%' },
  { rot: 319.8, w: '100%' },
]

// 価値創造ストーリー: 5イラストを本家実測の五角頂点に配置（container 1140 / 高さ1103 基準の center %）。
const VCS_ILLUST = [
  { no: '1', label: 'Input', illust: 'vcs-illust_01.webp', cx: '53%', cy: '13.9%', w: '29.7%' },
  { no: '2', label: 'Business activities', illust: 'vcs-illust_02.webp', cx: '89.6%', cy: '41.3%', w: '23.5%' },
  { no: '3', label: 'Output', illust: 'vcs-illust_03.webp', cx: '76.3%', cy: '85.8%', w: '27.4%' },
  { no: '4', label: 'Outcome', illust: 'vcs-illust_04.webp', cx: '28.5%', cy: '85.4%', w: '24.8%' },
  { no: '5', label: 'Circular Design for the Earth and Us', illust: 'vcs-illust_05.webp', cx: '14.6%', cy: '43.4%', w: '31.8%' },
]

// 指標テーブル: 重点テーマ／マテリアリティ列を rowspan で結合（本家どおり）。
// themeRowspan/matRowspan が 0 の行はそのセルを描画しない。
const indicatorRows = computed(() => {
  const rows = INDICATOR_ROWS.map((r) => ({ ...r, themeRowspan: 0, matRowspan: 0 }))
  for (let i = 0; i < rows.length; i++) {
    const prev = rows[i - 1]
    if (i === 0 || rows[i].theme !== prev.theme) {
      let n = 1
      while (i + n < rows.length && rows[i + n].theme === rows[i].theme) n++
      rows[i].themeRowspan = n
    }
    if (i === 0 || rows[i].materiality !== prev.materiality || rows[i].theme !== prev.theme) {
      let n = 1
      while (i + n < rows.length && rows[i + n].materiality === rows[i].materiality && rows[i + n].theme === rows[i].theme) n++
      rows[i].matRowspan = n
    }
  }
  return rows
})

// Sustainability News（実データ・実記事URL）
const O = 'https://www.valuence.inc'
const news = [
  { date: '2026.04.10', title: 'バリュエンス、ブランドリセールの環境価値を可視化 「Resale Impact」の算定方法を更新、2025年度実績も開示', img: 'Resale-impact2025.jpg', url: O + '/news/2026/04/10/resale-impact-2025/' },
  { date: '2026.01.09', title: '2025年度の環境関連指標の進捗状況を公開', img: '20250227_release_thumbnail_Valuence-1080x720.jpg', url: O + '/news/2026/01/09/environment-related_indicators_2025/' },
  { date: '2025.03.21', title: '2024年度の温室効果ガス排出量を算定', img: '20250227_release_thumbnail_Valuence-1080x720.jpg', url: O + '/news/2025/03/21/fy24-ghg/' },
  { date: '2025.01.10', title: 'バリュエンス、2024年度の環境負荷の削減貢献量を算出！リユースによるCO₂排出削減貢献量は531万トン', img: '250109_sastena_LCA_JP-1080x720.jpg', url: O + '/news/2025/01/10/resale-impact-2024/' },
  { date: '2024.04.12', title: '2023年度の温室効果ガス排出量を算定', img: 'TOP-1.jpg', url: O + '/news/2024/04/12/valuence_2023_ghg/' },
  { date: '2024.01.12', title: 'バリュエンス、2023年度の環境負荷の削減貢献量を算出！リユースによるCO₂排出削減貢献量は482万トン', img: 'Resale-Impact-top-jp_2.jpg', url: O + '/news/2024/01/12/fy23-resale-impact/' },
]

// 4つの重点テーマ（実データ）
const themes = [
  { no: '01', title: '⼈⽣の選択肢が広がる価値提供', body: '人々が「大切なことにフォーカスして生きていける」未来をつくるためには、一人ひとりが自分にとっての豊かな生き方について追求する必要があります。バリュエンスは、お客さまの人生で起こるさまざまな選択や場面に寄り添い、豊かさを育み、人生における選択肢が広がる商品・サービスを提供することを目指します。' },
  { no: '02', title: 'モノと思いが循環するグローバル経済圏', body: '世界中の人々が「大切なことにフォーカス」できるようになる結果、人と地球がともに豊かになりつづけ、世界の幸せにつながると考えています。バリュエンスは、すべての人が安心して利用できるマーケットプレイスのもと、コミュニティとの共存共栄を通じて、実物資産の循環と心の豊かさが波及するグローバル経済圏を構築し、拡大させることを目指します。' },
  { no: '03', title: 'Value Designの源泉となる文化と人材力', body: '従業員一人ひとりが、夢やキャリアを追求し、可能性を広げていくアクションを模索しつづけることが、Valuenceに関わるすべての人が大切なことにフォーカスするためのValue Designの起点となります。バリュエンスは、従業員一人ひとりが心身ともに健康で、個性や才能を発揮できるような応援やサポートと、全員が居場所を感じられる文化の醸成を目指します。' },
  { no: '04', title: '地球・社会にとって誠実な事業運営', body: '私たちが中長期にわたり循環をデザインするためには、豊かな地球環境や社会のもと、強靭なガバナンス体制を構築し持続的に企業を成長させることが必要不可欠です。バリュエンスは、地球環境、社会を含むステークホルダーと誠実に向き合いながら、倫理的かつ公正な判断のもとで事業を運営することを目指します。' },
]

// マテリアリティ特定のプロセス（実データ）
const steps = [
  { no: 'STEP 1', title: 'ESG課題／機会の把握と抽出', body: 'ESGに関連する国際的なガイドライン、評価機関などを参考に、マテリアリティの候補となるESG課題／機会を抽出しました。' },
  { no: 'STEP 2', title: 'ステークホルダーの声の収集', body: '顧客及び海外を含む全従業員にアンケートを実施し、当社に期待する課題を評価してもらいました。' },
  { no: 'STEP 3', title: 'マテリアリティの特定', body: '経営陣及び有志社員によるワークショップを開催し、重要度の評価を行いました。それらの結果をもとに、マテリアリティ・マトリックスにマッピングし、17のマテリアリティを特定しました。' },
  { no: 'STEP 4', title: '承認と分科会の設置', body: '17のマテリアリティはESG推進委員会で審議し、取締役会で承認しました。これに基づき、マテリアリティを４つの重点テーマに整理しました。各テーマごとに分科会を設置し、ESG推進委員を責任者として選任しています。' },
  { no: 'STEP 5', title: '指標、目標、アクションプランの策定', body: '関連部門から選出された代表者で構成される各分科会では、マテリアリティごとに達成度を測るための指標と目標、およびアクションプランを策定しました。目標の達成に向け、ESG推進委員会と関連部門との連携を深めていきます。' },
]

// マテリアリティ・マトリクス（本家STEP5の2軸チャート: 17項目を ●◆■▲ でプロット）
// 重点テーマ→マーカー: c=人生の選択肢…(●緑) / d=モノと思い…(◆緑) / s=Value Design…(■青) / t=地球・社会…(▲黄)
const MM_THEME: Record<string, { glyph: string; color: string }> = {
  c: { glyph: '●', color: '#3ca96c' },
  d: { glyph: '◆', color: '#3ca96c' },
  s: { glyph: '■', color: '#6fb3d6' },
  t: { glyph: '▲', color: '#e0c61f' },
}
// row: 0=重大 / 1=大 / 2=中（縦・地球社会への影響度）, col: 0=中 / 1=大 / 2=重大（横・事業への影響度）
const MATERIALITY = [
  { no: 1, label: '持続可能な消費の促進', th: 'c', row: 0, col: 2 },
  { no: 2, label: '人生の選択肢が広がる商品とサービスの提供', th: 'c', row: 0, col: 2 },
  { no: 3, label: '革新的・創造的なマーケットのデザイン', th: 'd', row: 0, col: 2 },
  { no: 4, label: 'ガバナンス・コンプライアンス・ビジネス倫理', th: 't', row: 0, col: 2 },
  { no: 5, label: '顧客のファン化と長期的な顧客関係', th: 'c', row: 0, col: 2 },
  { no: 10, label: 'コミュニティとの共存共栄', th: 'd', row: 0, col: 1 },
  { no: 6, label: '人権尊重', th: 't', row: 1, col: 2 },
  { no: 7, label: 'データプライバシーとサイバーセキュリティ', th: 'd', row: 1, col: 2 },
  { no: 8, label: '労働安全衛生と従業員のウェルビーイング', th: 's', row: 1, col: 2 },
  { no: 11, label: '気候変動対策', th: 't', row: 1, col: 1 },
  { no: 12, label: 'ステークホルダー・エンゲージメント', th: 't', row: 1, col: 1 },
  { no: 13, label: '責任あるマーケティングと消費者意識', th: 'd', row: 1, col: 1 },
  { no: 14, label: 'DEIB', th: 's', row: 1, col: 1 },
  { no: 9, label: '人材獲得・定着・人材開発', th: 's', row: 2, col: 2 },
  { no: 15, label: '廃棄物管理', th: 't', row: 2, col: 1 },
  { no: 16, label: '水資源管理', th: 't', row: 2, col: 1 },
  { no: 17, label: '生物多様性', th: 't', row: 2, col: 0 },
]
const mmCell = (row: number, col: number) =>
  MATERIALITY.filter((m) => m.row === row && m.col === col).sort((a, b) => a.no - b.no)
const MM_LEGEND = [
  { th: 'c', label: '人生の選択肢が広がる価値提供' },
  { th: 'd', label: 'モノと思いが循環するグローバル経済圏' },
  { th: 's', label: 'Value Designの源泉となる文化と人材力' },
  { th: 't', label: '地球・社会にとって誠実な事業運営' },
]

// E / S / G フルバナー（実データ）
const esg = [
  { en: 'Environment', kv: 'kv_30.webp', body: 'バリュエンスグループは循環型経済への移行、気候変動の抑制、自然との共生を環境課題と認識し、環境基本方針を定めました。さらに、リユースによる環境フットプリントの削減貢献量を可視化した「Resale Impact」の開発や国内外イニシアチブへの加盟、2030年までのカーボンニュートラル実現に向けた活動など、脱炭素と環境負荷の低減に取り組んでいます。', mb: 'u-mb8' },
  { en: 'Social', kv: 'kv_31.webp', body: 'バリュエンスグループの理念および中期ビジョンの達成に向けて、人材の専門性の強化と組織の多様性の確保に取り組み、人材の価値を最大限に引き出すことは、バリュエンスにとって最も重要な経営課題の一つであると考えています。「労働安全衛生と従業員のウェルビーイング」「人材獲得・定着・人材開発」「DEIB」を人的資本に関するマテリアリティとして、さまざまな取り組みを推進しています。', mb: 'u-mb8' },
  { en: 'Governance', kv: 'kv_32.webp', body: 'バリュエンスグループは、コーポレートガバナンスの充実、強化を重要課題の１つとして掲げており、各種方針のもと、経営の効率性、透明性を高め、迅速かつ公正な意思決定を確保し、持続的な企業価値向上を目指しています。', mb: 'u-mb140' },
]

// イニシアチブ（実データ）
const initiatives = [
  { name: 'Japan Sustainable Fashion Alliance', img: 'planet-img_03.webp', href: 'https://jsfa.info/' },
  { name: 'Ellen MacArthur Foundation', img: 'planet-img_04.webp', href: 'https://www.ellenmacarthurfoundation.org/' },
  { name: 'The Fashion Pact', img: 'planet-img_05.webp', href: 'https://www.thefashionpact.org/' },
  { name: 'GX フューチャー・コンソーシアム', img: 'planet-gx_future_consortium-20260428.webp', href: 'https://gx-future-consortium.go.jp/' },
]
// 外部評価（実データ）
const evaluations = [
  { name: 'CDP「気候変動」分野でB評価を獲得', img: 'evaluation-img_cdp.webp' },
  { name: '日経SDGs経営調査で★3評価を獲得', img: 'evaluation-img_sdgs.webp' },
  { name: '健康経営優良法人2026（大規模法人部門）に認定', img: 'evaluation-img_kenkoukeiei-2026.webp' },
]

// コミュニティとの共存共栄（実データ）
const community = [
  { title: 'BLUE BATON 子どもたちと地球のために、 今すぐできること', img: 'community-bluebaton-2026.webp', body: '2018年5月5日、子どもの日にスタートした、すべての子どもが平等にチャンスを得られる社会を願う寄付プログラム。お客さまの着なくなった服の売上全額を、「公益社団法人チャンス・フォー・チルドレン」へ寄付し、日本の子どもの貧困連鎖をくいとめる活動に貢献します。', link: 'BLUE BATON' },
  { title: '査定士のおしごと体験会 小学生とその保護者を対象に、 親子で楽しめるおしごと体験会を開催', img: 'community-img_oshigototaiken.webp', body: '「なんぼや」の査定士になりきり、本物の金や宝石を鑑定しながら、リユースを楽しく学べる機会を提供し、「モノを大切に使い続けること」を伝えています。2025年までに全国12か所で開催し、今後も継続的に多くの子どもたちに学びの機会を届けていきます。' },
  { title: '教育支援（2026年） 学校法人花沢学園 明聖高等学校 ダンス教育パートナーシップ', img: 'community-img_meisei.webp', body: '「Valuence INFINITIES」のダンサーが特別授業を担当。ダンスを通じた身体表現により、生徒の表現力・コミュニケーション力・協調性を育み、一人ひとりの個性と可能性の開花をサポートしています。', link: 'Valuence INFINITIES × 明聖高等学校 ダンスカリキュラム 成果発表会を開催' },
  { title: '教育支援（2026年） テキサス・クリスチャン大学 国際ビジネス講義', img: 'community-img_texas_christian_univ.webp', body: 'MBAの学生を対象に、日本のラグジュアリーリユース市場とサーキュラーなサプライチェーン戦略についてのディスカッションや講義を実施しました。', link: 'Texas Christian University' },
  { title: '教育支援（2025年） 多摩美術大学 統合デザイン学科 「物質と価値の循環デザイン」授業', img: 'community-img_tamabi.webp', body: '当社の施設を訪問し、リユースやアップサイクルの現場を体感しながら、循環型の価値創造の可能性について探究する授業を実施しました。', link: '多摩美術大学　統合デザイン学科' },
  { title: '教育支援（2025年） ノーステキサス大学 国際ビジネス講義', img: 'community-img_north_texas.webp', body: 'マーチャンダイジングを専門とする教員に対し、日本のラグジュアリーリユース市場とサーキュラーエコノミーのビジネスモデルについて講義を行いました。', link: 'University of North Texas' },
]
</script>

<template>
  <div>
    <!-- HERO: フル幅KV + 左下に白カード -->
    <section class="relative h-[100vh] min-h-[700px] w-full overflow-hidden bg-val-black">
      <img :src="asset('kv_07.webp')" alt="" class="absolute inset-0 h-full w-full object-cover" />
      <div class="container-bleed relative z-10 flex h-full items-end pb-[80px]">
        <div class="max-w-[510px] bg-white px-9 py-8">
          <h1 class="font-bold leading-none text-[30px]" style="color: rgb(0, 0, 0)">
            <SplitReveal text="Sustainability" />
          </h1>
          <h2 class="mt-3 text-[14px] font-medium leading-[22px]" style="color: rgb(0, 0, 0)">物質的な豊かさから、生き方の豊かさへ。</h2>
        </div>
      </div>
    </section>

    <!-- SUB NAV -->
    <nav class="border-b border-black/10 bg-white">
      <div class="container-val flex flex-wrap gap-x-7 gap-y-2 py-6 text-[12px] text-val-gray">
        <a v-for="[label, href] in subNav" :key="label" :href="href" class="transition-colors hover:text-val-green">{{ label }}</a>
      </div>
    </nav>

    <!-- SUSTAINABILITY NEWS -->
    <section id="sustainabilityNews" class="bg-white pt-[90px]">
      <div class="container-val">
        <div class="flex items-end justify-between">
          <h2 class="text-[32px] font-bold leading-[32px] text-val-black"><SplitReveal text="Sustainability News" /></h2>
          <ArrowLink label="View More" />
        </div>
        <div class="mt-10 flex gap-6 overflow-x-auto pb-4">
          <a v-for="n in news" :key="n.title" :href="n.url" target="_blank" rel="noopener" data-sus-news class="group block w-[364px] shrink-0">
            <div class="reveal-img aspect-[364/243] w-full overflow-hidden bg-[#eee]" v-reveal>
              <img :src="asset(n.img)" :alt="n.title" class="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
            </div>
            <time class="mt-4 block text-[12px] text-val-gray tabular-nums">{{ n.date }}</time>
            <h2 class="mt-2 text-[14px] font-bold leading-[18px] text-val-black transition-colors group-hover:text-val-green">{{ n.title }}</h2>
          </a>
        </div>
      </div>
    </section>

    <!-- SUSTAINABILITY AT VALUENCE（本家: 段違い2枚重ね写真 → 見出し・本文） -->
    <section class="bg-white pt-[160px]">
      <div class="container-val">
        <SusOverlapPair :aspect="OVERLAP.intro.aspect" :back="OVERLAP.intro.back" :front="OVERLAP.intro.front" />
        <div class="mt-12">
          <h3 class="text-[40px] font-bold leading-[40px] text-val-black"><SplitReveal text="Sustainability at Valuence" /></h3>
          <h2 class="mt-3 text-[18px] font-medium leading-[1.57] text-val-black">バリュエンスのサステナビリティ​</h2>
          <p class="mt-6 max-w-[820px] leading-[2] text-val-muted">
            「リユース」は循環型社会における主要な取り組みの一つであり、当社の中核をなすリユース事業をグローバルに展開していくことが、持続可能な社会の実現につながると考えています。さらにESG課題に積極的に取り組み、すべてのステークホルダーが本当に必要なものを絞り込むことで、当社のミッションである「大切なことにフォーカスして生きる人を増やす」ことができる世界の実現を目指していきます。
          </p>
        </div>
      </div>
    </section>

    <!-- MESSAGE（本家=テキストのみ・画像なし） -->
    <section id="message" class="bg-white pt-[120px]">
      <div class="container-val max-w-[820px]">
        <h3 class="text-[40px] font-bold leading-[40px] text-val-black"><SplitReveal text="Message" /></h3>
        <p class="mt-8 leading-[2] text-val-muted">
          私たちは、誰かの不要なモノを、誰かの必要なモノへとつないでいく、リユースをコア事業に、さまざまな社会課題の解決に挑んでいます。物質的な豊かさだけではなく、人間一人ひとりの生き方の豊かさを追求する、「大切なことにフォーカスして生きる」こと。そして、人と地球がともに豊かに、幸せになりつづける、循環型の事業活動をデザインすることが、これからの世界の幸せに繋がると考えています。
        </p>
        <p class="mt-10 text-[12px] leading-[1.8] text-val-gray">バリュエンスホールディングス株式会社<br />代表取締役</p>
        <p class="mt-1 text-[20px] font-bold text-val-black">嵜本 晋輔</p>
      </div>
    </section>

    <!-- KEY THEMES AND OUR AIM TO BE -->
    <section id="keyThemes" class="bg-white pt-[200px]">
      <div class="container-val">
        <h3 class="text-[32px] font-bold leading-[32px] text-val-black"><SplitReveal text="Key Themes and Our Aim to be" /></h3>
        <h2 class="mt-3 text-[14px] font-medium leading-[22px] text-val-black">重点テーマとめざす姿</h2>
        <p class="mt-8 leading-[2] text-val-muted">
          バリュエンスグループは、2030年の目指す姿「Circular Design Company」の実現に向け、新中期経営計画「To the Next Stage : For 2030 Revival Vision」を策定しました。また、本計画の策定にあたりマテリアリティを見直し、新たにバリュエンスグループが取り組むべき4つの重点テーマと指標・目標を設定しました。
        </p>

        <!-- ピラミッド: Purpose →(縦線+矢印)→ Mission →(縦線+矢印)→ 図（本家どおり kt-line + kt-arrow） -->
        <div class="mx-auto mt-16 flex max-w-[640px] flex-col items-center text-center">
          <div class="w-full rounded-[200px] border border-val-green/40 px-8 py-6">
            <p class="text-[13px] font-medium text-val-green">Purpose</p>
            <p class="mt-1 text-[20px] font-bold text-val-black">「Circular Design for the Earth and Us」の実現</p>
          </div>
          <img :src="asset('kt-line_01.svg')" alt="" class="h-[67px] w-[14px]" />
          <img :src="asset('kt-arrow_01.svg')" alt="" class="-mt-1 h-[57px] w-[57px]" />
          <div class="mt-2 w-full rounded-[200px] border border-val-green/40 px-8 py-6">
            <p class="text-[13px] font-medium text-val-green">Mission</p>
            <p class="mt-1 text-[20px] font-bold text-val-black">「大切なことにフォーカスする人を増やす」の達成</p>
          </div>
          <img :src="asset('kt-line_01.svg')" alt="" class="h-[67px] w-[14px]" />
          <img :src="asset('kt-arrow_01.svg')" alt="" class="-mt-1 h-[57px] w-[57px]" />
          <img :src="asset('kt-img_01.png')" alt="" class="mt-2 w-full max-w-[559px]" />
        </div>

        <!-- 4テーマ詳細 -->
        <div class="mt-16 space-y-12">
          <div v-for="t in themes" :key="t.no" class="border-t border-black/10 pt-8">
            <p class="text-[13px] font-medium text-val-green">{{ t.no }}</p>
            <h3 class="mt-1 text-[18px] font-medium leading-snug text-val-black">{{ t.title }}</h3>
            <p class="mt-4 leading-[2] text-val-muted">{{ t.body }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- MATERIALITY AND ITS PROCESS OF IDENTIFICATION -->
    <section id="materialityProcess" class="bg-white pt-[200px]">
      <div class="container-val">
        <!-- 本家: 段違い2枚重ね正方形写真（img_30 手前 + img_31 奥） → 全幅・左寄せ見出し -->
        <SusOverlapPair :aspect="OVERLAP.materiality.aspect" :back="OVERLAP.materiality.back" :front="OVERLAP.materiality.front" />
        <div class="mt-8">
          <h3 class="text-[32px] font-bold leading-[32px] text-val-black"><SplitReveal text="Materiality and its Process of Identification" /></h3>
          <h2 class="mt-3 text-[14px] font-medium leading-[22px] text-val-black">マテリアリティ特定のプロセス</h2>
        </div>

        <div class="mt-12 space-y-8">
          <div v-for="s in steps" :key="s.no" class="border-l-2 border-val-green pl-6">
            <p class="text-[12px] font-bold tracking-wider text-val-green">{{ s.no }}</p>
            <h3 class="mt-1 text-[18px] font-medium leading-[18px] text-val-black">{{ s.title }}</h3>
            <p class="mt-3 leading-[1.9] text-val-muted">{{ s.body }}</p>
          </div>
        </div>

        <!-- マテリアリティ・マトリックス図（17項目を2軸にプロット） -->
        <div class="mt-16 w-full overflow-x-auto">
          <div class="min-w-[820px]">
            <div class="flex">
              <!-- Y軸タイトル -->
              <div class="flex w-7 items-center justify-center">
                <span class="whitespace-nowrap text-[12px] font-bold tracking-wider text-val-black [writing-mode:vertical-rl]">地球・社会への影響度</span>
              </div>
              <div class="flex-1">
                <!-- 3×3 グリッド（行: 重大/大/中、各行に Y目盛 + 3セル） -->
                <div class="grid grid-cols-[2.5rem_1fr_1fr_1fr]">
                  <template v-for="(ry, r) in ['重大', '大', '中']" :key="ry">
                    <div class="flex items-center justify-end pr-3 text-[12px] font-bold text-val-black">{{ ry }}</div>
                    <div v-for="c in 3" :key="c" class="min-h-[150px] border border-black/10 p-3">
                      <ul class="space-y-2">
                        <li v-for="m in mmCell(r, c - 1)" :key="m.no" data-mm-item class="flex items-start gap-1.5 text-[11px] leading-tight text-val-black">
                          <span class="shrink-0 tabular-nums">{{ m.no }}.</span>
                          <span class="shrink-0" :style="{ color: MM_THEME[m.th].color }">{{ MM_THEME[m.th].glyph }}</span>
                          <span>{{ m.label }}</span>
                        </li>
                      </ul>
                    </div>
                  </template>
                </div>
                <!-- X目盛 -->
                <div class="grid grid-cols-[2.5rem_1fr_1fr_1fr] text-center text-[12px] font-bold text-val-black">
                  <div></div>
                  <div class="pt-2">中</div>
                  <div class="pt-2">大</div>
                  <div class="pt-2">重大</div>
                </div>
                <!-- X軸タイトル -->
                <div class="mt-1 grid grid-cols-[2.5rem_1fr]">
                  <div></div>
                  <div class="text-center text-[12px] font-bold tracking-wider text-val-black">事業への影響度</div>
                </div>
              </div>
            </div>
            <!-- 凡例 -->
            <div class="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-[11px] text-val-black">
              <span class="font-bold">重点テーマ：</span>
              <span v-for="l in MM_LEGEND" :key="l.th" class="flex items-center gap-1.5">
                <span :style="{ color: MM_THEME[l.th].color }">{{ MM_THEME[l.th].glyph }}</span>{{ l.label }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- INDICATORS, TARGETS AND THEIR PROGRESS -->
    <section id="indicators" class="bg-white pt-[200px]">
      <div class="container-val">
        <h3 class="text-[32px] font-bold leading-[32px] text-val-black"><SplitReveal text="Indicators, targets and their progress" /></h3>
        <h2 class="mt-3 text-[14px] font-medium leading-[22px] text-val-black">指標と目標と進捗状況</h2>
        <p class="mt-8 leading-[2] text-val-muted">
          各マテリアリティに対して、評価指標および一部の数値目標を設定しました。数値目標は、新中期経営計画「To the Next Stage : For 2030 Revival Vision」実行年である2027年と、「Circular Design Company」の実現年である2030年をターゲットにしています。各重点テーマの分科会責任者の管理のもと、関連部門は設定された指標と目標に基づいて活動計画を策定し、ESG施策を実行・推進します。各目標の進捗や達成状況については、ESG推進委員会で毎月確認し、取締役会に報告することで、PDCAサイクルを着実に回しています。
        </p>

        <!-- 指標データテーブル（横スクロール / pinch-zoom 相当）。重点テーマ・マテリアリティは rowspan 結合 -->
        <div class="mt-12 w-full overflow-x-auto">
          <table class="w-full min-w-[1100px] border-collapse text-left text-[12px] leading-[1.6] text-val-black">
            <thead>
              <tr class="bg-[#f1f8f3] text-[11px] font-bold">
                <th class="border border-black/10 p-3 align-middle">重点テーマ</th>
                <th class="border border-black/10 p-3 align-middle">マテリアリティ</th>
                <th class="border border-black/10 p-3 align-middle">指標</th>
                <th class="border border-black/10 p-3 align-middle">中期目標<br />（FY27）</th>
                <th class="border border-black/10 p-3 align-middle">目標<br />（FY30）</th>
                <th class="border border-black/10 p-3 align-middle">FY24実績</th>
                <th class="border border-black/10 p-3 align-middle">FY25実績</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(r, idx) in indicatorRows" :key="idx" class="align-top">
                <th v-if="r.themeRowspan" :rowspan="r.themeRowspan" scope="rowgroup" class="border border-black/10 bg-[#fafcfb] p-3 text-left align-top text-[12px] font-bold">{{ r.theme }}</th>
                <th v-if="r.matRowspan" :rowspan="r.matRowspan" scope="rowgroup" class="border border-black/10 p-3 text-left align-top text-[12px] font-medium">{{ r.materiality }}</th>
                <td class="border border-black/10 p-3">{{ r.indicator }}</td>
                <td class="border border-black/10 p-3 text-center">{{ r.fy27 }}</td>
                <td class="border border-black/10 p-3 text-center">{{ r.fy30 }}</td>
                <td class="border border-black/10 p-3">{{ r.fy24 }}</td>
                <td class="border border-black/10 p-3">{{ r.fy25 }}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p class="mt-4 text-[11px] leading-[1.8] text-val-gray">
          ※1 Resale Impact（GHG排出削減貢献量） ※2 買取顧客リピーター比率 ※3 女性管理職比率 ※4 男女間賃金格差 ※5 プラスチック梱包材におけるリサイクル素材使用比率 ※6 水使用量・排水量把握状況
        </p>
      </div>
    </section>

    <!-- FY25 PROGRESS AND INITIATIVES -->
    <section class="bg-white pt-[160px]">
      <div class="container-val">
        <h1 class="text-[32px] font-bold leading-[32px] text-val-black"><SplitReveal text="FY25 Progress and Initiatives" /></h1>
        <h2 class="mt-3 text-[14px] font-medium leading-[22px] text-val-black">FY25進捗状況と取り組み</h2>

        <div class="mt-12">
          <h2 class="text-[22px] font-bold leading-[1.2] text-val-black">⼈⽣の選択肢が広がる価値提供</h2>
          <div class="mt-8 border-t border-black/10 pt-8">
            <h3 class="text-[18px] font-medium leading-[18px] text-val-black">1. 持続可能な消費の促進</h3>
            <p class="mt-4 leading-[2] text-val-muted">
              リユース事業に加え、リペアサービスにおいてもUX/UIの改善や査定スタッフの育成に取り組み、約4万5千件の利用を実現しました。リユースによる環境フットプリント削減貢献量を可視化した「Resale Impact」では算定方法を見直し、7,486t-CO₂eの削減貢献量を算出しました。新規出店した店舗ではすべて環境に配慮した素材を採用し、役目を終えたスポーツユニフォームやイベント資材をファッションプロダクトへとアップサイクルする取り組みは、環境省より評価されています。
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- VALUE CREATION STORY（本家: vcs-arrow リング画像 + 五角頂点に大イラスト） -->
    <section id="vcs" class="bg-white pt-[200px]">
      <div class="container-val">
        <div class="relative mx-auto aspect-[1140/1103] w-full max-w-[1140px]">
          <!-- 矢印リング: vcs-arrow.webp(1セグメント)を5枚、回転+スケール違いで重ねて循環リング化 -->
          <img
            v-for="(a, i) in VCS_ARROWS"
            :key="i"
            data-vcs-arrow
            :src="asset('vcs-arrow.webp')"
            alt=""
            aria-hidden="true"
            class="pointer-events-none absolute left-1/2 top-1/2"
            :style="{ width: a.w, transform: `translate(-50%, -50%) rotate(${a.rot}deg)` }"
          />

          <!-- 中心タイトル -->
          <div class="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 text-center">
            <p class="text-[24px] font-bold leading-tight text-val-black md:text-[28px]">Value<br />Creation Story</p>
            <h2 class="mt-2 text-[16px] font-medium text-val-black md:text-[18px]">価値創造ストーリー</h2>
          </div>

          <!-- 5イラスト（実測五角頂点・center 配置） -->
          <div
            v-for="v in VCS_ILLUST"
            :key="v.no"
            class="absolute z-10 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center text-center"
            :style="{ left: v.cx, top: v.cy, width: v.w }"
          >
            <img :src="asset(v.illust)" :alt="v.label" loading="lazy" class="w-full object-contain" />
            <span class="mt-1 flex h-7 w-7 items-center justify-center rounded-full bg-val-green text-[12px] font-bold text-white">{{ v.no }}</span>
            <span class="mt-1 max-w-[160px] text-[13px] font-medium leading-tight text-val-green">{{ v.label }}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- STAKEHOLDER ENGAGEMENT -->
    <section id="stakeholderEngagement" class="bg-white pt-[200px]">
      <div class="container-val">
        <h1 class="text-[32px] font-bold leading-[32px] text-val-black"><SplitReveal text="Stakeholder engagement" /></h1>
        <h2 class="mt-3 text-[14px] font-medium leading-[22px] text-val-black">ステークホルダーエンゲージメント</h2>
        <p class="mt-8 max-w-4xl leading-[2] text-val-muted">
          バリュエンスグループは、一人ひとりの人生の選択肢が広がる価値を創出し、物質的価値の循環とともに心の豊かさが波及していく社会の実現を目指しています。しかし、これは私たちだけで実現できるものではありません。自社の利益を追求するだけでなく、多様なステークホルダーの皆さまと協働することではじめて実現できるものだと認識しています。こうした考えのもと、皆様の声を事業活動に反映させる体制を整え、各ステークホルダーの皆さまに対し、誠実さと透明性のあるエンゲージメントを実施してまいります。
        </p>

        <!-- ステークホルダー関係図（本家 stakeholder-engagement_01: Valuence 中心のハブ＆スポーク） -->
        <div class="reveal-img mt-12 flex justify-center" v-reveal>
          <img :src="asset('stakeholder-engagement_01.webp')" alt="ステークホルダーエンゲージメント関係図" loading="lazy" class="w-full max-w-[766px]" />
        </div>

        <!-- ステークホルダー・エンゲージメント表（8ステークホルダー） -->
        <div class="mt-10 w-full overflow-x-auto">
          <table class="w-full min-w-[820px] border-collapse text-left text-[12px] leading-[1.8] text-val-black">
            <thead>
              <tr class="bg-[#f1f8f3] text-[11px] font-bold">
                <th class="border border-black/10 p-3 align-middle md:w-[18%]">ステークホルダー</th>
                <th class="border border-black/10 p-3 align-middle md:w-[41%]">提供価値</th>
                <th class="border border-black/10 p-3 align-middle md:w-[41%]">主な対話方法</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="s in STAKEHOLDER_ROWS" :key="s.stakeholder" class="align-top">
                <th scope="row" class="border border-black/10 bg-[#fafcfb] p-3 text-left align-top text-[12px] font-bold">{{ s.stakeholder }}</th>
                <td class="border border-black/10 p-3">{{ s.value }}</td>
                <td class="border border-black/10 p-3">{{ s.dialogue }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <!-- COLLABORATION NETWORKS AND EXTERNAL EVALUATIONS -->
    <section class="bg-white pt-[200px]">
      <div class="container-val">
        <h1 class="text-[32px] font-bold leading-[32px] text-val-black"><SplitReveal text="Collaboration Networks and External Evaluations" /></h1>
        <h2 class="mt-3 text-[14px] font-medium leading-[22px] text-val-black">コラボレーションネットワークと外部評価</h2>
        <p class="mt-8 max-w-4xl leading-[2] text-val-muted">
          気候変動や生物多様性といった喫緊の課題において、その解決には企業単体だけではなく産業界や自治体、団体等との連携が不可欠です。関連イニシアチブへの加盟を通じて他企業や団体との協働を推進するとともに、外部評価機関からの客観的な評価とフィードバックを企業活動に反映し、社会価値と企業価値の最大化に努めてまいります。
        </p>

        <h3 class="mt-12 text-[18px] font-medium leading-[18px] text-val-black">イニシアチブ</h3>
        <div class="mt-6 flex flex-wrap gap-6">
          <a v-for="i in initiatives" :key="i.name" :href="i.href" target="_blank" rel="noopener" data-sus-initiative class="group block w-[calc(50%-12px)] max-w-[219px] text-center sm:w-[219px]">
            <div class="reveal-img aspect-[219/250] w-full overflow-hidden bg-[#f7f7f5] transition-opacity group-hover:opacity-80" v-reveal>
              <img :src="asset(i.img)" :alt="i.name" class="h-full w-full object-contain" />
            </div>
            <h2 class="mt-2 text-[10px] leading-[12px] text-val-black transition-colors group-hover:text-val-green">{{ i.name }}</h2>
          </a>
        </div>

        <h3 class="mt-12 text-[18px] font-medium leading-[18px] text-val-black">外部評価</h3>
        <div class="mt-6 flex flex-wrap gap-6">
          <div v-for="e in evaluations" :key="e.name" class="w-[calc(50%-12px)] max-w-[219px] text-center sm:w-[219px]">
            <div class="reveal-img aspect-[219/250] w-full overflow-hidden bg-[#f7f7f5]" v-reveal>
              <img :src="asset(e.img)" :alt="e.name" class="h-full w-full object-contain" />
            </div>
            <h2 class="mt-2 text-[10px] leading-[12px] text-val-black">{{ e.name }}</h2>
          </div>
        </div>
      </div>
    </section>

    <!-- E / S / G FULL-WIDTH BANNERS -->
    <section class="bg-white pt-[140px]">
      <div v-for="(g, i) in esg" :key="g.en" class="relative h-[675px] w-full overflow-hidden" :class="i < 2 ? 'mb-2' : 'mb-[140px]'">
        <img :src="asset(g.kv)" alt="" class="absolute inset-0 h-full w-full object-cover" />
        <div class="container-bleed relative z-10 flex h-full items-center justify-end">
          <div class="max-w-[400px] bg-white p-9">
            <h2 class="text-[30px] font-bold leading-none text-val-black">{{ g.en }}</h2>
            <p class="mt-5 text-[13px] leading-[1.9] text-val-muted">{{ g.body }}</p>
            <ArrowLink label="View More" class="mt-6" />
          </div>
        </div>
      </div>
    </section>

    <!-- BASIC POLICY -->
    <section id="basicPolicy" class="bg-white pb-[240px] pt-[180px]">
      <div class="container-val">
        <h3 class="text-[32px] font-bold leading-[32px] text-val-black"><SplitReveal text="Basic Policy" /></h3>
        <h2 class="mt-3 text-[14px] font-medium leading-[22px] text-val-black">基本方針</h2>
        <div class="mt-12 grid gap-8 md:grid-cols-3">
          <div v-for="p in policies" :key="p.en" class="flex flex-col items-center text-center">
            <div
              class="flex aspect-square w-full max-w-[280px] flex-col items-center justify-center rounded-full bg-cover bg-center px-6 text-white"
              :style="{ backgroundImage: `url(${asset('bg_09.png')})` }"
            >
              <h2 v-if="p.en === 'Environment'" class="text-[12px] leading-[12px]">環境</h2>
              <h2 v-else-if="p.en === 'Social'" class="text-[12px] leading-[12px]">社会</h2>
              <h2 v-else class="text-[12px] leading-[12px]">ガバナンス</h2>
              <p class="mt-2 text-[20px] font-bold">{{ p.en }}</p>
              <ul class="mt-4 space-y-1.5">
                <li v-for="it in p.items" :key="it">
                  <a href="#" class="text-[12px] text-white/90 transition-opacity hover:opacity-80">{{ it }}</a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- PROMOTION SYSTEM -->
    <section id="promotionSystem" class="bg-white pb-[224px]">
      <div class="container-val grid items-start gap-12 lg:grid-cols-2">
        <div>
          <h3 class="text-[32px] font-bold leading-[32px] text-val-black"><SplitReveal text="Promotion System" /></h3>
          <h2 class="mt-3 text-[14px] font-medium leading-[22px] text-val-black">推進体制</h2>
          <p class="mt-8 leading-[2] text-val-muted">
            サステナビリティへの取り組みはバリュエンスグループにとって重要な経営課題であると考え、取締役会の監督のもと、さまざまな施策を推進しています。取締役会の支援機関としてESG推進委員会を設置し、ESGに関する方針や活動計画、施策等の審議・管理を行います。ESG推進委員会は、委員長であるESG推進担当取締役が指名する委員で構成されています。また、4つの重点テーマごとに分科会を設置して、ESG推進委員を責任者として選任しています。各責任者のもと、関連部門と連携し、バリュエンスグループ全体のESG施策を実行・推進しています。サステナビリティに関するリスクについては、全社のコンプライアンス及びリスク情報の収集と分析を行い、リスクを網羅的・包括的に管理するリスクマネジメント委員会とESG推進委員会が連携して管理を行っています。
          </p>
        </div>
        <div class="reveal-img mt-8 w-full overflow-hidden" v-reveal>
          <img :src="asset('img_34-202511.png')" alt="推進体制図" class="w-full max-w-[562px]" />
        </div>
      </div>
    </section>

    <!-- COEXISTENCE AND CO-PROSPERITY WITH COMMUNITIES -->
    <section id="corporatePhilanthropy" class="bg-white pb-[200px]">
      <div class="container-val">
        <h3 class="text-[32px] font-bold leading-[32px] text-val-black"><SplitReveal text="Coexistence and co-prosperity with communities" /></h3>
        <h2 class="mt-3 text-[14px] font-medium leading-[22px] text-val-black">コミュニティとの共存共栄</h2>
        <p class="mt-8 leading-[2] text-val-muted">
          バリュエンスグループは、社会貢献活動を通じた社会課題の解決にも取り組んでいます。また、活動の推進にあたっては、従業員の参加を積極的に支援しています。
        </p>
        <a href="#" class="mt-4 inline-block text-[14px] text-val-muted underline transition-colors hover:text-val-green">社会貢献活動方針</a>

        <div class="mt-12 grid gap-x-6 gap-y-12 md:grid-cols-3">
          <div v-for="c in community" :key="c.title">
            <div class="reveal-img aspect-[389/292] w-full overflow-hidden bg-[#eee]" v-reveal>
              <img :src="asset(c.img)" :alt="c.title" class="h-full w-full object-cover" />
            </div>
            <h2 class="mt-4 text-[18px] font-medium leading-[26px] text-val-black">{{ c.title }}</h2>
            <p class="mt-3 text-[13px] leading-[1.9] text-val-muted">{{ c.body }}</p>
            <a v-if="c.link" href="#" class="mt-3 inline-block text-[13px] text-val-muted underline transition-colors hover:text-val-green">{{ c.link }}</a>
          </div>
        </div>
      </div>
    </section>

    <!-- ESG DATA -->
    <section id="esgData" class="esgDataSec bg-white pb-[150px] pt-[120px]">
      <div class="container-val">
        <!-- 本家: 見出し直前に段違い2枚重ね写真（img_62 手前 + img_61 奥） -->
        <SusOverlapPair class="mb-[100px]" :aspect="OVERLAP.esgTop.aspect" :back="OVERLAP.esgTop.back" :front="OVERLAP.esgTop.front" />
        <h2 class="text-[32px] font-bold leading-none text-val-black"><SplitReveal text="ESG Data" /></h2>
        <p class="mt-6 leading-[2] text-val-muted">
          バリュエンスグループの事業活動における主な<br class="hidden md:block" />ESG（環境・社会・ガバナンス）データを一覧で開示しています。
        </p>
        <div class="mt-10">
          <a href="#" class="inline-flex h-[52px] w-[240px] items-center justify-center rounded-full border border-black/30 text-[14px] text-val-black transition-colors hover:border-val-green hover:text-val-green">View More</a>
        </div>
      </div>
    </section>
  </div>
</template>
