import type {Row,Value} from '../types'
import {isMissing} from '../runtime/missing'
export const stats=['n','nmiss','mean','std','min','max','median','sum','var','stderr','range','p1','p5','p10','p25','p50','p75','p90','p95','p99']
export function describe(rows:Row[], key:string):Record<string,Value>{
 const a=rows.map(r=>r[key]).filter(v=>!isMissing(v));if(a.some(v=>typeof v!=='number'||!Number.isFinite(v)))throw Error('Numeric variable required: '+key)
 const b=(a as number[]).sort((x,y)=>x-y),n=b.length,sum=b.reduce((s,v)=>s+v,0),m=n?sum/n:0,v=n>1?b.reduce((s,x)=>s+(x-m)**2,0)/(n-1):null
 // SAS default percentile definition 5: empirical quantile, averaging at integer ranks.
 const q=(p:number)=>{if(!n)return null;const r=n*p/100,k=Math.floor(r);return r===k&&k>0&&k<n?(b[k-1]+b[k])/2:b[Math.max(0,Math.min(n-1,Math.ceil(r)-1))]}
 const out:Record<string,Value>={n,nmiss:rows.length-n,sum:n?sum:0,mean:n?m:null,std:v===null?null:Math.sqrt(v),var:v,stderr:v===null?null:Math.sqrt(v/n),min:n?b[0]:null,max:n?b[n-1]:null,range:n?b[n-1]-b[0]:null,median:q(50)}
 for(const p of [1,5,10,25,50,75,90,95,99])out['p'+p]=q(p);return out
}
export function group(rows:Row[],keys:string[]){const groups=new Map<string,{values:Value[],rows:Row[]}>();for(const r of rows){const values=keys.map(k=>r[k]),id=JSON.stringify(values);let g=groups.get(id);if(!g){g={values,rows:[]};groups.set(id,g)}g.rows.push(r)}if(!keys.length&&!groups.size)groups.set('[]',{values:[],rows:[]});return [...groups.values()]}
