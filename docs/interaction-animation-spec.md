# 本家 valuence.inc インタラクション/アニメーション マスター仕様（実測）

> Playwright で本家 `main.css`(全ページ共通) の `document.styleSheets` を直接解析して抽出（2026-06-18）。hover/focus/active・@keyframes・transition・reveal(`.way`)システムは**全ページ共通**。clone はこの数値どおりに実装すること。

## 1. Hover 状態（実測値）

### ナビ/リンク系（共通パターン）
| セレクタ | hover時の宣言 |
|---|---|
| `a, a:hover` | `transition: 0.3s`（全リンクのベース遷移） |
| `a img:hover` | `opacity: 0.7`（画像リンク） |
| `.headerMain .col-logo a:hover` | `transform: translateX(5px); opacity: 0.8` |
| `#headLine a:hover` | `opacity: 0.9; transform: translateX(5px)` |
| `.globalNav ul.parent > li > a:hover` | `opacity: 0.8; transform: translateX(3px)` |
| `.langSelector a:hover` | `opacity: 0.8; transform: translateX(3px)` |
| `header .largeLink a:hover` / `header .childLink a:hover` | `transform: translateX(3px); opacity: 0.8` |
| `.footerNav ul.parent > li > a:hover` 他フッター各リンク | `opacity: 0.8; transform: translateX(3px)` |
| `.searchUi button:hover` | `opacity: 0.8; transform: translateX(3px)` |

### navStyle 系（下線アニメ付き）
| セレクタ | hover |
|---|---|
| `.navStyle_01 a:hover` | `opacity: 0.8; transform: translateX(3px)` |
| `.navStyle_02 a:hover::before` | `width: 100%`（下線が左→右に伸びる） + `.navStyle_02 a:hover` `opacity:0.8; translateX(5px)` |
| `.navStyle_03 a:hover::before` | `width: 100%` + `translateX(3px)` |
| `.navStyle_06 a:hover::before` | `width: 100%` + `color: rgb(35,24,21); translateX(3px)` |
| `.navStyle_07 a:hover::before` | `animation: 0.8s cubic-bezier(0.58,0.3,0.005,1) linemove_01`（下線がスライド往復） |

### バナー/CTA系
| セレクタ | hover |
|---|---|
| `.bnrCompany .col-content a:hover` | `opacity: 0.9` / `.btn` が `translateX(10px)` |
| `.bnrCeo > a .sec:hover` | `opacity: 0.9` / `.btn` が `translateX(10px)` |
| `.bnrRecruit .content a:hover` | `opacity: 0.9` / `.btn` が `translateX(10px)` |
| `.sphereBtn a:hover` + `.arrow` | `transform: translateX(5px)` |
| `.sphereBtn.style_01 a:hover .sphere` | `filter: blur(0px)`（球のぼかしが晴れる） |
| `.shareSec a:hover` | `color: rgb(35,24,21); transform: translateX(3px)` |

### 地図ドット（Global Action）
| セレクタ | hover |
|---|---|
| `.globalActionMap .item:hover .pin` | `transform: scale(3)` |
| `.globalActionMap .item:hover .pin span` | `display: block`（店舗数を表示） |
| `.globalActionMap .item:hover .pin::after/::before` | `animation-play-state: paused; display: none`（パルス停止） |
| `.globalActionMap .item:hover .cel` | `opacity: 1` |
| `.globalActionMap .item:hover .info` | `height: auto`（情報パネル展開） |
| `.pin` のベース transition | `all 0.2s ease` |

### モーダル/その他
- `.modalStyle .closeBtn:hover` → `transform: translateX(2px); scale: 1.1`
- `.radioStyle label:hover` → `opacity: 0.9` / span に `text-decoration: underline`
- `.tagCloud .head:hover` → `opacity: 0.8`

## 2. Focus / Active 状態

### フォーム focus（Contact 等）
| セレクタ | focus |
|---|---|
| `.inputStyle_01 input:focus` | `background: rgb(255,255,255); border: 1px solid rgb(153,153,153)` |
| `.inputStyle_01 textarea:focus` | `background: #fff; border: 1px solid rgb(153,153,153)` |
| `.inputStyle_02 select:focus` | `outline: 0; border: 1px solid rgb(153,153,153)` |
| `a:focus` | `outline: none` |

### active（Rellax 写真コラージュ）
- `.rellaxImgWrap .item:active .eyecatch .caption` → `opacity: 0`
- `.rellaxImgWrap .item:active .eyecatch .hoverSec` → `opacity: 1`
- `.rellaxImgWrap .item:active .eyecatch .hoverSec p` → `opacity: 1; transform: translateY(0)`

## 3. Reveal システム `.way`（スクロールイン）★最重要

```css
.way { opacity: 0; transform: translateY(10px); transition: 1s cubic-bezier(0.645, 0.045, 0.355, 1); }
.showFlag .way, .way.is-active { opacity: 1; transform: translateY(0); }
.philosophyProd .way { opacity: 1; transform: translateY(0); transition: none; }  /* Philosophyは無効化 */
```
- 派生: `.alphaWay.is-active{opacity:1}` / `.scaleWay.is-active{opacity:1; scale:1}`
- JS が `.way` に offset70% で `is-active` を付与（jQuery inview/Waypoint）

### 文字単位リビール `txEffect_01`（ヒーロー見出し等）★
```css
.is-active .txEffect_01 > span { transform: translateX(0); filter: blur(0); }
/* 各文字: animation 0.8s cubic-bezier(0.445,0.05,0.55,0.95), delay = 0.04s × 文字index, forwards */
@keyframes txEffect_01 { 0% {opacity:0; top:-0.2em} 100% {opacity:1; top:0} }
```
- **duration 0.8s / easing cubic-bezier(0.445,0.05,0.55,0.95) / stagger 0.04s/字**
- `txEffect_02`: `left:-2em→0`（横スライド）/ `txEffect_03`: opacity のみ

### 画像リビール imgEffect_01〜06
- `imgEffect_01/02.is-active > span` → `left:0; opacity:1`（左右からスライド）
- `imgEffect_03/05/06.is-active` → `opacity:1; translateY(0)`
- `imgEffect_04` → `slideOutRight` 0.6s cubic-bezier(0.25,0.46,0.45,0.94) delay0.1s（マスク剥がし）
- `maskMove_01`: clip-path 中心点→全面 / `maskMove_02`: 縦帯→全面

## 4. Transition カタログ（実測）
| 要素 | property | duration | easing |
|---|---|---|---|
| `header` | transform | 0.3s | ease（スクロールで隠す/出す） |
| `.col-logo` | opacity/transform | 0.6s | cubic-bezier(0.25,0.46,0.45,0.94) |
| `.bgImg`(ヒーロー) | opacity | 0.9s | cubic-bezier(0.645,0.045,0.355,1) |
| `.swiper-wrapper` | transform | 1s | ease |
| `.imgStyle_01` | transform/opacity | 1s/0.6s | cubic-bezier(0.645,0.045,0.355,1) delay 0.8s |
| `.pin` | all | 0.2s | ease |
| `input.search-field` | width | 0.3s | ease |
| `p`(News等) | color | 0.3s | ease（hover色変化） |
| `.way` section | all | 1s | cubic-bezier(0.645,0.045,0.355,1) |

## 5. @keyframes 全カタログ（67個）— 用途別

### 稼働（実装すべき）
- `txEffect_01/02/03` — 文字リビール（上記）
- `pinZoom` — `scale(1)opacity1 → scale(3)opacity0`（地図ドットのパルス。`.pin::before`と`::after`の二重） ★clone は単一なので二重化
- `linemove_01` — navStyle_07 下線の往復スライド
- `slideOutLeft/Right/Up/Down` — imgEffect_04 マスク剥がし系
- `maskMove_01/02` — 画像クリップパス展開
- `flash` — 時計コロン `.colon`（1s steps(1) infinite）
- `recordZoom` — `scale(0)→scale(1)`（Recruit Records 装飾ボール）
- `scroll-hint-appear` — ScrollHint アイコン（translateX 往復、1.2s linear ×2）
- `swiper-preloader-spin` — Swiper ローダー

### Philosophy 専用（philosophy.js canvas 球体）
- `philosophy_01`(blur 0→3px) / `philosophy_02`(translateY -500→0) / `philosophy_03,05`(rotate+translateX 軌道) / `philosophy_04,06`(8.125vw→12/17vw 拡大) / `philosophy_07`(opacity)
- `sphere_move_01/02` / `cSphere_move_01/02`(blur 0→5/8px + 軌道回転) / `objSphere_move_01` / `sphereMove_01` / `cFall_01`(translateY -800→0) / `fall_01`(-200→0)
- `vdm_sphere_01`(bottom 0→80%, border dotted→solid, 多段opacity) / `vdm_opacity`

### VCS / Sustainability 専用
- `vcsFade`(opacity0 translateY10→0) / `vcsrotete_01`(rotate -15deg→0 + opacity) / `vcsrotete_02`(rotate 0→1turn = リング回転) / `vcsLineAnimation`(stroke-dashoffset 2000→0 = 線描画) / `vcsScaleAnimation`(scale 0→1)
- `policyAction_01`(top -100→0) / `policyAction_02,03`(left 0→30.76%/61.52% = Basic Policy 3球の横移動)
- `line_animation/2/3/4`(stroke-dashoffset 線描画) / `line_move_01/02`

### 装飾/ループ
- `ornamentmove/2/3/4`(translateX スクロール装飾) / `wobbling`(揺れ) / `bounceY`(translateY 1em→0) / `sizeScale`(scale 1→1.1) / `spin`/`blink`/`handwriting_01`(SVG手書き) / `u-animation_01/02`(opacity/width)

### WordPress 標準/デッド候補
- `lightbox-zoom-in/out`(WP標準ライトボックス) / `overlay-menu__fade-in-animation`(モバイルメニュー) / `show-content-image`/`turn-on/off-visibility`

## 6. clone への実装インパクト（要対応）
1. **`.way` reveal を全 reveal で統一**: opacity0+translateY(10px)→1s cubic-bezier(0.645,0.045,0.355,1)。clone の `useScrollReveal`/`v-reveal` を本家数値に合わせる。
2. **txEffect 文字リビール**: 0.8s / cubic-bezier(0.445,0.05,0.55,0.95) / stagger 0.04s。`SplitReveal.vue` の数値を本家化（現状 sine.inOut stagger0.04）。
3. **ナビ/リンク hover**: 全リンクに `translateX(3〜5px) + opacity0.8` + base transition 0.3s。下線系は `::before width 0→100%`。
4. **地図ドット**: hover で `scale(3)` + 店舗数 span 表示 + info パネル `height:auto` 展開 + パルス停止。pinZoom を `::before`+`::after` の二重リップルに。
5. **バナー btn**: hover で矢印 `translateX(10px)`、opacity0.9。
6. **フォーム focus**: border `1px solid rgb(153,153,153)` + bg白。
7. **画像 hover**: `a img:hover` opacity0.7。
