import { useState } from 'react'

const presets = [
  { label: 'Tidak ada asosiasi', values: [25, 25, 25, 25] },
  { label: 'Asosiasi terlihat', values: [15, 35, 35, 15] },
  { label: 'Asosiasi kuat', values: [5, 45, 45, 5] },
  { label: 'Sampel kecil', values: [1, 4, 4, 1] },
]
// Complementary error function approximation; for df=1, P(Chi² >= x)=erfc(sqrt(x/2)).
function erfc(x: number) {
  if (x === 0) return 1
  const t = 1 / (1 + 0.3275911 * x)
  return Math.max(0, Math.min(1, (((((1.061405429*t-1.453152027)*t+1.421413741)*t-0.284496736)*t+0.254829592)*t)*Math.exp(-x*x)))
}
const fmt = (v: number) => v.toLocaleString('id-ID', { maximumFractionDigits: 3 })
export default function ChiSquareSimulator() {
  const [cells, setCells] = useState<number[]>([15,35,35,15])
  const [alpha, setAlpha] = useState(0.05)
  const [answer, setAnswer] = useState<number | null>(null)
  const rows = [cells[0]+cells[1],cells[2]+cells[3]]
  const cols = [cells[0]+cells[2],cells[1]+cells[3]]
  const n = rows[0]+rows[1]
  const valid = n>0 && [...rows,...cols].every(v=>v>0)
  const expected = cells.map((_,i)=>valid ? rows[Math.floor(i/2)]*cols[i%2]/n : 0)
  const contributions = cells.map((v,i)=>valid ? (v-expected[i])**2/expected[i] : 0)
  const chi = contributions.reduce((a,b)=>a+b,0)
  const p = erfc(Math.sqrt(chi/2))
  const effect = valid ? Math.sqrt(chi/n) : 0
  const sparse = valid && expected.some(v=>v<5)
  const pText = p===0 ? '< 1e-300' : p<0.001 ? p.toExponential(3) : p.toFixed(4)
  const reset = () => {setCells([15,35,35,15]);setAlpha(0.05);setAnswer(null)}
  return <section className="my-6 space-y-5 rounded-2xl border border-slate-200 bg-white p-4 text-slate-800 sm:p-6">
    <header><p className="text-xs font-semibold uppercase tracking-widest text-emerald-700">Interactive statistics lab</p><h2 className="mt-2 text-2xl font-bold">Chi-square Simulator</h2><p className="mt-2 text-sm text-slate-600">Ubah jumlah peserta untuk mempelajari hubungan caregiving dan aktivitas fisik. Data berikut adalah contoh fiktif.</p></header>
    <div className="flex flex-wrap gap-2">{presets.map(s=><button key={s.label} type="button" onClick={()=>setCells([...s.values])} className="rounded-lg border px-3 py-2 text-sm hover:bg-emerald-50">{s.label}</button>)}</div>
    <div className="overflow-x-auto"><table className="w-full min-w-[340px] text-sm"><caption className="mb-3 text-left font-semibold">Frekuensi teramati (O)</caption><thead><tr className="bg-slate-100"><th className="p-2 text-left">Caregiving</th><th>Aktivitas rendah</th><th>Aktivitas tinggi</th><th>Total</th></tr></thead><tbody>{rows.map((r,i)=><tr key={i} className="border-b"><th className="p-2 text-left">{i===0?'Pendek':'Panjang'}</th>{[0,1].map(j=><td key={j} className="p-2 text-center"><input aria-label={`${i===0?'Pendek':'Panjang'}, aktivitas ${j===0?'rendah':'tinggi'}`} type="number" min={0} max={100000} step={1} value={cells[i*2+j]} onChange={e=>{const v=Math.min(100000,Math.max(0,Math.floor(Number(e.target.value)||0)));setCells(old=>old.map((x,k)=>k===i*2+j?v:x))}} className="w-20 rounded border p-2 text-center"/></td>)}<td className="text-center font-semibold">{r}</td></tr>)}<tr className="bg-slate-50 font-semibold"><td className="p-2">Total</td><td className="text-center">{cols[0]}</td><td className="text-center">{cols[1]}</td><td className="text-center">{n}</td></tr></tbody></table></div>
    {!valid ? <p role="alert" className="rounded-lg bg-amber-50 p-3">Setiap baris dan kolom harus memiliki total lebih dari nol.</p> : <>
      <div className="grid gap-3 sm:grid-cols-2">{rows.map((r,i)=><div key={i} className="rounded-xl border p-3"><p className="mb-2 text-sm font-semibold">Caregiving {i===0?'pendek':'panjang'}</p><div className="flex h-8 overflow-hidden rounded-lg bg-slate-100"><div className="bg-amber-500" style={{width:`${100*cells[i*2]/r}%`}}/><div className="bg-emerald-500" style={{width:`${100*cells[i*2+1]/r}%`}}/></div><p className="mt-2 text-xs">Rendah: {fmt(100*cells[i*2]/r)}% · Tinggi: {fmt(100*cells[i*2+1]/r)}%</p></div>)}</div>
      <div className="space-y-2"><h3 className="font-semibold">Frekuensi harapan dan kontribusi setiap sel</h3><p className="text-sm">E = total baris × total kolom / N</p><div className="grid grid-cols-2 gap-3">{cells.map((o,i)=><div key={i} className="rounded-xl border p-3 text-sm"><p className="font-medium">{i<2?'Pendek':'Panjang'} / {i%2===0?'Rendah':'Tinggi'}</p><p className="mt-2">O = {o}</p><p>E = {rows[Math.floor(i/2)]} × {cols[i%2]} / {n} = {fmt(expected[i])}</p><p className="mt-2 text-emerald-700">(O − E)² / E = {fmt(contributions[i])}</p></div>)}</div></div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">{[['Chi-square',fmt(chi)],['df','1'],['p-value',pText],['Cramér’s V',fmt(effect)]].map(([label,value])=><div key={label} className="rounded-xl bg-slate-50 p-3"><p className="text-xs text-slate-600">{label}</p><p className="mt-1 break-all text-xl font-bold">{value}</p></div>)}</div>
      <label className="flex flex-wrap items-center gap-3 text-sm">Tingkat signifikansi (α)<select className="rounded border p-2" value={alpha} onChange={e=>setAlpha(Number(e.target.value))}>{[0.01,0.05,0.1].map(a=><option key={a} value={a}>{a}</option>)}</select></label>
      <div className="rounded-xl bg-slate-50 p-4 text-sm" aria-live="polite"><h3 className="font-semibold">Interpretasi</h3>{sparse?<p className="mt-2 text-amber-800">Frekuensi harapan di bawah 5 ditemukan. Aproksimasi Pearson mungkin tidak andal; pertimbangkan Fisher’s Exact Test. Jangan mengambil keputusan dari p-value ini saja.</p>:<p className="mt-2">{p<alpha?'Tolak H₀: terdapat bukti statistik adanya asosiasi.':'Gagal menolak H₀: bukti asosiasi belum cukup.'}</p>}<p className="mt-2">Cramér’s V = {fmt(effect)}. Periksa juga persentase per kelompok. Asosiasi tidak membuktikan sebab-akibat.</p></div>
    </>}
    <div className="space-y-2 rounded-xl border p-4"><h3 className="font-semibold">Coba jawab</h3><p className="text-sm">Jika seluruh frekuensi teramati sama dengan frekuensi harapan, berapa nilai χ²?</p>{['0','1','100'].map((v,i)=><button type="button" key={v} onClick={()=>setAnswer(i)} className={`block w-full rounded-lg border p-2 text-left text-sm ${answer===i?'border-emerald-600 bg-emerald-50':''}`}>{v}</button>)}{answer!==null&&<p role="status" className="text-sm">{answer===0?'Benar! Seluruh sel memiliki selisih nol.':'Belum tepat. Perhatikan rumus (O − E)² / E.'}</p>}</div>
    <button type="button" onClick={reset} className="w-full rounded-lg bg-emerald-700 px-4 py-3 font-semibold text-white hover:bg-emerald-800">Reset simulasi</button>
    <p className="text-xs text-slate-500">Pearson chi-square tanpa koreksi Yates, khusus tabel 2 × 2 dengan pengamatan independen. P-value dihitung menggunakan aproksimasi erfc. Fisher tidak dihitung dalam simulator ini.</p>
  </section>
}
