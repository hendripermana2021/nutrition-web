import { createStudyLesson } from '../createStudyLesson'

export default createStudyLesson({
  topic: 'Analisis Multivariabel',
  englishTitle: 'Multivariable Analysis',

  introduction:
    'Analisis multivariabel adalah metode statistik yang digunakan untuk mempelajari hubungan antara satu variabel hasil (outcome) dengan beberapa variabel penjelas secara bersamaan. Dalam kehidupan nyata, suatu kondisi kesehatan biasanya tidak hanya dipengaruhi oleh satu faktor. Misalnya, aktivitas fisik seseorang dapat berkaitan dengan usia, kondisi kesehatan, pekerjaan, pendapatan, dan durasi merawat anggota keluarga. Analisis multivariabel membantu peneliti memahami hubungan suatu variabel dengan outcome setelah mempertimbangkan variabel lainnya. Namun, penyesuaian statistik tidak secara otomatis membuktikan hubungan sebab-akibat atau menghilangkan seluruh bias penelitian.',

  objectives: [
    'Memahami pengertian dan tujuan analisis multivariabel.',
    'Membedakan analisis univariat, bivariat, multivariabel, dan multivariat.',
    'Memahami peran outcome, exposure, prediktor, dan kovariat.',
    'Memahami konsep crude association dan adjusted association.',
    'Memilih kovariat berdasarkan pertanyaan dan kerangka penelitian.',
    'Mengenali perancu, mediator, collider, dan modifikasi efek.',
    'Memilih model regresi berdasarkan jenis outcome.',
    'Memahami cara membaca koefisien regresi, odds ratio, dan confidence interval.',
    'Memahami multikolinearitas, overfitting, dan asumsi model.',
    'Melakukan analisis multivariabel menggunakan SAS.',
    'Menyajikan dan menginterpretasikan hasil analisis secara ilmiah.',
    "Membedakan model kategori caregiving tersesuaikan usia, tren kategori dan model durasi kontinu.",
  ],

  analogy:
    "Bandingkan waktu tempuh dua pekerja yang tinggal jauh dan dekat kantor. Jika salah satu memakai kendaraan berbeda, jarak saja bukan seluruh cerita. Model dengan beberapa variabel mencoba membandingkan orang pada kondisi lain yang setara menurut model, tanpa otomatis menghilangkan semua perbedaan.",

  map: [
    'Tentukan pertanyaan penelitian',
    'Identifikasi outcome dan exposure utama',
    'Tentukan estimand atau target estimasi',
    'Susun kerangka konseptual atau kausal',
    'Identifikasi kovariat yang relevan',
    'Periksa kualitas dan distribusi data',
    'Lakukan analisis deskriptif dan bivariat',
    'Pilih model regresi yang sesuai',
    'Periksa asumsi dan kestabilan model',
    'Hitung adjusted association',
    'Lakukan analisis sensitivitas',
    'Interpretasikan dan laporkan hasil',
  ],

  formula: `/* =====================================
   1. MODEL REGRESI LINEAR MULTIVARIABEL
   ===================================== */

/*
Y = B0 + B1X1 + B2X2 + B3X3 + e

Y  = Outcome
B0 = Intercept
B1 = Koefisien variabel pertama
B2 = Koefisien variabel kedua
B3 = Koefisien variabel ketiga
X1, X2, X3 = Prediktor
e  = Error
*/


/* 2. Model kasar (Crude Model) */

proc reg data=work.data;
  model physical_activity = caregiving_hours / clb;
run;
quit;


/* 3. Model dengan penyesuaian usia */

proc reg data=work.data;
  model physical_activity =
    caregiving_hours
    usia / clb;
run;
quit;


/* 4. Model multivariabel */

/* health_status harus berupa variabel numerik
   dengan pengkodean yang sesuai */

proc reg data=work.data;
  model physical_activity =
    caregiving_hours
    usia
    bmi
    health_status
    income / clb vif tol;
run;
quit;


/* 5. Regresi linear dengan kovariat kategorik */

proc glm data=work.data;
  class education health_status;

  model physical_activity =
    caregiving_hours
    usia
    bmi
    education
    health_status / solution clparm;
run;
quit;


/* 6. Regresi logistik multivariabel */

/* Outcome:
   unhealthy_diet = 1 : pola makan tidak sehat
   unhealthy_diet = 0 : pola makan sehat */

proc logistic data=work.data;
  class education(ref='High')
        health_status(ref='0') / param=ref;

  model unhealthy_diet(event='1') =
    caregiving_hours
    usia
    bmi
    education
    health_status / clodds=wald;
run;


/* 7. Modified Poisson Regression */

/* Contoh estimasi Prevalence Ratio
   untuk outcome biner pada studi potong lintang.
   Diasumsikan satu observasi per peserta. */

proc genmod data=work.data;
  class participant_id
        health_status(ref='0') / param=ref;

  model unhealthy_diet =
    caregiving_hours
    usia
    health_status
    / dist=poisson link=log;

  repeated subject=participant_id / type=ind;

  estimate 'Adjusted PR per hour'
    caregiving_hours 1 / exp;
run;


/* 8. Analisis interaksi */

/* Menguji apakah asosiasi caregiving
   berbeda berdasarkan usia */

proc glm data=work.data;

  model physical_activity =
    caregiving_hours
    usia
    caregiving_hours*usia
    / solution clparm;

run;
quit;


/* 9. Pemeriksaan multikolinearitas */

proc reg data=work.data;
  model physical_activity =
    caregiving_hours
    usia
    bmi
    income / vif tol collin;
run;
quit;


/* 10. Pemeriksaan residual */

proc reg data=work.data;

  model physical_activity =
    caregiving_hours
    usia
    bmi;

  output out=work.diagnostics
    p=predicted
    r=residual
    student=student_residual
    cookd=cooks_distance
    h=leverage;

run;
quit;


/* 11. Residual versus Predicted */

proc sgplot data=work.diagnostics;
  scatter x=predicted y=residual;
  refline 0 / axis=y;
run;


/* 12. Pemeriksaan distribusi residual */

proc univariate data=work.diagnostics normal;
  var residual;
  histogram residual / normal;
  qqplot residual / normal(mu=est sigma=est);
run;


/* 13. Menyimpan koefisien regresi */

ods output ParameterEstimates=work.parameters;

proc reg data=work.data;
  model physical_activity =
    caregiving_hours
    usia
    bmi / clb;
run;
quit;

ods output close;

proc print data=work.parameters;
run;`,

  sections: [
    [
      "Jembatan ke tesis S2: dari mean kasar ke ANCOVA dan tren",
      "Studi 1 memperkirakan mean dan proporsi sesuai kategori caregiving dengan ANCOVA tersesuaikan usia; tren diuji memakai regresi linear berdasarkan kategori yang ditetapkan dari median durasi. Studi 2 menggunakan ANCOVA untuk proporsi dan uji tren kategori caregiving orang tua. Deskripsi model pada metode dan keterangan tabel Studi 2 perlu dicocokkan dengan kode asli jika akan direplikasi.",
      "Model kategori: aktivitas = intercept + indikator kelompok rendah + indikator kelompok tinggi + usia + residual. Pada PROC GLM, CLASS care_group memperlakukan kategori sebagai berbeda; LSMEANS menghasilkan mean model pada kondisi kovariat yang ditetapkan. Model tren dengan skor kategori menguji pola sesuai skor, bukan semua perbedaan pasangan.",
      "Untuk pengembangan S3, tetapkan estimand, arah dugaan hubungan, dan kovariat berdasarkan kerangka ilmiah, bukan p-value saja. Jangan menyesuaikan mediator/collider secara otomatis. Pertimbangkan interaksi atau model nonlinier bila teori, data dan ukuran sampel mendukung.",
      "WHO Basic Epidemiology bab 3–4: rancangan dan inferensi. Analisis multivariabel tidak menghilangkan bias seleksi, error pengukuran atau confounding tak terukur."
    ],
    [
      "Lab terpadu 6 — crude versus age-adjusted",
      "Bagian 6: gunakan N=16 kasus dengan usia, durasi dan aktivitas valid. ANOVA kasar aktivitas grup 0/1/2: 35,333 / 34,800 / 37,600. ANCOVA (CLASS care_group, model aktivitas = care_group age): pada mean usia analitik 69,3125, LS-means ≈35,422 / 34,888 / 37,405 MET·jam/hari; uji efek kategori tipe III F(2,12)≈4,973, p≈0,0267.",
      "Model durasi kontinu alternatif (PROC REG): beta kasar≈0,1696 dan beta tersesuaikan usia≈0,1203 MET·jam/hari per tambahan jam caregiving/minggu; CI adjusted 95% ≈0,0143–0,2264. Model kontinu tidak sama dengan skor tren median pada tesis.",
      "Latihan: mengapa adjusted mean bukan mean yang dihitung langsung dari tiap grup? Karena model memperkirakan mean pada kondisi usia yang sama. Perubahan estimasi tidak otomatis membuktikan bahwa usia adalah perancu.",
      "Hasil tesis Tabel 2 total parent/spouse: age-adjusted mean aktivitas 35,4 / 34,9 / 37,1, p tren <0,01. Jangan menyamakan p tren tesis dengan p ANOVA/ANCOVA simulasi."
    ],
    [
      '1. Apa itu Analisis Multivariabel?',

      'Analisis multivariabel adalah analisis statistik yang mempelajari satu outcome dengan beberapa variabel penjelas secara bersamaan.',

      'Misalnya, seorang peneliti ingin mengetahui hubungan antara durasi caregiving dengan aktivitas fisik wanita lanjut usia.',

      'Aktivitas fisik tidak hanya berkaitan dengan durasi caregiving. Usia, penyakit kronis, kondisi ekonomi, pendidikan, dan kemampuan bergerak juga mungkin berhubungan dengan aktivitas fisik.',

      'Analisis multivariabel memungkinkan peneliti memasukkan beberapa faktor tersebut ke dalam satu model statistik.',

      'Tujuannya adalah memperoleh estimasi hubungan yang lebih informatif sesuai pertanyaan penelitian, bukan sekadar memasukkan sebanyak mungkin variabel.',
    ],

    [
      '2. Univariat, Bivariat, Multivariabel, dan Multivariat',

      'Analisis univariat mempelajari satu variabel. Contohnya menghitung rata-rata usia peserta penelitian.',

      'Analisis bivariat mempelajari hubungan atau perbedaan antara dua variabel. Contohnya hubungan antara durasi caregiving dan aktivitas fisik.',

      'Analisis multivariabel mempelajari satu outcome dengan beberapa prediktor. Contohnya hubungan caregiving dengan aktivitas fisik setelah mempertimbangkan usia, BMI, dan kondisi kesehatan.',

      'Analisis multivariat secara teknis mempelajari beberapa outcome secara bersamaan. Contohnya menganalisis aktivitas fisik dan skor kualitas makanan secara bersama-sama menggunakan model multivariat yang sesuai.',

      'Perbedaan utamanya adalah jumlah variabel yang dipelajari dan jumlah outcome yang dimodelkan.',

      'Regresi linear dengan satu outcome dan lima prediktor merupakan analisis multivariabel, bukan otomatis analisis multivariat.',
    ],

    [
      '3. Mengapa Analisis Multivariabel Dibutuhkan?',

      'Dalam kehidupan nyata, suatu kondisi biasanya dipengaruhi atau berkaitan dengan banyak faktor sekaligus.',

      'Misalnya, seseorang memiliki aktivitas fisik rendah. Kondisi tersebut mungkin berkaitan dengan usia, penyakit, pekerjaan, lingkungan tempat tinggal, atau tanggung jawab merawat keluarga.',

      'Jika peneliti hanya melihat satu faktor, hubungan yang ditemukan dapat memberikan gambaran yang kurang lengkap.',

      'Analisis multivariabel dapat digunakan untuk memperkirakan asosiasi setelah penyesuaian, mengendalikan perancu yang terukur secara tepat, meningkatkan presisi, atau membuat prediksi.',

      'Tujuan analisis asosiasi, analisis kausal, dan prediksi tidak selalu sama. Pemilihan variabel dan cara mengevaluasi model harus mengikuti tujuan tersebut.',
    ],

    [
      '4. Outcome, Exposure, Predictor, dan Covariate',

      'Outcome adalah hasil atau kondisi yang menjadi fokus penelitian. Dalam model statistik, outcome juga sering disebut dependent variable.',

      'Exposure adalah paparan utama yang ingin dipelajari hubungannya dengan outcome.',

      'Predictor adalah variabel yang digunakan dalam model untuk menjelaskan atau memprediksi outcome. Istilah ini tidak selalu menunjukkan hubungan sebab-akibat.',

      'Covariate atau kovariat adalah variabel tambahan yang dimasukkan bersama prediktor utama dalam model.',

      'Contoh penelitian: outcome adalah aktivitas fisik dalam menit per minggu, exposure adalah durasi caregiving dalam jam per hari, sedangkan kovariat dapat berupa usia dan kondisi kesehatan.',

      'Tidak semua kovariat merupakan perancu. Kovariat dapat memiliki peran yang berbeda tergantung hubungan antarvariabel dan pertanyaan penelitian.',
    ],

    [
      '5. Memahami Estimand',

      'Estimand adalah besaran atau hubungan yang secara spesifik ingin diperkirakan oleh peneliti.',

      'Sebelum membuat model statistik, peneliti harus mengetahui pertanyaan apa yang sebenarnya ingin dijawab.',

      'Contoh pertanyaan pertama: berapa perbedaan rata-rata aktivitas fisik yang berkaitan dengan tambahan satu jam caregiving per hari setelah mempertimbangkan usia dan kondisi kesehatan?',

      'Contoh pertanyaan kedua: berapa rasio prevalensi pola makan tidak sehat antara kelompok caregiving tinggi dan rendah setelah penyesuaian terhadap faktor tertentu?',

      'Kedua pertanyaan tersebut membutuhkan ukuran asosiasi dan kemungkinan model statistik yang berbeda.',

      'Estimand yang jelas membantu menentukan populasi, exposure, outcome, kovariat, kelompok pembanding, dan cara interpretasi hasil.',
    ],

    [
      '6. Crude Association (Asosiasi Kasar)',

      'Crude association adalah hubungan antara exposure dan outcome yang belum disesuaikan terhadap kovariat lainnya.',

      'Contoh: kelompok caregiving rendah memiliki rata-rata aktivitas fisik 180 menit per minggu, sedangkan kelompok caregiving tinggi memiliki rata-rata 100 menit per minggu.',

      'Perbedaan kasar antara kelompok caregiving tinggi dan rendah adalah -80 menit per minggu.',

      'Angka tersebut belum mempertimbangkan apakah kedua kelompok memiliki usia, kondisi kesehatan, atau karakteristik lain yang berbeda.',

      'Crude association berguna sebagai gambaran awal sebelum melakukan analisis dengan penyesuaian.',
    ],

    [
      '7. Adjusted Association (Asosiasi Teradjustasi)',

      'Adjusted association adalah hubungan antara exposure dan outcome setelah memperhitungkan kovariat yang dimasukkan ke dalam model statistik.',

      'Misalnya, sebelum penyesuaian, kelompok caregiving tinggi memiliki aktivitas fisik 80 menit lebih rendah dibandingkan kelompok caregiving rendah.',

      'Setelah menyesuaikan usia dan kondisi kesehatan, perbedaannya menjadi 50 menit lebih rendah.',

      'Hasil tersebut menunjukkan bahwa estimasi hubungan berubah setelah kovariat diperhitungkan.',

      'Namun, perubahan koefisien tidak selalu membuktikan adanya confounding. Perubahan juga dapat terjadi karena perbedaan sampel analisis, spesifikasi model, atau sifat ukuran asosiasi seperti odds ratio.',

      'Adjusted association tetap merupakan estimasi yang bergantung pada model, data, dan asumsi penelitian.',
    ],

    [
      '8. Confounding (Perancu)',

      'Confounding terjadi ketika hubungan antara exposure dan outcome terdistorsi karena adanya faktor lain yang membentuk jalur hubungan nonkausal.',

      'Analogi sederhana: penjualan es krim dan jumlah orang yang mengalami sengatan matahari meningkat pada waktu yang sama.',

      'Bukan berarti makan es krim menyebabkan sengatan matahari. Cuaca panas dapat meningkatkan pembelian es krim sekaligus meningkatkan paparan sinar matahari.',

      'Dalam penelitian caregiving, usia mungkin berkaitan dengan tanggung jawab caregiving sekaligus kemampuan melakukan aktivitas fisik.',

      'Jika usia merupakan perancu yang relevan berdasarkan kerangka penelitian, penyesuaian terhadap usia dapat membantu mengurangi distorsi tersebut.',

      'Regresi hanya dapat menangani perancu yang diukur dan dimodelkan secara memadai. Perancu yang tidak diketahui atau tidak diukur masih dapat menyebabkan bias.',
    ],

    [
      '9. Mediator (Variabel Perantara)',

      'Mediator adalah variabel yang berada pada jalur sebab-akibat antara exposure dan outcome.',

      'Contoh hipotesis: durasi caregiving yang tinggi menyebabkan kelelahan, kemudian kelelahan menyebabkan aktivitas fisik menurun.',

      'Dalam hubungan tersebut, kelelahan merupakan mediator yang mungkin berada di antara caregiving dan aktivitas fisik.',

      'Jika tujuan penelitian adalah memperkirakan total effect atau keseluruhan efek caregiving, memasukkan mediator ke dalam model dapat menghilangkan sebagian jalur yang ingin dipelajari.',

      'Jika tujuan penelitian adalah mempelajari direct effect atau efek langsung, mediator dapat menjadi bagian dari analisis dengan metode dan asumsi kausal yang sesuai.',

      'Memasukkan mediator ke dalam regresi biasa tidak otomatis menghasilkan estimasi direct effect yang valid.',
    ],

    [
      '10. Collider dan Collider Bias',

      'Collider adalah variabel yang dipengaruhi oleh dua variabel lainnya.',

      'Bayangkan kemampuan akademik dan kemampuan olahraga sama-sama meningkatkan kemungkinan seorang siswa diterima dalam program sekolah khusus.',

      'Jika peneliti hanya mempelajari siswa yang diterima dalam program tersebut, kemampuan akademik dan olahraga dapat terlihat berhubungan meskipun sebelumnya tidak memiliki hubungan.',

      'Hal tersebut dapat terjadi karena peneliti memilih peserta berdasarkan variabel yang dipengaruhi oleh kedua faktor tersebut.',

      'Menyesuaikan collider atau melakukan seleksi berdasarkan collider dapat membuka hubungan nonkausal dan menimbulkan bias.',

      'Oleh karena itu, tidak semua variabel yang berhubungan dengan exposure dan outcome harus dimasukkan ke dalam model.',
    ],

    [
      '11. Effect Modification dan Interaction',

      'Effect modification terjadi ketika besar atau arah hubungan antara exposure dan outcome berbeda pada kelompok tertentu.',

      'Misalnya, tambahan satu jam caregiving berhubungan dengan penurunan aktivitas fisik sebesar 10 menit pada wanita berusia 60–69 tahun.',

      'Namun, pada wanita berusia 70 tahun atau lebih, tambahan satu jam caregiving berhubungan dengan penurunan aktivitas fisik sebesar 25 menit.',

      'Dalam contoh tersebut, usia mungkin merupakan effect modifier pada skala selisih aktivitas fisik.',

      'Interaction adalah cara statistik untuk memodelkan kemungkinan perbedaan hubungan tersebut.',

      'Model dapat memasukkan interaction term, misalnya caregiving_hours dikalikan usia.',

      'Modifikasi efek bukan selalu masalah yang harus dihilangkan. Perbedaan hubungan antar kelompok dapat menjadi temuan penting dalam penelitian.',

      'Interpretasi interaksi bergantung pada skala model, misalnya skala selisih, rasio risiko, atau odds ratio.',
    ],

    [
      '12. Directed Acyclic Graph (DAG)',

      'Directed Acyclic Graph atau DAG adalah diagram yang menggambarkan asumsi mengenai hubungan sebab-akibat antarvariabel.',

      'Setiap variabel digambarkan sebagai titik atau kotak, sedangkan panah menunjukkan arah hubungan kausal yang diasumsikan.',

      'Contoh: usia memengaruhi durasi caregiving dan aktivitas fisik. Durasi caregiving juga diasumsikan memengaruhi aktivitas fisik.',

      'DAG membantu peneliti mengenali kemungkinan perancu, mediator, collider, dan jalur hubungan yang perlu dikendalikan.',

      'DAG sebaiknya dibuat berdasarkan literatur, pengetahuan ilmiah, urutan waktu, dan pemahaman terhadap proses penelitian.',

      'DAG bukan bukti bahwa hubungan kausal tersebut benar. Diagram ini merupakan representasi asumsi yang digunakan untuk merancang analisis.',
    ],

    [
      '13. Cara Memilih Kovariat',

      'Pemilihan kovariat merupakan salah satu langkah terpenting dalam analisis multivariabel.',

      'Mulailah dari pertanyaan penelitian dan tentukan apakah tujuan analisis adalah deskripsi asosiasi, estimasi kausal, atau prediksi.',

      'Pelajari penelitian sebelumnya untuk mengetahui faktor yang mungkin berkaitan dengan exposure dan outcome.',

      'Pertimbangkan urutan waktu. Variabel yang muncul setelah exposure mungkin merupakan mediator atau akibat dari exposure.',

      'Gunakan kerangka konseptual atau DAG untuk membantu menentukan variabel yang perlu disesuaikan.',

      'Jangan memilih kovariat hanya karena p-value pada analisis bivariat lebih kecil dari 0.05.',

      'Perancu yang penting secara ilmiah tetap dapat perlu dimasukkan meskipun tidak signifikan pada analisis bivariat.',

      'Sebaliknya, variabel yang signifikan secara statistik belum tentu tepat untuk dimasukkan ke dalam model kausal.',

      'Pemilihan kovariat sebaiknya direncanakan sebelum melihat hasil utama untuk mengurangi keputusan yang hanya mengikuti hasil data.',
    ],

    [
      '14. Memilih Model Berdasarkan Jenis Outcome',

      'Model statistik harus disesuaikan dengan jenis outcome, desain penelitian, dan ukuran asosiasi yang ingin diperoleh.',

      'Outcome numerik kontinu, seperti tekanan darah, BMI, dan skor aktivitas fisik, dapat dianalisis menggunakan regresi linear jika spesifikasi dan asumsi model sesuai.',

      'Outcome biner, seperti pola makan sehat atau tidak sehat, dapat dianalisis menggunakan regresi logistik untuk memperoleh odds ratio.',

      'Untuk outcome biner pada studi potong lintang, modified Poisson regression dengan robust standard error dapat digunakan untuk memperkirakan prevalence ratio.',

      'Outcome berupa jumlah kejadian, seperti jumlah kunjungan rumah sakit, dapat dianalisis menggunakan regresi Poisson atau Negative Binomial.',

      'Outcome ordinal, seperti tingkat aktivitas fisik rendah, sedang, dan tinggi, dapat dianalisis menggunakan regresi logistik ordinal dengan asumsi yang sesuai.',

      'Outcome berupa waktu hingga kejadian, seperti waktu hingga munculnya penyakit, dapat dianalisis menggunakan Cox proportional hazards regression.',

      'Data berulang atau berklaster mungkin membutuhkan mixed-effects models, GEE, atau pendekatan lain yang mempertimbangkan ketergantungan pengamatan.',
    ],

    [
      '15. Multiple Linear Regression',

      'Multiple Linear Regression adalah model regresi linear dengan satu outcome numerik dan beberapa prediktor.',

      'Model ini dapat digunakan untuk memperkirakan perbedaan rata-rata outcome yang berkaitan dengan perubahan suatu prediktor setelah mempertimbangkan prediktor lainnya.',

      'Bentuk umum model adalah Y = B0 + B1X1 + B2X2 + B3X3 + error.',

      'Y merupakan outcome, B0 merupakan intercept, sedangkan B1, B2, dan B3 merupakan koefisien regresi masing-masing prediktor.',

      'Contoh: Physical Activity = 300 - 20 × Caregiving Hours - 2 × Age.',

      'Koefisien caregiving sebesar -20 berarti setiap tambahan satu jam caregiving per hari berkaitan dengan aktivitas fisik rata-rata 20 menit per minggu lebih rendah, pada usia yang sama.',

      'Koefisien usia sebesar -2 berarti setiap tambahan satu tahun usia berkaitan dengan aktivitas fisik rata-rata 2 menit per minggu lebih rendah, pada durasi caregiving yang sama.',

      'Koefisien tersebut menggambarkan hubungan berdasarkan model, bukan perubahan yang pasti terjadi pada setiap individu.',
    ],

    [
      '16. Memahami Intercept',

      'Intercept adalah nilai outcome yang diperkirakan ketika seluruh prediktor numerik bernilai nol dan prediktor kategorik berada pada kategori referensi.',

      'Contoh: Y = 100 + 5X. Intercept adalah 100, yaitu nilai Y yang diperkirakan ketika X = 0.',

      'Dalam penelitian kesehatan, nilai nol tidak selalu memiliki makna yang realistis.',

      'Misalnya, model aktivitas fisik memasukkan usia peserta lanjut usia. Intercept menggambarkan prediksi ketika usia adalah nol tahun, padahal kondisi tersebut berada di luar populasi penelitian.',

      'Centering dapat digunakan agar intercept lebih mudah dipahami. Contohnya, membuat variabel usia_centered = usia - 65.',

      'Dengan demikian, nilai nol pada usia_centered mewakili peserta berusia 65 tahun.',

      'Intercept tidak harus memiliki interpretasi substantif yang penting agar koefisien utama model tetap dapat digunakan.',
    ],

    [
      '17. Memahami Regression Coefficient (Beta)',

      'Regression coefficient atau koefisien regresi menunjukkan perubahan outcome yang diperkirakan berkaitan dengan perubahan satu unit prediktor, dengan prediktor lain dalam model dipertahankan tetap.',

      'Beta positif menunjukkan bahwa peningkatan prediktor berkaitan dengan peningkatan outcome pada model linear.',

      'Beta negatif menunjukkan bahwa peningkatan prediktor berkaitan dengan penurunan outcome.',

      'Beta mendekati nol menunjukkan bahwa estimasi hubungan linear relatif kecil pada skala yang digunakan.',

      'Contoh: Beta caregiving = -18 menit per minggu untuk setiap tambahan satu jam caregiving per hari.',

      'Jika prediktor berupa kategori, koefisien menunjukkan perbedaan outcome dibandingkan kategori referensi.',

      'Interpretasi koefisien harus selalu menyebutkan satuan, kategori pembanding, dan kovariat yang disesuaikan.',

      'Jika model mengandung interaksi atau hubungan nonlinier, satu koefisien tidak selalu menggambarkan hubungan yang sama pada seluruh nilai prediktor.',
    ],

    [
      '18. Multiple Logistic Regression',

      'Regresi logistik multivariabel digunakan ketika outcome memiliki dua kategori, misalnya sakit atau tidak sakit, aktif atau tidak aktif, dan pola makan sehat atau tidak sehat.',

      'Berbeda dengan regresi linear, regresi logistik memodelkan log odds dari suatu outcome.',

      'Bentuk umum model adalah log(p / (1 - p)) = B0 + B1X1 + B2X2 + B3X3.',

      'Nilai p merupakan probabilitas terjadinya outcome, sedangkan p / (1 - p) merupakan odds.',

      'Koefisien regresi logistik dapat diubah menjadi odds ratio menggunakan fungsi eksponensial.',

      'Rumusnya adalah OR = exp(Beta).',

      'Adjusted Odds Ratio atau AOR menggambarkan perbandingan odds setelah memperhitungkan kovariat dalam model.',

      'Odds ratio tidak sama dengan risk ratio atau prevalence ratio, terutama ketika outcome sering ditemukan.',
    ],

    [
      '19. Memahami Adjusted Odds Ratio (AOR)',

      'AOR lebih besar dari 1 menunjukkan odds outcome yang lebih tinggi pada kelompok atau nilai prediktor yang dibandingkan.',

      'AOR sama dengan 1 menunjukkan tidak adanya perbedaan odds berdasarkan estimasi model.',

      'AOR lebih kecil dari 1 menunjukkan odds outcome yang lebih rendah.',

      'Contoh: AOR = 1.50 untuk hubungan caregiving tinggi dengan pola makan tidak sehat.',

      'Interpretasinya adalah kelompok caregiving tinggi memiliki odds pola makan tidak sehat 1.5 kali atau 50% lebih tinggi dibandingkan kelompok caregiving rendah, setelah mempertimbangkan kovariat dalam model.',

      'AOR = 0.70 berarti odds outcome diperkirakan 30% lebih rendah dibandingkan kelompok referensi.',

      'Jangan langsung mengatakan bahwa AOR 1.50 berarti probabilitas atau risiko outcome meningkat sebesar 50%. Odds dan probabilitas merupakan ukuran yang berbeda.',
    ],

    [
      '20. Adjusted Prevalence Ratio (APR)',

      'Prevalence Ratio atau PR membandingkan prevalensi suatu outcome antara kelompok yang berbeda.',

      'Ukuran ini sering relevan dalam penelitian potong lintang atau cross-sectional study.',

      'Contoh: prevalensi pola makan tidak sehat pada kelompok caregiving tinggi adalah 60%, sedangkan pada kelompok caregiving rendah adalah 30%.',

      'Crude PR = 0.60 / 0.30 = 2.00.',

      'Artinya, prevalensi pola makan tidak sehat pada kelompok caregiving tinggi adalah dua kali prevalensi pada kelompok caregiving rendah.',

      'Setelah penyesuaian usia dan kondisi kesehatan, misalkan diperoleh APR sebesar 1.60.',

      'Interpretasinya adalah prevalensi pola makan tidak sehat diperkirakan 60% lebih tinggi pada kelompok caregiving tinggi setelah memperhitungkan kovariat dalam model.',

      'Modified Poisson Regression dengan robust standard error atau Log-binomial Regression dapat digunakan untuk memperkirakan PR dalam kondisi yang sesuai.',

      'Pada penelitian potong lintang, PR menggambarkan perbandingan prevalensi, bukan otomatis perbandingan risiko munculnya kasus baru.',
    ],

    [
      '21. Reference Category (Kategori Referensi)',

      'Kategori referensi adalah kelompok yang digunakan sebagai dasar perbandingan dalam model statistik.',

      'Misalnya, durasi caregiving dibagi menjadi rendah, sedang, dan tinggi.',

      'Jika caregiving rendah digunakan sebagai kategori referensi, model dapat menghasilkan koefisien untuk caregiving sedang dibandingkan rendah dan caregiving tinggi dibandingkan rendah.',

      'Contoh: Beta caregiving sedang = -25 dan Beta caregiving tinggi = -60 menit per minggu.',

      'Artinya, kelompok caregiving sedang memiliki rata-rata aktivitas fisik 25 menit lebih rendah, sedangkan kelompok caregiving tinggi memiliki rata-rata 60 menit lebih rendah dibandingkan kelompok referensi, setelah penyesuaian.',

      'Mengubah kategori referensi akan mengubah bentuk koefisien perbandingan, tetapi tidak mengubah informasi dasar yang terkandung dalam model yang sama.',

      'Kategori referensi harus dipilih secara jelas dan memiliki makna yang sesuai dengan tujuan penelitian.',
    ],

    [
      '22. Model Bertahap (Sequential Adjustment)',

      'Peneliti dapat membangun beberapa model dengan kelompok kovariat yang berbeda untuk menunjukkan bagaimana estimasi berubah setelah penyesuaian.',

      'Crude Model hanya memasukkan exposure utama dan outcome.',

      'Model 1 dapat menyesuaikan karakteristik demografis seperti usia.',

      'Model 2 dapat menambahkan faktor sosial ekonomi seperti pendidikan dan pendapatan.',

      'Model 3 dapat menambahkan faktor kesehatan yang telah ditetapkan sebagai kovariat yang sesuai berdasarkan kerangka penelitian.',

      'Contoh: Beta caregiving pada crude model adalah -30, pada Model 1 adalah -25, pada Model 2 adalah -22, dan pada Model 3 adalah -18.',

      'Perubahan tersebut membantu pembaca memahami bagaimana estimasi berbeda antarspesifikasi model.',

      'Namun, model terakhir tidak otomatis merupakan model terbaik. Penambahan kovariat harus memiliki alasan ilmiah.',

      'Jika jumlah peserta berbeda antar model karena missing data, perubahan estimasi juga dapat disebabkan oleh perubahan komposisi sampel.',
    ],

    [
      '23. P-value dalam Analisis Multivariabel',

      'P-value membantu menilai seberapa sesuai hasil statistik dengan hipotesis nol berdasarkan model dan asumsi yang digunakan.',

      'Dalam regresi linear, hipotesis nol untuk suatu koefisien biasanya menyatakan bahwa Beta = 0.',

      'Dalam regresi logistik, hipotesis nol untuk odds ratio biasanya menyatakan bahwa OR = 1.',

      'Jika Beta caregiving = -18 dan p-value = 0.004, terdapat bukti statistik terhadap hipotesis nol pada tingkat signifikansi 0.05, dengan asumsi model sesuai.',

      'Namun, p-value tidak menunjukkan besar hubungan, kepentingan klinis, probabilitas hipotesis nol benar, atau kepastian hubungan sebab-akibat.',

      'Hasil dengan p-value lebih besar dari 0.05 tidak otomatis membuktikan bahwa hubungan tidak ada.',

      'P-value sebaiknya dibaca bersama koefisien, confidence interval, kualitas data, dan konteks penelitian.',
    ],

    [
      '24. Confidence Interval (CI)',

      'Confidence Interval menggambarkan ketidakpastian estimasi statistik berdasarkan metode dan asumsi yang digunakan.',

      'Contoh hasil regresi linear: Beta = -18 dengan 95% CI dari -30 sampai -6 menit per minggu.',

      'Estimasi utama menunjukkan aktivitas fisik 18 menit lebih rendah per tambahan satu jam caregiving per hari.',

      'Interval tersebut menunjukkan rentang nilai parameter yang relatif kompatibel dengan data dan model pada tingkat kepercayaan yang digunakan.',

      'Untuk koefisien regresi linear, nilai nol merupakan nilai yang menunjukkan tidak adanya perbedaan linear.',

      'Untuk ukuran rasio seperti OR dan PR, nilai satu merupakan nilai yang menunjukkan tidak adanya perbedaan rasio.',

      'Confidence interval yang lebih lebar menunjukkan ketidakpastian estimasi yang lebih besar.',

      'Confidence interval tidak mencakup seluruh kemungkinan bias seperti confounding yang tidak terukur atau kesalahan pengukuran.',
    ],

    [
      '25. Multicollinearity (Multikolinearitas)',

      'Multikolinearitas terjadi ketika dua atau lebih prediktor memiliki hubungan linear yang kuat satu sama lain.',

      'Misalnya, berat badan dan BMI dapat memiliki korelasi tinggi karena BMI dihitung menggunakan berat badan dan tinggi badan.',

      'Jika beberapa prediktor memberikan informasi yang hampir sama, model dapat mengalami kesulitan dalam memisahkan kontribusi masing-masing prediktor.',

      'Dampaknya dapat berupa standard error yang besar, confidence interval yang lebar, dan koefisien yang tidak stabil.',

      'Variance Inflation Factor atau VIF merupakan salah satu ukuran untuk memeriksa multikolinearitas.',

      'Rumus VIF adalah 1 / (1 - Rj²), dengan Rj² berasal dari regresi suatu prediktor terhadap prediktor lainnya.',

      'VIF mendekati 1 menunjukkan sedikit inflasi varians akibat hubungan linear dengan prediktor lainnya.',

      'VIF di atas 5 sering digunakan sebagai tanda untuk melakukan pemeriksaan lebih lanjut, sedangkan nilai di atas 10 sering dianggap menunjukkan masalah yang lebih berat. Batas tersebut hanya panduan, bukan aturan mutlak.',

      'Jangan langsung menghapus variabel penting hanya karena VIF tinggi. Pertimbangkan tujuan penelitian, peran variabel, dan cara model dibangun.',
    ],

    [
      '26. Overfitting dan Underfitting',

      'Overfitting terjadi ketika model terlalu menyesuaikan diri terhadap pola khusus atau variasi acak dalam data yang digunakan.',

      'Bayangkan seorang siswa menghafal seluruh jawaban latihan tanpa memahami konsep. Ia dapat memperoleh nilai sempurna pada latihan tersebut, tetapi kesulitan ketika menghadapi soal baru.',

      'Model yang memiliki terlalu banyak parameter dibandingkan jumlah informasi yang tersedia dapat menghasilkan estimasi yang tidak stabil.',

      'Underfitting terjadi ketika model terlalu sederhana sehingga tidak mampu menggambarkan pola penting dalam data.',

      'Contohnya, model hanya memasukkan caregiving dan mengabaikan hubungan nonlinier atau perancu penting yang seharusnya diperhitungkan.',

      'Model yang baik bukan selalu model dengan jumlah variabel paling banyak, melainkan model yang sesuai dengan tujuan, data, dan asumsi penelitian.',

      'Untuk model prediksi, validasi internal seperti cross-validation atau bootstrap dapat membantu menilai overfitting.',
    ],

    [
      '27. Ukuran Sampel dan Jumlah Prediktor',

      'Analisis multivariabel membutuhkan informasi yang cukup untuk memperkirakan seluruh parameter dalam model.',

      'Jumlah prediktor tidak selalu sama dengan jumlah parameter. Variabel kategorik dengan empat kategori biasanya membutuhkan tiga parameter jika menggunakan pengkodean referensi.',

      'Interaction term dan hubungan nonlinier juga dapat menambah jumlah parameter yang harus diperkirakan.',

      'Dalam regresi logistik, jumlah peserta yang mengalami dan tidak mengalami outcome sama-sama penting.',

      'Aturan 10 events per variable sering dikenal sebagai panduan historis, tetapi tidak dapat digunakan sebagai jaminan bahwa ukuran sampel sudah memadai.',

      'Kebutuhan sampel bergantung pada frekuensi outcome, jumlah parameter, besar hubungan, korelasi prediktor, missing data, dan tujuan analisis.',

      'Perencanaan ukuran sampel sebaiknya dilakukan sebelum penelitian dengan metode yang sesuai terhadap model dan estimand yang direncanakan.',
    ],

    [
      '28. Asumsi Regresi Linear',

      'Linearitas berarti hubungan rata-rata outcome dengan prediktor numerik telah dimodelkan menggunakan bentuk fungsi yang sesuai.',

      'Independensi berarti ketergantungan antar pengamatan harus diperhitungkan. Data dari peserta yang sama pada beberapa waktu tidak boleh dianggap otomatis independen.',

      'Homoscedasticity berarti varians error relatif konstan pada berbagai nilai prediksi atau prediktor.',

      'Normalitas error merupakan asumsi yang relevan untuk inferensi klasik tertentu, terutama pada sampel kecil. Outcome tidak harus selalu berdistribusi normal.',

      'Tidak adanya multikolinearitas sempurna diperlukan agar koefisien masing-masing prediktor dapat diestimasi secara terpisah.',

      'Spesifikasi model yang tepat juga penting, termasuk pemilihan variabel, bentuk hubungan, dan interaksi yang relevan.',

      'Pelanggaran asumsi dapat memerlukan transformasi, fungsi nonlinier, robust standard error, atau model statistik alternatif sesuai masalahnya.',
    ],

    [
      '29. Residual Analysis',

      'Residual adalah selisih antara nilai outcome yang diamati dan nilai yang diprediksi oleh model.',

      'Rumus residual adalah Observed Value - Predicted Value.',

      'Misalnya, aktivitas fisik seorang peserta adalah 150 menit per minggu, sedangkan model memprediksi 130 menit.',

      'Residual peserta tersebut adalah 150 - 130 = 20 menit.',

      'Residual Plot membantu memeriksa apakah model meninggalkan pola sistematis yang belum dijelaskan.',

      'Pola residual yang melengkung dapat menunjukkan hubungan nonlinier yang belum dimodelkan.',

      'Pola residual berbentuk corong dapat menunjukkan bahwa varians error berubah pada berbagai nilai prediksi.',

      'Q-Q Plot dapat membantu memeriksa apakah distribusi residual mendekati distribusi normal.',

      'Residual analysis merupakan bagian penting dalam pemeriksaan model, tetapi tidak dapat membuktikan bahwa seluruh asumsi kausal telah terpenuhi.',
    ],

    [
      '30. Outlier, Leverage, dan Influential Observation',

      'Outlier adalah pengamatan yang memiliki nilai tidak biasa dibandingkan pola data lainnya.',

      'Leverage menunjukkan seberapa tidak biasa kombinasi nilai prediktor suatu pengamatan dibandingkan pengamatan lainnya.',

      'Influential Observation adalah pengamatan yang memiliki pengaruh besar terhadap estimasi model.',

      'Cook’s Distance merupakan salah satu ukuran untuk menilai seberapa besar pengaruh suatu pengamatan terhadap model regresi linear.',

      'Tidak semua outlier memiliki pengaruh besar terhadap model, dan tidak semua pengamatan dengan leverage tinggi merupakan kesalahan data.',

      'Peneliti perlu memeriksa sumber data, satuan, dan kemungkinan kesalahan sebelum mengambil keputusan.',

      'Jika pengamatan valid tetapi sangat berpengaruh, analisis sensitivitas dengan dan tanpa pengamatan tersebut dapat membantu memahami kestabilan hasil.',

      'Jangan menghapus pengamatan hanya karena penghapusan tersebut menghasilkan p-value yang lebih kecil.',
    ],

    [
      '31. R-squared dan Adjusted R-squared',

      'R-squared atau R² menggambarkan proporsi variasi outcome dalam sampel yang dapat dijelaskan oleh model regresi linear dengan intercept.',

      'Contoh: R² = 0.40 berarti model menjelaskan sekitar 40% variasi outcome yang diamati dalam sampel.',

      'Sisa variasi tidak dijelaskan oleh model tersebut dan dapat berkaitan dengan faktor lain, kesalahan pengukuran, atau variasi acak.',

      'Adjusted R-squared memberikan penyesuaian terhadap jumlah prediktor dan ukuran sampel.',

      'R² biasa tidak menurun ketika prediktor baru ditambahkan pada regresi linear least squares dengan sampel yang sama, meskipun prediktor tersebut kurang informatif.',

      'Adjusted R² dapat menurun apabila penambahan prediktor tidak memberikan peningkatan kecocokan model yang memadai.',

      'R² tinggi tidak membuktikan hubungan sebab-akibat, sedangkan R² rendah tidak otomatis berarti koefisien exposure utama tidak berguna.',

      'Ukuran kecocokan model harus ditafsirkan berdasarkan tujuan analisis.',
    ],

    [
      '32. Missing Data dalam Analisis Multivariabel',

      'Model multivariabel menggunakan beberapa variabel sehingga kemungkinan peserta memiliki setidaknya satu data hilang dapat meningkat.',

      'Misalnya, penelitian memiliki 200 peserta. Data usia tersedia pada seluruh peserta, data BMI tersedia pada 190 peserta, dan aktivitas fisik tersedia pada 180 peserta.',

      'Jika model membutuhkan seluruh variabel tersebut, jumlah peserta dengan data lengkap mungkin lebih kecil dari 180 karena kehilangan data dapat terjadi pada peserta yang berbeda.',

      'Banyak prosedur regresi SAS secara default tidak memasukkan pengamatan yang memiliki missing pada variabel yang diperlukan.',

      'Peneliti perlu memeriksa jumlah observasi yang benar-benar digunakan dalam setiap model.',

      'Complete Case Analysis, Multiple Imputation, atau metode lainnya dapat dipertimbangkan berdasarkan mekanisme missing dan asumsi penelitian.',

      'Perbedaan hasil antara crude model dan adjusted model dapat dipengaruhi oleh perbedaan peserta yang dianalisis.',

      'Laporkan metode penanganan missing dan jumlah peserta pada setiap model.',
    ],

    [
      '33. Sensitivity Analysis',

      'Sensitivity Analysis atau analisis sensitivitas digunakan untuk menilai apakah kesimpulan penelitian berubah ketika asumsi atau metode analisis yang penting diubah.',

      'Contoh pertama: membandingkan hasil Complete Case Analysis dengan Multiple Imputation.',

      'Contoh kedua: membandingkan model yang menggunakan caregiving sebagai variabel numerik dengan model yang menggunakan kategori caregiving yang memiliki dasar ilmiah.',

      'Contoh ketiga: membandingkan model linear dengan model yang memungkinkan hubungan nonlinier.',

      'Contoh keempat: memeriksa pengaruh pengamatan ekstrem yang valid terhadap estimasi utama.',

      'Jika beberapa analisis memberikan hasil yang relatif serupa, kesimpulan mungkin lebih stabil terhadap pilihan analisis tersebut.',

      'Jika hasil berbeda secara substansial, peneliti harus menjelaskan kemungkinan penyebabnya dan melaporkan ketidakpastian.',

      'Analisis sensitivitas tidak boleh digunakan untuk memilih hasil yang paling signifikan atau paling sesuai dengan harapan peneliti.',
    ],

    [
      '34. Analisis Multivariabel Menggunakan SAS',

      'PROC REG digunakan untuk regresi linear dengan prediktor numerik atau prediktor kategorik yang telah dikodekan secara tepat.',

      'PROC GLM dapat digunakan untuk model linear dengan prediktor numerik dan kategorik.',

      'PROC LOGISTIC digunakan untuk regresi logistik, termasuk model dengan outcome biner.',

      'PROC GENMOD digunakan untuk berbagai generalized linear models, seperti regresi Poisson, Negative Binomial, dan model lainnya.',

      'PROC PHREG digunakan untuk Cox proportional hazards regression dalam analisis survival.',

      'PROC MIXED dan PROC GLIMMIX dapat digunakan untuk berbagai model dengan efek acak atau struktur data berulang.',

      'MODEL digunakan untuk menentukan outcome dan prediktor yang akan dianalisis.',

      'CLASS digunakan untuk mendeklarasikan variabel kategorik pada prosedur yang mendukungnya.',

      'Parameter Estimates menampilkan koefisien regresi, standard error, statistik pengujian, dan p-value.',

      'Peneliti harus memeriksa pengkodean kategori, kategori referensi, outcome yang dimodelkan, jumlah observasi, dan pesan konvergensi sebelum menginterpretasikan hasil.',
    ],

    [
      '35. Cara Melaporkan Hasil Analisis Multivariabel',

      'Jelaskan jenis model statistik yang digunakan dan alasan pemilihannya.',

      'Jelaskan definisi outcome, exposure utama, satuan pengukuran, dan kategori referensi.',

      'Sebutkan seluruh kovariat yang dimasukkan serta alasan ilmiah pemilihannya.',

      'Laporkan jumlah peserta yang digunakan dalam setiap model dan metode penanganan missing data.',

      'Sajikan crude association dan adjusted association jika keduanya relevan dengan tujuan penelitian.',

      'Laporkan koefisien regresi, odds ratio, prevalence ratio, atau ukuran asosiasi lainnya bersama confidence interval.',

      'Sertakan p-value jika sesuai dengan rencana analisis.',

      'Jelaskan pemeriksaan asumsi, interaksi yang relevan, dan analisis sensitivitas.',

      'Gunakan bahasa asosiasi apabila desain dan asumsi penelitian belum cukup mendukung interpretasi kausal.',
    ],

    [
      '36. Kesalahan Umum dalam Analisis Multivariabel',

      'Memasukkan seluruh variabel yang tersedia tanpa mempertimbangkan peran masing-masing variabel.',

      'Memilih kovariat hanya berdasarkan p-value analisis bivariat.',

      'Mengendalikan mediator atau collider tanpa memahami dampaknya terhadap estimand.',

      'Menggunakan terlalu banyak parameter dibandingkan jumlah informasi yang tersedia.',

      'Mengabaikan multikolinearitas, missing data, dan pengamatan yang berpengaruh.',

      'Menggunakan model yang tidak sesuai dengan jenis outcome atau desain penelitian.',

      'Menganggap odds ratio sama dengan risk ratio atau prevalence ratio.',

      'Menginterpretasikan koefisien tanpa menjelaskan satuan dan kategori referensi.',

      'Menganggap model dengan R² tertinggi selalu merupakan model terbaik.',

      'Menganggap adjusted association sebagai bukti hubungan sebab-akibat.',

      'Mengubah model berulang kali hanya untuk memperoleh hasil yang signifikan.',
    ],
  ],

  example: `
    STUDI KASUS

    Association Between Caregiving Time,
    Dietary Habits, and Physical Activity
    Among Older Women.


    1. LATAR BELAKANG

    Seorang peneliti mengumpulkan data dari
    200 wanita lanjut usia.

    Peneliti ingin mengetahui apakah durasi
    merawat anggota keluarga berhubungan
    dengan aktivitas fisik dan kebiasaan makan.


    2. IDENTIFIKASI VARIABEL

    Exposure utama:
    Durasi caregiving (jam per hari).

    Outcome pertama:
    Aktivitas fisik (menit per minggu).

    Outcome kedua:
    Kebiasaan makan tidak sehat (ya atau tidak).

    Kandidat kovariat:
    - Usia
    - Pendidikan
    - Pendapatan
    - Kondisi kesehatan sebelum exposure

    Variabel tersebut perlu dievaluasi
    berdasarkan kerangka penelitian sebelum
    dimasukkan ke dalam model.


    3. ANALISIS DESKRIPTIF

    Total peserta = 200.

    Rata-rata usia = 68.5 tahun.

    Median caregiving = 3 jam per hari.

    Median aktivitas fisik =
    120 menit per minggu.

    Prevalensi pola makan tidak sehat = 40%.


    4. ANALISIS BIVARIAT

    Peneliti menjalankan regresi linear
    sederhana antara caregiving dan
    aktivitas fisik.

    Hasil:

    Crude Beta = -30
    95% CI = -42 sampai -18
    P-value < 0.001

    Interpretasi:

    Setiap tambahan satu jam caregiving
    per hari berhubungan dengan aktivitas
    fisik rata-rata 30 menit per minggu
    lebih rendah.

    Hasil tersebut belum disesuaikan
    terhadap kovariat lainnya.


    5. ANALISIS MULTIVARIABEL

    Model 1:
    Disesuaikan terhadap usia.

    Beta = -25
    95% CI = -37 sampai -13
    P-value < 0.001

    Model 2:
    Disesuaikan terhadap usia,
    pendidikan, dan pendapatan.

    Beta = -22
    95% CI = -34 sampai -10
    P-value < 0.001

    Model 3:
    Disesuaikan terhadap usia,
    pendidikan, pendapatan,
    dan kondisi kesehatan sebelum exposure.

    Beta = -18
    95% CI = -30 sampai -6
    P-value = 0.004

    Untuk menyederhanakan contoh,
    seluruh model diasumsikan menggunakan
    sampel analisis yang sama.


    6. INTERPRETASI MODEL LINEAR

    Setelah memperhitungkan usia,
    pendidikan, pendapatan, dan kondisi
    kesehatan sebelum exposure, setiap
    tambahan satu jam caregiving per hari
    berhubungan dengan aktivitas fisik
    rata-rata 18 menit per minggu
    lebih rendah.

    Confidence interval menunjukkan
    ketidakpastian estimasi tersebut.

    Estimasi berubah dari -30 menjadi -18
    setelah penyesuaian.

    Perubahan tersebut belum membuktikan
    bahwa seluruh perancu telah dikendalikan.


    7. ANALISIS KEBIASAAN MAKAN

    Karena outcome kebiasaan makan
    tidak sehat berbentuk biner,
    peneliti menggunakan regresi logistik.

    Crude Odds Ratio = 1.45
    95% CI = 1.20 sampai 1.75

    Adjusted Odds Ratio = 1.25
    95% CI = 1.05 sampai 1.49
    P-value = 0.012


    8. INTERPRETASI REGRESI LOGISTIK

    Setiap tambahan satu jam caregiving
    per hari berhubungan dengan odds
    pola makan tidak sehat sebesar
    1.25 kali atau 25% lebih tinggi,
    setelah mempertimbangkan kovariat.

    Hal ini tidak berarti probabilitas
    pola makan tidak sehat meningkat
    sebesar 25%.

    Karena desain penelitian adalah
    potong lintang dan outcome cukup umum,
    peneliti juga dapat mempertimbangkan
    prevalence ratio sebagai ukuran
    asosiasi yang lebih mudah dipahami.


    9. PEMERIKSAAN MODEL

    Peneliti memeriksa:

    - Missing data
    - Multikolinearitas
    - Bentuk hubungan prediktor
    - Distribusi residual model linear
    - Homoscedasticity
    - Pengamatan yang berpengaruh
    - Konvergensi model logistik
    - Kecukupan ukuran sampel


    10. KESIMPULAN

    Durasi caregiving yang lebih tinggi
    berasosiasi dengan aktivitas fisik
    yang lebih rendah dan odds pola
    makan tidak sehat yang lebih tinggi,
    setelah penyesuaian terhadap kovariat
    yang ditentukan.

    Namun, karena penelitian bersifat
    observasional dan potong lintang,
    urutan waktu serta hubungan sebab-akibat
    belum dapat dipastikan.

    Residual confounding, reverse causation,
    bias seleksi, dan kesalahan pengukuran
    masih mungkin memengaruhi hasil.

    Seluruh angka dan hasil statistik
    dalam contoh ini merupakan ilustrasi
    untuk tujuan pembelajaran.
  `,

  quiz: {
    question:
      'Analisis awal menunjukkan bahwa setiap tambahan satu jam caregiving berhubungan dengan penurunan aktivitas fisik sebesar 30 menit per minggu. Setelah menyesuaikan usia dan kondisi kesehatan, koefisien berubah menjadi -18 menit. Apa interpretasi yang paling tepat?',

    options: [
      'Setiap tambahan satu jam caregiving berhubungan dengan aktivitas fisik rata-rata 18 menit per minggu lebih rendah setelah memperhitungkan kovariat dalam model',
      'Caregiving pasti menyebabkan penurunan aktivitas fisik sebesar 18 menit',
      'Seluruh faktor perancu telah berhasil dihilangkan',
      'Model multivariabel tidak dapat digunakan karena koefisien berubah',
    ],

    answer:
      'Setiap tambahan satu jam caregiving berhubungan dengan aktivitas fisik rata-rata 18 menit per minggu lebih rendah setelah memperhitungkan kovariat dalam model',

    explanation:
      'Koefisien teradjustasi menggambarkan asosiasi bersyarat pada kovariat yang dimasukkan ke dalam model. Perubahan estimasi menunjukkan bahwa hasil berbeda setelah penyesuaian, tetapi tidak membuktikan bahwa seluruh perancu telah dihilangkan atau bahwa hubungan tersebut bersifat kausal.',
  },

  glossary: [
    [
      'Multivariable Analysis',
      'Analisis yang memodelkan satu outcome menggunakan beberapa prediktor.',
    ],
    [
      'Multivariate Analysis',
      'Analisis yang mempelajari beberapa outcome secara bersamaan.',
    ],
    [
      'Outcome',
      'Variabel hasil yang menjadi fokus penelitian.',
    ],
    [
      'Exposure',
      'Paparan utama yang ingin dipelajari hubungannya dengan outcome.',
    ],
    [
      'Predictor',
      'Variabel yang digunakan untuk menjelaskan atau memprediksi outcome.',
    ],
    [
      'Covariate',
      'Variabel tambahan yang dimasukkan ke dalam model statistik.',
    ],
    [
      'Estimand',
      'Besaran atau hubungan spesifik yang ingin diperkirakan dalam penelitian.',
    ],
    [
      'Crude Association',
      'Hubungan antara exposure dan outcome sebelum penyesuaian kovariat.',
    ],
    [
      'Adjusted Association',
      'Hubungan antara exposure dan outcome setelah memperhitungkan kovariat dalam model.',
    ],
    [
      'Confounding',
      'Distorsi hubungan exposure dan outcome akibat jalur hubungan nonkausal yang melibatkan faktor lain.',
    ],
    [
      'Residual Confounding',
      'Confounding yang masih tersisa setelah penyesuaian statistik.',
    ],
    [
      'Mediator',
      'Variabel yang berada pada jalur sebab-akibat antara exposure dan outcome.',
    ],
    [
      'Collider',
      'Variabel yang dipengaruhi oleh dua variabel lainnya.',
    ],
    [
      'Collider Bias',
      'Bias yang dapat muncul akibat penyesuaian atau seleksi berdasarkan collider.',
    ],
    [
      'Effect Modification',
      'Kondisi ketika besar atau arah hubungan berbeda berdasarkan tingkat variabel lain.',
    ],
    [
      'Interaction',
      'Komponen model statistik yang memungkinkan hubungan suatu prediktor berbeda berdasarkan prediktor lainnya.',
    ],
    [
      'DAG',
      'Diagram berarah tanpa siklus yang menggambarkan asumsi hubungan kausal antarvariabel.',
    ],
    [
      'Regression',
      'Metode statistik untuk memodelkan hubungan outcome dengan satu atau beberapa prediktor.',
    ],
    [
      'Linear Regression',
      'Model regresi yang dapat digunakan untuk memperkirakan rata-rata outcome numerik.',
    ],
    [
      'Logistic Regression',
      'Model regresi yang memodelkan log odds suatu outcome, termasuk outcome biner.',
    ],
    [
      'Poisson Regression',
      'Model regresi yang umum digunakan untuk data jumlah kejadian dan dapat diadaptasi untuk estimasi rasio tertentu.',
    ],
    [
      'Intercept',
      'Nilai outcome yang diperkirakan ketika prediktor numerik bernilai nol dan prediktor kategorik berada pada kategori referensi, pada model linear.',
    ],
    [
      'Regression Coefficient',
      'Parameter yang menggambarkan hubungan prediktor dengan outcome pada skala model.',
    ],
    [
      'Adjusted Odds Ratio',
      'Perbandingan odds outcome setelah memperhitungkan kovariat dalam model.',
    ],
    [
      'Adjusted Prevalence Ratio',
      'Perbandingan prevalensi outcome setelah memperhitungkan kovariat dalam model.',
    ],
    [
      'Reference Category',
      'Kategori yang digunakan sebagai dasar perbandingan dalam model.',
    ],
    [
      'Multicollinearity',
      'Hubungan linear kuat antar prediktor yang dapat menyebabkan estimasi koefisien tidak stabil.',
    ],
    [
      'Variance Inflation Factor',
      'Ukuran inflasi varians koefisien regresi akibat hubungan linear dengan prediktor lainnya.',
    ],
    [
      'Overfitting',
      'Kondisi ketika model terlalu menyesuaikan diri terhadap pola khusus atau variasi acak dalam data.',
    ],
    [
      'Underfitting',
      'Kondisi ketika model terlalu sederhana untuk menggambarkan pola penting dalam data.',
    ],
    [
      'Residual',
      'Selisih antara nilai outcome yang diamati dan nilai yang diprediksi model.',
    ],
    [
      'Homoscedasticity',
      'Kondisi ketika varians error relatif konstan.',
    ],
    [
      'Heteroscedasticity',
      'Kondisi ketika varians error berubah pada berbagai nilai prediktor atau prediksi.',
    ],
    [
      'Leverage',
      'Ukuran ketidakbiasaan kombinasi nilai prediktor suatu pengamatan.',
    ],
    [
      'Cook’s Distance',
      'Ukuran pengaruh suatu pengamatan terhadap estimasi model regresi linear.',
    ],
    [
      'R-squared',
      'Proporsi variasi outcome dalam sampel yang dijelaskan oleh model regresi linear dengan intercept.',
    ],
    [
      'Adjusted R-squared',
      'Ukuran R-squared yang disesuaikan terhadap jumlah prediktor dan ukuran sampel.',
    ],
    [
      'Confidence Interval',
      'Interval yang menggambarkan ketidakpastian estimasi berdasarkan metode dan asumsi statistik.',
    ],
    [
      'Model Specification',
      'Penentuan variabel, bentuk hubungan, interaksi, dan struktur model statistik.',
    ],
    [
      'Sensitivity Analysis',
      'Analisis untuk menilai kestabilan kesimpulan terhadap perubahan metode atau asumsi.',
    ],
  ],

  takeaways: [
    'Analisis multivariabel mempelajari satu outcome dengan beberapa prediktor.',
    'Analisis multivariabel berbeda dari analisis multivariat.',
    'Tentukan pertanyaan penelitian dan estimand sebelum membangun model.',
    'Crude association merupakan hubungan sebelum penyesuaian.',
    'Adjusted association merupakan hubungan setelah memperhitungkan kovariat dalam model.',
    'Tidak semua kovariat merupakan faktor perancu.',
    'Mediator dan collider tidak boleh disesuaikan tanpa mempertimbangkan tujuan penelitian.',
    'DAG membantu merencanakan pemilihan kovariat berdasarkan asumsi kausal.',
    'Regresi linear dapat digunakan untuk outcome numerik dengan model yang sesuai.',
    'Regresi logistik dapat digunakan untuk outcome biner.',
    'Modified Poisson Regression dapat digunakan untuk memperkirakan prevalence ratio.',
    'Odds ratio tidak sama dengan risk ratio atau prevalence ratio.',
    'Koefisien regresi harus diinterpretasikan bersama satuan dan kategori referensi.',
    'P-value tidak menunjukkan besar hubungan atau membuktikan kausalitas.',
    'Multikolinearitas dapat menyebabkan koefisien regresi tidak stabil.',
    'Jumlah parameter harus sesuai dengan informasi yang tersedia dalam sampel.',
    'Pemeriksaan asumsi dan residual merupakan bagian penting dari analisis.',
    'Missing data dapat mengubah jumlah peserta dan hasil model.',
    'Analisis sensitivitas membantu memahami kestabilan kesimpulan.',
    'Adjusted association tidak otomatis membuktikan hubungan sebab-akibat.',
    "Tuliskan variabel, referensi, pengodean paparan, kovariat, N, ukuran efek dan CI; jangan menyamakan model kasar, tersesuaikan dan tren.",
  ],
})