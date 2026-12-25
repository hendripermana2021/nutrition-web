import { createStudyLesson } from '../createStudyLesson'

export default createStudyLesson({
  topic: 'Tinjauan Pustaka',
  englishTitle: 'Literature Review',

  introduction:
    'Bayangkan kamu ingin mengetahui apakah perempuan yang menghabiskan banyak waktu untuk merawat keluarganya memiliki kebiasaan makan yang kurang sehat. Sebelum melakukan penelitian sendiri, kamu tentu ingin mengetahui apakah orang lain pernah meneliti hal tersebut, apa yang mereka temukan, dan apa yang masih belum diketahui. Proses mencari, memahami, membandingkan, dan menyatukan pengetahuan dari penelitian sebelumnya disebut tinjauan pustaka.',

  objectives: [
    'Memahami fungsi tinjauan pustaka dalam penyusunan tesis.',
    'Menentukan kata kunci dan strategi pencarian literatur.',
    'Memilih artikel yang relevan dan dapat dipercaya.',
    'Membaca serta mengevaluasi penelitian secara kritis.',
    'Membandingkan dan menyatukan temuan dari berbagai penelitian.',
    'Mengidentifikasi research gap dan membangun kerangka penelitian.',
    'Menulis tinjauan pustaka menggunakan bahasa akademik.',
    "Menyusun sintesis literatur yang menghubungkan keterbatasan tesis dengan pertanyaan longitudinal yang masih perlu divalidasi.",
  ],

  analogy:
    "Menyusun tinjauan pustaka seperti membuat fondasi rumah. Batu yang banyak belum tentu membuat rumah kuat; pilih bukti yang relevan, periksa kualitasnya dan jelaskan bagaimana bukti itu saling menopang.",

  map: [
    'Tentukan fokus penelitian',
    'Identifikasi konsep dan kata kunci',
    'Cari artikel ilmiah',
    'Seleksi artikel yang relevan',
    'Baca dan evaluasi kualitas penelitian',
    'Susun matriks literatur',
    'Bandingkan dan sintesis temuan',
    'Identifikasi research gap',
    'Hubungkan dengan penelitian sendiri',
  ],

  formula: `Struktur sederhana Literature Review

1. Apa yang sudah diketahui?
   What is already known?

2. Apa yang ditemukan penelitian sebelumnya?
   What have previous studies found?

3. Apakah hasil penelitian konsisten?
   Are the findings consistent?

4. Apa keterbatasan penelitian sebelumnya?
   What are the limitations?

5. Apa yang masih belum diketahui?
   What remains unknown?

6. Mengapa penelitian ini diperlukan?
   Why is the present study needed?


Contoh strategi pencarian:

("caregiving" OR "informal care"
OR "family caregivers")

AND

("dietary habits" OR "dietary intake"
OR "food consumption")

AND

("older women" OR "older adults"
OR "elderly")`,

  sections: [
    [
      "Jembatan ke tesis S2 — membangun dasar S3 dari bukti",
      "Tesis membahas durasi caregiving, diet dan lifestyle; tidak semua studi caregiver mengukur waktu care. Kelompokkan bukti berdasarkan (1) definisi caregiver dan waktu, (2) instrumen diet/aktivitas, (3) desain, perubahan dalam individu dan bias.",
      "Hiyoshi et al. 2023 (PMID 36930838), yang tercantum pada referensi tesis, memakai pengukuran longitudinal perilaku kesehatan dan konteks pemberian care di Eropa. Lim et al. 2020 (PMID 32215356) memakai analisis baseline pada perempuan caregiver–anak di Detroit, paparan chronic stress dan kebiasaan makan. Keduanya adalah referensi pembanding, bukan bukti langsung durasi care dan aktivitas kuantitatif pada lansia Jepang.",
      "WHO Basic Epidemiology bab 3–4 membantu menilai desain, confounding, variasi statistik; FAO Dietary Assessment §3.6–3.9 membantu membedakan error pengukuran, validitas, reproduksibilitas dan prosedur kualitas. Catat sumber instrumen dan definisi outcome, bukan hanya kesimpulan artikel.",
      "Keterbatasan potong lintang tesis mendukung kandidat gap temporal. Adanya studi longitudinal di literatur berarti jangan mengklaim belum ada studi seperti ini; uji pertanyaan khusus dengan penelusuran terkini dan full text."
    ],
    [
      "Capstone 2 — dari matriks bukti ke alasan penelitian",
      "Mulai dengan pertanyaan PECO dari modul 1. Cari konsep (caregiver OR informal care OR caregiving) AND (physical activity OR dietary habits OR food intake), lalu buat fokus Jepang dan lansia. Padukan MeSH dengan kata bebas di PubMed, cek kueri dan catat jumlah hasil aktual. Rujuk paket Academic Writing untuk latihan penelusuran.",
      "Matriks: penulis/tahun, negara/populasi, desain, paparan/satuan, outcome/instrumen, estimasi/CI, risiko bias, relevansi. Isi artikel Hiyoshi dan Lim dari abstrak terverifikasi, baca full text sebelum menyimpulkan detail.",
      "Draft sintesis: “Cross-sectional findings cannot establish whether changes in caregiving time precede changes in lifestyle behaviors. Longitudinal studies in different caregiver populations provide useful context, but the specific measures and population relevant to older Japanese women require further assessment.” Tambahkan sitasi artikel yang sudah dinilai.",
      "Latihan: rumuskan satu keterbatasan tesis dan satu gap kandidat. Jawaban: temporality terbatas; kandidat menilai perubahan durasi care sampai bulan 6 dan aktivitas bulan 12. Status novelty dan feasibilitas masih perlu diperiksa."
    ],
    [
      '1. Apa itu tinjauan pustaka?',
      'Tinjauan pustaka adalah proses mengumpulkan, memahami, mengevaluasi, dan menyatukan informasi ilmiah yang berkaitan dengan topik penelitian. Bagian ini membantu peneliti memahami perkembangan pengetahuan dalam bidang yang sedang dipelajari.',

      'Misalnya, sebelum meneliti hubungan caregiving time dengan kebiasaan makan, peneliti perlu memahami pengertian caregiving, karakteristik caregiver, faktor yang memengaruhi kebiasaan makan, serta hasil penelitian yang pernah dilakukan pada populasi serupa.',
    ],

    [
      '2. Mengapa harus membaca penelitian sebelumnya?',
      'Penelitian ilmiah berkembang melalui pengetahuan yang telah ditemukan oleh peneliti lain. Membaca penelitian sebelumnya membantu kita memahami masalah, memilih metode yang sesuai, dan mengetahui bagian yang masih membutuhkan bukti tambahan.',

      'Bayangkan kamu ingin menemukan jalan menuju sebuah desa. Jika orang lain sudah membuat sebagian peta perjalanan, kamu dapat mempelajari peta tersebut terlebih dahulu. Setelah itu, kamu bisa menentukan bagian perjalanan mana yang masih perlu dijelajahi.',
    ],

    [
      '3. Apa fungsi tinjauan pustaka dalam tesis?',
      'Tinjauan pustaka membantu membangun alasan ilmiah mengapa penelitian perlu dilakukan. Bagian ini juga mendukung pemilihan variabel, penyusunan hipotesis, kerangka konseptual, dan metode penelitian.',

      'Jika beberapa penelitian menunjukkan bahwa keterbatasan waktu berkaitan dengan perilaku makan, informasi tersebut dapat membantu menjelaskan mengapa waktu merawat keluarga layak dipelajari sebagai salah satu faktor yang mungkin berhubungan dengan kebiasaan makan.',
    ],

    [
      '4. Mengenal sumber literatur ilmiah',
      'Sumber primer adalah laporan penelitian yang menyajikan data atau analisis asli. Sumber sekunder seperti review article dan systematic review mengumpulkan serta membahas hasil dari berbagai penelitian sebelumnya.',

      'Artikel penelitian yang mengumpulkan data dari 1.000 caregiver merupakan contoh sumber primer. Artikel yang membandingkan hasil dari 30 penelitian mengenai kesehatan caregiver merupakan contoh sumber sekunder. Buku ilmiah dan pedoman organisasi kesehatan juga dapat membantu memahami konsep serta metode.',
    ],

    [
      '5. Mengenal jenis literature review',
      'Narrative review membahas dan menyatukan literatur secara naratif berdasarkan tema tertentu. Systematic review menggunakan metode pencarian, seleksi, dan penilaian yang sistematis. Scoping review membantu memetakan cakupan dan karakteristik penelitian yang tersedia.',

      'Dalam penyusunan tesis epidemiologi, mahasiswa dapat menggunakan tinjauan pustaka naratif yang terstruktur untuk membangun dasar penelitian. Jika tujuan utama penelitian adalah mengumpulkan seluruh bukti yang memenuhi pertanyaan tertentu secara sistematis, diperlukan metode systematic review yang lebih khusus.',
    ],

    [
      '6. Tentukan fokus sebelum mencari jurnal',
      'Pencarian literatur menjadi lebih mudah ketika topik besar dibagi menjadi beberapa konsep utama. Setiap konsep kemudian dikembangkan menjadi kata kunci yang dapat digunakan dalam database ilmiah.',

      'Untuk penelitian caregiving time, dietary habits, and physical activity among older women, terdapat empat konsep utama yang dapat ditelusuri, yaitu caregiving, kebiasaan makan, aktivitas fisik, dan perempuan lanjut usia.',
    ],

    [
      '7. Gunakan sinonim dan istilah yang berbeda',
      'Peneliti dari berbagai negara dapat menggunakan istilah berbeda untuk menjelaskan konsep yang sama. Menggunakan beberapa sinonim membantu menemukan artikel yang mungkin terlewat jika hanya menggunakan satu kata kunci.',

      'Contohnya, caregiving dapat berkaitan dengan istilah informal care, family caregiving, dan unpaid care. Kebiasaan makan dapat ditelusuri menggunakan dietary habits, dietary patterns, food consumption, dan dietary intake. Periksa kembali makna setiap istilah karena cakupannya dapat berbeda.',
    ],

    [
      '8. Mengenal AND, OR, dan NOT',
      'Boolean operators membantu mengatur hubungan antar kata kunci. AND digunakan untuk menemukan artikel yang memuat beberapa konsep sekaligus. OR digunakan untuk menggabungkan istilah alternatif. NOT digunakan untuk mengecualikan istilah tertentu.',

      'Pencarian “caregiving AND nutrition” membantu menemukan artikel yang membahas kedua konsep. Pencarian “caregiving OR informal care” memperluas kemungkinan hasil. Gunakan NOT dengan hati-hati karena artikel yang sebenarnya relevan juga dapat ikut terhapus dari pencarian.',
    ],

    [
      '9. Di mana mencari artikel ilmiah?',
      'Artikel ilmiah dapat dicari melalui database dan mesin pencari akademik seperti PubMed, Google Scholar, Scopus, dan Web of Science. Untuk penelitian kesehatan dan epidemiologi, PubMed merupakan salah satu tempat yang baik untuk memulai.',

      'Catat database yang digunakan, kata kunci, tanggal pencarian, dan batasan pencarian. Kamu juga dapat memeriksa daftar pustaka artikel yang relevan untuk menemukan penelitian lain yang belum muncul dalam hasil pencarian awal.',
    ],

    [
      '10. Seleksi artikel yang relevan',
      'Tidak semua artikel yang ditemukan harus dimasukkan ke dalam tinjauan pustaka. Peneliti perlu menentukan kriteria pemilihan berdasarkan pertanyaan penelitian, populasi, paparan, outcome, desain, dan kebutuhan ilmiah.',

      'Misalnya, artikel mengenai kesehatan mental caregiver dapat membantu menjelaskan latar belakang caregiving. Namun, artikel yang mengukur hubungan waktu merawat dengan konsumsi makanan lebih langsung menjawab pertanyaan mengenai kebiasaan makan.',
    ],

    [
      '11. Cara membaca jurnal dengan lebih efisien',
      'Kamu tidak harus membaca seluruh artikel secara berurutan sejak halaman pertama. Mulailah dari judul dan abstrak untuk mengetahui relevansinya. Selanjutnya, perhatikan tabel hasil, metode pengukuran, desain penelitian, dan pembahasan.',

      'Jika artikel terlihat sangat relevan, baca keseluruhan isinya dengan lebih teliti. Pastikan kamu memahami siapa yang diteliti, bagaimana data diperoleh, dan apakah kesimpulan penulis sesuai dengan hasil yang ditampilkan.',
    ],

    [
      '12. Belajar membaca secara kritis',
      'Critical appraisal adalah proses menilai apakah sebuah penelitian dilakukan dengan metode yang sesuai dan seberapa jauh hasilnya dapat dipercaya. Perhatikan cara memilih peserta, mengukur variabel, menangani perancu, dan melakukan analisis statistik.',

      'Bayangkan dua penelitian memiliki jumlah peserta yang sama. Penelitian pertama menggunakan instrumen konsumsi makanan yang telah divalidasi pada populasi serupa. Penelitian kedua hanya menanyakan apakah peserta merasa makanannya sehat. Kedua penelitian tersebut memiliki kualitas dan makna pengukuran yang berbeda.',
    ],

    [
      '13. Perhatikan perbedaan metode pengukuran gizi',
      'Dalam epidemiologi gizi, metode pengukuran makanan sangat memengaruhi interpretasi hasil penelitian. FFQ, recall 24 jam, dan food record mengumpulkan informasi dengan pendekatan berbeda.',

      'Sebuah penelitian mungkin mengukur frekuensi makan sayur selama satu bulan menggunakan FFQ. Penelitian lain mengukur jumlah sayur yang dimakan kemarin melalui recall 24 jam. Meskipun keduanya membahas konsumsi sayur, informasi yang dihasilkan tidak sepenuhnya sama. Satu kali recall juga belum cukup untuk menggambarkan kebiasaan makan jangka panjang seseorang.',
    ],

    [
      '14. Buat Literature Matrix',
      'Literature matrix adalah tabel untuk mencatat informasi penting dari setiap artikel. Tabel ini membantu peneliti membandingkan berbagai penelitian tanpa harus membuka seluruh artikel berulang kali.',

      'Informasi yang dapat dicatat meliputi nama penulis, tahun publikasi, negara, desain penelitian, jumlah peserta, karakteristik populasi, exposure, outcome, instrumen, metode statistik, ukuran hubungan, interval kepercayaan, dan keterbatasan penelitian.',
    ],

    [
      '15. Kelompokkan artikel berdasarkan tema',
      'Setelah mengumpulkan beberapa artikel, kelompokkan penelitian berdasarkan tema yang berkaitan dengan pertanyaan tesis. Pengelompokan ini membantu membangun alur tulisan yang mudah diikuti.',

      'Contohnya, kelompok pertama membahas karakteristik caregiver. Kelompok kedua membahas caregiving dan kebiasaan makan. Kelompok ketiga membahas caregiving dan aktivitas fisik. Kelompok berikutnya dapat membahas keterbatasan waktu, kelelahan, serta dukungan keluarga.',
    ],

    [
      '16. Bedakan summary dan synthesis',
      'Summary adalah ringkasan isi sebuah penelitian. Synthesis adalah proses menghubungkan hasil dari beberapa penelitian untuk menemukan pola, persamaan, perbedaan, dan penjelasan yang lebih luas.',

      'Bayangkan tiga teman menceritakan pengalaman mereka belajar bahasa Jepang. Merangkum berarti menceritakan kembali pengalaman masing-masing teman. Melakukan sintesis berarti menemukan bahwa mereka sama-sama kesulitan menghafal kanji, tetapi memiliki pengalaman berbeda dalam latihan percakapan.',
    ],

    [
      '17. Bagaimana jika hasil penelitian bertentangan?',
      'Dua penelitian dapat menghasilkan temuan berbeda meskipun topiknya sama. Perbedaan tersebut dapat berasal dari karakteristik peserta, ukuran sampel, instrumen, definisi variabel, metode analisis, atau tingkat ketidakpastian statistik.',

      'Misalnya, sebuah penelitian menemukan hubungan caregiving dengan aktivitas fisik yang lebih rendah, sedangkan penelitian lain menemukan aktivitas fisik yang lebih tinggi. Periksa apakah penelitian pertama hanya mengukur olahraga rekreasional, sementara penelitian kedua juga menghitung aktivitas rumah tangga dan kegiatan merawat keluarga.',
    ],

    [
      '18. Jangan hanya menghitung jumlah penelitian yang signifikan',
      'Menilai bukti ilmiah membutuhkan perhatian terhadap arah hubungan, besar estimasi, interval kepercayaan, risiko bias, dan kesesuaian metode penelitian.',

      'Jika tiga penelitian menemukan hasil signifikan dan dua penelitian tidak signifikan, kita belum dapat langsung menentukan bahwa hubungan tersebut benar. Dua penelitian dengan hasil berbeda mungkin memiliki estimasi yang hampir sama, tetapi tingkat presisinya berbeda karena jumlah peserta atau variasi data.',
    ],

    [
      '19. Temukan research gap',
      'Research gap adalah bagian dari pengetahuan ilmiah yang masih belum dipahami secara memadai. Kesenjangan dapat berkaitan dengan populasi, lokasi, metode pengukuran, desain penelitian, atau hasil yang belum konsisten.',

      'Sebagai contoh, jika penelitian sebelumnya lebih banyak membahas caregiver usia produktif, sedangkan perempuan lanjut usia belum banyak dipelajari, hal tersebut dapat menjadi population gap. Kesimpulan mengenai adanya gap perlu didukung oleh pencarian literatur yang cukup luas.',
    ],

    [
      '20. Hubungkan literatur dengan kerangka penelitian',
      'Tinjauan pustaka membantu menjelaskan mengapa suatu variabel dimasukkan ke dalam kerangka penelitian dan bagaimana hubungan antarvariabel diperkirakan terjadi.',

      'Jika literatur mendukung dugaan bahwa tanggung jawab perawatan mengurangi waktu menyiapkan makanan, maka waktu memasak dapat dipertimbangkan sebagai mediator. Jika kondisi ekonomi sebelumnya memengaruhi kemampuan memperoleh bantuan perawatan dan membeli makanan, kondisi ekonomi dapat dipertimbangkan sebagai kandidat perancu.',
    ],

    [
      '21. Susun paragraf berdasarkan gagasan utama',
      'Paragraf tinjauan pustaka yang baik memiliki satu gagasan utama, bukti pendukung dari penelitian terdahulu, perbandingan atau evaluasi bukti, serta hubungan dengan pertanyaan penelitian.',

      'Misalnya, awali paragraf dengan pembahasan keterbatasan waktu pada caregiver. Kemudian sajikan beberapa hasil penelitian mengenai waktu memasak dan kebiasaan makan. Jelaskan kemungkinan penyebab perbedaan hasil, lalu hubungkan dengan alasan penelitianmu dilakukan.',
    ],

    [
      '22. Gunakan sitasi dan parafrasa dengan benar',
      'Ketika menggunakan gagasan atau hasil penelitian orang lain, cantumkan sumbernya meskipun kalimat tersebut sudah ditulis ulang. Parafrasa yang baik mempertahankan makna ilmiah sambil menggunakan susunan bahasa sendiri.',

      'Jika artikel A mengutip hasil penelitian B, usahakan membaca artikel B secara langsung sebelum menggunakan temuan tersebut. Periksa apakah angka, populasi, desain, dan kesimpulan yang kamu tuliskan benar-benar sesuai dengan sumber aslinya.',
    ],

    [
      '23. Akhiri dengan alasan penelitian dilakukan',
      'Bagian akhir tinjauan pustaka perlu membantu pembaca memahami hubungan antara pengetahuan yang tersedia, keterbatasan bukti, dan pertanyaan penelitian yang akan dijawab.',

      'Susun penutup dengan menjelaskan apa yang telah diketahui, apa yang masih belum pasti, mengapa ketidakpastian tersebut penting, dan bagaimana penelitianmu dapat memberikan informasi tambahan. Dari sinilah tujuan penelitian dan hipotesis dapat dikembangkan secara logis.',
    ],
  ],

  example:
    `Contoh menyusun Literature Review
    berdasarkan tiga penelitian simulasi.

    TOPIK

    Caregiving Time and Dietary Habits
    among Older Women.


    STUDY A

    Desain:
    Cross-sectional study.

    Peserta:
    500 perempuan lanjut usia.

    Pengukuran:
    Food Frequency Questionnaire.

    Hasil:
    Waktu merawat yang lebih lama berhubungan
    dengan frekuensi konsumsi sayur yang
    lebih rendah.

    Keterbatasan:
    Urutan waktu sulit ditentukan.


    STUDY B

    Desain:
    Cross-sectional study.

    Peserta:
    300 caregiver dewasa.

    Pengukuran:
    Satu kali recall makanan 24 jam.

    Hasil:
    Tidak ditemukan hubungan yang jelas
    antara waktu merawat dan jumlah konsumsi
    sayur pada hari pengukuran.

    Keterbatasan:
    Pengukuran satu hari belum cukup
    menggambarkan asupan jangka panjang
    setiap peserta.


    STUDY C

    Desain:
    Qualitative study.

    Peserta:
    25 caregiver.

    Pengukuran:
    Wawancara mendalam.

    Hasil:
    Sejumlah peserta menjelaskan bahwa
    tanggung jawab perawatan mengurangi
    waktu untuk berbelanja dan memasak.

    Keterbatasan:
    Temuan tidak dapat digunakan untuk
    memperkirakan prevalensi pada populasi.


    CONTOH SUMMARY

    Penelitian A menemukan hubungan antara
    waktu merawat dan frekuensi konsumsi sayur.
    Penelitian B tidak menemukan hubungan
    yang jelas. Penelitian C menemukan
    adanya keterbatasan waktu memasak.


    CONTOH SYNTHESIS

    Bukti mengenai hubungan waktu merawat
    keluarga dan konsumsi sayur menunjukkan
    hasil yang beragam.

    Perbedaan temuan dapat berkaitan dengan
    karakteristik populasi dan metode
    pengukuran konsumsi makanan.

    Penelitian yang menggunakan FFQ mengukur
    frekuensi konsumsi selama periode tertentu,
    sedangkan penelitian dengan satu kali
    recall hanya menggambarkan konsumsi
    pada hari pengukuran.

    Temuan wawancara juga menunjukkan bahwa
    keterbatasan waktu memasak merupakan
    salah satu kemungkinan mekanisme yang
    perlu dipelajari lebih lanjut.


    CONTOH ACADEMIC ENGLISH

    Findings regarding the association between
    caregiving time and vegetable consumption
    have been mixed.

    Differences in study populations and
    dietary assessment methods may partly
    explain these inconsistencies.

    Qualitative findings also suggest that
    caregiving responsibilities may limit
    the time available for meal preparation.

    Further research may help clarify these
    associations among older women.


    CONTOH KANDIDAT RESEARCH GAP

    Masih diperlukan pemahaman yang lebih
    baik mengenai hubungan durasi caregiving
    dengan kebiasaan makan perempuan lanjut
    usia menggunakan metode pengukuran yang
    sesuai dengan tujuan penelitian.


    Catatan:
    Ketiga penelitian di atas merupakan
    ilustrasi pembelajaran dan tidak boleh
    digunakan sebagai referensi ilmiah aktual.`,

  quiz: {
    question:
      'Seorang mahasiswa menemukan lima artikel mengenai hubungan caregiving time dengan konsumsi makanan. Beberapa artikel menunjukkan hubungan negatif, sedangkan artikel lainnya tidak menemukan hubungan yang jelas. Apa langkah terbaik dalam menyusun tinjauan pustaka?',

    options: [
      'Hanya menggunakan artikel yang mendukung hipotesis penelitian.',
      'Memilih penelitian dengan p-value paling kecil.',
      'Membandingkan populasi, desain, metode pengukuran, estimasi, dan keterbatasan setiap penelitian.',
      'Mengabaikan seluruh artikel karena hasilnya berbeda.',
    ],

    answer:
      'Membandingkan populasi, desain, metode pengukuran, estimasi, dan keterbatasan setiap penelitian.',

    explanation:
      'Perbedaan hasil penelitian dapat memberikan informasi penting mengenai kondisi yang memengaruhi suatu hubungan. Dengan membandingkan metode dan kualitas bukti, peneliti dapat memahami kemungkinan penyebab perbedaan tersebut serta menemukan pertanyaan yang masih perlu dijawab.',
  },

  glossary: [
    [
      'Literature Review',
      'Proses mencari, mengevaluasi, dan menyatukan pengetahuan dari sumber ilmiah yang relevan.',
    ],
    [
      'Primary Source',
      'Sumber yang menyajikan penelitian atau analisis asli.',
    ],
    [
      'Secondary Source',
      'Sumber yang membahas atau menyatukan hasil penelitian sebelumnya.',
    ],
    [
      'Narrative Review',
      'Tinjauan literatur yang membahas suatu topik secara naratif dan terstruktur.',
    ],
    [
      'Systematic Review',
      'Tinjauan penelitian menggunakan metode yang sistematis dan transparan untuk menjawab pertanyaan tertentu.',
    ],
    [
      'Scoping Review',
      'Tinjauan yang memetakan cakupan, karakteristik, dan perkembangan bukti dalam suatu bidang.',
    ],
    [
      'Meta-analysis',
      'Metode statistik untuk menggabungkan estimasi dari beberapa penelitian yang sesuai.',
    ],
    [
      'Keyword',
      'Kata atau istilah yang digunakan untuk mencari informasi ilmiah.',
    ],
    [
      'Boolean Operators',
      'Kata penghubung seperti AND, OR, dan NOT untuk mengatur pencarian literatur.',
    ],
    [
      'Screening',
      'Proses menyeleksi artikel berdasarkan kriteria yang telah ditentukan.',
    ],
    [
      'Critical Appraisal',
      'Penilaian terhadap kualitas metode, validitas, dan relevansi suatu penelitian.',
    ],
    [
      'Literature Matrix',
      'Tabel yang digunakan untuk mencatat dan membandingkan informasi dari beberapa artikel.',
    ],
    [
      'Data Extraction',
      'Proses mengambil informasi penting dari artikel secara terstruktur.',
    ],
    [
      'Summary',
      'Ringkasan isi atau temuan suatu sumber.',
    ],
    [
      'Synthesis',
      'Proses menghubungkan dan menafsirkan bukti dari berbagai penelitian.',
    ],
    [
      'Research Gap',
      'Bagian pengetahuan ilmiah yang masih belum terjawab secara memadai.',
    ],
    [
      'Risk of Bias',
      'Kemungkinan hasil penelitian menyimpang secara sistematis akibat masalah metode atau pelaksanaan.',
    ],
    [
      'Citation',
      'Penyebutan sumber yang mendukung suatu pernyataan ilmiah.',
    ],
    [
      'Paraphrasing',
      'Menjelaskan kembali informasi menggunakan susunan kalimat sendiri dengan tetap mencantumkan sumber.',
    ],
    [
      'Reference Manager',
      'Perangkat lunak untuk menyimpan, mengatur, dan menggunakan referensi ilmiah.',
    ],
  ],

  takeaways: [
    'Tinjauan pustaka membantu memahami posisi penelitian dalam perkembangan ilmu pengetahuan.',
    'Mulailah pencarian berdasarkan konsep dan pertanyaan penelitian.',
    'Gunakan sinonim untuk memperluas pencarian artikel yang relevan.',
    'Periksa kualitas metode dan pengukuran setiap penelitian.',
    'Gunakan literature matrix untuk mempermudah perbandingan artikel.',
    'Sintesis menghubungkan bukti dari berbagai penelitian.',
    'Perbedaan hasil penelitian dapat menjadi petunjuk adanya masalah metodologis atau pertanyaan baru.',
    'Research gap harus didukung penelusuran literatur yang memadai.',
    'Setiap klaim ilmiah perlu memiliki sumber yang sesuai.',
    'Hubungkan hasil tinjauan pustaka dengan kerangka dan tujuan penelitian.',
    "Literature review menghubungkan bukti, kualitas, dan relevansi untuk membangun alasan penelitian yang bisa diuji, bukan membuktikan gap dengan asumsi.",
  ],
})