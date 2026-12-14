// A fictional quote workflow. Each call runs the same functions as the CLI.
import {decide,review} from './decision.mjs'
import {pathToFileURL} from 'node:url'

export function trace(){
  const input={metric:'週の見積送付件数',period:'W1',actual:3,goal:5,source:'架空の送付台帳 W1'}
  const rows=[]
  const run=(label)=>rows.push({label,result:decide(input)})
  run('相談のみ')
  input.linear=true
  input.stages=[
    {name:'見積作成',start:0,in:5,out:5,end:0,capacity:6,source:'作成票 W1'},
    {name:'承認と送付',start:0,in:5,out:3,end:2,capacity:3,source:'承認票 W1'}
  ]
  run('工程記録を追加')
  const h=input.analysis={
    stage:'承認と送付',need:'値引き権限を守る',assumption:'全件に社長の承認が必要',
    cause:'社長の確認枠が足りない',alternative:'担当者の作成が遅い',
    check:'未送付分も締切前に完成し、修正依頼なしで社長の確認待ち。週の確認枠は使用済み。',
    record:'架空の作成時刻と承認履歴 W1',verified:true,disproof:'作成直後に承認済みなら承認待ち説を退ける'
  }
  run('別の原因を記録で検証')
  h.steps=['値引きは社長決裁。標準価格は社内方針で全件確認。','標準価格の社長確認のみ試験的に省く']
  h.options=[
    {phase:1,action:'標準価格の見積もりだけ部門長決裁にする試行を承認する',tradeoff:'例外の誤分類',link:'部門長が標準案件を引き受けて週の送付枠を増やす'},
    {phase:3,action:'社長の確認時間を増やす',tradeoff:'他の判断が遅れる',link:'送付できる枠が増える'}
  ]
  h.selected=h.options[0].action
  h.reason='例外の審査を維持し、社長の時間を追加せずに試せる'
  run('案を比較、権限は未確認')
  Object.assign(h,{authority:'lead',owner:'営業部門長',rights:'決裁規程上、試行の承認は社長のみ',
    safe:true,target:4,guard:'権限外の見積もりを一件でも検出',rollback:'全件を社長決裁に戻す',review:'W2末'})
  run('権限と中止条件を確認')
  const next={...input,period:'W2',actual:4,source:'架空の送付台帳 W2',analysis:undefined,
    stages:[{...input.stages[0],source:'作成票 W2'},{...input.stages[1],start:2,out:4,end:3,capacity:4,source:'承認票 W2'}],
    followup:{from:input.period,action:h.selected,record:'架空の試行記録 W2',executed:true,comparable:true,breached:false}}
  const result=review(input,next)
  rows.push({label:'翌週の実績と比較',result},{label:'前回の仮説を外して再判定',result:result.next})
  return rows
}
if(process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href){
  for(const {label,result:r} of trace()){
    console.log(label+' → '+r.status+'  ['+r.skills.join(' → ')+']')
    console.log('  '+(r.questions?.[0] ?? r.action ?? r.reason))
  }
}
