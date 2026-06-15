# 完全ライブ化（B）— 残り2手だけ

ローカルでは API が無いためフォールバック（株価＝直近スナップショット、ニュース＝記録データ）。
Vercel にデプロイすると `/api/*` のサーバーレス関数が動き、**本物のライブ**になります。

実装済み:

- `api/stock.js` … 東証9270のライブ株価（Yahoo Finance をサーバー側取得しCORS回避）→ IRページに表示
- `api/news.js` … 本家RSS(`/feed/`)をサーバー側取得 → Newsページがライブ記事に。カテゴリ絞り込みはクライアントで動作
- `src/pages/ContactPage.vue` … お問い合わせフォーム（Web3Forms 経由で hayatonakashima0901@gmail.com に届く）
- `vercel.json` … SPA フォールバック（`/api/*` 以外は index.html）

## あなたしかできない2手

### 1. Web3Forms のアクセスキー取得（フォーム送信用）

1. https://web3forms.com を開く
2. メール欄に **hayatonakashima0901@gmail.com** を入力して "Create Access Key"
3. 届いたメールのアクセスキーをコピー
4. 設定（どちらか）:
   - 簡単: `src/pages/ContactPage.vue` の `'YOUR_WEB3FORMS_ACCESS_KEY'` をキーに置換
   - 推奨: 環境変数 `VITE_WEB3FORMS_KEY` に設定（Vercel の Project → Settings → Environment Variables）

### 2. Vercel にデプロイ

```bash
npm i -g vercel          # 未導入なら
vercel login             # ブラウザでログイン
vercel                   # プレビューデプロイ（プロンプトはデフォルトでOK）
vercel --prod            # 本番デプロイ
```

- Vercel は Vite + `/api` 関数を自動検出します。
- 環境変数 `VITE_WEB3FORMS_KEY` を Vercel に登録（`vercel env add VITE_WEB3FORMS_KEY` でも可）。
- デプロイ後、`/api/stock`・`/api/news` が応答 → IRは**ライブ株価**、Newsは**ライブRSS**、Contactは**実送信**。

## 動作確認（デプロイ後）

- `https://<your-app>.vercel.app/ir` … 株価に "LIVE" 表示＋実値
- `https://<your-app>.vercel.app/news` … 最新記事＋カテゴリ絞り込み
- `https://<your-app>.vercel.app/contact` … 送信 → あなたのGmailに届く
