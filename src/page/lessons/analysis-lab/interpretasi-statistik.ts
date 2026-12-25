import { createStudyLesson } from '../createStudyLesson'

export default createStudyLesson({
  topic: 'Interpretasi Statistik',
  englishTitle: 'Statistical Interpretation',

  introduction:
    'Interpretasi statistik adalah proses menerjemahkan angka, tabel, grafik, dan hasil analisis statistik menjadi informasi yang dapat dipahami dan digunakan untuk menjawab pertanyaan penelitian. Seorang peneliti tidak cukup hanya mengetahui nilai rata-rata, koefisien regresi, atau p-value, tetapi juga harus memahami apa arti angka tersebut dalam kehidupan nyata. Interpretasi yang baik mempertimbangkan arah hubungan, besar efek, ketidakpastian, kualitas data, desain penelitian, dan relevansi praktis. Hasil yang signifikan secara statistik belum tentu penting secara klinis, sedangkan hasil yang tidak signifikan belum tentu menunjukkan bahwa hubungan tidak ada.',

  objectives: [
    'Memahami pengertian dan tujuan interpretasi statistik.',
    'Membedakan hasil statistik dengan makna ilmiah.',
    'Menafsirkan arah dan besar suatu hubungan.',
    'Memahami ukuran efek atau effect size.',
    'Menafsirkan p-value dengan benar.',
    'Memahami interval kepercayaan atau confidence interval.',
    'Membedakan signifikansi statistik dan kepentingan klinis.',
    'Menafsirkan mean difference dan koefisien regresi.',
    'Menafsirkan correlation coefficient, odds ratio, dan relative risk.',
    'Memahami perbedaan crude dan adjusted estimates.',
    'Mengenali kesalahan umum dalam interpretasi statistik.',
    'Membaca dan menerjemahkan output SAS.',
    'Menuliskan hasil statistik dalam kalimat ilmiah.',
    "Menyusun kalimat hasil yang membedakan estimasi asli tesis, hasil simulasi, p tren, ketidakpastian dan batas desain.",
  ],

  analogy:
    "Angka statistik seperti angka pada timbangan. Angka baru bermakna jika kita tahu benda yang ditimbang, satuannya, apakah alat tepat, dan tujuan pengukuran. Membaca p saja seperti melihat lampu indikator tanpa tahu isi pengukurannya.",

  map: [
    'Pahami pertanyaan penelitian',
    'Kenali jenis analisis statistik',
    'Identifikasi paparan dan outcome',
    'Baca estimasi efek',
    'Tentukan arah hubungan',
    'Pahami besar dan satuan efek',
    'Periksa confidence interval',
    'Periksa p-value',
    'Evaluasi relevansi praktis',
    'Pertimbangkan bias dan confounding',
    'Perhatikan keterbatasan desain',
    'Tuliskan interpretasi ilmiah',
  ],

  formula: `/* =====================================
   RUMUS DASAR INTERPRETASI STATISTIK
   ===================================== */

Mean Difference = Mean Group A - Mean Group B

Relative Risk = Risk Exposed / Risk Unexposed

Odds Ratio = (a * d) / (b * c)

Percentage Change =
  ((New Value - Old Value) / Old Value) * 100

95% CI (Normal Approximation) =
  Estimate ± 1.96 * Standard Error

Linear Regression:

Y = B0 + B1X1 + B2X2 + ... + BkXk

Logistic Regression:

Odds Ratio = exp(Beta)


/* =====================================
   1. ANALISIS DESKRIPTIF
   ===================================== */

proc means data=work.data
  n nmiss mean std median q1 q3 clm;

  var usia
      caregiving_hours
      dietary_score
      physical_activity;

run;


/* =====================================
   2. KORELASI
   ===================================== */

proc corr data=work.data
  pearson spearman;

  var caregiving_hours;

  with dietary_score
       physical_activity;

run;


/* =====================================
   3. PERBANDINGAN RATA-RATA
   ===================================== */

proc ttest data=work.data
  alpha=0.05;

  class caregiving_status;

  var physical_activity;

run;


/* =====================================
   4. CRUDE LINEAR REGRESSION
   ===================================== */

proc reg data=work.data;

  model physical_activity =
    caregiving_hours
    / clb;

run;
quit;


/* =====================================
   5. ADJUSTED LINEAR REGRESSION
   ===================================== */

proc reg data=work.data;

  model physical_activity =
    caregiving_hours
    usia
    bmi
    / clb vif;

run;
quit;


/* =====================================
   6. LOGISTIC REGRESSION
   ===================================== */

/* low_activity:
   0 = Tidak mengalami aktivitas rendah
   1 = Mengalami aktivitas rendah

   caregiving_status:
   0 = Non-caregiver
   1 = Caregiver
*/

proc logistic data=work.data;

  class caregiving_status
    (ref='0') / param=ref;

  model low_activity(event='1') =
    caregiving_status
    usia
    bmi
    / clodds=wald;

run;


/* =====================================
   7. TABEL KONTINGENSI
   ===================================== */

proc freq data=work.data;

  tables
    caregiving_status * low_activity
    / chisq relrisk;

run;


/* =====================================
   8. MENYIMPAN HASIL REGRESI
   ===================================== */

ods output
  ParameterEstimates=work.regression_results;

proc reg data=work.data;

  model physical_activity =
    caregiving_hours
    usia
    bmi
    / clb;

run;
quit;

ods output close;

proc print data=work.regression_results;
run;`,

  sections: [
    [
      "Jembatan ke tesis S2: baca tabel tanpa klaim berlebihan",
      "Tabel 2 Studi 1, total caregiving orang tua/pasangan: mean aktivitas tersesuaikan usia 35,4; 34,9; 37,1 MET·jam/hari menurut durasi 0, positif <7, ≥7; p tren <0,01 (tabel dan hasil tesis). Abstrak membulatkan tingkat signifikansi menjadi <0,05.",
      "Kalimat ilmiah: pada perempuan ≥60 tahun dalam analisis potong lintang Toon Health Study, kelompok durasi ≥7 jam/minggu mempunyai mean aktivitas tersesuaikan usia lebih tinggi daripada non-caregiver (37,1 vs 35,4 MET·jam/hari); uji tren p<0,01. Selisih mean yang ditampilkan ≈1,7 MET·jam/hari. Ini bukan hasil uji pasangan; CI selisih dan p pasangan tidak dapat diturunkan dari tabel tersebut.",
      "Tabel 3 Studi 2 pada laki-laki: persentase tersesuaikan melewatkan sarapan menurut caregiving orang tua 23,3 / 37,0 / 39,2 / 39,9%, p tren=0,02. Selisih 39,9−23,3=16,6 poin persentase. Jangan menyatakan OR tersesuaikan dari persentase agregat atau risiko kejadian longitudinal.",
      "WHO Basic Epidemiology bab 4: interval kepercayaan menyampaikan ketidakpastian; nilai-p bukan probabilitas hipotesis nol benar. Cross-sectional tidak menentukan urutan waktu, dan confounding/bias pengukuran tetap mungkin."
    ],
    [
      "Lab terpadu 8 — kalimat hasil dari data simulasi",
      "Bagian 8 memakai model kontinu adjusted usia N=16: beta caregiving 0,1203 (CI 95% 0,0143–0,2264) MET·jam/hari per tambahan 1 jam/minggu. Kalimat: dalam data sintetis, tiap tambahan satu jam caregiving per minggu berasosiasi dengan perkiraan mean aktivitas lebih tinggi sebesar 0,12 MET·jam/hari pada usia yang sama menurut model.",
      "Untuk outcome sarapan pada data sintetis, grup 2 vs 0 mempunyai OR kasar 1,50, CI Wald 95% 0,136–16,54. Interpretasi: estimasi odds lebih tinggi 50%, namun sangat tidak presisi dan CI mencakup 1. Proporsi 50% vs 40%, bukan risiko meningkat 50%.",
      "Latihan: perbaiki kalimat “caregiving menyebabkan aktivitas meningkat karena p<0,01”. Jawaban: terdapat asosiasi dalam sampel dan model yang dilaporkan, tetapi desain potong lintang tidak mendukung kesimpulan sebab-akibat; p tren bukan nilai-p pasangan.",
      "Selalu tandai hasil sebagai asli tesis atau simulasi. Laporkan estimasi, unit, CI jika tersedia, model, denominator, serta keterbatasan."
    ],
    [
      '1. Apa itu Interpretasi Statistik?',

      'Interpretasi statistik adalah proses memberikan makna terhadap hasil analisis data.',

      'Software seperti SAS dapat menghasilkan tabel, grafik, nilai-p, koefisien regresi, dan berbagai ukuran statistik.',

      'Namun, software tidak secara otomatis mengetahui apakah hasil tersebut penting bagi kesehatan masyarakat atau menjawab pertanyaan penelitian.',

      'Misalnya, SAS menghasilkan koefisien regresi sebesar -20. Angka tersebut belum bermakna apabila kita tidak mengetahui variabel, satuan, dan model yang digunakan.',

      'Peneliti perlu menjelaskan apa yang berkurang, sebesar apa pengurangannya, dan bagaimana hubungan tersebut diperoleh.',

      'Interpretasi statistik menghubungkan hasil perhitungan dengan pertanyaan penelitian dan kondisi kehidupan nyata.',
    ],

    [
      '2. Statistical Output, Interpretation, dan Conclusion',

      'Statistical Output adalah hasil perhitungan yang dihasilkan oleh software statistik.',

      'Contohnya: Beta = -20, p-value = 0.003, dan 95% CI = -33 sampai -7.',

      'Statistical Interpretation adalah penjelasan mengenai arti angka tersebut.',

      'Contohnya: setiap tambahan satu jam caregiving per hari berhubungan dengan aktivitas fisik yang rata-rata 20 menit per minggu lebih rendah.',

      'Conclusion adalah kesimpulan yang menghubungkan hasil tersebut dengan tujuan penelitian, bukti lain, dan keterbatasan desain.',

      'Ketiga tahapan tersebut saling berhubungan, tetapi tidak memiliki fungsi yang sama.',

      'Peneliti tidak boleh langsung melompat dari output statistik menuju kesimpulan sebab-akibat.',
    ],

    [
      '3. Kembali kepada Pertanyaan Penelitian',

      'Sebelum membaca hasil statistik, peneliti harus mengingat kembali pertanyaan penelitian yang ingin dijawab.',

      'Contohnya: apakah durasi caregiving berhubungan dengan aktivitas fisik pada wanita lanjut usia?',

      'Paparan atau exposure adalah durasi caregiving.',

      'Outcome adalah aktivitas fisik.',

      'Populasi penelitian adalah wanita lanjut usia yang memenuhi kriteria penelitian.',

      'Peneliti kemudian menentukan apakah hasil yang diperoleh benar-benar menjawab pertanyaan tersebut.',

      'Hasil statistik yang menarik belum tentu relevan apabila tidak berhubungan dengan tujuan penelitian.',

      'Interpretasi yang baik dimulai dari pertanyaan penelitian, bukan dari mencari nilai-p terkecil.',
    ],

    [
      '4. Mengenal Effect Estimate dan Effect Size',

      'Effect Estimate adalah nilai yang diperoleh dari data untuk memperkirakan besar suatu hubungan atau perbedaan.',

      'Effect Size adalah ukuran yang menggambarkan seberapa besar hubungan atau perbedaan tersebut.',

      'Ukuran efek dapat dinyatakan dalam satuan asli maupun dalam bentuk yang telah distandardisasi.',

      'Contohnya adalah mean difference, regression coefficient, correlation coefficient, odds ratio, dan relative risk.',

      'Jika kelompok caregiver memiliki aktivitas fisik rata-rata 120 menit per minggu dan non-caregiver 180 menit per minggu, selisih rata-ratanya adalah -60 menit per minggu.',

      'Angka -60 menjelaskan besar perbedaan, sedangkan tanda negatif menunjukkan arah perbedaan.',

      'Ukuran efek membantu peneliti memahami apakah hasil penelitian memiliki arti praktis.',

      'Ukuran efek tidak otomatis menunjukkan efek kausal.',
    ],

    [
      '5. Arah Hubungan atau Direction of Association',

      'Arah hubungan menjelaskan bagaimana suatu variabel berkaitan dengan variabel lainnya.',

      'Hubungan positif berarti nilai outcome cenderung meningkat ketika nilai prediktor meningkat.',

      'Hubungan negatif berarti nilai outcome cenderung menurun ketika nilai prediktor meningkat.',

      'Contohnya, semakin lama durasi caregiving, semakin rendah aktivitas fisik. Pola tersebut merupakan hubungan negatif.',

      'Jika semakin tinggi aktivitas fisik berkaitan dengan semakin tinggi dietary score, pola tersebut merupakan hubungan positif.',

      'Arah hubungan harus ditafsirkan berdasarkan pengkodean dan definisi variabel.',

      'Hubungan positif tidak selalu berarti sesuatu yang baik, dan hubungan negatif tidak selalu berarti sesuatu yang buruk.',

      'Arah hubungan juga tidak membuktikan bahwa satu variabel menyebabkan perubahan pada variabel lainnya.',
    ],

    [
      '6. Null Hypothesis dan Alternative Hypothesis',

      'Null Hypothesis atau H0 adalah hipotesis yang biasanya menyatakan tidak terdapat hubungan atau perbedaan pada parameter yang diuji.',

      'Alternative Hypothesis atau H1 menyatakan adanya hubungan atau perbedaan sesuai bentuk pengujian yang digunakan.',

      'Contohnya, H0 menyatakan bahwa rata-rata aktivitas fisik caregiver dan non-caregiver sama.',

      'H1 dapat menyatakan bahwa rata-rata aktivitas fisik kedua kelompok berbeda.',

      'Analisis statistik mengevaluasi seberapa kompatibel data dengan hipotesis nol dan asumsi pengujian.',

      'Jika bukti terhadap H0 cukup kuat berdasarkan kriteria yang telah ditentukan, peneliti dapat menolak H0.',

      'Jika bukti belum cukup, peneliti gagal menolak H0.',

      'Gagal menolak H0 tidak berarti H0 telah terbukti benar.',
    ],

    [
      '7. Apa itu P-value?',

      'P-value adalah probabilitas memperoleh statistik uji yang setidaknya sama ekstrem dengan hasil yang diamati, apabila hipotesis nol dan asumsi model statistik berlaku.',

      'P-value membantu peneliti menilai kompatibilitas data dengan model nol tertentu.',

      'Contohnya, p-value sebesar 0.03 berarti bahwa dalam kondisi hipotesis nol dan asumsi pengujian berlaku, hasil yang setidaknya sama ekstrem memiliki probabilitas sekitar 3%.',

      'P-value yang kecil menunjukkan bahwa data relatif kurang kompatibel dengan hipotesis nol berdasarkan pengujian tersebut.',

      'P-value tidak menjelaskan seberapa besar hubungan yang ditemukan.',

      'P-value juga tidak menunjukkan probabilitas bahwa hipotesis nol benar atau salah.',

      'P-value harus dibaca bersama ukuran efek, confidence interval, dan konteks penelitian.',
    ],

    [
      '8. Significance Level atau Alpha',

      'Significance Level atau alpha adalah batas keputusan statistik yang ditentukan sebelum melakukan pengujian hipotesis.',

      'Nilai alpha yang sering digunakan adalah 0.05 atau 5%.',

      'Alpha sebesar 0.05 berarti prosedur pengujian memiliki tingkat kesalahan tipe I sebesar 5% dalam kondisi yang sesuai apabila hipotesis nol benar.',

      'Jika p-value lebih kecil dari alpha, hasil biasanya disebut signifikan secara statistik.',

      'Jika p-value sama dengan atau lebih besar dari alpha, bukti belum memenuhi batas signifikansi yang ditentukan.',

      'Nilai alpha tidak harus selalu 0.05. Pemilihannya bergantung pada tujuan dan konsekuensi kesalahan dalam penelitian.',

      'Hasil p-value 0.049 dan 0.051 tidak memiliki perbedaan ilmiah yang besar hanya karena berada di sisi yang berbeda dari batas 0.05.',

      'Peneliti sebaiknya tidak menjadikan batas signifikansi sebagai satu-satunya dasar kesimpulan.',
    ],

    [
      '9. Kesalahan Umum dalam Membaca P-value',

      'P-value sebesar 0.03 bukan berarti terdapat probabilitas 97% bahwa hipotesis penelitian benar.',

      'P-value sebesar 0.03 juga bukan berarti terdapat probabilitas 3% bahwa hipotesis nol benar.',

      'P-value yang sangat kecil tidak otomatis menunjukkan efek yang sangat besar.',

      'P-value yang besar tidak otomatis menunjukkan bahwa hubungan tidak ada.',

      'P-value tidak menunjukkan probabilitas bahwa hasil penelitian akan berhasil direplikasi.',

      'P-value juga tidak dapat membuktikan bahwa penelitian bebas dari bias atau confounding.',

      'Peneliti harus menghindari memberikan makna kepada p-value yang tidak sesuai dengan definisi statistiknya.',
    ],

    [
      '10. Confidence Interval atau Interval Kepercayaan',

      'Confidence Interval atau CI adalah interval yang menggambarkan ketidakpastian suatu estimasi berdasarkan prosedur statistik tertentu.',

      'Confidence Interval biasanya disajikan pada tingkat kepercayaan 95%.',

      'Contohnya, koefisien regresi sebesar -20 dengan 95% CI dari -33 sampai -7.',

      'Estimasi terbaik berdasarkan model tersebut adalah -20, sedangkan interval memberikan gambaran mengenai nilai parameter yang kompatibel dengan data dan asumsi model.',

      'Secara frequentist, apabila penelitian dan prosedur pembentukan interval diulang berkali-kali dalam kondisi yang sesuai, sekitar 95% interval yang dihasilkan akan mencakup parameter sebenarnya.',

      'Confidence Interval 95% tidak berarti bahwa terdapat probabilitas 95% parameter tetap tersebut berada dalam satu interval yang sudah dihitung.',

      'Confidence Interval membantu peneliti memahami arah, besar, dan presisi suatu estimasi.',
    ],

    [
      '11. Membaca Lebar Confidence Interval',

      'Confidence Interval yang sempit menunjukkan estimasi yang relatif lebih presisi.',

      'Confidence Interval yang lebar menunjukkan ketidakpastian yang lebih besar.',

      'Misalnya, penelitian A menghasilkan mean difference -20 dengan CI -23 sampai -17.',

      'Penelitian B menghasilkan mean difference -20 dengan CI -60 sampai 20.',

      'Kedua penelitian memiliki estimasi titik yang sama, tetapi tingkat presisinya berbeda.',

      'Lebar interval dapat dipengaruhi oleh ukuran sampel, variasi data, jumlah kejadian, desain penelitian, dan model statistik.',

      'Interval yang sempit tidak menjamin bahwa estimasi bebas dari bias.',

      'Presisi dan validitas merupakan dua karakteristik yang berbeda.',
    ],

    [
      '12. Null Value atau Nilai Tanpa Asosiasi',

      'Null Value adalah nilai parameter yang menunjukkan tidak adanya hubungan atau perbedaan pada ukuran statistik tertentu.',

      'Untuk mean difference, regression coefficient, dan correlation coefficient, null value biasanya adalah 0.',

      'Untuk odds ratio, relative risk, prevalence ratio, dan hazard ratio, null value adalah 1.',

      'Contohnya, Beta = -20 dengan 95% CI -33 sampai -7 tidak mencakup angka 0.',

      'OR = 1.8 dengan 95% CI 1.2 sampai 2.7 tidak mencakup angka 1.',

      'Jika interval mencakup null value, data masih kompatibel dengan tidak adanya asosiasi pada tingkat tersebut.',

      'Untuk pengujian dua sisi dan confidence interval yang menggunakan metode serta asumsi yang sesuai, interval 95% yang tidak mencakup null value biasanya berkaitan dengan p-value kurang dari 0.05.',

      'Namun, peneliti tetap harus memperhatikan besar efek dan lebar interval.',
    ],

    [
      '13. Statistical Significance vs Clinical Significance',

      'Statistical Significance menunjukkan bahwa hasil memenuhi kriteria pengujian statistik tertentu.',

      'Clinical Significance menunjukkan apakah besar suatu perbedaan atau hubungan memiliki arti yang penting bagi kesehatan atau kondisi pasien.',

      'Practical Significance menunjukkan apakah hasil memiliki manfaat atau konsekuensi nyata dalam praktik.',

      'Misalnya, sebuah penelitian menemukan bahwa kelompok A memiliki tekanan darah rata-rata 0.2 mmHg lebih rendah dibanding kelompok B dengan p-value kurang dari 0.001.',

      'Hasil tersebut signifikan secara statistik, tetapi perbedaannya mungkin sangat kecil bagi seorang pasien.',

      'Sebaliknya, penurunan tekanan darah sebesar 8 mmHg dapat memiliki arti praktis meskipun penelitian kecil belum menghasilkan estimasi yang presisi.',

      'Penilaian kepentingan praktis harus mempertimbangkan outcome, populasi, risiko dasar, biaya, dan bukti ilmiah lainnya.',

      'Tidak terdapat satu batas universal untuk menentukan bahwa semua ukuran efek memiliki kepentingan klinis.',
    ],

    [
      '14. Sample Size dan Statistical Significance',

      'Ukuran sampel dapat memengaruhi standard error, confidence interval, dan kemampuan pengujian mendeteksi suatu efek.',

      'Dengan kondisi lain yang relatif sama, sampel yang lebih besar biasanya menghasilkan estimasi yang lebih presisi.',

      'Penelitian dengan sampel sangat besar dapat menemukan hasil signifikan untuk perbedaan yang sangat kecil.',

      'Penelitian dengan sampel kecil dapat menghasilkan interval yang lebar meskipun estimasi efeknya cukup besar.',

      'Oleh karena itu, peneliti tidak boleh membandingkan pentingnya dua hasil hanya berdasarkan nilai-p.',

      'Jumlah peserta yang besar juga tidak secara otomatis memperbaiki bias seleksi, kesalahan pengukuran, atau confounding.',

      'Kualitas desain dan kualitas data tetap penting.',
    ],

    [
      '15. Type I Error, Type II Error, dan Statistical Power',

      'Type I Error terjadi ketika peneliti menolak hipotesis nol padahal hipotesis nol benar.',

      'Type I Error sering disebut false positive dalam konteks pengujian hipotesis.',

      'Type II Error terjadi ketika peneliti gagal menolak hipotesis nol padahal alternatif tertentu sebenarnya berlaku.',

      'Type II Error sering disebut false negative.',

      'Probabilitas Type II Error biasanya dilambangkan dengan beta dalam pembahasan power.',

      'Statistical Power adalah probabilitas menolak hipotesis nol ketika alternatif tertentu benar.',

      'Power dihitung sebagai 1 - beta.',

      'Power dipengaruhi oleh ukuran sampel, besar efek yang ingin dideteksi, variasi data, alpha, dan desain penelitian.',

      'Hasil yang tidak signifikan dapat terjadi karena efeknya kecil, data kurang informatif, atau berbagai alasan lainnya.',
    ],

    [
      '16. Interpretasi Mean Difference',

      'Mean Difference adalah selisih rata-rata antara dua kelompok atau kondisi.',

      'Misalnya, rata-rata aktivitas fisik caregiver adalah 120 menit per minggu.',

      'Rata-rata aktivitas fisik non-caregiver adalah 180 menit per minggu.',

      'Mean Difference dihitung sebagai 120 - 180 = -60 menit per minggu.',

      'Tanda negatif menunjukkan bahwa kelompok caregiver memiliki rata-rata aktivitas fisik yang lebih rendah.',

      'Interpretasi: kelompok caregiver memiliki aktivitas fisik rata-rata 60 menit per minggu lebih rendah dibandingkan kelompok non-caregiver.',

      'Peneliti harus menyebutkan kelompok pembanding dan arah pengurangan.',

      'Mean Difference merupakan ukuran dalam satuan asli sehingga sering mudah dipahami secara praktis.',
    ],

    [
      '17. Interpretasi Standardized Effect Size',

      'Standardized Effect Size menyatakan besar perbedaan atau hubungan menggunakan skala yang telah distandardisasi.',

      'Salah satu contohnya adalah Cohen d, yang menyatakan selisih rata-rata dalam satuan simpangan baku.',

      'Misalnya, Cohen d sebesar 0.5 berarti selisih rata-rata kedua kelompok setara dengan setengah simpangan baku yang digunakan dalam perhitungan.',

      'Panduan yang sering digunakan menyebut 0.2 sebagai efek kecil, 0.5 sebagai efek sedang, dan 0.8 sebagai efek besar.',

      'Namun, batas tersebut hanya panduan umum dan tidak berlaku mutlak untuk seluruh bidang penelitian.',

      'Efek yang kecil secara statistik dapat tetap penting dalam konteks kesehatan masyarakat.',

      'Ukuran efek terstandardisasi sebaiknya dibaca bersama ukuran efek dalam satuan asli.',
    ],

    [
      '18. Interpretasi Correlation Coefficient',

      'Correlation Coefficient menggambarkan arah dan kekuatan hubungan antara dua variabel.',

      'Pearson correlation coefficient memiliki nilai antara -1 sampai +1.',

      'Nilai positif menunjukkan hubungan linear positif.',

      'Nilai negatif menunjukkan hubungan linear negatif.',

      'Nilai yang mendekati 0 menunjukkan hubungan linear yang relatif lemah, tetapi tidak meniadakan kemungkinan hubungan nonlinear.',

      'Misalnya, r = -0.65 menunjukkan hubungan linear negatif yang cukup kuat antara durasi caregiving dan aktivitas fisik dalam data.',

      'Nilai r = -0.65 tidak berarti aktivitas fisik berkurang sebesar 65%.',

      'Spearman correlation digunakan untuk menggambarkan hubungan monoton berdasarkan peringkat data.',

      'Kekuatan korelasi perlu ditafsirkan berdasarkan konteks, distribusi, kualitas pengukuran, dan scatterplot.',

      'Correlation does not imply causation, artinya korelasi tidak otomatis membuktikan sebab-akibat.',
    ],

    [
      '19. Interpretasi Linear Regression Coefficient',

      'Linear Regression Coefficient atau Beta menunjukkan perubahan rata-rata outcome yang diperkirakan untuk setiap perubahan satu unit prediktor.',

      'Contohnya, outcome adalah aktivitas fisik dalam menit per minggu.',

      'Prediktor adalah durasi caregiving dalam jam per hari.',

      'Jika Beta = -20, setiap tambahan satu jam caregiving per hari berhubungan dengan aktivitas fisik yang rata-rata 20 menit per minggu lebih rendah.',

      'Dalam regresi multivariabel, interpretasi tersebut berlaku dengan kovariat lain dalam model dianggap tetap.',

      'Satuan koefisien bergantung pada satuan outcome dan prediktor.',

      'Jika prediktor diubah dari jam menjadi menit, nilai koefisien juga berubah meskipun hubungan dasarnya sama.',

      'Koefisien regresi harus ditafsirkan berdasarkan bentuk model, transformasi, interaksi, dan pengkodean variabel.',
    ],

    [
      '20. Interpretasi Intercept',

      'Intercept atau B0 adalah nilai outcome yang diprediksi ketika seluruh prediktor numerik bernilai nol dan variabel kategorik berada pada kelompok referensinya.',

      'Misalnya, model regresi sederhana adalah Physical Activity = 200 - 20 × Caregiving Hours.',

      'Intercept sebesar 200 menunjukkan prediksi aktivitas fisik sebesar 200 menit per minggu ketika caregiving bernilai nol jam per hari.',

      'Jika caregiving adalah tiga jam per hari, prediksi aktivitas fisik adalah 200 - 20 × 3 = 140 menit per minggu.',

      'Intercept tidak selalu memiliki arti praktis.',

      'Contohnya, model yang memasukkan usia tanpa centering dapat menghasilkan intercept untuk usia nol tahun, padahal penelitian hanya melibatkan wanita lanjut usia.',

      'Peneliti harus memperhatikan apakah nilai nol pada prediktor berada dalam konteks yang masuk akal.',
    ],

    [
      '21. Interpretasi R-squared',

      'R-squared atau koefisien determinasi menggambarkan proporsi variasi outcome dalam data yang dijelaskan oleh model regresi linear dengan intercept.',

      'Contohnya, R-squared sebesar 0.35 berarti sekitar 35% variasi outcome dalam data dijelaskan oleh model tersebut.',

      'Nilai tersebut tidak berarti bahwa 35% peserta diprediksi dengan benar.',

      'Nilai tersebut juga tidak berarti bahwa prediktor menyebabkan 35% perubahan outcome.',

      'R-squared yang tinggi tidak menjamin model bebas dari bias atau memiliki interpretasi kausal.',

      'R-squared yang rendah tidak otomatis berarti penelitian tidak berguna.',

      'Dalam penelitian kesehatan, outcome sering dipengaruhi oleh banyak faktor biologis, sosial, dan lingkungan.',

      'Evaluasi model harus mempertimbangkan tujuan penelitian, diagnostik, dan ketepatan spesifikasi model.',
    ],

    [
      '22. Interpretasi Odds Ratio',

      'Odds Ratio atau OR membandingkan odds suatu outcome antara dua kelompok atau berdasarkan perubahan prediktor.',

      'Odds dihitung sebagai probabilitas kejadian dibagi probabilitas tidak terjadi.',

      'OR = 1 menunjukkan tidak terdapat perbedaan odds berdasarkan ukuran tersebut.',

      'OR lebih besar dari 1 menunjukkan odds yang lebih tinggi dibandingkan kelompok referensi.',

      'OR lebih kecil dari 1 menunjukkan odds yang lebih rendah.',

      'Misalnya, OR = 1.8 untuk aktivitas fisik rendah pada caregiver dibandingkan non-caregiver.',

      'Interpretasi: kelompok caregiver memiliki odds aktivitas fisik rendah sebesar 1.8 kali odds kelompok non-caregiver.',

      'Hal tersebut juga dapat dinyatakan sebagai odds yang 80% lebih tinggi.',

      'OR = 1.8 tidak otomatis berarti probabilitas atau risiko outcome meningkat sebesar 80%.',

      'Odds Ratio harus dibedakan dari Relative Risk, terutama ketika outcome sering terjadi.',
    ],

    [
      '23. Interpretasi Relative Risk',

      'Relative Risk atau Risk Ratio membandingkan risiko terjadinya outcome antara kelompok yang terpapar dan tidak terpapar.',

      'Misalnya, 30 dari 100 peserta caregiver mengalami suatu outcome baru selama periode follow-up.',

      'Pada kelompok non-caregiver, 15 dari 100 peserta mengalami outcome yang sama.',

      'Risiko kelompok caregiver adalah 30%.',

      'Risiko kelompok non-caregiver adalah 15%.',

      'Relative Risk adalah 0.30 dibagi 0.15, yaitu 2.0.',

      'Interpretasi: risiko outcome pada kelompok caregiver adalah dua kali risiko kelompok non-caregiver selama periode pengamatan tersebut.',

      'Relative Risk sebesar 2.0 juga dapat dinyatakan sebagai risiko relatif yang 100% lebih tinggi.',

      'Relative Risk berbeda dari selisih risiko absolut, yang dalam contoh tersebut adalah 15 poin persentase.',

      'Dalam studi potong lintang, perbandingan prevalensi disebut Prevalence Ratio, bukan risiko kejadian baru selama follow-up.',
    ],

    [
      '24. Absolute Effect dan Relative Effect',

      'Relative Effect menjelaskan besar perbedaan dibandingkan nilai pada kelompok referensi.',

      'Absolute Effect menjelaskan selisih langsung antara dua nilai.',

      'Misalnya, risiko suatu penyakit meningkat dari 1% menjadi 2%.',

      'Relative Risk adalah 2.0, sehingga risiko relatif meningkat 100%.',

      'Namun, peningkatan risiko absolut hanya sebesar satu poin persentase.',

      'Jika risiko meningkat dari 20% menjadi 40%, Relative Risk juga sebesar 2.0.',

      'Pada contoh kedua, peningkatan risiko absolut adalah 20 poin persentase.',

      'Kedua contoh memiliki efek relatif yang sama, tetapi konsekuensi absolut yang berbeda.',

      'Peneliti sebaiknya melaporkan ukuran absolut dan relatif apabila keduanya relevan dan dapat diestimasi dengan tepat.',
    ],

    [
      '25. Reference Group atau Kelompok Referensi',

      'Reference Group adalah kelompok yang digunakan sebagai dasar pembanding dalam analisis statistik.',

      'Contohnya, caregiving_status memiliki kode 0 untuk non-caregiver dan 1 untuk caregiver.',

      'Jika non-caregiver menjadi kelompok referensi, koefisien caregiver menunjukkan perbandingan caregiver terhadap non-caregiver.',

      'Jika kelompok referensi dibalik, arah perbandingan juga berubah.',

      'Misalnya, OR caregiver dibanding non-caregiver adalah 2.0.',

      'Jika perbandingan dibalik, OR non-caregiver dibanding caregiver adalah 1 dibagi 2.0, yaitu 0.5.',

      'Kedua hasil menggambarkan perbandingan yang sama dari arah yang berbeda.',

      'Sebelum menafsirkan output SAS, selalu periksa kelompok referensi dan kategori outcome yang dimodelkan.',
    ],

    [
      '26. Crude Estimate dan Adjusted Estimate',

      'Crude Estimate adalah estimasi hubungan sebelum dilakukan penyesuaian terhadap kovariat tertentu.',

      'Adjusted Estimate adalah estimasi hubungan setelah kovariat yang ditentukan dimasukkan ke dalam model.',

      'Misalnya, crude Beta antara caregiving dan aktivitas fisik adalah -30 menit per minggu.',

      'Setelah penyesuaian terhadap usia dan BMI, adjusted Beta menjadi -18 menit per minggu.',

      'Perubahan estimasi menunjukkan bahwa hasil berbeda setelah mempertimbangkan kovariat dalam model.',

      'Perubahan tersebut dapat berkaitan dengan confounding, perbedaan sampel analisis, bentuk model, atau karakteristik ukuran efek.',

      'Khusus Odds Ratio, perubahan crude dan adjusted OR juga dapat terjadi karena sifat non-collapsibility meskipun tidak terdapat confounding.',

      'Adjusted Estimate tidak otomatis merupakan estimasi yang bebas bias atau efek kausal.',

      'Pemilihan kovariat harus berdasarkan pertanyaan penelitian dan kerangka ilmiah.',
    ],

    [
      '27. Interpretasi Hasil yang Tidak Signifikan',

      'Hasil yang tidak signifikan menunjukkan bahwa bukti belum memenuhi batas keputusan statistik yang ditentukan.',

      'Contohnya, OR = 1.4 dengan 95% CI 0.9 sampai 2.1 dan p-value = 0.12.',

      'Estimasi titik menunjukkan odds yang lebih tinggi pada kelompok yang dibandingkan.',

      'Namun, confidence interval masih mencakup nilai tanpa asosiasi, yaitu 1.',

      'Interval tersebut juga mencakup kemungkinan odds yang lebih rendah maupun peningkatan odds yang cukup besar.',

      'Oleh karena itu, tidak tepat menyimpulkan bahwa hubungan pasti tidak ada.',

      'Interpretasi yang lebih tepat adalah bahwa estimasi menunjukkan kecenderungan peningkatan odds, tetapi bukti belum cukup presisi untuk menentukan arah dan besarnya asosiasi dengan jelas.',

      'Membuktikan kesetaraan atau tidak adanya efek yang penting membutuhkan pendekatan dan batas kesetaraan yang sesuai.',
    ],

    [
      '28. Multiple Comparisons dan P-hacking',

      'Multiple Comparisons terjadi ketika peneliti melakukan banyak pengujian statistik dalam satu penelitian.',

      'Semakin banyak hipotesis yang diuji, semakin besar kemungkinan menemukan setidaknya satu hasil signifikan secara kebetulan apabila banyak hipotesis nol benar.',

      'P-hacking adalah praktik memilih data, variabel, kelompok, atau metode analisis secara tidak transparan untuk memperoleh hasil yang signifikan.',

      'Contohnya, mencoba berbagai kombinasi kovariat hingga p-value menjadi lebih kecil dari 0.05, kemudian hanya melaporkan model tersebut.',

      'Praktik ini dapat menghasilkan kesimpulan yang tidak dapat dipercaya.',

      'Peneliti perlu membedakan analisis utama yang direncanakan dan analisis eksploratif.',

      'Jika diperlukan, gunakan metode pengendalian multiple comparisons yang sesuai dengan tujuan penelitian.',

      'Laporkan hasil penting secara transparan, termasuk hasil yang tidak signifikan.',
    ],

    [
      '29. Association vs Causation',

      'Association berarti terdapat hubungan statistik antara dua variabel.',

      'Causation berarti perubahan pada suatu faktor benar-benar menyebabkan perubahan pada outcome dalam kerangka kausal yang ditentukan.',

      'Misalnya, durasi caregiving yang lebih tinggi ditemukan berhubungan dengan aktivitas fisik yang lebih rendah.',

      'Hubungan tersebut dapat terjadi karena keterbatasan waktu, kondisi kesehatan, usia, tanggung jawab keluarga, atau faktor lain.',

      'Dalam penelitian potong lintang, paparan dan outcome sering diukur pada periode yang sama.',

      'Hal tersebut dapat menyulitkan peneliti memastikan urutan waktu dan menyingkirkan reverse causation.',

      'Hasil regresi yang signifikan tidak otomatis membuktikan sebab-akibat.',

      'Gunakan istilah associated with, related to, atau was associated with ketika bukti kausal belum memadai.',

      'Klaim kausal memerlukan desain, asumsi, dan bukti yang mendukung.',
    ],

    [
      '30. Mempertimbangkan Bias dan Confounding',

      'Interpretasi statistik tidak boleh hanya berfokus pada angka yang dihasilkan oleh model.',

      'Selection Bias dapat terjadi ketika proses pemilihan peserta atau masuknya peserta ke dalam analisis menghasilkan estimasi yang menyimpang.',

      'Information Bias dapat terjadi karena kesalahan pengukuran atau pencatatan informasi.',

      'Confounding terjadi ketika hubungan antara paparan dan outcome terdistorsi oleh faktor lain yang relevan secara kausal.',

      'Missing Data juga dapat memengaruhi presisi dan menimbulkan bias dalam kondisi tertentu.',

      'Confidence Interval dan p-value yang dihasilkan oleh model biasa tidak secara otomatis memperhitungkan seluruh sumber bias tersebut.',

      'Sebuah hasil dapat sangat signifikan dan presisi tetapi tetap menyimpang dari parameter yang ingin diketahui.',

      'Peneliti perlu mempertimbangkan validitas internal sebelum menarik kesimpulan.',
    ],

    [
      '31. Generalizability atau Kemampuan Generalisasi',

      'Generalizability menunjukkan sejauh mana hasil penelitian dapat diterapkan pada populasi yang menjadi target.',

      'Misalnya, penelitian dilakukan terhadap 200 wanita lanjut usia di satu wilayah di Jepang.',

      'Hasil penelitian tersebut tidak otomatis berlaku untuk seluruh wanita lanjut usia di dunia.',

      'Perbedaan budaya, pola makan, sistem pelayanan kesehatan, kondisi ekonomi, dan karakteristik caregiving dapat memengaruhi hasil.',

      'Metode sampling, kriteria inklusi, tingkat partisipasi, dan nonrespons juga perlu diperhatikan.',

      'Peneliti harus membedakan populasi yang diteliti dengan populasi yang ingin menjadi sasaran kesimpulan.',

      'Generalisasi harus didasarkan pada kesesuaian karakteristik dan bukti, bukan hanya signifikansi statistik.',
    ],

    [
      '32. Cara Membaca Output SAS',

      'Saat membaca output SAS, mulailah dengan memastikan dataset, outcome, prediktor, dan jumlah observasi yang dianalisis.',

      'Pada PROC REG, tabel Parameter Estimates menampilkan estimasi koefisien, standard error, statistik t, dan p-value.',

      'Opsi CLB menampilkan confidence interval untuk koefisien regresi.',

      'Pada PROC LOGISTIC, tabel Parameter Estimates menampilkan koefisien pada skala log-odds.',

      'Koefisien tersebut dapat diubah menjadi Odds Ratio menggunakan exp(Beta), sesuai spesifikasi model.',

      'Tabel Odds Ratio Estimates memberikan hasil pada skala odds ratio yang sering lebih mudah diinterpretasikan.',

      'Pada PROC CORR, perhatikan jenis korelasi, nilai koefisien, jumlah pasangan observasi yang tersedia, dan p-value.',

      'Pada PROC TTEST, perhatikan kelompok pembanding, selisih rata-rata, confidence interval, dan asumsi varians.',

      'Periksa SAS Log untuk memastikan tidak terdapat error, masalah konvergensi, atau peringatan penting.',

      'Jangan hanya mencari kolom Pr > |t| atau Pr > ChiSq dan mengabaikan informasi lainnya.',
    ],

    [
      '33. Menuliskan Hasil dalam Kalimat Ilmiah',

      'Kalimat hasil penelitian yang baik menjelaskan variabel yang dibandingkan, arah hubungan, besar estimasi, satuan, dan ketidakpastian.',

      'Contoh yang kurang lengkap: caregiving berpengaruh signifikan terhadap aktivitas fisik dengan p-value 0.003.',

      'Contoh yang lebih tepat: setiap tambahan satu jam caregiving per hari berhubungan dengan aktivitas fisik yang rata-rata 20 menit per minggu lebih rendah setelah penyesuaian terhadap usia dan BMI.',

      'Hasil tersebut dapat dilengkapi dengan adjusted Beta = -20, 95% CI -33 sampai -7, dan p = 0.003.',

      'Dalam bahasa Inggris: Each additional hour of caregiving per day was associated with 20 fewer minutes of physical activity per week after adjustment for age and BMI.',

      'Gunakan bahasa yang sesuai dengan desain penelitian dan hindari klaim kausal yang tidak didukung.',

      'Laporkan estimasi efek dan confidence interval, bukan hanya menyatakan significant atau not significant.',
    ],

    [
      '34. Results vs Discussion',

      'Results adalah bagian penelitian yang menyajikan hasil analisis secara objektif.',

      'Bagian Results biasanya berisi karakteristik peserta, tabel, grafik, estimasi efek, confidence interval, dan hasil analisis lainnya.',

      'Discussion adalah bagian yang menjelaskan makna hasil, kemungkinan mekanisme, hubungan dengan penelitian sebelumnya, keterbatasan, dan implikasi.',

      'Contoh Results: durasi caregiving berhubungan negatif dengan aktivitas fisik setelah penyesuaian terhadap usia dan BMI.',

      'Contoh Discussion: salah satu kemungkinan penjelasan adalah bahwa tanggung jawab caregiving membatasi waktu yang tersedia untuk aktivitas fisik.',

      'Penjelasan dalam Discussion harus dibedakan dari mekanisme yang benar-benar telah diuji.',

      'Jangan menyajikan dugaan sebagai fakta yang telah dibuktikan oleh analisis statistik.',
    ],

    [
      '35. Interpretasi dalam Nutritional Epidemiology',

      'Dalam penelitian epidemiologi gizi, hasil statistik perlu dikaitkan dengan pola makan, status kesehatan, perilaku, dan karakteristik populasi.',

      'Misalnya, tambahan satu jam caregiving per hari berhubungan dengan dietary score yang rata-rata dua poin lebih rendah.',

      'Peneliti perlu mengetahui bagaimana dietary score dihitung dan apa arti perubahan dua poin pada instrumen tersebut.',

      'Jika dietary score memiliki rentang 0 sampai 100, perubahan dua poin belum tentu memiliki arti kesehatan yang sama dengan perubahan dua poin pada instrumen lain.',

      'Peneliti juga perlu mempertimbangkan kualitas dietary assessment, variasi konsumsi makanan, measurement error, dan kemungkinan confounding.',

      'Hasil penelitian dapat membantu mengidentifikasi kelompok yang mungkin membutuhkan perhatian atau dukungan lebih lanjut.',

      'Namun, rekomendasi intervensi harus mempertimbangkan keseluruhan bukti, bukan hanya satu hasil statistik yang signifikan.',
    ],

    [
      '36. Prinsip Interpretasi Statistik yang Baik',

      'Mulailah dengan pertanyaan penelitian, bukan dengan p-value.',

      'Identifikasi jenis outcome, paparan, model, dan kelompok referensi.',

      'Jelaskan arah dan besar estimasi menggunakan satuan yang tepat.',

      'Perhatikan confidence interval dan tingkat ketidakpastian.',

      'Nilai kepentingan klinis, praktis, atau kesehatan masyarakat.',

      'Pertimbangkan kualitas data, bias, confounding, dan asumsi model.',

      'Bedakan asosiasi dari hubungan sebab-akibat.',

      'Laporkan hasil signifikan maupun tidak signifikan secara transparan.',

      'Batasi kesimpulan sesuai desain dan populasi penelitian.',

      'Interpretasi statistik yang baik bukan mencari hasil yang diinginkan, tetapi menjelaskan secara jujur apa yang dapat dan tidak dapat disimpulkan dari data.',
    ],
  ],

  example: `
    STUDI KASUS

    Statistical Interpretation in
    Nutritional Epidemiology


    1. PERTANYAAN PENELITIAN

    Apakah durasi caregiving berhubungan
    dengan kebiasaan makan dan aktivitas
    fisik pada wanita lanjut usia?


    2. KARAKTERISTIK PENELITIAN

    Desain:
    Cross-sectional study.

    Jumlah peserta:
    200 wanita lanjut usia.

    Exposure:
    Caregiving Hours.

    Outcomes:
    Dietary Score.
    Physical Activity.

    Covariates:
    Usia dan BMI.


    3. HASIL ANALISIS DESKRIPTIF

    Caregiver:
    100 peserta.

    Non-caregiver:
    100 peserta.

    Mean Physical Activity:

    Caregiver:
    120 menit/minggu.

    Non-caregiver:
    180 menit/minggu.


    4. INTERPRETASI MEAN DIFFERENCE

    Mean Difference:

    = 120 - 180
    = -60 menit/minggu.

    95% CI:
    -85 sampai -35.

    p-value:
    < 0.001.

    Interpretasi:

    Kelompok caregiver memiliki aktivitas
    fisik rata-rata 60 menit per minggu
    lebih rendah dibandingkan kelompok
    non-caregiver.

    Confidence Interval tidak mencakup 0.

    Hasil memenuhi kriteria signifikansi
    statistik pada alpha 0.05.

    Namun, perbandingan ini belum
    memperhitungkan faktor lain.


    5. HASIL ANALISIS KORELASI

    Caregiving Hours vs Physical Activity:

    Pearson r = -0.45.

    p-value < 0.001.

    Interpretasi:

    Terdapat hubungan linear negatif
    antara durasi caregiving dan
    aktivitas fisik.

    Peserta dengan durasi caregiving
    lebih tinggi cenderung memiliki
    aktivitas fisik lebih rendah.

    Nilai r = -0.45 tidak berarti
    aktivitas fisik berkurang 45%.


    6. CRUDE LINEAR REGRESSION

    Predictor:
    Caregiving Hours.

    Outcome:
    Physical Activity.

    Beta = -28.

    95% CI:
    -40 sampai -16.

    p-value < 0.001.

    Interpretasi:

    Setiap tambahan satu jam caregiving
    per hari berhubungan dengan aktivitas
    fisik yang rata-rata 28 menit per
    minggu lebih rendah.

    Model belum disesuaikan terhadap
    kovariat.


    7. ADJUSTED LINEAR REGRESSION

    Model:

    Physical Activity =
      Caregiving Hours
      + Age
      + BMI.

    Hasil:

    Caregiving Hours:

    Beta = -20.

    Standard Error = 6.5.

    95% CI:
    -32.8 sampai -7.2.

    p-value = 0.002.


    Age:

    Beta = -3.

    95% CI:
    -5.5 sampai -0.5.

    p-value = 0.019.


    BMI:

    Beta = -2.

    95% CI:
    -5 sampai 1.

    p-value = 0.19.


    8. INTERPRETASI CAREGIVING HOURS

    Beta = -20.

    Tanda negatif menunjukkan arah
    hubungan yang negatif.

    Setiap tambahan satu jam caregiving
    per hari berhubungan dengan aktivitas
    fisik yang rata-rata 20 menit per
    minggu lebih rendah, dengan usia
    dan BMI dianggap tetap dalam model.

    Confidence Interval:

    -32.8 sampai -7.2.

    Interval tidak mencakup angka 0.

    Estimasi menunjukkan asosiasi negatif
    berdasarkan model yang digunakan.


    9. INTERPRETASI AGE

    Beta = -3.

    Setiap tambahan satu tahun usia
    berhubungan dengan aktivitas fisik
    yang rata-rata tiga menit per minggu
    lebih rendah, dengan durasi caregiving
    dan BMI dianggap tetap dalam model.


    10. INTERPRETASI BMI

    Beta = -2.

    95% CI:
    -5 sampai 1.

    p-value = 0.19.

    Estimasi menunjukkan arah negatif.

    Namun, interval masih mencakup
    nilai 0 dan nilai positif.

    Bukti belum cukup untuk menentukan
    arah dan besar asosiasi BMI secara
    meyakinkan berdasarkan model tersebut.

    Tidak tepat menyimpulkan bahwa BMI
    pasti tidak memiliki hubungan.


    11. CRUDE VS ADJUSTED ESTIMATE

    Crude Beta:
    -28 menit/minggu.

    Adjusted Beta:
    -20 menit/minggu.

    Estimasi berubah setelah memasukkan
    usia dan BMI ke dalam model.

    Peneliti perlu mempertimbangkan
    peran kovariat, sampel analisis,
    dan spesifikasi model.

    Perubahan tersebut tidak otomatis
    membuktikan adanya confounding.


    12. HASIL LOGISTIC REGRESSION

    Outcome:
    Low Physical Activity.

    0 = No.
    1 = Yes.

    Exposure:
    Caregiving Status.

    Reference:
    Non-caregiver.

    Adjusted OR = 1.8.

    95% CI:
    1.1 sampai 2.9.

    p-value = 0.02.

    Interpretasi:

    Kelompok caregiver memiliki odds
    aktivitas fisik rendah sebesar
    1.8 kali odds kelompok non-caregiver,
    setelah penyesuaian terhadap usia
    dan BMI.

    Odds tersebut 80% lebih tinggi.

    Namun, hal ini tidak berarti bahwa
    probabilitas aktivitas fisik rendah
    meningkat sebesar 80%.


    13. HASIL DIETARY SCORE

    Adjusted Beta = -1.5.

    95% CI:
    -3.4 sampai 0.4.

    p-value = 0.12.

    Interpretasi:

    Setiap tambahan satu jam caregiving
    per hari berhubungan dengan dietary
    score yang diperkirakan 1.5 poin
    lebih rendah.

    Namun, estimasi belum cukup presisi
    karena confidence interval masih
    mencakup nilai tanpa asosiasi.

    Tidak dapat disimpulkan bahwa
    hubungan pasti tidak ada.


    14. RELEVANSI PRAKTIS

    Peneliti perlu mempertimbangkan:

    - Apakah perbedaan 20 menit aktivitas
      fisik per minggu penting?

    - Apakah perubahan dietary score
      sebesar 1.5 poin memiliki makna
      kesehatan?

    - Apakah hasil konsisten dengan
      penelitian sebelumnya?

    - Apakah terdapat faktor lain yang
      belum dimasukkan ke dalam model?


    15. KETERBATASAN PENELITIAN

    Penelitian menggunakan desain
    cross-sectional.

    Paparan dan outcome diukur dalam
    periode yang sama.

    Oleh karena itu, urutan waktu
    belum dapat dipastikan.

    Kemungkinan keterbatasan lain:

    - Residual confounding.
    - Selection bias.
    - Measurement error.
    - Missing data.
    - Keterbatasan generalisasi.

    Hasil tidak dapat langsung
    digunakan untuk membuktikan
    hubungan sebab-akibat.


    16. PENULISAN RESULTS

    Bahasa Indonesia:

    Setelah penyesuaian terhadap usia
    dan BMI, durasi caregiving yang
    lebih tinggi berhubungan dengan
    aktivitas fisik yang lebih rendah
    (Beta = -20; 95% CI: -32.8 hingga
    -7.2; p = 0.002).

    Bahasa Inggris:

    After adjustment for age and BMI,
    each additional hour of caregiving
    per day was associated with
    20 fewer minutes of physical
    activity per week
    (Beta = -20; 95% CI: -32.8 to -7.2;
    p = 0.002).


    17. PENULISAN DISCUSSION

    Bahasa Inggris:

    The findings suggest that longer
    caregiving duration may be associated
    with lower physical activity among
    older women.

    One possible explanation is that
    caregiving responsibilities limit
    the time available for physical
    activity.

    However, the cross-sectional design
    prevents firm conclusions regarding
    temporality and causality.


    18. KESIMPULAN

    Durasi caregiving yang lebih tinggi
    ditemukan berhubungan dengan
    aktivitas fisik yang lebih rendah.

    Estimasi hubungan dengan dietary
    score masih memiliki ketidakpastian
    yang cukup besar.

    Penelitian lebih lanjut diperlukan
    untuk memahami mekanisme dan
    kemungkinan hubungan kausal.

    Seluruh angka dalam studi kasus
    ini merupakan ilustrasi pembelajaran,
    bukan hasil penelitian sebenarnya.
  `,

  quiz: {
    question:
      'Sebuah penelitian menghasilkan adjusted OR = 1.5, 95% CI = 0.8 sampai 2.8, dan p-value = 0.20. Bagaimana interpretasi yang paling tepat?',

    options: [
      'Estimasi menunjukkan odds yang 50% lebih tinggi, tetapi interval masih mencakup nilai tanpa asosiasi dan ketidakpastiannya cukup besar',
      'Paparan pasti meningkatkan risiko outcome sebesar 50%',
      'Tidak terdapat hubungan sama sekali karena p-value lebih besar dari 0.05',
      'Hipotesis nol memiliki probabilitas 20% untuk benar',
    ],

    answer:
      'Estimasi menunjukkan odds yang 50% lebih tinggi, tetapi interval masih mencakup nilai tanpa asosiasi dan ketidakpastiannya cukup besar',

    explanation:
      'Odds Ratio sebesar 1.5 menunjukkan estimasi odds yang 50% lebih tinggi dibandingkan referensi. Namun, confidence interval 0.8 sampai 2.8 mencakup angka 1 serta kemungkinan asosiasi negatif dan positif. P-value sebesar 0.20 tidak membuktikan bahwa hubungan tidak ada dan bukan probabilitas hipotesis nol benar.',
  },

  glossary: [
    [
      'Statistical Interpretation',
      'Proses memberikan makna terhadap hasil analisis statistik berdasarkan pertanyaan dan konteks penelitian.',
    ],
    [
      'Statistical Output',
      'Hasil perhitungan statistik yang dihasilkan oleh software atau prosedur analisis.',
    ],
    [
      'Effect Estimate',
      'Nilai yang diperoleh dari data untuk memperkirakan besar hubungan atau perbedaan.',
    ],
    [
      'Effect Size',
      'Ukuran yang menggambarkan besar hubungan atau perbedaan.',
    ],
    [
      'Direction of Association',
      'Arah hubungan antara paparan atau prediktor dengan outcome.',
    ],
    [
      'Null Hypothesis',
      'Hipotesis yang biasanya menyatakan tidak terdapat hubungan atau perbedaan pada parameter yang diuji.',
    ],
    [
      'Alternative Hypothesis',
      'Hipotesis alternatif terhadap hipotesis nol.',
    ],
    [
      'P-value',
      'Probabilitas memperoleh statistik uji setidaknya sama ekstrem dengan hasil pengamatan apabila hipotesis nol dan asumsi pengujian berlaku.',
    ],
    [
      'Alpha',
      'Batas tingkat kesalahan tipe I yang ditentukan dalam prosedur pengujian hipotesis.',
    ],
    [
      'Confidence Interval',
      'Interval yang menggambarkan ketidakpastian estimasi berdasarkan prosedur statistik tertentu.',
    ],
    [
      'Standard Error',
      'Ukuran variasi sampling suatu estimator.',
    ],
    [
      'Precision',
      'Tingkat ketepatan estimasi dalam kaitannya dengan variasi acak.',
    ],
    [
      'Null Value',
      'Nilai parameter yang menunjukkan tidak adanya hubungan atau perbedaan pada ukuran yang digunakan.',
    ],
    [
      'Statistical Significance',
      'Kondisi ketika hasil memenuhi kriteria keputusan statistik yang telah ditentukan.',
    ],
    [
      'Clinical Significance',
      'Makna penting suatu hasil terhadap kesehatan atau kondisi klinis.',
    ],
    [
      'Practical Significance',
      'Makna penting suatu hasil dalam penerapan kehidupan nyata.',
    ],
    [
      'Type I Error',
      'Kesalahan menolak hipotesis nol ketika hipotesis nol benar.',
    ],
    [
      'Type II Error',
      'Kesalahan gagal menolak hipotesis nol ketika alternatif tertentu benar.',
    ],
    [
      'Statistical Power',
      'Probabilitas menolak hipotesis nol ketika alternatif tertentu benar.',
    ],
    [
      'Mean Difference',
      'Selisih rata-rata antara dua kelompok atau kondisi.',
    ],
    [
      'Cohen d',
      'Ukuran selisih rata-rata yang dinyatakan dalam satuan simpangan baku tertentu.',
    ],
    [
      'Correlation Coefficient',
      'Ukuran arah dan kekuatan hubungan linear atau monoton, tergantung jenis korelasi.',
    ],
    [
      'Regression Coefficient',
      'Parameter yang menggambarkan hubungan prediktor dengan outcome berdasarkan model regresi.',
    ],
    [
      'Intercept',
      'Nilai outcome yang diprediksi ketika prediktor numerik bernilai nol dan kategori berada pada referensinya.',
    ],
    [
      'R-squared',
      'Proporsi variasi outcome dalam data yang dijelaskan oleh model regresi linear dengan intercept.',
    ],
    [
      'Odds',
      'Perbandingan probabilitas terjadinya suatu kejadian dengan probabilitas tidak terjadinya kejadian.',
    ],
    [
      'Odds Ratio',
      'Perbandingan odds suatu outcome antara kelompok atau nilai prediktor tertentu.',
    ],
    [
      'Relative Risk',
      'Perbandingan risiko outcome antara dua kelompok selama periode tertentu.',
    ],
    [
      'Prevalence Ratio',
      'Perbandingan prevalensi outcome antara dua kelompok.',
    ],
    [
      'Absolute Effect',
      'Perbedaan langsung antara dua nilai pada skala asli.',
    ],
    [
      'Relative Effect',
      'Ukuran hubungan atau perbedaan relatif terhadap suatu nilai pembanding.',
    ],
    [
      'Reference Group',
      'Kelompok yang digunakan sebagai dasar pembanding.',
    ],
    [
      'Crude Estimate',
      'Estimasi hubungan sebelum penyesuaian terhadap kovariat tertentu.',
    ],
    [
      'Adjusted Estimate',
      'Estimasi hubungan setelah mempertimbangkan kovariat dalam model.',
    ],
    [
      'Association',
      'Hubungan statistik antara dua atau lebih variabel.',
    ],
    [
      'Causation',
      'Hubungan sebab-akibat dalam kerangka kausal tertentu.',
    ],
    [
      'Residual Confounding',
      'Confounding yang masih tersisa setelah upaya penyesuaian dilakukan.',
    ],
    [
      'Multiple Comparisons',
      'Pelaksanaan beberapa pengujian statistik dalam suatu penelitian.',
    ],
    [
      'P-hacking',
      'Pemilihan analisis secara tidak transparan untuk memperoleh hasil signifikan.',
    ],
    [
      'Generalizability',
      'Sejauh mana hasil penelitian dapat diterapkan pada populasi target.',
    ],
  ],

  takeaways: [
    'Interpretasi statistik memberikan makna terhadap angka yang dihasilkan oleh analisis.',
    'Mulailah dari pertanyaan penelitian, bukan dari p-value.',
    'Effect Size menjelaskan besar hubungan atau perbedaan.',
    'Arah hubungan harus ditafsirkan berdasarkan pengkodean variabel.',
    'P-value bukan probabilitas hipotesis nol benar.',
    'P-value kecil tidak otomatis menunjukkan efek yang besar.',
    'Confidence Interval menggambarkan ketidakpastian estimasi.',
    'Confidence Interval sempit menunjukkan presisi, bukan jaminan bebas bias.',
    'Null Value untuk ukuran selisih biasanya adalah 0.',
    'Null Value untuk ukuran rasio biasanya adalah 1.',
    'Signifikansi statistik berbeda dari kepentingan klinis dan praktis.',
    'Hasil yang tidak signifikan tidak membuktikan bahwa hubungan tidak ada.',
    'Correlation Coefficient bukan persentase perubahan outcome.',
    'Regression Coefficient harus ditafsirkan menggunakan satuan variabel.',
    'Odds Ratio berbeda dari Relative Risk.',
    'Efek absolut dan relatif memberikan informasi yang berbeda.',
    'Kelompok referensi menentukan arah interpretasi perbandingan.',
    'Adjusted Estimate tidak otomatis bebas dari confounding.',
    'Association tidak otomatis membuktikan causation.',
    'Bias, missing data, dan asumsi model memengaruhi validitas hasil.',
    'Hindari p-hacking dan pelaporan hasil secara selektif.',
    'Laporkan estimasi efek, confidence interval, dan p-value secara transparan.',
    'Kesimpulan harus sesuai dengan desain dan populasi penelitian.',
    'Tujuan statistik adalah memahami bukti, bukan sekadar mendapatkan p-value kurang dari 0.05.',
    "Tuliskan hasil sesuai estimand dan rancangan; jangan mengubah ukuran asosiasi menjadi bukti kausal atau menyamakan p kecil dengan efek besar.",
  ],
})