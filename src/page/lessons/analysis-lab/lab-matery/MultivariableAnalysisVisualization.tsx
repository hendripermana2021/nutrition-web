import { useId, useState, type ReactNode } from 'react'

/**
 * Research Academy — Analisis Multivariabel
 * React + TypeScript + Tailwind CSS. Tidak membutuhkan backend/chart library.
 * Seluruh data dan persamaan simulasi bersifat edukatif, bukan temuan penelitian.
 */

type Tab = 'confounding' | 'model' | 'covariates' | 'collinearity' | 'interaction' | 'families' | 'quiz'
type Person = { care: number; age: number; score: number; proxy: number }
type Fit = { beta: number[]; se: number[]; ci: [number, number][]; r2: number; adjustedR2: number; n: number; critical: number }
const tabs: { id: Tab; label: string }[] = [
  { id:'confounding', label:'Simulasi perancu' },
  { id:'model', label:'Model & koefisien' },
  { id:'covariates', label:'Pemilihan kovariat' },
  { id:'collinearity', label:'Kolinearitas' },
  { id:'interaction', label:'Interaksi' },
  { id:'families', label:'Jenis regresi' },
  { id:'quiz', label:'Latihan' },
]
const fmt=(x:number,d=2)=>Number.isFinite(x)?x.toLocaleString('id-ID',{minimumFractionDigits:d,maximumFractionDigits:d}):'—'
const mean=(a:number[])=>a.reduce((s,x)=>s+x,0)/a.length
const dot=(a:number[],b:number[])=>a.reduce((s,x,i)=>s+x*b[i],0)
const sumsq=(a:number[])=>dot(a,a)
const sd=(a:number[])=>Math.sqrt(a.reduce((s,x)=>s+(x-mean(a))**2,0)/(a.length-1))
const corr=(a:number[],b:number[])=>dot(a.map(x=>x-mean(a)),b.map(x=>x-mean(b)))/((a.length-1)*sd(a)*sd(b))
function rng(seed:number) {
  let state=seed>>>0
  return ()=>{state=(Math.imul(1664525,state)+1013904223)>>>0;return (state+.5)/4294967296}
}
function makeData(n:number,confounding:number,noise:number,proxyNoise=1):Person[] {
  const r=rng(31852)
  return Array.from({length:n},()=>{
    const age=60+25*r()
    const care=5+confounding*(age-72.5)/12.5+2.8*(r()-.5)
    const score=65-.9*(care-5)-.8*(age-72.5)+noise*(r()-.5)*Math.sqrt(12)
    const proxy=care+proxyNoise*(r()-.5)*Math.sqrt(12)
    return {age,care,score,proxy}
  })
}
/** OLS lewat dekomposisi QR (modified Gram-Schmidt), termasuk intercept.
 * Standard error klasik; CI 95% menggunakan pendekatan kuantil t (df >= 76 pada lab).
 * Model yang tidak full rank ditolak.
 */
function fitOLS(y:number[], predictors:number[][]):Fit|null {
  const n=y.length,cols=[Array(n).fill(1) as number[],...predictors],p=cols.length
  if(n<=p||cols.some(c=>c.length!==n||c.some(x=>!Number.isFinite(x)))||y.some(x=>!Number.isFinite(x)))return null
  const q:number[][]=[],r=Array.from({length:p},()=>Array(p).fill(0) as number[])
  for(let j=0;j<p;j++){
    let v=[...cols[j]]
    for(let i=0;i<j;i++){
      r[i][j]=dot(q[i],v)
      v=v.map((x,k)=>x-r[i][j]*q[i][k])
    }
    r[j][j]=Math.sqrt(sumsq(v))
    if(r[j][j]<1e-9*Math.max(1,Math.sqrt(sumsq(cols[j]))))return null
    q.push(v.map(x=>x/r[j][j]))
  }
  const solve=(rhs:number[])=>{
    const b=Array(p).fill(0) as number[]
    for(let i=p-1;i>=0;i--){
      let v=rhs[i]
      for(let j=i+1;j<p;j++)v-=r[i][j]*b[j]
      b[i]=v/r[i][i]
    }
    return b
  }
  const beta=solve(q.map(c=>dot(c,y)))
  const residual=y.map((v,i)=>v-cols.reduce((s,c,j)=>s+beta[j]*c[i],0))
  const rss=sumsq(residual),tss=sumsq(y.map(x=>x-mean(y))),df=n-p
  const invColumns=Array.from({length:p},(_,j)=>solve(Array.from({length:p},(_,i)=>i===j?1:0)))
  const se=beta.map((_,i)=>Math.sqrt(rss/df*invColumns.reduce((s,c)=>s+c[i]**2,0)))
  const z=1.95996398454
  const critical=z+(z**3+z)/(4*df)+(5*z**5+16*z**3+3*z)/(96*df**2)
  const ci=beta.map((b,i):[number,number]=>[b-critical*se[i],b+critical*se[i]])
  const r2=tss>0?1-rss/tss:NaN
  return {beta,se,ci,r2,adjustedR2:1-(1-r2)*(n-1)/df,n,critical}
}
function careModel(data:Person[],adjust:boolean,proxy=false){
  return fitOLS(data.map(p=>p.score),[data.map(p=>p.care-5),...(adjust?[data.map(p=>p.age-72.5)]:[]),...(proxy?[data.map(p=>p.proxy-5)]:[])])
}
function vif(predictors:number[][],i:number){
  const f=fitOLS(predictors[i],predictors.filter((_,j)=>j!==i))
  return f&&1-f.r2>1e-12?1/(1-f.r2):Infinity
}

const card='rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6 dark:border-slate-700 dark:bg-slate-900'
const button='rounded-xl border border-slate-200 px-3 py-2 text-sm font-medium transition hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal-600 dark:border-slate-700 dark:hover:bg-slate-800'
const teal='#0d9488', violet='#7c3aed', orange='#d97706', blue='#2563eb'
function Panel({title,subtitle,children}:{title:string;subtitle?:string;children:ReactNode}){
  return <section className={card}><h3 className="text-lg font-semibold tracking-tight">{title}</h3>{subtitle&&<p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{subtitle}</p>}<div className="mt-5 space-y-4">{children}</div></section>
}
function Metric({label,value,detail}:{label:string;value:string;detail?:string}){
  return <div className="min-w-0 rounded-xl bg-slate-50 p-3 dark:bg-slate-800"><p className="text-xs text-slate-500 dark:text-slate-400">{label}</p><p className="mt-1 break-words text-xl font-semibold tabular-nums sm:text-2xl">{value}</p>{detail&&<p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">{detail}</p>}</div>
}
function Note({children,warning=false}:{children:ReactNode;warning?:boolean}){
  return <div className={'rounded-xl border p-3 text-sm leading-relaxed '+(warning?'border-amber-200 bg-amber-50 text-amber-950 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-100':'border-teal-200 bg-teal-50 text-teal-950 dark:border-teal-900 dark:bg-teal-950/40 dark:text-teal-100')}>{children}</div>
}
function Slider({label,value,min,max,step=1,onChange}:{label:string;value:number;min:number;max:number;step?:number;onChange:(v:number)=>void}){
  return <label className="block"><span className="mb-2 flex justify-between gap-3 text-sm"><span>{label}</span><strong className="tabular-nums">{fmt(value,step<1?2:0)}</strong></span><input type="range" className="w-full cursor-pointer accent-teal-600" value={value} min={min} max={max} step={step} onChange={e=>onChange(Number(e.target.value))}/><span className="flex justify-between text-xs text-slate-500"><span>{min}</span><span>{max}</span></span></label>
}
function Choice({selected,children,onClick}:{selected:boolean;children:ReactNode;onClick:()=>void}){
  return <button type="button" aria-pressed={selected} onClick={onClick} className={button+(selected?' !border-teal-600 !bg-teal-50 !text-teal-800 dark:!bg-teal-950 dark:!text-teal-200':'')}>{children}</button>
}
function Legend({color,children}:{color:string;children:ReactNode}){
  return <span className="inline-flex items-center gap-2 text-xs"><span className="h-3 w-3 rounded-sm" style={{background:color}}/>{children}</span>
}
const td='border-b border-slate-200 px-3 py-3 text-left align-top dark:border-slate-700'
function Forest({rows}:{rows:{label:string;estimate:number;ci:[number,number];color:string}[]}){
  const low=Math.min(0,...rows.map(r=>r.ci[0])),high=Math.max(0,...rows.map(r=>r.ci[1]))
  const margin=Math.max(.3,(high-low)*.12),lo=low-margin,hi=high+margin
  const x=(v:number)=>30+(v-lo)/(hi-lo)*460
  const h=rows.length*57+40
  return <div className="space-y-2"><svg viewBox={'0 0 520 '+h} role="img" aria-label="Estimasi koefisien dengan interval kepercayaan 95 persen" className="w-full text-slate-500">
    <line x1={x(0)} x2={x(0)} y1="8" y2={h-31} stroke="currentColor" strokeDasharray="5 4" opacity=".7"/>
    {rows.map((r,i)=>{const y=23+i*57;return <g key={r.label}><text x="30" y={y-6} fill="currentColor" fontSize="12">{r.label}</text><line x1={x(r.ci[0])} x2={x(r.ci[1])} y1={y+13} y2={y+13} stroke={r.color} strokeWidth="3"/>{r.ci.map((v,j)=><line key={j} x1={x(v)} x2={x(v)} y1={y+7} y2={y+19} stroke={r.color} strokeWidth="2"/>)}<circle cx={x(r.estimate)} cy={y+13} r="5" fill={r.color}/></g>})}
    <line x1="30" x2="490" y1={h-31} y2={h-31} stroke="currentColor" opacity=".4"/>
    {Array.from({length:5},(_,i)=>{const v=lo+(hi-lo)*i/4;return <text key={i} x={x(v)} y={h-13} fill="currentColor" textAnchor="middle" fontSize="11">{fmt(v,1)}</text>})}
  </svg><div className="flex flex-wrap gap-3"><Legend color={teal}>Koefisien</Legend><span className="text-xs text-slate-500">Garis horizontal = IK 95%; garis putus-putus = nol</span></div></div>
}
function Scatter({data,crude,adjusted}:{data:Person[];crude:Fit;adjusted:Fit}){
  const xlo=Math.min(0,...data.map(p=>p.care)),xhi=Math.max(10,...data.map(p=>p.care))
  const predict=(f:Fit,c:number,a=72.5)=>f.beta[0]+f.beta[1]*(c-5)+(f.beta[2]??0)*(a-72.5)
  const limits=[...data.map(p=>p.score),...[crude,adjusted].flatMap(f=>[predict(f,xlo),predict(f,xhi)])]
  const ylo=Math.floor(Math.min(...limits)/10)*10,yhi=Math.ceil(Math.max(...limits)/10)*10+1
  const x=(v:number)=>55+(v-xlo)/(xhi-xlo)*495,y=(v:number)=>220-(v-ylo)/(yhi-ylo)*190
  return <div><svg viewBox="0 0 600 270" role="img" aria-label="Scatterplot waktu merawat dan skor, dengan garis regresi kasar dan garis disesuaikan pada usia 72,5 tahun" className="w-full text-slate-500">
    {Array.from({length:5},(_,i)=>{const v=ylo+(yhi-ylo)*i/4;return <g key={i}><line x1="55" x2="550" y1={y(v)} y2={y(v)} stroke="currentColor" opacity=".14"/><text x="47" y={y(v)+4} textAnchor="end" fill="currentColor" fontSize="11">{fmt(v,0)}</text></g>})}
    {Array.from({length:6},(_,i)=>{const v=xlo+(xhi-xlo)*i/5;return <text key={i} x={x(v)} y="237" textAnchor="middle" fontSize="11" fill="currentColor">{fmt(v,1)}</text>})}
    <line x1="55" x2="550" y1="220" y2="220" stroke="currentColor"/>
    {data.map((p,i)=><circle key={i} cx={x(p.care)} cy={y(p.score)} r="3.2" fill={p.age<72.5?teal:violet} opacity=".65"><title>{'Usia '+fmt(p.age,1)+'; merawat '+fmt(p.care,1)+' jam; skor '+fmt(p.score,1)}</title></circle>)}
    <line x1={x(xlo)} x2={x(xhi)} y1={y(predict(crude,xlo))} y2={y(predict(crude,xhi))} stroke={orange} strokeWidth="3" strokeDasharray="6 4"/>
    <line x1={x(xlo)} x2={x(xhi)} y1={y(predict(adjusted,xlo))} y2={y(predict(adjusted,xhi))} stroke={blue} strokeWidth="3"/>
    <text x="300" y="260" textAnchor="middle" fill="currentColor" fontSize="12">Waktu merawat (jam/hari)</text><text x="12" y="125" textAnchor="middle" transform="rotate(-90 12 125)" fill="currentColor" fontSize="12">Skor pola makan (simulasi)</text>
  </svg><div className="flex flex-wrap gap-3"><Legend color={teal}>Usia &lt; 72,5</Legend><Legend color={violet}>Usia ≥ 72,5</Legend><Legend color={orange}>Kasar (putus-putus)</Legend><Legend color={blue}>Adjusted pada usia 72,5</Legend></div></div>
}
function ConfoundingLab(){
  const [strength,setStrength]=useState(2.5),[n,setN]=useState(160),[noise,setNoise]=useState(3)
  const data=makeData(n,strength,noise),crude=careModel(data,false),adjusted=careModel(data,true)
  if(!crude||!adjusted)return <Note warning>Estimasi model tidak tersedia.</Note>
  return <Panel title="Mengapa hasil bivariat bisa berbeda?" subtitle="Dalam dunia simulasi ini, usia memengaruhi waktu merawat dan skor pola makan. Ubah hubungan usia dengan waktu merawat.">
    <Slider label="Hubungan usia → waktu merawat" value={strength} min={-3} max={3} step={.25} onChange={setStrength}/>
    <div className="grid gap-4 sm:grid-cols-2"><Slider label="Jumlah peserta" value={n} min={80} max={320} step={40} onChange={setN}/><Slider label="Variasi acak skor (SD pembangkit)" value={noise} min={1} max={8} onChange={setNoise}/></div>
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3"><Metric label="β kasar" value={fmt(crude.beta[1])} detail="Skor per tambahan 1 jam/hari"/><Metric label="β adjusted" value={fmt(adjusted.beta[1])} detail="Pada usia yang sama"/><Metric label="Koefisien pembangkit" value="−0,90" detail="Ditetapkan di simulasi, bukan diestimasi"/></div>
    <Scatter data={data} crude={crude} adjusted={adjusted}/>
    <Forest rows={[{label:'Model kasar',estimate:crude.beta[1],ci:crude.ci[1],color:orange},{label:'Model adjusted usia',estimate:adjusted.beta[1],ci:adjusted.ci[1],color:blue}]}/>
    <Note>Dalam simulasi, saat usia lebih terkait dengan waktu merawat, estimasi kasar dapat bergeser. Penyesuaian usia mendekati koefisien pembangkit dalam rata-rata pengulangan jika model benar. Pada data nyata, perbedaan kasar–adjusted saja tidak membuktikan adanya perancu atau kausalitas.</Note>
  </Panel>
}
function ModelLab(){
  const [age,setAge]=useState(72.5),[care,setCare]=useState(5),[adjust,setAdjust]=useState(true)
  const data=makeData(160,2.5,3),f=careModel(data,adjust)
  if(!f)return null
  const terms=[f.beta[0],f.beta[1]*(care-5),(f.beta[2]??0)*(age-72.5)]
  const pred=terms.reduce((a,b)=>a+b,0)
  const cols=[adjust?'Intercept (5 jam; usia 72,5)':'Intercept (5 jam)','Waktu merawat (per 1 jam/hari)',...(adjust?['Usia (per 1 tahun)']:[])]
  const sign=(v:number)=>v>=0?'+ '+fmt(v):'− '+fmt(Math.abs(v))
  return <Panel title="Baca persamaan dan koefisien regresi" subtitle="Model linear dipasang pada 160 peserta sintetis. Ubah prediktor untuk melihat prediksi skor.">
    <div className="flex flex-wrap gap-2"><Choice selected={!adjust} onClick={()=>setAdjust(false)}>Model kasar</Choice><Choice selected={adjust} onClick={()=>setAdjust(true)}>Model adjusted usia</Choice></div>
    <div className="rounded-xl bg-slate-950 p-4 text-sm text-slate-100"><p className="font-mono break-words">Ŷ = {fmt(f.beta[0])} {sign(f.beta[1])} × (jam − 5) {adjust&&<>{sign(f.beta[2])} × (usia − 72,5)</>}</p><p className="mt-2 text-xs text-slate-300">Prediktor dipusatkan agar intercept mudah dibaca; kemiringan per satuan tidak berubah.</p></div>
    <div className="grid gap-4 sm:grid-cols-2"><Slider label="Waktu merawat (jam/hari)" value={care} min={1} max={9} step={.5} onChange={setCare}/>{adjust&&<Slider label="Usia (tahun)" value={age} min={60} max={85} step={.5} onChange={setAge}/>}</div>
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4"><Metric label="Intercept" value={fmt(terms[0])}/><Metric label="Kontribusi jam" value={fmt(terms[1])}/>{adjust&&<Metric label="Kontribusi usia" value={fmt(terms[2])}/>}<Metric label="Skor prediksi Ŷ" value={fmt(pred)}/></div>
    <div className="overflow-x-auto"><table className="w-full min-w-[510px] text-sm"><thead className="bg-slate-100 dark:bg-slate-800"><tr>{['Prediktor','β','SE','IK 95%'].map(x=><th key={x} className={td}>{x}</th>)}</tr></thead><tbody>{cols.map((c,i)=><tr key={c}><th scope="row" className={td+' font-medium'}>{c}</th><td className={td}>{fmt(f.beta[i])}</td><td className={td}>{fmt(f.se[i])}</td><td className={td+' whitespace-nowrap'}>{fmt(f.ci[i][0])} s.d. {fmt(f.ci[i][1])}</td></tr>)}</tbody></table></div>
    <div className="grid grid-cols-3 gap-2"><Metric label="n" value={String(f.n)}/><Metric label="R²" value={fmt(f.r2,3)}/><Metric label="Adjusted R²" value={fmt(f.adjustedR2,3)}/></div>
    <Note>Setiap tambahan 1 jam merawat/hari berasosiasi dengan perubahan skor sebesar {fmt(f.beta[1])} poin {adjust?'pada usia yang sama':'tanpa penyesuaian usia'}. SE dan interval menggunakan asumsi OLS klasik serta pendekatan kuantil t. R² menggambarkan variasi yang dijelaskan dalam sampel, bukan validitas kausal atau mutu prediksi pada data baru.</Note>
  </Panel>
}
type Role='confounder'|'mediator'|'collider'|'precision'
const roles:{id:Role;label:string;middle:string;explain:string;decision:string}[]=[
  {id:'confounder',label:'Perancu',middle:'Usia',explain:'Usia dapat memengaruhi waktu merawat dan pola makan.',decision:'Pertimbangkan penyesuaian bila merupakan penyebab bersama yang relevan dan diukur sebelum paparan.'},
  {id:'mediator',label:'Mediator',middle:'Waktu menyiapkan makanan',explain:'Waktu merawat dapat mengubah waktu menyiapkan makanan, yang kemudian terkait dengan pola makan.',decision:'Jangan otomatis menyesuaikan mediator jika tujuan adalah efek total. Efek langsung menuntut pertanyaan dan asumsi tambahan.'},
  {id:'collider',label:'Collider',middle:'Partisipasi survei',explain:'Waktu merawat dan pola makan dapat sama-sama memengaruhi partisipasi survei.',decision:'Mengondisikan collider (termasuk seleksi sampel berdasarkan collider) dapat membuka jalur asosiasi bias.'},
  {id:'precision',label:'Prediktor outcome',middle:'Skor awal',explain:'Dalam diagram hipotetis ini skor awal memengaruhi outcome, tetapi tidak memengaruhi atau terkait paparan.',decision:'Dapat dipertimbangkan untuk presisi, jika sesuai rancangan dan tidak membuka jalur bias.'},
]
function RoleDiagram({role}:{role:Role}){
  const id=useId().replace(/[^a-zA-Z0-9_-]/g,'')
  const arrow='url(#arr'+id+')'
  const location=role==='mediator'?{x:210,y:91}:{x:210,y:16}
  const r=roles.find(x=>x.id===role)!
  const paths=role==='confounder'?['M240 58 L100 131','M360 58 L500 131','M182 152 L415 152']:role==='mediator'?['M182 152 L210 112','M390 112 L415 152','M182 160 Q300 210 415 160']:role==='collider'?['M100 131 L240 58','M500 131 L360 58','M182 152 L415 152']:['M360 58 L500 131','M182 152 L415 152']
  return <svg viewBox="0 0 600 215" role="img" aria-label={r.label+': '+r.explain} className="w-full">
    <defs><marker id={'arr'+id} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#64748b"/></marker></defs>
    {paths.map((d,i)=><path key={i} d={d} stroke="#64748b" strokeWidth="2" fill="none" markerEnd={arrow}/>)}
    <rect x="15" y="131" width="167" height="43" rx="9" fill="#ccfbf1" stroke={teal}/><text x="98.5" y="157" textAnchor="middle" fill="#115e59" fontSize="13" fontWeight="600">Waktu merawat (X)</text>
    <rect x="415" y="131" width="170" height="43" rx="9" fill="#ede9fe" stroke={violet}/><text x="500" y="157" textAnchor="middle" fill="#5b21b6" fontSize="13" fontWeight="600">Pola makan (Y)</text>
    <rect x={location.x} y={location.y} width="180" height="42" rx="9" fill="#fef3c7" stroke={orange}/>
    <text x="300" y={location.y+25} textAnchor="middle" fill="#92400e" fontSize={role==='mediator'?11:13} fontWeight="600">{r.middle}</text>
  </svg>
}
function CovariateLab(){
  const [role,setRole]=useState<Role>('confounder'),r=roles.find(x=>x.id===role)!
  return <Panel title="Tidak semua kovariat harus dimasukkan" subtitle="Pilih peran variabel dalam contoh diagram kausal hipotetis (DAG). Panah menunjukkan asumsi peneliti, bukan hasil pengujian data.">
    <div className="flex flex-wrap gap-2">{roles.map(x=><Choice key={x.id} selected={role===x.id} onClick={()=>setRole(x.id)}>{x.label}</Choice>)}</div>
    <RoleDiagram role={role}/>
    <p className="text-sm leading-relaxed">{r.explain}</p><Note warning={role==='collider'||role==='mediator'}>{r.decision}</Note>
    <div className="rounded-xl bg-slate-50 p-4 text-sm dark:bg-slate-800"><strong>Urutan memilih kovariat</strong><ol className="mt-2 list-decimal space-y-1 pl-5"><li>Tentukan outcome, paparan utama, dan target estimasi.</li><li>Gunakan pengetahuan bidang, waktu pengukuran, dan kerangka kausal.</li><li>Periksa kualitas pengukuran, missing, jumlah informasi, serta spesifikasi model.</li><li>Dokumentasikan alasan pemilihan; jangan bergantung pada nilai-p bivariat saja.</li></ol></div>
  </Panel>
}
function CollinearityLab(){
  const [noise,setNoise]=useState(.25)
  const data=makeData(160,2.5,3,noise),base=careModel(data,true),extended=careModel(data,true,true)
  const predictors=[data.map(p=>p.care),data.map(p=>p.age),data.map(p=>p.proxy)]
  const correlation=corr(predictors[0],predictors[2]),v=vif(predictors,0)
  const x=(val:number)=>42+val*47,y=(val:number)=>200-val*16
  if(!base||!extended)return <Note warning>Model tidak full rank; koefisien terpisah tidak dapat diestimasi.</Note>
  // Scale scatter from observed ranges, not fixed limits.
  const xmin=Math.min(...predictors[0]),xmax=Math.max(...predictors[0]),ymin=Math.min(...predictors[2]),ymax=Math.max(...predictors[2])
  const xx=(val:number)=>x((val-xmin)/(xmax-xmin)*10),yy=(val:number)=>y((val-ymin)/(ymax-ymin)*10)
  return <Panel title="Kolinearitas: prediktor membawa informasi serupa" subtitle="Tambahkan proxy waktu merawat yang dibuat dari waktu merawat asli + gangguan acak. Semakin kecil gangguan, semakin mirip kedua prediktor.">
    <Slider label="Gangguan acak pada proxy (SD pembangkit)" value={noise} min={.05} max={3} step={.05} onChange={setNoise}/>
    <div className="grid grid-cols-2 gap-2"><Metric label="Korelasi care–proxy" value={fmt(correlation,3)}/><Metric label="VIF waktu merawat" value={Number.isFinite(v)?fmt(v,1):'Sangat besar'} detail="1 / (1 − R² prediktor terhadap prediktor lain)"/></div>
    <svg viewBox="0 0 560 245" role="img" aria-label="Scatterplot waktu merawat asli dan proxy" className="w-full text-slate-500">
      {Array.from({length:6},(_,i)=><g key={i}><line x1={x(i*2)} x2={x(i*2)} y1="40" y2="200" stroke="currentColor" opacity=".12"/><line x1="42" x2="512" y1={y(i*2)} y2={y(i*2)} stroke="currentColor" opacity=".12"/><text x={x(i*2)} y="216" textAnchor="middle" fontSize="11" fill="currentColor">{fmt(xmin+(xmax-xmin)*i/5,1)}</text><text x="37" y={y(i*2)+4} textAnchor="end" fontSize="10" fill="currentColor">{fmt(ymin+(ymax-ymin)*i/5,1)}</text></g>)}
      {data.map((p,i)=><circle key={i} cx={xx(p.care)} cy={yy(p.proxy)} r="3.5" fill={teal} opacity=".55"/>)}
      <text x="277" y="237" textAnchor="middle" fontSize="12" fill="currentColor">Waktu merawat (jam/hari)</text><text x="10" y="120" textAnchor="middle" fontSize="11" transform="rotate(-90 10 120)" fill="currentColor">Proxy (unit jam)</text>
    </svg>
    <Forest rows={[{label:'Care + usia',estimate:base.beta[1],ci:base.ci[1],color:teal},{label:'Care + usia + proxy',estimate:extended.beta[1],ci:extended.ci[1],color:violet}]}/>
    <div className="grid grid-cols-2 gap-2"><Metric label="SE tanpa proxy" value={fmt(base.se[1],3)}/><Metric label="SE dengan proxy" value={fmt(extended.se[1],3)}/></div>
    <Note warning={v>5}>Kolinearitas membuat kontribusi tiap prediktor lebih sulit dipisahkan dan dapat memperlebar interval kepercayaan. VIF 5 atau 10 hanya aturan praktis, bukan batas universal. Model dengan proxy juga memiliki interpretasi bersyarat berbeda: perubahan care saat usia dan proxy tetap.</Note>
  </Panel>
}
function InteractionLab(){
  const [interaction,setInteraction]=useState(1.2),[care,setCare]=useState(5)
  const yhat=(c:number,g:number)=>70-.8*(c-5)-4*g+interaction*(c-5)*g
  const lines=[{g:0,label:'Kelompok A',color:teal},{g:1,label:'Kelompok B',color:violet}]
  const bounds=lines.flatMap(l=>[yhat(1,l.g),yhat(9,l.g)])
  const lo=Math.floor((Math.min(...bounds)-3)/5)*5,hi=Math.ceil((Math.max(...bounds)+3)/5)*5
  const x=(v:number)=>50+(v-1)/8*490,y=(v:number)=>206-(v-lo)/(hi-lo)*175
  return <Panel title="Interaksi: hubungan dapat berbeda antar kelompok" subtitle="Ilustrasi persamaan yang ditentukan, bukan hasil fitting dataset. Kelompok A (G=0) dan B (G=1) adalah kategori hipotetis.">
    <Slider label="Koefisien interaksi (jam × G)" value={interaction} min={-2} max={2} step={.2} onChange={setInteraction}/>
    <Slider label="Waktu merawat (jam/hari)" value={care} min={1} max={9} step={.5} onChange={setCare}/>
    <div className="rounded-xl bg-slate-950 p-3 font-mono text-sm text-white">Ŷ = 70 − 0,8 × (jam − 5) − 4 × G {interaction>=0?'+':'−'} {fmt(Math.abs(interaction),1)} × (jam − 5) × G</div>
    <svg viewBox="0 0 590 252" role="img" aria-label="Dua garis prediksi regresi menurut kelompok, memperlihatkan interaksi" className="w-full text-slate-500">
      {Array.from({length:5},(_,i)=>{const v=lo+(hi-lo)*i/4;return <g key={i}><line x1="50" x2="540" y1={y(v)} y2={y(v)} stroke="currentColor" opacity=".13"/><text x="44" y={y(v)+4} textAnchor="end" fontSize="11" fill="currentColor">{fmt(v,0)}</text></g>})}
      {[1,3,5,7,9].map(v=><text key={v} x={x(v)} y="224" textAnchor="middle" fontSize="11" fill="currentColor">{v}</text>)}
      <line x1="50" x2="540" y1="206" y2="206" stroke="currentColor"/>
      <line x1={x(care)} x2={x(care)} y1="25" y2="206" stroke="currentColor" strokeDasharray="4 4"/>
      {lines.map(l=><g key={l.g}><line x1={x(1)} x2={x(9)} y1={y(yhat(1,l.g))} y2={y(yhat(9,l.g))} stroke={l.color} strokeWidth="3"/><circle cx={x(care)} cy={y(yhat(care,l.g))} r="6" fill={l.color} stroke="white" strokeWidth="1.5"/></g>)}
      <text x="295" y="244" textAnchor="middle" fontSize="12" fill="currentColor">Waktu merawat (jam/hari)</text>
    </svg>
    <div className="flex gap-4">{lines.map(l=><Legend key={l.g} color={l.color}>{l.label}</Legend>)}</div>
    <div className="grid grid-cols-2 gap-2"><Metric label="Slope A" value={fmt(-.8)} detail={'Prediksi: '+fmt(yhat(care,0))}/><Metric label="Slope B" value={fmt(-.8+interaction)} detail={'Prediksi: '+fmt(yhat(care,1))}/></div>
    <Note>{Math.abs(interaction)<1e-9?'Dua garis sejajar: perubahan skor per jam sama untuk kedua kelompok.':'Garis tidak sejajar: perubahan skor per jam berbeda menurut kelompok.'} Interaksi bergantung pada skala model; evaluasi berdasarkan pertanyaan, dasar ilmiah, dan ketidakpastian estimasi.</Note>
  </Panel>
}
const families=[
  {id:'linear',name:'Linear',outcome:'Numerik kontinu',example:'Skor pola makan',measure:'β (selisih unit outcome)',formula:'E(Y | X) = β₀ + β₁X₁ + …',procedure:'PROC REG',caution:'Periksa fungsi mean, independensi, varians residual, serta asumsi inferensi.'},
  {id:'logistic',name:'Logistik',outcome:'Biner (0 / 1)',example:'Kategori pola makan (A / bukan A)',measure:'exp(β) = odds ratio',formula:'log[p / (1 − p)] = β₀ + β₁X₁ + …',procedure:'PROC LOGISTIC',caution:'Odds ratio bukan risk ratio; perhatikan kejadian, separasi, dan bentuk logit.'},
  {id:'poisson',name:'Poisson',outcome:'Jumlah kejadian',example:'Jumlah kunjungan dalam periode tertentu',measure:'exp(β) = rasio mean/rate',formula:'log E(Y | X) = β₀ + β₁X₁ + …',procedure:'PROC GENMOD',caution:'Periksa overdispersi; gunakan offset log waktu paparan bila memodelkan rate dengan waktu berbeda.'},
  {id:'cox',name:'Cox',outcome:'Waktu hingga kejadian',example:'Waktu sampai kejadian pertama',measure:'exp(β) = hazard ratio',formula:'h(t | X) = h₀(t) × exp(β₁X₁ + …)',procedure:'PROC PHREG',caution:'Periksa asumsi proportional hazards dan mekanisme sensor; HR bukan rasio probabilitas kumulatif.'},
] as const
type FamilyId=typeof families[number]['id']
function FamilyLab(){
  const [family,setFamily]=useState<FamilyId>('linear'),[beta,setBeta]=useState(.4),[p,setP]=useState(30)
  const f=families.find(f=>f.id===family)!,ratio=Math.exp(beta),p1=(p/100*ratio)/(1-p/100+p/100*ratio)
  return <Panel title="Pilih model sesuai outcome" subtitle="Multivariabel berarti satu outcome dengan beberapa prediktor; bukan otomatis regresi linear.">
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">{families.map(m=><Choice key={m.id} selected={family===m.id} onClick={()=>setFamily(m.id)}>{m.name}</Choice>)}</div>
    <div className="grid grid-cols-2 gap-2"><Metric label="Tipe outcome" value={f.outcome}/><Metric label="Ukuran asosiasi" value={f.measure} detail={f.example}/></div>
    <div className="rounded-xl bg-slate-950 p-4 font-mono text-sm text-white">{f.formula}<p className="mt-2 text-xs text-slate-300">SAS: {f.procedure}</p></div>
    <Slider label="Koefisien β ilustratif" value={beta} min={-1.5} max={1.5} step={.1} onChange={setBeta}/>
    <Metric label={family==='linear'?'Perubahan mean per 1 unit X':f.measure} value={fmt(family==='linear'?beta:ratio)} detail="Prediktor lain tetap, tanpa interaksi yang relevan"/>
    {family==='logistic'&&<><Slider label="Probabilitas awal (%)" value={p} min={5} max={90} step={5} onChange={setP}/><div className="space-y-2">{[{label:'Awal',v:p/100},{label:'Setelah X naik 1 unit',v:p1}].map(a=><div key={a.label}><div className="flex justify-between text-sm"><span>{a.label}</span><strong>{fmt(a.v*100,1)}%</strong></div><div className="mt-1 h-3 rounded-full bg-slate-100 dark:bg-slate-800"><div className="h-full rounded-full bg-teal-600" style={{width:a.v*100+'%'}}/></div></div>)}</div><Note>OR {fmt(ratio)} menghasilkan perubahan probabilitas yang bergantung pada probabilitas awal. OR bukan persentase perubahan risiko.</Note></>}
    <Note>{f.caution} Pilihan model juga bergantung pada desain, struktur data berulang/berklaster, dan target estimasi.</Note>
  </Panel>
}
const questions=[
  {q:'Apa yang dimaksud analisis multivariabel?',options:['Satu outcome dan beberapa prediktor','Selalu beberapa outcome','Menghitung dua mean saja'],a:0,why:'Multivariable = beberapa prediktor untuk satu outcome; multivariate sering merujuk pada beberapa outcome.'},
  {q:'β waktu merawat = −1,2 pada regresi linear adjusted usia. Apa artinya?',options:['Risiko turun 120%','Pada usia yang sama, tambahan satu jam berasosiasi dengan skor 1,2 poin lebih rendah','Pasti menyebabkan skor turun 1,2'],a:1,why:'Koefisien linear menyatakan selisih mean model bersyarat dalam unit outcome, bukan efek kausal otomatis.'},
  {q:'Jika tujuan efek total, apakah mediator harus selalu disesuaikan?',options:['Ya','Ya jika p kecil','Tidak; penyesuaian perlu sesuai target dan kerangka kausal'],a:2,why:'Menyesuaikan mediator dapat menutup jalur yang termasuk dalam efek total.'},
  {q:'Apa akibat kolinearitas kuat?',options:['Koefisien individu dapat sulit diestimasi secara presisi','Semua model otomatis kausal','Standard error selalu nol'],a:0,why:'Informasi prediktor yang tumpang tindih dapat memperbesar SE dan ketidakstabilan estimasi.'},
  {q:'Model logistik memberikan OR 1,5. Makna yang tepat?',options:['Probabilitas naik 50 poin persen','Odds dikalikan 1,5 pada kovariat lain tetap','Risiko pasti dikalikan 1,5'],a:1,why:'Odds berbeda dari probabilitas; perubahan probabilitas bergantung pada probabilitas awal.'},
]
function QuizLab(){
  const [answers,setAnswers]=useState<Record<number,number>>({}),id=useId()
  return <Panel title="Latihan pemahaman" subtitle="Pilih jawaban dan baca penjelasannya.">
    <div className="flex justify-between gap-2 items-center"><strong className="text-teal-700 dark:text-teal-300">Benar: {questions.filter((q,i)=>answers[i]===q.a).length}/{questions.length}</strong><button type="button" className={button} onClick={()=>setAnswers({})}>Ulangi</button></div>
    {questions.map((q,i)=><fieldset key={i} className="space-y-2 rounded-xl border border-slate-200 p-3 dark:border-slate-700"><legend className="px-1 text-sm font-semibold">{i+1}. {q.q}</legend>{q.options.map((o,j)=><label key={j} className={'flex cursor-pointer items-start gap-2 rounded-lg p-2 text-sm '+(answers[i]===j?'bg-teal-50 dark:bg-teal-950':'hover:bg-slate-50 dark:hover:bg-slate-800')}><input className="mt-1 accent-teal-600" type="radio" name={id+'-'+i} checked={answers[i]===j} onChange={()=>setAnswers(a=>({...a,[i]:j}))}/>{o}</label>)}{answers[i]!==undefined&&<Note warning={answers[i]!==q.a}><strong>{answers[i]===q.a?'Benar!':'Belum tepat.'}</strong> {q.why}</Note>}</fieldset>)}
  </Panel>
}
export default function MultivariableAnalysisVisualization(){
  const [tab,setTab]=useState<Tab>('confounding')
  const panels:Record<Tab,ReactNode>={confounding:<ConfoundingLab/>,model:<ModelLab/>,covariates:<CovariateLab/>,collinearity:<CollinearityLab/>,interaction:<InteractionLab/>,families:<FamilyLab/>,quiz:<QuizLab/>}
  return <section aria-label="Laboratorium Analisis Multivariabel" className="my-8 space-y-5 text-slate-900 dark:text-slate-100">
    <header className="rounded-2xl border border-teal-200 bg-teal-50 p-5 sm:p-6 dark:border-teal-900 dark:bg-teal-950/50">
      <p className="text-xs font-semibold uppercase tracking-wider text-teal-700 dark:text-teal-300">Interactive Statistics Lab</p>
      <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">Analisis Multivariabel</h2>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">Pelajari mengapa memasukkan beberapa prediktor dapat mengubah interpretasi asosiasi. Ubah parameter, bandingkan model, pilih kovariat, dan baca koefisien.</p>
    </header>
    <nav aria-label="Bagian laboratorium" className="flex flex-wrap gap-2">{tabs.map(t=><Choice key={t.id} selected={tab===t.id} onClick={()=>setTab(t.id)}>{t.label}</Choice>)}</nav>
    {panels[tab]}
    <p className="text-xs text-slate-500 dark:text-slate-400">Data sintetis dan persamaan ilustratif. Tidak merepresentasikan temuan penelitian atau rekomendasi klinis. Hasil dapat berubah sesuai asumsi simulasi.</p>
  </section>
}
