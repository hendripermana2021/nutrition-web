
import type { StudyLesson } from '../lessonTypes'

// Pengayaan tesis S2 Ivo Yuliana (2026), Ehime University.
// Lab tambahan menggunakan data sintetis; bukan data individual atau code SAS asli tesis.
// Opsi SAS lanjutan perlu dijalankan pada SAS nyata jika belum didukung simulator.

const lesson: StudyLesson = {
  topic: 'ANOVA / GLM (PROC GLM)',
  title: 'Membandingkan Rata-Rata Antar Kelompok',
  englishTitle: 'Analysis of Variance (ANOVA) / PROC GLM',

  introduction:
    'ANOVA (Analysis of Variance) adalah metode statistik untuk menguji apakah rata-rata beberapa kelompok berbeda. Misalnya, apakah rata-rata asupan protein perempuan lansia berbeda antara kelompok dengan waktu caregiving rendah, sedang, dan tinggi? Dalam SAS, analisis ini dapat dilakukan menggunakan PROC GLM (General Linear Model).',

  objectives: [
    'Memahami tujuan dan cara kerja ANOVA.',
    'Membedakan variasi dalam kelompok dan antar kelompok.',
    'Memahami fungsi CLASS dan MODEL pada PROC GLM.',
    'Menafsirkan F-value dan p-value.',
    'Memahami fungsi uji lanjutan Tukey.',
    'Mengenali asumsi dasar ANOVA.',
    "Membedakan ANOVA, ANCOVA dan p tren serta membaca mean kasar dan LS-means menggunakan PROC GLM.",
  ],

  analogy:
    "Tiga kelas memiliki mean nilai berbeda. ANOVA membandingkan variasi antar kelas dengan variasi di dalam kelas. ANCOVA juga mempertimbangkan kovariat, misalnya usia.",

  map: [
    'Tentukan outcome numerik',
    'Tentukan kelompok pembanding',
    'Hitung rata-rata setiap kelompok',
    'Bandingkan variasi dalam dan antar kelompok',
    'Jalankan uji F ANOVA',
    'Lakukan perbandingan lanjutan jika diperlukan',
    'Tarik kesimpulan',
  ],

  formula: `/* Rumus dasar ANOVA */

F = Mean Square Between / Mean Square Within

/* Implementasi dalam SAS */

proc glm data=elderly;
  class caregiving;
  model protein = caregiving;
  means caregiving / tukey;
run;
quit;`,

  sections: [
    {
      title: 'Apa itu ANOVA?',
      paragraphs: [
        'ANOVA digunakan untuk menguji apakah rata-rata outcome numerik berbeda antara dua atau lebih kelompok. Metode ini sangat berguna ketika terdapat tiga kelompok atau lebih.',
        'Daripada melakukan banyak t-test secara terpisah, ANOVA terlebih dahulu menguji apakah terdapat bukti perbedaan rata-rata secara keseluruhan.',
      ],
      points: [
        'Outcome: variabel numerik yang dibandingkan.',
        'Faktor: variabel kategorik yang membagi responden.',
        'Contoh outcome: asupan protein dalam gram per hari.',
        'Contoh faktor: kelompok caregiving rendah, sedang, dan tinggi.',
      ],
    },

    {
      title: 'Kapan menggunakan ANOVA?',
      paragraphs: [
        'ANOVA digunakan ketika peneliti ingin membandingkan rata-rata outcome numerik berdasarkan kelompok tertentu.',
        'Sebagai contoh, peneliti ingin mengetahui apakah perempuan lansia dengan tingkat caregiving berbeda memiliki rata-rata asupan protein yang berbeda.',
      ],
      points: [
        'Membandingkan asupan protein pada tiga kelompok usia.',
        'Membandingkan tekanan darah berdasarkan jenis diet.',
        'Membandingkan aktivitas fisik berdasarkan tingkat caregiving.',
        'Membandingkan berat badan berdasarkan kelompok intervensi.',
      ],
    },

    {
      title: 'Variasi dalam kelompok dan antar kelompok',
      paragraphs: [
        'ANOVA bekerja dengan membandingkan dua jenis variasi, yaitu variasi dalam kelompok (within-group variation) dan variasi antar kelompok (between-group variation).',
        'Jika rata-rata antarkelompok berjauhan, sementara anggota dalam masing-masing kelompok memiliki nilai yang relatif mirip, terdapat bukti yang lebih kuat bahwa rata-rata populasi kelompok berbeda.',
      ],
      points: [
        'Within-group: perbedaan nilai antarindividu dalam kelompok yang sama.',
        'Between-group: variasi yang berkaitan dengan perbedaan rata-rata antarkelompok.',
        'ANOVA membandingkan kedua variasi tersebut menggunakan statistik F.',
      ],
    },

    {
      title: 'Hipotesis dalam ANOVA',
      paragraphs: [
        'Sebelum melakukan analisis, peneliti menentukan hipotesis nol (H0) dan hipotesis alternatif (H1).',
        'Hipotesis nol menyatakan bahwa seluruh rata-rata populasi kelompok sama. Hipotesis alternatif menyatakan bahwa setidaknya terdapat satu rata-rata yang berbeda.',
      ],
      points: [
        'H0: μ1 = μ2 = μ3.',
        'H1: tidak semua rata-rata populasi sama.',
        'Menolak H0 tidak berarti seluruh kelompok berbeda satu sama lain.',
        'Gagal menolak H0 tidak membuktikan bahwa seluruh kelompok sama.',
      ],
    },

    {
      title: 'Memahami F-value dan p-value',
      paragraphs: [
        'F-value merupakan perbandingan antara mean square antar kelompok dan mean square dalam kelompok.',
        'F-value yang besar menunjukkan bahwa perbedaan antarkelompok relatif besar dibandingkan variasi dalam kelompok.',
        'P-value membantu menilai seberapa kuat bukti terhadap hipotesis nol berdasarkan statistik F dan derajat kebebasannya.',
      ],
      points: [
        'F = MS Between / MS Within.',
        'F mendekati 1: variasi antar dan dalam kelompok relatif sebanding.',
        'F besar: bukti terhadap H0 cenderung lebih kuat.',
        'Jika p-value < 0,05, H0 ditolak pada tingkat signifikansi 5%.',
        'Jika p-value ≥ 0,05, bukti belum cukup untuk menolak H0.',
        'Signifikansi statistik tidak selalu berarti perbedaan penting secara praktis.',
      ],
    },

    {
      title: 'Memahami CLASS dan MODEL',
      paragraphs: [
        'Dalam PROC GLM, CLASS digunakan untuk memberi tahu SAS bahwa suatu variabel merupakan faktor kategorik.',
        'MODEL menentukan outcome yang ingin dianalisis dan faktor atau prediktor yang digunakan untuk menjelaskannya.',
      ],
      points: [
        'CLASS caregiving; — mendefinisikan kelompok caregiving.',
        'MODEL protein = caregiving; — membandingkan rata-rata protein berdasarkan kelompok caregiving.',
        'Outcome ditulis di sebelah kiri tanda sama dengan.',
        'Faktor atau prediktor ditulis di sebelah kanan.',
      ],
    },

    {
      title: 'One-way ANOVA dan Two-way ANOVA',
      paragraphs: [
        'One-way ANOVA menggunakan satu faktor kategorik. Two-way ANOVA menggunakan dua faktor kategorik dan dapat digunakan untuk memeriksa interaksi antara kedua faktor tersebut.',
        'Misalnya, peneliti ingin mengetahui apakah asupan protein berbeda berdasarkan tingkat caregiving dan kelompok usia.',
      ],
      points: [
        'One-way: MODEL protein = caregiving;',
        'Two-way: MODEL protein = caregiving age_group;',
        'Interaksi: MODEL protein = caregiving age_group caregiving*age_group;',
        'Interaksi membantu mengetahui apakah hubungan suatu faktor dengan outcome berbeda menurut faktor lainnya.',
      ],
    },

    {
      title: 'Post-hoc test dan Tukey',
      paragraphs: [
        'ANOVA hanya memberikan informasi apakah terdapat bukti perbedaan rata-rata secara keseluruhan. ANOVA tidak langsung menunjukkan pasangan kelompok mana yang berbeda.',
        'Tukey merupakan salah satu metode perbandingan lanjutan untuk membandingkan pasangan kelompok sambil mengendalikan risiko kesalahan akibat banyak perbandingan.',
      ],
      points: [
        'Rendah dibandingkan sedang.',
        'Rendah dibandingkan tinggi.',
        'Sedang dibandingkan tinggi.',
        'MEANS caregiving / TUKEY; menjalankan perbandingan Tukey.',
        'Perbandingan yang direncanakan sejak awal juga dapat menggunakan kontras.',
      ],
    },

    {
      title: 'Asumsi dasar ANOVA',
      paragraphs: [
        'ANOVA memiliki beberapa asumsi yang perlu diperiksa agar hasil pengujian dapat dipercaya.',
        'Jika asumsi tidak terpenuhi, peneliti mungkin membutuhkan metode alternatif yang lebih sesuai dengan karakteristik data dan desain penelitian.',
      ],
      points: [
        'Independence: observasi antarresponden independen.',
        'Normality: kesalahan dalam setiap kelompok mendekati distribusi normal.',
        'Homogeneity of variance: varians antarkelompok relatif sama.',
        'Periksa pencilan dan pola residual.',
        'Welch ANOVA dapat dipertimbangkan jika varians kelompok tidak sama.',
      ],
    },

    {
      title: 'Cara membaca output PROC GLM',
      paragraphs: [
        'Output PROC GLM menampilkan informasi mengenai variasi data, derajat kebebasan, statistik F, p-value, dan hasil perbandingan kelompok.',
        'Peneliti sebaiknya membaca rata-rata kelompok, besarnya perbedaan, dan interval kepercayaan bersama hasil pengujian statistik.',
      ],
      points: [
        'DF: derajat kebebasan.',
        'Sum of Squares: jumlah kuadrat penyimpangan.',
        'Mean Square: Sum of Squares dibagi DF.',
        'F Value: perbandingan mean square model dan error.',
        'Pr > F: p-value untuk uji F.',
        'R-Square: proporsi variasi outcome yang dijelaskan model.',
        'Tukey: hasil perbandingan pasangan kelompok.',
      ],
    },
    {
      title: "Studi kasus tesis S2 dan pengembangan S3",
      paragraphs: [
        "Tesis Ivo Yuliana menggunakan ANCOVA untuk mean dan proporsi tersesuaikan menurut kategori caregiving, serta regresi linear untuk uji tren. Tabel 2 Studi 1 melaporkan aktivitas fisik 35,4; 34,9; 37,1 MET·jam/hari (p tren <0,01). P tren bukan F omnibus ANOVA, bukan uji setiap pasangan, dan tidak membuktikan pola monoton. Metode menyebut age-adjusted; judul tabel tertentu menyebut usia dan jenis kelamin, sehingga spesifikasi model asli harus dikonfirmasi dari code SAS.",
        "Latihan CARE_CLEAN menggunakan aktivitas fisik sebagai outcome kontinu. Untuk model tanpa usia, 16 baris memiliki care_group dan activity; mean kasar kelompok 0/1/2 adalah 35,33 / 34,80 / 37,60. F(2,13)≈3,214, p≈0,0734. Model dengan usia sebagai kovariat pada 16 peserta menghasilkan LS-means pada mean age analisis 69,3125 sekitar 35,42 / 34,89 / 37,41; F kategori tersesuaikan (2,12)≈4,973, p≈0,0267. Angka simulasi diverifikasi melalui OLS, bukan hasil tesis dan bukan output SAS yang telah dieksekusi.",
        "PROC GLM: CLASS menentukan kategori; MODEL mendefinisikan outcome dan prediktor; MEANS adalah mean aritmetika kelompok, LSMEANS menghitung mean berdasarkan model; PDIFF CL menyediakan perbandingan dan interval terkait. Periksa residual, homogenitas varians, linearitas hubungan usia dan outcome, kesesuaian slope, serta independensi. Untuk p tren, definisikan skor kategori melalui protokol. File workflow menyertakan skor ordinal 0/1/2 hanya untuk latihan; tidak merekonstruksi skor median yang dipakai tesis.",
        "Pengembangan S3: jika outcome biner atau pengukuran berulang gunakan model dan SE sesuai desain/estimand, bukan otomatis PROC GLM klasik. Tidak signifikan bukan bukti mean sama; hasil signifikan tidak membuktikan kausalitas.",
        "Rujukan: Ivo Yuliana (2026), Associations of Caregiving Time with Dietary Habits and Lifestyles Among Japanese Adults, tesis S2 Ehime University, Metode Studi 1–2 dan Tabel 1–4; WHO Basic Epidemiology (2006), bab 3–4; FAO Dietary Assessment (2018), bab 3.6–3.9 (mutu dan pengukuran data). Dokumentasi SAS: PROC GLM MEANS (https://support.sas.com/documentation/cdl/en/statug/68162/HTML/default/statug_glm_syntax15.htm) dan LSMEANS/PDIFF (https://support.sas.com/kb/24/984.html).",
      ],
    },
  ],

  example:
    'Seorang peneliti membandingkan rata-rata asupan protein perempuan lansia berdasarkan waktu caregiving. Kelompok rendah memiliki rata-rata 75 gram, kelompok sedang 60 gram, dan kelompok tinggi 45 gram per hari. Jika hasil ANOVA menunjukkan p-value = 0,01, terdapat bukti bahwa tidak semua rata-rata populasi kelompok sama. Namun, uji Tukey diperlukan jika peneliti ingin mengetahui pasangan kelompok mana yang berbeda. Hasil tersebut juga belum membuktikan bahwa caregiving menyebabkan perubahan asupan protein.',

  sasLabs: [
    {
      id: 'anova-group-means',

      title: 'Lab 1 — Membandingkan Rata-Rata Kelompok',

      description:
        'Memahami dasar ANOVA dengan membandingkan rata-rata dan penyebaran asupan protein pada tiga kelompok caregiving menggunakan data fiktif.',

      initialCode: `/* Kelompok caregiving rendah */
data low_group;
  input protein;
  datalines;
70
75
80
72
78
;
run;

/* Kelompok caregiving sedang */
data medium_group;
  input protein;
  datalines;
55
60
65
58
62
;
run;

/* Kelompok caregiving tinggi */
data high_group;
  input protein;
  datalines;
40
45
50
42
48
;
run;

/* Statistik setiap kelompok */
proc means data=low_group;
  var protein;
run;

proc means data=medium_group;
  var protein;
run;

proc means data=high_group;
  var protein;
run;`,

      codeExplanations: [
        {
          code: 'data low_group;',
          explanation:
            'Membuat dataset untuk kelompok caregiving rendah.',
        },
        {
          code: 'input protein;',
          explanation:
            'Mendefinisikan asupan protein dalam gram per hari.',
        },
        {
          code: 'datalines;',
          explanation:
            'Memasukkan data asupan protein setiap responden.',
        },
        {
          code: 'proc means data=low_group;',
          explanation:
            'Menghitung statistik deskriptif kelompok rendah.',
        },
        {
          code: 'var protein;',
          explanation:
            'Menentukan variabel yang akan dihitung.',
        },
      ],

      interpretation: [
        'Kelompok rendah memiliki rata-rata protein 75 gram.',
        'Kelompok sedang memiliki rata-rata protein 60 gram.',
        'Kelompok tinggi memiliki rata-rata protein 45 gram.',
        'Simpangan baku menggambarkan penyebaran data dalam setiap kelompok.',
        'Perbedaan rata-rata secara deskriptif belum membuktikan adanya perbedaan yang signifikan.',
        'PROC MEANS belum melakukan pengujian ANOVA.',
      ],

      exercises: [
        {
          title: 'Membandingkan tiga kelompok',
          instruction:
            'Jalankan kode dan bandingkan nilai Mean dari setiap kelompok.',
          expectedResult:
            'Kelompok rendah memiliki rata-rata tertinggi dan kelompok tinggi memiliki rata-rata terendah.',
        },
        {
          title: 'Memperbesar variasi dalam kelompok',
          instruction:
            'Ubah data low_group menjadi 55, 65, 75, 85, dan 95.',
          hint:
            'Edit lima angka pada bagian DATALINES pertama.',
          expectedResult:
            'Rata-rata tetap 75 gram, tetapi simpangan baku meningkat.',
        },
        {
          title: 'Memperkecil perbedaan antar kelompok',
          instruction:
            'Ubah data high_group menjadi 65, 70, 75, 67, dan 73.',
          expectedResult:
            'Rata-rata kelompok tinggi menjadi 70 gram dan semakin mendekati kelompok rendah.',
        },
      ],
    },

    {
      id: 'anova-one-way-glm',

      title: 'Lab 2 — One-way ANOVA dengan PROC GLM',

      description:
        'Mempelajari sintaks ANOVA untuk menguji perbedaan rata-rata asupan protein berdasarkan tingkat caregiving. Eksekusi lab ini memerlukan dukungan PROC GLM pada SAS Engine atau penggunaan SAS asli.',

      initialCode: `/* Dataset penelitian */
data elderly;
  input id caregiving $ protein;
  datalines;
1 Low 70
2 Low 75
3 Low 80
4 Low 72
5 Low 78
6 Medium 55
7 Medium 60
8 Medium 65
9 Medium 58
10 Medium 62
11 High 40
12 High 45
13 High 50
14 High 42
15 High 48
;
run;

/* Menampilkan dataset */
proc print data=elderly;
run;

/* One-way ANOVA */
proc glm data=elderly;
  class caregiving;
  model protein = caregiving;
  means caregiving / tukey;
run;
quit;`,

      codeExplanations: [
        {
          code: 'input id caregiving $ protein;',
          explanation:
            'Mendefinisikan ID responden, kelompok caregiving, dan asupan protein. Tanda $ menunjukkan bahwa caregiving merupakan variabel karakter.',
        },
        {
          code: 'proc glm data=elderly;',
          explanation:
            'Menjalankan General Linear Model menggunakan dataset elderly.',
        },
        {
          code: 'class caregiving;',
          explanation:
            'Memberi tahu SAS bahwa caregiving merupakan faktor kategorik.',
        },
        {
          code: 'model protein = caregiving;',
          explanation:
            'Menguji perbedaan rata-rata protein berdasarkan kelompok caregiving.',
        },
        {
          code: 'means caregiving / tukey;',
          explanation:
            'Membandingkan rata-rata setiap pasangan kelompok menggunakan metode Tukey.',
        },
        {
          code: 'quit;',
          explanation:
            'Mengakhiri prosedur PROC GLM.',
        },
      ],

      interpretation: [
        'Perhatikan rata-rata asupan protein setiap kelompok.',
        'F-value menunjukkan perbandingan variasi antar dan dalam kelompok setelah memperhitungkan derajat kebebasan.',
        'Pr > F menunjukkan p-value untuk pengujian ANOVA.',
        'Jika p-value < 0,05, terdapat bukti bahwa tidak semua rata-rata populasi kelompok sama.',
        'Tabel Tukey membantu mengetahui pasangan kelompok yang berbeda.',
        'Hasil analisis tidak otomatis membuktikan hubungan sebab-akibat.',
      ],

      exercises: [
        {
          title: 'Menjalankan ANOVA pertama',
          instruction:
            'Jalankan kode menggunakan SAS asli atau setelah PROC GLM didukung oleh SAS Engine.',
          expectedResult:
            'F-value sebesar 135 dan p-value < 0,0001.',
        },
        {
          title: 'Membuat rata-rata kelompok sama',
          instruction:
            'Ubah nilai protein pada kelompok Medium dan High menjadi 70, 75, 80, 72, dan 78.',
          hint:
            'Gunakan nilai protein yang sama pada ketiga kelompok.',
          expectedResult:
            'Seluruh rata-rata menjadi 75 gram, F-value menjadi 0, dan p-value menjadi 1.',
        },
        {
          title: 'Memperbesar variasi dalam kelompok',
          instruction:
            'Reset kode, kemudian ubah nilai protein kelompok Low menjadi 55, 65, 75, 85, dan 95.',
          expectedResult:
            'Rata-rata kelompok Low tetap 75 gram, tetapi variasi dalam kelompok meningkat dan F-value menurun.',
        },
        {
          title: 'Memahami hasil Tukey',
          instruction:
            'Reset kode dan periksa hasil perbandingan setiap pasangan kelompok.',
          expectedResult:
            'Ketiga pasangan kelompok menunjukkan perbedaan yang signifikan pada tingkat 5%.',
        },
      ],
    },
    {
      "id": "phd-caregiver-glm",
      "title": "Mini Lab PhD — ANOVA dan ANCOVA caregiving",
      "description": "Bandingkan mean aktivitas fisik sebelum dan sesudah mempertimbangkan usia. Seluruh angka adalah data simulasi, bukan data individu tesis.",
      "initialCode": "/* SIMULASI PEMBELAJARAN - bukan data individu tesis.\n   Target satu baris per orang pada satu waktu; raw memiliki duplikasi sengaja. Satuan care_hours_week = jam/minggu;\n   activity_mets_h_day = MET.jam/hari; skip_breakfast = 0 tidak, 1 ya. */\ndata care_raw;\n  input id age care_hours_week activity_mets_h_day skip_breakfast;\n  datalines;\n1 62 0 33 0\n2 65 0 35 0\n3 68 0 34 1\n4 71 0 36 0\n5 74 0 37 1\n6 63 2 35 0\n7 66 3 32 1\n8 69 4 36 0\n9 72 5 34 1\n10 75 6 37 0\n11 64 7 35 1\n12 67 10 38 1\n13 70 14 36 0\n14 73 21 40 1\n15 76 28 39 0\n16 67 . 35 0\n17 69 -2 36 1\n18 72 10 . 0\n19 74 0 37 2\n3 68 0 34 1\n;\nrun;\n\n/* Hanya pada simulasi ini duplikat ID 3 sudah terkonfirmasi identik. */\nproc sort data=care_raw out=care_unique nodupkey;\n  by id;\nrun;\n\n/* Simpan raw. Koreksi hanya kode yang diketahui tidak valid pada latihan. */\ndata care_clean;\n  set care_unique;\n  flag_bad_care = 0;\n  flag_bad_skip = 0;\n  if care_hours_week ne . and care_hours_week < 0 then flag_bad_care = 1;\n  if flag_bad_care = 1 then care_hours_week = .;\n  if skip_breakfast ne . and skip_breakfast ne 0 and skip_breakfast ne 1 then flag_bad_skip = 1;\n  if flag_bad_skip = 1 then skip_breakfast = .;\n  care_group = .;\n  if care_hours_week = . then care_group = .;\n  else if care_hours_week < 0 then care_group = .;\n  else if care_hours_week = 0 then care_group = 0;\n  else if care_hours_week < 7 then care_group = 1;\n  else care_group = 2;\nrun;\n\n/* ANOVA kasar untuk outcome kontinu. */\nproc glm data=care_clean;\n  class care_group;\n  model activity_mets_h_day = care_group;\n  means care_group;\nrun;\nquit;\n\n/* ANCOVA contoh: mempertimbangkan usia. */\nproc glm data=care_clean;\n  class care_group;\n  model activity_mets_h_day = care_group age;\n  lsmeans care_group / pdiff cl;\nrun;\nquit;\n",
      "codeExplanations": [
        {
          "code": "class care_group;",
          "explanation": "Memperlakukan kelompok 0, 1, 2 sebagai kategori."
        },
        {
          "code": "model activity_mets_h_day = care_group;",
          "explanation": "ANOVA satu faktor: uji kesamaan mean kasar kelompok."
        },
        {
          "code": "model activity_mets_h_day = care_group age;",
          "explanation": "ANCOVA menambahkan usia sebagai kovariat numerik."
        },
        {
          "code": "lsmeans care_group / pdiff cl;",
          "explanation": "Meminta LS-means, uji perbandingan, serta interval; opsi lanjutan memerlukan PROC GLM SAS yang sesuai."
        }
      ],
      "interpretation": [
        "N model = 16: 6 non-caregiver, 5 <7 jam, 5 ≥7 jam; yang hilang pada outcome/paparan tidak terpakai.",
        "Mean kasar 35,33 / 34,80 / 37,60 MET·jam/hari; p omnibus≈0,0734.",
        "LS-means pada age analitik rata-rata: 35,42 / 34,89 / 37,41; p kategori tersesuaikan≈0,0267.",
        "Perhitungan referensi OLS pada simulasi; bukan output asli SAS, bukan angka tesis. Interpreter playground mungkin belum mendukung ANCOVA/LSMEANS."
      ],
      "exercises": [
        {
          "title": "Bandingkan mean",
          "instruction": "Jalankan model kasar lalu model age-adjusted di SAS nyata jika simulator tidak mendukung.",
          "expectedResult": "Mean kasar dan LS-means berbeda; interpretasikan dengan model dan kovariat yang jelas."
        },
        {
          "title": "Bedakan p-value",
          "instruction": "Apakah p kategori ANCOVA ini sama dengan p tren <0,01 dari tesis?",
          "expectedResult": "Tidak. Data, model, dan hipotesis berbeda."
        }
      ]
    },
  ],

  takeaways: [
    'ANOVA digunakan untuk menguji perbedaan rata-rata antarkelompok.',
    'ANOVA membandingkan variasi antar kelompok dengan variasi dalam kelompok.',
    'CLASS mendefinisikan faktor kategorik.',
    'MODEL menentukan outcome dan faktor yang dianalisis.',
    'F-value dan p-value membantu mengevaluasi hipotesis nol.',
    'ANOVA yang signifikan tidak berarti seluruh kelompok berbeda.',
    'Tukey membantu mengidentifikasi pasangan kelompok yang berbeda.',
    'Periksa asumsi dan besarnya perbedaan sebelum menarik kesimpulan.',
    "ANCOVA memperhitungkan kovariat; mean kasar, LS-means, p omnibus, p kontras dan p tren menjawab pertanyaan berbeda.",
  ],

  quiz: {
    question:
      'Seorang peneliti membandingkan rata-rata asupan protein pada tiga kelompok caregiving dan memperoleh p-value ANOVA sebesar 0,01. Apa kesimpulan yang tepat?',

    options: [
      'Terdapat bukti bahwa tidak semua rata-rata populasi kelompok sama.',
      'Ketiga kelompok pasti berbeda satu sama lain.',
      'Caregiving terbukti menyebabkan penurunan asupan protein.',
      'Seluruh asumsi ANOVA pasti terpenuhi.',
    ],

    answer:
      'Terdapat bukti bahwa tidak semua rata-rata populasi kelompok sama.',

    explanation:
      'ANOVA menguji perbedaan rata-rata secara keseluruhan. Hasil signifikan menunjukkan bahwa terdapat bukti perbedaan, tetapi tidak langsung menjelaskan pasangan kelompok mana yang berbeda. Perbandingan lanjutan seperti Tukey dapat digunakan untuk menjawab pertanyaan tersebut.',
  },

  glossary: [
    {
      term: 'ANOVA',
      definition:
        'Metode statistik untuk menguji perbedaan rata-rata beberapa kelompok.',
    },
    {
      term: 'PROC GLM',
      definition:
        'Prosedur SAS untuk General Linear Model, termasuk ANOVA dan regresi linear.',
    },
    {
      term: 'Factor',
      definition:
        'Variabel kategorik yang membagi observasi menjadi beberapa kelompok.',
    },
    {
      term: 'Between-group Variation',
      definition:
        'Variasi yang berkaitan dengan perbedaan rata-rata antarkelompok.',
    },
    {
      term: 'Within-group Variation',
      definition:
        'Variasi nilai antarindividu dalam kelompok yang sama.',
    },
    {
      term: 'F-value',
      definition:
        'Rasio mean square yang digunakan untuk menguji hipotesis dalam ANOVA.',
    },
    {
      term: 'Degrees of Freedom (DF)',
      definition:
        'Jumlah informasi bebas yang digunakan dalam perhitungan statistik.',
    },
    {
      term: 'Post-hoc Test',
      definition:
        'Pengujian lanjutan untuk memeriksa perbedaan kelompok secara lebih spesifik.',
    },
    {
      term: 'Tukey Test',
      definition:
        'Metode perbandingan pasangan rata-rata dengan pengendalian kesalahan akibat banyak perbandingan.',
    },
    {
      term: 'Interaction',
      definition:
        'Kondisi ketika hubungan suatu faktor dengan outcome berbeda menurut faktor lainnya.',
    },
    {
      term: 'Homogeneity of Variance',
      definition:
        'Kondisi ketika varians populasi antarkelompok relatif sama.',
    },
    {
      term: 'Contrast',
      definition:
        'Perbandingan statistik tertentu antara rata-rata atau kombinasi rata-rata kelompok.',
    },
  ],
}

export default lesson
