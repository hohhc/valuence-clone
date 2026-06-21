# Sprint5 実装計画 — バリュエンスクローン「完全再現」仕上げ

> 土台: `sprint5-gap-audit.md`(構造) + `sprint5-interaction-audit.md`(インタラクション/アニメ/余白) + `interaction-animation-spec.md`(本家マスター実測) + `page-*.json`(ページ別実測)。
> 原則: CLAUDE.md の TDD(t_wada式 Red-Green-Refactor) + 「CSS値は推測せず実測」。実測値は上記4ドキュメントが唯一の出典。

---

## 0. ゴールと検証戦略

### ゴール
全9ページ(global含む)を本家 valuence.inc と構造・コンテンツ・インタラクション・アニメーション・余白の各面で一致させる。

### 検証の3層（何をどう"グリーン"とみなすか）
TDD は対象によって手段を変える。これを明示しておく。

| 層 | 対象 | 手段 | グリーンの定義 |
|---|---|---|---|
| **A. ユニット(vitest)** | コンポーネント構造・条件描画・モーダル開閉・フォーム検証/文字カウンタ・select項目・データ有無・composable呼出引数(GSAPをmockして引数アサート) | `pnpm vitest run` + @vue/test-utils | テストが Red→Green |
| **B. 忠実度ゲート(Playwright)** | reveal の duration/easing/start・hover差分・余白(margin/padding)・アニメ duration・レイアウト座標 | `scripts/` に computedStyle アサートを追加（debug-gate拡張） | 実測スペック値と一致 |
| **C. ピクセル(compare/pixeldiff)** | セクション帯の見た目一致 | `scripts/compare.mjs` / `pixeldiff.mjs` band diff | 差分が既知閾値内 |

> GSAP/ScrollTrigger は jsdom で動かないため、**reveal/アニメの数値は層B(Playwright)で検証**し、ユニット層では「composable が正しい引数で呼ばれたか」までを担保する。

### ブランチ/コミット
- `feature/s5-finish-fidelity` を develop から作成 → 各フェーズ完了でコミット(Conventional Commits) → develop へマージ。
- フェーズ単位でチェックポイント（レビュー可能な粒度）。

---

## Phase 0 — セットアップ & アセット取得（前提整備）

1. `feature/s5-finish-fidelity` ブランチ作成、`pnpm vitest run` ベースライン緑を確認。
2. **不足アセットDL**（`scripts/dl-*.mjs` を雛形に新規 `dl-missing.mjs`）:
   - `logo-valuance-japan_02.svg`（Company グループ）
   - `recruit-img_05〜11.webp`（Recruit 社員写真ギャラリー7枚）
   - `img_55.webp`（Company グループ hero）
   - `bg_09.png`（Sustainability Basic Policy 緑グラデ）
   - ※他(vdm-obj/graph_person/ball-bg/philosophy-tx/vcs-illust/各社ロゴ/dir_mina)は既存・未使用を確認済 → DL不要。
3. **忠実度ゲートの土台**: `scripts/debug-gate.mjs` に「reveal/hover/spacing の computedStyle アサート」セクションを追加できるよう拡張ポイントを用意。

**完了条件**: ブランチ作成済 / 全アセット存在 / ベースライン緑。

---

## Phase 1 — 横断共通基盤（最高レバレッジ・全ページ波及）★最初にやる

> 1箇所直すと全ページに効く。後続フェーズの reveal/hover/spacing はここに乗るので**必ず先行**。リスクも全体波及なので、各ステップ後に層B(Playwright)で既存ページの非回帰を確認。

- **1a. グローバル hover/focus（`main.css`）** — 最小工数・最大効果
  - 追加4ルール: `a{transition:.3s}` / `a:hover{opacity:.8; transform:translateX(3px)}` / `a img:hover{opacity:.7}` / `a:focus{outline:none}`
  - `prefers-reduced-motion` ガード内で transform を無効化。
  - ロゴは `translateX(5px)`、フッター/メガメニュー子リンクも同パターン。
- **1b. `.way` reveal 統一**（屋台骨）
  - `useScrollReveal.ts`(24-37): `y 40→10`、`ease 'power3.out'→ CustomEase 'cubic-bezier(0.645,0.045,0.355,1)'`、`start 'top 85%'→'top 70%'`。
  - `directives/reveal.ts`: `.reveal-img` の `scale(1.07)` 演出を **translateY(10px)** へ、`3000ms 強制表示フォールバックを削除`、IO を offset70%相当(`rootMargin:'0px 0px -30% 0px'`)。
  - `main.css`(.reveal-img): `translateY(10px)→0, 1s cubic-bezier(0.645,0.045,0.355,1)`、scale廃止。
  - `SplitReveal.vue`(37): GSAP ease を CustomEase `0.445,0.05,0.55,0.95` に厳密化（duration 0.8s・stagger 0.04s は一致済）。`defineProps` に `start` を追加して IO rootMargin に反映。
- **1c. 余白トークン化（`tailwind.config.ts`）**
  - spacing 登録: `mb76:76px / pt152・pb152:152px / mb168 / mb172 / mb188 / pb148 / pb164 / pb200 / pb272 / mb200 / mb140 / mb4:4px / menuPt:90px / menuMt:100px / mb40 / mb72 / mb80`。
  - 各セクションの一律 `py-[60/84]` を**bottom-margin駆動の実測リズム**へ置換（home から順次、Phase3-4で各ページ適用）。
- **1d. ArrowLink hover（`ArrowLink.vue`)**
  - line `scaleX(1.25)`→ arrow `translateX(10px)`(バナー)/`translateX(5px)`(sphereBtn) + コンテナ `opacity:0.9`。
- **1e. 地図ドット（`GlobalActionSection.vue`）**
  - hover `scale-125→scale(3)`、pinZoom を `.pin::before`+`::after` 二重リング(opacity start 1)、hover時 `animation-play-state:paused; display:none`、info `height:auto` 展開、pin base `all 0.2s ease`。

**検証**: A=composable引数テスト(y/ease/start)、SplitReveal start prop 反映テスト、ArrowLink hover クラステスト。B=home の .way computedStyle(translateY10/1s/cubic-bezier)・a:hover delta・map pin scale(3)。

---

## Phase 2 — グローバル構造バグ是正（低工数・全ページ影響の回帰）

- **Recruit バナーのルート誤配置**
  - `HomePage.vue` に `RecruitCTASection` を Group〜footer 間でマウント、ArrowLink を「View More → /recruit/」に。
  - `App.vue:16` の全ルート共通 `<RecruitCTASection/>` を削除（ホーム限定化）。

**検証**: A=「home は RecruitCTASection を描画、/company等サブページは描画しない」テスト（router mount）。B=home最終 .way の存在 + サブページに無いこと。

---

## Phase 3 — 大型構造ビルド（欠落コンテンツ量・視覚インパクト最大）

> 各サブフェーズは相互独立 → 並列worktree化も可（後述）。レビュー観点では順次が安全。

- **3a. Sustainability**（ページ高ギャップの主因）
  - 指標データテーブル(17マテリアリティ×重点テーマ/指標/中期目標FY27/目標FY30/FY実績、約2400px、pinch-zoom)。
  - ステークホルダー・エンゲージメント表(3列多行)。
  - VCS図リビルド: 760px破線回転リング撤去 → 約1455px有機ペンタゴン + `vcs-illust_01..05` を `vcs-arrow.webp` 緑曲線で連結 + 中央タイトル + View Moreピル。
  - サブナビ 7→10本(#promotionSystem/#corporatePhilanthropy/#esgData)、Governance 5→7件、Basic Policy円を `bg_09.png` 緑グラデへ、VCSリング回転(残す装飾あれば)20s。
  - reveal をテキストブロックにも付与(現状 画像wrapのみ)。余白 bottom駆動(u-pb200/272/mb200/140)へ。
- **3b. Company**
  - 沿革: 左寄せ表 → 中央軸縦タイムライン(年 左x70/右x758 交互) + 月別サブエントリ + 16サムネイル + 段階 reveal。
  - 役員モーダル: クリックで `*_modal.webp` ポートレート+経歴(10件)。小林美奈 ポートレート(`dir_mina_kobayashi.webp`)反映。
  - グループ: 写真プレースホルダ → ブランドロゴSVG(20点) + `img_55` hero + 拠点 Google Maps iframe(4種) + 各社 Contactピル(/contact/?company_1..4)。
  - 企業内アンカーナビ(menuSection #holding/#ceo/#directors/#history/#globalAction/#vin/#group)。
  - 余白: 一律py → u-mb152/pb164/history padB70/menuSection padT90・mt100。
- **3c. Philosophy**
  - VDM: CSS空リング → 描画球体(`ball-bg_01.png`/`vdm-obj_02.svg`) + 各リングに人物グリフ(`graph_person.svg`/`vdm-obj_01.svg`)。VDM球 `vdm_sphere_01` breathing(4s)。
  - 各pillar本文段落追加。Core Value SVG `philosophy-tx_01.svg`、Value Mind SVG `philosophy-tx_02.svg`、3本柱関係線 `philosophy-line.png`+現状バッジ。
  - Mission写真のみ円形マスク、Core Valueバッジ 169x169。
  - **reveal停止**: wrapper `philosophyProd` 相当では `.way{transition:none}` が本家 → pillar/valueMind の v-reveal ズーム発火を止める。
  - Rellax パララックス(js-rellax)と `.item:active` caption→hoverSec swap。

**検証**: A=テーブル行数/モーダル開閉/タイムライン項目数/select・pillar本文の存在テスト。B=VCS高さ・余白・VDM球アニメ。C=各セクション band diff。

---

## Phase 4 — 単一ページ完結（並列可）

- **4a. Contact**
  - 2列レイアウト(左 h1'Contact' / 右フォーム)。注意事項ブロック追加。
  - 種類セレクト/同意文言/カウンタ('0文字/250文字以内')を本家文言に統一、プレースホルダ付与、独自web3forms導入文削除。
  - 送信ボタン → 薄灰ピル(rgb(226,226,226)+1px rgb(89,87,87))。
  - **focus枠 緑→グレー #999 + bg#fff**(input/textarea/select)。consent label hover opacity0.9。
  - フォームセクション reveal 付与。
- **4b. Recruit**
  - companySphereBnr 独立フルセクション(高さ562・緑球体・白文字・'Company'ピル→/company/)。
  - Records 社員写真ギャラリー(`recruit-img_05〜11` 7枚、recordZoom入場)。
  - 'Recruit' 背景ウォーターマーク見出し。articleカード間 margin u-mb4(4px)。reveal 付与。
- **4c. News**
  - 実サムネ1:1、実ブランドタグ15+件、カード下個別タグ(tagStyle_01/02)+抜粋、h2/14px/700。
  - レールに DragScrollbar(Swiper相当: track #595757 / thumb #3ca96c、`.swiper-wrapper transform 1s ease`)。
  - 実リンク化(カード/アーカイブ/タグ、Archive 'All'追加)、上部offset 120→236px、hero見出し SplitReveal化、reveal 付与。
- **4d. IR**
  - 右カラム並替(IR Topics 先頭 → StockWeather → 4カード)、画像マッピング1ずれ修正、株価を静的 StockWeather画像(`9270j_01.png`)へ、捏造scale-105撤去、banner hover(opacity0.9+arrow translateX10)、reveal 付与、余白 u-mb176。
- **4e. Business**
  - スティッキー・カテゴリタブナビ(Purchasing|Retail|Auction|Real Estate|Cars|Technologies|Sports, menuSection top:100/padT:90)。
  - reveal を translateY(10px)/1s に、捏造 group-hover:scale-105 撤去、navStyle_01 hover、View More 実リンク化。

**検証**: A=各ページの新規構造・フォーム挙動・タブnav・リンク先テスト。B=focus枠色・余白・reveal。C=band diff。

---

## Phase 5 — 横断仕上げ & リンク整合

- フッター/言語トグル/X/法務リンクの実URL化(/privacy, /explanatory-matter, /declaration, /external-reporting-system, x.com/Valuence_group, EN→/en/)。
- 見出しフォント微調整(home Company 108.75px/lh87、EN見出し30px系)。
- メガメニュー/ヘッダ背景を単一半透明blur(`rgba(255,255,255,0.5)`+blur10px)に統一(任意・low)。
- ロゴ綴り・search form 等の low項目を取捨選択。

---

## Phase 6 — 検証 & リリース

1. `pnpm vitest run` 全グリーン。
2. 忠実度ゲート(層B) 全ページ通過。
3. `scripts/compare.mjs` / `pixeldiff.mjs` で band diff、`debug-gate.mjs` フルサイトチェック。
4. `accessibility` スキルで hover/focus/キーボード操作の WCAG 確認。
5. `code-review` / `simplify` で差分レビュー → リファクタ(200行超分割等)。
6. `feature/s5-finish-fidelity` を develop へマージ、リリースタグ。

---

## 依存関係 & 順序の根拠
- **Phase1 → 3/4** : reveal/spacing/hover の共通基盤に各ページが乗るため先行必須。
- **Phase2** は独立・低工数・全ページ視認 → 早期に。
- **Phase3/4** は相互独立、Phase5 はその後の整合、Phase6 は最後。

## 実行モデル（選べる）
- **(推奨) 順次 + フェーズ毎チェックポイント**: Phase1 を慎重に solo 実装→検証、以降1ページずつ。レビューしやすい。
- **並列 worktree**: Phase3/4 の独立サブページを worktree隔離エージェントで並行実装→各々検証→統合。速いが衝突レビューが必要。Phase1完了後にのみ可。

## Skills / MCP 稼働マップ
| 局面 | 使用 |
|---|---|
| Red テスト作成 | **vitest** スキル |
| reveal/hover/余白 実測検証 | **Playwright MCP**(computedStyle) |
| 実装後の見た目確認 | **verify** / **run** スキル |
| a11y 確認 | **accessibility** スキル |
| 設計レビュー | **ui-ux-pro-max** |
| 差分レビュー/整理 | **code-review** / **simplify** |
| 大型並列実装 | **Workflow**(worktree隔離) |

## 後片付け
- ルートの一時ファイル `page-*.json` を `docs/measured/` へ移動 or 削除。

## 工数感（目安）
- Phase1: 小〜中(高レバレッジ) / Phase2: 小 / Phase3: 大(3a,3b が最大) / Phase4: 中×5 / Phase5: 小 / Phase6: 中。
- 全体は複数セッション規模。フェーズ毎にコミット&チェックポイントで進行。
