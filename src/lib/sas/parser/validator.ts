import type {Step} from './ast'
export function validate(steps:Step[]){if(!steps.length)throw Error('Empty program');}
