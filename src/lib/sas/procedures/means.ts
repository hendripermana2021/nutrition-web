import {mean,ss,type Context} from '../runtime/context'
export function execute(c:Context){
 const cols=c.statement(/^var\s+([\w ]+)$/)[1].split(/\s+/)
 const defaults=['n','mean','std','min','max'];const options=c.step.options?.split(/\s+/).filter(Boolean)||[];const stats=options.length?options:defaults
 const labels:Record<string,string>={n:'N',nmiss:'NMISS',mean:'Mean',std:'Std Dev',min:'Minimum',max:'Maximum',median:'Median'}
 for(const s of stats)if(!labels[s])throw Error('Unsupported MEANS option: '+s)
 c.table('The MEANS Procedure',['Variable',...stats.map(s=>labels[s])],cols.map(k=>{const a=c.numeric(k),n=a.length,b=[...a].sort((x,y)=>x-y);const v:Record<string,number|null>={n,nmiss:c.d.rows.length-n,mean:n?mean(a):null,std:n>1?Math.sqrt(ss(a)/(n-1)):null,min:n?b[0]:null,max:n?b[n-1]:null,median:n?(b[Math.floor((n-1)/2)]+b[Math.floor(n/2)])/2:null};return [k,...stats.map(s=>v[s])]}))
}
