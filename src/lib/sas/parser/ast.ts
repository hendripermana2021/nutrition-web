export type Step = {kind:'data'; name:string; columns:{name:string; character:boolean}[]; lines:string[]; attributes?:string[]; statements?:string[]} | {kind:'proc'; name:string; dataset:string; options?:string; statements:string[]} | {kind:'import'; header:string; statements:string[]}
 | {kind:'compare'; header:string; statements:string[]}
