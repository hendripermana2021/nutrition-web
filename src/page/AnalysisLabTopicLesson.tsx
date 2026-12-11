import StudyTopicLesson from './StudyTopicLesson'
import { analysisLabLessons } from './lessons/analysis-lab'

export default function AnalysisLabTopicLesson({ topic }: { topic: string }) {
  const lesson = analysisLabLessons.find((item) => item.topic === topic)

  if (!lesson) {
    return <p role="alert">Materi untuk topik “{topic}” belum tersedia.</p>
  }

  return <StudyTopicLesson lesson={lesson} subject="Laboratorium Analisis Statistik" tone="teal" />
}
