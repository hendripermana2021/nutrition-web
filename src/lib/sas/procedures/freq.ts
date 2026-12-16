import type { Context } from '../runtime/context'
import type { Value } from '../types'
import { chiSquareP, fisherExact } from './freqStatistics'

import {isMissing as missing, special, missingOrder} from '../runtime/missing'
const normalize = (v: Value): Value => missing(v) && !special(v) ? null : v
const label = (v: Value) => v === null ? '(Missing)' : String(v)
const percent = (v: number, n: number) => n ? 100 * v / n : null
const order = (a: Value,b: Value) => a === b ? 0 : missing(a)&&missing(b)?missingOrder(a,b):missing(a)?-1:missing(b)?1: typeof a === 'number' && typeof b === 'number' ? a-b : String(a)<String(b) ? -1 : 1

export function execute(ctx: Context) {
  const {d, check, table, r, step} = ctx
  if (!step.statements.length) throw Error('TABLES statement required')
  for (const statement of step.statements) {
    const match = /^tables\s+(\w+(?:\s*\*\s*\w+)?)(?:\s*\/\s*(.+))?$/.exec(statement)
    if (!match) throw Error('Unsupported FREQ statement: '+statement)
    const cols = match[1].split('*').map(s=>s.trim())
    check(cols)
    const options = new Set((match[2] ?? '').split(/\s+/).filter(Boolean))
    for (const option of options) if (!['missing','chisq','fisher'].includes(option)) throw Error('Unsupported FREQ option: '+option)
    if (cols.length===1 && (options.has('chisq') || options.has('fisher'))) throw Error('This simulator requires two variables for CHISQ/FISHER')
    const rows = d.rows.filter(row=>options.has('missing') || cols.every(c=>!missing(row[c])))
    const n=rows.length
    r.logs.push(`NOTE: FREQ ${cols.join('*')}: ${n} included; ${d.rows.length-n} excluded.`)
    if (!n) { table('No eligible observations', ['N'], [[0]]); continue }
    const levels = (c:string) => [...new Set(rows.map(row=>normalize(row[c])))].sort(order)
    const x=levels(cols[0])
    if(cols.length===1){
      const counts=new Map<Value,number>()
      for(const row of rows){const k=normalize(row[cols[0]]);counts.set(k,(counts.get(k)??0)+1)}
      let cumulative=0
      table('Frequency: '+cols[0],[cols[0],'Frequency','Percent','Cumulative Frequency','Cumulative Percent'],x.map(k=>{const count=counts.get(k)!;cumulative+=count;return [label(k),count,percent(count,n),cumulative,percent(cumulative,n)]}))
      r.charts.push({title:'Frequency: '+cols[0],type:'bar',x:cols[0],y:'Frequency',points:x.map(k=>({x:label(k),y:counts.get(k)!}))})
      continue
    }
    const y=levels(cols[1]); if(x.length*y.length>10000)throw Error('Cross-tabulation exceeds 10,000 cells')
    const xi=new Map(x.map((v,i)=>[v,i])), yi=new Map(y.map((v,i)=>[v,i]))
    const m=x.map(()=>y.map(()=>0))
    for(const row of rows)m[xi.get(normalize(row[cols[0]]))!][yi.get(normalize(row[cols[1]]))!]++
    const rt=m.map(row=>row.reduce((a,b)=>a+b,0)), ct=y.map((_,j)=>m.reduce((s,row)=>s+row[j],0))
    table('Cross-tabulation: '+cols.join(' × '),[cols[0],...y.map(label),'Total'],[...m.map((row,i)=>[label(x[i]),...row,rt[i]]),['Total',...ct,n]])
    const details:Value[][]=[];let chi=0,small=0,min=Infinity
    for(let i=0;i<x.length;i++)for(let j=0;j<y.length;j++){
      const v=m[i][j], e=rt[i]*ct[j]/n;chi+=(v-e)**2/e;min=Math.min(min,e);if(e<5)small++
      details.push([label(x[i]),label(y[j]),v,percent(v,n),percent(v,rt[i]),percent(v,ct[j]),e])
    }
    table('Cell statistics',[...cols,'Frequency','Total %','Row %','Column %','Expected'],details)
    r.charts.push({title:'Cross-tabulation frequency',type:'bar',x:'Category combination',y:'Frequency',points:details.map(row=>({x:`${row[0]} / ${row[1]}`,y:Number(row[2])}))})
    const df=(x.length-1)*(y.length-1)
    if(options.has('chisq')){
      table('Pearson Chi-square',['Statistic','DF','Value','p-value'],[['Pearson Chi-square',df,df?chi:null,df?chiSquareP(chi,df):null]])
      if(!df)r.logs.push('WARNING: Chi-square requires at least two levels per variable.')
      else if(min<1 || small/(x.length*y.length)>.2)r.logs.push('WARNING: Sparse expected counts; Pearson approximation may be unreliable.')
    }
    if(options.has('fisher')){
      if(x.length!==2||y.length!==2)r.logs.push('WARNING: Fisher exact test supported only for 2 × 2 tables.')
      else {const f=fisherExact(m[0][0],m[0][1],m[1][0],m[1][1]);table('Fisher Exact Test',['Alternative','p-value'],[['Left-sided',f.left],['Right-sided',f.right],['Two-sided',f.two]])}
    }
  }
}
