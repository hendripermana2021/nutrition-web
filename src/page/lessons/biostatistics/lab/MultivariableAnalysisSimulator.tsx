import { useState } from 'react'

// Synthetic, balanced factorial data. OLS coefficients are computed from rows.
function fit(rows: number[][], cols: number[]) {
  const k = cols.length + 1
  const a = Array.from({ length: k }, () => Array(k + 1).fill(0) as number[])
  for (const row of rows) {
    const x = [1, ...cols.map(c => row[c])]
    for (let i = 0; i < k; i++) {
      for (let j = 0; j < k; j++) a[i][j] += x[i] * x[j]
      a[i][k] += x[i] * row[3]
    }
  }
  for (let i = 0; i < k; i++) {
    let p = i
    for (let j = i + 1; j < k; j++) if (Math.abs(a[j][i]) > Math.abs(a[p][i])) p = j
    ;[a[i], a[p]] = [a[p], a[i]]
    const d = a[i][i]
    if (Math.abs(d) < 1e-10) return null
    a[i] = a[i].map(v => v / d)
    for (let j = 0; j < k; j++) if (j !== i) {
      const q = a[j][i]
      a[j] = a[j].map((v, l) => v - q * a[i][l])
    }
  }
  const b = a.map(r => r[k])
  const mean = rows.reduce((s,r) => s+r[3],0)/rows.length
  const sse = rows.reduce((s,r) => s+(r[3]-b[0]-cols.reduce((v,c,i)=>v+b[i+1]*r[c],0))**2,0)
  const sst = rows.reduce((s,r)=>s+(r[3]-mean)**2,0)
  return { b, r2: sst ? 1-sse/sst : 0 }
}
export default function MultivariableAnalysisSimulator() {
  const [age, setAge] = useState(true)
  const [health, setHealth] = useState(true)
  const [conf, setConf] = useState(1)
  const [effect, setEffect] = useState(-15)
  const [answer, setAnswer] = useState<number | null>(null)
  const rows: number[][] = []
  for (const a of [-5,5]) for (const h of [0,1]) for (const u of [-1,0,1]) for (const e of [-10,10]) {
    const x = 4 + conf*(a/5+h-.5) + u
    rows.push([x,a,h,250+effect*x-3*a-30*h+e])
  }
  const cols = [0,...(age?[1]:[]),...(health?[2]:[])]
  const crude = fit(rows,[0])!
  const adjusted = fit(rows,cols)!
  const fmt = (v:number) => v.toFixed(2)
  const bound = Math.max(1,Math.abs(crude.b[1]),Math.abs(adjusted.b[1]))
  return <section className="my-6 space-y-5 rounded-2xl border border-slate-200 bg-white p-4 text-slate-800 sm:p-6">
    <header><h2 className="text-xl font-bold">Multivariable Analysis Lab</h2><p className="text-sm text-slate-500">Data sintetis: caregiving dan aktivitas fisik, {rows.length} peserta.</p></header>
    <div className="grid gap-4 sm:grid-cols-2">
      <label className="block text-sm">Kekuatan hubungan kovariat dengan caregiving: <b>{conf.toFixed(1)}</b><input className="block w-full accent-emerald-600" type="range" min="0" max="1.5" step="0.1" value={conf} onChange={e=>setConf(+e.target.value)}/></label>
      <label className="block text-sm">Koefisien caregiving dalam pembentukan data: <b>{effect}</b><input className="block w-full accent-emerald-600" type="range" min="-30" max="10" value={effect} onChange={e=>setEffect(+e.target.value)}/></label>
    </div>
    <div className="rounded-xl bg-slate-50 p-4"><h3 className="font-semibold">Pilih kovariat</h3><p className="mb-2 text-sm">Caregiving selalu masuk dalam model.</p><label className="mr-4 inline-flex gap-2"><input type="checkbox" checked={age} onChange={e=>setAge(e.target.checked)}/> Usia</label><label className="inline-flex gap-2"><input type="checkbox" checked={health} onChange={e=>setHealth(e.target.checked)}/> Kondisi kesehatan awal</label></div>
    <div className="grid grid-cols-2 gap-3">{[['Crude',crude.b[1]],['Model terpilih',adjusted.b[1]]].map(([label,v])=><div key={label} className="rounded-xl border p-3"><p className="text-sm">{label}</p><p className="text-2xl font-bold">{fmt(Number(v))}</p><p className="text-xs">menit/minggu per jam/hari</p></div>)}</div>
    <svg viewBox="0 0 340 120" className="w-full" role="img" aria-label="Perbandingan koefisien crude dan model terpilih"><line x1="170" x2="170" y1="10" y2="100" stroke="#94a3b8" strokeDasharray="4 4"/>{[crude.b[1],adjusted.b[1]].map((v,i)=><g key={i}><rect x={170+Math.min(0,v/bound*140)} y={15+i*45} width={Math.abs(v/bound*140)} height="22" rx="3" fill={i?'#059669':'#64748b'}/><text x="170" y={49+i*45} textAnchor="middle" fontSize="11" fill="currentColor">{i?'Model terpilih':'Crude'}: {fmt(v)}</text></g>)}<text x="170" y="115" textAnchor="middle" fontSize="10" fill="currentColor">0</text></svg>
    <div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead><tr className="border-b"><th className="p-2">Prediktor</th><th className="p-2">Koefisien</th></tr></thead><tbody>{cols.map((c,i)=><tr key={c} className="border-b"><td className="p-2">{['Caregiving (jam/hari)','Usia (tahun)','Kesehatan awal (0/1)'][c]}</td><td className="p-2">{fmt(adjusted.b[i+1])}</td></tr>)}</tbody></table></div>
    <p className="text-sm">R² model: {(adjusted.r2*100).toFixed(1)}% variasi outcome dalam data sintetis dijelaskan oleh model.</p>
    <div className="rounded-xl bg-emerald-50 p-4 text-sm"><b>Interpretasi</b><p>Tambahan satu jam caregiving per hari berkaitan dengan aktivitas fisik {Math.abs(adjusted.b[1]).toFixed(2)} menit/minggu {adjusted.b[1]<0?'lebih rendah':adjusted.b[1]>0?'lebih tinggi':'(tidak berubah)'}{age||health?', pada nilai kovariat terpilih yang sama':''}. Ini bukan bukti kausal dari penelitian nyata.</p></div>
    <details className="text-sm"><summary className="cursor-pointer font-semibold">Lihat data sintetis</summary><div className="max-h-64 overflow-auto"><table className="w-full text-left"><thead><tr><th>Caregiving</th><th>Usia</th><th>Kesehatan*</th><th>Aktivitas</th></tr></thead><tbody>{rows.map((r,i)=><tr key={i}><td>{fmt(r[0])}</td><td>{r[1]+70}</td><td>{r[2]}</td><td>{fmt(r[3])}</td></tr>)}</tbody></table></div><p>* 1 = kondisi kesehatan awal kurang baik; 0 = baik. Usia dipusatkan pada 70 tahun dalam model.</p></details>
    <div className="space-y-2"><h3 className="font-semibold">Kuis: Apakah adjusted coefficient otomatis membuktikan sebab-akibat?</h3>{['Ya','Tidak'].map((v,i)=><button key={v} type="button" onClick={()=>setAnswer(i)} className={`mr-2 rounded-lg border px-4 py-2 ${answer===i?'bg-slate-200':''}`}>{v}</button>)}{answer!==null&&<p className="text-sm">{answer===1?'Benar! Penyesuaian tidak menjamin seluruh bias hilang.':'Belum tepat. Pertimbangkan desain dan perancu yang tidak diukur.'}</p>}</div>
    <button type="button" className="w-full rounded-lg border p-2" onClick={()=>{setAge(true);setHealth(true);setConf(1);setEffect(-15);setAnswer(null)}}>Reset simulasi</button>
  </section>
}
