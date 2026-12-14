import {readFileSync} from 'node:fs'
import {revise,recheck} from './engine.mjs'
const read=f=>JSON.parse(readFileSync(new URL('../examples/'+f+'.json',import.meta.url)))
const c=read('quote')
const snapshots=['stages','premise','hypotheses','options','budget','reviewDate'].map(key=>({...c,[key]:undefined}))
const {history,result}=revise([...snapshots,c])
for(const row of history)console.log(row.at+' → '+row.status+'　'+(row.question??''))
console.table(result.comparison.map(x=>({案:x.action,完了見込み:x.projected,追加費用:x.cost,経営者の分数:x.minutes})))
console.log(result.decision.action+'。'+result.rule)
const r=recheck(c,read('quote-next'))
console.log(r.status+' → '+r.next.status+'　'+r.next.questions[0])
