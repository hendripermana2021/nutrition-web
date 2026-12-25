
import type { StudyLesson } from '../lessonTypes'

const lesson: StudyLesson = {
  topic: 'Ringkasan Statistik (PROC MEANS)',
  title: 'Statistik Deskriptif dan Distribusi Data',
  englishTitle: 'PROC MEANS',

  introduction:
    'PROC MEANS merupakan prosedur SAS untuk memahami karakteristik data numerik melalui statistik deskriptif. Prosedur ini membantu peneliti mengetahui jumlah data yang tersedia, nilai rata-rata, nilai tengah, variasi, nilai ekstrem, dan perbedaan karakteristik antar kelompok sebelum melakukan analisis statistik lanjutan.',

  objectives: [
    'Memahami tujuan PROC MEANS.',
    'Menghitung statistik deskriptif numerik.',
    'Membedakan mean, median, dan simpangan baku.',
    'Memahami persentil dan kuartil.',
    'Menggunakan CLASS dan BY untuk pengelompokan.',
    'Mendeteksi missing value dan pencilan.',
    'Menyimpan statistik ke dataset baru.',
    "Membaca mean, SD, median, N dan NMISS untuk variabel caregiving dan aktivitas dari data bersih.",
  ],

  analogy:
    "Bayangkan membandingkan tinggi tanaman dari tiga kebun. Rata-rata menunjukkan tinggi tipikal, simpangan baku menunjukkan seberapa beragam, N mengatakan berapa tanaman diukur, dan NMISS berapa yang belum diukur. Kebun dengan satu tanaman belum diukur tidak otomatis memiliki tinggi nol.",

  map: [
    'Siapkan dataset',
    'Periksa variabel numerik',
    'Pilih statistik deskriptif',
    'Tentukan kelompok',
    'Periksa missing value',
    'Evaluasi distribusi dan pencilan',
    'Interpretasikan hasil',
  ],

  formula: `/* Basic descriptive statistics */
proc means data=elderly
  n nmiss mean median std min max;
  var age protein energy;
run;

/* Grouped descriptive statistics */
proc means data=elderly
  n mean std median p25 p75;
  class care_group;
  var protein;
run;

/* Save summary statistics */
proc means data=elderly nway noprint;
  class care_group;
  var protein;

  output out=summary_data
    n=n_protein
    mean=mean_protein
    std=sd_protein;
run;`,

  sections: [
    {
      title: 'Apa Itu PROC MEANS?',

      paragraphs: [
        'PROC MEANS digunakan untuk menghitung statistik deskriptif dari variabel numerik. Prosedur ini biasanya digunakan pada tahap awal penelitian untuk memahami karakteristik data sebelum melakukan pengujian hipotesis atau membangun model regresi.',
        'Statistik deskriptif membantu menemukan pola, variasi, nilai hilang, dan kemungkinan kesalahan pengukuran.',
      ],

      points: [
        'Memeriksa karakteristik responden.',
        'Menghitung rata-rata asupan zat gizi.',
        'Mengetahui variasi aktivitas fisik.',
        'Mendeteksi nilai ekstrem.',
        'Membandingkan karakteristik antar kelompok.',
        'Memeriksa kualitas data sebelum analisis.',
      ],
    },

    {
      title: 'Ukuran Pemusatan Data',

      paragraphs: [
        'Ukuran pemusatan menggambarkan nilai yang mewakili bagian tengah atau pusat suatu kumpulan data.',
        'Mean menggunakan seluruh nilai numerik, sedangkan median menggunakan posisi tengah setelah data diurutkan. Karena itu, median biasanya lebih tahan terhadap nilai ekstrem.',
      ],

      points: [
        'MEAN: rata-rata seluruh nilai valid.',
        'MEDIAN: nilai tengah setelah data diurutkan.',
        'SUM: jumlah seluruh nilai valid.',
        'Mean cocok untuk menggambarkan pusat distribusi yang relatif simetris.',
        'Median sering lebih informatif untuk distribusi yang sangat miring.',
        'Mean dan median dapat berbeda ketika terdapat pencilan.',
      ],
    },

    {
      title: 'Ukuran Penyebaran Data',

      paragraphs: [
        'Ukuran penyebaran menunjukkan seberapa berbeda nilai antarobservasi. Dua kelompok dapat memiliki rata-rata yang sama tetapi variasi yang berbeda.',
        'Simpangan baku atau standard deviation menggambarkan penyebaran nilai di sekitar mean.',
      ],

      points: [
        'STD: simpangan baku sampel.',
        'VAR: varians sampel.',
        'MIN: nilai terkecil.',
        'MAX: nilai terbesar.',
        'RANGE: maksimum dikurangi minimum.',
        'STDERR: standard error dari mean.',
        'SD kecil menunjukkan nilai relatif berdekatan.',
        'SD besar menunjukkan nilai lebih beragam.',
        'Standard error berbeda dengan standard deviation.',
      ],
    },

    {
      title: 'Persentil dan Kuartil',

      paragraphs: [
        'Persentil menunjukkan posisi suatu nilai dalam distribusi data yang telah diurutkan. Kuartil membagi distribusi menjadi empat bagian.',
        'Interquartile Range atau IQR menggambarkan penyebaran bagian tengah data dan relatif tahan terhadap pencilan.',
      ],

      points: [
        'P25 atau Q1: kuartil pertama.',
        'P50 atau Q2: median.',
        'P75 atau Q3: kuartil ketiga.',
        'P90: persentil ke-90.',
        'P95: persentil ke-95.',
        'IQR = Q3 - Q1.',
        'Median dan IQR sering digunakan untuk data yang tidak simetris.',
      ],
    },

    {
      title: 'Jumlah Data Valid dan Missing Value',

      paragraphs: [
        'PROC MEANS umumnya menghitung statistik numerik berdasarkan nilai yang tidak hilang. Jumlah nilai valid dapat berbeda untuk setiap variabel meskipun berasal dari dataset yang sama.',
        'Missing value tidak boleh dianggap sebagai nol karena keduanya memiliki arti yang berbeda.',
      ],

      points: [
        'N: jumlah nilai yang tersedia.',
        'NMISS: jumlah nilai yang hilang.',
        'Missing value numerik ditulis dengan titik.',
        'Special missing seperti .A juga merupakan nilai hilang.',
        'Nilai nol merupakan nilai numerik yang valid.',
        'Mean yang sama belum tentu berasal dari jumlah data yang sama.',
        'Periksa pola missing value sebelum menarik kesimpulan.',
      ],
    },

    {
      title: 'Pengelompokan Menggunakan CLASS dan BY',

      paragraphs: [
        'CLASS memungkinkan statistik dihitung berdasarkan kategori, seperti kelompok usia atau kelompok caregiving, tanpa harus mengurutkan dataset terlebih dahulu.',
        'BY memproses setiap kelompok secara terpisah dan umumnya membutuhkan data yang telah diurutkan sesuai variabel BY.',
      ],

      points: [
        'CLASS care_group: ringkasan berdasarkan kelompok caregiving.',
        'CLASS care_group age_group: ringkasan berdasarkan beberapa kategori.',
        'BY care_group: memproses setiap kelompok secara terpisah.',
        'PROC SORT digunakan sebelum BY jika data belum terurut.',
        'NWAY membatasi dataset keluaran pada kombinasi CLASS paling rinci.',
        'MISSING memungkinkan kategori CLASS yang hilang ikut dihitung.',
      ],
    },

    {
      title: 'Memahami Distribusi dan Pencilan',

      paragraphs: [
        'Pencilan atau outlier adalah nilai yang sangat berbeda dari sebagian besar observasi lainnya. Pencilan dapat berasal dari variasi alami, kesalahan pengukuran, atau kesalahan memasukkan data.',
        'Mean dan simpangan baku cukup sensitif terhadap pencilan. Oleh karena itu, statistik deskriptif sebaiknya diperiksa bersama grafik distribusi dan data individu.',
      ],

      points: [
        'Distribusi simetris: mean dan median biasanya berdekatan.',
        'Distribusi miring ke kanan: mean sering lebih besar dari median.',
        'Distribusi miring ke kiri: mean sering lebih kecil dari median.',
        'MIN dan MAX membantu menemukan nilai ekstrem.',
        'Median lebih tahan terhadap pencilan dibandingkan mean.',
        'Pencilan tidak boleh langsung dihapus tanpa pemeriksaan.',
        'Statistik deskriptif tidak cukup untuk membuktikan distribusi normal.',
      ],
    },

    {
      title: 'Menyimpan Hasil Statistik',

      paragraphs: [
        'Seperti PROC SUMMARY, PROC MEANS juga dapat menyimpan statistik ke dataset baru menggunakan statement OUTPUT.',
        'Dataset hasil dapat digunakan kembali untuk membuat laporan, menghitung statistik tambahan, atau membandingkan kelompok.',
      ],

      points: [
        'OUTPUT OUT= menentukan nama dataset keluaran.',
        'MEAN= menentukan nama variabel rata-rata.',
        'STD= menyimpan simpangan baku.',
        'N= menyimpan jumlah nilai valid.',
        'AUTONAME menghasilkan nama statistik secara otomatis.',
        'NOPRINT menyembunyikan tampilan statistik langsung.',
      ],
    },
    {
      "title": "Penerapan tesis S2: ringkasan aktivitas dan durasi caregiving",
      "paragraphs": [
        "Studi 1 tesis Ivo Yuliana membandingkan aktivitas di tiga kategori waktu caregiving: non-caregiver, positif <7 jam/minggu, dan ≥7 jam/minggu. PROC MEANS dapat digunakan untuk deskripsi kasar sebelum ANCOVA dan analisis tren. Bukan untuk memperoleh mean tersesuaikan usia.",
        "FAO Dietary Assessment bab 3–4 membahas pengukuran diet serta keterbatasannya; jumlah jawaban valid dapat berbeda antarvariabel. WHO Basic Epidemiology bab 3–4 menempatkan deskripsi data sebelum inferensi."
      ],
      "points": [
        "Setelah audit, 19 individu; caregiving valid 17, aktivitas valid 18. Kategori caregiving valid 17, tetapi aktivitas valid dengan kategori lengkap hanya 16.",
        "Rata-rata aktivitas kasar simulasi: 35,33; 34,80; 37,60 MET·jam/hari. Mean tersesuaikan usia tesis (35,4; 34,9; 37,1) bukan keluaran latihan ini.",
        "Jika durasi caregiving menceng, laporkan median dan ukuran sebaran yang sesuai; jangan menyamakan SD dengan ketidakpastian mean."
      ]
    },
  ],

  example:
    'Seorang peneliti ingin mengetahui karakteristik asupan protein perempuan lansia berdasarkan waktu caregiving. Kelompok caregiving rendah memiliki mean protein 70 gram dengan SD 8 gram, sedangkan kelompok caregiving tinggi memiliki mean 50 gram dengan SD 10 gram. Hasil tersebut menggambarkan perbedaan karakteristik kedua kelompok, tetapi belum membuktikan bahwa caregiving menyebabkan perubahan asupan protein.',

  sasLabs: [
    {
      id: 'means-basic-statistics',

      title: 'Lab 1 — Statistik Deskriptif Dasar',

      description:
        'Menghitung statistik deskriptif usia, protein, dan energi pada data perempuan lansia.',

      initialCode: `/* Participant data */
data elderly;
  input id age protein energy;

  datalines;
1 65 60 1800
2 68 70 2000
3 70 50 1600
4 72 80 2100
5 75 65 1700
6 78 75 1900
;
run;

/* Inspect original data */
proc print data=elderly;
run;

/* Descriptive statistics */
proc means data=elderly
  n nmiss mean median std var
  min max range sum stderr;

  var age protein energy;
run;

/* Percentile statistics */
proc means data=elderly
  p25 p50 p75 p90 p95;

  var protein;
run;

/* Visualize individual observations */
proc sgplot data=elderly;
  scatter x=id y=protein;
run;`,

      codeExplanations: [
        {
          code: 'n nmiss',
          explanation:
            'Menghitung jumlah nilai valid dan nilai hilang.',
        },
        {
          code: 'mean median',
          explanation:
            'Menghitung rata-rata dan nilai tengah.',
        },
        {
          code: 'std var',
          explanation:
            'Mengukur variasi nilai antarresponden.',
        },
        {
          code: 'min max range',
          explanation:
            'Menampilkan nilai ekstrem dan rentang data.',
        },
        {
          code: 'stderr',
          explanation:
            'Menghitung standard error dari mean.',
        },
        {
          code: 'p25 p50 p75',
          explanation:
            'Menghitung kuartil pertama, median, dan kuartil ketiga.',
        },
      ],

      interpretation: [
        'Dataset memiliki 6 responden.',
        'Seluruh nilai protein tersedia.',
        'Mean protein sekitar 66,67 gram.',
        'Median protein adalah 67,5 gram.',
        'Minimum protein adalah 50 gram.',
        'Maksimum protein adalah 80 gram.',
        'Rentang protein adalah 30 gram.',
        'Mean energi adalah 1850 kcal.',
      ],

      exercises: [
        {
          title: 'Mengubah Nilai Protein',

          instruction:
            'Ubah protein ID 3 dari 50 menjadi 80 gram.',

          expectedResult:
            'Mean protein meningkat menjadi sekitar 71,67 gram.',
        },
        {
          title: 'Menambahkan Missing Value',

          instruction:
            'Ubah protein ID 6 menjadi titik.',

          expectedResult:
            'N menjadi 5, NMISS menjadi 1, dan mean menjadi 65 gram.',
        },
        {
          title: 'Memilih Statistik',

          instruction:
            'Gunakan hanya n mean std pada PROC MEANS pertama.',

          expectedResult:
            'Output hanya menampilkan statistik yang dipilih.',
        },
      ],
    },

    {
      id: 'means-outlier-distribution',

      title: 'Lab 2 — Mean, Median, dan Pencilan',

      description:
        'Mempelajari bagaimana satu nilai ekstrem dapat mengubah mean dan simpangan baku.',

      initialCode: `/* Data without an extreme value */
data normal_data;
  input id protein;

  datalines;
1 40
2 50
3 60
4 70
5 80
;
run;

/* Data containing an extreme value */
data extreme_data;
  input id protein;

  datalines;
1 40
2 50
3 60
4 70
5 300
;
run;

/* Statistics before an extreme value */
proc means data=normal_data
  n mean median std min max
  p25 p75;

  var protein;
run;

/* Statistics after an extreme value */
proc means data=extreme_data
  n mean median std min max
  p25 p75;

  var protein;
run;

/* Compare individual observations */
proc sgplot data=normal_data;
  scatter x=id y=protein;
run;

proc sgplot data=extreme_data;
  scatter x=id y=protein;
run;`,

      codeExplanations: [
        {
          code: 'data normal_data;',
          explanation:
            'Membuat dataset tanpa nilai ekstrem.',
        },
        {
          code: 'data extreme_data;',
          explanation:
            'Membuat dataset dengan satu nilai yang sangat besar.',
        },
        {
          code: 'mean median std',
          explanation:
            'Membandingkan pusat dan penyebaran kedua dataset.',
        },
        {
          code: 'p25 p75',
          explanation:
            'Memeriksa kuartil bawah dan atas.',
        },
      ],

      interpretation: [
        'Mean dataset pertama adalah 60 gram.',
        'Mean dataset kedua meningkat menjadi 104 gram.',
        'Median kedua dataset tetap 60 gram.',
        'SD dataset pertama sekitar 15,81 gram.',
        'SD dataset kedua sekitar 110,36 gram.',
        'Satu nilai ekstrem dapat meningkatkan mean dan SD secara drastis.',
        'Median lebih tahan terhadap nilai ekstrem.',
        'Nilai ekstrem perlu diperiksa, bukan langsung dihapus.',
      ],

      exercises: [
        {
          title: 'Memperbesar Pencilan',

          instruction:
            'Ubah nilai 300 menjadi 500.',

          expectedResult:
            'Mean menjadi 144 gram, sedangkan median tetap 60 gram.',
        },
        {
          title: 'Mengembalikan Nilai',

          instruction:
            'Ubah nilai ekstrem kembali menjadi 80.',

          expectedResult:
            'Kedua dataset menghasilkan statistik yang sama.',
        },
        {
          title: 'Memilih Statistik yang Tepat',

          instruction:
            'Bandingkan mean dan median ketika terdapat pencilan.',

          expectedResult:
            'Median lebih stabil dalam contoh ini.',
        },
      ],
    },

    {
      id: 'means-class-by',

      title: 'Lab 3 — Statistik Berdasarkan Kelompok',

      description:
        'Menggunakan CLASS dan BY untuk membandingkan karakteristik asupan protein antar kelompok caregiving.',

      initialCode: `/* Participant characteristics */
data elderly;
  input id care_group $ age protein;

  datalines;
1 Low 65 60
2 High 70 40
3 Low 68 70
4 High 72 50
5 Low 75 80
6 High 78 60
7 Low 80 70
8 High 82 .
;
run;

/* Overall statistics */
proc means data=elderly
  n nmiss mean median std;
  var age protein;
run;

/* Group statistics using CLASS */
proc means data=elderly
  n nmiss mean median std;
  class care_group;
  var age protein;
run;

/* Sort before BY processing */
proc sort data=elderly;
  by care_group;
run;

/* Group statistics using BY */
proc means data=elderly
  n nmiss mean median std;
  by care_group;
  var age protein;
run;`,

      codeExplanations: [
        {
          code: 'class care_group;',
          explanation:
            'Menghitung statistik berdasarkan kategori caregiving.',
        },
        {
          code: 'proc sort data=elderly;',
          explanation:
            'Mengurutkan dataset sebelum menggunakan BY.',
        },
        {
          code: 'by care_group;',
          explanation:
            'Memproses setiap kelompok secara terpisah.',
        },
        {
          code: 'var age protein;',
          explanation:
            'Menghitung statistik usia dan asupan protein.',
        },
      ],

      interpretation: [
        'Dataset memiliki 8 responden.',
        'Kelompok Low memiliki 4 responden.',
        'Kelompok High memiliki 4 responden.',
        'Mean protein kelompok Low adalah 70 gram.',
        'Mean protein kelompok High adalah 50 gram.',
        'Kelompok High hanya memiliki 3 nilai protein valid.',
        'Mean protein keseluruhan sekitar 61,43 gram.',
        'CLASS tidak membutuhkan pengurutan sebelumnya.',
        'BY membutuhkan pengurutan yang sesuai dalam latihan ini.',
      ],

      exercises: [
        {
          title: 'Memperbaiki Missing Value',

          instruction:
            'Ubah protein ID 8 menjadi 70 gram.',

          expectedResult:
            'Mean protein kelompok High menjadi 55 gram.',
        },
        {
          title: 'Memeriksa Jumlah Data',

          instruction:
            'Bandingkan N usia dan N protein pada kelompok High.',

          expectedResult:
            'N usia adalah 4, sedangkan N protein awal adalah 3.',
        },
        {
          title: 'Menghapus Pengurutan',

          instruction:
            'Hapus PROC SORT dan jalankan kembali program.',

          expectedResult:
            'CLASS tetap dapat digunakan, tetapi BY dapat menghasilkan error karena data belum terurut.',
        },
      ],
    },

    {
      id: 'means-output-dataset',

      title: 'Lab 4 — Membuat Dataset Statistik',

      description:
        'Menyimpan mean, median, simpangan baku, kuartil, dan jumlah nilai valid ke dataset baru.',

      initialCode: `/* Individual participant data */
data elderly;
  input id care_group $ protein;

  datalines;
1 Low 60
2 Low 70
3 Low 80
4 Low 70
5 High 40
6 High 50
7 High 60
8 High .
;
run;

/* Save descriptive statistics */
proc means data=elderly nway noprint;

  class care_group;

  var protein;

  output out=summary_data
    n=n_protein
    nmiss=missing_protein
    mean=mean_protein
    median=median_protein
    std=sd_protein
    p25=q1
    p75=q3;
run;

/* Calculate interquartile range */
data results;
  set summary_data;

  iqr = q3 - q1;
run;

/* Display final summary */
proc print data=results;
  var care_group
      n_protein
      missing_protein
      mean_protein
      median_protein
      sd_protein
      q1 q3 iqr;
run;

/* Inspect dataset structure */
proc contents data=results varnum;
run;`,

      codeExplanations: [
        {
          code: 'nway noprint',
          explanation:
            'Membatasi output pada kelompok rinci dan menyembunyikan tabel statistik langsung.',
        },
        {
          code: 'output out=summary_data',
          explanation:
            'Menyimpan statistik ke dataset baru.',
        },
        {
          code: 'p25=q1',
          explanation:
            'Menyimpan persentil ke-25 sebagai variabel q1.',
        },
        {
          code: 'p75=q3',
          explanation:
            'Menyimpan persentil ke-75 sebagai variabel q3.',
        },
        {
          code: 'iqr = q3 - q1;',
          explanation:
            'Menghitung rentang interkuartil.',
        },
      ],

      interpretation: [
        'Dataset awal memiliki 8 observasi.',
        'Dataset summary_data memiliki 2 observasi.',
        'Setiap baris mewakili satu kelompok caregiving.',
        'Mean kelompok Low adalah 70 gram.',
        'Median kelompok Low adalah 70 gram.',
        'SD kelompok Low sekitar 8,16 gram.',
        'Mean kelompok High adalah 50 gram.',
        'Median kelompok High adalah 50 gram.',
        'SD kelompok High adalah 10 gram.',
        'IQR menggambarkan penyebaran bagian tengah data.',
        'Dataset hasil dapat digunakan kembali untuk analisis lanjutan.',
      ],

      exercises: [
        {
          title: 'Menambahkan Statistik',

          instruction:
            'Tambahkan min=min_protein dan max=max_protein pada OUTPUT.',

          expectedResult:
            'Dataset summary_data memiliki dua variabel tambahan.',
        },
        {
          title: 'Menampilkan Statistik Langsung',

          instruction:
            'Hapus NOPRINT dan tambahkan n mean std pada header PROC MEANS.',

          expectedResult:
            'Statistik juga ditampilkan pada tab Results.',
        },
        {
          title: 'Menggunakan AUTONAME',

          instruction:
            'Ganti OUTPUT menjadi output out=summary_data mean= std= / autoname; dan sesuaikan DATA Step serta PROC PRINT berikutnya.',

          expectedResult:
            'Variabel protein_mean dan protein_std dibuat secara otomatis.',
        },
      ],
    },
    {
      "id": "phd-caregiver-means",
      "title": "Lab tesis: ringkasan data aktivitas",
      "description": "Hitung ringkasan total dan menurut kategori caregiving dengan dataset simulasi konsisten.",
      "initialCode": "/* Data sintetis; bukan data individu tesis. */\ndata care_raw;\n  input id age care_hours_week activity_mets_h_day skip_breakfast;\n  datalines;\n1 62 0 33 0\n2 65 0 35 0\n3 68 0 34 1\n4 71 0 36 0\n5 74 0 37 1\n6 63 2 35 0\n7 66 3 32 1\n8 69 4 36 0\n9 72 5 34 1\n10 75 6 37 0\n11 64 7 35 1\n12 67 10 38 1\n13 70 14 36 0\n14 73 21 40 1\n15 76 28 39 0\n16 67 . 35 0\n17 69 -2 36 1\n18 72 10 . 0\n19 74 0 37 2\n3 68 0 34 1\n;\nrun;\n\n/* ID 3 adalah duplikat identik yang sudah diaudit pada latihan. */\nproc sort data=care_raw out=care_unique nodupkey;\n  by id;\nrun;\n\ndata care_clean;\n  set care_unique;\n  flag_bad_care = 0;\n  flag_bad_skip = 0;\n  if care_hours_week ne . and care_hours_week < 0 then flag_bad_care = 1;\n  if flag_bad_care = 1 then care_hours_week = .;\n  if skip_breakfast ne . and skip_breakfast ne 0 and skip_breakfast ne 1 then flag_bad_skip = 1;\n  if flag_bad_skip = 1 then skip_breakfast = .;\n  care_group = .;\n  if care_hours_week = . then care_group = .;\n  else if care_hours_week < 0 then care_group = .;\n  else if care_hours_week = 0 then care_group = 0;\n  else if care_hours_week < 7 then care_group = 1;\n  else care_group = 2;\nrun;\n\nproc means data=care_clean n nmiss mean std median maxdec=2;\n  var age care_hours_week activity_mets_h_day;\nrun;\nproc means data=care_clean n nmiss mean std median maxdec=2;\n  class care_group;\n  var activity_mets_h_day;\nrun;",
      "codeExplanations": [
        {
          "code": "N NMISS",
          "explanation": "Jumlah nilai tidak hilang dan hilang per variabel."
        },
        {
          "code": "MEAN STD MEDIAN",
          "explanation": "Rata-rata, simpangan baku sampel, titik tengah urutan."
        },
        {
          "code": "CLASS care_group;",
          "explanation": "Pisahkan hasil menurut kelompok; kategori missing tidak masuk tabel kelompok secara default."
        },
        {
          "code": "MAXDEC=2",
          "explanation": "Atur presisi tampilan dua desimal."
        }
      ],
      "interpretation": [
        "Total clean: age N=19, mean 69,32, SD 4,19; care N=17, mean 6,47, SD 8,09, median 4; aktivitas N=18, mean 35,83, SD 2,01, median 36.",
        "Kelompok 0: N=6, mean 35,33, SD 1,63; kelompok 1: N=5, mean 34,80, SD 1,92; kelompok 2: N=5, mean 37,60, SD 2,07, NMISS=1.",
        "Aktivitas di ringkasan total N=18, sementara tiga kelompok hanya N=16 karena dua orang tidak punya kategori."
      ],
      "exercises": [
        {
          "title": "Periksa denominator",
          "instruction": "Bandingkan output keseluruhan dengan output CLASS.",
          "expectedResult": "18 aktivitas valid keseluruhan dan 16 aktivitas dengan kategori valid."
        },
        {
          "title": "Tambahkan missing class",
          "instruction": "Tambahkan opsi MISSING pada PROC MEANS kedua.",
          "expectedResult": "Kelompok missing terlihat dengan 2 aktivitas valid; mean 35,50."
        },
        {
          "title": "Interpretasi",
          "instruction": "Apakah mean 37,60 membuktikan caregiving meningkatkan aktivitas?",
          "expectedResult": "Tidak; mean kasar dari data simulasi, tanpa pengendalian perancu."
        }
      ]
    },
  ],

  takeaways: [
    'PROC MEANS menghitung statistik deskriptif numerik.',
    'Mean dan median menggambarkan pusat data.',
    'SD menggambarkan penyebaran data.',
    'Standard error menggambarkan ketidakpastian estimasi mean.',
    'Persentil membantu memahami distribusi data.',
    'N dan NMISS membantu memeriksa kualitas data.',
    'CLASS dan BY memungkinkan analisis berdasarkan kelompok.',
    'Mean dan SD sensitif terhadap pencilan.',
    'Median dan IQR sering berguna untuk distribusi miring.',
    'OUTPUT menyimpan statistik ke dataset baru.',
    'Statistik deskriptif tidak membuktikan hubungan sebab-akibat.',
    "Laporkan N/NMISS bersama mean/median dan SD; mean kasar tidak sama dengan adjusted mean.",
  ],

  quiz: {
    question:
      'Data protein terdiri dari 40, 50, 60, 70, dan 300 gram. Statistik mana yang lebih tahan terhadap pengaruh nilai ekstrem 300 gram?',

    options: [
      'Median',
      'Mean',
      'Standard deviation',
      'Range',
    ],

    answer: 'Median',

    explanation:
      'Median ditentukan berdasarkan posisi tengah data yang telah diurutkan. Nilai 300 gram meningkatkan mean dan penyebaran secara drastis, tetapi median tetap 60 gram.',
  },

  glossary: [
    {
      term: 'Descriptive Statistics',
      definition:
        'Statistik yang digunakan untuk menggambarkan karakteristik data.',
    },
    {
      term: 'Mean',
      definition:
        'Jumlah seluruh nilai valid dibagi jumlah nilai valid.',
    },
    {
      term: 'Median',
      definition:
        'Nilai tengah dari data yang telah diurutkan.',
    },
    {
      term: 'Standard Deviation',
      definition:
        'Ukuran penyebaran nilai di sekitar mean.',
    },
    {
      term: 'Variance',
      definition:
        'Ukuran variasi yang merupakan kuadrat simpangan baku.',
    },
    {
      term: 'Standard Error',
      definition:
        'Ukuran ketidakpastian estimasi suatu statistik, seperti mean.',
    },
    {
      term: 'Range',
      definition:
        'Selisih antara nilai maksimum dan minimum.',
    },
    {
      term: 'Percentile',
      definition:
        'Nilai yang menunjukkan posisi tertentu dalam distribusi data.',
    },
    {
      term: 'Quartile',
      definition:
        'Nilai yang membagi distribusi data menjadi empat bagian.',
    },
    {
      term: 'Interquartile Range (IQR)',
      definition:
        'Selisih antara kuartil ketiga dan kuartil pertama.',
    },
    {
      term: 'Outlier',
      definition:
        'Observasi yang sangat berbeda dari sebagian besar observasi lainnya.',
    },
    {
      term: 'Skewness',
      definition:
        'Karakteristik yang menggambarkan ketidaksimetrisan distribusi.',
    },
    {
      term: 'N',
      definition:
        'Jumlah nilai yang tidak hilang pada variabel analisis.',
    },
    {
      term: 'NMISS',
      definition:
        'Jumlah nilai yang hilang pada variabel analisis.',
    },
    {
      term: 'CLASS',
      definition:
        'Statement untuk membentuk ringkasan berdasarkan kategori.',
    },
    {
      term: 'BY',
      definition:
        'Statement untuk memproses kelompok data secara terpisah.',
    },
  ],
}

export default lesson
