export type Value = number | string | null
export type Row = Record<string, Value>
export interface VariableMetadata { name:string; type:"Numeric"|"Character"; length:number; format?:string; informat?:string; label?:string }
export interface DatasetMetadata { library:string; created:string; modified:string; sortedBy:string[]; variables:VariableMetadata[] }
export interface Dataset { metadata?:DatasetMetadata; name: string; columns: string[]; rows: Row[] }
export interface Table { title: string; columns: string[]; rows: Value[][] }
export interface Chart { title: string; type: 'bar' | 'scatter' | 'regression'; x: string; y: string; points: { x: number | string; y: number; fit?: number }[] }
export interface Result { datasets: Dataset[]; tables: Table[]; charts: Chart[]; logs: string[]; success: boolean }
export interface SASLab { id: string; title: string; description: string; initialCode: string; codeExplanations?: {code:string; explanation:string}[]; interpretation?: string[]; exercises?: {title:string; instruction:string; hint?:string; expectedResult?:string}[] }
