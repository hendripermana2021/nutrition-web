import { useState } from 'react'

const initial = [60, 65, 70, 75, 80]
const fmt = (x: number) => x.toFixed(2)
const panel = 'rounded-xl border border-slate-200 p-4 space-y-4 dark:border-slate-700'
const button = 'rounded-lg border px-3 py-2 text-sm hover:bg-emerald-50 dark:hover:bg-slate-800'
function stats(values: number[], sample: boolean) {
  const mean = values.reduce((a,b) => a+b,0)/values.length
  const ss = values.reduce((a,b) => a+(b-mean)**2,0)
  const variance = ss/(values.length-(sample?1:0))
  return {mean,ss,variance,sd:Math.sqrt(variance)}
}
function Metric({label,value}:{label:string;value:string}) {
  return <div className="rounded-lg bg-slate-100 p-3 dark:bg-slate-800"><div className="text-xs opacity-75">{label}</div><div className="text-xl font-semibold tabular-nums">{value}</div></div>
}
function Range({label,value,min,max,onChange}:{label:string;value:number;min:number;max:number;onChange:(v:number)=>void}) {
  return <label className="block text-sm"><span className="flex justify-between"><span>{label}</span><strong>{value}</strong></span><input className="w-full accent-emerald-600" type="range" min={min} max={max} value={value} onChange={e=>onChange(Number(e.target.value))}/></label>
}
export default function StandardDeviationLab() {
  const [values,setValues] = useState(initial)
  const [sample,setSample] = useState(true)
  const [extreme,setExtreme] = useState(14)
  const [sigma,setSigma] = useState(10)
  const [n,setN] = useState(100)
  const [answer,setAnswer] = useState<number|null>(null)
  const s = stats(values,sample)
  const out = stats([10,11,12,13,extreme],true)
  const x = (v:number)=>35+v*4.3
  const curve = (sd:number)=>Array.from({length:201},(_,i)=>{const z=-40+i*.4;return `${i?'L':'M'}${250+z*5} ${150-120*Math.exp(-z*z/(2*sd*sd))}`}).join(' ')
  return <section className="space-y-5 text-slate-900 dark:text-slate-100">
    <header><p className="text-xs font-semibold uppercase tracking-wider text-emerald-600">Statistics Laboratory</p><h2 className="text-2xl font-bold">Simpangan Baku</h2><p className="text-sm opacity-80">Ubah data dan amati bagaimana sebarannya berubah.</p></header>
    <div className={panel}><h3 className="font-semibold">01 — Data Explorer</h3><div className="grid gap-3 sm:grid-cols-2">{values.map((v,i)=><Range key={i} label={`Siswa ${i+1}`} value={v} min={0} max={100} onChange={a=>setValues(old=>old.map((b,j)=>i===j?a:b))}/>)}</div>
    <label className="block text-sm">Rumus <select className="ml-2 rounded border bg-transparent p-2" value={sample?'sample':'population'} onChange={e=>setSample(e.target.value==='sample')}><option value="sample">Sampel (n − 1)</option><option value="population">Populasi (N)</option></select></label>
    <svg viewBox="0 0 500 190" className="w-full" role="img" aria-label="Sebaran nilai dan jarak terhadap mean"><rect x={x(Math.max(0,s.mean-s.sd))} y="15" width={x(Math.min(100,s.mean+s.sd))-x(Math.max(0,s.mean-s.sd))} height="135" fill="#059669" opacity=".12"/><line x1={x(s.mean)} x2={x(s.mean)} y1="10" y2="150" stroke="#d97706" strokeDasharray="4 3"/>{values.map((v,i)=><g key={i}><line x1={x(s.mean)} x2={x(v)} y1={30+i*24} y2={30+i*24} stroke="#94a3b8"/><circle cx={x(v)} cy={30+i*24} r="5" fill="#059669"><title>{v}</title></circle></g>)}<line x1="35" x2="465" y1="150" y2="150" stroke="currentColor" opacity=".4"/>{[0,20,40,60,80,100].map(v=><text key={v} x={x(v)} y="170" textAnchor="middle" fontSize="12" fill="currentColor">{v}</text>)}</svg>
    <p className="text-xs opacity-75">Garis oranye: mean. Area hijau: mean ± 1 SD, dibatasi sumbu 0–100.</p>
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4"><Metric label="Mean" value={fmt(s.mean)}/><Metric label="SD" value={fmt(s.sd)}/><Metric label="Varians" value={fmt(s.variance)}/><Metric label="Range" value={String(Math.max(...values)-Math.min(...values))}/></div>
    <div className="flex flex-wrap gap-2">{[{label:'SD kecil',v:[68,69,70,71,72]},{label:'SD besar',v:[50,60,70,80,90]},{label:'SD nol',v:[70,70,70,70,70]},{label:'Reset',v:initial}].map(p=><button type="button" key={p.label} className={button} onClick={()=>setValues(p.v)}>{p.label}</button>)}</div></div>
    <div className={panel}><h3 className="font-semibold">02 — Hitung langkah demi langkah</h3><table className="w-full text-right text-sm"><thead><tr><th>Nilai</th><th>Deviasi</th><th>Deviasi²</th></tr></thead><tbody>{values.map((v,i)=><tr key={i} className="border-b border-slate-200 dark:border-slate-700"><td className="py-2">{v}</td><td>{fmt(v-s.mean)}</td><td>{fmt((v-s.mean)**2)}</td></tr>)}</tbody></table><p>Jumlah kuadrat deviasi = {fmt(s.ss)}</p><p>Varians = {fmt(s.ss)} / {sample?4:5} = {fmt(s.variance)}</p><p className="font-semibold text-emerald-600">SD = √{fmt(s.variance)} ≈ {fmt(s.sd)}</p></div>
    <div className={panel}><h3 className="font-semibold">03 — Distribusi normal</h3><Range label="SD" value={sigma} min={2} max={20} onChange={setSigma}/><svg viewBox="0 0 500 185" className="w-full" role="img" aria-label="Kurva normal dengan rentang satu simpangan baku"><rect x={250-sigma*5} y="15" width={sigma*10} height="135" fill="#059669" opacity=".12"/><path d={curve(sigma)} fill="none" stroke="#059669" strokeWidth="3"/><line x1="50" x2="450" y1="150" y2="150" stroke="currentColor" opacity=".4"/>{[20,40,60,80,100].map(v=><text key={v} x={250+(v-60)*5} y="170" textAnchor="middle" fontSize="12" fill="currentColor">{v}</text>)}</svg><p className="text-xs opacity-75">Mean tetap 60. Kurva dinormalisasi ke tinggi puncak yang sama untuk membandingkan lebar; sumbu terbatas pada 20–100.</p><div className="grid gap-2 sm:grid-cols-3">{[1,2,3].map((k,i)=><Metric key={k} label={`${[68,95,99.7][i]}% (sekitar)`} value={`${60-k*sigma} – ${60+k*sigma}`}/>)}</div></div>
    <div className={panel}><h3 className="font-semibold">04 — Pengaruh outlier</h3><p>Data: 10, 11, 12, 13, {extreme}</p><Range label="Nilai terakhir" value={extreme} min={14} max={100} onChange={setExtreme}/><div className="grid grid-cols-3 gap-2"><Metric label="Mean" value={fmt(out.mean)}/><Metric label="Median" value="12"/><Metric label="SD sampel" value={fmt(out.sd)}/></div><button type="button" className={button} onClick={()=>setExtreme(14)}>Reset</button></div>
    <div className={panel}><h3 className="font-semibold">05 — SD vs Standard Error</h3><Range label="Jumlah peserta" value={n} min={4} max={400} onChange={setN}/><p className="text-sm">Menggunakan SD dari eksperimen distribusi normal ({sigma}).</p><div className="grid grid-cols-2 gap-2"><Metric label="SD" value={fmt(sigma)}/><Metric label="SE mean" value={fmt(sigma/Math.sqrt(n))}/></div><p className="text-sm">SE = SD / √n. Dengan SD tetap, semakin banyak peserta, semakin kecil SE pada model sampling independen.</p></div>
    <div className={panel}><h3 className="font-semibold">06 — Kuis</h3><p>Dua kelompok memiliki mean sama. Kelompok mana yang lebih bervariasi?</p><div className="grid gap-2">{['Kelompok dengan SD 3','Kelompok dengan SD 15','Keduanya pasti sama'].map((a,i)=><button type="button" key={a} aria-pressed={answer===i} className={`${button} text-left ${answer===i?'ring-2 ring-emerald-500':''}`} onClick={()=>setAnswer(i)}>{a}</button>)}</div>{answer!==null&&<p role="status">{answer===1?'Benar! SD 15 menunjukkan sebaran lebih luas.':'Coba lagi. Bandingkan besarnya SD, bukan mean.'}</p>}</div>
    <p className="text-xs opacity-70">Seluruh angka bersifat ilustratif untuk pembelajaran, bukan data penelitian nyata.</p>
  </section>
}
