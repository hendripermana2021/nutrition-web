import { useState } from 'react'

type Group = { mean: number; sd: number; n: number }
const initial: Group[] = [{mean:210,sd:40,n:30},{mean:160,sd:40,n:30},{mean:100,sd:40,n:30}]
const names = ['Rendah','Sedang','Tinggi']
const colors = ['#059669','#2563eb','#d97706']
// For three groups, F(2, df) has this exact survival function.
function calculate(groups: Group[]) {
  const N = groups.reduce((s,g)=>s+g.n,0)
  const grand = groups.reduce((s,g)=>s+g.n*g.mean,0)/N
  const between = groups.reduce((s,g)=>s+g.n*(g.mean-grand)**2,0)
  const within = groups.reduce((s,g)=>s+(g.n-1)*g.sd**2,0)
  const df = N-3, msb=between/2, msw=within/df, F=msb/msw
  const p=Math.exp(-df/2*Math.log1p(2*F/df))
  return {N,grand,between,within,df,msb,msw,F,p,eta:between/(between+within)}
}
const fmt=(v:number)=>v.toLocaleString('id-ID',{maximumFractionDigits:2})
export default function AnovaSimulator(){
  const [groups,setGroups]=useState<Group[]>(initial)
  const [alpha,setAlpha]=useState(0.05)
  const [answer,setAnswer]=useState<number|null>(null)
  const a=calculate(groups)
  const update=(i:number,key:keyof Group,value:number)=>setGroups(old=>old.map((g,j)=>i===j?{...g,[key]:value}:g))
  const preset=(means:number[],sd:number,n=30)=>setGroups(means.map(mean=>({mean,sd,n})))
  const lo=Math.min(0,...groups.map(g=>g.mean-3*g.sd)), hi=Math.max(300,...groups.map(g=>g.mean+3*g.sd))
  const x=(v:number)=>30+340*(v-lo)/(hi-lo)
  const critical=a.df/2*Math.expm1(-2*Math.log(alpha)/a.df)
  const bound=Math.max(8,critical*1.5,Math.min(a.F*1.1,30))
  const fx=(v:number)=>30+340*v/bound
  const fy=(v:number)=>130-105*Math.exp(-(a.df/2+1)*Math.log1p(2*v/a.df))
  const curve=Array.from({length:201},(_,i)=>{const v=bound*i/200;return `${i?'L':'M'}${fx(v)},${fy(v)}`}).join(' ')
  const tail=`M${fx(critical)},130 `+Array.from({length:101},(_,i)=>{const v=critical+(bound-critical)*i/100;return `L${fx(v)},${fy(v)}`}).join(' ')+` L370,130 Z`
  return <section className="space-y-5 rounded-2xl border border-slate-200 bg-white p-4 text-slate-800 sm:p-6">
    <header><h2 className="text-xl font-bold">ANOVA Interactive Lab</h2><p className="text-sm text-slate-500">Aktivitas fisik (menit/minggu) menurut kategori durasi caregiving. Data ilustrasi.</p></header>
    <div className="flex flex-wrap gap-2">{[{label:'Mean sama',means:[160,160,160],sd:40},{label:'Mean berbeda',means:[210,160,100],sd:40},{label:'Variasi besar',means:[210,160,100],sd:100},{label:'Variasi kecil',means:[210,160,100],sd:10}].map(p=><button type="button" key={p.label} onClick={()=>preset(p.means,p.sd)} className="rounded-lg border px-3 py-2 text-sm hover:bg-slate-100">{p.label}</button>)}</div>
    <div className="grid gap-3 md:grid-cols-3">{groups.map((g,i)=><div key={i} className="space-y-3 rounded-xl border p-3"><h3 className="font-semibold" style={{color:colors[i]}}>Caregiving {names[i]}</h3>{([{key:'mean',label:'Mean (menit)',min:0,max:300},{key:'sd',label:'SD (menit)',min:1,max:120},{key:'n',label:'Jumlah peserta',min:2,max:200}] as const).map(k=><label key={k.key} className="block text-sm"><span className="flex justify-between">{k.label}<b>{g[k.key]}</b></span><input className="w-full accent-emerald-600" type="range" min={k.min} max={k.max} value={g[k.key]} onChange={e=>update(i,k.key,Number(e.target.value))}/></label>)}</div>)}</div>
    <div><h3 className="font-semibold">Mean dan variasi dalam kelompok</h3><svg viewBox="0 0 400 180" className="w-full" role="img" aria-label="Mean dan rentang ilustratif satu simpangan baku tiap kelompok">{groups.map((g,i)=><g key={i}><text x="30" y={22+i*45} fontSize="11" fill={colors[i]}>{names[i]}: {g.mean} ± {g.sd}</text><line x1={x(g.mean-g.sd)} x2={x(g.mean+g.sd)} y1={37+i*45} y2={37+i*45} stroke={colors[i]} strokeWidth="5" strokeLinecap="round"/><circle cx={x(g.mean)} cy={37+i*45} r="6" fill={colors[i]}/></g>)}<line x1={x(a.grand)} x2={x(a.grand)} y1="5" y2="140" stroke="#64748b" strokeDasharray="4 4"/>{Array.from({length:5},(_,i)=>lo+(hi-lo)*i/4).map(v=><text key={v} x={x(v)} y="165" textAnchor="middle" fontSize="10">{fmt(v)}</text>)}</svg><p className="text-xs text-slate-500">Titik = mean; garis = mean ± SD (bukan confidence interval). Garis putus-putus = mean keseluruhan. Ringkasan ilustratif dapat melampaui nol.</p></div>
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">{[['F-statistic',fmt(a.F)],['P-value',a.p<.001?a.p.toExponential(2):a.p.toFixed(4)],['Eta-squared',fmt(a.eta)],['Total peserta',String(a.N)]].map(([label,value])=><div key={label} className="rounded-xl border p-3"><p className="text-xs text-slate-500">{label}</p><p className="break-all text-xl font-bold">{value}</p></div>)}</div>
    <div className="overflow-x-auto"><h3 className="mb-2 font-semibold">Tabel ANOVA</h3><table className="w-full text-left text-sm"><thead><tr className="border-b"><th>Sumber</th><th>SS</th><th>df</th><th>MS</th></tr></thead><tbody>{[['Antar',a.between,2,a.msb],['Dalam',a.within,a.df,a.msw],['Total',a.between+a.within,a.N-1,null]].map(([label,ss,df,ms])=><tr key={String(label)} className="border-b"><td className="py-2">{label}</td><td>{fmt(Number(ss))}</td><td>{df}</td><td>{ms===null?'—':fmt(Number(ms))}</td></tr>)}</tbody></table><p className="mt-2 text-sm">F = {fmt(a.msb)} / {fmt(a.msw)} = {fmt(a.F)}</p></div>
    <div><h3 className="font-semibold">Proporsi variasi (SS)</h3><div className="mt-2 flex h-5 overflow-hidden rounded-full bg-slate-200"><div className="bg-emerald-600" style={{width:`${a.eta*100}%`}}/><div className="bg-blue-500" style={{width:`${(1-a.eta)*100}%`}}/></div><p className="mt-1 text-sm">Antar: {fmt(a.eta*100)}% · Dalam: {fmt((1-a.eta)*100)}%</p></div>
    <label className="block text-sm font-semibold">Alpha <select className="ml-2 rounded border p-2" value={alpha} onChange={e=>setAlpha(Number(e.target.value))}>{[.01,.05,.1].map(v=><option key={v} value={v}>{v}</option>)}</select></label>
    <div><h3 className="font-semibold">Distribusi F di bawah H₀</h3><svg viewBox="0 0 400 160" className="w-full" role="img" aria-label="Distribusi F dengan daerah penolakan"><path d={tail} fill="#fecaca"/><path d={curve} fill="none" stroke="#059669" strokeWidth="2"/><line x1="30" x2="370" y1="130" y2="130" stroke="#94a3b8"/><line x1={fx(critical)} x2={fx(critical)} y1="20" y2="130" stroke="#dc2626" strokeDasharray="4 4"/><line x1={fx(Math.min(a.F,bound))} x2={fx(Math.min(a.F,bound))} y1="15" y2="130" stroke="#2563eb" strokeWidth="2"/><text x="30" y="148" fontSize="10">0</text><text x={fx(critical)} y="148" textAnchor="middle" fontSize="10">{fmt(critical)}</text></svg><p className="text-xs">Merah: daerah penolakan. Biru: F teramati{a.F>bound?' (di luar skala grafik)':''}.</p></div>
    <div className="rounded-xl bg-slate-50 p-4 text-sm"><h3 className="font-bold">{a.p<alpha?'Tolak H₀':'Gagal menolak H₀'}</h3><p>{a.p<alpha?'Terdapat bukti bahwa tidak semua mean populasi sama. Perbandingan lanjutan diperlukan untuk mengetahui pasangan yang berbeda.':'Belum cukup bukti bahwa mean populasi berbeda. Ini bukan bukti bahwa semua mean sama.'}</p><p className="mt-2">Sekitar {fmt(a.eta*100)}% variasi sampel berkaitan dengan pengelompokan, bukan bukti kausalitas.</p>{Math.max(...groups.map(g=>g.sd))/Math.min(...groups.map(g=>g.sd))>2&&<p className="mt-2 text-amber-800">SD terlihat berbeda jauh. Periksa asumsi varians; pertimbangkan Welch ANOVA. Ini bukan uji formal.</p>}</div>
    <div className="space-y-2"><h3 className="font-semibold">Kuis: Jika ANOVA signifikan, apa artinya?</h3>{['Semua pasangan pasti berbeda','Tidak semua mean populasi sama (terdapat bukti)','Hubungan sebab-akibat terbukti'].map((v,i)=><button type="button" key={v} onClick={()=>setAnswer(i)} className={`block w-full rounded-lg border p-2 text-left text-sm ${answer===i?'border-emerald-600 bg-emerald-50':''}`}>{v}</button>)}{answer!==null&&<p role="status" className="text-sm">{answer===1?'Benar! ANOVA adalah uji global.':'Belum tepat. ANOVA tidak menentukan semua pasangan atau kausalitas.'}</p>}</div>
    <button type="button" className="w-full rounded-lg border p-2 text-sm" onClick={()=>{setGroups(initial);setAlpha(.05);setAnswer(null)}}>Reset simulasi</button>
    <p className="text-xs text-slate-500">One-way ANOVA klasik, tiga kelompok independen, menggunakan statistik ringkasan. Tidak dapat memeriksa normalitas atau independensi dari ringkasan saja. Untuk pembelajaran.</p>
  </section>
}
