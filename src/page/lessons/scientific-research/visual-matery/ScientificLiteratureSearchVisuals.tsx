
import {
  useId,
  useState,
  type ReactNode,
} from 'react'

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

function SliderField({
  label,
  value,
  min,
  max,
  onChange,
}: {
  label: string
  value: number
  min: number
  max: number
  onChange: (value: number) => void
}) {
  return (
    <label className="block space-y-2">
      <div className="flex items-center justify-between gap-3">
        <span className="text-sm font-medium text-slate-700">
          {label}
        </span>

        <span className="font-bold tabular-nums text-slate-900">
          {value}
        </span>
      </div>

      <input
        type="range"
        min={min}
        max={max}
        step={1}
        value={value}
        onChange={(event) =>
          onChange(Number(event.target.value))
        }
        className="w-full accent-emerald-600"
      />
    </label>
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
        Copy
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
// 1. BOOLEAN OPERATOR SIMULATOR
// ======================================================

type BooleanOperator = 'AND' | 'OR' | 'NOT'

const articles = [
  {
    id: 1,
    title: 'Dietary habits among informal caregivers',
    caregiving: true,
    nutrition: true,
  },
  {
    id: 2,
    title: 'Caregiving and psychological stress',
    caregiving: true,
    nutrition: false,
  },
  {
    id: 3,
    title: 'Dietary diversity among older adults',
    caregiving: false,
    nutrition: true,
  },
  {
    id: 4,
    title: 'Nutrition and family caregiving duration',
    caregiving: true,
    nutrition: true,
  },
  {
    id: 5,
    title: 'Physical activity in university students',
    caregiving: false,
    nutrition: false,
  },
  {
    id: 6,
    title: 'Caregiving responsibilities and mental health',
    caregiving: true,
    nutrition: false,
  },
  {
    id: 7,
    title: 'Diet quality in community-dwelling older adults',
    caregiving: false,
    nutrition: true,
  },
  {
    id: 8,
    title: 'Food preparation among older caregivers',
    caregiving: true,
    nutrition: true,
  },
]

function BooleanOperatorSimulator() {
  const [operator, setOperator] =
    useState<BooleanOperator>('AND')

  const diagramId = useId()
  const clipId = `${diagramId}-intersection`
  const maskId = `${diagramId}-difference`

  const onlyA = articles.filter(
    (article) => article.caregiving && !article.nutrition,
  ).length

  const onlyB = articles.filter(
    (article) => !article.caregiving && article.nutrition,
  ).length

  const both = articles.filter(
    (article) => article.caregiving && article.nutrition,
  ).length

  function matchesArticle(
    article: (typeof articles)[number],
  ) {
    switch (operator) {
      case 'AND':
        return article.caregiving && article.nutrition

      case 'OR':
        return article.caregiving || article.nutrition

      case 'NOT':
        return article.caregiving && !article.nutrition
    }
  }

  const results = articles.filter(matchesArticle)

  return (
    <VisualCard
      title="Boolean Operator Simulator"
      description="Pilih operator dan lihat bagaimana hasil pencarian berubah."
    >
      <div className="grid grid-cols-3 gap-1 rounded-xl bg-slate-100 p-1">
        {(['AND', 'OR', 'NOT'] as const).map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={operator === item}
            onClick={() => setOperator(item)}
            className={`rounded-lg p-3 text-sm font-bold transition ${
              operator === item
                ? 'bg-white text-emerald-700 shadow-sm'
                : 'text-slate-500'
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      {/* Venn Diagram */}

      <svg
        viewBox="0 0 360 240"
        className="w-full"
        role="img"
        aria-label={`Venn diagram: ${operator} returns ${results.length} records`}
      >
        <defs>
          <clipPath id={clipId}>
            <circle cx="130" cy="115" r="85" />
          </clipPath>

          <mask id={maskId}>
            <rect
              x="0"
              y="0"
              width="360"
              height="240"
              fill="white"
            />

            <circle
              cx="230"
              cy="115"
              r="85"
              fill="black"
            />
          </mask>
        </defs>

        <circle
          cx="130"
          cy="115"
          r="85"
          fill="#eff6ff"
          stroke="#2563eb"
          strokeWidth="2"
        />

        <circle
          cx="230"
          cy="115"
          r="85"
          fill="#f0fdfa"
          stroke="#0d9488"
          strokeWidth="2"
        />

        {operator === 'AND' && (
          <circle
            cx="230"
            cy="115"
            r="85"
            clipPath={`url(#${clipId})`}
            fill="#0d9488"
            fillOpacity="0.65"
          />
        )}

        {operator === 'OR' && (
          <>
            <circle
              cx="130"
              cy="115"
              r="85"
              fill="#0d9488"
              fillOpacity="0.35"
            />

            <circle
              cx="230"
              cy="115"
              r="85"
              fill="#0d9488"
              fillOpacity="0.35"
            />
          </>
        )}

        {operator === 'NOT' && (
          <circle
            cx="130"
            cy="115"
            r="85"
            mask={`url(#${maskId})`}
            fill="#0d9488"
            fillOpacity="0.65"
          />
        )}

        <text
          x="95"
          y="121"
          textAnchor="middle"
          fontSize="24"
          fontWeight="bold"
          fill="#0f172a"
        >
          {onlyA}
        </text>

        <text
          x="180"
          y="121"
          textAnchor="middle"
          fontSize="24"
          fontWeight="bold"
          fill="#0f172a"
        >
          {both}
        </text>

        <text
          x="265"
          y="121"
          textAnchor="middle"
          fontSize="24"
          fontWeight="bold"
          fill="#0f172a"
        >
          {onlyB}
        </text>

        <text
          x="100"
          y="222"
          textAnchor="middle"
          fontSize="12"
          fontWeight="bold"
          fill="#2563eb"
        >
          Caregiving
        </text>

        <text
          x="260"
          y="222"
          textAnchor="middle"
          fontSize="12"
          fontWeight="bold"
          fill="#0d9488"
        >
          Nutrition
        </text>
      </svg>

      <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-4 text-center">
        <p className="font-mono text-sm text-emerald-800">
          caregiving {operator} nutrition
        </p>

        <p className="mt-3 text-4xl font-bold text-emerald-800">
          {results.length}
        </p>

        <p className="mt-1 text-xs text-emerald-700">
          Matching records
        </p>
      </div>

      {/* Simulated search results */}

      <div className="space-y-2">
        {articles.map((article) => {
          const matched = matchesArticle(article)

          return (
            <div
              key={article.id}
              className={`flex items-start gap-3 rounded-xl border p-3 text-sm transition ${
                matched
                  ? 'border-emerald-200 bg-emerald-50'
                  : 'border-slate-200 bg-slate-50 opacity-50'
              }`}
            >
              <span
                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                  matched
                    ? 'bg-emerald-100 text-emerald-700'
                    : 'bg-slate-200 text-slate-500'
                }`}
              >
                {matched ? '✓' : '×'}
              </span>

              <div className="min-w-0">
                <p className="font-medium text-slate-800">
                  {article.title}
                </p>

                <div className="mt-2 flex flex-wrap gap-1">
                  {article.caregiving && (
                    <span className="rounded bg-blue-100 px-2 py-1 text-[11px] text-blue-700">
                      Caregiving
                    </span>
                  )}

                  {article.nutrition && (
                    <span className="rounded bg-teal-100 px-2 py-1 text-[11px] text-teal-700">
                      Nutrition
                    </span>
                  )}
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <Insight>
        {operator === 'AND'
          ? 'Hanya artikel yang memenuhi kedua kondisi yang ditemukan.'
          : operator === 'OR'
            ? 'Artikel yang memenuhi salah satu atau kedua kondisi ditemukan.'
            : 'Artikel yang memenuhi kondisi caregiving tetapi juga memenuhi kondisi nutrition dikeluarkan.'}
      </Insight>

      <p className="text-xs text-slate-500">
        Seluruh artikel merupakan contoh fiktif dengan label
        konsep yang ditetapkan untuk simulasi logika Boolean.
      </p>
    </VisualCard>
  )
}

// ======================================================
// 2. PECO FRAMEWORK BUILDER
// ======================================================

const pecoFields = [
  {
    letter: 'P',
    label: 'Population',
    question: 'Siapa yang diteliti?',
    initial: 'older women',
    style: 'border-blue-200 bg-blue-50 text-blue-800',
  },
  {
    letter: 'E',
    label: 'Exposure',
    question: 'Apa paparannya?',
    initial: 'longer caregiving time',
    style:
      'border-violet-200 bg-violet-50 text-violet-800',
  },
  {
    letter: 'C',
    label: 'Comparison',
    question: 'Apa kelompok pembandingnya?',
    initial: 'shorter caregiving time',
    style:
      'border-amber-200 bg-amber-50 text-amber-800',
  },
  {
    letter: 'O',
    label: 'Outcome',
    question: 'Apa hasil yang diteliti?',
    initial: 'dietary habits and physical activity',
    style:
      'border-emerald-200 bg-emerald-50 text-emerald-800',
  },
]

function PECOBuilder() {
  const [values, setValues] = useState(
    pecoFields.map((field) => field.initial),
  )

  const [population, exposure, comparison, outcome] =
    values.map((value) => value.trim())

  const valid = Boolean(
    population && exposure && outcome,
  )

  const question = valid
    ? `Among ${population}, how is ${exposure} associated with ${outcome}${
        comparison ? ` compared with ${comparison}` : ''
      }?`
    : ''

  return (
    <VisualCard
      title="PECO Framework Builder"
      description="Ubah konsep penelitian menjadi pertanyaan yang lebih spesifik."
    >
      {pecoFields.map((field, index) => (
        <label
          key={field.letter}
          className={`block rounded-xl border p-4 ${field.style}`}
        >
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/80 text-xl font-bold">
              {field.letter}
            </div>

            <div>
              <p className="font-semibold">
                {field.label}
              </p>

              <p className="mt-1 text-xs opacity-80">
                {field.question}
              </p>
            </div>
          </div>

          <input
            value={values[index]}
            onChange={(event) => {
              const value = event.target.value

              setValues((previous) =>
                previous.map((item, position) =>
                  position === index ? value : item,
                ),
              )
            }}
            className="mt-3 w-full rounded-lg border border-slate-200 bg-white p-3 text-sm text-slate-800 outline-none focus:ring-2 focus:ring-emerald-200"
          />
        </label>
      ))}

      <ArrowDown />

      <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
        <p className="text-xs font-semibold text-slate-500">
          GENERATED RESEARCH QUESTION
        </p>

        <p className="mt-3 text-base font-medium leading-relaxed text-slate-800">
          {question ||
            'Lengkapi Population, Exposure, dan Outcome.'}
        </p>
      </div>

      <CopyButton key={question} text={question} />

      <Insight>
        PECO membantu menyusun pertanyaan penelitian.
        Tidak semua komponen harus menjadi kondisi wajib
        dalam pencarian. Comparator juga dapat dihilangkan
        apabila paparan dianalisis secara kontinu.
      </Insight>
    </VisualCard>
  )
}

// ======================================================
// 3. PUBMED QUERY BUILDER
// ======================================================

interface SearchConcept {
  name: string
  terms: string[]
  enabled: boolean
  mode: 'tiab' | 'mesh' | 'raw'
}

const initialConcepts: SearchConcept[] = [
  {
    name: 'Population',
    terms: [
      '"older adults"',
      'elderly',
      '"older women"',
    ],
    enabled: true,
    mode: 'tiab',
  },
  {
    name: 'Exposure',
    terms: [
      'caregiv*',
      '"informal care"',
      '"family caregiver"',
    ],
    enabled: true,
    mode: 'tiab',
  },
  {
    name: 'Outcome',
    terms: [
      '"dietary habits"',
      '"dietary diversity"',
      '"physical activity"',
    ],
    enabled: true,
    mode: 'tiab',
  },
  {
    name: 'Controlled Vocabulary — Exposure',
    terms: ['Caregivers'],
    enabled: true,
    mode: 'mesh',
  },
]

function buildConceptQuery(concept: SearchConcept) {
  if (!concept.enabled) return ''

  const terms = concept.terms
    .map((term) => term.trim())
    .filter(Boolean)
    .map((term) => {
      if (concept.mode === 'mesh') {
        const cleaned = term
          .replace(/^"+|"+$/g, '')
          .trim()

        return cleaned ? `"${cleaned}"[mh]` : ''
      }

      if (concept.mode === 'tiab') {
        return `${term}[tiab]`
      }

      return term
    })
    .filter(Boolean)

  return terms.join(' OR ')
}

function PubMedQueryBuilder({
  onSaveQuery,
}: {
  onSaveQuery: (query: string) => void
}) {
  const [concepts, setConcepts] =
    useState<SearchConcept[]>(initialConcepts)

  const [drafts, setDrafts] = useState<string[]>(
    initialConcepts.map(() => ''),
  )

  const [queryStatus, setQueryStatus] = useState('')

  // Controlled vocabulary is combined with free-text
  // terms within the same exposure concept using OR.

  const population = buildConceptQuery(concepts[0])
  const exposure = buildConceptQuery(concepts[1])
  const outcome = buildConceptQuery(concepts[2])
  const meshExposure = buildConceptQuery(concepts[3])

  const exposureGroup = [exposure, meshExposure]
    .filter(Boolean)
    .join(' OR ')

  const query = [population, exposureGroup, outcome]
    .filter(Boolean)
    .map((group) => `(${group})`)
    .join(' AND ')

  const pubMedUrl =
    `https://pubmed.ncbi.nlm.nih.gov/?term=${encodeURIComponent(query)}`

  // Adds a new individual search term.

  function addTerm(index: number) {
    const value = drafts[index].trim()

    if (!value) return

    setQueryStatus('')

    setConcepts((previous) =>
      previous.map((concept, position) => {
        if (position !== index) return concept

        if (
          concept.terms.some(
            (term) =>
              term.toLowerCase() === value.toLowerCase(),
          )
        ) {
          return concept
        }

        return {
          ...concept,
          terms: [...concept.terms, value],
        }
      }),
    )

    setDrafts((previous) =>
      previous.map((draft, position) =>
        position === index ? '' : draft,
      ),
    )
  }

  function removeTerm(
    conceptIndex: number,
    termIndex: number,
  ) {
    setQueryStatus('')

    setConcepts((previous) =>
      previous.map((concept, index) =>
        index === conceptIndex
          ? {
              ...concept,
              terms: concept.terms.filter(
                (_, position) => position !== termIndex,
              ),
            }
          : concept,
      ),
    )
  }

  return (
    <VisualCard
      title="Interactive PubMed Query Builder"
      description="Tambahkan kata kunci, gabungkan konsep, dan jalankan pencarian di PubMed."
    >
      {concepts.map((concept, index) => (
        <div
          key={concept.name}
          className={`rounded-xl border p-4 ${
            concept.enabled
              ? 'border-emerald-200 bg-emerald-50/30'
              : 'border-slate-200 bg-slate-50'
          }`}
        >
          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={concept.enabled}
              onChange={(event) => {
                const enabled = event.target.checked
                setQueryStatus('')

                setConcepts((previous) =>
                  previous.map((item, position) =>
                    position === index
                      ? { ...item, enabled }
                      : item,
                  ),
                )
              }}
              className="h-5 w-5 accent-emerald-600"
            />

            <span className="font-semibold text-slate-800">
              {concept.name}
            </span>
          </label>

          <div className="mt-3 flex flex-wrap gap-2">
            {concept.terms.map((term, termIndex) => (
              <div
                key={`${term}-${termIndex}`}
                className="inline-flex items-center gap-2 rounded-lg border border-emerald-100 bg-white px-3 py-2 text-xs text-slate-700"
              >
                <span>{term}</span>

                <button
                  type="button"
                  aria-label={`Remove ${term}`}
                  onClick={() =>
                    removeTerm(index, termIndex)
                  }
                  className="text-lg leading-none text-slate-400 hover:text-rose-600"
                >
                  ×
                </button>
              </div>
            ))}
          </div>

          <div className="mt-3 flex gap-2">
            <input
              aria-label={`New term for ${concept.name}`}
              value={drafts[index]}
              onChange={(event) => {
                const value = event.target.value

                setDrafts((previous) =>
                  previous.map((item, position) =>
                    position === index ? value : item,
                  ),
                )
              }}
              onKeyDown={(event) => {
                if (event.key === 'Enter') {
                  event.preventDefault()
                  addTerm(index)
                }
              }}
              placeholder={
                concept.mode === 'mesh'
                  ? 'Verified MeSH term...'
                  : 'New keyword or quoted phrase...'
              }
              className="min-w-0 flex-1 rounded-lg border border-slate-200 bg-white p-3 text-sm"
            />

            <button
              type="button"
              onClick={() => addTerm(index)}
              disabled={!drafts[index].trim()}
              className="rounded-lg bg-emerald-600 px-4 text-sm font-semibold text-white disabled:opacity-40"
            >
              Add
            </button>
          </div>

          <p className="mt-2 text-xs text-slate-500">
            {concept.mode === 'mesh'
              ? 'MeSH terms combined with exposure keywords using OR.'
              : 'Terms are combined using OR and searched in Title/Abstract.'}
          </p>
        </div>
      ))}

      <div className="rounded-xl bg-slate-900 p-4">
        <p className="text-xs font-semibold text-slate-400">
          GENERATED PUBMED QUERY
        </p>

        <pre className="mt-3 whitespace-pre-wrap break-words font-mono text-sm leading-relaxed text-emerald-300">
          {query || 'Add search terms...'}
        </pre>
      </div>

      <div className="grid gap-2 sm:grid-cols-2">
        <CopyButton key={query} text={query} />

        {query && (
          <a
            href={pubMedUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center rounded-lg bg-emerald-600 px-4 py-3 text-sm font-semibold text-white hover:bg-emerald-700"
          >
            Search on PubMed
          </a>
        )}

        <button
          type="button"
          disabled={!query}
          onClick={() => {
            onSaveQuery(query)
            setQueryStatus('Query dimasukkan ke Search Log.')
          }}
          className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700 disabled:opacity-40"
        >
          Use in Search Log
        </button>

        <button
          type="button"
          onClick={() => {
            setConcepts(initialConcepts)
            setDrafts(initialConcepts.map(() => ''))
            setQueryStatus('')
          }}
          className="rounded-lg border border-slate-200 px-4 py-3 text-sm text-slate-600"
        >
          Reset Query
        </button>
      </div>

      {queryStatus && (
        <p role="status" className="text-sm text-emerald-700">
          {queryStatus}
        </p>
      )}

      <Insight>
        Gunakan satu istilah atau satu frasa per keyword.
        Periksa istilah MeSH dan Search Details di PubMed.
        Query builder menyusun strategi awal, bukan
        memvalidasi seluruh sintaks atau kelengkapan
        pencarian sistematis.
      </Insight>
    </VisualCard>
  )
}

// ======================================================
// 4. SEARCH SENSITIVITY VS PRECISION
// ======================================================

const strategies = [
  {
    name: 'Broad',
    retrieved: 500,
    relevant: 90,
    explanation:
      'Lebih banyak artikel relevan ditemukan, tetapi beban screening lebih tinggi.',
  },
  {
    name: 'Balanced',
    retrieved: 200,
    relevant: 80,
    explanation:
      'Dalam simulasi ini, strategi menyeimbangkan jumlah artikel relevan dengan beban screening.',
  },
  {
    name: 'Narrow',
    retrieved: 80,
    relevant: 60,
    explanation:
      'Proporsi artikel relevan meningkat, tetapi lebih banyak artikel relevan terlewat.',
  },
]

function SearchPrecisionSimulator() {
  const [active, setActive] = useState(1)
  const strategy = strategies[active]

  const totalRelevant = 100

  const irrelevant =
    strategy.retrieved - strategy.relevant

  const missed =
    totalRelevant - strategy.relevant

  const sensitivity =
    (strategy.relevant / totalRelevant) * 100

  const precision =
    (strategy.relevant / strategy.retrieved) * 100

  return (
    <VisualCard
      title="Search Sensitivity vs Precision"
      description="Bandingkan manfaat dan keterbatasan strategi pencarian."
    >
      <div className="grid grid-cols-3 gap-1 rounded-xl bg-slate-100 p-1">
        {strategies.map((item, index) => (
          <button
            key={item.name}
            type="button"
            aria-pressed={active === index}
            onClick={() => setActive(index)}
            className={`rounded-lg p-3 text-sm font-medium ${
              active === index
                ? 'bg-white text-emerald-700 shadow-sm'
                : 'text-slate-500'
            }`}
          >
            {item.name}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-3">
        {[
          ['Records retrieved', strategy.retrieved],
          ['Relevant records', strategy.relevant],
          ['Irrelevant records', irrelevant],
          ['Relevant records missed', missed],
        ].map(([label, value]) => (
          <div
            key={label}
            className="rounded-xl border border-slate-200 p-3"
          >
            <p className="text-xs text-slate-500">
              {label}
            </p>

            <p className="mt-2 text-2xl font-bold tabular-nums text-slate-900">
              {value}
            </p>
          </div>
        ))}
      </div>

      <div className="flex h-6 overflow-hidden rounded-full bg-slate-100">
        <div
          style={{ width: `${precision}%` }}
          className="bg-emerald-500 transition-all duration-500"
        />

        <div
          style={{ width: `${100 - precision}%` }}
          className="bg-slate-300 transition-all duration-500"
        />
      </div>

      {[
        {
          name: 'Sensitivity',
          value: sensitivity,
          formula:
            `${strategy.relevant} / ${totalRelevant} × 100%`,
          color: '#2563eb',
        },
        {
          name: 'Precision',
          value: precision,
          formula:
            `${strategy.relevant} / ${strategy.retrieved} × 100%`,
          color: '#0d9488',
        },
      ].map((item) => (
        <div
          key={item.name}
          className="rounded-xl border border-slate-200 p-4"
        >
          <p className="font-semibold text-slate-800">
            {item.name}
          </p>

          <p className="mt-2 font-mono text-xs text-slate-500">
            {item.formula}
          </p>

          <p
            style={{ color: item.color }}
            className="mt-2 text-3xl font-bold"
          >
            {item.value.toFixed(1)}%
          </p>

          <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100">
            <div
              style={{
                width: `${item.value}%`,
                backgroundColor: item.color,
              }}
              className="h-full rounded-full transition-all duration-500"
            />
          </div>
        </div>
      ))}

      <Insight>
        {strategy.explanation}
        {' '}Pilihan strategi bergantung pada tujuan dan
        kebutuhan kelengkapan bukti.
      </Insight>
    </VisualCard>
  )
}

// ======================================================
// 5. ARTICLE SCREENING SIMULATOR
// ======================================================

type ScreeningDecision = 'include' | 'exclude' | 'uncertain'

const screeningArticles = [
  {
    title:
      'Caregiving duration and dietary diversity among older women',
    abstract:
      'This cross-sectional study examined caregiving duration and dietary diversity among 200 women aged 65 years and older.',
    expected: 'include',
    reason:
      'Populasi, paparan, dan outcome sesuai dengan kriteria screening.',
  },
  {
    title:
      'Psychological stress among university students',
    abstract:
      'This study investigated examination-related stress among undergraduate students.',
    expected: 'exclude',
    reason:
      'Populasi dan topik tidak sesuai dengan pertanyaan penelitian.',
  },
  {
    title:
      'Physical activity and nutrition among older caregivers',
    abstract:
      'Health-related behaviors among caregivers were examined. Detailed age criteria and caregiving measurements were not reported in the abstract.',
    expected: 'uncertain',
    reason:
      'Artikel berpotensi relevan, tetapi informasi pada abstrak belum cukup. Periksa teks lengkap.',
  },
  {
    title:
      'Caregiving hours and physical activity in elderly caregivers',
    abstract:
      'A cohort study examined caregiving hours and physical activity among caregivers aged 65 years or older.',
    expected: 'include',
    reason:
      'Populasi, paparan, dan outcome sesuai dengan kriteria.',
  },
  {
    title:
      'Dietary patterns among adolescents',
    abstract:
      'This study assessed dietary patterns in high school students aged 12 to 18 years.',
    expected: 'exclude',
    reason:
      'Populasi bukan orang lanjut usia dan tidak membahas caregiving.',
  },
  {
    title:
      'Health behaviors and family responsibilities',
    abstract:
      'Family responsibilities and health behaviors were studied in adult women. Further details on age and caregiving exposure were unavailable in the abstract.',
    expected: 'uncertain',
    reason:
      'Informasi populasi dan definisi exposure belum cukup. Jangan langsung mengecualikan artikel yang berpotensi relevan.',
  },
]

function ArticleScreeningSimulator() {
  const [index, setIndex] = useState(0)

  const [answers, setAnswers] = useState<
    Record<number, ScreeningDecision>
  >({})

  const article = screeningArticles[index]

  const answered = answers[index] !== undefined

  const correct =
    answered && answers[index] === article.expected

  const score = screeningArticles.filter(
    (item, position) =>
      answers[position] === item.expected,
  ).length

  const finished =
    Object.keys(answers).length ===
    screeningArticles.length

  const included = Object.values(answers).filter(
    (value) => value === 'include',
  ).length

  const excluded = Object.values(answers).filter(
    (value) => value === 'exclude',
  ).length

  const uncertain = Object.values(answers).filter(
    (value) => value === 'uncertain',
  ).length

  return (
    <VisualCard
      title="Article Screening Simulator"
      description="Berlatih memilih artikel berdasarkan kriteria penelitian."
    >
      <div className="rounded-xl border border-blue-100 bg-blue-50 p-4">
        <p className="text-xs font-bold text-blue-800">
          ELIGIBILITY CRITERIA
        </p>

        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-blue-900">
          <li>Pengasuh berusia 65 tahun atau lebih.</li>
          <li>Mengkaji aktivitas atau durasi caregiving.</li>
          <li>
            Melaporkan dietary habits atau physical activity.
          </li>
        </ul>
      </div>

      <div className="flex justify-between text-xs font-semibold text-slate-500">
        <span>
          Article {index + 1} / {screeningArticles.length}
        </span>

        <span className="text-emerald-600">
          Score: {score}
        </span>
      </div>

      <div className="rounded-xl border border-slate-200 p-5">
        <p className="text-xs font-semibold text-slate-400">
          ARTICLE SIMULATION
        </p>

        <h4 className="mt-2 text-base font-bold leading-relaxed text-slate-900">
          {article.title}
        </h4>

        <p className="mt-4 text-xs font-semibold text-slate-500">
          ABSTRACT EXCERPT
        </p>

        <p className="mt-2 text-sm leading-relaxed text-slate-700">
          {article.abstract}
        </p>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {(
          [
            {
              value: 'include',
              label: 'Include',
              color:
                'border-emerald-200 bg-emerald-50 text-emerald-700',
            },
            {
              value: 'uncertain',
              label: 'Uncertain',
              color:
                'border-amber-200 bg-amber-50 text-amber-700',
            },
            {
              value: 'exclude',
              label: 'Exclude',
              color:
                'border-rose-200 bg-rose-50 text-rose-700',
            },
          ] as const
        ).map((option) => (
          <button
            key={option.value}
            type="button"
            disabled={answered}
            aria-pressed={answers[index] === option.value}
            onClick={() =>
              setAnswers((previous) =>
                previous[index] !== undefined
                  ? previous
                  : {
                      ...previous,
                      [index]: option.value,
                    },
              )
            }
            className={`rounded-xl border p-3 text-xs font-semibold sm:text-sm ${option.color} ${
              answers[index] === option.value
                ? 'ring-2 ring-current'
                : ''
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>

      {answered && (
        <div
          aria-live="polite"
          className={`rounded-xl border p-4 ${
            correct
              ? 'border-emerald-200 bg-emerald-50'
              : 'border-rose-200 bg-rose-50'
          }`}
        >
          <p className="font-semibold text-slate-800">
            {correct
              ? 'Keputusan tepat!'
              : 'Keputusan perlu diperbaiki.'}
          </p>

          <p className="mt-2 text-sm text-slate-700">
            Recommended decision: {article.expected}
          </p>

          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            {article.reason}
          </p>
        </div>
      )}

      <div className="grid grid-cols-3 gap-2">
        {[
          ['Include', included],
          ['Uncertain', uncertain],
          ['Exclude', excluded],
        ].map(([label, value]) => (
          <div
            key={label}
            className="rounded-xl border border-slate-200 p-3 text-center"
          >
            <p className="text-xs text-slate-500">
              {label}
            </p>

            <p className="mt-2 text-2xl font-bold text-slate-800">
              {value}
            </p>
          </div>
        ))}
      </div>

      <div className="flex justify-between gap-2">
        <button
          type="button"
          disabled={index === 0}
          onClick={() => setIndex((value) => value - 1)}
          className="rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-600 disabled:opacity-30"
        >
          Previous
        </button>

        {index < screeningArticles.length - 1 ? (
          <button
            type="button"
            disabled={!answered}
            onClick={() => setIndex((value) => value + 1)}
            className="rounded-lg bg-emerald-600 px-4 py-2 text-sm text-white disabled:opacity-30"
          >
            Next Article
          </button>
        ) : (
          <button
            type="button"
            onClick={() => {
              setIndex(0)
              setAnswers({})
            }}
            className="rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-600"
          >
            Restart
          </button>
        )}
      </div>

      {finished && (
        <div className="rounded-xl bg-emerald-50 p-5 text-center">
          <p className="text-xs font-semibold text-emerald-700">
            FINAL SCORE
          </p>

          <p className="mt-2 text-4xl font-bold text-emerald-800">
            {Math.round(
              (score / screeningArticles.length) * 100,
            )}
            %
          </p>
        </div>
      )}

      <Insight>
        Include dalam latihan ini berarti artikel diteruskan
        ke pemeriksaan berikutnya, bukan otomatis dimasukkan
        dalam hasil akhir review. Semua artikel adalah
        simulasi pembelajaran.
      </Insight>
    </VisualCard>
  )
}

// ======================================================
// 6. LITERATURE SCREENING FLOW SIMULATOR
// ======================================================

function LiteratureFlowSimulator() {
  const [identified, setIdentified] = useState(270)
  const [duplicates, setDuplicates] = useState(50)
  const [screenExcluded, setScreenExcluded] = useState(160)
  const [notRetrieved, setNotRetrieved] = useState(5)
  const [fullTextExcluded, setFullTextExcluded] =
    useState(35)

  const screened = identified - duplicates
  const sought = screened - screenExcluded
  const assessed = sought - notRetrieved
  const included = assessed - fullTextExcluded

  const stages = [
    {
      name: 'Records Identified',
      count: identified,
      style: 'border-blue-200 bg-blue-50 text-blue-800',
    },
    {
      name: 'Records Screened',
      count: screened,
      style:
        'border-violet-200 bg-violet-50 text-violet-800',
    },
    {
      name: 'Reports Sought for Retrieval',
      count: sought,
      style:
        'border-amber-200 bg-amber-50 text-amber-800',
    },
    {
      name: 'Full-text Reports Assessed',
      count: assessed,
      style: 'border-teal-200 bg-teal-50 text-teal-800',
    },
    {
      name: 'Reports Included',
      count: included,
      style:
        'border-emerald-200 bg-emerald-50 text-emerald-800',
    },
  ]

  const removals = [
    `${duplicates} duplicate records removed`,
    `${screenExcluded} records excluded`,
    `${notRetrieved} reports not retrieved`,
    `${fullTextExcluded} full-text reports excluded`,
  ]

  const summary =
    `A total of ${identified} records were identified. ` +
    `After removal of ${duplicates} duplicate records, ${screened} records were screened. ` +
    `${sought} reports were sought for retrieval, of which ${notRetrieved} were not retrieved. ` +
    `${assessed} full-text reports were assessed for eligibility, and ` +
    `${included} reports were included.`

  function reset() {
    setIdentified(270)
    setDuplicates(50)
    setScreenExcluded(160)
    setNotRetrieved(5)
    setFullTextExcluded(35)
  }

  return (
    <VisualCard
      title="Literature Screening Flow"
      description="Simulasikan perubahan jumlah literatur selama proses seleksi."
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <SliderField
          label="Records identified"
          value={identified}
          min={10}
          max={1000}
          onChange={(value) => {
            setIdentified(value)
            setDuplicates(0)
            setScreenExcluded(0)
            setNotRetrieved(0)
            setFullTextExcluded(0)
          }}
        />

        <SliderField
          label="Duplicate records"
          value={duplicates}
          min={0}
          max={identified}
          onChange={(value) => {
            setDuplicates(value)
            setScreenExcluded(0)
            setNotRetrieved(0)
            setFullTextExcluded(0)
          }}
        />

        <SliderField
          label="Title/abstract exclusions"
          value={screenExcluded}
          min={0}
          max={screened}
          onChange={(value) => {
            setScreenExcluded(value)
            setNotRetrieved(0)
            setFullTextExcluded(0)
          }}
        />

        <SliderField
          label="Reports not retrieved"
          value={notRetrieved}
          min={0}
          max={sought}
          onChange={(value) => {
            setNotRetrieved(value)
            setFullTextExcluded(0)
          }}
        />

        <SliderField
          label="Full-text exclusions"
          value={fullTextExcluded}
          min={0}
          max={assessed}
          onChange={setFullTextExcluded}
        />
      </div>

      {stages.map((stage, index) => (
        <div key={stage.name}>
          <div
            className={`rounded-xl border p-5 text-center ${stage.style}`}
          >
            <p className="text-sm font-semibold">
              {stage.name}
            </p>

            <p className="mt-2 text-4xl font-bold tabular-nums">
              {stage.count}
            </p>
          </div>

          {index < removals.length && (
            <div className="flex items-center justify-center gap-3 py-2">
              <ArrowDown />

              <span className="rounded-lg bg-rose-50 px-3 py-2 text-xs text-rose-700">
                {removals[index]}
              </span>
            </div>
          )}
        </div>
      ))}

      <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
        <p className="text-xs font-semibold text-slate-500">
          GENERATED SCREENING SUMMARY
        </p>

        <p className="mt-3 text-sm leading-relaxed text-slate-800">
          {summary}
        </p>
      </div>

      <CopyButton key={summary} text={summary} />

      <button
        type="button"
        onClick={reset}
        className="rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-600"
      >
        Reset Simulation
      </button>

      <Insight>
        Records, reports, dan studies bukan istilah yang
        selalu dapat dipertukarkan. Beberapa laporan dapat
        berasal dari satu studi. Diagram ini merupakan
        simulasi alur seleksi yang disederhanakan, bukan
        pengganti diagram pelaporan PRISMA yang lengkap.
      </Insight>
    </VisualCard>
  )
}

// ======================================================
// 7. REPRODUCIBLE SEARCH LOG
// ======================================================

interface SearchEntry {
  id: number
  database: string
  platform: string
  date: string
  query: string
  filters: string
  results: number
}

function SearchLogBuilder({
  query,
  onQueryChange,
}: {
  query: string
  onQueryChange: (query: string) => void
}) {
  const [database, setDatabase] = useState('PubMed')
  const [platform, setPlatform] = useState('PubMed')
  const [date, setDate] = useState('')
  const [filters, setFilters] = useState('')
  const [count, setCount] = useState('')
  const [entries, setEntries] = useState<SearchEntry[]>([])

  const valid =
    database.trim() !== '' &&
    platform.trim() !== '' &&
    date !== '' &&
    query.trim() !== '' &&
    count.trim() !== '' &&
    Number.isInteger(Number(count)) &&
    Number(count) >= 0

  function addEntry() {
    if (!valid) return

    setEntries((previous) => [
      ...previous,
      {
        id: Date.now(),
        database: database.trim(),
        platform: platform.trim(),
        date,
        query: query.trim(),
        filters: filters.trim() || 'None',
        results: Number(count),
      },
    ])

    setCount('')
  }

  const exportText = JSON.stringify(entries, null, 2)

  function exportLog() {
    const blob = new Blob([exportText], {
      type: 'application/json',
    })

    const url = URL.createObjectURL(blob)

    const anchor = document.createElement('a')

    anchor.href = url
    anchor.download = 'literature-search-log.json'

    anchor.click()

    window.setTimeout(() => {
      URL.revokeObjectURL(url)
    }, 1000)
  }

  return (
    <VisualCard
      title="Scientific Search Log"
      description="Dokumentasikan pencarian aktual agar strategi dapat diperiksa dan diperbarui."
    >
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block space-y-2">
          <span className="text-xs font-semibold text-slate-600">
            Database
          </span>

          <input
            value={database}
            onChange={(event) =>
              setDatabase(event.target.value)
            }
            placeholder="Database name"
            className="w-full rounded-xl border border-slate-200 p-3 text-sm"
          />
        </label>

        <label className="block space-y-2">
          <span className="text-xs font-semibold text-slate-600">
            Platform
          </span>

          <input
            value={platform}
            onChange={(event) =>
              setPlatform(event.target.value)
            }
            placeholder="Platform or interface"
            className="w-full rounded-xl border border-slate-200 p-3 text-sm"
          />
        </label>

        <label className="block space-y-2">
          <span className="text-xs font-semibold text-slate-600">
            Actual Search Date
          </span>

          <input
            type="date"
            value={date}
            onChange={(event) =>
              setDate(event.target.value)
            }
            className="w-full rounded-xl border border-slate-200 p-3 text-sm"
          />
        </label>

        <label className="block space-y-2">
          <span className="text-xs font-semibold text-slate-600">
            Actual Records Retrieved
          </span>

          <input
            type="number"
            min={0}
            step={1}
            value={count}
            onChange={(event) =>
              setCount(event.target.value)
            }
            placeholder="Enter actual count"
            className="w-full rounded-xl border border-slate-200 p-3 text-sm"
          />
        </label>
      </div>

      <label className="block space-y-2">
        <span className="text-xs font-semibold text-slate-600">
          Complete Search Query
        </span>

        <textarea
          value={query}
          rows={6}
          onChange={(event) =>
            onQueryChange(event.target.value)
          }
          placeholder="Paste the query actually executed..."
          className="w-full resize-y rounded-xl border border-slate-200 p-3 font-mono text-xs leading-relaxed"
        />
      </label>

      <label className="block space-y-2">
        <span className="text-xs font-semibold text-slate-600">
          Filters and Notes
        </span>

        <textarea
          value={filters}
          rows={3}
          onChange={(event) =>
            setFilters(event.target.value)
          }
          placeholder="Date range, language, document type, notes..."
          className="w-full resize-y rounded-xl border border-slate-200 p-3 text-sm"
        />
      </label>

      <button
        type="button"
        disabled={!valid}
        onClick={addEntry}
        className="w-full rounded-xl bg-emerald-600 p-3 text-sm font-semibold text-white disabled:opacity-40"
      >
        Add Search Entry
      </button>

      {entries.length > 0 && (
        <>
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-slate-200 p-4">
              <p className="text-xs text-slate-500">
                Search Entries
              </p>

              <p className="mt-2 text-3xl font-bold text-slate-900">
                {entries.length}
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 p-4">
              <p className="text-xs text-slate-500">
                Records Before Deduplication
              </p>

              <p className="mt-2 text-3xl font-bold text-emerald-600">
                {entries.reduce(
                  (sum, entry) => sum + entry.results,
                  0,
                )}
              </p>
            </div>
          </div>

          <div className="overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full min-w-[500px] text-sm">
              <thead className="bg-slate-100">
                <tr>
                  <th className="p-3 text-left">
                    Database
                  </th>

                  <th className="p-3 text-left">
                    Date
                  </th>

                  <th className="p-3 text-right">
                    Results
                  </th>

                  <th className="p-3 text-right">
                    Action
                  </th>
                </tr>
              </thead>

              <tbody>
                {entries.map((entry) => (
                  <tr
                    key={entry.id}
                    className="border-t border-slate-100"
                  >
                    <td className="p-3">
                      <p className="font-semibold">
                        {entry.database}
                      </p>

                      <details className="mt-2">
                        <summary className="cursor-pointer text-xs text-emerald-700">
                          View full query
                        </summary>

                        <p className="mt-2 text-xs text-slate-500">
                          Platform: {entry.platform}
                        </p>

                        <pre className="mt-2 max-w-xs whitespace-pre-wrap break-words text-xs">
                          {entry.query}
                        </pre>

                        <p className="mt-2 text-xs text-slate-500">
                          Filters: {entry.filters}
                        </p>
                      </details>
                    </td>

                    <td className="p-3 text-slate-600">
                      {entry.date}
                    </td>

                    <td className="p-3 text-right font-semibold">
                      {entry.results}
                    </td>

                    <td className="p-3 text-right">
                      <button
                        type="button"
                        onClick={() =>
                          setEntries((previous) =>
                            previous.filter(
                              (item) =>
                                item.id !== entry.id,
                            ),
                          )
                        }
                        className="text-xs text-rose-600"
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <button
            type="button"
            onClick={exportLog}
            className="rounded-lg bg-slate-900 px-4 py-3 text-sm font-medium text-white"
          >
            Export Search Log JSON
          </button>
        </>
      )}

      <Insight>
        Masukkan tanggal, query, filter, dan jumlah hasil
        yang benar-benar diperoleh dari pencarian. Jumlah
        records dari beberapa entry belum merupakan jumlah
        artikel unik. Export log sebelum meninggalkan halaman
        karena data pada komponen ini belum disimpan secara
        permanen.
      </Insight>
    </VisualCard>
  )
}

// ======================================================
// MAIN COMPONENT
// ======================================================

export default function ScientificLiteratureSearchVisuals() {
  const [searchLogQuery, setSearchLogQuery] = useState('')

  return (
    <section className="mt-10 space-y-6">
      <header className="rounded-2xl border border-emerald-100 bg-gradient-to-br from-emerald-50 via-white to-teal-50 p-5 sm:p-7">
        <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">
          Scientific Literature Search Interactive Lab
        </h2>

        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
          Pelajari cara menyusun pertanyaan penelitian,
          membangun strategi pencarian, menemukan literatur
          relevan, dan mendokumentasikan hasil secara
          sistematis.
        </p>
      </header>

      <h3 className="text-lg font-bold text-slate-900">
        Search Fundamentals
      </h3>

      <div className="grid items-start gap-5 xl:grid-cols-2">
        <BooleanOperatorSimulator />
        <PECOBuilder />
      </div>

      <h3 className="text-lg font-bold text-slate-900">
        Search Strategy Development
      </h3>

      <PubMedQueryBuilder
        onSaveQuery={setSearchLogQuery}
      />

      <div className="grid items-start gap-5 xl:grid-cols-2">
        <SearchPrecisionSimulator />
        <ArticleScreeningSimulator />
      </div>

      <h3 className="text-lg font-bold text-slate-900">
        Screening and Documentation
      </h3>

      <LiteratureFlowSimulator />

      <SearchLogBuilder
        query={searchLogQuery}
        onQueryChange={setSearchLogQuery}
      />
    </section>
  )
}
