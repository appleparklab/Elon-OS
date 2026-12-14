export function run(c,s,{text,stop}){
  if(![c.goal,c.request,c.period,c.metric,c.source].every(text)) return stop('何をいつまでに改善しますか。現在の依頼、成果指標、対象期間と記録を示してください。')
  s.question={goal:c.goal,proposed:c.request,measure:c.metric,period:c.period,source:c.source}
  if(!Array.isArray(c.facts)) return stop('相談を裏付ける記録と、まだ推測の部分を分けられますか。')
  s.records=[]
  s.unconfirmed=[]
  for(const f of c.facts){
    if(!f || !text(f.id) || !text(f.note)) return stop('各観察に識別子と内容を付けてください。')
    if([...s.records,...s.unconfirmed].some(x=>x.id===f.id)) return stop('同じ識別子の記録が複数あります。')
    if(f.kind==='record' && text(f.source) && f.period===c.period && typeof f.observed==='boolean') s.records.push(f)
    else s.unconfirmed.push(f)
  }
}
