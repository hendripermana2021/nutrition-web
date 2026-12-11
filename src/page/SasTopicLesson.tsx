import StudyTopicLesson from './StudyTopicLesson'
import { sasLessons } from './lessons/sas'

export default function SasTopicLesson({ topic }: { topic: string }) {
  const lesson = sasLessons.find((item) => item.topic === topic)

  if (!lesson) {
    return <p role="alert">Materi untuk topik “{topic}” belum tersedia.</p>
  }

  return <StudyTopicLesson lesson={lesson} subject="Pemrograman SAS" tone="yellow" />
}
