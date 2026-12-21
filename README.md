# 氷山の一角ブログ Frozen Terminal

Lubuntuで運営する個人ブログ（Hugo製・note風の単一カラム表示）。
記事は `content/post/<カテゴリ>/<記事スラッグ>/index.md` のページバンドル形式で管理する。画像は同じフォルダに置き、front matterの `thumbnail` にファイル名を書くと一覧とOGP画像に使われる。

## よく使うコマンド

```bash
# 手元でプレビュー（http://localhost:1313/）
hugo server

# 本番用にビルド（public/ に出力）
hugo --gc --cleanDestinationDir

# サイト内検索の索引を作る（Pagefind・要Node.js）
npx pagefind --site public
```

## 記事の書き方メモ

- `hugo new content post/<カテゴリ>/<slug>/index.md` で `archetypes/post.md` の雛形から作成できる
- 見出しは本文を `##` から始め、階層は `##` → `###` の順で使う
- `description` は検索結果・一覧カード・OGPに使うので必ず1〜2文書く
- タグは今後も使い回す語だけに絞る（1回きりの語は書かない）

## 設定の要点

- `hugo.toml`：カテゴリ表示名の対応は `layouts/partials/category_label.html`
- Google Analytics：`[services.googleAnalytics]` の `id` を設定すると自動でタグが出る（未設定なら何も出ない）
- サイトマップ：`layouts/sitemap.xml`（noindexページを除外済み）
- 構造化データ：`layouts/partials/seo/` 配下

## デプロイ（Cloudflare Pages）

ビルドコマンドは `hugo --gc` ＋ `npx pagefind --site public`、出力ディレクトリは `public`。
