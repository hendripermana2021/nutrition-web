import { useState } from 'react'

// Standard normal CDF approximation.
function cdf(x: number) {
  const z = Math.abs(x) / Math.sqrt(2)
  const t = 1 / (1 + 0.3275911 * z)
  const tail = 0.5 * (((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t) * Math.exp(-z * z)
  return x < 0 ? tail : 1 - tail
}
const critical: Record<string, number> = { '0.01': 2.575829, '0.05': 1.959964, '0.10': 1.644854 }
const fmt = (v: number) => v.toLocaleString('id-ID', { maximumFractionDigits: 2 })
const pct = (v: number) => `${fmt(v * 100)}%`

export default function HypothesisTestingSimulator() {
  const [n, setN] = useState(50)
  const [sd, setSd] = useState(25)
  const [observed, setObserved] = useState(15)
  const [effect, setEffect] = useState(10)
  const [alpha, setAlpha] = useState('0.05')
  const [answer, setAnswer] = useState<number | null>(null)
  const se = sd * Math.sqrt(2 / n)
  const z = observed / se
  const p = 2 * cdf(-Math.abs(z))
  const c = critical[alpha]
  const shift = effect / se
  const beta = Math.max(0, Math.min(1, cdf(c - shift) - cdf(-c - shift)))
  const power = 1 - beta
  const reject = Math.abs(z) > c
  const bound = Math.max(4, shift + 4, Math.abs(z) + 1)
  const x = (v: number) => 30 + (v + bound) / (2 * bound) * 540
  const density = (v: number, m: number) => Math.exp(-((v - m) ** 2) / 2)
  const y = (v: number, m: number) => 155 - 115 * density(v, m)
  const curve = (m: number) => Array.from({ length: 241 }, (_, i) => { const v = -bound + 2 * bound * i / 240; return `${i ? 'L' : 'M'}${x(v)},${y(v,m)}` }).join(' ')
  const area = (a: number, b: number, m: number) => `M${x(a)},155 ` + Array.from({length: 101}, (_,i) => { const v = a + (b-a)*i/100; return `L${x(v)},${y(v,m)}` }).join(' ') + ` L${x(b)},155 Z`
  const reset = () => { setN(50); setSd(25); setObserved(15); setEffect(10); setAlpha('0.05'); setAnswer(null) }
  const controls = [
    {label:'Jumlah peserta per kelompok', value:n, min:10,max:500,step:10,set:setN,unit:'orang'},
    {label:'Simpangan baku populasi (σ)',value:sd,min:5,max:60,step:1,set:setSd,unit:'menit'},
    {label:'Selisih rata-rata teramati',value:observed,min:-40,max:40,step:1,set:setObserved,unit:'menit'},
    {label:'Efek sebenarnya yang diasumsikan untuk power',value:effect,min:0,max:40,step:1,set:setEffect,unit:'menit'},
  ]
  return <section className="my-6 space-y-5 rounded-2xl border border-slate-200 bg-white p-4 text-slate-800 sm:p-6">
    <header><p className="text-xs font-semibold uppercase tracking-widest text-emerald-700">Statistics Lab</p><h2 className="text-2xl font-bold">Simulator Uji Hipotesis</h2><p className="mt-2 text-sm text-slate-600">Bandingkan rata-rata aktivitas fisik dua kelompok caregiving. Model edukasi: uji z dua arah, kelompok independen, ukuran sama dan SD populasi diketahui.</p></header>
    <div className="flex flex-wrap gap-2">{[{label:'Efek nol',n:50,o:0,e:0},{label:'Sampel kecil',n:10,o:10,e:10},{label:'Sampel besar',n:500,o:10,e:10},{label:'Efek kecil',n:50,o:2,e:2}].map(s=><button type="button" key={s.label} className="rounded-lg border px-3 py-2 text-sm hover:bg-emerald-50" onClick={()=>{setN(s.n);setObserved(s.o);setEffect(s.e);setSd(25);setAlpha('0.05')}}>{s.label}</button>)}</div>
    <div className="grid gap-4 sm:grid-cols-2">{controls.map(item=><label key={item.label} className="block rounded-xl bg-slate-50 p-3 text-sm"><span className="font-medium">{item.label}</span><span className="block text-lg font-bold text-emerald-700">{item.value} {item.unit}</span><input className="w-full accent-emerald-600" type="range" min={item.min} max={item.max} step={item.step} value={item.value} onChange={e=>item.set(Number(e.target.value))}/></label>)}</div>
    <label className="block text-sm font-medium">Tingkat signifikansi (α) <select className="ml-2 rounded-lg border p-2" value={alpha} onChange={e=>setAlpha(e.target.value)}>{Object.keys(critical).map(a=><option key={a} value={a}>{a}</option>)}</select></label>
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">{[['Standard Error',fmt(se)+' menit'],['Z-statistic',fmt(z)],['P-value',p<0.001?p.toExponential(3):p.toFixed(4)],['Alpha',pct(Number(alpha))],['Beta',pct(beta)],['Power',pct(power)]].map(([label,value])=><div key={label} className="rounded-xl border p-3"><p className="text-xs text-slate-500">{label}</p><p className="break-all text-xl font-bold text-emerald-700">{value}</p></div>)}</div>
    <div className="rounded-xl border p-3"><h3 className="font-semibold">Distribusi statistik uji</h3><svg viewBox="0 0 600 185" className="w-full" role="img" aria-label="Kurva hipotesis nol dan alternatif serta daerah kesalahan"><path d={area(-bound,-c,0)} fill="#ef4444" opacity=".35"/><path d={area(c,bound,0)} fill="#ef4444" opacity=".35"/><path d={area(-c,c,shift)} fill="#f59e0b" opacity=".3"/><path d={curve(0)} stroke="#2563eb" strokeWidth="2" fill="none"/><path d={curve(shift)} stroke="#059669" strokeWidth="2" fill="none"/><line x1="30" x2="570" y1="155" y2="155" stroke="#64748b"/>{[-c,c].map(v=><g key={v}><line x1={x(v)} x2={x(v)} y1="25" y2="155" stroke="#ef4444" strokeDasharray="4 4"/><text x={x(v)} y="170" textAnchor="middle" fontSize="10">{fmt(v)}</text></g>)}<line x1={x(z)} x2={x(z)} y1="15" y2="155" stroke="#7c3aed" strokeWidth="2"/><text x={x(z)} y="12" textAnchor="middle" fontSize="10">z = {fmt(z)}</text></svg><div className="flex flex-wrap gap-3 text-xs"><span className="text-blue-700">● H₀</span><span className="text-emerald-700">● Ha (efek asumsi)</span><span className="text-red-600">● Alpha</span><span className="text-amber-700">● Beta</span><span className="text-violet-700">● Z teramati</span></div></div>
    <div className="rounded-xl bg-slate-50 p-4 space-y-2"><h3 className="font-semibold">Perhitungan dan interpretasi</h3><p>SE = {sd} × √(2 / {n}) = {fmt(se)} menit</p><p>Z = {observed} / {fmt(se)} = {fmt(z)}</p><p>Interval kepercayaan {fmt((1-Number(alpha))*100)}%: {fmt(observed-c*se)} hingga {fmt(observed+c*se)} menit.</p><p className="font-bold">{reject?'Tolak H₀':'Gagal menolak H₀'}</p><p className="text-sm">{reject?'Data memberikan bukti terhadap hipotesis nol.':'Data belum memberikan bukti yang cukup untuk menolak hipotesis nol; ini bukan bukti bahwa efek nol.'} Power dihitung dari efek yang diasumsikan, bukan dari hasil observasi. Signifikansi tidak membuktikan sebab-akibat.</p><div className="flex h-5 overflow-hidden rounded-full"><div className="bg-emerald-600" style={{width:`${power*100}%`}}/><div className="bg-amber-400" style={{width:`${beta*100}%`}}/></div><p className="text-xs">Power {pct(power)} · Beta {pct(beta)}</p></div>
    <div className="overflow-x-auto"><table className="w-full text-left text-sm"><caption className="mb-2 text-left font-semibold">Empat kemungkinan keputusan</caption><thead><tr><th className="p-2">Keputusan</th><th>H₀ benar</th><th>Efek asumsi benar</th></tr></thead><tbody><tr><td className="p-2">Tolak H₀</td><td>Alpha: {pct(Number(alpha))}</td><td>Power: {pct(power)}</td></tr><tr><td className="p-2">Gagal menolak</td><td>{pct(1-Number(alpha))}</td><td>Beta: {pct(beta)}</td></tr></tbody></table></div>
    <div className="space-y-2 rounded-xl border p-4"><h3 className="font-semibold">Kuis: Apa yang biasanya terjadi pada power jika sampel diperbesar, dengan efek bukan nol dan faktor lain tetap?</h3>{['Power meningkat','Power menurun','Power selalu tetap'].map((v,i)=><button type="button" key={v} onClick={()=>setAnswer(i)} className={`block w-full rounded-lg border p-2 text-left text-sm ${answer===i?'bg-slate-100 border-slate-500':''}`}>{v}</button>)}{answer!==null&&<p role="status" className="text-sm">{answer===0?'Benar! SE mengecil sehingga efek lebih mudah dideteksi.':'Belum tepat. Sampel lebih besar memperkecil SE dan meningkatkan power.'}</p>}</div>
    <button type="button" onClick={reset} className="w-full rounded-lg bg-slate-800 p-3 font-medium text-white">Reset simulasi</button>
  </section>
}
