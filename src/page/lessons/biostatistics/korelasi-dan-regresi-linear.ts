
import type { StudyLesson } from '../lessonTypes'

// Pengayaan: Ivo Yuliana (2026), Associations of Caregiving Time with Dietary Habits and Lifestyles Among Japanese Adults, tesis S2 Ehime University.
// Angka yang eksplisit dirujuk ke tabel tesis adalah hasil terpublikasi dalam dokumen tersebut; data latihan adalah simulasi, bukan data individual tesis.

const lesson: StudyLesson = {
  topic: 'Korelasi dan Regresi Linear',
  englishTitle: 'Correlation and Linear Regression',

  introduction:
    'Korelasi dan regresi linear merupakan metode statistik yang digunakan untuk mempelajari hubungan antarvariabel numerik. Korelasi membantu mengetahui arah dan kekuatan hubungan linear antara dua variabel, sedangkan regresi linear membantu memperkirakan perubahan rata-rata suatu outcome berdasarkan satu atau beberapa prediktor. Misalnya, peneliti ingin mengetahui apakah semakin lama seseorang melakukan caregiving, semakin sedikit waktu yang tersedia untuk aktivitas fisik. Korelasi dapat merangkum hubungan tersebut, sementara regresi dapat memperkirakan berapa menit aktivitas fisik yang berbeda untuk setiap tambahan satu jam caregiving. Kedua metode tidak secara otomatis membuktikan hubungan sebab-akibat.',

  objectives: [
    'Memahami konsep hubungan antarvariabel numerik.',
    'Membaca dan menafsirkan scatterplot.',
    'Membedakan korelasi positif, negatif, dan mendekati nol.',
    'Memahami koefisien korelasi Pearson.',
    'Membedakan korelasi Pearson dan Spearman.',
    'Memahami persamaan regresi linear.',
    'Menafsirkan intercept dan slope.',
    'Memahami predicted value dan residual.',
    'Memahami prinsip Ordinary Least Squares.',
    'Menafsirkan coefficient of determination atau R-squared.',
    'Memahami asumsi dan diagnostik regresi linear.',
    'Membedakan asosiasi, prediksi, dan hubungan kausal.',
    'Menerapkan korelasi dan regresi dalam penelitian kesehatan dan gizi.',
    "Menghubungkan koefisien regresi, satuan, R², tren kategori, dan interpretasi hasil penelitian caregiving.",
  ],

  analogy:
    "Korelasi seperti melihat seberapa rapat titik mengikuti arah garis. Regresi menggambar garis untuk memperkirakan nilai hasil saat prediktor berubah. Keduanya melihat pola, tetapi mempunyai tujuan berbeda.",

  map: [
    'Tentukan pertanyaan penelitian',
    'Identifikasi variabel numerik',
    'Visualisasikan menggunakan scatterplot',
    'Periksa arah dan bentuk hubungan',
    'Hitung koefisien korelasi',
    'Tentukan outcome dan prediktor',
    'Bangun model regresi linear',
    'Hitung predicted value dan residual',
    'Evaluasi R-squared dan asumsi model',
    'Interpretasikan hasil dalam konteks penelitian',
  ],

  formula:
    'r = Cov(X,Y) / (SD(X) × SD(Y)) | Y = β₀ + β₁X + ε | Ŷ = b₀ + b₁X | Residual = Y − Ŷ | R² = 1 − SSE/SST',

  sections: [
    {
      title: '1. Hubungan antarvariabel',
      paragraphs: [
        'Hubungan antarvariabel terjadi ketika perubahan suatu variabel berkaitan dengan perubahan variabel lainnya.',
        'Misalnya, tinggi badan dapat berkaitan dengan berat badan, waktu tidur dapat berkaitan dengan konsentrasi, dan durasi caregiving dapat berkaitan dengan aktivitas fisik.',
        'Hubungan dapat berbentuk positif, negatif, linear, nonlinear, atau tidak menunjukkan pola yang jelas.',
        'Hubungan statistik tidak secara otomatis menunjukkan bahwa satu variabel menyebabkan perubahan variabel lainnya.',
      ],
    },
    {
      title: '2. Scatterplot',
      paragraphs: [
        'Scatterplot atau diagram pencar merupakan grafik yang menampilkan pasangan nilai dari dua variabel numerik.',
        'Sumbu horizontal biasanya menunjukkan variabel X, sedangkan sumbu vertikal menunjukkan variabel Y.',
        'Setiap titik mewakili satu pasangan pengamatan, misalnya durasi caregiving dan aktivitas fisik dari seorang peserta.',
        'Scatterplot membantu melihat arah hubungan, bentuk hubungan, pencilan, kelompok data, dan perubahan variasi.',
        'Sebelum menghitung korelasi atau regresi, peneliti sebaiknya memeriksa scatterplot agar pola penting tidak tersembunyi oleh satu angka statistik.',
      ],
    },
    {
      title: '3. Korelasi positif',
      paragraphs: [
        'Korelasi positif terjadi ketika nilai X yang lebih tinggi cenderung berkaitan dengan nilai Y yang lebih tinggi.',
        'Contohnya adalah hubungan antara tinggi badan dan berat badan pada kelompok orang dewasa tertentu.',
        'Pada scatterplot, pola titik secara umum bergerak dari kiri bawah menuju kanan atas.',
        'Korelasi positif tidak berarti setiap kenaikan X selalu diikuti kenaikan Y pada setiap individu.',
      ],
    },
    {
      title: '4. Korelasi negatif',
      paragraphs: [
        'Korelasi negatif terjadi ketika nilai X yang lebih tinggi cenderung berkaitan dengan nilai Y yang lebih rendah.',
        'Misalnya, semakin lama waktu yang digunakan untuk caregiving, semakin sedikit waktu yang mungkin tersedia untuk aktivitas fisik.',
        'Pada scatterplot, pola titik secara umum bergerak dari kiri atas menuju kanan bawah.',
        'Korelasi negatif bukan berarti hubungan tersebut buruk. Tanda negatif hanya menunjukkan arah hubungan.',
      ],
    },
    {
      title: '5. Korelasi mendekati nol',
      paragraphs: [
        'Koefisien korelasi Pearson yang mendekati nol menunjukkan bahwa hubungan linear antara dua variabel relatif kecil.',
        'Hal ini tidak membuktikan bahwa kedua variabel sama sekali tidak memiliki hubungan.',
        'Hubungan berbentuk U atau kurva lainnya dapat memiliki korelasi Pearson mendekati nol meskipun terdapat pola yang kuat.',
        'Oleh karena itu, koefisien korelasi perlu ditafsirkan bersama scatterplot.',
      ],
    },
    {
      title: '6. Koefisien korelasi Pearson',
      paragraphs: [
        'Pearson correlation coefficient dilambangkan dengan r untuk sampel dan ρ untuk populasi.',
        'Nilai r berada antara −1 dan +1 ketika kedua variabel memiliki variasi yang tidak nol.',
        'Nilai +1 menunjukkan hubungan linear positif sempurna, sedangkan −1 menunjukkan hubungan linear negatif sempurna.',
        'Nilai yang mendekati nol menunjukkan hubungan linear yang relatif kecil.',
        'Pearson correlation tidak memiliki satuan karena penyebaran kedua variabel telah distandardisasi.',
        'Nilai r yang besar secara absolut tidak membuktikan hubungan sebab-akibat.',
      ],
    },
    {
      title: '7. Kekuatan korelasi',
      paragraphs: [
        'Kekuatan hubungan linear dapat dilihat dari nilai absolut koefisien korelasi.',
        'Sebagai ilustrasi pembelajaran, r = 0,15 menunjukkan pola linear yang relatif kecil, r = 0,50 menunjukkan pola yang lebih jelas, dan r = 0,90 menunjukkan pola linear yang sangat kuat.',
        'Korelasi −0,80 memiliki kekuatan linear yang sama dengan korelasi +0,80, tetapi arahnya berlawanan.',
        'Tidak terdapat batas universal untuk menyatakan korelasi lemah, sedang, atau kuat.',
        'Interpretasi perlu mempertimbangkan bidang penelitian, kualitas pengukuran, rentang data, dan ketidakpastian estimasi.',
      ],
    },
    {
      title: '8. Pearson dan Spearman',
      paragraphs: [
        'Pearson correlation digunakan untuk merangkum hubungan linear antara dua variabel numerik.',
        'Spearman rank correlation menggunakan peringkat nilai untuk merangkum hubungan monoton.',
        'Hubungan monoton berarti Y cenderung terus meningkat atau terus menurun ketika X meningkat, meskipun pola tersebut tidak berbentuk garis lurus.',
        'Spearman dapat digunakan untuk data ordinal atau hubungan monoton yang nonlinear.',
        'Spearman umumnya kurang sensitif terhadap besarnya nilai ekstrem dibandingkan Pearson, tetapi tidak sepenuhnya kebal terhadap pencilan.',
        'Pemilihan metode sebaiknya didasarkan pada pertanyaan penelitian dan bentuk hubungan, bukan hanya hasil uji normalitas.',
      ],
    },
    {
      title: '9. Korelasi bersifat simetris',
      paragraphs: [
        'Korelasi antara X dan Y sama dengan korelasi antara Y dan X.',
        'Jika korelasi antara tinggi badan dan berat badan adalah 0,70, korelasi antara berat badan dan tinggi badan juga 0,70.',
        'Korelasi tidak menentukan variabel independen maupun variabel dependen.',
        'Korelasi sederhana juga tidak memberikan estimasi perubahan outcome dalam satuan aslinya.',
      ],
    },
    {
      title: '10. Apa itu regresi linear?',
      paragraphs: [
        'Regresi linear merupakan metode statistik untuk memodelkan nilai harapan outcome numerik berdasarkan satu atau beberapa prediktor.',
        'Regresi linear sederhana menggunakan satu prediktor.',
        'Regresi linear multivariabel menggunakan dua atau lebih prediktor untuk memodelkan satu outcome.',
        'Regresi dapat digunakan untuk memperkirakan asosiasi, membuat prediksi, atau menjawab pertanyaan penelitian tertentu sesuai desain dan asumsi.',
        'Berbeda dengan korelasi, regresi menetapkan peran outcome dan prediktor secara eksplisit.',
      ],
    },
    {
      title: '11. Persamaan regresi linear',
      paragraphs: [
        'Model regresi linear sederhana dapat dituliskan sebagai Y = β₀ + β₁X + ε.',
        'Y merupakan outcome yang ingin dipelajari.',
        'X merupakan prediktor.',
        'β₀ merupakan intercept populasi.',
        'β₁ merupakan slope atau koefisien regresi populasi.',
        'ε merupakan komponen error yang menggambarkan variasi outcome di sekitar nilai harapan model.',
        'Persamaan yang diperkirakan dari sampel dapat dituliskan sebagai Ŷ = b₀ + b₁X.',
      ],
    },
    {
      title: '12. Intercept',
      paragraphs: [
        'Intercept merupakan nilai outcome yang diprediksi ketika X bernilai nol.',
        'Misalnya, model Ŷ = 50 + 5X memiliki intercept sebesar 50.',
        'Jika X adalah jam belajar, model memprediksi nilai ujian sebesar 50 ketika waktu belajar adalah nol jam.',
        'Intercept tidak selalu memiliki makna praktis, terutama jika nilai X = 0 berada di luar rentang data yang diamati.',
        'Pemusatan prediktor pada nilai yang bermakna dapat membantu membuat interpretasi intercept lebih relevan.',
      ],
    },
    {
      title: '13. Slope atau koefisien regresi',
      paragraphs: [
        'Slope menunjukkan perubahan rata-rata outcome yang diperkirakan untuk setiap kenaikan satu unit prediktor.',
        'Misalnya, persamaan Ŷ = 50 + 5X memiliki slope sebesar 5.',
        'Setiap tambahan satu jam belajar berkaitan dengan kenaikan nilai ujian yang diprediksi sebesar 5 poin.',
        'Slope positif menunjukkan arah hubungan positif, sedangkan slope negatif menunjukkan arah hubungan negatif.',
        'Satuan slope bergantung pada satuan outcome dan prediktor.',
        'Jika outcome diukur dalam menit per minggu dan prediktor dalam jam per hari, slope menunjukkan perbedaan menit per minggu untuk setiap tambahan satu jam per hari.',
      ],
    },
    {
      title: '14. Predicted value',
      paragraphs: [
        'Predicted value merupakan nilai outcome yang diperkirakan oleh model regresi.',
        'Misalnya, model nilai ujian adalah Ŷ = 50 + 5X.',
        'Jika seorang siswa belajar selama 4 jam, predicted value adalah 50 + 5 × 4 = 70.',
        'Prediksi tersebut merupakan estimasi model, bukan jaminan bahwa siswa akan memperoleh nilai tepat 70.',
        'Ketidakpastian prediksi perlu dipertimbangkan ketika model digunakan untuk memperkirakan outcome individu.',
      ],
    },
    {
      title: '15. Residual',
      paragraphs: [
        'Residual adalah selisih antara outcome yang diamati dan outcome yang diprediksi model.',
        'Rumus residual adalah e = Y − Ŷ.',
        'Jika nilai ujian sebenarnya adalah 76 dan model memprediksi 70, residual adalah +6.',
        'Residual positif berarti outcome yang diamati lebih tinggi daripada prediksi.',
        'Residual negatif berarti outcome yang diamati lebih rendah daripada prediksi.',
        'Residual merupakan informasi penting untuk mengevaluasi apakah model linear menggambarkan data dengan memadai.',
      ],
    },
    {
      title: '16. Ordinary Least Squares',
      paragraphs: [
        'Ordinary Least Squares atau OLS merupakan salah satu metode untuk memperkirakan koefisien regresi linear.',
        'OLS memilih intercept dan slope yang meminimalkan jumlah kuadrat residual.',
        'Jumlah kuadrat residual disebut Sum of Squared Errors atau SSE.',
        'Residual dikuadratkan agar residual positif dan negatif tidak saling menghilangkan.',
        'Penggunaan kuadrat juga membuat residual yang besar memiliki pengaruh lebih besar terhadap proses estimasi.',
        'OLS dapat sensitif terhadap pencilan dan pengamatan yang memiliki leverage tinggi.',
      ],
    },
    {
      title: '17. R-squared',
      paragraphs: [
        'R-squared atau coefficient of determination menggambarkan proporsi variasi outcome dalam sampel yang diperhitungkan oleh model dibandingkan model yang hanya menggunakan intercept.',
        'Rumusnya adalah R² = 1 − SSE/SST, ketika SST tidak nol.',
        'Pada regresi OLS dengan intercept, R-squared dalam sampel berada antara 0 dan 1.',
        'Jika R-squared sebesar 0,64, model memperhitungkan sekitar 64% variasi outcome dalam sampel.',
        'R-squared sebesar 0,64 tidak berarti bahwa 64% outcome disebabkan oleh prediktor.',
        'R-squared yang tinggi tidak otomatis menjamin model bebas bias, memiliki prediksi yang baik pada data baru, atau sesuai secara ilmiah.',
      ],
    },
    {
      title: '18. Hubungan korelasi dan R-squared',
      paragraphs: [
        'Pada regresi linear sederhana menggunakan OLS dengan intercept dan pasangan data yang sama, R-squared sama dengan kuadrat korelasi Pearson.',
        'Jika korelasi Pearson adalah 0,80, maka R-squared adalah 0,80² = 0,64.',
        'Jika korelasi Pearson adalah −0,80, R-squared juga sebesar 0,64.',
        'R-squared tidak menunjukkan arah hubungan karena tanda korelasi hilang ketika dikuadratkan.',
        'Hubungan sederhana R² = r² tidak dapat langsung diterapkan pada regresi dengan banyak prediktor menggunakan satu korelasi pasangan variabel.',
      ],
    },
    {
      title: '19. Regresi tidak bersifat simetris',
      paragraphs: [
        'Regresi Y terhadap X dan regresi X terhadap Y merupakan dua model yang berbeda.',
        'Model pertama meminimalkan jumlah kuadrat residual pada variabel Y.',
        'Model kedua meminimalkan jumlah kuadrat residual pada variabel X.',
        'Menukar outcome dan prediktor biasanya menghasilkan slope dan intercept yang berbeda.',
        'Kedua model bukan sekadar kebalikan aljabar satu sama lain, kecuali pada kondisi khusus seperti hubungan linear sempurna.',
        'Penentuan outcome dan prediktor harus mengikuti pertanyaan penelitian.',
      ],
    },
    {
      title: '20. Pengaruh satuan pengukuran',
      paragraphs: [
        'Koefisien regresi bergantung pada satuan variabel yang digunakan.',
        'Misalnya, tambahan satu jam caregiving per hari berkaitan dengan penurunan aktivitas fisik sebesar 15 menit per minggu.',
        'Jika caregiving diukur dalam menit per hari, slope menjadi −15 / 60 = −0,25 menit aktivitas fisik per minggu untuk setiap tambahan satu menit caregiving per hari.',
        'Perubahan satuan tersebut tidak mengubah hubungan substantif yang digambarkan model.',
        'Korelasi Pearson tetap sama ketika satuan diubah melalui transformasi linear dengan faktor skala positif.',
      ],
    },
    {
      title: '21. Regresi linear multivariabel',
      paragraphs: [
        'Regresi linear multivariabel memasukkan beberapa prediktor ke dalam satu model outcome.',
        'Misalnya, aktivitas fisik dapat dimodelkan berdasarkan durasi caregiving, usia, dan status kesehatan.',
        'Koefisien caregiving menggambarkan perbedaan rata-rata aktivitas fisik untuk setiap kenaikan satu unit caregiving dengan prediktor lain dalam model dipertahankan tetap.',
        'Pemilihan kovariat harus didasarkan pada pertanyaan penelitian dan pemahaman hubungan antarvariabel.',
        'Memasukkan semua variabel yang tersedia tidak otomatis menghasilkan estimasi yang lebih valid.',
        'Asosiasi yang telah disesuaikan dengan kovariat belum tentu merupakan efek kausal.',
      ],
    },
    {
      title: '22. Confounding atau perancu',
      paragraphs: [
        'Confounding terjadi ketika hubungan antara paparan dan outcome dipengaruhi oleh struktur hubungan dengan faktor lain sehingga asosiasi yang diamati tidak mencerminkan efek kausal yang ingin diperkirakan.',
        'Misalnya, usia dan kondisi kesehatan sebelum caregiving dapat berkaitan dengan durasi caregiving sekaligus aktivitas fisik.',
        'Korelasi sederhana tidak mengendalikan faktor-faktor tersebut.',
        'Regresi multivariabel dapat membantu melakukan penyesuaian terhadap perancu yang diukur dan dipilih secara tepat.',
        'Namun, penyesuaian regresi tidak otomatis menghilangkan seluruh confounding, terutama jika terdapat perancu yang tidak diukur atau diukur secara tidak akurat.',
      ],
    },
    {
      title: '23. Asumsi regresi linear',
      paragraphs: [
        'Model linear perlu menggambarkan hubungan nilai harapan outcome dengan prediktor secara memadai.',
        'Error memiliki nilai harapan nol bersyarat pada prediktor dalam model yang ditentukan dengan tepat.',
        'Independensi pengamatan atau struktur ketergantungan yang dimodelkan secara tepat diperlukan untuk inferensi yang valid.',
        'Homoscedasticity berarti varians error relatif konstan pada berbagai nilai prediktor.',
        'Normalitas error mendukung inferensi t dan F klasik yang eksak pada sampel kecil, bersama asumsi lainnya.',
        'Data mentah X dan Y tidak harus masing-masing berdistribusi normal.',
        'Pada regresi multivariabel, tidak boleh terdapat multikolinearitas sempurna antar prediktor.',
      ],
    },
    {
      title: '24. Residual plot dan diagnostik model',
      paragraphs: [
        'Residual plot menampilkan residual terhadap predicted value atau prediktor tertentu.',
        'Pola residual yang melengkung dapat menunjukkan bahwa hubungan linear belum menggambarkan data dengan baik.',
        'Pola berbentuk corong dapat menunjukkan heteroscedasticity atau perubahan varians error.',
        'Q-Q plot dapat membantu mengevaluasi kesesuaian distribusi residual terhadap distribusi normal.',
        'Leverage dan Cook’s distance dapat membantu mengidentifikasi pengamatan yang berpotensi berpengaruh terhadap model.',
        'Diagnostik model sebaiknya digunakan bersama pengetahuan substantif, bukan sebagai aturan otomatis untuk menghapus data.',
      ],
    },
    {
      title: '25. Outlier dan influential observation',
      paragraphs: [
        'Outlier merupakan pengamatan yang tidak biasa dibandingkan pola data lainnya.',
        'Pengamatan dengan nilai X yang jauh dari pusat data dapat memiliki leverage tinggi.',
        'Influential observation merupakan pengamatan yang secara nyata memengaruhi hasil estimasi model.',
        'Satu pengamatan ekstrem dapat mengubah korelasi, slope, dan R-squared.',
        'Peneliti perlu memeriksa apakah pengamatan tersebut berasal dari kesalahan pencatatan, karakteristik populasi yang nyata, atau masalah lainnya.',
        'Data tidak boleh dihapus hanya karena penghapusannya menghasilkan p-value yang lebih kecil.',
      ],
    },
    {
      title: '26. Interpolasi dan ekstrapolasi',
      paragraphs: [
        'Interpolasi merupakan penggunaan model untuk memperkirakan outcome pada nilai prediktor yang berada dalam rentang data yang diamati.',
        'Ekstrapolasi merupakan penggunaan model di luar rentang data yang diamati.',
        'Jika penelitian hanya mengamati durasi caregiving antara 0 dan 8 jam per hari, prediksi untuk 20 jam per hari merupakan ekstrapolasi.',
        'Hubungan linear yang terlihat pada rentang tertentu belum tentu tetap berlaku di luar rentang tersebut.',
        'Model bahkan dapat menghasilkan nilai yang tidak masuk akal, seperti durasi aktivitas fisik negatif.',
      ],
    },
    {
      title: '27. Confidence interval koefisien regresi',
      paragraphs: [
        'Koefisien regresi dari sampel memiliki ketidakpastian akibat sampling variability.',
        'Confidence interval membantu menyampaikan presisi estimasi koefisien tersebut.',
        'Misalnya, slope caregiving sebesar −15 dengan 95% CI −25 hingga −5 menit per minggu untuk setiap tambahan satu jam caregiving per hari.',
        'Interval tersebut tidak mencakup nol sehingga menunjukkan bukti terhadap hipotesis slope nol pada pengujian dua sisi yang sesuai.',
        'Peneliti tetap perlu mempertimbangkan besar efek, asumsi model, kemungkinan bias, dan relevansi praktis.',
      ],
    },
    {
      title: '28. Confidence band dan prediction interval',
      paragraphs: [
        'Confidence interval untuk mean response menggambarkan ketidakpastian estimasi rata-rata outcome pada nilai prediktor tertentu.',
        'Prediction interval menggambarkan ketidakpastian prediksi untuk satu pengamatan baru.',
        'Prediction interval umumnya lebih lebar karena mempertimbangkan ketidakpastian estimasi rata-rata sekaligus variasi individu di sekitar rata-rata.',
        'Confidence band pada grafik dapat menggambarkan interval kepercayaan mean response di berbagai nilai prediktor.',
        'Interval pointwise pada setiap nilai prediktor tidak otomatis memiliki cakupan simultan untuk seluruh garis regresi.',
      ],
    },
    {
      title: '29. Korelasi tidak sama dengan kausalitas',
      paragraphs: [
        'Dua variabel dapat memiliki korelasi yang kuat tanpa hubungan sebab-akibat langsung.',
        'Misalnya, penjualan es krim dan penggunaan pendingin ruangan dapat meningkat bersamaan karena cuaca panas.',
        'Hubungan tersebut tidak membuktikan bahwa membeli es krim menyebabkan seseorang menggunakan pendingin ruangan.',
        'Regresi juga tidak otomatis membuktikan kausalitas meskipun menghasilkan koefisien yang signifikan.',
        'Inferensi kausal membutuhkan pertanyaan yang jelas, desain penelitian yang sesuai, urutan waktu, asumsi kausal, dan pengendalian bias yang memadai.',
      ],
    },
    {
      title: '30. Memilih korelasi atau regresi',
      paragraphs: [
        'Gunakan korelasi Pearson jika tujuan utama adalah merangkum arah dan kekuatan hubungan linear antara dua variabel numerik.',
        'Pertimbangkan korelasi Spearman jika tujuan adalah merangkum hubungan monoton berdasarkan peringkat.',
        'Gunakan regresi linear jika ingin memperkirakan perubahan rata-rata outcome numerik berdasarkan prediktor.',
        'Gunakan regresi linear multivariabel jika pertanyaan membutuhkan beberapa prediktor atau penyesuaian kovariat.',
        'Jika outcome berbentuk biner, hitungan, atau waktu hingga kejadian, pertimbangkan model regresi lain yang sesuai.',
        'Pemilihan metode harus mengikuti tujuan penelitian, karakteristik data, dan asumsi analisis.',
      ],
    },
    {
      title: "Studi kasus tesis S2 dan pengembangan S3",
      paragraphs: [
        "Tesis Ivo Yuliana (2026) menggunakan regresi linear untuk uji tren kelompok caregiving. Tabel 2 menunjukkan mean total caregiving 35,4; 34,9; 37,1 MET·jam/hari, p tren <0,01. Dokumen tidak memberikan slope jam caregiving kontinu atau r individual dari data mentah. Jangan menghitung koefisien per jam dari selisih tiga mean kategori; kategori bukan jarak jam yang pasti sama.",
        "Contoh simulasi lima responden: x = 0, 7, 14, 21, 28 jam/minggu; y = 32, 36, 33, 39, 40 MET·jam/hari. OLS dengan intercept menghasilkan ŷ = 32,2 + 0,27143x. Tambahan satu jam caregiving per minggu berasosiasi dengan nilai aktivitas terprediksi sekitar 0,271 MET·jam/hari lebih tinggi dalam model simulasi. Pada x=21, prediksi 37,9; residual 39−37,9=1,1. R²=0,722 dan r≈0,850; hubungan R²=r² berlaku untuk OLS sederhana dengan intercept.",
        "Pada contoh simulasi berukuran lima, p-value dua sisi slope ≈0,068; r tinggi saja belum menjamin bukti kuat. Hindari ekstrapolasi melampaui rentang 0–28. Periksa residual, variasi bersyarat dan titik berpengaruh. Pada penelitian nyata, ketidakpastian pengukuran FFQ atau caregiving dapat memengaruhi slope.",
        "Pengembangan S3: bila outcome kontinu, tentukan apakah jam caregiving dimodelkan kontinu, kategori, atau fungsi nonlinier; pilih kovariat sebelum melihat hasil. Bila outcome biner seperti melewatkan sarapan, gunakan model untuk estimand biner yang sesuai. Rujukan: WHO (2006), bab 4, hlm. 75–78; FAO (2018), bab 3.6–3.9; tesis, Statistical analysis.",
      ],
      points: [
        "Latihan SAS: PROC CORR mengestimasi r; PROC REG dengan MODEL activity = care_hours dapat mengestimasi slope pada data simulasi. Periksa prediksi, residual dan R².",
        "Kontras per kategori dan slope kontinu per jam adalah dua estimand berbeda.",
      ],
    },
  ],

  example:
    'Dalam penelitian hipotetis terhadap wanita lanjut usia, peneliti ingin mempelajari hubungan antara durasi caregiving dan aktivitas fisik. Variabel X adalah durasi caregiving dalam jam per hari, sedangkan variabel Y adalah aktivitas fisik dalam menit per minggu. Korelasi Pearson menghasilkan r = −0,60. Hal ini menunjukkan hubungan linear negatif. Regresi linear sederhana menghasilkan persamaan Ŷ = 210 − 15X. Setiap tambahan satu jam caregiving per hari berkaitan dengan rata-rata aktivitas fisik yang diperkirakan 15 menit per minggu lebih rendah. Jika seseorang melakukan caregiving selama 4 jam per hari, model memprediksi aktivitas fisik sebesar 210 − 15 × 4 = 150 menit per minggu. Pada model OLS sederhana dengan intercept, R² = (−0,60)² = 0,36. Artinya, model memperhitungkan 36% variasi aktivitas fisik dalam sampel. Hasil tersebut merupakan ilustrasi asosiasi statistik, bukan bukti bahwa caregiving menyebabkan penurunan aktivitas fisik.',

  takeaways: [
    'Scatterplot membantu memahami pola hubungan sebelum melakukan analisis.',
    'Korelasi Pearson merangkum arah dan kekuatan hubungan linear.',
    'Koefisien korelasi berada antara −1 dan +1.',
    'Korelasi mendekati nol tidak selalu berarti tidak ada hubungan nonlinear.',
    'Korelasi Spearman merangkum hubungan monoton berdasarkan peringkat.',
    'Korelasi bersifat simetris, sedangkan regresi menetapkan outcome dan prediktor.',
    'Intercept merupakan predicted value ketika prediktor bernilai nol.',
    'Slope menunjukkan perubahan rata-rata outcome per satu unit prediktor.',
    'Residual adalah selisih outcome yang diamati dan predicted value.',
    'OLS meminimalkan jumlah kuadrat residual.',
    'R-squared menggambarkan proporsi variasi outcome yang diperhitungkan model.',
    'Pada regresi sederhana OLS dengan intercept, R² = r².',
    'Regresi multivariabel dapat digunakan untuk penyesuaian kovariat.',
    'Pencilan dan leverage dapat memengaruhi hasil analisis.',
    'Normalitas data mentah bukan syarat umum regresi linear.',
    'Ekstrapolasi dapat menghasilkan prediksi yang tidak valid.',
    'Korelasi dan regresi tidak otomatis membuktikan hubungan sebab-akibat.',
    "Interpretasi slope harus menyebut satuan outcome dan prediktor, skala model, ketidakpastian, serta batas kausalitas.",
  ],

  quiz: {
    question:
      'Suatu model regresi menghasilkan persamaan aktivitas fisik = 210 − 15 × caregiving. Aktivitas fisik diukur dalam menit per minggu dan caregiving dalam jam per hari. Apa arti slope −15?',
    options: [
      'Setiap tambahan satu jam caregiving per hari berkaitan dengan rata-rata aktivitas fisik yang diperkirakan 15 menit per minggu lebih rendah.',
      'Setiap peserta pasti kehilangan 15 menit aktivitas fisik.',
      'Korelasi antara caregiving dan aktivitas fisik adalah −15.',
      'Caregiving terbukti menyebabkan penurunan aktivitas fisik.',
    ],
    answer:
      'Setiap tambahan satu jam caregiving per hari berkaitan dengan rata-rata aktivitas fisik yang diperkirakan 15 menit per minggu lebih rendah.',
    explanation:
      'Slope regresi menggambarkan perubahan rata-rata outcome yang diperkirakan untuk setiap kenaikan satu unit prediktor. Koefisien tersebut bukan korelasi, bukan perubahan pasti pada setiap individu, dan tidak otomatis membuktikan hubungan kausal.',
  },

  glossary: [
    {
      term: 'Scatterplot',
      definition:
        'Grafik yang menampilkan pasangan nilai dari dua variabel numerik.',
    },
    {
      term: 'Correlation',
      definition:
        'Ukuran statistik yang merangkum arah dan kekuatan hubungan antarvariabel sesuai metode yang digunakan.',
    },
    {
      term: 'Pearson Correlation',
      definition:
        'Koefisien yang merangkum arah dan kekuatan hubungan linear antara dua variabel.',
    },
    {
      term: 'Spearman Correlation',
      definition:
        'Koefisien korelasi berdasarkan peringkat yang merangkum hubungan monoton.',
    },
    {
      term: 'Covariance',
      definition:
        'Ukuran bagaimana dua variabel cenderung berubah bersama.',
    },
    {
      term: 'Linear Relationship',
      definition:
        'Hubungan yang dapat digambarkan secara memadai menggunakan pola garis lurus.',
    },
    {
      term: 'Monotonic Relationship',
      definition:
        'Hubungan yang secara umum terus meningkat atau terus menurun.',
    },
    {
      term: 'Linear Regression',
      definition:
        'Model statistik yang menghubungkan nilai harapan outcome numerik dengan satu atau beberapa prediktor.',
    },
    {
      term: 'Predictor',
      definition:
        'Variabel yang digunakan untuk memodelkan outcome.',
    },
    {
      term: 'Outcome',
      definition:
        'Variabel hasil yang menjadi sasaran analisis.',
    },
    {
      term: 'Intercept',
      definition:
        'Nilai outcome yang diprediksi ketika seluruh prediktor numerik bernilai nol dan prediktor kategorik berada pada kategori acuan sesuai pengkodean model.',
    },
    {
      term: 'Slope',
      definition:
        'Perubahan rata-rata outcome yang diperkirakan untuk setiap kenaikan satu unit prediktor dalam model linear tanpa interaksi yang relevan.',
    },
    {
      term: 'Predicted Value',
      definition:
        'Nilai outcome yang diperkirakan oleh model.',
    },
    {
      term: 'Residual',
      definition:
        'Selisih antara outcome yang diamati dan nilai yang diprediksi model.',
    },
    {
      term: 'Ordinary Least Squares',
      definition:
        'Metode estimasi regresi yang meminimalkan jumlah kuadrat residual.',
    },
    {
      term: 'SSE',
      definition:
        'Jumlah kuadrat residual dari model regresi.',
    },
    {
      term: 'SST',
      definition:
        'Jumlah kuadrat selisih outcome terhadap rata-ratanya.',
    },
    {
      term: 'R-squared',
      definition:
        'Ukuran proporsi variasi outcome dalam sampel yang diperhitungkan oleh model OLS dengan intercept.',
    },
    {
      term: 'Homoscedasticity',
      definition:
        'Kondisi ketika varians error bersyarat relatif konstan.',
    },
    {
      term: 'Heteroscedasticity',
      definition:
        'Kondisi ketika varians error bersyarat berubah menurut prediktor.',
    },
    {
      term: 'Outlier',
      definition:
        'Pengamatan yang memiliki karakteristik tidak biasa dibandingkan pola data lainnya.',
    },
    {
      term: 'Leverage',
      definition:
        'Ukuran seberapa tidak biasa konfigurasi prediktor suatu pengamatan dalam model regresi.',
    },
    {
      term: 'Influential Observation',
      definition:
        'Pengamatan yang memiliki pengaruh nyata terhadap hasil estimasi model.',
    },
    {
      term: 'Cook’s Distance',
      definition:
        'Ukuran diagnostik pengaruh suatu pengamatan terhadap hasil regresi.',
    },
    {
      term: 'Confounding',
      definition:
        'Distorsi dalam estimasi efek kausal yang berkaitan dengan struktur hubungan antara paparan, outcome, dan faktor lain.',
    },
    {
      term: 'Interpolation',
      definition:
        'Penggunaan model dalam rentang prediktor yang diamati.',
    },
    {
      term: 'Extrapolation',
      definition:
        'Penggunaan model di luar rentang prediktor yang diamati.',
    },
    {
      term: 'Prediction Interval',
      definition:
        'Interval yang menyampaikan ketidakpastian prediksi suatu pengamatan baru.',
    },
  ],
}

export default lesson
