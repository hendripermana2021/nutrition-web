import { useState } from 'react'
import {
  ArrowRight,
  BookOpen,
  Check,
  Clock3,
  Lightbulb,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Scale,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'

const macronutrients = [
  {
    name: 'Karbohidrat',
    englishName: 'Carbohydrates',
    role: 'Sumber energi utama bagi tubuh. Karbohidrat dapat ditemukan dalam bentuk gula, pati, dan serat.',
    examples: 'Nasi, roti, oat, jagung, kentang, singkong, buah, dan kacang-kacangan',
    digestion: 'Sebagian besar karbohidrat yang dapat dicerna diuraikan menjadi monosakarida, terutama glukosa.',
    energy: 'Sekitar 4 kkal per gram',
    tone: 'carbs',
  },
  {
    name: 'Protein',
    englishName: 'Protein',
    role: 'Menyediakan asam amino untuk membangun dan memperbaiki jaringan serta membentuk enzim, hormon, dan protein tubuh lainnya.',
    examples: 'Tempe, tahu, telur, ikan, ayam, susu, dan kacang-kacangan',
    digestion: 'Protein diuraikan menjadi asam amino dan peptida kecil yang kemudian diserap oleh usus.',
    energy: 'Sekitar 4 kkal per gram',
    tone: 'protein',
  },
  {
    name: 'Lemak',
    englishName: 'Fats',
    role: 'Menyediakan energi, membantu pembentukan membran sel, melindungi organ, membantu penyerapan vitamin A, D, E, dan K, serta menyediakan asam lemak esensial.',
    examples: 'Minyak, kacang-kacangan, biji-bijian, alpukat, ikan berlemak, dan santan',
    digestion: 'Lemak diemulsikan oleh empedu dan diuraikan oleh enzim lipase menjadi komponen yang dapat diserap.',
    energy: 'Sekitar 9 kkal per gram',
    tone: 'fats',
  },
]

const nutrientToneClasses: Record<string, string> = {
  carbs: 'bg-amber-100 text-amber-900',
  protein: 'bg-rose-100 text-rose-900',
  fats: 'bg-orange-100 text-orange-900',
}

const quizOptions = [
  { value: 'carbohydrate', label: 'Karbohidrat' },
  { value: 'protein', label: 'Protein' },
  { value: 'fat', label: 'Lemak' },
]

function MacronutrientProcessDiagram() {
  return (
    <figure className="my-5 space-y-3 overflow-hidden rounded-xl border bg-white p-3 sm:p-4">
      <div className="overflow-x-auto">
        <svg
          aria-labelledby="macro-diagram-title macro-diagram-description"
          className="mx-auto min-w-[700px] w-full"
          role="img"
          viewBox="0 0 900 250"
        >
          <title id="macro-diagram-title">Perjalanan makronutrien dari makanan hingga digunakan tubuh</title>
          <desc id="macro-diagram-description">
            Makanan mengandung karbohidrat, protein, dan lemak. Setelah dicerna, komponen zat gizi diserap,
            diangkut, lalu digunakan atau disimpan oleh tubuh.
          </desc>
          <defs>
            <marker id="macro-arrowhead" markerHeight="7" markerWidth="8" orient="auto" refX="7" refY="3.5">
              <path d="M0 0 7 3.5 0 7Z" fill="#879681" />
            </marker>
          </defs>
          <path d="M180 110H243M397 110H460M614 110H677" fill="none" markerEnd="url(#macro-arrowhead)" stroke="#a9b5a2" strokeDasharray="5 6" strokeWidth="2" />
          <g>
            <rect fill="#eef2eb" height="126" rx="18" width="154" x="25" y="46" />
            <circle cx="102" cy="85" fill="#dce6d7" r="22" />
            <path d="M102 97c-17-8-15-23-1-26 10 5 13 16 1 26Zm1 0c0-14 8-20 18-17 1 11-7 18-18 17Zm-1 0c-6-10-17-11-22-3 5 9 14 12 22 3Z" fill="#71866e" />
            <text fill="#414a40" fontFamily="DM Sans, sans-serif" fontSize="15" fontWeight="600" textAnchor="middle" x="102" y="134">Makanan</text>
            <text fill="#80877d" fontFamily="DM Sans, sans-serif" fontSize="11" textAnchor="middle" x="102" y="153">mengandung zat gizi</text>
          </g>
          <g>
            <rect fill="#f7eee8" height="126" rx="18" width="154" x="243" y="46" />
            <circle cx="320" cy="85" fill="#f0ded1" r="22" />
            <path d="M311 78c4-8 15-8 19 0 2 5-2 8-3 13-1 4-2 7-6 7s-5-3-6-7c-1-5-6-8-4-13Z" fill="none" stroke="#ad8069" strokeLinecap="round" strokeWidth="2.5" />
            <path d="M315 76c-2-4-5-4-7-4m15 4c2-4 5-4 7-4" fill="none" stroke="#ad8069" strokeLinecap="round" strokeWidth="2" />
            <text fill="#51463e" fontFamily="DM Sans, sans-serif" fontSize="15" fontWeight="600" textAnchor="middle" x="320" y="134">Pencernaan</text>
            <text fill="#898078" fontFamily="DM Sans, sans-serif" fontSize="11" textAnchor="middle" x="320" y="153">menguraikan makanan</text>
          </g>
          <g>
            <rect fill="#eaf0f4" height="126" rx="18" width="154" x="460" y="46" />
            <circle cx="537" cy="85" fill="#dce7ed" r="22" />
            <path d="M527 85h20m-10-10v20" fill="none" stroke="#6e899a" strokeLinecap="round" strokeWidth="3" />
            <circle cx="527" cy="85" fill="#fff" r="3" />
            <circle cx="547" cy="85" fill="#fff" r="3" />
            <circle cx="537" cy="75" fill="#fff" r="3" />
            <circle cx="537" cy="95" fill="#fff" r="3" />
            <text fill="#424d55" fontFamily="DM Sans, sans-serif" fontSize="15" fontWeight="600" textAnchor="middle" x="537" y="134">Penyerapan</text>
            <text fill="#7f8990" fontFamily="DM Sans, sans-serif" fontSize="11" textAnchor="middle" x="537" y="153">zat gizi masuk ke tubuh</text>
          </g>
          <g>
            <rect fill="#f6f0e2" height="126" rx="18" width="154" x="677" y="46" />
            <circle cx="754" cy="85" fill="#ece3ce" r="22" />
            <path d="M744 89c5-12 15-15 22-12-1 10-9 17-22 12Zm1 4h19" fill="none" stroke="#9a8353" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
            <text fill="#514a3d" fontFamily="DM Sans, sans-serif" fontSize="15" fontWeight="600" textAnchor="middle" x="754" y="134">Digunakan / disimpan</text>
            <text fill="#898274" fontFamily="DM Sans, sans-serif" fontSize="11" textAnchor="middle" x="754" y="153">energi dan fungsi tubuh</text>
          </g>
          <text fill="#7b8177" fontFamily="DM Sans, sans-serif" fontSize="11" textAnchor="middle" x="450" y="219">Sebagian besar penyerapan zat gizi berlangsung di usus halus.</text>
        </svg>
      </div>
      <figcaption className="text-xs leading-relaxed text-muted-foreground">
        Model pembelajaran sederhana: makronutrien dari makanan dicerna, diserap, lalu digunakan atau disimpan oleh tubuh.
      </figcaption>
    </figure>
  )
}

function IntroductionToMacronutrients() {
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null)

  function resetQuiz() {
    setSelectedAnswer(null)
  }

  return (
    <article aria-labelledby="macronutrient-lesson-title" className="text-foreground">
      <header className="border-b pb-6">
        <div className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground">
          <Badge className="gap-1.5 bg-emerald-100 text-[10px] font-bold tracking-wide text-emerald-900" variant="secondary"><Sparkles size={13} /> MATERI PEMBELAJARAN DASAR</Badge>
          <span><Clock3 size={14} /> 15–20 menit</span>
          <span><BookOpen size={14} /> Konsep inti</span>
        </div>
        <h2 className="font-heading text-3xl font-normal leading-tight text-emerald-950 sm:text-4xl" id="macronutrient-lesson-title">Makronutrien: Karbohidrat, Protein, dan Lemak</h2>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-muted-foreground">
          Makronutrien adalah zat gizi yang dibutuhkan tubuh dalam jumlah relatif besar.
          Materi ini membahas fungsi, sumber makanan, pencernaan, penyerapan, dan kontribusi energi
          dari karbohidrat, protein, serta lemak.
        </p>
        <nav aria-label="Bagian materi" className="mt-5 flex flex-wrap gap-2">
          <a className="rounded-full border bg-muted/50 px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-900" href="#macro-objectives">Tujuan pembelajaran</a>
          <a className="rounded-full border bg-muted/50 px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-900" href="#macro-basics">Konsep dasar</a>
          <a className="rounded-full border bg-muted/50 px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-900" href="#macro-types">Jenis makronutrien</a>
          <a className="rounded-full border bg-muted/50 px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-900" href="#macro-digestion">Pencernaan dan metabolisme</a>
          <a className="rounded-full border bg-muted/50 px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-900" href="#macro-balance">Keseimbangan asupan</a>
          <a className="rounded-full border bg-muted/50 px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-900" href="#macro-quiz">Uji pemahaman</a>
        </nav>
      </header>

      <div className="mx-auto max-w-4xl pt-2 text-sm leading-7 text-muted-foreground [&_strong]:font-semibold [&_strong]:text-foreground [&_h3]:font-heading [&_h3]:text-xl [&_h3]:font-normal [&_h3]:leading-tight [&_h3]:text-foreground">
        <section aria-labelledby="macro-objectives" className="py-6">
          <div className="mb-4 flex items-start gap-3">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-emerald-100 font-heading text-sm text-emerald-900">01</span>
            <div>
              <span className="text-[10px] font-bold tracking-[0.12em] text-muted-foreground">MULAI DARI GAMBARAN UMUM</span>
              <h3 className="mt-1" id="macro-objectives">Tujuan pembelajaran</h3>
            </div>
          </div>
          <p className="mb-3">Setelah mempelajari materi ini, Anda diharapkan mampu:</p>
          <ul className="space-y-2">
            <li className="flex items-start gap-2"><Check className="mt-1 size-4 shrink-0 text-emerald-700" /> Mendefinisikan makronutrien dan menjelaskan perannya bagi tubuh.</li>
            <li className="flex items-start gap-2"><Check className="mt-1 size-4 shrink-0 text-emerald-700" /> Mengidentifikasi fungsi dan sumber makanan karbohidrat, protein, serta lemak.</li>
            <li className="flex items-start gap-2"><Check className="mt-1 size-4 shrink-0 text-emerald-700" /> Menjelaskan proses dasar pencernaan dan penyerapan ketiga makronutrien.</li>
            <li className="flex items-start gap-2"><Check className="mt-1 size-4 shrink-0 text-emerald-700" /> Membedakan kontribusi energi setiap makronutrien.</li>
            <li className="flex items-start gap-2"><Check className="mt-1 size-4 shrink-0 text-emerald-700" /> Memahami bahwa kebutuhan makronutrien dapat berbeda antarindividu.</li>
          </ul>
        </section>

        <section aria-labelledby="macro-basics" className="border-t py-6">
          <div className="mb-4 flex items-start gap-3">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-emerald-100 font-heading text-sm text-emerald-900">02</span>
            <div>
              <span className="text-[10px] font-bold tracking-[0.12em] text-muted-foreground">LANDASAN KONSEP</span>
              <h3 className="mt-1" id="macro-basics">Apa itu makronutrien?</h3>
            </div>
          </div>
          <p>
            <strong>Makronutrien (macronutrients)</strong> adalah zat gizi yang dibutuhkan tubuh dalam
            jumlah relatif besar untuk mendukung fungsi fisiologis. Dalam pembahasan gizi dasar,
            makronutrien utama meliputi <strong>karbohidrat, protein, dan lemak</strong>. Ketiganya
            berkontribusi terhadap penyediaan energi, tetapi masing-masing memiliki fungsi biologis
            yang berbeda.
          </p>
          <p>
            Karbohidrat dan lemak terutama berperan sebagai sumber energi, sedangkan protein terutama
            berperan dalam pembentukan dan pemeliharaan jaringan. Protein juga dapat digunakan sebagai
            sumber energi ketika diperlukan. Tubuh membutuhkan ketiganya dalam jumlah dan proporsi
            yang sesuai dengan kondisi serta kebutuhan individu.
          </p>
          <div className="mt-4 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50/70 p-4 text-amber-950">
            <Lightbulb className="mt-1 size-5 shrink-0 text-amber-700" />
            <p><strong>Hal yang perlu diingat:</strong> Istilah “makro” menunjukkan jumlah zat gizi yang
              dibutuhkan relatif besar, bukan berarti zat gizi tersebut lebih penting daripada mikronutrien.</p>
          </div>
          <div className="mt-3 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 text-emerald-950">
            <Lightbulb className="mt-1 size-5 shrink-0 text-emerald-700" />
            <p><strong>Analogi sederhana:</strong> Dalam sebuah rumah, karbohidrat seperti listrik yang mudah dipakai untuk menjalankan kegiatan, lemak seperti cadangan energi sekaligus bahan pelindung, dan protein seperti bahan serta tukang untuk membangun dan memperbaiki bagian rumah. Tubuh dapat memakai zat gizi dengan cara yang saling berhubungan, jadi ketiganya tidak benar-benar bisa saling menggantikan.</p>
          </div>
        </section>

        <section aria-labelledby="macro-types" className="border-t py-6">
          <div className="mb-4 flex items-start gap-3">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-emerald-100 font-heading text-sm text-emerald-900">03</span>
            <div>
              <span className="text-[10px] font-bold tracking-[0.12em] text-muted-foreground">TIGA KELOMPOK UTAMA</span>
              <h3 className="mt-1" id="macro-types">Jenis dan fungsi makronutrien</h3>
            </div>
          </div>
          <p>
            Ketiga makronutrien memiliki struktur kimia, fungsi, sumber pangan, dan proses pencernaan
            yang berbeda. Memahami perbedaan ini merupakan dasar untuk mempelajari kebutuhan zat gizi
            dan kualitas pola makan.
          </p>
          <div className="overflow-x-auto rounded-xl border mt-4">
            <table className="w-full min-w-[720px] border-collapse text-left text-xs leading-relaxed [&_td]:px-4 [&_td]:py-3 [&_th]:px-4 [&_th]:py-3">
              <thead className="bg-muted/70 text-[10px] font-bold uppercase tracking-wide text-muted-foreground">
                <tr>
                  <th scope="col">Makronutrien</th>
                  <th scope="col">Fungsi utama</th>
                  <th scope="col">Contoh sumber pangan</th>
                  <th scope="col">Energi</th>
                </tr>
              </thead>
              <tbody className="[&_tr]:border-t [&_tr]:align-top [&_tbody_th]:font-medium">
                {macronutrients.map((nutrient) => (
                  <tr key={nutrient.name}>
                    <th className="min-w-36" scope="row">
                      <span className={`inline-flex rounded-full px-2 py-0.5 text-xs font-semibold ${nutrientToneClasses[nutrient.tone]}`}>{nutrient.name}</span>
                      <small className="mt-1 block font-normal text-muted-foreground">{nutrient.englishName}</small>
                    </th>
                    <td>{nutrient.role}</td>
                    <td>{nutrient.examples}</td>
                    <td className="whitespace-nowrap">{nutrient.energy}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-5 space-y-4">
            <Card className="border-amber-100 bg-amber-50/30 ring-0">
              <CardContent className="space-y-2 p-4 sm:p-5">
                <span className="inline-flex rounded-full bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-900">01 · Karbohidrat</span>
                <h4 className="font-semibold text-foreground">Sumber energi bagi tubuh</h4>
                <p>
                  Karbohidrat mencakup gula, pati, dan serat. Karbohidrat yang dapat dicerna diuraikan
                  menjadi gula sederhana yang dapat diserap. Glukosa merupakan salah satu sumber energi
                  penting bagi sel tubuh.
                </p>
                <p><strong>Contoh sumber:</strong> nasi, roti, jagung, kentang, ubi, buah, dan kacang-kacangan.</p>
                <p><strong>Catatan:</strong> Serat merupakan jenis karbohidrat yang tidak sepenuhnya dicerna
                  oleh enzim manusia. Serat membantu fungsi saluran cerna dan dapat dimanfaatkan oleh
                  mikroorganisme tertentu di usus besar.</p>
              </CardContent>
            </Card>
            <Card className="border-rose-100 bg-rose-50/30 ring-0">
              <CardContent className="space-y-2 p-4 sm:p-5">
                <span className="inline-flex rounded-full bg-rose-100 px-2 py-0.5 text-xs font-semibold text-rose-900">02 · Protein</span>
                <h4 className="font-semibold text-foreground">Pembentukan dan pemeliharaan jaringan</h4>
                <p>
                  Protein tersusun atas asam amino. Tubuh menggunakan asam amino untuk membangun dan
                  memperbaiki otot serta jaringan lain, dan untuk membentuk enzim, hormon, antibodi,
                  serta berbagai protein fungsional.
                </p>
                <p><strong>Contoh sumber:</strong> ikan, telur, ayam, susu, tempe, tahu, dan kacang-kacangan.</p>
                <p><strong>Catatan:</strong> Kualitas protein dapat dipengaruhi oleh komposisi asam amino
                  esensial dan kecernaannya. Mengombinasikan beragam sumber pangan dapat membantu
                  memenuhi kebutuhan asam amino.</p>
              </CardContent>
            </Card>
            <Card className="border-orange-100 bg-orange-50/30 ring-0">
              <CardContent className="space-y-2 p-4 sm:p-5">
                <span className="inline-flex rounded-full bg-orange-100 px-2 py-0.5 text-xs font-semibold text-orange-900">03 · Lemak</span>
                <h4 className="font-semibold text-foreground">Energi, membran sel, dan penyerapan vitamin</h4>
                <p>
                  Lemak merupakan sumber energi yang padat. Lemak juga menjadi bagian dari membran sel,
                  membantu melindungi organ, berperan dalam proses biologis, dan membantu penyerapan
                  vitamin yang larut dalam lemak.
                </p>
                <p><strong>Contoh sumber:</strong> minyak nabati, kacang-kacangan, biji-bijian, alpukat,
                  ikan berlemak, dan santan.</p>
                <p><strong>Catatan:</strong> Jenis asam lemak berbeda-beda. Asam lemak tak jenuh dan asam
                  lemak esensial memiliki peran penting dalam pola makan sehat.</p>
              </CardContent>
            </Card>
          </div>

          <aside className="mt-4 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50/70 p-4">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-amber-100 text-amber-800"><Sparkles size={16} /></span>
            <div>
              <strong className="block text-sm">Energi dari makronutrien</strong>
              <p>
                Sebagai pendekatan umum, karbohidrat menghasilkan sekitar 4 kkal per gram, protein
                sekitar 4 kkal per gram, dan lemak sekitar 9 kkal per gram. Angka ini merupakan faktor
                konversi umum, bukan ukuran tunggal untuk menilai kualitas makanan.
              </p>
            </div>
          </aside>
        </section>

        <section aria-labelledby="macro-digestion" className="border-t py-6">
          <div className="mb-4 flex items-start gap-3">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-emerald-100 font-heading text-sm text-emerald-900">04</span>
            <div>
              <span className="text-[10px] font-bold tracking-[0.12em] text-muted-foreground">DARI MAKANAN MENJADI FUNGSI TUBUH</span>
              <h3 className="mt-1" id="macro-digestion">Pencernaan, penyerapan, dan metabolisme</h3>
            </div>
          </div>
          <p>
            Tubuh memproses makronutrien melalui pencernaan mekanis dan kimiawi. Enzim pencernaan
            memecah molekul makanan menjadi komponen yang lebih kecil agar dapat diserap melalui
            saluran cerna.
          </p>
          <MacronutrientProcessDiagram />
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            <div className="rounded-xl border bg-white p-3"><span className="mb-2 flex size-7 items-center justify-center rounded-full bg-emerald-100 text-xs font-semibold text-emerald-900">1</span><p><strong>Pencernaan</strong> Makanan dipecah secara mekanis dan kimiawi menjadi komponen yang lebih sederhana.</p></div>
            <div className="rounded-xl border bg-white p-3"><span className="mb-2 flex size-7 items-center justify-center rounded-full bg-emerald-100 text-xs font-semibold text-emerald-900">2</span><p><strong>Penyerapan</strong> Komponen hasil pencernaan melewati dinding usus dan masuk ke sirkulasi.</p></div>
            <div className="rounded-xl border bg-white p-3"><span className="mb-2 flex size-7 items-center justify-center rounded-full bg-emerald-100 text-xs font-semibold text-emerald-900">3</span><p><strong>Transportasi</strong> Darah dan sistem limfatik membawa zat gizi ke jaringan serta organ.</p></div>
            <div className="rounded-xl border bg-white p-3"><span className="mb-2 flex size-7 items-center justify-center rounded-full bg-emerald-100 text-xs font-semibold text-emerald-900">4</span><p><strong>Penggunaan atau penyimpanan</strong> Sel menggunakan zat gizi untuk energi, struktur, perbaikan, dan pengaturan fungsi tubuh.</p></div>
          </div>
          <div className="mt-4 space-y-3">
            <div>
              <h4 className="font-semibold text-foreground">Pencernaan karbohidrat</h4>
              <p>Proses pencernaan karbohidrat dimulai di mulut melalui enzim amilase saliva dan berlanjut di usus halus. Produk akhirnya terutama berupa monosakarida yang dapat diserap.</p>
            </div>
            <div>
              <h4 className="font-semibold text-foreground">Pencernaan protein</h4>
              <p>Pencernaan protein dimulai di lambung dengan bantuan asam lambung dan enzim pepsin, kemudian dilanjutkan oleh enzim protease di usus halus. Hasilnya berupa asam amino dan peptida kecil.</p>
            </div>
            <div>
              <h4 className="font-semibold text-foreground">Pencernaan lemak</h4>
              <p>Empedu membantu mengemulsikan lemak menjadi tetesan kecil, sedangkan enzim lipase memecah trigliserida. Komponen hasil pencernaan kemudian diserap oleh sel usus dan sebagian besar lemak rantai panjang diangkut melalui sistem limfatik.</p>
            </div>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
            Metabolisme mencakup berbagai reaksi kimia yang saling berhubungan. Diagram ini merupakan
            penyederhanaan untuk pembelajaran awal dan tidak menggambarkan seluruh jalur metabolisme.
          </p>
        </section>

        <section aria-labelledby="macro-balance" className="border-t py-6">
          <div className="mb-4 flex items-start gap-3">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-emerald-100 font-heading text-sm text-emerald-900">05</span>
            <div>
              <span className="text-[10px] font-bold tracking-[0.12em] text-muted-foreground">MELIHAT POLA MAKAN SECARA MENYELURUH</span>
              <h3 className="mt-1" id="macro-balance">Keseimbangan asupan makronutrien</h3>
            </div>
          </div>
          <p>
            Keseimbangan makronutrien mengacu pada kontribusi karbohidrat, protein, dan lemak dalam
            keseluruhan asupan makanan. Tidak ada satu proporsi yang otomatis sesuai untuk semua orang.
            Kebutuhan dapat dipengaruhi oleh usia, tingkat aktivitas fisik, kondisi kesehatan, tahap
            kehidupan, dan kebutuhan energi.
          </p>
          <div className="my-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            <article className="rounded-xl border bg-white p-4"><span className="text-xs font-bold text-amber-700">KARBOHIDRAT</span><h4 className="mb-1 mt-2 font-semibold text-foreground">Perhatikan kualitas sumber</h4><p className="text-xs leading-relaxed">Pertimbangkan sumber karbohidrat yang juga menyediakan serat, vitamin, mineral, dan komponen pangan lainnya.</p></article>
            <article className="rounded-xl border bg-white p-4"><span className="text-xs font-bold text-rose-700">PROTEIN</span><h4 className="mb-1 mt-2 font-semibold text-foreground">Variasikan sumber protein</h4><p className="text-xs leading-relaxed">Sumber hewani dan nabati dapat berkontribusi terhadap pemenuhan kebutuhan protein dengan profil zat gizi yang berbeda.</p></article>
            <article className="rounded-xl border bg-white p-4"><span className="text-xs font-bold text-orange-700">LEMAK</span><h4 className="mb-1 mt-2 font-semibold text-foreground">Perhatikan jenis lemak</h4><p className="text-xs leading-relaxed">Pilih sumber lemak dengan mempertimbangkan jenis asam lemak dan pola makan secara keseluruhan.</p></article>
          </div>
          <div className="my-4 flex items-start gap-3 rounded-xl border border-sky-200 bg-sky-50/70 p-4">
            <ShieldCheck className="mt-1 size-5 shrink-0 text-sky-800" />
            <p><strong>Kualitas makanan tetap penting.</strong> Jumlah energi saja tidak menggambarkan seluruh kualitas pola makan. Serat, vitamin, mineral, jenis asam lemak, serta cara pengolahan makanan juga perlu dipertimbangkan.</p>
          </div>
          <Card className="my-5 border-emerald-100 bg-emerald-50/40 ring-0">
            <CardContent className="space-y-4 p-4 sm:p-5">
              <div className="flex items-start gap-3">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-emerald-100 text-emerald-800"><Scale size={17} /></span>
                <div><strong className="block text-sm">Contoh konsep: satu hidangan campuran</strong><small className="text-xs leading-relaxed text-muted-foreground">Gunakan contoh ini untuk mengidentifikasi sumber makronutrien, bukan sebagai resep atau penetapan porsi.</small></div>
              </div>
              <div className="grid gap-2 sm:grid-cols-3">
                <div className="rounded-lg border bg-white p-3"><strong className="block text-xs">Nasi atau makanan pokok</strong><span className="mt-1 block text-xs leading-relaxed text-muted-foreground">Terutama menyediakan karbohidrat; pilihan biji-bijian utuh juga dapat menyediakan serat.</span></div>
                <div className="rounded-lg border bg-white p-3"><strong className="block text-xs">Tempe, tahu, telur, atau ikan</strong><span className="mt-1 block text-xs leading-relaxed text-muted-foreground">Menyumbang protein; kandungan lemak dan zat gizi lainnya berbeda menurut jenis pangan.</span></div>
                <div className="rounded-lg border bg-white p-3"><strong className="block text-xs">Sayuran, buah, dan minyak</strong><span className="mt-1 block text-xs leading-relaxed text-muted-foreground">Dapat menyumbang serat, vitamin, mineral, air, serta lemak sesuai bahan yang digunakan.</span></div>
              </div>
              <p className="text-xs leading-relaxed text-muted-foreground">
                Contoh pangan Indonesia untuk pembelajaran. Ini bukan rencana makan individual,
                rekomendasi porsi, atau pengganti konsultasi klinis.
              </p>
            </CardContent>
          </Card>
          <p>
            Kebutuhan makronutrien berbeda pada setiap individu. Penentuan kebutuhan khusus, termasuk
            pada kondisi penyakit atau tahap kehidupan tertentu, perlu mempertimbangkan penilaian
            profesional dan pedoman yang sesuai.
          </p>
        </section>

        <section aria-labelledby="macro-quiz" className="border-t py-6">
          <div className="mb-4 flex items-start gap-3">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-emerald-100 font-heading text-sm text-emerald-900">06</span>
            <div>
              <span className="text-[10px] font-bold tracking-[0.12em] text-muted-foreground">BERHENTI SEJENAK DAN INGAT KEMBALI</span>
              <h3 className="mt-1" id="macro-quiz">Uji pemahaman singkat</h3>
            </div>
          </div>
          <p className="mb-4">Makronutrien manakah yang menghasilkan energi paling tinggi per gram, yaitu sekitar 9 kkal/gram?</p>
          <div aria-label="Pilih satu jawaban" className="flex flex-wrap gap-2" role="group">
            {quizOptions.map((option) => {
              const isSelected = selectedAnswer === option.value
              const isCorrect = option.value === 'fat'

              return (
                <Button
                  aria-pressed={isSelected}
                  className={`h-10 min-w-24 ${isSelected ? isCorrect ? 'border-emerald-600 bg-emerald-50 text-emerald-900 hover:bg-emerald-100' : 'border-rose-300 bg-rose-50 text-rose-900 hover:bg-rose-100' : ''}`}
                  key={option.value}
                  onClick={() => setSelectedAnswer(option.value)}
                  variant="outline"
                >
                  {option.label}
                  {isSelected && (isCorrect ? <Check /> : <RotateCcw />)}
                </Button>
              )
            })}
          </div>
          {selectedAnswer && (
            <div aria-live="polite" className={`mt-3 rounded-lg border p-3 text-sm leading-relaxed ${selectedAnswer === 'fat' ? 'border-emerald-200 bg-emerald-50 text-emerald-900' : 'border-rose-200 bg-rose-50 text-rose-900'}`}>
              {selectedAnswer === 'fat'
                ? 'Benar. Lemak menghasilkan sekitar 9 kkal per gram, sedangkan karbohidrat dan protein masing-masing menghasilkan sekitar 4 kkal per gram.'
                : 'Belum tepat. Ingat faktor konversi energi secara umum: karbohidrat 4, protein 4, dan lemak 9 kkal per gram.'}
            </div>
          )}
          {selectedAnswer && (
            <Button className="mt-2" onClick={resetQuiz} size="sm" variant="ghost">
              Coba lagi <ArrowRight />
            </Button>
          )}
        </section>

        <details className="my-4 rounded-xl border bg-white">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 [&::-webkit-details-marker]:hidden">
            <span className="inline-flex items-center gap-2 font-medium text-foreground"><BookOpen size={16} /> Istilah penting</span>
            <span className="text-xs text-muted-foreground">Buka glosarium</span>
          </summary>
          <dl className="divide-y border-t px-4 pb-2">
            <div className="grid gap-1 py-3 sm:grid-cols-[170px_1fr]"><dt className="font-semibold text-foreground">Makronutrien</dt><dd>Zat gizi yang dibutuhkan tubuh dalam jumlah relatif besar, seperti karbohidrat, protein, dan lemak.</dd></div>
            <div className="grid gap-1 py-3 sm:grid-cols-[170px_1fr]"><dt className="font-semibold text-foreground">Karbohidrat</dt><dd>Kelompok zat gizi yang mencakup gula, pati, dan serat; sebagian karbohidrat menjadi sumber energi bagi tubuh.</dd></div>
            <div className="grid gap-1 py-3 sm:grid-cols-[170px_1fr]"><dt className="font-semibold text-foreground">Asam amino</dt><dd>Unit penyusun protein yang digunakan tubuh untuk membentuk dan memperbaiki jaringan serta berbagai molekul fungsional.</dd></div>
            <div className="grid gap-1 py-3 sm:grid-cols-[170px_1fr]"><dt className="font-semibold text-foreground">Asam lemak</dt><dd>Komponen penyusun lemak yang memiliki fungsi energi, struktural, dan biologis.</dd></div>
            <div className="grid gap-1 py-3 sm:grid-cols-[170px_1fr]"><dt className="font-semibold text-foreground">Pencernaan</dt><dd>Proses mekanis dan kimiawi yang memecah makanan menjadi komponen yang dapat diserap tubuh.</dd></div>
            <div className="grid gap-1 py-3 sm:grid-cols-[170px_1fr]"><dt className="font-semibold text-foreground">Penyerapan</dt><dd>Perpindahan komponen hasil pencernaan melalui dinding saluran cerna menuju darah atau sistem limfatik.</dd></div>
            <div className="grid gap-1 py-3 sm:grid-cols-[170px_1fr]"><dt className="font-semibold text-foreground">Metabolisme</dt><dd>Keseluruhan reaksi kimia dalam tubuh untuk mengubah dan menggunakan zat.</dd></div>
            <div className="grid gap-1 py-3 sm:grid-cols-[170px_1fr]"><dt className="font-semibold text-foreground">Kilokalori (kkal)</dt><dd>Satuan energi yang umum digunakan untuk menyatakan energi dalam makanan.</dd></div>
          </dl>
        </details>

        <section aria-labelledby="macro-takeaways" className="my-5 rounded-xl border border-emerald-100 bg-emerald-50/60 p-4 sm:p-5">
          <h3 className="flex items-center gap-2 text-lg" id="macro-takeaways"><Check className="size-5 text-emerald-700" /> Ringkasan materi</h3>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed">
            <li>Makronutrien utama adalah karbohidrat, protein, dan lemak.</li>
            <li>Karbohidrat berperan penting sebagai sumber energi; protein berperan dalam pembentukan dan pemeliharaan jaringan; lemak menyediakan energi dan mendukung berbagai fungsi tubuh.</li>
            <li>Secara umum, karbohidrat dan protein menghasilkan sekitar 4 kkal/gram, sedangkan lemak menghasilkan sekitar 9 kkal/gram.</li>
            <li>Ketiga makronutrien mengalami proses pencernaan dan penyerapan yang berbeda.</li>
            <li>Kebutuhan dan proporsi makronutrien perlu dipahami dalam konteks pola makan, kondisi kesehatan, aktivitas, dan tahap kehidupan individu.</li>
          </ul>
        </section>

        <footer className="border-t py-6">
          <h3 className="text-lg">Bacaan lanjutan</h3>
          <p className="mb-3 mt-2 text-xs leading-relaxed">Materi ini merupakan pengantar konsep dasar dan bukan pedoman klinis atau rekomendasi kebutuhan zat gizi individual.</p>
          <ul className="space-y-3 text-xs leading-relaxed">
            <li>
              <a className="font-medium text-emerald-800 underline-offset-2 hover:underline" href="https://medlineplus.gov/nutrition.html" rel="noreferrer" target="_blank">
                MedlinePlus (U.S. National Library of Medicine), Nutrition
              </a>
              <span> — pengenalan zat gizi, fungsi, dan dasar-dasar ilmu gizi.</span>
            </li>
            <li>
              <a className="font-medium text-emerald-800 underline-offset-2 hover:underline" href="https://www.who.int/news-room/fact-sheets/detail/healthy-diet" rel="noreferrer" target="_blank">
                World Health Organization, Healthy diet
              </a>
              <span> — prinsip pola makan sehat dan kualitas diet.</span>
            </li>
            <li>
              <a className="font-medium text-emerald-800 underline-offset-2 hover:underline" href="https://www.niddk.nih.gov/health-information/digestive-diseases/digestive-system-how-it-works" rel="noreferrer" target="_blank">
                National Institute of Diabetes and Digestive and Kidney Diseases, Your Digestive System &amp; How it Works
              </a>
              <span> — proses pencernaan dan penyerapan zat gizi.</span>
            </li>
            <li>
              <a className="font-medium text-emerald-800 underline-offset-2 hover:underline" href="https://www.fao.org/4/y5022e/y5022e00.htm" rel="noreferrer" target="_blank">
                Food and Agriculture Organization, Food Energy – Methods of Analysis and Conversion Factors
              </a>
              <span> — konsep energi pangan dan faktor konversi energi.</span>
            </li>
          </ul>
          <Button asChild className="mt-4 h-auto p-0 text-emerald-800" variant="link">
            <a href="#macro-objectives">Kembali ke tujuan pembelajaran <ArrowRight /></a>
          </Button>
        </footer>
      </div>
    </article>
  )
}

export default IntroductionToMacronutrients
