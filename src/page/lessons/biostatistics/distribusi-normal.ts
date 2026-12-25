
import type { StudyLesson } from '../lessonTypes'

// Pengayaan: Ivo Yuliana (2026), Associations of Caregiving Time with Dietary Habits and Lifestyles Among Japanese Adults, tesis S2 Ehime University.
// Angka yang eksplisit dirujuk ke tabel tesis adalah hasil terpublikasi dalam dokumen tersebut; data latihan adalah simulasi, bukan data individual tesis.

const lesson: StudyLesson = {
  topic: 'Distribusi Normal',
  englishTitle: 'Normal Distribution',

  introduction:
    'Distribusi normal adalah salah satu model distribusi probabilitas yang paling penting dalam statistik. Distribusi ini memiliki bentuk menyerupai lonceng, dengan sebagian besar nilai berada di sekitar rata-rata dan semakin sedikit nilai ditemukan ketika menjauh dari rata-rata. Misalnya, tinggi badan dalam kelompok orang dewasa yang memiliki karakteristik serupa dapat mendekati distribusi normal. Distribusi normal membantu peneliti memahami penyebaran data, menentukan posisi relatif suatu nilai, memperkirakan probabilitas, dan memahami asumsi berbagai metode statistik. Namun, tidak semua data dalam penelitian kesehatan dan gizi mengikuti distribusi normal.',

  objectives: [
    'Memahami pengertian distribusi normal.',
    'Mengenali karakteristik kurva berbentuk lonceng.',
    'Memahami hubungan mean, median, dan modus.',
    'Memahami pengaruh mean dan standard deviation terhadap bentuk distribusi.',
    'Menggunakan aturan 68–95–99,7.',
    'Menghitung dan menafsirkan Z-score.',
    'Membedakan distribusi normal dan distribusi miring.',
    'Memahami cara memeriksa asumsi normalitas dalam penelitian.',
    "Memeriksa bentuk distribusi caregiving time, asupan, aktivitas dan residual sebelum memilih analisis.",
  ],

  analogy:
    "Bayangkan tinggi badan siswa di satu kelas. Banyak yang dekat rata-rata, hanya sedikit yang jauh lebih pendek atau lebih tinggi. Jika pola tersebut simetris seperti lonceng, distribusi normal dapat menjadi model yang berguna. Namun tidak semua data berbentuk lonceng.",

  map: [
    'Kumpulkan data numerik',
    'Amati bentuk distribusi',
    'Identifikasi pusat distribusi',
    'Ukur penyebaran data',
    'Pahami aturan 68–95–99,7',
    'Hitung Z-score',
    'Periksa asumsi normalitas',
    'Pilih metode statistik yang sesuai',
  ],

  formula: 'z = (x − μ) ÷ σ',

  sections: [
    {
      title: '1. Apa itu distribusi normal?',
      paragraphs: [
        'Distribusi normal adalah model distribusi probabilitas kontinu yang menggambarkan bagaimana nilai suatu variabel tersebar.',
        'Distribusi ini memiliki bentuk simetris menyerupai lonceng sehingga sering disebut bell curve atau kurva lonceng.',
        'Nilai yang berada di sekitar rata-rata memiliki kepadatan probabilitas lebih tinggi, sedangkan nilai yang jauh dari rata-rata semakin jarang ditemukan.',
        'Distribusi normal merupakan model teoretis. Data nyata tidak harus membentuk kurva lonceng yang sempurna untuk dapat mendekati distribusi normal.',
      ],
    },
    {
      title: '2. Karakteristik distribusi normal',
      paragraphs: [
        'Distribusi normal memiliki satu puncak atau unimodal dan berbentuk simetris terhadap rata-ratanya.',
        'Pada distribusi normal ideal, mean, median, dan modus berada pada titik yang sama di tengah distribusi.',
        'Sebanyak 50% probabilitas berada di sebelah kiri mean dan 50% berada di sebelah kanan mean.',
        'Luas keseluruhan di bawah kurva normal adalah 1 atau 100%. Probabilitas suatu rentang nilai ditentukan berdasarkan luas area di bawah kurva pada rentang tersebut.',
        'Kedua ujung kurva semakin mendekati garis horizontal, tetapi secara matematis tidak pernah benar-benar menyentuhnya.',
      ],
    },
    {
      title: '3. Mean, median, dan modus',
      paragraphs: [
        'Mean adalah rata-rata yang diperoleh dengan menjumlahkan seluruh nilai kemudian membaginya dengan jumlah pengamatan.',
        'Median adalah nilai tengah setelah data diurutkan. Modus adalah nilai atau kategori yang paling sering muncul; pada distribusi kontinu, modus merupakan titik dengan kepadatan tertinggi.',
        'Pada distribusi normal ideal, ketiganya berada pada posisi yang sama karena bentuk distribusinya simetris.',
        'Namun, mean dan median yang hampir sama tidak cukup untuk membuktikan bahwa suatu distribusi mengikuti distribusi normal.',
      ],
    },
    {
      title: '4. Peran mean dalam distribusi normal',
      paragraphs: [
        'Mean atau rata-rata menentukan posisi pusat distribusi normal. Mean populasi biasanya dilambangkan dengan simbol μ atau mu.',
        'Jika mean meningkat sementara standard deviation tetap, seluruh kurva bergeser ke kanan tanpa mengubah bentuknya.',
        'Sebaliknya, jika mean menurun, kurva bergeser ke kiri.',
        'Misalnya, dua kelompok memiliki rata-rata berat badan 50 kg dan 65 kg dengan standard deviation yang sama. Kedua distribusi normal tersebut memiliki bentuk yang sama, tetapi pusatnya berbeda.',
      ],
    },
    {
      title: '5. Peran standard deviation',
      paragraphs: [
        'Standard deviation atau simpangan baku menunjukkan seberapa jauh nilai-nilai data tersebar dari rata-rata. Simpangan baku populasi dilambangkan dengan simbol σ atau sigma.',
        'Standard deviation yang kecil menunjukkan bahwa nilai-nilai cenderung berkumpul dekat rata-rata. Kurva normal menjadi lebih sempit dan tinggi.',
        'Standard deviation yang besar menunjukkan bahwa nilai-nilai lebih menyebar. Kurva normal menjadi lebih lebar dan rendah.',
        'Meskipun bentuk kurva berubah, luas keseluruhan di bawah kurva tetap sama, yaitu 100%.',
        'Dua kelompok dapat memiliki rata-rata yang sama, tetapi penyebaran data yang sangat berbeda.',
      ],
    },
    {
      title: '6. Varians dan standard deviation',
      paragraphs: [
        'Varians merupakan ukuran penyebaran berdasarkan kuadrat penyimpangan nilai dari rata-rata.',
        'Standard deviation diperoleh dengan menghitung akar kuadrat dari varians.',
        'Jika varians suatu distribusi adalah 100, standard deviation-nya adalah akar kuadrat dari 100, yaitu 10.',
        'Standard deviation lebih mudah ditafsirkan karena menggunakan satuan yang sama dengan data asli. Misalnya, jika berat badan diukur dalam kilogram, standard deviation juga menggunakan kilogram.',
        'Varians populasi dilambangkan dengan σ², sedangkan standard deviation populasi dilambangkan dengan σ.',
      ],
    },
    {
      title: '7. Aturan empiris 68–95–99,7',
      paragraphs: [
        'Aturan empiris atau empirical rule menjelaskan proporsi probabilitas yang berada dalam jarak tertentu dari rata-rata pada distribusi normal.',
        'Sekitar 68% nilai berada dalam satu standard deviation di bawah hingga satu standard deviation di atas mean.',
        'Sekitar 95% nilai berada dalam dua standard deviation dari mean.',
        'Sekitar 99,7% nilai berada dalam tiga standard deviation dari mean.',
        'Misalnya, jika berat badan mengikuti distribusi normal dengan mean 60 kg dan SD 5 kg, sekitar 68% berada antara 55 dan 65 kg, sekitar 95% antara 50 dan 70 kg, serta sekitar 99,7% antara 45 dan 75 kg.',
        'Aturan ini berlaku untuk distribusi normal dan tidak boleh langsung diterapkan pada seluruh jenis distribusi.',
      ],
    },
    {
      title: '8. Memahami Z-score',
      paragraphs: [
        'Z-score adalah ukuran yang menunjukkan posisi suatu nilai terhadap rata-rata dalam satuan standard deviation.',
        'Z-score membantu peneliti mengetahui apakah suatu nilai berada di atas, di bawah, atau tepat pada rata-rata distribusi.',
        'Rumus Z-score populasi adalah z = (x − μ) / σ. Simbol x menunjukkan nilai yang diamati, μ menunjukkan mean populasi, dan σ menunjukkan standard deviation populasi.',
        'Jika menggunakan mean dan standard deviation sampel, nilai dapat distandardisasi menggunakan z = (x − x̄) / s.',
        'Z-score positif menunjukkan nilai berada di atas mean, Z-score negatif menunjukkan nilai berada di bawah mean, dan Z-score nol menunjukkan nilai sama dengan mean.',
        'Z-score dapat dihitung pada data yang tidak normal, tetapi interpretasi probabilitas menggunakan distribusi normal hanya tepat jika distribusi acuan sesuai.',
      ],
    },
    {
      title: '9. Contoh perhitungan Z-score',
      paragraphs: [
        'Misalnya, nilai ujian memiliki mean 70 dan standard deviation 10.',
        'Seorang siswa memperoleh nilai 90. Z-score siswa tersebut adalah (90 − 70) / 10 = 2. Artinya, nilai siswa berada dua standard deviation di atas mean.',
        'Siswa lain memperoleh nilai 60. Z-score-nya adalah (60 − 70) / 10 = −1. Artinya, nilai siswa berada satu standard deviation di bawah mean.',
        'Seorang siswa yang memperoleh nilai 70 memiliki Z-score 0 karena nilainya sama dengan mean.',
        'Z-score menggambarkan posisi relatif suatu nilai, bukan secara otomatis menunjukkan bahwa nilai tersebut baik, buruk, sehat, atau tidak sehat.',
      ],
    },
    {
      title: '10. Standard Normal Distribution',
      paragraphs: [
        'Standard normal distribution adalah distribusi normal khusus yang memiliki mean 0 dan standard deviation 1.',
        'Distribusi normal dengan mean dan standard deviation tertentu dapat diubah menjadi distribusi normal standar melalui proses standardisasi.',
        'Standardisasi dilakukan dengan mengurangi setiap nilai dengan mean, kemudian membaginya dengan standard deviation.',
        'Proses ini mengubah satuan pengukuran menjadi satuan standard deviation sehingga posisi relatif nilai dari distribusi yang berbeda dapat dibandingkan.',
        'Standardisasi tidak mengubah distribusi yang awalnya miring menjadi normal. Proses ini hanya mengubah pusat dan skala distribusi.',
      ],
    },
    {
      title: '11. Z-score dan persentil',
      paragraphs: [
        'Persentil menunjukkan posisi suatu nilai berdasarkan proporsi distribusi yang berada di bawah nilai tersebut.',
        'Pada distribusi normal, Z-score 0 berada pada persentil ke-50 karena separuh distribusi berada di bawah mean.',
        'Z-score 1 berada sekitar persentil ke-84,13, sedangkan Z-score 2 berada sekitar persentil ke-97,72.',
        'Z-score −1 berada sekitar persentil ke-15,87 dan Z-score −2 berada sekitar persentil ke-2,28.',
        'Persentil tersebut diperoleh dari distribusi normal standar. Jika distribusi data tidak normal, hubungan antara Z-score dan persentil dapat berbeda.',
      ],
    },
    {
      title: '12. Distribusi normal dan distribusi miring',
      paragraphs: [
        'Tidak semua data memiliki distribusi simetris. Sebagian data memiliki ekor yang lebih panjang pada salah satu sisi distribusi.',
        'Positive skewness atau right-skewed distribution memiliki ekor yang lebih panjang ke kanan. Contohnya dapat ditemukan pada pendapatan, biaya pengobatan, atau durasi aktivitas fisik.',
        'Negative skewness atau left-skewed distribution memiliki ekor yang lebih panjang ke kiri. Contohnya dapat terjadi pada nilai ujian yang sangat mudah sehingga sebagian besar siswa memperoleh nilai tinggi.',
        'Pada distribusi miring, mean dapat tertarik ke arah ekor distribusi. Median sering memberikan gambaran pusat data yang lebih tahan terhadap nilai ekstrem.',
        'Distribusi simetris juga belum tentu normal karena dapat memiliki beberapa puncak atau bentuk ekor yang berbeda.',
      ],
    },
    {
      title: '13. Central Limit Theorem',
      paragraphs: [
        'Central Limit Theorem atau Teorema Limit Pusat menjelaskan bahwa distribusi rata-rata sampel dapat mendekati distribusi normal ketika ukuran sampel meningkat, dengan kondisi tertentu.',
        'Bayangkan sebuah populasi memiliki distribusi yang miring. Peneliti mengambil banyak sampel acak independen dengan ukuran yang sama dan menghitung rata-rata setiap sampel.',
        'Jika ukuran sampel cukup besar dan populasi memiliki varians terbatas, distribusi dari kumpulan rata-rata sampel tersebut dapat mendekati distribusi normal.',
        'Teorema ini tidak berarti data asli berubah menjadi normal ketika jumlah peserta bertambah.',
        'Tidak ada satu ukuran sampel, termasuk angka 30, yang selalu menjamin pendekatan normal memadai untuk semua bentuk distribusi.',
      ],
    },
    {
      title: '14. Standard deviation dan standard error',
      paragraphs: [
        'Standard deviation menggambarkan penyebaran nilai individu dalam suatu distribusi.',
        'Standard error menggambarkan ketidakpastian suatu estimasi akibat variasi pengambilan sampel.',
        'Untuk rata-rata sampel dari pengamatan independen dengan kondisi yang sesuai, standard error dapat diperkirakan menggunakan rumus SE = s / √n.',
        'Misalnya, jika standard deviation berat badan adalah 10 kg dan jumlah peserta 100 orang, standard error mean adalah 10 / √100 = 1 kg.',
        'Standard error yang lebih kecil menunjukkan bahwa estimasi rata-rata lebih presisi, tetapi tidak berarti nilai individu menjadi lebih seragam.',
      ],
    },
    {
      title: '15. Cara memeriksa normalitas data',
      paragraphs: [
        'Histogram dapat digunakan untuk melihat bentuk distribusi, pusat data, penyebaran, dan kemungkinan kemiringan.',
        'Q-Q plot atau Quantile-Quantile Plot membandingkan kuantil data dengan kuantil distribusi normal teoretis. Jika titik-titik mengikuti garis referensi secara cukup dekat, distribusi data mungkin mendekati normal.',
        'Boxplot membantu mengidentifikasi penyebaran, ketidaksimetrisan, dan kemungkinan nilai ekstrem, tetapi tidak dapat membuktikan normalitas secara mandiri.',
        'Shapiro-Wilk Test dapat digunakan untuk mengevaluasi hipotesis bahwa data berasal dari distribusi normal.',
        'Peneliti sebaiknya menggabungkan pemeriksaan grafik, hasil pengujian, ukuran sampel, dan pengetahuan tentang karakteristik variabel.',
      ],
    },
    {
      title: '16. Memahami Shapiro-Wilk Test',
      paragraphs: [
        'Shapiro-Wilk Test merupakan salah satu uji statistik untuk mengevaluasi normalitas.',
        'Hipotesis nol menyatakan bahwa data berasal dari distribusi normal. Hipotesis alternatif menyatakan bahwa distribusi data menyimpang dari normal.',
        'Jika p-value kurang dari tingkat signifikansi yang ditentukan, misalnya 0,05, terdapat bukti terhadap hipotesis normalitas.',
        'Jika p-value lebih besar atau sama dengan 0,05, peneliti gagal menolak hipotesis nol. Hasil ini tidak membuktikan bahwa data pasti normal.',
        'Pada sampel kecil, uji normalitas mungkin kurang mampu mendeteksi penyimpangan. Pada sampel besar, penyimpangan kecil yang tidak terlalu penting dapat menghasilkan p-value signifikan.',
      ],
    },
    {
      title: '17. Normalitas dalam metode statistik',
      paragraphs: [
        'Beberapa metode statistik parametrik menggunakan asumsi normalitas pada komponen tertentu dalam model.',
        'Pada independent samples t-test klasik, asumsi normalitas berkaitan dengan distribusi outcome dalam masing-masing kelompok.',
        'Pada paired t-test, normalitas berkaitan dengan distribusi selisih antara pengukuran berpasangan.',
        'Pada ANOVA dan regresi linear klasik, asumsi normalitas untuk inferensi tertentu berkaitan dengan error model yang biasanya diperiksa melalui residual.',
        'Variabel independen tidak harus mengikuti distribusi normal hanya karena digunakan dalam regresi linear.',
        'Regresi logistik juga tidak mengharuskan outcome biner atau prediktornya mengikuti distribusi normal.',
      ],
    },
    {
      title: '18. Apa yang dilakukan jika data tidak normal?',
      paragraphs: [
        'Data yang tidak normal bukan berarti data tersebut salah atau tidak dapat dianalisis.',
        'Peneliti perlu memahami alasan distribusi tidak normal, misalnya adanya batas alami, banyak nilai nol, kemiringan, kelompok populasi yang berbeda, atau kesalahan pengukuran.',
        'Transformasi logaritma dapat dipertimbangkan untuk beberapa jenis data positif yang miring ke kanan. Namun, transformasi mengubah skala dan interpretasi hasil.',
        'Metode nonparametrik seperti Mann-Whitney U Test, Wilcoxon Signed-Rank Test, dan Kruskal-Wallis dapat dipertimbangkan sesuai desain dan pertanyaan penelitian.',
        'Model statistik lain, seperti regresi Poisson untuk data hitungan atau regresi Gamma untuk beberapa outcome positif yang miring, juga dapat lebih sesuai.',
        'Pemilihan metode harus berdasarkan tujuan penelitian, jenis data, desain, dan asumsi model, bukan hanya berdasarkan satu hasil uji normalitas.',
      ],
    },
    {
      title: "Studi kasus tesis S2 dan pengembangan S3",
      paragraphs: [
        "Dalam tesis Ivo Yuliana (2026), caregiving time diukur dalam jam per minggu, asupan energi dalam kcal/hari dan aktivitas fisik dalam MET·jam/hari (Studi 1, Metode dan Tabel 1–2). Jam caregiving dapat memuat nilai nol pada non-caregiver serta pemusatan atau kemiringan pada jam tertentu. Bentuk distribusi aktual tidak dapat ditentukan hanya dari mean atau kategori tabel. Dokumen tesis tidak menyediakan data individual atau histogram untuk memeriksa normalitas.",
        "Contoh hipotetis: misalkan aktivitas fisik memiliki mean 36 MET·jam/hari dan SD 4 MET·jam/hari, dan model normal sesuai. Nilai 42 memiliki z=(42−36)/4=1,5, yaitu 1,5 SD di atas mean. Sekitar 68% nilai akan berada di 32–40 bila distribusi benar-benar normal. Ini angka simulasi, bukan mean dan SD asli Toon Health Study.",
        "Untuk ANOVA/ANCOVA dan regresi linear, periksa distribusi residual bersyarat pada prediktor, bukan mewajibkan variabel caregiving berdistribusi normal. Outcome biner seperti melewatkan sarapan pada Studi 2 tidak diharapkan normal. Periksa juga ketidaksamaan varians dan pengamatan berpengaruh; bila diperlukan gunakan metode yang sesuai dengan estimand, distribusi, dan struktur data.",
        "Rujukan: WHO Basic Epidemiology (2006), bab 4, hlm. 67–70 (normal, mean, SD dan inferensi); FAO Dietary Assessment (2018), bab 3.6–3.9 (measurement error dan mutu data); tesis, Metode Studi 1–2.",
      ],
      points: [
        "Latihan SAS pada dataset simulasi: lihat histogram dan Q–Q plot aktivitas fisik atau residual dengan PROC UNIVARIATE. Tampilkan distribusi jam caregiving secara terpisah.",
        "Tanya: apakah distribusi jam caregiving yang miring otomatis membatalkan model regresi linear? Tidak. Periksa asumsi model terhadap residual dan bentuk hubungan.",
      ],
    },
  ],

  example:
    'Seorang peneliti mempelajari aktivitas fisik pada wanita lanjut usia. Sebagai ilustrasi, skor aktivitas fisik memiliki mean 150 dan standard deviation 30. Seorang peserta memiliki skor 210 sehingga Z-score-nya adalah (210 − 150) / 30 = 2. Artinya, skor peserta tersebut berada dua standard deviation di atas rata-rata. Jika distribusi skor benar-benar mendekati normal, sekitar 68% nilai berada antara 120 dan 180, sekitar 95% antara 90 dan 210, serta sekitar 99,7% antara 60 dan 240. Namun, peneliti tetap perlu memeriksa distribusi data karena aktivitas fisik dapat memiliki banyak nilai rendah, nilai nol, atau distribusi yang miring ke kanan. Z-score tersebut menggambarkan posisi relatif peserta, bukan penilaian klinis terhadap kesehatannya.',

  takeaways: [
    'Distribusi normal merupakan model probabilitas kontinu berbentuk lonceng.',
    'Distribusi normal ideal bersifat simetris dan memiliki satu puncak.',
    'Mean, median, dan modus berada pada titik yang sama dalam distribusi normal ideal.',
    'Mean menentukan pusat distribusi.',
    'Standard deviation menentukan lebar distribusi.',
    'Aturan 68–95–99,7 menjelaskan probabilitas dalam jarak tertentu dari mean.',
    'Z-score menunjukkan posisi relatif nilai dalam satuan standard deviation.',
    'Distribusi normal standar memiliki mean 0 dan standard deviation 1.',
    'Standardisasi tidak otomatis membuat distribusi menjadi normal.',
    'Central Limit Theorem berkaitan dengan distribusi rata-rata sampel, bukan perubahan bentuk data asli.',
    'Standard deviation berbeda dari standard error.',
    'Histogram, Q-Q plot, dan uji normalitas dapat membantu mengevaluasi distribusi.',
    'Tidak semua variabel harus normal untuk digunakan dalam analisis statistik.',
    'Pemilihan metode statistik harus mempertimbangkan desain dan asumsi model.',
    "Normalitas tidak boleh disimpulkan dari tabel mean saja; bedakan distribusi variabel, distribusi residual, dan distribusi sampling.",
  ],

  quiz: {
    question:
      'Suatu variabel mengikuti distribusi normal dengan mean 100 dan standard deviation 15. Seorang peserta memiliki nilai 130. Berapakah Z-score dan bagaimana interpretasinya?',
    options: [
      'Z-score = 1, berarti satu standard deviation di atas mean.',
      'Z-score = 2, berarti dua standard deviation di atas mean.',
      'Z-score = −2, berarti dua standard deviation di bawah mean.',
      'Z-score = 30, berarti 30 standard deviation di atas mean.',
    ],
    answer:
      'Z-score = 2, berarti dua standard deviation di atas mean.',
    explanation:
      'Z-score dihitung menggunakan rumus z = (x − μ) / σ. Dengan memasukkan nilai yang diketahui, z = (130 − 100) / 15 = 2. Artinya, nilai peserta berada dua standard deviation di atas rata-rata. Pada distribusi normal, posisi tersebut berada sekitar persentil ke-97,72.',
  },

  glossary: [
    {
      term: 'Normal Distribution',
      definition:
        'Distribusi probabilitas kontinu yang simetris dan berbentuk lonceng.',
    },
    {
      term: 'Bell Curve',
      definition:
        'Kurva berbentuk lonceng yang menggambarkan fungsi kepadatan distribusi normal.',
    },
    {
      term: 'Mean (μ)',
      definition:
        'Rata-rata yang menentukan pusat distribusi normal.',
    },
    {
      term: 'Median',
      definition:
        'Nilai tengah yang membagi distribusi menjadi dua bagian berdasarkan probabilitas atau frekuensi.',
    },
    {
      term: 'Mode',
      definition:
        'Nilai yang paling sering muncul atau titik dengan kepadatan tertinggi pada distribusi kontinu.',
    },
    {
      term: 'Variance (σ²)',
      definition:
        'Ukuran penyebaran berdasarkan kuadrat penyimpangan nilai dari rata-rata.',
    },
    {
      term: 'Standard Deviation (σ)',
      definition:
        'Akar kuadrat varians yang menggambarkan penyebaran nilai dalam satuan data asli.',
    },
    {
      term: 'Empirical Rule',
      definition:
        'Aturan 68–95–99,7 yang menggambarkan probabilitas dalam jarak satu, dua, dan tiga standard deviation dari mean distribusi normal.',
    },
    {
      term: 'Z-score',
      definition:
        'Posisi relatif suatu nilai terhadap mean dalam satuan standard deviation.',
    },
    {
      term: 'Standard Normal Distribution',
      definition:
        'Distribusi normal yang memiliki mean 0 dan standard deviation 1.',
    },
    {
      term: 'Standardization',
      definition:
        'Proses mengubah pusat dan skala data menggunakan mean dan standard deviation.',
    },
    {
      term: 'Percentile',
      definition:
        'Nilai batas yang menunjukkan persentase tertentu dari distribusi berada di bawah atau pada nilai tersebut.',
    },
    {
      term: 'Skewness',
      definition:
        'Ukuran atau karakteristik ketidaksimetrisan suatu distribusi.',
    },
    {
      term: 'Central Limit Theorem',
      definition:
        'Teorema yang menjelaskan pendekatan distribusi rata-rata sampel menuju normal ketika ukuran sampel meningkat dengan kondisi tertentu.',
    },
    {
      term: 'Sampling Distribution',
      definition:
        'Distribusi probabilitas suatu statistik yang diperoleh dari kemungkinan pengambilan sampel.',
    },
    {
      term: 'Standard Error',
      definition:
        'Simpangan baku distribusi sampling suatu estimasi.',
    },
    {
      term: 'Histogram',
      definition:
        'Grafik yang menggambarkan distribusi data numerik berdasarkan interval nilai.',
    },
    {
      term: 'Q-Q Plot',
      definition:
        'Grafik yang membandingkan kuantil dua distribusi untuk mengevaluasi kesesuaiannya.',
    },
    {
      term: 'Shapiro-Wilk Test',
      definition:
        'Uji statistik untuk mengevaluasi hipotesis bahwa data berasal dari distribusi normal.',
    },
    {
      term: 'Residual',
      definition:
        'Selisih antara nilai yang diamati dan nilai yang diprediksi oleh model.',
    },
    {
      term: 'Normality Assumption',
      definition:
        'Asumsi bahwa komponen tertentu dalam suatu metode statistik mengikuti distribusi normal.',
    },
    {
      term: 'Data Transformation',
      definition:
        'Proses mengubah skala data menggunakan fungsi matematika untuk tujuan analisis tertentu.',
    },
  ],
}

export default lesson
