import { useState } from 'react'

type Mode = 'one' | 'welch' | 'student' | 'paired'
// Numerical integration of the Student t density, using a stable log-gamma.
function lg(z: number): number {
  const p = [676.5203681218851,-1259.1392167224028,771.3234287776531,-176.6150291621406,12.507343278686905,-0.13857109526572012,9.984369578019572e-6,1.5056327351493116e-7]
  z -= 1; let a = 0.9999999999998099
  p.forEach((v,i)=>{a += v/(z+i+1)})
  const t=z+7.5
  return .5*Math.log(2*Math.PI)+(z+.5)*Math.log(t)-t+Math.log(a)
}
function density(t:number,df:number) { return Math.exp(lg((df+1)/2)-lg(df/2)-.5*Math.log(df*Math.PI)-(df+1)/2*Math.log1p(t*t/df)) }
// Integrate the tail with t = |observed| + u/(1-u).
function pValue(t:number,df:number) {
  const a=Math.abs(t), steps=1024
  const f=(u:number)=>u===1? (df===1?1/Math.PI:0):density(a+u/(1-u),df)/(1-u)**2
  let sum=f(0)+f(1)
  for(let i=1;i<steps;i++) sum+=(i%2?4:2)*f(i/steps)
  return Math.min(1,Math.max(0,2*sum/(3*steps)))
}
function critical(df:number,alpha:number) {let lo=0,hi=100;for(let i=0;i<32;i++){const m=(lo+hi)/2;if(pValue(m,df)>alpha)lo=m;else hi=m}return (lo+hi)/2}
const fmt=(v:number)=>v.toLocaleString('id-ID',{maximumFractionDigits:3})
export default function TTestSimulator(){
 const [mode,setMode]=useState<Mode>('welch')
 const [a,A]=useState(60),[b,B]=useState(45),[s,S]=useState(20),[r,R]=useState(25),[n,N]=useState(50),[m,M]=useState(50),[alpha,Alpha]=useState(.05)
 const [answer,Answer]=useState('')
 const independent=mode==='welch'||mode==='student'
 const diff=mode==='paired'?a:a-b
 const pooled=((n-1)*s*s+(m-1)*r*r)/(n+m-2)
 const se=independent?(mode==='student'?Math.sqrt(pooled*(1/n+1/m)):Math.sqrt(s*s/n+r*r/m)):s/Math.sqrt(n)
 const df=mode==='welch'?(s*s/n+r*r/m)**2/((s*s/n)**2/(n-1)+(r*r/m)**2/(m-1)):mode==='student'?n+m-2:n-1
 const t=diff/se,p=pValue(t,df),c=critical(df,alpha),low=diff-c*se,high=diff+c*se
 const reset=()=>{setMode('welch');A(60);B(45);S(20);R(25);N(50);M(50);Alpha(.05);Answer('')}
 const change=(v:Mode)=>{setMode(v);A(v==='paired'?-2:60);B(v==='one'?60:45);S(v==='paired'?5:20);R(25);N(50);M(50)}
 const bound=Math.max(4,c+1,Math.abs(t)+1), x=(v:number)=>30+(v+bound)/(2*bound)*540,y=(v:number)=>150-density(v,df)*280
 const path=(l:number,h:number)=>Array.from({length:161},(_,i)=>{const v=l+(h-l)*i/160;return `${i?'L':'M'}${x(v)},${y(v)}`}).join(' ')
 const area=(l:number,h:number)=>`M${x(l)},150 ${path(l,h).replace(/^M/,'L')} L${x(h)},150 Z`
 const slider=(label:string,value:number,set:(v:number)=>void,min:number,max:number)=><label className="block space-y-2"><span className="flex justify-between text-sm"><span>{label}</span><strong>{value}</strong></span><input className="w-full accent-emerald-600" type="range" min={min} max={max} value={value} onChange={e=>set(Number(e.target.value))}/></label>
 return <section className="my-6 space-y-5 rounded-2xl border border-slate-200 bg-white p-4 text-slate-800 sm:p-6">
 <header><h2 className="text-xl font-bold">T-test Interactive Lab</h2><p className="text-sm text-slate-500">Eksperimen dengan rata-rata, variasi, dan ukuran sampel.</p></header>
 <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">{(['one','welch','student','paired'] as Mode[]).map(v=><button type="button" key={v} onClick={()=>change(v)} className={`rounded-lg border p-2 text-sm ${mode===v?'border-emerald-600 bg-emerald-50 font-bold':''}`}>{({one:'One-Sample',welch:'Welch',student:'Student',paired:'Paired'})[v]}</button>)}</div>
 <p className="rounded-lg bg-slate-50 p-3 text-sm">{mode==='paired'?'Masukkan mean dan SD selisih sesudah − sebelum, bukan SD masing-masing pengukuran.':mode==='one'?'Bandingkan mean konsumsi protein dengan nilai acuan.': 'Bandingkan aktivitas fisik kelompok caregiving pendek (A) dan panjang (B).'}</p>
 <div className="grid gap-4 sm:grid-cols-2">{slider(mode==='paired'?'Mean selisih (kg)':mode==='one'?'Mean protein (g)':'Mean A (menit)',a,A,mode==='paired'?-30:0,120)}{mode!=='paired'&&slider(mode==='one'?'Nilai acuan (g)':'Mean B (menit)',b,B,0,120)}{slider(mode==='paired'?'SD selisih':'SD A',s,S,1,60)}{slider(mode==='paired'?'Jumlah pasangan':'Jumlah sampel A',n,N,2,500)}{independent&&slider('SD B',r,R,1,60)}{independent&&slider('Jumlah sampel B',m,M,2,500)}</div>
 <label className="block text-sm">Alpha <select className="ml-2 rounded border p-2" value={alpha} onChange={e=>Alpha(Number(e.target.value))}>{[.01,.05,.1].map(v=><option key={v} value={v}>{v}</option>)}</select></label>
 <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">{[['Selisih mean',fmt(diff)],['Standard Error',fmt(se)],['Statistik t',fmt(t)],['Derajat kebebasan',fmt(df)],['P-value',p<.001?p.toExponential(3):fmt(p)],['CI '+(1-alpha)*100+'%',`${fmt(low)} – ${fmt(high)}`]].map(([k,v])=><div key={k} className="rounded-xl border p-3"><div className="text-xs text-slate-500">{k}</div><div className="break-words text-lg font-bold">{v}</div></div>)}</div>
 <h3 className="font-semibold">Distribusi t di bawah H₀</h3><svg viewBox="0 0 600 180" className="w-full" role="img" aria-label="Distribusi t dan daerah penolakan"><path d={area(-bound,-c)} fill="#fecaca"/><path d={area(c,bound)} fill="#fecaca"/><path d={path(-bound,bound)} fill="none" stroke="#059669" strokeWidth="2"/><line x1="30" x2="570" y1="150" y2="150" stroke="#94a3b8"/>{[-c,c].map(v=><g key={v}><line x1={x(v)} x2={x(v)} y1="20" y2="150" stroke="#dc2626" strokeDasharray="4 4"/><text x={x(v)} y="165" textAnchor="middle" fontSize="11">{fmt(v)}</text></g>)}<line x1={x(t)} x2={x(t)} y1="15" y2="150" stroke="#2563eb" strokeWidth="2"/><text x={Math.min(540,Math.max(60,x(t)))} y="12" textAnchor="middle" fontSize="12">t = {fmt(t)}</text></svg><p className="text-xs text-slate-500">Merah: daerah penolakan dua arah. Biru: statistik t teramati.</p>
 <div className="rounded-xl bg-slate-50 p-4 text-sm space-y-2"><h3 className="font-bold">Perhitungan</h3><p>t = {fmt(diff)} / {fmt(se)} = {fmt(t)}</p><p>CI = {fmt(diff)} ± {fmt(c)} × {fmt(se)}</p><strong>{p<alpha?'Tolak H₀':'Gagal menolak H₀'}</strong><p>{p<alpha?'Data memberikan bukti terhadap hipotesis nol.':'Bukti belum cukup untuk menolak hipotesis nol; bukan berarti mean pasti sama.'}</p><p>Signifikansi tidak membuktikan sebab-akibat atau kepentingan praktis.</p>{mode==='student'&&<p>Student mengasumsikan varians populasi sama.</p>}</div>
 <div className="space-y-2"><h3 className="font-bold">Kuis singkat</h3><p className="text-sm">Pengukuran sebelum dan sesudah pada orang yang sama menggunakan uji apa?</p>{['One-Sample','Independent','Paired'].map(v=><button type="button" key={v} onClick={()=>Answer(v)} className={`mr-2 rounded-lg border px-3 py-2 text-sm ${answer===v?'bg-emerald-50 border-emerald-600':''}`}>{v}</button>)}{answer&&<p role="status" className="text-sm">{answer==='Paired'?'Benar! Analisis menggunakan selisih tiap pasangan.':'Belum tepat. Perhatikan bahwa peserta yang diukur sama.'}</p>}</div>
 <button type="button" onClick={reset} className="w-full rounded-lg border p-2 text-sm font-semibold">Reset simulasi</button>
 </section>
}
