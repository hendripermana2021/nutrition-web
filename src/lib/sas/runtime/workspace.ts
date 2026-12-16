import type {Dataset} from '../types'
import {metadata} from './metadata'
export class Workspace extends Map<string,Dataset>{set(key:string,d:Dataset):this{d.metadata??=metadata(d);return super.set(key,d)}}
