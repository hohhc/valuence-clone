# Valuence Clone — 開発ルール

## ブラウザ確認（実装前に必ず実施）
- 実装前に https://www.valuence.inc/ をブラウザツールで開いてスクショを撮る
- 各セクション実装時に本家サイトの該当箇所と見比べて忠実に再現する
- CSS値は推測せず、JavaScriptでcomputedStyleを抽出して確認する

## 開発手法: TDD（t_wada式 Red-Green-Refactor）
- テストを先に書く。必ず失敗を確認してから実装する
- 仮実装 → 三角測量 → 明白な実装 の順で進める
- リファクタリングはグリーンの時だけ

## Git
- ブランチ: feature/phase{N}-xxx から develop にマージ
- コミット: Conventional Commits 厳守
  - test: テスト追加（Redフェーズ）
  - feat: 機能実装（Greenフェーズ）
  - refactor: 構造改善（Refactorフェーズ）

## テスト
- pnpm vitest run で全テスト実行
- ウォッチモード: pnpm vitest watch
- テストファイル: tests/{unit,integration,component}/**/*.spec.ts

## 技術スタック
- Vue 3 + TypeScript + Vite
- Tailwind CSS
- GSAP (ScrollTrigger, Timeline)
- vitest + @vue/test-utils

## フォント（実測値）
- Inter + Noto Sans JP（サイト全体で統一）
- ヒーロータイトル: 101.25px / weight 700 / line-height 81px
- セクションタイトル: 69.12px / weight 700
- ヒーローサブ: 22.5px / weight 400 / line-height 35.36px
- Contactボタン: 14px / pill型 185x45px / border-radius 100px

## カラー（実測値）
- テキスト: #231815（茶寄り黒、rgb(35,24,21)）
- セカンダリ: #595757
- アクセント: #00883f（グリーン — 地図ドット・プログレスバー）
- 背景: #ffffff（純白）

## リファクタリング
- 200行超えファイル → 分割
- 20行超え関数 → メソッド抽出
- 同じコード2箇所 → 共通化
- any型 → 禁止
- マジックナンバー → 定数化
