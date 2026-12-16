import {execute} from './engine'
import type {RunRequest} from './runtime/fileSystem'
self.onmessage=(event:MessageEvent<string|RunRequest>)=>{const data=event.data;self.postMessage(typeof data==='string'?execute(data):execute(data.code,data.files))}
