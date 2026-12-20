import { useState, type ReactNode } from 'react'
import {
  BookOpen,
  Languages,
  ArrowDown,
  ArrowRight,
  Clock3,
  Camera,
  CloudRain,
  Umbrella,
  Droplets,
  ChartColumn,
  Layers3,
  FlaskConical,
  FileText,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Copy,
  Lightbulb,
  GraduationCap,
  PencilLine,
  MessageSquare,
  Target,
  type LucideIcon,
} from 'lucide-react'

// ======================================================
// REUSABLE COMPONENTS
// ======================================================

interface VisualCardProps {
  title: string
  description: string
  icon: LucideIcon
  children: ReactNode
}

function VisualCard({
  title,
  description,
  icon: Icon,
  children,
}: VisualCardProps) {
  return (
    <section className="min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="flex items-start gap-3 border-b border-slate-100 p-4 sm:p-5">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
          <Icon size={22} />
        </div>

        <div className="min-w-0">
          <h3 className="font-semibold text-slate-900">
            {title}
          </h3>

          <p className="mt-1 text-sm leading-relaxed text-slate-500">
            {description}
          </p>
        </div>
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        {children}
      </div>
    </section>
  )
}

function Insight({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-amber-100 bg-amber-50 p-4">
      <Lightbulb
        size={19}
        className="mt-0.5 shrink-0 text-amber-600"
      />

      <div className="text-sm leading-relaxed text-amber-900">
        {children}
      </div>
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
      <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
        {label}
      </p>

      <div className="text-sm font-medium leading-relaxed text-slate-800 sm:text-base">
        {children}
      </div>
    </div>
  )
}

function SelectField({
  label,
  value,
  options,
  onChange,
}: {
  label: string
  value: string
  options: string[]
  onChange: (value: string) => void
}) {
  return (
    <label className="block min-w-0 space-y-2">
      <span className="text-xs font-semibold text-slate-600">
        {label}
      </span>

      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm text-slate-700 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  )
}

function CopyButton({ value }: { value: string }) {
  const [copied, setCopied] = useState(false)

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(true)

      window.setTimeout(() => {
        setCopied(false)
      }, 1500)
    } catch {
      setCopied(false)
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-600 transition hover:bg-slate-50"
    >
      {copied ? (
        <CheckCircle2 size={14} className="text-emerald-600" />
      ) : (
        <Copy size={14} />
      )}

      {copied ? 'Tersalin' : 'Salin kalimat'}
    </button>
  )
}

// ======================================================
// 1. ACADEMIC SENTENCE BUILDER
// ======================================================

function SentenceBuilder() {
  const [subject, setSubject] = useState('Researchers')
  const [verb, setVerb] = useState('collected')
  const [object, setObject] = useState('dietary data')
  const [population, setPopulation] = useState(
    'from 200 older women',
  )

  const sentence = `${subject} ${verb} ${object} ${population}.`

  const parts = [
    {
      label: 'Subject',
      question: 'Siapa?',
      value: subject,
      style: 'border-blue-200 bg-blue-50 text-blue-700',
    },
    {
      label: 'Verb',
      question: 'Melakukan apa?',
      value: verb,
      style: 'border-emerald-200 bg-emerald-50 text-emerald-700',
    },
    {
      label: 'Object',
      question: 'Apa yang diteliti?',
      value: object,
      style: 'border-amber-200 bg-amber-50 text-amber-700',
    },
    {
      label: 'Population',
      question: 'Dari siapa?',
      value: population,
      style: 'border-violet-200 bg-violet-50 text-violet-700',
    },
  ]

  return (
    <VisualCard
      title="Academic Sentence Builder"
      description="Bangun kalimat ilmiah dari beberapa komponen sederhana."
      icon={Languages}
    >
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <SelectField
          label="Subject — Subjek"
          value={subject}
          onChange={setSubject}
          options={[
            'Researchers',
            'The investigators',
            'We',
          ]}
        />

        <SelectField
          label="Verb — Kata kerja"
          value={verb}
          onChange={setVerb}
          options={[
            'collected',
            'analyzed',
            'examined',
          ]}
        />

        <SelectField
          label="Object — Objek"
          value={object}
          onChange={setObject}
          options={[
            'dietary data',
            'physical activity data',
            'caregiving data',
            'health information',
          ]}
        />

        <SelectField
          label="Population — Populasi"
          value={population}
          onChange={setPopulation}
          options={[
            'from 200 older women',
            'from 150 participants',
            'from 100 caregivers',
          ]}
        />
      </div>

      <div className="grid grid-cols-2 gap-2 xl:grid-cols-4">
        {parts.map((part) => (
          <div
            key={part.label}
            className={`rounded-xl border p-3 ${part.style}`}
          >
            <p className="text-xs font-semibold">
              {part.label}
            </p>

            <p className="mt-1 text-[11px] opacity-70">
              {part.question}
            </p>

            <p className="mt-3 break-words text-sm font-semibold">
              {part.value}
            </p>
          </div>
        ))}
      </div>

      <ArrowDown
        size={20}
        className="mx-auto text-slate-400"
      />

      <SentenceBox label="Generated Academic Sentence">
        <span className="text-blue-700">{subject}</span>{' '}
        <span className="text-emerald-700">{verb}</span>{' '}
        <span className="text-amber-700">{object}</span>{' '}
        <span className="text-violet-700">{population}</span>.
      </SentenceBox>

      <CopyButton value={sentence} />

      <Insight>
        Kalimat seperti susunan LEGO. Setiap bagian memiliki
        fungsi. Susun bagian dasar terlebih dahulu, kemudian
        tambahkan informasi yang diperlukan.
      </Insight>
    </VisualCard>
  )
}

// ======================================================
// 2. ACADEMIC TENSE TIMELINE
// ======================================================

const tenseData = [
  {
    name: 'Simple Past',
    time: 'Masa lalu',
    formula: 'Subject + Verb 2',
    sentence: 'We collected dietary data.',
    translation: 'Kami telah mengumpulkan data asupan makanan.',
    usage: 'Metode dan hasil penelitian yang sudah dilakukan.',
    analogy: 'Seperti melihat foto kegiatan kemarin.',
    style: 'border-blue-200 bg-blue-50 text-blue-700',
  },
  {
    name: 'Simple Present',
    time: 'Sekarang',
    formula: 'Subject + Verb 1 (s/es jika diperlukan)',
    sentence: 'Table 1 shows the results.',
    translation: 'Tabel 1 menunjukkan hasil penelitian.',
    usage: 'Fakta umum, definisi, serta isi tabel dan grafik.',
    analogy: 'Seperti melihat sesuatu yang berlaku saat ini.',
    style: 'border-emerald-200 bg-emerald-50 text-emerald-700',
  },
  {
    name: 'Future',
    time: 'Masa depan',
    formula: 'Subject + will + Verb 1',
    sentence: 'We will collect dietary data.',
    translation: 'Kami akan mengumpulkan data asupan makanan.',
    usage: 'Rencana penelitian atau proposal.',
    analogy: 'Seperti menulis kegiatan di kalender besok.',
    style: 'border-violet-200 bg-violet-50 text-violet-700',
  },
  {
    name: 'Present Perfect',
    time: 'Masa lalu hingga sekarang',
    formula: 'Subject + have/has + Verb 3',
    sentence: 'Several studies have examined caregiving.',
    translation: 'Beberapa penelitian telah mengkaji aktivitas merawat.',
    usage: 'Penelitian sebelumnya yang masih relevan saat ini.',
    analogy: 'Seperti pengalaman masa lalu yang masih berguna sekarang.',
    style: 'border-amber-200 bg-amber-50 text-amber-700',
  },
]

function TenseTimeline() {
  const [active, setActive] = useState(0)
  const selected = tenseData[active]

  return (
    <VisualCard
      title="Academic Tense Timeline"
      description="Pilih waktu untuk memahami perubahan bentuk kalimat."
      icon={Clock3}
    >
      <div className="relative py-5">
        <div className="absolute left-[16.67%] right-[16.67%] top-[35px] h-0.5 bg-slate-200" />

        <div className="relative grid grid-cols-3">
          {tenseData.slice(0, 3).map((tense, index) => (
            <button
              type="button"
              key={tense.name}
              onClick={() => setActive(index)}
              className="flex flex-col items-center gap-2"
            >
              <div
                className={`flex h-8 w-8 items-center justify-center rounded-full border-2 transition ${
                  active === index
                    ? 'border-emerald-600 bg-emerald-600 text-white'
                    : 'border-slate-300 bg-white text-slate-400'
                }`}
              >
                <Clock3 size={15} />
              </div>

              <span className="text-xs font-semibold text-slate-700">
                {tense.name}
              </span>

              <span className="text-[11px] text-slate-500">
                {tense.time}
              </span>
            </button>
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={() => setActive(3)}
        className={`w-full rounded-xl border p-3 text-sm font-medium transition ${
          active === 3
            ? 'border-amber-300 bg-amber-50 text-amber-700'
            : 'border-slate-200 text-slate-600 hover:bg-slate-50'
        }`}
      >
        Present Perfect — Masa lalu yang masih relevan
      </button>

      <div className={`rounded-xl border p-4 ${selected.style}`}>
        <p className="text-sm font-bold">{selected.name}</p>

        <p className="mt-2 text-xs">
          {selected.formula}
        </p>

        <p className="mt-4 text-lg font-semibold">
          {selected.sentence}
        </p>

        <p className="mt-2 text-sm opacity-80">
          {selected.translation}
        </p>
      </div>

      <div className="rounded-xl bg-slate-50 p-4">
        <p className="text-xs font-semibold text-slate-500">
          KAPAN DIGUNAKAN?
        </p>

        <p className="mt-2 text-sm text-slate-700">
          {selected.usage}
        </p>
      </div>

      <Insight>{selected.analogy}</Insight>
    </VisualCard>
  )
}

// ======================================================
// 3. ACTIVE VS PASSIVE VOICE
// ======================================================

function VoiceComparison() {
  const [voice, setVoice] = useState<'active' | 'passive'>(
    'active',
  )

  const isActive = voice === 'active'

  return (
    <VisualCard
      title="Active vs Passive Voice"
      description="Pahami bagaimana fokus sebuah kalimat dapat berubah."
      icon={Camera}
    >
      <div className="grid grid-cols-2 gap-2 rounded-xl bg-slate-100 p-1">
        {(['active', 'passive'] as const).map((item) => (
          <button
            type="button"
            key={item}
            onClick={() => setVoice(item)}
            className={`rounded-lg px-3 py-2.5 text-sm font-medium transition ${
              voice === item
                ? 'bg-white text-emerald-700 shadow-sm'
                : 'text-slate-500'
            }`}
          >
            {item === 'active'
              ? 'Active Voice'
              : 'Passive Voice'}
          </button>
        ))}
      </div>

      <div className="flex items-center justify-center gap-2 py-5 sm:gap-4">
        <div
          className={`flex flex-1 flex-col items-center rounded-xl border-2 p-3 transition sm:p-5 ${
            isActive
              ? 'border-blue-400 bg-blue-50'
              : 'border-slate-200 bg-slate-50'
          }`}
        >
          <GraduationCap
            size={34}
            className={
              isActive ? 'text-blue-600' : 'text-slate-400'
            }
          />

          <p className="mt-3 text-center text-sm font-semibold">
            Researchers
          </p>

          <p className="mt-1 text-xs text-slate-500">
            Pelaku
          </p>
        </div>

        <ArrowRight className="shrink-0 text-slate-400" />

        <div
          className={`flex flex-1 flex-col items-center rounded-xl border-2 p-3 transition sm:p-5 ${
            !isActive
              ? 'border-emerald-400 bg-emerald-50'
              : 'border-slate-200 bg-slate-50'
          }`}
        >
          <FileText
            size={34}
            className={
              !isActive
                ? 'text-emerald-600'
                : 'text-slate-400'
            }
          />

          <p className="mt-3 text-center text-sm font-semibold">
            Dietary data
          </p>

          <p className="mt-1 text-xs text-slate-500">
            Objek
          </p>
        </div>
      </div>

      <SentenceBox label={isActive ? 'Active Voice' : 'Passive Voice'}>
        {isActive ? (
          <>
            <span className="text-blue-600">Researchers</span>
            {' collected dietary data.'}
          </>
        ) : (
          <>
            <span className="text-emerald-600">
              Dietary data
            </span>
            {' were collected by researchers.'}
          </>
        )}
      </SentenceBox>

      <div className="rounded-xl bg-slate-50 p-4 text-sm leading-relaxed text-slate-600">
        {isActive
          ? 'Peneliti mengumpulkan data asupan makanan. Fokus kalimat adalah siapa yang melakukan tindakan.'
          : 'Data asupan makanan dikumpulkan oleh peneliti. Fokus kalimat adalah data yang menerima tindakan.'}
      </div>

      <Insight>
        Bayangkan sebuah kamera. Active voice mengarahkan
        kamera kepada pelaku, sedangkan passive voice
        mengarahkan kamera kepada objek atau proses.
        Keduanya dapat digunakan dalam tulisan ilmiah.
      </Insight>
    </VisualCard>
  )
}

// ======================================================
// 4. ASSOCIATION VS CAUSATION
// ======================================================

function AssociationCausation() {
  const [showCause, setShowCause] = useState(false)

  return (
    <VisualCard
      title="Association vs Causation"
      description="Dua hal yang terjadi bersama belum tentu saling menyebabkan."
      icon={Umbrella}
    >
      <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
        <div className="flex min-h-[105px] flex-col items-center justify-center">
          {showCause ? (
            <div className="flex flex-col items-center">
              <div className="rounded-xl border border-blue-200 bg-blue-100 p-3 text-blue-700">
                <CloudRain size={34} />
              </div>

              <p className="mt-2 text-sm font-semibold">
                Hujan
              </p>

              <svg
                viewBox="0 0 240 65"
                className="h-16 w-60 max-w-full"
                aria-hidden="true"
              >
                <path
                  d="M120 0 V15 L40 55 M120 15 L200 55"
                  fill="none"
                  stroke="#64748b"
                  strokeWidth="2"
                />
                <path
                  d="M42 46 L40 55 L50 54 M190 54 L200 55 L198 46"
                  fill="none"
                  stroke="#64748b"
                  strokeWidth="2"
                />
              </svg>
            </div>
          ) : (
            <div className="pb-5 text-center">
              <p className="text-3xl font-bold text-slate-300">
                ?
              </p>

              <p className="mt-2 text-xs text-slate-500">
                Apa penyebab sebenarnya?
              </p>
            </div>
          )}
        </div>

        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2">
          <div className="flex flex-col items-center rounded-xl border border-violet-200 bg-violet-50 p-3">
            <Umbrella size={35} className="text-violet-600" />

            <p className="mt-2 text-center text-xs font-semibold text-violet-800">
              Banyak payung
            </p>
          </div>

          <div className="text-center">
            <span className="text-xl text-slate-400">↔</span>
            <p className="text-[10px] text-slate-500">
              Association
            </p>
          </div>

          <div className="flex flex-col items-center rounded-xl border border-blue-200 bg-blue-50 p-3">
            <Droplets size={35} className="text-blue-600" />

            <p className="mt-2 text-center text-xs font-semibold text-blue-800">
              Jalan basah
            </p>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => setShowCause(!showCause)}
        className="w-full rounded-xl bg-slate-900 px-4 py-3 text-sm font-medium text-white transition hover:bg-slate-700"
      >
        {showCause
          ? 'Sembunyikan faktor penyebab'
          : 'Temukan penyebab sebenarnya'}
      </button>

      {showCause && (
        <p className="rounded-xl bg-blue-50 p-4 text-sm leading-relaxed text-blue-800">
          Hujan menyebabkan jalan basah sekaligus mendorong
          orang menggunakan payung. Payung dan jalan basah
          berhubungan, tetapi payung bukan penyebab jalan
          menjadi basah.
        </p>
      )}

      <div className="space-y-3">
        <div className="rounded-xl border border-rose-200 bg-rose-50 p-4">
          <div className="flex items-center gap-2 text-sm font-semibold text-rose-700">
            <XCircle size={16} />
            Klaim terlalu kuat
          </div>

          <p className="mt-2 text-sm text-rose-800">
            Caregiving time causes poor dietary habits.
          </p>
        </div>

        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
          <div className="flex items-center gap-2 text-sm font-semibold text-emerald-700">
            <CheckCircle2 size={16} />
            Klaim asosiasi
          </div>

          <p className="mt-2 text-sm text-emerald-800">
            Longer caregiving time was associated with
            poorer dietary habits.
          </p>
        </div>
      </div>

      <Insight>
        Untuk penelitian cross-sectional, gunakan bahasa
        asosiasi apabila bukti belum mendukung kesimpulan
        sebab-akibat.
      </Insight>
    </VisualCard>
  )
}

// ======================================================
// 5. STATISTICAL WRITING LAB
// ======================================================

function StatisticalWritingLab() {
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
      ? `Participants in Group B had the same mean dietary diversity score as those in Group A (${meanB.toFixed(1)} points).`
      : `Participants in Group B had a ${direction} mean dietary diversity score than those in Group A (${meanB.toFixed(1)} vs. ${meanA.toFixed(1)}).`

  const interpretation =
    difference === 0
      ? 'Kedua kelompok memiliki rata-rata yang sama.'
      : `Kelompok B memiliki rata-rata ${Math.abs(difference).toFixed(1)} poin lebih ${difference < 0 ? 'rendah' : 'tinggi'} dibandingkan kelompok A.`

  return (
    <VisualCard
      title="Statistical Writing Lab"
      description="Ubah data statistik menjadi kalimat bahasa Inggris akademik."
      icon={ChartColumn}
    >
      <div className="space-y-4">
        {[
          {
            label: 'Group A',
            description: 'Caregiving < 2 jam/hari',
            value: meanA,
            setter: setMeanA,
            color: 'accent-emerald-600',
          },
          {
            label: 'Group B',
            description: 'Caregiving ≥ 2 jam/hari',
            value: meanB,
            setter: setMeanB,
            color: 'accent-blue-600',
          },
        ].map((group) => (
          <div
            key={group.label}
            className="rounded-xl border border-slate-200 p-4"
          >
            <div className="flex items-center justify-between gap-2">
              <div>
                <p className="text-sm font-semibold">
                  {group.label}
                </p>

                <p className="text-xs text-slate-500">
                  {group.description}
                </p>
              </div>

              <p className="text-2xl font-bold tabular-nums text-slate-800">
                {group.value.toFixed(1)}
              </p>
            </div>

            <input
              type="range"
              min={0}
              max={10}
              step={0.1}
              value={group.value}
              aria-label={`Mean score ${group.label}`}
              onChange={(event) =>
                group.setter(Number(event.target.value))
              }
              className={`mt-4 w-full ${group.color}`}
            />
          </div>
        ))}
      </div>

      {/* SVG chart — tidak membutuhkan library chart */}

      <div className="rounded-xl border border-slate-200 p-3">
        <p className="mb-2 text-center text-xs font-semibold text-slate-500">
          Mean Dietary Diversity Score
        </p>

        <svg
          viewBox="0 0 320 230"
          className="w-full"
          role="img"
          aria-label={`Group A ${meanA}, Group B ${meanB}`}
        >
          {[0, 2, 4, 6, 8, 10].map((tick) => {
            const y = 190 - tick * 16

            return (
              <g key={tick}>
                <line
                  x1="35"
                  y1={y}
                  x2="305"
                  y2={y}
                  stroke="#e2e8f0"
                  strokeDasharray="4 4"
                />

                <text
                  x="25"
                  y={y + 4}
                  fontSize="11"
                  textAnchor="end"
                  fill="#64748b"
                >
                  {tick}
                </text>
              </g>
            )
          })}

          <rect
            x="70"
            y={190 - meanA * 16}
            width="70"
            height={meanA * 16}
            rx="5"
            fill="#0d9488"
            style={{ transition: 'all 200ms ease' }}
          />

          <rect
            x="205"
            y={190 - meanB * 16}
            width="70"
            height={meanB * 16}
            rx="5"
            fill="#3b82f6"
            style={{ transition: 'all 200ms ease' }}
          />

          <text
            x="105"
            y={180 - meanA * 16}
            fontSize="14"
            fontWeight="bold"
            textAnchor="middle"
            fill="#0f766e"
          >
            {meanA.toFixed(1)}
          </text>

          <text
            x="240"
            y={180 - meanB * 16}
            fontSize="14"
            fontWeight="bold"
            textAnchor="middle"
            fill="#2563eb"
          >
            {meanB.toFixed(1)}
          </text>

          <text
            x="105"
            y="212"
            fontSize="12"
            textAnchor="middle"
            fill="#475569"
          >
            Group A
          </text>

          <text
            x="240"
            y="212"
            fontSize="12"
            textAnchor="middle"
            fill="#475569"
          >
            Group B
          </text>
        </svg>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-xl border border-slate-200 p-4">
          <p className="text-xs text-slate-500">
            Mean Difference (B − A)
          </p>

          <p className="mt-2 text-3xl font-bold tabular-nums text-slate-800">
            {difference > 0 ? '+' : ''}
            {difference.toFixed(1)}
          </p>

          <p className="mt-1 text-xs text-slate-500">
            Poin
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 p-4">
          <p className="text-xs text-slate-500">
            Direction
          </p>

          <p className="mt-2 text-2xl font-bold capitalize text-slate-800">
            {direction}
          </p>

          <p className="mt-1 text-xs text-slate-500">
            Group B vs Group A
          </p>
        </div>
      </div>

      <SentenceBox label="Generated Academic Sentence">
        {sentence}
      </SentenceBox>

      <p className="text-sm leading-relaxed text-slate-600">
        {interpretation}
      </p>

      <CopyButton value={sentence} />

      <Insight>
        Grafik menunjukkan perbedaan rata-rata yang teramati.
        Kita belum dapat mengatakan bahwa perbedaannya
        signifikan secara statistik tanpa analisis inferensial.
        Seluruh angka merupakan data simulasi.
      </Insight>
    </VisualCard>
  )
}

// ======================================================
// 6. ACADEMIC PARAGRAPH BUILDER
// ======================================================

const paragraphParts = [
  {
    name: 'Topic Sentence',
    description: 'Apa gagasan utama paragraf?',
    sentence:
      'Caregiving may influence the daily routines of older women.',
    translation:
      'Aktivitas merawat mungkin memengaruhi rutinitas sehari-hari perempuan lanjut usia.',
    style: 'border-blue-200 bg-blue-50 text-blue-800',
  },
  {
    name: 'Supporting Idea',
    description: 'Apa informasi yang mendukung gagasan?',
    sentence:
      'Longer caregiving hours may limit the time available for meal preparation.',
    translation:
      'Waktu merawat yang lebih lama mungkin membatasi waktu untuk menyiapkan makanan.',
    style: 'border-emerald-200 bg-emerald-50 text-emerald-800',
  },
  {
    name: 'Explanation',
    description: 'Bagaimana informasi tersebut dapat dijelaskan?',
    sentence:
      'These time constraints could contribute to differences in dietary habits.',
    translation:
      'Keterbatasan waktu tersebut dapat berkontribusi terhadap perbedaan kebiasaan makan.',
    style: 'border-amber-200 bg-amber-50 text-amber-800',
  },
  {
    name: 'Conclusion or Link',
    description: 'Apa kaitannya dengan tujuan penelitian?',
    sentence:
      'Therefore, examining this association may help identify the nutritional needs of older caregivers.',
    translation:
      'Oleh karena itu, mengkaji hubungan tersebut dapat membantu mengidentifikasi kebutuhan gizi pengasuh lanjut usia.',
    style: 'border-violet-200 bg-violet-50 text-violet-800',
  },
]

function ParagraphBuilder() {
  const [visibleCount, setVisibleCount] = useState(1)

  const paragraph = paragraphParts
    .slice(0, visibleCount)
    .map((part) => part.sentence)
    .join(' ')

  return (
    <VisualCard
      title="Academic Paragraph Builder"
      description="Bangun satu paragraf ilmiah secara bertahap."
      icon={Layers3}
    >
      <div className="flex gap-1.5">
        {paragraphParts.map((part, index) => (
          <div
            key={part.name}
            className={`h-2 flex-1 rounded-full transition ${
              index < visibleCount
                ? 'bg-emerald-500'
                : 'bg-slate-100'
            }`}
          />
        ))}
      </div>

      <p className="text-xs text-slate-500">
        Tahap {visibleCount} dari {paragraphParts.length}
      </p>

      <div className="space-y-3">
        {paragraphParts
          .slice(0, visibleCount)
          .map((part, index) => (
            <div key={part.name}>
              <div className={`rounded-xl border p-4 ${part.style}`}>
                <div className="flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/70 text-xs font-bold">
                    {index + 1}
                  </span>

                  <p className="text-sm font-semibold">
                    {part.name}
                  </p>
                </div>

                <p className="mt-2 text-xs opacity-75">
                  {part.description}
                </p>

                <p className="mt-3 text-sm font-medium leading-relaxed">
                  {part.sentence}
                </p>

                <p className="mt-2 text-xs leading-relaxed opacity-80">
                  {part.translation}
                </p>
              </div>

              {index < visibleCount - 1 && (
                <ArrowDown
                  size={18}
                  className="mx-auto mt-3 text-slate-400"
                />
              )}
            </div>
          ))}
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setVisibleCount(1)}
          className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-600"
        >
          <RotateCcw size={14} />
          Ulangi
        </button>

        <button
          type="button"
          disabled={visibleCount === paragraphParts.length}
          onClick={() => setVisibleCount((count) => count + 1)}
          className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white disabled:cursor-not-allowed disabled:opacity-40"
        >
          {visibleCount === paragraphParts.length
            ? 'Paragraf selesai'
            : 'Tambahkan kalimat'}

          <ArrowRight size={16} />
        </button>
      </div>

      <SentenceBox label="Academic Paragraph">
        <p className="font-serif leading-loose">
          {paragraph}
        </p>
      </SentenceBox>

      <CopyButton value={paragraph} />

      <Insight>
        Paragraf seperti sebuah jembatan. Gagasan utama
        adalah titik awal, informasi pendukung adalah
        penyangga, dan kesimpulan mengantarkan pembaca
        menuju gagasan berikutnya. Dalam tesis, dukung
        pernyataan ilmiah dengan referensi yang sesuai.
      </Insight>
    </VisualCard>
  )
}

// ======================================================
// 7. RESEARCH PAPER STRUCTURE
// ======================================================

const paperSections = [
  {
    name: 'Introduction',
    question: 'Mengapa penelitian dilakukan?',
    analogy: 'Menentukan tujuan perjalanan.',
    icon: Target,
    style: 'bg-blue-50 text-blue-700',
    example:
      'This study aimed to examine the association between caregiving time and dietary habits.',
    translation:
      'Penelitian ini bertujuan mengkaji hubungan antara waktu merawat dan kebiasaan makan.',
    content: 'Background, research gap, dan tujuan penelitian.',
  },
  {
    name: 'Methods',
    question: 'Bagaimana penelitian dilakukan?',
    analogy: 'Menjelaskan resep dan cara memasak.',
    icon: FlaskConical,
    style: 'bg-teal-50 text-teal-700',
    example:
      'Dietary data were collected using a food frequency questionnaire.',
    translation:
      'Data asupan makanan dikumpulkan menggunakan kuesioner frekuensi makanan.',
    content: 'Desain, peserta, pengukuran, dan analisis statistik.',
  },
  {
    name: 'Results',
    question: 'Apa yang ditemukan?',
    analogy: 'Menunjukkan bukti yang ditemukan detektif.',
    icon: ChartColumn,
    style: 'bg-amber-50 text-amber-700',
    example:
      'Longer caregiving time was associated with lower dietary diversity scores.',
    translation:
      'Waktu merawat yang lebih lama berhubungan dengan skor keragaman makanan yang lebih rendah.',
    content: 'Tabel, grafik, estimasi, dan hasil analisis.',
  },
  {
    name: 'Discussion',
    question: 'Apa arti hasil penelitian?',
    analogy: 'Menjelaskan kemungkinan makna sebuah bukti.',
    icon: MessageSquare,
    style: 'bg-violet-50 text-violet-700',
    example:
      'One possible explanation is that caregiving may limit time for meal preparation.',
    translation:
      'Salah satu kemungkinan penjelasannya adalah aktivitas merawat mungkin membatasi waktu menyiapkan makanan.',
    content: 'Interpretasi, literatur sebelumnya, dan keterbatasan.',
  },
  {
    name: 'Conclusion',
    question: 'Apa jawaban utama penelitian?',
    analogy: 'Merangkum hasil setelah perjalanan selesai.',
    icon: CheckCircle2,
    style: 'bg-emerald-50 text-emerald-700',
    example:
      'Further longitudinal research is needed to clarify the temporal relationship.',
    translation:
      'Penelitian longitudinal lebih lanjut diperlukan untuk memperjelas urutan waktu hubungan tersebut.',
    content: 'Ringkasan temuan, implikasi, dan penelitian lanjutan.',
  },
]

function ResearchPaperStructure() {
  const [active, setActive] = useState(0)
  const selected = paperSections[active]

  return (
    <VisualCard
      title="Research Paper Structure"
      description="Pahami fungsi bahasa Inggris pada setiap bagian tesis."
      icon={BookOpen}
    >
      <div className="space-y-2">
        {paperSections.map((section, index) => {
          const Icon = section.icon

          return (
            <div key={section.name}>
              <button
                type="button"
                onClick={() => setActive(index)}
                className={`flex w-full items-center gap-3 rounded-xl border p-3 text-left transition ${
                  active === index
                    ? 'border-emerald-400 bg-emerald-50/40'
                    : 'border-slate-200 hover:bg-slate-50'
                }`}
              >
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${section.style}`}
                >
                  <Icon size={20} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-slate-800">
                    {section.name}
                  </p>

                  <p className="mt-1 text-xs text-slate-500">
                    {section.question}
                  </p>
                </div>

                <ArrowRight
                  size={16}
                  className={
                    active === index
                      ? 'text-emerald-600'
                      : 'text-slate-300'
                  }
                />
              </button>

              {index < paperSections.length - 1 && (
                <ArrowDown
                  size={14}
                  className="ml-6 mt-2 text-slate-300"
                />
              )}
            </div>
          )
        })}
      </div>

      <div className={`rounded-xl p-4 ${selected.style}`}>
        <p className="text-sm font-bold">
          {selected.name}
        </p>

        <p className="mt-2 text-sm">
          {selected.content}
        </p>
      </div>

      <SentenceBox label="Academic Writing Example">
        {selected.example}
      </SentenceBox>

      <p className="text-sm leading-relaxed text-slate-600">
        {selected.translation}
      </p>

      <Insight>{selected.analogy}</Insight>
    </VisualCard>
  )
}

// ======================================================
// 8. SCIENTIFIC CLAIM CHECKER
// ======================================================

const claimQuestions = [
  {
    context:
      'Penelitian cross-sectional menemukan hubungan antara waktu merawat dan keragaman makanan.',
    sentence:
      'Longer caregiving time causes lower dietary diversity.',
    correct: false,
    explanation:
      'Causes menyatakan hubungan sebab-akibat. Desain penelitian ini belum cukup untuk memastikan hubungan kausal.',
    revision:
      'Longer caregiving time was associated with lower dietary diversity.',
  },
  {
    context:
      'Peneliti sudah mengumpulkan data menggunakan kuesioner.',
    sentence:
      'Dietary data were collected using questionnaires.',
    correct: true,
    explanation:
      'Past tense dan passive voice digunakan dengan tepat untuk menjelaskan metode yang telah dilakukan.',
    revision: '',
  },
  {
    context:
      'Hasil analisis memiliki p-value 0.08 dengan ambang signifikansi 0.05.',
    sentence:
      'There was no association because p = 0.08.',
    correct: false,
    explanation:
      'Hasil yang tidak signifikan bukan bukti pasti bahwa hubungan tidak ada.',
    revision:
      'The analysis did not provide sufficient statistical evidence of an association.',
  },
  {
    context:
      'Peneliti sedang menulis proposal untuk pengumpulan data tahun depan.',
    sentence:
      'We will collect dietary data using a questionnaire.',
    correct: true,
    explanation:
      'Future tense digunakan dengan tepat untuk kegiatan yang masih direncanakan.',
    revision: '',
  },
  {
    context:
      'Peneliti ingin menjelaskan isi tabel yang sedang dibaca.',
    sentence:
      'Table 1 shows the characteristics of the participants.',
    correct: true,
    explanation:
      'Simple present sesuai untuk menjelaskan informasi yang ditampilkan pada tabel.',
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
  const isCorrect = answers[index] === question.correct

  const totalAnswered = Object.keys(answers).length

  const score = claimQuestions.filter(
    (item, questionIndex) =>
      answers[questionIndex] === item.correct,
  ).length

  const finished = totalAnswered === claimQuestions.length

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
      title="Scientific Claim Checker"
      description="Uji kemampuanmu mengenali kalimat ilmiah yang tepat."
      icon={PencilLine}
    >
      <div className="flex items-center justify-between">
        <p className="text-xs font-semibold text-slate-500">
          Question {index + 1} / {claimQuestions.length}
        </p>

        <p className="text-xs font-semibold text-emerald-600">
          Score: {score}
        </p>
      </div>

      <div className="flex gap-1.5">
        {claimQuestions.map((item, itemIndex) => (
          <div
            key={itemIndex}
            className={`h-2 flex-1 rounded-full ${
              answers[itemIndex] === undefined
                ? itemIndex === index
                  ? 'bg-slate-400'
                  : 'bg-slate-100'
                : answers[itemIndex] === item.correct
                  ? 'bg-emerald-500'
                  : 'bg-rose-400'
            }`}
          />
        ))}
      </div>

      <div className="rounded-xl bg-slate-50 p-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
          Research Context
        </p>

        <p className="mt-2 text-sm leading-relaxed text-slate-700">
          {question.context}
        </p>
      </div>

      <SentenceBox label="Evaluate this sentence">
        {question.sentence}
      </SentenceBox>

      <p className="text-sm font-semibold text-slate-700">
        Apakah kalimat tersebut sudah tepat?
      </p>

      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          disabled={answered}
          onClick={() => answer(true)}
          className={`flex items-center justify-center gap-2 rounded-xl border p-3 text-sm font-semibold transition ${
            answers[index] === true
              ? 'border-emerald-500 bg-emerald-100 text-emerald-800'
              : 'border-emerald-200 bg-emerald-50 text-emerald-700'
          } disabled:cursor-default`}
        >
          <CheckCircle2 size={17} />
          Tepat
        </button>

        <button
          type="button"
          disabled={answered}
          onClick={() => answer(false)}
          className={`flex items-center justify-center gap-2 rounded-xl border p-3 text-sm font-semibold transition ${
            answers[index] === false
              ? 'border-rose-500 bg-rose-100 text-rose-800'
              : 'border-rose-200 bg-rose-50 text-rose-700'
          } disabled:cursor-default`}
        >
          <XCircle size={17} />
          Kurang tepat
        </button>
      </div>

      {answered && (
        <div
          className={`rounded-xl border p-4 ${
            isCorrect
              ? 'border-emerald-200 bg-emerald-50'
              : 'border-rose-200 bg-rose-50'
          }`}
        >
          <p
            className={`font-semibold ${
              isCorrect ? 'text-emerald-700' : 'text-rose-700'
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
            <div className="mt-3 rounded-lg bg-white/80 p-3">
              <p className="text-xs font-semibold text-slate-500">
                Perbaikan kalimat
              </p>

              <p className="mt-2 text-sm font-medium text-slate-800">
                {question.revision}
              </p>
            </div>
          )}
        </div>
      )}

      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => setIndex((value) => value - 1)}
          disabled={index === 0}
          className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-600 disabled:opacity-30"
        >
          Sebelumnya
        </button>

        {index < claimQuestions.length - 1 ? (
          <button
            type="button"
            disabled={!answered}
            onClick={() => setIndex((value) => value + 1)}
            className="flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-sm text-white disabled:opacity-30"
          >
            Selanjutnya
            <ArrowRight size={15} />
          </button>
        ) : (
          <button
            type="button"
            onClick={reset}
            className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-600"
          >
            <RotateCcw size={15} />
            Ulangi
          </button>
        )}
      </div>

      {finished && (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 text-center">
          <GraduationCap
            size={36}
            className="mx-auto text-emerald-600"
          />

          <p className="mt-3 text-sm font-semibold text-slate-600">
            Final Score
          </p>

          <p className="mt-2 text-4xl font-bold text-slate-900">
            {Math.round(
              (score / claimQuestions.length) * 100,
            )}
            %
          </p>

          <p className="mt-2 text-sm text-slate-500">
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

export default function AcademicEnglishVisuals() {
  return (
    <section className="mt-10 space-y-6">
      {/* Header */}

      <div className="overflow-hidden rounded-2xl border border-emerald-100 bg-gradient-to-br from-emerald-50 via-white to-teal-50 p-5 sm:p-7">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-600 text-white shadow-sm">
            <BookOpen size={25} />
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-emerald-600">
              Interactive Learning
            </p>

            <h2 className="mt-2 text-xl font-bold text-slate-900 sm:text-2xl">
              Academic English Visual Lab
            </h2>

            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
              Pelajari bahasa Inggris akademik melalui
              visualisasi, simulasi, dan latihan penulisan
              ilmiah dalam bidang epidemiologi dan gizi.
            </p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-3 gap-2 sm:gap-3">
          {[
            {
              icon: BookOpen,
              title: 'Learn',
              description: 'Pahami konsep',
            },
            {
              icon: PencilLine,
              title: 'Practice',
              description: 'Latihan langsung',
            },
            {
              icon: FlaskConical,
              title: 'Apply',
              description: 'Terapkan ke riset',
            },
          ].map((item) => {
            const Icon = item.icon

            return (
              <div
                key={item.title}
                className="rounded-xl border border-emerald-100 bg-white/80 p-3"
              >
                <Icon
                  size={20}
                  className="text-emerald-600"
                />

                <p className="mt-2 text-sm font-semibold text-slate-800">
                  {item.title}
                </p>

                <p className="mt-1 text-[11px] text-slate-500">
                  {item.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>

      {/* Fundamental Concepts */}

      <div className="space-y-1">
        <h2 className="text-lg font-bold text-slate-900">
          01. Fundamental Concepts
        </h2>

        <p className="text-sm text-slate-500">
          Memahami fondasi bahasa Inggris akademik.
        </p>
      </div>

      <div className="grid items-start gap-5 lg:grid-cols-2">
        <SentenceBuilder />
        <TenseTimeline />
        <VoiceComparison />
        <AssociationCausation />
      </div>

      {/* Research Application */}

      <div className="space-y-1 pt-3">
        <h2 className="text-lg font-bold text-slate-900">
          02. Research Application
        </h2>

        <p className="text-sm text-slate-500">
          Mengubah konsep dan data menjadi tulisan ilmiah.
        </p>
      </div>

      <div className="grid items-start gap-5 lg:grid-cols-2">
        <StatisticalWritingLab />
        <ParagraphBuilder />
        <ResearchPaperStructure />
        <ScientificClaimChecker />
      </div>

      {/* Summary */}

      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
        <div className="flex items-center gap-2">
          <GraduationCap
            size={23}
            className="text-emerald-600"
          />

          <h3 className="font-bold text-slate-800">
            Apa yang sudah kamu pelajari?
          </h3>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {[
            'Menyusun kalimat akademik yang jelas.',
            'Memilih tense sesuai konteks penelitian.',
            'Membedakan active dan passive voice.',
            'Membedakan association dan causation.',
            'Mengubah data menjadi kalimat ilmiah.',
            'Membangun paragraf akademik.',
            'Memahami struktur penulisan tesis.',
            'Menghindari klaim ilmiah berlebihan.',
          ].map((item) => (
            <div
              key={item}
              className="flex items-start gap-2 text-sm text-slate-600"
            >
              <CheckCircle2
                size={17}
                className="mt-0.5 shrink-0 text-emerald-600"
              />

              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}