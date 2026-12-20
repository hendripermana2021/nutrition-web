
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

function SliderField({
  label,
  value,
  min,
  max,
  step = 1,
  onChange,
  suffix = '',
  decimals = 0,
}: {
  label: string
  value: number
  min: number
  max: number
  step?: number
  onChange: (value: number) => void
  suffix?: string
  decimals?: number
}) {
  return (
    <label className="block space-y-2">
      <div className="flex items-center justify-between gap-3">
        <span className="text-sm font-medium text-slate-700">
          {label}
        </span>

        <span className="shrink-0 text-sm font-bold tabular-nums text-slate-900">
          {value.toFixed(decimals)}
          {suffix}
        </span>
      </div>

      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) =>
          onChange(Number(event.target.value))
        }
        className="w-full accent-emerald-600"
      />
    </label>
  )
}

function NumberField({
  label,
  value,
  onChange,
}: {
  label: string
  value: string
  onChange: (value: string) => void
}) {
  return (
    <label className="block space-y-2">
      <span className="text-xs font-semibold text-slate-600">
        {label}
      </span>

      <input
        type="number"
        step="any"
        value={value}
        onChange={(event) =>
          onChange(event.target.value)
        }
        className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100"
      />
    </label>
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
      setStatus(
        'Tidak dapat menyalin otomatis. Silakan salin secara manual.',
      )
    }
  }

  return (
    <div className="space-y-2">
      <button
        type="button"
        disabled={!text.trim()}
        onClick={copy}
        className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 disabled:opacity-40"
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

function percentage(numerator: number, denominator: number) {
  return denominator > 0
    ? (numerator / denominator) * 100
    : 0
}

// ======================================================
// 1. PARTICIPANT FLOW SIMULATOR
// ======================================================

function ParticipantFlowSimulator() {
  const [screened, setScreened] = useState(250)
  const [excluded, setExcluded] = useState(30)
  const [notEnrolled, setNotEnrolled] = useState(20)
  const [missing, setMissing] = useState(10)

  const eligible = screened - excluded
  const enrolled = eligible - notEnrolled
  const analyzed = enrolled - missing

  const retention = percentage(analyzed, screened)

  const sentence =
    `Of the ${screened} individuals assessed for eligibility, ` +
    `${excluded} were excluded. Of the ${eligible} eligible individuals, ` +
    `${enrolled} were enrolled. ` +
    `A total of ${analyzed} participants were included in the final analysis ` +
    `after excluding ${missing} participants with missing data.`

  function reset() {
    setScreened(250)
    setExcluded(30)
    setNotEnrolled(20)
    setMissing(10)
  }

  const stages = [
    {
      label: 'Assessed for Eligibility',
      value: screened,
      style: 'border-slate-200 bg-slate-50 text-slate-800',
    },
    {
      label: 'Eligible Participants',
      value: eligible,
      style: 'border-blue-200 bg-blue-50 text-blue-800',
    },
    {
      label: 'Enrolled Participants',
      value: enrolled,
      style: 'border-teal-200 bg-teal-50 text-teal-800',
    },
    {
      label: 'Final Analytical Sample',
      value: analyzed,
      style:
        'border-emerald-200 bg-emerald-50 text-emerald-800',
    },
  ]

  const losses = [
    `${excluded} ineligible participants`,
    `${notEnrolled} eligible individuals not enrolled`,
    `${missing} participants with missing data`,
  ]

  return (
    <VisualCard
      title="Participant Flow Simulator"
      description="Pahami perubahan jumlah peserta dari screening sampai analisis."
    >
      <SliderField
        label="Assessed for eligibility"
        value={screened}
        min={50}
        max={500}
        step={10}
        onChange={(value) => {
          setScreened(value)
          setExcluded(0)
          setNotEnrolled(0)
          setMissing(0)
        }}
      />

      <SliderField
        label="Ineligible participants"
        value={excluded}
        min={0}
        max={screened - 1}
        onChange={(value) => {
          setExcluded(value)
          setNotEnrolled(0)
          setMissing(0)
        }}
      />

      <SliderField
        label="Eligible but not enrolled"
        value={notEnrolled}
        min={0}
        max={eligible - 1}
        onChange={(value) => {
          setNotEnrolled(value)
          setMissing(0)
        }}
      />

      <SliderField
        label="Excluded due to missing data"
        value={missing}
        min={0}
        max={enrolled - 1}
        onChange={setMissing}
      />

      {/* Participant flow diagram */}

      <div className="space-y-2">
        {stages.map((stage, index) => (
          <div key={stage.label}>
            <div
              className={`rounded-xl border p-4 text-center ${stage.style}`}
            >
              <p className="text-xs font-semibold">
                {stage.label}
              </p>

              <p className="mt-2 text-3xl font-bold tabular-nums">
                {stage.value}
              </p>

              <div className="mx-auto mt-3 h-2 max-w-xs overflow-hidden rounded-full bg-white/60">
                <div
                  style={{
                    width: `${percentage(
                      stage.value,
                      screened,
                    )}%`,
                  }}
                  className="h-full rounded-full bg-current transition-all duration-300"
                />
              </div>
            </div>

            {index < stages.length - 1 && (
              <div className="flex items-center justify-center gap-3 py-2">
                <ArrowDown />

                <span className="rounded-md bg-rose-50 px-2 py-1 text-xs text-rose-700">
                  − {losses[index]}
                </span>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-4 text-center">
        <p className="text-xs font-semibold text-emerald-700">
          Overall Analytical Inclusion
        </p>

        <p className="mt-2 text-3xl font-bold text-emerald-800">
          {retention.toFixed(1)}%
        </p>
      </div>

      <SentenceBox label="Generated Participant Flow">
        {sentence}
      </SentenceBox>

      <CopyButton key={sentence} text={sentence} />

      <button
        type="button"
        onClick={reset}
        className="rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-600"
      >
        Reset Simulation
      </button>

      <Insight>
        Jumlah peserta yang dianalisis dapat berbeda untuk
        setiap model. Laporkan denominator masing-masing
        analisis dan alasan data tidak digunakan.
      </Insight>
    </VisualCard>
  )
}

// ======================================================
// 2. DENOMINATOR CALCULATOR
// ======================================================

function DenominatorCalculator() {
  const [total, setTotal] = useState(200)
  const [missing, setMissing] = useState(20)
  const [cases, setCases] = useState(90)

  const observed = total - missing
  const nonCases = observed - cases

  const correctPercentage = percentage(cases, observed)
  const allParticipantPercentage = percentage(cases, total)

  const sentence =
    `Among the ${observed} participants with available physical activity data, ` +
    `${cases} (${correctPercentage.toFixed(1)}%) were classified as physically inactive.`

  const categories = [
    {
      name: 'Physically inactive',
      value: cases,
      color: '#0d9488',
    },
    {
      name: 'Not classified as inactive',
      value: nonCases,
      color: '#93c5fd',
    },
    {
      name: 'Missing data',
      value: missing,
      color: '#cbd5e1',
    },
  ]

  return (
    <VisualCard
      title="Denominator Calculator"
      description="Pelajari bagaimana missing data memengaruhi perhitungan persentase."
    >
      <SliderField
        label="Total participants"
        value={total}
        min={50}
        max={500}
        step={10}
        onChange={(value) => {
          setTotal(value)
          setMissing(0)
          setCases((previous) =>
            Math.min(previous, value),
          )
        }}
      />

      <SliderField
        label="Missing outcome data"
        value={missing}
        min={0}
        max={total - 1}
        onChange={(value) => {
          setMissing(value)
          setCases((previous) =>
            Math.min(previous, total - value),
          )
        }}
      />

      <SliderField
        label="Physically inactive"
        value={cases}
        min={0}
        max={observed}
        onChange={setCases}
      />

      {/* Stacked distribution bar */}

      <div className="flex h-7 overflow-hidden rounded-lg bg-slate-100">
        {categories.map((category) => (
          <div
            key={category.name}
            title={`${category.name}: ${category.value}`}
            style={{
              backgroundColor: category.color,
              width: `${percentage(
                category.value,
                total,
              )}%`,
            }}
            className="h-full transition-all duration-300"
          />
        ))}
      </div>

      <div className="space-y-2">
        {categories.map((category) => (
          <div
            key={category.name}
            className="flex items-center gap-2"
          >
            <span
              style={{ backgroundColor: category.color }}
              className="h-3 w-3 shrink-0 rounded-sm"
            />

            <p className="flex-1 text-sm text-slate-600">
              {category.name}
            </p>

            <span className="font-semibold tabular-nums text-slate-800">
              {category.value}
            </span>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
          <p className="text-xs text-emerald-700">
            Available-case Percentage
          </p>

          <p className="mt-3 font-mono text-sm text-emerald-800">
            {cases} ÷ {observed} × 100%
          </p>

          <p className="mt-2 text-3xl font-bold text-emerald-800">
            {correctPercentage.toFixed(1)}%
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="text-xs text-slate-500">
            All-participant Denominator
          </p>

          <p className="mt-3 font-mono text-sm text-slate-700">
            {cases} ÷ {total} × 100%
          </p>

          <p className="mt-2 text-3xl font-bold text-slate-800">
            {allParticipantPercentage.toFixed(1)}%
          </p>
        </div>
      </div>

      <SentenceBox label="Generated Results">
        {sentence}
      </SentenceBox>

      <CopyButton key={sentence} text={sentence} />

      <Insight>
        {missing > 0
          ? `Status aktivitas fisik ${missing} peserta belum diketahui. Persentase berdasarkan data tersedia tidak otomatis mewakili seluruh populasi penelitian jika missing data bersifat sistematis.`
          : 'Seluruh peserta memiliki data outcome. Kedua denominator memberikan persentase yang sama.'}
      </Insight>
    </VisualCard>
  )
}

// ======================================================
// 3. TABLE 1 GENERATOR
// ======================================================

function ParticipantCharacteristics() {
  const [sample, setSample] = useState(200)
  const [meanAge, setMeanAge] = useState(68.4)
  const [sdAge, setSdAge] = useState(5.2)
  const [meanDiet, setMeanDiet] = useState(6.5)
  const [dietSD, setDietSD] = useState(1.4)
  const [medianCare, setMedianCare] = useState(3.0)
  const [q1, setQ1] = useState(1.5)
  const [q3, setQ3] = useState(5.0)
  const [missing, setMissing] = useState(20)
  const [inactive, setInactive] = useState(90)

  const available = sample - missing
  const prevalence = percentage(inactive, available)

  const rows = [
    {
      variable: 'Participants, n',
      value: String(sample),
      n: sample,
    },
    {
      variable: 'Age, years, mean (SD)',
      value: `${meanAge.toFixed(1)} (${sdAge.toFixed(1)})`,
      n: sample,
    },
    {
      variable: 'Caregiving time, hours/day, median (Q1–Q3)',
      value: `${medianCare.toFixed(1)} (${q1.toFixed(1)}–${q3.toFixed(1)})`,
      n: sample,
    },
    {
      variable: 'Dietary diversity score, mean (SD)',
      value: `${meanDiet.toFixed(1)} (${dietSD.toFixed(1)})`,
      n: sample,
    },
    {
      variable: 'Physically inactive, n (%)',
      value: `${inactive} (${prevalence.toFixed(1)}%)`,
      n: available,
    },
  ]

  const sentence =
    `A total of ${sample} older women were included in the study. ` +
    `The mean age was ${meanAge.toFixed(1)} years (SD ${sdAge.toFixed(1)}). ` +
    `The median caregiving time was ${medianCare.toFixed(1)} hours per day ` +
    `(Q1–Q3: ${q1.toFixed(1)}–${q3.toFixed(1)}). ` +
    `The mean dietary diversity score was ${meanDiet.toFixed(1)} points ` +
    `(SD ${dietSD.toFixed(1)}). ` +
    `Among participants with available physical activity data, ` +
    `${inactive} of ${available} (${prevalence.toFixed(1)}%) were classified as physically inactive.`

  const tableText = [
    'Table 1. Characteristics of study participants',
    'Characteristic\tValue\tAvailable n',
    ...rows.map(
      (row) => `${row.variable}\t${row.value}\t${row.n}`,
    ),
  ].join('\n')

  return (
    <VisualCard
      title="Interactive Table 1 Generator"
      description="Ubah statistik deskriptif dan lihat perubahan tabel karakteristik serta narasi Results."
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <SliderField
          label="Sample size"
          value={sample}
          min={50}
          max={500}
          step={10}
          onChange={(value) => {
            setSample(value)
            setMissing(0)
            setInactive((previous) =>
              Math.min(previous, value),
            )
          }}
        />

        <SliderField
          label="Mean age"
          value={meanAge}
          min={60}
          max={90}
          step={0.1}
          decimals={1}
          suffix=" years"
          onChange={setMeanAge}
        />

        <SliderField
          label="Age SD"
          value={sdAge}
          min={0}
          max={10}
          step={0.1}
          decimals={1}
          onChange={setSdAge}
        />

        <SliderField
          label="Mean dietary diversity"
          value={meanDiet}
          min={0}
          max={10}
          step={0.1}
          decimals={1}
          onChange={setMeanDiet}
        />

        <SliderField
          label="Dietary diversity SD"
          value={dietSD}
          min={0}
          max={3}
          step={0.1}
          decimals={1}
          onChange={setDietSD}
        />

        <SliderField
          label="Median caregiving time"
          value={medianCare}
          min={0}
          max={12}
          step={0.5}
          decimals={1}
          suffix=" h/day"
          onChange={(value) => {
            setMedianCare(value)
            setQ1((previous) =>
              Math.min(previous, value),
            )
            setQ3((previous) =>
              Math.max(previous, value),
            )
          }}
        />

        <SliderField
          label="First quartile (Q1)"
          value={q1}
          min={0}
          max={medianCare}
          step={0.5}
          decimals={1}
          onChange={setQ1}
        />

        <SliderField
          label="Third quartile (Q3)"
          value={q3}
          min={medianCare}
          max={24}
          step={0.5}
          decimals={1}
          onChange={setQ3}
        />

        <SliderField
          label="Missing physical activity data"
          value={missing}
          min={0}
          max={sample - 1}
          onChange={(value) => {
            setMissing(value)
            setInactive((previous) =>
              Math.min(previous, sample - value),
            )
          }}
        />

        <SliderField
          label="Physically inactive"
          value={inactive}
          min={0}
          max={available}
          onChange={setInactive}
        />
      </div>

      {/* Academic table */}

      <div className="overflow-x-auto rounded-xl border border-slate-200">
        <table className="w-full min-w-[450px] text-sm">
          <caption className="border-b border-slate-200 bg-slate-50 p-4 text-left font-semibold text-slate-800">
            Table 1. Characteristics of study participants
          </caption>

          <thead className="bg-slate-100">
            <tr>
              <th className="p-3 text-left">
                Characteristic
              </th>

              <th className="p-3 text-center">
                Value
              </th>

              <th className="p-3 text-right">
                Available n
              </th>
            </tr>
          </thead>

          <tbody>
            {rows.map((row) => (
              <tr
                key={row.variable}
                className="border-t border-slate-100"
              >
                <td className="p-3 text-slate-700">
                  {row.variable}
                </td>

                <td className="p-3 text-center font-medium tabular-nums">
                  {row.value}
                </td>

                <td className="p-3 text-right text-slate-500">
                  {row.n}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="text-xs leading-relaxed text-slate-500">
        SD: standard deviation. Q1: first quartile.
        Q3: third quartile. Percentages are calculated using
        available observations.
      </p>

      <div>
        <p className="mb-2 text-xs font-semibold text-slate-600">
          Copy table data (tab-separated)
        </p>

        <CopyButton key={tableText} text={tableText} />
      </div>

      <SentenceBox label="Generated Participant Characteristics">
        {sentence}
      </SentenceBox>

      <CopyButton key={sentence} text={sentence} />

      <Insight>
        Semua input merupakan ringkasan statistik simulasi
        yang dapat diedit secara independen, bukan statistik
        yang dihitung dari satu dataset. Dalam penelitian nyata,
        ambil nilai langsung dari output PROC MEANS,
        PROC UNIVARIATE, atau PROC FREQ.
      </Insight>
    </VisualCard>
  )
}

// ======================================================
// 4. GROUP COMPARISON LAB
// ======================================================

function GroupComparisonLab() {
  const [meanA, setMeanA] = useState(7.2)
  const [meanB, setMeanB] = useState(5.8)

  const difference = Number((meanB - meanA).toFixed(1))

  const direction =
    difference < 0
      ? 'lower'
      : difference > 0
        ? 'higher'
        : 'equal'

  const sentence =
    difference === 0
      ? `Both groups had the same mean dietary diversity score (${meanA.toFixed(1)} points).`
      : `The mean dietary diversity score was ${direction} in Group B than in Group A (${meanB.toFixed(1)} vs. ${meanA.toFixed(1)} points), with an observed mean difference of ${difference.toFixed(1)} points.`

  return (
    <VisualCard
      title="Group Comparison Lab"
      description="Ubah nilai rata-rata dua kelompok dan hasilkan narasi perbandingan."
    >
      <SliderField
        label="Group A — Mean score"
        value={meanA}
        min={0}
        max={10}
        step={0.1}
        decimals={1}
        onChange={setMeanA}
      />

      <SliderField
        label="Group B — Mean score"
        value={meanB}
        min={0}
        max={10}
        step={0.1}
        decimals={1}
        onChange={setMeanB}
      />

      {/* Bar chart */}

      <div className="rounded-xl border border-slate-200 p-3">
        <svg
          viewBox="0 0 320 240"
          className="w-full"
          role="img"
          aria-label={`Mean dietary diversity score: Group A ${meanA}, Group B ${meanB}`}
        >
          {[0, 2, 4, 6, 8, 10].map((tick) => {
            const y = 200 - tick * 17

            return (
              <g key={tick}>
                <line
                  x1="35"
                  x2="305"
                  y1={y}
                  y2={y}
                  stroke="#e2e8f0"
                  strokeDasharray="4 4"
                />

                <text
                  x="26"
                  y={y + 4}
                  fontSize="10"
                  textAnchor="end"
                  fill="#64748b"
                >
                  {tick}
                </text>
              </g>
            )
          })}

          {[
            {
              name: 'Group A',
              value: meanA,
              x: 70,
              color: '#0d9488',
            },
            {
              name: 'Group B',
              value: meanB,
              x: 205,
              color: '#2563eb',
            },
          ].map((group) => (
            <g key={group.name}>
              <rect
                x={group.x}
                y={200 - group.value * 17}
                width="65"
                height={group.value * 17}
                fill={group.color}
                rx="4"
                style={{
                  transition: 'all 200ms ease',
                }}
              />

              <text
                x={group.x + 32.5}
                y={191 - group.value * 17}
                fontSize="14"
                fontWeight="bold"
                textAnchor="middle"
                fill={group.color}
              >
                {group.value.toFixed(1)}
              </text>

              <text
                x={group.x + 32.5}
                y="220"
                fontSize="12"
                textAnchor="middle"
                fill="#475569"
              >
                {group.name}
              </text>
            </g>
          ))}
        </svg>

        <p className="text-center text-xs text-slate-500">
          Mean dietary diversity score (points)
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-xl border border-slate-200 p-4">
          <p className="text-xs text-slate-500">
            Mean Difference (B − A)
          </p>

          <p className="mt-2 text-3xl font-bold tabular-nums text-slate-900">
            {difference.toFixed(1)}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 p-4">
          <p className="text-xs text-slate-500">
            Direction
          </p>

          <p className="mt-2 text-2xl font-bold capitalize text-emerald-600">
            {direction}
          </p>
        </div>
      </div>

      <SentenceBox label="Generated Group Comparison">
        {sentence}
      </SentenceBox>

      <CopyButton key={sentence} text={sentence} />

      <Insight>
        Dua rata-rata saja tidak cukup untuk menentukan
        signifikansi statistik. Diperlukan informasi tambahan,
        seperti ukuran sampel, variasi data, dan metode
        analisis yang digunakan.
      </Insight>
    </VisualCard>
  )
}

// ======================================================
// 5. SAS OUTPUT TO RESULTS CONVERTER
// ======================================================

type RegressionModel = 'linear' | 'logistic'

function parsePValue(text: string) {
  const normalized = text.trim().replace(/^<\s*/, '')

  if (!normalized) return null

  const value = Number(normalized)

  if (
    !Number.isFinite(value) ||
    value <= 0 ||
    value > 1
  ) {
    return null
  }

  return {
    value,
    formatted: text.trim().startsWith('<')
      ? `p < ${normalized}`
      : `p = ${normalized}`,
  }
}

function SASOutputConverter() {
  const [model, setModel] =
    useState<RegressionModel>('linear')

  const [estimateText, setEstimateText] =
    useState('-0.35')

  const [lowerText, setLowerText] =
    useState('-0.60')

  const [upperText, setUpperText] =
    useState('-0.10')

  const [pText, setPText] =
    useState('0.006')

  const estimate = Number(estimateText)
  const lower = Number(lowerText)
  const upper = Number(upperText)

  const parsedP = parsePValue(pText)

  const isLinear = model === 'linear'

  const hasValidNumbers = [
    estimateText,
    lowerText,
    upperText,
  ].every(
    (value) =>
      value.trim() !== '' &&
      Number.isFinite(Number(value)),
  )

  const valid =
    hasValidNumbers &&
    lower <= estimate &&
    estimate <= upper &&
    lower < upper &&
    (isLinear || lower > 0) &&
    parsedP !== null

  const nullValue = isLinear ? 0 : 1

  const includesNull =
    lower <= nullValue && upper >= nullValue

  let sentence = ''

  if (valid && parsedP) {
    if (isLinear) {
      const direction = estimate < 0 ? 'lower' : 'higher'

      sentence =
        estimate === 0
          ? `The adjusted regression coefficient for caregiving time was 0.00 points per additional hour per day (95% CI: ${lower.toFixed(2)} to ${upper.toFixed(2)}; ${parsedP.formatted}).`
          : `After adjustment for age and household income, each additional hour of caregiving per day was associated with a ${Math.abs(estimate).toFixed(2)}-point ${direction} dietary diversity score (β = ${estimate.toFixed(2)}, 95% CI: ${lower.toFixed(2)} to ${upper.toFixed(2)}; ${parsedP.formatted}).`
    } else {
      sentence =
        `Compared with the shorter-caregiving group, ` +
        `the longer-caregiving group had ` +
        `${estimate > 1 ? 'higher' : estimate < 1 ? 'lower' : 'the same estimated'} ` +
        `adjusted odds of physical inactivity ` +
        `(adjusted OR = ${estimate.toFixed(2)}, ` +
        `95% CI: ${lower.toFixed(2)}–${upper.toFixed(2)}; ` +
        `${parsedP.formatted}).`
    }
  }

  function changeModel(value: RegressionModel) {
    setModel(value)

    if (value === 'linear') {
      setEstimateText('-0.35')
      setLowerText('-0.60')
      setUpperText('-0.10')
      setPText('0.006')
    } else {
      setEstimateText('1.40')
      setLowerText('1.05')
      setUpperText('1.87')
      setPText('0.022')
    }
  }

  const plotMin = valid
    ? Math.min(lower, nullValue)
    : 0

  const plotMax = valid
    ? Math.max(upper, nullValue)
    : 1

  const transform = (value: number) =>
    isLinear ? value : Math.log(value)

  const axisMin = valid ? transform(plotMin) : 0
  const axisMax = valid ? transform(plotMax) : 1

  const axisRange = Math.max(axisMax - axisMin, 0.00001)

  const getX = (value: number) =>
    40 +
    ((transform(value) - axisMin) / axisRange) * 240

  return (
    <VisualCard
      title="SAS Output to Results"
      description="Masukkan angka dari output regresi dan hasilkan contoh kalimat akademik."
    >
      <div className="grid grid-cols-2 gap-1 rounded-xl bg-slate-100 p-1">
        {(['linear', 'logistic'] as const).map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={model === item}
            onClick={() => changeModel(item)}
            className={`rounded-lg px-3 py-3 text-xs font-semibold sm:text-sm ${
              model === item
                ? 'bg-white text-emerald-700 shadow-sm'
                : 'text-slate-500'
            }`}
          >
            {item === 'linear'
              ? 'PROC REG'
              : 'PROC LOGISTIC'}
          </button>
        ))}
      </div>

      <div className="rounded-xl border border-slate-800 bg-slate-900 p-4 font-mono text-xs leading-relaxed text-emerald-300">
        <p className="text-slate-400">
          /* Illustrative SAS output */
        </p>

        <p className="mt-3">
          {isLinear
            ? 'Parameter Estimates'
            : 'Odds Ratio Estimates'}
        </p>

        <div className="mt-3 space-y-1">
          <div className="flex justify-between gap-3">
            <span>
              {isLinear ? 'Estimate (β)' : 'Odds Ratio'}
            </span>
            <span>{estimateText || '—'}</span>
          </div>

          <div className="flex justify-between gap-3">
            <span>95% CI Lower</span>
            <span>{lowerText || '—'}</span>
          </div>

          <div className="flex justify-between gap-3">
            <span>95% CI Upper</span>
            <span>{upperText || '—'}</span>
          </div>

          <div className="flex justify-between gap-3">
            <span>Pr &gt; Statistic</span>
            <span>{pText || '—'}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <NumberField
          label={isLinear ? 'Coefficient (β)' : 'Adjusted OR'}
          value={estimateText}
          onChange={setEstimateText}
        />

        <label className="block space-y-2">
          <span className="text-xs font-semibold text-slate-600">
            P-value
          </span>

          <input
            type="text"
            value={pText}
            onChange={(event) =>
              setPText(event.target.value)
            }
            placeholder="0.006 or <0.0001"
            className="w-full rounded-xl border border-slate-200 p-3 text-sm"
          />
        </label>

        <NumberField
          label="95% CI Lower"
          value={lowerText}
          onChange={setLowerText}
        />

        <NumberField
          label="95% CI Upper"
          value={upperText}
          onChange={setUpperText}
        />
      </div>

      {!valid ? (
        <p
          role="alert"
          className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700"
        >
          Periksa kembali input. Interval harus memiliki batas
          bawah yang lebih kecil daripada batas atas dan
          mencakup estimasi. Odds ratio dan intervalnya harus
          positif. P-value harus lebih dari 0 dan maksimal 1.
        </p>
      ) : (
        <>
          <div className="rounded-xl border border-slate-200 p-3">
            <svg
              viewBox="0 0 320 145"
              className="w-full"
              role="img"
              aria-label={`Estimate ${estimate}, confidence interval ${lower} to ${upper}`}
            >
              <line
                x1={getX(nullValue)}
                x2={getX(nullValue)}
                y1="20"
                y2="100"
                stroke="#64748b"
                strokeDasharray="4 4"
              />

              <line
                x1={getX(lower)}
                x2={getX(upper)}
                y1="60"
                y2="60"
                stroke="#0d9488"
                strokeWidth="3"
              />

              {[lower, upper].map((value, index) => (
                <line
                  key={index}
                  x1={getX(value)}
                  x2={getX(value)}
                  y1="52"
                  y2="68"
                  stroke="#0d9488"
                  strokeWidth="2"
                />
              ))}

              <circle
                cx={getX(estimate)}
                cy="60"
                r="6"
                fill="#0d9488"
              />

              <text
                x={getX(estimate)}
                y="43"
                fontSize="12"
                fontWeight="bold"
                textAnchor="middle"
                fill="#0f766e"
              >
                {estimate.toFixed(2)}
              </text>

              <text
                x={getX(nullValue)}
                y="115"
                fontSize="10"
                textAnchor="middle"
                fill="#64748b"
              >
                Null: {nullValue}
              </text>

              <text
                x="40"
                y="28"
                fontSize="10"
                textAnchor="middle"
                fill="#475569"
              >
                {plotMin.toFixed(2)}
              </text>

              <text
                x="280"
                y="28"
                fontSize="10"
                textAnchor="middle"
                fill="#475569"
              >
                {plotMax.toFixed(2)}
              </text>

              <text
                x="160"
                y="138"
                textAnchor="middle"
                fontSize="10"
                fill="#64748b"
              >
                {isLinear
                  ? 'Regression coefficient — linear scale'
                  : 'Odds ratio — logarithmic scale'}
              </text>
            </svg>
          </div>

          <SentenceBox label="Generated Academic Results">
            {sentence}
          </SentenceBox>

          <CopyButton key={sentence} text={sentence} />

          <Insight>
            {isLinear
              ? `Koefisien regresi linear menggunakan nilai nol sebagai nilai referensi. Interval ${includesNull ? 'mencakup' : 'tidak mencakup'} nol.`
              : `Odds ratio menggunakan nilai satu sebagai nilai referensi. Interval ${includesNull ? 'mencakup' : 'tidak mencakup'} satu. OR tidak sama dengan probabilitas maupun risk ratio.`}
          </Insight>
        </>
      )}

      <p className="text-xs leading-relaxed text-slate-500">
        Modul ini memformat angka yang dimasukkan pengguna.
        Modul tidak menjalankan regresi, menghitung ulang
        p-value, atau memastikan angka berasal dari model
        yang sama. Contoh menggunakan outcome dan kovariat
        yang telah ditentukan untuk simulasi.
      </p>
    </VisualCard>
  )
}

// ======================================================
// 6. CRUDE VS ADJUSTED MODEL
// ======================================================

function ModelComparison() {
  const [crude, setCrude] = useState(-0.5)
  const [adjusted, setAdjusted] = useState(-0.35)

  const difference = adjusted - crude

  const sentence =
    `The regression coefficient was ${crude.toFixed(2)} in the crude model ` +
    `and ${adjusted.toFixed(2)} after adjustment for age and household income.`

  const models = [
    {
      name: 'Crude',
      value: crude,
      color: '#64748b',
      y: 40,
    },
    {
      name: 'Adjusted',
      value: adjusted,
      color: '#0d9488',
      y: 95,
    },
  ]

  return (
    <VisualCard
      title="Crude vs Adjusted Model"
      description="Bandingkan estimasi sebelum dan setelah penyesuaian kovariat."
    >
      <SliderField
        label="Crude coefficient"
        value={crude}
        min={-1}
        max={1}
        step={0.05}
        decimals={2}
        onChange={setCrude}
      />

      <SliderField
        label="Adjusted coefficient"
        value={adjusted}
        min={-1}
        max={1}
        step={0.05}
        decimals={2}
        onChange={setAdjusted}
      />

      <div className="rounded-xl border border-slate-200 p-3">
        <svg
          viewBox="0 0 340 165"
          className="w-full"
          role="img"
          aria-label={`Crude coefficient ${crude}, adjusted coefficient ${adjusted}`}
        >
          <line
            x1="180"
            x2="180"
            y1="10"
            y2="125"
            stroke="#94a3b8"
            strokeDasharray="4 4"
          />

          {models.map((item) => (
            <g key={item.name}>
              <text
                x="5"
                y={item.y + 4}
                fontSize="11"
                fill="#475569"
              >
                {item.name}
              </text>

              <rect
                x={
                  item.value < 0
                    ? 180 + item.value * 100
                    : 180
                }
                y={item.y - 13}
                width={Math.abs(item.value) * 100}
                height="26"
                rx="4"
                fill={item.color}
                style={{
                  transition: 'all 200ms ease',
                }}
              />

              <text
                x="330"
                y={item.y + 4}
                fontSize="12"
                fontWeight="bold"
                textAnchor="end"
                fill={item.color}
              >
                {item.value.toFixed(2)}
              </text>
            </g>
          ))}

          <line
            x1="80"
            x2="280"
            y1="130"
            y2="130"
            stroke="#cbd5e1"
          />

          {[-1, -0.5, 0, 0.5, 1].map((tick) => (
            <text
              key={tick}
              x={180 + tick * 100}
              y="146"
              fontSize="10"
              textAnchor="middle"
              fill="#64748b"
            >
              {tick}
            </text>
          ))}
        </svg>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-xl border border-slate-200 p-4">
          <p className="text-xs text-slate-500">
            Crude Estimate
          </p>

          <p className="mt-2 text-2xl font-bold text-slate-800">
            {crude.toFixed(2)}
          </p>
        </div>

        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
          <p className="text-xs text-emerald-700">
            Adjusted Estimate
          </p>

          <p className="mt-2 text-2xl font-bold text-emerald-800">
            {adjusted.toFixed(2)}
          </p>
        </div>
      </div>

      <div className="rounded-xl bg-slate-50 p-4 text-center">
        <p className="text-xs text-slate-500">
          Coefficient Change (Adjusted − Crude)
        </p>

        <p className="mt-2 text-3xl font-bold text-slate-800">
          {difference.toFixed(2)}
        </p>
      </div>

      <SentenceBox label="Generated Model Comparison">
        {sentence}
      </SentenceBox>

      <CopyButton key={sentence} text={sentence} />

      <Insight>
        Perubahan koefisien setelah penyesuaian tidak
        secara otomatis membuktikan adanya perancuan.
        Periksa pemilihan kovariat, kelompok analisis,
        bentuk model, dan ketidakpastian estimasi.
      </Insight>
    </VisualCard>
  )
}

// ======================================================
// 7. INTERACTIVE RESULTS BUILDER
// ======================================================

const resultsSections = [
  {
    name: 'Participant Flow',
    description:
      'Laporkan jumlah peserta dan alasan eksklusi.',
    content:
      'A total of 200 older women were enrolled in the study. Physical activity data were available for 180 participants.',
    style: 'border-blue-200 bg-blue-50 text-blue-800',
  },
  {
    name: 'Participant Characteristics',
    description:
      'Ringkas karakteristik utama peserta penelitian.',
    content:
      'The mean age was 68.4 years (SD 5.2), and the median caregiving time was 3.0 hours per day (Q1–Q3: 1.5–5.0).',
    style:
      'border-violet-200 bg-violet-50 text-violet-800',
  },
  {
    name: 'Descriptive Results',
    description:
      'Laporkan distribusi exposure dan outcome.',
    content:
      'The mean dietary diversity score was 6.5 points (SD 1.4). Among the 180 participants with available physical activity data, 90 (50.0%) were classified as physically inactive.',
    style: 'border-teal-200 bg-teal-50 text-teal-800',
  },
  {
    name: 'Bivariate Analysis',
    description:
      'Laporkan hubungan atau perbedaan awal antarvariabel.',
    content:
      'The mean dietary diversity score was lower in the longer-caregiving group than in the shorter-caregiving group (5.8 vs. 7.2 points), with a mean difference of -1.4 points (95% CI: -1.9 to -0.9).',
    style: 'border-amber-200 bg-amber-50 text-amber-800',
  },
  {
    name: 'Multivariable Analysis',
    description:
      'Laporkan estimasi model setelah penyesuaian kovariat.',
    content:
      'After adjustment for age and household income, each additional hour of caregiving per day was associated with a 0.35-point lower dietary diversity score (β = -0.35, 95% CI: -0.60 to -0.10; p = 0.006) and 12 fewer minutes of physical activity per week (β = -12.0, 95% CI: -20.0 to -4.0; p = 0.003).',
    style:
      'border-emerald-200 bg-emerald-50 text-emerald-800',
  },
  {
    name: 'Sensitivity Analysis',
    description:
      'Laporkan hasil analisis alternatif jika dilakukan.',
    content:
      'In an alternative missing-data analysis, the regression coefficient for dietary diversity was -0.32 (95% CI: -0.58 to -0.06), compared with -0.35 in the primary analysis.',
    style: 'border-cyan-200 bg-cyan-50 text-cyan-800',
  },
]

const qualityChecklist = [
  'Jumlah peserta sesuai dengan dataset analisis.',
  'Persentase memiliki denominator yang sesuai.',
  'Satuan dan kelompok referensi telah dijelaskan.',
  'Ukuran efek dan interval kepercayaan telah dilaporkan.',
  'Seluruh outcome utama dilaporkan.',
  'Angka telah dicocokkan dengan tabel dan output SAS.',
  'Hasil tidak dicampur dengan spekulasi mekanisme.',
  'Analisis tambahan dijelaskan secara transparan.',
]

function ResultsBuilder() {
  const [active, setActive] = useState(0)

  const [values, setValues] = useState(
    resultsSections.map((item) => item.content),
  )

  const [checked, setChecked] = useState(
    qualityChecklist.map(() => false),
  )

  const selected = resultsSections[active]

  const completed = values.filter(
    (value) => value.trim().length > 0,
  ).length

  const verified = checked.filter(Boolean).length

  const resultsText = values
    .map((value, index) =>
      value.trim()
        ? `${resultsSections[index].name}\n\n${value.trim()}`
        : '',
    )
    .filter(Boolean)
    .join('\n\n')

  const wordCount = values.reduce(
    (sum, value) =>
      sum +
      (value.trim()
        ? value.trim().split(/\s+/).length
        : 0),
    0,
  )

  function updateText(value: string) {
    setValues((previous) =>
      previous.map((item, index) =>
        index === active ? value : item,
      ),
    )

    // The document was edited and should be reviewed again.
    setChecked(qualityChecklist.map(() => false))
  }

  function loadExample() {
    setValues(resultsSections.map((item) => item.content))
    setChecked(qualityChecklist.map(() => false))
    setActive(0)
  }

  function clear() {
    setValues(resultsSections.map(() => ''))
    setChecked(qualityChecklist.map(() => false))
    setActive(0)
  }

  return (
    <VisualCard
      title="Interactive Results Builder"
      description="Susun bagian Results penelitian dari karakteristik peserta sampai analisis utama."
    >
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 p-3">
          <p className="text-xs text-slate-500">
            Sections Filled
          </p>

          <p className="mt-2 text-2xl font-bold text-emerald-600">
            {completed}/{resultsSections.length}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 p-3">
          <p className="text-xs text-slate-500">
            Word Count
          </p>

          <p className="mt-2 text-2xl font-bold text-slate-800">
            {wordCount}
          </p>
        </div>

        <div className="col-span-2 rounded-xl border border-slate-200 p-3 sm:col-span-1">
          <p className="text-xs text-slate-500">
            Checklist Reviewed
          </p>

          <p className="mt-2 text-2xl font-bold text-emerald-600">
            {verified}/{qualityChecklist.length}
          </p>
        </div>
      </div>

      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {resultsSections.map((section, index) => (
          <button
            key={section.name}
            type="button"
            aria-pressed={active === index}
            onClick={() => setActive(index)}
            className={`rounded-xl border p-3 text-left text-xs font-semibold transition sm:text-sm ${
              active === index
                ? section.style
                : 'border-slate-200 text-slate-600'
            }`}
          >
            {index + 1}. {section.name}
          </button>
        ))}
      </div>

      <div className={`rounded-xl border p-4 ${selected.style}`}>
        <h4 className="font-bold">
          {selected.name}
        </h4>

        <p className="mt-2 text-sm leading-relaxed">
          {selected.description}
        </p>

        <textarea
          aria-label={selected.name}
          value={values[active]}
          onChange={(event) =>
            updateText(event.target.value)
          }
          rows={7}
          placeholder={`Write your ${selected.name.toLowerCase()}...`}
          className="mt-4 w-full resize-y rounded-xl border border-slate-200 bg-white p-4 text-sm leading-relaxed text-slate-800 outline-none focus:ring-2 focus:ring-emerald-200"
        />
      </div>

      <div className="flex justify-between gap-2">
        <button
          type="button"
          disabled={active === 0}
          onClick={() => setActive((value) => value - 1)}
          className="rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-600 disabled:opacity-30"
        >
          Sebelumnya
        </button>

        <button
          type="button"
          disabled={active === resultsSections.length - 1}
          onClick={() => setActive((value) => value + 1)}
          className="rounded-lg bg-emerald-600 px-4 py-2 text-sm text-white disabled:opacity-30"
        >
          Selanjutnya
        </button>
      </div>

      {/* Generated manuscript */}

      <article className="rounded-xl border border-slate-200 bg-slate-50 p-5 sm:p-7">
        <h4 className="mb-6 text-center font-serif text-xl font-bold text-slate-900">
          RESULTS
        </h4>

        <div className="space-y-5">
          {resultsSections.map((section, index) =>
            values[index].trim() ? (
              <div key={section.name}>
                <h5 className="mb-2 font-serif font-bold text-slate-900">
                  {section.name}
                </h5>

                <p className="whitespace-pre-wrap font-serif text-sm leading-loose text-slate-800">
                  {values[index]}
                </p>
              </div>
            ) : null,
          )}
        </div>
      </article>

      {/* Manual quality checklist */}

      <div className="rounded-xl border border-slate-200 p-5">
        <div className="flex items-center justify-between">
          <h4 className="font-semibold text-slate-900">
            Results Quality Checklist
          </h4>

          <span className="text-sm font-bold text-emerald-600">
            {verified}/{qualityChecklist.length}
          </span>
        </div>

        <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100">
          <div
            style={{
              width: `${percentage(
                verified,
                qualityChecklist.length,
              )}%`,
            }}
            className="h-full rounded-full bg-emerald-500 transition-all duration-300"
          />
        </div>

        <div className="mt-4 space-y-3">
          {qualityChecklist.map((item, index) => (
            <label
              key={item}
              className="flex cursor-pointer items-start gap-3 rounded-lg bg-slate-50 p-3"
            >
              <input
                type="checkbox"
                checked={checked[index]}
                onChange={(event) => {
                  const value = event.target.checked

                  setChecked((previous) =>
                    previous.map((status, position) =>
                      position === index ? value : status,
                    ),
                  )
                }}
                className="mt-0.5 h-4 w-4 shrink-0 accent-emerald-600"
              />

              <span className="text-sm leading-relaxed text-slate-700">
                {item}
              </span>
            </label>
          ))}
        </div>

        {verified === qualityChecklist.length && (
          <p className="mt-4 rounded-lg bg-emerald-50 p-3 text-sm text-emerald-700">
            Semua item telah ditandai. Pastikan pemeriksaan
            benar-benar dilakukan terhadap output analisis
            dan naskah penelitian.
          </p>
        )}
      </div>

      <div className="flex flex-wrap items-start gap-2">
        <button
          type="button"
          onClick={loadExample}
          className="rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-600"
        >
          Load Example
        </button>

        <button
          type="button"
          onClick={clear}
          className="rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-600"
        >
          Start From Scratch
        </button>

        <CopyButton key={resultsText} text={resultsText} />
      </div>

      <Insight>
        Checklist ini merupakan pemeriksaan mandiri,
        bukan validasi otomatis terhadap data.
        Analisis yang tidak dilakukan tidak perlu dimasukkan
        hanya untuk melengkapi template.
      </Insight>
    </VisualCard>
  )
}

// ======================================================
// MAIN COMPONENT
// ======================================================

export default function ResultsWritingVisuals() {
  return (
    <section className="mt-10 space-y-6">
      <header className="rounded-2xl border border-emerald-100 bg-gradient-to-br from-emerald-50 via-white to-teal-50 p-5 sm:p-7">
        <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">
          Results Writing Interactive Lab
        </h2>

        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
          Pelajari cara mengubah data, tabel, dan hasil
          analisis statistik menjadi bagian Results yang
          akurat, terstruktur, dan mudah dipahami.
        </p>
      </header>

      <h3 className="text-lg font-bold text-slate-900">
        Participant Flow and Descriptive Statistics
      </h3>

      <div className="grid items-start gap-5 xl:grid-cols-2">
        <ParticipantFlowSimulator />
        <DenominatorCalculator />
      </div>

      <ParticipantCharacteristics />

      <h3 className="text-lg font-bold text-slate-900">
        Statistical Results
      </h3>

      <div className="grid items-start gap-5 xl:grid-cols-2">
        <GroupComparisonLab />
        <ModelComparison />
      </div>

      <SASOutputConverter />

      <h3 className="text-lg font-bold text-slate-900">
        Academic Writing Practice
      </h3>

      <ResultsBuilder />
    </section>
  )
}
