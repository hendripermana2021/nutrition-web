import {execute as print} from '../procedures/print'
import {execute as means} from '../procedures/means'
import {execute as freq} from '../procedures/freq'
import {execute as sort} from '../procedures/sort'
import {execute as contents} from '../procedures/contents'
import {execute as sgplot} from '../procedures/sgplot'
import {execute as corr} from '../procedures/corr'
import {execute as reg} from '../procedures/reg'
import {execute as logistic} from '../procedures/logistic'
import {execute as ttest} from '../procedures/ttest'
import {execute as anova} from '../procedures/anova'
import {context,type Context} from './context'
const registry:Record<string,(c:Context)=>void>={PRINT:print,MEANS:means,FREQ:freq,SORT:sort,CONTENTS:contents,SGPLOT:sgplot,CORR:corr,REG:reg,LOGISTIC:logistic,TTEST:ttest,ANOVA:anova}
export function procStep(...args:Parameters<typeof context>){const c=context(...args);const fn=registry[c.step.name];if(!fn)throw Error('Unsupported procedure: '+c.step.name);fn(c);c.r.logs.push('NOTE: PROC '+c.step.name+' completed (simulation).')}
