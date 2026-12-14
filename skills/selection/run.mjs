export function run(c,s,{stop,count}){
  if(!count(c.budget)||!count(c.minutes)) return stop('試行に使える追加予算と経営者の時間はどれだけですか。')
  const choices=s.comparison.slice(1)
  for(const row of choices){
    row.reason=!row.eligible?'改善見込み又は適用条件の裏付け不足':row.cost>c.budget?'予算超過':row.minutes>c.minutes?'時間超過':'比較対象'
  }
  const rank=(a,b)=>b.projected-a.projected||a.cost-b.cost||a.minutes-b.minutes
  const shortlist=choices.filter(r=>r.reason==='比較対象').sort(rank)
  if(!shortlist.length)return stop('条件を満たす改善案がありません。範囲を小さくした試行を検討してください。')
  if(shortlist.length>1&&rank(shortlist[0],shortlist[1])===0) return stop('成果・費用・所要時間が同じです。どちらの副作用を避けたいですか。')
  s.candidate=shortlist[0]
  s.rule='予算と時間内で、最終完了数が多い順、同数なら追加費用、次に経営者の所要時間が少ない順'
}
