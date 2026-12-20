import { useState, type ReactNode } from 'react'

/**
 * Research Academy — Analisis Deskriptif
 * React + TypeScript + Tailwind CSS. Tidak memerlukan backend atau chart library.
 * Semua angka dan peserta adalah data simulasi untuk pembelajaran.
 */

type Tab = 'center' | 'spread' | 'distribution' | 'boxplot' | 'denominator' | 'table' | 'quiz'
type Shape = 'symmetric' | 'right' | 'left' | 'bimodal'
const tabs: { id: Tab; label: string }[] = [
  { id: 'center', label: 'Mean, median, modus' },
  { id: 'spread', label: 'Penyebaran' },
  { id: 'distribution', label: 'Distribusi' },
  { id: 'boxplot', label: 'Boxplot' },
  { id: 'denominator', label: 'Frekuensi & persentase' },
  { id: 'table', label: 'Table 1 & panduan' },
  { id: 'quiz', label: 'Latihan' },
]
const fmt = (x: number, digits = 1) => Number.isFinite(x) ? x.toLocaleString('id-ID', { minimumFractionDigits: digits, maximumFractionDigits: digits }) : '—'
const mean = (xs: number[]) => xs.length ? xs.reduce((a,b)=>a+b,0)/xs.length : NaN
const sd = (xs: number[]) => xs.length > 1 ? Math.sqrt(xs.reduce((s,x)=>s+(x-mean(xs))**2,0)/(xs.length-1)) : NaN
const quantile = (xs: number[], p: number) => {
  const a = [...xs].sort((x,y)=>x-y)
  if (!a.length) return NaN
  const i = (a.length-1)*p, lo = Math.floor(i), hi = Math.ceil(i)
  return a[lo] + (i-lo)*(a[hi]-a[lo])
}
const median = (xs: number[]) => quantile(xs,.5)
const pct = (n: number, d: number) => d > 0 ? n/d*100 : NaN
const mode = (xs: number[]) => {
  const counts = new Map<number,number>()
  xs.forEach(x=>counts.set(x,(counts.get(x)??0)+1))
  const max = Math.max(0,...counts.values())
  return max > 1 ? [...counts.entries()].filter(([,n])=>n===max).map(([x])=>x).sort((a,b)=>a-b) : []
}
function summary(xs: number[]) {
  const q1=quantile(xs,.25), q3=quantile(xs,.75), iqr=q3-q1
  const lower=q1-1.5*iqr, upper=q3+1.5*iqr
  const inliers=xs.filter(x=>x>=lower&&x<=upper)
  return { n:xs.length, mean:mean(xs), median:median(xs), sd:sd(xs), q1,q3,iqr,
    min:Math.min(...xs), max:Math.max(...xs), lower,upper,
    whiskerLow:Math.min(...inliers),whiskerHigh:Math.max(...inliers),
    outliers:xs.filter(x=>x<lower||x>upper) }
}
function rng(seed: number) {
  let state=seed>>>0
  return () => { state=(Math.imul(1664525,state)+1013904223)>>>0;return (state+.5)/4294967296 }
}
function distribution(shape: Shape, n: number) {
  const r=rng(712)
  return Array.from({length:n},()=>{
    const z=Math.sqrt(-2*Math.log(r()))*Math.cos(2*Math.PI*r())
    if(shape==='right') return Math.round(20-18*Math.log(r()))
    if(shape==='left') return Math.round(80+18*Math.log(r()))
    if(shape==='bimodal') return Math.round((r()<.5?29:71)+7*z)
    return Math.round(50+12*z)
  })
}
function histogram(xs: number[], count: number) {
  const min=Math.floor(Math.min(...xs)), max=Math.ceil(Math.max(...xs))+1
  const width=Math.max(1,(max-min)/count)
  const bins=Array.from({length:count},(_,i)=>({start:min+i*width,end:min+(i+1)*width,n:0}))
  xs.forEach(x=>bins[Math.min(count-1,Math.max(0,Math.floor((x-min)/width)))].n++)
  return {bins,min,max:min+count*width}
}
type Participant = { group: 'A' | 'B'; age: number; bmi: number | null; care: number; diet: 'Baik' | 'Lainnya' | null }
function participants(): Participant[] {
  const r=rng(20126)
  return Array.from({length:200},(_,i)=>{
    const group=i<100?'A':'B'
    return { group, age:Math.round(60+r()*25), bmi:i%13===0?null:Math.round((18+r()*13)*10)/10,
      care:Math.round((group==='A'?1:4)-1.2*Math.log(r())),
      diet:i%17===0?null:r()<.55?'Baik':'Lainnya' }
  })
}

const card='rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6 dark:border-slate-700 dark:bg-slate-900'
const button='rounded-xl border border-slate-200 px-3 py-2 text-sm font-medium transition hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal-600 dark:border-slate-700 dark:hover:bg-slate-800'
const teal='#0d9488', orange='#d97706', violet='#7c3aed'
function Panel({title,subtitle,children}:{title:string;subtitle?:string;children:ReactNode}) {
  return <section className={card}><h3 className="text-lg font-semibold tracking-tight">{title}</h3>{subtitle&&<p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{subtitle}</p>}<div className="mt-5 space-y-4">{children}</div></section>
}
function Metric({label,value,detail}:{label:string;value:string;detail?:string}) {
  return <div className="min-w-0 rounded-xl bg-slate-50 p-3 dark:bg-slate-800"><p className="text-xs text-slate-500 dark:text-slate-400">{label}</p><p className="mt-1 break-words text-xl font-semibold tabular-nums sm:text-2xl">{value}</p>{detail&&<p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">{detail}</p>}</div>
}
function Note({children,warning=false}:{children:ReactNode;warning?:boolean}) {
  return <div className={'rounded-xl border p-3 text-sm leading-relaxed '+(warning?'border-amber-200 bg-amber-50 text-amber-950 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-100':'border-teal-200 bg-teal-50 text-teal-950 dark:border-teal-900 dark:bg-teal-950/40 dark:text-teal-100')}>{children}</div>
}
function Slider({label,value,min,max,step=1,onChange}:{label:string;value:number;min:number;max:number;step?:number;onChange:(v:number)=>void}) {
  return <label className="block"><span className="mb-2 flex items-center justify-between gap-3 text-sm"><span>{label}</span><strong className="tabular-nums">{value}</strong></span><input type="range" className="w-full cursor-pointer accent-teal-600" value={value} min={min} max={max} step={step} onChange={e=>onChange(Number(e.target.value))}/><span className="flex justify-between text-xs text-slate-500"><span>{min}</span><span>{max}</span></span></label>
}
function Choice({selected,children,onClick}:{selected:boolean;children:ReactNode;onClick:()=>void}) {
  return <button type="button" aria-pressed={selected} onClick={onClick} className={button+(selected?' !border-teal-600 !bg-teal-50 !text-teal-800 dark:!bg-teal-950 dark:!text-teal-200':'')}>{children}</button>
}
function Legend({color,children}:{color:string;children:ReactNode}) {
  return <span className="inline-flex items-center gap-2 text-xs"><span className="h-3 w-3 rounded-sm" style={{background:color}}/>{children}</span>
}
const axis=(n:number,min:number,max:number)=>48+(n-min)/(max-min||1)*504
function DotPlot({values,domain,showCenter=true,label='Distribusi titik'}:{values:number[];domain:[number,number];showCenter?:boolean;label?:string}) {
  const [lo,hi]=domain, stacks=new Map<number,number>()
  const dots=[...values].sort((a,b)=>a-b).map(v=>{const k=stacks.get(v)??0;stacks.set(v,k+1);return {v,k}})
  return <div>
    <svg viewBox="0 0 600 145" role="img" aria-label={label+'; nilai '+values.join(', ')} className="w-full text-slate-500">
      {Array.from({length:6},(_,i)=>{const v=lo+(hi-lo)*i/5,x=axis(v,lo,hi);return <g key={i}><line x1={x} x2={x} y1="20" y2="106" stroke="currentColor" opacity=".13"/><text x={x} y="124" fill="currentColor" textAnchor="middle" fontSize="12">{fmt(v,0)}</text></g>})}
      <line x1="48" x2="552" y1="106" y2="106" stroke="currentColor"/>
      {showCenter&&<><line x1={axis(mean(values),lo,hi)} x2={axis(mean(values),lo,hi)} y1="13" y2="106" stroke={orange} strokeWidth="2.5" strokeDasharray="5 4"/><line x1={axis(median(values),lo,hi)} x2={axis(median(values),lo,hi)} y1="13" y2="106" stroke={violet} strokeWidth="2.5"/></>}
      {dots.map(({v,k},i)=><circle key={i} cx={axis(v,lo,hi)} cy={92-k*19} r="7" fill={teal} stroke="#fff" strokeWidth="1.5"><title>Nilai {v}</title></circle>)}
    </svg>
    {showCenter&&<div className="flex flex-wrap gap-4"><Legend color={teal}>Observasi</Legend><Legend color={orange}>Mean (garis putus-putus)</Legend><Legend color={violet}>Median (garis utuh)</Legend></div>}
  </div>
}
function CenterLab() {
  const [extreme,setExtreme]=useState(40)
  const values=[10,20,20,30,extreme], modes=mode(values)
  return <Panel title="Apa yang terjadi jika satu nilai sangat besar?" subtitle="Geser nilai kelima untuk melihat bagaimana rata-rata dan nilai tengah berubah.">
    <Slider label="Nilai observasi ke-5" value={extreme} min={0} max={150} step={10} onChange={setExtreme}/>
    <div className="flex flex-wrap items-center gap-2">{values.map((v,i)=><span key={i} className={'rounded-lg px-3 py-2 font-mono text-sm '+(i===4?'bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-200':'bg-slate-100 dark:bg-slate-800')}>{v}</span>)}<button type="button" className={button} onClick={()=>setExtreme(40)}>Reset</button></div>
    <DotPlot values={values} domain={[0,150]}/>
    <div className="grid grid-cols-3 gap-2"><Metric label="Mean" value={fmt(mean(values))} detail="Jumlah ÷ 5"/><Metric label="Median" value={fmt(median(values))} detail="Nilai tengah"/><Metric label="Modus" value={modes.length?modes.join(', '):'Tidak ada'} detail="Paling sering muncul"/></div>
    <div className="rounded-xl bg-slate-50 p-3 text-sm dark:bg-slate-800"><p>Mean = ({values.join(' + ')}) / 5 = <strong>{fmt(mean(values))}</strong></p><p className="mt-1">Urutan data: {[...values].sort((a,b)=>a-b).join(', ')}. Nilai ke-3 = <strong>{fmt(median(values),0)}</strong>.</p></div>
    <Note>Mean melibatkan semua nilai dan mudah tertarik nilai ekstrem. Median ditentukan oleh posisi tengah, sehingga biasanya lebih tahan terhadap nilai ekstrem. Modus berguna untuk mengetahui nilai atau kategori paling sering.</Note>
  </Panel>
}
function SpreadLab() {
  const [spread,setSpread]=useState(20)
  const a=[48,49,50,51,52], b=[50-2*spread,50-spread,50,50+spread,50+2*spread]
  return <Panel title="Mean sama, penyebaran berbeda" subtitle="Dua kelompok dapat memiliki rata-rata 50, tetapi karakteristik datanya berbeda.">
    <Slider label="Jarak antarnilai kelompok B" value={spread} min={0} max={25} onChange={setSpread}/>
    {[{name:'Kelompok A',data:a},{name:'Kelompok B',data:b}].map(g=><div key={g.name} className="rounded-xl border border-slate-200 p-3 dark:border-slate-700"><div className="flex flex-wrap items-center justify-between gap-2"><strong>{g.name}</strong><span className="text-xs text-slate-500">{g.data.join(', ')}</span></div><DotPlot values={g.data} domain={[0,100]} showCenter={false} label={g.name}/><div className="grid grid-cols-3 gap-2"><Metric label="Mean" value={fmt(mean(g.data))}/><Metric label="SD sampel" value={fmt(sd(g.data))}/><Metric label="Range" value={fmt(Math.max(...g.data)-Math.min(...g.data),0)}/></div></div>)}
    <Note>SD mengukur penyebaran nilai terhadap mean (satuan sama dengan data). SD bukan standard error. Dalam simulasi ini SD dihitung dengan pembagi n − 1; SD nol berarti semua nilai sama.</Note>
  </Panel>
}
const shapes: {id:Shape;label:string;description:string}[]=[
  {id:'symmetric',label:'Simetris',description:'Nilai tersebar cukup seimbang pada kedua sisi pusat. Mean dan median biasanya berdekatan.'},
  {id:'right',label:'Miring kanan',description:'Sebagian nilai berada di sisi rendah, dengan ekor panjang ke kanan. Mean sering lebih tinggi dari median.'},
  {id:'left',label:'Miring kiri',description:'Ekor memanjang ke kiri. Mean sering lebih rendah dari median.'},
  {id:'bimodal',label:'Dua puncak',description:'Dua puncak dapat menandakan adanya subkelompok. Satu angka pusat saja bisa menyembunyikan pola tersebut.'},
]
function DistributionLab() {
  const [shape,setShape]=useState<Shape>('symmetric'),[n,setN]=useState(160),[count,setCount]=useState(12)
  const xs=distribution(shape,n), {bins,min,max}=histogram(xs,count), stats=summary(xs)
  const yMax=Math.max(...bins.map(b=>b.n),1), x=(v:number)=>axis(v,min,max), y=(v:number)=>190-v/yMax*155
  return <Panel title="Bentuk distribusi" subtitle="Bandingkan histogram dan lihat pengaruh jumlah interval terhadap tampilan.">
    <div className="flex flex-wrap gap-2">{shapes.map(s=><Choice key={s.id} selected={shape===s.id} onClick={()=>setShape(s.id)}>{s.label}</Choice>)}</div>
    <div className="grid gap-4 sm:grid-cols-2"><Slider label="Jumlah observasi" value={n} min={40} max={400} step={40} onChange={setN}/><Slider label="Jumlah interval (bin)" value={count} min={5} max={24} onChange={setCount}/></div>
    <svg viewBox="0 0 600 242" className="w-full text-slate-500" role="img" aria-label={'Histogram '+shape+', jumlah observasi '+n}>
      {Array.from({length:5},(_,i)=>{const v=yMax*i/4;return <g key={i}><line x1="48" x2="552" y1={y(v)} y2={y(v)} stroke="currentColor" opacity=".16"/><text x="40" y={y(v)+4} textAnchor="end" fontSize="11" fill="currentColor">{fmt(v,1)}</text></g>})}
      {bins.map((b,i)=><rect key={i} x={x(b.start)+.5} y={y(b.n)} width={Math.max(0,x(b.end)-x(b.start)-1)} height={190-y(b.n)} fill={teal} opacity=".78"><title>{fmt(b.start)} – {fmt(b.end)}: {b.n} observasi</title></rect>)}
      <line x1="48" x2="552" y1="190" y2="190" stroke="currentColor"/>
      {Array.from({length:6},(_,i)=>{const v=min+(max-min)*i/5;return <text key={i} x={x(v)} y="207" textAnchor="middle" fontSize="11" fill="currentColor">{fmt(v,0)}</text>})}
      <line x1={x(stats.mean)} x2={x(stats.mean)} y1="18" y2="190" stroke={orange} strokeWidth="3" strokeDasharray="5 4"/>
      <line x1={x(stats.median)} x2={x(stats.median)} y1="18" y2="190" stroke={violet} strokeWidth="2"/>
      <text x="300" y="230" textAnchor="middle" fontSize="12" fill="currentColor">Skor simulasi</text><text x="10" y="105" transform="rotate(-90 10 105)" textAnchor="middle" fontSize="11" fill="currentColor">Frekuensi</text>
    </svg>
    <div className="flex flex-wrap gap-4"><Legend color={teal}>Frekuensi</Legend><Legend color={orange}>Mean</Legend><Legend color={violet}>Median</Legend></div>
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4"><Metric label="Mean" value={fmt(stats.mean)}/><Metric label="Median" value={fmt(stats.median)}/><Metric label="SD" value={fmt(stats.sd)}/><Metric label="IQR" value={fmt(stats.iqr)}/></div>
    <Note>{shapes.find(s=>s.id===shape)?.description} Histogram membantu memilih ringkasan; bentuk simetris bukan bukti otomatis distribusi normal.</Note>
  </Panel>
}
function BoxplotLab() {
  const [extreme,setExtreme]=useState(95)
  const xs=[18,21,24,28,30,32,33,35,38,41,extreme], s=summary(xs), x=(v:number)=>axis(v,0,120)
  return <Panel title="Membaca boxplot" subtitle="Ubah satu observasi dan perhatikan kotak, whisker, serta titik potensial pencilan.">
    <Slider label="Nilai observasi terakhir" value={extreme} min={42} max={120} onChange={setExtreme}/>
    <p className="text-sm text-slate-500">Data: {[...xs].sort((a,b)=>a-b).join(', ')}</p>
    <svg viewBox="0 0 600 180" role="img" aria-label={'Boxplot: Q1 '+fmt(s.q1)+', median '+fmt(s.median)+', Q3 '+fmt(s.q3)+', pencilan '+s.outliers.join(', ')} className="w-full text-slate-500">
      {Array.from({length:7},(_,i)=><g key={i}><line x1={x(i*20)} x2={x(i*20)} y1="18" y2="139" stroke="currentColor" opacity=".15"/><text x={x(i*20)} y="156" textAnchor="middle" fontSize="12" fill="currentColor">{i*20}</text></g>)}
      <line x1={x(s.whiskerLow)} x2={x(s.whiskerHigh)} y1="80" y2="80" stroke={teal} strokeWidth="2"/>
      {[s.whiskerLow,s.whiskerHigh].map((v,i)=><line key={i} x1={x(v)} x2={x(v)} y1="64" y2="96" stroke={teal} strokeWidth="2"/>)}
      <rect x={x(s.q1)} y="52" width={x(s.q3)-x(s.q1)} height="56" fill="#ccfbf1" stroke={teal} strokeWidth="2" rx="3"/>
      <line x1={x(s.median)} x2={x(s.median)} y1="52" y2="108" stroke={violet} strokeWidth="3"/>
      {s.outliers.map((v,i)=><circle key={i} cx={x(v)} cy="80" r="6" fill={orange}><title>Potensi pencilan: {v}</title></circle>)}
      <text x={x(s.q1)-4} y="43" textAnchor="end" fill="currentColor" fontSize="12">Q1</text><text x={x(s.q3)+4} y="43" fill="currentColor" fontSize="12">Q3</text><text x={x(s.median)} y="124" textAnchor="middle" fill="currentColor" fontSize="12">Median</text>
      <line x1="48" x2="552" y1="139" y2="139" stroke="currentColor"/>
    </svg>
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4"><Metric label="Q1 (25%)" value={fmt(s.q1)}/><Metric label="Median (50%)" value={fmt(s.median)}/><Metric label="Q3 (75%)" value={fmt(s.q3)}/><Metric label="IQR = Q3 − Q1" value={fmt(s.iqr)}/></div>
    <div className="grid grid-cols-2 gap-2"><Metric label="Batas deteksi pencilan" value={fmt(s.lower)+' s.d. '+fmt(s.upper)} detail="Q1 − 1,5×IQR; Q3 + 1,5×IQR"/><Metric label="Potensi pencilan" value={s.outliers.length?s.outliers.join(', '):'Tidak ada'} detail="Whisker berakhir pada nilai teramati terjauh di dalam batas."/></div>
    <Note warning>Nilai di luar whisker belum tentu salah. Verifikasi konteks dan sumber sebelum mengubah data. Kuartil di lab ini memakai interpolasi linear pada posisi (n − 1)p; perangkat statistik dapat memakai definisi lain.</Note>
  </Panel>
}
function DenominatorLab() {
  const [missing,setMissing]=useState(20),[positive,setPositive]=useState(50),[useAll,setUseAll]=useState(false)
  const n=100, available=n-missing, yes=Math.min(positive,available), no=available-yes, denom=useAll?n:available
  const rows=[{label:'Kategori A',n:yes,color:teal},{label:'Kategori B',n:no,color:violet},{label:'Data hilang',n:missing,color:orange}]
  return <Panel title="Persentase bergantung pada penyebut" subtitle="Contoh kategori pola makan dari 100 peserta simulasi. Ubah jumlah respons kosong dan kategori A.">
    <div className="grid gap-4 sm:grid-cols-2"><Slider label="Jumlah data hilang" value={missing} min={0} max={100} onChange={v=>{setMissing(v);setPositive(p=>Math.min(p,100-v))}}/><Slider label="Jumlah kategori A" value={yes} min={0} max={available} onChange={setPositive}/></div>
    <div className="grid grid-cols-3 gap-2"><Metric label="Total" value="100"/><Metric label="Valid" value={String(available)}/><Metric label="Missing" value={String(missing)}/></div>
    <div className="grid grid-cols-10 gap-1" role="img" aria-label={yes+' kategori A, '+no+' kategori B, '+missing+' hilang'}>{Array.from({length:100},(_,i)=><div key={i} className="aspect-square rounded-sm" style={{background:i<yes?teal:i<available?violet:orange}}/>)}</div>
    <div className="flex flex-wrap gap-4">{rows.map(r=><Legend key={r.label} color={r.color}>{r.label}: {r.n}</Legend>)}</div>
    <div className="flex flex-wrap gap-2"><Choice selected={!useAll} onClick={()=>setUseAll(false)}>Penyebut valid (n={available})</Choice><Choice selected={useAll} onClick={()=>setUseAll(true)}>Seluruh peserta (N=100)</Choice></div>
    <div className="space-y-3">{rows.map((r,i)=>{const p=i===2?pct(r.n,n):pct(r.n,denom);return <div key={r.label}><div className="flex justify-between gap-2 text-sm"><span>{r.label}{i===2?' (dari total)':''}</span><strong>{r.n}/{i===2?n:denom} = {fmt(p)}{Number.isFinite(p)?'%':''}</strong></div><div className="mt-1 h-3 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800"><div className="h-full rounded-full" style={{background:r.color,width:(Number.isFinite(p)?p:0)+'%'}}/></div></div>})}</div>
    <Note>{available===0?'Tidak ada respons valid sehingga persentase berdasarkan respons valid tidak dapat dihitung.':'Proporsi kategori A berdasarkan respons valid adalah '+yes+'/'+available+' = '+fmt(pct(yes,available))+'%, sedangkan dari seluruh peserta adalah '+yes+'/100 = '+fmt(pct(yes,100))+'%.'} Persentase missing selalu memakai total peserta. Kedua cara menjawab pertanyaan berbeda; tuliskan penyebut yang digunakan.</Note>
  </Panel>
}
const cohort=participants()
const td='border-b border-slate-200 px-3 py-3 text-left align-top dark:border-slate-700'
function TableLab() {
  const [grouped,setGrouped]=useState(true)
  const collections=grouped?[cohort,cohort.filter(p=>p.group==='A'),cohort.filter(p=>p.group==='B')]:[cohort]
  const numeric=(ps:Participant[],get:(p:Participant)=>number|null,kind:'mean'|'median')=>{
    const values=ps.map(get).filter((v):v is number=>v!==null), s=summary(values)
    const result=kind==='mean'?fmt(s.mean)+' ('+fmt(s.sd)+')':fmt(s.median)+' ['+fmt(s.q1)+'–'+fmt(s.q3)+']'
    return result+'; n='+values.length
  }
  const category=(ps:Participant[],v:Participant['diet'])=>{
    const valid=ps.filter(p=>p.diet!==null).length, n=ps.filter(p=>p.diet===v).length
    return v===null?n+'/'+ps.length+' ('+fmt(pct(n,ps.length))+'%)':n+'/'+valid+' ('+fmt(pct(n,valid))+'%)'
  }
  const rows:{label:string;render:(ps:Participant[])=>string}[]=[
    {label:'Usia, tahun — mean (SD)',render:ps=>numeric(ps,p=>p.age,'mean')},
    {label:'BMI, kg/m² — mean (SD)',render:ps=>numeric(ps,p=>p.bmi,'mean')},
    {label:'Waktu merawat, jam/hari — median [Q1–Q3]',render:ps=>numeric(ps,p=>p.care,'median')},
    {label:'Pola makan: Baik',render:ps=>category(ps,'Baik')},
    {label:'Pola makan: Lainnya',render:ps=>category(ps,'Lainnya')},
    {label:'Pola makan: Missing',render:ps=>category(ps,null)},
    {label:'BMI: Missing',render:ps=>{const n=ps.filter(p=>p.bmi===null).length;return n+'/'+ps.length+' ('+fmt(pct(n,ps.length))+'%)'}},
  ]
  return <div className="space-y-4">
    <Panel title="Panduan memilih ringkasan">
      <div className="overflow-x-auto"><table className="w-full min-w-[510px] text-sm"><thead className="bg-slate-100 dark:bg-slate-800"><tr>{['Jenis data','Ringkasan','Visual'].map(h=><th key={h} className={td}>{h}</th>)}</tr></thead><tbody>
        {[
          ['Kategorik','n (%) dengan penyebut','Diagram batang'],
          ['Numerik cukup simetris','Mean (SD)','Histogram'],
          ['Numerik miring / ekstrem','Median [Q1–Q3]','Boxplot / histogram'],
          ['Numerik dengan beberapa puncak','Pertimbangkan ringkasan per kelompok','Histogram / dot plot'],
        ].map((r,i)=><tr key={i}>{r.map((v,j)=><td key={j} className={td}>{v}</td>)}</tr>)}
      </tbody></table></div>
      <Note>Pilih ringkasan berdasarkan pertanyaan penelitian, skala, distribusi, dan desain. Tidak harus memilih salah satu saja; laporkan ukuran tambahan bila membantu.</Note>
    </Panel>
    <Panel title="Table 1 — karakteristik peserta penelitian" subtitle="Simulasi 200 perempuan usia lanjut, dua kelompok ilustratif A dan B. Bukan data penelitian nyata.">
      <div className="flex flex-wrap gap-2"><Choice selected={!grouped} onClick={()=>setGrouped(false)}>Total saja</Choice><Choice selected={grouped} onClick={()=>setGrouped(true)}>Menurut kelompok</Choice></div>
      <div className="overflow-x-auto"><table className="w-full min-w-[470px] text-sm"><thead className="bg-teal-50 dark:bg-teal-950"><tr><th className={td}>Karakteristik</th>{collections.map((c,i)=><th key={i} className={td}>{['Total','A','B'][i]} (N={c.length})</th>)}</tr></thead><tbody>{rows.map(row=><tr key={row.label}><th scope="row" className={td+' font-medium'}>{row.label}</th>{collections.map((c,i)=><td key={i} className={td+' whitespace-nowrap tabular-nums'}>{row.render(c)}</td>)}</tr>)}</tbody></table></div>
      <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">n = nilai tersedia pada variabel numerik. Persentase pola makan valid memakai peserta dengan respons; persentase missing memakai seluruh peserta masing-masing kelompok. Ringkasan dihitung dari data sintetis. Pemilihan mean/median di sini bersifat ilustratif.</p>
      <Note>Table 1 menggambarkan siapa yang diteliti dan bagaimana distribusi variabelnya. Perbedaan antarkelompok bukan bukti hubungan sebab-akibat atau efektivitas.</Note>
    </Panel>
  </div>
}
const questions=[
  {q:'Data waktu merawat memiliki ekor panjang ke kanan. Ringkasan pusat yang lebih tahan terhadap nilai ekstrem?',options:['Mean saja','Median dan IQR','Persentase tanpa penyebut'],a:1,why:'Median dan rentang antarkuartil biasanya lebih tahan terhadap nilai ekstrem daripada mean dan SD.'},
  {q:'Dua kelompok memiliki mean yang sama. Apa yang masih dapat berbeda?',options:['Penyebaran dan bentuk distribusi','Tidak ada yang berbeda','Jumlah observasi pasti sama'],a:0,why:'Mean yang sama tidak menjamin SD, rentang, maupun pola distribusi sama.'},
  {q:'Dari 100 peserta, 20 tidak menjawab dan 50 memilih kategori A. Berapa persen kategori A dari respons valid?',options:['50%','80%','62,5%'],a:2,why:'Penyebut valid = 100 − 20 = 80; 50/80 × 100% = 62,5%.'},
  {q:'Apa yang dilakukan saat satu titik berada di luar whisker boxplot?',options:['Hapus langsung','Periksa sumber dan konteks','Ganti dengan mean'],a:1,why:'Titik di luar whisker merupakan potensi pencilan, bukan bukti bahwa nilai salah.'},
  {q:'Apakah Table 1 dapat membuktikan bahwa waktu merawat menyebabkan perubahan pola makan?',options:['Ya jika mean berbeda','Ya jika jumlah sampel besar','Tidak, diperlukan rancangan dan analisis yang sesuai'],a:2,why:'Deskripsi sampel tidak mengendalikan bias atau membuktikan sebab-akibat.'},
]
function QuizLab() {
  const [answers,setAnswers]=useState<Record<number,number>>({})
  const score=questions.filter((q,i)=>answers[i]===q.a).length
  return <Panel title="Latihan pemahaman" subtitle="Pilih satu jawaban. Penjelasan akan muncul setelah memilih.">
    <div className="flex items-center justify-between gap-2"><strong className="text-teal-700 dark:text-teal-300">Benar: {score}/{questions.length}</strong><button type="button" className={button} onClick={()=>setAnswers({})}>Ulangi</button></div>
    {questions.map((q,i)=><fieldset key={i} className="space-y-2 rounded-xl border border-slate-200 p-3 dark:border-slate-700"><legend className="px-1 text-sm font-semibold">{i+1}. {q.q}</legend>{q.options.map((option,j)=><label key={j} className={'flex cursor-pointer items-start gap-2 rounded-lg p-2 text-sm '+(answers[i]===j?'bg-teal-50 dark:bg-teal-950':'hover:bg-slate-50 dark:hover:bg-slate-800')}><input type="radio" name={'descriptive-quiz-'+i} checked={answers[i]===j} onChange={()=>setAnswers(a=>({...a,[i]:j}))} className="mt-1 accent-teal-600"/>{option}</label>)}{answers[i]!==undefined&&<Note warning={answers[i]!==q.a}><strong>{answers[i]===q.a?'Benar!':'Belum tepat.'}</strong> {q.why}</Note>}</fieldset>)}
  </Panel>
}
export default function DescriptiveAnalysisVisualization() {
  const [tab,setTab]=useState<Tab>('center')
  const panels:Record<Tab,ReactNode>={center:<CenterLab/>,spread:<SpreadLab/>,distribution:<DistributionLab/>,boxplot:<BoxplotLab/>,denominator:<DenominatorLab/>,table:<TableLab/>,quiz:<QuizLab/>}
  return <section aria-label="Laboratorium Analisis Deskriptif" className="my-8 space-y-5 text-slate-900 dark:text-slate-100">
    <header className="rounded-2xl border border-teal-200 bg-teal-50 p-5 sm:p-6 dark:border-teal-900 dark:bg-teal-950/50">
      <p className="text-xs font-semibold uppercase tracking-wider text-teal-700 dark:text-teal-300">Interactive Statistics Lab</p>
      <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">Analisis Deskriptif</h2>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">Kenali karakteristik data melalui simulasi. Geser nilai, amati grafik, bandingkan ringkasan, dan pelajari cara melaporkan hasil penelitian.</p>
    </header>
    <nav aria-label="Bagian laboratorium" className="flex flex-wrap gap-2">{tabs.map(t=><Choice key={t.id} selected={tab===t.id} onClick={()=>setTab(t.id)}>{t.label}</Choice>)}</nav>
    {panels[tab]}
    <p className="text-xs text-slate-500 dark:text-slate-400">Semua angka pada laboratorium ini merupakan data simulasi untuk pembelajaran, bukan hasil penelitian nyata.</p>
  </section>
}
