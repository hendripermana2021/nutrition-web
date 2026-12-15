export const tokenize = (code:string) => code.replace(/\/\*[\s\S]*?\*\//g,'').trim()
