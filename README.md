# nakako のホームページ

Astro で作ったポートフォリオ兼事業者サイトです。Cloudflare で公開する想定です。

## 開発

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # dist/ に静的ファイルを出力
```

## 内容の編集

| 何を変える | ファイル |
| --- | --- |
| 名前・キャッチコピー・連絡先（メール / SNS） | `src/data/site.ts` の `profile` |
| 事業者情報（屋号・代表者・所在地など） | `src/data/site.ts` の `business` |
| スキル / 経歴 | `src/data/site.ts` の `skills` / `career` |
| 実績 | `src/content/works/*.md`（1案件 = 1ファイル） |
| ゲーム | `src/content/games/*.md`（1作品 = 1ファイル） |
| アイコン | `public/icon.jpg` |
| プライバシーポリシー | `src/pages/privacy.astro` |

### 実績・ゲームの追加

`src/content/works/` か `src/content/games/` に Markdown を追加します。項目は既存のファイルと
`src/content.config.ts` を参考にしてください。

- `featured: true` … トップページに表示
- `order` … 小さいほど前に表示
- `accent` … `sky` / `yellow` / `pink` / `mint` / `orange` / `purple`
- `cover` … `public/` 配下の画像パス（例: `/games/game-asobi.jpg`）。未指定ならサムネを自動生成
- `coverFit: contain` … ロゴ画像など、切り抜かずに全体を見せたいとき

## デザインのルール

- 線: 黒の 3px 枠 + ずらした影（アイコンの線画に合わせる）
- 色: 水色 `--sky` がメイン。黄・ピンク・ミント・オレンジ・紫を差し色に使う
- 書体: 見出し Mochiy Pop One / 本文 Zen Maru Gothic / ゲーム周り DotGothic16

色や線の太さは `src/styles/global.css` の `:root` で変えられます。

## 公開

### GitHub Pages（現在）

`main` にプッシュすると GitHub Actions（`.github/workflows/deploy.yml`）がビルドして
https://nakako0281.github.io/MyHomePage/ に公開します。

サイト内のリンクや画像は `src/utils/url.ts` の `u()` を通して書いてください（`/MyHomePage/` 配下でも動くようにするため）。

### Cloudflare（独自ドメインに移すとき）

1. Cloudflare ダッシュボード → Workers & Pages → 作成 → Pages → Git に接続
2. このリポジトリを選び、フレームワーク: **Astro**、ビルドコマンド `npm run build`、出力先 `dist`
3. 環境変数 `SITE_URL` に独自ドメイン（例: `https://nakako.dev`）を設定（`BASE_PATH` は不要）
