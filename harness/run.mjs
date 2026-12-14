import {readFileSync,writeFileSync,mkdirSync} from 'node:fs'
import {resolve,join} from 'node:path'
import {decide,review} from './decision.mjs'
const read=file=>JSON.parse(readFileSync(file,'utf8').replace(/^\uFEFF/,''))
const [mode,...args]=process.argv.slice(2)
try{
  const n=mode==='review'?2:1
  if(!['review','decide'].includes(mode)||![n,n+1].includes(args.length)||args[n] && args[n]!=='--save')
    throw Error('node harness/run.mjs decide case.json [--save]  /  review previous.json current.json [--save]')
  const inputs=args.slice(0,n).map(read)
  const output=n===2?review(...inputs):decide(inputs[0])
  console.log(JSON.stringify(output,null,2))
  if(args[n]){
    const dir=resolve('private','history')
    mkdirSync(dir,{recursive:true})
    const path=join(dir,Date.now()+'.json')
    writeFileSync(path,JSON.stringify({mode,inputs,output},null,2),{flag:'wx',mode:0o600})
    console.error(path)
  }
}catch(e){console.error(e.message);process.exitCode=1}