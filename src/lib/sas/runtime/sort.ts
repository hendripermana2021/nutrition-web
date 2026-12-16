import {compare} from '../runtime/expression'
import type {Context} from '../runtime/context'
export function execute({d,statement,check}:Context){const key=statement(/^by\s+(\w+)$/)[1];check([key]);d.rows.sort((a,b)=>{const x=a[key],y=b[key];return compare(x,y)});if(d.metadata){d.metadata.sortedBy=[key];d.metadata.modified=new Date().toISOString()}}
