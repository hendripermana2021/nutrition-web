import { Component, Suspense, useId, useState, type ReactNode } from 'react'
import {
  ArrowRight, ArrowUp, BookOpen, ChartNoAxesCombined, Check,
  CircleHelp, Code2, FlaskConical, Lightbulb, ListChecks,
  Loader2, RotateCcw, ShieldCheck, Target, X,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import SASPlayground from '@/components/sas/SASPlayground'
import type { StudyLesson } from './lessons/lessonTypes'
import {
  getExpectedVisualizationFiles,
  getLessonVisualizationKey,
  resolveLessonVisualization,
  type VisualizationKey,
} from './lessonVisualizations'


type StudyTopicLessonProps = {
  lesson: StudyLesson
  subject: string
  tone: 'amber' | 'teal' | 'rose' | 'yellow'
  /** Optional: choose a different visual explicitly, or null to hide it. */
  visualizationKey?: VisualizationKey | null
}


const toneClasses = {
  amber: {
    badge: 'bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-200',
    border: 'border-amber-200 dark:border-amber-900',
    surface: 'bg-amber-50/70 dark:bg-amber-950/30',
    icon: 'text-amber-700 dark:text-amber-300',
    soft: 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-200',
  },
  teal: {
    badge: 'bg-teal-100 text-teal-900 dark:bg-teal-950 dark:text-teal-200',
    border: 'border-teal-200 dark:border-teal-900',
    surface: 'bg-teal-50/70 dark:bg-teal-950/30',
    icon: 'text-teal-700 dark:text-teal-300',
    soft: 'bg-teal-100 text-teal-800 dark:bg-teal-950 dark:text-teal-200',
  },
  rose: {
    badge: 'bg-rose-100 text-rose-900 dark:bg-rose-950 dark:text-rose-200',
    border: 'border-rose-200 dark:border-rose-900',
    surface: 'bg-rose-50/70 dark:bg-rose-950/30',
    icon: 'text-rose-700 dark:text-rose-300',
    soft: 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-200',
  },
  yellow: {
    badge: 'bg-yellow-100 text-yellow-900 dark:bg-yellow-950 dark:text-yellow-200',
    border: 'border-yellow-200 dark:border-yellow-900',
    surface: 'bg-yellow-50/70 dark:bg-yellow-950/30',
    icon: 'text-yellow-700 dark:text-yellow-300',
    soft: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-950 dark:text-yellow-200',
  },
} as const

type Theme = typeof toneClasses[keyof typeof toneClasses]
const readingWidth = 'mx-auto w-full max-w-4xl min-w-0'
const sectionStyle = 'scroll-mt-24 border-t border-border pt-7 sm:pt-9'
const compactText = 'text-sm leading-7 text-muted-foreground sm:text-[15px]'

function SectionHeading({
  id, icon, title, colors, description,
}: {
  id: string
  icon: ReactNode
  title: string
  colors: Theme
  description?: string
}) {
  return (
    <div className="mb-4 flex min-w-0 items-start gap-3">
      <span aria-hidden="true" className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${colors.soft}`}>{icon}</span>
      <div className="min-w-0 flex-1">
        <h3 id={id} className="font-heading text-xl font-medium leading-snug text-foreground sm:text-2xl">{title}</h3>
        {description && <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{description}</p>}
      </div>
    </div>
  )
}

/** A failed local visualization should not break theory, quiz or SAS practice. */
class VisualizationErrorBoundary extends Component<
  { children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  componentDidCatch(error: Error) {
    console.error('[StudyTopicLesson] Visualisasi gagal dimuat:', error)
  }
  render() {
    if (this.state.failed) {
      return (
        <div role="alert" className="rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-950 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-100">
          <p className="font-semibold">Visualisasi belum dapat ditampilkan.</p>
          <p className="mt-2 leading-relaxed">Materi, kuis, dan praktikum lain tetap dapat digunakan. Periksa console browser atau muat ulang halaman setelah menyimpan pekerjaan.</p>
        </div>
      )
    }
    return this.props.children
  }
}

function VisualizationLoading() {
  return (
    <div className="rounded-2xl border bg-background p-5 sm:p-6" role="status" aria-live="polite">
      <div className="flex items-center gap-2 text-sm font-medium text-foreground">
        <Loader2 aria-hidden="true" className="size-4 animate-spin motion-reduce:animate-none" />
        Memuat visualisasi interaktif…
      </div>
      <div aria-hidden="true" className="mt-5 space-y-3 motion-safe:animate-pulse">
        <div className="h-10 w-full rounded-xl bg-muted" />
        <div className="grid grid-cols-3 gap-2">
          {[0, 1, 2].map(i => <div key={i} className="h-16 rounded-xl bg-muted" />)}
        </div>
        <div className="h-40 rounded-xl bg-muted sm:h-56" />
      </div>
    </div>
  )
}

/** Keyed body resets local quiz and lab state when the lesson really changes. */
export default function StudyTopicLesson(props: StudyTopicLessonProps) {
  return (
    <StudyTopicLessonBody
      key={`${props.subject}|${props.lesson.topic}|${props.lesson.englishTitle}|${props.visualizationKey === null ? 'hidden' : props.visualizationKey ?? 'auto'}`}
      {...props}
    />
  )
}

function StudyTopicLessonBody({ lesson, subject, tone, visualizationKey }: StudyTopicLessonProps) {
  const colors = toneClasses[tone]
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const prefix = `study-${uid}`
  const id = {
    title: `${prefix}-title`,
    objectives: `${prefix}-objectives`,
    concepts: `${prefix}-concepts`,
    example: `${prefix}-example`,
    visualization: `${prefix}-visualization`,
    sas: `${prefix}-sas`,
    quiz: `${prefix}-quiz`,
    takeaways: `${prefix}-takeaways`,
  }
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null)
  const sasLabs = lesson.sasLabs ?? []
  const visualKey = getLessonVisualizationKey(lesson, visualizationKey)
  const visual = resolveLessonVisualization(lesson, visualizationKey)
  const VisualComponent = visual?.Component
  const missingVisual = visualKey !== undefined && visual === null
  const expectedFiles = visualKey ? getExpectedVisualizationFiles(visualKey) : []
  const hasSASLab = sasLabs.length > 0
  const isCorrect = selectedAnswer !== null && selectedAnswer === lesson.quiz.answer

  const links = [
    { href: id.objectives, label: 'Tujuan & peta materi', icon: <Target size={14} /> },
    { href: id.concepts, label: 'Konsep', icon: <BookOpen size={14} /> },
    { href: id.example, label: 'Contoh', icon: <Lightbulb size={14} /> },
    ...((visual || missingVisual) ? [{ href: id.visualization, label: 'Visualisasi interaktif', icon: <ChartNoAxesCombined size={14} /> }] : []),
    ...(hasSASLab ? [{ href: id.sas, label: 'SAS Playground', icon: <Code2 size={14} /> }] : []),
    { href: id.quiz, label: 'Uji pemahaman', icon: <CircleHelp size={14} /> },
    { href: id.takeaways, label: 'Ringkasan', icon: <ListChecks size={14} /> },
  ]

  return (
    <article aria-labelledby={id.title} className="mx-auto w-full max-w-6xl min-w-0 space-y-7 text-foreground sm:space-y-10">
      <header className={`rounded-2xl border p-5 shadow-sm sm:p-8 ${colors.border} ${colors.surface}`}>
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="secondary" className={colors.badge}>{subject}</Badge>
          {visual && <Badge variant="outline" className="gap-1.5 bg-background"><ChartNoAxesCombined size={13} /> Visualisasi</Badge>}
          {hasSASLab && <Badge variant="outline" className="gap-1.5 bg-background"><Code2 size={13} /> {sasLabs.length} praktikum SAS</Badge>}
        </div>
        <h2 id={id.title} className="mt-4 max-w-4xl font-heading text-3xl font-medium leading-tight tracking-tight text-foreground sm:text-4xl">
          {lesson.title ?? lesson.topic}
        </h2>
        {lesson.englishTitle && <p className="mt-1 text-sm font-medium text-muted-foreground">{lesson.englishTitle}</p>}
        <p className="mt-4 max-w-3xl text-sm leading-7 text-muted-foreground sm:text-base">{lesson.introduction}</p>
        <nav aria-label="Navigasi materi" className="mt-6 flex flex-wrap gap-2 border-t border-border/70 pt-4">
          {links.map(link => (
            <a key={link.href} href={`#${link.href}`}
              className={`inline-flex min-h-9 items-center gap-2 rounded-lg border bg-background px-3 py-2 text-xs font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${link.href === id.visualization ? colors.border : 'border-border'}`}>
              <span aria-hidden="true" className={colors.icon}>{link.icon}</span>{link.label}
            </a>
          ))}
        </nav>
      </header>

      <section id={id.objectives} aria-labelledby={`${id.objectives}-heading`} className={`${readingWidth} scroll-mt-24`}>
        <SectionHeading id={`${id.objectives}-heading`} title="Tujuan pembelajaran" icon={<Target size={20} />} colors={colors} />
        <ul className="grid gap-3 sm:grid-cols-2">
          {lesson.objectives.map((objective, i) => (
            <li key={i} className="flex items-start gap-3 rounded-xl border bg-card p-4 text-sm leading-relaxed shadow-sm">
              <Check aria-hidden="true" className={`mt-0.5 size-5 shrink-0 ${colors.icon}`} />
              <span>{objective}</span>
            </li>
          ))}
        </ul>
        {lesson.map.length > 0 && (
          <div className="mt-6">
            <h4 className="mb-3 text-sm font-semibold">Peta materi</h4>
            <ol className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
              {lesson.map.map((step, i) => (
                <li key={i} className="flex min-w-0 items-start gap-2.5 rounded-xl border bg-background p-3 text-sm font-medium leading-relaxed">
                  <span className={`flex size-7 shrink-0 items-center justify-center rounded-lg text-xs font-semibold ${colors.soft}`}>{i + 1}</span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>
        )}
        {lesson.analogy && (
          <aside className="mt-5 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50/80 p-4 dark:border-amber-900 dark:bg-amber-950/30">
            <Lightbulb aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-amber-700 dark:text-amber-300" />
            <div><h4 className="text-sm font-semibold">Analogi sederhana</h4><p className={`mt-1 ${compactText}`}>{lesson.analogy}</p></div>
          </aside>
        )}
      </section>

      <section id={id.concepts} aria-labelledby={`${id.concepts}-heading`} className={`${readingWidth} ${sectionStyle}`}>
        <SectionHeading id={`${id.concepts}-heading`} title="Konsep utama" icon={<BookOpen size={20} />} colors={colors} />
        {lesson.sections.length > 1 && (
          <nav aria-label="Subbagian konsep" className="mb-4 flex flex-wrap gap-x-4 gap-y-2">
            {lesson.sections.map((section, index) => (
              <a key={index} href={`#${prefix}-section-${index}`} className={`text-xs font-medium underline-offset-4 hover:underline ${colors.icon}`}>{section.title}</a>
            ))}
          </nav>
        )}
        <div className="space-y-5">
          {lesson.sections.map((section, index) => (
            <section key={index} aria-labelledby={`${prefix}-section-${index}`} className="rounded-2xl border bg-card p-4 shadow-sm sm:p-6">
              <h4 id={`${prefix}-section-${index}`} className="scroll-mt-24 font-heading text-lg font-medium leading-snug sm:text-xl">{section.title}</h4>
              <div className={`mt-3 space-y-3 ${compactText}`}>
                {section.paragraphs.map((paragraph, i) => <p key={i}>{paragraph}</p>)}
              </div>
              {section.points && section.points.length > 0 && (
                <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                  {section.points.map((point, i) => (
                    <li key={i} className="flex items-start gap-2 rounded-lg bg-muted/50 p-3 text-sm leading-relaxed">
                      <Check aria-hidden="true" className={`mt-0.5 size-4 shrink-0 ${colors.icon}`} />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>
        {lesson.formula && (
          <div className="mt-5 min-w-0 overflow-hidden rounded-xl border bg-slate-950 text-slate-100">
            <div className="flex items-center gap-2 border-b border-slate-700 px-4 py-3 text-xs font-semibold"><Code2 size={15} /> Contoh sintaks / rumus</div>
            <pre className="max-w-full overflow-x-auto p-4 text-xs leading-relaxed sm:text-sm"><code>{lesson.formula}</code></pre>
          </div>
        )}
      </section>

      <section id={id.example} aria-labelledby={`${id.example}-heading`} className={`${readingWidth} ${sectionStyle}`}>
        <SectionHeading id={`${id.example}-heading`} title="Contoh penerapan" icon={<Lightbulb size={20} />} colors={colors} />
        <Card className={`ring-0 ${colors.border} ${colors.surface}`}>
          <CardContent className={`p-4 sm:p-6 ${compactText}`}><p>{lesson.example}</p></CardContent>
        </Card>
      </section>

      {/* Keep the interactive component outside typography-constrained lesson text.
          It receives the full available width and its own internal layout. */}
      {visual && VisualComponent && (
        <section id={id.visualization} aria-label="Visualisasi interaktif" className={`min-w-0 w-full ${sectionStyle}`}>
          <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-foreground">
            <ChartNoAxesCombined aria-hidden="true" size={19} className={colors.icon} />
            Visualisasi interaktif
          </div>
          <VisualizationErrorBoundary key={visual.key}>
            <Suspense fallback={<VisualizationLoading />}>
              <VisualComponent />
            </Suspense>
          </VisualizationErrorBoundary>
        </section>
      )}

      {missingVisual && (
        <section id={id.visualization} aria-label="Visualisasi interaktif" className={`min-w-0 w-full ${sectionStyle}`}>
          <SectionHeading
            id={`${id.visualization}-heading`}
            title="Visualisasi interaktif"
            icon={<ChartNoAxesCombined size={20} />}
            colors={colors}
          />
          <div role="status" className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-relaxed text-amber-950 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-100">
            <p className="font-semibold">Komponen visual belum ditemukan.</p>
            <p className="mt-2">Key materi: <code>{visualKey}</code></p>
            {expectedFiles.length > 0 && (
              <p className="mt-2 break-words">Simpan salah satu file berikut di <code>src/page/lessons/analysis-lab/lab-matery/</code>: {expectedFiles.join(' atau ')}.</p>
            )}
            <p className="mt-2">Periksa nama file dan default export, lalu jalankan ulang Vite jika perlu.</p>
          </div>
        </section>
      )}

      {hasSASLab && (
        <section id={id.sas} aria-labelledby={`${id.sas}-heading`} className={`min-w-0 w-full ${sectionStyle}`}>
          <SectionHeading
            id={`${id.sas}-heading`} title="SAS Interactive Laboratory"
            icon={<FlaskConical size={20} />} colors={colors}
            description={`${sasLabs.length} praktikum. Edit kode, jalankan simulasi, lalu bandingkan hasilnya.`}
          />
          <div className="space-y-5 sm:space-y-7">
            {sasLabs.map((lab, i) => (
              <div key={`${lesson.topic}-${lab.id}-${i}`} className="min-w-0 overflow-hidden rounded-2xl border bg-background shadow-sm">
                <div className="flex items-center justify-between gap-3 border-b bg-muted/30 px-4 py-3">
                  <span className="inline-flex items-center gap-2 text-sm font-semibold"><Code2 size={16} className={colors.icon} /> Praktikum {i + 1}</span>
                  <Badge variant="outline" className="bg-background">Simulator lokal</Badge>
                </div>
                <div className="min-w-0 leading-normal"><SASPlayground config={lab} /></div>
              </div>
            ))}
          </div>
          <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-dashed bg-muted/30 p-3 text-xs leading-relaxed text-muted-foreground">
            <ShieldCheck aria-hidden="true" className={`size-4 shrink-0 ${colors.icon}`} />
            Praktikum menggunakan simulator SAS lokal untuk pembelajaran; bukan pengganti SAS resmi.
          </div>
        </section>
      )}

      <section id={id.quiz} aria-labelledby={`${id.quiz}-heading`} className={`${readingWidth} ${sectionStyle}`}>
        <SectionHeading id={`${id.quiz}-heading`} title="Uji pemahaman" icon={<CircleHelp size={20} />} colors={colors} />
        <Card className="ring-0">
          <CardContent className="p-4 sm:p-6">
            <p className="mb-4 text-base font-medium leading-relaxed">{lesson.quiz.question}</p>
            <div aria-label="Pilih jawaban" role="group" className="grid gap-2">
              {lesson.quiz.options.map((option, index) => {
                const chosen = selectedAnswer === option
                const correct = option === lesson.quiz.answer
                return (
                  <Button type="button" key={index} variant="outline" aria-pressed={chosen}
                    className={`h-auto min-h-12 w-full justify-start gap-3 whitespace-normal px-3 py-3 text-left ${chosen ? correct ? 'border-teal-600 bg-teal-50 text-teal-900 hover:bg-teal-100 dark:bg-teal-950 dark:text-teal-100' : 'border-rose-400 bg-rose-50 text-rose-900 hover:bg-rose-100 dark:bg-rose-950 dark:text-rose-100' : ''}`}
                    onClick={() => setSelectedAnswer(option)}>
                    <span className="flex size-7 shrink-0 items-center justify-center rounded-md border bg-background text-xs font-semibold text-foreground">{String.fromCharCode(65 + index)}</span>
                    <span className="min-w-0 flex-1 leading-relaxed">{option}</span>
                    {chosen && (correct ? <Check aria-hidden="true" className="size-4 shrink-0" /> : <X aria-hidden="true" className="size-4 shrink-0" />)}
                  </Button>
                )
              })}
            </div>
            {selectedAnswer !== null && (
              <div role="status" aria-live="polite" className={`mt-4 rounded-xl border p-4 text-sm leading-relaxed ${isCorrect ? 'border-teal-200 bg-teal-50 text-teal-950 dark:border-teal-900 dark:bg-teal-950/40 dark:text-teal-100' : 'border-rose-200 bg-rose-50 text-rose-950 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-100'}`}>
                <p className="font-semibold">{isCorrect ? 'Benar!' : 'Belum tepat.'}</p>
                <p className="mt-1">{lesson.quiz.explanation}</p>
              </div>
            )}
            {selectedAnswer !== null && (
              <Button type="button" className="mt-3 gap-2" size="sm" variant="ghost" onClick={() => setSelectedAnswer(null)}>
                <RotateCcw size={15} /> Coba lagi
              </Button>
            )}
          </CardContent>
        </Card>
      </section>

      <section id={id.takeaways} aria-labelledby={`${id.takeaways}-heading`} className={`${readingWidth} ${sectionStyle}`}>
        <SectionHeading id={`${id.takeaways}-heading`} title="Poin-poin utama" icon={<ListChecks size={20} />} colors={colors} />
        <ul className={`space-y-3 rounded-2xl border p-4 sm:p-5 ${colors.border} ${colors.surface}`}>
          {lesson.takeaways.map((point, i) => (
            <li className="flex items-start gap-2.5 text-sm leading-relaxed sm:text-[15px]" key={i}><Check aria-hidden="true" className={`mt-0.5 size-5 shrink-0 ${colors.icon}`} />{point}</li>
          ))}
        </ul>
        {lesson.glossary.length > 0 && (
          <details className="mt-5 rounded-xl border bg-card">
            <summary className="cursor-pointer px-4 py-3 font-medium text-sm">Glosarium ({lesson.glossary.length} istilah)</summary>
            <dl className="divide-y border-t px-4">
              {lesson.glossary.map((item, i) => (
                <div key={i} className="grid gap-1 py-3 text-sm leading-relaxed sm:grid-cols-[180px_minmax(0,1fr)]">
                  <dt className="font-semibold">{item.term}</dt><dd className="text-muted-foreground">{item.definition}</dd>
                </div>
              ))}
            </dl>
          </details>
        )}
      </section>

      <footer className={`${readingWidth} space-y-4 border-t py-6`}>
        <div className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground">
          <ShieldCheck aria-hidden="true" className={`mt-0.5 size-5 shrink-0 ${colors.icon}`} />
          Materi dan simulasi pembelajaran tidak menggantikan pemeriksaan desain penelitian, data, asumsi, dan pedoman institusi.
        </div>
        <h3 className="text-sm font-semibold">Bacaan lanjutan</h3>
        <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
          <a className={`inline-flex items-center gap-1.5 hover:underline ${colors.icon}`} href="https://documentation.sas.com/" target="_blank" rel="noopener noreferrer">Dokumentasi resmi SAS <ArrowRight size={13}/></a>
          <a className={`inline-flex items-center gap-1.5 hover:underline ${colors.icon}`} href="https://www.equator-network.org/" target="_blank" rel="noopener noreferrer">EQUATOR Network <ArrowRight size={13}/></a>
        </div>
        <Button asChild variant="ghost" size="sm" className="gap-2"><a href={`#${id.title}`}><ArrowUp size={15}/> Kembali ke atas</a></Button>
      </footer>
    </article>
  )
}
