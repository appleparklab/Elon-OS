export function run(c,s,{text,count,record,stop}){
  const phases=['要件を疑う','削除','簡素化','高速化','自動化']
  if(!Array.isArray(c.options)||c.options.length<2 || c.options.some(o=>!o||!text(o.action))||
    new Set(c.options.map(o=>o.action.trim())).size!==c.options.length) return stop('現状維持と比較する異なる二案を用意できますか。')
  s.comparison=[{action:'現状維持',projected:c.actual,cost:0,minutes:0}]
  for(const o of c.options){
    if(o.cause!==s.hypothesis) return stop('原因の見立てに合う案を作り直してください。')
    if(!count(o.phase)||o.phase>=phases.length||![o.gain,o.cost,o.minutes].every(count)||![o.link,o.tradeoff].every(text)||!record(o.basis))
      return stop('案ごとの効果の根拠、追加費用、経営者の時間、副作用は何ですか。')
    const missing=phases.slice(0,o.phase+1).find((_,i)=>!Array.isArray(c.steps)||!text(c.steps[i]))
    if(missing)return stop('先に「'+missing+'」を検討し、残す理由か変更点を記録してください。')
    const projected=c.actual+Math.min(s.constraint.room,o.gain)
    s.comparison.push({action:o.action,phase:phases[o.phase],projected,cost:o.cost,minutes:o.minutes,
      risk:o.tradeoff,link:o.link,basis:record(o.basis).source,eligible:projected>c.actual&&!!record(o.clearance)})
  }
}
