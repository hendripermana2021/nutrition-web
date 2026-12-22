import type { StudyLesson } from '../lessonTypes'

// Bacaan: WHO Basic Epidemiology (2006), Bab 2, hlm. 15–22 (definisi kasus, frekuensi, case fatality); hlm. 23–30 (mortalitas dan standardisasi); hlm. 34–36 (perbandingan).
// https://iris.who.int/bitstream/handle/10665/43541/9241547073_eng.pdf?sequence=1#page=28

const lesson: StudyLesson = {
  topic: 'Ukuran Frekuensi Penyakit',
  englishTitle: 'Measures of Disease Frequency',
  introduction: 'Ukuran frekuensi penyakit menjawab seberapa banyak masalah kesehatan terjadi dalam suatu populasi. Jumlah kasus, proporsi, prevalensi, risiko, laju insidensi, mortalitas, dan case fatality mempunyai pembilang, penyebut, serta satuan berbeda. Memilih ukuran yang tepat menentukan makna kesimpulan.',
  objectives: [
    'Membedakan jumlah, proporsi, risiko, dan laju.',
    'Memilih pembilang, penyebut, serta periode secara tepat.',
    'Mengenali mortalitas, case fatality dan standardisasi usia.',
    'Menghitung dan menafsirkan ukuran dengan contoh sederhana.',
  ],
  analogy: 'Bayangkan dua sekolah mengikuti lomba olahraga. Sekolah A memiliki 20 peserta cedera dari 200 siswa dan B 10 dari 50 siswa. Melihat jumlah saja membuat A tampak lebih bermasalah, tetapi proporsi A 10% dan B 20%. Seperti Bab 2 WHO, angka perlu kelompok dasar serta waktu yang sesuai agar bisa dibandingkan.',
  map: [
    'Tentukan kondisi dan populasi',
    'Hitung kasus yang sesuai',
    'Pilih penyebut dan periode',
    'Periksa satuan dan perbandingan',
    'Tafsirkan',
  ],
  formula: 'Proporsi = Bagian ÷ Keseluruhan\nPrevalensi titik = Kasus yang ada ÷ Populasi pada waktu yang sama\nRisiko = Kasus baru ÷ Populasi berisiko awal\nLaju insidensi = Kasus baru ÷ Total person-time berisiko\nCase fatality (%) = Kematian karena kondisi di antara kasus ÷ Kasus yang dinilai × 100%',
  sections: [
    {
      title: '1. Jumlah kasus dan proporsi',
      paragraphs: [
        'Count adalah hitungan kejadian atau orang. Proporsi adalah bagian dari keseluruhan, dengan pembilang termasuk penyebut; nilainya antara 0 dan 1, sering ditulis dalam persen.',
        'Contoh: 25 dari 500 peserta memiliki kondisi = 5%. Jumlah 25 membantu memikirkan kebutuhan layanan, tetapi proporsi memberi informasi dalam kaitan ukuran populasi.',
      ],
    },
    {
      title: '2. Prevalensi dan risiko',
      paragraphs: [
        'Prevalensi titik = seluruh orang yang memiliki kondisi pada waktu tertentu dibagi populasi yang sesuai saat itu. Risiko (insidensi kumulatif) = kasus baru selama periode dibagi populasi berisiko awal, jika status akhir peserta lengkap. Bila peserta hilang sebelum akhir periode, dibutuhkan metode yang menangani censoring secara sesuai.',
        'Contoh: 50 dari 1.000 orang memiliki kondisi saat survei (5%). Jika 38 dari 950 orang yang belum memiliki kondisi mengalami kejadian baru selama setahun dengan data lengkap, risiko satu tahun = 4%.',
      ],
    },
    {
      title: '3. Laju insidensi dan person-time',
      paragraphs: [
        'Laju menyatakan kecepatan kejadian baru per total waktu berisiko. Contoh: 10 kejadian selama 200 orang-tahun = 5 per 100 orang-tahun.',
        'Risiko 5% selama satu tahun bukan satuan yang sama dengan laju 5 per 100 orang-tahun, meski pada risiko rendah dan kondisi sederhana nilainya mungkin mendekati.',
      ],
      points: [
        'Risiko: proporsi dan periode.',
        'Laju: kejadian per satuan person-time.',
      ],
    },
    {
      title: '4. Mortalitas versus case fatality',
      paragraphs: [
        'Mortalitas menggambarkan kematian dalam populasi. Contoh hipotetis: 4 kematian akibat suatu penyakit selama 1.000 orang-tahun = 4 per 1.000 orang-tahun (laju mortalitas spesifik penyebab).',
        'Case fatality menggambarkan proporsi orang dengan kondisi tertentu yang meninggal akibat kondisi tersebut dalam periode tindak lanjut yang didefinisikan. Jika dari 40 kasus tersebut 4 meninggal karena penyakit dalam periode yang sama, case fatality = 10%. Penyebutnya kasus, bukan seluruh populasi.',
      ],
    },
    {
      title: '5. Perbandingan populasi dan standardisasi usia',
      paragraphs: [
        'Populasi dengan lebih banyak orang tua dapat memiliki angka penyakit lebih tinggi hanya karena distribusi usia berbeda. Hitung ukuran khusus usia atau gunakan standardisasi dengan distribusi usia acuan yang sama.',
        'Dalam standardisasi langsung, angka khusus usia masing-masing populasi dikalikan bobot kelompok usia dari populasi standar, lalu dijumlahkan. Angka terstandardisasi membantu perbandingan, bukan otomatis angka aktual populasi.',
      ],
    },
    {
      title: '6. Pilih ukuran berdasarkan tujuan',
      paragraphs: [
        'Untuk jumlah kebutuhan layanan, gunakan count dan prevalensi. Untuk kemunculan kondisi baru, gunakan risiko atau laju. Untuk keparahan pada kasus, case fatality (sesuai definisi dan tindak lanjut). Untuk membandingkan kelompok, periksa definisi, periode, satuan, dan struktur populasi.',
        'Studi gizi satu survei dapat menghitung proporsi kebiasaan makan atau aktivitas fisik berdasarkan kriteria, tetapi tidak mengukur insidensi hanya dari data satu waktu.',
      ],
    },
    {
      title: 'Bacaan sumber',
      paragraphs: [
        'Bonita R, Beaglehole R, Kjellström T. Basic Epidemiology, edisi kedua (WHO, 2006). Bab 2, hlm. 15–22 (definisi kasus, frekuensi, case fatality); hlm. 23–30 (mortalitas dan standardisasi); hlm. 34–36 (perbandingan).',
        'Angka, cerita analogi, dan skenario caregiving pada materi ini adalah contoh pembelajaran ilustratif, bukan hasil penelitian nyata, kecuali dinyatakan sebagai contoh historis dari buku.',
      ],
    },
  ],
  example: 'Daerah A: 30 dari 600 orang memiliki kondisi (5%). Daerah B: 20 dari 200 (10%). Daerah A memiliki kasus lebih banyak tetapi prevalensi lebih rendah. Untuk membandingkan risiko kejadian baru, diperlukan data awal bebas kondisi dan tindak lanjut.',
  takeaways: [
    'Pembilang dan penyebut menentukan makna ukuran.',
    'Prevalensi bukan insidensi.',
    'Risiko adalah proporsi; laju menggunakan person-time.',
    'Mortalitas dan case fatality berbeda penyebut.',
    'Standardisasi membantu perbandingan populasi berbeda struktur usia.',
  ],
  quiz: {
    question: 'Ada 10 kasus baru selama 200 orang-tahun pengamatan berisiko. Berapa laju insidensi?',
    options: [
      '5 per 100 orang-tahun',
      '5% pasti selama satu tahun',
      '20 per 100 orang',
      '10%',
    ],
    answer: '5 per 100 orang-tahun',
    explanation: '10/200=0,05 kejadian per orang-tahun, atau 5 per 100 orang-tahun.',
  },
  glossary: [
    {
      term: 'Count',
      definition: 'Hitungan kasus atau kejadian.',
    },
    {
      term: 'Proporsi',
      definition: 'Bagian dari keseluruhan.',
    },
    {
      term: 'Prevalensi',
      definition: 'Proporsi dengan kondisi pada waktu atau periode yang ditentukan.',
    },
    {
      term: 'Risiko',
      definition: 'Proporsi orang berisiko yang mengalami kejadian selama periode.',
    },
    {
      term: 'Laju',
      definition: 'Jumlah kejadian per person-time.',
    },
    {
      term: 'Mortalitas',
      definition: 'Ukuran kematian dalam populasi.',
    },
    {
      term: 'Case fatality',
      definition: 'Proporsi kasus yang meninggal akibat kondisi dalam periode tertentu.',
    },
    {
      term: 'Standardisasi',
      definition: 'Perbandingan yang menggunakan distribusi acuan yang sama.',
    },
  ],
}

export default lesson
