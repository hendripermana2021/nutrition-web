import { useMemo, useState } from 'react'

type Point = { x: number; y: number }
type Pattern = 'positive' | 'negative' | 'random' | 'curve' | 'u'
const mean = (a: number[]) => a.reduce((s,v)=>s+v,0)/a.length
function pearson(x: number[], y: number[]) {
  if(x.length<2) return NaN
  const mx=mean(x), my=mean(y)
  const a=x.map(v=>v-mx), b=y.map(v=>v-my)
  const d=Math.sqrt(a.reduce((s,v)=>s+v*v,0)*b.reduce((s,v)=>s+v*v,0))
  return d ? Math.max(-1,Math.min(1,a.reduce((s,v,i)=>s+v*b[i],0)/d)) : NaN
}
function ranks(a: number[]) {
  const sorted=a.map((v,i)=>({v,i})).sort((a,b)=>a.v-b.v), result=Array<number>(a.length)
  for(let i=0;i<sorted.length;){let j=i+1;while(j<sorted.length&&sorted[j].v===sorted[i].v)j++;for(let k=i;k<j;k++)result[sorted[k].i]=(i+1+j)/2;i=j}
  return result
}
function stats(p: Point[]) {const x=p.map(v=>v.x),y=p.map(v=>v.y);return {r:pearson(x,y),s:pearson(ranks(x),ranks(y))}}
const fmt=(v:number)=>Number.isFinite(v)?v.toFixed(3):'Tidak terdefinisi'
function Scatter({points,rank=false}:{points:Point[];rank?:boolean}) {
  const xx=rank?ranks(points.map(p=>p.x)):points.map(p=>p.x), yy=rank?ranks(points.map(p=>p.y)):points.map(p=>p.y)
  const loX=Math.min(...xx),hiX=Math.max(...xx),loY=Math.min(...yy),hiY=Math.max(...yy)
  const sx=(v:number)=>48+350*(v-loX)/(hiX-loX||1),sy=(v:number)=>220-185*(v-loY)/(hiY-loY||1)
  return <svg viewBox="0 0 440 260" className="w-full" role="img" aria-label={rank?'Scatterplot peringkat':'Scatterplot nilai asli'}>
    {Array.from({length:5},(_,i)=>{const x=loX+(hiX-loX)*i/4,y=loY+(hiY-loY)*i/4;return <g key={i}><path d={`M48 ${sy(y)} H398 M${sx(x)} 35 V220`} stroke="currentColor" opacity=".1"/><text x="42" y={sy(y)+4} textAnchor="end" fontSize="10" fill="currentColor">{y.toFixed(1)}</text><text x={sx(x)} y="235" textAnchor="middle" fontSize="10" fill="currentColor">{x.toFixed(1)}</text></g>})}
    <path d="M48 25 V220 H408" fill="none" stroke="currentColor" opacity=".5"/>
    {xx.map((x,i)=><circle key={i} cx={sx(x)} cy={sy(yy[i])} r="4" fill="#059669" opacity=".75"><title>{`X: ${x.toFixed(2)}, Y: ${yy[i].toFixed(2)}`}</title></circle>)}
    <text x="223" y="253" textAnchor="middle" fontSize="11" fill="currentColor">{rank?'Peringkat X':'X'}</text><text x="12" y="125" transform="rotate(-90 12 125)" textAnchor="middle" fontSize="11" fill="currentColor">{rank?'Peringkat Y':'Y'}</text>
  </svg>
}
const panel='rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900'
const btn='rounded-lg border border-slate-300 px-3 py-2 text-sm dark:border-slate-600'
export default function CorrelationLab(){
 const [pattern,setPattern]=useState<Pattern>('positive'),[n,setN]=useState(40),[noise,setNoise]=useState(15),[seed,setSeed]=useState(1),[outlier,setOutlier]=useState(false),[restricted,setRestricted]=useState(false),[swap,setSwap]=useState(false),[answer,setAnswer]=useState<number|null>(null)
 const base=useMemo(()=>{let state=seed>>>0;const random=()=>{state=(Math.imul(1664525,state)+1013904223)>>>0;return state/4294967296};return Array.from({length:n},(_,i)=>{const x=10*i/(n-1);const e=(random()+random()+random()-1.5)*noise;const y=pattern==='positive'?10+7*x:pattern==='negative'?80-7*x:pattern==='curve'?10+0.7*x*x:pattern==='u'?10+2*(x-5)**2:45;return {x,y:y+e}})},[pattern,n,noise,seed])
 const filtered=restricted?base.filter(p=>p.x>=3&&p.x<=7):base
 const added=outlier?[...filtered,{x:14,y:pattern==='negative'?100:-35}]:filtered
 const points=swap?added.map(p=>({x:p.y,y:p.x})):added
 const current=stats(points), original=stats(base)
 const matrixData=useMemo(()=>base.map(p=>[p.x,p.y,2*p.x+Math.sin(p.x*4)*3,Math.cos(p.x*3)]),[base])
 const names=['X','Y','Z (terkait X)','W (osilasi)']
 return <section className="space-y-5 text-slate-800 dark:text-slate-100">
 <header><p className="text-sm font-semibold text-emerald-600">RESEARCH ACADEMY · STATISTICS LAB</p><h2 className="text-2xl font-bold">Correlation Lab</h2><p className="text-sm">Eksperimen Pearson, Spearman, pencilan, dan pembatasan rentang dengan data sintetis.</p></header>
 <div className={panel}><h3 className="font-semibold">1. Atur eksperimen</h3><div className="my-3 grid gap-3 sm:grid-cols-2"><label>Pola hubungan<select className="mt-1 w-full rounded-lg border bg-transparent p-2" value={pattern} onChange={e=>setPattern(e.target.value as Pattern)}><option value="positive">Linear positif</option><option value="negative">Linear negatif</option><option value="random">Tanpa tren</option><option value="curve">Monoton nonlinear</option><option value="u">Berbentuk U</option></select></label><label>Jumlah data: {n}<input className="block w-full accent-emerald-600" type="range" min="10" max="150" value={n} onChange={e=>setN(+e.target.value)}/></label><label>Noise: {noise}<input className="block w-full accent-emerald-600" type="range" min="0" max="60" value={noise} onChange={e=>setNoise(+e.target.value)}/></label><div className="flex flex-wrap gap-2 items-center"><button type="button" className={btn} onClick={()=>setSeed(s=>s+1)}>Data baru</button><button type="button" className={btn} onClick={()=>{setPattern('positive');setN(40);setNoise(15);setSeed(1);setOutlier(false);setRestricted(false);setSwap(false);setAnswer(null)}}>Reset</button></div></div><div className="flex flex-wrap gap-4 text-sm">{([{label:'Tambahkan pencilan',value:outlier,set:setOutlier},{label:'Batasi X asli ke 3–7',value:restricted,set:setRestricted},{label:'Tukar X dan Y',value:swap,set:setSwap}]).map(c=><label key={c.label}><input type="checkbox" className="mr-2 accent-emerald-600" checked={c.value} onChange={e=>c.set(e.target.checked)}/>{c.label}</label>)}</div></div>
 <div className="grid gap-3 sm:grid-cols-3">{[{label:'Pearson r',v:fmt(current.r)},{label:'Spearman rs',v:fmt(current.s)},{label:'Pasangan data',v:points.length}].map(m=><div key={m.label} className={panel}><p className="text-sm">{m.label}</p><p className="text-2xl font-bold text-emerald-600">{m.v}</p></div>)}</div>
 <div className="grid gap-4 lg:grid-cols-2"><div className={panel}><h3 className="font-semibold">2. Nilai asli (Pearson)</h3><Scatter points={points}/></div><div className={panel}><h3 className="font-semibold">3. Peringkat (Spearman)</h3><Scatter points={points} rank/></div></div>
 <div className={panel}><h3 className="font-semibold">4. Dampak perubahan data</h3><div className="overflow-x-auto"><table className="mt-3 w-full text-left text-sm"><thead><tr><th>Data</th><th>Pearson</th><th>Spearman</th></tr></thead><tbody><tr><td>Awal ({base.length})</td><td>{fmt(original.r)}</td><td>{fmt(original.s)}</td></tr><tr><td>Eksperimen ({points.length})</td><td>{fmt(current.r)}</td><td>{fmt(current.s)}</td></tr></tbody></table></div><p className="mt-3 text-sm">Coba ubah pola menjadi U dan noise menjadi nol. Lalu pilih kurva monoton. Bandingkan kedua koefisien. Menukar X dan Y tidak mengubah korelasi.</p></div>
 <div className={panel}><h3 className="font-semibold">5. Correlation matrix</h3><p className="text-sm">Pearson pada data awal, sebelum pembatasan, pencilan, atau pertukaran sumbu.</p><div className="overflow-x-auto"><table className="mt-3 w-full text-center text-xs"><thead><tr><th></th>{names.map(v=><th key={v} className="p-2">{v}</th>)}</tr></thead><tbody>{names.map((v,i)=><tr key={v}><th className="p-2">{v}</th>{names.map((w,j)=>{const r=pearson(matrixData.map(p=>p[i]),matrixData.map(p=>p[j]));return <td key={w} className="p-3 font-semibold" style={{backgroundColor:Number.isFinite(r)?`rgba(${r>=0?'5,150,105':'220,38,38'},${Math.abs(r)*.25})`:undefined}}>{fmt(r)}</td>})}</tr>)}</tbody></table></div></div>
 <div className={panel}><h3 className="font-semibold">6. Tantangan pemahaman</h3><p className="my-2">Jika Pearson mendekati nol tetapi scatterplot berbentuk U, apa kesimpulannya?</p>{['Tidak ada hubungan apa pun.','Hubungan linear kecil, tetapi ada pola nonlinear.','X pasti menyebabkan Y.'].map((v,i)=><button type="button" key={v} className={`${btn} mb-2 block w-full text-left ${answer===i?'ring-2 ring-emerald-500':''}`} onClick={()=>setAnswer(i)}>{v}</button>)}{answer!==null&&<p role="status" className="mt-2 text-sm">{answer===1?'Benar! Pearson hanya merangkum pola linear.':'Belum tepat. Perhatikan bentuk scatterplot, bukan hanya koefisien.'}</p>}</div>
 <p className="text-xs text-slate-500">Data simulasi, bukan hasil penelitian. Koefisien tidak membuktikan kausalitas. Lab ini menghitung korelasi deskriptif, bukan inferensi statistik.</p>
 </section>
}
