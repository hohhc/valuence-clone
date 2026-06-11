# Phase 6: 仕上げ

> ブランチ: feature/phase6-polish + refactor/final-cleanup + perf/optimization

## 1. ページロードアニメーション
0s白オーバーレイ → 0.5sロゴfadeIn → 1.5sオーバーレイslideUp → 1.8sヘッダーslideIn → 2sヒーロー開始

## 2. メガメニュー
gsap.timeline: fadeIn→slideDown→stagger linksFadeIn / reverse()で収縮

## 3. SPハンバーガー
フルスクリーンオーバーレイ + アコーディオンサブメニュー

## 4. レスポンシブ
チェック: 375/390/430/768/1024/1280/1440px

## 5. prefers-reduced-motion
アニメーション無効化対応

## 6. 総合リファクタリング（refactor/final-cleanup ブランチ）
コードスメル: 200行超え/20行超え関数/引数3+/ネスト3+/重複/any型/マジックナンバー

## 7. パフォーマンス（perf/optimization ブランチ）
WebP+lazy loading / GSAP lazy:true / font preload / defineAsyncComponent

## 8. 本家との最終比較
⚠️ ブラウザで本家を開いて全セクション並べて確認。差分修正。

## 9. 最終マージ
```bash
pnpm vitest run && pnpm vitest --coverage
git checkout main && git merge --no-ff develop -m "release: v1.0.0"
git tag v1.0.0
```

## チェックリスト
- [ ] ページロード / ヘッダー / メガメニュー / ハンバーガー
- [ ] ヒーローclip-path / Ken Burns / 日時表示
- [ ] タブ切替 / カウントアップ / 世界地図ドット+ツールチップ
- [ ] ニュース・グループ横スクロール / プログレスバー
- [ ] prefers-reduced-motion / Lighthouse > 85
- [ ] 全テストグリーン / Conventional Commits / v1.0.0タグ
