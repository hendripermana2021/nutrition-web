import { useState } from 'react'

const panel =
  'rounded-2xl border border-slate-200 bg-white p-5 sm:p-6'

const inputStyle =
  'w-full rounded-xl border border-slate-200 bg-white p-3 text-sm focus:border-blue-400 focus:outline-none'

const primaryButton =
  'rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-700'

function SectionHeader({
  title,
  description,
}: {
  title: string
  description: string
}) {
  return (
    <header className="mb-5">
      <h2 className="text-xl font-bold text-slate-900">
        {title}
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-slate-500">
        {description}
      </p>
    </header>
  )
}

/* =====================================================
   HYPOTHETICAL LITERATURE DATASET
===================================================== */

type Theme =
  | 'Physical Activity'
  | 'Dietary Habits'
  | 'Time Constraints'

interface Study {
  id: string
  design: string
  sample: number
  theme: Theme
  population: string
  measurement: string
  result: string
  limitation: string
  color: string
}

const studies: Study[] = [
  {
    id: 'Study A',
    design: 'Cross-sectional',
    sample: 240,
    theme: 'Physical Activity',
    population: 'Perempuan lansia di perkotaan',
    measurement: 'Physical activity questionnaire',
    result: 'PR 1.55 (95% CI: 1.15–2.09)',
    limitation:
      'Self-report dan keterbatasan urutan waktu.',
    color: '#2563eb',
  },
  {
    id: 'Study B',
    design: 'Cross-sectional',
    sample: 180,
    theme: 'Physical Activity',
    population: 'Perempuan lansia di pedesaan',
    measurement: 'Accelerometer',
    result: 'PR 1.40 (95% CI: 0.92–2.13)',
    limitation:
      'Estimasi kurang presisi dan kemungkinan seleksi peserta.',
    color: '#2563eb',
  },
  {
    id: 'Study C',
    design: 'Cohort',
    sample: 320,
    theme: 'Physical Activity',
    population: 'Perempuan lansia tanpa outcome pada awal studi',
    measurement: 'Repeated physical activity assessment',
    result: 'RR 1.12 (95% CI: 0.85–1.48)',
    limitation:
      'Kemungkinan kehilangan tindak lanjut dan perancu residual.',
    color: '#2563eb',
  },
  {
    id: 'Study D',
    design: 'Cross-sectional',
    sample: 160,
    theme: 'Dietary Habits',
    population: 'Caregiver perempuan lansia',
    measurement: 'Dietary diversity score',
    result: 'Mean difference: -0.60 (95% CI: -1.10–-0.10)',
    limitation:
      'Kesalahan pengukuran diet dan keterbatasan urutan waktu.',
    color: '#0d9488',
  },
  {
    id: 'Study E',
    design: 'Qualitative',
    sample: 20,
    theme: 'Time Constraints',
    population: 'Caregiver perempuan lansia',
    measurement: 'Semi-structured interviews',
    result:
      'Tema mengenai keterbatasan waktu untuk makan dan beraktivitas.',
    limitation:
      'Temuan bergantung pada konteks dan pengalaman peserta.',
    color: '#9333ea',
  },
]

const themes: Theme[] = [
  'Physical Activity',
  'Dietary Habits',
  'Time Constraints',
]

/* =====================================================
   1. LITERATURE MATRIX EXPLORER
===================================================== */

function LiteratureMatrixExplorer() {
  const [theme, setTheme] = useState<Theme | 'All'>('All')
  const [activeStudy, setActiveStudy] =
    useState<Study>(studies[0])

  const filtered =
    theme === 'All'
      ? studies
      : studies.filter((study) => study.theme === theme)

  function changeTheme(value: Theme | 'All') {
    setTheme(value)

    const first = studies.find(
      (study) => value === 'All' || study.theme === value
    )

    if (first) setActiveStudy(first)
  }

  return (
    <section className={panel}>
      <SectionHeader
        title="Literature Matrix Explorer"
        description="Kelompokkan artikel berdasarkan tema dan bandingkan karakteristiknya."
      />

      {/* Evidence map */}
      <div className="grid gap-3 sm:grid-cols-3">
        {themes.map((item) => {
          const count = studies.filter(
            (study) => study.theme === item
          ).length

          const selected = theme === item

          return (
            <button
              key={item}
              type="button"
              aria-pressed={selected}
              onClick={() => changeTheme(item)}
              className={`rounded-xl border p-4 text-left transition ${
                selected
                  ? 'border-blue-400 bg-blue-50'
                  : 'border-slate-200 bg-slate-50 hover:border-blue-300'
              }`}
            >
              <p className="text-sm font-medium">
                {item}
              </p>

              <p className="mt-2 text-3xl font-bold text-blue-700">
                {count}
              </p>

              <p className="text-xs text-slate-500">
                Artikel contoh
              </p>

              <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-200">
                <div
                  className="h-full rounded-full bg-blue-500"
                  style={{
                    width: `${count / studies.length * 100}%`,
                  }}
                />
              </div>
            </button>
          )
        })}
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-slate-500">
          Menampilkan {filtered.length} dari {studies.length} artikel
        </p>

        <button
          type="button"
          onClick={() => changeTheme('All')}
          className="rounded-lg border px-3 py-2 text-sm"
        >
          Semua tema
        </button>
      </div>

      {/* Comparison table */}
      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[650px] text-left text-sm">
          <thead className="bg-slate-100 text-xs text-slate-600">
            <tr>
              {[
                'Study',
                'Design',
                'Sample',
                'Measurement',
                'Results',
              ].map((heading) => (
                <th
                  key={heading}
                  className="p-3 font-semibold"
                >
                  {heading}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {filtered.map((study) => (
              <tr
                key={study.id}
                className={`border-b border-slate-100 ${
                  study.id === activeStudy.id
                    ? 'bg-blue-50'
                    : 'hover:bg-slate-50'
                }`}
              >
                <td className="p-3">
                  <button
                    type="button"
                    onClick={() => setActiveStudy(study)}
                    className="font-bold text-blue-700 underline-offset-4 hover:underline"
                  >
                    {study.id}
                  </button>
                </td>

                <td className="p-3">{study.design}</td>
                <td className="p-3">{study.sample}</td>
                <td className="p-3">{study.measurement}</td>
                <td className="p-3">{study.result}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Study details */}
      <div
        className="mt-5 rounded-xl border p-5"
        style={{
          borderColor: `${activeStudy.color}45`,
          backgroundColor: `${activeStudy.color}08`,
        }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-lg font-bold">
            {activeStudy.id}
          </h3>

          <span
            className="rounded-full px-3 py-1 text-xs font-medium"
            style={{
              backgroundColor: `${activeStudy.color}15`,
              color: activeStudy.color,
            }}
          >
            {activeStudy.theme}
          </span>
        </div>

        <dl className="mt-4 grid gap-4 sm:grid-cols-2">
          {[
            ['Study Design', activeStudy.design],
            ['Sample Size', `${activeStudy.sample} peserta`],
            ['Population', activeStudy.population],
            ['Measurement', activeStudy.measurement],
            ['Main Result', activeStudy.result],
            ['Limitations', activeStudy.limitation],
          ].map(([label, value]) => (
            <div key={label}>
              <dt className="text-xs font-medium text-slate-500">
                {label}
              </dt>

              <dd className="mt-1 text-sm leading-relaxed text-slate-800">
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <p className="mt-4 text-xs text-slate-400">
        Semua studi merupakan ilustrasi. Jumlah artikel
        menunjukkan cakupan dataset contoh, bukan kekuatan bukti.
      </p>
    </section>
  )
}

/* =====================================================
   2. EVIDENCE COMPARISON
===================================================== */

const estimates = [
  {
    id: 'A',
    measure: 'PR',
    design: 'Cross-sectional',
    estimate: 1.55,
    lower: 1.15,
    upper: 2.09,
    color: '#2563eb',
  },
  {
    id: 'B',
    measure: 'PR',
    design: 'Cross-sectional',
    estimate: 1.4,
    lower: 0.92,
    upper: 2.13,
    color: '#2563eb',
  },
  {
    id: 'C',
    measure: 'RR',
    design: 'Cohort',
    estimate: 1.12,
    lower: 0.85,
    upper: 1.48,
    color: '#0d9488',
  },
]

function EvidenceComparison() {
  const [showCohort, setShowCohort] = useState(true)

  const visible = showCohort
    ? estimates
    : estimates.filter((item) => item.measure === 'PR')

  const scale = (value: number) =>
    110 +
    Math.log(value / 0.5) / Math.log(4 / 0.5) * 265

  const axisY = 35 + visible.length * 65

  return (
    <section className={panel}>
      <SectionHeader
        title="Evidence Comparison"
        description="Bandingkan ukuran efek dan interval kepercayaan, bukan hanya status signifikansi statistik."
      />

      <label className="flex items-center gap-2 rounded-xl bg-slate-100 p-3 text-sm">
        <input
          type="checkbox"
          checked={showCohort}
          onChange={(e) =>
            setShowCohort(e.target.checked)
          }
          className="h-4 w-4 accent-blue-600"
        />

        Tampilkan juga studi kohort
      </label>

      <svg
        viewBox={`0 0 395 ${axisY + 45}`}
        className="mt-4 w-full"
        role="img"
        aria-label="Perbandingan estimasi dan interval kepercayaan dari studi hipotetis"
      >
        {/* Reference line */}
        <line
          x1={scale(1)}
          x2={scale(1)}
          y1="20"
          y2={axisY}
          stroke="#94a3b8"
          strokeDasharray="4 4"
        />

        <text
          x={scale(1)}
          y="12"
          textAnchor="middle"
          fontSize="10"
          fill="#64748b"
        >
          Nilai null = 1
        </text>

        {visible.map((item, index) => {
          const y = 50 + index * 65

          return (
            <g key={item.id}>
              {item.measure === 'RR' && (
                <line
                  x1="5"
                  x2="385"
                  y1={y - 32}
                  y2={y - 32}
                  stroke="#cbd5e1"
                  strokeDasharray="4 4"
                />
              )}

              <text
                x="5"
                y={y - 10}
                fontSize="11"
                fontWeight="bold"
                fill="#334155"
              >
                Study {item.id} ({item.measure})
              </text>

              <text
                x="5"
                y={y + 6}
                fontSize="10"
                fill="#64748b"
              >
                {item.estimate.toFixed(2)}
              </text>

              <text
                x="5"
                y={y + 20}
                fontSize="9"
                fill="#64748b"
              >
                {item.lower.toFixed(2)}–{item.upper.toFixed(2)}
              </text>

              <line
                x1={scale(item.lower)}
                x2={scale(item.upper)}
                y1={y}
                y2={y}
                stroke={item.color}
                strokeWidth="3"
                strokeLinecap="round"
              />

              {[item.lower, item.upper].map((bound) => (
                <line
                  key={bound}
                  x1={scale(bound)}
                  x2={scale(bound)}
                  y1={y - 6}
                  y2={y + 6}
                  stroke={item.color}
                  strokeWidth="1.5"
                />
              ))}

              <rect
                x={scale(item.estimate) - 5}
                y={y - 5}
                width="10"
                height="10"
                rx="1.5"
                fill={item.color}
              />
            </g>
          )
        })}

        <line
          x1={scale(0.5)}
          x2={scale(4)}
          y1={axisY}
          y2={axisY}
          stroke="#94a3b8"
        />

        {[0.5, 1, 2, 4].map((value) => (
          <text
            key={value}
            x={scale(value)}
            y={axisY + 18}
            textAnchor="middle"
            fontSize="11"
            fill="#475569"
          >
            {value}
          </text>
        ))}

        <text
          x="240"
          y={axisY + 38}
          fontSize="10"
          fill="#64748b"
          textAnchor="middle"
        >
          Ratio measure (log scale)
        </text>
      </svg>

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl bg-blue-50 p-4">
          <h3 className="font-semibold text-blue-900">
            Kesamaan
          </h3>

          <p className="mt-2 text-sm text-blue-800">
            Studi A dan B memberikan estimasi dengan arah
            asosiasi yang sama.
          </p>
        </div>

        <div className="rounded-xl bg-amber-50 p-4">
          <h3 className="font-semibold text-amber-900">
            Perbedaan
          </h3>

          <p className="mt-2 text-sm text-amber-800">
            Studi B kurang presisi dan menggunakan metode
            pengukuran yang berbeda dari studi A.
          </p>
        </div>
      </div>

      {showCohort && (
        <div className="mt-3 rounded-xl bg-teal-50 p-4">
          <h3 className="font-semibold text-teal-900">
            Perbedaan desain dan estimand
          </h3>

          <p className="mt-2 text-sm leading-relaxed text-teal-800">
            Studi C menggunakan risk ratio untuk kejadian
            outcome selama tindak lanjut, sedangkan studi
            A dan B menggunakan prevalence ratio.
            Ketiganya tidak otomatis dapat digabungkan.
          </p>
        </div>
      )}

      <p className="mt-4 text-xs text-slate-400">
        Visual ini merupakan perbandingan estimasi,
        bukan meta-analysis.
      </p>
    </section>
  )
}

/* =====================================================
   3. SYNTHESIS BUILDER
===================================================== */

const synthesisStages = [
  {
    title: 'Topic Sentence',
    color: '#2563eb',
    description:
      'Nyatakan gagasan utama yang ingin dibahas.',
    sentence:
      'Caregiving responsibilities may be associated with physical activity among older women.',
  },
  {
    title: 'Supporting Evidence',
    color: '#0d9488',
    description:
      'Gunakan bukti penelitian yang relevan.',
    sentence:
      'Two hypothetical cross-sectional studies reported higher prevalence estimates of low physical activity among women with longer caregiving time.',
  },
  {
    title: 'Comparison',
    color: '#d97706',
    description:
      'Bandingkan metode, hasil, atau konteks penelitian.',
    sentence:
      'However, these studies differed in their physical activity measurement methods and the precision of their estimates.',
  },
  {
    title: 'Critical Interpretation',
    color: '#9333ea',
    description:
      'Jelaskan arti perbedaan dan keterbatasan bukti.',
    sentence:
      'These methodological differences and the limitations of cross-sectional designs should be considered when interpreting the observed associations.',
  },
  {
    title: 'Implication',
    color: '#059669',
    description:
      'Hubungkan sintesis dengan kebutuhan penelitian.',
    sentence:
      'Further assessment of longitudinal evidence and measurement quality is therefore needed to clarify the relationship.',
  },
]

function SynthesisBuilder() {
  const [activeIndex, setActiveIndex] = useState(0)

  const [mode, setMode] = useState<
    'summary' | 'synthesis'
  >('synthesis')

  const active = synthesisStages[activeIndex]

  const completeParagraph = synthesisStages
    .map((stage) => stage.sentence)
    .join(' ')

  return (
    <section className={panel}>
      <SectionHeader
        title="Synthesis Builder"
        description="Pelajari bagaimana ringkasan artikel dikembangkan menjadi paragraf sintesis ilmiah."
      />

      <div className="grid grid-cols-2 gap-2 rounded-xl bg-slate-100 p-1">
        {(['summary', 'synthesis'] as const).map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={mode === item}
            onClick={() => setMode(item)}
            className={`rounded-lg p-3 text-sm font-semibold capitalize ${
              mode === item
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-500'
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      {mode === 'summary' ? (
        <div className="mt-5 space-y-3">
          {[
            [
              'Study A',
              'A prevalence ratio of 1.55 was reported.',
            ],
            [
              'Study B',
              'A prevalence ratio of 1.40 was reported.',
            ],
            [
              'Study C',
              'A risk ratio of 1.12 was reported.',
            ],
          ].map(([name, sentence]) => (
            <div
              key={name}
              className="rounded-xl border border-slate-200 p-4"
            >
              <p className="font-semibold">{name}</p>

              <p className="mt-2 text-sm text-slate-600">
                {sentence}
              </p>
            </div>
          ))}

          <div className="rounded-xl bg-amber-50 p-4 text-sm text-amber-900">
            Ketiga artikel telah diringkas,
            tetapi pola, metode, dan keterbatasannya
            belum dibandingkan.
          </div>
        </div>
      ) : (
        <>
          {/* Paragraph construction stages */}
          <div className="mt-5 grid gap-2 sm:grid-cols-5">
            {synthesisStages.map((stage, index) => (
              <button
                key={stage.title}
                type="button"
                aria-pressed={activeIndex === index}
                onClick={() => setActiveIndex(index)}
                className="rounded-xl border p-3 text-left text-xs font-semibold transition"
                style={{
                  borderColor:
                    activeIndex === index
                      ? stage.color
                      : '#e2e8f0',
                  backgroundColor:
                    activeIndex === index
                      ? `${stage.color}12`
                      : '#ffffff',
                  color: stage.color,
                }}
              >
                <span className="mb-1 block text-lg font-bold">
                  {index + 1}
                </span>

                {stage.title}
              </button>
            ))}
          </div>

          <div
            className="mt-4 rounded-xl p-4"
            style={{
              backgroundColor: `${active.color}12`,
            }}
          >
            <h3
              className="font-semibold"
              style={{ color: active.color }}
            >
              {active.title}
            </h3>

            <p className="mt-2 text-sm text-slate-700">
              {active.description}
            </p>
          </div>

          {/* Complete paragraph */}
          <div className="mt-5 rounded-xl border border-slate-200 p-5">
            <p className="mb-3 text-xs font-semibold text-slate-500">
              COMPLETE PARAGRAPH
            </p>

            <p className="text-sm leading-[2] text-slate-700">
              {synthesisStages.map((stage, index) => (
                <span
                  key={stage.title}
                  className="rounded px-0.5 py-0.5 transition"
                  style={{
                    backgroundColor:
                      activeIndex === index
                        ? `${stage.color}20`
                        : 'transparent',
                    color:
                      activeIndex === index
                        ? stage.color
                        : '#475569',
                  }}
                >
                  {stage.sentence}{' '}
                </span>
              ))}
            </p>
          </div>

          <div className="mt-4 flex flex-wrap justify-between gap-2">
            <button
              type="button"
              disabled={activeIndex === 0}
              onClick={() =>
                setActiveIndex((previous) => previous - 1)
              }
              className="rounded-xl border px-4 py-2 text-sm disabled:opacity-30"
            >
              Sebelumnya
            </button>

            <button
              type="button"
              onClick={() =>
                setActiveIndex(
                  (previous) =>
                    (previous + 1) % synthesisStages.length
                )
              }
              className={primaryButton}
            >
              {activeIndex === synthesisStages.length - 1
                ? 'Ulangi alur'
                : 'Tahap berikutnya'}
            </button>
          </div>

          <details className="mt-4 rounded-xl border border-slate-200 p-4">
            <summary className="cursor-pointer text-sm font-semibold">
              Lihat paragraf tanpa penanda
            </summary>

            <p className="mt-3 text-sm leading-relaxed text-slate-700">
              {completeParagraph}
            </p>
          </details>
        </>
      )}

      <p className="mt-4 text-xs text-slate-400">
        Paragraf ilustratif. Tambahkan sitasi dari artikel
        yang benar-benar dibaca sebelum digunakan dalam
        naskah ilmiah.
      </p>
    </section>
  )
}

/* =====================================================
   4. RESEARCH GAP EXERCISE
===================================================== */

const gapCases = [
  {
    title: 'Population Gap',
    evidence:
      'Tinjauan yang memadai menemukan bahwa penelitian mayoritas dilakukan pada caregiver usia produktif. Bukti mengenai perempuan lansia masih terbatas.',
    options: [
      'Population gap',
      'Measurement gap',
      'Tidak ada kesenjangan',
    ],
    answer: 'Population gap',
    explanation:
      'Ketidakpastian berkaitan dengan populasi yang kurang terwakili. Pentingnya perbedaan populasi tetap harus dijelaskan.',
  },
  {
    title: 'Methodological Gap',
    evidence:
      'Penelitian terdahulu didominasi pengukuran potong lintang, sementara pertanyaannya membutuhkan kejelasan urutan waktu.',
    options: [
      'Geographical gap',
      'Methodological gap',
      'Theoretical gap',
    ],
    answer: 'Methodological gap',
    explanation:
      'Desain penelitian sebelumnya belum cukup menjawab pertanyaan tentang urutan waktu.',
  },
  {
    title: 'Measurement Gap',
    evidence:
      'Instrumen pengukuran caregiving berbeda antarstudi dan beberapa tidak memiliki bukti validitas yang memadai.',
    options: [
      'Population gap',
      'Measurement gap',
      'Geographical gap',
    ],
    answer: 'Measurement gap',
    explanation:
      'Keterbatasan terletak pada cara variabel didefinisikan dan diukur.',
  },
  {
    title: 'False Research Gap',
    evidence:
      'Seorang mahasiswa belum menemukan artikel setelah mencoba satu kata kunci di Google.',
    options: [
      'Bukti research gap sudah cukup',
      'Topik pasti belum pernah diteliti',
      'Pencarian literatur perlu diperbaiki',
    ],
    answer: 'Pencarian literatur perlu diperbaiki',
    explanation:
      'Belum menemukan artikel bukan bukti bahwa penelitian tersebut belum pernah dilakukan. Perlu pencarian yang lebih memadai.',
  },
]

function ResearchGapExercise() {
  const [index, setIndex] = useState(0)
  const [selected, setSelected] =
    useState<string | null>(null)

  const current = gapCases[index]

  return (
    <section className={panel}>
      <SectionHeader
        title="Research Gap Detective"
        description="Periksa bukti sebelum menentukan jenis research gap."
      />

      <div className="flex justify-between text-sm">
        <span className="text-slate-500">
          Kasus {index + 1}/{gapCases.length}
        </span>
      </div>

      <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100">
        <div
          className="h-full rounded-full bg-blue-500 transition-all"
          style={{
            width: `${(index + 1) / gapCases.length * 100}%`,
          }}
        />
      </div>

      <div className="mt-5 rounded-xl bg-slate-100 p-5">
        <p className="text-xs font-semibold text-slate-500">
          INFORMASI LITERATUR HIPOTETIS
        </p>

        <p className="mt-3 leading-relaxed text-slate-800">
          {current.evidence}
        </p>
      </div>

      <p className="mb-3 mt-5 font-semibold">
        Apa penilaian yang paling tepat?
      </p>

      <div className="space-y-2">
        {current.options.map((option) => {
          const correct =
            selected !== null && option === current.answer

          const wrong =
            selected === option && option !== current.answer

          return (
            <button
              key={option}
              type="button"
              disabled={selected !== null}
              onClick={() => setSelected(option)}
              className={`w-full rounded-xl border p-4 text-left text-sm transition ${
                correct
                  ? 'border-emerald-400 bg-emerald-50 text-emerald-800'
                  : wrong
                    ? 'border-red-400 bg-red-50 text-red-800'
                    : 'border-slate-200 hover:bg-blue-50'
              }`}
            >
              {option}
            </button>
          )
        })}
      </div>

      {selected && (
        <>
          <div
            role="status"
            className="mt-4 rounded-xl bg-blue-50 p-4"
          >
            <h3 className="font-bold text-blue-900">
              {selected === current.answer
                ? 'Jawaban tepat!'
                : `Jawaban: ${current.answer}`}
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-blue-800">
              {current.explanation}
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              setIndex(
                (previous) =>
                  (previous + 1) % gapCases.length
              )
              setSelected(null)
            }}
            className={`${primaryButton} mt-4 w-full`}
          >
            {index === gapCases.length - 1
              ? 'Ulangi latihan'
              : 'Kasus berikutnya'}
          </button>
        </>
      )}
    </section>
  )
}

/* =====================================================
   5. LITERATURE MATRIX WORKSHEET
===================================================== */

interface LiteratureEntry {
  id: string
  reference: string
  title: string
  theme: string
  design: string
  sample: string
  measurement: string
  findings: string
  limitations: string
  relevance: string
}

const worksheetFields: {
  key: Exclude<keyof LiteratureEntry, 'id'>
  label: string
  multiline?: boolean
}[] = [
  {
    key: 'reference',
    label: 'Author, Year, DOI / PMID',
  },
  {
    key: 'title',
    label: 'Article Title',
  },
  {
    key: 'theme',
    label: 'Research Theme',
  },
  {
    key: 'design',
    label: 'Study Design',
  },
  {
    key: 'sample',
    label: 'Population / Sample Size',
  },
  {
    key: 'measurement',
    label: 'Exposure and Outcome Measurement',
    multiline: true,
  },
  {
    key: 'findings',
    label: 'Main Findings and Effect Estimates',
    multiline: true,
  },
  {
    key: 'limitations',
    label: 'Limitations / Risk of Bias',
    multiline: true,
  },
  {
    key: 'relevance',
    label: 'Relevance to My Research',
    multiline: true,
  },
]

function createEmptyEntry(): LiteratureEntry {
  return {
    id: crypto.randomUUID(),
    reference: '',
    title: '',
    theme: '',
    design: '',
    sample: '',
    measurement: '',
    findings: '',
    limitations: '',
    relevance: '',
  }
}

function LiteratureMatrixWorksheet() {
  const [entries, setEntries] = useState<LiteratureEntry[]>(
    () => [createEmptyEntry()]
  )

  const [synthesis, setSynthesis] = useState('')
  const [gap, setGap] = useState('')

  function updateEntry(
    id: string,
    field: Exclude<keyof LiteratureEntry, 'id'>,
    value: string,
  ) {
    setEntries((previous) =>
      previous.map((entry) =>
        entry.id === id
          ? { ...entry, [field]: value }
          : entry
      )
    )
  }

  function exportMatrix() {
    const report = {
      createdAt: new Date().toISOString(),
      totalArticles: entries.length,
      literature: entries,
      synthesis,
      potentialResearchGap: gap,
    }

    const blob = new Blob(
      [JSON.stringify(report, null, 2)],
      { type: 'application/json' }
    )

    const url = URL.createObjectURL(blob)
    const anchor = document.createElement('a')

    anchor.href = url
    anchor.download = 'literature-review-matrix.json'

    document.body.appendChild(anchor)
    anchor.click()
    anchor.remove()

    setTimeout(() => URL.revokeObjectURL(url), 1000)
  }

  return (
    <section className={panel}>
      <SectionHeader
        title="My Literature Matrix"
        description="Catat informasi dari jurnal yang benar-benar kamu baca, kemudian susun sintesis dan kemungkinan research gap."
      />

      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <span className="text-sm font-medium text-slate-600">
          {entries.length} entri artikel
        </span>

        <button
          type="button"
          onClick={() =>
            setEntries((previous) => [
              ...previous,
              createEmptyEntry(),
            ])
          }
          className={primaryButton}
        >
          + Tambah artikel
        </button>
      </div>

      <div className="space-y-4">
        {entries.map((entry, index) => (
          <details
            key={entry.id}
            open={index === entries.length - 1}
            className="rounded-xl border border-slate-200"
          >
            <summary className="cursor-pointer bg-slate-50 p-4 font-semibold">
              Artikel {index + 1}
              {entry.reference
                ? ` — ${entry.reference}`
                : ''}
            </summary>

            <div className="grid gap-4 p-4 sm:grid-cols-2">
              {worksheetFields.map((field) => (
                <label
                  key={field.key}
                  className={
                    field.multiline ? 'sm:col-span-2' : ''
                  }
                >
                  <span className="mb-2 block text-sm font-medium text-slate-700">
                    {field.label}
                  </span>

                  {field.multiline ? (
                    <textarea
                      rows={3}
                      value={entry[field.key]}
                      onChange={(e) =>
                        updateEntry(
                          entry.id,
                          field.key,
                          e.target.value
                        )
                      }
                      className={inputStyle}
                    />
                  ) : (
                    <input
                      value={entry[field.key]}
                      onChange={(e) =>
                        updateEntry(
                          entry.id,
                          field.key,
                          e.target.value
                        )
                      }
                      className={inputStyle}
                    />
                  )}
                </label>
              ))}

              <div className="sm:col-span-2">
                <button
                  type="button"
                  onClick={() => {
                    if (
                      !window.confirm(
                        'Hapus artikel ini dari matriks?'
                      )
                    ) {
                      return
                    }

                    setEntries((previous) =>
                      previous.filter(
                        (item) => item.id !== entry.id
                      )
                    )
                  }}
                  className="rounded-lg bg-red-50 px-4 py-2 text-sm text-red-700"
                >
                  Hapus artikel
                </button>
              </div>
            </div>
          </details>
        ))}
      </div>

      {/* Synthesis notes */}
      <div className="mt-6 space-y-4">
        <label className="block">
          <span className="mb-2 block font-semibold">
            Sintesis keseluruhan bukti
          </span>

          <textarea
            rows={5}
            value={synthesis}
            onChange={(e) =>
              setSynthesis(e.target.value)
            }
            placeholder="Apa kesamaan, perbedaan, kekuatan, dan keterbatasan antarartikel?"
            className={inputStyle}
          />
        </label>

        <label className="block">
          <span className="mb-2 block font-semibold">
            Potential Research Gap
          </span>

          <textarea
            rows={4}
            value={gap}
            onChange={(e) => setGap(e.target.value)}
            placeholder="Apa ketidakpastian penting yang masih belum terjawab, dan apa bukti yang mendukungnya?"
            className={inputStyle}
          />
        </label>
      </div>

      <button
        type="button"
        onClick={exportMatrix}
        className={`${primaryButton} mt-5 w-full`}
      >
        Export Literature Matrix (.json)
      </button>

      <p className="mt-4 text-xs text-slate-400">
        Worksheet tidak menyimpan data secara permanen.
        Unduh hasil sebelum meninggalkan halaman.
      </p>
    </section>
  )
}

/* =====================================================
   MAIN COMPONENT
===================================================== */

export default function LiteratureReviewVisuals() {
  return (
    <div className="space-y-6 text-slate-900">
      <header>
        <h2 className="text-2xl font-bold">
          Literature Review Learning Lab
        </h2>

        <p className="mt-2 text-sm leading-relaxed text-slate-500">
          Belajar mengorganisasi literatur, membandingkan
          bukti, menyusun sintesis, dan mengembangkan
          research gap yang dapat dipertanggungjawabkan.
        </p>
      </header>

      <LiteratureMatrixExplorer />

      <EvidenceComparison />

      <SynthesisBuilder />

      <ResearchGapExercise />

      <LiteratureMatrixWorksheet />
    </div>
  )
}