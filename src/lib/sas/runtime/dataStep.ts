import {metadata,attributes,readValue} from './metadata'
import type {VariableMetadata} from '../types'
import type {Step} from '../parser/ast'
import type {Result,Value,Row,Dataset} from '../types'
import type {Workspace} from './workspace'
import {isMissing} from './missing'
import {expression,truth,compare} from './expression'
export function dataStep(step:Extract<Step,{kind:'data'}>,work:Workspace,r:Result){
 let columns=step.columns.map(c=>c.name);let rows:Row[];let declared:VariableMetadata[]=step.columns.map(c=>({name:c.name,type:c.character?"Character":"Numeric",length:8}));
 if(!step.statements){attributes(declared,step.attributes??[]);rows=step.lines.map((line,i)=>{const tokens=line.trim().split(/\s+/);if(tokens.length!==declared.length)throw Error(`Invalid data row ${i+1}`);return Object.fromEntries(declared.map((c,j)=>[c.name,readValue(tokens[j],c)]))})}
 else {
 const statements=[...step.statements];const source=/^(set|merge)\s+(.+)$/i.exec(statements.shift()??'');if(!source)throw Error('DATA step requires SET or MERGE');
 const names=source[2].toLowerCase().split(/\s+/).map(n=>n.replace(/^work\./,''));const datasets=names.map(n=>{const d=work.get(n);if(!d)throw Error('Dataset not found: '+n);return d});columns=[...new Set(datasets.flatMap(d=>d.columns))];
 declared=columns.flatMap(c=>{const v=datasets.flatMap(d=>d.metadata?.variables??[]).find(v=>v.name===c);return v?[{...v}]:[]});
 const blank=()=>Object.fromEntries(columns.map(c=>[c,null])) as Row;
 if(source[1].toLowerCase()==='set'){rows=datasets.flatMap(d=>d.rows.map(row=>({...blank(),...row})))}else{
 const by=/^by\s+([a-z_]\w*)$/i.exec(statements.shift()??'');if(!by)throw Error('MERGE requires BY with one unique key');const key=by[1].toLowerCase();const joined=new Map<Value,Row>();
 for(const d of datasets){if(!d.columns.includes(key))throw Error('BY variable missing: '+key);const seen=new Set<Value>();let previous:Value=null;let first=true;for(const row of d.rows){const v=row[key];if(isMissing(v))throw Error('Missing MERGE key');if(seen.has(v))throw Error('Duplicate BY key: '+v+' (only unique-key MERGE supported)');if(!first&&compare(previous,v)>0)throw Error('MERGE input must be sorted by '+key);first=false;previous=v;seen.add(v);joined.set(v,{...(joined.get(v)??blank()),...row})}}
 rows=[...joined.values()].sort((a,b)=>compare(a[key],b[key]));}
 let keep:string[]|undefined;const drop=new Set<string>();type Action=(row:Row)=>boolean;const actions:Action[]=[];const attrs:string[]=[];
 const assignment=(s:string):Action=>{const m=/^([a-z_]\w*)\s*=\s*(.+)$/i.exec(s);if(!m)throw Error('Unsupported assignment: '+s);const key=m[1].toLowerCase();if(!columns.includes(key))columns.push(key);return row=>{row[key]=expression(m[2],row);return true}};
 for(let i=0;i<statements.length;i++){const s=statements[i];if(/^(length|format|informat|label)\s/i.test(s)){attrs.push(s);continue}const select=/^(keep|drop)\s+(.+)$/i.exec(s);if(select){const cols=select[2].toLowerCase().split(/\s+/);if(select[1].toLowerCase()==='keep')keep=[...(keep??[]),...cols];else cols.forEach(c=>drop.add(c));continue}
 const compile=(text:string):Action=>{if(/^delete$/i.test(text))return ()=>false;return assignment(text)};
 const body=(text:string):Action=>{if(!/^do$/i.test(text))return compile(text);const group:Action[]=[];while(++i<statements.length&&!/^end$/i.test(statements[i]))group.push(compile(statements[i]));if(i>=statements.length)throw Error('Missing END');return row=>group.every(fn=>fn(row))};
 const cond=/^if\s+(.+?)\s+then\s+(.+)$/i.exec(s);if(cond){const branches=[{test:cond[1],action:body(cond[2])}];let fallback:Action|undefined;while(/^else\s+/i.test(statements[i+1]??'')){const next=statements[++i].replace(/^else\s+/i,'');const nested=/^if\s+(.+?)\s+then\s+(.+)$/i.exec(next);if(nested)branches.push({test:nested[1],action:body(nested[2])});else{fallback=body(next);break}}actions.push(row=>{for(const b of branches)if(truth(expression(b.test,row)))return b.action(row);return fallback?fallback(row):true});continue}
 const filter=/^if\s+(.+)$/i.exec(s);if(filter){actions.push(row=>truth(expression(filter[1],row)));continue}actions.push(compile(s));}
 for(const c of [...(keep??[]),...drop])if(!columns.includes(c))throw Error('Unknown KEEP/DROP variable: '+c);rows=rows.map(row=>({...blank(),...row})).filter(row=>actions.every(action=>action(row)));columns=columns.filter(c=>(!keep||keep.includes(c))&&!drop.has(c));rows=rows.map(row=>Object.fromEntries(columns.map(c=>[c,row[c]??null])));declared=metadata({name:step.name,columns,rows},declared).variables;attributes(declared,attrs);for(const row of rows)for(const v of declared)if(v.type==="Character"&&typeof row[v.name]==="string")row[v.name]=(row[v.name] as string).slice(0,v.length);
 }
 const d:Dataset={name:step.name,columns,rows};d.metadata=metadata(d,declared);work.set(d.name,d);r.logs.push(`NOTE: WORK.${d.name.toUpperCase()} has ${rows.length} observations and ${columns.length} variables.`)
}
