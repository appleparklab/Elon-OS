export function run(c,s,{text,count,stop}){
  const {previous,current}=c
  const f=current?.followup
  const d=previous.decision
  if(!d||!f||!text(f.record)||f.from!==previous.question.period||f.action!==d.action)
    return stop('前回の期間・提案と今回の実施記録を照合してください。')
  if(f.breached===true) return stop(d.rollback,'中止を提案')
  if(f.executed!==true||f.comparable!==true||f.breached!==false||!text(current.source)||!count(current.actual)||
     !text(current.period)||current.period===f.from||current.metric!==previous.question.measure)
    return stop('実施の有無、品質、集計期間、指標の比較可能性を確認してください。','評価保留')
  s.delta=current.actual-previous.outcome.actual
  s.trial={target:d.target,actual:current.actual,record:f.record,source:current.source}
  s.status=current.actual>=d.target?'検証目標達成':s.delta>0?'改善・目標未達':'仮説を再検討'
  s.note='前後差だけでは因果関係を確定できません。'
}
