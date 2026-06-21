> Playwright 実測(本家 main.css 全体システム + 全9ページ) vs クローンコードの並列 diff(11エージェント, 2026-06-18)。マスター実測値は docs/interaction-animation-spec.md、ページ別実測は page-*.json。

# インタラクション/アニメーション/スペーシング実装レポート（Valuence Clone）

## サマリー

文字単位のヒーロー見出し演出（txEffect_01）は再現度が高く、duration 0.8s・stagger 0.04s/char・キーフレーム（opacity 0→1 / top -0.2em→0）が全ページで実測一致しており、prefers-reduced-motion 対応も全面的に効いている。一方で**サイト全体の屋台骨である `.way` スクロールリベール系が実測と乖離**しており、クローンは `translateY(10px)` の控えめな上昇ではなく `translateY(40px)` または `scale(1.07)` のズームに置き換わっているうえ、News/IR/Sustainability/Recruit/Contact/Company の下層ページでは**リベールそのものが欠落**して要素が即時表示される。加えて**リンクhoverの translateX(3px)+opacity 0.8 の微動が全リンクで未実装**（色変化のみ）、**Contactフォームのfocus枠が実測グレー #999 ではなく緑**、**マップドットのhoverスケールが scale(3) ではなく 1.25**、**セクション縦リズム（u-mb76/152/168/172/188 等）が一律paddingに平準化**という横断的ギャップが残る。総じて「単発の見出し演出は良いが、スクロール・hover・spacingの体系が原本の体系と別物」という状態。

## 横断で効く共通実装

以下は1箇所直すと全ページに波及する最優先項目。実測値で示す。

1. **`.way` リベールの本来挙動への統一**
   - 実測: `opacity:0; transform:translateY(10px)` → `opacity:1; translateY(0)`、`transition: 1s cubic-bezier(0.645,0.045,0.355,1)`、is-active を **offset 70%（start ≈ 'top 70%'）** で付与。
   - clone現状: `useScrollReveal.fadeInUp` が `y:40 / duration:1 / ease:'power3.out' / start:'top 85%'`、`reveal-img` が `scale(1.07) / 0.8s`。
   - 直す値: y距離 **40px→10px**、scale演出は**廃止して translateY に**、ease **power3.out→cubic-bezier(0.645,0.045,0.355,1)**（S字、減速のみではない）、start **85%→70%**、reveal-img duration **0.8s→1s**。

2. **`txEffect_01` のイージング厳密化**
   - 実測: `cubic-bezier(0.445,0.05,0.55,0.95)`。clone は GSAP `sine.inOut`（≈ cubic-bezier(0.37,0,0.63,1)）で近似。
   - 直す値: GSAP CustomEase で `0.445,0.05,0.55,0.95` を厳密指定（duration 0.8s・stagger 0.04s は据え置き、一致済み）。

3. **リンク hover の microinteraction（全ナビ/全テキストリンク）**
   - 実測: `a:hover { opacity:0.8; transform:translateX(3px) }`、base `transition:0.3s`。ロゴは translateX(5px)、`a img:hover { opacity:0.7 }`。
   - clone現状: 色変化（hover:text-val-green）のみ、translateX/opacity なし。base `a{transition}` が main.css に未宣言。
   - 直す値: グローバルに `a{transition:0.3s}` + hover `opacity:.8; translateX(3px)`、ロゴ `translateX(5px)`、画像リンク `opacity:.7`。

4. **フォーム focus 枠**
   - 実測: input/textarea/select focus → `background:#fff; border:1px solid #999`（グレー）。
   - clone現状: `focus:border-val-green`（緑 #00883f）。
   - 直す値: focus枠を **緑→グレー #999** に。

5. **セクション縦リズム token 化**
   - 実測トークン: `u-mb76=76px / u-pt152=u-pb152=152px / u-mb168=168px / u-mb172=172px / u-mb188=188px / u-pb148=148px / u-pb164=164px / u-pb200=200px / u-pb272=272px / u-mb200=200px / u-mb140=140px / menuSection padT=90px・mt=100px / articleStyle_10 u-mb4=4px`。
   - clone現状: 多くが一律 `py-[60px] md:py-[84px]` または `py-[88/140px]` に平準化。**bottom-margin駆動の非対称リズムが top+bottom padding に潰れている**。
   - 直す値: 上記実測トークンを Tailwind spacing に登録し、各セクションの mb/pb を実測どおりに割り当て。

## 優先度トップ

| 順位 | セクション | 種別 | 項目 | 深刻度 | 実測値→clone対応 |
|---|---|---|---|---|---|
| 1 | global/home | reveal | `.way` 系の transform軸・距離・ease・start | high | translateY(10px)/1s/cubic-bezier(0.645,0.045,0.355,1)/offset70% → y40・power3.out・start85%（home全20 .wayが該当） |
| 2 | news/ir/sustainability/recruit/contact/company | reveal | 下層ページで `.way` リベール完全欠落 | high | way数: news4/ir7/sustainability33/recruit8/company17/contact1 が即時表示 → 未実装 |
| 3 | global | hover | ナビ/リンク hover の translateX(3px)+opacity0.8 | high | opacity:.8+translateX(3px), base 0.3s → 色変化のみ |
| 4 | contact | focus | input/textarea focus 枠色 | high | border 1px #999(グレー)+bg#fff → focus:border 緑#00883f |
| 5 | global/home/company | hover | マップドット hover スケール | high | scale(3) → hover:scale-125（1.25倍） |
| 6 | recruit/news/ir/sustainability | hover | カード画像 hover | high/med | a img:hover opacity:0.7 → group-hover:scale-105（捏造ズーム） |
| 7 | philosophy | reveal | philosophyProd では `.way` 無効のはずが reveal発火 | high | .way { transition:none } → v-reveal がズーム発火 |
| 8 | global/home | spacing | セクション縦リズム平準化 | high | u-mb76/152/168/172/188/148 → 一律 py-[60/84] |
| 9 | news/ir | hover | navStyle_02 underline-grow / View More 微動 | med | ::before width 0→100% + translateX(5px) → 色変化のみ |
| 10 | recruit | spacing | articleStyleカード間 margin | med | u-mb4=4px → mb-16/24（64–96px） |
| 11 | global/home | hover | バナーCTA hover（opacity0.9 + arrow translateX(10px)） | high | opacity:0.9 + arrow translateX(10px) → arrow-line scaleX(1.25)のみ |
| 12 | sustainability | animation | VCSリング回転速度 | med | vcsrotete_02 = 20s infinite → 90s/60s |
| 13 | global | hover | グローバルナビ link hover（header/footer/megamenu） | high/med | translateX(3px)+opacity0.8 → 色変化のみ |
| 14 | philosophy | animation | VDM球 vdm_sphere_01 breathing | med | 4s infinite (bottom0→80%, dotted→solid) → 静的div |

## セクション別

### global
- **reveal**: `.way` を translateY(10px)/1s/cubic-bezier(0.645,0.045,0.355,1)/start70% に（現 y40・power3.out・85%）。SplitReveal の `start` prop が defineProps未宣言で握り潰し → 受理して IO threshold/rootMargin に反映。
- **animation**: txEffect_01 ease を cubic-bezier(0.445,0.05,0.55,0.95) に厳密化（現 sine.inOut）。マップドット ripple を `.pin::before` + `::after` の二重リングに（現 単一 .pin-zoom）、hover時 `animation-play-state:paused; display:none`。
- **hover**: ナビ/フッター/メガメニュー子リンクに translateX(3px)+opacity0.8（現 色のみ）。ロゴ translateX(5px)+opacity0.8。画像リンク `a img:hover{opacity:0.7}`（main.css未宣言）。バナーCTA `opacity:0.9`+arrow `translateX(10px)`（現 scaleX(1.25)のみ）。マップドット `.pin:hover scale(3)`（現 1.25）。マップ info パネル `height:auto` 展開（現 即時tooltip）。
- **transition**: header 表示/非表示 `transform 0.3s`（現 0.5s ease-out）。`.pin` base `all 0.2s ease`（現 transform限定 200ms）。
- **focus**: `a:focus{outline:none}` 宣言（現 UAデフォルト依存）。
- **spacing**: home各セクションを u-mb76/152/168/172/188/148 の非対称リズムへ（現 一律 py-[60/84]）。

### home
- **reveal**: 上記 `.way`（20要素）。reveal trigger を offset70% に（現 start85% / IO threshold0.15）。
- **animation**: txEffect ease 厳密化。pinZoom opacity start **1**（現 0.8）かつ二重リング化。
- **hover**: Business タブ/View More に translateX(3px)+opacity0.8。カード画像は `opacity:0.7` dim（現 scale-105 ズーム捏造）。Hero Contact pill は白fill反転ではなく opacity/translate系に寄せる（要検討、低）。ArrowLink は arrow translateX(5–10px)（現 line scaleX1.25）。
- **transition**: Hero bgImg crossfade を `0.9s cubic-bezier(0.645,0.045,0.355,1)`（現 1.2s power2.inOut）。
- **spacing**: 下層セクション間 168–188px ギャップ復元（現 欠落）。Company 152px と Business内 76px は一致済み。

### company
- **reveal**: ページ全 `.way`（17要素）が未実装 → 全セクションに導入。History 各行（historyItem history-way、12項目）の段階リベール追加。マップドット入場 ease `back.out(2)`/0.4s → `.scaleWay` 相当 1s cubic-bezier(0.645,0.045,0.355,1)（bounce廃止）。
- **hover**: マップドット scale(3)（現 1.25）、hover時 pulse一時停止、info `height:auto`。CEO/役員/グループ写真 `a img:hover opacity:0.7`。Numbers View More に translateX(3px)。
- **animation**: txEffect ease 厳密化。ripple 二重化。
- **spacing**: 一律 py-[140px] → u-mb152(152px)/u-pb164(164px)/history padB70px/menuSection padT90px・mt100px の非対称へ。

### philosophy
- **reveal**: wrapper が `philosophyProd` のため `.way{transition:none}`（リベール無効）が原本 → pillar/valueMind 画像の v-reveal ズーム発火を**停止**。txEffect ease 厳密化。
- **hover**: ヒーロー内ナビ navStyle_01 を opacity0.8+translateX(3px)（現 hover:opacity-60）。ArrowLink arrow translateX。画像リンク（背景div主体のため影響低）。
- **animation**: VDM球 `vdm_sphere_01` 4s infinite（bottom0→80%、dotted→solid、多段opacity）実装（現 静的div）。
- **active**: rellaxImgWrap の Rellax パララックス（js-rellax×4）と `.item:active` で caption→hoverSec の opacity swap（現 静的キャプション）。
- **spacing**: state セクションは padT/padB **60px 一律**が原本（現 py-[120/180px]）。section間は u-mb300/200/112 の margin scale（現 space-y-[100/160px]）。pillar item mt は 121.875/37.5/18.75px の段差（現 均等）。sec block mb 41.25/33.75px。

### business
- **reveal**: `.way`（17要素）を translateY(10px)/**1s**（現 scale(1.07)/0.8s）。trigger offset70%（現 IO0.15 + 3000msブランケットフォールバックは廃止）。
- **animation**: txEffect_01（8箇所）ease 厳密化。
- **hover**: カテゴリナビ navStyle_01 translateX(3px)+opacity0.8（現 色のみ）。ブランドロゴ/バンド画像 `a img:hover opacity:0.7`。BusinessSection の group-hover:scale-105 は原本に無い捏造 → 撤去検討。View More underline は base 0.3s + translateX(3px)。
- **spacing**: バンド間 80px（u-mb80）は一致済み。

### news
- **reveal**: ページ全 `.way`（4要素、secStyle_03 行）未実装 → 導入。ヒーロー `News` 見出しが静的h1 → txEffect_01（0.8s cubic-bezier(0.445,0.05,0.55,0.95)、stagger 0.04s）実装。
- **hover**: サイドバー/View More/カードリンク translateX(3px)+opacity0.8（現 色のみ）。View More に navStyle_02 underline-grow（`::before width 0→100%` + translateX5px + opacity0.8）。カードサムネ `a img:hover opacity:0.7`（現 scale-105）。
- **transition**: アーカイブレールに DragScrollbar（1px #595757 track + #3ca96c thumb、幅 clientWidth/scrollWidth、`.swiper-wrapper transform 1s ease`）を適用（現 native scrollbar）。
- **spacing**: u-mb40(行間40px)/u-mb72(72px)/menuSection padT90px・mt100px（現 space-y-16/mb-12 の 64/48px）。

### ir
- **reveal**: ページ全 `.way`（7要素、topIrNews way u-mb176 等）未実装 → 導入。txEffect ease 厳密化。
- **hover**: 4大画像カードは banner型 `opacity:0.9` + arrow translateX(10px)（現 scale-105 + overlay暗転、arrow不動）。`a img:hover opacity:0.7`。サイドバー/View More/CTA pill に translateX(3px)+opacity0.8。
- **transition**: カード scale-105 zoom(700ms) はカタログ外の捏造 → 撤去/見直し。
- **spacing**: 主要IRブロック間 u-mb176(176px)・menuSection padT90px（現 space-y-6=24px に潰れ）。

### sustainability
- **reveal**: `.way`（**33要素**）が画像wrapのみ適用で、段落/見出し/theme/step/policy円が即時表示 → テキストブロックにも translateY(10px)/1s リベール展開。reveal-img の scale(1.07)/0.8s → translateY/1s。txEffect ease 厳密化。
- **animation**: VCSリング回転 vcsrotete_02 = **20s** infinite（現 90s/60s）。
- **hover**: サブナビ/inlineリンク navStyle_01 translateX(3px)+opacity0.8（現 色のみ）。Newsカード画像 `opacity:0.7`（現 scale-105）。ArrowLink arrow translateX。
- **spacing**: bottom駆動へ統一 — u-pb200/u-pb272/u-mb200/u-mb140（現 pt-[200/180/160/120px] の top駆動）。menuSection padT90px・ESG u-mb8/u-mb140 は一致済み。

### recruit
- **reveal**: ページ全 `.way`（8要素：articleStyle_10×4 / recordsSecNew / companySphereBnr）未実装 → 導入。txEffect ease 厳密化、trigger offset70%。
- **animation**: Records 装飾ボールの `recordZoom`（scale(0)→scale(1)）入場（現 静的）。
- **hover**: カテゴリカード画像 `a img:hover opacity:0.7`（現 scale-105/1200ms 捏造）。ArrowLink arrow translateX(5–10px)+opacity0.9（現 scaleX1.25）。companySphereBnr の sphereBtn hover（`.sphere filter:blur(0)` + arrow translateX5px）未実装。
- **spacing**: articleStyle_10 カード間 **u-mb4=4px**（現 mb-16/24=64–96px）。companySphereBnr padT0/padB80（現 py-120 対称）。menuSection padT90px・mt100px。

### contact
- **focus**: input/textarea focus → `border 1px #999`(グレー)+`bg#fff`（現 緑 focus:border-val-green）。select(inputStyle_02) focus → `outline:0; border 1px #999`。
- **reveal**: フォームセクション `.way`（1要素）未実装 → translateY(10px)/1s リベール。txEffect ease 厳密化。
- **hover**: consent label `:hover{opacity:0.9}` + ラベルspan underline（現 hover無し）。privacy link に base 0.3s + opacity0.8/translateX(3px)。submit/confirm hover opacity を **0.9**・transition **0.3s** に（現 0.7/0.8・150ms）。
- **spacing**: フォームセクションは 150px+ レンジ（u-pt152/pb152相当）が原本想定 → py-[60/96] は窮屈（要live確認）。

## 実装メモ

共通修正の着地先（ファイル/コンポーザブル）:

- **`src/composables/useScrollReveal.ts`**（24-37行）: `fadeInUp`/`staggerIn` の `y` 既定値 40→**10**、`ease:'power3.out'`→**`'cubic-bezier(0.645,0.045,0.355,1)'`**（GSAP は `CustomEase.create()` 経由）、`start:'top 85%'`→**`'top 70%'`**。reveal-img と挙動を一本化。
- **`src/directives/reveal.ts`**（14,19-29行）: `.reveal-img` の scale演出を**translateYへ**、IO threshold 0.15 を offset70%相当（`rootMargin:'0px 0px -30% 0px'`）に。**3000msブランケットフォールバックを削除**（強制表示が原本に無い）。**News/IR/Sustainability(text)/Recruit/Company/Contact の各ページ/セクションに `v-reveal` または useScrollReveal を新規付与**（最大ボリュームのギャップ）。
- **`src/assets/styles/main.css`**（51-63行 reveal-img / 66-78行 pinZoom）: reveal-img を `translateY(10px)→0, 1s cubic-bezier(0.645,0.045,0.355,1)`、scale廃止。pinZoom を `.pin::before` + `.pin::after` 二重リング化、opacity start **1**、hover時 `animation-play-state:paused; display:none`。**グローバル `a{transition:0.3s}`、`a:hover{opacity:.8; transform:translateX(3px)}`、`a img:hover{opacity:.7}`、`a:focus{outline:none}` を新規追加**（最高レバレッジのhover一括解決）。
- **`src/components/ui/SplitReveal.vue`**（37行 / 11,60行）: GSAP ease を CustomEase で **`0.445,0.05,0.55,0.95`** に。`defineProps` に **`start` を追加**して IO の rootMargin に反映（現状 RecruitCTA/Company が渡す `start="top 80%"` が無効）。
- **`src/components/ui/ArrowLink.vue`**（13,20-22行）: hover演出を line `scaleX(1.25)` から **arrow `translateX(10px)`（バナー）/`translateX(5px)`（sphereBtn）+ コンテナ opacity 0.9** へ。
- **`tailwind.config` spacing tokens**: `mb76:76px / pt152・pb152:152px / mb168:168px / mb172:172px / mb188:188px / pb148:148px / pb164:164px / pb200:200px / pb272:272px / mb200:200px / mb140:140px / mb4:4px / menuPt:90px / menuMt:100px / mb40:40px / mb72:72px / mb80:80px` を登録し、各セクションの一律 py を**bottom-margin駆動の実測リズムに置換**。
- **`src/components/sections/GlobalActionSection.vue`**（59行）: hover `scale-125`→**`scale(3)`**、入場 ease `back.out(2)`→`.way`相当（bounce廃止）、info を `height:auto` 展開へ。
- **個別**: `src/pages/SustainabilityPage.vue`(266行) VCSリング 90s→**20s** / VDM球 `vdm_sphere_01` 4s実装(PhilosophyPage)、`ContactPage.vue`(53行) `inputCls` の `focus:border-val-green`→**`focus:border-[#999]`**、`NewsPage.vue` レールに **DragScrollbar.vue 適用**＋ヒーローh1を SplitReveal化、`PhilosophyPage.vue` の pillar/valueMind v-reveal を**停止**（philosophyProd は reveal無効が原本）。

honest note: 最大の工数は「下層6ページへの `.way` リベール新規付与（合計 way:70要素規模）」と「spacing token の全面置換」であり、main.css のグローバルhover/focus 4行追加が最小工数で最も広く効く。