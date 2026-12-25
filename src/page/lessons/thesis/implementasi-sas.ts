import { createStudyLesson } from '../createStudyLesson'

export default createStudyLesson({
  topic: 'Implementasi SAS',
  englishTitle: 'SAS Implementation',

  introduction:
    'Bayangkan kamu sudah mengumpulkan data dari 1.000 responden. Sekarang kamu ingin mengetahui apakah perempuan yang menghabiskan lebih banyak waktu untuk merawat keluarga memiliki kebiasaan makan dan aktivitas fisik yang berbeda. Bagaimana cara mengolah ribuan angka tersebut menjadi informasi yang bermakna? Di sinilah SAS membantu peneliti mengelola, memeriksa, dan menganalisis data secara sistematis.',

  objectives: [
    'Memahami bagaimana rencana penelitian diterjemahkan menjadi program SAS.',
    'Mengenali fungsi DATA Step dan PROC Step.',
    'Memeriksa kualitas data sebelum melakukan analisis.',
    'Memilih prosedur SAS sesuai tujuan penelitian.',
    'Membaca log dan memeriksa kebenaran hasil analisis.',
    'Membuat program yang dapat dijalankan kembali secara konsisten.',
    "Menerjemahkan SAP simulasi ke program SAS yang dapat diulang, dengan audit dan batas antara latihan dan analisis S3 nyata.",
  ],

  analogy:
    "SAS seperti mesin pencuci dan pengolah bahan di dapur. DATA step menyiapkan bahan, PROC step mengolahnya, dan log mengingatkan kesalahan. Mesin hanya mengikuti aturan; bahan salah tetap bisa menghasilkan output yang terlihat rapi.",

  map: [
    'Tentukan tujuan analisis',
    'Masukkan dataset',
    'Periksa struktur dan kualitas data',
    'Siapkan variabel penelitian',
    'Jalankan analisis statistik',
    'Periksa log dan output',
    'Simpan dan dokumentasikan hasil',
  ],

  formula: `/* 1. Membuat dataset simulasi */
data work.research;
    input id age care_min vegetable_g activity_min;
    datalines;
1 65 60  300 180
2 68 120 250 150
3 70 240 150 90
4 72 180 200 120
5 66 30  350 210
6 74 300 100 60
7 69 90  .   160
8 71 150 220 130
;
run;

/* 2. Memeriksa struktur dataset */
proc contents data=work.research;
run;

/* 3. Melihat isi dataset */
proc print data=work.research;
run;

/* 4. Memeriksa kualitas data */
proc means data=work.research
    n nmiss mean min max maxdec=2;
    var age care_min vegetable_g activity_min;
run;

/* 5. Membuat variabel baru */
data work.analysis;
    set work.research;

    care_hour = care_min / 60;

    length care_group $ 12;

    if missing(care_min) then care_group = '';
    else if care_min < 120 then care_group = 'Rendah';
    else care_group = 'Tinggi';
run;

/* 6. Memeriksa jumlah setiap kelompok */
proc freq data=work.analysis;
    tables care_group / missing;
run;

/* 7. Membandingkan rata-rata antar kelompok */
proc means data=work.analysis
    n nmiss mean std maxdec=2;
    class care_group;
    var vegetable_g activity_min;
run;`,

  sections: [
    [
      "Jembatan ke tesis S2 — metode yang dilaporkan dan yang hanya latihan",
      "Studi 1 tesis memakai SAS 9.4, age-adjusted ANCOVA dan regresi linear untuk tren. Kode asli tidak tersedia. Mini project ini menggunakan data sintetis yang sama dengan paket SAS/Analysis Lab, sehingga tidak menghasilkan replikasi angka tesis.",
      "Alur program: (1) definisi dan data mentah, (2) audit duplikat ID 3 dan invalid, (3) care_clean, (4) care_analytic per model, (5) deskriptif, (6) PROC GLM adjusted LS-means/difference, (7) PROC REG diagnostik dan sensitivitas, (8) tabel output dan log.",
      "SAS: category care_group = 0/1/2 dengan missing dibiarkan missing; nilai 7 masuk grup 2. Gunakan CLASS care_group, bukan mengasumsikan 0/1/2 sebagai interval sama. PROC GLM LSMEANS / PDIFF CL menghasilkan perbandingan; baca arah high−non serta CI yang sesuai. P global, p contrast, dan p tren berbeda.",
      "Dokumentasikan versi script, data, SAS log dan output, ide tipe/unit dari kamus data. Jangan menyimpan data responden asli di web playground atau perangkat publik tanpa izin; program ini memakai DATALINES sintetis."
    ],
    [
      "Capstone 8 — jalankan program dan cek hasil acuan",
      "Buka thesis-practice/thesis_capstone_workflow.sas di SAS Studio/SAS 9.4 dengan SAS/STAT. Jalankan dari awal. Data simulasi mandiri; tidak memerlukan file CSV untuk menjalankan DATALINES.",
      "Cek 20→19→16, mean aktivitas kasar 35,333/34,800/37,600, LS-means usia-adjusted 35,4219/34,8885/37,4052; contrast ≥7 minus non = 1,9833 (CI 95% 0,2197–3,7470; p≈0,0306, tanpa koreksi multipel). Jika output menampilkan non minus high, tanda dan CI berbalik.",
      "Model sekunder kontinu n=16: beta adjusted usia per jam/minggu ≈0,12035 (CI 0,01434–0,22636). Cek residual, VIF dan pengaruh ID 15; simpan output serta catatan sensitivitas. Semua angka merupakan hasil acuan hitungan independen dari simulasi, bukan output SAS yang telah dijalankan.",
      "Latihan: apakah model longitudinal bisa langsung dijalankan pada dataset ini? Tidak. Perlu validasi tiga kunjungan, baseline covariates, definisi delta, dataset analytic wide dan rencana missing. Kode contoh longitudinal hanya template dalam workbook, belum dianalisis."
    ],
    [
      '1. Apa itu implementasi SAS?',
      'Implementasi SAS adalah proses menerjemahkan rencana analisis penelitian menjadi serangkaian perintah yang dapat dijalankan oleh komputer. SAS membantu mengolah data dalam jumlah besar dengan cara yang terstruktur dan konsisten.',

      'Misalnya, peneliti ingin mengetahui rata-rata usia responden, jumlah peserta yang memiliki aktivitas fisik rendah, dan hubungan antara waktu merawat keluarga dengan konsumsi sayur. Setiap pertanyaan tersebut membutuhkan langkah dan prosedur SAS yang sesuai.',
    ],

    [
      '2. Mulai dari pertanyaan penelitian',
      'Sebelum menulis kode, tentukan terlebih dahulu apa yang ingin diketahui, siapa yang akan dianalisis, variabel apa yang digunakan, dan hasil seperti apa yang ingin diperoleh.',

      'Contohnya, jika pertanyaannya adalah “Berapa rata-rata konsumsi sayur responden?”, kita membutuhkan variabel konsumsi sayur dan prosedur untuk menghitung rata-rata. Jika pertanyaannya berubah menjadi “Apakah konsumsi sayur berbeda berdasarkan waktu merawat keluarga?”, kita juga membutuhkan variabel kelompok dan metode perbandingan.',
    ],

    [
      '3. Mengenal dataset dalam SAS',
      'Dataset adalah kumpulan data yang tersusun dalam bentuk baris dan kolom, mirip seperti tabel Excel. Setiap baris disebut observation, sedangkan setiap kolom disebut variable.',

      'Pada contoh program di atas, terdapat delapan responden dengan lima variabel awal. ID menunjukkan identitas penelitian, age menunjukkan usia dalam tahun, care_min menunjukkan waktu merawat dalam menit per hari, vegetable_g menunjukkan konsumsi sayur dalam gram per hari, dan activity_min menunjukkan aktivitas fisik dalam menit per minggu.',
    ],

    [
      '4. Mengenal DATA Step dan PROC Step',
      'Sebagian besar pekerjaan dalam SAS dapat dipahami melalui dua jenis langkah utama. DATA Step digunakan untuk membuat, membaca, membersihkan, dan mengubah dataset. PROC Step digunakan untuk menjalankan prosedur tertentu, seperti menampilkan data, menghitung statistik, atau membuat grafik.',

      'Sebagai contoh, mengubah waktu merawat dari menit menjadi jam dilakukan menggunakan DATA Step. Menghitung rata-rata waktu merawat menggunakan PROC MEANS. Perintah RUN menandai bahwa langkah tersebut siap dijalankan.',
    ],

    [
      '5. Memasukkan dan menyimpan data',
      'Data dapat dimasukkan secara langsung menggunakan INPUT dan DATALINES untuk latihan sederhana. Dalam penelitian sebenarnya, data sering berasal dari Excel, CSV, database, atau dataset SAS yang sudah tersedia.',

      'SAS memiliki library bernama WORK untuk menyimpan dataset sementara selama sesi berlangsung. Dataset tersebut umumnya akan hilang ketika sesi berakhir. Untuk penyimpanan permanen, peneliti dapat menghubungkan library ke lokasi penyimpanan menggunakan LIBNAME.',
    ],

    [
      '6. Periksa struktur data dengan PROC CONTENTS',
      'Sebelum melakukan analisis, kenali terlebih dahulu isi dataset. PROC CONTENTS membantu menampilkan nama variabel, tipe data, panjang penyimpanan, format, label, dan informasi jumlah observasi.',

      'Misalnya, variabel usia seharusnya berisi angka agar dapat dihitung rata-ratanya. Namun, ketika diimpor dari Excel, usia mungkin terbaca sebagai teks karena terdapat jawaban seperti “tidak diketahui”. Pemeriksaan struktur membantu menemukan masalah ini sejak awal.',
    ],

    [
      '7. Lihat data asli dengan PROC PRINT',
      'PROC PRINT digunakan untuk menampilkan isi dataset dalam bentuk tabel. Langkah ini membantu peneliti melihat bagaimana data sebenarnya tersimpan setelah dimasukkan ke SAS.',

      'Bayangkan kamu menerima paket berisi 1.000 buah apel. Sebelum mengolah semuanya, kamu tentu ingin membuka kotak dan memeriksa beberapa buah terlebih dahulu. Dalam dataset besar, kamu dapat menggunakan OBS=10 untuk melihat sepuluh observasi pertama. Pemeriksaan seluruh dataset tetap diperlukan melalui prosedur validasi.',
    ],

    [
      '8. Periksa kualitas data dengan PROC MEANS',
      'PROC MEANS membantu menemukan nilai yang tidak wajar melalui statistik sederhana. N menunjukkan jumlah nilai yang tersedia, NMISS menunjukkan jumlah nilai yang hilang, MEAN menunjukkan rata-rata, MIN menunjukkan nilai terkecil, dan MAX menunjukkan nilai terbesar.',

      'Misalnya, hasil pemeriksaan menunjukkan usia maksimum 250 tahun atau waktu merawat keluarga selama 1.800 menit dalam satu hari. Karena satu hari hanya memiliki 1.440 menit, nilai tersebut perlu ditelusuri kembali ke sumber data sebelum digunakan dalam analisis.',
    ],

    [
      '9. Jangan abaikan missing data',
      'Missing data adalah informasi yang tidak tersedia. Dalam SAS, nilai numerik yang hilang biasanya ditampilkan menggunakan tanda titik (.). Nilai karakter yang hilang ditampilkan sebagai isian kosong.',

      'Pada dataset latihan, responden nomor 7 tidak memiliki informasi konsumsi sayur. Artinya, kita belum mengetahui berapa gram sayur yang dikonsumsinya. Jika langsung mengganti nilai tersebut menjadi nol, rata-rata konsumsi sayur dapat menjadi lebih rendah dari yang seharusnya.',
    ],

    [
      '10. Membuat variabel baru dengan DATA Step',
      'Data mentah sering kali perlu diubah menjadi bentuk yang lebih mudah digunakan dalam analisis. Proses ini disebut transformasi data. Peneliti dapat mengubah satuan, menghitung nilai baru, atau membuat kategori berdasarkan aturan tertentu.',

      'Misalnya, responden merawat keluarga selama 180 menit per hari. Dengan perintah care_hour = care_min / 60, SAS menghasilkan nilai 3 jam per hari. Variabel asli tetap disimpan sehingga peneliti dapat memeriksa kembali hasil perhitungannya.',
    ],

    [
      '11. Membentuk kelompok dengan IF-THEN-ELSE',
      'IF-THEN-ELSE digunakan untuk membuat keputusan berdasarkan kondisi tertentu. Pada latihan ini, responden dengan waktu merawat kurang dari 120 menit dikelompokkan sebagai Rendah, sedangkan responden dengan waktu merawat 120 menit atau lebih dikelompokkan sebagai Tinggi.',

      'Respons dengan nilai yang hilang diperiksa terlebih dahulu karena SAS memperlakukan nilai numerik missing sebagai lebih kecil daripada angka biasa dalam perbandingan. Tanpa pemeriksaan tersebut, peserta dengan waktu merawat yang tidak diketahui dapat masuk ke kelompok Rendah secara keliru. Batas 120 menit hanya digunakan untuk latihan.',
    ],

    [
      '12. Memeriksa kelompok dengan PROC FREQ',
      'PROC FREQ digunakan untuk menghitung jumlah dan persentase setiap kategori. Prosedur ini sangat berguna setelah membuat variabel kelompok atau ketika memeriksa jawaban kuesioner.',

      'Dalam contoh latihan, tiga responden berada dalam kelompok waktu merawat Rendah dan lima responden dalam kelompok Tinggi. Artinya, 37,5% peserta berada dalam kelompok Rendah dan 62,5% berada dalam kelompok Tinggi. Jumlah keduanya harus sesuai dengan delapan responden yang tersedia.',
    ],

    [
      '13. Membandingkan kelompok menggunakan CLASS',
      'Pernyataan CLASS pada PROC MEANS memungkinkan SAS menghitung statistik secara terpisah untuk setiap kelompok. Dengan demikian, kita dapat melihat rata-rata konsumsi sayur dan aktivitas fisik berdasarkan durasi merawat keluarga.',

      'Bayangkan kamu ingin membandingkan nilai rata-rata kelas A dan kelas B. Daripada menghitung semua siswa secara bersamaan, kamu memisahkan mereka berdasarkan kelas. CLASS melakukan pekerjaan serupa pada dataset penelitian. Perbedaan rata-rata yang terlihat masih bersifat deskriptif.',
    ],

    [
      '14. Memilih prosedur SAS yang sesuai',
      'Setiap prosedur SAS memiliki fungsi yang berbeda. PROC MEANS digunakan untuk merangkum data numerik, PROC FREQ untuk distribusi kategori, PROC TTEST untuk membandingkan rata-rata dua kelompok sesuai rancangan, dan PROC CORR untuk mempelajari korelasi.',

      'Jika ingin mempelajari hubungan waktu merawat dengan konsumsi sayur dalam gram sambil mempertimbangkan usia, peneliti dapat menggunakan regresi linear seperti PROC REG. Jika hasil yang diteliti memiliki dua kategori, misalnya mengalami atau tidak mengalami suatu kondisi, PROC LOGISTIC dapat menjadi pilihan. Pemilihan metode tetap bergantung pada desain dan asumsi statistik.',
    ],

    [
      '15. Membaca log SAS',
      'Setiap kali program dijalankan, SAS menghasilkan log yang berisi informasi mengenai proses eksekusi. Tiga pesan yang paling sering ditemukan adalah NOTE, WARNING, dan ERROR.',

      'NOTE memberikan informasi mengenai proses yang terjadi, WARNING menunjukkan sesuatu yang perlu diperhatikan, dan ERROR menunjukkan kesalahan yang dapat menghambat proses. Beberapa NOTE juga penting, misalnya ketika SAS melakukan konversi tipe data otomatis atau menghasilkan nilai missing dari sebuah perhitungan.',
    ],

    [
      '16. Program berhasil belum tentu hasilnya benar',
      'SAS menjalankan perintah sesuai kode yang diberikan. Jika peneliti memberikan rumus atau aturan yang keliru tetapi sintaksnya valid, SAS tetap dapat menghasilkan output.',

      'Misalnya, peneliti ingin mengubah 180 menit menjadi jam, tetapi menulis care_min / 100. SAS akan menghasilkan 1,8 tanpa harus menampilkan ERROR. Padahal hasil yang benar adalah 3 jam. Karena itu, selalu cocokkan beberapa hasil program dengan perhitungan manual.',
    ],

    [
      '17. Periksa hasil sebelum membuat kesimpulan',
      'Setelah memperoleh output, periksa kembali jumlah responden, satuan variabel, jumlah missing, kelompok pembanding, dan metode analisis yang digunakan. Pastikan semuanya sesuai dengan rencana penelitian.',

      'Jika menggunakan PROC LOGISTIC, periksa kategori kejadian yang diprediksi, kelompok referensi, jumlah peserta yang dianalisis, keberhasilan model mencapai konvergensi, serta nilai Odds Ratio dan interval kepercayaannya. Kesalahan memilih kategori kejadian dapat membalik arah interpretasi.',
    ],

    [
      '18. Buat penelitian yang dapat diulang',
      'Reproducibility berarti proses analisis dapat dijalankan kembali menggunakan data, kode, dan aturan yang terdokumentasi untuk menghasilkan keluaran yang konsisten.',

      'Simpan data mentah, program pembersihan, program analisis, log, dan hasil dalam lokasi yang terpisah. Catat versi data serta alasan perubahan variabel. Hindari mengedit data mentah secara manual tanpa dokumentasi dan lindungi informasi pribadi responden.',
    ],
  ],

  example:
    `Mari periksa hasil program menggunakan delapan responden simulasi.

    Langkah 1 — Periksa jumlah data

    Jumlah responden = 8
    Data konsumsi sayur tersedia = 7
    Data konsumsi sayur hilang = 1

    Langkah 2 — Hitung rata-rata konsumsi sayur

    (300 + 250 + 150 + 200 + 350 + 100 + 220) ÷ 7

    = 1.570 ÷ 7
    = 224,29 gram per hari

    Langkah 3 — Bandingkan kelompok

    Waktu merawat rendah:
    Jumlah peserta = 3
    Data konsumsi sayur tersedia = 2
    Rata-rata konsumsi sayur = 325 gram per hari
    Rata-rata aktivitas fisik = 183,33 menit per minggu

    Waktu merawat tinggi:
    Jumlah peserta = 5
    Data konsumsi sayur tersedia = 5
    Rata-rata konsumsi sayur = 184 gram per hari
    Rata-rata aktivitas fisik = 110 menit per minggu

    Langkah 4 — Interpretasi

    Dalam data simulasi ini, kelompok dengan waktu merawat lebih tinggi memiliki rata-rata konsumsi sayur dan aktivitas fisik yang lebih rendah.

    Namun, perbandingan sederhana ini belum membuktikan hubungan sebab-akibat. Jumlah peserta sangat kecil dan faktor lain seperti usia, kondisi kesehatan, serta keadaan ekonomi belum diperhitungkan.`,

  quiz: {
    question:
      'Seorang peneliti memiliki 500 responden. Setelah menjalankan PROC MEANS untuk konsumsi sayur, SAS menampilkan N = 470 dan NMISS = 30. Apa arti hasil tersebut?',

    options: [
      'Sebanyak 30 responden tidak mengonsumsi sayur.',
      'Sebanyak 470 responden memiliki data konsumsi sayur dan 30 responden tidak memiliki informasi tersebut.',
      'SAS menghapus 30 responden dari dataset asli.',
      'Program SAS mengalami kesalahan karena jumlah N kurang dari 500.',
    ],

    answer:
      'Sebanyak 470 responden memiliki data konsumsi sayur dan 30 responden tidak memiliki informasi tersebut.',

    explanation:
      'N menunjukkan jumlah nilai yang tersedia untuk variabel yang dianalisis, sedangkan NMISS menunjukkan jumlah nilai yang hilang. PROC MEANS menghitung rata-rata konsumsi sayur berdasarkan 470 nilai yang tersedia. Ketiga puluh responden lainnya tetap berada dalam dataset asli.',
  },

  glossary: [
    [
      'SAS',
      'Perangkat lunak yang digunakan untuk pengelolaan data, analisis statistik, dan pelaporan.',
    ],
    [
      'Dataset',
      'Kumpulan data yang disusun dalam bentuk baris dan kolom.',
    ],
    [
      'Observation',
      'Satu baris data yang mewakili satu unit pengamatan.',
    ],
    [
      'Variable',
      'Kolom yang menyimpan karakteristik atau informasi tertentu.',
    ],
    [
      'DATA Step',
      'Bagian program SAS untuk membuat, membaca, dan mengubah dataset.',
    ],
    [
      'PROC Step',
      'Bagian program SAS untuk menjalankan prosedur pengolahan atau analisis data.',
    ],
    [
      'Library',
      'Lokasi penyimpanan yang dikenali oleh SAS untuk mengakses dataset.',
    ],
    [
      'WORK',
      'Library sementara yang digunakan selama sesi SAS berlangsung.',
    ],
    [
      'Raw Data',
      'Data asli sebelum proses pembersihan dan transformasi.',
    ],
    [
      'Analytical Dataset',
      'Dataset yang telah disiapkan sesuai kebutuhan analisis penelitian.',
    ],
    [
      'Data Validation',
      'Proses memeriksa apakah data memenuhi aturan dan rentang yang diharapkan.',
    ],
    [
      'Data Transformation',
      'Proses mengubah atau menghitung variabel untuk kebutuhan analisis.',
    ],
    [
      'Missing Data',
      'Nilai yang tidak tersedia atau tidak diketahui.',
    ],
    [
      'N',
      'Jumlah nilai yang tersedia untuk variabel yang dianalisis.',
    ],
    [
      'NMISS',
      'Jumlah nilai yang hilang pada variabel yang dianalisis.',
    ],
    [
      'Log',
      'Catatan proses eksekusi program SAS.',
    ],
    [
      'Output',
      'Hasil pengolahan data seperti tabel, grafik, dan statistik.',
    ],
    [
      'Reproducibility',
      'Kemampuan menjalankan kembali proses analisis dengan hasil yang konsisten.',
    ],
  ],

  takeaways: [
    'Mulailah dari pertanyaan penelitian sebelum menulis kode SAS.',
    'DATA Step menyiapkan data, sedangkan PROC Step menjalankan prosedur pengolahan dan analisis.',
    'Periksa struktur, jumlah observasi, nilai missing, dan rentang data sebelum melakukan analisis.',
    'Pertahankan data mentah agar setiap perubahan dapat ditelusuri.',
    'Pilih prosedur statistik sesuai pertanyaan dan jenis variabel.',
    'Periksa NOTE, WARNING, dan ERROR pada log SAS.',
    'Cocokkan hasil SAS dengan perhitungan manual sederhana.',
    'Dokumentasikan seluruh proses agar analisis dapat dijalankan kembali.',
    "Program yang berhasil tanpa error belum menjamin data dan model benar; cocokkan output dengan SAP, provenance, log dan denominator.",
  ],
})