import { lazy, type ComponentType, type LazyExoticComponent } from 'react'
import type { StudyLesson } from './lessons/lessonTypes'

/** Keep the existing analysis components and their original paths. */
const analysisVisualizations = {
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

/** Names without extension. Optional files do not break the build when absent. */
const researchFileNames = {
  'bahasa-inggris-akademik': ['AcademicEnglishVisuals', 'AcademicEnglishVisualization'],
  'kesenjangan-penelitian': ['ResearchGapVisuals', 'ResearchGapVisualization'],
  'menulis-abstrak': ['AbstractWritingVisuals', 'AbstractWritingVisualization'],
  'menulis-diskusi': ['DiscussionWritingVisuals', 'DiscussionWritingVisualization'],
  'menulis-hasil': ['ResultsWritingVisuals', 'ResultsWritingVisualization'],
  'pencarian-literatur-ilmiah': ['ScientificLiteratureSearchVisuals', 'ScientificLiteratureSearchVisualization'],
  'penelusuran-pubmed': ['PubMedResearchVisuals', 'PubMedResearchVisualization'],
  'struktur-artikel-ilmiah': ['ScientificPaperStructureVisuals', 'ScientificPaperStructureVisualization'],
  'telaah-kritis': ['CriticalAppraisalVisuals', 'CriticalAppraisalVisualization'],
  'tinjauan-pustaka': ['LiteratureReviewVisuals', 'LiteratureReviewVisualization'],
} as const

type ResearchKey = keyof typeof researchFileNames
export type VisualizationKey = keyof typeof analysisVisualizations | ResearchKey
type VisualComponent = LazyExoticComponent<ComponentType>
type VisualModule = { default: ComponentType }

// Vite discovers only files that actually exist. Keep imports lazy.
// The @ alias is assumed to point at src, as in the original registry.
const visualModules = import.meta.glob<VisualModule>([
  '/src/page/lessons/**/*Visuals.tsx',
  '/src/page/lessons/**/*Visualization.tsx',
])

const researchVisualizations: Partial<Record<ResearchKey, VisualComponent>> = {}

for (const key of Object.keys(researchFileNames) as ResearchKey[]) {
  const names: readonly string[] = researchFileNames[key]
  const matches = Object.keys(visualModules).filter(path => {
    const basename = path.slice(path.lastIndexOf('/') + 1).replace(/\.tsx$/, '')
    return names.includes(basename)
  })
  // Prefer the existing project convention if duplicate basenames exist.
  const preferred = matches.find(path =>
    path.startsWith('/src/page/lessons/analysis-lab/lab-matery/'),
  )
  const path = preferred ?? (matches.length === 1 ? matches[0] : undefined)
  const load = path ? visualModules[path] : undefined
  if (load) researchVisualizations[key] = lazy(load)
  else if (matches.length > 1) {
    console.warn('[lessonVisualizations] Duplicate visual files for', key, matches)
  }
}

export const lessonVisualizations = {
  ...analysisVisualizations,
  ...researchVisualizations,
} as const

const aliases: Readonly<Record<string, VisualizationKey>> = {
  'bivariate-analysis': 'analisis-bivariat',
  'missing-data-analysis': 'analisis-data-hilang',
  'descriptive-analysis': 'analisis-deskriptif',
  'multivariable-analysis': 'analisis-multivariabel',
  'regression-diagnostics': 'diagnostik-regresi',
  'dataset-exploration': 'eksplorasi-dataset',
  'statistical-interpretation': 'interpretasi-statistik',
  'data-cleaning': 'pembersihan-data',
  'tables-and-figures': 'tabel-dan-visualisasi',
  'academic-english': 'bahasa-inggris-akademik',
  'research-gap': 'kesenjangan-penelitian',
  'abstract-writing': 'menulis-abstrak',
  'discussion-writing': 'menulis-diskusi',
  'results-writing': 'menulis-hasil',
  'scientific-literature-search': 'pencarian-literatur-ilmiah',
  'pubmed-research': 'penelusuran-pubmed',
  'scientific-paper-structure': 'struktur-artikel-ilmiah',
  'critical-appraisal': 'telaah-kritis',
  'literature-review': 'tinjauan-pustaka',
}

function slug(value?: string | null): string {
  return (value ?? '')
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

function hasOwn(object: object, key: PropertyKey): boolean {
  return Object.prototype.hasOwnProperty.call(object, key)
}

/** Resolve both the Indonesian and English titles, even if a file is absent. */
export function getLessonVisualizationKey(
  lesson: Pick<StudyLesson, 'topic' | 'englishTitle' | 'title'>,
  override?: VisualizationKey | null,
): VisualizationKey | undefined {
  if (override === null) return undefined // explicitly hidden
  if (override !== undefined) return override

  for (const value of [lesson.topic, lesson.englishTitle, lesson.title]) {
    const key = slug(value)
    if (hasOwn(analysisVisualizations, key) || hasOwn(researchFileNames, key)) {
      return key as VisualizationKey
    }
    if (hasOwn(aliases, key)) return aliases[key]
  }
  return undefined
}

export function resolveLessonVisualization(
  lesson: StudyLesson,
  override?: VisualizationKey | null,
) {
  const key = getLessonVisualizationKey(lesson, override)
  if (!key) return null

  const Component = lessonVisualizations[key]
  return Component ? { key, Component } : null
}

/** Useful for showing a precise install hint in the page. */
export function getExpectedVisualizationFiles(key: VisualizationKey): readonly string[] {
  if (hasOwn(researchFileNames, key)) {
    return researchFileNames[key as ResearchKey].map(name => name + '.tsx')
  }
  return []
}
