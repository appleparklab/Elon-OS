# Elon OS

[ApplePark Lab](https://github.com/appleparklab) · [MIT](LICENSE) · [English](README.en.md)

**今週、経営者が手を貸すならどこか。** マスク氏が語った制約の見極め方、第一原理、工程改善の順序を、記録から検証できる手順にまとめました。本人や関連企業の公式製品ではありません。

## 導入

Git と Node.js 22 以上を用意し、Codex の標準スキルフォルダに新規インストールする場合は次を実行します。すでに導入済みなら再実行は不要です。

~~~sh
git clone https://github.com/appleparklab/Elon-OS.git ~/.codex/skills/elon-os
cd ~/.codex/skills/elon-os
node --test
~~~


今週、経営者が決める一件を探すローカルツール。Codexが文章と記録を読み、Node.jsのハーネスが数値整合、検討順、提案条件と翌週の再判定を担当する。非公式の独立プロジェクト。CLI単体は構造化済み入力を扱う。外部API呼び出しや定期実行はない。Codexに渡す情報には利用環境のデータ取扱条件が適用される。

## まず試す

Codexで「$elon-os 毎週8社契約し、4社が利用開始。営業を増やすべき？」と入力。契約と利用開始が同じ顧客群とは限らず、最初は質問が返る。

Node.js 22以上を推奨。プロジェクト直下で実行する。依存パッケージ不要。

~~~powershell
node harness/run.mjs decide examples/missing.json
node harness/run.mjs decide examples/documents.json
node harness/run.mjs decide examples/setup.json
node harness/run.mjs review examples/setup.json examples/next.json
node --test
~~~

全例は架空。順に、情報不足、資料待ちの原因確認、標準配色の試行承認、翌週の目標達成と残る待ちの再確認。入力の詳細は [完成例](examples/setup.json) と [翌週例](examples/next.json) を参照。

## 実務で使う

同じ単位・同じ期間の直列工程に限定する。待ち件数は期首＋流入−完了＝期末。処理能力は実績から独立した見積もりを入力。追加完了の上限は当該工程の待ち、後工程の余力、目標差の最小値。時間差を含む予測モデルではない。分岐・離脱、複数制約は確認に戻す。根拠の真偽と時系列は人とCodexで確認する。

実データはGit管理外の非公開フォルダに置く。末尾に --save を付けると実行した場所の private/history に入力と結果を平文保存する。再評価では前回の入力ファイルと今回の入力ファイルを順に渡す。保存した履歴を使う場合は inputs の最終要素を前回入力として取り出す。Git除外は暗号化ではない。

[スキル入口](SKILL.md) · [原典と適用範囲](knowledge/sources.md) · [判定コード](harness/decision.mjs)
