import type {Value} from '../types'
import {isMissing} from '../runtime/missing'
import {display,readValue} from '../runtime/metadata'
type Fn=(a:Value[])=>Value
const str=(v:Value)=>{if(v===null)return '';if(typeof v!=='string')throw Error('Character argument required');return v}
const num=(v:Value)=>{if(typeof v!=='number')throw Error('Numeric argument required');return v}
const safe=(n:number)=>Number.isFinite(n)?n:null
const unary=(f:(n:number)=>number):Fn=>a=>isMissing(a[0])?null:safe(f(num(a[0])))
const registry:Record<string,[number,number,Fn]>={
 missing:[1,1,a=>Number(isMissing(a[0]))],
 upcase:[1,1,a=>str(a[0]).toUpperCase()], lowcase:[1,1,a=>str(a[0]).toLowerCase()],
 strip:[1,1,a=>str(a[0]).trim()], trim:[1,1,a=>str(a[0]).trimEnd()||' '],
 compress:[1,2,a=>{const chars=a.length===2?str(a[1]):' ';return [...str(a[0])].filter(c=>!chars.includes(c)).join('')}],
 tranwrd:[3,3,a=>{const s=str(a[0]),target=str(a[1]);return target?s.split(target).join(str(a[2])||' '):s}],
 substr:[2,3,a=>{const s=str(a[0]),start=num(a[1]),len=a.length===3?num(a[2]):s.length;if(!Number.isInteger(start)||start<1||!Number.isInteger(len)||len<0)throw Error('Invalid SUBSTR range');return s.slice(start-1,start-1+len)}],
 length:[1,1,a=>Math.max(1,str(a[0]).trimEnd().length)],
 abs:[1,1,unary(Math.abs)], sqrt:[1,1,unary(Math.sqrt)], log:[1,1,unary(Math.log)], exp:[1,1,unary(Math.exp)],
 round:[1,2,a=>{if(a.some(isMissing))return null;const n=num(a[0]),u=a.length===2?num(a[1]):1;if(u<=0)throw Error('ROUND unit must be positive');return safe(Math.sign(n)*Math.round(Math.abs(n)/u)*u)}],
 coalesce:[1,100,a=>{for(const v of a)if(!isMissing(v))num(v);return a.find(v=>!isMissing(v))??null}],
 coalescec:[1,100,a=>{for(const v of a)if(!isMissing(v))str(v);return a.find(v=>!isMissing(v))??''}],
 input:[2,2,a=>{const f=str(a[1]);if(!/^(?:best|comma|percent)?\d+\.\d*$/i.test(f))throw Error('Unsupported INPUT informat: '+f);if(isMissing(a[0]))return null;try{return readValue(str(a[0]).trim(),{name:'input',type:'Numeric',length:8,informat:f})}catch{return null}}],
 put:[2,2,a=>{const f=str(a[1]);if(!/^(?:best|comma|percent)?\d+\.\d*$/i.test(f))throw Error('Unsupported PUT format: '+f);if(isMissing(a[0]))return String(a[0]??'.');const n=num(a[0]);return /^best/i.test(f)?String(n):String(display(n,{name:'put',type:'Numeric',length:8,format:f}))}],
}
export function callFunction(name:string,args:Value[]):Value{if(!Object.prototype.hasOwnProperty.call(registry,name))throw Error('Unsupported function: '+name);const [min,max,fn]=registry[name];if(args.length<min||args.length>max)throw Error('Invalid argument count: '+name);return fn(args)}
