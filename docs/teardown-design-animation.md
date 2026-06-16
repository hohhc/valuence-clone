# Valuence 本家 vs クローン デザイン/アニメーション比較レポート

> deep-research ワークフロー(76エージェント並列)による調査。本家=WebFetch＋`specs/*/spec.json`実測記録、クローン=ソースコード解析。本家側のアニメ主張は敵対的に3票検証(57件検証/20件フラグ)。

## 全体のデザインシステム — 本家 vs クローン

| 項目 | 本家 (valuence.inc) | クローン |
|---|---|---|
| 技術スタック | WordPress 6.7.1 (theme `valuence`) + jQuery 3.3.1 | Vue 3 + TypeScript + Vite + Tailwind CSS |
| フォント | Inter + Noto Sans JP (Google Fonts css2, 400/500/600, display=swap) | Inter + Noto Sans JP（`tailwind.config.ts` / main.css 両方） |
| テキスト色 | #231815 | val-black #231815 |
| セカンダリ色 | #595757 | val-gray #595757 |
| アクセント緑 | #00883f（リンク/プログレス）+ #3ca96c（数値・地図ドット） | val-green #00883f + val-green-num #3ca96c |
| 背景 | 純白 #ffffff | 純白 |
| ヒーロータイトル | ホーム 101.25px/700/lh81、ページH1 56.25px/700 | hero 101.25px プリセット（一部ページは44/56.25pxに縮小） |
| セクションタイトル | 69.12px/700（ページにより32px等も併用） | section-title 69.12px プリセット |
| コンテナ幅 | 約1140px、ガター約150px | maxWidth 1140px、`.container-val`/`.container-bleed` |
| Pillボタン | 14px / 185x45px / radius100px | `.btn-pill` radius100px |
| CSS配信 | 単一 `main.css`（~662KB, ~80 @keyframes） | tailwindトークン + `src/assets/styles/main.css` |
| a11y | （特記なし） | `prefers-reduced-motion` で全アニメ無効化 |

**総評**: カラー・フォント・トークンはほぼ完全一致。乖離は「表示用タイポスケール」で、本家101px/69pxに対しクローンの一部ページが小さめ。

## 全体のアニメーションシステム — 本家 vs クローン

| 仕組み | 本家 | クローン |
|---|---|---|
| オーケストレーション | `master.js`（~425KB, jQuery+Waypoints+inview+Swiper+GSAP/ScrollTrigger+ScrollHint+imagesLoaded+lazysizes+Rellax）。`#wrapper`クラスでページ分岐 | 各composable/componentが個別にGSAP登録。`main.ts`はDI+router+CSSのみ |
| 文字単位リビール | `setSpan()` → `.txEffect>span` 分割 → CSS `@keyframes txEffect_01`（opacity0→1, top-0.2em→0, 0.8s, +0.04s/字） | `SplitReveal.vue`（GSAP fromTo, sine.inOut, stagger0.04, IO発火+3s fallback） |
| スクロールリビール | `setWay()`/`setInview()`: jQuery Waypoints+inview が `.way` に offset70%で `is-active` → 500ms後 `is-active-after` | `useScrollReveal.ts`(GSAP ScrollTrigger) + ローカル `v-reveal` directive(IO → `.reveal-img.in`) |
| 画像リビール | `@keyframes maskMove_01/02`（clip-path collapse→全面） | `.reveal-img` CSS transition（opacity0→1, scale1.07→1, 0.8s）+ IO |
| カルーセル | Swiper（`setSlider_01..08`, draggable scrollbar, autoplay/loop/freeMode） | ネイティブ overflow-x + scroll-snap + 自作 `DragScrollbar.vue` |
| 地図ドット | `setGlobalMap()` + `@keyframes pinZoom`（scale1→3, opacity1→0）+ hover scale3 | `GlobalActionSection.vue`(GSAP back.out(2) pop + ScrollTrigger) + CSS pinZoom |
| パララックス | Rellax（`.js-rellax` + data-rellax-*） | なし（HeroSectionのscroll駆動Ken Burns/sticky-pinで部分代替） |
| カウントアップ | `setCountAnime()` は**空スタブ**（数値は静的） | `useCountUp.ts`(GSAP, 2s) + IO（**実際に動作**） |
| メニュー/遷移 | overlay-menu fade、slideOut* | Vue `<transition>`（Headerのみ）、Header solid/hide(scroll listener) |
| ローダー | （記述なし） | `PageLoader.vue`（GSAPタイムライン） |

主要ファイル: `SplitReveal.vue`, `useScrollReveal.ts`, `useCountUp.ts`, `CountUpNumber.vue`, `DragScrollbar.vue`, `GlobalActionSection.vue`, `HeroSection.vue`, `TheHeader.vue`, `ArrowLink.vue`, `PageLoader.vue`, `src/assets/styles/main.css`。

## セクション別ティアダウン

### 1. Company
- **本家**: 単一カラム編集型(~14,491px)。Hero→アンカーメニュー→Corporate Info表→CEO(103px見出し+クリックモーダル)→役員4列グリッド(lightbox)→Historyタイムライン→Global Action地図→Numbers→Group
- **クローン**: `CompanyPage.vue` 単一カラム、白/#f7f7f5交互。`<dl>`会社情報、CEO2カラム、役員グリッド、Historyボーダー、`GlobalActionSection`/`NumbersSection`埋め込み
- **アニメ**: SplitReveal見出し / 地図ドットpop(back.out2 + ScrollTrigger) / pinZoom pulse(CSS) / ドットhover+tooltip / カウントアップ(GSAP, 動作) / 横ドラッグscrollbar
- **判定**: **部分乖離**。lightboxモーダル・Historyカスケード・hover画像zoom未実装。逆に本家で無効のカウントアップをクローンは実装（動的/静的が逆転）

### 2. Philosophy
- **本家**: 17,362pxスクロールテリング。専用 `philosophy.js`(~35KB) の **canvas球体物理エンジン** が緑球をページ全体で変形・分裂・移動。VDM同心円、Rellax写真コラージュ
- **クローン**: `PhilosophyPage.vue` 7セクション静的。球体は **CSS radial-gradient+blurで近似**（コメント明記）。VDMはCSS同心円
- **アニメ**: SplitReveal / v-reveal画像 / ArrowLink下線 / nav hover
- **判定**: **大きく乖離**。canvas球体ジャーニー・Rellaxが無く静的近似。高さ11,965px vs 17,362px

### 3. Business
- **本家**: ~9,202px単一カラム。Hero `js-way`→mission→7事業ブロック(`articleStyle_12 way`)。英語40px+和文14pxロックアップ、フルブリード写真+ロゴSVG overlay
- **クローン**: `BusinessPage.vue` Hero(SplitReveal)+KV、statement、`categories`v-for(7件)
- **アニメ**: SplitReveal / v-reveal画像 / View More下線 / smooth anchor
- **判定**: **概ね一致(簡略化あり)**。way→is-activeをv-reveal+SplitRevealで再現。コメント「8事業」と実データ7件の不整合あり

### 4. News
- **本家**: `/news/news-pickup/`。左サイドバー(Category/Archive) + 右に3カテゴリの横スクロールSwiper(`carouselStyle_05`, slidesPerView2/3, draggable scrollbar, mousewheel)。カード=サムネ+日付+タグ+14px/700
- **クローン**: `NewsPage.vue` 完全自己完結。**共通アニメ部品を一切不使用**。小見出し+サイドバー+カテゴリ別 flex+snap-x横レール。computed絞込 + `/api/news` fetch
- **アニメ**: 絞込(アニメなし) / カード画像zoom(hover) / タイトル色変化 / 横scrollbar(CSS)
- **判定**: **乖離(意図的簡略)**。Swiperをネイティブレールに代替、サムネは汎用画像循環。スクロール/ロードリビールゼロ

### 5. IR
- **本家**: 3,677px。Hero H1 56.25px/700(暗色)、左サイドナビ、IR Topics(**StockWeather外部株価ウィジェット** code9270)、4枚 `articleStyle_07` カードグリッド
- **クローン**: `IrPage.vue` 軽量4セクション。`PageHero`(暗KV+SplitReveal)、`/api/stock`のライブ株価バー(赤=上昇の日本式)、quick-links、IR Topics
- **アニメ**: Hero/Topics SplitReveal / LIVEインジケータ / hover色変化 / ArrowLink線
- **判定**: **部分一致+創作的追加**。本家H1は56.25px暗色だがクローンは72px白に再構築(fidelityバグ記録)。本家=静的株価画像 → クローン=サーバーレスfetchのライブ株価

### 6. Sustainability
- **本家**: 26,295pxの大作。Hero→News Swiper→Key Themes→Materiality→Value Creation Story(**回転リング** vcsFade/vcsrotete)→E/S/G 3バンド→Basic Policy(Rellax球)→Community Swiper
- **クローン**: `SustainabilityPage.vue` Tailwind単一カラム。横スクロールNews、VCSは**回転なし静的**、E/S/Gバンド、円形ディスク
- **アニメ**: SplitReveal / v-reveal画像 / カードzoom / ArrowLink / hover色変化
- **判定**: **乖離**。VCS回転リング・Rellax球・Swiper・ScrollHintを静的化。高さ18,853px vs 26,295px

### 7. Recruit
- **本家**: 6,522px。Hero+装飾「Recruit」69.12px→4カテゴリ全ブリードカード(`articleStyle_10 way`, 1440x600)→Valuence Records(100px見出し)→球体CTAバナー。**Swiper未起動**
- **クローン**: `RecruitPage.vue` Hero+KV、intro、4`<article>`(ネガティブmargin重なりカード+ArrowLink、外部recruitリンク維持)、Valuence Records(緑球=**静的PNG**)
- **アニメ**: SplitReveal(6箇所) / カテゴリ画像zoom / ArrowLink線 / 緑球(静的)
- **判定**: **概ね一致(球は静的化)**。本家もSwiper未起動でway一律リビールが主体なので構造的に近い。外部リンク保持

### 8. Contact
- **本家**: 中央寄せの動的単一フォーム。フィールド順 = ①お問い合わせの種類(必須ドロップダウン: 事業/IR/メディア/採用/外部通報/提携・M&A/その他) ②お問い合わせ企業(必須ドロップダウン: HD/Japan/ALLU HK/Technologies/Ventures) ③お名前(必須) ④御社名(任意) ⑤お電話番号(任意) ⑥メールアドレス(必須) ⑦お問い合わせ内容(必須, 0/250字カウンタ)。**個人情報同意チェックボックス(必須)** + 「確認する」ボタン(確認ステップあり) + 注意事項。送信先は本家のCRM
- **クローン**: `ContactPage.vue`。`PageHero`(暗KV+SplitReveal「Contact」) + 注記 + 4フィールド(お名前/メール/会社名/お問い合わせ内容) + 「送信する」。`web3forms` POST → 成功ステート表示。**送信先は hayatonakashima0901@gmail.com**(本家になりすまさない設計)
- **アニメ**: Hero SplitReveal(GSAP+IO) / input focus時 border緑(CSS transition) / 送信ボタン hover opacity / 成功時のステート差し替え(v-if)。scrollリビールなし
- **判定**: **乖離(意図的)**。本家の7項目+2ドロップダウン+電話+文字数カウンタ+同意チェック+確認ステップに対し、クローンは4項目の簡易フォーム。本家の確認画面・分岐・バリデーション(250字)は未実装。送信先は意図的に自分のメールへ

## 検証で疑わしい本家クレーム(20件フラグ) — 重要な発見

本家は ~80 keyframe / Swiper・GSAP・Rellax をグローバル同梱しているが、**個別ページで実際に起動・バインドされているか**を取り違えたクレームが多数。特に:

- **カウントアップは無効**: `setCountAnime()`/`setCountAnimeU()` は空スタブ。Numbers/Sustainabilityの数字は0→targetのtweenせず静的。
- **Philosophyパララックスは休眠**: `setRellax()` の発火条件が `philosophyProdTest` だが live wrapperは `philosophyProd` で不一致 → Rellax動かず。
- **`setSphere()` はデッドコード**: GSAP球体コードは存在するが呼出ゼロ・DOMに対象要素なし。Philosophyの球は canvas(`philosophy.js`)が担当(GSAP非使用)。
- **scroll reveal の実体は jQuery inview/Waypoint**(vanilla IntersectionObserverではない)。`is-active`→500ms後`is-active-after`は **CSS delayではなくJS setTimeout**。
- **lightbox/line-draw/mask/bounce/blink 系 keyframe の多くは未参照のデッド**(全ページ共通boilerplateとして同梱されているだけ)。
- Company役員モーダルは zoom keyframe ではなく jQuery class toggle + translateY/opacity transition。
- 地図ドットは blink ではなく pinZoom(scale1→3)、色 rgba(60,169,108)。

→ つまり「本家にあるアニメ」を額面通り移植しようとすると、**実際には動いていない演出まで再現してしまう**リスクがある。クローンが Numbers カウントアップを実装しているのは本家より「リッチ」だが本家挙動とは逆。

## 出典

**本家**: valuence.inc 各ページ(/company /philosophy /business /news/news-pickup /ir /sustainability /recruit /contact) / `master.js`(~425KB) / `philosophy.js`(~35KB) / `main.css`(~662KB) / Google Fonts css2 / StockWeather株価ウィジェット(9270) / ローカル実測 `specs/*/spec.json`,`diff.json`
**クローン**: `CLAUDE.md` / `tailwind.config.ts` / `src/main.ts`,`App.vue`,`router/index.ts` / `src/assets/styles/main.css` / composables(`useScrollReveal`,`useHeaderScroll`,`useHorizontalProgress`,`useCountUp`,`useMediaQuery`,`useLive`) / ui(`SplitReveal`,`ArrowLink`,`PageHero`,`PageLoader`,`CountUpNumber`,`SectionHeading`,`DragScrollbar`) / sections(`HeroSection`,`BusinessSection`,`GlobalActionSection`,`NumbersSection`) / `TheHeader` / 全pages / data(`assets.ts`,`newsArchive.ts`)
