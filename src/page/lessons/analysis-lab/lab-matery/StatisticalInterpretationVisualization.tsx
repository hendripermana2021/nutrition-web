import { useId, useState, type ReactNode } from 'react'

/**
 * Research Academy — Interpretasi Statistik.
 * React + TypeScript + Tailwind CSS; tanpa backend atau pustaka grafik.
 * Semua contoh adalah simulasi. Inferensi mean dalam lab memakai pendekatan
 * normal dua sampel independen dengan SD diketahui, bukan model penelitian nyata.
 */
type Tab='effect'|'pvalue'|'coverage'|'practical'|'ratio'|'report'|'quiz'
const tabs:{id:Tab;label:string}[]=[
  {id:'effect',label:'Ukuran efek & IK'},
  {id:'pvalue',label:'Memahami nilai-p'},
  {id:'coverage',label:'Simulasi confidence interval'},
  {id:'practical',label:'Signifikansi vs relevansi'},
  {id:'ratio',label:'OR, RR & perbedaan'},
  {id:'report',label:'Latihan interpretasi hasil'},
  {id:'quiz',label:'Kuis'},
]
const fmt=(x:number,d=2)=>Number.isFinite(x)?x.toLocaleString('id-ID',{minimumFractionDigits:d,maximumFractionDigits:d}):'—'
const pFmt=(p:number)=>p<.001?'< 0,001':fmt(p,3)
const normalPDF=(z:number)=>Math.exp(-z*z/2)/Math.sqrt(2*Math.PI)
/** Upper tail through erfc approximation; avoids 1-CDF cancellation. */
function tail(z:number){
  const x=Math.abs(z)/Math.sqrt(2),t=1/(1+.3275911*x)
  const upper=.5*(((((1.061405429*t-1.453152027)*t)+1.421413741)*t-.284496736)*t+.254829592)*t*Math.exp(-x*x)
  return z===0?.5:z>0?upper:1-upper
}
function critical(level:number){
  let lo=0,hi=8
  for(let i=0;i<65;i++){const m=(lo+hi)/2;if(tail(m)>(1-level)/2)lo=m;else hi=m}
  return (lo+hi)/2
}
type Estimate={estimate:number;lo:number;hi:number;se:number;z:number;p:number}
function difference(estimate:number,n:number,sd:number,level=.95):Estimate{
  const se=sd*Math.sqrt(2/n),z=estimate/se,margin=critical(level)*se
  return {estimate,se,z,p:Math.min(1,2*tail(Math.abs(z))),lo:estimate-margin,hi:estimate+margin}
}
function rng(seed:number){
  let state=seed>>>0
  return ()=>{state=(Math.imul(1664525,state)+1013904223)>>>0;return(state+.5)/4294967296}
}
function coverageSample(seed:number,n:number,level:number,truth=2,count=60){
  const random=rng(seed),se=12*Math.sqrt(2/n)
  return Array.from({length:count},(_,i)=>{
    const z=Math.sqrt(-2*Math.log(random()))*Math.cos(2*Math.PI*random())
    const e=difference(truth+se*z,n,12,level)
    return {...e,id:i+1,covered:e.lo<=truth&&e.hi>=truth}
  })
}
function ratioSummary(a:number,n1:number,c:number,n0:number){
  const p1=a/n1,p0=c/n0,b=n1-a,d=n0-c,rr=p0>0?p1/p0:NaN,or=b*c>0?a*d/(b*c):NaN
  return {p1,p0,rd:p1-p0,rr,or,a,b,c,d}
}
function probabilityFromOR(or:number,p0:number){return or*p0/(1-p0+or*p0)}
const card='rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6 dark:border-slate-700 dark:bg-slate-900'
const button='rounded-xl border border-slate-200 px-3 py-2 text-sm font-medium transition hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal-600 dark:border-slate-700 dark:hover:bg-slate-800'
const input='w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-950'
const td='border-b border-slate-200 px-3 py-3 text-left align-top dark:border-slate-700'
const teal='#0d9488',orange='#d97706',violet='#7c3aed',blue='#2563eb'
function Panel({title,subtitle,children}:{title:string;subtitle?:string;children:ReactNode}){return <section className={card}><h3 className="text-lg font-semibold tracking-tight">{title}</h3>{subtitle&&<p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{subtitle}</p>}<div className="mt-5 space-y-4">{children}</div></section>}
function Metric({label,value,detail}:{label:string;value:string;detail?:string}){return <div className="min-w-0 rounded-xl bg-slate-50 p-3 dark:bg-slate-800"><p className="text-xs text-slate-500 dark:text-slate-400">{label}</p><p className="mt-1 break-words text-xl font-semibold tabular-nums sm:text-2xl">{value}</p>{detail&&<p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">{detail}</p>}</div>}
function Note({children,warning=false}:{children:ReactNode;warning?:boolean}){return <div className={'rounded-xl border p-3 text-sm leading-relaxed '+(warning?'border-amber-200 bg-amber-50 text-amber-950 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-100':'border-teal-200 bg-teal-50 text-teal-950 dark:border-teal-900 dark:bg-teal-950/40 dark:text-teal-100')}>{children}</div>}
function Slider({label,value,min,max,step=1,onChange}:{label:string;value:number;min:number;max:number;step?:number;onChange:(v:number)=>void}){return <label className="block"><span className="mb-2 flex justify-between gap-3 text-sm"><span>{label}</span><strong className="tabular-nums">{fmt(value,step<1?1:0)}</strong></span><input type="range" className="w-full cursor-pointer accent-teal-600" min={min} max={max} step={step} value={value} onChange={e=>onChange(Number(e.target.value))}/><span className="flex justify-between text-xs text-slate-500"><span>{min}</span><span>{max}</span></span></label>}
function Choice({selected,children,onClick}:{selected:boolean;children:ReactNode;onClick:()=>void}){return <button type="button" aria-pressed={selected} className={button+(selected?' !border-teal-600 !bg-teal-50 !text-teal-800 dark:!bg-teal-950 dark:!text-teal-200':'')} onClick={onClick}>{children}</button>}
function Legend({color,children}:{color:string;children:ReactNode}){return <span className="inline-flex items-center gap-2 text-xs"><span className="h-3 w-3 rounded-sm" style={{background:color}}/>{children}</span>}
type IntervalRow={label:string;estimate:number;lo:number;hi:number;color?:string}
function Forest({rows,nullValue=0,threshold,log=false,axisLabel='Selisih mean (poin)'}:{rows:IntervalRow[];nullValue?:number;threshold?:number;log?:boolean;axisLabel?:string}){
  const tr=(v:number)=>log?Math.log(v):v,inv=(v:number)=>log?Math.exp(v):v
  const values=[tr(nullValue),...rows.flatMap(r=>[tr(r.lo),tr(r.hi),tr(r.estimate)]),...(threshold!==undefined?[tr(-threshold),tr(threshold)]:[])]
  const lo=Math.min(...values),hi=Math.max(...values),pad=Math.max(log ? .08 : .2,(hi-lo)*.12),min=lo-pad,max=hi+pad
  const x=(v:number)=>38+(tr(v)-min)/(max-min)*484,h=rows.length*61+55
  return <div className="rounded-xl border border-slate-200 p-2 sm:p-3 dark:border-slate-700"><svg viewBox={'0 0 560 '+h} className="w-full text-slate-500 dark:text-slate-400" role="img" aria-label={'Forest plot '+axisLabel}>
    {threshold!==undefined&&<rect x={x(-threshold)} y="9" width={x(threshold)-x(-threshold)} height={h-50} fill={violet} opacity=".10"/>}
    <line x1={x(nullValue)} x2={x(nullValue)} y1="9" y2={h-41} stroke="currentColor" strokeDasharray="5 4" strokeWidth="1.5"/>
    {rows.map((r,i)=>{const y=28+i*61,c=r.color??teal;return <g key={r.label}><text x="38" y={y-7} fill="currentColor" fontSize="12">{r.label}</text><line x1={x(r.lo)} x2={x(r.hi)} y1={y+13} y2={y+13} stroke={c} strokeWidth="2.7"/>{[r.lo,r.hi].map((v,j)=><line key={j} x1={x(v)} x2={x(v)} y1={y+7} y2={y+19} stroke={c} strokeWidth="2"/>)}<circle cx={x(r.estimate)} cy={y+13} r="5.5" fill={c} stroke="#fff" strokeWidth="1.2"><title>{fmt(r.estimate)+' ['+fmt(r.lo)+' – '+fmt(r.hi)+']'}</title></circle></g>})}
    <line x1="38" x2="522" y1={h-40} y2={h-40} stroke="currentColor" opacity=".4"/>
    {Array.from({length:5},(_,i)=>{const v=min+(max-min)*i/4;return <text key={i} x={x(inv(v))} y={h-24} textAnchor="middle" fill="currentColor" fontSize="11">{fmt(inv(v),log?2:1)}</text>})}<text x="280" y={h-6} textAnchor="middle" fontSize="11" fill="currentColor">{axisLabel}</text>
  </svg><div className="flex flex-wrap gap-3 px-1 pb-1"><span className="text-xs text-slate-500">Titik = estimasi; garis = interval; garis putus-putus = nilai tanpa asosiasi ({nullValue})</span>{threshold!==undefined&&<Legend color={violet}>Zona |efek| &lt; ambang ilustratif</Legend>}</div></div>
}
function EffectLab(){
  const [delta,setDelta]=useState(-3),[n,setN]=useState(100),[sd,setSD]=useState(12),[level,setLevel]=useState(.95)
  const e=difference(delta,n,sd,level),compare=[20,100,500].map(k=>({label:'n='+k+' per kelompok',...difference(delta,k,sd,level),color:k===100?blue:teal}))
  return <Panel title="Ukuran efek, ketidakpastian, dan jumlah sampel" subtitle="Contoh perbandingan skor pola makan antara kelompok merawat dan kelompok acuan tidak merawat. Selisih teramati ditahan tetap saat parameter lain diubah.">
    <div className="grid gap-4 sm:grid-cols-2"><Slider label="Selisih mean teramati (poin)" value={delta} min={-12} max={12} step={.5} onChange={setDelta}/><Slider label="Jumlah peserta per kelompok" value={n} min={20} max={500} step={20} onChange={setN}/><Slider label="SD diketahui per kelompok (poin)" value={sd} min={4} max={24} onChange={setSD}/><div><p className="mb-2 text-sm">Tingkat confidence interval</p><div className="flex gap-2">{[.90,.95,.99].map(v=><Choice key={v} selected={level===v} onClick={()=>setLevel(v)}>{Math.round(v*100)}%</Choice>)}</div></div></div>
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4"><Metric label="Selisih mean" value={fmt(delta)} detail="Merawat − tidak merawat"/><Metric label="Standard error" value={fmt(e.se)} detail="SD × √(2/n)"/><Metric label={'IK '+Math.round(level*100)+'%'} value={fmt(e.lo)+' s.d. '+fmt(e.hi)}/><Metric label="Nilai-p dua sisi" value={pFmt(e.p)} detail="H₀: selisih = 0"/></div>
    <Forest rows={[{label:'Estimasi saat ini',...e,color:blue}]}/>
    <p className="text-sm font-semibold">Bandingkan tiga ukuran sampel, dengan efek teramati dan SD yang sama:</p>
    <Forest rows={compare}/>
    <Note>Selisih {fmt(delta)} poin menunjukkan arah dan besar asosiasi teramati. {e.lo<=0&&e.hi>=0?'Interval mencakup nol, sehingga data juga kompatibel dengan tidak adanya selisih dalam model ini.':'Interval tidak mencakup nol pada tingkat yang dipilih.'} Sampel lebih besar dapat memperkecil SE, tetapi tidak otomatis menghilangkan bias atau meningkatkan relevansi praktis. Asumsi ilustrasi: dua sampel independen, SD populasi sama dan diketahui, pendekatan normal.</Note>
  </Panel>
}
function PValueLab(){
  const [z,setZ]=useState(1.8),[alpha,setAlpha]=useState(.05)
  const p=2*tail(Math.abs(z)),c=critical(1-alpha),bound=4.5,x=(v:number)=>35+(v+bound)/(2*bound)*490,y=(v:number)=>178-v/.42*143
  const curve=Array.from({length:181},(_,i)=>-bound+2*bound*i/180)
  const tailPath=(lo:number,hi:number)=>'M '+x(lo)+' 178 '+Array.from({length:65},(_,i)=>{const v=lo+(hi-lo)*i/64;return 'L '+x(v)+' '+y(normalPDF(v))}).join(' ')+' L '+x(hi)+' 178 Z'
  const az=Math.abs(z)
  return <Panel title="Nilai-p adalah probabilitas hasil setidaknya seekstrem yang diamati, di bawah H₀" subtitle="Uji dua sisi berbasis normal baku; statistik uji z diukur dalam satuan standard error dari nilai nol.">
    <Slider label="Statistik uji z (estimasi / SE)" value={z} min={-4} max={4} step={.1} onChange={setZ}/>
    <div className="flex flex-wrap gap-2">{[.01,.05,.10].map(a=><Choice key={a} selected={alpha===a} onClick={()=>setAlpha(a)}>α = {fmt(a,2)}</Choice>)}</div>
    <svg viewBox="0 0 560 228" className="w-full text-slate-500" role="img" aria-label={'Distribusi nol normal baku, statistik z '+fmt(z)+', p dua sisi '+pFmt(p)}>
      <path d={tailPath(-bound,-az)} fill={orange} opacity=".55"/><path d={tailPath(az,bound)} fill={orange} opacity=".55"/>
      <polyline points={curve.map(v=>x(v)+','+y(normalPDF(v))).join(' ')} stroke={teal} strokeWidth="2.5" fill="none"/>
      {[-c,c].map((v,i)=><line key={i} x1={x(v)} x2={x(v)} y1="19" y2="178" stroke={violet} strokeWidth="1.5" strokeDasharray="5 4"/>)}
      {[-az,az].map((v,i)=><line key={i} x1={x(v)} x2={x(v)} y1={y(normalPDF(v))} y2="178" stroke={orange} strokeWidth="2"/>)}
      <line x1="35" x2="525" y1="178" y2="178" stroke="currentColor"/>
      {[-4,-3,-2,-1,0,1,2,3,4].map(v=><text key={v} x={x(v)} y="196" textAnchor="middle" fontSize="11" fill="currentColor">{v}</text>)}
      <text x="280" y="219" textAnchor="middle" fontSize="12" fill="currentColor">Statistik uji di bawah H₀</text>
    </svg>
    <div className="flex flex-wrap gap-3"><Legend color={orange}>Kedua ekor (nilai-p)</Legend><Legend color={violet}>Batas kritis α</Legend></div>
    <div className="grid grid-cols-2 gap-2"><Metric label="Nilai-p dua sisi" value={pFmt(p)}/><Metric label={'Keputusan pada α='+fmt(alpha,2)} value={p<=alpha?'Tolak H₀':'Belum menolak H₀'}/></div>
    <Note>Di bawah H₀ dan asumsi model, peluang memperoleh statistik dengan |z| setidaknya {fmt(az,1)} adalah {pFmt(p)}. Ini bukan probabilitas bahwa H₀ benar, bukan peluang hasil terjadi karena kebetulan, dan bukan ukuran besar atau pentingnya efek. Ambang α harus ditentukan sebelum membaca hasil.</Note>
  </Panel>
}
function CoverageLab(){
  const [n,setN]=useState(80),[level,setLevel]=useState(.95),[seed,setSeed]=useState(930),truth=2
  const samples=coverageSample(seed,n,level,truth,60),covered=samples.filter(s=>s.covered).length
  const lo=Math.min(truth,...samples.map(s=>s.lo)),hi=Math.max(truth,...samples.map(s=>s.hi)),pad=(hi-lo)*.07,x=(v:number)=>38+(v-lo+pad)/(hi-lo+2*pad)*484
  return <Panel title="Apa arti confidence interval 95%?" subtitle="Dalam dunia simulasi, selisih mean populasi diketahui = 2 poin. Sebanyak 60 studi virtual independen dihasilkan melalui distribusi sampling normal.">
    <Slider label="n per kelompok dalam setiap studi" value={n} min={20} max={500} step={20} onChange={setN}/>
    <div className="flex flex-wrap gap-2">{[.90,.95,.99].map(v=><Choice key={v} selected={level===v} onClick={()=>setLevel(v)}>{Math.round(v*100)}%</Choice>)}<button type="button" className={button} onClick={()=>setSeed(s=>s+1)}>Ulangi 60 studi</button></div>
    <div className="grid grid-cols-3 gap-2"><Metric label="Memuat nilai benar" value={String(covered)}/><Metric label="Tidak memuat" value={String(60-covered)}/><Metric label="Coverage simulasi" value={fmt(covered/60*100,1)+'%'}/></div>
    <svg viewBox="0 0 560 440" className="w-full text-slate-500" role="img" aria-label={covered+' dari 60 interval memuat nilai populasi yang benar'}>
      <line x1={x(truth)} x2={x(truth)} y1="16" y2="398" stroke={violet} strokeWidth="2" strokeDasharray="4 3"/>
      {samples.map((s,i)=>{const y=22+i*6.2,c=s.covered?teal:orange;return <g key={s.id}><line x1={x(s.lo)} x2={x(s.hi)} y1={y} y2={y} stroke={c} strokeWidth="1.7"/><circle cx={x(s.estimate)} cy={y} r="2.4" fill={c}><title>Studi {s.id}: {fmt(s.estimate)} [{fmt(s.lo)}–{fmt(s.hi)}]</title></circle></g>})}
      <line x1="38" x2="522" y1="402" y2="402" stroke="currentColor" opacity=".4"/>
      {Array.from({length:5},(_,i)=>{const v=lo-pad+(hi-lo+2*pad)*i/4;return <text key={i} x={x(v)} y="421" fontSize="11" textAnchor="middle" fill="currentColor">{fmt(v,1)}</text>})}<text x={x(truth)} y="12" textAnchor="middle" fontSize="10" fill={violet}>Nilai benar = 2</text>
    </svg>
    <div className="flex flex-wrap gap-3"><Legend color={teal}>Memuat nilai benar</Legend><Legend color={orange}>Tidak memuat</Legend><Legend color={violet}>Nilai parameter tetap</Legend></div>
    <Note>Dalam pengulangan yang sangat banyak, prosedur interval {Math.round(level*100)}% ini mencakup parameter benar sekitar {Math.round(level*100)}% jika asumsi berlaku. Proporsi 60 studi dapat berbeda karena variasi acak. Untuk satu interval yang sudah dihitung, parameter tetap: interval memuat atau tidak memuatnya; bukan probabilitas parameter berada di dalam interval itu.</Note>
  </Panel>
}
const cases=[
  {label:'A · Efek kecil, presisi',estimate:.7,lo:.3,hi:1.1,color:teal},
  {label:'B · Efek besar, tidak presisi',estimate:4,lo:-1.2,hi:9.2,color:orange},
  {label:'C · Efek besar, presisi',estimate:4.8,lo:3.5,hi:6.1,color:blue},
  {label:'D · Dekat nol, presisi',estimate:.1,lo:-.6,hi:.8,color:violet},
]
function PracticalLab(){
  const [threshold,setThreshold]=useState(3)
  return <Panel title="Signifikan secara statistik belum tentu penting secara praktis" subtitle="Empat contoh selisih mean dan interval 95%; ambang manfaat praktis ±Δ di sini murni ilustratif dan tidak berasal dari instrumen klinis tervalidasi.">
    <Slider label="Ambang relevansi praktis |Δ| (poin)" value={threshold} min={1} max={5} step={.5} onChange={setThreshold}/>
    <Forest rows={cases} threshold={threshold}/>
    <div className="overflow-x-auto"><table className="w-full min-w-[580px] text-sm"><thead className="bg-slate-100 dark:bg-slate-800"><tr>{['Skenario','Estimasi [IK 95%]','Nol dalam IK?','Terhadap ambang'].map(v=><th key={v} className={td}>{v}</th>)}</tr></thead><tbody>{cases.map(r=><tr key={r.label}><th scope="row" className={td}>{r.label}</th><td className={td+' whitespace-nowrap'}>{fmt(r.estimate,1)} [{fmt(r.lo,1)} – {fmt(r.hi,1)}]</td><td className={td}>{r.lo<=0&&r.hi>=0?'Ya':'Tidak'}</td><td className={td}>{r.lo>=threshold?'Seluruh IK ≥ Δ':r.hi<=-threshold?'Seluruh IK ≤ −Δ':r.lo>-threshold&&r.hi<threshold?'Seluruh IK di zona kecil':'IK melintasi batas relevansi'}</td></tr>)}</tbody></table></div>
    <Note>Contoh A dapat signifikan tetapi efek kecil; contoh B masih mencakup efek besar dan nol sehingga tidak dapat dinyatakan tidak ada hubungan. Contoh D memperlihatkan estimasi dekat nol yang presisi. Klaim ekuivalensi formal memerlukan batas yang ditetapkan sebelumnya, desain dan metode uji ekuivalensi yang tepat; mengubah ambang setelah melihat hasil tidak membuktikan ekuivalensi.</Note>
  </Panel>
}
function RatioLab(){
  const [n1,setN1]=useState(100),[n0,setN0]=useState(100),[a,setA]=useState(30),[c,setC]=useState(20),[or,setOR]=useState(2),[base,setBase]=useState(20)
  const r=ratioSummary(a,n1,c,n0),p0=base/100,p1=probabilityFromOR(or,p0)
  const changeN=(n:number,group:0|1)=>{if(group===1){setN1(n);setA(v=>Math.min(v,n-1))}else{setN0(n);setC(v=>Math.min(v,n-1))}}
  return <div className="space-y-4"><Panel title="Perbandingan ukuran relatif dan absolut" subtitle="Studi kohort hipotetis dua kelompok dengan outcome biner yang sama selama periode tetap. Tidak ada asumsi kausal.">
    <div className="grid gap-4 sm:grid-cols-2"><Slider label="Jumlah kelompok terpapar" value={n1} min={50} max={200} step={10} onChange={v=>changeN(v,1)}/><Slider label="Jumlah kelompok acuan" value={n0} min={50} max={200} step={10} onChange={v=>changeN(v,0)}/><Slider label="Outcome pada terpapar" value={a} min={1} max={n1-1} onChange={setA}/><Slider label="Outcome pada acuan" value={c} min={1} max={n0-1} onChange={setC}/></div>
    <div className="overflow-x-auto"><table className="w-full min-w-[350px] text-sm"><thead className="bg-slate-100 dark:bg-slate-800"><tr>{['Kelompok','Outcome +','Outcome −','Total'].map(v=><th key={v} className={td}>{v}</th>)}</tr></thead><tbody><tr><th className={td}>Terpapar</th><td className={td}>{r.a}</td><td className={td}>{r.b}</td><td className={td}>{n1}</td></tr><tr><th className={td}>Acuan</th><td className={td}>{r.c}</td><td className={td}>{r.d}</td><td className={td}>{n0}</td></tr></tbody></table></div>
    {[{label:'Terpapar',n:a,d:n1,p:r.p1,color:teal},{label:'Acuan',n:c,d:n0,p:r.p0,color:violet}].map(g=><div key={g.label}><div className="flex justify-between text-sm"><span>{g.label}</span><strong>{g.n}/{g.d} ({fmt(g.p*100,1)}%)</strong></div><div className="mt-1 h-4 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800"><div className="h-full rounded-full" style={{width:g.p*100+'%',background:g.color}}/></div></div>)}
    <div className="grid grid-cols-1 gap-2 sm:grid-cols-3"><Metric label="Risk difference" value={fmt(100*r.rd,1)+' poin %'} detail="p₁ − p₀"/><Metric label="Risk ratio" value={fmt(r.rr)} detail="p₁ / p₀"/><Metric label="Odds ratio" value={fmt(r.or)} detail="(a/b) / (c/d)"/></div>
    <Note>RR {fmt(r.rr)} membandingkan risiko selama periode yang ditentukan. OR {fmt(r.or)} membandingkan odds, bukan risiko. Perbedaan absolut {fmt(100*r.rd,1)} poin persentase menunjukkan besarnya selisih proporsi. Pada studi potong lintang, proporsi masing-masing kelompok biasanya prevalensi dan rasionya prevalence ratio, bukan risk ratio. Ukuran di sini kasar, tanpa interval atau penyesuaian.</Note>
  </Panel><Panel title="OR yang sama dapat memberi perubahan probabilitas berbeda" subtitle="Atur OR dan probabilitas acuan. Konversi aljabar ini mengasumsikan OR berlaku pada strata yang sama.">
    <div className="grid gap-3 sm:grid-cols-2"><Slider label="Odds ratio" value={or} min={.2} max={5} step={.1} onChange={setOR}/><Slider label="Probabilitas acuan (%)" value={base} min={5} max={90} step={5} onChange={setBase}/></div>
    {[{l:'Acuan',v:p0},{l:'Pembanding',v:p1}].map(g=><div key={g.l}><div className="flex justify-between text-sm"><span>{g.l}</span><strong>{fmt(g.v*100,1)}%</strong></div><div className="mt-1 h-3 rounded-full bg-slate-100 dark:bg-slate-800"><div className="h-full rounded-full bg-teal-600" style={{width:g.v*100+'%'}}/></div></div>)}
    <div className="grid grid-cols-2 gap-2"><Metric label="OR" value={fmt(or)}/><Metric label="Selisih probabilitas" value={fmt((p1-p0)*100,1)+' poin %'}/></div>
    <Note>OR = 2 tidak berarti probabilitas pasti dua kali lipat. Perubahan probabilitas tergantung nilai awal: p₁ = OR × p₀ / (1 − p₀ + OR × p₀).</Note>
  </Panel></div>
}
const reports=[
  {id:'uncertain',name:'OR adjusted, interval melintasi 1',measure:'aOR',estimate:1.4,lo:.9,hi:2.1,ref:1,log:true,unit:'odds ratio',context:'Hubungan waktu merawat tinggi (vs rendah) dengan kategori pola makan tertentu, disesuaikan dengan usia dan status sosial ekonomi.',correct:'Odds outcome diestimasi 1,4 kali pada kelompok waktu merawat tinggi dibanding kelompok rendah, pada kovariat model yang sama. IK 95% 0,9–2,1 mencakup nilai 1; data kompatibel dengan odds sedikit lebih rendah maupun lebih tinggi. Estimasi bersyarat dan belum membuktikan kausalitas.',wrong:'Tidak ada hubungan karena interval melintasi 1.'},
  {id:'small',name:'β kecil dengan interval sempit',measure:'β',estimate:-.4,lo:-.6,hi:-.2,ref:0,log:false,unit:'poin/jam',context:'Regresi linear skor pola makan terhadap waktu merawat (jam/hari), adjusted usia.',correct:'Tambahan satu jam merawat per hari berasosiasi dengan skor 0,4 poin lebih rendah pada usia sama (IK 95% −0,6 sampai −0,2 poin). Interval tidak mencakup nol, tetapi pentingnya 0,4 poin perlu dinilai menurut skala dan konteks.',wrong:'Waktu merawat terbukti menyebabkan perburukan pola makan yang penting secara klinis.'},
  {id:'ratio',name:'RR dengan interval di atas 1',measure:'RR',estimate:1.25,lo:1.05,hi:1.49,ref:1,log:true,unit:'risk ratio',context:'Studi kohort hipotetis; kelompok A dibanding kelompok B selama satu tahun.',correct:'Risiko outcome selama satu tahun di kelompok A diperkirakan 25% lebih tinggi daripada B (RR 1,25; IK 95% 1,05–1,49). Perbedaan risiko absolut memerlukan risiko acuan. Desain observasional dan bias membatasi kesimpulan kausal.',wrong:'Sebanyak 25% seluruh peserta pasti mengalami outcome.'},
] as const
function ReportLab(){
  const [idx,setIdx]=useState(0),[answer,setAnswer]=useState<number|null>(null),r=reports[idx],correctIndex=idx===1?0:1
  return <Panel title="Belajar menulis interpretasi hasil penelitian" subtitle="Contoh output sintetis yang menyerupai pelaporan epidemiologi gizi. Pilih interpretasi yang tepat.">
    <label className="block text-sm">Pilih contoh output<select className={input+' mt-1'} value={idx} onChange={e=>{setIdx(Number(e.target.value));setAnswer(null)}}>{reports.map((r,i)=><option value={i} key={r.id}>{r.name}</option>)}</select></label>
    <p className="text-sm leading-relaxed">{r.context}</p>
    <div className="grid grid-cols-2 gap-2"><Metric label={r.measure} value={fmt(r.estimate)} detail={r.unit}/><Metric label="IK 95%" value={fmt(r.lo)+' s.d. '+fmt(r.hi)}/></div>
    <Forest rows={[{label:r.measure,estimate:r.estimate,lo:r.lo,hi:r.hi,color:teal}]} nullValue={r.ref} log={r.log} axisLabel={r.log?'Rasio (skala log)':'Koefisien (poin per jam)'}/>
    <div className="grid gap-2">{(correctIndex===0?[r.correct,r.wrong]:[r.wrong,r.correct]).map((v,i)=><Choice key={i} selected={answer===i} onClick={()=>setAnswer(i)}>{v}</Choice>)}</div>
    {answer!==null&&<Note warning={answer!==correctIndex}><strong>{answer===correctIndex?'Benar!':'Belum tepat.'}</strong> {r.correct}</Note>}
    <div className="rounded-xl bg-slate-50 p-4 text-sm dark:bg-slate-800"><strong>Checklist interpretasi</strong><ol className="mt-2 list-decimal space-y-1 pl-5"><li>Tentukan outcome, populasi, kelompok acuan, dan satuan.</li><li>Sebutkan arah dan besarnya estimasi serta interval.</li><li>Jelaskan arti praktis tanpa hanya membaca nilai-p.</li><li>Catat asumsi, bias, perancu, missing, dan analisis eksploratif atau pengujian berganda.</li><li>Batasi kesimpulan sesuai rancangan; asosiasi tidak otomatis kausal.</li></ol></div>
  </Panel>
}
const questions=[
  {q:'Nilai-p 0,03 berarti apa?',options:['Peluang H₀ benar sebesar 3%','Dengan H₀ dan asumsi model, probabilitas hasil setidaknya seekstrem yang diamati sebesar 3%','Efek pasti besar'],a:1,why:'Nilai-p adalah probabilitas ekor distribusi statistik uji di bawah hipotesis nol.'},
  {q:'IK 95% untuk OR adalah 0,9–2,1. Apa kesimpulan paling tepat?',options:['Tidak ada hubungan','OR pasti 1','Masih kompatibel dengan odds lebih rendah maupun lebih tinggi, termasuk nilai nol asosiasi 1'],a:2,why:'Interval memuat nilai 1 dan berbagai besaran yang tidak nol; ketidakpastian harus disampaikan.'},
  {q:'Jika ukuran sampel naik sementara efek dan SD tetap, apa yang terjadi dalam simulasi dua mean?',options:['SE mengecil','Bias pasti hilang','Efek otomatis membesar'],a:0,why:'SE berbanding terbalik dengan akar ukuran sampel; bias tidak otomatis hilang.'},
  {q:'OR 2 berarti apa?',options:['Probabilitas pasti dua kali lipat','Odds pada kelompok pembanding dua kali odds acuan','Risiko naik 200 poin persentase'],a:1,why:'Odds p/(1−p) berbeda dari probabilitas p.'},
  {q:'Apa arti prosedur confidence interval 95%?',options:['Parameter di setiap interval memiliki peluang 95%','Semua 20 interval pasti tepat 19 yang memuat nilai benar','Pada pengulangan jangka panjang sekitar 95% interval memuat parameter jika asumsi berlaku'],a:2,why:'Coverage adalah sifat prosedur repeated sampling, bukan probabilitas parameter tetap di interval yang telah diamati.'},
  {q:'Nilai-p kecil pada efek sangat kecil. Apakah efek pasti penting secara praktis?',options:['Tidak; periksa ukuran efek dan konteks','Ya','Ya jika n besar'],a:0,why:'Signifikansi statistik berbeda dari relevansi praktis.'},
]
function QuizLab(){const [answers,setAnswers]=useState<Record<number,number>>({}),id=useId();return <Panel title="Kuis interpretasi"><div className="flex items-center justify-between gap-2"><strong className="text-teal-700 dark:text-teal-300">Benar: {questions.filter((q,i)=>answers[i]===q.a).length}/{questions.length}</strong><button type="button" className={button} onClick={()=>setAnswers({})}>Ulangi</button></div>{questions.map((q,i)=><fieldset key={i} className="space-y-2 rounded-xl border border-slate-200 p-3 dark:border-slate-700"><legend className="px-1 text-sm font-semibold">{i+1}. {q.q}</legend>{q.options.map((o,j)=><label key={j} className={'flex cursor-pointer items-start gap-2 rounded-lg p-2 text-sm '+(answers[i]===j?'bg-teal-50 dark:bg-teal-950':'hover:bg-slate-50 dark:hover:bg-slate-800')}><input type="radio" name={id+'-'+i} checked={answers[i]===j} onChange={()=>setAnswers(a=>({...a,[i]:j}))} className="mt-1 accent-teal-600"/>{o}</label>)}{answers[i]!==undefined&&<Note warning={answers[i]!==q.a}><strong>{answers[i]===q.a?'Benar!':'Belum tepat.'}</strong> {q.why}</Note>}</fieldset>)}</Panel>}
export default function StatisticalInterpretationVisualization(){
  const [tab,setTab]=useState<Tab>('effect')
  const panels:Record<Tab,ReactNode>={effect:<EffectLab/>,pvalue:<PValueLab/>,coverage:<CoverageLab/>,practical:<PracticalLab/>,ratio:<RatioLab/>,report:<ReportLab/>,quiz:<QuizLab/>}
  return <section aria-label="Laboratorium Interpretasi Statistik" className="my-8 space-y-5 text-slate-900 dark:text-slate-100">
    <header className="rounded-2xl border border-teal-200 bg-teal-50 p-5 sm:p-6 dark:border-teal-900 dark:bg-teal-950/50"><p className="text-xs font-semibold uppercase tracking-wider text-teal-700 dark:text-teal-300">Interactive Statistics Lab</p><h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">Interpretasi Statistik</h2><p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">Pelajari bagaimana angka statistik menjadi jawaban penelitian: besar asosiasi, arah, ketidakpastian, nilai-p, serta relevansi praktis.</p></header>
    <nav aria-label="Bagian laboratorium" className="flex flex-wrap gap-2">{tabs.map(t=><Choice key={t.id} selected={tab===t.id} onClick={()=>setTab(t.id)}>{t.label}</Choice>)}</nav>
    {panels[tab]}<p className="text-xs text-slate-500 dark:text-slate-400">Semua nilai dan data bersifat ilustratif. Tidak merepresentasikan hasil penelitian nyata, rekomendasi klinis, atau bukti kausalitas.</p>
  </section>
}
