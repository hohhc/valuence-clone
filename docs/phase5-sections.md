# Phase 5: セクション実装

> ブランチ: feature/phase5-sections
> ⚠️ 各セクション実装前に本家の該当箇所をブラウザ確認

## 1. HeroSection（最重要）
100vh / clip-pathスライダー / Ken Burns(scale 1→1.05, 8s)
テキスト: "We are Circular Design Company" 101.25px/700/white
サブ: "幸せがめぐる、デザインを。人生に、地球に。" 22.5px/white
Contact pill(白ボーダー) / 日時ディスプレイ(左下、リアルタイム)
clip-path: ellipse(0%→150%) duration:1.5s ease:power2.inOut

## 2. PhilosophySection
テキスト左+画像右 / "Circular Design for the Earth and Us" / fadeInUp

## 3. BusinessSection（TDDポイント: タブ切替ロジック）
タブ: Purchasing|Retail|Auction|Repair|Real Estate|Cars|Technologies|Sports
3カラムグリッドカード(画像+ロゴ+テキスト) / stagger fadeIn
🔴 タブ切替テスト → 🟢 実装 → 🔵 BusinessTab分離

## 4. CompanySection
フル幅画像 + "Circular Design Company"オーバーレイ + パララックス

## 5. GlobalAction
世界地図SVG(ライトグレー) + ドット(#00883f) + ホバーツールチップ(国名+店舗数)
ドット stagger popin

## 6. NumbersSection（TDDポイント: CountUpNumber）
カウントアップ: 84.8B / 188 / 14 / 1,124 / 31.5 / 47.8%
🔴 useCountUp最終値テスト → 🟢 実装 → 🔵 StatValue.format()委譲

## 7. NewsSection
横スクロールカード / バッジ(プレスリリース等) + 日付 + タイトル + 企業名
プログレスバー(#00883f)

## 8. GroupSection
横スクロール4社カード + プログレスバー

## 9. RecruitCTA
フル幅画像 + "Recruit" + サブテキスト + パララックス

## 完了リファクタリング
200行超え分割 / 共通スタイル抽出 / composable共通化

```bash
pnpm vitest run
git checkout develop && git merge --no-ff feature/phase5-sections
```
