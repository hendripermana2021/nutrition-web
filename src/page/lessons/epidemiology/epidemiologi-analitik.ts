import type { StudyLesson } from '../lessonTypes'

// Bacaan: WHO Basic Epidemiology (2006), Bab 2, hlm. 20–22 dan 34–36 (ukuran insidensi dan perbandingan); Bab 3, hlm. 44–58 (rancangan dan kesalahan); Bab 4, hlm. 70–72 (inferensi).
// https://iris.who.int/bitstream/handle/10665/43541/9241547073_eng.pdf?sequence=1#page=33
// FAO Dietary Assessment (2018), Bab 4, hlm. 79–85 (tujuan, desain, dan pemilihan metode).
// https://www.fao.org/3/i9940en/I9940EN.pdf#page=97

const lesson: StudyLesson = {
  topic: 'Epidemiologi Analitik',
  englishTitle: 'Analytical Epidemiology',
  introduction: 'Epidemiologi analitik mempelajari apakah suatu paparan berkaitan dengan hasil kesehatan melalui perbandingan kelompok. Tujuannya mengukur arah dan besar hubungan sekaligus menilai apakah hubungan tersebut dapat dijelaskan oleh kesalahan, perancu, atau variasi kebetulan.',
  objectives: [
    'Membedakan paparan, outcome, dan kelompok pembanding.',
    'Memahami ukuran asosiasi absolut dan relatif.',
    'Memilih ukuran yang sesuai desain.',
    'Menafsirkan ketidakpastian tanpa mengklaim sebab-akibat.',
  ],
  analogy: 'Buku WHO memberikan contoh membandingkan kelompok dengan riwayat merokok yang berbeda untuk mengukur kejadian stroke. Bayangkan dua kelas yang ingin dibandingkan hasil ujiannya: melihat nilai satu kelas saja tidak cukup. Kita perlu kelas pembanding, ukuran kelompok, dan kondisi lain yang dapat memengaruhi nilai.',
  map: [
    'Tentukan paparan dan outcome',
    'Pilih kelompok pembanding',
    'Hitung ukuran asosiasi',
    'Periksa bias, perancu, dan ketidakpastian',
    'Tafsirkan sesuai desain',
  ],
  sections: [
    {
      title: '1. Paparan, outcome, dan pertanyaan',
      paragraphs: [
        'Paparan (exposure) adalah faktor yang ingin diteliti, misalnya waktu caregiving per minggu. Outcome dapat berupa penyakit, skor kebiasaan makan, atau aktivitas fisik. Tentukan cara mengukur keduanya dan periode yang konsisten.',
        'Kelompok pembanding memberikan informasi tentang keadaan pada tingkat paparan lain. Pada analisis observasional, kelompok tidak otomatis sama dalam karakteristik selain paparan.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=1200&q=80',
        alt: 'Makanan sehat dengan berbagai sayuran',
        caption: 'Kebiasaan makan dapat menjadi salah satu paparan dalam penelitian gizi.',
      },
    },
    {
      title: '2. Ukuran asosiasi absolut dan relatif',
      paragraphs: [
        'Dalam kohort hipotetis dengan tindak lanjut satu tahun, 20 dari 100 peserta terpapar mengalami kejadian baru dan 10 dari 100 peserta tidak terpapar mengalaminya. Risiko adalah 20% dan 10%.',
        'Risk difference (RD) = 20% − 10% = 10 poin persentase. Risk ratio (RR) = 20% ÷ 10% = 2. Selisih menunjukkan besarnya perbedaan absolut; rasio menunjukkan dua kali risiko. Keduanya menggambarkan hubungan yang teramati.',
      ],
      points: [
        'RD = risiko terpapar − risiko pembanding.',
        'RR = risiko terpapar ÷ risiko pembanding.',
        'Ukuran absolut dan relatif memberi informasi berbeda.',
      ],
    },
    {
      title: '3. Pilih ukuran sesuai rancangan',
      paragraphs: [
        'Studi kohort dapat mengukur risiko dan laju insidensi; masing-masing dapat dibandingkan dengan RR dan incidence rate ratio. Studi potong lintang dapat membandingkan prevalensi menggunakan PR atau prevalence odds ratio.',
        'Studi kasus-kontrol konvensional menggunakan odds ratio (OR), karena jumlah kasus dan kontrol dipilih berdasarkan outcome. Odds adalah p/(1 − p), bukan probabilitas. Jika outcome umum, OR dapat terlihat lebih jauh dari 1 daripada PR atau RR.',
      ],
    },
    {
      title: '4. Mengapa asosiasi belum membuktikan penyebab?',
      paragraphs: [
        'Perbedaan mungkin dipengaruhi bias seleksi, pengukuran yang keliru, atau perancu. Contoh WHO: hubungan minum kopi dan penyakit jantung bisa dipengaruhi kebiasaan merokok.',
        'Usahakan pengumpulan data konsisten, kelompok pembanding yang tepat, dan pemilihan variabel penyesuaian berdasarkan pengetahuan kausal.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1200&q=80',
        alt: 'Peneliti meninjau dokumen dan hasil analisis',
        caption: 'Hasil penelitian harus diperiksa terhadap kemungkinan bias, perancu, dan variasi acak.',
      },
    },
    {
      title: '5. Interval kepercayaan dan p-value',
      paragraphs: [
        'Interval kepercayaan 95% memberikan rentang nilai estimasi yang kompatibel dengan data dan asumsi model; prosedur ini akan mencakup parameter sebenarnya pada sekitar 95% pengulangan yang sebanding. Interval lebar menunjukkan presisi rendah.',
        'Untuk rasio, nilai netral adalah 1; untuk selisih, 0. P-value kecil tidak memberi peluang bahwa hipotesis nol benar dan tidak menjamin dampak penting atau hubungan kausal. Laporkan ukuran asosiasi, interval, dan konteks.',
      ],
    },
    {
      title: '6. Penerapan dalam penelitian caregiving',
      paragraphs: [
        'Untuk desain potong lintang, durasi caregiving dapat dibandingkan dengan skor kebiasaan makan atau aktivitas fisik. Gunakan ukuran yang sesuai jenis outcome; bila skor numerik, perbedaan mean atau koefisien regresi mungkin lebih relevan daripada OR.',
        'Hasil sebaiknya dilaporkan sebagai hubungan yang ditemukan, misalnya durasi caregiving berkaitan dengan prevalensi perilaku tertentu, bukan menyebabkan perilaku tersebut.',
      ],
    },
    {
      title: 'Bacaan sumber',
      paragraphs: [
        'Bonita R, Beaglehole R, Kjellström T. Basic Epidemiology, edisi kedua (WHO, 2006). Bab 2, hlm. 20–22 dan 34–36 (ukuran insidensi dan perbandingan); Bab 3, hlm. 44–58 (rancangan dan kesalahan); Bab 4, hlm. 70–72 (inferensi).',
        'FAO. Dietary Assessment (2018). Bab 4, hlm. 79–85 (tujuan, desain, dan pemilihan metode).',
        'PR, prevalence odds ratio, dan pilihan model untuk outcome numerik merupakan penjelasan metodologis pelengkap, bukan kutipan langsung dari bab tersebut.',
        'Angka, cerita analogi, dan skenario caregiving pada materi ini adalah contoh pembelajaran ilustratif, bukan hasil penelitian nyata, kecuali dinyatakan sebagai contoh historis dari buku.',
      ],
    },
  ],
  example: 'Pada kohort ilustratif, risiko kejadian baru 20/100 (20%) pada kelompok terpapar dan 10/100 (10%) pada pembanding. RR = 2 dan RD = 10 poin persentase. Untuk menilai apakah paparan menyebabkan kejadian, masih diperlukan pemeriksaan desain, perancu, bias, dan ketidakpastian.',
  takeaways: [
    'Gunakan pembanding yang relevan.',
    'Pilih RR, RD, IRR, PR, atau OR berdasarkan desain dan outcome.',
    'Odds berbeda dengan risiko.',
    'Laporkan estimasi, interval kepercayaan, dan keterbatasan.',
  ],
  quiz: {
    question: 'Risiko pada kelompok terpapar 20% dan pembanding 10%. Berapa RR dan RD?',
    options: [
      'RR 2; RD 10 poin persentase',
      'RR 10; RD 2%',
      'RR 0,5; RD 10 poin persentase',
      'RR 2; RD 30%',
    ],
    answer: 'RR 2; RD 10 poin persentase',
    explanation: 'RR adalah pembagian 0,20/0,10 = 2. RD adalah 0,20 − 0,10 = 0,10.',
  },
  glossary: [
    {
      term: 'RR',
      definition: 'Rasio dua risiko pada periode yang sebanding.',
    },
    {
      term: 'RD',
      definition: 'Selisih dua risiko.',
    },
    {
      term: 'OR',
      definition: 'Rasio dua odds.',
    },
    {
      term: 'PR',
      definition: 'Rasio dua prevalensi.',
    },
    {
      term: 'Confidence interval',
      definition: 'Rentang estimasi berdasarkan prosedur dan asumsi statistik.',
    },
    {
      term: 'Asosiasi',
      definition: 'Keterkaitan statistik yang belum tentu kausal.',
    },
  ],
}

export default lesson
