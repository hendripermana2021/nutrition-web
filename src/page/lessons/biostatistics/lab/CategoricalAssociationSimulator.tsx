import { useState } from 'react'

const presets = [[40,60,70,30],[50,50,50,50],[2,8,7,3],[80,20,20,80]]
const fmt = (v: number) => Number.isNaN(v) ? 'Tidak terdefinisi' : !Number.isFinite(v) ? '∞' : v.toFixed(3)
function erfc(x: number) {
  const t = 1/(1+0.3275911*x)
  return Math.max(0,Math.min(1,(((((1.061405429*t-1.453152027)*t)+1.421413741)*t-0.284496736)*t+0.254829592)*t*Math.exp(-x*x)))
}
function fisher(a:number,b:number,c:number,d:number) {
  const n=a+b+c+d, r=a+b, k=a+c
  const lf=[0]; for(let i=1;i<=n;i++) lf.push(lf[i-1]+Math.log(i))
  const choose=(n:number,k:number)=>lf[n]-lf[k]-lf[n-k]
  const lp=(x:number)=>choose(k,x)+choose(n-k,r-x)-choose(n,r)
  let p=0; const observed=lp(a)
  for(let x=Math.max(0,r-(n-k));x<=Math.min(r,k);x++) if(lp(x)<=observed+1e-10) p+=Math.exp(lp(x))
  return Math.min(1,p)
}
export default function CategoricalAssociationSimulator() {
  const [cells,setCells]=useState<number[]>(presets[0])
  const [view,setView]=useState('count')
  const [design,setDesign]=useState('cross')
  const [answer,setAnswer]=useState<number|null>(null)
  const [a,b,c,d]=cells, rows=[a+b,c+d], cols=[a+c,b+d], n=a+b+c+d
  const valid=rows.every(v=>v>0)&&cols.every(v=>v>0)
  const expected=cells.map((_,i)=>n?rows[Math.floor(i/2)]*cols[i%2]/n:0)
  const chi=valid?cells.reduce((s,o,i)=>s+(o-expected[i])**2/expected[i],0):NaN
  const p=valid?erfc(Math.sqrt(chi/2)):NaN
  const exact=valid?fisher(a,b,c,d):NaN
  const sparse=expected.some(v=>v<5)
  const p1=a/rows[0],p2=c/rows[1],ratio=p1/p2,rd=p1-p2,or=a*d/(b*c),v=Math.sqrt(chi/n)
  const chosen=sparse?exact:p
  const update=(i:number,value:string)=>setCells(old=>old.map((x,j)=>i===j?Math.min(500,Math.max(0,Math.floor(Number(value)||0))):x))
  const reset=()=>{setCells([...presets[0]]);setView('count');setDesign('cross');setAnswer(null)}
  return <section className="space-y-5 rounded-2xl border border-slate-200 bg-white p-4 text-slate-800 sm:p-6">
    <header><h2 className="text-xl font-bold">Categorical Association Lab</h2><p className="text-sm text-slate-600">Caregiving dan aktivitas fisik — data ilustrasi</p></header>
    <div className="flex flex-wrap gap-2">{['Contoh penelitian','Proporsi sama','Data kecil','Asosiasi kuat'].map((label,i)=><button key={label} className="rounded-lg border px-3 py-2 text-sm" onClick={()=>setCells([...presets[i]])}>{label}</button>)}</div>
    <label className="block text-sm">Desain penelitian <select className="ml-2 rounded border p-2" value={design} onChange={e=>setDesign(e.target.value)}><option value="cross">Potong lintang</option><option value="cohort">Kohort</option><option value="case">Kasus-kontrol</option></select></label>
    <div className="overflow-x-auto"><table className="w-full text-sm"><thead><tr><th className="p-2 text-left">Caregiving</th><th>Memenuhi</th><th>Tidak memenuhi</th><th>Total</th></tr></thead><tbody>{['Tinggi','Rendah'].map((label,i)=><tr key={label} className="border-t"><th className="p-2 text-left">{label}</th>{[0,1].map(j=><td key={j} className="p-2 text-center"><input aria-label={`${label} ${j?'tidak memenuhi':'memenuhi'}`} type="number" min={0} max={500} value={cells[i*2+j]} onChange={e=>update(i*2+j,e.target.value)} className="w-16 rounded border p-2 text-center"/></td>)}<td className="text-center">{rows[i]}</td></tr>)}<tr className="border-t font-bold"><td className="p-2">Total</td><td className="text-center">{cols[0]}</td><td className="text-center">{cols[1]}</td><td className="text-center">{n}</td></tr></tbody></table></div>
    <div className="flex flex-wrap gap-2">{[['count','Observasi'],['row','% Baris'],['col','% Kolom'],['expected','Harapan']].map(([id,label])=><button key={id} onClick={()=>setView(id)} className={`rounded-lg border px-3 py-2 text-sm ${view===id?'bg-emerald-700 text-white':''}`}>{label}</button>)}</div>
    <div className="grid grid-cols-2 gap-2">{cells.map((o,i)=><div key={i} className="rounded-lg bg-slate-100 p-3"><p className="text-xs">{i<2?'Tinggi':'Rendah'} · {i%2?'Tidak memenuhi':'Memenuhi'}</p><strong className="text-xl">{view==='count'?o:view==='expected'?fmt(expected[i]):fmt(100*o/(view==='row'?rows[Math.floor(i/2)]:cols[i%2]))+'%'}</strong></div>)}</div>
    <div className="space-y-3"><h3 className="font-semibold">Proporsi memenuhi kriteria</h3>{[p1,p2].map((p,i)=><div key={i}><div className="flex justify-between text-sm"><span>Caregiving {i?'rendah':'tinggi'}</span><span>{fmt(p*100)}%</span></div><div className="h-5 overflow-hidden rounded bg-slate-200"><div className="h-full bg-emerald-600" style={{width:`${Number.isFinite(p)?p*100:0}%`}}/></div></div>)}</div>
    {!valid?<p className="rounded bg-amber-50 p-3">Setiap total baris dan kolom harus lebih dari nol agar uji dapat dihitung.</p>:<><div className="grid grid-cols-2 gap-2 sm:grid-cols-3">{[['Chi-square',fmt(chi)],['p Pearson',fmt(p)],['p Fisher (dua arah)',fmt(exact)],['Cramér’s V',fmt(v)],['Odds Ratio',fmt(or)],...(design==='case'?[]:[[design==='cross'?'Prevalence Ratio':'Risk Ratio',fmt(ratio)],[design==='cross'?'Selisih prevalensi':'Risk Difference',fmt(rd*100)+' pp']])].map(([label,value])=><div key={label} className="rounded-lg border p-3"><p className="text-xs text-slate-600">{label}</p><strong className="break-words text-lg">{value}</strong></div>)}</div>
    <div className="rounded-lg bg-slate-100 p-4 text-sm space-y-2"><h3 className="font-semibold">Interpretasi (α = 0,05)</h3><p>{sparse?'Ada frekuensi harapan di bawah 5; gunakan Fisher sebagai pilihan pembelajaran.':'Frekuensi harapan memadai untuk pendekatan Pearson.'}</p><p>{chosen<.05?'Terdapat bukti asosiasi.':'Belum cukup bukti untuk menolak independensi.'} Asosiasi tidak membuktikan sebab-akibat.</p>{design==='case'&&<p>RR dan selisih risiko disembunyikan karena sampling kasus-kontrol tidak langsung memberikan risiko populasi.</p>}<p>OR membandingkan odds kelompok tinggi terhadap rendah. Nilai tak terdefinisi atau tak hingga dapat muncul pada sel nol.</p></div></>}
    <div className="rounded-lg border p-4"><h3 className="font-semibold">Kuis: apakah p-value kecil membuktikan sebab-akibat?</h3><div className="mt-2 flex gap-2">{['Ya','Tidak'].map((x,i)=><button key={x} className="rounded border px-4 py-2" onClick={()=>setAnswer(i)}>{x}</button>)}</div>{answer!==null&&<p className="mt-2 text-sm">{answer===1?'Benar!':'Belum tepat.'} Uji asosiasi tidak membuktikan kausalitas.</p>}</div>
    <button className="w-full rounded-lg border p-2" onClick={reset}>Reset simulasi</button>
  </section>
}
