import {readFileSync} from 'node:fs'
import {run as step0} from '../skills/frame/run.mjs'
import {run as step1} from '../skills/bottleneck/run.mjs'
import {run as step2} from '../skills/first-principles/run.mjs'
import {run as step3} from '../skills/challenge/run.mjs'
import {run as step4} from '../skills/algorithm/run.mjs'
import {run as step5} from '../skills/selection/run.mjs'
import {run as step6} from '../skills/time-allocation/run.mjs'
import {run as step7} from '../skills/review/run.mjs'

const modules={'frame':step0,'bottleneck':step1,'first-principles':step2,'challenge':step3,'algorithm':step4,'selection':step5,'time-allocation':step6,'review':step7}
const order=Object.keys(modules).filter(k=>k!=='review')
const read=p=>readFileSync(new URL('../skills/'+p,import.meta.url),'utf8').trim()
export const text=v=> typeof v==='string' && !!v.trim() &&
  !/(未確認|未検証|未記入|不明|仮置き|要確認|^なし$|^[-?？]+$|\b(?:unknown|pending|tbd|todo|null|n\/a|unverified)\b)/i.test(v.trim())
export function guide(id){
  if(!Object.hasOwn(modules,id)) throw Error('Unknown procedure: '+id)
  return read(id+'/SKILL.md')+'\n\n'+read(id+'/references/guide.md')
}
function execute(ids,c){
  const s={skills:[]}
  const helpers={
    text,count:n=>Number.isSafeInteger(n)&&n>=0,
    record:id=>s.records?.find(f=>f.id===id&&f.observed===true),
    stop:(message,status='確認')=>{
      s.status=status
      if(status==='確認')s.questions=[message]
      else s.reason=message
    }
  }
  for(const id of ids){
    s.skills.push(id)
    modules[id](c,s,helpers)
    if(s.status){
      if(s.status==='確認'){
        s.resume=id
        s.instructions='skills/'+id+'/SKILL.md'
        delete s.candidate
      }
      break
    }
  }
  if(!s.status)s.status=s.decision.authority==='lead'?'経営判断':'委任'
  return s
}
export function analyze(c){
  if(!c||typeof c!=='object'||Array.isArray(c))throw Error('Input must be a JSON object')
  return execute(order,c)
}
export function recheck(before,current){
  const previous=analyze(before)
  if(!previous.decision)throw Error('前回の提案が確定していません')
  const r=execute(['review'],{previous,current})
  if(r.trial)r.next=analyze({...current,options:undefined,hypotheses:undefined,premise:undefined})
  return r
}
export function revise(snapshots){
  if(!Array.isArray(snapshots)||!snapshots.length)throw Error('時系列順の入力一式が必要です')
  const history=[]
  const seen=new Set()
  let result
  for(const snapshot of snapshots){
    const key=JSON.stringify(snapshot)
    if(seen.has(key))return {history,result,halt:'同じ入力が再登場したため停止'}
    seen.add(key)
    result=analyze(snapshot)
    history.push({at:result.skills.at(-1),status:result.status,question:result.questions?.[0]})
    if(result.status!=='確認')break
  }
  return {history,result}
}
