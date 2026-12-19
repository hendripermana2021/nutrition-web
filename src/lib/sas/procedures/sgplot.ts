import type {Context} from '../runtime/context'
import {execute as bivariate} from './bivariate'
import {histogram,density,boxplot,values} from '../statistics/distributionCharts'
import {isMissing} from '../runtime/missing'
import type {Chart,Value} from '../types'

function options(s:string):Record<string,string> {
  const out:Record<string,string>={}
  for(const token of s.trim().replace(/\s*=\s*/g,'=').split(/\s+/).filter(Boolean)){
    const m=/^(\w+)=(\S+)$/.exec(token)
    if(!m||Object.prototype.hasOwnProperty.call(out,m[1]))throw Error('Invalid SGPLOT option: '+token)
    out[m[1]]=m[2]
  }
  return out
}
function allowed(opts:Record<string,string>,keys:string[]){for(const k of Object.keys(opts))if(!keys.includes(k))throw Error('Unsupported SGPLOT option: '+k)}
export function execute(c:Context){
  if(c.step.statements.length===1&&/^scatter\s/.test(c.step.statements[0])){bivariate(c);return}
  const histByKey=new Map<string,Chart>(),overlay:{key:string;kind:'normal'|'kernel'}[]=[]
  for(const s of c.step.statements){
    const m=/^(histogram|density|vbox|vbar)\s+(\w+)(?:\s*\/\s*(.*))?$/.exec(s)
    if(!m)throw Error('Unsupported SGPLOT statement: '+s)
    const [,type,key,tail='']=m,opts=options(tail)
    c.check([key])
    if(type==='histogram'){
      allowed(opts,['nbins','binwidth','scale'])
      if(opts.scale&&!['count','percent','proportion'].includes(opts.scale))throw Error('Invalid histogram SCALE')
      if(opts.nbins!==undefined&&(!Number.isInteger(Number(opts.nbins))||Number(opts.nbins)<1))throw Error('Invalid NBINS')
      if(opts.binwidth!==undefined&&!(Number(opts.binwidth)>0))throw Error('Invalid BINWIDTH')
      if(histByKey.has(key))throw Error('Duplicate histogram: '+key)
      const chart=histogram(values(c.d.rows,key),key,{nbins:opts.nbins===undefined?undefined:Number(opts.nbins),binwidth:opts.binwidth===undefined?undefined:Number(opts.binwidth),scale:opts.scale as 'count'|'percent'|'proportion'|undefined})
      histByKey.set(key,chart);c.r.charts.push(chart)
    }else if(type==='density'){
      allowed(opts,['type']);const kind=opts.type??'normal'
      if(kind!=='normal'&&kind!=='kernel')throw Error('DENSITY TYPE must be NORMAL or KERNEL')
      overlay.push({key,kind})
    }else if(type==='vbox'){
      allowed(opts,['category']);if(opts.category)c.check([opts.category])
      c.r.charts.push(boxplot(c.d.rows,key,opts.category))
    }else{
      allowed(opts,['response','stat']);if(opts.response)c.check([opts.response])
      const stat=opts.stat??(opts.response?'sum':'freq')
      if(!['sum','mean','freq'].includes(stat)||stat!=='freq'&&!opts.response)throw Error('VBAR supports FREQ or SUM/MEAN with RESPONSE')
      const groups=new Map<Value,{sum:number;n:number}>()
      for(const r of c.d.rows){if(isMissing(r[key]))continue;const v=opts.response&&stat!=='freq'?r[opts.response]:1;if(isMissing(v))continue;if(typeof v!=='number'||!Number.isFinite(v))throw Error('Numeric RESPONSE required');const g=groups.get(r[key])??{sum:0,n:0};g.sum+=v;g.n++;groups.set(r[key],g)}
      c.r.charts.push({title:'Bar chart: '+key,type:'bar',x:key,y:stat==='freq'?'Frequency':stat+' '+opts.response,points:[...groups].map(([x,g])=>({x:x??'.',y:stat==='mean'?g.sum/g.n:stat==='freq'?g.n:g.sum}))})
    }
  }
  for(const item of overlay){const hist=histByKey.get(item.key),curve=density(values(c.d.rows,item.key),item.key,item.kind,hist)
    if(hist&&!hist.density){hist.density=curve.points.map(p=>({x:Number(p.x),y:p.y}));hist.title+=' + '+item.kind+' density'}
    else if(hist){const independent=density(values(c.d.rows,item.key),item.key,item.kind);c.r.charts.push(independent)}
    else c.r.charts.push(curve)
  }
}
