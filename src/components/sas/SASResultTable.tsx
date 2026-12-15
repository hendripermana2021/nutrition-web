import type {Value} from '../../lib/sas/types'
const format=(v:Value)=>v===null?'—':typeof v==='number'?Number(v.toFixed(4)).toString():v
export const renderTable=(columns:string[],rows:Value[][])=><div className="sas-scroll"><table><thead><tr>{columns.map((c,i)=><th key={i}>{c}</th>)}</tr></thead><tbody>{rows.map((row,i)=><tr key={i}>{row.map((v,j)=><td key={j}>{format(v)}</td>)}</tr>)}</tbody></table></div>
export default function SASResultTable({columns,rows}:{columns:string[],rows:Value[][]}){return renderTable(columns,rows)}
