import { useId, useState, type ReactNode } from 'react'

/**
 * Research Academy — Missing Data Analysis
 * Standalone React + TypeScript + Tailwind CSS, no backend/chart dependencies.
 * All data are synthetic. The MI lab illustrates pooling, not an imputation engine.
 */

type Tab = 'profile' | 'mechanism' | 'bias' | 'imputation' | 'guide' | 'quiz'
type Mechanism = 'MCAR' | 'MAR' | 'MNAR'
type Participant = { id: string; age: number; activity: number; u: number }
const tabs: { id: Tab; label: string }[] = [
  { id: 'profile', label: 'Profil data' },
  { id: 'mechanism', label: 'MCAR / MAR / MNAR' },
  { id: 'bias', label: 'Simulasi bias' },
  { id: 'imputation', label: 'Multiple Imputation' },
  { id: 'guide', label: 'Panduan metode' },
  { id: 'quiz', label: 'Latihan' },
]
const fmt = (x: number, digits = 1) => Number.isFinite(x) ? x.toFixed(digits) : '—'
const mean = (xs: number[]) => xs.length ? xs.reduce((a,b)=>a+b,0)/xs.length : NaN
const variance = (xs: number[]) => xs.length > 1 ? xs.reduce((s,x)=>s+(x-mean(xs))**2,0)/(xs.length-1) : NaN
const pct = (n: number, total: number) => total > 0 ? n/total*100 : NaN
const clamp = (n: number, lo = 0, hi = 1) => Math.max(lo,Math.min(hi,n))
function seedRandom(seed: number) {
  let state = seed >>> 0
  return () => {
    state = (Math.imul(1664525,state)+1013904223) >>> 0
    return state/4294967296
  }
}
function makeParticipants(seed: number): Participant[] {
  const rand = seedRandom(seed)
  return Array.from({length:40},(_,i)=>{
    const age = 60+Math.floor(rand()*25)
    const activity = Math.round(45+rand()*210-(age-60)*1.1)
    return {id:'P'+String(i+1).padStart(3,'0'),age,activity,u:rand()}
  })
}
function missingChance(p: Participant, m: Mechanism, base: number) {
  if (m === 'MCAR') return base
  if (m === 'MAR') return clamp(base * (p.age >= 73 ? 1.65 : .35))
  return clamp(base * (p.activity < 130 ? 1.65 : .35))
}
const biasValues = [40,50,60,70,80,90,100,110,120,130]
function biasSummary(removed: number, mode: 'low'|'high'|'random', seed: number) {
  const rand=seedRandom(seed)
  const order=biasValues.map((v,i)=>({v,i,r:rand()}))
  order.sort((a,b)=>mode==='low'?a.v-b.v:mode==='high'?b.v-a.v:a.r-b.r)
  const lost=new Set(order.slice(0,removed).map(p=>p.i))
  const available=biasValues.filter((_,i)=>!lost.has(i))
  const truth=mean(biasValues), observed=mean(available)
  const zeroFilled=biasValues.map((v,i)=>lost.has(i)?0:v)
  const meanFilled=biasValues.map((v,i)=>lost.has(i)?observed:v)
  return { lost, available, truth, observed, difference:observed-truth, zeroMean:mean(zeroFilled), meanFilled, observedSD:Math.sqrt(variance(available)), filledSD:Math.sqrt(variance(meanFilled)) }
}
function poolMeans(imputed: number[]) {
  const datasets=imputed.map(v=>[100,120,v,150,180])
  const estimates=datasets.map(mean)
  const variances=datasets.map(d=>variance(d)/d.length)
  const m=datasets.length
  const pooled=mean(estimates), within=mean(variances), between=variance(estimates)
  const total=within+(1+1/m)*between
  return {datasets,estimates,variances,pooled,within,between,total,se:Math.sqrt(total)}
}

const card='rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6 dark:border-slate-700 dark:bg-slate-900'
const button='rounded-xl border border-slate-200 px-3 py-2 text-sm font-medium hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal-600 dark:border-slate-700 dark:hover:bg-slate-800'
const selectStyle='w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-950'
const teal='#0d9488', orange='#d97706'
function Panel({title,subtitle,children}:{title:string;subtitle?:string;children:ReactNode}) {
  return <section className={card}><h3 className="text-lg font-semibold tracking-tight">{title}</h3>{subtitle&&<p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{subtitle}</p>}<div className="mt-5 space-y-4">{children}</div></section>
}
function Metric({label,value,detail}:{label:string;value:string;detail?:string}) {
  return <div className="min-w-0 rounded-xl bg-slate-50 p-3 dark:bg-slate-800"><p className="text-xs text-slate-500 dark:text-slate-400">{label}</p><p className="mt-1 break-words text-xl font-semibold tabular-nums sm:text-2xl">{value}</p>{detail&&<p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">{detail}</p>}</div>
}
function Slider({label,value,min,max,step=1,unit='',onChange}:{label:string;value:number;min:number;max:number;step?:number;unit?:string;onChange:(v:number)=>void}) {
  return <label className="block"><span className="mb-2 flex items-center justify-between gap-3 text-sm"><span>{label}</span><strong className="tabular-nums">{value}{unit?' '+unit:''}</strong></span><input type="range" className="w-full cursor-pointer accent-teal-600" value={value} min={min} max={max} step={step} onChange={e=>onChange(Number(e.target.value))}/><span className="flex justify-between text-xs text-slate-500"><span>{min}</span><span>{max}</span></span></label>
}
function Note({children,warning=false}:{children:ReactNode;warning?:boolean}) {
  return <div className={'rounded-xl border p-3 text-sm leading-relaxed '+(warning?'border-amber-200 bg-amber-50 text-amber-950 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-100':'border-teal-200 bg-teal-50 text-teal-950 dark:border-teal-900 dark:bg-teal-950/40 dark:text-teal-100')}>{children}</div>
}
function MissingBar({label,missing,total}:{label:string;missing:number;total:number}) {
  const m=pct(missing,total)
  return <div className="space-y-1">
    <div className="flex justify-between gap-2 text-sm"><span>{label}</span><strong className="tabular-nums">{total?fmt(m)+'%':'—'}</strong></div>
    <div role="img" aria-label={label+': '+missing+' hilang dari '+total} className="flex h-4 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
      {total>0&&<><div className="bg-teal-600" style={{width:(100-m)+'%'}}/><div className="bg-amber-500" style={{width:m+'%'}}/></>}
    </div>
    <div className="flex justify-between text-xs text-slate-500 dark:text-slate-400"><span>{total-missing} tersedia</span><span>{missing} missing / {total}</span></div>
  </div>
}
function Legend() {
  return <div className="flex flex-wrap gap-4 text-xs text-slate-600 dark:text-slate-300"><span><span className="mr-1 inline-block h-3 w-3 rounded bg-teal-600"/> Tersedia (✓)</span><span><span className="mr-1 inline-block h-3 w-3 rounded bg-amber-500"/> Hilang (×)</span></div>
}
const profileDefaults=[0,5,10,15,2.5]
const profileLabels=['Usia','Durasi caregiving','Kebiasaan makan','Aktivitas fisik','Kondisi kesehatan']
function Profile() {
  const [total,setTotal]=useState(200)
  const [rates,setRates]=useState(profileDefaults)
  const counts=rates.map(r=>Math.round(total*r/100))
  const missingCells=counts.reduce((a,b)=>a+b,0)
  return <Panel title="Profil kelengkapan dataset" subtitle="Ubah ukuran sampel dan persentase target missing tiap variabel. Semua variabel diasumsikan berlaku bagi seluruh peserta.">
    <div className="grid gap-4 lg:grid-cols-2">
      <div className="space-y-4">
        <Slider label="Jumlah peserta" value={total} min={20} max={500} step={20} onChange={setTotal}/>
        {profileLabels.map((label,i)=><Slider key={label} label={label+' — target missing'} value={rates[i]} min={0} max={80} step={.5} unit="%" onChange={v=>setRates(old=>old.map((x,j)=>i===j?v:x))}/>)}
        <button type="button" className={button} onClick={()=>{setTotal(200);setRates(profileDefaults)}}>Reset</button>
      </div>
      <div className="space-y-3 rounded-xl border border-slate-200 p-4 dark:border-slate-700">
        <Legend/>
        {profileLabels.map((label,i)=><MissingBar key={label} label={label} missing={counts[i]} total={total}/>)}
      </div>
    </div>
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3"><Metric label="Seluruh peserta" value={String(total)}/><Metric label="Sel data hilang" value={String(missingCells)} detail={'Dari '+total*rates.length+' sel'}/><Metric label="Persentase sel hilang" value={fmt(pct(missingCells,total*rates.length))+'%'}/></div>
    <Note>Jumlah sel hilang tidak sama dengan jumlah peserta dengan data tidak lengkap. Satu peserta bisa memiliki beberapa missing. Profil ini tidak menentukan jumlah complete cases karena pola kehilangan bersama belum diketahui. Angka peserta dibulatkan ke bilangan bulat; grafik memakai jumlah aktual setelah pembulatan.</Note>
  </Panel>
}
const mechanismInfo:Record<Mechanism,{name:string;explanation:string;example:string}>={
  MCAR:{name:'Missing Completely at Random',explanation:'Peluang kehilangan sama untuk setiap peserta dalam simulasi, tidak bergantung pada usia maupun nilai aktivitas fisik.',example:'Catatan hilang karena gangguan acak yang tidak berkaitan dengan peserta.'},
  MAR:{name:'Missing at Random',explanation:'Peluang kehilangan hanya bergantung pada usia yang tercatat. Pada usia yang sama, peluang tidak bergantung pada aktivitas fisik sebenarnya.',example:'Peserta usia 73 tahun ke atas lebih sering tidak mengisi kuesioner.'},
  MNAR:{name:'Missing Not at Random',explanation:'Peluang kehilangan ditentukan oleh aktivitas fisik sebenarnya (nilai yang kemudian disembunyikan), bukan hanya variabel teramati.',example:'Peserta dengan aktivitas fisik rendah lebih sering tidak melaporkan aktivitasnya.'},
}
function Mechanisms() {
  const [mechanism,setMechanism]=useState<Mechanism>('MAR')
  const [rate,setRate]=useState(25)
  const [seed,setSeed]=useState(123)
  const [reveal,setReveal]=useState(false)
  const people=makeParticipants(seed)
  const records=people.map(p=>({...p,missing:p.u<missingChance(p,mechanism,rate/100)}))
  const count=records.filter(p=>p.missing).length
  const groups=[{name:'Usia 60–72 tahun',rows:records.filter(p=>p.age<73)},{name:'Usia 73–84 tahun',rows:records.filter(p=>p.age>=73)}]
  const info=mechanismInfo[mechanism]
  return <Panel title="Bagaimana missing data terjadi?" subtitle="Pilih mekanisme pembentuk data. Pada simulasi kita mengetahui nilai asli; dalam penelitian nyata, mekanisme biasanya tidak dapat dibuktikan hanya dari data.">
    <div className="grid grid-cols-3 gap-2">{(['MCAR','MAR','MNAR'] as Mechanism[]).map(m=><button type="button" aria-pressed={m===mechanism} key={m} className={m===mechanism?'rounded-xl bg-teal-700 px-3 py-3 font-semibold text-white':button} onClick={()=>setMechanism(m)}>{m}</button>)}</div>
    <Note><strong>{info.name}</strong><p className="mt-1">{info.explanation}</p><p className="mt-1">{info.example}</p></Note>
    <Slider label="Tingkat kehilangan dasar" value={rate} min={0} max={60} step={5} unit="%" onChange={setRate}/>
    <div className="flex flex-wrap gap-2"><button type="button" className={button} onClick={()=>setSeed(s=>s+1)}>Buat sampel simulasi baru</button><button type="button" className={button} onClick={()=>{setMechanism('MAR');setRate(25);setSeed(123);setReveal(false)}}>Reset</button></div>
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3"><Metric label="Peserta" value="40"/><Metric label="Missing aktivitas" value={count+'/40'}/><Metric label="Missing aktual" value={fmt(count/40*100)+'%'}/></div>
    <Legend/>
    <div className="grid gap-3 sm:grid-cols-2">{groups.map(g=><div key={g.name} className="space-y-3 rounded-xl border border-slate-200 p-3 dark:border-slate-700"><MissingBar label={g.name} missing={g.rows.filter(p=>p.missing).length} total={g.rows.length}/><div className="grid grid-cols-4 gap-1 sm:grid-cols-5">{g.rows.map(p=><div key={p.id} title={p.id+' | usia '+p.age+' | '+(p.missing&&!reveal?'aktivitas hilang':p.activity+' menit/minggu')} className={'rounded-md px-1 py-2 text-center text-xs font-medium '+(p.missing?'bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-100':'bg-teal-100 text-teal-900 dark:bg-teal-950 dark:text-teal-100')}><div>{p.id}</div><div>{p.missing?'×':'✓'} {p.missing&&!reveal?'—':p.activity}</div></div>)}</div></div>)}</div>
    <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={reveal} onChange={e=>setReveal(e.target.checked)} className="accent-teal-600"/> Perlihatkan nilai asli yang hilang (khusus simulasi)</label>
    {reveal&&<div className="grid grid-cols-2 gap-2"><Metric label="Mean aktivitas sebenarnya" value={fmt(mean(records.map(p=>p.activity)))+' menit'}/><Metric label="Mean aktivitas yang teramati" value={fmt(mean(records.filter(p=>!p.missing).map(p=>p.activity)))+' menit'}/></div>}
    <Note warning>Persentase aktual dapat berbeda dari tingkat kehilangan dasar karena sampel kecil dan peluang yang berbeda. Pola yang tampak pada satu sampel acak tidak membuktikan MCAR, MAR, atau MNAR. Pada data nyata, nilai asli yang hilang tidak dapat diperlihatkan.</Note>
  </Panel>
}
function Bias() {
  const [removed,setRemoved]=useState(3)
  const [mode,setMode]=useState<'low'|'high'|'random'>('low')
  const [seed,setSeed]=useState(10)
  const [reveal,setReveal]=useState(true)
  const s=biasSummary(removed,mode,seed)
  const Y=(v:number)=>190-v/150*150
  return <Panel title="Simulasi bias akibat kehilangan data" subtitle="Sepuluh peserta memiliki aktivitas fisik 40–130 menit per minggu. Pilih nilai mana yang tidak tercatat.">
    <div className="grid gap-4 lg:grid-cols-[1fr_1.5fr]">
      <div className="space-y-4">
        <label className="block space-y-1 text-sm"><span>Urutan kehilangan</span><select className={selectStyle} value={mode} onChange={e=>setMode(e.target.value as typeof mode)}><option value="low">Nilai terendah hilang lebih dulu</option><option value="high">Nilai tertinggi hilang lebih dulu</option><option value="random">Acak (independen dari nilai)</option></select></label>
        <Slider label="Jumlah peserta yang hilang" value={removed} min={0} max={8} unit="orang" onChange={setRemoved}/>
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" className="accent-teal-600" checked={reveal} onChange={e=>setReveal(e.target.checked)}/> Lihat nilai asli yang hilang</label>
        <div className="flex flex-wrap gap-2">{mode==='random'&&<button type="button" className={button} onClick={()=>setSeed(v=>v+1)}>Acak ulang</button>}<button type="button" className={button} onClick={()=>{setRemoved(3);setMode('low');setSeed(10);setReveal(true)}}>Reset</button></div>
      </div>
      <svg role="img" aria-label="Grafik aktivitas fisik peserta, nilai hilang ditandai silang" viewBox="0 0 480 230" className="w-full rounded-xl bg-slate-50 dark:bg-slate-800">
        {[0,50,100,150].map(v=><g key={v}><line x1="45" x2="462" y1={Y(v)} y2={Y(v)} stroke="currentColor" opacity=".12"/><text x="37" y={Y(v)+4} textAnchor="end" fontSize="11" fill="currentColor">{v}</text></g>)}
        {biasValues.map((v,i)=>{const lost=s.lost.has(i),x=54+i*40;return <g key={i}>{(!lost||reveal)&&<><rect x={x} y={Y(v)} width="25" height={190-Y(v)} rx="3" fill={lost?orange:teal} opacity={lost?.35:.9}/><text x={x+12.5} y={Y(v)-5} fontSize="10" textAnchor="middle" fill="currentColor">{v}</text></>}{lost&&<text x={x+12.5} y={reveal?Y(v)+17:180} textAnchor="middle" fontSize="16" fontWeight="bold" fill={orange}>×</text>}<text x={x+12.5} y="207" fontSize="10" textAnchor="middle" fill="currentColor">{i+1}</text></g>})}
        {reveal&&<line x1="45" x2="462" y1={Y(s.truth)} y2={Y(s.truth)} stroke="#64748b" strokeWidth="2" strokeDasharray="5 4"/>}
        <line x1="45" x2="462" y1={Y(s.observed)} y2={Y(s.observed)} stroke={orange} strokeWidth="2" strokeDasharray="5 4"/>
        <text x="250" y="224" fontSize="11" textAnchor="middle" fill="currentColor">Peserta · aktivitas (menit/minggu)</text>
      </svg>
    </div>
    <Legend/>
    <div className="flex flex-wrap gap-3 text-xs text-slate-500"><span><span className="mr-1 inline-block w-4 border-t-2 border-dashed border-amber-600"/> Mean teramati</span>{reveal&&<span><span className="mr-1 inline-block w-4 border-t-2 border-dashed border-slate-500"/> Mean seluruh data</span>}</div>
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4"><Metric label="Data tersedia" value={String(s.available.length)+'/10'}/><Metric label="Mean teramati" value={fmt(s.observed)+' menit'}/><Metric label="Mean semua nilai" value={reveal?fmt(s.truth)+' menit':'Disembunyikan'}/><Metric label="Selisih terhadap mean lengkap" value={reveal?(s.difference>0?'+':'')+fmt(s.difference)+' menit':'—'}/></div>
    {reveal&&<Note>{s.difference===0?'Mean teramati sama dengan mean lengkap pada konfigurasi ini.':'Mean teramati '+fmt(Math.abs(s.difference))+' menit '+(s.difference>0?'lebih tinggi':'lebih rendah')+' daripada mean dataset lengkap.'} Selisih satu sampel ilustratif bukan estimasi bias populasi secara formal.</Note>}
    <Note warning>Penghapusan acak dapat mengubah mean pada satu sampel karena variasi acak. Kehilangan sistematis berdasarkan nilai outcome dapat menyebabkan bias. Jangan menyimpulkan mekanisme dari perubahan mean saja.</Note>
    <h4 className="font-semibold">Apa yang terjadi jika nilai kosong diisi?</h4>
    <div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead className="bg-slate-100 dark:bg-slate-800"><tr><th className="p-2" scope="col">Strategi</th><th className="p-2" scope="col">N</th><th className="p-2" scope="col">Mean</th><th className="p-2" scope="col">SD</th></tr></thead><tbody>
      {[{name:'Data tersedia',n:s.available.length,m:s.observed,sd:s.observedSD},{name:'Isi semua dengan nol',n:10,m:s.zeroMean,sd:Math.sqrt(variance(biasValues.map((v,i)=>s.lost.has(i)?0:v)))},{name:'Isi dengan mean teramati',n:10,m:mean(s.meanFilled),sd:s.filledSD}].map(r=><tr key={r.name} className="border-b border-slate-200 dark:border-slate-700"><th scope="row" className="p-2 font-medium">{r.name}</th><td className="p-2">{r.n}</td><td className="p-2 tabular-nums">{fmt(r.m)}</td><td className="p-2 tabular-nums">{fmt(r.sd)}</td></tr>)}
    </tbody></table></div>
    <Note>Mengisi missing dengan nol dapat mengubah mean secara keliru. Mean imputation mempertahankan mean teramati, tetapi menekan variasi dan mengabaikan ketidakpastian imputasi. Keduanya tidak dianjurkan sebagai solusi otomatis untuk analisis inferensial.</Note>
  </Panel>
}
function Imputation() {
  const [imputations,setImputations]=useState([130,145,160])
  const r=poolMeans(imputations)
  return <Panel title="Multiple Imputation — tiga langkah" subtitle="Contoh lima peserta dengan satu aktivitas fisik yang hilang. Ubah tiga nilai imputasi untuk mempelajari analisis dan pooling.">
    <div className="rounded-xl border border-slate-200 p-3 dark:border-slate-700">
      <p className="mb-2 text-sm font-medium">Dataset awal (menit/minggu)</p>
      <div className="grid grid-cols-5 gap-1">{[100,120,null,150,180].map((v,i)=><div key={i} className={'rounded-md p-2 text-center '+(v===null?'bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-100':'bg-slate-100 dark:bg-slate-800')}><p className="text-xs">P{i+1}</p><strong>{v===null?'?':v}</strong></div>)}</div>
    </div>
    <h4 className="font-semibold">1. Imputation — beberapa kemungkinan nilai</h4>
    <div className="grid gap-3 sm:grid-cols-3">{imputations.map((v,i)=><div key={i} className="rounded-xl border border-slate-200 p-3 dark:border-slate-700"><Slider label={'Dataset '+(i+1)} value={v} min={40} max={240} step={5} unit="menit" onChange={n=>setImputations(a=>a.map((x,j)=>j===i?n:x))}/><div className="mt-3 space-y-1">{r.datasets[i].map((x,j)=><div key={j} className={'flex justify-between rounded-md px-2 py-1 text-sm '+(j===2?'bg-teal-100 text-teal-900 dark:bg-teal-950 dark:text-teal-100':'bg-slate-50 dark:bg-slate-800')}><span>P{j+1}{j===2?' · imputasi':''}</span><strong>{x}</strong></div>)}</div></div>)}</div>
    <h4 className="font-semibold">2. Analysis — hitung mean tiap dataset</h4>
    <div className="grid grid-cols-3 gap-2">{r.estimates.map((x,i)=><Metric key={i} label={'Mean '+(i+1)} value={fmt(x)+' menit'} detail={'Varians estimasi U = '+fmt(r.variances[i],2)}/>)}</div>
    <h4 className="font-semibold">3. Pooling — gabungkan estimasi dan ketidakpastian</h4>
    <div className="rounded-xl bg-teal-50 p-4 text-center dark:bg-teal-950/40"><p className="text-sm">Estimasi mean gabungan</p><p className="mt-1 text-3xl font-bold tabular-nums">{fmt(r.pooled)} <span className="text-lg">menit</span></p><p className="mt-1 text-sm">({r.estimates.map(x=>fmt(x)).join(' + ')}) / 3</p></div>
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4"><Metric label="Within-imputation Ū" value={fmt(r.within,2)} detail="Rata-rata varians estimasi"/><Metric label="Between-imputation B" value={fmt(r.between,2)} detail="Varians antar estimasi"/><Metric label="Total variance T" value={fmt(r.total,2)}/><Metric label="Pooled SE" value={fmt(r.se,2)} detail="Akar kuadrat T"/></div>
    <div className="space-y-1 rounded-xl bg-slate-50 p-3 text-sm dark:bg-slate-800"><p className="font-semibold">Rubin’s Rules (ilustrasi mean)</p><p>Q̄ = rata-rata estimasi dari semua imputasi</p><p>T = Ū + (1 + 1/m) × B</p><p className="tabular-nums">T = {fmt(r.within,2)} + (1 + 1/3) × {fmt(r.between,2)} = {fmt(r.total,2)}</p><p className="tabular-nums">SE = √T = {fmt(r.se,2)}</p></div>
    <Note warning>Nilai pengganti di lab dipilih secara manual untuk menjelaskan pooling, bukan dihasilkan dari model imputasi yang valid. Tiga imputasi hanya contoh sederhana. Pada penelitian nyata gunakan model yang sesuai, variabel relevan, jumlah imputasi memadai, dan pemeriksaan asumsi. SE di sini adalah ilustrasi aturan Rubin, bukan inferensi valid atas data nyata.</Note>
    <button type="button" className={button} onClick={()=>setImputations([130,145,160])}>Reset nilai imputasi</button>
  </Panel>
}
const methods=[
  {name:'Complete case',use:'Asumsi yang mendukung analisis kasus lengkap dan informasi tersisa memadai.',limit:'Dapat mengurangi presisi dan menimbulkan bias.'},
  {name:'Available case',use:'Ringkasan setiap variabel atau pasangan dengan denominator jelas.',limit:'Sampel berbeda per hasil; bukan solusi otomatis untuk bias.'},
  {name:'Multiple Imputation',use:'MAR masuk akal dan model imputasi dapat dibangun dengan informasi relevan.',limit:'Bergantung pada model dan asumsi; tidak otomatis mengatasi MNAR.'},
  {name:'Maximum Likelihood',use:'Model yang mendukung data tidak lengkap, misalnya mixed model longitudinal dengan asumsi sesuai.',limit:'Tidak otomatis menangani semua jenis missing, terutama prediktor hilang.'},
  {name:'Inverse Probability Weighting',use:'Peluang memperoleh data dapat dimodelkan dari informasi teramati.',limit:'Bobot ekstrem, positivity, dan kesalahan model dapat memengaruhi hasil.'},
  {name:'Analisis sensitivitas MNAR',use:'Uji bagaimana hasil berubah di bawah asumsi nilai hilang yang berbeda.',limit:'Tidak membuktikan mekanisme mana yang benar.'},
]
const steps=['Pahami unit observasi, instrumen, dan kode missing.','Bedakan nilai nol, missing biasa, dan pertanyaan tidak berlaku.','Hitung jumlah missing per variabel dan kelompok.','Periksa pola kehilangan bersama serta alasan nonrespons.','Pertimbangkan MCAR, MAR, MNAR berdasarkan pengetahuan dan proses pengumpulan.','Pilih strategi analisis utama sesuai estimand, desain, dan asumsi.','Lakukan analisis sensitivitas terhadap asumsi penting.','Laporkan denominator, sampel analisis, metode, dan keterbatasan.']
function Guide() {
  const [assumption,setAssumption]=useState<Mechanism|'unknown'>('unknown')
  const [completed,setCompleted]=useState<number[]>([])
  const hints={unknown:'Belum cukup informasi. Selidiki alasan kehilangan dan bandingkan pola berdasarkan variabel teramati sebelum memilih asumsi.',MCAR:'Complete case dapat dipertimbangkan jika kondisi yang diperlukan terpenuhi. Tetap nilai kehilangan informasi dan presisi.',MAR:'Pertimbangkan Multiple Imputation, Maximum Likelihood, atau pembobotan sesuai desain dan model. Sertakan variabel yang relevan.',MNAR:'Pertimbangkan analisis sensitivitas dan model khusus dengan asumsi tambahan. MAR standar tidak otomatis menyelesaikan MNAR.'}
  return <Panel title="Panduan memilih strategi" subtitle="Mekanisme missing adalah asumsi, bukan label yang dapat ditetapkan hanya dari satu uji statistik.">
    <label className="block space-y-1 text-sm"><span>Asumsi kerja / skenario yang ingin dipertimbangkan</span><select className={selectStyle} value={assumption} onChange={e=>setAssumption(e.target.value as typeof assumption)}><option value="unknown">Belum diketahui</option><option value="MCAR">MCAR</option><option value="MAR">MAR</option><option value="MNAR">MNAR</option></select></label>
    <Note>{hints[assumption]}</Note>
    <div className="grid gap-2 sm:grid-cols-2">{methods.map(m=><div key={m.name} className="rounded-xl border border-slate-200 p-3 dark:border-slate-700"><h4 className="font-semibold">{m.name}</h4><p className="mt-1 text-sm">{m.use}</p><p className="mt-2 text-xs text-slate-500 dark:text-slate-400">{m.limit}</p></div>)}</div>
    <h4 className="font-semibold">Checklist sebelum analisis</h4>
    <div className="flex items-center justify-between text-sm"><span>{completed.length} dari {steps.length} langkah</span><strong>{Math.round(pct(completed.length,steps.length))}%</strong></div>
    <div className="h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700"><div className="h-full bg-teal-600 transition-all" style={{width:pct(completed.length,steps.length)+'%'}}/></div>
    {steps.map((step,i)=><label key={i} className="flex cursor-pointer items-start gap-2 rounded-lg border border-slate-200 p-3 text-sm dark:border-slate-700"><input type="checkbox" checked={completed.includes(i)} className="mt-1 accent-teal-600" onChange={e=>setCompleted(a=>e.target.checked?[...a,i]:a.filter(x=>x!==i))}/><span className={completed.includes(i)?'line-through text-slate-500':''}>{step}</span></label>)}
    <button type="button" className={button} onClick={()=>setCompleted([])}>Reset checklist</button>
    {completed.length===steps.length&&<Note>Seluruh langkah telah ditandai. Pastikan keputusan dan asumsi benar-benar didokumentasikan.</Note>}
  </Panel>
}
const questions=[
  {q:'20 dari 200 peserta tidak memiliki data aktivitas fisik. Persentase missing?',opts:['10%','20%','90%'],a:0,why:'20 / 200 × 100% = 10%.'},
  {q:'Peserta tidak menjawab pertanyaan aktivitas fisik. Apa artinya?',opts:['Aktivitas fisik nol','Nilai tidak diketahui','Pasti tidak aktif'],a:1,why:'Missing bukan nilai nol. Nol adalah informasi yang diketahui.'},
  {q:'Kehilangan data akibat gangguan acak independen dari seluruh nilai. Mekanisme?',opts:['MAR','MNAR','MCAR'],a:2,why:'MCAR berarti peluang kehilangan tidak bergantung pada data teramati maupun tidak teramati.'},
  {q:'Peserta lebih tua sering tidak menjawab; setelah usia diperhitungkan, peluang tidak bergantung pada nilai yang hilang. Mekanisme?',opts:['MAR','MCAR','MNAR'],a:0,why:'MAR memungkinkan kehilangan bergantung pada data teramati seperti usia.'},
  {q:'Orang dengan aktivitas fisik rendah lebih sering tidak menjawab, bahkan setelah faktor teramati diperhitungkan.',opts:['MCAR','MNAR','MAR'],a:1,why:'MNAR berarti peluang kehilangan masih bergantung pada informasi tidak teramati.'},
  {q:'Apakah mean imputation memperhitungkan ketidakpastian nilai hilang dengan baik?',opts:['Ya, selalu','Ya, jika sampel kecil','Tidak, karena mengganti nilai dengan satu angka tetap'],a:2,why:'Imputasi tunggal dengan mean mengabaikan ketidakpastian imputasi dan mengubah variasi.'},
  {q:'Apa langkah terakhir Multiple Imputation?',opts:['Pooling estimasi dan varians','Menghapus seluruh imputasi','Memilih dataset dengan p-value terkecil'],a:0,why:'Estimasi dan ketidakpastian digabungkan dari seluruh dataset yang dianalisis.'},
  {q:'Jika hasil berbeda dengan asumsi MAR dan MNAR, apa yang perlu dilakukan?',opts:['Pilih hasil signifikan saja','Laporkan perbedaan dan ketergantungan pada asumsi','Anggap model MAR pasti benar'],a:1,why:'Analisis sensitivitas memperlihatkan bagaimana kesimpulan berubah berdasarkan asumsi yang digunakan.'},
]
function Quiz() {
  const id=useId()
  const [answers,setAnswers]=useState<Record<number,number>>({})
  const [submitted,setSubmitted]=useState(false)
  const score=questions.filter((q,i)=>answers[i]===q.a).length
  return <Panel title="Uji pemahaman" subtitle={Object.keys(answers).length+' / '+questions.length+' soal dijawab'}>
    <div className="h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700"><div className="h-full bg-teal-600 transition-all" style={{width:Object.keys(answers).length/questions.length*100+'%'}}/></div>
    {questions.map((q,i)=><fieldset key={i} className="space-y-2 border-b border-slate-200 pb-4 dark:border-slate-700"><legend className="mb-2 font-medium">{i+1}. {q.q}</legend>{q.opts.map((option,j)=><label key={j} className={'flex cursor-pointer items-start gap-2 rounded-lg border p-3 text-sm '+(submitted&&q.a===j?'border-teal-500 bg-teal-50 dark:bg-teal-950/40':answers[i]===j?'border-teal-500':'border-slate-200 dark:border-slate-700')}><input name={id+'-'+i} type="radio" checked={answers[i]===j} className="mt-1 accent-teal-600" onChange={()=>{setAnswers(a=>({...a,[i]:j}));setSubmitted(false)}}/><span>{option}</span></label>)}{submitted&&<p className="text-sm"><strong>{answers[i]===q.a?'Benar. ':'Belum tepat. '}</strong>{q.why}</p>}</fieldset>)}
    {submitted?<div className="flex items-center gap-3"><strong role="status">Skor: {score}/{questions.length}</strong><button type="button" className={button} onClick={()=>{setAnswers({});setSubmitted(false)}}>Ulangi latihan</button></div>:<button type="button" disabled={Object.keys(answers).length!==questions.length} className="rounded-xl bg-teal-700 px-5 py-3 text-sm font-semibold text-white hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-40" onClick={()=>setSubmitted(true)}>Periksa jawaban</button>}
  </Panel>
}

export default function MissingDataAnalysisVisualization() {
  const [tab,setTab]=useState<Tab>('profile')
  return <section aria-label="Visualisasi Analisis Data Hilang" className="my-8 w-full min-w-0 space-y-4 text-slate-900 dark:text-slate-100">
    <header className="rounded-2xl bg-slate-900 p-5 text-white sm:p-7">
      <p className="text-xs font-semibold uppercase tracking-widest text-teal-300">Research Academy · Statistik</p>
      <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">Laboratorium Analisis Data Hilang</h2>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300">Pelajari bagaimana data hilang memengaruhi hasil penelitian, bedakan MCAR, MAR dan MNAR, serta pahami cara menangani missing secara bertanggung jawab.</p>
    </header>
    <nav aria-label="Pilih simulasi" className="flex flex-wrap gap-2">
      {tabs.map(t=><button type="button" key={t.id} aria-pressed={tab===t.id} onClick={()=>setTab(t.id)} className={'rounded-xl px-3 py-2 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal-600 '+(tab===t.id?'bg-teal-700 text-white':'border border-slate-200 bg-white hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:hover:bg-slate-800')}>{t.label}</button>)}
    </nav>
    {/* Keep local state when switching panels. */}
    <div hidden={tab!=='profile'}><Profile/></div>
    <div hidden={tab!=='mechanism'}><Mechanisms/></div>
    <div hidden={tab!=='bias'}><Bias/></div>
    <div hidden={tab!=='imputation'}><Imputation/></div>
    <div hidden={tab!=='guide'}><Guide/></div>
    <div hidden={tab!=='quiz'}><Quiz/></div>
    <footer className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">Data sintetis untuk pembelajaran, bukan hasil penelitian sebenarnya. Komponen ini tidak menjalankan SAS atau imputasi statistik otomatis. Pilihan analisis nyata harus mengikuti desain penelitian dan asumsi yang dapat dipertanggungjawabkan.</footer>
  </section>
}
