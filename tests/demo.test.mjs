import test from 'node:test'
import assert from 'node:assert/strict'
import {trace} from '../harness/demo.mjs'

test('見積もりの相談から再判定まで、証拠の追加ごとに停止点が変わる',()=>{
  const rows=trace().map(row=>row.result)
  assert.deepEqual(rows.map(r=>r.status),['確認','確認','確認','確認','経営判断','検証目標達成','確認'])
  assert.deepEqual(rows.map(r=>r.skills.at(-1)),['bottleneck','challenge','algorithm','time-allocation','time-allocation','review','challenge'])
  assert.equal(rows.filter(r=>r.action).length,1)
  assert.equal(rows[5].delta,1)
  assert.equal(rows[6].action,undefined)
})
