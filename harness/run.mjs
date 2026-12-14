import {readFileSync,writeFileSync,mkdirSync} from 'node:fs'
import {resolve,join} from 'node:path'
import {decide,review} from './decision.mjs'
import {analyze,recheck,revise,guide} from './engine.mjs'
const read=file=>JSON.parse(readFileSync(file,'utf8').replace(/^\uFEFF/,''))
const [mode,...args]=process.argv.slice(2)
try{
  const commands={analyze,recheck,revise,guide,decide,review}
  const save=args.at(-1)==='--save'
  if(save)args.pop()
  if(!Object.hasOwn(commands,mode)||args.length!==commands[mode].length)
    throw Error('node harness/run.mjs analyze case.json | recheck before.json after.json | revise snapshots.json | guide name [--save]')
  const inputs=mode==='guide'?args:args.map(read)
  const output=commands[mode](...inputs)
  console.log(typeof output==='string'?output:JSON.stringify(output,null,2))
  if(save){
    const dir=resolve('private','history')
    mkdirSync(dir,{recursive:true})
    const path=join(dir,Date.now()+'.json')
    writeFileSync(path,JSON.stringify({mode,inputs,output},null,2),{flag:'wx',mode:0o600})
    console.error(path)
  }
}catch(e){console.error(e.message);process.exitCode=1}
