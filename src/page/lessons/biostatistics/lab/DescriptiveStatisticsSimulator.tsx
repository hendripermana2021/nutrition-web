import { useState } from 'react'

const presets = [
  { name: 'Data awal', values: [40, 50, 50, 60, 70] },
  { name: 'Sebaran kecil', values: [48, 49, 50, 51, 52] },
  { name: 'Sebaran besar', values: [10, 30, 50, 70, 90] },
  { name: 'Nilai ekstrem', values: [40, 50, 50, 60, 200] },
]
const fmt = (n: number) => n.toLocaleString('id-ID', { maximumFractionDigits: 2 })
function quantile(sorted: number[], p: number) {
  const i = (sorted.length - 1) * p
  const lo = Math.floor(i)
  return sorted[lo] + (sorted[Math.ceil(i)] - sorted[lo]) * (i - lo)
}

export default function DescriptiveStatisticsSimulator() {
  const [raw, setRaw] = useState(presets[0].values.join(', '))
  const [answer, setAnswer] = useState('')
  const tokens = raw.split(/[,;\s]+/).filter(Boolean)
  const values = tokens.map(Number)
  const valid = values.length >= 2 && values.length <= 200 && values.every(v => Number.isFinite(v) && v >= 0 && v <= 10000)
  const data = valid ? [...values].sort((a,b) => a-b) : []
  const n = data.length
  const mean = n ? data.reduce((a,b) => a+b,0)/n : 0
  const median = n ? quantile(data,.5) : 0
  const q1 = n ? quantile(data,.25) : 0
  const q3 = n ? quantile(data,.75) : 0
  const iqr = q3-q1
  const sd = n > 1 ? Math.sqrt(data.reduce((s,v) => s+(v-mean)**2,0)/(n-1)) : 0
  const min = data[0] ?? 0, max = data[n-1] ?? 0
  const counts = new Map<number,number>()
  data.forEach(v => counts.set(v,(counts.get(v) ?? 0)+1))
  const peak = Math.max(0,...counts.values())
  const modes = peak > 1 ? [...counts].filter(([,c])=>c===peak).map(([v])=>fmt(v)).join(', ') : 'Tidak ada'
  const outliers = data.filter(v=>v<q1-1.5*iqr || v>q3+1.5*iqr)
  const upper = Math.max(10, Math.ceil(max/10)*10)
  const x = (v:number) => 35+v/upper*530
  const bins = Array.from({length: 8},(_,i)=>({lo:i*upper/8,hi:(i+1)*upper/8,count:0}))
  data.forEach(v=>bins[Math.min(7,Math.floor(v/upper*8))].count++)
  const highest = Math.max(1,...bins.map(b=>b.count))
  const metrics = [['Mean',fmt(mean)],['Median',fmt(median)],['Modus',modes],['Range',fmt(max-min)],['SD sampel',fmt(sd)],['IQR',fmt(iqr)]]
  return (
    <section className="my-6 space-y-5 rounded-2xl border border-slate-200 bg-white p-4 text-slate-800 sm:p-6">
      <header><p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">Laboratorium statistik</p><h2 className="mt-1 text-xl font-bold">Simulasi Statistik Deskriptif</h2><p className="mt-2 text-sm text-slate-600">Ubah konsumsi protein harian (gram) peserta dan amati perubahan ringkasan data.</p></header>
      <div className="flex flex-wrap gap-2">{presets.map(p=><button type="button" key={p.name} onClick={()=>{setRaw(p.values.join(', '));setAnswer('')}} className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm font-medium text-emerald-800 hover:bg-emerald-100">{p.name}</button>)}</div>
      <label className="block text-sm font-medium">Data peserta (gram)
        <textarea rows={2} value={raw} onChange={e=>setRaw(e.target.value)} className="mt-2 w-full rounded-lg border border-slate-300 p-3 font-mono text-sm" />
      </label>
      <p className="text-xs text-slate-500">Pisahkan angka dengan koma atau spasi. Gunakan titik untuk desimal. Masukkan 2–200 angka antara 0 dan 10.000.</p>
      {!valid ? <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">Masukkan data numerik yang valid sesuai petunjuk.</p> : <>
        <div className="rounded-lg bg-slate-50 p-3 text-sm break-words"><strong>Data terurut (n = {n}):</strong> {data.map(fmt).join(' · ')}</div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">{metrics.map(([label,value])=><div key={label} className="rounded-xl border border-slate-200 p-3"><p className="text-xs text-slate-500">{label}</p><p className="mt-1 break-words text-xl font-bold text-emerald-700">{value}</p></div>)}</div>
        <div className="rounded-xl border p-3"><h3 className="font-semibold">Histogram</h3><p className="text-xs text-slate-500">Frekuensi peserta menurut interval konsumsi protein</p><svg viewBox="0 0 600 220" className="w-full" role="img" aria-label="Histogram konsumsi protein">
          <line x1="35" y1="180" x2="565" y2="180" stroke="#64748b"/>
          {bins.map((b,i)=>{const h=b.count/highest*140;return <g key={i}><rect x={x(b.lo)+1} y={180-h} width={530/8-2} height={h} fill="#10b981"/><text x={x((b.lo+b.hi)/2)} y={174-h} textAnchor="middle" fontSize="12" fill="#334155">{b.count || ''}</text><text x={x(b.lo)} y="198" textAnchor="middle" fontSize="10" fill="#475569">{fmt(b.lo)}</text></g>})}
          <text x="565" y="198" textAnchor="middle" fontSize="10">{fmt(upper)}</text><text x="300" y="216" textAnchor="middle" fontSize="11">Protein (gram)</text>
        </svg></div>
        <div className="rounded-xl border p-3"><h3 className="font-semibold">Boxplot</h3><svg viewBox="0 0 600 115" className="w-full" role="img" aria-label="Boxplot konsumsi protein">
          <line x1={x(data.find(v=>v>=q1-1.5*iqr) ?? min)} x2={x([...data].reverse().find(v=>v<=q3+1.5*iqr) ?? max)} y1="50" y2="50" stroke="#64748b" strokeWidth="2"/>
          <rect x={x(q1)} y="30" width={Math.max(1,x(q3)-x(q1))} height="40" fill="#d1fae5" stroke="#059669"/>
          <line x1={x(median)} x2={x(median)} y1="25" y2="75" stroke="#047857" strokeWidth="3"/>
          {outliers.map((v,i)=><circle key={i} cx={x(v)} cy="50" r="4" fill="#dc2626"/>)}
          <line x1="35" x2="565" y1="88" y2="88" stroke="#94a3b8"/>{[0,.25,.5,.75,1].map(p=><text key={p} x={x(p*upper)} y="105" fontSize="11" textAnchor="middle">{fmt(p*upper)}</text>)}
        </svg><p className="text-xs text-slate-600">Q1: {fmt(q1)} · Median: {fmt(median)} · Q3: {fmt(q3)}. Titik merah: kandidat outlier menurut aturan 1,5 × IQR.</p></div>
        <div className="space-y-2 rounded-xl bg-emerald-50 p-4 text-sm"><h3 className="font-semibold">Cara membaca hasil</h3><p>Mean = {fmt(data.reduce((a,b)=>a+b,0))} ÷ {n} = {fmt(mean)} gram.</p><p>Range = {fmt(max)} − {fmt(min)} = {fmt(max-min)} gram.</p><p>IQR = {fmt(q3)} − {fmt(q1)} = {fmt(iqr)} gram.</p><p>SD sampel = {fmt(sd)} gram, dihitung dengan penyebut n − 1.</p><p>{outliers.length ? `Kandidat outlier: ${outliers.map(fmt).join(', ')} gram. Periksa sebelum menghapus data.` : 'Tidak ada kandidat outlier berdasarkan aturan IQR.'}</p><p>Coba bandingkan preset sebaran kecil dan besar: mean sama, tetapi SD berbeda.</p></div>
      </>}
      <div className="space-y-2 rounded-xl border p-4"><h3 className="font-semibold">Uji pemahaman</h3><p className="text-sm">Ukuran pusat mana yang biasanya lebih tahan terhadap satu nilai ekstrem?</p>{['Mean','Median','Range'].map(a=><button type="button" key={a} onClick={()=>setAnswer(a)} aria-pressed={answer===a} className={`mr-2 rounded-lg border px-3 py-2 text-sm ${answer===a?'border-emerald-600 bg-emerald-50':'border-slate-200'}`}>{a}</button>)}{answer && <p role="status" className="text-sm">{answer==='Median'?'Benar! Median bergantung pada posisi tengah data.':'Belum tepat. Median biasanya lebih tahan terhadap nilai ekstrem.'}</p>}</div>
      <button type="button" onClick={()=>{setRaw(presets[0].values.join(', '));setAnswer('')}} className="rounded-lg bg-slate-800 px-4 py-2 text-sm text-white">Reset simulasi</button>
      <p className="text-xs text-slate-500">Kuartil dihitung dengan interpolasi linear. Data contoh bersifat ilustratif, bukan data penelitian nyata.</p>
    </section>
  )
}
