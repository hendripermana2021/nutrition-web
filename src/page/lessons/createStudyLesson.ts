import type { StudyLesson } from './lessonTypes'

type StudyLessonContent = {
  topic: string
  englishTitle: string
  introduction: string
  objectives: [string, string, string]
  analogy: string
  map: [string, string, string, string]
  formula?: string
  sections: [[string, string, string], [string, string, string], [string, string, string]]
  example: string
  quiz: {
    question: string
    options: [string, string, string]
    answer: string
    explanation: string
  }
  glossary: [[string, string], [string, string]]
  takeaways: [string, string, string]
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
