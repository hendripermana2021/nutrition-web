import type { StudyLesson } from '../lessonTypes'

// Bacaan: WHO Basic Epidemiology (2006), Bab 3, hlm. 51–55 (random error dan measurement bias); hlm. 57–58 (validitas); Bab 8, hlm. 135–139 (kinerja tes).
// https://iris.who.int/bitstream/handle/10665/43541/9241547073_eng.pdf?sequence=1#page=64
// FAO Dietary Assessment (2018), Bab 2, hlm. 18–23 (recall); Bab 3, hlm. 59–76 (variasi, kesalahan, reproduksibilitas dan validitas).
// https://www.fao.org/3/i9940en/I9940EN.pdf#page=36

const lesson: StudyLesson = {
  topic: 'Bias Informasi',
  englishTitle: 'Information Bias',
  introduction: 'Bias informasi adalah kesalahan sistematis pada cara paparan, outcome, atau variabel lain diukur, dicatat, atau diklasifikasikan. Data yang terlihat rapi belum tentu benar. Dalam epidemiologi gizi, ingatan konsumsi, porsi, alat ukur, dan basis data komposisi pangan merupakan sumber kesalahan yang perlu diperhatikan.',
  objectives: [
    'Membedakan kesalahan acak dan sistematis.',
    'Memahami recall bias, reporting bias, dan salah klasifikasi.',
    'Membedakan salah klasifikasi diferensial dan nondiferensial.',
    'Menentukan langkah pengurangan kesalahan pengukuran.',
    "Mengevaluasi sumber measurement error pada caregiving, FFQ, dan kuesioner perilaku.",
  ],
  analogy: "Timbangan kadang naik turun sedikit karena variasi acak, tetapi timbangan yang selalu menambah dua kilogram punya kesalahan sistematis. Mengulang pengukuran tidak otomatis memperbaiki alat yang salah.",
  map: [
    'Tentukan variabel dan instrumen',
    'Periksa kualitas pengukuran',
    'Kenali kesalahan dan salah klasifikasi',
    'Bandingkan antar kelompok',
    'Kurangi bias dan laporkan keterbatasan',
  ],
  sections: [
    {
      title: '1. Kesalahan acak dan sistematis',
      paragraphs: [
        'Kesalahan acak membuat hasil pengukuran berfluktuasi. Kesalahan sistematis menggeser estimasi secara terarah atau konsisten, misalnya timbangan yang tidak dikalibrasi. Kesalahan acak memengaruhi presisi; kesalahan sistematis dapat merusak validitas.',
        'FAO juga menjelaskan variasi asupan hari ke hari. Konsumsi yang benar-benar berbeda antarhari bukan kesalahan alat, tetapi satu hari mungkin tidak mewakili asupan biasa.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1200&q=80',
        alt: 'Peralatan pemeriksaan dan pengukuran kesehatan',
        caption: 'Alat ukur yang akurat dan konsisten membantu menghasilkan data yang berkualitas.',
        position: 'middle',
      },
    },
    {
      title: '2. Sumber bias informasi',
      paragraphs: [
        'Recall bias terjadi bila kelompok berbeda dalam cara mengingat atau melaporkan masa lalu. Reporting bias dapat muncul ketika jawaban dipengaruhi keinginan memberi kesan baik. Pewawancara yang memberi petunjuk berbeda pada dua kelompok dapat menghasilkan interviewer bias.',
        'Pada recall makanan, responden mungkin melupakan minuman, tambahan minyak, atau camilan. FAO menganjurkan prosedur wawancara terstandar, pertanyaan netral, dan alat bantu estimasi porsi.',
      ],
      points: [
        'Ingatan: apakah semua makanan teringat?',
        'Pelaporan: apakah jawaban dipengaruhi harapan sosial?',
        'Instrumen: apakah pertanyaan dan satuan konsisten?',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?w=1200&q=80',
        alt: 'Beberapa orang melakukan diskusi atau wawancara',
        caption: 'Wawancara yang netral dan konsisten membantu mengurangi pengaruh pewawancara.',
        position: 'middle',
      },
    },
    {
      title: '3. Salah klasifikasi (misclassification)',
      paragraphs: [
        'Salah klasifikasi terjadi ketika seseorang masuk kategori yang tidak sesuai keadaan sebenarnya, misalnya aktivitas fisik cukup dicatat sebagai rendah. Sensitivitas adalah kemampuan mengenali yang benar-benar memiliki kondisi; spesifisitas mengenali yang benar-benar tidak memilikinya.',
        'Diferensial berarti peluang salah klasifikasi suatu variabel berbeda menurut kelompok variabel lain yang dibandingkan. Nondiferensial berarti peluang kesalahan tidak berbeda menurut kelompok tersebut. Dalam beberapa situasi sederhana nondiferensial menggeser asosiasi mendekati nilai netral, tetapi tidak selalu.',
      ],
    },
    {
      title: '4. Validitas dan reliabilitas',
      paragraphs: [
        'Reliabilitas atau reproduksibilitas mengacu pada konsistensi pengukuran. Validitas mengacu pada ketepatannya terhadap konsep yang dimaksud. Alat dapat konsisten tetapi keliru, seperti timbangan yang selalu terlalu tinggi.',
        'Gunakan instrumen tervalidasi untuk populasi yang relevan, lakukan uji coba, pelatihan, standardisasi, kalibrasi, dan pengukuran ulang bila sesuai. Peneliti dapat menggunakan catatan independen atau studi validasi untuk memperkirakan kesalahan.',
      ],
    },
    {
      title: '5. Penerapan pada studi caregiving dan pola makan',
      paragraphs: [
        'Apabila kelompok caregiving lebih sibuk dan lebih sering melupakan camilan karena banyak kegiatan, kesalahan pengukuran diet dapat berbeda menurut caregiving. Ini berpotensi menyebabkan salah klasifikasi diferensial.',
        'Gunakan kuesioner dan prosedur yang sama, alat bantu porsi, pewawancara terlatih, dan periode rujukan yang konsisten. Bila tujuannya mengestimasi asupan biasa, pertimbangkan pengukuran ulang pada hari berbeda sesuai FAO.',
      ],
    },
    {
      title: "Studi kasus tesis S2 dan pengembangan S3",
      paragraphs: [
        "Tesis Ivo Yuliana (2026, Metode Studi 1) memakai kuesioner waktu caregiving dan FFQ yang menanyakan jumlah serta frekuensi makanan selama satu minggu. Dietisien memeriksa pengisian. JALSPAQ digunakan untuk aktivitas fisik, dan durasi tidur ditanyakan menggunakan item dari PSQI. Studi 2 menggunakan kuesioner daring mengenai perilaku makan dan aktivitas, tanpa penilaian kuantitatif asupan seperti Studi 1.",
        "Bila caregiver sibuk lebih sering lupa camilan atau salah mengingat durasi merawat, kesalahan pengukuran dapat berbeda menurut kelompok. Ini hipotesis differential measurement error, bukan hasil validasi tesis. Pemeriksaan formulir mengurangi masalah tertentu tetapi tidak menghilangkan semua kesalahan ingatan atau porsi.",
        "Pengayaan S3: gunakan instrumen yang tervalidasi pada populasi target, uji reproducibility, bandingkan asupan dengan recall berulang atau metode rujukan yang sesuai, dan catat periode rujukan. Pisahkan kesalahan acak dalam individu dari bias sistematis dan pertimbangkan kesalahan berkorelasi pada kedua metode (FAO, 2018, bab 3.6–3.9; WHO, 2006, bab 3).",
      ],
    },
    {
      title: 'Bacaan sumber',
      paragraphs: [
        "Ivo Yuliana (2026). Associations of Caregiving Time with Dietary Habits and Lifestyles Among Japanese Adults. Tesis S2, Ehime University; Metode, Hasil, Diskusi, Tabel 1–4. Dokumen sumber dalam proyek.",
        'Bonita R, Beaglehole R, Kjellström T. Basic Epidemiology, edisi kedua (WHO, 2006). Bab 3, hlm. 51–55 (random error dan measurement bias); hlm. 57–58 (validitas); Bab 8, hlm. 135–139 (kinerja tes).',
        'FAO. Dietary Assessment (2018). Bab 2, hlm. 18–23 (recall); Bab 3, hlm. 59–76 (variasi, kesalahan, reproduksibilitas dan validitas).',
        'Pembagian misclassification diferensial dan nondiferensial adalah pengayaan untuk menganalisis kesalahan pengukuran; arah bias tidak disederhanakan menjadi satu aturan mutlak.',
        'Angka yang dirujuk secara eksplisit ke tesis S2 berasal dari dokumen penelitian. Analogi, latihan hitung hipotetis, dan usulan S3 adalah pengayaan pembelajaran, bukan hasil tambahan dari tesis.',
      ],
    },
  ],
  example: 'Dua kelompok masing-masing benar-benar memiliki 20 dari 50 peserta dengan kebiasaan tertentu. Kelompok A melaporkan seluruh 20 orang, tetapi kelompok B hanya melaporkan 10 karena lupa; tidak ada pelaporan positif palsu. Proporsi teramati 40% versus 20%, padahal proporsi sebenarnya sama pada contoh ini. Kesalahan pengukuran berbeda antarkelompok menciptakan asosiasi semu.',
  takeaways: [
    'Bias informasi berasal dari pengukuran atau pelaporan yang salah secara sistematis.',
    'Variasi konsumsi antarhari berbeda dari kesalahan alat.',
    'Salah klasifikasi tidak selalu mengarah ke nilai netral.',
    'Validitas dan reliabilitas perlu diperiksa.',
    "Instrumen yang konsisten belum tentu valid; kesalahan pengukuran pada caregiver perlu dinilai, bukan diasumsikan.",
  ],
  quiz: {
    question: 'Timbangan menunjukkan angka 2 kg lebih tinggi pada setiap pengukuran. Masalah utamanya adalah?',
    options: [
      'Kesalahan sistematis',
      'Kesalahan acak saja',
      'Bias seleksi',
      'Modifikasi efek',
    ],
    answer: 'Kesalahan sistematis',
    explanation: 'Alat secara konsisten menggeser hasil; pengulangan saja tidak memperbaikinya.',
  },
  glossary: [
    {
      term: 'Recall bias',
      definition: 'Kesalahan ingatan yang berbeda secara sistematis antarkelompok.',
    },
    {
      term: 'Measurement bias',
      definition: 'Kesalahan sistematis dalam pengukuran.',
    },
    {
      term: 'Misclassification',
      definition: 'Penempatan nilai pada kategori yang tidak sesuai.',
    },
    {
      term: 'Sensitivitas',
      definition: 'Proporsi kondisi sebenarnya positif yang diidentifikasi positif.',
    },
    {
      term: 'Spesifisitas',
      definition: 'Proporsi kondisi sebenarnya negatif yang diidentifikasi negatif.',
    },
    {
      term: 'Reliabilitas',
      definition: 'Konsistensi pengukuran.',
    },
    {
      term: 'Validitas',
      definition: 'Ketepatan metode dalam mengukur hal yang dimaksud.',
    },
  ],
}

export default lesson
