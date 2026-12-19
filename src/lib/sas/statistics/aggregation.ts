import type {Row,Value} from '../types'
import {isMissing} from '../runtime/missing'
import {tCritical,tTwoSidedP} from './studentT'

export const stats = ['n','nmiss','mean','std','min','max','median','sum','var','stderr','range','p1','p5','p10','p25','p50','p75','p90','p95','p99','skewness','kurtosis','qrange','clm','lclm','uclm','cv','t','prt','uss','css','mode','sumwgt']
const aliases:Record<string,string>={skew:'skewness',kurt:'kurtosis',stddev:'std',stdmean:'stderr',probt:'prt',q1:'p25',q3:'p75'}
export const statName=(s:string)=>Object.prototype.hasOwnProperty.call(aliases,s)?aliases[s]:s
export interface DescribeOptions {
  alpha?:number; vardef?:'df'|'n'|'wdf'|'weight'; qntldef?:number
  weight?:string; freq?:string; exclnpwgt?:boolean; mu0?:number
}
export function quantile(sorted:number[],p:number,def=5):number|null {
  const n=sorted.length
  if(!n)return null
  const at=(i:number)=>sorted[Math.max(0,Math.min(n-1,i-1))]
  const r=(def===4?n+1:n)*p/100,j=Math.floor(r),g=r-j
  if(def===1||def===4)return (1-g)*at(j)+g*at(j+1)
  if(def===2)return at(g<.5||g===.5&&j%2===0?j:j+1)
  if(def===3)return at(Math.ceil(r))
  if(def===5)return g===0?(at(j)+at(j+1))/2:at(j+1)
  throw Error('QNTLDEF must be 1 through 5')
}
function numeric(v:Value,k:string):number {
  if(typeof v!=='number'||!Number.isFinite(v))throw Error('Numeric variable required: '+k)
  return v
}
// Expand FREQ as repeated records, bounded to keep the browser responsive.
// Missing or frequency < 1 is excluded; fractional counts are truncated.
export function prepareRows(rows:Row[],o:DescribeOptions):Row[] {
  const out:Row[]=[]
  for(const r of rows){
    let f=1
    if(o.freq){const v=r[o.freq];if(isMissing(v))continue;f=Math.floor(numeric(v,o.freq));if(f<1)continue}
    if(o.weight){const v=r[o.weight];if(isMissing(v))continue;const w=numeric(v,o.weight);if(o.exclnpwgt&&w<=0)continue}
    if(out.length+f>100000)throw Error('Descriptive analysis limit: 100000 effective observations')
    for(let i=0;i<f;i++)out.push(r)
  }
  return out
}
// Rows passed to describe must already be prepared if FREQ is specified.
export function describe(rows:Row[],key:string,o:DescribeOptions={}):Record<string,Value> {
  const pairs=rows.filter(r=>!isMissing(r[key])).map(r=>({x:numeric(r[key],key),w:o.weight?Math.max(0,numeric(r[o.weight],o.weight)):1})).sort((a,b)=>a.x-b.x)
  const b=pairs.map(p=>p.x),n=b.length,W=pairs.reduce((s,p)=>s+p.w,0),sum=pairs.reduce((s,p)=>s+p.x*p.w,0)
  const m=W>0?sum/W:null,css=m===null?null:pairs.reduce((s,p)=>s+p.w*(p.x-m)**2,0),uss=pairs.reduce((s,p)=>s+p.w*p.x**2,0)
  const vd=o.vardef??'df',div=vd==='n'?n:vd==='wdf'?W-1:vd==='weight'?W:n-1
  const v=css!==null&&div>0?css/div:null,sd=v===null?null:Math.sqrt(v)
  const se=vd==='df'&&sd!==null&&W>0?sd/Math.sqrt(W):null
  const weighted=pairs.filter(p=>p.w>0)
  const q=(p:number):number|null=>{
    if(!o.weight)return quantile(b,p,o.qntldef??5)
    if(!weighted.length)return null
    const target=p*W/100;let cumulative=0
    for(let i=0;i<weighted.length;i++){
      cumulative+=weighted[i].w
      if(Math.abs(cumulative-target)<=1e-12*W)return (weighted[i].x+(weighted[i+1]?.x??weighted[i].x))/2
      if(cumulative>target)return weighted[i].x
    }
    return weighted[weighted.length-1].x
  }
  let skew:number|null=null,kurt:number|null=null
  if(!o.weight&&m!==null&&sd!==null&&sd>0){
    const s3=b.reduce((s,x)=>s+((x-m)/sd)**3,0),s4=b.reduce((s,x)=>s+((x-m)/sd)**4,0)
    if(vd==='df'){if(n>2)skew=n*s3/((n-1)*(n-2));if(n>3)kurt=n*(n+1)*s4/((n-1)*(n-2)*(n-3))-3*(n-1)**2/((n-2)*(n-3))}
    if(vd==='n'){skew=s3/n;kurt=s4/n-3}
  }
  let mode:number|null=null,best=0
  if(!o.weight)for(let i=0;i<n;){let j=i+1;while(j<n&&b[j]===b[i])j++;if(j-i>best){best=j-i;mode=b[i]}i=j}
  const alpha=o.alpha??.05
  const t=m!==null&&se!==null&&se>0?(m-(o.mu0??0))/se:null
  const half=(p:number)=>se!==null&&n>1&&m!==null?tCritical(p,n-1)*se:null
  const ci=half(1-alpha/2),one=half(1-alpha),q1=q(25),q3=q(75)
  const out:Record<string,Value>={n,nmiss:rows.length-n,sum:n?sum:0,mean:m,std:sd,var:v,stderr:se, min:n?b[0]:null,max:n?b[n-1]:null,range:n?b[n-1]-b[0]:null,median:q(50),skewness:skew,kurtosis:kurt,qrange:q1===null||q3===null?null:q3-q1,clm_lower:ci===null||m===null?null:m-ci,clm_upper:ci===null||m===null?null:m+ci,lclm:one===null||m===null?null:m-one,uclm:one===null||m===null?null:m+one,cv:sd!==null&&m!==null&&m!==0?100*sd/m:null,t,prt:t===null?null:tTwoSidedP(t,n-1),uss:n?uss:null,css,mode,sumwgt:W}
  for(const p of [1,5,10,25,50,75,90,95,99])out['p'+p]=q(p)
  for(const k of Object.keys(out))if(typeof out[k]==='number'&&!Number.isFinite(out[k]))throw Error('Numeric overflow in '+key+' ('+k+')')
  return out
}
export function group(rows:Row[],keys:string[]){
  const groups=new Map<string,{values:Value[],rows:Row[]}>()
  for(const r of rows){const values=keys.map(k=>r[k]),id=JSON.stringify(values);let g=groups.get(id);if(!g){g={values,rows:[]};groups.set(id,g)}g.rows.push(r)}
  if(!keys.length&&!groups.size)groups.set('[]',{values:[],rows:[]})
  return [...groups.values()]
}
export function parseStatOptions(tokens:string[],extraFlags:string[]=[]){
  const o:DescribeOptions={},flags=new Set<string>(),selected:string[]=[]
  let maxdec:number|undefined
  for(const token of tokens){const s=statName(token)
    if(stats.includes(s)){selected.push(s);continue}
    if(extraFlags.includes(s)){flags.add(s);continue}
    if(s==='exclnpwgt'){o.exclnpwgt=true;continue}
    const [k,v]=s.split('=')
    if(k==='alpha'&&Number(v)>0&&Number(v)<1&&1-Number(v)/2<1){o.alpha=Number(v);continue}
    if(k==='vardef'&&['df','n','wdf','weight'].includes(v)){o.vardef=v as DescribeOptions['vardef'];continue}
    if((k==='qntldef'||k==='pctldef')&&/^[1-5]$/.test(v)){o.qntldef=Number(v);continue}
    if(k==='qmethod'&&v==='os')continue
    if(k==='maxdec'&&/^\d+$/.test(v)&&Number(v)<=15){maxdec=Number(v);continue}
    throw Error('Unsupported descriptive option: '+token)
  }
  return {o,flags,selected:[...new Set(selected)],maxdec}
}
export function displayStats(selected:string[]){return selected.flatMap(s=>s==='clm'?['clm_lower','clm_upper']:[s])}
export const roundDisplay=(v:Value,dec?:number):Value=>typeof v==='number'&&dec!==undefined?Number(v.toFixed(dec)):v
