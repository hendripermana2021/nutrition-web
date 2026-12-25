import type { StudyLesson } from '../lessonTypes'

// Bacaan: WHO Basic Epidemiology (2006), Bab 5, hlm. 87–89 (interaksi dan banyak penyebab); Bab 2, hlm. 34–36 (perbandingan absolut dan relatif); Bab 3, hlm. 55–57 (perancu).
// https://iris.who.int/bitstream/handle/10665/43541/9241547073_eng.pdf?sequence=1#page=100

const lesson: StudyLesson = {
  topic: 'Modifikasi Efek',
  englishTitle: 'Effect Modification',
  introduction: 'Modifikasi efek (effect modification) terjadi ketika besar hubungan atau efek paparan terhadap hasil berbeda menurut tingkat variabel lain. Ini bukan otomatis kesalahan yang harus dihilangkan. Perbedaan itu dapat bermakna bagi kelompok masyarakat, tetapi bergantung pada skala ukuran yang digunakan serta kualitas bukti.',
  objectives: [
    'Memahami perbedaan besarnya asosiasi antarkelompok.',
    'Membedakan skala absolut dan relatif.',
    'Membedakan modifikasi efek dari perancu.',
    'Menafsirkan analisis subkelompok dan interaksi secara hati-hati.',
    "Membedakan temuan strata laki-laki/perempuan pada tesis dari bukti formal interaksi.",
  ],
  analogy: "Hujan yang sama dapat membuat orang tanpa payung lebih basah daripada orang berpayung. Dampak paparan bisa berbeda menurut kelompok. Ukur perbedaannya pada skala yang ditentukan.",
  map: [
    'Tentukan paparan dan outcome',
    'Pilih modifier dan skala',
    'Hitung asosiasi tiap strata',
    'Bandingkan estimasi dan ketidakpastian',
    'Laporkan perbedaan yang relevan',
  ],
  sections: [
    {
      title: '1. Mengapa efek dapat berbeda?',
      paragraphs: [
        'Hubungan paparan dengan outcome dapat berbeda menurut usia, kondisi awal, atau karakteristik lain. Contoh dalam WHO adalah interaksi dua paparan, merokok dan asbestos, dalam kaitan dengan kanker paru. Prinsipnya adalah peran gabungan faktor, bukan semua orang pasti memiliki hasil yang sama.',
        'Dalam penelitian caregiving, dukungan keluarga mungkin memodifikasi hubungan caregiving dan keteraturan makan. Ini hipotesis, bukan fakta yang telah dibuktikan.',
      ],
    },
    {
      title: '2. Contoh angka pada skala absolut dan relatif',
      paragraphs: [
        'Data hipotetis: pada kelompok dukungan keluarga rendah, risiko outcome adalah 40% bagi terpapar dan 20% bagi pembanding. RD = 20 poin persentase; RR = 2. Pada dukungan tinggi, risikonya 10% versus 5%. RD = 5 poin persentase; RR = 2.',
        'Pada skala absolut (RD), perbedaan berbeda antara strata (20 vs 5 poin persentase). Pada skala relatif (RR), efek teramati sama (2 vs 2). Jadi kesimpulan modifikasi efek dapat berbeda menurut ukuran.',
      ],
      points: [
        'Dukungan rendah: RD 20 poin persentase; RR 2.',
        'Dukungan tinggi: RD 5 poin persentase; RR 2.',
        'Interaksi aditif dinilai dari selisih; multiplikatif dari rasio.',
      ],
    },
    {
      title: '3. Perancu versus modifikasi efek',
      paragraphs: [
        'Perancu membuat perbandingan kasar mencampur pengaruh faktor lain. Tujuan pengendaliannya adalah memperoleh estimasi yang lebih sesuai dengan pertanyaan penelitian.',
        'Modifikasi efek menggambarkan perbedaan besarnya hubungan antar tingkat variabel. Bila perbedaan didukung bukti dan relevan, jangan disembunyikan di balik satu angka rata-rata. Sebuah variabel dapat berperan sebagai perancu sekaligus modifier pada pertanyaan yang berbeda.',
      ],
    },
    {
      title: '4. Bagaimana menilainya?',
      paragraphs: [
        'Tentukan variabel modifier sebelum melihat banyak hasil. Hitung ukuran asosiasi dan interval kepercayaan pada tiap strata, pilih skala berdasarkan tujuan penelitian, dan bila sesuai gunakan uji interaksi. Pada model log-link, interaksi produk menguji perubahan rasio; pada model linear untuk risiko, interaksi produk berkaitan dengan perbedaan absolut.',
        'Signifikan pada satu strata tetapi tidak pada strata lain bukan bukti bahwa kedua estimasi berbeda. Uji perbedaan langsung dan perhatikan ukuran sampel, interval, serta banyaknya pengujian.',
      ],
    },
    {
      title: '5. Aplikasi penelitian caregiving',
      paragraphs: [
        'Contoh pertanyaan: apakah asosiasi antara durasi caregiving dan kebiasaan makan berbeda antara perempuan dengan dukungan keluarga rendah dan tinggi? Definisikan dukungan, durasi, dan outcome sebelum analisis.',
        'Jika data potong lintang, gunakan ukuran asosiasi prevalensi atau skor yang sesuai alih-alih menyebut risiko kejadian baru. Laporkan hasil tiap strata, skala, interval kepercayaan, dan keterbatasan kausal.',
      ],
    },
    {
      title: "Studi kasus tesis S2 dan pengembangan S3",
      paragraphs: [
        "Tabel 3 tesis Ivo Yuliana (2026) mencatat proporsi melewatkan sarapan pada laki-laki non-caregiver 23,3% dan caregiver orang tua ≥21 jam/minggu 39,9%, sedangkan pada perempuan 22,4% dan 13,4%. Selisih proporsi tersesuaikan yang dilaporkan masing-masing +16,6 dan −9,0 poin persentase. Ini perhitungan deskriptif dari estimasi tabel, bukan hasil uji interaksi.",
        "Perbedaan p-value antarstrata tidak membuktikan efek berbeda. Ketidakpastian pada strata kecil, pemilihan skala, confounding dan banyaknya pengujian dapat memengaruhi kesimpulan. Besarnya kontras dapat berbeda tanpa bukti statistik yang cukup.",
        "Pengayaan S3: tentukan hipotesis interaksi caregiving × jenis kelamin atau dukungan sosial sebelum analisis. Laporkan estimasi per strata, interval kepercayaan, serta kontras interaksi pada skala absolut dan/atau relatif yang didefinisikan. WHO (2006, bab 5, hlm. 87–89) membahas peran gabungan beberapa penyebab; pengujian interaksi spesifik skala merupakan pengayaan.",
      ],
    },
    {
      title: 'Bacaan sumber',
      paragraphs: [
        "Ivo Yuliana (2026). Associations of Caregiving Time with Dietary Habits and Lifestyles Among Japanese Adults. Tesis S2, Ehime University; Metode, Hasil, Diskusi, Tabel 1–4. Dokumen sumber dalam proyek.",
        'Bonita R, Beaglehole R, Kjellström T. Basic Epidemiology, edisi kedua (WHO, 2006). Bab 5, hlm. 87–89 (interaksi dan banyak penyebab); Bab 2, hlm. 34–36 (perbandingan absolut dan relatif); Bab 3, hlm. 55–57 (perancu).',
        'Buku WHO membahas interaction secara konseptual. Modifikasi efek spesifik-skala, uji interaksi model, dan interpretasi subkelompok adalah pengayaan metodologis pada materi ini.',
        'Angka yang dirujuk secara eksplisit ke tesis S2 berasal dari dokumen penelitian. Analogi, latihan hitung hipotetis, dan usulan S3 adalah pengayaan pembelajaran, bukan hasil tambahan dari tesis.',
      ],
    },
  ],
  example: 'Pada contoh dukungan rendah, RR 40%/20%=2; pada dukungan tinggi, RR 10%/5%=2. Namun RD adalah 20 vs 5 poin persentase. Modifikasi efek tampak pada skala absolut dalam angka contoh, tetapi tidak pada skala rasio.',
  takeaways: [
    'Modifikasi efek berbeda dari perancuan.',
    'Skala absolut dan relatif dapat menghasilkan kesimpulan berbeda.',
    'Laporkan estimasi per strata dan ketidakpastian.',
    'Jangan menyimpulkan perbedaan hanya dari p-value tiap kelompok.',
    "Perbedaan hasil laki-laki dan perempuan dalam tesis memunculkan hipotesis, bukan bukti final modifikasi efek.",
  ],
  quiz: {
    question: 'RR dua strata sama-sama 2, tetapi RD masing-masing 20 dan 5 poin persentase. Apa kesimpulan pada angka ilustratif ini?',
    options: [
      'Ada perbedaan pada skala absolut, tidak pada skala relatif',
      'Ada perbedaan hanya pada skala relatif',
      'Tidak mungkin ada modifikasi efek',
      'Kedua strata pasti memiliki perancu',
    ],
    answer: 'Ada perbedaan pada skala absolut, tidak pada skala relatif',
    explanation: 'Risk difference berbeda sedangkan risk ratio sama. Penilaian modifikasi efek bergantung pada skala; bukti pada data nyata masih memerlukan ketidakpastian.',
  },
  glossary: [
    {
      term: 'Effect modification',
      definition: 'Perbedaan besar efek atau asosiasi paparan menurut tingkat variabel lain pada skala tertentu.',
    },
    {
      term: 'Strata',
      definition: 'Subkelompok berdasarkan karakteristik tertentu.',
    },
    {
      term: 'Interaksi aditif',
      definition: 'Perbedaan efek pada skala selisih.',
    },
    {
      term: 'Interaksi multiplikatif',
      definition: 'Perbedaan efek pada skala rasio.',
    },
    {
      term: 'Uji interaksi',
      definition: 'Uji statistik terhadap perbedaan asosiasi antartingkat variabel pada skala model.',
    },
  ],
}

export default lesson
