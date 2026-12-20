import { useState } from 'react'

const paperSections = [
  {
    name: 'Title',
    question: 'Penelitian tentang apa?',
    color: '#475569',
    description:
      'Menggambarkan topik, variabel utama, populasi, dan bila relevan, desain penelitian.',
    contents: [
      'Topik penelitian',
      'Variabel utama',
      'Populasi penelitian',
    ],
    example:
      'Association Between Caregiving Time and Physical Activity Among Older Women',
  },
  {
    name: 'Abstract',
    question: 'Apa ringkasan penelitiannya?',
    color: '#64748b',
    description:
      'Memberikan gambaran singkat mengenai keseluruhan penelitian.',
    contents: [
      'Objective',
      'Methods',
      'Results',
      'Conclusion',
    ],
    example:
      'This study examined the association between caregiving time and low physical activity among older women.',
  },
  {
    name: 'Introduction',
    question: 'Why? — Mengapa?',
    color: '#2563eb',
    description:
      'Menjelaskan alasan penelitian dilakukan dan pertanyaan yang ingin dijawab.',
    contents: [
      'Background',
      'Previous studies',
      'Research gap',
      'Research objective',
    ],
    example:
      'This study aimed to examine the association between caregiving time and physical activity among older women.',
  },
  {
    name: 'Methods',
    question: 'How? — Bagaimana?',
    color: '#0d9488',
    description:
      'Menjelaskan bagaimana data dikumpulkan, diukur, dan dianalisis.',
    contents: [
      'Study design',
      'Study population',
      'Data collection',
      'Variable measurement',
      'Statistical analysis',
      'Ethical considerations',
    ],
    example:
      'A cross-sectional study was conducted among 200 older women.',
  },
  {
    name: 'Results',
    question: 'What was found?',
    color: '#d97706',
    description:
      'Menyajikan temuan penelitian berdasarkan data.',
    contents: [
      'Participant characteristics',
      'Descriptive statistics',
      'Main findings',
      'Tables and figures',
      'Effect estimates',
    ],
    example:
      'The prevalence of low physical activity was 40% and 25% in the respective groups, with a crude prevalence ratio of 1.60.',
  },
  {
    name: 'Discussion',
    question: 'What does it mean?',
    color: '#9333ea',
    description:
      'Menjelaskan makna, kemungkinan penjelasan, dan batas temuan penelitian.',
    contents: [
      'Main findings',
      'Comparison with previous studies',
      'Possible explanations',
      'Strengths and limitations',
      'Implications',
    ],
    example:
      'Time constraints may partly explain the observed association, although causal relationships cannot be established from this study alone.',
  },
  {
    name: 'Conclusion',
    question: 'Apa jawaban akhirnya?',
    color: '#059669',
    description:
      'Memberikan jawaban akhir yang sesuai dengan tujuan dan kekuatan bukti.',
    contents: [
      'Answer to the research objective',
      'Main finding',
      'Appropriate interpretation',
    ],
    example:
      'Longer caregiving time was associated with a higher prevalence of low physical activity.',
  },
  {
    name: 'References',
    question: 'Apa sumber buktinya?',
    color: '#64748b',
    description:
      'Mencantumkan sumber ilmiah yang dirujuk dalam artikel.',
    contents: [
      'Journal articles',
      'Books',
      'Scientific reports',
      'Relevant guidelines',
    ],
    example:
      'Author AA, Author BB. Article title. Journal Name. Year;Volume:Pages.',
  },
]

const panel =
  'rounded-2xl border border-slate-200 bg-white p-5 sm:p-6'

const primaryButton =
  'rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-700'

/* =====================================================
   1. SCIENTIFIC PAPER ANATOMY
===================================================== */

function PaperAnatomy() {
  const [activeIndex, setActiveIndex] = useState(2)

  const active = paperSections[activeIndex]

  return (
    <section className={panel}>
      <h2 className="text-xl font-bold text-slate-900">
        Scientific Paper Anatomy
      </h2>

      <p className="mt-1 text-sm text-slate-500">
        Pilih bagian artikel untuk melihat fungsi dan isinya.
      </p>

      <div className="mt-6 grid gap-5 lg:grid-cols-[220px_minmax(0,1fr)]">

        {/* Struktur artikel */}
        <div className="space-y-2 rounded-xl bg-slate-100 p-3">
          {paperSections.map((section, index) => {
            const isActive = index === activeIndex

            return (
              <button
                key={section.name}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveIndex(index)}
                style={{
                  borderColor: isActive
                    ? section.color
                    : '#e2e8f0',
                  backgroundColor: isActive
                    ? `${section.color}12`
                    : '#ffffff',
                }}
                className="flex w-full items-center gap-3 rounded-lg border p-3 text-left transition hover:shadow-sm"
              >
                <span
                  className="h-9 w-1.5 shrink-0 rounded-full"
                  style={{ backgroundColor: section.color }}
                />

                <span>
                  <span className="block text-sm font-semibold text-slate-800">
                    {section.name}
                  </span>

                  <span className="block text-xs text-slate-500">
                    {section.question}
                  </span>
                </span>
              </button>
            )
          })}
        </div>

        {/* Detail bagian yang dipilih */}
        <div
          className="rounded-2xl border p-5 sm:p-6"
          style={{
            borderColor: `${active.color}55`,
            backgroundColor: `${active.color}08`,
          }}
        >
          <div
            className="inline-block rounded-full px-3 py-1 text-sm font-medium"
            style={{
              color: active.color,
              backgroundColor: `${active.color}15`,
            }}
          >
            {active.question}
          </div>

          <h3
            className="mt-4 text-3xl font-bold"
            style={{ color: active.color }}
          >
            {active.name}
          </h3>

          <p className="mt-3 leading-relaxed text-slate-700">
            {active.description}
          </p>

          <h4 className="mb-3 mt-6 font-semibold text-slate-900">
            Informasi yang dapat ditemukan
          </h4>

          <div className="grid gap-2 sm:grid-cols-2">
            {active.contents.map((content) => (
              <div
                key={content}
                className="flex items-center gap-2 rounded-lg border border-slate-100 bg-white p-3 text-sm"
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: active.color }}
                />

                {content}
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-xl border border-slate-200 bg-white p-4">
            <p className="text-xs font-semibold text-slate-500">
              CONTOH PENULISAN
            </p>

            <p className="mt-2 leading-relaxed text-slate-800">
              {active.example}
            </p>
          </div>

          <div className="mt-6 flex justify-between gap-2">
            <button
              type="button"
              disabled={activeIndex === 0}
              onClick={() => setActiveIndex((i) => i - 1)}
              className="rounded-lg border px-4 py-2 text-sm disabled:opacity-30"
            >
              Sebelumnya
            </button>

            <button
              type="button"
              disabled={activeIndex === paperSections.length - 1}
              onClick={() => setActiveIndex((i) => i + 1)}
              className={`${primaryButton} disabled:opacity-30`}
            >
              Berikutnya
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

/* =====================================================
   2. INTRODUCTION FUNNEL
===================================================== */

const funnelStages = [
  {
    name: 'Background',
    width: '100%',
    color: '#dbeafe',
    textColor: '#1e40af',
    text: 'Aktivitas fisik pada perempuan lansia',
    explanation:
      'Perkenalkan masalah umum yang menjadi konteks penelitian.',
  },
  {
    name: 'Research Focus',
    width: '88%',
    color: '#93c5fd',
    textColor: '#1e3a8a',
    text: 'Caregiving dan aktivitas fisik',
    explanation:
      'Persempit masalah menuju variabel yang akan diteliti.',
  },
  {
    name: 'Research Gap',
    width: '76%',
    color: '#3b82f6',
    textColor: '#ffffff',
    text: 'Apa yang masih belum diketahui?',
    explanation:
      'Identifikasi ketidakpastian penting berdasarkan tinjauan literatur.',
  },
  {
    name: 'Objective',
    width: '64%',
    color: '#1d4ed8',
    textColor: '#ffffff',
    text: 'Pertanyaan penelitian spesifik',
    explanation:
      'Nyatakan tujuan penelitian yang langsung menjawab research gap.',
  },
]

function IntroductionFunnel() {
  const [activeIndex, setActiveIndex] = useState(0)

  const current = funnelStages[activeIndex]

  return (
    <section className={panel}>
      <h2 className="text-xl font-bold">
        Introduction Funnel
      </h2>

      <p className="mt-1 text-sm text-slate-500">
        Dari masalah umum menuju tujuan yang spesifik.
      </p>

      <div className="mt-6 space-y-2">
        {funnelStages.map((stage, index) => (
          <button
            key={stage.name}
            type="button"
            aria-pressed={activeIndex === index}
            onClick={() => setActiveIndex(index)}
            className="mx-auto block min-h-20 rounded-xl p-3 text-center transition hover:brightness-95"
            style={{
              width: stage.width,
              backgroundColor: stage.color,
              color: stage.textColor,
              outline:
                activeIndex === index
                  ? '2px solid #2563eb'
                  : 'none',
              outlineOffset: '3px',
            }}
          >
            <p className="font-bold">{stage.name}</p>

            <p className="mt-1 text-xs sm:text-sm">
              {stage.text}
            </p>
          </button>
        ))}
      </div>

      <div className="mt-6 rounded-xl bg-blue-50 p-4">
        <h3 className="font-semibold text-blue-900">
          {current.name}
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-blue-800">
          {current.explanation}
        </p>
      </div>
    </section>
  )
}

/* =====================================================
   3. RESULTS VS DISCUSSION
===================================================== */

function ResultsDiscussionComparison() {
  const [mode, setMode] = useState<
    'results' | 'discussion'
  >('results')

  const groups = [
    {
      name: 'Caregiving ≥ 4 jam/hari',
      cases: 40,
      total: 100,
      color: '#d97706',
    },
    {
      name: 'Caregiving < 4 jam/hari',
      cases: 25,
      total: 100,
      color: '#0d9488',
    },
  ]

  const prevalenceA = groups[0].cases / groups[0].total
  const prevalenceB = groups[1].cases / groups[1].total

  const prevalenceRatio = prevalenceA / prevalenceB
  const difference = (prevalenceA - prevalenceB) * 100

  return (
    <section className={panel}>
      <h2 className="text-xl font-bold">
        Results vs Discussion
      </h2>

      <p className="mt-1 text-sm text-slate-500">
        Data yang sama, tetapi fungsi penulisan berbeda.
      </p>

      <div className="mt-5 flex gap-2 rounded-xl bg-slate-100 p-1">
        {(['results', 'discussion'] as const).map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={mode === item}
            onClick={() => setMode(item)}
            className={`flex-1 rounded-lg px-4 py-2.5 text-sm font-semibold capitalize transition ${
              mode === item
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-500'
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="mt-6">
        <p className="mb-5 font-semibold text-slate-800">
          Prevalensi aktivitas fisik rendah
        </p>

        <div className="space-y-5">
          {groups.map((group) => {
            const percent =
              (group.cases / group.total) * 100

            return (
              <div key={group.name}>
                <div className="mb-2 flex items-center justify-between gap-2">
                  <p className="text-sm font-medium">
                    {group.name}
                  </p>

                  <span
                    className="text-lg font-bold"
                    style={{ color: group.color }}
                  >
                    {percent}%
                  </span>
                </div>

                <div className="h-9 overflow-hidden rounded-lg bg-slate-100">
                  <div
                    className="h-full rounded-lg transition-all duration-500"
                    style={{
                      width: `${percent}%`,
                      backgroundColor: group.color,
                    }}
                  />
                </div>

                <p className="mt-1 text-xs text-slate-500">
                  {group.cases} dari {group.total} peserta
                </p>
              </div>
            )
          })}
        </div>

        <div className="mt-3 flex justify-between text-xs text-slate-400">
          <span>0%</span>
          <span>25%</span>
          <span>50%</span>
          <span>75%</span>
          <span>100%</span>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3">
          <div className="rounded-xl bg-blue-50 p-4">
            <p className="text-xs text-blue-700">
              Prevalence Ratio kasar
            </p>

            <p className="mt-2 text-3xl font-bold text-blue-900">
              {prevalenceRatio.toFixed(2)}
            </p>
          </div>

          <div className="rounded-xl bg-teal-50 p-4">
            <p className="text-xs text-teal-700">
              Selisih prevalensi
            </p>

            <p className="mt-2 text-2xl font-bold text-teal-900">
              {difference} poin persen
            </p>
          </div>
        </div>

        {mode === 'results' ? (
          <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-5">
            <h3 className="font-bold text-amber-900">
              Results — Apa yang ditemukan?
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-amber-900">
              Prevalensi aktivitas fisik rendah adalah 40%
              pada kelompok caregiving minimal 4 jam per hari
              dan 25% pada kelompok kurang dari 4 jam per hari.
              Prevalence ratio kasarnya adalah 1,60.
            </p>

            <p className="mt-3 text-xs text-amber-700">
              Angka disampaikan tanpa menyatakan penyebabnya.
            </p>
          </div>
        ) : (
          <div className="mt-5 rounded-xl border border-purple-200 bg-purple-50 p-5">
            <h3 className="font-bold text-purple-900">
              Discussion — Apa artinya?
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-purple-900">
              Aktivitas fisik rendah ditemukan lebih sering
              pada kelompok caregiving yang lebih lama.
              Keterbatasan waktu mungkin menjelaskan sebagian
              hubungan ini, tetapi faktor lain seperti kondisi
              kesehatan dan karakteristik peserta juga perlu
              dipertimbangkan.
            </p>

            <p className="mt-3 text-xs text-purple-700">
              Desain potong lintang tidak cukup untuk
              memastikan hubungan sebab-akibat.
            </p>
          </div>
        )}

        <p className="mt-4 text-xs text-slate-400">
          Data hipotetis. Estimasi kasar belum mengendalikan
          faktor perancu. Laporan penelitian lengkap juga
          perlu menyajikan ketidakpastian estimasi.
        </p>
      </div>
    </section>
  )
}

/* =====================================================
   4. IMRAD CONSISTENCY CHECKER
===================================================== */

function PaperConsistencyChecker() {
  const [consistent, setConsistent] = useState(true)

  const steps = [
    {
      name: 'Introduction',
      color: '#2563eb',
      text: 'Mengetahui hubungan caregiving dengan aktivitas fisik.',
    },
    {
      name: 'Methods',
      color: '#0d9488',
      text: consistent
        ? 'Mengukur caregiving dan aktivitas fisik.'
        : 'Hanya mengukur konsumsi makanan.',
    },
    {
      name: 'Results',
      color: '#d97706',
      text: consistent
        ? 'Melaporkan prevalensi dan asosiasi aktivitas fisik.'
        : 'Melaporkan rata-rata konsumsi energi.',
    },
    {
      name: 'Discussion',
      color: '#9333ea',
      text: consistent
        ? 'Menjelaskan asosiasi dan keterbatasan penelitian.'
        : 'Menjelaskan hubungan dengan aktivitas fisik tanpa data aktivitas fisik.',
    },
    {
      name: 'Conclusion',
      color: '#059669',
      text: consistent
        ? 'Caregiving berhubungan dengan aktivitas fisik rendah.'
        : 'Caregiving menyebabkan penurunan aktivitas fisik.',
    },
  ]

  return (
    <section className={panel}>
      <h2 className="text-xl font-bold">
        IMRaD Consistency Checker
      </h2>

      <p className="mt-1 text-sm text-slate-500">
        Bandingkan artikel yang konsisten dan tidak konsisten.
      </p>

      <div className="mt-5 grid grid-cols-2 gap-3">
        <button
          type="button"
          aria-pressed={consistent}
          onClick={() => setConsistent(true)}
          className={`rounded-xl border p-3 text-sm font-semibold ${
            consistent
              ? 'border-emerald-300 bg-emerald-50 text-emerald-700'
              : 'border-slate-200 text-slate-500'
          }`}
        >
          Alur konsisten
        </button>

        <button
          type="button"
          aria-pressed={!consistent}
          onClick={() => setConsistent(false)}
          className={`rounded-xl border p-3 text-sm font-semibold ${
            !consistent
              ? 'border-red-300 bg-red-50 text-red-700'
              : 'border-slate-200 text-slate-500'
          }`}
        >
          Alur bermasalah
        </button>
      </div>

      <div className="mt-6">
        {steps.map((step, index) => {
          const problematic = !consistent && index > 0

          return (
            <div key={step.name}>
              <div className="flex gap-4">
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-bold text-white"
                  style={{
                    backgroundColor: problematic
                      ? '#dc2626'
                      : step.color,
                  }}
                >
                  {problematic ? '!' : index + 1}
                </div>

                <div
                  className={`flex-1 rounded-xl border p-4 ${
                    problematic
                      ? 'border-red-200 bg-red-50'
                      : 'border-slate-200 bg-slate-50'
                  }`}
                >
                  <h3 className="font-semibold">
                    {step.name}
                  </h3>

                  <p className="mt-1 text-sm text-slate-700">
                    {step.text}
                  </p>
                </div>
              </div>

              {index < steps.length - 1 && (
                <div
                  className={`ml-[19px] h-6 w-0.5 ${
                    problematic
                      ? 'bg-red-300'
                      : 'bg-slate-300'
                  }`}
                />
              )}
            </div>
          )
        })}
      </div>

      <div
        role="status"
        className={`mt-5 rounded-xl p-4 ${
          consistent
            ? 'bg-emerald-50 text-emerald-900'
            : 'bg-red-50 text-red-900'
        }`}
      >
        <p className="font-bold">
          {consistent
            ? 'Alur penelitian konsisten'
            : 'Alur logika penelitian terputus'}
        </p>

        <p className="mt-2 text-sm leading-relaxed">
          {consistent
            ? 'Tujuan, metode, hasil, dan kesimpulan menjawab pertanyaan yang sama.'
            : 'Variabel outcome pada tujuan tidak diukur. Akibatnya, data tidak dapat menjawab tujuan penelitian dan kesimpulan tidak didukung oleh hasil.'}
        </p>
      </div>
    </section>
  )
}

/* =====================================================
   5. INTERACTIVE PAPER SECTION QUIZ
===================================================== */

const quizQuestions = [
  {
    sentence:
      'This study aimed to examine the association between caregiving time and physical activity.',
    answer: 'Introduction',
    explanation:
      'Kalimat ini menyatakan tujuan penelitian.',
  },
  {
    sentence:
      'Participants were recruited from three community centers.',
    answer: 'Methods',
    explanation:
      'Kalimat ini menjelaskan proses perekrutan peserta.',
  },
  {
    sentence:
      'The crude prevalence ratio was 1.60.',
    answer: 'Results',
    explanation:
      'Kalimat ini melaporkan hasil analisis statistik.',
  },
  {
    sentence:
      'Recall bias may have affected the measurement of physical activity.',
    answer: 'Discussion',
    explanation:
      'Kalimat ini membahas keterbatasan pengukuran penelitian.',
  },
  {
    sentence:
      'Further longitudinal studies are needed to clarify the temporal relationship.',
    answer: 'Discussion',
    explanation:
      'Kalimat ini memberikan rekomendasi penelitian lanjutan berdasarkan keterbatasan desain.',
  },
]

function PaperSectionQuiz() {
  const [index, setIndex] = useState(0)
  const [selected, setSelected] = useState<string | null>(null)
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)

  const current = quizQuestions[index]

  const options = [
    'Introduction',
    'Methods',
    'Results',
    'Discussion',
  ]

  function selectAnswer(option: string) {
    if (selected !== null) return

    setSelected(option)

    if (option === current.answer) {
      setScore((previous) => previous + 1)
    }
  }

  function nextQuestion() {
    if (index === quizQuestions.length - 1) {
      setFinished(true)
      return
    }

    setIndex((previous) => previous + 1)
    setSelected(null)
  }

  function resetQuiz() {
    setIndex(0)
    setScore(0)
    setSelected(null)
    setFinished(false)
  }

  if (finished) {
    const percentage =
      (score / quizQuestions.length) * 100

    return (
      <section className={`${panel} text-center`}>
        <h2 className="text-xl font-bold">
          Hasil latihan
        </h2>

        <div className="mx-auto my-6 flex h-32 w-32 flex-col items-center justify-center rounded-full border-8 border-emerald-100 bg-emerald-50">
          <span className="text-4xl font-bold text-emerald-700">
            {percentage}%
          </span>

          <span className="text-sm text-emerald-600">
            {score}/{quizQuestions.length} benar
          </span>
        </div>

        <p className="text-slate-600">
          {percentage === 100
            ? 'Bagus! Kamu berhasil mengidentifikasi fungsi setiap bagian artikel.'
            : 'Pelajari kembali fungsi IMRaD, kemudian ulangi latihan.'}
        </p>

        <button
          type="button"
          onClick={resetQuiz}
          className={`${primaryButton} mt-5`}
        >
          Ulangi latihan
        </button>
      </section>
    )
  }

  return (
    <section className={panel}>
      <h2 className="text-xl font-bold">
        Identify the Paper Section
      </h2>

      <p className="mt-1 text-sm text-slate-500">
        Tentukan bagian artikel yang paling sesuai.
      </p>

      <div className="mt-5 flex justify-between text-sm">
        <span className="text-slate-500">
          Soal {index + 1} dari {quizQuestions.length}
        </span>

        <span className="font-semibold text-emerald-700">
          Skor: {score}
        </span>
      </div>

      <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100">
        <div
          className="h-full rounded-full bg-blue-500 transition-all"
          style={{
            width: `${((index + 1) / quizQuestions.length) * 100}%`,
          }}
        />
      </div>

      <div className="mt-5 rounded-xl bg-slate-100 p-5">
        <p className="font-medium leading-relaxed text-slate-800">
          "{current.sentence}"
        </p>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {options.map((option) => {
          const answered = selected !== null
          const correct = answered && option === current.answer
          const wrong = answered && selected === option && !correct

          return (
            <button
              key={option}
              type="button"
              disabled={answered}
              onClick={() => selectAnswer(option)}
              className={`rounded-xl border p-4 text-left text-sm font-semibold transition ${
                correct
                  ? 'border-emerald-400 bg-emerald-50 text-emerald-800'
                  : wrong
                    ? 'border-red-400 bg-red-50 text-red-800'
                    : 'border-slate-200 bg-white hover:border-blue-400 hover:bg-blue-50'
              }`}
            >
              {option}
              {correct && ' ✓'}
              {wrong && ' ✕'}
            </button>
          )
        })}
      </div>

      {selected && (
        <div className="mt-5">
          <div
            role="status"
            className={`rounded-xl p-4 ${
              selected === current.answer
                ? 'bg-emerald-50 text-emerald-900'
                : 'bg-red-50 text-red-900'
            }`}
          >
            <p className="font-bold">
              {selected === current.answer
                ? 'Jawaban benar!'
                : `Jawaban yang tepat: ${current.answer}`}
            </p>

            <p className="mt-2 text-sm">
              {current.explanation}
            </p>
          </div>

          <button
            type="button"
            onClick={nextQuestion}
            className={`${primaryButton} mt-4 w-full`}
          >
            {index === quizQuestions.length - 1
              ? 'Lihat hasil'
              : 'Soal berikutnya'}
          </button>
        </div>
      )}
    </section>
  )
}

/* =====================================================
   6. REPORTING GUIDELINE GUIDE
===================================================== */

const reportingGuidelines = [
  {
    design: 'Cross-sectional Study',
    guideline: 'STROBE',
    description:
      'Studi observasional yang mengukur variabel pada suatu periode.',
    url: 'https://www.strobe-statement.org/',
  },
  {
    design: 'Cohort Study',
    guideline: 'STROBE',
    description:
      'Studi observasional yang mengikuti peserta dari waktu ke waktu.',
    url: 'https://www.strobe-statement.org/',
  },
  {
    design: 'Case-Control Study',
    guideline: 'STROBE',
    description:
      'Studi yang membandingkan riwayat paparan antara kasus dan kontrol.',
    url: 'https://www.strobe-statement.org/',
  },
  {
    design: 'Randomized Controlled Trial',
    guideline: 'CONSORT',
    description:
      'Penelitian intervensi dengan alokasi kelompok secara acak.',
    url: 'https://www.consort-statement.org/',
  },
  {
    design: 'Systematic Review',
    guideline: 'PRISMA',
    description:
      'Tinjauan bukti ilmiah menggunakan proses yang sistematis.',
    url: 'https://www.prisma-statement.org/',
  },
]

function ReportingGuidelineGuide() {
  const [selectedIndex, setSelectedIndex] = useState(0)

  const active = reportingGuidelines[selectedIndex]

  return (
    <section className={panel}>
      <h2 className="text-xl font-bold">
        Reporting Guideline Guide
      </h2>

      <p className="mt-1 text-sm text-slate-500">
        Pilih desain penelitian untuk mengenali panduan
        pelaporan yang relevan.
      </p>

      <div className="mt-5">
        <label
          htmlFor="paper-study-design"
          className="mb-2 block text-sm font-semibold"
        >
          Desain penelitian
        </label>

        <select
          id="paper-study-design"
          value={selectedIndex}
          onChange={(event) =>
            setSelectedIndex(Number(event.target.value))
          }
          className="w-full rounded-xl border border-slate-200 bg-white p-3 text-sm"
        >
          {reportingGuidelines.map((item, index) => (
            <option key={item.design} value={index}>
              {item.design}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-5 rounded-xl border border-blue-100 bg-blue-50 p-5">
        <p className="text-sm text-blue-700">
          Panduan yang relevan
        </p>

        <h3 className="mt-2 text-3xl font-bold text-blue-900">
          {active.guideline}
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-blue-900">
          {active.description}
        </p>

        <a
          href={active.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
        >
          Buka panduan pelaporan ↗
        </a>
      </div>

      <p className="mt-4 text-xs leading-relaxed text-slate-500">
        Panduan pelaporan membantu kelengkapan artikel,
        tetapi tidak menggantikan penilaian kualitas metode
        penelitian. Periksa juga ekstensi panduan dan
        ketentuan jurnal yang sesuai.
      </p>
    </section>
  )
}

/* =====================================================
   MAIN COMPONENT
===================================================== */

export default function ScientificPaperStructureVisuals() {
  return (
    <div className="space-y-6 text-slate-900">
      <header>
        <h2 className="text-2xl font-bold">
          Scientific Paper Learning Lab
        </h2>

        <p className="mt-2 text-sm leading-relaxed text-slate-500">
          Pelajari bagaimana sebuah penelitian disusun
          menjadi artikel ilmiah yang logis, transparan,
          dan dapat dipahami.
        </p>
      </header>

      <PaperAnatomy />

      <IntroductionFunnel />

      <ResultsDiscussionComparison />

      <PaperConsistencyChecker />

      <PaperSectionQuiz />

      <ReportingGuidelineGuide />
    </div>
  )
}