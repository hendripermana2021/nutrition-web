import { useMemo, useState } from 'react'

type Point = { x: number; y: number }
const base: Point[] = [{x:1,y:2},{x:2,y:4},{x:3,y:5},{x:4,y:4},{x:5,y:6}]
const mean = (v:number[]) => v.reduce((s,x)=>s+x,0)/v.length
const fmt = (v:number) => Number.isFinite(v) ? v.toLocaleString('id-ID',{maximumFractionDigits:3}) : '—'
const panel = 'rounded-2xl border border-slate-200 p-4 sm:p-6 space-y-4 dark:border-slate-700'
const btn = 'rounded-lg border border-emerald-600 px-3 py-2 text-sm font-medium hover:bg-emerald-500/10'
function fit(d:Point[]) {
 const mx=mean(d.map(p=>p.x)), my=mean(d.map(p=>p.y))
 const xx=d.reduce((s,p)=>s+(p.x-mx)**2,0)
 const b=d.reduce((s,p)=>s+(p.x-mx)*(p.y-my),0)/xx, a=my-b*mx
 const sse=d.reduce((s,p)=>s+(p.y-a-b*p.x)**2,0), sst=d.reduce((s,p)=>s+(p.y-my)**2,0)
 return {a,b,sse,sst,r2:sst>0?1-sse/sst:NaN,mx,xx,rmse:Math.sqrt(sse/d.length),se:Math.sqrt(sse/(d.length-2))}
}
function Range({label,value,min,max,step=1,onChange}:{label:string;value:number;min:number;max:number;step?:number;onChange:(v:number)=>void}) {return <label className="block space-y-1"><span className="flex justify-between text-sm"><span>{label}</span><strong>{fmt(value)}</strong></span><input className="w-full accent-emerald-600" type="range" min={min} max={max} step={step} value={value} onChange={e=>onChange(Number(e.target.value))}/></label>}
function Plot({data,a,b,residual=false,prediction}:{data:Point[];a:number;b:number;residual?:boolean;prediction?:number}) {
 const points=residual?data.map(p=>({x:a+b*p.x,y:p.y-a-b*p.x})):data
 const xs=points.map(p=>p.x); if(prediction!==undefined&&!residual)xs.push(prediction)
 const xmin=Math.min(...xs), xmax=Math.max(...xs), dx=Math.max(1,xmax-xmin)
 const ys=points.map(p=>p.y); ys.push(...(residual?[0]:[a+b*xmin,a+b*xmax]))
 const ymin=Math.min(...ys), ymax=Math.max(...ys), dy=Math.max(1,ymax-ymin)
 const X=(x:number)=>48+(x-xmin)/dx*470, Y=(y:number)=>245-(y-ymin+dy*.1)/(dy*1.2)*210
 return <svg viewBox="0 0 550 285" className="w-full" role="img" aria-label={residual?'Grafik residual':'Scatterplot dan garis regresi'}>
 {Array.from({length:6},(_,i)=>{const v=ymin+dy*i/5;return <g key={i}><line x1="48" x2="518" y1={Y(v)} y2={Y(v)} stroke="currentColor" opacity=".12"/><text x="42" y={Y(v)+4} textAnchor="end" fontSize="11" fill="currentColor">{fmt(v)}</text></g>})}
 <path d="M48 25 V245 H518" stroke="currentColor" opacity=".5" fill="none"/>
 <line x1={X(xmin)} x2={X(xmax)} y1={Y(residual?0:a+b*xmin)} y2={Y(residual?0:a+b*xmax)} stroke="#059669" strokeWidth="2.5" strokeDasharray={residual?'5 4':undefined}/>
 {points.map((p,i)=><g key={i}>{!residual&&<line x1={X(p.x)} x2={X(p.x)} y1={Y(p.y)} y2={Y(a+b*p.x)} stroke="#dc2626" opacity=".45"/>}<circle cx={X(p.x)} cy={Y(p.y)} r="4" fill="#2563eb"><title>{fmt(p.x)}, {fmt(p.y)}</title></circle></g>)}
 {prediction!==undefined&&!residual&&<circle cx={X(prediction)} cy={Y(a+b*prediction)} r="6" fill="#d97706"/>}
 {Array.from({length:6},(_,i)=>{const v=xmin+dx*i/5;return <text key={i} x={X(v)} y="262" textAnchor="middle" fontSize="11" fill="currentColor">{fmt(v)}</text>})}
 <text x="283" y="282" textAnchor="middle" fontSize="12" fill="currentColor">{residual?'Fitted value':'Prediktor X'}</text></svg>
}
function Metric({label,value}:{label:string;value:string}) {return <div className="rounded-xl bg-slate-100 p-3 dark:bg-slate-800"><div className="text-xs opacity-70">{label}</div><strong className="text-xl tabular-nums">{value}</strong></div>}
export default function LinearRegressionLab(){
 const [a,setA]=useState(1),[b,setB]=useState(1.5)
 const [pattern,setPattern]=useState('linear'),[noise,setNoise]=useState(10),[seed,setSeed]=useState(42),[outlier,setOutlier]=useState(false),[n,setN]=useState(40),[prediction,setPrediction]=useState(4),[answer,setAnswer]=useState<number|null>(null)
 const best=fit(base), manualSSE=base.reduce((s,p)=>s+(p.y-a-b*p.x)**2,0)
 const data=useMemo(()=>{let s=seed>>>0;const u=()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return (s+.5)/4294967296};const d=Array.from({length:n},()=>{const x=u()*10,z=Math.sqrt(-2*Math.log(u()))*Math.cos(2*Math.PI*u());return {x,y:(pattern==='curve'?100+4*(x-5)**2:210-15*x)+z*noise*(pattern==='fan'?.2+x/3:1)}});if(outlier)d.push({x:14,y:240});return d},[pattern,noise,seed,outlier,n])
 const m=fit(data), pred=m.a+m.b*prediction, h=1/data.length+(prediction-m.mx)**2/m.xx
 // Normal approximation, not exact Student-t intervals.
 const cm=1.96*m.se*Math.sqrt(h), pm=1.96*m.se*Math.sqrt(1+h)
 const outside=prediction<Math.min(...data.map(p=>p.x))||prediction>Math.max(...data.map(p=>p.x))
 return <div className="space-y-6 text-slate-900 dark:text-slate-100">
 <header><p className="text-sm font-semibold text-emerald-600">STATISTICS LAB</p><h2 className="text-2xl font-bold">Linear Regression Laboratory</h2><p className="text-sm opacity-75">Eksperimen garis OLS, residual, diagnostik dan prediksi.</p></header>
 <section className={panel}><h3 className="text-lg font-semibold">01 — Cari garis OLS terbaik</h3><Plot data={base} a={a} b={b}/><Range label="Intercept" value={a} min={-2} max={5} step={.1} onChange={setA}/><Range label="Slope" value={b} min={-1} max={3} step={.1} onChange={setB}/><div className="grid grid-cols-2 gap-2"><Metric label="SSE saat ini" value={fmt(manualSSE)}/><Metric label="SSE minimum" value={fmt(best.sse)}/></div><div className="overflow-x-auto"><table className="w-full text-right text-sm"><thead><tr>{['X','Y','Prediksi','Residual','Residual²'].map(t=><th key={t} className="p-2">{t}</th>)}</tr></thead><tbody>{base.map(p=>{const y=a+b*p.x,e=p.y-y;return <tr key={p.x} className="border-t border-slate-200 dark:border-slate-700">{[p.x,p.y,y,e,e*e].map((v,i)=><td key={i} className="p-2">{fmt(v)}</td>)}</tr>})}</tbody></table></div><div className="flex flex-wrap gap-2"><button type="button" className={btn} onClick={()=>{setA(best.a);setB(best.b)}}>Fit OLS otomatis</button><button type="button" className={btn} onClick={()=>{setA(1);setB(1.5)}}>Reset</button></div></section>
 <section className={panel}><h3 className="text-lg font-semibold">02 — Model fitting dan diagnostik</h3><label className="block text-sm">Pola data<select className="mt-1 block w-full rounded-lg border bg-transparent p-2 dark:bg-slate-900" value={pattern} onChange={e=>setPattern(e.target.value)}><option value="linear">Linear</option><option value="curve">Melengkung</option><option value="fan">Heteroskedastisitas</option></select></label><Range label="Jumlah peserta dasar" value={n} min={10} max={150} onChange={setN}/><Range label="Noise" value={noise} min={1} max={40} onChange={setNoise}/><label className="flex gap-2 text-sm"><input type="checkbox" checked={outlier} onChange={e=>setOutlier(e.target.checked)}/> Tambahkan pengamatan leverage tinggi</label><button type="button" className={btn} onClick={()=>setSeed(v=>v+1)}>Buat sampel baru</button><Plot data={data} a={m.a} b={m.b}/><div className="grid grid-cols-2 sm:grid-cols-3 gap-2">{[['Intercept',m.a],['Slope',m.b],['R²',m.r2],['Adjusted R²',1-(1-m.r2)*(data.length-1)/(data.length-2)],['SSE',m.sse],['Training RMSE',m.rmse]].map(([label,value])=><Metric key={String(label)} label={String(label)} value={fmt(Number(value))}/>)}</div><h4 className="font-semibold">Residual vs fitted</h4><Plot data={data} a={m.a} b={m.b} residual/><p className="text-sm opacity-75">Pola melengkung atau kipas dapat menandakan masalah model. Titik leverage tinggi dapat mengubah slope; jangan otomatis menghapusnya.</p></section>
 <section className={panel}><h3 className="text-lg font-semibold">03 — Prediksi dan interval</h3><Range label="Caregiving (jam/hari)" value={prediction} min={0} max={16} step={.5} onChange={setPrediction}/><Plot data={data} a={m.a} b={m.b} prediction={prediction}/><Metric label="Prediksi aktivitas (menit/minggu)" value={fmt(pred)}/>{outside&&<p className="text-sm font-medium text-amber-600">Peringatan: extrapolation di luar rentang data.</p>}<div className="grid sm:grid-cols-2 gap-2"><Metric label="CI mean 95% (aproksimasi)" value={`${fmt(pred-cm)} – ${fmt(pred+cm)}`}/><Metric label="PI individu 95% (aproksimasi)" value={`${fmt(pred-pm)} – ${fmt(pred+pm)}`}/></div><svg viewBox="0 0 550 100" className="w-full" role="img" aria-label="Perbandingan lebar interval"><line x1="275" x2="275" y1="8" y2="90" stroke="currentColor" opacity=".3"/>{[{w:cm,y:30,c:'#059669',t:'CI mean'},{w:pm,y:72,c:'#2563eb',t:'PI individu'}].map(g=><g key={g.t}><text x="5" y={g.y-10} fontSize="12" fill="currentColor">{g.t}</text><line x1={275-230*g.w/Math.max(pm,1e-9)} x2={275+230*g.w/Math.max(pm,1e-9)} y1={g.y} y2={g.y} stroke={g.c} strokeWidth="4"/><circle cx="275" cy={g.y} r="5" fill={g.c}/></g>)}</svg><p className="text-xs opacity-75">Interval menggunakan nilai kritis normal 1,96, bukan t eksak. Berlaku sebagai ilustrasi model linear dengan kesalahan independen dan homoskedastik; pola kurva atau kipas dapat membuat interval tidak valid.</p></section>
 <section className={panel}><h3 className="text-lg font-semibold">04 — Assessment</h3><p>Jika Y aktual = 130 dan prediksi = 150, berapa residual?</p>{['20','−20','280'].map((v,i)=><button type="button" key={v} className={`${btn} block w-full text-left ${answer===i?'bg-emerald-500/10':''}`} onClick={()=>setAnswer(i)}>{v}</button>)}{answer!==null&&<p role="status" className="text-sm">{answer===1?'Benar!':'Belum tepat.'} Residual = 130 − 150 = −20.</p>}<button type="button" className={btn} onClick={()=>setAnswer(null)}>Ulangi</button></section><p className="text-xs opacity-70">Data sintetis untuk pembelajaran; nilai dapat berada di luar rentang realistis. Model hanya regresi sederhana dengan intersep, bukan analisis kausal atau multivariabel.</p></div>
}
