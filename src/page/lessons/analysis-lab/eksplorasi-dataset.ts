import { createStudyLesson } from '../createStudyLesson'

export default createStudyLesson({
  topic: 'Eksplorasi Dataset',
  englishTitle: 'Dataset Exploration',

  introduction:
    'Eksplorasi dataset adalah proses mengenali, memeriksa, dan memahami data sebelum melakukan analisis statistik. Pada tahap ini, peneliti mempelajari jumlah peserta, jenis variabel, struktur data, distribusi nilai, data yang hilang, serta kemungkinan kesalahan pencatatan. Eksplorasi membantu peneliti memahami apakah data sudah siap dianalisis atau masih membutuhkan pemeriksaan dan pembersihan. Tanpa memahami dataset, peneliti dapat memilih metode statistik yang salah dan menghasilkan kesimpulan yang menyesatkan, meskipun software statistik berhasil menjalankan analisis.',

  objectives: [
    'Memahami pengertian dan tujuan eksplorasi dataset.',
    'Mengenali struktur dataset, baris, kolom, dan observasi.',
    'Membedakan unit observasi dan unit analisis.',
    'Mengenali jenis dan skala pengukuran variabel.',
    'Memahami fungsi Data Dictionary dan Codebook.',
    'Memeriksa jumlah observasi dan peserta unik.',
    'Mengidentifikasi missing data dan data duplikat.',
    'Memeriksa distribusi, rentang, dan nilai ekstrem.',
    'Mengidentifikasi kesalahan serta ketidakkonsistenan data.',
    'Menggunakan tabel dan grafik untuk memahami pola data.',
    'Melakukan eksplorasi dataset menggunakan SAS.',
    'Menentukan kesiapan dataset sebelum analisis statistik.',
    "Mengenali unit analisis, variabel, periode pengukuran dan masalah kualitas pada dataset caregiver simulasi.",
  ],

  analogy:
    "Membuka dataset seperti membuka kotak bahan masakan. Hitung isinya, baca label, dan periksa apakah ada yang kurang atau tercatat dua kali. Baru setelah itu putuskan bagaimana memasaknya. Statistik yang bagus tidak dapat mengembalikan informasi yang salah sejak awal.",

  map: [
    'Kenali sumber dan tujuan pengumpulan data',
    'Baca Data Dictionary dan Codebook',
    'Periksa struktur dataset',
    'Identifikasi unit observasi dan unit analisis',
    'Kenali jenis variabel',
    'Hitung jumlah observasi dan peserta unik',
    'Periksa distribusi dan rentang nilai',
    'Identifikasi missing data',
    'Identifikasi data duplikat',
    'Periksa nilai ekstrem dan konsistensi data',
    'Eksplorasi hubungan antarvariabel',
    'Dokumentasikan masalah yang ditemukan',
    'Lakukan validasi dan pembersihan data',
    'Tentukan kesiapan dataset untuk dianalisis',
  ],

  formula: `/* =====================================
   1. MELIHAT STRUKTUR DATASET
   ===================================== */

proc contents data=work.data varnum;
run;


/* =====================================
   2. MELIHAT 20 BARIS PERTAMA
   ===================================== */

proc print data=work.data(obs=20);
run;


/* =====================================
   3. MENGHITUNG JUMLAH OBSERVASI
   DAN PESERTA UNIK
   ===================================== */

proc sql;

  select
    count(*) as total_rows,
    count(distinct participant_id) as unique_participants,
    sum(missing(participant_id)) as missing_id

  from work.data;

quit;


/* =====================================
   4. RINGKASAN VARIABEL NUMERIK
   ===================================== */

proc means data=work.data
  n nmiss mean std min p25 median p75 max;

  var usia
      bmi
      caregiving_hours
      physical_activity
      dietary_score;

run;


/* =====================================
   5. RINGKASAN VARIABEL KATEGORIK
   ===================================== */

proc freq data=work.data;

  tables
    education
    caregiving_status
    dietary_category
    physical_activity_category
    / missing;

run;


/* =====================================
   6. MEMERIKSA MISSING DATA
   ===================================== */

proc means data=work.data n nmiss;

  var usia
      bmi
      caregiving_hours
      physical_activity
      dietary_score;

run;


/* Membuat indikator missing */

data work.exploration;

  set work.data;

  missing_dietary_score =
    missing(dietary_score);

  missing_physical_activity =
    missing(physical_activity);

  missing_caregiving_hours =
    missing(caregiving_hours);

run;

proc freq data=work.exploration;

  tables
    missing_dietary_score
    missing_physical_activity
    missing_caregiving_hours;

run;


/* =====================================
   7. MEMERIKSA POLA MISSING
   ANTAR KELOMPOK
   ===================================== */

proc freq data=work.exploration;

  tables
    caregiving_status * missing_dietary_score
    caregiving_status * missing_physical_activity
    / missing;

run;


/* =====================================
   8. MEMERIKSA ID DUPLIKAT
   ===================================== */

/* Diasumsikan satu peserta seharusnya
   memiliki satu baris data. */

proc sql;

  create table work.duplicate_ids as

  select
    participant_id,
    count(*) as total_records

  from work.data

  where not missing(participant_id)

  group by participant_id

  having count(*) > 1;

quit;

proc print data=work.duplicate_ids;
run;


/* =====================================
   9. MEMERIKSA KUNCI GABUNGAN
   ===================================== */

/* Digunakan jika satu peserta
   memiliki beberapa kunjungan. */

/*
proc sql;

  select
    participant_id,
    visit_number,
    count(*) as total_records

  from work.data

  group by participant_id, visit_number

  having count(*) > 1;

quit;
*/


/* =====================================
   10. MEMERIKSA RENTANG NILAI
   ===================================== */

/* Batas usia 60 tahun diasumsikan
   sebagai kriteria penelitian contoh. */

data work.range_issues;

  set work.data;

  if (not missing(usia)
      and (usia < 60 or usia > 120))

     or

     (not missing(caregiving_hours)
      and (caregiving_hours < 0
           or caregiving_hours > 24))

     or

     (not missing(bmi)
      and bmi <= 0)

     or

     (not missing(physical_activity)
      and (physical_activity < 0
           or physical_activity > 10080));

run;

proc print data=work.range_issues;

  var participant_id
      usia
      caregiving_hours
      bmi
      physical_activity;

run;


/* =====================================
   11. HISTOGRAM
   ===================================== */

ods graphics on;

proc sgplot data=work.data;

  histogram caregiving_hours;

  xaxis label='Caregiving Hours per Day';

run;


/* =====================================
   12. BOXPLOT
   ===================================== */

proc sgplot data=work.data;

  vbox physical_activity;

  yaxis label='Physical Activity per Week';

run;


/* =====================================
   13. BAR CHART
   ===================================== */

proc sgplot data=work.data;

  vbar dietary_category;

run;


/* =====================================
   14. SCATTERPLOT
   ===================================== */

proc sgplot data=work.data;

  scatter
    x=caregiving_hours
    y=physical_activity;

  loess
    x=caregiving_hours
    y=physical_activity;

  xaxis label='Caregiving Hours per Day';

  yaxis label='Physical Activity per Week';

run;


/* =====================================
   15. MEMERIKSA DISTRIBUSI
   ===================================== */

proc univariate data=work.data;

  var caregiving_hours
      physical_activity
      dietary_score;

  histogram;

run;


/* =====================================
   16. MEMBANDINGKAN KELOMPOK
   ===================================== */

proc means data=work.data
  n nmiss mean std median q1 q3;

  class caregiving_status;

  var physical_activity
      dietary_score;

run;


/* =====================================
   17. EKSPLORASI HUBUNGAN NUMERIK
   ===================================== */

proc corr data=work.data
  pearson spearman;

  var caregiving_hours
      physical_activity
      dietary_score
      usia
      bmi;

run;


/* =====================================
   18. MEMERIKSA KONSISTENSI LOGIS
   ===================================== */

/* Diasumsikan caregiving_status:
   0 = tidak melakukan caregiving
   1 = melakukan caregiving

   Kedua variabel harus merujuk
   pada periode pengukuran yang sama. */

data work.inconsistent_records;

  set work.data;

  if caregiving_status = 0
     and not missing(caregiving_hours)
     and caregiving_hours > 0;

run;

proc print data=work.inconsistent_records;
run;

ods graphics off;`,

  sections: [
    [
      "Jembatan ke tesis S2: kenali dua studi sebelum membuka SAS",
      "Studi 1 tesis Ivo Yuliana: analisis potong lintang data Toon Health Study (2015–2018), 514 perempuan usia ≥60 tahun. Paparan = waktu caregiving jam/minggu; outcome aktivitas = MET·jam/hari dari JALSPAQ. Asupan diet dinilai dengan FFQ satu minggu, ditinjau oleh dietisien terlatih.",
      "Studi 2: survei web Januari–Februari 2025, 1.168 orang usia 21–69 tahun menurut metode. Data tidak digabung dengan Studi 1; detail aktivitas dan diet tidak diukur secara kuantitatif seperti pada Studi 1.",
      "Mulai dari kamus data: satu baris untuk satu individu dalam latihan potong lintang, ID sebagai pengenal, age dalam tahun, care_hours_week dalam jam/minggu, activity_mets_h_day dalam MET·jam/hari, dan skip_breakfast (0 tidak, 1 ya). Angka 0 pada durasi berarti tidak merawat; titik SAS berarti missing.",
      "WHO Basic Epidemiology bab 3–4: pahami desain dan skala pengukuran. FAO Dietary Assessment §3.6–3.9: periksa kesalahan pengukuran, reproduksibilitas, validitas dan kualitas data. Nama variabel latihan bukan nama kolom asli tesis."
    ],
    [
      "Lab terpadu 1 — mengenali data mentah",
      "Gunakan caregiver_simulasi.csv atau blok DATALINES di analysis_lab_workflow.sas (bagian 1). Ini dataset fiktif yang sama dengan modul SAS, bukan data asli atau gabungan responden kedua studi.",
      "Jalankan PROC CONTENTS, PROC PRINT dan PROC FREQ terhadap care_raw. Hasil acuan: 20 baris, 5 variabel numerik, 19 ID unik; ID 3 muncul dua kali identik; ID 16 durasi kosong; ID 17 durasi negatif; ID 18 aktivitas kosong; ID 19 kode sarapan=2.",
      "Latihan: apakah 20 baris berarti 20 peserta? Tidak. Cek kunci dan sumber sebelum menghapus. Jika data longitudinal, ID yang sama pada kunjungan berbeda bukan duplikasi.",
      "Keluaran yang dibutuhkan sebelum cleaning: kamus data, daftar masalah dan jumlah baris; jangan mengoreksi data hanya karena tidak sesuai hipotesis."
    ],
    [
      '1. Apa itu Eksplorasi Dataset?',

      'Eksplorasi dataset adalah pemeriksaan awal terhadap data untuk memahami struktur, isi, karakteristik, dan kualitasnya.',

      'Dalam penelitian, data biasanya dikumpulkan melalui kuesioner, wawancara, pemeriksaan kesehatan, rekam medis, atau alat pengukuran.',

      'Data yang baru dikumpulkan belum tentu langsung siap digunakan untuk analisis statistik.',

      'Mungkin terdapat kesalahan input, nilai kosong, satuan yang berbeda, kategori yang tidak konsisten, atau pencatatan berulang.',

      'Eksplorasi membantu peneliti menemukan masalah tersebut sebelum melakukan analisis utama.',

      'Proses ini sering menjadi bagian dari Exploratory Data Analysis atau EDA.',
    ],

    [
      '2. Mengapa Eksplorasi Dataset Penting?',

      'Software statistik seperti SAS dapat menghitung rata-rata, korelasi, regresi, dan p-value berdasarkan data yang diberikan.',

      'Namun, software tidak selalu mengetahui apakah data tersebut benar secara ilmiah atau masuk akal dalam kehidupan nyata.',

      'Misalnya, jika usia seorang peserta tercatat 650 tahun, SAS tetap dapat memasukkan angka tersebut ke dalam perhitungan rata-rata.',

      'Jika durasi caregiving tercatat 50 jam per hari, SAS juga dapat memperlakukannya sebagai angka biasa.',

      'Kesalahan tersebut dapat memengaruhi hasil statistik dan menyebabkan kesimpulan yang salah.',

      'Prinsip Garbage In, Garbage Out atau GIGO menjelaskan bahwa data masukan yang buruk dapat menghasilkan keluaran yang buruk.',

      'Analisis yang canggih tidak dapat menggantikan kualitas data yang baik.',
    ],

    [
      '3. Mengenal Sumber Data',

      'Sebelum membuka dataset, peneliti perlu mengetahui bagaimana data tersebut diperoleh.',

      'Data primer adalah data yang dikumpulkan secara langsung untuk tujuan penelitian, misalnya melalui wawancara dan kuesioner.',

      'Data sekunder adalah data yang sebelumnya telah dikumpulkan untuk penelitian atau keperluan lain, misalnya rekam medis atau survei nasional.',

      'Peneliti perlu mengetahui populasi penelitian, lokasi pengumpulan, periode pengukuran, metode sampling, dan instrumen yang digunakan.',

      'Dalam penelitian gizi, peneliti juga perlu mengetahui apakah asupan makanan diukur menggunakan FFQ, 24-hour dietary recall, atau food record.',

      'Metode pengumpulan yang berbeda dapat menghasilkan struktur, satuan, dan keterbatasan data yang berbeda.',

      'Informasi tersebut membantu peneliti memahami makna setiap nilai dalam dataset.',
    ],

    [
      '4. Struktur Dataset',

      'Dataset umumnya berbentuk tabel yang terdiri dari baris dan kolom.',

      'Baris atau row biasanya mewakili satu observasi.',

      'Kolom atau column biasanya mewakili satu variabel.',

      'Cell adalah pertemuan antara satu baris dan satu kolom yang berisi nilai tertentu.',

      'Contoh: sebuah dataset memiliki 200 baris dan 15 kolom.',

      'Dataset tersebut memiliki 200 observasi dan 15 variabel.',

      'Namun, 200 observasi belum tentu berarti terdapat 200 peserta yang berbeda.',

      'Peneliti harus mengetahui apa yang sebenarnya diwakili oleh setiap baris.',
    ],

    [
      '5. Unit Observasi dan Unit Analisis',

      'Unit observasi adalah entitas yang diwakili oleh satu baris atau satu catatan dalam dataset.',

      'Unit analisis adalah entitas yang menjadi fokus analisis dan kesimpulan penelitian.',

      'Keduanya dapat sama, tetapi tidak selalu sama.',

      'Misalnya, penelitian melibatkan 100 wanita lanjut usia dan setiap wanita diwawancarai satu kali.',

      'Dataset memiliki 100 baris. Unit observasi dan unit analisis dapat sama-sama berupa individu.',

      'Namun, jika setiap wanita diwawancarai sebanyak tiga kali, dataset dapat memiliki 300 baris.',

      'Unit observasinya adalah kunjungan atau pengukuran, sedangkan unit analisisnya dapat berupa individu.',

      'Tiga pengukuran dari orang yang sama tidak boleh langsung dianggap sebagai tiga peserta independen.',

      'Kesalahan memahami unit analisis dapat menyebabkan denominator, standard error, dan kesimpulan penelitian menjadi tidak tepat.',
    ],

    [
      '6. Wide Format dan Long Format',

      'Dataset dapat disusun dalam bentuk wide format atau long format.',

      'Wide format menyimpan beberapa pengukuran dari peserta yang sama dalam beberapa kolom pada satu baris.',

      'Contohnya: participant_id, weight_month1, weight_month2, dan weight_month3.',

      'Long format menyimpan setiap pengukuran pada baris yang berbeda.',

      'Contohnya: participant_id, month, dan weight.',

      'Jika terdapat 100 peserta dengan tiga pengukuran lengkap, wide format dapat memiliki 100 baris, sedangkan long format memiliki 300 baris.',

      'Kedua format dapat menyimpan informasi yang sama, tetapi digunakan untuk kebutuhan analisis yang berbeda.',

      'Long format sering digunakan dalam analisis longitudinal, repeated measures, dan mixed-effects models.',

      'Sebelum melakukan analisis, pastikan format dataset sesuai dengan metode statistik yang akan digunakan.',
    ],

    [
      '7. Participant ID dan Unique Identifier',

      'Participant ID adalah kode yang digunakan untuk mengenali setiap peserta penelitian.',

      'Contohnya P001, P002, P003, dan seterusnya.',

      'ID membantu peneliti menghubungkan informasi peserta dari beberapa tabel atau waktu pengukuran.',

      'Jika dataset dirancang memiliki satu baris untuk setiap peserta, participant ID seharusnya unik.',

      'Namun, dalam dataset longitudinal, participant ID dapat muncul beberapa kali karena satu peserta memiliki beberapa pengukuran.',

      'Dalam kondisi tersebut, kombinasi participant ID dan visit number dapat digunakan sebagai kunci unik.',

      'Kombinasi beberapa variabel untuk mengidentifikasi satu catatan disebut composite key.',

      'ID numerik tidak boleh diperlakukan sebagai variabel kuantitatif hanya karena disimpan dalam bentuk angka.',

      'Menghitung rata-rata participant ID tidak memberikan informasi ilmiah yang bermakna.',
    ],

    [
      '8. Data Dictionary dan Codebook',

      'Data Dictionary adalah dokumentasi yang menjelaskan nama, arti, tipe, satuan, dan aturan setiap variabel dalam dataset.',

      'Codebook memberikan informasi mengenai pengkodean variabel, kategori jawaban, nilai khusus, dan cara membaca data.',

      'Contoh variabel caregiving_hours berarti jumlah jam caregiving per hari.',

      'Variabel physical_activity dapat berarti jumlah menit aktivitas fisik per minggu.',

      'Variabel caregiving_status dapat menggunakan kode 0 untuk tidak melakukan caregiving dan 1 untuk melakukan caregiving.',

      'Kode 9, 99, atau 999 terkadang digunakan untuk jawaban yang tidak tersedia, tergantung dokumentasi dataset.',

      'Tanpa Codebook, peneliti dapat salah mengartikan kode sebagai nilai pengukuran yang sebenarnya.',

      'Oleh karena itu, Data Dictionary dan Codebook perlu dibaca sebelum melakukan eksplorasi maupun analisis.',
    ],

    [
      '9. Jenis Variabel dalam Dataset',

      'Variabel numerik adalah variabel yang nilainya berupa angka dengan makna kuantitatif.',

      'Contohnya usia, berat badan, BMI, durasi caregiving, dan asupan energi.',

      'Variabel kategorik adalah variabel yang membagi observasi menjadi kelompok tertentu.',

      'Contohnya status pernikahan, status caregiving, dan kategori kebiasaan makan.',

      'Variabel kategorik nominal memiliki kategori tanpa urutan alami, misalnya jenis pekerjaan.',

      'Variabel kategorik ordinal memiliki kategori dengan urutan, misalnya aktivitas rendah, sedang, dan tinggi.',

      'Variabel diskrit biasanya berupa hasil penghitungan, misalnya jumlah anggota keluarga.',

      'Variabel kontinu dapat memiliki nilai dalam suatu rentang, misalnya berat badan dan durasi aktivitas fisik.',

      'Jenis variabel menentukan ringkasan, grafik, dan metode statistik yang sesuai.',
    ],

    [
      '10. Tipe Data dalam SAS',

      'SAS memiliki dua tipe dasar variabel, yaitu Numeric dan Character.',

      'Numeric digunakan untuk menyimpan angka, termasuk tanggal SAS yang secara internal disimpan sebagai angka.',

      'Character digunakan untuk menyimpan teks seperti nama kategori, kode wilayah, atau participant ID berbentuk P001.',

      'Tipe penyimpanan data berbeda dari jenis variabel secara statistik.',

      'Sebagai contoh, status caregiving dapat disimpan sebagai Numeric dengan kode 0 dan 1, tetapi secara statistik merupakan variabel kategorik.',

      'SAS Format mengatur bagaimana nilai ditampilkan tanpa harus mengubah nilai yang disimpan.',

      'Informat membantu SAS membaca data masukan dalam bentuk tertentu.',

      'Gunakan PROC CONTENTS untuk memeriksa nama, tipe, panjang, format, informat, dan label variabel.',
    ],

    [
      '11. Memeriksa Jumlah Observasi',

      'Jumlah observasi menunjukkan banyaknya baris atau catatan dalam dataset.',

      'Jumlah peserta unik menunjukkan banyaknya individu berbeda yang tercatat.',

      'Misalnya, dataset memiliki 500 baris tetapi hanya 200 participant ID yang berbeda.',

      'Kondisi tersebut dapat terjadi karena peserta memiliki beberapa kunjungan, terdapat pencatatan ganda, atau dataset menggunakan unit pengukuran lain.',

      'Jumlah observasi juga dapat berbeda antarvariabel karena adanya missing data.',

      'Sebagai contoh, terdapat 200 peserta, tetapi hanya 180 peserta memiliki informasi dietary score.',

      'Peneliti harus membedakan jumlah baris, jumlah peserta unik, jumlah nilai tersedia, dan jumlah peserta yang akhirnya dianalisis.',

      'Gunakan PROC SQL, PROC CONTENTS, dan PROC MEANS untuk membantu pemeriksaan tersebut.',
    ],

    [
      '12. Memeriksa Distribusi Data',

      'Distribusi data menggambarkan bagaimana nilai suatu variabel tersebar.',

      'Distribusi membantu peneliti mengetahui apakah sebagian besar nilai berkumpul di tengah, menyebar luas, atau terkonsentrasi pada nilai rendah maupun tinggi.',

      'Distribusi yang relatif simetris memiliki penyebaran yang cukup seimbang di kedua sisi pusat data.',

      'Distribusi miring ke kanan atau right-skewed memiliki ekor panjang menuju nilai yang lebih besar.',

      'Distribusi miring ke kiri atau left-skewed memiliki ekor panjang menuju nilai yang lebih kecil.',

      'Durasi caregiving dapat memiliki distribusi miring ke kanan karena sebagian peserta melakukan caregiving dalam waktu yang sangat lama.',

      'Gunakan histogram, boxplot, mean, median, standard deviation, dan interquartile range untuk memahami distribusi.',

      'Distribusi membantu memilih cara merangkum data dan merencanakan analisis, tetapi tidak sendirinya menentukan metode statistik.',
    ],

    [
      '13. Memeriksa Rentang dan Satuan Data',

      'Rentang data menunjukkan batas nilai terkecil dan terbesar yang ditemukan.',

      'Minimum adalah nilai terkecil, sedangkan maksimum adalah nilai terbesar.',

      'Pemeriksaan rentang membantu menemukan nilai yang tidak mungkin atau tidak sesuai dengan definisi variabel.',

      'Misalnya, durasi caregiving dalam jam per hari seharusnya tidak bernilai negatif atau melebihi 24 jam apabila yang diukur adalah total waktu dalam satu hari.',

      'Aktivitas fisik yang diukur sebagai total menit tanpa penghitungan waktu ganda dalam satu minggu tidak dapat melebihi 10.080 menit.',

      'Peneliti juga perlu memeriksa apakah seluruh peserta menggunakan satuan yang sama.',

      'Berat badan dapat dicatat dalam kilogram atau gram, sedangkan durasi dapat dicatat dalam menit atau jam.',

      'Jika satu peserta menggunakan jam dan peserta lainnya menggunakan menit, hasil analisis dapat menjadi salah.',

      'Batas pemeriksaan harus ditentukan berdasarkan definisi variabel, instrumen, dan kriteria penelitian.',
    ],

    [
      '14. Missing Data',

      'Missing Data adalah informasi yang seharusnya tersedia tetapi tidak tercatat atau tidak dapat digunakan.',

      'Missing dapat terjadi karena peserta tidak menjawab pertanyaan, melewatkan kunjungan, mengalami masalah pengukuran, atau karena kesalahan pencatatan.',

      'Dalam SAS, nilai numerik yang hilang biasanya ditampilkan sebagai titik, sedangkan nilai karakter yang hilang berupa nilai kosong.',

      'SAS juga mendukung special numeric missing values seperti .A sampai .Z dan ._.',

      'Peneliti perlu memeriksa jumlah missing untuk setiap variabel.',

      'Rumus persentase missing adalah jumlah nilai hilang dibagi jumlah observasi yang relevan, kemudian dikalikan 100%.',

      'Contoh: 20 dari 200 peserta tidak memiliki dietary score.',

      'Persentase missing adalah 20/200 × 100% = 10%.',

      'Nilai nol tidak sama dengan missing. Nol dapat berarti peserta memang tidak melakukan caregiving, sedangkan missing berarti durasinya tidak diketahui.',

      'Jangan mengganti seluruh missing dengan nol karena dapat mengubah distribusi dan hasil analisis.',
    ],

    [
      '15. Structural Missing dan Kode Khusus',

      'Tidak semua nilai kosong memiliki makna yang sama.',

      'Structural Missing adalah nilai yang tidak tersedia karena pertanyaan atau pengukuran memang tidak berlaku bagi peserta tertentu.',

      'Misalnya, pertanyaan mengenai hubungan dengan orang yang dirawat tidak berlaku bagi peserta yang tidak melakukan caregiving.',

      'Kondisi tersebut berbeda dari peserta caregiver yang seharusnya menjawab pertanyaan tetapi tidak memberikan jawaban.',

      'Dataset juga dapat menggunakan kode khusus seperti 99 untuk tidak tahu, 999 untuk tidak menjawab, atau -1 untuk tidak berlaku.',

      'Kode tersebut harus ditafsirkan berdasarkan Codebook, bukan berdasarkan tebakan.',

      'Jika kode 999 sebenarnya berarti missing tetapi dianggap sebagai durasi caregiving, hasil rata-rata akan menjadi sangat keliru.',

      'Peneliti perlu membedakan nilai valid, missing biasa, dan informasi yang tidak berlaku.',
    ],

    [
      '16. Data Duplikat',

      'Data duplikat adalah catatan yang muncul lebih dari sekali padahal seharusnya hanya tercatat satu kali.',

      'Exact Duplicate terjadi ketika seluruh nilai pada dua atau lebih baris sama.',

      'Key Duplicate terjadi ketika ID atau kombinasi kunci yang seharusnya unik muncul lebih dari sekali.',

      'Misalnya, peserta P015 tercatat dua kali dalam dataset yang seharusnya memiliki satu baris per peserta.',

      'Pencatatan tersebut perlu diperiksa untuk mengetahui apakah berasal dari kesalahan input, penggabungan dataset, atau pengukuran yang memang berbeda.',

      'Dalam data longitudinal, ID yang berulang tidak otomatis merupakan duplikasi.',

      'Peneliti perlu memeriksa tanggal, visit number, dan sumber pencatatan sebelum mengambil keputusan.',

      'Jangan menghapus baris hanya karena memiliki participant ID yang sama.',
    ],

    [
      '17. Outlier atau Nilai Ekstrem',

      'Outlier adalah nilai yang terlihat sangat berbeda dibandingkan sebagian besar nilai lainnya.',

      'Misalnya, sebagian besar peserta melakukan caregiving selama satu sampai enam jam per hari, tetapi seorang peserta melakukannya selama 18 jam per hari.',

      'Nilai tersebut ekstrem, tetapi masih mungkin terjadi dalam kehidupan nyata.',

      'Berbeda dengan nilai 50 jam per hari yang tidak mungkin apabila definisinya adalah total waktu dalam satu hari.',

      'Outlier dapat ditemukan menggunakan histogram, boxplot, scatterplot, dan pemeriksaan minimum serta maksimum.',

      'Salah satu panduan pemeriksaan adalah metode Interquartile Range atau IQR.',

      'IQR dihitung dengan rumus Q3 - Q1.',

      'Nilai di bawah Q1 - 1.5 × IQR atau di atas Q3 + 1.5 × IQR dapat ditandai sebagai kandidat outlier.',

      'Batas tersebut merupakan panduan eksplorasi, bukan aturan untuk menentukan bahwa data salah.',

      'Periksa sumber dan konteks sebelum memperbaiki atau mengeluarkan nilai ekstrem.',
    ],

    [
      '18. Ketidakkonsistenan Kategori',

      'Variabel kategorik dapat memiliki nilai yang berbeda akibat kesalahan penulisan atau pengkodean.',

      'Misalnya, kategori pendidikan dicatat sebagai University, university, Univ, dan University dengan spasi tambahan.',

      'Keempat nilai tersebut mungkin memiliki arti yang sama, tetapi dapat diperlakukan sebagai kategori berbeda oleh software.',

      'Kesalahan juga dapat terjadi ketika satu sumber menggunakan kode 1 untuk Yes, sedangkan sumber lain menggunakan kode 1 untuk No.',

      'Gunakan tabel frekuensi untuk melihat seluruh kategori yang muncul.',

      'Bandingkan kategori tersebut dengan Codebook dan sumber data asli.',

      'Lakukan standardisasi hanya setelah memastikan bahwa kategori yang digabungkan memang memiliki makna yang sama.',
    ],

    [
      '19. Pemeriksaan Konsistensi Logis',

      'Konsistensi logis berarti nilai antarvariabel tidak saling bertentangan berdasarkan definisi dan aturan pengukuran.',

      'Contohnya, caregiving_status menunjukkan bahwa peserta tidak melakukan caregiving, tetapi caregiving_hours menunjukkan lima jam per hari.',

      'Jika kedua variabel merujuk pada periode dan definisi yang sama, kondisi tersebut perlu diperiksa.',

      'Contoh lainnya adalah tanggal kunjungan kedua yang lebih awal daripada tanggal kunjungan pertama.',

      'BMI juga dapat diperiksa dengan membandingkan nilai yang tercatat terhadap hasil perhitungan berat badan dibagi tinggi badan dalam meter kuadrat.',

      'Kesalahan konsistensi tidak selalu dapat ditemukan dengan memeriksa satu variabel saja.',

      'Peneliti perlu membandingkan beberapa variabel secara bersamaan untuk menemukan masalah tersebut.',

      'Temuan ketidakkonsistenan harus dikonfirmasi sebelum data diubah.',
    ],

    [
      '20. Histogram',

      'Histogram adalah grafik yang menunjukkan distribusi variabel numerik.',

      'Nilai numerik dikelompokkan ke dalam beberapa interval, kemudian frekuensi atau kepadatan setiap interval ditampilkan.',

      'Histogram dapat membantu melihat pusat data, penyebaran, kemiringan distribusi, dan kemungkinan beberapa kelompok dalam data.',

      'Misalnya, histogram caregiving_hours dapat menunjukkan bahwa sebagian besar peserta melakukan caregiving kurang dari lima jam per hari.',

      'Sebagian kecil peserta mungkin memiliki durasi caregiving yang jauh lebih tinggi.',

      'Gunakan PROC SGPLOT dengan perintah HISTOGRAM untuk membuat grafik tersebut.',

      'Bentuk histogram dapat dipengaruhi oleh lebar interval dan jumlah observasi.',
    ],

    [
      '21. Boxplot',

      'Boxplot adalah grafik yang merangkum distribusi data menggunakan median, kuartil, dan whisker.',

      'Q1 merupakan kuartil pertama atau persentil ke-25.',

      'Median merupakan kuartil kedua atau persentil ke-50.',

      'Q3 merupakan kuartil ketiga atau persentil ke-75.',

      'Kotak pada boxplot menggambarkan 50% bagian tengah data.',

      'Titik di luar whisker dapat menunjukkan kandidat outlier berdasarkan aturan boxplot yang digunakan.',

      'Boxplot juga dapat digunakan untuk membandingkan distribusi antar kelompok.',

      'Misalnya, membandingkan aktivitas fisik antara kelompok caregiver dan non-caregiver.',

      'Boxplot membantu menemukan perbedaan pola, tetapi tidak membuktikan adanya perbedaan kausal.',
    ],

    [
      '22. Bar Chart dan Tabel Frekuensi',

      'Bar Chart digunakan untuk menampilkan jumlah atau persentase pada setiap kategori.',

      'Misalnya, kategori kebiasaan makan terdiri dari baik, sedang, dan kurang.',

      'Jika terdapat 80 peserta dengan kebiasaan makan baik, 70 sedang, dan 50 kurang, grafik batang dapat menunjukkan komposisi tersebut secara visual.',

      'Tabel frekuensi memberikan informasi serupa dalam bentuk angka.',

      'Dalam SAS, PROC FREQ digunakan untuk menghasilkan frekuensi dan persentase kategori.',

      'Opsi MISSING memungkinkan nilai missing ditampilkan sebagai kategori dalam tabel frekuensi.',

      'Peneliti harus menjelaskan apakah persentase dihitung dari seluruh peserta atau hanya peserta dengan data tersedia.',

      'Bar Chart berbeda dari histogram karena digunakan untuk kategori, bukan interval variabel numerik kontinu.',
    ],

    [
      '23. Scatterplot',

      'Scatterplot adalah grafik yang menunjukkan hubungan antara dua variabel numerik.',

      'Setiap titik biasanya mewakili satu observasi.',

      'Sumbu horizontal dapat menunjukkan durasi caregiving, sedangkan sumbu vertikal menunjukkan aktivitas fisik.',

      'Jika titik-titik cenderung menurun dari kiri ke kanan, terdapat indikasi hubungan negatif.',

      'Jika titik-titik cenderung meningkat, terdapat indikasi hubungan positif.',

      'Jika titik membentuk kurva, hubungan mungkin bersifat nonlinear.',

      'Scatterplot juga membantu menemukan pengamatan ekstrem, kelompok data, dan perubahan penyebaran.',

      'Hubungan yang terlihat pada scatterplot merupakan temuan eksplorasi dan belum membuktikan sebab-akibat.',
    ],

    [
      '24. Eksplorasi Antarvariabel',

      'Eksplorasi tidak hanya dilakukan terhadap satu variabel, tetapi juga terhadap hubungan beberapa variabel.',

      'Peneliti dapat membandingkan distribusi dietary score berdasarkan status caregiving.',

      'Peneliti juga dapat membandingkan aktivitas fisik berdasarkan kelompok usia atau durasi caregiving.',

      'Correlation Matrix dapat membantu mengenali hubungan antarvariabel numerik.',

      'Crosstabulation dapat membantu memahami hubungan antara dua variabel kategorik.',

      'Eksplorasi antarvariabel dapat menghasilkan pertanyaan atau hipotesis baru.',

      'Namun, pola yang ditemukan setelah melihat data perlu dibedakan dari hipotesis yang telah ditentukan sebelumnya.',

      'Jangan memilih hanya hubungan yang signifikan dan mengabaikan seluruh hubungan lainnya.',
    ],

    [
      '25. Floor Effect dan Ceiling Effect',

      'Floor Effect terjadi ketika banyak observasi terkumpul pada batas nilai terendah suatu instrumen.',

      'Ceiling Effect terjadi ketika banyak observasi terkumpul pada batas nilai tertinggi.',

      'Misalnya, sebuah kuesioner kebiasaan makan memiliki skor antara 0 sampai 100.',

      'Jika sebagian besar peserta memperoleh skor 100, instrumen mungkin kesulitan membedakan peserta yang memiliki kebiasaan makan sangat baik.',

      'Sebaliknya, jika sebagian besar peserta memperoleh skor 0, instrumen mungkin kesulitan membedakan peserta pada tingkat yang rendah.',

      'Kondisi tersebut dapat membatasi variasi yang terukur dan kemampuan analisis untuk menemukan hubungan.',

      'Namun, penumpukan nilai pada batas juga dapat mencerminkan keadaan populasi yang sebenarnya.',

      'Peneliti perlu memeriksa distribusi dan karakteristik instrumen sebelum menyimpulkan adanya masalah pengukuran.',
    ],

    [
      '26. Eksplorasi Data dalam Penelitian Gizi',

      'Data penelitian gizi memiliki karakteristik khusus yang perlu diperhatikan.',

      'Asupan energi dapat dicatat dalam kcal atau kJ.',

      'Asupan zat gizi dapat dicatat dalam gram, miligram, atau mikrogram.',

      'Frekuensi konsumsi makanan dapat dinyatakan per hari, per minggu, atau per bulan.',

      'Ukuran porsi dapat dinyatakan dalam gram, mililiter, atau ukuran rumah tangga.',

      'Peneliti perlu memeriksa apakah konversi satuan dan periode pengukuran dilakukan secara konsisten.',

      'Asupan energi yang sangat rendah atau tinggi dapat mencerminkan kesalahan pencatatan, underreporting, overreporting, atau variasi konsumsi yang nyata.',

      'Penilaian plausibilitas asupan harus mempertimbangkan metode dietary assessment, karakteristik peserta, dan tujuan penelitian.',

      'Jangan langsung menghapus peserta hanya karena asupan makanannya berbeda dari rata-rata populasi.',
    ],

    [
      '27. Data Exploration vs Data Cleaning',

      'Data Exploration bertujuan memahami data dan menemukan kemungkinan masalah.',

      'Data Cleaning bertujuan memperbaiki masalah yang telah diidentifikasi dan dikonfirmasi.',

      'Contoh eksplorasi: menemukan usia peserta yang tercatat 650 tahun.',

      'Contoh validasi: memeriksa kuesioner asli dan menemukan bahwa usia sebenarnya adalah 65 tahun.',

      'Contoh cleaning: memperbaiki nilai 650 menjadi 65 berdasarkan sumber asli.',

      'Jika sumber asli tidak dapat dikonfirmasi, peneliti tidak boleh langsung menebak bahwa nilai yang benar adalah 65.',

      'Keputusan dapat berupa mempertahankan nilai, menandainya sebagai bermasalah, atau menetapkannya sebagai missing berdasarkan aturan yang jelas.',

      'Eksplorasi menemukan masalah, validasi memastikan masalah, dan cleaning menangani masalah tersebut.',
    ],

    [
      '28. Exploratory Data Analysis dan Analisis Utama',

      'Exploratory Data Analysis atau EDA merupakan pendekatan untuk memahami pola, distribusi, dan karakteristik data secara terbuka.',

      'EDA dapat membantu peneliti menemukan hubungan yang belum diperkirakan sebelumnya.',

      'Analisis utama atau confirmatory analysis biasanya digunakan untuk menjawab pertanyaan atau hipotesis yang telah ditentukan sebelumnya.',

      'Misalnya, peneliti sejak awal ingin mengetahui hubungan antara caregiving_hours dan dietary_score.',

      'Saat eksplorasi, peneliti menemukan kemungkinan hubungan yang berbeda berdasarkan kelompok usia.',

      'Temuan tersebut dapat menjadi hipotesis eksploratif yang menarik.',

      'Namun, peneliti perlu menjelaskan bahwa hipotesis tambahan tersebut muncul setelah melihat data.',

      'Memisahkan analisis eksploratif dan analisis yang telah direncanakan membantu menjaga transparansi penelitian.',
    ],

    [
      '29. Reproducibility dan Dokumentasi',

      'Reproducibility berarti proses analisis dapat dijalankan kembali menggunakan data, kode, dan prosedur yang sama.',

      'Peneliti sebaiknya menyimpan dataset asli tanpa mengubahnya secara langsung.',

      'Dataset hasil pembersihan sebaiknya disimpan sebagai dataset terpisah.',

      'Setiap perubahan perlu dicatat, termasuk variabel yang diubah, alasan perubahan, jumlah observasi yang terpengaruh, dan sumber validasi.',

      'Gunakan kode SAS untuk melakukan perubahan agar langkah tersebut dapat diperiksa dan dijalankan kembali.',

      'Hindari mengubah banyak nilai secara manual tanpa dokumentasi.',

      'Dokumentasi membantu peneliti menjelaskan bagaimana dataset mentah berubah menjadi dataset yang digunakan dalam analisis.',

      'Data peserta juga harus disimpan dan diakses sesuai aturan kerahasiaan serta etika penelitian.',
    ],

    [
      '30. Kapan Dataset Siap Dianalisis?',

      'Dataset dapat dianggap cukup siap untuk analisis ketika struktur dan unit analisisnya telah dipahami.',

      'Definisi variabel, pengkodean, dan satuan pengukuran telah diperiksa.',

      'Jumlah observasi dan peserta unik telah diketahui.',

      'Missing data telah diidentifikasi dan strategi penanganannya direncanakan.',

      'Kemungkinan duplikasi telah diperiksa berdasarkan kunci yang sesuai.',

      'Nilai tidak mungkin dan ketidakkonsistenan telah divalidasi atau ditangani berdasarkan aturan yang jelas.',

      'Distribusi variabel dan struktur hubungan data telah dipahami secara awal.',

      'Seluruh perubahan dan masalah yang belum terselesaikan telah didokumentasikan.',

      'Dataset tidak harus sempurna untuk dianalisis, tetapi keterbatasannya harus dipahami dan dipertimbangkan dalam metode penelitian.',
    ],
  ],

  example: `
    STUDI KASUS

    Dataset Exploration in Nutritional
    Epidemiology Research


    1. LATAR BELAKANG

    Seorang peneliti ingin mengetahui
    hubungan antara durasi caregiving,
    kebiasaan makan, dan aktivitas fisik
    pada wanita lanjut usia.

    Peneliti menerima sebuah dataset
    dari hasil pengumpulan kuesioner.

    Sebelum menjalankan regresi,
    peneliti melakukan eksplorasi data.


    2. STRUKTUR DATASET

    Jumlah baris awal = 205
    Jumlah variabel = 12

    Beberapa variabel:

    participant_id
    usia
    berat_badan
    tinggi_badan
    bmi
    caregiving_status
    caregiving_hours
    dietary_score
    physical_activity
    education


    3. MEMERIKSA UNIT OBSERVASI

    Berdasarkan protokol penelitian,
    setiap peserta hanya diwawancarai
    satu kali.

    Oleh karena itu:

    Satu baris seharusnya mewakili
    satu peserta.


    4. MEMERIKSA PESERTA UNIK

    Total baris = 205

    Participant ID unik = 200

    Terdapat lima catatan tambahan
    yang perlu diperiksa.

    Setelah membandingkan sumber asli,
    kelima catatan dikonfirmasi sebagai
    pencatatan ganda.

    Catatan ganda ditangani berdasarkan
    aturan cleaning yang terdokumentasi.

    Jumlah baris setelah cleaning = 200.


    5. MEMERIKSA DATA DICTIONARY

    usia:
    Satuan tahun.

    caregiving_hours:
    Satuan jam per hari.

    dietary_score:
    Skor antara 0 sampai 100.

    physical_activity:
    Satuan menit per minggu.

    caregiving_status:
    0 = Non-caregiver.
    1 = Caregiver.


    6. MEMERIKSA RENTANG DATA

    Hasil pemeriksaan awal:

    Usia:
    Minimum = 60
    Maksimum = 650

    Caregiving Hours:
    Minimum = 0
    Maksimum = 30

    Dietary Score:
    Minimum = 25
    Maksimum = 95

    Physical Activity:
    Minimum = 0
    Maksimum = 900


    7. VALIDASI NILAI TIDAK MUNGKIN

    Peserta P012:

    Usia tercatat = 650 tahun.

    Setelah memeriksa kuesioner asli,
    usia sebenarnya adalah 65 tahun.

    Nilai diperbaiki menjadi 65.


    Peserta P078:

    Caregiving tercatat = 30 jam/hari.

    Setelah memeriksa kuesioner asli,
    durasi sebenarnya adalah 3 jam/hari.

    Nilai diperbaiki menjadi 3.

    Kedua perubahan dicatat dalam
    dokumentasi cleaning.


    8. MEMERIKSA MISSING DATA

    Total peserta = 200.

    Usia:
    Missing = 0.

    Caregiving Hours:
    Missing = 5.

    Dietary Score:
    Missing = 20.

    Physical Activity:
    Missing = 10.

    BMI:
    Missing = 8.


    Persentase missing:

    Caregiving Hours:
    5 / 200 × 100% = 2.5%.

    Dietary Score:
    20 / 200 × 100% = 10%.

    Physical Activity:
    10 / 200 × 100% = 5%.

    BMI:
    8 / 200 × 100% = 4%.

    Peneliti perlu memeriksa apakah
    missing terjadi pada peserta yang
    sama atau berbeda.


    9. MEMERIKSA DISTRIBUSI

    Caregiving Hours:

    Mean = 4.2 jam.
    Median = 3 jam.
    Q1 = 1 jam.
    Q3 = 6 jam.

    Histogram menunjukkan distribusi
    yang miring ke kanan.

    Sebagian kecil peserta melakukan
    caregiving dalam waktu sangat lama.

    Median dan IQR dapat membantu
    merangkum distribusi tersebut.


    10. MEMERIKSA OUTLIER

    Q1 = 1.
    Q3 = 6.

    IQR = Q3 - Q1.
    IQR = 6 - 1.
    IQR = 5.

    Batas atas pemeriksaan:

    Q3 + 1.5 × IQR.

    = 6 + 1.5 × 5.
    = 13.5 jam.

    Seorang peserta memiliki durasi
    caregiving sebesar 18 jam per hari.

    Nilai tersebut melewati batas
    pemeriksaan outlier.

    Setelah dikonfirmasi, nilai tersebut
    merupakan pengukuran yang valid.

    Peserta tidak langsung dikeluarkan
    dari dataset.


    11. MEMERIKSA KONSISTENSI

    Peserta P105:

    Caregiving Status = 0.
    Caregiving Hours = 4.

    Kedua variabel terlihat bertentangan.

    Peneliti memeriksa kuesioner asli
    dan definisi periode pengukuran
    sebelum menentukan tindakan.


    12. EKSPLORASI HUBUNGAN

    Scatterplot antara caregiving_hours
    dan physical_activity menunjukkan
    kecenderungan hubungan negatif.

    Peserta dengan durasi caregiving
    lebih tinggi cenderung memiliki
    aktivitas fisik lebih rendah.

    Temuan tersebut masih bersifat
    eksploratif dan belum membuktikan
    hubungan sebab-akibat.


    13. MENENTUKAN ANALISIS BERIKUTNYA

    Peneliti merencanakan:

    - Analisis deskriptif.
    - Analisis data hilang.
    - Analisis bivariat.
    - Analisis multivariabel.
    - Diagnostik regresi.
    - Analisis sensitivitas.

    Pemilihan metode mempertimbangkan
    distribusi, jenis outcome, desain,
    dan pertanyaan penelitian.


    14. KESIMPULAN

    Dataset awal memiliki masalah
    duplikasi, kesalahan input,
    missing data, dan kemungkinan
    ketidakkonsistenan.

    Eksplorasi membantu menemukan
    masalah sebelum analisis utama.

    Setelah validasi, cleaning,
    dan dokumentasi dilakukan,
    dataset dapat dipersiapkan untuk
    analisis statistik.

    Seluruh angka dalam studi kasus
    merupakan ilustrasi pembelajaran,
    bukan hasil penelitian sebenarnya.
  `,

  quiz: {
    question:
      'Sebuah dataset memiliki 600 baris, tetapi hanya terdapat 200 participant ID yang berbeda. Setiap peserta diketahui mengikuti tiga kali pemeriksaan. Apa kesimpulan yang paling tepat?',

    options: [
      'Dataset memiliki 200 peserta dengan 600 pengamatan berulang, sehingga struktur pengukuran perlu diperhitungkan dalam analisis',
      'Penelitian memiliki 600 peserta independen',
      'Sebanyak 400 baris harus langsung dihapus karena duplikat',
      'Participant ID tidak diperlukan dalam analisis',
    ],

    answer:
      'Dataset memiliki 200 peserta dengan 600 pengamatan berulang, sehingga struktur pengukuran perlu diperhitungkan dalam analisis',

    explanation:
      'Jumlah baris tidak selalu sama dengan jumlah peserta. Dalam penelitian dengan pengukuran berulang, satu peserta dapat memiliki beberapa baris yang valid. Pengamatan dari peserta yang sama juga dapat saling berkaitan sehingga struktur tersebut perlu diperhitungkan dalam pemilihan metode statistik.',
  },

  glossary: [
    [
      'Dataset',
      'Kumpulan data yang disusun secara terstruktur untuk keperluan penelitian atau analisis.',
    ],
    [
      'Dataset Exploration',
      'Proses awal untuk memahami struktur, isi, karakteristik, dan kualitas dataset.',
    ],
    [
      'Exploratory Data Analysis (EDA)',
      'Pendekatan untuk memahami pola, distribusi, dan hubungan dalam data melalui ringkasan serta visualisasi.',
    ],
    [
      'Observation',
      'Satu catatan atau hasil pengamatan dalam dataset.',
    ],
    [
      'Variable',
      'Karakteristik atau informasi yang diukur pada suatu observasi.',
    ],
    [
      'Row',
      'Baris dalam dataset yang biasanya mewakili satu observasi.',
    ],
    [
      'Column',
      'Kolom dalam dataset yang biasanya mewakili satu variabel.',
    ],
    [
      'Cell',
      'Tempat penyimpanan satu nilai pada pertemuan baris dan kolom.',
    ],
    [
      'Unit of Observation',
      'Entitas yang diwakili oleh satu catatan pengamatan.',
    ],
    [
      'Unit of Analysis',
      'Entitas yang menjadi fokus analisis dan kesimpulan penelitian.',
    ],
    [
      'Wide Format',
      'Struktur data yang menyimpan beberapa pengukuran dalam kolom berbeda pada satu baris.',
    ],
    [
      'Long Format',
      'Struktur data yang menyimpan pengukuran berulang pada baris berbeda.',
    ],
    [
      'Participant ID',
      'Kode yang digunakan untuk mengenali peserta penelitian.',
    ],
    [
      'Unique Identifier',
      'Nilai atau kombinasi nilai yang membedakan satu entitas dari entitas lainnya.',
    ],
    [
      'Composite Key',
      'Kombinasi beberapa variabel yang digunakan untuk mengidentifikasi satu catatan secara unik.',
    ],
    [
      'Data Dictionary',
      'Dokumentasi yang menjelaskan definisi, tipe, satuan, dan aturan variabel.',
    ],
    [
      'Codebook',
      'Dokumentasi mengenai pengkodean, kategori, dan interpretasi nilai dalam dataset.',
    ],
    [
      'Numeric',
      'Tipe penyimpanan data berupa angka dalam SAS.',
    ],
    [
      'Character',
      'Tipe penyimpanan data berupa teks dalam SAS.',
    ],
    [
      'Distribution',
      'Pola penyebaran nilai suatu variabel.',
    ],
    [
      'Missing Data',
      'Informasi yang tidak tersedia atau tidak tercatat.',
    ],
    [
      'Structural Missing',
      'Informasi yang tidak tersedia karena pengukuran atau pertanyaan tidak berlaku.',
    ],
    [
      'Duplicate Data',
      'Catatan yang muncul lebih dari sekali padahal seharusnya hanya dicatat satu kali.',
    ],
    [
      'Outlier',
      'Nilai yang terlihat sangat berbeda dari sebagian besar nilai lainnya.',
    ],
    [
      'Range',
      'Rentang antara nilai minimum dan maksimum suatu variabel.',
    ],
    [
      'Interquartile Range (IQR)',
      'Selisih antara kuartil ketiga dan kuartil pertama yang menggambarkan penyebaran bagian tengah data.',
    ],
    [
      'Histogram',
      'Grafik distribusi variabel numerik berdasarkan interval nilai.',
    ],
    [
      'Boxplot',
      'Grafik yang merangkum distribusi menggunakan median, kuartil, dan whisker.',
    ],
    [
      'Bar Chart',
      'Grafik batang yang menunjukkan jumlah atau persentase kategori.',
    ],
    [
      'Scatterplot',
      'Grafik titik yang menunjukkan hubungan antara dua variabel numerik.',
    ],
    [
      'Crosstabulation',
      'Tabel yang menunjukkan distribusi gabungan dua atau lebih variabel kategorik.',
    ],
    [
      'Floor Effect',
      'Penumpukan nilai pada batas pengukuran terendah.',
    ],
    [
      'Ceiling Effect',
      'Penumpukan nilai pada batas pengukuran tertinggi.',
    ],
    [
      'Data Validation',
      'Proses memeriksa kesesuaian data dengan sumber, definisi, dan aturan yang berlaku.',
    ],
    [
      'Data Cleaning',
      'Proses menangani kesalahan dan ketidakkonsistenan data yang telah diperiksa.',
    ],
    [
      'Raw Data',
      'Data asli sebelum dilakukan perubahan atau pembersihan.',
    ],
    [
      'Reproducibility',
      'Kemampuan menjalankan kembali proses analisis menggunakan data, kode, dan prosedur yang sama.',
    ],
    [
      'Garbage In, Garbage Out (GIGO)',
      'Prinsip bahwa masukan data yang buruk dapat menghasilkan keluaran analisis yang buruk.',
    ],
  ],

  takeaways: [
    'Eksplorasi dataset merupakan langkah awal sebelum melakukan analisis statistik.',
    'Software statistik tidak otomatis mengetahui apakah suatu nilai benar secara ilmiah.',
    'Baris mewakili observasi, sedangkan kolom mewakili variabel.',
    'Jumlah baris tidak selalu sama dengan jumlah peserta.',
    'Unit observasi dan unit analisis harus dipahami sejak awal.',
    'Wide format dan long format memiliki struktur serta kegunaan yang berbeda.',
    'Data Dictionary dan Codebook membantu memahami arti setiap variabel.',
    'Tipe penyimpanan data berbeda dari jenis variabel secara statistik.',
    'Periksa jumlah observasi, peserta unik, dan nilai yang tersedia.',
    'Missing data tidak sama dengan nilai nol.',
    'ID yang berulang tidak otomatis merupakan data duplikat.',
    'Periksa satuan, rentang, kategori, dan konsistensi antarvariabel.',
    'Outlier tidak selalu merupakan kesalahan data.',
    'Histogram membantu memahami distribusi variabel numerik.',
    'Boxplot membantu memahami penyebaran dan kandidat outlier.',
    'Bar Chart dan tabel frekuensi membantu memahami variabel kategorik.',
    'Scatterplot membantu mengeksplorasi hubungan antarvariabel numerik.',
    'Eksplorasi menemukan masalah, validasi memastikan masalah, dan cleaning menanganinya.',
    'Temuan eksploratif tidak otomatis membuktikan hubungan sebab-akibat.',
    'Simpan dataset asli dan dokumentasikan seluruh perubahan.',
    'Kualitas data merupakan dasar penting bagi kualitas hasil penelitian.',
    "Pisahkan eksplorasi, audit dan analisis; pertahankan definisi asli paparan, outcome serta satuan.",
  ],
})