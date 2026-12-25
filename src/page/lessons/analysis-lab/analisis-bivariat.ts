import { createStudyLesson } from '../createStudyLesson'

export default createStudyLesson({
  topic: 'Analisis Bivariat',
  englishTitle: 'Bivariate Analysis',

  introduction:
    'Analisis bivariat adalah metode statistik yang digunakan untuk mempelajari hubungan atau perbedaan antara dua variabel. Kata bi berarti dua, sedangkan variate berarti variabel. Misalnya, seorang peneliti ingin mengetahui apakah durasi merawat anggota keluarga berhubungan dengan aktivitas fisik wanita lanjut usia. Analisis bivariat membantu mengetahui apakah hubungan tersebut terlihat dalam data, seberapa besar hubungannya, dan seberapa kuat bukti statistik yang mendukungnya. Namun, hubungan antara dua variabel belum tentu menunjukkan hubungan sebab-akibat.',

  objectives: [
    'Memahami pengertian dan tujuan analisis bivariat.',
    'Membedakan analisis univariat, bivariat, dan multivariat.',
    'Menentukan variabel independen dan dependen.',
    'Memilih metode statistik berdasarkan jenis data.',
    'Memahami arah dan kekuatan hubungan antarvariabel.',
    'Menafsirkan p-value dan confidence interval.',
    'Melakukan analisis bivariat sederhana menggunakan SAS.',
    'Memahami keterbatasan analisis bivariat dalam penelitian.',
    "Memilih analisis kasar menurut jenis paparan dan outcome pada dataset simulasi, dengan perhatian pada asumsi.",
  ],

  analogy:
    "Seperti melihat dua kolom pada daftar siswa, jam belajar dan nilai. Kita mencari apakah keduanya cenderung bergerak bersama. Namun tidur, kesehatan atau kemampuan siswa juga mungkin berhubungan dengan keduanya. Langkah pertama melihat hubungan kasar, bukan menetapkan penyebab.",

  map: [
    'Tentukan pertanyaan penelitian',
    'Identifikasi dua variabel',
    'Tentukan jenis data',
    'Pilih metode statistik',
    'Periksa distribusi dan asumsi',
    'Lakukan analisis',
    'Baca ukuran hubungan, p-value, dan confidence interval',
    'Tarik kesimpulan',
  ],

  formula: `/* 1. Korelasi Pearson: numerik dan numerik */
proc corr data=work.data pearson;
  var caregiving_hours physical_activity;
run;

/* 2. Korelasi Spearman */
proc corr data=work.data spearman;
  var caregiving_hours physical_activity;
run;

/* 3. Chi-square: kategorik dan kategorik */
proc freq data=work.data;
  tables caregiving_group*dietary_habit / chisq;
run;

/* 4. Fisher's Exact Test */
proc freq data=work.data;
  tables caregiving_group*dietary_habit / fisher;
run;

/* 5. Independent t-test: dua kelompok */
proc ttest data=work.data;
  class caregiving_group;
  var physical_activity;
run;

/* 6. Mann-Whitney U / Wilcoxon Rank-Sum */
proc npar1way data=work.data wilcoxon;
  class caregiving_group;
  var physical_activity;
run;

/* 7. One-way ANOVA: tiga kelompok atau lebih */
proc anova data=work.data;
  class caregiving_level;
  model physical_activity = caregiving_level;
run;
quit;

/* 8. Kruskal-Wallis Test */
proc npar1way data=work.data wilcoxon;
  class caregiving_level;
  var physical_activity;
run;

/* 9. Scatterplot */
proc sgplot data=work.data;
  scatter x=caregiving_hours y=physical_activity;
run;`,

  sections: [
    [
      "Jembatan ke tesis S2: hubungan dua variabel sebelum adjustment",
      "Paparan Studi 1 adalah durasi caregiving (jam/minggu) atau tiga kategori durasi; outcome aktivitas kontinu (MET·jam/hari). Studi 2 juga mengukur kebiasaan makan biner seperti melewatkan sarapan. Ilustrasi jam/hari atau menit/minggu dalam materi umum bukan satuan operasional tesis.",
      "Durasi kontinu + aktivitas kontinu: lihat scatterplot; Pearson menilai hubungan linear, Spearman hubungan monoton. Tiga kategori + aktivitas kontinu: ANOVA kasar jika asumsi sesuai; tidak perlu memecah menjadi semua pasangan tanpa rencana.",
      "Kategori caregiving + sarapan biner: tabel silang dan ukuran asosiasi. Perhatikan expected count sebelum chi-square. Untuk tabel kecil/sparse, pertimbangkan uji exact yang sesuai atau fokus pada deskripsi.",
      "Tesis menggunakan ANCOVA dan regresi linear untuk tren, bukan korelasi atau uji bivariat ini sebagai hasil utama. WHO Basic Epidemiology bab 4 membahas variasi acak dan inferensi; desain potong lintang tidak memastikan urutan sebab-akibat."
    ],
    [
      "Lab terpadu 5 — bandingkan dua variabel",
      "Jalankan PROC CORR, PROC GLM kasar, PROC FREQ di bagian 5 pada data sintetis. Durasi caregiving kontinu dan aktivitas: N=16, Pearson r≈0,663; p≈0,00514. Ini korelasi kasar linear pada sampel kecil, bukan efek kausal.",
      "Untuk tiga kategori, mean aktivitas kasar 35,33 / 34,80 / 37,60; ANOVA F(2,13)≈3,214, p≈0,0734. Korelasi kontinu dan ANOVA kategori menjawab pertanyaan berbeda; tidak perlu menghasilkan p sama.",
      "Tabel sarapan: N=16; 40%, 40%, 50% jawaban ya. Pearson chi-square≈0,152, p≈0,927, tetapi seluruh expected count <5; aproksimasi p ini tidak andal untuk inferensi.",
      "Latihan: apakah variabel usia harus dimasukkan hanya jika p bivariat <0,05? Tidak; penentuan perancu berdasarkan hubungan kausal yang diasumsikan, teori, literatur dan pertanyaan penelitian."
    ],
    [
      '1. Apa itu Analisis Bivariat?',

      'Analisis bivariat digunakan ketika peneliti ingin mengetahui hubungan atau perbedaan antara dua variabel. Berbeda dengan analisis univariat yang hanya menggambarkan satu variabel, analisis bivariat membandingkan dua variabel untuk menemukan suatu pola.',

      'Contoh pertanyaan: Apakah semakin lama seseorang merawat anggota keluarga, semakin sedikit waktu yang tersedia untuk berolahraga?',

      'Analisis bivariat dapat digunakan untuk mengetahui apakah terdapat asosiasi, bagaimana arah hubungan, seberapa besar hubungan, atau apakah terdapat perbedaan antara kelompok.',
    ],

    [
      '2. Perbedaan Univariat, Bivariat, dan Multivariat',

      'Analisis univariat mempelajari satu variabel. Contohnya menghitung rata-rata usia, rata-rata berat badan, atau persentase peserta dengan pola makan sehat.',

      'Analisis bivariat mempelajari dua variabel. Contohnya hubungan antara usia dan berat badan, atau hubungan antara durasi caregiving dan aktivitas fisik.',

      'Analisis multivariabel mempelajari satu outcome dengan beberapa variabel penjelas secara bersamaan. Contohnya hubungan caregiving dengan aktivitas fisik setelah mempertimbangkan usia, pendapatan, dan kondisi kesehatan. Istilah multivariat secara teknis sering digunakan untuk analisis dengan beberapa outcome.',

      'Sederhananya: univariat melihat satu hal, bivariat melihat hubungan dua hal, dan analisis multivariabel mempertimbangkan beberapa faktor secara bersamaan.',
    ],

    [
      '3. Variabel Independen dan Dependen',

      'Variabel independen (independent variable) adalah variabel yang digunakan untuk menjelaskan atau memprediksi perubahan pada variabel lain. Dalam epidemiologi, variabel ini sering disebut exposure atau paparan.',

      'Variabel dependen (dependent variable) adalah hasil yang ingin dipelajari. Dalam epidemiologi, variabel ini sering disebut outcome.',

      'Contoh: peneliti ingin mengetahui hubungan durasi caregiving dengan aktivitas fisik. Variabel independennya adalah durasi caregiving dalam jam per hari, sedangkan variabel dependennya adalah aktivitas fisik dalam menit per minggu.',

      'Penamaan variabel independen dan dependen tidak otomatis berarti bahwa variabel independen menyebabkan perubahan pada variabel dependen.',
    ],

    [
      '4. Mengenali Jenis Data',

      'Sebelum memilih uji statistik, peneliti harus mengetahui jenis data dari kedua variabel. Kesalahan mengenali jenis data dapat menyebabkan pemilihan metode statistik yang tidak tepat.',

      'Data numerik adalah data berbentuk angka yang memiliki makna kuantitatif. Contohnya usia, berat badan, tinggi badan, durasi caregiving, dan jumlah langkah per hari.',

      'Data kategorik adalah data berbentuk kelompok. Contohnya status merokok, status penyakit, jenis kelamin, dan kategori pola makan sehat atau tidak sehat.',

      'Data ordinal adalah data kategorik yang memiliki urutan. Contohnya aktivitas fisik rendah, sedang, dan tinggi.',

      'Angka tidak selalu berarti data numerik. Misalnya kode 0 untuk tidak merokok dan 1 untuk merokok tetap merupakan data kategorik.',
    ],

    [
      '5. Cara Memilih Uji Statistik',

      'Numerik + Numerik: gunakan korelasi Pearson untuk hubungan linear atau Spearman untuk hubungan berdasarkan peringkat yang cenderung monoton.',

      'Kategorik + Kategorik: gunakan Chi-square Test untuk mengetahui apakah terdapat asosiasi antara dua variabel kategorik. Fisher’s Exact Test dapat digunakan, terutama pada tabel 2×2 dengan frekuensi harapan yang kecil.',

      'Kategorik dua kelompok + Numerik: gunakan Independent t-test untuk membandingkan rata-rata dua kelompok independen. Mann-Whitney U dapat digunakan untuk membandingkan distribusi atau peringkat ketika pendekatan parametrik kurang sesuai.',

      'Kategorik tiga kelompok atau lebih + Numerik: gunakan One-way ANOVA untuk membandingkan rata-rata atau Kruskal-Wallis untuk membandingkan distribusi berdasarkan peringkat.',

      'Pemilihan uji juga harus mempertimbangkan independensi pengamatan, distribusi data, pencilan, ukuran sampel, dan desain penelitian.',
    ],

    [
      '6. Korelasi Pearson dan Spearman',

      'Korelasi digunakan untuk mengukur arah dan kekuatan hubungan antara dua variabel. Koefisien korelasi memiliki nilai antara -1 sampai +1.',

      'Korelasi positif berarti ketika satu variabel meningkat, variabel lainnya cenderung meningkat. Contohnya waktu belajar dan nilai ujian.',

      'Korelasi negatif berarti ketika satu variabel meningkat, variabel lainnya cenderung menurun. Contohnya durasi caregiving dan waktu berolahraga.',

      'Korelasi mendekati nol berarti tidak terlihat hubungan linear yang kuat pada Pearson atau hubungan monoton yang kuat pada Spearman. Namun, hubungan dengan bentuk lain masih mungkin ada.',

      'Pearson mengukur hubungan linear menggunakan nilai asli data. Spearman menggunakan peringkat data dan mengukur hubungan monoton, yaitu hubungan yang cenderung bergerak dalam satu arah.',

      'Contoh: r = -0.65 menunjukkan hubungan negatif yang cukup kuat. Artinya, peserta dengan durasi caregiving lebih tinggi cenderung memiliki aktivitas fisik lebih rendah. Kekuatan korelasi tetap harus ditafsirkan sesuai konteks penelitian.',
    ],

    [
      '7. Chi-square Test',

      'Chi-square Test digunakan untuk mengetahui apakah dua variabel kategorik memiliki hubungan statistik. Metode ini membandingkan jumlah peserta yang benar-benar ditemukan dengan jumlah yang diharapkan apabila kedua variabel tidak berhubungan.',

      'Misalnya, terdapat 100 wanita lanjut usia yang dibagi menjadi kelompok caregiving tinggi dan rendah. Kebiasaan makan mereka kemudian dikategorikan menjadi sehat dan tidak sehat.',

      'Pada kelompok caregiving tinggi, terdapat 30 peserta dengan pola makan tidak sehat dan 20 peserta dengan pola makan sehat.',

      'Pada kelompok caregiving rendah, terdapat 10 peserta dengan pola makan tidak sehat dan 40 peserta dengan pola makan sehat.',

      'Persentase pola makan tidak sehat adalah 60% pada kelompok caregiving tinggi dan 20% pada kelompok caregiving rendah.',

      'Chi-square membantu menilai apakah perbedaan pola tersebut memberikan bukti statistik terhadap adanya asosiasi. Untuk mengetahui besar asosiasi, peneliti dapat menggunakan selisih proporsi, prevalence ratio, atau odds ratio sesuai desain penelitian.',
    ],

    [
      '8. Independent t-test dan Mann-Whitney U',

      'Independent t-test digunakan untuk membandingkan rata-rata suatu variabel numerik antara dua kelompok yang independen.',

      'Contoh: kelompok caregiving rendah memiliki rata-rata aktivitas fisik 180 menit per minggu, sedangkan kelompok caregiving tinggi memiliki rata-rata 100 menit per minggu.',

      'Selisih rata-rata kedua kelompok adalah 80 menit per minggu. Independent t-test membantu menilai apakah data memberikan bukti adanya perbedaan rata-rata pada populasi.',

      'Jika varians kedua kelompok berbeda, Welch’s t-test dapat digunakan. Jika pendekatan parametrik kurang sesuai, Mann-Whitney U dapat menjadi alternatif untuk membandingkan distribusi berdasarkan peringkat.',

      'Mann-Whitney U tidak selalu merupakan uji perbedaan median. Interpretasi sebagai perbedaan lokasi atau median membutuhkan asumsi tambahan mengenai bentuk distribusi.',

      'Jika pengukuran dilakukan pada orang yang sama sebelum dan sesudah intervensi, gunakan metode berpasangan seperti Paired t-test atau Wilcoxon Signed-Rank Test.',
    ],

    [
      '9. ANOVA dan Kruskal-Wallis',

      'ANOVA digunakan untuk membandingkan rata-rata variabel numerik antara tiga kelompok atau lebih.',

      'Contoh: peserta dibagi berdasarkan durasi caregiving menjadi kelompok rendah, sedang, dan tinggi.',

      'Rata-rata aktivitas fisik kelompok rendah adalah 200 menit, kelompok sedang 150 menit, dan kelompok tinggi 90 menit per minggu.',

      'ANOVA membantu mengetahui apakah setidaknya terdapat satu rata-rata kelompok yang berbeda dari kelompok lainnya.',

      'Jika hasil ANOVA signifikan, peneliti dapat melakukan analisis lanjutan atau post-hoc test untuk mengetahui kelompok mana yang berbeda, dengan mempertimbangkan pengujian berganda.',

      'Kruskal-Wallis merupakan alternatif berbasis peringkat untuk membandingkan distribusi tiga kelompok independen atau lebih ketika pendekatan parametrik kurang sesuai.',
    ],

    [
      '10. Memahami P-value',

      'P-value membantu menilai seberapa sesuai data yang diperoleh dengan hipotesis nol berdasarkan model dan asumsi statistik yang digunakan.',

      'Hipotesis nol (H0) biasanya menyatakan bahwa tidak terdapat hubungan atau perbedaan pada populasi. Hipotesis alternatif (H1) menyatakan bahwa terdapat hubungan atau perbedaan.',

      'Jika tingkat signifikansi ditetapkan sebesar 0.05 dan hasil analisis menunjukkan p-value = 0.02, maka hipotesis nol dapat ditolak pada tingkat signifikansi tersebut.',

      'Jika p-value = 0.30, bukti yang tersedia belum cukup untuk menolak hipotesis nol. Hal ini tidak membuktikan bahwa hubungan tersebut tidak ada.',

      'P-value bukan probabilitas bahwa hipotesis nol benar, bukan ukuran besar hubungan, dan bukan bukti bahwa suatu variabel menyebabkan variabel lainnya.',
    ],

    [
      '11. Memahami Effect Size dan Confidence Interval',

      'Effect size atau ukuran efek menunjukkan seberapa besar hubungan atau perbedaan yang ditemukan. Contohnya koefisien korelasi, selisih rata-rata, odds ratio, dan prevalence ratio.',

      'Confidence interval (CI) menunjukkan ketidakpastian suatu estimasi. Interval yang lebih sempit umumnya menunjukkan estimasi yang lebih presisi.',

      'Contoh: kelompok caregiving tinggi memiliki aktivitas fisik rata-rata 80 menit lebih rendah dibandingkan kelompok caregiving rendah, dengan 95% CI untuk selisih tersebut sebesar 40 sampai 120 menit lebih rendah.',

      'Hasil tersebut memberikan informasi mengenai arah hubungan, besar perbedaan, dan ketidakpastian estimasi.',

      'Jangan hanya melaporkan p-value. Hubungan yang signifikan secara statistik belum tentu cukup besar untuk dianggap penting secara klinis atau kesehatan masyarakat.',
    ],

    [
      '12. Visualisasi dalam Analisis Bivariat',

      'Scatterplot digunakan untuk melihat hubungan antara dua variabel numerik. Setiap titik mewakili satu pengamatan atau peserta.',

      'Boxplot digunakan untuk membandingkan distribusi data numerik antara beberapa kelompok. Grafik ini membantu melihat median, variasi, dan kemungkinan pencilan.',

      'Grouped Bar Chart digunakan untuk membandingkan jumlah atau persentase kategori antar kelompok.',

      'Tabel silang atau contingency table digunakan untuk menampilkan frekuensi dan persentase dari dua variabel kategorik.',

      'Visualisasi sebaiknya dilakukan sebelum pengujian statistik karena grafik dapat memperlihatkan pola nonlinier, pencilan, atau perbedaan distribusi yang tidak terlihat dari satu angka saja.',
    ],

    [
      '13. Keterbatasan Analisis Bivariat',

      'Analisis bivariat umumnya belum mempertimbangkan pengaruh variabel lain. Hubungan yang terlihat dapat dipengaruhi oleh faktor perancu atau confounding.',

      'Misalnya, durasi caregiving yang tinggi terlihat berhubungan dengan aktivitas fisik yang rendah. Namun, usia dan kondisi kesehatan mungkin memengaruhi kedua variabel tersebut.',

      'Hubungan juga dapat dipengaruhi oleh bias seleksi, kesalahan pengukuran, atau variasi acak.',

      'Jika peneliti melakukan banyak pengujian sekaligus, kemungkinan menemukan hasil signifikan secara kebetulan dapat meningkat. Hal ini disebut masalah multiple testing.',

      'Analisis bivariat merupakan langkah penting dalam eksplorasi data, tetapi hasilnya tidak boleh langsung dianggap sebagai bukti sebab-akibat.',
    ],

    [
      '14. Analisis Bivariat dalam Penelitian Gizi',

      'Dalam epidemiologi gizi, analisis bivariat digunakan untuk mempelajari hubungan antara paparan, pola konsumsi makanan, status gizi, aktivitas fisik, dan berbagai outcome kesehatan.',

      'Contoh pertama: hubungan antara asupan energi dalam kilokalori dan indeks massa tubuh menggunakan analisis korelasi.',

      'Contoh kedua: hubungan antara kategori durasi caregiving dan kategori kebiasaan makan menggunakan Chi-square Test.',

      'Contoh ketiga: perbedaan rata-rata aktivitas fisik antara kelompok caregiver dan non-caregiver menggunakan Independent t-test atau metode lain yang sesuai.',

      'Hasil analisis bivariat dapat membantu memahami karakteristik hubungan sebelum melakukan analisis multivariabel. Namun, pemilihan variabel untuk analisis lanjutan tidak boleh hanya berdasarkan p-value bivariat. Pertimbangkan teori, literatur, dan tujuan penelitian.',
    ],
  ],

  example: `
    Studi Kasus: Hubungan Durasi Caregiving dengan
    Aktivitas Fisik Wanita Lanjut Usia

    Seorang peneliti mengumpulkan data dari 100 wanita
    lanjut usia.

    Variabel independen:
    Durasi caregiving (jam per hari).

    Variabel dependen:
    Aktivitas fisik (menit per minggu).

    Contoh data lima peserta:

    Peserta A: 1 jam caregiving, 220 menit aktivitas fisik.
    Peserta B: 2 jam caregiving, 190 menit aktivitas fisik.
    Peserta C: 3 jam caregiving, 150 menit aktivitas fisik.
    Peserta D: 4 jam caregiving, 110 menit aktivitas fisik.
    Peserta E: 5 jam caregiving, 80 menit aktivitas fisik.

    Langkah 1:
    Identifikasi jenis data. Kedua variabel merupakan
    data numerik.

    Langkah 2:
    Buat scatterplot untuk melihat pola hubungan.

    Langkah 3:
    Periksa linearitas, distribusi, dan pencilan.

    Langkah 4:
    Gunakan korelasi Pearson jika sesuai dengan asumsi
    dan bentuk hubungan.

    Langkah 5:
    Misalkan hasil analisis terhadap seluruh 100 peserta
    menghasilkan:

    Pearson correlation (r) = -0.65
    P-value < 0.001
    95% CI = -0.75 sampai -0.52

    Interpretasi:
    Terdapat hubungan negatif antara durasi caregiving
    dan aktivitas fisik.

    Semakin lama durasi caregiving, semakin rendah
    aktivitas fisik yang cenderung ditemukan.

    Kesimpulan:
    Durasi caregiving berasosiasi dengan aktivitas fisik
    wanita lanjut usia. Namun, hasil ini belum membuktikan
    bahwa caregiving menyebabkan penurunan aktivitas fisik.

    Analisis lanjutan diperlukan untuk mempertimbangkan
    usia, kondisi kesehatan, dan faktor perancu lainnya.

    Seluruh angka dalam contoh ini merupakan data simulasi
    untuk tujuan pembelajaran.
  `,

  quiz: {
    question:
      'Seorang peneliti ingin mengetahui hubungan antara durasi caregiving dalam jam per hari dan aktivitas fisik dalam menit per minggu. Kedua variabel berbentuk numerik dan memiliki hubungan linear. Metode analisis manakah yang paling sesuai jika asumsi terpenuhi?',

    options: [
      'Korelasi Pearson',
      'Chi-square Test',
      'Independent t-test',
      'Analisis Univariat',
    ],

    answer: 'Korelasi Pearson',

    explanation:
      'Korelasi Pearson digunakan untuk mengukur arah dan kekuatan hubungan linear antara dua variabel numerik. Chi-square digunakan untuk dua variabel kategorik, sedangkan Independent t-test digunakan untuk membandingkan rata-rata antara dua kelompok independen.',
  },

  glossary: [
    [
      'Bivariate Analysis',
      'Analisis statistik yang mempelajari hubungan atau perbedaan antara dua variabel.',
    ],
    [
      'Univariate Analysis',
      'Analisis yang menggambarkan satu variabel.',
    ],
    [
      'Multivariable Analysis',
      'Analisis yang mempertimbangkan beberapa variabel penjelas terhadap satu outcome.',
    ],
    [
      'Independent Variable',
      'Variabel yang digunakan untuk menjelaskan atau memprediksi outcome.',
    ],
    [
      'Dependent Variable',
      'Variabel hasil yang ingin dipelajari.',
    ],
    [
      'Exposure',
      'Paparan atau faktor yang sedang diteliti hubungannya dengan outcome.',
    ],
    [
      'Outcome',
      'Hasil atau kondisi yang menjadi fokus penelitian.',
    ],
    [
      'Association',
      'Hubungan statistik antara dua variabel.',
    ],
    [
      'Correlation',
      'Ukuran arah dan kekuatan hubungan linear atau monoton antara dua variabel, tergantung metode yang digunakan.',
    ],
    [
      'Pearson Correlation',
      'Metode untuk mengukur hubungan linear antara dua variabel numerik.',
    ],
    [
      'Spearman Correlation',
      'Metode korelasi berdasarkan peringkat untuk mengukur hubungan monoton.',
    ],
    [
      'Chi-square Test',
      'Uji statistik yang dapat digunakan untuk menilai asosiasi antara dua variabel kategorik.',
    ],
    [
      'Independent t-test',
      'Uji statistik untuk membandingkan rata-rata dua kelompok independen.',
    ],
    [
      'ANOVA',
      'Metode statistik untuk membandingkan rata-rata beberapa kelompok.',
    ],
    [
      'P-value',
      'Probabilitas memperoleh hasil statistik setidaknya seekstrem hasil yang diamati jika hipotesis nol dan asumsi model benar.',
    ],
    [
      'Effect Size',
      'Ukuran yang menggambarkan besar hubungan atau perbedaan.',
    ],
    [
      'Confidence Interval',
      'Interval estimasi yang menggambarkan ketidakpastian suatu parameter.',
    ],
    [
      'Confounding',
      'Distorsi hubungan paparan dan outcome akibat pengaruh faktor perancu.',
    ],
    [
      'Multiple Testing',
      'Pengujian beberapa hipotesis yang dapat meningkatkan kemungkinan temuan positif palsu.',
    ],
    [
      'Scatterplot',
      'Grafik titik yang menggambarkan hubungan antara dua variabel numerik.',
    ],
  ],

  takeaways: [
    'Analisis bivariat mempelajari hubungan atau perbedaan antara dua variabel.',
    'Kenali jenis data sebelum memilih metode statistik.',
    'Pearson dan Spearman digunakan untuk analisis korelasi.',
    'Chi-square digunakan untuk menilai asosiasi dua variabel kategorik.',
    'Independent t-test membandingkan rata-rata dua kelompok independen.',
    'ANOVA membandingkan rata-rata beberapa kelompok.',
    'P-value tidak menunjukkan besar atau pentingnya hubungan.',
    'Effect size dan confidence interval penting dalam interpretasi hasil.',
    'Visualisasi membantu memahami pola hubungan antarvariabel.',
    'Asosiasi tidak selalu berarti hubungan sebab-akibat.',
    'Analisis multivariabel dapat digunakan untuk mempertimbangkan faktor perancu.',
    "Analisis bivariat memberi pola kasar dan bahan pemeriksaan, bukan dasar tunggal memilih kovariat atau menilai kausalitas.",
  ],
})