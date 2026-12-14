import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {analyze,guide,revise,recheck} from '../harness/engine.mjs'
import {decide} from '../harness/decision.mjs'
const read=name=>JSON.parse(readFileSync(new URL('../examples/'+name+'.json',import.meta.url)))
const quote=()=>read('quote')
const after=()=>read('quote-next')

test('全手順と参考資料を単体で読み込める',()=>{
  const c=quote()
  for(const id of [...analyze(c).skills,...recheck(c,after()).skills]){
    assert.match(guide(id),/判断を保留する条件/)
    assert.match(guide(id),/実施手順/)
  }
  assert.throws(()=>guide('../private'))
})
test('採用案を指定せず比較し、予測が変われば逆転する',()=>{
  const c=quote()
  assert.equal(analyze(c).decision.action,c.options[0].action)
  c.options[1].gain=2
  assert.equal(analyze(c).decision.action,c.options[1].action)
  c.minutes=15
  assert.equal(analyze(c).decision.action,c.options[0].action)
})
test('権限移譲',()=>{
  const c=quote()
  c.options[0].authority.level='team'
  c.options[0].authority.rights='委任済み'
  assert.equal(analyze(c).status,'委任')
})
test('対立仮説に切り替え、旧案を排除',()=>{
  const c=quote()
  c.facts[0].observed=false
  c.facts[1].observed=true
  const r=analyze(c)
  assert.equal(r.hypothesis,'作成遅れ')
  assert.equal(r.resume,'algorithm')
  assert.equal(r.decision,undefined)
})
for(const [label,key,mutate] of [
 ['根拠の内容が未確認','frame',c=>c.facts[0].note='未確認'],
 ['待ちが整合しない','bottleneck',c=>c.stages[1].end++],
 ['慣習を根拠にしない','first-principles',c=>c.premise.basis='missing'],
 ['伝聞','challenge',c=>c.facts[0].kind='report'],
 ['別期間','challenge',c=>c.facts[0].period='W0'],
 ['競合する説明','challenge',c=>c.facts[1].observed=true],
 ['反証条件なし','challenge',c=>c.hypotheses[1].disproof='TBD'],
 ['自動化への飛躍','algorithm',c=>c.options[0].phase=4],
 ['同点','selection',c=>c.options[1].minutes=10],
 ['予算超過','selection',c=>c.options.forEach(o=>o.cost=100)],
 ['時間超過','selection',c=>c.minutes=1],
 ['権限の根拠不足','time-allocation',c=>c.options[0].authority.basis='missing'],
 ['中止条件未確認','time-allocation',c=>c.options[0].guard='未確認']
])test(label,()=>{
  const c=quote()
  mutate(c)
  const r=analyze(c)
  assert.equal(r.resume,key)
  assert.equal(r.decision,undefined)
})
test('新しい証拠で再開し、同じ入力で停止',()=>{
  const a=quote(),b=quote()
  a.facts=[]
  assert.equal(revise([a,b]).result.status,'経営判断')
  assert.equal(revise([a,a,b]).history.length,1)
})
test('翌週は新しい証拠が必要',()=>{
  const n=after()
  const r=recheck(quote(),n)
  assert.equal(r.delta,1)
  assert.equal(r.next.status,'確認')
  n.followup.breached=true
  assert.equal(recheck(quote(),n).status,'中止を提案')
  n.followup.breached=false
  n.followup.executed=false
  assert.equal(recheck(quote(),n).status,'評価保留')
})
test('旧形式も未確認を通さない',()=>{
  const c=read('setup')
  c.analysis.record='未確認'
  assert.equal(decide(c).status,'確認')
})
test('別業種の処理能力を検証する',()=>{
  const c=quote()
  c.metric='週の配送数'
  c.stages=[{name:'梱包',in:5,out:3,start:0,end:2,capacity:3,source:'梱包台帳'},
    {name:'集荷',in:3,out:3,start:0,end:0,capacity:3,source:'出荷票'}]
  assert.equal(analyze(c).constraint.room,0)
  assert.equal(analyze(c).status,'確認')
})
