import { createStudyLesson } from '../createStudyLesson'

export default createStudyLesson({
  topic: 'Persiapan Dataset',
  englishTitle: 'Dataset Preparation',

  introduction:
    'Bayangkan kamu menerima tiga file penelitian. File pertama berisi identitas penelitian dan usia responden, file kedua berisi kebiasaan makan, sedangkan file ketiga berisi aktivitas fisik. Beberapa jawaban kosong, terdapat ID yang berulang, dan satuan waktu berbeda-beda. Apakah data tersebut bisa langsung dianalisis? Sebelum melakukan analisis statistik, peneliti perlu mempersiapkan dataset agar informasi yang digunakan benar, konsisten, dan sesuai dengan tujuan penelitian.',

  objectives: [
    'Memahami perbedaan data mentah dan dataset analitik.',
    'Mengenali struktur dataset dan unit pengamatan.',
    'Memeriksa ID, duplikasi, missing data, dan nilai yang tidak wajar.',
    'Menggabungkan beberapa dataset dengan benar.',
    'Membuat variabel baru sesuai kebutuhan penelitian.',
    'Menjaga keamanan data dan mendokumentasikan proses pengolahan.',
    "Membangun pipeline raw-to-analysis, memeriksa kunci, denominator dan struktur repeated measures untuk proposal S3.",
  ],

  analogy:
    "Menyiapkan dataset seperti menyusun kartu anggota perpustakaan. Kartu asli disimpan, kartu kerja diperiksa, dan catatan pinjaman dari orang yang sama tidak boleh dicampur atau dihapus hanya karena ID sama.",

  map: [
    'Kenali sumber data',
    'Simpan data mentah',
    'Periksa struktur dan ID',
    'Identifikasi masalah data',
    'Gabungkan beberapa dataset',
    'Buat variabel analitik',
    'Validasi hasil pengolahan',
    'Simpan dan dokumentasikan dataset',
  ],

  formula: `/* 1. Data karakteristik responden */
data work.participants;
    input id age care_min;
    datalines;
101 65 60
102 68 120
103 70 240
104 72 180
105 66 30
;
run;

/* 2. Data konsumsi makanan */
data work.diet;
    input id vegetable_g;
    datalines;
101 300
102 250
103 150
104 .
106 200
;
run;

/* 3. Periksa struktur dataset */
proc contents data=work.participants;
run;

proc contents data=work.diet;
run;

/* 4. Periksa frekuensi ID */
proc freq data=work.participants;
    tables id / missing;
run;

proc freq data=work.diet;
    tables id / missing;
run;

/* 5. Urutkan berdasarkan ID */
proc sort data=work.participants out=work.p_sorted;
    by id;
run;

proc sort data=work.diet out=work.d_sorted;
    by id;
run;

/* 6. Gabungkan dan tandai kecocokan */
data work.merged;
    merge work.p_sorted(in=a)
          work.d_sorted(in=b);
    by id;

    length match_status $ 20;

    if a and b then match_status = 'Matched';
    else if a then match_status = 'Only Participants';
    else if b then match_status = 'Only Diet';

    in_participants = a;
    in_diet = b;
run;

/* 7. Periksa hasil penggabungan */
proc freq data=work.merged;
    tables match_status;
run;

proc print data=work.merged;
run;

/* 8. Bentuk dataset analitik */
data work.analysis;
    set work.merged;

    /* Peserta yang terdaftar dalam penelitian */
    if in_participants = 1;

    /* Konversi menit menjadi jam */
    if not missing(care_min) then
        care_hour = care_min / 60;

    /* Tandai data konsumsi yang hilang */
    missing_diet = missing(vegetable_g);
run;

/* 9. Validasi dataset akhir */
proc means data=work.analysis
    n nmiss mean min max maxdec=2;
    var age care_min care_hour vegetable_g;
run;`,

  sections: [
    [
      "Jembatan ke tesis S2 — raw, clean, analytic tidak sama",
      "Tesis mengolah dua studi terpisah; data sumber individu, schema dan kode tidak tersedia. Tabel 3 Studi 2 menunjukkan jumlah kategori orang tua 1.120 (700+232+115+73), sedangkan metode menyebut 1.168 peserta. Selisih 48 perlu konfirmasi melalui flow peserta dan data asli, bukan diasumsikan missing atau kesalahan.",
      "Simpan data mentah tanpa menimpa, buat dataset bersih dan dataset analitik per outcome. WHO Basic Epidemiology bab 3–4 menekankan populasi, seleksi serta denominator; FAO Dietary Assessment §3.6–3.9 menekankan quality control variabel diet.",
      "Latihan yang sama dari paket SAS: dataset sintetis 20 baris, 5 kolom, 19 ID unik. ID 3 duplikat identik, ID 16 durasi missing, ID 17 durasi negatif, ID 18 aktivitas missing, ID 19 sarapan kode 2. Audit duplikat sebelum penghapusan; set kode invalid menjadi missing dengan flag apabila nilai benar tak terkonfirmasi.",
      "Setelah audit: 19 individu; kategori caregiving 0/1/2/missing = 6/5/6/2. N aktivitas valid=18; N model aktivitas+durasi+usia=16; N semua variabel utama=15. Jangan menyingkirkan peserta berdasarkan variabel yang tidak digunakan pada model."
    ],
    [
      "Capstone 6 — dari bentuk long ke analytic wide",
      "Untuk kandidat longitudinal, kunci long = id + visit_month, bukan id saja. Satu peserta dapat memiliki tiga baris; periksa duplikat kunci dan kelengkapan kunjungan. Pisahkan direct identifier dari pseudonim, akses sesuai izin; dataset tidak boleh berisi nama/alamat asli yang tidak perlu.",
      "Contoh ilustrasi: ID A bulan 0 care=3 PA=34; bulan 6 care=10; bulan 12 PA=36. Dalam wide table untuk model primer, satu baris ID A memuat care0=3, care6=10, pa0=34, pa12=36, delta_care_7=1. Nilai PA dan care pada contoh bukan data asli.",
      "Jangan join hanya dengan id jika setiap sumber memiliki banyak kunjungan; bisa menyebabkan kombinasi baris yang salah. Verifikasi kunci id+visit, tanggal/jendela, satuan, integritas merge dan jumlah baris/ID sebelum dan sesudah. Catat missing visit dan alasan; jangan menganggap nol.",
      "Praktik potong lintang jalankan bagian 1–2 thesis_capstone_workflow.sas. Cek 20→19→16 kasus lengkap model aktivitas. Struktur longitudinal masih berupa template tanpa data, dan tidak dapat dianalisis menggunakan CSV satu waktu."
    ],
    [
      '1. Apa itu persiapan dataset?',
      'Persiapan dataset adalah proses mengubah data yang diperoleh dari berbagai sumber menjadi kumpulan data yang siap digunakan untuk analisis statistik.',

      'Dalam penelitian kesehatan, informasi responden dapat berasal dari kuesioner, pemeriksaan fisik, catatan medis, FFQ, maupun alat pengukur aktivitas fisik. Semua informasi tersebut perlu diperiksa dan disusun agar dapat digunakan untuk menjawab pertanyaan penelitian.',
    ],

    [
      '2. Mengenal jenis dataset',
      'Raw dataset adalah data asli yang diterima dari sumber penelitian. Clean dataset adalah data yang telah melalui pemeriksaan dan penanganan masalah kualitas data. Analytical dataset adalah data yang telah disiapkan secara khusus untuk menjawab pertanyaan penelitian tertentu.',

      'Misalnya, data asli memiliki 200 variabel dari berbagai kuesioner. Setelah pemeriksaan, peneliti memilih 15 variabel yang relevan untuk mempelajari hubungan waktu merawat keluarga dengan kebiasaan makan. Dataset berisi variabel yang diperlukan tersebut dapat menjadi dataset analitik.',
    ],

    [
      '3. Jangan mengubah data mentah secara langsung',
      'Data mentah merupakan catatan asli penelitian yang perlu dipertahankan. Setiap proses pembersihan, penggabungan, dan transformasi sebaiknya menghasilkan dataset baru.',

      'Bayangkan kamu memiliki satu-satunya foto keluarga lama. Ketika ingin memperbaiki warnanya, kamu tentu ingin menyimpan foto aslinya. Dengan cara yang sama, menyimpan data mentah memungkinkan peneliti mengulang pengolahan jika ditemukan kesalahan.',
    ],

    [
      '4. Pahami baris, kolom, dan unit pengamatan',
      'Dalam sebuah dataset, kolom biasanya mewakili variabel, sedangkan baris mewakili unit pengamatan. Unit pengamatan dapat berupa satu orang, satu kunjungan, satu hari pengukuran, atau satu jenis makanan.',

      'Jika 100 responden masing-masing mencatat makanan selama tiga hari, dataset dapat memiliki 300 baris. Jumlah pesertanya tetap 100 orang. Memahami perbedaan ini penting agar peneliti tidak salah menghitung jumlah sampel.',
    ],

    [
      '5. Kenali ID penelitian',
      'ID adalah kode yang digunakan untuk mengenali peserta dalam dataset. ID membantu menghubungkan informasi orang yang sama dari beberapa sumber data tanpa harus menggunakan nama lengkapnya.',

      'Contohnya, responden dengan ID 101 memiliki data usia pada file karakteristik peserta, konsumsi sayur pada file makanan, dan durasi olahraga pada file aktivitas fisik. Ketiga informasi tersebut dapat dihubungkan menggunakan ID 101.',
    ],

    [
      '6. Periksa tipe dan format variabel',
      'Setiap variabel memiliki tipe data tertentu. Dalam SAS, dua tipe dasar yang digunakan adalah numeric untuk angka dan character untuk teks. Variabel yang terlihat seperti angka belum tentu disimpan sebagai numeric.',

      'Misalnya, usia yang tersimpan sebagai teks mungkin tidak dapat langsung dihitung rata-ratanya. Sebaliknya, ID seperti 00125 sebaiknya dapat dipertahankan sebagai karakter jika angka nol di depannya merupakan bagian penting dari identitas penelitian. Gunakan PROC CONTENTS untuk memeriksa struktur tersebut.',
    ],

    [
      '7. Temukan data yang berulang (Duplicate Data)',
      'Duplikasi terjadi ketika informasi yang seharusnya dicatat satu kali muncul lebih dari satu kali. Duplikasi yang tidak disengaja dapat membuat seorang peserta memberikan kontribusi berlebihan terhadap hasil analisis.',

      'Namun, dua baris dengan ID yang sama belum tentu merupakan kesalahan. Jika seorang responden menjalani pemeriksaan pada tahun 2024 dan 2025, kedua baris tersebut mungkin sama-sama benar. Periksa apakah kombinasi ID dan waktu pengukuran sudah sesuai sebelum menghapus data.',
    ],

    [
      '8. Periksa nilai yang tidak masuk akal',
      'Range checking adalah pemeriksaan apakah nilai berada dalam batas yang mungkin atau sesuai dengan definisi penelitian. Pemeriksaan ini membantu menemukan kesalahan input, kode khusus, dan kesalahan satuan.',

      'Misalnya, usia 250 tahun, waktu merawat keluarga 1.800 menit per hari, atau konsumsi sayur -100 gram merupakan nilai yang perlu diperiksa. Jangan langsung menghapusnya. Telusuri sumber data dan kamus variabel untuk mengetahui penyebabnya.',
    ],

    [
      '9. Bedakan nilai ekstrem dan kesalahan data',
      'Outlier adalah nilai yang terlihat sangat berbeda dari sebagian besar data lainnya. Nilai ekstrem dapat berasal dari kesalahan pencatatan, tetapi juga dapat menggambarkan kondisi peserta yang sebenarnya.',

      'Jika sebagian besar peserta merawat keluarga selama dua jam sehari dan seorang peserta melaporkan 15 jam sehari, nilai tersebut mungkin terlihat ekstrem. Namun, kondisi itu masih mungkin terjadi. Periksa konteks dan sumbernya sebelum mengambil keputusan.',
    ],

    [
      '10. Identifikasi missing data',
      'Missing data adalah informasi yang tidak tersedia. Penyebabnya dapat berupa peserta yang tidak menjawab, pertanyaan yang tidak berlaku, kegagalan alat ukur, atau informasi yang tidak berhasil digabungkan.',

      'Misalnya, nilai konsumsi sayur sebesar 0 gram berarti responden tidak mengonsumsi sayur pada periode yang diukur. Nilai kosong berarti jumlah konsumsinya belum diketahui. Mengganti semua nilai kosong menjadi nol dapat menghasilkan kesimpulan yang keliru.',
    ],

    [
      '11. Perhatikan kode khusus dalam kuesioner',
      'Beberapa dataset menggunakan angka khusus untuk menyimpan jawaban tertentu. Misalnya, 999 berarti tidak diketahui, 888 berarti menolak menjawab, dan 777 berarti pertanyaan tidak berlaku. Arti kode tersebut harus diperiksa melalui kamus data.',

      'Jika angka 999 pada variabel usia langsung dihitung sebagai usia sebenarnya, rata-rata usia peserta dapat meningkat secara tidak wajar. Lakukan pengodean ulang sesuai dokumentasi sumber dan pertahankan informasi alasan missing jika diperlukan.',
    ],

    [
      '12. Samakan satuan pengukuran',
      'Data yang berasal dari beberapa sumber dapat menggunakan satuan berbeda. Sebelum melakukan perhitungan atau perbandingan, pastikan semua nilai menggunakan satuan yang sesuai.',

      'Contohnya, responden pertama merawat keluarga selama 120 menit per hari, sedangkan responden kedua selama 3 jam per hari. Jika angka 120 dan 3 langsung dibandingkan, hasilnya menyesatkan. Setelah disamakan menjadi jam, nilainya adalah 2 jam dan 3 jam.',
    ],

    [
      '13. Menggabungkan dataset (Data Merging)',
      'Data merging adalah proses menghubungkan informasi dari dua atau lebih dataset menggunakan kunci yang sama, misalnya ID penelitian. Tujuannya agar informasi yang berkaitan dapat digunakan bersama dalam analisis.',

      'Bayangkan kamu memiliki daftar nilai matematika dan daftar nilai bahasa Inggris. Untuk mengetahui kedua nilai milik siswa yang sama, kamu perlu mencocokkan nomor siswanya. Menggabungkan berdasarkan urutan baris saja dapat menyebabkan nilai tertukar antar siswa.',
    ],

    [
      '14. Memahami hubungan antar dataset',
      'One-to-one berarti satu peserta memiliki satu baris pada masing-masing dataset. One-to-many berarti satu peserta memiliki satu baris pada dataset pertama dan beberapa baris pada dataset kedua. Many-to-many berarti kunci yang sama berulang pada kedua dataset.',

      'Dalam penelitian gizi, satu peserta dapat memiliki satu data karakteristik dan tiga catatan konsumsi makanan. Hubungan ini merupakan one-to-many. Jika tujuan analisis menggunakan satu baris per peserta, data konsumsi mungkin perlu diringkas terlebih dahulu sesuai metode penelitian.',
    ],

    [
      '15. Periksa hasil penggabungan',
      'Setelah menggabungkan dataset, periksa jumlah baris, jumlah ID unik, peserta yang cocok, serta peserta yang hanya ditemukan pada salah satu sumber.',

      'Pada program latihan, terdapat lima peserta dalam dataset karakteristik dan lima ID dalam dataset konsumsi makanan. Namun, hanya empat ID yang ditemukan pada kedua dataset. ID 105 tidak memiliki catatan makanan, sedangkan ID 106 tidak ditemukan dalam daftar peserta. Keduanya perlu ditelusuri.',
    ],

    [
      '16. Siapkan data konsumsi makanan',
      'Data konsumsi makanan sering membutuhkan beberapa tahap pengolahan, seperti mengubah ukuran rumah tangga menjadi gram, menghitung frekuensi konsumsi, menghubungkan makanan dengan tabel komposisi pangan, dan merangkum pengukuran berulang.',

      'Misalnya, konsumsi sayur seorang responden selama tiga hari pengukuran adalah 200, 300, dan 250 gram. Rata-rata tiga hari tersebut adalah 250 gram per hari. Nilai ini menggambarkan rata-rata hari yang diukur. Kemampuannya mewakili kebiasaan jangka panjang bergantung pada jumlah dan pemilihan hari pengukuran.',
    ],

    [
      '17. Membuat variabel turunan (Derived Variables)',
      'Variabel turunan adalah variabel baru yang dibuat melalui perhitungan atau penggabungan informasi dari variabel yang sudah tersedia.',

      'Contohnya, care_hour dibuat dengan membagi care_min dengan 60. Jika seseorang merawat keluarga selama 180 menit, hasilnya adalah 3 jam. Contoh lainnya adalah BMI yang dihitung menggunakan berat badan dalam kilogram dibagi kuadrat tinggi badan dalam meter.',
    ],

    [
      '18. Membuat kategori variabel',
      'Peneliti terkadang mengubah variabel numerik menjadi beberapa kelompok untuk membantu penyajian atau menjawab pertanyaan tertentu. Batas kelompok harus memiliki dasar yang jelas dan tidak saling tumpang tindih.',

      'Sebagai latihan, waktu merawat dapat dibagi menjadi kurang dari 1 jam, 1 hingga kurang dari 3 jam, dan 3 jam atau lebih per hari. Simpan juga nilai waktu aslinya karena pengelompokan dapat menghilangkan sebagian informasi mengenai perbedaan antarindividu.',
    ],

    [
      '19. Tentukan peserta yang masuk analisis',
      'Tidak seluruh peserta dalam data mentah selalu memenuhi kriteria penelitian. Kriteria inklusi menentukan siapa yang dapat mengikuti penelitian, sedangkan kriteria eksklusi menentukan kondisi yang menyebabkan peserta tidak disertakan.',

      'Misalnya, penelitian berfokus pada perempuan berusia 65 tahun ke atas. Peserta yang lebih muda tidak masuk populasi sasaran. Peserta dengan data hilang perlu ditangani berdasarkan rencana analisis. Catat jumlah dan alasan setiap pengurangan peserta agar prosesnya transparan.',
    ],

    [
      '20. Buat kamus data (Data Dictionary)',
      'Kamus data adalah dokumen yang menjelaskan arti setiap variabel dalam dataset. Isinya dapat mencakup nama variabel, definisi, tipe data, satuan, kode kategori, sumber, serta aturan missing data.',

      'Misalnya, care_min berarti durasi merawat anggota keluarga dalam menit per hari. care_hour merupakan hasil pembagian care_min dengan 60. vegetable_g berarti konsumsi sayur dalam gram per hari. Dokumentasi ini membantu peneliti lain memahami cara dataset dibentuk.',
    ],

    [
      '21. Lindungi informasi pribadi peserta',
      'Dataset penelitian kesehatan dapat mengandung informasi sensitif seperti nama, alamat, tanggal lahir, nomor telepon, dan riwayat kesehatan. Gunakan hanya informasi yang diperlukan untuk tujuan penelitian.',

      'Gunakan ID penelitian pada dataset analitik jika memungkinkan. Simpan daftar penghubung antara ID dan identitas asli secara terpisah dengan akses terbatas. Penggunaan ID saja belum menjamin anonimitas karena kombinasi beberapa karakteristik masih dapat mengungkap identitas seseorang.',
    ],

    [
      '22. Lakukan pemeriksaan akhir dataset',
      'Sebelum analisis dimulai, periksa kembali jumlah peserta, jumlah variabel, tipe data, distribusi, rentang nilai, jumlah missing, dan hasil perhitungan variabel turunan.',

      'Pilih beberapa peserta sebagai contoh dan hitung ulang variabel mereka secara manual. Jika care_min bernilai 120, care_hour harus bernilai 2. Pemeriksaan sederhana seperti ini dapat menemukan kesalahan rumus yang tidak selalu menghasilkan pesan ERROR di SAS.',
    ],

    [
      '23. Dokumentasikan seluruh proses',
      'Setiap perubahan dataset perlu memiliki jejak yang dapat ditelusuri. Simpan kode pengolahan, versi data, tanggal ekstraksi, aturan transformasi, alasan eksklusi, dan hasil pemeriksaan kualitas data.',

      'Bayangkan pembimbing meminta analisis diulang enam bulan kemudian. Dengan dokumentasi yang baik, kamu cukup menjalankan kembali program menggunakan sumber data yang sesuai. Proses ini membantu menjaga reproducibility dan mengurangi kesalahan pengolahan manual.',
    ],
  ],

  example:
    `Contoh persiapan dataset penelitian
    (data simulasi)

    DATASET A — PARTICIPANTS

    Jumlah peserta = 5

    ID 101
    Usia 65 tahun, caregiving 60 menit

    ID 102
    Usia 68 tahun, caregiving 120 menit

    ID 103
    Usia 70 tahun, caregiving 240 menit

    ID 104
    Usia 72 tahun, caregiving 180 menit

    ID 105
    Usia 66 tahun, caregiving 30 menit


    DATASET B — DIET

    ID 101 = 300 gram
    ID 102 = 250 gram
    ID 103 = 150 gram
    ID 104 = Missing
    ID 106 = 200 gram


    HASIL PENGGABUNGAN

    ID ditemukan pada kedua dataset = 4
    ID hanya pada participants = 1
    ID hanya pada diet = 1
    Total ID unik = 6


    DATASET ANALITIK

    Setelah menggunakan daftar peserta sebagai
    dasar populasi penelitian:

    Jumlah peserta = 5
    Data konsumsi sayur tersedia = 3
    Data konsumsi sayur hilang = 2

    ID 104 memiliki catatan makanan,
    tetapi nilai konsumsi sayurnya kosong.

    ID 105 tidak memiliki catatan makanan
    pada dataset diet.

    ID 106 disimpan dalam hasil pemeriksaan
    untuk ditelusuri karena tidak ditemukan
    dalam daftar peserta penelitian.


    VALIDASI VARIABEL TURUNAN

    ID 101 = 60 ÷ 60 = 1 jam
    ID 102 = 120 ÷ 60 = 2 jam
    ID 103 = 240 ÷ 60 = 4 jam
    ID 104 = 180 ÷ 60 = 3 jam
    ID 105 = 30 ÷ 60 = 0,5 jam


    RATA-RATA KONSUMSI SAYUR

    (300 + 250 + 150) ÷ 3
    = 233,33 gram per hari

    Rata-rata tersebut hanya menggambarkan
    tiga peserta yang memiliki informasi
    konsumsi sayur.

    Peneliti masih perlu mempertimbangkan
    penyebab dan dampak data yang hilang
    sebelum membuat kesimpulan penelitian.`,

  quiz: {
    question:
      'Seorang peneliti memiliki 100 peserta. Setiap peserta memiliki satu baris data karakteristik dan tiga baris catatan konsumsi makanan dari hari yang berbeda. Setelah kedua dataset digabungkan, terdapat 300 baris. Apa tindakan yang paling tepat?',

    options: [
      'Menganggap penelitian memiliki 300 peserta.',
      'Menghapus seluruh ID yang muncul lebih dari satu kali.',
      'Memeriksa unit pengamatan dan menentukan apakah data perlu diringkas menjadi satu baris per peserta sesuai tujuan analisis.',
      'Menganggap 200 baris tambahan sebagai kesalahan SAS.',
    ],

    answer:
      'Memeriksa unit pengamatan dan menentukan apakah data perlu diringkas menjadi satu baris per peserta sesuai tujuan analisis.',

    explanation:
      'Setiap peserta memiliki tiga hari pengukuran sehingga 300 baris dapat menjadi hasil penggabungan yang benar. Jumlah peserta tetap 100 orang. Peneliti dapat merangkum data per peserta atau menggunakan metode analisis pengukuran berulang sesuai tujuan penelitian.',
  },

  glossary: [
    [
      'Dataset Preparation',
      'Proses mempersiapkan data agar sesuai dengan kebutuhan analisis penelitian.',
    ],
    [
      'Raw Dataset',
      'Dataset asli sebelum proses pengolahan.',
    ],
    [
      'Clean Dataset',
      'Dataset yang telah melalui pemeriksaan dan penanganan masalah kualitas data.',
    ],
    [
      'Analytical Dataset',
      'Dataset yang disiapkan untuk menjawab pertanyaan penelitian tertentu.',
    ],
    [
      'Observation',
      'Satu baris data yang mewakili unit pengamatan.',
    ],
    [
      'Variable',
      'Kolom yang menyimpan informasi atau karakteristik tertentu.',
    ],
    [
      'Unit of Observation',
      'Objek yang diwakili oleh satu baris data, seperti peserta, kunjungan, atau hari pengukuran.',
    ],
    [
      'Unique ID',
      'Kode yang membedakan satu entitas dari entitas lainnya.',
    ],
    [
      'Duplicate Data',
      'Catatan yang berulang dan perlu diperiksa berdasarkan struktur dataset.',
    ],
    [
      'Missing Data',
      'Informasi yang tidak tersedia atau tidak diketahui.',
    ],
    [
      'Outlier',
      'Nilai yang terlihat sangat berbeda dari sebagian besar data lainnya.',
    ],
    [
      'Range Checking',
      'Pemeriksaan apakah nilai berada dalam rentang yang sesuai.',
    ],
    [
      'Data Merging',
      'Proses menghubungkan informasi dari beberapa dataset menggunakan kunci yang sama.',
    ],
    [
      'One-to-One',
      'Hubungan ketika satu kunci mempunyai satu baris pada masing-masing dataset.',
    ],
    [
      'One-to-Many',
      'Hubungan ketika satu kunci pada dataset pertama memiliki beberapa baris pada dataset kedua.',
    ],
    [
      'Many-to-Many',
      'Hubungan ketika kunci yang sama memiliki beberapa baris pada kedua dataset.',
    ],
    [
      'Derived Variable',
      'Variabel baru yang dihasilkan dari perhitungan atau transformasi variabel sebelumnya.',
    ],
    [
      'Data Dictionary',
      'Dokumen yang menjelaskan definisi dan aturan penggunaan setiap variabel.',
    ],
    [
      'Data Validation',
      'Proses memeriksa kesesuaian, kelengkapan, dan konsistensi data.',
    ],
    [
      'Data Minimization',
      'Prinsip penggunaan informasi sebatas yang diperlukan untuk tujuan penelitian.',
    ],
    [
      'Reproducibility',
      'Kemampuan membangun kembali dataset dan hasil analisis menggunakan data serta kode yang terdokumentasi.',
    ],
  ],

  takeaways: [
    'Simpan data mentah secara terpisah dari hasil pengolahan.',
    'Pahami apa yang diwakili setiap baris dan kolom.',
    'Jumlah baris belum tentu sama dengan jumlah peserta.',
    'ID yang berulang belum tentu merupakan kesalahan.',
    'Bedakan nilai nol, missing, dan nilai ekstrem.',
    'Periksa kecocokan ID sebelum dan sesudah menggabungkan dataset.',
    'Pastikan satuan dan rumus variabel turunan sudah benar.',
    'Dokumentasikan setiap perubahan dan alasan eksklusi.',
    'Lindungi informasi pribadi peserta sepanjang proses penelitian.',
    'Dataset yang baik dapat diperiksa dan dibangun ulang dari sumber aslinya.',
    "Data analitik dibuat sesuai estimand, unit dan kunci; simpan raw, audit perubahan, indikator missing serta denominator tiap model.",
  ],
})