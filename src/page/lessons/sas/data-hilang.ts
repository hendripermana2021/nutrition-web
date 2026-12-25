
import type { StudyLesson } from '../lessonTypes'

// Pengayaan tesis S2 Ivo Yuliana (2026), Ehime University.
// Lab tambahan menggunakan data sintetis; bukan data individual atau code SAS asli tesis.
// Opsi SAS lanjutan perlu dijalankan pada SAS nyata jika belum didukung simulator.

const lesson: StudyLesson = {
  topic: 'Data Hilang',
  title: 'Memahami dan Menangani Data Hilang',
  englishTitle: 'Missing Data',

  introduction:
    'Data hilang (missing data) terjadi ketika informasi yang seharusnya tersedia tidak berhasil dikumpulkan atau dicatat. Misalnya, seorang responden tidak menjawab pertanyaan mengenai asupan makanan atau tidak hadir saat pengukuran berat badan. Data hilang dapat mengurangi jumlah sampel, menurunkan ketepatan analisis, dan menyebabkan kesimpulan penelitian menjadi bias.',

  objectives: [
    'Memahami pengertian dan penyebab data hilang.',
    'Mengenali representasi missing data dalam SAS.',
    'Membedakan MCAR, MAR, dan MNAR.',
    'Mengidentifikasi jumlah dan pola data hilang.',
    'Memahami metode dasar penanganan data hilang.',
    'Mengetahui dampak data hilang terhadap hasil penelitian.',
    "Menghitung missing per variabel dan penyebut analisis tanpa menyamakan missing dengan nol.",
  ],

  analogy:
    "Nilai hilang seperti soal ujian yang belum dijawab. Jawaban kosong berbeda dari jawaban nol. Mengisi kosong dengan nol atau rata-rata dapat mengubah hasil.",

  map: [
    'Identifikasi data hilang',
    'Hitung jumlah dan persentase missing',
    'Periksa pola kehilangan',
    'Pahami kemungkinan penyebab',
    'Pilih metode penanganan',
    'Evaluasi dampak terhadap hasil',
  ],

  formula: `Persentase Missing =
(Jumlah Data Hilang / Jumlah Seluruh Observasi) × 100%

/* Menghitung data numerik yang hilang */
proc means data=elderly n nmiss mean;
  var age protein;
run;

/* Memeriksa kategori yang hilang */
proc freq data=elderly;
  tables status / missing;
run;`,

  sections: [
    {
      title: 'Apa itu Missing Data?',

      paragraphs: [
        'Missing data adalah nilai yang tidak tersedia pada suatu variabel. Kehilangan data dapat terjadi saat pengumpulan, pencatatan, pengukuran, maupun pemindahan data.',
        'Data hilang berbeda dengan angka nol. Nol merupakan nilai yang diketahui, sedangkan missing menunjukkan bahwa nilainya tidak diketahui atau tidak tersedia.',
      ],

      points: [
        'Responden lupa menjawab pertanyaan.',
        'Responden menolak memberikan informasi.',
        'Alat pengukuran mengalami kerusakan.',
        'Data tidak sengaja terhapus.',
        'Responden berhenti mengikuti penelitian.',
      ],
    },

    {
      title: 'Representasi Missing Data dalam SAS',

      paragraphs: [
        'SAS memiliki representasi khusus untuk nilai yang hilang. Variabel numerik yang hilang biasanya ditulis menggunakan tanda titik (.), sedangkan nilai karakter yang hilang disimpan sebagai karakter kosong atau spasi.',
        'Kode seperti 99, 999, -999, atau NA tidak otomatis dianggap missing. Peneliti harus memeriksa kamus data sebelum mengubahnya.',
      ],

      points: [
        '65 → nilai numerik yang tersedia.',
        '. → missing numerik standar.',
        '0 → angka nol, bukan missing.',
        '99 → tetap dianggap angka 99.',
        'Karakter kosong → missing karakter.',
        '.A hingga .Z dan ._ → special numeric missing dalam SAS.',
      ],
    },

    {
      title: 'Tiga Mekanisme Missing Data',

      paragraphs: [
        'Tidak semua data hilang terjadi karena alasan yang sama. Dalam penelitian, mekanisme kehilangan data biasanya dibedakan menjadi MCAR, MAR, dan MNAR.',
        'Memahami mekanisme ini membantu peneliti memilih metode penanganan yang sesuai. Namun, mekanisme sebenarnya tidak selalu dapat diketahui hanya dari data yang tersedia.',
      ],

      points: [
        'MCAR (Missing Completely at Random): kehilangan tidak berkaitan dengan nilai data yang tersedia maupun yang hilang. Contoh: beberapa formulir hilang secara acak.',
        'MAR (Missing at Random): setelah memperhitungkan informasi yang tersedia, kehilangan tidak lagi bergantung pada nilai yang hilang. Contoh: responden berusia lebih tua lebih sering tidak mengisi food diary, dan usia mereka diketahui.',
        'MNAR (Missing Not at Random): kehilangan masih berkaitan dengan nilai yang hilang itu sendiri setelah memperhitungkan informasi yang tersedia. Contoh: responden dengan asupan makanan sangat rendah cenderung tidak melaporkan asupannya.',
      ],
    },

    {
      title: 'Menghitung Jumlah dan Persentase Missing',

      paragraphs: [
        'Sebelum melakukan analisis statistik, peneliti perlu mengetahui berapa banyak data yang tersedia dan berapa banyak yang hilang.',
        'Dalam SAS, PROC MEANS dapat menggunakan N untuk menghitung jumlah nilai yang tersedia dan NMISS untuk menghitung jumlah nilai numerik yang hilang.',
      ],

      points: [
        'N: jumlah nilai yang tersedia.',
        'NMISS: jumlah nilai yang hilang.',
        'Total observasi = N + NMISS.',
        'Persentase missing = NMISS / Total × 100%.',
        'Contoh: 10 dari 100 responden tidak memiliki data berat badan, sehingga persentase missing adalah 10%.',
      ],
    },

    {
      title: 'Memeriksa Pola Data Hilang',

      paragraphs: [
        'Jumlah missing saja belum cukup. Peneliti juga perlu mengetahui apakah kehilangan data terkonsentrasi pada kelompok tertentu.',
        'Misalnya, perempuan lansia dengan waktu caregiving tinggi mungkin lebih sering tidak mengisi catatan makanan karena keterbatasan waktu. Jika kelompok tersebut banyak dikeluarkan dari analisis, hasil penelitian dapat menjadi tidak representatif.',
      ],

      points: [
        'Periksa variabel yang paling banyak kehilangan data.',
        'Bandingkan kelengkapan data antar kelompok.',
        'Periksa apakah beberapa variabel sering hilang bersamaan.',
        'Perhatikan perubahan jumlah responden pada setiap analisis.',
      ],
    },

    {
      title: 'Cara Menangani Missing Data',

      paragraphs: [
        'Penanganan missing data harus mempertimbangkan jumlah kehilangan, kemungkinan penyebab, desain penelitian, dan tujuan analisis.',
        'Tidak ada satu metode yang selalu terbaik. Menghapus atau mengisi data tanpa alasan yang jelas dapat menghasilkan kesimpulan yang salah.',
      ],

      points: [
        'Complete Case Analysis: hanya menggunakan responden yang memiliki seluruh data yang dibutuhkan dalam analisis.',
        'Mean Imputation: mengganti nilai hilang dengan rata-rata. Mudah dilakukan, tetapi dapat mengecilkan variasi dan mengubah hubungan antarvariabel.',
        'Median Imputation: mengganti nilai hilang dengan median. Tetap memiliki keterbatasan karena menggunakan satu nilai pengganti.',
        'Multiple Imputation: membuat beberapa dataset dengan nilai pengganti yang masuk akal, kemudian menggabungkan hasil analisis untuk memperhitungkan ketidakpastian.',
        'Sensitivity Analysis: membandingkan hasil menggunakan beberapa asumsi atau metode penanganan missing.',
      ],
    },

    {
      title: 'Missing Data dan Bias Penelitian',

      paragraphs: [
        'Data hilang dapat menyebabkan selection bias apabila responden yang memiliki data lengkap berbeda secara sistematis dari responden yang datanya hilang.',
        'Selain itu, berkurangnya jumlah observasi dapat menurunkan statistical power dan membuat estimasi menjadi kurang presisi.',
      ],

      points: [
        'Sampel analisis menjadi lebih kecil.',
        'Hasil penelitian dapat kurang representatif.',
        'Estimasi rata-rata atau hubungan dapat menjadi bias.',
        'Interval kepercayaan dapat menjadi lebih lebar.',
        'Kesimpulan penelitian dapat berubah.',
      ],
    },
    {
      title: "Studi kasus tesis S2 dan pengembangan S3",
      paragraphs: [
        "Tesis Studi 2 menyatakan kriteria data lengkap untuk caregiving dan gaya hidup, tetapi mekanisme missing dan jumlah per model tidak dijelaskan rinci. N metode 1.168 berbeda dengan total kategori orang tua Tabel 3 (1.120); sebab selisih belum dapat dipastikan dari dokumen.",
        "Setelah cleaning CARE_CLEAN sintetis tersisa 19 individu. Caregiving jam: 17 tersedia, 2 missing (10,5%). Aktivitas: 18 tersedia, 1 missing (5,3%). Outcome skip_breakfast: 18 tersedia, 1 missing (5,3%). Nol adalah nilai teramati, bukan missing. Jika menganalisis aktivitas bersama care_group, terdapat 16 baris dengan keduanya tersedia; jumlah penyebut berbeda tergantung model.",
        "Pengembangan S3: dokumentasikan pola missing dan alasan bila diketahui, bandingkan karakteristik peserta, tentukan estimand dan asumsi MCAR/MAR/MNAR, serta lakukan analisis sensitivitas bila relevan. Complete case dapat menimbulkan bias; mean imputation sederhana mengecilkan variasi dan tidak boleh dipilih otomatis. Multiple imputation perlu model dan asumsi yang sesuai, bukan sekadar mengisi semua titik kosong.",
        "Rujukan: Ivo Yuliana (2026), Associations of Caregiving Time with Dietary Habits and Lifestyles Among Japanese Adults, tesis S2 Ehime University, Metode Studi 1–2 dan Tabel 1–4; WHO Basic Epidemiology (2006), bab 3–4; FAO Dietary Assessment (2018), bab 3.6–3.9 (mutu dan pengukuran data).",
      ],
    },
  ],

  example:
    'Seorang peneliti mengumpulkan data asupan protein dari 100 perempuan lansia. Sebanyak 20 responden tidak mengisi catatan makanan, dan sebagian besar berasal dari kelompok dengan waktu caregiving tinggi. Jika peneliti hanya menggunakan 80 responden yang memiliki data lengkap, hasil analisis mungkin kurang mewakili perempuan dengan beban caregiving tinggi. Oleh karena itu, peneliti perlu memeriksa pola missing sebelum menentukan metode penanganannya.',

  sasLabs: [
    {
      id: 'missing-data-identification',

      title: 'Mengenali Missing Data dalam SAS',

      description:
        'Pelajari bagaimana SAS membaca nilai yang hilang dan menghitung statistik menggunakan nilai yang tersedia.',

      initialCode: `/* Dataset dengan missing data */
data elderly;
  input id age protein;
  datalines;
1 65 60
2 68 .
3 70 70
4 72 55
5 75 .
6 78 65
;
run;

/* Menampilkan seluruh data */
proc print data=elderly;
run;

/* Menghitung statistik protein */
proc means data=elderly;
  var protein;
run;`,

      codeExplanations: [
        {
          code: 'input id age protein;',
          explanation:
            'Mendefinisikan nomor responden, usia, dan asupan protein dalam gram per hari.',
        },
        {
          code: '2 68 .',
          explanation:
            'Responden nomor 2 berusia 68 tahun, tetapi data asupan proteinnya tidak tersedia.',
        },
        {
          code: 'proc print data=elderly;',
          explanation:
            'Menampilkan seluruh responden, termasuk responden yang memiliki missing data.',
        },
        {
          code: 'proc means data=elderly;',
          explanation:
            'Menghitung statistik berdasarkan nilai numerik yang tersedia.',
        },
        {
          code: 'var protein;',
          explanation:
            'Menentukan variabel protein sebagai variabel yang dianalisis.',
        },
      ],

      interpretation: [
        'Dataset memiliki 6 observasi.',
        'Sebanyak 4 responden memiliki data protein yang tersedia.',
        'Sebanyak 2 responden memiliki missing data protein.',
        'Persentase missing adalah sekitar 33,33%.',
        'Rata-rata protein dari nilai yang tersedia adalah 62,5 gram.',
        'Missing data tidak dianggap sebagai angka nol dalam perhitungan rata-rata.',
      ],

      exercises: [
        {
          title: 'Mengidentifikasi Missing Data',

          instruction:
            'Jalankan program dan periksa nilai protein setiap responden.',

          expectedResult:
            'Responden nomor 2 dan 5 memiliki data protein yang hilang.',
        },
        {
          title: 'Menambahkan Missing Data',

          instruction:
            'Ubah nilai protein responden pertama dari 60 menjadi titik (.).',

          hint:
            'Ubah baris 1 65 60 menjadi 1 65 .',

          expectedResult:
            'N menjadi 3, persentase missing menjadi 50%, dan rata-rata protein menjadi sekitar 63,33 gram.',
        },
        {
          title: 'Melengkapi Data yang Hilang',

          instruction:
            'Reset kode, kemudian isi protein responden nomor 2 dengan nilai 50.',

          expectedResult:
            'N meningkat menjadi 5 dan rata-rata protein menjadi 60 gram.',
        },
      ],
    },

    {
      id: 'missing-versus-zero',

      title: 'Memahami Perbedaan Missing, Nol, dan Kode Khusus',

      description:
        'Amati bagaimana kesalahan dalam merepresentasikan missing data dapat mengubah hasil analisis.',

      initialCode: `/* Missing direpresentasikan dengan benar */
data correct_data;
  input id care_hours;
  datalines;
1 4
2 2
3 .
4 6
5 3
;
run;

/* Missing keliru dianggap nol */
data zero_data;
  input id care_hours;
  datalines;
1 4
2 2
3 0
4 6
5 3
;
run;

/* Missing menggunakan kode 99 */
data coded_data;
  input id care_hours;
  datalines;
1 4
2 2
3 99
4 6
5 3
;
run;

proc means data=correct_data;
  var care_hours;
run;

proc means data=zero_data;
  var care_hours;
run;

proc means data=coded_data;
  var care_hours;
run;`,

      codeExplanations: [
        {
          code: '3 .',
          explanation:
            'Waktu caregiving responden nomor 3 tidak diketahui sehingga tidak dimasukkan dalam perhitungan mean.',
        },
        {
          code: '3 0',
          explanation:
            'SAS menganggap responden nomor 3 melakukan caregiving selama nol jam.',
        },
        {
          code: '3 99',
          explanation:
            'SAS menganggap 99 sebagai nilai numerik biasa, bukan sebagai missing.',
        },
        {
          code: 'proc means data=correct_data;',
          explanation:
            'Menghitung statistik menggunakan representasi missing yang benar.',
        },
      ],

      interpretation: [
        'Correct data: N = 4 dan mean = 3,75 jam.',
        'Zero data: N = 5 dan mean = 3 jam.',
        'Coded data: N = 5 dan mean = 22,8 jam.',
        'Mengganti missing dengan nol dapat menurunkan rata-rata secara keliru.',
        'Kode 99 dapat menghasilkan rata-rata yang sangat tinggi dan tidak masuk akal.',
        'Angka nol tetap valid apabila responden memang tidak melakukan caregiving.',
      ],

      exercises: [
        {
          title: 'Membandingkan Ketiga Dataset',

          instruction:
            'Jalankan program dan bandingkan rata-rata ketiga dataset.',

          expectedResult:
            'Ketiga dataset menghasilkan rata-rata yang berbeda meskipun hanya satu nilai yang berubah.',
        },
        {
          title: 'Memperbaiki Kode Missing',

          instruction:
            'Ubah nilai 99 pada coded_data menjadi titik (.).',

          expectedResult:
            'Rata-rata coded_data kembali menjadi 3,75 jam.',
        },
        {
          title: 'Mengamati Dampak Kode Ekstrem',

          instruction:
            'Reset kode, kemudian ubah nilai 99 menjadi 999.',

          expectedResult:
            'Rata-rata coded_data meningkat menjadi 202,8 jam. Hasil tersebut menunjukkan pentingnya pemeriksaan kualitas data.',
        },
      ],
    },

    {
      id: 'missing-mean-imputation',

      title: 'Eksperimen dengan Mean Imputation',

      description:
        'Memahami bagaimana pengisian data hilang menggunakan rata-rata dapat mengubah penyebaran data.',

      initialCode: `/* Dataset sebelum imputasi */
data original;
  input id protein;
  datalines;
1 40
2 50
3 .
4 70
5 80
;
run;

/* Dataset setelah mean imputation */
data imputed;
  input id protein;
  datalines;
1 40
2 50
3 60
4 70
5 80
;
run;

/* Statistik sebelum imputasi */
proc means data=original;
  var protein;
run;

/* Statistik setelah imputasi */
proc means data=imputed;
  var protein;
run;

/* Grafik sebelum imputasi */
proc sgplot data=original;
  scatter x=id y=protein;
run;

/* Grafik setelah imputasi */
proc sgplot data=imputed;
  scatter x=id y=protein;
run;`,

      codeExplanations: [
        {
          code: '3 .',
          explanation:
            'Responden nomor 3 tidak memiliki data asupan protein.',
        },
        {
          code: '3 60',
          explanation:
            'Nilai yang hilang diisi secara manual menggunakan rata-rata empat nilai yang tersedia, yaitu 60 gram.',
        },
        {
          code: 'proc means data=original;',
          explanation:
            'Menghitung statistik sebelum dilakukan imputasi.',
        },
        {
          code: 'proc means data=imputed;',
          explanation:
            'Menghitung statistik setelah nilai yang hilang diisi.',
        },
        {
          code: 'scatter x=id y=protein;',
          explanation:
            'Menampilkan posisi nilai protein setiap responden untuk membandingkan kedua dataset.',
        },
      ],

      interpretation: [
        'Sebelum imputasi, N = 4 dan mean = 60 gram.',
        'Setelah imputasi, N = 5 dan mean tetap 60 gram.',
        'Simpangan baku sebelum imputasi sekitar 18,26 gram.',
        'Simpangan baku setelah imputasi sekitar 15,81 gram.',
        'Mean imputation membuat penyebaran data menjadi lebih kecil.',
        'Jumlah nilai yang tersedia meningkat, tetapi informasi asli responden tidak benar-benar bertambah.',
        'Nilai hasil imputasi merupakan estimasi, bukan hasil pengukuran sebenarnya.',
      ],

      exercises: [
        {
          title: 'Membandingkan Sebelum dan Sesudah Imputasi',

          instruction:
            'Jalankan program dan bandingkan N, Mean, serta Std Dev pada kedua dataset.',

          expectedResult:
            'Mean tetap sama, tetapi N meningkat dan simpangan baku menurun setelah imputasi.',
        },
        {
          title: 'Mengubah Nilai Imputasi',

          instruction:
            'Ubah nilai protein responden nomor 3 pada dataset imputed dari 60 menjadi 30.',

          expectedResult:
            'Rata-rata protein berubah menjadi 54 gram.',
        },
        {
          title: 'Mengamati Perubahan Grafik',

          instruction:
            'Reset kode dan bandingkan kedua scatter plot.',

          expectedResult:
            'Grafik setelah imputasi memiliki titik tambahan pada responden nomor 3 dengan nilai protein 60 gram.',
        },
      ],
    },
    {
      "id": "phd-caregiver-missing",
      "title": "Mini Lab PhD — Hitung missing per variabel",
      "description": "Bandingkan N dan NMISS setelah aturan cleaning. Seluruh angka adalah data simulasi, bukan data individu tesis.",
      "initialCode": "/* SIMULASI PEMBELAJARAN - bukan data individu tesis.\n   Target satu baris per orang pada satu waktu; raw memiliki duplikasi sengaja. Satuan care_hours_week = jam/minggu;\n   activity_mets_h_day = MET.jam/hari; skip_breakfast = 0 tidak, 1 ya. */\ndata care_raw;\n  input id age care_hours_week activity_mets_h_day skip_breakfast;\n  datalines;\n1 62 0 33 0\n2 65 0 35 0\n3 68 0 34 1\n4 71 0 36 0\n5 74 0 37 1\n6 63 2 35 0\n7 66 3 32 1\n8 69 4 36 0\n9 72 5 34 1\n10 75 6 37 0\n11 64 7 35 1\n12 67 10 38 1\n13 70 14 36 0\n14 73 21 40 1\n15 76 28 39 0\n16 67 . 35 0\n17 69 -2 36 1\n18 72 10 . 0\n19 74 0 37 2\n3 68 0 34 1\n;\nrun;\n\n/* Hanya pada simulasi ini duplikat ID 3 sudah terkonfirmasi identik. */\nproc sort data=care_raw out=care_unique nodupkey;\n  by id;\nrun;\n\n/* Simpan raw. Koreksi hanya kode yang diketahui tidak valid pada latihan. */\ndata care_clean;\n  set care_unique;\n  flag_bad_care = 0;\n  flag_bad_skip = 0;\n  if care_hours_week ne . and care_hours_week < 0 then flag_bad_care = 1;\n  if flag_bad_care = 1 then care_hours_week = .;\n  if skip_breakfast ne . and skip_breakfast ne 0 and skip_breakfast ne 1 then flag_bad_skip = 1;\n  if flag_bad_skip = 1 then skip_breakfast = .;\n  care_group = .;\n  if care_hours_week = . then care_group = .;\n  else if care_hours_week < 0 then care_group = .;\n  else if care_hours_week = 0 then care_group = 0;\n  else if care_hours_week < 7 then care_group = 1;\n  else care_group = 2;\nrun;\n\nproc means data=care_clean n nmiss;\n  var care_hours_week activity_mets_h_day skip_breakfast care_group;\nrun;\n\nproc freq data=care_clean;\n  tables flag_bad_care flag_bad_skip care_group / missing;\nrun;\n\n",
      "codeExplanations": [
        {
          "code": "proc sort data=care_raw out=care_unique nodupkey;",
          "explanation": "Membuat dataset baru; satu duplikat ID 3 sudah dikonfirmasi identik dalam latihan ini. Pada data nyata periksa isi duplikat dan kunci dahulu."
        },
        {
          "code": "if flag_bad_care = 1 then care_hours_week = .;",
          "explanation": "Mengubah durasi negatif yang tidak valid menjadi missing. Simpan flag dan data raw."
        },
        {
          "code": "if flag_bad_skip = 1 then skip_breakfast = .;",
          "explanation": "Kode outcome 2 pada simulasi tidak valid karena kamus hanya 0/1."
        },
        {
          "code": "if care_hours_week = . then care_group = .;",
          "explanation": "Nilai hilang diproses sebelum kondisi <7 karena SAS mengurutkan numeric missing lebih kecil dari bilangan biasa."
        },
        {
          "code": "proc means data=care_clean n nmiss;",
          "explanation": "Menghitung N/NMISS tiap variabel. Kode kategori bukan ukuran durasi; tidak perlu menghitung mean kategori untuk audit missing."
        }
      ],
      "interpretation": [
        "CARE_CLEAN 19 baris.",
        "care_hours_week: N=17, NMISS=2 (10,5%); activity_mets_h_day: N=18, NMISS=1 (5,3%); skip_breakfast: N=18, NMISS=1 (5,3%).",
        "care_group missing=2 dan ada 6 peserta dengan kategori non-caregiver (0).",
        "Jumlah lengkap untuk model activity + care_group + age = 16; jangan mengasumsikan semua model n=19."
      ],
      "exercises": [
        {
          "title": "Hitung persentase",
          "instruction": "Hitung 2/19 × 100% dan 1/19 × 100%.",
          "expectedResult": "Sekitar 10,5% dan 5,3%."
        },
        {
          "title": "Bedakan nol",
          "instruction": "Jelaskan mengapa care_group 0 tidak ikut NMISS.",
          "expectedResult": "0 merupakan kategori non-caregiver yang sah, bukan nilai tidak diketahui."
        }
      ]
    },
  ],

  takeaways: [
    'Missing data menunjukkan bahwa suatu nilai tidak tersedia.',
    'Missing data berbeda dengan angka nol.',
    'SAS menggunakan titik (.) untuk missing numerik standar.',
    'MCAR, MAR, dan MNAR menggambarkan mekanisme kehilangan data.',
    'Periksa jumlah dan pola missing sebelum melakukan analisis.',
    'Menghapus data hilang dapat mengurangi sampel dan menyebabkan bias.',
    'Imputasi sederhana dapat mengubah penyebaran dan hubungan antarvariabel.',
    'Metode penanganan harus memiliki alasan dan asumsi yang jelas.',
    "Laporkan jumlah missing per variabel dan per model; missing, nol, kode invalid dan data imputasi adalah hal berbeda.",
  ],

  quiz: {
    question:
      'Seorang responden tidak melaporkan waktu caregiving. Peneliti kemudian mengisi nilainya dengan angka nol. Apa masalah dari tindakan tersebut?',

    options: [
      'Angka nol dianggap sebagai nilai sebenarnya sehingga dapat mengubah hasil analisis.',
      'SAS otomatis menganggap angka nol sebagai missing data.',
      'Mengisi angka nol selalu meningkatkan akurasi penelitian.',
      'Tidak ada perbedaan antara angka nol dan missing data.',
    ],

    answer:
      'Angka nol dianggap sebagai nilai sebenarnya sehingga dapat mengubah hasil analisis.',

    explanation:
      'Missing data berarti nilainya tidak diketahui, sedangkan angka nol berarti nilainya diketahui sebesar nol. Mengganti missing dengan nol tanpa alasan yang benar dapat menyebabkan kesalahan estimasi dan bias.',
  },

  glossary: [
    {
      term: 'Missing Data',
      definition:
        'Nilai yang seharusnya tersedia tetapi tidak berhasil diperoleh atau dicatat.',
    },
    {
      term: 'N',
      definition:
        'Jumlah nilai yang tersedia pada variabel yang dianalisis.',
    },
    {
      term: 'NMISS',
      definition:
        'Jumlah nilai numerik yang hilang.',
    },
    {
      term: 'MCAR',
      definition:
        'Kehilangan data yang tidak berkaitan dengan nilai data yang tersedia maupun yang hilang.',
    },
    {
      term: 'MAR',
      definition:
        'Mekanisme kehilangan yang tidak bergantung pada nilai yang hilang setelah memperhitungkan informasi yang tersedia.',
    },
    {
      term: 'MNAR',
      definition:
        'Mekanisme kehilangan yang masih berkaitan dengan nilai yang hilang setelah memperhitungkan informasi yang tersedia.',
    },
    {
      term: 'Complete Case Analysis',
      definition:
        'Analisis yang hanya menggunakan observasi dengan seluruh variabel yang dibutuhkan tersedia.',
    },
    {
      term: 'Imputation',
      definition:
        'Proses mengisi nilai yang hilang menggunakan nilai estimasi.',
    },
    {
      term: 'Mean Imputation',
      definition:
        'Metode pengisian nilai hilang menggunakan rata-rata nilai yang tersedia.',
    },
    {
      term: 'Multiple Imputation',
      definition:
        'Metode yang menghasilkan beberapa dataset terimputasi untuk memperhitungkan ketidakpastian nilai yang hilang.',
    },
    {
      term: 'Sensitivity Analysis',
      definition:
        'Analisis untuk mengetahui apakah kesimpulan berubah ketika asumsi atau metode analisis diubah.',
    },
  ],
}

export default lesson
