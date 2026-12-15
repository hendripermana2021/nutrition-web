export type Step = { kind:'data'; name:string; columns:{name:string; character:boolean}[]; lines:string[] } | {kind:'proc'; name:string; dataset:string; statements:string[]}
