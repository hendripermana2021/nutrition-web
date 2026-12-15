import type {Context} from '../runtime/context'
export function execute({d,statement,check}:Context){const key=statement(/^by\s+(\w+)$/)[1];check([key]);d.rows.sort((a,b)=>{const x=a[key],y=b[key];return x===y?0:x===null?-1:y===null?1:typeof x==='number'&&typeof y==='number'?x-y:String(x).localeCompare(String(y))})}
