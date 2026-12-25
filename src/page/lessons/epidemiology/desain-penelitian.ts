import type { StudyLesson } from '../lessonTypes'

// Bacaan: WHO Basic Epidemiology (2006), Bab 3, hlm. 39–51 (jenis, alur dan perbandingan desain; Tabel 3.1–3.4); hlm. 51–59 (kesalahan, validitas dan etika).
// https://iris.who.int/bitstream/handle/10665/43541/9241547073_eng.pdf?sequence=1#page=52
// FAO Dietary Assessment (2018), Bab 4, hlm. 79–85, Tabel 14–16 (tujuan, desain dan metode penilaian asupan).
// https://www.fao.org/3/i9940en/I9940EN.pdf#page=97

const lesson: StudyLesson = {
  topic: 'Desain Penelitian',
  englishTitle: 'Study Design',
  introduction: 'Desain penelitian adalah rencana untuk menjawab pertanyaan secara ilmiah: siapa yang diteliti, apa yang diukur, kapan dan bagaimana pengukuran dilakukan, serta bagaimana perbandingan dianalisis. Epidemiologi membedakan desain observasional dan eksperimental. Tidak ada satu desain yang terbaik untuk seluruh pertanyaan.',
  objectives: [
    'Memahami desain observasional dan eksperimental.',
    'Membedakan potong lintang, kohort, kasus-kontrol, dan ekologis.',
    'Memahami RCT dan kuasi-eksperimen secara sederhana.',
    'Memilih desain berdasarkan tujuan, kelayakan, dan etika.',
    "Membedakan desain analisis tesis dari desain penelitian sumber dan memilih rancangan S3.",
  ],
  analogy: "Foto memperlihatkan keadaan saat ini. Video memperlihatkan perubahan dari waktu ke waktu. Eksperimen seperti mencoba dua cara yang dibagi secara acak. Pilih cara sesuai pertanyaan yang ingin dijawab.",
  map: [
    'Tentukan pertanyaan populasi, paparan, outcome',
    'Pilih observasional atau eksperimental',
    'Tentukan waktu dan pembanding',
    'Rencanakan pengukuran dan analisis',
    'Evaluasi kualitas dan etika',
  ],
  sections: [
    {
      title: '1. Observasional versus eksperimental',
      paragraphs: [
        'Pada observasional, peneliti tidak menetapkan paparan; ia mengukur keadaan yang berlangsung. Pada eksperimental, peneliti menetapkan intervensi lalu mengamati outcome. Keduanya memerlukan definisi, populasi dan prosedur yang jelas.',
        'Desain dipilih berdasarkan pertanyaan, ketersediaan data, waktu, biaya, serta apakah intervensi etis dan masuk akal.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1200&q=80',
        alt: 'Tenaga kesehatan melakukan pengamatan dan pemeriksaan',
        caption: 'Penelitian dapat dilakukan dengan mengamati kondisi atau menguji suatu intervensi.',
      },
    },
    {
      title: '2. Potong lintang dan ekologis',
      paragraphs: [
        'Potong lintang mengukur variabel pada satu periode, cocok untuk prevalensi dan asosiasi. Urutan sebab-akibat biasanya sulit ditetapkan.',
        'Studi ekologis membandingkan data pada tingkat kelompok, misalnya rata-rata konsumsi pangan dan angka penyakit antarwilayah. Hubungan tingkat kelompok belum tentu berlaku pada individu; kesalahan menarik kesimpulan individu disebut ecological fallacy.',
      ],
    },
    {
      title: '3. Kohort dan kasus-kontrol',
      paragraphs: [
        'Kohort menentukan populasi serta paparan awal lalu mengikuti outcome. Cocok untuk insidensi, urutan waktu, dan beberapa outcome. Dapat lebih lama atau mahal jika kejadian jarang.',
        'Kasus-kontrol memilih kasus dan kontrol dari populasi sumber, lalu membandingkan riwayat paparan. Efisien untuk outcome langka, tetapi pemilihan kontrol dan akurasi informasi penting.',
      ],
      points: [
        'Kohort: arah paparan → outcome.',
        'Kasus-kontrol: mulai dari outcome → riwayat paparan.',
      ],
    },
    {
      title: '4. Eksperimen: RCT dan kuasi-eksperimen',
      paragraphs: [
        'Randomized controlled trial (RCT) membagi peserta ke kelompok intervensi dan pembanding secara acak. Randomisasi membantu menyeimbangkan faktor sebelum intervensi secara rata-rata. Blinding dapat mengurangi bias pengukuran pada situasi yang memungkinkan.',
        'Field trial biasanya berfokus pada pencegahan pada orang berisiko, sedangkan community trial dapat menetapkan intervensi pada tingkat komunitas. Kuasi-eksperimen membandingkan perubahan akibat program tanpa randomisasi, sehingga perlu memperhatikan tren, perbedaan awal, dan penjelasan lain.',
      ],
    },
    {
      title: '5. Memilih desain sesuai tujuan',
      paragraphs: [
        'Jika tujuannya mengetahui proporsi kebiasaan saat ini, pilih survei potong lintang. Jika ingin menilai munculnya kondisi baru, pertimbangkan kohort. Jika outcome jarang, pertimbangkan kasus-kontrol. Jika ingin menguji program yang bisa diterapkan secara etis, pertimbangkan eksperimen.',
        'FAO memetakan metode penilaian asupan menurut tujuan dan desain (Tabel 14–16). Desain penelitian berbeda dari alat pengumpulan data: FFQ merupakan instrumen yang dapat digunakan pada beberapa desain.',
      ],
    },
    {
      title: '6. Contoh rancangan dan etika penelitian',
      paragraphs: [
        'Untuk hubungan caregiving dan kebiasaan makan atau aktivitas fisik perempuan lansia, survei satu periode dapat menjadi opsi untuk tujuan asosiasi. Jika pertanyaannya adalah perubahan selama waktu, tindak lanjut kohort lebih informatif.',
        'Tetapkan peserta, persetujuan, perlindungan data, metode pengukuran, rencana analisis, perancu, serta keterbatasan sebelum pengumpulan. Jangan menyebut desain lebih kuat sebagai otomatis valid; kualitas pelaksanaannya penting.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=80',
        alt: 'Grafik dan data penelitian yang sedang dianalisis',
        caption: 'Kualitas data dan interpretasi yang hati-hati menentukan kekuatan kesimpulan.',
      },
    },
    {
      title: "Studi kasus tesis S2 dan pengembangan S3",
      paragraphs: [
        "Kedua analisis tesis Ivo Yuliana (2026) adalah potong lintang. Studi 1 memakai data dari Toon Health Study, sebuah kohort prospektif, tetapi tesis tidak menggunakan tindak lanjut untuk analisis ini. Studi 2 memakai survei daring pada Januari–Februari 2025. Sumber data kohort tidak otomatis menjadikan setiap analisis sebagai analisis kohort.",
        "WHO (2006, bab 3, hlm. 39–49) membedakan desain observasional berdasarkan cara pemilihan peserta, waktu pengukuran, serta hubungan paparan dan outcome. FAO (2018, bab 4) membantu memilih metode penilaian diet sesuai tujuan dan desain.",
        "Pengayaan S3: bila pertanyaan menyangkut perubahan setelah caregiving dimulai, kohort dengan pengukuran berulang lebih informatif. Bila ingin menguji program dukungan makan bagi caregiver, pertimbangkan uji intervensi yang layak dan etis. Jangan mengacak beban caregiving yang berpotensi merugikan. Pilih desain berdasarkan estimand, kelayakan, etika, dan anggaran.",
      ],
    },
    {
      title: 'Bacaan sumber',
      paragraphs: [
        "Ivo Yuliana (2026). Associations of Caregiving Time with Dietary Habits and Lifestyles Among Japanese Adults. Tesis S2, Ehime University; Metode, Hasil, Diskusi, Tabel 1–4. Dokumen sumber dalam proyek.",
        'Bonita R, Beaglehole R, Kjellström T. Basic Epidemiology, edisi kedua (WHO, 2006). Bab 3, hlm. 39–51 (jenis, alur dan perbandingan desain; Tabel 3.1–3.4); hlm. 51–59 (kesalahan, validitas dan etika).',
        'FAO. Dietary Assessment (2018). Bab 4, hlm. 79–85, Tabel 14–16 (tujuan, desain dan metode penilaian asupan).',
        'Kuasi-eksperimen merupakan pengayaan ringkas; buku WHO menitikberatkan tipe studi observasional dan eksperimental utama.',
        'Angka yang dirujuk secara eksplisit ke tesis S2 berasal dari dokumen penelitian. Analogi, latihan hitung hipotetis, dan usulan S3 adalah pengayaan pembelajaran, bukan hasil tambahan dari tesis.',
      ],
    },
  ],
  example: 'Peneliti ingin mengukur prevalensi suatu kebiasaan makan dan asosiasinya dengan caregiving pada perempuan lansia dalam satu survei. Desain potong lintang analitik sesuai dengan pertanyaan tersebut. Jika ingin mengetahui perubahan kebiasaan setelah caregiving mulai, dibutuhkan data waktu yang lebih informatif, misalnya kohort.',
  takeaways: [
    'Pertanyaan penelitian menentukan desain.',
    'Observasional mengamati; eksperimen menetapkan intervensi.',
    'Potong lintang, kohort, dan kasus-kontrol memiliki arah pengamatan berbeda.',
    'Kualitas pelaksanaan dan etika sama penting dengan desain.',
    "Desain yang dipilih ditentukan pertanyaan dan waktu pengukuran, bukan sekadar nama dataset.",
  ],
  quiz: {
    question: 'Peneliti ingin mengetahui kejadian baru selama dua tahun pada peserta yang awalnya bebas kondisi. Rancangan apa yang paling langsung sesuai?',
    options: [
      'Kohort',
      'Potong lintang satu kali',
      'Ekologis satu waktu',
      'Kasus-kontrol tanpa data tindak lanjut',
    ],
    answer: 'Kohort',
    explanation: 'Kohort mengikuti peserta yang masih berisiko dan dapat menghitung insidensi pada periode yang ditentukan.',
  },
  glossary: [
    {
      term: 'Observasional',
      definition: 'Desain tanpa penetapan paparan oleh peneliti.',
    },
    {
      term: 'Eksperimental',
      definition: 'Desain dengan penetapan intervensi.',
    },
    {
      term: 'Cross-sectional',
      definition: 'Pengukuran variabel pada satu periode.',
    },
    {
      term: 'Kohort',
      definition: 'Mengikuti peserta dari keadaan/paparan awal ke outcome.',
    },
    {
      term: 'Kasus-kontrol',
      definition: 'Memilih berdasarkan outcome dan menelusuri paparan.',
    },
    {
      term: 'RCT',
      definition: 'Eksperimen dengan alokasi acak.',
    },
    {
      term: 'Ecological fallacy',
      definition: 'Kesalahan menyimpulkan hubungan individu dari data tingkat kelompok.',
    },
    {
      term: 'Kuasi-eksperimen',
      definition: 'Evaluasi intervensi tanpa alokasi acak.',
    },
  ],
}

export default lesson
