import type {Context} from '../runtime/context'
export function execute({d,step,table}:Context){if(step.statements.length)throw Error('Unsupported CONTENTS statement');table('Dataset Contents',['Name','Observations','Variables'],[[d.name,d.rows.length,d.columns.length]]);table('Variables',['Name'],d.columns.map(c=>[c]))}
