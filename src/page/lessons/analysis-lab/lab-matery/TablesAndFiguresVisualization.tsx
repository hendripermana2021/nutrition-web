import { useId, useState, type ReactNode } from 'react'

/** Research Academy — Tabel dan Visualisasi.
 * React + TypeScript + Tailwind CSS. Tanpa backend/pustaka grafik.
 * Data sintetis untuk latihan; skala skor dan kategori bukan instrumen klinis.
 */
type Tab='choose'|'table'|'charts'|'denominator'|'distortion'|'uncertainty'|'quiz'
type Group='Merawat'|'Tidak merawat'
type Diet='A'|'B'|'C'
type Person={id:number;group:Group;age:number;care:number;score:number|null;activity:number|null;diet:Diet|null}
type ChartType='bar'|'histogram'|'boxplot'|'scatter'|'line'
const tabs:{id:Tab;label:string}[]=[
  {id:'choose',label:'Pilih visual'},{id:'table',label:'Table 1'},
  {id:'charts',label:'Galeri grafik interaktif'},{id:'denominator',label:'Denominator'},
  {id:'distortion',label:'Skala & integritas visual'},{id:'uncertainty',label:'Ketidakpastian & forest plot'},
  {id:'quiz',label:'Latihan'},
]
const fmt=(v:number,d=1)=>Number.isFinite(v)?v.toLocaleString('id-ID',{minimumFractionDigits:d,maximumFractionDigits:d}):'—'
const mean=(a:number[])=>a.length?a.reduce((s,v)=>s+v,0)/a.length:NaN
const sd=(a:number[])=>a.length>1?Math.sqrt(a.reduce((s,v)=>s+(v-mean(a))**2,0)/(a.length-1)):NaN
const pct=(n:number,d:number)=>d?100*n/d:NaN
const quantile=(a:number[],p:number)=>{if(!a.length)return NaN;const s=[...a].sort((x,y)=>x-y),i=(s.length-1)*p,l=Math.floor(i);return s[l]+(i-l)*(s[Math.ceil(i)]-s[l])}
function rng(seed:number){let s=seed>>>0;return()=>{s=(Math.imul(1664525,s)+1013904223)>>>0;return(s+.5)/4294967296}}
function generate():Person[]{
  const r=rng(61220)
  return Array.from({length:120},(_,i)=>{
    const group:Group=i<60?'Merawat':'Tidak merawat',care=group==='Merawat'?Math.round((1-2*Math.log(r()))*10)/10:0
    const score=Math.max(0,Math.min(100,Math.round(70-care*.7+(r()-.5)*35))),p=r()
    return {id:i+1,group,age:60+Math.floor(r()*26),care:Math.min(24,care),score:i%17===0?null:score,activity:i%13===0?null:Math.round((10+r()*130)*10)/10,diet:i%11===0?null:p<.45?'A':p<.78?'B':'C'}
  })
}
const cohort=generate()
const groups:Group[]=['Merawat','Tidak merawat']
const numeric=(rows:Person[],k:'age'|'care'|'score'|'activity')=>rows.flatMap(p=>p[k]===null?[]:[p[k] as number])
function summarize(a:number[]){const q1=quantile(a,.25),q3=quantile(a,.75),iqr=q3-q1,inliers=a.filter(v=>v>=q1-1.5*iqr&&v<=q3+1.5*iqr);return{n:a.length,mean:mean(a),sd:sd(a),median:quantile(a,.5),q1,q3,iqr,min:Math.min(...inliers),max:Math.max(...inliers),outliers:a.filter(v=>v<q1-1.5*iqr||v>q3+1.5*iqr)}}
function histogram(a:number[],n:number){const lo=Math.floor(Math.min(...a)),hi=Math.ceil(Math.max(...a))+1,w=(hi-lo||1)/n,b=Array.from({length:n},(_,i)=>({lo:lo+i*w,hi:lo+(i+1)*w,n:0}));a.forEach(v=>b[Math.min(n-1,Math.max(0,Math.floor((v-lo)/w)))].n++);return b}
function dietCounts(rows:Person[]){const missing=rows.filter(r=>r.diet===null).length;return{total:rows.length,valid:rows.length-missing,missing,counts:(['A','B','C'] as Diet[]).map(diet=>({diet,n:rows.filter(r=>r.diet===diet).length}))}}
function trend(){
  const r=rng(1247),months=['Jan','Feb','Mar','Apr','Mei','Jun']
  const base=Array.from({length:60},()=>55+20*r())
  return months.map((month,i)=>{
    const values=base.map(v=>v+i*.65+(r()-.5)*9).filter(()=>r()>.08+i*.018)
    const m=mean(values),se=sd(values)/Math.sqrt(values.length)
    return {month,n:values.length,mean:m,se,lo:m-1.96*se,hi:m+1.96*se}
  })
}
const card='rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6 dark:border-slate-700 dark:bg-slate-900'
const button='rounded-xl border border-slate-200 px-3 py-2 text-sm font-medium transition hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal-600 dark:border-slate-700 dark:hover:bg-slate-800'
const td='border-b border-slate-200 px-3 py-3 text-left align-top dark:border-slate-700'
const teal='#0d9488',violet='#7c3aed',orange='#d97706'
function Panel({title,subtitle,children}:{title:string;subtitle?:string;children:ReactNode}){return <section className={card}><h3 className="text-lg font-semibold tracking-tight">{title}</h3>{subtitle&&<p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{subtitle}</p>}<div className="mt-5 space-y-4">{children}</div></section>}
function Metric({label,value,detail}:{label:string;value:string;detail?:string}){return <div className="min-w-0 rounded-xl bg-slate-50 p-3 dark:bg-slate-800"><p className="text-xs text-slate-500 dark:text-slate-400">{label}</p><p className="mt-1 break-words text-xl font-semibold tabular-nums sm:text-2xl">{value}</p>{detail&&<p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">{detail}</p>}</div>}
function Note({children,warning=false}:{children:ReactNode;warning?:boolean}){return <div className={'rounded-xl border p-3 text-sm leading-relaxed '+(warning?'border-amber-200 bg-amber-50 text-amber-950 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-100':'border-teal-200 bg-teal-50 text-teal-950 dark:border-teal-900 dark:bg-teal-950/40 dark:text-teal-100')}>{children}</div>}
function Choice({selected,children,onClick}:{selected:boolean;children:ReactNode;onClick:()=>void}){return <button type="button" aria-pressed={selected} className={button+(selected?' !border-teal-600 !bg-teal-50 !text-teal-800 dark:!bg-teal-950 dark:!text-teal-200':'')} onClick={onClick}>{children}</button>}
function Slider({label,value,min,max,step=1,onChange}:{label:string;value:number;min:number;max:number;step?:number;onChange:(v:number)=>void}){return <label className="block"><span className="mb-2 flex justify-between gap-3 text-sm"><span>{label}</span><strong className="tabular-nums">{fmt(value,step<1?1:0)}</strong></span><input type="range" className="w-full cursor-pointer accent-teal-600" min={min} max={max} step={step} value={value} onChange={e=>onChange(Number(e.target.value))}/><span className="flex justify-between text-xs text-slate-500"><span>{min}</span><span>{max}</span></span></label>}
function Legend({color,children}:{color:string;children:ReactNode}){return <span className="inline-flex items-center gap-2 text-xs"><span className="h-3 w-3 rounded-sm" style={{background:color}}/>{children}</span>}
function Bar({rows,max=100,min=0,unit='%',title='Diagram batang'}:{rows:{label:string;value:number;color?:string}[];max?:number;min?:number;unit?:string;title?:string}){
  const width=480, x=(i:number)=>50+width*(i+.5)/rows.length,y=(v:number)=>187-(v-min)/(max-min)*145,bw=Math.min(70,width/rows.length*.55)
  return <svg viewBox="0 0 560 243" className="w-full text-slate-500 dark:text-slate-400" role="img" aria-label={title+': '+rows.map(r=>r.label+' '+fmt(r.value)+unit).join(', ')}>
    {Array.from({length:5},(_,i)=>{const v=min+(max-min)*i/4;return <g key={i}><line x1="50" x2="530" y1={y(v)} y2={y(v)} stroke="currentColor" opacity=".15"/><text x="43" y={y(v)+4} textAnchor="end" fontSize="11" fill="currentColor">{fmt(v,0)}</text></g>})}
    {rows.map((r,i)=><g key={r.label}><rect x={x(i)-bw/2} y={y(r.value)} width={bw} height={187-y(r.value)} rx="2" fill={r.color??teal}/><text x={x(i)} y={y(r.value)-7} textAnchor="middle" fill="currentColor" fontSize="12" fontWeight="600">{fmt(r.value,1)}{unit}</text><text x={x(i)} y="208" textAnchor="middle" fontSize="11" fill="currentColor">{r.label}</text></g>)}
    <line x1="50" x2="530" y1="187" y2="187" stroke="currentColor" opacity=".5"/><text x="12" y="115" transform="rotate(-90 12 115)" fontSize="11" textAnchor="middle" fill="currentColor">{unit==='%'?'Persentase (%)':unit}</text>
  </svg>
}
const chartList:{id:ChartType;label:string;purpose:string;example:string}[]=[
  {id:'bar',label:'Bar chart',purpose:'Membandingkan jumlah atau proporsi kategori',example:'Kategori pola makan A/B/C'},
  {id:'histogram',label:'Histogram',purpose:'Melihat bentuk distribusi satu variabel numerik',example:'Skor pola makan'},
  {id:'boxplot',label:'Boxplot',purpose:'Membandingkan median serta penyebaran antar kelompok',example:'Skor menurut status merawat'},
  {id:'scatter',label:'Scatterplot',purpose:'Melihat hubungan dua variabel numerik',example:'Waktu merawat dan skor'},
  {id:'line',label:'Line chart',purpose:'Melihat tren menurut waktu yang berurutan',example:'Mean skor per bulan'},
]
function ChooseLab({onChart}:{onChart:(id:ChartType)=>void}){
  const mini=(id:ChartType)=> <svg viewBox="0 0 140 74" className="w-full max-w-[160px]" aria-hidden="true">
    <path d="M10 7 V62 H132" stroke="currentColor" opacity=".3" fill="none"/>
    {id==='bar'&&[25,45,34,15].map((v,i)=><rect key={i} x={19+i*27} y={62-v} width="17" height={v} fill={teal} rx="2"/>)}
    {id==='histogram'&&[8,19,38,48,29,13,6].map((v,i)=><rect key={i} x={15+i*16} y={62-v} width="15" height={v} fill={teal}/>)}
    {id==='boxplot'&&[0,1].map(i=><g key={i}><line x1={i?49:20} x2={i?128:104} y1={22+i*27} y2={22+i*27} stroke={teal}/><rect x={i?67:34} y={14+i*27} width="40" height="16" fill="#ccfbf1" stroke={teal}/><line x1={i?88:53} x2={i?88:53} y1={14+i*27} y2={30+i*27} stroke={violet} strokeWidth="2"/></g>)}
    {id==='scatter'&&Array.from({length:15},(_,i)=><circle key={i} cx={20+i*7} cy={54-i*2+Math.sin(i*5)*9} r="2.7" fill={teal}/>)}
    {id==='line'&&<><polyline points="18,52 42,38 67,44 93,19 122,13" stroke={teal} strokeWidth="2.5" fill="none"/></>}
  </svg>
  return <Panel title="Pilih tabel atau grafik berdasarkan pertanyaan" subtitle="Klik salah satu visual untuk membuka contoh yang dihitung dari data simulasi.">
    <div className="rounded-xl border border-slate-200 p-3 dark:border-slate-700"><strong>Tabel</strong><p className="mt-1 text-sm text-slate-500">Lebih sesuai ketika pembaca membutuhkan angka tepat, penyebut, banyak karakteristik, atau catatan kaki penting.</p></div>
    <div className="grid gap-3 sm:grid-cols-2">{chartList.map(c=><button key={c.id} type="button" onClick={()=>onChart(c.id)} className="rounded-xl border border-slate-200 p-3 text-left hover:border-teal-600 focus-visible:outline focus-visible:outline-teal-600 dark:border-slate-700"><div className="flex items-center justify-between gap-2"><strong>{c.label}</strong><span className="text-teal-700 dark:text-teal-300">→</span></div>{mini(c.id)}<p className="text-sm">{c.purpose}</p><p className="mt-1 text-xs text-slate-500">Contoh: {c.example}</p></button>)}</div>
    <Note>Jangan memilih grafik hanya karena tampak menarik. Tabel dan grafik yang membawa pesan yang sama tidak selalu perlu ditampilkan keduanya.</Note>
  </Panel>
}
function TableLab(){
  const [byGroup,setByGroup]=useState(true),[digits,setDigits]=useState(1),[valid,setValid]=useState(true)
  const parts=byGroup?[cohort,...groups.map(g=>cohort.filter(p=>p.group===g))]:[cohort]
  const numericCell=(p:Person[],k:'age'|'score'|'activity'|'care',method:'mean'|'median')=>{
    const a=numeric(p,k),s=summarize(a)
    return (method==='mean'?fmt(s.mean,digits)+' ('+fmt(s.sd,digits)+')':fmt(s.median,digits)+' ['+fmt(s.q1,digits)+'–'+fmt(s.q3,digits)+']')+'; n='+a.length
  }
  const rows:{label:string;value:(p:Person[])=>string}[]=[
    {label:'Usia, tahun — mean (SD)',value:p=>numericCell(p,'age','mean')},
    {label:'Waktu merawat, jam/hari — median [Q1–Q3]',value:p=>numericCell(p,'care','median')},
    {label:'Skor pola makan — mean (SD)',value:p=>numericCell(p,'score','mean')},
    {label:'Aktivitas fisik, menit/hari — median [Q1–Q3]',value:p=>numericCell(p,'activity','median')},
    ...(['A','B','C'] as Diet[]).map(diet=>({label:'Kategori pola makan '+diet,value:(p:Person[])=>{const c=dietCounts(p),n=c.counts.find(v=>v.diet===diet)!.n,den=valid?c.valid:c.total;return n+'/'+den+' ('+fmt(pct(n,den),digits)+'%)'}})),
    {label:'Kategori pola makan — missing',value:p=>{const c=dietCounts(p);return c.missing+'/'+c.total+' ('+fmt(pct(c.missing,c.total),digits)+'%)'}},
  ]
  return <Panel title="Table 1 — karakteristik peserta" subtitle="Data sintetis 120 perempuan usia lanjut. Setiap baris data adalah satu peserta, 60 per kelompok.">
    <div className="flex flex-wrap gap-2"><Choice selected={!byGroup} onClick={()=>setByGroup(false)}>Total</Choice><Choice selected={byGroup} onClick={()=>setByGroup(true)}>Total dan kelompok</Choice></div>
    <div className="flex flex-wrap gap-2"><Choice selected={valid} onClick={()=>setValid(true)}>Persentase dari respons valid</Choice><Choice selected={!valid} onClick={()=>setValid(false)}>Persentase dari seluruh peserta</Choice></div>
    <div className="flex flex-wrap gap-2">{[0,1,3].map(d=><Choice selected={digits===d} key={d} onClick={()=>setDigits(d)}>{d} desimal</Choice>)}</div>
    <div className="overflow-x-auto"><table className="w-full min-w-[580px] text-sm"><caption className="mb-2 text-left font-semibold">Tabel 1. Karakteristik peserta menurut status merawat (simulasi)</caption><thead className="bg-slate-100 dark:bg-slate-800"><tr><th className={td}>Karakteristik</th>{parts.map((p,i)=><th key={i} className={td}>{['Total','Merawat','Tidak merawat'][i]} (N={p.length})</th>)}</tr></thead><tbody>{rows.map(r=><tr key={r.label}><th scope="row" className={td+' font-medium'}>{r.label}</th>{parts.map((p,i)=><td key={i} className={td+' whitespace-nowrap tabular-nums'}>{r.value(p)}</td>)}</tr>)}</tbody></table></div>
    <p className="text-xs leading-relaxed text-slate-500">Catatan: N = jumlah peserta, n = nilai tersedia per variabel; mean (SD) dan median [Q1–Q3] memakai data terisi. Persentase kategori memakai {valid?'penyebut respons valid':'total peserta'}; persentase missing selalu memakai seluruh peserta dalam kolom. Kuartil menggunakan interpolasi linear.</p>
    <Note>Format presisi harus sesuai ketelitian pengukuran, bukan sebanyak mungkin angka desimal. Table 1 mendeskripsikan sampel, bukan bukti efektivitas atau kausalitas.</Note>
  </Panel>
}
function HistogramPlot({a,count}:{a:number[];count:number}){
  const b=histogram(a,count),max=Math.max(1,...b.map(v=>v.n)),lo=b[0].lo,hi=b[b.length-1].hi
  return <svg viewBox="0 0 560 235" className="w-full text-slate-500" role="img" aria-label="Histogram skor pola makan">
    {[0,.25,.5,.75,1].map(v=><g key={v}><line x1="50" x2="530" y1={188-v*150} y2={188-v*150} stroke="currentColor" opacity=".15"/><text x="43" y={192-v*150} textAnchor="end" fill="currentColor" fontSize="11">{fmt(max*v,1)}</text></g>)}{b.map((v,i)=><rect key={i} x={50+i*480/count} y={188-v.n/max*150} width={480/count-1} height={v.n/max*150} fill={teal} opacity=".85"><title>{fmt(v.lo)}–{fmt(v.hi)}: {v.n} peserta</title></rect>)}
    {[0,.25,.5,.75,1].map(v=><text key={v} x={50+v*480} y="205" textAnchor="middle" fill="currentColor" fontSize="11">{fmt(lo+(hi-lo)*v,0)}</text>)}<text x="290" y="226" fontSize="12" fill="currentColor" textAnchor="middle">Skor pola makan (poin)</text><text x="12" y="112" transform="rotate(-90 12 112)" fontSize="11" fill="currentColor" textAnchor="middle">Frekuensi</text>
  </svg>
}
function BoxPlot(){
  const data=groups.map(g=>({g,...summarize(numeric(cohort.filter(p=>p.group===g),'score'))})),x=(v:number)=>105+v/100*415
  return <svg viewBox="0 0 560 185" className="w-full text-slate-500" role="img" aria-label="Boxplot skor menurut kelompok perawatan">
    {[0,25,50,75,100].map(v=><g key={v}><line x1={x(v)} x2={x(v)} y1="15" y2="142" stroke="currentColor" opacity=".12"/><text x={x(v)} y="157" textAnchor="middle" fill="currentColor" fontSize="11">{v}</text></g>)}
    {data.map((g,i)=>{const y=48+i*65,c=i===0?teal:violet;return <g key={g.g}><text x="99" y={y+4} textAnchor="end" fontSize="11" fill="currentColor">{g.g}</text><line x1={x(g.min)} x2={x(g.max)} y1={y} y2={y} stroke={c} strokeWidth="2"/>{[g.min,g.max].map((v,j)=><line key={j} x1={x(v)} x2={x(v)} y1={y-9} y2={y+9} stroke={c} strokeWidth="2"/>)}<rect x={x(g.q1)} y={y-17} width={x(g.q3)-x(g.q1)} height="34" fill={c} fillOpacity=".18" stroke={c} strokeWidth="2"/><line x1={x(g.median)} x2={x(g.median)} y1={y-17} y2={y+17} stroke={c} strokeWidth="3"/>{g.outliers.map((v,j)=><circle key={j} cx={x(v)} cy={y} r="4" fill={orange}/>)}</g>})}<text x="312" y="177" textAnchor="middle" fill="currentColor" fontSize="12">Skor pola makan (poin)</text>
  </svg>
}
function ScatterPlot(){
  const pairs=cohort.filter(p=>p.score!==null),max=Math.ceil(Math.max(...pairs.map(p=>p.care))),x=(v:number)=>50+v/max*480,y=(v:number)=>193-v/100*155
  return <svg viewBox="0 0 560 245" className="w-full text-slate-500" role="img" aria-label="Scatterplot waktu merawat dan skor pola makan">
    {[0,25,50,75,100].map(v=><g key={v}><line x1="50" x2="530" y1={y(v)} y2={y(v)} stroke="currentColor" opacity=".14"/><text x="43" y={y(v)+4} textAnchor="end" fontSize="11" fill="currentColor">{v}</text></g>)}
    {[0,.25,.5,.75,1].map(v=><text key={v} x={x(v*max)} y="211" fontSize="11" textAnchor="middle" fill="currentColor">{fmt(v*max,1)}</text>)}
    {pairs.map(p=><circle key={p.id} cx={x(p.care)} cy={y(p.score!)} r="3.5" fill={p.group==='Merawat'?teal:violet} opacity=".55"><title>{'P'+p.id+': '+fmt(p.care)+' jam, '+p.score+' poin'}</title></circle>)}<text x="290" y="233" textAnchor="middle" fontSize="12" fill="currentColor">Waktu merawat (jam/hari)</text><text x="12" y="116" textAnchor="middle" transform="rotate(-90 12 116)" fontSize="11" fill="currentColor">Skor pola makan</text>
  </svg>
}
function TrendPlot({showCI}:{showCI:boolean}){
  const points=trend(),x=(i:number)=>50+i*480/5,y=(v:number)=>196-(v-45)/35*158
  return <svg viewBox="0 0 560 248" className="w-full text-slate-500" role="img" aria-label="Rata-rata skor per bulan, dengan jumlah peserta tersedia">
    {[45,50,55,60,65,70,75,80].map(v=><g key={v}><line x1="50" x2="530" y1={y(v)} y2={y(v)} stroke="currentColor" opacity=".12"/><text x="43" y={y(v)+4} textAnchor="end" fontSize="11" fill="currentColor">{v}</text></g>)}
    <polyline points={points.map((p,i)=>x(i)+','+y(p.mean)).join(' ')} fill="none" stroke={teal} strokeWidth="2.5"/>
    {points.map((p,i)=><g key={p.month}>{showCI&&<><line x1={x(i)} x2={x(i)} y1={y(p.lo)} y2={y(p.hi)} stroke={teal} strokeWidth="2"/>{[p.lo,p.hi].map((v,j)=><line key={j} x1={x(i)-5} x2={x(i)+5} y1={y(v)} y2={y(v)} stroke={teal}/>)}</>}<circle cx={x(i)} cy={y(p.mean)} r="4.5" fill={teal} stroke="white"/><text x={x(i)} y="215" fontSize="11" textAnchor="middle" fill="currentColor">{p.month}</text><text x={x(i)} y="230" fontSize="10" textAnchor="middle" fill="currentColor">n={p.n}</text></g>)}<text x="12" y="116" transform="rotate(-90 12 116)" fontSize="11" fill="currentColor" textAnchor="middle">Skor (poin)</text>
  </svg>
}
function ChartLab({chart,setChart}:{chart:ChartType;setChart:(v:ChartType)=>void}){
  const [count,setCount]=useState(10),[showCI,setShowCI]=useState(true),d=dietCounts(cohort),a=numeric(cohort,'score')
  const c=chartList.find(c=>c.id===chart)!
  return <Panel title={c.label+' — '+c.purpose} subtitle="Diagram dihitung dari dataset sintetis. Contoh tren bulanan memakai simulasi panel terpisah.">
    <div className="flex flex-wrap gap-2">{chartList.map(c=><Choice key={c.id} selected={chart===c.id} onClick={()=>setChart(c.id)}>{c.label}</Choice>)}</div>
    {chart==='bar'&&<><Bar rows={d.counts.map(c=>({label:'Kategori '+c.diet,value:pct(c.n,d.valid)}))}/><Note>Penyebut: {d.valid} respons valid dari {d.total} peserta; {d.missing} missing ({fmt(pct(d.missing,d.total))}%). Batang dipisah karena kategorinya diskrit.</Note></>}
    {chart==='histogram'&&<><Slider label="Jumlah interval (bin)" value={count} min={5} max={20} onChange={setCount}/><HistogramPlot a={a} count={count}/><Note>n={a.length} dari {cohort.length}; interval dengan lebar sama dan batang bersebelahan. Jumlah bin mengubah tampilan, bukan data atau jumlah total frekuensi.</Note></>}
    {chart==='boxplot'&&<><BoxPlot/><div className="grid grid-cols-2 gap-2">{groups.map(g=>{const s=summarize(numeric(cohort.filter(p=>p.group===g),'score'));return <Metric key={g} label={g+' (n='+s.n+')'} value={fmt(s.median)} detail={'Q1–Q3: '+fmt(s.q1)+'–'+fmt(s.q3)}/>})}</div><Note>Kotak dari Q1 sampai Q3; garis tengah adalah median, whisker hingga observasi dalam batas 1,5×IQR; titik terpisah adalah potensi pencilan, bukan kesalahan pasti.</Note></>}
    {chart==='scatter'&&<><ScatterPlot/><div className="flex flex-wrap gap-3"><Legend color={teal}>Merawat</Legend><Legend color={violet}>Tidak merawat</Legend></div><Note>Satu titik per pasangan data tersedia (n={a.length}). Titik yang bertumpuk dapat menyembunyikan frekuensi. Scatterplot menunjukkan pola, bukan bukti sebab-akibat.</Note></>}
    {chart==='line'&&<><label className="flex gap-2 items-center text-sm"><input type="checkbox" checked={showCI} onChange={e=>setShowCI(e.target.checked)} className="accent-teal-600"/>Tampilkan IK 95% mean per bulan (pendekatan normal)</label><TrendPlot showCI={showCI}/><Note>n berbeda setiap bulan karena respons tidak lengkap. Garis menghubungkan mean kelompok yang tersedia; tidak otomatis menunjukkan perubahan individu atau efek longitudinal. IK per bulan bukan IK perbedaan antarbulan.</Note></>}
  </Panel>
}
function DenominatorLab(){
  const [valid,setValid]=useState(true),[missing,setMissing]=useState(20)
  const n=100,available=n-missing,a=Math.min(50,available),b=available-a,base=valid?available:n
  const data=[{label:'Kategori A',count:a,color:teal},{label:'Kategori B',count:b,color:violet},{label:'Missing',count:missing,color:orange}]
  const bar=data.slice(0,2).map(d=>({label:d.label,value:base?pct(d.count,base):0,color:d.color}))
  return <Panel title="Persentase harus punya penyebut" subtitle="100 peserta, kategori A maksimal 50 respons. Ubah missing untuk membandingkan dua cara membuat persentase.">
    <Slider label="Jumlah data hilang" value={missing} min={0} max={100} step={5} onChange={setMissing}/>
    <div className="grid grid-cols-10 gap-1" role="img" aria-label={a+' A, '+b+' B, '+missing+' missing'}>{Array.from({length:100},(_,i)=><div key={i} className="aspect-square rounded-sm" style={{background:i<a?teal:i<available?violet:orange}}/>)}</div>
    <div className="flex flex-wrap gap-3">{data.map(d=><Legend key={d.label} color={d.color}>{d.label}: {d.count}</Legend>)}</div>
    <div className="flex flex-wrap gap-2"><Choice selected={valid} onClick={()=>setValid(true)}>Dari respons valid</Choice><Choice selected={!valid} onClick={()=>setValid(false)}>Dari seluruh peserta</Choice></div>
    <div className="grid grid-cols-2 gap-2"><Metric label="Denominator" value={String(base)}/><Metric label="Kategori A" value={base?fmt(pct(a,base))+'%':'Tidak terdefinisi'}/></div>
    {base>0?<Bar rows={valid?bar:[...bar,{label:'Missing',value:missing,color:orange}]}/>:<Note warning>Tidak ada respons valid; persentase valid tidak dapat dihitung.</Note>}
    <Note>Jika denominator = valid, kategori A dan B berjumlah 100% selama ada respons; missing dilaporkan terpisah dari total (di sini {missing}%). Jika denominator = seluruh peserta, missing merupakan bagian dari 100%. Tulis pilihan penyebut dalam judul atau catatan kaki.</Note>
  </Panel>
}
function DistortionLab(){
  const [first,setFirst]=useState(50),[difference,setDifference]=useState(5),[show,setShow]=useState(true)
  const second=first+difference,lower=Math.max(0,first-2),upper=Math.max(first,second)+Math.max(2,difference*.4)
  const data=[{label:'Kelompok A',value:first,color:teal},{label:'Kelompok B',value:second,color:violet}]
  return <Panel title="Skala sumbu dapat mengubah kesan pembaca" subtitle="Dua diagram menggunakan angka yang identik. Sumbu terpotong di bawah sengaja ditampilkan sebagai contoh visual yang dapat menyesatkan.">
    <div className="grid gap-3 sm:grid-cols-2"><Slider label="Persentase kelompok A" value={first} min={25} max={75} step={5} onChange={setFirst}/><Slider label="Selisih B − A (poin persentase)" value={difference} min={1} max={15} onChange={setDifference}/></div>
    <div className="grid gap-3 lg:grid-cols-2"><div className="rounded-xl border border-slate-200 p-3 dark:border-slate-700"><strong className="text-sm text-teal-700 dark:text-teal-300">Sumbu mulai 0%</strong><Bar rows={data} title="Diagram sumbu nol"/></div>{show&&<div className="rounded-xl border border-amber-200 p-3 dark:border-amber-900"><strong className="text-sm text-amber-700 dark:text-amber-300">Sumbu dipotong (contoh distorsi)</strong><Bar rows={data} min={lower} max={upper} title="Diagram sumbu terpotong"/></div>}</div>
    <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={show} onChange={e=>setShow(e.target.checked)} className="accent-teal-600"/>Tampilkan contoh grafik terpotong</label>
    <div className="grid grid-cols-3 gap-2"><Metric label="A" value={fmt(first,0)+'%'}/><Metric label="B" value={fmt(second,0)+'%'}/><Metric label="Selisih sebenarnya" value={fmt(difference,0)+' poin %'}/></div>
    <Note warning>Diagram batang membandingkan panjang, sehingga titik nol membantu menghindari pembesaran kesan. Grafik garis atau titik tidak selalu harus mulai nol, tetapi skala harus jelas, sesuai tujuan, dan tidak menyembunyikan konteks. Hindari 3D dekoratif, luas simbol tidak proporsional, dan warna sebagai satu-satunya pembeda.</Note>
  </Panel>
}
const estimates=[{label:'Waktu merawat (tinggi vs rendah)',or:1.4,lo:.9,hi:2.1},{label:'Usia (per 5 tahun)',or:1.16,lo:1.02,hi:1.33},{label:'Kelompok aktivitas (B vs A)',or:.78,lo:.58,hi:1.05}]
function UncertaintyLab(){
  const [n,setN]=useState(60),[sigma,setSigma]=useState(12),[mode,setMode]=useState<'SD'|'SE'|'CI'>('CI')
  const m=65,se=sigma/Math.sqrt(n),margin=mode==='SD'?sigma:mode==='SE'?se:1.96*se,x=(v:number)=>50+(v-35)/60*480
  const forestX=(v:number)=>42+(Math.log(v)-Math.log(.4))/(Math.log(3)-Math.log(.4))*480
  return <div className="space-y-4"><Panel title="Error bar harus menjelaskan apa yang ditampilkan" subtitle="Mean ilustratif tetap 65 poin. Ubah SD dan n; IK memakai pendekatan normal dengan SD diketahui.">
    <div className="grid gap-3 sm:grid-cols-2"><Slider label="Jumlah peserta" value={n} min={20} max={200} step={20} onChange={setN}/><Slider label="SD populasi (poin)" value={sigma} min={4} max={24} onChange={setSigma}/></div>
    <div className="flex gap-2">{(['SD','SE','CI'] as const).map(m=><Choice key={m} selected={mode===m} onClick={()=>setMode(m)}>{m==='CI'?'IK 95%':m}</Choice>)}</div>
    <svg viewBox="0 0 560 143" className="w-full text-slate-500" role="img" aria-label={'Mean 65, error bar '+mode}>
      {[35,45,55,65,75,85,95].map(v=><g key={v}><line x1={x(v)} x2={x(v)} y1="19" y2="105" stroke="currentColor" opacity=".12"/><text x={x(v)} y="122" fontSize="11" textAnchor="middle" fill="currentColor">{v}</text></g>)}
      <line x1={x(m-margin)} x2={x(m+margin)} y1="60" y2="60" stroke={teal} strokeWidth="4"/>{[m-margin,m+margin].map((v,i)=><line key={i} x1={x(v)} x2={x(v)} y1="48" y2="72" stroke={teal} strokeWidth="2"/>)}<circle cx={x(m)} cy="60" r="7" fill={teal} stroke="white" strokeWidth="1.5"/><text x="290" y="32" textAnchor="middle" fontSize="12" fill="currentColor">Mean ± {mode==='CI'?'1,96 SE':mode}</text><text x="290" y="139" textAnchor="middle" fontSize="11" fill="currentColor">Skor (poin)</text>
    </svg>
    <div className="grid grid-cols-3 gap-2"><Metric label="SD" value={fmt(sigma)}/><Metric label="SE" value={fmt(se,2)}/><Metric label="IK 95%" value={fmt(m-1.96*se)+'–'+fmt(m+1.96*se)}/></div>
    <Note>SD menggambarkan sebaran antarindividu, SE menggambarkan ketelitian estimasi mean, dan IK memberi interval ketidakpastian berdasarkan prosedur. Error bar tanpa keterangan bisa salah ditafsirkan. Tumpang-tindih error bar bukan uji formal perbedaan dua kelompok.</Note>
  </Panel><Panel title="Forest plot — hasil asosiasi dan interval kepercayaan" subtitle="Output regresi logistik hipotetis, bukan model yang dipasang pada dataset lab. Titik menunjukkan OR teradjustasi dan garis menunjukkan IK 95%.">
    <svg viewBox="0 0 560 250" className="w-full text-slate-500" role="img" aria-label="Forest plot tiga odds ratio teradjustasi">
      <line x1={forestX(1)} x2={forestX(1)} y1="10" y2="199" stroke="currentColor" strokeDasharray="5 4"/>
      {estimates.map((e,i)=>{const y=29+i*62;return <g key={e.label}><text x="42" y={y-5} fontSize="12" fill="currentColor">{e.label}</text><line x1={forestX(e.lo)} x2={forestX(e.hi)} y1={y+17} y2={y+17} stroke={teal} strokeWidth="2.5"/>{[e.lo,e.hi].map((v,j)=><line key={j} x1={forestX(v)} x2={forestX(v)} y1={y+11} y2={y+23} stroke={teal} strokeWidth="2"/>)}<rect x={forestX(e.or)-4.5} y={y+12.5} width="9" height="9" fill={teal}/></g>})}
      <line x1="42" x2="522" y1="202" y2="202" stroke="currentColor" opacity=".4"/>{[.5,1,2,3].map(v=><text key={v} x={forestX(v)} y="220" fontSize="11" fill="currentColor" textAnchor="middle">{fmt(v,1)}</text>)}<text x="282" y="242" fontSize="12" fill="currentColor" textAnchor="middle">Odds ratio (skala log)</text>
    </svg>
    <div className="overflow-x-auto"><table className="w-full min-w-[390px] text-sm"><thead className="bg-slate-100 dark:bg-slate-800"><tr>{['Prediktor','aOR','IK 95%'].map(v=><th key={v} className={td}>{v}</th>)}</tr></thead><tbody>{estimates.map(e=><tr key={e.label}><th className={td}>{e.label}</th><td className={td}>{fmt(e.or,2)}</td><td className={td}>{fmt(e.lo,2)}–{fmt(e.hi,2)}</td></tr>)}</tbody></table></div>
    <Note>Garis vertikal OR=1 adalah nilai tanpa asosiasi. Skala log sesuai untuk rasio dan mempertahankan jarak simetris untuk rasio resiprok. Dalam laporan nyata jelaskan kategori acuan, kovariat, n analisis, dan metode estimasi interval; contoh ini hanya menunjukkan format penyajian.</Note>
  </Panel></div>
}
const questions=[
  {q:'Ingin membandingkan proporsi kategori pola makan. Grafik yang tepat?',options:['Scatterplot','Diagram batang','Histogram usia'],a:1,why:'Diagram batang membandingkan kategori diskrit.'},
  {q:'Apa perbedaan histogram dan bar chart?',options:['Histogram menggambarkan interval nilai numerik, bar chart kategori','Sama persis','Histogram selalu menunjukkan persentase'],a:0,why:'Histogram memakai interval nilai numerik; bar chart memakai kategori.'},
  {q:'Mengapa sumbu diagram batang sebaiknya mulai nol?',options:['Agar nilai-p kecil','Agar distribusi normal','Panjang batang perlu dibandingkan secara proporsional'],a:2,why:'Memotong sumbu dapat memperbesar kesan selisih.'},
  {q:'20 dari 100 peserta tidak menjawab; 50 memilih kategori A. Persentase dari respons valid?',options:['50%','62,5%','80%'],a:1,why:'50/(100−20) ×100% = 62,5%.'},
  {q:'Error bar tidak memiliki legenda atau catatan. Apa masalahnya?',options:['Tidak jelas apakah SD, SE, atau interval kepercayaan','Pasti berarti IK 95%','Pasti menunjukkan nilai minimum'],a:0,why:'Error bar mewakili ukuran berbeda dan harus dilabeli.'},
  {q:'Forest plot OR memiliki interval yang melintasi 1. Kesimpulan?',options:['Tidak ada hubungan sama sekali','Pasti kausal','Estimasi memiliki ketidakpastian yang mencakup nilai tanpa asosiasi'],a:2,why:'Interval memuat nilai 1, bukan bukti mutlak tidak adanya hubungan.'},
]
function QuizLab(){const [answers,setAnswers]=useState<Record<number,number>>({}),id=useId();return <Panel title="Latihan membaca dan memilih visual"><div className="rounded-xl bg-slate-50 p-3 text-sm dark:bg-slate-800"><strong>Checklist sebelum publikasi</strong><ul className="mt-2 list-disc space-y-1 pl-5"><li>Judul, sumbu, satuan, periode, dan kelompok dapat dipahami.</li><li>Denominator dan missing jelas.</li><li>Skala, warna, dan ketelitian angka tidak menyesatkan.</li><li>Error bar dan metode interval dijelaskan.</li><li>Tabel dapat dibaca pada layar kecil; grafik memiliki label dan kontras.</li></ul></div><div className="flex justify-between items-center"><strong className="text-teal-700 dark:text-teal-300">Benar: {questions.filter((q,i)=>answers[i]===q.a).length}/{questions.length}</strong><button type="button" className={button} onClick={()=>setAnswers({})}>Ulangi</button></div>{questions.map((q,i)=><fieldset key={i} className="space-y-2 rounded-xl border border-slate-200 p-3 dark:border-slate-700"><legend className="px-1 font-semibold text-sm">{i+1}. {q.q}</legend>{q.options.map((o,j)=><label key={j} className="flex gap-2 rounded-lg p-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-800"><input type="radio" className="mt-1 accent-teal-600" name={id+'-'+i} checked={answers[i]===j} onChange={()=>setAnswers(a=>({...a,[i]:j}))}/>{o}</label>)}{answers[i]!==undefined&&<Note warning={answers[i]!==q.a}><strong>{answers[i]===q.a?'Benar!':'Belum tepat.'}</strong> {q.why}</Note>}</fieldset>)}</Panel>}
export default function TablesAndFiguresVisualization(){
  const [tab,setTab]=useState<Tab>('choose'),[chart,setChart]=useState<ChartType>('bar')
  const panels:Record<Tab,ReactNode>={choose:<ChooseLab onChart={c=>{setChart(c);setTab('charts')}}/>,table:<TableLab/>,charts:<ChartLab chart={chart} setChart={setChart}/>,denominator:<DenominatorLab/>,distortion:<DistortionLab/>,uncertainty:<UncertaintyLab/>,quiz:<QuizLab/>}
  return <section aria-label="Laboratorium Tabel dan Visualisasi" className="my-8 space-y-5 text-slate-900 dark:text-slate-100">
    <header className="rounded-2xl border border-teal-200 bg-teal-50 p-5 sm:p-6 dark:border-teal-900 dark:bg-teal-950/50"><p className="text-xs font-semibold uppercase tracking-wider text-teal-700 dark:text-teal-300">Interactive Statistics Lab</p><h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">Tabel dan Visualisasi</h2><p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">Belajar memilih, membaca, dan membuat tabel serta grafik yang akurat, informatif, dan tidak menyesatkan.</p></header>
    <nav aria-label="Bagian laboratorium" className="flex flex-wrap gap-2">{tabs.map(t=><Choice key={t.id} selected={tab===t.id} onClick={()=>setTab(t.id)}>{t.label}</Choice>)}</nav>
    {panels[tab]}<p className="text-xs text-slate-500 dark:text-slate-400">Seluruh data dan hasil merupakan simulasi pembelajaran, bukan hasil penelitian nyata.</p>
  </section>
}
