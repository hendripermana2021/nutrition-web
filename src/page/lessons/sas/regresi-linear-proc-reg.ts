
import type { StudyLesson } from '../lessonTypes'

const lesson: StudyLesson = {
  topic: 'Regresi Linear (PROC REG)',
  title: 'Memahami Hubungan Antarvariabel dengan Regresi Linear',
  englishTitle: 'Linear Regression (PROC REG)',

  introduction:
    'PROC REG adalah prosedur SAS yang digunakan untuk menganalisis hubungan antara variabel numerik. Misalnya, apakah semakin lama seseorang merawat anggota keluarganya, semakin rendah aktivitas fisiknya? Regresi linear membantu kita mengetahui arah hubungan, besarnya perubahan, dan seberapa baik model menjelaskan variasi data. Namun, hubungan statistik tidak selalu berarti hubungan sebab-akibat.',

  objectives: [
    'Memahami konsep dasar regresi linear.',
    'Membedakan outcome dan prediktor.',
    'Menulis dan menjalankan PROC REG di SAS.',
    'Menafsirkan intercept, slope, dan R-Square.',
    'Memahami residual dan pengaruh pencilan.',
    'Membedakan hubungan statistik dari sebab-akibat.',
    "Membaca koefisien caregiving per satu jam/minggu, CI dan pengaruh penyesuaian usia.",
  ],

  analogy:
    "Bayangkan titik-titik pada grafik jam belajar dan nilai ujian. Regresi menarik garis yang paling cocok dengan kumpulan titik. Kemiringan garis mengatakan perkiraan perubahan rata-rata nilai jika jam belajar bertambah satu, bukan jaminan bagi setiap murid.",

  map: [
    'Tentukan outcome (Y)',
    'Tentukan prediktor (X)',
    'Siapkan dataset',
    'Jalankan PROC REG',
    'Baca koefisien dan R-Square',
    'Periksa residual dan pencilan',
    'Tarik kesimpulan',
  ],

  formula: `/* Regresi linear sederhana */
proc reg data=elderly;
  model activity = care_hours;
run;
quit;

/* Regresi linear berganda */
proc reg data=elderly;
  model activity = care_hours age;
run;
quit;`,

  sections: [
    {
      title: 'Apa itu regresi linear?',
      paragraphs: [
        'Regresi linear adalah metode statistik untuk memperkirakan hubungan antara variabel outcome dan satu atau lebih variabel prediktor.',
        'Sebagai contoh, peneliti ingin mengetahui apakah waktu yang digunakan untuk merawat anggota keluarga berhubungan dengan jumlah aktivitas fisik pada perempuan lansia.',
        'Regresi linear tidak hanya menunjukkan apakah hubungan tersebut positif atau negatif, tetapi juga memperkirakan seberapa besar perubahan outcome untuk setiap kenaikan satu unit prediktor.',
      ],
      points: [
        'Hubungan positif: ketika X meningkat, nilai prediksi Y meningkat.',
        'Hubungan negatif: ketika X meningkat, nilai prediksi Y menurun.',
        'Slope mendekati nol: perubahan prediksi Y relatif kecil untuk setiap kenaikan X.',
        'Outcome harus berupa variabel numerik untuk regresi linear biasa.',
      ],
    },

    {
      title: 'Outcome dan prediktor',
      paragraphs: [
        'Outcome atau variabel dependen (Y) adalah variabel yang ingin dijelaskan atau diprediksi oleh peneliti.',
        'Prediktor atau variabel independen (X) adalah variabel yang digunakan untuk menjelaskan atau memprediksi outcome.',
        'Dalam SAS, outcome ditulis di sebelah kiri tanda sama dengan pada perintah MODEL, sedangkan prediktor ditulis di sebelah kanan.',
      ],
      points: [
        'Outcome (Y): aktivitas fisik dalam menit per hari.',
        'Prediktor (X): waktu caregiving dalam jam per hari.',
        'MODEL activity = care_hours;',
        'Satuan variabel penting dalam interpretasi hasil.',
      ],
    },

    {
      title: 'Regresi sederhana dan regresi berganda',
      paragraphs: [
        'Regresi linear sederhana menggunakan satu prediktor untuk menjelaskan outcome. Contohnya adalah hubungan waktu caregiving dengan aktivitas fisik.',
        'Regresi linear berganda menggunakan lebih dari satu prediktor. Misalnya, peneliti memasukkan waktu caregiving, usia, dan indeks massa tubuh dalam satu model.',
        'Regresi berganda dapat membantu memperhitungkan variabel perancu yang relevan. Namun, pemilihan variabel harus berdasarkan pertanyaan penelitian dan pemahaman hubungan antarvariabel.',
      ],
      points: [
        'Simple regression: Y = β₀ + β₁X + ε',
        'Multiple regression: Y = β₀ + β₁X₁ + β₂X₂ + ε',
        'β₀ adalah intercept.',
        'β₁ dan β₂ adalah koefisien regresi.',
        'ε adalah komponen kesalahan dalam model.',
      ],
    },

    {
      title: 'Memahami intercept dan slope',
      paragraphs: [
        'Intercept adalah nilai outcome yang diprediksi ketika seluruh prediktor bernilai nol. Intercept tidak selalu memiliki makna praktis, terutama jika nilai nol berada di luar rentang data.',
        'Slope atau koefisien regresi menunjukkan perubahan rata-rata outcome yang diperkirakan untuk setiap kenaikan satu unit prediktor.',
        'Misalnya, diperoleh persamaan prediksi aktivitas fisik = 80 − 5 × waktu caregiving. Artinya, setiap tambahan satu jam caregiving berhubungan dengan aktivitas fisik yang diprediksi lima menit lebih rendah per hari.',
      ],
      points: [
        'Intercept = 80 menit.',
        'Slope = −5 menit per tambahan satu jam caregiving.',
        'Caregiving 2 jam: prediksi aktivitas = 70 menit.',
        'Caregiving 4 jam: prediksi aktivitas = 60 menit.',
        'Koefisien negatif tidak otomatis menunjukkan sebab-akibat.',
      ],
    },

    {
      title: 'Memahami R-Square',
      paragraphs: [
        'R-Square atau koefisien determinasi menunjukkan proporsi variasi outcome dalam sampel yang dapat dijelaskan oleh model regresi.',
        'Misalnya, R-Square sebesar 0,75 berarti model menjelaskan sekitar 75% variasi aktivitas fisik dalam data yang dianalisis.',
        'Sisa 25% merupakan variasi yang tidak dijelaskan oleh model. Hal tersebut dapat berkaitan dengan faktor lain, kesalahan pengukuran, variasi acak, atau bentuk model yang kurang sesuai.',
        'R-Square yang tinggi tidak otomatis berarti model benar, bebas bias, atau menunjukkan hubungan sebab-akibat.',
      ],
      points: [
        'R-Square = 0,20: model menjelaskan 20% variasi outcome.',
        'R-Square = 0,75: model menjelaskan 75% variasi outcome.',
        'R-Square = 1: model menjelaskan seluruh variasi outcome dalam sampel.',
        'Tidak ada batas R-Square yang selalu dianggap baik untuk semua penelitian.',
      ],
    },

    {
      title: 'Standard error, p-value, dan confidence interval',
      paragraphs: [
        'Standard error menunjukkan ketidakpastian estimasi koefisien regresi. Semakin kecil standard error, umumnya semakin presisi estimasi tersebut.',
        'P-value membantu menilai seberapa tidak sesuai data dengan hipotesis nol berdasarkan asumsi model. Hipotesis nol untuk suatu slope biasanya menyatakan bahwa koefisien tersebut sama dengan nol.',
        'Confidence interval memberikan rentang nilai koefisien yang sesuai dengan data dan metode inferensi yang digunakan.',
        'Hasil penelitian sebaiknya tidak hanya dilaporkan berdasarkan signifikan atau tidak signifikan, tetapi juga berdasarkan besarnya koefisien, ketidakpastian, dan relevansi praktisnya.',
      ],
      points: [
        'Estimate: besarnya koefisien regresi.',
        'Standard Error: ketidakpastian estimasi.',
        'Pr > |t|: p-value untuk pengujian koefisien.',
        '95% CI: interval kepercayaan 95%.',
      ],
    },

    {
      title: 'Memahami residual',
      paragraphs: [
        'Residual adalah selisih antara nilai outcome yang sebenarnya diamati dan nilai outcome yang diprediksi oleh model.',
        'Misalnya, seorang responden memiliki aktivitas fisik aktual sebesar 60 menit, tetapi model memprediksi 50 menit. Residualnya adalah 60 − 50 = 10 menit.',
        'Residual membantu peneliti mengetahui seberapa jauh prediksi model dari data sebenarnya. Pola residual juga dapat membantu menemukan masalah dalam model.',
      ],
      points: [
        'Residual = nilai aktual − nilai prediksi.',
        'Residual positif: nilai aktual lebih tinggi dari prediksi.',
        'Residual negatif: nilai aktual lebih rendah dari prediksi.',
        'Residual nol: prediksi sama dengan nilai aktual.',
        'Pola residual yang sistematis dapat menunjukkan masalah model.',
      ],
    },

    {
      title: 'Asumsi regresi linear',
      paragraphs: [
        'Regresi linear memiliki beberapa asumsi yang perlu diperhatikan agar hasil estimasi dan inferensinya dapat ditafsirkan dengan tepat.',
        'Hubungan antara prediktor dan rata-rata outcome harus sesuai dengan bentuk model yang digunakan. Kesalahan antarobservasi juga perlu diperhatikan, terutama pada data berulang atau data berkelompok.',
        'Varians residual yang tidak konstan dapat memengaruhi standard error konvensional. Normalitas kesalahan terutama penting untuk inferensi klasik pada sampel kecil.',
      ],
      points: [
        'Linearity: bentuk hubungan sesuai dengan model linear.',
        'Independence: kesalahan antarobservasi independen.',
        'Homoscedasticity: varians kesalahan relatif konstan.',
        'Normality: distribusi kesalahan mendekati normal untuk inferensi klasik.',
        'Tidak terdapat multikolinearitas sempurna pada regresi berganda.',
      ],
    },

    {
      title: 'Pencilan dan pengamatan berpengaruh',
      paragraphs: [
        'Pencilan atau outlier adalah observasi yang terlihat berbeda jauh dari sebagian besar data lainnya.',
        'Satu observasi ekstrem terkadang dapat mengubah arah garis regresi, koefisien, dan R-Square secara signifikan. Namun, tidak semua pencilan memiliki pengaruh besar terhadap model.',
        'Peneliti tidak boleh langsung menghapus pencilan hanya karena hasilnya tidak sesuai harapan. Periksa kemungkinan kesalahan pengukuran, kesalahan input, atau karakteristik responden yang memang berbeda.',
      ],
      points: [
        'Outlier: observasi dengan nilai yang menyimpang.',
        'Leverage: posisi prediktor yang jauh dari pusat data.',
        'Influential observation: observasi yang sangat memengaruhi model.',
        'Lakukan analisis sensitivitas jika diperlukan.',
      ],
    },

    {
      title: 'Cara membaca output PROC REG',
      paragraphs: [
        'SAS asli dapat menghasilkan beberapa tabel, termasuk Model Fit, Analysis of Variance, dan Parameter Estimates.',
        'Parameter Estimates digunakan untuk melihat intercept, koefisien regresi, standard error, dan pengujian statistik.',
        'Model Fit memberikan informasi tentang kecocokan model, seperti R-Square dan Root MSE. Root MSE menggambarkan estimasi simpangan baku kesalahan model dalam satuan outcome.',
        'Pada SAS Playground ini, hasil yang tersedia masih terbatas pada statistik dasar regresi sederhana. Output inferensi lengkap dan diagnostik lanjutan belum tersedia.',
      ],
      points: [
        'Number of Observations: jumlah observasi.',
        'Parameter Estimate: koefisien regresi.',
        'R-Square: proporsi variasi yang dijelaskan.',
        'Root MSE: estimasi simpangan baku kesalahan.',
        'Fit Plot: visualisasi data dan garis regresi.',
      ],
    },
    {
      "title": "Penerapan tesis S2: hubungan lama caregiving dan aktivitas",
      "paragraphs": [
        "Studi 1 tesis Ivo Yuliana melaporkan mean aktivitas yang disesuaikan serta regresi linear untuk tren kategori caregiving. Lab ini menggunakan jam/minggu sebagai prediktor kontinu untuk mempelajari PROC REG, berbeda dari pengodean skor tren pada tesis.",
        "WHO Basic Epidemiology bab 4 mengingatkan agar mempertimbangkan perancu dan keterbatasan temporality. Model pertama kasar; model kedua memasukkan usia. Periksa linearitas, residual, homoskedastisitas, independensi observasi, dan observasi berpengaruh."
      ],
      "points": [
        "Data simulasi lengkap untuk model N=16. Regresi kasar memperkirakan +0,170 MET·jam/hari per tambahan 1 jam/minggu (CI 95% 0,060–0,279).",
        "Setelah memasukkan usia, beta≈0,120 (CI 0,014–0,226). Perubahan estimasi tidak dengan sendirinya membuktikan usia adalah perancu.",
        "PROC REG tidak memperlakukan kode kategori 0,1,2 sebagai kelompok nominal otomatis. Untuk kategori, buat dummy atau gunakan PROC GLM dengan CLASS."
      ]
    },
  ],

  example:
    'Seorang peneliti ingin mengetahui hubungan antara waktu caregiving dan aktivitas fisik perempuan lansia. Hasil regresi menunjukkan koefisien caregiving sebesar −8. Artinya, setiap tambahan satu jam caregiving per hari berhubungan dengan aktivitas fisik yang diprediksi delapan menit lebih rendah per hari. Namun, usia, kondisi kesehatan, dan faktor sosial mungkin turut memengaruhi hubungan tersebut. Oleh karena itu, hasil regresi sederhana belum cukup untuk menyimpulkan hubungan sebab-akibat.',

  sasLabs: [
    {
      id: 'proc-reg-simple',

      title: 'Lab 1 — Regresi Linear Sederhana',

      description:
        'Menganalisis hubungan antara waktu caregiving dalam jam per hari dan aktivitas fisik dalam menit per hari menggunakan data fiktif perempuan lansia.',

      initialCode: `/* Membuat dataset */
data elderly;
  input id care_hours activity;
  datalines;
1 1 65
2 2 52
3 3 48
4 4 40
5 5 35
6 6 20
;
run;

/* Menampilkan dataset */
proc print data=elderly;
run;

/* Menjalankan regresi linear */
proc reg data=elderly;
  model activity = care_hours;
run;
quit;`,

      codeExplanations: [
        {
          code: 'data elderly;',
          explanation:
            'Membuat dataset dengan nama elderly.',
        },
        {
          code: 'input id care_hours activity;',
          explanation:
            'Mendefinisikan ID responden, waktu caregiving, dan aktivitas fisik.',
        },
        {
          code: 'datalines;',
          explanation:
            'Memasukkan data responden secara langsung. Setiap baris mewakili satu responden.',
        },
        {
          code: 'proc print data=elderly;',
          explanation:
            'Menampilkan seluruh data sebelum analisis dilakukan.',
        },
        {
          code: 'proc reg data=elderly;',
          explanation:
            'Menjalankan prosedur regresi linear pada dataset elderly.',
        },
        {
          code: 'model activity = care_hours;',
          explanation:
            'Menentukan aktivitas fisik sebagai outcome dan waktu caregiving sebagai prediktor.',
        },
        {
          code: 'run;',
          explanation:
            'Menjalankan prosedur yang telah ditulis.',
        },
        {
          code: 'quit;',
          explanation:
            'Mengakhiri prosedur PROC REG.',
        },
      ],

      interpretation: [
        'Perhatikan nilai intercept pada tabel Parameter Estimates.',
        'Koefisien care_hours yang negatif menunjukkan arah hubungan negatif.',
        'Koefisien menunjukkan perubahan prediksi menit aktivitas fisik untuk setiap tambahan satu jam caregiving.',
        'R-Square menunjukkan proporsi variasi aktivitas fisik yang dijelaskan oleh model.',
        'Perhatikan jarak setiap titik terhadap garis regresi.',
        'Hubungan yang ditemukan tidak membuktikan bahwa caregiving menyebabkan penurunan aktivitas fisik.',
      ],

      exercises: [
        {
          title: 'Menjalankan regresi pertama',
          instruction:
            'Jalankan kode tanpa melakukan perubahan. Amati tabel dan grafik yang dihasilkan.',
          hint:
            'Tekan tombol Run dan buka bagian Results.',
          expectedResult:
            'Koefisien care_hours sekitar −8,11 dengan R-Square sekitar 0,97.',
        },
        {
          title: 'Mengubah nilai aktivitas fisik',
          instruction:
            'Ubah aktivitas fisik responden terakhir dari 20 menjadi 45 menit.',
          hint:
            'Ubah baris 6 6 20 menjadi 6 6 45.',
          expectedResult:
            'Koefisien menjadi kurang negatif dan R-Square menurun.',
        },
        {
          title: 'Menambahkan responden baru',
          instruction:
            'Tambahkan responden ketujuh dengan waktu caregiving 7 jam dan aktivitas fisik 15 menit.',
          hint:
            'Tambahkan baris 7 7 15 sebelum titik koma penutup DATALINES.',
          expectedResult:
            'Jumlah observasi menjadi tujuh dan model dihitung ulang.',
        },
        {
          title: 'Menukar outcome dan prediktor',
          instruction:
            'Jadikan care_hours sebagai outcome dan activity sebagai prediktor.',
          hint:
            'Gunakan MODEL care_hours = activity;',
          expectedResult:
            'Intercept, slope, dan satuan interpretasi berubah. R-Square tetap sama pada regresi sederhana dengan intercept dan data yang sama.',
        },
      ],
    },

    {
      id: 'proc-reg-rsquare',

      title: 'Lab 2 — Memahami Koefisien dan R-Square',

      description:
        'Mempelajari bagaimana arah hubungan dan penyebaran data memengaruhi koefisien serta R-Square.',

      initialCode: `data nutrition;
  input protein muscle_strength;
  datalines;
30 15
40 18
50 21
60 24
70 27
80 30
;
run;

proc reg data=nutrition;
  model muscle_strength = protein;
run;
quit;`,

      codeExplanations: [
        {
          code: 'input protein muscle_strength;',
          explanation:
            'Mendefinisikan asupan protein dalam gram per hari dan kekuatan genggaman tangan dalam kilogram.',
        },
        {
          code: 'model muscle_strength = protein;',
          explanation:
            'Memodelkan hubungan asupan protein dengan kekuatan otot.',
        },
      ],

      interpretation: [
        'Koefisien positif menunjukkan bahwa asupan protein yang lebih tinggi berhubungan dengan kekuatan otot yang diprediksi lebih tinggi.',
        'Pada data awal, seluruh titik berada tepat pada garis regresi.',
        'R-Square sebesar 1 menunjukkan kecocokan sempurna pada dataset buatan ini.',
        'Data penelitian nyata biasanya memiliki variasi yang lebih kompleks.',
        'R-Square tinggi tidak membuktikan hubungan sebab-akibat.',
      ],

      exercises: [
        {
          title: 'Mengamati hubungan sempurna',
          instruction:
            'Jalankan kode awal dan perhatikan posisi seluruh titik pada grafik.',
          expectedResult:
            'Slope sebesar 0,3, intercept sebesar 6, dan R-Square sebesar 1.',
        },
        {
          title: 'Menambahkan variasi data',
          instruction:
            'Ubah kekuatan otot pada asupan protein 50 gram menjadi 15 kilogram.',
          hint:
            'Ubah baris 50 21 menjadi 50 15.',
          expectedResult:
            'Salah satu titik menjauh dari garis dan R-Square menurun.',
        },
        {
          title: 'Membuat hubungan negatif',
          instruction:
            'Ubah seluruh nilai muscle_strength menjadi 30, 27, 24, 21, 18, dan 15 secara berurutan.',
          expectedResult:
            'Slope berubah menjadi −0,3 dan R-Square kembali menjadi 1.',
        },
        {
          title: 'Membuat hubungan tanpa slope',
          instruction:
            'Ubah nilai muscle_strength menjadi 20, 25, 20, 20, 25, dan 20.',
          expectedResult:
            'Slope dan R-Square menjadi nol atau sangat dekat dengan nol.',
        },
      ],
    },

    {
      id: 'proc-reg-outlier',

      title: 'Lab 3 — Residual dan Pengaruh Pencilan',

      description:
        'Mengamati bagaimana satu observasi ekstrem dapat memengaruhi garis regresi dan kecocokan model.',

      initialCode: `data elderly;
  input care_hours activity;
  datalines;
1 70
2 65
3 55
4 50
5 40
6 35
;
run;

proc reg data=elderly;
  model activity = care_hours;
run;
quit;`,

      codeExplanations: [
        {
          code: 'input care_hours activity;',
          explanation:
            'Mendefinisikan waktu caregiving dan aktivitas fisik.',
        },
        {
          code: 'proc reg data=elderly;',
          explanation:
            'Menghitung model regresi berdasarkan seluruh observasi.',
        },
        {
          code: 'model activity = care_hours;',
          explanation:
            'Memperkirakan aktivitas fisik berdasarkan waktu caregiving.',
        },
      ],

      interpretation: [
        'Perhatikan pola awal titik-titik terhadap garis regresi.',
        'Titik yang jauh secara vertikal dari garis memiliki residual yang besar.',
        'Observasi dengan nilai prediktor ekstrem dapat memiliki leverage tinggi.',
        'Pencilan dapat mengubah slope, intercept, dan R-Square.',
        'Jarak titik dari garis dapat diamati melalui Fit Plot, meskipun tabel diagnostik residual lengkap belum tersedia.',
        'Pencilan tidak boleh dihapus tanpa alasan ilmiah.',
      ],

      exercises: [
        {
          title: 'Mengamati model awal',
          instruction:
            'Jalankan kode awal dan catat slope serta R-Square.',
          expectedResult:
            'Model menunjukkan hubungan negatif yang kuat.',
        },
        {
          title: 'Membuat pencilan pada outcome',
          instruction:
            'Ubah aktivitas fisik responden terakhir dari 35 menjadi 100 menit.',
          hint:
            'Ubah baris 6 35 menjadi 6 100.',
          expectedResult:
            'Garis regresi berubah, slope menjadi kurang negatif, dan R-Square menurun.',
        },
        {
          title: 'Menambahkan pengamatan ekstrem',
          instruction:
            'Reset kode, kemudian tambahkan responden dengan waktu caregiving 12 jam dan aktivitas fisik 120 menit.',
          hint:
            'Tambahkan baris 12 120 sebelum titik koma penutup DATALINES.',
          expectedResult:
            'Observasi dengan nilai prediktor ekstrem mengubah slope menjadi positif.',
        },
        {
          title: 'Melakukan analisis sensitivitas',
          instruction:
            'Bandingkan hasil model dengan dan tanpa observasi ekstrem yang baru ditambahkan.',
          expectedResult:
            'Koefisien dan R-Square dapat berbeda secara signifikan. Hasil menunjukkan pentingnya pemeriksaan observasi berpengaruh.',
        },
      ],
    },
    {
      "id": "phd-caregiver-reg",
      "title": "Lab tesis: durasi caregiving dan aktivitas",
      "description": "Latihan regresi kontinu kasar dan tersesuaikan usia pada data sintetis.",
      "initialCode": "/* Data sintetis; bukan data individu tesis. */\ndata care_raw;\n  input id age care_hours_week activity_mets_h_day skip_breakfast;\n  datalines;\n1 62 0 33 0\n2 65 0 35 0\n3 68 0 34 1\n4 71 0 36 0\n5 74 0 37 1\n6 63 2 35 0\n7 66 3 32 1\n8 69 4 36 0\n9 72 5 34 1\n10 75 6 37 0\n11 64 7 35 1\n12 67 10 38 1\n13 70 14 36 0\n14 73 21 40 1\n15 76 28 39 0\n16 67 . 35 0\n17 69 -2 36 1\n18 72 10 . 0\n19 74 0 37 2\n3 68 0 34 1\n;\nrun;\n\n/* ID 3 adalah duplikat identik yang sudah diaudit pada latihan. */\nproc sort data=care_raw out=care_unique nodupkey;\n  by id;\nrun;\n\ndata care_clean;\n  set care_unique;\n  flag_bad_care = 0;\n  flag_bad_skip = 0;\n  if care_hours_week ne . and care_hours_week < 0 then flag_bad_care = 1;\n  if flag_bad_care = 1 then care_hours_week = .;\n  if skip_breakfast ne . and skip_breakfast ne 0 and skip_breakfast ne 1 then flag_bad_skip = 1;\n  if flag_bad_skip = 1 then skip_breakfast = .;\n  care_group = .;\n  if care_hours_week = . then care_group = .;\n  else if care_hours_week < 0 then care_group = .;\n  else if care_hours_week = 0 then care_group = 0;\n  else if care_hours_week < 7 then care_group = 1;\n  else care_group = 2;\nrun;\n\nproc reg data=care_clean;\n  model activity_mets_h_day = care_hours_week / clb;\n  output out=care_reg_diag p=predicted r=residual;\nrun;\nquit;\nproc reg data=care_clean;\n  model activity_mets_h_day = care_hours_week age / clb;\nrun;\nquit;",
      "codeExplanations": [
        {
          "code": "MODEL activity_mets_h_day = care_hours_week / CLB;",
          "explanation": "Outcome kontinu, paparan jam/minggu; CLB menampilkan CI koefisien."
        },
        {
          "code": "OUTPUT OUT=care_reg_diag P=predicted R=residual;",
          "explanation": "Simpan prediksi dan residual untuk pemeriksaan model; baris tanpa residual perlu diperiksa."
        },
        {
          "code": "MODEL ... = care_hours_week age;",
          "explanation": "Model multivariabel sebagai latihan penyesuaian usia."
        },
        {
          "code": "QUIT;",
          "explanation": "Mengakhiri prosedur interaktif REG."
        }
      ],
      "interpretation": [
        "N analitik 16 untuk kedua model. Model kasar: intercept≈34,815; beta 0,1696, CI 0,0597–0,2794; R²≈0,439.",
        "Model plus usia: beta care 0,1203 (CI 0,0143–0,2264), R²≈0,608.",
        "Contoh kasar untuk tambahan 7 jam/minggu: 7×0,1696≈1,19 MET·jam/hari rata-rata; bukan prediksi pasti untuk individu. Hasil simulasi, tidak menyatakan hasil tesis."
      ],
      "exercises": [
        {
          "title": "Baca ukuran efek",
          "instruction": "Bandingkan koefisien sebelum dan sesudah usia.",
          "expectedResult": "0,1696 menjadi 0,1203; model berbeda dan perlu interpretasi konteks."
        },
        {
          "title": "Periksa residual",
          "instruction": "Lihat kolom predicted dan residual di care_reg_diag.",
          "expectedResult": "Residual adalah outcome teramati dikurangi prediksi pada baris dengan outcome valid."
        },
        {
          "title": "Ubah satuan",
          "instruction": "Ekspresikan slope kasar per 7 jam/minggu.",
          "expectedResult": "Sekitar 1,19 MET·jam/hari; CI sekitar 0,42–1,96."
        }
      ]
    },
  ],

  takeaways: [
    'PROC REG digunakan untuk memodelkan hubungan antarvariabel numerik.',
    'Outcome ditulis di kiri tanda sama dengan dan prediktor di sebelah kanan.',
    'Intercept adalah prediksi outcome ketika seluruh prediktor bernilai nol.',
    'Slope menunjukkan perubahan prediksi outcome per satu unit prediktor.',
    'R-Square menunjukkan proporsi variasi outcome yang dijelaskan model.',
    'Residual membantu mengevaluasi kesalahan prediksi.',
    'Pencilan dapat memengaruhi hasil regresi.',
    'Koefisien harus ditafsirkan berdasarkan satuan variabel.',
    'Hubungan statistik tidak otomatis berarti hubungan sebab-akibat.',
    "Koefisien linear harus ditafsirkan dengan unit dan CI; jangan membaca asosiasi potong lintang sebagai efek kausal.",
  ],

  quiz: {
    question:
      'Hasil PROC REG menunjukkan koefisien care_hours sebesar −8. Jika care_hours diukur dalam jam per hari dan aktivitas fisik dalam menit per hari, apa artinya?',

    options: [
      'Setiap tambahan satu jam caregiving berhubungan dengan aktivitas fisik yang diprediksi delapan menit lebih rendah per hari.',
      'Setiap tambahan satu jam caregiving menyebabkan aktivitas fisik pasti turun delapan menit.',
      'Sebanyak delapan persen responden tidak melakukan aktivitas fisik.',
      'Model memiliki R-Square sebesar delapan persen.',
    ],

    answer:
      'Setiap tambahan satu jam caregiving berhubungan dengan aktivitas fisik yang diprediksi delapan menit lebih rendah per hari.',

    explanation:
      'Koefisien regresi menunjukkan perubahan rata-rata outcome yang diperkirakan untuk setiap kenaikan satu unit prediktor. Koefisien negatif menunjukkan arah hubungan negatif, tetapi tidak membuktikan hubungan sebab-akibat.',
  },

  glossary: [
    {
      term: 'Linear Regression',
      definition:
        'Metode statistik untuk memodelkan hubungan antara outcome numerik dan satu atau lebih prediktor.',
    },
    {
      term: 'Dependent Variable',
      definition:
        'Variabel outcome yang ingin dijelaskan atau diprediksi.',
    },
    {
      term: 'Independent Variable',
      definition:
        'Variabel prediktor yang digunakan untuk menjelaskan atau memprediksi outcome.',
    },
    {
      term: 'Intercept',
      definition:
        'Nilai outcome yang diprediksi ketika seluruh prediktor bernilai nol.',
    },
    {
      term: 'Slope',
      definition:
        'Perubahan prediksi outcome untuk setiap kenaikan satu unit prediktor.',
    },
    {
      term: 'Regression Coefficient',
      definition:
        'Parameter yang menggambarkan besarnya dan arah hubungan dalam model regresi.',
    },
    {
      term: 'R-Square',
      definition:
        'Proporsi variasi outcome dalam sampel yang dijelaskan oleh model regresi.',
    },
    {
      term: 'Residual',
      definition:
        'Selisih antara nilai outcome aktual dan nilai yang diprediksi.',
    },
    {
      term: 'Root MSE',
      definition:
        'Estimasi simpangan baku kesalahan model dalam satuan outcome.',
    },
    {
      term: 'Standard Error',
      definition:
        'Ukuran ketidakpastian suatu estimasi statistik.',
    },
    {
      term: 'Confidence Interval',
      definition:
        'Interval yang dibentuk menggunakan metode statistik untuk memperkirakan parameter populasi.',
    },
    {
      term: 'Outlier',
      definition:
        'Observasi yang menyimpang dari pola sebagian besar data.',
    },
    {
      term: 'Leverage',
      definition:
        'Ukuran seberapa ekstrem posisi prediktor suatu observasi dibandingkan observasi lainnya.',
    },
    {
      term: 'Influential Observation',
      definition:
        'Observasi yang keberadaannya sangat memengaruhi hasil model regresi.',
    },
    {
      term: 'Homoscedasticity',
      definition:
        'Kondisi ketika varians kesalahan relatif konstan pada berbagai nilai prediktor.',
    },
    {
      term: 'Multicollinearity',
      definition:
        'Kondisi ketika beberapa prediktor memiliki hubungan linear yang kuat satu sama lain.',
    },
  ],
}

export default lesson
