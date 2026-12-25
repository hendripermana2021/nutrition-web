import { createStudyLesson } from '../createStudyLesson'

export default createStudyLesson({
  topic: 'Diagnostik Regresi',
  englishTitle: 'Regression Diagnostics',

  introduction:
    'Diagnostik regresi adalah serangkaian pemeriksaan yang dilakukan untuk mengetahui apakah model regresi cukup sesuai dengan data penelitian. Setelah membuat model regresi, peneliti tidak boleh langsung mempercayai koefisien, p-value, atau confidence interval yang dihasilkan. Peneliti perlu memeriksa apakah asumsi model cukup terpenuhi, apakah terdapat pola kesalahan prediksi, dan apakah beberapa pengamatan terlalu memengaruhi hasil. Diagnostik regresi membantu menemukan masalah tersebut sehingga hasil penelitian dapat diinterpretasikan secara lebih tepat dan bertanggung jawab.',

  objectives: [
    'Memahami pengertian dan tujuan diagnostik regresi.',
    'Memahami perbedaan nilai aktual, nilai prediksi, dan residual.',
    'Mengenali asumsi utama regresi linear.',
    'Membaca Residual Plot, Histogram, dan Q-Q Plot.',
    'Membedakan homoscedasticity dan heteroscedasticity.',
    'Memahami perbedaan outlier, leverage, dan influential observation.',
    'Menggunakan Cook’s Distance untuk memeriksa pengamatan berpengaruh.',
    'Mengidentifikasi multikolinearitas menggunakan VIF dan Tolerance.',
    'Memahami pemeriksaan diagnostik pada regresi logistik.',
    'Menentukan tindakan yang tepat ketika menemukan masalah pada model.',
    'Melakukan diagnostik regresi menggunakan SAS.',
    'Melakukan dan melaporkan analisis sensitivitas.',
    "Mendeteksi pola residual, leverage, Cook’s distance dan VIF serta melakukan sensitivitas tanpa menghapus otomatis.",
  ],

  analogy:
    "GPS memperkirakan perjalanan 20 menit, tetapi ternyata 30 menit. Kesalahan 10 menit adalah residual. Jika semua perjalanan jauh mempunyai kesalahan besar, atau satu perjalanan menentukan seluruh perkiraan, kita perlu memeriksa model sebelum percaya hasilnya.",

  map: [
    'Tentukan tujuan dan jenis model regresi',
    'Jalankan model regresi awal',
    'Hitung nilai prediksi dan residual',
    'Periksa linearitas hubungan',
    'Periksa kesamaan varians residual',
    'Periksa distribusi residual',
    'Periksa independensi pengamatan',
    'Periksa multikolinearitas',
    'Identifikasi outlier dan leverage',
    'Periksa influential observation',
    'Evaluasi dan perbaiki model bila diperlukan',
    'Lakukan analisis sensitivitas',
    'Laporkan hasil dan keterbatasan',
  ],

  formula: `/* =====================================
   1. RUMUS DASAR RESIDUAL
   ===================================== */

/*
Residual = Observed Value - Predicted Value

e = Y - Yhat

Contoh:

Observed Value  = 150 menit
Predicted Value = 120 menit

Residual = 150 - 120
Residual = 30 menit
*/


/* =====================================
   2. MODEL REGRESI AWAL
   ===================================== */

ods graphics on;

proc reg data=work.data;

  model physical_activity =
    caregiving_hours
    usia
    bmi
    / clb vif tol;

run;
quit;


/* =====================================
   3. MENYIMPAN HASIL DIAGNOSTIK
   ===================================== */

proc reg data=work.data;

  model physical_activity =
    caregiving_hours
    usia
    bmi;

  output out=work.diagnostics

    p=predicted
    r=residual
    student=student_residual
    rstudent=studentized_deleted
    cookd=cooks_distance
    h=leverage;

run;
quit;


/* =====================================
   4. MELIHAT DATA DIAGNOSTIK
   ===================================== */

proc print data=work.diagnostics(obs=20);

  var physical_activity
      predicted
      residual
      student_residual
      studentized_deleted
      cooks_distance
      leverage;

run;


/* =====================================
   5. RESIDUAL VS PREDICTED PLOT
   ===================================== */

proc sgplot data=work.diagnostics;

  scatter x=predicted y=residual;

  refline 0 / axis=y;

  xaxis label='Predicted Value';

  yaxis label='Residual';

run;


/* =====================================
   6. RESIDUAL VS PREDICTOR
   ===================================== */

proc sgplot data=work.diagnostics;

  scatter x=caregiving_hours y=residual;

  loess x=caregiving_hours y=residual;

  refline 0 / axis=y;

run;


/* =====================================
   7. HISTOGRAM DAN Q-Q PLOT
   ===================================== */

proc univariate data=work.diagnostics normal;

  var residual;

  histogram residual / normal;

  qqplot residual /
    normal(mu=est sigma=est);

run;


/* =====================================
   8. MULTIKOLINEARITAS
   ===================================== */

proc reg data=work.data;

  model physical_activity =
    caregiving_hours
    usia
    bmi
    / vif tol collin;

run;
quit;


/* =====================================
   9. UJI HETEROSCEDASTICITY
   ===================================== */

/* SPEC: White specification test */

proc reg data=work.data;

  model physical_activity =
    caregiving_hours
    usia
    bmi
    / spec;

run;
quit;


/* =====================================
   10. MENANDAI POTENSI OUTLIER
   ===================================== */

data work.flagged_outliers;

  set work.diagnostics;

  if not missing(studentized_deleted)
     and abs(studentized_deleted) > 3;

run;

proc print data=work.flagged_outliers;
run;


/* =====================================
   11. COOK'S DISTANCE
   ===================================== */

proc sort data=work.diagnostics
          out=work.influence_sorted;

  by descending cooks_distance;

run;

proc print data=work.influence_sorted(obs=10);

  var physical_activity
      caregiving_hours
      residual
      leverage
      cooks_distance;

run;


/* =====================================
   12. MEMERIKSA HUBUNGAN NONLINEAR
   ===================================== */

data work.nonlinear_data;

  set work.data;

  usia_squared = usia ** 2;

run;

proc reg data=work.nonlinear_data;

  model physical_activity =
    caregiving_hours
    usia
    usia_squared
    bmi / clb;

run;
quit;


/* =====================================
   13. ROBUST STANDARD ERROR
   ===================================== */

/* HC3 membantu menangani heteroscedasticity
   pada regresi linear dengan pengamatan
   yang independen. */

proc reg data=work.data;

  model physical_activity =
    caregiving_hours
    usia
    bmi
    / hcc hccmethod=3;

run;
quit;


/* =====================================
   14. SENSITIVITY ANALYSIS
   ===================================== */

/* Menghitung jumlah observasi
   yang digunakan dalam model */

proc sql noprint;

  select count(cooks_distance)
    into :n_used trimmed
  from work.diagnostics;

quit;


/* Membuat sampel sensitivitas.
   Batas 4/n hanya panduan pemeriksaan,
   bukan aturan penghapusan otomatis. */

data work.sensitivity_data;

  set work.diagnostics;

  if not missing(cooks_distance)
     and cooks_distance <= 4 / &n_used;

run;


/* Model utama */

proc reg data=work.data;

  model physical_activity =
    caregiving_hours
    usia
    bmi / clb;

run;
quit;


/* Model sensitivitas */

proc reg data=work.sensitivity_data;

  model physical_activity =
    caregiving_hours
    usia
    bmi / clb;

run;
quit;


/* =====================================
   15. DIAGNOSTIK REGRESI LOGISTIK
   ===================================== */

proc logistic data=work.data
              plots(only)=roc;

  model unhealthy_diet(event='1') =
    caregiving_hours
    usia
    bmi
    / lackfit influence;

  output out=work.logistic_diagnostics

    p=predicted_probability
    reschi=pearson_residual
    resdev=deviance_residual;

run;

ods graphics off;`,

  sections: [
    [
      "Jembatan ke tesis S2: model berhasil dijalankan belum tentu memadai",
      "Studi 1 menggunakan ANCOVA dan regresi untuk tren. Data individu, residual dan output diagnostik asli tidak tersedia; asumsi model tesis tidak dapat diperiksa ulang dari tabel agregat. Bagian ini adalah pengembangan keterampilan S3, bukan klaim ada masalah pada model tesis.",
      "Model linear memerlukan asumsi sesuai tujuan: bentuk hubungan yang masuk akal, independensi bersyarat/desain, varians residual untuk inferensi standar dan distribusi residual untuk inferensi sampel kecil. Lihat residual versus fitted, Q-Q plot, pengaruh observasi; jangan hanya uji normalitas variabel mentah.",
      "Leverage tinggi berarti prediktor jauh dari pusat gabungannya. Residual besar berarti outcome sulit diprediksi. Cook’s distance menggabungkan informasi pengaruh; nilai besar memberi tanda untuk audit, bukan perintah hapus. VIF menunjukkan penguatan varians karena kolinearitas prediktor, bukan bukti bias.",
      "WHO Basic Epidemiology bab 3–4: interpretasi berhubungan dengan desain serta ketidakpastian. Untuk regresi logistik, pertimbangkan kalibrasi, separasi dan linearitas logit prediktor kontinu; aturan residual linear tidak langsung berlaku."
    ],
    [
      "Lab terpadu 7 — periksa model kontinu",
      "Gunakan N=16 care_analytic dari bagian 7. PROC REG: aktivitas = durasi caregiving + usia; simpan predicted, residual, leverage, CookD. Buat residual-versus-fitted dan Q-Q plot. Nilai acuan VIF usia dan durasi masing-masing ≈1,219.",
      "ID 15 (28 jam/minggu): prediksi≈39,925, aktivitas teramati 39, residual≈−0,925; leverage≈0,531; CookD≈0,337 (terbesar pada data ini). Angka 4/N=0,25 hanya panduan investigasi; ID 15 tidak otomatis salah.",
      "Latihan sensitivitas: sementara bandingkan model lengkap beta caregiving≈0,1203 dengan model tanpa ID 15 beta≈0,1587. Catat perbedaan, pertahankan peserta pada analisis utama kecuali ada alasan substantif/aturan pra-analisis.",
      "N kecil membuat visual dan inferensi tidak stabil. Tidak ada klaim bahwa asumsi terpenuhi hanya dari VIF rendah. Untuk tesis S3, simpan diagnostik dan jelaskan pilihan model/SE yang sesuai."
    ],
    [
      '1. Apa itu Diagnostik Regresi?',

      'Diagnostik regresi adalah proses memeriksa kualitas, kecocokan, asumsi, dan kestabilan suatu model regresi.',

      'Model regresi dibuat untuk menggambarkan hubungan antara outcome dan satu atau beberapa prediktor.',

      'Namun, model yang berhasil dijalankan oleh software statistik belum tentu merupakan model yang sesuai dengan data.',

      'Model dapat menghasilkan koefisien dan p-value meskipun terdapat masalah seperti hubungan nonlinear, varians yang tidak konstan, atau pengamatan yang sangat berpengaruh.',

      'Diagnostik regresi membantu peneliti menemukan masalah tersebut sebelum menarik kesimpulan.',

      'Tujuannya bukan membuat model terlihat sempurna, melainkan memahami apakah hasil model cukup dapat dipercaya untuk tujuan penelitian.',
    ],

    [
      '2. Mengapa Diagnostik Regresi Penting?',

      'Bayangkan sebuah penelitian menemukan bahwa setiap tambahan satu jam caregiving berhubungan dengan penurunan aktivitas fisik sebesar 20 menit per minggu.',

      'Hasil tersebut memiliki p-value sebesar 0.001 sehingga terlihat meyakinkan.',

      'Namun, setelah diperiksa, ternyata beberapa peserta memiliki nilai aktivitas fisik yang sangat ekstrem dan sangat memengaruhi koefisien regresi.',

      'Selain itu, hubungan antara usia dan aktivitas fisik ternyata berbentuk kurva, bukan garis lurus.',

      'Kondisi tersebut dapat memengaruhi ketepatan estimasi dan kesimpulan penelitian.',

      'Oleh karena itu, p-value yang kecil tidak dapat menggantikan pemeriksaan kualitas model.',

      'Diagnostik membantu menilai apakah model sesuai dengan pola data dan apakah inferensi statistiknya dapat dipertanggungjawabkan.',
    ],

    [
      '3. Observed Value dan Predicted Value',

      'Observed Value adalah nilai aktual yang diperoleh dari pengukuran atau pengumpulan data penelitian.',

      'Predicted Value adalah nilai outcome yang diperkirakan oleh model regresi berdasarkan nilai prediktor.',

      'Misalnya, seorang peserta memiliki aktivitas fisik aktual sebesar 150 menit per minggu.',

      'Berdasarkan usia, BMI, dan durasi caregiving, model memperkirakan aktivitas fisiknya sebesar 120 menit per minggu.',

      'Observed Value = 150 menit.',

      'Predicted Value = 120 menit.',

      'Model regresi tidak harus menghasilkan prediksi yang sama persis dengan nilai aktual setiap peserta.',

      'Perbedaan antara nilai aktual dan prediksi memberikan informasi penting untuk mengevaluasi model.',
    ],

    [
      '4. Memahami Residual',

      'Residual adalah selisih antara nilai outcome aktual dan nilai yang diprediksi oleh model.',

      'Rumus residual adalah e = Y - Yhat.',

      'Y merupakan nilai aktual, sedangkan Yhat merupakan nilai prediksi.',

      'Contoh pertama: nilai aktual 150 dan prediksi 120 menghasilkan residual +30.',

      'Residual positif berarti model memprediksi nilai yang lebih rendah daripada nilai aktual.',

      'Contoh kedua: nilai aktual 100 dan prediksi 130 menghasilkan residual -30.',

      'Residual negatif berarti model memprediksi nilai yang lebih tinggi daripada nilai aktual.',

      'Residual nol berarti nilai aktual sama dengan nilai prediksi.',

      'Residual merupakan besaran yang dapat dihitung dari data, sedangkan error teoritis merupakan komponen yang tidak dapat diamati secara langsung.',

      'Peneliti tidak hanya memeriksa besar residual, tetapi juga pola residual secara keseluruhan.',
    ],

    [
      '5. Jenis-Jenis Residual',

      'Raw Residual adalah selisih langsung antara nilai aktual dan nilai prediksi.',

      'Raw residual memiliki satuan yang sama dengan outcome, misalnya menit, kilogram, atau mmHg.',

      'Standardized Residual adalah residual yang dinyatakan dalam skala standar berdasarkan ukuran variasi tertentu.',

      'Internally Studentized Residual memperhitungkan estimasi varians residual dan leverage suatu pengamatan.',

      'Externally Studentized Residual menggunakan estimasi varians error yang dihitung tanpa pengamatan yang sedang diperiksa.',

      'Externally Studentized Residual dapat membantu mengidentifikasi pengamatan yang memiliki residual tidak biasa.',

      'Nilai absolut studentized residual di atas 2 dapat menjadi tanda pemeriksaan awal, sedangkan nilai di atas 3 sering dianggap lebih ekstrem.',

      'Batas tersebut hanya panduan. Pengamatan tidak boleh langsung dihapus berdasarkan nilai residual saja.',
    ],

    [
      '6. Asumsi Utama Regresi Linear',

      'Regresi linear memiliki beberapa asumsi yang penting untuk menghasilkan estimasi dan inferensi statistik yang sesuai.',

      'Linearitas: bentuk hubungan rata-rata outcome dengan prediktor telah dimodelkan secara tepat.',

      'Independensi: ketergantungan antar pengamatan atau error harus diperhitungkan sesuai desain penelitian.',

      'Homoscedasticity: varians error relatif konstan pada berbagai nilai prediktor.',

      'Normalitas error: distribusi error mendekati normal untuk mendukung inferensi klasik tertentu, terutama pada sampel kecil.',

      'Tidak terdapat multikolinearitas sempurna: setiap koefisien dapat diestimasi secara terpisah.',

      'Conditional Mean Zero: rata-rata error bersyarat pada prediktor diasumsikan nol dalam model regresi klasik.',

      'Tidak semua asumsi dapat diperiksa secara langsung menggunakan grafik atau uji statistik.',

      'Diagnostik harus dikombinasikan dengan pengetahuan mengenai desain, proses pengumpulan data, dan tujuan penelitian.',
    ],

    [
      '7. Residual Plot',

      'Residual Plot adalah grafik yang digunakan untuk melihat pola residual model regresi.',

      'Pada Residual versus Predicted Plot, sumbu horizontal menunjukkan nilai prediksi dan sumbu vertikal menunjukkan residual.',

      'Garis horizontal pada residual nol digunakan sebagai titik acuan.',

      'Model yang cukup sesuai biasanya menghasilkan residual yang tersebar di sekitar garis nol tanpa pola sistematis yang jelas.',

      'Jika residual membentuk kurva, mungkin terdapat hubungan nonlinear yang belum dimodelkan.',

      'Jika residual membentuk pola corong, mungkin terdapat heteroscedasticity.',

      'Jika residual membentuk beberapa kelompok, mungkin terdapat struktur kelompok atau karakteristik penting yang belum diperhitungkan.',

      'Residual plot juga dapat membantu menemukan pengamatan dengan residual ekstrem.',

      'Tidak adanya pola yang terlihat bukan bukti bahwa seluruh asumsi model telah terpenuhi.',
    ],

    [
      '8. Linearity (Linearitas)',

      'Linearitas berarti bentuk hubungan antara prediktor dan rata-rata outcome telah ditentukan secara tepat dalam model.',

      'Contoh hubungan linear: setiap tambahan satu jam caregiving berhubungan dengan perubahan aktivitas fisik rata-rata sebesar 15 menit per minggu.',

      'Pada model linear sederhana tanpa interaksi atau fungsi nonlinear, perubahan tersebut diasumsikan sama pada seluruh rentang caregiving.',

      'Namun, hubungan dalam kehidupan nyata tidak selalu berbentuk garis lurus.',

      'Misalnya, caregiving antara nol sampai dua jam mungkin hanya memiliki hubungan kecil dengan aktivitas fisik, tetapi hubungan menjadi lebih kuat setelah lima jam.',

      'Jika model hanya menggunakan garis lurus, pola tersebut mungkin tidak dapat digambarkan dengan baik.',

      'Residual plot yang berbentuk U atau kurva dapat menjadi tanda bahwa bentuk hubungan belum sesuai.',

      'Peneliti dapat mempertimbangkan polynomial regression, spline, transformasi, atau bentuk model lain yang memiliki dasar ilmiah.',

      'Regresi linear tetap dapat memasukkan fungsi nonlinear dari prediktor selama model linear terhadap parameter yang diestimasi.',
    ],

    [
      '9. Homoscedasticity',

      'Homoscedasticity adalah kondisi ketika varians error relatif konstan pada berbagai nilai prediktor atau nilai prediksi.',

      'Bayangkan sebuah GPS yang memiliki kesalahan prediksi sekitar lima menit, baik untuk perjalanan pendek maupun perjalanan panjang.',

      'Walaupun waktu perjalanan berbeda, besar variasi kesalahan relatif sama.',

      'Dalam residual plot, homoscedasticity biasanya terlihat sebagai kumpulan titik yang memiliki lebar penyebaran relatif seragam di sekitar garis nol.',

      'Residual tidak harus memiliki nilai yang sama, tetapi tingkat penyebarannya diharapkan relatif konstan.',

      'Homoscedasticity merupakan asumsi yang mendukung perhitungan standard error klasik pada regresi linear.',
    ],

    [
      '10. Heteroscedasticity',

      'Heteroscedasticity terjadi ketika varians error berbeda pada berbagai nilai prediktor atau prediksi.',

      'Contohnya, model memiliki kesalahan prediksi aktivitas fisik yang kecil pada peserta dengan aktivitas rendah, tetapi kesalahan yang jauh lebih besar pada peserta dengan aktivitas tinggi.',

      'Pada residual plot, kondisi ini sering terlihat seperti corong atau kipas yang semakin melebar.',

      'Heteroscedasticity tidak otomatis menyebabkan koefisien regresi OLS menjadi bias apabila asumsi rata-rata error bersyarat nol terpenuhi.',

      'Namun, standard error klasik, confidence interval, dan p-value dapat menjadi tidak tepat.',

      'Akibatnya, peneliti dapat menarik kesimpulan statistik yang keliru.',

      'Heteroscedasticity dapat diperiksa menggunakan residual plot dan uji seperti Breusch-Pagan atau White.',

      'Penanganannya dapat berupa heteroscedasticity-robust standard error, transformasi yang beralasan, weighted least squares, atau model alternatif.',

      'Robust standard error memperbaiki estimasi ketidakpastian pada kondisi tertentu, tetapi tidak otomatis memperbaiki bentuk hubungan yang salah atau menghilangkan confounding.',
    ],

    [
      '11. Normalitas Residual',

      'Normalitas residual berkaitan dengan apakah distribusi residual cukup mendekati distribusi normal.',

      'Distribusi normal biasanya berbentuk seperti lonceng, dengan sebagian besar nilai berada di sekitar bagian tengah.',

      'Dalam regresi linear klasik, asumsi normalitas error terutama membantu inferensi statistik seperti uji-t dan confidence interval pada sampel kecil.',

      'Outcome dan seluruh prediktor tidak harus berdistribusi normal agar regresi linear dapat digunakan.',

      'Normalitas residual dapat diperiksa menggunakan histogram, Q-Q Plot, dan uji statistik seperti Shapiro-Wilk.',

      'Pada sampel besar, penyimpangan kecil dari normalitas dapat menghasilkan p-value yang signifikan pada uji normalitas.',

      'Sebaliknya, pada sampel kecil, uji normalitas mungkin tidak memiliki kemampuan yang cukup untuk mendeteksi penyimpangan.',

      'Karena itu, jangan menentukan kelayakan model hanya berdasarkan satu p-value dari uji normalitas.',

      'Pertimbangkan bentuk distribusi, ukuran sampel, pengamatan ekstrem, dan tujuan inferensi.',
    ],

    [
      '12. Histogram Residual',

      'Histogram adalah grafik yang menunjukkan distribusi residual berdasarkan kelompok nilai tertentu.',

      'Sumbu horizontal menunjukkan nilai residual, sedangkan sumbu vertikal menunjukkan frekuensi atau kepadatan.',

      'Histogram yang relatif simetris dan berbentuk lonceng dapat menunjukkan bahwa distribusi residual mendekati normal.',

      'Histogram yang sangat miring ke kanan atau kiri menunjukkan adanya ketidaksimetrisan distribusi.',

      'Ekor yang panjang dapat menunjukkan keberadaan residual ekstrem atau distribusi dengan ekor berat.',

      'Beberapa puncak dapat mengindikasikan adanya kelompok berbeda atau struktur data tertentu.',

      'Bentuk histogram dipengaruhi oleh jumlah data dan pemilihan lebar interval.',

      'Gunakan histogram bersama Q-Q Plot dan pemeriksaan lainnya.',
    ],

    [
      '13. Q-Q Plot (Quantile-Quantile Plot)',

      'Q-Q Plot adalah grafik yang membandingkan kuantil distribusi residual dengan kuantil distribusi teoretis, misalnya distribusi normal.',

      'Kuantil merupakan nilai yang menunjukkan posisi tertentu dalam distribusi data yang telah diurutkan.',

      'Jika titik-titik mengikuti garis diagonal secara cukup dekat, distribusi residual relatif sesuai dengan distribusi pembanding.',

      'Jika titik-titik menyimpang secara sistematis dari garis diagonal, mungkin terdapat penyimpangan distribusi.',

      'Penyimpangan pada bagian ujung grafik dapat menunjukkan ekor distribusi yang berbeda dari distribusi normal.',

      'Q-Q Plot sering membantu melihat penyimpangan yang sulit dikenali hanya melalui histogram.',

      'Tidak semua titik harus tepat berada pada garis diagonal.',

      'Peneliti perlu mempertimbangkan besar penyimpangan dan dampaknya terhadap analisis.',
    ],

    [
      '14. Independence of Observations',

      'Independensi berarti hubungan atau ketergantungan antar pengamatan harus diperhitungkan dengan benar dalam model.',

      'Misalnya, penelitian mengumpulkan data dari 200 wanita yang berbeda dan setiap wanita diukur satu kali.',

      'Jika peserta dipilih secara independen dan tidak memiliki struktur kelompok yang relevan, asumsi independensi mungkin masuk akal.',

      'Namun, jika seorang peserta diukur setiap bulan selama enam bulan, keenam pengamatan tersebut berasal dari orang yang sama.',

      'Pengamatan dari orang yang sama biasanya lebih mirip dibandingkan pengamatan dari orang yang berbeda.',

      'Ketergantungan juga dapat terjadi pada peserta yang berasal dari keluarga, rumah sakit, desa, atau kelompok yang sama.',

      'Mengabaikan ketergantungan dapat menghasilkan standard error dan confidence interval yang tidak tepat.',

      'Mixed-effects models, Generalized Estimating Equations, dan cluster-robust standard error dapat digunakan sesuai struktur data.',

      'Independensi terutama dinilai berdasarkan desain penelitian, bukan hanya distribusi residual.',
    ],

    [
      '15. Autocorrelation',

      'Autocorrelation adalah hubungan antara error atau residual dari pengamatan yang memiliki urutan tertentu, terutama berdasarkan waktu.',

      'Contohnya, residual aktivitas fisik seorang peserta pada hari ini mungkin berkaitan dengan residual pada hari sebelumnya.',

      'Positive autocorrelation terjadi ketika residual yang berdekatan cenderung memiliki arah yang sama.',

      'Negative autocorrelation terjadi ketika residual yang berdekatan cenderung memiliki arah yang berlawanan.',

      'Autocorrelation dapat diperiksa melalui residual berdasarkan urutan waktu dan metode seperti Durbin-Watson pada kondisi yang sesuai.',

      'Nilai Durbin-Watson mendekati 2 sering menunjukkan sedikit autocorrelation orde pertama.',

      'Namun, interpretasinya bergantung pada desain, urutan data, dan spesifikasi model.',

      'Durbin-Watson tidak boleh digunakan secara otomatis pada data potong lintang yang urutan barisnya tidak memiliki makna.',

      'Data longitudinal atau time series mungkin membutuhkan model yang secara khusus memperhitungkan korelasi antar waktu.',
    ],

    [
      '16. Outlier (Pencilan)',

      'Outlier adalah pengamatan yang terlihat tidak biasa dibandingkan pola data lainnya.',

      'Dalam diagnostik regresi, outlier sering merujuk pada pengamatan dengan residual yang besar.',

      'Misalnya, sebagian besar peserta memiliki aktivitas fisik antara 30 sampai 300 menit per minggu, tetapi seorang peserta tercatat memiliki aktivitas fisik 3.000 menit per minggu.',

      'Nilai tersebut perlu diperiksa karena mungkin berasal dari kesalahan satuan, kesalahan input, atau karakteristik peserta yang memang berbeda.',

      'Namun, nilai ekstrem tidak selalu merupakan data yang salah.',

      'Seorang peserta mungkin benar-benar memiliki tingkat aktivitas fisik yang sangat tinggi.',

      'Outlier dapat diperiksa menggunakan scatterplot, boxplot, residual, dan studentized residual.',

      'Langkah pertama adalah memeriksa validitas data, bukan langsung menghapusnya.',
    ],

    [
      '17. Leverage',

      'Leverage menunjukkan seberapa tidak biasa kombinasi nilai prediktor suatu pengamatan dibandingkan pengamatan lainnya.',

      'Berbeda dengan outlier yang sering dinilai berdasarkan residual, leverage terutama berkaitan dengan posisi pengamatan pada ruang prediktor.',

      'Misalnya, sebagian besar peserta memiliki durasi caregiving antara satu sampai enam jam per hari, tetapi seorang peserta memiliki durasi caregiving 18 jam per hari.',

      'Peserta tersebut mungkin memiliki leverage yang tinggi karena nilai prediktornya jauh dari sebagian besar peserta lainnya.',

      'Dalam regresi linear biasa, leverage dapat dinyatakan menggunakan nilai diagonal hat matrix, yaitu h.',

      'Rata-rata leverage adalah p/n, dengan p merupakan jumlah parameter yang diestimasi termasuk intercept, dan n merupakan jumlah observasi yang digunakan.',

      'Nilai leverage lebih besar dari 2p/n atau 3p/n sering digunakan sebagai panduan pemeriksaan awal.',

      'Leverage tinggi tidak otomatis berarti pengamatan salah atau sangat memengaruhi model.',

      'Pengamatan dengan leverage tinggi dapat tetap mengikuti pola hubungan yang dibentuk oleh model.',
    ],

    [
      '18. Influential Observation',

      'Influential Observation adalah pengamatan yang dapat mengubah hasil model secara berarti ketika pengamatan tersebut dikeluarkan.',

      'Bayangkan sebuah garis regresi dibentuk oleh 100 titik data.',

      'Jika mengeluarkan satu titik hampir tidak mengubah garis tersebut, pengaruh titik itu relatif kecil.',

      'Namun, jika mengeluarkan satu titik membuat kemiringan garis berubah secara besar, titik tersebut merupakan pengamatan yang berpengaruh.',

      'Pengamatan dengan leverage tinggi dan residual besar sering memiliki potensi pengaruh yang lebih tinggi.',

      'Pengamatan dengan residual besar belum tentu memiliki pengaruh besar terhadap koefisien regresi.',

      'Pengaruh dapat diperiksa menggunakan Cook’s Distance, DFFITS, dan DFBETAS.',

      'Peneliti perlu mengevaluasi apakah kesimpulan utama sangat bergantung pada sejumlah kecil pengamatan.',
    ],

    [
      '19. Cook’s Distance',

      'Cook’s Distance adalah ukuran yang digunakan untuk menilai pengaruh suatu pengamatan terhadap model regresi linear.',

      'Ukuran ini mempertimbangkan residual dan leverage secara bersamaan.',

      'Cook’s Distance yang lebih besar menunjukkan bahwa pengamatan memiliki potensi pengaruh yang lebih besar terhadap hasil model.',

      'Nilai Cook’s Distance lebih besar dari 4/n sering digunakan sebagai panduan untuk mengidentifikasi pengamatan yang perlu diperiksa.',

      'Nilai yang mendekati atau melebihi 1 juga sering mendapat perhatian khusus.',

      'Misalnya, jika model menggunakan 200 peserta, batas pemeriksaan 4/n adalah 4/200 = 0.02.',

      'Peserta dengan Cook’s Distance sebesar 0.15 dapat diperiksa lebih lanjut karena nilainya melebihi batas tersebut.',

      'Namun, batas 4/n maupun 1 bukan aturan mutlak untuk menghapus pengamatan.',

      'Periksa sumber data, karakteristik peserta, dan perubahan estimasi model melalui analisis sensitivitas.',
    ],

    [
      '20. DFFITS dan DFBETAS',

      'DFFITS adalah ukuran yang menunjukkan seberapa besar nilai prediksi suatu pengamatan berubah ketika pengamatan tersebut dikeluarkan dari model.',

      'DFBETAS menunjukkan seberapa besar suatu koefisien regresi berubah ketika sebuah pengamatan dikeluarkan, dalam skala standar.',

      'Cook’s Distance memberikan gambaran pengaruh terhadap model secara keseluruhan.',

      'Sebaliknya, DFBETAS membantu mengetahui koefisien tertentu yang paling dipengaruhi oleh suatu pengamatan.',

      'Misalnya, seorang peserta mungkin memiliki pengaruh besar terhadap koefisien caregiving tetapi hanya memiliki pengaruh kecil terhadap koefisien usia.',

      'Informasi tersebut berguna ketika penelitian memiliki satu exposure utama yang menjadi fokus analisis.',

      'Ukuran pengaruh sebaiknya digunakan sebagai alat pemeriksaan, bukan sebagai aturan otomatis untuk membuang data.',
    ],

    [
      '21. Multicollinearity (Multikolinearitas)',

      'Multikolinearitas terjadi ketika dua atau lebih prediktor memiliki hubungan linear yang kuat satu sama lain.',

      'Misalnya, berat badan dan BMI dapat memberikan informasi yang saling berkaitan karena BMI dihitung menggunakan berat badan dan tinggi badan.',

      'Contoh lainnya adalah asupan energi total dan jumlah beberapa zat gizi yang berkontribusi terhadap energi.',

      'Ketika prediktor memberikan informasi yang hampir sama, model dapat mengalami kesulitan dalam memisahkan hubungan masing-masing prediktor dengan outcome.',

      'Multikolinearitas dapat menyebabkan standard error menjadi besar, confidence interval menjadi lebar, dan koefisien menjadi tidak stabil.',

      'Koefisien bahkan dapat berubah arah ketika prediktor tertentu ditambahkan atau dikeluarkan.',

      'Multikolinearitas yang tidak sempurna tidak otomatis menyebabkan koefisien OLS menjadi bias.',

      'Namun, kondisi tersebut dapat mengurangi presisi dan menyulitkan interpretasi koefisien individual.',

      'Multikolinearitas dapat diperiksa menggunakan correlation matrix, VIF, Tolerance, dan condition index.',
    ],

    [
      '22. Variance Inflation Factor (VIF)',

      'Variance Inflation Factor atau VIF mengukur seberapa besar varians koefisien regresi meningkat akibat hubungan linear suatu prediktor dengan prediktor lainnya.',

      'Rumus VIF adalah VIF = 1 / (1 - Rj²).',

      'Rj² merupakan R-squared yang diperoleh ketika prediktor yang sedang diperiksa diregresikan terhadap seluruh prediktor lainnya.',

      'VIF = 1 menunjukkan tidak adanya inflasi varians akibat hubungan linear dengan prediktor lainnya.',

      'VIF antara 1 sampai 5 sering dianggap belum menunjukkan masalah berat, tetapi tetap perlu ditafsirkan sesuai konteks.',

      'VIF di atas 5 dapat menjadi tanda perlunya pemeriksaan lebih lanjut.',

      'VIF di atas 10 sering digunakan sebagai tanda multikolinearitas yang lebih berat.',

      'Contoh: jika Rj² = 0.80, maka VIF = 1 / (1 - 0.80) = 5.',

      'VIF sebesar 5 berarti varians estimasi koefisien tersebut mengalami inflasi sebesar lima kali dibandingkan kondisi pembanding tanpa hubungan linear dengan prediktor lain.',

      'Batas VIF bukan aturan universal. Jangan menghapus kovariat penting hanya karena VIF melewati batas tertentu.',
    ],

    [
      '23. Tolerance',

      'Tolerance adalah ukuran yang menunjukkan proporsi variasi suatu prediktor yang tidak dijelaskan secara linear oleh prediktor lainnya.',

      'Rumus Tolerance adalah 1 - Rj².',

      'Tolerance juga merupakan kebalikan dari VIF.',

      'Tolerance = 1 / VIF.',

      'Contoh: jika VIF = 5, maka Tolerance = 1/5 = 0.20.',

      'Tolerance yang mendekati nol menunjukkan bahwa sebagian besar variasi prediktor dapat dijelaskan oleh prediktor lainnya.',

      'Tolerance di bawah 0.20 sering menjadi tanda pemeriksaan awal, sedangkan nilai di bawah 0.10 sering menunjukkan masalah yang lebih berat.',

      'VIF dan Tolerance memberikan informasi yang setara dalam bentuk skala yang berbeda.',

      'Keduanya harus ditafsirkan berdasarkan tujuan dan spesifikasi model.',
    ],

    [
      '24. Model Specification',

      'Model Specification adalah cara peneliti menentukan variabel, bentuk hubungan, interaksi, dan struktur model statistik.',

      'Model yang tidak sesuai dapat terjadi karena variabel penting tidak dimasukkan, hubungan nonlinear dipaksakan menjadi linear, atau interaksi penting diabaikan.',

      'Misalnya, hubungan antara usia dan aktivitas fisik mungkin berbeda pada kelompok usia 60 tahun dan 85 tahun.',

      'Jika model mengasumsikan perubahan yang sama pada seluruh rentang usia, hasilnya mungkin tidak menggambarkan pola data dengan baik.',

      'Model juga dapat mengalami masalah ketika prediktor atau outcome menggunakan pengkodean yang salah.',

      'Residual plot, pengetahuan bidang, dan perbandingan model dapat membantu menemukan kemungkinan kesalahan spesifikasi.',

      'Uji spesifikasi statistik tidak dapat membuktikan bahwa semua variabel penting telah dimasukkan.',

      'Pemilihan model harus mengikuti pertanyaan penelitian dan dasar ilmiah, bukan sekadar mencari kecocokan statistik tertinggi.',
    ],

    [
      '25. Transformasi Variabel',

      'Transformasi adalah proses mengubah skala suatu variabel untuk membantu menggambarkan pola hubungan atau distribusi data.',

      'Contoh transformasi meliputi log transformation, square root transformation, dan polynomial terms.',

      'Transformasi log dapat dipertimbangkan untuk variabel positif yang sangat miring ke kanan atau hubungan yang bersifat multiplikatif.',

      'Square root transformation terkadang digunakan pada data nonnegatif dengan karakteristik tertentu.',

      'Polynomial terms seperti usia kuadrat dapat digunakan untuk menggambarkan hubungan berbentuk kurva.',

      'Spline dapat digunakan untuk menggambarkan hubungan nonlinear secara lebih fleksibel.',

      'Transformasi tidak selalu diperlukan hanya karena suatu prediktor tidak berdistribusi normal.',

      'Transformasi dapat mengubah skala dan interpretasi koefisien regresi.',

      'Peneliti harus menjelaskan alasan transformasi serta cara menginterpretasikan hasil pada skala yang digunakan.',
    ],

    [
      '26. Robust Standard Error',

      'Robust Standard Error adalah pendekatan untuk memperkirakan standard error yang lebih tahan terhadap pelanggaran asumsi varians tertentu.',

      'Pada regresi linear, heteroscedasticity-robust standard error dapat digunakan ketika varians error tidak konstan.',

      'Contoh metode yang umum adalah HC0, HC1, HC2, dan HC3.',

      'HC3 sering dipertimbangkan karena memberikan koreksi yang lebih besar terhadap pengamatan dengan leverage tinggi.',

      'Pada model OLS yang sama, penggunaan robust standard error umumnya tidak mengubah koefisien regresi.',

      'Namun, standard error, confidence interval, dan p-value dapat berubah.',

      'Robust standard error tidak otomatis memperbaiki hubungan nonlinear, confounding, kesalahan pengukuran, atau pengamatan yang sangat berpengaruh.',

      'Untuk data berklaster, diperlukan metode yang memperhitungkan struktur klaster, bukan hanya heteroscedasticity-robust standard error biasa.',
    ],

    [
      '27. Diagnostik Regresi Logistik',

      'Regresi logistik digunakan ketika outcome memiliki kategori seperti sehat atau tidak sehat, sakit atau tidak sakit, dan aktif atau tidak aktif.',

      'Asumsi diagnostik regresi logistik berbeda dari regresi linear.',

      'Regresi logistik tidak mengharuskan residual berdistribusi normal atau memiliki varians konstan seperti pada regresi linear klasik.',

      'Untuk prediktor numerik, model logistik standar mengasumsikan hubungan linear dengan log odds jika tidak digunakan fungsi nonlinear.',

      'Peneliti perlu memeriksa independensi pengamatan, multikolinearitas, bentuk hubungan, pengamatan berpengaruh, dan kecukupan informasi dalam data.',

      'Peneliti juga perlu memeriksa apakah model berhasil mencapai konvergensi.',

      'Pearson Residual dan Deviance Residual dapat digunakan untuk membantu mengidentifikasi pengamatan yang tidak sesuai dengan prediksi model.',

      'Model logistik juga dapat dievaluasi melalui calibration dan discrimination sesuai tujuan analisis.',

      'Diagnostik yang digunakan harus disesuaikan dengan jenis model, bukan menyalin seluruh asumsi regresi linear.',
    ],

    [
      '28. Calibration dan Discrimination',

      'Calibration menggambarkan kesesuaian antara probabilitas yang diprediksi model dan frekuensi outcome yang benar-benar diamati.',

      'Misalnya, jika model memberikan probabilitas 30% kepada sekelompok peserta, model yang terkalibrasi dengan baik diharapkan memiliki sekitar 30% peserta dengan outcome tersebut.',

      'Calibration Plot dapat digunakan untuk membandingkan probabilitas prediksi dengan frekuensi outcome yang diamati.',

      'Hosmer-Lemeshow Test merupakan salah satu pemeriksaan kecocokan model logistik, tetapi hasilnya dipengaruhi ukuran sampel dan pengelompokan data.',

      'P-value Hosmer-Lemeshow yang lebih besar dari 0.05 tidak membuktikan bahwa model sudah sempurna.',

      'Discrimination adalah kemampuan model membedakan peserta yang mengalami outcome dari peserta yang tidak mengalaminya.',

      'ROC Curve dan Area Under the Curve atau AUC merupakan ukuran yang sering digunakan untuk mengevaluasi discrimination.',

      'AUC sebesar 0.50 menunjukkan kemampuan membedakan yang setara dengan tebakan acak, sedangkan AUC sebesar 1 menunjukkan pemisahan sempurna pada data yang dievaluasi.',

      'AUC yang tinggi tidak menjamin calibration yang baik.',

      'Calibration dan discrimination terutama penting ketika model digunakan untuk prediksi. Keduanya tidak membuktikan bahwa koefisien exposure merupakan estimasi kausal yang valid.',
    ],

    [
      '29. Separation dan Convergence',

      'Convergence terjadi ketika algoritma estimasi berhasil mencapai solusi yang cukup stabil berdasarkan kriteria numerik yang digunakan.',

      'Pada regresi logistik, model dapat mengalami masalah ketika suatu prediktor mampu memisahkan outcome secara sempurna atau hampir sempurna.',

      'Kondisi tersebut disebut complete separation atau quasi-complete separation.',

      'Misalnya, seluruh peserta dengan caregiving lebih dari delapan jam memiliki pola makan tidak sehat, sedangkan seluruh peserta dengan caregiving kurang dari delapan jam memiliki pola makan sehat.',

      'Kondisi tersebut dapat menyebabkan estimasi maximum likelihood biasa menjadi sangat besar atau tidak memiliki nilai terbatas.',

      'Tanda masalah dapat berupa koefisien yang sangat besar, standard error ekstrem, confidence interval sangat lebar, dan peringatan dari SAS.',

      'Peneliti perlu memeriksa tabel frekuensi, pengkodean variabel, jumlah outcome, dan spesifikasi model.',

      'Pendekatan seperti Firth penalized logistic regression dapat dipertimbangkan pada kondisi tertentu.',

      'Jangan menginterpretasikan output model yang bermasalah tanpa memeriksa penyebabnya.',
    ],

    [
      '30. Sensitivity Analysis',

      'Sensitivity Analysis atau analisis sensitivitas digunakan untuk mengetahui apakah hasil penelitian berubah ketika pilihan analisis atau asumsi tertentu diubah.',

      'Misalnya, model utama menghasilkan koefisien caregiving sebesar -20 menit per minggu.',

      'Setelah beberapa pengamatan berpengaruh yang valid dikeluarkan khusus untuk analisis sensitivitas, koefisien berubah menjadi -18 menit.',

      'Perubahan tersebut relatif kecil sehingga hasil mungkin cukup stabil terhadap pengamatan yang diperiksa.',

      'Namun, jika koefisien berubah dari -20 menjadi +5 menit, hasil utama mungkin sangat bergantung pada pengamatan tertentu.',

      'Analisis sensitivitas juga dapat membandingkan standard error klasik dengan robust standard error, bentuk hubungan linear dengan nonlinear, atau metode penanganan missing data.',

      'Hasil analisis utama dan sensitivitas perlu dilaporkan secara transparan.',

      'Analisis sensitivitas tidak boleh digunakan untuk memilih hasil yang paling signifikan atau paling sesuai dengan harapan peneliti.',
    ],

    [
      '31. Apa yang Harus Dilakukan Jika Asumsi Bermasalah?',

      'Pertama, periksa kualitas data, pengkodean variabel, satuan pengukuran, dan kemungkinan kesalahan input.',

      'Jika hubungan terlihat nonlinear, pertimbangkan bentuk fungsi yang lebih sesuai seperti polynomial atau spline.',

      'Jika terdapat heteroscedasticity, pertimbangkan robust standard error atau model varians yang sesuai.',

      'Jika terdapat ketergantungan pengamatan, gunakan metode yang memperhitungkan data berulang atau struktur klaster.',

      'Jika terdapat multikolinearitas, evaluasi peran dan informasi yang diberikan oleh masing-masing prediktor.',

      'Jika terdapat outlier, periksa apakah nilai tersebut merupakan kesalahan atau pengamatan yang valid.',

      'Jika terdapat pengamatan berpengaruh, evaluasi perubahan estimasi melalui analisis sensitivitas.',

      'Jika terdapat masalah konvergensi, periksa kecukupan informasi, separation, dan kompleksitas model.',

      'Tidak semua penyimpangan membutuhkan perubahan model. Pertimbangkan besar masalah dan dampaknya terhadap tujuan penelitian.',

      'Setiap perubahan analisis harus memiliki alasan yang jelas dan dapat dijelaskan dalam laporan penelitian.',
    ],

    [
      '32. Cara Melaporkan Diagnostik Regresi',

      'Jelaskan jenis model regresi yang digunakan dan asumsi yang diperiksa.',

      'Sebutkan grafik atau ukuran diagnostik yang digunakan, seperti residual plot, Q-Q Plot, VIF, dan Cook’s Distance.',

      'Jelaskan apakah ditemukan pola nonlinear, heteroscedasticity, multikolinearitas, atau pengamatan berpengaruh.',

      'Jika ditemukan masalah, jelaskan tindakan yang dilakukan dan alasan pemilihannya.',

      'Laporkan apakah digunakan transformasi, robust standard error, atau model alternatif.',

      'Jelaskan jumlah observasi yang digunakan dan alasan pengeluaran data jika ada.',

      'Sajikan hasil analisis sensitivitas apabila terdapat keputusan yang dapat memengaruhi kesimpulan.',

      'Hindari pernyataan bahwa seluruh asumsi terbukti terpenuhi hanya berdasarkan beberapa uji statistik.',

      'Gunakan bahasa yang menunjukkan hasil pemeriksaan dan keterbatasan model secara proporsional.',
    ],

    [
      '33. Kesalahan Umum dalam Diagnostik Regresi',

      'Menganggap model sudah baik hanya karena p-value exposure utama lebih kecil dari 0.05.',

      'Menganggap R-squared tinggi sebagai bukti bahwa seluruh asumsi model terpenuhi.',

      'Mengharuskan seluruh prediktor dan outcome berdistribusi normal.',

      'Menggunakan uji normalitas sebagai satu-satunya dasar penilaian model.',

      'Menghapus semua pengamatan dengan residual besar.',

      'Menghapus semua pengamatan yang melewati batas Cook’s Distance tertentu.',

      'Menghapus kovariat penting hanya karena nilai VIF tinggi.',

      'Menggunakan asumsi regresi linear secara langsung pada regresi logistik.',

      'Mengabaikan struktur data berulang dan data berklaster.',

      'Mengubah model berkali-kali hanya untuk mendapatkan hasil signifikan.',

      'Menganggap diagnostik yang baik membuktikan tidak adanya confounding atau hubungan sebab-akibat.',
    ],
  ],

  example: `
    STUDI KASUS

    Regression Diagnostics in Nutritional
    Epidemiology Research


    1. LATAR BELAKANG

    Seorang peneliti mengumpulkan data
    dari 200 wanita lanjut usia.

    Tujuan penelitian adalah mengetahui
    hubungan antara durasi caregiving
    dengan aktivitas fisik.


    2. VARIABEL PENELITIAN

    Outcome:
    Aktivitas fisik (menit per minggu).

    Exposure:
    Durasi caregiving (jam per hari).

    Kovariat:
    - Usia
    - BMI

    Untuk contoh pembelajaran, kedua
    kovariat diasumsikan telah dipilih
    berdasarkan kerangka penelitian.


    3. MODEL REGRESI AWAL

    Physical Activity =
      B0 + B1(Caregiving)
         + B2(Age)
         + B3(BMI) + Error


    Hasil model:

    Caregiving Beta = -20
    95% CI = -32 sampai -8
    P-value = 0.001


    Interpretasi awal:

    Setiap tambahan satu jam caregiving
    per hari berhubungan dengan aktivitas
    fisik rata-rata 20 menit per minggu
    lebih rendah setelah memperhitungkan
    usia dan BMI.


    4. MENGHITUNG RESIDUAL

    Peserta A:

    Aktivitas aktual = 150 menit
    Aktivitas prediksi = 130 menit

    Residual = 150 - 130
    Residual = +20 menit


    Peserta B:

    Aktivitas aktual = 80 menit
    Aktivitas prediksi = 110 menit

    Residual = 80 - 110
    Residual = -30 menit


    Peserta C:

    Aktivitas aktual = 120 menit
    Aktivitas prediksi = 120 menit

    Residual = 120 - 120
    Residual = 0 menit


    5. PEMERIKSAAN LINEARITAS

    Residual terhadap usia menunjukkan
    pola berbentuk U.

    Kemungkinan masalah:

    Hubungan antara usia dan aktivitas
    fisik belum dimodelkan dengan baik.

    Tindakan:

    Peneliti mempertimbangkan usia
    kuadrat berdasarkan pola data dan
    pengetahuan ilmiah.


    6. PEMERIKSAAN VARIANS

    Residual versus Predicted Plot
    menunjukkan pola berbentuk corong.

    Kemungkinan masalah:

    Heteroscedasticity.

    Tindakan:

    Peneliti mempertimbangkan penggunaan
    HC3 robust standard error.


    7. PEMERIKSAAN NORMALITAS

    Histogram residual relatif simetris.

    Q-Q Plot menunjukkan sedikit
    penyimpangan pada bagian ujung.

    Kesimpulan:

    Tidak terlihat penyimpangan berat,
    tetapi normalitas error tidak dapat
    dibuktikan hanya dari grafik.


    8. PEMERIKSAAN MULTIKOLINEARITAS

    Hasil VIF:

    Caregiving = 1.20
    Usia = 1.35
    BMI = 1.40

    Interpretasi:

    Tidak ditemukan indikasi kuat
    multikolinearitas berdasarkan VIF
    pada model awal.

    VIF perlu diperiksa kembali jika
    spesifikasi model berubah.


    9. PEMERIKSAAN COOK'S DISTANCE

    Jumlah peserta yang dianalisis = 200.

    Batas pemeriksaan awal:

    4/n = 4/200
    4/n = 0.02

    Peserta nomor 47 memiliki
    Cook's Distance sebesar 0.15.

    Peserta tersebut memiliki durasi
    caregiving yang relatif tinggi
    dibandingkan peserta lainnya.

    Setelah sumber data diperiksa,
    nilai tersebut ternyata valid.

    Peneliti tidak menghapusnya dari
    analisis utama secara otomatis.


    10. MODEL YANG DIPERBAIKI

    Peneliti menggunakan bentuk
    hubungan usia yang lebih sesuai
    dan HC3 robust standard error.

    Hasil ilustratif:

    Caregiving Beta = -18
    95% CI = -30 sampai -6
    P-value = 0.004

    Interpretasi:

    Setiap tambahan satu jam caregiving
    per hari berhubungan dengan aktivitas
    fisik rata-rata 18 menit per minggu
    lebih rendah setelah penyesuaian.


    11. ANALISIS SENSITIVITAS

    Model utama:

    Beta = -18
    95% CI = -30 sampai -6

    Model sensitivitas tanpa peserta
    nomor 47:

    Beta = -17
    95% CI = -29 sampai -5

    Perubahan koefisien:

    -17 - (-18) = 1 menit.

    Interpretasi:

    Estimasi utama relatif stabil
    terhadap pengeluaran peserta
    yang diperiksa tersebut.


    12. KESIMPULAN

    Durasi caregiving yang lebih tinggi
    berasosiasi dengan aktivitas fisik
    yang lebih rendah.

    Pemeriksaan diagnostik menunjukkan
    bahwa bentuk hubungan usia dan
    varians error perlu diperhatikan.

    Setelah spesifikasi model diperbaiki
    dan robust standard error digunakan,
    hubungan tersebut tetap terlihat.

    Namun, diagnostik yang cukup baik
    tidak membuktikan hubungan kausal
    atau menghilangkan seluruh bias.

    Seluruh angka dan hasil statistik
    merupakan ilustrasi pembelajaran,
    bukan hasil penelitian sebenarnya.
  `,

  quiz: {
    question:
      'Seorang peneliti menemukan peserta dengan Cook’s Distance yang tinggi. Setelah memeriksa kuesioner asli, ternyata data peserta tersebut valid. Apa tindakan yang paling tepat?',

    options: [
      'Mempertahankan pengamatan dalam analisis utama jika sesuai kriteria penelitian, kemudian mengevaluasi pengaruhnya melalui analisis sensitivitas',
      'Langsung menghapus pengamatan karena Cook’s Distance tinggi',
      'Mengubah nilai peserta agar mendekati rata-rata',
      'Mengabaikan pengamatan tersebut karena model sudah signifikan',
    ],

    answer:
      'Mempertahankan pengamatan dalam analisis utama jika sesuai kriteria penelitian, kemudian mengevaluasi pengaruhnya melalui analisis sensitivitas',

    explanation:
      'Cook’s Distance yang tinggi menunjukkan bahwa suatu pengamatan berpotensi memengaruhi model, bukan bahwa pengamatan tersebut pasti salah. Jika data valid dan memenuhi kriteria penelitian, pengamatan tidak seharusnya dihapus secara otomatis. Analisis sensitivitas membantu menilai apakah kesimpulan sangat bergantung pada pengamatan tersebut.',
  },

  glossary: [
    [
      'Regression Diagnostics',
      'Proses memeriksa kecocokan, asumsi, keterbatasan, dan kestabilan model regresi.',
    ],
    [
      'Observed Value',
      'Nilai outcome aktual yang diperoleh dari pengumpulan data.',
    ],
    [
      'Predicted Value',
      'Nilai outcome yang diperkirakan oleh model statistik.',
    ],
    [
      'Residual',
      'Selisih antara nilai aktual dan nilai prediksi model.',
    ],
    [
      'Error',
      'Komponen penyimpangan teoritis dari rata-rata outcome bersyarat yang tidak diamati secara langsung.',
    ],
    [
      'Standardized Residual',
      'Residual yang dinyatakan dalam skala standar.',
    ],
    [
      'Studentized Residual',
      'Residual yang diskalakan dengan memperhitungkan estimasi variasi dan leverage.',
    ],
    [
      'Residual Plot',
      'Grafik yang digunakan untuk memeriksa pola penyebaran residual.',
    ],
    [
      'Linearity',
      'Kesesuaian bentuk hubungan rata-rata outcome dengan prediktor dalam model linear.',
    ],
    [
      'Nonlinearity',
      'Hubungan yang tidak cukup digambarkan menggunakan bentuk garis lurus sederhana.',
    ],
    [
      'Homoscedasticity',
      'Kondisi ketika varians error relatif konstan.',
    ],
    [
      'Heteroscedasticity',
      'Kondisi ketika varians error berbeda pada berbagai nilai prediktor atau prediksi.',
    ],
    [
      'Normality',
      'Kondisi ketika distribusi mendekati distribusi normal.',
    ],
    [
      'Histogram',
      'Grafik yang menunjukkan distribusi frekuensi atau kepadatan data.',
    ],
    [
      'Q-Q Plot',
      'Grafik yang membandingkan kuantil data dengan kuantil distribusi pembanding.',
    ],
    [
      'Independence',
      'Kondisi ketika pengamatan atau error tidak memiliki ketergantungan yang tidak diperhitungkan oleh model.',
    ],
    [
      'Autocorrelation',
      'Hubungan antara error atau residual berdasarkan urutan tertentu, terutama waktu.',
    ],
    [
      'Durbin-Watson',
      'Statistik untuk memeriksa autocorrelation orde pertama pada kondisi regresi tertentu.',
    ],
    [
      'Outlier',
      'Pengamatan yang memiliki nilai tidak biasa dibandingkan pola data lainnya.',
    ],
    [
      'Leverage',
      'Ukuran seberapa tidak biasa kombinasi prediktor suatu pengamatan.',
    ],
    [
      'Influential Observation',
      'Pengamatan yang dapat mengubah estimasi model secara berarti.',
    ],
    [
      'Cook’s Distance',
      'Ukuran pengaruh suatu pengamatan terhadap model regresi linear.',
    ],
    [
      'DFFITS',
      'Ukuran perubahan nilai prediksi ketika suatu pengamatan dikeluarkan.',
    ],
    [
      'DFBETAS',
      'Ukuran perubahan koefisien regresi dalam skala standar ketika suatu pengamatan dikeluarkan.',
    ],
    [
      'Multicollinearity',
      'Hubungan linear kuat antar prediktor dalam model regresi.',
    ],
    [
      'Variance Inflation Factor',
      'Ukuran peningkatan varians koefisien akibat hubungan linear antar prediktor.',
    ],
    [
      'Tolerance',
      'Proporsi variasi prediktor yang tidak dijelaskan secara linear oleh prediktor lainnya.',
    ],
    [
      'Model Specification',
      'Penentuan variabel, bentuk hubungan, interaksi, dan struktur model statistik.',
    ],
    [
      'Transformation',
      'Perubahan skala atau bentuk matematis suatu variabel.',
    ],
    [
      'Robust Standard Error',
      'Estimasi standard error yang lebih tahan terhadap pelanggaran asumsi varians tertentu.',
    ],
    [
      'Pearson Residual',
      'Residual yang diskalakan berdasarkan varians outcome yang ditentukan model.',
    ],
    [
      'Deviance Residual',
      'Residual yang didasarkan pada kontribusi pengamatan terhadap deviance model.',
    ],
    [
      'Calibration',
      'Kesesuaian antara probabilitas prediksi dan frekuensi outcome yang diamati.',
    ],
    [
      'Discrimination',
      'Kemampuan model membedakan peserta yang mengalami outcome dan yang tidak.',
    ],
    [
      'ROC Curve',
      'Grafik hubungan sensitivitas dan false positive rate pada berbagai ambang prediksi.',
    ],
    [
      'AUC',
      'Luas di bawah ROC Curve yang menggambarkan kemampuan discrimination model.',
    ],
    [
      'Separation',
      'Kondisi ketika prediktor atau kombinasi prediktor memisahkan kategori outcome secara sempurna atau hampir sempurna.',
    ],
    [
      'Convergence',
      'Kondisi ketika algoritma estimasi mencapai solusi berdasarkan kriteria numerik tertentu.',
    ],
    [
      'Sensitivity Analysis',
      'Analisis untuk menilai kestabilan hasil terhadap perubahan asumsi atau pilihan analisis.',
    ],
  ],

  takeaways: [
    'Diagnostik regresi dilakukan untuk memahami kualitas dan keterbatasan model.',
    'P-value yang kecil tidak menjamin model regresi sudah sesuai.',
    'Residual adalah selisih antara nilai aktual dan nilai prediksi.',
    'Residual plot membantu menemukan pola kesalahan prediksi.',
    'Pola residual berbentuk kurva dapat menunjukkan hubungan nonlinear.',
    'Pola residual berbentuk corong dapat menunjukkan heteroscedasticity.',
    'Regresi linear tidak mengharuskan seluruh variabel berdistribusi normal.',
    'Histogram dan Q-Q Plot membantu memeriksa distribusi residual.',
    'Independensi pengamatan harus dinilai berdasarkan desain penelitian.',
    'Outlier, leverage, dan influential observation memiliki makna yang berbeda.',
    'Cook’s Distance membantu mengidentifikasi pengamatan berpengaruh.',
    'Batas diagnostik merupakan panduan pemeriksaan, bukan aturan penghapusan data.',
    'VIF dan Tolerance membantu memeriksa multikolinearitas.',
    'Robust standard error dapat membantu menangani heteroscedasticity.',
    'Robust standard error tidak memperbaiki seluruh masalah model.',
    'Regresi logistik memiliki pemeriksaan diagnostik yang berbeda dari regresi linear.',
    'Calibration dan discrimination merupakan konsep yang berbeda.',
    'Peringatan konvergensi SAS harus diperiksa sebelum menginterpretasikan hasil.',
    'Analisis sensitivitas membantu menilai kestabilan kesimpulan.',
    'Seluruh keputusan diagnostik harus dilaporkan secara transparan.',
    'Diagnostik yang baik tidak otomatis membuktikan hubungan sebab-akibat.',
    "Diagnostik adalah proses evaluasi, bukan mencari cara membuat p-value signifikan; audit dan laporkan sensitivitas dengan alasan.",
  ],
})