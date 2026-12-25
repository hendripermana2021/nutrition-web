
import type { StudyLesson } from '../lessonTypes'

const lesson: StudyLesson = {
  topic: 'Regresi Logistik (PROC LOGISTIC)',
  title: 'Regresi Logistik dan Odds Ratio',
  englishTitle: 'Logistic Regression',

  introduction:
    'Regresi logistik adalah metode statistik untuk mempelajari hubungan antara satu atau beberapa prediktor dengan outcome kategorik, terutama outcome yang memiliki dua kemungkinan, seperti aktif atau tidak aktif, sakit atau sehat, dan obesitas atau tidak obesitas. Berbeda dengan regresi linear, regresi logistik menghasilkan probabilitas antara 0 dan 1.',

  objectives: [
    'Memahami kapan regresi logistik digunakan.',
    'Membedakan regresi linear dan regresi logistik.',
    'Memahami probability, odds, dan odds ratio.',
    'Menentukan event dan kategori referensi.',
    'Memahami penggunaan PROC LOGISTIC.',
    'Menafsirkan koefisien, odds ratio, dan confidence interval.',
    "Membedakan odds, probabilitas, event dan reference category pada indikator kebiasaan sarapan.",
  ],

  analogy:
    "Bayangkan ingin mengetahui apakah murid melewatkan sarapan: jawabannya ya atau tidak, bukan nilai dari 0 sampai 100. Regresi logistik membandingkan odds jawaban ya di kelompok berbeda. Odds 2 dari 3 artinya dua kejadian dibanding tiga bukan kejadian, bukan 2/3 peluang.",

  map: [
    'Tentukan outcome biner',
    'Tentukan event',
    'Pilih prediktor',
    'Tentukan kategori referensi',
    'Bangun model logistik',
    'Hitung odds ratio',
    'Evaluasi dan interpretasikan hasil',
  ],

  formula: `/* Binary logistic regression */

proc logistic data=elderly;
  class care_group(ref='Low') / param=ref;

  model inactive(event='1') =
    care_group age bmi;
run;

/* Mathematical formulas */

Odds = p / (1 - p)

Logit(p) = ln(p / (1 - p))

Logit(p) = b0 + b1*X1 + b2*X2

Probability = 1 / (1 + exp(-Logit(p)))

Odds Ratio = exp(b1)`,

  sections: [
    {
      title: 'Apa Itu Regresi Logistik?',

      paragraphs: [
        'Regresi logistik digunakan ketika variabel hasil berbentuk kategori. Bentuk yang paling umum adalah Binary Logistic Regression, yaitu regresi dengan dua kemungkinan outcome.',
        'Misalnya, peneliti ingin mengetahui apakah waktu caregiving berhubungan dengan kemungkinan seorang perempuan lansia menjadi tidak aktif secara fisik.',
      ],

      points: [
        'Outcome = 1: tidak aktif secara fisik.',
        'Outcome = 0: aktif secara fisik.',
        'Predictor: waktu caregiving.',
        'Covariates: usia, BMI, dan variabel lain.',
        'Hasil prediksi berupa probabilitas antara 0 dan 1.',
      ],
    },

    {
      title: 'Regresi Linear vs Regresi Logistik',

      paragraphs: [
        'Regresi linear digunakan untuk outcome numerik, seperti berat badan, tekanan darah, atau jumlah asupan protein.',
        'Regresi logistik digunakan untuk outcome kategorik. Model logistik menggunakan fungsi khusus agar probabilitas prediksi tidak berada di luar rentang 0 hingga 1.',
      ],

      points: [
        'Linear: memprediksi jumlah asupan protein.',
        'Logistic: memprediksi kemungkinan asupan protein tidak mencukupi.',
        'Linear: memprediksi nilai BMI.',
        'Logistic: memprediksi kemungkinan obesitas.',
        'Linear: koefisien menunjukkan perubahan nilai outcome.',
        'Logistic: eksponensial koefisien menunjukkan odds ratio.',
      ],
    },

    {
      title: 'Probability, Odds, dan Odds Ratio',

      paragraphs: [
        'Probability adalah kemungkinan suatu kejadian dibandingkan seluruh kemungkinan yang ada. Odds membandingkan kemungkinan kejadian terjadi dengan kemungkinan kejadian tidak terjadi.',
        'Odds ratio atau OR membandingkan odds antara dua kondisi atau kelompok.',
      ],

      points: [
        'Probability = jumlah kejadian / jumlah seluruh observasi.',
        'Odds = probability / (1 - probability).',
        'Probability 75% menghasilkan odds 3.',
        'Odds 3 berarti kejadian dibanding bukan kejadian memiliki rasio 3 banding 1.',
        'OR = 1: odds kedua kelompok sama.',
        'OR > 1: odds lebih tinggi dibanding referensi.',
        'OR < 1: odds lebih rendah dibanding referensi.',
        'Odds ratio tidak sama dengan risk ratio.',
      ],
    },

    {
      title: 'Logit dan Fungsi Logistik',

      paragraphs: [
        'Regresi logistik tidak langsung membentuk hubungan linear dengan probabilitas. Model menggunakan logaritma dari odds, yang disebut logit.',
        'Nilai logit kemudian diubah kembali menjadi probabilitas menggunakan fungsi logistik. Fungsi ini menghasilkan kurva berbentuk huruf S.',
      ],

      points: [
        'Logit negatif menghasilkan probabilitas di bawah 50%.',
        'Logit nol menghasilkan probabilitas 50%.',
        'Logit positif menghasilkan probabilitas di atas 50%.',
        'Probabilitas semakin mendekati 0 atau 1 ketika logit semakin ekstrem.',
        'Koefisien model menunjukkan perubahan log-odds.',
        'EXP(koefisien) menghasilkan odds ratio.',
      ],
    },

    {
      title: 'Event dan Reference Category',

      paragraphs: [
        'Event adalah kategori outcome yang ingin dimodelkan. Penentuan event sangat penting karena perubahan event dapat membalik arah koefisien dan odds ratio.',
        'Reference category adalah kelompok pembanding untuk prediktor kategorik. Dalam SAS, statement CLASS digunakan untuk mendefinisikan prediktor kategorik.',
      ],

      points: [
        "MODEL inactive(event='1'): memodelkan kejadian tidak aktif.",
        "CLASS care_group(ref='Low'): kelompok Low menjadi pembanding.",
        'PARAM=REF: menggunakan reference coding.',
        'OR kelompok High dibandingkan dengan kelompok Low.',
        'Prediktor numerik seperti usia dapat dimasukkan langsung ke MODEL.',
        'Selalu periksa event dan kategori referensi sebelum membaca hasil.',
      ],
    },

    {
      title: 'Crude dan Adjusted Odds Ratio',

      paragraphs: [
        'Crude odds ratio diperoleh tanpa menyesuaikan variabel lain. Adjusted odds ratio diperoleh dari model yang memasukkan beberapa prediktor secara bersamaan.',
        'Dalam penelitian caregiving, usia dan kondisi kesehatan mungkin berkaitan dengan waktu caregiving maupun aktivitas fisik. Penyesuaian kovariat yang tepat dapat membantu mengendalikan perancu.',
      ],

      points: [
        'Crude OR: model hanya memasukkan paparan utama.',
        'Adjusted OR: model memasukkan paparan dan kovariat.',
        'MODEL inactive = care_hours; merupakan model sederhana.',
        'MODEL inactive = care_hours age bmi; merupakan model multivariat prediktor.',
        'Pemilihan kovariat harus mengikuti pertanyaan penelitian.',
        'Adjusted OR tidak otomatis membuktikan hubungan sebab-akibat.',
      ],
    },

    {
      title: 'Membaca Output PROC LOGISTIC',

      paragraphs: [
        'Output PROC LOGISTIC memberikan informasi tentang koefisien, ketidakpastian estimasi, odds ratio, dan kecocokan model.',
        'Jangan hanya melihat p-value. Perhatikan besar asosiasi, confidence interval, kualitas data, dan tujuan penelitian.',
      ],

      points: [
        'Estimate: koefisien pada skala log-odds.',
        'Standard Error: ukuran ketidakpastian koefisien.',
        'Wald Chi-Square: statistik pengujian koefisien.',
        'Pr > ChiSq: p-value.',
        'Odds Ratio: EXP(Estimate).',
        '95% CI: interval kepercayaan odds ratio.',
        'AIC: ukuran untuk membandingkan model pada data yang sama.',
        'AUC: kemampuan model membedakan event dan non-event.',
        'Convergence Status: informasi keberhasilan proses estimasi.',
      ],
    },

    {
      title: 'Keterbatasan Regresi Logistik',

      paragraphs: [
        'Regresi logistik membutuhkan data yang memadai dan model yang sesuai. Jumlah event yang terlalu sedikit dapat menghasilkan estimasi yang tidak stabil.',
        'Model juga dapat mengalami separation ketika prediktor memisahkan outcome secara sempurna, sehingga koefisien biasa sulit diestimasi.',
      ],

      points: [
        'Observasi harus independen untuk model logistik standar.',
        'Prediktor kontinu perlu memiliki hubungan yang sesuai dengan logit.',
        'Hindari multikolinearitas yang berat.',
        'Periksa jumlah event dan non-event.',
        'Perhatikan complete atau quasi-complete separation.',
        'Evaluasi kalibrasi dan diskriminasi model.',
        'Regresi logistik tidak otomatis membuktikan kausalitas.',
      ],
    },
    {
      "title": "Penerapan tesis S2: luaran kebiasaan makan biner",
      "paragraphs": [
        "Studi 2 tesis Ivo Yuliana memakai survei web orang dewasa 21–69 tahun. Pada laki-laki, tabel melewatkan sarapan melaporkan persentase tersesuaikan 23,3% pada non-caregiver orang tua dan 39,9% pada ≥21 jam/minggu, dengan p tren 0,02. Analisis tesis dilaporkan menggunakan ANCOVA/regresi tren, bukan model PROC LOGISTIC ini. Jangan menghitung OR tersesuaikan dari angka agregat tersebut.",
        "Lab memanfaatkan dataset sintetis tiga kategori yang mengikuti ambang Studi 1. Ini hanya contoh metode untuk pengembangan S3: perancang perlu mendefinisikan item sarapan, periode, kode event, kovariat, dan ambang paparan sesuai desain Studi 2 atau penelitian baru."
      ],
      "points": [
        "EVENT=1 memilih melewatkan sarapan sebagai kejadian; REF=0 memilih non-caregiver sebagai pembanding.",
        "Odds grup 0 = 2/3, grup 1 = 2/3, grup 2 = 3/3. OR kasar 1,00 dan 1,50 dibanding grup 0.",
        "OR 1,50 berarti odds 50% lebih tinggi, bukan probabilitas 50% lebih tinggi; proporsi ya 40% versus 50%. Interval sangat lebar; analisis asosiasi, bukan sebab-akibat."
      ]
    },
  ],

  example:
    'Dalam penelitian terhadap 100 perempuan lansia, kelompok caregiving rendah memiliki 20 responden tidak aktif dan 40 responden aktif. Kelompok caregiving tinggi memiliki 30 responden tidak aktif dan 10 responden aktif. Odds tidak aktif pada kelompok rendah adalah 20/40 = 0,5, sedangkan pada kelompok tinggi adalah 30/10 = 3. Odds ratio adalah 3/0,5 = 6. Artinya, kelompok caregiving tinggi memiliki odds tidak aktif enam kali odds kelompok caregiving rendah. Hasil tersebut belum disesuaikan dengan variabel perancu.',

  sasLabs: [
    {
      id: 'logistic-probability-odds',

      title: 'Lab 1 — Memahami Probability, Odds, dan Odds Ratio',

      description:
        'Menghitung probabilitas, odds, dan odds ratio berdasarkan kelompok caregiving.',

      initialCode: `/* Summary of physical activity */
data caregiving;
  length care_group $ 12;
  input care_group $ inactive active;
  datalines;
Low 20 40
High 30 10
;
run;

/* Calculate probability and odds */
data results;
  set caregiving;

  total = inactive + active;

  probability = inactive / total;

  odds = inactive / active;

  percentage = probability * 100;

  /* Low group reference odds = 0.5 */
  odds_ratio = odds / 0.5;

  risk_ratio = probability / (20 / 60);
run;

proc print data=results;
run;

proc sgplot data=results;
  scatter x=probability y=odds;
run;`,

      codeExplanations: [
        {
          code: 'probability = inactive / total;',
          explanation:
            'Menghitung proporsi responden yang tidak aktif.',
        },
        {
          code: 'odds = inactive / active;',
          explanation:
            'Membandingkan jumlah responden tidak aktif dengan responden aktif.',
        },
        {
          code: 'odds_ratio = odds / 0.5;',
          explanation:
            'Membandingkan odds setiap kelompok dengan odds referensi sebesar 0,5.',
        },
        {
          code: 'risk_ratio = probability / (20 / 60);',
          explanation:
            'Membandingkan proporsi outcome dengan proporsi kelompok referensi.',
        },
      ],

      interpretation: [
        'Kelompok Low memiliki probabilitas tidak aktif sebesar 33,33%.',
        'Kelompok High memiliki probabilitas tidak aktif sebesar 75%.',
        'Odds kelompok Low adalah 0,5.',
        'Odds kelompok High adalah 3.',
        'Odds ratio kelompok High adalah 6.',
        'Rasio proporsi outcome adalah 2,25.',
        'Odds ratio dan rasio proporsi outcome menghasilkan nilai yang berbeda.',
      ],

      exercises: [
        {
          title: 'Mengubah Jumlah Event',

          instruction:
            'Ubah kelompok High menjadi 20 inactive dan 20 active.',

          expectedResult:
            'Probability menjadi 50%, odds menjadi 1, dan OR menjadi 2.',
        },
        {
          title: 'Membuat Odds Ratio Sama dengan 1',

          instruction:
            'Ubah kelompok High menjadi 20 inactive dan 40 active.',

          expectedResult:
            'Odds ratio menjadi 1 karena kedua kelompok memiliki odds yang sama.',
        },
        {
          title: 'Membandingkan OR dan Risk Ratio',

          instruction:
            'Bandingkan kolom odds_ratio dengan risk_ratio.',

          expectedResult:
            'OR dan risk ratio tidak selalu sama.',
        },
      ],
    },

    {
      id: 'logistic-sigmoid-function',

      title: 'Lab 2 — Memahami Kurva Regresi Logistik',

      description:
        'Menggunakan fungsi EXP untuk mengubah logit menjadi probabilitas dan melihat pengaruh perubahan koefisien.',

      initialCode: `/* Caregiving hours */
data elderly;
  input care_hours;
  datalines;
0
1
2
3
4
5
6
7
8
9
10
;
run;

/* Example logistic model */
data prediction;
  set elderly;

  intercept = -3;
  beta = 0.6;

  logit = intercept + beta * care_hours;

  odds = exp(logit);

  probability = 1 / (1 + exp(-logit));

  odds_ratio = exp(beta);
run;

proc print data=prediction;
  var care_hours logit odds probability odds_ratio;
run;

proc sgplot data=prediction;
  scatter x=care_hours y=probability;
run;`,

      codeExplanations: [
        {
          code: 'intercept = -3;',
          explanation:
            'Contoh nilai log-odds ketika waktu caregiving adalah nol.',
        },
        {
          code: 'beta = 0.6;',
          explanation:
            'Contoh perubahan log-odds untuk setiap tambahan satu jam caregiving.',
        },
        {
          code: 'logit = intercept + beta * care_hours;',
          explanation:
            'Menghitung nilai log-odds berdasarkan model.',
        },
        {
          code: 'probability = 1 / (1 + exp(-logit));',
          explanation:
            'Mengubah logit menjadi probabilitas antara nol dan satu.',
        },
        {
          code: 'odds_ratio = exp(beta);',
          explanation:
            'Menghitung odds ratio untuk setiap tambahan satu jam caregiving.',
        },
      ],

      interpretation: [
        'Ketika caregiving 0 jam, probabilitas sekitar 4,74%.',
        'Ketika caregiving 5 jam, probabilitas menjadi 50%.',
        'Ketika caregiving 10 jam, probabilitas sekitar 95,26%.',
        'Odds ratio setiap tambahan satu jam adalah sekitar 1,82.',
        'Setiap tambahan satu jam berkaitan dengan odds sekitar 82,2% lebih tinggi dalam model contoh.',
        'Probabilitas tidak meningkat dengan jumlah yang sama pada setiap jam.',
        'Koefisien ditentukan secara manual untuk demonstrasi, bukan hasil estimasi dari data penelitian.',
      ],

      exercises: [
        {
          title: 'Mengubah Arah Hubungan',

          instruction:
            'Ubah beta dari 0.6 menjadi -0.6.',

          expectedResult:
            'Probabilitas menurun ketika waktu caregiving meningkat. OR menjadi sekitar 0,55.',
        },
        {
          title: 'Tidak Ada Hubungan',

          instruction:
            'Ubah beta menjadi 0.',

          expectedResult:
            'OR menjadi 1 dan probabilitas sama pada seluruh nilai caregiving.',
        },
        {
          title: 'Mengubah Intercept',

          instruction:
            'Ubah intercept menjadi -2 dengan beta tetap 0.6.',

          expectedResult:
            'Probabilitas meningkat pada seluruh nilai caregiving, tetapi OR tetap sama.',
        },
        {
          title: 'Memperkuat Asosiasi',

          instruction:
            'Reset kode dan ubah beta menjadi 1.2.',

          expectedResult:
            'Kurva menjadi lebih curam dan OR meningkat menjadi sekitar 3,32.',
        },
      ],
    },

    {
      id: 'logistic-adjusted-prediction',

      title: 'Lab 3 — Memahami Model dengan Beberapa Prediktor',

      description:
        'Menghitung probabilitas outcome menggunakan waktu caregiving, usia, dan BMI dengan koefisien contoh.',

      initialCode: `/* Participant characteristics */
data elderly;
  input id care_hours age bmi;
  datalines;
1 2 65 22
2 4 65 22
3 2 75 22
4 4 75 22
5 2 65 28
6 4 65 28
;
run;

/* Example multivariable model */
data prediction;
  set elderly;

  intercept = -2;

  beta_care = 0.4;
  beta_age = 0.05;
  beta_bmi = 0.08;

  age_centered = age - 65;
  bmi_centered = bmi - 22;

  logit = intercept
        + beta_care * care_hours
        + beta_age * age_centered
        + beta_bmi * bmi_centered;

  probability = 1 / (1 + exp(-logit));

  or_care = exp(beta_care);
  or_age = exp(beta_age);
  or_bmi = exp(beta_bmi);
run;

proc print data=prediction;
  var id care_hours age bmi probability
      or_care or_age or_bmi;
run;

proc sgplot data=prediction;
  scatter x=care_hours y=probability;
run;`,

      codeExplanations: [
        {
          code: 'age_centered = age - 65;',
          explanation:
            'Menggunakan usia 65 tahun sebagai titik acuan perhitungan.',
        },
        {
          code: 'beta_care = 0.4;',
          explanation:
            'Koefisien contoh untuk waktu caregiving.',
        },
        {
          code: 'beta_age = 0.05;',
          explanation:
            'Koefisien contoh untuk setiap tambahan satu tahun usia.',
        },
        {
          code: 'beta_bmi = 0.08;',
          explanation:
            'Koefisien contoh untuk setiap tambahan satu unit BMI.',
        },
        {
          code: 'or_care = exp(beta_care);',
          explanation:
            'Odds ratio caregiving ketika usia dan BMI tetap.',
        },
      ],

      interpretation: [
        'Model menggunakan tiga prediktor.',
        'Odds ratio caregiving adalah sekitar 1,49 per jam.',
        'Odds ratio usia adalah sekitar 1,05 per tahun.',
        'Odds ratio BMI adalah sekitar 1,08 per unit.',
        'Responden dengan waktu caregiving sama dapat memiliki probabilitas berbeda karena usia dan BMI berbeda.',
        'Bandingkan ID 1 dan ID 2 untuk melihat perubahan caregiving ketika usia dan BMI sama.',
        'Bandingkan ID 1 dan ID 3 untuk melihat perubahan usia ketika prediktor lain sama.',
        'Seluruh koefisien merupakan nilai demonstrasi, bukan hasil fitting PROC LOGISTIC.',
      ],

      exercises: [
        {
          title: 'Menghilangkan Kontribusi Usia',

          instruction:
            'Ubah beta_age menjadi 0.',

          expectedResult:
            'ID 1 dan ID 3 memiliki probabilitas yang sama.',
        },
        {
          title: 'Menghilangkan Kontribusi BMI',

          instruction:
            'Ubah beta_bmi menjadi 0.',

          expectedResult:
            'ID 1 dan ID 5 memiliki probabilitas yang sama.',
        },
        {
          title: 'Menghitung OR untuk Dua Jam',

          instruction:
            'Tambahkan or_care_2hours = exp(beta_care * 2);.',

          expectedResult:
            'Odds ratio untuk perbedaan dua jam adalah sekitar 2,23.',
        },
      ],
    },
    {
      "id": "phd-caregiver-logistic",
      "title": "Lab tesis: caregiver dan melewatkan sarapan",
      "description": "Contoh logistic regression kategorikal tanpa kovariat pada sampel latihan kecil.",
      "initialCode": "/* Data sintetis; bukan data individu tesis. */\ndata care_raw;\n  input id age care_hours_week activity_mets_h_day skip_breakfast;\n  datalines;\n1 62 0 33 0\n2 65 0 35 0\n3 68 0 34 1\n4 71 0 36 0\n5 74 0 37 1\n6 63 2 35 0\n7 66 3 32 1\n8 69 4 36 0\n9 72 5 34 1\n10 75 6 37 0\n11 64 7 35 1\n12 67 10 38 1\n13 70 14 36 0\n14 73 21 40 1\n15 76 28 39 0\n16 67 . 35 0\n17 69 -2 36 1\n18 72 10 . 0\n19 74 0 37 2\n3 68 0 34 1\n;\nrun;\n\n/* ID 3 adalah duplikat identik yang sudah diaudit pada latihan. */\nproc sort data=care_raw out=care_unique nodupkey;\n  by id;\nrun;\n\ndata care_clean;\n  set care_unique;\n  flag_bad_care = 0;\n  flag_bad_skip = 0;\n  if care_hours_week ne . and care_hours_week < 0 then flag_bad_care = 1;\n  if flag_bad_care = 1 then care_hours_week = .;\n  if skip_breakfast ne . and skip_breakfast ne 0 and skip_breakfast ne 1 then flag_bad_skip = 1;\n  if flag_bad_skip = 1 then skip_breakfast = .;\n  care_group = .;\n  if care_hours_week = . then care_group = .;\n  else if care_hours_week < 0 then care_group = .;\n  else if care_hours_week = 0 then care_group = 0;\n  else if care_hours_week < 7 then care_group = 1;\n  else care_group = 2;\nrun;\n\nproc logistic data=care_clean;\n  class care_group(ref='0') / param=ref;\n  model skip_breakfast(event='1') = care_group;\nrun;",
      "codeExplanations": [
        {
          "code": "CLASS care_group(ref='0') / param=ref;",
          "explanation": "Menetapkan non-caregiver sebagai referensi dan parameterisasi indikator."
        },
        {
          "code": "MODEL skip_breakfast(event='1') = care_group;",
          "explanation": "Model log odds untuk kejadian ya (1)."
        },
        {
          "code": "Odds Ratio Estimates",
          "explanation": "Baca odds ratio setiap kategori vs referensi, beserta interval kepercayaan Wald."
        }
      ],
      "interpretation": [
        "Complete cases N=16, kejadian=7. Grup 0: 2 ya/3 tidak; grup 1: 2/3; grup 2: 3/3.",
        "OR grup 1 vs 0=1,00; OR grup 2 vs 0=1,50 (Wald CI 95% sekitar 0,136–16,54). Sangat tidak presisi.",
        "Tidak ada kesimpulan kausal. Model ini bukan metode yang dilaporkan tesis; tidak cukup ukuran sampel untuk menambah banyak kovariat."
      ],
      "exercises": [
        {
          "title": "Bandingkan odds dan proporsi",
          "instruction": "Hitung OR grup 2 vs 0 dan persentase ya.",
          "expectedResult": "OR=1,50; persentase 50% vs 40% (selisih 10 poin persentase)."
        },
        {
          "title": "Ubah event",
          "instruction": "Ganti EVENT menjadi 0.",
          "expectedResult": "OR grup 2 vs 0 menjadi 1/1,50≈0,667; arah kejadian berbalik."
        },
        {
          "title": "Ganti referensi",
          "instruction": "Ganti REF menjadi 2.",
          "expectedResult": "OR grup 0 dan 1 terhadap 2 masing-masing sekitar 0,667."
        }
      ]
    },
  ],

  takeaways: [
    'Regresi logistik digunakan terutama untuk outcome biner.',
    'Probabilitas selalu berada antara 0 dan 1.',
    'Probability, odds, dan odds ratio memiliki arti berbeda.',
    'EXP(koefisien) menghasilkan odds ratio.',
    'Event dan reference category menentukan interpretasi.',
    'Adjusted OR mempertimbangkan prediktor lain dalam model.',
    'Odds ratio bukan perubahan langsung probabilitas.',
    'Periksa confidence interval, konvergensi, dan kualitas model.',
    'Asosiasi tidak otomatis menunjukkan sebab-akibat.',
    "Pastikan event dan referensi; OR tidak sama dengan risk/prevalence ratio, terutama bila outcome umum.",
  ],

  quiz: {
    question:
      'Regresi logistik menghasilkan odds ratio sebesar 2 untuk waktu caregiving. Apa interpretasi yang tepat?',

    options: [
      'Odds outcome menjadi dua kali lipat untuk setiap tambahan satu unit caregiving, dengan prediktor lain tetap',
      'Probabilitas outcome selalu menjadi dua kali lipat',
      'Outcome meningkat sebesar 2%',
      'Caregiving pasti menyebabkan outcome',
    ],

    answer:
      'Odds outcome menjadi dua kali lipat untuk setiap tambahan satu unit caregiving, dengan prediktor lain tetap',

    explanation:
      'Odds ratio membandingkan odds, bukan probabilitas secara langsung. Interpretasi juga bergantung pada satuan prediktor dan variabel lain dalam model.',
  },

  glossary: [
    {
      term: 'Logistic Regression',
      definition:
        'Metode statistik untuk memodelkan outcome kategorik, terutama outcome biner.',
    },
    {
      term: 'Binary Outcome',
      definition:
        'Variabel hasil yang memiliki dua kemungkinan kategori.',
    },
    {
      term: 'Probability',
      definition:
        'Kemungkinan terjadinya suatu kejadian, antara 0 dan 1.',
    },
    {
      term: 'Odds',
      definition:
        'Rasio probabilitas kejadian terhadap probabilitas bukan kejadian.',
    },
    {
      term: 'Odds Ratio (OR)',
      definition:
        'Rasio odds antara dua kondisi atau kelompok.',
    },
    {
      term: 'Logit',
      definition:
        'Logaritma natural dari odds.',
    },
    {
      term: 'Sigmoid Function',
      definition:
        'Fungsi berbentuk S yang mengubah nilai logit menjadi probabilitas.',
    },
    {
      term: 'Event',
      definition:
        'Kategori outcome yang menjadi sasaran model.',
    },
    {
      term: 'Reference Category',
      definition:
        'Kategori yang digunakan sebagai kelompok pembanding.',
    },
    {
      term: 'Crude Odds Ratio',
      definition:
        'Odds ratio tanpa penyesuaian terhadap kovariat.',
    },
    {
      term: 'Adjusted Odds Ratio',
      definition:
        'Odds ratio yang diestimasi dengan mempertimbangkan prediktor lain.',
    },
    {
      term: 'Separation',
      definition:
        'Kondisi ketika prediktor memisahkan kategori outcome secara sempurna atau hampir sempurna sehingga estimasi dapat bermasalah.',
    },
    {
      term: 'Convergence',
      definition:
        'Kondisi ketika proses estimasi numerik mencapai kriteria kestabilan.',
    },
    {
      term: 'AUC',
      definition:
        'Ukuran kemampuan model membedakan observasi event dan non-event.',
    },
  ],
}

export default lesson
