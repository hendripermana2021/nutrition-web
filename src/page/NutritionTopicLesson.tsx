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

import { lessons } from './lessons/nutrition'


type KnowledgeCheck = {
  question: string
  options: string[]
  answer: string
  explanation: string
}

const knowledgeChecks: Record<string, KnowledgeCheck> = {
  Micronutrients: {
    question: 'Pernyataan mana yang paling tepat tentang mikronutrien?',
    options: ['Dibutuhkan sedikit, tetapi tetap memiliki fungsi penting', 'Selalu menghasilkan energi dalam bentuk kalori', 'Hanya dibutuhkan ketika seseorang sedang sakit'],
    answer: 'Dibutuhkan sedikit, tetapi tetap memiliki fungsi penting',
    explanation: 'Vitamin dan mineral dibutuhkan dalam jumlah relatif kecil dan membantu banyak proses tubuh, tetapi tidak menyediakan kalori secara langsung.',
  },
  'Energy Balance': {
    question: 'Manakah yang termasuk komponen penggunaan energi tubuh?',
    options: ['Hanya olahraga terencana', 'Metabolisme istirahat, pencernaan, dan aktivitas', 'Hanya energi dari makanan'],
    answer: 'Metabolisme istirahat, pencernaan, dan aktivitas',
    explanation: 'Penggunaan energi mencakup fungsi dasar saat istirahat, energi untuk mencerna makanan, dan aktivitas fisik sehari-hari maupun olahraga.',
  },
  'Dietary Assessment': {
    question: 'Apa keterbatasan penting dari ingatan makan 24 jam yang hanya dilakukan sekali?',
    options: ['Tidak dapat mencatat minuman', 'Belum tentu menggambarkan kebiasaan makan jangka panjang', 'Hanya dapat digunakan pada anak-anak'],
    answer: 'Belum tentu menggambarkan kebiasaan makan jangka panjang',
    explanation: 'Satu hari dapat berbeda dari hari-hari lain. Pengukuran berulang atau metode lain mungkin diperlukan untuk memahami pola jangka panjang.',
  },
  'Dietary Habits': {
    question: 'Apa langkah awal yang membantu saat ingin memahami kebiasaan makan?',
    options: ['Mencari pemicu dan hambatan dalam rutinitas', 'Menyalahkan diri atas pilihan sebelumnya', 'Menghindari semua makanan favorit'],
    answer: 'Mencari pemicu dan hambatan dalam rutinitas',
    explanation: 'Mengamati situasi, rutinitas, dan hambatan membantu menemukan perubahan kecil yang realistis dan sesuai dengan kehidupan sehari-hari.',
  },
  'Nutritional Status': {
    question: 'Bagaimana sebaiknya hasil IMT dipahami?',
    options: ['Sebagai diagnosis yang lengkap untuk setiap individu', 'Sebagai salah satu alat skrining dengan keterbatasan', 'Sebagai pengganti riwayat kesehatan dan pemeriksaan'],
    answer: 'Sebagai salah satu alat skrining dengan keterbatasan',
    explanation: 'IMT tidak mengukur lemak tubuh atau kondisi kesehatan secara lengkap. Interpretasinya perlu mempertimbangkan konteks dan informasi lain.',
  },
  Malnutrition: {
    question: 'Manakah pernyataan yang benar tentang malnutrisi?',
    options: ['Hanya berarti kekurangan makanan', 'Dapat mencakup kekurangan dan kelebihan gizi', 'Selalu dapat diketahui dari penampilan saja'],
    answer: 'Dapat mencakup kekurangan dan kelebihan gizi',
    explanation: 'Malnutrisi adalah istilah luas yang dapat mencakup kekurangan energi atau zat gizi, kekurangan mikronutrien, serta kelebihan berat badan atau obesitas.',
  },
  'Nutrition and Aging': {
    question: 'Apa pendekatan yang tepat untuk membahas gizi pada lansia?',
    options: ['Menganggap kebutuhan semua lansia sama', 'Mempertimbangkan kesehatan, kemampuan makan, dan kondisi hidup tiap orang', 'Menganjurkan suplemen yang sama kepada semua orang'],
    answer: 'Mempertimbangkan kesehatan, kemampuan makan, dan kondisi hidup tiap orang',
    explanation: 'Proses penuaan dan kebutuhan gizi beragam. Kesehatan, obat, kemampuan mengunyah, preferensi, serta akses pangan perlu dipertimbangkan.',
  },
}

const glossaries: Record<string, { term: string; definition: string }[]> = {
  Micronutrients: [
    { term: 'Mikronutrien', definition: 'Vitamin dan mineral yang dibutuhkan dalam jumlah relatif kecil.' },
    { term: 'Fortifikasi', definition: 'Penambahan zat gizi tertentu ke dalam pangan.' },
    { term: 'Bioavailabilitas', definition: 'Bagian zat gizi yang dapat diserap dan digunakan tubuh.' },
  ],
  'Energy Balance': [
    { term: 'Metabolisme istirahat', definition: 'Energi yang digunakan untuk mempertahankan fungsi dasar tubuh saat istirahat.' },
    { term: 'Efek termik makanan', definition: 'Energi yang digunakan tubuh untuk mencerna dan memproses makanan.' },
    { term: 'Keseimbangan energi', definition: 'Hubungan antara energi yang masuk dan energi yang digunakan dalam suatu periode.' },
  ],
  'Dietary Assessment': [
    { term: 'Recall 24 jam', definition: 'Wawancara untuk mengingat semua makanan dan minuman yang dikonsumsi pada hari sebelumnya.' },
    { term: 'Kuesioner frekuensi makanan', definition: 'Alat untuk menanyakan seberapa sering kelompok pangan dikonsumsi dalam periode tertentu.' },
    { term: 'Bias', definition: 'Kesalahan sistematis yang dapat menggeser hasil pengukuran ke arah tertentu.' },
  ],
  'Dietary Habits': [
    { term: 'Kebiasaan makan', definition: 'Perilaku makan yang berulang, termasuk pilihan, waktu, tempat, dan cara makan.' },
    { term: 'Pemicu', definition: 'Situasi atau kondisi yang mendahului dan dapat memengaruhi suatu kebiasaan.' },
    { term: 'Lingkungan pangan', definition: 'Kondisi ketersediaan, keterjangkauan, dan kemudahan memperoleh pangan.' },
  ],
  'Nutritional Status': [
    { term: 'Antropometri', definition: 'Pengukuran dimensi tubuh, seperti berat, tinggi, atau lingkar tubuh.' },
    { term: 'Skrining', definition: 'Pemeriksaan awal untuk mengenali kemungkinan risiko yang perlu dinilai lebih lanjut.' },
    { term: 'IMT', definition: 'Indeks massa tubuh, yaitu berat badan dalam kilogram dibagi kuadrat tinggi badan dalam meter.' },
  ],
  Malnutrition: [
    { term: 'Malnutrisi', definition: 'Keadaan ketika asupan atau pemanfaatan zat gizi tidak sesuai kebutuhan.' },
    { term: 'Ketidakamanan pangan', definition: 'Keterbatasan akses yang konsisten terhadap pangan yang cukup dan sesuai.' },
    { term: 'Skrining gizi', definition: 'Proses awal untuk mengenali risiko masalah gizi dan kebutuhan evaluasi lanjutan.' },
  ],
  'Nutrition and Aging': [
    { term: 'Hidrasi', definition: 'Keadaan keseimbangan cairan tubuh.' },
    { term: 'Disfagia', definition: 'Kesulitan menelan yang memerlukan penilaian tenaga kesehatan.' },
    { term: 'Kepadatan tulang', definition: 'Ukuran jumlah mineral dalam tulang yang berkaitan dengan kekuatan tulang.' },
  ],
}

type NutritionTopicLessonProps = {
  topic: string
}

export default function NutritionTopicLesson({ topic }: NutritionTopicLessonProps) {
  const lesson = lessons.find((item) => item.topic === topic)
  const [answerState, setAnswerState] = useState<{ topic: string; answer: string } | null>(null)

  if (!lesson) return null

  const knowledgeCheck = knowledgeChecks[topic]
  const glossary = glossaries[topic]
  const selectedAnswer = answerState?.topic === topic ? answerState.answer : null

  function resetQuiz() {
    setAnswerState(null)
  }

  return (
    <article aria-labelledby="nutrition-topic-title" className="text-foreground">
      <header className="border-b pb-6">
        <div className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground">
          <Badge className="gap-1.5 bg-emerald-100 text-[10px] font-bold tracking-wide text-emerald-900" variant="secondary">
            <Sparkles size={13} /> MATERI PEMBELAJARAN DASAR
          </Badge>
          <span className="inline-flex items-center gap-1"><Clock3 size={14} /> 12–15 menit</span>
          <span className="inline-flex items-center gap-1"><BookOpen size={14} /> Konsep inti</span>
        </div>
        <h2 className="font-heading text-3xl font-normal leading-tight text-emerald-950 sm:text-4xl" id="nutrition-topic-title">
          {lesson.title}
        </h2>
        <p className="mt-2 text-xs font-medium text-emerald-800">{lesson.englishTitle}</p>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-muted-foreground">{lesson.introduction}</p>
        <nav aria-label="Bagian materi" className="mt-5 flex flex-wrap gap-2">
          <a className="rounded-full border bg-muted/50 px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-900" href="#nutrition-topic-objectives">Tujuan pembelajaran</a>
          {lesson.sections.map((section, index) => (
            <a
              className="rounded-full border bg-muted/50 px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-900"
              href={`#nutrition-topic-section-${index}`}
              key={section.title}
            >
              {section.title}
            </a>
          ))}
          <a className="rounded-full border bg-muted/50 px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-900" href="#nutrition-topic-quiz">Uji pemahaman</a>
        </nav>
      </header>

      <div className="mx-auto max-w-4xl pt-2 text-sm leading-7 text-muted-foreground [&_strong]:font-semibold [&_strong]:text-foreground [&_h3]:font-heading [&_h3]:text-xl [&_h3]:font-normal [&_h3]:leading-tight [&_h3]:text-foreground">
        <section aria-labelledby="nutrition-topic-objectives-title" className="py-6" id="nutrition-topic-objectives">
          <div className="mb-4 flex items-start gap-3">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-emerald-100 font-heading text-sm text-emerald-900">01</span>
            <div>
              <span className="text-[10px] font-bold tracking-[0.12em] text-muted-foreground">MULAI DARI GAMBARAN UMUM</span>
              <h3 className="mt-1" id="nutrition-topic-objectives-title">Tujuan pembelajaran</h3>
            </div>
          </div>
          <Card className="border-emerald-100 bg-emerald-50/40 ring-0">
            <CardContent className="p-4 sm:p-5">
              <p className="mb-3">Setelah mempelajari materi ini, Anda diharapkan mampu:</p>
              <ul className="grid gap-3 sm:grid-cols-2">
                {lesson.objectives.map((objective) => (
                  <li className="flex items-start gap-2 rounded-lg border border-emerald-100 bg-white p-3" key={objective}>
                    <Check className="mt-1 size-4 shrink-0 text-emerald-700" />
                    <span>{objective}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </section>

        <section aria-label="Peta materi" className="border-t py-6">
          <div className="mb-4 flex items-center gap-3">
            <span className="flex size-9 items-center justify-center rounded-lg bg-sky-100 text-sky-800"><Target size={18} /></span>
            <div>
              <span className="text-[10px] font-bold tracking-[0.12em] text-muted-foreground">IKUTI ALUR BELAJAR</span>
              <h3 className="mt-1">Peta materi</h3>
            </div>
          </div>
          <div className="grid gap-2 sm:grid-cols-2">
            {lesson.sections.map((section, index) => (
              <a
                className="group flex items-start gap-3 rounded-xl border bg-white p-3 transition-colors hover:border-emerald-200 hover:bg-emerald-50/50"
                href={`#nutrition-topic-section-${index}`}
                key={section.title}
              >
                <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-emerald-100 font-mono text-[10px] font-semibold text-emerald-900">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="flex-1 text-sm font-medium leading-snug text-foreground">{section.title}</span>
                <ArrowRight className="mt-0.5 size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
              </a>
            ))}
          </div>
        </section>

        <aside className="my-2 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50/70 p-4 text-amber-950">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-amber-100 text-amber-800"><Lightbulb size={18} /></span>
          <div>
            <strong className="block text-sm">Analogi sederhana</strong>
            <p className="mt-1">{lesson.analogy}</p>
          </div>
        </aside>

        {lesson.sections.map((section, index) => (
          <section aria-labelledby={`nutrition-topic-heading-${index}`} className="border-t py-6" id={`nutrition-topic-section-${index}`} key={section.title}>
            <div className="mb-4 flex items-start gap-3">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-emerald-100 font-heading text-sm text-emerald-900">
                {String(index + 2).padStart(2, '0')}
              </span>
              <div>
                <span className="text-[10px] font-bold tracking-[0.12em] text-muted-foreground">PELAJARI KONSEP</span>
                <h3 className="mt-1" id={`nutrition-topic-heading-${index}`}>{section.title}</h3>
              </div>
            </div>
            <Card className="ring-0">
              <CardContent className="space-y-3 p-4 sm:p-5">
                {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                {section.points && (
                  <ul className="grid gap-2 pt-1 sm:grid-cols-2">
                    {section.points.map((point) => (
                      <li className="flex items-start gap-2 rounded-lg bg-muted/50 p-3" key={point}>
                        <Sparkles className="mt-1 size-3.5 shrink-0 text-emerald-700" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {section.image && (
                  <figure className="my-4 space-y-2">
                    <img
                      src={section.image.src}
                      alt={section.image.alt}
                      className="w-full rounded-xl border object-cover"
                      loading="lazy"
                    />

                    {section.image.caption && (
                      <figcaption className="text-center text-xs leading-relaxed text-muted-foreground">
                        {section.image.caption}
                      </figcaption>
                    )}
                  </figure>
                )}

              </CardContent>
            </Card>
          </section>
        ))}

        <section aria-labelledby="nutrition-topic-example-title" className="border-t py-6">
          <div className="mb-4 flex items-start gap-3">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-sky-100 font-heading text-sm text-sky-900"><BookOpen size={16} /></span>
            <div>
              <span className="text-[10px] font-bold tracking-[0.12em] text-muted-foreground">HUBUNGKAN DENGAN KEHIDUPAN NYATA</span>
              <h3 className="mt-1" id="nutrition-topic-example-title">Contoh sehari-hari</h3>
            </div>
          </div>
          <Card className="border-sky-100 bg-sky-50/40 ring-0">
            <CardContent className="p-4 sm:p-5">
              <p>{lesson.example}</p>
            </CardContent>
          </Card>
        </section>

        {knowledgeCheck && (
          <section aria-labelledby="nutrition-topic-quiz-title" className="border-t py-6" id="nutrition-topic-quiz">
            <div className="mb-4 flex items-start gap-3">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-violet-100 font-heading text-sm text-violet-900">?</span>
              <div>
                <span className="text-[10px] font-bold tracking-[0.12em] text-muted-foreground">BERHENTI SEJENAK DAN INGAT KEMBALI</span>
                <h3 className="mt-1" id="nutrition-topic-quiz-title">Uji pemahaman singkat</h3>
              </div>
            </div>
            <Card className="ring-0">
              <CardContent className="p-4 sm:p-5">
                <p className="mb-4 font-medium text-foreground">{knowledgeCheck.question}</p>
                <div aria-label="Pilih satu jawaban" className="flex flex-col gap-2" role="group">
                  {knowledgeCheck.options.map((option) => {
                    const isSelected = selectedAnswer === option
                    const isCorrect = option === knowledgeCheck.answer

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
                    className={`mt-3 rounded-lg border p-3 text-sm leading-relaxed ${selectedAnswer === knowledgeCheck.answer ? 'border-emerald-200 bg-emerald-50 text-emerald-900' : 'border-rose-200 bg-rose-50 text-rose-900'}`}
                  >
                    {selectedAnswer === knowledgeCheck.answer ? 'Benar. ' : 'Belum tepat. '}
                    {knowledgeCheck.explanation}
                  </div>
                )}
                {selectedAnswer && (
                  <Button className="mt-2" onClick={resetQuiz} size="sm" variant="ghost">
                    Coba lagi <ArrowRight />
                  </Button>
                )}
              </CardContent>
            </Card>
          </section>
        )}

        {glossary && (
          <details className="my-4 rounded-xl border bg-white">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 [&::-webkit-details-marker]:hidden">
              <span className="inline-flex items-center gap-2 font-medium text-foreground"><BookOpen size={16} /> Istilah penting</span>
              <span className="text-xs text-muted-foreground">Buka glosarium</span>
            </summary>
            <dl className="divide-y border-t px-4 pb-2">
              {glossary.map((item) => (
                <div className="grid gap-1 py-3 sm:grid-cols-[190px_1fr]" key={item.term}>
                  <dt className="font-semibold text-foreground">{item.term}</dt>
                  <dd>{item.definition}</dd>
                </div>
              ))}
            </dl>
          </details>
        )}

        <aside className="my-5 flex items-start gap-3 rounded-xl border border-sky-200 bg-sky-50/70 p-4">
          <ShieldCheck className="mt-1 size-5 shrink-0 text-sky-800" />
          <p>
            <strong>Catatan kesehatan:</strong> Materi ini untuk pembelajaran umum, bukan diagnosis atau anjuran terapi individual. Kebutuhan gizi dan saran klinis perlu disesuaikan dengan kondisi masing-masing bersama tenaga kesehatan yang berkualifikasi.
          </p>
        </aside>

        <section aria-labelledby="nutrition-topic-takeaways" className="my-5 rounded-xl border border-emerald-100 bg-emerald-50/60 p-4 sm:p-5">
          <h3 className="flex items-center gap-2 text-lg" id="nutrition-topic-takeaways"><Check className="size-5 text-emerald-700" /> Poin-poin utama</h3>
          <ul className="mt-3 space-y-2">
            {lesson.takeaways.map((takeaway) => (
              <li className="flex items-start gap-2" key={takeaway}>
                <Check className="mt-1 size-4 shrink-0 text-emerald-700" />
                <span>{takeaway}</span>
              </li>
            ))}
          </ul>
        </section>

        <footer className="border-t py-6">
          <h3 className="text-lg">Bacaan lanjutan</h3>
          <p className="mb-3 mt-2 text-xs leading-relaxed">Sumber berikut dapat digunakan untuk memperdalam konsep. Materi ini tetap merupakan pengantar dan bukan pedoman klinis.</p>
          <ul className="space-y-3 text-xs leading-relaxed">
            <li>
              <a className="font-medium text-emerald-800 underline-offset-2 hover:underline" href="https://medlineplus.gov/nutrition.html" rel="noreferrer" target="_blank">
                MedlinePlus, Nutrition
              </a>
              <span> — pengenalan zat gizi dan informasi kesehatan terkait nutrisi.</span>
            </li>
            <li>
              <a className="font-medium text-emerald-800 underline-offset-2 hover:underline" href="https://www.who.int/news-room/fact-sheets/detail/healthy-diet" rel="noreferrer" target="_blank">
                Organisasi Kesehatan Dunia (WHO), Healthy diet
              </a>
              <span> — prinsip umum pola makan sehat.</span>
            </li>
          </ul>
          <Button asChild className="mt-4 h-auto p-0 text-emerald-800" variant="link">
            <a href="#nutrition-topic-objectives">Kembali ke tujuan pembelajaran <ArrowRight /></a>
          </Button>
        </footer>
      </div>
    </article>
  )
}
