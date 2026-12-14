import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {decide,review} from '../harness/decision.mjs'
const read=name=>JSON.parse(readFileSync(new URL('../examples/'+name+'.json',import.meta.url)))
const setup=()=>read('setup')
test('集計値だけでは提案しない',()=>assert.equal(decide(read('missing')).action,undefined))
test('同じ8対4でも資料待ち',()=>assert.equal(decide(read('documents')).evidence.stage,'資料提出'))
test('設定待ちの経営判断',()=>assert.equal(decide(setup()).status,'経営判断'))
test('決裁権が現場にあれば委任',()=>{const c=setup();c.analysis.authority='team';c.analysis.rights='現場裁量';assert.equal(decide(c).status,'委任')})
test('達成時は静観',()=>assert.equal(decide({...setup(),goal:4}).status,'静観'))
for(const [label,edit] of Object.entries({
  '工程不整合':c=>c.stages[1].in++,
  '複数の待ち':c=>{c.stages[0].start=1;c.stages[0].end=1;c.stages[0].capacity=8},
  '現場未確認':c=>c.analysis.verified=false,
  '反証条件なし':c=>delete c.analysis.disproof,
  '安全未確認':c=>c.analysis.safe=false,
  '過大な予測':c=>c.analysis.target=10,
  '自動化への飛躍':c=>c.analysis.options[0].phase=4,
  '比較案なし':c=>c.analysis.options.pop(),
  '権限不明':c=>delete c.analysis.rights
}))test(label,()=>{const c=setup();edit(c);assert.equal(decide(c).status,'確認')})
test('再判定で古い仮説を使い回さない',()=>{const r=review(setup(),read('next'));assert.equal(r.delta,2);assert.equal(r.next.status,'確認');assert.deepEqual(r.next.evidence.queue,[4,6])})
for(const [key,value,status] of [['executed',false,'評価保留'],['breached',true,'中止を提案'],['from','別案件','確認'],['comparable',false,'評価保留']])
  test(key,()=>{const n=read('next');n.followup[key]=value;assert.equal(review(setup(),n).status,status)})