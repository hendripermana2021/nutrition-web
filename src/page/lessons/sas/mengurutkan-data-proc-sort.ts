
import type { StudyLesson } from '../lessonTypes'

// Pengayaan tesis S2 Ivo Yuliana (2026), Ehime University.
// Lab tambahan menggunakan data sintetis; bukan data individual atau code SAS asli tesis.
// Opsi SAS lanjutan perlu dijalankan pada SAS nyata jika belum didukung simulator.

const lesson: StudyLesson = {
  topic: 'Mengurutkan Data (PROC SORT)',
  title: 'Mengurutkan Data dan Memeriksa Duplikasi',
  englishTitle: 'PROC SORT',

  introduction:
    'PROC SORT adalah prosedur SAS untuk mengurutkan observasi berdasarkan satu atau beberapa variabel. Pengurutan membantu peneliti membaca data, menemukan nilai ekstrem, memeriksa duplikasi, dan menyiapkan dataset sebelum penggabungan. PROC SORT mengubah urutan baris, bukan nilai yang tersimpan di dalamnya, kecuali jika menggunakan opsi penghapusan duplikasi.',

  objectives: [
    'Memahami fungsi PROC SORT.',
    'Mengurutkan data berdasarkan variabel tertentu.',
    'Membedakan Ascending dan Descending.',
    'Memahami pengurutan berdasarkan beberapa variabel.',
    'Membedakan duplikasi dan pengukuran berulang.',
    'Menyiapkan dataset sebelum MERGE.',
    "Membedakan pengurutan, duplikasi identik dan pengukuran berulang pada dataset caregiver.",
  ],

  analogy:
    "PROC SORT seperti mengurutkan kartu nama menurut nomor peserta. Kartu dengan nomor sama dapat ditemukan berdekatan, tetapi belum tentu boleh dibuang karena mungkin berasal dari kunjungan berbeda.",

  map: [
    'Pilih dataset',
    'Tentukan variabel BY',
    'Tentukan arah pengurutan',
    'Urutkan observasi',
    'Periksa hasil dan duplikasi',
    'Gunakan dataset untuk analisis',
  ],

  formula: `/* Ascending order */
proc sort data=elderly;
  by age;
run;

/* Descending order */
proc sort data=elderly;
  by descending protein;
run;

/* Multiple sorting keys */
proc sort data=elderly out=sorted_data;
  by id visit;
run;

/* Remove duplicate keys */
proc sort data=elderly out=unique_data nodupkey;
  by id visit;
run;`,

  sections: [
    {
      title: 'Dasar Penggunaan PROC SORT',

      paragraphs: [
        'PROC SORT mengatur kembali posisi observasi berdasarkan nilai variabel yang ditentukan pada statement BY. Secara default, SAS mengurutkan nilai dari kecil ke besar.',
        'Pengurutan tidak mengubah hubungan antarvariabel dalam satu observasi. Ketika sebuah baris dipindahkan, seluruh nilai pada baris tersebut ikut berpindah.',
      ],

      points: [
        'DATA=: menentukan dataset sumber.',
        'BY: menentukan variabel pengurutan.',
        'Ascending: urutan dari kecil ke besar.',
        'Descending: urutan dari besar ke kecil.',
        'Variabel karakter umumnya diurutkan berdasarkan aturan kolasi yang digunakan.',
        'Tanpa OUT=, PROC SORT dapat mengganti dataset sumber dengan hasil pengurutan.',
      ],
    },

    {
      title: 'Ascending dan Descending',

      paragraphs: [
        'Ascending digunakan untuk melihat nilai dari yang terkecil hingga terbesar. Descending digunakan untuk melihat nilai dari yang terbesar hingga terkecil.',
        'Dalam penelitian gizi, pengurutan dapat membantu menemukan responden dengan asupan protein paling rendah atau paling tinggi untuk pemeriksaan lebih lanjut.',
      ],

      points: [
        'BY age; mengurutkan usia dari termuda ke tertua.',
        'BY protein; mengurutkan protein dari terendah ke tertinggi.',
        'BY DESCENDING protein; mengurutkan protein dari tertinggi ke terendah.',
        'Numeric missing value berada sebelum angka biasa dalam urutan menaik SAS.',
        'Nilai tertinggi atau terendah belum tentu merupakan kesalahan.',
      ],
    },

    {
      title: 'Pengurutan Berdasarkan Beberapa Variabel',

      paragraphs: [
        'PROC SORT dapat menggunakan lebih dari satu variabel sebagai kunci pengurutan. Variabel pertama menjadi prioritas utama, sedangkan variabel berikutnya digunakan ketika nilai sebelumnya sama.',
        'Misalnya, BY id visit; mengelompokkan observasi berdasarkan ID, kemudian mengurutkan nomor kunjungan untuk setiap responden.',
      ],

      points: [
        'BY id visit; mengurutkan ID terlebih dahulu, kemudian kunjungan.',
        'BY id DESCENDING visit; menampilkan kunjungan terbaru terlebih dahulu dalam setiap ID jika nomor kunjungan mengikuti waktu.',
        'Urutan variabel BY menentukan prioritas pengurutan.',
        'Jika seluruh kunci sama, diperlukan aturan tambahan untuk menentukan prioritas observasi.',
      ],
    },

    {
      title: 'Menyimpan Hasil dengan OUT=',

      paragraphs: [
        'Opsi OUT= digunakan untuk menyimpan hasil pengurutan sebagai dataset baru. Dengan demikian, dataset sumber tetap tersedia dalam kondisi sebelumnya.',
        'Menjaga dataset sumber penting dalam penelitian karena peneliti perlu mengetahui bagaimana data berubah selama proses pengolahan.',
      ],

      points: [
        'DATA=elderly: dataset sumber.',
        'OUT=sorted_data: dataset hasil pengurutan.',
        'Dataset sumber tetap tersedia jika nama OUT berbeda.',
        'Simpan data mentah sebelum melakukan transformasi.',
        'Gunakan nama dataset yang menjelaskan tujuan pengolahan.',
      ],
    },

    {
      title: 'Duplikasi dan NODUPKEY',

      paragraphs: [
        'Duplikasi terjadi ketika beberapa observasi memiliki kunci yang sama menurut definisi penelitian. Namun, ID yang muncul lebih dari sekali belum tentu merupakan kesalahan.',
        'NODUPKEY mempertahankan satu observasi untuk setiap kombinasi variabel BY. Penggunaan kunci yang salah dapat menyebabkan observasi yang sebenarnya valid ikut terhapus.',
      ],

      points: [
        'NODUPKEY: menghapus observasi dengan kombinasi kunci BY yang berulang.',
        'BY id; mempertahankan satu observasi untuk setiap ID.',
        'BY id visit; mempertahankan satu observasi untuk setiap kombinasi ID dan kunjungan.',
        'DUPOUT=: menyimpan observasi yang dibuang oleh NODUPKEY.',
        'Pengukuran berulang bukan otomatis duplikasi.',
        'Periksa aturan pemilihan observasi sebelum menghapus data.',
      ],
    },

    {
      title: 'Menyiapkan Dataset Sebelum MERGE',

      paragraphs: [
        'MERGE dengan statement BY membutuhkan dataset yang telah diurutkan atau memiliki indeks yang sesuai dengan kunci penggabungan.',
        'Jika informasi demografi dan informasi gizi berada dalam dataset terpisah, keduanya dapat diurutkan berdasarkan ID sebelum digabungkan.',
      ],

      points: [
        'Urutkan dataset pertama berdasarkan ID.',
        'Urutkan dataset kedua berdasarkan ID.',
        'Pastikan tipe variabel ID sesuai.',
        'Periksa apakah ID memiliki duplikasi.',
        'Gabungkan dataset menggunakan MERGE dan BY.',
        'Periksa jumlah observasi setelah penggabungan.',
      ],
    },
    {
      title: "Studi kasus tesis S2 dan pengembangan S3",
      paragraphs: [
        "Kedua analisis tesis potong lintang. Pada CARE_RAW latihan, tiap ID semestinya mewakili satu responden pada satu periode. ID 3 muncul dua kali dengan isi identik. Pada S3 longitudinal, beberapa baris ID sama dapat benar karena kunjungan berbeda; kunci dapat berupa id dan visit/time.",
        "Gunakan OUT= untuk mempertahankan dataset asli. NODUPKEY menyimpan satu observasi per kombinasi variabel BY, bukan memastikan seluruh kolom identik; DUPOUT= dapat menyimpan baris yang tidak diteruskan. Lab ini membuang satu baris hanya karena duplikat identik sudah diketahui. Jika data nyata memuat nilai berbeda pada ID sama, telusuri sumber dan aturan retensi sebelum menghapus.",
        "Pengembangan S3: verifikasi satuan analisis, identitas unik, waktu pengukuran, dan sorting sebelum MERGE; hindari many-to-many merge tanpa tujuan dan pemeriksaan. Catat jumlah raw, duplikat dan unique.",
        "Rujukan: Ivo Yuliana (2026), Associations of Caregiving Time with Dietary Habits and Lifestyles Among Japanese Adults, tesis S2 Ehime University, Metode Studi 1–2 dan Tabel 1–4; WHO Basic Epidemiology (2006), bab 3–4; FAO Dietary Assessment (2018), bab 3.6–3.9 (mutu dan pengukuran data). Dokumentasi SAS: Base SAS 9.4 Procedures Guide, SORT Procedure (https://documentation.sas.com/api/docsets/proc/9.4/content/proc.pdf?locale=en#page=2430).",
      ],
    },
  ],

  example:
    'Seorang peneliti memiliki data asupan protein perempuan lansia yang dikumpulkan pada beberapa kunjungan. Dengan mengurutkan data berdasarkan ID dan nomor kunjungan, peneliti dapat melihat perubahan asupan protein setiap responden. Menghapus duplikasi hanya berdasarkan ID akan menyebabkan kunjungan lain yang valid ikut terhapus.',

  sasLabs: [
    {
      id: 'proc-sort-basic',

      title: 'Lab 1 — Mengurutkan Data Penelitian',

      description:
        'Pelajari bagaimana PROC SORT mengubah urutan observasi berdasarkan usia, protein, dan waktu caregiving tanpa mengubah nilai asli.',

      initialCode: `/* Create unsorted dataset */
data elderly;
  input id age protein care_hours;
  datalines;
4 72 50 5
1 65 70 2
6 78 55 6
3 70 80 1
2 68 60 4
5 75 65 3
;
run;

/* Original observations */
proc print data=elderly;
run;

/* Sort by age */
proc sort data=elderly;
  by age;
run;

proc print data=elderly;
run;

/* Sort by protein */
proc sort data=elderly;
  by protein;
run;

proc print data=elderly;
run;

/* Inspect sorting metadata */
proc contents data=elderly;
run;

/* Verify numeric statistics */
proc means data=elderly;
  var protein;
run;`,

      codeExplanations: [
        {
          code: 'proc sort data=elderly;',
          explanation:
            'Menjalankan prosedur pengurutan pada dataset elderly.',
        },
        {
          code: 'by age;',
          explanation:
            'Mengurutkan observasi berdasarkan usia dari terkecil ke terbesar.',
        },
        {
          code: 'by protein;',
          explanation:
            'Mengurutkan observasi berdasarkan asupan protein.',
        },
        {
          code: 'proc contents data=elderly;',
          explanation:
            'Memeriksa metadata, termasuk informasi pengurutan terakhir.',
        },
        {
          code: 'proc means data=elderly;',
          explanation:
            'Memastikan statistik numerik tidak berubah hanya karena pengurutan.',
        },
      ],

      interpretation: [
        'Dataset memiliki 6 observasi dan 4 variabel.',
        'Pengurutan pertama menyusun usia dari 65 hingga 78 tahun.',
        'Pengurutan kedua menyusun protein dari 50 hingga 80 gram.',
        'Sorted By terakhir adalah protein.',
        'Rata-rata protein tetap 63,33 gram.',
        'Tidak ada observasi yang dihapus.',
        'Seluruh nilai dalam satu baris berpindah bersama-sama.',
      ],

      exercises: [
        {
          title: 'Mengurutkan Berdasarkan ID',

          instruction:
            'Ubah statement BY pertama menjadi by id;.',

          expectedResult:
            'Observasi diurutkan dari ID 1 hingga 6.',
        },
        {
          title: 'Mengurutkan Waktu Caregiving',

          instruction:
            'Ubah statement by protein; menjadi by care_hours;.',

          expectedResult:
            'Observasi diurutkan berdasarkan waktu caregiving dari 1 hingga 6 jam.',
        },
        {
          title: 'Memeriksa Metadata',

          instruction:
            'Periksa hasil PROC CONTENTS setelah mengubah variabel pengurutan.',

          expectedResult:
            'Sorted By menunjukkan variabel pengurutan terakhir.',
        },
        {
          title: 'Memeriksa Statistik',

          instruction:
            'Bandingkan rata-rata protein setelah menggunakan beberapa variabel pengurutan yang berbeda.',

          expectedResult:
            'Rata-rata protein tetap sekitar 63,33 gram.',
        },
      ],
    },

    {
      id: 'proc-sort-repeated-measurements',

      title: 'Lab 2 — Memeriksa Pengukuran Berulang',

      description:
        'Pelajari mengapa ID yang sama tidak selalu menunjukkan data duplikat, khususnya pada penelitian dengan beberapa kunjungan.',

      initialCode: `/* Repeated dietary measurements */
data visits;
  input id visit protein;
  datalines;
2 2 65
1 3 75
3 1 55
1 1 60
2 1 50
1 2 70
3 2 65
;
run;

/* Inspect original observations */
proc print data=visits;
run;

/* Group observations by ID */
proc sort data=visits;
  by id;
run;

proc print data=visits;
run;

/* Count measurements per participant */
proc freq data=visits;
  tables id;
run;

/* Check participant and visit combinations */
proc freq data=visits;
  tables id*visit;
run;`,

      codeExplanations: [
        {
          code: 'input id visit protein;',
          explanation:
            'Membuat dataset yang memiliki ID responden, nomor kunjungan, dan asupan protein.',
        },
        {
          code: 'by id;',
          explanation:
            'Mengelompokkan observasi berdasarkan ID melalui pengurutan.',
        },
        {
          code: 'tables id;',
          explanation:
            'Menghitung jumlah observasi untuk setiap responden.',
        },
        {
          code: 'tables id*visit;',
          explanation:
            'Memeriksa frekuensi setiap kombinasi ID dan nomor kunjungan.',
        },
      ],

      interpretation: [
        'Dataset memiliki 7 observasi dari 3 responden.',
        'Responden 1 memiliki 3 kunjungan.',
        'Responden 2 memiliki 2 kunjungan.',
        'Responden 3 memiliki 2 kunjungan.',
        'ID yang berulang merupakan pengukuran berulang yang valid.',
        'Setiap kombinasi ID dan kunjungan hanya muncul satu kali.',
        'Menghapus duplikasi berdasarkan ID saja akan membuang empat observasi yang valid.',
        'Pengurutan berdasarkan ID saja belum menjamin urutan nomor kunjungan.',
      ],

      exercises: [
        {
          title: 'Menghitung Jumlah Kunjungan',

          instruction:
            'Periksa hasil PROC FREQ untuk variabel id.',

          expectedResult:
            'Frekuensi ID 1 adalah 3, sedangkan ID 2 dan 3 masing-masing 2.',
        },
        {
          title: 'Menambahkan Duplikasi',

          instruction:
            'Tambahkan baris 1 2 70 pada DATALINES.',

          expectedResult:
            'Dataset memiliki 8 observasi dan kombinasi ID 1 dengan visit 2 muncul dua kali.',
        },
        {
          title: 'Menambahkan Kunjungan Valid',

          instruction:
            'Reset kode dan tambahkan baris 3 3 70.',

          expectedResult:
            'Dataset memiliki 8 observasi tanpa kombinasi ID dan visit yang berulang.',
        },
      ],
    },

    {
      id: 'proc-sort-before-merge',

      title: 'Lab 3 — Menyiapkan Dataset Sebelum MERGE',

      description:
        'Urutkan dataset demografi dan asupan gizi sebelum menggabungkannya berdasarkan ID responden.',

      initialCode: `/* Demographic dataset */
data demographic;
  input id age care_hours;
  datalines;
3 70 5
1 65 2
4 72 6
2 68 3
;
run;

/* Nutrition dataset */
data nutrition;
  input id protein energy;
  datalines;
2 60 1800
4 50 1600
1 70 2000
3 55 1700
;
run;

/* Sort both datasets */
proc sort data=demographic;
  by id;
run;

proc sort data=nutrition;
  by id;
run;

/* Merge sorted datasets */
data combined;
  merge demographic nutrition;
  by id;
run;

/* Inspect merged dataset */
proc print data=combined;
run;

proc contents data=combined;
run;

/* Analyze combined variables */
proc means data=combined;
  var age care_hours protein energy;
run;`,

      codeExplanations: [
        {
          code: 'proc sort data=demographic;',
          explanation:
            'Menyiapkan dataset demografi untuk penggabungan berdasarkan ID.',
        },
        {
          code: 'proc sort data=nutrition;',
          explanation:
            'Mengurutkan dataset gizi menggunakan kunci yang sama.',
        },
        {
          code: 'merge demographic nutrition;',
          explanation:
            'Menggabungkan informasi dari kedua dataset.',
        },
        {
          code: 'by id;',
          explanation:
            'Mencocokkan observasi berdasarkan ID responden.',
        },
        {
          code: 'proc print data=combined;',
          explanation:
            'Memeriksa apakah informasi setiap responden telah digabungkan dengan benar.',
        },
      ],

      interpretation: [
        'Dataset demographic memiliki 4 observasi dan 3 variabel.',
        'Dataset nutrition memiliki 4 observasi dan 3 variabel.',
        'Kedua dataset diurutkan berdasarkan ID.',
        'Dataset combined memiliki 4 observasi dan 5 variabel.',
        'ID digunakan sebagai kunci penggabungan.',
        'Rata-rata protein adalah 58,75 gram.',
        'Rata-rata waktu caregiving adalah 4 jam.',
        'Informasi demografi dan gizi sekarang berada dalam satu dataset.',
      ],

      exercises: [
        {
          title: 'Menguji Dataset Tidak Terurut',

          instruction:
            'Hapus PROC SORT untuk dataset nutrition, kemudian jalankan kembali.',

          expectedResult:
            'Engine menampilkan error karena dataset belum diurutkan berdasarkan ID.',
        },
        {
          title: 'Menambahkan Responden Baru',

          instruction:
            'Reset kode dan tambahkan baris 5 75 2100 pada dataset nutrition.',

          expectedResult:
            'Dataset combined memiliki 5 observasi. Age dan care_hours untuk ID 5 menjadi missing.',
        },
        {
          title: 'Memeriksa ID Duplikat',

          instruction:
            'Reset kode dan tambahkan baris 1 80 2200 pada dataset nutrition.',

          expectedResult:
            'Simulator menolak MERGE karena implementasi saat ini membutuhkan kunci unik.',
        },
      ],
    },
    {
      "id": "phd-caregiver-sort",
      "title": "Mini Lab PhD — Sort dan audit duplikasi",
      "description": "Urutkan berdasarkan ID dan simpan baris duplikat ke dataset tersendiri. Seluruh angka adalah data simulasi, bukan data individu tesis.",
      "initialCode": "/* SIMULASI PEMBELAJARAN - bukan data individu tesis.\n   Target satu baris per orang pada satu waktu; raw memiliki duplikasi sengaja. Satuan care_hours_week = jam/minggu;\n   activity_mets_h_day = MET.jam/hari; skip_breakfast = 0 tidak, 1 ya. */\ndata care_raw;\n  input id age care_hours_week activity_mets_h_day skip_breakfast;\n  datalines;\n1 62 0 33 0\n2 65 0 35 0\n3 68 0 34 1\n4 71 0 36 0\n5 74 0 37 1\n6 63 2 35 0\n7 66 3 32 1\n8 69 4 36 0\n9 72 5 34 1\n10 75 6 37 0\n11 64 7 35 1\n12 67 10 38 1\n13 70 14 36 0\n14 73 21 40 1\n15 76 28 39 0\n16 67 . 35 0\n17 69 -2 36 1\n18 72 10 . 0\n19 74 0 37 2\n3 68 0 34 1\n;\nrun;\n\n/* Periksa raw; ID 3 adalah duplikat identik pada data latihan ini. */\nproc sort data=care_raw out=care_sorted;\n  by id;\nrun;\n\nproc sort data=care_sorted out=care_unique nodupkey dupout=care_duplicates;\n  by id;\nrun;\n\nproc print data=care_unique;\nrun;\n\nproc print data=care_duplicates;\nrun;\n",
      "codeExplanations": [
        {
          "code": "proc sort data=care_raw out=care_sorted;",
          "explanation": "Mengurutkan ke dataset baru tanpa mengubah raw."
        },
        {
          "code": "by id;",
          "explanation": "Memakai id sebagai kunci satu kali pengukuran dalam latihan."
        },
        {
          "code": "nodupkey dupout=care_duplicates",
          "explanation": "Mempertahankan satu baris per ID dan menyimpan baris lain; butuh dukungan opsi pada SAS."
        }
      ],
      "interpretation": [
        "CARE_RAW tetap 20 baris.",
        "CARE_UNIQUE berisi 19 ID, CARE_DUPLICATES berisi 1 baris ID 3 yang identik.",
        "Pada SAS nyata, DUPOUT dapat diaudit. Simulator mungkin belum mendukung DUPOUT; bila demikian, gunakan SAS atau periksa tabel ID terlebih dahulu."
      ],
      "exercises": [
        {
          "title": "Cek baris duplikat",
          "instruction": "Bandingkan ID 3 di raw dan duplikat.",
          "expectedResult": "Kedua baris identik pada kelima kolom."
        },
        {
          "title": "Pikirkan format longitudinal",
          "instruction": "Jika ID 3 muncul pada baseline dan follow-up, apakah BY id NODUPKEY masih tepat?",
          "expectedResult": "Tidak; verifikasi unit pengamatan dan gunakan kunci id + visit/time jika memang pengukuran berulang."
        }
      ]
    },
  ],

  takeaways: [
    'PROC SORT mengubah urutan observasi tanpa mengubah nilai asli.',
    'BY menentukan variabel pengurutan.',
    'Ascending mengurutkan dari kecil ke besar.',
    'Descending mengurutkan dari besar ke kecil.',
    'OUT= dapat mempertahankan dataset sumber.',
    'NODUPKEY harus digunakan dengan definisi kunci yang benar.',
    'ID yang berulang belum tentu merupakan duplikasi.',
    'Pengurutan penting sebelum MERGE berdasarkan BY.',
    "Jangan menyamakan semua ID berulang dengan kesalahan; definisi kunci dan bukti duplikasi menentukan tindakan.",
  ],

  quiz: {
    question:
      'Seorang responden memiliki tiga kunjungan penelitian dengan ID yang sama. Apa risiko menggunakan NODUPKEY dengan BY id;?',

    options: [
      'Dua kunjungan yang valid dapat terhapus',
      'Seluruh kunjungan otomatis menjadi lebih akurat',
      'Nilai protein berubah menjadi Character',
      'Jumlah variabel bertambah',
    ],

    answer:
      'Dua kunjungan yang valid dapat terhapus',

    explanation:
      'NODUPKEY mempertahankan satu observasi untuk setiap kombinasi kunci BY. Jika hanya menggunakan ID, kunjungan lain dari responden yang sama dapat dianggap sebagai duplikasi.',
  },

  glossary: [
    {
      term: 'PROC SORT',
      definition:
        'Prosedur SAS untuk mengurutkan observasi berdasarkan variabel tertentu.',
    },
    {
      term: 'BY Variable',
      definition:
        'Variabel yang digunakan sebagai kunci pengurutan.',
    },
    {
      term: 'Ascending',
      definition:
        'Urutan dari nilai terkecil ke terbesar.',
    },
    {
      term: 'Descending',
      definition:
        'Urutan dari nilai terbesar ke terkecil.',
    },
    {
      term: 'OUT=',
      definition:
        'Opsi untuk menentukan dataset hasil pengurutan.',
    },
    {
      term: 'NODUPKEY',
      definition:
        'Opsi untuk mempertahankan satu observasi per kombinasi kunci BY.',
    },
    {
      term: 'DUPOUT=',
      definition:
        'Opsi untuk menyimpan observasi yang dibuang oleh NODUPKEY.',
    },
    {
      term: 'Composite Key',
      definition:
        'Kunci yang dibentuk dari kombinasi beberapa variabel.',
    },
    {
      term: 'Repeated Measurement',
      definition:
        'Pengukuran yang dilakukan beberapa kali terhadap responden yang sama.',
    },
    {
      term: 'Sorted Information',
      definition:
        'Metadata yang menjelaskan pengurutan suatu dataset.',
    },
  ],
}

export default lesson
