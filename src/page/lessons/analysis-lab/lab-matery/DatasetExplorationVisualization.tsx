import { useId, useState, type ReactNode } from 'react'

/** Research Academy — Eksplorasi Dataset.
 * React + TypeScript + Tailwind; semua data sintetis, tidak memerlukan backend.
 * Pemeriksaan menandai masalah, tidak mengubah atau menghapus data mentah.
 */
type Row={record:number;id:string;visit:'Baseline'|'Follow-up';age:number|null;care:number|null;diet:number|null;activity:number|null;group:string|null;date:string}
type Key=Exclude<keyof Row,'record'>
type NumKey='age'|'care'|'diet'|'activity'
type Kind='missing'|'range'|'code'|'category'|'date'|'duplicate'|'conflict'
type Issue={record:number;key:Key;kind:Kind;message:string}
type Tab='overview'|'dictionary'|'distribution'|'missing'|'keys'|'quality'|'quiz'
const tabs:{id:Tab;label:string}[]=[
  {id:'overview',label:'Dataset explorer'},{id:'dictionary',label:'Kamus data'},
  {id:'distribution',label:'Distribusi & hubungan'},{id:'missing',label:'Kelengkapan'},
  {id:'keys',label:'Unit & duplikasi'},{id:'quality',label:'Pemeriksaan mutu'},
  {id:'quiz',label:'Latihan'},
]
const numKeys:NumKey[]=['age','care','diet','activity']
const fields:{key:Key;label:string;type:string;unit:string;definition:string;rule:string}[]=[
  {key:'id',label:'ID peserta',type:'Karakter · identifier',unit:'—',definition:'ID penghubung kunjungan orang yang sama.',rule:'ID tidak kosong; bukan kunci tunggal rekaman kunjungan.'},
  {key:'visit',label:'Kunjungan',type:'Kategorik · nominal',unit:'—',definition:'Tahap pengumpulan data.',rule:'Baseline atau Follow-up; satu kunjungan per tahap per peserta.'},
  {key:'age',label:'Usia',type:'Numerik · tahun bulat',unit:'tahun',definition:'Usia dalam tahun penuh saat baseline, disalin ke rekaman kunjungan.',rule:'60–85, batas protokol simulasi.'},
  {key:'care',label:'Waktu merawat',type:'Numerik · kontinu',unit:'jam/hari',definition:'Rata-rata waktu merawat per hari, data ilustratif.',rule:'0–24; 999 merupakan kode khusus yang perlu verifikasi.'},
  {key:'diet',label:'Skor pola makan',type:'Numerik · skor',unit:'poin',definition:'Skor hipotesis pembelajaran; bukan instrumen tervalidasi.',rule:'0–100 menurut skala simulasi.'},
  {key:'activity',label:'Aktivitas fisik',type:'Numerik · durasi',unit:'menit/hari',definition:'Durasi aktivitas fisik dalam satu hari.',rule:'0–1440; tidak lebih dari 24 jam.'},
  {key:'group',label:'Status perawatan',type:'Kategorik · nominal',unit:'—',definition:'Kelompok partisipasi merawat dalam studi simulasi.',rule:'Merawat atau Tidak merawat.'},
  {key:'date',label:'Tanggal',type:'Tanggal (string ISO)',unit:'YYYY-MM-DD',definition:'Tanggal pengumpulan pengamatan.',rule:'Tanggal kalender valid dan sesuai periode simulasi 2026.'},
]
const label=(k:Key)=>fields.find(f=>f.key===k)!.label
const fmt=(x:number,d=1)=>Number.isFinite(x)?x.toLocaleString('id-ID',{minimumFractionDigits:d,maximumFractionDigits:d}):'—'
const mean=(a:number[])=>a.length?a.reduce((s,v)=>s+v,0)/a.length:NaN
const sd=(a:number[])=>a.length>1?Math.sqrt(a.reduce((s,v)=>s+(v-mean(a))**2,0)/(a.length-1)):NaN
const quantile=(a:number[],p:number)=>{if(!a.length)return NaN;const s=[...a].sort((x,y)=>x-y),i=(s.length-1)*p,l=Math.floor(i);return s[l]+(i-l)*(s[Math.ceil(i)]-s[l])}
const pct=(n:number,d:number)=>d?100*n/d:NaN
const isMissing=(v:unknown)=>v===null||v===undefined||v===''
// const isNumKey=(k:Key):k is NumKey=>numKeys.includes(k as NumKey)
function rng(seed:number){let s=seed>>>0;return()=>{s=(Math.imul(1664525,s)+1013904223)>>>0;return (s+.5)/4294967296}}
function makeDataset(withIssues:boolean):Row[]{
  const r=rng(202601),rows:Row[]=[]
  for(let i=1;i<=60;i++){
    const id='P'+String(i).padStart(3,'0'),age=60+Math.floor(r()*26),carer=r()<.65
    const visits:Row['visit'][]=i<=30?['Baseline','Follow-up']:['Baseline']
    visits.forEach((visit,j)=>{
      rows.push({record:rows.length+1,id,visit,age,care:carer?Math.round(r()*80)/10:0,diet:Math.round(35+r()*55),activity:Math.round(r()*150),group:carer?'Merawat':'Tidak merawat',date:'2026-'+(j?'07':'01')+'-'+String(1+i%27).padStart(2,'0')})
    })
  }
  if(withIssues){
    rows[2]={...rows[2],diet:null}
    rows[9]={...rows[9],care:null,activity:null}
    rows[19]={...rows[19],diet:null,group:null}
    rows[25]={...rows[25],age:126}
    rows[34]={...rows[34],care:999}
    rows[43]={...rows[43],activity:-15}
    rows[51]={...rows[51],group:'merawat '}
    rows[65]={...rows[65],date:'2026-02-30'}
    rows[72]={...rows[72],diet:108}
    rows.push({...rows[0],record:rows.length+1})
    rows.push({...rows[5],record:rows.length+1,diet:(rows[5].diet??60)+5})
  }
  return rows
}
const composite=(r:Row)=>r.id+'|'+r.visit
const signature=(r:Row)=>JSON.stringify(fields.map(f=>r[f.key]))
function keyGroups(rows:Row[],key:(r:Row)=>string){
  const groups=new Map<string,Row[]>()
  rows.forEach(r=>{const k=key(r),old=groups.get(k)??[];old.push(r);groups.set(k,old)})
  return [...groups.entries()].map(([key,records])=>({key,records,conflict:new Set(records.map(signature)).size>1})).filter(g=>g.records.length>1)
}
function validDate(s:string){if(!/^2026-\d{2}-\d{2}$/.test(s))return false;const d=new Date(s+'T00:00:00Z');return Number.isFinite(d.getTime())&&d.toISOString().slice(0,10)===s}
function inspect(rows:Row[]):Issue[]{
  const issues:Issue[]=[]
  const add=(r:Row,key:Key,kind:Kind,message:string)=>issues.push({record:r.record,key,kind,message})
  rows.forEach(r=>{
    fields.forEach(f=>{if(isMissing(r[f.key]))add(r,f.key,'missing','Nilai tidak tersedia.')})
    if(r.age!==null&&(r.age<60||r.age>85||!Number.isInteger(r.age)))add(r,'age','range','Tidak sesuai rentang usia baseline pada protokol simulasi.')
    if(r.care===999)add(r,'care','code','Kode 999 perlu dikonfirmasi sebagai missing khusus; bukan jam/hari.')
    else if(r.care!==null&&(r.care<0||r.care>24))add(r,'care','range','Durasi di luar 0–24 jam per hari.')
    if(r.diet!==null&&(r.diet<0||r.diet>100))add(r,'diet','range','Di luar skala skor 0–100.')
    if(r.activity!==null&&(r.activity<0||r.activity>1440))add(r,'activity','range','Durasi di luar 0–1440 menit per hari.')
    if(r.group!==null&&!['Merawat','Tidak merawat'].includes(r.group))add(r,'group','category','Kategori tidak cocok dengan kamus; periksa ejaan/spasi.')
    if(!validDate(r.date))add(r,'date','date','Tanggal tidak valid atau di luar periode simulasi.')
  })
  keyGroups(rows,composite).forEach(g=>g.records.forEach(r=>add(r,'id',g.conflict?'conflict':'duplicate',g.conflict?'Kunci ID + kunjungan sama, isi berbeda.':'Kunci ID + kunjungan dan isi identik.')))
  return issues
}
const invalidKinds:Kind[]=['range','code','category','date']
function numeric(rows:Row[],key:NumKey,issues:Issue[],excludeFlagged:boolean){
  const blocked=new Set(issues.filter(i=>i.key===key&&invalidKinds.includes(i.kind)).map(i=>i.record))
  return rows.filter(r=>!excludeFlagged||!blocked.has(r.record)).flatMap(r=>typeof r[key]==='number'&&Number.isFinite(r[key])?[r[key] as number]:[])
}
function profile(rows:Row[],key:Key){
  const values=rows.map(r=>r[key]).filter(v=>!isMissing(v)),freq=new Map<string,number>()
  values.forEach(v=>{const k=String(v);freq.set(k,(freq.get(k)??0)+1)})
  return {n:values.length,missing:rows.length-values.length,unique:freq.size,freq:[...freq.entries()].sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0]))}
}
function histogram(a:number[],bins=10){
  if(!a.length)return []
  const lo=Math.min(...a),hi=Math.max(...a),w=(hi-lo||1)/bins
  const b=Array.from({length:bins},(_,i)=>({lo:lo+i*w,hi:lo+(i+1)*w,n:0}))
  a.forEach(v=>b[Math.min(bins-1,Math.max(0,Math.floor((v-lo)/w)))].n++)
  return b
}
const card='rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6 dark:border-slate-700 dark:bg-slate-900'
const button='rounded-xl border border-slate-200 px-3 py-2 text-sm font-medium transition hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal-600 dark:border-slate-700 dark:hover:bg-slate-800'
const input='w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-950'
const td='border-b border-slate-200 px-3 py-3 text-left align-top dark:border-slate-700'
const teal='#0d9488',orange='#d97706',violet='#7c3aed'
function Panel({title,subtitle,children}:{title:string;subtitle?:string;children:ReactNode}){return <section className={card}><h3 className="text-lg font-semibold tracking-tight">{title}</h3>{subtitle&&<p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{subtitle}</p>}<div className="mt-5 space-y-4">{children}</div></section>}
function Metric({label,value,detail}:{label:string;value:string;detail?:string}){return <div className="min-w-0 rounded-xl bg-slate-50 p-3 dark:bg-slate-800"><p className="text-xs text-slate-500 dark:text-slate-400">{label}</p><p className="mt-1 break-words text-xl font-semibold tabular-nums sm:text-2xl">{value}</p>{detail&&<p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">{detail}</p>}</div>}
function Note({children,warning=false}:{children:ReactNode;warning?:boolean}){return <div className={'rounded-xl border p-3 text-sm leading-relaxed '+(warning?'border-amber-200 bg-amber-50 text-amber-950 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-100':'border-teal-200 bg-teal-50 text-teal-950 dark:border-teal-900 dark:bg-teal-950/40 dark:text-teal-100')}>{children}</div>}
function Choice({selected,children,onClick}:{selected:boolean;children:ReactNode;onClick:()=>void}){return <button type="button" aria-pressed={selected} onClick={onClick} className={button+(selected?' !border-teal-600 !bg-teal-50 !text-teal-800 dark:!bg-teal-950 dark:!text-teal-200':'')}>{children}</button>}
function Legend({color,children}:{color:string;children:ReactNode}){return <span className="inline-flex items-center gap-2 text-xs"><span className="h-3 w-3 rounded-sm" style={{background:color}}/>{children}</span>}
type Props={rows:Row[];issues:Issue[]}
const issueNames:Record<Kind,string>={missing:'Tidak tersedia',range:'Di luar aturan',code:'Kode khusus',category:'Kategori tidak standar',date:'Tanggal tidak valid',duplicate:'Rekaman identik',conflict:'Kunci bertentangan'}
function RawTable({rows,issues,limit=8}:{rows:Row[];issues:Issue[];limit?:number}){
  return <div className="overflow-x-auto"><table className="w-full min-w-[850px] text-sm"><thead className="bg-slate-100 dark:bg-slate-800"><tr><th className={td}>Baris</th>{fields.map(f=><th key={f.key} className={td}>{f.label}</th>)}</tr></thead><tbody>{rows.slice(0,limit).map(r=><tr key={r.record}><td className={td}>{r.record}</td>{fields.map(f=>{const flags=issues.filter(i=>i.record===r.record&&i.key===f.key);return <td key={f.key} className={td+' whitespace-nowrap '+(flags.length?'bg-amber-50 text-amber-900 dark:bg-amber-950/40 dark:text-amber-200':'')} title={flags.map(i=>i.message).join(' ')}>{isMissing(r[f.key])?'∅':typeof r[f.key]==='number'?fmt(r[f.key] as number,Number.isInteger(r[f.key])?0:1):String(r[f.key])}</td>})}</tr>)}</tbody></table></div>
}
function Overview({rows,issues}:Props){
  const [query,setQuery]=useState(''),[onlyFlagged,setOnlyFlagged]=useState(false),[sort,setSort]=useState<Key|'record'>('record'),[desc,setDesc]=useState(false),[page,setPage]=useState(0)
  const flagged=new Set(issues.map(i=>i.record)),ids=new Set(rows.map(r=>r.id)),cells=rows.length*fields.length,missing=issues.filter(i=>i.kind==='missing').length,filtered=rows.filter(r=>(!onlyFlagged||flagged.has(r.record))&&Object.values(r).some(v=>String(v??'').toLowerCase().includes(query.toLowerCase())))
  const ordered=[...filtered].sort((a,b)=>{const x=a[sort],y=b[sort];if(isMissing(x))return isMissing(y)?0:1;if(isMissing(y))return -1;const c=typeof x==='number'&&typeof y==='number'?x-y:String(x).localeCompare(String(y));return desc?-c:c})
  const pages=Math.max(1,Math.ceil(ordered.length/8)),current=Math.min(page,pages-1)
  return <Panel title="Kenali isi dataset" subtitle="Setiap baris adalah satu rekaman kunjungan, bukan selalu satu orang. Data terdiri dari peserta usia lanjut dan pengukuran simulasi.">
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4"><Metric label="Rekaman/baris" value={String(rows.length)}/><Metric label="Peserta unik" value={String(ids.size)}/><Metric label="Variabel" value={String(fields.length)}/><Metric label="Sel missing" value={missing+' / '+cells} detail={fmt(pct(missing,cells))+'% dari semua sel'}/></div>
    <div className="flex flex-wrap items-end gap-3"><label className="min-w-[130px] flex-1 text-sm">Cari nilai atau ID<input className={input+' mt-1'} value={query} placeholder="Contoh: P001" onChange={e=>{setQuery(e.target.value);setPage(0)}}/></label><label className="min-w-[130px] flex-1 text-sm">Urutkan berdasarkan<select className={input+' mt-1'} value={sort} onChange={e=>{setSort(e.target.value as Key|'record');setPage(0)}}><option value="record">Nomor baris</option>{fields.map(f=><option key={f.key} value={f.key}>{f.label}</option>)}</select></label><button className={button} type="button" onClick={()=>{setDesc(v=>!v);setPage(0)}}>{desc?'Menurun ↓':'Meningkat ↑'}</button><label className="flex items-center gap-2 text-sm"><input type="checkbox" className="accent-teal-600" checked={onlyFlagged} onChange={e=>{setOnlyFlagged(e.target.checked);setPage(0)}}/>Baris bertanda saja</label></div>
    <RawTable rows={ordered.slice(current*8,current*8+8)} issues={issues}/>
    <div className="flex flex-wrap items-center justify-between gap-2"><span className="text-xs text-slate-500">{filtered.length} rekaman cocok · halaman {current+1}/{pages}</span><div className="flex gap-2"><button type="button" className={button+' disabled:opacity-40'} disabled={current===0} onClick={()=>setPage(current-1)}>Sebelumnya</button><button type="button" className={button+' disabled:opacity-40'} disabled={current===pages-1} onClick={()=>setPage(current+1)}>Berikutnya</button></div></div>
    <Note>Kotak berwarna amber menandai sel atau kunci yang perlu ditinjau. ∅ adalah nilai kosong. Pencarian dan pengurutan hanya mengubah tampilan tabel, bukan data asli. Nomor baris adalah metadata penelusuran, bukan variabel analisis.</Note>
  </Panel>
}
function Dictionary({rows,issues}:Props){
  const [key,setKey]=useState<Key>('care'),f=fields.find(f=>f.key===key)!,p=profile(rows,key),flag=issues.filter(i=>i.key===key&&invalidKinds.includes(i.kind)).length
  return <Panel title="Kamus data dan profil variabel" subtitle="Tipe penyimpanan, makna, satuan, dan aturan harus dibaca sebelum menghitung statistik.">
    <div className="overflow-x-auto"><table className="w-full min-w-[720px] text-sm"><thead className="bg-slate-100 dark:bg-slate-800"><tr>{['Variabel','Tipe / skala','Satuan','Terisi','Nilai unik','Missing'].map(h=><th key={h} className={td}>{h}</th>)}</tr></thead><tbody>{fields.map(f=>{const p=profile(rows,f.key);return <tr key={f.key} className={f.key===key?'bg-teal-50 dark:bg-teal-950/40':''}><th className={td}><button className="text-left font-semibold text-teal-700 underline dark:text-teal-300" type="button" onClick={()=>setKey(f.key)}>{f.label}</button></th><td className={td}>{f.type}</td><td className={td}>{f.unit}</td><td className={td}>{p.n}</td><td className={td}>{p.unique}</td><td className={td}>{p.missing}</td></tr>})}</tbody></table></div>
    <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800"><strong>{f.label}</strong><p className="mt-2 text-sm">{f.definition}</p><p className="mt-2 text-sm"><strong>Aturan:</strong> {f.rule}</p></div>
    <div className="grid grid-cols-3 gap-2"><Metric label="Terisi (belum divalidasi)" value={String(p.n)}/><Metric label="Missing" value={String(p.missing)}/><Metric label="Pelanggaran aturan" value={String(flag)}/></div>
    <Note>Nilai terisi tidak selalu valid. ID peserta dapat berupa angka atau teks, tetapi bukan variabel numerik yang bermakna untuk menghitung mean. Batas dalam kamus ini khusus data simulasi.</Note>
  </Panel>
}
function Hist({data}:{data:number[]}){
  const b=histogram(data)
  if(!b.length)return <Note warning>Tidak ada data numerik untuk digambar.</Note>
  const max=Math.max(1,...b.map(v=>v.n)),lo=b[0].lo,hi=b[b.length-1].hi
  return <svg viewBox="0 0 560 240" className="w-full text-slate-500" role="img" aria-label="Histogram frekuensi">
    {[0,.25,.5,.75,1].map(v=><g key={v}><line x1="50" x2="530" y1={195-v*158} y2={195-v*158} stroke="currentColor" opacity=".14"/><text x="43" y={199-v*158} fontSize="11" fill="currentColor" textAnchor="end">{fmt(max*v,1)}</text></g>)}
    {b.map((v,i)=><rect key={i} x={50+i*48} y={195-v.n/max*158} width="47" height={v.n/max*158} fill={teal} opacity=".8"><title>{fmt(v.lo)}–{fmt(v.hi)}: {v.n}</title></rect>)}
    {[0,.25,.5,.75,1].map(v=><text key={v} x={50+480*v} y="211" fill="currentColor" fontSize="11" textAnchor="middle">{fmt(lo+(hi-lo)*v,1)}</text>)}<text x="290" y="232" fontSize="12" fill="currentColor" textAnchor="middle">Nilai variabel</text>
  </svg>
}
function Distribution({rows,issues}:Props){
  const [key,setKey]=useState<NumKey>('care'),[exclude,setExclude]=useState(false),[xKey,setXKey]=useState<NumKey>('care'),[yKey,setYKey]=useState<NumKey>('diet')
  const all=numeric(rows,key,issues,false),a=numeric(rows,key,issues,exclude),categories=profile(rows,'group')
  const blocked=new Set(issues.filter(i=>invalidKinds.includes(i.kind)&&(i.key===xKey||i.key===yKey)).map(i=>i.record))
  const pairs=rows.filter(r=>(!exclude||!blocked.has(r.record))&&typeof r[xKey]==='number'&&typeof r[yKey]==='number').map(r=>({id:r.id,record:r.record,x:r[xKey] as number,y:r[yKey] as number,visit:r.visit}))
  const xl=Math.min(0,...pairs.map(p=>p.x)),xh=Math.max(1,...pairs.map(p=>p.x)),yl=Math.min(0,...pairs.map(p=>p.y)),yh=Math.max(1,...pairs.map(p=>p.y)),x=(v:number)=>50+(v-xl)/(xh-xl)*480,y=(v:number)=>200-(v-yl)/(yh-yl)*160
  return <div className="space-y-4"><Panel title="Distribusi numerik dan nilai ekstrem" subtitle="Bandingkan histogram mentah dengan pratinjau yang mengecualikan nilai numerik bertanda. Tidak ada perubahan data asli.">
    <div className="flex flex-wrap gap-2">{numKeys.map(k=><Choice key={k} selected={key===k} onClick={()=>setKey(k)}>{label(k)}</Choice>)}</div>
    <div className="flex flex-wrap gap-2"><Choice selected={!exclude} onClick={()=>setExclude(false)}>Semua nilai numerik mentah</Choice><Choice selected={exclude} onClick={()=>setExclude(true)}>Pratinjau tanpa nilai bertanda</Choice></div>
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4"><Metric label="n ditampilkan" value={String(a.length)} detail={'Terisi: '+all.length}/><Metric label="Mean" value={fmt(mean(a))}/><Metric label="Median" value={fmt(quantile(a,.5))}/><Metric label="SD sampel" value={fmt(sd(a))}/><Metric label="Min" value={a.length?fmt(Math.min(...a)):'—'}/><Metric label="Q1" value={fmt(quantile(a,.25))}/><Metric label="Q3" value={fmt(quantile(a,.75))}/><Metric label="Max" value={a.length?fmt(Math.max(...a)):'—'}/></div>
    <Hist data={a}/><Note warning>Pratinjau mengecualikan {all.length-a.length} nilai numerik bertanda pada variabel ini. Ini hanya simulasi dampak, bukan persetujuan untuk menghapus data. Kode 999 tidak dihitung sebagai null sampai definisinya diverifikasi.</Note>
  </Panel><Panel title="Distribusi kategori" subtitle="Frekuensi status perawatan mentah. Kategori yang salah eja tetap dipisahkan.">
    {categories.freq.map(([value,n])=><div key={value}><div className="flex justify-between gap-2 text-sm"><span className="whitespace-pre-wrap">{JSON.stringify(value)}</span><strong>{n}/{categories.n} ({fmt(pct(n,categories.n))}%)</strong></div><div className="mt-1 h-3 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800"><div className="h-full rounded-full bg-teal-600" style={{width:pct(n,categories.n)+'%'}}/></div></div>)}
    <p className="text-xs text-slate-500">Persentase respons terisi, termasuk kategori belum tervalidasi. Missing: {categories.missing}/{rows.length} ({fmt(pct(categories.missing,rows.length))}%).</p>
  </Panel><Panel title="Eksplorasi hubungan dua variabel" subtitle="Scatterplot per rekaman kunjungan, bukan bukti kausal atau uji inferensi.">
    <div className="grid grid-cols-2 gap-3"><label className="text-sm">Sumbu X<select className={input+' mt-1'} value={xKey} onChange={e=>setXKey(e.target.value as NumKey)}>{numKeys.map(k=><option key={k} value={k}>{label(k)}</option>)}</select></label><label className="text-sm">Sumbu Y<select className={input+' mt-1'} value={yKey} onChange={e=>setYKey(e.target.value as NumKey)}>{numKeys.map(k=><option key={k} value={k}>{label(k)}</option>)}</select></label></div>
    <p className="text-xs text-slate-500">Pasangan tersedia: {pairs.length}/{rows.length}. {exclude?'Pratinjau tanpa nilai bertanda.':'Nilai mentah.'}</p>
    <svg viewBox="0 0 560 248" className="w-full text-slate-500" role="img" aria-label={label(xKey)+' terhadap '+label(yKey)}>{[0,.25,.5,.75,1].map(v=><g key={v}><line x1="50" x2="530" y1={y(yl+(yh-yl)*v)} y2={y(yl+(yh-yl)*v)} stroke="currentColor" opacity=".14"/><text x="43" y={y(yl+(yh-yl)*v)+4} textAnchor="end" fontSize="10" fill="currentColor">{fmt(yl+(yh-yl)*v,1)}</text><text x={x(xl+(xh-xl)*v)} y="218" textAnchor="middle" fontSize="10" fill="currentColor">{fmt(xl+(xh-xl)*v,1)}</text></g>)}{pairs.map(p=><circle key={p.record} cx={x(p.x)} cy={y(p.y)} r="3.5" fill={p.visit==='Baseline'?teal:violet} opacity=".65"><title>{p.id+' '+p.visit+': '+fmt(p.x)+', '+fmt(p.y)}</title></circle>)}<text x="290" y="240" textAnchor="middle" fill="currentColor" fontSize="12">{label(xKey)}</text><text x="11" y="120" transform="rotate(-90 11 120)" textAnchor="middle" fill="currentColor" fontSize="11">{label(yKey)}</text></svg>
    <div className="flex flex-wrap gap-3"><Legend color={teal}>Baseline</Legend><Legend color={violet}>Follow-up</Legend></div><Note>Periksa apakah pola tampak dipengaruhi nilai ekstrem atau kunjungan berulang. Korelasi dan metode inferensi harus mempertimbangkan unit, desain, dan data hilang.</Note>
  </Panel></div>
}
function Missing({rows,issues}:Props){
  const [page,setPage]=useState(0),[only,setOnly]=useState(false)
  const view=only?rows.filter(r=>fields.some(f=>isMissing(r[f.key]))):rows,pages=Math.max(1,Math.ceil(view.length/18)),current=Math.min(page,pages-1),slice=view.slice(current*18,current*18+18)
  const complete=rows.filter(r=>fields.every(f=>!isMissing(r[f.key]))).length
  return <Panel title="Peta kelengkapan data" subtitle="Missing dihitung berdasarkan sel kosong; nilai terisi yang melanggar aturan ditandai terpisah.">
    <div className="grid grid-cols-2 gap-2"><Metric label="Rekaman tanpa sel kosong" value={complete+' / '+rows.length}/><Metric label="Minimal satu sel kosong" value={(rows.length-complete)+' / '+rows.length}/></div>
    <div className="space-y-3">{fields.map(f=>{const p=profile(rows,f.key);return <div key={f.key}><div className="flex justify-between gap-2 text-sm"><span>{f.label}</span><strong>{p.missing}/{rows.length} ({fmt(pct(p.missing,rows.length))}%)</strong></div><div className="mt-1 flex h-3 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800"><div className="bg-teal-600" style={{width:pct(p.n,rows.length)+'%'}}/><div className="bg-amber-500" style={{width:pct(p.missing,rows.length)+'%'}}/></div></div>})}</div>
    <div className="flex items-center justify-between gap-2"><label className="flex items-center gap-2 text-sm"><input type="checkbox" className="accent-teal-600" checked={only} onChange={e=>{setOnly(e.target.checked);setPage(0)}}/>Hanya baris yang memiliki missing</label><span className="text-xs text-slate-500">{view.length} rekaman</span></div>
    <div className="overflow-x-auto"><table className="w-full min-w-[660px] text-xs"><thead><tr><th className="p-1 text-left">ID · visit</th>{fields.map(f=><th className="p-1 text-center" key={f.key}>{f.label}</th>)}</tr></thead><tbody>{slice.map(r=><tr key={r.record}><th className="whitespace-nowrap p-1 text-left font-normal">{r.id} · {r.visit}</th>{fields.map(f=>{const missing=isMissing(r[f.key]),flag=issues.some(i=>i.record===r.record&&i.key===f.key&&invalidKinds.includes(i.kind));return <td key={f.key} className="p-1"><div title={f.label+': '+(missing?'missing':flag?'terisi, perlu verifikasi':'terisi')} className="rounded-sm py-1 text-center text-white" style={{background:missing?orange:flag?violet:teal}}>{missing?'∅':flag?'!':'✓'}</div></td>})}</tr>)}</tbody></table></div>
    <div className="flex flex-wrap justify-between gap-2"><div className="flex flex-wrap gap-3"><Legend color={teal}>Terisi</Legend><Legend color={orange}>Missing</Legend><Legend color={violet}>Terisi, bertanda</Legend></div><div className="flex gap-2"><button type="button" className={button+' disabled:opacity-40'} disabled={current===0} onClick={()=>setPage(current-1)}>←</button><button type="button" className={button+' disabled:opacity-40'} disabled={current>=pages-1} onClick={()=>setPage(current+1)}>→</button></div></div>
    <Note>Baris lengkap belum tentu benar. Pola missing yang terkonsentrasi pada variabel atau kelompok memberi petunjuk untuk investigasi; tidak cukup menentukan MCAR, MAR, atau MNAR.</Note>
  </Panel>
}
function Keys({rows,issues}:Props){
  const [compositeKey,setCompositeKey]=useState(true),groups=keyGroups(rows,compositeKey?composite:r=>r.id),unique=new Set(rows.map(compositeKey?composite:r=>r.id)).size,repeat=rows.length-unique
  const trueGroups=keyGroups(rows,composite),exact=trueGroups.filter(g=>!g.conflict),conflicts=trueGroups.filter(g=>g.conflict)
  return <Panel title="Satu baris belum tentu satu peserta" subtitle="Bandingkan keunikan ID peserta dengan kunci gabungan ID + tahap kunjungan.">
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3"><Metric label="Baris keseluruhan" value={String(rows.length)}/><Metric label="Peserta unik" value={String(new Set(rows.map(r=>r.id)).size)}/><Metric label="Kunci kunjungan unik" value={String(new Set(rows.map(composite)).size)}/></div>
    <div className="rounded-xl border border-slate-200 p-3 dark:border-slate-700"><strong className="text-sm">Contoh peserta P001</strong><div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">{rows.filter(r=>r.id==='P001').map(r=><div key={r.record} className="rounded-lg bg-slate-50 p-3 dark:bg-slate-800"><p className="text-xs text-slate-500">Baris {r.record}</p><strong>{r.id}</strong><p className="text-sm">{r.visit}</p><p className="text-xs">{r.date}</p></div>)}</div></div>
    <div className="flex flex-wrap gap-2"><Choice selected={!compositeKey} onClick={()=>setCompositeKey(false)}>ID saja</Choice><Choice selected={compositeKey} onClick={()=>setCompositeKey(true)}>ID + kunjungan</Choice></div>
    <div className="grid grid-cols-2 gap-2"><Metric label="Kunci berbeda" value={String(unique)}/><Metric label="Baris selebihnya di luar satu per kunci" value={String(repeat)} detail="Bukan rekomendasi untuk menghapus"/></div>
    {groups.length?<div className="overflow-x-auto"><table className="w-full min-w-[400px] text-sm"><thead><tr>{['Kunci','Jumlah rekaman','Arti'].map(h=><th key={h} className={td}>{h}</th>)}</tr></thead><tbody>{groups.slice(0,12).map(g=><tr key={g.key}><td className={td}>{g.key}</td><td className={td}>{g.records.length}</td><td className={td}>{!compositeKey?'ID berulang; periksa tahap kunjungan':g.conflict?'Isi berbeda, perlu rekonsiliasi':'Rekaman identik, perlu verifikasi'}</td></tr>)}</tbody></table>{groups.length>12&&<p className="text-xs text-slate-500">Menampilkan 12 dari {groups.length} grup berulang.</p>}</div>:<Note>Tidak ditemukan kunci berulang untuk pilihan ini.</Note>}
    <div className="grid grid-cols-2 gap-2"><Metric label="Grup kunci identik" value={String(exact.length)}/><Metric label="Grup kunci bertentangan" value={String(conflicts.length)}/></div>
    {trueGroups.length>0&&<RawTable rows={trueGroups.flatMap(g=>g.records)} issues={issues}/>}
    <Note warning>Kunjungan baseline dan follow-up yang sah bukan duplikasi menurut kunci gabungan. Kunci berulang dengan isi berbeda perlu direkonsiliasi dengan sumber; jangan memilih baris pertama secara otomatis.</Note>
  </Panel>
}
function Quality({rows,issues}:Props){
  const [kind,setKind]=useState<Kind|'all'>('all'),[checked,setChecked]=useState<Record<number,boolean>>({})
  const list=issues.filter(i=>kind==='all'||i.kind===kind),types=Object.keys(issueNames) as Kind[]
  return <Panel title="Quality review — pemeriksaan awal" subtitle="Temuan dihitung dari data dan aturan simulasi. Tandai baris yang sudah ditinjau dalam latihan; status ini bukan verifikasi sumber nyata.">
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3"><Metric label="Temuan pemeriksaan" value={String(issues.length)} detail="Satu baris dapat memiliki beberapa temuan"/><Metric label="Baris bertanda" value={String(new Set(issues.map(i=>i.record)).size)}/><Metric label="Baris ditinjau (simulasi)" value={String(new Set(issues.filter(i=>checked[i.record]).map(i=>i.record)).size)}/></div>
    <div className="flex flex-wrap gap-2"><Choice selected={kind==='all'} onClick={()=>setKind('all')}>Semua ({issues.length})</Choice>{types.map(k=><Choice key={k} selected={kind===k} onClick={()=>setKind(k)}>{issueNames[k]} ({issues.filter(i=>i.kind===k).length})</Choice>)}</div>
    {list.length?<div className="overflow-x-auto"><table className="w-full min-w-[640px] text-sm"><thead className="bg-slate-100 dark:bg-slate-800"><tr>{['Baris','Variabel','Nilai mentah','Temuan','Ditinjau'].map(h=><th key={h} className={td}>{h}</th>)}</tr></thead><tbody>{list.map((i,j)=>{const r=rows.find(r=>r.record===i.record)!;return <tr key={j}><td className={td}>{i.record} ({r.id})</td><td className={td}>{label(i.key)}</td><td className={td}>{isMissing(r[i.key])?'∅':JSON.stringify(r[i.key])}</td><td className={td}>{i.message}</td><td className={td}><input aria-label={'Tandai baris '+i.record+' ditinjau'} type="checkbox" checked={!!checked[i.record]} className="accent-teal-600" onChange={e=>setChecked(c=>({...c,[i.record]:e.target.checked}))}/></td></tr>})}</tbody></table></div>:<Note>Tidak ada temuan pada filter ini. Ini bukan jaminan kualitas sempurna.</Note>}
    <Note>Temuan eksplorasi adalah agenda pemeriksaan, bukan keputusan pembersihan. Simpan data mentah, dokumentasikan alasan, dan verifikasi sebelum membuat dataset analisis.</Note>
    <details className="rounded-xl border border-slate-200 p-3 dark:border-slate-700"><summary className="cursor-pointer font-semibold text-sm">Contoh alur eksplorasi SAS</summary><pre className="mt-3 overflow-x-auto rounded-lg bg-slate-950 p-3 text-xs text-white"><code>{'proc contents data=work.data; run;\nproc means data=work.data n nmiss min p25 median p75 max;\n  var usia waktu_merawat skor aktivitas;\nrun;\nproc freq data=work.data;\n  tables kunjungan kelompok / missing;\nrun;\n/* Audit kunci gabungan tanpa menghapus sumber */\nproc sql;\n  select id_peserta, kunjungan, count(*) as jumlah\n  from work.data\n  group by id_peserta, kunjungan\n  having count(*) > 1;\nquit;'}</code></pre><p className="mt-2 text-xs text-slate-500">Template untuk SAS asli; sesuaikan nama variabel. Komponen tidak menjalankan SAS.</p></details>
  </Panel>
}
const questions=[
  {q:'90 rekaman terdiri dari 60 peserta, sebagian memiliki dua kunjungan. Apakah ada 90 peserta unik?',options:['Ya','Tidak; hitung ID unik','Ya jika kolom numerik'],a:1,why:'Unit observasi adalah kunjungan, sedangkan unit peserta adalah orang.'},
  {q:'Nilai waktu merawat 999 muncul di data. Apa langkah yang tepat?',options:['Langsung gunakan dalam mean','Ganti jadi nol','Konfirmasi kamus kode dan sumber'],a:2,why:'Kode khusus mungkin berarti data hilang; verifikasi sebelum pemetaan.'},
  {q:'Apakah nilai terisi selalu valid?',options:['Tidak','Ya','Ya, jika berupa angka'],a:0,why:'Nilai terisi dapat melanggar rentang, satuan, atau definisi.'},
  {q:'ID yang sama muncul pada baseline dan follow-up. Apa artinya?',options:['Selalu duplikasi','Mungkin kunjungan sah','Harus mengubah ID'],a:1,why:'Periksa kunci ID + tahap kunjungan dan desain pengumpulan data.'},
  {q:'Kapan pengamatan ekstrem boleh diperbaiki?',options:['Saat menurunkan nilai-p','Saat berbeda dengan mean','Setelah verifikasi kesalahan dan aturan yang sah'],a:2,why:'Nilai ekstrem mungkin nyata; perubahan harus dapat diaudit.'},
  {q:'Apakah scatterplot eksploratif membuktikan sebab-akibat?',options:['Tidak','Ya jika titik banyak','Ya jika pola kuat'],a:0,why:'Eksplorasi menampilkan pola dan mengarahkan pertanyaan, bukan membuktikan kausalitas.'},
]
function Quiz(){const [answers,setAnswers]=useState<Record<number,number>>({}),id=useId();return <Panel title="Latihan pemahaman"><div className="flex justify-between items-center gap-2"><strong className="text-teal-700 dark:text-teal-300">Benar: {questions.filter((q,i)=>answers[i]===q.a).length}/{questions.length}</strong><button type="button" className={button} onClick={()=>setAnswers({})}>Ulangi</button></div>{questions.map((q,i)=><fieldset key={i} className="space-y-2 rounded-xl border border-slate-200 p-3 dark:border-slate-700"><legend className="px-1 text-sm font-semibold">{i+1}. {q.q}</legend>{q.options.map((o,j)=><label key={j} className="flex items-start gap-2 rounded-lg p-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-800"><input type="radio" name={id+'-'+i} checked={answers[i]===j} onChange={()=>setAnswers(a=>({...a,[i]:j}))} className="mt-1 accent-teal-600"/>{o}</label>)}{answers[i]!==undefined&&<Note warning={answers[i]!==q.a}><strong>{answers[i]===q.a?'Benar!':'Belum tepat.'}</strong> {q.why}</Note>}</fieldset>)}</Panel>}
export default function DatasetExplorationVisualization(){
  const [tab,setTab]=useState<Tab>('overview'),[withIssues,setWithIssues]=useState(true),[baseline,setBaseline]=useState(false)
  const all=makeDataset(withIssues),rows=baseline?all.filter(r=>r.visit==='Baseline'):all,issues=inspect(rows),props={rows,issues}
  const panels:Record<Tab,ReactNode>={overview:<Overview {...props}/>,dictionary:<Dictionary {...props}/>,distribution:<Distribution {...props}/>,missing:<Missing {...props}/>,keys:<Keys {...props}/>,quality:<Quality key={String(withIssues)+'-'+String(baseline)} {...props}/>,quiz:<Quiz/>}
  return <section aria-label="Laboratorium Eksplorasi Dataset" className="my-8 space-y-5 text-slate-900 dark:text-slate-100">
    <header className="rounded-2xl border border-teal-200 bg-teal-50 p-5 sm:p-6 dark:border-teal-900 dark:bg-teal-950/50"><p className="text-xs font-semibold uppercase tracking-wider text-teal-700 dark:text-teal-300">Interactive Statistics Lab</p><h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">Eksplorasi Dataset</h2><p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">Kenali data penelitian sebelum memilih metode analisis. Telusuri struktur, distribusi, missing, unit pengamatan, dan kualitas data.</p></header>
    <div className="rounded-xl border border-slate-200 p-3 space-y-3 dark:border-slate-700"><div className="flex flex-wrap gap-2"><Choice selected={withIssues} onClick={()=>setWithIssues(true)}>Dataset dengan anomali</Choice><Choice selected={!withIssues} onClick={()=>setWithIssues(false)}>Dataset pembanding</Choice></div><div className="flex flex-wrap gap-2"><Choice selected={!baseline} onClick={()=>setBaseline(false)}>Semua kunjungan</Choice><Choice selected={baseline} onClick={()=>setBaseline(true)}>Baseline saja</Choice></div><p className="text-xs text-slate-500">Pengaturan berlaku di semua tab. Dataset pembanding dibangkitkan tanpa anomali yang sengaja disisipkan; bukan hasil pembersihan.</p></div>
    <nav aria-label="Bagian laboratorium" className="flex flex-wrap gap-2">{tabs.map(t=><Choice key={t.id} selected={tab===t.id} onClick={()=>setTab(t.id)}>{t.label}</Choice>)}</nav>
    {panels[tab]}<p className="text-xs text-slate-500 dark:text-slate-400">Dataset sepenuhnya sintetis, bukan data peserta penelitian nyata. Aturan rentang dan skala khusus untuk simulasi.</p>
  </section>
}
