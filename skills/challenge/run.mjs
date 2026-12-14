export function run(c,s,{text,stop}){
  const list=c.hypotheses
  if(!Array.isArray(list)||list.length<2||list.some(h=>!h||!text(h.name)||!text(h.disproof))||
    new Set(list.map(h=>h.name.trim())).size!==list.length) return stop('主な原因と別の説明、それぞれが外れたと分かる観察を挙げてください。')
  s.tests=[]
  for(const h of list){
    if(!Array.isArray(h.predictions)||!h.predictions.length||h.predictions.some(p=>!p||!text(p.id)||typeof p.expected!=='boolean')||
       new Set(h.predictions.map(p=>p.id)).size!==h.predictions.length) return stop('各仮説について、どの記録に何が現れるはずですか。')
    const hits=[],misses=[],unknown=[]
    for(const p of h.predictions){
      const item=s.records.find(f=>f.id===p.id)
      if(!item) unknown.push(p.id)
      else if(item.observed===p.expected) hits.push(p.id)
      else misses.push(p.id)
    }
    s.tests.push({name:h.name,hits,misses,unknown,disproof:h.disproof})
  }
  const live=s.tests.filter(t=>!t.misses.length)
  if(live.length!==1 || live[0].unknown.length || !live[0].hits.some(id=>s.records.find(f=>f.id===id).observed))
    return stop('記録で区別できる原因が一つに絞れません。未確認の観察や矛盾した記録を調べてください。')
  s.hypothesis=live[0].name
}
