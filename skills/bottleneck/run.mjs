export function run(c,s,{stop,count,text}){
  if(!count(c.actual)||!count(c.target)) return stop('現在の完了数と、同じ期間での目標は何件ですか。')
  s.outcome={actual:c.actual,target:c.target,gap:c.target-c.actual}
  if(c.actual>=c.target) return stop('事業目標を達成。品質と次の期の変化を確認してください。','静観')
  const stages=c.stages
  if(c.linear!==true || !Array.isArray(stages)||!stages.length) return stop('工程ごとの流入、完了、待ちを追えますか。分岐や離脱はありますか。')
  s.flow=[]
  for(const [i,x] of stages.entries()){
    if(!x||!text(x.name)||!text(x.source)||![x.start,x.in,x.out,x.end,x.capacity].every(count)||
      x.start+x.in!==x.end+x.out||x.out>x.capacity||(i>0&&stages[i-1].out!==x.in)||
      (i===stages.length-1&&x.out!==c.actual)||s.flow.some(y=>y.name===x.name)) return stop('工程名・繰越・流入・完了・処理能力が一致するか、元の台帳で確認してください。')
    s.flow.push({name:x.name,change:x.end-x.start,spare:x.capacity-x.out,source:x.source})
  }
  const candidates=stages.filter(x=>x.end>x.start || (x.end>0&&x.capacity===x.out))
  if(candidates.length!==1) return stop('制約を一つに絞れません。各工程の待ち時間と流入不足を確認できますか。')
  const x=candidates[0]
  const room=Math.min(x.end,c.target-c.actual,...s.flow.slice(stages.indexOf(x)+1).map(y=>y.spare))
  s.constraint={stage:x.name,waiting:x.end,room}
  if(room<=0)return stop('後工程の余力がありません。そこで完了を増やせますか。')
}
