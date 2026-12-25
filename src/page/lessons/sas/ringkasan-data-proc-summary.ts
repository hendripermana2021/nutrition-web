
import type { StudyLesson } from '../lessonTypes'

const lesson: StudyLesson = {
  topic: 'Ringkasan Data (PROC SUMMARY)',
  title: 'Agregasi dan Ringkasan Data Penelitian',
  englishTitle: 'PROC SUMMARY',

  introduction:
    'PROC SUMMARY digunakan untuk merangkum banyak observasi menjadi statistik yang lebih sederhana, seperti jumlah, rata-rata, minimum, maksimum, dan simpangan baku. Hasil ringkasan dapat disimpan sebagai dataset baru untuk digunakan dalam laporan atau analisis lanjutan.',

  objectives: [
    'Memahami tujuan PROC SUMMARY.',
    'Membedakan PROC SUMMARY dan PROC MEANS.',
    'Memahami agregasi menggunakan CLASS dan BY.',
    'Memahami fungsi NWAY, _TYPE_, dan _FREQ_.',
    'Menyimpan statistik ke dataset baru.',
    'Menghindari kesalahan dalam agregasi data.',
    "Membuat dataset ringkasan kategori caregiving untuk tabel deskriptif dan memeriksa _FREQ_ versus N.",
  ],

  analogy:
    "Seperti membuat rekap nilai per kelas: dari daftar semua siswa, buat satu baris untuk setiap kelas. Jumlah siswa di kelas tidak sama dengan jumlah siswa yang mengikuti ujian. Rekap sangat praktis, tetapi tidak lagi berisi nilai per orang.",

  map: [
    'Siapkan data individu',
    'Tentukan kelompok',
    'Pilih variabel numerik',
    'Hitung statistik',
    'Simpan dataset ringkasan',
    'Validasi hasil agregasi',
  ],

  formula: `/* Basic aggregation */
proc summary data=elderly nway;
  class care_group;
  var protein energy;

  output out=summary_data
    n=n_protein n_energy
    mean=mean_protein mean_energy;
run;

/* Display summary dataset */
proc print data=summary_data;
run;

/* Display statistics directly */
proc summary data=elderly print;
  var protein;
run;`,

  sections: [
    {
      title: 'Apa Itu Agregasi Data?',

      paragraphs: [
        'Agregasi adalah proses menggabungkan beberapa observasi menjadi sebuah ringkasan. Misalnya, data asupan protein dari 100 responden diringkas menjadi rata-rata protein berdasarkan kelompok usia.',
        'Agregasi mengubah tingkat data. Sebelumnya satu baris mewakili satu responden, setelah agregasi satu baris dapat mewakili satu kelompok.',
      ],

      points: [
        'Data individu: satu baris untuk setiap responden.',
        'Data agregat: satu baris untuk setiap kelompok.',
        'N: jumlah nilai numerik yang tersedia.',
        'NMISS: jumlah nilai yang hilang.',
        'MEAN: rata-rata.',
        'SUM: jumlah seluruh nilai yang tersedia.',
        'MIN dan MAX: nilai terkecil dan terbesar.',
        'STD: simpangan baku.',
        'MEDIAN: nilai tengah.',
      ],
    },

    {
      title: 'PROC SUMMARY vs PROC MEANS',

      paragraphs: [
        'PROC SUMMARY dan PROC MEANS memiliki banyak kemampuan statistik yang sama. Perbedaan utama dalam penggunaan sehari-hari adalah bentuk output yang biasanya dihasilkan.',
        'PROC MEANS secara default menampilkan statistik, sedangkan PROC SUMMARY secara default tidak menampilkannya. PROC SUMMARY sering digunakan bersama OUTPUT untuk membuat dataset ringkasan.',
      ],

      points: [
        'PROC MEANS: cocok untuk pemeriksaan statistik secara langsung.',
        'PROC SUMMARY: cocok untuk membuat dataset agregat.',
        'Keduanya dapat menggunakan CLASS, BY, VAR, dan OUTPUT.',
        'Opsi PRINT meminta PROC SUMMARY menampilkan hasil.',
        'Dataset ringkasan dapat digunakan oleh prosedur SAS lainnya.',
      ],
    },

    {
      title: 'Pengelompokan Menggunakan CLASS dan BY',

      paragraphs: [
        'CLASS digunakan untuk menghitung statistik berdasarkan kategori tertentu. Misalnya, rata-rata protein berdasarkan kelompok caregiving.',
        'BY juga menghasilkan statistik berdasarkan kelompok, tetapi data biasanya harus diurutkan terlebih dahulu sesuai variabel BY. CLASS tidak memerlukan pengurutan tersebut.',
      ],

      points: [
        'CLASS care_group: ringkasan berdasarkan kelompok caregiving.',
        'CLASS care_group age_group: ringkasan berdasarkan kombinasi kategori.',
        'BY care_group: memproses setiap kelompok secara terpisah.',
        'PROC SORT biasanya digunakan sebelum BY.',
        'Variabel CLASS dapat berupa karakter atau numerik.',
        'Nilai CLASS yang hilang secara default tidak dimasukkan, kecuali menggunakan opsi MISSING.',
      ],
    },

    {
      title: 'Memahami NWAY',

      paragraphs: [
        'Ketika menggunakan beberapa variabel CLASS, PROC SUMMARY dapat menghasilkan ringkasan keseluruhan, ringkasan berdasarkan satu variabel, dan ringkasan berdasarkan kombinasi seluruh variabel.',
        'NWAY membatasi dataset keluaran agar hanya berisi kombinasi kelompok yang paling rinci.',
      ],

      points: [
        'CLASS care_group age_group tanpa NWAY dapat menghasilkan beberapa tingkat ringkasan.',
        'Ringkasan keseluruhan: seluruh responden.',
        'Ringkasan caregiving: berdasarkan care_group.',
        'Ringkasan usia: berdasarkan age_group.',
        'Ringkasan kombinasi: berdasarkan care_group dan age_group.',
        'NWAY hanya mempertahankan tingkat kombinasi paling rinci.',
        'NWAY membantu menghindari pencampuran subtotal dengan kelompok rinci.',
      ],
    },

    {
      title: 'Memahami _TYPE_ dan _FREQ_',

      paragraphs: [
        'PROC SUMMARY biasanya menghasilkan dua variabel otomatis pada dataset keluaran, yaitu _TYPE_ dan _FREQ_. Keduanya membantu menjelaskan tingkat agregasi dan jumlah observasi dalam kelompok.',
        '_FREQ_ menghitung jumlah observasi yang masuk ke kelompok, sedangkan N menghitung jumlah nilai yang tidak hilang pada variabel numerik tertentu. Oleh karena itu, nilainya tidak selalu sama.',
      ],

      points: [
        '_TYPE_: menunjukkan kombinasi variabel CLASS yang digunakan.',
        '_TYPE_ = 0: ringkasan seluruh data.',
        'Untuk dua variabel CLASS, _TYPE_ = 3 menunjukkan kombinasi keduanya.',
        '_FREQ_: jumlah observasi yang masuk ke kelompok.',
        'N: jumlah nilai valid pada variabel analisis.',
        'NMISS: jumlah nilai hilang pada variabel analisis.',
        'Jika kelompok memiliki 10 observasi dan 2 nilai protein hilang, _FREQ_ = 10 dan N protein = 8.',
      ],
    },

    {
      title: 'Menyimpan Statistik Menggunakan OUTPUT',

      paragraphs: [
        'Statement OUTPUT digunakan untuk menyimpan hasil statistik ke dataset baru. Dataset tersebut dapat diperiksa, digabungkan, divisualisasikan, atau digunakan dalam analisis lanjutan.',
        'Gunakan nama variabel keluaran yang jelas agar statistik tidak tertukar dengan nilai individu.',
      ],

      points: [
        'OUT=summary_data: nama dataset keluaran.',
        'MEAN=mean_protein: menyimpan rata-rata protein.',
        'N=n_protein: menyimpan jumlah nilai protein valid.',
        'NMISS=missing_protein: menyimpan jumlah protein yang hilang.',
        'STD=sd_protein: menyimpan simpangan baku protein.',
        'SUM=total_protein: menyimpan jumlah protein.',
        'AUTONAME: membuat nama statistik secara otomatis.',
      ],
    },

    {
      title: 'Kesalahan yang Harus Dihindari',

      paragraphs: [
        'Dataset agregat tidak lagi menyimpan seluruh informasi individu. Dua kelompok dengan rata-rata yang sama dapat memiliki jumlah responden dan variasi yang berbeda.',
        'Menghitung rata-rata dari rata-rata kelompok tanpa memperhatikan jumlah observasi dapat menghasilkan kesimpulan yang salah.',
      ],

      points: [
        'Jangan mencampurkan subtotal dengan kelompok rinci.',
        'Jangan menganggap _FREQ_ selalu sama dengan N.',
        'Periksa duplikasi sebelum melakukan agregasi.',
        'Perhatikan nilai hilang pada variabel CLASS.',
        'Gunakan jumlah nilai valid sebagai bobot ketika menggabungkan rata-rata kelompok.',
        'Jangan menggantikan data individu dengan data agregat jika analisis membutuhkan variasi individu.',
      ],
    },
    {
      "title": "Penerapan tesis S2: menyiapkan tabel deskriptif",
      "paragraphs": [
        "Dalam Studi 1 Ivo Yuliana, tiga kategori caregiving membantu menyajikan ukuran aktivitas dalam tabel. PROC SUMMARY merupakan cara membuat dataset ringkasan kasar yang dapat dicetak atau divisualisasikan. Ini adalah latihan baru, bukan sintaks asli tesis.",
        "FAO Dietary Assessment bab 3–4 mendukung pencatatan karakteristik pengukuran; WHO Basic Epidemiology bab 3–4 menekankan pembacaan denominators dan konteks desain. Rekap tidak menggantikan data individu untuk ANCOVA."
      ],
      "points": [
        "NWAY hanya mempertahankan tingkat kombinasi kategori paling rinci. Dengan satu CLASS, _TYPE_=1.",
        "_FREQ_ menghitung observasi dalam kelompok, termasuk aktivitas missing; N menghitung aktivitas valid.",
        "Kelompok ≥7 jam punya 6 peserta tetapi hanya 5 nilai aktivitas; jangan melaporkan mean berdasarkan 6 observasi."
      ]
    },
  ],

  example:
    'Dalam penelitian perempuan lansia, kelompok caregiving rendah memiliki 80 responden dengan rata-rata protein 70 gram, sedangkan kelompok caregiving tinggi memiliki 20 responden dengan rata-rata 50 gram. PROC SUMMARY dapat menghasilkan dua baris ringkasan. Rata-rata seluruh responden adalah (80 × 70 + 20 × 50) / 100 = 66 gram, bukan (70 + 50) / 2 = 60 gram.',

  sasLabs: [
    {
      id: 'summary-basic-statistics',

      title: 'Lab 1 — Memahami Statistik Ringkasan',

      description:
        'Menggunakan PROC MEANS untuk memahami statistik dasar yang juga digunakan dalam PROC SUMMARY.',

      initialCode: `/* Participant data */
data elderly;
  input id age protein energy;

  datalines;
1 65 60 1800
2 68 70 2000
3 70 50 1600
4 72 80 2100
5 75 . 1700
6 78 65 1900
;
run;

/* Inspect original data */
proc print data=elderly;
run;

/* Calculate summary statistics */
proc means data=elderly n nmiss mean
           std min max median;
  var protein energy;
run;

/* Visualize individual values */
proc sgplot data=elderly;
  scatter x=id y=protein;
run;`,

      codeExplanations: [
        {
          code: 'var protein energy;',
          explanation:
            'Menentukan variabel numerik yang akan diringkas.',
        },
        {
          code: 'n nmiss',
          explanation:
            'Menghitung jumlah nilai tersedia dan nilai hilang.',
        },
        {
          code: 'mean std min max median',
          explanation:
            'Menghitung rata-rata, simpangan baku, minimum, maksimum, dan median.',
        },
      ],

      interpretation: [
        'Dataset memiliki 6 responden.',
        'Protein memiliki 5 nilai valid dan 1 missing value.',
        'Rata-rata protein adalah 65 gram.',
        'Median protein adalah 65 gram.',
        'Protein minimum adalah 50 gram.',
        'Protein maksimum adalah 80 gram.',
        'Rata-rata energi adalah 1850 kcal.',
        'Jumlah nilai valid dapat berbeda antarvariabel.',
      ],

      exercises: [
        {
          title: 'Mengubah Nilai Hilang',

          instruction:
            'Ubah protein ID 5 dari missing menjadi 75 gram.',

          expectedResult:
            'N menjadi 6, NMISS menjadi 0, dan mean menjadi sekitar 66,67 gram.',
        },
        {
          title: 'Memilih Variabel',

          instruction:
            'Tambahkan age pada statement VAR.',

          expectedResult:
            'Statistik usia ikut ditampilkan.',
        },
        {
          title: 'Memahami Median',

          instruction:
            'Ubah protein ID 4 dari 80 menjadi 200 gram.',

          expectedResult:
            'Mean meningkat menjadi 89 gram, tetapi median tetap 65 gram.',
        },
      ],
    },

    {
      id: 'summary-group-aggregation',

      title: 'Lab 2 — Ringkasan Berdasarkan Kelompok',

      description:
        'Memahami agregasi kelompok caregiving menggunakan DATA Step dan PROC MEANS sebagai pendekatan sementara sebelum PROC SUMMARY tersedia.',

      initialCode: `/* Individual participant data */
data elderly;
  length care_group $ 12;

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

/* Inspect groups */
proc freq data=elderly;
  tables care_group;
run;

/* Extract Low group */
data low_group;
  set elderly;
  if care_group = 'Low';
run;

/* Extract High group */
data high_group;
  set elderly;
  if care_group = 'High';
run;

/* Overall statistics */
proc means data=elderly n nmiss mean;
  var protein;
run;

/* Low group statistics */
proc means data=low_group n nmiss mean;
  var protein;
run;

/* High group statistics */
proc means data=high_group n nmiss mean;
  var protein;
run;`,

      codeExplanations: [
        {
          code: 'if care_group = "Low";',
          explanation:
            'Memilih observasi dari kelompok caregiving rendah.',
        },
        {
          code: 'if care_group = "High";',
          explanation:
            'Memilih observasi dari kelompok caregiving tinggi.',
        },
        {
          code: 'proc means data=low_group;',
          explanation:
            'Menghitung statistik khusus kelompok Low.',
        },
      ],

      interpretation: [
        'Dataset awal memiliki 8 observasi.',
        'Kelompok Low memiliki 4 observasi dan 4 nilai protein valid.',
        'Kelompok High memiliki 4 observasi dan 3 nilai protein valid.',
        'Rata-rata protein kelompok Low adalah 70 gram.',
        'Rata-rata protein kelompok High adalah 50 gram.',
        'Rata-rata protein keseluruhan sekitar 61,43 gram.',
        'Jumlah anggota kelompok tidak selalu sama dengan jumlah nilai valid.',
        'Pemisahan dataset ini merupakan pendekatan manual untuk memahami fungsi CLASS.',
      ],

      exercises: [
        {
          title: 'Memahami Missing Value',

          instruction:
            'Ubah protein ID 8 menjadi 70 gram.',

          expectedResult:
            'N kelompok High menjadi 4 dan rata-ratanya menjadi 55 gram.',
        },
        {
          title: 'Membandingkan Kelompok',

          instruction:
            'Bandingkan mean kelompok Low dan High.',

          expectedResult:
            'Selisih rata-rata awal adalah 20 gram.',
        },
        {
          title: 'Mengubah Keanggotaan Kelompok',

          instruction:
            'Ubah care_group ID 4 dari Low menjadi High.',

          expectedResult:
            'Jumlah observasi Low menjadi 3 dan High menjadi 5.',
        },
      ],
    },

    {
      id: 'summary-weighted-mean',

      title: 'Lab 3 — Menggabungkan Rata-rata Kelompok',

      description:
        'Memahami mengapa rata-rata dari beberapa kelompok harus mempertimbangkan jumlah nilai valid pada setiap kelompok.',

      initialCode: `/* Example of aggregated data */
data summary_data;
  length care_group $ 12;

  input care_group $ n_protein mean_protein;

  datalines;
Low 80 70
High 20 50
;
run;

/* Calculate group totals */
data group_totals;
  set summary_data;

  total_protein = n_protein * mean_protein;
run;

proc print data=group_totals;
run;

/* Unweighted average of group means */
proc means data=summary_data mean;
  var mean_protein;
run;

/* Calculate overall weighted mean */
data overall;
  input n_low mean_low n_high mean_high;

  datalines;
80 70 20 50
;
run;

data results;
  set overall;

  total_n = n_low + n_high;

  total_protein =
    n_low * mean_low +
    n_high * mean_high;

  weighted_mean = total_protein / total_n;

  unweighted_mean = (mean_low + mean_high) / 2;

  difference = weighted_mean - unweighted_mean;
run;

proc print data=results;
  var total_n total_protein
      weighted_mean unweighted_mean difference;
run;`,

      codeExplanations: [
        {
          code: 'total_protein = n_protein * mean_protein;',
          explanation:
            'Menghitung kembali jumlah nilai protein dari rata-rata dan jumlah nilai valid.',
        },
        {
          code: 'weighted_mean = total_protein / total_n;',
          explanation:
            'Menghitung rata-rata gabungan dengan memperhatikan jumlah nilai valid.',
        },
        {
          code: 'unweighted_mean = (mean_low + mean_high) / 2;',
          explanation:
            'Menghitung rata-rata kelompok tanpa memperhatikan ukurannya.',
        },
      ],

      interpretation: [
        'Kelompok Low memiliki 80 nilai valid dengan mean 70 gram.',
        'Kelompok High memiliki 20 nilai valid dengan mean 50 gram.',
        'Jumlah nilai protein keseluruhan adalah 6600 gram.',
        'Weighted mean adalah 66 gram.',
        'Unweighted mean adalah 60 gram.',
        'Perbedaan kedua hasil adalah 6 gram.',
        'Weighted mean menghasilkan rata-rata individu gabungan yang tepat berdasarkan ringkasan tersebut.',
        'Dataset ringkasan pada latihan ini dimasukkan secara manual.',
      ],

      exercises: [
        {
          title: 'Ukuran Kelompok Sama',

          instruction:
            'Ubah jumlah nilai valid kedua kelompok menjadi 50 pada kedua DATALINES yang terkait.',

          expectedResult:
            'Weighted mean dan unweighted mean sama-sama menjadi 60 gram.',
        },
        {
          title: 'Kelompok High Lebih Besar',

          instruction:
            'Ubah N kelompok Low menjadi 20 dan High menjadi 80 pada kedua DATALINES yang terkait.',

          expectedResult:
            'Weighted mean menjadi 54 gram.',
        },
        {
          title: 'Memahami Pengaruh Bobot',

          instruction:
            'Ubah jumlah nilai valid Low menjadi 90 dan High menjadi 10 pada kedua DATALINES yang terkait.',

          expectedResult:
            'Weighted mean menjadi 68 gram.',
        },
      ],
    },
    {
      "id": "phd-caregiver-summary",
      "title": "Lab tesis: membuat tabel ringkasan aktivitas",
      "description": "Buat tiga baris ringkasan dari data bersih dan audit jumlah peserta.",
      "initialCode": "/* Data sintetis; bukan data individu tesis. */\ndata care_raw;\n  input id age care_hours_week activity_mets_h_day skip_breakfast;\n  datalines;\n1 62 0 33 0\n2 65 0 35 0\n3 68 0 34 1\n4 71 0 36 0\n5 74 0 37 1\n6 63 2 35 0\n7 66 3 32 1\n8 69 4 36 0\n9 72 5 34 1\n10 75 6 37 0\n11 64 7 35 1\n12 67 10 38 1\n13 70 14 36 0\n14 73 21 40 1\n15 76 28 39 0\n16 67 . 35 0\n17 69 -2 36 1\n18 72 10 . 0\n19 74 0 37 2\n3 68 0 34 1\n;\nrun;\n\n/* ID 3 adalah duplikat identik yang sudah diaudit pada latihan. */\nproc sort data=care_raw out=care_unique nodupkey;\n  by id;\nrun;\n\ndata care_clean;\n  set care_unique;\n  flag_bad_care = 0;\n  flag_bad_skip = 0;\n  if care_hours_week ne . and care_hours_week < 0 then flag_bad_care = 1;\n  if flag_bad_care = 1 then care_hours_week = .;\n  if skip_breakfast ne . and skip_breakfast ne 0 and skip_breakfast ne 1 then flag_bad_skip = 1;\n  if flag_bad_skip = 1 then skip_breakfast = .;\n  care_group = .;\n  if care_hours_week = . then care_group = .;\n  else if care_hours_week < 0 then care_group = .;\n  else if care_hours_week = 0 then care_group = 0;\n  else if care_hours_week < 7 then care_group = 1;\n  else care_group = 2;\nrun;\n\nproc summary data=care_clean nway;\n  class care_group;\n  var activity_mets_h_day;\n  output out=care_activity_summary\n    n=n_activity nmiss=nmiss_activity\n    mean=mean_activity std=sd_activity;\nrun;\nproc print data=care_activity_summary;\nrun;",
      "codeExplanations": [
        {
          "code": "NWAY",
          "explanation": "Hanya kombinasi kategori paling rinci, bukan subtotal keseluruhan."
        },
        {
          "code": "CLASS care_group;",
          "explanation": "Mengelompokkan menurut kategori caregiving."
        },
        {
          "code": "OUTPUT OUT=care_activity_summary",
          "explanation": "Menyimpan hasil sebagai dataset SAS baru."
        },
        {
          "code": "N= N_activity NMISS= NMISS_activity",
          "explanation": "Membedakan nilai valid dan nilai hilang di setiap kelompok."
        },
        {
          "code": "_FREQ_",
          "explanation": "Jumlah baris input di kategori tersebut, bukan jumlah valid outcome."
        }
      ],
      "interpretation": [
        "Tiga baris: grup 0, 1, 2; _TYPE_=1.",
        "_FREQ_=6, 5, 6; n_activity=6, 5, 5; nmiss_activity=0, 0, 1.",
        "Mean aktivitas 35,33; 34,80; 37,60. Dua individu dengan kategori missing tidak masuk rekap default."
      ],
      "exercises": [
        {
          "title": "Hapus NWAY",
          "instruction": "Jalankan tanpa NWAY.",
          "expectedResult": "Muncul tambahan ringkasan keseluruhan (_TYPE_=0) untuk 17 baris berkategori valid; N aktivitas=16."
        },
        {
          "title": "Bandingkan N dengan _FREQ_",
          "instruction": "Lihat kelompok 2.",
          "expectedResult": "_FREQ_=6 tetapi N=5 karena satu outcome missing."
        },
        {
          "title": "Tabel laporan",
          "instruction": "Buat judul kolom dengan unit.",
          "expectedResult": "Mean aktivitas (MET·jam/hari), SD, N valid, NMISS."
        }
      ]
    },
  ],

  takeaways: [
    'PROC SUMMARY merangkum data individu menjadi statistik agregat.',
    'CLASS dan BY digunakan untuk membentuk kelompok.',
    'NWAY membatasi keluaran pada tingkat kombinasi CLASS paling rinci.',
    '_TYPE_ menunjukkan tingkat agregasi.',
    '_FREQ_ menunjukkan jumlah observasi dalam kelompok.',
    'N menunjukkan jumlah nilai numerik yang tidak hilang.',
    'OUTPUT menyimpan statistik ke dataset baru.',
    'Rata-rata gabungan harus mempertimbangkan jumlah nilai valid.',
    'Data agregat tidak selalu dapat menggantikan data individu.',
    "Dataset rekap memudahkan tabel, tetapi tetap simpan data individu, N valid dan informasi missing.",
  ],

  quiz: {
    question:
      'Kelompok A memiliki 80 responden dengan mean 70, sedangkan kelompok B memiliki 20 responden dengan mean 50. Jika seluruh nilai tersedia, berapa mean keseluruhan?',

    options: [
      '66',
      '60',
      '70',
      '50',
    ],

    answer: '66',

    explanation:
      'Mean keseluruhan harus mempertimbangkan jumlah responden setiap kelompok, yaitu (80 × 70 + 20 × 50) / 100 = 66.',
  },

  glossary: [
    {
      term: 'Aggregation',
      definition:
        'Proses merangkum beberapa observasi menjadi statistik pada tingkat kelompok.',
    },
    {
      term: 'Summary Statistics',
      definition:
        'Statistik yang menggambarkan karakteristik data, seperti mean, median, dan simpangan baku.',
    },
    {
      term: 'CLASS',
      definition:
        'Statement yang menentukan variabel pengelompokan dalam prosedur statistik.',
    },
    {
      term: 'BY',
      definition:
        'Statement yang memproses data secara terpisah berdasarkan kelompok.',
    },
    {
      term: 'NWAY',
      definition:
        'Opsi yang membatasi dataset keluaran pada kombinasi seluruh variabel CLASS.',
    },
    {
      term: '_TYPE_',
      definition:
        'Variabel otomatis yang menunjukkan tingkat atau kombinasi agregasi.',
    },
    {
      term: '_FREQ_',
      definition:
        'Variabel otomatis yang menunjukkan jumlah observasi dalam kelompok.',
    },
    {
      term: 'OUTPUT',
      definition:
        'Statement untuk menyimpan hasil statistik ke dataset baru.',
    },
    {
      term: 'Weighted Mean',
      definition:
        'Rata-rata yang memperhitungkan bobot setiap nilai atau kelompok.',
    },
    {
      term: 'Granularity',
      definition:
        'Tingkat kerincian data, misalnya tingkat individu, kelompok, atau wilayah.',
    },
  ],
}

export default lesson
