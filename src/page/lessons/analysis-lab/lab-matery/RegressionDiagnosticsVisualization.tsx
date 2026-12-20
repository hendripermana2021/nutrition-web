import { useId, useState, type ReactNode } from 'react'

/**
 * Research Academy — Diagnostik Regresi
 * React + TypeScript + Tailwind CSS; tanpa backend atau library grafik.
 * Data sepenuhnya sintetis. Diagnostik berfokus pada regresi linear OLS.
 */
type Tab='residual'|'patterns'|'normal'|'influence'|'dependence'|'guide'|'quiz'
type Scenario='linear'|'curve'|'fan'|'skew'|'dependent'
type Point={id:number;x:number;y:number}
type Diagnostic=Point & { fitted:number;residual:number;leverage:number;studentized:number;cook:number }
type Fit={beta:number[];rows:Diagnostic[];n:number;p:number;mse:number;r2:number;rmse:number}
const tabs:{id:Tab;label:string}[]=[
  {id:'residual',label:'Residual'}, {id:'patterns',label:'Pola residual'},
  {id:'normal',label:'Normalitas & Q-Q'}, {id:'influence',label:'Outlier & pengaruh'},
  {id:'dependence',label:'Independensi'}, {id:'guide',label:'Panduan & SAS'}, {id:'quiz',label:'Latihan'},
]
const fmt=(x:number,d=2)=>Number.isFinite(x)?x.toLocaleString('id-ID',{minimumFractionDigits:d,maximumFractionDigits:d}):'—'
const mean=(a:number[])=>a.reduce((s,v)=>s+v,0)/a.length
const dot=(a:number[],b:number[])=>a.reduce((s,x,i)=>s+x*b[i],0)
const sumsq=(a:number[])=>dot(a,a)
function rng(seed:number){
  let s=seed>>>0
  return ()=>{s=(Math.imul(1664525,s)+1013904223)>>>0;return (s+.5)/4294967296}
}
function generate(scenario:Scenario,n=80,noise=3,strength=1):Point[]{
  const rand=rng(42719)
  let previous=0
  return Array.from({length:n},(_,i)=>{
    const x=1+8*rand()
    const z=Math.sqrt(-2*Math.log(rand()))*Math.cos(2*Math.PI*rand())
    let error=z*noise,mu=65-1.8*(x-5)
    if(scenario==='curve')mu+=strength*1.25*(x-5)**2
    if(scenario==='fan')error*=.25+strength*(x-1)/3
    if(scenario==='skew')error=noise*((-Math.log(rand()))-1)
    if(scenario==='dependent'){
      const rho=Math.min(.95,Math.max(-.95,strength))
      previous=rho*previous+Math.sqrt(1-rho*rho)*error
      error=previous
    }
    return {id:i+1,x,y:mu+error}
  })
}
// Modified Gram-Schmidt QR. The basis uses x centered at 5.
function fitOLS(data:Point[],degree:1|2=1):Fit|null{
  const n=data.length,p=degree+1
  if(n<=p||data.some(d=>!Number.isFinite(d.x)||!Number.isFinite(d.y)))return null
  const y=data.map(d=>d.y),cx=data.map(d=>d.x-5)
  const cols=[Array(n).fill(1) as number[],cx,...(degree===2?[cx.map(v=>v*v)]:[])]
  const q:number[][]=[],r=Array.from({length:p},()=>Array(p).fill(0) as number[])
  for(let j=0;j<p;j++){
    let v=[...cols[j]]
    for(let k=0;k<j;k++){r[k][j]=dot(q[k],v);v=v.map((x,i)=>x-r[k][j]*q[k][i])}
    r[j][j]=Math.sqrt(sumsq(v))
    if(r[j][j]<1e-10*Math.max(1,Math.sqrt(sumsq(cols[j]))))return null
    q.push(v.map(x=>x/r[j][j]))
  }
  const beta=Array(p).fill(0) as number[],qty=q.map(c=>dot(c,y))
  for(let i=p-1;i>=0;i--){
    let v=qty[i]
    for(let j=i+1;j<p;j++)v-=r[i][j]*beta[j]
    beta[i]=v/r[i][i]
  }
  const fitted=data.map(d=>predict(beta,d.x))
  const residual=y.map((v,i)=>v-fitted[i]),rss=sumsq(residual),mse=rss/(n-p),tss=sumsq(y.map(v=>v-mean(y)))
  const rows=data.map((d,i):Diagnostic=>{
    const h=Math.min(1,Math.max(0,q.reduce((s,c)=>s+c[i]**2,0)))
    const e=residual[i],den=mse*(1-h)
    return {...d,fitted:fitted[i],residual:e,leverage:h,studentized:den>1e-14?e/Math.sqrt(den):NaN,
      cook:den>1e-14&&1-h>1e-10?e*e*h/(p*mse*(1-h)**2):NaN}
  })
  return {beta,rows,n,p,mse,r2:tss>0?1-rss/tss:NaN,rmse:Math.sqrt(rss/n)}
}
function predict(beta:number[],x:number){const c=x-5;return beta[0]+beta[1]*c+(beta[2]??0)*c*c}
function lagCorrelation(xs:number[]){
  if(xs.length<3)return NaN
  const a=xs.slice(0,-1),b=xs.slice(1),ma=mean(a),mb=mean(b)
  const ac=a.map(x=>x-ma),bc=b.map(x=>x-mb)
  const den=Math.sqrt(sumsq(ac)*sumsq(bc))
  return den>0?dot(ac,bc)/den:NaN
}
function durbinWatson(xs:number[]){
  const den=sumsq(xs)
  return den>0?xs.slice(1).reduce((s,v,i)=>s+(v-xs[i])**2,0)/den:NaN
}
function normalCDF(x:number){
  // Approximation of erf; sufficient for plotting normal quantiles.
  const sign=x<0?-1:1,z=Math.abs(x)/Math.sqrt(2),t=1/(1+.3275911*z)
  const e=1-(((((1.061405429*t-1.453152027)*t)+1.421413741)*t-.284496736)*t+.254829592)*t*Math.exp(-z*z)
  return .5*(1+sign*e)
}
function normalQuantile(p:number){
  let lo=-8,hi=8
  for(let i=0;i<65;i++){const m=(lo+hi)/2;if(normalCDF(m)<p)lo=m;else hi=m}
  return (lo+hi)/2
}
function qqPairs(residuals:number[]){
  const a=[...residuals].sort((x,y)=>x-y),m=mean(a),s=Math.sqrt(a.reduce((sum,v)=>sum+(v-m)**2,0)/(a.length-1))
  return a.map((v,i)=>({x:normalQuantile((i+.5)/a.length),y:s>1e-10?(v-m)/s:NaN}))
}
const card='rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6 dark:border-slate-700 dark:bg-slate-900'
const button='rounded-xl border border-slate-200 px-3 py-2 text-sm font-medium transition hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal-600 dark:border-slate-700 dark:hover:bg-slate-800'
const teal='#0d9488',orange='#d97706',violet='#7c3aed',blue='#2563eb'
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
type PlotPoint={x:number;y:number;id?:number;label?:string;color?:string}
type PlotLine={points:{x:number;y:number}[];color:string;dashed?:boolean}
function Plot({title,xLabel,yLabel,points,lines=[],zero=false,selected,connect=false,xDomain,yDomain}:{title:string;xLabel:string;yLabel:string;points:PlotPoint[];lines?:PlotLine[];zero?:boolean;selected?:number;connect?:boolean;xDomain?:[number,number];yDomain?:[number,number]}){
  const valid=points.filter(p=>Number.isFinite(p.x)&&Number.isFinite(p.y))
  const all=[...valid,...lines.flatMap(l=>l.points)].filter(p=>Number.isFinite(p.x)&&Number.isFinite(p.y))
  if(!all.length)return <Note warning>Tidak ada nilai diagnostik yang dapat digambar.</Note>
  const domain=(values:number[],includeZero=false):[number,number]=>{
    const lo=Math.min(...values,...(includeZero?[0]:[])),hi=Math.max(...values,...(includeZero?[0]:[])),pad=(hi-lo||1)*.07
    return [lo-pad,hi+pad]
  }
  const [xl,xh]=xDomain??domain(all.map(p=>p.x)),[yl,yh]=yDomain??domain(all.map(p=>p.y),zero)
  const x=(v:number)=>58+(v-xl)/(xh-xl||1)*482,y=(v:number)=>215-(v-yl)/(yh-yl||1)*174
  return <div className="min-w-0 rounded-xl border border-slate-200 p-2 sm:p-3 dark:border-slate-700">
    <p className="px-1 text-sm font-semibold">{title}</p>
    <svg viewBox="0 0 580 262" className="w-full text-slate-500 dark:text-slate-400" role="img" aria-label={title+', '+xLabel+' terhadap '+yLabel}>
      {Array.from({length:5},(_,i)=>{const v=yl+(yh-yl)*i/4;return <g key={i}><line x1="58" x2="540" y1={y(v)} y2={y(v)} stroke="currentColor" opacity=".15"/><text x="51" y={y(v)+4} textAnchor="end" fontSize="11" fill="currentColor">{fmt(v,1)}</text></g>})}
      {Array.from({length:5},(_,i)=>{const v=xl+(xh-xl)*i/4;return <g key={i}><line x1={x(v)} x2={x(v)} y1="41" y2="215" stroke="currentColor" opacity=".09"/><text x={x(v)} y="232" textAnchor="middle" fontSize="11" fill="currentColor">{fmt(v,1)}</text></g>})}
      <line x1="58" x2="540" y1="215" y2="215" stroke="currentColor" opacity=".5"/>
      {zero&&yl<=0&&yh>=0&&<line x1="58" x2="540" y1={y(0)} y2={y(0)} stroke="currentColor" strokeDasharray="5 4" opacity=".85"/>}
      {connect&&<polyline points={valid.map(p=>x(p.x)+','+y(p.y)).join(' ')} fill="none" stroke={teal} strokeWidth="1.5" opacity=".65"/>}
      {lines.map((l,i)=><polyline key={i} points={l.points.map(p=>x(p.x)+','+y(p.y)).join(' ')} fill="none" stroke={l.color} strokeWidth="2.5" strokeDasharray={l.dashed?'5 4':undefined}/>)}
      {valid.map((p,i)=><circle key={i} cx={x(p.x)} cy={y(p.y)} r={p.id!==undefined&&p.id===selected?6:3.5} fill={p.id!==undefined&&p.id===selected?orange:p.color??teal} opacity={p.id!==undefined&&p.id===selected?1:.75} stroke={p.id!==undefined&&p.id===selected?'white':undefined} strokeWidth="1.5"><title>{p.label??(xLabel+' '+fmt(p.x)+'; '+yLabel+' '+fmt(p.y))}</title></circle>)}
      <text x="299" y="253" textAnchor="middle" fontSize="12" fill="currentColor">{xLabel}</text><text x="11" y="128" transform="rotate(-90 11 128)" textAnchor="middle" fontSize="11" fill="currentColor">{yLabel}</text>
    </svg>
  </div>
}
function modelLine(f:Fit,data:Point[],color=blue,dashed=false):PlotLine{
  const lo=Math.min(...data.map(p=>p.x)),hi=Math.max(...data.map(p=>p.x))
  return {color,dashed,points:Array.from({length:41},(_,i)=>{const x=lo+(hi-lo)*i/40;return{x,y:predict(f.beta,x)}})}
}
function residualPoints(f:Fit){return f.rows.map(r=>({x:r.fitted,y:r.residual,id:r.id,label:'Observasi '+r.id+': residual '+fmt(r.residual)}))}
function RegressionPlot({fit,data,selected,comparison}:{fit:Fit;data:Point[];selected?:number;comparison?:Fit}){
  const lo=Math.min(...data.map(p=>p.x)),hi=Math.max(...data.map(p=>p.x))
  const selectedRow=fit.rows.find(r=>r.id===selected)
  const lines=[modelLine(fit,data),...(comparison?[modelLine(comparison,data,violet,true)]:[]),...(selectedRow?[{color:orange,dashed:true,points:[{x:selectedRow.x,y:selectedRow.y},{x:selectedRow.x,y:selectedRow.fitted}]}]:[])]
  return <Plot title="Outcome teramati dan garis regresi" xLabel="Waktu merawat (jam/hari)" yLabel="Skor ilustratif" points={data.map(p=>({...p,label:'Observasi '+p.id+', x='+fmt(p.x)+', y='+fmt(p.y)}))} lines={lines} selected={selected} xDomain={[lo-.5,hi+.5]}/>
}
function ResidualLab(){
  const [target,setTarget]=useState(6),[shift,setShift]=useState(0)
  const base=generate('linear',24,2.5),data=base.map(d=>d.id===target?{...d,y:d.y+shift}:d),f=fitOLS(data)!
  const r=f.rows.find(d=>d.id===target)!
  return <Panel title="Residual adalah selisih observasi dan prediksi" subtitle="Pilih peserta, lalu ubah skor yang diamati. Model dipasang ulang secara otomatis.">
    <Slider label="Nomor observasi" value={target} min={1} max={24} onChange={setTarget}/>
    <Slider label="Perubahan skor pada observasi terpilih" value={shift} min={-20} max={20} onChange={setShift}/>
    <RegressionPlot fit={f} data={data} selected={target}/>
    <div className="flex flex-wrap gap-3"><Legend color={teal}>Observasi</Legend><Legend color={blue}>Prediksi model</Legend><Legend color={orange}>Residual observasi terpilih</Legend></div>
    <div className="grid grid-cols-3 gap-2"><Metric label="Teramati (y)" value={fmt(r.y)}/><Metric label="Diprediksi (ŷ)" value={fmt(r.fitted)}/><Metric label="Residual (y − ŷ)" value={fmt(r.residual)}/></div>
    <div className="rounded-xl bg-slate-50 p-3 font-mono text-sm dark:bg-slate-800">e = {fmt(r.y)} − ({fmt(r.fitted)}) = {fmt(r.residual)}</div>
    <Plot title="Residual vs fitted" xLabel="Prediksi (ŷ)" yLabel="Residual (e)" points={residualPoints(f)} selected={target} zero/>
    <Note>Residual positif berarti model memprediksi terlalu rendah, residual negatif berarti terlalu tinggi. Dengan intercept, rata-rata residual OLS mendekati nol, tetapi hal itu tidak membuktikan bahwa model sudah sesuai.</Note>
  </Panel>
}
const scenarios:{id:'linear'|'curve'|'fan';label:string;description:string}[]=[
  {id:'linear',label:'Acak / tanpa pola',description:'Titik menyebar di sekitar nol; tidak ada pola kuat yang sengaja ditambahkan. Ini tidak menjamin semua asumsi benar.'},
  {id:'curve',label:'Bentuk U / lengkung',description:'Hubungan sebenarnya melengkung. Model garis lurus dapat meninggalkan pola sistematis pada residual.'},
  {id:'fan',label:'Bentuk kipas',description:'Varians galat meningkat bersama prediktor. Varians residual yang tidak konstan adalah petunjuk heteroskedastisitas.'},
]
function PatternsLab(){
  const [scenario,setScenario]=useState<'linear'|'curve'|'fan'>('curve'),[degree,setDegree]=useState<1|2>(1),[strength,setStrength]=useState(1)
  const data=generate(scenario,100,2.6,strength),f=fitOLS(data,degree)!
  const scale=f.rows.map(r=>({x:r.fitted,y:Math.sqrt(Math.abs(r.studentized)),id:r.id}))
  return <Panel title="Kenali pola residual" subtitle="Data sintetis waktu merawat dan skor pola makan. Bandingkan model linear dengan model kuadratik pada data yang sama.">
    <div className="flex flex-wrap gap-2">{scenarios.map(s=><Choice key={s.id} selected={s.id===scenario} onClick={()=>setScenario(s.id)}>{s.label}</Choice>)}</div>
    {scenario!=='linear'&&<Slider label={scenario==='curve'?'Kekuatan kelengkungan':'Kekuatan perubahan varians'} value={strength} min={.25} max={2} step={.25} onChange={setStrength}/>}
    <div className="flex flex-wrap gap-2"><Choice selected={degree===1} onClick={()=>setDegree(1)}>Garis lurus</Choice><Choice selected={degree===2} onClick={()=>setDegree(2)}>Kuadratik (X + X²)</Choice></div>
    <div className="grid gap-3 lg:grid-cols-2"><RegressionPlot fit={f} data={data}/><Plot title="Residual vs fitted" xLabel="Prediksi" yLabel="Residual" points={residualPoints(f)} zero/></div>
    <Plot title="Scale-location" xLabel="Prediksi" yLabel="√|Residual studentized|" points={scale}/>
    <div className="grid grid-cols-3 gap-2"><Metric label="R²" value={fmt(f.r2,3)}/><Metric label="RMSE dalam sampel" value={fmt(f.rmse)}/><Metric label="Rata-rata residual" value={fmt(mean(f.rows.map(r=>r.residual)),4)}/></div>
    <Note>{scenarios.find(s=>s.id===scenario)?.description} {scenario==='curve'?'Coba model kuadratik dan amati apakah pola U berkurang.':scenario==='fan'?'Menambah X² tidak otomatis memperbaiki varians; pertimbangkan SE robust atau model varians yang sesuai.':'Periksa juga struktur pengumpulan data, pencilan, dan asumsi inferensi.'} R² lebih tinggi dalam sampel tidak otomatis berarti model lebih baik.</Note>
  </Panel>
}
function NormalLab(){
  const [shape,setShape]=useState<'linear'|'skew'>('linear'),[n,setN]=useState(100)
  const f=fitOLS(generate(shape,n,3))!,res=f.rows.map(r=>r.residual),pairs=qqPairs(res)
  const max=Math.max(3,...pairs.flatMap(p=>[Math.abs(p.x),Math.abs(p.y)]))+.2
  const lo=Math.min(...res),hi=Math.max(...res)+1e-6,bins=Array.from({length:12},(_,i)=>({a:lo+(hi-lo)*i/12,b:lo+(hi-lo)*(i+1)/12,n:0}))
  res.forEach(v=>{bins[Math.min(11,Math.max(0,Math.floor((v-lo)/(hi-lo)*12)))].n++})
  const peak=Math.max(...bins.map(b=>b.n),1)
  return <Panel title="Normalitas residual dan Q-Q plot" subtitle="Bandingkan galat normal dengan galat miring kanan. Normalitas berkaitan dengan galat model, bukan kewajiban agar prediktor atau outcome mentah normal.">
    <div className="flex flex-wrap gap-2"><Choice selected={shape==='linear'} onClick={()=>setShape('linear')}>Galat normal</Choice><Choice selected={shape==='skew'} onClick={()=>setShape('skew')}>Galat miring kanan</Choice></div>
    <Slider label="Jumlah observasi" value={n} min={40} max={240} step={20} onChange={setN}/>
    <div className="grid gap-3 lg:grid-cols-2">
      <div className="rounded-xl border border-slate-200 p-3 dark:border-slate-700"><p className="text-sm font-semibold">Histogram residual</p><svg viewBox="0 0 580 262" className="w-full text-slate-500" role="img" aria-label="Histogram residual">
        {[0,.25,.5,.75,1].map(v=><g key={v}><line x1="58" x2="540" y1={215-v*174} y2={215-v*174} stroke="currentColor" opacity=".15"/><text x="51" y={219-v*174} textAnchor="end" fontSize="11" fill="currentColor">{fmt(v*peak,1)}</text></g>)}
        {bins.map((b,i)=><rect key={i} x={58+i*482/12} y={215-b.n/peak*174} width={482/12-1} height={b.n/peak*174} fill={teal} opacity=".8"><title>{fmt(b.a)}–{fmt(b.b)}: {b.n}</title></rect>)}
        {Array.from({length:5},(_,i)=><text key={i} x={58+i*482/4} y="232" textAnchor="middle" fontSize="11" fill="currentColor">{fmt(lo+(hi-lo)*i/4,1)}</text>)}
        <text x="299" y="253" textAnchor="middle" fontSize="12" fill="currentColor">Residual</text>
      </svg></div>
      <Plot title="Normal Q-Q plot" xLabel="Kuantil normal teoretis" yLabel="Residual terstandar (sampel)" points={pairs} lines={[{points:[{x:-max,y:-max},{x:max,y:max}],color:orange,dashed:true}]} xDomain={[-max,max]} yDomain={[-max,max]}/>
    </div>
    <Note>Titik yang kurang lebih mengikuti garis referensi mendukung kesesuaian bentuk normal; lengkungan sistematis atau ekor menjauh dapat menunjukkan penyimpangan. Normalitas galat bukan syarat ketakbiasan OLS; ia relevan untuk inferensi klasik pada sampel kecil. Grafik tidak membuktikan asumsi terpenuhi.</Note>
  </Panel>
}
function influenceData(x:number,y:number):Point[]{return [...generate('linear',26,2),{id:27,x,y}]}
function InfluenceLab(){
  const [x,setX]=useState(13),[y,setY]=useState(82)
  const data=influenceData(x,y),f=fitOLS(data)!,without=fitOLS(data.filter(d=>d.id!==27))!,r=f.rows.find(d=>d.id===27)!
  const levCut=2*f.p/f.n,cookCut=4/f.n,largest=[...f.rows].sort((a,b)=>(b.cook||0)-(a.cook||0)).slice(0,6)
  const presets=[{label:'Residual besar',x:5,y:91},{label:'Leverage tinggi, dekat garis',x:13,y:predict(without.beta,13)},{label:'Berpengaruh',x:13,y:82}]
  return <Panel title="Pencilan, leverage, dan pengaruh bukan hal yang sama" subtitle="Geser posisi satu peserta (ID 27). Model dengan dan tanpa peserta tersebut dihitung ulang untuk analisis sensitivitas.">
    <div className="flex flex-wrap gap-2">{presets.map(p=><button key={p.label} type="button" className={button} onClick={()=>{setX(p.x);setY(Math.round(p.y))}}>{p.label}</button>)}</div>
    <div className="grid gap-4 sm:grid-cols-2"><Slider label="Posisi X peserta terpilih (jam/hari)" value={x} min={1} max={15} step={.5} onChange={setX}/><Slider label="Skor peserta terpilih" value={y} min={20} max={100} onChange={setY}/></div>
    <RegressionPlot fit={f} data={data} selected={27} comparison={without}/>
    <div className="flex flex-wrap gap-3"><Legend color={blue}>Semua observasi</Legend><Legend color={violet}>Tanpa ID 27 (garis putus-putus)</Legend><Legend color={orange}>ID 27</Legend></div>
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4"><Metric label="Residual" value={fmt(r.residual)}/><Metric label="Residual studentized internal" value={fmt(r.studentized)} detail="e / [s√(1−h)]"/><Metric label="Leverage h" value={fmt(r.leverage,3)} detail={'Patokan 2p/n = '+fmt(levCut,3)}/><Metric label="Cook’s D" value={fmt(r.cook,3)} detail={'Patokan 4/n = '+fmt(cookCut,3)}/></div>
    <div className="grid gap-3 lg:grid-cols-2"><Plot title="Residual studentized vs leverage" xLabel="Leverage" yLabel="Residual studentized" points={f.rows.map(r=>({x:r.leverage,y:r.studentized,id:r.id}))} selected={27} zero/><Plot title="Cook’s distance per observasi" xLabel="Nomor observasi" yLabel="Cook’s D" points={f.rows.map(r=>({x:r.id,y:r.cook,id:r.id}))} lines={[{points:[{x:1,y:cookCut},{x:f.n,y:cookCut}],color:orange,dashed:true}]} selected={27} zero/></div>
    <div className="grid grid-cols-2 gap-2"><Metric label="Slope semua observasi" value={fmt(f.beta[1])}/><Metric label="Slope tanpa ID 27" value={fmt(without.beta[1])}/></div>
    <div className="overflow-x-auto"><table className="w-full min-w-[480px] text-sm"><thead className="bg-slate-100 dark:bg-slate-800"><tr>{['ID (Cook terbesar)','Residual','Leverage','Cook’s D'].map(v=><th key={v} className={td}>{v}</th>)}</tr></thead><tbody>{largest.map(r=><tr key={r.id} className={r.id===27?'bg-amber-50 dark:bg-amber-950/40':''}><th scope="row" className={td}>{r.id}</th><td className={td}>{fmt(r.residual)}</td><td className={td}>{fmt(r.leverage,3)}</td><td className={td}>{fmt(r.cook,3)}</td></tr>)}</tbody></table></div>
    <Note warning>Residual besar menandakan nilai outcome tidak cocok dengan prediksi; leverage tinggi menandakan posisi prediktor yang tidak biasa; Cook’s D menggabungkan keduanya untuk menilai pengaruh pada fitted values. Patokan |r| ≈ 2, 2p/n, atau 4/n hanyalah sinyal peninjauan (p termasuk intercept). Jangan hapus otomatis; periksa sumber, desain, dan sensitivitas.</Note>
  </Panel>
}
function DependenceLab(){
  const [rho,setRho]=useState(.75)
  const f=fitOLS(generate('dependent',85,3,rho))!,res=f.rows.map(r=>r.residual),lag=lagCorrelation(res),dw=durbinWatson(res)
  return <Panel title="Apakah residual saling berkaitan?" subtitle="Data ilustratif memiliki urutan pengamatan. Parameter rho mengontrol korelasi galat berurutan yang dibangkitkan, bukan nilai korelasi residual hasil fitting.">
    <Slider label="Korelasi galat pembangkit (rho)" value={rho} min={-.9} max={.9} step={.05} onChange={setRho}/>
    <Plot title="Residual menurut urutan pengamatan" xLabel="Urutan observasi" yLabel="Residual" points={f.rows.map(r=>({x:r.id,y:r.residual}))} connect zero/>
    <Plot title="Lag plot (residual sebelumnya vs saat ini)" xLabel="Residual t−1" yLabel="Residual t" points={res.slice(1).map((v,i)=>({x:res[i],y:v}))} zero/>
    <div className="grid grid-cols-2 gap-2"><Metric label="Korelasi residual lag 1" value={fmt(lag,3)}/><Metric label="Durbin–Watson" value={fmt(dw,3)} detail="Deskriptif; bukan uji formal dalam lab"/></div>
    <Note>Residual yang berkelompok atau mengikuti tren waktu memberi petunjuk ketergantungan. DW sekitar 2 sering sesuai dengan sedikit autokorelasi orde pertama, tetapi tidak menjamin independensi. Penelitian berulang atau berklaster mungkin memerlukan mixed model, GEE, atau standard error yang sesuai desain.</Note>
  </Panel>
}
function GuideLab(){
  const [quadratic,setQuadratic]=useState(false)
  const code='/* Model linear; gunakan data dan variabel numerik yang sesuai */\nproc reg data=work.data;\n  model skor = waktu_merawat'+(quadratic?' waktu_merawat_sq':'')+' / influence;\n  output out=work.diagnostik p=prediksi r=residual\n    student=resid_student h=leverage cookd=cook_d;\nrun;\nquit;\n\nproc sgplot data=work.diagnostik;\n  scatter x=prediksi y=residual;\n  refline 0 / axis=y;\nrun;'
  return <div className="space-y-4"><Panel title="Panduan membaca diagnostik">
    <div className="overflow-x-auto"><table className="w-full min-w-[650px] text-sm"><thead className="bg-slate-100 dark:bg-slate-800"><tr>{['Temuan','Kemungkinan masalah','Tindak lanjut'].map(x=><th key={x} className={td}>{x}</th>)}</tr></thead><tbody>{[
      ['Lengkungan pada residual','Bentuk mean tidak sesuai','Periksa scatterplot; pertimbangkan bentuk nonlinier beralasan'],
      ['Kipas pada residual','Varians tidak konstan','Pertimbangkan SE robust atau model varians yang sesuai'],
      ['Q-Q menyimpang di ekor','Galat tidak normal atau observasi ekstrem','Periksa inferensi, sumber data, dan sensitivitas'],
      ['Cook’s D / leverage tinggi','Pengaruh pengamatan tertentu','Verifikasi dan bandingkan hasil dengan/tanpa titik sebagai sensitivitas'],
      ['Pola residual menurut urutan','Ketergantungan / struktur desain','Tinjau pengukuran berulang dan model yang sesuai'],
    ].map((row,i)=><tr key={i}>{row.map((v,j)=><td key={j} className={td}>{v}</td>)}</tr>)}</tbody></table></div>
    <Note>Diagnostik bukan metode memilih model hanya demi p-value. Prioritaskan pertanyaan penelitian, desain, estimand, asumsi, dan dokumentasi keputusan.</Note>
  </Panel><Panel title="Contoh kode SAS" subtitle="Template untuk PROC REG. Jalankan pada SAS asli; bukan engine SAS di dalam komponen.">
    <div className="flex flex-wrap gap-2"><Choice selected={!quadratic} onClick={()=>setQuadratic(false)}>Linear</Choice><Choice selected={quadratic} onClick={()=>setQuadratic(true)}>Kuadratik</Choice></div>
    <pre className="overflow-x-auto rounded-xl bg-slate-950 p-4 text-xs leading-relaxed text-white"><code>{(quadratic?'data work.data_quad;\n  set work.data;\n  waktu_merawat_sq = waktu_merawat**2;\nrun;\n\n':'')+(quadratic?code.replace('data=work.data;','data=work.data_quad;'):code)}</code></pre>
    <p className="text-xs text-slate-500">P = prediksi, R = residual, STUDENT = residual studentized internal, H = leverage, COOKD = Cook’s D. Nama variabel adalah contoh dan harus disesuaikan dengan dataset.</p>
  </Panel></div>
}
const questions=[
  {q:'Jika nilai teramati 70 dan prediksi 65, berapa residual?',options:['−5','5','135'],a:1,why:'Residual = y − ŷ = 70 − 65 = 5.'},
  {q:'Residual membentuk pola U. Apa dugaan awal?',options:['Hubungan mungkin nonlinier','Data pasti salah','Semua asumsi terpenuhi'],a:0,why:'Pola U dapat menunjukkan bentuk hubungan mean belum ditangkap garis lurus.'},
  {q:'Residual berbentuk kipas berarti apa?',options:['Semua peserta mempunyai nilai sama','Regresi pasti kausal','Varians galat mungkin tidak konstan'],a:2,why:'Kipas adalah petunjuk heteroskedastisitas, bukan bukti otomatis.'},
  {q:'Satu titik memiliki leverage tinggi. Apakah selalu berpengaruh besar?',options:['Ya','Tidak; pengaruh juga bergantung pada residual dan model','Ya jika ukuran sampel besar'],a:1,why:'Titik jauh dalam ruang prediktor bisa dekat garis sehingga Cook’s D rendah.'},
  {q:'Apa tindakan saat Cook’s distance tinggi?',options:['Verifikasi data dan analisis sensitivitas','Hapus otomatis agar hasil signifikan','Ubah outcome agar cocok'],a:0,why:'Pengamatan valid dapat tetap berpengaruh. Dokumentasikan pengecekan dan keputusan.'},
  {q:'Residual tampak normal. Apakah semua asumsi regresi pasti benar?',options:['Ya','Ya jika R² tinggi','Tidak, masih periksa desain, varians, dan bentuk model'],a:2,why:'Q-Q plot hanya memberi informasi tentang bentuk distribusi residual.'},
]
function QuizLab(){
  const [answers,setAnswers]=useState<Record<number,number>>({}),id=useId()
  return <Panel title="Latihan pemahaman" subtitle="Pilih satu jawaban dan lihat alasan statistiknya."><div className="flex items-center justify-between gap-2"><strong className="text-teal-700 dark:text-teal-300">Benar: {questions.filter((q,i)=>answers[i]===q.a).length}/{questions.length}</strong><button type="button" className={button} onClick={()=>setAnswers({})}>Ulangi</button></div>
    {questions.map((q,i)=><fieldset key={i} className="space-y-2 rounded-xl border border-slate-200 p-3 dark:border-slate-700"><legend className="px-1 text-sm font-semibold">{i+1}. {q.q}</legend>{q.options.map((v,j)=><label key={j} className={'flex cursor-pointer items-start gap-2 rounded-lg p-2 text-sm '+(answers[i]===j?'bg-teal-50 dark:bg-teal-950':'hover:bg-slate-50 dark:hover:bg-slate-800')}><input type="radio" name={id+'-'+i} checked={answers[i]===j} onChange={()=>setAnswers(a=>({...a,[i]:j}))} className="mt-1 accent-teal-600"/>{v}</label>)}{answers[i]!==undefined&&<Note warning={answers[i]!==q.a}><strong>{answers[i]===q.a?'Benar!':'Belum tepat.'}</strong> {q.why}</Note>}</fieldset>)}
  </Panel>
}
export default function RegressionDiagnosticsVisualization(){
  const [tab,setTab]=useState<Tab>('residual')
  const panels:Record<Tab,ReactNode>={residual:<ResidualLab/>,patterns:<PatternsLab/>,normal:<NormalLab/>,influence:<InfluenceLab/>,dependence:<DependenceLab/>,guide:<GuideLab/>,quiz:<QuizLab/>}
  return <section aria-label="Laboratorium Diagnostik Regresi" className="my-8 space-y-5 text-slate-900 dark:text-slate-100">
    <header className="rounded-2xl border border-teal-200 bg-teal-50 p-5 sm:p-6 dark:border-teal-900 dark:bg-teal-950/50">
      <p className="text-xs font-semibold uppercase tracking-wider text-teal-700 dark:text-teal-300">Interactive Statistics Lab</p>
      <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">Diagnostik Regresi</h2>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">Belajar mengenali keterbatasan model melalui visualisasi residual. Ubah data, pasang ulang regresi, dan lihat bagaimana pola serta observasi tertentu memengaruhi hasil.</p>
    </header>
    <nav aria-label="Bagian laboratorium" className="flex flex-wrap gap-2">{tabs.map(t=><Choice key={t.id} selected={tab===t.id} onClick={()=>setTab(t.id)}>{t.label}</Choice>)}</nav>
    {panels[tab]}
    <p className="text-xs text-slate-500 dark:text-slate-400">Seluruh data sintetis. Diagnostik dan ambang dalam lab merupakan alat pembelajaran untuk regresi linear OLS, bukan aturan penghapusan data atau hasil penelitian nyata.</p>
  </section>
}
