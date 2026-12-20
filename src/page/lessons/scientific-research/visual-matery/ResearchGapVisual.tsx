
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

      <div className="space-y-4 p-5">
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

function FlowArrow() {
  return (
    <div
      aria-hidden="true"
      className="py-1 text-center text-xl text-slate-400"
    >
      ↓
    </div>
  )
}

// ======================================================
// 1. RESEARCH GAP EXPLORER
// ======================================================

const gapTypes = [
  {
    name: 'Knowledge Gap',
    description: 'Pengetahuan belum lengkap.',
    known: 'Hubungan caregiving dengan kesehatan telah dikaji.',
    unknown:
      'Hubungan durasi caregiving dengan keragaman makanan belum cukup dipahami.',
    analogy:
      'Seperti mengetahui cara mobil berjalan, tetapi belum mengetahui mengapa konsumsi bahan bakarnya meningkat.',
  },
  {
    name: 'Population Gap',
    description: 'Populasi tertentu kurang terwakili.',
    known:
      'Penelitian berfokus pada pengasuh usia dewasa.',
    unknown:
      'Bukti khusus mengenai pengasuh perempuan lanjut usia masih terbatas.',
    analogy:
      'Sepatu yang sesuai untuk orang dewasa belum tentu sesuai untuk anak-anak.',
  },
  {
    name: 'Evidence Gap',
    description: 'Bukti terbatas atau tidak konsisten.',
    known:
      'Beberapa penelitian menghasilkan temuan yang berbeda mengenai aktivitas fisik pengasuh.',
    unknown:
      'Alasan perbedaan hasil tersebut belum dipahami dengan baik.',
    analogy:
      'Tiga orang melihat benda yang sama dari sudut berbeda dan memberikan deskripsi berbeda.',
  },
  {
    name: 'Methodological Gap',
    description: 'Metode belum cukup menjawab pertanyaan.',
    known:
      'Caregiving diukur menggunakan kategori Yes atau No.',
    unknown:
      'Durasi caregiving dalam jam per hari belum diukur.',
    analogy:
      'Mengetahui seseorang berolahraga berbeda dengan mengetahui berapa menit ia berolahraga.',
  },
  {
    name: 'Temporal Gap',
    description: 'Urutan waktu belum jelas.',
    known:
      'Paparan dan outcome diukur pada satu periode.',
    unknown:
      'Belum diketahui apakah paparan mendahului perubahan outcome.',
    analogy:
      'Foto menunjukkan suatu keadaan, sedangkan video memperlihatkan perubahan dari waktu ke waktu.',
  },
  {
    name: 'Contextual Gap',
    description: 'Bukti pada konteks tertentu terbatas.',
    known:
      'Penelitian dilakukan pada sistem dukungan sosial yang berbeda.',
    unknown:
      'Relevansi hasil penelitian terhadap konteks Jepang perlu dikaji.',
    analogy:
      'Cara menanam tanaman di negara tropis belum tentu sesuai untuk negara dengan empat musim.',
  },
]

function ResearchGapExplorer() {
  const [active, setActive] = useState(0)
  const gap = gapTypes[active]

  return (
    <VisualCard
      title="Research Gap Explorer"
      description="Pilih jenis kesenjangan untuk memahami perbedaannya."
    >
      <div className="grid grid-cols-2 gap-2">
        {gapTypes.map((item, index) => (
          <button
            key={item.name}
            type="button"
            aria-pressed={active === index}
            onClick={() => setActive(index)}
            className={`rounded-xl border p-3 text-left transition ${
              active === index
                ? 'border-emerald-400 bg-emerald-50'
                : 'border-slate-200 hover:bg-slate-50'
            }`}
          >
            <p className="text-sm font-semibold text-slate-800">
              {item.name}
            </p>

            <p className="mt-1 text-xs text-slate-500">
              {item.description}
            </p>
          </button>
        ))}
      </div>

      <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
        <p className="text-xs font-semibold text-emerald-700">
          EXISTING KNOWLEDGE
        </p>

        <p className="mt-2 text-sm leading-relaxed text-emerald-900">
          {gap.known}
        </p>
      </div>

      <FlowArrow />

      <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
        <p className="text-xs font-semibold text-amber-700">
          POTENTIAL RESEARCH GAP
        </p>

        <p className="mt-2 text-sm leading-relaxed text-amber-900">
          {gap.unknown}
        </p>
      </div>

      <Insight>
        <strong>Analogi:</strong> {gap.analogy}
      </Insight>

      <p className="text-xs text-slate-500">
        Contoh hipotetis. Setiap kandidat gap perlu diperiksa
        menggunakan literatur yang relevan.
      </p>
    </VisualCard>
  )
}

// ======================================================
// 2. INTERACTIVE LITERATURE MATRIX
// ======================================================

const variables = [
  'Caregiving status',
  'Caregiving time',
  'Dietary habits',
  'Physical activity',
  'Older women',
]

const initialStudies = [
  {
    name: 'Study A',
    year: 2020,
    values: [true, false, false, false, false],
  },
  {
    name: 'Study B',
    year: 2021,
    values: [false, false, false, true, true],
  },
  {
    name: 'Study C',
    year: 2023,
    values: [true, true, false, false, true],
  },
  {
    name: 'Study D',
    year: 2024,
    values: [false, false, true, false, true],
  },
]

function LiteratureMatrix() {
  const [studies, setStudies] = useState(initialStudies)

  // Variabel yang menjadi perhatian penelitian.
  const targetVariables = [1, 2, 3, 4]

  const matchedStudies = studies.filter((study) =>
    targetVariables.every((index) => study.values[index]),
  )

  function toggleVariable(
    studyIndex: number,
    variableIndex: number,
  ) {
    setStudies((previous) =>
      previous.map((study, index) =>
        index === studyIndex
          ? {
              ...study,
              values: study.values.map((value, position) =>
                position === variableIndex ? !value : value,
              ),
            }
          : study,
      ),
    )
  }

  return (
    <VisualCard
      title="Interactive Literature Matrix"
      description="Ubah cakupan penelitian dan perhatikan perubahan kandidat research gap."
    >
      <div className="overflow-x-auto">
        <table className="w-full min-w-[420px] border-collapse text-sm">
          <thead>
            <tr className="bg-slate-50">
              <th className="p-3 text-left font-semibold text-slate-700">
                Variabel
              </th>

              {studies.map((study) => (
                <th
                  key={study.name}
                  className="p-3 text-center font-semibold text-slate-700"
                >
                  {study.name}

                  <span className="block text-xs font-normal text-slate-500">
                    {study.year}
                  </span>
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {variables.map((variable, variableIndex) => (
              <tr
                key={variable}
                className="border-b border-slate-100"
              >
                <td className="p-3 text-xs font-medium text-slate-700 sm:text-sm">
                  {variable}
                </td>

                {studies.map((study, studyIndex) => {
                  const checked = study.values[variableIndex]

                  return (
                    <td
                      key={study.name}
                      className="p-2 text-center"
                    >
                      <button
                        type="button"
                        aria-pressed={checked}
                        aria-label={`${study.name}: ${variable}`}
                        onClick={() =>
                          toggleVariable(
                            studyIndex,
                            variableIndex,
                          )
                        }
                        className={`h-8 w-8 rounded-lg text-sm font-bold transition ${
                          checked
                            ? 'bg-emerald-100 text-emerald-700'
                            : 'bg-slate-100 text-slate-400'
                        }`}
                      >
                        {checked ? '✓' : '−'}
                      </button>
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-xl border border-slate-200 p-4">
          <p className="text-xs text-slate-500">
            Total Studies
          </p>

          <p className="mt-2 text-3xl font-bold text-slate-900">
            {studies.length}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 p-4">
          <p className="text-xs text-slate-500">
            Matched Studies
          </p>

          <p className="mt-2 text-3xl font-bold text-emerald-600">
            {matchedStudies.length}
          </p>
        </div>
      </div>

      <div
        aria-live="polite"
        className={`rounded-xl border p-4 ${
          matchedStudies.length === 0
            ? 'border-amber-200 bg-amber-50'
            : 'border-emerald-200 bg-emerald-50'
        }`}
      >
        <p className="font-semibold text-slate-800">
          {matchedStudies.length === 0
            ? 'Potential Research Gap'
            : 'Relevant Existing Research Found'}
        </p>

        <p className="mt-2 text-sm leading-relaxed text-slate-700">
          {matchedStudies.length === 0
            ? 'Belum ada artikel dalam matriks simulasi yang mencakup caregiving time, dietary habits, physical activity, dan older women secara bersamaan.'
            : `${matchedStudies
                .map((study) => study.name)
                .join(', ')} mencakup seluruh konsep target. Periksa metode, hasil, dan kualitas bukti sebelum merumuskan gap.`}
        </p>
      </div>

      <button
        type="button"
        onClick={() => setStudies(initialStudies)}
        className="rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-600 hover:bg-slate-50"
      >
        Reset Matrix
      </button>

      <Insight>
        Tidak adanya satu artikel yang mengukur seluruh
        variabel secara bersamaan belum membuktikan adanya
        research gap. Bukti dari beberapa penelitian terpisah
        mungkin telah menjawab pertanyaan penelitian.
        Seluruh artikel di atas merupakan data simulasi.
      </Insight>
    </VisualCard>
  )
}

// ======================================================
// 3. METHODOLOGICAL GAP SIMULATOR
// ======================================================

const participants = [
  { name: 'Participant A', hours: 1 },
  { name: 'Participant B', hours: 3 },
  { name: 'Participant C', hours: 8 },
]

function MethodologicalGapSimulator() {
  const [method, setMethod] = useState<
    'status' | 'duration'
  >('status')

  const isStatus = method === 'status'

  return (
    <VisualCard
      title="Methodological Gap Simulator"
      description="Bandingkan informasi yang diperoleh dari dua metode pengukuran."
    >
      <div className="grid grid-cols-2 gap-1 rounded-xl bg-slate-100 p-1">
        {(['status', 'duration'] as const).map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={method === item}
            onClick={() => setMethod(item)}
            className={`rounded-lg px-2 py-3 text-xs font-medium transition sm:text-sm ${
              method === item
                ? 'bg-white text-emerald-700 shadow-sm'
                : 'text-slate-500'
            }`}
          >
            {item === 'status'
              ? 'Caregiver Status'
              : 'Caregiving Duration'}
          </button>
        ))}
      </div>

      <div className="rounded-xl border border-slate-200 p-4">
        <p className="text-xs font-semibold text-slate-500">
          MEASUREMENT QUESTION
        </p>

        <p className="mt-2 font-medium text-slate-800">
          {isStatus
            ? 'Are you a caregiver?'
            : 'How many hours per day do you provide care?'}
        </p>
      </div>

      <div className="space-y-5">
        {participants.map((participant) => (
          <div key={participant.name}>
            <div className="mb-2 flex items-center justify-between">
              <p className="text-sm font-medium text-slate-700">
                {participant.name}
              </p>

              <p className="text-sm font-bold text-slate-800">
                {isStatus
                  ? 'Yes'
                  : `${participant.hours} hours`}
              </p>
            </div>

            <div className="h-5 overflow-hidden rounded-full bg-slate-100">
              <div
                style={{
                  width: isStatus
                    ? '100%'
                    : `${(participant.hours / 8) * 100}%`,
                }}
                className={`h-full rounded-full transition-all duration-500 ${
                  isStatus ? 'bg-emerald-500' : 'bg-blue-500'
                }`}
              />
            </div>
          </div>
        ))}
      </div>

      {!isStatus && (
        <div className="flex justify-between text-xs text-slate-400">
          <span>0 jam</span>
          <span>4 jam</span>
          <span>8 jam</span>
        </div>
      )}

      <Insight>
        {isStatus
          ? 'Ketiga peserta dikategorikan sebagai caregiver. Metode ini dapat mengidentifikasi status caregiving, tetapi tidak mengukur perbedaan durasi.'
          : 'Pengukuran dalam jam memperlihatkan variasi durasi caregiving. Informasi tersebut dapat digunakan ketika pertanyaan penelitian berfokus pada waktu merawat.'}
      </Insight>
    </VisualCard>
  )
}

// ======================================================
// 4. FINER EVALUATOR
// ======================================================

const finerCriteria = [
  {
    letter: 'F',
    name: 'Feasible',
    meaning: 'Layak dilakukan',
    question:
      'Apakah tersedia data, waktu, jumlah peserta, dan sumber daya yang memadai?',
  },
  {
    letter: 'I',
    name: 'Interesting',
    meaning: 'Menarik',
    question:
      'Apakah pertanyaan ini menarik untuk dipelajari?',
  },
  {
    letter: 'N',
    name: 'Novel',
    meaning: 'Memberikan nilai baru',
    question:
      'Apakah penelitian memberikan informasi tambahan yang bermakna?',
  },
  {
    letter: 'E',
    name: 'Ethical',
    meaning: 'Etis',
    question:
      'Apakah hak, privasi, dan keselamatan peserta dapat dilindungi?',
  },
  {
    letter: 'R',
    name: 'Relevant',
    meaning: 'Relevan',
    question:
      'Apakah hasil penelitian bermanfaat bagi ilmu, praktik, atau kebijakan?',
  },
]

function FinerEvaluator() {
  const [selected, setSelected] = useState<boolean[]>(
    finerCriteria.map(() => false),
  )

  const completed = selected.filter(Boolean).length
  const percentage = (completed / finerCriteria.length) * 100

  return (
    <VisualCard
      title="FINER Research Evaluator"
      description="Gunakan checklist untuk merefleksikan kelayakan pertanyaan penelitian."
    >
      <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-4">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-xs font-semibold text-emerald-700">
              KRITERIA DIPERTIMBANGKAN
            </p>

            <p className="mt-2 text-3xl font-bold text-emerald-900">
              {completed} / {finerCriteria.length}
            </p>
          </div>

          <p className="text-xl font-bold text-emerald-700">
            {percentage}%
          </p>
        </div>

        <div className="mt-4 h-2 overflow-hidden rounded-full bg-emerald-100">
          <div
            style={{ width: `${percentage}%` }}
            className="h-full rounded-full bg-emerald-600 transition-all duration-300"
          />
        </div>
      </div>

      <div className="space-y-3">
        {finerCriteria.map((criterion, index) => (
          <label
            key={criterion.letter}
            className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition ${
              selected[index]
                ? 'border-emerald-300 bg-emerald-50/40'
                : 'border-slate-200'
            }`}
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-xl font-bold text-slate-700">
              {criterion.letter}
            </div>

            <div className="min-w-0 flex-1">
              <p className="font-semibold text-slate-800">
                {criterion.name}
              </p>

              <p className="text-xs text-emerald-700">
                {criterion.meaning}
              </p>

              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {criterion.question}
              </p>
            </div>

            <input
              type="checkbox"
              checked={selected[index]}
              onChange={(event) => {
                const checked = event.target.checked

                setSelected((previous) =>
                  previous.map((value, position) =>
                    position === index ? checked : value,
                  ),
                )
              }}
              className="mt-1 h-5 w-5 shrink-0 accent-emerald-600"
            />
          </label>
        ))}
      </div>

      <div aria-live="polite">
        <Insight>
          {completed === finerCriteria.length
            ? 'Seluruh kriteria telah dipertimbangkan. Validasi setiap jawaban dengan bukti dan diskusikan bersama pembimbing penelitian.'
            : `Masih terdapat ${finerCriteria.length - completed} kriteria yang belum ditandai.`}
        </Insight>
      </div>

      <button
        type="button"
        onClick={() =>
          setSelected(finerCriteria.map(() => false))
        }
        className="rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-600"
      >
        Reset Evaluation
      </button>

      <p className="text-xs text-slate-500">
        Persentase menunjukkan jumlah kriteria yang ditandai,
        bukan skor kelayakan ilmiah yang tervalidasi.
      </p>
    </VisualCard>
  )
}

// ======================================================
// 5. RESEARCH GAP STATEMENT BUILDER
// ======================================================

const statementFields = [
  {
    label: 'What is known?',
    description: 'Apa yang telah diketahui?',
    className:
      'border-blue-200 bg-blue-50 text-blue-800',
    initial:
      'Previous studies have examined the health outcomes of informal caregivers.',
  },
  {
    label: 'What is unknown?',
    description: 'Apa yang masih belum diketahui?',
    className:
      'border-amber-200 bg-amber-50 text-amber-800',
    initial:
      'However, evidence regarding the associations of caregiving time with dietary habits and physical activity among older women remains limited.',
  },
  {
    label: 'Why does it matter?',
    description: 'Mengapa pertanyaan tersebut penting?',
    className:
      'border-violet-200 bg-violet-50 text-violet-800',
    initial:
      'Understanding these associations may help identify the support needs of older caregivers.',
  },
  {
    label: 'What will this study do?',
    description: 'Apa tujuan penelitian yang diusulkan?',
    className:
      'border-emerald-200 bg-emerald-50 text-emerald-800',
    initial:
      'Therefore, this study aims to examine these associations among older women.',
  },
]

function ResearchGapStatementBuilder() {
  const [values, setValues] = useState(
    statementFields.map((field) => field.initial),
  )

  const [copyStatus, setCopyStatus] = useState('')

  const paragraph = values
    .map((value) => value.trim())
    .filter(Boolean)
    .join(' ')

  function updateField(index: number, value: string) {
    setCopyStatus('')

    setValues((previous) =>
      previous.map((text, position) =>
        position === index ? value : text,
      ),
    )
  }

  async function copyParagraph() {
    try {
      await navigator.clipboard.writeText(paragraph)
      setCopyStatus('Paragraf berhasil disalin.')
    } catch {
      setCopyStatus(
        'Tidak dapat menyalin otomatis. Silakan salin paragraf secara manual.',
      )
    }
  }

  return (
    <VisualCard
      title="Research Gap Statement Builder"
      description="Susun paragraf research gap menggunakan empat komponen utama."
    >
      <div className="space-y-3">
        {statementFields.map((field, index) => (
          <div key={field.label}>
            <label
              className={`block rounded-xl border p-4 ${field.className}`}
            >
              <span className="block text-sm font-bold">
                {field.label}
              </span>

              <span className="mt-1 block text-xs opacity-75">
                {field.description}
              </span>

              <textarea
                value={values[index]}
                onChange={(event) =>
                  updateField(index, event.target.value)
                }
                rows={4}
                className="mt-3 w-full resize-y rounded-lg border border-slate-200 bg-white p-3 text-sm leading-relaxed text-slate-800 outline-none focus:ring-2 focus:ring-emerald-200"
              />
            </label>

            {index < statementFields.length - 1 && (
              <FlowArrow />
            )}
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
        <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
          Generated Research Gap Statement
        </p>

        <p className="font-serif text-base leading-loose text-slate-800">
          {paragraph || 'Paragraf akan muncul di sini.'}
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => {
            setValues(
              statementFields.map((field) => field.initial),
            )
            setCopyStatus('')
          }}
          className="rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-600"
        >
          Reset
        </button>

        <button
          type="button"
          onClick={copyParagraph}
          disabled={!paragraph}
          className="flex-1 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700 disabled:opacity-40"
        >
          Copy Research Gap
        </button>
      </div>

      {copyStatus && (
        <p
          role="status"
          className="text-sm text-slate-600"
        >
          {copyStatus}
        </p>
      )}

      <Insight>
        Template ini membantu menyusun struktur tulisan.
        Klaim mengenai penelitian sebelumnya tetap harus
        diverifikasi dan didukung referensi ilmiah.
      </Insight>
    </VisualCard>
  )
}

// ======================================================
// MAIN COMPONENT
// ======================================================

export default function ResearchGapVisuals() {
  return (
    <section className="mt-10 space-y-6">
      <header className="rounded-2xl border border-emerald-100 bg-gradient-to-br from-emerald-50 via-white to-teal-50 p-5 sm:p-7">
        <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">
          Research Gap Interactive Lab
        </h2>

        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
          Pelajari cara menemukan, mengevaluasi, dan
          merumuskan kesenjangan penelitian melalui
          simulasi interaktif.
        </p>
      </header>

      <div className="grid items-start gap-5 xl:grid-cols-2">
        <ResearchGapExplorer />
        <MethodologicalGapSimulator />
      </div>

      <LiteratureMatrix />

      <div className="grid items-start gap-5 xl:grid-cols-2">
        <FinerEvaluator />
        <ResearchGapStatementBuilder />
      </div>
    </section>
  )
}
