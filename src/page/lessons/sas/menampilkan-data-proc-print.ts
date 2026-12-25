
import type { StudyLesson } from '../lessonTypes'

// Pengayaan tesis S2 Ivo Yuliana (2026), Ehime University.
// Lab tambahan menggunakan data sintetis; bukan data individual atau code SAS asli tesis.
// Opsi SAS lanjutan perlu dijalankan pada SAS nyata jika belum didukung simulator.

const lesson: StudyLesson = {
  topic: 'Menampilkan Data (PROC PRINT)',
  title: 'Menampilkan dan Memeriksa Isi Dataset',
  englishTitle: 'PROC PRINT',

  introduction:
    'PROC PRINT adalah prosedur SAS untuk menampilkan isi dataset dalam bentuk tabel. Peneliti dapat melihat nilai setiap responden, memilih variabel tertentu, dan memeriksa apakah data sudah sesuai sebelum melakukan analisis statistik. PROC PRINT tidak mengubah data, tetapi membantu kita melihat apa yang tersimpan di dalamnya.',

  objectives: [
    'Memahami fungsi PROC PRINT.',
    'Menampilkan seluruh atau sebagian variabel.',
    'Membatasi jumlah observasi yang ditampilkan.',
    'Memeriksa nilai hilang dan kesalahan data.',
    'Memahami pengaruh FORMAT terhadap tampilan data.',
    'Membedakan pemeriksaan visual dan analisis statistik.',
    "Menggunakan PROC PRINT untuk mengidentifikasi nilai yang membutuhkan validasi, tanpa menghapus data.",
  ],

  analogy:
    "PROC PRINT seperti membuka lembar kerja dan melihat baris per baris. Kita bisa memilih kolom dan baris yang ingin diperiksa tanpa mengubah data sumber.",

  map: [
    'Pilih dataset',
    'Pilih variabel',
    'Tentukan observasi',
    'Tampilkan tabel',
    'Periksa kualitas data',
    'Lanjutkan analisis',
  ],

  formula: `/* Menampilkan seluruh data */
proc print data=elderly;
run;

/* Menampilkan variabel tertentu */
proc print data=elderly;
  var id age protein;
run;

/* Menampilkan 10 observasi pertama */
proc print data=elderly(obs=10);
run;`,

  sections: [
    {
      title: 'Dasar Penggunaan PROC PRINT',

      paragraphs: [
        'PROC PRINT menampilkan dataset sebagai tabel yang terdiri dari baris dan kolom. Setiap baris disebut observasi, sedangkan setiap kolom disebut variabel.',
        'Statement DATA= menentukan dataset yang ingin ditampilkan. Jika tidak memilih variabel tertentu, PROC PRINT biasanya menampilkan seluruh variabel.',
      ],

      points: [
        'PROC PRINT: menjalankan prosedur penampilan data.',
        'DATA=elderly: memilih dataset elderly.',
        'RUN: menjalankan langkah tersebut.',
        'Obs: nomor observasi dalam output.',
        'PROC PRINT tidak mengubah nilai asli dataset.',
      ],
    },

    {
      title: 'Memilih Variabel dengan VAR',

      paragraphs: [
        'Dataset penelitian dapat memiliki puluhan hingga ratusan variabel. Menampilkan semuanya sekaligus dapat membuat tabel sulit dibaca.',
        'Statement VAR digunakan untuk memilih kolom yang ingin ditampilkan sekaligus menentukan urutan tampilannya.',
      ],

      points: [
        'VAR id age; menampilkan ID dan usia.',
        'VAR id protein energy; menampilkan informasi asupan gizi.',
        'Urutan variabel pada VAR menentukan urutan kolom output.',
        'Variabel yang tidak ditampilkan tetap tersimpan dalam dataset.',
        'VAR berbeda dengan KEEP karena VAR tidak menghapus kolom dari dataset hasil.',
      ],
    },

    {
      title: 'Membatasi dan Memilih Observasi',

      paragraphs: [
        'Jika dataset memiliki 10.000 responden, menampilkan seluruh baris biasanya tidak diperlukan. SAS menyediakan beberapa cara untuk membatasi observasi yang ingin diperiksa.',
        'OBS dan FIRSTOBS menentukan batas posisi observasi, sedangkan WHERE memilih observasi berdasarkan kondisi tertentu.',
      ],

      points: [
        'OBS=10: membatasi pembacaan sampai observasi ke-10.',
        'FIRSTOBS=5: mulai membaca dari observasi ke-5.',
        'FIRSTOBS=5 OBS=10: membaca observasi ke-5 sampai ke-10.',
        'WHERE age >= 65; memilih responden berusia minimal 65 tahun.',
        'WHERE missing(protein); memilih responden dengan data protein yang hilang.',
        'Pemilihan observasi tidak menghapus data dari dataset sumber.',
      ],
    },

    {
      title: 'Mengatur Tampilan Output',

      paragraphs: [
        'PROC PRINT dapat menggunakan atribut metadata untuk membuat tabel lebih mudah dibaca. FORMAT mengatur tampilan nilai, sedangkan LABEL memberikan deskripsi variabel.',
        'Perubahan tampilan tidak selalu berarti perubahan nilai asli. Sebagai contoh, angka 60.567 dapat ditampilkan sebagai 60.57 tanpa mengubah nilai yang digunakan dalam perhitungan.',
      ],

      points: [
        'FORMAT 8.2: menampilkan dua angka desimal.',
        'FORMAT COMMA10.2: menampilkan pemisah ribuan dan dua desimal.',
        'FORMAT PERCENT8.1: menampilkan nilai dalam bentuk persentase.',
        'LABEL: menggunakan deskripsi variabel sebagai judul kolom jika opsi LABEL diaktifkan.',
        'NOOBS: menyembunyikan kolom nomor observasi.',
        'ID: menggunakan variabel tertentu sebagai pengenal baris.',
      ],
    },

    {
      title: 'Memeriksa Kualitas Data',

      paragraphs: [
        'PROC PRINT sangat berguna untuk menemukan kesalahan yang terlihat langsung, seperti usia yang tidak masuk akal, nilai negatif, data hilang, atau kategori yang salah penulisan.',
        'Namun, pemeriksaan visual saja tidak cukup untuk dataset besar. Gunakan PROC MEANS dan PROC FREQ untuk menemukan pola masalah secara lebih sistematis.',
      ],

      points: [
        'Missing value: nilai yang tidak tersedia, seperti . atau .A.',
        'Invalid value: nilai yang tidak masuk akal, seperti usia -5 tahun.',
        'Outlier: nilai yang sangat berbeda dari sebagian besar data.',
        'Inconsistent category: kategori yang tidak konsisten, seperti Active dan active.',
        'Duplicate: observasi yang tercatat lebih dari sekali.',
        'Nilai mencurigakan perlu diperiksa, bukan langsung dihapus.',
      ],
    },

    {
      title: 'PROC PRINT dan Prosedur Pemeriksaan Lain',

      paragraphs: [
        'Setiap prosedur SAS memiliki fungsi yang berbeda. Menggabungkan beberapa prosedur membantu peneliti memahami struktur, isi, dan kualitas dataset sebelum melakukan analisis.',
      ],

      points: [
        'PROC CONTENTS: memeriksa struktur dataset.',
        'PROC PRINT: melihat nilai setiap observasi.',
        'PROC MEANS: memeriksa statistik numerik.',
        'PROC FREQ: memeriksa kategori dan frekuensi.',
        'PROC SGPLOT: melihat pola data melalui grafik.',
        'Gunakan data anonim ketika membagikan hasil pemeriksaan.',
      ],
    },
    {
      title: "Studi kasus tesis S2 dan pengembangan S3",
      paragraphs: [
        "Tesis menyebut dietisien meninjau pengisian FFQ untuk menjaga mutu. Pemeriksaan manual seperti itu berbeda dari penampilan tabel SAS; PRINT membantu menemukan nilai tidak sesuai, tetapi penentuan apakah data benar tetap memerlukan instrumen dan kamus data.",
        "Pada CARE_RAW sintetis, tampilkan baris missing durasi atau aktivitas, durasi negatif dan kode outcome 2. Baris ID 16, 17, 18, 19 memenuhi kondisi tersebut. Duplikat ID 3 merupakan masalah terpisah dan harus diperiksa berdasarkan kunci. Dalam SAS, numeric missing diurutkan lebih kecil daripada angka biasa, sehingga missing diperlakukan eksplisit.",
        "Pengembangan S3: gunakan laporan kontrol kualitas dari data tanpa identitas, batasi kolom yang ditampilkan, dan simpan alasan koreksi. PROC PRINT tidak mendiagnosis bias atau menggantikan analisis statistik.",
        "Rujukan: Ivo Yuliana (2026), Associations of Caregiving Time with Dietary Habits and Lifestyles Among Japanese Adults, tesis S2 Ehime University, Metode Studi 1–2 dan Tabel 1–4; WHO Basic Epidemiology (2006), bab 3–4; FAO Dietary Assessment (2018), bab 3.6–3.9 (mutu dan pengukuran data).",
      ],
    },
  ],

  example:
    'Seorang peneliti ingin memeriksa data asupan protein perempuan lansia. Setelah menjalankan PROC PRINT, ia menemukan satu responden memiliki asupan protein 999 gram dan responden lain memiliki nilai .A. Nilai 999 perlu diperiksa terhadap sumber data, sedangkan .A menunjukkan special missing value. Peneliti tidak langsung menghapus keduanya, tetapi mencari penyebabnya terlebih dahulu.',

  sasLabs: [
    {
      id: 'proc-print-basic',

      title: 'Lab 1 — Menampilkan dan Memilih Variabel',

      description:
        'Pelajari cara menampilkan seluruh dataset, memilih kolom tertentu, dan mengubah urutan kolom tanpa mengubah dataset asli.',

      initialCode: `/* Create research dataset */
data elderly;
  input id age weight protein care_hours;
  datalines;
1 65 60 70 2
2 68 55 60 4
3 70 65 80 1
4 72 58 50 5
5 75 62 65 3
6 78 50 55 6
;
run;

/* Display all variables */
proc print data=elderly;
run;

/* Display selected variables */
proc print data=elderly;
  var id age protein;
run;

/* Change column order */
proc print data=elderly;
  var protein care_hours id;
run;

/* Inspect dataset structure */
proc contents data=elderly varnum;
run;`,

      codeExplanations: [
        {
          code: 'proc print data=elderly;',
          explanation:
            'Menampilkan seluruh observasi dan variabel dataset elderly.',
        },
        {
          code: 'var id age protein;',
          explanation:
            'Membatasi tampilan pada tiga variabel yang dipilih.',
        },
        {
          code: 'var protein care_hours id;',
          explanation:
            'Mengubah urutan kolom pada output tanpa mengubah struktur dataset.',
        },
        {
          code: 'proc contents data=elderly varnum;',
          explanation:
            'Memastikan seluruh variabel masih tersimpan dalam dataset.',
        },
      ],

      interpretation: [
        'Dataset memiliki 6 observasi dan 5 variabel.',
        'PROC PRINT pertama menampilkan seluruh variabel.',
        'PROC PRINT kedua hanya menampilkan id, age, dan protein.',
        'PROC PRINT ketiga mengubah urutan tampilan kolom.',
        'Dataset asli tetap memiliki 5 variabel.',
      ],

      exercises: [
        {
          title: 'Memilih Variabel Penelitian',

          instruction:
            'Ubah statement VAR pada PROC PRINT kedua agar hanya menampilkan id dan care_hours.',

          expectedResult:
            'Tabel menampilkan dua variabel dengan enam observasi.',
        },
        {
          title: 'Mengubah Urutan Kolom',

          instruction:
            'Tampilkan protein sebagai kolom variabel pertama, kemudian age dan id.',

          hint: 'Gunakan var protein age id;.',

          expectedResult:
            'Urutan kolom berubah tanpa mengubah dataset asli.',
        },
        {
          title: 'Memeriksa Dataset Asli',

          instruction:
            'Buka tab Data setelah menjalankan program.',

          expectedResult:
            'Dataset elderly tetap memiliki lima variabel.',
        },
      ],
    },

    {
      id: 'proc-print-data-quality',

      title: 'Lab 2 — Menemukan Data Bermasalah',

      description:
        'Gunakan PROC PRINT bersama DATA Step untuk menemukan missing value dan nilai yang tidak masuk akal.',

      initialCode: `/* Dataset containing data quality problems */
data elderly;
  input id age protein;
  datalines;
1 65 60
2 68 .A
3 70 999
4 72 55
5 -5 65
6 78 .
7 80 70
;
run;

/* Inspect all observations */
proc print data=elderly;
run;

/* Find missing protein values */
data missing_data;
  set elderly;
  if missing(protein);
run;

proc print data=missing_data;
run;

/* Find suspicious values */
data suspicious;
  set elderly;
  if age < 0 or protein > 300;
run;

proc print data=suspicious;
run;

/* Count missing values */
proc means data=elderly n nmiss;
  var protein;
run;`,

      codeExplanations: [
        {
          code: '.A',
          explanation:
            'Special missing value yang dapat menandai alasan tertentu mengapa data hilang.',
        },
        {
          code: 'set elderly;',
          explanation:
            'Membaca observasi dari dataset elderly untuk membuat dataset baru.',
        },
        {
          code: 'if missing(protein);',
          explanation:
            'Memilih observasi yang memiliki nilai protein hilang.',
        },
        {
          code: 'if age < 0 or protein > 300;',
          explanation:
            'Memilih observasi yang memenuhi salah satu kondisi pemeriksaan.',
        },
        {
          code: 'n nmiss',
          explanation:
            'Menghitung jumlah nilai tersedia dan nilai hilang.',
        },
      ],

      interpretation: [
        'Dataset asli memiliki 7 observasi.',
        'Responden nomor 2 dan 6 memiliki data protein yang hilang.',
        'Responden nomor 3 memiliki nilai protein yang perlu diperiksa.',
        'Responden nomor 5 memiliki usia yang tidak masuk akal.',
        'Dataset missing_data memiliki 2 observasi.',
        'Dataset suspicious memiliki 2 observasi.',
        'N protein adalah 5 dan NMISS adalah 2.',
        'Dataset asli tidak berubah.',
        'Batas protein 300 gram hanya digunakan sebagai contoh aturan pemeriksaan.',
      ],

      exercises: [
        {
          title: 'Menemukan Missing Value',

          instruction:
            'Jalankan program dan periksa dataset missing_data.',

          expectedResult:
            'Responden nomor 2 dan 6 ditampilkan.',
        },
        {
          title: 'Mengubah Nilai Mencurigakan',

          instruction:
            'Ubah nilai protein responden nomor 3 dari 999 menjadi 75.',

          expectedResult:
            'Dataset suspicious hanya menampilkan responden nomor 5.',
        },
        {
          title: 'Menambahkan Data Hilang',

          instruction:
            'Ubah nilai protein responden pertama menjadi .B.',

          expectedResult:
            'NMISS menjadi 3 dan missing_data memiliki 3 observasi.',
        },
        {
          title: 'Memeriksa Responden Lansia',

          instruction:
            'Buat dataset baru yang hanya berisi responden berusia minimal 70 tahun.',

          hint: `data older;
  set elderly;
  if age >= 70;
run;

proc print data=older;
run;`,

          expectedResult:
            'Dataset older memiliki empat observasi.',
        },
      ],
    },

    {
      id: 'proc-print-format',

      title: 'Lab 3 — Mengatur Tampilan Data',

      description:
        'Pelajari bagaimana FORMAT mengubah tampilan nilai tanpa mengubah nilai numerik yang digunakan dalam analisis.',

      initialCode: `/* Create dataset with formatting */
data nutrition;
  input id protein energy ratio;

  format protein 8.2
         energy comma10.2
         ratio percent8.1;

  label protein = "Daily protein intake"
        energy = "Daily energy intake"
        ratio = "Nutrient adequacy ratio";

  datalines;
1 60.567 1800.5 0.75
2 55.123 2100.25 0.85
3 70.456 1650.75 0.60
4 65.789 1950.5 0.90
;
run;

/* Display formatted values */
proc print data=nutrition;
run;

/* Inspect variable attributes */
proc contents data=nutrition varnum;
run;

/* Calculate statistics */
proc means data=nutrition;
  var protein energy ratio;
run;`,

      codeExplanations: [
        {
          code: 'format protein 8.2;',
          explanation:
            'Menampilkan nilai protein dengan dua angka desimal.',
        },
        {
          code: 'energy comma10.2',
          explanation:
            'Menampilkan energi dengan pemisah ribuan dan dua angka desimal.',
        },
        {
          code: 'ratio percent8.1',
          explanation:
            'Menampilkan rasio dalam bentuk persentase dengan satu angka desimal.',
        },
        {
          code: 'label protein = "Daily protein intake"',
          explanation:
            'Memberikan deskripsi tambahan pada metadata variabel protein.',
        },
        {
          code: 'proc means data=nutrition;',
          explanation:
            'Menghitung statistik menggunakan nilai numerik asli, bukan teks hasil format.',
        },
      ],

      interpretation: [
        'Nilai protein 60.567 ditampilkan sebagai 60.57.',
        'Nilai energi 1800.5 ditampilkan sebagai 1,800.50.',
        'Nilai ratio 0.75 ditampilkan sebagai 75.0%.',
        'Rata-rata protein adalah 62.98375 gram.',
        'Rata-rata energi adalah 1875.5 kcal.',
        'Rata-rata ratio adalah 0.775 atau 77.5%.',
        'FORMAT tidak mengubah nilai asli yang digunakan dalam perhitungan.',
        'LABEL tersimpan sebagai metadata variabel.',
      ],

      exercises: [
        {
          title: 'Mengubah Jumlah Desimal',

          instruction:
            'Ubah format protein dari 8.2 menjadi 8.0.',

          expectedResult:
            'Protein ditampilkan sebagai bilangan bulat, tetapi rata-ratanya tetap sama.',
        },
        {
          title: 'Mengubah Format Persentase',

          instruction:
            'Ubah percent8.1 menjadi percent8.2.',

          expectedResult:
            'Nilai 0.75 ditampilkan sebagai 75.00%.',
        },
        {
          title: 'Menghapus Format',

          instruction:
            'Hapus seluruh statement FORMAT, kemudian jalankan kembali.',

          expectedResult:
            'Nilai ditampilkan tanpa format khusus dan hasil perhitungan tetap sama.',
        },
        {
          title: 'Membandingkan Data dan Results',

          instruction:
            'Bandingkan nilai protein pada tab Data dengan hasil PROC PRINT.',

          expectedResult:
            'Tab Data menampilkan nilai dasar, sedangkan PROC PRINT menerapkan format tampilan.',
        },
      ],
    },
    {
      "id": "phd-caregiver-print",
      "title": "Mini Lab PhD — Menemukan baris bermasalah",
      "description": "Tampilkan dataset dan subset baris yang perlu diperiksa. Seluruh angka adalah data simulasi, bukan data individu tesis.",
      "initialCode": "/* SIMULASI PEMBELAJARAN - bukan data individu tesis.\n   Target satu baris per orang pada satu waktu; raw memiliki duplikasi sengaja. Satuan care_hours_week = jam/minggu;\n   activity_mets_h_day = MET.jam/hari; skip_breakfast = 0 tidak, 1 ya. */\ndata care_raw;\n  input id age care_hours_week activity_mets_h_day skip_breakfast;\n  datalines;\n1 62 0 33 0\n2 65 0 35 0\n3 68 0 34 1\n4 71 0 36 0\n5 74 0 37 1\n6 63 2 35 0\n7 66 3 32 1\n8 69 4 36 0\n9 72 5 34 1\n10 75 6 37 0\n11 64 7 35 1\n12 67 10 38 1\n13 70 14 36 0\n14 73 21 40 1\n15 76 28 39 0\n16 67 . 35 0\n17 69 -2 36 1\n18 72 10 . 0\n19 74 0 37 2\n3 68 0 34 1\n;\nrun;\n\nproc print data=care_raw;\n  var id age care_hours_week activity_mets_h_day skip_breakfast;\nrun;\n\nproc print data=care_raw;\n  where care_hours_week = . or care_hours_week < 0\n    or activity_mets_h_day = . or skip_breakfast = 2;\n  var id care_hours_week activity_mets_h_day skip_breakfast;\nrun;\n",
      "codeExplanations": [
        {
          "code": "input id age care_hours_week activity_mets_h_day skip_breakfast;",
          "explanation": "Lima kolom data simulasi. Caregiving dicatat per minggu; aktivitas dalam MET·jam/hari; outcome melewatkan sarapan 0/1."
        },
        {
          "code": "where care_hours_week = . or care_hours_week < 0",
          "explanation": "Mendeteksi missing dan durasi negatif; keduanya dipisahkan secara konseptual dengan kamus data."
        },
        {
          "code": "or activity_mets_h_day = . or skip_breakfast = 2;",
          "explanation": "Menampilkan missing aktivitas dan kode outcome tidak valid."
        }
      ],
      "interpretation": [
        "Hasil PRINT pertama menunjukkan 20 baris.",
        "Subset filter berisi 4 baris: ID 16, 17, 18, 19.",
        "CARE_RAW masih 20 baris; WHERE pada prosedur hanya memilih observasi untuk keluaran."
      ],
      "exercises": [
        {
          "title": "Cari baris invalid",
          "instruction": "Catat nilai yang menyebabkan tiap ID masuk subset.",
          "expectedResult": "16 durasi missing; 17 durasi −2; 18 aktivitas missing; 19 outcome kode 2."
        },
        {
          "title": "Ubah tampilan",
          "instruction": "Gunakan VAR id skip_breakfast pada output subset.",
          "expectedResult": "Hanya dua kolom tampil, filter tetap diterapkan."
        }
      ]
    },
  ],

  takeaways: [
    'PROC PRINT menampilkan isi dataset dalam bentuk tabel.',
    'VAR memilih dan mengatur urutan kolom yang ditampilkan.',
    'OBS, FIRSTOBS, dan WHERE dapat membatasi observasi yang ditampilkan pada SAS asli.',
    'FORMAT mengubah tampilan tanpa mengubah nilai dasar.',
    'PROC PRINT membantu menemukan missing value dan kesalahan data.',
    'Pemeriksaan visual perlu dilengkapi dengan PROC CONTENTS, MEANS, dan FREQ.',
    "PROC PRINT membantu menemukan masalah, tetapi nilai tidak boleh otomatis dihapus hanya karena tampak tidak biasa.",
  ],

  quiz: {
    question:
      'Dataset elderly memiliki 10 variabel. Setelah menjalankan PROC PRINT dengan VAR id age;, berapa jumlah variabel yang masih tersimpan dalam dataset asli?',

    options: [
      '2 variabel',
      '8 variabel',
      '10 variabel',
      '0 variabel',
    ],

    answer: '10 variabel',

    explanation:
      'Statement VAR hanya menentukan variabel yang ditampilkan. Variabel lain tetap tersimpan dalam dataset asli.',
  },

  glossary: [
    {
      term: 'PROC PRINT',
      definition:
        'Prosedur SAS untuk menampilkan isi dataset.',
    },
    {
      term: 'VAR',
      definition:
        'Statement untuk memilih dan mengatur urutan variabel yang ditampilkan.',
    },
    {
      term: 'OBS',
      definition:
        'Opsi dataset yang menentukan batas observasi terakhir yang dibaca.',
    },
    {
      term: 'FIRSTOBS',
      definition:
        'Opsi dataset yang menentukan observasi pertama yang dibaca.',
    },
    {
      term: 'WHERE',
      definition:
        'Statement untuk memilih observasi berdasarkan kondisi tertentu.',
    },
    {
      term: 'NOOBS',
      definition:
        'Opsi untuk menyembunyikan nomor observasi pada output PROC PRINT.',
    },
    {
      term: 'FORMAT',
      definition:
        'Aturan yang menentukan bagaimana nilai ditampilkan.',
    },
    {
      term: 'LABEL',
      definition:
        'Deskripsi tambahan yang menjelaskan arti variabel.',
    },
    {
      term: 'Missing Value',
      definition:
        'Nilai yang tidak tersedia dalam dataset.',
    },
    {
      term: 'Data Validation',
      definition:
        'Proses memeriksa apakah data sesuai dengan aturan dan kebutuhan penelitian.',
    },
  ],
}

export default lesson
