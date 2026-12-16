import {display} from '../runtime/metadata'
import {type Context} from '../runtime/context'
export function execute(c:Context){const {d,check,statement,table,step}=c;const cols=step.statements.length?statement(/^var\s+([\w ]+)$/)[1].split(/\s+/):d.columns;check(cols);table('The PRINT Procedure',['Obs',...cols],d.rows.map((row,i)=>[i+1,...cols.map(c=>display(row[c],d.metadata?.variables.find(v=>v.name===c)))]));}
