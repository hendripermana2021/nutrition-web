import { useCallback, useEffect, useRef, useState } from 'react'
import {
  Bell,
  BellOff,
  BookOpen,
  Coffee,
  Moon,
  Palette,
  Pause,
  Play,
  RotateCcw,
  Settings2,
  Timer,
  X,
} from 'lucide-react'

type TimerMode = 'focus' | 'shortBreak' | 'longBreak'
type TimerTheme = 'sage' | 'ocean' | 'sunset' | 'midnight'

type TimerSettings = {
  focus: number
  shortBreak: number
  longBreak: number
  longBreakInterval: number
  soundEnabled: boolean
  theme: TimerTheme
}

const STORAGE_KEY = 'ruang-ilmu-pomodoro-settings'

const DEFAULT_SETTINGS: TimerSettings = {
  focus: 25,
  shortBreak: 5,
  longBreak: 15,
  longBreakInterval: 4,
  soundEnabled: true,
  theme: 'sage',
}

const MODES: { id: TimerMode; label: string; compactLabel: string; icon: typeof BookOpen }[] = [
  { id: 'focus', label: 'Waktu belajar', compactLabel: 'Fokus', icon: BookOpen },
  { id: 'shortBreak', label: 'Istirahat singkat', compactLabel: 'Istirahat', icon: Coffee },
  { id: 'longBreak', label: 'Istirahat panjang', compactLabel: 'Panjang', icon: Moon },
]

const THEMES: Record<TimerTheme, {
  label: string
  shell: string
  surface: string
  muted: string
  accent: string
  selected: string
  input: string
  swatch: string
}> = {
  sage: {
    label: 'Sage',
    shell: 'border-emerald-200 bg-white text-slate-900 shadow-emerald-950/10',
    surface: 'border-emerald-100 bg-emerald-50/70',
    muted: 'text-slate-500',
    accent: 'bg-emerald-700 text-white hover:bg-emerald-800',
    selected: 'bg-emerald-100 text-emerald-950',
    input: 'border-emerald-200 bg-white text-slate-900',
    swatch: 'bg-emerald-600',
  },
  ocean: {
    label: 'Ocean',
    shell: 'border-sky-200 bg-sky-50 text-slate-900 shadow-sky-950/10',
    surface: 'border-sky-100 bg-white/80',
    muted: 'text-slate-500',
    accent: 'bg-sky-700 text-white hover:bg-sky-800',
    selected: 'bg-sky-100 text-sky-950',
    input: 'border-sky-200 bg-white text-slate-900',
    swatch: 'bg-sky-600',
  },
  sunset: {
    label: 'Sunset',
    shell: 'border-rose-200 bg-rose-50 text-slate-900 shadow-rose-950/10',
    surface: 'border-rose-100 bg-white/80',
    muted: 'text-slate-500',
    accent: 'bg-rose-700 text-white hover:bg-rose-800',
    selected: 'bg-rose-100 text-rose-950',
    input: 'border-rose-200 bg-white text-slate-900',
    swatch: 'bg-rose-600',
  },
  midnight: {
    label: 'Midnight',
    shell: 'border-slate-700 bg-slate-950 text-slate-50 shadow-slate-950/30',
    surface: 'border-slate-700 bg-slate-900',
    muted: 'text-slate-400',
    accent: 'bg-violet-500 text-white hover:bg-violet-400',
    selected: 'bg-slate-800 text-white',
    input: 'border-slate-700 bg-slate-900 text-slate-50',
    swatch: 'bg-violet-500',
  },
}

function isTimerSettings(value: unknown): value is TimerSettings {
  if (typeof value !== 'object' || value === null) return false
  const settings = value as Record<string, unknown>
  return (
    Number.isInteger(settings.focus) && Number(settings.focus) >= 1 && Number(settings.focus) <= 180 &&
    Number.isInteger(settings.shortBreak) && Number(settings.shortBreak) >= 1 && Number(settings.shortBreak) <= 60 &&
    Number.isInteger(settings.longBreak) && Number(settings.longBreak) >= 1 && Number(settings.longBreak) <= 90 &&
    Number.isInteger(settings.longBreakInterval) && Number(settings.longBreakInterval) >= 2 && Number(settings.longBreakInterval) <= 8 &&
    typeof settings.soundEnabled === 'boolean' &&
    (settings.theme === 'sage' || settings.theme === 'ocean' || settings.theme === 'sunset' || settings.theme === 'midnight')
  )
}

function loadSettings(): TimerSettings {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (!stored) return { ...DEFAULT_SETTINGS }

    const parsed: unknown = JSON.parse(stored)
    if (isTimerSettings(parsed)) return parsed

    console.warn('Ignoring invalid saved Pomodoro settings.')
  } catch (error) {
    console.error('Could not load Pomodoro settings.', error)
  }

  return { ...DEFAULT_SETTINGS }
}

function formatTime(seconds: number) {
  const minutes = Math.floor(seconds / 60).toString().padStart(2, '0')
  const remainder = (seconds % 60).toString().padStart(2, '0')
  return `${minutes}:${remainder}`
}

export function PomodoroTimer({ focusMode = false }: { focusMode?: boolean }) {
  const [settings, setSettings] = useState<TimerSettings>(loadSettings)
  const [mode, setMode] = useState<TimerMode>('focus')
  const [remainingSeconds, setRemainingSeconds] = useState(settings.focus * 60)
  const [isRunning, setIsRunning] = useState(false)
  const [endTime, setEndTime] = useState<number | null>(null)
  const [completedFocusSessions, setCompletedFocusSessions] = useState(0)
  const [isOpen, setIsOpen] = useState(false)
  const [showSettings, setShowSettings] = useState(false)
  const [announcement, setAnnouncement] = useState('')
  const [storageError, setStorageError] = useState('')
  const [alarmError, setAlarmError] = useState('')
  const audioContextRef = useRef<AudioContext | null>(null)

  const theme = THEMES[settings.theme]
  const activeMode = MODES.find((item) => item.id === mode) ?? MODES[0]
  const totalSeconds = settings[mode] * 60
  const progress = totalSeconds > 0 ? ((totalSeconds - remainingSeconds) / totalSeconds) * 100 : 0

  function updateSettings(patch: Partial<TimerSettings>) {
    const updated = { ...settings, ...patch }
    setSettings(updated)
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
      setStorageError('')
    } catch (error) {
      console.error('Could not save Pomodoro settings.', error)
      setStorageError('Preferensi tidak dapat disimpan di perangkat ini.')
    }
  }

  const playAlarm = useCallback(() => {
    if (!settings.soundEnabled) return

    const context = audioContextRef.current
    if (!context) {
      setAlarmError('Aktifkan alarm melalui tombol Mulai agar suara dapat diputar.')
      return
    }

    try {
      const oscillator = context.createOscillator()
      const gain = context.createGain()
      const startAt = context.currentTime
      oscillator.type = 'sine'
      oscillator.frequency.value = 880
      oscillator.connect(gain)
      gain.connect(context.destination)

      for (let beep = 0; beep < 3; beep += 1) {
        const beepStart = startAt + beep * 0.42
        gain.gain.setValueAtTime(0.001, beepStart)
        gain.gain.linearRampToValueAtTime(0.18, beepStart + 0.03)
        gain.gain.setValueAtTime(0.18, beepStart + 0.18)
        gain.gain.linearRampToValueAtTime(0.001, beepStart + 0.27)
      }

      oscillator.start(startAt)
      oscillator.stop(startAt + 1.15)
      setAlarmError('')
    } catch (error) {
      console.error('Could not play the Pomodoro alarm.', error)
      setAlarmError('Alarm suara tidak dapat diputar. Periksa pengaturan suara perangkat.')
    }
  }, [settings.soundEnabled])

  useEffect(() => {
    if (!isRunning || endTime === null) return

    const intervalId = window.setInterval(() => {
      const secondsLeft = Math.max(0, Math.ceil((endTime - Date.now()) / 1000))
      setRemainingSeconds(secondsLeft)

      if (secondsLeft > 0) return
      window.clearInterval(intervalId)
      setIsRunning(false)
      setEndTime(null)

      if (mode === 'focus') {
        const completedSessions = completedFocusSessions + 1
        const nextMode = completedSessions % settings.longBreakInterval === 0 ? 'longBreak' : 'shortBreak'
        const nextDuration = nextMode === 'longBreak' ? settings.longBreak : settings.shortBreak
        setCompletedFocusSessions(completedSessions)
        setMode(nextMode)
        setRemainingSeconds(nextDuration * 60)
        setAnnouncement(
          nextMode === 'longBreak'
            ? 'Waktu belajar selesai. Saatnya istirahat panjang.'
            : 'Waktu belajar selesai. Saatnya istirahat singkat.',
        )
      } else {
        setMode('focus')
        setRemainingSeconds(settings.focus * 60)
        setAnnouncement('Waktu istirahat selesai. Siap untuk sesi belajar berikutnya?')
      }

      playAlarm()
    }, 250)

    return () => window.clearInterval(intervalId)
  }, [
    completedFocusSessions,
    endTime,
    isRunning,
    mode,
    playAlarm,
    settings.focus,
    settings.longBreakInterval,
    settings.longBreak,
    settings.shortBreak,
  ])

  useEffect(() => () => {
    void audioContextRef.current?.close()
  }, [])

  function prepareAlarm() {
    try {
      if (!audioContextRef.current) audioContextRef.current = new window.AudioContext()
      void audioContextRef.current.resume().catch((error: unknown) => {
        console.error('Could not enable the Pomodoro alarm.', error)
        setAlarmError('Suara alarm tidak dapat diaktifkan. Periksa izin suara browser.')
      })
      setAlarmError('')
    } catch (error) {
      console.error('Could not initialize the Pomodoro alarm.', error)
      setAlarmError('Browser ini tidak mendukung alarm suara.')
    }
  }

  function startTimer() {
    if (settings.soundEnabled) prepareAlarm()
    const seconds = remainingSeconds > 0 ? remainingSeconds : settings[mode] * 60
    setRemainingSeconds(seconds)
    setEndTime(Date.now() + seconds * 1000)
    setIsRunning(true)
    setAnnouncement('')
  }

  function pauseTimer() {
    if (endTime !== null) {
      setRemainingSeconds(Math.max(0, Math.ceil((endTime - Date.now()) / 1000)))
    }
    setEndTime(null)
    setIsRunning(false)
  }

  function resetTimer() {
    setIsRunning(false)
    setEndTime(null)
    setRemainingSeconds(settings[mode] * 60)
    setAnnouncement('')
  }

  function selectMode(nextMode: TimerMode) {
    setMode(nextMode)
    setIsRunning(false)
    setEndTime(null)
    setRemainingSeconds(settings[nextMode] * 60)
    setAnnouncement('')
  }

  function updateDuration(key: TimerMode, value: number) {
    const maximum = key === 'focus' ? 180 : key === 'shortBreak' ? 60 : 90
    if (!Number.isInteger(value) || value < 1 || value > maximum) return

    updateSettings({ [key]: value })
    if (!isRunning && mode === key) setRemainingSeconds(value * 60)
  }

  function toggleSound() {
    const enabled = !settings.soundEnabled
    updateSettings({ soundEnabled: enabled })
    setAlarmError('')
    if (enabled) prepareAlarm()
  }

  return (
    <div className={`fixed z-50 ${focusMode ? 'bottom-3 right-3 sm:bottom-6 sm:right-6' : 'right-3 top-20 sm:right-6'}`} aria-label="Pomodoro timer">
      {!isOpen ? (
        <button
          aria-label={`Buka timer Pomodoro, ${formatTime(remainingSeconds)} tersisa`}
          className={`flex max-w-[calc(100vw-1.5rem)] items-center gap-2 rounded-full border px-3 py-2 text-sm font-semibold shadow-lg transition hover:-translate-y-0.5 ${theme.shell}`}
          onClick={() => setIsOpen(true)}
          type="button"
        >
          <Timer className="size-4 shrink-0" />
          <span>Pomodoro</span>
          <span className="font-mono tabular-nums">{formatTime(remainingSeconds)}</span>
          {isRunning && <span className={`size-2 animate-pulse rounded-full ${settings.theme === 'midnight' ? 'bg-violet-400' : 'bg-emerald-500'}`} />}
        </button>
      ) : (
        <section
          aria-label="Timer Pomodoro"
          className={`w-[calc(100vw-1.5rem)] max-w-[22rem] overflow-x-hidden rounded-2xl border shadow-2xl ${focusMode ? 'max-h-[calc(100dvh-1.5rem)] overflow-y-auto' : ''} ${theme.shell}`}
        >
          <div className="flex items-center justify-between gap-3 px-4 pb-2 pt-3">
            <div className="flex min-w-0 items-center gap-2">
              <span className={`flex size-8 shrink-0 items-center justify-center rounded-lg ${theme.surface}`}>
                <Timer className="size-4" />
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold">Pomodoro</p>
                <p className={`truncate text-[11px] ${theme.muted}`}>{activeMode.label}</p>
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-1">
              <button
                aria-label={showSettings ? 'Tutup pengaturan timer' : 'Buka pengaturan timer'}
                aria-pressed={showSettings}
                className={`flex size-9 items-center justify-center rounded-lg transition ${showSettings ? theme.selected : 'hover:bg-black/5'}`}
                onClick={() => setShowSettings((visible) => !visible)}
                type="button"
              >
                <Settings2 className="size-4" />
              </button>
              <button
                aria-label="Sembunyikan timer"
                className="flex size-9 items-center justify-center rounded-lg transition hover:bg-black/5"
                onClick={() => setIsOpen(false)}
                type="button"
              >
                <X className="size-4" />
              </button>
            </div>
          </div>

          <div className="px-4 pb-4">
            <div className="grid grid-cols-3 gap-1 rounded-xl p-1">
              {MODES.map((item) => {
                const Icon = item.icon
                return (
                  <button
                    aria-pressed={mode === item.id}
                    className={`flex min-w-0 items-center justify-center gap-1 rounded-lg px-1.5 py-2 text-[11px] font-medium transition sm:gap-1.5 ${mode === item.id ? theme.selected : `${theme.muted} hover:bg-black/5`}`}
                    key={item.id}
                    onClick={() => selectMode(item.id)}
                    type="button"
                  >
                    <Icon className="size-3.5 shrink-0" />
                    <span className="truncate">{item.compactLabel}</span>
                  </button>
                )
              })}
            </div>

            <div className="py-3 text-center">
              <p aria-live="off" className="font-mono text-5xl font-semibold tracking-tight tabular-nums sm:text-6xl">
                {formatTime(remainingSeconds)}
              </p>
              <div className={`mt-3 h-1.5 overflow-hidden rounded-full ${settings.theme === 'midnight' ? 'bg-slate-800' : 'bg-black/5'}`}>
                <div
                  className={`h-full rounded-full transition-[width] duration-300 ${settings.theme === 'midnight' ? 'bg-violet-400' : settings.theme === 'ocean' ? 'bg-sky-600' : settings.theme === 'sunset' ? 'bg-rose-600' : 'bg-emerald-600'}`}
                  style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
                />
              </div>
              <p className={`mt-2 text-xs ${theme.muted}`}>
                {mode === 'focus'
                  ? `Sesi fokus ${completedFocusSessions + 1} · istirahat panjang setiap ${settings.longBreakInterval} sesi`
                  : 'Istirahat sejenak sebelum melanjutkan belajar'}
              </p>
            </div>

            <div className="flex items-center justify-center gap-2">
              <button
                className={`inline-flex h-10 min-w-32 items-center justify-center gap-2 rounded-xl px-4 text-sm font-semibold transition ${theme.accent}`}
                onClick={isRunning ? pauseTimer : startTimer}
                type="button"
              >
                {isRunning ? <Pause className="size-4" /> : <Play className="size-4" />}
                {isRunning ? 'Jeda' : 'Mulai'}
              </button>
              <button
                aria-label="Atur ulang timer"
                className={`flex size-10 items-center justify-center rounded-xl border transition hover:bg-black/5 ${theme.surface}`}
                onClick={resetTimer}
                type="button"
              >
                <RotateCcw className="size-4" />
              </button>
            </div>

            <div aria-live="polite" className="sr-only">{announcement}</div>
            {announcement && (
              <p className={`mt-3 rounded-lg px-3 py-2 text-center text-xs ${theme.surface}`} role="status">
                {announcement}
              </p>
            )}
            {alarmError && <p className="mt-2 text-center text-xs text-amber-700" role="status">{alarmError}</p>}

            {showSettings && (
              <div className={`mt-4 space-y-3 border-t pt-3 ${settings.theme === 'midnight' ? 'border-slate-700' : 'border-black/10'}`}>
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-semibold">Durasi sesi (menit)</h3>
                  <button
                    aria-pressed={settings.soundEnabled}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-[11px] font-medium transition ${settings.soundEnabled ? theme.selected : theme.muted}`}
                    onClick={toggleSound}
                    type="button"
                  >
                    {settings.soundEnabled ? <Bell className="size-3.5" /> : <BellOff className="size-3.5" />}
                    Alarm {settings.soundEnabled ? 'aktif' : 'mati'}
                  </button>
                </div>

                {([
                  ['focus', 'Belajar', 180],
                  ['shortBreak', 'Istirahat singkat', 60],
                  ['longBreak', 'Istirahat panjang', 90],
                ] as const).map(([key, label, maximum]) => (
                  <label className="flex items-center justify-between gap-3 text-xs" key={key}>
                    <span className={theme.muted}>{label}</span>
                    <input
                      aria-label={`${label} dalam menit`}
                      className={`h-8 w-20 rounded-lg border px-2 text-right text-sm tabular-nums outline-none focus:ring-2 ${theme.input}`}
                      max={maximum}
                      min={1}
                      onChange={(event) => updateDuration(key, Number(event.target.value))}
                      type="number"
                      value={settings[key]}
                    />
                  </label>
                ))}

                <label className="flex items-center justify-between gap-3 text-xs">
                  <span className={theme.muted}>Istirahat panjang setiap</span>
                  <span className="flex items-center gap-2">
                    <input
                      aria-label="Jumlah sesi belajar sebelum istirahat panjang"
                      className={`h-8 w-16 rounded-lg border px-2 text-right text-sm tabular-nums outline-none focus:ring-2 ${theme.input}`}
                      max={8}
                      min={2}
                      onChange={(event) => {
                        const value = Number(event.target.value)
                        if (Number.isInteger(value) && value >= 2 && value <= 8) {
                          updateSettings({ longBreakInterval: value })
                        }
                      }}
                      type="number"
                      value={settings.longBreakInterval}
                    />
                    <span className={theme.muted}>sesi</span>
                  </span>
                </label>

                <div>
                  <p className={`mb-2 flex items-center gap-1.5 text-xs ${theme.muted}`}><Palette className="size-3.5" /> Tema timer</p>
                  <div className="grid grid-cols-4 gap-1.5">
                    {(Object.keys(THEMES) as TimerTheme[]).map((themeName) => (
                      <button
                        aria-label={`Tema ${THEMES[themeName].label}`}
                        aria-pressed={settings.theme === themeName}
                        className={`flex items-center justify-center gap-1.5 rounded-lg border px-1.5 py-2 text-[10px] font-medium transition ${settings.theme === themeName ? theme.selected : `${theme.surface} ${theme.muted}`}`}
                        key={themeName}
                        onClick={() => updateSettings({ theme: themeName })}
                        type="button"
                      >
                        <span className={`size-2.5 rounded-full ${THEMES[themeName].swatch}`} />
                        {THEMES[themeName].label}
                      </button>
                    ))}
                  </div>
                </div>
                {storageError && <p className="text-xs text-amber-700" role="alert">{storageError}</p>}
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  )
}
