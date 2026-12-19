import type {Chart,Row} from '../types'
import {isMissing} from '../runtime/missing'
import {quantile} from './aggregation'

export function values(rows:Row[],key:string):number[]{
  return rows.filter(r=>!isMissing(r[key])).map(r=>{
    const v=r[key]
    if(typeof v!=='number'||!Number.isFinite(v))throw Error('Numeric variable required: '+key)
    return v
  })
}
type Scale='count'|'percent'|'proportion'
export function histogram(a:number[],key:string,opts:{nbins?:number;binwidth?:number;scale?:Scale}={}):Chart{
  if(!a.length)throw Error('No valid observations for '+key)
  const sorted=[...a].sort((a,b)=>a-b),min=sorted[0],max=sorted[sorted.length-1],range=max-min
  if(opts.nbins!==undefined&&opts.binwidth!==undefined)throw Error('Specify NBINS or BINWIDTH, not both')
  const n=opts.binwidth!==undefined?Math.max(1,Math.ceil(range/opts.binwidth)):opts.nbins??Math.ceil(Math.log2(a.length)+1)
  if(!Number.isInteger(n)||n<1||n>200)throw Error('Histogram requires 1 through 200 bins')
  const width=opts.binwidth??(range>0?range/n:1),start=range===0?min-width/2:min
  if(!Number.isFinite(width)||width<=0||!Number.isFinite(start+n*width)||start+width===start)throw Error('Invalid bin width')
  const bins=Array.from({length:n},(_,i)=>({lower:start+i*width,upper:start+(i+1)*width,count:0,value:0}))
  for(const v of a){const i=Math.max(0,Math.min(n-1,Math.floor((v-start)/width)));bins[i].count++}
  const scale=opts.scale??'percent'
  for(const b of bins)b.value=scale==='count'?b.count:scale==='proportion'?b.count/a.length:100*b.count/a.length
  return {title:'Histogram: '+key,type:'histogram',x:key,y:scale==='count'?'Frequency':scale==='proportion'?'Proportion':'Percent',points:bins.map(b=>({x:(b.lower+b.upper)/2,y:b.value})),bins}
}
export function density(a:number[],key:string,kind:'normal'|'kernel'='normal',hist?:Chart):Chart{
  if(a.length<2)throw Error('Density requires at least two observations')
  const m=a.reduce((s,v)=>s+v,0)/a.length,sd=Math.sqrt(a.reduce((s,v)=>s+(v-m)**2,0)/(a.length-1))
  if(!Number.isFinite(sd)||sd<=0)throw Error('Density requires positive standard deviation')
  let min=m-4*sd,max=m+4*sd
  if(kind==='kernel')for(const v of a){min=Math.min(min,v-3*sd);max=Math.max(max,v+3*sd)}
  if(hist?.bins?.length){min=Math.min(min,hist.bins[0].lower);max=Math.max(max,hist.bins[hist.bins.length-1].upper)}
  if(kind==='kernel'&&a.length>20000)throw Error('Kernel density limit: 20000 observations')
  const h=1.06*sd*a.length**(-.2),phi=(z:number)=>Math.exp(-z*z/2)/Math.sqrt(2*Math.PI)
  const width=hist?.bins?.length?hist.bins[0].upper-hist.bins[0].lower:1
  const multiplier=hist?width*(hist.y==='Frequency'?a.length:hist.y==='Percent'?100:1):1
  const points=Array.from({length:161},(_,i)=>{
    const x=min+(max-min)*i/160
    const y=kind==='normal'?phi((x-m)/sd)/sd:a.reduce((s,v)=>s+phi((x-v)/h),0)/(a.length*h)
    return {x,y:y*multiplier}
  })
  return {title:(kind==='normal'?'Normal':'Kernel')+' density: '+key,type:'density',x:key,y:'Density',points}
}
export function boxplot(rows:Row[],key:string,category?:string):Chart {
  const groups=new Map<string,Row[]>()
  for(const r of rows){if(category&&isMissing(r[category]))continue;const label=category?String(r[category]):'All';const g=groups.get(label)??[];g.push(r);groups.set(label,g)}
  if(groups.size>100)throw Error('Boxplot maximum: 100 categories')
  const boxes=[]
  for(const [label,g] of groups){const a=values(g,key).sort((a,b)=>a-b);if(!a.length)continue
    const q1=quantile(a,25)!,median=quantile(a,50)!,q3=quantile(a,75)!,iqr=q3-q1
    const inside=a.filter(v=>v>=q1-1.5*iqr&&v<=q3+1.5*iqr),outliers=a.filter(v=>v<q1-1.5*iqr||v>q3+1.5*iqr)
    boxes.push({category:label,n:a.length,min:inside[0]??q1,max:inside[inside.length-1]??q3,q1,median,q3,mean:a.reduce((s,v)=>s+v,0)/a.length,outliers})
  }
  if(!boxes.length)throw Error('No valid observations for boxplot')
  return {title:'Boxplot: '+key,type:'boxplot',x:category??'Group',y:key,boxes,points:boxes.map(b=>({x:b.category,y:b.median}))}
}
