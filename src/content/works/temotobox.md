---
title: TemotoBox
summary: 入力データを送らず、ブラウザだけで完結する実務ワークベンチ。生成AIや社外共有の前に、テキスト・CSV・PDF・画像を安全に下ごしらえできるツールを公開しています。
kind: 個人開発・運営
period: 2026.11 〜
role: 企画・設計・開発・運営
tech: [Astro, React, TypeScript, Tailwind CSS, Cloudflare]
url: https://temotobox.com/
cover: /works/temotobox.jpg
accent: sky
order: 1
featured: true
---

## 概要

生成AIに業務データを貼り付ける前や、社外にファイルを共有する前の「下ごしらえ」を、データをサーバーへ送らずにブラウザ内だけで完結できるツール集です。登録や拡張機能も不要です。

## 主なツール

- **AI PII マスカー**：メール・社名・APIキーを仮名に置き換え、AIの回答をワンクリックで元に戻す
- **CSV文字化け修復**：文字化けしたCSVを Excel 対応の UTF-8 に変換
- **画像EXIF削除＆圧縮**：写真のGPS情報などを消して、WebPなどに一括圧縮
- **PDF真の墨消し / 結合・分割**：PDFの黒塗りを焼き付けて、下のテキストを抜き出せないようにする
- **AI Markdown整形、設定ファイル秘匿化、営業日・納期逆算、日本語正規表現テスター** など、全11ツール

## こだわったところ

「入力データ送信ゼロ」を約束するため、処理はすべてブラウザのメモリと Canvas 上で完結させています。DevTools の Network タブやオフライン状態で、利用者自身が「外に送られていないこと」を確かめられる作りにしました。
