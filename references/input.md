# 入力と判定の契約

[判断例](../examples/quote.json) と [次期の実績](../examples/quote-next.json) は架空の見積業務。案件を変える際は数値だけでなく、原因、証拠、権限も入れ替える。

|項目|入力方法|
|---|---|
|goal, request, metric, source, period|目的、検討中の案、最終成果の単位、台帳、対象期間。actual と target は同期間の完了数と目標。|
|linear, stages|分岐と離脱のない直列のみ true。各工程の name、source と start（期首待ち）、in、out、end（期末待ち）、capacity（実績とは別に確認した能力）を記す。|
|facts|id は固有。note は観察する命題。kind が record、source があり period が一致するものに限り observed の真偽を使う。聞き取りや予想は report または assumption とし、観察していない事実に false を代入しない。|
|premise|stage は制約工程名。required と custom は保護すべき条件と変更候補。owner は要件責任者。basis は肯定された記録の id。|
|hypotheses|各 name と棄却条件 disproof、predictions の id と expected を記入。観察と一致しない仮説を除外する。残る一案に全予測の裏付けと肯定記録が必要。|
|steps, options|要件検討から自動化まで0〜4の順。各案には action、cause（仮説名）、phase、gain（追加完了見込み）、cost（追加費用）、minutes（経営者の時間）、link（効果の理由）、tradeoff（副作用）を記入。basis は見積根拠、clearance は対象条件を満たす記録の id。|
|budget, minutes|期間内の追加予算と経営者の時間上限。数値は全項目で非負整数。費用は同一通貨。|
|authority|案ごとに level は lead または team、owner は実施者、rights は権限説明、basis は権限の記録 id。案ごとに guard と rollback、全体に reviewDate を指定。|
|followup|from と action は前回の期間と選択された案に一致。executed は実施、breached は中止条件、comparable は比較可能性。record に記録名を入れる。|

記録IDの参照、期間の一致、数値の整合はコードで検査する。記録が真正か、根拠が案に関連するか、次期が本当に後かは人が確かめる。見込みの上限は当期の待ち・目標差・後工程の空きから試算するため、需要予測や時系列の因果推定には使えない。

旧形式の decide と review は入力済み案の検査専用。自動選択には analyze と recheck を使う。
