import type { CoreLesson, StudyLesson } from './lessons/lessonTypes'
import { lessons as nutritionLessons } from './lessons/nutrition'
import { lessons as epidemiologyLessons } from './lessons/epidemiology'
import { lessons as researchMethodologyLessons } from './lessons/research-methodology'
import { lessons as biostatisticsLessons } from './lessons/biostatistics'
import { sasLessons } from './lessons/sas'
import { analysisLabLessons } from './lessons/analysis-lab'
import { scientificResearchLessons } from './lessons/scientific-research'
import { thesisLessons } from './lessons/thesis'

export type SearchModule = {
  id: string
  title: string
  description: string
  topics: string[]
}

export type SearchSegment = {
  moduleId: string
  topic: string
  displayTitle: string
  sectionTitle?: string
  text: string
  kind: 'title' | 'content'
}

export type LearningSearchResult = {
  key: string
  moduleId: string
  moduleTitle: string
  topic: string
  title: string
  sectionTitle?: string
  snippet: string
  targetText: string
  kind: 'module' | 'topic' | 'content'
  score: number
}

const lessonGroups: { moduleId: string; lessons: CoreLesson[] }[] = [
  { moduleId: 'nutrition', lessons: nutritionLessons },
  { moduleId: 'epidemiology', lessons: epidemiologyLessons },
  { moduleId: 'research-methodology', lessons: researchMethodologyLessons },
  { moduleId: 'biostatistics', lessons: biostatisticsLessons },
  { moduleId: 'sas', lessons: sasLessons },
  { moduleId: 'analysis-lab', lessons: analysisLabLessons },
  { moduleId: 'scientific-research', lessons: scientificResearchLessons },
  { moduleId: 'thesis', lessons: thesisLessons },
]

function normalizeText(text: string) {
  return text.replace(/\s+/g, ' ').trim().toLocaleLowerCase('id-ID')
}

function isStudyLesson(lesson: CoreLesson): lesson is StudyLesson {
  return 'map' in lesson && 'quiz' in lesson
}

function createLessonSegments(moduleId: string, lesson: CoreLesson): SearchSegment[] {
  const displayTitle = lesson.title ?? lesson.topic
  const segments: SearchSegment[] = []

  function add(text: string | undefined, sectionTitle?: string, kind: SearchSegment['kind'] = 'content') {
    if (!text?.trim()) return
    segments.push({ moduleId, topic: lesson.topic, displayTitle, sectionTitle, text, kind })
  }

  add(lesson.topic, undefined, 'title')
  add(lesson.title, undefined, 'title')
  add(lesson.englishTitle, undefined, 'title')
  add(lesson.introduction, 'Pengantar')
  lesson.objectives.forEach((objective) => add(objective, 'Tujuan pembelajaran'))
  add(lesson.analogy, 'Analogi sederhana')

  lesson.sections.forEach((section) => {
    add(section.title, section.title)
    section.paragraphs.forEach((paragraph) => add(paragraph, section.title))
    section.points?.forEach((point) => add(point, section.title))
    add(section.image?.alt, section.title)
    add(section.image?.caption, section.title)
  })

  add(lesson.example, 'Contoh')
  lesson.takeaways.forEach((takeaway) => add(takeaway, 'Poin-poin utama'))
  lesson.references?.forEach((reference) => add(reference.title, 'Bacaan lebih lanjut'))
  lesson.sasLabs?.forEach((lab) => {
    add(lab.title, 'Praktikum SAS')
    add(lab.description, lab.title)
    lab.codeExplanations?.forEach((item) => add(item.explanation, lab.title))
    lab.interpretation?.forEach((item) => add(item, lab.title))
    lab.exercises?.forEach((exercise) => {
      add(exercise.title, lab.title)
      add(exercise.instruction, exercise.title)
      add(exercise.hint, exercise.title)
      add(exercise.expectedResult, exercise.title)
    })
  })

  if (isStudyLesson(lesson)) {
    lesson.map.forEach((step) => add(step, 'Peta materi'))
    if (typeof lesson.formula === 'string') add(lesson.formula, 'Rumus ringkas')
    add(lesson.quiz.question, 'Uji pemahaman')
    lesson.quiz.options.forEach((option) => add(option, 'Uji pemahaman'))
    add(lesson.quiz.explanation, 'Uji pemahaman')
    lesson.glossary.forEach((item) => {
      add(item.term, 'Glosarium')
      add(item.definition, item.term)
    })
  }

  return segments
}

const lessonSearchSegments = lessonGroups.flatMap(({ moduleId, lessons }) =>
  lessons.flatMap((lesson) => createLessonSegments(moduleId, lesson)),
)

function matchScore(text: string, query: string, terms: string[]) {
  const normalized = normalizeText(text)
  if (normalized.includes(query)) return 100
  if (terms.every((term) => normalized.includes(term))) return 60
  return 0
}

function makeSnippet(text: string, query: string, terms: string[]) {
  const normalized = normalizeText(text)
  const queryIndex = normalized.indexOf(query)
  const firstTermIndex = queryIndex >= 0 ? queryIndex : Math.min(...terms.map((term) => {
    const index = normalized.indexOf(term)
    return index < 0 ? Number.POSITIVE_INFINITY : index
  }))
  const start = Math.max(0, firstTermIndex - 48)
  const end = Math.min(text.length, start + 120)
  return `${start > 0 ? '…' : ''}${text.slice(start, end).trim()}${end < text.length ? '…' : ''}`
}

export function searchLearningContent(
  query: string,
  modules: SearchModule[],
  visibleSegments: SearchSegment[],
): LearningSearchResult[] {
  const normalizedQuery = normalizeText(query)
  const terms = normalizedQuery.split(/\s+/).filter(Boolean)
  if (normalizedQuery.length < 2 || terms.length === 0) return []

  const results: LearningSearchResult[] = []
  const indexedSegments = [...lessonSearchSegments, ...visibleSegments]

  modules.forEach((module) => {
    const moduleText = matchScore(module.title, normalizedQuery, terms)
      ? module.title
      : matchScore(module.description, normalizedQuery, terms)
        ? module.description
        : ''

    if (moduleText) {
      const score = matchScore(moduleText, normalizedQuery, terms)
      results.push({
        key: `module:${module.id}`,
        moduleId: module.id,
        moduleTitle: module.title,
        topic: module.topics[0],
        title: module.title,
        snippet: makeSnippet(moduleText, normalizedQuery, terms),
        targetText: module.title,
        kind: 'module',
        score: score + 300,
      })
    }

    module.topics.forEach((topic) => {
      const candidates: { segment: SearchSegment; score: number; kind: 'topic' | 'content' }[] = []
      const topicScore = matchScore(topic, normalizedQuery, terms)
      if (topicScore) {
        candidates.push({
          segment: {
            moduleId: module.id,
            topic,
            displayTitle: topic,
            text: topic,
            kind: 'title',
          },
          score: topicScore + 200,
          kind: 'topic',
        })
      }

      indexedSegments
        .filter((segment) => segment.moduleId === module.id && segment.topic === topic)
        .forEach((segment) => {
          const score = matchScore(segment.text, normalizedQuery, terms)
          if (!score) return
          candidates.push({
            segment,
            score: score + (segment.kind === 'title' ? 200 : 250),
            kind: segment.kind === 'title' ? 'topic' : 'content',
          })
        })

      candidates.sort((left, right) =>
        right.score - left.score || left.segment.text.length - right.segment.text.length,
      )
      const best = candidates[0]
      if (!best) return

      results.push({
        key: `${best.kind}:${module.id}:${topic}`,
        moduleId: module.id,
        moduleTitle: module.title,
        topic,
        title: best.segment.displayTitle,
        sectionTitle: best.segment.sectionTitle,
        snippet: makeSnippet(best.segment.text, normalizedQuery, terms),
        targetText: best.segment.text,
        kind: best.kind,
        score: best.score,
      })
    })
  })

  return results
    .sort((left, right) =>
      right.score - left.score
      || left.moduleTitle.localeCompare(right.moduleTitle, 'id')
      || left.title.localeCompare(right.title, 'id'),
    )
    .slice(0, 8)
}
