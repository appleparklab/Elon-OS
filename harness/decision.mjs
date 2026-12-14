// One unit passes through every step. No loss, branching or rework.
const ok = s => typeof s === 'string' && !!s.trim()
const count = n => Number.isSafeInteger(n) && n >= 0
const phases = ['要件を疑う','削除','簡素化','高速化','自動化']
export function decide(c) {
  const skills = ['bottleneck']
  const result = (status, data) => ({status, skills, ...data})
  const ask = (...questions) => result('確認', {questions})
  if (!c || !ok(c.metric) || !ok(c.period) || !count(c.actual) || !count(c.goal) || !ok(c.source))
    return ask('いつの、何を数えた実績と目標ですか。根拠の記録を示してください。')
  if (c.actual >= c.goal) return result('静観',{reason:'今回の目標を達成。品質や次期の制約が変わったときに再評価。'})
  const s = c.stages
  if (!Array.isArray(s) || !s.length || c.linear !== true)
    return ask('同じ期間、同じ単位で各工程の流入・完了・期首と期末の待ち件数・処理能力を確認できますか。分岐や離脱はありますか。','待ち案件は何を待っていますか。通常の所要日数を超えていますか。')
  for (const [i,x] of s.entries()){
    if(!x || !ok(x.name) || !ok(x.source) || ![x.start,x.in,x.out,x.end,x.capacity].every(count))
      return ask((x?.name || '工程'+(i+1))+'の期首在庫、流入、完了、期末在庫、処理能力と出典は？')
    if(x.start+x.in !== x.out+x.end || x.out>x.capacity || (i && s[i-1].out!==x.in) || (i===s.length-1 && x.out!==c.actual))
      return ask(x.name+'の件数が整合しません。集計期間、取消、繰越、処理能力の定義を照合してください。')
  }
  if(new Set(s.map(x=>x.name)).size!==s.length) return ask('各工程に異なる名前を付けてください。')
  const growing=s.filter(x=>x.end>x.start || (x.end>0 && x.out===x.capacity))
  if(growing.length!==1) return ask(growing.length?'複数の待ちがあります。一工程だけを改善した場合の最終完了数と待ち日数を比較できますか。':'どの工程で通常より長く待っていますか。流入不足や需要の変化はありますか。')
  const x=growing[0]
  const room=Math.min(c.goal-x.out,x.end,...s.slice(s.indexOf(x)+1).map(y=>y.capacity-y.out))
  const evidence={period:c.period,metric:c.metric,actual:c.actual,goal:c.goal,source:c.source,stage:x.name,record:x.source,queue:[x.start,x.end],completed:x.out,capacity:x.capacity}
  if(room<=0) return ask('後工程や繰越の影響があります。'+x.name+'の待ちを減らして最終成果が増える根拠はありますか。')
  skills.push('first-principles','challenge')
  const h=c.analysis
  const probe=(...questions)=>result('確認',{evidence,questions})
  if(h?.stage!==x.name || ![h.need,h.assumption,h.cause,h.alternative,h.check,h.record,h.disproof].every(ok) || h.cause===h.alternative || h.verified!==true)
    return probe(x.name+'で成果に不可欠な条件と、慣習上の条件は何ですか。', '待ちの原因は処理能力、資料不足、予定日待ちのどれですか。別の説明と区別できる案件記録を現場で確認してください。')
  skills.push('algorithm')
  if(!Array.isArray(h.steps)) return probe('要件の目的と責任者を確認し、廃止できる作業から検討してください。')
  const choices=Array.isArray(h.options)? h.options.filter(o=>o && count(o.phase) && o.phase<5 && ok(o.action) && ok(o.tradeoff) && ok(o.link)) : []
  if(new Set(choices.map(o=>o.action)).size<2 || !ok(h.selected) || !ok(h.reason))
    return probe('現状維持を含めて複数の打ち手と副作用を比較し、全体の成果につながる一案を選べますか。')
  const pick=choices.find(o=>o.action===h.selected)
  if(!pick) return probe('どの候補を選びますか。')
  for(let i=0;i<=pick.phase;i++) if(!ok(h.steps[i])) return probe(phases[i]+'を先に検討してください。')
  skills.push('time-allocation')
  if(!ok(h.owner) || !['lead','team'].includes(h.authority) || !ok(h.rights))
    return probe('担当者は誰ですか。現場で決められない具体的な権限上の理由はありますか。')
  if(h.safe!==true || !ok(h.guard) || !ok(h.rollback) || !ok(h.review) || !count(h.target) || h.target<=c.actual || h.target>c.actual+room)
    return probe('必須条件を守れるか確認し、品質の中止条件、戻し方、判定日、検証目標を示してください。今回の追加完了の試算上限は '+room+' 件です。')
  return result(h.authority==='lead'?'経営判断':'委任',{evidence,hypothesis:h.cause,alternative:h.alternative,test:h.check,record:h.record,disproof:h.disproof,action:pick.action,link:pick.link,risk:pick.tradeoff,reason:h.reason,owner:h.owner,rights:h.rights,target:h.target,guard:h.guard,rollback:h.rollback,review:h.review,phase:phases[pick.phase]})
}

export function review(previous,current) {
  const plan=decide(previous)
  if(!['経営判断','委任'].includes(plan.status)) throw Error('前回の有効な提案が必要です')
  const f=current?.followup
  const report=(status,reason)=>({status,skills:['review'],reason})
  if(!f || f.from!==previous.period || f.action!==plan.action || current.metric!==previous.metric || !ok(current.period) || current.period===previous.period || !ok(f.record))
    return report('確認','前回の対象期間・施策、今回の実測期間、同じ指標と実施記録を照合してください。')
  if(f.breached===true) return report('中止を提案',plan.rollback+'（'+f.record+'）')
  if(f.executed!==true || f.breached!==false || f.comparable!==true || !count(current.actual) || !ok(current.source))
    return report('評価保留','実施の有無、品質、比較可能性、実績の出典を確認してください。')
  const diff=current.actual-previous.actual
  const outcome=current.actual>=plan.target?'検証目標達成':diff>0?'改善・目標未達':'仮説を再検討'
  const next=decide({...current,analysis:undefined})
  return {...report(outcome,'前後差のみでは因果関係を確定できません。'),delta:diff,actual:current.actual,target:plan.target,record:f.record,source:current.source,next}
}