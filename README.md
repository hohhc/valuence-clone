# Valuence Clone

[valuence.inc](https://www.valuence.inc/) のトップページを Vue 3 + TypeScript で再現したクローン。

## 技術スタック

- Vue 3 + TypeScript + Vite
- Tailwind CSS（実測カラー/フォントをトークン化）
- GSAP（ScrollTrigger / clip-path スライダー / Ken Burns / カウントアップ）
- Vitest + @vue/test-utils（t_wada 式 TDD）

## アーキテクチャ（クリーンアーキテクチャ）

```
src/
  models/         値オブジェクト・エンティティ（StatValue, BrandName, GeoCoordinate, ...）
  services/       ドメインサービス（GlobalPresenceService）
  repositories/   リポジトリ境界（ContentRepository インターフェース）
  data/           InMemoryContentRepository（実データ）+ 画像ヘルパー
  usecases/       ユースケース + DTO（UI はここだけに依存）
  di/             InjectionKey による DI コンテナ
  composables/    GSAP/スクロール/メディアクエリ等の再利用ロジック
  components/
    layout/       TheHeader / TheFooter
    sections/     Hero, Philosophy, Business, Company, GlobalAction, Numbers, News, Group, RecruitCTA
    ui/           SectionHeading, CountUpNumber, PageLoader, BaseLogo
```

## セクション構成

Hero（clip-path スライダー + Ken Burns + リアルタイム日時）→ Philosophy → Business（8タブ切替）
→ Company（パララックス）→ Global Action（世界地図 + 拠点ドット + ツールチップ）
→ Numbers（カウントアップ）→ News（横スクロール + プログレスバー）→ Group（横スクロール）
→ Recruit（パララックス CTA）→ Footer

## コマンド

```bash
pnpm install      # 依存インストール
pnpm dev          # 開発サーバー
pnpm test         # 全テスト実行（vitest run）
pnpm build        # 型チェック + 本番ビルド
pnpm preview      # ビルド結果のプレビュー
```

## 注記

- 写真素材は本家のものを利用できないため、シード固定のプレースホルダー画像で代替している
  （`src/data/images.ts`）。差し替えるとそのまま本番画像に対応可能。
- `prefers-reduced-motion` 対応済み（アニメーション無効化）。
- 世界地図は equirectangular 図法の簡略シルエット。拠点ドットは緯度経度から座標計算。
