import StudyTopicLesson from './StudyTopicLesson'
import { scientificResearchLessons } from './lessons/scientific-research'

export default function ScientificResearchTopicLesson({ topic }: { topic: string }) {
  const lesson = scientificResearchLessons.find((item) => item.topic === topic)

  if (!lesson) {
    return <p role="alert">Materi untuk topik “{topic}” belum tersedia.</p>
  }

  return <StudyTopicLesson lesson={lesson} subject="Penelitian Ilmiah" tone="rose" />
}
