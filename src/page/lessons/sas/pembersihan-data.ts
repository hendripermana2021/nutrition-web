
import type { StudyLesson } from '../lessonTypes'

// Pengayaan tesis S2 Ivo Yuliana (2026), Ehime University.
// Lab tambahan menggunakan data sintetis; bukan data individual atau code SAS asli tesis.
// Opsi SAS lanjutan perlu dijalankan pada SAS nyata jika belum didukung simulator.

const lesson: StudyLesson = {
  topic: 'Pembersihan Data',
  title: 'Membersihkan dan Memvalidasi Data Penelitian',
  englishTitle: 'Data Cleaning',

  introduction:
    'Data Cleaning adalah proses menemukan, memeriksa, dan menangani masalah pada data sebelum melakukan analisis. Masalah tersebut dapat berupa kesalahan pengetikan, nilai hilang, duplikasi, perbedaan satuan, atau kategori yang tidak konsisten. Data yang salah dapat menghasilkan kesimpulan penelitian yang salah, meskipun metode statistik yang digunakan sudah benar.',

  objectives: [
    'Memahami tujuan pembersihan data.',
    'Mendeteksi nilai yang tidak masuk akal dan nilai hilang.',
    'Membedakan duplikasi dan pengukuran berulang.',
    'Memeriksa konsistensi kategori dan antarvariabel.',
    'Memperbaiki data berdasarkan bukti dari sumber.',
    'Menjaga data mentah dan mendokumentasikan perubahan.',
    "Membentuk dataset clean yang diaudit dan mendokumentasikan perubahan raw ke analysis.",
  ],

  analogy:
    "Pembersihan data seperti memeriksa daftar belanja: cari item ganda, harga yang belum diisi, dan angka yang tidak masuk akal. Simpan daftar asli serta alasan setiap koreksi.",

  map: [
    'Simpan data mentah',
    'Tentukan aturan validasi',
    'Deteksi masalah',
    'Verifikasi sumber',
    'Perbaiki data',
    'Validasi ulang',
    'Dokumentasikan perubahan',
  ],

  formula: `/* Memeriksa struktur */
proc contents data=raw_data;
run;

/* Memeriksa nilai numerik */
proc means data=raw_data n nmiss min max;
  var age protein energy;
run;

/* Memeriksa kategori */
proc freq data=raw_data;
  tables activity / missing;
run;

/* Menemukan nilai mencurigakan */
data suspicious;
  set raw_data;
  if age < 0 or age > 120;
run;

proc print data=suspicious;
run;`,

  sections: [
    {
      title: 'Mengapa Data Cleaning Penting?',

      paragraphs: [
        'Komputer akan menghitung berdasarkan data yang diberikan. Komputer tidak selalu mengetahui apakah sebuah angka benar atau merupakan kesalahan pengetikan.',
        'Jika asupan protein 60 gram salah dimasukkan menjadi 600 gram, nilai tersebut dapat meningkatkan rata-rata dan memengaruhi hasil regresi. Prinsip ini sering disebut Garbage In, Garbage Out (GIGO).',
      ],

      points: [
        'Mengurangi kesalahan dalam hasil analisis.',
        'Meningkatkan konsistensi data.',
        'Menemukan masalah sebelum pengujian statistik.',
        'Meningkatkan kepercayaan terhadap hasil penelitian.',
        'Memudahkan penelitian untuk diperiksa dan diulang.',
      ],
    },

    {
      title: 'Kamus Data dan Aturan Validasi',

      paragraphs: [
        'Sebelum membersihkan data, peneliti perlu menentukan arti setiap variabel melalui kamus data atau Data Dictionary.',
        'Kamus data membantu membedakan nilai yang valid, nilai yang hilang, dan nilai yang perlu diperiksa. Aturan harus mengikuti definisi penelitian, bukan dibuat hanya berdasarkan hasil yang diinginkan.',
      ],

      points: [
        'id: kode identitas unik responden.',
        'age: usia dalam satuan tahun.',
        'protein: asupan protein dalam gram per hari.',
        'energy: asupan energi dalam kcal per hari.',
        'care_hours: waktu caregiving dalam jam per hari.',
        'activity: kategori aktivitas fisik yang telah ditentukan.',
        'Missing value: kode khusus untuk nilai yang tidak tersedia.',
      ],
    },

    {
      title: 'Jenis Masalah dalam Data',

      paragraphs: [
        'Masalah data dapat muncul saat pengumpulan, pengetikan, pengukuran, maupun proses impor file.',
        'Setiap jenis masalah membutuhkan penanganan yang berbeda. Nilai hilang tidak boleh diperlakukan sama dengan nilai nol, dan nilai ekstrem tidak selalu merupakan kesalahan.',
      ],

      points: [
        'Missing Value: data yang tidak tersedia.',
        'Invalid Value: nilai yang tidak mungkin atau melanggar definisi variabel.',
        'Outlier: nilai yang sangat berbeda dari sebagian besar data.',
        'Duplicate: observasi yang tercatat berulang menurut definisi kunci.',
        'Inconsistent Category: kategori yang tidak konsisten, seperti Active dan active.',
        'Wrong Data Type: angka tersimpan sebagai karakter.',
        'Wrong Unit: satuan yang berbeda, seperti kilogram dan gram.',
        'Logical Error: nilai antarvariabel yang saling bertentangan.',
      ],
    },

    {
      title: 'Mendeteksi Masalah Menggunakan SAS',

      paragraphs: [
        'SAS menyediakan berbagai prosedur untuk membantu peneliti menemukan masalah. Pemeriksaan sebaiknya dilakukan secara sistematis, bukan hanya membaca beberapa baris secara acak.',
      ],

      points: [
        'PROC CONTENTS: memeriksa struktur dan tipe variabel.',
        'PROC PRINT: melihat nilai setiap observasi.',
        'PROC MEANS: memeriksa N, NMISS, minimum, maksimum, dan rata-rata.',
        'PROC FREQ: memeriksa kategori dan frekuensi.',
        'PROC SORT: mengurutkan data agar lebih mudah diperiksa.',
        'DATA Step dan IF: menandai observasi yang melanggar aturan.',
        'PROC SGPLOT: melihat pola dan nilai ekstrem melalui grafik.',
      ],
    },

    {
      title: 'Menangani Data Bermasalah',

      paragraphs: [
        'Menemukan masalah tidak berarti data harus langsung dihapus. Peneliti perlu memeriksa formulir, catatan pengukuran, atau sumber asli sebelum menentukan tindakan.',
        'Jika nilai asli tidak dapat dipastikan, gunakan aturan penanganan missing value yang telah ditentukan dalam protokol penelitian.',
      ],

      points: [
        'Correction: memperbaiki kesalahan berdasarkan bukti.',
        'Standardization: menyeragamkan kategori atau satuan.',
        'Flagging: memberikan penanda pada nilai mencurigakan.',
        'Missing Conversion: mengubah kode khusus menjadi missing value sesuai kamus data.',
        'Imputation: memperkirakan nilai hilang menggunakan metode yang sesuai.',
        'Exclusion: mengeluarkan observasi berdasarkan kriteria yang dapat dipertanggungjawabkan.',
        'Jangan mengubah nilai hanya agar hasil penelitian menjadi signifikan.',
      ],
    },

    {
      title: 'Menjaga Data Mentah dan Audit Trail',

      paragraphs: [
        'Data mentah atau Raw Data adalah catatan asli penelitian. Dataset tersebut sebaiknya tidak ditimpa ketika melakukan pembersihan.',
        'Buat dataset baru menggunakan kode yang dapat dijalankan ulang. Catat nilai sebelum dan sesudah perubahan, alasan perubahan, serta sumber bukti yang digunakan.',
      ],

      points: [
        'Raw Data: dataset asli yang belum diubah.',
        'Flagged Data: dataset dengan penanda masalah.',
        'Clean Data: dataset hasil pembersihan.',
        'Analysis Data: dataset yang disiapkan untuk analisis.',
        'Audit Trail: catatan riwayat perubahan.',
        'Reproducibility: kemampuan mengulang proses dengan aturan yang sama.',
        'Clean Data tidak berarti seluruh missing value harus dihilangkan.',
      ],
    },
    {
      title: "Studi kasus tesis S2 dan pengembangan S3",
      paragraphs: [
        "Tesis S2 melaporkan pemeriksaan FFQ oleh dietisien dan penggunaan data lengkap terkait caregiving/gaya hidup untuk Studi 2. Dokumen tidak menyediakan program cleaning asli atau alasan selisih antara 1.168 peserta dalam Metode dan 1.120 yang tercantum pada kategori orang tua di Tabel 3. Periksa alur peserta dan log sebelum menyimpulkan penyebab selisih tersebut.",
        "CARE_RAW simulasi sengaja berisi satu duplikat identik ID 3, satu durasi negatif (ID 17), satu kode outcome tidak valid (ID 19), dan dua missing awal (ID 16 jam, ID 18 aktivitas). Setelah duplikat terkonfirmasi dihapus dari salinan, invalid dikodekan missing dan diberi flag, sehingga CARE_CLEAN berisi 19 individu, bukan 20.",
        "Pengembangan S3: definisikan rule validasi dalam data dictionary, catat flag dan alasan, jangan menghapus pencilan hanya karena ekstrem, serta jangan mengubah nilai asli tanpa bukti. CARE_CLEAN tetap menyimpan peserta yang memiliki missing; pemilihan sampel analisis ditentukan per outcome dan model, bukan menghapus semua baris secara menyeluruh.",
        "Rujukan: Ivo Yuliana (2026), Associations of Caregiving Time with Dietary Habits and Lifestyles Among Japanese Adults, tesis S2 Ehime University, Metode Studi 1–2 dan Tabel 1–4; WHO Basic Epidemiology (2006), bab 3–4; FAO Dietary Assessment (2018), bab 3.6–3.9 (mutu dan pengukuran data).",
      ],
    },
  ],

  example:
    'Dalam penelitian tentang caregiving dan asupan gizi perempuan lansia, ditemukan responden dengan usia 240 tahun, protein 650 gram, serta waktu caregiving 30 jam per hari. Peneliti menandai ketiga nilai tersebut dan memeriksa formulir sumber. Jika ditemukan bukti bahwa usia sebenarnya 74 tahun dan protein sebenarnya 65 gram, nilai dapat diperbaiki. Jika waktu caregiving tidak dapat dipastikan, nilai tersebut ditangani sesuai protokol missing data.',

  sasLabs: [
    {
      id: 'data-cleaning-detection',

      title: 'Lab 1 — Mendeteksi Masalah Data',

      description:
        'Gunakan beberapa prosedur SAS untuk menemukan missing value, nilai ekstrem, kategori tidak konsisten, dan nilai yang tidak masuk akal.',

      initialCode: `/* Raw research data */
data raw_data;
  length activity $ 12;

  input id age protein care_hours activity $;

  datalines;
1 65 60 2 Active
2 68 55 4 Inactive
3 240 70 1 Active
4 72 650 5 active
5 75 .A 3 Inactive
6 78 65 30 Active
7 80 75 6 Inactive
8 70 50 2 Actve
;
run;

/* Inspect structure */
proc contents data=raw_data varnum;
run;

/* Inspect observations */
proc print data=raw_data;
run;

/* Detect numeric problems */
proc means data=raw_data n nmiss mean min max;
  var age protein care_hours;
run;

/* Detect inconsistent categories */
proc freq data=raw_data;
  tables activity / missing;
run;

/* Flag suspicious observations */
data suspicious;
  set raw_data;

  if age < 0 or age > 120
     or protein > 300
     or care_hours < 0
     or care_hours > 24;
run;

proc print data=suspicious;
run;

/* Find missing protein values */
data missing_data;
  set raw_data;
  if missing(protein);
run;

proc print data=missing_data;
run;

/* Visual inspection */
proc sgplot data=raw_data;
  scatter x=id y=protein;
run;`,

      codeExplanations: [
        {
          code: 'proc means data=raw_data n nmiss mean min max;',
          explanation:
            'Memeriksa jumlah nilai tersedia, nilai hilang, rata-rata, minimum, dan maksimum.',
        },
        {
          code: 'tables activity / missing;',
          explanation:
            'Memeriksa seluruh kategori aktivitas termasuk nilai hilang.',
        },
        {
          code: 'if age < 0 or age > 120;',
          explanation:
            'Contoh aturan untuk menandai usia yang perlu diperiksa.',
        },
        {
          code: 'protein > 300',
          explanation:
            'Contoh batas pemeriksaan protein, bukan batas biologis universal.',
        },
        {
          code: 'care_hours > 24',
          explanation:
            'Menandai waktu caregiving harian yang melebihi jumlah jam dalam satu hari.',
        },
        {
          code: 'missing(protein)',
          explanation:
            'Memeriksa apakah nilai protein tidak tersedia.',
        },
      ],

      interpretation: [
        'Dataset memiliki 8 observasi dan 5 variabel.',
        'ID 3 memiliki usia 240 tahun.',
        'ID 4 memiliki protein 650 gram.',
        'ID 5 memiliki missing value .A.',
        'ID 6 memiliki waktu caregiving 30 jam per hari.',
        'Activity memiliki empat kategori: Active, Inactive, active, dan Actve.',
        'Dataset suspicious memiliki 3 observasi.',
        'Dataset missing_data memiliki 1 observasi.',
        'Rata-rata protein sekitar 146,43 gram karena terdapat nilai ekstrem.',
        'Dataset raw_data tetap tidak berubah.',
      ],

      exercises: [
        {
          title: 'Menemukan Kesalahan Usia',

          instruction:
            'Periksa hasil PROC MEANS untuk variabel age.',

          expectedResult:
            'Nilai maksimum usia adalah 240 tahun.',
        },
        {
          title: 'Memeriksa Kategori',

          instruction:
            'Periksa hasil PROC FREQ untuk activity.',

          expectedResult:
            'Terdapat empat kategori karena perbedaan penulisan.',
        },
        {
          title: 'Menambahkan Aturan Validasi',

          instruction:
            'Tambahkan kondisi protein < 0 pada pemeriksaan suspicious, tetapi pastikan missing value tidak dianggap sebagai angka negatif.',

          hint:
            'Gunakan (not missing(protein) and protein < 0).',

          expectedResult:
            'Nilai protein negatif dapat ditandai tanpa memasukkan missing value.',
        },
        {
          title: 'Memeriksa Missing Value',

          instruction:
            'Ubah protein responden nomor 2 menjadi .B.',

          expectedResult:
            'NMISS protein menjadi 2.',
        },
      ],
    },

    {
      id: 'data-cleaning-correction',

      title: 'Lab 2 — Memperbaiki dan Mendokumentasikan Data',

      description:
        'Buat dataset bersih berdasarkan hasil verifikasi sumber tanpa mengubah dataset mentah.',

      initialCode: `/* Original dataset */
data raw_data;
  length activity $ 12;

  input id age protein care_hours activity $;

  datalines;
1 65 60 2 Active
2 68 55 4 Inactive
3 240 70 1 Active
4 72 650 5 active
5 75 .A 3 Inactive
6 78 65 30 Active
7 80 75 6 Inactive
8 70 50 2 Actve
;
run;

/*
Verified source records:

ID 3: age should be 74
ID 4: protein should be 65
ID 4: activity should be Active
ID 8: activity should be Active
ID 6: caregiving hours cannot be verified
*/

/* Create cleaned dataset */
data clean_data;
  set raw_data;

  /* Preserve original values */
  original_age = age;
  original_protein = protein;
  original_care = care_hours;
  original_activity = activity;

  /* Apply verified corrections */
  if id = 3 then age = 74;
  if id = 4 then protein = 65;

  if activity = 'active' then activity = 'Active';
  if id = 8 then activity = 'Active';

  /* Unverified value becomes missing */
  if id = 6 then care_hours = .;

  /* Record whether a value changed */
  changed = 0;

  if age ^= original_age
     or protein ^= original_protein
     or care_hours ^= original_care
     or activity ^= original_activity
  then changed = 1;
run;

/* Compare raw and cleaned statistics */
proc means data=raw_data n nmiss mean min max;
  var age protein care_hours;
run;

proc means data=clean_data n nmiss mean min max;
  var age protein care_hours;
run;

/* Inspect corrected categories */
proc freq data=clean_data;
  tables activity changed;
run;

/* Create a simple audit dataset */
data audit_data;
  set clean_data;

  if changed = 1;

  keep id original_age age
       original_protein protein
       original_care care_hours
       original_activity activity;
run;

proc print data=audit_data;
run;

/* Inspect final dataset */
proc print data=clean_data;
  var id age protein care_hours activity changed;
run;`,

      codeExplanations: [
        {
          code: 'set raw_data;',
          explanation:
            'Membaca dataset mentah untuk membuat dataset baru.',
        },
        {
          code: 'original_age = age;',
          explanation:
            'Menyimpan nilai usia asli sebelum dilakukan perubahan.',
        },
        {
          code: 'if id = 3 then age = 74;',
          explanation:
            'Memperbaiki usia berdasarkan catatan sumber yang telah diverifikasi.',
        },
        {
          code: 'if activity = "active" then activity = "Active";',
          explanation:
            'Menyeragamkan penulisan kategori berdasarkan kamus data.',
        },
        {
          code: 'if id = 6 then care_hours = .;',
          explanation:
            'Mengubah nilai yang tidak dapat diverifikasi menjadi missing sesuai aturan latihan.',
        },
        {
          code: '^=',
          explanation:
            'Operator perbandingan yang berarti tidak sama dengan.',
        },
        {
          code: 'changed = 1;',
          explanation:
            'Menandai observasi yang mengalami perubahan.',
        },
        {
          code: 'keep id original_age age;',
          explanation:
            'Contoh pemilihan variabel untuk menyusun catatan perubahan.',
        },
      ],

      interpretation: [
        'Dataset raw_data tetap memiliki 8 observasi.',
        'Dataset clean_data juga memiliki 8 observasi.',
        'Usia ID 3 diperbaiki dari 240 menjadi 74.',
        'Protein ID 4 diperbaiki dari 650 menjadi 65 gram.',
        'Caregiving ID 6 menjadi missing karena nilai asli tidak dapat diverifikasi.',
        'Kategori aktivitas menjadi konsisten.',
        'Empat observasi mengalami perubahan, yaitu ID 3, 4, 6, dan 8.',
        'Rata-rata protein sebelum pembersihan sekitar 146,43 gram.',
        'Rata-rata protein setelah pembersihan sekitar 62,86 gram.',
        'Dataset audit_data memiliki 4 observasi.',
        'Missing value protein ID 5 tetap dipertahankan.',
      ],

      exercises: [
        {
          title: 'Membandingkan Rata-rata',

          instruction:
            'Bandingkan hasil PROC MEANS sebelum dan sesudah pembersihan.',

          expectedResult:
            'Rata-rata protein turun dari sekitar 146,43 menjadi 62,86 gram.',
        },
        {
          title: 'Memeriksa Audit Trail',

          instruction:
            'Periksa dataset audit_data pada tab Data.',

          expectedResult:
            'Nilai asli dan nilai hasil koreksi dapat dibandingkan.',
        },
        {
          title: 'Mengubah Hasil Verifikasi',

          instruction:
            'Anggap sumber menunjukkan protein ID 4 sebenarnya 75 gram. Ubah aturan koreksi menjadi 75.',

          expectedResult:
            'Rata-rata protein bersih menjadi sekitar 64,29 gram.',
        },
        {
          title: 'Memeriksa Data Mentah',

          instruction:
            'Tambahkan PROC PRINT untuk raw_data pada akhir program.',

          expectedResult:
            'Nilai protein ID 4 pada raw_data tetap 650 gram.',
        },
      ],
    },

    {
      id: 'data-cleaning-consistency',

      title: 'Lab 3 — Duplikasi dan Konsistensi Antarvariabel',

      description:
        'Pelajari cara menemukan pengukuran berulang, kunci duplikat, dan nilai antarvariabel yang tidak konsisten.',

      initialCode: `/* Repeated participant measurements */
data visits;
  input id visit start_day followup_day
        care_hours sleep_hours protein;

  datalines;
1 1 1 30 4 8 60
1 2 1 60 5 7 65
2 1 5 35 3 8 55
2 1 5 35 3 8 55
3 1 10 5 4 7 70
4 1 1 30 18 9 65
5 1 1 30 2 8 75
;
run;

/* Inspect participant IDs */
proc sort data=visits;
  by id;
run;

proc print data=visits;
run;

/* Count repeated participant IDs */
proc freq data=visits;
  tables id;
run;

/* Check duplicate composite keys */
proc freq data=visits;
  tables id*visit;
run;

/* Check logical consistency */
data flagged;
  set visits;

  date_error = 0;
  time_error = 0;

  if followup_day < start_day
  then date_error = 1;

  total_hours = care_hours + sleep_hours;

  if total_hours > 24
  then time_error = 1;

  problem = 0;

  if date_error = 1 or time_error = 1
  then problem = 1;
run;

/* Inspect all validation flags */
proc print data=flagged;
  var id visit date_error time_error problem;
run;

/* Extract problematic observations */
data suspicious;
  set flagged;
  if problem = 1;
run;

proc print data=suspicious;
run;

/* Summarize validation results */
proc freq data=flagged;
  tables problem;
run;`,

      codeExplanations: [
        {
          code: 'tables id;',
          explanation:
            'Menghitung jumlah observasi untuk setiap responden.',
        },
        {
          code: 'tables id*visit;',
          explanation:
            'Memeriksa frekuensi kombinasi ID dan nomor kunjungan.',
        },
        {
          code: 'if followup_day < start_day',
          explanation:
            'Menemukan tindak lanjut yang terjadi sebelum tanggal awal penelitian.',
        },
        {
          code: 'total_hours = care_hours + sleep_hours;',
          explanation:
            'Menghitung total waktu dua aktivitas yang diasumsikan tidak tumpang tindih.',
        },
        {
          code: 'if total_hours > 24',
          explanation:
            'Memeriksa apakah jumlah waktu melebihi 24 jam per hari.',
        },
        {
          code: 'problem = 1;',
          explanation:
            'Memberikan penanda bahwa observasi membutuhkan pemeriksaan.',
        },
      ],

      interpretation: [
        'Dataset memiliki 7 observasi dari 5 responden.',
        'ID 1 memiliki dua kunjungan yang berbeda dan valid.',
        'ID 2 memiliki kombinasi ID dan visit yang tercatat dua kali.',
        'ID 3 memiliki followup_day yang lebih kecil daripada start_day.',
        'ID 4 memiliki total caregiving dan tidur sebesar 27 jam.',
        'Dataset suspicious memiliki 2 observasi berdasarkan aturan tanggal dan waktu.',
        'Duplikasi diperiksa secara terpisah melalui PROC FREQ.',
        'Tidak ada observasi yang otomatis dihapus.',
        'Pemeriksaan total waktu mengasumsikan caregiving dan tidur tidak tumpang tindih.',
      ],

      exercises: [
        {
          title: 'Membedakan Duplikasi dan Kunjungan',

          instruction:
            'Bandingkan frekuensi ID 1 dan ID 2 menggunakan tabel id*visit.',

          expectedResult:
            'ID 1 memiliki dua kunjungan berbeda, sedangkan ID 2 memiliki kunci kunjungan berulang.',
        },
        {
          title: 'Memperbaiki Urutan Waktu',

          instruction:
            'Setelah verifikasi sumber, ubah followup_day ID 3 dari 5 menjadi 40.',

          expectedResult:
            'Date_error ID 3 berubah menjadi 0.',
        },
        {
          title: 'Memperbaiki Total Waktu',

          instruction:
            'Anggap caregiving ID 4 sebenarnya 12 jam. Ubah nilai tersebut.',

          expectedResult:
            'Total_hours menjadi 21 dan time_error menjadi 0.',
        },
        {
          title: 'Memeriksa Duplikasi Baru',

          instruction:
            'Tambahkan salinan observasi ID 5 pada DATALINES.',

          expectedResult:
            'Frekuensi kombinasi ID 5 dan visit 1 menjadi 2.',
        },
      ],
    },
    {
      "id": "phd-caregiver-clean",
      "title": "Mini Lab PhD — Cleaning dan audit trail",
      "description": "Terapkan aturan simulasi dan bandingkan data raw dengan clean. Seluruh angka adalah data simulasi, bukan data individu tesis.",
      "initialCode": "/* SIMULASI PEMBELAJARAN - bukan data individu tesis.\n   Target satu baris per orang pada satu waktu; raw memiliki duplikasi sengaja. Satuan care_hours_week = jam/minggu;\n   activity_mets_h_day = MET.jam/hari; skip_breakfast = 0 tidak, 1 ya. */\ndata care_raw;\n  input id age care_hours_week activity_mets_h_day skip_breakfast;\n  datalines;\n1 62 0 33 0\n2 65 0 35 0\n3 68 0 34 1\n4 71 0 36 0\n5 74 0 37 1\n6 63 2 35 0\n7 66 3 32 1\n8 69 4 36 0\n9 72 5 34 1\n10 75 6 37 0\n11 64 7 35 1\n12 67 10 38 1\n13 70 14 36 0\n14 73 21 40 1\n15 76 28 39 0\n16 67 . 35 0\n17 69 -2 36 1\n18 72 10 . 0\n19 74 0 37 2\n3 68 0 34 1\n;\nrun;\n\n/* Hanya pada simulasi ini duplikat ID 3 sudah terkonfirmasi identik. */\nproc sort data=care_raw out=care_unique nodupkey;\n  by id;\nrun;\n\n/* Simpan raw. Koreksi hanya kode yang diketahui tidak valid pada latihan. */\ndata care_clean;\n  set care_unique;\n  flag_bad_care = 0;\n  flag_bad_skip = 0;\n  if care_hours_week ne . and care_hours_week < 0 then flag_bad_care = 1;\n  if flag_bad_care = 1 then care_hours_week = .;\n  if skip_breakfast ne . and skip_breakfast ne 0 and skip_breakfast ne 1 then flag_bad_skip = 1;\n  if flag_bad_skip = 1 then skip_breakfast = .;\n  care_group = .;\n  if care_hours_week = . then care_group = .;\n  else if care_hours_week < 0 then care_group = .;\n  else if care_hours_week = 0 then care_group = 0;\n  else if care_hours_week < 7 then care_group = 1;\n  else care_group = 2;\nrun;\n\nproc print data=care_clean;\n  var id care_hours_week skip_breakfast flag_bad_care flag_bad_skip care_group;\nrun;\n\nproc freq data=care_clean;\n  tables flag_bad_care flag_bad_skip care_group / missing;\nrun;\n",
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
        }
      ],
      "interpretation": [
        "CARE_RAW tetap 20; CARE_UNIQUE dan CARE_CLEAN masing-masing 19 baris.",
        "ID 17 flag_bad_care=1; durasi menjadi missing. ID 19 flag_bad_skip=1; outcome menjadi missing.",
        "Group 0=6, group 1=5, group 2=6, missing=2.",
        "Tidak ada imputasi mean atau penghapusan semua observasi missing."
      ],
      "exercises": [
        {
          "title": "Audit perubahan",
          "instruction": "Temukan dua baris dengan flag=1.",
          "expectedResult": "ID 17 untuk durasi; ID 19 untuk outcome."
        },
        {
          "title": "Jaga data mentah",
          "instruction": "Bandingkan CARE_RAW dengan CARE_CLEAN dan perhatikan 20 vs 19.",
          "expectedResult": "Raw tetap menyimpan semua nilai asli. Clean menghapus satu duplikat identik dan mengubah dua kode invalid menjadi missing."
        }
      ]
    },
  ],

  takeaways: [
    'Data Cleaning membantu mencegah kesalahan dalam analisis.',
    'Aturan validasi harus mengikuti definisi penelitian.',
    'Outlier tidak selalu merupakan kesalahan.',
    'Missing value berbeda dengan angka nol.',
    'ID berulang belum tentu merupakan duplikasi.',
    'Periksa sumber sebelum memperbaiki nilai.',
    'Pertahankan dataset mentah dan buat dataset baru.',
    'Dokumentasikan perubahan agar dapat diperiksa dan diulang.',
    "Cleaning dapat diaudit: data raw tidak ditimpa, duplikat dikonfirmasi, kode invalid diberi flag dan penyebut dilaporkan.",
  ],

  quiz: {
    question:
      'Seorang peneliti menemukan asupan protein sebesar 650 gram per hari. Apa tindakan pertama yang paling tepat?',

    options: [
      'Memeriksa nilai tersebut terhadap sumber data',
      'Langsung menghapus responden',
      'Mengganti nilai dengan rata-rata',
      'Mengabaikan nilai tersebut',
    ],

    answer:
      'Memeriksa nilai tersebut terhadap sumber data',

    explanation:
      'Nilai ekstrem dapat merupakan kesalahan pengetikan atau pengukuran yang benar. Peneliti harus memeriksa sumber sebelum menentukan tindakan.',
  },

  glossary: [
    {
      term: 'Data Cleaning',
      definition:
        'Proses menemukan dan menangani masalah kualitas data.',
    },
    {
      term: 'Raw Data',
      definition:
        'Data asli yang belum mengalami perubahan.',
    },
    {
      term: 'Clean Data',
      definition:
        'Data yang telah diperiksa dan ditangani sesuai aturan validasi.',
    },
    {
      term: 'Data Dictionary',
      definition:
        'Dokumen yang menjelaskan nama, tipe, satuan, dan aturan setiap variabel.',
    },
    {
      term: 'Outlier',
      definition:
        'Nilai yang sangat berbeda dari sebagian besar observasi.',
    },
    {
      term: 'Invalid Value',
      definition:
        'Nilai yang melanggar definisi atau aturan validasi variabel.',
    },
    {
      term: 'Duplicate',
      definition:
        'Observasi yang tercatat berulang berdasarkan definisi kunci tertentu.',
    },
    {
      term: 'Flagging',
      definition:
        'Memberikan penanda pada observasi yang membutuhkan pemeriksaan.',
    },
    {
      term: 'Standardization',
      definition:
        'Menyeragamkan format, kategori, atau satuan data.',
    },
    {
      term: 'Audit Trail',
      definition:
        'Catatan yang menjelaskan riwayat perubahan data.',
    },
    {
      term: 'Reproducibility',
      definition:
        'Kemampuan mengulang proses penelitian menggunakan data dan aturan yang sama.',
    },
    {
      term: 'Garbage In, Garbage Out',
      definition:
        'Prinsip bahwa masukan yang salah dapat menghasilkan keluaran yang salah.',
    },
  ],
}

export default lesson
