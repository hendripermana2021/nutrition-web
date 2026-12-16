import {callFunction} from '../functions/registry'
import type {Row,Value} from '../types'
import {isMissing,missingOrder} from './missing'
export {isMissing}
export const truth=(v:Value)=>typeof v==='number'&&v!==0
export function compare(a:Value,b:Value):number {
 if(isMissing(a)&&isMissing(b))return missingOrder(a,b)
 if(isMissing(a))return -1
 if(isMissing(b))return 1
 if(typeof a!==typeof b)throw Error('Cannot compare character and numeric values')
 return a!<b!?-1:a!>b!?1:0
}
const precedence:Record<string,number>={or:1,and:2,'=':3,'^=':3,'~=':3,'<':3,'>':3,'<=':3,'>=':3,'+':4,'-':4,'*':5,'/':5,'**':7}
export function expression(source:string,row:Row):Value {
 const tokens:string[]=[];let rest=source.trim();while(rest){const m=/^(?:\d+(?:\.\d*)?(?:e[+-]?\d+)?|\.\d+(?:e[+-]?\d+)?|"(?:[^"]|"")*"|'(?:[^']|'')*'|(?:best|comma|percent)\d+\.\d*|\.[a-z_](?!\w)|[a-z_]\w*|\*\*|>=|<=|\^=|~=|[,.()+*/=<>-])/i.exec(rest);if(!m)throw Error('Invalid expression near '+rest);tokens.push(m[0]);rest=rest.slice(m[0].length).trimStart()}
 let i=0;const peek=()=>tokens[i]?.toLowerCase();const take=()=>{if(i>=tokens.length)throw Error('Incomplete expression');return tokens[i++]};const expect=(s:string)=>{if(take()!==s)throw Error('Expected '+s)};
 function atom():Value{const t=take(),k=t.toLowerCase();if(t==='('){const v=parse(1);expect(')');return v}if(k==='not')return Number(!truth(parse(3)));if(t==='+'||t==='-'){const v=parse(6);if(isMissing(v))return null;if(typeof v!=='number')throw Error('Numeric operand required');return t==='-'?-v:v}if(t==='.')return null;if(/^\.[a-z_]$/i.test(t))return t.toUpperCase();if(/^\d|^\.\d/.test(t))return Number(t);if(t[0]==='"'||t[0]==="'")return t.slice(1,-1).split(t[0]+t[0]).join(t[0]);if(peek()==='('){take();const args:Value[]=[];if(peek()!==')'){do{if((k==='input'||k==='put')&&args.length===1&&/^(?:best|comma|percent)?\d+\.\d*$/i.test(tokens[i]??''))args.push(take());else args.push(parse(1));if(peek()!==',')break;take()}while(true)}expect(')');return callFunction(k,args)}if(!Object.prototype.hasOwnProperty.call(row,k))throw Error('Unknown variable: '+k);return row[k]}
 function parse(min:number):Value{let a=atom();while((precedence[peek()]??0)>=min){const op=take().toLowerCase(),p=precedence[op],b=parse(p+(op==='**'?0:1));if(op==='and'||op==='or'){a=Number(op==='and'?truth(a)&&truth(b):truth(a)||truth(b));continue}if(p===3){const c=compare(a,b);a=Number(op==='='?c===0:op==='<'?c<0:op==='>'?c>0:op==='<='?c<=0:op==='>='?c>=0:c!==0);continue}if(isMissing(a)||isMissing(b)){a=null;continue}if(typeof a!=='number'||typeof b!=='number')throw Error('Numeric operands required');const v:number=op==='+'?a+b:op==='-'?a-b:op==='*'?a*b:op==='/'?a/b:a**b;a=Number.isFinite(v)?v:null}return a}
 const value=parse(1);if(i!==tokens.length)throw Error('Unexpected token '+tokens[i]);return value
}
