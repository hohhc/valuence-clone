// 本家 /news/news-pickup/ から実抽出した全記事(カテゴリ別)。ローカル/オフライン時のフォールバック。
export interface NewsRow { date: string; title: string }
export interface NewsGroup { cat: string; items: NewsRow[] }
export const NEWS_GROUPS: NewsGroup[] = [
  {
    "cat": "プレスリリース",
    "items": [
      {
        "date": "2026.06.08",
        "title": "【6月】「HATTRICK」プレスリリース配信情報"
      },
      {
        "date": "2026.06.05",
        "title": "Valuence INFINITIES、ダンスバトルイベント「BATTLE INFINITIES」をマルイファミリー溝口にて開催！"
      },
      {
        "date": "2026.06.05",
        "title": "バリュエンス、シンガポールで ブランド買取「ALLU Raffles Place」をオープン！"
      },
      {
        "date": "2026.05.29",
        "title": "【5月】「HATTRICK」プレスリリース配信情報"
      },
      {
        "date": "2026.05.26",
        "title": "バリュエンス、フランスにてブランド買取「ALLU Boulogne-Billancourt」をオープン！"
      },
      {
        "date": "2026.05.22",
        "title": "バリュエンス、『キャプテン翼』IPを活用した、MLSカップ6度の優勝を誇る「LA Galaxy」とコラボレーションが決定！"
      },
      {
        "date": "2026.05.18",
        "title": "Valuence INFINITIES、26-27 SEASON 新メンバーオーディションを開催！"
      },
      {
        "date": "2026.05.18",
        "title": "バリュエンス、「ＪリーグオールスターDAZNカップ」のシルバーパートナーに就任！"
      },
      {
        "date": "2026.05.12",
        "title": "バリュエンス、BtoBオークション向け決済サービス「Auction Pay」をペンギントレードへ提供開始"
      },
      {
        "date": "2026.05.01",
        "title": "明石家さんまさんが出演する新CMを5月4日より全国放映 「さんまさん初ご来店」篇・「笑顔の査定室」篇を公開"
      }
    ]
  },
  {
    "cat": "お知らせ",
    "items": [
      {
        "date": "2026.05.29",
        "title": "インドネシアでブランド買取 「ALLU Surabaya Telkom Merr Landmark」をオープン！"
      },
      {
        "date": "2026.05.29",
        "title": "インドネシアでブランド買取 「ALLU Surabaya Tunjungan Plaza」を移転・リニューアルオープン！"
      },
      {
        "date": "2026.05.20",
        "title": "なんぼや 中央林間東急スクエア店が5月27日（水）にオープン！"
      },
      {
        "date": "2026.05.18",
        "title": "フィリピンにブランド買取「ALLU Cebucity」をオープン！"
      },
      {
        "date": "2026.04.15",
        "title": "なんぼや 名古屋サカエチカ店が4月20日（月）にオープン！"
      },
      {
        "date": "2026.04.03",
        "title": "「スポーツチーム・アスリート向け総合展 -Japan Sports Week-」に代表・嵜本晋輔が登壇します"
      },
      {
        "date": "2026.03.19",
        "title": "「ALLU AUCTION」第8回大会を2026年7月26日に開催決定！"
      },
      {
        "date": "2026.03.18",
        "title": "なんぼや 東急プラザ戸塚店が3月25日（水）にオープン！"
      },
      {
        "date": "2026.02.27",
        "title": "トルコにブランド買取「ALLU Ankara Store」をオープン！"
      },
      {
        "date": "2026.02.20",
        "title": "フィリピンにてブランド買取「ALLU（アリュー）」の買取ポップアップイベントを開催！"
      }
    ]
  },
  {
    "cat": "メディア掲載",
    "items": [
      {
        "date": "2025.08.01",
        "title": "代表・嵜本晋輔がフジテレビ「明石家さんまと日本の社長」に出演します"
      },
      {
        "date": "2025.06.26",
        "title": "NEXT STORIESにデュアルキャリア社員 川瀬のインタビューが掲載されました"
      },
      {
        "date": "2025.02.04",
        "title": "KOSÉ SPORTS BEAUTYにValuence INFINITIESのメンバー・HIRO10の対談インタビューが掲載されました"
      },
      {
        "date": "2024.12.24",
        "title": "「NHK NEWS おはよう日本」にValuence INFINITIESのHIRO10が出演！"
      },
      {
        "date": "2024.11.19",
        "title": "フジテレビ「R4 STREET DANCE」のシーズン2にValuence INFINITIESのMAKOがレギュラー出演！"
      },
      {
        "date": "2024.11.08",
        "title": "メディア掲載｜TBSテレビ「櫻井・有吉THE夜会」に、なんぼやが査定で協力しました"
      },
      {
        "date": "2024.10.07",
        "title": "TBS「その道のプロが選ぶ本当のNo.1プロフェッショナルランキング」にValuence INFINITIESの HIRO10が生出演！"
      },
      {
        "date": "2024.09.17",
        "title": "メディア掲載｜テレビ東京「所さんの学校では教えてくれないそこんトコロ！」に、なんぼやが査定で協力しました"
      },
      {
        "date": "2024.07.23",
        "title": "フジテレビ「R4 STREET DANCE」にValuence INFINITIESの MAKOがレギュラー出演！"
      },
      {
        "date": "2023.06.16",
        "title": "バリュエンス、阪急うめだ本店の期間限定イベント「GOOD VIBE FROM SEA ～海からひろがるクリエーション～」にてアップサイクルブースを出展中"
      }
    ]
  }
]
