
export type Value = number | string | null

export type Row = Record<string, Value>

// ==============================
// Dataset Metadata
// ==============================

export interface VariableMetadata {
  name: string
  type: 'Numeric' | 'Character'
  length: number
  format?: string
  informat?: string
  label?: string
}

export interface DatasetMetadata {
  library: string
  created: string
  modified: string
  sortedBy: string[]
  variables: VariableMetadata[]
}

// ==============================
// Dataset
// ==============================

export interface Dataset {
  metadata?: DatasetMetadata
  name: string
  columns: string[]
  rows: Row[]
}

// ==============================
// Result Table
// ==============================

export interface Table {
  title: string
  columns: string[]
  rows: Value[][]
}

// ==============================
// Histogram
// ==============================

export interface HistogramBin {
  lower: number
  upper: number
  count: number
  value: number
}

// ==============================
// Boxplot
// ==============================

export interface BoxSummary {
  category: string
  n: number
  min: number
  q1: number
  median: number
  q3: number
  max: number
  mean: number
  outliers: number[]
}

// ==============================
// Chart
// ==============================

export interface Chart {
  title: string

  type:
    | 'bar'
    | 'scatter'
    | 'regression'
    | 'histogram'
    | 'density'
    | 'boxplot'

  x: string
  y: string

  points: {
    x: number | string
    y: number
    fit?: number
  }[]

  bins?: HistogramBin[]

  density?: {
    x: number
    y: number
  }[]

  boxes?: BoxSummary[]
}

// ==============================
// Execution Result
// ==============================

export interface Result {
  datasets: Dataset[]
  tables: Table[]
  charts: Chart[]
  logs: string[]
  success: boolean
}

// ==============================
// SAS Lab Configuration
// ==============================

export interface SASLab {
  id: string
  title: string
  description: string
  initialCode: string

  codeExplanations?: {
    code: string
    explanation: string
  }[]

  interpretation?: string[]

  exercises?: {
    title: string
    instruction: string
    hint?: string
    expectedResult?: string
  }[]
}
