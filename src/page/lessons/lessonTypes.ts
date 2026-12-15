
export type LessonImage = {
  src: string
  alt: string
  caption?: string
  position?: 'top' | 'middle' | 'bottom'
}

export type LessonSection = {
  title: string
  paragraphs: string[]
  points?: string[]
  image?: LessonImage
}

export interface sasLabs {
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

  // Optional learning enhancements
  coverImage?: LessonImage
  references?: {
    title: string
    author?: string
    year?: number
    url?: string
  }[]
  difficulty?: 'beginner' | 'intermediate' | 'advanced'
  estimatedDuration?: number

  sasLabs?: sasLabs[]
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
  formula?: any
  quiz: KnowledgeCheck
  glossary: GlossaryTerm[]
}
