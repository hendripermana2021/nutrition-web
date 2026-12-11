import StudyTopicLesson from './StudyTopicLesson'
import { thesisLessons } from './lessons/thesis'

export default function ThesisTopicLesson({ topic }: { topic: string }) {
  const lesson = thesisLessons.find((item) => item.topic === topic)

  if (!lesson) {
    return <p role="alert">Materi untuk topik “{topic}” belum tersedia.</p>
  }

  return <StudyTopicLesson lesson={lesson} subject="Studio Riset Tesis" tone="amber" />
}
