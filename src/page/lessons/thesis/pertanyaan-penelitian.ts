import { createStudyLesson } from '../createStudyLesson'

export default createStudyLesson({
  topic: 'Pertanyaan Penelitian',
  englishTitle: 'Research Question',

  introduction:
    'Pernahkah kamu bertanya apakah seseorang yang sibuk merawat anggota keluarganya masih memiliki waktu untuk makan sehat dan berolahraga? Rasa ingin tahu seperti ini dapat menjadi awal sebuah penelitian. Namun, agar dapat dijawab secara ilmiah, rasa ingin tahu tersebut perlu diubah menjadi pertanyaan yang jelas, spesifik, terukur, dan dapat dijawab menggunakan data.',

  objectives: [
    'Memahami fungsi pertanyaan penelitian dalam penyusunan tesis.',
    'Membedakan topik, masalah, pertanyaan, tujuan, dan hipotesis penelitian.',
    'Menyusun pertanyaan menggunakan kerangka PICO dan PECO.',
    'Menilai kualitas pertanyaan menggunakan prinsip FINER.',
    'Menyesuaikan pertanyaan dengan desain dan ketersediaan data.',
    'Menyusun pertanyaan penelitian dalam bahasa Inggris akademik.',
    "Merumuskan PECO dan pertanyaan longitudinal lanjutan yang spesifik, terukur, netral dan layak diuji.",
  ],

  analogy:
    "Pertanyaan penelitian seperti menentukan alamat tujuan sebelum memakai peta. “Pergi ke tempat bagus” terlalu luas; alamat jelas membantu memilih jalan. Dalam penelitian, tentukan siapa, paparan apa, hasil apa dan kapan pengukuran dilakukan.",

  map: [
    'Temukan masalah penelitian',
    'Pelajari penelitian sebelumnya',
    'Identifikasi research gap',
    'Tentukan populasi dan variabel',
    'Susun pertanyaan dengan PECO',
    'Periksa kelayakan dengan FINER',
    'Sesuaikan dengan desain dan dataset',
    'Rumuskan tujuan dan hipotesis',
  ],

  formula: `Kerangka PECO

P = Population
    Siapa yang ingin diteliti?

E = Exposure
    Faktor apa yang ingin dipelajari?

C = Comparison
    Dibandingkan dengan siapa atau apa?

O = Outcome
    Hasil apa yang ingin diamati?


Contoh:

P = Perempuan berusia 65 tahun ke atas

E = Waktu merawat keluarga yang lebih lama

C = Waktu merawat keluarga yang lebih singkat

O = Frekuensi konsumsi sayur


Research Question:

Apakah perempuan berusia 65 tahun ke atas
yang menghabiskan lebih banyak waktu untuk
merawat keluarga memiliki frekuensi konsumsi
sayur yang lebih rendah dibandingkan mereka
yang menghabiskan lebih sedikit waktu?


Academic English:

Among women aged 65 years or older,
is longer caregiving time associated with
a lower frequency of vegetable consumption?`,

  sections: [
    [
      "Jembatan ke tesis S2 — dari topik menjadi pertanyaan",
      "Tesis Ivo Yuliana (2026) melihat asosiasi caregiving time dengan dietary habits dan lifestyle pada dua studi potong lintang. Studi 1: 514 perempuan Jepang usia ≥60 tahun, Toon Health Study 2015–2018. Paparan = caregiving jam/minggu; outcome meliputi asupan dari FFQ satu minggu dan aktivitas total dari JALSPAQ (MET·jam/hari).",
      "Studi 2 menggunakan survei web 2025, metode menyebut 1.168 peserta usia 21–69; item perilaku kategorik. Dua populasi terpisah. WHO Basic Epidemiology bab 3–4 menjelaskan perbedaan pertanyaan deskriptif, asosiasi dan inferensi kausal.",
      "Temuan aktivitas Studi 1 tidak menetapkan apakah caregiving mendahului aktivitas. Kandidat pertanyaan S3: apakah perubahan jam caregiving antara awal dan bulan ke-6 berasosiasi dengan aktivitas total bulan ke-12, setelah mempertimbangkan aktivitas awal dan kovariat baseline? Ini usulan longitudinal, bukan klaim bahwa data atau gap sudah tersedia."
    ],
    [
      "Capstone 1 — susun PECO + waktu",
      "P = perempuan Jepang usia ≥60 pada baseline dari populasi rekrutmen yang akan ditentukan. E = perubahan durasi total family caregiving dari baseline ke bulan 6 (jam/minggu). C = nilai perubahan yang berbeda; bandingkan tambahan +7 jam/minggu terhadap perubahan yang 7 jam/minggu lebih rendah pada kondisi baseline sama; ΔX=0 sebagai contoh referensi tanpa perubahan.",
      "O primer = aktivitas total bulan 12 (MET·jam/hari), dengan aktivitas baseline diperhitungkan; asupan diet dari metode yang konsisten dapat menjadi outcome sekunder yang didefinisikan lebih lanjut. T = bulan 0, 6, 12; tentukan jendela kunjungan, kelayakan dan ketersediaan pengukuran.",
      "Draft English: “Among Japanese women aged 60 years or older at baseline, is a change in weekly family caregiving time over six months associated with total physical activity at 12 months, accounting for baseline activity and prespecified baseline covariates?”",
      "Latihan: apakah ingin menguji apakah caregiving “menyebabkan” aktivitas meningkat? Tidak; estimand awal adalah asosiasi longitudinal conditional, bukan efek kausal yang teridentifikasi. Validasi gap melalui pencarian literatur, dan konsultasikan desain dengan supervisor."
    ],
    [
      '1. Apa itu pertanyaan penelitian?',
      'Pertanyaan penelitian atau research question adalah pertanyaan utama yang ingin dijawab melalui proses penelitian ilmiah. Pertanyaan ini menentukan informasi yang perlu dikumpulkan, siapa yang perlu diteliti, dan bagaimana data akan dianalisis.',

      'Misalnya, kamu melihat bahwa beberapa perempuan yang merawat anggota keluarganya sering melewatkan sarapan. Dari pengamatan tersebut, muncul pertanyaan apakah durasi merawat keluarga berhubungan dengan frekuensi sarapan. Pertanyaan ini dapat dikembangkan menjadi penelitian epidemiologi.',
    ],

    [
      '2. Bedakan topik dan pertanyaan penelitian',
      'Topik penelitian adalah bidang yang ingin dipelajari, sedangkan pertanyaan penelitian menunjukkan secara spesifik informasi yang ingin diketahui dari bidang tersebut.',

      'Contoh topik adalah kebiasaan makan perempuan lanjut usia. Topik ini masih sangat luas karena mencakup konsumsi sayur, buah, sarapan, makanan ringan, dan berbagai perilaku lainnya. Pertanyaan yang lebih fokus adalah “Apakah waktu merawat keluarga berhubungan dengan frekuensi konsumsi sayur pada perempuan lanjut usia?”',
    ],

    [
      '3. Dari mana pertanyaan penelitian berasal?',
      'Pertanyaan penelitian dapat muncul dari pengamatan sehari-hari, masalah kesehatan masyarakat, teori, diskusi dengan pembimbing, hasil penelitian terdahulu, atau informasi yang tersedia dalam dataset.',

      'Misalnya, kamu membaca beberapa jurnal yang membahas hubungan antara tanggung jawab merawat keluarga dan stres. Kemudian muncul rasa ingin tahu apakah tanggung jawab tersebut juga berkaitan dengan kebiasaan makan dan aktivitas fisik. Rasa ingin tahu ini dapat menjadi titik awal penelusuran literatur.',
    ],

    [
      '4. Temukan bagian yang belum terjawab',
      'Research gap adalah bagian dari pengetahuan ilmiah yang masih belum dipahami dengan baik. Menemukan research gap membantu peneliti menjelaskan mengapa pertanyaan mereka penting untuk diteliti.',

      'Sebagai contoh, jika sebagian besar penelitian sebelumnya dilakukan pada caregiver usia produktif, sedangkan informasi mengenai perempuan lanjut usia masih terbatas, kelompok usia tersebut dapat menjadi fokus penelitian. Dugaan kesenjangan ini perlu diperiksa melalui penelusuran literatur yang memadai.',
    ],

    [
      '5. Mengenal jenis pertanyaan penelitian',
      'Pertanyaan deskriptif bertujuan menggambarkan suatu keadaan. Pertanyaan analitik mempelajari hubungan atau perbedaan antarvariabel. Pertanyaan intervensi mengevaluasi dampak suatu tindakan atau program.',

      'Contoh deskriptif adalah “Berapa rata-rata waktu merawat keluarga setiap hari?” Contoh analitik adalah “Apakah waktu merawat berhubungan dengan konsumsi sayur?” Contoh intervensi adalah “Apakah program penyediaan makanan sehat dapat meningkatkan konsumsi sayur pada caregiver?”',
    ],

    [
      '6. Mengapa pertanyaan harus spesifik?',
      'Pertanyaan yang terlalu luas membuat peneliti kesulitan menentukan variabel, memilih instrumen, menghitung kebutuhan sampel, dan menentukan metode statistik.',

      'Pertanyaan “Apakah gaya hidup memengaruhi kesehatan?” memiliki banyak kemungkinan jawaban. Gaya hidup dapat berarti pola makan, olahraga, tidur, atau merokok. Kesehatan juga dapat berarti tekanan darah, berat badan, kesehatan mental, atau kondisi lainnya. Pilih bagian yang benar-benar ingin dipelajari.',
    ],

    [
      '7. Mengenal kerangka PICO',
      'PICO merupakan alat bantu untuk menyusun pertanyaan penelitian, terutama ketika ingin mengevaluasi suatu intervensi. P berarti Population, I berarti Intervention, C berarti Comparison, dan O berarti Outcome.',

      'Misalnya, peneliti ingin mengetahui apakah program edukasi gizi selama tiga bulan dapat meningkatkan konsumsi sayur pada perempuan lanjut usia dibandingkan dengan pelayanan biasa. Populasinya adalah perempuan lanjut usia, intervensinya edukasi gizi, pembandingnya pelayanan biasa, dan outcome-nya konsumsi sayur.',
    ],

    [
      '8. Mengenal kerangka PECO',
      'PECO memiliki struktur yang mirip dengan PICO. Perbedaannya terletak pada penggunaan Exposure atau paparan untuk mempelajari faktor yang terjadi secara alami. Kerangka ini cocok digunakan dalam banyak penelitian observasional.',

      'Dalam penelitian caregiving, peneliti dapat mengamati berapa lama seseorang merawat anggota keluarganya dan bagaimana kebiasaan makannya. Karena peneliti tidak menentukan berapa jam seseorang harus merawat keluarganya, PECO menjadi pilihan yang sesuai untuk menyusun pertanyaan tersebut.',
    ],

    [
      '9. P — Population: siapa yang ingin diteliti?',
      'Population adalah kelompok orang yang menjadi sasaran penelitian. Tentukan karakteristik yang relevan seperti usia, jenis kelamin, lokasi, kondisi kesehatan, atau status perawatan keluarga.',

      'Contohnya, “masyarakat Jepang” masih sangat luas. Populasi dapat dipersempit menjadi perempuan berusia 65 tahun ke atas yang tinggal di wilayah penelitian. Jika penelitian hanya melibatkan caregiver, jelaskan juga siapa yang memenuhi definisi caregiver.',
    ],

    [
      '10. E — Exposure: faktor apa yang dipelajari?',
      'Exposure adalah faktor utama yang ingin diketahui hubungannya dengan outcome. Dalam epidemiologi, exposure dapat berupa kebiasaan makan, aktivitas fisik, kondisi lingkungan, pekerjaan, atau tanggung jawab sosial.',

      'Pada penelitian caregiving, exposure dapat berupa rata-rata jumlah jam per hari yang digunakan untuk merawat anggota keluarga. Peneliti juga perlu menjelaskan aktivitas apa saja yang termasuk kegiatan merawat dan periode waktu yang ditanyakan.',
    ],

    [
      '11. C — Comparison: dibandingkan dengan apa?',
      'Comparison membantu menentukan dasar perbandingan dalam penelitian. Kelompok pembanding memungkinkan peneliti mengetahui apakah kondisi tertentu berbeda menurut tingkat paparan.',

      'Misalnya, peneliti membandingkan perempuan yang merawat keluarga selama tiga jam atau lebih per hari dengan mereka yang merawat kurang dari satu jam. Alternatif lainnya adalah mempertahankan waktu merawat sebagai variabel numerik dan memperkirakan perbedaan outcome untuk setiap tambahan satu jam per hari.',
    ],

    [
      '12. O — Outcome: hasil apa yang ingin diketahui?',
      'Outcome adalah kondisi atau hasil yang menjadi perhatian penelitian. Outcome perlu memiliki definisi yang jelas agar dapat diukur dan dianalisis.',

      'Kebiasaan makan merupakan konsep yang luas. Peneliti dapat memilih indikator seperti frekuensi konsumsi sayur per minggu, jumlah konsumsi buah dalam gram per hari, frekuensi sarapan, atau skor kualitas diet. Setiap indikator menjawab pertanyaan yang sedikit berbeda.',
    ],

    [
      '13. Tambahkan unsur waktu jika diperlukan',
      'Beberapa pertanyaan memerlukan informasi mengenai periode pengukuran atau lama pengamatan. Kerangka PICO dan PECO dapat diperluas dengan menambahkan T yang berarti Time.',

      'Pertanyaan “Apakah waktu merawat keluarga berhubungan dengan aktivitas fisik saat ini?” dapat dipelajari menggunakan survei potong lintang. Namun, pertanyaan “Apakah waktu merawat keluarga memprediksi penurunan aktivitas fisik selama tiga tahun berikutnya?” membutuhkan informasi pengukuran sepanjang waktu.',
    ],

    [
      '14. Periksa kualitas pertanyaan dengan FINER',
      'FINER membantu menilai apakah pertanyaan penelitian layak dikembangkan. F berarti Feasible atau dapat dilaksanakan, I berarti Interesting atau menarik, N berarti Novel atau memberikan kontribusi pengetahuan, E berarti Ethical atau etis, dan R berarti Relevant atau bermanfaat.',

      'Bayangkan kamu ingin mengikuti 50.000 responden selama 20 tahun, tetapi waktu penelitian tesis hanya dua tahun. Pertanyaan tersebut mungkin menarik dan penting, namun pelaksanaannya perlu disesuaikan. Salah satu pilihan adalah menggunakan dataset kohort yang sudah tersedia dan memiliki periode pengamatan yang sesuai.',
    ],

    [
      '15. Sesuaikan pertanyaan dengan dataset',
      'Jika penelitian menggunakan data sekunder, periksa kamus data dan kuesioner sebelum menetapkan pertanyaan akhir. Pastikan variabel yang diperlukan tersedia dan memiliki informasi yang cukup untuk menjawab pertanyaan.',

      'Misalnya, dataset hanya mencatat seberapa sering responden makan sayur tanpa informasi ukuran porsi. Data tersebut dapat digunakan untuk mempelajari frekuensi konsumsi sayur, tetapi belum cukup untuk menentukan jumlah konsumsi sayur dalam gram per hari tanpa informasi tambahan dan metode konversi yang dapat dipertanggungjawabkan.',
    ],

    [
      '16. Sesuaikan pertanyaan dengan desain studi',
      'Kata-kata yang digunakan dalam pertanyaan penelitian perlu mencerminkan kemampuan desain penelitian. Studi potong lintang umumnya digunakan untuk menggambarkan keadaan dan mempelajari hubungan antarvariabel pada satu periode.',

      'Jika waktu merawat dan kebiasaan makan diukur dalam survei yang sama, pertanyaan “Apakah waktu merawat berhubungan dengan kebiasaan makan?” lebih sesuai. Pertanyaan mengenai apakah waktu merawat menyebabkan perubahan kebiasaan makan membutuhkan bukti tambahan mengenai urutan waktu dan pengendalian faktor lain.',
    ],

    [
      '17. Tentukan pertanyaan utama dan tambahan',
      'Sebuah tesis dapat memiliki lebih dari satu pertanyaan penelitian. Pertanyaan utama atau primary research question menjadi fokus utama penelitian. Pertanyaan tambahan atau secondary research question membantu memperluas pemahaman terhadap topik yang sama.',

      'Sebagai contoh, hubungan caregiving time dengan konsumsi sayur dapat menjadi pertanyaan utama, sedangkan hubungannya dengan aktivitas fisik dapat menjadi pertanyaan tambahan. Keduanya juga dapat ditetapkan sebagai fokus utama jika memiliki dasar ilmiah, rencana analisis, dan pertimbangan pengujian berganda yang memadai.',
    ],

    [
      '18. Ubah pertanyaan menjadi tujuan penelitian',
      'Pertanyaan penelitian menunjukkan apa yang ingin diketahui. Tujuan penelitian menjelaskan tindakan ilmiah yang akan dilakukan untuk memperoleh jawabannya.',

      'Pertanyaan “Apakah waktu merawat keluarga berhubungan dengan konsumsi sayur?” dapat diubah menjadi tujuan “Menganalisis hubungan antara waktu merawat keluarga dan konsumsi sayur pada perempuan lanjut usia.” Perhatikan bahwa populasi dan variabelnya tetap sama.',
    ],

    [
      '19. Ubah pertanyaan menjadi hipotesis',
      'Hipotesis adalah dugaan ilmiah yang dapat diperiksa menggunakan data. Hipotesis biasanya dibangun berdasarkan teori, mekanisme yang masuk akal, dan penelitian sebelumnya.',

      'Jika pertanyaannya mengenai hubungan waktu merawat dengan konsumsi sayur, hipotesis penelitian dapat menyatakan bahwa waktu merawat yang lebih lama berhubungan dengan frekuensi konsumsi sayur yang lebih rendah. Dugaan ini tetap harus diuji secara objektif meskipun hasil akhirnya berbeda dari perkiraan.',
    ],

    [
      '20. Hindari pertanyaan yang menggiring hasil',
      'Pertanyaan ilmiah perlu memberikan kesempatan bagi data untuk menunjukkan berbagai kemungkinan jawaban. Peneliti sebaiknya menghindari pertanyaan yang sejak awal menganggap suatu hubungan sudah terbukti.',

      'Contohnya, “Mengapa merawat keluarga membuat perempuan menjadi tidak sehat?” sudah menganggap bahwa kegiatan merawat menyebabkan masalah kesehatan. Pertanyaan yang lebih netral adalah “Bagaimana hubungan antara waktu merawat keluarga dan kondisi kesehatan perempuan lanjut usia?”',
    ],

    [
      '21. Periksa konsistensi seluruh penelitian',
      'Sebelum menetapkan pertanyaan akhir, pastikan setiap komponennya dapat dihubungkan dengan variabel, metode pengukuran, desain, dan analisis statistik yang sesuai.',

      'Jika pertanyaan membahas frekuensi konsumsi sayur, metode harus menjelaskan cara mengukur frekuensi tersebut. Tabel hasil harus menampilkan ukuran yang relevan, sedangkan kesimpulan harus menjawab pertanyaan mengenai frekuensi konsumsi sayur. Konsistensi ini menjaga arah seluruh tesis.',
    ],
  ],

  example:
    `Contoh pengembangan pertanyaan penelitian tesis

    LANGKAH 1 — Tentukan topik

    Caregiving, dietary habits,
    and physical activity.


    LANGKAH 2 — Identifikasi masalah

    Perempuan yang merawat anggota keluarga
    mungkin menghadapi keterbatasan waktu
    untuk memasak, berbelanja, dan berolahraga.


    LANGKAH 3 — Susun PECO

    Population:
    Perempuan berusia 65 tahun ke atas.

    Exposure:
    Durasi merawat keluarga dalam jam per hari.

    Comparison:
    Perbedaan durasi merawat keluarga,
    misalnya setiap tambahan satu jam per hari.

    Outcome 1:
    Frekuensi konsumsi sayur per minggu.

    Outcome 2:
    Durasi aktivitas fisik rekreasional
    dalam menit per minggu.


    LANGKAH 4 — Susun pertanyaan penelitian

    Research Question 1:

    Is caregiving time associated with the
    frequency of vegetable consumption
    among older women?

    Apakah waktu merawat keluarga berhubungan
    dengan frekuensi konsumsi sayur pada
    perempuan lanjut usia?


    Research Question 2:

    Is caregiving time associated with
    leisure-time physical activity
    among older women?

    Apakah waktu merawat keluarga berhubungan
    dengan aktivitas fisik rekreasional pada
    perempuan lanjut usia?


    LANGKAH 5 — Susun tujuan penelitian

    To examine the associations of caregiving
    time with vegetable consumption frequency
    and leisure-time physical activity
    among older women.


    LANGKAH 6 — Susun hipotesis

    Hypothesis 1:

    Longer caregiving time is associated
    with a lower frequency of vegetable
    consumption.

    Hypothesis 2:

    Longer caregiving time is associated
    with lower levels of leisure-time
    physical activity.


    LANGKAH 7 — Periksa kelayakan

    Apakah dataset memiliki informasi usia?
    Apakah caregiving time dapat dihitung?
    Apakah frekuensi konsumsi sayur tersedia?
    Apakah aktivitas rekreasional dapat dibedakan?
    Apakah jumlah peserta mencukupi?
    Apakah penggunaan data telah disetujui?

    Jika seluruh kebutuhan utama terpenuhi,
    pertanyaan dapat dikembangkan menjadi
    rencana penelitian yang lebih terperinci.`,

  quiz: {
    question:
      'Seorang mahasiswa memiliki dataset survei potong lintang yang berisi usia, waktu merawat keluarga, dan frekuensi konsumsi sayur perempuan lanjut usia. Pertanyaan penelitian manakah yang paling sesuai dengan data tersebut?',

    options: [
      'Mengapa semua perempuan yang merawat keluarga memiliki pola makan buruk?',
      'Apakah waktu merawat keluarga menyebabkan penyakit jantung dalam sepuluh tahun berikutnya?',
      'Apakah waktu merawat keluarga berhubungan dengan frekuensi konsumsi sayur pada perempuan lanjut usia?',
      'Apakah program edukasi gizi dapat meningkatkan konsumsi sayur setelah enam bulan?',
    ],

    answer:
      'Apakah waktu merawat keluarga berhubungan dengan frekuensi konsumsi sayur pada perempuan lanjut usia?',

    explanation:
      'Pertanyaan tersebut memiliki populasi, paparan, dan outcome yang jelas serta tersedia dalam dataset. Desain potong lintang dapat digunakan untuk mempelajari hubungan tersebut. Pilihan lainnya memerlukan informasi, intervensi, atau pengamatan waktu yang tidak tersedia dalam data.',
  },

  glossary: [
    [
      'Research Topic',
      'Bidang atau topik umum yang ingin dipelajari.',
    ],
    [
      'Research Problem',
      'Masalah ilmiah yang memerlukan penjelasan atau penyelidikan.',
    ],
    [
      'Research Gap',
      'Bagian dari pengetahuan ilmiah yang masih belum terjawab dengan baik.',
    ],
    [
      'Research Question',
      'Pertanyaan spesifik yang ingin dijawab melalui penelitian.',
    ],
    [
      'Research Objective',
      'Tujuan yang ingin dicapai melalui kegiatan penelitian.',
    ],
    [
      'Hypothesis',
      'Dugaan ilmiah yang dapat diperiksa menggunakan data.',
    ],
    [
      'Population',
      'Kelompok individu yang menjadi sasaran penelitian.',
    ],
    [
      'Exposure',
      'Faktor yang ingin dipelajari hubungannya dengan outcome.',
    ],
    [
      'Intervention',
      'Tindakan atau program yang diberikan untuk mengevaluasi pengaruhnya.',
    ],
    [
      'Comparison',
      'Kelompok atau tingkat paparan yang digunakan sebagai pembanding.',
    ],
    [
      'Outcome',
      'Kondisi atau hasil yang menjadi perhatian penelitian.',
    ],
    [
      'Primary Outcome',
      'Hasil utama yang ditetapkan sebagai fokus penelitian.',
    ],
    [
      'Secondary Outcome',
      'Hasil tambahan yang memberikan informasi pendukung.',
    ],
    [
      'PICO',
      'Kerangka penyusunan pertanyaan berdasarkan Population, Intervention, Comparison, dan Outcome.',
    ],
    [
      'PECO',
      'Kerangka penyusunan pertanyaan berdasarkan Population, Exposure, Comparison, dan Outcome.',
    ],
    [
      'FINER',
      'Prinsip penilaian pertanyaan berdasarkan kelayakan, daya tarik, kebaruan, etika, dan relevansi.',
    ],
    [
      'Feasibility',
      'Kemungkinan penelitian dapat dilaksanakan dengan sumber daya yang tersedia.',
    ],
    [
      'Novelty',
      'Kontribusi penelitian terhadap perkembangan pengetahuan yang sudah ada.',
    ],
    [
      'Association',
      'Hubungan statistik antara dua variabel.',
    ],
    [
      'Causation',
      'Hubungan ketika perubahan suatu faktor menyebabkan perubahan pada hasil.',
    ],
  ],

  takeaways: [
    'Pertanyaan penelitian menjadi dasar seluruh proses penyusunan tesis.',
    'Topik yang luas perlu dipersempit menjadi pertanyaan yang terukur.',
    'Gunakan PICO untuk membantu menyusun pertanyaan intervensi.',
    'Gunakan PECO untuk membantu menyusun pertanyaan mengenai paparan observasional.',
    'Periksa kualitas pertanyaan menggunakan prinsip FINER.',
    'Pastikan setiap variabel dapat diukur menggunakan data yang tersedia.',
    'Tentukan outcome utama sebelum melakukan analisis.',
    'Sesuaikan bahasa pertanyaan dengan kemampuan desain penelitian.',
    'Jaga konsistensi pertanyaan, tujuan, hipotesis, metode, dan kesimpulan.',
    "Pertanyaan yang baik mendefinisikan populasi, exposure, pembanding, outcome, jangka waktu dan jenis estimand sebelum memilih analisis.",
  ],
})