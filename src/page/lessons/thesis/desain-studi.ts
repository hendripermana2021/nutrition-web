import { createStudyLesson } from '../createStudyLesson'

export default createStudyLesson({
  topic: 'Desain Studi',
  englishTitle: 'Study Design',

  introduction:
    'Apakah perempuan lanjut usia yang menghabiskan lebih banyak waktu untuk merawat keluarganya memiliki kebiasaan makan yang kurang sehat? Untuk menjawab pertanyaan ini, kita bisa melakukan survei hari ini, mengikuti peserta selama beberapa tahun, atau membandingkan riwayat mereka. Setiap pendekatan menghasilkan informasi yang berbeda. Cara peneliti merencanakan dan menjalankan penelitian inilah yang disebut desain studi.',

  objectives: [
    'Memahami pengertian dan fungsi desain studi.',
    'Membedakan penelitian observasional dan eksperimental.',
    'Memahami cara kerja potong lintang, kohort, kasus-kontrol, dan uji intervensi.',
    'Memilih desain berdasarkan tujuan, urutan waktu, dan ketersediaan data.',
    'Mengenali keterbatasan dan potensi bias setiap desain.',
    "Memilih desain repeated-measure longitudinal yang sesuai dengan estimand, temporality, kelayakan dan etika penelitian.",
  ],

  analogy:
    "Cross-sectional seperti satu foto kegiatan hari ini. Kohort seperti album beberapa foto dari orang yang sama. Foto berurutan membantu mengetahui perubahan, tetapi belum selalu menjelaskan penyebabnya.",

  map: [
    'Tentukan pertanyaan penelitian',
    'Kenali paparan dan hasil',
    'Tentukan urutan waktu',
    'Pilih desain studi',
    'Tentukan peserta dan pengukuran',
    'Antisipasi bias dan masalah etika',
    'Tentukan batas kesimpulan',
  ],

  sections: [
    [
      "Jembatan ke tesis S2 — bedakan sumber kohort dari desain analisis",
      "Studi 1 berasal dari Toon Health Study, suatu studi kohort, tetapi analisis tesis pada 514 perempuan usia ≥60 yang ikut 2015–2018 adalah cross-sectional. Sumber data kohort tidak otomatis membuat semua analisis longitudinal.",
      "Studi 2 survei web Januari–Februari 2025 (usia 21–69); data berasal dari kuesioner self-report dan item lifestyle kategorik. Analisis terpisah, bukan follow-up Studi 1.",
      "WHO Basic Epidemiology bab 3 membahas desain dan keterbatasan urutan waktu, bias seleksi, informasi serta confounding. FAO Dietary Assessment §3.6–3.9 menekankan kesalahan pengukuran serta perbandingan pengukuran diet yang konsisten.",
      "Kandidat S3 kohort prospektif atau analisis kohort yang telah memiliki pengukuran berulang sesuai waktu. Jangan mengasumsikan Toon Health Study memiliki seluruh variabel/kunjungan yang diinginkan. Cek izin, data dictionary, ethics, recruitment, kebutuhan sampel dan beban responden."
    ],
    [
      "Capstone 4 — rancang tiga kunjungan",
      "Bulan 0 (baseline): verifikasi usia/eligibilitas, definisi care, Care0, PA0, diet dan kandidat kovariat baseline. Bulan 6: Care6 dengan instrumen dan periode rujukan sama; PA6/diet6 jika tersedia untuk deskripsi dan rencana sekunder. Bulan 12: ukur PA12 primer dan diet bila direncanakan.",
      "Paparan ΔCare=Care6−Care0 telah diukur sebelum PA12; outcome model PA12 dengan adjustment PA0. Ini menunjukkan urutan pengukuran yang lebih baik, tetapi exposure selama interval dan health change dapat saling memengaruhi dan residual confounding tetap mungkin.",
      "Buat rencana rekrutmen/retensi dan status follow-up. Target populasi adalah peserta baseline yang memenuhi syarat, bukan hanya yang menyelesaikan kunjungan. Catat eligibility, non-response, perubahan status care, keluar studi dan alasan. Tinjau kebutuhan ukuran sampel berdasarkan effect size relevan, variasi serta attrition, bukan memakai n tesis otomatis.",
      "Latihan: apakah mengganti desain menjadi longitudinal cukup untuk mengklaim sebab-akibat? Tidak. Evaluasi urutan, kualitas pengukuran, confounding time-varying, attrition dan asumsi model; desain usulan perlu persetujuan supervisor dan etik."
    ],
    [
      '1. Apa itu desain studi?',
      'Desain studi adalah rencana penelitian yang menjelaskan siapa yang akan diteliti, informasi apa yang dikumpulkan, kapan pengukuran dilakukan, dan bagaimana kelompok dibandingkan.',

      'Bayangkan desain studi sebagai denah rumah. Sebelum membangun rumah, kita perlu mengetahui letak kamar, pintu, dan fondasinya. Dalam penelitian, kita juga perlu memiliki rancangan yang jelas sebelum mengumpulkan dan menganalisis data.',
    ],

    [
      '2. Dua kelompok utama penelitian epidemiologi',
      'Penelitian epidemiologi secara umum terbagi menjadi observasional dan eksperimental. Dalam penelitian observasional, peneliti mengamati kondisi yang terjadi secara alami. Dalam penelitian eksperimental, peneliti memberikan atau mengalokasikan suatu intervensi kemudian mengamati hasilnya.',

      'Mengamati kebiasaan makan perempuan yang merawat keluarganya merupakan penelitian observasional. Memberikan program edukasi gizi kepada sebagian peserta kemudian membandingkan perubahan kebiasaan makan mereka dengan kelompok pembanding merupakan penelitian eksperimental.',
    ],

    [
      '3. Deskriptif atau analitik?',
      'Penelitian deskriptif bertujuan menggambarkan suatu keadaan. Penelitian analitik bertujuan mempelajari hubungan antara dua atau lebih variabel.',

      'Pertanyaan “Berapa persen perempuan lanjut usia yang jarang makan sayur?” bersifat deskriptif. Pertanyaan “Apakah perempuan yang merawat keluarga lebih lama cenderung lebih jarang makan sayur?” bersifat analitik. Satu studi potong lintang dapat digunakan untuk menjawab kedua jenis pertanyaan tersebut.',
    ],

    [
      '4. Studi potong lintang (Cross-sectional Study)',
      'Studi potong lintang seperti mengambil sebuah foto. Peneliti mengukur paparan dan hasil dalam satu periode pengamatan untuk melihat keadaan peserta pada saat tersebut.',

      'Misalnya, 500 perempuan lanjut usia mengisi kuesioner mengenai waktu merawat keluarga, konsumsi makanan, dan aktivitas fisik dalam satu survei. Peneliti kemudian membandingkan kebiasaan makan berdasarkan durasi merawat keluarga. Desain ini relatif praktis dan cocok untuk mengukur prevalensi, tetapi sering kali sulit menentukan mana yang terjadi lebih dahulu.',
    ],

    [
      '5. Studi kohort (Cohort Study)',
      'Studi kohort seperti merekam sebuah video. Peneliti mengelompokkan atau membandingkan peserta berdasarkan paparan, kemudian mengamati kejadian yang muncul setelahnya.',

      'Misalnya, 1.000 perempuan lanjut usia yang pada awal penelitian memiliki aktivitas fisik yang cukup diikuti selama tiga tahun. Peneliti membandingkan berapa banyak peserta yang kemudian mengalami aktivitas fisik rendah berdasarkan waktu merawat keluarga. Desain ini membantu mempelajari kejadian baru dan urutan waktu, tetapi dapat membutuhkan biaya besar serta menghadapi masalah peserta yang berhenti mengikuti penelitian.',
    ],

    [
      '6. Kohort prospektif dan retrospektif',
      'Kohort prospektif dimulai dengan pengukuran peserta saat ini, kemudian mengikuti mereka ke masa depan. Kohort retrospektif menggunakan catatan masa lalu untuk menelusuri paparan dan kejadian yang sudah berlangsung.',

      'Contohnya, pada tahun 2026 peneliti mulai mengikuti peserta hingga tahun 2029. Ini merupakan kohort prospektif. Jika pada tahun 2026 peneliti menggunakan data waktu merawat keluarga tahun 2020 dan data kesehatan tahun 2025, penelitian tersebut dapat menjadi kohort retrospektif. Keduanya tetap memperhatikan urutan paparan sebelum hasil.',
    ],

    [
      '7. Studi kasus-kontrol (Case-control Study)',
      'Studi kasus-kontrol seperti pekerjaan seorang detektif. Peneliti memulai dari orang yang mengalami kondisi tertentu (kasus) dan orang dari populasi sumber yang sama yang tidak mengalami kondisi tersebut (kontrol), kemudian menelusuri riwayat paparannya.',

      'Misalnya, peneliti memilih 100 perempuan yang mengalami malnutrisi dan 100 perempuan tanpa malnutrisi. Selanjutnya, peneliti membandingkan riwayat waktu merawat keluarga sebelum kondisi tersebut terjadi. Desain ini efisien untuk mempelajari kondisi yang jarang ditemukan, tetapi dapat dipengaruhi kesalahan mengingat dan pemilihan kelompok kontrol.',
    ],

    [
      '8. Uji acak terkontrol (Randomized Controlled Trial)',
      'Dalam Randomized Controlled Trial (RCT), peserta dibagi secara acak ke dalam kelompok intervensi dan kelompok kontrol. Pembagian acak membantu menyeimbangkan karakteristik kedua kelompok secara rata-rata sehingga pengaruh intervensi lebih mudah dievaluasi.',

      'Misalnya, 200 perempuan yang merawat keluarga dibagi secara acak menjadi dua kelompok. Kelompok pertama menerima program penyediaan makanan sehat, sedangkan kelompok kedua menjalani rutinitas biasa. Setelah tiga bulan, peneliti membandingkan perubahan kualitas makanan kedua kelompok. Peneliti tetap harus memperhatikan kepatuhan peserta dan data yang hilang.',
    ],

    [
      '9. Studi ekologi (Ecological Study)',
      'Dalam studi ekologi, unit yang dibandingkan adalah kelompok, seperti kota, wilayah, atau negara. Peneliti menggunakan informasi yang telah diringkas pada tingkat kelompok.',

      'Misalnya, peneliti membandingkan rata-rata waktu merawat keluarga dan rata-rata konsumsi sayur di 20 kota di Jepang. Jika kota dengan waktu merawat lebih tinggi memiliki konsumsi sayur lebih rendah, kita belum dapat menyimpulkan bahwa individu yang lebih lama merawat keluarga pasti lebih sedikit makan sayur. Kesalahan kesimpulan ini disebut ecological fallacy.',
    ],

    [
      '10. Mengapa urutan waktu sangat penting?',
      'Agar suatu faktor dapat menjadi penyebab sebuah kondisi, faktor tersebut harus terjadi lebih dahulu. Dalam epidemiologi, prinsip ini disebut temporality.',

      'Misalnya, ditemukan hubungan antara waktu merawat keluarga yang panjang dan aktivitas fisik yang rendah. Apakah merawat keluarga membuat seseorang kehilangan waktu untuk berolahraga? Atau seseorang yang sebelumnya jarang beraktivitas di luar rumah mempunyai lebih banyak waktu untuk merawat keluarga? Pengukuran dalam satu periode sering kali belum mampu membedakan kedua kemungkinan tersebut.',
    ],

    [
      '11. Setiap desain memiliki risiko bias',
      'Bias adalah kesalahan sistematis yang dapat membuat hasil penelitian menyimpang dari keadaan sebenarnya. Risiko bias dapat muncul ketika memilih peserta, mengukur variabel, maupun selama proses tindak lanjut.',

      'Bayangkan kuesioner penelitian hanya dibagikan pada acara olahraga lansia. Perempuan yang sibuk merawat keluarga mungkin tidak sempat hadir. Akibatnya, peserta penelitian dapat terlihat lebih aktif daripada populasi yang sebenarnya. Kondisi ini merupakan contoh bias seleksi.',
    ],

    [
      '12. Bagaimana dengan penelitian menggunakan data yang sudah tersedia?',
      'Data sekunder adalah data yang sebelumnya telah dikumpulkan oleh peneliti atau lembaga lain. Penggunaannya dapat menghemat waktu dan biaya karena peneliti tidak perlu mengumpulkan seluruh informasi dari awal.',

      'Jika dataset hanya memiliki satu periode survei, analisisnya dapat menggunakan desain potong lintang. Jika dataset memiliki pengukuran peserta yang sama pada beberapa tahun, analisis kohort mungkin dapat dilakukan. Desain ditentukan oleh cara peserta dipilih, struktur waktu, dan pertanyaan penelitian, bukan sekadar asal datanya.',
    ],

    [
      '13. Sesuaikan desain dengan metode pengukuran gizi',
      'Dalam penelitian gizi, pilihan desain perlu didukung metode pengukuran makanan yang sesuai. FFQ dapat digunakan untuk mempelajari frekuensi konsumsi selama periode tertentu, sedangkan recall 24 jam memberikan informasi mengenai makanan yang dikonsumsi pada hari sebelumnya.',

      'Seseorang mungkin biasanya makan sayur setiap hari, tetapi kemarin kebetulan tidak makan sayur. Jika penelitian ingin mengetahui kebiasaan makan jangka panjang, satu kali recall 24 jam belum cukup untuk menggambarkan pola makan individu. Peneliti perlu mempertimbangkan pengukuran berulang atau instrumen lain yang sesuai.',
    ],

    [
      '14. Bagaimana jika ingin mengetahui pengalaman peserta?',
      'Penelitian kualitatif digunakan untuk memahami pengalaman, alasan, hambatan, dan sudut pandang seseorang. Informasi biasanya dikumpulkan melalui wawancara mendalam, diskusi kelompok, atau observasi.',

      'Survei dapat menunjukkan bahwa perempuan yang merawat keluarga lebih jarang sarapan. Melalui wawancara, peneliti dapat menggali alasannya, misalnya harus menyiapkan kebutuhan anggota keluarga sejak pagi, merasa kelelahan, atau tidak memiliki waktu untuk memasak. Kedua pendekatan dapat digabungkan dalam penelitian mixed methods.',
    ],

    [
      '15. Pertimbangkan etika dan kelayakan penelitian',
      'Desain penelitian juga harus mempertimbangkan keselamatan peserta, persetujuan setelah memperoleh penjelasan, kerahasiaan informasi, waktu, biaya, dan kemampuan peneliti menjalankan penelitian.',

      'Tidak etis meminta sebagian peserta merawat keluarga selama delapan jam setiap hari hanya untuk melihat apakah kesehatan mereka memburuk. Peneliti dapat mengamati durasi perawatan yang terjadi secara alami atau menguji program yang membantu mengurangi beban perawatan. Prosedur penelitian perlu mengikuti ketentuan etik yang berlaku.',
    ],
  ],

  example:
    `Seorang peneliti ingin mempelajari hubungan antara waktu merawat keluarga dan kebiasaan makan perempuan lanjut usia.

    Potong lintang:
    Mengukur waktu merawat dan kebiasaan makan melalui satu periode survei.

    Kohort:
    Mengukur waktu merawat pada awal penelitian, kemudian mengamati perubahan kebiasaan makan selama tiga tahun.

    Kasus-kontrol:
    Memilih perempuan dengan dan tanpa malnutrisi, kemudian membandingkan riwayat waktu merawat mereka.

    Eksperimental:
    Memberikan program bantuan penyediaan makanan secara acak dan membandingkan perubahan kualitas makanan.

    Kualitatif:
    Mewawancarai peserta untuk memahami bagaimana tanggung jawab merawat keluarga memengaruhi waktu memasak dan makan.

    Setiap desain memberikan sudut pandang berbeda dan menjawab pertanyaan penelitian yang berbeda pula.`,

  quiz: {
    question:
      'Seorang peneliti memiliki data tahun 2025 dari 2.000 perempuan lanjut usia. Informasi waktu merawat keluarga, kebiasaan makan, dan aktivitas fisik dikumpulkan melalui satu periode survei tanpa tindak lanjut. Desain apa yang paling sesuai?',

    options: [
      'Studi kohort prospektif.',
      'Studi kasus-kontrol.',
      'Studi potong lintang.',
      'Randomized Controlled Trial.',
    ],

    answer: 'Studi potong lintang.',

    explanation:
      'Paparan dan hasil diukur dalam satu periode survei tanpa tindak lanjut. Peneliti dapat mempelajari hubungan antara waktu merawat keluarga dan kebiasaan makan, tetapi belum dapat memastikan urutan waktu atau menyimpulkan hubungan sebab-akibat hanya dari desain tersebut.',
  },

  glossary: [
    [
      'Study Design',
      'Rancangan yang menjelaskan bagaimana penelitian dilakukan untuk menjawab pertanyaan penelitian.',
    ],
    [
      'Observational Study',
      'Penelitian yang mengamati kondisi peserta tanpa mengalokasikan intervensi.',
    ],
    [
      'Experimental Study',
      'Penelitian yang memberikan atau mengalokasikan intervensi untuk mengevaluasi pengaruhnya.',
    ],
    [
      'Exposure',
      'Faktor yang ingin dipelajari hubungannya dengan suatu hasil.',
    ],
    [
      'Outcome',
      'Kondisi atau kejadian yang menjadi perhatian penelitian.',
    ],
    [
      'Cross-sectional Study',
      'Penelitian yang mengukur variabel dalam satu periode pengamatan.',
    ],
    [
      'Cohort Study',
      'Penelitian yang mengikuti kelompok peserta untuk mengamati kejadian berdasarkan paparan.',
    ],
    [
      'Case-control Study',
      'Penelitian yang memilih peserta berdasarkan status outcome kemudian membandingkan riwayat paparannya.',
    ],
    [
      'Randomization',
      'Proses pembagian peserta ke dalam kelompok penelitian secara acak.',
    ],
    [
      'Follow-up',
      'Proses mengamati kembali peserta setelah pengukuran awal.',
    ],
    [
      'Baseline',
      'Pengukuran awal yang menjadi titik acuan penelitian.',
    ],
    [
      'Temporality',
      'Prinsip bahwa penyebab harus terjadi sebelum akibat.',
    ],
    [
      'Reverse Causation',
      'Keadaan ketika arah hubungan sebab-akibat sebenarnya berlawanan dengan dugaan awal.',
    ],
    [
      'Prevalence',
      'Proporsi individu yang memiliki suatu kondisi pada waktu atau periode tertentu.',
    ],
    [
      'Incidence',
      'Kemunculan kasus baru dalam populasi berisiko selama periode tertentu.',
    ],
    [
      'Secondary Data',
      'Data yang telah dikumpulkan sebelumnya dan digunakan kembali untuk menjawab pertanyaan penelitian.',
    ],
  ],

  takeaways: [
    'Desain penelitian dipilih berdasarkan pertanyaan yang ingin dijawab.',
    'Potong lintang seperti foto yang menggambarkan keadaan pada satu periode.',
    'Kohort seperti video yang memperlihatkan perkembangan kejadian sepanjang waktu.',
    'Kasus-kontrol seperti detektif yang menelusuri riwayat paparan.',
    'Eksperimen mengevaluasi pengaruh intervensi yang diberikan peneliti.',
    'Hubungan statistik belum tentu menunjukkan hubungan sebab-akibat.',
    'Kualitas pengukuran sama pentingnya dengan pemilihan desain.',
    'Desain yang baik harus sesuai secara ilmiah, dapat dilaksanakan, dan memenuhi prinsip etika.',
    "Desain mengikuti estimand dan waktu pengukuran; verifikasi ketersediaan data serta kelayakan sebelum menjanjikan follow-up.",
  ],
})