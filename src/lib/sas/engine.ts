import {parse} from './parser/parser'
import {validate} from './parser/validator'
import {Workspace} from './runtime/workspace'
import {dataStep} from './runtime/dataStep'
import {procStep} from './runtime/procStep'
import type {Result} from './types'
export function execute(code:string):Result{const r:Result={datasets:[],tables:[],charts:[],logs:[],success:false};const work=new Workspace();try{const steps=parse(code);validate(steps);for(const step of steps){if(step.kind==='data')dataStep(step,work,r);else procStep(step,work,r)}r.success=true}catch(e){r.logs.push('ERROR: '+(e instanceof Error?e.message:String(e)))}r.datasets=[...work.values()];return r}
