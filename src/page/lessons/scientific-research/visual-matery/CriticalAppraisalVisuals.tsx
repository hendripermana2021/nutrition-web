import { useState } from 'react'

const panel =
  'rounded-2xl border border-slate-200 bg-white p-5 sm:p-6'

const button =
  'rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-700'

function SectionHeader({
  title,
  description,
}: {
  title: string
  description: string
}) {
  return (
    <header className="mb-6">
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
   1. BIAS VS PRECISION LAB
===================================================== */

function BiasPrecisionLab() {
  const [bias, setBias] = useState(0)
  const [spread, setSpread] = useState(8)

  const offsets = [
    [-0.86, -0.35],
    [0.45, -0.78],
    [0.72, 0.36],
    [-0.48, 0.68],
    [0.1, 0.15],
    [-0.18, 0.8],
    [0.28, -0.86],
  ]

  const points = offsets.map(([x, y]) => ({
    x: 50 + bias + x * spread * 0.55,
    y: 50 + y * spread,
  }))

  const hasBias = bias > 0
  const highSpread = spread >= 16

  return (
    <section className={panel}>
      <SectionHeader
        title="Bias vs Precision Simulator"
        description="Ubah kesalahan sistematis dan variasi acak, kemudian perhatikan posisi titik terhadap nilai target."
      />

      <div className="grid items-center gap-6 md:grid-cols-2">
        {/* Target */}
        <div className="rounded-2xl bg-slate-50 p-5">
          <svg
            viewBox="0 0 100 100"
            className="mx-auto w-full max-w-[320px]"
            role="img"
            aria-label="Simulasi penyebaran hasil pengukuran"
          >
            {[46, 35, 24, 13].map((radius, index) => (
              <circle
                key={radius}
                cx="50"
                cy="50"
                r={radius}
                fill={
                  index % 2 === 0
                    ? '#e2e8f0'
                    : '#ffffff'
                }
                stroke="#cbd5e1"
                strokeWidth="0.5"
              />
            ))}

            <circle
              cx="50"
              cy="50"
              r="3.2"
              fill="#64748b"
            />

            <line
              x1="45"
              x2="55"
              y1="50"
              y2="50"
              stroke="#ffffff"
              strokeWidth="0.6"
            />

            <line
              x1="50"
              x2="50"
              y1="45"
              y2="55"
              stroke="#ffffff"
              strokeWidth="0.6"
            />

            {/* Pergeseran sistematis */}
            <line
              x1="50"
              y1="50"
              x2={50 + bias}
              y2="50"
              stroke="#f59e0b"
              strokeWidth="1.1"
              strokeDasharray="2 2"
            />

            {/* Titik pengukuran berulang */}
            {points.map((point, index) => (
              <circle
                key={index}
                cx={point.x}
                cy={point.y}
                r="2.8"
                fill={hasBias ? '#ef4444' : '#10b981'}
                stroke="#ffffff"
                strokeWidth="0.8"
                style={{
                  transition: 'all 250ms ease',
                }}
              />
            ))}
          </svg>

          <div className="mt-4 flex flex-wrap justify-center gap-4 text-xs text-slate-500">
            <span>● Pusat sasaran = nilai target</span>

            <span className="text-blue-600">
              ● Titik = hasil pengukuran
            </span>
          </div>
        </div>

        {/* Controls */}
        <div className="space-y-6">
          <div>
            <div className="flex justify-between gap-2">
              <label
                htmlFor="appraisal-bias"
                className="font-semibold text-slate-800"
              >
                Kesalahan sistematis
              </label>

              <span className="font-bold text-red-600">
                {bias}
              </span>
            </div>

            <input
              id="appraisal-bias"
              type="range"
              min={0}
              max={28}
              step={1}
              value={bias}
              onChange={(e) =>
                setBias(Number(e.target.value))
              }
              className="mt-3 w-full accent-red-500"
            />

            <div className="flex justify-between text-xs text-slate-500">
              <span>Tidak ada pergeseran</span>
              <span>Bias besar</span>
            </div>
          </div>

          <div>
            <div className="flex justify-between">
              <label
                htmlFor="appraisal-spread"
                className="font-semibold text-slate-800"
              >
                Variasi acak
              </label>

              <span className="font-bold text-blue-600">
                {spread}
              </span>
            </div>

            <input
              id="appraisal-spread"
              type="range"
              min={3}
              max={28}
              value={spread}
              onChange={(e) =>
                setSpread(Number(e.target.value))
              }
              className="mt-3 w-full accent-blue-500"
            />

            <div className="flex justify-between text-xs text-slate-500">
              <span>Presisi tinggi</span>
              <span>Presisi rendah</span>
            </div>
          </div>

          <div
            className={`rounded-xl p-4 ${
              hasBias
                ? 'bg-red-50 text-red-900'
                : 'bg-emerald-50 text-emerald-900'
            }`}
          >
            <h3 className="font-bold">
              {hasBias ? 'Ada bias' : 'Tanpa pergeseran sistematis'}
              {' · '}
              {highSpread ? 'Variasi tinggi' : 'Variasi rendah'}
            </h3>

            <p className="mt-2 text-sm leading-relaxed">
              {hasBias
                ? 'Pusat penyebaran titik bergeser dari target. Mengurangi variasi tidak otomatis memperbaiki bias.'
                : 'Pusat penyebaran titik berada di sekitar nilai target.'}
            </p>

            <p className="mt-2 text-sm">
              {highSpread
                ? 'Hasil pengukuran lebih tersebar.'
                : 'Hasil pengukuran relatif berdekatan.'}
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              setBias(0)
              setSpread(8)
            }}
            className="rounded-xl border border-slate-200 px-4 py-2 text-sm"
          >
            Reset simulasi
          </button>
        </div>
      </div>

      <p className="mt-4 text-xs text-slate-400">
        Simulasi geometris untuk pembelajaran, bukan hasil
        pengukuran atau model estimasi statistik sebenarnya.
      </p>
    </section>
  )
}

/* =====================================================
   2. CONFIDENCE INTERVAL LAB
===================================================== */

function ConfidenceIntervalLab() {
  const [highPrecision, setHighPrecision] = useState(true)

  const estimate = 1.6
  const lower = highPrecision ? 1.30 : 0.80
  const upper = highPrecision ? 1.97 : 3.20

  // Skala logaritmik untuk ukuran rasio.
  const scale = (value: number) =>
    35 +
    (Math.log(value / 0.5) / Math.log(4 / 0.5)) * 290

  const format = (value: number) =>
    value.toLocaleString('id-ID', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })

  return (
    <section className={panel}>
      <SectionHeader
        title="Confidence Interval Simulator"
        description="Bandingkan dua penelitian dengan estimasi hubungan yang sama tetapi tingkat presisi berbeda."
      />

      <div className="grid grid-cols-2 gap-2 rounded-xl bg-slate-100 p-1">
        <button
          type="button"
          aria-pressed={highPrecision}
          onClick={() => setHighPrecision(true)}
          className={`rounded-lg p-3 text-sm font-semibold ${
            highPrecision
              ? 'bg-white text-blue-700 shadow-sm'
              : 'text-slate-500'
          }`}
        >
          Presisi tinggi
        </button>

        <button
          type="button"
          aria-pressed={!highPrecision}
          onClick={() => setHighPrecision(false)}
          className={`rounded-lg p-3 text-sm font-semibold ${
            !highPrecision
              ? 'bg-white text-blue-700 shadow-sm'
              : 'text-slate-500'
          }`}
        >
          Presisi rendah
        </button>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-blue-50 p-4">
          <p className="text-sm text-blue-700">
            Prevalence Ratio
          </p>

          <p className="mt-2 text-3xl font-bold text-blue-900">
            {format(estimate)}
          </p>
        </div>

        <div className="rounded-xl bg-slate-100 p-4">
          <p className="text-sm text-slate-600">
            95% Confidence Interval
          </p>

          <p className="mt-2 text-2xl font-bold text-slate-900">
            {format(lower)}–{format(upper)}
          </p>
        </div>
      </div>

      <svg
        viewBox="0 0 360 150"
        className="mt-5 w-full"
        role="img"
        aria-label={`Prevalence ratio ${estimate}, interval ${lower} sampai ${upper}`}
      >
        {/* Null value */}
        <line
          x1={scale(1)}
          x2={scale(1)}
          y1="20"
          y2="105"
          stroke="#94a3b8"
          strokeDasharray="4 4"
        />

        <text
          x={scale(1)}
          y="13"
          fontSize="10"
          textAnchor="middle"
          fill="#64748b"
        >
          Tidak ada asosiasi
        </text>

        {/* Confidence interval */}
        <line
          x1={scale(lower)}
          x2={scale(upper)}
          y1="65"
          y2="65"
          stroke={highPrecision ? '#059669' : '#d97706'}
          strokeWidth="4"
          strokeLinecap="round"
          style={{ transition: 'all 300ms ease' }}
        />

        {[lower, upper].map((value) => (
          <line
            key={value}
            x1={scale(value)}
            x2={scale(value)}
            y1="56"
            y2="74"
            stroke={highPrecision ? '#059669' : '#d97706'}
            strokeWidth="2"
          />
        ))}

        {/* Point estimate */}
        <rect
          x={scale(estimate) - 6}
          y="59"
          width="12"
          height="12"
          rx="2"
          fill="#2563eb"
        />

        <line
          x1="35"
          x2="325"
          y1="105"
          y2="105"
          stroke="#cbd5e1"
        />

        {[0.5, 1, 2, 4].map((value) => (
          <g key={value}>
            <line
              x1={scale(value)}
              x2={scale(value)}
              y1="105"
              y2="110"
              stroke="#94a3b8"
            />

            <text
              x={scale(value)}
              y="126"
              textAnchor="middle"
              fontSize="12"
              fill="#475569"
            >
              {value.toLocaleString('id-ID')}
            </text>
          </g>
        ))}

        <text
          x="180"
          y="145"
          fontSize="10"
          fill="#64748b"
          textAnchor="middle"
        >
          Prevalence Ratio (skala logaritmik)
        </text>
      </svg>

      <div
        className={`mt-4 rounded-xl p-4 ${
          highPrecision
            ? 'bg-emerald-50 text-emerald-900'
            : 'bg-amber-50 text-amber-900'
        }`}
      >
        <h3 className="font-bold">
          {highPrecision
            ? 'Estimasi lebih presisi'
            : 'Estimasi kurang presisi'}
        </h3>

        <p className="mt-2 text-sm leading-relaxed">
          {highPrecision
            ? 'Interval lebih sempit dan tidak mencakup nilai 1. Akan tetapi, hal ini tidak membuktikan bahwa penelitian bebas dari bias.'
            : 'Interval lebih lebar dan mencakup nilai 1. Data masih kompatibel dengan berbagai kemungkinan hubungan, termasuk tidak adanya asosiasi.'}
        </p>
      </div>

      <p className="mt-4 text-xs text-slate-400">
        Kedua interval merupakan contoh hipotetis.
      </p>
    </section>
  )
}

/* =====================================================
   3. CONFOUNDING LAB
===================================================== */

function ConfoundingLab() {
  const [mode, setMode] = useState<'crude' | 'stratified'>(
    'crude'
  )

  // Data hipotetis:
  // Di setiap strata kesehatan, prevalensi outcome sama.
  // Namun, komposisi kesehatan berbeda antar kelompok.
  const groups = [
    {
      name: 'Kondisi kesehatan kurang baik',
      longCases: 48,
      longTotal: 80,
      shortCases: 12,
      shortTotal: 20,
    },
    {
      name: 'Kondisi kesehatan baik',
      longCases: 4,
      longTotal: 20,
      shortCases: 16,
      shortTotal: 80,
    },
  ]

  const crudeLong = 52 / 100
  const crudeShort = 28 / 100

  const formatRatio = (value: number) =>
    value.toLocaleString('id-ID', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })

  return (
    <section className={panel}>
      <SectionHeader
        title="Confounding Investigation"
        description="Apakah hubungan yang terlihat berasal dari durasi caregiving atau perbedaan kondisi kesehatan peserta?"
      />

      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          aria-pressed={mode === 'crude'}
          onClick={() => setMode('crude')}
          className={`rounded-xl border p-3 text-sm font-semibold ${
            mode === 'crude'
              ? 'border-blue-300 bg-blue-50 text-blue-700'
              : 'border-slate-200 text-slate-500'
          }`}
        >
          Tanpa stratifikasi
        </button>

        <button
          type="button"
          aria-pressed={mode === 'stratified'}
          onClick={() => setMode('stratified')}
          className={`rounded-xl border p-3 text-sm font-semibold ${
            mode === 'stratified'
              ? 'border-emerald-300 bg-emerald-50 text-emerald-700'
              : 'border-slate-200 text-slate-500'
          }`}
        >
          Berdasarkan kesehatan
        </button>
      </div>

      <p className="mb-4 mt-6 text-sm font-semibold">
        Prevalensi aktivitas fisik rendah
      </p>

      {mode === 'crude' ? (
        <>
          <ComparisonBar
            name="Caregiving lebih lama"
            cases={52}
            total={100}
            color="#d97706"
          />

          <ComparisonBar
            name="Caregiving lebih singkat"
            cases={28}
            total={100}
            color="#0d9488"
          />

          <div className="mt-5 rounded-xl bg-amber-50 p-4">
            <p className="text-sm text-amber-700">
              Crude Prevalence Ratio
            </p>

            <p className="mt-1 text-3xl font-bold text-amber-900">
              {formatRatio(crudeLong / crudeShort)}
            </p>
          </div>
        </>
      ) : (
        <div className="space-y-4">
          {groups.map((group) => {
            const ratio =
              (group.longCases / group.longTotal) /
              (group.shortCases / group.shortTotal)

            return (
              <div
                key={group.name}
                className="rounded-xl border border-slate-200 p-4"
              >
                <h3 className="mb-4 font-semibold">
                  {group.name}
                </h3>

                <ComparisonBar
                  name="Caregiving lebih lama"
                  cases={group.longCases}
                  total={group.longTotal}
                  color="#d97706"
                />

                <ComparisonBar
                  name="Caregiving lebih singkat"
                  cases={group.shortCases}
                  total={group.shortTotal}
                  color="#0d9488"
                />

                <div className="rounded-lg bg-emerald-50 p-3 text-emerald-900">
                  Prevalence Ratio ={' '}
                  <strong>{formatRatio(ratio)}</strong>
                </div>
              </div>
            )
          })}
        </div>
      )}

      <div className="mt-5 rounded-xl bg-slate-100 p-4">
        <h3 className="font-semibold">
          {mode === 'crude'
            ? 'Hubungan yang terlihat'
            : 'Apa yang berubah?'}
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-slate-700">
          {mode === 'crude'
            ? 'Pada analisis awal, kelompok caregiving lebih lama memiliki prevalensi aktivitas fisik rendah yang lebih tinggi.'
            : 'Setelah peserta dibandingkan dalam strata kondisi kesehatan yang sama, prevalence ratio menjadi 1,00 pada kedua strata. Pada contoh ini, hubungan kasar muncul karena perbedaan komposisi kondisi kesehatan.'}
        </p>
      </div>

      <p className="mt-4 text-xs text-slate-400">
        Data hipotetis yang sengaja disusun untuk memperlihatkan
        kemungkinan confounding. Interpretasi kausal pada studi
        nyata tetap memerlukan asumsi yang sesuai.
      </p>
    </section>
  )
}

function ComparisonBar({
  name,
  cases,
  total,
  color,
}: {
  name: string
  cases: number
  total: number
  color: string
}) {
  const percent = (cases / total) * 100

  return (
    <div className="mb-4">
      <div className="mb-2 flex justify-between gap-2">
        <span className="text-sm text-slate-700">
          {name}
        </span>

        <span
          className="font-bold"
          style={{ color }}
        >
          {percent}%
        </span>
      </div>

      <div className="h-8 overflow-hidden rounded-lg bg-slate-100">
        <div
          className="h-full rounded-lg transition-all duration-500"
          style={{
            width: `${percent}%`,
            backgroundColor: color,
          }}
        />
      </div>

      <p className="mt-1 text-xs text-slate-500">
        {cases} dari {total} peserta
      </p>
    </div>
  )
}

/* =====================================================
   4. ARTICLE APPRAISAL LAB
===================================================== */

type Judgment =
  | 'Memadai'
  | 'Perlu perhatian'
  | 'Informasi kurang'

interface AppraisalCase {
  domain: string
  evidence: string
  question: string
  answer: Judgment
  explanation: string
}

const appraisalCases: AppraisalCase[] = [
  {
    domain: 'Study Design',
    evidence:
      'Studi potong lintang dilakukan untuk menilai asosiasi caregiving dengan aktivitas fisik.',
    question:
      'Apakah desain sesuai untuk menilai asosiasi?',
    answer: 'Memadai',
    explanation:
      'Desain sesuai untuk menilai asosiasi, tetapi tidak cukup untuk memastikan urutan waktu atau sebab-akibat.',
  },
  {
    domain: 'Participant Selection',
    evidence:
      'Peserta direkrut dari satu pusat olahraga lansia.',
    question:
      'Apakah sampel dapat langsung dianggap mewakili seluruh perempuan lansia?',
    answer: 'Perlu perhatian',
    explanation:
      'Keterwakilan sampel perlu diperiksa. Proses seleksi dapat membatasi generalisasi dan dalam kondisi tertentu menyebabkan bias estimasi.',
  },
  {
    domain: 'Measurement',
    evidence:
      'Aktivitas fisik diukur menggunakan kuesioner tanpa informasi mengenai bukti validitasnya.',
    question:
      'Apakah kualitas instrumen dapat dinilai?',
    answer: 'Informasi kurang',
    explanation:
      'Kualitas pengukuran belum dapat dipastikan. Tidak adanya informasi validitas tidak otomatis berarti instrumen tidak valid.',
  },
  {
    domain: 'Confounding',
    evidence:
      'Analisis hanya menyesuaikan usia. Kondisi kesehatan sebelum caregiving diduga merupakan perancu tetapi tidak diukur.',
    question:
      'Apakah pengendalian perancu memerlukan perhatian?',
    answer: 'Perlu perhatian',
    explanation:
      'Masih terdapat kemungkinan perancu residual karena faktor penting belum dipertimbangkan.',
  },
  {
    domain: 'Missing Data',
    evidence:
      'Sebanyak 25% peserta tidak memiliki data aktivitas fisik lengkap. Alasan kehilangan data tidak dilaporkan.',
    question:
      'Bagaimana menilai kemungkinan bias akibat data hilang?',
    answer: 'Informasi kurang',
    explanation:
      'Jumlah data hilang cukup penting untuk diperiksa, tetapi mekanisme kehilangan dan dampaknya belum dapat dinilai tanpa informasi tambahan.',
  },
  {
    domain: 'Results Interpretation',
    evidence:
      'Nilai-p sebesar 0,001 digunakan sebagai satu-satunya dasar untuk menyatakan penelitian bebas dari bias.',
    question:
      'Apakah interpretasi tersebut memadai?',
    answer: 'Perlu perhatian',
    explanation:
      'Nilai-p tidak mengukur risiko bias atau kualitas keseluruhan metode.',
  },
  {
    domain: 'Conclusion',
    evidence:
      'Penelitian potong lintang menyimpulkan caregiving terbukti menyebabkan aktivitas fisik rendah.',
    question:
      'Apakah kesimpulan sesuai dengan desain?',
    answer: 'Perlu perhatian',
    explanation:
      'Klaim kausal melampaui informasi yang dapat diberikan oleh desain penelitian ini.',
  },
]

const judgmentOptions: Judgment[] = [
  'Memadai',
  'Perlu perhatian',
  'Informasi kurang',
]

function ArticleAppraisalLab() {
  const [index, setIndex] = useState(0)

  const [answers, setAnswers] = useState<
    Record<number, Judgment>
  >({})

  const current = appraisalCases[index]
  const selected = answers[index]

  const completed = Object.keys(answers).length

  return (
    <section className={panel}>
      <SectionHeader
        title="Article Appraisal Lab"
        description="Berperan sebagai reviewer dan evaluasi informasi yang tersedia dalam artikel hipotetis."
      />

      <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
        <p className="text-xs text-slate-500">
          HYPOTHETICAL RESEARCH ARTICLE
        </p>

        <h3 className="mt-2 font-bold leading-relaxed">
          Association Between Caregiving Time and
          Physical Activity Among Older Women
        </h3>

        <div className="mt-3 flex flex-wrap gap-2 text-xs">
          <span className="rounded-full bg-blue-100 px-3 py-1 text-blue-700">
            Cross-sectional
          </span>

          <span className="rounded-full bg-slate-200 px-3 py-1">
            Data ilustratif
          </span>
        </div>
      </div>

      <div className="mt-5 flex justify-between text-sm">
        <span className="text-slate-500">
          Domain {index + 1}/{appraisalCases.length}
        </span>

        <span className="font-semibold text-blue-700">
          {completed} diperiksa
        </span>
      </div>

      <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100">
        <div
          className="h-full rounded-full bg-blue-500 transition-all"
          style={{
            width: `${completed / appraisalCases.length * 100}%`,
          }}
        />
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {appraisalCases.map((item, itemIndex) => (
          <button
            key={item.domain}
            type="button"
            aria-label={item.domain}
            aria-pressed={index === itemIndex}
            onClick={() => setIndex(itemIndex)}
            className={`flex h-9 w-9 items-center justify-center rounded-lg border text-sm font-medium ${
              index === itemIndex
                ? 'border-blue-600 bg-blue-600 text-white'
                : answers[itemIndex]
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                  : 'border-slate-200 text-slate-500'
            }`}
          >
            {itemIndex + 1}
          </button>
        ))}
      </div>

      <div className="mt-5 rounded-xl bg-slate-100 p-5">
        <span className="text-xs font-semibold text-blue-700">
          {current.domain}
        </span>

        <p className="mt-3 leading-relaxed text-slate-800">
          {current.evidence}
        </p>
      </div>

      <h3 className="mt-5 font-semibold">
        {current.question}
      </h3>

      <div className="mt-3 grid gap-2 sm:grid-cols-3">
        {judgmentOptions.map((option) => {
          const isCorrect =
            selected && option === current.answer

          const isWrong =
            selected === option &&
            option !== current.answer

          return (
            <button
              type="button"
              key={option}
              disabled={Boolean(selected)}
              onClick={() =>
                setAnswers((previous) => ({
                  ...previous,
                  [index]: option,
                }))
              }
              className={`rounded-xl border p-3 text-sm font-medium ${
                isCorrect
                  ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                  : isWrong
                    ? 'border-red-300 bg-red-50 text-red-800'
                    : 'border-slate-200 hover:bg-slate-50'
              }`}
            >
              {option}
            </button>
          )
        })}
      </div>

      {selected && (
        <div
          role="status"
          className="mt-4 rounded-xl border border-blue-100 bg-blue-50 p-4"
        >
          <h4 className="font-bold text-blue-900">
            {selected === current.answer
              ? 'Penilaian tepat'
              : `Penilaian yang diharapkan: ${current.answer}`}
          </h4>

          <p className="mt-2 text-sm leading-relaxed text-blue-800">
            {current.explanation}
          </p>
        </div>
      )}

      <div className="mt-5 flex flex-wrap justify-between gap-3">
        <button
          type="button"
          disabled={index === 0}
          onClick={() => setIndex((i) => i - 1)}
          className="rounded-xl border px-4 py-2 text-sm disabled:opacity-30"
        >
          Sebelumnya
        </button>

        <button
          type="button"
          disabled={index === appraisalCases.length - 1}
          onClick={() => setIndex((i) => i + 1)}
          className={`${button} disabled:opacity-30`}
        >
          Domain berikutnya
        </button>
      </div>

      {completed === appraisalCases.length && (
        <div className="mt-5 rounded-xl bg-emerald-50 p-4">
          <h3 className="font-bold text-emerald-900">
            Seluruh domain telah diperiksa
          </h3>

          <p className="mt-2 text-sm text-emerald-800">
            Artikel ini memberikan informasi awal mengenai
            asosiasi. Namun, kelemahan pengukuran, seleksi,
            kemungkinan perancu, dan data hilang perlu
            dipertimbangkan. Klaim kausalnya tidak didukung
            oleh informasi penelitian yang tersedia.
          </p>

          <button
            type="button"
            onClick={() => {
              setAnswers({})
              setIndex(0)
            }}
            className={`${button} mt-4`}
          >
            Ulangi telaah
          </button>
        </div>
      )}
    </section>
  )
}

/* =====================================================
   5. CRITICAL APPRAISAL WORKSHEET
===================================================== */

const worksheetDomains = [
  {
    id: 'question',
    title: 'Research Question',
    question: 'Apakah pertanyaan penelitian jelas dan spesifik?',
  },
  {
    id: 'design',
    title: 'Study Design',
    question: 'Apakah desain sesuai dengan pertanyaan penelitian?',
  },
  {
    id: 'selection',
    title: 'Participant Selection',
    question: 'Apakah proses pemilihan peserta sesuai?',
  },
  {
    id: 'measurement',
    title: 'Measurement',
    question: 'Apakah paparan dan outcome diukur secara tepat?',
  },
  {
    id: 'confounding',
    title: 'Confounding',
    question: 'Apakah faktor perancu ditangani secara memadai?',
  },
  {
    id: 'missing',
    title: 'Missing Data',
    question: 'Apakah data hilang diperiksa dan ditangani?',
  },
  {
    id: 'analysis',
    title: 'Statistical Analysis',
    question: 'Apakah analisis statistik sesuai dengan desain dan data?',
  },
  {
    id: 'reporting',
    title: 'Results and Reporting',
    question: 'Apakah hasil utama dan ketidakpastian dilaporkan?',
  },
  {
    id: 'conclusion',
    title: 'Conclusion',
    question: 'Apakah kesimpulan sebanding dengan hasil penelitian?',
  },
  {
    id: 'applicability',
    title: 'Applicability',
    question: 'Apakah hasil relevan untuk populasi tujuan?',
  },
]

type WorksheetEntry = {
  judgment: string
  notes: string
}

function AppraisalWorksheet() {
  const [articleTitle, setArticleTitle] = useState('')
  const [articleReference, setArticleReference] = useState('')
  const [conclusion, setConclusion] = useState('')

  const [entries, setEntries] = useState<
    Record<string, WorksheetEntry>
  >({})

  const completed = worksheetDomains.filter((domain) => {
    const entry = entries[domain.id]

    return Boolean(
      entry?.judgment && entry?.notes.trim()
    )
  }).length

  function updateEntry(
    id: string,
    field: keyof WorksheetEntry,
    value: string,
  ) {
    setEntries((previous) => ({
      ...previous,
      [id]: {
        judgment: previous[id]?.judgment ?? '',
        notes: previous[id]?.notes ?? '',
        [field]: value,
      },
    }))
  }

  function exportWorksheet() {
    const report = {
      articleTitle,
      reference: articleReference,
      createdAt: new Date().toISOString(),

      domains: worksheetDomains.map((domain) => ({
        ...domain,
        judgment:
          entries[domain.id]?.judgment || 'Belum dinilai',
        notes: entries[domain.id]?.notes || '',
      })),

      conclusion,
    }

    const blob = new Blob(
      [JSON.stringify(report, null, 2)],
      { type: 'application/json' }
    )

    const url = URL.createObjectURL(blob)
    const anchor = document.createElement('a')

    anchor.href = url
    anchor.download = 'critical-appraisal-report.json'

    document.body.appendChild(anchor)
    anchor.click()
    anchor.remove()

    setTimeout(() => URL.revokeObjectURL(url), 1000)
  }

  return (
    <section className={panel}>
      <SectionHeader
        title="Critical Appraisal Worksheet"
        description="Gunakan lembar ini ketika membaca artikel penelitian yang sebenarnya."
      />

      <div className="space-y-3">
        <label className="block">
          <span className="mb-1 block text-sm font-medium">
            Judul artikel
          </span>

          <input
            value={articleTitle}
            onChange={(e) => setArticleTitle(e.target.value)}
            placeholder="Masukkan judul artikel"
            className="w-full rounded-xl border border-slate-200 p-3 text-sm"
          />
        </label>

        <label className="block">
          <span className="mb-1 block text-sm font-medium">
            DOI, PMID, atau referensi
          </span>

          <input
            value={articleReference}
            onChange={(e) =>
              setArticleReference(e.target.value)
            }
            placeholder="Referensi artikel"
            className="w-full rounded-xl border border-slate-200 p-3 text-sm"
          />
        </label>
      </div>

      <div className="mt-5 flex justify-between text-sm">
        <span className="font-medium">
          Kelengkapan telaah
        </span>

        <span className="text-slate-500">
          {completed}/{worksheetDomains.length} domain
        </span>
      </div>

      <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100">
        <div
          className="h-full rounded-full bg-emerald-500 transition-all"
          style={{
            width: `${completed / worksheetDomains.length * 100}%`,
          }}
        />
      </div>

      <div className="mt-6 space-y-4">
        {worksheetDomains.map((domain) => (
          <div
            key={domain.id}
            className="rounded-xl border border-slate-200 p-4"
          >
            <h3 className="font-semibold text-slate-900">
              {domain.title}
            </h3>

            <p className="mt-1 text-sm text-slate-600">
              {domain.question}
            </p>

            <select
              aria-label={`Penilaian ${domain.title}`}
              value={entries[domain.id]?.judgment ?? ''}
              onChange={(e) =>
                updateEntry(
                  domain.id,
                  'judgment',
                  e.target.value
                )
              }
              className="mt-3 w-full rounded-lg border border-slate-200 bg-white p-3 text-sm"
            >
              <option value="">Pilih penilaian</option>
              <option value="Memadai">Memadai</option>
              <option value="Perlu perhatian">
                Perlu perhatian
              </option>
              <option value="Informasi kurang">
                Informasi kurang
              </option>
              <option value="Tidak relevan">
                Tidak relevan
              </option>
            </select>

            <textarea
              aria-label={`Catatan ${domain.title}`}
              value={entries[domain.id]?.notes ?? ''}
              onChange={(e) =>
                updateEntry(
                  domain.id,
                  'notes',
                  e.target.value
                )
              }
              placeholder="Tuliskan bukti dari artikel dan alasan penilaianmu..."
              rows={3}
              className="mt-3 w-full rounded-lg border border-slate-200 p-3 text-sm"
            />
          </div>
        ))}
      </div>

      <div className="mt-6">
        <label className="block">
          <span className="font-semibold">
            Kesimpulan telaah kritis
          </span>

          <textarea
            value={conclusion}
            onChange={(e) => setConclusion(e.target.value)}
            placeholder="Jelaskan kekuatan, keterbatasan, kemungkinan bias, presisi, dan relevansi penelitian..."
            rows={5}
            className="mt-3 w-full rounded-xl border border-slate-200 p-3 text-sm"
          />
        </label>
      </div>

      <button
        type="button"
        onClick={exportWorksheet}
        className={`${button} mt-4 w-full`}
      >
        Export Appraisal Report (.json)
      </button>

      <p className="mt-4 text-xs leading-relaxed text-slate-500">
        Progress menunjukkan kelengkapan pengisian,
        bukan skor kualitas penelitian. Worksheet ini
        adalah alat pembelajaran umum, bukan pengganti
        alat telaah resmi berdasarkan desain studi.
        Unduh laporan sebelum meninggalkan halaman.
      </p>
    </section>
  )
}

/* =====================================================
   MAIN COMPONENT
===================================================== */

export default function CriticalAppraisalVisuals() {
  return (
    <div className="space-y-6 text-slate-900">
      <header>
        <h2 className="text-2xl font-bold">
          Critical Appraisal Learning Lab
        </h2>

        <p className="mt-2 text-sm leading-relaxed text-slate-500">
          Belajar mengevaluasi penelitian, mengenali risiko
          bias, memahami ketidakpastian statistik, dan membuat
          penilaian ilmiah berdasarkan bukti.
        </p>
      </header>

      <BiasPrecisionLab />

      <ConfidenceIntervalLab />

      <ConfoundingLab />

      <ArticleAppraisalLab />

      <AppraisalWorksheet />
    </div>
  )
}