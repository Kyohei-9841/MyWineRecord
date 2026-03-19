# Wine Analyzer API - Cloudflare Worker

OpenAI Vision API を使用してワインラベルから情報を抽出する Cloudflare Worker

## セットアップ

### 1. 依存関係のインストール

```bash
cd cloudflare-worker
npm install
```

### 2. Cloudflare にログイン

```bash
npx wrangler login
```

ブラウザが開くので Cloudflare アカウントでログインしてください。

### 3. OpenAI API キーの設定（初回のみ）

**Cloudflare Dashboard で既に設定済みの場合はスキップしてください。**

#### 方法A: Cloudflare Dashboard（推奨）
1. https://dash.cloudflare.com にアクセス
2. **Workers & Pages** → `wine-analyzer-api` を選択
3. **Settings** → **Variables and Secrets**
4. **Add variable** → **Encrypt** を選択
5. 変数名: `OPENAI_API_KEY`
6. 値: OpenAI API キー（`sk-proj-...`）

#### 方法B: Wrangler CLI
```bash
npx wrangler secret put OPENAI_API_KEY
```

プロンプトが表示されたら、OpenAI API キー（`sk-proj-...`）を入力してください。

#### 設定確認
```bash
npx wrangler secret list
```

`OPENAI_API_KEY` が表示されれば設定完了です。

## デプロイ

### 本番環境へデプロイ

```bash
npm run deploy
```

または

```bash
npx wrangler deploy
```

デプロイが完了すると、以下の URL でアクセス可能になります：
```
https://wine-analyzer-api.ibanyohei.workers.dev
```

### ローカル開発

```bash
npm run dev
```

ローカルで Worker を起動し、`http://localhost:8787` でテストできます。

**注意:** ローカル開発時は `.dev.vars` ファイルに環境変数を設定してください：

```bash
# .dev.vars
OPENAI_API_KEY=sk-proj-your-key-here
```

## ログの確認

```bash
npm run tail
```

または

```bash
npx wrangler tail
```

リアルタイムでログを確認できます。

## API 仕様

### エンドポイント

```
POST https://wine-analyzer-api.ibanyohei.workers.dev
```

### リクエスト

```json
{
  "imageBase64": "base64エンコードされた画像データ"
}
```

### レスポンス（成功時）

```json
{
  "name": "シャトー・マルゴー",
  "producer": "シャトー・マルゴー",
  "country": "フランス",
  "region": "ボルドー",
  "vintage": 2015,
  "grapeVariety": "カベルネ・ソーヴィニヨン",
  "aromaProfile": "カシスやブラックチェリーの豊かな香り、滑らかなタンニン",
  "foodPairing": "牛フィレのグリル、ラムチョップ、熟成チーズ",
  "description": "ボルドー5大シャトーの一つ。エレガントで繊細な味わいが特徴",
  "confidence": "high"
}
```

### レスポンス（エラー時）

```json
{
  "error": "エラーメッセージ"
}
```

## プロジェクト構成

```
cloudflare-worker/
├── src/
│   └── index.js          # Worker のメインコード
├── wrangler.toml         # Wrangler 設定ファイル
├── package.json          # npm スクリプト
├── .gitignore
└── README.md
```

## トラブルシューティング

### デプロイエラー

```bash
# Wrangler のバージョンを確認
npx wrangler --version

# 再ログイン
npx wrangler logout
npx wrangler login
```

### API キーエラー

```bash
# シークレットを再設定
npx wrangler secret put OPENAI_API_KEY
```

### ログを確認

```bash
# リアルタイムログ
npx wrangler tail

# デプロイ履歴を確認
npx wrangler deployments list
```

## コスト

### Cloudflare Workers 無料プラン
- 100,000 リクエスト/日
- 10ms CPU 時間/リクエスト

### OpenAI API
- GPT-4o: 入力 $2.50/1M トークン、出力 $10.00/1M トークン
- 1リクエストあたり約 500-800 トークン（画像含む）

## セキュリティ

- API キーは環境変数として管理され、コードには含まれません
- CORS は全オリジン許可（`*`）に設定されています
- 本番環境では特定のオリジンのみ許可することを推奨します

## 参考リンク

- [Cloudflare Workers ドキュメント](https://developers.cloudflare.com/workers/)
- [Wrangler CLI](https://developers.cloudflare.com/workers/wrangler/)
- [OpenAI Vision API](https://platform.openai.com/docs/guides/vision)
