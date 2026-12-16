import SASFileManager from './SASFileManager'
import type {VirtualFile} from '../../lib/sas/runtime/fileSystem'
import SASCodeEditor from './SASCodeEditor'
import SASToolbar from './SASToolbar'
import SASOutput from './SASOutput'
import {useEffect,useRef,useState} from 'react'
import type {SASLab,Result} from '../../lib/sas/types'
import './sas.css'
export default function SASPlayground({config}:{config:SASLab}){
 const [files,setFiles]=useState<VirtualFile[]>([]);
 const [code,setCode]=useState(config.initialCode),[result,setResult]=useState<Result|null>(null),[running,setRunning]=useState(false),[tab,setTab]=useState('Results');const worker=useRef<Worker|null>(null);const timer=useRef<ReturnType<typeof setTimeout>|null>(null)
 const cleanup=()=>{worker.current?.terminate();worker.current=null;if(timer.current!==null)clearTimeout(timer.current);timer.current=null}
 useEffect(()=>()=>cleanup(),[])
 const stop=()=>{cleanup();setRunning(false);setTab('Log');setResult({success:false,datasets:[],tables:[],charts:[],logs:['WARNING: Execution stopped.']})}
 const run=()=>{cleanup();setRunning(true);setResult(null);const w=new Worker(new URL('../../lib/sas/worker.ts',import.meta.url),{type:'module'});worker.current=w;w.onmessage=(e:MessageEvent<Result>)=>{setResult(e.data);setTab(e.data.success?'Results':'Log');cleanup();setRunning(false)};w.onerror=()=>{stop()};timer.current=setTimeout(stop,10000);w.postMessage({code,files})}
 return <section className="sas-lab"><h3>{config.title}</h3><p>{config.description}</p><SASFileManager files={files} onChange={setFiles} disabled={running}/><SASToolbar run={run} stop={stop} running={running} reset={()=>{cleanup();setRunning(false);setCode(config.initialCode);setResult(null)}}/><div className="sas-grid"><SASCodeEditor code={code} setCode={setCode}/><SASOutput result={result} tab={tab} setTab={setTab}/></div>{config.codeExplanations?.map((e,i)=><p key={i}><code>{e.code}</code> — {e.explanation}</p>)}{config.interpretation?.map((v,i)=><p key={i}>{v}</p>)}{config.exercises?.map((e,i)=><details key={i}><summary>{e.title}</summary><p>{e.instruction}</p>{e.hint&&<p>Hint: {e.hint}</p>}{e.expectedResult&&<p>Expected: {e.expectedResult}</p>}</details>)}</section>
}