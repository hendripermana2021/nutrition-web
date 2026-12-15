import {execute} from './engine'
self.onmessage=(event:MessageEvent<string>)=>self.postMessage(execute(event.data))
