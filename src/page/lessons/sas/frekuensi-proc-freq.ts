
import type { StudyLesson } from '../lessonTypes'

// Pengayaan tesis S2 Ivo Yuliana (2026), Ehime University.
// Lab tambahan menggunakan data sintetis; bukan data individual atau code SAS asli tesis.
// Opsi SAS lanjutan perlu dijalankan pada SAS nyata jika belum didukung simulator.

const lesson: StudyLesson = {
  topic: 'Frekuensi dan Tabel Silang (PROC FREQ)',
  title: 'Memahami Distribusi dan Hubungan Antar Kategori',
  englishTitle: 'Frequency and Cross-tabulation (PROC FREQ)',

  introduction:
    'PROC FREQ adalah prosedur SAS untuk menghitung jumlah dan persentase setiap kategori dalam dataset. Prosedur ini juga dapat digunakan untuk membandingkan dua variabel kategorik melalui tabel silang (cross-tabulation). Dalam penelitian gizi, PROC FREQ membantu memahami karakteristik responden, distribusi status gizi, kebiasaan makan, dan hubungan antarvariabel kategorik.',

  objectives: [
    'Memahami pengertian frekuensi dan persentase.',
    'Menggunakan PROC FREQ untuk merangkum data kategorik.',
    'Memahami tabel frekuensi dan tabel silang.',
    'Membedakan persentase baris, kolom, dan total.',
    'Memahami dasar pengujian Chi-square.',
    'Mengidentifikasi kategori yang salah dan data hilang.',
    "Memeriksa frekuensi mentah caregiving dan perilaku makan serta membedakannya dari proporsi adjusted tesis.",
  ],

  analogy:
    "PROC FREQ seperti menghitung jumlah siswa pada setiap pilihan dan mengubahnya menjadi persentase. Tabel silang memperlihatkan bagaimana dua pilihan muncul bersama.",

  map: [
    'Pilih variabel kategorik',
    'Identifikasi setiap kategori',
    'Hitung jumlah dan persentase',
    'Buat tabel frekuensi',
    'Buat tabel silang jika diperlukan',
    'Periksa hubungan antarvariabel',
    'Interpretasikan hasil',
  ],

  formula: `/* Rumus dasar */

Frequency = Jumlah observasi dalam kategori

Percentage = (Frequency / Total) × 100%

Row Percentage = (Cell Frequency / Row Total) × 100%

Column Percentage = (Cell Frequency / Column Total) × 100%

/* Tabel frekuensi satu variabel */

proc freq data=elderly;
  tables care_group;
run;

/* Tabel silang dan uji Chi-square */

proc freq data=elderly;
  tables care_group*activity / chisq;
run;`,

  sections: [
    {
      title: 'Apa itu PROC FREQ?',

      paragraphs: [
        'PROC FREQ berasal dari kata frequency, yang berarti frekuensi atau jumlah kemunculan suatu nilai. Prosedur ini sangat berguna untuk menganalisis variabel kategorik.',
        'Berbeda dengan PROC MEANS yang umumnya digunakan untuk menghitung rata-rata data numerik, PROC FREQ menghitung berapa banyak observasi yang termasuk dalam setiap kategori.',
      ],

      points: [
        'Status merokok: Yes atau No.',
        'Aktivitas fisik: Active atau Inactive.',
        'Tingkat caregiving: Low, Medium, atau High.',
        'Status gizi: Underweight, Normal, atau Overweight.',
        'Kebiasaan sarapan: Regular atau Irregular.',
      ],
    },

    {
      title: 'Frekuensi dan Persentase',

      paragraphs: [
        'Frekuensi menunjukkan jumlah observasi dalam suatu kategori. Persentase menunjukkan seberapa besar bagian kategori tersebut dibandingkan jumlah keseluruhan observasi yang dihitung.',
        'Misalnya, dari 100 perempuan lansia, terdapat 30 orang dengan caregiving tinggi. Frekuensinya adalah 30 dan persentasenya adalah 30%.',
      ],

      points: [
        'Frequency: jumlah observasi dalam kategori.',
        'Percent: persentase setiap kategori.',
        'Cumulative Frequency: jumlah frekuensi secara bertahap.',
        'Cumulative Percent: jumlah persentase secara bertahap.',
        'Persentase kumulatif bergantung pada urutan kategori dan lebih mudah dimaknai untuk kategori berurutan.',
      ],
    },

    {
      title: 'Tabel Frekuensi Satu Variabel',

      paragraphs: [
        'Tabel frekuensi satu variabel (one-way frequency table) digunakan untuk melihat distribusi kategori pada satu variabel.',
        'Sebagai contoh, peneliti ingin mengetahui berapa banyak responden yang memiliki waktu caregiving rendah, sedang, dan tinggi.',
      ],

      points: [
        'PROC FREQ DATA=elderly; — menentukan dataset.',
        'TABLES care_group; — menentukan variabel kategorik.',
        'RUN; — menjalankan prosedur.',
        'Periksa apakah seluruh kategori sesuai dengan kamus data.',
        'Kategori yang tidak diharapkan dapat menunjukkan kesalahan pencatatan.',
      ],
    },

    {
      title: 'Tabel Silang (Cross-tabulation)',

      paragraphs: [
        'Tabel silang digunakan untuk melihat distribusi dua variabel kategorik secara bersamaan. Tabel ini juga disebut contingency table.',
        'Misalnya, peneliti ingin mengetahui apakah perempuan lansia dengan caregiving tinggi lebih sering memiliki aktivitas fisik rendah dibandingkan kelompok caregiving rendah.',
      ],

      points: [
        'TABLES care_group*activity;',
        'care_group menjadi variabel baris.',
        'activity menjadi variabel kolom.',
        'Setiap sel menunjukkan jumlah responden dengan kombinasi kategori tertentu.',
        'Total baris dan kolom menunjukkan jumlah observasi pada masing-masing kelompok.',
      ],
    },

    {
      title: 'Persentase Baris, Kolom, dan Total',

      paragraphs: [
        'Satu sel dalam tabel silang dapat memiliki beberapa persentase yang berbeda karena menggunakan penyebut atau denominator yang berbeda.',
        'Misalnya, dari 100 responden terdapat 40 orang dengan caregiving tinggi. Sebanyak 30 dari 40 orang tersebut tidak aktif secara fisik. Secara keseluruhan terdapat 50 responden yang tidak aktif.',
      ],

      points: [
        'Row Percent = 30 / 40 × 100% = 75%.',
        'Column Percent = 30 / 50 × 100% = 60%.',
        'Total Percent = 30 / 100 × 100% = 30%.',
        'Persentase baris menjawab: berapa persen kelompok caregiving tinggi yang tidak aktif?',
        'Persentase kolom menjawab: berapa persen responden tidak aktif yang memiliki caregiving tinggi?',
        'Persentase total menjawab: berapa persen seluruh responden memiliki kedua karakteristik tersebut?',
      ],
    },

    {
      title: 'Memahami Uji Chi-square',

      paragraphs: [
        'Chi-square adalah uji statistik yang digunakan untuk memeriksa apakah dua variabel kategorik memiliki hubungan atau asosiasi.',
        'Uji ini membandingkan jumlah observasi yang benar-benar ditemukan (observed frequency) dengan jumlah yang diharapkan apabila kedua variabel tidak berhubungan (expected frequency).',
      ],

      points: [
        'H0: kedua variabel tidak memiliki asosiasi.',
        'H1: terdapat asosiasi antara kedua variabel.',
        'TABLES care_group*activity / CHISQ;',
        'Jika p-value < 0,05, terdapat bukti terhadap hipotesis nol pada tingkat signifikansi 5%.',
        'Jika p-value >= 0,05, bukti belum cukup untuk menolak hipotesis nol.',
        'Periksa independensi observasi dan kecukupan expected frequency.',
        'Fisher Exact Test dapat dipertimbangkan untuk tabel kecil atau jarang.',
        'Asosiasi tidak otomatis menunjukkan hubungan sebab-akibat.',
      ],
    },

    {
      title: 'Data Hilang dan Kesalahan Kategori',

      paragraphs: [
        'PROC FREQ juga berguna untuk memeriksa kualitas data. Kesalahan penulisan kategori dapat menyebabkan SAS menganggapnya sebagai kategori yang berbeda.',
        'Sebagai contoh, Active, active, dan Actve dapat terbaca sebagai tiga kategori berbeda. Nilai hilang juga perlu diperhatikan karena dapat mengubah denominator persentase.',
      ],

      points: [
        'TABLES activity / MISSING; — menyertakan kategori missing.',
        'Secara default, PROC FREQ mengecualikan missing dari perhitungan persentase tabel.',
        'Periksa kategori yang tidak sesuai kamus data.',
        'Periksa kategori dengan jumlah observasi sangat kecil.',
        'Jangan menggabungkan kategori tanpa alasan yang jelas.',
        'Laporkan bagaimana data hilang ditangani.',
      ],
    },
    {
      title: "Studi kasus tesis S2 dan pengembangan S3",
      paragraphs: [
        "Tabel 3 tesis melaporkan proporsi tersesuaikan melewatkan sarapan pada laki-laki non-caregiver 23,3% dan caregiver orang tua ≥21 jam/minggu 39,9% (p tren=0,02). Metode tesis menyebut ANCOVA dan regresi tren. PROC FREQ dengan hitungan mentah tidak mereplikasi hasil adjusted; jangan mengalikan proporsi model dengan n untuk membuat hitungan peserta.",
        "Pada CARE_CLEAN simulasi, tabel frekuensi care_group dengan /MISSING menggunakan N=19 (6,5,6,2 missing). Tabel silang care_group × skip_breakfast default memperhitungkan 16 baris lengkap: non-caregiver 3 tidak/2 ya; <7 jam 3 tidak/2 ya; ≥7 jam 3 tidak/3 ya. Row percent ya masing-masing 40%,40%,50%. Missing aktivitas tidak menggugurkan observasi jika dua variabel tabel ini tersedia.",
        "Chi-square Pearson pada tabel latihan menghasilkan sekitar 0,152 dengan df=2 dan p≈0,927, tetapi expected count kecil (seluruh sel <5); aproksimasi chi-square tidak dapat diandalkan untuk inferensi. Gunakan tabel ini untuk belajar frekuensi, dan pertimbangkan uji eksak yang sesuai desain bila diperlukan. Jangan menyimpulkan tidak ada hubungan hanya dari p besar.",
        "Rujukan: Ivo Yuliana (2026), Associations of Caregiving Time with Dietary Habits and Lifestyles Among Japanese Adults, tesis S2 Ehime University, Metode Studi 1–2 dan Tabel 1–4; WHO Basic Epidemiology (2006), bab 3–4; FAO Dietary Assessment (2018), bab 3.6–3.9 (mutu dan pengukuran data).",
      ],
    },
  ],

  example:
    'Seorang peneliti mengamati 100 perempuan lansia. Dari 60 responden dengan caregiving rendah, 40 aktif secara fisik dan 20 tidak aktif. Dari 40 responden dengan caregiving tinggi, 10 aktif dan 30 tidak aktif. Persentase tidak aktif pada kelompok rendah adalah 33,33%, sedangkan pada kelompok tinggi adalah 75%. PROC FREQ dapat membantu menampilkan perbedaan tersebut melalui tabel silang dan menguji asosiasinya menggunakan Chi-square. Namun, hasil ini belum membuktikan bahwa caregiving menyebabkan penurunan aktivitas fisik.',

  sasLabs: [
    {
      id: 'proc-freq-basic',

      title: 'Lab 1 — Menghitung Frekuensi dan Persentase',

      description:
        'Pelajari cara menghitung jumlah dan persentase responden berdasarkan tingkat caregiving menggunakan PROC FREQ.',

      initialCode: `/* Dataset penelitian */
data elderly;
  input id age care_group $;
  datalines;
1 65 Low
2 68 Medium
3 70 High
4 72 Low
5 75 High
6 78 Medium
7 66 High
8 69 Low
9 73 High
10 76 Medium
;
run;

/* Menampilkan dataset */
proc print data=elderly;
run;

/* Menghitung frekuensi kategori */
proc freq data=elderly;
  tables care_group;
run;`,

      codeExplanations: [
        {
          code: 'input id age care_group $;',
          explanation:
            'Membuat variabel ID, usia, dan kelompok caregiving. Tanda $ menunjukkan bahwa care_group merupakan variabel karakter.',
        },
        {
          code: 'proc freq data=elderly;',
          explanation:
            'Menjalankan prosedur frekuensi menggunakan dataset elderly.',
        },
        {
          code: 'tables care_group;',
          explanation:
            'Menghitung jumlah dan persentase setiap kategori caregiving.',
        },
        {
          code: 'run;',
          explanation:
            'Menjalankan prosedur SAS.',
        },
      ],

      interpretation: [
        'Dataset memiliki 10 responden.',
        'Kelompok Low memiliki 3 responden atau 30%.',
        'Kelompok Medium memiliki 3 responden atau 30%.',
        'Kelompok High memiliki 4 responden atau 40%.',
        'High merupakan kategori dengan frekuensi tertinggi.',
        'Total persentase seluruh kategori adalah 100%.',
      ],

      exercises: [
        {
          title: 'Membaca Tabel Frekuensi',

          instruction:
            'Jalankan program dan identifikasi kategori dengan jumlah responden tertinggi.',

          expectedResult:
            'Kategori High memiliki 4 responden atau 40%.',
        },
        {
          title: 'Mengubah Kategori Responden',

          instruction:
            'Ubah kategori responden pertama dari Low menjadi High.',

          hint:
            'Ubah baris 1 65 Low menjadi 1 65 High.',

          expectedResult:
            'Low menjadi 20%, Medium tetap 30%, dan High meningkat menjadi 50%.',
        },
        {
          title: 'Menambahkan Responden',

          instruction:
            'Reset kode, kemudian tambahkan satu responden dengan caregiving tinggi.',

          hint:
            'Tambahkan baris 11 80 High sebelum titik koma.',

          expectedResult:
            'Jumlah responden menjadi 11 dan persentase High meningkat menjadi sekitar 45,45%.',
        },
      ],
    },

    {
      id: 'proc-freq-cross-tabulation',

      title: 'Lab 2 — Memahami Dasar Tabel Silang',

      description:
        'Bandingkan distribusi aktivitas fisik pada kelompok caregiving rendah dan tinggi. Kedua kelompok dibuat sebagai dataset terpisah agar dapat dianalisis menggunakan PROC FREQ yang tersedia pada simulator.',

      initialCode: `/* Kelompok caregiving rendah */
data low_group;
  input id activity $;
  datalines;
1 Active
2 Active
3 Active
4 Active
5 Inactive
6 Inactive
;
run;

/* Kelompok caregiving tinggi */
data high_group;
  input id activity $;
  datalines;
7 Active
8 Inactive
9 Inactive
10 Inactive
;
run;

/* Distribusi aktivitas kelompok rendah */
proc freq data=low_group;
  tables activity;
run;

/* Distribusi aktivitas kelompok tinggi */
proc freq data=high_group;
  tables activity;
run;`,

      codeExplanations: [
        {
          code: 'data low_group;',
          explanation:
            'Membuat dataset responden dengan caregiving rendah.',
        },
        {
          code: 'data high_group;',
          explanation:
            'Membuat dataset responden dengan caregiving tinggi.',
        },
        {
          code: 'tables activity;',
          explanation:
            'Menghitung frekuensi dan persentase aktivitas fisik dalam masing-masing kelompok.',
        },
        {
          code: 'tables care_group*activity;',
          explanation:
            'Pada SAS asli, sintaks ini membuat tabel silang langsung dari satu dataset yang memiliki kedua variabel. Sintaks tersebut belum digunakan dalam simulator lab ini.',
        },
      ],

      interpretation: [
        'Kelompok Low memiliki 6 responden.',
        'Sebanyak 4 responden Low aktif secara fisik atau 66,67%.',
        'Sebanyak 2 responden Low tidak aktif atau 33,33%.',
        'Kelompok High memiliki 4 responden.',
        'Sebanyak 1 responden High aktif secara fisik atau 25%.',
        'Sebanyak 3 responden High tidak aktif atau 75%.',
        'Persentase dari masing-masing dataset setara dengan persentase baris pada tabel silang.',
        'Perbedaan tersebut masih bersifat deskriptif dan belum diuji secara statistik.',
      ],

      exercises: [
        {
          title: 'Membandingkan Aktivitas Fisik',

          instruction:
            'Jalankan program dan bandingkan persentase Inactive pada kedua kelompok.',

          expectedResult:
            'Kelompok Low memiliki 33,33% responden tidak aktif, sedangkan High memiliki 75%.',
        },
        {
          title: 'Mengubah Distribusi Aktivitas',

          instruction:
            'Ubah aktivitas responden nomor 8 menjadi Active.',

          expectedResult:
            'Persentase Active pada kelompok High meningkat menjadi 50%.',
        },
        {
          title: 'Membuat Persentase Kelompok Sama',

          instruction:
            'Reset kode, kemudian ubah distribusi aktivitas sehingga setiap kelompok memiliki 50% responden aktif.',

          hint:
            'Buat 3 Active dan 3 Inactive pada Low, serta 2 Active dan 2 Inactive pada High.',

          expectedResult:
            'Kedua kelompok memiliki proporsi aktivitas fisik yang sama.',
        },
      ],
    },

    {
      id: 'proc-freq-data-quality',

      title: 'Lab 3 — Memeriksa Kesalahan Kategori',

      description:
        'Gunakan PROC FREQ untuk menemukan kesalahan penulisan kategori yang dapat mengganggu hasil penelitian.',

      initialCode: `/* Dataset dengan kesalahan kategori */
data elderly;
  input id activity $;
  datalines;
1 Active
2 Active
3 Inactive
4 active
5 Inactive
6 Actve
7 Active
8 Inactive
9 Unknown
10 Active
;
run;

/* Memeriksa isi dataset */
proc print data=elderly;
run;

/* Memeriksa distribusi kategori */
proc freq data=elderly;
  tables activity;
run;`,

      codeExplanations: [
        {
          code: '4 active',
          explanation:
            'Penulisan huruf kecil dapat menyebabkan kategori ini dianggap berbeda dari Active.',
        },
        {
          code: '6 Actve',
          explanation:
            'Kesalahan pengetikan menghasilkan kategori yang tidak sesuai dengan definisi penelitian.',
        },
        {
          code: '9 Unknown',
          explanation:
            'Kategori Unknown menunjukkan status yang tidak diketahui. SAS tidak otomatis menganggap teks Unknown sebagai missing.',
        },
        {
          code: 'tables activity;',
          explanation:
            'Menampilkan distribusi seluruh kategori sehingga kesalahan pencatatan lebih mudah ditemukan.',
        },
      ],

      interpretation: [
        'Dataset memiliki 10 responden.',
        'Active memiliki frekuensi 4 atau 40%.',
        'Inactive memiliki frekuensi 3 atau 30%.',
        'active, Actve, dan Unknown masing-masing memiliki frekuensi 1 atau 10%.',
        'Kesalahan penulisan dapat memecah satu kategori menjadi beberapa kategori berbeda.',
        'Unknown harus ditangani berdasarkan kamus data penelitian.',
      ],

      exercises: [
        {
          title: 'Menemukan Kesalahan Penulisan',

          instruction:
            'Jalankan program dan identifikasi kategori yang tidak sesuai.',

          expectedResult:
            'Kategori active dan Actve perlu diperiksa.',
        },
        {
          title: 'Membersihkan Kategori',

          instruction:
            'Setelah memastikan keduanya memang merujuk pada kategori Active, ubah active dan Actve menjadi Active.',

          expectedResult:
            'Active menjadi 60%, Inactive 30%, dan Unknown 10%.',
        },
        {
          title: 'Meninjau Data Tidak Diketahui',

          instruction:
            'Setelah membersihkan kategori, hitung secara manual persentase Active jika Unknown dikeluarkan dari denominator.',

          hint:
            'Gunakan 6 responden Active dibagi 9 responden dengan status yang diketahui.',

          expectedResult:
            'Persentase Active menjadi sekitar 66,67%.',
        },
      ],
    },
    {
      "id": "phd-caregiver-freq",
      "title": "Mini Lab PhD — Frekuensi dan tabel silang caregiving × sarapan",
      "description": "Hitung frekuensi lengkap/termasuk missing dan lihat expected counts. Seluruh angka adalah data simulasi, bukan data individu tesis.",
      "initialCode": "/* SIMULASI PEMBELAJARAN - bukan data individu tesis.\n   Target satu baris per orang pada satu waktu; raw memiliki duplikasi sengaja. Satuan care_hours_week = jam/minggu;\n   activity_mets_h_day = MET.jam/hari; skip_breakfast = 0 tidak, 1 ya. */\ndata care_raw;\n  input id age care_hours_week activity_mets_h_day skip_breakfast;\n  datalines;\n1 62 0 33 0\n2 65 0 35 0\n3 68 0 34 1\n4 71 0 36 0\n5 74 0 37 1\n6 63 2 35 0\n7 66 3 32 1\n8 69 4 36 0\n9 72 5 34 1\n10 75 6 37 0\n11 64 7 35 1\n12 67 10 38 1\n13 70 14 36 0\n14 73 21 40 1\n15 76 28 39 0\n16 67 . 35 0\n17 69 -2 36 1\n18 72 10 . 0\n19 74 0 37 2\n3 68 0 34 1\n;\nrun;\n\n/* Hanya pada simulasi ini duplikat ID 3 sudah terkonfirmasi identik. */\nproc sort data=care_raw out=care_unique nodupkey;\n  by id;\nrun;\n\n/* Simpan raw. Koreksi hanya kode yang diketahui tidak valid pada latihan. */\ndata care_clean;\n  set care_unique;\n  flag_bad_care = 0;\n  flag_bad_skip = 0;\n  if care_hours_week ne . and care_hours_week < 0 then flag_bad_care = 1;\n  if flag_bad_care = 1 then care_hours_week = .;\n  if skip_breakfast ne . and skip_breakfast ne 0 and skip_breakfast ne 1 then flag_bad_skip = 1;\n  if flag_bad_skip = 1 then skip_breakfast = .;\n  care_group = .;\n  if care_hours_week = . then care_group = .;\n  else if care_hours_week < 0 then care_group = .;\n  else if care_hours_week = 0 then care_group = 0;\n  else if care_hours_week < 7 then care_group = 1;\n  else care_group = 2;\nrun;\n\nproc freq data=care_clean;\n  tables care_group / missing;\n  tables care_group*skip_breakfast / chisq expected;\nrun;\n\n",
      "codeExplanations": [
        {
          "code": "tables care_group / missing;",
          "explanation": "Memasukkan kategori missing sebagai level frekuensi; n=19."
        },
        {
          "code": "tables care_group*skip_breakfast / chisq expected;",
          "explanation": "Tabel silang, uji Pearson dan expected counts; default mengeluarkan baris missing pada variabel tabel."
        },
        {
          "code": "row percent",
          "explanation": "Penyebut adalah total baris (kelompok caregiving) yang memiliki data pada tabel silang."
        }
      ],
      "interpretation": [
        "CARE_GROUP: 0=6,1=5,2=6,missing=2.",
        "Tabel silang lengkap n=16; jumlah ya masing-masing 2/5,2/5,3/6.",
        "Pearson χ²≈0,152; df=2; p≈0,927, namun sel harapan kecil sehingga hanya ilustrasi pemeriksaan asumsi.",
        "Angka simulasi bukan Tabel 3 tesis."
      ],
      "exercises": [
        {
          "title": "Hitung row percent",
          "instruction": "Hitung persentase ya pada setiap kategori dari jumlah sel.",
          "expectedResult": "40%, 40%, 50%."
        },
        {
          "title": "Cek asumsi",
          "instruction": "Lihat expected count dan jelaskan mengapa p chi-square kurang dapat diandalkan.",
          "expectedResult": "Expected count seluruh sel <5; pertimbangkan metode eksak yang relevan untuk penelitian nyata."
        }
      ]
    },
  ],

  takeaways: [
    'PROC FREQ menghitung jumlah dan persentase kategori.',
    'Tabel frekuensi satu variabel menggambarkan distribusi kategori.',
    'Tabel silang menggambarkan distribusi dua variabel kategorik.',
    'Persentase baris, kolom, dan total menggunakan denominator berbeda.',
    'Chi-square menguji asosiasi antarvariabel kategorik.',
    'Asosiasi statistik tidak otomatis menunjukkan sebab-akibat.',
    'PROC FREQ membantu menemukan kesalahan kategori dan masalah kualitas data.',
    'Periksa bagaimana missing data memengaruhi denominator.',
    "Persentase tabel silang bergantung pada penyebut dan missing; angka PROC FREQ mentah tidak sama dengan proporsi tersesuaikan ANCOVA.",
  ],

  quiz: {
    question:
      'Dari 100 perempuan lansia, terdapat 40 responden dengan caregiving tinggi. Sebanyak 30 dari 40 responden tersebut tidak aktif secara fisik. Berapakah persentase tidak aktif dalam kelompok caregiving tinggi?',

    options: [
      '75%',
      '30%',
      '40%',
      '70%',
    ],

    answer: '75%',

    explanation:
      'Persentase baris menggunakan jumlah observasi dalam kelompok tersebut sebagai denominator. Perhitungannya adalah 30 / 40 × 100% = 75%, bukan 30 / 100.',
  },

  glossary: [
    {
      term: 'PROC FREQ',
      definition:
        'Prosedur SAS untuk menghitung frekuensi, persentase, dan tabel silang.',
    },
    {
      term: 'Frequency',
      definition:
        'Jumlah observasi yang termasuk dalam suatu kategori.',
    },
    {
      term: 'Percentage',
      definition:
        'Proporsi suatu kategori yang dinyatakan dalam persen.',
    },
    {
      term: 'Categorical Variable',
      definition:
        'Variabel yang membagi observasi menjadi beberapa kategori.',
    },
    {
      term: 'Cross-tabulation',
      definition:
        'Tabel yang menunjukkan distribusi dua atau lebih variabel kategorik secara bersamaan.',
    },
    {
      term: 'Denominator',
      definition:
        'Jumlah yang digunakan sebagai penyebut dalam perhitungan persentase.',
    },
    {
      term: 'Row Percentage',
      definition:
        'Persentase yang dihitung berdasarkan total setiap baris.',
    },
    {
      term: 'Column Percentage',
      definition:
        'Persentase yang dihitung berdasarkan total setiap kolom.',
    },
    {
      term: 'Chi-square Test',
      definition:
        'Uji statistik untuk memeriksa asosiasi antara variabel kategorik.',
    },
    {
      term: 'Observed Frequency',
      definition:
        'Jumlah observasi yang benar-benar ditemukan dalam data.',
    },
    {
      term: 'Expected Frequency',
      definition:
        'Jumlah observasi yang diharapkan berdasarkan hipotesis nol.',
    },
    {
      term: 'Fisher Exact Test',
      definition:
        'Uji eksak untuk menguji asosiasi dalam tabel silang, terutama ketika jumlah observasi kecil.',
    },
  ],
}

export default lesson
