import type { StudyLesson } from '../lessonTypes'

// Pengayaan: Ivo Yuliana (2026), Associations of Caregiving Time with Dietary Habits and Lifestyles Among Japanese Adults, tesis S2 Ehime University.
// Angka yang eksplisit dirujuk ke tabel tesis adalah hasil terpublikasi dalam dokumen tersebut; data latihan adalah simulasi, bukan data individual tesis.

const lesson: StudyLesson = {
  topic: 'Analisis Multivariabel',
  englishTitle: 'Multivariable Analysis',

  introduction:
    'Analisis multivariabel adalah metode statistik untuk mempelajari hubungan beberapa variabel dengan satu variabel hasil (outcome). Dalam kehidupan nyata, suatu kondisi biasanya berkaitan dengan banyak faktor. Misalnya, tekanan darah seseorang dapat berkaitan dengan usia, pola makan, berat badan, dan aktivitas fisik. Analisis multivariabel membantu memahami hubungan tersebut dengan mempertimbangkan beberapa faktor secara bersamaan.',

  objectives: [
    'Memahami tujuan analisis multivariabel.',
    'Membedakan univariat, bivariat, multivariabel, dan multivariat.',
    'Memahami hubungan outcome dan prediktor.',
    'Memahami crude dan adjusted analysis.',
    'Memahami peran faktor perancu.',
    'Memilih variabel dan metode analisis yang sesuai.',
    'Mengenali overfitting dan multikolinearitas.',
    'Menafsirkan hasil analisis dengan benar.',
    "Menginterpretasikan penyesuaian model tesis dan merancang analisis yang mengukur estimand S3 secara eksplisit.",
  ],

  analogy:
    "Nilai ujian dipengaruhi banyak hal: jam belajar, pengetahuan awal, dan tidur. Membandingkan hanya satu faktor bisa menyesatkan. Model multivariabel melihat beberapa prediktor terhadap satu outcome.",

  map: [
    'Tentukan pertanyaan penelitian',
    'Tentukan outcome (Y)',
    'Tentukan prediktor (X)',
    'Identifikasi faktor perancu',
    'Pilih model statistik',
    'Lakukan penyesuaian',
    'Periksa dan tafsirkan hasil',
  ],

  formula: 'Y = β₀ + β₁X₁ + β₂X₂ + ... + βₖXₖ + ε',

  sections: [
    {
      title: '1. Apa itu analisis multivariabel?',

      paragraphs: [
        'Multi berarti banyak. Analisis multivariabel menggunakan beberapa variabel prediktor untuk mempelajari satu outcome.',

        'Misalnya, peneliti ingin mengetahui hubungan aktivitas fisik dengan tekanan darah. Namun, tekanan darah juga berkaitan dengan usia, konsumsi garam, dan berat badan.',

        'Dengan analisis multivariabel, peneliti dapat mempelajari hubungan aktivitas fisik dengan tekanan darah sambil mempertimbangkan faktor lain yang dimasukkan ke dalam model.',
      ],

      points: [
        'Outcome (Y): hasil yang ingin dipelajari.',
        'Prediktor (X): variabel yang digunakan untuk menjelaskan outcome.',
        'Kovariat: variabel tambahan dalam model.',
        'Tujuan: mempelajari asosiasi atau membuat prediksi.',
      ],
    },

    {
      title: '2. Perbedaan jenis analisis',

      paragraphs: [
        'Jenis analisis dapat dibedakan berdasarkan jumlah variabel dan outcome yang dipelajari.',

        'Multivariabel dan multivariat terdengar mirip, tetapi secara teknis memiliki arti yang berbeda. Multivariabel memiliki satu outcome dengan beberapa prediktor, sedangkan multivariat menganalisis beberapa outcome secara bersama-sama.',
      ],

      points: [
        'Univariat: menghitung rata-rata berat badan.',
        'Bivariat: hubungan aktivitas fisik dengan berat badan.',
        'Multivariabel: hubungan aktivitas fisik, usia, dan asupan energi dengan berat badan.',
        'Multivariat: menganalisis berat badan dan tekanan darah sebagai beberapa outcome secara bersama-sama.',
      ],
    },

    {
      title: '3. Memahami model regresi multivariabel',

      paragraphs: [
        'Regresi adalah metode yang digunakan untuk menggambarkan hubungan antara outcome dan prediktor melalui persamaan matematika.',

        'Misalnya, model nilai ujian adalah Y = 20 + 5X₁ + 3X₂. X₁ adalah jam belajar dan X₂ adalah jam tidur.',

        'Jika seorang siswa belajar selama 4 jam dan tidur selama 8 jam, nilai yang diprediksi adalah 20 + (5 × 4) + (3 × 8) = 64.',

        'Koefisien 5 berarti tambahan satu jam belajar berkaitan dengan nilai yang lebih tinggi sebesar 5 poin ketika durasi tidur tetap sama. Model tersebut merupakan ilustrasi, bukan aturan pasti tentang nilai ujian.',
      ],

      points: [
        'Y: outcome atau nilai hasil.',
        'X₁, X₂: variabel prediktor.',
        'β₀: intercept atau konstanta.',
        'β₁, β₂: koefisien regresi.',
        'ε: bagian variasi yang tidak dijelaskan model.',
        'Prediksi tidak selalu sama dengan hasil sebenarnya.',
      ],
    },

    {
      title: '4. Crude dan Adjusted Analysis',

      paragraphs: [
        'Crude analysis adalah analisis hubungan antara prediktor utama dan outcome tanpa penyesuaian terhadap variabel tambahan.',

        'Adjusted analysis adalah analisis yang mempertimbangkan variabel lain dalam model.',

        'Dalam contoh hipotetis (bukan hasil tesis), tambahan satu jam caregiving per hari awalnya berkaitan dengan aktivitas fisik yang lebih rendah sebesar 25 menit per minggu.',

        'Setelah mempertimbangkan usia dan kondisi kesehatan awal, hubungan tersebut menjadi 15 menit per minggu lebih rendah.',

        'Perubahan ini menunjukkan bahwa hasil estimasi dapat dipengaruhi oleh variabel yang dipertimbangkan. Namun, penyesuaian tidak menjamin seluruh bias telah dihilangkan.',
      ],

      points: [
        'Crude coefficient: −25 menit.',
        'Adjusted coefficient: −15 menit.',
        'Crude: tanpa penyesuaian tambahan.',
        'Adjusted: dengan penyesuaian tambahan.',
        'Hasil adjusted dapat lebih besar, lebih kecil, atau hampir sama.',
      ],
    },

    {
      title: '5. Faktor perancu dan pemilihan variabel',

      paragraphs: [
        'Confounder atau faktor perancu adalah faktor yang dapat membuat hubungan antara paparan dan outcome terlihat berbeda dari hubungan yang ingin dipelajari.',

        'Bayangkan orang yang membawa payung lebih sering memiliki pakaian basah. Payung belum tentu menyebabkan pakaian basah. Hujan dapat menyebabkan keduanya.',

        'Dalam penelitian caregiving, usia dan kondisi kesehatan awal mungkin berkaitan dengan durasi caregiving sekaligus aktivitas fisik.',

        'Namun, tidak semua variabel harus dimasukkan ke dalam model. Menyesuaikan variabel yang salah justru dapat menimbulkan bias.',
      ],

      points: [
        'Confounder: faktor yang dapat merancukan hubungan.',
        'Mediator: variabel pada jalur sebab-akibat.',
        'Collider: variabel yang merupakan akibat dari dua atau lebih variabel.',
        'Pemilihan kovariat harus berdasarkan pertanyaan dan pengetahuan ilmiah.',
        'Jangan memilih variabel hanya berdasarkan p-value.',
      ],
    },

    {
      title: '6. Jenis analisis multivariabel',

      paragraphs: [
        'Metode statistik dipilih berdasarkan jenis outcome dan tujuan penelitian.',

        'Jika outcome berupa angka seperti tekanan darah, regresi linear dapat digunakan. Jika outcome berupa kondisi ya atau tidak, regresi logistik dapat digunakan.',

        'Setiap metode memiliki asumsi dan cara membaca hasil yang berbeda.',
      ],

      points: [
        'Linear Regression: tekanan darah atau berat badan.',
        'Logistic Regression: diabetes, ya atau tidak.',
        'Ordinal Logistic Regression: tingkat kepuasan rendah, sedang, tinggi.',
        'Poisson Regression: jumlah kejadian atau kunjungan.',
        'Cox Regression: waktu hingga terjadinya suatu kejadian.',
      ],
    },

    {
      title: '7. Masalah yang sering terjadi',

      paragraphs: [
        'Overfitting terjadi ketika model terlalu mengikuti data awal, termasuk pola yang muncul secara kebetulan. Akibatnya, model mungkin bekerja buruk pada data baru.',

        'Overfitting seperti siswa yang menghafal jawaban latihan tanpa memahami materi. Ia dapat menjawab soal lama, tetapi kesulitan menghadapi soal baru.',

        'Multikolinearitas terjadi ketika beberapa prediktor memiliki hubungan linear yang sangat kuat. Contohnya, memasukkan tinggi badan dalam meter dan sentimeter sebagai dua prediktor berbeda.',

        'Multikolinearitas dapat membuat koefisien regresi tidak stabil dan sulit ditafsirkan.',
      ],

      points: [
        'Overfitting: model terlalu mengikuti data awal.',
        'Multikolinearitas: prediktor membawa informasi yang sangat mirip.',
        'VIF membantu memeriksa multikolinearitas.',
        'Periksa data hilang, outlier, dan residual.',
        'Sesuaikan kompleksitas model dengan jumlah informasi.',
        'Lakukan validasi untuk model prediksi.',
      ],
    },

    {
      title: '8. Cara menafsirkan hasil',

      paragraphs: [
        'Dalam regresi linear tanpa interaksi, koefisien menunjukkan perubahan rata-rata outcome yang berkaitan dengan kenaikan satu satuan prediktor ketika prediktor lain tetap sama.',

        'Misalnya, koefisien caregiving sebesar −15 berarti tambahan satu jam caregiving per hari berkaitan dengan aktivitas fisik yang lebih rendah sebesar 15 menit per minggu, pada nilai kovariat lain yang sama.',

        'Confidence interval membantu menunjukkan ketidakpastian koefisien. P-value membantu menilai bukti terhadap hipotesis nol.',

        'Pada regresi logistik, koefisien berada pada skala log odds dan sering diubah menjadi odds ratio.',

        'Hasil adjusted tidak otomatis membuktikan hubungan sebab-akibat. Peneliti tetap harus mempertimbangkan desain penelitian, bias, dan kualitas pengukuran.',
      ],

      points: [
        'Koefisien positif: outcome cenderung lebih tinggi.',
        'Koefisien negatif: outcome cenderung lebih rendah.',
        'Koefisien nol: tidak ada perubahan pada skala model.',
        'Laporkan koefisien, confidence interval, dan satuannya.',
        'Jelaskan variabel yang dimasukkan ke dalam model.',
        'Bedakan asosiasi dari sebab-akibat.',
      ],
    },
    {
      title: "Studi kasus tesis S2 dan pengembangan S3",
      paragraphs: [
        "Tesis Ivo Yuliana (2026) menggunakan ANCOVA untuk mean atau proporsi tersesuaikan dan regresi linear untuk p tren, menggunakan SAS 9.4. Uraian Metode menyebut penyesuaian usia, sedangkan judul tabel tertentu menyebut usia dan jenis kelamin. Studi 1 hanya perempuan; Studi 2 melaporkan strata laki-laki dan perempuan. Verifikasi kode SAS asli, coding kategori, sampel analisis dan model yang benar sebelum menyatakan spesifikasi persisnya.",
        "Model ilustratif ANCOVA untuk aktivitas fisik: activity = β0 + β1 I(care_group=<7) + β2 I(care_group=≥7) + β3 age + ε. Dengan non-caregiver sebagai acuan, β2 menaksir selisih mean bersyarat menurut asumsi model; mean tersesuaikan dapat dihitung dengan prosedur yang didefinisikan. Model ini merupakan contoh pembelajaran, bukan program persis yang dinyatakan digunakan dalam tesis.",
        "Usulan S3 yang terhubung dengan modul metodologi: pada dewasa bebas kebiasaan melewatkan sarapan di awal, estimasi risk ratio 12 bulan bagi caregiving orang tua ≥21 jam/minggu versus non-caregiver. Pilih perancu berdasarkan kerangka kausal dan keadaan baseline; model log-link/modified Poisson dengan SE robust dapat dipertimbangkan untuk outcome biner dengan follow-up lengkap dan model yang sesuai. Regresi logistik menghasilkan odds ratio, bukan otomatis risk ratio. Untuk follow-up bervariasi atau data hilang, pertimbangkan estimand dan metode waktu-ke-kejadian atau strategi missing data yang sesuai.",
        "Laporkan model kasar dan tersesuaikan, n tiap analisis, kontras/CI, asumsi dan sensitivitas. Jangan memilih kovariat hanya dari p-value atau mengendalikan mediator/collider tanpa alasan. Rujukan: WHO (2006), bab 3, hlm. 55–57 dan bab 4, hlm. 75–80; tesis, Metode–Diskusi, Tabel 1–4. Pendekatan modern adalah pengayaan S3.",
      ],
      points: [
        "Latihan SAS: tulis model ANCOVA simulasi dengan CLASS care_group; MODEL activity = care_group age; LSMEANS care_group / PDIFF CL; hasilnya harus diberi label simulasi.",
        "Latihan telaah: pada model biner jelaskan perbedaan mean tersesuaikan, prevalence ratio, risk ratio dan odds ratio; jangan memanggil semuanya RR.",
      ],
    },
  ],

  example:
    'Seorang peneliti ingin mengetahui hubungan durasi caregiving dengan aktivitas fisik perempuan lanjut usia. Outcome adalah aktivitas fisik dalam menit per minggu. Prediktor utama adalah durasi caregiving dalam jam per hari. Analisis crude menghasilkan koefisien −25. Setelah mempertimbangkan usia dan kondisi kesehatan awal, koefisien menjadi −15. Artinya, tambahan satu jam caregiving per hari berkaitan dengan rata-rata aktivitas fisik yang lebih rendah sebesar 15 menit per minggu pada nilai kovariat lain yang sama. Hasil hipotetis tersebut belum membuktikan hubungan sebab-akibat.',

  takeaways: [
    'Analisis multivariabel menggunakan beberapa prediktor untuk satu outcome.',
    'Crude analysis tidak menyesuaikan variabel tambahan.',
    'Adjusted analysis mempertimbangkan variabel lain.',
    'Tidak semua variabel perlu dimasukkan ke dalam model.',
    'Jenis outcome menentukan metode statistik yang sesuai.',
    'Overfitting dan multikolinearitas perlu diperhatikan.',
    'Koefisien harus dibaca bersama satuan dan ketidakpastiannya.',
    'Asosiasi tidak otomatis berarti sebab-akibat.',
    "Penyesuaian tidak menghapus seluruh perancu dan tidak otomatis mengubah temuan potong lintang menjadi hubungan kausal.",
  ],

  quiz: {
    question:
      'Peneliti mempelajari aktivitas fisik menggunakan durasi caregiving, usia, dan kondisi kesehatan sebagai prediktor. Jenis analisis apakah yang digunakan?',

    options: [
      'Analisis univariat',
      'Analisis bivariat',
      'Analisis multivariabel',
      'Analisis multivariat',
    ],

    answer: 'Analisis multivariabel',

    explanation:
      'Terdapat satu outcome, yaitu aktivitas fisik, dan beberapa prediktor, yaitu durasi caregiving, usia, dan kondisi kesehatan.',
  },

  glossary: [
    {
      term: 'Multivariable Analysis',
      definition:
        'Analisis satu outcome menggunakan beberapa prediktor.',
    },
    {
      term: 'Multivariate Analysis',
      definition:
        'Analisis beberapa outcome secara bersama-sama.',
    },
    {
      term: 'Outcome',
      definition:
        'Variabel hasil yang ingin dipelajari.',
    },
    {
      term: 'Predictor',
      definition:
        'Variabel yang digunakan untuk menjelaskan atau memprediksi outcome.',
    },
    {
      term: 'Coefficient',
      definition:
        'Ukuran hubungan prediktor dengan outcome pada skala model.',
    },
    {
      term: 'Intercept',
      definition:
        'Nilai prediksi ketika prediktor bernilai nol atau berada pada kategori acuan.',
    },
    {
      term: 'Crude Estimate',
      definition:
        'Estimasi tanpa penyesuaian variabel tambahan.',
    },
    {
      term: 'Adjusted Estimate',
      definition:
        'Estimasi setelah mempertimbangkan variabel lain dalam model.',
    },
    {
      term: 'Confounder',
      definition:
        'Faktor yang dapat merancukan hubungan paparan dan outcome.',
    },
    {
      term: 'Mediator',
      definition:
        'Variabel yang berada pada jalur sebab-akibat.',
    },
    {
      term: 'Collider',
      definition:
        'Variabel yang merupakan akibat dari dua atau lebih variabel lain.',
    },
    {
      term: 'Overfitting',
      definition:
        'Kondisi ketika model terlalu mengikuti pola data awal.',
    },
    {
      term: 'Multicollinearity',
      definition:
        'Hubungan linear yang kuat antara beberapa prediktor.',
    },
    {
      term: 'VIF',
      definition:
        'Ukuran peningkatan varians koefisien akibat hubungan linear antar prediktor.',
    },
    {
      term: 'Residual',
      definition:
        'Selisih antara nilai sebenarnya dan nilai prediksi.',
    },
  ],
}

export default lesson