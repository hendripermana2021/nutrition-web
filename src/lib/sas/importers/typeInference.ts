import type {VariableMetadata, Value} from '../types'
const numeric = /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i;
const missing = (v:string) => v.trim()==='' || /^\.(?:[a-z_])?$/i.test(v.trim());
export function infer(name:string, values:string[]):VariableMetadata {
  const present=values.filter(v=>!missing(v));
  const isNumeric=present.length>0 && present.every(v=>numeric.test(v.trim()) && Number.isFinite(Number(v)));
  return {name,type:isNumeric?'Numeric':'Character',length:isNumeric?8:values.reduce((n,v)=>Math.max(n,Math.min(v.length,32767)),1)};
}
export function convert(v:string, meta:VariableMetadata):Value {
  if(meta.type==='Character')return v.trim()===''?null:v.slice(0,meta.length);
  const s=v.trim(); if(s===''||s==='.')return null;if(/^\.[a-z_]$/i.test(s))return s.toUpperCase();
  return numeric.test(s)&&Number.isFinite(Number(s))?Number(s):null;
}
export function headerNames(raw:string[]):string[]{
 const used=new Set<string>();return raw.map((v,i)=>{let base=v.trim().toLowerCase().replace(/[^a-z0-9_]/g,'_')||`var${i+1}`;if(/^\d/.test(base))base='_'+base;base=base.slice(0,32);if(['__proto__','constructor','prototype'].includes(base))base='var_'+base;let name=base,n=1;while(used.has(name)){const suffix='_'+(++n);name=base.slice(0,32-suffix.length)+suffix;}used.add(name);return name;});
}
