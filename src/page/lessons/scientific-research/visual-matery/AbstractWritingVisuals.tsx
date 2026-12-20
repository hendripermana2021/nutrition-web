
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

function countWords(text: string): number {
  const trimmed = text.trim()

  return trimmed ? trimmed.split(/\s+/).length : 0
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
      setStatus('Gagal menyalin. Silakan salin secara manual.')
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

// ======================================================
// ABSTRACT DATA
// ======================================================

const abstractParts = [
  {
    name: 'Background',
    question: 'Mengapa penelitian dilakukan?',
    description:
      'Menjelaskan konteks dan alasan penelitian secara singkat.',
    analogy:
      'Seperti menjelaskan alasan mengapa sebuah perjalanan perlu dilakukan.',
    color: '#2563eb',
    style: 'border-blue-200 bg-blue-50 text-blue-800',
    sentence:
      'Caregiving responsibilities may influence the daily routines of older women, including their dietary habits and physical activity.',
    translation:
      'Tanggung jawab merawat anggota keluarga mungkin memengaruhi rutinitas sehari-hari perempuan lanjut usia, termasuk kebiasaan makan dan aktivitas fisik.',
    budget: 30,
  },
  {
    name: 'Objective',
    question: 'Apa yang ingin diketahui?',
    description:
      'Menjelaskan variabel utama dan populasi yang diteliti.',
    analogy:
      'Seperti menentukan alamat tujuan sebelum memulai perjalanan.',
    color: '#9333ea',
    style: 'border-violet-200 bg-violet-50 text-violet-800',
    sentence:
      'This study aimed to examine the associations of caregiving time with dietary diversity and physical activity among older women.',
    translation:
      'Penelitian ini bertujuan mengkaji hubungan waktu merawat dengan keragaman makanan dan aktivitas fisik pada perempuan lanjut usia.',
    budget: 25,
  },
  {
    name: 'Methods',
    question: 'Bagaimana penelitian dilakukan?',
    description:
      'Menjelaskan desain, peserta, pengukuran, dan pendekatan analisis.',
    analogy:
      'Seperti resep yang menjelaskan bahan utama dan cara memasak.',
    color: '#0d9488',
    style: 'border-teal-200 bg-teal-50 text-teal-800',
    sentence:
      'This cross-sectional study included 200 older women. Caregiving time was assessed in hours per day, while dietary diversity and weekly physical activity were assessed using questionnaires. Multiple linear regression was used to estimate the associations after adjustment for age and household income.',
    translation:
      'Penelitian potong lintang ini melibatkan 200 perempuan lanjut usia. Waktu merawat diukur dalam jam per hari, sedangkan keragaman makanan dan aktivitas fisik mingguan dinilai menggunakan kuesioner. Regresi linear berganda digunakan dengan penyesuaian usia dan pendapatan rumah tangga.',
    budget: 75,
  },
  {
    name: 'Results',
    question: 'Apa yang ditemukan?',
    description:
      'Melaporkan arah hubungan, besar estimasi, dan ketidakpastian hasil.',
    analogy:
      'Seperti menunjukkan nilai pada termometer, bukan hanya mengatakan udara terasa panas.',
    color: '#d97706',
    style: 'border-amber-200 bg-amber-50 text-amber-800',
    sentence:
      'Each additional hour of caregiving per day was associated with a 0.35-point lower dietary diversity score (95% CI: -0.60 to -0.10) and 12 fewer minutes of physical activity per week (95% CI: -20 to -4), after adjustment for age and household income.',
    translation:
      'Setiap tambahan satu jam waktu merawat per hari berhubungan dengan skor keragaman makanan yang lebih rendah sebesar 0.35 poin dan aktivitas fisik yang lebih rendah sebesar 12 menit per minggu.',
    budget: 90,
  },
  {
    name: 'Conclusion',
    question: 'Apa kesimpulan utama?',
    description:
      'Menjawab tujuan penelitian tanpa melebihi kekuatan bukti.',
    analogy:
      'Seperti seorang detektif yang memberikan kesimpulan berdasarkan bukti.',
    color: '#16a34a',
    style: 'border-emerald-200 bg-emerald-50 text-emerald-800',
    sentence:
      'Longer caregiving time was associated with lower dietary diversity and less physical activity among older women. Longitudinal research is needed to clarify the temporal relationships.',
    translation:
      'Waktu merawat yang lebih lama berhubungan dengan keragaman makanan dan aktivitas fisik yang lebih rendah pada perempuan lanjut usia. Penelitian longitudinal diperlukan untuk memperjelas urutan waktu hubungan tersebut.',
    budget: 30,
  },
]

// ======================================================
// 1. ANATOMY OF AN ABSTRACT
// ======================================================

function AbstractAnatomy() {
  const [active, setActive] = useState(0)
  const selected = abstractParts[active]

  return (
    <VisualCard
      title="Anatomy of an Abstract"
      description="Kenali fungsi setiap komponen abstrak penelitian."
    >
      <div className="space-y-2">
        {abstractParts.map((part, index) => (
          <div key={part.name}>
            <button
              type="button"
              aria-pressed={active === index}
              onClick={() => setActive(index)}
              className={`flex w-full items-center gap-3 rounded-xl border p-3 text-left transition ${
                active === index
                  ? part.style
                  : 'border-slate-200 bg-white hover:bg-slate-50'
              }`}
            >
              <div
                style={{
                  backgroundColor: part.color,
                }}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-sm font-bold text-white"
              >
                {index + 1}
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold">
                  {part.name}
                </p>

                <p className="mt-1 text-xs opacity-75">
                  {part.question}
                </p>
              </div>

              <span aria-hidden="true" className="text-lg">
                {active === index ? '−' : '+'}
              </span>
            </button>

            {index < abstractParts.length - 1 && (
              <div className="ml-7 h-3 w-px bg-slate-200" />
            )}
          </div>
        ))}
      </div>

      <div className={`rounded-xl border p-4 ${selected.style}`}>
        <p className="font-semibold">
          {selected.name}
        </p>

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
// 2. ABSTRACT WORD BUDGET
// ======================================================

function AbstractWordBudget() {
  const [limit, setLimit] = useState(250)

  const [allocations, setAllocations] = useState(
    abstractParts.map((part) => part.budget),
  )

  const total = allocations.reduce(
    (sum, value) => sum + value,
    0,
  )

  const remaining = limit - total
  const chartMaximum = Math.max(total, limit, 1)

  function reset() {
    setLimit(250)
    setAllocations(abstractParts.map((part) => part.budget))
  }

  return (
    <VisualCard
      title="Abstract Word Budget"
      description="Atur jumlah kata untuk setiap bagian abstrak."
    >
      <label className="block space-y-2">
        <span className="text-xs font-semibold text-slate-600">
          Word Limit
        </span>

        <select
          value={limit}
          onChange={(event) =>
            setLimit(Number(event.target.value))
          }
          className="w-full rounded-xl border border-slate-200 bg-white p-3 text-sm"
        >
          {[150, 200, 250, 300, 350].map((value) => (
            <option key={value} value={value}>
              {value} words
            </option>
          ))}
        </select>
      </label>

      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-xl border border-slate-200 p-4">
          <p className="text-xs text-slate-500">
            Total Allocation
          </p>

          <p className="mt-2 text-3xl font-bold tabular-nums text-slate-900">
            {total}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 p-4">
          <p className="text-xs text-slate-500">
            Remaining Words
          </p>

          <p
            className={`mt-2 text-3xl font-bold tabular-nums ${
              remaining < 0
                ? 'text-rose-600'
                : 'text-emerald-600'
            }`}
          >
            {remaining}
          </p>
        </div>
      </div>

      <div className="flex h-6 overflow-hidden rounded-lg bg-slate-100">
        {abstractParts.map((part, index) => (
          <div
            key={part.name}
            title={`${part.name}: ${allocations[index]} words`}
            style={{
              width: `${(allocations[index] / chartMaximum) * 100}%`,
              backgroundColor: part.color,
            }}
            className="h-full transition-all duration-300"
          />
        ))}
      </div>

      <div className="space-y-4">
        {abstractParts.map((part, index) => (
          <label key={part.name} className="block">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span
                  style={{ backgroundColor: part.color }}
                  className="h-3 w-3 rounded-full"
                />

                <span className="text-sm font-medium text-slate-700">
                  {part.name}
                </span>
              </div>

              <span className="text-sm font-semibold tabular-nums text-slate-800">
                {allocations[index]} words
              </span>
            </div>

            <input
              type="range"
              min={0}
              max={200}
              step={5}
              value={allocations[index]}
              onChange={(event) => {
                const value = Number(event.target.value)

                setAllocations((previous) =>
                  previous.map((item, position) =>
                    position === index ? value : item,
                  ),
                )
              }}
              className="mt-2 w-full"
              style={{ accentColor: part.color }}
            />
          </label>
        ))}
      </div>

      <div
        aria-live="polite"
        className={`rounded-xl border p-4 text-sm ${
          remaining < 0
            ? 'border-rose-200 bg-rose-50 text-rose-800'
            : 'border-emerald-200 bg-emerald-50 text-emerald-800'
        }`}
      >
        {remaining < 0
          ? `Alokasi melebihi batas sebanyak ${Math.abs(remaining)} kata.`
          : remaining === 0
            ? 'Alokasi tepat sesuai batas jumlah kata.'
            : `Masih tersedia ${remaining} kata tambahan.`}
      </div>

      <button
        type="button"
        onClick={reset}
        className="rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-600"
      >
        Reset Word Budget
      </button>

      <Insight>
        Memenuhi batas kata belum menjamin abstrak lengkap.
        Jangan menghilangkan hasil utama atau informasi metode
        yang diperlukan untuk memahami penelitian.
      </Insight>
    </VisualCard>
  )
}

// ======================================================
// 3. STATISTICAL RESULT CONVERTER
// ======================================================

function StatisticalResultConverter() {
  const [beta, setBeta] = useState(-0.35)
  const [margin, setMargin] = useState(0.25)

  const lower = Number((beta - margin).toFixed(2))
  const upper = Number((beta + margin).toFixed(2))

  const includesZero = lower <= 0 && upper >= 0

  const direction =
    beta < 0 ? 'lower' : beta > 0 ? 'higher' : 'no difference'

  const sentence =
    beta === 0
      ? `Each additional hour of caregiving per day corresponded to an estimated 0.00-point difference in dietary diversity score (95% CI: ${lower.toFixed(2)} to ${upper.toFixed(2)}).`
      : `Each additional hour of caregiving per day was associated with a ${Math.abs(beta).toFixed(2)}-point ${direction} dietary diversity score (95% CI: ${lower.toFixed(2)} to ${upper.toFixed(2)}).`

  const ticks = [-1.5, -1, -0.5, 0, 0.5, 1, 1.5]

  function getX(value: number) {
    return 180 + value * 100
  }

  return (
    <VisualCard
      title="Statistical Result Converter"
      description="Ubah hasil regresi menjadi kalimat Results dalam abstrak."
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
            95% Confidence Interval
          </p>

          <p className="mt-2 text-lg font-bold tabular-nums text-teal-900">
            {lower.toFixed(2)} to {upper.toFixed(2)}
          </p>
        </div>
      </div>

      <label className="block space-y-2">
        <span className="text-sm font-medium text-slate-700">
          Unstandardized coefficient (β)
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
          className="w-full accent-teal-600"
        />
      </label>

      {/* Confidence interval plot */}

      <div className="rounded-xl border border-slate-200 p-3">
        <svg
          viewBox="0 0 360 170"
          className="w-full"
          role="img"
          aria-label={`Coefficient ${beta}, confidence interval ${lower} to ${upper}`}
        >
          <rect
            x="30"
            y="25"
            width="150"
            height="100"
            rx="4"
            fill="#eff6ff"
          />

          <rect
            x="180"
            y="25"
            width="150"
            height="100"
            rx="4"
            fill="#f0fdf4"
          />

          <text
            x="105"
            y="16"
            textAnchor="middle"
            fontSize="10"
            fill="#2563eb"
          >
            Negative association
          </text>

          <text
            x="255"
            y="16"
            textAnchor="middle"
            fontSize="10"
            fill="#16a34a"
          >
            Positive association
          </text>

          {ticks.map((tick) => (
            <g key={tick}>
              <line
                x1={getX(tick)}
                x2={getX(tick)}
                y1="25"
                y2="125"
                stroke="#cbd5e1"
                strokeDasharray="3 4"
              />

              <text
                x={getX(tick)}
                y="143"
                textAnchor="middle"
                fontSize="10"
                fill="#64748b"
              >
                {tick}
              </text>
            </g>
          ))}

          {/* Null reference */}

          <line
            x1={getX(0)}
            x2={getX(0)}
            y1="20"
            y2="125"
            stroke="#64748b"
            strokeWidth="1.5"
            strokeDasharray="5 4"
          />

          {/* Confidence interval */}

          <line
            x1={getX(lower)}
            x2={getX(upper)}
            y1="75"
            y2="75"
            stroke="#0d9488"
            strokeWidth="3"
          />

          {[lower, upper].map((value, index) => (
            <line
              key={index}
              x1={getX(value)}
              x2={getX(value)}
              y1="66"
              y2="84"
              stroke="#0d9488"
              strokeWidth="2"
            />
          ))}

          {/* Point estimate */}

          <circle
            cx={getX(beta)}
            cy="75"
            r="7"
            fill="#0d9488"
            stroke="white"
            strokeWidth="2"
          />

          <text
            x={getX(beta)}
            y="58"
            textAnchor="middle"
            fontSize="12"
            fontWeight="bold"
            fill="#0f766e"
          >
            {beta.toFixed(2)}
          </text>

          <text
            x="180"
            y="163"
            textAnchor="middle"
            fontSize="10"
            fill="#64748b"
          >
            Dietary diversity points per additional hour/day
          </text>
        </svg>
      </div>

      <SentenceBox label="Generated Abstract Results">
        {sentence}
      </SentenceBox>

      <CopyButton text={sentence} />

      <Insight>
        {includesZero
          ? 'Interval mencakup nol. Estimasi belum cukup meyakinkan untuk menolak hipotesis nol pada taraf dua sisi 5%, berdasarkan asumsi model.'
          : 'Interval tidak mencakup nol. Hasil mendukung adanya asosiasi berdasarkan model, tetapi tidak membuktikan hubungan sebab-akibat.'}
      </Insight>

      <p className="text-xs text-slate-500">
        Interval dibentuk secara manual untuk simulasi konsep,
        bukan dihitung dari dataset penelitian.
      </p>
    </VisualCard>
  )
}

// ======================================================
// 4. INTERACTIVE ABSTRACT BUILDER
// ======================================================

function AbstractBuilder() {
  const [values, setValues] = useState(
    abstractParts.map((part) => part.sentence),
  )

  const [limit, setLimit] = useState(250)

  const [format, setFormat] = useState<
    'structured' | 'unstructured'
  >('structured')

  const totalWords = values.reduce(
    (sum, value) => sum + countWords(value),
    0,
  )

  const completedSections = values.filter(
    (value) => value.trim().length > 0,
  ).length

  const remaining = limit - totalWords

  const abstractText = values
    .map((value, index) => {
      if (!value.trim()) return ''

      return format === 'structured'
        ? `${abstractParts[index].name}: ${value.trim()}`
        : value.trim()
    })
    .filter(Boolean)
    .join(format === 'structured' ? '\n\n' : ' ')

  function updateValue(index: number, value: string) {
    setValues((previous) =>
      previous.map((item, position) =>
        position === index ? value : item,
      ),
    )
  }

  return (
    <VisualCard
      title="Interactive Abstract Builder"
      description="Tulis, edit, dan susun abstrak lengkap secara langsung."
    >
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="space-y-2">
          <span className="text-xs font-semibold text-slate-600">
            Word Limit
          </span>

          <select
            value={limit}
            onChange={(event) =>
              setLimit(Number(event.target.value))
            }
            className="w-full rounded-xl border border-slate-200 bg-white p-3 text-sm"
          >
            {[150, 200, 250, 300, 350].map((value) => (
              <option key={value} value={value}>
                {value} words
              </option>
            ))}
          </select>
        </label>

        <label className="space-y-2">
          <span className="text-xs font-semibold text-slate-600">
            Abstract Format
          </span>

          <select
            value={format}
            onChange={(event) =>
              setFormat(
                event.target.value === 'structured'
                  ? 'structured'
                  : 'unstructured',
              )
            }
            className="w-full rounded-xl border border-slate-200 bg-white p-3 text-sm"
          >
            <option value="structured">
              Structured Abstract
            </option>

            <option value="unstructured">
              Unstructured Abstract
            </option>
          </select>
        </label>
      </div>

      {/* Live word counter */}

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 p-3">
          <p className="text-xs text-slate-500">
            Total Words
          </p>

          <p className="mt-2 text-2xl font-bold text-slate-900">
            {totalWords}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 p-3">
          <p className="text-xs text-slate-500">
            Sections Filled
          </p>

          <p className="mt-2 text-2xl font-bold text-emerald-600">
            {completedSections}/5
          </p>
        </div>

        <div className="col-span-2 rounded-xl border border-slate-200 p-3 sm:col-span-1">
          <p className="text-xs text-slate-500">
            Remaining Words
          </p>

          <p
            className={`mt-2 text-2xl font-bold ${
              remaining < 0
                ? 'text-rose-600'
                : 'text-emerald-600'
            }`}
          >
            {remaining}
          </p>
        </div>
      </div>

      <div className="h-3 overflow-hidden rounded-full bg-slate-100">
        <div
          style={{
            width: `${Math.min((totalWords / limit) * 100, 100)}%`,
          }}
          className={`h-full rounded-full transition-all duration-300 ${
            remaining < 0 ? 'bg-rose-500' : 'bg-emerald-500'
          }`}
        />
      </div>

      {/* Abstract editors */}

      {abstractParts.map((part, index) => (
        <div key={part.name}>
          <label
            className={`block rounded-xl border p-4 ${part.style}`}
          >
            <div className="flex items-center justify-between gap-3">
              <span className="font-semibold">
                {part.name}
              </span>

              <span className="text-xs">
                {countWords(values[index])} words
              </span>
            </div>

            <span className="mt-1 block text-xs opacity-80">
              {part.question}
            </span>

            <textarea
              value={values[index]}
              onChange={(event) =>
                updateValue(index, event.target.value)
              }
              rows={index === 2 || index === 3 ? 5 : 3}
              placeholder={`Write your ${part.name.toLowerCase()}...`}
              className="mt-3 w-full resize-y rounded-xl border border-slate-200 bg-white p-3 text-sm leading-relaxed text-slate-800 outline-none focus:ring-2 focus:ring-emerald-200"
            />
          </label>

          {index < abstractParts.length - 1 && <ArrowDown />}
        </div>
      ))}

      {/* Generated abstract */}

      <article className="rounded-xl border border-slate-200 bg-slate-50 p-5 sm:p-7">
        <h4 className="mb-5 text-center font-serif text-xl font-bold text-slate-900">
          ABSTRACT
        </h4>

        {format === 'structured' ? (
          <div className="space-y-4 font-serif text-sm leading-loose text-slate-800">
            {abstractParts.map((part, index) =>
              values[index].trim() ? (
                <div key={part.name}>
                  <strong>{part.name}: </strong>
                  {values[index]}
                </div>
              ) : null,
            )}
          </div>
        ) : (
          <p className="font-serif text-sm leading-loose text-slate-800">
            {abstractText}
          </p>
        )}
      </article>

      {remaining < 0 && (
        <p
          role="status"
          className="rounded-xl bg-rose-50 p-3 text-sm text-rose-700"
        >
          Abstrak melebihi batas sebanyak{' '}
          {Math.abs(remaining)} kata.
        </p>
      )}

      <div className="flex flex-wrap items-start gap-2">
        <button
          type="button"
          onClick={() =>
            setValues(
              abstractParts.map((part) => part.sentence),
            )
          }
          className="rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-600"
        >
          Load Example
        </button>

        <button
          type="button"
          onClick={() =>
            setValues(abstractParts.map(() => ''))
          }
          className="rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-600"
        >
          Start From Scratch
        </button>

        <CopyButton
          key={abstractText}
          text={abstractText}
        />
      </div>

      <Insight>
        Jumlah kata dihitung berdasarkan pemisah spasi dan
        tidak memasukkan subjudul. Ketentuan penghitungan kata
        jurnal dapat berbeda. Seluruh hasil pada contoh ini
        merupakan data simulasi.
      </Insight>
    </VisualCard>
  )
}

// ======================================================
// 5. ABSTRACT ALIGNMENT CHECKER
// ======================================================

const alignmentSections = [
  {
    name: 'Objective',
    description: 'Outcome yang menjadi tujuan penelitian.',
    color: 'border-violet-200 bg-violet-50',
  },
  {
    name: 'Methods',
    description: 'Outcome yang diukur dan dianalisis.',
    color: 'border-blue-200 bg-blue-50',
  },
  {
    name: 'Results',
    description: 'Outcome yang hasilnya dilaporkan.',
    color: 'border-amber-200 bg-amber-50',
  },
  {
    name: 'Conclusion',
    description: 'Outcome yang disebutkan dalam kesimpulan.',
    color: 'border-emerald-200 bg-emerald-50',
  },
]

const outcomes = [
  'Dietary diversity',
  'Physical activity',
]

function AbstractAlignmentChecker() {
  const [matrix, setMatrix] = useState<boolean[][]>([
    [true, true],
    [true, true],
    [true, false],
    [true, true],
  ])

  function toggle(section: number, outcome: number) {
    setMatrix((previous) =>
      previous.map((row, index) =>
        index === section
          ? row.map((value, position) =>
              position === outcome ? !value : value,
            )
          : row,
      ),
    )
  }

  const messages = outcomes.flatMap((outcome, index) => {
    const objective = matrix[0][index]
    const methods = matrix[1][index]
    const results = matrix[2][index]
    const conclusion = matrix[3][index]

    const warnings: string[] = []

    if (objective && !methods) {
      warnings.push(
        `${outcome} merupakan tujuan penelitian tetapi metode belum menjelaskan pengukurannya.`,
      )
    }

    if (objective && !results) {
      warnings.push(
        `Hasil utama ${outcome} belum dilaporkan.`,
      )
    }

    if (results && !methods) {
      warnings.push(
        `Hasil ${outcome} dilaporkan tanpa metode pengukuran yang ditandai.`,
      )
    }

    if (conclusion && !results) {
      warnings.push(
        `Kesimpulan ${outcome} tidak didukung hasil yang dilaporkan.`,
      )
    }

    if (conclusion && !objective) {
      warnings.push(
        `Periksa relevansi kesimpulan ${outcome} karena tidak termasuk tujuan yang ditandai.`,
      )
    }

    return warnings
  })

  const hasObjective = matrix[0].some(Boolean)

  return (
    <VisualCard
      title="Abstract Alignment Checker"
      description="Pelajari bagaimana tujuan, metode, hasil, dan kesimpulan harus saling mendukung."
    >
      <div className="space-y-3">
        {alignmentSections.map((section, sectionIndex) => (
          <div key={section.name}>
            <div className={`rounded-xl border p-4 ${section.color}`}>
              <p className="font-semibold text-slate-800">
                {section.name}
              </p>

              <p className="mt-1 text-xs text-slate-600">
                {section.description}
              </p>

              <div className="mt-3 grid grid-cols-2 gap-2">
                {outcomes.map((outcome, outcomeIndex) => {
                  const checked =
                    matrix[sectionIndex][outcomeIndex]

                  return (
                    <button
                      key={outcome}
                      type="button"
                      aria-pressed={checked}
                      onClick={() =>
                        toggle(sectionIndex, outcomeIndex)
                      }
                      className={`rounded-lg border p-3 text-xs font-semibold transition ${
                        checked
                          ? 'border-emerald-300 bg-white text-emerald-700'
                          : 'border-slate-200 bg-white/50 text-slate-400'
                      }`}
                    >
                      {checked ? '✓' : '−'} {outcome}
                    </button>
                  )
                })}
              </div>
            </div>

            {sectionIndex < alignmentSections.length - 1 && (
              <ArrowDown />
            )}
          </div>
        ))}
      </div>

      <div
        aria-live="polite"
        className={`rounded-xl border p-4 ${
          messages.length > 0 || !hasObjective
            ? 'border-rose-200 bg-rose-50'
            : 'border-emerald-200 bg-emerald-50'
        }`}
      >
        <p className="font-semibold text-slate-800">
          {messages.length > 0
            ? 'Potential Inconsistency Detected'
            : !hasObjective
              ? 'Research Objective Missing'
              : 'Outcome Alignment Check Passed'}
        </p>

        {messages.length > 0 ? (
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-rose-800">
            {messages.map((message, index) => (
              <li key={index}>{message}</li>
            ))}
          </ul>
        ) : (
          <p className="mt-2 text-sm text-slate-700">
            {hasObjective
              ? 'Tidak ditemukan ketidaksesuaian outcome berdasarkan pilihan yang ditandai.'
              : 'Tentukan setidaknya satu outcome pada tujuan penelitian.'}
          </p>
        )}
      </div>

      <button
        type="button"
        onClick={() =>
          setMatrix([
            [true, true],
            [true, true],
            [true, false],
            [true, true],
          ])
        }
        className="rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-600"
      >
        Reset Scenario
      </button>

      <Insight>
        Pada skenario awal, penelitian bertujuan mengkaji
        dietary diversity dan physical activity, tetapi hanya
        hasil dietary diversity yang dilaporkan. Coba
        tambahkan physical activity pada bagian Results
        untuk memperbaiki ketidaksesuaian.
      </Insight>

      <p className="text-xs text-slate-500">
        Pemeriksa ini berbasis pilihan outcome, bukan analisis
        otomatis terhadap kualitas atau kebenaran teks abstrak.
      </p>
    </VisualCard>
  )
}

// ======================================================
// 6. ABSTRACT WRITING CHALLENGE
// ======================================================

const questions = [
  {
    context:
      'Sebuah penelitian cross-sectional menemukan asosiasi antara caregiving time dengan dietary diversity.',
    sentence:
      'Caregiving causes poor nutrition among older women.',
    correct: false,
    explanation:
      'Kalimat mengklaim hubungan sebab-akibat dan memperluas outcome dari dietary diversity menjadi poor nutrition.',
    revision:
      'Longer caregiving time was associated with lower dietary diversity among older women.',
  },
  {
    context:
      'Penelitian telah selesai dan melibatkan 200 peserta.',
    sentence:
      'This cross-sectional study included 200 older women.',
    correct: true,
    explanation:
      'Kalimat menjelaskan desain penelitian dan jumlah peserta secara ringkas.',
    revision: '',
  },
  {
    context:
      'Hasil regresi memiliki β = -0.35 dan 95% CI: -0.60 to -0.10.',
    sentence:
      'The results were statistically significant.',
    correct: false,
    explanation:
      'Kalimat tersebut terlalu umum untuk menjadi satu-satunya laporan hasil utama. Arah, besar hubungan, dan interval kepercayaan belum dilaporkan.',
    revision:
      'Each additional hour of caregiving per day was associated with a 0.35-point lower dietary diversity score (95% CI: -0.60 to -0.10).',
  },
  {
    context:
      'Penelitian masih berupa proposal dan pengumpulan data belum dimulai.',
    sentence:
      'This study found that caregiving time was associated with dietary diversity.',
    correct: false,
    explanation:
      'Proposal tidak boleh melaporkan hasil penelitian yang belum diperoleh.',
    revision:
      'This study aims to examine the association between caregiving time and dietary diversity.',
  },
  {
    context:
      'Hasil regresi memiliki β = 0.12 dan 95% CI: -0.20 to 0.44.',
    sentence:
      'The estimate was imprecise and compatible with both negative and positive associations.',
    correct: true,
    explanation:
      'Kalimat menyampaikan ketidakpastian secara tepat tanpa mengklaim bahwa hubungan pasti tidak ada.',
    revision: '',
  },
]

function AbstractWritingChallenge() {
  const [index, setIndex] = useState(0)

  const [answers, setAnswers] = useState<
    Record<number, boolean>
  >({})

  const question = questions[index]

  const answered = answers[index] !== undefined

  const isCorrect =
    answered && answers[index] === question.correct

  const score = questions.filter(
    (item, position) =>
      answers[position] === item.correct,
  ).length

  const finished =
    Object.keys(answers).length === questions.length

  function answer(value: boolean) {
    if (answered) return

    setAnswers((previous) => ({
      ...previous,
      [index]: value,
    }))
  }

  function reset() {
    setIndex(0)
    setAnswers({})
  }

  return (
    <VisualCard
      title="Abstract Writing Challenge"
      description="Identifikasi apakah kalimat abstrak sudah sesuai dengan konteks penelitian."
    >
      <div className="flex items-center justify-between text-xs font-semibold">
        <span className="text-slate-500">
          Question {index + 1} / {questions.length}
        </span>

        <span className="text-emerald-600">
          Score: {score}
        </span>
      </div>

      <div className="flex gap-1">
        {questions.map((item, position) => (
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
        Apakah kalimat ini sudah tepat?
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
                Perbaikan
              </p>

              <p className="mt-2 text-sm font-medium leading-relaxed text-slate-800">
                {question.revision}
              </p>
            </div>
          )}
        </div>
      )}

      <div className="flex items-center justify-between gap-2">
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

        {index < questions.length - 1 ? (
          <button
            type="button"
            disabled={!answered}
            onClick={() =>
              setIndex((previous) => previous + 1)
            }
            className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white disabled:opacity-30"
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
        <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-5 text-center">
          <p className="text-sm font-semibold text-emerald-800">
            Final Score
          </p>

          <p className="mt-2 text-4xl font-bold text-emerald-700">
            {Math.round((score / questions.length) * 100)}%
          </p>

          <p className="mt-2 text-sm text-emerald-700">
            {score} dari {questions.length} jawaban benar
          </p>
        </div>
      )}
    </VisualCard>
  )
}

// ======================================================
// MAIN COMPONENT
// ======================================================

export default function AbstractWritingVisuals() {
  return (
    <section className="mt-10 space-y-6">
      <header className="rounded-2xl border border-emerald-100 bg-gradient-to-br from-emerald-50 via-white to-teal-50 p-5 sm:p-7">
        <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">
          Abstract Writing Interactive Lab
        </h2>

        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
          Pelajari bagaimana sebuah penelitian diringkas
          menjadi abstrak ilmiah yang jelas, akurat,
          terstruktur, dan sesuai dengan bukti.
        </p>
      </header>

      {/* Fundamental Concepts */}

      <h3 className="text-lg font-bold text-slate-900">
        Fundamental Concepts
      </h3>

      <div className="grid items-start gap-5 xl:grid-cols-2">
        <AbstractAnatomy />
        <AbstractWordBudget />
      </div>

      {/* Research Application */}

      <h3 className="text-lg font-bold text-slate-900">
        Research Application
      </h3>

      <div className="grid items-start gap-5 xl:grid-cols-2">
        <StatisticalResultConverter />
        <AbstractAlignmentChecker />
      </div>

      {/* Writing Practice */}

      <h3 className="text-lg font-bold text-slate-900">
        Abstract Writing Practice
      </h3>

      <AbstractBuilder />

      {/* Knowledge Evaluation */}

      <h3 className="text-lg font-bold text-slate-900">
        Test Your Understanding
      </h3>

      <AbstractWritingChallenge />
    </section>
  )
}
