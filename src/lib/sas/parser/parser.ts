import type {Step} from './ast'
import {tokenize} from './tokenizer'
export function parse(code:string): Step[] {
 const source=tokenize(code); const steps:Step[]=[]; let rest=source;
 while(rest){
  const cmp=/^proc\s+compare\s+([^;]+);([\s\S]*?)\brun\s*;/i.exec(rest);
  if(cmp){steps.push({kind:'compare',header:cmp[1],statements:cmp[2].split(';').map(s=>s.trim()).filter(Boolean)});rest=rest.slice(cmp[0].length).trim();continue;}
  const imp=/^proc\s+import\s+((?:"[^"]*"|'[^']*'|[^;"'])+);((?:"[^"]*"|'[^']*'|[^"'])*?)\brun\s*;/i.exec(rest);
  if(imp){steps.push({kind:'import',header:imp[1],statements:imp[2].split(/;(?=(?:[^"']|"[^"]*"|'[^']*')*$)/).map(s=>s.trim()).filter(Boolean)});rest=rest.slice(imp[0].length).trim();continue;}

  const d=/^data\s+(\w+)\s*;\s*((?:(?:length|format|informat|label)\s+[^;]+;\s*)*)input\s+([^;]+);\s*((?:(?:length|format|informat|label)\s+[^;]+;\s*)*)datalines\s*;\s*\r?\n([\s\S]*?)^\s*;\s*run\s*;/im.exec(rest);
  if(d && d.index===0){ const columns=d[3].trim().match(/\w+\s*\$?/g)?.map(v=>({name:v.replace(/\$/,'').trim().toLowerCase(),character:v.includes('$')}))??[]; if(!columns.length || new Set(columns.map(c=>c.name)).size!==columns.length || !/^\s*(?:[a-z_]\w*\s*\$?\s*)+$/i.test(d[3]))throw Error('Invalid INPUT'); steps.push({kind:'data',name:d[1].toLowerCase(),columns,attributes:(d[2]+d[4]).split(";").map(s=>s.trim()).filter(Boolean),lines:d[5].trim().split(/\r?\n/).filter(l=>l.trim())}); rest=rest.slice(d[0].length).trim();continue; }
  const transform=/^data\s+(?:work\.)?(\w+)\s*;([\s\S]*?)\brun\s*;/i.exec(rest);
  if(transform){steps.push({kind:'data',name:transform[1].toLowerCase(),columns:[],lines:[],statements:transform[2].split(/;(?=(?:[^"']|"[^"]*"|'[^']*')*$)/).map(s=>s.trim()).filter(Boolean)});rest=rest.slice(transform[0].length).trim();continue;}
  const p=/^proc\s+(\w+)\s+data\s*=\s*(?:work\.)?(\w+)\s*([^;]*);([\s\S]*?)\brun\s*;\s*(?:quit\s*;)?/i.exec(rest);
  if(p){steps.push({kind:'proc',name:p[1].toUpperCase(),dataset:p[2].toLowerCase(),options:p[3].trim().toLowerCase(),statements:p[4].split(';').map(s=>p[1].toUpperCase()==='LOGISTIC'?s.trim():s.trim().toLowerCase()).filter(Boolean)});rest=rest.slice(p[0].length).trim();continue;}
  throw Error('Unsupported syntax near: '+rest.slice(0,80));
 } return steps;
}
