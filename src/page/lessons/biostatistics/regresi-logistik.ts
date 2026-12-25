
import type { StudyLesson } from '../lessonTypes'

// Pengayaan: Ivo Yuliana (2026), Associations of Caregiving Time with Dietary Habits and Lifestyles Among Japanese Adults, tesis S2 Ehime University.
// Angka yang eksplisit dirujuk ke tabel tesis berasal dari dokumen; seluruh data latihan dan usulan S3 bukan hasil penelitian asli.

const lesson: StudyLesson = {
  topic: 'Regresi Logistik',
  englishTitle: 'Logistic Regression',

  introduction:
    'Regresi logistik merupakan metode statistik yang digunakan untuk memodelkan probabilitas suatu kejadian ketika outcome memiliki dua kemungkinan, seperti sakit atau tidak sakit, mengalami malnutrisi atau tidak, serta aktif atau tidak aktif secara fisik. Berbeda dengan regresi linear yang memperkirakan rata-rata outcome numerik, regresi logistik biner memodelkan log-odds suatu kejadian dan mengubahnya menjadi probabilitas antara 0 dan 1. Dalam epidemiologi dan penelitian gizi, regresi logistik sering digunakan untuk mempelajari hubungan antara paparan, karakteristik peserta, dan kemungkinan terjadinya suatu outcome. Interpretasi hasil harus mempertimbangkan odds ratio, probabilitas awal, interval kepercayaan, desain penelitian, dan asumsi model.',

  objectives: [
    'Memahami konsep dasar regresi logistik.',
    'Membedakan regresi linear dan regresi logistik.',
    'Mengidentifikasi outcome biner dan kategori kejadian.',
    'Memahami hubungan antara probabilitas, odds, dan log-odds.',
    'Memahami fungsi sigmoid atau logistic function.',
    'Menghitung probabilitas berdasarkan persamaan regresi logistik.',
    'Menafsirkan intercept dan koefisien regresi logistik.',
    'Menghitung odds ratio dari koefisien regresi.',
    'Membedakan odds ratio, risk ratio, dan risk difference.',
    'Memahami Maximum Likelihood Estimation.',
    'Membedakan regresi logistik sederhana dan berganda.',
    'Memahami crude dan adjusted odds ratio.',
    'Memahami penggunaan classification threshold.',
    'Membaca confusion matrix.',
    'Menghitung accuracy, sensitivity, specificity, dan precision.',
    'Memahami ROC curve dan Area Under the Curve.',
    'Membedakan diskriminasi dan kalibrasi model.',
    'Memahami asumsi dan keterbatasan regresi logistik.',
    'Mengenali separation, multikolinearitas, dan overfitting.',
    'Menafsirkan hasil regresi logistik dalam penelitian epidemiologi dan gizi.',
    "Menghitung odds ratio dari model biner simulasi dan membedakan POR, PR, serta risk ratio dalam penelitian S2/S3.",
  ],

  analogy:
    "Bayangkan memprediksi apakah seorang siswa lulus atau tidak. Prediksinya berupa peluang 0–100 persen, bukan nilai bebas tanpa batas. Regresi logistik memodelkan log-odds agar prediksi tetap berada antara nol dan satu.",

  map: [
    'Tentukan pertanyaan penelitian',
    'Identifikasi outcome biner',
    'Tentukan kategori event dan reference',
    'Identifikasi prediktor',
    'Pahami probabilitas dan odds',
    'Ubah odds menjadi log-odds',
    'Estimasi koefisien menggunakan likelihood',
    'Gunakan fungsi sigmoid',
    'Hitung probabilitas outcome',
    'Interpretasikan odds ratio',
    'Periksa asumsi dan kestabilan model',
    'Evaluasi diskriminasi dan kalibrasi',
    'Laporkan hasil dan keterbatasan',
  ],

  formula:
    'Odds = p/(1 − p) | Logit(p) = ln[p/(1 − p)] | η = β₀ + β₁X₁ + … + βₖXₖ | p = 1/(1 + exp(−η)) | OR = exp(β)',

  sections: [
    {
      title: '1. Apa itu regresi logistik?',
      paragraphs: [
        'Regresi logistik merupakan metode statistik untuk memodelkan probabilitas suatu outcome kategorik.',
        'Bentuk yang paling umum adalah binary logistic regression, yaitu regresi logistik untuk outcome dengan dua kategori.',
        'Contohnya adalah mengalami diabetes atau tidak, mengalami malnutrisi atau tidak, dan memenuhi rekomendasi aktivitas fisik atau tidak.',
        'Model menghasilkan probabilitas suatu kejadian berdasarkan informasi prediktor.',
        'Regresi logistik dapat digunakan untuk mendeskripsikan asosiasi, memperkirakan probabilitas, atau membangun model prediksi.',
        'Tujuan analisis harus ditentukan sebelum memilih prediktor dan mengevaluasi model.',
      ],
    },
    {
      title: '2. Regresi linear dan regresi logistik',
      paragraphs: [
        'Regresi linear biasanya digunakan untuk outcome numerik seperti berat badan, tekanan darah, atau asupan energi.',
        'Regresi logistik biner digunakan untuk outcome dengan dua kemungkinan.',
        'Regresi linear menghasilkan prediksi numerik yang secara matematis tidak dibatasi antara nol dan satu.',
        'Regresi logistik menggunakan fungsi sigmoid sehingga probabilitas prediksi berada antara nol dan satu.',
        'Regresi linear umumnya menggunakan Ordinary Least Squares untuk mengestimasi koefisien.',
        'Regresi logistik umumnya menggunakan Maximum Likelihood Estimation.',
        'Koefisien regresi linear menggambarkan perubahan rata-rata outcome, sedangkan koefisien logistik menggambarkan perubahan log-odds.',
      ],
    },
    {
      title: '3. Outcome biner dan pengodean data',
      paragraphs: [
        'Outcome biner memiliki dua kategori yang saling eksklusif.',
        'Kategori tersebut sering dikodekan menggunakan angka 0 dan 1.',
        'Angka 1 biasanya menunjukkan kejadian yang ingin dimodelkan atau event.',
        'Angka 0 menunjukkan kategori pembanding atau non-event.',
        'Misalnya, aktivitas fisik tidak mencukupi dapat dikodekan 1 dan aktivitas fisik mencukupi dikodekan 0.',
        'Pengodean outcome menentukan arah interpretasi koefisien dan odds ratio.',
        'Jika kategori event dibalik, tanda koefisien berubah dan odds ratio menjadi kebalikannya.',
        'Karena itu, selalu periksa kategori outcome yang dimodelkan oleh perangkat lunak statistik.',
      ],
    },
    {
      title: '4. Probabilitas',
      paragraphs: [
        'Probabilitas menunjukkan kemungkinan suatu kejadian terjadi.',
        'Probabilitas memiliki rentang dari nol sampai satu.',
        'Probabilitas 0,20 berarti peluang kejadian sebesar 20 persen menurut model.',
        'Probabilitas 0,75 berarti peluang kejadian sebesar 75 persen.',
        'Probabilitas tidak terjadinya kejadian adalah 1 − p.',
        'Jika probabilitas mengalami malnutrisi adalah 0,20, probabilitas tidak mengalami malnutrisi adalah 0,80.',
        'Probabilitas prediksi merupakan estimasi berdasarkan model, bukan jaminan outcome setiap individu.',
      ],
    },
    {
      title: '5. Odds',
      paragraphs: [
        'Odds membandingkan probabilitas suatu kejadian dengan probabilitas kejadian tersebut tidak terjadi.',
        'Rumus odds adalah p/(1 − p).',
        'Jika probabilitas suatu kejadian adalah 0,20, odds adalah 0,20/0,80 = 0,25.',
        'Odds 0,25 berarti terdapat perbandingan satu kejadian terhadap empat non-kejadian.',
        'Jika probabilitas adalah 0,50, odds adalah 1.',
        'Jika probabilitas adalah 0,80, odds adalah 4.',
        'Berbeda dengan probabilitas, odds dapat lebih besar daripada satu.',
        'Odds tidak boleh langsung dibaca sebagai persentase probabilitas.',
      ],
    },
    {
      title: '6. Mengubah odds menjadi probabilitas',
      paragraphs: [
        'Odds dapat dikembalikan menjadi probabilitas menggunakan rumus p = odds/(1 + odds).',
        'Jika odds adalah 2, probabilitas adalah 2/(1 + 2) = 0,667.',
        'Jika odds adalah 4, probabilitas adalah 4/(1 + 4) = 0,80.',
        'Odds sebesar 2 bukan berarti probabilitas sebesar 200 persen.',
        'Transformasi ini penting ketika menafsirkan hasil odds ratio dan prediksi regresi logistik.',
      ],
    },
    {
      title: '7. Log-odds atau logit',
      paragraphs: [
        'Log-odds merupakan logaritma natural dari odds.',
        'Rumusnya adalah logit(p) = ln[p/(1 − p)].',
        'Probabilitas antara nol dan satu menghasilkan log-odds yang dapat bernilai negatif, nol, atau positif.',
        'Jika probabilitas adalah 0,50, odds adalah 1 dan log-odds adalah 0.',
        'Jika probabilitas adalah 0,20, odds adalah 0,25 dan log-odds sekitar −1,386.',
        'Jika probabilitas adalah 0,80, odds adalah 4 dan log-odds sekitar 1,386.',
        'Transformasi logit memungkinkan model menggunakan kombinasi linear prediktor tanpa menghasilkan probabilitas di luar rentang yang mungkin.',
        'Probabilitas tepat nol dan satu memiliki logit yang tidak terbatas.',
      ],
    },
    {
      title: '8. Sigmoid function atau logistic function',
      paragraphs: [
        'Fungsi sigmoid mengubah nilai linear predictor menjadi probabilitas.',
        'Rumus sigmoid adalah p = 1/(1 + exp(−η)).',
        'Simbol η atau eta merupakan linear predictor.',
        'Jika η = 0, probabilitas adalah 0,50.',
        'Jika η = 2, probabilitas sekitar 0,881.',
        'Jika η = −2, probabilitas sekitar 0,119.',
        'Semakin besar η, semakin dekat probabilitas dengan satu.',
        'Semakin kecil η, semakin dekat probabilitas dengan nol.',
        'Kurva sigmoid memiliki bentuk seperti huruf S.',
      ],
    },
    {
      title: '9. Persamaan regresi logistik sederhana',
      paragraphs: [
        'Regresi logistik sederhana menggunakan satu prediktor.',
        'Persamaannya adalah logit(p) = β₀ + β₁X.',
        'β₀ merupakan intersep pada skala log-odds.',
        'β₁ merupakan koefisien perubahan log-odds per unit prediktor.',
        'Linear predictor dihitung terlebih dahulu menggunakan η = β₀ + β₁X.',
        'Probabilitas kemudian dihitung menggunakan fungsi sigmoid.',
        'Hubungan linear terjadi pada skala logit, bukan pada skala probabilitas.',
      ],
    },
    {
      title: '10. Menghitung probabilitas secara manual',
      paragraphs: [
        'Misalkan model regresi logistik adalah logit(p) = −2 + 0,5X.',
        'Jika X = 4, linear predictor adalah −2 + 0,5 × 4 = 0.',
        'Probabilitasnya adalah 1/(1 + exp(0)) = 0,50.',
        'Jika X = 6, linear predictor adalah 1.',
        'Probabilitasnya adalah 1/(1 + exp(−1)) atau sekitar 0,731.',
        'Jika X = 2, linear predictor adalah −1 dan probabilitas sekitar 0,269.',
        'Perubahan satu unit X menghasilkan perubahan log-odds yang konstan, tetapi perubahan probabilitasnya tidak konstan.',
      ],
    },
    {
      title: '11. Intercept pada regresi logistik',
      paragraphs: [
        'Intersep merupakan log-odds outcome ketika prediktor numerik bernilai nol dan prediktor kategorik berada pada kategori referensi.',
        'Jika intersep adalah −2, odds pada kondisi referensi adalah exp(−2) atau sekitar 0,135.',
        'Probabilitas pada kondisi tersebut adalah sekitar 0,119.',
        'Intersep tidak langsung menunjukkan probabilitas outcome.',
        'Intersep dapat memiliki interpretasi terbatas jika nilai nol prediktor tidak relevan atau berada di luar rentang data.',
        'Centering prediktor dapat membantu membuat kondisi referensi lebih bermakna.',
      ],
    },
    {
      title: '12. Koefisien regresi logistik',
      paragraphs: [
        'Koefisien regresi menunjukkan perubahan log-odds untuk setiap kenaikan satu unit prediktor pada model linear aditif.',
        'Koefisien positif menunjukkan peningkatan odds event.',
        'Koefisien negatif menunjukkan penurunan odds event.',
        'Koefisien nol menunjukkan tidak adanya perubahan odds menurut komponen linear tersebut.',
        'Koefisien logistik tidak langsung menunjukkan perubahan probabilitas.',
        'Eksponensial koefisien digunakan untuk memperoleh odds ratio.',
        'Interpretasi harus menyebutkan kategori event, satuan prediktor, dan kovariat yang dipertahankan tetap.',
      ],
    },
    {
      title: '13. Odds ratio dari koefisien regresi',
      paragraphs: [
        'Odds ratio dapat dihitung menggunakan OR = exp(β).',
        'Jika β = 0, OR = 1.',
        'Jika β = 0,693, OR sekitar 2.',
        'Jika β = −0,693, OR sekitar 0,5.',
        'OR lebih besar daripada satu menunjukkan odds event yang lebih tinggi.',
        'OR lebih kecil daripada satu menunjukkan odds event yang lebih rendah.',
        'OR sama dengan satu menunjukkan odds yang sama untuk perbandingan tersebut.',
        'Pada model tanpa interaksi yang relevan, OR merupakan pengali odds untuk setiap kenaikan satu unit prediktor.',
      ],
    },
    {
      title: '14. Menafsirkan odds ratio dengan benar',
      paragraphs: [
        'OR sebesar 1,5 berarti odds event diperkirakan 1,5 kali dibandingkan kondisi pembanding.',
        'Hal tersebut dapat dinyatakan sebagai odds yang lebih tinggi sebesar 50 persen.',
        'OR sebesar 0,7 berarti odds event diperkirakan 30 persen lebih rendah.',
        'Persentase perubahan odds dihitung sebagai (OR − 1) × 100 persen.',
        'Perubahan odds tidak sama dengan perubahan probabilitas atau risiko.',
        'OR sebesar 2 tidak selalu berarti probabilitas event menjadi dua kali lebih besar.',
        'Pada penelitian potong lintang, OR umumnya menggambarkan prevalence odds ratio, bukan rasio risiko kejadian baru.',
      ],
    },
    {
      title: '15. Odds ratio dan risk ratio',
      paragraphs: [
        'Risk ratio membandingkan probabilitas kejadian selama periode tertentu antara dua kelompok.',
        'Odds ratio membandingkan odds kejadian antara dua kelompok.',
        'Misalkan probabilitas kejadian pada kelompok A adalah 0,40 dan kelompok B adalah 0,20.',
        'Risk ratio A terhadap B adalah 0,40/0,20 = 2.',
        'Odds kelompok A adalah 0,40/0,60 atau sekitar 0,667.',
        'Odds kelompok B adalah 0,20/0,80 = 0,25.',
        'Odds ratio adalah 0,667/0,25 atau sekitar 2,667.',
        'Ketika outcome cukup umum, OR dapat berada lebih jauh dari satu daripada RR untuk perbandingan probabilitas yang sama.',
        'Untuk outcome langka pada kedua kelompok, OR dapat mendekati RR.',
        'Pemilihan ukuran asosiasi harus mengikuti desain dan estimand penelitian.',
      ],
    },
    {
      title: '16. Probabilitas awal dan perubahan probabilitas',
      paragraphs: [
        'Odds ratio yang sama dapat menghasilkan perubahan probabilitas yang berbeda.',
        'Misalkan OR adalah 2 dan probabilitas awal adalah 0,10.',
        'Probabilitas setelah perubahan odds menjadi sekitar 0,182.',
        'Jika probabilitas awal adalah 0,50, probabilitas setelah perubahan odds menjadi sekitar 0,667.',
        'Jika probabilitas awal adalah 0,90, probabilitas setelah perubahan odds menjadi sekitar 0,947.',
        'Perubahan probabilitas masing-masing sekitar 8,2, 16,7, dan 4,7 poin persentase.',
        'Karena itu, OR perlu dipertimbangkan bersama probabilitas awal untuk memahami besarnya perbedaan absolut.',
      ],
    },
    {
      title: '17. Perubahan lebih dari satu unit prediktor',
      paragraphs: [
        'OR = exp(β) biasanya berlaku untuk kenaikan satu unit prediktor.',
        'Untuk kenaikan ΔX unit pada model logit linear tanpa interaksi yang relevan, OR dapat dihitung sebagai exp(β × ΔX).',
        'Jika OR per satu jam caregiving adalah 1,2, OR untuk tambahan tiga jam adalah 1,2³ atau 1,728.',
        'Hal tersebut berarti odds event diperkirakan sekitar 72,8 persen lebih tinggi.',
        'Interpretasi ini bergantung pada kesesuaian hubungan linear pada skala logit.',
        'Perubahan satuan prediktor dapat digunakan untuk menghasilkan perbandingan yang lebih bermakna secara ilmiah.',
      ],
    },
    {
      title: '18. Maximum Likelihood Estimation',
      paragraphs: [
        'Maximum Likelihood Estimation atau MLE merupakan metode umum untuk mengestimasi koefisien regresi logistik.',
        'Model memberikan probabilitas prediksi untuk setiap peserta.',
        'Jika peserta mengalami event, kontribusi likelihood adalah probabilitas event yang diprediksi.',
        'Jika peserta tidak mengalami event, kontribusinya adalah satu dikurangi probabilitas event.',
        'Untuk pengamatan Bernoulli independen, likelihood merupakan perkalian kontribusi seluruh peserta.',
        'MLE mencari koefisien yang memaksimalkan likelihood data yang diamati.',
        'Dalam praktiknya, komputer sering memaksimalkan log-likelihood karena lebih stabil secara numerik.',
        'Proses estimasi biasanya menggunakan algoritma iteratif.',
      ],
    },
    {
      title: '19. Log loss atau binary cross-entropy',
      paragraphs: [
        'Log loss mengukur kualitas probabilitas prediksi untuk outcome biner.',
        'Rumus rata-ratanya adalah −Σ[y ln(p) + (1 − y) ln(1 − p)]/n.',
        'Jika outcome aktual adalah 1 dan probabilitas prediksi adalah 0,90, kontribusi loss relatif kecil.',
        'Jika outcome aktual adalah 1 tetapi probabilitas prediksi hanya 0,01, kontribusi loss menjadi besar.',
        'Log loss memberikan penalti besar terhadap prediksi yang sangat yakin tetapi salah.',
        'Meminimalkan total negative log-likelihood setara dengan memaksimalkan likelihood pada model Bernoulli independen tanpa penalti.',
        'Log loss mengevaluasi probabilitas, bukan hanya kategori hasil klasifikasi.',
      ],
    },
    {
      title: '20. Multiple logistic regression',
      paragraphs: [
        'Regresi logistik berganda menggunakan dua atau lebih prediktor.',
        'Persamaannya adalah logit(p) = β₀ + β₁X₁ + β₂X₂ + ... + βₖXₖ.',
        'Setiap koefisien menunjukkan hubungan bersyarat pada prediktor lain dalam model.',
        'Misalnya, outcome aktivitas fisik tidak mencukupi dapat dimodelkan menggunakan caregiving time, usia, dan kondisi kesehatan.',
        'Eksponensial koefisien caregiving memberikan adjusted odds ratio sesuai model.',
        'Penyesuaian terhadap kovariat tidak otomatis menghilangkan seluruh bias atau membuktikan sebab-akibat.',
      ],
    },
    {
      title: '21. Crude dan adjusted odds ratio',
      paragraphs: [
        'Crude odds ratio menggambarkan perbandingan odds tanpa penyesuaian terhadap kovariat tambahan.',
        'Adjusted odds ratio menggambarkan perbandingan odds bersyarat pada kovariat yang dimasukkan ke model.',
        'Misalkan crude OR caregiving adalah 2,0 dan adjusted OR setelah mempertimbangkan usia serta kesehatan adalah 1,5.',
        'Perubahan tersebut tidak otomatis membuktikan bahwa usia dan kesehatan merupakan perancu.',
        'Odds ratio memiliki sifat non-collapsibility, sehingga OR marginal dan OR bersyarat dapat berbeda meskipun tidak terdapat confounding.',
        'Pemilihan kovariat harus didasarkan pada pertanyaan penelitian, desain, dan pemahaman struktur hubungan antarvariabel.',
      ],
    },
    {
      title: '22. Prediktor kategorik dan kategori referensi',
      paragraphs: [
        'Regresi logistik dapat menggunakan prediktor numerik dan kategorik.',
        'Prediktor kategorik dapat dimasukkan menggunakan dummy variables atau pengodean indikator.',
        'Misalkan caregiving rendah dikodekan 0 dan caregiving tinggi dikodekan 1.',
        'Jika koefisien kelompok tinggi adalah 0,693, OR kelompok tinggi terhadap kelompok rendah sekitar 2.',
        'Kategori rendah menjadi kategori referensi.',
        'Prediktor nominal dengan tiga kategori umumnya memerlukan dua indikator jika model memiliki intersep.',
        'Kategori referensi harus dilaporkan agar hasil dapat ditafsirkan dengan benar.',
      ],
    },
    {
      title: '23. Interaction dan effect modification',
      paragraphs: [
        'Interaksi memungkinkan hubungan suatu prediktor dengan log-odds berbeda menurut nilai prediktor lain.',
        'Misalkan logit(p) = β₀ + β₁X + β₂Z + β₃XZ.',
        'OR untuk kenaikan satu unit X pada nilai Z tertentu adalah exp(β₁ + β₃Z).',
        'Sebagai contoh, hubungan caregiving dengan aktivitas fisik tidak mencukupi mungkin berbeda menurut kondisi kesehatan.',
        'Interaksi pada skala odds ratio tidak selalu sama dengan interaksi pada skala risk difference.',
        'Prediksi probabilitas pada beberapa kondisi dapat membantu memperjelas interpretasi interaksi.',
      ],
    },
    {
      title: '24. Marginal effects',
      paragraphs: [
        'Marginal effect menggambarkan perubahan probabilitas prediksi yang berkaitan dengan perubahan prediktor.',
        'Untuk prediktor kontinu pada model logit linear aditif, turunan probabilitas terhadap prediktor adalah β × p × (1 − p).',
        'Besarnya perubahan lokal bergantung pada probabilitas prediksi.',
        'Untuk perubahan diskret, peneliti dapat menghitung selisih probabilitas sebelum dan sesudah perubahan prediktor.',
        'Average marginal effect dapat diperoleh dengan merata-ratakan efek marginal pada peserta.',
        'Perubahan probabilitas dapat lebih mudah dipahami daripada perubahan log-odds.',
        'Interpretasi kausal tetap membutuhkan desain dan asumsi tambahan.',
      ],
    },
    {
      title: '25. Classification threshold',
      paragraphs: [
        'Regresi logistik menghasilkan probabilitas, bukan secara langsung keputusan kategori.',
        'Classification threshold digunakan ketika probabilitas perlu diubah menjadi prediksi kategori.',
        'Jika threshold adalah 0,50, peserta dengan probabilitas minimal 0,50 diklasifikasikan sebagai event.',
        'Threshold 0,50 bukan pilihan terbaik untuk semua situasi.',
        'Menurunkan threshold biasanya meningkatkan sensitivitas dan menurunkan spesifisitas.',
        'Menaikkan threshold biasanya meningkatkan spesifisitas dan menurunkan sensitivitas.',
        'Pemilihan threshold harus mempertimbangkan konsekuensi kesalahan klasifikasi dan tujuan penggunaan model.',
        'Penelitian asosiasi tidak selalu membutuhkan classification threshold.',
      ],
    },
    {
      title: '26. Confusion matrix',
      paragraphs: [
        'Confusion matrix membandingkan kategori aktual dengan kategori yang diprediksi.',
        'True positive atau TP berarti event benar-benar terjadi dan diprediksi sebagai event.',
        'True negative atau TN berarti event tidak terjadi dan diprediksi sebagai non-event.',
        'False positive atau FP berarti event tidak terjadi tetapi diprediksi sebagai event.',
        'False negative atau FN berarti event terjadi tetapi diprediksi sebagai non-event.',
        'Confusion matrix bergantung pada threshold yang digunakan.',
        'Matriks ini menjadi dasar berbagai ukuran evaluasi klasifikasi.',
      ],
    },
    {
      title: '27. Accuracy',
      paragraphs: [
        'Accuracy merupakan proporsi seluruh pengamatan yang diklasifikasikan dengan benar.',
        'Rumus accuracy adalah (TP + TN)/(TP + TN + FP + FN).',
        'Jika 90 dari 100 pengamatan diklasifikasikan dengan benar, accuracy adalah 90 persen.',
        'Accuracy dapat menyesatkan apabila distribusi outcome sangat tidak seimbang.',
        'Jika 95 persen peserta tidak mengalami event, model yang selalu memprediksi non-event memiliki accuracy 95 persen.',
        'Namun, model tersebut gagal mendeteksi seluruh peserta yang mengalami event.',
        'Accuracy perlu dibaca bersama ukuran evaluasi lainnya.',
      ],
    },
    {
      title: '28. Sensitivity dan specificity',
      paragraphs: [
        'Sensitivity merupakan proporsi peserta yang benar-benar mengalami event dan berhasil diprediksi sebagai event.',
        'Rumus sensitivity adalah TP/(TP + FN).',
        'Specificity merupakan proporsi peserta yang benar-benar tidak mengalami event dan berhasil diprediksi sebagai non-event.',
        'Rumus specificity adalah TN/(TN + FP).',
        'Sensitivity tinggi penting ketika kegagalan mendeteksi event memiliki konsekuensi besar.',
        'Specificity tinggi penting ketika false positive menimbulkan konsekuensi besar.',
        'Kedua ukuran tersebut bergantung pada threshold klasifikasi.',
      ],
    },
    {
      title: '29. Precision, NPV, dan F1-score',
      paragraphs: [
        'Precision atau positive predictive value merupakan proporsi prediksi positif yang benar-benar mengalami event.',
        'Rumus precision adalah TP/(TP + FP).',
        'Negative predictive value merupakan proporsi prediksi negatif yang benar-benar tidak mengalami event.',
        'Rumus NPV adalah TN/(TN + FN).',
        'F1-score merupakan harmonic mean dari precision dan sensitivity.',
        'Rumus F1-score adalah 2 × precision × sensitivity/(precision + sensitivity).',
        'Precision dan NPV dipengaruhi prevalensi outcome pada populasi yang dievaluasi.',
        'Tidak ada satu ukuran klasifikasi yang selalu paling tepat untuk seluruh tujuan penelitian.',
      ],
    },
    {
      title: '30. ROC curve',
      paragraphs: [
        'Receiver Operating Characteristic curve menggambarkan performa diskriminasi model pada berbagai threshold.',
        'Sumbu vertikal menunjukkan true positive rate atau sensitivity.',
        'Sumbu horizontal menunjukkan false positive rate atau 1 − specificity.',
        'Setiap threshold menghasilkan kombinasi sensitivity dan false positive rate.',
        'Model dengan diskriminasi lebih baik cenderung menghasilkan kurva yang lebih dekat dengan sudut kiri atas.',
        'ROC curve tidak secara langsung mengevaluasi kalibrasi probabilitas.',
      ],
    },
    {
      title: '31. Area Under the Curve atau AUC',
      paragraphs: [
        'AUC merupakan luas area di bawah ROC curve.',
        'AUC dapat ditafsirkan sebagai probabilitas bahwa model memberikan skor lebih tinggi kepada peserta event dibandingkan peserta non-event yang dipilih secara acak, dengan setengah bobot untuk skor yang sama.',
        'AUC sebesar 0,50 menunjukkan tidak adanya kemampuan pemeringkatan di atas peluang acak.',
        'AUC sebesar 1 menunjukkan pemeringkatan sempurna pada data evaluasi.',
        'AUC sebesar 0,80 tidak berarti accuracy model adalah 80 persen.',
        'AUC tinggi tidak menjamin probabilitas prediksi terkalibrasi dengan baik.',
        'AUC perlu dievaluasi pada data yang sesuai dengan tujuan penggunaan model.',
      ],
    },
    {
      title: '32. Diskriminasi dan kalibrasi',
      paragraphs: [
        'Diskriminasi menggambarkan kemampuan model membedakan atau mengurutkan peserta event dan non-event.',
        'Kalibrasi menggambarkan kesesuaian probabilitas prediksi dengan frekuensi event yang diamati.',
        'Jika 100 peserta memiliki probabilitas prediksi sekitar 0,30, model yang terkalibrasi dengan baik di kelompok tersebut diharapkan memiliki frekuensi event sekitar 30 persen.',
        'Model dapat memiliki diskriminasi yang baik tetapi kalibrasi yang buruk.',
        'Calibration plot membandingkan probabilitas prediksi dengan proporsi event yang diamati.',
        'Calibration intercept dan calibration slope dapat memberikan informasi tambahan.',
        'Evaluasi kalibrasi penting ketika probabilitas akan digunakan untuk pengambilan keputusan.',
      ],
    },
    {
      title: '33. Brier score',
      paragraphs: [
        'Brier score mengukur rata-rata kuadrat selisih antara probabilitas prediksi dan outcome aktual.',
        'Rumusnya adalah Σ(pᵢ − yᵢ)²/n.',
        'Brier score untuk outcome biner memiliki rentang nol sampai satu.',
        'Nilai nol menunjukkan prediksi probabilitas sempurna pada data yang dievaluasi.',
        'Nilai yang lebih kecil menunjukkan kesalahan probabilitas kuadrat yang lebih kecil.',
        'Brier score dipengaruhi oleh prevalensi outcome dan kualitas probabilitas.',
        'Brier score bukan ukuran kalibrasi murni dan sebaiknya dibandingkan dengan model pembanding yang relevan.',
      ],
    },
    {
      title: '34. Likelihood ratio test dan deviance',
      paragraphs: [
        'Likelihood ratio test dapat digunakan untuk membandingkan dua model bersarang yang diestimasi pada pengamatan sama.',
        'Statistik uji dapat dihitung sebagai dua kali selisih log-likelihood model lengkap dan model terbatas.',
        'Dalam kondisi regularitas tertentu, statistik tersebut mengikuti pendekatan distribusi chi-square.',
        'Deviance menggambarkan perbedaan kecocokan model terhadap model saturated berdasarkan likelihood.',
        'Deviance yang lebih kecil menunjukkan kecocokan likelihood yang lebih baik pada data dan definisi pembanding yang sama.',
        'Kecocokan yang lebih baik pada data pelatihan tidak otomatis menunjukkan generalisasi yang lebih baik.',
      ],
    },
    {
      title: '35. Pseudo R-squared',
      paragraphs: [
        'Regresi logistik memiliki beberapa ukuran yang disebut pseudo R-squared.',
        'Contohnya adalah McFadden R², Cox and Snell R², dan Nagelkerke R².',
        'McFadden R² dapat dihitung sebagai 1 − log-likelihood model lengkap/log-likelihood model intersep saja.',
        'Pseudo R² tidak memiliki interpretasi yang sama dengan R² pada regresi linear.',
        'Pseudo R² sebesar 0,30 tidak berarti model menjelaskan tepat 30 persen variasi outcome.',
        'Jenis pseudo R² yang digunakan harus disebutkan dalam pelaporan.',
      ],
    },
    {
      title: '36. Asumsi linearitas pada skala logit',
      paragraphs: [
        'Regresi logistik tidak mengharuskan hubungan linear antara prediktor dan probabilitas outcome.',
        'Model logit linear sederhana mengasumsikan hubungan linear antara prediktor kontinu dan log-odds outcome.',
        'Hubungan yang melengkung pada skala logit dapat menyebabkan model salah spesifikasi.',
        'Transformasi, polynomial terms, atau restricted cubic splines dapat dipertimbangkan.',
        'Prediktor kategorik tidak membutuhkan asumsi linearitas yang sama dengan prediktor kontinu.',
        'Mengategorikan prediktor kontinu secara sembarangan dapat membuang informasi.',
      ],
    },
    {
      title: '37. Independensi dan pengelompokan data',
      paragraphs: [
        'Regresi logistik biasa menggunakan struktur likelihood yang umumnya mengasumsikan pengamatan independen sesuai model.',
        'Pengukuran berulang pada peserta yang sama dapat saling berkaitan.',
        'Peserta dalam keluarga, komunitas, atau klinik yang sama juga dapat membentuk klaster.',
        'Mengabaikan ketergantungan dapat menghasilkan standard error yang tidak sesuai.',
        'Mixed-effects logistic regression, GEE, atau pendekatan survei dapat dipertimbangkan sesuai desain dan estimand.',
        'Struktur data perlu diketahui sebelum memilih metode analisis.',
      ],
    },
    {
      title: '38. Normalitas dan varians outcome',
      paragraphs: [
        'Regresi logistik tidak mengharuskan outcome biner memiliki distribusi normal.',
        'Prediktor juga tidak harus memiliki distribusi normal.',
        'Untuk outcome Bernoulli, varians bersyarat adalah p × (1 − p).',
        'Varians outcome secara alami berubah mengikuti probabilitas.',
        'Asumsi homoskedastisitas pada regresi linear tidak diterapkan dengan cara yang sama pada regresi logistik.',
        'Evaluasi residual logistik menggunakan pendekatan seperti Pearson residual dan deviance residual.',
      ],
    },
    {
      title: '39. Multicollinearity',
      paragraphs: [
        'Multikolinearitas terjadi ketika prediktor memiliki hubungan linear kuat dengan prediktor lainnya.',
        'Multikolinearitas dapat menyebabkan koefisien kurang stabil dan standard error menjadi besar.',
        'Multikolinearitas sempurna menyebabkan koefisien tertentu tidak dapat diestimasi secara unik.',
        'Korelasi antar prediktor dan diagnostik seperti VIF dapat membantu mengevaluasi masalah tersebut.',
        'Penghapusan prediktor harus mempertimbangkan tujuan penelitian dan struktur hubungan antarvariabel.',
        'Multikolinearitas tidak sama dengan confounding.',
      ],
    },
    {
      title: '40. Complete separation dan quasi-complete separation',
      paragraphs: [
        'Complete separation terjadi ketika kombinasi prediktor dapat memisahkan seluruh peserta event dan non-event secara sempurna.',
        'Sebagai contoh, semua peserta dengan X lebih besar dari lima mengalami event dan seluruh peserta lainnya tidak mengalami event.',
        'Pada kondisi tersebut, estimasi Maximum Likelihood biasa dapat tidak memiliki koefisien finite.',
        'Koefisien dapat terus membesar dan perangkat lunak dapat memberikan peringatan konvergensi.',
        'Quasi-complete separation merupakan bentuk pemisahan yang tidak sepenuhnya ketat tetapi tetap dapat menimbulkan masalah estimasi.',
        'Firth logistic regression atau pendekatan penalized likelihood dapat dipertimbangkan.',
        'Akurasi sempurna pada data pelatihan tidak otomatis menunjukkan model yang valid.',
      ],
    },
    {
      title: '41. Ukuran sampel dan jumlah event',
      paragraphs: [
        'Regresi logistik membutuhkan informasi yang cukup dari peserta event dan non-event.',
        'Jumlah peserta yang besar belum tentu cukup apabila jumlah event sangat sedikit.',
        'Events per variable atau events per parameter pernah digunakan sebagai panduan kasar kecukupan data.',
        'Aturan sepuluh event per parameter bukan batas universal.',
        'Kebutuhan sampel dipengaruhi prevalensi outcome, kompleksitas model, kekuatan asosiasi, dan tujuan analisis.',
        'Jumlah parameter perlu memperhitungkan indikator kategorik, interaksi, dan fungsi nonlinier.',
        'Perencanaan sampel sebaiknya mempertimbangkan presisi estimasi dan risiko overfitting.',
      ],
    },
    {
      title: '42. Confidence interval untuk odds ratio',
      paragraphs: [
        'Interval kepercayaan odds ratio dapat dihitung dengan terlebih dahulu membentuk interval koefisien pada skala log-odds.',
        'Pendekatan Wald 95 persen menggunakan β ± 1,96 × SE.',
        'Batas interval tersebut kemudian dieksponensialkan.',
        'Misalkan β = 0,693 dan standard error = 0,20.',
        'Interval koefisien sekitar 0,301 sampai 1,085.',
        'Odds ratio sekitar 2 dengan interval kepercayaan sekitar 1,35 sampai 2,96.',
        'Nilai nol merupakan nilai pembanding untuk koefisien log-odds, sedangkan nilai satu merupakan nilai pembanding untuk OR.',
        'Interval Wald dapat kurang andal pada sampel kecil, separation, atau data jarang.',
      ],
    },
    {
      title: '43. Nilai-p pada regresi logistik',
      paragraphs: [
        'Hipotesis nol untuk suatu koefisien biasanya menyatakan bahwa β = 0.',
        'Pada skala odds ratio, hipotesis tersebut setara dengan OR = 1.',
        'Wald test dan likelihood ratio test merupakan beberapa pendekatan pengujian yang dapat digunakan.',
        'Nilai-p kecil tidak menunjukkan bahwa odds ratio pasti besar atau penting secara klinis.',
        'Nilai-p besar tidak membuktikan tidak adanya hubungan.',
        'Laporkan ukuran asosiasi, interval kepercayaan, dan konteks penelitian bersama nilai-p.',
      ],
    },
    {
      title: '44. Overfitting dan validasi model',
      paragraphs: [
        'Overfitting terjadi ketika model terlalu menyesuaikan diri dengan karakteristik khusus data pelatihan.',
        'Model dapat memiliki accuracy atau AUC tinggi pada data pelatihan tetapi performa buruk pada data baru.',
        'Risiko overfitting meningkat ketika model terlalu kompleks dibandingkan informasi yang tersedia.',
        'Internal validation dapat menggunakan bootstrap atau cross-validation.',
        'External validation mengevaluasi model pada data lain yang relevan.',
        'Pemilihan prediktor, preprocessing, dan tuning harus dilakukan tanpa membocorkan informasi dari data evaluasi.',
        'Validasi prediksi tidak secara otomatis membuktikan validitas estimasi kausal.',
      ],
    },
    {
      title: '45. Regresi logistik dalam epidemiologi',
      paragraphs: [
        'Pada studi kohort, regresi logistik dapat digunakan untuk memodelkan odds kejadian selama periode pengamatan tertentu.',
        'Pada studi kasus-kontrol, odds ratio dapat menjadi ukuran asosiasi yang sesuai dengan desain dan metode sampling.',
        'Probabilitas dari model kasus-kontrol biasa tidak langsung menjadi estimasi risiko populasi karena proporsi kasus ditentukan oleh sampling.',
        'Pada studi potong lintang, model biasanya menghasilkan prevalence odds ratio.',
        'Jika estimand yang diinginkan adalah prevalence ratio, pendekatan seperti modified Poisson regression dengan robust standard errors dapat dipertimbangkan.',
        'Desain penelitian menentukan interpretasi hasil, bukan hanya jenis perangkat lunak atau model yang digunakan.',
      ],
    },
    {
      title: '46. Regresi logistik dalam penelitian gizi',
      paragraphs: [
        'Regresi logistik dapat digunakan untuk outcome seperti malnutrisi, obesitas, diabetes, dan aktivitas fisik tidak mencukupi.',
        'Prediktor dapat berupa asupan energi, pola makan, usia, durasi caregiving, dan kondisi kesehatan.',
        'Definisi kategori outcome harus memiliki dasar ilmiah yang jelas.',
        'Mengubah outcome kontinu menjadi biner dapat mengurangi informasi dan presisi.',
        'Jika aktivitas fisik awalnya diukur dalam menit per minggu, kategorisasi hanya dilakukan jika sesuai dengan pertanyaan penelitian.',
        'Regresi linear dan regresi logistik dapat menjawab pertanyaan berbeda meskipun berasal dari variabel pengukuran yang sama.',
      ],
    },
    {
      title: '47. Jenis regresi logistik lainnya',
      paragraphs: [
        'Binary logistic regression digunakan untuk outcome dengan dua kategori.',
        'Multinomial logistic regression digunakan untuk outcome nominal dengan lebih dari dua kategori.',
        'Ordinal logistic regression digunakan untuk outcome dengan kategori berurutan, seperti status tertentu yang diklasifikasikan rendah, sedang, dan tinggi.',
        'Model proportional odds merupakan salah satu jenis regresi logistik ordinal dan memiliki asumsi tersendiri.',
        'Conditional logistic regression sering digunakan pada desain kasus-kontrol berpasangan.',
        'Mixed-effects logistic regression dapat digunakan untuk data biner dengan struktur pengelompokan tertentu.',
        'Pemilihan jenis regresi mengikuti karakteristik outcome dan desain penelitian.',
      ],
    },
    {
      title: '48. Pelaporan hasil regresi logistik',
      paragraphs: [
        'Jelaskan definisi outcome dan kategori event yang dimodelkan.',
        'Laporkan jumlah peserta, jumlah event, dan jumlah non-event.',
        'Jelaskan prediktor utama, satuan, kategori referensi, dan kovariat.',
        'Sajikan odds ratio beserta interval kepercayaan.',
        'Jelaskan metode estimasi dan penanganan data hilang.',
        'Jika tujuan penelitian adalah prediksi, laporkan diskriminasi, kalibrasi, dan metode validasi.',
        'Jika tujuan penelitian adalah estimasi asosiasi, jelaskan estimand dan alasan penyesuaian kovariat.',
        'Hindari menyamakan odds ratio dengan risk ratio.',
        'Hindari kesimpulan kausal apabila desain dan asumsi penelitian tidak mendukungnya.',
      ],
    },
    {
      title: "Studi kasus tesis S2 dan pengembangan S3",
      paragraphs: [
        "Tesis Ivo Yuliana (2026, Studi 2) melaporkan perilaku biner seperti melewatkan sarapan; proporsi tersesuaikan pada laki-laki non-caregiver 23,3%, caregiver orang tua ≥21 jam/minggu 39,9% (Tabel 3). Metode yang dilaporkan adalah ANCOVA dan regresi linear tren, bukan regresi logistik. Jangan menyebut angka 39,9/23,3 sebagai OR regresi logistik atau menganggap model biner tertentu sudah digunakan.",
        "Contoh simulasi potong lintang: caregiver tinggi memiliki 35/100 peserta melewatkan sarapan; non-caregiver 25/100. Untuk x=1 caregiver tinggi dan x=0 non-caregiver, model logistik sederhana tanpa kovariat: logit(p)≈−1,09861+0,47957x. p(x=0)=0,25 dan p(x=1)=0,35. POR=exp(0,47957)≈1,615; CI Wald 95%≈[0,877;2,977]. PR=0,35/0,25=1,40 dan selisih prevalensi=10 poin persentase. OR sekitar 1,62 berarti odds lebih tinggi, bukan probabilitas 62 poin lebih tinggi. Seluruh nilai ini simulasi, bukan hasil model tesis.",
        "Usulan S3: outcome kejadian baru melewatkan sarapan selama 12 bulan pada peserta bebas outcome di baseline. Regresi logistik dapat menghasilkan odds ratio kejadian, bukan otomatis risk ratio. Jika estimand adalah RR, pertimbangkan log-link/modified Poisson dengan SE robust atau standardisasi dari prediksi model (asumsi dan desain harus sesuai). Laporkan kelompok acuan, coding event, estimasi, CI, n, kovariat, missing, dan pemeriksaan model. Untuk prediksi, evaluasi kalibrasi dan diskriminasi; untuk asosiasi, tujuan dan interpretasi model berbeda.",
        "Rujukan: WHO (2006), bab 4, hlm. 78 (regresi logistik), bab 2 (ukuran asosiasi) dan bab 3 (perancu); tesis, Metode dan Tabel 3–4. Model logistik, CI simulasi dan alternatif S3 merupakan pengayaan.",
      ],
      points: [
        "Latihan SAS: gunakan tabel simulasi empat baris dengan outcome 1/0 dan count; PROC LOGISTIC DATA=simulated; MODEL skip_breakfast(EVENT='1')=care_high; FREQ count; RUN; pastikan care_high numerik 0/1 dan coding event benar.",
        "Latihan: bandingkan OR 1,615 dengan PR 1,40; jangan mengganti istilah odds dengan risiko tanpa memeriksa desain dan estimand.",
      ],
    },
  ],

  example:
    'Dalam penelitian hipotetis mengenai caregiving time dan aktivitas fisik pada wanita lanjut usia, outcome dikodekan sebagai 1 apabila aktivitas fisik tidak mencukupi dan 0 apabila mencukupi berdasarkan definisi penelitian. Model regresi logistik sederhana menghasilkan logit(p) = −2 + 0,4X, dengan X adalah durasi caregiving dalam jam per hari. Jika seorang peserta melakukan caregiving selama 5 jam per hari, linear predictor adalah −2 + 0,4 × 5 = 0, sehingga probabilitas prediksi aktivitas fisik tidak mencukupi adalah 0,50. Odds ratio untuk setiap tambahan satu jam caregiving adalah exp(0,4) atau sekitar 1,49. Artinya, setiap tambahan satu jam caregiving berkaitan dengan odds aktivitas fisik tidak mencukupi yang sekitar 49 persen lebih tinggi menurut model. Hal ini tidak berarti probabilitas meningkat sebesar 49 poin persentase. Jika penelitian menggunakan desain potong lintang, ukuran tersebut merupakan prevalence odds ratio. Setelah mempertimbangkan usia dan kondisi kesehatan awal, adjusted odds ratio dapat berbeda. Seluruh angka ini bersifat ilustratif dan tidak membuktikan hubungan sebab-akibat.',

  takeaways: [
    'Regresi logistik biner digunakan untuk outcome dengan dua kategori.',
    'Kategori event harus didefinisikan dengan jelas.',
    'Probabilitas berada antara nol dan satu.',
    'Odds merupakan probabilitas event dibagi probabilitas non-event.',
    'Logit merupakan logaritma natural dari odds.',
    'Fungsi sigmoid mengubah linear predictor menjadi probabilitas.',
    'Koefisien regresi logistik bekerja pada skala log-odds.',
    'Eksponensial koefisien menghasilkan odds ratio.',
    'Odds ratio tidak sama dengan risk ratio.',
    'OR yang sama dapat menghasilkan perubahan probabilitas yang berbeda.',
    'MLE mengestimasi koefisien berdasarkan likelihood data.',
    'Log loss mengevaluasi kualitas probabilitas prediksi.',
    'Regresi logistik berganda mempertimbangkan beberapa prediktor.',
    'Adjusted OR tidak otomatis merupakan efek kausal.',
    'Perubahan crude dan adjusted OR tidak selalu menunjukkan confounding.',
    'Classification threshold mengubah probabilitas menjadi kategori.',
    'Confusion matrix terdiri dari TP, TN, FP, dan FN.',
    'Accuracy dapat menyesatkan pada outcome yang tidak seimbang.',
    'Sensitivity dan specificity menjawab pertanyaan berbeda.',
    'AUC mengukur kemampuan diskriminasi, bukan accuracy.',
    'Kalibrasi mengevaluasi kesesuaian probabilitas prediksi.',
    'Brier score mengevaluasi kesalahan probabilitas kuadrat.',
    'Pseudo R² tidak sama dengan R² regresi linear.',
    'Regresi logistik tidak membutuhkan normalitas seluruh variabel.',
    'Periksa linearitas pada skala logit.',
    'Periksa separation, multikolinearitas, dan kecukupan informasi.',
    'Laporkan odds ratio bersama interval kepercayaan.',
    'Validasi diperlukan untuk mengevaluasi generalisasi model prediksi.',
    'Desain penelitian menentukan interpretasi ukuran asosiasi.',
    "Logistic regression menghasilkan OR, bukan RR secara otomatis; metode tesis dan metode alternatif S3 harus dibedakan.",
  ],

  quiz: {
    question:
      'Model regresi logistik menghasilkan koefisien β = 0,693 untuk caregiving time. Apabila probabilitas awal outcome adalah 20 persen, bagaimana interpretasi kenaikan satu unit caregiving time?',

    options: [
      'Odds menjadi sekitar dua kali dan probabilitas menjadi sekitar 33,3 persen',
      'Probabilitas menjadi tepat 40 persen karena OR = 2',
      'Probabilitas meningkat sebesar 100 poin persentase',
      'Outcome pasti terjadi pada seluruh peserta',
    ],

    answer:
      'Odds menjadi sekitar dua kali dan probabilitas menjadi sekitar 33,3 persen',

    explanation:
      'OR = exp(0,693) ≈ 2. Odds awal adalah 0,20/0,80 = 0,25. Setelah dikalikan OR sebesar 2, odds menjadi 0,50. Probabilitas baru adalah 0,50/(1 + 0,50) = 0,333 atau sekitar 33,3 persen. Odds yang menjadi dua kali tidak berarti probabilitas juga menjadi dua kali.',
  },

  glossary: [
    {
      term: 'Binary Outcome',
      definition: 'Outcome yang memiliki dua kategori.',
    },
    {
      term: 'Event',
      definition: 'Kategori outcome yang probabilitasnya dimodelkan.',
    },
    {
      term: 'Probability',
      definition: 'Ukuran kemungkinan suatu kejadian yang berada antara nol dan satu.',
    },
    {
      term: 'Odds',
      definition: 'Rasio probabilitas event terhadap probabilitas non-event.',
    },
    {
      term: 'Log-odds',
      definition: 'Logaritma natural dari odds.',
    },
    {
      term: 'Logit',
      definition: 'Transformasi probabilitas menjadi log-odds.',
    },
    {
      term: 'Sigmoid Function',
      definition: 'Fungsi yang mengubah nilai linear predictor menjadi probabilitas antara nol dan satu.',
    },
    {
      term: 'Linear Predictor',
      definition: 'Kombinasi intersep dan koefisien prediktor dalam model.',
    },
    {
      term: 'Odds Ratio',
      definition: 'Rasio odds antara dua kondisi atau kelompok.',
    },
    {
      term: 'Risk Ratio',
      definition: 'Rasio risiko kejadian antara dua kondisi atau kelompok.',
    },
    {
      term: 'Risk Difference',
      definition: 'Selisih absolut risiko kejadian antara dua kondisi.',
    },
    {
      term: 'Crude Odds Ratio',
      definition: 'Odds ratio tanpa penyesuaian kovariat tambahan.',
    },
    {
      term: 'Adjusted Odds Ratio',
      definition: 'Odds ratio bersyarat pada kovariat lain dalam model.',
    },
    {
      term: 'Non-collapsibility',
      definition: 'Sifat ukuran asosiasi yang menyebabkan estimasi marginal dan bersyarat dapat berbeda tanpa confounding.',
    },
    {
      term: 'Maximum Likelihood Estimation',
      definition: 'Metode estimasi parameter yang memaksimalkan likelihood data yang diamati.',
    },
    {
      term: 'Log-likelihood',
      definition: 'Logaritma dari fungsi likelihood.',
    },
    {
      term: 'Log Loss',
      definition: 'Ukuran kesalahan probabilitas berdasarkan negative log-likelihood Bernoulli.',
    },
    {
      term: 'Marginal Effect',
      definition: 'Perubahan lokal atau diskret probabilitas prediksi yang berkaitan dengan perubahan prediktor.',
    },
    {
      term: 'Classification Threshold',
      definition: 'Ambang probabilitas untuk menentukan kategori prediksi.',
    },
    {
      term: 'Confusion Matrix',
      definition: 'Tabel perbandingan kategori aktual dan kategori prediksi.',
    },
    {
      term: 'True Positive',
      definition: 'Event aktual yang diprediksi sebagai event.',
    },
    {
      term: 'True Negative',
      definition: 'Non-event aktual yang diprediksi sebagai non-event.',
    },
    {
      term: 'False Positive',
      definition: 'Non-event aktual yang salah diprediksi sebagai event.',
    },
    {
      term: 'False Negative',
      definition: 'Event aktual yang salah diprediksi sebagai non-event.',
    },
    {
      term: 'Accuracy',
      definition: 'Proporsi seluruh pengamatan yang diklasifikasikan dengan benar.',
    },
    {
      term: 'Sensitivity',
      definition: 'Proporsi event aktual yang berhasil diklasifikasikan sebagai event.',
    },
    {
      term: 'Specificity',
      definition: 'Proporsi non-event aktual yang berhasil diklasifikasikan sebagai non-event.',
    },
    {
      term: 'Precision',
      definition: 'Proporsi prediksi event yang benar-benar mengalami event.',
    },
    {
      term: 'F1-score',
      definition: 'Harmonic mean dari precision dan sensitivity.',
    },
    {
      term: 'ROC Curve',
      definition: 'Kurva sensitivity terhadap false positive rate pada berbagai threshold.',
    },
    {
      term: 'AUC',
      definition: 'Luas area di bawah ROC curve yang mengukur kemampuan pemeringkatan model.',
    },
    {
      term: 'Discrimination',
      definition: 'Kemampuan model membedakan atau mengurutkan peserta event dan non-event.',
    },
    {
      term: 'Calibration',
      definition: 'Kesesuaian probabilitas prediksi dengan frekuensi event yang diamati.',
    },
    {
      term: 'Brier Score',
      definition: 'Rata-rata kuadrat selisih antara probabilitas prediksi dan outcome aktual.',
    },
    {
      term: 'Deviance',
      definition: 'Ukuran perbedaan kecocokan model terhadap model saturated berdasarkan likelihood.',
    },
    {
      term: 'Pseudo R-squared',
      definition: 'Kelompok ukuran kecocokan model yang tidak identik dengan R² regresi linear.',
    },
    {
      term: 'Complete Separation',
      definition: 'Kondisi ketika prediktor memisahkan event dan non-event secara sempurna.',
    },
    {
      term: 'Penalized Likelihood',
      definition: 'Pendekatan estimasi likelihood yang menggunakan komponen penalti atau penyesuaian.',
    },
    {
      term: 'Firth Logistic Regression',
      definition: 'Pendekatan regresi logistik dengan penyesuaian likelihood untuk mengurangi bias estimasi dan membantu menangani separation.',
    },
    {
      term: 'Overfitting',
      definition: 'Kondisi ketika model terlalu menyesuaikan diri dengan data pelatihan.',
    },
    {
      term: 'External Validation',
      definition: 'Evaluasi performa model menggunakan data lain yang relevan.',
    },
    {
      term: 'Prevalence Odds Ratio',
      definition: 'Rasio odds keberadaan outcome pada perbandingan prevalensi.',
    },
  ],
}

export default lesson
