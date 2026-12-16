import type {Result,Row,Dataset} from '../types'
import type {Workspace} from '../runtime/workspace'
import type {FileSystem} from '../runtime/fileSystem'
import {metadata} from '../runtime/metadata'
import {delimited} from '../importers/delimited'
import {infer,convert,headerNames} from '../importers/typeInference'
export function importData(header:string, statements:string[], work:Workspace, files:FileSystem, result:Result){
 const opts:Record<string,string>=Object.create(null);let rest=header.trim();
 while(rest){const m=/^(datafile|out|dbms)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s]+))|^(replace)\b/i.exec(rest);if(!m)throw Error('Unsupported IMPORT option: '+rest);const key=(m[1]||m[5]).toLowerCase();if(key in opts)throw Error('Duplicate option: '+key);opts[key]=m[2]??m[3]??m[4]??'yes';rest=rest.slice(m[0].length).trim();}
 const out=/^(?:work\.)?([a-z_]\w{0,31})$/i.exec(opts.out??'');if(!out||!opts.datafile||!opts.dbms)throw Error('IMPORT requires DATAFILE, OUT and DBMS');const name=out[1].toLowerCase();if(work.has(name)&&!opts.replace)throw Error('Dataset exists; specify REPLACE');
 for(const s of statements){const m=/^(getnames|guessingrows|delimiter|sheet|range|datarow)\s*=\s*(.+)$/i.exec(s);if(!m)throw Error('Unsupported IMPORT statement: '+s);const k=m[1].toLowerCase();if(k in opts)throw Error('Duplicate option: '+k);const v=m[2].trim();opts[k]=/^(['"]).*\1$/s.test(v)?v.slice(1,-1):v;}
 const dbms=opts.dbms.toLowerCase(), excel=dbms==='xlsx';if(!['csv','dlm','tab','xlsx'].includes(dbms))throw Error('Unsupported DBMS: '+dbms);
 const getnames=(opts.getnames??'yes').toLowerCase();if(!['yes','no'].includes(getnames))throw Error('GETNAMES must be YES or NO');
 const file=files.get(opts.datafile);let matrix:string[][];
 if(excel){if(!file.sheets)throw Error('Not an Excel workbook');const sheet=opts.sheet??Object.keys(file.sheets)[0];if(!sheet||!Object.prototype.hasOwnProperty.call(file.sheets,sheet))throw Error('Sheet not found: '+sheet);matrix=file.sheets[sheet];if(opts.range){const m=/^([A-Z]+)(\d+):([A-Z]+)(\d+)$/i.exec(opts.range);if(!m)throw Error('RANGE must be A1:D10');const col=(s:string)=>[...s.toUpperCase()].reduce((n,c)=>n*26+c.charCodeAt(0)-64,0);const a=col(m[1]),b=col(m[3]),r1=Number(m[2]),r2=Number(m[4]);if(a>b||r1<1||r1>r2||b>16384||r2>1048576)throw Error('Invalid RANGE');matrix=matrix.slice(r1-1,r2).map(r=>r.slice(a-1,b));}}
 else {if(file.text===undefined)throw Error('Not a text file');if(opts.sheet||opts.range)throw Error('SHEET/RANGE require XLSX');const sep=opts.delimiter??(dbms==='csv'?',':'\t');matrix=delimited(file.text,/^["']09["']x$/i.test(sep)?'\t':sep);}
 if(!matrix.length)throw Error('Empty source');const width=matrix[0].length;if(!width||width>1000||matrix.length*width>500000)throw Error('Import exceeds simulator limits');
 const start=opts.datarow===undefined?(getnames==='yes'?2:1):Number(opts.datarow);if(!Number.isInteger(start)||start<1||(getnames==='yes'&&start<2))throw Error('Invalid DATAROW');
 const columns=headerNames(getnames==='yes'?matrix[0]:Array.from({length:width},(_,i)=>`var${i+1}`));const records=matrix.slice(start-1);if(records.some(r=>r.length>width))throw Error('Inconsistent column count');
 const guess=(opts.guessingrows??'20').toLowerCase();const count=guess==='max'?records.length:Number(guess);if(guess!=='max'&&(!Number.isInteger(count)||count<1))throw Error('Invalid GUESSINGROWS');const sample=records.slice(0,count);
 const vars=columns.map((c,i)=>infer(c,sample.map(r=>r[i]??'')));let invalid=0,truncated=0;
 const rows:Row[]=records.map(r=>Object.fromEntries(vars.map((v,i)=>{const raw=r[i]??'';const val=convert(raw,v);if(v.type==='Numeric'&&val===null&&raw.trim()&&raw.trim()!=='.')invalid++;if(v.type==='Character'&&raw.length>v.length)truncated++;return [v.name,val];})));
 const d:Dataset={name,columns,rows};d.metadata=metadata(d,vars);work.set(name,d);if(invalid)result.logs.push(`WARNING: ${invalid} invalid numeric fields converted to missing.`);if(truncated)result.logs.push(`WARNING: ${truncated} character fields truncated.`);result.logs.push(`NOTE: WORK.${name.toUpperCase()} imported ${rows.length} observations and ${width} variables (simulation).`);
}
