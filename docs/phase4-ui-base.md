# Phase 4: UI基盤

> ブランチ: feature/phase4-ui-base
> ⚠️ 実装前に本家サイトをブラウザで確認すること

## CSS（実測値）

Google Fonts: Inter(400,500,700) + Noto Sans JP(400,500,700)
body: font-family: Inter, "Noto Sans JP", sans-serif; color: #231815;
背景: #ffffff

## Composables（テスト可能部分はTDD）

- useScrollTrigger: fadeInUp, staggerIn, parallax
- useCountUp: 0→目標値カウントアップ（StatValue.format()連携）
- useHeaderScroll: 透過→白, show/hide
- useSlider: clip-pathスライダー制御
- useMediaQuery: isMobile/isTablet/isDesktop

## TheHeader.vue

本家確認ポイント: ヘッダー高さ, ナビ項目, スクロール変化タイミング

PC: [Logo] [Company][Philosophy][Business][News][IR][Sustainability][Recruit] [Contact pill] [JP|EN] [🔍]
- ヒーロー上: 透過+白テキスト+白ボーダー
- スクロール後: 白背景+#231815テキスト+黒ボーダー
- ↓非表示 / ↑再表示

SP(<1024px): ハンバーガー

## TheFooter.vue

ロゴ + 6カラムリンク + パートナーロゴ + X + © Valuence Holdings Inc.

## 完了

```bash
pnpm vitest run
git checkout develop && git merge --no-ff feature/phase4-ui-base
```
