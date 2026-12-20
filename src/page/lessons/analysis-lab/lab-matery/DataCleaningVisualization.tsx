import { useId, useState, type ReactNode } from 'react'

/** Research Academy — Pembersihan Data.
 * React + TypeScript + Tailwind; tanpa backend. Semua data dan bukti sumber
 * adalah simulasi. Raw data tidak berubah: dataset kerja direkonstruksi dari audit.
 */
type Row={record:number;id:string;visit:'Baseline'|'Follow-up';age:number|null;group:string;care:number|null;unit:'jam/hari'|'menit/hari';score:number|null;date:string}
type Field=Exclude<keyof Row,'record'>
type Action={kind:'update';record:number;patch:Partial<Omit<Row,'record'>>}|{kind:'remove';record:number}|{kind:'retain'|'hold';record:number}
type Case={id:string;title:string;kind:string;record:number;field:Field;problem:string;source:string;decision:string;action:Action}
type Audit={caseId:string;title:string;reason:string;kind:Action['kind'];record:number;before:Row;after:Row|null}
type Tab='workflow'|'review'|'duplicates'|'compare'|'audit'|'quiz'
const fields:{key:Field;label:string}[]=[{key:'id',label:'ID'},{key:'visit',label:'Kunjungan'},{key:'age',label:'Usia'},{key:'group',label:'Kelompok'},{key:'care',label:'Waktu merawat'},{key:'unit',label:'Satuan waktu'},{key:'score',label:'Skor pola makan'},{key:'date',label:'Tanggal'}]
const defaults:Omit<Row,'record'|'id'>={visit:'Baseline',age:70,group:'Merawat',care:3,unit:'jam/hari',score:65,date:'2026-01-15'}
const make=(record:number,id:string,patch:Partial<Omit<Row,'record'|'id'>>={}):Row=>({record,id,...defaults,...patch})
const raw:ReadonlyArray<Readonly<Row>>=Object.freeze([
  make(1,'P001',{age:67,care:3.5,score:72}),
  make(2,'P001',{visit:'Follow-up',age:67,care:4,score:77,date:'2026-07-15'}),
  make(3,'P002',{age:72,group:' merawat ',care:2,score:70}),
  make(4,'P003',{age:74,care:180,unit:'menit/hari',score:68}),
  make(5,'P004',{age:69,care:999,score:65}),
  make(6,'P005',{age:76,care:5,score:106}),
  make(7,'P006',{age:80,care:15,score:48}),
  make(8,'P007',{age:170,care:2,score:71}),
  make(9,'P008',{age:68,group:'Tidak merawat',care:0,score:80,date:'2026-02-30'}),
  make(10,'P009',{age:65,group:'Tidak merawat',care:0,score:79}),
  make(11,'P010',{age:73,care:4,score:62}),
  make(12,'P010',{age:73,care:4,score:62}),
  make(13,'P011',{age:71,care:2,score:74}),
  make(14,'P011',{age:71,care:2,score:84}),
  make(15,'P012',{age:62,care:null,score:76}),
  make(16,'P009',{visit:'Follow-up',age:65,group:'Tidak merawat',care:0,score:82,date:'2026-07-15'}),
].map(r=>Object.freeze(r)))
const cases:Case[]=[
  {id:'format',title:'Standarisasi kategori',kind:'Format',record:3,field:'group',problem:'Kategori " merawat " memiliki spasi dan huruf kecil.',source:'Kamus kode dan formulir simulasi mengonfirmasi kategori resmi Merawat.',decision:'Ubah menjadi Merawat; pertahankan nilai kategori substantif.',action:{kind:'update',record:3,patch:{group:'Merawat'}}},
  {id:'unit',title:'Harmonisasi satuan',kind:'Satuan',record:4,field:'care',problem:'Nilai 180 dicatat dalam menit/hari, sedangkan target dataset analisis adalah jam/hari.',source:'Formulir sumber simulasi mencatat 180 menit per hari (bukan 180 jam).',decision:'Bagi 180 dengan 60, ubah satuan menjadi jam/hari.',action:{kind:'update',record:4,patch:{care:3,unit:'jam/hari'}}},
  {id:'missing',title:'Kode missing khusus',kind:'Missing',record:5,field:'care',problem:'Angka 999 bukan durasi yang wajar.',source:'Kamus kode simulasi menetapkan 999 = tidak menjawab.',decision:'Petakan 999 ke null; jangan mengganti dengan nol atau mean.',action:{kind:'update',record:5,patch:{care:null}}},
  {id:'range',title:'Kesalahan nilai skor',kind:'Rentang',record:6,field:'score',problem:'Skor 106 di luar skala simulasi 0–100.',source:'Dokumen sumber simulasi telah diperiksa dan menyatakan skor 60. Kesalahan terjadi pada entri.',decision:'Koreksi 106 menjadi 60 berdasarkan sumber, bukan memotong ke 100.',action:{kind:'update',record:6,patch:{score:60}}},
  {id:'extreme',title:'Nilai ekstrem tetapi valid',kind:'Outlier',record:7,field:'care',problem:'15 jam/hari terlihat jauh lebih tinggi dari peserta lain.',source:'Catatan pengukuran simulasi mengonfirmasi 15 jam/hari; nilainya berada dalam rentang 0–24.',decision:'Pertahankan data. Catat hasil verifikasi, pertimbangkan sensitivitas saat analisis.',action:{kind:'retain',record:7}},
  {id:'unknown',title:'Nilai tidak dapat dikonfirmasi',kind:'Rentang',record:8,field:'age',problem:'Usia 170 tidak sesuai protokol 60–90 tahun.',source:'Formulir sumber simulasi tidak tersedia. Tidak ada bukti apakah nilai sebenarnya 70 atau lainnya.',decision:'Tandai belum selesai dan pertahankan data mentah di dataset kerja; tunda analisis variabel terpengaruh sampai aturan penanganan disepakati.',action:{kind:'hold',record:8}},
  {id:'date',title:'Tanggal tidak valid',kind:'Tanggal',record:9,field:'date',problem:'2026-02-30 bukan tanggal kalender yang valid.',source:'Formulir sumber simulasi mengonfirmasi 2026-02-28.',decision:'Koreksi tanggal berdasarkan sumber, bukan menebak.',action:{kind:'update',record:9,patch:{date:'2026-02-28'}}},
  {id:'duplicate',title:'Duplikasi identik terverifikasi',kind:'Kunci',record:12,field:'id',problem:'Rekaman 11 dan 12 memiliki kunci dan isi identik.',source:'Log impor simulasi mengonfirmasi rekaman 12 salinan ganda dari rekaman 11.',decision:'Keluarkan hanya rekaman 12 dari dataset kerja; raw tetap utuh.',action:{kind:'remove',record:12}},
  {id:'conflict',title:'Duplikasi dengan isi berbeda',kind:'Kunci',record:14,field:'score',problem:'Rekaman 13 dan 14 memiliki kunci sama tetapi skor 74 dan 84.',source:'Riwayat simulasi mengonfirmasi rekaman 13 (74) adalah versi sah; rekaman 14 adalah entri yang ditolak.',decision:'Keluarkan rekaman 14 dari dataset kerja. Tidak memilih baris pertama tanpa bukti.',action:{kind:'remove',record:14}},
]
const tabs:{id:Tab;label:string}[]=[{id:'workflow',label:'Alur & aturan'},{id:'review',label:'Cleaning lab'},{id:'duplicates',label:'Duplikasi'},{id:'compare',label:'Sebelum & sesudah'},{id:'audit',label:'Audit log & SAS'},{id:'quiz',label:'Latihan'}]
const keyOf=(r:Readonly<Row>)=>r.id+' | '+r.visit
const sig=(r:Readonly<Row>)=>JSON.stringify(fields.map(f=>r[f.key]))
const missing=(v:unknown)=>v===null||v===undefined||v===''
const display=(v:unknown)=>v===null?'∅ (missing)':typeof v==='string'?JSON.stringify(v):String(v)
function duplicateGroups(rows:ReadonlyArray<Readonly<Row>>,composite:boolean){
  const map=new Map<string,Readonly<Row>[]>()
  rows.forEach(r=>{const k=composite?keyOf(r):r.id;map.set(k,[...(map.get(k)??[]),r])})
  return [...map.entries()].filter(([,rs])=>rs.length>1).map(([key,records])=>({key,records,conflict:new Set(records.map(sig)).size>1}))
}
function calendarValid(s:string){
  if(!/^2026-\d{2}-\d{2}$/.test(s))return false
  const d=new Date(s+'T00:00:00Z')
  return Number.isFinite(d.getTime())&&d.toISOString().slice(0,10)===s
}
function validate(rows:ReadonlyArray<Readonly<Row>>){
  const findings:{record:number;field:Field;reason:string}[]=[]
  const add=(r:Readonly<Row>,field:Field,reason:string)=>findings.push({record:r.record,field,reason})
  rows.forEach(r=>{
    if(r.age!==null&&(!Number.isInteger(r.age)||r.age<60||r.age>90))add(r,'age','Di luar protokol simulasi 60–90.')
    if(!['Merawat','Tidak merawat'].includes(r.group))add(r,'group','Kategori tidak standar.')
    if(r.unit!=='jam/hari')add(r,'unit','Satuan belum standar.')
    if(r.care===999)add(r,'care','Kode khusus belum dipetakan.')
    else if(r.care!==null&&(r.care<0||r.care>(r.unit==='menit/hari'?1440:24)))add(r,'care','Durasi di luar batas logis satuan.')
    if(r.score!==null&&(r.score<0||r.score>100))add(r,'score','Skor di luar skala.')
    if(!calendarValid(r.date))add(r,'date','Tanggal tidak valid.')
  })
  duplicateGroups(rows,true).forEach(g=>g.records.forEach(r=>add(r,'id',g.conflict?'Kunci sama, isi konflik.':'Duplikasi identik menurut kunci.')))
  return findings
}
function replay(ids:string[]){
  let rows:Row[]=raw.map(r=>({...r}))
  const audit:Audit[]=[],seen=new Set<string>()
  ids.forEach(id=>{
    if(seen.has(id))return
    const c=cases.find(c=>c.id===id)
    if(!c)return
    const a=c.action,before=rows.find(r=>r.record===a.record)
    if(!before)return
    const after=a.kind==='remove'?null:a.kind==='update'?{...before,...a.patch}:{...before}
    rows=after?rows.map(r=>r.record===a.record?after:r):rows.filter(r=>r.record!==a.record)
    audit.push({caseId:id,title:c.title,reason:c.source+' '+c.decision,kind:a.kind,record:a.record,before:{...before},after:after?{...after}:null})
    seen.add(id)
  })
  return {rows,audit}
}
function stats(rows:ReadonlyArray<Readonly<Row>>){
  return {n:rows.length,people:new Set(rows.map(r=>r.id)).size,missing:rows.reduce((sum,r)=>sum+fields.filter(f=>missing(r[f.key])).length,0),violations:validate(rows).length,duplicate:duplicateGroups(rows,true).length}
}
const card='rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6 dark:border-slate-700 dark:bg-slate-900'
const button='rounded-xl border border-slate-200 px-3 py-2 text-sm font-medium transition hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal-600 dark:border-slate-700 dark:hover:bg-slate-800 disabled:opacity-40'
const primary='rounded-xl bg-teal-700 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal-600 disabled:opacity-40'
const td='border-b border-slate-200 px-3 py-3 text-left align-top dark:border-slate-700'
const teal='#0d9488',violet='#7c3aed'
function Panel({title,subtitle,children}:{title:string;subtitle?:string;children:ReactNode}){return <section className={card}><h3 className="text-lg font-semibold tracking-tight">{title}</h3>{subtitle&&<p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{subtitle}</p>}<div className="mt-5 space-y-4">{children}</div></section>}
function Metric({label,value,detail}:{label:string;value:string;detail?:string}){return <div className="min-w-0 rounded-xl bg-slate-50 p-3 dark:bg-slate-800"><p className="text-xs text-slate-500 dark:text-slate-400">{label}</p><p className="mt-1 break-words text-xl font-semibold tabular-nums sm:text-2xl">{value}</p>{detail&&<p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">{detail}</p>}</div>}
function Note({children,warning=false}:{children:ReactNode;warning?:boolean}){return <div className={'rounded-xl border p-3 text-sm leading-relaxed '+(warning?'border-amber-200 bg-amber-50 text-amber-950 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-100':'border-teal-200 bg-teal-50 text-teal-950 dark:border-teal-900 dark:bg-teal-950/40 dark:text-teal-100')}>{children}</div>}
function Choice({selected,children,onClick}:{selected:boolean;children:ReactNode;onClick:()=>void}){return <button type="button" aria-pressed={selected} className={button+(selected?' !border-teal-600 !bg-teal-50 !text-teal-800 dark:!bg-teal-950 dark:!text-teal-200':'')} onClick={onClick}>{children}</button>}
function RawTable({rows,findings=[],highlight}:{rows:ReadonlyArray<Readonly<Row>>;findings?:ReturnType<typeof validate>;highlight?:number}){
  return <div className="overflow-x-auto"><table className="w-full min-w-[820px] text-sm"><thead className="bg-slate-100 dark:bg-slate-800"><tr><th className={td}>Rekaman</th>{fields.map(f=><th key={f.key} className={td}>{f.label}</th>)}</tr></thead><tbody>{rows.map(r=><tr key={r.record} className={r.record===highlight?'bg-teal-50 dark:bg-teal-950/40':''}><th scope="row" className={td}>{r.record}</th>{fields.map(f=>{const flag=findings.find(i=>i.record===r.record&&i.field===f.key);return <td key={f.key} className={td+' whitespace-pre-wrap '+(flag?'bg-amber-50 text-amber-900 dark:bg-amber-950/40 dark:text-amber-100':'')} title={flag?.reason}>{r[f.key]===null?'∅':String(r[f.key])}</td>})}</tr>)}</tbody></table></div>
}
function Workflow({onReview}:{onReview:()=>void}){
  return <Panel title="Pembersihan data bukan sekadar menghapus baris" subtitle="Penelitian ilustratif tentang waktu merawat dan pola makan pada peserta usia lanjut.">
    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">{[{title:'Data mentah',description:'Simpan salinan asli, baca protokol.'},{title:'Deteksi',description:'Tandai format, rentang, satuan, dan kunci.'},{title:'Verifikasi',description:'Periksa bukti sumber sebelum koreksi.'},{title:'Dataset kerja',description:'Putar ulang log, validasi kembali.'}].map((s,i)=><div key={s.title} className="rounded-xl border border-slate-200 p-3 dark:border-slate-700"><div className="flex items-center gap-2"><span className="flex size-7 items-center justify-center rounded-full bg-teal-100 text-sm font-semibold text-teal-800 dark:bg-teal-950 dark:text-teal-200">{i+1}</span><strong className="text-sm">{s.title}</strong></div><p className="mt-2 text-sm text-slate-500">{s.description}</p></div>)}</div>
    <div className="overflow-x-auto"><table className="w-full min-w-[530px] text-sm"><thead className="bg-slate-100 dark:bg-slate-800"><tr><th className={td}>Variabel</th><th className={td}>Aturan protokol simulasi</th></tr></thead><tbody>{[['ID + kunjungan','Satu rekaman sah per pasangan kunci.'],['Usia','60–90 tahun (usia baseline).'],['Kategori','Merawat / Tidak merawat.'],['Waktu merawat','0–24 jam/hari; konversi dari menit jika tercatat demikian.'],['Kode 999','Dikonfirmasi sebagai tidak menjawab oleh kamus simulasi.'],['Skor pola makan','0–100 poin; skala ilustratif.'],['Tanggal','Tanggal kalender yang valid dalam 2026.']].map(r=><tr key={r[0]}><th className={td}>{r[0]}</th><td className={td}>{r[1]}</td></tr>)}</tbody></table></div>
    <Note>Rentang protokol bukan batas universal. Nilai ekstrem yang masih valid dapat dipertahankan. Kode missing harus dibedakan dari nol, dan data hilang yang sah tidak dianggap kesalahan yang harus diisi.</Note>
    <button type="button" className={primary} onClick={onReview}>Mulai periksa data</button>
  </Panel>
}
type ReviewProps={applied:string[];verified:string[];onVerify:(id:string)=>void;onApply:(id:string)=>void;rows:Row[];audit:Audit[];selected:string;setSelected:(id:string)=>void}
const actionNames:Record<Action['kind'],string>={update:'Koreksi',remove:'Keluarkan salinan',retain:'Pertahankan',hold:'Tandai belum selesai'}
function Review({applied,verified,onVerify,onApply,rows,audit,selected,setSelected}:ReviewProps){
  const c=cases.find(c=>c.id===selected)??cases[0],done=applied.includes(c.id),seen=verified.includes(c.id),original=raw.find(r=>r.record===c.record)!,current=rows.find(r=>r.record===c.record)
  const next=cases.find(k=>!applied.includes(k.id)&&k.id!==c.id)
  const entry=audit.find(a=>a.caseId===c.id)
  return <Panel title="Cleaning lab — verifikasi sebelum mengubah" subtitle="Pilih kasus, buka bukti sumber simulasi, lalu terapkan keputusan yang dibenarkan. Tidak ada tombol otomatis yang menghapus seluruh anomali.">
    <div className="grid gap-4 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
      <div className="space-y-2">{cases.map(k=><button type="button" key={k.id} onClick={()=>setSelected(k.id)} aria-pressed={selected===k.id} className={'w-full rounded-xl border p-3 text-left text-sm '+(selected===k.id?'border-teal-600 bg-teal-50 dark:bg-teal-950':'border-slate-200 dark:border-slate-700')}><span className="font-medium">{k.title}</span><span className="mt-1 block text-xs text-slate-500">{applied.includes(k.id)?k.action.kind==='hold'?'Ditinjau · belum selesai':'Ditinjau dan dicatat':verified.includes(k.id)?'Bukti dibuka':'Belum diperiksa'}</span></button>)}</div>
      <div className="space-y-4 rounded-xl border border-slate-200 p-3 dark:border-slate-700 sm:p-4">
        <div><p className="text-xs text-slate-500">{c.kind} · Rekaman {c.record} · {original.id}</p><h4 className="mt-1 font-semibold">{c.title}</h4><p className="mt-2 text-sm">{c.problem}</p></div>
        <div className="grid grid-cols-2 gap-2"><Metric label="Nilai mentah" value={display(original[c.field])}/><Metric label="Nilai di dataset kerja" value={current?display(current[c.field]):'Rekaman dikeluarkan'}/></div>
        {!seen?<button type="button" className={primary} onClick={()=>onVerify(c.id)}>Periksa bukti sumber simulasi</button>:<>
          <div className="rounded-xl bg-slate-50 p-3 text-sm dark:bg-slate-800"><strong>Bukti terverifikasi dalam skenario</strong><p className="mt-1">{c.source}</p></div>
          <Note warning={c.action.kind==='hold'}><strong>Keputusan:</strong> {c.decision}</Note>
          <button type="button" className={primary} disabled={done} onClick={()=>onApply(c.id)}>{done?'Tercatat di audit log':actionNames[c.action.kind]}</button>
        </>}
        {entry&&<p className="text-xs text-slate-500">Audit #{audit.indexOf(entry)+1}: {actionNames[entry.kind]}. Data mentah tetap sama.</p>}
        {done&&next&&<button type="button" className={button} onClick={()=>setSelected(next.id)}>Kasus berikutnya</button>}
      </div>
    </div>
  </Panel>
}
function Duplicates({rows,onCase}:{rows:Row[];onCase:(id:string)=>void}){
  const [composite,setComposite]=useState(true),[view,setView]=useState<'raw'|'work'>('raw'),data=view==='raw'?raw:rows,groups=duplicateGroups(data,composite)
  return <Panel title="Duplikasi bukan sekadar ID berulang" subtitle="Baseline dan follow-up dapat memiliki ID peserta sama tetapi merupakan kunjungan berbeda. Kunci yang diharapkan unik di sini adalah ID + kunjungan.">
    <div className="flex flex-wrap gap-2"><Choice selected={view==='raw'} onClick={()=>setView('raw')}>Data mentah</Choice><Choice selected={view==='work'} onClick={()=>setView('work')}>Dataset kerja</Choice></div>
    <div className="flex flex-wrap gap-2"><Choice selected={!composite} onClick={()=>setComposite(false)}>ID saja</Choice><Choice selected={composite} onClick={()=>setComposite(true)}>ID + kunjungan</Choice></div>
    <div className="grid grid-cols-3 gap-2"><Metric label="Rekaman" value={String(data.length)}/><Metric label="Kunci unik dipilih" value={String(new Set(data.map(r=>composite?keyOf(r):r.id)).size)}/><Metric label="Kelompok berulang" value={String(groups.length)}/></div>
    {groups.length?groups.map(g=><div key={g.key} className="rounded-xl border border-slate-200 p-3 dark:border-slate-700"><div className="flex justify-between gap-2"><strong className="text-sm">{g.key}</strong><span className="text-xs text-slate-500">{composite?(g.conflict?'Isi berbeda':'Isi identik'):'ID berulang — periksa kunjungan'}</span></div><RawTable rows={g.records}/>{composite&&g.records.some(r=>r.record===12)&&<button type="button" className={button+' mt-2'} onClick={()=>onCase('duplicate')}>Verifikasi rekaman identik</button>}{composite&&g.records.some(r=>r.record===14)&&<button type="button" className={button+' mt-2'} onClick={()=>onCase('conflict')}>Rekonsiliasi rekaman konflik</button>}</div>):<Note>Tidak ada kelompok berulang untuk kunci dan dataset yang dipilih.</Note>}
    <Note warning>Jangan langsung memakai NODUPKEY berdasarkan ID peserta. Bahkan kunci gabungan harus diverifikasi: rekaman konflik tidak boleh diselesaikan dengan memilih baris pertama tanpa bukti.</Note>
  </Panel>
}
function Compare({rows,audit}:{rows:Row[];audit:Audit[]}){
  const [view,setView]=useState<'raw'|'work'>('work'),[changedOnly,setChangedOnly]=useState(false)
  const before=stats(raw),after=stats(rows),data=view==='raw'?raw:rows,findings=validate(data)
  const touched=new Set(audit.filter(a=>a.kind==='update'||a.kind==='remove').map(a=>a.record))
  const visible=changedOnly?data.filter(r=>touched.has(r.record)):data
  const bars=[{label:'Rekaman',a:before.n,b:after.n},{label:'Peserta unik',a:before.people,b:after.people},{label:'Temuan validasi',a:before.violations,b:after.violations},{label:'Grup kunci berulang',a:before.duplicate,b:after.duplicate},{label:'Sel missing',a:before.missing,b:after.missing}]
  return <Panel title="Bandingkan sebelum dan sesudah tindakan" subtitle="Validasi ulang dataset kerja setiap kali melakukan tindakan. Dataset kerja belum tentu siap untuk semua analisis.">
    <div className="flex gap-4 text-xs"><span className="flex items-center gap-2"><span className="size-3 rounded-sm" style={{background:violet}}/> Mentah</span><span className="flex items-center gap-2"><span className="size-3 rounded-sm" style={{background:teal}}/> Dataset kerja</span></div>
    {bars.map(b=>{const max=Math.max(1,b.a,b.b);return <div key={b.label}><p className="mb-1 text-sm font-medium">{b.label}</p>{[{v:b.a,c:violet},{v:b.b,c:teal}].map((v,i)=><div key={i} className="mb-1 flex items-center gap-2"><div className="h-3 flex-1 rounded-full bg-slate-100 dark:bg-slate-800"><div className="h-full rounded-full" style={{width:v.v/max*100+'%',background:v.c}}/></div><span className="w-7 text-right text-xs tabular-nums">{v.v}</span></div>)}</div>})}
    <div className="flex flex-wrap items-center gap-2"><Choice selected={view==='raw'} onClick={()=>setView('raw')}>Data mentah</Choice><Choice selected={view==='work'} onClick={()=>setView('work')}>Dataset kerja</Choice><label className="flex items-center gap-2 text-sm"><input type="checkbox" className="accent-teal-600" checked={changedOnly} onChange={e=>setChangedOnly(e.target.checked)}/>Rekaman terdampak saja</label></div>
    {visible.length?<RawTable rows={visible} findings={findings}/>:<p className="text-sm text-slate-500">Tidak ada rekaman yang cocok. Rekaman dikeluarkan hanya terlihat di data mentah dan audit log.</p>}
    <Note warning={after.violations>0}>{after.violations>0?'Masih ada '+after.violations+' temuan validasi di dataset kerja. Jangan menganggapnya siap dianalisis.':'Tidak ada pelanggaran aturan otomatis yang ditemukan; pemeriksaan desain dan kelengkapan tetap diperlukan.'} Jumlah missing bisa meningkat setelah kode sentinel dipetakan dengan benar. Peningkatan ini tidak berarti kualitas data memburuk.</Note>
  </Panel>
}
function AuditLab({audit,rows,onUndo,onReset}:{audit:Audit[];rows:Row[];onUndo:()=>void;onReset:()=>void}){
  const [confirm,setConfirm]=useState(false)
  return <Panel title="Audit log — jejak perubahan yang dapat diulang" subtitle="Setiap keputusan menyimpan rekaman awal, hasil, alasan, dan jenis tindakan. Dataset kerja dibuat ulang dari raw + urutan keputusan.">
    <div className="flex flex-wrap gap-2"><button type="button" disabled={!audit.length} className={button} onClick={onUndo}>Urungkan tindakan terakhir</button><button type="button" className={button} disabled={!audit.length} onClick={()=>setConfirm(true)}>Reset latihan</button></div>
    {confirm&&<Note warning>Reset hanya menghapus keputusan latihan ini, bukan data mentah. <div className="mt-2 flex gap-2"><button type="button" className={primary} onClick={()=>{onReset();setConfirm(false)}}>Ya, reset</button><button type="button" className={button} onClick={()=>setConfirm(false)}>Batal</button></div></Note>}
    {!audit.length?<p className="text-sm text-slate-500">Belum ada keputusan. Buka Cleaning lab untuk memulai.</p>:<div className="space-y-3">{audit.map((a,i)=><div key={a.caseId} className="rounded-xl border border-slate-200 p-3 dark:border-slate-700"><div className="flex flex-wrap justify-between gap-2"><strong className="text-sm">#{i+1} {a.title} · Rekaman {a.record}</strong><span className="text-xs font-medium text-slate-500">{actionNames[a.kind]}</span></div><div className="mt-2 text-sm">{a.after?fields.filter(f=>a.before[f.key]!==a.after![f.key]).map(f=><p key={f.key}>{f.label}: <span className="text-orange-700 dark:text-orange-300">{display(a.before[f.key])}</span> → <span className="text-teal-700 dark:text-teal-300">{display(a.after![f.key])}</span></p>):<p>Rekaman dikeluarkan dari dataset kerja; raw tersedia.</p>}{a.kind==='retain'&&<p>Nilai asli dipertahankan.</p>}{a.kind==='hold'&&<p>Belum terselesaikan; jangan menganggap nilai valid.</p>}</div><p className="mt-2 text-xs text-slate-500">{a.reason}</p></div>)}</div>}
    <div className="grid grid-cols-2 gap-2"><Metric label="Keputusan tercatat" value={String(audit.length)}/><Metric label="Pelanggaran aturan tersisa" value={String(validate(rows).length)}/></div>
    <details className="rounded-xl border border-slate-200 p-3 dark:border-slate-700"><summary className="cursor-pointer text-sm font-semibold">Contoh template SAS untuk pembersihan terverifikasi</summary><pre className="mt-3 overflow-x-auto rounded-lg bg-slate-950 p-3 text-xs leading-relaxed text-white"><code>{'/* Contoh: hanya setelah sumber dan aturan dikonfirmasi */\ndata work.data_kerja;\n  set work.data_mentah;\n  kelompok = strip(kelompok);\n  if lowcase(kelompok) = "merawat" then kelompok = "Merawat";\n  if waktu_merawat = 999 then waktu_merawat = .;\n  else if satuan = "menit/hari" then do;\n    waktu_merawat = waktu_merawat / 60;\n    satuan = "jam/hari";\n  end;\nrun;\n/* Tinjau pasangan kunci; jangan langsung NODUPKEY */\nproc sql;\n  select id_peserta, kunjungan, count(*) as jumlah\n  from work.data_kerja\n  group by id_peserta, kunjungan\n  having count(*) > 1;\nquit;'}</code></pre><p className="mt-2 text-xs text-slate-500">Template untuk SAS asli, bukan program lengkap untuk semua kasus. Sesuaikan nama dan panjang variabel serta dokumentasikan aturan/audit.</p></details>
  </Panel>
}
const questions=[
  {q:'Data berisi kode 999 yang belum diketahui artinya. Apa langkah pertama?',options:['Ganti dengan nol','Periksa kamus dan sumber','Hapus seluruh peserta'],a:1,why:'Nilai khusus tidak dapat dipetakan tanpa definisi yang sah.'},
  {q:'Waktu merawat 180 menit/hari telah terverifikasi. Berapa jam/hari?',options:['180','0,3','3'],a:2,why:'180 ÷ 60 = 3 jam/hari. Simpan konversi dan satuan.'},
  {q:'ID muncul dua kali pada baseline dan follow-up. Apa yang dilakukan?',options:['Periksa kunci ID + kunjungan','Hapus follow-up otomatis','Buat ID baru untuk orang yang sama'],a:0,why:'Unit rekaman adalah kunjungan, bukan selalu orang.'},
  {q:'Skor ekstrem telah sah menurut sumber. Apa tindakan yang tepat?',options:['Ubah menjadi mean','Pertahankan dan dokumentasikan','Hapus jika menurunkan R²'],a:1,why:'Pembersihan menangani kesalahan, bukan menghilangkan variasi nyata.'},
  {q:'Usia 170 tidak bisa dikonfirmasi. Apakah dapat diganti 70?',options:['Ya','Ya jika paling umum','Tidak; tandai belum selesai dan ikuti protokol'],a:2,why:'Nilai pengganti tidak boleh ditebak. Penanganan missing/ketidakpastian perlu aturan.'},
  {q:'Mengapa missing bisa bertambah setelah pembersihan?',options:['Kode khusus yang sebelumnya terisi dapat dipetakan menjadi missing','Pembersihan pasti gagal','Semua nilai ekstrem dihapus'],a:0,why:'Pemetaan kode missing yang benar meningkatkan transparansi kelengkapan.'},
]
function Quiz(){const [answers,setAnswers]=useState<Record<number,number>>({}),id=useId();return <Panel title="Latihan pemahaman"><div className="flex justify-between gap-2 items-center"><strong className="text-teal-700 dark:text-teal-300">Benar: {questions.filter((q,i)=>answers[i]===q.a).length}/{questions.length}</strong><button type="button" className={button} onClick={()=>setAnswers({})}>Ulangi</button></div>{questions.map((q,i)=><fieldset key={i} className="space-y-2 rounded-xl border border-slate-200 p-3 dark:border-slate-700"><legend className="px-1 font-semibold text-sm">{i+1}. {q.q}</legend>{q.options.map((o,j)=><label key={j} className="flex gap-2 rounded-lg p-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-800"><input type="radio" className="mt-1 accent-teal-600" name={id+'-'+i} checked={answers[i]===j} onChange={()=>setAnswers(a=>({...a,[i]:j}))}/>{o}</label>)}{answers[i]!==undefined&&<Note warning={answers[i]!==q.a}>{q.why}</Note>}</fieldset>)}</Panel>}
export default function DataCleaningVisualization(){
  const [tab,setTab]=useState<Tab>('workflow'),[applied,setApplied]=useState<string[]>([]),[verified,setVerified]=useState<string[]>([]),[selected,setSelected]=useState(cases[0].id)
  const {rows,audit}=replay(applied)
  const onCase=(id:string)=>{setSelected(id);setTab('review')}
  const onApply=(id:string)=>{if(verified.includes(id))setApplied(a=>a.includes(id)?a:[...a,id])}
  const panels:Record<Tab,ReactNode>={workflow:<Workflow onReview={()=>setTab('review')}/>,review:<Review applied={applied} verified={verified} onVerify={id=>setVerified(v=>v.includes(id)?v:[...v,id])} onApply={onApply} rows={rows} audit={audit} selected={selected} setSelected={setSelected}/>,duplicates:<Duplicates rows={rows} onCase={onCase}/>,compare:<Compare rows={rows} audit={audit}/>,audit:<AuditLab rows={rows} audit={audit} onUndo={()=>setApplied(a=>a.slice(0,-1))} onReset={()=>{setApplied([]);setVerified([]);setSelected(cases[0].id)}}/>,quiz:<Quiz/>}
  return <section aria-label="Laboratorium Pembersihan Data" className="my-8 space-y-5 text-slate-900 dark:text-slate-100">
    <header className="rounded-2xl border border-teal-200 bg-teal-50 p-5 sm:p-6 dark:border-teal-900 dark:bg-teal-950/50"><p className="text-xs font-semibold uppercase tracking-wider text-teal-700 dark:text-teal-300">Interactive Statistics Lab</p><h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">Pembersihan Data</h2><p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">Berlatih memeriksa anomali, meninjau bukti sumber, menerapkan koreksi yang sah, dan memvalidasi ulang tanpa mengubah data mentah.</p></header>
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4"><Metric label="Rekaman mentah" value={String(raw.length)}/><Metric label="Rekaman kerja" value={String(rows.length)}/><Metric label="Keputusan diaudit" value={applied.length+'/'+cases.length}/><Metric label="Temuan validasi tersisa" value={String(validate(rows).length)}/></div>
    <nav aria-label="Bagian laboratorium" className="flex flex-wrap gap-2">{tabs.map(t=><Choice key={t.id} selected={tab===t.id} onClick={()=>setTab(t.id)}>{t.label}</Choice>)}</nav>
    {panels[tab]}<p className="text-xs text-slate-500 dark:text-slate-400">Semua peserta, bukti sumber, dan aturan adalah simulasi. Keputusan hanya tersimpan selama sesi komponen; reload mengulang latihan dari awal.</p>
  </section>
}
