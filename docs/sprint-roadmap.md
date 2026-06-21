# Sprint ロードマップ — 機能別スプリント分割

> 目的: 「完全再現」仕上げを **機能単位の独立スプリント** に分割し、既存スプリント(s1〜s4)を見直しながら残ギャップを各機能スプリントへ割り当てる。
> 土台ドキュメント: `sprint5-gap-audit.md`(構造ギャップ) / `sprint5-interaction-audit.md`(インタラクション・アニメ・余白) / `interaction-animation-spec.md`(本家マスター実測) / `page-*.json`(ページ別実測) / `sprint5-plan.md`(Phase別の詳細手順=本ロードマップの実装リファレンス)。
> 原則: CLAUDE.md の TDD(Red-Green-Refactor) + 「CSS値は推測せず実測」。

---

## 0. 既存スプリントの見直し（s1〜s4 = done だが残ギャップあり）

| 旧Sprint | 内容(完了済) | 監査で判明した残ギャップ | 引き継ぎ先 |
|---|---|---|---|
| **s1** | IR 大規模リビルド | 右カラム並び順(Topics先頭) / カード画像1ずれ / 株価を静的StockWeather化 / 実リンク化 | **S13(IR)** |
| **s2** | Philosophy canvas リビルド | VDM球体+人物グリフ / 各pillar本文 / philosophy-tx SVG / Mission円形マスク / Core Value 169px | **S9(Philosophy)** |
| **s3** | Sustainability VCS リビルド | 指標テーブル / ステークホルダー表 / VCS図(有機ペンタゴン化) / サブナビ10本 / Governance7件 | **S7(Sustainability)** |
| **s4** | Contact 本格フォーム | 2列化 / 注意事項ブロック / 文言統一 / focus枠グレー / 送信ボタン薄灰ピル | **S5(focus)+S10(Contact)** |

> 結論: s1〜s4 は「大枠完了・忠実度未達」。新スプリントは各機能を**もう一巡して実測一致まで詰める**位置づけ。横断系(reveal/hover/余白)は s1〜s4 当時は未整備だったため、最初に **S5(共通基盤)** で土台化する。

---

## 1. スプリント一覧（機能別・実行順）

| Sprint | 機能領域 | 種別 | 依存 | 工数 | 旧Phase対応 |
|---|---|---|---|---|---|
| **S5** | 横断共通基盤(reveal/hover/focus/余白/地図ドット) | 基盤 | なし(最初) | 小〜中 | Phase 0+1 |
| **S6** | グローバル構造 & リンク/ナビ整合 | 構造修正 | S5 | 小 | Phase 2+5 |
| **S7** | Sustainability 完全再現 | 大型ビルド | S5 | 大 | Phase 3a |
| **S8** | Company 完全再現 | 大型ビルド | S5 | 大 | Phase 3b |
| **S9** | Philosophy 完全再現 | 大型ビルド | S5 | 中〜大 | Phase 3c |
| **S10** | Contact 仕上げ | ページ完結 | S5 | 中 | Phase 4a |
| **S11** | Recruit 仕上げ | ページ完結 | S5 | 中 | Phase 4b |
| **S12** | News 完全再現 | ページ完結 | S5 | 中 | Phase 4c |
| **S13** | IR 仕上げ | ページ完結 | S5 | 中 | Phase 4d |
| **S14** | Business 仕上げ | ページ完結 | S5 | 小〜中 | Phase 4e |
| **S15** | 最終QA & リリース | クローズ | S5〜S14 | 中 | Phase 6 |

**依存グラフ:** `S5 → {S6, S7, S8, S9, S10, S11, S12, S13, S14} → S15`
→ **S5 のみ直列必須**。S6〜S14 は相互独立なので、順次でも並列(worktree)でも可。S15 は全機能完了後。

---

## 2. 各スプリント詳細

各スプリントは `[Red→Green→Refactor]` + 検証3層(A=vitest / B=Playwright実測ゲート / C=pixel band diff)で進める。

### S5 — 横断共通基盤 ★最初（全ページ波及・最高レバレッジ）
- **目的**: reveal/hover/focus/余白の「体系」を本家実測に一致させ、後続の全機能スプリントが乗る土台を作る。
- **対象機能**:
  - ブランチ作成 + 不足アセットDL(`logo-valuance-japan_02.svg` / `recruit-img_05〜11` / `img_55.webp` / `bg_09.png`)。
  - `.way` reveal 統一: y `40→10px`、ease→`cubic-bezier(0.645,0.045,0.355,1)`、start `85%→70%`、reveal-img の `scale(1.07)`廃止→translateY(10px)/1s、3000ms強制表示削除。
  - SplitReveal の txEffect ease を `cubic-bezier(0.445,0.05,0.55,0.95)` に厳密化、`start` prop 追加。
  - グローバル hover/focus(`main.css`): `a{transition:.3s}` / hover `opacity:.8;translateX(3px)` / ロゴ`translateX(5px)` / `a img:hover{opacity:.7}`、reduced-motion ガード。
  - 余白トークン化(`tailwind.config.ts`): `u-mb76/152/168/172/188/200/140`・`u-pt152/pb152/148/164/200/272`・`menuSection padT90/mt100`・`u-mb4` 登録。
  - ArrowLink hover(line→arrow translateX) / 地図ドット hover `scale(3)` + 二重リング pinZoom。
  - `scripts/debug-gate.mjs` に reveal/hover/spacing の computedStyle アサート枠を追加。
- **Red(A)**: composable引数(y=10/ease/start=70%) / SplitReveal start prop 反映 / ArrowLink hover クラス / 地図ドット scale。
- **検証(B)**: home の `.way` computedStyle(translateY10/1s/cubic-bezier)・`a:hover` delta・map pin scale(3)。各既存ページの非回帰。
- **完了条件**: ベースライン緑 / アセット全存在 / B層で home が実測一致 / 既存ページ非回帰。

### S6 — グローバル構造 & リンク/ナビ整合
- **目的**: 全ルートに影響する構造バグとダミーリンクを一掃。
- **対象機能**:
  - Recruitバナー誤配置是正: `HomePage.vue` に `RecruitCTASection` を Group〜footer間でマウント(View More→/recruit/)、`App.vue:16` の全ルート共通描画を削除。
  - フッター/言語トグル/X/法務リンクの実URL化(/privacy・/explanatory-matter・/declaration・/external-reporting-system・x.com/Valuence_group・EN→/en/)。
  - (任意/low) ヘッダ・メガメニュー背景を単一 `rgba(255,255,255,0.5)+blur(10px)` に統一。
- **Red(A)**: 「home は RecruitCTASection を描画 / サブページは描画しない」router mount テスト、フッターリンク href テスト。
- **検証(B)**: home最終 `.way` 存在 + サブページに無いこと。
- **完了条件**: 二重バグ解消 / 主要リンクが実URL。

### S7 — Sustainability 完全再現
- **目的**: ページ高ギャップ(18650→26295px)の主因を解消。
- **対象機能**:
  - 指標データテーブル(17マテリアリティ×重点テーマ/指標/中期目標FY27/目標FY30/FY実績、約2400px、pinch-zoom)。
  - ステークホルダー・エンゲージメント表(3列多行)。
  - VCS図リビルド: 760px破線回転リング撤去→約1455px有機ペンタゴン + `vcs-illust_01..05` を `vcs-arrow.webp` 緑曲線で連結 + 中央タイトル + View Moreピル。
  - サブナビ7→10本(#promotionSystem/#corporatePhilanthropy/#esgData)、Governance5→7件、Basic Policy円を `bg_09.png` 緑グラデへ、ESG締め画像 img_62。
  - テキストブロックにも reveal 付与、余白を bottom駆動(u-pb200/272/mb200/140)へ。
- **Red(A)**: テーブル行数 / サブナビ本数 / Governance件数 / View Moreピル存在。
- **検証(B/C)**: VCS高さ・余白 / セクション band diff。

### S8 — Company 完全再現
- **目的**: 役員・沿革・グループの欠落コンテンツを実装。
- **対象機能**:
  - 沿革: 左寄せ表→中央軸縦タイムライン(年 左x70/右x758交互)+月別サブエントリ+16サムネイル+段階reveal。
  - 役員モーダル: `js-modal` で `*_modal.webp` ポートレート+経歴(10件)、小林美奈 `dir_mina_kobayashi.webp` 反映。
  - グループ: 写真プレースホルダ→ブランドロゴSVG(20点)+`img_55` hero+拠点 Google Maps iframe(4種)+各社Contactピル(/contact/?company_1..4)。
  - 企業内アンカーナビ(menuSection #holding/#ceo/#directors/#history/#globalAction/#vin/#group)、余白 u-mb152/pb164/history padB70/menuSection padT90・mt100。
- **Red(A)**: タイムライン項目数 / モーダル開閉 / ロゴ点数 / アンカーナビ。
- **検証(B/C)**: 余白 / band diff。

### S9 — Philosophy 完全再現
- **目的**: VDM ビジュアル中核と本文を実装。
- **対象機能**:
  - VDM: CSS空リング→描画球体(`ball-bg_01.png`/`vdm-obj_02.svg`)+人物グリフ(`graph_person.svg`/`vdm-obj_01.svg`)、VDM球 breathing(4s)。
  - 各pillar本文段落、Core Value SVG `philosophy-tx_01.svg` / Value Mind SVG `philosophy-tx_02.svg`、3本柱関係線 `philosophy-line.png`+現状バッジ。
  - Mission写真の円形マスク、Core Valueバッジ169x169。
  - **reveal停止**: `philosophyProd` 相当は本家 `.way{transition:none}` → pillar/valueMind のズーム発火を止める。
  - Rellaxパララックス、`.item:active` caption→hoverSec swap。
- **Red(A)**: pillar本文存在 / バッジ寸法 / SVG参照。
- **検証(B/C)**: VDM球アニメ / band diff。

### S10 — Contact 仕上げ
- **目的**: s4 のフォームを本家体裁・文言に一致。
- **対象機能**:
  - 2列レイアウト(左 h1'Contact' / 右フォーム)、注意事項ブロック追加。
  - 種類セレクト/同意文言/カウンタ('0文字/250文字以内')統一、プレースホルダ付与、独自web3forms導入文削除。
  - 送信ボタン→薄灰ピル(rgb(226,226,226)+1px rgb(89,87,87))、**focus枠 緑→グレー#999+bg#fff**、consent label hover opacity0.9、フォームセクション reveal。
- **Red(A)**: 文言/カウンタ表記 / 注意事項ブロック存在 / select項目。
- **検証(B)**: focus枠色 / 余白 / reveal。

### S11 — Recruit 仕上げ
- **対象機能**:
  - companySphereBnr 独立フルセクション(高さ562・緑球体・白文字・'Company'ピル→/company/)。
  - Records 社員写真ギャラリー(`recruit-img_05〜11` 7枚、recordZoom入場)、'Recruit'背景ウォーターマーク見出し、articleカード間 u-mb4。
- **Red(A)**: ギャラリー figure 数 / sphereBnr 構造 / リンク先。
- **検証(B/C)**: 高さ / band diff。

### S12 — News 完全再現
- **対象機能**:
  - 実サムネ1:1、実ブランドタグ15+件、カード下個別タグ(tagStyle_01/02)+抜粋、h2/14px/700。
  - レールに DragScrollbar(Swiper相当: track#595757 / thumb#3ca96c、`.swiper-wrapper transform 1s ease`)。
  - 実リンク化(カード/アーカイブ/タグ、Archive 'All'追加)、上部offset120→236px、hero見出しSplitReveal化、reveal付与。
- **Red(A)**: タグ件数 / カードリンク先 / Archive項目。
- **検証(B/C)**: スクロールバー挙動 / band diff。

### S13 — IR 仕上げ
- **対象機能**:
  - 右カラム並替(IR Topics先頭→StockWeather→4カード)、画像マッピング1ずれ修正、株価を静的StockWeather画像(`9270j_01.png`)へ、捏造scale-105撤去、banner hover、reveal、余白 u-mb176。
- **Red(A)**: カラム順序 / カード画像マッピング / リンク先。
- **検証(B/C)**: 余白 / band diff。

### S14 — Business 仕上げ
- **対象機能**:
  - スティッキー・カテゴリタブナビ(Purchasing|Retail|Auction|Real Estate|Cars|Technologies|Sports, menuSection top:100/padT:90)。
  - reveal を translateY(10px)/1s に、捏造 group-hover:scale-105 撤去、navStyle_01 hover、View More 実リンク化。
- **Red(A)**: タブ項目 / View More リンク先。
- **検証(B/C)**: sticky 挙動 / reveal。

### S15 — 最終QA & リリース
- **対象**:
  - 見出しフォント微調整(home Company 108.75px/lh87、EN見出し30px系)、残りの low 磨き込み(ピン二重リップル等)。
  - `pnpm vitest run` 全緑 → 忠実度ゲート(B)全ページ → `compare.mjs`/`pixeldiff.mjs` band diff → `debug-gate.mjs` フルサイト。
  - `accessibility` で hover/focus/キーボードの WCAG 確認 → `code-review`/`simplify` で差分レビュー&リファクタ(200行超分割)。
  - 一時ファイル `page-*.json` を `docs/measured/` へ整理、`feature/*` を develop へマージ、リリースタグ。

---

## 3. ブランチ / コミット規約（各スプリント共通）
- ブランチ: `feature/s{N}-{機能}`(例 `feature/s7-sustainability`) を develop から作成 → 完了で develop へマージ。
- コミット: Conventional Commits(`test:`=Red / `feat:`=Green / `refactor:`=Refactor)。
- スプリント単位でチェックポイント(レビュー可能粒度)。

## 4. 実行モデル（選択）
- **(推奨) 順次**: S5 を慎重に solo 実装→検証、以降1スプリントずつ。レビューしやすい。
- **並列 worktree**: S5 完了後、S7〜S14 の独立ページを worktree隔離エージェントで並行→各検証→統合。速いが統合レビューが必要。

## 5. Skills / MCP 稼働マップ
| 局面 | 使用 |
|---|---|
| Red テスト作成 | **vitest** |
| reveal/hover/余白 実測検証 | **Playwright MCP**(computedStyle) |
| 実装後の見た目確認 | **verify** / **run** |
| a11y 確認 | **accessibility** |
| 設計レビュー | **ui-ux-pro-max** |
| 差分レビュー/整理 | **code-review** / **simplify** |
| 大型並列実装 | **Workflow**(worktree隔離) |
