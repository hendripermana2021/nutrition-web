
import {
  useEffect,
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

function CopyButton({ text }: { text: string }) {
  const [status, setStatus] = useState('')

  async function copy() {
    try {
      await navigator.clipboard.writeText(text)
      setStatus('Berhasil disalin.')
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

function Field({
  label,
  value,
  onChange,
  placeholder = '',
  multiline = false,
}: {
  label: string
  value: string
  onChange: (value: string) => void
  placeholder?: string
  multiline?: boolean
}) {
  const className =
    'w-full rounded-xl border border-slate-200 bg-white p-3 text-sm leading-relaxed text-slate-800 outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100'

  return (
    <label className="block space-y-2">
      <span className="text-xs font-semibold text-slate-600">
        {label}
      </span>

      {multiline ? (
        <textarea
          value={value}
          rows={4}
          placeholder={placeholder}
          onChange={(event) =>
            onChange(event.target.value)
          }
          className={`${className} resize-y`}
        />
      ) : (
        <input
          value={value}
          placeholder={placeholder}
          onChange={(event) =>
            onChange(event.target.value)
          }
          className={className}
        />
      )}
    </label>
  )
}

// ======================================================
// 1. PUBMED RECORD EXPLORER
// ======================================================

const metadataFields = [
  {
    label: 'Article Title',
    example:
      'Caregiving duration and dietary diversity among older women',
    description:
      'Judul membantu mengidentifikasi topik utama dan relevansi awal penelitian.',
    action:
      'Periksa apakah artikel berkaitan dengan pertanyaan penelitian.',
  },
  {
    label: 'Authors',
    example: 'Author A, Author B, Author C',
    description:
      'Daftar penulis yang berkontribusi terhadap publikasi penelitian.',
    action:
      'Catat nama penulis sesuai metadata artikel yang sebenarnya.',
  },
  {
    label: 'Journal and Publication Year',
    example: 'Example Journal — Publication Year',
    description:
      'Menunjukkan tempat dan periode publikasi artikel.',
    action:
      'Periksa jurnal, tahun, dan informasi publikasi.',
  },
  {
    label: 'Abstract',
    example:
      'This study examined the association between caregiving duration and dietary diversity among older women.',
    description:
      'Ringkasan informasi penting mengenai penelitian.',
    action:
      'Identifikasi tujuan, populasi, desain, metode, dan hasil utama.',
  },
  {
    label: 'PMID',
    example: 'Unique PubMed record identifier',
    description:
      'Nomor yang mengidentifikasi suatu catatan publikasi dalam PubMed.',
    action:
      'Gunakan PMID aktual untuk menemukan kembali artikel.',
  },
  {
    label: 'DOI',
    example: 'Digital publication identifier',
    description:
      'Pengenal digital suatu publikasi atau objek digital.',
    action:
      'Gunakan DOI yang tercantum pada sumber artikel.',
  },
  {
    label: 'MeSH Terms',
    example: 'Caregivers; Aged; Diet',
    description:
      'Istilah terkontrol yang digunakan untuk mengindeks topik publikasi.',
    action:
      'Periksa istilah relevan dan gunakan untuk mengembangkan strategi pencarian.',
  },
  {
    label: 'Full-text Links',
    example: 'Publisher or repository',
    description:
      'Tautan yang mengarah ke sumber teks lengkap apabila tersedia.',
    action:
      'Baca metode dan hasil lengkap sebelum mengambil bukti penelitian.',
  },
]

function PubMedRecordExplorer() {
  const [active, setActive] = useState(0)
  const selected = metadataFields[active]

  return (
    <VisualCard
      title="Anatomy of a PubMed Record"
      description="Klik bagian metadata untuk memahami informasi yang perlu diperiksa."
    >
      <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
        <span className="rounded bg-blue-100 px-2 py-1 text-xs font-semibold text-blue-800">
          Simulated Article Record
        </span>

        <div className="mt-4 space-y-2">
          {metadataFields.map((field, index) => (
            <button
              key={field.label}
              type="button"
              aria-pressed={active === index}
              onClick={() => setActive(index)}
              className={`block w-full rounded-xl border p-3 text-left transition ${
                active === index
                  ? 'border-emerald-400 bg-emerald-50'
                  : 'border-slate-200 bg-white hover:border-emerald-200'
              }`}
            >
              <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                {field.label}
              </p>

              <p className="mt-2 text-sm leading-relaxed text-slate-800">
                {field.example}
              </p>
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
        <h4 className="font-bold text-emerald-900">
          {selected.label}
        </h4>

        <p className="mt-2 text-sm leading-relaxed text-emerald-800">
          {selected.description}
        </p>

        <div className="mt-3 border-t border-emerald-200 pt-3">
          <p className="text-xs font-bold text-emerald-700">
            WHAT SHOULD YOU DO?
          </p>

          <p className="mt-2 text-sm text-emerald-900">
            {selected.action}
          </p>
        </div>
      </div>

      <Insight>
        Metadata dapat membantu menemukan dan mengenali
        artikel. Untuk menilai kualitas metode, membaca
        hasil terperinci, dan mengambil informasi penelitian,
        periksa teks lengkapnya.
      </Insight>
    </VisualCard>
  )
}

// ======================================================
// 2. MESH VS FREE-TEXT SIMULATOR
// ======================================================

type SearchMode = 'mesh' | 'keyword' | 'combined'

const simulatedRecords = [
  {
    id: 'A',
    title: 'Health behaviors among family caregivers',
    mesh: true,
    keyword: true,
    note: 'MeSH dan free-text sesuai.',
  },
  {
    id: 'B',
    title: 'Caregiving duration and diet quality',
    mesh: false,
    keyword: true,
    note: 'Artikel belum memiliki MeSH yang relevan.',
  },
  {
    id: 'C',
    title: 'Health outcomes in informal care providers',
    mesh: true,
    keyword: false,
    note: 'Menggunakan pilihan kata yang berbeda.',
  },
  {
    id: 'D',
    title: 'Diet quality among university students',
    mesh: false,
    keyword: false,
    note: 'Tidak memenuhi kedua kondisi pencarian.',
  },
]

const modeQueries: Record<SearchMode, string> = {
  mesh: '"Caregivers"[mh]',
  keyword: 'caregiv*[tiab]',
  combined: '("Caregivers"[mh] OR caregiv*[tiab])',
}

function MeshCoverageSimulator() {
  const [mode, setMode] =
    useState<SearchMode>('combined')

  function matches(
    record: (typeof simulatedRecords)[number],
  ) {
    if (mode === 'mesh') return record.mesh
    if (mode === 'keyword') return record.keyword

    return record.mesh || record.keyword
  }

  const found = simulatedRecords.filter(matches).length

  return (
    <VisualCard
      title="MeSH vs Free-text Simulator"
      description="Bandingkan hasil strategi pencarian berdasarkan MeSH dan kata kunci bebas."
    >
      <div className="grid grid-cols-3 gap-1 rounded-xl bg-slate-100 p-1">
        {(
          [
            ['mesh', 'MeSH Only'],
            ['keyword', 'Free-text'],
            ['combined', 'Combined'],
          ] as const
        ).map(([value, label]) => (
          <button
            key={value}
            type="button"
            aria-pressed={mode === value}
            onClick={() => setMode(value)}
            className={`rounded-lg px-2 py-3 text-xs font-semibold transition ${
              mode === value
                ? 'bg-white text-emerald-700 shadow-sm'
                : 'text-slate-500'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="rounded-xl bg-slate-900 p-4">
        <p className="text-xs font-semibold text-slate-400">
          CURRENT SEARCH
        </p>

        <p className="mt-2 break-words font-mono text-sm text-emerald-300">
          {modeQueries[mode]}
        </p>
      </div>

      {simulatedRecords.map((record) => {
        const matched = matches(record)

        return (
          <div
            key={record.id}
            className={`rounded-xl border p-4 transition ${
              matched
                ? 'border-emerald-300 bg-emerald-50'
                : 'border-slate-200 bg-slate-50 opacity-60'
            }`}
          >
            <div className="flex items-start gap-3">
              <div
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                  matched
                    ? 'bg-emerald-200 text-emerald-800'
                    : 'bg-slate-200 text-slate-500'
                }`}
              >
                {matched ? '✓' : '×'}
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-xs text-slate-500">
                  Article {record.id}
                </p>

                <p className="mt-1 text-sm font-semibold leading-relaxed text-slate-800">
                  {record.title}
                </p>

                <div className="mt-3 flex flex-wrap gap-1">
                  <span
                    className={`rounded-md px-2 py-1 text-[11px] ${
                      record.mesh
                        ? 'bg-blue-100 text-blue-700'
                        : 'bg-slate-200 text-slate-500'
                    }`}
                  >
                    {record.mesh
                      ? 'Relevant MeSH'
                      : 'No relevant MeSH'}
                  </span>

                  <span
                    className={`rounded-md px-2 py-1 text-[11px] ${
                      record.keyword
                        ? 'bg-emerald-100 text-emerald-700'
                        : 'bg-slate-200 text-slate-500'
                    }`}
                  >
                    {record.keyword
                      ? 'Keyword matched'
                      : 'Keyword not matched'}
                  </span>
                </div>

                <p className="mt-2 text-xs leading-relaxed text-slate-500">
                  {record.note}
                </p>
              </div>
            </div>
          </div>
        )
      })}

      <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-5 text-center">
        <p className="text-xs font-semibold text-emerald-700">
          RECORDS RETRIEVED
        </p>

        <p className="mt-2 text-4xl font-bold text-emerald-800">
          {found} / {simulatedRecords.length}
        </p>

        <div className="mt-4 h-2 overflow-hidden rounded-full bg-emerald-100">
          <div
            style={{
              width: `${(found / simulatedRecords.length) * 100}%`,
            }}
            className="h-full rounded-full bg-emerald-600 transition-all duration-300"
          />
        </div>
      </div>

      <Insight>
        {mode === 'mesh'
          ? 'MeSH dapat membantu menemukan artikel berdasarkan konsep yang telah diindeks. Artikel tanpa MeSH yang relevan dapat terlewat.'
          : mode === 'keyword'
            ? 'Free-text berguna untuk menemukan istilah dalam judul dan abstrak, tetapi artikel dengan pilihan kata lain dapat terlewat.'
            : 'Menggabungkan MeSH dan kata kunci menggunakan OR dapat meningkatkan cakupan pencarian.'}
      </Insight>

      <p className="text-xs text-slate-500">
        Artikel dan metadata dalam simulasi ini bersifat fiktif.
        Tidak ada pencarian PubMed aktual pada modul ini.
      </p>
    </VisualCard>
  )
}

// ======================================================
// 3. ADVANCED PUBMED SEARCH BUILDER
// ======================================================

const searchBlocks = [
  {
    name: 'Exposure',
    description: 'Caregiving time',
    initial:
      '("Caregivers"[mh] OR caregiv*[tiab] OR "informal care"[tiab])',
  },
  {
    name: 'Population',
    description: 'Older adults and older women',
    initial:
      '("Aged"[mh] OR elderly[tiab] OR "older adults"[tiab] OR "older women"[tiab])',
  },
  {
    name: 'Dietary Outcomes',
    description: 'Dietary habits and diversity',
    initial:
      '("Diet"[mh] OR "dietary habits"[tiab] OR "dietary diversity"[tiab] OR "diet quality"[tiab])',
  },
  {
    name: 'Physical Activity',
    description: 'Physical activity and exercise',
    initial:
      '("Exercise"[mh] OR "physical activity"[tiab] OR exercise[tiab])',
  },
]

const articleTypes = [
  { value: '', label: 'All publication types' },
  {
    value: 'Systematic Review',
    label: 'Systematic Review',
  },
  {
    value: 'Meta-Analysis',
    label: 'Meta-Analysis',
  },
  {
    value: 'Randomized Controlled Trial',
    label: 'Randomized Controlled Trial',
  },
]

function AdvancedPubMedSearch() {
  const [enabled, setEnabled] = useState([
    true,
    true,
    true,
    false,
  ])

  const [queries, setQueries] = useState(
    searchBlocks.map((block) => block.initial),
  )

  const [outcomeOperator, setOutcomeOperator] =
    useState<'AND' | 'OR'>('OR')

  const [articleType, setArticleType] = useState('')
  const [language, setLanguage] = useState('')
  const [startYear, setStartYear] = useState('')
  const [endYear, setEndYear] = useState('')

  const selected = queries.map((query, index) =>
    enabled[index] ? query.trim() : '',
  )

  const outcomes = selected.slice(2).filter(Boolean)

  const outcomeGroup = outcomes.length
    ? `(${outcomes
        .map((query) => `(${query})`)
        .join(` ${outcomeOperator} `)})`
    : ''

  const coreQuery = [
    selected[0] ? `(${selected[0]})` : '',
    selected[1] ? `(${selected[1]})` : '',
    outcomeGroup,
  ].filter(Boolean).join(' AND ')

  const dateRangeEntered =
    startYear.trim() !== '' || endYear.trim() !== ''

  const validDates =
    !dateRangeEntered ||
    (
      /^\d{4}$/.test(startYear) &&
      /^\d{4}$/.test(endYear) &&
      Number(startYear) > 0 &&
      Number(startYear) <= Number(endYear)
    )

  const filters = [
    articleType ? `"${articleType}"[pt]` : '',
    language ? `${language}[la]` : '',
    dateRangeEntered && validDates
      ? `${startYear}:${endYear}[dp]`
      : '',
  ].filter(Boolean)

  const query = coreQuery
    ? [coreQuery, ...filters].join(' AND ')
    : ''

  const valid = Boolean(query && validDates)

  const searchURL =
    `https://pubmed.ncbi.nlm.nih.gov/?term=${encodeURIComponent(query)}`

  function reset() {
    setEnabled([true, true, true, false])
    setQueries(searchBlocks.map((block) => block.initial))
    setOutcomeOperator('OR')
    setArticleType('')
    setLanguage('')
    setStartYear('')
    setEndYear('')
  }

  return (
    <VisualCard
      title="Advanced PubMed Search Builder"
      description="Bangun query berdasarkan kelompok konsep, lalu jalankan pencarian aktual di PubMed."
    >
      <div className="grid items-start gap-3 sm:grid-cols-2">
        {searchBlocks.map((block, index) => (
          <div
            key={block.name}
            className={`rounded-xl border p-4 ${
              enabled[index]
                ? 'border-emerald-300 bg-emerald-50/30'
                : 'border-slate-200 bg-slate-50'
            }`}
          >
            <label className="flex cursor-pointer items-start gap-3">
              <input
                type="checkbox"
                checked={enabled[index]}
                onChange={(event) => {
                  const value = event.target.checked

                  setEnabled((previous) =>
                    previous.map((item, position) =>
                      position === index ? value : item,
                    ),
                  )
                }}
                className="mt-1 h-5 w-5 accent-emerald-600"
              />

              <div>
                <p className="font-semibold text-slate-800">
                  #{index + 1} — {block.name}
                </p>

                <p className="mt-1 text-xs text-slate-500">
                  {block.description}
                </p>
              </div>
            </label>

            <textarea
              aria-label={`${block.name} search query`}
              rows={5}
              value={queries[index]}
              onChange={(event) => {
                const value = event.target.value

                setQueries((previous) =>
                  previous.map((item, position) =>
                    position === index ? value : item,
                  ),
                )
              }}
              className="mt-3 w-full resize-y rounded-lg border border-slate-200 bg-white p-3 font-mono text-xs leading-relaxed text-slate-800"
            />
          </div>
        ))}
      </div>

      {/* Outcome Boolean control */}

      <div className="rounded-xl border border-slate-200 p-4">
        <p className="text-sm font-semibold text-slate-700">
          Relationship Between Outcomes
        </p>

        <div className="mt-3 grid grid-cols-2 gap-2">
          {(['OR', 'AND'] as const).map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={outcomeOperator === item}
              onClick={() => setOutcomeOperator(item)}
              className={`rounded-lg border p-3 text-sm font-semibold ${
                outcomeOperator === item
                  ? 'border-emerald-300 bg-emerald-50 text-emerald-700'
                  : 'border-slate-200 text-slate-600'
              }`}
            >
              {item === 'OR'
                ? 'OR — Either outcome'
                : 'AND — Both outcomes'}
            </button>
          ))}
        </div>

        <p className="mt-3 text-xs leading-relaxed text-slate-500">
          {outcomeOperator === 'OR'
            ? 'Artikel dapat memenuhi salah satu kelompok outcome.'
            : 'Artikel harus memenuhi kedua kelompok outcome. Artikel yang hanya membahas salah satu outcome dapat terlewat.'}
        </p>
      </div>

      {/* Optional filters */}

      <div className="rounded-xl border border-slate-200 p-4">
        <h4 className="font-semibold text-slate-800">
          Optional Search Filters
        </h4>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <label className="block space-y-2">
            <span className="text-xs font-semibold text-slate-600">
              Publication Type
            </span>

            <select
              value={articleType}
              onChange={(event) =>
                setArticleType(event.target.value)
              }
              className="w-full rounded-lg border border-slate-200 bg-white p-3 text-sm"
            >
              {articleTypes.map((item) => (
                <option
                  key={item.value}
                  value={item.value}
                >
                  {item.label}
                </option>
              ))}
            </select>
          </label>

          <label className="block space-y-2">
            <span className="text-xs font-semibold text-slate-600">
              Language
            </span>

            <select
              value={language}
              onChange={(event) =>
                setLanguage(event.target.value)
              }
              className="w-full rounded-lg border border-slate-200 bg-white p-3 text-sm"
            >
              <option value="">All languages</option>
              <option value="english">English</option>
              <option value="japanese">Japanese</option>
              <option value="indonesian">Indonesian</option>
            </select>
          </label>

          <Field
            label="Publication year — From"
            value={startYear}
            onChange={setStartYear}
            placeholder="Optional, e.g. 2015"
          />

          <Field
            label="Publication year — To"
            value={endYear}
            onChange={setEndYear}
            placeholder="Optional, e.g. 2026"
          />
        </div>
      </div>

      {!validDates && (
        <p
          role="alert"
          className="rounded-lg bg-rose-50 p-3 text-sm text-rose-700"
        >
          Isi kedua tahun menggunakan empat digit.
          Tahun awal tidak boleh melebihi tahun akhir.
        </p>
      )}

      <div className="rounded-xl bg-slate-900 p-5">
        <p className="text-xs font-semibold text-slate-400">
          GENERATED PUBMED QUERY
        </p>

        <pre className="mt-4 whitespace-pre-wrap break-words font-mono text-xs leading-loose text-emerald-300 sm:text-sm">
          {query || 'Enable at least one concept...'}
        </pre>
      </div>

      <div className="flex flex-wrap items-start gap-2">
        <CopyButton
          key={query}
          text={valid ? query : ''}
        />

        {valid && (
          <a
            href={searchURL}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg bg-emerald-600 px-4 py-3 text-sm font-semibold text-white hover:bg-emerald-700"
          >
            Search on PubMed ↗
          </a>
        )}

        <a
          href="https://pubmed.ncbi.nlm.nih.gov/advanced/"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-lg border border-slate-200 px-4 py-3 text-sm font-medium text-slate-600"
        >
          Advanced Search
        </a>

        <button
          type="button"
          onClick={reset}
          className="rounded-lg border border-slate-200 px-4 py-3 text-sm text-slate-600"
        >
          Reset
        </button>
      </div>

      <Insight>
        Tidak ada filter tanggal, bahasa, atau tipe publikasi
        yang diterapkan secara otomatis pada kondisi awal.
        Setelah menjalankan pencarian, periksa Search Details
        dan validasi apakah artikel penting ditemukan.
        Query yang diedit pengguna tidak divalidasi
        sintaksnya secara lengkap oleh komponen ini.
      </Insight>
    </VisualCard>
  )
}

// ======================================================
// 4. PMID, DOI, AND PMCID NAVIGATOR
// ======================================================

type IdentifierType = 'pmid' | 'doi' | 'pmcid'

function getIdentifierURL(
  type: IdentifierType,
  value: string,
): string | null {
  const text = value.trim()

  if (type === 'pmid') {
    const normalized = text
      .replace(/^https?:\/\/pubmed\.ncbi\.nlm\.nih\.gov\//i, '')
      .replace(/\/$/, '')

    if (!/^[1-9]\d*$/.test(normalized)) {
      return null
    }

    return `https://pubmed.ncbi.nlm.nih.gov/${normalized}/`
  }

  if (type === 'pmcid') {
    const normalized = text.toUpperCase()

    if (!/^PMC[1-9]\d*$/.test(normalized)) {
      return null
    }

    return `https://pmc.ncbi.nlm.nih.gov/articles/${normalized}/`
  }

  const doi = text
    .replace(/^https?:\/\/(?:dx\.)?doi\.org\//i, '')
    .replace(/^doi:\s*/i, '')

  if (!/^10\.\d{4,9}\/\S+$/.test(doi)) {
    return null
  }

  return `https://doi.org/${doi
    .split('/')
    .map(encodeURIComponent)
    .join('/')}`
}

function PubMedIdentifierNavigator() {
  const [type, setType] =
    useState<IdentifierType>('pmid')

  const [identifier, setIdentifier] = useState('')

  const url = getIdentifierURL(type, identifier)

  const descriptions = {
    pmid: 'Nomor identitas catatan artikel dalam PubMed.',
    pmcid:
      'Nomor identitas artikel yang tersimpan dalam PubMed Central.',
    doi: 'Pengenal digital publikasi yang mengarah pada sumber artikel.',
  }

  return (
    <VisualCard
      title="PMID, DOI & PMCID Navigator"
      description="Temukan kembali artikel melalui identitas publikasinya."
    >
      <div className="grid grid-cols-3 gap-1 rounded-xl bg-slate-100 p-1">
        {(['pmid', 'doi', 'pmcid'] as const).map(
          (item) => (
            <button
              key={item}
              type="button"
              aria-pressed={type === item}
              onClick={() => {
                setType(item)
                setIdentifier('')
              }}
              className={`rounded-lg p-3 text-sm font-bold ${
                type === item
                  ? 'bg-white text-emerald-700 shadow-sm'
                  : 'text-slate-500'
              }`}
            >
              {item.toUpperCase()}
            </button>
          ),
        )}
      </div>

      <div className="rounded-xl border border-blue-100 bg-blue-50 p-4">
        <p className="font-semibold text-blue-800">
          {type.toUpperCase()}
        </p>

        <p className="mt-2 text-sm leading-relaxed text-blue-900">
          {descriptions[type]}
        </p>
      </div>

      <Field
        label={`Enter actual ${type.toUpperCase()}`}
        value={identifier}
        onChange={setIdentifier}
        placeholder={
          type === 'pmid'
            ? 'Enter PMID number'
            : type === 'pmcid'
              ? 'PMC...'
              : '10.xxxx/...'
        }
      />

      {identifier.trim() && !url && (
        <p className="text-sm text-rose-600">
          Periksa format identifier yang dimasukkan.
        </p>
      )}

      {url && (
        <div className="space-y-3">
          <p className="break-all rounded-lg bg-slate-50 p-3 font-mono text-xs text-slate-600">
            {url}
          </p>

          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="block rounded-xl bg-emerald-600 p-3 text-center text-sm font-semibold text-white hover:bg-emerald-700"
          >
            Open Source Record ↗
          </a>

          <CopyButton key={url} text={url} />
        </div>
      )}

      <Insight>
        Gunakan identifier yang benar-benar diperoleh
        dari artikel. Pemeriksaan format tidak membuktikan
        bahwa artikel tersebut tersedia atau masih valid.
      </Insight>
    </VisualCard>
  )
}

// ======================================================
// REFERENCE DATA TYPES
// ======================================================

interface LiteratureReference {
  id: string
  title: string
  authors: string
  journal: string
  year: string
  pmid: string
  doi: string
  design: string
  population: string
  exposure: string
  outcome: string
  findings: string
  limitations: string
  relevance: string
  createdAt: string
}

type ReferenceDraft = Omit<
  LiteratureReference,
  'id' | 'createdAt'
>

const emptyReference: ReferenceDraft = {
  title: '',
  authors: '',
  journal: '',
  year: '',
  pmid: '',
  doi: '',
  design: '',
  population: '',
  exposure: '',
  outcome: '',
  findings: '',
  limitations: '',
  relevance: '',
}

const STORAGE_KEY =
  'research-academy-pubmed-library-v1'

const referenceFields: {
  key: keyof ReferenceDraft
  label: string
  multiline?: boolean
}[] = [
  { key: 'title', label: 'Article Title' },
  { key: 'authors', label: 'Authors' },
  { key: 'journal', label: 'Journal' },
  { key: 'year', label: 'Publication Year' },
  { key: 'pmid', label: 'PMID' },
  { key: 'doi', label: 'DOI' },
  { key: 'design', label: 'Study Design' },
  { key: 'population', label: 'Study Population' },
  { key: 'exposure', label: 'Exposure' },
  { key: 'outcome', label: 'Outcome' },
  {
    key: 'findings',
    label: 'Main Findings',
    multiline: true,
  },
  {
    key: 'limitations',
    label: 'Study Limitations',
    multiline: true,
  },
  {
    key: 'relevance',
    label: 'Relevance to My Research',
    multiline: true,
  },
]

function loadReferences(): LiteratureReference[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)

    if (!raw) return []

    const parsed: unknown = JSON.parse(raw)

    if (!Array.isArray(parsed)) return []

    return parsed
      .filter(
        (item): item is Record<string, unknown> =>
          typeof item === 'object' &&
          item !== null &&
          typeof item.id === 'string' &&
          typeof item.title === 'string',
      )
      .map((item) => {
        const normalized = Object.fromEntries(
          Object.keys(emptyReference).map((key) => [
            key,
            typeof item[key] === 'string'
              ? item[key]
              : '',
          ]),
        ) as ReferenceDraft

        return {
          ...normalized,
          id: item.id as string,
          createdAt:
            typeof item.createdAt === 'string'
              ? item.createdAt
              : '',
        }
      })
  } catch {
    return []
  }
}

function normalizePMID(value: string) {
  return value
    .trim()
    .replace(/^https?:\/\/pubmed\.ncbi\.nlm\.nih\.gov\//i, '')
    .replace(/\/$/, '')
}

function normalizeDOI(value: string) {
  return value
    .trim()
    .replace(/^https?:\/\/(?:dx\.)?doi\.org\//i, '')
    .replace(/^doi:\s*/i, '')
    .toLowerCase()
}

// ======================================================
// 5. LITERATURE READING WORKSHEET
// ======================================================

function LiteratureReadingWorksheet({
  onSave,
}: {
  onSave: (draft: ReferenceDraft) => string
}) {
  const [draft, setDraft] =
    useState<ReferenceDraft>(emptyReference)

  const [message, setMessage] = useState('')
  const [successful, setSuccessful] = useState(false)

  function saveReference() {
    if (!draft.title.trim()) {
      setMessage('Article title harus diisi.')
      setSuccessful(false)
      return
    }

    const error = onSave(draft)

    if (error) {
      setMessage(error)
      setSuccessful(false)
      return
    }

    setMessage('Artikel berhasil ditambahkan ke library.')
    setSuccessful(true)
    setDraft(emptyReference)
  }

  const completed = Object.values(draft).filter(
    (value) => value.trim() !== '',
  ).length

  return (
    <VisualCard
      title="Literature Reading Worksheet"
      description="Baca artikel nyata dan catat informasi penting untuk literature review."
    >
      <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-4">
        <div className="flex justify-between gap-3">
          <p className="text-sm font-semibold text-emerald-800">
            Worksheet Completion
          </p>

          <p className="text-sm font-bold text-emerald-700">
            {completed}/{referenceFields.length}
          </p>
        </div>

        <div className="mt-3 h-2 overflow-hidden rounded-full bg-emerald-100">
          <div
            style={{
              width: `${(completed / referenceFields.length) * 100}%`,
            }}
            className="h-full rounded-full bg-emerald-600 transition-all duration-300"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {referenceFields.map((field) => (
          <div
            key={field.key}
            className={
              field.multiline || field.key === 'title'
                ? 'sm:col-span-2'
                : ''
            }
          >
            <Field
              label={field.label}
              value={draft[field.key]}
              multiline={field.multiline}
              onChange={(value) => {
                setMessage('')

                setDraft((previous) => ({
                  ...previous,
                  [field.key]: value,
                }))
              }}
            />
          </div>
        ))}
      </div>

      <button
        type="button"
        disabled={!draft.title.trim()}
        onClick={saveReference}
        className="w-full rounded-xl bg-emerald-600 p-3 text-sm font-semibold text-white hover:bg-emerald-700 disabled:opacity-40"
      >
        Save to My Reference Library
      </button>

      {message && (
        <p
          role="status"
          className={`rounded-lg p-3 text-sm ${
            successful
              ? 'bg-emerald-50 text-emerald-700'
              : 'bg-rose-50 text-rose-700'
          }`}
        >
          {message}
        </p>
      )}

      <Insight>
        Masukkan informasi dari artikel yang benar-benar
        kamu baca. Jangan menebak metode, hasil penelitian,
        jumlah peserta, atau nomor identitas publikasi.
        Kolom Findings dan Limitations membantu
        menghubungkan literatur dengan Research Gap
        dan Discussion.
      </Insight>
    </VisualCard>
  )
}

// ======================================================
// 6. PERSONAL REFERENCE LIBRARY
// ======================================================

function ReferenceLibrary({
  references,
  onRemove,
}: {
  references: LiteratureReference[]
  onRemove: (id: string) => void
}) {
  const [search, setSearch] = useState('')

  const filtered = references.filter((item) => {
    const query = search.trim().toLowerCase()

    return [
      item.title,
      item.authors,
      item.journal,
      item.year,
      item.pmid,
      item.doi,
    ].some((value) =>
      value.toLowerCase().includes(query),
    )
  })

  function exportJSON() {
    const blob = new Blob(
      [JSON.stringify(references, null, 2)],
      { type: 'application/json' },
    )

    const url = URL.createObjectURL(blob)

    const link = document.createElement('a')

    link.href = url
    link.download = 'pubmed-reference-library.json'
    link.click()

    window.setTimeout(
      () => URL.revokeObjectURL(url),
      1000,
    )
  }

  return (
    <VisualCard
      title="My PubMed Reference Library"
      description="Kelola referensi yang telah dibaca dan dicatat dalam worksheet."
    >
      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-xl border border-slate-200 p-4">
          <p className="text-xs text-slate-500">
            Saved Records
          </p>

          <p className="mt-2 text-3xl font-bold text-slate-900">
            {references.length}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 p-4">
          <p className="text-xs text-slate-500">
            Matching Records
          </p>

          <p className="mt-2 text-3xl font-bold text-emerald-600">
            {filtered.length}
          </p>
        </div>
      </div>

      <Field
        label="Search My Library"
        value={search}
        onChange={setSearch}
        placeholder="Search title, author, year, PMID..."
      />

      {filtered.length === 0 && (
        <div className="rounded-xl border border-dashed border-slate-300 p-8 text-center">
          <p className="font-semibold text-slate-700">
            {references.length
              ? 'No matching records'
              : 'Your reference library is empty'}
          </p>

          <p className="mt-2 text-sm text-slate-500">
            {references.length
              ? 'Coba istilah pencarian lain.'
              : 'Tambahkan artikel menggunakan Literature Reading Worksheet.'}
          </p>
        </div>
      )}

      <div className="space-y-3">
        {filtered.map((reference) => {
          const pubmedURL = getIdentifierURL(
            'pmid',
            reference.pmid,
          )

          const doiURL = getIdentifierURL(
            'doi',
            reference.doi,
          )

          return (
            <article
              key={reference.id}
              className="rounded-xl border border-slate-200 p-4"
            >
              <div className="flex items-start justify-between gap-3">
                <h4 className="font-semibold leading-relaxed text-slate-900">
                  {reference.title}
                </h4>

                <button
                  type="button"
                  onClick={() => onRemove(reference.id)}
                  className="shrink-0 text-xs text-rose-600 hover:underline"
                >
                  Remove
                </button>
              </div>

              <p className="mt-2 text-xs leading-relaxed text-slate-500">
                {[
                  reference.authors,
                  reference.year,
                  reference.journal,
                ]
                  .filter(Boolean)
                  .join(' · ')}
              </p>

              <div className="mt-3 flex flex-wrap gap-2">
                {reference.design && (
                  <span className="rounded-md bg-blue-50 px-2 py-1 text-xs text-blue-700">
                    {reference.design}
                  </span>
                )}

                {pubmedURL && (
                  <a
                    href={pubmedURL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-md bg-emerald-50 px-2 py-1 text-xs font-medium text-emerald-700"
                  >
                    Open PubMed ↗
                  </a>
                )}

                {doiURL && (
                  <a
                    href={doiURL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-md bg-slate-100 px-2 py-1 text-xs font-medium text-slate-700"
                  >
                    Open DOI ↗
                  </a>
                )}
              </div>

              <details className="mt-4">
                <summary className="cursor-pointer text-sm font-medium text-emerald-700">
                  View extracted information
                </summary>

                <div className="mt-3 space-y-3">
                  {[
                    ['Population', reference.population],
                    ['Exposure', reference.exposure],
                    ['Outcome', reference.outcome],
                    ['Main Findings', reference.findings],
                    ['Limitations', reference.limitations],
                    ['Research Relevance', reference.relevance],
                  ].map(([label, value]) => (
                    <div
                      key={label}
                      className="rounded-lg bg-slate-50 p-3"
                    >
                      <p className="text-xs font-semibold text-slate-500">
                        {label}
                      </p>

                      <p className="mt-1 whitespace-pre-wrap text-sm leading-relaxed text-slate-700">
                        {value || 'Not recorded'}
                      </p>
                    </div>
                  ))}
                </div>
              </details>
            </article>
          )
        })}
      </div>

      {references.length > 0 && (
        <button
          type="button"
          onClick={exportJSON}
          className="rounded-lg bg-slate-900 px-4 py-3 text-sm font-semibold text-white"
        >
          Export Reference Library JSON
        </button>
      )}

      <p className="text-xs leading-relaxed text-slate-500">
        Catatan disimpan pada browser dan perangkat yang
        digunakan. Ekspor berkala untuk membuat cadangan.
        Data bibliografi dimasukkan secara manual dan
        belum diverifikasi secara otomatis melalui PubMed.
      </p>
    </VisualCard>
  )
}

// ======================================================
// MAIN COMPONENT
// ======================================================

export default function PubMedResearchVisuals() {
  const [references, setReferences] =
    useState<LiteratureReference[]>(loadReferences)

  const [storageError, setStorageError] =
    useState(false)

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(references),
      )

      setStorageError(false)
    } catch {
      setStorageError(true)
    }
  }, [references])

  function saveReference(draft: ReferenceDraft): string {
    const pmid = normalizePMID(draft.pmid)
    const doi = normalizeDOI(draft.doi)

    if (!draft.title.trim()) {
      return 'Article title harus diisi.'
    }

    if (draft.pmid.trim() && !getIdentifierURL('pmid', pmid)) {
      return 'Format PMID tidak valid.'
    }

    if (draft.doi.trim() && !getIdentifierURL('doi', doi)) {
      return 'Format DOI tidak valid.'
    }

    const duplicate = references.some((reference) => {
      const samePMID =
        Boolean(pmid) &&
        normalizePMID(reference.pmid) === pmid

      const sameDOI =
        Boolean(doi) &&
        normalizeDOI(reference.doi) === doi

      return samePMID || sameDOI
    })

    if (duplicate) {
      return 'Artikel dengan PMID atau DOI yang sama sudah tersimpan.'
    }

    const id =
      typeof crypto !== 'undefined' &&
      typeof crypto.randomUUID === 'function'
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(36).slice(2)}`

    setReferences((previous) => [
      {
        ...draft,
        title: draft.title.trim(),
        pmid,
        doi,
        id,
        createdAt: new Date().toISOString(),
      },
      ...previous,
    ])

    return ''
  }

  return (
    <section className="mt-10 space-y-6">
      <header className="rounded-2xl border border-emerald-100 bg-gradient-to-br from-emerald-50 via-white to-teal-50 p-5 sm:p-7">
        <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">
          PubMed Research Interactive Lab
        </h2>

        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
          Pelajari cara mencari, membaca, mengevaluasi,
          dan mengelola artikel penelitian menggunakan
          PubMed.
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          <a
            href="https://pubmed.ncbi.nlm.nih.gov/"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white"
          >
            Open PubMed ↗
          </a>

          <a
            href="https://meshb.nlm.nih.gov/"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border border-emerald-200 bg-white px-4 py-2.5 text-sm font-medium text-emerald-700"
          >
            MeSH Browser ↗
          </a>

          <a
            href="https://pubmed.ncbi.nlm.nih.gov/help/"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-600"
          >
            PubMed User Guide ↗
          </a>
        </div>
      </header>

      {storageError && (
        <div
          role="alert"
          className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900"
        >
          Penyimpanan browser tidak tersedia. Catatan
          mungkin hilang ketika halaman ditutup.
          Gunakan fitur export JSON sebagai cadangan.
        </div>
      )}

      <h3 className="text-lg font-bold text-slate-900">
        Understanding PubMed
      </h3>

      <div className="grid items-start gap-5 xl:grid-cols-2">
        <PubMedRecordExplorer />
        <MeshCoverageSimulator />
      </div>

      <h3 className="text-lg font-bold text-slate-900">
        PubMed Search Practice
      </h3>

      <AdvancedPubMedSearch />

      <PubMedIdentifierNavigator />

      <h3 className="text-lg font-bold text-slate-900">
        Literature Management
      </h3>

      <LiteratureReadingWorksheet
        onSave={saveReference}
      />

      <ReferenceLibrary
        references={references}
        onRemove={(id) =>
          setReferences((previous) =>
            previous.filter(
              (reference) => reference.id !== id,
            ),
          )
        }
      />
    </section>
  )
}
