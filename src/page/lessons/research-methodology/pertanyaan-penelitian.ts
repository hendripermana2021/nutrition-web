
import type { StudyLesson } from '../lessonTypes'

// Pengayaan: Ivo Yuliana (2026), Associations of Caregiving Time with Dietary Habits and Lifestyles Among Japanese Adults, tesis S2 Ehime University.
// Usulan S3 dan angka latihan hipotetis bukan hasil tesis.

const lesson: StudyLesson = {
  topic: 'Pertanyaan Penelitian',
  englishTitle: 'Research Questions',

  introduction:
    'Pertanyaan penelitian (research question) adalah pertanyaan utama yang ingin dijawab melalui suatu penelitian. Pertanyaan ini menjadi dasar untuk menentukan siapa yang akan diteliti, informasi apa yang dikumpulkan, bagaimana data diperoleh, dan bagaimana hasilnya dianalisis. Pertanyaan yang baik harus jelas, fokus, dapat dijawab dengan metode yang sesuai, serta memiliki manfaat bagi ilmu pengetahuan atau masyarakat.',

  objectives: [
    'Memahami pengertian dan fungsi pertanyaan penelitian.',
    'Membedakan topik, masalah, tujuan, dan pertanyaan penelitian.',
    'Menemukan masalah penelitian melalui pengamatan dan tinjauan literatur.',
    'Mengenali karakteristik pertanyaan penelitian yang baik menggunakan FINER.',
    'Menggunakan kerangka PICO, PECO, dan SPIDER sesuai jenis penelitian.',
    'Menyusun pertanyaan penelitian yang spesifik dan dapat dijawab.',
    "Mengubah gap dari tesis S2 menjadi pertanyaan longitudinal yang spesifik dan dapat diuji.",
  ],

  analogy:
    "Pertanyaan penelitian seperti alamat di peta. Alamat yang jelas membantu memilih rute yang benar; tanpa alamat, kita bisa berjalan jauh tetapi tidak tahu apakah sampai.",

  map: [
    'Pilih topik dan temukan masalah',
    'Cari informasi dari penelitian sebelumnya',
    'Temukan kesenjangan pengetahuan',
    'Tentukan populasi dan konsep utama',
    'Susun pertanyaan menggunakan kerangka yang sesuai',
    'Evaluasi kelayakan dan perbaiki pertanyaan',
  ],

  sections: [
    {
      title: '1. Apa itu pertanyaan penelitian?',
      paragraphs: [
        'Pertanyaan penelitian adalah pertanyaan yang ingin dijawab oleh peneliti melalui proses ilmiah. Pertanyaan ini bukan sekadar rasa ingin tahu, tetapi harus dapat dijawab dengan mengumpulkan dan menganalisis informasi secara sistematis.',
        'Misalnya, seseorang ingin mengetahui apakah aktivitas fisik berhubungan dengan kekuatan otot pada perempuan lanjut usia. Rasa ingin tahu tersebut dapat dikembangkan menjadi pertanyaan penelitian yang lebih terarah.',
        'Pertanyaan penelitian sangat penting karena menentukan hampir seluruh keputusan metodologis. Jika pertanyaannya berubah, populasi, variabel, desain penelitian, instrumen, dan analisis yang digunakan mungkin juga harus berubah.',
      ],
      points: [
        'Menentukan informasi yang ingin diketahui.',
        'Membantu memilih desain penelitian.',
        'Menentukan siapa yang perlu diteliti.',
        'Menjadi dasar pengumpulan dan analisis data.',
      ],
    },
    {
      title: '2. Bedakan topik, masalah, tujuan, dan pertanyaan penelitian',
      paragraphs: [
        'Keempat istilah ini saling berhubungan, tetapi memiliki arti yang berbeda. Topik adalah bidang yang ingin dipelajari. Masalah penelitian menjelaskan hal yang belum diketahui atau perlu dipahami lebih lanjut.',
        'Pertanyaan penelitian mengubah masalah tersebut menjadi pertanyaan yang dapat dijawab. Sementara itu, tujuan penelitian menjelaskan apa yang ingin dicapai untuk menjawab pertanyaan tersebut.',
        'Contohnya, topiknya adalah aktivitas fisik pada perempuan lanjut usia. Masalahnya adalah belum jelas bagaimana aktivitas fisik berhubungan dengan kekuatan otot pada kelompok tersebut.',
        'Pertanyaan penelitiannya adalah: “Apakah terdapat hubungan antara tingkat aktivitas fisik dan kekuatan otot pada perempuan berusia 60 tahun ke atas?”. Tujuannya adalah menganalisis hubungan antara tingkat aktivitas fisik dan kekuatan otot pada kelompok tersebut.',
      ],
      points: [
        'Topik: aktivitas fisik pada perempuan lanjut usia.',
        'Masalah: hubungan aktivitas fisik dan kekuatan otot belum cukup dipahami.',
        'Pertanyaan: apakah aktivitas fisik berhubungan dengan kekuatan otot?',
        'Tujuan: menganalisis hubungan aktivitas fisik dengan kekuatan otot.',
      ],
    },
    {
      title: '3. Mulai dari masalah yang penting',
      paragraphs: [
        'Penelitian sebaiknya dimulai dari masalah yang memiliki alasan kuat untuk dipelajari. Masalah dapat ditemukan melalui pengamatan, pengalaman di lapangan, laporan kesehatan, diskusi dengan tenaga profesional, atau hasil penelitian sebelumnya.',
        'Contohnya, seorang peneliti melihat bahwa sebagian perempuan lanjut usia mengalami kesulitan melakukan aktivitas sehari-hari. Kondisi ini dapat menimbulkan pertanyaan mengenai faktor yang berhubungan dengan kemampuan fisik mereka.',
        'Namun, tidak semua hal yang menarik harus langsung dijadikan penelitian. Peneliti perlu memastikan bahwa masalah tersebut relevan, memiliki nilai ilmiah atau manfaat praktis, dan dapat dipelajari dengan metode yang tepat.',
        'Masalah yang terlalu luas perlu dipersempit. Topik seperti “kesehatan lansia” masih terlalu besar. Peneliti dapat mempersempitnya menjadi aktivitas fisik, asupan protein, kekuatan otot, atau kualitas hidup.',
      ],
    },
    {
      title: '4. Temukan research gap melalui tinjauan literatur',
      paragraphs: [
        'Research gap atau kesenjangan penelitian adalah bagian dari pengetahuan yang masih belum cukup dijelaskan, belum konsisten, atau belum diteliti dalam konteks tertentu.',
        'Untuk menemukannya, peneliti perlu membaca penelitian sebelumnya, terutama bagian hasil, diskusi, keterbatasan, dan saran penelitian selanjutnya.',
        'Contohnya, beberapa penelitian menemukan hubungan antara asupan protein dan kekuatan otot, tetapi hasil penelitian lain menunjukkan hubungan yang berbeda. Perbedaan tersebut dapat mendorong peneliti memeriksa faktor lain, seperti usia, aktivitas fisik, atau kondisi kesehatan.',
        'Research gap tidak harus berarti belum pernah ada orang yang meneliti topik tersebut. Penelitian sebelumnya dapat diulang dengan alasan yang jelas, misalnya menggunakan populasi berbeda, metode pengukuran yang lebih baik, atau konteks yang belum banyak dipelajari.',
        'Hindari membuat klaim “belum pernah diteliti” sebelum melakukan pencarian literatur yang memadai.',
      ],
      points: [
        'Temukan hasil penelitian yang belum konsisten.',
        'Perhatikan keterbatasan penelitian sebelumnya.',
        'Identifikasi populasi atau konteks yang belum cukup dipelajari.',
        'Jelaskan mengapa penelitian tambahan diperlukan.',
      ],
    },
    {
      title: '5. Gunakan kriteria FINER',
      paragraphs: [
        'FINER adalah kerangka yang membantu menilai apakah suatu pertanyaan penelitian layak dikembangkan. FINER terdiri dari lima unsur: Feasible, Interesting, Novel, Ethical, dan Relevant.',
        'Feasible berarti penelitian dapat dilakukan dengan sumber daya yang tersedia. Peneliti perlu mempertimbangkan waktu, biaya, jumlah peserta, akses lokasi, keterampilan, dan alat ukur.',
        'Interesting berarti pertanyaan tersebut menarik untuk diteliti dan memiliki nilai bagi peneliti maupun pihak yang berkepentingan.',
        'Novel berarti penelitian dapat memberikan tambahan pengetahuan. Kebaruan tidak harus selalu berupa penemuan yang benar-benar baru, tetapi dapat berupa bukti tambahan atau penerapan pada konteks yang berbeda.',
        'Ethical berarti penelitian dapat dilakukan dengan menghormati hak, keselamatan, dan kesejahteraan peserta.',
        'Relevant berarti hasil penelitian memiliki manfaat bagi ilmu pengetahuan, kebijakan, pelayanan kesehatan, atau masyarakat.',
        'FINER merupakan panduan untuk berpikir, bukan skor otomatis. Peneliti tetap perlu mempertimbangkan keseluruhan kualitas dan konteks penelitian.',
      ],
      points: [
        'F — Feasible: apakah penelitian dapat dilakukan?',
        'I — Interesting: apakah pertanyaannya menarik?',
        'N — Novel: apakah memberikan tambahan pengetahuan?',
        'E — Ethical: apakah dapat dilakukan secara etis?',
        'R — Relevant: apakah hasilnya bermanfaat?',
      ],
    },
    {
      title: '6. Susun pertanyaan menggunakan kerangka PICO',
      paragraphs: [
        'PICO merupakan kerangka yang sering digunakan untuk menyusun pertanyaan penelitian klinis atau penelitian yang mengevaluasi intervensi.',
        'P adalah Population atau Patient, yaitu kelompok yang diteliti. I adalah Intervention, yaitu tindakan atau program yang diberikan. C adalah Comparison, yaitu kelompok atau kondisi pembanding. O adalah Outcome, yaitu hasil yang ingin diukur.',
        'Contohnya, peneliti ingin mengetahui apakah program latihan kekuatan dapat meningkatkan kekuatan otot perempuan lanjut usia dibandingkan dengan kelompok yang tidak mengikuti program tersebut.',
        'Dengan PICO, peneliti dapat menentukan peserta, intervensi, pembanding, dan hasil yang perlu diukur.',
      ],
      points: [
        'P — Population: perempuan berusia 60 tahun ke atas.',
        'I — Intervention: program latihan kekuatan.',
        'C — Comparison: tidak mengikuti program latihan.',
        'O — Outcome: kekuatan otot.',
      ],
    },
    {
      title: '7. Gunakan PECO untuk pertanyaan paparan',
      paragraphs: [
        'Tidak semua penelitian memberikan intervensi. Dalam epidemiologi, peneliti sering ingin mengetahui apakah suatu paparan berhubungan dengan hasil kesehatan.',
        'Untuk pertanyaan seperti ini, kerangka PECO dapat digunakan. P adalah Population, E adalah Exposure atau paparan, C adalah Comparison, dan O adalah Outcome.',
        'Contohnya, seorang peneliti ingin mengetahui apakah perempuan lanjut usia dengan aktivitas fisik rendah memiliki prevalensi kelemahan otot yang lebih tinggi dibandingkan perempuan dengan aktivitas fisik yang lebih tinggi.',
        'PECO membantu peneliti menjelaskan kelompok yang diteliti, paparan yang dibandingkan, dan hasil yang ingin diamati. Namun, penggunaan PECO tidak otomatis menjadikan hubungan yang ditemukan sebagai hubungan sebab-akibat.',
      ],
      points: [
        'P — Population: perempuan berusia 60 tahun ke atas.',
        'E — Exposure: aktivitas fisik rendah.',
        'C — Comparison: aktivitas fisik lebih tinggi.',
        'O — Outcome: kelemahan otot.',
      ],
    },
    {
      title: '8. Gunakan SPIDER untuk penelitian kualitatif',
      paragraphs: [
        'Penelitian kualitatif biasanya ingin memahami pengalaman, pendapat, makna, atau hambatan yang dialami seseorang. Pertanyaannya tidak selalu bertujuan membandingkan dua kelompok atau mengukur efek.',
        'SPIDER merupakan kerangka yang dapat membantu menyusun pertanyaan penelitian kualitatif. S adalah Sample, PI adalah Phenomenon of Interest, D adalah Design, E adalah Evaluation, dan R adalah Research type.',
        'Contohnya, peneliti ingin memahami pengalaman perempuan lanjut usia dalam mempertahankan kebiasaan makan sehat setelah kehilangan pasangan.',
        'Pertanyaan tersebut lebih cocok dijawab melalui wawancara mendalam atau diskusi kelompok daripada hanya menggunakan kuesioner dengan pilihan jawaban tertutup.',
      ],
      points: [
        'S — Sample: perempuan lanjut usia yang kehilangan pasangan.',
        'PI — Phenomenon of Interest: pengalaman mempertahankan pola makan sehat.',
        'D — Design: wawancara mendalam.',
        'E — Evaluation: pengalaman, hambatan, dan strategi.',
        'R — Research type: penelitian kualitatif.',
      ],
    },
    {
      title: '9. Kuantitatif dan kualitatif memiliki jenis pertanyaan berbeda',
      paragraphs: [
        'Pertanyaan kuantitatif biasanya berfokus pada jumlah, frekuensi, perbedaan, hubungan, atau efek. Data yang dikumpulkan umumnya berbentuk angka dan dianalisis menggunakan metode statistik.',
        'Contoh pertanyaan kuantitatif adalah: “Apakah terdapat hubungan antara asupan protein dan kekuatan otot pada perempuan berusia 60 tahun ke atas?”.',
        'Pertanyaan kualitatif lebih berfokus pada pengalaman, pandangan, makna, dan proses. Data biasanya diperoleh melalui wawancara, observasi, atau diskusi kelompok.',
        'Contoh pertanyaan kualitatif adalah: “Bagaimana perempuan lanjut usia menggambarkan hambatan dalam memenuhi kebutuhan protein sehari-hari?”.',
        'Ada juga penelitian metode campuran (mixed methods) yang menggabungkan pendekatan kuantitatif dan kualitatif untuk memperoleh pemahaman yang lebih lengkap.',
      ],
      points: [
        'Kuantitatif: berapa banyak, seberapa sering, apakah berhubungan, atau apakah berbeda?',
        'Kualitatif: bagaimana, mengapa, dan seperti apa pengalaman seseorang?',
        'Mixed methods: menggabungkan kedua pendekatan sesuai tujuan penelitian.',
      ],
    },
    {
      title: '10. Buat pertanyaan yang spesifik dan dapat diukur',
      paragraphs: [
        'Pertanyaan penelitian harus memiliki batasan yang cukup jelas. Istilah seperti “sehat”, “aktif”, “sering”, dan “baik” dapat ditafsirkan berbeda oleh setiap orang.',
        'Peneliti perlu menentukan populasi, konsep atau paparan, hasil, dan konteks yang relevan. Jika menggunakan intervensi, jelaskan intervensi dan pembandingnya.',
        'Contohnya, “Apakah olahraga baik untuk lansia?” masih terlalu luas. Pertanyaan ini belum menjelaskan jenis olahraga, kelompok usia, hasil yang diukur, dan periode penelitian.',
        'Pertanyaan yang lebih terarah adalah: “Apakah program latihan kekuatan selama 12 minggu meningkatkan kekuatan genggam tangan pada perempuan berusia 60–75 tahun dibandingkan dengan kelompok yang tidak mengikuti program?”.',
        'Tidak semua pertanyaan harus memiliki semua komponen PICO atau PECO. Komponen yang digunakan harus disesuaikan dengan jenis dan tujuan penelitian.',
      ],
    },
    {
      title: '11. Pastikan pertanyaan tidak mengarahkan hasil',
      paragraphs: [
        'Pertanyaan penelitian harus bersifat netral. Peneliti tidak boleh merumuskan pertanyaan seolah-olah hasilnya sudah diketahui atau memaksa kesimpulan tertentu.',
        'Contohnya, “Mengapa konsumsi protein tinggi meningkatkan kekuatan otot pada lansia?” sudah mengasumsikan bahwa konsumsi protein tinggi pasti meningkatkan kekuatan otot.',
        'Pertanyaan yang lebih netral adalah: “Apakah terdapat hubungan antara asupan protein dan kekuatan otot pada perempuan lanjut usia?”.',
        'Pertanyaan netral memungkinkan hasil penelitian menunjukkan hubungan positif, hubungan negatif, tidak ada hubungan yang terdeteksi, atau hasil lain yang sesuai dengan data.',
      ],
    },
    {
      title: '12. Periksa apakah pertanyaan dapat dijawab dengan metode yang tersedia',
      paragraphs: [
        'Pertanyaan penelitian dan metode harus saling sesuai. Jika ingin mengetahui prevalensi suatu kondisi, desain potong lintang dapat digunakan. Jika ingin mempelajari kejadian baru selama waktu tertentu, desain kohort dapat lebih sesuai.',
        'Jika ingin memahami pengalaman seseorang secara mendalam, wawancara kualitatif mungkin lebih tepat. Jika ingin menilai efek suatu program, peneliti perlu mempertimbangkan desain intervensi yang sesuai dan etis.',
        'Peneliti juga harus memikirkan apakah populasi dapat dijangkau, instrumen tersedia, data dapat dikumpulkan, dan analisis dapat dilakukan dengan kemampuan tim.',
        'Jika pertanyaan terlalu luas atau sulit dijawab, pertanyaan dapat dipersempit tanpa menghilangkan inti masalah penelitian.',
      ],
      points: [
        'Prevalensi: sering menggunakan studi potong lintang.',
        'Kejadian baru: dapat menggunakan studi kohort.',
        'Pengalaman: dapat menggunakan pendekatan kualitatif.',
        'Efek intervensi: memerlukan desain evaluasi intervensi yang sesuai.',
      ],
    },
    {
      title: '13. Dari pertanyaan penelitian menjadi tujuan penelitian',
      paragraphs: [
        'Setelah pertanyaan penelitian selesai disusun, peneliti dapat mengubahnya menjadi tujuan penelitian. Pertanyaan penelitian biasanya ditulis dalam bentuk kalimat tanya, sedangkan tujuan penelitian ditulis dalam bentuk pernyataan.',
        'Contohnya, pertanyaan “Apakah terdapat hubungan antara aktivitas fisik dan kekuatan otot pada perempuan berusia 60 tahun ke atas?” dapat diubah menjadi tujuan “Menganalisis hubungan antara aktivitas fisik dan kekuatan otot pada perempuan berusia 60 tahun ke atas”.',
        'Tujuan umum menjelaskan sasaran utama penelitian. Tujuan khusus menguraikan langkah yang lebih terperinci, misalnya mengukur tingkat aktivitas fisik, menilai kekuatan otot, dan menganalisis hubungan keduanya.',
        'Pertanyaan dan tujuan penelitian harus konsisten dengan variabel, metode pengukuran, desain, dan analisis yang direncanakan.',
      ],
    },
    {
      title: "Studi kasus tesis S2 dan pengembangan S3",
      paragraphs: [
        "Pada tesis Ivo Yuliana (2026), Studi 2 menunjukkan bahwa beberapa perilaku makan berbeda menurut caregiving. Misalnya, proporsi tersesuaikan melewatkan sarapan pada laki-laki non-caregiver 23,3% dan caregiver orang tua ≥21 jam/minggu 39,9% (Tabel 3). Karena desain potong lintang, belum diketahui apakah perubahan perilaku mengikuti awal atau peningkatan jam caregiving.",
        "Contoh pertanyaan S3: pada orang dewasa usia 21–69 tahun di Jepang yang awalnya tidak memiliki kebiasaan melewatkan sarapan, apakah caregiving orang tua ≥21 jam/minggu pada baseline dibanding tidak merawat orang tua berasosiasi dengan kejadian baru kebiasaan melewatkan sarapan selama 12 bulan?",
        "PECO dan waktu membantu memperjelas pertanyaan, tetapi belum menjamin kelayakan. Gunakan FINER untuk menilai jumlah caregiver dengan jam tersebut, akses data, beban follow-up, etika, dan kontribusi ilmiah. Lakukan tinjauan literatur untuk memastikan gap yang masih terbuka; temuan tesis bukan bukti bahwa belum ada studi longitudinal sejenis.",
        "Rujukan: tesis, Introduction, Results dan Discussion; WHO (2006), bab 3 dan 5; FAO (2018), bab 4. FINER dan PECO merupakan pengayaan kerangka praktis, bukan kutipan langsung dari sumber.",
      ],
      points: [
        "Latihan S3: bedakan pertanyaan asosiasi, prediksi, dan kausal; buat satu versi pertanyaan untuk setiap tujuan.",
      ],
    },
  ],

  example:
    'Topik awal: kesehatan perempuan lanjut usia. Setelah membaca penelitian sebelumnya, peneliti menemukan bahwa asupan protein dan aktivitas fisik mungkin berhubungan dengan kekuatan otot, tetapi hasilnya dapat berbeda antar populasi. Masalah penelitian: hubungan antara asupan protein dan kekuatan otot pada perempuan lanjut usia di suatu wilayah belum cukup dipahami. Pertanyaan penelitian: “Apakah terdapat hubungan antara asupan protein dan kekuatan otot pada perempuan berusia 60 tahun ke atas di wilayah X?”. Tujuan penelitian: “Menganalisis hubungan antara asupan protein dan kekuatan otot pada perempuan berusia 60 tahun ke atas di wilayah X”. Jika penelitian menggunakan desain potong lintang, hasilnya dapat menggambarkan hubungan pada periode pengukuran, tetapi tidak dengan sendirinya membuktikan bahwa asupan protein menyebabkan perubahan kekuatan otot.',

  takeaways: [
    'Pertanyaan penelitian merupakan kompas yang mengarahkan seluruh proses penelitian.',
    'Topik, masalah, pertanyaan, dan tujuan penelitian memiliki fungsi yang berbeda tetapi saling berhubungan.',
    'Research gap dapat ditemukan melalui tinjauan literatur dan evaluasi penelitian sebelumnya.',
    'FINER membantu menilai apakah pertanyaan penting, layak, etis, dan relevan.',
    'PICO cocok untuk pertanyaan intervensi, PECO untuk paparan, dan SPIDER dapat membantu pertanyaan kualitatif.',
    'Pertanyaan kuantitatif dan kualitatif memiliki tujuan serta jenis data yang berbeda.',
    'Pertanyaan harus spesifik, netral, dapat dijawab, dan sesuai dengan desain penelitian.',
    'Tujuan penelitian harus konsisten dengan pertanyaan penelitian.',
    "Pertanyaan S3 harus menyatakan populasi, pembanding, outcome dan periode tanpa mengubah asosiasi menjadi klaim kausal.",
  ],

  quiz: {
    question:
      'Seorang peneliti ingin memahami pengalaman perempuan lanjut usia dalam mengatasi kesulitan memenuhi kebutuhan protein sehari-hari. Pendekatan pertanyaan mana yang paling sesuai?',
    options: [
      'Menghitung prevalensi kekurangan protein saja',
      'Mengeksplorasi pengalaman dan hambatan melalui wawancara kualitatif',
      'Membandingkan dua kelompok tanpa menentukan hasil yang diukur',
    ],
    answer:
      'Mengeksplorasi pengalaman dan hambatan melalui wawancara kualitatif',
    explanation:
      'Pertanyaan tersebut berfokus pada pengalaman dan hambatan seseorang. Karena itu, pendekatan kualitatif seperti wawancara mendalam dapat membantu memahami pengalaman tersebut secara lebih terperinci.',
  },

  glossary: [
    {
      term: 'Research Question',
      definition:
        'Pertanyaan utama yang ingin dijawab melalui suatu penelitian.',
    },
    {
      term: 'Research Topic',
      definition:
        'Bidang atau tema umum yang ingin dipelajari dalam penelitian.',
    },
    {
      term: 'Research Problem',
      definition:
        'Masalah atau ketidakpastian yang menjadi alasan dilakukannya penelitian.',
    },
    {
      term: 'Research Gap',
      definition:
        'Bagian dari pengetahuan yang belum cukup dijelaskan atau masih memerlukan penelitian tambahan.',
    },
    {
      term: 'Research Objective',
      definition:
        'Pernyataan mengenai hal yang ingin dicapai melalui penelitian.',
    },
    {
      term: 'FINER',
      definition:
        'Kerangka untuk menilai kelayakan, daya tarik, kebaruan, etika, dan relevansi pertanyaan penelitian.',
    },
    {
      term: 'PICO',
      definition:
        'Kerangka Population, Intervention, Comparison, dan Outcome untuk menyusun pertanyaan penelitian, terutama penelitian intervensi.',
    },
    {
      term: 'PECO',
      definition:
        'Kerangka Population, Exposure, Comparison, dan Outcome untuk menyusun pertanyaan penelitian mengenai paparan.',
    },
    {
      term: 'SPIDER',
      definition:
        'Kerangka Sample, Phenomenon of Interest, Design, Evaluation, dan Research type yang dapat membantu menyusun pertanyaan penelitian kualitatif.',
    },
    {
      term: 'Operationalization',
      definition:
        'Proses mengubah konsep menjadi definisi dan ukuran yang dapat diamati atau dikumpulkan.',
    },
    {
      term: 'Primary Outcome',
      definition:
        'Hasil utama yang menjadi fokus dalam menjawab pertanyaan penelitian.',
    },
    {
      term: 'Mixed Methods',
      definition:
        'Pendekatan penelitian yang menggabungkan metode kuantitatif dan kualitatif.',
    },
  ],
}

export default lesson
