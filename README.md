# Open Water Detector

( リポジトリ名: `minecraft-java-open-water-detector` )

Minecraft **Java Edition** 向けのデータパックです。釣り竿の浮き ( `fishing_bobber` ) が、簡易的な **Open Water** 条件を満たしていると判断したときだけ、浮き付近に緑のキラキラ ( `happy_villager` パーティクル ) を表示します。

バニラの Open Water 判定とは一部異なります ( 例: 水没ブロックや層ごとの厳密なルールは未対応 )。広い水面での目安表示向けです。

## 動作環境

- Minecraft Java Edition **26.1** 系を想定 ( データパック形式 **101.x**、`pack.mcmeta` の `min_format` / `max_format` を参照 )
- シングルプレイ / マルチサーバーどちらでも利用可能 ( サーバー管理者がデータパックを有効にする必要があります )

## インストール

### 1. ファイルをワールドに置く

1. ビルドコマンド `npm run build` を実行し、zipファイルを作成する。
2. ビルドしたzipファイルを、対象ワールドの `datapacks` にコピーする。

### 2. ワールドで有効化する

1. 対象ワールドに入る ( 新規作成時は「データパック」画面で有効化してもよい )。
2. チャットで次を実行して一覧を確認する。

   ```
   /datapack list
   ```

3. 無効になっている場合は有効化する ( 名前は環境で多少異なります )。

   ```
   /datapack enable "file/open-water-detector"
   ```

4. 再読み込みする。

   ```
   /reload
   ```

5. チャットに `[Open Water Detector] Loaded!` が表示されれば読み込み成功です。

### アンインストール

`datapacks` からフォルダまたは ZIP を削除し、`/reload` を実行してください。スコアボード `ow_tick` が残る場合は、必要なら `/scoreboard objectives remove ow_tick` で削除できます。

## ビルド ( 配布用 ZIP )

```bash
npm install
npm run build
```

出力: `dist/open-water-detector.zip` ( アーカイブ直下に `pack.mcmeta` と `data/` )

## ライセンス

リポジトリ内の [LICENSE](LICENSE) を参照してください。
