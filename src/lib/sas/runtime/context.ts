import {isMissing} from './missing'
import type {Step} from '../parser/ast'
import type {Result,Value} from '../types'
import type {Workspace} from './workspace'
export const mean=(a:number[])=>a.reduce((s,v)=>s+v,0)/a.length
export const ss=(a:number[])=>{const m=mean(a);return a.reduce((s,v)=>s+(v-m)**2,0)}
export function context(step:Extract<Step,{kind:'proc'}>,work:Workspace,r:Result){ const d=work.get(step.dataset);if(!d)throw Error('Dataset not found: '+step.dataset);
 const check=(cols:string[])=>{for(const c of cols)if(!d.columns.includes(c))throw Error('Unknown variable: '+c)};
 const statement=(pattern:RegExp)=>{if(step.statements.length!==1)throw Error('Expected exactly one supported statement');const m=pattern.exec(step.statements[0]);if(!m)throw Error('Unsupported statement: '+step.statements[0]);return m};
 const numeric=(c:string)=>{check([c]);const vals=d.rows.map(row=>row[c]).filter(v=>!isMissing(v));if(vals.some(v=>typeof v!=='number'))throw Error('Numeric variable required: '+c);return vals as number[]};
 const table=(title:string,columns:string[],rows:Value[][])=>r.tables.push({title,columns,rows});
return {d,check,statement,numeric,table,r,step,work}}
export type Context=ReturnType<typeof context>
