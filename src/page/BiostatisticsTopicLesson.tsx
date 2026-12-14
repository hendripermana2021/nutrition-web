import { lazy, Suspense, useState } from 'react'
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

import { lessons } from './lessons/biostatistics'
import ChiSquareSimulator from './lessons/biostatistics/lab/ChiSquareSimulator'

const NormalDistributionLab = lazy(() => import('./lessons/biostatistics/lab/NormalDistributionLab'))
const SamplingDistributionLab = lazy(() => import('./lessons/biostatistics/lab/SamplingDistributionLab'))
const ConfidenceIntervalLab = lazy(() => import('./lessons/biostatistics/lab/ConfidenceIntervalLab'))
const CorrelationLab = lazy(() => import('./lessons/biostatistics/lab/CorrelationLab'))
const ComparingTwoGroupsLab = lazy(() => import('./lessons/biostatistics/lab/ComparingTwoGroupsLab'))
const PValueLab = lazy(() => import('./lessons/biostatistics/lab/PValueLab'))
const ProbabilityLab = lazy(() => import('./lessons/biostatistics/lab/ProbabilityLab'))
const CentralTendencyLab = lazy(() => import('./lessons/biostatistics/lab/CentralTendencyLab'))
const LinearRegressionLab = lazy(() => import('./lessons/biostatistics/lab/LinearRegressionLab'))
const LogisticRegretion = lazy(() => import('./lessons/biostatistics/lab/LogisticRegressionLab'))
const StandardDeviationLab = lazy(() => import('./lessons/biostatistics/lab/StandardDeviationLab'))
const StandardErrorLab = lazy(() => import('./lessons/biostatistics/lab/StandardErrorLab'))
const StatisticDescriptiveLab = lazy(() => import('./lessons/biostatistics/lab/DescriptiveStatisticsSimulator'))
const ChiSquareLab = lazy(() => import('./lessons/biostatistics/lab/ChiSquareSimulator'))
const HypothesisTestLab = lazy(() => import('./lessons/biostatistics/lab/HypothesisTestingSimulator'))
const TTestLab = lazy(() => import('./lessons/biostatistics/lab/TTestSimulator'))
const AnovaLab = lazy(() => import('./lessons/biostatistics/lab/AnovaSimulator'))
const MultivariableLab = lazy(() => import('./lessons/biostatistics/lab/MultivariableAnalysisSimulator'))
const CategoricalAssociationLab = lazy(() => import('./lessons/biostatistics/lab/CategoricalAssociationSimulator'))



type BiostatisticsTopicLessonProps = {
  topic: string
}

export default function BiostatisticsTopicLesson({ topic }: BiostatisticsTopicLessonProps) {
  const lesson = lessons.find((item) => item.topic === topic)
  const [answerState, setAnswerState] = useState<{ topic: string; answer: string } | null>(null)

  if (!lesson) return null

  const selectedAnswer = answerState?.topic === topic ? answerState.answer : null

  return (
    <article aria-labelledby="biostatistics-lesson-title" className="text-foreground">
      <header className="border-b pb-6">
        <div className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground">
          <Badge className="gap-1.5 bg-sky-100 text-[10px] font-bold tracking-wide text-sky-900" variant="secondary">
            <Sparkles size={13} /> MATERI BIOSTATISTIK
          </Badge>
          <span className="inline-flex items-center gap-1"><Clock3 size={14} /> 12–15 menit</span>
          <span className="inline-flex items-center gap-1"><BookOpen size={14} /> Konsep inti</span>
        </div>
        <h2 className="font-heading text-3xl font-normal leading-tight text-emerald-950 sm:text-4xl" id="biostatistics-lesson-title">
          {topic}
        </h2>
        <p className="mt-2 text-xs font-medium text-sky-800">{lesson.englishTitle}</p>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-muted-foreground">{lesson.introduction}</p>
        <nav aria-label="Bagian materi" className="mt-5 flex flex-wrap gap-2">
          <a className="rounded-full border bg-muted/50 px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:border-sky-200 hover:bg-sky-50 hover:text-sky-900" href="#biostatistics-objectives">Tujuan pembelajaran</a>
          {lesson.sections.map((section, index) => (
            <a
              className="rounded-full border bg-muted/50 px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:border-sky-200 hover:bg-sky-50 hover:text-sky-900"
              href={`#biostatistics-section-${index}`}
              key={section.title}
            >
              {section.title}
            </a>
          ))}
          {topic === 'Distribusi Normal' && (
            <a className="rounded-full border bg-muted/50 px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:border-sky-200 hover:bg-sky-50 hover:text-sky-900" href="#normal-distribution-lab">
              Laboratorium interaktif
            </a>
          )}
          <a className="rounded-full border bg-muted/50 px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:border-sky-200 hover:bg-sky-50 hover:text-sky-900" href="#biostatistics-quiz">Uji pemahaman</a>
        </nav>
      </header>

      <div className="mx-auto max-w-4xl pt-2 text-sm leading-7 text-muted-foreground [&_strong]:font-semibold [&_strong]:text-foreground [&_h3]:font-heading [&_h3]:text-xl [&_h3]:font-normal [&_h3]:leading-tight [&_h3]:text-foreground">
        <section aria-labelledby="biostatistics-objectives-title" className="py-6" id="biostatistics-objectives">
          <div className="mb-4 flex items-start gap-3">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-sky-100 font-heading text-sm text-sky-900">01</span>
            <div>
              <span className="text-[10px] font-bold tracking-[0.12em] text-muted-foreground">MULAI DARI GAMBARAN UMUM</span>
              <h3 className="mt-1" id="biostatistics-objectives-title">Tujuan pembelajaran</h3>
            </div>
          </div>
          <Card className="border-sky-100 bg-sky-50/40 ring-0">
            <CardContent className="p-4 sm:p-5">
              <p className="mb-3">Setelah mempelajari materi ini, Anda diharapkan mampu:</p>
              <ul className="grid gap-3 sm:grid-cols-2">
                {lesson.objectives.map((objective) => (
                  <li className="flex items-start gap-2 rounded-lg border border-sky-100 bg-white p-3" key={objective}>
                    <Check className="mt-1 size-4 shrink-0 text-sky-700" />
                    <span>{objective}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </section>

        <section aria-label="Peta konsep" className="border-t py-6">
          <div className="mb-4 flex items-center gap-3">
            <span className="flex size-9 items-center justify-center rounded-lg bg-violet-100 text-violet-800"><Target size={18} /></span>
            <div>
              <span className="text-[10px] font-bold tracking-[0.12em] text-muted-foreground">LIHAT HUBUNGAN ANTARKONSEP</span>
              <h3 className="mt-1">Peta konsep</h3>
            </div>
          </div>
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {lesson.map.map((step, index) => (
              <div className="flex items-start gap-3 rounded-xl border bg-white p-3" key={step}>
                <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-sky-100 font-mono text-[10px] font-semibold text-sky-900">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="text-sm font-medium leading-snug text-foreground">{step}</span>
              </div>
            ))}
          </div>
          {lesson.formula && (
            <div className="mt-3 rounded-xl border border-sky-200 bg-sky-50/70 p-4">
              <strong className="block text-sm text-sky-950">Rumus ringkas</strong>
              <p className="mt-1 overflow-x-auto font-mono text-xs leading-relaxed text-sky-950">{lesson.formula}</p>
            </div>
          )}
          {topic === 'Rata-rata, Median, dan Modus' && (
            <div className="mt-3 rounded-xl border border-sky-200 bg-sky-50/50 p-4">
              <strong className="block text-sm text-sky-950">Contoh hitungan ilustratif</strong>
              <div className="mt-3 flex flex-wrap gap-2">
                {['2', '4', '4', '6', '9'].map((value, index) => (
                  <span className="flex size-10 items-center justify-center rounded-lg border bg-white font-mono text-sm font-semibold text-sky-950" key={`${value}-${index}`}>{value}</span>
                ))}
              </div>
              <p className="mt-3 text-xs leading-relaxed text-muted-foreground">Mean = 5 · Median = 4 · Modus = 4. Angka ini hanya contoh belajar, bukan data penelitian nyata.</p>
            </div>
          )}
          {topic === 'Distribusi Normal' && (
            <figure className="mt-3 overflow-hidden rounded-xl border bg-white p-4">
              <div className="overflow-x-auto">
                <svg aria-labelledby="normal-curve-title normal-curve-desc" className="mx-auto min-w-[560px] w-full max-w-2xl" role="img" viewBox="0 0 640 220">
                  <title id="normal-curve-title">Ilustrasi kurva normal dan jarak simpangan baku</title>
                  <desc id="normal-curve-desc">Kurva berbentuk lonceng berpusat pada mean, dengan tanda satu, dua, dan tiga simpangan baku di kedua sisi.</desc>
                  <path d="M48 174H592M320 34V179" fill="none" stroke="#94a3b8" strokeWidth="1.5" />
                  <path d="M64 174 C128 174 158 166 190 139 C233 103 248 47 320 38 C392 47 407 103 450 139 C482 166 512 174 576 174" fill="none" stroke="#0284c7" strokeWidth="4" />
                  <path d="M190 139V179M255 73V179M320 38V179M385 73V179M450 139V179" stroke="#64748b" strokeDasharray="4 4" strokeWidth="1.5" />
                  <text fill="#334155" fontFamily="sans-serif" fontSize="12" textAnchor="middle" x="190" y="198">−2 SD</text>
                  <text fill="#334155" fontFamily="sans-serif" fontSize="12" textAnchor="middle" x="255" y="198">−1 SD</text>
                  <text fill="#0f172a" fontFamily="sans-serif" fontSize="12" fontWeight="700" textAnchor="middle" x="320" y="198">Mean</text>
                  <text fill="#334155" fontFamily="sans-serif" fontSize="12" textAnchor="middle" x="385" y="198">+1 SD</text>
                  <text fill="#334155" fontFamily="sans-serif" fontSize="12" textAnchor="middle" x="450" y="198">+2 SD</text>
                  <text fill="#0369a1" fontFamily="sans-serif" fontSize="12" textAnchor="middle" x="320" y="22">≈68% berada dalam ±1 SD</text>
                </svg>
              </div>
              <figcaption className="mt-2 text-xs leading-relaxed text-muted-foreground">Gambar konseptual untuk distribusi normal ideal; data nyata dapat memiliki bentuk berbeda.</figcaption>
            </figure>
          )}
          {topic === 'Standard Error (Kesalahan Baku)' && (
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              <div className="rounded-xl border bg-white p-4"><span className="text-[10px] font-bold tracking-wide text-sky-800">SD</span><strong className="mt-1 block text-sm text-foreground">Sebaran individu</strong><p className="mt-1 text-xs">Seberapa beragam nilai orang atau pengamatan.</p></div>
              <div className="rounded-xl border bg-white p-4"><span className="text-[10px] font-bold tracking-wide text-violet-800">SE</span><strong className="mt-1 block text-sm text-foreground">Ketidakpastian estimasi</strong><p className="mt-1 text-xs">Seberapa bervariasi estimasi antar-sampel.</p></div>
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
          <section aria-labelledby={`biostatistics-section-heading-${index}`} className="border-t py-6" id={`biostatistics-section-${index}`} key={section.title}>
            <div className="mb-4 flex items-start gap-3">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-sky-100 font-heading text-sm text-sky-900">{String(index + 2).padStart(2, '0')}</span>
              <div>
                <span className="text-[10px] font-bold tracking-[0.12em] text-muted-foreground">PELAJARI KONSEP</span>
                <h3 className="mt-1" id={`biostatistics-section-heading-${index}`}>{section.title}</h3>
              </div>
            </div>
            <Card className="ring-0">
              <CardContent className="space-y-3 p-4 sm:p-5">
                {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                {section.points && (
                  <ul className="grid gap-2 pt-1 sm:grid-cols-2">
                    {section.points.map((point) => (
                      <li className="flex items-start gap-2 rounded-lg bg-muted/50 p-3" key={point}>
                        <Sparkles className="mt-1 size-3.5 shrink-0 text-sky-700" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </CardContent>
            </Card>
          </section>
        ))}

        <section aria-labelledby="biostatistics-example-title" className="border-t py-6">
          <div className="mb-4 flex items-start gap-3">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-violet-100 text-violet-900"><BookOpen size={16} /></span>
            <div>
              <span className="text-[10px] font-bold tracking-[0.12em] text-muted-foreground">CONTOH UNTUK BERLATIH</span>
              <h3 className="mt-1" id="biostatistics-example-title">Hubungkan dengan situasi nyata</h3>
            </div>
          </div>
          <Card className="border-violet-100 bg-violet-50/40 ring-0">
            <CardContent className="p-4 sm:p-5"><p>{lesson.example}</p></CardContent>
          </Card>
        </section>

        {topic === 'Distribusi Normal' && (
          <section aria-labelledby="normal-distribution-lab-heading" className="border-t py-6" id="normal-distribution-lab">
            <div className="mb-4">
              <span className="text-[10px] font-bold tracking-[0.12em] text-muted-foreground">COBA SENDIRI</span>
              <h3 className="mt-1" id="normal-distribution-lab-heading">Laboratorium distribusi normal interaktif</h3>
              <p className="mt-2">Ubah parameter kurva, bandingkan bentuk distribusi, jalankan simulasi rata-rata sampel, dan uji pemahaman.</p>
            </div>
            <Suspense fallback={<p className="rounded-xl border bg-muted/40 p-4 text-sm" role="status">Memuat laboratorium distribusi normal...</p>}>
              <NormalDistributionLab />
            </Suspense>
          </section>
        )}

        {topic === 'Distribusi Sampling' && (
          <section aria-labelledby="normal-distribution-sampling-lab-heading" className="border-t py-6" id="distribution-sampling-lab">
            <div className="mb-4">
              <span className="text-[10px] font-bold tracking-[0.12em] text-muted-foreground">COBA SENDIRI</span>
              <h3 className="mt-1" id="normal-distribution-lab-heading">Laboratorium sampling distribusi interaktif</h3>
              <p className="mt-2">Ubah parameter kurva, bandingkan bentuk distribusi, jalankan simulasi rata-rata sampel, dan uji pemahaman.</p>
            </div>
            <Suspense fallback={<p className="rounded-xl border bg-muted/40 p-4 text-sm" role="status">Memuat laboratorium sampling distribusi...</p>}>
              <SamplingDistributionLab />
            </Suspense>
          </section>
        )}

        {topic === 'Interval Kepercayaan' && (
          <section aria-labelledby="interval-kepercayaan-lab-heading" className="border-t py-6" id="distribution-sampling-lab">
            <div className="mb-4">
              <span className="text-[10px] font-bold tracking-[0.12em] text-muted-foreground">COBA SENDIRI</span>
              <h3 className="mt-1" id="interval-kepercayaan-lab-heading">Laboratorium interval kepercayaan interaktif</h3>
              <p className="mt-2">Ubah parameter kurva, bandingkan bentuk distribusi, jalankan simulasi rata-rata sampel, dan uji pemahaman.</p>
            </div>
            <Suspense fallback={<p className="rounded-xl border bg-muted/40 p-4 text-sm" role="status">Memuat laboratorium simulasi...</p>}>
              <ConfidenceIntervalLab />
            </Suspense>
          </section>
        )}

        {topic === 'Korelasi dan Regresi Linear' && (
          <section aria-labelledby="korelasi-dan-regresi-linear-lab-heading" className="border-t py-6" id="distribution-sampling-lab">
            <div className="mb-4">
              <span className="text-[10px] font-bold tracking-[0.12em] text-muted-foreground">COBA SENDIRI</span>
              <h3 className="mt-1" id="interval-kepercayaan-lab-heading">Laboratorium interval kepercayaan interaktif</h3>
              <p className="mt-2">Ubah parameter kurva, bandingkan bentuk distribusi, jalankan simulasi rata-rata sampel, dan uji pemahaman.</p> 
            </div>
            <Suspense fallback={<p className="rounded-xl border bg-muted/40 p-4 text-sm" role="status">Memuat Korelasi dan Regresi Linear simulasi...</p>}>
              <ConfidenceIntervalLab />
            </Suspense>
          </section>
        )}

        {topic === 'Korelasi' && (
          <section aria-labelledby="korelasi-dan-regresi-linear-lab-heading" className="border-t py-6" id="distribution-sampling-lab">
            <div className="mb-4">
              <span className="text-[10px] font-bold tracking-[0.12em] text-muted-foreground">COBA SENDIRI</span>
              <h3 className="mt-1" id="interval-kepercayaan-lab-heading">Laboratorium Korelasi interaktif</h3>
              <p className="mt-2">Ubah parameter kurva, bandingkan bentuk distribusi, jalankan simulasi rata-rata sampel, dan uji pemahaman.</p> 
            </div>
            <Suspense fallback={<p className="rounded-xl border bg-muted/40 p-4 text-sm" role="status">Memuat simulasi...</p>}>
              <CorrelationLab />
            </Suspense>
          </section>
        )}

         {topic === 'Membandingkan Dua Kelompok' && (
          <section aria-labelledby="comparing-two-groups-lab-heading" className="border-t py-6" id="distribution-sampling-lab">
            <div className="mb-4">
              <span className="text-[10px] font-bold tracking-[0.12em] text-muted-foreground">COBA SENDIRI</span>
              <h3 className="mt-1" id="interval-kepercayaan-lab-heading">Laboratorium Membandingkan 2 kelompok interaktif</h3>
              <p className="mt-2">Ubah parameter kurva, bandingkan bentuk distribusi, jalankan simulasi rata-rata sampel, dan uji pemahaman.</p> 
            </div>
            <Suspense fallback={<p className="rounded-xl border bg-muted/40 p-4 text-sm" role="status">Memuat simulasi...</p>}>
              <ComparingTwoGroupsLab />
            </Suspense>
          </section>
        )}

        {topic === 'Nilai-p' && (
          <section aria-labelledby="comparing-two-groups-lab-heading" className="border-t py-6" id="distribution-sampling-lab">
            <div className="mb-4">
              <span className="text-[10px] font-bold tracking-[0.12em] text-muted-foreground">COBA SENDIRI</span>
              <h3 className="mt-1" id="interval-kepercayaan-lab-heading">Laboratorium Nilai-p interaktif</h3>
              <p className="mt-2">Ubah parameter kurva, bandingkan bentuk distribusi, jalankan simulasi rata-rata sampel, dan uji pemahaman.</p> 
            </div>
            <Suspense fallback={<p className="rounded-xl border bg-muted/40 p-4 text-sm" role="status">Memuat simulasi...</p>}>
              <PValueLab />
            </Suspense>
          </section>
        )}

        {topic === 'Probabilitas' && (
          <section aria-labelledby="comparing-two-groups-lab-heading" className="border-t py-6" id="probability-lab">
            <div className="mb-4">
              <span className="text-[10px] font-bold tracking-[0.12em] text-muted-foreground">COBA SENDIRI</span>
              <h3 className="mt-1" id="interval-kepercayaan-lab-heading">Laboratorium Probability interaktif</h3>
              <p className="mt-2">Ubah parameter kurva, bandingkan bentuk distribusi, jalankan simulasi rata-rata sampel, dan uji pemahaman.</p> 
            </div>
            <Suspense fallback={<p className="rounded-xl border bg-muted/40 p-4 text-sm" role="status">Memuat simulasi...</p>}>
              <ProbabilityLab />
            </Suspense>
          </section>
        )}

        {topic === 'Rata-rata, Median, dan Modus' && (
          <section aria-labelledby="comparing-two-groups-lab-heading" className="border-t py-6" id="probability-lab">
            <div className="mb-4">
              <span className="text-[10px] font-bold tracking-[0.12em] text-muted-foreground">COBA SENDIRI</span>
              <h3 className="mt-1" id="interval-kepercayaan-lab-heading">Laboratorium Rata-rata, Median, dan Modus interaktif</h3>
              <p className="mt-2">Ubah parameter kurva, bandingkan bentuk distribusi, jalankan simulasi rata-rata sampel, dan uji pemahaman.</p> 
            </div>
            <Suspense fallback={<p className="rounded-xl border bg-muted/40 p-4 text-sm" role="status">Memuat simulasi...</p>}>
              <CentralTendencyLab />
            </Suspense>
          </section>
        )}

        {topic === 'Regresi Linear' && (
          <section aria-labelledby="comparing-two-groups-lab-heading" className="border-t py-6" id="probability-lab">
            <div className="mb-4">
              <span className="text-[10px] font-bold tracking-[0.12em] text-muted-foreground">COBA SENDIRI</span>
              <h3 className="mt-1" id="interval-kepercayaan-lab-heading">Laboratorium Linear Regresi interaktif</h3>
              <p className="mt-2">Ubah parameter kurva, bandingkan bentuk distribusi, jalankan simulasi rata-rata sampel, dan uji pemahaman.</p> 
            </div>
            <Suspense fallback={<p className="rounded-xl border bg-muted/40 p-4 text-sm" role="status">Memuat simulasi...</p>}>
              <LinearRegressionLab />
            </Suspense>
          </section>
        )}

        {topic === 'Regresi Logistik' && (
          <section aria-labelledby="comparing-two-groups-lab-heading" className="border-t py-6" id="probability-lab">
            <div className="mb-4">
              <span className="text-[10px] font-bold tracking-[0.12em] text-muted-foreground">COBA SENDIRI</span>
              <h3 className="mt-1" id="interval-kepercayaan-lab-heading">Laboratorium Regresi Logistik interaktif</h3>
              <p className="mt-2">Ubah parameter kurva, bandingkan bentuk distribusi, jalankan simulasi rata-rata sampel, dan uji pemahaman.</p> 
            </div>
            <Suspense fallback={<p className="rounded-xl border bg-muted/40 p-4 text-sm" role="status">Memuat simulasi...</p>}>
              <LogisticRegretion />
            </Suspense>
          </section>
        )}

        {topic === 'Simpangan Baku' && (
          <section aria-labelledby="simpangan-baku-lab-heading" className="border-t py-6" id="simpangan-baku-lab">
            <div className="mb-4">
              <span className="text-[10px] font-bold tracking-[0.12em] text-muted-foreground">COBA SENDIRI</span>
              <h3 className="mt-1" id="interval-kepercayaan-lab-heading">Laboratorium Simpangan Baku interaktif</h3>
              <p className="mt-2">Ubah parameter kurva, bandingkan bentuk distribusi, jalankan simulasi rata-rata sampel, dan uji pemahaman.</p> 
            </div>
            <Suspense fallback={<p className="rounded-xl border bg-muted/40 p-4 text-sm" role="status">Memuat simulasi...</p>}>
              <StandardDeviationLab />
            </Suspense>
          </section>
        )}

        {topic === 'Standard Error (Kesalahan Baku)' && (
          <section aria-labelledby="standar-error-lab-heading" className="border-t py-6" id="standar-error-lab">
            <div className="mb-4">
              <span className="text-[10px] font-bold tracking-[0.12em] text-muted-foreground">COBA SENDIRI</span>
              <h3 className="mt-1" id="interval-kepercayaan-lab-heading">Laboratorium Standar Error interaktif</h3>
              <p className="mt-2">Ubah parameter kurva, bandingkan bentuk distribusi, jalankan simulasi rata-rata sampel, dan uji pemahaman.</p> 
            </div>
            <Suspense fallback={<p className="rounded-xl border bg-muted/40 p-4 text-sm" role="status">Memuat simulasi...</p>}>
              <StandardErrorLab />
            </Suspense>
          </section>
        )}

        {topic === 'Statistik Deskriptif' && (
          <section aria-labelledby="statistik-descriptive-lab-heading" className="border-t py-6" id="statistic-descriptive-lab">
            <div className="mb-4">
              <span className="text-[10px] font-bold tracking-[0.12em] text-muted-foreground">COBA SENDIRI</span>
              <h3 className="mt-1" id="interval-kepercayaan-lab-heading">Laboratorium Statistic Descriptive interaktif</h3>
              <p className="mt-2">Ubah parameter kurva, bandingkan bentuk distribusi, jalankan simulasi rata-rata sampel, dan uji pemahaman.</p> 
            </div>
            <Suspense fallback={<p className="rounded-xl border bg-muted/40 p-4 text-sm" role="status">Memuat simulasi...</p>}>
              <StatisticDescriptiveLab />
            </Suspense>
          </section>
        )}

        {topic === 'Uji Chi-kuadrat' && (
          <section aria-labelledby="uji-chi-kuadrat-lab-heading" className="border-t py-6" id="uji-chi-kuadrat-lab">
            <div className="mb-4">
              <span className="text-[10px] font-bold tracking-[0.12em] text-muted-foreground">COBA SENDIRI</span>
              <h3 className="mt-1" id="interval-kepercayaan-lab-heading">Laboratorium Uji Chi-kuadrat interaktif</h3>
              <p className="mt-2">Ubah parameter kurva, bandingkan bentuk distribusi, jalankan simulasi rata-rata sampel, dan uji pemahaman.</p> 
            </div>
            <Suspense fallback={<p className="rounded-xl border bg-muted/40 p-4 text-sm" role="status">Memuat simulasi...</p>}>
              <ChiSquareLab />
            </Suspense>
          </section>
        )}

        {topic === 'Uji Hipotesis' && (
          <section aria-labelledby="hypothesis-test-lab-heading" className="border-t py-6" id="hypothesis-test-lab">
            <div className="mb-4">
              <span className="text-[10px] font-bold tracking-[0.12em] text-muted-foreground">COBA SENDIRI</span>
              <h3 className="mt-1" id="interval-kepercayaan-lab-heading">Laboratorium Uji Hipotesis interaktif</h3>
              <p className="mt-2">Ubah parameter kurva, bandingkan bentuk distribusi, jalankan simulasi rata-rata sampel, dan uji pemahaman.</p> 
            </div>
            <Suspense fallback={<p className="rounded-xl border bg-muted/40 p-4 text-sm" role="status">Memuat simulasi...</p>}>
              <HypothesisTestLab />
            </Suspense>
          </section>
        )}

        {topic === 'Uji-t' && (
          <section aria-labelledby="t-test-lab-heading" className="border-t py-6" id="t-test-lab">
            <div className="mb-4">
              <span className="text-[10px] font-bold tracking-[0.12em] text-muted-foreground">COBA SENDIRI</span>
              <h3 className="mt-1" id="t-test-lab-heading">Laboratorium Uji T interaktif</h3>
              <p className="mt-2">Ubah parameter kurva, bandingkan bentuk distribusi, jalankan simulasi rata-rata sampel, dan uji pemahaman.</p> 
            </div>
            <Suspense fallback={<p className="rounded-xl border bg-muted/40 p-4 text-sm" role="status">Memuat simulasi...</p>}>
              <TTestLab />
            </Suspense>
          </section>
        )}

        {topic === 'ANOVA' && (
          <section aria-labelledby="anova-lab-heading" className="border-t py-6" id="anova-lab">
            <div className="mb-4">
              <span className="text-[10px] font-bold tracking-[0.12em] text-muted-foreground">COBA SENDIRI</span>
              <h3 className="mt-1" id="anova-lab-heading">Laboratorium Uji T interaktif</h3>
              <p className="mt-2">Ubah parameter kurva, bandingkan bentuk distribusi, jalankan simulasi rata-rata sampel, dan uji pemahaman.</p> 
            </div>
            <Suspense fallback={<p className="rounded-xl border bg-muted/40 p-4 text-sm" role="status">Memuat simulasi...</p>}>
              <AnovaLab />
            </Suspense>
          </section>
        )}

        {topic === 'Analisis Multivariabel' && (
          <section aria-labelledby="multivariable-analysis-lab-heading" className="border-t py-6" id="multivariable-analysis-lab">
            <div className="mb-4">
              <span className="text-[10px] font-bold tracking-[0.12em] text-muted-foreground">COBA SENDIRI</span>
              <h3 className="mt-1" id="multivariable-analysis-lab-heading">Laboratorium Uji T interaktif</h3>
              <p className="mt-2">Ubah parameter kurva, bandingkan bentuk distribusi, jalankan simulasi rata-rata sampel, dan uji pemahaman.</p> 
            </div>
            <Suspense fallback={<p className="rounded-xl border bg-muted/40 p-4 text-sm" role="status">Memuat simulasi...</p>}>
              <MultivariableLab />
            </Suspense>
          </section>
        )}

        {topic === 'Asosiasi Antarvariabel Kategorik' && (
          <section aria-labelledby="associate-2-categorical-lab-heading" className="border-t py-6" id="associate-2-categorical-lab">
            <div className="mb-4">
              <span className="text-[10px] font-bold tracking-[0.12em] text-muted-foreground">COBA SENDIRI</span>
              <h3 className="mt-1" id="associate-2-categorical-lab-heading">Laboratorium Uji T interaktif</h3>
              <p className="mt-2">Ubah parameter kurva, bandingkan bentuk distribusi, jalankan simulasi rata-rata sampel, dan uji pemahaman.</p> 
            </div>
            <Suspense fallback={<p className="rounded-xl border bg-muted/40 p-4 text-sm" role="status">Memuat simulasi...</p>}>
              <CategoricalAssociationLab />
            </Suspense>
          </section>
        )}
        <section aria-labelledby="biostatistics-quiz-title" className="border-t py-6" id="biostatistics-quiz">
          <div className="mb-4 flex items-start gap-3">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-amber-100 font-heading text-sm text-amber-900">?</span>
            <div>
              <span className="text-[10px] font-bold tracking-[0.12em] text-muted-foreground">BERHENTI SEJENAK DAN INGAT KEMBALI</span>
              <h3 className="mt-1" id="biostatistics-quiz-title">Uji pemahaman singkat</h3>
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
                      onClick={() => setAnswerState({ topic, answer: option })}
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
            <strong>Catatan interpretasi:</strong> Rumus dan contoh pada materi ini membantu belajar konsep. Analisis penelitian nyata perlu mempertimbangkan desain, asumsi, kualitas data, perangkat lunak, serta konsultasi statistik bila dibutuhkan.
          </p>
        </aside>

        <section aria-labelledby="biostatistics-takeaways-title" className="my-5 rounded-xl border border-sky-100 bg-sky-50/60 p-4 sm:p-5">
          <h3 className="flex items-center gap-2 text-lg" id="biostatistics-takeaways-title"><Check className="size-5 text-sky-700" /> Poin-poin utama</h3>
          <ul className="mt-3 space-y-2">
            {lesson.takeaways.map((takeaway) => (
              <li className="flex items-start gap-2" key={takeaway}>
                <Check className="mt-1 size-4 shrink-0 text-sky-700" />
                <span>{takeaway}</span>
              </li>
            ))}
          </ul>
        </section>

        <footer className="border-t py-6">
          <h3 className="text-lg">Bacaan lanjutan</h3>
          <p className="mb-3 mt-2 text-xs leading-relaxed">Sumber berikut membantu memperdalam dasar statistik dan pelaporan penelitian kesehatan.</p>
          <ul className="space-y-3 text-xs leading-relaxed">
            <li>
              <a className="font-medium text-emerald-800 underline-offset-2 hover:underline" href="https://www.equator-network.org/" rel="noreferrer" target="_blank">
                EQUATOR Network
              </a>
              <span> — panduan pelaporan penelitian kesehatan.</span>
            </li>
            <li>
              <a className="font-medium text-emerald-800 underline-offset-2 hover:underline" href="https://www.cdc.gov/csels/dsepd/ss1978/index.html" rel="noreferrer" target="_blank">
                CDC, Principles of Epidemiology in Public Health Practice
              </a>
              <span> — materi dasar epidemiologi dan ukuran kesehatan masyarakat.</span>
            </li>
          </ul>
          <Button asChild className="mt-4 h-auto p-0 text-emerald-800" variant="link">
            <a href="#biostatistics-objectives">Kembali ke tujuan pembelajaran <ArrowRight /></a>
          </Button>
        </footer>
      </div>
    </article>
  )
}
