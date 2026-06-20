/**
 * 本家 valuence.inc/company/ から実測抽出した構造化データ（2026-06-21）。推測・創作なし。
 */

// 企業内アンカーナビ（menuSection）
export const COMPANY_NAV: { label: string; href: string }[] = [
  { label: 'Corporate Information', href: '#holding' },
  { label: 'CEO', href: '#ceo' },
  { label: 'Directors', href: '#directors' },
  { label: 'History', href: '#history' },
  { label: 'Global Action', href: '#globalAction' },
  { label: 'Valuence in Numbers', href: '#vin' },
  { label: 'Group', href: '#group' },
]

export interface Director {
  ja: string
  en: string
  role: string
  img: string
  bio: [string, string][] // [年月, 内容]
}

// 役員（10名）— 経歴はクリックでモーダル表示
export const DIRECTORS: Director[] = [
  {
    ja: '嵜本 晋輔', en: 'Shinsuke Sakimoto', role: '代表取締役', img: 'dir_shinsuke_sakimoto.webp',
    bio: [
      ['2004年6月', '株式会社MKSコーポレーション(現 株式会社ドロキア・オラシイタ)常務取締役'],
      ['2011年12月', '株式会社SOU（現 当社）設立 代表取締役（現任）'],
      ['2014年11月', 'SFプロパティマネジメント合同会社 (現 SFプロパティマネジメント株式会社)設立 代表社員（現 代表取締役）（現任）'],
      ['2019年11月', '株式会社SOU Technologies（現 バリュエンステクノロジーズ株式会社）取締役（現任）'],
      ['2021年3月', 'バリュエンスベンチャーズ株式会社 代表取締役（現任）'],
      ['2021年8月', '株式会社南葛SC 取締役（現任）'],
      ['2023年12月', 'バリュエンスジャパン株式会社 代表取締役'],
      ['2025年9月', 'バリュエンスジャパン株式会社 取締役（現任）'],
    ],
  },
  {
    ja: '六車 進', en: 'Susumu Muguruma', role: '取締役', img: 'dir_susumu_muguruma.webp',
    bio: [
      ['1996年4月', 'オリンパス株式会社 入社'],
      ['2004年1月', 'ソニー株式会社（現 ソニーグループ株式会社）入社'],
      ['2018年9月', '株式会社SOU（現 当社）入社 海外事業本部長 兼 海外事業戦略部長'],
      ['2019年6月', 'Star Buyers Limited（現 ALLU Hong Kong Limited）Representative Director（現任）'],
      ['2020年9月', 'バリュエンスジャパン株式会社 代表取締役'],
      ['2020年11月', '当社 取締役'],
      ['2023年12月', 'バリュエンスジャパン株式会社 取締役（現任）'],
      ['2025年9月', '当社 取締役 兼 海外事業室長（現任）'],
    ],
  },
  {
    ja: '佐藤 慎一郎', en: 'Shinichiro Sato', role: '取締役', img: 'dir_shinichiro_sato.webp',
    bio: [
      ['1993年4月', '株式会社大和総研 入社'],
      ['2000年4月', 'マネックス証券株式会社 入社'],
      ['2015年1月', '株式会社デジタルガレージ 入社'],
      ['2020年5月', '当社入社 経営管理本部長'],
      ['2020年9月', 'バリュエンスジャパン株式会社 取締役（現任）'],
      ['2020年11月', '当社 取締役 兼 執行役員 兼 コーポレートストラテジー本部長'],
      ['2021年2月', '当社 取締役 兼 社長室長（現任）'],
      ['2021年3月', 'バリュエンスベンチャーズ株式会社 取締役（現任）'],
      ['2021年9月', 'バリュエンステクノロジーズ株式会社 取締役（現任）'],
      ['2025年10月', 'Valuence International Limited Director（現任）'],
    ],
  },
  {
    ja: '冨田 光俊', en: 'Mitsutoshi Tomita', role: '取締役', img: 'dir_mitsutoshi_tomita.webp',
    bio: [
      ['2005年4月', '株式会社ＵＦＪ銀行（現 株式会社三菱ＵＦＪ銀行）入社'],
      ['2015年5月', 'JPMorgan Chase Bank, N.A. 入社'],
      ['2018年9月', '株式会社bitFlyer 入社'],
      ['2020年9月', '当社入社 バリュエンスジャパン株式会社 新規事業推進本部長'],
      ['2021年9月', 'バリュエンスジャパン株式会社 執行役員 兼 新規事業本部長'],
      ['2022年9月', 'バリュエンスジャパン株式会社 執行役員 兼 買取事業本部長'],
      ['2024年6月', 'バリュエンステクノロジーズ株式会社 取締役'],
      ['2024年9月', 'バリュエンスジャパン株式会社 取締役 兼 執行役員 兼 営業本部長'],
      ['2024年11月', '当社 取締役（現任）'],
      ['2025年9月', 'バリュエンスジャパン株式会社 代表取締役 兼 営業本部長（現任）'],
    ],
  },
  {
    ja: '髙見 健多', en: 'Kenta Takami', role: '取締役（常勤監査等委員）', img: 'dir_kenta_takami.webp',
    bio: [
      ['2007年1月', 'PwCあらた監査法人 （現 PwC Japan有限責任監査法人）入所'],
      ['2012年2月', 'オリックス・ファシリティーズ株式会社 入社'],
      ['2018年2月', '株式会社SOU（現 当社）入社 内部監査室長'],
      ['2020年9月', 'バリュエンスジャパン株式会社 監査役（現任）バリュエンステクノロジーズ株式会社 監査役（現任）'],
      ['2020年11月', '当社 取締役 常勤監査等委員（現任）'],
    ],
  },
  {
    ja: '夫馬 賢治', en: 'Kenji Fuma', role: '社外取締役', img: 'dir_kenji_fuma.webp',
    bio: [
      ['2004年4月', '株式会社リクルートエイブリック（現 株式会社リクルート）入社'],
      ['2013年7月', '株式会社ニューラル設立 代表取締役CEO（現任）'],
      ['2019年7月', '一般財団法人サンダーバードグローバル経営大学院教育財団 評議員（現任）'],
      ['2020年6月', '特定非営利活動法人ウォーターエイドジャパン 理事（現任）'],
      ['2021年2月', '公益社団法人日本プロサッカーリーグ 特任理事（現任）'],
      ['2021年11月', '当社 社外取締役（現任）'],
      ['2022年3月', '一般社団法人MASHING UP 理事（現任）'],
      ['2022年7月', '信州大学グリーン社会協創機構 特任教授（現任）'],
      ['2023年7月', 'AGBIOTECH株式会社 社外取締役（現任）'],
      ['2023年10月', '一般社団法人資源循環推進協議会 理事（現任）'],
      ['2024年6月', '株式会社T&Dホールディングス 社外取締役（現任）'],
    ],
  },
  {
    ja: '平原 依文', en: 'Ibun Hirahara', role: '社外取締役', img: 'dir_ibun_hirahara.webp',
    bio: [
      ['2017年4月', 'ヤンセンファーマ株式会社 入社'],
      ['2019年6月', 'World Road株式会社設立 共同代表'],
      ['2021年11月', 'HI合同会社設立 代表（現任）'],
      ['2022年5月', '三井住友海上火災保険株式会社 社外アドバイザー（現任）'],
      ['2022年8月', '一般財団法人ピースコミュニケーション財団 評議員（現任）'],
      ['2023年7月', '一般財団法人みらいエデュテインメント財団 理事（現任）'],
      ['2023年11月', '当社 社外取締役（現任）'],
      ['2024年6月', '株式会社アミューズ 社外取締役（現任）'],
    ],
  },
  {
    ja: '蒲地 正英', en: 'Masahide Kamachi', role: '社外取締役（監査等委員）', img: 'dir_masahide_kamachi.webp',
    bio: [
      ['2005年11月', '税理士法人中央青山（現 PwC税理士法人）入所'],
      ['2009年9月', '公認会計士登録'],
      ['2014年12月', '税理士登録'],
      ['2016年11月', '蒲地公認会計士事務所設立 代表（現任）税理士法人カマチ 代表社員（現任）株式会社ＳＯＵ（現 当社）社外取締役'],
      ['2017年1月', '株式会社will consulting 代表取締役（現任）'],
      ['2017年3月', '株式会社メドレー 社外監査役（現任）'],
      ['2019年11月', '株式会社ＳＯＵ（現 当社） 社外取締役 監査等委員（現任）'],
      ['2023年3月', '株式会社ポピンズ 社外取締役 監査等委員（現任）'],
      ['2023年4月', '学校法人グロービス経営大学院大学 専任教授（現任）'],
    ],
  },
  {
    ja: '後藤 高志', en: 'Takashi Goto', role: '社外取締役（監査等委員）', img: 'dir_takashi_goto.webp',
    bio: [
      ['2004年10月', '弁護士登録 森・濱田松本法律事務所 入所'],
      ['2008年7月', '末吉総合法律事務所（現 潮見坂綜合法律事務所）入所'],
      ['2010年1月', '同事務所 パートナー（現任）'],
      ['2017年9月', 'マシンラーニング・ソリューションズ株式会社 社外取締役（現任）'],
      ['2017年11月', '株式会社ＳＯＵ（現 当社）社外監査役'],
      ['2018年3月', 'エッジインテリジェンス・システムズ株式会社 社外取締役（現任）'],
      ['2018年5月', 'Langsmith株式会社 代表取締役（現任）'],
      ['2019年3月', '株式会社ラーニングエージェンシー （現 ALL DIFFERENT株式会社）社外監査役（現任）'],
      ['2019年11月', '株式会社ＳＯＵ（現 当社） 社外取締役 監査等委員（現任）'],
      ['2024年6月', '株式会社LTV-X 社外取締役 監査等委員（現任）'],
    ],
  },
  {
    ja: '小林 美奈', en: 'Mina Kobayashi', role: '社外取締役（監査等委員）', img: 'dir_mina_kobayashi.webp',
    bio: [
      ['2009年12月', '弁護士登録'],
      ['2010年1月', '森・濱田松本法律事務所 入所'],
      ['2014年6月', 'ニューヨーク州弁護士登録'],
      ['2015年7月', '古賀総合法律事務所 入所'],
      ['2019年5月', '公益財団法人日本腎臓財団 評議員（現任）'],
      ['2020年1月', '医療法人社団天太会 倫理審査委員会 委員（現任）'],
      ['2021年3月', '東海道リート・マネジメント株式会社 コンプライアンス委員（現任）'],
      ['2022年8月', '日本弁護士連合会 国際室嘱託（現任）'],
      ['2024年4月', '一般社団法人ビジネスと人権対話救済機構 リーガル・マネジャー（現任）'],
      ['2024年8月', '株式会社LATRICO 非常勤監査役（現任）'],
      ['2025年1月', '弁護士法人ANSWERZ 入所（現任）'],
      ['2025年11月', '当社 社外取締役 監査等委員（現任）'],
    ],
  },
]

export interface GroupOffice {
  name: string
  address: string
  map: string
}
export interface GroupCompany {
  id: string
  name: string
  logo: string
  contactQuery: string // /contact/?company_N
  description: string
  brandLogos: string[]
  subsidiaries?: string[]
  offices: GroupOffice[]
}

const MAP_MA5 =
  'https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d6483.101958653311!2d139.711557!3d35.663433000000005!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x60188b9592817e65%3A0x5ab5f75f8de6e266!2sMA5!5e0!3m2!1sja!2sjp!4v1691126277606!5m2!1sja!2sjp'
const MAP_SAMEZU =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3244.0837312207095!2d139.7450145!3d35.6010011!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x601861d9acd899f5%3A0xa3123c5627776e19!2z44CSMTQwLTAwMTIg5p2x5Lqs6YO95ZOB5bed5Yy65Yud5bO277yR5LiB55uu77yR4oiS77yR!5e0!3m2!1sja!2sjp!4v1696569842244!5m2!1sja!2sjp'
const MAP_OSAKA =
  'https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d6560.06794993617!2d135.495007!3d34.704323!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6000e68e7b61e4b1%3A0xf99a06ff5a48f38b!2z44Kw44Op44Oz44OV44Ot44Oz44OI5aSn6ZiqIOOCv-ODr-ODvEE!5e0!3m2!1sja!2sjp!4v1691126937885!5m2!1sja!2sjp'
const MAP_HK =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3691.474779894485!2d114.16541807705467!3d22.297876979688407!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x340400f2abb61b53%3A0x5cb8a322a05eedb1!2sTower%205%2C%20The%20Gateway!5e0!3m2!1sja!2sjp!4v1728615034037!5m2!1sja!2sjp'

// グループ会社（4社）— ブランドロゴ・拠点(Google Maps)付き
export const GROUP_COMPANIES: GroupCompany[] = [
  {
    id: 'group_01', name: 'バリュエンスジャパン株式会社', logo: 'logo-valuance-japan_02.svg', contactQuery: 'company_1',
    description: 'ブランド買取「なんぼや」「BRAND CONCIER」、BtoBネットオークション「STAR BUYERS AUCTION」、プレオウンド・ブランドショップ「ALLU」を運営し、日本国内でのブランド品、時計、宝石、貴金属などのリユース事業をコアに、不動産・自動車などの実物資産についても取り扱っております。',
    brandLogos: ['logo-nanboya_02.svg', 'logo-brandconcier_02.svg', 'logo-hakkoudou_02.png', 'logo-allu_02.svg', 'logo-nanboya-repair_01.svg', 'logo-allu-auction_02.svg', 'logo-sba_02.svg', 'logo-tea_02.svg', 'logo-nanboya-hudousan_02.svg', 'logo-valuence-automotive_02.svg', 'logo-hattrick_02.svg', 'logo-infinities_02.svg'],
    offices: [
      { name: 'Tokyo Head Office', address: '〒107-0062 東京都港区南青山5-6-19 MA5', map: MAP_MA5 },
      { name: 'Tokyo Samezu Office', address: '〒140-0012 東京都品川区勝島1-1-1 東京SRC A棟8階', map: MAP_SAMEZU },
      { name: 'Osaka Office', address: '〒530-0011 大阪府大阪市北区大深町4-20 グランフロント大阪 タワーA 16階', map: MAP_OSAKA },
    ],
  },
  {
    id: 'group_02', name: 'ALLU Hong Kong Limited', logo: 'logo-allu-hk.png', contactQuery: 'company_2',
    description: '香港でのブランド買取「ALLU」や「STAR BUYERS AUCTION 香港」の運営のほか、シンガポール、アメリカ、フランス、上海、UAEのグループ企業と連携を取り、各国での「ALLU」の展開やオークションパートナーの開拓を担っています。',
    brandLogos: ['logo-allu_02.svg', 'logo-sba_02.svg'],
    subsidiaries: ['ALLU USA Inc.', 'ALLU Europe S.A.S.', 'ALLU Shanghai Co.,Ltd.', 'ALLU SGP PTE. LTD.', 'ALLU MEA TRADING L.L.C'],
    offices: [
      { name: 'Head Office', address: 'Unit A110, 16/F, Tower 5, The Gateway Harbour City, Kowloon, Hong Kong', map: MAP_HK },
    ],
  },
  {
    id: 'group_03', name: 'バリュエンステクノロジーズ株式会社', logo: 'logo-valuance-technologies_01.svg', contactQuery: 'company_3',
    description: 'バリュエンスグループ全体の膨大な取引データを集約する「Valuence Brain」の各システムを構築。ブランド品のAI査定なども開発し、外部企業のAI導入支援も行っています。',
    brandLogos: ['logo-keiko_02.svg', 'logo-helpmeee_02.svg'],
    offices: [
      { name: 'Tokyo Head Office', address: '〒107-0062 東京都港区南青山5-6-19 MA5', map: MAP_MA5 },
    ],
  },
  {
    id: 'group_04', name: 'バリュエンスベンチャーズ株式会社', logo: 'logo-valuance-ventures_01.svg', contactQuery: 'company_4',
    description: 'バリュエンスグループと同じ志を持つ企業の成長と育成を促進していきます。',
    brandLogos: [],
    offices: [
      { name: 'Tokyo Head Office', address: '〒107-0062 東京都港区南青山5-6-19 MA5', map: MAP_MA5 },
    ],
  },
]
