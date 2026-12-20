import { useId, useState, type ReactNode } from 'react'

// Data dan perhitungan untuk pembelajaran, bukan pengganti analisis penelitian.
type Point = { x: number; y: number }
type Tab = 'guide' | 'correlation' | 'ttest' | 'chi' | 'anova' | 'quiz'
const tabs: { id: Tab; label: string }[] = [
  { id: 'guide', label: 'Pilih metode' },
  { id: 'correlation', label: 'Korelasi' },
  { id: 'ttest', label: 'Uji-t' },
  { id: 'chi', label: 'Chi-square' },
  { id: 'anova', label: 'ANOVA' },
  { id: 'quiz', label: 'Latihan' },
]
const fmt = (v: number, digits = 2) => Number.isFinite(v) ? v.toFixed(digits) : '—'
const pfmt = (v: number) => !Number.isFinite(v) ? '—' : v < .0001 ? '< 0.0001' : v.toFixed(4)
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x))
const mean = (a: number[]) => a.reduce((s, x) => s + x, 0) / a.length
const variance = (a: number[]) => a.reduce((s, x) => s + (x - mean(a)) ** 2, 0) / (a.length - 1)

// Regularized incomplete beta: digunakan untuk distribusi t dan F.
function logGamma(z: number): number {
  const c = [676.5203681218851, -1259.1392167224028, 771.3234287776531, -176.6150291621406, 12.507343278686905, -.13857109526572012, 9.984369578019572e-6, 1.5056327351493116e-7]
  if (z < .5) return Math.log(Math.PI) - Math.log(Math.sin(Math.PI * z)) - logGamma(1 - z)
  z -= 1
  let x = .9999999999998099
  c.forEach((v, i) => { x += v / (z + i + 1) })
  const t = z + 7.5
  return .5 * Math.log(2 * Math.PI) + (z + .5) * Math.log(t) - t + Math.log(x)
}
function betaFraction(a: number, b: number, x: number): number {
  const tiny = 1e-30
  const safe = (v: number) => Math.abs(v) < tiny ? (v < 0 ? -tiny : tiny) : v
  let c = 1, d = 1 / safe(1 - (a + b) * x / (a + 1)), h = d
  for (let m = 1; m <= 250; m++) {
    let q = m * (b - m) * x / ((a + 2 * m - 1) * (a + 2 * m))
    d = 1 / safe(1 + q * d); c = safe(1 + q / c); h *= d * c
    q = -(a + m) * (a + b + m) * x / ((a + 2 * m) * (a + 2 * m + 1))
    d = 1 / safe(1 + q * d); c = safe(1 + q / c)
    const delta = d * c; h *= delta
    if (Math.abs(delta - 1) < 1e-12) break
  }
  return h
}
function ibeta(x: number, a: number, b: number): number {
  if (x <= 0) return 0
  if (x >= 1) return 1
  const front = Math.exp(logGamma(a + b) - logGamma(a) - logGamma(b) + a * Math.log(x) + b * Math.log1p(-x))
  return clamp(x < (a + 1) / (a + b + 2)
    ? front * betaFraction(a, b, x) / a
    : 1 - front * betaFraction(b, a, 1 - x) / b)
}
const tP = (t: number, df: number) => ibeta(df / (df + t * t), df / 2, .5)
function tCritical(df: number): number {
  let lo = 0, hi = 100
  for (let i = 0; i < 70; i++) {
    const mid = (lo + hi) / 2
    if (tP(mid, df) > .05) lo = mid
    else hi = mid
  }
  return (lo + hi) / 2
}
function pearson(points: Point[]) {
  const mx = mean(points.map(p => p.x)), my = mean(points.map(p => p.y))
  const xx = points.reduce((s, p) => s + (p.x - mx) ** 2, 0)
  const yy = points.reduce((s, p) => s + (p.y - my) ** 2, 0)
  const xy = points.reduce((s, p) => s + (p.x - mx) * (p.y - my), 0)
  const r = xx && yy ? clamp(xy / Math.sqrt(xx * yy), -1, 1) : NaN
  const n = points.length
  const p = Number.isFinite(r) ? Math.abs(r) === 1 ? 0 : tP(r * Math.sqrt((n - 2) / (1 - r * r)), n - 2) : NaN
  const z = Math.atanh(r), margin = 1.96 / Math.sqrt(n - 3)
  return { r, p, slope: xy / xx, intercept: my - xy / xx * mx, lo: Math.tanh(z - margin), hi: Math.tanh(z + margin) }
}
function welch(a: number[], b: number[]) {
  const va = variance(a) / a.length, vb = variance(b) / b.length
  const diff = mean(b) - mean(a), se = Math.sqrt(va + vb)
  const df = (va + vb) ** 2 / (va ** 2 / (a.length - 1) + vb ** 2 / (b.length - 1))
  const t = diff / se, margin = tCritical(df) * se
  return { diff, se, df, t, p: tP(t, df), lo: diff - margin, hi: diff + margin }
}
function anova(groups: number[][]) {
  const all = groups.flat(), grand = mean(all)
  const between = groups.reduce((s, g) => s + g.length * (mean(g) - grand) ** 2, 0)
  const within = groups.reduce((s, g) => s + g.reduce((q, x) => q + (x - mean(g)) ** 2, 0), 0)
  const df1 = groups.length - 1, df2 = all.length - groups.length
  const f = (between / df1) / (within / df2)
  return { f, df1, df2, p: ibeta(df2 / (df2 + df1 * f), df2 / 2, df1 / 2), eta: between / (between + within), between, within }
}
function logChoose(n: number, k: number) {
  return logGamma(n + 1) - logGamma(k + 1) - logGamma(n - k + 1)
}
function contingency(high: number, low: number) {
  const rows = [[high, 50 - high], [low, 50 - low]]
  const total = high + low
  const expected = [total / 2, (100 - total) / 2]
  const valid = expected.every(e => e > 0)
  const chi = valid ? rows.reduce((s, row) => s + row.reduce((r, v, j) => r + (v - expected[j]) ** 2 / expected[j], 0), 0) : NaN
  // Chi-square df=1: P(chi-square >= x) = 2 * normal tail(sqrt(x)).
  // Aproksimasi erfc dengan galat absolut sekitar 1.5e-7.
  const x = Math.sqrt(chi / 2), t = 1 / (1 + .3275911 * x)
  const p = chi===0 ? 1 : valid ? clamp((((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - .284496736) * t + .254829592) * t * Math.exp(-x * x)) : NaN
  const logProb = (k: number) => logChoose(50, k) + logChoose(50, total - k) - logChoose(100, total)
  const observed = logProb(high)
  let fisher = 0
  for (let k = Math.max(0, total - 50); k <= Math.min(50, total); k++) {
    const lp = logProb(k)
    if (lp <= observed + 1e-10) fisher += Math.exp(lp)
  }
  return { rows, expected, chi, p, fisher: clamp(fisher), small: expected.some(e => e < 5), pr: low > 0 ? high / low : NaN, diff: (high - low) * 2 }
}

const panel = 'rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6 dark:border-slate-700 dark:bg-slate-900'
const btn = 'rounded-xl border border-slate-200 px-3 py-2 text-sm font-medium hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal-600 dark:border-slate-700 dark:hover:bg-slate-800'
const selectClass = 'w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-950'
const colors = ['#2563eb', '#0d9488', '#d97706']
function Panel({ title, subtitle, children }: { title: string; subtitle?: string; children: ReactNode }) {
  return <section className={panel}><h3 className="text-lg font-semibold tracking-tight">{title}</h3>{subtitle && <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{subtitle}</p>}<div className="mt-5 space-y-4">{children}</div></section>
}
function Metric({ label, value, detail }: { label: string; value: string; detail?: string }) {
  return <div className="min-w-0 rounded-xl bg-slate-50 p-3 dark:bg-slate-800"><p className="text-xs text-slate-500 dark:text-slate-400">{label}</p><p className="mt-1 break-words text-xl font-semibold tabular-nums sm:text-2xl">{value}</p>{detail && <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">{detail}</p>}</div>
}
function Slider({ label, value, min, max, step = 1, unit = '', onChange }: { label: string; value: number; min: number; max: number; step?: number; unit?: string; onChange: (v: number) => void }) {
  return <label className="block"><span className="mb-2 flex justify-between gap-3 text-sm"><span>{label}</span><strong className="tabular-nums">{value}{unit ? ' ' + unit : ''}</strong></span><input type="range" className="w-full cursor-pointer accent-teal-600" value={value} min={min} max={max} step={step} onChange={e => onChange(Number(e.target.value))}/><span className="flex justify-between text-xs text-slate-500"><span>{min}</span><span>{max}</span></span></label>
}
function Note({ children }: { children: ReactNode }) {
  return <div className="rounded-xl border border-teal-200 bg-teal-50 p-3 text-sm leading-relaxed text-teal-950 dark:border-teal-900 dark:bg-teal-950/40 dark:text-teal-100">{children}</div>
}
function Warning({ children }: { children: ReactNode }) {
  return <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm leading-relaxed text-amber-900 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-100">{children}</div>
}
function PNote({ p }: { p: number }) {
  return <Note>{!Number.isFinite(p) ? 'Statistik tidak dapat dihitung pada konfigurasi ini.' : p < .05 ? 'Pada α = 0,05, data memberikan bukti terhadap hipotesis nol untuk uji ini, jika asumsi terpenuhi.' : 'Pada α = 0,05, bukti belum cukup untuk menolak hipotesis nol. Ini bukan bukti bahwa hubungan atau perbedaan tidak ada.'} Nilai-p tidak menunjukkan besar efek atau kausalitas.</Note>
}
function Guide() {
  const [pair, setPair] = useState('nn')
  const [groups, setGroups] = useState('2')
  const [paired, setPaired] = useState(false)
  const info = pair === 'nn' ? { chart: 'Scatterplot', method: 'Pearson / Spearman', reason: 'Pearson mengukur hubungan linear; Spearman mengukur pola monoton berdasarkan peringkat. Periksa pencilan dan bentuk hubungan.' }
    : pair === 'cc' ? { chart: 'Tabel silang / diagram batang', method: paired ? 'McNemar (dua kategori berpasangan)' : 'Chi-square / Fisher exact', reason: paired ? 'Gunakan metode khusus untuk pengamatan berpasangan; McNemar berlaku untuk outcome biner berpasangan.' : 'Chi-square memeriksa asosiasi kategori. Fisher exact cocok untuk tabel 2×2 dengan frekuensi harapan kecil.' }
    : { chart: 'Dot plot / boxplot per kelompok', method: paired ? groups === '2' ? 'Paired t-test / Wilcoxon signed-rank' : 'Repeated-measures ANOVA / Friedman' : groups === '2' ? 'Welch t-test / Mann–Whitney' : 'One-way ANOVA / Kruskal–Wallis', reason: paired ? 'Pengukuran berasal dari subjek yang sama atau pasangan yang cocok; gunakan metode yang memperhitungkan ketergantungan.' : 'Jika tujuan membandingkan mean, pilih uji parametrik sesuai asumsi. Metode berbasis peringkat menguji pola distribusi, bukan selalu median.' }
  return <Panel title="Pilih uji berdasarkan pertanyaan" subtitle="Identifikasi jenis data dan desain sebelum menjalankan analisis.">
    <div className="grid gap-4 sm:grid-cols-2">
      <label className="space-y-1 text-sm"><span>Pasangan variabel</span><select className={selectClass} value={pair} onChange={e => setPair(e.target.value)}><option value="nn">Numerik × numerik</option><option value="cc">Kategorik × kategorik</option><option value="cn">Kategorik × numerik</option></select></label>
      {pair === 'cn' && <label className="space-y-1 text-sm"><span>Jumlah kelompok / kondisi</span><select className={selectClass} value={groups} onChange={e => setGroups(e.target.value)}><option value="2">2 kelompok</option><option value="3">3 kelompok atau lebih</option></select></label>}
    </div>
    {pair !== 'nn' && <label className="flex items-center gap-2 text-sm"><input type="checkbox" className="accent-teal-600" checked={paired} onChange={e => setPaired(e.target.checked)}/> Pengukuran berpasangan atau berulang</label>}
    <div className="grid gap-3 sm:grid-cols-2"><Metric label="Visualisasi" value={info.chart}/><Metric label="Metode awal" value={info.method}/></div>
    <Note>{info.reason}</Note>
    {pair === 'nn' && <Warning>Jika ingin membandingkan dua pengukuran numerik berpasangan (bukan mengukur korelasi), pertimbangkan paired t-test atau Wilcoxon signed-rank. Data berulang atau berklaster memerlukan metode khusus.</Warning>}
  </Panel>
}
function Correlation() {
  const [pattern, setPattern] = useState('negative')
  const [noise, setNoise] = useState(35)
  const [n, setN] = useState(30)
  const [line, setLine] = useState(true)
  const points = Array.from({ length: n }, (_, i) => {
    const x = i * 8 / (n - 1)
    const center = pattern === 'positive' ? 90 + 20*x : pattern === 'negative' ? 260 - 20*x : pattern === 'curve' ? 85 + 9*(x-4)**2 : 170
    return { x, y: center + noise * (.68*Math.sin(i*7.23) + .32*Math.cos(i*3.11)) }
  })
  const s = pearson(points)
  const X = (x: number) => 57 + x / 8 * 398
  const Y = (y: number) => 245 - y / 360 * 218
  return <Panel title="Korelasi Pearson" subtitle="Ubah pola hubungan dan variasi untuk memahami apa yang diukur oleh r.">
    <div className="grid gap-4 lg:grid-cols-[1fr_1.5fr]">
      <div className="space-y-4">
        <label className="block space-y-1 text-sm"><span>Pola simulasi</span><select className={selectClass} value={pattern} onChange={e=>setPattern(e.target.value)}><option value="negative">Negatif</option><option value="positive">Positif</option><option value="none">Tanpa tren linear</option><option value="curve">Kurva U (nonlinear)</option></select></label>
        <Slider label="Variasi tambahan" value={noise} min={0} max={75} step={5} onChange={setNoise}/>
        <Slider label="Jumlah peserta" value={n} min={10} max={80} step={5} onChange={setN}/>
        <label className="flex gap-2 text-sm"><input type="checkbox" checked={line} onChange={e=>setLine(e.target.checked)} className="accent-teal-600"/> Tampilkan garis regresi OLS</label>
        <button type="button" className={btn} onClick={()=>{setPattern('negative');setNoise(35);setN(30);setLine(true)}}>Reset</button>
      </div>
      <svg role="img" aria-label="Scatterplot durasi caregiving dan aktivitas fisik" viewBox="0 0 480 288" className="w-full rounded-xl bg-slate-50 dark:bg-slate-800">
        {[0,60,120,180,240,300,360].map(v=><g key={v}><line x1="57" x2="455" y1={Y(v)} y2={Y(v)} stroke="currentColor" opacity=".1"/><text x="48" y={Y(v)+4} textAnchor="end" fontSize="11" fill="currentColor">{v}</text></g>)}
        {[0,2,4,6,8].map(v=><text key={v} x={X(v)} y="261" fontSize="11" textAnchor="middle" fill="currentColor">{v}</text>)}
        <path d="M57 27 V245 H455" fill="none" stroke="currentColor" opacity=".4"/>
        {points.map((p,i)=><circle key={i} cx={X(p.x)} cy={Y(p.y)} r="4.3" fill={colors[1]} opacity=".78"/>)}
        {line && <line x1={X(0)} x2={X(8)} y1={Y(s.intercept)} y2={Y(s.intercept+8*s.slope)} stroke={colors[2]} strokeWidth="2.5" strokeDasharray="6 4"/>}
        <text x="255" y="280" fontSize="11" textAnchor="middle" fill="currentColor">Caregiving (jam/hari)</text>
        <text transform="translate(15 136) rotate(-90)" fontSize="11" textAnchor="middle" fill="currentColor">Aktivitas fisik (menit/minggu)</text>
      </svg>
    </div>
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4"><Metric label="Pearson r" value={fmt(s.r,3)}/><Metric label="P-value (dua sisi)" value={pfmt(s.p)}/><Metric label="95% CI r (Fisher z)" value={fmt(s.lo)+' – '+fmt(s.hi)}/><Metric label="Slope OLS" value={fmt(s.slope)} detail="menit/minggu per jam/hari"/></div>
    <Note>{!Number.isFinite(s.r) ? 'Korelasi tidak terdefinisi ketika salah satu variabel konstan.' : pattern === 'curve' ? 'Pola kurva dapat kuat meskipun r mendekati nol. Pearson hanya mengukur hubungan linear.' : Math.abs(s.r) < .1 ? 'Tidak tampak korelasi linear yang kuat.' : 'Arah korelasi ' + (s.r > 0 ? 'positif' : 'negatif') + '. Semakin dekat |r| ke 1, semakin kuat pola linear.'} Korelasi bukan persentase perubahan outcome.</Note>
    <p className="text-xs text-slate-500 dark:text-slate-400">P-value dan CI Fisher z adalah hasil matematis untuk ilustrasi dengan asumsi observasi independen dan model yang sesuai. Data dibuat secara deterministik, bukan sampel acak penelitian.</p>
  </Panel>
}
const offsetsA = [-40,-32,-25,-18,-12,-7,-3,3,7,12,18,25,32,40]
const offsetsB = [-42,-31,-24,-19,-10,-8,-2,2,8,10,19,24,31,42]
function GroupPlot({ groups, labels }: { groups: number[][]; labels: string[] }) {
  const all = groups.flat(), min = Math.min(0, ...all), max = Math.max(300, ...all) + 10
  const Y = (v:number) => 245-(v-min)/(max-min)*218
  const X = (i:number) => 60+(i+.5)*390/groups.length
  return <svg role="img" aria-label="Dot plot aktivitas fisik berdasarkan kelompok, garis horizontal menunjukkan rata-rata" viewBox="0 0 480 278" className="w-full rounded-xl bg-slate-50 dark:bg-slate-800">
    {Array.from({length:6},(_,i)=>min+(max-min)*i/5).map((v,i)=><g key={i}><line x1="55" x2="455" y1={Y(v)} y2={Y(v)} stroke="currentColor" opacity=".1"/><text x="48" y={Y(v)+4} textAnchor="end" fontSize="10" fill="currentColor">{Math.round(v)}</text></g>)}
    {groups.map((g,i)=><g key={i}>{g.map((v,j)=><circle key={j} cx={X(i)+((j*13)%9-4)*5} cy={Y(v)} r="4" opacity=".76" fill={colors[i]}/>)}<line x1={X(i)-34} x2={X(i)+34} y1={Y(mean(g))} y2={Y(mean(g))} stroke="currentColor" strokeWidth="2.5"/><text x={X(i)} y="263" fontSize="11" textAnchor="middle" fill="currentColor">{labels[i]}</text></g>)}
    <text transform="translate(13 136) rotate(-90)" fontSize="10" textAnchor="middle" fill="currentColor">Aktivitas fisik (menit/minggu)</text>
  </svg>
}
function Interval({ value, lo, hi }: { value: number; lo: number; hi: number }) {
  const min = Math.min(-10, lo, value), max = Math.max(10, hi, value)
  const pad = (max-min)*.12
  const X = (v:number)=> 30+(v-min+pad)/(max-min+2*pad)*400
  return <svg role="img" aria-label={'Selisih '+fmt(value)+' dengan interval '+fmt(lo)+' hingga '+fmt(hi)} viewBox="0 0 460 106" className="w-full rounded-xl bg-slate-50 dark:bg-slate-800">
    <line x1={X(0)} x2={X(0)} y1="8" y2="80" stroke="currentColor" opacity=".6" strokeDasharray="4 4"/>
    <line x1={X(lo)} x2={X(hi)} y1="45" y2="45" stroke={colors[1]} strokeWidth="4"/>
    {[lo,hi].map((v,i)=><line key={i} x1={X(v)} x2={X(v)} y1="37" y2="53" stroke={colors[1]} strokeWidth="2"/>)}
    <circle cx={X(value)} cy="45" r="7" fill={colors[1]}/>
    <text x={X(lo)} y="27" textAnchor="middle" fontSize="11" fill="currentColor">{fmt(lo,1)}</text>
    <text x={X(hi)} y="27" textAnchor="middle" fontSize="11" fill="currentColor">{fmt(hi,1)}</text>
    <text x={X(0)} y="93" textAnchor="middle" fontSize="11" fill="currentColor">0 (tidak berbeda)</text>
  </svg>
}
function TTest() {
  const [difference,setDifference]=useState(-40)
  const [spread,setSpread]=useState(1)
  const low=offsetsA.map(x=>180+x), high=offsetsB.map(x=>180+difference+x*spread)
  const s=welch(low,high)
  return <Panel title="Welch independent t-test" subtitle="Bandingkan rata-rata dua kelompok independen tanpa mengasumsikan varians sama.">
    <div className="grid gap-4 lg:grid-cols-[1fr_1.5fr]"><div className="space-y-4">
      <Slider label="Selisih mean tinggi − rendah" value={difference} min={-90} max={70} step={5} unit="menit" onChange={setDifference}/>
      <Slider label="Faktor variasi kelompok tinggi" value={spread} min={.5} max={2} step={.1} onChange={setSpread}/>
      <div className="grid grid-cols-2 gap-2"><Metric label="Caregiving rendah" value={fmt(mean(low),1)} detail={'n = 14 · SD '+fmt(Math.sqrt(variance(low)),1)}/><Metric label="Caregiving tinggi" value={fmt(mean(high),1)} detail={'n = 14 · SD '+fmt(Math.sqrt(variance(high)),1)}/></div>
      <button type="button" className={btn} onClick={()=>{setDifference(-40);setSpread(1)}}>Reset</button>
    </div><GroupPlot groups={[low,high]} labels={['Rendah','Tinggi']}/></div>
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4"><Metric label="Mean difference (menit)" value={fmt(s.diff,1)}/><Metric label="Welch t" value={fmt(s.t,3)} detail={'df = '+fmt(s.df,2)}/><Metric label="P-value (dua sisi)" value={pfmt(s.p)}/><Metric label="95% CI selisih" value={fmt(s.lo,1)+' – '+fmt(s.hi,1)}/></div>
    <Interval value={s.diff} lo={s.lo} hi={s.hi}/>
    <Note>{s.diff===0?'Kedua kelompok memiliki rata-rata yang sama.':'Kelompok tinggi memiliki rata-rata '+fmt(Math.abs(s.diff),1)+' menit/minggu '+(s.diff<0?'lebih rendah':'lebih tinggi')+' dibanding kelompok rendah.'} Garis horizontal pada dot plot adalah mean. CI memperlihatkan ketidakpastian selisih.</Note><PNote p={s.p}/>
    <details className="text-sm"><summary className="cursor-pointer font-medium">Lihat nilai data simulasi (menit/minggu)</summary><p className="mt-2 break-words">Rendah: {low.map(v=>fmt(v,1)).join(', ')}</p><p className="mt-1 break-words">Tinggi: {high.map(v=>fmt(v,1)).join(', ')}</p></details>
  </Panel>
}
function ChiSquare() {
  const [high,setHigh]=useState(30)
  const [low,setLow]=useState(10)
  const s=contingency(high,low)
  return <Panel title="Chi-square dan Fisher exact" subtitle="Uji asosiasi antara kategori durasi caregiving dan kebiasaan makan.">
    <div className="grid gap-4 lg:grid-cols-2"><div className="space-y-4">
      <Slider label="Pola makan kurang baik — tinggi" value={high} min={0} max={50} unit="peserta" onChange={setHigh}/>
      <Slider label="Pola makan kurang baik — rendah" value={low} min={0} max={50} unit="peserta" onChange={setLow}/>
      {[{label:'Caregiving tinggi',n:high},{label:'Caregiving rendah',n:low}].map(g=><div key={g.label}><div className="mb-1 flex justify-between text-sm"><span>{g.label}</span><strong>{g.n*2}%</strong></div><div className="flex h-8 overflow-hidden rounded-lg bg-slate-200"><div className="flex items-center justify-center bg-amber-500 text-xs font-medium text-slate-950" style={{width:g.n*2+'%'}}>{g.n>=8?g.n*2+'%':''}</div><div className="flex flex-1 items-center justify-center bg-teal-700 text-xs font-medium text-white">{50-g.n>=8?(50-g.n)*2+'%':''}</div></div></div>)}
      <div className="flex flex-wrap gap-3 text-xs"><span><span className="mr-1 inline-block h-3 w-3 rounded bg-amber-500"/> Kurang baik</span><span><span className="mr-1 inline-block h-3 w-3 rounded bg-teal-700"/> Baik</span></div>
      <button type="button" className={btn} onClick={()=>{setHigh(30);setLow(10)}}>Reset</button>
    </div><div className="overflow-x-auto">
      <table className="w-full text-left text-sm"><caption className="mb-2 text-left text-xs text-slate-500">Frekuensi aktual (harapan)</caption><thead className="bg-slate-100 dark:bg-slate-800"><tr>{['Kelompok','Kurang baik','Baik','Total'].map(h=><th key={h} scope="col" className="p-2">{h}</th>)}</tr></thead><tbody>{s.rows.map((row,i)=><tr key={i} className="border-b border-slate-200 dark:border-slate-700"><th scope="row" className="p-2">{i===0?'Tinggi':'Rendah'}</th>{row.map((v,j)=><td key={j} className="p-2 tabular-nums">{v} <span className="text-xs text-slate-500">({fmt(s.expected[j],1)})</span></td>)}<td className="p-2">50</td></tr>)}<tr className="font-semibold"><th scope="row" className="p-2">Total</th><td className="p-2">{high+low}</td><td className="p-2">{100-high-low}</td><td className="p-2">100</td></tr></tbody></table>
      <p className="mt-3 text-xs text-slate-500">Persentase memakai denominator 50 peserta per kelompok. Tidak ada missing pada simulasi.</p>
    </div></div>
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4"><Metric label="Pearson χ² (df = 1)" value={fmt(s.chi,3)}/><Metric label="P-value χ²" value={pfmt(s.p)}/><Metric label="Fisher exact (dua sisi)" value={pfmt(s.fisher)}/><Metric label="Prevalence ratio" value={fmt(s.pr)} detail="Tinggi / rendah"/></div>
    {!Number.isFinite(s.chi)?<Warning>Satu kategori tidak memiliki observasi; tidak ada variasi outcome untuk memeriksa asosiasi. Chi-square tidak terdefinisi.</Warning>:s.small?<Warning>Ada frekuensi harapan di bawah 5. Pendekatan Chi-square kurang sesuai; baca Fisher exact (dua sisi) sebagai alternatif.</Warning>:<PNote p={s.p}/>}
    <Note>Selisih prevalensi tinggi − rendah = {fmt(s.diff,1)} poin persentase. {Number.isFinite(s.pr)?'PR = '+fmt(s.pr)+' (perbandingan prevalensi pola makan kurang baik).':'PR tidak terdefinisi karena prevalensi referensi adalah nol.'} Ini adalah asosiasi kasar, belum disesuaikan terhadap perancu.</Note>
    <p className="text-xs text-slate-500">Chi-square tanpa koreksi kontinuitas; Fisher dua sisi menggunakan penjumlahan probabilitas tabel yang tidak melebihi probabilitas tabel teramati.</p>
  </Panel>
}
function Anova() {
  const [gap,setGap]=useState(35)
  const [spread,setSpread]=useState(1)
  const groups=[offsetsA.map(x=>190+x*spread),offsetsB.map(x=>190-gap+x*spread),offsetsA.map(x=>190-2*gap-x*spread)]
  const s=anova(groups)
  return <Panel title="One-way ANOVA" subtitle="Bandingkan mean tiga kelompok independen: caregiving rendah, sedang, dan tinggi.">
    <div className="grid gap-4 lg:grid-cols-[1fr_1.5fr]"><div className="space-y-4"><Slider label="Jarak mean antar kelompok" value={gap} min={0} max={60} step={5} unit="menit" onChange={setGap}/><Slider label="Faktor variasi dalam kelompok" value={spread} min={.5} max={1.5} step={.1} onChange={setSpread}/><div className="grid grid-cols-3 gap-2">{groups.map((g,i)=><Metric key={i} label={['Rendah','Sedang','Tinggi'][i]} value={fmt(mean(g),0)} detail={'n = '+g.length}/>)}</div><button type="button" className={btn} onClick={()=>{setGap(35);setSpread(1)}}>Reset</button></div><GroupPlot groups={groups} labels={['Rendah','Sedang','Tinggi']}/></div>
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4"><Metric label="F statistic" value={fmt(s.f,3)}/><Metric label="P-value" value={pfmt(s.p)}/><Metric label="Derajat bebas" value={s.df1+', '+s.df2}/><Metric label="Eta squared (η²)" value={fmt(s.eta,3)} detail={fmt(s.eta*100,1)+'% variasi sampel'}/></div>
    <div className="space-y-2 text-sm"><p className="font-medium">Variasi total pada sampel</p><div className="flex h-5 overflow-hidden rounded-full" aria-label="Proporsi variasi antar dan dalam kelompok"><div className="bg-teal-600" style={{width:s.eta*100+'%'}}/><div className="flex-1 bg-slate-300"/></div><div className="flex flex-wrap justify-between gap-2 text-xs"><span>Antar kelompok: {fmt(s.eta*100,1)}%</span><span>Dalam kelompok: {fmt((1-s.eta)*100,1)}%</span></div></div>
    <PNote p={s.p}/><Note>ANOVA menguji apakah semua mean populasi sama. Hasil signifikan berarti setidaknya satu mean berbeda; bukan berarti seluruh pasangan berbeda. Gunakan perbandingan post-hoc yang sesuai jika diperlukan. ANOVA klasik mengasumsikan independensi, varians yang sama, dan error yang sesuai untuk inferensi.</Note>
  </Panel>
}
const questions = [
  {q:'Durasi caregiving dan aktivitas fisik keduanya numerik dengan hubungan linear. Metode awal?',opts:['Chi-square','Korelasi Pearson','ANOVA'],a:1,why:'Pearson mengukur arah dan kekuatan hubungan linear dua variabel numerik.'},
  {q:'Pearson r mendekati nol pada scatterplot berbentuk U. Apa artinya?',opts:['Tidak mungkin ada hubungan','Salah satu variabel pasti salah','Hubungan linear lemah, tetapi pola nonlinear mungkin kuat'],a:2,why:'Korelasi Pearson tidak menangkap seluruh bentuk hubungan nonlinear.'},
  {q:'Ingin membandingkan mean aktivitas fisik dua kelompok independen dengan varians berbeda.',opts:['Welch t-test','Paired t-test','Chi-square'],a:0,why:'Welch tidak mengasumsikan varians kedua kelompok sama.'},
  {q:'Tabel 2×2 memiliki beberapa frekuensi harapan kecil. Metode alternatif?',opts:['Pearson correlation','Fisher exact','One-way ANOVA'],a:1,why:'Fisher exact dapat digunakan untuk asosiasi pada tabel 2×2 ketika pendekatan Chi-square kurang sesuai.'},
  {q:'ANOVA menghasilkan p = 0,01. Apa kesimpulan berdasarkan asumsi model?',opts:['Semua mean berbeda','Semua kelompok sama','Setidaknya satu mean berbeda; belum diketahui pasangan mana'],a:2,why:'ANOVA adalah uji keseluruhan, bukan uji semua pasangan sekaligus.'},
  {q:'PR = 3 pada studi potong lintang. Apa interpretasinya?',opts:['Prevalensi kelompok paparan tiga kali referensi','Paparan pasti menyebabkan penyakit','Risiko kejadian baru selalu tiga kali lipat'],a:0,why:'Prevalence ratio membandingkan prevalensi, bukan risiko insiden atau bukti kausal.'},
  {q:'Mean difference = −20, 95% CI −45 hingga 5. Apa kesimpulan?',opts:['Tidak ada perbedaan sama sekali','Estimasi negatif, tetapi interval mencakup nol','Efek pasti negatif'],a:1,why:'CI mencakup nol dan masih kompatibel dengan berbagai besar serta arah perbedaan.'},
]
function Quiz() {
  const quizId=useId()
  const [answers,setAnswers]=useState<Record<number,number>>({})
  const [checked,setChecked]=useState(false)
  const score=questions.filter((q,i)=>answers[i]===q.a).length
  return <Panel title="Uji pemahaman" subtitle={Object.keys(answers).length+' / '+questions.length+' soal dijawab'}>
    <div className="h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700"><div className="h-full bg-teal-600 transition-all" style={{width:Object.keys(answers).length/questions.length*100+'%'}}/></div>
    {questions.map((q,i)=><fieldset key={i} className="space-y-2 border-b border-slate-200 pb-4 dark:border-slate-700"><legend className="mb-2 font-medium">{i+1}. {q.q}</legend>{q.opts.map((o,j)=><label key={j} className={'flex cursor-pointer gap-2 rounded-lg border p-3 text-sm '+(checked&&j===q.a?'border-teal-500 bg-teal-50 dark:bg-teal-950/50':answers[i]===j?'border-teal-500':'border-slate-200 dark:border-slate-700')}><input type="radio" className="mt-1 accent-teal-600" name={quizId+'-question-'+i} checked={answers[i]===j} onChange={()=>{setAnswers(a=>({...a,[i]:j}));setChecked(false)}}/><span>{o}</span></label>)}{checked&&<p className="text-sm leading-relaxed"><strong>{answers[i]===q.a?'Benar. ':'Belum tepat. '}</strong>{q.why}</p>}</fieldset>)}
    <div className="flex flex-wrap items-center gap-3">{checked?<><strong role="status">Skor: {score}/{questions.length}</strong><button type="button" className={btn} onClick={()=>{setAnswers({});setChecked(false)}}>Ulangi</button></>:<button type="button" disabled={Object.keys(answers).length!==questions.length} className="rounded-xl bg-teal-700 px-5 py-3 text-sm font-semibold text-white hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-40" onClick={()=>setChecked(true)}>Periksa jawaban</button>}</div>
  </Panel>
}

export default function BivariateAnalysisVisualization() {
  const [tab,setTab]=useState<Tab>('guide')
  return <section className="my-8 w-full min-w-0 space-y-4 text-slate-900 dark:text-slate-100" aria-label="Visualisasi interaktif analisis bivariat">
    <header className="rounded-2xl bg-slate-900 p-5 text-white sm:p-7">
      <p className="text-xs font-semibold uppercase tracking-widest text-teal-300">Research Academy · Statistik</p>
      <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">Laboratorium Analisis Bivariat</h2>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300">Eksplorasi hubungan dua variabel menggunakan contoh caregiving, aktivitas fisik, dan kebiasaan makan. Ubah input dan amati perubahan estimasi, grafik, serta ketidakpastian.</p>
    </header>
    <nav aria-label="Pilih simulasi" className="flex flex-wrap gap-2">
      {tabs.map(t=><button type="button" key={t.id} aria-pressed={tab===t.id} onClick={()=>setTab(t.id)} className={'rounded-xl px-3 py-2 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal-600 '+(tab===t.id?'bg-teal-700 text-white':'border border-slate-200 bg-white hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:hover:bg-slate-800')}>{t.label}</button>)}
    </nav>
    {/* Hidden, bukan unmount: state tiap simulasi tetap terjaga ketika pindah tab. */}
    <div hidden={tab!=='guide'}><Guide/></div>
    <div hidden={tab!=='correlation'}><Correlation/></div>
    <div hidden={tab!=='ttest'}><TTest/></div>
    <div hidden={tab!=='chi'}><ChiSquare/></div>
    <div hidden={tab!=='anova'}><Anova/></div>
    <div hidden={tab!=='quiz'}><Quiz/></div>
    <footer className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">Seluruh data merupakan simulasi pembelajaran, bukan hasil penelitian nyata. Perhitungan mengilustrasikan metode statistik untuk data independen; validitas inferensi pada penelitian sebenarnya bergantung pada desain, kualitas data, dan asumsi model.</footer>
  </section>
}
