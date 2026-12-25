import type { StudyLesson } from '../lessonTypes'

// Bacaan: WHO Basic Epidemiology (2006), Bab 3, hlm. 55–57, Gambar 3.10 dan Kotak 3.7 (perancu kopi, rokok, penyakit jantung; metode pengendalian); Bab 5, hlm. 85–89 (jalur sebab-akibat).
// https://iris.who.int/bitstream/handle/10665/43541/9241547073_eng.pdf?sequence=1#page=68

const lesson: StudyLesson = {
  topic: 'Perancu',
  englishTitle: 'Confounding',
  introduction: 'Perancu (confounding) terjadi ketika hubungan paparan dan outcome tercampur dengan pengaruh faktor lain. Buku WHO menggunakan contoh kopi, merokok, dan penyakit jantung. Tujuannya adalah membandingkan kelompok secara adil sejauh asumsi serta data memungkinkan, bukan memasukkan semua variabel ke model secara otomatis.',
  objectives: [
    'Menjelaskan bagaimana perancu dapat mengubah asosiasi.',
    'Membedakan perancu, mediator, dan collider.',
    'Memahami pengendalian pada desain dan analisis.',
    'Membaca perbandingan kasar dan terstratifikasi.',
    "Memilih calon perancu pada penelitian caregiving dengan mempertimbangkan urutan waktu dan kerangka kausal.",
  ],
  analogy: "Jika penjualan es krim dan penggunaan kipas meningkat bersama, cuaca panas bisa menjelaskan keduanya. Tidak berarti es krim menyebabkan orang memakai kipas. Cuaca panas menjadi contoh calon perancu.",
  map: [
    'Tentukan pertanyaan kausal',
    'Identifikasi faktor sebelum paparan',
    'Periksa hubungan dengan outcome',
    'Pilih strategi pengendalian',
    'Bandingkan hasil dan keterbatasan',
  ],
  sections: [
    {
      title: '1. Contoh klasik dari WHO',
      paragraphs: [
        'Misalkan peminum kopi lebih sering merokok dibanding bukan peminum kopi. Merokok merupakan faktor risiko penyakit jantung. Hubungan antara kopi dan penyakit jantung dapat terlihat berbeda karena distribusi merokok tidak sama.',
        'Dalam situasi ini merokok dapat menjadi perancu. Identifikasi berdasarkan pengetahuan tentang mekanisme dan urutan waktu, bukan sekadar korelasi atau nilai p.',
      ],
      points: [
        'Usahakan kelompok sebanding.',
        'Perancu bukan akibat dari paparan pada jalur kausal yang ingin diukur.',
      ],
    },
    {
      title: '2. Perancu, mediator, dan collider',
      paragraphs: [
        'Perancu (confounder) adalah faktor yang dapat mencampur hubungan paparan dan outcome, misalnya penyebab bersama keduanya. Penyesuaian yang tepat dapat membantu menutup jalur nonkausal tersebut. Mediator berada pada jalur sebab-akibat: paparan → mediator → outcome. Mengendalikan mediator dapat menghilangkan sebagian efek total.',
        'Collider adalah akibat bersama dua variabel. Mengondisikan collider dapat membuka jalur hubungan semu. Diagram kausal (DAG) adalah pengayaan modern untuk merencanakan variabel penyesuaian: perancu X ← C → Y; mediator X → M → Y; collider X → K ← Y.',
      ],
    },
    {
      title: '3. Contoh perhitungan stratifikasi',
      paragraphs: [
        'Angka ilustratif: pada kelompok tanpa faktor C, risiko outcome = 10% untuk terpapar dan pembanding. Pada kelompok dengan C, risiko = 40% untuk kedua paparan. Namun 80 dari 100 terpapar memiliki C, sedangkan hanya 20 dari 100 pembanding memiliki C.',
        'Risiko kasar terpapar = (80×0,40 + 20×0,10)/100 = 34%. Pembanding = (20×0,40 + 80×0,10)/100 = 16%. RR kasar = 2,125. Di masing-masing strata, RR = 1. Perbedaan distribusi C menghasilkan asosiasi kasar pada contoh ini.',
      ],
      points: [
        'Crude RR = 34%/16% ≈ 2,13.',
        'RR setiap strata = 1.',
        'Stratifikasi membantu melihat perbandingan yang lebih sebanding.',
      ],
    },
    {
      title: '4. Mengendalikan perancu',
      paragraphs: [
        'Pada tahap desain: randomisasi pada eksperimen, restriction (membatasi karakteristik), atau matching. Pada analisis: stratifikasi, standardisasi, dan regresi sesuai pertanyaan serta desain.',
        'Perancu yang tidak terukur, diukur kurang tepat, atau disesuaikan dengan model yang tidak sesuai dapat menyisakan residual confounding. Perubahan estimasi setelah penyesuaian saja tidak membuktikan bahwa variabel adalah perancu.',
      ],
    },
    {
      title: '5. Penerapan pada penelitian caregiving',
      paragraphs: [
        'Jika kondisi kesehatan sebelum menjadi caregiver memengaruhi kemampuan merawat dan kebiasaan makan, ia mungkin berperan sebagai perancu. Namun bila kesehatan yang diukur telah berubah akibat caregiving, perannya mungkin berbeda.',
        'Susun urutan waktu dan kerangka kausal terlebih dahulu. Jangan menyesuaikan semua variabel hanya karena tersedia atau signifikan. Laporkan estimasi kasar, estimasi disesuaikan, variabel yang dipilih, dan alasan pemilihannya.',
      ],
    },
    {
      title: "Studi kasus tesis S2 dan pengembangan S3",
      paragraphs: [
        "Tesis Ivo Yuliana (2026, Metode dan Tabel 1–4) melaporkan estimasi tersesuaikan melalui ANCOVA. Metode menyebut penyesuaian usia, sedangkan judul tabel tertentu menyebut usia dan jenis kelamin. Studi 1 hanya perempuan; pada Studi 2 terdapat stratifikasi jenis kelamin. Untuk replikasi, verifikasi kode SAS dan variabel aktual per model, jangan menebak.",
        "Contoh hipotesis: pekerjaan sebelum seseorang mulai merawat keluarga dapat memengaruhi jam caregiving sekaligus jadwal makan. Sebaliknya, keterbatasan waktu yang muncul akibat caregiving mungkin berada pada jalur caregiving → waktu makan → perilaku. Jika targetnya total effect, penyesuaian variabel mediator dapat mengubah estimand. Peran variabel ditentukan kerangka kausal dan waktu, bukan hanya p-value.",
        "Pengayaan S3: buat DAG sebelum memilih kovariat, catat keadaan awal kesehatan, pekerjaan, kondisi sosial dan dukungan. Bedakan perancu awal, mediator, collider, dan faktor yang berubah sepanjang waktu. Bandingkan estimasi kasar dan tersesuaikan beserta interval; sisa perancuan tetap mungkin (WHO, 2006, bab 3, hlm. 55–57; DAG adalah pengayaan metodologis).",
      ],
    },
    {
      title: 'Bacaan sumber',
      paragraphs: [
        "Ivo Yuliana (2026). Associations of Caregiving Time with Dietary Habits and Lifestyles Among Japanese Adults. Tesis S2, Ehime University; Metode, Hasil, Diskusi, Tabel 1–4. Dokumen sumber dalam proyek.",
        'Bonita R, Beaglehole R, Kjellström T. Basic Epidemiology, edisi kedua (WHO, 2006). Bab 3, hlm. 55–57, Gambar 3.10 dan Kotak 3.7 (perancu kopi, rokok, penyakit jantung; metode pengendalian); Bab 5, hlm. 85–89 (jalur sebab-akibat).',
        'DAG, mediator, collider, dan ilustrasi numerik merupakan pengayaan; buku WHO memberikan dasar perancu, bukan panduan lengkap pemilihan adjustment set modern.',
        'Angka yang dirujuk secara eksplisit ke tesis S2 berasal dari dokumen penelitian. Analogi, latihan hitung hipotetis, dan usulan S3 adalah pengayaan pembelajaran, bukan hasil tambahan dari tesis.',
      ],
    },
  ],
  example: 'Contoh ilustratif pada stratifikasi di atas menunjukkan RR kasar sekitar 2,13, sedangkan RR = 1 pada masing-masing tingkat C. Hal ini memperlihatkan bagaimana distribusi faktor ketiga dapat menciptakan kesan hubungan. Pada studi nyata, hasil setelah penyesuaian tetap memerlukan asumsi yang masuk akal.',
  takeaways: [
    'Perancu bisa memperbesar, memperkecil, atau membalik asosiasi.',
    'Tentukan variabel berdasarkan mekanisme dan urutan waktu.',
    'Mediator dan collider tidak otomatis perlu disesuaikan.',
    'Stratifikasi dan regresi membantu, tetapi perancu tersisa mungkin tetap ada.',
    "Penyesuaian statistik hanya menangani faktor terukur yang dimodelkan dengan tepat, bukan menghilangkan semua perancu.",
  ],
  quiz: {
    question: 'Menurut contoh WHO, merokok berkaitan dengan konsumsi kopi dan penyakit jantung. Dalam hubungan kopi dengan penyakit jantung, apa peran yang mungkin dimainkan merokok?',
    options: [
      'Perancu',
      'Outcome utama',
      'Mediator yang pasti',
      'Kesalahan acak',
    ],
    answer: 'Perancu',
    explanation: 'Merokok dapat memiliki distribusi berbeda menurut konsumsi kopi sekaligus memengaruhi risiko penyakit jantung.',
  },
  glossary: [
    {
      term: 'Confounder',
      definition: 'Faktor yang dapat mencampur hubungan paparan dan outcome melalui jalur nonkausal.',
    },
    {
      term: 'Mediator',
      definition: 'Variabel perantara pada jalur kausal.',
    },
    {
      term: 'Collider',
      definition: 'Variabel akibat bersama dari dua faktor.',
    },
    {
      term: 'Crude estimate',
      definition: 'Estimasi sebelum penyesuaian.',
    },
    {
      term: 'Stratifikasi',
      definition: 'Membagi data menurut kategori variabel untuk membandingkan dalam kelompok.',
    },
    {
      term: 'Residual confounding',
      definition: 'Perancu yang tersisa setelah upaya pengendalian.',
    },
    {
      term: 'DAG',
      definition: 'Diagram berarah tanpa siklus yang menunjukkan asumsi hubungan kausal.',
    },
  ],
}

export default lesson
