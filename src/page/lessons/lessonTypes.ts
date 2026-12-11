export type LessonSection = {
  title: string
  paragraphs: string[]
  points?: string[]
}

export type CoreLesson = {
  topic: string
  title?: string
  englishTitle: string
  introduction: string
  objectives: string[]
  analogy: string
  sections: LessonSection[]
  example: string
  takeaways: string[]
}

export type KnowledgeCheck = {
  question: string
  options: string[]
  answer: string
  explanation: string
}

export type GlossaryTerm = {
  term: string
  definition: string
}

export type StudyLesson = CoreLesson & {
  map: string[]
  formula?: string
  quiz: KnowledgeCheck
  glossary: GlossaryTerm[]
}
