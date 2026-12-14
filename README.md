# Elon OS

**今週、経営者が手を貸すならどこか。**

[ApplePark Lab](https://github.com/appleparklab) · 日本語 · [English](README.en.md) · [MIT](LICENSE)

毎週8社が契約し、4社が利用を開始する。営業を増やすべきだろうか。Elon OS はまず、顧客が何を待っているかを調べる。現場で解けることは現場に任せ、経営者の決裁が必要な一件を選ぶ。根拠が足りなければ、次に確かめる質問を返す。

マスク氏の公開発言から着想を得た独立プロジェクト。本人および関連企業との提携はありません。

## 同じ数字から、違う判断へ

```mermaid
flowchart TD
    A["契約 8社 ・ 利用開始 4社"] --> Q{"どこに待ちがあるか"}
    Q -->|A| D["資料提出 4社 ・ 設定完了 4社"]
    Q -->|B| S["資料提出 8社 ・ 設定完了 4社"]
    D --> X["資料待ち 4社<br/>未提出の理由を聞く"]
    S --> Y["設定待ち 4社<br/>希望日と作業時間を確認"]
    classDef probe fill:#e0f2fe,stroke:#0284c7,color:#0c4a6e
    class X,Y probe
```

図は期首の待ちがゼロで、途中離脱のない架空の例。実務では今週の契約と利用開始が同じ顧客とは限らない。差の4社だけで未処理件数や原因を決めない。

## Bのケースで経営者に届く提案

> **今週の一件　標準配色に同意した顧客に限り、1週間だけ個別の配色調整を省いてよいか。**
>
> 個別配色は社内方針で、例外には事業責任者の承認が必要。導入担当が試行し、12月21日に結果を確認する。

| 判断材料 | 架空の作業記録と判断 |
|---|---|
| 別の説明 | 指定日待ちの可能性を確認。待機中の4社とも即日開始を希望していた。 |
| 試算 | 週360分 ÷ 90分で4社。配色の30分を省ければ、360分 ÷ 60分で6社。 |
| 見送る案 | 他部署から180分の応援を借りても2社増やせるが、応援元の仕事が遅れる。 |
| 見直す条件 | 作業が60分を超えたら試算を再検討。契約相違か配色の苦情が1件でもあれば中止し、個別設定へ戻す。 |

**翌週、利用開始は6社。設定待ちも6社。** 試行目標は達成したが、期首4社 ＋ 流入8社 − 完了6社 ＝ 期末6社。事業目標の週8社には届かない。前回の原因を引き継がず、今の待ちを再調査する。前後の差だけで施策の効果は断定できない。

## 判断の仕組み

Codexが相談文と記録を読み、必要なスキルを使って仮説と選択肢を整理する。Node.jsの実行プログラム（ハーネス）は、件数の整合性や提案に必要な情報を検査する。実施するかは人が決める。

```mermaid
flowchart TD
    A["目的・期間・最終成果"] --> B{"事業目標に到達？"}
    B -->|はい| M["静観"]
    B -->|いいえ| C{"制約候補を一つに絞れる？"}
    C -->|いいえ| Q["現場へ確認"]
    C -->|はい| D["必須条件を分け、対立仮説を検証"]
    D --> E{"比較案・権限・中止条件は十分？"}
    E -->|不足| Q
    E -->|決裁が必要| L["経営判断"]
    E -->|現場の権限内| T["委任"]
    L --> R["実施記録と翌週の結果を確認"]
    T --> R
    R -->|比較可能| A
    R -->|品質悪化・記録不足| Z["中止を提案、または評価保留"]
    classDef decision fill:#d1fae5,stroke:#059669,color:#064e3b
    classDef waitNode fill:#fef3c7,stroke:#d97706,color:#78350f
    class L,T decision
    class Q,Z waitNode
```

確認で止まったら、新しい証拠を加えて再実行する。自動で現場に連絡したり、業務を変更したりする機能はない。

### 6つのスキル

| 手順 | 何を検討するか |
|---|---|
| [Bottleneck](skills/bottleneck.md) | ここを一件早く処理したら、最後の完了数も増えるか。 |
| [First principles](skills/first-principles.md) | 顧客に必要な条件と、社内の慣習は何か。 |
| [Challenge](skills/challenge.md) | 別の原因を見分ける記録はどれか。何が起きれば仮説を捨てるか。 |
| [Algorithm](skills/algorithm.md) | 要件を疑う → 削除 → 簡素化 → 高速化 → 自動化。選んだ段階までの検討を記録したか。 |
| [Time allocation](skills/time-allocation.md) | 現場で決められるか。誰の承認が必要か。 |
| [Review](skills/review.md) | 実際に試したか。副作用はあったか。最終成果と待ち件数はどう変わったか。 |

## インストールと動作確認

GitとNode.js 22以上を推奨。追加パッケージやCLI用のAPIキーは不要。すでに導入済みなら、既存のフォルダでテスト以降を実行する。

```sh
git clone https://github.com/appleparklab/Elon-OS.git ~/.codex/skills/elon-os
cd ~/.codex/skills/elon-os
node --test
```

Codexの新しいチャットで、次のように相談できる。

```text
$elon-os 毎週8社が契約し、4社が利用を開始します。営業を増員すべきですか？
```

### CLIだけで事例を再現する

```sh
node harness/run.mjs decide examples/missing.json
node harness/run.mjs decide examples/documents.json
node harness/run.mjs decide examples/setup.json
node harness/run.mjs review examples/setup.json examples/next.json
```

| 入力 | 出力の読み方 |
|---|---|
| [missing.json](examples/missing.json) | 確認。工程ごとの記録を求める。 |
| [documents.json](examples/documents.json) | 確認。資料提出が候補。未提出の理由は未確認。 |
| [setup.json](examples/setup.json) | 経営判断。標準配色の試行を提案する。 |
| [setup.json](examples/setup.json) → [next.json](examples/next.json) | 検証目標達成。差は＋2社。次の判定は「確認」。 |

## 自分の業務で試す

1. 入力例を非公開の場所に複製し、指標、期間、実績、目標、出典を置き換える。CLIはJSONを読み取る。自然文の整理にはCodexを使う。
2. 同じ単位、同じ期間、離脱のない直列工程に限り `linear` を true にする。工程ごとに `start + in = out + end` が成立し、前工程の完了数と次工程の流入数が一致するかを確認する。処理能力 `capacity` は実績とは別に見積もる。
3. 待ちが増えた工程、または処理能力を使い切って待ちが残る工程を探す。候補が一つなら、目標と当該工程の完了数の差、期末待ち、各後工程の余力の最小値を追加可能数の目安にする。時間差や需要変動を含む予測には使えない。
4. 例の `analysis` を実際の根拠で記入する。候補案の `phase` は要件検討の0から自動化の4まで。記録の真偽や安全性をコードだけで判定できない。確認前に `verified` や `safe` を true にしない。
5. 翌週は `followup` に前回の期間、施策名、実施の有無、中止条件への該当、比較可能性、記録を入れる。前回と今回の入力をこの順で `review` に渡す。

**記録の扱い**　CLIは外部送信しない。任意の `--save` を付けると、実行した場所の `private/history` に入出力を平文保存する。Git除外はこのリポジトリ内の設定。実データは匿名化し、公開前に対象ファイルを確認する。Codexに渡す情報には利用環境のデータ取扱条件が適用される。

## 設計の背景とコード

時間配分は[Dwarkesh Podcast](https://www.dwarkesh.com/p/elon-musk)、工程改善の順序は[Lex Fridman Podcastの44分08秒以降](https://lexfridman.com/elon-musk-and-neuralink-team-transcript)を参照。週一件への絞り込み、件数検査、決裁条件は本プロジェクト独自の設計。

[原典と適用範囲](knowledge/sources.md) · [Codex](SKILL.md) · [CLI](harness/run.mjs) · [判定コード](harness/decision.mjs) · [テスト](tests/decision.test.mjs)
