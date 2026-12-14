# Elon OS

[ApplePark Lab](https://github.com/appleparklab) · 日本語 · [English](README.en.md) · [MIT](LICENSE)

**今週、自分が決めないと前に進まない仕事は何か。** Elon OS は、経営者がその一件を見つけるために Codex で使うスキルです。

たとえば「見積もりの返事が遅い。担当者を増やすべきか」と相談します。最初に確かめたいのは、**見積もりを作るのに時間がかかったのか、完成した見積もりが社長の承認を待っていたのか**です。

後者なら、経営者が検討すべきことは「どの見積もりまで自分が承認する必要があるか」です。どこで待ったか分からなければ、まず「直近の見積もりの作成完了時刻と承認時刻を確認できますか」と聞きます。

## ハーネスはどこで何をするのか

| 開く場所 | 役割 |
|---|---|
| [SKILL.md](SKILL.md) → [skills/](skills/) | Codex が相談を読み、原因を考え、記録から入力を作る。 |
| [harness/run.mjs](harness/run.mjs) | 入口。入力ファイルを読み、初回の判断か前回の検証かを振り分け、結果を表示する。 |
| [harness/decision.mjs](harness/decision.mjs) · `decide()` | 件数の矛盾、別の原因の検討、比較案、決裁権、中止条件を順に確認。不足があれば質問で止める。 |
| [harness/decision.mjs](harness/decision.mjs) · `review()` | 前回の提案と今回の実績を比較。比較できれば、前回の仮説を外して再び `decide()` を呼ぶ。 |

```mermaid
sequenceDiagram
    participant U as 経営者
    participant C as Codex
    participant H as ハーネス
    U->>C: 相談と業務記録
    loop 新しい証拠がある間だけ
        C->>H: decide で判定
        H-->>C: 不足情報または判断結果
        opt 根拠が不足
            C-->>U: 記録を確認する質問
            U->>C: 追加の記録
        end
    end
    C-->>U: 提案または保留の理由
    U->>C: 試した後の実績
    C->>H: review で比較
    H->>H: 比較可能なら decide で再判定
    H-->>C: 結果と次の確認点
    C-->>U: 見直すべき判断
```

**相談中のループ**　Codex が不足している記録を探し、新しい根拠が得られたら再実行します。プログラムが返す `skills` はその段階で参照する手順名です。プログラム自身はAIを呼び出さず、記録の真偽も判断できません。

**実施後のループ**　人が試行結果を渡したときに動きます。中止条件に触れたら復元を提案し、比較できなければ評価を保留します。毎週自動で起動する仕組みはありません。

### 見積もりの相談を実際に動かす

```sh
node harness/demo.mjs
```

導入後、プロジェクトのフォルダで実行します。[デモ](harness/demo.mjs) は架空の記録を段階的に追加し、本体の判定関数を呼びます。次のように、どの情報で判断が変わったかを追えます。

| 追加した情報 | 判定の変化 |
|---|---|
| 相談だけ | 確認。どこで待ったか分からない。 |
| 作成と承認の記録 | 承認待ちが候補。作成の遅れも調べる。 |
| 作成は期限内。複数案を比較済み | まだ提案しない。誰が決裁方法を変えられるかを確認。 |
| 決裁規程と中止条件 | 社長に、標準価格の案件だけ部門長決裁にする試行を提案。 |
| 翌週の送付実績 | 試行目標は達成。ただし未送付の見積もりが増えたため原因を再確認。 |


## 中に何が入っているか

使う入口は [Elon OS](SKILL.md) 一つです。中には、マスク氏の発言を整理した[原則集](knowledge/sources.md)、Codex が読む[6つの手順書](skills/)、提案を出せる条件を検査する[実行プログラム](harness/decision.mjs)があります。このプログラムをハーネスと呼びます。

**gstack などは設計の参考にしました。** 元のスキル本体は同梱しておらず、実行時にも呼び出しません。追加インストールは不要です。

| 設計の参考 | Elon OS 用に書き直した手順 | 実際に読むファイル |
|---|---|---|
| マスク氏の時間配分、metric-diagnostics | 何を成果とするか決め、全体を遅らせている工程を探す | [ボトルネック](skills/bottleneck.md) |
| 第一原理、gstack の office-hours | 今のルールのうち、目的に不可欠なものと慣習を分ける | [前提の再検討](skills/first-principles.md) |
| Founder Studio、gstack の investigate | 事実と仮説を分け、別の説明と見分けられる記録を探す | [原因の検証](skills/challenge.md) |
| マスク氏の工程改善法、gstack の plan-ceo-review | 作業を減らせるか検討し、複数案の効果と副作用を比べる | [打ち手の比較](skills/algorithm.md) |
| AI Native Founder Orchestrator | 経営者自身が仕事を止めていないか、現場に任せられるかを調べる | [権限と時間配分](skills/time-allocation.md) |
| Edge Pipeline Orchestrator | 根拠が足りないときは差し戻し、新しい記録で再判定する | [再検証](skills/review.md) |

## どうやって一件を選ぶか

```mermaid
flowchart TD
    A["相談と業務記録"] --> B["Codex が手順書を使って原因と選択肢を整理"]
    B --> C{"ハーネスが件数と必要な記録を検査"}
    C -->|根拠不足| D["現場に確認する質問"]
    D -->|記録を追加| B
    C -->|決裁が必要| E["経営者に一件を提案"]
    C -->|現場で決められる| F["担当者に任せる"]
    C -->|目標達成| M["静観"]
    E --> G["人が決めて試し、結果を確認"]
    F --> G
    G -->|次回の記録| A
```

たとえば承認が早くなっても、顧客に見積もりが届く時刻が変わらなければ、問題はまだ残っています。次回は、承認後に何を待っていたかを調べます。

## 使い方

Git と Node.js 22 以上を推奨します。初回は次のコマンドで導入できます。

```sh
git clone https://github.com/appleparklab/Elon-OS.git ~/.codex/skills/elon-os
cd ~/.codex/skills/elon-os
node --test
```

Codex の新しいチャットで、普段の言葉で相談します。

```text
$elon-os 見積もりを送るのが遅れています。人を増やす前に、何を確かめればいいですか？
```

文章だけでも相談できます。数値がなければ、まず確認すべきことを返します。自動判定は同じ期間・単位で件数を追える直列の業務が対象です。記録の真偽や権限は人が確認します。実際の承認や連絡は行いません。

<details>
<summary>開発者向け　サンプルデータで判定を試す</summary>

以下は動作確認用の架空データです。上の見積もりの相談とは別に、顧客の利用開始までの業務をテストします。

```sh
node harness/run.mjs decide examples/missing.json
node harness/run.mjs decide examples/documents.json
node harness/run.mjs decide examples/setup.json
node harness/run.mjs review examples/setup.json examples/next.json
```

## 自分の業務で試す

1. 入力例を非公開の場所に複製し、指標、期間、実績、目標、出典を置き換える。CLIはJSONを読み取る。自然文の整理にはCodexを使う。
2. 同じ単位、同じ期間、離脱のない直列工程に限り `linear` を true にする。工程ごとに `start + in = out + end` が成立し、前工程の完了数と次工程の流入数が一致するかを確認する。処理能力 `capacity` は実績とは別に見積もる。
3. 待ちが増えた工程、または処理能力を使い切って待ちが残る工程を探す。候補が一つなら、目標と当該工程の完了数の差、期末待ち、各後工程の余力の最小値を追加可能数の目安にする。時間差や需要変動を含む予測には使えない。
4. 例の `analysis` を実際の根拠で記入する。候補案の `phase` は要件検討の0から自動化の4まで。記録の真偽や安全性をコードだけで判定できない。確認前に `verified` や `safe` を true にしない。
5. 翌週は `followup` に前回の期間、施策名、実施の有無、中止条件への該当、比較可能性、記録を入れる。前回と今回の入力をこの順で `review` に渡す。

**記録の扱い**　CLIは外部送信しない。任意の `--save` を付けると、実行した場所の `private/history` に入出力を平文保存する。Git除外はこのリポジトリ内の設定。実データは匿名化し、公開前に対象ファイルを確認する。Codexに渡す情報には利用環境のデータ取扱条件が適用される。

</details>

## 設計の背景とコード

時間配分は[Dwarkesh Podcast](https://www.dwarkesh.com/p/elon-musk)、工程改善の順序は[Lex Fridman Podcastの44分08秒以降](https://lexfridman.com/elon-musk-and-neuralink-team-transcript)を参照。週一件への絞り込み、件数検査、決裁条件は本プロジェクト独自の設計。

[原典と適用範囲](knowledge/sources.md) · [Codex](SKILL.md) · [CLI](harness/run.mjs) · [判定コード](harness/decision.mjs) · [テスト](tests/decision.test.mjs)

マスク氏や関連企業との提携がない独立プロジェクトです。
