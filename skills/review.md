# review

examples/next.json を参照。次期が前回より後で期間長と計測方法も一致するか確認。followup に前回の期間 from と action、実施 executed、中止条件発生 breached、比較可能性 comparable、記録 record を入れる。node "<ROOT>/harness/run.mjs" review "<前回入力>" "<今回入力>" を実行。中止なら復元を提案し人の決定を待つ。未実施や比較不能は保留。改善がなければ対立仮説を再検討。改善しても因果を断定せず next.skills に従って新しい待ちを調べる。