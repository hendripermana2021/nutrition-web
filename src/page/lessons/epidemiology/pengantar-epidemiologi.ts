import type { StudyLesson } from '../lessonTypes'

// Bacaan: WHO Basic Epidemiology (2006), Bab 1, hlm. 1–6 (pengertian dan penggunaan; Kotak 1.1, John Snow); Bab 2, hlm. 17–22 (frekuensi); Bab 3, hlm. 39–40 (deskriptif dan analitik).
// https://iris.who.int/bitstream/handle/10665/43541/9241547073_eng.pdf?sequence=1#page=14
// FAO Dietary Assessment (2018), Bab 4, hlm. 79–85 (tujuan dan pemilihan metode penilaian asupan).
// https://www.fao.org/3/i9940en/I9940EN.pdf#page=97

const lesson: StudyLesson = {
  topic: 'Pengantar Epidemiologi',
  englishTitle: 'Introduction to Epidemiology',
  introduction: 'Epidemiologi adalah ilmu yang mempelajari bagaimana masalah kesehatan tersebar, faktor yang berkaitan dengannya, dan cara menggunakan informasi itu untuk menjaga kesehatan suatu populasi. Fokusnya bukan hanya satu pasien, melainkan kelompok manusia. Hasilnya membantu kita memahami beban masalah, menyelidiki penyebab, merancang pencegahan, dan mengevaluasi program kesehatan.',
  objectives: [
    'Menjelaskan pengertian dan tujuan epidemiologi.',
    'Membedakan pendekatan individu dan populasi.',
    'Memahami distribusi, frekuensi, dan determinan.',
    'Membedakan epidemiologi deskriptif dan analitik.',
    "Mengidentifikasi populasi, paparan, outcome, dan tujuan penelitian pada tesis S2.",
  ],
  analogy: "Bayangkan satu kelas sering terlambat. Guru mencatat siapa yang terlambat, kapan, dan seberapa sering. Lalu guru membandingkan kelompok untuk mencari faktor yang berkaitan. Epidemiologi melakukan hal serupa pada populasi, bukan hanya satu orang.",
  map: [
    'Tentukan masalah dan populasi',
    'Gambarkan orang, tempat, dan waktu',
    'Ukur frekuensi',
    'Teliti faktor yang berkaitan',
    'Gunakan bukti untuk pencegahan',
  ],
  sections: [
    {
      title: '1. Apa yang dipelajari epidemiologi?',
      paragraphs: [
        'Populasi adalah kelompok manusia yang didefinisikan jelas, misalnya seluruh siswa suatu sekolah atau perempuan usia lanjut di suatu wilayah. Masalah kesehatan mencakup penyakit, cedera, kematian, kondisi gizi, dan perilaku kesehatan.',
        'Distribusi menjelaskan pola masalah; determinan menjelaskan faktor yang mungkin memengaruhinya. Epidemiologi menggabungkan kedua informasi tersebut untuk tindakan kesehatan masyarakat.',
      ],
      points: [
        'Distribusi: siapa, di mana, kapan.',
        'Frekuensi: seberapa sering.',
        'Determinan: faktor yang mungkin berkaitan.',
      ],
      image: {
        src: 'https://epidemiology.sph.brown.edu/sites/default/files/styles/wide_xlrg/public/2022-01/epi-research.png?h=1ffd85a4&itok=uNX7xsk1',
        alt: 'Ilustrasi peneliti epidemiologi mengamati mikroorganisme dan grafik kesehatan',
        caption: 'Epidemiologi menggabungkan pengamatan, penelitian, dan analisis data untuk memahami masalah kesehatan.',
        position: 'middle',
      },
    },
    {
      title: '2. Mengapa bukan hanya menghitung kasus?',
      paragraphs: [
        'Sekolah A memiliki 30 kasus dari 300 siswa (10%). Sekolah B memiliki 20 kasus dari 100 siswa (20%). Sekolah A lebih banyak kasus, tetapi proporsi siswa yang sakit lebih besar di B.',
        'Penyebut (denominator) adalah kelompok yang menjadi dasar perhitungan. Perbandingan harus memakai definisi kasus, populasi, dan periode yang sebanding.',
      ],
      points: [
        'Jumlah kasus menunjukkan beban absolut.',
        'Proporsi memudahkan perbandingan kelompok berbeda ukuran.',
      ],
    },
    {
      title: '3. Deskriptif dan analitik',
      paragraphs: [
        'Epidemiologi deskriptif menjelaskan pola penyakit atau keadaan kesehatan. Misalnya, berapa banyak perempuan lansia yang memiliki kebiasaan makan tertentu menurut usia dan daerah tempat tinggal.',
        'Epidemiologi analitik membandingkan kelompok untuk menilai hubungan antara paparan dan hasil. Misalnya, apakah durasi caregiving yang berbeda berkaitan dengan keteraturan makan? Asosiasi tidak otomatis menunjukkan sebab-akibat.',
      ],
      points: [
        'Deskriptif = menggambarkan pola.',
        'Analitik = menguji hubungan dengan pembanding.',
      ],
    },
    {
      title: '4. Dari data ke tindakan',
      paragraphs: [
        'WHO menggambarkan penggunaan epidemiologi melalui contoh John Snow yang membandingkan kematian akibat kolera menurut sumber air minum di London. Perbandingan ini membantu menemukan petunjuk tentang penyebab dan pencegahan.',
        'Setelah bukti terkumpul, program pencegahan perlu dievaluasi. Apakah frekuensi masalah menurun sesudah program? Apakah perubahan juga dapat disebabkan faktor lain? Lindungi privasi peserta dan jangan memberi label buruk kepada kelompok tertentu.',
      ],
      image: {
        src: 'https://www.cdc.gov/training-publichealth101/media/images/croppedGettyImages1248569530.jpg',
        alt: 'Pemantauan data kesehatan masyarakat',
        caption: 'Data kesehatan membantu petugas menentukan tindakan dan memantau perubahan setelah program pencegahan dilakukan.',
        position: 'middle',
      },
    },
    {
      title: '5. Penerapan pada penelitian gizi',
      paragraphs: [
        'Penelitian mengenai caregiving, kebiasaan makan, dan aktivitas fisik dimulai dari pertanyaan yang jelas. Tetapkan perempuan usia lanjut sebagai populasi, tentukan cara mengukur waktu caregiving, pola makan, dan aktivitas fisik, lalu pilih rancangan yang tepat.',
        'Data penelitian menjelaskan kelompok yang diamati. Hasilnya tidak otomatis berlaku bagi semua perempuan lansia atau menjadi rekomendasi klinis individu.',
      ],
    },
    {
      title: "Studi kasus tesis S2 dan pengembangan S3",
      paragraphs: [
        "Tesis Ivo Yuliana (2026), Associations of Caregiving Time with Dietary Habits and Lifestyles Among Japanese Adults, meneliti keterkaitan waktu merawat anggota keluarga (paparan) dengan pola makan dan gaya hidup (outcome). Studi 1 menggunakan data 514 perempuan Jepang usia ≥60 tahun dari Toon Health Study (2015–2018); Studi 2 melaporkan 1.168 peserta dewasa usia 21–69 tahun melalui survei daring (Januari–Februari 2025). Kedua analisisnya potong lintang (Metode Studi 1–2).",
        "Pengukuran dilakukan pada kelompok, kemudian dibandingkan. Pertanyaan analitiknya bukan apakah semua caregiver mempunyai kebiasaan yang sama, melainkan apakah distribusi perilaku berbeda menurut caregiving. Hal ini menerapkan ruang lingkup epidemiologi menurut WHO (2006, bab 1).",
        "Pengayaan S3: gunakan PECO untuk merumuskan pertanyaan; P = populasi caregiver yang ditetapkan, E = jam caregiving lebih tinggi, C = kelompok pembanding yang jelas, O = perilaku makan atau perubahan perilaku. Bila meneliti perubahan, tambahkan periode tindak lanjut. Jangan menganggap asosiasi sebagai kausalitas.",
      ],
    },
    {
      title: 'Bacaan sumber',
      paragraphs: [
        "Ivo Yuliana (2026). Associations of Caregiving Time with Dietary Habits and Lifestyles Among Japanese Adults. Tesis S2, Ehime University; Metode, Hasil, Diskusi, Tabel 1–4. Dokumen sumber dalam proyek.",
        'Bonita R, Beaglehole R, Kjellström T. Basic Epidemiology, edisi kedua (WHO, 2006). Bab 1, hlm. 1–6 (pengertian dan penggunaan; Kotak 1.1, John Snow); Bab 2, hlm. 17–22 (frekuensi); Bab 3, hlm. 39–40 (deskriptif dan analitik).',
        'FAO. Dietary Assessment (2018). Bab 4, hlm. 79–85 (tujuan dan pemilihan metode penilaian asupan).',
        'Angka yang dirujuk secara eksplisit ke tesis S2 berasal dari dokumen penelitian. Analogi, latihan hitung hipotetis, dan usulan S3 adalah pengayaan pembelajaran, bukan hasil tambahan dari tesis.',
      ],
    },
  ],
  example: 'Dalam contoh hipotetis, 40 dari 200 perempuan lansia melaporkan jadwal makan tidak teratur (20%). Angka ini menggambarkan sampel. Peneliti kemudian membandingkan kebiasaan tersebut menurut durasi caregiving dan mempertimbangkan faktor lain, misalnya usia dan kesehatan.',
  takeaways: [
    'Epidemiologi mempelajari kesehatan populasi, bukan hanya pasien.',
    'Frekuensi perlu penyebut yang tepat.',
    'Deskriptif menggambarkan; analitik membandingkan.',
    'Bukti membantu pencegahan, tetapi perlu interpretasi hati-hati.',
    "Penelitian epidemiologi menghubungkan pertanyaan, populasi, pengukuran, pembanding, dan batas kesimpulan.",
  ],
  quiz: {
    question: 'Sekolah A memiliki 30 kasus dari 300 siswa dan B 20 dari 100. Sekolah mana memiliki proporsi kasus lebih besar?',
    options: [
      'Sekolah A',
      'Sekolah B',
      'Sama besar',
      'Tidak dapat menghitung proporsi',
    ],
    answer: 'Sekolah B',
    explanation: 'A = 10%, B = 20%. Jumlah kasus saja tidak cukup untuk membandingkan kelompok.',
  },
  glossary: [
    {
      term: 'Populasi',
      definition: 'Kelompok manusia yang didefinisikan untuk penelitian.',
    },
    {
      term: 'Distribusi',
      definition: 'Pola kesehatan menurut orang, tempat, dan waktu.',
    },
    {
      term: 'Determinan',
      definition: 'Faktor yang memengaruhi atau berkaitan dengan kondisi kesehatan.',
    },
    {
      term: 'Paparan (Exposure)',
      definition: 'Faktor yang sedang diteliti.',
    },
    {
      term: 'Outcome',
      definition: 'Hasil kesehatan atau perilaku yang diukur.',
    },
    {
      term: 'Denominator',
      definition: 'Penyebut atau kelompok dasar perhitungan.',
    },
  ],
}

export default lesson
