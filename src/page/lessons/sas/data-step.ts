
import type { StudyLesson } from '../lessonTypes'

// Pengayaan tesis S2 Ivo Yuliana (2026), Ehime University.
// Lab tambahan menggunakan data sintetis; bukan data individual atau code SAS asli tesis.
// Opsi SAS lanjutan perlu dijalankan pada SAS nyata jika belum didukung simulator.

const lesson: StudyLesson = {
  topic: 'DATA Step',
  title: 'Membuat dan Mengolah Dataset dengan SAS',
  englishTitle: 'DATA Step',

  introduction:
    'DATA Step adalah bagian program SAS yang digunakan untuk membuat, membaca, membersihkan, dan mengubah dataset. Sebelum melakukan analisis statistik, peneliti biasanya perlu menyiapkan data terlebih dahulu. DATA Step membantu mengubah data mentah (raw data) menjadi data yang siap dianalisis (analysis-ready data).',

  objectives: [
    'Memahami fungsi DATA Step dalam SAS.',
    'Membuat dataset menggunakan INPUT dan DATALINES.',
    'Membaca dataset yang sudah tersedia menggunakan SET.',
    'Membuat variabel baru melalui perhitungan.',
    'Mengelompokkan data menggunakan IF, THEN, dan ELSE.',
    'Menyaring observasi berdasarkan kriteria penelitian.',
    'Memeriksa hasil pengolahan data.',
    "Mengodekan kategori caregiving sesuai batas tesis tanpa mencampur nol, negatif, dan missing.",
  ],

  analogy:
    "DATA Step seperti menyiapkan bahan memasak: menyalin data, menambah kolom, memberi kategori, dan menyaring. Gunakan wadah baru supaya bahan mentah tidak hilang.",

  map: [
    'Siapkan data mentah',
    'Buat atau baca dataset',
    'Bersihkan data',
    'Buat variabel baru',
    'Terapkan kondisi dan filter',
    'Simpan dataset hasil',
    'Periksa hasil pengolahan',
    'Lanjutkan analisis statistik',
  ],

  formula: `/* Membuat dataset baru dari dataset sumber */

data analysis_data;
  set raw_data;

  /* Membuat variabel baru */
  height_m = height_cm / 100;
  bmi = weight / (height_m ** 2);

  /* Menyaring observasi */
  if age >= 65;

run;

/* Memeriksa hasil */
proc print data=analysis_data;
run;`,

  sections: [
    {
      title: 'Apa itu DATA Step?',

      paragraphs: [
        'DATA Step merupakan salah satu bagian utama dalam pemrograman SAS. Fungsinya adalah menyiapkan dan mengelola data sebelum dilakukan analisis statistik.',
        'Pada umumnya, DATA Step membaca satu observasi, menjalankan instruksi yang diberikan, kemudian menyimpan hasilnya sebelum melanjutkan ke observasi berikutnya.',
      ],

      points: [
        'Membuat dataset baru.',
        'Membaca dataset yang sudah tersedia.',
        'Membersihkan dan memperbaiki data.',
        'Menghitung variabel baru.',
        'Mengelompokkan responden.',
        'Memilih observasi yang memenuhi kriteria.',
        'Menggabungkan dataset dengan aturan yang sesuai.',
      ],
    },

    {
      title: 'DATA Step vs PROC Step',

      paragraphs: [
        'Program SAS umumnya terdiri dari DATA Step dan PROC Step. Keduanya memiliki fungsi yang berbeda, tetapi saling melengkapi.',
        'DATA Step digunakan untuk menyiapkan data, sedangkan PROC Step menjalankan prosedur tertentu seperti menampilkan, mengurutkan, merangkum, atau menganalisis data.',
      ],

      points: [
        'DATA Step: membuat dan mengolah data.',
        'PROC PRINT: menampilkan isi dataset.',
        'PROC MEANS: menghitung statistik deskriptif.',
        'PROC FREQ: menghitung frekuensi kategori.',
        'PROC REG: menjalankan regresi linear.',
        'PROC SGPLOT: membuat grafik.',
      ],
    },

    {
      title: 'Membuat Dataset dengan INPUT dan DATALINES',

      paragraphs: [
        'DATA digunakan untuk menentukan nama dataset. INPUT menentukan variabel yang akan dibuat, sedangkan DATALINES memungkinkan kita memasukkan data secara langsung ke dalam program SAS.',
        'Setiap baris data biasanya mewakili satu observasi atau satu responden. Setiap nilai pada baris tersebut mengikuti urutan variabel dalam INPUT.',
      ],

      points: [
        'DATA elderly; — membuat dataset bernama elderly.',
        'INPUT id age weight; — membuat tiga variabel numerik.',
        'INPUT id gender $ age; — gender merupakan variabel karakter.',
        'DATALINES; — menandai awal data yang ditulis langsung.',
        'Titik koma pada baris tersendiri mengakhiri DATALINES.',
        'RUN; — menandai akhir DATA Step.',
      ],
    },

    {
      title: 'Membaca Dataset dengan SET',

      paragraphs: [
        'SET digunakan untuk membaca observasi dari dataset SAS yang sudah tersedia. Dengan SET, kita tidak perlu memasukkan kembali seluruh data secara manual.',
        'Misalnya, raw_data merupakan dataset asli penelitian. Kita dapat membuat clean_data menggunakan SET raw_data, kemudian melakukan pembersihan tanpa mengubah dataset sumber.',
      ],

      points: [
        'DATA clean_data; — menentukan dataset hasil.',
        'SET raw_data; — membaca dataset sumber.',
        'Jika tidak ada filter, seluruh observasi sumber biasanya disalin.',
        'Simpan data mentah dan data hasil pengolahan secara terpisah.',
      ],
    },

    {
      title: 'Membuat Variabel Baru',

      paragraphs: [
        'DATA Step memungkinkan peneliti membuat variabel baru berdasarkan variabel yang sudah tersedia. Proses ini disebut transformasi data (data transformation).',
        'Sebagai contoh, indeks massa tubuh atau BMI dapat dihitung menggunakan berat badan dalam kilogram dan tinggi badan dalam meter.',
      ],

      points: [
        'height_m = height_cm / 100;',
        'bmi = weight / (height_m ** 2);',
        'care_minutes = care_hours * 60;',
        'protein_per_kg = protein / weight;',
        'total_energy = breakfast + lunch + dinner;',
        'Pastikan satuan benar dan penyebut tidak bernilai nol.',
      ],
    },

    {
      title: 'Operator dalam DATA Step',

      paragraphs: [
        'Operator digunakan untuk melakukan perhitungan atau membandingkan nilai. Operator membantu SAS memahami aturan yang ingin diterapkan pada setiap observasi.',
      ],

      points: [
        '+ : penjumlahan.',
        '- : pengurangan.',
        '* : perkalian.',
        '/ : pembagian.',
        '** : perpangkatan.',
        '= : penugasan nilai atau perbandingan, tergantung konteks.',
        '> dan < : lebih besar dan lebih kecil.',
        '>= dan <= : lebih besar atau kecil sama dengan.',
        'AND : seluruh kondisi harus terpenuhi.',
        'OR : minimal satu kondisi harus terpenuhi.',
        'NOT : membalik hasil suatu kondisi.',
      ],
    },

    {
      title: 'Mengelompokkan Data dengan IF, THEN, dan ELSE',

      paragraphs: [
        'IF digunakan untuk memeriksa suatu kondisi. Jika kondisi terpenuhi, SAS menjalankan instruksi setelah THEN. ELSE digunakan untuk menentukan tindakan ketika kondisi sebelumnya tidak terpenuhi.',
        'Sebagai contoh, waktu caregiving dapat dikelompokkan menjadi rendah, sedang, dan tinggi berdasarkan batas yang telah ditentukan dalam protokol penelitian.',
      ],

      points: [
        'IF missing(care_hours) THEN care_group = .;',
        'ELSE IF care_hours < 2 THEN care_group = 1;',
        'ELSE IF care_hours < 4 THEN care_group = 2;',
        'ELSE care_group = 3;',
        'Kategori 1: kurang dari 2 jam.',
        'Kategori 2: 2 hingga kurang dari 4 jam.',
        'Kategori 3: 4 jam atau lebih.',
        'Batas tersebut hanya contoh, bukan standar klinis.',
        'Periksa nilai negatif dan nilai yang tidak masuk akal sebelum pengelompokan.',
      ],
    },

    {
      title: 'Menyaring Observasi',

      paragraphs: [
        'Filtering adalah proses memilih observasi yang memenuhi kondisi tertentu. Dalam DATA Step, subsetting IF dapat digunakan untuk menentukan observasi yang dipertahankan dalam dataset hasil.',
        'Misalnya, jika penelitian hanya melibatkan perempuan berusia 65 tahun ke atas, responden yang lebih muda dapat dikeluarkan dari dataset analisis berdasarkan kriteria penelitian.',
      ],

      points: [
        'IF age >= 65; — mempertahankan responden berusia minimal 65 tahun.',
        'IF age >= 65 AND age <= 80; — memilih usia 65 hingga 80 tahun.',
        'IF gender = "Female"; — memilih responden perempuan.',
        'IF NOT missing(protein); — mempertahankan data protein yang tersedia.',
        'Catat jumlah observasi sebelum dan sesudah penyaringan.',
        'Jangan mengeluarkan responden hanya untuk memperoleh hasil signifikan.',
      ],
    },

    {
      title: 'Memilih Variabel dengan KEEP dan DROP',

      paragraphs: [
        'KEEP dan DROP digunakan untuk menentukan variabel yang akan disimpan dalam dataset hasil. Keduanya membantu membuat dataset lebih sederhana dan sesuai kebutuhan analisis.',
        'KEEP mempertahankan variabel tertentu, sedangkan DROP mengeluarkan variabel tertentu dari dataset hasil.',
      ],

      points: [
        'KEEP id age bmi; — hanya menyimpan id, age, dan bmi.',
        'DROP height_cm height_m; — tidak menyimpan kedua variabel tinggi badan.',
        'KEEP dan DROP memilih kolom, bukan baris.',
        'IF digunakan untuk menyaring observasi atau baris.',
      ],
    },

    {
      title: 'Memeriksa Hasil DATA Step',

      paragraphs: [
        'Setelah melakukan transformasi, peneliti harus memastikan bahwa dataset hasil sesuai dengan tujuan pengolahan.',
        'Program yang berhasil dijalankan belum tentu menghasilkan data yang benar. Kesalahan rumus, satuan, atau kondisi dapat menghasilkan nilai yang salah tanpa selalu memunculkan pesan error.',
      ],

      points: [
        'PROC PRINT: memeriksa isi dataset.',
        'PROC CONTENTS: memeriksa struktur dan tipe variabel.',
        'PROC MEANS: memeriksa rata-rata, minimum, dan maksimum.',
        'PROC FREQ: memeriksa distribusi kategori.',
        'Log: memeriksa pesan error, warning, dan informasi eksekusi.',
        'Bandingkan jumlah observasi sebelum dan sesudah pengolahan.',
      ],
    },
    {
      title: "Studi kasus tesis S2 dan pengembangan S3",
      paragraphs: [
        "Studi 1 tesis mengelompokkan caregiving sebagai non-caregiver, <7 jam/minggu, dan ≥7 jam/minggu. Batas 7 berasal dari median caregiver dalam penelitian, bukan ambang klinis. CARE_RAW sintetis memakai kategori 0 untuk benar-benar 0 jam, 1 untuk >0 hingga <7, 2 untuk ≥7, dan missing jika durasi tidak diketahui atau negatif.",
        "SAS mengurutkan numeric missing di bawah semua bilangan biasa. Karena itu periksa kondisi missing terlebih dahulu sebelum care_hours_week <7. Latihan menggunakan tanda titik standar; untuk kode khusus .A–.Z pada data asli gunakan aturan kamus dan MISSING() yang sesuai. Jangan mengodekan nilai hilang sebagai non-caregiver.",
        "Pengembangan S3: simpan jam kontinu dan kategori, gunakan nama serta satuan yang eksplisit, buat aturan terpisah untuk caregiving orang tua/pasangan dan periode follow-up. Kategori orang tua Studi 2 berbeda (non, <7, 7–<21, ≥21). Jangan menggabungkannya tanpa alasan.",
        "Rujukan: Ivo Yuliana (2026), Associations of Caregiving Time with Dietary Habits and Lifestyles Among Japanese Adults, tesis S2 Ehime University, Metode Studi 1–2 dan Tabel 1–4; WHO Basic Epidemiology (2006), bab 3–4; FAO Dietary Assessment (2018), bab 3.6–3.9 (mutu dan pengukuran data).",
      ],
    },
  ],

  example:
    'Seorang peneliti memiliki data mentah perempuan lansia yang berisi usia, berat badan, tinggi badan, asupan protein, dan waktu caregiving. Menggunakan DATA Step, peneliti dapat mengubah tinggi badan dari sentimeter menjadi meter, menghitung BMI, mengelompokkan waktu caregiving, dan memilih responden yang berusia minimal 65 tahun. Hasilnya disimpan dalam dataset baru tanpa mengubah data mentah.',

  sasLabs: [
    {
      id: 'data-step-create-dataset',

      title: 'Lab 1 — Membuat Dataset Penelitian',

      description:
        'Pelajari cara membuat dataset numerik dan karakter menggunakan DATA, INPUT, dan DATALINES.',

      initialCode: `/* Membuat dataset penelitian */
data elderly;
  input id age gender $ weight height_cm;
  datalines;
1 65 Female 60 155
2 68 Female 55 150
3 70 Female 65 160
4 72 Female 58 152
5 75 Female 62 158
6 78 Female 50 148
;
run;

/* Menampilkan dataset */
proc print data=elderly;
run;

/* Memeriksa struktur dataset */
proc contents data=elderly;
run;

/* Memeriksa statistik */
proc means data=elderly;
  var age weight height_cm;
run;`,

      codeExplanations: [
        {
          code: 'data elderly;',
          explanation:
            'Membuat dataset baru bernama elderly.',
        },
        {
          code: 'input id age gender $ weight height_cm;',
          explanation:
            'Mendefinisikan lima variabel. Tanda $ menunjukkan bahwa gender merupakan variabel karakter, sedangkan variabel lainnya numerik.',
        },
        {
          code: 'datalines;',
          explanation:
            'Memasukkan data penelitian secara langsung.',
        },
        {
          code: '1 65 Female 60 155',
          explanation:
            'Responden pertama adalah perempuan berusia 65 tahun, dengan berat 60 kg dan tinggi 155 cm.',
        },
        {
          code: 'proc print data=elderly;',
          explanation:
            'Menampilkan seluruh isi dataset dalam bentuk tabel.',
        },
        {
          code: 'proc contents data=elderly;',
          explanation:
            'Memeriksa struktur dataset dan informasi variabel.',
        },
        {
          code: 'var age weight height_cm;',
          explanation:
            'Menentukan variabel numerik yang akan dirangkum menggunakan PROC MEANS.',
        },
      ],

      interpretation: [
        'Dataset memiliki 6 observasi dan 5 variabel.',
        'Variabel gender merupakan variabel karakter.',
        'Variabel id, age, weight, dan height_cm merupakan variabel numerik.',
        'Rata-rata usia responden sekitar 71,33 tahun.',
        'Rata-rata berat badan sekitar 58,33 kg.',
        'Rata-rata tinggi badan adalah 153,83 cm.',
      ],

      exercises: [
        {
          title: 'Menambahkan Responden',

          instruction:
            'Tambahkan satu responden baru ke dalam dataset.',

          hint:
            'Tambahkan baris 7 80 Female 57 154 sebelum titik koma penutup DATALINES.',

          expectedResult:
            'Dataset memiliki 7 observasi dan 5 variabel.',
        },
        {
          title: 'Mengubah Nilai Variabel',

          instruction:
            'Reset kode, kemudian ubah berat badan responden pertama dari 60 menjadi 70 kg.',

          expectedResult:
            'Rata-rata berat badan meningkat menjadi 60 kg.',
        },
        {
          title: 'Memilih Variabel Statistik',

          instruction:
            'Tampilkan statistik deskriptif hanya untuk berat badan.',

          hint:
            'Ubah VAR pada PROC MEANS menjadi var weight;.',

          expectedResult:
            'Tabel statistik hanya menampilkan variabel weight.',
        },
      ],
    },

    {
      id: 'data-step-create-variable',

      title: 'Lab 2 — Membuat Variabel BMI',

      description:
        'Memahami bagaimana variabel baru dapat dibuat berdasarkan variabel yang sudah tersedia, menggunakan perhitungan BMI sebagai contoh.',

      initialCode: `/* Dataset sumber */
data raw_data;
  input id weight height_cm;
  datalines;
1 60 150
2 72 160
3 68 170
4 50 150
;
run;

/* Dataset dengan variabel hasil transformasi */
/* BMI dihitung secara manual untuk simulasi */

data analysis_data;
  input id weight height_cm height_m bmi;
  datalines;
1 60 150 1.50 26.67
2 72 160 1.60 28.13
3 68 170 1.70 23.53
4 50 150 1.50 22.22
;
run;

/* Memeriksa data asli */
proc print data=raw_data;
run;

/* Memeriksa data hasil transformasi */
proc print data=analysis_data;
run;

/* Menghitung statistik BMI */
proc means data=analysis_data;
  var bmi;
run;

/* Membuat grafik berat badan dan BMI */
proc sgplot data=analysis_data;
  scatter x=weight y=bmi;
run;`,

      codeExplanations: [
        {
          code: 'data raw_data;',
          explanation:
            'Membuat dataset sumber yang berisi berat dan tinggi badan.',
        },
        {
          code: 'data analysis_data;',
          explanation:
            'Membuat dataset hasil transformasi secara terpisah agar data asli tetap tersedia.',
        },
        {
          code: 'height_m = height_cm / 100;',
          explanation:
            'Sintaks SAS asli untuk mengubah tinggi badan dari sentimeter menjadi meter.',
        },
        {
          code: 'bmi = weight / (height_m ** 2);',
          explanation:
            'Sintaks SAS asli untuk menghitung BMI menggunakan berat badan dan kuadrat tinggi badan dalam meter.',
        },
        {
          code: '1 60 150 1.50 26.67',
          explanation:
            'BMI responden pertama dihitung dari 60 dibagi 1,5 kuadrat, yaitu sekitar 26,67 kg/m².',
        },
        {
          code: 'proc means data=analysis_data;',
          explanation:
            'Menghitung statistik deskriptif dataset hasil transformasi.',
        },
        {
          code: 'scatter x=weight y=bmi;',
          explanation:
            'Menampilkan berat badan pada sumbu X dan BMI pada sumbu Y.',
        },
      ],

      interpretation: [
        'Dataset sumber memiliki 3 variabel.',
        'Dataset hasil transformasi memiliki 5 variabel.',
        'Variabel height_m dan bmi merupakan variabel turunan.',
        'Rata-rata BMI sekitar 25,14 kg/m².',
        'Data sumber tetap tersedia dan tidak berubah.',
        'Pada simulator saat ini, nilai hasil transformasi dimasukkan secara manual.',
        'Grafik menggambarkan hubungan berat badan dan BMI, tetapi BMI juga dipengaruhi tinggi badan.',
      ],

      exercises: [
        {
          title: 'Menghitung BMI Secara Manual',

          instruction:
            'Hitung BMI seseorang dengan berat badan 64 kg dan tinggi badan 160 cm.',

          hint:
            'Ubah tinggi menjadi 1,6 meter, kemudian hitung 64 / (1,6 × 1,6).',

          expectedResult:
            'BMI = 25 kg/m².',
        },
        {
          title: 'Menambahkan Variabel Hasil Perhitungan',

          instruction:
            'Tambahkan responden baru ke raw_data dan analysis_data menggunakan hasil perhitungan sebelumnya.',

          hint:
            'Tambahkan 5 64 160 pada raw_data dan 5 64 160 1.60 25 pada analysis_data.',

          expectedResult:
            'Kedua dataset memiliki 5 observasi. Rata-rata BMI menjadi sekitar 25,11 kg/m².',
        },
        {
          title: 'Mengubah Berat Badan',

          instruction:
            'Reset kode, kemudian ubah berat badan responden pertama menjadi 67,5 kg pada kedua dataset dan hitung kembali BMI-nya.',

          hint:
            'BMI baru = 67,5 / (1,5 × 1,5).',

          expectedResult:
            'BMI responden pertama menjadi 30 kg/m² setelah nilai hasil perhitungan diperbarui secara manual.',
        },
      ],
    },

    {
      id: 'data-step-filter-observations',

      title: 'Lab 3 — Filtering dan Pengelompokan Data',

      description:
        'Memahami proses memilih responden berdasarkan kriteria usia dan mengelompokkan waktu caregiving sebelum analisis.',

      initialCode: `/* Dataset seluruh responden */
data raw_data;
  input id age care_hours;
  datalines;
1 58 1
2 62 2
3 65 3
4 68 5
5 70 6
6 75 1
7 80 4
;
run;

/* Dataset responden usia minimal 65 tahun */
/* Filtering dilakukan secara manual */

data eligible;
  input id age care_hours care_group $;
  datalines;
3 65 3 Medium
4 68 5 High
5 70 6 High
6 75 1 Low
7 80 4 High
;
run;

/* Memeriksa data sebelum filtering */
proc print data=raw_data;
run;

/* Memeriksa data setelah filtering */
proc print data=eligible;
run;

/* Menghitung statistik sebelum filtering */
proc means data=raw_data;
  var age care_hours;
run;

/* Menghitung statistik setelah filtering */
proc means data=eligible;
  var age care_hours;
run;

/* Distribusi kelompok caregiving */
proc freq data=eligible;
  tables care_group;
run;`,

      codeExplanations: [
        {
          code: 'data raw_data;',
          explanation:
            'Membuat dataset yang berisi seluruh responden penelitian.',
        },
        {
          code: 'data eligible;',
          explanation:
            'Membuat dataset responden yang memenuhi kriteria penelitian.',
        },
        {
          code: 'if age >= 65;',
          explanation:
            'Sintaks SAS asli untuk mempertahankan observasi yang berusia minimal 65 tahun.',
        },
        {
          code: 'input id age care_hours care_group $;',
          explanation:
            'Menambahkan variabel karakter care_group sebagai hasil pengelompokan waktu caregiving.',
        },
        {
          code: 'if care_hours < 2 then care_group = "Low";',
          explanation:
            'Contoh sintaks SAS asli untuk menetapkan kelompok caregiving rendah pada data waktu yang valid.',
        },
        {
          code: 'proc freq data=eligible;',
          explanation:
            'Menghitung jumlah dan persentase responden pada setiap kategori.',
        },
        {
          code: 'tables care_group;',
          explanation:
            'Menentukan variabel kategori yang akan ditampilkan dalam tabel frekuensi.',
        },
      ],

      interpretation: [
        'Dataset sumber memiliki 7 observasi.',
        'Dataset hasil filtering memiliki 5 observasi.',
        'Dua responden dikeluarkan karena berusia kurang dari 65 tahun.',
        'Rata-rata usia setelah filtering adalah 71,6 tahun.',
        'Rata-rata waktu caregiving setelah filtering adalah 3,8 jam.',
        'Kelompok Low memiliki 1 responden atau 20%.',
        'Kelompok Medium memiliki 1 responden atau 20%.',
        'Kelompok High memiliki 3 responden atau 60%.',
        'Filtering dan pengelompokan pada lab ini dilakukan secara manual.',
      ],

      exercises: [
        {
          title: 'Mengubah Kriteria Usia',

          instruction:
            'Ubah kriteria penelitian menjadi usia minimal 70 tahun dengan menghapus responden yang lebih muda dari dataset eligible.',

          hint:
            'Hapus responden dengan ID 3 dan 4 pada dataset eligible.',

          expectedResult:
            'Dataset eligible memiliki 3 observasi dengan rata-rata usia 75 tahun.',
        },
        {
          title: 'Mengubah Kelompok Caregiving',

          instruction:
            'Reset kode, kemudian ubah waktu caregiving responden ID 6 dari 1 menjadi 5 jam pada kedua dataset. Perbarui kategorinya.',

          hint:
            'Caregiving selama 4 jam atau lebih termasuk kategori High.',

          expectedResult:
            'Kelompok High meningkat menjadi 4 responden atau 80%.',
        },
        {
          title: 'Membandingkan Dataset',

          instruction:
            'Reset kode dan bandingkan rata-rata usia sebelum dan sesudah filtering.',

          expectedResult:
            'Rata-rata usia meningkat dari sekitar 68,29 menjadi 71,6 tahun.',
        },
      ],
    },
    {
      "id": "phd-caregiver-step",
      "title": "Mini Lab PhD — Kodekan kategori caregiving",
      "description": "Bentuk kategori menurut batas Studi 1 pada dataset sintetis. Seluruh angka adalah data simulasi, bukan data individu tesis.",
      "initialCode": "/* SIMULASI PEMBELAJARAN - bukan data individu tesis.\n   Target satu baris per orang pada satu waktu; raw memiliki duplikasi sengaja. Satuan care_hours_week = jam/minggu;\n   activity_mets_h_day = MET.jam/hari; skip_breakfast = 0 tidak, 1 ya. */\ndata care_raw;\n  input id age care_hours_week activity_mets_h_day skip_breakfast;\n  datalines;\n1 62 0 33 0\n2 65 0 35 0\n3 68 0 34 1\n4 71 0 36 0\n5 74 0 37 1\n6 63 2 35 0\n7 66 3 32 1\n8 69 4 36 0\n9 72 5 34 1\n10 75 6 37 0\n11 64 7 35 1\n12 67 10 38 1\n13 70 14 36 0\n14 73 21 40 1\n15 76 28 39 0\n16 67 . 35 0\n17 69 -2 36 1\n18 72 10 . 0\n19 74 0 37 2\n3 68 0 34 1\n;\nrun;\n\ndata care_classified;\n  set care_raw;\n  care_group = .;\n  if care_hours_week = . then care_group = .;\n  else if care_hours_week < 0 then care_group = .;\n  else if care_hours_week = 0 then care_group = 0;\n  else if care_hours_week < 7 then care_group = 1;\n  else care_group = 2;\nrun;\n\nproc print data=care_classified;\n  var id care_hours_week care_group;\nrun;\n\nproc freq data=care_classified;\n  tables care_group / missing;\nrun;\n",
      "codeExplanations": [
        {
          "code": "set care_raw;",
          "explanation": "Membaca 20 baris sumber dan membuat dataset baru."
        },
        {
          "code": "if care_hours_week = . then care_group = .;",
          "explanation": "Periksa missing sebelum membandingkan dengan angka."
        },
        {
          "code": "else if care_hours_week = 0 then care_group = 0;",
          "explanation": "Nol bermakna non-caregiver."
        },
        {
          "code": "else if care_hours_week < 7 then care_group = 1;",
          "explanation": "Hanya durasi positif di bawah 7 setelah kondisi sebelumnya diperiksa."
        }
      ],
      "interpretation": [
        "CARE_CLASSIFIED berisi 20 baris dan variabel tambahan care_group.",
        "Sebelum deduplikasi: group 0 = 7, group 1 = 5, group 2 = 6, missing = 2.",
        "ID 16 (missing) dan 17 (−2) tidak dimasukkan sebagai non-caregiver."
      ],
      "exercises": [
        {
          "title": "Batas kategori",
          "instruction": "Periksa ID 10 (6 jam) dan ID 11 (7 jam).",
          "expectedResult": "ID 10 kelompok 1; ID 11 kelompok 2."
        },
        {
          "title": "Urutan IF",
          "instruction": "Mengapa missing tidak boleh diuji bersama durasi <7 tanpa syarat?",
          "expectedResult": "Nilai missing numerik SAS lebih kecil dari angka biasa; dapat salah dikategorikan jika tidak diperiksa dahulu."
        }
      ]
    },
  ],

  takeaways: [
    'DATA Step digunakan untuk membuat dan menyiapkan dataset.',
    'INPUT dan DATALINES digunakan untuk memasukkan data secara langsung.',
    'SET membaca dataset yang sudah tersedia.',
    'Variabel baru dapat dibuat menggunakan rumus atau kondisi.',
    'IF, THEN, dan ELSE digunakan untuk menerapkan aturan.',
    'Subsetting IF digunakan untuk menyaring observasi.',
    'KEEP dan DROP digunakan untuk memilih variabel.',
    'Simpan data mentah secara terpisah dari data hasil pengolahan.',
    'Selalu periksa dataset dan log sebelum melakukan analisis.',
    "DATA Step mengubah dan membuat variabel berdasarkan aturan; pertahankan nilai kontinu, missing, dan raw untuk audit.",
  ],

  quiz: {
    question:
      'Seorang peneliti ingin menghitung BMI dari berat dan tinggi badan tanpa mengubah dataset asli. Apa tindakan yang paling tepat?',

    options: [
      'Membuat dataset baru menggunakan DATA dan SET, kemudian menghitung BMI.',
      'Menghapus dataset asli setelah menghitung BMI.',
      'Menggunakan PROC PRINT untuk menghitung BMI secara otomatis.',
      'Mengganti seluruh nilai berat badan dengan BMI.',
    ],

    answer:
      'Membuat dataset baru menggunakan DATA dan SET, kemudian menghitung BMI.',

    explanation:
      'DATA Step memungkinkan peneliti membaca dataset sumber menggunakan SET, membuat variabel baru, dan menyimpan hasilnya ke dataset terpisah. Dengan demikian, data asli tetap tersedia dan proses pengolahan dapat diperiksa serta diulang.',
  },

  glossary: [
    {
      term: 'DATA Step',
      definition:
        'Bagian program SAS untuk membuat, membaca, dan mengolah dataset.',
    },
    {
      term: 'PROC Step',
      definition:
        'Bagian program SAS yang menjalankan prosedur tertentu untuk mengelola atau menganalisis data.',
    },
    {
      term: 'INPUT',
      definition:
        'Pernyataan untuk membaca nilai dan mendefinisikan variabel.',
    },
    {
      term: 'DATALINES',
      definition:
        'Pernyataan untuk memasukkan data secara langsung ke dalam program SAS.',
    },
    {
      term: 'SET',
      definition:
        'Pernyataan untuk membaca observasi dari dataset SAS yang sudah tersedia.',
    },
    {
      term: 'Raw Data',
      definition:
        'Data asli sebelum dilakukan pembersihan atau transformasi.',
    },
    {
      term: 'Data Transformation',
      definition:
        'Proses mengubah nilai, format, atau membuat variabel baru berdasarkan data yang tersedia.',
    },
    {
      term: 'Derived Variable',
      definition:
        'Variabel baru yang dibuat berdasarkan satu atau beberapa variabel lain.',
    },
    {
      term: 'Filtering',
      definition:
        'Proses memilih observasi berdasarkan kondisi tertentu.',
    },
    {
      term: 'IF-THEN-ELSE',
      definition:
        'Pernyataan kondisional untuk menjalankan instruksi berdasarkan kondisi tertentu.',
    },
    {
      term: 'KEEP',
      definition:
        'Pernyataan untuk menentukan variabel yang dipertahankan dalam dataset hasil.',
    },
    {
      term: 'DROP',
      definition:
        'Pernyataan untuk menentukan variabel yang tidak disimpan dalam dataset hasil.',
    },
    {
      term: 'Data Validation',
      definition:
        'Proses memeriksa apakah data dan hasil pengolahan sudah benar serta sesuai aturan.',
    },
  ],
}

export default lesson
