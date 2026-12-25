import { createStudyLesson } from '../createStudyLesson'

export default createStudyLesson({
  topic: 'Rencana Analisis Statistik',
  englishTitle: 'Statistical Analysis Plan',

  introduction:
    'Bayangkan kamu sudah memiliki data dari 2.000 responden dan siap membuka SAS. Namun, muncul banyak pertanyaan. Variabel mana yang harus dianalisis? Apakah menggunakan regresi linear atau regresi logistik? Bagaimana jika ada data yang kosong? Pertanyaan seperti ini sebaiknya dijawab sebelum melihat hasil utama penelitian. Di sinilah Statistical Analysis Plan (SAP) membantu peneliti menyusun langkah analisis secara terarah dan transparan.',

  objectives: [
    'Memahami fungsi Statistical Analysis Plan dalam penelitian.',
    'Menerjemahkan pertanyaan penelitian menjadi rencana analisis.',
    'Menentukan populasi, exposure, outcome, dan kovariat.',
    'Memilih metode statistik berdasarkan jenis data dan desain penelitian.',
    'Merencanakan penanganan missing data dan pemeriksaan asumsi.',
    'Menyusun analisis sensitivitas dan rencana penyajian hasil.',
    "Menulis SAP dua jalur: simulasi cross-sectional dan rancangan model longitudinal conditional yang belum dijalankan.",
  ],

  analogy:
    "SAP seperti aturan pertandingan yang disepakati sebelum skor terlihat. Tentukan siapa yang ikut, bagaimana skor dihitung, apa yang dianggap pelanggaran, dan bagaimana hasil dilaporkan. Jangan mengganti aturan untuk mendapatkan juara yang diinginkan.",

  map: [
    'Tentukan pertanyaan penelitian',
    'Tetapkan populasi analisis',
    'Tentukan variabel dan estimand',
    'Rencanakan analisis deskriptif',
    'Pilih model statistik',
    'Tentukan penanganan masalah data',
    'Rencanakan pemeriksaan asumsi',
    'Susun analisis sensitivitas',
    'Rancang tabel dan pelaporan hasil',
  ],

  formula: `Contoh Statistical Analysis Plan

Research Question:
Apakah waktu merawat keluarga berhubungan
dengan konsumsi sayur pada perempuan lansia?

Population:
Perempuan berusia 65 tahun ke atas.

Exposure:
Caregiving time (jam/hari).

Outcome:
Vegetable intake (gram/hari).

Estimand:
Perbedaan rata-rata konsumsi sayur
untuk setiap tambahan satu jam caregiving
per hari setelah penyesuaian kovariat.

Statistical Model:
Multivariable Linear Regression.

Model sederhana:

Y = β₀ + β₁X + β₂C₁ + β₃C₂ + ε

Y  = Konsumsi sayur
X  = Waktu merawat keluarga
C₁ = Usia
C₂ = Pendapatan rumah tangga
β₀ = Intercept
β₁ = Koefisien utama yang ingin diketahui
ε  = Variasi yang tidak dijelaskan model

Reporting:
Koefisien β, 95% Confidence Interval,
p-value, dan jumlah peserta yang dianalisis.`,

  sections: [
    [
      "Jembatan ke tesis S2 — estimand, model dan denominator",
      "Tesis Studi 1 melaporkan mean/proporsi tersesuaikan usia dengan ANCOVA dan linear regression untuk tren kategori durasi, menggunakan SAS 9.4. Studi 2 menilai proporsi kategorik dengan ANCOVA dan tren parent-care; metode menyebut usia sedangkan keterangan tabel menyebut usia/jenis kelamin. Detail model sumber perlu dikonfirmasi, bukan diasumsikan.",
      "WHO Basic Epidemiology bab 4 memberi dasar deskripsi, interval kepercayaan, uji statistik dan interpretasi; FAO Dietary Assessment §3.6–3.9 mendukung pemeriksaan kualitas instrumen dan error sebelum model.",
      "SAP simulasi (latihan pedagogis, bukan preregistrasi sebenarnya): populasi bersih 19, kasus lengkap paparan kategori/aktivitas/usia 16. Estimand primer = adjusted mean difference grup ≥7 minus non-caregiver (MET·jam/hari) pada usia sama dalam model ANCOVA. Model care_group sebagai CLASS + age; laporkan LS-means, contrast CI 95% dan p, serta uji kategori global terpisah. Sekunder: model durasi kontinu dengan age, eksploratif.",
      "Laporkan missing per variabel/model; audit ID berpengaruh dan asumsi linear/varians/independensi; analisis sensitivitas bukan menghapus data untuk p kecil. Simulasi kecil bukan metode inferensi yang dapat digeneralisasi."
    ],
    [
      "Capstone 7 — SAP longitudinal usulan",
      "Populasi target = perempuan Jepang ≥60 pada baseline dalam populasi rekrutmen terdefinisi; E=delta_care_7; O=pa12; pembanding = perubahan durasi 7 jam/minggu lebih rendah pada variabel baseline sama. Model kandidat: PA12 = β0 + β1·delta_care_7 + β2·PA0 + β3·Care0 + β4·Age0 + kovariat baseline prespecified + residual.",
      "β1 = selisih mean PA12 (MET·jam/hari) yang diperkirakan per +7 jam/minggu perubahan care (0→6), pada kondisi baseline yang sama, dengan asumsi linear. Bukan efek kausal. Pertimbangkan nonlinearitas, pengukuran berulang, cluster/SE, ukuran sampel serta time-varying confounding sesuai tujuan dan data.",
      "Sebelum melihat hasil, tetapkan kriteria inklusi dan kasus lengkap per outcome; audit loss-to-follow-up; rencanakan strategi missing berdasarkan mekanisme yang masuk akal, misalnya MI/weighting jika asumsi dan data pendukung memadai; sensitivitas terhadap missing, model nonlinier, definisi exposure. Bedakan missing outcome karena meninggal/keadaan yang membuat outcome tidak terdefinisi dari sekadar non-response; pilih estimand sesuai kejadian.",
      "Tetapkan satu outcome primer; diet sekunder hanya jika metode dan unit dirinci. Rancang dummy tables kosong, contrast arah, CI, presisi, multiplicity, versi SAP serta alasan perubahan. Jangan menulis estimasi longitudinal berdasarkan data simulasi potong lintang."
    ],
    [
      '1. Apa itu Statistical Analysis Plan?',
      'Statistical Analysis Plan atau SAP adalah dokumen yang menjelaskan bagaimana data penelitian akan diolah, dianalisis, diperiksa, dan dilaporkan untuk menjawab pertanyaan penelitian.',

      'Dalam penelitian tesis, SAP membantu menentukan langkah yang akan dilakukan sejak data diterima hingga tabel hasil selesai dibuat. Dengan rencana yang jelas, peneliti tidak perlu mencoba berbagai metode secara acak untuk menemukan hasil yang diinginkan.',
    ],

    [
      '2. Mengapa analisis harus direncanakan terlebih dahulu?',
      'Ketika memiliki banyak variabel, peneliti dapat melakukan berbagai kombinasi analisis. Semakin banyak pengujian dilakukan tanpa perencanaan, semakin besar kemungkinan menemukan hasil yang terlihat signifikan hanya karena variasi acak.',

      'Bayangkan kamu melempar anak panah ke dinding, kemudian menggambar lingkaran tepat di sekitar panah yang menancap. Hasilnya terlihat sempurna karena target dibuat setelah melihat hasil. Dalam penelitian, target analisis sebaiknya ditentukan sebelum hasil utama diketahui.',
    ],

    [
      '3. Mulai dari pertanyaan penelitian',
      'Setiap analisis statistik harus memiliki hubungan yang jelas dengan pertanyaan penelitian. Pertanyaan menentukan data yang dibutuhkan, kelompok yang dibandingkan, dan ukuran statistik yang ingin diperoleh.',

      'Jika pertanyaannya adalah “Berapa rata-rata waktu merawat keluarga?”, analisis deskriptif mungkin sudah cukup. Jika pertanyaannya adalah “Apakah waktu merawat keluarga berhubungan dengan konsumsi sayur setelah memperhitungkan usia?”, peneliti membutuhkan metode yang dapat mempertimbangkan beberapa variabel sekaligus.',
    ],

    [
      '4. Tentukan siapa yang akan dianalisis',
      'Populasi analisis adalah kelompok peserta yang datanya akan digunakan untuk menjawab pertanyaan penelitian. Peneliti perlu menetapkan kriteria inklusi, eksklusi, dan alasan pemilihan peserta.',

      'Misalnya, dataset awal memiliki 2.000 responden. Penelitian hanya berfokus pada perempuan berusia 65 tahun ke atas. Peneliti perlu menentukan siapa yang memenuhi kriteria tersebut dan bagaimana menangani peserta yang tidak memiliki informasi caregiving time atau konsumsi makanan.',
    ],

    [
      '5. Tentukan exposure dan outcome',
      'Exposure adalah faktor utama yang ingin dipelajari hubungannya dengan suatu kondisi. Outcome adalah hasil yang ingin diketahui. Keduanya perlu memiliki definisi, satuan, dan metode pengukuran yang jelas.',

      'Dalam penelitian caregiving, exposure dapat berupa jumlah jam merawat keluarga per hari. Outcome dapat berupa konsumsi sayur dalam gram per hari atau aktivitas fisik dalam menit per minggu. Setiap outcome mungkin membutuhkan model statistik yang berbeda.',
    ],

    [
      '6. Tentukan outcome utama dan tambahan',
      'Primary outcome adalah hasil utama yang menjadi fokus penelitian. Secondary outcome adalah hasil tambahan yang membantu memperluas pemahaman terhadap pertanyaan penelitian.',

      'Sebagai contoh, konsumsi sayur dapat dijadikan outcome utama dan aktivitas fisik sebagai outcome tambahan. Jika keduanya sama-sama penting, peneliti dapat menetapkan keduanya sebagai outcome utama dengan mempertimbangkan kebutuhan sampel dan strategi pengujian berganda.',
    ],

    [
      '7. Mengenal estimand: angka apa yang ingin diketahui?',
      'Estimand adalah besaran tertentu yang ingin diperkirakan melalui penelitian. Konsep ini membantu peneliti menjelaskan secara tepat apa yang dimaksud dengan hubungan atau perbedaan yang sedang dipelajari.',

      'Pertanyaan “Apakah caregiving berhubungan dengan konsumsi sayur?” masih dapat dijawab dengan beberapa cara. Estimand yang lebih spesifik adalah perbedaan rata-rata konsumsi sayur dalam gram per hari untuk setiap tambahan satu jam waktu merawat keluarga setelah memperhitungkan usia dan pendapatan.',
    ],

    [
      '8. Tentukan cara mengodekan variabel',
      'Sebelum analisis, tentukan apakah suatu variabel akan digunakan sebagai angka kontinu, kategori, atau bentuk lainnya. Jika menggunakan kategori, tentukan batas dan kelompok referensinya.',

      'Caregiving time dapat dianalisis sebagai jumlah jam per hari atau dikelompokkan menjadi kurang dari 1 jam, 1 hingga kurang dari 3 jam, dan 3 jam atau lebih. Penggunaan kategori perlu memiliki alasan yang jelas karena dapat menghilangkan informasi mengenai perbedaan antarindividu.',
    ],

    [
      '9. Rencanakan analisis deskriptif',
      'Analisis deskriptif membantu peneliti mengenali karakteristik peserta sebelum mempelajari hubungan antarvariabel. Tahap ini juga membantu menemukan masalah kualitas data.',

      'Variabel numerik yang relatif simetris dapat diringkas menggunakan mean dan standard deviation. Data yang sangat menceng dapat diringkas menggunakan median dan interquartile range. Variabel kategorik seperti status pekerjaan dapat disajikan menggunakan jumlah dan persentase.',
    ],

    [
      '10. Rencanakan analisis bivariat',
      'Analisis bivariat mempelajari hubungan antara dua variabel. Tahap ini dapat membantu menggambarkan pola awal sebelum mempertimbangkan variabel lain.',

      'Contohnya, peneliti dapat membandingkan rata-rata konsumsi sayur antara dua kelompok caregiving time menggunakan uji-t apabila asumsi dan desainnya sesuai. Jika kedua variabel berupa kategori, peneliti dapat mempertimbangkan uji chi-square atau Fisher exact sesuai kondisi data.',
    ],

    [
      '11. Pilih model berdasarkan jenis outcome',
      'Pemilihan model statistik sangat dipengaruhi oleh jenis outcome, bentuk distribusi, desain penelitian, dan pertanyaan yang ingin dijawab.',

      'Jika outcome berupa konsumsi sayur dalam gram per hari, regresi linear dapat dipertimbangkan. Jika outcome berupa konsumsi sayur rendah atau tidak rendah, regresi logistik dapat digunakan untuk memperkirakan Odds Ratio. Jika outcome berupa jumlah kejadian, model Poisson atau Negative Binomial dapat dipertimbangkan sesuai karakteristik data.',
    ],

    [
      '12. Tentukan kovariat dan variabel perancu',
      'Kovariat adalah variabel tambahan yang dimasukkan ke dalam model statistik. Sebagian kovariat digunakan untuk membantu mengendalikan perancu agar hubungan utama dapat diperkirakan dengan lebih tepat.',

      'Misalnya, usia dan kondisi ekonomi sebelumnya mungkin memengaruhi waktu merawat keluarga sekaligus kebiasaan makan. Pemilihan kovariat sebaiknya berdasarkan kerangka penelitian, literatur, dan pengetahuan ilmiah. Variabel dengan p-value kecil belum tentu merupakan perancu yang perlu dikendalikan.',
    ],

    [
      '13. Susun model analisis bertahap',
      'Peneliti dapat merencanakan beberapa model untuk melihat bagaimana estimasi hubungan berubah setelah memperhitungkan kelompok kovariat tertentu.',

      'Contohnya, Model 1 menunjukkan hubungan tanpa penyesuaian. Model 2 memperhitungkan usia. Model 3 memperhitungkan usia, pendidikan, dan pendapatan. Tentukan sejak awal model mana yang menjadi analisis utama dan jelaskan alasan memasukkan setiap kovariat.',
    ],

    [
      '14. Hindari penyesuaian yang berlebihan',
      'Memasukkan banyak variabel ke dalam regresi belum tentu menghasilkan estimasi yang lebih baik. Beberapa variabel dapat berperan sebagai mediator atau berada pada jalur hubungan yang sedang dipelajari.',

      'Misalnya, caregiving time diduga mengurangi waktu memasak, kemudian memengaruhi konsumsi sayur. Jika peneliti ingin memperkirakan pengaruh total caregiving time, mengendalikan waktu memasak sebagai mediator dapat menghilangkan sebagian pengaruh yang ingin diketahui.',
    ],

    [
      '15. Rencanakan penanganan missing data',
      'Missing data perlu dipertimbangkan sebelum analisis karena dapat mengurangi jumlah sampel, menurunkan presisi, dan menimbulkan bias apabila peserta dengan informasi yang hilang memiliki karakteristik tertentu.',

      'Peneliti perlu merencanakan pemeriksaan jumlah, pola, dan kemungkinan penyebab missing. Complete-case analysis atau multiple imputation dapat dipertimbangkan sesuai asumsi dan struktur data. Persentase missing saja belum cukup untuk menentukan metode yang paling tepat.',
    ],

    [
      '16. Rencanakan penanganan nilai ekstrem',
      'Nilai ekstrem atau outlier dapat memengaruhi hasil analisis, terutama rata-rata dan beberapa model regresi. Peneliti perlu menentukan bagaimana nilai tersebut akan diperiksa.',

      'Jika seseorang melaporkan waktu merawat selama 30 jam dalam satu hari, periksa kemungkinan kesalahan input atau satuan. Namun, laporan 15 jam sehari masih mungkin terjadi. Nilai yang benar sebaiknya tidak dihapus hanya karena membuat hasil penelitian berubah.',
    ],

    [
      '17. Periksa asumsi model statistik',
      'Setiap model statistik memiliki asumsi yang perlu diperiksa agar hasilnya dapat ditafsirkan dengan tepat. Pemeriksaan ini sering disebut model diagnostics.',

      'Pada regresi linear, peneliti dapat memeriksa bentuk hubungan, pola residual, kesamaan varians residual, independensi pengamatan, dan observasi yang sangat berpengaruh. Jika ditemukan masalah, pertimbangkan alternatif yang sesuai, seperti perubahan bentuk model atau penggunaan standard error yang robust.',
    ],

    [
      '18. Perhatikan pengukuran konsumsi makanan',
      'Dalam penelitian gizi, cara makanan diukur dapat memengaruhi rencana analisis. Data dari FFQ, recall 24 jam, dan food record memiliki karakteristik serta keterbatasan yang berbeda.',

      'Jika seseorang hanya menjalani satu kali recall 24 jam, konsumsi pada hari tersebut mungkin berbeda dari kebiasaan makan jangka panjangnya. Peneliti perlu menentukan apakah tujuan analisis berkaitan dengan asupan hari tertentu, rata-rata beberapa hari, atau usual intake yang membutuhkan pendekatan pengukuran dan analisis yang sesuai.',
    ],

    [
      '19. Perhatikan struktur data dan pengukuran berulang',
      'Beberapa dataset memiliki lebih dari satu pengamatan untuk setiap peserta. Pengamatan dari orang yang sama biasanya saling berkaitan sehingga tidak dapat langsung dianggap sebagai pengamatan independen.',

      'Jika 500 peserta masing-masing memiliki tiga hari catatan makanan, terdapat 1.500 baris data. Namun, jumlah peserta tetap 500 orang. Peneliti dapat merangkum pengukuran per peserta atau menggunakan model yang mempertimbangkan hubungan antar pengukuran, seperti mixed model.',
    ],

    [
      '20. Tentukan tingkat signifikansi dan pengujian berganda',
      'Tingkat signifikansi atau alpha merupakan batas yang digunakan dalam pengujian hipotesis. Nilai 0,05 sering digunakan dalam penelitian, tetapi pemilihannya perlu ditetapkan dan dijelaskan sesuai tujuan analisis.',

      'Jika peneliti memeriksa puluhan jenis makanan dan banyak kelompok sekaligus, peluang menemukan hasil signifikan secara kebetulan dapat meningkat. Peneliti perlu menentukan prioritas pengujian dan mempertimbangkan metode pengendalian pengujian berganda seperti Holm atau False Discovery Rate jika relevan.',
    ],

    [
      '21. Rencanakan analisis sensitivitas',
      'Analisis sensitivitas digunakan untuk memeriksa apakah kesimpulan penelitian berubah ketika menggunakan asumsi atau pendekatan alternatif yang masuk akal.',

      'Misalnya, analisis utama menggunakan caregiving time dalam jam per hari. Analisis tambahan dapat menggunakan kategori waktu yang telah ditentukan sebelumnya. Peneliti juga dapat membandingkan hasil complete-case analysis dengan multiple imputation jika keduanya sesuai. Perbedaan hasil perlu dijelaskan secara terbuka.',
    ],

    [
      '22. Rencanakan analisis subkelompok',
      'Analisis subkelompok membantu mempelajari apakah suatu hubungan berbeda pada kelompok tertentu. Analisis ini sebaiknya memiliki alasan ilmiah dan direncanakan sebelum melihat hasil.',

      'Misalnya, hubungan caregiving time dengan konsumsi sayur mungkin berbeda antara perempuan yang mendapat dukungan keluarga dan mereka yang tidak. Untuk memeriksa perbedaan hubungan tersebut, peneliti dapat merencanakan pengujian interaksi dalam model statistik.',
    ],

    [
      '23. Rancang tabel sebelum menjalankan analisis',
      'Peneliti dapat membuat tabel kosong yang disebut dummy table atau table shell sebelum hasil statistik tersedia. Tabel ini membantu menentukan informasi yang perlu dihasilkan melalui program SAS.',

      'Contohnya, Table 1 berisi karakteristik peserta, Table 2 berisi hubungan caregiving time dengan konsumsi makanan, dan Table 3 berisi hubungan caregiving time dengan aktivitas fisik. Tentukan nama kolom, satuan, kelompok referensi, serta ukuran statistik yang akan dilaporkan.',
    ],

    [
      '24. Tentukan cara melaporkan hasil',
      'Rencana analisis perlu menjelaskan bagaimana hasil akan disajikan kepada pembaca. Informasi yang dilaporkan sebaiknya mencakup ukuran hubungan, interval kepercayaan, jumlah peserta, dan keterangan mengenai model yang digunakan.',

      'Untuk regresi linear, laporkan koefisien β beserta satuan dan 95% confidence interval. Untuk regresi logistik, laporkan Odds Ratio beserta interval kepercayaan dan kelompok referensi. P-value dapat disertakan sebagai informasi tambahan dalam interpretasi.',
    ],

    [
      '25. Dokumentasikan perubahan rencana',
      'Dalam praktiknya, rencana analisis dapat berubah ketika ditemukan masalah kualitas data, keterbatasan instrumen, atau asumsi model yang tidak terpenuhi. Setiap perubahan penting perlu dicatat beserta tanggal dan alasannya.',

      'Jika muncul ide analisis baru setelah melihat hasil penelitian, analisis tersebut tetap dapat memberikan informasi berharga. Jelaskan sebagai analisis eksploratif agar pembaca dapat membedakannya dari analisis utama yang telah direncanakan sebelumnya.',
    ],
  ],

  example:
    `CONTOH STATISTICAL ANALYSIS PLAN
    (Ilustrasi penelitian tesis)


    1. RESEARCH TITLE

    Associations of Caregiving Time with
    Dietary Habits and Physical Activity
    among Older Women.


    2. STUDY DESIGN

    Cross-sectional study.


    3. STUDY POPULATION

    Perempuan berusia 65 tahun ke atas
    yang memenuhi kriteria penelitian.


    4. EXPOSURE

    Caregiving time.

    Satuan:
    Jam per hari.

    Analisis utama:
    Variabel kontinu.

    Analisis tambahan:
    Kategori berdasarkan batas yang
    ditentukan sebelum analisis.


    5. OUTCOMES

    Outcome utama:
    Konsumsi sayur (gram/hari).

    Outcome tambahan:
    Aktivitas fisik rekreasional
    (menit/minggu).


    6. CANDIDATE COVARIATES

    - Usia
    - Pendidikan
    - Pendapatan rumah tangga sebelumnya
    - Kondisi kesehatan awal

    Pemilihan akhir berdasarkan
    kerangka penelitian dan literatur.


    7. DESCRIPTIVE ANALYSIS

    Data numerik relatif simetris:
    Mean dan standard deviation.

    Data numerik menceng:
    Median dan interquartile range.

    Data kategorik:
    Frequency dan percentage.


    8. PRIMARY ANALYSIS

    Multivariable Linear Regression.

    Outcome:
    Vegetable intake (gram/hari).

    Exposure:
    Caregiving time (jam/hari).

    Model 1:
    Tanpa penyesuaian.

    Model 2:
    Penyesuaian usia.

    Model 3:
    Penyesuaian usia, pendidikan,
    dan pendapatan sebelumnya.

    Model utama:
    Model 3, jika sesuai dengan
    kerangka penelitian.

    Estimand:
    Perbedaan rata-rata konsumsi sayur
    untuk setiap tambahan satu jam
    caregiving per hari.


    9. MISSING DATA

    Identifikasi jumlah dan pola missing.

    Analisis utama dalam contoh ini:
    Complete-case analysis dengan asumsi
    bahwa strategi tersebut sesuai.

    Analisis sensitivitas:
    Multiple imputation apabila asumsi
    dan informasi pendukung memadai.


    10. MODEL DIAGNOSTICS

    - Linearity
    - Residual distribution
    - Homoscedasticity
    - Multicollinearity
    - Influential observations


    11. STATISTICAL REPORTING

    - Regression coefficient (β)
    - 95% Confidence Interval
    - Two-sided p-value
    - Jumlah peserta setiap model

    Tingkat signifikansi:
    Alpha = 0,05 untuk hipotesis utama.


    12. STATISTICAL SOFTWARE

    SAS.
    Versi dicatat sesuai instalasi aktual.


    13. PLANNED TABLES

    Table 1:
    Participant characteristics.

    Table 2:
    Association between caregiving time
    and vegetable intake.

    Table 3:
    Association between caregiving time
    and leisure-time physical activity.

    Supplementary Table:
    Sensitivity analyses.


    Seluruh metode tersebut merupakan
    contoh perencanaan yang perlu disesuaikan
    dengan dataset dan protokol penelitian.`,

  quiz: {
    question:
      'Seorang mahasiswa mencoba sepuluh model regresi yang berbeda. Setelah melihat hasilnya, ia memilih satu model dengan p-value paling kecil meskipun sebelumnya tidak memiliki alasan ilmiah untuk memilih model tersebut. Apa masalah utama dari tindakan ini?',

    options: [
      'Model dengan p-value paling kecil selalu memiliki kualitas terbaik.',
      'Pemilihan model berdasarkan hasil dapat meningkatkan risiko kesimpulan yang menyesatkan.',
      'Penelitian seharusnya hanya menggunakan satu model dalam semua kondisi.',
      'Semakin banyak model yang dicoba, semakin pasti hasil penelitian benar.',
    ],

    answer:
      'Pemilihan model berdasarkan hasil dapat meningkatkan risiko kesimpulan yang menyesatkan.',

    explanation:
      'Memilih model hanya karena menghasilkan p-value paling kecil dapat meningkatkan risiko temuan positif palsu. Model utama sebaiknya ditentukan berdasarkan tujuan, teori, desain, dan asumsi statistik. Analisis tambahan tetap boleh dilakukan apabila alasan dan status eksploratifnya dijelaskan secara transparan.',
  },

  glossary: [
    [
      'Statistical Analysis Plan (SAP)',
      'Dokumen yang menjelaskan rencana pengolahan, analisis, dan pelaporan data penelitian.',
    ],
    [
      'Analysis Population',
      'Kelompok peserta yang digunakan dalam analisis tertentu.',
    ],
    [
      'Estimand',
      'Besaran spesifik yang ingin diperkirakan melalui penelitian.',
    ],
    [
      'Estimator',
      'Metode atau aturan statistik yang digunakan untuk memperkirakan estimand.',
    ],
    [
      'Estimate',
      'Nilai hasil perhitungan yang diperoleh dari data sampel.',
    ],
    [
      'Primary Outcome',
      'Hasil utama yang menjadi fokus penelitian.',
    ],
    [
      'Secondary Outcome',
      'Hasil tambahan yang membantu memperluas pemahaman penelitian.',
    ],
    [
      'Covariate',
      'Variabel tambahan yang dimasukkan ke dalam model statistik.',
    ],
    [
      'Confounder',
      'Faktor yang dapat mengaburkan hubungan antara exposure dan outcome.',
    ],
    [
      'Crude Model',
      'Model yang memperkirakan hubungan utama tanpa penyesuaian kovariat tambahan.',
    ],
    [
      'Adjusted Model',
      'Model yang memperhitungkan kovariat tertentu dalam analisis.',
    ],
    [
      'Reference Group',
      'Kelompok yang digunakan sebagai dasar perbandingan.',
    ],
    [
      'Model Diagnostics',
      'Pemeriksaan untuk menilai kesesuaian model statistik dengan data.',
    ],
    [
      'Residual',
      'Selisih antara nilai yang diamati dan nilai yang diprediksi model.',
    ],
    [
      'Complete-case Analysis',
      'Analisis yang menggunakan peserta dengan informasi lengkap untuk seluruh variabel yang diperlukan dalam model.',
    ],
    [
      'Multiple Imputation',
      'Metode penanganan data hilang dengan membuat beberapa dataset berisi nilai imputasi yang masuk akal dan menggabungkan hasil analisisnya.',
    ],
    [
      'Sensitivity Analysis',
      'Analisis tambahan untuk menilai pengaruh perubahan asumsi atau keputusan analisis.',
    ],
    [
      'Subgroup Analysis',
      'Analisis yang dilakukan pada kelompok peserta tertentu.',
    ],
    [
      'Interaction',
      'Keadaan ketika hubungan antara exposure dan outcome berbeda menurut nilai variabel lain pada skala yang digunakan.',
    ],
    [
      'Multiple Testing',
      'Pelaksanaan beberapa pengujian hipotesis yang dapat meningkatkan peluang temuan positif palsu.',
    ],
    [
      'Table Shell',
      'Rancangan tabel hasil yang dibuat sebelum angka analisis tersedia.',
    ],
    [
      'Confirmatory Analysis',
      'Analisis untuk menguji hipotesis yang telah ditentukan sebelumnya.',
    ],
    [
      'Exploratory Analysis',
      'Analisis untuk menemukan pola atau mengembangkan dugaan baru.',
    ],
    [
      'P-hacking',
      'Praktik mencoba atau memilih berbagai keputusan analisis untuk memperoleh hasil yang tampak signifikan.',
    ],
  ],

  takeaways: [
    'Susun rencana analisis sebelum mengetahui hasil utama penelitian.',
    'Setiap metode statistik harus menjawab pertanyaan penelitian yang jelas.',
    'Tentukan estimand agar angka yang ingin diperoleh dapat dipahami dengan tepat.',
    'Pilih model berdasarkan jenis outcome, desain, dan struktur data.',
    'Pilih kovariat berdasarkan kerangka penelitian dan pengetahuan ilmiah.',
    'Rencanakan penanganan missing data serta pemeriksaan asumsi.',
    'Gunakan analisis sensitivitas untuk memeriksa kestabilan hasil.',
    'Laporkan ukuran hubungan beserta interval kepercayaannya.',
    'Dokumentasikan perubahan dan bedakan analisis utama dari eksploratif.',
    "SAP menentukan estimand, data, model, penanganan missing dan penyajian sebelum hasil; revisi dicatat dengan alasan, bukan p-value.",
  ],
})