export function run(c,s,{text,stop,record}){
  const option=c.options.find(o=>o.action===s.candidate.action)
  const a=option.authority
  if(!a||!['lead','team'].includes(a.level)||![a.owner,a.rights].every(text)||!record(a.basis))
    return stop('誰が実施し、誰に決裁権がありますか。決裁規程を確認してください。')
  if(![option.guard,option.rollback,c.reviewDate].every(text))
    return stop('中止する条件、元に戻す方法、次回判定日を決めてください。')
  s.decision={action:option.action,owner:a.owner,authority:a.level,rights:a.rights,source:record(a.basis).source,
    guard:option.guard,rollback:option.rollback,review:c.reviewDate,target:s.candidate.projected}
}
