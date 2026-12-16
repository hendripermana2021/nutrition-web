import type {Value} from '../types'
export const special=(v:Value)=>typeof v==='string' && /^\.[A-Z_]$/.test(v)
export const isMissing=(v:Value)=>v===null||special(v)||(typeof v==='string'&&!v.trim())
export function missingOrder(a:Value,b:Value){const rank=(v:Value)=>v==='._'?-1:v===null||v===''?0:special(v)?String(v).charCodeAt(1)-64:0;return rank(a)-rank(b)}
