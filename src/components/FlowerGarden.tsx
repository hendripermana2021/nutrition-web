import { useEffect, useId, useRef, useState } from 'react'
import { Flower2, Minus, Plus, Settings2, Sparkles, X } from 'lucide-react'

type FlowerId = 'dahlia' | 'tulip' | 'sunflower' | 'lavender' | 'cosmos' | 'sakura'
type Blossom = 'round' | 'cup' | 'sun' | 'spike' | 'cosmos' | 'cluster'

type FlowerDesign = {
  id: FlowerId
  name: string
  meaning: string
  petal: string
  petalLight: string
  petalShade: string
  center: string
  centerLight: string
  stem: string
  leaf: string
  blossom: Blossom
  petals: number
}

type GardenFlower = { id: FlowerId; waterCount: number }
type GardenMessage = { flowerId: FlowerId; text: string; token: number }

const STORAGE_KEY = 'ruang-ilmu-flower-garden'
const DEFAULT_GARDEN: GardenFlower[] = [
  { id: 'dahlia', waterCount: 0 },
  { id: 'tulip', waterCount: 0 },
]

const FLOWERS: FlowerDesign[] = [
  {
    id: 'dahlia',
    name: 'Dahlia',
    meaning: 'bunga yang anggun',
    petal: '#d5688d',
    petalLight: '#f5aec1',
    petalShade: '#a94470',
    center: '#80502e',
    centerLight: '#e9b65d',
    stem: '#538457',
    leaf: '#78a96c',
    blossom: 'round',
    petals: 12,
  },
  {
    id: 'tulip',
    name: 'Tulip',
    meaning: 'awal yang baru',
    petal: '#dc6876',
    petalLight: '#ffb2a1',
    petalShade: '#a73f63',
    center: '#f2ce79',
    centerLight: '#fff1bb',
    stem: '#51865e',
    leaf: '#82ae70',
    blossom: 'cup',
    petals: 6,
  },
  {
    id: 'sunflower',
    name: 'Matahari',
    meaning: 'hangat dan ceria',
    petal: '#e9a934',
    petalLight: '#ffda72',
    petalShade: '#c87927',
    center: '#68452b',
    centerLight: '#ae7137',
    stem: '#56804e',
    leaf: '#86a85e',
    blossom: 'sun',
    petals: 14,
  },
  {
    id: 'lavender',
    name: 'Lavender',
    meaning: 'tenang dan lembut',
    petal: '#8b72c7',
    petalLight: '#c3afe9',
    petalShade: '#6651a0',
    center: '#d9c5ed',
    centerLight: '#f6eafa',
    stem: '#62815d',
    leaf: '#91a978',
    blossom: 'spike',
    petals: 7,
  },
  {
    id: 'cosmos',
    name: 'Cosmos',
    meaning: 'keindahan sederhana',
    petal: '#e58aab',
    petalLight: '#ffd0dd',
    petalShade: '#c45e88',
    center: '#dfad4e',
    centerLight: '#ffe49a',
    stem: '#5c9167',
    leaf: '#8eb87b',
    blossom: 'cosmos',
    petals: 8,
  },
  {
    id: 'sakura',
    name: 'Sakura',
    meaning: 'momen yang berharga',
    petal: '#eea0b7',
    petalLight: '#ffe0e8',
    petalShade: '#ce7896',
    center: '#d58c60',
    centerLight: '#ffe0a2',
    stem: '#78624f',
    leaf: '#9cad78',
    blossom: 'cluster',
    petals: 5,
  },
]

function isFlowerId(value: unknown): value is FlowerId {
  return FLOWERS.some((flower) => flower.id === value)
}

function loadGarden(): GardenFlower[] {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (!saved) return DEFAULT_GARDEN

    const parsed: unknown = JSON.parse(saved)
    if (
      Array.isArray(parsed) &&
      parsed.length >= 1 &&
      parsed.length <= 3 &&
      parsed.every((flower) =>
        typeof flower === 'object' &&
        flower !== null &&
        isFlowerId(flower.id) &&
        Number.isInteger(flower.waterCount) &&
        flower.waterCount >= 0,
      ) &&
      new Set(parsed.map((flower) => flower.id)).size === parsed.length
    ) {
      return parsed
    }

    console.warn('Ignoring invalid saved flower garden.')
  } catch (error) {
    console.error('Could not load flower garden.', error)
  }

  return DEFAULT_GARDEN
}

function Petal({
  flower,
  angle,
  centerX,
  centerY,
  index,
}: {
  flower: FlowerDesign
  angle: number
  centerX: number
  centerY: number
  index: number
}) {
  const rotation = `rotate(${angle} ${centerX} ${centerY})`
  const shade = index % 2 === 0 ? flower.petalLight : flower.petal

  if (flower.blossom === 'cup') {
    return (
      <path
        d={`M${centerX - 7} ${centerY + 9} Q${centerX - 14} ${centerY - 5} ${centerX - 8} ${centerY - 15} Q${centerX} ${centerY - 9} ${centerX} ${centerY - 3} Q${centerX} ${centerY - 10} ${centerX + 8} ${centerY - 15} Q${centerX + 14} ${centerY - 4} ${centerX + 7} ${centerY + 9} Q${centerX} ${centerY + 15} ${centerX - 7} ${centerY + 9}Z`}
        fill={shade}
        stroke={flower.petalShade}
        strokeWidth=".7"
        transform={rotation}
      />
    )
  }

  const isSakura = flower.blossom === 'cluster'
  const width = flower.blossom === 'sun' ? 6.2 : isSakura ? 5.5 : 6
  const height = flower.blossom === 'sun' ? 13 : isSakura ? 9 : 12

  return (
    <ellipse
      cx={centerX}
      cy={centerY - (flower.blossom === 'sun' ? 10 : 9)}
      fill={shade}
      rx={width}
      ry={height}
      stroke={flower.petalShade}
      strokeOpacity=".45"
      strokeWidth=".7"
      transform={rotation}
    />
  )
}

function BlossomHead({ flower, offsetX = 0, offsetY = 0, scale = 1 }: {
  flower: FlowerDesign
  offsetX?: number
  offsetY?: number
  scale?: number
}) {
  const centerX = 50 + offsetX
  const centerY = 38 + offsetY
  const petalCount = flower.blossom === 'cup' ? 1 : flower.blossom === 'cluster' ? 5 : flower.petals
  const radius = flower.blossom === 'sun' ? 10 : flower.blossom === 'cluster' ? 3.5 : 9

  return (
    <g transform={`translate(${centerX} ${centerY}) scale(${scale}) translate(${-centerX} ${-centerY})`}>
      {flower.blossom === 'cluster' ? (
        <>
          {Array.from({ length: 3 }, (_, index) => (
            <g key={index} transform={`translate(${index * 5 - 5} ${index === 1 ? 2 : 0}) scale(.68)`}>
              {Array.from({ length: 5 }, (_, petalIndex) => (
                <Petal
                  angle={petalIndex * 72}
                  centerX={centerX}
                  centerY={centerY}
                  flower={flower}
                  index={petalIndex}
                  key={petalIndex}
                />
              ))}
              <circle cx={centerX} cy={centerY} fill={flower.center} r="3" />
              <circle cx={centerX - 1} cy={centerY - 1} fill={flower.centerLight} r=".8" />
            </g>
          ))}
        </>
      ) : (
        <>
          {Array.from({ length: petalCount }, (_, index) => (
            <Petal
              angle={flower.blossom === 'cup' ? 0 : (360 / petalCount) * index}
              centerX={centerX}
              centerY={centerY}
              flower={flower}
              index={index}
              key={index}
            />
          ))}
          {flower.blossom === 'sun' && <circle cx={centerX} cy={centerY} fill={flower.center} r={radius} />}
          {flower.blossom === 'sun' && (
            <g fill={flower.centerLight} opacity=".82">
              {Array.from({ length: 9 }, (_, index) => {
                const angle = (Math.PI * 2 * index) / 9
                return <circle cx={centerX + Math.cos(angle) * 6} cy={centerY + Math.sin(angle) * 6} key={index} r="1" />
              })}
            </g>
          )}
          {flower.blossom === 'round' && (
            <circle cx={centerX} cy={centerY} fill={flower.petalShade} r="8" />
          )}
          {flower.blossom === 'round' && (
            <circle cx={centerX - 2} cy={centerY - 2} fill={flower.petalLight} opacity=".7" r="5" />
          )}
          {flower.blossom === 'cup' && (
            <path d={`M${centerX - 4} ${centerY + 2}q4-3 8 0`} fill="none" stroke={flower.center} strokeLinecap="round" strokeWidth="1.5" />
          )}
          {flower.blossom !== 'sun' && flower.blossom !== 'round' && flower.blossom !== 'cup' && (
            <circle cx={centerX} cy={centerY} fill={flower.center} r="4" />
          )}
          <circle cx={centerX - 1.3} cy={centerY - 1.4} fill={flower.centerLight} opacity=".9" r="1.4" />
        </>
      )}
    </g>
  )
}

function FlowerIllustration({ flower, watered = false, preview = false }: {
  flower: FlowerDesign
  watered?: boolean
  preview?: boolean
}) {
  const instance = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const stemGradient = `flower-stem-${instance}`

  return (
    <svg
      aria-hidden="true"
      className={`garden-flower flower-${flower.id}${watered ? ' flower-watered' : ''}${preview ? ' flower-preview' : ''}`}
      preserveAspectRatio="xMidYMax meet"
      viewBox="0 0 100 140"
    >
      <defs>
        <linearGradient id={stemGradient} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor={flower.stem} />
          <stop offset=".48" stopColor="#b3c58a" />
          <stop offset="1" stopColor={flower.stem} />
        </linearGradient>
      </defs>

      <ellipse className="garden-shadow" cx="50" cy="135" fill="#263e35" opacity=".17" rx="18" ry="2.5" />
      <g className="flower-plant">
        <g className="flower-branches" fill="none" stroke={`url(#${stemGradient})`} strokeLinecap="round">
          <path d="M49 130C44 113 40 95 33 73" strokeWidth="2.4" />
          <path d="M51 131C57 112 62 96 67 76" strokeWidth="2.4" />
        </g>
        <path
          className="flower-stem"
          d={flower.blossom === 'cluster'
            ? 'M50 132 C48 106 54 83 49 59 C48 52 50 47 50 43'
            : 'M50 133 C48 106 53 78 50 48'}
          fill="none"
          stroke={`url(#${stemGradient})`}
          strokeLinecap="round"
          strokeWidth={flower.blossom === 'sun' ? 3.5 : 3}
        />
        <g className="flower-leaf flower-leaf-left">
          <path d="M49 105C36 105 27 96 29 87c10 0 19 5 21 16Z" fill={flower.leaf} />
          <path d="M48 102q-8-7-15-12" fill="none" opacity=".68" stroke="#d7e4a8" strokeWidth="1" />
        </g>
        <g className="flower-leaf flower-leaf-right">
          <path d="M51 88c12-1 20-9 19-17-10 0-18 5-20 14Z" fill={flower.stem} />
          <path d="M52 85q7-7 14-10" fill="none" opacity=".64" stroke="#d7e4a8" strokeWidth="1" />
        </g>
        <g className="flower-leaf flower-leaf-left flower-leaf-lower">
          <path d="M47 119c-10 1-15-5-15-12 8 0 14 4 16 10Z" fill={flower.stem} />
          <path d="M47 117q-6-5-11-7" fill="none" opacity=".64" stroke="#d7e4a8" strokeWidth="1" />
        </g>
        <g className="flower-leaf flower-leaf-right flower-leaf-upper">
          <path d="M53 101c10-1 15-7 14-14-8 1-13 5-15 12Z" fill={flower.leaf} />
          <path d="M53 98q6-6 11-8" fill="none" opacity=".64" stroke="#d7e4a8" strokeWidth="1" />
        </g>
        {flower.blossom === 'cluster' ? (
          <>
            <path d="M50 79C42 69 36 62 32 53m18 13q10-8 16-18" fill="none" stroke={flower.stem} strokeLinecap="round" strokeWidth="2" />
            <g className="flower-blossom">
              <BlossomHead flower={flower} offsetX={-17} offsetY={4} scale={0.58} />
              <BlossomHead flower={flower} offsetX={18} offsetY={-3} scale={0.58} />
              <BlossomHead flower={flower} offsetX={0} offsetY={-14} scale={0.82} />
            </g>
          </>
        ) : flower.blossom === 'spike' ? (
          <g className="flower-blossom">
            <path d="M50 50c-1-12 0-23 0-32" fill="none" stroke={flower.stem} strokeWidth="2" />
            {Array.from({ length: 7 }, (_, index) => (
              <g key={index} opacity={1 - index * 0.045}>
                <ellipse cx={index % 2 ? 44 : 56} cy={24 + index * 3.1} fill={index % 2 ? flower.petal : flower.petalLight} rx="5.2" ry="3.3" transform={`rotate(${index % 2 ? -28 : 28} ${index % 2 ? 44 : 56} ${24 + index * 3.1})`} />
                <circle cx="50" cy={23 + index * 3.1} fill={flower.center} r="1.4" />
              </g>
            ))}
            <circle cx="50" cy="19" fill={flower.petalShade} r="3.5" />
          </g>
        ) : (
          <g className="flower-blossom">
            <BlossomHead flower={flower} />
          </g>
        )}
        <g className="flower-side-blossoms">
          <BlossomHead flower={flower} offsetX={-17} offsetY={30} scale={0.55} />
          <BlossomHead flower={flower} offsetX={17} offsetY={32} scale={0.48} />
        </g>
      </g>

      <g className="garden-dew" fill="#d9f5ee">
        <circle cx="24" cy="67" r="1.3" />
        <circle cx="77" cy="93" r="1" />
        <circle cx="80" cy="44" r=".8" />
      </g>

      {watered && (
        <g className="watering-sparkles" fill="#85d7ef">
          <path d="M20 31c0-3 4-7 4-7s4 4 4 7a4 4 0 1 1-8 0Z" />
          <path d="M73 56c0-2 3-5 3-5s3 3 3 5a3 3 0 1 1-6 0Z" />
          <path d="M28 52c0-1.6 2-4 2-4s2 2.4 2 4a2 2 0 1 1-4 0Z" />
          <path d="m76 28 1 3 3 1-3 1-1 3-1-3-3-1 3-1Z" fill="#f3d87c" />
        </g>
      )}
    </svg>
  )
}

export function FlowerGarden() {
  const [garden, setGarden] = useState<GardenFlower[]>(loadGarden)
  const [message, setMessage] = useState<GardenMessage | null>(null)
  const [wateredFlower, setWateredFlower] = useState<FlowerId | null>(null)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [minimized, setMinimized] = useState(false)
  const [storageError, setStorageError] = useState('')
  const messageTimeout = useRef<number | null>(null)
  const waterTimeout = useRef<number | null>(null)
  const messageToken = useRef(0)

  useEffect(() => () => {
    if (messageTimeout.current !== null) window.clearTimeout(messageTimeout.current)
    if (waterTimeout.current !== null) window.clearTimeout(waterTimeout.current)
  }, [])

  function saveGarden(updated: GardenFlower[]) {
    setGarden(updated)
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
      setStorageError('')
    } catch (error) {
      console.error('Could not save flower garden.', error)
      setStorageError('Pilihan bunga tidak dapat disimpan di perangkat ini.')
    }
  }

  function showMessage(flowerId: FlowerId, text: string) {
    if (messageTimeout.current !== null) window.clearTimeout(messageTimeout.current)
    messageToken.current += 1
    const token = messageToken.current
    setMessage({ flowerId, text, token })
    messageTimeout.current = window.setTimeout(() => {
      setMessage((current) => current?.token === token ? null : current)
      messageTimeout.current = null
    }, 2300)
  }

  function waterFlower(id: FlowerId) {
    const flower = FLOWERS.find((item) => item.id === id)
    if (!flower) return

    saveGarden(garden.map((item) =>
      item.id === id ? { ...item, waterCount: item.waterCount + 1 } : item,
    ))
    if (waterTimeout.current !== null) window.clearTimeout(waterTimeout.current)
    setWateredFlower(id)
    waterTimeout.current = window.setTimeout(() => {
      setWateredFlower((current) => current === id ? null : current)
      waterTimeout.current = null
    }, 1800)
    showMessage(id, `Segar sekali! Terima kasih 💧`)
  }

  function addFlower() {
    if (garden.length >= 3) return
    const next = FLOWERS.find((flower) => !garden.some((item) => item.id === flower.id))
    if (next) saveGarden([...garden, { id: next.id, waterCount: 0 }])
  }

  function removeFlower(id: FlowerId) {
    if (garden.length <= 1) return
    saveGarden(garden.filter((flower) => flower.id !== id))
    if (message?.flowerId === id) setMessage(null)
    if (wateredFlower === id) setWateredFlower(null)
  }

  function changeFlower(current: FlowerId, next: FlowerId) {
    if (garden.some((flower) => flower.id === next)) return
    const currentCount = garden.find((flower) => flower.id === current)?.waterCount ?? 0
    saveGarden(garden.map((flower) => flower.id === current ? { id: next, waterCount: currentCount } : flower))
  }

  return (
    <>
      {minimized ? (
        <button
          aria-label="Tampilkan taman bunga"
          data-focus-hidden
          className="fixed bottom-3 left-3 z-40 flex size-11 items-center justify-center rounded-full border border-emerald-200 bg-white/95 text-emerald-800 shadow-lg transition hover:-translate-y-0.5 lg:left-[292px]"
          onClick={() => setMinimized(false)}
          type="button"
        >
          <Flower2 className="size-5" />
        </button>
      ) : (
        <div aria-label="Taman bunga" data-focus-hidden className="flower-garden fixed bottom-0 left-0 z-40 h-32 w-[min(24rem,100vw)] lg:left-[276px]" role="group">
          <div aria-hidden="true" className="garden-horizon" />
          <div className="garden-meadow" />

          <div className="flower-bed pointer-events-auto absolute inset-x-0 bottom-0 flex h-28 items-end justify-start gap-1 px-1 sm:gap-2">
            {garden.map((item, index) => {
              const flower = FLOWERS.find((candidate) => candidate.id === item.id)
              if (!flower) return null
              const currentMessage = message?.flowerId === item.id ? message : null
              const watered = wateredFlower === item.id
              return (
                <div
                  className={`flower-place flower-place-${index + 1} relative flex h-full w-[4.7rem] flex-col items-center justify-end sm:w-20`}
                  key={item.id}
                >
                  {currentMessage && (
                    <span className="flower-message absolute bottom-[6.4rem] left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-2xl border border-sky-100 bg-white/95 px-3 py-2 text-[11px] font-medium text-slate-700 shadow-lg backdrop-blur" role="status">
                      {currentMessage.text}
                    </span>
                  )}
                  <button
                    aria-label={`Siram ${flower.name}, sudah disiram ${item.waterCount} kali`}
                    className="flower-water-button group flex h-28 w-full flex-col items-center justify-end rounded-2xl pb-1 transition hover:bg-white/30 focus-visible:bg-white/40"
                    onClick={() => waterFlower(flower.id)}
                    title={`Klik untuk menyiram ${flower.name}`}
                    type="button"
                  >
                    <FlowerIllustration flower={flower} watered={watered} />
                    <span className="mb-1 flex items-center gap-1 rounded-full border border-white/80 bg-white/85 px-2.5 py-0.5 text-[10px] font-semibold text-slate-700 shadow-sm">
                      {flower.name}
                      <span aria-hidden="true" className="text-sky-600">· {item.waterCount}×</span>
                    </span>
                  </button>
                </div>
              )
            })}
          </div>

          <div className="pointer-events-auto absolute bottom-[7.6rem] right-3 flex items-center gap-1.5">
            <button
              aria-label={settingsOpen ? 'Tutup pengaturan taman bunga' : 'Atur taman bunga'}
              aria-expanded={settingsOpen}
              className="flex size-9 items-center justify-center rounded-full border border-emerald-100 bg-white/95 text-emerald-800 shadow-md transition hover:bg-white"
              onClick={() => setSettingsOpen((open) => !open)}
              type="button"
            >
              <Settings2 className="size-4" />
            </button>
            <button
              aria-label="Minimalkan taman bunga"
              className="flex size-9 items-center justify-center rounded-full border border-emerald-100 bg-white/95 text-slate-600 shadow-md transition hover:bg-white"
              onClick={() => {
                setSettingsOpen(false)
                setMinimized(true)
              }}
              type="button"
            >
              <Minus className="size-4" />
            </button>
          </div>

          {settingsOpen && (
            <section
              aria-label="Pengaturan taman bunga"
              className="pointer-events-auto absolute bottom-[8.2rem] right-3 z-10 max-h-[calc(100dvh-10rem)] w-[min(21rem,calc(100vw-1.5rem))] overflow-y-auto rounded-2xl border border-emerald-100 bg-white/95 p-4 text-slate-900 shadow-2xl backdrop-blur-xl"
            >
              <div className="mb-3 flex items-center justify-between">
                <div>
                  <h2 className="flex items-center gap-2 text-sm font-semibold"><Sparkles className="size-4 text-emerald-700" /> Taman kecilku</h2>
                  <p className="mt-0.5 text-xs text-slate-500">{garden.length} dari 3 jenis bunga</p>
                </div>
                <button
                  aria-label="Tutup pengaturan"
                  className="flex size-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
                  onClick={() => setSettingsOpen(false)}
                  type="button"
                >
                  <X className="size-4" />
                </button>
              </div>
              <div className="space-y-2">
                {garden.map((item, index) => {
                  const flower = FLOWERS.find((candidate) => candidate.id === item.id)
                  if (!flower) return null
                  return (
                    <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white p-2" key={item.id}>
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-50 to-rose-50">
                        <FlowerIllustration flower={flower} preview />
                      </span>
                      <label className="min-w-0 flex-1">
                        <span className="sr-only">Pilih jenis bunga {index + 1}</span>
                        <select
                          className="h-9 w-full rounded-lg border border-slate-200 bg-white px-2 text-sm"
                          onChange={(event) => {
                            const next = event.target.value
                            if (isFlowerId(next)) changeFlower(item.id, next)
                          }}
                          value={item.id}
                        >
                          {FLOWERS.map((option) => (
                            <option disabled={garden.some((current) => current.id === option.id && current.id !== item.id)} key={option.id} value={option.id}>
                              {option.name} · {option.meaning}
                            </option>
                          ))}
                        </select>
                      </label>
                      <button
                        aria-label={`Hapus ${flower.name}`}
                        className="flex size-8 shrink-0 items-center justify-center rounded-lg text-slate-400 transition hover:bg-rose-50 hover:text-rose-700 disabled:cursor-not-allowed disabled:opacity-40"
                        disabled={garden.length <= 1}
                        onClick={() => removeFlower(item.id)}
                        type="button"
                      >
                        <X className="size-4" />
                      </button>
                    </div>
                  )
                })}
              </div>
              <button
                className="mt-3 inline-flex h-9 w-full items-center justify-center gap-2 rounded-lg bg-emerald-100 px-3 text-sm font-medium text-emerald-950 transition hover:bg-emerald-200 disabled:cursor-not-allowed disabled:opacity-50"
                disabled={garden.length >= 3 || garden.length >= FLOWERS.length}
                onClick={addFlower}
                type="button"
              >
                <Plus className="size-4" />
                Tambah bunga
              </button>
              <p className="mt-2 text-[11px] leading-relaxed text-slate-500">
                Klik bunga untuk menyiramnya. Kelopak dan daun bergerak lembut tertiup angin.
              </p>
              {storageError && <p className="mt-2 text-xs text-rose-700" role="alert">{storageError}</p>}
            </section>
          )}
        </div>
      )}
    </>
  )
}
