
import type { StudyLesson } from '../lessonTypes'

// Pengayaan tesis S2 Ivo Yuliana (2026), Ehime University.
// Lab tambahan menggunakan data sintetis; bukan data individual atau code SAS asli tesis.
// Opsi SAS lanjutan perlu dijalankan pada SAS nyata jika belum didukung simulator.

const lesson: StudyLesson = {
  topic: 'Lingkungan SAS Studio',
  title: 'Mengenal Lingkungan Kerja SAS Studio',
  englishTitle: 'SAS Studio Environment',

  introduction:
    'SAS Studio adalah aplikasi berbasis web yang digunakan untuk menulis program SAS, mengolah data, menjalankan analisis statistik, dan menampilkan hasil dalam bentuk tabel maupun grafik. Dengan SAS Studio, peneliti dapat melakukan berbagai tahapan penelitian dalam satu lingkungan kerja tanpa harus berpindah aplikasi.',

  objectives: [
    'Mengenali bagian utama SAS Studio dan fungsinya.',
    'Memahami cara menulis dan menjalankan program SAS.',
    'Membedakan Code Editor, Results, Data, dan Log.',
    'Membaca pesan NOTE, WARNING, dan ERROR.',
    'Memahami penyimpanan dataset sementara dan permanen.',
    'Memperbaiki kesalahan sederhana dalam program SAS.',
    "Mengelola program, dataset, log, dan hasil analisis caregiving secara reproducible.",
  ],

  analogy:
    "Bayangkan meja kerja: editor adalah tempat menulis tugas, Log adalah catatan pemeriksaan, Results adalah hasil, dan Library adalah lemari data.",

  map: [
    'Buka SAS Studio',
    'Siapkan dataset',
    'Tulis program di Code Editor',
    'Jalankan program',
    'Periksa Log',
    'Baca tabel dan grafik',
    'Simpan pekerjaan',
  ],

  sections: [
    {
      title: 'Mengenal Bagian Utama SAS Studio',

      paragraphs: [
        'SAS Studio memiliki beberapa bagian yang saling terhubung. Setiap bagian memiliki fungsi berbeda dalam proses pengolahan dan analisis data.',
        'Tampilan dan posisi panel dapat berbeda tergantung versi SAS Studio, tetapi konsep penggunaannya tetap serupa.',
      ],

      points: [
        'Code Editor: tempat menulis dan mengedit program SAS.',
        'Navigation Panel: menampilkan folder, file, library, dan dataset.',
        'Run: menjalankan program yang ditulis.',
        'Log: menampilkan catatan proses, peringatan, dan kesalahan.',
        'Results: menampilkan hasil analisis berupa tabel dan grafik.',
        'Output Data: menampilkan dataset yang dihasilkan oleh program.',
      ],
    },

    {
      title: 'Code Editor dan Struktur Program',

      paragraphs: [
        'Code Editor merupakan tempat pengguna memberikan instruksi kepada SAS. Instruksi tersebut dapat digunakan untuk membuat dataset, membersihkan data, menghitung statistik, atau membuat grafik.',
        'Program SAS biasanya terdiri dari DATA Step untuk mengolah data dan PROC Step untuk menjalankan prosedur analisis.',
      ],

      points: [
        'DATA: membuat atau mengolah dataset.',
        'PROC: menjalankan prosedur tertentu.',
        'RUN: menandai akhir langkah dan menjalankannya.',
        'QUIT: mengakhiri prosedur interaktif tertentu.',
        'Semicolon (;): menandai akhir sebuah statement.',
        '/* komentar */: memberikan penjelasan tanpa menjalankannya sebagai instruksi.',
      ],
    },

    {
      title: 'Library dan Penyimpanan Dataset',

      paragraphs: [
        'Library adalah tempat SAS mengelompokkan dan mengakses dataset. Library dapat dibayangkan seperti folder yang berisi kumpulan tabel penelitian.',
        'Secara default, dataset yang dibuat tanpa menentukan nama library biasanya disimpan dalam library WORK. Dataset WORK bersifat sementara dan umumnya dihapus ketika sesi SAS berakhir.',
      ],

      points: [
        'WORK: library sementara untuk pengolahan data.',
        'SASHELP: library bawaan yang menyediakan berbagai dataset contoh.',
        'LIBNAME: statement untuk menghubungkan nama library dengan lokasi penyimpanan.',
        'WORK.elderly: dataset elderly yang berada dalam library WORK.',
        'Dataset permanen dapat disimpan melalui library yang terhubung ke penyimpanan permanen.',
        'Menyimpan program .sas berbeda dengan menyimpan dataset hasil pengolahan.',
      ],
    },

    {
      title: 'Menjalankan Program SAS',

      paragraphs: [
        'Setelah program ditulis, pengguna dapat menekan tombol Run. SAS akan membaca instruksi dan menjalankannya sesuai urutan program.',
        'Untuk pemula, sebaiknya program dijalankan secara bertahap. Pastikan dataset berhasil dibuat sebelum menjalankan analisis yang menggunakan dataset tersebut.',
      ],

      points: [
        'Buat atau baca dataset.',
        'Periksa struktur dataset menggunakan PROC CONTENTS.',
        'Periksa isi dataset menggunakan PROC PRINT.',
        'Jalankan prosedur statistik.',
        'Periksa Log dan Results.',
      ],
    },

    {
      title: 'Memahami SAS Log',

      paragraphs: [
        'Log adalah catatan mengenai apa yang terjadi selama program dijalankan. Log membantu pengguna mengetahui apakah program berhasil, mengalami masalah, atau menghasilkan data yang tidak sesuai harapan.',
        'Munculnya tabel hasil tidak selalu berarti seluruh program berhasil. Oleh karena itu, peneliti harus membiasakan diri membaca Log sebelum menggunakan hasil analisis.',
      ],

      points: [
        'NOTE: informasi mengenai proses yang terjadi.',
        'WARNING: peringatan yang perlu diperiksa.',
        'ERROR: kesalahan yang dapat menyebabkan suatu langkah gagal.',
        'Observations: jumlah baris atau responden dalam dataset.',
        'Variables: jumlah kolom atau karakteristik yang diukur.',
      ],
    },

    {
      title: 'Results dan Output Data',

      paragraphs: [
        'Results menampilkan hasil analisis seperti rata-rata, persentase, koefisien regresi, dan grafik. Sementara itu, Output Data menampilkan dataset yang dihasilkan atau diolah.',
        'Keduanya memiliki fungsi berbeda. Dataset berisi data yang dapat digunakan kembali, sedangkan Results membantu peneliti memahami hasil pengolahan atau analisis.',
      ],

      points: [
        'PROC PRINT: menampilkan isi dataset sebagai tabel.',
        'PROC CONTENTS: menampilkan struktur dataset.',
        'PROC MEANS: menghasilkan statistik deskriptif.',
        'PROC FREQ: menghasilkan frekuensi dan persentase.',
        'PROC SGPLOT: menghasilkan grafik.',
      ],
    },

    {
      title: 'Debugging dan Kebiasaan Kerja yang Baik',

      paragraphs: [
        'Debugging adalah proses menemukan dan memperbaiki kesalahan dalam program. Kesalahan sederhana seperti nama variabel yang salah atau titik koma yang hilang dapat menyebabkan program gagal.',
        'Simpan program secara teratur, gunakan nama variabel yang jelas, dan tambahkan komentar agar penelitian dapat diperiksa serta dijalankan kembali.',
      ],

      points: [
        'Periksa penulisan nama dataset dan variabel.',
        'Pastikan setiap statement memiliki titik koma.',
        'Baca pesan ERROR dari bagian awal log.',
        'Perbaiki satu masalah, kemudian jalankan kembali.',
        'Pertahankan dataset asli sebelum melakukan transformasi.',
        'Gunakan data fiktif atau anonim ketika berlatih dan membagikan hasil.',
      ],
    },
    {
      title: "Studi kasus tesis S2 dan pengembangan S3",
      paragraphs: [
        "Tesis Ivo Yuliana menggunakan SAS 9.4, tetapi dokumen tidak menentukan bahwa antarmuka SAS Studio digunakan. SAS Studio adalah lingkungan belajar yang dapat digunakan untuk menulis dan menjalankan program jika tersedia instalasi/akses SAS.",
        "Gunakan CARE_RAW simulasi untuk membaca Log: jumlah observasi 20, 5 variabel, dan hasil PROC CONTENTS/PRINT. Log yang tidak menampilkan ERROR belum membuktikan data valid; duplikasi, kode 2 pada outcome dan nilai negatif bisa tetap tersimpan sebagai angka numerik.",
        "Pengembangan S3: simpan script bernomor langkah, versi input, Log dan tabel keluaran; periksa jumlah observasi di setiap tahap. Hindari menimpa raw. Jika memakai data asli, tentukan lokasi penyimpanan yang disetujui dan jangan mempublikasikan data identitas.",
        "Rujukan: Ivo Yuliana (2026), Associations of Caregiving Time with Dietary Habits and Lifestyles Among Japanese Adults, tesis S2 Ehime University, Metode Studi 1–2 dan Tabel 1–4; WHO Basic Epidemiology (2006), bab 3–4; FAO Dietary Assessment (2018), bab 3.6–3.9 (mutu dan pengukuran data).",
      ],
    },
  ],

  example:
    'Seorang peneliti ingin menganalisis asupan protein pada perempuan lansia. Ia membuat dataset elderly melalui Code Editor, kemudian menjalankan PROC CONTENTS untuk memeriksa struktur data, PROC PRINT untuk melihat isi data, dan PROC MEANS untuk menghitung rata-rata protein. Sebelum menggunakan hasil tersebut, ia membaca Log untuk memastikan jumlah responden sesuai dan tidak terdapat kesalahan.',

  sasLabs: [
    {
      id: 'sas-studio-workspace',

      title: 'Lab 1 — Mengenal Workspace SAS',

      description:
        'Pelajari hubungan antara Code Editor, Run, Results, Data, dan Log dengan menjalankan program penelitian sederhana.',

      initialCode: `/* Step 1: Create dataset */
data elderly;
  input id age protein care_hours;
  datalines;
1 65 60 2
2 68 55 4
3 70 70 1
4 72 50 5
5 75 65 3
6 78 60 6
;
run;

/* Step 2: Inspect dataset structure */
proc contents data=elderly;
run;

/* Step 3: Display dataset */
proc print data=elderly;
run;

/* Step 4: Calculate statistics */
proc means data=elderly;
  var age protein care_hours;
run;

/* Step 5: Create visualization */
proc sgplot data=elderly;
  scatter x=care_hours y=protein;
run;`,

      codeExplanations: [
        {
          code: 'data elderly;',
          explanation:
            'Membuat dataset bernama elderly dalam workspace.',
        },
        {
          code: 'input id age protein care_hours;',
          explanation:
            'Mendefinisikan empat variabel penelitian.',
        },
        {
          code: 'datalines;',
          explanation:
            'Menandai bagian yang berisi data responden.',
        },
        {
          code: 'proc contents data=elderly;',
          explanation:
            'Memeriksa nama dan struktur variabel dataset.',
        },
        {
          code: 'proc print data=elderly;',
          explanation:
            'Menampilkan isi dataset dalam bentuk tabel.',
        },
        {
          code: 'proc means data=elderly;',
          explanation:
            'Menghitung statistik deskriptif variabel numerik.',
        },
        {
          code: 'scatter x=care_hours y=protein;',
          explanation:
            'Membuat grafik hubungan waktu caregiving dengan asupan protein.',
        },
      ],

      interpretation: [
        'Dataset elderly memiliki 6 observasi dan 4 variabel.',
        'Rata-rata usia responden sekitar 71,33 tahun.',
        'Rata-rata asupan protein adalah 60 gram.',
        'Rata-rata waktu caregiving adalah 3,5 jam.',
        'Results menampilkan tabel statistik dan grafik.',
        'Data menampilkan dataset yang tersimpan dalam workspace simulator.',
        'Log memberikan informasi mengenai proses eksekusi program.',
      ],

      exercises: [
        {
          title: 'Menjalankan Program Pertama',

          instruction:
            'Tekan Run, kemudian buka bagian Results, Data, dan Log secara bergantian.',

          expectedResult:
            'Pengguna dapat mengenali perbedaan fungsi setiap bagian.',
        },
        {
          title: 'Mengubah Dataset',

          instruction:
            'Ubah asupan protein responden pertama dari 60 menjadi 90, kemudian jalankan kembali program.',

          expectedResult:
            'Rata-rata protein meningkat dari 60 menjadi 65 gram dan titik pada grafik berubah.',
        },
        {
          title: 'Menambahkan Observasi',

          instruction:
            'Reset kode, kemudian tambahkan responden baru pada DATALINES.',

          hint:
            'Tambahkan baris 7 80 74 2 sebelum titik koma.',

          expectedResult:
            'Dataset memiliki 7 observasi dan rata-rata protein menjadi 62 gram.',
        },
        {
          title: 'Mengubah Variabel Grafik',

          instruction:
            'Ubah variabel X pada scatter plot menjadi age.',

          hint:
            'Gunakan scatter x=age y=protein;.',

          expectedResult:
            'Grafik menampilkan hubungan usia dengan asupan protein.',
        },
      ],
    },

    {
      id: 'sas-studio-debugging',

      title: 'Lab 2 — Membaca Log dan Memperbaiki Error',

      description:
        'Latihan menemukan dan memperbaiki kesalahan program dengan membaca pesan pada SAS Log. Program ini sengaja memiliki kesalahan.',

      initialCode: `/* Create dataset */
data elderly;
  input id age protein;
  datalines;
1 65 60
2 68 55
3 70 70
4 72 50
5 75 65
;
run;

/* Inspect dataset */
proc print data=elderly;
run;

/* Intentional error */
proc means data=elderly;
  var protien;
run;`,

      codeExplanations: [
        {
          code: 'input id age protein;',
          explanation:
            'Dataset memiliki variabel bernama protein.',
        },
        {
          code: 'var protien;',
          explanation:
            'Terdapat kesalahan penulisan nama variabel. Protien tidak tersedia dalam dataset.',
        },
        {
          code: 'var protein;',
          explanation:
            'Penulisan nama variabel yang benar untuk memperbaiki kesalahan.',
        },
      ],

      interpretation: [
        'DATA Step berhasil membuat dataset elderly.',
        'PROC PRINT dapat berhasil sebelum kesalahan ditemukan.',
        'PROC MEANS gagal karena variabel protien tidak tersedia.',
        'Log membantu menemukan penyebab kesalahan.',
        'Setelah nama variabel diperbaiki, rata-rata protein adalah 60 gram.',
      ],

      exercises: [
        {
          title: 'Menemukan Error',

          instruction:
            'Jalankan program tanpa mengubah kode, kemudian baca bagian Log.',

          expectedResult:
            'Muncul pesan ERROR mengenai variabel protien yang tidak ditemukan.',
        },
        {
          title: 'Memperbaiki Nama Variabel',

          instruction:
            'Perbaiki nama variabel protien menjadi protein.',

          expectedResult:
            'PROC MEANS berhasil dan menampilkan rata-rata protein sebesar 60.',
        },
        {
          title: 'Menguji Kesalahan Nama Dataset',

          instruction:
            'Setelah memperbaiki nama variabel, ubah data=elderly pada PROC MEANS menjadi data=nutrition.',

          expectedResult:
            'Program menampilkan error karena dataset nutrition belum dibuat.',
        },
        {
          title: 'Memulihkan Program',

          instruction:
            'Kembalikan nama dataset menjadi elderly dan jalankan kembali program.',

          expectedResult:
            'Seluruh langkah berhasil dijalankan tanpa error.',
        },
      ],
    },
    {
      "id": "phd-caregiver-studio",
      "title": "Mini Lab PhD — Baca Log, struktur, dan hasil",
      "description": "Jalankan satu program mandiri dan periksa keluaran. Seluruh angka adalah data simulasi, bukan data individu tesis.",
      "initialCode": "/* SIMULASI PEMBELAJARAN - bukan data individu tesis.\n   Target satu baris per orang pada satu waktu; raw memiliki duplikasi sengaja. Satuan care_hours_week = jam/minggu;\n   activity_mets_h_day = MET.jam/hari; skip_breakfast = 0 tidak, 1 ya. */\ndata care_raw;\n  input id age care_hours_week activity_mets_h_day skip_breakfast;\n  datalines;\n1 62 0 33 0\n2 65 0 35 0\n3 68 0 34 1\n4 71 0 36 0\n5 74 0 37 1\n6 63 2 35 0\n7 66 3 32 1\n8 69 4 36 0\n9 72 5 34 1\n10 75 6 37 0\n11 64 7 35 1\n12 67 10 38 1\n13 70 14 36 0\n14 73 21 40 1\n15 76 28 39 0\n16 67 . 35 0\n17 69 -2 36 1\n18 72 10 . 0\n19 74 0 37 2\n3 68 0 34 1\n;\nrun;\n\nproc contents data=care_raw varnum;\nrun;\n\nproc print data=care_raw;\n  var id age care_hours_week activity_mets_h_day skip_breakfast;\nrun;\n",
      "codeExplanations": [
        {
          "code": "input id age care_hours_week activity_mets_h_day skip_breakfast;",
          "explanation": "Lima kolom data simulasi. Caregiving dicatat per minggu; aktivitas dalam MET·jam/hari; outcome melewatkan sarapan 0/1."
        },
        {
          "code": "proc contents data=care_raw varnum;",
          "explanation": "Memeriksa metadata dan urutan variabel."
        },
        {
          "code": "var id age care_hours_week activity_mets_h_day skip_breakfast;",
          "explanation": "Menentukan kolom yang tampil pada Results."
        }
      ],
      "interpretation": [
        "Log di SAS seharusnya menunjukkan DATA Step membentuk 20 observasi dan 5 variabel, jika eksekusi berhasil.",
        "Semua kolom numerik, tetapi kode −2 dan 2 tetap memerlukan pemeriksaan nilai.",
        "Interpreter website dapat berbeda dari SAS Studio nyata; latihan pembacaan Log mengikuti kemampuan yang tersedia."
      ],
      "exercises": [
        {
          "title": "Debug kolom",
          "instruction": "Ubah sementara care_hours_week pada VAR menjadi care_hours_typo dan jalankan, lalu pulihkan.",
          "expectedResult": "Pada SAS, kolom tidak dikenal menghasilkan pesan error terkait variabel; setelah dipulihkan, PROC PRINT dapat berjalan."
        },
        {
          "title": "Audit keluaran",
          "instruction": "Catat nama dataset, n baris, daftar variabel dan dua nilai tidak valid.",
          "expectedResult": "CARE_RAW, 20 baris, lima variabel, durasi −2 dan skip_breakfast=2."
        }
      ]
    },
  ],

  takeaways: [
    'SAS Studio merupakan lingkungan kerja berbasis web untuk pengolahan dan analisis data.',
    'Code Editor digunakan untuk menulis instruksi SAS.',
    'DATA Step mengolah data, sedangkan PROC Step menjalankan prosedur.',
    'Results menampilkan hasil analisis dan Data menampilkan dataset.',
    'Log membantu menemukan kesalahan dan memeriksa keberhasilan program.',
    'Library WORK bersifat sementara.',
    'Selalu periksa Log sebelum menggunakan hasil penelitian.',
    "Log dan Results harus dibaca bersama; tidak ada error bukan berarti tidak ada masalah kualitas data.",
  ],

  quiz: {
    question:
      'Program SAS menampilkan tabel hasil, tetapi pada Log terdapat pesan ERROR. Apa yang sebaiknya dilakukan?',

    options: [
      'Memeriksa penyebab error dan memperbaiki program sebelum menggunakan hasil',
      'Mengabaikan error karena tabel sudah muncul',
      'Menghapus seluruh dataset',
      'Langsung menggunakan hasil untuk laporan penelitian',
    ],

    answer:
      'Memeriksa penyebab error dan memperbaiki program sebelum menggunakan hasil',

    explanation:
      'Sebagian langkah program mungkin berhasil, sementara langkah lainnya gagal. Oleh karena itu, munculnya tabel tidak menjamin seluruh program berjalan dengan benar.',
  },

  glossary: [
    {
      term: 'SAS Studio',
      definition:
        'Antarmuka berbasis web untuk menulis dan menjalankan program SAS.',
    },
    {
      term: 'Workspace',
      definition:
        'Lingkungan kerja yang menyediakan editor, dataset, log, dan hasil analisis.',
    },
    {
      term: 'Code Editor',
      definition:
        'Tempat untuk menulis dan mengubah program SAS.',
    },
    {
      term: 'Library',
      definition:
        'Lokasi logis yang digunakan SAS untuk mengakses kumpulan dataset.',
    },
    {
      term: 'WORK',
      definition:
        'Library sementara yang umumnya berlaku selama sesi SAS berlangsung.',
    },
    {
      term: 'Log',
      definition:
        'Catatan informasi, peringatan, dan kesalahan selama program dijalankan.',
    },
    {
      term: 'Results',
      definition:
        'Area yang menampilkan hasil analisis dalam bentuk tabel atau grafik.',
    },
    {
      term: 'Observation',
      definition:
        'Satu baris data yang biasanya mewakili satu responden atau pengamatan.',
    },
    {
      term: 'Variable',
      definition:
        'Karakteristik yang dicatat dalam dataset, biasanya berupa kolom.',
    },
    {
      term: 'Debugging',
      definition:
        'Proses menemukan dan memperbaiki kesalahan dalam program.',
    },
  ],
}

export default lesson
