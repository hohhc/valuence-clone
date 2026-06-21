# Sprint5 ギャップ監査 — 現行クローン vs 本家 valuence.inc

> 31エージェント並列の敵対的検証監査（2026-06-18）。各セクションで「現行コード読取 → 本家ライブ実測(WebFetch + specs/*/spec.json) → 差異分類 → 敵対的検証」を実施。`docs/teardown-design-animation.md` は s2/s3/s4 リビルド前のためstale。本書が最新。

## サマリー

本クローンは全9セクションの大枠を再現済み（s1〜s4 で IR・Philosophy・Sustainability(VCS)・Contact をリビルド済）。一方で「実装済みだが本家と挙動・データ・レイアウトが異なる」差異が広範に残り、データテーブル類・モーダル・実画像/ロゴ・本家固有のセクション構造に未実装が集中。最も影響が大きいのは (1) Recruit バナーのルート誤配置（ホーム未マウント＋全ルート誤共通描画）、(2) Sustainability の大型データテーブル2点欠落、(3) Company の役員モーダル/沿革タイムライン/グループロゴ欠落。リンクは `href="#"` ダミーが多い。

## 優先度トップ10

| 順位 | セクション | 項目 | 種別 | 深刻度 | 現状→あるべき姿 |
|------|-----------|------|------|--------|-----------------|
| 1 | global / home | Recruit バナーのルート誤配置 | 差異+未実装 | high | ホームで `RecruitCTASection` 未マウント、かつ App.vue で全ルートに誤描画 → ホーム footer 直前のみに表示し View More→/recruit/、サブページから除去 |
| 2 | sustainability | 指標と目標と進捗の大型データテーブル | 未実装 | high | 見出し+1段落のみ → 17マテリアリティ×重点テーマ/指標/中期目標FY27/目標FY30/FY実績 の約2400pxテーブル(pinch-zoom) |
| 3 | sustainability | ステークホルダー・エンゲージメント表 | 未実装 | high | 導入文+画像のみ → ステークホルダー/提供価値/主な対話方法の3列多行テーブル |
| 4 | company | グループ会社カードが写真プレースホルダ | 差異 | high | `img_13..16.webp` → 4社20点のブランドロゴSVG(`public/assets/v/` に存在・未使用) |
| 5 | company | 役員プロフィールモーダル | 未実装 | high | 非インタラクティブ div → `js-modal` で `*_modal.webp` ポートレート+経歴(本家10件稼働) |
| 6 | company | 沿革レイアウト | 差異 | high | 左寄せ2列テーブル → 中央軸の縦タイムライン(年が左x70/右x758交互配置) |
| 7 | philosophy | Value Design Map 球体+人物アイコン | 差異 | high | CSS空リング5重 → 描画球体(`ball-bg_01.png`/`vdm-obj_02.svg`)+人物グリフ(`graph_person.svg`/`vdm-obj_01.svg` DL済・未参照) |
| 8 | philosophy | 各 pillar 本文段落 | 未実装 | high | バッジ+EN+JAタイトルのみ → Purpose/Mission/Core Value 各々の本文コピー追加 |
| 9 | sustainability | Value Creation Story 図のスタイル | 差異 | high | 760px角・破線回転リング → 約1455pxの有機ペンタゴン+5イラスト(`vcs-illust_01..05`)を緑曲線矢印で連結+View Moreピル(破線回転リングは本家に無い) |
| 10 | contact | 単列 vs 2列レイアウト | 差異 | high | 縦積み(centered) → 左列h1'Contact'+右列フォームの2列 |

## セクション別詳細（検証済み）

### global
**差異:** Recruit CTA を全ルート描画(App.vue:16) / メガメニュー・スクロール時ヘッダ背景(クローン不透明 vs 本家 `#headerBg` rgba(255,255,255,0.5)+blur(10px) 単一面) / フッターリンク粒度(カテゴリ集約 vs 個別アンカー) / フッターX `href="#"`→x.com/Valuence_group / 法務リンク4本 `href="#"`→/privacy等 / 言語トグル装飾のみ→EN /en/・JP / / フッター列(4列 vs 7列) / `foot-mark_03` 非リンク→nankatsu-sc.com / ヘッダ検索が装飾→role=search GETフォーム / メガメニューhoverのみ・モバイル入れ子なし / ロゴ綴り(正"Valuence" vs 本家誤"Valuance") / オンロード演出(白覆いsplash vs content slide-up＝本家dead候補)
**検証で否定:** hero上ロゴ色(両者white)、pre-footer Contact CTAバンド(存在せず)

### home
**差異(low):** Companyバンド見出し過大(116px→108.75px/lh87) / EN見出し32px→30px(Business/GlobalAction/News/Group全て) / ピンのパルス単一→::before+::after二重リップル
**未実装:** ホームRecruitバナー(Group〜footer間, high) / News・Groupのスクロールイン `.way`→`.is-active` 1s reveal(med)
**否定:** ピン店舗数常時表示、pre-footer Contact CTA

### company
**差異:** 沿革レイアウト(#6) / グループ写真プレースホルダ(#4) / 沿革サムネ16枚欠落(lightbox zoomはデッド・未確認) / グループhero画像 img_55(1200x497)欠落 / 役員 小林美奈 ポートレート空(`dir_mina_kobayashi.webp` 未使用) / 拠点マップ=テキストのみ vs Google Maps iframe 4種
**未実装:** 役員モーダル(#5) / 企業内アンカーナビ(menuSection #holding等) / 沿革の月別サブエントリ / グループ各社Contactピル(/contact/?company_1..4)
**否定:** hero H1 56.25px(spec一致)

### philosophy
**差異:** VDM球体+人物アイコン(#7) / Missionピラー写真の円形マスク(Purpose/CoreValueは本家も長方形) / 理念3本柱の関係線`philosophy-line.png`+現状バッジ欠落 / Core Valueバッジ169x169(他128)
**未実装:** 各pillar本文段落(#8) / Core Value SVG `philosophy-tx_01.svg`(1129x131,未参照) / Value Mind SVG `philosophy-tx_02.svg`(720x107,未参照) / VDM人物グリフ
**否定:** Value Mindキャプションオーバーレイ(両者overlay)、VDM字間0.66px(一致)

### business
**差異(low):** 全カテゴリ View More が `href="#"`
**未実装(med):** スティッキー・カテゴリタブナビ(Purchasing|Retail|Auction|Real Estate|Cars|Technologies|Sports)
**否定:** バンド全幅bleed、カテゴリEN見出しサイズ(デスクトップ一致)

### news
**差異:** カードサムネ24枚使い回し→記事ごと実画像1:1(high) / タイトル h3/13px/500→h2/14px/700/lh18 / サイドバーTag汎用7件→実ブランド15+件 / レールscrollbar(ネイティブCSS→Swiper-scrollbarドラッグ rgb(60,169,108)) / 上部offset 120px→236px / カードリンク `href="#"`→/news/YYYY/MM/DD/slug/ / View More=フィルタbutton→アーカイブリンク / Archive 'All'欠落・`href="#"`
**未実装:** カード下個別タグ(tagStyle_01/02)+抜粋(データ{date,title}のみ) / Swiperカルーセル(DragScrollbar.vue未マウント)

### ir
**差異:** 右カラム並び順(クローン Stock→4カード→Topics末尾 vs 本家 Topics先頭y867→Stock→4カード, high) / カード画像1ずれ(Stock card ir-img_03 vs 本家Top Message=ir-img_03, Stock=9270j_01.png) / 株価(写真+黒55%+/api/stockライブ vs 静的StockWeather画像 892x252) / 4枚目 img_58 vs ir-img_06 / リンク `href="#"`
**未実装(low):** IR Topics 'View More'→/ir/news/

### sustainability
**差異:** VCS図(#9) / サブナビ7本→10本(#promotionSystem/#corporatePhilanthropy/#esgData欠落) / 総高18650px→26295px / マテリアリティ画像(mm-img_03重ね+img_30欠落) / Governance項目5→7件(人権方針・行動規範) / Basic Policyサークル装飾(フラット vs bg_09.png緑グラデ)
**未実装:** 指標データテーブル(#2) / ステークホルダー表(#3) / VCS 'View More'ピル / 大型図pinch-zoom / ESG Data締め画像 img_62
**否定:** FY25見出し22px、Social6件説、Newsスクロールヒント

### contact
**差異:** 2列レイアウト(#10) / heroサブ'お問い合わせ'表示 vs h1'Contact'のみ / 送信ボタン'確認する'黒ピル vs 薄灰ピル(rgb226+1px枠) / 種類セレクト文言 / 同意文言(リード文+句点) / 必須アスタリスク(緑span vs 黒'*'直付け) / カウンタ'0/250文字以内'→'0文字/250文字以内' / 独自web3forms導入文
**未実装:** 注意事項ブロック(h2'注意事項'+除外案件・通報者データ取扱い, high) / 入力プレースホルダ各種(med)
**否定:** グローバルフッター(描画済)

### recruit
**差異:** 最終 companySphereBnr バナーがRecords内インライン化 vs 独立フルセクション(高さ562・緑球体・白文字・'Company'ピル→/company/, high) / Records見出し背景ウォーターマーク欠落 / 装飾ボール座標近似
**未実装:** Valuence Records 社員写真ギャラリー(`recruit-img_05`〜11 の7 figure, recordZoom reveal, アセット01-04のみ同梱, high) / 緑球体'Company'CTAバナー(companySphereBnr 高さ562, high) / 'Recruit'背景ウォーターマーク見出し
**否定:** Records View More wantedlyリンク(一致)

## Sprint5 推奨スコープ（着手順）

1. **グローバル構造バグ是正**（最優先・低工数/高効果）: `HomePage.vue` に `RecruitCTASection` を Group〜footer 間でマウント＋View More→/recruit/、`App.vue:16` の全ルート共通描画を削除。1コミットで二重バグ解消。
2. **データテーブル/構造の大物**（ページ高ギャップの主因）: Sustainability 指標テーブル→ステークホルダー表→VCS図リビルド(有機ペンタゴン+矢印, 破線回転リング撤去)。Company 沿革タイムライン+月別+16サムネ、役員モーダル、グループのロゴSVG化+img_55+拠点Maps iframe。
3. **Philosophy ビジュアル中核**: VDM球体描画+人物グリフ、各pillar本文、philosophy-tx_01/02.svg、Mission円形マスク、Core Value 169pxバッジ。
4. **Contact 体裁・文言**: 2列化、注意事項ブロック、種類セレクト/同意/カウンタ文言統一、プレースホルダ、送信ボタン薄灰ピル、独自導入文削除。
5. **Recruit 欠落セクション**: companySphereBnr 独立セクション、Records 写真ギャラリー(アセット取得前提)、背景ウォーターマーク。
6. **リンク/ナビ整合（横断）**: News(実サムネ・実タグ・Swiper・実リンク)、IR(右カラム並替=Topics先頭・画像1ずれ・静的StockWeather)、Business(スティッキータブ)、フッター/言語/X/法務の実リンク化。
7. **低優先の磨き込み**: 見出しサイズ微調整、News/Groupスクロールリビール、ピン二重リップル、メガメニューblur統一、pinch-zoom。

各項目は CLAUDE.md の TDD(Red-Green-Refactor) + computedStyle 実測ドリブンで進める。
