import type {Result,Value,Row} from '../types'
import type {Workspace} from '../runtime/workspace'
export function compareData(header:string,statements:string[],work:Workspace,r:Result){
 const m=/^base\s*=\s*(?:work\.)?(\w+)\s+compare\s*=\s*(?:work\.)?(\w+)$/i.exec(header.trim());if(!m)throw Error('Expected BASE= and COMPARE=');const a=work.get(m[1].toLowerCase()),b=work.get(m[2].toLowerCase());if(!a||!b)throw Error('COMPARE dataset not found');
 let keys:string[]=[];for(const s of statements){const id=/^id\s+([\w\s]+)$/i.exec(s);if(!id||keys.length)throw Error('Unsupported COMPARE statement');keys=id[1].toLowerCase().trim().split(/\s+/)}
 for(const k of keys)if(!a.columns.includes(k)||!b.columns.includes(k))throw Error('Unknown ID: '+k);
 const index=(rows:Row[])=>{const map=new Map<string,Row>();rows.forEach((row,i)=>{const key=keys.length?JSON.stringify(keys.map(k=>row[k])):String(i+1);if(map.has(key))throw Error('Duplicate COMPARE ID: '+key);map.set(key,row)});return map};const x=index(a.rows),y=index(b.rows);const cols=[...new Set([...a.columns,...b.columns])];const diffs:Value[][]=[];let changed=0,onlyA=0,onlyB=0;
 for(const k of new Set([...x.keys(),...y.keys()])){const u=x.get(k),v=y.get(k);if(!u||!v){if(u)onlyA++;else onlyB++;diffs.push([k,'(row)',null,null,u?'Base only':'Compare only']);continue}let diff=false;for(const c of cols){if(!a.columns.includes(c)||!b.columns.includes(c)||u[c]!==v[c]){diff=true;diffs.push([k,c,u[c]??null,v[c]??null,'Different'])}}if(diff)changed++}
 r.tables.push({title:'PROC COMPARE summary',columns:['Base rows','Compare rows','Changed matched rows','Base only','Compare only'],rows:[[a.rows.length,b.rows.length,changed,onlyA,onlyB]]},{title:'Value differences',columns:['ID / Observation','Variable','Base','Compare','Status'],rows:diffs});r.logs.push('NOTE: PROC COMPARE completed (exact value comparison).')
}
