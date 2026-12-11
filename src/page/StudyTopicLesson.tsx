import { useState } from 'react'
import {
  ArrowRight,
  BookOpen,
  Check,
  Clock3,
  Lightbulb,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Target,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import type { StudyLesson } from './lessons/lessonTypes'

type StudyTopicLessonProps = {
  lesson: StudyLesson
  subject: string
  tone: 'amber' | 'teal' | 'rose' | 'yellow'
}

const toneClasses = {
  amber: {
    badge: 'bg-amber-100 text-amber-900',
    light: 'bg-amber-100 text-amber-900',
    border: 'border-amber-100',
    panel: 'bg-amber-50/40',
    icon: 'text-amber-700',
    hover: 'hover:border-amber-200 hover:bg-amber-50 hover:text-amber-900',
    takeaways: 'border-amber-100 bg-amber-50/60',
  },
  teal: {
    badge: 'bg-teal-100 text-teal-900',
    light: 'bg-teal-100 text-teal-900',
    border: 'border-teal-100',
    panel: 'bg-teal-50/40',
    icon: 'text-teal-700',
    hover: 'hover:border-teal-200 hover:bg-teal-50 hover:text-teal-900',
    takeaways: 'border-teal-100 bg-teal-50/60',
  },
  rose: {
    badge: 'bg-rose-100 text-rose-900',
    light: 'bg-rose-100 text-rose-900',
    border: 'border-rose-100',
    panel: 'bg-rose-50/40',
    icon: 'text-rose-700',
    hover: 'hover:border-rose-200 hover:bg-rose-50 hover:text-rose-900',
    takeaways: 'border-rose-100 bg-rose-50/60',
  },
  yellow: {
    badge: 'bg-yellow-100 text-yellow-900',
    light: 'bg-yellow-100 text-yellow-900',
    border: 'border-yellow-100',
    panel: 'bg-yellow-50/40',
    icon: 'text-yellow-700',
    hover: 'hover:border-yellow-200 hover:bg-yellow-50 hover:text-yellow-900',
    takeaways: 'border-yellow-100 bg-yellow-50/60',
  },
}

export default function StudyTopicLesson({ lesson, subject, tone }: StudyTopicLessonProps) {
  const [answerState, setAnswerState] = useState<{ topic: string; answer: string } | null>(null)
  const colors = toneClasses[tone]
  const selectedAnswer = answerState?.topic === lesson.topic ? answerState.answer : null
  const objectivesId = `study-objectives-${lesson.topic.replace(/[^a-z0-9]+/gi, '-')}`
  const quizId = `study-quiz-${lesson.topic.replace(/[^a-z0-9]+/gi, '-')}`

  return (
    <article aria-labelledby={`${objectivesId}-title`} className="text-foreground">
      <header className="border-b pb-6">
        <div className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground">
          <Badge className={`gap-1.5 text-[10px] font-bold tracking-wide ${colors.badge}`} variant="secondary">
            <Sparkles size={13} /> MATERI {subject.toLocaleUpperCase('id-ID')}
          </Badge>
          <span className="inline-flex items-center gap-1"><Clock3 size={14} /> 12–15 menit</span>
          <span className="inline-flex items-center gap-1"><BookOpen size={14} /> Konsep dan praktik</span>
        </div>
        <h2 className="font-heading text-3xl font-normal leading-tight text-emerald-950 sm:text-4xl" id={`${objectivesId}-title`}>
          {lesson.title ?? lesson.topic}
        </h2>
        <p className="mt-2 text-xs font-medium text-muted-foreground">{lesson.englishTitle}</p>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-muted-foreground">{lesson.introduction}</p>
        <nav aria-label="Bagian materi" className="mt-5 flex flex-wrap gap-2">
          <a className={`rounded-full border bg-muted/50 px-3 py-1.5 text-xs text-muted-foreground transition-colors ${colors.hover}`} href={`#${objectivesId}`}>Tujuan pembelajaran</a>
          {lesson.sections.map((section, index) => (
            <a
              className={`rounded-full border bg-muted/50 px-3 py-1.5 text-xs text-muted-foreground transition-colors ${colors.hover}`}
              href={`#${objectivesId}-section-${index}`}
              key={section.title}
            >
              {section.title}
            </a>
          ))}
          <a className={`rounded-full border bg-muted/50 px-3 py-1.5 text-xs text-muted-foreground transition-colors ${colors.hover}`} href={`#${quizId}`}>Uji pemahaman</a>
        </nav>
      </header>

      <div className="mx-auto max-w-4xl pt-2 text-sm leading-7 text-muted-foreground [&_strong]:font-semibold [&_strong]:text-foreground [&_h3]:font-heading [&_h3]:text-xl [&_h3]:font-normal [&_h3]:leading-tight [&_h3]:text-foreground">
        <section aria-labelledby={`${objectivesId}-heading`} className="py-6" id={objectivesId}>
          <div className="mb-4 flex items-start gap-3">
            <span className={`flex size-8 shrink-0 items-center justify-center rounded-lg font-heading text-sm ${colors.light}`}>01</span>
            <div>
              <span className="text-[10px] font-bold tracking-[0.12em] text-muted-foreground">MULAI DARI GAMBARAN UMUM</span>
              <h3 className="mt-1" id={`${objectivesId}-heading`}>Tujuan pembelajaran</h3>
            </div>
          </div>
          <Card className={`${colors.border} ${colors.panel} ring-0`}>
            <CardContent className="p-4 sm:p-5">
              <p className="mb-3">Setelah mempelajari materi ini, Anda diharapkan mampu:</p>
              <ul className="grid gap-3 sm:grid-cols-2">
                {lesson.objectives.map((objective) => (
                  <li className={`flex items-start gap-2 rounded-lg border ${colors.border} bg-white p-3`} key={objective}>
                    <Check className={`mt-1 size-4 shrink-0 ${colors.icon}`} />
                    <span>{objective}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </section>

        <section aria-label="Peta konsep" className="border-t py-6">
          <div className="mb-4 flex items-center gap-3">
            <span className="flex size-9 items-center justify-center rounded-lg bg-sky-100 text-sky-800"><Target size={18} /></span>
            <div>
              <span className="text-[10px] font-bold tracking-[0.12em] text-muted-foreground">IKUTI ALUR BELAJAR</span>
              <h3 className="mt-1">Peta materi</h3>
            </div>
          </div>
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {lesson.map.map((step, index) => (
              <div className="flex items-start gap-3 rounded-xl border bg-white p-3" key={step}>
                <span className={`flex size-7 shrink-0 items-center justify-center rounded-full font-mono text-[10px] font-semibold ${colors.light}`}>
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="text-sm font-medium leading-snug text-foreground">{step}</span>
              </div>
            ))}
          </div>
          {lesson.formula && (
            <div className="mt-3 rounded-xl border border-sky-200 bg-sky-50/70 p-4">
              <strong className="block text-sm text-sky-950">Contoh sintaks / rumus</strong>
              <pre className="mt-2 overflow-x-auto whitespace-pre-wrap rounded-lg bg-white p-3 font-mono text-xs leading-relaxed text-sky-950">{lesson.formula}</pre>
            </div>
          )}
        </section>

        <aside className="my-2 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50/70 p-4 text-amber-950">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-amber-100 text-amber-800"><Lightbulb size={18} /></span>
          <div>
            <strong className="block text-sm">Analogi sederhana</strong>
            <p className="mt-1">{lesson.analogy}</p>
          </div>
        </aside>

        {lesson.sections.map((section, index) => (
          <section aria-labelledby={`${objectivesId}-section-heading-${index}`} className="border-t py-6" id={`${objectivesId}-section-${index}`} key={section.title}>
            <div className="mb-4 flex items-start gap-3">
              <span className={`flex size-8 shrink-0 items-center justify-center rounded-lg font-heading text-sm ${colors.light}`}>{String(index + 2).padStart(2, '0')}</span>
              <div>
                <span className="text-[10px] font-bold tracking-[0.12em] text-muted-foreground">PELAJARI KONSEP</span>
                <h3 className="mt-1" id={`${objectivesId}-section-heading-${index}`}>{section.title}</h3>
              </div>
            </div>
            <Card className="ring-0">
              <CardContent className="space-y-3 p-4 sm:p-5">
                {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                {section.points && (
                  <ul className="grid gap-2 pt-1 sm:grid-cols-2">
                    {section.points.map((point) => (
                      <li className="flex items-start gap-2 rounded-lg bg-muted/50 p-3" key={point}>
                        <Sparkles className={`mt-1 size-3.5 shrink-0 ${colors.icon}`} />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </CardContent>
            </Card>
          </section>
        ))}

        <section className="border-t py-6">
          <div className="mb-4 flex items-start gap-3">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-sky-100 text-sky-900"><BookOpen size={16} /></span>
            <div>
              <span className="text-[10px] font-bold tracking-[0.12em] text-muted-foreground">CONTOH UNTUK BERLATIH</span>
              <h3 className="mt-1">Hubungkan dengan situasi nyata</h3>
            </div>
          </div>
          <Card className="border-sky-100 bg-sky-50/40 ring-0">
            <CardContent className="p-4 sm:p-5"><p>{lesson.example}</p></CardContent>
          </Card>
        </section>

        <section aria-labelledby={`${quizId}-heading`} className="border-t py-6" id={quizId}>
          <div className="mb-4 flex items-start gap-3">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-violet-100 font-heading text-sm text-violet-900">?</span>
            <div>
              <span className="text-[10px] font-bold tracking-[0.12em] text-muted-foreground">BERHENTI SEJENAK DAN INGAT KEMBALI</span>
              <h3 className="mt-1" id={`${quizId}-heading`}>Uji pemahaman singkat</h3>
            </div>
          </div>
          <Card className="ring-0">
            <CardContent className="p-4 sm:p-5">
              <p className="mb-4 font-medium text-foreground">{lesson.quiz.question}</p>
              <div aria-label="Pilih satu jawaban" className="flex flex-col gap-2" role="group">
                {lesson.quiz.options.map((option) => {
                  const isSelected = selectedAnswer === option
                  const isCorrect = option === lesson.quiz.answer

                  return (
                    <Button
                      aria-pressed={isSelected}
                      className={`h-auto min-h-10 justify-start whitespace-normal py-2.5 text-left ${isSelected ? isCorrect ? 'border-emerald-600 bg-emerald-50 text-emerald-900 hover:bg-emerald-100' : 'border-rose-300 bg-rose-50 text-rose-900 hover:bg-rose-100' : ''}`}
                      key={option}
                      onClick={() => setAnswerState({ topic: lesson.topic, answer: option })}
                      variant="outline"
                    >
                      <span className="flex-1">{option}</span>
                      {isSelected && (isCorrect ? <Check /> : <RotateCcw />)}
                    </Button>
                  )
                })}
              </div>
              {selectedAnswer && (
                <div
                  aria-live="polite"
                  className={`mt-3 rounded-lg border p-3 text-sm leading-relaxed ${selectedAnswer === lesson.quiz.answer ? 'border-emerald-200 bg-emerald-50 text-emerald-900' : 'border-rose-200 bg-rose-50 text-rose-900'}`}
                >
                  {selectedAnswer === lesson.quiz.answer ? 'Benar. ' : 'Belum tepat. '}
                  {lesson.quiz.explanation}
                </div>
              )}
              {selectedAnswer && (
                <Button className="mt-2" onClick={() => setAnswerState(null)} size="sm" variant="ghost">
                  Coba lagi <ArrowRight />
                </Button>
              )}
            </CardContent>
          </Card>
        </section>

        <details className="my-4 rounded-xl border bg-white">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 [&::-webkit-details-marker]:hidden">
            <span className="inline-flex items-center gap-2 font-medium text-foreground"><BookOpen size={16} /> Istilah penting</span>
            <span className="text-xs text-muted-foreground">Buka glosarium</span>
          </summary>
          <dl className="divide-y border-t px-4 pb-2">
            {lesson.glossary.map((item) => (
              <div className="grid gap-1 py-3 sm:grid-cols-[190px_1fr]" key={item.term}>
                <dt className="font-semibold text-foreground">{item.term}</dt>
                <dd>{item.definition}</dd>
              </div>
            ))}
          </dl>
        </details>

        <aside className="my-5 flex items-start gap-3 rounded-xl border border-sky-200 bg-sky-50/70 p-4">
          <ShieldCheck className="mt-1 size-5 shrink-0 text-sky-800" />
          <p>
            <strong>Catatan praktik:</strong> Materi ini untuk belajar. Sintaks, pilihan analisis, dan praktik penelitian nyata perlu disesuaikan dengan versi perangkat lunak, struktur data, protokol, dan pedoman institusi.
          </p>
        </aside>

        <section className={`my-5 rounded-xl border p-4 sm:p-5 ${colors.takeaways}`}>
          <h3 className="flex items-center gap-2 text-lg"><Check className={`size-5 ${colors.icon}`} /> Poin-poin utama</h3>
          <ul className="mt-3 space-y-2">
            {lesson.takeaways.map((takeaway) => (
              <li className="flex items-start gap-2" key={takeaway}>
                <Check className={`mt-1 size-4 shrink-0 ${colors.icon}`} />
                <span>{takeaway}</span>
              </li>
            ))}
          </ul>
        </section>

        <footer className="border-t py-6">
          <h3 className="text-lg">Bacaan lanjutan</h3>
          <p className="mb-3 mt-2 text-xs leading-relaxed">Periksa dokumentasi resmi dan panduan institusi untuk informasi yang sesuai dengan kebutuhan proyek.</p>
          <ul className="space-y-3 text-xs leading-relaxed">
            <li>
              <a className="font-medium text-emerald-800 underline-offset-2 hover:underline" href="https://documentation.sas.com/" rel="noreferrer" target="_blank">
                Dokumentasi resmi SAS
              </a>
              <span> — referensi prosedur, sintaks, dan lingkungan SAS.</span>
            </li>
            <li>
              <a className="font-medium text-emerald-800 underline-offset-2 hover:underline" href="https://www.equator-network.org/" rel="noreferrer" target="_blank">
                EQUATOR Network
              </a>
              <span> — panduan pelaporan penelitian kesehatan.</span>
            </li>
          </ul>
          <Button asChild className="mt-4 h-auto p-0 text-emerald-800" variant="link">
            <a href={`#${objectivesId}`}>Kembali ke tujuan pembelajaran <ArrowRight /></a>
          </Button>
        </footer>
      </div>
    </article>
  )
}
