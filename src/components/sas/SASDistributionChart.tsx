import type {Chart} from '../../lib/sas/types'

const fmt=(v:number)=>Number(v.toPrecision(5)).toString()

export default function SASDistributionChart({c}:{c:Chart}){
  const box=c.type==='boxplot',bins=c.bins??[],boxes=c.boxes??[],curve=c.density??(c.type==='density'?c.points.map(p=>({x:Number(p.x),y:p.y})):[])
  const W=Math.max(540,box?boxes.length*95+100:540),H=310,L=67,R=22,T=22,B=60
  let lo=Infinity,hi=-Infinity,peak=0
  const add=(v:number)=>{lo=Math.min(lo,v);hi=Math.max(hi,v)}
  if(box){for(const b of boxes){add(b.min);add(b.max);b.outliers.forEach(add)}}
  else {for(const b of bins){add(b.lower);add(b.upper);peak=Math.max(peak,b.value)}for(const p of curve){add(p.x);peak=Math.max(peak,p.y)}}
  if(!Number.isFinite(lo)||!Number.isFinite(hi))return <p>Tidak ada data yang dapat ditampilkan.</p>
  if(hi===lo){const pad=Math.max(Math.abs(lo)*.05,1);lo-=pad;hi+=pad}
  if(box){const pad=(hi-lo)*.08;lo-=pad;hi+=pad}else peak=peak>0?peak*1.12:1
  const xmin=box?0:lo,xmax=box?boxes.length:hi,ymin=box?lo:0,ymax=box?hi:peak
  const X=(x:number)=>L+(W-L-R)*(x-xmin)/(xmax-xmin)
  const Y=(y:number)=>H-B-(H-T-B)*(y-ymin)/(ymax-ymin)
  const path=curve.map((p,i)=>(i?'L':'M')+X(p.x).toFixed(2)+' '+Y(p.y).toFixed(2)).join(' ')
  const ticks=Array.from({length:5},(_,i)=>ymin+(ymax-ymin)*i/4)
  const xTicks=Array.from({length:5},(_,i)=>xmin+(xmax-xmin)*i/4)
  const bw=Math.min(40,(W-L-R)/Math.max(1,boxes.length)*.55)
  return <div style={{width:'100%',minWidth:0}}>
    <div style={{overflowX:'auto',WebkitOverflowScrolling:'touch'}}>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={c.title}
        style={{display:'block',width:'100%',minWidth:W>540?W:370,background:'transparent',color:'inherit',fontFamily:'inherit'}}>
        <title>{c.title}</title>
        {ticks.map((v,i)=><g key={i}>
          <line x1={L} y1={Y(v)} x2={W-R} y2={Y(v)} stroke="currentColor" opacity=".13" strokeDasharray="4 4"/>
          <text x={L-9} y={Y(v)+4} textAnchor="end" fill="currentColor" fontSize="11">{fmt(v)}</text>
        </g>)}
        <path d={`M${L} ${T} V${H-B} H${W-R}`} fill="none" stroke="currentColor" opacity=".45"/>
        {!box&&xTicks.map((v,i)=><text key={i} x={X(v)} y={H-B+19} textAnchor="middle" fill="currentColor" fontSize="11">{fmt(v)}</text>)}
        {bins.map((b,i)=><rect key={i} x={X(b.lower)+.75} y={Y(b.value)} width={Math.max(0,X(b.upper)-X(b.lower)-1.5)} height={Math.max(0,Y(0)-Y(b.value))} rx="2" fill="#0d9488" fillOpacity=".76" stroke="#0f766e" strokeWidth=".7"><title>{fmt(b.lower)} – {fmt(b.upper)}: {b.count} observasi; {fmt(b.value)} {c.y}</title></rect>)}
        {curve.length>0&&<path d={path} fill="none" stroke="#e87928" strokeWidth="2.7" strokeLinejoin="round"><title>Kurva densitas</title></path>}
        {boxes.map((b,i)=>{const x=X(i+.5);return <g key={i}>
          <title>{b.category}: N={b.n}; Q1={fmt(b.q1)}; Median={fmt(b.median)}; Q3={fmt(b.q3)}; Whisker={fmt(b.min)} – {fmt(b.max)}; Mean={fmt(b.mean)}</title>
          <line x1={x} y1={Y(b.min)} x2={x} y2={Y(b.max)} stroke="#0f766e" strokeWidth="1.6"/>
          {[b.min,b.max].map((v,j)=><line key={j} x1={x-bw/3} x2={x+bw/3} y1={Y(v)} y2={Y(v)} stroke="#0f766e" strokeWidth="1.6"/>)}
          <rect x={x-bw/2} y={Y(b.q3)} width={bw} height={Math.max(1,Y(b.q1)-Y(b.q3))} fill="#99f6e4" stroke="#0f766e" strokeWidth="1.5" rx="2"/>
          <line x1={x-bw/2} x2={x+bw/2} y1={Y(b.median)} y2={Y(b.median)} stroke="#115e59" strokeWidth="2.6"/>
          <circle cx={x} cy={Y(b.mean)} r="3.5" fill="#e87928" stroke="white"/>
          {b.outliers.map((v,j)=><circle key={j} cx={x} cy={Y(v)} r="3" fill="#e87928" fillOpacity=".85"><title>{fmt(v)}</title></circle>)}
          <text x={x} y={H-B+19} textAnchor="middle" fill="currentColor" fontSize="11">{b.category.length>12?b.category.slice(0,11)+'…':b.category}</text>
        </g>})}
        <text x={(L+W-R)/2} y={H-9} textAnchor="middle" fill="currentColor" fontSize="12" fontWeight="600">{c.x}</text>
        <text transform={`translate(14 ${(T+H-B)/2}) rotate(-90)`} textAnchor="middle" fill="currentColor" fontSize="12" fontWeight="600">{c.y}</text>
      </svg>
    </div>
    <div style={{display:'flex',flexWrap:'wrap',gap:14,fontSize:12,justifyContent:'center',marginBottom:8}}>
      {bins.length>0&&<span><span style={{color:'#0d9488'}}>■</span> Distribusi data</span>}
      {curve.length>0&&<span><span style={{color:'#e87928'}}>━</span> Kurva densitas</span>}
      {box&&<><span><span style={{color:'#0d9488'}}>■</span> Q1–Q3 / median</span><span><span style={{color:'#e87928'}}>●</span> Mean / pencilan</span></>}
    </div>
    {(bins.length>0||box)&&<details style={{border:'1px solid #64748b55',borderRadius:8,padding:'8px 12px',fontSize:12}}>
      <summary style={{cursor:'pointer',fontWeight:600}}>Lihat data grafik</summary>
      <div style={{overflowX:'auto'}}><table style={{width:'100%',borderCollapse:'collapse',marginTop:8,textAlign:'right',whiteSpace:'nowrap'}}>
        <thead><tr>{(box?['Kategori','N','Whisker bawah','Q1','Median','Q3','Whisker atas','Mean','Pencilan']:['Interval','Frekuensi',c.y]).map((s,i)=><th key={i} style={{padding:6,borderBottom:'1px solid #64748b55'}}>{s}</th>)}</tr></thead>
        <tbody>{(box?boxes.map(b=>[b.category,b.n,fmt(b.min),fmt(b.q1),fmt(b.median),fmt(b.q3),fmt(b.max),fmt(b.mean),b.outliers.length]):bins.map(b=>[fmt(b.lower)+' – '+fmt(b.upper),b.count,fmt(b.value)])).map((r,i)=><tr key={i}>{r.map((v,j)=><td key={j} style={{padding:6,borderBottom:'1px solid #64748b22'}}>{v}</td>)}</tr>)}</tbody>
      </table></div>
    </details>}
  </div>
}
