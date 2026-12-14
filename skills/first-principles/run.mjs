export function run(c,s,{text,stop,record}){
  const p=c.premise
  if(!p||p.stage!==s.constraint.stage||![p.required,p.custom,p.owner].every(text)||p.required.trim()===p.custom.trim()||!record(p.basis))
    return stop('守るべき条件と現在の慣習を分け、誰が何のために決めたかを規程で確認できますか。')
  s.premise={preserve:p.required,question:p.custom,owner:p.owner,basis:record(p.basis).source}
}
