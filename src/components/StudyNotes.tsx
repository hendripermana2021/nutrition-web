import { useEffect, useRef, useState } from 'react'
import {
  ArrowUpRight,
  BookOpen,
  Check,
  NotebookPen,
  Palette,
  Pencil,
  Plus,
  Search,
  Trash2,
  X,
} from 'lucide-react'

type NoteTheme = 'sage' | 'amber' | 'rose' | 'sky' | 'lavender'
type PanelView = 'list' | 'compose'

type StudyNote = {
  id: string
  moduleId: string
  moduleTitle: string
  topic: string
  quote: string
  anchorIndex?: number
  body: string
  theme: NoteTheme
  createdAt: number
  updatedAt: number
}

type TextSelection = {
  quote: string
  anchorIndex: number
  top: number
  left: number
}

type NotePreview = {
  notes: StudyNote[]
  top: number
  left: number
  expandedNoteId: string | null
  pageKey: string
}

type StudyNotesProps = {
  activePageKey: string
  onNavigate: (note: StudyNote) => void
}

const STORAGE_KEY = 'ruang-ilmu-study-notes'
const THEMES: { id: NoteTheme; label: string; card: string; swatch: string; accent: string; highlight: string }[] = [
  { id: 'sage', label: 'Sage', card: 'border-emerald-200 bg-emerald-50/90', swatch: 'bg-emerald-400', accent: 'text-emerald-800', highlight: 'rgb(167 243 208 / 38%)' },
  { id: 'amber', label: 'Amber', card: 'border-amber-200 bg-amber-50/90', swatch: 'bg-amber-400', accent: 'text-amber-800', highlight: 'rgb(253 230 138 / 42%)' },
  { id: 'rose', label: 'Rose', card: 'border-rose-200 bg-rose-50/90', swatch: 'bg-rose-400', accent: 'text-rose-800', highlight: 'rgb(253 164 175 / 30%)' },
  { id: 'sky', label: 'Sky', card: 'border-sky-200 bg-sky-50/90', swatch: 'bg-sky-400', accent: 'text-sky-800', highlight: 'rgb(125 211 252 / 32%)' },
  { id: 'lavender', label: 'Lavender', card: 'border-violet-200 bg-violet-50/90', swatch: 'bg-violet-400', accent: 'text-violet-800', highlight: 'rgb(196 181 253 / 32%)' },
]

const NOTE_ANCHOR_SELECTOR = 'p, li, h1, h2, h3, h4, blockquote, td, th, dt, dd'

function isNoteTheme(value: unknown): value is NoteTheme {
  return THEMES.some(theme => theme.id === value)
}

function isStudyNote(value: unknown): value is StudyNote {
  if (!value || typeof value !== 'object') return false
  const note = value as Record<string, unknown>
  return typeof note.id === 'string'
    && typeof note.moduleId === 'string'
    && typeof note.moduleTitle === 'string'
    && typeof note.topic === 'string'
    && typeof note.quote === 'string'
    && (note.anchorIndex === undefined || typeof note.anchorIndex === 'number')
    && typeof note.body === 'string'
    && isNoteTheme(note.theme)
    && typeof note.createdAt === 'number'
    && typeof note.updatedAt === 'number'
}

function normalizeText(value: string) {
  return value.replace(/\s+/g, ' ').trim()
}

function findQuoteTargets(root: HTMLElement, quote: string) {
  const normalizedQuote = normalizeText(quote)
  return [...root.querySelectorAll<HTMLElement>(NOTE_ANCHOR_SELECTOR)]
    .filter(element => normalizeText(element.textContent ?? '').includes(normalizedQuote))
    .sort((a, b) => normalizeText(a.textContent ?? '').length - normalizeText(b.textContent ?? '').length)
}

function readStoredNotes() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (!saved) return { notes: [] as StudyNote[], error: '' }
    const parsed: unknown = JSON.parse(saved)
    if (!Array.isArray(parsed)) throw new Error('Format catatan tidak valid.')
    return { notes: parsed.filter(isStudyNote), error: '' }
  } catch (error) {
    console.error('[StudyNotes] Gagal memuat catatan:', error)
    return {
      notes: [] as StudyNote[],
      error: 'Catatan lokal tidak dapat dibaca. Penyimpanan browser mungkin dinonaktifkan.',
    }
  }
}

function createNoteId() {
  return typeof crypto.randomUUID === 'function'
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2)}`
}

function StudyNotes({ activePageKey, onNavigate }: StudyNotesProps) {
  const [initialNotes] = useState(readStoredNotes)
  const [notes, setNotes] = useState(initialNotes.notes)
  const [storageError, setStorageError] = useState(initialNotes.error)
  const [isOpen, setIsOpen] = useState(false)
  const [view, setView] = useState<PanelView>('list')
  const [search, setSearch] = useState('')
  const [selection, setSelection] = useState<TextSelection | null>(null)
  const [notePreview, setNotePreview] = useState<NotePreview | null>(null)
  const previewHideTimer = useRef<number | null>(null)
  const [quote, setQuote] = useState('')
  const [body, setBody] = useState('')
  const [theme, setTheme] = useState<NoteTheme>('sage')
  const [editingId, setEditingId] = useState<string | null>(null)
  const [pendingJump, setPendingJump] = useState<StudyNote | null>(null)

  function persistNotes(nextNotes: StudyNote[]) {
    setNotes(nextNotes)
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextNotes))
      setStorageError('')
    } catch (error) {
      console.error('[StudyNotes] Gagal menyimpan catatan:', error)
      setStorageError('Perubahan catatan belum tersimpan. Periksa ruang penyimpanan browser.')
    }
  }

  useEffect(() => {
    const lessonElement = document.getElementById('lesson-content')
    if (!lessonElement) return
    const lessonRoot: HTMLElement = lessonElement
    let anchorNotes = new Map<HTMLElement, StudyNote[]>()

    function updateAnchors() {
      const nextAnchors = new Map<HTMLElement, StudyNote[]>()
      notes
        .filter(note => note.quote && `${note.moduleId}::${note.topic}` === activePageKey)
        .forEach(note => {
          const matches = findQuoteTargets(lessonRoot, note.quote)
          const target = matches[note.anchorIndex ?? 0] ?? matches[0]
          if (!target) return
          nextAnchors.set(target, [...(nextAnchors.get(target) ?? []), note])
        })

      anchorNotes.forEach((_, element) => {
        if (!nextAnchors.has(element)) {
          element.classList.remove('study-note-anchored')
          element.style.removeProperty('--study-note-highlight')
        }
      })
      nextAnchors.forEach((targetNotes, element) => {
        const themeDetails = THEMES.find(item => item.id === targetNotes[0].theme) ?? THEMES[0]
        element.classList.add('study-note-anchored')
        element.style.setProperty('--study-note-highlight', themeDetails.highlight)
      })
      anchorNotes = nextAnchors
    }

    function findAnchor(target: EventTarget | null) {
      if (!(target instanceof Element)) return null
      const anchor = target.closest<HTMLElement>('.study-note-anchored')
      return anchor && lessonRoot.contains(anchor) ? anchor : null
    }

    function placePreview(target: HTMLElement, expanded: boolean) {
      const targetNotes = anchorNotes.get(target)
      if (!targetNotes?.length) return
      if (previewHideTimer.current !== null) window.clearTimeout(previewHideTimer.current)
      const rect = target.getBoundingClientRect()
      const width = Math.min(320, window.innerWidth - 24)
      const left = Math.max(12, Math.min(window.innerWidth - width - 12, rect.left))
      const top = rect.bottom + 8 + 180 < window.innerHeight
        ? rect.bottom + 8
        : Math.max(12, rect.top - 180)
      setNotePreview({
        notes: targetNotes,
        top,
        left,
        expandedNoteId: expanded ? targetNotes[0].id : null,
        pageKey: activePageKey,
      })
    }

    function handlePointerOver(event: PointerEvent) {
      const anchor = findAnchor(event.target)
      if (!anchor || (event.relatedTarget instanceof Node && anchor.contains(event.relatedTarget))) return
      placePreview(anchor, false)
    }

    function handlePointerOut(event: PointerEvent) {
      const anchor = findAnchor(event.target)
      if (!anchor || (event.relatedTarget instanceof Node && anchor.contains(event.relatedTarget))) return
      previewHideTimer.current = window.setTimeout(() => setNotePreview(null), 180)
    }

    function handleClick(event: MouseEvent) {
      const target = event.target
      if (!(target instanceof Element) || target.closest('a, button, input, textarea, select')) return
      const anchor = findAnchor(target)
      if (anchor) placePreview(anchor, true)
    }

    updateAnchors()
    const observer = new MutationObserver(updateAnchors)
    observer.observe(lessonRoot, { childList: true, subtree: true })
    lessonRoot.addEventListener('pointerover', handlePointerOver)
    lessonRoot.addEventListener('pointerout', handlePointerOut)
    lessonRoot.addEventListener('click', handleClick)

    return () => {
      observer.disconnect()
      lessonRoot.removeEventListener('pointerover', handlePointerOver)
      lessonRoot.removeEventListener('pointerout', handlePointerOut)
      lessonRoot.removeEventListener('click', handleClick)
      anchorNotes.forEach((_, element) => {
        element.classList.remove('study-note-anchored')
        element.style.removeProperty('--study-note-highlight')
      })
      if (previewHideTimer.current !== null) window.clearTimeout(previewHideTimer.current)
    }
  }, [activePageKey, notes])

  useEffect(() => {
    function updateSelection() {
      const selected = window.getSelection()
      const text = selected?.toString().trim() ?? ''
      const range = selected?.rangeCount ? selected.getRangeAt(0) : null
      const lesson = document.getElementById('lesson-content')
      if (!text || text.length > 2000 || !range || !lesson || !lesson.contains(range.commonAncestorContainer)) {
        setSelection(null)
        return
      }
      const rect = range.getBoundingClientRect()
      const matchingTargets = findQuoteTargets(lesson, text)
      const closestTarget = range.startContainer.parentElement?.closest<HTMLElement>(NOTE_ANCHOR_SELECTOR)
      const anchorIndex = closestTarget ? matchingTargets.indexOf(closestTarget) : -1
      setSelection({
        quote: text,
        anchorIndex: anchorIndex >= 0 ? anchorIndex : 0,
        top: Math.max(12, rect.top - 44),
        left: Math.max(12, Math.min(window.innerWidth - 150, rect.left + rect.width / 2 - 68)),
      })
    }
    document.addEventListener('selectionchange', updateSelection)
    return () => document.removeEventListener('selectionchange', updateSelection)
  }, [])

  useEffect(() => {
    if (!pendingJump || activePageKey !== `${pendingJump.moduleId}::${pendingJump.topic}`) return
    const jump = pendingJump
    let attempts = 0
    let frame = 0
    let cancelled = false

    function findQuote() {
      if (cancelled) return
      attempts += 1
      const lesson = document.getElementById('lesson-content')
      const targetText = normalizeText(jump.quote)
      const target = lesson && findQuoteTargets(lesson, targetText)[jump.anchorIndex ?? 0]

      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'center' })
        target.classList.add('study-note-jump')
        window.setTimeout(() => target.classList.remove('study-note-jump'), 1800)
        setPendingJump(null)
        return
      }
      if (attempts < 90) frame = window.requestAnimationFrame(findQuote)
      else setPendingJump(null)
    }

    frame = window.requestAnimationFrame(findQuote)
    return () => {
      cancelled = true
      window.cancelAnimationFrame(frame)
    }
  }, [activePageKey, pendingJump])

  const filteredNotes = notes
    .filter(note => `${note.moduleTitle} ${note.topic} ${note.quote} ${note.body}`.toLocaleLowerCase().includes(search.trim().toLocaleLowerCase()))
    .sort((a, b) => b.updatedAt - a.updatedAt)

  function startNewNote() {
    if (!selection) return
    setQuote(selection.quote)
    setBody('')
    setTheme('sage')
    setEditingId(null)
    setView('compose')
    setIsOpen(true)
  }

  function editNote(note: StudyNote) {
    setQuote(note.quote)
    setBody(note.body)
    setTheme(note.theme)
    setEditingId(note.id)
    setView('compose')
  }

  function saveNote() {
    const trimmedBody = body.trim()
    if (!trimmedBody) return
    const now = Date.now()
    if (editingId) {
      persistNotes(notes.map(note => note.id === editingId
        ? { ...note, body: trimmedBody, theme, updatedAt: now }
        : note))
    } else {
      const lesson = document.getElementById('lesson-content')
      const moduleHeading = lesson?.querySelector('h2')?.textContent?.trim() ?? 'Materi'
      const pageParts = activePageKey.split('::')
      const moduleId = pageParts[0] ?? ''
      const topic = pageParts.slice(1).join('::')
      persistNotes([{
        id: createNoteId(),
        moduleId,
        moduleTitle: moduleHeading,
        topic,
        quote,
        anchorIndex: selection?.anchorIndex ?? 0,
        body: trimmedBody,
        theme,
        createdAt: now,
        updatedAt: now,
      }, ...notes])
    }
    setView('list')
    setEditingId(null)
    setSelection(null)
    window.getSelection()?.removeAllRanges()
  }

  function openNote(note: StudyNote) {
    setPendingJump(note)
    setIsOpen(false)
    setSelection(null)
    window.getSelection()?.removeAllRanges()
    onNavigate(note)
  }

  function deleteNote(noteId: string) {
    persistNotes(notes.filter(note => note.id !== noteId))
  }

  const selectedTheme = THEMES.find(item => item.id === theme) ?? THEMES[0]
  const previewNotes = notePreview?.notes
    .map(previewNote => notes.find(note => note.id === previewNote.id))
    .filter((note): note is StudyNote => note !== undefined) ?? []

  return (
    <>
      {selection && !isOpen && (
        <button
          data-focus-hidden
          className="fixed z-[60] inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-white px-3 py-2 text-xs font-semibold text-emerald-900 shadow-lg"
          onClick={startNewNote}
          onMouseDown={event => event.preventDefault()}
          style={{ top: selection.top, left: selection.left }}
          type="button"
        >
          <Plus className="size-3.5" /> Catat
        </button>
      )}

      {notePreview?.pageKey === activePageKey && previewNotes.length > 0 && (
        <aside
          aria-label="Catatan pada materi"
          data-focus-hidden
          className="fixed z-[70] max-h-[min(45vh,280px)] w-[min(320px,calc(100vw-24px))] space-y-2 overflow-y-auto rounded-xl border border-slate-200 bg-white p-3 text-slate-800 shadow-xl shadow-slate-900/15"
          onPointerEnter={() => {
            if (previewHideTimer.current !== null) window.clearTimeout(previewHideTimer.current)
          }}
          onPointerLeave={() => {
            previewHideTimer.current = window.setTimeout(() => setNotePreview(null), 180)
          }}
          style={{ top: notePreview.top, left: notePreview.left }}
        >
          {previewNotes.map(note => {
            const noteTheme = THEMES.find(item => item.id === note.theme) ?? THEMES[0]
            const expanded = notePreview.expandedNoteId === note.id
            const canExpand = note.body.length > 120 || note.body.split('\n').length > 2
            return (
              <article className={`rounded-lg border p-3 ${noteTheme.card}`} key={note.id}>
                <p className={`text-[11px] font-semibold ${noteTheme.accent}`}>{note.moduleTitle} · {note.topic}</p>
                <p className={`mt-1 whitespace-pre-wrap text-sm leading-relaxed text-slate-800 ${expanded ? '' : 'line-clamp-2'}`}>{note.body}</p>
                {canExpand && (
                  <button
                    className={`mt-2 text-xs font-semibold underline underline-offset-2 ${noteTheme.accent}`}
                    onClick={() => setNotePreview(current => current ? {
                      ...current,
                      expandedNoteId: expanded ? null : note.id,
                    } : current)}
                    type="button"
                  >
                    {expanded ? 'Tampilkan lebih sedikit' : 'Tampilkan selengkapnya'}
                  </button>
                )}
              </article>
            )
          })}
        </aside>
      )}

      {isOpen && (
        <section
          aria-label="Catatan belajar"
          data-focus-hidden
          className="fixed bottom-20 right-3 z-50 flex max-h-[min(74vh,620px)] w-[min(380px,calc(100vw-24px))] flex-col overflow-hidden rounded-2xl border border-emerald-100 bg-white text-slate-800 shadow-xl shadow-slate-900/15 sm:bottom-6 sm:right-6"
        >
          <header className="flex items-center gap-3 border-b border-emerald-100 px-4 py-3">
            <span className="flex size-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-800"><NotebookPen className="size-4" /></span>
            <div className="min-w-0 flex-1">
              <h2 className="text-sm font-semibold">Catatan belajar</h2>
              <p className="text-xs text-slate-500">{notes.length} catatan · tersimpan di perangkat ini</p>
            </div>
            {view === 'compose' && (
              <button aria-label="Kembali ke daftar catatan" className="rounded-lg p-2 text-slate-500 hover:bg-slate-100" onClick={() => setView('list')} type="button">
                <BookOpen className="size-4" />
              </button>
            )}
            <button aria-label="Minimalkan catatan" className="rounded-lg p-2 text-slate-500 hover:bg-slate-100" onClick={() => setIsOpen(false)} type="button">
              <X className="size-4" />
            </button>
          </header>

          {storageError && <p className="mx-3 mt-3 rounded-lg bg-rose-50 px-3 py-2 text-xs text-rose-800" role="alert">{storageError}</p>}

          {view === 'list' ? (
            <>
              <div className="flex items-center gap-2 border-b px-3 py-3">
                <label className="relative min-w-0 flex-1">
                  <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
                  <input
                    aria-label="Cari catatan"
                    className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 pl-9 pr-3 text-sm outline-none focus:border-emerald-400"
                    onChange={event => setSearch(event.target.value)}
                    placeholder="Cari catatan atau materi..."
                    value={search}
                  />
                </label>
                <button
                  className="inline-flex h-10 shrink-0 items-center gap-1 rounded-xl bg-emerald-800 px-3 text-xs font-semibold text-white hover:bg-emerald-900"
                  onClick={() => {
                    if (selection) startNewNote()
                    else {
                      setQuote('')
                      setBody('')
                      setTheme('sage')
                      setEditingId(null)
                      setView('compose')
                    }
                  }}
                  type="button"
                >
                  <Plus className="size-4" /> Baru
                </button>
              </div>
              <div className="min-h-0 flex-1 space-y-2 overflow-y-auto p-3">
                {filteredNotes.length === 0 ? (
                  <div className="rounded-xl border border-dashed p-5 text-center">
                    <NotebookPen className="mx-auto size-5 text-slate-400" />
                    <p className="mt-2 text-sm font-medium">{notes.length ? 'Tidak ada catatan yang cocok' : 'Belum ada catatan'}</p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-500">Pilih teks pada materi lalu tekan “Catat”, atau buat catatan bebas.</p>
                  </div>
                ) : filteredNotes.map(note => {
                  const noteTheme = THEMES.find(item => item.id === note.theme) ?? THEMES[0]
                  return (
                    <article className={`rounded-xl border p-3 ${noteTheme.card}`} key={note.id}>
                      <div className="flex items-start gap-2">
                        <button className="min-w-0 flex-1 text-left" onClick={() => openNote(note)} type="button">
                          <span className={`block truncate text-[11px] font-semibold ${noteTheme.accent}`}>{note.moduleTitle} · {note.topic}</span>
                          {note.quote && <span className="mt-1 line-clamp-2 block border-l-2 border-current/20 pl-2 text-xs italic text-slate-600">“{note.quote}”</span>}
                          <span className="mt-2 block whitespace-pre-wrap text-sm leading-relaxed text-slate-800">{note.body}</span>
                        </button>
                        <div className="flex shrink-0 items-center">
                          <button aria-label="Buka materi terkait" className="rounded-lg p-1.5 text-slate-500 hover:bg-white/70" onClick={() => openNote(note)} type="button"><ArrowUpRight className="size-4" /></button>
                          <button aria-label="Edit catatan" className="rounded-lg p-1.5 text-slate-500 hover:bg-white/70" onClick={() => editNote(note)} type="button"><Pencil className="size-3.5" /></button>
                          <button aria-label="Hapus catatan" className="rounded-lg p-1.5 text-slate-500 hover:bg-white/70" onClick={() => deleteNote(note.id)} type="button"><Trash2 className="size-3.5" /></button>
                        </div>
                      </div>
                    </article>
                  )
                })}
              </div>
            </>
          ) : (
            <div className="space-y-3 overflow-y-auto p-4">
              {quote ? (
                <blockquote className="max-h-24 overflow-y-auto rounded-xl border-l-2 border-emerald-500 bg-emerald-50/70 px-3 py-2 text-xs leading-relaxed text-slate-600">
                  “{quote}”
                </blockquote>
              ) : (
                <p className="text-xs leading-relaxed text-slate-500">Catatan bebas ini akan ditautkan ke materi yang sedang dibuka.</p>
              )}
              <label className="block text-xs font-medium text-slate-600" htmlFor="study-note-body">Catatanmu</label>
              <textarea
                autoFocus
                className="min-h-28 w-full resize-y rounded-xl border border-slate-200 bg-white p-3 text-sm leading-relaxed outline-none focus:border-emerald-400"
                id="study-note-body"
                onChange={event => setBody(event.target.value)}
                placeholder="Tulis pemahaman, pertanyaan, atau pengingat..."
                value={body}
              />
              <div>
                <p className="mb-2 flex items-center gap-1.5 text-xs font-medium text-slate-600"><Palette className="size-3.5" /> Tema catatan</p>
                <div className="flex gap-2">
                  {THEMES.map(item => (
                    <button
                      aria-label={item.label}
                      aria-pressed={theme === item.id}
                      className={`flex size-8 items-center justify-center rounded-full ${item.swatch} ${theme === item.id ? 'ring-2 ring-slate-700 ring-offset-2' : ''}`}
                      key={item.id}
                      onClick={() => setTheme(item.id)}
                      title={item.label}
                      type="button"
                    >
                      {theme === item.id && <Check className="size-4 text-white" />}
                    </button>
                  ))}
                </div>
                <span className="sr-only">Tema terpilih: {selectedTheme.label}</span>
              </div>
              <div className="flex justify-end gap-2 pt-1">
                <button className="rounded-lg px-3 py-2 text-sm text-slate-600 hover:bg-slate-100" onClick={() => setView('list')} type="button">Batal</button>
                <button
                  className="rounded-lg bg-emerald-800 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-900 disabled:cursor-not-allowed disabled:opacity-50"
                  disabled={!body.trim()}
                  onClick={saveNote}
                  type="button"
                >
                  {editingId ? 'Simpan perubahan' : 'Simpan catatan'}
                </button>
              </div>
            </div>
          )}
        </section>
      )}

      <button
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Minimalkan catatan' : `Buka catatan belajar${notes.length ? `, ${notes.length} catatan` : ''}`}
        data-focus-hidden
        className="fixed bottom-4 right-4 z-40 flex size-12 items-center justify-center rounded-full border border-emerald-200 bg-white text-emerald-900 shadow-md transition hover:-translate-y-0.5 hover:shadow-lg sm:bottom-6 sm:right-6"
        onClick={() => setIsOpen(open => !open)}
        type="button"
      >
        {isOpen ? <X className="size-5" /> : <NotebookPen className="size-5" />}
        {notes.length > 0 && !isOpen && <span className="absolute -right-1 -top-1 flex min-w-5 items-center justify-center rounded-full bg-emerald-800 px-1 text-[10px] font-semibold text-white">{notes.length > 99 ? '99+' : notes.length}</span>}
      </button>
    </>
  )
}

export { type StudyNote, StudyNotes }
