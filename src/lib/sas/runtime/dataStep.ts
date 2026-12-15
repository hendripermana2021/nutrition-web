import type {Step} from '../parser/ast'
import type {Result,Value} from '../types'
import type {Workspace} from './workspace'
export function dataStep(step:Extract<Step,{kind:'data'}>,work:Workspace,r:Result){
 const rows=step.lines.map((line,i)=>{const tokens=line.trim().split(/\s+/);if(tokens.length!==step.columns.length)throw Error(`Invalid data row ${i+1}`);return Object.fromEntries(step.columns.map((c,j)=>{const t=tokens[j];const v:Value=t==='.'?null:c.character?t:Number(t);if(typeof v==='number'&&!Number.isFinite(v))throw Error(`Invalid numeric value: ${t}`);return [c.name,v]}))});
 const d={name:step.name,columns:step.columns.map(c=>c.name),rows};work.set(d.name,d);r.logs.push(`NOTE: WORK.${d.name.toUpperCase()} has ${rows.length} observations.`);}
