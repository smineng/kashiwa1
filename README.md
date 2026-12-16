# 株式会社かしわ 公式サイト

とり天・おでん・日本酒の居酒屋「かしわ」（高田馬場・代々木・西新宿・西新宿はなれ・浜松町・東高円寺）の会社サイトです。

## ファイル構成

```
index.html      ページ本体
css/base.css    共通スタイル
css/style.css   デザイン（墨と生成り）
js/data.js      店舗情報・メニュー・会社概要などの中身
js/common.js    表示の処理
img/            ロゴ・写真
```

## よくある更新

- 店舗の営業時間・定休日・電話番号・リンク：`js/data.js` の `stores`
- 会社概要：`js/data.js` の `company`
- メニュー：`js/data.js` の各店舗の `menu`
- 写真の差し替え：`img/` の同じ名前のファイルを上書き

## 公開（GitHub Pages）

リポジトリの Settings → Pages で、Branch を `main`、フォルダを `/ (root)` にして保存すると公開されます。
