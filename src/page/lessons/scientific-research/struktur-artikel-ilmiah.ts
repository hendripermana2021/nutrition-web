import { createStudyLesson } from '../createStudyLesson'

export default createStudyLesson({
  topic: 'Struktur Artikel Ilmiah',
  englishTitle: 'Scientific Paper Structure',

  introduction:
    'Artikel ilmiah bukan sekadar kumpulan tulisan tentang penelitian. Artikel ilmiah merupakan laporan yang menunjukkan bagaimana sebuah pertanyaan dijawab menggunakan metode ilmiah dan bukti yang dapat diperiksa oleh orang lain. Struktur yang paling umum digunakan dalam artikel penelitian asli adalah IMRaD: Introduction, Methods, Results, and Discussion. Keempat bagian tersebut saling terhubung untuk membentuk satu alur penelitian yang logis.',

  objectives: [
    'Memahami fungsi setiap bagian dalam artikel ilmiah.',
    'Memahami hubungan antara Introduction, Methods, Results, dan Discussion.',
    'Membedakan penyajian hasil dengan interpretasi hasil.',
    'Mengenali informasi yang seharusnya terdapat pada setiap bagian artikel.',
    'Memeriksa konsistensi antara tujuan, metode, hasil, dan kesimpulan.',
    'Memilih panduan pelaporan yang sesuai dengan desain penelitian.',
    "Menghubungkan pertanyaan, variabel, metode, hasil dan pembahasan dari dua studi S2 menjadi kerangka artikel yang konsisten.",
  ],

  analogy:
    "Artikel ilmiah seperti laporan penyelidikan. Introduction menjelaskan misteri yang ingin dijawab, Methods memperlihatkan cara mencari bukti, Results memaparkan bukti, dan Discussion menjelaskan maknanya serta apa yang belum dapat dipastikan.",

  map: [
    'Title — Penelitian tentang apa?',
    'Abstract — Apa ringkasan penelitiannya?',
    'Introduction — Mengapa penelitian dilakukan?',
    'Methods — Bagaimana penelitian dilakukan?',
    'Results — Apa yang ditemukan?',
    'Discussion — Apa arti temuan tersebut?',
    'Conclusion — Apa jawaban akhirnya?',
    'References — Bukti terdahulu apa yang digunakan?',
  ],

  formula: `Introduction  = Why?
Methods       = How?
Results       = What was found?
Discussion    = What does it mean?
Conclusion    = What can we conclude?`,

  sections: [
    [
      "Jembatan ke tesis S2 — satu pertanyaan, dua studi terpisah",
      "Tesis Ivo Yuliana (2026), Associations of Caregiving Time with Dietary Habits and Lifestyles Among Japanese Adults, mempunyai dua analisis potong lintang yang ditulis dalam satu tesis. Studi 1: 514 perempuan ≥60 tahun, Toon Health Study 2015–2018. Studi 2: survei web Januari–Februari 2025, metode menyebut 1.168 peserta usia 21–69. Jangan gabungkan N keduanya sebagai satu sampel.",
      "Introduction: jelaskan mengapa waktu caregiving mungkin berhubungan dengan perilaku sehari-hari, apa bukti terdahulu, pertanyaan yang belum pasti dan tujuan. Hindari menyatakan belum ada penelitian tanpa pencarian terdokumentasi.",
      "Methods: jelaskan desain cross-sectional, populasi, instrumen, satuan, kategori, metode penyesuaian dan etik. Studi 1 memakai FFQ satu minggu dan JALSPAQ; studi 2 menggunakan item perilaku kategorik pada survei web. ANCOVA dan regresi tren dilaporkan; jangan menggantinya dengan metode lain hanya untuk memperindah naskah.",
      "Results: sajikan Tabel 1–2 (Studi 1) terpisah dari Tabel 3–4 (Studi 2); Discussion: bandingkan bukti, kemungkinan penjelasan, bias, generalisasi dan agenda longitudinal. WHO Basic Epidemiology bab 3–4 memberi dasar desain dan interpretasi; FAO Dietary Assessment §3.6–3.9 memberi dasar pelaporan kesalahan ukur dan kualitas."
    ],
    [
      "Latihan S3 — buat kerangka IMRaD untuk satu artikel",
      "Pilih Studi 1 sebagai contoh artikel latihan: “Caregiving time and physical activity among older Japanese women: a cross-sectional analysis”. Judul ini usulan pembelajaran, bukan judul publikasi aktual.",
      "Introduction: Why? What is uncertain about caregiving time and physical activity? Methods: Who, where, when, how were caregiving time and physical activity measured, and how were estimates adjusted?",
      "Results: tulis jumlah peserta, kategori durasi dan mean aktivitas adjusted berdasarkan Tabel 2. Discussion: jelaskan bahwa aktivitas total bukan hanya olahraga, bahas potensi reverse causation dan keterbatasan generalisasi.",
      "Audit menggunakan STROBE cross-sectional, panduan pelaporan observasional (https://www.strobe-statement.org/download/strobe-checklist-cross-sectional-studies-pdf). Periksa peserta per tahap, data hilang, estimate/CI dan alasan penyesuaian. STROBE adalah panduan pelaporan, bukan skor validitas. Jika CI atau alur peserta tidak tersedia, tandai untuk dikonfirmasi.",
      "Jawaban inti: pertanyaan Introduction harus benar-benar dijawab oleh Methods dan Results; Discussion tidak boleh memperkenalkan hasil baru."
    ],
    [
      'Mengapa artikel ilmiah membutuhkan struktur?',

      'Bayangkan membaca laporan penelitian yang langsung memberikan kesimpulan tanpa menjelaskan siapa pesertanya, bagaimana data dikumpulkan, atau bagaimana analisis dilakukan. Pembaca mungkin mengetahui kesimpulannya, tetapi tidak dapat menilai apakah kesimpulan tersebut dapat dipercaya. Struktur artikel ilmiah membantu pembaca mengikuti proses penelitian secara transparan.',

      'Seperti melihat jawaban soal matematika, mengetahui angka akhirnya saja tidak cukup. Kita juga perlu melihat langkah perhitungannya untuk mengetahui apakah jawabannya benar.',
    ],

    [
      'Title — Pintu masuk penelitian',

      'Judul adalah informasi pertama yang dibaca. Judul yang baik membantu pembaca mengenali topik, variabel utama, populasi, dan bila relevan, desain penelitian. Judul tidak perlu memuat semua detail, tetapi harus mencerminkan isi artikel secara tepat.',

      'Contoh: "Association Between Caregiving Time and Physical Activity Among Older Women: A Cross-Sectional Study". Dari judul ini, pembaca mengetahui paparan, outcome, populasi, dan desain penelitian.',
    ],

    [
      'Abstract — Artikel dalam versi singkat',

      'Abstrak adalah ringkasan mandiri dari keseluruhan penelitian. Pembaca biasanya menggunakan abstrak untuk menentukan apakah artikel relevan dengan kebutuhan mereka. Abstrak umumnya merangkum tujuan, metode, hasil utama, dan kesimpulan.',

      'Abstrak seperti trailer film. Pembaca mendapatkan gambaran tentang keseluruhan cerita tanpa harus membaca semua halaman. Namun, berbeda dengan iklan, abstrak tidak boleh melebih-lebihkan temuan penelitian.',
    ],

    [
      'Introduction — Mengapa penelitian ini diperlukan?',

      'Introduction membawa pembaca dari masalah yang luas menuju pertanyaan penelitian yang spesifik. Bagian ini menjelaskan konteks masalah, bukti yang sudah diketahui, kesenjangan pengetahuan, alasan pentingnya penelitian, dan tujuan yang ingin dicapai.',

      'Bayangkan sebuah corong. Bagian atas membahas aktivitas fisik pada lansia secara umum. Bagian tengah mempersempit pembahasan pada aktivitas caregiving. Bagian bawah menghasilkan pertanyaan spesifik: apakah durasi caregiving berhubungan dengan aktivitas fisik perempuan lansia? Research gap yang sebenarnya tetap harus didukung oleh literatur.',
    ],

    [
      'Methods — Bagaimana pertanyaan penelitian dijawab?',

      'Methods menjelaskan bagaimana penelitian dilakukan sehingga pembaca dapat menilai kualitas dan keterbatasannya. Informasi utamanya meliputi desain penelitian, lokasi, peserta, kriteria inklusi dan eksklusi, definisi variabel, instrumen pengukuran, metode analisis statistik, dan pertimbangan etik.',

      'Methods seperti resep masakan. Jika seseorang mengatakan telah membuat kue yang lezat, kita ingin mengetahui bahan, takaran, dan proses pembuatannya. Dalam penelitian, peserta, pengukuran, dan analisis merupakan bahan dan langkah yang diperlukan untuk memahami bagaimana hasil diperoleh.',
    ],

    [
      'Results — Apa yang ditemukan?',

      'Results menyajikan temuan yang diperoleh dari data, bukan apa yang diharapkan oleh peneliti. Bagian ini biasanya dimulai dengan jumlah dan karakteristik peserta, kemudian hasil analisis utama, analisis tambahan, serta tabel atau gambar yang relevan.',

      'Dalam contoh hipotetis, dari 100 perempuan lansia yang melakukan caregiving minimal 4 jam per hari, 40 memiliki aktivitas fisik rendah. Pada kelompok caregiving kurang dari 4 jam per hari, 25 dari 100 peserta memiliki aktivitas fisik rendah. Bagian Results melaporkan angka tersebut tanpa langsung menyatakan penyebabnya.',
    ],

    [
      'Discussion — Apa arti hasil penelitian?',

      'Discussion mengubah angka hasil penelitian menjadi pemahaman ilmiah. Peneliti menjelaskan temuan utama, membandingkannya dengan penelitian terdahulu, membahas kemungkinan penjelasan, mempertimbangkan keterbatasan, dan menjelaskan implikasi penelitian.',

      'Jika kelompok caregiving lebih lama memiliki aktivitas fisik rendah yang lebih sering, salah satu kemungkinan penjelasan adalah berkurangnya waktu luang. Namun, kemungkinan tersebut bukan fakta yang telah terbukti apabila waktu luang tidak diukur dalam penelitian.',
    ],

    [
      'Conclusion — Jawaban akhir penelitian',

      'Conclusion memberikan jawaban singkat terhadap tujuan penelitian berdasarkan hasil yang tersedia. Kesimpulan tidak boleh memperkenalkan variabel, hasil, atau klaim baru yang tidak dibahas sebelumnya. Pada beberapa jurnal, kesimpulan menjadi bagian akhir Discussion.',

      'Untuk studi potong lintang, kesimpulan yang tepat adalah bahwa durasi caregiving yang lebih panjang ditemukan berhubungan dengan prevalensi aktivitas fisik rendah yang lebih tinggi. Penelitian tersebut tidak membuktikan bahwa caregiving menyebabkan penurunan aktivitas fisik.',
    ],

    [
      'References dan bagian pendukung',

      'References menunjukkan sumber ilmiah yang digunakan untuk mendukung latar belakang, metode, interpretasi, dan pernyataan penelitian. Artikel juga dapat memiliki bagian pendukung seperti pendanaan, konflik kepentingan, kontribusi penulis, ucapan terima kasih, dan supplementary material.',

      'Referensi seperti jejak perjalanan pengetahuan. Pembaca dapat mengikuti jejak tersebut untuk memeriksa dari mana suatu gagasan atau bukti berasal.',
    ],

    [
      'Memahami hubungan antara setiap bagian',

      'Seluruh bagian artikel harus menjawab pertanyaan penelitian yang sama. Introduction menetapkan pertanyaan, Methods menjelaskan cara menjawabnya, Results menyediakan jawaban berdasarkan data, dan Discussion menjelaskan arti serta batas jawaban tersebut.',

      'Jika Introduction bertanya tentang caregiving dan aktivitas fisik, tetapi Methods hanya mengukur pola makan, Results tidak akan mampu menjawab tujuan awal. Ketidaksesuaian seperti ini memutus alur logika penelitian.',
    ],

    [
      'Panduan pelaporan penelitian',

      'Panduan pelaporan membantu peneliti memastikan informasi penting tidak terlewat. STROBE digunakan untuk studi observasional seperti kohort, kasus-kontrol, dan potong lintang. CONSORT digunakan untuk uji acak terkontrol, sedangkan PRISMA digunakan terutama untuk pelaporan systematic review.',

      'Panduan pelaporan seperti checklist sebelum pesawat terbang. Checklist membantu memastikan komponen penting telah diperiksa, tetapi keberadaan checklist saja tidak menjamin penelitian bebas dari bias atau memiliki kualitas metodologi yang tinggi.',
    ],

    [
      'Urutan membaca dan menulis artikel',

      'Urutan artikel yang diterbitkan tidak harus sama dengan urutan penulisannya. Setelah penelitian selesai, peneliti dapat mulai menulis Methods dan Results karena keduanya menjelaskan pekerjaan yang benar-benar dilakukan. Discussion, Introduction, Abstract, dan Title dapat dikembangkan atau disempurnakan setelah pesan utama penelitian menjadi jelas.',

      'Seperti merangkum buku, lebih mudah membuat ringkasan yang akurat setelah memahami seluruh isinya. Karena itu, abstrak sering diselesaikan pada tahap akhir penulisan.',
    ],
  ],

  example:
    'Contoh hipotetis: penelitian potong lintang melibatkan 200 perempuan lansia yang memberikan perawatan kepada anggota keluarga. Tujuannya adalah mengetahui hubungan durasi caregiving dengan aktivitas fisik rendah. Peneliti mengelompokkan peserta berdasarkan durasi caregiving, mengukur aktivitas fisik menggunakan kuesioner, dan menghitung prevalence ratio. Hasil menunjukkan prevalensi aktivitas fisik rendah sebesar 40% pada kelompok caregiving minimal 4 jam per hari dan 25% pada kelompok kurang dari 4 jam per hari. Prevalence ratio kasar adalah 1,60. Discussion membahas kemungkinan keterbatasan waktu, faktor perancu, kesalahan pengukuran, dan keterbatasan desain potong lintang. Kesimpulan menyatakan adanya asosiasi, bukan sebab-akibat.',

  quiz: {
    question:
      'Seorang peneliti ingin menjelaskan mengapa peserta dengan durasi caregiving yang lebih panjang mungkin memiliki aktivitas fisik lebih rendah. Pada bagian manakah penjelasan tersebut seharusnya ditulis?',

    options: [
      'Introduction',
      'Methods',
      'Results',
      'Discussion',
    ],

    answer: 'Discussion',

    explanation:
      'Results menunjukkan apa yang ditemukan berdasarkan data. Discussion menjelaskan makna hasil, kemungkinan mekanisme, perbandingan dengan literatur, dan keterbatasan penjelasan tersebut.',
  },

  glossary: [
    ['IMRaD', 'Struktur artikel ilmiah yang terdiri dari Introduction, Methods, Results, dan Discussion.'],

    ['Introduction', 'Bagian yang menjelaskan masalah, konteks, kesenjangan bukti, dan tujuan penelitian.'],

    ['Methods', 'Bagian yang menjelaskan bagaimana penelitian dirancang, dilaksanakan, dan dianalisis.'],

    ['Results', 'Bagian yang menyajikan temuan berdasarkan data penelitian.'],

    ['Discussion', 'Bagian yang menjelaskan arti, konteks, dan keterbatasan temuan penelitian.'],

    ['Abstract', 'Ringkasan singkat dan mandiri dari keseluruhan artikel.'],

    ['Conclusion', 'Jawaban akhir terhadap tujuan penelitian berdasarkan temuan yang tersedia.'],

    ['Reporting Guideline', 'Panduan untuk meningkatkan kelengkapan dan transparansi pelaporan penelitian.'],

    ['Supplementary Material', 'Informasi tambahan yang mendukung artikel utama.'],

    ['Research Gap', 'Ketidakpastian penting yang belum terjawab oleh bukti yang tersedia.'],
  ],

  takeaways: [
    'Introduction menjelaskan mengapa penelitian dilakukan.',
    'Methods menjelaskan bagaimana penelitian dilakukan.',
    'Results menunjukkan apa yang ditemukan.',
    'Discussion menjelaskan apa arti temuan tersebut.',
    'Conclusion harus menjawab tujuan tanpa melampaui bukti.',
    'Semua bagian artikel harus terhubung secara logis.',
    'Artikel ilmiah yang baik bukan hanya menarik, tetapi transparan dan dapat diperiksa.',
    "IMRaD membangun alur bukti yang dapat diperiksa, bukan sekadar urutan heading; laporkan masing-masing studi sesuai desain.",
  ],
})