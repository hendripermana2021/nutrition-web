import { lazy } from 'react'

/**
 * Registry visualisasi untuk StudyTopicLesson.
 * Simpan file ini di sebelah StudyTopicLesson.tsx.
 * Komponen visualisasi berada di src/components/statistics/.
 * Import statis berbentuk fungsi memungkinkan Vite membuat chunk terpisah.
 * Lazy dipanggil di scope modul agar identitas komponen tetap stabil.
 */
export const lessonVisualizations = {
  'analisis-bivariat': lazy(() => import('@/page/lessons/analysis-lab/lab-matery/BivariateAnalysisVisualization')),
  'analisis-data-hilang': lazy(() => import('@/page/lessons/analysis-lab/lab-matery/MissingDataAnalysisVisualization')),
  'analisis-deskriptif': lazy(() => import('@/page/lessons/analysis-lab/lab-matery/DescriptiveAnalysisVisualization')),
  'analisis-multivariabel': lazy(() => import('@/page/lessons/analysis-lab/lab-matery/MultivariableAnalysisVisualization')),
  'diagnostik-regresi': lazy(() => import('@/page/lessons/analysis-lab/lab-matery/RegressionDiagnosticsVisualization')),
  'eksplorasi-dataset': lazy(() => import('@/page/lessons/analysis-lab/lab-matery/DatasetExplorationVisualization')),
  'interpretasi-statistik': lazy(() => import('@/page/lessons/analysis-lab/lab-matery/StatisticalInterpretationVisualization')),
  'pembersihan-data': lazy(() => import('@/page/lessons/analysis-lab/lab-matery/DataCleaningVisualization')),
  'tabel-dan-visualisasi': lazy(() => import('@/page/lessons/analysis-lab/lab-matery/TablesAndFiguresVisualization')),
} as const

export type VisualizationKey = keyof typeof lessonVisualizations

const englishAliases: Record<string, VisualizationKey> = {
  'bivariate-analysis': 'analisis-bivariat',
  'missing-data-analysis': 'analisis-data-hilang',
  'descriptive-analysis': 'analisis-deskriptif',
  'multivariable-analysis': 'analisis-multivariabel',
  'regression-diagnostics': 'diagnostik-regresi',
  'dataset-exploration': 'eksplorasi-dataset',
  'statistical-interpretation': 'interpretasi-statistik',
  'data-cleaning': 'pembersihan-data',
  'tables-and-figures': 'tabel-dan-visualisasi',
  'tables-and-visualizations': 'tabel-dan-visualisasi',
}

export function normalizeLessonKey(value: string): string {
  return value
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/&/g, ' dan ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

function isVisualizationKey(key: string): key is VisualizationKey {
  return Object.prototype.hasOwnProperty.call(lessonVisualizations, key)
}
function resolveName(name?: string): VisualizationKey | undefined {
  if (!name) return undefined
  const key = normalizeLessonKey(name)
  if (isVisualizationKey(key)) return key
  return Object.prototype.hasOwnProperty.call(englishAliases, key)
    ? englishAliases[key]
    : undefined
}

/** Optional override: null explicitly disables visualization.
 * No new field on StudyLesson is required.
 */
export function resolveLessonVisualization(
  lesson: { topic: string; title?: string | null; englishTitle?: string | null },
  override?: VisualizationKey | null,
) {
  if (override === null) return undefined
  const key = override
    ?? resolveName(lesson.topic)
    ?? resolveName(lesson.englishTitle ?? undefined)
    ?? resolveName(lesson.title ?? undefined)
  return key ? { key, Component: lessonVisualizations[key] } : undefined
}
