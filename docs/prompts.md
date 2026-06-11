# Claude Code プロンプト集（コピペ用）

## 🌐 最初に（ブラウザ確認）
```
https://www.valuence.inc/ をブラウザで開いて、トップからフッターまで全セクションのスクショを撮って。CSSの実測値（font-family, font-size, color, spacing）もJSで抽出して。
```

## Phase 1
```
docs/phase1-setup.md を読んで実行して。Conventional Commitで。
```

## Phase 2
```
docs/phase2-models-tdd.md を読んで。t_wada式TDDで。🔴テスト→🟢最小実装→🔵リファクタ。BrandNameから1つずつ。
```

## Phase 3
```
docs/phase3-usecases-tdd.md を読んで。UseCaseはモックRepoでTDD。InMemoryRepoも実データ入りで。DI設定も。
```

## Phase 4
```
docs/phase4-ui-base.md を読んで。まず本家 https://www.valuence.inc/ のヘッダーをブラウザで確認してから実装。
```

## Phase 5
```
docs/phase5-sections.md を読んで。各セクション実装前に本家の該当箇所をブラウザ確認。HeroSectionから順番に。
```

## Phase 6
```
docs/phase6-polish.md を読んで。本家と並べて確認、差分修正、リファクタリング、mainマージ。
```

## 困った時
```
本家 https://www.valuence.inc/ の○○セクションをブラウザで確認して。
```
```
pnpm vitest run が失敗。テスト結果を見て修正して。
```
