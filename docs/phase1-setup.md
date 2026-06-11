# Phase 1: プロジェクト初期化

> ブランチ: feature/phase1-setup

## 手順

```bash
# Git初期化
git init
git commit --allow-empty -m "chore: initial commit"
git checkout -b develop
git checkout -b feature/phase1-setup

# Vite + Vue3
pnpm create vite . --template vue-ts
pnpm add gsap @vueuse/core
pnpm add -D tailwindcss postcss autoprefixer vitest @vue/test-utils jsdom @vitest/coverage-v8
npx tailwindcss init -p
```

## Tailwind設定（実測値）

tailwind.config.ts:
- colors: val-black(#231815), val-green(#00883f), val-gray(#595757), val-muted(#333333)
- fontFamily: Inter + Noto Sans JP
- fontSize: hero(101.25px/81px), section-title(69.12px)
- borderRadius: pill(100px)

## vitest設定

vitest.config.ts: globals:true, environment:jsdom, include:tests/**/*.spec.ts

## ディレクトリ

```bash
mkdir -p src/{models,services,usecases,repositories,data,di}
mkdir -p src/components/{layout,sections,ui}
mkdir -p src/composables src/assets/styles
mkdir -p tests/{unit/{models,services,usecases},integration,component}
```

## 動作確認テスト

```typescript
// tests/unit/smoke.spec.ts
describe('テスト環境', () => { it('vitest動作', () => { expect(1+1).toBe(2); }); });
```

## 完了

```bash
pnpm vitest run  # グリーン
git add -A && git commit -m "chore: プロジェクト初期化"
git checkout develop && git merge --no-ff feature/phase1-setup
```
