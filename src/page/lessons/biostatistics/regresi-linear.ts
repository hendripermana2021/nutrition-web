
import type { StudyLesson } from '../lessonTypes'

// Pengayaan: Ivo Yuliana (2026), Associations of Caregiving Time with Dietary Habits and Lifestyles Among Japanese Adults, tesis S2 Ehime University.
// Angka yang eksplisit dirujuk ke tabel tesis berasal dari dokumen; seluruh data latihan dan usulan S3 bukan hasil penelitian asli.

const lesson: StudyLesson = {
  topic: 'Regresi Linear',
  englishTitle: 'Linear Regression',

  introduction:
    'Regresi linear merupakan metode statistik yang digunakan untuk memodelkan hubungan antara variabel outcome numerik dan satu atau lebih variabel prediktor. Metode ini membantu peneliti memahami bagaimana rata-rata outcome berubah ketika nilai prediktor berubah, memperkirakan nilai outcome, dan mengevaluasi asosiasi setelah mempertimbangkan variabel lain. Dalam penelitian kesehatan dan gizi, regresi linear dapat digunakan untuk mempelajari hubungan antara asupan energi, usia, berat badan, durasi caregiving, aktivitas fisik, dan berbagai indikator kesehatan. Namun, model regresi memiliki asumsi dan keterbatasan. Hubungan yang ditemukan tidak otomatis membuktikan sebab-akibat.',

  objectives: [
    'Memahami konsep dasar regresi linear.',
    'Membedakan regresi linear sederhana dan berganda.',
    'Mengidentifikasi outcome dan prediktor.',
    'Memahami persamaan regresi linear.',
    'Menafsirkan intersep dan slope.',
    'Menghitung nilai prediksi secara manual.',
    'Menghitung dan memahami residual.',
    'Memahami metode Ordinary Least Squares.',
    'Memahami Sum of Squared Errors.',
    'Menafsirkan koefisien determinasi atau R².',
    'Memahami adjusted R².',
    'Membedakan koefisien crude dan adjusted.',
    'Memahami pengaruh confounding.',
    'Mengenali asumsi regresi linear.',
    'Melakukan pemeriksaan residual.',
    'Mengenali heteroskedastisitas dan multikolinearitas.',
    'Memahami outlier, leverage, dan influential observation.',
    'Membaca interval kepercayaan koefisien regresi.',
    'Membedakan confidence interval dan prediction interval.',
    'Menginterpretasikan hasil regresi dalam penelitian kesehatan dan gizi.',
    "Menginterpretasikan slope kontinu dan kontras kategori serta memilih model regresi berdasarkan estimand tesis dan S3.",
  ],

  analogy:
    "Bayangkan titik-titik jam belajar dan nilai ujian pada grafik. Regresi linear menarik garis yang paling sesuai dengan pola titik. Kemiringannya menunjukkan perubahan nilai prediksi untuk satu unit tambahan jam belajar.",

  map: [
    'Tentukan pertanyaan penelitian',
    'Identifikasi outcome numerik',
    'Identifikasi prediktor',
    'Periksa distribusi data',
    'Buat scatterplot',
    'Estimasi model regresi',
    'Hitung nilai prediksi',
    'Hitung residual',
    'Evaluasi kecocokan model',
    'Periksa asumsi',
    'Evaluasi koefisien dan interval kepercayaan',
    'Interpretasikan hasil',
  ],

  formula:
    'Y = β₀ + β₁X + ε | Ŷ = b₀ + b₁X | e = Y − Ŷ | SSE = Σeᵢ² | R² = 1 − SSE/SST',

  sections: [
    {
      title: '1. Apa itu regresi linear?',
      paragraphs: [
        'Regresi linear adalah metode statistik untuk menggambarkan hubungan antara outcome numerik dan satu atau lebih prediktor.',
        'Tujuan model dapat berupa deskripsi hubungan, prediksi outcome, atau estimasi asosiasi setelah mempertimbangkan variabel lain.',
        'Regresi linear memperkirakan nilai rata-rata outcome berdasarkan informasi prediktor.',
        'Misalnya, peneliti dapat mempelajari hubungan antara durasi aktivitas fisik dan tekanan darah.',
        'Model regresi tidak harus mampu memprediksi setiap individu secara sempurna.',
        'Model merupakan penyederhanaan dari hubungan yang terdapat dalam dunia nyata.',
      ],
    },
    {
      title: '2. Korelasi dan regresi linear',
      paragraphs: [
        'Korelasi Pearson mengukur arah dan kekuatan hubungan linear antara dua variabel numerik.',
        'Regresi linear memodelkan outcome berdasarkan satu atau lebih prediktor.',
        'Korelasi bersifat simetris. Korelasi X dengan Y sama dengan korelasi Y dengan X.',
        'Regresi bersifat tidak simetris karena outcome dan prediktor memiliki peran berbeda.',
        'Regresi menghasilkan persamaan yang dapat digunakan untuk memperkirakan outcome.',
        'Koefisien korelasi tidak memiliki satuan, sedangkan koefisien regresi bergantung pada satuan variabel.',
      ],
    },
    {
      title: '3. Variabel dependen dan independen',
      paragraphs: [
        'Variabel dependen atau outcome merupakan variabel yang ingin dijelaskan atau diprediksi.',
        'Variabel independen atau prediktor merupakan variabel yang digunakan untuk menjelaskan variasi outcome.',
        'Outcome biasanya dilambangkan dengan Y.',
        'Prediktor biasanya dilambangkan dengan X.',
        'Dalam penelitian caregiving, durasi caregiving dapat menjadi prediktor dan aktivitas fisik menjadi outcome.',
        'Istilah variabel independen tidak berarti bahwa prediktor tersebut pasti independen secara statistik dari prediktor lainnya.',
        'Peran variabel ditentukan oleh pertanyaan penelitian.',
      ],
    },
    {
      title: '4. Simple linear regression',
      paragraphs: [
        'Regresi linear sederhana menggunakan satu prediktor untuk memodelkan outcome numerik.',
        'Persamaan model adalah Y = β₀ + β₁X + ε.',
        'β₀ merupakan intersep populasi.',
        'β₁ merupakan slope atau koefisien regresi populasi.',
        'ε merupakan komponen kesalahan atau variasi yang tidak dijelaskan oleh model.',
        'Parameter populasi biasanya tidak diketahui dan diestimasi menggunakan data sampel.',
        'Persamaan hasil estimasi dapat ditulis sebagai Ŷ = b₀ + b₁X.',
      ],
    },
    {
      title: '5. Multiple linear regression',
      paragraphs: [
        'Regresi linear berganda menggunakan dua atau lebih prediktor untuk memodelkan outcome numerik.',
        'Persamaan model dapat ditulis sebagai Y = β₀ + β₁X₁ + β₂X₂ + ... + βₖXₖ + ε.',
        'Setiap koefisien menunjukkan hubungan bersyarat antara prediktor tersebut dan outcome ketika prediktor lain dalam model dipertahankan tetap.',
        'Misalnya, aktivitas fisik dapat dimodelkan menggunakan durasi caregiving, usia, dan kondisi kesehatan.',
        'Regresi linear berganda berbeda dari multivariate regression, yang melibatkan beberapa outcome.',
        'Menambahkan prediktor tidak selalu memperbaiki kualitas model atau validitas kesimpulan.',
      ],
    },
    {
      title: '6. Scatterplot sebelum regresi',
      paragraphs: [
        'Scatterplot menampilkan pasangan nilai X dan Y sebagai titik pada grafik.',
        'Sumbu horizontal biasanya menunjukkan prediktor.',
        'Sumbu vertikal biasanya menunjukkan outcome.',
        'Scatterplot membantu mengenali arah hubungan, pola melengkung, pencilan, klaster, dan perubahan penyebaran data.',
        'Hubungan yang terlihat melengkung mungkin tidak sesuai dengan model garis lurus sederhana.',
        'Pemeriksaan visual sebaiknya dilakukan sebelum dan sesudah membentuk model.',
      ],
    },
    {
      title: '7. Intercept atau intersep',
      paragraphs: [
        'Intersep merupakan nilai rata-rata outcome yang diperkirakan ketika seluruh prediktor numerik bernilai nol dan prediktor kategorik berada pada kategori referensi.',
        'Pada persamaan Ŷ = 50 + 5X, intersep adalah 50.',
        'Ketika X = 0, nilai prediksi Y adalah 50.',
        'Intersep tidak selalu memiliki interpretasi praktis.',
        'Jika usia peserta berada antara 60 dan 85 tahun, intersep pada usia nol mungkin tidak memiliki makna ilmiah.',
        'Centering dapat membantu membuat intersep lebih mudah diinterpretasikan.',
      ],
    },
    {
      title: '8. Slope atau koefisien regresi',
      paragraphs: [
        'Slope menunjukkan perubahan rata-rata outcome yang diperkirakan untuk setiap kenaikan satu unit prediktor.',
        'Pada persamaan Ŷ = 50 + 5X, slope adalah 5.',
        'Setiap tambahan satu unit X berkaitan dengan kenaikan rata-rata Y sebesar 5 unit.',
        'Slope positif menunjukkan hubungan yang meningkat.',
        'Slope negatif menunjukkan hubungan yang menurun.',
        'Slope nol menunjukkan tidak adanya perubahan rata-rata linear menurut model.',
        'Interpretasi slope harus menyebutkan satuan prediktor dan outcome.',
        'Pada model dengan interaksi atau bentuk nonlinier, perubahan outcome dapat bergantung pada nilai prediktor lainnya.',
      ],
    },
    {
      title: '9. Satuan koefisien regresi',
      paragraphs: [
        'Koefisien regresi memiliki satuan outcome per satuan prediktor.',
        'Jika aktivitas fisik diukur dalam menit per minggu dan caregiving dalam jam per hari, slope memiliki satuan menit per minggu per tambahan satu jam caregiving per hari.',
        'Slope sebesar −15 berarti tambahan satu jam caregiving per hari berkaitan dengan rata-rata aktivitas fisik yang lebih rendah sebesar 15 menit per minggu.',
        'Mengubah satuan prediktor dapat mengubah angka koefisien tanpa mengubah hubungan yang dimodelkan.',
        'Karena itu, besar koefisien dari prediktor dengan satuan berbeda tidak dapat langsung dibandingkan sebagai ukuran kepentingan.',
      ],
    },
    {
      title: '10. Predicted value atau fitted value',
      paragraphs: [
        'Predicted value merupakan nilai outcome yang diperkirakan menggunakan persamaan regresi.',
        'Fitted value biasanya merujuk pada prediksi untuk pengamatan yang digunakan dalam pembentukan model.',
        'Misalkan persamaan regresi adalah Ŷ = 50 + 5X.',
        'Jika X = 4, nilai prediksi adalah 50 + 5 × 4 = 70.',
        'Nilai prediksi menggambarkan rata-rata outcome yang diperkirakan pada kondisi tersebut.',
        'Nilai aktual individu dapat lebih tinggi atau lebih rendah daripada nilai prediksi.',
      ],
    },
    {
      title: '11. Error dan residual',
      paragraphs: [
        'Error merupakan perbedaan antara outcome aktual dan nilai rata-rata outcome yang sebenarnya menurut model populasi.',
        'Error populasi biasanya tidak dapat diamati secara langsung.',
        'Residual merupakan selisih antara outcome yang diamati dan nilai yang diprediksi oleh model hasil estimasi.',
        'Rumus residual adalah eᵢ = Yᵢ − Ŷᵢ.',
        'Jika nilai aktual adalah 76 dan nilai prediksi adalah 70, residual adalah 6.',
        'Residual positif menunjukkan bahwa model memprediksi terlalu rendah untuk pengamatan tersebut.',
        'Residual negatif menunjukkan bahwa model memprediksi terlalu tinggi.',
        'Residual digunakan untuk mengevaluasi kecocokan model dan mendeteksi kemungkinan pelanggaran asumsi.',
      ],
    },
    {
      title: '12. Ordinary Least Squares atau OLS',
      paragraphs: [
        'Ordinary Least Squares merupakan metode umum untuk mengestimasi koefisien regresi linear.',
        'OLS memilih koefisien yang meminimalkan jumlah kuadrat residual.',
        'Jumlah kuadrat residual dihitung sebagai SSE = Σ(Yᵢ − Ŷᵢ)².',
        'Residual dikuadratkan agar residual positif dan negatif tidak saling menghilangkan.',
        'Penguadratan juga menyebabkan kesalahan prediksi yang besar memberikan kontribusi lebih besar terhadap SSE.',
        'OLS tidak mencari garis yang harus melewati semua titik.',
        'OLS mencari garis yang menghasilkan SSE terkecil di antara garis yang dipertimbangkan.',
      ],
    },
    {
      title: '13. Menghitung slope dan intersep OLS',
      paragraphs: [
        'Dalam regresi linear sederhana dengan intersep, slope dapat dihitung dari variasi bersama X dan Y dibagi variasi X.',
        'Rumus slope adalah b₁ = Σ[(xᵢ − x̄)(yᵢ − ȳ)] / Σ(xᵢ − x̄)².',
        'Setelah slope diperoleh, intersep dihitung menggunakan b₀ = ȳ − b₁x̄.',
        'Misalkan X terdiri dari 1, 2, dan 3, sedangkan Y terdiri dari 2, 4, dan 5.',
        'Mean X adalah 2 dan mean Y adalah 11/3.',
        'Jumlah hasil perkalian deviasi X dan Y adalah 3, sedangkan jumlah kuadrat deviasi X adalah 2.',
        'Slope adalah 3/2 = 1,5.',
        'Intersep adalah 11/3 − 1,5 × 2 = 2/3.',
        'Persamaan regresinya adalah Ŷ = 0,667 + 1,5X setelah pembulatan.',
        'Slope tidak dapat diestimasi secara unik apabila seluruh nilai X sama.',
      ],
    },
    {
      title: '14. Sum of Squared Errors',
      paragraphs: [
        'Sum of Squared Errors atau SSE merupakan jumlah kuadrat seluruh residual.',
        'Misalkan tiga residual memiliki nilai 2, −3, dan 1.',
        'SSE adalah 2² + (−3)² + 1² = 14.',
        'SSE yang lebih kecil menunjukkan kecocokan yang lebih baik ketika membandingkan model pada outcome dan pengamatan yang sama.',
        'SSE bergantung pada skala outcome dan jumlah pengamatan.',
        'SSE yang kecil tidak otomatis menunjukkan kemampuan prediksi yang baik pada data baru.',
      ],
    },
    {
      title: '15. Total, explained, dan residual variation',
      paragraphs: [
        'Total Sum of Squares atau SST mengukur variasi outcome terhadap mean outcome.',
        'Rumus SST adalah Σ(Yᵢ − Ȳ)².',
        'Regression Sum of Squares atau SSR mengukur variasi fitted value terhadap mean outcome.',
        'Rumus SSR adalah Σ(Ŷᵢ − Ȳ)².',
        'SSE mengukur variasi residual yang tidak dijelaskan oleh fitted value.',
        'Pada regresi OLS dengan intersep, SST = SSR + SSE.',
        'Hubungan tersebut menjadi dasar perhitungan koefisien determinasi.',
      ],
    },
    {
      title: '16. Coefficient of determination atau R²',
      paragraphs: [
        'R² menunjukkan proporsi variasi outcome dalam sampel yang dijelaskan oleh model regresi.',
        'Rumusnya adalah R² = 1 − SSE/SST.',
        'Jika SST = 1000 dan SSE = 400, R² = 0,60.',
        'Artinya, model menjelaskan 60 persen variasi outcome dalam sampel berdasarkan definisi R² tersebut.',
        'Pada regresi OLS dengan intersep dan outcome yang memiliki variasi, R² dalam sampel berada antara nol dan satu.',
        'R² tinggi tidak membuktikan hubungan sebab-akibat.',
        'R² rendah tidak otomatis berarti suatu asosiasi tidak penting.',
        'R² juga tidak menunjukkan persentase peserta yang diprediksi dengan benar.',
      ],
    },
    {
      title: '17. Hubungan korelasi Pearson dan R²',
      paragraphs: [
        'Pada regresi linear sederhana dengan intersep, R² sama dengan kuadrat korelasi Pearson antara X dan Y.',
        'Jika korelasi Pearson adalah 0,8, R² adalah 0,64.',
        'Jika korelasi Pearson adalah −0,8, R² juga 0,64.',
        'R² tidak menunjukkan arah hubungan karena koefisien korelasi dikuadratkan.',
        'Arah hubungan perlu dibaca melalui slope atau koefisien korelasi.',
        'Hubungan R² = r² tidak dapat diterapkan secara langsung pada regresi dengan beberapa prediktor.',
      ],
    },
    {
      title: '18. Adjusted R²',
      paragraphs: [
        'R² dalam sampel tidak akan menurun ketika prediktor ditambahkan ke model OLS bersarang yang menggunakan pengamatan sama.',
        'Hal tersebut dapat membuat model dengan banyak prediktor terlihat lebih baik walaupun prediktor tambahan tidak memberikan informasi yang berguna.',
        'Adjusted R² mempertimbangkan jumlah prediktor dan ukuran sampel.',
        'Rumusnya adalah adjusted R² = 1 − (1 − R²)(n − 1)/(n − k − 1).',
        'n merupakan jumlah pengamatan dan k merupakan jumlah prediktor yang dihitung sebagai parameter slope.',
        'Adjusted R² dapat menurun ketika prediktor tambahan tidak cukup meningkatkan kecocokan.',
        'Adjusted R² dapat bernilai negatif dan bukan pengganti validasi prediksi pada data baru.',
      ],
    },
    {
      title: '19. Crude dan adjusted regression',
      paragraphs: [
        'Crude regression menggambarkan asosiasi tanpa penyesuaian terhadap kovariat tambahan.',
        'Adjusted regression memasukkan kovariat tertentu ke dalam model.',
        'Misalnya, model crude menggunakan caregiving time sebagai satu-satunya prediktor aktivitas fisik.',
        'Model adjusted dapat memasukkan caregiving time, usia, dan kondisi kesehatan.',
        'Koefisien caregiving pada model adjusted menunjukkan asosiasi bersyarat pada kovariat yang dimasukkan.',
        'Perubahan koefisien setelah penyesuaian tidak dengan sendirinya membuktikan adanya confounding.',
        'Pemilihan kovariat harus mengikuti pertanyaan penelitian dan pemahaman hubungan antarvariabel.',
      ],
    },
    {
      title: '20. Confounding dalam regresi linear',
      paragraphs: [
        'Confounding terjadi ketika hubungan antara paparan dan outcome terdistorsi oleh struktur hubungan dengan variabel lain.',
        'Misalnya, kondisi kesehatan sebelum caregiving dapat memengaruhi kemampuan seseorang melakukan caregiving dan aktivitas fisik.',
        'Kondisi kesehatan tersebut dapat menjadi kandidat perancu apabila sesuai dengan struktur kausal penelitian.',
        'Regresi berganda dapat digunakan untuk menyesuaikan perancu yang diukur dengan tepat.',
        'Namun, perancu yang tidak diukur atau diukur dengan kesalahan masih dapat menyebabkan bias.',
        'Memasukkan mediator atau collider secara sembarangan juga dapat menghasilkan estimasi yang tidak sesuai dengan tujuan penelitian.',
      ],
    },
    {
      title: '21. Prediktor kategorik dan kategori referensi',
      paragraphs: [
        'Regresi linear dapat menggunakan prediktor numerik maupun kategorik.',
        'Prediktor kategorik dapat direpresentasikan menggunakan indikator atau dummy variables.',
        'Misalkan kelompok caregiving rendah dikodekan 0 dan caregiving tinggi dikodekan 1.',
        'Persamaan Ŷ = 180 − 60X menghasilkan prediksi 180 untuk kelompok rendah dan 120 untuk kelompok tinggi.',
        'Koefisien −60 menunjukkan selisih rata-rata kelompok tinggi terhadap kelompok referensi rendah.',
        'Variabel dengan tiga kategori umumnya membutuhkan dua indikator ketika model menggunakan intersep dan pengodean referensi.',
        'Kode kategori nominal tidak boleh diperlakukan sebagai skala numerik kontinu tanpa alasan yang sesuai.',
      ],
    },
    {
      title: '22. Centering dan standardization',
      paragraphs: [
        'Centering dilakukan dengan mengurangi setiap nilai prediktor menggunakan nilai referensi tertentu, misalnya mean.',
        'Jika usia dipusatkan pada 70 tahun, nilai usia 75 menjadi 5.',
        'Intersep kemudian dapat menggambarkan outcome yang diperkirakan pada usia 70 tahun, dengan prediktor lain berada pada nilai referensinya.',
        'Standardization biasanya dilakukan dengan mengurangi mean dan membagi hasilnya dengan simpangan baku.',
        'Prediktor yang distandardisasi memiliki koefisien per kenaikan satu simpangan baku prediktor.',
        'Pada model linear aditif sederhana, centering tidak mengubah slope maupun fitted value.',
        'Standardisasi tidak menghilangkan confounding atau memperbaiki model yang salah spesifikasi.',
      ],
    },
    {
      title: '23. Interaction atau effect modification',
      paragraphs: [
        'Interaksi terjadi ketika hubungan antara suatu prediktor dan outcome bergantung pada nilai prediktor lain.',
        'Misalkan model adalah Y = β₀ + β₁X + β₂Z + β₃XZ + ε.',
        'Komponen XZ merupakan interaction term.',
        'Slope X pada nilai Z tertentu adalah β₁ + β₃Z.',
        'Sebagai contoh, hubungan caregiving time dengan aktivitas fisik mungkin berbeda menurut kondisi kesehatan peserta.',
        'Model dengan interaksi perlu diinterpretasikan menggunakan koefisien gabungan atau prediksi pada kondisi yang relevan.',
        'Keberadaan interaksi perlu dinilai berdasarkan tujuan penelitian, skala outcome, dan ketidakpastian estimasi.',
      ],
    },
    {
      title: '24. Asumsi linearitas',
      paragraphs: [
        'Model linear sederhana mengasumsikan bahwa rata-rata outcome dapat direpresentasikan dengan fungsi garis lurus terhadap prediktor.',
        'Pada model berganda, bentuk hubungan setiap prediktor perlu sesuai dengan spesifikasi model.',
        'Pola melengkung pada residual dapat menunjukkan bahwa bentuk hubungan belum dimodelkan dengan baik.',
        'Hubungan nonlinier dapat dipertimbangkan menggunakan transformasi, polynomial terms, atau splines.',
        'Regresi linear berarti linear terhadap parameter, sehingga model dapat memasukkan fungsi nonlinier dari prediktor.',
        'Sebagai contoh, model Y = β₀ + β₁X + β₂X² + ε masih merupakan model linear terhadap koefisiennya.',
      ],
    },
    {
      title: '25. Independensi kesalahan',
      paragraphs: [
        'Banyak prosedur regresi biasa mengasumsikan bahwa kesalahan antar pengamatan independen.',
        'Pengamatan berulang pada peserta yang sama dapat memiliki kesalahan yang saling berkaitan.',
        'Peserta dari keluarga, rumah sakit, atau komunitas yang sama juga dapat membentuk kelompok.',
        'Mengabaikan ketergantungan dapat menyebabkan standard error dan interval kepercayaan yang tidak sesuai.',
        'Metode seperti mixed-effects models, GEE, atau cluster-robust standard errors dapat dipertimbangkan sesuai desain.',
        'Independensi perlu dievaluasi berdasarkan proses pengumpulan data, bukan hanya scatterplot.',
      ],
    },
    {
      title: '26. Homoscedasticity dan heteroscedasticity',
      paragraphs: [
        'Homoscedasticity berarti varians kesalahan relatif konstan pada berbagai nilai prediktor.',
        'Heteroscedasticity berarti varians kesalahan berubah menurut prediktor atau nilai prediksi.',
        'Pada residual plot, heteroskedastisitas dapat terlihat sebagai pola kipas atau corong.',
        'Jika asumsi rata-rata bersyarat terpenuhi, heteroskedastisitas tidak otomatis membuat koefisien OLS menjadi bias.',
        'Namun, standard error konvensional dapat menjadi tidak sesuai.',
        'Heteroskedasticity-robust standard errors dapat membantu memperbaiki inferensi dalam kondisi tertentu.',
        'Robust standard errors tidak memperbaiki confounding atau bentuk model yang salah.',
      ],
    },
    {
      title: '27. Normalitas kesalahan dan residual',
      paragraphs: [
        'Regresi linear tidak mengharuskan semua prediktor memiliki distribusi normal.',
        'Outcome juga tidak harus memiliki distribusi marginal normal.',
        'Normalitas kesalahan bersyarat merupakan asumsi untuk inferensi parametrik eksak tertentu, terutama pada sampel kecil.',
        'Residual digunakan sebagai pendekatan diagnostik untuk memeriksa distribusi kesalahan.',
        'Histogram residual dan Q-Q plot dapat membantu mengenali penyimpangan dari normalitas.',
        'Normalitas tidak diperlukan hanya untuk menghitung koefisien OLS.',
        'Hasil uji normalitas tidak sebaiknya digunakan sebagai satu-satunya dasar menerima atau menolak model.',
      ],
    },
    {
      title: '28. Multicollinearity',
      paragraphs: [
        'Multikolinearitas terjadi ketika satu prediktor memiliki hubungan linear kuat dengan prediktor lainnya.',
        'Misalnya, berat badan dan BMI dapat memberikan informasi yang saling berkaitan dalam model tertentu.',
        'Multikolinearitas dapat membuat estimasi koefisien individual kurang presisi dan sensitif terhadap perubahan data.',
        'Variance Inflation Factor atau VIF merupakan salah satu ukuran yang digunakan untuk mengevaluasinya.',
        'VIF untuk prediktor j dapat dihitung sebagai 1/(1 − Rⱼ²), dengan Rⱼ² berasal dari regresi prediktor tersebut terhadap prediktor lainnya.',
        'Tidak ada satu ambang VIF yang berlaku universal untuk semua penelitian.',
        'Multikolinearitas sempurna menyebabkan koefisien terkait tidak dapat diestimasi secara unik.',
      ],
    },
    {
      title: '29. Outlier, leverage, dan influential observation',
      paragraphs: [
        'Outlier pada outcome dapat menghasilkan residual yang besar.',
        'Leverage menunjukkan seberapa tidak biasa kombinasi nilai prediktor suatu pengamatan dibandingkan pengamatan lainnya.',
        'Influential observation merupakan pengamatan yang dapat mengubah hasil estimasi model secara berarti.',
        'Pengamatan dengan leverage tinggi belum tentu sangat berpengaruh apabila sesuai dengan pola model.',
        'Cook’s distance menggabungkan informasi mengenai residual dan leverage untuk mengevaluasi pengaruh pengamatan.',
        'Pengamatan yang berpengaruh perlu diperiksa kualitas dan konteksnya.',
        'Analisis sensitivitas dapat dilakukan dengan membandingkan hasil model dalam kondisi yang relevan.',
        'Pengamatan tidak boleh dihapus hanya karena membuat nilai-p menjadi lebih besar.',
      ],
    },
    {
      title: '30. Residual plot',
      paragraphs: [
        'Residual plot biasanya menampilkan fitted value pada sumbu horizontal dan residual pada sumbu vertikal.',
        'Model yang cukup sesuai sering menghasilkan residual yang tersebar tanpa pola sistematis di sekitar nol.',
        'Pola melengkung dapat menunjukkan masalah bentuk hubungan.',
        'Pola kipas dapat menunjukkan heteroskedastisitas.',
        'Titik yang sangat jauh dari pola umum dapat menunjukkan pengamatan yang perlu diperiksa.',
        'Residual plot tidak dapat membuktikan bahwa seluruh asumsi model telah terpenuhi.',
        'Pemeriksaan model perlu menggabungkan visualisasi, desain penelitian, dan pengetahuan substantif.',
      ],
    },
    {
      title: '31. Standard error koefisien regresi',
      paragraphs: [
        'Standard error koefisien menggambarkan ketidakpastian estimasi koefisien akibat variasi sampling.',
        'Standard error dipengaruhi oleh ukuran sampel, variasi kesalahan, distribusi prediktor, dan hubungan antar prediktor.',
        'Koefisien yang besar belum tentu diestimasi dengan presisi tinggi.',
        'Standard error yang besar biasanya menghasilkan interval kepercayaan yang lebih lebar.',
        'Standard error berbeda dari simpangan baku outcome maupun residual.',
      ],
    },
    {
      title: '32. Confidence interval koefisien',
      paragraphs: [
        'Interval kepercayaan menggambarkan ketidakpastian estimasi koefisien regresi.',
        'Dalam regresi OLS klasik, interval dapat dihitung sebagai koefisien estimasi ditambah atau dikurangi nilai kritis t dikalikan standard error.',
        'Misalkan slope caregiving adalah −15 dengan interval kepercayaan 95 persen dari −25 sampai −5.',
        'Interval tersebut memberikan rentang nilai asosiasi yang kompatibel dengan data dan asumsi model pada tingkat yang digunakan.',
        'Interval yang mencakup nol tidak membuktikan bahwa tidak terdapat hubungan.',
        'Interpretasi perlu mempertimbangkan besar efek, presisi, desain, dan relevansi ilmiah.',
      ],
    },
    {
      title: '33. Nilai-p pada koefisien regresi',
      paragraphs: [
        'Uji koefisien regresi sering menggunakan hipotesis nol bahwa koefisien populasi sama dengan nol.',
        'Statistik t dapat dihitung dengan membagi koefisien estimasi dengan standard error ketika nilai hipotesis nol adalah nol.',
        'Nilai-p kecil menunjukkan bahwa statistik uji yang diamati relatif tidak kompatibel dengan hipotesis nol dan asumsi model.',
        'Nilai-p bukan probabilitas bahwa koefisien populasi benar-benar nol.',
        'Nilai-p juga tidak mengukur besar atau pentingnya asosiasi.',
        'Koefisien, interval kepercayaan, dan konteks penelitian perlu dilaporkan bersama nilai-p.',
      ],
    },
    {
      title: '34. Confidence interval dan prediction interval',
      paragraphs: [
        'Confidence interval untuk mean response menggambarkan ketidakpastian estimasi rata-rata outcome pada nilai prediktor tertentu.',
        'Prediction interval menggambarkan ketidakpastian prediksi untuk satu pengamatan baru.',
        'Prediction interval mempertimbangkan ketidakpastian estimasi rata-rata dan variasi individual di sekitar rata-rata tersebut.',
        'Karena itu, prediction interval biasanya lebih lebar daripada confidence interval untuk mean response pada kondisi yang sama.',
        'Kedua interval bergantung pada asumsi model dan metode perhitungan yang digunakan.',
        'Prediksi individu tidak boleh disamakan dengan estimasi rata-rata populasi.',
      ],
    },
    {
      title: '35. Interpolation dan extrapolation',
      paragraphs: [
        'Interpolation merupakan prediksi pada nilai prediktor yang berada dalam rentang data pengamatan.',
        'Extrapolation merupakan prediksi di luar rentang data yang digunakan untuk membentuk model.',
        'Misalkan model caregiving dibentuk menggunakan data antara 1 dan 8 jam per hari.',
        'Prediksi pada 4 jam merupakan interpolation.',
        'Prediksi pada 15 jam merupakan extrapolation.',
        'Pola hubungan di luar rentang pengamatan belum tentu sama dengan pola dalam data.',
        'Pada regresi berganda, kombinasi prediktor yang tidak terwakili dalam data juga dapat menyebabkan extrapolation.',
      ],
    },
    {
      title: '36. Overfitting dan validasi model',
      paragraphs: [
        'Overfitting terjadi ketika model terlalu menyesuaikan diri dengan karakteristik khusus dan variasi acak dalam data pelatihan.',
        'Model yang mengalami overfitting dapat memiliki R² tinggi pada data pelatihan tetapi menghasilkan prediksi buruk pada data baru.',
        'Risiko overfitting meningkat ketika kompleksitas model terlalu tinggi dibandingkan informasi yang tersedia.',
        'Cross-validation dan evaluasi pada data terpisah dapat membantu menilai kemampuan generalisasi prediksi.',
        'Ukuran seperti RMSE dan MAE dapat digunakan untuk mengevaluasi kesalahan prediksi.',
        'Model untuk prediksi dan model untuk estimasi asosiasi dapat memiliki strategi pemilihan variabel yang berbeda.',
      ],
    },
    {
      title: '37. Regresi linear dalam penelitian kesehatan dan gizi',
      paragraphs: [
        'Regresi linear dapat digunakan untuk outcome numerik seperti tekanan darah, berat badan, skor pola makan, dan asupan energi.',
        'Pemilihan model perlu mempertimbangkan distribusi outcome, bentuk hubungan, desain, dan tujuan penelitian.',
        'Outcome yang dibatasi, memiliki banyak nilai nol, atau sangat miring mungkin memerlukan pendekatan alternatif.',
        'Outcome biner biasanya dianalisis menggunakan metode seperti regresi logistik atau model lain yang sesuai dengan estimand.',
        'Outcome berupa jumlah kejadian dapat memerlukan regresi Poisson atau negative binomial.',
        'Pemilihan regresi tidak hanya ditentukan oleh apakah suatu variabel ditulis menggunakan angka.',
      ],
    },
    {
      title: '38. Pelaporan hasil regresi linear',
      paragraphs: [
        'Jelaskan outcome, prediktor utama, satuan, dan kovariat yang digunakan.',
        'Laporkan jumlah peserta yang dianalisis dan penanganan data hilang.',
        'Sajikan koefisien regresi beserta interval kepercayaan.',
        'Nilai-p dapat dilaporkan sebagai informasi tambahan.',
        'Laporkan ukuran kecocokan model yang relevan dan pemeriksaan asumsi.',
        'Jelaskan kategori referensi untuk prediktor kategorik.',
        'Hindari bahasa kausal apabila desain dan asumsi penelitian tidak mendukung kesimpulan tersebut.',
      ],
    },
    {
      title: "Studi kasus tesis S2 dan pengembangan S3",
      paragraphs: [
        "Tesis Ivo Yuliana (2026) menggunakan ANCOVA untuk mean tersesuaikan dan regresi linear untuk uji tren kategori caregiving. Hasil Tabel 2: aktivitas fisik total caregiving 35,4; 34,9; 37,1 MET·jam/hari, p tren <0,01. Tidak ada koefisien slope untuk jam caregiving kontinu yang dapat langsung dihitung dari tabel. Kategori <7 dan ≥7 tidak mewakili satu angka jam tertentu tanpa data atau pengodean yang jelas.",
        "Contoh lima individu simulasi, x jam caregiving/minggu = 0, 7, 14, 21, 28; y aktivitas fisik MET·jam/hari = 32, 36, 33, 39, 40. Model OLS sederhana dengan intercept: ŷ=32,2+0,27143x. Tambahan 1 jam/minggu berasosiasi dengan kenaikan rata-rata prediksi 0,271 MET·jam/hari. Untuk x=21, ŷ=37,9 dan residual 39−37,9=1,1. R²=0,722, Pearson r≈0,850, SE slope≈0,09724, t≈2,79, df=3 dan p dua sisi≈0,0683. Data kecil dan ketidakpastian besar; ini simulasi, bukan model tesis.",
        "Untuk model tersesuaikan, contoh coding: outcome activity = β0 + β1 care_hours + β2 age + ε. Jika kategori, gunakan indikator dengan non-caregiver sebagai kategori acuan. Periksa residual, bentuk hubungan, pengamatan berpengaruh dan independensi. Metode tesis menyebut penyesuaian usia sedangkan judul tabel tertentu menyebut usia dan jenis kelamin; verifikasi program asli sebelum mereplikasi. Untuk S3 longitudinal, gunakan model yang sesuai pengukuran berulang dan jangan mengartikan slope sebagai efek kausal tanpa asumsi identifikasi.",
        "Rujukan: WHO (2006), bab 4, hlm. 75–78 (regresi dan korelasi); FAO (2018), bab 3.6–3.9 (measurement error dan quality control); tesis, Statistical analysis serta Tabel 2.",
      ],
      points: [
        "Latihan SAS: pada lima pasang data simulasi, PROC REG DATA=simulated; MODEL activity=care_hours; OUTPUT OUT=diagnostics P=pred R=resid; RUN; QUIT; periksa prediksi/residual.",
        "Latihan S3: tentukan outcome dan unit slope, cek apakah hubungan linear masuk akal, serta pilih kovariat berdasarkan teori bukan signifikansi saja.",
      ],
    },
  ],

  example:
    'Dalam penelitian hipotetis mengenai hubungan caregiving time dengan aktivitas fisik pada wanita lanjut usia, diperoleh persamaan regresi sederhana Ŷ = 210 − 15X. X merupakan durasi caregiving dalam jam per hari dan Y merupakan aktivitas fisik dalam menit per minggu. Jika seorang peserta melakukan caregiving selama 4 jam per hari, rata-rata aktivitas fisik yang diperkirakan adalah 210 − 15 × 4 = 150 menit per minggu. Apabila aktivitas fisik aktual peserta adalah 130 menit, residualnya adalah 130 − 150 = −20 menit. Slope −15 menunjukkan bahwa setiap tambahan satu jam caregiving per hari berkaitan dengan rata-rata aktivitas fisik yang lebih rendah sebesar 15 menit per minggu. Setelah mempertimbangkan usia dan kondisi kesehatan sebelum caregiving, koefisien hipotetis dapat berubah menjadi −10 menit per minggu. Perubahan tersebut perlu ditafsirkan berdasarkan struktur hubungan antarvariabel dan kualitas data. Hasil regresi tidak otomatis menunjukkan efek kausal.',

  takeaways: [
    'Regresi linear memodelkan rata-rata outcome numerik.',
    'Regresi sederhana menggunakan satu prediktor.',
    'Regresi berganda menggunakan beberapa prediktor.',
    'Intersep menunjukkan nilai prediksi pada kondisi referensi.',
    'Slope menunjukkan perubahan rata-rata outcome per unit prediktor pada model aditif linear.',
    'Koefisien regresi memiliki satuan.',
    'Residual adalah outcome aktual dikurangi nilai prediksi.',
    'OLS meminimalkan jumlah kuadrat residual.',
    'R² menggambarkan proporsi variasi outcome yang dijelaskan model dalam sampel.',
    'Adjusted R² mempertimbangkan kompleksitas model.',
    'R² tinggi tidak membuktikan hubungan sebab-akibat.',
    'Prediktor kategorik dapat dimasukkan menggunakan indikator.',
    'Adjusted coefficient menunjukkan asosiasi bersyarat.',
    'Penyesuaian kovariat tidak otomatis menghilangkan bias.',
    'Interaksi dapat menyebabkan slope berbeda menurut kondisi tertentu.',
    'Periksa linearitas dan independensi kesalahan.',
    'Periksa heteroskedastisitas dan multikolinearitas.',
    'Normalitas seluruh variabel bukan syarat regresi linear.',
    'Residual plot membantu mengevaluasi kecocokan model.',
    'Outlier dan influential observation perlu diperiksa secara hati-hati.',
    'Laporkan koefisien bersama interval kepercayaan.',
    'Confidence interval berbeda dari prediction interval.',
    'Hindari extrapolation yang tidak didukung data.',
    'Model yang baik pada data pelatihan belum tentu baik pada data baru.',
    'Asosiasi regresi tidak otomatis merupakan hubungan kausal.',
    "Slope per jam tidak sama dengan kontras kategori maupun koefisien uji tren; interpretasi satuan dan estimand harus jelas.",
  ],

  quiz: {
    question:
      'Model regresi menghasilkan persamaan Ŷ = 210 − 15X, dengan X adalah caregiving time dalam jam per hari dan Y adalah aktivitas fisik dalam menit per minggu. Jika X = 4 dan nilai aktivitas fisik aktual adalah 130, berapakah nilai prediksi dan residualnya?',

    options: [
      'Prediksi = 150, residual = −20',
      'Prediksi = 150, residual = 20',
      'Prediksi = 195, residual = −65',
      'Prediksi = 130, residual = 0',
    ],

    answer:
      'Prediksi = 150, residual = −20',

    explanation:
      'Nilai prediksi dihitung sebagai 210 − 15 × 4 = 150 menit per minggu. Residual dihitung sebagai nilai aktual dikurangi nilai prediksi, yaitu 130 − 150 = −20 menit. Residual negatif berarti model memprediksi lebih tinggi daripada nilai yang diamati.',
  },

  glossary: [
    {
      term: 'Linear Regression',
      definition: 'Metode statistik untuk memodelkan rata-rata outcome menggunakan fungsi yang linear terhadap parameter.',
    },
    {
      term: 'Simple Linear Regression',
      definition: 'Regresi linear yang menggunakan satu prediktor.',
    },
    {
      term: 'Multiple Linear Regression',
      definition: 'Regresi linear yang menggunakan dua atau lebih prediktor.',
    },
    {
      term: 'Outcome',
      definition: 'Variabel yang ingin dijelaskan atau diprediksi.',
    },
    {
      term: 'Predictor',
      definition: 'Variabel yang digunakan untuk memodelkan outcome.',
    },
    {
      term: 'Intercept',
      definition: 'Nilai rata-rata outcome yang diperkirakan pada kondisi referensi model.',
    },
    {
      term: 'Slope',
      definition: 'Koefisien yang menunjukkan perubahan rata-rata outcome terhadap perubahan prediktor pada model linear aditif.',
    },
    {
      term: 'Regression Coefficient',
      definition: 'Parameter yang menggambarkan kontribusi suatu komponen prediktor dalam model.',
    },
    {
      term: 'Predicted Value',
      definition: 'Nilai outcome yang diperkirakan menggunakan model.',
    },
    {
      term: 'Fitted Value',
      definition: 'Nilai prediksi untuk pengamatan yang digunakan dalam pembentukan model.',
    },
    {
      term: 'Residual',
      definition: 'Selisih antara outcome aktual dan fitted value.',
    },
    {
      term: 'Error Term',
      definition: 'Komponen variasi outcome terhadap rata-rata bersyarat yang sebenarnya menurut model populasi.',
    },
    {
      term: 'Ordinary Least Squares',
      definition: 'Metode estimasi yang meminimalkan jumlah kuadrat residual.',
    },
    {
      term: 'SSE',
      definition: 'Jumlah kuadrat residual atau Sum of Squared Errors.',
    },
    {
      term: 'SST',
      definition: 'Jumlah kuadrat deviasi outcome terhadap mean outcome.',
    },
    {
      term: 'SSR',
      definition: 'Jumlah kuadrat deviasi fitted value terhadap mean outcome pada dekomposisi OLS dengan intersep.',
    },
    {
      term: 'R-squared',
      definition: 'Proporsi variasi outcome dalam sampel yang dijelaskan oleh model berdasarkan perbandingan SSE dan SST.',
    },
    {
      term: 'Adjusted R-squared',
      definition: 'Ukuran kecocokan model yang menyesuaikan R² berdasarkan jumlah prediktor dan ukuran sampel.',
    },
    {
      term: 'Crude Coefficient',
      definition: 'Koefisien asosiasi sebelum penyesuaian terhadap kovariat tambahan.',
    },
    {
      term: 'Adjusted Coefficient',
      definition: 'Koefisien asosiasi bersyarat pada prediktor lain dalam model.',
    },
    {
      term: 'Confounding',
      definition: 'Distorsi estimasi hubungan paparan dan outcome akibat struktur hubungan dengan variabel lain.',
    },
    {
      term: 'Dummy Variable',
      definition: 'Variabel indikator yang digunakan untuk merepresentasikan kategori dalam model.',
    },
    {
      term: 'Reference Category',
      definition: 'Kategori pembanding yang digunakan untuk menafsirkan koefisien kategorik.',
    },
    {
      term: 'Centering',
      definition: 'Mengurangi nilai prediktor dengan nilai referensi tertentu.',
    },
    {
      term: 'Interaction',
      definition: 'Keadaan ketika hubungan suatu prediktor dengan outcome bergantung pada prediktor lainnya.',
    },
    {
      term: 'Homoscedasticity',
      definition: 'Kondisi varians kesalahan yang relatif konstan.',
    },
    {
      term: 'Heteroscedasticity',
      definition: 'Kondisi varians kesalahan yang berubah menurut prediktor atau nilai prediksi.',
    },
    {
      term: 'Multicollinearity',
      definition: 'Hubungan linear antar prediktor yang dapat mengurangi presisi estimasi koefisien individual.',
    },
    {
      term: 'Variance Inflation Factor',
      definition: 'Ukuran peningkatan varians estimasi koefisien yang berkaitan dengan hubungan linear antar prediktor.',
    },
    {
      term: 'Leverage',
      definition: 'Ukuran ketidakbiasaan kombinasi nilai prediktor suatu pengamatan.',
    },
    {
      term: 'Cook’s Distance',
      definition: 'Ukuran diagnostik pengaruh suatu pengamatan terhadap hasil model regresi.',
    },
    {
      term: 'Residual Plot',
      definition: 'Grafik residual yang digunakan untuk memeriksa pola kesalahan model.',
    },
    {
      term: 'Prediction Interval',
      definition: 'Interval yang menggambarkan ketidakpastian prediksi pengamatan baru.',
    },
    {
      term: 'Interpolation',
      definition: 'Prediksi dalam rentang data yang terwakili.',
    },
    {
      term: 'Extrapolation',
      definition: 'Prediksi di luar rentang atau kombinasi data yang terwakili.',
    },
    {
      term: 'Overfitting',
      definition: 'Kondisi ketika model terlalu menyesuaikan diri dengan karakteristik khusus data pelatihan.',
    },
    {
      term: 'RMSE',
      definition: 'Akar rata-rata kuadrat kesalahan prediksi.',
    },
    {
      term: 'MAE',
      definition: 'Rata-rata nilai absolut kesalahan prediksi.',
    },
  ],
}

export default lesson
