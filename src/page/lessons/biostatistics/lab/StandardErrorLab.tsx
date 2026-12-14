import { useState } from 'react'

const SAMPLE_SIZES = [25, 100, 400, 1600]
const format = (value: number) => value.toLocaleString('id-ID', { maximumFractionDigits: 2 })

function DistributionCurve({ mean, spread, color, title, description }: { mean: number; spread: number; color: string; title: string; description: string }) {
  const points = Array.from({ length: 681 }, (_, i) => {
    const x = i / 2
    const z = (x - 170) / (spread * 2.5)
    return `${x},${110 - 80 * Math.exp(-0.5 * z * z)}`
  })
  return <div className="rounded-xl border bg-white p-4">
    <h4 className="text-sm font-semibold text-slate-800">{title}</h4>
    <p className="mt-1 text-xs text-slate-500">{description}</p>
    <svg viewBox="0 0 340 140" className="mt-3 w-full" role="img" aria-label={title}>
      <path d={`M 0,110 L ${points.join(' L ')} L 340,110 Z`} fill={color} fillOpacity={0.15} stroke={color} strokeWidth={2}/>
      <line x1={0} x2={340} y1={110} y2={110} stroke="#cbd5e1"/>
      <line x1={170} x2={170} y1={20} y2={110} stroke={color} strokeDasharray="4 4"/>
      {[-60,-30,0,30,60].map(offset => <text key={offset} x={170+offset*2.5} y={130} textAnchor="middle" fontSize={10} fill="#64748b">{format(mean+offset)}</text>)}
    </svg>
  </div>
}

export default function StandardErrorLab() {
  const [sampleSize, setSampleSize] = useState(100)
  const [sd, setSd] = useState(20)
  const [mean, setMean] = useState(60)
  const [prediction, setPrediction] = useState<number | null>(null)
  const se = sd / Math.sqrt(sampleSize)
  const margin = 1.96 * se
  const baselineSE = sd / 5
  const reduction = (1-se/baselineSE)*100
  const reset = () => { setSampleSize(100); setSd(20); setMean(60); setPrediction(null) }
  return <section className="my-6 space-y-5 rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:p-6">
    <header>
      <span className="text-xs font-semibold uppercase tracking-wider text-emerald-700">Interactive Learning Laboratory</span>
      <h2 className="mt-2 text-xl font-bold text-slate-900">Standard Error Simulator</h2>
      <p className="mt-2 text-sm text-slate-600">Kamu adalah peneliti yang ingin mengetahui rata-rata konsumsi protein wanita lanjut usia. Ubah jumlah sampel dan simpangan baku untuk melihat perubahan presisi penelitian.</p>
    </header>
    <div className="space-y-5 rounded-xl border bg-white p-4">
      <div>
        <p className="mb-3 flex justify-between text-sm font-semibold">Jumlah Sampel (n) <span className="text-emerald-700">{sampleSize} orang</span></p>
        <div className="grid grid-cols-4 gap-2">{SAMPLE_SIZES.map(size => <button type="button" key={size} aria-pressed={sampleSize===size} onClick={()=>setSampleSize(size)} className={`rounded-lg border px-2 py-2.5 text-sm font-medium ${sampleSize===size?'border-emerald-600 bg-emerald-600 text-white':'border-slate-200 bg-white text-slate-600 hover:bg-slate-100'}`}>{size}</button>)}</div>
      </div>
      <label className="block text-sm font-semibold">Simpangan Baku (SD) <span className="float-right text-blue-600">{sd} gram</span><input type="range" min={5} max={30} step={1} value={sd} onChange={e=>setSd(Number(e.target.value))} className="mt-3 w-full accent-blue-600"/><span className="block text-xs font-normal text-slate-500">Variasi konsumsi protein antarindividu.</span></label>
      <label className="block text-sm font-semibold">Rata-rata (Mean) <span className="float-right">{mean} gram/hari</span><input type="range" min={40} max={90} step={1} value={mean} onChange={e=>setMean(Number(e.target.value))} className="mt-3 w-full accent-emerald-600"/></label>
    </div>
    <div className="grid gap-3 sm:grid-cols-3" aria-live="polite">{[{label:'Mean',value:mean,description:'Rata-rata asupan'},{label:'Standard Deviation',value:sd,description:'Variasi individu'},{label:'Standard Error',value:se,description:'Variasi estimasi'}].map((metric,i)=><div key={metric.label} className={`rounded-xl border p-4 ${i===2?'border-emerald-200 bg-emerald-50':'bg-white'}`}><p className="text-xs text-slate-500">{metric.label}</p><p className={`mt-2 text-3xl font-bold tabular-nums ${i===2?'text-emerald-700':'text-slate-800'}`}>{format(metric.value)}</p><p className="text-xs text-slate-500">{metric.description} (g/hari)</p></div>)}</div>
    <div className="grid gap-3 md:grid-cols-2">
      <DistributionCurve mean={mean} spread={sd} color="#2563eb" title="Standard Deviation (SD)" description="Sebaran konsumsi protein individu."/>
      <DistributionCurve mean={mean} spread={se} color="#059669" title="Standard Error (SE)" description="Sebaran rata-rata dari sampel berulang."/>
    </div>
    <p className="text-xs text-slate-500">Ilustrasi distribusi normal, bukan data nyata. Skala horizontal sama; tinggi kurva dinormalisasi.</p>
    <div className="rounded-xl border bg-white p-5"><h3 className="font-semibold">Langkah Perhitungan</h3><div className="my-5 space-y-3 text-center font-mono text-lg"><p>SE = SD / √n</p><p>SE = {sd} / √{sampleSize}</p><p>SE = {sd} / {format(Math.sqrt(sampleSize))}</p><p className="text-2xl font-bold text-emerald-700">SE = {format(se)} gram/hari</p></div></div>
    <div className="rounded-xl border bg-white p-5"><h3 className="font-semibold">Pengaruh Jumlah Sampel</h3><p className="mt-1 text-sm text-slate-500">Bandingkan SE dengan SD yang sama.</p><div className="mt-5 space-y-4">{SAMPLE_SIZES.map(size=><div key={size} className="flex items-center gap-3"><span className="w-16 shrink-0 text-xs">n = {size}</span><div className="h-5 flex-1 overflow-hidden rounded-md bg-slate-100"><div className={`h-full rounded-md transition-all ${sampleSize===size?'bg-emerald-600':'bg-slate-300'}`} style={{width:`${(sd/Math.sqrt(size))/baselineSE*100}%`}}/></div><span className="w-14 text-right text-sm font-semibold">{format(sd/Math.sqrt(size))}</span></div>)}</div><p className="mt-5 text-sm text-slate-600">Dibandingkan sampel 25 orang, SE berkurang sebesar <strong>{format(reduction)}%</strong>.</p></div>
    <div className="rounded-xl border bg-white p-5"><h3 className="font-semibold">Perkiraan Confidence Interval 95%</h3><p className="mt-2 text-center font-mono text-sm">Mean ± (1,96 × SE)</p><div className="relative mx-3 mt-6 h-20"><div className="absolute inset-x-0 top-6 h-px bg-slate-200"/><div className="absolute top-6 h-1 -translate-y-1/2 rounded-full bg-emerald-500 transition-all" style={{left:`${50-margin/15*50}%`,width:`${margin/15*100}%`}}/><div className="absolute left-1/2 top-6 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-emerald-700"/><div className="absolute inset-x-0 top-11 flex justify-between text-xs text-slate-500"><span>{mean-15}</span><span>Mean: {mean}</span><span>{mean+15}</span></div></div><p className="text-center text-2xl font-bold text-emerald-700">{format(mean-margin)} – {format(mean+margin)}</p><p className="text-center text-xs text-slate-500">gram/hari</p><p className="mt-4 text-sm text-slate-600">SE yang lebih kecil menghasilkan interval yang lebih sempit. Ini bukan rentang nilai individu.</p><p className="mt-2 text-xs text-slate-500">Menggunakan pendekatan normal. Untuk sampel kecil dengan SD populasi tidak diketahui, distribusi t biasanya lebih sesuai.</p></div>
    <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-5"><h3 className="font-semibold text-emerald-900">Apa Artinya bagi Penelitian?</h3><p className="mt-2 text-sm text-emerald-800">Dengan {sampleSize} responden dan SD {sd} gram, SE adalah {format(se)} gram/hari. Jika sampel menjadi {sampleSize*4} orang dengan SD tetap, SE turun menjadi {format(se/2)} gram/hari. Presisi meningkat, tetapi bias tetap perlu diperiksa.</p></div>
    <div className="rounded-xl border bg-white p-5"><span className="text-xs font-semibold uppercase text-amber-600">Learning Challenge</span><h3 className="mt-2 font-semibold">Bisakah kamu memprediksi hasilnya?</h3><p className="mt-2 text-sm">Jika jumlah sampel meningkat empat kali lipat dan SD tetap, apa yang terjadi pada SE?</p><div className="mt-4 space-y-2">{['SE menjadi seperempatnya.','SE menjadi setengahnya.','SE tetap sama.','SE menjadi dua kali lebih besar.'].map((option,i)=><button type="button" key={option} aria-pressed={prediction===i} onClick={()=>setPrediction(i)} className={`w-full rounded-lg border p-3 text-left text-sm ${prediction===i?(i===1?'border-emerald-400 bg-emerald-50':'border-red-300 bg-red-50'):'border-slate-200 hover:bg-slate-50'}`}>{option}</button>)}</div>{prediction!==null&&<p aria-live="polite" className="mt-4 text-sm">{prediction===1?'Benar! √4 = 2, sehingga SE menjadi setengahnya.':'Belum tepat. Ingat bahwa jumlah sampel berada di dalam akar kuadrat. Coba lagi!'}</p>}</div>
    <button type="button" onClick={reset} className="w-full rounded-lg border bg-white py-3 text-sm font-medium hover:bg-slate-100">Reset Simulasi</button>
    <p className="text-center text-xs text-slate-500">Simulasi edukasi dengan asumsi pengamatan independen dan sampling sederhana.</p>
  </section>
}
