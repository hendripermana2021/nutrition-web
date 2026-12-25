import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react'
import {
  Activity,
  ArrowRight,
  BarChart3,
  Bell,
  BookOpen,
  Check,
  ChevronDown,
  ChevronRight,
  Code2,
  FileText,
  FlaskConical,
  Focus,
  FolderKanban,
  Heart,
  Home,
  Library,
  Leaf,
  Menu,
  Minimize2,
  Microscope,
  Search,
  Sparkles,
  X,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { FlowerGarden } from '@/components/FlowerGarden'
import { PomodoroTimer } from '@/components/PomodoroTimer'
import { StudyNotes } from '@/components/StudyNotes'
import IntroductionToHumanNutrition from './page/IntroductionToHumanNutrition'
import IntroductionToMacronutrients from './page/MacronutrientsPage'
import NutritionTopicLesson from './page/NutritionTopicLesson'
import { TopicOverviewLayout } from './page/TopicOverviewLayout'
import type { LearningSearchResult, SearchModule, SearchSegment } from './page/lessonSearchIndex'

const EpidemiologyTopicLesson = lazy(() => import('./page/EpidemiologyTopicLesson'))
const ResearchMethodologyTopicLesson = lazy(() => import('./page/ResearchMethodologyTopicLesson'))
const BiostatisticsTopicLesson = lazy(() => import('./page/BiostatisticsTopicLesson'))
const SasTopicLesson = lazy(() => import('./page/SasTopicLesson'))
const AnalysisLabTopicLesson = lazy(() => import('./page/AnalysisLabTopicLesson'))
const ScientificResearchTopicLesson = lazy(() => import('./page/ScientificResearchTopicLesson'))
const ThesisTopicLesson = lazy(() => import('./page/ThesisTopicLesson'))
const JournalLibraryPage = lazy(() => import('./page/JournalLibraryPage'))

const formattedDate = new Intl.DateTimeFormat('id-ID', {
  day: 'numeric',
  month: 'long',
  weekday: 'long',
  year: 'numeric',
}).format(new Date()).toLocaleUpperCase('id-ID')

type LearningModule = {
  id: string
  title: string
  subtitle: string
  description: string
  icon: LucideIcon
  tone: string
  topics: string[]
  completed: number
}

const modules: LearningModule[] = [
  {
    id: 'nutrition',
    title: 'Nutrition Science',
    subtitle: 'Core Learning Module 01',
    description: 'Explore human nutrition, dietary habits, and nutritional status across the lifespan.',
    icon: Leaf,
    tone: 'sage',
    completed: 4,
    topics: [
      'Introduction to Human Nutrition',
      'Macronutrients',
      'Micronutrients',
      'Energy Balance',
      'Dietary Assessment',
      'Dietary Habits',
      'Nutritional Status',
      'Malnutrition',
      'Nutrition and Aging',
    ],
  },
  {
    id: 'epidemiology',
    title: 'Epidemiologi',
    subtitle: 'Modul Inti 02',
    description: 'Pelajari pola masalah kesehatan, faktor yang memengaruhinya, dan cara menelitinya pada populasi.',
    icon: Activity,
    tone: 'peach',
    completed: 3,
    topics: [
      'Pengantar Epidemiologi',
      'Epidemiologi Deskriptif',
      'Epidemiologi Analitik',
      'Prevalensi dan Insidensi',
      'Studi Potong Lintang',
      'Studi Kohort',
      'Studi Kasus-Kontrol',
      'Bias Seleksi',
      'Bias Informasi',
      'Perancu',
      'Modifikasi Efek',
      'Inferensi Kausal',
      'Ukuran Frekuensi Penyakit',
      'Desain Penelitian',
      'Bias dan Perancu',
    ],
  },
  {
    id: 'research-methodology',
    title: 'Metodologi Penelitian',
    subtitle: 'Modul Inti 03',
    description: 'Rancang penelitian yang kuat, dari pertanyaan yang jelas hingga pengumpulan data yang etis.',
    icon: FlaskConical,
    tone: 'lavender',
    completed: 3,
    topics: [
      'Proses Penelitian Ilmiah',
      'Pertanyaan Penelitian',
      'PICO / PECO',
      'Pengembangan Hipotesis',
      'Populasi Penelitian',
      'Metode Sampling',
      'Perhitungan Ukuran Sampel',
      'Variabel Independen',
      'Variabel Dependen',
      'Kovariat',
      'Perancangan Kuesioner',
      'Etika Penelitian',
    ],
  },
  {
    id: 'biostatistics',
    title: 'Biostatistik',
    subtitle: 'Modul Inti 04',
    description: 'Pahami konsep, uji, dan model statistik yang digunakan dalam penelitian kesehatan.',
    icon: BarChart3,
    tone: 'blue',
    completed: 4,
    topics: [
      'Statistik Deskriptif',
      'Rata-rata, Median, dan Modus',
      'Simpangan Baku',
      'Probabilitas',
      'Distribusi Normal',
      'Distribusi Sampling',
      'Standard Error (Kesalahan Baku)',
      'Interval Kepercayaan',
      'Uji Hipotesis',
      'Nilai-p',
      'Uji-t',
      'ANOVA',
      'Uji Chi-kuadrat',
      'Korelasi',
      'Regresi Linear',
      'Regresi Logistik',
      'Analisis Multivariabel',
      'Membandingkan Dua Kelompok',
      'Asosiasi Antarvariabel Kategorik',
      'Korelasi dan Regresi Linear'
    ],
  },
  {
    id: 'sas',
    title: 'Pemrograman SAS',
    subtitle: 'Modul Inti 05',
    description: 'Pelajari alur SAS untuk mengimpor, menyiapkan, mengubah, dan menganalisis data.',
    icon: Code2,
    tone: 'yellow',
    completed: 5,
    topics: [
      'Pengenalan SAS',
      'Lingkungan SAS Studio',
      'Struktur Dataset SAS',
      'DATA Step',
      'Mengimpor Data (PROC IMPORT)',
      'Memeriksa Struktur (PROC CONTENTS)',
      'Menampilkan Data (PROC PRINT)',
      'Mengurutkan Data (PROC SORT)',
      'Frekuensi dan Tabel Silang (PROC FREQ)',
      'Ringkasan Statistik (PROC MEANS)',
      'Ringkasan Data (PROC SUMMARY)',
      'Uji-t (PROC TTEST)',
      'ANOVA / GLM (PROC GLM)',
      'Regresi Linear (PROC REG)',
      'Regresi Logistik (PROC LOGISTIC)',
      'Pembersihan Data',
      'Data Hilang',
      'Transformasi Variabel',
    ],
  },
  {
    id: 'analysis-lab',
    title: 'Laboratorium Analisis Statistik',
    subtitle: 'Modul Inti 06',
    description: 'Latih alur analisis lengkap, dari mengeksplorasi dataset hingga menyampaikan hasil.',
    icon: Microscope,
    tone: 'mint',
    completed: 2,
    topics: [
      'Eksplorasi Dataset',
      'Pembersihan Data',
      'Analisis Data Hilang',
      'Analisis Deskriptif',
      'Analisis Bivariat',
      'Analisis Multivariabel',
      'Diagnostik Regresi',
      'Interpretasi Statistik',
      'Tabel dan Visualisasi',
    ],
  },
  {
    id: 'scientific-research',
    title: 'Penelitian Ilmiah',
    subtitle: 'Modul Inti 07',
    description: 'Kembangkan keterampilan menelusuri literatur, menelaah bukti, dan menulis ilmiah.',
    icon: FileText,
    tone: 'rose',
    completed: 2,
    topics: [
      'Pencarian Literatur Ilmiah',
      'Penelusuran PubMed',
      'Tinjauan Pustaka',
      'Kesenjangan Penelitian',
      'Telaah Kritis',
      'Struktur Artikel Ilmiah',
      'Menulis Abstrak',
      'Menulis Hasil',
      'Menulis Diskusi',
      'Bahasa Inggris Akademik',
    ],
  },
  {
    id: 'thesis',
    title: 'Studio Riset Tesis',
    subtitle: 'Modul Inti 08',
    description: 'Ruang belajar untuk merancang dan mengembangkan proyek tesis utama.',
    icon: FolderKanban,
    tone: 'gold',
    completed: 1,
    topics: [
      'Pertanyaan Penelitian',
      'Tinjauan Pustaka',
      'Kerangka Penelitian',
      'Desain Studi',
      'Definisi Variabel',
      'Persiapan Dataset',
      'Rencana Analisis Statistik',
      'Implementasi SAS',
      'Interpretasi Hasil',
      'Penulisan Tesis',
    ],
  },
]

const journalLibraryModule: LearningModule = {
  id: 'journal-library',
  title: 'Perpustakaan Jurnal',
  subtitle: 'KOLEKSI PRIBADI',
  description: 'Simpan dan baca jurnal PDF atau gambar langsung di ruang belajar.',
  icon: Library,
  tone: 'mint',
  topics: ['Koleksi Jurnal'],
  completed: 0,
}

const moduleToneClasses: Record<string, string> = {
  sage: 'bg-emerald-100 text-emerald-800',
  peach: 'bg-orange-100 text-orange-800',
  lavender: 'bg-violet-100 text-violet-800',
  blue: 'bg-sky-100 text-sky-800',
  yellow: 'bg-amber-100 text-amber-800',
  mint: 'bg-teal-100 text-teal-800',
  rose: 'bg-rose-100 text-rose-800',
  gold: 'bg-yellow-100 text-yellow-800',
}

function collectVisibleSearchSegments(
  root: HTMLElement,
  moduleId: string,
  topic: string,
): SearchSegment[] {
  const articleTitle = root.querySelector<HTMLElement>('article h2')
  const displayTitle = articleTitle?.textContent?.replace(/\s+/g, ' ').trim() || topic
  const segments: SearchSegment[] = []
  const seen = new Set<string>()

  root.querySelectorAll<HTMLElement>('h2, h3, h4, p, li, td, th, figcaption, blockquote').forEach((element) => {
    if (element.closest('[hidden], [aria-hidden="true"]')) return
    const text = element.textContent?.replace(/\s+/g, ' ').trim()
    if (!text || text.length < 2 || text.length > 6000) return

    const section = element.closest('section')
    const sectionHeading = element.matches('h2, h3, h4')
      ? text
      : section?.querySelector<HTMLElement>('h2, h3, h4')?.textContent?.replace(/\s+/g, ' ').trim()
    const key = `${sectionHeading ?? ''}::${text}`
    if (seen.has(key)) return
    seen.add(key)

    segments.push({
      moduleId,
      topic,
      displayTitle,
      sectionTitle: sectionHeading,
      text,
      kind: element === articleTitle ? 'title' : 'content',
    })
  })

  return segments
}

function mergeSearchSegments(existing: SearchSegment[], additions: SearchSegment[]) {
  const merged = new Map(
    existing.map((segment) => [
      `${segment.moduleId}::${segment.topic}::${segment.sectionTitle ?? ''}::${segment.text}`,
      segment,
    ]),
  )

  additions.forEach((segment) => {
    merged.set(
      `${segment.moduleId}::${segment.topic}::${segment.sectionTitle ?? ''}::${segment.text}`,
      segment,
    )
  })
  return [...merged.values()]
}

function findSearchJumpTarget(root: HTMLElement, targetText: string, query: string) {
  const normalize = (text: string) => text.replace(/\s+/g, ' ').trim().toLocaleLowerCase('id-ID')
  const targets = [targetText, query]
    .map(normalize)
    .filter((text, index, list) => text.length > 1 && list.indexOf(text) === index)
  const candidates = [...root.querySelectorAll<HTMLElement>(
    'h2, h3, h4, p, li, td, th, figcaption, blockquote, section, article',
  )]

  for (const target of targets) {
    const matching = candidates
      .map((element) => ({ element, text: normalize(element.textContent ?? '') }))
      .filter(({ text }) => text.includes(target))
      .sort((left, right) => left.text.length - right.text.length)
    if (matching[0]) return matching[0].element
  }

  return null
}

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [modulesOpen, setModulesOpen] = useState(true)
  const [expandedModuleId, setExpandedModuleId] = useState('nutrition')
  const [selectedModuleId, setSelectedModuleId] = useState('nutrition')
  const [selectedTopic, setSelectedTopic] = useState(modules[0].topics[0])
  const [activeTab, setActiveTab] = useState<'overview' | 'outline' | 'resources'>('overview')
  const [search, setSearch] = useState('')
  const [searchOpen, setSearchOpen] = useState(false)
  const [visibleSearchSegments, setVisibleSearchSegments] = useState<SearchSegment[]>([])
  const [searchEngine, setSearchEngine] = useState<
    ((query: string, searchModules: SearchModule[], segments: SearchSegment[]) => LearningSearchResult[]) | null
  >(null)
  const [searchIndexLoading, setSearchIndexLoading] = useState(false)
  const [searchIndexError, setSearchIndexError] = useState('')
  const [activeSearchResult, setActiveSearchResult] = useState(0)
  const [isFocusMode, setIsFocusMode] = useState(false)
  const [pendingSearchJump, setPendingSearchJump] = useState<
    (LearningSearchResult & { requestId: number; query: string }) | null
  >(null)
  const searchContainerRef = useRef<HTMLDivElement>(null)
  const searchIndexPromiseRef = useRef<Promise<void> | null>(null)
  const searchJumpSequence = useRef(0)

  const activeModule = selectedModuleId === journalLibraryModule.id
    ? journalLibraryModule
    : modules.find((module) => module.id === selectedModuleId) ?? modules[0]
  const ActiveModuleIcon = activeModule.icon
  const normalizedSearch = search.trim().toLocaleLowerCase()
  const sidebarSearch = searchOpen ? '' : normalizedSearch
  const searchResults = useMemo(
    () => searchEngine?.(normalizedSearch, modules, visibleSearchSegments) ?? [],
    [normalizedSearch, searchEngine, visibleSearchSegments],
  )

  useEffect(() => {
    if (!isFocusMode) return

    function exitFocusMode(event: KeyboardEvent) {
      if (event.key === 'Escape') setIsFocusMode(false)
    }

    window.addEventListener('keydown', exitFocusMode)
    return () => window.removeEventListener('keydown', exitFocusMode)
  }, [isFocusMode])

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const root = document.getElementById('lesson-content')
      if (!root) return
      setVisibleSearchSegments((current) =>
        mergeSearchSegments(
          current,
          collectVisibleSearchSegments(root, modules[0].id, modules[0].topics[0]),
        ),
      )
    })
    return () => window.cancelAnimationFrame(frame)
  }, [])

  useEffect(() => {
    if (!searchOpen) return

    function closeSearch(event: PointerEvent) {
      if (!searchContainerRef.current?.contains(event.target as Node)) setSearchOpen(false)
    }

    window.addEventListener('pointerdown', closeSearch)
    return () => window.removeEventListener('pointerdown', closeSearch)
  }, [searchOpen])

  const visibleModules = useMemo(
    () =>
      modules
        .map((module) => {
          const matchesTitle = `${module.title} ${module.description}`
            .toLocaleLowerCase()
            .includes(sidebarSearch)
          const topics = sidebarSearch
            ? matchesTitle
              ? module.topics
              : module.topics.filter((topic) => topic.toLocaleLowerCase().includes(sidebarSearch))
            : module.topics

          return { module, topics }
        })
        .filter(({ module, topics }) => !sidebarSearch || topics.length > 0 || module.title.toLocaleLowerCase().includes(sidebarSearch)),
    [sidebarSearch],
  )

  function selectTopic(moduleId: string, topic: string) {
    setSelectedModuleId(moduleId)
    setExpandedModuleId(moduleId)
    setSelectedTopic(topic)
    setActiveTab('overview')
    setSidebarOpen(false)
    document.getElementById('lesson-content')?.scrollIntoView({ behavior: 'smooth' })
  }

  function selectModule(module: LearningModule) {
    setSelectedModuleId(module.id)
    setSelectedTopic(module.topics[0])
    setExpandedModuleId((current) => current === module.id ? '' : module.id)
    setActiveTab('overview')
  }

  function openLibrary() {
    setSidebarOpen(false)
    setSelectedModuleId(journalLibraryModule.id)
    setSelectedTopic(journalLibraryModule.topics[0])
    setActiveTab('overview')
  }

  function openHome() {
    setSidebarOpen(false)
    setSelectedModuleId(modules[0].id)
    setSelectedTopic(modules[0].topics[0])
    setActiveTab('overview')
  }

  function refreshVisibleSearchSegments() {
    const root = document.getElementById('lesson-content')
    const isCustomNutritionLesson = selectedModuleId === 'nutrition'
      && (selectedTopic === 'Introduction to Human Nutrition' || selectedTopic === 'Macronutrients')
    if (!root || !isCustomNutritionLesson || activeTab !== 'overview') return
    setVisibleSearchSegments((current) =>
      mergeSearchSegments(
        current,
        collectVisibleSearchSegments(root, selectedModuleId, selectedTopic),
      ),
    )
  }

  function loadSearchIndex() {
    if (searchEngine || searchIndexPromiseRef.current) return

    setSearchIndexError('')
    setSearchIndexLoading(true)
    searchIndexPromiseRef.current = import('./page/lessonSearchIndex')
      .then(({ searchLearningContent }) => {
        setSearchEngine(() => searchLearningContent)
      })
      .catch((error: unknown) => {
        console.error('[App] Gagal memuat indeks pencarian materi:', error)
        setSearchIndexError('Materi pencarian tidak dapat dimuat. Coba lagi sebentar.')
      })
      .finally(() => {
        searchIndexPromiseRef.current = null
        setSearchIndexLoading(false)
      })
  }

  function handleSearchChange(value: string) {
    setSearch(value)
    setSearchOpen(true)
    setActiveSearchResult(0)
    refreshVisibleSearchSegments()
    if (value.trim().length >= 2) loadSearchIndex()
  }

  function selectSearchResult(result: LearningSearchResult) {
    searchJumpSequence.current += 1
    setPendingSearchJump({
      ...result,
      requestId: searchJumpSequence.current,
      query: normalizedSearch,
    })
    setSearch('')
    setSearchOpen(false)
    setActiveSearchResult(0)
    setSelectedModuleId(result.moduleId)
    setExpandedModuleId(result.moduleId)
    setSelectedTopic(result.topic)
    setActiveTab('overview')
    setSidebarOpen(false)
  }

  useEffect(() => {
    const searchJump = pendingSearchJump
    if (!searchJump
      || searchJump.moduleId !== selectedModuleId
      || searchJump.topic !== selectedTopic
      || activeTab !== 'overview') return

    const lessonRoot = document.getElementById('lesson-content')
    if (!lessonRoot) return
    const lessonRootElement: HTMLElement = lessonRoot
    const targetText: string = searchJump.targetText
    const query: string = searchJump.query

    let animationFrame = 0
    let timeoutId = 0
    const observer = new MutationObserver(attemptJump)

    function attemptJump() {
      const target = findSearchJumpTarget(lessonRootElement, targetText, query)
      if (!target) return

      observer.disconnect()
      window.cancelAnimationFrame(animationFrame)
      window.clearTimeout(timeoutId)
      target.classList.add('search-result-highlight')
      target.scrollIntoView({ behavior: 'smooth', block: 'center' })
      window.setTimeout(() => target.classList.remove('search-result-highlight'), 2200)
      setPendingSearchJump(null)
    }

    observer.observe(lessonRootElement, { childList: true, characterData: true, subtree: true })
    animationFrame = window.requestAnimationFrame(attemptJump)
    timeoutId = window.setTimeout(() => {
      observer.disconnect()
      const heading = lessonRootElement.querySelector<HTMLElement>('article h2, h2')
      heading?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      setPendingSearchJump(null)
    }, 5000)

    return () => {
      observer.disconnect()
      window.cancelAnimationFrame(animationFrame)
      window.clearTimeout(timeoutId)
    }
  }, [activeTab, pendingSearchJump, selectedModuleId, selectedTopic])

  function enterFocusMode() {
    setActiveTab('overview')
    setSidebarOpen(false)
    setIsFocusMode(true)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className={`min-h-screen bg-background ${isFocusMode ? 'focus-mode' : ''}`}>
      <PomodoroTimer focusMode={isFocusMode} />
      <FlowerGarden />
      <StudyNotes
        activePageKey={`${selectedModuleId}::${selectedTopic}`}
        onNavigate={(note) => {
          setSelectedModuleId(note.moduleId)
          setExpandedModuleId(note.moduleId)
          setSelectedTopic(note.topic)
          setActiveTab('overview')
        }}
      />
      {sidebarOpen && (
        <button
          aria-label="Tutup menu"
          className="fixed inset-0 z-20 bg-slate-950/30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside className={`${isFocusMode ? 'hidden' : `fixed inset-y-0 left-0 z-30 flex w-[276px] flex-col border-r bg-white p-4 transition-transform duration-300 lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}`}>
        <div className="mb-8 flex items-center gap-3 px-1">
          <div className="flex size-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-800"><Sparkles size={20} /></div>
          <div className="flex flex-col leading-tight">
            <strong className="font-heading text-2xl font-normal text-emerald-950">ruang ilmu</strong>
            <span className="mt-1 text-[9px] font-bold tracking-[0.16em] text-muted-foreground">PERSONAL LEARNING</span>
          </div>
          <Button
            aria-label="Tutup navigasi"
            className="ml-auto lg:hidden"
            onClick={() => setSidebarOpen(false)}
            size="icon"
            variant="ghost"
          >
            <X />
          </Button>
        </div>

        <div className="mb-2 px-2 text-[10px] font-bold tracking-[0.14em] text-muted-foreground">MENU UTAMA</div>
        <nav aria-label="Navigasi utama" className="grid gap-1">
          <Button className="h-10 justify-start gap-3 bg-emerald-50 px-3 text-emerald-900 hover:bg-emerald-100" onClick={openHome} variant="ghost">
            <Home /> <span>Beranda</span>
          </Button>
          {/* <Button className="h-10 justify-start gap-3 px-3 text-muted-foreground" onClick={scrollToAnalytics} variant="ghost">
            <Target /> <span>Statistik belajar</span>
          </Button> */}
          <Button className="h-10 justify-start gap-3 px-3 text-muted-foreground" onClick={openLibrary} variant="ghost">
            <Library /> <span>Jurnal &amp; PDF</span>
          </Button>
        </nav>

        <div className="mb-3 mt-8 flex items-center justify-between px-2 text-[10px] font-bold tracking-[0.12em] text-muted-foreground">
          <span>CORE LEARNING MODULES</span>
          <Button
            aria-label={modulesOpen ? 'Tutup daftar modul' : 'Buka daftar modul'}
            className="size-7 text-muted-foreground"
            onClick={() => setModulesOpen((open) => !open)}
            size="icon"
            variant="ghost"
          >
            {modulesOpen ? <ChevronDown /> : <ChevronRight />}
          </Button>
        </div>
        {modulesOpen && (
          <div className="min-h-0 space-y-2 overflow-y-auto pr-1">
            {visibleModules.map(({ module, topics }) => {
              const ModuleIcon = module.icon
              const expanded = normalizedSearch.length > 0 || expandedModuleId === module.id

              return (
                <div className="space-y-1" key={module.id}>
                  <button
                    aria-expanded={expanded}
                    className={`flex w-full items-center gap-2 rounded-xl px-2 py-2 text-left transition-colors hover:bg-muted ${selectedModuleId === module.id ? 'bg-muted/80' : ''}`}
                    onClick={() => selectModule(module)}
                  >
                    <span className={`flex size-8 shrink-0 items-center justify-center rounded-lg ${moduleToneClasses[module.tone]}`}><ModuleIcon size={16} /></span>
                    <span className="min-w-0 flex-1">
                      <strong className="block text-[9px] font-bold tracking-wide text-muted-foreground">{module.subtitle.replace('Core Learning Module ', 'MODULE ')}</strong>
                      <small className="mt-0.5 block truncate text-xs font-medium text-foreground">{module.title}</small>
                    </span>
                    <ChevronDown className={`size-4 shrink-0 text-muted-foreground transition-transform ${expanded ? 'rotate-180' : ''}`} />
                  </button>
                  {expanded && (
                    <nav aria-label={`${module.title} topics`} className="ml-4 space-y-0.5 border-l pl-2">
                      {topics.map((topic) => (
                        <button
                          className={`flex w-full items-start gap-2 rounded-lg px-2 py-1.5 text-left text-xs leading-snug transition-colors ${selectedModuleId === module.id && selectedTopic === topic ? 'bg-emerald-50 font-medium text-emerald-900' : 'text-muted-foreground hover:bg-muted hover:text-foreground'}`}
                          key={topic}
                          onClick={() => selectTopic(module.id, topic)}
                        >
                          <span className="pt-px font-mono text-[9px] text-muted-foreground">{String(module.topics.indexOf(topic) + 1).padStart(2, '0')}</span>
                          <span>{topic}</span>
                        </button>
                      ))}
                    </nav>
                  )}
                </div>
              )
            })}
            {visibleModules.length === 0 && <p className="px-2 py-4 text-xs text-muted-foreground">Tidak ada modul atau topik yang cocok.</p>}
          </div>
        )}

        <div className="mt-auto pt-5">
          <Card className="mb-3 border-emerald-100 bg-emerald-50/70 ring-0">
            <CardContent className="p-3">
              <div className="mb-2 flex items-center gap-2 text-emerald-800"><Heart size={16} /><strong className="text-xs">Belajar bertahap</strong></div>
              <p className="text-xs leading-relaxed text-muted-foreground">Bangun pemahaman yang kuat, satu topik setiap hari.</p>
            </CardContent>
          </Card>
          <div className="flex items-center gap-3 rounded-xl border p-3">
            <div className="flex size-9 items-center justify-center rounded-full bg-emerald-800 text-sm font-semibold text-white">S</div>
            <span className="min-w-0 flex-1">
              <strong className="block text-sm">Sayang</strong>
              <small className="block truncate text-xs text-muted-foreground">Personal learning space</small>
            </span>
            <ChevronDown className="size-4 text-muted-foreground" />
          </div>
        </div>
      </aside>

      <main className={`min-w-0 flex-1 ${isFocusMode ? '' : 'lg:ml-[276px]'}`}>
        {isFocusMode ? (
          <header className="sticky top-0 z-10 flex min-h-16 items-center justify-between gap-3 border-b bg-white/95 px-3 backdrop-blur-md sm:px-6">
            <div className="min-w-0">
              <p className="text-[10px] font-bold tracking-[0.14em] text-emerald-800">MODE FOKUS</p>
              <p className="truncate text-sm font-medium text-emerald-950">{selectedTopic}</p>
            </div>
            <Button
              aria-label="Keluar dari mode fokus"
              className="shrink-0 gap-2"
              onClick={() => setIsFocusMode(false)}
              size="sm"
              variant="outline"
            >
              <Minimize2 className="size-4" />
              <span className="hidden sm:inline">Keluar fokus</span>
              <span className="sm:hidden">Keluar</span>
            </Button>
          </header>
        ) : (
          <header className="sticky top-0 z-10 flex min-h-16 items-center justify-between gap-3 border-b bg-white/90 px-4 backdrop-blur-md md:px-8">
            <div className="flex min-w-0 items-center gap-3">
              <Button aria-label="Buka navigasi" className="lg:hidden" onClick={() => setSidebarOpen(true)} size="icon" variant="ghost">
                <Menu />
              </Button>
              <div className="flex items-center gap-2 truncate text-sm">
                <span className="truncate text-muted-foreground">Ruang ilmu</span>
                <ChevronRight className="size-4 text-muted-foreground" />
                <strong>Dashboard</strong>
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-2 md:gap-4">
              <div className="relative block w-[min(48vw,20rem)]" ref={searchContainerRef}>
                <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  aria-label="Cari modul atau topik"
                  aria-activedescendant={searchResults[activeSearchResult] ? `search-result-${activeSearchResult}` : undefined}
                  aria-autocomplete="list"
                  aria-controls="learning-search-results"
                  aria-expanded={searchOpen && search.trim().length > 0}
                  className="h-9 bg-background pl-9 pr-8 text-sm"
                  onChange={(event) => handleSearchChange(event.target.value)}
                  onFocus={() => {
                    setSearchOpen(true)
                    refreshVisibleSearchSegments()
                    if (search.trim().length >= 2) loadSearchIndex()
                  }}
                  onKeyDown={(event) => {
                    if (event.key === 'ArrowDown' && searchResults.length > 0) {
                      event.preventDefault()
                      setActiveSearchResult((current) => Math.min(current + 1, searchResults.length - 1))
                    } else if (event.key === 'ArrowUp' && searchResults.length > 0) {
                      event.preventDefault()
                      setActiveSearchResult((current) => Math.max(current - 1, 0))
                    } else if (event.key === 'Enter' && searchResults[activeSearchResult]) {
                      event.preventDefault()
                      selectSearchResult(searchResults[activeSearchResult])
                    } else if (event.key === 'Escape') {
                      setSearchOpen(false)
                    }
                  }}
                  placeholder="Cari modul, topik, atau isi materi..."
                  role="combobox"
                  value={search}
                />
                <kbd className="absolute right-2.5 top-1/2 hidden -translate-y-1/2 rounded border bg-white px-1.5 py-0.5 text-[10px] text-muted-foreground sm:block">/</kbd>
                {searchOpen && search.trim() && (
                  <div
                    className="absolute right-0 top-full z-50 mt-2 max-h-[min(70vh,32rem)] w-[min(24rem,calc(100vw-2rem))] overflow-y-auto rounded-xl border bg-white p-1.5 shadow-xl"
                    id="learning-search-results"
                    role="listbox"
                    aria-label="Hasil pencarian materi"
                  >
                    {search.trim().length < 2 ? (
                      <p className="px-3 py-3 text-xs text-muted-foreground">Ketik minimal 2 karakter untuk mencari.</p>
                    ) : searchIndexLoading ? (
                      <p className="px-3 py-3 text-xs text-muted-foreground" role="status">Sedang menyiapkan indeks materi…</p>
                    ) : searchIndexError ? (
                      <p className="px-3 py-3 text-xs text-rose-700" role="alert">{searchIndexError}</p>
                    ) : searchResults.length === 0 ? (
                      <p className="px-3 py-3 text-xs text-muted-foreground">Tidak ada materi yang cocok. Coba kata kunci lain.</p>
                    ) : (
                      searchResults.map((result, index) => (
                        <button
                          aria-selected={index === activeSearchResult}
                          className={`block w-full rounded-lg px-3 py-2.5 text-left transition-colors ${index === activeSearchResult ? 'bg-emerald-50' : 'hover:bg-muted/70'}`}
                          id={`search-result-${index}`}
                          key={result.key}
                          onClick={() => selectSearchResult(result)}
                          onMouseDown={(event) => event.preventDefault()}
                          onMouseEnter={() => setActiveSearchResult(index)}
                          role="option"
                          type="button"
                        >
                          <span className="block truncate text-sm font-semibold text-emerald-950">{result.title}</span>
                          <span className="mt-0.5 block truncate text-[11px] font-medium text-emerald-800">
                            {result.moduleTitle}
                            {result.sectionTitle ? ` · ${result.sectionTitle}` : ` · ${result.kind === 'module' ? 'Modul' : 'Topik'}`}
                          </span>
                          <span className="mt-1 block line-clamp-2 text-xs leading-relaxed text-muted-foreground">{result.snippet}</span>
                        </button>
                      ))
                    )}
                  </div>
                )}
              </div>
              <Button aria-label="Notifikasi" className="relative text-muted-foreground" size="icon" variant="ghost">
                <Bell />
                <span className="absolute right-2 top-2 size-2 rounded-full bg-amber-500 ring-2 ring-white" />
              </Button>
              <div className="flex size-9 items-center justify-center rounded-full bg-emerald-800 text-sm font-semibold text-white">S</div>
            </div>
          </header>
        )}

        <div className={`mx-auto w-full space-y-7 px-4 py-6 sm:px-6 md:py-8 ${isFocusMode ? 'max-w-4xl' : 'max-w-[1440px] md:px-8'}`}>
          {!isFocusMode && <section className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mb-2 text-[10px] font-bold tracking-[0.14em] text-muted-foreground">{formattedDate} <span className="px-1 text-emerald-700">✦</span> YOUR LEARNING SPACE</p>
              <h1 className="font-heading text-3xl font-normal leading-tight text-emerald-950 sm:text-4xl">Selamat datang kembali, Sayang <span>🌿</span></h1>
              <p className="mt-2 text-sm text-muted-foreground">Ruang belajar sains gizi, riset, dan analisis statistikmu.</p>
            </div>
            <div className="flex items-center gap-2 rounded-xl border bg-white px-4 py-2.5">
              <span className="text-lg">🔥</span>
              <span><strong className="block text-sm">5 hari</strong><small className="text-xs text-muted-foreground">streak belajar</small></span>
            </div>
          </section>}

          {!isFocusMode && <section aria-label="Ringkasan modul belajar">
            <Card className="relative overflow-hidden border-0 bg-gradient-to-br from-emerald-950 via-emerald-900 to-green-800 text-white ring-0">
              <div aria-hidden="true" className="pointer-events-none absolute -right-10 -top-20 size-72 rounded-full border-[40px] border-white/5" />
              <div aria-hidden="true" className="pointer-events-none absolute -bottom-28 right-40 size-64 rounded-full bg-emerald-400/10 blur-2xl" />
              <CardContent className="relative flex min-h-64 items-center justify-between gap-8 p-6 sm:p-9">
                <div className="max-w-2xl">
                  <Badge className="mb-4 gap-1.5 border-white/20 bg-white/10 text-emerald-50" variant="outline"><Sparkles size={14} /> PERSONAL ACADEMIC DASHBOARD</Badge>
                  <h2 className="font-heading text-3xl font-normal leading-tight sm:text-4xl">Belajar terarah,<br />bertumbuh dengan percaya diri.</h2>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-emerald-50/80">Delapan modul untuk membangun fondasi ilmu gizi, epidemiologi, biostatistik, dan riset tesis.</p>
                  <Button className="mt-6 bg-white text-emerald-950 hover:bg-emerald-50" onClick={openLibrary} variant="secondary">
                    Jelajahi materi <ArrowRight />
                  </Button>
                </div>
                <div aria-hidden="true" className="hidden size-36 shrink-0 flex-col items-center justify-center rounded-full border border-white/25 bg-white/5 sm:flex">
                  <span className="font-heading text-5xl">08</span>
                  <small className="mt-1 text-[9px] font-semibold tracking-[0.16em] text-emerald-50/80">CORE MODULES</small>
                </div>
              </CardContent>
            </Card>
          </section>}

          {/* <section aria-label="Ringkasan progres belajar" className="stats-grid">
            <article className="stat-card">
              <div className="stat-icon stat-icon--peach"><Clock3 size={19} /></div>
              <div className="stat-label">Waktu belajar</div>
              <div className="stat-value">4,5 <span>jam</span></div>
              <div className="stat-change"><ArrowUpRight size={14} /> 12% dari minggu lalu</div>
            </article>
            <article className="stat-card">
              <div className="stat-icon stat-icon--lavender"><BookOpen size={19} /></div>
              <div className="stat-label">Topik dipelajari</div>
              <div className="stat-value">{completedTopics} <span>/ {totalTopics} topik</span></div>
              <div className="mini-progress"><span style={{ width: `${Math.round(completedTopics / totalTopics * 100)}%` }} /></div>
            </article>
            <article className="stat-card">
              <div className="stat-icon stat-icon--yellow"><Flame size={19} /></div>
              <div className="stat-label">Streak terpanjang</div>
              <div className="stat-value">5 <span>hari</span></div>
              <div className="stat-note">Konsisten itu hebat ✨</div>
            </article>
            <article className="stat-card">
              <div className="stat-icon stat-icon--mint"><Trophy size={19} /></div>
              <div className="stat-label">Target mingguan</div>
              <div className="stat-value">70 <span>%</span></div>
              <div className="stat-note">3 dari 5 hari tercapai</div>
            </article>
          </section> */}

          {/* <section className="analytics-grid" id="analytics">
            <article className="panel chart-panel">
              <div className="panel-heading">
                <div>
                  <span className="section-kicker">PROGRES MINGGUAN</span>
                  <h2>Waktu belajar</h2>
                </div>
                <span className="period-select">7 hari terakhir</span>
              </div>
              <div className="chart-summary"><strong>4j 48m</strong><span className="positive-change">↗ 12%</span><small>dibanding minggu lalu</small></div>
              <div className="chart-wrap">
                <Suspense fallback={<div className="chart-placeholder">Memuat grafik...</div>}>
                  <WeeklyChart data={weeklyMinutes} />
                </Suspense>
              </div>
            </article>

            <article className="panel goal-panel">
              <div className="panel-heading">
                <div>
                  <span className="section-kicker">LANGKAH KECIL</span>
                  <h2>Target mingguan</h2>
                </div>
                <div className="goal-icon"><Target size={19} /></div>
              </div>
              <div className="goal-progress-wrap">
                <div className="goal-ring"><div><strong>70<span>%</span></strong><small>tercapai</small></div></div>
                <div className="goal-copy"><strong>Hampir sampai!</strong><p>Tinggal belajar <b>2 hari lagi</b> untuk mencapai target mingguanmu.</p></div>
              </div>
              <div className="week-dots" aria-label="3 dari 5 hari target tercapai">
                {['Sen', 'Sel', 'Rab', 'Kam', 'Jum'].map((day, index) => (
                  <div className={`week-day ${index < 3 ? 'week-day--done' : ''}`} key={day}>
                    <span>{index < 3 ? <Check size={14} /> : '·'}</span><small>{day}</small>
                  </div>
                ))}
              </div>
            </article>
          </section> */}

          <section className="space-y-4" id="lesson-content">
            {!isFocusMode && <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="mb-1 text-[10px] font-bold tracking-[0.14em] text-muted-foreground">{activeModule.subtitle.toLocaleUpperCase('en')}</p>
                <h2 className="font-heading text-3xl font-normal text-emerald-950">{activeModule.title}</h2>
              </div>
              <div className="flex items-center gap-2">
                <Badge className="gap-1.5 bg-white px-3 py-1.5 text-muted-foreground" variant="outline">
                  <BookOpen size={14} /> {activeModule.id === journalLibraryModule.id ? 'PDF & gambar' : `${activeModule.topics.length} topics`}
                </Badge>
                {activeModule.id !== journalLibraryModule.id && (
                  <Button className="gap-2" onClick={enterFocusMode} size="sm" variant="outline">
                    <Focus className="size-4" />
                    <span className="hidden sm:inline">Mode fokus</span>
                    <span className="sm:hidden">Fokus</span>
                  </Button>
                )}
              </div>
            </div>}
            {activeModule.id === journalLibraryModule.id ? (
              <Suspense fallback={<div className="rounded-xl border bg-white p-8 text-center text-sm text-muted-foreground">Memuat perpustakaan jurnal...</div>}>
                <JournalLibraryPage />
              </Suspense>
            ) : (
            <Card className={`overflow-hidden ${isFocusMode ? 'border-0 shadow-none sm:border sm:shadow-sm' : ''}`}>
              {!isFocusMode && <CardHeader className="flex flex-row items-center gap-3 space-y-0 border-b bg-white px-4 py-4 sm:px-6">
                <div className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${moduleToneClasses[activeModule.tone]}`}><ActiveModuleIcon size={19} /></div>
                <div className="min-w-0 flex-1">
                  <CardTitle className="truncate text-base">{activeModule.title}</CardTitle>
                  <p className="mt-1 text-xs text-muted-foreground">{activeModule.subtitle} · {activeModule.topics.length} learning topics</p>
                </div>
                {activeModule.id === 'thesis' && <Badge className="hidden gap-1 sm:inline-flex" variant="secondary"><FolderKanban size={13} /> Thesis workspace</Badge>}
              </CardHeader>}
              <CardContent className={isFocusMode ? 'p-0 sm:p-2' : 'p-4 sm:p-6'}>
                <Tabs
                  className="gap-5"
                  onValueChange={(value) => {
                    if (value === 'overview' || value === 'outline' || value === 'resources') setActiveTab(value)
                  }}
                  value={activeTab}
                >
                  {!isFocusMode && <TabsList aria-label="Jenis tampilan materi" className="h-auto w-full justify-start gap-1 overflow-x-auto rounded-none border-b bg-transparent p-0">
                    <TabsTrigger className="flex-none rounded-none px-2 py-2 text-xs sm:px-3 sm:text-sm" value="overview">Overview</TabsTrigger>
                    <TabsTrigger aria-label="Topic outline" className="flex-none gap-2 rounded-none px-2 py-2 text-xs sm:px-3 sm:text-sm" value="outline"><span className="sm:hidden">Outline</span><span className="hidden sm:inline">Topic outline</span><span className="rounded-full bg-muted px-1.5 py-0.5 text-[10px]">{activeModule.topics.length}</span></TabsTrigger>
                    <TabsTrigger className="flex-none rounded-none px-2 py-2 text-xs sm:px-3 sm:text-sm" value="resources">Resources</TabsTrigger>
                  </TabsList>}

                  <TabsContent className="m-0" value="overview">
                    {activeModule.id === 'nutrition' && selectedTopic === 'Introduction to Human Nutrition' ? (
                      <IntroductionToHumanNutrition />
                    ) : activeModule.id === 'nutrition' && selectedTopic === 'Macronutrients' ? (
                      <IntroductionToMacronutrients />
                    ) : activeModule.id === 'nutrition' ? (
                      <NutritionTopicLesson topic={selectedTopic} />
                    ) : activeModule.id === 'epidemiology' ? (
                      <Suspense fallback={<div className="py-8 text-center text-sm text-muted-foreground">Memuat materi epidemiologi...</div>}>
                        <EpidemiologyTopicLesson topic={selectedTopic} />
                      </Suspense>
                    ) : activeModule.id === 'research-methodology' ? (
                      <Suspense fallback={<div className="py-8 text-center text-sm text-muted-foreground">Memuat materi metodologi penelitian...</div>}>
                        <ResearchMethodologyTopicLesson topic={selectedTopic} />
                      </Suspense>
                    ) : activeModule.id === 'biostatistics' ? (
                      <Suspense fallback={<div className="py-8 text-center text-sm text-muted-foreground">Memuat materi biostatistik...</div>}>
                        <BiostatisticsTopicLesson topic={selectedTopic} />
                      </Suspense>
                    ) : activeModule.id === 'sas' ? (
                      <Suspense fallback={<div className="py-8 text-center text-sm text-muted-foreground">Memuat materi SAS...</div>}>
                        <SasTopicLesson topic={selectedTopic} />
                      </Suspense>
                    ) : activeModule.id === 'analysis-lab' ? (
                      <Suspense fallback={<div className="py-8 text-center text-sm text-muted-foreground">Memuat materi laboratorium analisis...</div>}>
                        <AnalysisLabTopicLesson topic={selectedTopic} />
                      </Suspense>
                    ) : activeModule.id === 'scientific-research' ? (
                      <Suspense fallback={<div className="py-8 text-center text-sm text-muted-foreground">Memuat materi penelitian ilmiah...</div>}>
                        <ScientificResearchTopicLesson topic={selectedTopic} />
                      </Suspense>
                    ) : activeModule.id === 'thesis' ? (
                      <Suspense fallback={<div className="py-8 text-center text-sm text-muted-foreground">Memuat materi tesis...</div>}>
                        <ThesisTopicLesson topic={selectedTopic} />
                      </Suspense>
                    ) : (
                      <TopicOverviewLayout
                        activeModule={activeModule}
                        selectedTopic={selectedTopic}
                        selectTopic={selectTopic}
                        setActiveTab={setActiveTab}
                        moduleToneClasses={moduleToneClasses}
                        ActiveModuleIcon={ActiveModuleIcon}
                      />
                    )}
                  </TabsContent>

                  <TabsContent className="m-0" value="outline">
                    <div className="grid gap-1 sm:grid-cols-2">
                      {activeModule.topics.map((topic, index) => (
                        <button
                          className={`flex items-center gap-3 rounded-lg border border-transparent px-3 py-2.5 text-left text-sm transition-colors ${topic === selectedTopic ? 'border-emerald-100 bg-emerald-50 font-medium text-emerald-900' : 'hover:border-border hover:bg-muted/60'}`}
                          key={topic}
                          onClick={() => selectTopic(activeModule.id, topic)}
                        >
                          <span className="font-mono text-[10px] text-muted-foreground">{String(index + 1).padStart(2, '0')}</span>
                          <span className="min-w-0 flex-1">{topic}</span>
                          {topic === selectedTopic && <Check className="size-4 text-emerald-700" />}
                        </button>
                      ))}
                    </div>
                  </TabsContent>

                  <TabsContent className="m-0" value="resources">
                    <div className="flex items-start gap-4 rounded-xl border bg-muted/30 p-5 sm:p-6">
                      <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-800"><FileText size={19} /></div>
                      <div>
                        <h3 className="font-heading text-xl text-emerald-950">Study resources</h3>
                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">Reading notes, datasets, videos, and references for <strong className="text-foreground">{selectedTopic}</strong> can be organized in this section.</p>
                        <span className="mt-3 block text-xs text-muted-foreground">Resource library · {activeModule.title}</span>
                      </div>
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
            )}
          </section>

          {!isFocusMode && <footer className="flex flex-wrap items-center justify-between gap-2 border-t pt-4 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">Built with care for your learning journey <Heart size={13} className="text-rose-500" /></span>
            <span>One topic at a time.</span>
          </footer>}
        </div>
      </main>
    </div>
  )
}

export default App
