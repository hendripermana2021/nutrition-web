import type {Result} from '../../lib/sas/types'
import SASChart from './SASChart'
import {renderTable} from './SASResultTable'
import SASDataTable from './SASDataTable'
import SASLog from './SASLog'
export default function SASOutput({result,tab,setTab}:{result:Result|null,tab:string,setTab:(v:string)=>void}){return <div className="sas-output"><div className="sas-toolbar">{['Results','Data','Log'].map(t=><button key={t} aria-pressed={tab===t} onClick={()=>setTab(t)}>{t}</button>)}</div>{!result?<p>Click Run to execute the program.</p>:tab==='Log'?<SASLog logs={result.logs}/>:tab==='Data'?result.datasets.map(d=><SASDataTable key={d.name} d={d}/>):<>{result.tables.map((t,i)=><div key={i}><h4>{t.title}</h4>{renderTable(t.columns,t.rows)}</div>)}{result.charts.map((c,i)=><div key={i}><h4>{c.title}</h4><SASChart c={c}/></div>)}</>}</div>}
