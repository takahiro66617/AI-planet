# OPExPARK Clone Site (Hono + Cloudflare Pages)

ターゲットサイト（https://www.opexpark.co.jp/）のデザインを再現したクローンサイトです。
Cloudflare Pages上で動作するHonoアプリケーションとして構築されています。

## プロジェクト概要

- **フレームワーク**: Hono (Cloudflare Pages Adapter)
- **デプロイ先**: Cloudflare Pages
- **構成**:
  - `src/index.tsx`: Honoバックエンド（HTML配信およびAPI）
  - `public/`: 静的ファイル（index.html, style.css）

## 実装内容

*   **HTML/CSS**: 提供されたソースコードをベースに構築
*   **静的アセット**: `public` ディレクトリに配置し、Cloudflare Pagesの静的配信機能を利用
*   **Hono統合**: `index.html` をルートパス (`/`) で配信するようにHonoを設定
*   **ローディング対策**: `style.css` にローディング画面を強制非表示にするCSSを追加済み
*   **JS無効化**: `index.html` 内の外部JS読み込みをコメントアウトし、エラーを防止

## ファイル構成

*   `src/index.tsx`: メインアプリケーション（HTMLサービング）
*   `public/index.html`: WebサイトのメインHTML（JS読み込み無効化済み）
*   `public/style.css`: スタイルシート（ローディング非表示スタイル追加済み）

## 開発・デプロイ

### 開発サーバー起動
```bash
npm run dev:sandbox
# または
pm2 start ecosystem.config.cjs
```

### デプロイ
```bash
npm run deploy
```

## 注意事項

*   画像リソースはオリジナルの `https://www.opexpark.co.jp/` を直接参照しています。
*   JavaScriptによる動的な挙動（スライダー、アニメーションなど）は動作しません。
*   フォームなどのバックエンド機能は実装されていません（見た目の再現のみ）。
