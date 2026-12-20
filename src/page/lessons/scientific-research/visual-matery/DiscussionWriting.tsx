
import { useState, type ReactNode } from 'react'

// ======================================================
// REUSABLE COMPONENTS
// ======================================================

function VisualCard({
  title,
  description,
  children,
}: {
  title: string
  description: string
  children: ReactNode
}) {
  return (
    <section className="min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <header className="border-b border-slate-100 p-5">
        <h3 className="text-lg font-semibold text-slate-900">
          {title}
        </h3>

        <p className="mt-1 text-sm leading-relaxed text-slate-500">
          {description}
        </p>
      </header>

      <div className="space-y-4 p-4 sm:p-5">
        {children}
      </div>
    </section>
  )
}

function Insight({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-relaxed text-amber-900">
      {children}
    </div>
  )
}

function SentenceBox({
  label,
  children,
}: {
  label: string
  children: ReactNode
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
      <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
        {label}
      </p>

      <div className="text-sm leading-relaxed text-slate-800">
        {children}
      </div>
    </div>
  )
}

function ArrowDown() {
  return (
    <div
      aria-hidden="true"
      className="py-1 text-center text-xl text-slate-400"
    >
      ↓
    </div>
  )
}

function CopyButton({ text }: { text: string }) {
  const [status, setStatus] = useState('')

  async function copy() {
    try {
      await navigator.clipboard.writeText(text)
      setStatus('Teks berhasil disalin.')
    } catch {
      setStatus('Silakan salin teks secara manual.')
    }
  }

  return (
    <div className="space-y-2">
      <button
        type="button"
        disabled={!text.trim()}
        onClick={copy}
        className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50 disabled:opacity-40"
      >
        Salin teks
      </button>

      {status && (
        <p role="status" className="text-xs text-slate-500">
          {status}
        </p>
      )}
    </div>
  )
}

// ======================================================
// 1. RESULTS VS DISCUSSION VS CONCLUSION
// ======================================================

const comparisonParts = [
  {
    name: 'Results',
    question: 'Apa yang ditemukan?',
    description:
      'Melaporkan hasil analisis berdasarkan data penelitian.',
    sentence:
      'Each additional hour of caregiving per day was associated with a 0.35-point lower dietary diversity score.',
    translation:
      'Setiap tambahan satu jam waktu merawat per hari berhubungan dengan skor keragaman makanan yang lebih rendah sebesar 0.35 poin.',
    analogy:
      'Seperti membaca nilai yang ditampilkan oleh termometer.',
    style: 'border-blue-200 bg-blue-50 text-blue-800',
  },
  {
    name: 'Discussion',
    question: 'Apa kemungkinan maknanya?',
    description:
      'Menginterpretasikan hasil dan mempertimbangkan kemungkinan penjelasannya.',
    sentence:
      'One possible explanation is that longer caregiving hours may limit the time available for meal preparation.',
    translation:
      'Salah satu kemungkinan penjelasannya adalah waktu merawat yang lebih lama dapat membatasi waktu menyiapkan makanan.',
    analogy:
      'Seperti mencari kemungkinan alasan mengapa suhu udara berubah.',
    style: 'border-amber-200 bg-amber-50 text-amber-800',
  },
  {
    name: 'Conclusion',
    question: 'Apa jawaban utama penelitian?',
    description:
      'Merangkum jawaban penelitian berdasarkan hasil yang tersedia.',
    sentence:
      'Longer caregiving time was associated with lower dietary diversity among older women.',
    translation:
      'Waktu merawat yang lebih lama berhubungan dengan keragaman makanan yang lebih rendah pada perempuan lanjut usia.',
    analogy:
      'Seperti merangkum perubahan suhu yang benar-benar teramati.',
    style: 'border-emerald-200 bg-emerald-50 text-emerald-800',
  },
]

function ResultsDiscussionComparison() {
  const [active, setActive] = useState(0)
  const selected = comparisonParts[active]

  return (
    <VisualCard
      title="Results vs Discussion vs Conclusion"
      description="Pahami bagaimana satu hasil penelitian memiliki fungsi penulisan yang berbeda."
    >
      <div className="grid grid-cols-3 gap-1 rounded-xl bg-slate-100 p-1">
        {comparisonParts.map((part, index) => (
          <button
            key={part.name}
            type="button"
            aria-pressed={active === index}
            onClick={() => setActive(index)}
            className={`rounded-lg px-2 py-3 text-xs font-semibold transition sm:text-sm ${
              active === index
                ? 'bg-white text-emerald-700 shadow-sm'
                : 'text-slate-500'
            }`}
          >
            {part.name}
          </button>
        ))}
      </div>

      <div className={`rounded-xl border p-5 ${selected.style}`}>
        <p className="text-xs font-bold uppercase tracking-wide">
          {selected.name}
        </p>

        <h4 className="mt-2 text-lg font-bold">
          {selected.question}
        </h4>

        <p className="mt-2 text-sm leading-relaxed">
          {selected.description}
        </p>
      </div>

      <SentenceBox label="Academic Writing Example">
        {selected.sentence}
      </SentenceBox>

      <p className="text-sm leading-relaxed text-slate-600">
        {selected.translation}
      </p>

      <Insight>
        <strong>Analogi:</strong> {selected.analogy}
      </Insight>
    </VisualCard>
  )
}

// ======================================================
// 2. EFFECT SIZE INTERPRETER
// ======================================================

function EffectSizeInterpreter() {
  const [beta, setBeta] = useState(-0.35)
  const [hours, setHours] = useState(4)
  const [margin, setMargin] = useState(0.25)

  const lower = Number((beta - margin).toFixed(2))
  const upper = Number((beta + margin).toFixed(2))

  const difference = Number((beta * hours).toFixed(2))

  const differenceLower = Number(
    (lower * hours).toFixed(2),
  )

  const differenceUpper = Number(
    (upper * hours).toFixed(2),
  )

  const includesZero =
    differenceLower <= 0 && differenceUpper >= 0

  const direction =
    difference < 0
      ? 'lower'
      : difference > 0
        ? 'higher'
        : 'equal'

  const sentence =
    difference === 0
      ? `A ${hours}-hour difference in daily caregiving time corresponded to an estimated 0.00-point difference in dietary diversity score.`
      : `A ${hours}-hour longer daily caregiving duration was associated with a ${Math.abs(difference).toFixed(2)}-point ${direction} dietary diversity score, holding other model covariates constant.`

  const maximum = 12

  function getX(value: number) {
    return 180 + (value / maximum) * 140
  }

  return (
    <VisualCard
      title="Effect Size Interpreter"
      description="Pahami makna koefisien regresi dalam konteks penelitian."
    >
      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-xl border border-blue-100 bg-blue-50 p-4">
          <p className="text-xs text-blue-700">
            Regression Coefficient
          </p>

          <p className="mt-2 text-3xl font-bold tabular-nums text-blue-900">
            {beta.toFixed(2)}
          </p>
        </div>

        <div className="rounded-xl border border-teal-100 bg-teal-50 p-4">
          <p className="text-xs text-teal-700">
            Caregiving Difference
          </p>

          <p className="mt-2 text-3xl font-bold tabular-nums text-teal-900">
            {hours}
          </p>

          <p className="text-xs text-teal-700">
            hours/day
          </p>
        </div>
      </div>

      <label className="block space-y-2">
        <span className="text-sm font-medium text-slate-700">
          Regression coefficient (β)
        </span>

        <input
          type="range"
          min={-1}
          max={1}
          step={0.05}
          value={beta}
          onChange={(event) =>
            setBeta(Number(event.target.value))
          }
          className="w-full accent-blue-600"
        />
      </label>

      <label className="block space-y-2">
        <span className="text-sm font-medium text-slate-700">
          Selisih waktu merawat: {hours} jam/hari
        </span>

        <input
          type="range"
          min={1}
          max={8}
          step={1}
          value={hours}
          onChange={(event) =>
            setHours(Number(event.target.value))
          }
          className="w-full accent-emerald-600"
        />
      </label>

      <label className="block space-y-2">
        <span className="text-sm font-medium text-slate-700">
          Simulated CI half-width: {margin.toFixed(2)}
        </span>

        <input
          type="range"
          min={0.05}
          max={0.5}
          step={0.05}
          value={margin}
          onChange={(event) =>
            setMargin(Number(event.target.value))
          }
          className="w-full accent-amber-500"
        />
      </label>

      {/* Formula visualization */}

      <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 text-center">
        <p className="text-xs font-semibold text-slate-500">
          ESTIMATED DIFFERENCE
        </p>

        <p className="mt-3 font-mono text-lg">
          ΔY = β × ΔX
        </p>

        <p className="mt-3 text-xl font-semibold text-slate-800">
          {beta.toFixed(2)} × {hours}
        </p>

        <p
          className={`mt-2 text-4xl font-bold tabular-nums ${
            difference < 0
              ? 'text-blue-600'
              : 'text-emerald-600'
          }`}
        >
          {difference.toFixed(2)}
        </p>

        <p className="mt-1 text-xs text-slate-500">
          Dietary diversity points
        </p>

        <p className="mt-3 text-sm text-slate-600">
          95% CI: {differenceLower.toFixed(2)} to{' '}
          {differenceUpper.toFixed(2)}
        </p>
      </div>

      {/* Confidence interval chart */}

      <div className="rounded-xl border border-slate-200 p-3">
        <svg
          viewBox="0 0 360 150"
          className="w-full"
          role="img"
          aria-label={`Estimated difference ${difference} points, interval ${differenceLower} to ${differenceUpper}`}
        >
          <rect
            x="40"
            y="24"
            width="140"
            height="80"
            fill="#eff6ff"
          />

          <rect
            x="180"
            y="24"
            width="140"
            height="80"
            fill="#f0fdf4"
          />

          {[-12, -8, -4, 0, 4, 8, 12].map((tick) => (
            <g key={tick}>
              <line
                x1={getX(tick)}
                x2={getX(tick)}
                y1="24"
                y2="104"
                stroke="#e2e8f0"
              />

              <text
                x={getX(tick)}
                y="122"
                textAnchor="middle"
                fontSize="10"
                fill="#64748b"
              >
                {tick}
              </text>
            </g>
          ))}

          <line
            x1={getX(0)}
            x2={getX(0)}
            y1="18"
            y2="104"
            stroke="#64748b"
            strokeDasharray="4 4"
          />

          <line
            x1={getX(differenceLower)}
            x2={getX(differenceUpper)}
            y1="65"
            y2="65"
            stroke="#0d9488"
            strokeWidth="3"
          />

          {[differenceLower, differenceUpper].map(
            (value, index) => (
              <line
                key={index}
                x1={getX(value)}
                x2={getX(value)}
                y1="57"
                y2="73"
                stroke="#0d9488"
                strokeWidth="2"
              />
            ),
          )}

          <circle
            cx={getX(difference)}
            cy="65"
            r="6"
            fill="#0d9488"
            stroke="white"
            strokeWidth="1.5"
          />

          <text
            x="180"
            y="143"
            textAnchor="middle"
            fontSize="11"
            fill="#475569"
          >
            Estimated dietary diversity difference
          </text>
        </svg>
      </div>

      <SentenceBox label="Academic Interpretation">
        {sentence}
      </SentenceBox>

      <CopyButton key={sentence} text={sentence} />

      <Insight>
        {includesZero
          ? 'Interval masih mencakup nol. Hasil memiliki ketidakpastian yang perlu dipertimbangkan ketika menafsirkan arah hubungan.'
          : 'Interval tidak mencakup nol. Namun, relevansi praktis perbedaan tersebut harus dinilai berdasarkan definisi skor dan konteks penelitian.'}
      </Insight>

      <p className="text-xs text-slate-500">
        Data simulasi regresi linear dengan koefisien tidak
        distandardisasi. Interpretasi mengasumsikan hubungan
        linear dan perbandingan dalam rentang data yang relevan.
      </p>
    </VisualCard>
  )
}

// ======================================================
// 3. INTERACTIVE LITERATURE COMPARISON
// ======================================================

const literatureStudies = [
  {
    name: 'Study A',
    estimate: -0.3,
    lower: -0.55,
    upper: -0.05,
    population: 'Adult caregivers',
    design: 'Cross-sectional',
    sample: 180,
    interpretation:
      'Menunjukkan estimasi hubungan negatif dengan interval yang tidak mencakup nol.',
  },
  {
    name: 'Study B',
    estimate: -0.15,
    lower: -0.5,
    upper: 0.2,
    population: 'Older caregivers',
    design: 'Cross-sectional',
    sample: 90,
    interpretation:
      'Estimasi mengarah negatif, tetapi masih memiliki ketidakpastian mengenai arah hubungan.',
  },
  {
    name: 'Study C',
    estimate: 0.1,
    lower: -0.2,
    upper: 0.4,
    population: 'Older women',
    design: 'Cohort',
    sample: 220,
    interpretation:
      'Estimasi mengarah positif dengan interval yang mencakup nol. Perbedaan desain perlu diperhatikan.',
  },
  {
    name: 'Our Study',
    estimate: -0.35,
    lower: -0.6,
    upper: -0.1,
    population: 'Older women',
    design: 'Cross-sectional',
    sample: 200,
    interpretation:
      'Menunjukkan estimasi hubungan negatif antara caregiving time dan dietary diversity.',
  },
]

function LiteratureComparison() {
  const [active, setActive] = useState(3)
  const selected = literatureStudies[active]

  const getX = (value: number) => 245 + value * 150

  return (
    <VisualCard
      title="Literature Comparison"
      description="Bandingkan estimasi hasil dan karakteristik beberapa penelitian."
    >
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {literatureStudies.map((study, index) => (
          <button
            key={study.name}
            type="button"
            aria-pressed={active === index}
            onClick={() => setActive(index)}
            className={`rounded-lg border p-3 text-xs font-semibold ${
              active === index
                ? 'border-emerald-400 bg-emerald-50 text-emerald-700'
                : 'border-slate-200 text-slate-600'
            }`}
          >
            {study.name}
          </button>
        ))}
      </div>

      {/* Forest plot */}

      <div className="rounded-xl border border-slate-200 p-3">
        <svg
          viewBox="0 0 380 260"
          className="w-full"
          role="img"
          aria-label="Forest plot of four hypothetical studies"
        >
          <line
            x1={getX(0)}
            x2={getX(0)}
            y1="20"
            y2="220"
            stroke="#64748b"
            strokeDasharray="4 4"
          />

          {literatureStudies.map((study, index) => {
            const y = 40 + index * 53
            const selectedStudy = active === index
            const color = selectedStudy
              ? '#0d9488'
              : '#64748b'

            return (
              <g key={study.name}>
                {selectedStudy && (
                  <rect
                    x="0"
                    y={y - 20}
                    width="380"
                    height="40"
                    rx="5"
                    fill="#f0fdfa"
                  />
                )}

                <text
                  x="7"
                  y={y + 4}
                  fontSize="12"
                  fill={color}
                  fontWeight={
                    selectedStudy ? 'bold' : 'normal'
                  }
                >
                  {study.name}
                </text>

                <line
                  x1={getX(study.lower)}
                  x2={getX(study.upper)}
                  y1={y}
                  y2={y}
                  stroke={color}
                  strokeWidth="2"
                />

                <rect
                  x={getX(study.estimate) - 5}
                  y={y - 5}
                  width="10"
                  height="10"
                  fill={color}
                  rx="1"
                />
              </g>
            )
          })}

          <line
            x1={getX(-0.8)}
            x2={getX(0.7)}
            y1="226"
            y2="226"
            stroke="#cbd5e1"
          />

          {[-0.8, -0.4, 0, 0.4, 0.7].map((tick) => (
            <text
              key={tick}
              x={getX(tick)}
              y="243"
              textAnchor="middle"
              fontSize="10"
              fill="#64748b"
            >
              {tick}
            </text>
          ))}
        </svg>

        <p className="text-center text-xs text-slate-500">
          Regression coefficient and 95% CI
        </p>
      </div>

      <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
        <p className="font-bold text-emerald-900">
          {selected.name}
        </p>

        <div className="mt-3 grid grid-cols-2 gap-3 text-sm">
          <div>
            <p className="text-xs text-emerald-700">
              Population
            </p>
            <p className="font-medium">
              {selected.population}
            </p>
          </div>

          <div>
            <p className="text-xs text-emerald-700">
              Study Design
            </p>
            <p className="font-medium">
              {selected.design}
            </p>
          </div>

          <div>
            <p className="text-xs text-emerald-700">
              Sample Size
            </p>
            <p className="font-medium">
              {selected.sample}
            </p>
          </div>

          <div>
            <p className="text-xs text-emerald-700">
              Coefficient
            </p>
            <p className="font-medium">
              {selected.estimate.toFixed(2)}
            </p>
          </div>
        </div>
      </div>

      <SentenceBox label="Interpretation">
        {selected.interpretation}
      </SentenceBox>

      <Insight>
        Arah estimasi yang berbeda tidak otomatis menunjukkan
        pertentangan ilmiah. Periksa definisi variabel, satuan,
        populasi, desain, dan ketidakpastian sebelum
        membandingkan penelitian.
      </Insight>

      <p className="text-xs text-slate-500">
        Seluruh artikel dalam grafik adalah simulasi.
        Grafik ini tidak menghitung pooled effect atau
        melakukan meta-analysis.
      </p>
    </VisualCard>
  )
}

// ======================================================
// 4. POSSIBLE MECHANISM EXPLORER
// ======================================================

const mechanisms = [
  {
    name: 'Time Constraint',
    middle: 'Less time for meal preparation',
    description:
      'Waktu merawat yang lebih lama mungkin membatasi waktu untuk merencanakan dan menyiapkan makanan.',
    outcome: 'Lower dietary diversity',
    sentence:
      'One possible explanation is that longer caregiving hours may limit the time available for meal planning and preparation.',
  },
  {
    name: 'Psychological Stress',
    middle: 'Higher psychological stress',
    description:
      'Tanggung jawab merawat mungkin berkaitan dengan stres yang memengaruhi rutinitas makan.',
    outcome: 'Changes in dietary habits',
    sentence:
      'Psychological stress may represent a potential pathway linking caregiving responsibilities to dietary habits.',
  },
  {
    name: 'Physical Fatigue',
    middle: 'Higher physical fatigue',
    description:
      'Kelelahan yang berkaitan dengan caregiving mungkin membatasi kesempatan melakukan aktivitas fisik.',
    outcome: 'Less leisure-time physical activity',
    sentence:
      'Physical fatigue may partly explain the observed association between caregiving time and leisure-time physical activity.',
  },
]

function PossibleMechanismExplorer() {
  const [active, setActive] = useState(0)
  const [measured, setMeasured] = useState(false)
  const mechanism = mechanisms[active]

  const discussion = measured
    ? `${mechanism.sentence} Although the proposed intermediate factor was measured, the causal pathway has not been established.`
    : `${mechanism.sentence} However, the proposed intermediate factor was not directly assessed in this study.`

  return (
    <VisualCard
      title="Possible Mechanism Explorer"
      description="Jelajahi kemungkinan jalur yang dapat menjelaskan hubungan penelitian."
    >
      <div className="grid grid-cols-3 gap-2">
        {mechanisms.map((item, index) => (
          <button
            key={item.name}
            type="button"
            aria-pressed={active === index}
            onClick={() => {
              setActive(index)
              setMeasured(false)
            }}
            className={`rounded-xl border p-3 text-xs font-semibold ${
              active === index
                ? 'border-emerald-300 bg-emerald-50 text-emerald-700'
                : 'border-slate-200 text-slate-600'
            }`}
          >
            {item.name}
          </button>
        ))}
      </div>

      <div className="rounded-xl border border-blue-200 bg-blue-50 p-4 text-center">
        <p className="text-xs font-semibold text-blue-700">
          EXPOSURE
        </p>

        <p className="mt-2 font-bold text-blue-900">
          Longer Caregiving Time
        </p>

        <p className="mt-1 text-xs text-blue-700">
          Measured in the study
        </p>
      </div>

      <div className="text-center">
        <ArrowDown />
        <p className="text-xs text-slate-500">
          Hypothesized pathway
        </p>
      </div>

      <div
        className={`rounded-xl border-2 border-dashed p-5 text-center ${
          measured
            ? 'border-emerald-400 bg-emerald-50'
            : 'border-amber-300 bg-amber-50'
        }`}
      >
        <p className="text-xs font-semibold text-slate-500">
          POTENTIAL INTERMEDIATE FACTOR
        </p>

        <p className="mt-2 font-bold text-slate-800">
          {mechanism.middle}
        </p>

        <span
          className={`mt-3 inline-block rounded-full px-3 py-1 text-xs font-semibold ${
            measured
              ? 'bg-emerald-100 text-emerald-700'
              : 'bg-amber-100 text-amber-700'
          }`}
        >
          {measured ? 'Measured' : 'Not measured'}
        </span>
      </div>

      <ArrowDown />

      <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-center">
        <p className="text-xs font-semibold text-emerald-700">
          OUTCOME
        </p>

        <p className="mt-2 font-bold text-emerald-900">
          {mechanism.outcome}
        </p>
      </div>

      <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-slate-200 p-4">
        <input
          type="checkbox"
          checked={measured}
          onChange={(event) =>
            setMeasured(event.target.checked)
          }
          className="mt-0.5 h-5 w-5 shrink-0 accent-emerald-600"
        />

        <span className="text-sm text-slate-700">
          Faktor perantara dalam diagram ikut diukur dalam
          penelitian simulasi.
        </span>
      </label>

      <p className="text-sm leading-relaxed text-slate-600">
        {mechanism.description}
      </p>

      <SentenceBox label="Generated Discussion">
        {discussion}
      </SentenceBox>

      <CopyButton key={discussion} text={discussion} />

      <Insight>
        Jalur pada diagram merupakan hipotesis.
        Pengukuran faktor perantara belum cukup untuk
        membuktikan mediasi atau hubungan sebab-akibat.
      </Insight>
    </VisualCard>
  )
}

// ======================================================
// 5. LIMITATIONS ANALYZER
// ======================================================

const limitations = [
  {
    name: 'Cross-sectional Design',
    source:
      'Paparan dan outcome diukur pada satu periode.',
    consequence:
      'Urutan waktu antara paparan dan outcome tidak dapat dipastikan.',
    impact:
      'Klaim sebab-akibat perlu dibatasi dan kemungkinan reverse causation perlu dipertimbangkan.',
    sentence:
      'Because of the cross-sectional design, the temporal relationships between caregiving time and dietary diversity could not be established.',
    future:
      'Future longitudinal studies could help clarify the temporal relationships.',
  },
  {
    name: 'Recall Bias',
    source:
      'Peserta melaporkan sendiri informasi caregiving atau kebiasaan makan.',
    consequence:
      'Peserta mungkin tidak mengingat informasi secara akurat.',
    impact:
      'Kesalahan pengukuran dapat memengaruhi estimasi hubungan. Arah pengaruhnya tidak selalu dapat dipastikan.',
    sentence:
      'Self-reported caregiving time and dietary information may have been subject to recall error.',
    future:
      'Future studies could incorporate repeated assessments or validated measurement instruments.',
  },
  {
    name: 'Residual Confounding',
    source:
      'Faktor relevan tidak diukur atau tidak dikendalikan secara memadai.',
    consequence:
      'Hubungan yang teramati mungkin masih dipengaruhi faktor lain.',
    impact:
      'Estimasi yang telah disesuaikan belum tentu merepresentasikan hubungan kausal.',
    sentence:
      'Residual confounding by unmeasured factors, including health status and social support, cannot be ruled out.',
    future:
      'Future studies should assess relevant confounders based on an explicit causal framework.',
  },
  {
    name: 'Limited Sample Size',
    source:
      'Jumlah peserta terbatas untuk pertanyaan dan analisis tertentu.',
    consequence:
      'Estimasi dapat memiliki interval kepercayaan yang lebih lebar.',
    impact:
      'Arah dan besarnya hubungan mungkin sulit dipastikan.',
    sentence:
      'The limited sample size may have reduced the precision of the estimated associations.',
    future:
      'Future studies with an appropriately planned sample size may provide more precise estimates.',
  },
  {
    name: 'Selection Bias',
    source:
      'Partisipasi atau pemilihan sampel berpotensi berkaitan dengan variabel penelitian.',
    consequence:
      'Hubungan dalam sampel dapat berbeda dari hubungan pada populasi target.',
    impact:
      'Validitas estimasi dapat terpengaruh. Arah bias bergantung pada mekanisme seleksi.',
    sentence:
      'Selection bias may have influenced the observed associations if participation was related to caregiving and health-related behaviors.',
    future:
      'Future studies could evaluate participation patterns and use recruitment strategies appropriate to the target population.',
  },
  {
    name: 'Limited Generalizability',
    source:
      'Peserta berasal dari populasi atau wilayah tertentu.',
    consequence:
      'Karakteristik peserta mungkin berbeda dari populasi lainnya.',
    impact:
      'Penerapan hasil di luar konteks penelitian perlu dipertimbangkan secara hati-hati.',
    sentence:
      'The generalizability of the findings to other populations and settings may be limited.',
    future:
      'Future studies in other relevant populations and settings could assess the applicability of these findings.',
  },
]

function LimitationsAnalyzer() {
  const [active, setActive] = useState(0)
  const limitation = limitations[active]

  return (
    <VisualCard
      title="Limitations Analyzer"
      description="Hubungkan keterbatasan penelitian dengan dampaknya terhadap interpretasi."
    >
      <div className="grid grid-cols-2 gap-2">
        {limitations.map((item, index) => (
          <button
            key={item.name}
            type="button"
            aria-pressed={active === index}
            onClick={() => setActive(index)}
            className={`rounded-xl border p-3 text-left text-xs font-semibold transition sm:text-sm ${
              active === index
                ? 'border-rose-300 bg-rose-50 text-rose-800'
                : 'border-slate-200 text-slate-600'
            }`}
          >
            {item.name}
          </button>
        ))}
      </div>

      <div className="rounded-xl border border-rose-200 bg-rose-50 p-4">
        <p className="text-xs font-bold text-rose-700">
          1. SOURCE OF LIMITATION
        </p>

        <p className="mt-2 text-sm leading-relaxed text-rose-900">
          {limitation.source}
        </p>
      </div>

      <ArrowDown />

      <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
        <p className="text-xs font-bold text-amber-700">
          2. POSSIBLE CONSEQUENCE
        </p>

        <p className="mt-2 text-sm leading-relaxed text-amber-900">
          {limitation.consequence}
        </p>
      </div>

      <ArrowDown />

      <div className="rounded-xl border border-blue-200 bg-blue-50 p-4">
        <p className="text-xs font-bold text-blue-700">
          3. IMPACT ON INTERPRETATION
        </p>

        <p className="mt-2 text-sm leading-relaxed text-blue-900">
          {limitation.impact}
        </p>
      </div>

      <SentenceBox label="Limitations Statement">
        {limitation.sentence}
      </SentenceBox>

      <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
        <p className="text-xs font-bold text-emerald-700">
          RECOMMENDED FUTURE RESEARCH
        </p>

        <p className="mt-2 text-sm leading-relaxed text-emerald-900">
          {limitation.future}
        </p>
      </div>

      <Insight>
        Keterbatasan yang baik tidak hanya menyebut kelemahan,
        tetapi juga menjelaskan kemungkinan konsekuensinya
        terhadap hasil penelitian.
      </Insight>
    </VisualCard>
  )
}

// ======================================================
// 6. INTERACTIVE DISCUSSION BUILDER
// ======================================================

const discussionParts = [
  {
    name: 'Main Findings',
    question:
      'Apa temuan utama yang menjawab tujuan penelitian?',
    style: 'border-blue-200 bg-blue-50 text-blue-800',
    content:
      'In the present study, longer caregiving time was associated with lower dietary diversity and less physical activity among older women, after adjustment for age and household income.',
  },
  {
    name: 'Interpretation',
    question:
      'Apa relevansi atau makna dari hasil tersebut?',
    style: 'border-teal-200 bg-teal-50 text-teal-800',
    content:
      'The observed associations suggest that caregiving duration may be relevant to understanding differences in health-related behaviors among older women.',
  },
  {
    name: 'Previous Studies',
    question:
      'Bagaimana temuan dibandingkan dengan literatur?',
    style: 'border-violet-200 bg-violet-50 text-violet-800',
    content:
      '[Insert verified comparisons with relevant previous studies, including citations.]',
  },
  {
    name: 'Possible Mechanisms',
    question:
      'Mengapa hubungan tersebut mungkin terjadi?',
    style: 'border-amber-200 bg-amber-50 text-amber-800',
    content:
      'One possible explanation is that longer caregiving hours may limit the time available for meal planning and leisure-time physical activity. However, these potential mechanisms were not directly assessed.',
  },
  {
    name: 'Strengths',
    question:
      'Apa aspek penelitian yang meningkatkan kegunaan bukti?',
    style: 'border-cyan-200 bg-cyan-50 text-cyan-800',
    content:
      'A strength of this study was the assessment of caregiving duration rather than caregiver status alone, allowing a more detailed examination of the exposure.',
  },
  {
    name: 'Limitations',
    question:
      'Apa keterbatasan dan dampaknya terhadap interpretasi?',
    style: 'border-rose-200 bg-rose-50 text-rose-800',
    content:
      'The cross-sectional design limited the assessment of temporal relationships. Self-reported measurements may have been subject to recall error, and residual confounding cannot be ruled out.',
  },
  {
    name: 'Implications and Future Research',
    question:
      'Apa manfaat dan langkah penelitian berikutnya?',
    style: 'border-emerald-200 bg-emerald-50 text-emerald-800',
    content:
      'The findings may inform further assessment of support needs among older caregivers. Future longitudinal studies could clarify temporal relationships and evaluate potential mechanisms.',
  },
]

function DiscussionBuilder() {
  const [values, setValues] = useState(
    discussionParts.map((part) => part.content),
  )

  const [active, setActive] = useState(0)

  const [showHeadings, setShowHeadings] = useState(false)

  const completed = values.filter(
    (value) => value.trim().length > 0,
  ).length

  const containsPlaceholder = values.some(
    (value) =>
      value.includes('[Insert verified comparisons'),
  )

  const text = values
    .map((value, index) => {
      if (!value.trim()) return ''

      return showHeadings
        ? `${discussionParts[index].name}\n${value.trim()}`
        : value.trim()
    })
    .filter(Boolean)
    .join('\n\n')

  const wordCount = values.reduce((sum, value) => {
    const trimmed = value.trim()

    return sum + (
      trimmed ? trimmed.split(/\s+/).length : 0
    )
  }, 0)

  function updateValue(value: string) {
    setValues((previous) =>
      previous.map((item, index) =>
        index === active ? value : item,
      ),
    )
  }

  return (
    <VisualCard
      title="Interactive Discussion Builder"
      description="Bangun bagian Discussion secara bertahap dari temuan utama sampai implikasi penelitian."
    >
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 p-4">
          <p className="text-xs text-slate-500">
            Sections Filled
          </p>

          <p className="mt-2 text-2xl font-bold text-emerald-600">
            {completed}/{discussionParts.length}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 p-4">
          <p className="text-xs text-slate-500">
            Total Words
          </p>

          <p className="mt-2 text-2xl font-bold text-slate-900">
            {wordCount}
          </p>
        </div>

        <div className="col-span-2 rounded-xl border border-slate-200 p-4 sm:col-span-1">
          <p className="text-xs text-slate-500">
            Current Section
          </p>

          <p className="mt-2 text-2xl font-bold text-slate-900">
            {active + 1}
          </p>
        </div>
      </div>

      <div className="flex gap-1">
        {discussionParts.map((part, index) => (
          <div
            key={part.name}
            className={`h-2 flex-1 rounded-full ${
              values[index].trim()
                ? 'bg-emerald-500'
                : 'bg-slate-100'
            }`}
          />
        ))}
      </div>

      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
        {discussionParts.map((part, index) => (
          <button
            key={part.name}
            type="button"
            aria-pressed={active === index}
            onClick={() => setActive(index)}
            className={`rounded-xl border p-3 text-left text-xs font-semibold transition ${
              active === index
                ? part.style
                : 'border-slate-200 text-slate-600'
            }`}
          >
            <span className="mr-2">
              {index + 1}.
            </span>

            {part.name}
          </button>
        ))}
      </div>

      <div
        className={`rounded-xl border p-4 ${discussionParts[active].style}`}
      >
        <h4 className="font-bold">
          {discussionParts[active].name}
        </h4>

        <p className="mt-2 text-sm">
          {discussionParts[active].question}
        </p>

        <textarea
          aria-label={discussionParts[active].name}
          value={values[active]}
          onChange={(event) =>
            updateValue(event.target.value)
          }
          rows={7}
          className="mt-4 w-full resize-y rounded-xl border border-slate-200 bg-white p-4 text-sm leading-relaxed text-slate-800 outline-none focus:ring-2 focus:ring-emerald-200"
        />
      </div>

      <div className="flex items-center justify-between">
        <button
          type="button"
          disabled={active === 0}
          onClick={() =>
            setActive((previous) => previous - 1)
          }
          className="rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-600 disabled:opacity-30"
        >
          Sebelumnya
        </button>

        <button
          type="button"
          disabled={active === discussionParts.length - 1}
          onClick={() =>
            setActive((previous) => previous + 1)
          }
          className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white disabled:opacity-30"
        >
          Selanjutnya
        </button>
      </div>

      {containsPlaceholder && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
          Bagian Previous Studies masih memiliki placeholder.
          Tambahkan perbandingan dari artikel ilmiah yang
          benar-benar ditemukan beserta referensinya.
        </div>
      )}

      <label className="flex items-center gap-2 text-sm text-slate-600">
        <input
          type="checkbox"
          checked={showHeadings}
          onChange={(event) =>
            setShowHeadings(event.target.checked)
          }
          className="h-4 w-4 accent-emerald-600"
        />

        Tampilkan subjudul pada draf
      </label>

      <article className="rounded-xl border border-slate-200 bg-slate-50 p-5 sm:p-7">
        <h4 className="mb-5 text-center font-serif text-xl font-bold text-slate-900">
          DISCUSSION
        </h4>

        <div className="space-y-5">
          {discussionParts.map((part, index) =>
            values[index].trim() ? (
              <div key={part.name}>
                {showHeadings && (
                  <h5 className="mb-2 font-semibold text-slate-800">
                    {part.name}
                  </h5>
                )}

                <p className="whitespace-pre-wrap font-serif text-sm leading-loose text-slate-800">
                  {values[index]}
                </p>
              </div>
            ) : null,
          )}
        </div>
      </article>

      <div className="flex flex-wrap items-start gap-2">
        <button
          type="button"
          onClick={() => {
            setValues(
              discussionParts.map((part) => part.content),
            )
            setActive(0)
          }}
          className="rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-600"
        >
          Load Example
        </button>

        <button
          type="button"
          onClick={() => {
            setValues(discussionParts.map(() => ''))
            setActive(0)
          }}
          className="rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-600"
        >
          Start From Scratch
        </button>

        <CopyButton key={text} text={text} />
      </div>

      <Insight>
        Draf ini menyediakan struktur penulisan, bukan
        pemeriksaan kebenaran ilmiah secara otomatis.
        Pastikan seluruh interpretasi sesuai hasil analisis,
        desain penelitian, dan referensi yang benar.
      </Insight>
    </VisualCard>
  )
}

// ======================================================
// 7. SCIENTIFIC CLAIM CHECKER
// ======================================================

const claimQuestions = [
  {
    context:
      'Penelitian cross-sectional menemukan hubungan antara caregiving time dan dietary diversity.',
    sentence:
      'Caregiving time causes lower dietary diversity.',
    correct: false,
    explanation:
      'Penelitian cross-sectional belum cukup untuk menetapkan hubungan sebab-akibat.',
    revision:
      'Longer caregiving time was associated with lower dietary diversity.',
  },
  {
    context:
      'Waktu menyiapkan makanan tidak diukur dalam penelitian.',
    sentence:
      'One possible explanation is that caregiving may limit meal preparation time.',
    correct: true,
    explanation:
      'Kalimat mengusulkan kemungkinan mekanisme tanpa menyatakannya sebagai fakta yang telah terbukti.',
    revision: '',
  },
  {
    context:
      'Hasil regresi tidak signifikan secara statistik dengan p = 0.38.',
    sentence:
      'There is no relationship between caregiving time and dietary diversity.',
    correct: false,
    explanation:
      'Ketidakcukupan bukti statistik tidak membuktikan hubungan pasti tidak ada.',
    revision:
      'The analysis did not provide sufficient statistical evidence of an association.',
  },
  {
    context:
      'Penelitian menggunakan data durasi caregiving yang dilaporkan sendiri oleh peserta.',
    sentence:
      'Self-reported caregiving time may have been subject to recall error.',
    correct: true,
    explanation:
      'Kalimat menjelaskan kemungkinan keterbatasan pengukuran tanpa menebak arah bias.',
    revision: '',
  },
  {
    context:
      'Peserta penelitian hanya berasal dari kelompok perempuan lanjut usia di satu wilayah.',
    sentence:
      'The findings apply to all caregivers worldwide.',
    correct: false,
    explanation:
      'Hasil penelitian tidak dapat langsung digeneralisasi kepada semua populasi.',
    revision:
      'The generalizability of the findings to other populations and settings may be limited.',
  },
  {
    context:
      'Penelitian cross-sectional tidak dapat memastikan urutan waktu paparan dan outcome.',
    sentence:
      'Future longitudinal studies could help clarify the temporal relationship.',
    correct: true,
    explanation:
      'Rekomendasi penelitian lanjutan secara langsung menanggapi keterbatasan desain.',
    revision: '',
  },
]

function ScientificClaimChecker() {
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState<
    Record<number, boolean>
  >({})

  const question = claimQuestions[index]

  const answered = answers[index] !== undefined

  const isCorrect =
    answered && answers[index] === question.correct

  const score = claimQuestions.filter(
    (item, position) =>
      answers[position] === item.correct,
  ).length

  const finished =
    Object.keys(answers).length === claimQuestions.length

  function answer(value: boolean) {
    setAnswers((previous) =>
      previous[index] !== undefined
        ? previous
        : { ...previous, [index]: value },
    )
  }

  function reset() {
    setIndex(0)
    setAnswers({})
  }

  return (
    <VisualCard
      title="Scientific Claim Checker"
      description="Uji kemampuanmu mengenali interpretasi dan klaim ilmiah yang tepat."
    >
      <div className="flex items-center justify-between text-xs font-semibold">
        <span className="text-slate-500">
          Question {index + 1} / {claimQuestions.length}
        </span>

        <span className="text-emerald-600">
          Score: {score}
        </span>
      </div>

      <div className="flex gap-1">
        {claimQuestions.map((item, position) => (
          <div
            key={position}
            className={`h-2 flex-1 rounded-full ${
              answers[position] === undefined
                ? position === index
                  ? 'bg-slate-400'
                  : 'bg-slate-100'
                : answers[position] === item.correct
                  ? 'bg-emerald-500'
                  : 'bg-rose-400'
            }`}
          />
        ))}
      </div>

      <SentenceBox label="Research Context">
        {question.context}
      </SentenceBox>

      <div className="rounded-xl border border-blue-100 bg-blue-50 p-5">
        <p className="font-medium leading-relaxed text-blue-900">
          {question.sentence}
        </p>
      </div>

      <p className="text-sm font-semibold text-slate-700">
        Apakah klaim ilmiah ini sudah tepat?
      </p>

      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          disabled={answered}
          onClick={() => answer(true)}
          className={`rounded-xl border p-3 text-sm font-semibold ${
            answers[index] === true
              ? 'border-emerald-500 bg-emerald-100 text-emerald-800'
              : 'border-emerald-200 bg-emerald-50 text-emerald-700'
          }`}
        >
          Tepat
        </button>

        <button
          type="button"
          disabled={answered}
          onClick={() => answer(false)}
          className={`rounded-xl border p-3 text-sm font-semibold ${
            answers[index] === false
              ? 'border-rose-500 bg-rose-100 text-rose-800'
              : 'border-rose-200 bg-rose-50 text-rose-700'
          }`}
        >
          Kurang Tepat
        </button>
      </div>

      {answered && (
        <div
          aria-live="polite"
          className={`rounded-xl border p-4 ${
            isCorrect
              ? 'border-emerald-200 bg-emerald-50'
              : 'border-rose-200 bg-rose-50'
          }`}
        >
          <p
            className={`font-semibold ${
              isCorrect
                ? 'text-emerald-700'
                : 'text-rose-700'
            }`}
          >
            {isCorrect
              ? 'Jawaban benar!'
              : 'Jawaban belum tepat.'}
          </p>

          <p className="mt-2 text-sm leading-relaxed text-slate-700">
            {question.explanation}
          </p>

          {question.revision && (
            <div className="mt-3 rounded-lg bg-white p-3">
              <p className="text-xs font-semibold text-slate-500">
                Recommended Revision
              </p>

              <p className="mt-2 text-sm font-medium leading-relaxed text-slate-800">
                {question.revision}
              </p>
            </div>
          )}
        </div>
      )}

      <div className="flex justify-between gap-2">
        <button
          type="button"
          disabled={index === 0}
          onClick={() =>
            setIndex((previous) => previous - 1)
          }
          className="rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-600 disabled:opacity-30"
        >
          Sebelumnya
        </button>

        {index < claimQuestions.length - 1 ? (
          <button
            type="button"
            disabled={!answered}
            onClick={() =>
              setIndex((previous) => previous + 1)
            }
            className="rounded-lg bg-slate-900 px-4 py-2 text-sm text-white disabled:opacity-30"
          >
            Selanjutnya
          </button>
        ) : (
          <button
            type="button"
            onClick={reset}
            className="rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-600"
          >
            Ulangi
          </button>
        )}
      </div>

      {finished && (
        <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-6 text-center">
          <p className="text-sm font-semibold text-emerald-800">
            Final Score
          </p>

          <p className="mt-2 text-4xl font-bold text-emerald-700">
            {Math.round(
              (score / claimQuestions.length) * 100,
            )}
            %
          </p>

          <p className="mt-2 text-sm text-emerald-700">
            {score} dari {claimQuestions.length} jawaban benar
          </p>
        </div>
      )}
    </VisualCard>
  )
}

// ======================================================
// MAIN COMPONENT
// ======================================================

export default function DiscussionWritingVisuals() {
  return (
    <section className="mt-10 space-y-6">
      <header className="rounded-2xl border border-emerald-100 bg-gradient-to-br from-emerald-50 via-white to-teal-50 p-5 sm:p-7">
        <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">
          Discussion Writing Interactive Lab
        </h2>

        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
          Pelajari cara mengubah hasil analisis statistik
          menjadi interpretasi ilmiah, membandingkan bukti,
          menjelaskan kemungkinan mekanisme, dan membahas
          keterbatasan penelitian.
        </p>
      </header>

      {/* Fundamental Understanding */}

      <h3 className="text-lg font-bold text-slate-900">
        Fundamental Understanding
      </h3>

      <div className="grid items-start gap-5 xl:grid-cols-2">
        <ResultsDiscussionComparison />
        <EffectSizeInterpreter />
      </div>

      {/* Critical Thinking */}

      <h3 className="text-lg font-bold text-slate-900">
        Scientific Reasoning
      </h3>

      <div className="grid items-start gap-5 xl:grid-cols-2">
        <LiteratureComparison />
        <PossibleMechanismExplorer />
      </div>

      {/* Limitations and Interpretation */}

      <h3 className="text-lg font-bold text-slate-900">
        Critical Appraisal
      </h3>

      <div className="grid items-start gap-5 xl:grid-cols-2">
        <LimitationsAnalyzer />
        <ScientificClaimChecker />
      </div>

      {/* Academic Writing */}

      <h3 className="text-lg font-bold text-slate-900">
        Academic Writing Practice
      </h3>

      <DiscussionBuilder />
    </section>
  )
}
