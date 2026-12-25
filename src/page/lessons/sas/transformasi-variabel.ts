
import type { StudyLesson } from '../lessonTypes'

const lesson: StudyLesson = {
  topic: 'Transformasi Variabel',
  englishTitle: 'Variable Transformation',

  introduction:
    'Transformasi variabel adalah proses mengubah atau mengolah variabel yang sudah ada menjadi variabel baru agar lebih sesuai dengan kebutuhan penelitian. Transformasi dapat digunakan untuk mengubah satuan, menghitung indikator kesehatan, membuat kategori, mengubah skala pengukuran, atau memperbaiki bentuk distribusi data. Transformasi harus memiliki tujuan yang jelas dan tidak boleh dilakukan hanya untuk mendapatkan hasil statistik yang diinginkan.',

  objectives: [
    'Memahami pengertian dan tujuan transformasi variabel.',
    'Membuat variabel baru berdasarkan variabel yang sudah ada.',
    'Melakukan konversi satuan dan perhitungan matematis.',
    'Memahami transformasi logaritma dan akar kuadrat.',
    'Memahami standardisasi menggunakan Z-score.',
    'Mengubah variabel kontinu menjadi kategori.',
    'Melakukan recoding variabel.',
    'Menangani missing value dalam proses transformasi.',
    'Memvalidasi hasil transformasi menggunakan prosedur SAS.',
    "Membuat variabel turunan yang mempertahankan nilai asli, kode missing, dan definisi kategori caregiver.",
  ],

  analogy:
    "Seperti mengubah satu minggu menjadi tujuh hari: 14 jam per minggu setara dengan rata-rata 2 jam per hari, tetapi tidak berarti setiap hari persis 2 jam. Mengubah satuan atau membuat kelompok seperti menempel label baru tanpa membuang catatan asli.",

  map: [
    'Periksa data asli',
    'Tentukan tujuan transformasi',
    'Pilih metode transformasi',
    'Buat variabel baru',
    'Tangani missing dan nilai tidak valid',
    'Bandingkan hasil sebelum dan sesudah',
    'Dokumentasikan aturan',
    'Gunakan dalam analisis',
  ],

  formula: `/* Konversi satuan */
height_m = height_cm / 100;

/* Menghitung BMI */
bmi = weight_kg / (height_m ** 2);

/* Transformasi logaritma */
log_x = log(x);

/* Transformasi akar kuadrat */
sqrt_x = sqrt(x);

/* Standardisasi Z-score */
z = (x - mean_x) / sd_x;

/* Pengategorian */
if missing(age) then age_group = .;
else if age < 65 then age_group = 1;
else if age < 75 then age_group = 2;
else age_group = 3;`,

  sections: [
    {
      title: '1. Apa itu Transformasi Variabel?',
      paragraphs: [
        'Transformasi variabel adalah proses membuat representasi baru dari variabel yang sudah tersedia menggunakan rumus matematika atau aturan tertentu.',
        'Data asli mungkin sudah benar, tetapi bentuknya belum tentu sesuai dengan pertanyaan penelitian. Transformasi membantu peneliti memperoleh variabel yang lebih relevan untuk dianalisis.',
      ],
      points: [
        'Mengubah tinggi badan dari sentimeter menjadi meter.',
        'Menghitung BMI dari berat dan tinggi badan.',
        'Mengubah durasi caregiving dari jam menjadi menit.',
        'Menghitung rata-rata asupan makanan selama beberapa hari.',
        'Mengubah usia menjadi kelompok usia.',
        'Mengubah kategori teks menjadi kode numerik.',
        'Mengubah distribusi yang sangat menceng menggunakan logaritma.',
      ],
    },

    {
      title: '2. Membuat Variabel Baru dengan DATA Step',
      paragraphs: [
        'Dalam SAS, transformasi variabel biasanya dilakukan menggunakan DATA Step. Statement SET membaca dataset yang sudah tersedia, kemudian rumus atau kondisi digunakan untuk membuat variabel baru.',
        'Sebaiknya buat dataset dan variabel baru agar data asli tetap tersedia untuk pemeriksaan ulang.',
      ],
      points: [
        'DATA transformed; membuat dataset hasil transformasi.',
        'SET original; membaca dataset sumber.',
        'new_variable = old_variable * 100; membuat variabel baru.',
        'SAS menjalankan aturan tersebut untuk setiap observasi.',
        'Variabel asli tetap tersedia selama tidak dihapus.',
        'Hasil transformasi dapat diperiksa menggunakan PROC PRINT.',
      ],
    },

    {
      title: '3. Konversi Satuan Pengukuran',
      paragraphs: [
        'Konversi satuan mengubah cara menyatakan suatu nilai tanpa mengubah besaran yang diwakilinya.',
        'Dalam penelitian gizi, kesalahan satuan dapat menghasilkan perhitungan yang sangat berbeda dari nilai sebenarnya.',
      ],
      points: [
        'Sentimeter ke meter: height_m = height_cm / 100.',
        'Kilogram ke gram: weight_g = weight_kg * 1000.',
        'Jam ke menit: care_minutes = care_hours * 60.',
        'Menit ke jam: activity_hours = activity_minutes / 60.',
        'Gram ke miligram: nutrient_mg = nutrient_g * 1000.',
        'Kilokalori ke kilojoule: energy_kj = energy_kcal * 4.184.',
        'Pastikan satuan variabel sumber diketahui sebelum melakukan konversi.',
      ],
    },

    {
      title: '4. Membuat Indikator dari Beberapa Variabel',
      paragraphs: [
        'Beberapa indikator kesehatan tidak diukur secara langsung, tetapi dihitung dari dua atau lebih variabel yang tersedia.',
        'Contohnya adalah Body Mass Index (BMI), persentase energi dari protein, dan asupan protein per kilogram berat badan.',
      ],
      points: [
        'BMI = berat badan (kg) / tinggi badan (m) kuadrat.',
        'Protein per kg = protein harian (g) / berat badan (kg).',
        'Energi dari protein = protein (g) * 4 kcal.',
        'Persentase energi protein = energi protein / total energi * 100.',
        'Rata-rata asupan dua hari = (asupan hari pertama + hari kedua) / 2.',
        'Pastikan penyebut lebih besar dari nol.',
        'Periksa missing value pada seluruh variabel sumber.',
        'BMI merupakan indikator antropometri, bukan pengukuran langsung komposisi tubuh.',
      ],
    },

    {
      title: '5. Transformasi Logaritma',
      paragraphs: [
        'Transformasi logaritma mengubah nilai ke skala logaritmik. Transformasi ini sering digunakan ketika distribusi data memiliki ekor panjang ke arah kanan atau hubungan antarvariabel lebih sesuai pada skala log.',
        'Logaritma memperkecil jarak antara nilai-nilai besar sehingga nilai ekstrem yang tinggi menjadi relatif lebih dekat dengan nilai lainnya.',
      ],
      points: [
        'LOG(x) dalam SAS menggunakan logaritma natural dengan basis e.',
        'LOG(1) = 0.',
        'LOG(10) sekitar 2.3026.',
        'LOG(100) sekitar 4.6052.',
        'LOG(1000) sekitar 6.9078.',
        'Logaritma real standar hanya dapat digunakan untuk nilai positif.',
        'Nilai nol dan negatif harus ditangani secara eksplisit.',
        'EXP(log_x) dapat digunakan untuk mengembalikan nilai ke skala asli.',
        'Transformasi log tidak menjamin distribusi menjadi normal.',
        'Penambahan konstanta sebelum log harus memiliki alasan yang jelas karena dapat mengubah interpretasi.',
      ],
    },

    {
      title: '6. Transformasi Akar Kuadrat',
      paragraphs: [
        'Transformasi akar kuadrat mengubah nilai menjadi akar kuadratnya. Transformasi ini dapat membantu mengurangi jarak antara nilai-nilai besar dan terkadang digunakan untuk data hitungan.',
        'Dibandingkan logaritma, akar kuadrat umumnya memberikan kompresi yang lebih ringan terhadap nilai besar.',
      ],
      points: [
        'SQRT(0) = 0.',
        'SQRT(4) = 2.',
        'SQRT(25) = 5.',
        'SQRT(100) = 10.',
        'Akar kuadrat dapat digunakan untuk nilai nol dan positif.',
        'Nilai negatif tidak memiliki akar kuadrat real.',
        'Transformasi ini tidak otomatis membuat data berdistribusi normal.',
        'Untuk data hitungan, model Poisson atau negative binomial dapat lebih sesuai daripada memaksakan transformasi.',
      ],
    },

    {
      title: '7. Standardisasi Menggunakan Z-score',
      paragraphs: [
        'Standardisasi mengubah nilai menjadi ukuran yang menunjukkan seberapa jauh suatu observasi berada dari rata-rata dalam satuan simpangan baku.',
        'Z-score membantu membandingkan posisi relatif nilai dari variabel yang memiliki satuan berbeda, misalnya asupan protein dalam gram dan aktivitas fisik dalam menit.',
      ],
      points: [
        'Rumus Z-score = (nilai - mean) / standard deviation.',
        'Z = 0 berarti nilai sama dengan rata-rata.',
        'Z = 1 berarti nilai berada satu simpangan baku di atas rata-rata.',
        'Z = -1 berarti nilai berada satu simpangan baku di bawah rata-rata.',
        'Z-score tidak memiliki satuan.',
        'Jika menggunakan mean dan SD dari sampel yang sama, hasil standardisasi memiliki mean sekitar 0 dan SD sekitar 1.',
        'Standardisasi tidak dapat dilakukan jika SD = 0.',
        'Standardisasi tidak mengubah distribusi menceng menjadi distribusi normal.',
        'Mean dan SD referensi harus didokumentasikan agar hasil dapat direproduksi.',
      ],
    },

    {
      title: '8. Normalisasi Min-Max',
      paragraphs: [
        'Normalisasi min-max mengubah nilai ke rentang tertentu, biasanya antara 0 dan 1. Metode ini berguna ketika beberapa variabel perlu dibandingkan pada skala numerik yang sama.',
      ],
      points: [
        'Rumus: (nilai - minimum) / (maximum - minimum).',
        'Nilai minimum menjadi 0.',
        'Nilai maksimum menjadi 1.',
        'Nilai di tengah rentang menjadi 0.5.',
        'Normalisasi tidak sama dengan standardisasi Z-score.',
        'Nilai ekstrem dapat memengaruhi hasil normalisasi.',
        'Jika maksimum sama dengan minimum, pembagi menjadi nol.',
        'Data baru di luar rentang referensi dapat menghasilkan nilai kurang dari 0 atau lebih dari 1.',
      ],
    },

    {
      title: '9. Mengubah Variabel Kontinu Menjadi Kategori',
      paragraphs: [
        'Variabel kontinu dapat dikelompokkan menjadi kategori menggunakan batas atau titik potong tertentu. Pengategorian dapat mempermudah penyajian hasil atau mengikuti definisi penelitian.',
        'Namun, pengategorian mengurangi detail informasi karena beberapa nilai berbeda akan dianggap sebagai kelompok yang sama.',
      ],
      points: [
        'Contoh usia: kurang dari 65 tahun, 65–74 tahun, dan 75 tahun ke atas.',
        'Contoh caregiving: kurang dari 3 jam, 3 hingga kurang dari 6 jam, dan 6 jam ke atas.',
        'Batas kategori harus memiliki alasan yang jelas.',
        'Gunakan IF, ELSE IF, dan ELSE untuk membentuk kategori yang saling eksklusif.',
        'Periksa nilai yang tepat berada pada batas kategori.',
        'Tangani missing value sebelum memeriksa kondisi kategori.',
        'Simpan variabel kontinu asli agar informasi tidak hilang.',
        'Batas caregiving tersebut hanya contoh pembelajaran, bukan standar klinis.',
      ],
    },

    {
      title: '10. Recoding Variabel',
      paragraphs: [
        'Recoding adalah proses mengubah kode atau representasi kategori menjadi kode baru tanpa harus mengubah konsep yang diwakilinya.',
        'Recoding sering digunakan untuk menyiapkan variabel kategorik sebelum analisis regresi atau untuk menyatukan kategori yang tidak konsisten.',
      ],
      points: [
        'Yes menjadi 1 dan No menjadi 0.',
        'Active menjadi 1 dan Inactive menjadi 0.',
        'Low menjadi 0 dan High menjadi 1.',
        'UPCASE dapat digunakan untuk menyeragamkan huruf kapital.',
        'STRIP dapat digunakan untuk menghapus spasi di awal dan akhir teks.',
        'Kode yang tidak dikenali sebaiknya ditandai sebagai missing atau diperiksa.',
        'Jangan memberikan makna kuantitatif pada kode kategori tanpa alasan.',
        'Variabel biner 0/1 sering digunakan sebagai indikator dalam regresi.',
      ],
    },

    {
      title: '11. Menangani Missing dan Nilai Tidak Valid',
      paragraphs: [
        'Transformasi dapat menghasilkan missing value baru apabila nilai sumber tidak tersedia atau tidak memenuhi syarat matematika.',
        'Dalam SAS standar, missing numerik memiliki urutan lebih rendah daripada angka biasa. Oleh karena itu, missing perlu diperiksa sebelum membuat kategori berdasarkan batas numerik.',
      ],
      points: [
        'Periksa missing menggunakan fungsi MISSING().',
        'Jangan menghitung logaritma dari nilai nol atau negatif.',
        'Jangan menghitung akar kuadrat dari nilai negatif.',
        'Jangan melakukan pembagian dengan penyebut nol.',
        'Tinggi badan nol atau negatif tidak dapat digunakan untuk menghitung BMI.',
        'Kode khusus seperti 999 harus diperiksa berdasarkan dokumentasi sumber.',
        'Jangan menganggap missing sama dengan nol.',
        'Missing baru akibat transformasi harus diperiksa dan dilaporkan.',
      ],
    },

    {
      title: '12. Memvalidasi Hasil Transformasi',
      paragraphs: [
        'Setelah membuat variabel baru, peneliti perlu memastikan bahwa transformasi menghasilkan nilai yang sesuai dengan aturan yang telah ditentukan.',
        'Validasi dilakukan dengan membandingkan data asli dan hasil transformasi, memeriksa nilai ekstrem, serta memastikan tidak ada observasi yang salah dikategorikan.',
      ],
      points: [
        'PROC PRINT: membandingkan nilai asli dan hasil transformasi.',
        'PROC MEANS: memeriksa mean, SD, minimum, maksimum, dan missing.',
        'PROC FREQ: memeriksa jumlah observasi pada setiap kategori.',
        'PROC SGPLOT: membandingkan bentuk distribusi sebelum dan sesudah transformasi.',
        'PROC CONTENTS: memeriksa variabel baru yang terbentuk.',
        'Periksa nilai tepat pada batas kategori.',
        'Dokumentasikan rumus, satuan, dan alasan transformasi.',
        'Pertahankan dataset asli agar proses dapat diperiksa kembali.',
      ],
    },

    {
      title: '13. Dampak Transformasi terhadap Interpretasi',
      paragraphs: [
        'Transformasi tidak hanya mengubah angka, tetapi juga dapat mengubah cara hasil analisis harus diinterpretasikan.',
        'Sebagai contoh, koefisien regresi dengan outcome yang ditransformasi menggunakan logaritma tidak langsung menunjukkan perubahan dalam satuan asli outcome.',
      ],
      points: [
        'Konversi satuan mengubah besarnya angka, tetapi tidak mengubah besaran fisik.',
        'Z-score menyatakan perubahan dalam satuan simpangan baku.',
        'Log transformation menyatakan nilai pada skala logaritmik.',
        'Pengategorian menghilangkan sebagian informasi numerik.',
        'Rata-rata dari nilai log tidak sama dengan log dari rata-rata nilai asli.',
        'Transformasi harus sesuai dengan tujuan dan asumsi model statistik.',
        'Jangan melakukan transformasi hanya untuk mendapatkan p-value yang signifikan.',
      ],
    },
    {
      "title": "Penerapan tesis S2: satuan dan kategori waktu caregiving",
      "paragraphs": [
        "Tesis Ivo Yuliana menggunakan durasi caregiving dalam jam/minggu, dengan tiga kategori pada Studi 1. Studi 2 memakai empat kategori waktu caregiving orang tua (non, positif <7, 7–<21, ≥21) serta caregiving pasangan biner. Jangan menerapkan definisi yang sama otomatis pada populasi lain.",
        "FAO Dietary Assessment bab 3–4 menekankan satuan, periode dan interpretasi pengukuran. WHO Basic Epidemiology bab 3–4 menekankan definisi operasional serta potensi salah klasifikasi. Transformasi harus berdasarkan rencana analisis dan dicatat."
      ],
      "points": [
        "Gunakan nilai durasi bersih, bukan kode negatif invalid. Bagikan jam/minggu dengan 7 hanya untuk rata-rata harian; nol tetap nol, missing tetap missing.",
        "Pertahankan durasi kontinu untuk analisis dose-response. Kategori tiga tingkat didefinisikan secara eksplisit, bukan hasil membagi data sembarangan.",
        "Jika membuat perbandingan biner high versus non, kategori rendah sengaja dikeluarkan (missing pada variabel turunan), bukan dikodekan sebagai non-caregiver. Jangan menyamakan MET·jam/hari dengan kcal."
      ]
    },
  ],

  example:
    'Seorang peneliti ingin mengetahui hubungan durasi caregiving dengan status gizi lansia. Dataset memiliki berat badan dalam kilogram, tinggi badan dalam sentimeter, asupan protein dalam gram, dan durasi caregiving dalam jam. Peneliti mengubah tinggi badan menjadi meter, menghitung BMI, menghitung protein per kilogram berat badan, serta membuat kelompok caregiving berdasarkan batas yang telah ditentukan. Seluruh variabel asli dipertahankan, kemudian hasil transformasi diperiksa menggunakan PROC PRINT, PROC MEANS, dan PROC FREQ.',

  takeaways: [
    'Transformasi membuat representasi baru dari variabel yang sudah tersedia.',
    'Konversi satuan harus dilakukan dengan rumus yang tepat.',
    'Variabel baru dapat dihitung dari beberapa variabel sumber.',
    'Logaritma dan akar kuadrat dapat mengubah bentuk distribusi.',
    'Z-score menunjukkan posisi relatif terhadap rata-rata.',
    'Normalisasi min-max berbeda dari standardisasi Z-score.',
    'Pengategorian dapat menghilangkan informasi dari variabel kontinu.',
    'Recoding membantu menyiapkan variabel kategorik.',
    'Missing dan nilai tidak valid harus ditangani sebelum transformasi.',
    'Selalu validasi hasil dan pertahankan data asli.',
    "Transformasi yang transparan mempertahankan data asal serta mendokumentasikan unit, ambang dan alasan pengecualian.",
  ],

  quiz: {
    question:
      'Mengapa peneliti sebaiknya mempertahankan variabel kontinu asli setelah membuat kategori?',
    options: [
      'Karena pengategorian dapat menghilangkan informasi dan hasil bergantung pada titik potong',
      'Karena SAS tidak dapat menganalisis variabel kategorik',
      'Karena kategori selalu menghasilkan missing value',
      'Karena transformasi selalu membuat data menjadi salah',
    ],
    answer:
      'Karena pengategorian dapat menghilangkan informasi dan hasil bergantung pada titik potong',
    explanation:
      'Variabel kontinu menyimpan informasi yang lebih terperinci. Dengan mempertahankan variabel asli, peneliti dapat memeriksa ulang kategori dan menggunakan metode analisis lain jika diperlukan.',
  },

  glossary: [
    {
      term: 'Variable Transformation',
      definition:
        'Proses mengubah representasi variabel menggunakan rumus atau aturan tertentu.',
    },
    {
      term: 'Derived Variable',
      definition:
        'Variabel baru yang dihitung dari satu atau lebih variabel sumber.',
    },
    {
      term: 'Unit Conversion',
      definition:
        'Proses mengubah satuan pengukuran tanpa mengubah besaran yang diwakilinya.',
    },
    {
      term: 'Log Transformation',
      definition:
        'Transformasi nilai menggunakan fungsi logaritma.',
    },
    {
      term: 'Square Root Transformation',
      definition:
        'Transformasi nilai menggunakan fungsi akar kuadrat.',
    },
    {
      term: 'Standardization',
      definition:
        'Proses menyatakan nilai relatif terhadap mean dan simpangan baku.',
    },
    {
      term: 'Z-score',
      definition:
        'Jarak suatu nilai dari rata-rata dalam satuan simpangan baku.',
    },
    {
      term: 'Min-Max Normalization',
      definition:
        'Transformasi yang mengubah nilai berdasarkan rentang minimum dan maksimum.',
    },
    {
      term: 'Categorization',
      definition:
        'Proses mengelompokkan nilai ke dalam kategori tertentu.',
    },
    {
      term: 'Cut-off Point',
      definition:
        'Batas nilai yang digunakan untuk menentukan kategori.',
    },
    {
      term: 'Recoding',
      definition:
        'Proses mengubah kode atau representasi kategori menjadi kode baru.',
    },
    {
      term: 'Dummy Variable',
      definition:
        'Variabel indikator, biasanya berkode 0 dan 1, yang mewakili suatu kategori.',
    },
    {
      term: 'Back Transformation',
      definition:
        'Proses mengembalikan nilai hasil transformasi ke skala asal.',
    },
    {
      term: 'Validation',
      definition:
        'Proses memastikan bahwa hasil pengolahan data sesuai dengan aturan yang ditentukan.',
    },
  ],

  sasLabs: [
    {
      id: 'transformation-derived-variables',
      title: 'Lab 1 — Konversi Satuan dan Variabel Turunan',
      description:
        'Menghitung BMI, durasi caregiving dalam menit, protein per kilogram berat badan, dan persentase energi dari protein.',

      initialCode: `data elderly;
  input id weight_kg height_cm protein energy care_hours;
  datalines;
1 60 160 60 1800 2
2 70 170 70 2000 4
3 50 150 50 1600 6
4 80 175 80 2200 8
5 65 165 65 1900 3
;
run;

data transformed;
  set elderly;

  height_m = height_cm / 100;
  care_minutes = care_hours * 60;

  bmi = weight_kg / (height_m ** 2);
  protein_per_kg = protein / weight_kg;

  protein_energy = protein * 4;
  protein_percent = protein_energy / energy * 100;
run;

proc print data=transformed;
run;

proc contents data=transformed varnum;
run;

proc means data=transformed
  n mean min max maxdec=4;
  var bmi protein_per_kg protein_percent care_minutes;
run;`,

      codeExplanations: [
        {
          code: 'set elderly;',
          explanation:
            'Membaca dataset sumber tanpa harus mengetik ulang data.',
        },
        {
          code: 'height_m = height_cm / 100;',
          explanation:
            'Mengubah tinggi badan dari sentimeter menjadi meter.',
        },
        {
          code: 'bmi = weight_kg / (height_m ** 2);',
          explanation:
            'Menghitung BMI dari berat badan dan tinggi badan.',
        },
        {
          code: 'protein_per_kg = protein / weight_kg;',
          explanation:
            'Menghitung asupan protein relatif terhadap berat badan.',
        },
        {
          code: 'protein_percent = protein_energy / energy * 100;',
          explanation:
            'Menghitung persentase total energi yang berasal dari protein.',
        },
      ],

      interpretation: [
        'Dataset asli memiliki 6 variabel.',
        'Dataset hasil transformasi memiliki 12 variabel.',
        'Peserta pertama memiliki tinggi badan 1.6 meter.',
        'BMI peserta pertama adalah 23.4375 kg/m2.',
        'Caregiving selama 2 jam menjadi 120 menit.',
        'Seluruh peserta memiliki protein_per_kg sebesar 1.',
        'Persentase energi protein peserta pertama sekitar 13.3333%.',
        'Dataset asli tetap tersedia.',
      ],

      exercises: [
        {
          title: 'Konversi Energi',
          instruction:
            'Tambahkan variabel energy_kj dengan mengalikan ENERGY dengan 4.184.',
          expectedResult:
            'Energi peserta pertama menjadi 7531.2 kilojoule.',
        },
        {
          title: 'Mengubah Berat Badan',
          instruction:
            'Ubah berat badan peserta pertama menjadi 70 kg.',
          expectedResult:
            'BMI menjadi sekitar 27.3438 dan protein_per_kg menjadi sekitar 0.8571.',
        },
        {
          title: 'Menghitung Durasi Mingguan',
          instruction:
            'Buat variabel care_weekly = care_hours * 7.',
          expectedResult:
            'Durasi caregiving mingguan peserta pertama menjadi 14 jam, dengan asumsi durasi harian tetap.',
        },
      ],
    },

    {
      id: 'transformation-log-sqrt',
      title: 'Lab 2 — Logarithm dan Square Root Transformation',
      description:
        'Membandingkan nilai asli dengan hasil transformasi logaritma dan akar kuadrat.',

      initialCode: `data original;
  input id biomarker;
  datalines;
1 1
2 4
3 10
4 25
5 100
6 400
7 1000
;
run;

data transformed;
  set original;

  log_biomarker = log(biomarker);
  sqrt_biomarker = sqrt(biomarker);
  original_again = exp(log_biomarker);
run;

proc print data=transformed;
run;

proc means data=transformed
  n mean median std min max
  skewness kurtosis maxdec=4;
  var biomarker log_biomarker sqrt_biomarker;
run;

proc sgplot data=transformed;
  histogram biomarker / nbins=5;
run;

proc sgplot data=transformed;
  histogram log_biomarker / nbins=5;
run;

proc sgplot data=transformed;
  histogram sqrt_biomarker / nbins=5;
run;`,

      codeExplanations: [
        {
          code: 'log_biomarker = log(biomarker);',
          explanation:
            'Mengubah biomarker ke skala logaritma natural.',
        },
        {
          code: 'sqrt_biomarker = sqrt(biomarker);',
          explanation:
            'Menghitung akar kuadrat setiap nilai biomarker.',
        },
        {
          code: 'original_again = exp(log_biomarker);',
          explanation:
            'Mengembalikan nilai logaritma ke skala asli.',
        },
        {
          code: 'skewness kurtosis',
          explanation:
            'Membantu membandingkan karakteristik distribusi.',
        },
        {
          code: 'histogram log_biomarker / nbins=5;',
          explanation:
            'Menampilkan distribusi setelah transformasi logaritma.',
        },
      ],

      interpretation: [
        'Nilai asli memiliki rentang dari 1 hingga 1000.',
        'Nilai logaritma memiliki rentang sekitar 0 hingga 6.9078.',
        'Nilai akar kuadrat memiliki rentang sekitar 1 hingga 31.6228.',
        'Transformasi logaritma memperkecil jarak relatif antara nilai-nilai besar.',
        'EXP mengembalikan nilai logaritma ke nilai asli dengan kemungkinan perbedaan pembulatan yang sangat kecil.',
        'Skewness dapat dibandingkan untuk melihat perubahan bentuk distribusi.',
        'Transformasi tidak menjamin distribusi menjadi normal.',
      ],

      exercises: [
        {
          title: 'Menambahkan Nilai Ekstrem',
          instruction:
            'Ubah nilai biomarker terakhir dari 1000 menjadi 10000.',
          expectedResult:
            'Nilai logaritma terakhir menjadi sekitar 9.2103, sedangkan akar kuadratnya menjadi 100.',
        },
        {
          title: 'Membandingkan Distribusi',
          instruction:
            'Bandingkan skewness dari BIOMARKER, LOG_BIOMARKER, dan SQRT_BIOMARKER.',
          expectedResult:
            'Ketiga variabel dapat memiliki tingkat kemencengan yang berbeda.',
        },
        {
          title: 'Memahami Back Transformation',
          instruction:
            'Bandingkan BIOMARKER dengan ORIGINAL_AGAIN.',
          expectedResult:
            'Keduanya memiliki nilai yang sama hingga batas presisi numerik.',
        },
      ],
    },

    {
      id: 'transformation-standardization',
      title: 'Lab 3 — Z-score dan Min-Max Normalization',
      description:
        'Mengubah variabel ke skala standar dan membandingkan posisi relatif setiap observasi.',

      initialCode: `data elderly;
  input id protein;
  datalines;
1 40
2 50
3 60
4 70
5 80
;
run;

proc means data=elderly
  mean std min max maxdec=6;
  var protein;
run;

data standardized;
  set elderly;

  mean_protein = 60;
  sd_protein = sqrt(250);

  min_protein = 40;
  max_protein = 80;

  z_protein = (protein - mean_protein) / sd_protein;

  normalized = (protein - min_protein) /
               (max_protein - min_protein);
run;

proc print data=standardized;
  var id protein z_protein normalized;
run;

proc means data=standardized
  n mean std min max maxdec=4;
  var protein z_protein normalized;
run;

proc sgplot data=standardized;
  scatter x=protein y=z_protein;
run;`,

      codeExplanations: [
        {
          code: 'mean_protein = 60;',
          explanation:
            'Menggunakan rata-rata dari dataset contoh.',
        },
        {
          code: 'sd_protein = sqrt(250);',
          explanation:
            'Menggunakan simpangan baku sampel sebesar sekitar 15.8114.',
        },
        {
          code: 'z_protein = (protein - mean_protein) / sd_protein;',
          explanation:
            'Menghitung posisi relatif nilai terhadap rata-rata.',
        },
        {
          code: 'normalized = (protein - min_protein) / (max_protein - min_protein);',
          explanation:
            'Mengubah nilai protein ke rentang 0 hingga 1.',
        },
      ],

      interpretation: [
        'Protein memiliki mean 60 dan SD sekitar 15.8114.',
        'Protein 40 memiliki Z-score sekitar -1.2649.',
        'Protein 50 memiliki Z-score sekitar -0.6325.',
        'Protein 60 memiliki Z-score 0.',
        'Protein 70 memiliki Z-score sekitar 0.6325.',
        'Protein 80 memiliki Z-score sekitar 1.2649.',
        'Variabel Z_PROTEIN memiliki mean sekitar 0 dan SD sekitar 1.',
        'NORMALIZED memiliki nilai minimum 0 dan maksimum 1.',
      ],

      exercises: [
        {
          title: 'Memeriksa Posisi Relatif',
          instruction:
            'Identifikasi peserta dengan Z-score negatif dan positif.',
          expectedResult:
            'Peserta 1 dan 2 memiliki Z-score negatif, sedangkan peserta 4 dan 5 memiliki Z-score positif.',
        },
        {
          title: 'Menggunakan Referensi Berbeda',
          instruction:
            'Ubah MEAN_PROTEIN menjadi 50 tanpa mengubah SD_PROTEIN.',
          expectedResult:
            'Protein 50 memiliki Z-score 0, tetapi mean Z-score seluruh dataset tidak lagi 0.',
        },
        {
          title: 'Mengubah Rentang Normalisasi',
          instruction:
            'Kalikan rumus NORMALIZED dengan 100.',
          expectedResult:
            'Nilai normalisasi menjadi 0, 25, 50, 75, dan 100.',
        },
      ],
    },

    {
      id: 'transformation-categorization',
      title: 'Lab 4 — Mengubah Variabel Kontinu Menjadi Kategori',
      description:
        'Membuat kelompok usia dan caregiving serta memeriksa nilai pada titik potong.',

      initialCode: `data elderly;
  input id age care_hours protein;
  datalines;
1 64 2 60
2 65 3 70
3 70 4 65
4 74 5 55
5 75 6 50
6 80 8 45
7 . . 60
;
run;

data categorized;
  set elderly;

  if missing(age) then age_group = .;
  else if age < 65 then age_group = 1;
  else if age < 75 then age_group = 2;
  else age_group = 3;

  if missing(care_hours) then care_group = .;
  else if care_hours < 3 then care_group = 1;
  else if care_hours < 6 then care_group = 2;
  else care_group = 3;
run;

proc print data=categorized;
run;

proc freq data=categorized;
  tables age_group / missing;
run;

proc freq data=categorized;
  tables care_group / missing;
run;

proc means data=categorized
  n mean std nway;
  class care_group;
  var protein;
run;`,

      codeExplanations: [
        {
          code: 'if missing(age) then age_group = .;',
          explanation:
            'Mencegah usia yang hilang masuk ke kategori usia tertentu.',
        },
        {
          code: 'else if age < 65 then age_group = 1;',
          explanation:
            'Mengelompokkan usia kurang dari 65 tahun.',
        },
        {
          code: 'else if age < 75 then age_group = 2;',
          explanation:
            'Mengelompokkan usia 65 hingga kurang dari 75 tahun.',
        },
        {
          code: 'else care_group = 3;',
          explanation:
            'Mengelompokkan durasi caregiving 6 jam atau lebih.',
        },
        {
          code: 'tables care_group / missing;',
          explanation:
            'Memeriksa frekuensi kategori termasuk missing value.',
        },
      ],

      interpretation: [
        'AGE_GROUP 1 berarti usia kurang dari 65 tahun.',
        'AGE_GROUP 2 berarti usia 65 hingga kurang dari 75 tahun.',
        'AGE_GROUP 3 berarti usia 75 tahun atau lebih.',
        'CARE_GROUP 1 berarti caregiving kurang dari 3 jam.',
        'CARE_GROUP 2 berarti caregiving 3 hingga kurang dari 6 jam.',
        'CARE_GROUP 3 berarti caregiving 6 jam atau lebih.',
        'Nilai tepat 65 masuk ke AGE_GROUP 2.',
        'Nilai tepat 75 masuk ke AGE_GROUP 3.',
        'Missing value tidak dimasukkan ke kategori valid.',
        'Kedua variabel kategori memiliki frekuensi 1, 3, 2, dan 1 missing.',
        'Rata-rata protein kelompok caregiving 1, 2, dan 3 masing-masing adalah 60, sekitar 63.33, dan 47.5 gram.',
      ],

      exercises: [
        {
          title: 'Memeriksa Titik Potong',
          instruction:
            'Ubah usia peserta pertama dari 64 menjadi 65.',
          expectedResult:
            'Peserta pertama berpindah dari AGE_GROUP 1 ke AGE_GROUP 2.',
        },
        {
          title: 'Mengubah Batas Caregiving',
          instruction:
            'Ubah batas kategori caregiving tertinggi dari 6 menjadi 5 jam.',
          expectedResult:
            'Peserta dengan caregiving 5 jam berpindah ke CARE_GROUP 3.',
        },
        {
          title: 'Memeriksa Missing Value',
          instruction:
            'Ubah usia peserta terakhir dari missing menjadi 80.',
          expectedResult:
            'Peserta terakhir masuk ke AGE_GROUP 3.',
        },
      ],
    },

    {
      id: 'transformation-recoding',
      title: 'Lab 5 — Recoding dan Variabel Biner',
      description:
        'Menyeragamkan kategori teks dan mengubahnya menjadi kode numerik 0 dan 1.',

      initialCode: `data elderly;
  length activity $12 smoking $12;
  input id activity $ smoking $;
  datalines;
1 Active Yes
2 active No
3 ACTIVE no
4 Inactive YES
5 inactive No
6 Unknown Unknown
;
run;

data recoded;
  set elderly;

  activity_clean = upcase(strip(activity));
  smoking_clean = upcase(strip(smoking));

  if activity_clean = 'ACTIVE' then active_binary = 1;
  else if activity_clean = 'INACTIVE' then active_binary = 0;
  else active_binary = .;

  if smoking_clean = 'YES' then smoking_binary = 1;
  else if smoking_clean = 'NO' then smoking_binary = 0;
  else smoking_binary = .;
run;

proc print data=recoded;
run;

proc freq data=recoded;
  tables activity;
run;

proc freq data=recoded;
  tables activity_clean;
run;

proc freq data=recoded;
  tables active_binary / missing;
run;

proc freq data=recoded;
  tables smoking_binary / missing;
run;

proc means data=recoded n nmiss mean;
  var active_binary smoking_binary;
run;`,

      codeExplanations: [
        {
          code: 'upcase(strip(activity))',
          explanation:
            'Menyeragamkan huruf kapital dan menghapus spasi di awal serta akhir.',
        },
        {
          code: "if activity_clean = 'ACTIVE' then active_binary = 1;",
          explanation:
            'Memberikan kode 1 untuk peserta aktif.',
        },
        {
          code: "else if activity_clean = 'INACTIVE' then active_binary = 0;",
          explanation:
            'Memberikan kode 0 untuk peserta tidak aktif.',
        },
        {
          code: 'else active_binary = .;',
          explanation:
            'Kategori yang tidak dikenali tidak dipaksa masuk ke kategori aktif atau tidak aktif.',
        },
      ],

      interpretation: [
        'Active, active, dan ACTIVE menjadi kategori ACTIVE yang sama.',
        'Inactive dan inactive menjadi kategori INACTIVE yang sama.',
        'ACTIVE_BINARY memiliki tiga nilai 1, dua nilai 0, dan satu missing.',
        'SMOKING_BINARY memiliki dua nilai 1, tiga nilai 0, dan satu missing.',
        'Mean ACTIVE_BINARY adalah 0.6.',
        'Mean SMOKING_BINARY adalah 0.4.',
        'Mean variabel biner 0/1 menunjukkan proporsi nilai 1 di antara observasi yang valid.',
        'Proporsi peserta aktif adalah 60% dari peserta dengan status aktivitas yang diketahui.',
      ],

      exercises: [
        {
          title: 'Menambahkan Peserta Aktif',
          instruction:
            'Tambahkan peserta 7 dengan kategori Active dan No.',
          expectedResult:
            'Proporsi peserta aktif di antara data valid menjadi 4/6 atau sekitar 66.67%.',
        },
        {
          title: 'Mengubah Definisi Outcome',
          instruction:
            'Buat INACTIVE_BINARY dengan kode 1 untuk INACTIVE dan 0 untuk ACTIVE.',
          expectedResult:
            'Mean INACTIVE_BINARY pada dataset asli menjadi 0.4.',
        },
        {
          title: 'Menangani Kategori Unknown',
          instruction:
            'Ubah kategori Unknown pada ACTIVITY menjadi Inactive.',
          expectedResult:
            'ACTIVE_BINARY tidak lagi memiliki missing dan proporsi aktif menjadi 50%.',
        },
      ],
    },

    {
      id: 'transformation-invalid-values',
      title: 'Lab 6 — Transformasi Aman dan Validasi Data',
      description:
        'Mencegah perhitungan logaritma, akar kuadrat, dan pembagian menggunakan nilai yang tidak valid.',

      initialCode: `data raw_data;
  input id biomarker weight_kg height_cm protein;
  datalines;
1 100 60 160 60
2 0 70 170 70
3 -10 50 150 50
4 . 80 0 80
5 25 0 165 65
6 50 65 . 55
;
run;

data validated;
  set raw_data;

  log_biomarker = .;
  sqrt_biomarker = .;
  bmi = .;
  protein_per_kg = .;

  if missing(biomarker) = 0 and biomarker > 0 then
    log_biomarker = log(biomarker);

  if missing(biomarker) = 0 and biomarker >= 0 then
    sqrt_biomarker = sqrt(biomarker);

  if missing(height_cm) = 0 and
     missing(weight_kg) = 0 and
     height_cm > 0 and weight_kg > 0 then
    bmi = weight_kg / ((height_cm / 100) ** 2);

  if missing(protein) = 0 and
     missing(weight_kg) = 0 and weight_kg > 0 then
    protein_per_kg = protein / weight_kg;
run;

proc print data=validated;
run;

proc means data=validated
  n nmiss min max mean maxdec=4;
  var biomarker log_biomarker sqrt_biomarker
      bmi protein_per_kg;
run;`,

      codeExplanations: [
        {
          code: 'log_biomarker = .;',
          explanation:
            'Menetapkan missing sebagai nilai awal sebelum memeriksa syarat transformasi.',
        },
        {
          code: 'missing(biomarker) = 0 and biomarker > 0',
          explanation:
            'Memastikan biomarker tersedia dan positif sebelum menghitung logaritma.',
        },
        {
          code: 'biomarker >= 0',
          explanation:
            'Mengizinkan nol untuk transformasi akar kuadrat.',
        },
        {
          code: 'height_cm > 0 and weight_kg > 0',
          explanation:
            'Mencegah perhitungan BMI dari tinggi atau berat badan yang tidak valid.',
        },
        {
          code: 'weight_kg > 0',
          explanation:
            'Mencegah pembagian dengan nol pada protein per kilogram.',
        },
      ],

      interpretation: [
        'BIOMARKER memiliki 5 nilai valid dan 1 missing.',
        'LOG_BIOMARKER memiliki 3 nilai valid dan 3 missing.',
        'SQRT_BIOMARKER memiliki 4 nilai valid dan 2 missing.',
        'BMI memiliki 3 nilai valid dan 3 missing.',
        'PROTEIN_PER_KG memiliki 5 nilai valid dan 1 missing.',
        'Logaritma tidak dihitung untuk nilai nol, negatif, atau missing.',
        'Akar kuadrat dapat dihitung untuk nilai nol.',
        'BMI tidak dihitung jika tinggi atau berat badan tidak valid.',
        'Missing baru muncul karena aturan transformasi, bukan karena data asli dihapus.',
      ],

      exercises: [
        {
          title: 'Memperbaiki Tinggi Badan',
          instruction:
            'Ubah tinggi badan peserta 4 dari 0 menjadi 175.',
          expectedResult:
            'BMI peserta 4 menjadi sekitar 26.1224 dan jumlah BMI valid menjadi 4.',
        },
        {
          title: 'Memperbaiki Berat Badan',
          instruction:
            'Ubah berat badan peserta 5 dari 0 menjadi 65.',
          expectedResult:
            'PROTEIN_PER_KG peserta 5 menjadi 1.',
        },
        {
          title: 'Mengamati Domain Logaritma',
          instruction:
            'Ubah biomarker peserta 2 dari 0 menjadi 1.',
          expectedResult:
            'LOG_BIOMARKER peserta 2 menjadi 0 dan jumlah nilai logaritma valid bertambah satu.',
        },
      ],
    },
    {
      "id": "phd-caregiver-transform",
      "title": "Lab tesis: konversi jam dan kategori caregiving",
      "description": "Turunkan rata-rata jam sehari serta variabel biner untuk kontrast high versus non.",
      "initialCode": "/* Data sintetis; bukan data individu tesis. */\ndata care_raw;\n  input id age care_hours_week activity_mets_h_day skip_breakfast;\n  datalines;\n1 62 0 33 0\n2 65 0 35 0\n3 68 0 34 1\n4 71 0 36 0\n5 74 0 37 1\n6 63 2 35 0\n7 66 3 32 1\n8 69 4 36 0\n9 72 5 34 1\n10 75 6 37 0\n11 64 7 35 1\n12 67 10 38 1\n13 70 14 36 0\n14 73 21 40 1\n15 76 28 39 0\n16 67 . 35 0\n17 69 -2 36 1\n18 72 10 . 0\n19 74 0 37 2\n3 68 0 34 1\n;\nrun;\n\n/* ID 3 adalah duplikat identik yang sudah diaudit pada latihan. */\nproc sort data=care_raw out=care_unique nodupkey;\n  by id;\nrun;\n\ndata care_clean;\n  set care_unique;\n  flag_bad_care = 0;\n  flag_bad_skip = 0;\n  if care_hours_week ne . and care_hours_week < 0 then flag_bad_care = 1;\n  if flag_bad_care = 1 then care_hours_week = .;\n  if skip_breakfast ne . and skip_breakfast ne 0 and skip_breakfast ne 1 then flag_bad_skip = 1;\n  if flag_bad_skip = 1 then skip_breakfast = .;\n  care_group = .;\n  if care_hours_week = . then care_group = .;\n  else if care_hours_week < 0 then care_group = .;\n  else if care_hours_week = 0 then care_group = 0;\n  else if care_hours_week < 7 then care_group = 1;\n  else care_group = 2;\nrun;\n\ndata care_transform;\n  set care_clean;\n  care_hours_day_avg=care_hours_week/7;\n  care_high_vs_non=.;\n  if care_group=0 then care_high_vs_non=0;\n  else if care_group=2 then care_high_vs_non=1;\nrun;\nproc print data=care_transform;\n  var id care_hours_week care_hours_day_avg care_group care_high_vs_non;\nrun;\nproc freq data=care_transform;\n  tables care_group care_high_vs_non / missing;\nrun;",
      "codeExplanations": [
        {
          "code": "care_hours_day_avg=care_hours_week/7;",
          "explanation": "Konversi ke rata-rata harian; missing aritmetika SAS tetap missing."
        },
        {
          "code": "care_high_vs_non=.;",
          "explanation": "Mulai dengan missing untuk kategori yang tidak masuk kontrast."
        },
        {
          "code": "IF care_group=0 ... ELSE IF care_group=2 ...",
          "explanation": "Hanya non-caregiver=0 dan high=1; kategori rendah tidak digabung."
        },
        {
          "code": "TABLES ... / MISSING;",
          "explanation": "Audit seluruh kategori dan missing."
        }
      ],
      "interpretation": [
        "ID 15: 28 jam/minggu → 4 jam/hari rata-rata; ID 11: 7 → 1; non-caregiver 0 → 0.",
        "care_high_vs_non: 0=6 orang, 1=6 orang, missing=7 orang (5 caregiving rendah, 2 kelompok missing). Total 19.",
        "Nilai jam asli tetap tersimpan pada care_raw; care_clean menyimpan hasil audit. Variabel baru memiliki definisi berbeda dari care_group."
      ],
      "exercises": [
        {
          "title": "Cek batas",
          "instruction": "Periksa ID 11, care_hours_week=7.",
          "expectedResult": "Termasuk kategori 2 (≥7), care_high_vs_non=1."
        },
        {
          "title": "Cek missing",
          "instruction": "Periksa ID 16 dan 17.",
          "expectedResult": "Durasi bersih missing, hasil konversi dan kategori biner juga missing."
        },
        {
          "title": "Definisikan studi 2",
          "instruction": "Tulis aturan kategori orang tua empat tingkat.",
          "expectedResult": "0, positif <7, 7–<21, ≥21; missing sebagai missing, tidak otomatis digunakan pada Studi 1."
        }
      ]
    },
  ],
}

export default lesson
