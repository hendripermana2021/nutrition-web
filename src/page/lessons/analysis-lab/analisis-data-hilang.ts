import { createStudyLesson } from '../createStudyLesson'

export default createStudyLesson({
  topic: 'Analisis Data Hilang',
  englishTitle: 'Missing Data Analysis',

  introduction:
    'Missing data atau data hilang adalah kondisi ketika informasi yang seharusnya tersedia dalam penelitian tidak tercatat atau tidak berhasil dikumpulkan. Misalnya, seorang peserta tidak menjawab pertanyaan tentang kebiasaan makan, lupa mencatat makanan yang dikonsumsi, atau tidak mengikuti pemeriksaan kesehatan. Data hilang merupakan masalah yang sering terjadi dalam penelitian. Jika tidak ditangani dengan tepat, data hilang dapat mengurangi jumlah sampel, menurunkan ketepatan hasil, dan menyebabkan kesimpulan yang keliru. Oleh karena itu, peneliti perlu mengetahui berapa banyak data yang hilang, mengapa data tersebut hilang, dan bagaimana cara menanganinya.',

  objectives: [
    'Memahami pengertian missing data dan penyebabnya.',
    'Membedakan data hilang dengan nilai nol.',
    'Menghitung jumlah dan persentase data hilang.',
    'Mengidentifikasi pola kehilangan data.',
    'Memahami mekanisme MCAR, MAR, dan MNAR.',
    'Memahami dampak missing data terhadap hasil penelitian.',
    'Mengenali berbagai metode penanganan missing data.',
    'Mengidentifikasi dan menganalisis missing data menggunakan SAS.',
    'Melaporkan penanganan missing data secara transparan.',
    "Membedakan denominator data valid untuk tiap variabel, complete-case per model, dan asumsi mekanisme missing.",
  ],

  analogy:
    "Bayangkan 19 formulir sekolah. Dua anak tidak menulis waktu belajar dan seorang tidak mengisi nilai ujian. Kotak kosong bukan angka nol. Untuk menghitung rata-rata nilai, gunakan yang terisi; untuk hubungan waktu belajar dan nilai, periksa kedua kolom sekaligus.",

  map: [
    'Identifikasi data yang hilang',
    'Hitung jumlah dan persentase missing',
    'Periksa pola kehilangan data',
    'Bandingkan peserta dengan dan tanpa missing',
    'Pertimbangkan mekanisme MCAR, MAR, atau MNAR',
    'Pilih metode penanganan',
    'Lakukan analisis sensitivitas',
    'Laporkan hasil dan keterbatasan',
  ],

  formula: `/* 1. Rumus persentase missing data */

/*
Missing (%) = (Jumlah data hilang / Total data) * 100

Contoh:
Total peserta = 100
Data hilang   = 15

Missing (%) = (15 / 100) * 100 = 15%
*/

/* 2. Menghitung missing pada variabel numerik */
proc means data=work.data n nmiss;
  var usia berat_badan caregiving_hours physical_activity;
run;

/* 3. Memeriksa variabel kategorik */
proc freq data=work.data;
  tables dietary_habit caregiving_group / missing;
run;

/* 4. Membersihkan kode missing khusus */
/* Asumsikan -99 adalah kode missing dalam codebook */
data work.cleaned;
  set work.data;

  if physical_activity = -99 then physical_activity = .;
run;

/* 5. Membuat indikator missing */
data work.checked;
  set work.cleaned;

  missing_activity = missing(physical_activity);
  missing_diet = missing(dietary_habit);

  total_missing = cmiss(
    usia,
    caregiving_hours,
    physical_activity,
    dietary_habit
  );
run;

/* 6. Menghitung jumlah dan persentase missing */
proc freq data=work.checked;
  tables missing_activity missing_diet;
run;

/* 7. Membandingkan missing antar kelompok */
proc freq data=work.checked;
  tables caregiving_group*missing_activity / chisq missing;
run;

/* 8. Membandingkan karakteristik peserta */
proc means data=work.checked n mean std median;
  class missing_activity;
  var usia caregiving_hours;
run;

/* 9. Memeriksa pola missing */
proc freq data=work.checked;
  tables missing_activity*missing_diet / missing;
run;

/* 10. Complete Case Analysis */
data work.complete;
  set work.checked;

  if cmiss(
    usia,
    caregiving_hours,
    physical_activity
  ) = 0;
run;

/* 11. Contoh Multiple Imputation */
/* Contoh sederhana untuk variabel numerik */

proc mi data=work.cleaned
  out=work.imputed
  nimpute=20
  seed=12345;

  fcs reg;
  var usia caregiving_hours physical_activity;
run;

/* 12. Analisis setiap dataset hasil imputasi */
proc reg data=work.imputed outest=work.estimates covout;
  by _Imputation_;
  model physical_activity = caregiving_hours usia;
run;
quit;

/* 13. Menggabungkan hasil Multiple Imputation */
proc mianalyze data=work.estimates;
  modeleffects Intercept caregiving_hours usia;
run;`,

  sections: [
    [
      "Jembatan ke tesis S2: mengapa jumlah peserta bisa berbeda",
      "Metode Studi 2 menyebut 1.168 peserta; total kategori caregiving orang tua pada Tabel 3 adalah 1.120 (700+232+115+73). Selisih 48 belum dijelaskan secara pasti oleh materi yang tersedia. Jangan menyimpulkan bahwa seluruh 48 peserta memiliki missing tanpa flow diagram, definisi denominator dan kode asli.",
      "Pada FFQ, jawaban frekuensi tidak diketahui berbeda dari tidak pernah mengonsumsi. FAO Dietary Assessment §3.6–3.9: error pengukuran, validitas, dan prosedur penjaminan kualitas penting. Bedakan non-response item dari kesalahan nilai.",
      "MCAR: missing tidak bergantung pada data teramati maupun tak teramati; MAR: setelah mempertimbangkan data teramati, tidak lagi bergantung pada nilai yang hilang; MNAR: masih terkait nilai tak teramati. Mekanisme tidak dapat disimpulkan hanya dari persentase. Bandingkan karakteristik, pelajari proses pengumpulan dan lakukan sensitivitas.",
      "Untuk studi S3, tetapkan populasi analitik per outcome, alasan pengecualian, model imputasi jika diperlukan, dan sensitivitas terhadap asumsi. Multiple imputation bukan otomatis cocok; tidak dipaksakan pada sampel simulasi kecil."
    ],
    [
      "Lab terpadu 3 — denominator yang berbeda",
      "Bagian 3 di analysis_lab_workflow.sas menggunakan PROC MEANS N NMISS serta flag kelengkapan. Pada care_clean N=19: usia lengkap 19, durasi valid 17 (2 missing), aktivitas valid 18 (1 missing), sarapan valid 18 (1 missing).",
      "Model caregiving–aktivitas dengan penyesuaian usia memiliki 16 complete cases; model caregiving–sarapan memiliki 16 kasus lengkap; semua variabel sekaligus hanya 15. Jangan menghapus peserta karena variabel yang tidak digunakan modelnya missing.",
      "Latihan: ID 19 memiliki kode sarapan invalid, tetapi durasi 0 dan aktivitas 37 valid. Ia boleh masuk analisis aktivitas jika kriteria lain terpenuhi. ID 18 kurang aktivitas, tetapi kategori caregiving dan sarapan valid.",
      "Hasil missing tersebut adalah simulasi, bukan tingkat missing tesis. Catat N awal, excluded per model dan N akhir; jangan mengklaim complete-case pasti tidak bias."
    ],
    [
      '1. Apa itu Missing Data?',

      'Missing data adalah informasi yang seharusnya tersedia, tetapi tidak tercatat dalam dataset. Data tersebut dapat berupa angka, kategori, jawaban kuesioner, atau hasil pemeriksaan.',

      'Contohnya, penelitian melibatkan 100 peserta. Semua peserta diminta mengisi kuesioner konsumsi makanan, tetapi 15 peserta tidak menjawab pertanyaan tentang konsumsi sayuran. Artinya, variabel konsumsi sayuran memiliki 15 data hilang.',

      'Missing data dapat terjadi pada satu variabel, beberapa variabel, atau seluruh informasi dari seorang peserta.',

      'Tujuan analisis missing data bukan sekadar mengisi bagian yang kosong, tetapi memahami bagaimana kehilangan informasi dapat memengaruhi hasil penelitian.',
    ],

    [
      '2. Penyebab Terjadinya Missing Data',

      'Participant Non-response: peserta tidak menjawab pertanyaan tertentu karena lupa, tidak mengetahui jawabannya, merasa tidak nyaman, atau tidak ingin memberikan informasi.',

      'Loss to Follow-up: peserta tidak mengikuti pemeriksaan atau pengumpulan data berikutnya. Hal ini sering terjadi dalam penelitian kohort dan longitudinal.',

      'Measurement Error: alat pengukuran mengalami kerusakan atau gagal mencatat hasil pemeriksaan.',

      'Data Entry Error: petugas lupa memasukkan data atau informasi hilang selama proses pemindahan data.',

      'Incomplete Questionnaire: peserta tidak menyelesaikan seluruh bagian kuesioner.',

      'Dalam penelitian gizi, peserta juga dapat lupa mencatat makanan, tidak mengetahui ukuran porsi, atau tidak menyelesaikan food diary karena terlalu sibuk.',
    ],

    [
      '3. Missing Data Berbeda dengan Nilai Nol',

      'Nilai nol merupakan informasi yang diketahui, sedangkan missing merupakan informasi yang tidak diketahui.',

      'Contoh pertama: peserta melaporkan tidak melakukan olahraga sama sekali. Aktivitas fisiknya adalah 0 menit. Ini merupakan data yang valid.',

      'Contoh kedua: peserta tidak menjawab pertanyaan tentang olahraga. Aktivitas fisiknya tidak diketahui. Ini merupakan missing data.',

      'Mengganti data yang tidak diketahui dengan nol dapat menghasilkan rata-rata yang lebih rendah dan menyebabkan kesimpulan yang salah.',

      'Dalam SAS, missing pada variabel numerik biasanya ditampilkan sebagai tanda titik (.), sedangkan missing pada variabel karakter biasanya berupa nilai kosong.',

      'Beberapa dataset menggunakan kode khusus seperti -99, 999, atau NA. Kode tersebut harus diperiksa melalui codebook sebelum diubah menjadi missing. Jangan mengubah suatu angka menjadi missing hanya berdasarkan dugaan.',
    ],

    [
      '4. Menghitung Jumlah dan Persentase Missing',

      'Langkah pertama adalah mengetahui berapa banyak informasi yang tidak tersedia pada setiap variabel.',

      'Rumus persentase missing adalah jumlah data hilang dibagi jumlah data yang seharusnya tersedia, kemudian dikalikan 100%.',

      'Misalnya, dari 200 peserta, terdapat 30 peserta yang tidak memberikan informasi berat badan.',

      'Persentase missing = (30 / 200) × 100% = 15%. Artinya, informasi berat badan tidak tersedia pada 15% peserta.',

      'Peneliti perlu menghitung missing untuk setiap variabel karena jumlah data hilang dapat berbeda-beda.',

      'Tidak ada batas persentase missing yang secara otomatis menentukan apakah data aman digunakan atau harus dihapus. Bahkan missing dalam jumlah kecil dapat menyebabkan bias jika mekanisme kehilangannya bermasalah.',
    ],

    [
      '5. Mengenali Pola Missing Data',

      'Missing data dapat muncul dengan berbagai pola. Memahami pola tersebut membantu peneliti mengetahui bagian penelitian yang mengalami masalah.',

      'Item Non-response terjadi ketika peserta tidak menjawab satu atau beberapa pertanyaan, tetapi masih memberikan informasi lainnya.',

      'Unit Non-response terjadi ketika seluruh informasi dari unit atau peserta yang seharusnya diteliti tidak tersedia.',

      'Monotone Missing Pattern terjadi ketika peserta berhenti memberikan data dan seluruh pengukuran berikutnya juga tidak tersedia. Contohnya peserta mengikuti pemeriksaan pertama dan kedua, tetapi tidak pernah mengikuti pemeriksaan ketiga dan keempat.',

      'Intermittent Missing Pattern terjadi ketika data hilang pada beberapa waktu pengukuran, tetapi tersedia kembali pada waktu berikutnya.',

      'Peneliti juga perlu membedakan data yang benar-benar hilang dengan Structural Missing, yaitu informasi yang memang tidak berlaku bagi peserta tertentu. Contohnya pertanyaan durasi caregiving lanjutan yang hanya ditujukan kepada caregiver.',

      'Pola missing menjelaskan bagian mana yang hilang, sedangkan mekanisme missing menjelaskan hubungan antara kehilangan data dan informasi yang tersedia maupun tidak tersedia.',
    ],

    [
      '6. MCAR (Missing Completely at Random)',

      'MCAR adalah kondisi ketika kemungkinan suatu data hilang tidak berkaitan dengan nilai yang hilang maupun informasi lain dalam penelitian.',

      'Analogi: seorang guru secara tidak sengaja menjatuhkan beberapa lembar ujian ke dalam air. Lembar yang rusak tidak dipilih berdasarkan nilai, usia, atau kemampuan siswa.',

      'Contoh penelitian: beberapa hasil pemeriksaan hilang karena kerusakan perangkat yang terjadi secara acak dan tidak berkaitan dengan karakteristik peserta.',

      'Jika kondisi MCAR benar-benar terpenuhi, peserta dengan data lengkap pada dasarnya masih merupakan bagian acak dari sampel awal.',

      'Menghapus peserta dengan data hilang dalam kondisi ini umumnya tidak menimbulkan bias akibat mekanisme kehilangan tersebut, tetapi dapat mengurangi ukuran sampel dan presisi hasil.',

      'MCAR merupakan asumsi yang cukup kuat dan tidak boleh langsung dianggap benar hanya karena jumlah missing sedikit.',
    ],

    [
      '7. MAR (Missing at Random)',

      'MAR adalah kondisi ketika kemungkinan data hilang dapat bergantung pada informasi lain yang sudah tersedia, tetapi tidak lagi bergantung pada nilai yang hilang setelah informasi tersebut diperhitungkan.',

      'Meskipun disebut Missing at Random, kehilangan data tidak harus terjadi secara acak sepenuhnya.',

      'Analogi: siswa kelas 9 lebih sering tidak mengikuti survei dibandingkan siswa kelas 7 karena memiliki jadwal ujian yang lebih padat. Tingkat kelas diketahui oleh peneliti dan dapat membantu menjelaskan kehilangan data.',

      'Contoh penelitian: wanita lanjut usia lebih sering tidak mengisi kuesioner aktivitas fisik dibandingkan peserta yang lebih muda.',

      'Jika setelah memperhitungkan usia dan informasi lain yang relevan, kemungkinan tidak menjawab tidak lagi bergantung pada aktivitas fisik yang sebenarnya, kondisi tersebut sesuai dengan asumsi MAR.',

      'Metode seperti Multiple Imputation dan Maximum Likelihood dapat digunakan dalam kondisi tertentu dengan asumsi MAR dan model yang sesuai.',
    ],

    [
      '8. MNAR (Missing Not at Random)',

      'MNAR adalah kondisi ketika kemungkinan data hilang masih berkaitan dengan nilai yang tidak tersedia, bahkan setelah informasi yang teramati diperhitungkan.',

      'Analogi: siswa yang mendapatkan nilai rendah sengaja menyembunyikan hasil ujiannya karena merasa malu.',

      'Contoh penelitian gizi: peserta dengan konsumsi makanan manis yang sangat tinggi cenderung tidak menjawab pertanyaan tentang konsumsi gula karena merasa malu.',

      'Dalam contoh tersebut, kemungkinan data hilang berkaitan dengan jumlah konsumsi gula yang sebenarnya, yaitu informasi yang justru tidak tersedia.',

      'MNAR lebih sulit ditangani karena informasi yang dibutuhkan untuk menjelaskan kehilangan data tidak sepenuhnya tersedia.',

      'Multiple Imputation standar dengan asumsi MAR tidak otomatis menyelesaikan masalah MNAR. Peneliti perlu mempertimbangkan model khusus, asumsi tambahan, dan analisis sensitivitas.',
    ],

    [
      '9. Cara Membedakan MCAR, MAR, dan MNAR',

      'MCAR: kehilangan data tidak berkaitan dengan informasi yang tersedia maupun informasi yang hilang.',

      'MAR: kehilangan data dapat berkaitan dengan informasi yang tersedia, tetapi setelah informasi tersebut diperhitungkan, tidak lagi bergantung pada nilai yang hilang.',

      'MNAR: kehilangan data masih berkaitan dengan nilai yang tidak tersedia setelah memperhitungkan informasi yang diketahui.',

      'Misalnya, peneliti sedang mengumpulkan informasi berat badan. Jika hasil hilang akibat kerusakan alat secara acak, kondisi tersebut mungkin MCAR.',

      'Jika peserta yang lebih tua lebih sering tidak ditimbang dan usia sepenuhnya menjelaskan pola kehilangan yang relevan, kondisi tersebut mungkin MAR.',

      'Jika peserta dengan berat badan tinggi cenderung menolak ditimbang karena malu, bahkan setelah usia dan faktor lain diperhitungkan, kondisi tersebut mungkin MNAR.',

      'Mekanisme missing tidak dapat dipastikan hanya dengan melihat dataset. Peneliti membutuhkan informasi mengenai proses pengumpulan data, alasan peserta tidak menjawab, dan pengetahuan tentang populasi penelitian.',
    ],

    [
      '10. Dampak Missing Data terhadap Penelitian',

      'Reduced Sample Size: jumlah peserta yang dapat digunakan dalam analisis menjadi lebih sedikit.',

      'Reduced Statistical Power: berkurangnya informasi dapat membuat penelitian lebih sulit mendeteksi hubungan yang benar-benar ada.',

      'Reduced Precision: estimasi menjadi kurang tepat dan confidence interval dapat menjadi lebih lebar.',

      'Selection Bias: peserta dengan data lengkap mungkin memiliki karakteristik yang berbeda dari populasi awal.',

      'Biased Estimation: rata-rata, prevalensi, korelasi, atau ukuran hubungan dapat menjadi terlalu tinggi atau terlalu rendah.',

      'Reduced Generalizability: hasil penelitian mungkin tidak lagi mewakili populasi sasaran dengan baik.',

      'Besarnya dampak tidak hanya ditentukan oleh jumlah data yang hilang, tetapi juga oleh mekanisme kehilangan, variabel yang hilang, dan metode analisis yang digunakan.',
    ],

    [
      '11. Complete Case Analysis (Listwise Deletion)',

      'Complete Case Analysis adalah metode yang hanya menggunakan peserta dengan data lengkap pada seluruh variabel yang diperlukan dalam suatu analisis.',

      'Misalnya, penelitian memiliki 100 peserta. Sebanyak 20 peserta memiliki setidaknya satu data yang hilang pada variabel yang diperlukan. Analisis kemudian menggunakan 80 peserta dengan data lengkap.',

      'Kelebihannya adalah sederhana, mudah diterapkan, dan tidak memerlukan pengisian nilai yang hilang.',

      'Kekurangannya adalah jumlah sampel dapat berkurang secara signifikan, presisi menurun, dan hasil dapat mengalami bias jika peserta yang dikeluarkan berbeda secara sistematis.',

      'Complete Case Analysis dapat memberikan estimasi yang tidak bias dalam kondisi tertentu, termasuk banyak situasi MCAR. Pada beberapa model, kondisi yang lebih longgar juga dapat mencukupi.',

      'Peserta tidak perlu dikeluarkan hanya karena memiliki missing pada variabel yang tidak digunakan dalam analisis tersebut.',
    ],

    [
      '12. Available Case Analysis (Pairwise Deletion)',

      'Available Case Analysis menggunakan seluruh data yang tersedia untuk setiap perhitungan atau pasangan variabel.',

      'Misalnya, terdapat 100 peserta. Sebanyak 95 peserta memiliki data usia dan berat badan yang lengkap, sedangkan 80 peserta memiliki data usia dan aktivitas fisik yang lengkap.',

      'Korelasi usia dengan berat badan dapat menggunakan 95 peserta, sementara korelasi usia dengan aktivitas fisik menggunakan 80 peserta.',

      'Kelebihannya adalah lebih banyak informasi dapat digunakan dibandingkan dengan menghapus semua peserta yang memiliki satu data hilang.',

      'Kekurangannya adalah setiap hasil dapat berasal dari kelompok peserta yang berbeda. Hal ini dapat menyulitkan perbandingan dan menghasilkan matriks korelasi yang tidak konsisten.',

      'Metode ini tidak otomatis menghilangkan bias akibat missing data. Jumlah peserta yang digunakan dalam setiap analisis harus dilaporkan.',
    ],

    [
      '13. Single Imputation',

      'Imputation atau imputasi adalah proses memperkirakan nilai yang hilang berdasarkan informasi yang tersedia.',

      'Single Imputation menghasilkan satu nilai pengganti untuk setiap data yang hilang.',

      'Mean Imputation mengganti nilai yang hilang dengan rata-rata dari data yang tersedia.',

      'Median Imputation mengganti nilai yang hilang dengan median dari data yang tersedia.',

      'Mode Imputation mengganti nilai yang hilang dengan kategori yang paling sering muncul.',

      'Regression Imputation memperkirakan nilai yang hilang menggunakan hubungan dengan variabel lain melalui model regresi.',

      'Meskipun sederhana, metode imputasi tunggal dapat mengurangi variasi data, mengubah hubungan antarvariabel, dan mengabaikan ketidakpastian nilai yang diperkirakan.',

      'Oleh karena itu, mengganti missing dengan mean, median, atau modus secara langsung umumnya tidak dianjurkan sebagai metode utama untuk analisis inferensial tanpa alasan metodologis yang kuat.',
    ],

    [
      '14. Multiple Imputation',

      'Multiple Imputation adalah metode yang membuat beberapa versi dataset dengan nilai perkiraan yang berbeda untuk setiap data yang hilang.',

      'Bayangkan seorang peserta tidak melaporkan aktivitas fisiknya. Berdasarkan usia, kondisi kesehatan, dan durasi caregiving, beberapa nilai yang masuk akal mungkin adalah 100, 120, 140, atau 160 menit per minggu.',

      'Daripada memilih satu nilai dan menganggapnya benar, Multiple Imputation menghasilkan beberapa nilai yang masuk akal dengan mempertimbangkan model dan ketidakpastian.',

      'Tahap pertama adalah Imputation: membuat beberapa dataset lengkap menggunakan model imputasi.',

      'Tahap kedua adalah Analysis: menjalankan analisis statistik yang sama pada setiap dataset hasil imputasi.',

      'Tahap ketiga adalah Pooling: menggabungkan estimasi dan ketidakpastian dari seluruh hasil analisis, biasanya menggunakan Rubin’s Rules.',

      'Kelebihan Multiple Imputation adalah dapat mempertahankan lebih banyak informasi dan memperhitungkan ketidakpastian akibat data yang hilang.',

      'Namun, hasilnya tetap bergantung pada asumsi mekanisme missing, pemilihan variabel, dan kesesuaian model imputasi.',

      'Dalam SAS, PROC MI digunakan untuk membuat imputasi, sedangkan PROC MIANALYZE digunakan untuk menggabungkan hasil analisis.',
    ],

    [
      '15. Metode Penanganan Lainnya',

      'Maximum Likelihood menggunakan informasi yang tersedia untuk memperkirakan parameter melalui model statistik, tanpa harus mengisi setiap nilai yang hilang secara langsung.',

      'Metode ini sering digunakan dalam model longitudinal, misalnya mixed-effects models, dengan asumsi yang sesuai mengenai missing data.',

      'Inverse Probability Weighting atau IPW memberikan bobot lebih besar kepada peserta yang memiliki karakteristik serupa dengan peserta yang kemungkinan datanya hilang.',

      'Tujuannya adalah membantu mengurangi distorsi akibat perbedaan kemungkinan data tersedia.',

      'Setiap metode memiliki asumsi dan keterbatasan. Tidak ada satu metode yang selalu paling baik untuk semua penelitian.',
    ],

    [
      '16. Memilih Metode Penanganan Missing Data',

      'Pertama, tentukan variabel yang memiliki data hilang dan perannya dalam penelitian, apakah sebagai exposure, outcome, atau kovariat.',

      'Kedua, hitung jumlah dan persentase missing pada setiap variabel.',

      'Ketiga, bandingkan karakteristik peserta dengan data lengkap dan peserta dengan data hilang.',

      'Keempat, pertimbangkan alasan kehilangan data dan mekanisme MCAR, MAR, atau MNAR yang mungkin terjadi.',

      'Kelima, pilih metode yang sesuai dengan tujuan penelitian, desain, jenis data, dan asumsi yang dapat dipertanggungjawabkan.',

      'Complete Case Analysis dapat dipertimbangkan jika asumsi yang diperlukan masuk akal dan informasi yang tersisa memadai.',

      'Multiple Imputation dapat dipertimbangkan jika asumsi MAR masuk akal dan tersedia informasi yang cukup untuk membangun model imputasi.',

      'Jika MNAR dicurigai, pertimbangkan analisis sensitivitas berdasarkan beberapa asumsi yang masuk akal.',

      'Jangan memilih metode hanya karena metode tersebut menghasilkan p-value yang lebih kecil atau hasil yang lebih sesuai dengan harapan peneliti.',
    ],

    [
      '17. Sensitivity Analysis',

      'Sensitivity Analysis atau analisis sensitivitas digunakan untuk mengetahui apakah kesimpulan penelitian berubah ketika metode atau asumsi analisis diubah.',

      'Misalnya, peneliti menjalankan analisis hubungan caregiving dengan aktivitas fisik menggunakan Complete Case Analysis dan Multiple Imputation.',

      'Jika kedua metode menghasilkan arah dan besar hubungan yang relatif serupa, hasil penelitian mungkin lebih stabil terhadap perbedaan metode tersebut.',

      'Jika hasilnya sangat berbeda, peneliti perlu menyelidiki mengapa kesimpulan berubah dan melaporkan ketidakpastian tersebut.',

      'Peneliti juga dapat menguji skenario MNAR, misalnya dengan mengasumsikan bahwa peserta yang tidak melaporkan aktivitas fisik memiliki aktivitas lebih rendah daripada nilai yang diperkirakan berdasarkan MAR.',

      'Analisis sensitivitas tidak membuktikan bahwa suatu asumsi benar. Tujuannya adalah menunjukkan seberapa bergantung kesimpulan pada asumsi yang digunakan.',
    ],

    [
      '18. Missing Data dalam Penelitian Gizi',

      'Missing data sering terjadi dalam penelitian gizi karena sebagian besar informasi dikumpulkan melalui kuesioner, wawancara, catatan makanan, dan pemeriksaan kesehatan.',

      'Pada 24-hour Dietary Recall, peserta mungkin lupa menyebutkan makanan tertentu atau tidak dapat mengingat ukuran porsinya.',

      'Pada Food Frequency Questionnaire (FFQ), peserta mungkin melewatkan pertanyaan mengenai frekuensi konsumsi makanan tertentu.',

      'Pada Food Record, peserta mungkin tidak mencatat makanan selama beberapa hari karena sibuk.',

      'Pada penelitian caregiving, peserta dengan beban merawat anggota keluarga yang tinggi mungkin tidak memiliki cukup waktu untuk menyelesaikan seluruh kuesioner.',

      'Jika kehilangan data lebih sering terjadi pada kelompok dengan beban caregiving tinggi, menghapus seluruh peserta tersebut dapat mengubah komposisi sampel dan hubungan yang ditemukan.',

      'Perlu dibedakan antara missing data dan measurement error. Makanan yang tidak dicatat dapat menyebabkan informasi hilang, sedangkan ukuran porsi yang dilaporkan secara keliru merupakan kesalahan pengukuran.',
    ],

    [
      '19. Cara Melaporkan Missing Data',

      'Laporan penelitian harus menjelaskan jumlah peserta awal dan jumlah peserta yang digunakan dalam setiap analisis.',

      'Laporkan jumlah serta persentase missing untuk variabel utama, termasuk exposure, outcome, dan kovariat penting.',

      'Jelaskan alasan kehilangan data jika informasi tersebut tersedia.',

      'Jelaskan metode penanganan missing data dan alasan pemilihannya.',

      'Jika menggunakan Multiple Imputation, laporkan jumlah imputasi, metode imputasi, variabel yang dimasukkan dalam model, dan asumsi yang digunakan.',

      'Laporkan hasil analisis sensitivitas serta keterbatasan yang mungkin masih memengaruhi kesimpulan penelitian.',

      'Transparansi memungkinkan pembaca menilai apakah missing data dapat memengaruhi validitas hasil penelitian.',
    ],

    [
      '20. Mencegah Missing Data',

      'Pencegahan merupakan langkah yang lebih baik daripada mencoba memperkirakan informasi yang sudah hilang.',

      'Gunakan kuesioner dengan pertanyaan yang jelas, sederhana, dan tidak terlalu panjang.',

      'Lakukan pilot study untuk mengetahui pertanyaan yang sulit dipahami atau sering dilewatkan oleh peserta.',

      'Gunakan validasi pada formulir elektronik untuk mendeteksi jawaban yang belum diisi, tanpa memaksa peserta menjawab pertanyaan yang tidak ingin dijawab.',

      'Berikan pengingat kepada peserta yang belum menyelesaikan pengumpulan data atau pemeriksaan lanjutan.',

      'Latih petugas penelitian agar dapat mengumpulkan dan mencatat informasi secara konsisten.',

      'Catat alasan kehilangan data, karena informasi tersebut sangat membantu ketika menentukan metode penanganan missing data.',
    ],
  ],

  example: `
    Studi Kasus: Missing Data pada Penelitian Caregiving
    dan Aktivitas Fisik Wanita Lanjut Usia

    Seorang peneliti mengumpulkan data dari 200 wanita
    lanjut usia untuk mengetahui hubungan antara durasi
    caregiving dan aktivitas fisik.

    Variabel penelitian:

    - Usia
    - Durasi caregiving
    - Aktivitas fisik
    - Kebiasaan makan
    - Kondisi kesehatan

    HASIL PEMERIKSAAN MISSING DATA

    Usia:
    Tersedia = 200
    Missing  = 0
    Persentase missing = 0%

    Durasi caregiving:
    Tersedia = 190
    Missing  = 10
    Persentase missing = 5%

    Aktivitas fisik:
    Tersedia = 170
    Missing  = 30
    Persentase missing = 15%

    Kebiasaan makan:
    Tersedia = 180
    Missing  = 20
    Persentase missing = 10%

    Kondisi kesehatan:
    Tersedia = 195
    Missing  = 5
    Persentase missing = 2.5%


    LANGKAH 1: IDENTIFIKASI MASALAH

    Aktivitas fisik merupakan variabel dengan persentase
    missing tertinggi, yaitu 15%.


    LANGKAH 2: PERIKSA POLA KEHILANGAN

    Peneliti membandingkan missing aktivitas fisik
    berdasarkan kelompok caregiving.

    Caregiving tinggi:
    Total peserta = 100
    Missing       = 25
    Persentase    = 25%

    Caregiving rendah:
    Total peserta = 90
    Missing       = 4
    Persentase    = 4.44%

    Durasi caregiving tidak diketahui:
    Total peserta = 10
    Missing       = 1
    Persentase    = 10%

    Total missing aktivitas fisik = 30 peserta.

    Data menunjukkan bahwa peserta dengan caregiving
    tinggi lebih sering tidak melaporkan aktivitas fisik.


    LANGKAH 3: PERTIMBANGKAN MEKANISME

    Kemungkinan MCAR:
    Data hilang akibat kesalahan sistem yang terjadi
    secara acak.

    Kemungkinan MAR:
    Peserta dengan caregiving tinggi lebih sibuk,
    sehingga lebih sering tidak menyelesaikan kuesioner.
    Durasi caregiving dan informasi teramati lainnya
    dapat menjelaskan kehilangan tersebut.

    Kemungkinan MNAR:
    Peserta yang sebenarnya sangat jarang berolahraga
    lebih sering tidak menjawab pertanyaan aktivitas
    fisik, bahkan setelah faktor teramati diperhitungkan.

    Pola yang ditemukan memberikan alasan untuk
    meragukan MCAR, tetapi tidak membuktikan MAR
    atau MNAR secara otomatis.


    LANGKAH 4: PILIH METODE ANALISIS

    Peneliti mempertimbangkan Multiple Imputation
    dengan memasukkan variabel yang relevan, seperti:

    - Usia
    - Durasi caregiving
    - Aktivitas fisik
    - Kebiasaan makan
    - Kondisi kesehatan

    Model imputasi harus disesuaikan dengan jenis
    data masing-masing variabel.


    LANGKAH 5: ANALISIS SENSITIVITAS

    Misalkan hasil regresi linear menunjukkan:

    Complete Case Analysis:
    Beta = -18 menit/minggu per tambahan
    satu jam caregiving/hari.

    95% CI = -30 sampai -6.

    Multiple Imputation:
    Beta = -22 menit/minggu per tambahan
    satu jam caregiving/hari.

    95% CI = -34 sampai -10.


    INTERPRETASI

    Kedua metode menunjukkan arah hubungan negatif.

    Peserta dengan durasi caregiving lebih tinggi
    cenderung memiliki aktivitas fisik lebih rendah,
    setelah memperhitungkan kovariat dalam model.

    Hasil kedua metode relatif serupa, tetapi hal ini
    tidak membuktikan bahwa seluruh bias akibat
    missing data telah dihilangkan.


    KESIMPULAN

    Missing data harus diperiksa sebelum analisis utama.
    Menghapus seluruh peserta dengan data hilang tanpa
    mempertimbangkan penyebabnya dapat menghasilkan
    kesimpulan yang kurang tepat.

    Seluruh data dan hasil statistik dalam contoh ini
    merupakan simulasi untuk tujuan pembelajaran.
  `,

  quiz: {
    question:
      'Dalam penelitian konsumsi gula, peserta yang mengonsumsi gula dalam jumlah sangat tinggi lebih sering tidak menjawab pertanyaan karena merasa malu. Kemungkinan tidak menjawab masih berkaitan dengan konsumsi gula yang sebenarnya setelah faktor lain diperhitungkan. Mekanisme missing data apakah yang paling sesuai?',

    options: [
      'MCAR (Missing Completely at Random)',
      'MAR (Missing at Random)',
      'MNAR (Missing Not at Random)',
      'Complete Case Analysis',
    ],

    answer: 'MNAR (Missing Not at Random)',

    explanation:
      'MNAR terjadi ketika kemungkinan data hilang masih berkaitan dengan nilai yang tidak tersedia setelah informasi teramati diperhitungkan. Dalam contoh ini, peserta dengan konsumsi gula tinggi lebih sering tidak memberikan informasi mengenai konsumsi gulanya sendiri.',
  },

  glossary: [
    [
      'Missing Data',
      'Informasi yang seharusnya tersedia tetapi tidak berhasil dikumpulkan atau dicatat.',
    ],
    [
      'MCAR',
      'Mekanisme kehilangan data yang tidak berkaitan dengan informasi teramati maupun tidak teramati.',
    ],
    [
      'MAR',
      'Mekanisme kehilangan data yang tidak lagi bergantung pada nilai yang hilang setelah informasi teramati diperhitungkan.',
    ],
    [
      'MNAR',
      'Mekanisme kehilangan data yang masih bergantung pada nilai yang tidak tersedia setelah informasi teramati diperhitungkan.',
    ],
    [
      'Missing Pattern',
      'Pola yang menunjukkan bagian atau variabel mana saja yang memiliki data hilang.',
    ],
    [
      'Missing Mechanism',
      'Mekanisme yang menjelaskan hubungan antara kemungkinan kehilangan data dan informasi dalam penelitian.',
    ],
    [
      'Non-response',
      'Kondisi ketika peserta tidak memberikan jawaban atau informasi yang diminta.',
    ],
    [
      'Loss to Follow-up',
      'Kondisi ketika peserta tidak lagi mengikuti pengumpulan data lanjutan.',
    ],
    [
      'Structural Missing',
      'Informasi yang tidak tersedia karena pertanyaan atau pengukuran memang tidak berlaku bagi peserta.',
    ],
    [
      'Complete Case Analysis',
      'Analisis yang hanya menggunakan peserta dengan data lengkap pada variabel yang diperlukan.',
    ],
    [
      'Available Case Analysis',
      'Analisis yang menggunakan informasi yang tersedia untuk setiap perhitungan.',
    ],
    [
      'Imputation',
      'Proses memperkirakan nilai yang hilang menggunakan informasi yang tersedia.',
    ],
    [
      'Single Imputation',
      'Metode yang menghasilkan satu nilai pengganti untuk setiap data yang hilang.',
    ],
    [
      'Multiple Imputation',
      'Metode yang menghasilkan beberapa dataset dengan nilai imputasi berbeda untuk memperhitungkan ketidakpastian.',
    ],
    [
      'Maximum Likelihood',
      'Metode estimasi parameter berdasarkan kemungkinan memperoleh data yang diamati menurut suatu model.',
    ],
    [
      'Inverse Probability Weighting',
      'Metode pembobotan berdasarkan kebalikan probabilitas yang diperkirakan untuk membantu menangani proses seleksi atau kehilangan data.',
    ],
    [
      'Pooling',
      'Proses menggabungkan estimasi dan ketidakpastian dari beberapa hasil analisis.',
    ],
    [
      'Rubin’s Rules',
      'Aturan untuk menggabungkan estimasi dan varians dari beberapa dataset hasil Multiple Imputation.',
    ],
    [
      'Selection Bias',
      'Distorsi hasil penelitian akibat proses pemilihan atau kehilangan peserta.',
    ],
    [
      'Statistical Power',
      'Kemampuan suatu uji statistik untuk mendeteksi efek tertentu ketika efek tersebut benar-benar ada.',
    ],
    [
      'Sensitivity Analysis',
      'Analisis untuk mengetahui apakah kesimpulan berubah ketika asumsi atau metode analisis diubah.',
    ],
    [
      'Denominator',
      'Jumlah yang digunakan sebagai penyebut dalam suatu perhitungan.',
    ],
  ],

  takeaways: [
    'Missing data adalah informasi yang tidak tersedia, bukan nilai nol.',
    'Missing data dapat mengurangi ukuran sampel, presisi, dan validitas penelitian.',
    'Hitung jumlah dan persentase missing untuk setiap variabel.',
    'Periksa apakah kehilangan data terkonsentrasi pada kelompok tertentu.',
    'MCAR berarti kehilangan tidak berkaitan dengan informasi penelitian.',
    'MAR berarti kehilangan dapat bergantung pada informasi teramati.',
    'MNAR berarti kehilangan masih berkaitan dengan nilai yang tidak tersedia.',
    'Mekanisme missing tidak dapat dipastikan hanya dari dataset.',
    'Complete Case Analysis sederhana, tetapi dapat mengurangi sampel dan menimbulkan bias.',
    'Mean Imputation dapat mengubah variasi dan hubungan antarvariabel.',
    'Multiple Imputation memperhitungkan ketidakpastian nilai yang hilang.',
    'Tidak ada metode penanganan missing data yang selalu terbaik.',
    'Sensitivity Analysis membantu menilai kestabilan kesimpulan.',
    'Laporkan metode, asumsi, jumlah missing, dan keterbatasan secara transparan.',
    'Mencegah kehilangan data lebih baik daripada memperkirakan informasi yang sudah hilang.',
    "Analisis missing berawal dari alasan hilangnya data, bukan hanya jumlahnya; siapkan denominator per analisis dan evaluasi sensitivitas.",
  ],
})