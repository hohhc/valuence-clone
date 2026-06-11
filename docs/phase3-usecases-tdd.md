# Phase 3: データ層 + ユースケース TDD

> ブランチ: feature/phase3-usecases-tdd

## DTO定義（src/usecases/dto/）

BusinessCategoryDTO, NewsArticleDTO, StatCategoryDTO, GlobalPresenceDTO, GroupCompanyDTO, HeroSlideDTO

## UseCase TDD

各UseCase: モックリポジトリ → execute() → DTO変換テスト

| UseCase | テストポイント |
|---------|-------------|
| GetBusinessCategories | BrandName→nameJa/nameEn分解, count一致 |
| GetGlobalPresence | svgX/svgY計算済み, totalLocations, totalCountries |
| GetRecentNews | date→フォーマット済み文字列, isRecent判定 |
| GetCorporateStats | amount/decimals/suffix保持 |
| GetGroupCompanies | DTO変換 |

## InMemoryRepository + 静的データ

### ビジネス8カテゴリ
Purchasing(3): NANBOYA, BRAND CONCIER, HAKKOUDO
Retail(1): ALLU
Auction(3): STAR BUYERS AUCTION, THE EIGHT AUCTION, ALLU AUCTION
Repair(1): 修理工房なんぼや
Real Estate(1): なんぼや不動産
Cars(1): Valuence AUTOMOTIVE
Technologies(2): helpmeee!情シス!!, helpmeee!KEIKO
Sports(2): HATTRICK, Valuence INFINITIES

### 拠点16ヶ国
Japan(5+131+8=144), Korea(2), Philippines(5), Hong Kong(4), Thailand(2), Singapore(4), Indonesia(20), UAE(2), Saudi Arabia(1), Turkey(2), France(2), Nigeria(1), Mauritius(1), Qatar(3), England(0), US(0)

### 統計6項目
Net Sales 84.8B / Locations 188 / Countries 14 / Employees 1,124 / Age 31.5 / Female 47.8%

## DI設定

src/di/container.ts: InjectionKey定義
src/di/register.ts: provide一括登録
src/main.ts: registerDependencies(app)

## 完了

```bash
pnpm vitest run
git checkout develop && git merge --no-ff feature/phase3-usecases-tdd
```
