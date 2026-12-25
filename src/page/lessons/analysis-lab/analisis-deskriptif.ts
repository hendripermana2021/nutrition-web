import { createStudyLesson } from '../createStudyLesson'

export default createStudyLesson({
  topic: 'Analisis Deskriptif',
  englishTitle: 'Descriptive Analysis',

  introduction:
    'Analisis deskriptif adalah metode statistik yang digunakan untuk menggambarkan, merangkum, dan menyajikan data agar lebih mudah dipahami. Bayangkan seorang peneliti memiliki data dari 1.000 peserta. Membaca seluruh data satu per satu tentu sangat sulit. Dengan analisis deskriptif, peneliti dapat mengetahui rata-rata usia, berat badan, persentase peserta dengan pola makan sehat, hingga variasi aktivitas fisik. Analisis deskriptif merupakan salah satu langkah awal dalam penelitian untuk memahami karakteristik peserta, distribusi data, dan kemungkinan masalah sebelum melakukan analisis statistik yang lebih lanjut.',

  objectives: [
    'Memahami pengertian dan tujuan analisis deskriptif.',
    'Membedakan statistik deskriptif dan statistik inferensial.',
    'Mengenali jenis data dalam penelitian.',
    'Memahami mean, median, modus, dan ukuran penyebaran data.',
    'Memilih statistik deskriptif sesuai jenis dan distribusi data.',
    'Menghitung frekuensi dan persentase.',
    'Memilih tabel dan grafik yang sesuai.',
    'Memahami pentingnya denominator dan missing data.',
    'Melakukan analisis deskriptif menggunakan SAS.',
    'Menyusun tabel karakteristik peserta penelitian.',
    'Menafsirkan hasil analisis tanpa membuat klaim berlebihan.',
    "Menyusun Table 1 dengan N valid, mean/SD atau median dan ukuran sebaran, serta persentase dengan denominator jelas.",
  ],

  analogy:
    "Dari 19 peserta, melihat satu per satu memerlukan waktu. Seperti merangkum nilai ujian: rata-rata memberi gambaran pusat, median menunjukkan titik tengah, SD memberi tahu variasi, dan N menjelaskan berapa nilai benar-benar terisi. Ringkasan tidak menjelaskan penyebab perbedaannya.",

  map: [
    'Kumpulkan dan periksa data',
    'Identifikasi jenis variabel',
    'Periksa missing data dan pencilan',
    'Periksa bentuk distribusi',
    'Pilih ukuran pemusatan data',
    'Pilih ukuran penyebaran data',
    'Hitung frekuensi dan persentase',
    'Buat tabel dan grafik',
    'Interpretasikan hasil',
    'Laporkan karakteristik peserta',
  ],

  formula: `/* =====================================
   RUMUS DASAR STATISTIK DESKRIPTIF
   ===================================== */

/*
1. Mean
   Mean = Jumlah seluruh nilai / Jumlah data

2. Persentase
   Persentase = (Frekuensi / Denominator) * 100

3. Range
   Range = Nilai maksimum - Nilai minimum

4. Varians sampel
   s^2 = Sum((xi - mean)^2) / (n - 1)

5. Standard Deviation
   SD = Akar kuadrat varians

6. Interquartile Range
   IQR = Q3 - Q1

7. Persentase Missing
   Missing (%) = (Jumlah missing / Jumlah yang seharusnya tersedia) * 100
*/


/* 1. Memeriksa struktur dataset */

proc contents data=work.data;
run;


/* 2. Statistik deskriptif variabel numerik */

proc means data=work.data
  n nmiss mean std median min max q1 q3 qrange;
  var usia berat_badan bmi
      caregiving_hours physical_activity;
run;


/* 3. Frekuensi dan persentase data kategorik */

proc freq data=work.data;
  tables dietary_habit
         caregiving_group
         health_status / missing;
run;


/* 4. Statistik deskriptif berdasarkan kelompok */

proc means data=work.data
  n nmiss mean std median q1 q3;
  class caregiving_group;
  var usia bmi physical_activity;
run;


/* 5. Tabel silang antar kelompok */

proc freq data=work.data;
  tables caregiving_group*dietary_habit / missing;
run;


/* 6. Memeriksa distribusi dan normalitas */

proc univariate data=work.data normal;
  var physical_activity;
  histogram physical_activity / normal;
  qqplot physical_activity / normal(mu=est sigma=est);
run;


/* 7. Histogram */

proc sgplot data=work.data;
  histogram physical_activity;
  density physical_activity / type=kernel;
  xaxis label="Physical Activity (minutes/week)";
run;


/* 8. Boxplot berdasarkan kelompok */

proc sgplot data=work.data;
  vbox physical_activity / category=caregiving_group;
  yaxis label="Physical Activity (minutes/week)";
run;


/* 9. Bar Chart */

proc sgplot data=work.data;
  vbar dietary_habit / stat=freq;
  yaxis label="Number of Participants";
run;


/* 10. Menyimpan hasil statistik deskriptif */

proc means data=work.data noprint;
  var physical_activity;

  output out=work.summary
    n=sample_size
    nmiss=missing_count
    mean=mean_activity
    std=sd_activity
    median=median_activity
    q1=first_quartile
    q3=third_quartile;
run;

proc print data=work.summary;
run;`,

  sections: [
    [
      "Jembatan ke tesis S2: mengenali karakteristik peserta",
      "Studi 1 mencakup 514 perempuan ≥60 tahun; kategori caregiving 0, positif <7, dan ≥7 jam/minggu. Tabel karakteristik dan outcome harus mengidentifikasi kelompok, satuan, ukuran sampel, dan metode estimasi.",
      "WHO Basic Epidemiology bab 4 membahas ringkasan numerik dan kategorik, tabel, grafik dan variasi. FAO Dietary Assessment §3.6–3.9: distribusi asupan dari FFQ tetap dapat mengandung misreporting; nilai rata-rata tidak membuktikan pengukuran tanpa kesalahan.",
      "Deskripsi kasar: mean/SD untuk pusat dan variasi, median/IQR ketika distribusi miring sesuai tujuan, n (%) untuk kategori. Untuk data hilang, laporkan denominator masing-masing variabel. Mean kasar bukan age-adjusted mean ANCOVA yang dilaporkan tesis.",
      "Bedakan MET·jam/hari (ukuran volume aktivitas fisik) dengan menit olahraga atau kcal; definisi dan unit harus sama ketika membandingkan kelompok."
    ],
    [
      "Lab terpadu 4 — Table 1 data simulasi",
      "Jalankan PROC MEANS serta PROC FREQ pada care_clean (bagian 4). Total: mean usia 69,32 tahun (SD 4,19; N=19); median durasi caregiving 4 jam/minggu (mean 6,47; SD 8,09; N=17); mean aktivitas 35,83 MET·jam/hari (SD 2,01; N=18).",
      "Kategori 0: 6 peserta, mean aktivitas 35,33 (SD 1,63; N=6); kategori 1: 5 peserta, mean 34,80 (SD 1,92; N=5); kategori 2: 6 peserta, mean 37,60 (SD 2,07; N=5; NMISS=1). Kategori missing 2 orang; total peserta 19.",
      "Sarapan: pada kategori 0, 2/5 atau 40% dari peserta dengan jawaban valid melewatkan sarapan; kategori 1 2/5 (40%); kategori 2 3/6 (50%). Dua peserta tanpa kategori tidak masuk tabel silang.",
      "Latihan: mengapa kelompok 2 berjumlah enam tetapi N aktivitas lima? Satu outcome aktivitas missing. Jangan mengubah denominator menjadi enam saat menghitung mean aktivitas."
    ],
    [
      '1. Apa itu Analisis Deskriptif?',

      'Analisis deskriptif adalah proses mengubah kumpulan data mentah menjadi informasi yang lebih sederhana, terorganisasi, dan mudah dipahami.',

      'Misalnya, seorang peneliti mengumpulkan data usia, berat badan, tinggi badan, kebiasaan makan, dan aktivitas fisik dari 200 peserta.',

      'Daripada membaca 200 baris data satu per satu, peneliti dapat menghitung rata-rata usia, median aktivitas fisik, persentase peserta dengan pola makan sehat, serta jumlah peserta dengan obesitas.',

      'Analisis deskriptif membantu menjawab pertanyaan seperti: siapa peserta penelitian, bagaimana karakteristik mereka, bagaimana distribusi datanya, dan apakah terdapat nilai yang tidak biasa.',

      'Analisis deskriptif tidak secara langsung membuktikan hubungan sebab-akibat.',
    ],

    [
      '2. Statistik Deskriptif dan Statistik Inferensial',

      'Statistik deskriptif (Descriptive Statistics) digunakan untuk menggambarkan data yang telah dikumpulkan.',

      'Contoh: rata-rata usia dari 200 peserta penelitian adalah 68 tahun dan 40% peserta memiliki aktivitas fisik rendah.',

      'Statistik inferensial (Inferential Statistics) digunakan untuk menarik kesimpulan mengenai populasi berdasarkan informasi dari sampel dengan mempertimbangkan ketidakpastian.',

      'Contohnya adalah memperkirakan rata-rata aktivitas fisik populasi wanita lanjut usia atau menguji hubungan antara durasi caregiving dan aktivitas fisik.',

      'Sederhananya, statistik deskriptif menjawab apa yang terlihat dalam data, sedangkan statistik inferensial membantu memperkirakan apa yang mungkin berlaku pada populasi.',

      'Generalisasi ke populasi tetap bergantung pada metode sampling, desain penelitian, nonrespons, dan asumsi statistik.',
    ],

    [
      '3. Mengenali Jenis Data',

      'Pemilihan statistik deskriptif harus dimulai dengan mengenali jenis data. Tidak semua variabel dapat diringkas menggunakan metode yang sama.',

      'Data numerik kontinu adalah data angka yang dapat memiliki nilai pecahan, seperti berat badan, tinggi badan, tekanan darah, dan asupan energi.',

      'Data numerik diskrit adalah data angka yang biasanya berasal dari hasil penghitungan, seperti jumlah anak, jumlah kunjungan rumah sakit, dan jumlah makanan yang dikonsumsi.',

      'Data nominal adalah data kategorik tanpa urutan tertentu, seperti golongan darah, status pernikahan, dan jenis pekerjaan.',

      'Data ordinal adalah data kategorik yang memiliki urutan, seperti tingkat pendidikan, tingkat aktivitas fisik rendah, sedang, dan tinggi.',

      'Data biner adalah data kategorik yang hanya memiliki dua kategori, seperti ya dan tidak, sakit dan tidak sakit, atau caregiver dan non-caregiver.',

      'Data numerik biasanya diringkas menggunakan mean, median, dan ukuran penyebaran. Data kategorik biasanya diringkas menggunakan frekuensi dan persentase.',
    ],

    [
      '4. Ukuran Pemusatan Data (Central Tendency)',

      'Ukuran pemusatan data digunakan untuk mengetahui nilai yang dapat menggambarkan bagian tengah atau pusat suatu kumpulan data.',

      'Tiga ukuran pemusatan yang paling umum adalah mean, median, dan modus.',

      'Bayangkan lima peserta memiliki durasi olahraga sebesar 10, 20, 20, 30, dan 120 menit.',

      'Mean adalah 40 menit, median adalah 20 menit, dan modus adalah 20 menit.',

      'Ketiga ukuran tersebut memberikan informasi yang berbeda. Mean mempertimbangkan seluruh nilai, median menunjukkan posisi tengah, sedangkan modus menunjukkan nilai yang paling sering muncul.',

      'Pemilihan ukuran pemusatan bergantung pada jenis data dan bentuk distribusinya.',
    ],

    [
      '5. Mean (Rata-rata)',

      'Mean adalah jumlah seluruh nilai dibagi dengan jumlah pengamatan yang tersedia.',

      'Contoh: lima peserta memiliki berat badan 50, 55, 60, 65, dan 70 kilogram.',

      'Mean = (50 + 55 + 60 + 65 + 70) / 5 = 60 kilogram.',

      'Mean menggunakan informasi dari seluruh nilai sehingga berguna untuk menggambarkan pusat data numerik.',

      'Namun, mean sangat dipengaruhi oleh nilai ekstrem. Misalnya, data pendapatan sebesar 2, 3, 3, 4, dan 100 juta rupiah memiliki mean sebesar 22.4 juta rupiah.',

      'Meskipun rata-ratanya 22.4 juta, sebagian besar orang sebenarnya memiliki pendapatan di bawah 5 juta rupiah.',

      'Mean biasanya mudah diinterpretasikan ketika distribusi cukup simetris dan tidak didominasi oleh nilai ekstrem.',
    ],

    [
      '6. Median (Nilai Tengah)',

      'Median adalah nilai tengah setelah seluruh data diurutkan dari nilai terkecil hingga terbesar.',

      'Contoh data dengan jumlah ganjil: 10, 20, 30, 40, dan 50. Median adalah 30 karena berada tepat di tengah.',

      'Contoh data dengan jumlah genap: 10, 20, 30, dan 40. Median adalah (20 + 30) / 2 = 25.',

      'Median lebih tahan terhadap nilai ekstrem dibandingkan mean.',

      'Contoh: pendapatan 2, 3, 3, 4, dan 100 juta rupiah memiliki median sebesar 3 juta rupiah.',

      'Median sering digunakan untuk data yang distribusinya miring, seperti pendapatan, durasi caregiving, lama rawat inap, dan durasi aktivitas fisik.',
    ],

    [
      '7. Mode (Modus)',

      'Modus adalah nilai atau kategori yang paling sering muncul dalam suatu kumpulan data.',

      'Contoh: data jumlah konsumsi buah per hari adalah 1, 2, 2, 2, 3, dan 4. Modusnya adalah 2.',

      'Modus juga dapat digunakan untuk data kategorik. Misalnya, dari 100 peserta, 20 memiliki aktivitas fisik rendah, 50 sedang, dan 30 tinggi. Modusnya adalah kategori sedang.',

      'Suatu dataset dapat memiliki lebih dari satu modus apabila beberapa nilai memiliki frekuensi tertinggi yang sama.',

      'Modus berguna untuk mengetahui kategori atau nilai yang paling umum ditemukan.',
    ],

    [
      '8. Ukuran Penyebaran Data (Dispersion)',

      'Ukuran penyebaran menunjukkan seberapa jauh nilai-nilai data tersebar dari pusatnya.',

      'Dua kelompok dapat memiliki mean yang sama, tetapi memiliki penyebaran yang sangat berbeda.',

      'Kelompok A memiliki nilai 48, 49, 50, 51, dan 52.',

      'Kelompok B memiliki nilai 10, 30, 50, 70, dan 90.',

      'Kedua kelompok memiliki mean sebesar 50, tetapi kelompok B memiliki variasi yang jauh lebih besar.',

      'Ukuran penyebaran yang umum digunakan adalah range, variance, standard deviation, dan interquartile range.',

      'Ukuran pemusatan dan penyebaran sebaiknya disajikan bersama agar pembaca memahami pusat sekaligus variasi data.',
    ],

    [
      '9. Minimum, Maximum, dan Range',

      'Minimum adalah nilai terkecil dalam dataset, sedangkan maximum adalah nilai terbesar.',

      'Range atau rentang adalah selisih antara nilai maksimum dan minimum.',

      'Contoh: data usia peserta adalah 60, 65, 70, 75, dan 80 tahun.',

      'Minimum = 60 tahun. Maximum = 80 tahun. Range = 80 - 60 = 20 tahun.',

      'Range mudah dihitung dan memberikan gambaran mengenai batas data yang diamati.',

      'Namun, range hanya menggunakan dua nilai sehingga sangat dipengaruhi oleh pencilan dan tidak menggambarkan penyebaran seluruh data.',
    ],

    [
      '10. Variance (Varians)',

      'Varians mengukur seberapa besar penyebaran data berdasarkan kuadrat jarak setiap nilai dari mean.',

      'Semakin besar perbedaan antar nilai, semakin besar variansnya.',

      'Untuk menghitung varians sampel, tentukan mean, hitung selisih setiap nilai terhadap mean, kuadratkan setiap selisih, jumlahkan hasilnya, kemudian bagi dengan n - 1.',

      'Contoh: data 2, 4, dan 6 memiliki mean sebesar 4.',

      'Selisih dari mean adalah -2, 0, dan 2. Setelah dikuadratkan menjadi 4, 0, dan 4.',

      'Varians sampel = (4 + 0 + 4) / (3 - 1) = 4.',

      'Varians penting dalam berbagai metode statistik, tetapi satuannya berbentuk kuadrat sehingga tidak selalu mudah diinterpretasikan secara langsung.',
    ],

    [
      '11. Standard Deviation (Simpangan Baku)',

      'Standard deviation atau SD adalah ukuran penyebaran yang diperoleh dari akar kuadrat varians.',

      'SD menggambarkan seberapa tersebar nilai-nilai data di sekitar mean.',

      'SD kecil menunjukkan bahwa nilai-nilai relatif berdekatan dengan mean. SD besar menunjukkan bahwa nilai-nilai lebih tersebar.',

      'Contoh: kelompok A memiliki rata-rata berat badan 60 kg dengan SD 2 kg, sedangkan kelompok B memiliki rata-rata berat badan 60 kg dengan SD 15 kg.',

      'Kedua kelompok memiliki rata-rata yang sama, tetapi berat badan kelompok B lebih bervariasi.',

      'SD memiliki satuan yang sama dengan data asli. Jika berat badan diukur dalam kilogram, SD juga memiliki satuan kilogram.',

      'SD berbeda dengan standard error. SD menggambarkan variasi antar pengamatan, sedangkan standard error menggambarkan ketidakpastian suatu estimasi, misalnya mean.',
    ],

    [
      '12. Quartile (Kuartil)',

      'Kuartil adalah nilai yang membagi data yang telah diurutkan menjadi empat bagian berdasarkan posisi.',

      'Q1 atau kuartil pertama merupakan persentil ke-25. Sekitar 25% data berada pada atau di bawah nilai tersebut.',

      'Q2 atau kuartil kedua merupakan persentil ke-50, yaitu median.',

      'Q3 atau kuartil ketiga merupakan persentil ke-75. Sekitar 75% data berada pada atau di bawah nilai tersebut.',

      'Misalnya, distribusi aktivitas fisik memiliki Q1 sebesar 60 menit, Q2 sebesar 120 menit, dan Q3 sebesar 180 menit per minggu.',

      'Sekitar separuh bagian tengah data berada di antara 60 dan 180 menit per minggu.',

      'Cara menghitung kuartil dapat sedikit berbeda antar perangkat lunak, terutama pada dataset kecil.',
    ],

    [
      '13. Interquartile Range (IQR)',

      'Interquartile Range atau IQR adalah selisih antara kuartil ketiga dan kuartil pertama.',

      'Rumusnya adalah IQR = Q3 - Q1.',

      'Contoh: Q1 aktivitas fisik adalah 60 menit dan Q3 adalah 180 menit per minggu.',

      'IQR = 180 - 60 = 120 menit per minggu.',

      'IQR menggambarkan lebar penyebaran sekitar 50% bagian tengah data.',

      'IQR lebih tahan terhadap nilai ekstrem dibandingkan range dan standard deviation.',

      'Median dan IQR sering digunakan bersama untuk menggambarkan data dengan distribusi miring.',

      'Dalam laporan penelitian, peneliti sering menampilkan Median (Q1–Q3), misalnya 120 (60–180) menit per minggu. Nilai IQR sebagai selisihnya adalah 120 menit.',
    ],

    [
      '14. Frequency (Frekuensi)',

      'Frekuensi adalah jumlah pengamatan yang termasuk dalam suatu nilai atau kategori tertentu.',

      'Contoh: dari 100 peserta penelitian, terdapat 30 peserta dengan aktivitas fisik rendah, 50 peserta dengan aktivitas fisik sedang, dan 20 peserta dengan aktivitas fisik tinggi.',

      'Angka 30, 50, dan 20 merupakan frekuensi masing-masing kategori.',

      'Frekuensi membantu peneliti memahami komposisi peserta dan menemukan kategori yang paling umum.',

      'Frequency Table atau tabel frekuensi biasanya menampilkan nama kategori, jumlah pengamatan, dan persentasenya.',

      'Dalam SAS, tabel frekuensi dapat dibuat menggunakan PROC FREQ.',
    ],

    [
      '15. Percentage (Persentase)',

      'Persentase menunjukkan proporsi suatu kategori dalam bentuk bagian per seratus.',

      'Rumus persentase adalah frekuensi dibagi denominator, kemudian dikalikan 100%.',

      'Contoh: dari 200 peserta, terdapat 80 peserta dengan pola makan sehat.',

      'Persentase pola makan sehat = (80 / 200) × 100% = 40%.',

      'Persentase memudahkan perbandingan antara kelompok dengan jumlah peserta yang berbeda.',

      'Misalnya, kelompok A memiliki 30 peserta aktif dari 50 peserta, sedangkan kelompok B memiliki 40 peserta aktif dari 100 peserta.',

      'Meskipun kelompok B memiliki jumlah peserta aktif lebih banyak, persentase peserta aktif kelompok A lebih tinggi, yaitu 60% dibandingkan 40%.',

      'Persentase harus selalu disertai denominator yang jelas agar tidak menyesatkan.',
    ],

    [
      '16. Denominator dan Missing Data',

      'Denominator adalah jumlah pengamatan yang digunakan sebagai penyebut dalam suatu perhitungan.',

      'Misalnya, penelitian memiliki 200 peserta, tetapi hanya 180 peserta yang menjawab pertanyaan mengenai kebiasaan makan.',

      'Dari 180 peserta tersebut, terdapat 108 peserta dengan pola makan sehat.',

      'Jika denominator adalah peserta yang menjawab, persentasenya adalah 108 / 180 × 100% = 60%.',

      'Jika denominator adalah seluruh peserta, maka 108 / 200 × 100% = 54%. Angka ini menunjukkan persentase seluruh peserta yang diketahui memiliki pola makan sehat, bukan prevalensi pola makan sehat yang pasti pada seluruh sampel.',

      'Kedua persentase menjawab pertanyaan yang berbeda. Peneliti harus menjelaskan denominator yang digunakan.',

      'Missing data tidak boleh dianggap sebagai nilai nol atau secara otomatis dimasukkan ke kategori tidak sehat.',

      'Dalam laporan penelitian, tampilkan jumlah data tersedia, jumlah data hilang, serta denominator yang digunakan.',
    ],

    [
      '17. Bentuk Distribusi Data',

      'Distribusi data menggambarkan bagaimana nilai-nilai tersebar, termasuk bagian yang paling sering muncul, bentuk penyebaran, dan nilai ekstrem.',

      'Distribusi simetris memiliki bentuk yang relatif seimbang antara sisi kiri dan kanan.',

      'Distribusi normal adalah salah satu jenis distribusi simetris yang berbentuk seperti lonceng. Pada distribusi normal ideal, mean, median, dan modus berada pada posisi yang sama.',

      'Distribusi miring ke kanan (Right-skewed) memiliki ekor panjang menuju nilai yang lebih besar. Mean sering lebih tinggi daripada median.',

      'Contohnya adalah durasi caregiving ketika sebagian besar peserta merawat anggota keluarga selama beberapa jam, tetapi sebagian kecil melakukannya dalam waktu sangat lama.',

      'Distribusi miring ke kiri (Left-skewed) memiliki ekor panjang menuju nilai yang lebih kecil. Mean sering lebih rendah daripada median.',

      'Distribusi bimodal memiliki dua puncak yang dapat menunjukkan adanya dua kelompok atau pola yang berbeda dalam data.',

      'Memahami distribusi membantu peneliti memilih statistik deskriptif yang sesuai.',
    ],

    [
      '18. Pemeriksaan Normalitas',

      'Pemeriksaan normalitas bertujuan menilai apakah distribusi data mendekati distribusi normal.',

      'Histogram membantu melihat bentuk distribusi secara visual.',

      'Q-Q Plot membandingkan kuantil data dengan kuantil yang diharapkan dari distribusi normal. Titik yang relatif mengikuti garis menunjukkan bahwa distribusi cukup mendekati normal.',

      'Shapiro-Wilk Test merupakan salah satu uji statistik untuk menilai penyimpangan dari distribusi normal.',

      'Jika p-value lebih kecil dari tingkat signifikansi yang ditentukan, terdapat bukti bahwa distribusi menyimpang dari normalitas.',

      'Jika p-value lebih besar, hal tersebut tidak membuktikan bahwa data pasti berdistribusi normal.',

      'Pada sampel besar, penyimpangan kecil dapat menghasilkan hasil signifikan. Pada sampel kecil, uji normalitas mungkin sulit mendeteksi penyimpangan.',

      'Oleh karena itu, gunakan grafik, ukuran sampel, pencilan, dan konteks penelitian bersama-sama. Pemilihan mean atau median tidak seharusnya hanya ditentukan oleh p-value uji normalitas.',
    ],

    [
      '19. Memilih Statistik Deskriptif yang Tepat',

      'Data numerik dengan distribusi cukup simetris umumnya dapat disajikan menggunakan Mean dan Standard Deviation.',

      'Contoh: usia peserta = 68.5 ± 5.2 tahun, dengan 5.2 merupakan SD.',

      'Data numerik dengan distribusi sangat miring atau banyak nilai ekstrem sering lebih informatif jika disajikan menggunakan Median dan Q1–Q3.',

      'Contoh: durasi caregiving = 3 (1–6) jam per hari.',

      'Data nominal, ordinal, dan biner biasanya disajikan menggunakan frekuensi dan persentase.',

      'Contoh: peserta dengan pola makan sehat = 108 (60%).',

      'Tidak ada aturan mutlak bahwa mean hanya boleh digunakan pada data normal. Mean dan median menggambarkan karakteristik yang berbeda dan dapat disajikan bersama jika membantu menjawab tujuan penelitian.',

      'Selalu tampilkan satuan, jumlah pengamatan, dan informasi missing yang relevan.',
    ],

    [
      '20. Outlier (Pencilan)',

      'Outlier adalah pengamatan yang memiliki nilai jauh berbeda dibandingkan sebagian besar pengamatan lainnya.',

      'Contoh: data berat badan peserta adalah 50, 55, 60, 65, dan 250 kilogram. Nilai 250 kilogram perlu diperiksa karena sangat berbeda dari nilai lainnya.',

      'Pencilan dapat terjadi karena kesalahan input, kesalahan pengukuran, atau memang merupakan nilai ekstrem yang benar-benar dimiliki peserta.',

      'Salah satu cara mendeteksi kemungkinan pencilan adalah aturan 1.5 × IQR.',

      'Batas bawah = Q1 - 1.5 × IQR.',

      'Batas atas = Q3 + 1.5 × IQR.',

      'Nilai di luar batas tersebut dapat ditandai sebagai kemungkinan pencilan untuk diperiksa lebih lanjut.',

      'Jangan langsung menghapus pencilan. Periksa sumber data, satuan pengukuran, kemungkinan kesalahan, dan relevansinya terhadap penelitian.',

      'Jika nilai tersebut valid, peneliti dapat mempertahankannya dan mempertimbangkan metode statistik yang lebih tahan terhadap nilai ekstrem.',
    ],

    [
      '21. Histogram',

      'Histogram adalah grafik yang digunakan untuk menggambarkan distribusi data numerik.',

      'Data dibagi menjadi beberapa interval nilai. Tinggi batang pada histogram frekuensi menunjukkan jumlah pengamatan dalam setiap interval.',

      'Contoh: usia peserta dibagi menjadi interval 60–64 tahun, 65–69 tahun, 70–74 tahun, dan 75–79 tahun.',

      'Histogram membantu melihat apakah data berbentuk simetris, miring, memiliki beberapa puncak, atau mengandung nilai ekstrem.',

      'Lebar interval atau bin width dapat memengaruhi bentuk histogram. Interval yang terlalu besar dapat menyembunyikan pola, sedangkan interval terlalu kecil dapat membuat grafik sulit dibaca.',

      'Histogram berbeda dengan bar chart. Histogram menggambarkan interval numerik, sedangkan bar chart menggambarkan kategori.',
    ],

    [
      '22. Boxplot',

      'Boxplot adalah grafik yang menggambarkan pusat, penyebaran, dan kemungkinan pencilan dalam data numerik.',

      'Bagian bawah kotak menunjukkan Q1, garis di tengah kotak menunjukkan median, dan bagian atas kotak menunjukkan Q3.',

      'Panjang kotak menggambarkan IQR atau penyebaran sekitar 50% bagian tengah data.',

      'Garis yang memanjang dari kotak disebut whisker. Pada boxplot Tukey, whisker mencapai nilai terjauh yang masih berada dalam batas 1.5 × IQR.',

      'Titik di luar whisker biasanya menunjukkan kemungkinan pencilan.',

      'Boxplot sangat berguna untuk membandingkan distribusi aktivitas fisik antara kelompok caregiving rendah, sedang, dan tinggi.',

      'Boxplot tidak selalu menunjukkan seluruh bentuk distribusi sehingga dapat dilengkapi dengan histogram atau grafik titik.',
    ],

    [
      '23. Bar Chart dan Pie Chart',

      'Bar chart adalah grafik batang yang digunakan untuk membandingkan frekuensi atau persentase antar kategori.',

      'Contoh: membandingkan jumlah peserta dengan pola makan sehat, sedang, dan tidak sehat.',

      'Pie chart adalah grafik lingkaran yang menunjukkan proporsi setiap kategori terhadap keseluruhan.',

      'Pie chart dapat digunakan jika jumlah kategori sedikit, tidak saling tumpang tindih, dan mencakup keseluruhan data yang sedang diringkas.',

      'Bar chart biasanya lebih mudah digunakan untuk membandingkan kategori yang memiliki persentase hampir sama.',

      'Grafik harus memiliki judul, label kategori, satuan, dan denominator yang jelas. Sumbu batang umumnya dimulai dari nol agar perbandingan tidak menyesatkan.',
    ],

    [
      '24. Analisis Deskriptif Berdasarkan Kelompok',

      'Analisis deskriptif tidak hanya digunakan untuk menggambarkan seluruh peserta, tetapi juga dapat digunakan untuk menggambarkan karakteristik masing-masing kelompok.',

      'Contoh: peserta dibagi menjadi kelompok caregiving rendah dan caregiving tinggi.',

      'Peneliti menghitung rata-rata usia, median aktivitas fisik, rata-rata BMI, dan persentase pola makan sehat pada masing-masing kelompok.',

      'Hasil tersebut membantu peneliti melihat pola perbedaan awal antara kelompok.',

      'Misalnya, kelompok caregiving tinggi memiliki median aktivitas fisik 90 menit per minggu, sedangkan kelompok caregiving rendah memiliki median 150 menit per minggu.',

      'Perbedaan deskriptif tersebut belum membuktikan bahwa caregiving menyebabkan penurunan aktivitas fisik atau bahwa perbedaan tersebut berlaku pada populasi.',

      'Analisis bivariat dan multivariabel dapat digunakan selanjutnya sesuai pertanyaan dan desain penelitian.',
    ],

    [
      '25. Table 1: Karakteristik Peserta Penelitian',

      'Table 1 atau Baseline Characteristics Table merupakan tabel yang sering ditemukan pada artikel ilmiah bidang epidemiologi, kesehatan, dan gizi.',

      'Tujuannya adalah memberikan gambaran mengenai karakteristik peserta yang termasuk dalam penelitian.',

      'Variabel yang biasanya disajikan meliputi usia, jenis kelamin, pendidikan, pendapatan, BMI, status kesehatan, paparan utama, dan karakteristik lain yang relevan.',

      'Data numerik dapat ditampilkan sebagai Mean (SD) atau Median (Q1–Q3). Data kategorik biasanya ditampilkan sebagai n (%).',

      'Table 1 dapat menyajikan seluruh sampel sekaligus membandingkan karakteristik berdasarkan kelompok paparan.',

      'Jumlah peserta, satuan pengukuran, denominator, dan missing data harus dijelaskan.',

      'Table 1 bukan bukti efektivitas intervensi atau hubungan sebab-akibat. Penggunaan p-value dalam Table 1 bergantung pada desain dan tujuan penelitian, dan tidak selalu diperlukan.',
    ],

    [
      '26. Unit Analisis dan Pembobotan',

      'Unit analisis adalah satuan yang menjadi dasar pengamatan, misalnya individu, keluarga, sekolah, rumah sakit, atau wilayah.',

      'Dalam penelitian aktivitas fisik, satu peserta mungkin memiliki tujuh catatan aktivitas harian. Tujuh catatan tersebut bukan berarti terdapat tujuh peserta yang berbeda.',

      'Jika penelitian melibatkan 100 peserta dengan tujuh pengukuran per peserta, terdapat 700 pengamatan, tetapi hanya 100 individu.',

      'Peneliti harus menentukan apakah ringkasan menggambarkan individu, hari pengamatan, atau unit lainnya.',

      'Pada survei dengan desain sampling kompleks, pembobotan dapat diperlukan agar estimasi lebih sesuai dengan populasi sasaran.',

      'Struktur data berulang, klaster, dan bobot sampling perlu dipertimbangkan terutama ketika menghitung ketidakpastian atau melakukan inferensi.',
    ],

    [
      '27. Analisis Deskriptif Menggunakan SAS',

      'PROC CONTENTS digunakan untuk memeriksa struktur dataset, nama variabel, tipe data, dan informasi dataset.',

      'PROC MEANS digunakan untuk menghitung mean, standard deviation, median, minimum, maximum, kuartil, dan jumlah missing pada variabel numerik.',

      'PROC FREQ digunakan untuk menghitung frekuensi, persentase, dan tabel silang pada variabel kategorik.',

      'PROC UNIVARIATE digunakan untuk memeriksa distribusi data secara lebih mendalam, termasuk normalitas, skewness, dan nilai ekstrem.',

      'PROC SGPLOT digunakan untuk membuat visualisasi seperti histogram, boxplot, bar chart, dan scatterplot.',

      'CLASS digunakan untuk menghasilkan ringkasan berdasarkan kategori kelompok, sedangkan VAR digunakan untuk menentukan variabel numerik yang akan dianalisis.',

      'Sebelum membaca hasil SAS, pastikan bahwa kode missing, satuan pengukuran, dan kategori variabel telah diperiksa dengan benar.',
    ],

    [
      '28. Kesalahan Umum dalam Analisis Deskriptif',

      'Menggunakan mean untuk seluruh variabel tanpa mempertimbangkan jenis dan bentuk distribusi data.',

      'Melaporkan rata-rata tanpa ukuran penyebaran seperti SD atau IQR.',

      'Menghitung persentase tanpa menjelaskan denominator.',

      'Menganggap missing data sebagai nilai nol.',

      'Menghapus pencilan tanpa memeriksa apakah nilai tersebut merupakan kesalahan atau pengamatan yang valid.',

      'Menganggap jumlah pengamatan berulang sama dengan jumlah peserta.',

      'Menggunakan grafik dengan sumbu atau kategori yang menyesatkan.',

      'Melaporkan terlalu banyak angka desimal yang tidak sesuai dengan ketelitian pengukuran.',

      'Menganggap perbedaan deskriptif sebagai bukti hubungan sebab-akibat.',

      'Menggeneralisasi karakteristik sampel kepada seluruh populasi tanpa mempertimbangkan metode sampling dan kemungkinan bias.',
    ],
  ],

  example: `
    STUDI KASUS

    Hubungan Durasi Caregiving dengan Kebiasaan Makan
    dan Aktivitas Fisik pada Wanita Lanjut Usia.


    1. TUJUAN PENELITIAN

    Seorang peneliti mengumpulkan data dari 200 wanita
    lanjut usia untuk mengetahui hubungan antara durasi
    caregiving, kebiasaan makan, dan aktivitas fisik.

    Sebelum melakukan analisis hubungan, peneliti
    melakukan analisis deskriptif untuk memahami
    karakteristik peserta.


    2. IDENTIFIKASI VARIABEL

    Usia:
    Numerik, satuan tahun.

    BMI:
    Numerik, satuan kg/m2.

    Durasi caregiving:
    Numerik, satuan jam per hari.

    Aktivitas fisik:
    Numerik, satuan menit per minggu.

    Kebiasaan makan:
    Kategorik, sehat atau tidak sehat.

    Kondisi kesehatan:
    Kategorik, memiliki penyakit kronis atau tidak.


    3. PEMERIKSAAN MISSING DATA

    Total peserta = 200

    Usia:
    Tersedia = 200
    Missing = 0

    BMI:
    Tersedia = 195
    Missing = 5

    Durasi caregiving:
    Tersedia = 200
    Missing = 0

    Aktivitas fisik:
    Tersedia = 180
    Missing = 20

    Kebiasaan makan:
    Tersedia = 190
    Missing = 10

    Kondisi kesehatan:
    Tersedia = 200
    Missing = 0


    4. PEMERIKSAAN DISTRIBUSI

    Usia:
    Distribusi cukup simetris.

    BMI:
    Distribusi cukup simetris.

    Durasi caregiving:
    Distribusi miring ke kanan.

    Aktivitas fisik:
    Distribusi miring ke kanan.


    5. PEMILIHAN STATISTIK

    Usia dan BMI:
    Mean dan Standard Deviation.

    Durasi caregiving dan aktivitas fisik:
    Median dan Q1–Q3.

    Kebiasaan makan dan kondisi kesehatan:
    Frekuensi dan persentase.


    6. HASIL ANALISIS DESKRIPTIF

    Usia:
    Mean = 68.5 tahun
    SD = 5.2 tahun
    N = 200

    BMI:
    Mean = 23.8 kg/m2
    SD = 3.6 kg/m2
    N = 195

    Durasi caregiving:
    Median = 3 jam/hari
    Q1 = 1 jam/hari
    Q3 = 6 jam/hari
    N = 200

    Aktivitas fisik:
    Median = 120 menit/minggu
    Q1 = 60 menit/minggu
    Q3 = 180 menit/minggu
    N = 180

    Kebiasaan makan:
    Sehat = 114 peserta (60%)
    Tidak sehat = 76 peserta (40%)
    N = 190

    Kondisi kesehatan:
    Memiliki penyakit kronis = 90 peserta (45%)
    Tidak memiliki penyakit kronis = 110 peserta (55%)
    N = 200


    7. ANALISIS BERDASARKAN KELOMPOK

    Untuk ilustrasi, peserta dibagi menjadi dua kelompok
    berdasarkan durasi caregiving.

    Caregiving rendah:
    Kurang dari 3 jam per hari.

    Caregiving tinggi:
    3 jam per hari atau lebih.

    Kelompok caregiving rendah:
    Total peserta = 90
    Data aktivitas fisik tersedia = 85
    Median aktivitas fisik = 150 menit/minggu
    Q1–Q3 = 90–210 menit/minggu

    Kelompok caregiving tinggi:
    Total peserta = 110
    Data aktivitas fisik tersedia = 95
    Median aktivitas fisik = 90 menit/minggu
    Q1–Q3 = 30–150 menit/minggu


    8. INTERPRETASI

    Rata-rata usia peserta adalah 68.5 tahun dengan
    simpangan baku sebesar 5.2 tahun.

    Median durasi caregiving adalah 3 jam per hari,
    dengan sekitar separuh bagian tengah data berada
    antara 1 dan 6 jam per hari.

    Sebanyak 60% dari 190 peserta yang memiliki data
    kebiasaan makan dikategorikan memiliki pola
    makan sehat.

    Kelompok caregiving tinggi memiliki median
    aktivitas fisik yang lebih rendah dibandingkan
    kelompok caregiving rendah.

    Namun, perbedaan tersebut masih merupakan
    temuan deskriptif dan belum memperhitungkan
    faktor lain seperti usia dan kondisi kesehatan.


    9. KESIMPULAN

    Analisis deskriptif memberikan gambaran awal
    mengenai karakteristik peserta, distribusi data,
    missing data, dan perbedaan antar kelompok.

    Analisis lanjutan diperlukan untuk menilai
    hubungan antarvariabel dan mempertimbangkan
    faktor perancu.

    Seluruh angka dan batas kategori dalam contoh
    ini merupakan ilustrasi pembelajaran, bukan
    hasil penelitian sebenarnya atau batas klinis.
  `,

  quiz: {
    question:
      'Seorang peneliti memiliki data durasi caregiving sebesar 1, 2, 3, 4, dan 20 jam per hari. Distribusi data miring ke kanan karena terdapat nilai yang sangat tinggi. Ukuran pemusatan dan penyebaran manakah yang lebih tahan terhadap nilai ekstrem?',

    options: [
      'Median dan Interquartile Range',
      'Mean dan Standard Deviation',
      'Frekuensi dan persentase saja',
      'P-value dan koefisien regresi',
    ],

    answer: 'Median dan Interquartile Range',

    explanation:
      'Median dan IQR lebih tahan terhadap pengaruh nilai ekstrem dibandingkan mean dan standard deviation. Pada contoh tersebut, mean adalah 6 jam, sedangkan median adalah 3 jam. Nilai 20 jam menarik mean ke arah yang lebih tinggi, sementara median tetap menggambarkan posisi tengah data.',
  },

  glossary: [
    [
      'Descriptive Analysis',
      'Analisis untuk menggambarkan dan merangkum karakteristik data.',
    ],
    [
      'Inferential Statistics',
      'Metode statistik untuk menarik kesimpulan mengenai populasi berdasarkan data sampel dan asumsi tertentu.',
    ],
    [
      'Central Tendency',
      'Ukuran yang menggambarkan pusat suatu kumpulan data.',
    ],
    [
      'Mean',
      'Jumlah seluruh nilai dibagi jumlah pengamatan yang tersedia.',
    ],
    [
      'Median',
      'Nilai tengah setelah seluruh data diurutkan.',
    ],
    [
      'Mode',
      'Nilai atau kategori yang paling sering muncul.',
    ],
    [
      'Dispersion',
      'Tingkat penyebaran atau variasi nilai dalam suatu kumpulan data.',
    ],
    [
      'Minimum',
      'Nilai terkecil dalam dataset.',
    ],
    [
      'Maximum',
      'Nilai terbesar dalam dataset.',
    ],
    [
      'Range',
      'Selisih antara nilai maksimum dan minimum.',
    ],
    [
      'Variance',
      'Ukuran penyebaran berdasarkan kuadrat selisih nilai terhadap mean.',
    ],
    [
      'Standard Deviation',
      'Ukuran penyebaran data yang merupakan akar kuadrat varians.',
    ],
    [
      'Standard Error',
      'Ukuran ketidakpastian suatu estimasi statistik akibat variasi sampling.',
    ],
    [
      'Quartile',
      'Nilai yang membagi data terurut menjadi empat bagian berdasarkan posisi.',
    ],
    [
      'Percentile',
      'Nilai yang menunjukkan posisi relatif suatu pengamatan dalam distribusi data.',
    ],
    [
      'Interquartile Range',
      'Selisih antara Q3 dan Q1 yang menggambarkan penyebaran bagian tengah data.',
    ],
    [
      'Frequency',
      'Jumlah pengamatan dalam suatu nilai atau kategori.',
    ],
    [
      'Percentage',
      'Proporsi yang dinyatakan dalam satuan per seratus.',
    ],
    [
      'Denominator',
      'Jumlah yang digunakan sebagai penyebut dalam suatu perhitungan.',
    ],
    [
      'Distribution',
      'Pola penyebaran nilai dalam suatu kumpulan data.',
    ],
    [
      'Normal Distribution',
      'Distribusi probabilitas simetris yang berbentuk seperti lonceng.',
    ],
    [
      'Skewness',
      'Ukuran ketidaksimetrisan suatu distribusi.',
    ],
    [
      'Right-skewed',
      'Distribusi dengan ekor yang memanjang ke arah nilai lebih besar.',
    ],
    [
      'Left-skewed',
      'Distribusi dengan ekor yang memanjang ke arah nilai lebih kecil.',
    ],
    [
      'Outlier',
      'Pengamatan yang memiliki nilai jauh berbeda dibandingkan sebagian besar data.',
    ],
    [
      'Histogram',
      'Grafik yang menggambarkan distribusi data numerik berdasarkan interval.',
    ],
    [
      'Boxplot',
      'Grafik yang menunjukkan median, kuartil, penyebaran, dan kemungkinan pencilan.',
    ],
    [
      'Bar Chart',
      'Grafik batang untuk membandingkan frekuensi atau nilai antar kategori.',
    ],
    [
      'Q-Q Plot',
      'Grafik yang membandingkan kuantil data dengan kuantil distribusi pembanding.',
    ],
    [
      'Missing Data',
      'Informasi yang seharusnya tersedia tetapi tidak tercatat atau tidak berhasil dikumpulkan.',
    ],
    [
      'Baseline Characteristics',
      'Karakteristik peserta pada awal penelitian.',
    ],
    [
      'Unit of Analysis',
      'Satuan yang menjadi dasar pengamatan atau analisis penelitian.',
    ],
    [
      'Sampling Weight',
      'Bobot yang digunakan untuk memperhitungkan desain sampling atau penyesuaian representasi populasi.',
    ],
  ],

  takeaways: [
    'Analisis deskriptif merupakan salah satu langkah awal untuk memahami data penelitian.',
    'Statistik deskriptif menggambarkan data, sedangkan statistik inferensial membantu menarik kesimpulan mengenai populasi.',
    'Mean, median, dan modus merupakan ukuran pemusatan data.',
    'Range, variance, SD, dan IQR merupakan ukuran penyebaran data.',
    'Mean lebih sensitif terhadap nilai ekstrem dibandingkan median.',
    'Mean dan SD sering digunakan untuk distribusi yang cukup simetris.',
    'Median dan IQR sering digunakan untuk distribusi yang miring.',
    'Data kategorik umumnya disajikan menggunakan frekuensi dan persentase.',
    'Denominator harus dijelaskan ketika melaporkan persentase.',
    'Missing data tidak sama dengan nilai nol.',
    'Histogram membantu memahami bentuk distribusi data.',
    'Boxplot membantu melihat pusat, penyebaran, dan kemungkinan pencilan.',
    'Pencilan harus diperiksa sebelum diputuskan untuk dihapus.',
    'Table 1 digunakan untuk menggambarkan karakteristik peserta penelitian.',
    'PROC MEANS, PROC FREQ, PROC UNIVARIATE, dan PROC SGPLOT merupakan prosedur SAS yang berguna untuk analisis deskriptif.',
    'Perbedaan deskriptif tidak otomatis membuktikan hubungan sebab-akibat.',
    "Ringkasan deskriptif menjelaskan apa yang teramati; tampilkan ukuran penyebaran, jumlah valid dan missing, bukan hanya mean.",
  ],
})