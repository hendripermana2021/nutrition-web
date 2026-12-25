import { createStudyLesson } from '../createStudyLesson'

export default createStudyLesson({
  topic: 'Tinjauan Pustaka',
  englishTitle: 'Literature Review',

  introduction:
    'Tinjauan pustaka adalah proses mengumpulkan, membaca, mengevaluasi, membandingkan, dan menyatukan hasil penelitian terdahulu untuk memahami suatu masalah ilmiah. Tujuannya bukan sekadar mengetahui apa yang dikatakan setiap artikel, tetapi menemukan pola dari keseluruhan bukti: apa yang sudah diketahui, apa yang masih diperdebatkan, mengapa hasil penelitian dapat berbeda, dan pertanyaan apa yang masih perlu dijawab.',

  objectives: [
    'Memahami perbedaan ringkasan artikel dan sintesis literatur.',
    'Mengenali berbagai jenis tinjauan pustaka.',
    'Mengorganisasi artikel menggunakan matriks literatur.',
    'Mengelompokkan penelitian berdasarkan tema, desain, dan variabel.',
    'Membandingkan hasil, metode, dan keterbatasan antarpenelitian.',
    'Mengembangkan sintesis literatur yang kritis dan logis.',
    'Mengidentifikasi research gap berdasarkan keseluruhan bukti.',
    'Menghubungkan penelitian terdahulu dengan penelitian yang akan dilakukan.',
    "Membangun sintesis tematik dari sumber metode, tesis dan artikel pembanding berdasarkan kesamaan dan perbedaan desain.",
  ],

  analogy:
    "Tinjauan pustaka seperti fondasi rumah: bukan menumpuk batu sebanyak mungkin, tetapi memilih bahan yang tepat, menghubungkan dan menilai kekuatannya. Temuan yang berbeda bukan musuh; justru membantu melihat bagian yang belum jelas.",

  map: [
    'Define — Tentukan pertanyaan dan cakupan',
    'Search — Temukan literatur yang relevan',
    'Screen — Seleksi artikel sesuai kriteria',
    'Extract — Ambil informasi penting',
    'Appraise — Evaluasi kualitas bukti',
    'Organize — Kelompokkan berdasarkan tema',
    'Synthesize — Hubungkan temuan antarpenelitian',
    'Identify Gap — Temukan ketidakpastian penting',
    'Position Your Study — Tentukan kontribusi penelitian baru',
  ],

  formula: `Literature Review =
  Question
  + Relevant Literature
  + Critical Appraisal
  + Comparison
  + Synthesis
  + Research Gap

Summary   = Apa yang ditemukan setiap penelitian?
Synthesis = Apa yang dapat dipahami dari keseluruhan penelitian?`,

  sections: [
    [
      "Jembatan ke tesis S2 — tiga tema kajian yang saling terhubung",
      "Tema 1: caregiving dan waktu — bedakan status caregiver, jam/minggu, penerima care, co-residence dan burden. Tesis memisahkan care orang tua/pasangan. Jangan memakai caregiver burden sebagai sinonim durasi.",
      "Tema 2: perilaku makan dan aktivitas — bedakan dietary intake kuantitatif dari FFQ, kebiasaan (contoh melewatkan sarapan), dan aktivitas total MET·jam/hari dari exercise. FAO Dietary Assessment §3.6–3.9 mendukung evaluasi error, reproducibility dan validity.",
      "Tema 3: kualitas bukti dan heterogenitas — WHO Basic Epidemiology bab 3–4 membantu membandingkan desain potong lintang dan longitudinal, bias, confounding serta presisi. Periksa usia, jenis kelamin, konteks budaya, instrumen, model dan definisi estimand.",
      "Buat matriks: Citation | Population | Exposure | Outcome | Design | Main estimate (unit/CI) | Limitation | relevance. Bedakan artikel primer, tesis dan sumber metode; setiap klaim spesifik memerlukan sitasi yang benar-benar mendukungnya."
    ],
    [
      "Latihan S3 — sintesis dua referensi tesis, bukan daftar ringkasan",
      "Hiyoshi et al. 2023 (PMID 36930838): repeated survey Eropa usia ≥50, co-resident/out-of-home caregiving, perilaku kesehatan; unhealthy eating meningkat pada gelombang saat laki-laki memberi care serumah (OR 1,26; CI 1,01–1,58). Tidak langsung mengukur kategori durasi tesis.",
      "Lim et al. 2020 (PMID 32215356): analisis baseline 912 perempuan caregiver–anak berpendapatan rendah di Detroit, paparan chronic stress dan outcome unhealthy dietary behaviors (PR 1,39; CI 1,05–1,84). Tidak boleh menganggap semua subjek caregiver lansia, atau bahwa durasi menyebabkan pola makan tersebut.",
      "Contoh sintesis (draft English): “Studies of caregiving contexts and caregiver stress suggest that dietary behaviors may vary across populations and exposures (Hiyoshi et al., 2023; Lim et al., 2020). However, these studies do not directly establish how changes in weekly caregiving time relate to quantitatively measured dietary intake and physical activity among older Japanese women.”",
      "Kalimat terakhir adalah batas relevansi dua artikel, bukan bukti bahwa seluruh literatur belum menjawab pertanyaan. Uji gap dengan pencarian lebih luas; jangan menggabungkan OR dan PR atau outcome berbeda secara langsung. Baca full text sebelum menggunakan sebagai evidence final.",
      "Latihan: tulis satu paragraf tema dengan (1) klaim yang didukung sumber, (2) perbandingan studi, (3) keterbatasan, (4) pertanyaan berikutnya. Referensi dan matriks awal tersedia pada worksheet."
    ],
    [
      'Mengapa tinjauan pustaka diperlukan?',

      'Penelitian ilmiah tidak dimulai dari ruang kosong. Setiap peneliti membangun pengetahuan berdasarkan penelitian yang telah dilakukan sebelumnya. Tinjauan pustaka membantu peneliti memahami perkembangan ilmu, menghindari pengulangan penelitian tanpa alasan yang jelas, menemukan metode yang relevan, dan menentukan kontribusi yang dapat diberikan.',

      'Bayangkan ingin memperbaiki sebuah mesin tanpa mengetahui bagaimana mesin tersebut bekerja atau perbaikan apa saja yang pernah dicoba. Kita mungkin mengulangi kesalahan yang sama. Tinjauan pustaka membantu peneliti belajar dari pekerjaan orang lain sebelum merancang penelitian sendiri.',
    ],

    [
      'Tinjauan pustaka bukan kumpulan ringkasan artikel',

      'Ringkasan menjelaskan isi satu artikel. Sintesis menghubungkan informasi dari beberapa artikel untuk menjawab suatu pertanyaan. Tinjauan pustaka yang kuat tidak berhenti pada pernyataan siapa menemukan apa, tetapi menjelaskan bagaimana temuan tersebut saling mendukung, berbeda, atau melengkapi.',

      'Ringkasan: Studi A menemukan hubungan caregiving dengan aktivitas fisik rendah. Studi B menemukan hubungan yang kurang pasti. Sintesis: Kedua studi menemukan arah asosiasi yang serupa, tetapi menggunakan instrumen pengukuran berbeda dan memiliki tingkat presisi yang berbeda. Perbedaan tersebut perlu dipertimbangkan dalam interpretasi.',
    ],

    [
      'Tentukan pertanyaan dan batas tinjauan',

      'Pertanyaan yang terlalu luas membuat pencarian literatur sulit dikendalikan. Tentukan populasi, paparan, outcome, konteks, jenis penelitian, dan batas cakupan yang relevan. Pemilihan batas harus memiliki alasan ilmiah, bukan semata-mata untuk memperkecil jumlah artikel.',

      'Topik "Kesehatan lansia" sangat luas. Pertanyaan "Bagaimana hubungan durasi caregiving dengan kebiasaan makan dan aktivitas fisik perempuan lansia?" memiliki fokus yang lebih jelas dan membantu menentukan literatur yang diperlukan.',
    ],

    [
      'Mengenal berbagai jenis tinjauan pustaka',

      'Narrative review digunakan untuk membangun pemahaman dan memberikan sintesis suatu topik secara fleksibel. Scoping review memetakan cakupan, karakteristik, dan konsep bukti yang tersedia. Systematic review menggunakan prosedur eksplisit dan terencana untuk menjawab pertanyaan tertentu. Meta-analysis merupakan metode statistik yang dapat digunakan untuk menggabungkan estimasi dari beberapa studi apabila penggabungan tersebut sesuai.',

      'Jika ingin memahami konsep caregiving secara umum, tinjauan naratif mungkin sesuai. Jika ingin memetakan penelitian caregiving pada berbagai populasi lansia, scoping review dapat dipertimbangkan. Jika ingin menjawab pertanyaan yang spesifik dengan pencarian dan seleksi sistematis, systematic review lebih sesuai.',
    ],

    [
      'Pencarian dan seleksi literatur',

      'Gunakan basis data ilmiah yang relevan, kata kunci, sinonim, dan istilah terkontrol apabila tersedia. Tentukan kriteria pemilihan artikel dan dokumentasikan proses pencarian sesuai jenis tinjauan yang dilakukan. Dalam systematic review, transparansi pencarian dan seleksi sangat penting.',

      'Untuk penelitian caregiving, pencarian dapat menggunakan konsep caregiver, older women, dietary habits, dan physical activity. Namun, tidak semua konsep harus dimasukkan sekaligus apabila hal tersebut menyebabkan artikel relevan terlewat.',
    ],

    [
      'Literature Matrix — Mengubah artikel menjadi informasi terstruktur',

      'Matriks literatur adalah tabel kerja yang membantu membandingkan informasi penting dari banyak artikel. Informasinya dapat mencakup penulis, tahun, negara, desain, populasi, ukuran sampel, definisi paparan dan outcome, instrumen, metode analisis, hasil utama, ketidakpastian, serta keterbatasan.',

      'Membaca 20 artikel tanpa pencatatan membuat kita mudah melupakan perbedaan antarpenelitian. Matriks literatur bekerja seperti spreadsheet: setiap baris mewakili artikel, sedangkan setiap kolom menyimpan karakteristik yang dapat dibandingkan.',
    ],

    [
      'Kelompokkan literatur berdasarkan tema',

      'Setelah informasi dikumpulkan, kelompokkan penelitian berdasarkan pertanyaan atau tema yang relevan. Tema dapat dibentuk berdasarkan variabel, mekanisme, populasi, metode pengukuran, atau jenis temuan. Satu artikel dapat berkontribusi pada lebih dari satu tema.',

      'Untuk penelitian caregiving, tema yang mungkin digunakan adalah karakteristik caregiver perempuan lansia, caregiving dan kebiasaan makan, caregiving dan aktivitas fisik, serta keterbatasan waktu dan dukungan sosial sebagai kemungkinan penjelasan.',
    ],

    [
      'Bandingkan kesamaan dan perbedaan hasil',

      'Perhatikan arah hubungan, besarnya estimasi, interval kepercayaan, definisi variabel, dan metode analisis. Jangan menyimpulkan bahwa dua penelitian saling bertentangan hanya karena satu memiliki nilai-p di bawah 0,05 dan penelitian lain tidak.',

      'Satu studi memiliki prevalence ratio sebesar 1,55 dengan interval kepercayaan 1,15–2,09. Studi lain memiliki prevalence ratio sebesar 1,40 dengan interval 0,92–2,13. Walaupun status signifikansi statistik berbeda, arah dan rentang estimasi keduanya dapat kompatibel.',
    ],

    [
      'Mengapa hasil penelitian dapat berbeda?',

      'Perbedaan hasil dapat muncul karena karakteristik peserta, desain penelitian, definisi paparan, pengukuran outcome, metode statistik, perancu, variasi acak, serta perbedaan sosial dan budaya. Telaah kemungkinan tersebut sebelum menyimpulkan bahwa penelitian tertentu salah.',

      'Aktivitas fisik yang diukur menggunakan kuesioner dapat berbeda dari aktivitas fisik yang diukur menggunakan accelerometer. Keduanya mungkin menangkap aspek aktivitas yang berbeda dan memiliki keterbatasan pengukuran yang berbeda.',
    ],

    [
      'Nilai kualitas bukti, bukan jumlah artikel saja',

      'Artikel dengan metode yang sesuai dan risiko bias lebih rendah dapat memberikan bukti yang lebih meyakinkan untuk estimasi tertentu. Sebaliknya, banyak penelitian yang memiliki masalah metodologis serupa tidak otomatis menghasilkan kesimpulan yang kuat.',

      'Bayangkan sepuluh orang memberikan informasi berdasarkan rumor yang sama, sementara satu orang memberikan bukti yang dapat diperiksa. Banyaknya sumber tidak selalu menunjukkan kualitas informasi. Dalam tinjauan pustaka, periksa kekuatan masing-masing bukti dan relevansinya.',
    ],

    [
      'Bangun sintesis literatur',

      'Sintesis menjelaskan apa yang dapat dipelajari dari keseluruhan artikel. Mulailah dengan pernyataan utama, hadirkan bukti yang mendukung atau menantangnya, bandingkan karakteristik penelitian, jelaskan kemungkinan penyebab perbedaan, dan akhiri dengan interpretasi yang sepadan dengan bukti.',

      'Contoh hipotetis: penelitian potong lintang menunjukkan kemungkinan hubungan caregiving yang lebih panjang dengan aktivitas fisik rendah. Namun, instrumen pengukuran berbeda dan ketidakpastian estimasi masih cukup besar pada beberapa studi. Bukti longitudinal diperlukan untuk membantu memperjelas urutan waktu.',
    ],

    [
      'Jangan hanya menghitung penelitian yang signifikan',

      'Menghitung jumlah artikel dengan nilai-p signifikan dan tidak signifikan dapat memberikan gambaran yang menyesatkan. Status signifikansi dipengaruhi oleh ukuran efek, ukuran sampel, variasi, serta metode analisis. Pertimbangkan estimasi dan ketidakpastiannya, bukan jumlah hasil yang melewati ambang nilai-p tertentu.',

      'Jika tiga penelitian memberikan arah asosiasi yang serupa tetapi hanya satu mencapai signifikansi statistik, kita tidak dapat langsung menyimpulkan bahwa dua penelitian membuktikan tidak adanya hubungan.',
    ],

    [
      'Identifikasi research gap berdasarkan sintesis',

      'Research gap merupakan ketidakpastian penting yang ditemukan setelah membandingkan bukti. Gap dapat berkaitan dengan populasi, metode pengukuran, ketidakkonsistenan hasil, keterbatasan desain, variabel yang kurang dipelajari, atau konteks yang belum cukup dipahami.',

      'Jika penelitian terdahulu sebagian besar menggunakan desain potong lintang, salah satu kemungkinan gap adalah ketidakjelasan urutan waktu. Namun, peneliti perlu memeriksa apakah studi longitudinal lain telah menjawab pertanyaan tersebut sebelum menyatakan adanya gap.',
    ],

    [
      'Cara menulis paragraf literature review',

      'Satu paragraf sebaiknya memiliki pesan utama yang jelas. Gunakan kalimat topik untuk memperkenalkan gagasan, bukti dari beberapa sumber untuk mendukung pembahasan, perbandingan untuk membangun sintesis, dan kalimat penutup untuk menjelaskan arti bukti atau ketidakpastian yang tersisa.',

      'Struktur paragraf dapat mengikuti alur: Topic Sentence → Supporting Evidence → Comparison → Critical Interpretation → Implication. Dengan struktur ini, paragraf berfokus pada gagasan ilmiah, bukan urutan nama penulis.',
    ],

    [
      'Hubungkan literatur dengan penelitian sendiri',

      'Bagian akhir tinjauan pustaka menjelaskan posisi penelitian yang akan dilakukan. Jelaskan apa yang telah diketahui, apa yang masih belum pasti, mengapa ketidakpastian tersebut penting, dan bagaimana tujuan serta metode penelitian baru dapat memberikan kontribusi yang relevan.',

      'Jika tujuan penelitian adalah mengetahui hubungan durasi caregiving dengan pola makan dan aktivitas fisik perempuan lansia, tinjauan pustaka harus membangun dasar ilmiah untuk variabel tersebut dan menjelaskan kontribusi spesifik penelitian tanpa menjanjikan lebih dari yang mampu dijawab oleh desainnya.',
    ],

    [
      'Jaga integritas akademik',

      'Setiap klaim mengenai penelitian terdahulu harus dapat ditelusuri ke sumber yang sesuai. Baca sumber asli, gunakan sitasi dengan benar, hindari menyalin abstrak, dan pastikan parafrasa tidak mengubah makna hasil. Sertakan bukti yang relevan meskipun tidak mendukung dugaan awal.',

      'Jika sebuah artikel hanya menemukan asosiasi antara caregiving dan aktivitas fisik, jangan mengutipnya dengan menulis bahwa caregiving terbukti menyebabkan penurunan aktivitas fisik. Tinjauan pustaka harus mempertahankan batas kesimpulan sumber aslinya.',
    ],
  ],

  example:
    'Contoh hipotetis: lima penelitian membahas caregiving pada perempuan lansia. Dua studi potong lintang menemukan arah asosiasi serupa dengan aktivitas fisik rendah, tetapi menggunakan metode pengukuran berbeda. Satu studi kohort memberikan bukti temporal yang masih kurang presisi. Satu penelitian lain membahas skor keragaman makan, sedangkan penelitian kualitatif mengeksplorasi keterbatasan waktu untuk makan dan beraktivitas. Sintesis mengelompokkan hasil berdasarkan tema, membandingkan desain dan estimasi, serta menunjukkan ketidakpastian yang masih perlu diperiksa. Seluruh contoh ini harus diverifikasi dengan literatur nyata sebelum digunakan untuk menyatakan research gap tesis.',

  quiz: {
    question:
      'Dua penelitian menemukan arah asosiasi yang serupa, tetapi hanya satu yang mencapai signifikansi statistik. Apa langkah terbaik dalam menyusun tinjauan pustaka?',

    options: [
      'Menghapus penelitian yang tidak signifikan.',
      'Menyatakan kedua penelitian pasti bertentangan.',
      'Membandingkan ukuran efek, interval kepercayaan, metode, dan risiko bias.',
      'Memilih penelitian dengan jumlah peserta terbesar tanpa mengevaluasi metode.',
    ],

    answer:
      'Membandingkan ukuran efek, interval kepercayaan, metode, dan risiko bias.',

    explanation:
      'Perbedaan status signifikansi statistik tidak otomatis menunjukkan bahwa hasil penelitian bertentangan. Sintesis harus mempertimbangkan besarnya estimasi, ketidakpastian, dan karakteristik masing-masing studi.',
  },

  glossary: [
    [
      'Literature Review',
      'Proses mengevaluasi dan menyintesis pengetahuan dari literatur yang relevan.',
    ],
    [
      'Summary',
      'Ringkasan informasi atau temuan dari satu sumber.',
    ],
    [
      'Synthesis',
      'Proses menghubungkan bukti dari berbagai sumber untuk membangun pemahaman keseluruhan.',
    ],
    [
      'Literature Matrix',
      'Tabel kerja untuk mencatat dan membandingkan karakteristik penelitian.',
    ],
    [
      'Narrative Review',
      'Tinjauan yang menyajikan pembahasan dan sintesis suatu topik secara naratif.',
    ],
    [
      'Scoping Review',
      'Tinjauan yang memetakan cakupan, konsep, dan karakteristik bukti yang tersedia.',
    ],
    [
      'Systematic Review',
      'Tinjauan yang menggunakan metode sistematis dan eksplisit untuk menjawab pertanyaan tertentu.',
    ],
    [
      'Meta-analysis',
      'Metode statistik untuk menggabungkan estimasi dari beberapa studi yang sesuai.',
    ],
    [
      'Eligibility Criteria',
      'Kriteria untuk menentukan penelitian yang dapat dimasukkan dalam tinjauan.',
    ],
    [
      'Data Extraction',
      'Proses mengambil informasi relevan dari penelitian yang dipilih.',
    ],
    [
      'Thematic Organization',
      'Pengelompokan literatur berdasarkan tema atau gagasan yang relevan.',
    ],
    [
      'Heterogeneity',
      'Variasi karakteristik, metode, atau hasil antarpenelitian.',
    ],
    [
      'Research Gap',
      'Ketidakpastian penting dan relevan yang belum cukup dijawab oleh bukti tersedia.',
    ],
    [
      'Citation',
      'Rujukan yang memungkinkan pembaca menelusuri sumber suatu pernyataan.',
    ],
  ],

  takeaways: [
    'Tinjauan pustaka bukan sekadar kumpulan ringkasan jurnal.',
    'Mulailah dari pertanyaan penelitian yang jelas.',
    'Gunakan matriks literatur untuk membandingkan artikel.',
    'Kelompokkan penelitian berdasarkan tema dan pertanyaan.',
    'Bandingkan besarnya hasil, ketidakpastian, metode, dan risiko bias.',
    'Sintesis harus menjelaskan pola, perbedaan, dan keterbatasan bukti.',
    'Research gap harus berasal dari evaluasi literatur yang memadai.',
    'Hubungkan tinjauan pustaka dengan kontribusi penelitian yang akan dilakukan.',
    "Sintesis menghubungkan dan menilai bukti berdasarkan pertanyaan, bukan hanya membuat daftar artikel atau menyamakan semua ukuran efek.",
  ],
})