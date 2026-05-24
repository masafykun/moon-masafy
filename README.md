# 🌙 MASAFY — 月都市サイト

> 湿りの海に生まれた、ひとつの自治都市。

実在の Lunar Deed（月の土地権利書）を出発点にした、架空の月都市 **MASAFY** のWebサイトです。
建国storyから住人30名（大人24＋子ども6、うち月生まれ2名）のプロフィール、地区マップ、インフラ解説までを全10ページで描き、月の住人になるための申請フォームも備えています。

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-vanilla-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Leaflet](https://img.shields.io/badge/Leaflet-map-199900?style=flat-square&logo=leaflet)
![i18n](https://img.shields.io/badge/i18n-16_languages-blue?style=flat-square)
![Nginx](https://img.shields.io/badge/Nginx-static-009639?style=flat-square&logo=nginx)

🔗 **公開URL: [moon.1qaz.jp](https://moon.1qaz.jp)**

---

## ✨ 特徴

- **全10ページ構成** — トップ・都市紹介・地区マップ・インフラ・住人・行政・タイムライン・申請ほか
- **16言語対応** — アジア8言語＋EU8言語。`data-i18n` 属性方式の言語スイッチャ
- **住人30名** — 名前・年齢・出身・職業・経歴・日記をAIで一括生成し、JSONで固定。プロフィール写真は `gpt-image-2` で生成（一部は植物・鉱物などのシンボル写真）
- **地区マップ** — Leaflet で居住ドーム・農業区・発電区・月港などを表示
- **月の住人 申請フォーム** — 送信すると「仮住民票」を表示
- **ニュース & フィード** — VPSのcronで毎日自動更新（ニュース1本/日、フィード5件/日）。テキストは `gpt-4o-mini`、画像は `gpt-image-2`
- **ビルド不要** — 素のHTML/CSS/JS。静的配信のみ

---

## 🛠️ 技術スタック

| カテゴリ | 技術 |
|---|---|
| フロントエンド | HTML / CSS / JavaScript（バニラ） |
| 地図 | Leaflet |
| 多言語化 | 自前 i18n（`js/i18n.js` ＋ `data-i18n`） |
| データ | JSON（住人・ニュース・フィード） |
| Webサーバー | Nginx（静的配信） |

---

## 📁 ディレクトリ構成

```
moon-masafy/
├── index.html              # トップ
├── about.html              # 都市について
├── map.html                # 地区マップ
├── infrastructure.html     # インフラ
├── residents.html          # 住人一覧・プロフィール
├── civic.html              # 行政・教育・医療
├── history.html            # タイムライン
├── apply.html              # 月の住人 申請
├── feed.html / news.html   # フィード・ニュース
├── css/style.css
├── js/                     # ページ別ロジック ＋ i18n.js
├── data/                   # residents / news / feed の JSON
├── assets/                 # 画像（アバター・ニュース・フィードほか）
├── vendor/                 # Leaflet
└── scripts/                # generate.py（cron用ジェネレータ）, crontab.txt
```

---

## 🤖 自動コンテンツ生成（cron）

`scripts/generate.py` がVPS `/opt/moon-masafy/generate.py` に配置されてcronで動く。

| ジョブ | スケジュール（JST） | 内容 |
|---|---|---|
| News | 毎日 09:30 | 1本生成、画像付き、同日重複は自動スキップ |
| Feed | 08:30 / 12:30 / 16:30 / 20:30 / 23:15 | 住人ランダム1名から1投稿、画像20%確率 |

- OpenAI APIキー: VPS `/etc/moon-masafy/openai_key`（mode 600、`www-data`非読み）
- ログ: VPS `/var/log/moon-masafy/cron.log`
- バックフィル用に `python3 generate.py news YYYY-MM-DD` で日付指定生成も可能

---

## 🚀 ローカルでの表示

ビルド不要。任意の静的サーバーで開けます。

```bash
# 例: Python の簡易サーバー
python3 -m http.server 8000
# → http://localhost:8000
```

---

## 📝 メモ

架空の創作プロジェクトです。都市設定は実在の Lunar Deed のデータ（座標・区画番号など）を題材にしていますが、MASAFY市および住人24名はすべてフィクションです。
