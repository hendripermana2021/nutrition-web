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
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'

const nutrients = [
  {
    name: 'Karbohidrat (Carbohydrates)',
    type: 'Makronutrien; menghasilkan energi',
    role: 'Sumber energi yang penting. Serat, salah satu jenis karbohidrat, juga mendukung fungsi usus dan menjadi sumber makanan bagi sebagian mikroorganisme usus.',
    examples: 'Nasi, oat, jagung, kentang, kacang-kacangan, buah-buahan',
    tone: 'carbs',
  },
  {
    name: 'Protein',
    type: 'Makronutrien; menghasilkan energi',
    role: 'Menyediakan asam amino yang digunakan untuk membangun dan memperbaiki jaringan serta membentuk enzim, hormon, dan protein lainnya.',
    examples: 'Tempe, tahu, telur, ikan, ayam, kacang-kacangan',
    tone: 'protein',
  },
  {
    name: 'Lemak (Fats)',
    type: 'Makronutrien; menghasilkan energi',
    role: 'Menyediakan energi, membentuk membran sel, membantu penyerapan vitamin A, D, E, dan K, serta menyediakan asam lemak esensial.',
    examples: 'Kacang-kacangan, biji-bijian, alpukat, ikan, minyak goreng',
    tone: 'fats',
  },
  {
    name: 'Vitamin',
    type: 'Mikronutrien; tidak menghasilkan energi',
    role: 'Membantu mengatur berbagai proses dalam tubuh. Setiap vitamin memiliki fungsi yang berbeda dan tidak menghasilkan kalori.',
    examples: 'Vitamin C dalam jambu biji; folat dalam sayuran berdaun hijau dan kacang-kacangan',
    tone: 'vitamins',
  },
  {
    name: 'Mineral',
    type: 'Mikronutrien; tidak menghasilkan energi',
    role: 'Unsur anorganik yang memiliki fungsi khusus, seperti kalsium dalam pembentukan struktur tulang dan zat besi dalam pengangkutan oksigen.',
    examples: 'Kalsium dalam produk susu atau makanan yang difortifikasi; zat besi dalam kacang-kacangan dan daging',
    tone: 'minerals',
  },
  {
    name: 'Air',
    type: 'Makronutrien berdasarkan jumlah kebutuhan; tidak menghasilkan energi',
    role: 'Mendukung keseimbangan cairan, transportasi zat, pengaturan suhu, dan reaksi kimia di seluruh tubuh.',
    examples: 'Air minum dan air yang secara alami terkandung dalam makanan',
    tone: 'water',
  },
]

const quizOptions = [
  { value: 'fat', label: 'Lemak' },
  { value: 'protein', label: 'Protein' },
  { value: 'water', label: 'Air' },
]

const nutrientToneClasses: Record<string, string> = {
  carbs: 'bg-amber-100 text-amber-900',
  protein: 'bg-rose-100 text-rose-900',
  fats: 'bg-orange-100 text-orange-900',
  vitamins: 'bg-emerald-100 text-emerald-900',
  minerals: 'bg-sky-100 text-sky-900',
  water: 'bg-blue-100 text-blue-900',
}

function NutritionProcessDiagram() {
  return (
    <figure className="my-5 space-y-3 overflow-hidden rounded-xl border bg-white p-3 sm:p-4">
      <div className="overflow-x-auto">
        <svg
          aria-labelledby="nutrition-diagram-title nutrition-diagram-description"
          className="mx-auto min-w-[700px] w-full"
          role="img"
          viewBox="0 0 900 250"
        >
          <title id="nutrition-diagram-title">Dari makanan hingga pemanfaatan zat gizi oleh tubuh</title>
          <desc id="nutrition-diagram-description">
            Makanan dicerna menjadi komponen yang lebih kecil. Zat gizi diserap, diangkut, lalu digunakan atau disimpan oleh tubuh. Sebagian materi dikeluarkan melalui proses ekskresi.
          </desc>
          <defs>
            <marker id="nutrition-arrowhead" markerHeight="7" markerWidth="8" orient="auto" refX="7" refY="3.5">
              <path d="M0 0 7 3.5 0 7Z" fill="#879681" />
            </marker>
          </defs>
          <path d="M180 110H243M397 110H460M614 110H677" fill="none" markerEnd="url(#nutrition-arrowhead)" stroke="#a9b5a2" strokeDasharray="5 6" strokeWidth="2" />
          <g>
            <rect fill="#eef2eb" height="126" rx="18" width="154" x="25" y="46" />
            <circle cx="102" cy="85" fill="#dce6d7" r="22" />
            <path d="M102 97c-17-8-15-23-1-26 10 5 13 16 1 26Zm1 0c0-14 8-20 18-17 1 11-7 18-18 17Zm-1 0c-6-10-17-11-22-3 5 9 14 12 22 3Z" fill="#71866e" />
            <text fill="#414a40" fontFamily="DM Sans, sans-serif" fontSize="15" fontWeight="600" textAnchor="middle" x="102" y="134">Makanan &amp; minuman</text>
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
            <text fill="#514a3d" fontFamily="DM Sans, sans-serif" fontSize="15" fontWeight="600" textAnchor="middle" x="754" y="134">Penggunaan / penyimpanan</text>
            <text fill="#898274" fontFamily="DM Sans, sans-serif" fontSize="11" textAnchor="middle" x="754" y="153">fungsi tubuh &amp; jaringan</text>
          </g>
          <text fill="#7b8177" fontFamily="DM Sans, sans-serif" fontSize="11" textAnchor="middle" x="450" y="219">Sebagian besar penyerapan zat gizi terjadi di usus halus; materi yang tidak digunakan pada akhirnya dikeluarkan dari tubuh.</text>
        </svg>
      </div>
      <figcaption className="text-xs leading-relaxed text-muted-foreground">
        Model pembelajaran sederhana: tubuh mencerna makanan, menyerap zat gizi, kemudian menggunakan atau menyimpannya. Diagram ini bukan panduan menu atau takaran porsi.
      </figcaption>
    </figure>
  )
}

function IntroductionToHumanNutrition() {
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null)

  function resetQuiz() {
    setSelectedAnswer(null)
  }

  return (
    <article aria-labelledby="nutrition-lesson-title" className="text-foreground">
      <header className="border-b pb-6">
        <div className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground">
          <Badge className="gap-1.5 bg-emerald-100 text-[10px] font-bold tracking-wide text-emerald-900" variant="secondary"><Sparkles size={13} /> MATERI DASAR</Badge>
          <span><Clock3 size={14} /> 12–15 menit</span>
          <span><BookOpen size={14} /> Konsep inti</span>
        </div>
        <h2 className="font-heading text-3xl font-normal leading-tight text-emerald-950 sm:text-4xl" id="nutrition-lesson-title">Pengantar Ilmu Gizi Manusia</h2>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-muted-foreground">
          Ilmu gizi mempelajari bagaimana makanan dan komponen-komponennya berinteraksi dengan tubuh serta memengaruhi kesehatan.
          Materi ini menjadi dasar untuk mempelajari zat gizi, pola makan, dan penelitian gizi.
        </p>
        <nav aria-label="Bagian materi" className="mt-5 flex flex-wrap gap-2">
          <a className="rounded-full border bg-muted/50 px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-900" href="#nutrition-objectives">Tujuan pembelajaran</a>
          <a className="rounded-full border bg-muted/50 px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-900" href="#nutrition-basics">Dasar-dasar ilmu gizi</a>
          <a className="rounded-full border bg-muted/50 px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-900" href="#nutrition-nutrients">Enam kelompok zat gizi</a>
          <a className="rounded-full border bg-muted/50 px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-900" href="#nutrition-journey">Dari makanan ke tubuh</a>
          <a className="rounded-full border bg-muted/50 px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-900" href="#nutrition-diet-quality">Kualitas pola makan</a>
          <a className="rounded-full border bg-muted/50 px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-900" href="#nutrition-knowledge-check">Uji pemahaman</a>
        </nav>
      </header>

      <div className="mx-auto max-w-4xl pt-2 text-sm leading-7 text-muted-foreground [&_strong]:font-semibold [&_strong]:text-foreground [&_h3]:font-heading [&_h3]:text-xl [&_h3]:font-normal [&_h3]:leading-tight [&_h3]:text-foreground">
        <section aria-labelledby="nutrition-objectives" className="py-6">
          <div className="mb-4 flex items-start gap-3">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-emerald-100 font-heading text-sm text-emerald-900">01</span>
            <div>
              <span className="text-[10px] font-bold tracking-[0.12em] text-muted-foreground">MULAI DENGAN GAMBARAN UMUM</span>
              <h3 className="mt-1" id="nutrition-objectives">Tujuan pembelajaran</h3>
            </div>
          </div>
          <p className="mb-3">Setelah mempelajari materi ini, Anda diharapkan mampu:</p>
          <ul className="space-y-2">
            <li className="flex items-start gap-2"><Check className="mt-1 size-4 shrink-0 text-emerald-700" /> Menjelaskan hal-hal yang dipelajari dalam ilmu gizi manusia.</li>
            <li className="flex items-start gap-2"><Check className="mt-1 size-4 shrink-0 text-emerald-700" /> Menyebutkan enam kelompok zat gizi dan membedakan zat gizi yang menghasilkan energi dari zat gizi yang tidak menghasilkan energi.</li>
            <li className="flex items-start gap-2"><Check className="mt-1 size-4 shrink-0 text-emerald-700" /> Menjelaskan secara umum bagaimana makanan dicerna, zat gizi diserap, dan kemudian digunakan oleh tubuh.</li>
            <li className="flex items-start gap-2"><Check className="mt-1 size-4 shrink-0 text-emerald-700" /> Mengenali prinsip-prinsip pola makan sehat dan memahami alasan kebutuhan gizi setiap orang berbeda.</li>
          </ul>
        </section>

        <section aria-labelledby="nutrition-basics" className="border-t py-6">
          <div className="mb-4 flex items-start gap-3">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-emerald-100 font-heading text-sm text-emerald-900">02</span>
            <div>
              <span className="text-[10px] font-bold tracking-[0.12em] text-muted-foreground">LANDASAN DASAR</span>
              <h3 className="mt-1" id="nutrition-basics">Apa itu ilmu gizi manusia?</h3>
            </div>
          </div>
          <p>
            <strong>Ilmu gizi manusia</strong> mempelajari makanan yang dikonsumsi manusia, zat gizi dan komponen lain yang terkandung di dalam makanan, serta proses tubuh dalam mencerna, menyerap, mengangkut, menggunakan, dan menyimpannya. Ilmu ini juga mempelajari hubungan pola makan dengan pertumbuhan, fungsi tubuh, kesehatan, dan penyakit sepanjang kehidupan.
          </p>
          <p>
            Ilmu gizi tidak hanya berkaitan dengan menghitung kalori atau memberi label makanan sebagai “baik” atau “buruk”. Ilmu gizi menghubungkan biologi dengan kehidupan nyata: budaya, preferensi pribadi, ketersediaan dan keterjangkauan pangan, kebiasaan memasak, lingkungan pangan, serta kondisi kesehatan. Semua faktor tersebut memengaruhi makanan yang dikonsumsi seseorang dan dukungan gizi yang mungkin dibutuhkannya.
          </p>
          <div className="mt-4 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50/70 p-4 text-amber-950">
            <Lightbulb className="mt-1 size-5 shrink-0 text-amber-700" />
            <p><strong>Perbedaan yang perlu dipahami:</strong> Makanan adalah sesuatu yang kita konsumsi, sedangkan zat gizi merupakan komponen dalam makanan yang dibutuhkan tubuh. Satu jenis makanan mengandung campuran berbagai komponen, bukan hanya satu zat gizi.</p>
          </div>
          <div className="mt-3 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 text-emerald-950">
            <Lightbulb className="mt-1 size-5 shrink-0 text-emerald-700" />
            <p><strong>Analogi sederhana:</strong> Bayangkan tubuh seperti kota. Makanan adalah kiriman bahan dari luar kota; pencernaan membongkar paket, usus menjadi pintu masuk, darah menjadi kendaraan pengantar, dan sel menggunakan kiriman untuk bekerja atau menyimpannya. Analogi ini membantu membayangkan alurnya, walau proses tubuh sebenarnya jauh lebih kompleks.</p>
          </div>
        </section>

        <section aria-labelledby="nutrition-nutrients" className="border-t py-6">
          <div className="mb-4 flex items-start gap-3">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-emerald-100 font-heading text-sm text-emerald-900">03</span>
            <div>
              <span className="text-[10px] font-bold tracking-[0.12em] text-muted-foreground">KANDUNGAN YANG DISEDIAKAN MAKANAN</span>
              <h3 className="mt-1" id="nutrition-nutrients">Enam kelompok zat gizi</h3>
            </div>
          </div>
          <p>
            Dalam pembelajaran ilmu gizi, zat gizi umumnya dikelompokkan menjadi enam kategori. Istilah “makro” dan “mikro” menggambarkan jumlah relatif zat gizi yang umumnya dibutuhkan; istilah tersebut <strong>tidak</strong> menunjukkan tingkat kepentingannya. Karbohidrat, protein, lemak, dan air dikelompokkan sebagai makronutrien karena dibutuhkan dalam jumlah lebih besar, sedangkan vitamin dan mineral termasuk mikronutrien. Hal lain yang perlu dibedakan adalah kemampuan zat gizi menghasilkan energi: air tidak menghasilkan energi.
          </p>

          <div className="overflow-x-auto rounded-xl border">
            <table className="w-full min-w-[680px] border-collapse text-left text-xs leading-relaxed [&_td]:px-4 [&_td]:py-3 [&_th]:px-4 [&_th]:py-3">
              <thead className="bg-muted/70 text-[10px] font-bold uppercase tracking-wide text-muted-foreground">
                <tr>
                  <th scope="col">Zat gizi</th>
                  <th scope="col">Fungsi utama</th>
                  <th scope="col">Contoh makanan sehari-hari</th>
                </tr>
              </thead>
              <tbody className="[&_tr]:border-t [&_tr]:align-top [&_tbody_th]:font-medium">
                {nutrients.map((nutrient) => (
                  <tr key={nutrient.name}>
                    <th className="min-w-36" scope="row">
                      <span className={`inline-flex rounded-full px-2 py-0.5 text-xs font-semibold ${nutrientToneClasses[nutrient.tone]}`}>{nutrient.name}</span>
                      <small className="mt-1 block font-normal text-muted-foreground">{nutrient.type}</small>
                    </th>
                    <td>{nutrient.role}</td>
                    <td>{nutrient.examples}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <aside className="mt-4 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50/70 p-4">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-amber-100 text-amber-800"><Sparkles size={16} /></span>
            <div>
              <strong className="block text-sm">Energi tidak sama dengan nilai gizi</strong>
              <p>
                Sebagai perkiraan umum, karbohidrat menyediakan sekitar 4 kkal per gram, protein sekitar 4 kkal/g, dan lemak sekitar 9 kkal/g. Angka tersebut merupakan faktor konversi umum, bukan cara untuk menilai kualitas makanan secara keseluruhan. Vitamin, mineral, dan air tidak menghasilkan kalori, tetapi tetap penting bagi fungsi normal tubuh. Nilai energi sebenarnya pada label makanan dapat bervariasi sesuai jenis makanan dan metode pengukuran. Pada label makanan, Kalori (Calorie) biasanya berarti kilokalori (kkal); 1 kkal setara dengan sekitar 4,184 kilojoule (kJ).
              </p>
            </div>
          </aside>
        </section>

        <section aria-labelledby="nutrition-journey" className="border-t py-6">
          <div className="mb-4 flex items-start gap-3">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-emerald-100 font-heading text-sm text-emerald-900">04</span>
            <div>
              <span className="text-[10px] font-bold tracking-[0.12em] text-muted-foreground">MAKANAN DAN FISIOLOGI TUBUH</span>
              <h3 className="mt-1" id="nutrition-journey">Dari makanan hingga fungsi tubuh</h3>
            </div>
          </div>
          <p>
            Pencernaan menggunakan proses mekanis dan sekresi pencernaan untuk membuat komponen makanan tersedia agar dapat diserap. Sebagian besar karbohidrat diuraikan menjadi gula sederhana; protein menjadi asam amino dan peptida yang lebih kecil; sedangkan lemak menjadi asam lemak dan komponen lainnya. Tidak semua komponen makanan dicerna dengan cara yang sama.
          </p>
          <NutritionProcessDiagram />
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            <div className="rounded-xl border bg-white p-3"><span className="mb-2 flex size-7 items-center justify-center rounded-full bg-emerald-100 text-xs font-semibold text-emerald-900">1</span><p><strong>Mencerna</strong> Makanan diuraikan menjadi komponen yang lebih kecil sehingga dapat diproses oleh tubuh.</p></div>
            <div className="rounded-xl border bg-white p-3"><span className="mb-2 flex size-7 items-center justify-center rounded-full bg-emerald-100 text-xs font-semibold text-emerald-900">2</span><p><strong>Menyerap</strong> Zat gizi melewati lapisan usus dan masuk ke dalam sirkulasi; sebagian besar penyerapan zat gizi terjadi di usus halus.</p></div>
            <div className="rounded-xl border bg-white p-3"><span className="mb-2 flex size-7 items-center justify-center rounded-full bg-emerald-100 text-xs font-semibold text-emerald-900">3</span><p><strong>Mengangkut</strong> Darah dan limfa membawa komponen yang telah diserap menuju jaringan dan organ.</p></div>
            <div className="rounded-xl border bg-white p-3"><span className="mb-2 flex size-7 items-center justify-center rounded-full bg-emerald-100 text-xs font-semibold text-emerald-900">4</span><p><strong>Menggunakan atau menyimpan</strong> Sel menggunakan zat gizi untuk menghasilkan energi, membentuk struktur, memperbaiki jaringan, dan mengatur fungsi tubuh; sebagian zat gizi disimpan untuk digunakan kemudian.</p></div>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
            Tubuh juga mengatur proses pencernaan, penyimpanan, dan ekskresi. Diagram ini sengaja disederhanakan; proses metabolisme sebenarnya melibatkan banyak jalur yang saling berinteraksi.
          </p>
        </section>

        <section aria-labelledby="nutrition-diet-quality" className="border-t py-6">
          <div className="mb-4 flex items-start gap-3">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-emerald-100 font-heading text-sm text-emerald-900">05</span>
            <div>
              <span className="text-[10px] font-bold tracking-[0.12em] text-muted-foreground">LIHAT LEBIH DARI SEKADAR JENIS MAKANAN</span>
              <h3 className="mt-1" id="nutrition-diet-quality">Kualitas pola makan dan konteks sehari-hari</h3>
            </div>
          </div>
          <p>
            <strong>Pola makan (dietary pattern)</strong> adalah kombinasi makanan dan minuman yang biasanya dikonsumsi seseorang dalam jangka waktu tertentu. Menilai pola makan secara keseluruhan memberikan gambaran yang lebih lengkap dibandingkan hanya menilai satu bahan makanan atau satu kali makan. Organisasi Kesehatan Dunia (WHO) merangkum pola makan sehat ke dalam empat prinsip:
          </p>
          <div className="my-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            <article className="rounded-xl border bg-white p-4"><span className="text-xs font-bold text-emerald-700">01</span><h4 className="mb-1 mt-2 font-semibold text-foreground">Kecukupan</h4><p className="text-xs leading-relaxed">Menyediakan energi dan zat gizi yang dibutuhkan untuk mendukung kesehatan serta membantu mencegah kekurangan zat gizi.</p></article>
            <article className="rounded-xl border bg-white p-4"><span className="text-xs font-bold text-emerald-700">02</span><h4 className="mb-1 mt-2 font-semibold text-foreground">Keseimbangan</h4><p className="text-xs leading-relaxed">Menyeimbangkan asupan energi dengan energi yang dikeluarkan tubuh serta mencakup keseimbangan sumber energi yang sesuai.</p></article>
            <article className="rounded-xl border bg-white p-4"><span className="text-xs font-bold text-emerald-700">03</span><h4 className="mb-1 mt-2 font-semibold text-foreground">Moderasi</h4><p className="text-xs leading-relaxed">Membatasi komponen makanan yang dapat membahayakan kesehatan jika dikonsumsi secara berlebihan.</p></article>
            <article className="rounded-xl border bg-white p-4"><span className="text-xs font-bold text-emerald-700">04</span><h4 className="mb-1 mt-2 font-semibold text-foreground">Keanekaragaman</h4><p className="text-xs leading-relaxed">Mencakup beragam makanan bergizi, baik di dalam satu kelompok pangan maupun antar kelompok pangan.</p></article>
          </div>
          <div className="my-4 flex items-start gap-3 rounded-xl border border-sky-200 bg-sky-50/70 p-4">
            <ShieldCheck className="mt-1 size-5 shrink-0 text-sky-800" />
            <p><strong>Keamanan pangan juga penting.</strong> Makanan bergizi juga perlu ditangani dan disimpan dengan aman untuk mengurangi risiko kontaminasi mikroba atau bahan kimia.</p>
          </div>
          <p>
            <strong>Keseimbangan energi (energy balance)</strong> adalah hubungan antara energi yang diperoleh dari makanan dan minuman dengan energi yang digunakan oleh tubuh. Keseimbangan energi merupakan salah satu aspek ilmu gizi, bukan ukuran lengkap untuk menilai kualitas pola makan atau status gizi. Kebutuhan energi berubah sesuai faktor seperti pertumbuhan, aktivitas, kondisi kesehatan, dan tahap kehidupan. Oleh karena itu, materi umum seperti ini tidak dapat menetapkan target kalori untuk setiap individu.
          </p>
          <Card className="my-5 border-emerald-100 bg-emerald-50/40 ring-0">
            <CardContent className="space-y-4 p-4 sm:p-5">
              <div className="flex items-start gap-3">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-emerald-100 text-emerald-800"><BookOpen size={17} /></span>
                <div><strong className="block text-sm">Contoh konsep: makanan dengan komposisi beragam</strong><small className="text-xs leading-relaxed text-muted-foreground">Gunakan kombinasi ini untuk berlatih mengidentifikasi zat gizi, bukan untuk menentukan takaran porsi.</small></div>
              </div>
              <div className="grid gap-2 sm:grid-cols-3">
                <div className="rounded-lg border bg-white p-3"><strong className="block text-xs">Nasi atau makanan pokok lainnya</strong><span className="mt-1 block text-xs leading-relaxed text-muted-foreground">Menyediakan karbohidrat; pilihan biji-bijian utuh juga dapat menyediakan serat.</span></div>
                <div className="rounded-lg border bg-white p-3"><strong className="block text-xs">Tempe, tahu, telur, atau ikan</strong><span className="mt-1 block text-xs leading-relaxed text-muted-foreground">Menyumbang protein; komposisi zat gizi berbeda pada setiap jenis makanan.</span></div>
                <div className="rounded-lg border bg-white p-3"><strong className="block text-xs">Sayuran, buah-buahan, dan air</strong><span className="mt-1 block text-xs leading-relaxed text-muted-foreground">Dapat menyumbang serat, air, vitamin, mineral, dan komponen makanan lainnya.</span></div>
              </div>
              <p className="text-xs leading-relaxed text-muted-foreground">
                Contoh ini hanya menggambarkan kombinasi makanan Indonesia. Contoh tersebut bukan rencana makan individual, rekomendasi porsi, atau pengganti saran klinis.
              </p>
            </CardContent>
          </Card>
          <p>
            Tidak ada satu pola makan atau target kalori yang sesuai untuk semua orang. Kebutuhan dan rekomendasi gizi berbeda-beda berdasarkan usia, pertumbuhan, kehamilan atau menyusui, aktivitas fisik, kondisi kesehatan, penggunaan obat, budaya, akses terhadap pangan, dan keadaan pribadi. Saran terapi atau rekomendasi gizi yang bersifat individual sebaiknya diberikan oleh tenaga kesehatan yang memiliki kualifikasi sesuai.
          </p>
        </section>

        <section aria-labelledby="nutrition-knowledge-check" className="border-t py-6">
          <div className="mb-4 flex items-start gap-3">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-emerald-100 font-heading text-sm text-emerald-900">06</span>
            <div>
              <span className="text-[10px] font-bold tracking-[0.12em] text-muted-foreground">BERHENTI SEJENAK DAN INGAT KEMBALI</span>
              <h3 className="mt-1" id="nutrition-knowledge-check">Uji pemahaman singkat</h3>
            </div>
          </div>
          <p className="mb-4">Makronutrien penghasil energi manakah yang menyediakan sekitar 9 kkal per gram?</p>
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
                ? 'Benar. Lemak menyediakan sekitar 9 kkal/g, sedangkan karbohidrat dan protein menyediakan sekitar 4 kkal/g.'
                : 'Belum tepat. Ingat kembali faktor konversi energi secara umum: karbohidrat 4, protein 4, dan lemak 9 kkal/g.'}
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
            <div className="grid gap-1 py-3 sm:grid-cols-[150px_1fr]"><dt className="font-semibold text-foreground">Zat gizi</dt><dd>Komponen makanan yang berkontribusi terhadap penyediaan energi, pembentukan struktur tubuh, atau pengaturan proses tubuh.</dd></div>
            <div className="grid gap-1 py-3 sm:grid-cols-[150px_1fr]"><dt className="font-semibold text-foreground">Makronutrien</dt><dd>Zat gizi yang umumnya dibutuhkan dalam jumlah lebih besar. Istilah ini menggambarkan jumlah kebutuhan, bukan tingkat kepentingannya.</dd></div>
            <div className="grid gap-1 py-3 sm:grid-cols-[150px_1fr]"><dt className="font-semibold text-foreground">Mikronutrien</dt><dd>Vitamin atau mineral yang umumnya dibutuhkan dalam jumlah lebih kecil; mikronutrien tidak menghasilkan kalori.</dd></div>
            <div className="grid gap-1 py-3 sm:grid-cols-[150px_1fr]"><dt className="font-semibold text-foreground">Pencernaan</dt><dd>Proses mekanis dan kimiawi yang menguraikan makanan menjadi komponen yang dapat diproses oleh tubuh.</dd></div>
            <div className="grid gap-1 py-3 sm:grid-cols-[150px_1fr]"><dt className="font-semibold text-foreground">Metabolisme</dt><dd>Rangkaian reaksi kimia yang memungkinkan tubuh mengubah dan menggunakan berbagai zat.</dd></div>
            <div className="grid gap-1 py-3 sm:grid-cols-[150px_1fr]"><dt className="font-semibold text-foreground">Pola makan</dt><dd>Kombinasi makanan dan minuman yang biasanya dikonsumsi seseorang dalam jangka waktu tertentu.</dd></div>
          </dl>
        </details>

        <section aria-labelledby="nutrition-takeaways" className="my-5 rounded-xl border border-emerald-100 bg-emerald-50/60 p-4 sm:p-5">
          <h3 className="flex items-center gap-2 text-lg" id="nutrition-takeaways"><Check className="size-5 text-emerald-700" /> Poin-poin utama</h3>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed">
            <li>Ilmu gizi menghubungkan makanan dan komponen-komponennya dengan proses tubuh serta kesehatan sepanjang kehidupan.</li>
            <li>Enam kelompok zat gizi adalah karbohidrat, protein, lemak, vitamin, mineral, dan air.</li>
            <li>Karbohidrat, protein, dan lemak menghasilkan energi; vitamin, mineral, dan air tidak menghasilkan kalori.</li>
            <li>Pola makan sehat menekankan kecukupan, keseimbangan, moderasi, keanekaragaman, dan keamanan pangan dengan mempertimbangkan kebutuhan setiap individu.</li>
          </ul>
        </section>

        <footer className="border-t py-6">
          <h3 className="text-lg">Bacaan lebih lanjut</h3>
          <p className="mb-3 mt-2 text-xs leading-relaxed">Catatan pembelajaran ini merangkum konsep-konsep dasar dan bukan merupakan pedoman klinis.</p>
          <ul className="space-y-3 text-xs leading-relaxed">
            <li>
              <a className="font-medium text-emerald-800 underline-offset-2 hover:underline" href="https://medlineplus.gov/nutrition.html" rel="noreferrer" target="_blank">
                MedlinePlus (Perpustakaan Kedokteran Nasional Amerika Serikat), Ilmu Gizi
              </a>
              <span>— zat gizi, fungsi, dan dasar-dasar ilmu gizi.</span>
            </li>
            <li>
              <a className="font-medium text-emerald-800 underline-offset-2 hover:underline" href="https://www.who.int/news-room/fact-sheets/detail/healthy-diet" rel="noreferrer" target="_blank">
                Organisasi Kesehatan Dunia (WHO), Pola Makan Sehat
              </a>
              <span>— prinsip kecukupan, keseimbangan, moderasi, keanekaragaman, dan keamanan pangan.</span>
            </li>
            <li>
              <a className="font-medium text-emerald-800 underline-offset-2 hover:underline" href="https://www.niddk.nih.gov/health-information/digestive-diseases/digestive-system-how-it-works" rel="noreferrer" target="_blank">
                Institut Nasional Diabetes serta Penyakit Pencernaan dan Ginjal, Sistem Pencernaan dan Cara Kerjanya
              </a>
              <span>— pencernaan, penyerapan, pengangkutan, dan pemanfaatan zat gizi.</span>
            </li>
            <li>
              <a className="font-medium text-emerald-800 underline-offset-2 hover:underline" href="https://www.fda.gov/food/nutrition-facts-label/how-understand-and-use-nutrition-facts-label" rel="noreferrer" target="_blank">
                Badan Pengawas Obat dan Makanan Amerika Serikat (FDA), Cara Memahami dan Menggunakan Label Informasi Nilai Gizi
              </a>
              <span>— cara membaca informasi takaran saji, kalori, dan zat gizi pada label makanan.</span>
            </li>
          </ul>
          <Button asChild className="mt-4 h-auto p-0 text-emerald-800" variant="link">
            <a href="#nutrition-objectives">Kembali ke tujuan pembelajaran <ArrowRight /></a>
          </Button>
        </footer>
      </div>
    </article>
  )
}

export default IntroductionToHumanNutrition
