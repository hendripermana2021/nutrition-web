
import type { StudyLesson } from '../lessonTypes'

// Pengayaan tesis S2 Ivo Yuliana (2026), Ehime University.
// Lab tambahan menggunakan data sintetis; bukan data individual atau code SAS asli tesis.
// Opsi SAS lanjutan perlu dijalankan pada SAS nyata jika belum didukung simulator.

const lesson: StudyLesson = {
  topic: 'Mengimpor Data (PROC IMPORT)',
  title: 'Mengimpor Data dari CSV dan Excel',
  englishTitle: 'PROC IMPORT',

  introduction:
    'PROC IMPORT adalah prosedur SAS untuk membaca file eksternal, seperti CSV, Excel, dan file teks, kemudian mengubahnya menjadi dataset SAS. Dalam penelitian, data biasanya dikumpulkan melalui kuesioner, spreadsheet, atau aplikasi survei. Sebelum dianalisis, data tersebut perlu dimasukkan ke dalam lingkungan SAS dan diperiksa kualitasnya.',

  objectives: [
    'Memahami fungsi PROC IMPORT.',
    'Mengenali format CSV, Excel, dan file teks.',
    'Memahami DATAFILE, OUT, DBMS, dan REPLACE.',
    'Memahami cara SAS menentukan nama dan tipe variabel.',
    'Menemukan kesalahan yang terjadi saat impor.',
    'Memvalidasi dataset sebelum analisis statistik.',
    "Mengimpor data caregiving dari CSV dan membedakan inferensi tipe dari validasi data.",
  ],

  analogy:
    "Mengimpor CSV seperti memindahkan daftar barang ke lembar kerja baru. Setelah pindah, periksa apakah judul, angka, dan kolomnya masih benar.",

  map: [
    'Siapkan file sumber',
    'Tentukan format file',
    'Tentukan dataset tujuan',
    'Jalankan PROC IMPORT',
    'Periksa Log',
    'Periksa struktur dan isi data',
    'Lanjutkan analisis',
  ],

  formula: `/* Import CSV */
proc import datafile="data/elderly.csv"
  out=work.elderly
  dbms=csv
  replace;

  getnames=yes;
  guessingrows=max;
run;

/* Import Excel */
proc import datafile="data/elderly.xlsx"
  out=work.elderly
  dbms=xlsx
  replace;

  sheet="Nutrition";
  getnames=yes;
run;`,

  sections: [
    {
      title: 'Mengenal Format File Penelitian',

      paragraphs: [
        'Data penelitian sering disimpan dalam file eksternal sebelum dianalisis. PROC IMPORT membantu membaca file tersebut tanpa harus memasukkan setiap observasi secara manual.',
        'Setiap format file memiliki cara penyimpanan yang berbeda. Oleh karena itu, SAS perlu mengetahui format sumber agar dapat membaca data dengan benar.',
      ],

      points: [
        'CSV (.csv): file teks yang biasanya menggunakan koma sebagai pemisah kolom.',
        'Excel (.xlsx): spreadsheet yang dapat memiliki beberapa sheet.',
        'TSV (.tsv): file teks yang menggunakan tab sebagai pemisah.',
        'TXT (.txt): file teks yang dapat menggunakan pemisah tertentu.',
        'SAS Dataset (.sas7bdat): format dataset asli SAS yang umumnya diakses melalui library, bukan PROC IMPORT.',
      ],
    },

    {
      title: 'Memahami Struktur File CSV',

      paragraphs: [
        'CSV merupakan singkatan dari Comma-Separated Values. Data disimpan dalam bentuk teks, dengan setiap baris mewakili observasi dan setiap nilai dipisahkan menggunakan koma.',
        'Baris pertama biasanya berisi nama variabel atau header. CSV tidak menyimpan tipe variabel dan metadata selengkap dataset SAS, sehingga tipe data perlu ditentukan ketika file dibaca.',
      ],

      points: [
        'Header: baris yang berisi nama variabel.',
        'Row: satu baris data atau observasi.',
        'Delimiter: karakter pemisah antar nilai.',
        'Field: satu nilai dalam sebuah baris.',
        'Empty field: bagian kosong yang dapat menunjukkan data hilang.',
        'Quoted field: nilai yang dibungkus tanda kutip, misalnya teks yang mengandung koma.',
      ],
    },

    {
      title: 'Opsi Dasar PROC IMPORT',

      paragraphs: [
        'PROC IMPORT membutuhkan informasi mengenai lokasi file sumber, format file, dan nama dataset yang akan dihasilkan.',
        'Path file harus dapat diakses oleh lingkungan SAS yang menjalankan program. Pada SAS Studio berbasis server, file dari komputer pribadi mungkin perlu diunggah terlebih dahulu.',
      ],

      points: [
        'DATAFILE: menentukan lokasi file sumber.',
        'OUT: menentukan nama dataset hasil impor.',
        'DBMS=CSV: membaca file CSV.',
        'DBMS=XLSX: membaca file Excel.',
        'DBMS=DLM: membaca file teks dengan delimiter tertentu.',
        'REPLACE: mengizinkan dataset tujuan yang sudah ada untuk diganti.',
        'GETNAMES=YES: menggunakan baris header sebagai nama variabel.',
        'GETNAMES=NO: tidak menggunakan baris pertama sebagai nama variabel.',
        'SHEET: menentukan sheet Excel yang akan dibaca.',
        'DELIMITER: menentukan karakter pemisah pada file teks.',
      ],
    },

    {
      title: 'Bagaimana SAS Menentukan Tipe Data?',

      paragraphs: [
        'Ketika mengimpor CSV, SAS dapat memeriksa sejumlah baris untuk memperkirakan apakah sebuah kolom berisi angka atau karakter. Proses ini disebut type inference.',
        'Kesalahan dapat terjadi apabila sebuah kolom memiliki nilai campuran. Misalnya, kolom protein berisi 60, 70, 80, dan NA. SAS mungkin membacanya sebagai Character atau menghasilkan nilai hilang ketika data tidak sesuai dengan tipe yang dipilih.',
      ],

      points: [
        'GUESSINGROWS: menentukan jumlah baris yang diperiksa untuk menebak atribut variabel pada impor file teks tertentu.',
        'GUESSINGROWS=MAX: meminta pemeriksaan hingga batas maksimum yang didukung.',
        'Angka yang terlihat numerik belum tentu tersimpan sebagai Numeric.',
        'Kode responden seperti 001 sebaiknya dipertahankan sebagai Character jika nol di depan memiliki arti.',
        'Tanggal yang disimpan sebagai teks mungkin membutuhkan konversi.',
        'Memeriksa lebih banyak baris tidak menjamin seluruh tipe variabel sesuai dengan kebutuhan penelitian.',
      ],
    },

    {
      title: 'Kesalahan Umum Saat Mengimpor Data',

      paragraphs: [
        'Program impor dapat berhasil dijalankan tetapi menghasilkan dataset yang tidak sesuai harapan. Kesalahan tersebut perlu ditemukan sebelum analisis dilakukan.',
        'Peneliti sebaiknya membandingkan dataset hasil impor dengan file sumber dan kamus data penelitian.',
      ],

      points: [
        'File not found: lokasi file salah atau tidak dapat diakses.',
        'Wrong delimiter: beberapa kolom terbaca sebagai satu kolom.',
        'Incorrect header: nama variabel tidak sesuai.',
        'Wrong data type: angka terbaca sebagai karakter.',
        'Missing value: nilai kosong atau gagal dikonversi.',
        'Truncated value: teks terpotong karena panjang variabel tidak cukup.',
        'Wrong sheet: sheet Excel yang dibaca tidak sesuai.',
        'Encoding problem: karakter khusus tidak terbaca dengan benar.',
      ],
    },

    {
      title: 'Validasi Dataset Setelah Impor',

      paragraphs: [
        'Impor merupakan awal dari pengolahan data, bukan akhir. Setelah file berhasil dibaca, peneliti harus memastikan struktur dan isi dataset sesuai dengan sumber.',
        'Gunakan beberapa prosedur SAS secara bersama-sama untuk menemukan masalah yang mungkin tidak terlihat hanya dengan membaca Log.',
      ],

      points: [
        'PROC CONTENTS: memeriksa jumlah observasi, variabel, dan tipe data.',
        'PROC PRINT: memeriksa nilai aktual.',
        'PROC MEANS: memeriksa rata-rata, minimum, maksimum, dan missing value.',
        'PROC FREQ: memeriksa kategori dan frekuensi.',
        'NMISS: menghitung jumlah nilai numerik yang hilang.',
        'Bandingkan jumlah observasi dengan jumlah baris data sumber, tanpa menghitung header.',
        'Simpan file sumber agar proses impor dapat diulang dan diperiksa.',
      ],
    },
    {
      title: "Studi kasus tesis S2 dan pengembangan S3",
      paragraphs: [
        "Tesis menggunakan kuesioner caregiving, FFQ dan kuesioner gaya hidup. Dokumen tidak menyatakan format file atau kode impor asli. Untuk latihan, file caregiver_simulasi.csv di folder sas-practice memiliki 20 baris data (di luar header), lima kolom numerik, dan sel kosong untuk nilai tidak tersedia.",
        "Pada SAS 9.4 yang memiliki akses file, jalankan import_csv.sas setelah mengganti datafile dengan path server SAS tempat CSV diunggah. GETNAMES=YES memakai header sebagai nama variabel; GUESSINGROWS=MAX meminta pemindaian baris untuk inferensi tipe. Tetap periksa hasil PROC CONTENTS dan coding. PROC IMPORT tidak memahami aturan klinis atau definisi penelitian secara otomatis. Jangan menimpa dataset asli dengan REPLACE tanpa tujuan yang jelas.",
        "Mini lab di website membuat salinan isi CSV melalui DATALINES agar dapat digunakan tanpa akses berkas lokal. Ini simulasi hasil impor, bukan implementasi pembacaan CSV. Setelah impor nyata, cocokkan header, jumlah baris, nilai kosong, ID, tipe dan satuan; untuk data dengan ID berawalan nol gunakan skema karakter yang tepat, bukan mengandalkan tebakan tipe.",
        "Rujukan: Ivo Yuliana (2026), Associations of Caregiving Time with Dietary Habits and Lifestyles Among Japanese Adults, tesis S2 Ehime University, Metode Studi 1–2 dan Tabel 1–4; WHO Basic Epidemiology (2006), bab 3–4; FAO Dietary Assessment (2018), bab 3.6–3.9 (mutu dan pengukuran data). Dokumentasi SAS: Base SAS 9.4 Procedures Guide, IMPORT Procedure (https://documentation.sas.com/api/docsets/proc/9.4/content/proc.pdf?locale=en#page=1378).",
      ],
    },
  ],

  example:
    'Seorang peneliti mengumpulkan data asupan protein dan aktivitas fisik dari perempuan lansia menggunakan Excel. Setelah mengimpor file tersebut, PROC CONTENTS menunjukkan bahwa protein tersimpan sebagai Character karena terdapat nilai NA. Peneliti perlu memeriksa arti NA dan mengonversinya menjadi missing value yang sesuai sebelum menghitung rata-rata protein.',

  sasLabs: [
    {
      id: 'proc-import-data-types',

      title: 'Lab 1 — Memeriksa Tipe Data Hasil Impor',

      description:
        'Simulasikan hasil impor CSV dan pelajari bagaimana tipe data yang tidak sesuai dapat menghambat analisis statistik.',

      initialCode: `/* Simulated imported dataset */
data imported;
  input id $ age protein $ activity $;
  datalines;
001 65 60 Active
002 68 55 Inactive
003 70 NA Active
004 72 50 Inactive
005 75 65 Active
006 78 70 Inactive
;
run;

/* Inspect imported structure */
proc contents data=imported varnum;
run;

/* Inspect imported values */
proc print data=imported;
run;

/* Inspect protein values */
proc freq data=imported;
  tables protein;
run;

/* Recreate corrected dataset */
data corrected;
  input id $ age protein activity $;
  datalines;
001 65 60 Active
002 68 55 Inactive
003 70 . Active
004 72 50 Inactive
005 75 65 Active
006 78 70 Inactive
;
run;

/* Inspect corrected structure */
proc contents data=corrected varnum;
run;

/* Calculate statistics */
proc means data=corrected n nmiss mean;
  var protein;
run;`,

      codeExplanations: [
        {
          code: 'input id $ age protein $ activity $;',
          explanation:
            'Menyimulasikan hasil impor ketika protein terbaca sebagai Character.',
        },
        {
          code: 'id $',
          explanation:
            'Menyimpan kode responden sebagai karakter agar nol di depan tetap tersedia.',
        },
        {
          code: 'NA',
          explanation:
            'Contoh kode teks yang menandakan data tidak tersedia menurut kamus data.',
        },
        {
          code: 'proc contents data=imported varnum;',
          explanation:
            'Memeriksa tipe variabel hasil impor.',
        },
        {
          code: 'input id $ age protein activity $;',
          explanation:
            'Membuat ulang dataset dengan protein sebagai variabel Numeric.',
        },
        {
          code: '.',
          explanation:
            'Menggantikan kode NA dengan numeric missing value.',
        },
        {
          code: 'n nmiss mean',
          explanation:
            'Memeriksa jumlah nilai tersedia, jumlah nilai hilang, dan rata-rata.',
        },
      ],

      interpretation: [
        'Dataset imported memiliki 6 observasi dan 4 variabel.',
        'Protein pada dataset imported bertipe Character.',
        'ID disimpan sebagai Character sehingga kode 001 tetap tersedia.',
        'Dataset corrected memiliki protein bertipe Numeric.',
        'Kode NA diganti menjadi numeric missing value.',
        'N protein adalah 5 dan NMISS adalah 1.',
        'Rata-rata protein adalah 60 gram.',
        'Dataset asli tetap tersedia untuk pemeriksaan.',
        'Lab ini menyimulasikan hasil impor, bukan membaca file CSV secara langsung.',
      ],

      exercises: [
        {
          title: 'Memeriksa Tipe Variabel',

          instruction:
            'Bandingkan hasil PROC CONTENTS pada dataset imported dan corrected.',

          expectedResult:
            'Protein berubah dari Character menjadi Numeric.',
        },
        {
          title: 'Memahami Kode Identitas',

          instruction:
            'Hapus simbol $ setelah id pada INPUT dataset corrected.',

          expectedResult:
            'ID berubah menjadi Numeric dan kode 001 ditampilkan sebagai 1.',
        },
        {
          title: 'Memeriksa Missing Value',

          instruction:
            'Reset kode, kemudian ubah protein responden 002 menjadi . pada dataset corrected.',

          expectedResult:
            'N menjadi 4, NMISS menjadi 2, dan rata-rata protein menjadi 61,25 gram.',
        },
        {
          title: 'Menguji Kesalahan Tipe Data',

          instruction:
            'Tambahkan PROC MEANS untuk variabel protein pada dataset imported.',

          hint: `proc means data=imported;
  var protein;
run;`,

          expectedResult:
            'Engine menampilkan error karena protein bukan variabel numerik.',
        },
      ],
    },

    {
      id: 'proc-import-validation',

      title: 'Lab 2 — Validasi Dataset Setelah Impor',

      description:
        'Gunakan PROC CONTENTS, PRINT, MEANS, dan FREQ untuk menemukan masalah kualitas data sebelum melakukan analisis.',

      initialCode: `/* Simulated imported survey data */
data elderly;

  length activity $ 12;

  input id age protein energy activity $;

  label protein = "Daily protein intake (g)"
        energy = "Daily energy intake (kcal)";

  format protein 8.2
         energy comma10.2;

  datalines;
1 65 60 1800 Active
2 68 55 1700 Inactive
3 70 .A 1900 Active
4 72 999 2000 active
5 -5 65 1600 Inactive
6 78 70 . Inactive
7 80 75 2100 Active
;
run;

/* Step 1: Inspect structure */
proc contents data=elderly varnum;
run;

/* Step 2: Inspect observations */
proc print data=elderly;
run;

/* Step 3: Check numeric variables */
proc means data=elderly n nmiss mean min max;
  var age protein energy;
run;

/* Step 4: Check categories */
proc freq data=elderly;
  tables activity / missing;
run;

/* Step 5: Identify missing data */
data missing_data;
  set elderly;
  if missing(protein) or missing(energy);
run;

proc print data=missing_data;
run;

/* Step 6: Identify suspicious values */
data suspicious;
  set elderly;
  if age < 0 or protein > 300;
run;

proc print data=suspicious;
run;`,

      codeExplanations: [
        {
          code: 'length activity $ 12;',
          explanation:
            'Menentukan panjang penyimpanan variabel karakter.',
        },
        {
          code: 'proc contents data=elderly varnum;',
          explanation:
            'Memastikan jumlah observasi, variabel, dan tipe data.',
        },
        {
          code: 'proc means data=elderly n nmiss mean min max;',
          explanation:
            'Memeriksa jumlah data, nilai hilang, dan nilai ekstrem.',
        },
        {
          code: 'tables activity / missing;',
          explanation:
            'Memeriksa kategori aktivitas fisik termasuk kategori missing.',
        },
        {
          code: 'if missing(protein) or missing(energy);',
          explanation:
            'Memilih observasi yang memiliki salah satu nilai gizi hilang.',
        },
        {
          code: 'if age < 0 or protein > 300;',
          explanation:
            'Menemukan nilai yang perlu diperiksa berdasarkan aturan contoh.',
        },
      ],

      interpretation: [
        'Dataset memiliki 7 observasi dan 5 variabel.',
        'Protein responden nomor 3 memiliki special missing value .A.',
        'Energi responden nomor 6 memiliki missing value.',
        'Protein responden nomor 4 bernilai 999 dan perlu diperiksa.',
        'Usia responden nomor 5 bernilai -5 dan tidak masuk akal.',
        'Active dan active terbaca sebagai kategori yang berbeda.',
        'Dataset missing_data memiliki 2 observasi.',
        'Dataset suspicious memiliki 2 observasi.',
        'Batas protein 300 gram hanya merupakan aturan pemeriksaan dalam latihan.',
        'Nilai mencurigakan tidak langsung dihapus sebelum diperiksa terhadap sumber.',
      ],

      exercises: [
        {
          title: 'Memeriksa Jumlah Observasi',

          instruction:
            'Jalankan program dan periksa hasil PROC CONTENTS.',

          expectedResult:
            'Terdapat 7 observasi dan 5 variabel.',
        },
        {
          title: 'Memperbaiki Kategori',

          instruction:
            'Ubah activity responden nomor 4 dari active menjadi Active.',

          expectedResult:
            'Jumlah kategori aktivitas berkurang dari 3 menjadi 2.',
        },
        {
          title: 'Memperbaiki Nilai Ekstrem',

          instruction:
            'Anggap file sumber menunjukkan protein responden nomor 4 sebenarnya 75 gram. Perbaiki nilai tersebut.',

          expectedResult:
            'Rata-rata protein menjadi 66,67 gram dan dataset suspicious hanya memiliki satu observasi.',
        },
        {
          title: 'Memeriksa Data Hilang',

          instruction:
            'Reset kode dan ubah energi responden pertama menjadi .B.',

          expectedResult:
            'NMISS untuk energy menjadi 2 dan missing_data memiliki 3 observasi.',
        },
        {
          title: 'Memperbaiki Usia',

          instruction:
            'Anggap sumber data menunjukkan usia responden nomor 5 sebenarnya 75 tahun. Perbaiki usia tersebut.',

          expectedResult:
            'Nilai minimum usia menjadi 65 tahun.',
        },
      ],
    },
    {
      "id": "phd-caregiver-import",
      "title": "Mini Lab PhD — Validasi dataset hasil impor (simulasi)",
      "description": "Simulasikan isi CSV; prosedur impor file nyata disediakan terpisah. Seluruh angka adalah data simulasi, bukan data individu tesis.",
      "initialCode": "/* SIMULASI PEMBELAJARAN - bukan data individu tesis.\n   Target satu baris per orang pada satu waktu; raw memiliki duplikasi sengaja. Satuan care_hours_week = jam/minggu;\n   activity_mets_h_day = MET.jam/hari; skip_breakfast = 0 tidak, 1 ya. */\ndata care_raw;\n  input id age care_hours_week activity_mets_h_day skip_breakfast;\n  datalines;\n1 62 0 33 0\n2 65 0 35 0\n3 68 0 34 1\n4 71 0 36 0\n5 74 0 37 1\n6 63 2 35 0\n7 66 3 32 1\n8 69 4 36 0\n9 72 5 34 1\n10 75 6 37 0\n11 64 7 35 1\n12 67 10 38 1\n13 70 14 36 0\n14 73 21 40 1\n15 76 28 39 0\n16 67 . 35 0\n17 69 -2 36 1\n18 72 10 . 0\n19 74 0 37 2\n3 68 0 34 1\n;\nrun;\n\nproc contents data=care_raw varnum;\nrun;\n\nproc print data=care_raw;\nrun;\n\nproc means data=care_raw n nmiss;\n  var age care_hours_week activity_mets_h_day skip_breakfast;\nrun;\n",
      "codeExplanations": [
        {
          "code": "input id age care_hours_week activity_mets_h_day skip_breakfast;",
          "explanation": "Lima kolom data simulasi. Caregiving dicatat per minggu; aktivitas dalam MET·jam/hari; outcome melewatkan sarapan 0/1."
        },
        {
          "code": "datalines;",
          "explanation": "Menggunakan baris sintetis identik dengan CSV, sehingga tidak membutuhkan akses filesystem dari simulator."
        },
        {
          "code": "proc contents data=care_raw varnum;",
          "explanation": "Periksa apakah kelima variabel benar-benar numerik."
        }
      ],
      "interpretation": [
        "CSV memuat 20 baris data dan header; simulasi DATALINES juga menghasilkan 20 observasi dan 5 kolom.",
        "Caregiving dan aktivitas masing-masing memiliki satu missing sebelum cleaning.",
        "Nilai −2 dan 2 tidak otomatis menjadi missing saat impor; coding harus divalidasi."
      ],
      "exercises": [
        {
          "title": "Membandingkan CSV",
          "instruction": "Buka caregiver_simulasi.csv dan cocokkan kolom serta jumlah baris dengan output.",
          "expectedResult": "Header terdiri dari lima kolom, 20 baris data; dua sel kosong."
        },
        {
          "title": "Impor nyata (opsional)",
          "instruction": "Di SAS Studio, unggah CSV dan gunakan import_csv.sas dengan path server yang benar.",
          "expectedResult": "CARE_RAW berisi 20 baris; periksa tipe dan missing.",
          "hint": "Langkah ini membutuhkan SAS nyata dengan akses file, bukan sekadar playground."
        }
      ]
    },
  ],

  takeaways: [
    'PROC IMPORT membaca file eksternal menjadi dataset SAS.',
    'DATAFILE menentukan sumber dan OUT menentukan dataset tujuan.',
    'DBMS menentukan format file yang dibaca.',
    'GETNAMES menentukan penggunaan header sebagai nama variabel.',
    'GUESSINGROWS membantu SAS memperkirakan atribut variabel pada impor file teks.',
    'REPLACE dapat menimpa dataset yang sudah ada.',
    'Keberhasilan impor tidak menjamin kualitas data.',
    'Selalu periksa struktur, isi, dan missing value sebelum analisis.',
    "Impor berhasil berarti file terbaca, bukan data sudah bersih; periksa struktur, nilai dan jumlah baris.",
  ],

  quiz: {
    question:
      'Setelah mengimpor file CSV, PROC CONTENTS menunjukkan bahwa variabel protein bertipe Character. Apa tindakan yang paling tepat?',

    options: [
      'Memeriksa nilai sumber dan mengonversinya menjadi Numeric dengan aturan yang sesuai',
      'Langsung menghitung rata-rata tanpa memeriksa tipe data',
      'Menghapus seluruh dataset',
      'Mengabaikan hasil PROC CONTENTS',
    ],

    answer:
      'Memeriksa nilai sumber dan mengonversinya menjadi Numeric dengan aturan yang sesuai',

    explanation:
      'PROC IMPORT dapat menentukan tipe variabel secara otomatis, tetapi hasilnya belum tentu sesuai dengan kebutuhan analisis. Variabel protein perlu disimpan sebagai Numeric agar dapat digunakan dalam perhitungan statistik.',
  },

  glossary: [
    {
      term: 'PROC IMPORT',
      definition:
        'Prosedur SAS untuk membaca file eksternal menjadi dataset SAS.',
    },
    {
      term: 'CSV',
      definition:
        'Format file teks yang umumnya menggunakan koma untuk memisahkan nilai.',
    },
    {
      term: 'DATAFILE',
      definition:
        'Opsi untuk menentukan lokasi file sumber.',
    },
    {
      term: 'OUT',
      definition:
        'Opsi untuk menentukan nama dataset hasil.',
    },
    {
      term: 'DBMS',
      definition:
        'Opsi untuk menentukan format file yang akan dibaca.',
    },
    {
      term: 'REPLACE',
      definition:
        'Opsi yang mengizinkan dataset tujuan yang sudah ada diganti.',
    },
    {
      term: 'GETNAMES',
      definition:
        'Opsi yang menentukan penggunaan header sebagai nama variabel.',
    },
    {
      term: 'GUESSINGROWS',
      definition:
        'Opsi yang menentukan jumlah baris yang diperiksa untuk memperkirakan atribut variabel pada impor file teks tertentu.',
    },
    {
      term: 'Delimiter',
      definition:
        'Karakter yang digunakan untuk memisahkan nilai dalam file teks.',
    },
    {
      term: 'Header',
      definition:
        'Baris yang berisi nama kolom dalam file data.',
    },
    {
      term: 'Type Inference',
      definition:
        'Proses memperkirakan tipe data berdasarkan nilai yang tersedia.',
    },
    {
      term: 'Data Validation',
      definition:
        'Proses memastikan struktur dan isi data sesuai dengan kebutuhan penelitian.',
    },
  ],
}

export default lesson
