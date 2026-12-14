import type { StudyLesson } from '../lessonTypes'

const lesson: StudyLesson = {
  topic: 'ANOVA',
  englishTitle: 'Analysis of Variance (ANOVA)',

  introduction:
    'ANOVA (Analysis of Variance) adalah metode statistik untuk mengetahui apakah rata-rata beberapa kelompok berbeda. ANOVA tidak hanya melihat perbedaan rata-rata, tetapi juga mempertimbangkan seberapa beragam data di dalam setiap kelompok. Metode ini sering digunakan ketika peneliti ingin membandingkan tiga kelompok atau lebih.',

  objectives: [
    'Memahami pengertian dan tujuan ANOVA.',
    'Membedakan ANOVA dan t-test.',
    'Memahami variasi antar dan dalam kelompok.',
    'Memahami statistik F dan p-value.',
    'Mengenali jenis dan asumsi ANOVA.',
    'Memahami post hoc test dan ukuran efek.',
    'Menafsirkan hasil ANOVA dengan benar.',
  ],

  analogy:
    'Bayangkan tiga kelas menggunakan metode belajar berbeda: membaca buku, menonton video, dan praktik langsung. Setelah ujian, rata-rata nilai mereka adalah 60, 75, dan 90. Apakah metode belajar berkaitan dengan perbedaan nilai? Kita perlu melihat bukan hanya rata-rata setiap kelas, tetapi juga seberapa beragam nilai siswa di dalam kelas. ANOVA membantu membandingkan kedua jenis variasi tersebut.',

  map: [
    'Tentukan kelompok',
    'Hitung rata-rata kelompok',
    'Hitung variasi antar kelompok',
    'Hitung variasi dalam kelompok',
    'Hitung statistik F dan p-value',
    'Periksa perbedaan lanjutan',
    'Tafsirkan hasil',
  ],

  formula:
    'F = MS_between / MS_within = (SS_between / df_between) / (SS_within / df_within)',

  sections: [
    {
      title: '1. Apa itu ANOVA dan kapan digunakan?',

      paragraphs: [
        'ANOVA adalah metode untuk menguji apakah seluruh rata-rata populasi kelompok sama. Meskipun namanya Analysis of Variance, tujuan utamanya adalah membandingkan rata-rata menggunakan informasi tentang variasi data.',

        'Misalnya, peneliti ingin membandingkan rata-rata tekanan darah pada kelompok konsumsi garam rendah, sedang, dan tinggi.',

        'Melakukan banyak t-test secara terpisah dapat meningkatkan risiko menemukan hasil signifikan secara kebetulan. ANOVA menyediakan satu pengujian keseluruhan terhadap rata-rata kelompok.',
      ],

      points: [
        'Variabel kelompok: kategorik.',
        'Variabel hasil: numerik.',
        'Dua kelompok: t-test atau ANOVA yang sesuai.',
        'Tiga kelompok atau lebih: ANOVA sering digunakan.',
      ],
    },

    {
      title: '2. Memahami dua jenis variasi',

      paragraphs: [
        'Between-group variation adalah variasi antarkelompok. Ukuran ini menggambarkan seberapa jauh rata-rata setiap kelompok dari rata-rata keseluruhan.',

        'Within-group variation adalah variasi dalam kelompok. Ukuran ini menggambarkan seberapa jauh nilai setiap peserta dari rata-rata kelompoknya sendiri.',

        'Bayangkan kelompok A memiliki nilai 58, 60, dan 62, sedangkan kelompok B memiliki nilai 30, 60, dan 90. Keduanya memiliki rata-rata 60, tetapi kelompok B memiliki variasi yang lebih besar.',

        'Perbedaan rata-rata antarkelompok lebih mudah dideteksi ketika variasi dalam kelompok relatif kecil.',
      ],

      points: [
        'Between: perbedaan rata-rata antar kelompok.',
        'Within: perbedaan nilai antar peserta dalam kelompok.',
        'Mean yang sama belum tentu memiliki variasi yang sama.',
      ],
    },

    {
      title: '3. Hipotesis dalam ANOVA',

      paragraphs: [
        'Hipotesis nol (H₀) menyatakan bahwa seluruh rata-rata populasi kelompok sama.',

        'Hipotesis alternatif (H₁) menyatakan bahwa setidaknya terdapat satu pasangan kelompok dengan rata-rata populasi yang berbeda.',

        'Jika H₀ ditolak, kita belum dapat mengetahui kelompok mana yang berbeda hanya berdasarkan hasil ANOVA.',
      ],

      points: [
        'H₀: μ₁ = μ₂ = μ₃.',
        'H₁: tidak semua rata-rata populasi sama.',
        'P-value < 0,05: tolak H₀ pada alpha 0,05.',
        'P-value ≥ 0,05: gagal menolak H₀.',
      ],
    },

    {
      title: '4. Statistik F dan cara menghitungnya',

      paragraphs: [
        'Statistik F membandingkan mean square antarkelompok dengan mean square dalam kelompok.',

        'Sum of Squares (SS) adalah jumlah kuadrat penyimpangan yang digunakan untuk mengukur variasi. Mean Square (MS) diperoleh dengan membagi SS dengan derajat kebebasan (df).',

        'Jika F mendekati 1, kedua mean square relatif serupa. Jika F jauh lebih besar dari 1, variasi antarkelompok relatif lebih besar.',

        'Nilai F kemudian dibandingkan dengan distribusi F untuk memperoleh p-value. Tidak ada satu batas F yang berlaku untuk semua penelitian.',
      ],

      points: [
        'SS_between: jumlah kuadrat antarkelompok.',
        'SS_within: jumlah kuadrat dalam kelompok.',
        'df_between = k − 1.',
        'df_within = N − k.',
        'MS = SS / df.',
        'F = MS_between / MS_within.',
        'k adalah jumlah kelompok dan N adalah total peserta.',
      ],
    },

    {
      title: '5. Jenis-jenis ANOVA',

      paragraphs: [
        'One-way ANOVA digunakan ketika terdapat satu faktor pengelompokan, misalnya tiga kategori durasi caregiving.',

        'Two-way ANOVA digunakan ketika terdapat dua faktor, misalnya kategori caregiving dan kelompok usia. Metode ini juga dapat mempelajari interaksi kedua faktor.',

        'Repeated Measures ANOVA digunakan ketika peserta yang sama diukur beberapa kali.',

        'ANCOVA digunakan untuk membandingkan rata-rata kelompok dengan mempertimbangkan kovariat, seperti usia.',
      ],

      points: [
        'One-way: satu faktor.',
        'Two-way: dua faktor.',
        'Repeated Measures: pengukuran berulang.',
        'ANCOVA: mempertimbangkan kovariat.',
      ],
    },

    {
      title: '6. Asumsi dan alternatif ANOVA',

      paragraphs: [
        'ANOVA klasik untuk kelompok independen mengasumsikan bahwa pengamatan antar peserta independen, residual kurang lebih berdistribusi normal, dan varians populasi kelompok relatif sama.',

        'Peneliti juga perlu memeriksa nilai ekstrem karena dapat memengaruhi rata-rata dan variasi.',

        'Jika varians kelompok berbeda, Welch ANOVA dapat dipertimbangkan. Jika pendekatan berbasis peringkat lebih sesuai, Kruskal-Wallis dapat menjadi alternatif, tetapi tidak secara langsung menguji kesamaan mean.',
      ],

      points: [
        'Independensi pengamatan.',
        'Normalitas residual.',
        'Homogenitas varians.',
        'Pemeriksaan outlier.',
        'Welch ANOVA untuk varians yang berbeda.',
      ],
    },

    {
      title: '7. Post Hoc Test',

      paragraphs: [
        'ANOVA memberikan informasi apakah terdapat bukti bahwa rata-rata kelompok tidak semuanya sama, tetapi tidak langsung menunjukkan pasangan kelompok yang berbeda.',

        'Misalnya, terdapat kelompok A, B, dan C. Perbedaan mungkin terjadi antara A dan B, A dan C, atau B dan C.',

        'Post hoc test membantu memeriksa pasangan tersebut dengan mempertimbangkan risiko kesalahan akibat pengujian berganda.',
      ],

      points: [
        'Tukey HSD: membandingkan seluruh pasangan kelompok.',
        'Bonferroni atau Holm: penyesuaian pengujian berganda.',
        'Games-Howell: perbandingan ketika varians berbeda.',
        'Dunnett: membandingkan kelompok dengan kontrol.',
      ],
    },

    {
      title: '8. Effect Size dan interpretasi hasil',

      paragraphs: [
        'P-value menunjukkan bukti statistik terhadap hipotesis nol, tetapi tidak menunjukkan seberapa besar perbedaan antarkelompok.',

        'Effect size membantu menggambarkan besarnya perbedaan. Salah satu ukuran yang digunakan dalam one-way ANOVA adalah eta-squared (η²).',

        'Eta-squared sebesar 0,20 berarti sekitar 20% variasi outcome dalam sampel berkaitan dengan pengelompokan.',

        'Hasil ANOVA sebaiknya dilaporkan bersama mean, SD, statistik F, derajat kebebasan, p-value, dan ukuran efek. Hasil signifikan tidak otomatis membuktikan hubungan sebab-akibat.',
      ],

      points: [
        'η² = SS_between / SS_total.',
        'SS_total = SS_between + SS_within.',
        'Nilai η² berada antara 0 dan 1.',
        'Signifikansi statistik berbeda dari kepentingan praktis.',
      ],
    },
  ],

  example:
    'Seorang peneliti membandingkan aktivitas fisik perempuan lanjut usia berdasarkan durasi caregiving rendah, sedang, dan tinggi. Rata-rata aktivitas fisik ketiga kelompok adalah 210, 160, dan 100 menit per minggu. Peneliti menggunakan one-way ANOVA. Jika p-value adalah 0,003, terdapat bukti bahwa tidak semua rata-rata populasi kelompok sama. Post hoc test dapat membantu mengetahui pasangan kelompok yang berbeda. Namun, usia dan kondisi kesehatan mungkin menjadi faktor perancu sehingga hasil tersebut tidak membuktikan hubungan sebab-akibat.',

  takeaways: [
    'ANOVA digunakan untuk membandingkan rata-rata kelompok.',
    'ANOVA membandingkan variasi antar dan dalam kelompok.',
    'Statistik F digunakan untuk memperoleh p-value.',
    'Hasil signifikan tidak berarti seluruh kelompok berbeda.',
    'Post hoc test membantu memeriksa pasangan kelompok.',
    'Effect size menggambarkan besarnya perbedaan.',
    'ANOVA tidak otomatis membuktikan sebab-akibat.',
  ],

  quiz: {
    question:
      'Hasil ANOVA terhadap tiga kelompok menunjukkan p-value = 0,003. Apa kesimpulan yang tepat?',

    options: [
      'Semua kelompok pasti berbeda satu sama lain.',
      'Terdapat bukti bahwa tidak semua rata-rata populasi sama.',
      'Variabel kelompok pasti menyebabkan perubahan outcome.',
      'Seluruh rata-rata populasi terbukti sama.',
    ],

    answer:
      'Terdapat bukti bahwa tidak semua rata-rata populasi sama.',

    explanation:
      'P-value lebih kecil dari alpha 0,05 sehingga H₀ ditolak. Namun, diperlukan perbandingan lanjutan untuk mengetahui pasangan kelompok yang berbeda.',
  },

  glossary: [
    {
      term: 'ANOVA',
      definition:
        'Metode statistik untuk menguji kesamaan rata-rata beberapa kelompok.',
    },
    {
      term: 'Between-group Variation',
      definition:
        'Variasi yang berkaitan dengan perbedaan rata-rata antarkelompok.',
    },
    {
      term: 'Within-group Variation',
      definition:
        'Variasi nilai peserta terhadap rata-rata kelompoknya sendiri.',
    },
    {
      term: 'Sum of Squares (SS)',
      definition:
        'Jumlah kuadrat penyimpangan nilai.',
    },
    {
      term: 'Mean Square (MS)',
      definition:
        'Jumlah kuadrat penyimpangan dibagi derajat kebebasan.',
    },
    {
      term: 'Degrees of Freedom (df)',
      definition:
        'Derajat kebebasan yang digunakan dalam perhitungan statistik.',
    },
    {
      term: 'F-statistic',
      definition:
        'Perbandingan mean square antarkelompok dan dalam kelompok.',
    },
    {
      term: 'P-value',
      definition:
        'Peluang memperoleh statistik uji setidaknya seekstrem hasil observasi jika H₀ dan asumsi uji benar.',
    },
    {
      term: 'Homogeneity of Variance',
      definition:
        'Kondisi ketika varians populasi kelompok sama.',
    },
    {
      term: 'Post Hoc Test',
      definition:
        'Pengujian lanjutan untuk memeriksa perbedaan spesifik antarkelompok.',
    },
    {
      term: 'Effect Size',
      definition:
        'Ukuran besarnya perbedaan atau hubungan statistik.',
    },
    {
      term: 'Eta-squared (η²)',
      definition:
        'Proporsi variasi outcome dalam sampel yang berkaitan dengan pengelompokan.',
    },
  ],
}

export default lesson