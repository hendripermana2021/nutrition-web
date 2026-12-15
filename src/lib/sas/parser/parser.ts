import type {Step} from './ast'
import {tokenize} from './tokenizer'
export function parse(code:string): Step[] {
 const source=tokenize(code); const steps:Step[]=[]; let rest=source;
 while(rest){
  const d=/^data\s+(\w+)\s*;\s*input\s+([^;]+);\s*datalines\s*;\s*\r?\n([\s\S]*?)^\s*;\s*run\s*;/im.exec(rest);
  if(d && d.index===0){ const columns=d[2].trim().match(/\w+\s*\$?/g)?.map(v=>({name:v.replace(/\$/,'').trim().toLowerCase(),character:v.includes('$')}))??[]; if(!columns.length || new Set(columns.map(c=>c.name)).size!==columns.length || !/^\s*(?:[a-z_]\w*\s*\$?\s*)+$/i.test(d[2]))throw Error('Invalid INPUT'); steps.push({kind:'data',name:d[1].toLowerCase(),columns,lines:d[3].trim().split(/\r?\n/).filter(l=>l.trim())}); rest=rest.slice(d[0].length).trim();continue; }
  const p=/^proc\s+(\w+)\s+data\s*=\s*(?:work\.)?(\w+)\s*;([\s\S]*?)\brun\s*;\s*(?:quit\s*;)?/i.exec(rest);
  if(p){steps.push({kind:'proc',name:p[1].toUpperCase(),dataset:p[2].toLowerCase(),statements:p[3].split(';').map(s=>s.trim().toLowerCase()).filter(Boolean)});rest=rest.slice(p[0].length).trim();continue;}
  throw Error('Unsupported syntax near: '+rest.slice(0,80));
 } return steps;
}
