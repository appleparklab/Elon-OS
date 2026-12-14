# ハーネスの使い方 / Run the harness

[入口](run.mjs) がコマンドを受け、[実行順を管理するコード](engine.mjs) が各手順の run.mjs を呼び出します。追加のスキルやAPIキーは不要です。自然文を読む役割は Codex が担当します。

![判断の分岐](../docs/loop-ja.png)

[English diagram](../docs/loop-en.png) · [編集用ファイル](../docs/loop-ja.excalidraw) · [図の原稿](../docs/loop-ja.mmd)

## 試す / Try it

リポジトリの直下で実行します。

```sh
node harness/walkthrough.mjs
node harness/run.mjs guide challenge
node harness/run.mjs analyze examples/quote.json
node harness/run.mjs recheck examples/quote.json examples/quote-next.json
node --test
```

| コマンド | 処理 |
|---|---|
| guide 名前 | 指定した機能の手順と事例を表示 |
| analyze 入力 | 採用案の指定なしで比較。decision が出るまでは実行しない |
| revise 更新履歴 | 入力全体を古い順に並べたJSON配列を再判定。同じ入力の再登場、判断確定、または入力終了で停止 |
| recheck 前回 今回 | 施策と期間の一致、実施、品質を検査。比較可能なら再診断 |
| decide / review | 旧形式との互換用。事前に選んだ案の記入確認専用 |

[入力仕様](../references/input.md) · [前回](../examples/quote.json) · [今回](../examples/quote-next.json)

末尾に `--save` を付けると、現在のフォルダの private/history に入力と結果を平文で保存します。Gitの除外はこのリポジトリ内でのみ有効です。

## 実行記録 / Walkthrough

[デモ](walkthrough.mjs) は架空の記録を段階的に補い、同じ判定関数を繰り返し呼びます。各行の先頭は最後に実行した手順です。

```text
bottleneck → 確認　工程ごとの流入、完了、待ちを追えますか。分岐や離脱はありますか。
first-principles → 確認　守るべき条件と現在の慣習を分け、誰が何のために決めたかを規程で確認できますか。
challenge → 確認　主な原因と別の説明、それぞれが外れたと分かる観察を挙げてください。
algorithm → 確認　現状維持と比較する異なる二案を用意できますか。
selection → 確認　試行に使える追加予算と経営者の時間はどれだけですか。
time-allocation → 確認　中止する条件、元に戻す方法、次回判定日を決めてください。
time-allocation → 経営判断　
標準価格に限り部門長決裁を試す。予算と時間内で、最終完了数が多い順、同数なら追加費用、次に経営者の所要時間が少ない順
検証目標達成 → 確認　守るべき条件と現在の慣習を分け、誰が何のために決めたかを規程で確認できますか。
```
