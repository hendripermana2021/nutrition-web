import { useState } from 'react'

type Shape = 'normal' | 'skewed' | 'uniform' | 'bimodal'
type Config = { shape: Shape; n: number; repetitions: number; bias: number }
const MU = 150, SD = 30
const initial: Config = { shape: 'skewed', n: 25, repetitions: 1000, bias: 0 }
const fmt = (v: number) => v.toFixed(2)
const mean = (a: number[]) => a.reduce((s, x) => s + x, 0) / a.length
const sd = (a: number[]) => { const m = mean(a); return a.length < 2 ? 0 : Math.sqrt(a.reduce((s, x) => s + (x - m) ** 2, 0) / (a.length - 1)) }
function normal() { return Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(2 * Math.PI * Math.random()) }
function draw(shape: Shape) {
  switch (shape) {
    case 'normal': return MU + SD * normal()
    case 'skewed': return MU + SD * (-Math.log(1 - Math.random()) - 1)
    case 'uniform': return MU + SD * Math.sqrt(3) * (2 * Math.random() - 1)
    case 'bimodal': return MU + SD * ((Math.random() < .5 ? -.8 : .8) + .6 * normal())
  }
}
function simulate(c: Config) {
  const population = Array.from({ length: 3000 }, () => draw(c.shape))
  const sample = () => Array.from({ length: c.n }, () => draw(c.shape) + c.bias)
  const first = sample()
  const means = [mean(first), ...Array.from({ length: c.repetitions - 1 }, () => mean(sample()))]
  return { population, first, means }
}
const panel = 'rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900 sm:p-6'
const btn = 'rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-500'
function Histogram({ values, domain, title, target = MU }: { values: number[]; domain: [number, number]; title: string; target?: number }) {
  const [lo, hi] = domain, bins = 30, counts = Array<number>(bins).fill(0)
  values.forEach(v => { const i = Math.floor((v - lo) / (hi - lo) * bins); if (i >= 0 && i < bins) counts[i]++ })
  const max = Math.max(1, ...counts), x = (v: number) => 44 + (v - lo) / (hi - lo) * 520
  return <figure className="min-w-0">
    <figcaption className="mb-2 font-semibold">{title}</figcaption>
    <svg viewBox="0 0 590 205" className="w-full" role="img" aria-label={`${title}, histogram frekuensi`}>
      {[0, .5, 1].map(t => <g key={t}><line x1="44" x2="564" y1={165 - 140*t} y2={165 - 140*t} stroke="currentColor" opacity=".12"/><text x="38" y={169-140*t} textAnchor="end" fontSize="11" fill="currentColor">{Math.round(max*t)}</text></g>)}
      {counts.map((v,i) => <rect key={i} x={44+i*520/bins} y={165-v/max*140} width={520/bins-1} height={v/max*140} rx="1" fill="#10b981" opacity=".8"/>)}
      {target >= lo && target <= hi && <line x1={x(target)} x2={x(target)} y1="18" y2="165" stroke="#f59e0b" strokeWidth="2" strokeDasharray="5 4"/>}
      {[0,.25,.5,.75,1].map(t => <text key={t} x={44+520*t} y="184" textAnchor="middle" fontSize="11" fill="currentColor">{(lo+(hi-lo)*t).toFixed(1)}</text>)}
      <text x="304" y="201" textAnchor="middle" fontSize="11" fill="currentColor">Nilai (skala simulasi)</text>
    </svg>
    <p className="text-xs text-slate-500">Garis oranye: mean populasi target. Sumbu Y: frekuensi (skala otomatis).</p>
  </figure>
}
function Metric({ label, value }: { label: string; value: string | number }) { return <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-800"><div className="text-xs text-slate-500 dark:text-slate-400">{label}</div><div className="mt-1 text-xl font-bold tabular-nums">{value}</div></div> }
const questions = [
  { q: 'Apa isi histogram distribusi sampling mean?', options: ['Nilai individu', 'Mean dari setiap sampel', 'Ukuran sampel'], answer: 1, why: 'Setiap pengambilan menghasilkan satu mean.' },
  { q: 'Jika n naik empat kali, bagaimana SE?', options: ['Menjadi setengah', 'Menjadi empat kali', 'Tetap'], answer: 0, why: 'SE = σ / √n.' },
  { q: 'Apakah sampel besar otomatis menghilangkan bias?', options: ['Ya', 'Tidak'], answer: 1, why: 'Bias sistematis dapat bertahan meskipun presisi meningkat.' },
  { q: 'Jika jumlah pengulangan naik tetapi n tetap, apa yang terjadi?', options: ['SE teoretis turun', 'Histogram simulasi lebih stabil', 'Populasi berubah'], answer: 1, why: 'Pengulangan memperbaiki pendekatan Monte Carlo, bukan SE teoretis.' },
]
export default function SamplingDistributionLab() {
  const [config, setConfig] = useState<Config>(initial)
  const [result, setResult] = useState(() => ({ config: initial, ...simulate(initial) }))
  const [answers, setAnswers] = useState<Record<number, number>>({})
  const c = result.config, se = SD / Math.sqrt(c.n), empirical = sd(result.means), avg = mean(result.means)
  const domain: [number, number] = [Math.min(MU-4*SD, ...result.population, ...result.first, ...result.means), Math.max(MU+4*SD, ...result.population, ...result.first, ...result.means)]
  const intervals = result.means.map(m => ({ m, lo: m-1.96*se, hi: m+1.96*se, hit: Math.abs(m-MU)<=1.96*se }))
  const coverage = intervals.filter(i => i.hit).length / intervals.length * 100
  const shown = intervals.slice(0, 30), ciLo = Math.min(MU, ...shown.map(i=>i.lo)), ciHi = Math.max(MU, ...shown.map(i=>i.hi)), cx = (v:number)=> 20+(v-ciLo)/(ciHi-ciLo)*550
  const run = (next: Config) => setResult({ config: next, ...simulate(next) })
  const dirty = JSON.stringify(config) !== JSON.stringify(c)
  return <section className="space-y-5 text-slate-900 dark:text-slate-100">
    <header className="rounded-2xl bg-emerald-900 p-6 text-white"><p className="text-xs font-semibold uppercase tracking-widest text-emerald-200">Research Academy · Biostatistics Lab</p><h2 className="mt-2 text-2xl font-bold sm:text-3xl">Sampling Distribution Lab</h2><p className="mt-2 text-sm text-emerald-100">Ambil sampel, hitung mean, ulangi eksperimen, dan pahami ketidakpastian statistik.</p></header>
    <div className={panel}><h3 className="text-lg font-bold">01 · Pengaturan eksperimen</h3><p className="my-2 text-sm">Populasi teoretis: μ = 150, σ = 30. Semua bentuk memiliki mean dan SD yang sama.</p>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-medium">Bentuk populasi<select className="mt-2 w-full rounded-lg border border-slate-300 bg-transparent p-2 dark:bg-slate-800" value={config.shape} onChange={e=>setConfig({...config,shape:e.target.value as Shape})}><option value="normal">Normal</option><option value="skewed">Miring ke kanan</option><option value="uniform">Uniform</option><option value="bimodal">Bimodal</option></select></label>
        <label className="text-sm font-medium">Ukuran sampel (n): {config.n}<input className="mt-2 w-full accent-emerald-600" type="range" min="1" max="200" value={config.n} onChange={e=>setConfig({...config,n:Number(e.target.value)})}/></label>
        <label className="text-sm font-medium">Pengulangan (B): {config.repetitions}<input className="mt-2 w-full accent-emerald-600" type="range" min="100" max="3000" step="100" value={config.repetitions} onChange={e=>setConfig({...config,repetitions:Number(e.target.value)})}/></label>
        <label className="text-sm font-medium">Bias sistematis: {config.bias}<input className="mt-2 w-full accent-emerald-600" type="range" min="-30" max="30" value={config.bias} onChange={e=>setConfig({...config,bias:Number(e.target.value)})}/></label>
      </div><div className="mt-4 flex flex-wrap gap-2"><button type="button" className={btn} onClick={()=>run(config)}>Jalankan simulasi</button><button type="button" className="rounded-lg border px-4 py-2 text-sm" onClick={()=>{setConfig(initial);run(initial);setAnswers({})}}>Reset</button></div>
      <p className="mt-3 text-xs text-slate-500" aria-live="polite">{dirty?'Pengaturan berubah. Jalankan simulasi untuk memperbarui hasil.':`Hasil aktif: n = ${c.n}, B = ${c.repetitions}, bias = ${c.bias}.`}</p>
    </div>
    <div className={panel}><h3 className="mb-4 text-lg font-bold">02 · Dari populasi ke distribusi sampling</h3><Histogram values={result.population} domain={domain} title="A. Populasi (3.000 nilai simulasi)"/><p className="my-3 text-center text-emerald-600">↓ Ambil {c.n} pengamatan independen</p><Histogram values={result.first} domain={domain} title="B. Satu sampel"/><div className="my-3 grid grid-cols-2 gap-2"><Metric label="Mean sampel pertama" value={fmt(mean(result.first))}/><Metric label="Jumlah individu" value={c.n}/></div><details className="rounded-lg border p-3 text-sm"><summary className="cursor-pointer font-medium">Lihat nilai individu dalam sampel</summary><div className="mt-3 flex flex-wrap gap-2">{result.first.map((v,i)=><span key={i} className="rounded bg-slate-100 px-2 py-1 dark:bg-slate-800">{fmt(v)}</span>)}</div></details><p className="my-3 text-center text-emerald-600">↓ Ulangi {c.repetitions} kali dan simpan setiap mean</p><Histogram values={result.means} domain={domain} title="C. Distribusi sampling mean"/><p className="mt-3 text-sm">Ketiga grafik memakai rentang X yang sama. Grafik C berisi mean sampel, bukan nilai individu. Coba n = 1, 5, 30, dan 100 untuk mengamati Central Limit Theorem.</p></div>
    <div className={panel}><h3 className="mb-4 text-lg font-bold">03 · Standard Error & presisi</h3><div className="grid grid-cols-2 gap-3 sm:grid-cols-4"><Metric label="Mean target" value={MU}/><Metric label="Mean simulasi" value={fmt(avg)}/><Metric label="SE teoretis" value={fmt(se)}/><Metric label="SE empiris" value={fmt(empirical)}/></div><p className="my-4 rounded-lg bg-emerald-50 p-3 font-mono text-sm text-emerald-900 dark:bg-emerald-950 dark:text-emerald-200">SE = σ / √n = {SD} / √{c.n} = {fmt(se)}</p><svg viewBox="0 0 590 180" className="w-full" role="img" aria-label="Standard error menurun ketika ukuran sampel meningkat"><path d={Array.from({length:200},(_,i)=>`${i?'L':'M'}${40+i*520/199} ${150-120/Math.sqrt(i+1)}`).join(' ')} fill="none" stroke="#059669" strokeWidth="3"/><path d="M40 15 V150 H560" fill="none" stroke="currentColor" opacity=".4"/><circle cx={40+(c.n-1)*520/199} cy={150-120/Math.sqrt(c.n)} r="5" fill="#f59e0b"/>{[1,50,100,150,200].map(n=><text key={n} x={40+(n-1)*520/199} y="168" fontSize="11" textAnchor="middle" fill="currentColor">{n}</text>)}<text x="10" y="15" fontSize="11" fill="currentColor">SE</text><text x="575" y="168" fontSize="11" fill="currentColor">n</text></svg><p className="text-sm">Naikkan n empat kali untuk mengurangi SE menjadi setengah. Menambah B hanya menstabilkan hasil simulasi.</p></div>
    <div className={panel}><h3 className="mb-3 text-lg font-bold">04 · Bias dan presisi</h3><div className="grid grid-cols-2 gap-3"><Metric label="Bias yang ditetapkan" value={c.bias}/><Metric label="Selisih mean simulasi dari target" value={fmt(avg-MU)}/></div><p className="mt-3 text-sm">Bias di sini disimulasikan dengan menambahkan konstanta pada setiap observasi. Ini adalah model sederhana kesalahan sistematis, bukan simulasi mekanisme bias seleksi. Coba bias +15 dengan n = 10 lalu n = 200: distribusi makin sempit tetapi tetap bergeser.</p></div>
    <div className={panel}><h3 className="mb-3 text-lg font-bold">05 · Confidence interval coverage</h3><Metric label="Cakupan empiris seluruh interval" value={`${fmt(coverage)}%`}/><svg viewBox="0 0 590 340" className="mt-4 w-full" role="img" aria-label="Tiga puluh interval kepercayaan simulasi"><line x1={cx(MU)} x2={cx(MU)} y1="15" y2="320" stroke="#f59e0b" strokeWidth="2" strokeDasharray="4 3"/>{shown.map((i,k)=><g key={k}><line x1={cx(i.lo)} x2={cx(i.hi)} y1={20+k*10} y2={20+k*10} stroke={i.hit?'#059669':'#dc2626'} strokeWidth="2"/><circle cx={cx(i.m)} cy={20+k*10} r="3" fill={i.hit?'#059669':'#dc2626'}/></g>)}<text x={cx(MU)} y="335" textAnchor="middle" fontSize="12" fill="currentColor">μ = {MU}</text></svg><p className="text-sm">Hijau: mencakup target. Merah: tidak mencakup target. Ditampilkan 30 interval pertama. Rumus mean ± 1,96 × SE menggunakan σ yang diketahui; cakupan 95% tepat untuk populasi normal tanpa bias, dan merupakan pendekatan untuk bentuk lain jika n memadai.</p></div>
    <div className={panel}><h3 className="mb-3 text-lg font-bold">06 · Uji pemahaman</h3><p className="mb-4 text-sm">Skor: {questions.filter((q,i)=>answers[i]===q.answer).length}/{questions.length}</p>{questions.map((q,i)=><fieldset key={i} className="mb-4 rounded-xl border p-3"><legend className="px-1 text-sm font-semibold">{i+1}. {q.q}</legend><div className="space-y-2">{q.options.map((o,j)=><button type="button" key={j} aria-pressed={answers[i]===j} onClick={()=>setAnswers(a=>({...a,[i]:j}))} className={`block w-full rounded-lg border p-2 text-left text-sm ${answers[i]===j?'border-emerald-600 bg-emerald-50 dark:bg-emerald-950':''}`}>{o}</button>)}</div>{answers[i]!==undefined&&<p className="mt-2 text-sm" role="status">{answers[i]===q.answer?'Benar!':'Belum tepat.'} {q.why}</p>}</fieldset>)}<button type="button" className={btn} onClick={()=>setAnswers({})}>Ulangi quiz</button></div>
    <footer className="text-xs text-slate-500">Data sintetis untuk pembelajaran. Sampling independen dari distribusi teoretis, bukan dari daftar 3.000 individu. Tidak menggunakan data penelitian asli.</footer>
  </section>
}
