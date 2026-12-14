import { useMemo, useState } from 'react'

type Point = { x: number; y: number }
type Pattern = 'positive' | 'negative' | 'none' | 'curve'
const mean = (a: number[]) => a.reduce((s,v)=>s+v,0)/a.length
function fit(data: Point[]) {
  const mx=mean(data.map(p=>p.x)), my=mean(data.map(p=>p.y))
  const xx=data.reduce((s,p)=>s+(p.x-mx)**2,0)
  const yy=data.reduce((s,p)=>s+(p.y-my)**2,0)
  const xy=data.reduce((s,p)=>s+(p.x-mx)*(p.y-my),0)
  const b=xx?xy/xx:0, a=my-b*mx
  const residuals=data.map(p=>({x:a+b*p.x,y:p.y-a-b*p.x}))
  const sse=residuals.reduce((s,p)=>s+p.y*p.y,0)
  return {a,b,r:xx&&yy?xy/Math.sqrt(xx*yy):NaN,r2:yy?1-sse/yy:NaN,sse,residuals}
}
function Plot({data,line,zero=false,xLabel,yLabel,extra=[]}:{data:Point[];line?:{a:number;b:number};zero?:boolean;xLabel:string;yLabel:string;extra?:Point[]}) {
  const all=[...data,...extra]; const xmin=Math.min(...all.map(p=>p.x)), xmax=Math.max(...all.map(p=>p.x));
  const dx=Math.max(1,xmax-xmin)*.08, lo=xmin-dx, hi=xmax+dx
  const ys=all.map(p=>p.y); if(line)ys.push(line.a+line.b*lo,line.a+line.b*hi); if(zero)ys.push(0)
  const dy=Math.max(1,Math.max(...ys)-Math.min(...ys))*.12, bottom=Math.min(...ys)-dy, top=Math.max(...ys)+dy
  const X=(x:number)=>55+485*(x-lo)/(hi-lo), Y=(y:number)=>245-220*(y-bottom)/(top-bottom)
  return <svg viewBox="0 0 570 290" className="w-full text-slate-600 dark:text-slate-300" role="img" aria-label={`${yLabel} terhadap ${xLabel}`}>
    {Array.from({length:6},(_,i)=>{const x=lo+(hi-lo)*i/5,y=bottom+(top-bottom)*i/5;return <g key={i}><path d={`M55 ${Y(y)} H540 M${X(x)} 25 V245`} stroke="currentColor" opacity=".12"/><text x="49" y={Y(y)+4} textAnchor="end" fontSize="10" fill="currentColor">{y.toFixed(1)}</text><text x={X(x)} y="260" textAnchor="middle" fontSize="10" fill="currentColor">{x.toFixed(1)}</text></g>})}
    <path d="M55 25 V245 H540" fill="none" stroke="currentColor"/>
    {zero&&<line x1="55" x2="540" y1={Y(0)} y2={Y(0)} stroke="#d97706" strokeDasharray="5 4"/>}
    {line&&<line x1={X(lo)} x2={X(hi)} y1={Y(line.a+line.b*lo)} y2={Y(line.a+line.b*hi)} stroke="#059669" strokeWidth="2.5"/>}
    {data.map((p,i)=><g key={i}>{line&&<line x1={X(p.x)} x2={X(p.x)} y1={Y(p.y)} y2={Y(line.a+line.b*p.x)} stroke="#94a3b8" opacity=".5"/>}<circle cx={X(p.x)} cy={Y(p.y)} r="3.5" fill="#2563eb" opacity=".8"><title>{`${p.x.toFixed(2)}, ${p.y.toFixed(2)}`}</title></circle></g>)}
    {extra.map((p,i)=><circle key={i} cx={X(p.x)} cy={Y(p.y)} r="5" fill="#d97706"/>)}
    <text x="300" y="282" textAnchor="middle" fontSize="12" fill="currentColor">{xLabel}</text><text transform="translate(13 135) rotate(-90)" textAnchor="middle" fontSize="12" fill="currentColor">{yLabel}</text>
  </svg>
}
const panel='rounded-2xl border border-slate-200 dark:border-slate-700 p-4 space-y-3'
const btn='rounded-lg border border-slate-300 dark:border-slate-600 px-3 py-2 text-sm hover:bg-emerald-50 dark:hover:bg-slate-800'
export default function CorrelationRegressionLab(){
 const [pattern,setPattern]=useState<Pattern>('positive'),[noise,setNoise]=useState(12),[n,setN]=useState(40),[seed,setSeed]=useState(42),[outlier,setOutlier]=useState(false),[swap,setSwap]=useState(false),[predict,setPredict]=useState(4),[answer,setAnswer]=useState<number|null>(null)
 const base=useMemo(()=>{let state=seed>>>0;const rand=()=>{state=(Math.imul(1664525,state)+1013904223)>>>0;return (state+.5)/4294967296};return Array.from({length:n},()=>{const x=rand()*10;const z=Math.sqrt(-2*Math.log(rand()))*Math.cos(2*Math.PI*rand());const y=pattern==='positive'?50+5*x:pattern==='negative'?100-5*x:pattern==='curve'?45+2*(x-5)**2:75;return {x,y:y+noise*z}})},[pattern,noise,n,seed])
 const raw=outlier?[...base,{x:14,y:5}]:base
 const data=swap?raw.map(p=>({x:p.y,y:p.x})):raw
 const f=fit(data), original=fit(swap?base.map(p=>({x:p.y,y:p.x})):base)
 const px=swap?predict*10:predict, py=f.a+f.b*px
 const extrap=px<Math.min(...data.map(p=>p.x))||px>Math.max(...data.map(p=>p.x))
 const fmt=(v:number)=>Number.isFinite(v)?v.toFixed(3):'Tidak terdefinisi'
 return <section className="my-8 space-y-5 text-slate-800 dark:text-slate-100">
 <header className="rounded-2xl bg-emerald-900 p-6 text-white"><p className="text-xs tracking-widest text-emerald-200">RESEARCH ACADEMY · STATISTICS LAB</p><h2 className="mt-2 text-2xl font-bold">Correlation & Linear Regression Lab</h2><p className="mt-2 text-emerald-100">Eksplorasi hubungan, fitting OLS, residual, pencilan, dan prediksi menggunakan data sintetis.</p></header>
 <div className={panel}><h3 className="font-bold">1. Bangun eksperimen</h3><div className="flex flex-wrap gap-2">{(['positive','negative','none','curve'] as Pattern[]).map((p,i)=><button type="button" key={p} aria-pressed={pattern===p} className={`${btn} ${pattern===p?'bg-emerald-700 text-white':''}`} onClick={()=>setPattern(p)}>{['Positif','Negatif','Tanpa tren','Nonlinear'][i]}</button>)}</div>
 <label className="block">Jumlah peserta: {n}<input className="block w-full accent-emerald-600" type="range" min="10" max="150" value={n} onChange={e=>setN(+e.target.value)}/></label>
 <label className="block">Noise (SD): {noise}<input className="block w-full accent-emerald-600" type="range" min="0" max="40" value={noise} onChange={e=>setNoise(+e.target.value)}/></label>
 <div className="flex flex-wrap gap-3"><label><input type="checkbox" checked={outlier} onChange={e=>setOutlier(e.target.checked)}/> Tambah titik ekstrem</label><label><input type="checkbox" checked={swap} onChange={e=>setSwap(e.target.checked)}/> Tukar X dan Y</label><button type="button" className={btn} onClick={()=>setSeed(s=>s+1)}>Data baru</button><button type="button" className={btn} onClick={()=>{setPattern('positive');setNoise(12);setN(40);setSeed(42);setOutlier(false);setSwap(false);setPredict(4);setAnswer(null)}}>Reset</button></div></div>
 <div className={panel}><h3 className="font-bold">2. Scatterplot dan garis OLS</h3><Plot data={data} line={f} xLabel={swap?'Nilai ujian':'Jam belajar'} yLabel={swap?'Jam belajar':'Nilai ujian'}/><div className="grid grid-cols-2 gap-2 sm:grid-cols-4">{[['Pearson r',f.r],['R²',f.r2],['Intercept',f.a],['Slope',f.b]].map(([label,value])=><div key={String(label)} className="rounded-xl bg-slate-100 dark:bg-slate-800 p-3"><p className="text-xs">{label}</p><strong className="text-xl">{fmt(Number(value))}</strong></div>)}</div><p>Ŷ = {fmt(f.a)} + ({fmt(f.b)}) × X</p><p className="text-sm">Garis hijau adalah hasil fitting aktual. Garis abu-abu menunjukkan residual. {pattern==='curve'?'Pola nonlinear dapat memiliki r kecil walaupun hubungannya kuat.':''}</p>{outlier&&<p className="text-sm">Sebelum titik ekstrem: r = {fmt(original.r)}, slope = {fmt(original.b)}. Bandingkan dengan hasil saat ini.</p>}</div>
 <div className={panel}><h3 className="font-bold">3. Residual plot</h3><Plot data={f.residuals} zero xLabel="Predicted value" yLabel="Residual"/><p>SSE = {fmt(f.sse)}</p><p className="text-sm">Cari pola melengkung atau perubahan lebar sebaran. Pola sistematis dapat menunjukkan ketidaksesuaian model.</p></div>
 <div className={panel}><h3 className="font-bold">4. Prediksi dan ekstrapolasi</h3><label>Nilai X: {px}<input type="range" className="block w-full accent-emerald-600" min="0" max="15" step="0.5" value={predict} onChange={e=>setPredict(+e.target.value)}/></label><Plot data={data} line={f} extra={[{x:px,y:py}]} xLabel="X" yLabel="Y"/><p className="text-xl font-bold">Prediksi: {fmt(py)}</p><p className="text-sm">{extrap?'Ekstrapolasi: X berada di luar rentang data. Prediksi dapat tidak valid.':'Interpolasi: X berada dalam rentang data, tetapi prediksi tetap memiliki ketidakpastian.'}</p></div>
 <div className={panel}><h3 className="font-bold">5. Tantangan eksperimen</h3><p className="text-sm">Pilih pola nonlinear dan kurangi noise. Lalu tukar X dan Y: perhatikan bahwa r tetap sama tetapi persamaan regresi berubah. Tambahkan titik ekstrem dan bandingkan hasil. Terakhir, tingkatkan noise dan amati R² serta residual.</p><h4 className="font-semibold">Jika r = −0,8, berapa R² pada regresi OLS sederhana dengan intercept?</h4><div className="flex flex-wrap gap-2">{['−0,64','0,64','0,80'].map((v,i)=><button type="button" className={btn} aria-pressed={answer===i} key={v} onClick={()=>setAnswer(i)}>{v}</button>)}</div>{answer!==null&&<p role="status">{answer===1?'Benar!':'Belum tepat.'} R² = r² = (−0,8)² = 0,64. R² bukan bukti kausalitas.</p>}</div>
 <p className="text-xs text-slate-500">Data sintetis untuk pembelajaran. Model tidak membatasi nilai ujian pada 0–100. Tidak ada inferensi kausal atau interval prediksi dalam simulasi ini.</p>
 </section>
}
