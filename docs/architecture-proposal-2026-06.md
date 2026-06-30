# Valuence Clone — アーキテクチャ／構成 改善提案

作成: 2026-06-30 ／ ステータス: **提案のみ（未実装）** ／ 対象: 構造的・保守的・修正容易性の3観点

> 本書は外部リサーチ（公式ドキュメント中心・3-0 で敵対的検証済み）と現リポジトリの実測診断を突き合わせ、
> **目標ディレクトリ構成と移行方針**をまとめたもの。コードは一切変更していない。
> 移行する場合も、これまでの方針どおり **各段を非破壊（サイト不変）で実施し vitest/strict tsc/build＋目視差分で検証**する。

---

## 1. 外部リサーチの要点（出典付き・検証済み）

5観点・22ソース・109クレーム抽出 → 25クレームを3票敵対検証（25/25 confirmed, 0 killed）。

1. **公式の唯一な src/ 構成は存在しない。** 主流は2つ — レイヤード（technical role で分類: `components/composables/views/...`、scaffolding 既定）と feature ベース。後者の形式知が **Feature-Sliced Design (FSD)**（`app/pages/widgets/features/entities/shared` の固定6層＋「**下位層しか import できない**」一方向ルール＋同一層スライス間 import 禁止）。**FSD の価値はアプリ規模に比例**する。
   出典: feature-sliced.design/docs/get-started/overview, vuejs.org/style-guide/
2. **フロントエンドのクリーンアーキ/DDD はどの公式ドキュメントも推奨していない。** Vue の再利用モデルは **component（主構成要素）＋ composable（状態付きロジック）＋ directive（低レベルDOM限定）**。複雑さ管理の公式手段は Composition API でのロジック分割。→ 自前 DI/use-case/repository は**より重く非イディオマティックな代替**。
   出典: vuejs.org/guide/reusability/composables, /custom-directives
   ※ リサーチ caveat: 「静的マーケサイトでは full クリーンアーキは過剰抽象で、composables＋型付き静的コンテンツが適正」は**妥当な推論であり、ハード検証済みの断定ではない**。本書もそのスタンスで扱う。
3. **コンポーネント規約（Vue Style Guide, Priority B）:** ①1ファイル1コンポーネント ②密結合の子は**フラットな `components/` ＋親名プレフィックス**（`TodoList.vue`/`TodoListItem.vue`）。**親ごとのサブディレクトリ入れ子は非推奨**（100+ コンポーネントの大規模時のみ検討）③テンプレートは単純式のみ、ロジックは computed/method へ ④複雑な computed は分割 ⑤composable は `use` 始まりの camelCase、**ref を持つプレーンオブジェクトを返す**、副作用は **onUnmounted で後始末**。
   出典: vuejs.org/style-guide/rules-strongly-recommended.html, /guide/reusability/composables
4. **directive は「直接DOM操作でしか実現できない時のみ」。** それ以外は宣言的テンプレート優先（効率・SSR）。
   出典: vuejs.org/guide/reusability/custom-directives
5. **Tailwind 保守性:** デザイントークンを **theme 設定に集中**（トークンが utility 語彙を生成＝散在するマジック値を排除）。重複 utility は **@apply より Vue コンポーネント/テンプレート部品で抽出**。@apply はボタン等の極小再利用に限定（作者 Adam Wathan「ほぼ使うな」）。
   出典: tailwindcss.com/docs/theme, v3.tailwindcss.com/docs/reusing-styles
6. **GSAP:** `gsap.matchMedia()` が prefers-reduced-motion／レスポンシブの公式機構（**マッチ外で生成 anim/ScrollTrigger を自動 revert**）。anim は onMounted で init、onUnmounted で破棄（`gsap.context()`＋`ctx.revert()`）。SPA では後始末必須。
   出典: gsap.com/docs/v3/GSAP/gsap.matchMedia(), greensock gsap-skills
   ※ caveat: matchMedia は GSAP オブジェクトのみ自動 revert（任意の listener は戻り値の cleanup 関数で）。revert は**開始状態**に戻すため `gsap.from()` が opacity:0 にスナップし得る。
7. **テスト:** Vitest が Vue 公式推奨。3スコープ（unit / component＝公開IFで mount・**子は mock しない** / e2e）。`*.spec`/`*.test` 自動検出、**ルート test ディレクトリでも colocate でも可**（現状の `tests/{unit,component}` は妥当）。lifecycle/inject を使う composable は host コンポーネントで wrap してテスト。
   出典: vuejs.org/guide/scaling-up/testing, vitest.dev
8. **barrel files（index.ts 再export）は検証 claim が残らず＝権威的結論なし。** practitioner 警告のみ（tree-shaking 阻害・循環 import リスク）。→ **broad な barrel は避け最小限**を推奨（弱いエビデンス）。
   出典: tkdodo.eu/blog/please-stop-using-barrel-files（blog）

---

## 2. 現状診断（実測）と原則とのギャップ

| # | 所見（実測） | 関連原則 | 評価 |
|---|---|---|---|
| 2.1 | **二重データアクセス**: クリーンアーキ全段を使うのは HomePage の6セクションのみ。**他14ページ/部品は `data/*.ts` を直 import** | §1.2 | ✗ パラダイム並存。最大の構造的負債 |
| 2.2 | DDD 機構（models/usecases/repositories/services/di = 約632行/20ファイル）が事実上 HomePage 専用。`ContentRepository` は実装1つ(`InMemoryContentRepository`)のみ、入替予定なし | §1.2 | ✗ 単一実装IF・静的データを包む repository＝過剰抽象の典型 |
| 2.3 | **死蔵 value-object**: `ExternalUrl`/`FiscalYear` は本番未使用。他VOも entities＋InMemory 内（HomePage 供給）に限定 | §1.2 | ✗ ただし domain ロジック（`ArticleDate.isRecent` 等）は**専用ユニットテスト有**＝価値もある |
| 2.4 | **`@/*` エイリアス設定済みなのに未使用**（`@/`:0件、相対 `../`:115/`./`:20件） | §1.1/§1.3 | ✗ 移動に脆い・設定意図と不一致 |
| 2.5 | **トークン二重定義**: 色が tailwind.config.ts と main.css `:root` の両方。緑が3系統（`#00883f`/`#3ca96c`/インライン`#3ea169`）。テンプレに任意値（`text-[32px]`/`bg-[#f7f7f5]`/`aspect-[…]`）多数 | §1.5 | △ 基盤トークンは良いが不完全・単一ソース化が必要 |
| 2.6 | ページ巨大化はデータ分離で改善済み（Sustainability 595→479 等）。残る >200 行は主にテンプレート markup | §1.3 | △ 子分割は忠実度リスクで慎重に（§7） |
| 2.7 | components は layout/sections/ui に分類済み・命名良好。テスト配置健全 | §1.3/§1.7 | ✓ 維持 |

**結論:** 基盤（Vue3/Vite/Tailwindトークン/テスト/component分類）は健全。**唯一にして最大の構造課題は §2.1〜2.3 の「過剰なドメイン層＋それを半分しか使わない二重構造」**。ここを正すのが構造・保守・修正容易性すべてに最も効く。

---

## 3. 提案する目標構成

### 3.1 設計判断 — なぜ full FSD にしないか
- FSD の価値は**規模に比例**（§1.1）。本プロジェクトは ~23 コンポーネント／10ページの**静的フィデリティクローン**で、共有可変状態もドメインロジックもごく僅か。
- Vue Style Guide は**フラット＋プレフィックス命名を推奨**し、100+ まで入れ子は非推奨（§1.3）。深い feature フォルダは現規模では逆効果。
→ **「FSD-lite（軽い feature 指向）＋ Vue イディオム」のハイブリッド**を採用。レイヤードの良さ（共有 ui/composables）を残しつつ、**コンテンツとドメインを単純化**し、二重構造を解消する。

### 3.2 目標ツリー（現行 → 目標）

```
src/
  app/                      # アプリ起動・ルーティング・全体provider（FSD app 相当）
    App.vue                 ← 現 src/App.vue
    main.ts                 ← 現 src/main.ts
    router/index.ts         ← 現 src/router/
  content/                  # ★静的コンテンツの単一ソース（型付き・振る舞い無し） ← 現 data/
    home.ts                 （HomePage 用データを集約）
    news/{archive.ts, excerpts.ts}
    company.ts business.ts sustainability.ts philosophy.ts
    assets.ts images.ts     （asset() パス解決ヘルパ）
  domain/                   # ★振る舞いを持つ純粋関数/型のみ残す ← 現 models/value-objects を蒸留
    articleDate.ts          （isRecent/format）  statValue.ts（format）
    geoCoordinate.ts storeCount.ts categoryBadge.ts brandName.ts
    presence.ts             ← 現 services/GlobalPresenceService を純関数化
    （削除: externalUrl, fiscalYear＝死蔵）
  components/
    ui/                     # 表示専用・フラット・プレフィックス命名（現状維持）
    layout/                 # TheHeader / TheFooter
    sections/               # ページ別セクション（フラット、page プレフィックス）
  composables/
    useScrollReveal.ts useHeaderScroll.ts useMediaQuery.ts useContactForm.ts
    useSplitReveal.ts       ← SplitReveal.vue のロジック抽出（任意）
    usePhilosophySphere.ts  ← 現 composables/philosophy/sphereState.ts
  directives/reveal.ts
  assets/                   # styles, worldMapPaths, logoPaths（現状維持。main.css は肥大時のみ分割）
  pages/                    # ★薄いルートコンポーネント＝section＋content を組むだけ

  ── 廃止（§4で決定）: di/  repositories/  services/  usecases/  models/entities/
```

対応の要点:
- `data/` → **`content/`**（名実一致。「リポジトリ実装」ではなく素の型付きデータ）。
- `models/value-objects/` → **`domain/`**（振る舞いを持つものだけ純関数で残す。死蔵2件は削除）。
- `di/ repositories/ services/ usecases/ models/entities/` → **廃止**（§4）。
- `sections/` は**フラット維持＋ページプレフィックス**（例 `HomeHero.vue` `HomeNumbers.vue`）で密結合を命名で表現（§1.3、入れ子にしない）。

---

## 4. データ／ドメイン層の再設計（最重要決定）

現状: `Component → useContainer() → UseCase → ContentRepository(IF) → InMemoryContentRepository → entities(VO)`
— これを **6セクションだけ**が通り、**14ページは `data/` 直 import**。

### 選択肢
- **A（推奨）: イディオマティックに統一** — DI/usecase/repository/entities の**配管を撤去**し、全ページ/セクションが `content/`（型付きデータ）を直 import。ドメインの振る舞い（news の recency 判定、stat 整形、presence 集計）は **`domain/` の純粋関数として保持＋既存ユニットテストを移植**。→ 二重構造解消・ファイル激減・Vue イディオム一致・**テスト容易性は維持**。
- **B（保守的）: 上方向に統一** — 14ページも repository/usecase 経由に揃える。一貫はするが、静的コンテンツに ceremony を増やす方向で §1.2 と逆行。非推奨。
- **C: 現状維持** — 二重構造・死蔵・配管が残る。却下。

### 推奨 = A。論拠
- `ContentRepository` は**単一実装・入替予定なし**＝抽象の対価（差し替え可能性）が発生していない（§2.2）。
- Vue 公式は composable＋プレーンモジュールを軽量代替として提示（§1.2）。
- DDD 層の**唯一の実益（テスト可能なドメインロジック）**は、`domain/` の純関数＋そのテストで**より安く**保てる。配管（container/register/IF/usecase class/entities ラップ）は実益に寄与していない。

### Before / After 依存図
```
Before:  page/section ─┬─(6) useContainer→usecase→repoIF→InMemory→entities(VO)
                       └─(14) data/*.ts  直import           ← 二重

After:   page/section ──── content/*.ts（型付きデータ）         ← 一本化
                    └──── domain/*.ts（必要時のみ純関数: isRecent 等）
```

### テスト移行
- `tests/unit/models/*`, `tests/unit/usecases/*`, `tests/unit/services/*` →
  対象を **`domain/` の純関数 I/O テスト**へ読み替え（ロジックは同一＝アサーションほぼ流用可能）。
- component テストは公開IF基準のまま不変（§1.7）。

> 注: A は最も効果が大きいが**最大の改修**。§6 で最終フェーズに置き、**非破壊・段階的**に行う（各セクションを1つずつ content 直結に付け替え、毎回 137 テスト＋build＋目視で確認）。

---

## 5. 保守性コンベンション（適用ルール）

1. **import は `@/` に統一**（設定済み・未使用を是正）。相対 `../../` を排除し移動耐性を上げる。任意で eslint `no-restricted-imports`/import-order で強制。（§1.1/2.4）
2. **デザイントークン単一ソース** = `tailwind.config.ts`。
   - main.css `:root` の色重複を解消（Tailwind を正とし CSS 変数は派生 or 廃止）。
   - 緑3系統を**意味付きトークン**へ（例 `brand-green`=#00883f / `accent-green`=#3ca96c）。インライン `#3ea169` 等は統合。
   - 反復する任意値（`#f7f7f5`/`#f1f8f3`/`88px`/`140px`/`aspect 1140/606` 等）を spacing/color/aspectRatio トークン化し、テンプレの `[#hex]`/`[NNpx]` を撤廃。（§1.5）
   - ⚠ 色置換は**実値を変えない**こと（`rgb(0,0,0)`≠`#231815`。§7）。
3. **コンポーネント分割/命名**: 1ファイル1コンポーネント、**フラット＋プレフィックス**、テンプレートは単純式（ロジックは computed/method）。（§1.3）
4. **重複 markup は @apply でなく Vue コンポーネントで抽出**（既存 `SectionHeading` を全ページで徹底／カード画像コンテナ等を部品化）。`.container-val` のような**レイアウト原子のみ** @apply 許容。（§1.5）
5. **GSAP はアニメ composable に集約**し `gsap.matchMedia()` で reduced-motion／レスポンシブを宣言、`onMounted` init・`ctx.revert()`/`onUnmounted` で破棄。現 `SplitReveal`/`useScrollReveal` を統一。（§1.6）⚠ ただし**発火タイミング/見た目を変えない**こと（§7）。
6. **テスト**: 現 `tests/{unit,component}` 配置を維持（妥当）。CLAUDE.md が言及する `integration/` は実体が無いので「無い」ことを明記 or 追加。ドメイン純関数のテストを充実。（§1.7）
7. **barrel は最小限**。`content/index.ts` のような広域 re-export は作らない（tree-shaking/循環リスク）。現状の小さな barrel は許容。（§1.8）
8. **死蔵コードは継続排除**（`ExternalUrl`/`FiscalYear`、過去の orphan composable 等）。

---

## 6. 段階的移行ロードマップ（非破壊・各段ゲート）— 未実行

各フェーズは独立に**サイト不変**で完結。完了基準 = `vitest 137緑` ＋ `strict tsc 緑` ＋ `build 緑（チャンク不変）` ＋ 主要ページ目視差分ゼロ。低リスク→高効果の順。

| Phase | 内容 | リスク | 効果 |
|---|---|---|---|
| **P1** | 死蔵VO削除（ExternalUrl/FiscalYear）＋ そのテスト整理 | 低 | 即時クリーン |
| **P2** | `@/` エイリアスへ全 import 機械置換（相対→alias、bytes等価） | 低 | 修正容易性↑ |
| **P3** | トークン単一ソース化: 色 `:root` 重複解消・緑/背景/spacing/aspect をトークン化し任意値を置換（**実値不変を保証**） | 中 | 保守性↑（マジック値排除） |
| **P4** | `data/`→`content/` リネーム＋ news を `news/{archive,excerpts}` に整理（import 追従） | 低〜中 | 構造明確化 |
| **P5** | `models/value-objects`→`domain/` 純関数化（振る舞いのみ）。entities 型は content/domain に内包 | 中 | DDD配管の前段 |
| **P6** | **データ層統一（選択肢A）**: 6 HomePage セクションを usecase/DI 経由→`content`+`domain` 直結へ1つずつ付替、`di/ repositories/ usecases/ services/` 撤去。usecase/service テストを domain テストへ移植 | 中〜高 | **二重構造の解消＝最大効果** |
| **P7**（任意） | アニメ composable 統一（matchMedia 化）／main.css の @layer 分割（肥大時） | 中 | 一貫性（見た目不変厳守） |

> P6 は単独で大きいので「セクション単位の小コミット×6＋撤去コミット」に分解。P1〜P4 だけでも構造・保守の体感は大きく改善する。

---

## 7. フィデリティ制約下で「やらないこと」

本リポジトリは本家忠実クローン。次は**サイトを変えるため不可**（過去の整理で確認済みの罠）:
- **テンプレートの過度な子コンポーネント分割**（scoped style / v-reveal / data-sphere でレンダリング差リスク）。データ分離は安全だが markup 分割は要個別検証。
- **inline color → 別トークンへの安易な置換**（`rgb(0,0,0)` と `#231815` は別色）。トークン化は**同一実値**でのみ。
- **`BusinessSection.vue` の local `vReveal` 撤去**（グローバル directive をシャドウし挙動差。死蔵に非ず）。
- **`newsArchive.ts` の手編集/手分割**（`scripts/gen-news-data.mjs` 生成物。スクリプト側を直し再生成）。
- **full FSD ceremony の導入**（現規模では過剰。§3.1）。

---

## 8. 未解決論点（要追加調査 or 設計判断）

リサーチ openQuestions を本リポジトリにマップ:
1. データ層は **A（撤去）/ B（統一）/ Pinia 導入** のどれが最適か — 将来 API 連携や共有可変状態が入る予定があるなら repository/Pinia の価値が出る。**現状の静的前提では A 推奨**だが、ロードマップ上の機能予定で判断が変わる。
2. barrel files の是非（tree-shaking/循環）は権威的結論が無い → 本提案は「最小限」で保守的に倒す。
3. Tailwind `@layer` カスタムCSS と theme トークンと Vue コンポーネントの**境界線**（どれを token / @layer components / component にするか）は設計判断。原則は §5-4（@apply より component）。
4. `domain/` にどのVOを「振る舞い有り」として残すか — 各VOのメソッド実使用を1件ずつ精査して確定（P5 で実施）。

---

### 付録: 主要数値（2026-06-30 実測）
- DDD 機構: models 9f/365L・usecases 7f/186L・repositories 1f/20L・services 1f/16L・di 2f/45L
- データアクセス: usecase経由 6 / `data/`直 import 14
- import: `@/`=0・`../`=115・`./`=20 ／ value-object 死蔵=2（ExternalUrl, FiscalYear）
- 緑トークン=3系統 ／ tests: unit+component（integration 実体なし）

---

## 9. 一括実行プロトコル（P1〜P7 を順に実施するための手順）

> `/compact` または `/clear` 後でも、本節に従えば P1〜P7 を非破壊で実行できる。

**起動コマンド（ユーザがセッションに貼る一文）:**
> 「`docs/architecture-proposal-2026-06.md` の §6 ロードマップ **P1〜P7 を全て**、本書 §9 の実行プロトコルに従って順に実施して。各フェーズは非破壊（サイト不変）で vitest137/strict tsc/build/目視差分で検証し、フェーズ毎にコミット。§7 のやらないことを厳守。ゲートが落ちたら停止して報告して。」

**ブランチ:** develop から `feature/architecture-migration` を切り、フェーズ毎に Conventional Commits でコミット。全完了後に `--no-ff` で develop へマージ（CLAUDE.md 準拠）。

**各フェーズ共通の完了ゲート（DoD）— 全て緑で初めて次へ:**
1. `pnpm vitest run` → 137 緑（ロジック移植フェーズではテスト読み替え後も件数維持/増のみ可）
2. `npx vue-tsc --noEmit` 緑 ＋ `pnpm build` 緑（strict tsc 通過・**チャンクサイズに大変動なし**）
3. 主要ページの目視差分ゼロ（dev server か既存 `scripts/fidelity-diff.mjs`／`compare.mjs`。偽陽性は既知）
4. 緑を確認 → コミット（フェーズ番号と内容を明記）

**安全則（サイト不変の担保）:**
- データ移動・リネームは**バイト等価の機械移動**（`export`付与/import書換のみ）＋ reversibility assert（§本書の実績手法）。
- 色のトークン化は**実値を一切変えない**（`rgb(0,0,0)`≠`#231815`）。置換前後で computed color を確認。
- §7「やらないこと」を厳守（template 過分割／`vReveal`撤去／`newsArchive`手編集／full FSD）。
- **ゲートが落ちたら強行せずそのフェーズで停止し報告**。

**実行順と分解:**
- **P1** 死蔵VO（ExternalUrl/FiscalYear）削除＋関連テスト整理 → commit
- **P2** 全 import を `@/` エイリアスへ機械置換（bytes等価・相対→alias） → commit
- **P3** トークン単一ソース化（色 `:root` 重複解消・緑/背景/spacing/aspect をトークン化し任意値置換、**実値不変**） → commit
- **P4** `data/`→`content/` リネーム＋ news を `news/{archive,excerpts}` へ、import 追従 → commit
- **P5** `models/value-objects`→`domain/` 純関数化（振る舞いのみ・死蔵除外）、entities 型を content/domain に内包、VOテスト→domain純関数テストへ移植 → commit
- **P6** データ層統一（選択肢A）。**6 HomePage セクションを1つずつ** `content`+`domain` 直結へ付替（各 small commit）→ 最後に `di/ repositories/ usecases/ services/` 撤去＋ usecase/service テストを domain テストへ移植（commit）。計 ~7 コミットに分解
- **P7（任意）** アニメ composable 統一（`gsap.matchMedia()` 化）／main.css の @layer 分割。**見た目・発火タイミング不変を最優先**。不安が残れば skip 可とし、その旨報告

**中断・再開:** コミット済み＝完了。中断後は `git log --oneline` で最後に完了したフェーズを確認し、**次の未完フェーズから再開**（本書 §9 を再読すれば手順は同一）。重くなったら都度 `/compact` してよい（doc が残るため手順は失われない）。

**完了報告:** 全フェーズ後、各フェーズの diff 要約・テスト/ビルド結果・チャンクサイズ比較（不変の証跡）・残課題（§8）を提示。

---

## 10. 実施結果（2026-06-30 完了）

`feature/architecture-migration`（`develop` から分岐）にて **P1〜P6 を非破壊で実施・フェーズ毎にコミット**。**P7 は意図的に skip**（理由は後述）。

| Phase | commit | サイト不変の検証 |
|---|---|---|
| P1 死蔵VO削除 | `16a7f95` | build 全チャンクの size+hash がベースラインと完全一致＝死蔵はバンドル未収録 |
| P2 `@/`化(145 specifier/45 files) | `dde2477` | P1ビルドと de-hash 比較。差分は Vue scoped `data-v` 再生成(CSS/属性は同値で対応)＋minifier変数名のみ＝描画不変 |
| P3 トークン化(25クラス) | `a6e3a7f` | 生成CSSのトークン色が原値と完全一致・outline=#00883f。全ページ pixel 差分 9/10ルート 0px、home は hero ズームノイズ(10×17px)のみ |
| P4 `data→content` | `76db6b9` | 9ファイル全て git rename(byte同一)。全ページ pixel 0px(home除く) |
| P5 `domain/`純関数 | `ef599b6` | 加法的(未配線)・tree-shake され build チャンクが P4 と byte 同一 |
| P6 データ層統一(選択肢A) | `a404e39`/`c13535a`/`7ad0c95` | 新selectorと旧usecaseの DTO を deepEqual 照合(全Japanese文字列含む)＋全ページ pixel 0px(home hero除く)。`index.js` -2.78kB |

- **テスト**: 137→131（死蔵VO/usecase/service テストを撤去し、`domain/`・`content/home` テストで振る舞い網羅を維持）。
- **バンドル**: `index.js` 292.96→**290.18kB**（DDD配管除去で -2.78kB）。
- **構造**: `src/{di,repositories,services,usecases,models}` を撤去 → 全ページが `content/` 直結、HomePage は `content/home` selector、振る舞いは `domain/` 純関数。split-brain 解消。
- **検証手法**: 全フェーズで `vitest`＋`strict tsc`＋`build`。加えて P2〜P6 は **Pₙビルド間の全ページ pixel 差分**（offline・reduced-motion・全 interval 固定）で描画同一を実証。home の僅差(<300px)は hero の GSAP Ken Burns ズームの撮影タイミングノイズ（同一ビルド2回撮影の自己ノイズ床と同質、色/構造変更なし）と判定。

### P7 を skip した理由
- 本書で P7 は「**任意・中リスク・見た目/発火タイミング不変を最優先・不安が残れば skip 可**」と規定。
- アニメ composable 統一(`gsap.matchMedia`化)は、本移行で慎重に保護してきた timing 鋭敏なアニメ（hero ズーム・reveal 発火）そのものを書き換える**最高視覚リスク**変更。さらに検証 harness の hero アニメノイズ床により、アニメ変更が pixel 安全だと **P1〜P6 同等の厳密さで証明できない**。
- `main.css` の `@layer` 分割は条件「肥大時」に非該当（164行）。`@layer` 化は CSS カスケード順を変え得る。
- → ハード制約「サイトは変わらない」を最優先し skip。再開時は worktree で1アニメずつ、reduced-motion 固定下で慎重に。

### P7 安全サブセット実施（2026-07-01）
`feature/p7-anim-consolidation`。**見た目・発火タイミング不変の範囲のみ**を実施し、高リスク部は引き続き skip。

- **reduced-motion 判定の単一化**: 6 箇所で重複していた `window.matchMedia('(prefers-reduced-motion: reduce)')` を `src/composables/prefersReducedMotion.ts` に集約し、全 GSAP 利用箇所から import。判定ロジック・評価タイミングは不変（jsdom 安全な optional chaining 形に統一）。これが P7「アニメ composable 統一」の安全な核（§5.5 の集約意図）。
- **`GlobalActionSection` の ScrollTrigger リーク修正**: 地図ドット出現アニメの ScrollTrigger が `onBeforeUnmount` で kill されず SPA ルート離脱時にリークしていた問題を、`useScrollReveal` と同じ後始末パターンで解消。P7「`ctx.revert()`/`onUnmounted` で破棄」目標が狙っていた唯一の実害。TDD（Red→Green、`tests/component/globalActionSection.spec.ts`）。
- **引き続き skip（高リスク・低リターン）**: `gsap.matchMedia()`+`ctx.revert()` への engine 置換は据置。SplitReveal は IO 基盤で first-paint 回帰テスト（`7c69eeb`）が保護しており、`revert()` は開始状態（`opacity:0`）へ戻すため復帰バグ再発リスク。harness で pixel 安全を P1〜P6 同等に証明できない点も §10 当初判断のまま。P7-a（`@layer` 分割）も 158 行で「肥大時」非該当のため skip。
- 検証: `vitest` 133 緑（+2）・strict tsc 緑・`build` 緑。`index.js` 290.18→**289.95kB**（重複クロージャ集約で微減＝挙動不変の傍証）。

### 未実施（任意・将来タスク）
- §3.2 の `app/` ディレクトリ化（`main.ts`/`App.vue`/`router` を `app/` へ集約）は未実施（現状 `src` 直下で実害なし）。
- `content/home.ts` と `content/business.ts` 等のページ間データ重複の整理は別タスク（本移行は behavior-preserving に限定）。
