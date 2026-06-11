# Phase 2: モデル層 TDD

> ブランチ: feature/phase2-models-tdd
> pnpm vitest watch tests/unit/models/

## TDDの進め方（全モデル共通）

1. TODOリスト作成
2. 🔴 テスト書く → vitest run → 失敗確認 → git commit -m "test(models): ..."
3. 🟢 最小実装 → vitest run → 成功確認 → git commit -m "feat(models): ..."
4. 🔵 リファクタ → vitest run → 成功維持 → git commit -m "refactor(models): ..."

## BrandName（日英ブランド名）

TODO: 日英生成 / display=英語名 / 空文字拒否 / スペースのみ拒否
三角測量: 仮実装→2つ目のテストで本実装に

## ExternalUrl（外部URL）

TODO: 有効URL生成 / 不正URL拒否 / value取得

## ArticleDate（記事日付）

TODO: Date型生成 / 文字列生成 / format()→"YYYY.MM.DD" / 不正日付拒否

## CategoryBadge（カテゴリ）

TODO: PRESS_RELEASE等の定数 / fromString変換 / 未知文字列フォールバック

## StatValue（統計数値）— 三角測量が効く

TODO: 整数カンマ(1124→"1,124") / 小数(84.8→"84.8") / suffix(47.8→"47.8%") / 途中値フォーマット
三角測量: 🔴 1124→"1,124" → 🟢 仮実装(return "1,124") → 🔴 500→"500"(仮実装壊れる) → 🟢 本実装

## FiscalYear / GeoCoordinate / StoreCount

FiscalYear: format()→"FY8/2025" / 月範囲外拒否
GeoCoordinate: 有効座標 / lat>90拒否 / lng>180拒否 / 境界値OK
StoreCount: total計算 / hasStores判定 / 未指定=0

## GlobalPresenceService（ドメインサービス）

TODO: totalLocations計算 / totalCountries(店舗あり国のみ) / toSvgPosition(経度0→x=中央)

## Entity群（テスト少なめでOK）

BusinessItem, BusinessCategory(count計算), NewsArticle(isRecent), StatItem/StatCategory, CountryPresence, HeroSlide, GroupCompany, Philosophy, CatchCopy

## 完了

```bash
pnpm vitest run  # 全グリーン
git checkout develop && git merge --no-ff feature/phase2-models-tdd
```
