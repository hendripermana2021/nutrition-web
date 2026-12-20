import type { StudyLesson } from './lessonTypes'

type StudyLessonContent = {
  topic: string
  englishTitle: string
  introduction: string
  objectives: string[]
  analogy: string
  map: string[]
  formula?: string
  sections: any[]
  example: string
  quiz: {
    question: string
    options: string[]
    answer: string
    explanation: string
  }
  glossary: [string, string][]
  takeaways: string[]
}

export function createStudyLesson(content: StudyLessonContent): StudyLesson {
  return {
    ...content,
    sections: content.sections.map(([title, first, second]) => ({
      title,
      paragraphs: [first, second],
    })),
    glossary: content.glossary.map(([term, definition]) => ({ term, definition })),
  }
}
