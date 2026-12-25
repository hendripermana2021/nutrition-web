import { GlobalWorkerOptions, getDocument, type PDFDocumentProxy, type RenderTask } from 'pdfjs-dist'
import pdfRendererUrl from 'pdfjs-dist/build/pdf.renderer.min.mjs?url'
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url'
import { useEffect, useMemo, useRef, useState } from 'react'
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Download,
  FileImage,
  FileText,
  Image,
  Maximize2,
  Moon,
  Search,
  Sun,
  ZoomIn,
  ZoomOut,
} from 'lucide-react'

GlobalWorkerOptions.workerSrc = pdfWorkerUrl
GlobalWorkerOptions.rendererSrc = pdfRendererUrl

type JournalAsset = {
  id: string
  name: string
  title: string
  extension: string
  type: 'pdf' | 'image'
  url: string
}

type ReaderTheme = 'light' | 'sepia' | 'dark'

const journalAssetUrls = import.meta.glob('../assets/journals/*', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>

const supportedImageExtensions = new Set(['avif', 'bmp', 'gif', 'jpeg', 'jpg', 'png', 'svg', 'webp'])

const journals: JournalAsset[] = Object.entries(journalAssetUrls)
  .flatMap(([path, url]) => {
    const name = path.split('/').pop() ?? path
    const extension = name.split('.').pop()?.toLocaleLowerCase() ?? ''
    const type: JournalAsset['type'] | null = extension === 'pdf'
      ? 'pdf'
      : supportedImageExtensions.has(extension)
        ? 'image'
        : null
    if (!type) return []
    return [{
      id: path,
      name,
      title: name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ').trim(),
      extension,
      type,
      url,
    }]
  })
  .sort((a, b) => a.title.localeCompare(b.title))

const themes: {
  id: ReaderTheme
  label: string
  icon: typeof Sun
  stage: string
  toolbar: string
  text: string
  border: string
  filter: string
}[] = [
  { id: 'light', label: 'Terang', icon: Sun, stage: 'bg-slate-100', toolbar: 'bg-white', text: 'text-slate-800', border: 'border-slate-200', filter: 'none' },
  { id: 'sepia', label: 'Sepia', icon: BookOpen, stage: 'bg-[#eadfc7]', toolbar: 'bg-[#f7f0e2]', text: 'text-[#493b2b]', border: 'border-[#d5c5a5]', filter: 'sepia(.2)' },
  { id: 'dark', label: 'Gelap', icon: Moon, stage: 'bg-slate-950', toolbar: 'bg-slate-900', text: 'text-slate-100', border: 'border-slate-700', filter: 'invert(.88) hue-rotate(180deg)' },
]

function PDFReader({
  asset,
  theme,
}: {
  asset: JournalAsset
  theme: ReaderTheme
}) {
  const [pdf, setPdf] = useState<PDFDocumentProxy | null>(null)
  const [pageNumber, setPageNumber] = useState(1)
  const [zoom, setZoom] = useState(1)
  const [fitScale, setFitScale] = useState(1)
  const [fitWidth, setFitWidth] = useState(true)
  const [viewportWidth, setViewportWidth] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const viewportRef = useRef<HTMLDivElement>(null)
  const themeStyle = themes.find(item => item.id === theme) ?? themes[0]

  useEffect(() => {
    let active = true
    const loadingTask = getDocument({ url: asset.url })
    loadingTask.promise
      .then(document => {
        if (!active) return
        setPdf(document)
        setPageNumber(1)
        setLoading(false)
      })
      .catch(cause => {
        if (!active) return
        console.error('[JournalLibrary] Gagal membuka PDF:', cause)
        setError('PDF tidak dapat dibuka. Pastikan file proyek valid dan tidak rusak.')
        setLoading(false)
      })
    return () => {
      active = false
      void loadingTask.destroy()
    }
  }, [asset.url])

  useEffect(() => {
    const element = viewportRef.current
    if (!element) return
    const observer = new ResizeObserver(entries => {
      const entry = entries[0]
      if (entry) setViewportWidth(entry.contentRect.width)
    })
    observer.observe(element)
    return () => observer.disconnect()
  }, [loading])

  useEffect(() => {
    if (!pdf || !canvasRef.current || viewportWidth < 1) return
    let active = true
    let renderTask: RenderTask | null = null

    pdf.getPage(pageNumber)
      .then(page => {
        if (!active || !canvasRef.current) return
        const baseViewport = page.getViewport({ scale: 1 })
        const fittedScale = Math.min(1.5, (viewportWidth - 36) / baseViewport.width)
        const nextFitScale = Math.max(0.35, fittedScale)
        const scale = fitWidth ? nextFitScale : zoom
        setFitScale(nextFitScale)
        const viewport = page.getViewport({ scale })
        const canvas = canvasRef.current
        const pixelRatio = Math.min(window.devicePixelRatio || 1, 2)

        canvas.width = Math.floor(viewport.width * pixelRatio)
        canvas.height = Math.floor(viewport.height * pixelRatio)
        canvas.style.width = `${Math.floor(viewport.width)}px`
        canvas.style.height = `${Math.floor(viewport.height)}px`

        renderTask = page.render({
          canvas,
          viewport,
          ...(pixelRatio > 1 ? { transform: [pixelRatio, 0, 0, pixelRatio, 0, 0] } : {}),
        })
        return renderTask.promise
      })
      .catch(cause => {
        if (!active) return
        console.error('[JournalLibrary] Gagal merender halaman PDF:', cause)
        setError('Halaman PDF ini tidak dapat dirender.')
      })

    return () => {
      active = false
      renderTask?.cancel()
    }
  }, [fitWidth, pageNumber, pdf, viewportWidth, zoom])

  if (loading) {
    return <ReaderMessage message="Menyiapkan PDF..." />
  }
  if (error || !pdf) {
    return <ReaderMessage message={error || 'PDF belum tersedia.'} />
  }

  return (
    <div className="flex min-h-[65vh] flex-col overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 p-2 sm:px-3">
        <div className="flex items-center gap-1">
          <button
            aria-label="Halaman sebelumnya"
            className="rounded-lg p-2 transition hover:bg-black/5 disabled:opacity-40"
            disabled={pageNumber <= 1}
            onClick={() => setPageNumber(current => Math.max(1, current - 1))}
            type="button"
          >
            <ChevronLeft className="size-4" />
          </button>
          <span className="min-w-20 text-center text-xs tabular-nums">Halaman {pageNumber} / {pdf.numPages}</span>
          <button
            aria-label="Halaman berikutnya"
            className="rounded-lg p-2 transition hover:bg-black/5 disabled:opacity-40"
            disabled={pageNumber >= pdf.numPages}
            onClick={() => setPageNumber(current => Math.min(pdf.numPages, current + 1))}
            type="button"
          >
            <ChevronRight className="size-4" />
          </button>
        </div>
        <div className="flex items-center gap-1">
          <button
            aria-label="Perkecil halaman"
            className="rounded-lg p-2 transition hover:bg-black/5 disabled:opacity-40"
            disabled={!fitWidth && zoom <= 0.5}
            onClick={() => {
              const currentScale = fitWidth ? fitScale : zoom
              setFitWidth(false)
              setZoom(Math.max(0.5, currentScale - 0.15))
            }}
            type="button"
          >
            <ZoomOut className="size-4" />
          </button>
          <span className="min-w-12 text-center text-xs tabular-nums">{fitWidth ? 'Pas lebar' : `${Math.round(zoom * 100)}%`}</span>
          <button
            aria-label="Perbesar halaman"
            className="rounded-lg p-2 transition hover:bg-black/5 disabled:opacity-40"
            disabled={!fitWidth && zoom >= 2.5}
            onClick={() => {
              const currentScale = fitWidth ? fitScale : zoom
              setFitWidth(false)
              setZoom(Math.min(2.5, currentScale + 0.15))
            }}
            type="button"
          >
            <ZoomIn className="size-4" />
          </button>
          <button
            className="rounded-lg px-2 py-1.5 text-xs font-medium transition hover:bg-black/5"
            onClick={() => setFitWidth(true)}
            type="button"
          >
            Sesuaikan
          </button>
        </div>
      </div>
      <div className={`min-h-[65vh] flex-1 overflow-auto p-3 sm:p-5 ${themeStyle.stage}`} ref={viewportRef}>
        <canvas
          aria-label={`${asset.title}, halaman ${pageNumber}`}
          className="mx-auto shadow-lg"
          ref={canvasRef}
          style={{ filter: themeStyle.filter }}
        />
      </div>
    </div>
  )
}

function ReaderMessage({ message }: { message: string }) {
  return (
    <div className="flex min-h-[65vh] items-center justify-center px-6 text-center text-sm text-muted-foreground" role="status">
      {message}
    </div>
  )
}

function JournalReader({
  asset,
  theme,
  onThemeChange,
}: {
  asset: JournalAsset
  theme: ReaderTheme
  onThemeChange: (theme: ReaderTheme) => void
}) {
  const [zoom, setZoom] = useState(1)
  const [fitWidth, setFitWidth] = useState(true)
  const [imageError, setImageError] = useState(false)
  const viewerRef = useRef<HTMLDivElement>(null)
  const themeStyle = themes.find(item => item.id === theme) ?? themes[0]

  async function toggleFullscreen() {
    if (!viewerRef.current) return
    try {
      if (window.document.fullscreenElement) await window.document.exitFullscreen()
      else await viewerRef.current.requestFullscreen()
    } catch (error) {
      console.error('[JournalLibrary] Gagal membuka layar penuh:', error)
    }
  }

  return (
    <section
      className={`overflow-hidden rounded-2xl border ${themeStyle.border} ${themeStyle.stage} ${themeStyle.text}`}
      ref={viewerRef}
    >
      <header className={`flex flex-wrap items-center justify-between gap-2 border-b px-3 py-2 ${themeStyle.border} ${themeStyle.toolbar}`}>
        <div className="flex min-w-0 items-center gap-2">
          {asset.type === 'pdf' ? <FileText className="size-4 shrink-0 text-rose-700" /> : <FileImage className="size-4 shrink-0 text-sky-700" />}
          <h3 className="truncate text-sm font-semibold" title={asset.title}>{asset.title}</h3>
          <span className="hidden rounded-md bg-black/5 px-1.5 py-0.5 text-[10px] uppercase sm:inline">{asset.extension}</span>
        </div>
        <div className="flex flex-wrap items-center gap-1">
          {asset.type === 'image' && (
            <div className="flex items-center gap-1">
              <button
                aria-label="Perkecil gambar"
                className="rounded-lg p-2 transition hover:bg-black/5 disabled:opacity-40"
                disabled={!fitWidth && zoom <= 0.5}
                onClick={() => {
                  setFitWidth(false)
                  setZoom(current => Math.max(0.5, current - 0.2))
                }}
                type="button"
              >
                <ZoomOut className="size-4" />
              </button>
              <span className="min-w-12 text-center text-xs">{fitWidth ? 'Pas lebar' : `${Math.round(zoom * 100)}%`}</span>
              <button
                aria-label="Perbesar gambar"
                className="rounded-lg p-2 transition hover:bg-black/5 disabled:opacity-40"
                disabled={!fitWidth && zoom >= 3}
                onClick={() => {
                  setFitWidth(false)
                  setZoom(current => Math.min(3, current + 0.2))
                }}
                type="button"
              >
                <ZoomIn className="size-4" />
              </button>
              <button className="rounded-lg px-2 py-1.5 text-xs hover:bg-black/5" onClick={() => setFitWidth(true)} type="button">Sesuaikan</button>
            </div>
          )}
          {themes.map(option => {
            const ThemeIcon = option.icon
            return (
              <button
                aria-label={`Tema ${option.label}`}
                aria-pressed={theme === option.id}
                className={`rounded-lg p-2 transition hover:bg-black/5 ${theme === option.id ? 'bg-black/10' : ''}`}
                key={option.id}
                onClick={() => onThemeChange(option.id)}
                title={option.label}
                type="button"
              >
                <ThemeIcon className="size-4" />
              </button>
            )
          })}
          <a
            className="rounded-lg p-2 transition hover:bg-black/5"
            download={asset.name}
            href={asset.url}
            rel="noreferrer"
            target="_blank"
            title="Buka atau unduh file"
          >
            <Download className="size-4" />
          </a>
          <button
            aria-label="Layar penuh"
            className="rounded-lg p-2 transition hover:bg-black/5"
            onClick={() => void toggleFullscreen()}
            type="button"
          >
            <Maximize2 className="size-4" />
          </button>
        </div>
      </header>

      {asset.type === 'pdf' ? (
        <PDFReader asset={asset} key={asset.id} theme={theme} />
      ) : (
        <div className={`flex min-h-[65vh] items-start justify-center overflow-auto p-3 sm:p-5 ${themeStyle.stage}`}>
          {imageError ? (
            <ReaderMessage message="Gambar tidak dapat ditampilkan. Pastikan format file didukung browser." />
          ) : (
            <img
              alt={asset.title}
              className="h-auto shadow-lg"
              onError={() => setImageError(true)}
              src={asset.url}
              style={{
                filter: themeStyle.filter,
                maxWidth: fitWidth ? '100%' : 'none',
                width: fitWidth ? 'auto' : `${zoom * 100}%`,
              }}
            />
          )}
        </div>
      )}
    </section>
  )
}

export default function JournalLibraryPage() {
  const [search, setSearch] = useState('')
  const [selectedId, setSelectedId] = useState(journals[0]?.id ?? '')
  const [readerTheme, setReaderTheme] = useState<ReaderTheme>('light')

  const filteredJournals = useMemo(() => {
    const normalizedSearch = search.trim().toLocaleLowerCase()
    if (!normalizedSearch) return journals
    return journals.filter(journal => journal.title.toLocaleLowerCase().includes(normalizedSearch))
  }, [search])

  const selectedJournal = journals.find(journal => journal.id === selectedId) ?? null

  return (
    <div className="space-y-5">
      <section className="flex flex-wrap items-end justify-between gap-4 rounded-2xl border bg-white p-5 sm:p-6">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-emerald-700">Koleksi dalam project</p>
          <h3 className="mt-1 font-heading text-2xl text-emerald-950 sm:text-3xl">Jurnal &amp; dokumen</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            File berasal dari folder <code className="rounded bg-muted px-1.5 py-0.5 text-xs">src/assets/journals/</code> di project, bukan penyimpanan browser. PDF dibaca dengan viewer khusus; gambar dapat diperbesar.
          </p>
        </div>
        <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-medium text-emerald-900">{journals.length} file tersedia</span>
      </section>

      <section className="grid gap-4 xl:grid-cols-[minmax(230px,300px)_minmax(0,1fr)]">
        <aside className="flex min-h-[65vh] flex-col overflow-hidden rounded-2xl border bg-white">
          <div className="border-b p-3">
            <label className="relative block">
              <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
              <input
                aria-label="Cari jurnal"
                className="h-10 w-full rounded-xl border bg-slate-50 pl-9 pr-3 text-sm outline-none focus:border-emerald-400"
                onChange={event => setSearch(event.target.value)}
                placeholder="Cari nama jurnal..."
                value={search}
              />
            </label>
            <p className="mt-2 px-1 text-xs text-muted-foreground">{filteredJournals.length} file</p>
          </div>
          <div className="min-h-0 flex-1 space-y-1 overflow-y-auto p-2">
            {filteredJournals.length ? filteredJournals.map(journal => {
              const isSelected = journal.id === selectedId
              const JournalIcon = journal.type === 'pdf' ? FileText : Image
              return (
                <button
                  aria-current={isSelected ? 'page' : undefined}
                  className={`flex w-full min-w-0 items-start gap-2 rounded-xl border p-2 text-left transition-colors ${isSelected ? 'border-emerald-200 bg-emerald-50/70' : 'border-transparent hover:bg-muted/60'}`}
                  key={journal.id}
                  onClick={() => setSelectedId(journal.id)}
                  type="button"
                >
                  <span className={`mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg ${journal.type === 'pdf' ? 'bg-rose-100 text-rose-700' : 'bg-sky-100 text-sky-700'}`}>
                    <JournalIcon className="size-4" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <strong className="block break-words text-xs font-medium leading-relaxed text-slate-800">{journal.title}</strong>
                    <small className="mt-1 block text-[10px] uppercase text-slate-500">{journal.extension}</small>
                  </span>
                  {isSelected && <ChevronRight className="mt-1 size-4 shrink-0 text-emerald-700" />}
                </button>
              )
            }) : (
              <div className="px-3 py-10 text-center">
                {search ? <Search className="mx-auto size-5 text-slate-400" /> : <BookOpen className="mx-auto size-5 text-slate-400" />}
                <p className="mt-2 text-sm font-medium">{search ? 'Jurnal tidak ditemukan' : 'Folder jurnal masih kosong'}</p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  {search
                    ? 'Coba kata kunci lain.'
                    : 'Tambahkan PDF atau gambar ke src/assets/journals/, lalu muat ulang aplikasi atau jalankan build kembali.'}
                </p>
              </div>
            )}
          </div>
        </aside>

        <div className="min-w-0 overflow-hidden rounded-2xl border bg-white">
          {selectedJournal ? (
            <JournalReader asset={selectedJournal} key={selectedJournal.id} onThemeChange={setReaderTheme} theme={readerTheme} />
          ) : (
            <div className="flex min-h-[65vh] flex-col items-center justify-center px-6 text-center">
              <div className="flex size-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-800"><FileImage className="size-7" /></div>
              <h3 className="mt-4 font-heading text-xl text-emerald-950">Pilih jurnal untuk dibaca</h3>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
                Letakkan file jurnal pada folder project <code>src/assets/journals/</code>. PDF dan gambar akan muncul di daftar ini.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
