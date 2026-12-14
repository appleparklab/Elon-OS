# ハーネスの実行記録

[日本語の全体図](../README.md) · [English overview](../README.en.md)

[run.mjs](run.mjs) が入力を読み、[decision.mjs](decision.mjs) の判定関数を呼びます。Codex が読む手順は [SKILL.md](../SKILL.md) と [skills](../skills/) です。

- `decide` は一回分を検査し、判断か質問を返します。根拠が増えたら Codex が再実行します。
- `review` は人が渡した実績を前回の提案と比較します。比較できる場合は、前の仮説を外して内部で `decide` を呼びます。

## 見積もりの相談が判断に変わるまで

[demo.mjs](demo.mjs) の実行結果です。角括弧は判定が到達した手順を表します。架空の資料を段階的に追加しています。リポジトリ直下から `node harness/demo.mjs` で再現できます。

```text
相談のみ → 確認  [bottleneck]
  同じ期間、同じ単位で各工程の流入・完了・期首と期末の待ち件数・処理能力を確認できますか。分岐や離脱はありますか。
工程記録を追加 → 確認  [bottleneck → first-principles → challenge]
  承認と送付で成果に不可欠な条件と、慣習上の条件は何ですか。
別の原因を記録で検証 → 確認  [bottleneck → first-principles → challenge → algorithm]
  要件の目的と責任者を確認し、廃止できる作業から検討してください。
案を比較、権限は未確認 → 確認  [bottleneck → first-principles → challenge → algorithm → time-allocation]
  担当者は誰ですか。現場で決められない具体的な権限上の理由はありますか。
権限と中止条件を確認 → 経営判断  [bottleneck → first-principles → challenge → algorithm → time-allocation]
  標準価格の見積もりだけ部門長決裁にする試行を承認する
翌週の実績と比較 → 検証目標達成  [review]
  前後差のみでは因果関係を確定できません。
前回の仮説を外して再判定 → 確認  [bottleneck → first-principles → challenge]
  承認と送付で成果に不可欠な条件と、慣習上の条件は何ですか。
```
