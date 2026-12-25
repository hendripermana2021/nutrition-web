
import type { StudyLesson } from '../lessonTypes'

// Pengayaan tesis S2 Ivo Yuliana (2026), Ehime University.
// Lab tambahan menggunakan data sintetis; bukan data individual atau code SAS asli tesis.
// Opsi SAS lanjutan perlu dijalankan pada SAS nyata jika belum didukung simulator.

const lesson: StudyLesson = {
  topic: 'Memeriksa Struktur (PROC CONTENTS)',
  title: 'Mengenal dan Memeriksa Struktur Dataset',
  englishTitle: 'PROC CONTENTS',

  introduction:
    'Sebelum menganalisis data, peneliti perlu mengetahui bagaimana data tersebut disimpan. PROC CONTENTS adalah prosedur SAS untuk memeriksa struktur dataset, seperti jumlah baris, jumlah kolom, nama variabel, tipe data, panjang, format, dan label. Informasi mengenai struktur data ini disebut metadata.',

  objectives: [
    'Memahami fungsi PROC CONTENTS.',
    'Membedakan metadata dengan isi dataset.',
    'Mengenali tipe data numerik dan karakter.',
    'Menemukan kesalahan struktur sebelum analisis.',
    'Memeriksa perubahan dataset setelah pengolahan.',
    "Memeriksa kamus data, nama dan tipe variabel caregiving sebelum analisis.",
  ],

  analogy:
    "PROC CONTENTS seperti melihat label kotak: nama, jenis, ukuran, dan susunan isinya. Untuk melihat barang sebenarnya, gunakan PROC PRINT.",

  map: [
    'Siapkan dataset',
    'Jalankan PROC CONTENTS',
    'Periksa jumlah observasi',
    'Periksa nama dan tipe variabel',
    'Temukan ketidaksesuaian',
    'Validasi isi dataset',
    'Lanjutkan analisis',
  ],

  formula: `proc contents data=elderly;
run;

/* Menampilkan variabel sesuai urutan penyimpanan */
proc contents data=elderly varnum;
run;`,

  sections: [
    {
      title: 'Apa Itu Metadata?',

      paragraphs: [
        'Metadata adalah informasi yang menjelaskan sebuah data. Jika dataset berisi informasi usia, berat badan, dan asupan protein, metadata menjelaskan bagaimana setiap informasi tersebut disimpan.',
        'PROC CONTENTS membantu peneliti memahami struktur dataset tanpa harus membaca seluruh baris data.',
      ],

      points: [
        'Dataset Name: nama dataset.',
        'Observations: jumlah baris atau pengamatan.',
        'Variables: jumlah kolom.',
        'Name: nama variabel.',
        'Type: tipe data variabel.',
        'Length: panjang penyimpanan variabel.',
        'Format: aturan tampilan nilai.',
        'Label: deskripsi variabel.',
      ],
    },

    {
      title: 'Tipe Data Numerik dan Karakter',

      paragraphs: [
        'SAS memiliki dua tipe data utama, yaitu Numeric dan Character. Pemilihan tipe data menentukan bagaimana sebuah variabel dapat digunakan dalam pengolahan dan analisis.',
        'Angka yang terlihat seperti angka belum tentu disimpan sebagai data numerik. Misalnya, usia yang terbaca sebagai karakter saat impor tidak dapat langsung digunakan dalam perhitungan statistik numerik.',
      ],

      points: [
        'Numeric: angka yang dapat digunakan dalam perhitungan, seperti usia, berat badan, dan asupan protein.',
        'Character: teks atau kategori, seperti Female, Active, dan High.',
        'Simbol $ pada INPUT digunakan untuk mendefinisikan variabel karakter.',
        'Tanggal SAS umumnya disimpan sebagai angka dengan format tanggal tertentu.',
        'Kode identitas seperti 001 dapat disimpan sebagai karakter agar angka nol di depan tidak hilang.',
      ],
    },

    {
      title: 'Length, Format, dan Label',

      paragraphs: [
        'Selain nama dan tipe variabel, PROC CONTENTS dapat menampilkan atribut tambahan yang membantu peneliti memahami bagaimana data disimpan dan ditampilkan.',
        'Format hanya mengatur tampilan nilai, sedangkan label memberikan keterangan yang lebih mudah dipahami. Keduanya tidak selalu mengubah nilai asli yang disimpan.',
      ],

      points: [
        'Length: jumlah byte yang digunakan untuk menyimpan nilai.',
        'Format: mengatur bagaimana nilai ditampilkan.',
        'Informat: membantu SAS membaca nilai dari sumber data.',
        'Label: memberikan nama deskriptif pada variabel.',
        'Contoh label: protein menjadi Daily Protein Intake (g).',
        'VARNUM: menampilkan variabel sesuai urutan penyimpanannya.',
      ],
    },

    {
      title: 'Menemukan Kesalahan Struktur Dataset',

      paragraphs: [
        'PROC CONTENTS sangat berguna setelah mengimpor, menggabungkan, atau mengubah dataset. Peneliti dapat memeriksa apakah struktur hasil pengolahan sudah sesuai dengan rencana.',
        'Misalnya, apabila penelitian memiliki 100 responden tetapi dataset hasil hanya memiliki 60 observasi, peneliti perlu memeriksa kembali proses filtering atau penggabungan data.',
      ],

      points: [
        'Apakah jumlah observasi sesuai harapan?',
        'Apakah seluruh variabel penelitian tersedia?',
        'Apakah nama variabel sudah benar?',
        'Apakah variabel numerik tersimpan sebagai Numeric?',
        'Apakah variabel karakter memiliki panjang yang cukup?',
        'Apakah variabel baru berhasil dibuat setelah DATA Step?',
      ],
    },

    {
      title: 'PROC CONTENTS vs PROC PRINT',

      paragraphs: [
        'PROC CONTENTS dan PROC PRINT memiliki fungsi berbeda tetapi saling melengkapi. PROC CONTENTS menjelaskan struktur dataset, sedangkan PROC PRINT menampilkan nilai yang tersimpan.',
        'Struktur dataset yang benar belum menjamin seluruh nilainya benar. Oleh karena itu, gunakan prosedur tambahan untuk memeriksa kualitas data sebelum analisis.',
      ],

      points: [
        'PROC CONTENTS: memeriksa struktur dataset.',
        'PROC PRINT: melihat nilai setiap observasi.',
        'PROC MEANS: memeriksa distribusi data numerik.',
        'PROC FREQ: memeriksa distribusi data kategorik.',
        'PROC SGPLOT: memvisualisasikan pola data.',
      ],
    },
    {
      title: "Studi kasus tesis S2 dan pengembangan S3",
      paragraphs: [
        "Studi 1 tesis mengukur caregiving dalam jam/minggu, asupan dalam g/hari atau kcal/hari, dan aktivitas fisik dalam MET·jam/hari; Studi 2 mengukur kategori perilaku. Nama dan tipe kolom asli tidak tersedia. Dataset latihan menggunakan lima kolom numerik yang terdefinisi di kamus data.",
        "PROC CONTENTS memeriksa struktur dataset, bukan kebenaran nilai. Variabel skip_breakfast bertipe numerik walaupun angka 2 tidak diperbolehkan menurut aturan simulasi; nilai −2 pada caregiving juga harus diperiksa menggunakan PRINT, FREQ atau validasi DATA Step.",
        "Pengembangan S3: buat kamus data yang mendokumentasikan konstruk, nama, kode, tipe, satuan, periode rujukan, label, missing, nilai yang valid, dan asal variabel. Pastikan metadata sesuai saat menghubungkan baseline dan follow-up.",
        "Rujukan: Ivo Yuliana (2026), Associations of Caregiving Time with Dietary Habits and Lifestyles Among Japanese Adults, tesis S2 Ehime University, Metode Studi 1–2 dan Tabel 1–4; WHO Basic Epidemiology (2006), bab 3–4; FAO Dietary Assessment (2018), bab 3.6–3.9 (mutu dan pengukuran data).",
      ],
    },
  ],

  example:
    'Seorang peneliti memiliki dataset perempuan lansia yang berisi usia, berat badan, asupan protein, dan aktivitas fisik. Setelah menjalankan PROC CONTENTS, ia menemukan bahwa variabel protein tersimpan sebagai Character. Padahal protein seharusnya Numeric agar dapat dihitung rata-ratanya. Peneliti perlu memeriksa dan memperbaiki tipe variabel tersebut sebelum menjalankan analisis statistik.',

  sasLabs: [
    {
      id: 'proc-contents-basic',

      title: 'Lab 1 — Mengenal Struktur Dataset',

      description:
        'Gunakan PROC CONTENTS untuk mengenali jumlah observasi, nama variabel, dan tipe data dalam dataset penelitian.',

      initialCode: `/* Create research dataset */
data elderly;
  input id age gender $ protein activity $;
  datalines;
1 65 Female 60 Active
2 68 Female 55 Inactive
3 70 Female 70 Active
4 72 Female 50 Inactive
5 75 Female 65 Active
6 78 Female 60 Inactive
;
run;

/* Inspect dataset structure */
proc contents data=elderly;
run;

/* Display actual data */
proc print data=elderly;
run;

/* Numeric statistics */
proc means data=elderly;
  var age protein;
run;

/* Categorical statistics */
proc freq data=elderly;
  tables activity;
run;`,

      codeExplanations: [
        {
          code: 'input id age gender $ protein activity $;',
          explanation:
            'Membuat lima variabel. Gender dan activity merupakan variabel karakter karena menggunakan simbol $.',
        },
        {
          code: 'proc contents data=elderly;',
          explanation:
            'Menampilkan metadata dan struktur dataset elderly.',
        },
        {
          code: 'proc print data=elderly;',
          explanation:
            'Menampilkan nilai aktual setiap observasi.',
        },
        {
          code: 'proc means data=elderly;',
          explanation:
            'Menghitung statistik dari variabel numerik.',
        },
        {
          code: 'tables activity;',
          explanation:
            'Menghitung frekuensi setiap kategori aktivitas fisik.',
        },
      ],

      interpretation: [
        'Dataset memiliki 6 observasi dan 5 variabel.',
        'ID, age, dan protein merupakan variabel numerik.',
        'Gender dan activity merupakan variabel karakter.',
        'Rata-rata protein adalah 60 gram.',
        'Sebanyak 50% responden termasuk kategori Active.',
        'PROC CONTENTS menampilkan struktur, sedangkan PROC PRINT menampilkan isi dataset.',
      ],

      exercises: [
        {
          title: 'Mengenali Tipe Variabel',

          instruction:
            'Jalankan program dan identifikasi variabel Numeric serta Character.',

          expectedResult:
            'Terdapat 3 variabel Numeric dan 2 variabel Character.',
        },
        {
          title: 'Menambahkan Observasi',

          instruction:
            'Tambahkan satu responden baru pada DATALINES.',

          hint:
            'Tambahkan baris 7 80 Female 74 Active.',

          expectedResult:
            'Dataset memiliki 7 observasi dan tetap memiliki 5 variabel.',
        },
        {
          title: 'Menambahkan Variabel',

          instruction:
            'Tambahkan variabel weight pada INPUT dan masukkan berat badan untuk setiap responden.',

          hint:
            'Letakkan weight setelah activity $ dan tambahkan angka berat badan pada akhir setiap baris.',

          expectedResult:
            'Jumlah variabel bertambah menjadi 6 dan weight memiliki tipe Numeric.',
        },
        {
          title: 'Membandingkan Struktur dan Isi',

          instruction:
            'Ubah nilai protein responden pertama dari 60 menjadi 90.',

          expectedResult:
            'Struktur dataset tetap sama, tetapi rata-rata protein berubah.',
        },
      ],
    },

    {
      id: 'proc-contents-data-quality',

      title: 'Lab 2 — Menemukan Kesalahan Tipe Data',

      description:
        'Pelajari bagaimana kesalahan tipe variabel dapat memengaruhi analisis statistik dan bagaimana PROC CONTENTS membantu menemukannya.',

      initialCode: `/* Dataset with incorrect variable type */
data nutrition;
  input id age protein $;
  datalines;
1 65 40
2 68 50
3 70 60
4 72 70
5 75 80
;
run;

/* Inspect variable types */
proc contents data=nutrition;
run;

/* Display actual values */
proc print data=nutrition;
run;

/* Inspect protein categories */
proc freq data=nutrition;
  tables protein;
run;`,

      codeExplanations: [
        {
          code: 'input id age protein $;',
          explanation:
            'Protein sengaja didefinisikan sebagai Character meskipun nilainya terlihat seperti angka.',
        },
        {
          code: 'proc contents data=nutrition;',
          explanation:
            'Membantu menemukan bahwa protein memiliki tipe data yang tidak sesuai untuk perhitungan numerik.',
        },
        {
          code: 'proc print data=nutrition;',
          explanation:
            'Menampilkan isi dataset. Nilai karakter dapat terlihat sama seperti angka pada tabel.',
        },
        {
          code: 'input id age protein;',
          explanation:
            'Menghapus simbol $ agar protein dibaca sebagai variabel numerik saat dataset dibuat ulang.',
        },
      ],

      interpretation: [
        'Dataset memiliki 5 observasi dan 3 variabel.',
        'Protein tersimpan sebagai Character karena simbol $.',
        'Melihat isi dataset saja belum tentu cukup untuk mengetahui tipe variabel.',
        'Setelah tipe protein diperbaiki menjadi Numeric, rata-ratanya dapat dihitung.',
        'Rata-rata protein yang benar adalah 60 gram.',
      ],

      exercises: [
        {
          title: 'Menemukan Kesalahan',

          instruction:
            'Jalankan program dan periksa tipe variabel protein pada hasil PROC CONTENTS.',

          expectedResult:
            'Protein memiliki tipe Character.',
        },
        {
          title: 'Memperbaiki Tipe Data',

          instruction:
            'Hapus simbol $ setelah protein pada statement INPUT, kemudian jalankan kembali.',

          expectedResult:
            'Protein berubah menjadi Numeric karena dataset dibuat ulang.',
        },
        {
          title: 'Menjalankan Analisis Numerik',

          instruction:
            'Setelah memperbaiki tipe protein, tambahkan PROC MEANS pada akhir program.',

          hint: `proc means data=nutrition;
  var protein;
run;`,

          expectedResult:
            'Rata-rata protein adalah 60 gram.',
        },
        {
          title: 'Memeriksa Data Hilang',

          instruction:
            'Setelah memperbaiki tipe protein, ubah nilai protein responden pertama menjadi . dan jalankan PROC MEANS.',

          hint:
            'Gunakan proc means data=nutrition n nmiss mean;.',

          expectedResult:
            'N = 4, NMISS = 1, dan Mean = 65. Jumlah observasi dataset tetap 5.',
        },
      ],
    },
    {
      "id": "phd-caregiver-contents",
      "title": "Mini Lab PhD — Audit metadata caregiving",
      "description": "Periksa tipe, urutan dan nilai data. Seluruh angka adalah data simulasi, bukan data individu tesis.",
      "initialCode": "/* SIMULASI PEMBELAJARAN - bukan data individu tesis.\n   Target satu baris per orang pada satu waktu; raw memiliki duplikasi sengaja. Satuan care_hours_week = jam/minggu;\n   activity_mets_h_day = MET.jam/hari; skip_breakfast = 0 tidak, 1 ya. */\ndata care_raw;\n  input id age care_hours_week activity_mets_h_day skip_breakfast;\n  datalines;\n1 62 0 33 0\n2 65 0 35 0\n3 68 0 34 1\n4 71 0 36 0\n5 74 0 37 1\n6 63 2 35 0\n7 66 3 32 1\n8 69 4 36 0\n9 72 5 34 1\n10 75 6 37 0\n11 64 7 35 1\n12 67 10 38 1\n13 70 14 36 0\n14 73 21 40 1\n15 76 28 39 0\n16 67 . 35 0\n17 69 -2 36 1\n18 72 10 . 0\n19 74 0 37 2\n3 68 0 34 1\n;\nrun;\n\nproc contents data=care_raw varnum;\nrun;\n\nproc print data=care_raw;\n  var id care_hours_week skip_breakfast;\nrun;\n",
      "codeExplanations": [
        {
          "code": "input id age care_hours_week activity_mets_h_day skip_breakfast;",
          "explanation": "Lima kolom data simulasi. Caregiving dicatat per minggu; aktivitas dalam MET·jam/hari; outcome melewatkan sarapan 0/1."
        },
        {
          "code": "varnum",
          "explanation": "Meminta daftar variabel mengikuti posisi dalam dataset."
        },
        {
          "code": "proc print data=care_raw;",
          "explanation": "Menampilkan isi, bukan metadata."
        }
      ],
      "interpretation": [
        "CARE_RAW memiliki 5 variabel numerik.",
        "Nama care_hours_week menyatakan jam/minggu; activity_mets_h_day menyatakan MET·jam/hari.",
        "Kode 2 pada skip_breakfast terlihat pada PROC PRINT, meskipun tipe numerik pada CONTENTS sudah benar."
      ],
      "exercises": [
        {
          "title": "Cocokkan metadata",
          "instruction": "Bandingkan kolom dengan data dictionary di README.",
          "expectedResult": "Lima kolom sesuai nama dan tipe; satuan harus dipahami dari kamus, bukan hanya output metadata."
        },
        {
          "title": "Tentukan langkah lanjut",
          "instruction": "Apakah PROC CONTENTS sendiri mampu menemukan kode skip_breakfast=2?",
          "expectedResult": "Tidak; perlu memeriksa isi atau aturan validasi."
        }
      ]
    },
  ],

  takeaways: [
    'PROC CONTENTS digunakan untuk memeriksa metadata dataset.',
    'Observasi merupakan baris, sedangkan variabel merupakan kolom.',
    'Numeric digunakan untuk nilai numerik dan Character untuk teks atau kategori.',
    'Simbol $ pada INPUT mendefinisikan variabel karakter.',
    'Metadata yang benar belum menjamin isi data bebas kesalahan.',
    'Gunakan PROC CONTENTS sebelum dan setelah pengolahan data.',
    "Metadata yang benar belum menjamin nilai valid; pemeriksaan struktur dan pemeriksaan nilai berbeda.",
  ],

  quiz: {
    question:
      'PROC CONTENTS menunjukkan bahwa variabel protein memiliki tipe Character. Padahal variabel tersebut akan digunakan untuk menghitung rata-rata. Apa yang sebaiknya dilakukan?',

    options: [
      'Memeriksa dan memperbaiki tipe protein menjadi Numeric',
      'Menghapus seluruh dataset',
      'Mengabaikan tipe variabel',
      'Mengganti nama dataset saja',
    ],

    answer:
      'Memeriksa dan memperbaiki tipe protein menjadi Numeric',

    explanation:
      'Perhitungan rata-rata membutuhkan data numerik. PROC CONTENTS membantu menemukan ketidaksesuaian tipe data sebelum analisis dilakukan.',
  },

  glossary: [
    {
      term: 'Metadata',
      definition:
        'Informasi yang menjelaskan struktur dan atribut sebuah data.',
    },
    {
      term: 'PROC CONTENTS',
      definition:
        'Prosedur SAS untuk memeriksa metadata dataset.',
    },
    {
      term: 'Observation',
      definition:
        'Satu baris yang mewakili sebuah pengamatan atau responden.',
    },
    {
      term: 'Variable',
      definition:
        'Kolom yang menyimpan karakteristik tertentu.',
    },
    {
      term: 'Numeric',
      definition:
        'Tipe data yang menyimpan nilai numerik.',
    },
    {
      term: 'Character',
      definition:
        'Tipe data yang menyimpan teks atau rangkaian karakter.',
    },
    {
      term: 'Length',
      definition:
        'Jumlah byte yang digunakan untuk menyimpan nilai variabel.',
    },
    {
      term: 'Format',
      definition:
        'Aturan yang menentukan bagaimana nilai ditampilkan.',
    },
    {
      term: 'Informat',
      definition:
        'Aturan yang membantu SAS membaca nilai dari sumber data.',
    },
    {
      term: 'Label',
      definition:
        'Deskripsi tambahan untuk menjelaskan arti variabel.',
    },
    {
      term: 'VARNUM',
      definition:
        'Opsi PROC CONTENTS untuk menampilkan variabel sesuai urutan penyimpanan.',
    },
  ],
}

export default lesson
