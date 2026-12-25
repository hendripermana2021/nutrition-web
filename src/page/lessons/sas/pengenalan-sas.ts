import type { StudyLesson } from '../lessonTypes'

// Pengayaan tesis S2 Ivo Yuliana (2026), Ehime University.
// Lab tambahan menggunakan data sintetis; bukan data individual atau code SAS asli tesis.
// Opsi SAS lanjutan perlu dijalankan pada SAS nyata jika belum didukung simulator.

const lesson: StudyLesson = {
  topic: 'Pengenalan SAS',
  title: 'Mengenal SAS dan Cara Kerjanya',
  englishTitle: 'Introduction to SAS',

  introduction:
    'SAS (Statistical Analysis System) adalah perangkat lunak yang membantu peneliti mengelola, menghitung, menganalisis, dan menyajikan data. Bayangkan seorang peneliti memiliki data dari 1.000 responden. Menghitung semuanya secara manual akan membutuhkan waktu lama dan mudah terjadi kesalahan. Dengan SAS, peneliti dapat memberikan perintah melalui kode untuk mengolah data tersebut secara otomatis.',

  objectives: [
    'Memahami apa itu SAS dan kegunaannya dalam penelitian.',
    'Memahami bagaimana SAS membaca dan mengolah data.',
    'Membedakan DATA step dan PROC step.',
    'Mengenali dataset, library, observasi, dan variabel.',
    'Memahami fungsi Program Editor, Results, dan Log.',
    'Menjalankan program SAS sederhana dan membaca hasilnya.',
    "Mengenali alur SAS 9.4 yang digunakan pada penelitian caregiving dan membedakan dataset simulasi dari data asli.",
  ],

  analogy:
    "SAS seperti dapur. Data mentah adalah bahan, DATA step menyiapkan bahan, PROC step mengolahnya, Results menampilkan hasil, dan Log mencatat apa yang terjadi.",

  map: [
    'Mengumpulkan data',
    'Menyimpan data dalam dataset',
    'Menyiapkan data dengan DATA step',
    'Menganalisis data dengan PROC step',
    'Melihat tabel dan grafik',
    'Memeriksa Log',
    'Menafsirkan hasil penelitian',
  ],

  formula: `/* Membuat dataset */
data elderly;
  input id age care_hours;
  datalines;
1 65 4
2 68 2
3 70 6
4 72 3
5 75 5
6 78 1
;
run;

/* Menampilkan dataset */
proc print data=elderly;
run;

/* Menghitung rata-rata */
proc means data=elderly mean;
  var care_hours;
run;

/* Membuat grafik */
proc sgplot data=elderly;
  vbar id / response=care_hours;
run;`,

  sections: [
    {
      title: 'Apa Itu SAS?',

      paragraphs: [
        'SAS adalah alat untuk bekerja dengan data. SAS banyak digunakan dalam penelitian kesehatan, epidemiologi, kedokteran, gizi, dan berbagai bidang yang membutuhkan analisis statistik.',

        'Berbeda dengan menghitung secara manual, SAS menggunakan program yang berisi kumpulan perintah. Peneliti menulis apa yang ingin dilakukan, kemudian SAS memproses perintah tersebut.',

        'Program yang sudah dibuat dapat digunakan kembali ketika data berubah. Hal ini membantu penelitian menjadi lebih mudah diperiksa dan diulang.',
      ],

      points: [
        'Mengelola data penelitian.',
        'Membersihkan data yang tidak sesuai.',
        'Menghitung statistik seperti mean dan median.',
        'Membandingkan kelompok penelitian.',
        'Menganalisis hubungan antarvariabel.',
        'Membuat tabel dan grafik.',
      ],
    },

    {
      title: 'Mengapa SAS Digunakan dalam Penelitian Gizi?',

      paragraphs: [
        'Penelitian gizi sering melibatkan banyak informasi, seperti usia, berat badan, tinggi badan, konsumsi makanan, aktivitas fisik, dan kondisi kesehatan.',

        'SAS membantu peneliti mengubah kumpulan angka tersebut menjadi informasi yang lebih mudah dipahami.',

        'Misalnya, peneliti ingin mengetahui apakah perempuan lanjut usia yang menghabiskan lebih banyak waktu untuk merawat anggota keluarga memiliki aktivitas fisik yang berbeda.',
      ],

      points: [
        'Menghitung rata-rata asupan energi.',
        'Menghitung indeks massa tubuh (IMT).',
        'Membandingkan kebiasaan makan antar kelompok.',
        'Menganalisis hubungan caregiving time dan aktivitas fisik.',
        'Menyajikan hasil penelitian dalam tabel dan grafik.',
      ],
    },

    {
      title: 'Mengenal Dataset, Observasi, dan Variabel',

      paragraphs: [
        'Dataset adalah kumpulan data yang disusun seperti tabel Excel. Di dalamnya terdapat baris dan kolom.',

        'Observasi (observation) adalah satu baris data. Dalam penelitian sederhana, satu observasi dapat mewakili satu responden. Namun, dalam penelitian dengan pengukuran berulang, satu responden dapat memiliki beberapa observasi.',

        'Variabel (variable) adalah kolom yang menyimpan suatu karakteristik, seperti usia, berat badan, atau waktu merawat anggota keluarga.',
      ],

      points: [
        'Dataset: keseluruhan tabel penelitian.',
        'Observation: satu baris data.',
        'Variable: satu kolom data.',
        'Value: nilai yang terdapat dalam sebuah sel.',
        'Numeric variable: variabel berbentuk angka.',
        'Character variable: variabel berbentuk teks.',
      ],
    },

    {
      title: 'Mengenal Library dalam SAS',

      paragraphs: [
        'Library adalah tempat SAS mengakses dan menyimpan kumpulan dataset. Bayangkan library seperti sebuah lemari yang berisi banyak dokumen penelitian.',

        'SAS memiliki library sementara bernama WORK. Dataset yang dibuat tanpa menyebutkan nama library biasanya disimpan di WORK.',

        'Dataset dalam WORK umumnya akan hilang ketika sesi SAS berakhir. Untuk menyimpan dataset secara permanen, peneliti dapat menggunakan library yang terhubung dengan lokasi penyimpanan permanen.',
      ],

      points: [
        'WORK: library sementara.',
        'WORK.ELDERLY: dataset ELDERLY dalam library WORK.',
        'LIBNAME: perintah untuk menghubungkan nama library dengan lokasi penyimpanan.',
      ],
    },

    {
      title: 'DATA Step: Menyiapkan Data',

      paragraphs: [
        'DATA step digunakan untuk membuat, membaca, membersihkan, atau mengubah dataset.',

        'Bayangkan kita memiliki daftar berat badan dan tinggi badan responden. DATA step dapat digunakan untuk menghitung IMT setiap responden dan menyimpannya sebagai variabel baru.',

        'Perintah DATA menentukan nama dataset, INPUT menentukan variabel yang dibaca, dan DATALINES memungkinkan kita memasukkan data secara langsung ke dalam program.',
      ],

      points: [
        'DATA: menentukan dataset yang akan dibuat.',
        'INPUT: menentukan variabel yang akan dibaca.',
        'DATALINES: memasukkan data langsung.',
        'SET: membaca dataset yang sudah ada.',
        'IF: membuat kondisi tertentu.',
        'RUN: menjalankan atau mengakhiri langkah program.',
      ],
    },

    {
      title: 'PROC Step: Menganalisis Data',

      paragraphs: [
        'PROC merupakan singkatan dari Procedure. PROC step digunakan untuk menjalankan tugas tertentu terhadap dataset.',

        'Jika DATA step adalah proses menyiapkan bahan makanan, PROC step adalah alat yang digunakan untuk mengolah bahan tersebut menjadi hasil yang kita inginkan.',

        'Setiap PROC memiliki fungsi yang berbeda. Ada yang digunakan untuk menampilkan data, menghitung rata-rata, membuat grafik, hingga menjalankan analisis statistik yang lebih kompleks.',
      ],

      points: [
        'PROC PRINT: menampilkan isi dataset.',
        'PROC CONTENTS: melihat struktur dataset.',
        'PROC MEANS: menghitung statistik deskriptif.',
        'PROC FREQ: menghitung frekuensi dan persentase.',
        'PROC SGPLOT: membuat grafik.',
        'PROC CORR: menganalisis korelasi.',
        'PROC REG: menjalankan regresi linear.',
        'PROC LOGISTIC: menjalankan regresi logistik.',
      ],
    },

    {
      title: 'Mengenal Tampilan Kerja SAS',

      paragraphs: [
        'Dalam lingkungan seperti SAS Studio, peneliti menggunakan Program Editor untuk menulis kode. Setelah kode dijalankan, SAS menghasilkan output dan catatan proses.',

        'Results menampilkan hasil analisis seperti tabel statistik dan grafik. Log menunjukkan apakah program berhasil dijalankan atau mengalami masalah.',

        'Jangan langsung mempercayai hasil hanya karena sebuah tabel muncul. Periksa Log, jumlah observasi, dan variabel yang digunakan sebelum menarik kesimpulan.',
      ],

      points: [
        'Program Editor: tempat menulis kode.',
        'Run: menjalankan program.',
        'Results: menampilkan hasil analisis.',
        'Log: menampilkan catatan proses.',
        'Data: melihat isi dataset.',
      ],
    },

    {
      title: 'Aturan Dasar Penulisan Kode SAS',

      paragraphs: [
        'SAS memiliki aturan penulisan kode yang disebut syntax. Aturan ini membantu SAS memahami perintah yang diberikan oleh pengguna.',

        'Sebagian besar pernyataan SAS harus diakhiri dengan titik koma. Jika titik koma terlupakan, SAS dapat salah membaca perintah berikutnya.',

        'Kata kunci SAS umumnya tidak membedakan huruf besar dan kecil. Namun, nilai teks dan lokasi file dapat membedakan keduanya.',
      ],

      points: [
        'Gunakan titik koma pada akhir pernyataan.',
        'Gunakan nama variabel yang mudah dipahami.',
        'Gunakan RUN; untuk mengakhiri langkah yang sesuai.',
        'Gunakan /* komentar */ untuk menjelaskan kode.',
        'Selalu periksa Log setelah menjalankan program.',
      ],
    },

    {
      title: 'Memahami NOTE, WARNING, dan ERROR',

      paragraphs: [
        'Log dapat dianggap sebagai laporan perjalanan program. SAS mencatat informasi tentang apa yang terjadi selama program dijalankan.',

        'NOTE biasanya memberikan informasi mengenai proses. WARNING menunjukkan sesuatu yang perlu diperhatikan. ERROR menunjukkan adanya kesalahan yang dapat menyebabkan suatu langkah gagal.',

        'Program tanpa ERROR belum tentu menghasilkan analisis yang benar. Peneliti tetap harus memeriksa apakah data, metode, dan hasilnya sesuai dengan tujuan penelitian.',
      ],

      points: [
        'NOTE: informasi mengenai proses program.',
        'WARNING: peringatan yang perlu diperiksa.',
        'ERROR: kesalahan yang perlu diperbaiki.',
      ],
    },
    {
      title: "Studi kasus tesis S2 dan pengembangan S3",
      paragraphs: [
        "Tesis menggunakan SAS 9.4 untuk dua analisis potong lintang. Studi 1 pada 514 perempuan usia ≥60 tahun menggunakan FFQ, kuesioner caregiving, dan JALSPAQ; Studi 2 melaporkan 1.168 orang dewasa usia 21–69 tahun dari survei daring. Analisisnya mencakup ANCOVA untuk mean/proporsi tersesuaikan dan regresi linear untuk tren kategori. Program asli serta data individual tidak disediakan.",
        "Latihan baru memakai CARE_RAW sintetis: 20 baris, 19 ID berbeda, lima variabel: id, age (tahun), care_hours_week (jam/minggu), activity_mets_h_day (MET·jam/hari), skip_breakfast (0 tidak, 1 ya). Sebuah ID ganda, kode tidak valid dan missing sengaja disisipkan. Dataset ini menggambarkan struktur yang relevan dengan tesis, bukan gabungan peserta aktual dua studi.",
        "Pengembangan S3: mulai dengan dataset dan kamus data, pisahkan raw, clean, dan analysis, verifikasi Log setelah setiap langkah, dokumentasikan prosedur dan simpan program. File WORK bersifat sementara; data penelitian nyata perlu penyimpanan yang diizinkan institusi.",
        "Rujukan: Ivo Yuliana (2026), Associations of Caregiving Time with Dietary Habits and Lifestyles Among Japanese Adults, tesis S2 Ehime University, Metode Studi 1–2 dan Tabel 1–4; WHO Basic Epidemiology (2006), bab 3–4; FAO Dietary Assessment (2018), bab 3.6–3.9 (mutu dan pengukuran data).",
      ],
    },
  ],

  example:
    'Seorang peneliti mengumpulkan data enam perempuan lanjut usia mengenai usia dan waktu yang digunakan untuk merawat anggota keluarga setiap hari. DATA step digunakan untuk membuat dataset, PROC PRINT menampilkan data, PROC MEANS menghitung rata-rata waktu caregiving, dan PROC SGPLOT membuat grafik. Dari data latihan tersebut, diperoleh rata-rata caregiving sebesar 3,5 jam per hari.',

 
  sasLabs: [
    {
      id: 'sas-introduction',

      title: 'SAS Mini Lab: Program SAS Pertama',

      description:
        'Pelajari cara membuat dataset, menampilkan data, menghitung statistik sederhana, dan membuat grafik menggunakan data fiktif perempuan lanjut usia.',

      initialCode: `/* 1. Membuat dataset penelitian */
  data elderly;
    input id age care_hours;
    datalines;
  1 65 4
  2 68 2
  3 70 6
  4 72 3
  5 75 5
  6 78 1
  ;
  run;

  /* 2. Menampilkan dataset */
  proc print data=elderly;
  run;

  /* 3. Menghitung statistik deskriptif */
  proc means data=elderly;
    var care_hours;
  run;

  /* 4. Membuat grafik */
  proc sgplot data=elderly;
    scatter x=id y=care_hours;
  run;`,

      codeExplanations: [
        {
          code: 'data elderly;',
          explanation:
            'Membuat dataset baru bernama elderly. Bayangkan seperti membuat lembar kerja baru di Excel.',
        },
        {
          code: 'input id age care_hours;',
          explanation:
            'Menentukan tiga kolom data, yaitu nomor responden, usia, dan waktu caregiving dalam jam per hari.',
        },
        {
          code: 'datalines;',
          explanation:
            'Memberi tahu SAS bahwa data akan ditulis langsung pada baris-baris berikutnya.',
        },
        {
          code: '1 65 4',
          explanation:
            'Responden nomor 1 berusia 65 tahun dan melakukan caregiving selama 4 jam per hari.',
        },
        {
          code: 'run;',
          explanation:
            'Menandai akhir suatu langkah dan meminta SAS menjalankannya.',
        },
        {
          code: 'proc print data=elderly;',
          explanation:
            'Menampilkan isi dataset elderly dalam bentuk tabel.',
        },
        {
          code: 'proc means data=elderly;',
          explanation:
            'Menghitung statistik deskriptif seperti jumlah observasi, rata-rata, simpangan baku, nilai minimum, dan maksimum.',
        },
        {
          code: 'var care_hours;',
          explanation:
            'Menentukan bahwa statistik dihitung untuk variabel care_hours.',
        },
        {
          code: 'proc sgplot data=elderly;',
          explanation:
            'Memanggil prosedur SAS untuk membuat grafik.',
        },
        {
          code: 'scatter x=id y=care_hours;',
          explanation:
            'Membuat grafik titik dengan nomor responden pada sumbu X dan waktu caregiving pada sumbu Y. Setiap titik mewakili satu responden.',
        },
      ],

      interpretation: [
        'Dataset memiliki 6 observasi dan 3 variabel.',
        'Total waktu caregiving seluruh responden adalah 21 jam per hari.',
        'Rata-rata waktu caregiving adalah 3,5 jam per hari.',
        'Simpangan baku waktu caregiving sekitar 1,87 jam.',
        'Responden nomor 3 memiliki waktu caregiving tertinggi, yaitu 6 jam.',
        'Responden nomor 6 memiliki waktu caregiving terendah, yaitu 1 jam.',
        'Grafik membantu melihat perbedaan waktu caregiving antarresponden.',
        'Data ini bersifat fiktif dan tidak dapat digunakan untuk menyimpulkan kondisi seluruh populasi.',
      ],

      exercises: [
        {
          title: 'Menjalankan Program SAS Pertama',

          instruction:
            'Jalankan program dan perhatikan jumlah observasi serta variabel dalam dataset.',

          hint:
            'Buka bagian Data atau Results setelah menekan tombol Run.',

          expectedResult:
            'Dataset memiliki 6 observasi dan 3 variabel.',
        },
        {
          title: 'Mengubah Nilai Data',

          instruction:
            'Ubah waktu caregiving responden pertama dari 4 menjadi 8 jam, kemudian jalankan kembali program.',

          hint:
            'Ubah baris 1 65 4 menjadi 1 65 8.',

          expectedResult:
            'Rata-rata caregiving meningkat dari 3,5 menjadi sekitar 4,17 jam. Posisi titik responden pertama pada grafik juga berubah.',
        },
        {
          title: 'Menambahkan Responden Baru',

          instruction:
            'Kembalikan data awal, kemudian tambahkan satu responden baru dan jalankan program.',

          hint:
            'Tambahkan baris 7 80 7 sebelum titik koma penutup DATALINES.',

          expectedResult:
            'Dataset memiliki 7 observasi, rata-rata caregiving menjadi 4 jam, dan grafik memiliki satu titik tambahan.',
        },
        {
          title: 'Menganalisis Variabel Lain',

          instruction:
            'Hitung rata-rata usia responden sebagai pengganti rata-rata waktu caregiving.',

          hint:
            'Ubah var care_hours; menjadi var age; pada PROC MEANS.',

          expectedResult:
            'Rata-rata usia responden adalah sekitar 71,33 tahun.',
        },
        {
          title: 'Mengubah Variabel Grafik',

          instruction:
            'Buat grafik hubungan antara usia dan waktu caregiving.',

          hint:
            'Ubah scatter x=id y=care_hours; menjadi scatter x=age y=care_hours;.',

          expectedResult:
            'Sumbu X menampilkan usia responden, sedangkan sumbu Y tetap menampilkan waktu caregiving.',
        },
        {
          title: 'Mengenali Kesalahan Sintaks',

          instruction:
            'Hapus titik koma setelah perintah data elderly, kemudian jalankan kembali program.',

          hint:
            'Perhatikan pesan kesalahan pada bagian Log.',

          expectedResult:
            'Program menampilkan pesan kesalahan karena sintaks DATA STEP tidak valid.',
        },
      ],
    },
    {
      "id": "phd-caregiver-intro",
      "title": "Mini Lab PhD — Memulai dataset caregiving",
      "description": "Buat dataset dan ringkas dua variabel numerik. Seluruh angka adalah data simulasi, bukan data individu tesis.",
      "initialCode": "/* SIMULASI PEMBELAJARAN - bukan data individu tesis.\n   Target satu baris per orang pada satu waktu; raw memiliki duplikasi sengaja. Satuan care_hours_week = jam/minggu;\n   activity_mets_h_day = MET.jam/hari; skip_breakfast = 0 tidak, 1 ya. */\ndata care_raw;\n  input id age care_hours_week activity_mets_h_day skip_breakfast;\n  datalines;\n1 62 0 33 0\n2 65 0 35 0\n3 68 0 34 1\n4 71 0 36 0\n5 74 0 37 1\n6 63 2 35 0\n7 66 3 32 1\n8 69 4 36 0\n9 72 5 34 1\n10 75 6 37 0\n11 64 7 35 1\n12 67 10 38 1\n13 70 14 36 0\n14 73 21 40 1\n15 76 28 39 0\n16 67 . 35 0\n17 69 -2 36 1\n18 72 10 . 0\n19 74 0 37 2\n3 68 0 34 1\n;\nrun;\n\nproc print data=care_raw;\nrun;\n\nproc means data=care_raw n nmiss;\n  var care_hours_week activity_mets_h_day;\nrun;\n",
      "codeExplanations": [
        {
          "code": "input id age care_hours_week activity_mets_h_day skip_breakfast;",
          "explanation": "Lima kolom data simulasi. Caregiving dicatat per minggu; aktivitas dalam MET·jam/hari; outcome melewatkan sarapan 0/1."
        },
        {
          "code": "proc means data=care_raw n nmiss;",
          "explanation": "Menghitung jumlah nilai tersedia dan hilang pada masing-masing variabel, sebelum cleaning."
        }
      ],
      "interpretation": [
        "Terdapat 20 observasi dan 5 variabel; ID 3 muncul dua kali.",
        "Caregiving n=19 dan nmiss=1; aktivitas fisik n=19 dan nmiss=1.",
        "Durasi −2 dan kode 2 masih ada dalam raw; jangan menafsirkan rata-rata sebelum pemeriksaan."
      ],
      "exercises": [
        {
          "title": "Mengenali raw",
          "instruction": "Jalankan PROC PRINT dan hitung apakah 20 baris semuanya unik.",
          "expectedResult": "Ada 19 ID unik; ID 3 muncul dua kali."
        },
        {
          "title": "Bedakan satuan",
          "instruction": "Jelaskan satuan care_hours_week dan activity_mets_h_day.",
          "expectedResult": "Jam/minggu dan MET·jam/hari; bukan satuan energi yang dapat langsung dikurangkan."
        }
      ]
    },
  ],


  takeaways: [
    'SAS membantu peneliti mengubah data mentah menjadi informasi.',
    'Dataset terdiri dari observasi dan variabel.',
    'Library adalah tempat mengakses dan menyimpan dataset.',
    'DATA step digunakan untuk menyiapkan data.',
    'PROC step digunakan untuk menjalankan prosedur tertentu.',
    'Results menampilkan tabel, statistik, dan grafik.',
    'Log membantu mendeteksi masalah selama program dijalankan.',
    'Hasil statistik harus ditafsirkan sesuai konteks penelitian.',
    "SAS membantu menghasilkan analisis yang dapat ditelusuri; jangan menyamakan hasil program simulasi dengan hasil tesis.",
  ],

  quiz: {
    question:
      'Jika seorang peneliti ingin menghitung rata-rata waktu caregiving dari dataset yang sudah tersedia, perintah manakah yang paling tepat?',

    options: [
      'DATA step',
      'PROC MEANS',
      'PROC PRINT',
      'LIBNAME',
    ],

    answer: 'PROC MEANS',

    explanation:
      'PROC MEANS digunakan untuk menghitung statistik deskriptif seperti rata-rata, simpangan baku, nilai minimum, dan maksimum. DATA step biasanya digunakan untuk menyiapkan data, sedangkan PROC PRINT menampilkan isi dataset.',
  },

  glossary: [
    {
      term: 'SAS',
      definition:
        'Perangkat lunak untuk mengelola dan menganalisis data.',
    },
    {
      term: 'Dataset',
      definition:
        'Kumpulan data yang disusun dalam bentuk tabel.',
    },
    {
      term: 'Observation',
      definition:
        'Satu baris dalam dataset yang mewakili satu unit pengamatan.',
    },
    {
      term: 'Variable',
      definition:
        'Karakteristik yang diukur dan disimpan dalam kolom dataset.',
    },
    {
      term: 'Library',
      definition:
        'Tempat SAS mengakses dan menyimpan kumpulan dataset.',
    },
    {
      term: 'WORK',
      definition:
        'Library sementara yang umumnya hanya tersedia selama sesi SAS berlangsung.',
    },
    {
      term: 'DATA Step',
      definition:
        'Bagian program SAS untuk membuat atau mengubah dataset.',
    },
    {
      term: 'PROC Step',
      definition:
        'Bagian program SAS untuk menjalankan prosedur tertentu.',
    },
    {
      term: 'Syntax',
      definition:
        'Aturan penulisan perintah dalam bahasa pemrograman.',
    },
    {
      term: 'Log',
      definition:
        'Catatan mengenai proses, peringatan, dan kesalahan program.',
    },
    {
      term: 'Output',
      definition:
        'Hasil program berupa data, tabel, statistik, atau grafik.',
    },
    {
      term: 'Caregiving Time',
      definition:
        'Jumlah waktu yang digunakan untuk merawat atau membantu orang lain.',
    },
  ],
}

export default lesson