
import type { StudyLesson } from '../lessonTypes'

const lesson: StudyLesson = {
  topic: 'Struktur Dataset SAS',
  englishTitle: 'SAS Dataset Structure',

  introduction:
    'Dataset SAS adalah kumpulan data yang disusun dalam bentuk tabel. Setiap baris disebut observasi (observation), sedangkan setiap kolom disebut variabel (variable). Selain menyimpan nilai, SAS juga menyimpan informasi mengenai karakteristik setiap variabel, yang disebut metadata. Memahami struktur dataset merupakan langkah pertama sebelum membersihkan, mengolah, dan menganalisis data penelitian.',

  objectives: [
    'Memahami struktur dasar dataset SAS.',
    'Membedakan observasi, variabel, dan unit analisis.',
    'Membedakan variabel numerik dan karakter.',
    'Memahami perbedaan tipe data dan skala pengukuran.',
    'Memahami atribut LENGTH, FORMAT, INFORMAT, dan LABEL.',
    'Mengenali nilai hilang atau missing value.',
    'Memahami library WORK dalam SAS.',
    'Memeriksa struktur dataset menggunakan PROC CONTENTS.',
  ],

  analogy:
    'Bayangkan sebuah buku daftar siswa. Setiap baris berisi informasi seorang siswa, sedangkan setiap kolom berisi jenis informasi seperti nama, usia, dan tinggi badan. Buku tersebut adalah dataset, baris adalah observasi, kolom adalah variabel, dan petunjuk mengenai cara membaca setiap kolom adalah metadata.',

  map: [
    'SAS Library',
    'Dataset',
    'Observasi (baris)',
    'Variabel (kolom)',
    'Nilai data',
    'Atribut dan metadata',
    'Pemeriksaan kualitas data',
  ],

  sections: [
    {
      title: '1. Apa itu Dataset SAS?',
      paragraphs: [
        'Dataset SAS adalah tempat menyimpan data dalam bentuk tabel yang dapat digunakan untuk analisis statistik.',
        'Secara umum, dataset SAS memiliki dua bagian utama, yaitu bagian deskripsi (descriptor portion) dan bagian data (data portion).',
      ],
      points: [
        'Descriptor portion: menyimpan informasi tentang dataset dan atribut variabel.',
        'Data portion: menyimpan nilai aktual dari setiap observasi.',
        'Observation: satu baris data.',
        'Variable: satu kolom data.',
        'Value: nilai pada pertemuan antara baris dan kolom.',
        'Dataset dengan 100 baris dan 5 kolom memiliki 100 observasi dan 5 variabel.',
      ],
    },

    {
      title: '2. Library dan Nama Dataset',
      paragraphs: [
        'Library adalah tempat SAS menyimpan dan mengelompokkan dataset. Library dapat dibayangkan sebagai folder yang berisi beberapa tabel.',
        'Nama dataset SAS umumnya dapat ditulis menggunakan dua bagian, yaitu nama library dan nama dataset, misalnya WORK.ELDERLY.',
      ],
      points: [
        'WORK: library sementara yang secara default tersedia dalam SAS.',
        'WORK.ELDERLY: dataset ELDERLY yang berada di library WORK.',
        'DATA elderly dan DATA work.elderly umumnya merujuk pada dataset sementara yang sama.',
        'Dataset dalam WORK pada SAS standar biasanya dihapus ketika sesi SAS berakhir.',
        'Library permanen dapat digunakan untuk menyimpan dataset agar tersedia pada sesi berikutnya.',
      ],
    },

    {
      title: '3. Observasi dan Unit Analisis',
      paragraphs: [
        'Observasi adalah satu baris data. Satu observasi dapat mewakili seorang peserta, kunjungan rumah sakit, makanan yang dikonsumsi, atau hasil pemeriksaan laboratorium.',
        'Unit analisis adalah entitas yang menjadi fokus analisis penelitian. Unit analisis tidak selalu sama dengan unit yang diwakili oleh setiap baris.',
      ],
      points: [
        'Penelitian cross-sectional dapat memiliki satu baris untuk setiap peserta.',
        'Penelitian longitudinal dapat memiliki beberapa baris untuk peserta yang sama.',
        'Seorang peserta yang diperiksa tiga kali dapat menghasilkan tiga observasi.',
        'Jumlah observasi tidak selalu sama dengan jumlah peserta unik.',
        'ID membantu mengidentifikasi peserta dan menghubungkan data.',
        'Gabungan ID dan nomor kunjungan dapat digunakan untuk mengidentifikasi setiap kunjungan.',
      ],
    },

    {
      title: '4. Variabel Numerik dan Karakter',
      paragraphs: [
        'SAS memiliki dua tipe data utama, yaitu numeric dan character. Tipe data menentukan bagaimana nilai disimpan dan bagaimana SAS dapat mengolahnya.',
      ],
      points: [
        'Numeric: menyimpan angka, misalnya usia, berat badan, dan asupan protein.',
        'Character: menyimpan teks, misalnya nama, kelompok caregiving, dan kode peserta.',
        'Variabel karakter pada INPUT ditandai menggunakan simbol $.',
        'Contoh: INPUT id age protein; berarti ketiga variabel bertipe numerik.',
        'Contoh: INPUT id $ age protein; berarti ID bertipe karakter.',
        'Kode peserta seperti 001 sebaiknya disimpan sebagai karakter jika angka nol di awal harus dipertahankan.',
        'Variabel karakter tidak dapat langsung digunakan dalam operasi matematika tanpa konversi yang sesuai.',
      ],
    },

    {
      title: '5. Tipe Data dan Skala Pengukuran',
      paragraphs: [
        'Tipe data menjelaskan bagaimana nilai disimpan oleh SAS, sedangkan skala pengukuran menjelaskan makna nilai tersebut dalam penelitian.',
        'Angka yang disimpan sebagai numeric tidak selalu merupakan ukuran kuantitatif.',
      ],
      points: [
        'Usia 65 tahun: numeric dan kuantitatif.',
        'Protein 60 gram: numeric dan kuantitatif.',
        'Status merokok 0=Tidak dan 1=Ya: numeric tetapi kategorik.',
        'Caregiving Low, Medium, High: character dan kategorik ordinal.',
        'ID peserta 101: dapat disimpan sebagai numeric, tetapi bukan ukuran kuantitatif.',
        'Menghitung rata-rata ID peserta tidak memberikan informasi penelitian yang bermakna.',
        'Pemilihan analisis statistik harus mempertimbangkan makna variabel, bukan hanya tipe penyimpanannya.',
      ],
    },

    {
      title: '6. Atribut Variabel dan Metadata',
      paragraphs: [
        'Metadata adalah informasi yang menjelaskan karakteristik dataset dan variabel. Metadata membantu peneliti mengetahui bagaimana data disimpan, ditampilkan, dan diinterpretasikan.',
      ],
      points: [
        'NAME: nama variabel, misalnya protein.',
        'TYPE: tipe variabel, numeric atau character.',
        'LENGTH: panjang penyimpanan variabel dalam byte.',
        'FORMAT: aturan untuk menampilkan nilai.',
        'INFORMAT: aturan untuk membaca nilai masukan.',
        'LABEL: deskripsi variabel yang lebih lengkap.',
        'Contoh label: Daily Protein Intake (g/day).',
        'Metadata dapat diperiksa menggunakan PROC CONTENTS.',
      ],
    },

    {
      title: '7. LENGTH: Panjang Penyimpanan',
      paragraphs: [
        'LENGTH menentukan panjang penyimpanan suatu variabel. Pada variabel karakter, panjang yang terlalu pendek dapat menyebabkan teks terpotong.',
        'Pada SAS standar, variabel numerik umumnya menggunakan panjang penyimpanan default 8 byte. Panjang numerik berkaitan dengan penyimpanan dan presisi, bukan jumlah digit yang ditampilkan.',
      ],
      points: [
        'LENGTH care_group $4; menyediakan 4 byte untuk variabel karakter.',
        'Nilai Low dapat disimpan secara lengkap.',
        'Nilai High dapat disimpan secara lengkap.',
        'Nilai Medium dapat terpotong menjadi Medi.',
        'LENGTH care_group $12; menyediakan ruang yang lebih besar.',
        'Untuk variabel karakter, LENGTH sebaiknya ditentukan sebelum variabel pertama kali dibuat.',
        'Pada teks multibyte seperti bahasa Jepang, jumlah byte tidak selalu sama dengan jumlah karakter.',
      ],
    },

    {
      title: '8. FORMAT dan INFORMAT',
      paragraphs: [
        'FORMAT mengatur bagaimana nilai ditampilkan kepada pengguna. INFORMAT mengatur bagaimana SAS membaca dan menginterpretasikan nilai masukan.',
        'Mengubah FORMAT tidak otomatis mengubah nilai asli yang tersimpan dalam dataset.',
      ],
      points: [
        'Nilai asli: 65.6789.',
        'FORMAT 8.2: menampilkan nilai sebagai 65.68.',
        'FORMAT COMMA12.2: menampilkan angka dengan pemisah ribuan dan dua angka desimal.',
        'FORMAT PERCENT8.1: menampilkan 0.75 sebagai 75.0%.',
        'INFORMAT digunakan untuk membantu SAS membaca data dengan bentuk tertentu.',
        'Pada SAS standar, tanggal biasanya disimpan sebagai jumlah hari sejak 1 Januari 1960.',
        'Format tanggal dapat membuat nilai numerik tersebut ditampilkan sebagai tanggal yang mudah dibaca.',
      ],
    },

    {
      title: '9. LABEL: Deskripsi Variabel',
      paragraphs: [
        'LABEL memberikan penjelasan yang lebih lengkap mengenai suatu variabel tanpa mengubah nama variabel tersebut.',
        'Label sangat berguna dalam penelitian yang memiliki banyak variabel atau menggunakan singkatan.',
      ],
      points: [
        'Nama variabel: age.',
        'Label: Age of Participant (years).',
        'Nama variabel: protein.',
        'Label: Daily Protein Intake (g/day).',
        'Nama variabel: care_hours.',
        'Label: Daily Caregiving Duration (hours).',
        'Nama variabel tetap digunakan dalam kode analisis.',
        'Label membantu peneliti memahami definisi dan satuan pengukuran.',
      ],
    },

    {
      title: '10. Missing Value',
      paragraphs: [
        'Missing value adalah nilai yang tidak tersedia atau tidak berhasil dikumpulkan. Missing value berbeda dari angka nol.',
        'Dalam SAS, nilai hilang numerik standar ditampilkan sebagai titik, sedangkan nilai hilang karakter berupa nilai kosong.',
      ],
      points: [
        'Protein = 0 berarti asupan protein tercatat sebesar nol.',
        'Protein = . berarti nilai protein tidak tersedia.',
        'SAS juga mengenal special numeric missing values seperti .A hingga .Z dan ._.',
        'Kode 99, 999, dan -999 tidak otomatis dianggap missing.',
        'Kode khusus harus diperiksa berdasarkan dokumentasi penelitian.',
        'Missing value dapat memengaruhi jumlah observasi yang digunakan dalam analisis.',
        'Jangan mengganti missing value dengan nol tanpa alasan metodologis.',
      ],
    },

    {
      title: '11. Memeriksa Dataset Sebelum Analisis',
      paragraphs: [
        'Sebelum melakukan analisis statistik, peneliti perlu memastikan bahwa dataset memiliki struktur yang benar dan nilai yang masuk akal.',
        'SAS menyediakan beberapa prosedur untuk membantu pemeriksaan awal dataset.',
      ],
      points: [
        'PROC CONTENTS: memeriksa struktur dan metadata dataset.',
        'PROC PRINT: melihat nilai aktual dalam dataset.',
        'PROC MEANS: memeriksa statistik variabel numerik.',
        'PROC FREQ: memeriksa frekuensi dan kategori variabel.',
        'Periksa jumlah observasi dan variabel.',
        'Periksa tipe data, panjang karakter, format, dan label.',
        'Periksa nilai hilang, kategori tidak konsisten, dan nilai tidak masuk akal.',
        'Pastikan unit observasi sesuai dengan rancangan penelitian.',
      ],
    },
  ],

  example:
    'Dalam penelitian hubungan caregiving dengan asupan protein pada lansia, dataset memiliki variabel ID, AGE, CARE_GROUP, CARE_HOURS, dan PROTEIN. ID digunakan untuk mengidentifikasi peserta, AGE menyimpan usia, CARE_GROUP menyimpan kategori caregiving, CARE_HOURS menyimpan durasi caregiving, dan PROTEIN menyimpan asupan protein dalam gram per hari. Jika seorang peserta memiliki tiga kunjungan, dataset dapat memiliki tiga observasi dengan ID yang sama. Peneliti harus memahami struktur tersebut sebelum melakukan analisis.',

  takeaways: [
    'Dataset SAS terdiri dari bagian deskripsi dan bagian data.',
    'Library adalah tempat menyimpan dataset.',
    'Observasi adalah baris, sedangkan variabel adalah kolom.',
    'Jumlah observasi tidak selalu sama dengan jumlah peserta.',
    'SAS memiliki dua tipe data utama: numeric dan character.',
    'Variabel numeric tidak selalu memiliki makna kuantitatif.',
    'LENGTH menentukan panjang penyimpanan variabel.',
    'FORMAT mengatur tampilan, sedangkan INFORMAT mengatur pembacaan data.',
    'LABEL memberikan deskripsi tambahan mengenai variabel.',
    'Missing value berbeda dari angka nol.',
    'Periksa dataset menggunakan PROC CONTENTS, PRINT, MEANS, dan FREQ sebelum analisis.',
  ],

  quiz: {
    question:
      'Variabel status merokok disimpan menggunakan angka 0=Tidak dan 1=Ya. Bagaimana variabel tersebut sebaiknya dipahami?',
    options: [
      'Variabel kategorik meskipun disimpan sebagai numeric',
      'Variabel kontinu karena menggunakan angka',
      'Variabel karakter karena memiliki dua kategori',
      'Variabel tanggal karena memiliki kode',
    ],
    answer:
      'Variabel kategorik meskipun disimpan sebagai numeric',
    explanation:
      'Tipe penyimpanan dan makna pengukuran adalah dua hal berbeda. Angka 0 dan 1 pada status merokok merupakan kode kategori, bukan ukuran kontinu.',
  },

  glossary: [
    {
      term: 'Dataset',
      definition:
        'Kumpulan data yang disusun dalam bentuk observasi dan variabel.',
    },
    {
      term: 'Library',
      definition:
        'Tempat SAS menyimpan dan mengelompokkan dataset.',
    },
    {
      term: 'WORK',
      definition:
        'Library sementara yang tersedia secara default dalam SAS.',
    },
    {
      term: 'Observation',
      definition:
        'Satu baris atau rekaman dalam dataset.',
    },
    {
      term: 'Variable',
      definition:
        'Kolom yang menyimpan satu jenis informasi.',
    },
    {
      term: 'Value',
      definition:
        'Nilai yang tersimpan pada suatu variabel dalam sebuah observasi.',
    },
    {
      term: 'Descriptor Portion',
      definition:
        'Bagian dataset yang menyimpan informasi dan atribut dataset.',
    },
    {
      term: 'Data Portion',
      definition:
        'Bagian dataset yang menyimpan nilai aktual observasi.',
    },
    {
      term: 'Numeric',
      definition:
        'Tipe data yang digunakan SAS untuk menyimpan angka.',
    },
    {
      term: 'Character',
      definition:
        'Tipe data yang digunakan SAS untuk menyimpan teks.',
    },
    {
      term: 'Metadata',
      definition:
        'Informasi yang menjelaskan karakteristik data.',
    },
    {
      term: 'Length',
      definition:
        'Panjang penyimpanan suatu variabel dalam byte.',
    },
    {
      term: 'Format',
      definition:
        'Aturan yang menentukan bagaimana nilai ditampilkan.',
    },
    {
      term: 'Informat',
      definition:
        'Aturan yang menentukan bagaimana nilai masukan dibaca.',
    },
    {
      term: 'Label',
      definition:
        'Deskripsi tambahan yang menjelaskan suatu variabel.',
    },
    {
      term: 'Missing Value',
      definition:
        'Nilai yang tidak tersedia atau tidak diketahui.',
    },
    {
      term: 'Unit of Analysis',
      definition:
        'Entitas yang menjadi fokus analisis dalam penelitian.',
    },
    {
      term: 'Truncation',
      definition:
        'Kondisi ketika nilai karakter terpotong karena ruang penyimpanan tidak mencukupi.',
    },
  ],

  sasLabs: [
    {
      id: 'dataset-basic-structure',
      title: 'Lab 1 — Mengenal Struktur Dataset',
      description:
        'Membuat dataset sederhana dan memeriksa observasi, variabel, tipe data, serta metadata.',

      initialCode: `data elderly;
  length id $5 care_group $12;
  input id $ age care_group $ protein;
  datalines;
001 65 Low 60
002 68 High 45
003 70 Medium 70
004 72 Low 80
005 75 High 50
;
run;

proc print data=elderly;
run;

proc contents data=elderly varnum;
run;

proc means data=elderly n mean min max;
  var age protein;
run;

proc freq data=elderly;
  tables care_group;
run;`,

      codeExplanations: [
        {
          code: 'data elderly;',
          explanation:
            'Membuat dataset bernama ELDERLY dalam library WORK.',
        },
        {
          code: 'length id $5 care_group $12;',
          explanation:
            'Menentukan panjang penyimpanan variabel karakter.',
        },
        {
          code: 'input id $ age care_group $ protein;',
          explanation:
            'Mendefinisikan empat variabel. Simbol $ menandakan tipe karakter.',
        },
        {
          code: 'proc print data=elderly;',
          explanation:
            'Menampilkan nilai aktual dataset.',
        },
        {
          code: 'proc contents data=elderly varnum;',
          explanation:
            'Menampilkan metadata berdasarkan urutan variabel dalam dataset.',
        },
        {
          code: 'proc means data=elderly n mean min max;',
          explanation:
            'Menghitung statistik variabel numerik.',
        },
        {
          code: 'tables care_group;',
          explanation:
            'Menghitung frekuensi setiap kategori caregiving.',
        },
      ],

      interpretation: [
        'Dataset memiliki 5 observasi dan 4 variabel.',
        'ID dan CARE_GROUP bertipe karakter.',
        'AGE dan PROTEIN bertipe numerik.',
        'ID 001 tetap memiliki angka nol di bagian awal.',
        'Rata-rata protein adalah 61 gram.',
        'Kategori Low memiliki 2 observasi.',
        'Kategori High memiliki 2 observasi.',
        'Kategori Medium memiliki 1 observasi.',
      ],

      exercises: [
        {
          title: 'Menambahkan Observasi',
          instruction:
            'Tambahkan peserta 006 dengan usia 80 tahun, kelompok High, dan protein 55 gram.',
          expectedResult:
            'Dataset memiliki 6 observasi dan rata-rata protein menjadi 60 gram.',
        },
        {
          title: 'Mengubah Tipe ID',
          instruction:
            'Hapus ID dari statement LENGTH, kemudian hapus simbol $ setelah ID pada INPUT.',
          expectedResult:
            'ID menjadi numeric dan nilai 001 disimpan sebagai 1.',
        },
        {
          title: 'Menambahkan Variabel',
          instruction:
            'Tambahkan variabel care_hours dan isi nilainya untuk setiap peserta.',
          expectedResult:
            'Dataset memiliki 5 variabel.',
        },
      ],
    },

    {
      id: 'dataset-character-length',
      title: 'Lab 2 — LENGTH dan Data yang Terpotong',
      description:
        'Memahami dampak panjang penyimpanan karakter yang terlalu pendek terhadap kualitas data.',

      initialCode: `data short_length;
  length care_group $4;
  input id care_group $;
  datalines;
1 Low
2 High
3 Medium
4 Medium
;
run;

data correct_length;
  length care_group $12;
  input id care_group $;
  datalines;
1 Low
2 High
3 Medium
4 Medium
;
run;

proc print data=short_length;
run;

proc contents data=short_length varnum;
run;

proc print data=correct_length;
run;

proc contents data=correct_length varnum;
run;

proc freq data=short_length;
  tables care_group;
run;

proc freq data=correct_length;
  tables care_group;
run;`,

      codeExplanations: [
        {
          code: 'length care_group $4;',
          explanation:
            'Membatasi penyimpanan karakter CARE_GROUP menjadi 4 byte.',
        },
        {
          code: 'length care_group $12;',
          explanation:
            'Menyediakan panjang penyimpanan yang cukup untuk seluruh kategori contoh.',
        },
        {
          code: 'proc contents',
          explanation:
            'Memeriksa perbedaan panjang variabel pada kedua dataset.',
        },
        {
          code: 'proc freq',
          explanation:
            'Memeriksa perubahan kategori akibat pemotongan karakter.',
        },
      ],

      interpretation: [
        'Kedua dataset memiliki jumlah observasi yang sama.',
        'SHORT_LENGTH memiliki panjang CARE_GROUP sebesar 4 byte.',
        'CORRECT_LENGTH memiliki panjang CARE_GROUP sebesar 12 byte.',
        'Medium dapat terpotong menjadi Medi pada SHORT_LENGTH.',
        'Pemotongan karakter dapat mengubah kategori asli penelitian.',
        'Menentukan LENGTH yang tepat membantu menjaga kualitas data.',
      ],

      exercises: [
        {
          title: 'Panjang Karakter Sangat Pendek',
          instruction:
            'Ubah LENGTH CARE_GROUP pada SHORT_LENGTH menjadi $2.',
          expectedResult:
            'Low menjadi Lo, High menjadi Hi, dan Medium menjadi Me.',
        },
        {
          title: 'Memperbaiki Panjang Karakter',
          instruction:
            'Ubah LENGTH menjadi $20 dan jalankan ulang.',
          expectedResult:
            'Seluruh kategori contoh tersimpan secara lengkap.',
        },
        {
          title: 'Mengamati Kategori yang Tergabung',
          instruction:
            'Gunakan LENGTH $4 dan tambahkan kategori HighRisk serta HighCare.',
          expectedResult:
            'HighRisk dan HighCare sama-sama terpotong menjadi High sehingga kategori berbeda dapat tergabung.',
        },
      ],
    },

    {
      id: 'dataset-format-label-metadata',
      title: 'Lab 3 — FORMAT, LABEL, dan Metadata',
      description:
        'Memahami perbedaan antara nilai asli, tampilan nilai, dan deskripsi variabel.',

      initialCode: `data nutrition;
  input id protein energy ratio;

  format protein 8.2;
  format energy comma12.2;
  format ratio percent8.1;

  label protein='Daily Protein Intake (g)';
  label energy='Daily Energy Intake (kcal)';
  label ratio='Activity Ratio';

  datalines;
1 60.5678 1800.567 0.75
2 70.1234 2000.123 0.60
3 80.9876 2100.456 0.85
;
run;

proc print data=nutrition;
run;

proc contents data=nutrition varnum;
run;

proc means data=nutrition n mean sum maxdec=4;
  var protein energy ratio;
run;`,

      codeExplanations: [
        {
          code: 'format protein 8.2;',
          explanation:
            'Menampilkan protein menggunakan dua angka desimal.',
        },
        {
          code: 'format energy comma12.2;',
          explanation:
            'Menampilkan energi dengan pemisah ribuan dan dua angka desimal.',
        },
        {
          code: 'format ratio percent8.1;',
          explanation:
            'Menampilkan nilai rasio dalam bentuk persentase.',
        },
        {
          code: "label protein='Daily Protein Intake (g)';",
          explanation:
            'Memberikan deskripsi lengkap mengenai variabel PROTEIN.',
        },
        {
          code: 'proc contents data=nutrition varnum;',
          explanation:
            'Memeriksa nama, tipe, panjang, format, dan label variabel.',
        },
      ],

      interpretation: [
        'Nilai protein 60.5678 ditampilkan sebagai 60.57.',
        'Nilai energi 1800.567 ditampilkan sebagai 1,800.57.',
        'Nilai rasio 0.75 ditampilkan sebagai 75.0%.',
        'FORMAT tidak mengubah nilai asli yang tersimpan.',
        'LABEL tidak mengubah nama variabel.',
        'Rata-rata protein berdasarkan nilai asli adalah sekitar 70.5596 gram.',
        'PROC CONTENTS membantu memeriksa metadata variabel.',
      ],

      exercises: [
        {
          title: 'Mengubah Tampilan Desimal',
          instruction:
            'Ubah FORMAT PROTEIN dari 8.2 menjadi 8.1.',
          expectedResult:
            'Protein ditampilkan dengan satu angka desimal, tetapi nilai asli tidak berubah.',
        },
        {
          title: 'Menghapus FORMAT',
          instruction:
            'Hapus statement FORMAT RATIO.',
          expectedResult:
            'Rasio kembali ditampilkan sebagai nilai numerik seperti 0.75.',
        },
        {
          title: 'Mengubah LABEL',
          instruction:
            'Ubah label PROTEIN menjadi Asupan Protein Harian.',
          expectedResult:
            'Metadata label berubah, tetapi nama variabel tetap PROTEIN.',
        },
      ],
    },

    {
      id: 'dataset-observation-missing-values',
      title: 'Lab 4 — Observasi, Kunjungan, dan Missing Value',
      description:
        'Memahami perbedaan jumlah peserta dan jumlah observasi serta dampak missing value pada analisis.',

      initialCode: `data visits;
  input id visit age protein;
  datalines;
1 1 65 60
1 2 65 65
2 1 70 50
2 2 70 .
3 1 75 80
3 2 75 75
;
run;

proc print data=visits;
run;

proc contents data=visits varnum;
run;

proc freq data=visits;
  tables id;
run;

proc means data=visits
  n nmiss mean median std min max;
  var protein;
run;

proc means data=visits
  n nmiss mean nway;
  class visit;
  var protein;
run;`,

      codeExplanations: [
        {
          code: 'input id visit age protein;',
          explanation:
            'Mendefinisikan ID peserta, nomor kunjungan, usia, dan protein.',
        },
        {
          code: '2 2 70 .',
          explanation:
            'Peserta nomor 2 pada kunjungan kedua tidak memiliki nilai protein.',
        },
        {
          code: 'tables id;',
          explanation:
            'Menghitung jumlah observasi untuk setiap ID peserta.',
        },
        {
          code: 'n nmiss mean',
          explanation:
            'Menghitung jumlah nilai valid, jumlah nilai hilang, dan rata-rata.',
        },
        {
          code: 'class visit;',
          explanation:
            'Mengelompokkan statistik berdasarkan nomor kunjungan.',
        },
      ],

      interpretation: [
        'Dataset memiliki 6 observasi.',
        'Dataset hanya memiliki 3 peserta unik.',
        'Setiap peserta memiliki 2 kunjungan.',
        'Variabel PROTEIN memiliki 5 nilai valid dan 1 missing value.',
        'Rata-rata protein dari seluruh nilai valid adalah 66 gram.',
        'Rata-rata protein pada kunjungan pertama adalah sekitar 63.33 gram.',
        'Rata-rata protein pada kunjungan kedua adalah 70 gram.',
        'Rata-rata tersebut bersifat deskriptif dan belum memperhitungkan korelasi pengukuran berulang.',
      ],

      exercises: [
        {
          title: 'Missing Value Menjadi Nol',
          instruction:
            'Ubah nilai protein yang missing menjadi 0.',
          expectedResult:
            'N menjadi 6, NMISS menjadi 0, dan rata-rata protein turun menjadi 55 gram.',
        },
        {
          title: 'Kode Missing yang Salah',
          instruction:
            'Ubah nilai protein yang missing menjadi 999.',
          expectedResult:
            'SAS memperlakukan 999 sebagai angka valid sehingga rata-rata menjadi 221.5 gram.',
        },
        {
          title: 'Menambahkan Kunjungan',
          instruction:
            'Tambahkan baris 1 3 65 70 untuk peserta pertama.',
          expectedResult:
            'Dataset memiliki 7 observasi, tetapi jumlah peserta unik tetap 3.',
        },
        {
          title: 'Memeriksa Perbedaan Kunjungan',
          instruction:
            'Ganti CLASS VISIT menjadi CLASS ID.',
          expectedResult:
            'Statistik protein dikelompokkan berdasarkan peserta, bukan berdasarkan kunjungan.',
        },
      ],
    },
  ],
}

export default lesson
