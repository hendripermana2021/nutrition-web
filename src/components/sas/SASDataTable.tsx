import type {Dataset} from '../../lib/sas/types'
import SASResultTable from './SASResultTable'
export default function SASDataTable({d}:{d:Dataset}){return <div><h4>WORK.{d.name}</h4><SASResultTable columns={d.columns} rows={d.rows.map(row=>d.columns.map(c=>row[c]))}/></div>}
