import { createStudyLesson } from '../createStudyLesson'

export default createStudyLesson({
  topic: 'Interpretasi Hasil',
  englishTitle: 'Results Interpretation',

  introduction:
    'Bayangkan kamu baru selesai menjalankan analisis menggunakan SAS. Di layar muncul berbagai angka seperti β = -25, p-value = 0,01, dan 95% CI = -44 hingga -6. Apa arti angka-angka tersebut? Apakah hasilnya penting? Apakah penelitianmu berhasil membuktikan sesuatu? Interpretasi hasil adalah proses mengubah angka statistik menjadi informasi yang dapat dipahami, dijelaskan, dan dipertanggungjawabkan secara ilmiah.',

  objectives: [
    'Memahami arti angka yang dihasilkan dari analisis statistik.',
    'Menafsirkan arah dan besarnya hubungan antarvariabel.',
    'Membaca p-value dan confidence interval dengan benar.',
    'Membedakan signifikansi statistik dan kepentingan praktis.',
    'Mempertimbangkan bias, perancu, dan keterbatasan penelitian.',
    'Menuliskan interpretasi hasil secara tepat dalam tesis.',
    "Membedakan temuan tesis, contrast dan koefisien simulasi, serta interpretasi yang akan digunakan pada model longitudinal.",
  ],

  analogy:
    "Membaca hasil seperti membaca termometer: angka memberi informasi, tetapi kita masih perlu satuan, kualitas alat, kondisi pengukuran dan konteks. Nilai-p tidak menjelaskan semuanya.",

  map: [
    'Kembali ke pertanyaan penelitian',
    'Kenali angka yang dihasilkan',
    'Tentukan arah dan besar hubungan',
    'Periksa confidence interval dan p-value',
    'Pertimbangkan bias serta keterbatasan',
    'Nilai kepentingan praktis',
    'Tuliskan kesimpulan ilmiah',
  ],

  formula: `Contoh hasil regresi linear (data simulasi)

Exposure:
Caregiving time (jam/hari)

Outcome:
Konsumsi sayur (gram/hari)

Parameter Estimate (β) = -25
95% CI                 = -44 hingga -6
P-value                = 0,01

Interpretasi:

Setiap tambahan satu jam waktu merawat
keluarga per hari berhubungan dengan
rata-rata konsumsi sayur yang lebih rendah
sebesar 25 gram per hari.

Rentang estimasi yang sesuai dengan data
dan asumsi model adalah penurunan rata-rata
sekitar 6 hingga 44 gram per hari.`,

  sections: [
    [
      "Jembatan ke tesis S2 — tafsirkan angka sesuai model",
      "Tabel 2 Studi 1, total care: mean aktivitas tersesuaikan usia 35,4 / 34,9 / 37,1 MET·jam/hari (0, positif <7, ≥7 jam/minggu); p tren <0,01. Selisih berdasarkan mean yang telah dibulatkan ≈1,7 MET·jam/hari; bukan p perbandingan pasangan atau CI contrast.",
      "Tabel 3 Studi 2, laki-laki, contoh kebiasaan makan: adjusted proporsi melewatkan sarapan pada parent care 23,3 / 37,0 / 39,2 / 39,9%; p tren=0,02. Selisih 16,6 poin persentase, bukan OR atau risk ratio. Konfirmasi kovariat dan denominator dari kode asli sebelum replikasi.",
      "Tabel 1 tidak menemukan asosiasi signifikan antara durasi care dan asupan; tidak signifikan bukan bukti tidak ada asosiasi. WHO Basic Epidemiology bab 4: besaran estimasi, presisi, bias, desain serta relevansi praktis dibaca bersama p-value. FAO Dietary Assessment §3.6–3.9: kualitas pengukuran diet memengaruhi kesimpulan."
    ],
    [
      "Capstone 9 — menuliskan hasil dan batas interpretasi",
      "Simulasi primer n=16: adjusted contrast grup ≥7 vs 0 = +1,983 MET·jam/hari, CI 95% 0,220–3,747, p≈0,0306. Kalimat: pada dataset sintetis, kelompok ≥7 mempunyai perkiraan mean aktivitas sekitar 1,98 MET·jam/hari lebih tinggi daripada non-caregiver pada usia sama menurut model. CI menggambarkan ketidakpastian model, bukan jaminan praktis penting.",
      "Bandingkan p global kategori≈0,0267 (uji semua mean kategori) dengan p contrast≈0,0306 (high vs non) dan p tren tesis <0,01 (data/model lain). Jangan menukar ketiganya. Model kontinu adjusted beta 0,12035 per tambahan satu jam/minggu tidak sama dengan perbedaan kategori.",
      "Untuk usulan S3 beta delta_care_7: template tanpa angka “For each 7 h/week greater change in caregiving time over six months, the estimated mean total physical activity at 12 months differed by [β] MET-hours/day (95% CI [lower, upper]), conditional on baseline covariates.” Isi hanya setelah analisis nyata.",
      "Latihan: apakah p kecil membuktikan caregiving menyebabkan aktivitas lebih tinggi? Tidak. Pertimbangkan temporality, confounding, measurement error, attrition, sampel kecil dan relevansi praktis. Catat apakah referensi, satuan, N dan model sudah benar."
    ],
    [
      '1. Apa itu interpretasi hasil?',
      'Interpretasi hasil adalah proses menjelaskan makna dari angka, tabel, atau grafik yang dihasilkan melalui analisis statistik. Tujuannya agar pembaca memahami apa yang ditemukan dan bagaimana temuan tersebut menjawab pertanyaan penelitian.',

      'Misalnya, SAS menghasilkan angka rata-rata konsumsi sayur sebesar 200 gram per hari. Menyebutkan angka tersebut merupakan pelaporan hasil. Menjelaskan bagaimana angka tersebut berbeda antar kelompok, apa kemungkinan maknanya, dan seberapa yakin kita terhadap hasilnya merupakan bagian dari interpretasi.',
    ],

    [
      '2. Kembali ke pertanyaan penelitian',
      'Sebelum membaca output statistik, ingat kembali tujuan penelitian. Siapa yang diteliti? Apa paparannya? Apa hasil yang diamati? Kelompok mana yang dibandingkan?',

      'Misalnya, pertanyaan penelitian adalah “Apakah waktu merawat keluarga berhubungan dengan konsumsi sayur pada perempuan lanjut usia?” Fokus interpretasi harus berada pada hubungan kedua variabel tersebut. Informasi lain seperti usia dan pendapatan dapat membantu menjelaskan atau mengendalikan faktor yang memengaruhi hubungan itu.',
    ],

    [
      '3. Periksa siapa yang benar-benar dianalisis',
      'Jumlah peserta yang direkrut belum tentu sama dengan jumlah peserta yang masuk ke dalam analisis. Beberapa peserta mungkin memiliki data yang hilang, tidak memenuhi kriteria, atau dikeluarkan berdasarkan aturan penelitian.',

      'Bayangkan penelitian memiliki 1.000 responden, tetapi hanya 850 yang masuk ke dalam model regresi. Peneliti perlu mengetahui alasan 150 peserta lainnya tidak disertakan. Jika mereka memiliki karakteristik yang berbeda, hasil penelitian dapat mengalami bias.',
    ],

    [
      '4. Membaca arah hubungan',
      'Hubungan antarvariabel dapat memiliki arah positif atau negatif. Hubungan positif berarti ketika satu variabel meningkat, variabel lainnya cenderung meningkat. Hubungan negatif berarti ketika satu variabel meningkat, variabel lainnya cenderung menurun.',

      'Misalnya, semakin lama waktu merawat keluarga, semakin rendah rata-rata aktivitas fisik yang dilaporkan. Ini merupakan contoh hubungan negatif. Kata positif dan negatif hanya menjelaskan arah hubungan, sehingga tidak selalu berarti baik atau buruk.',
    ],

    [
      '5. Membaca koefisien regresi (β)',
      'Dalam regresi linear sederhana, koefisien β menunjukkan perubahan rata-rata outcome yang diperkirakan untuk setiap kenaikan satu satuan exposure. Satuan kedua variabel harus diperhatikan agar interpretasinya benar.',

      'Jika β = -25, waktu merawat diukur dalam jam per hari, dan konsumsi sayur diukur dalam gram per hari, maka setiap tambahan satu jam merawat keluarga berhubungan dengan rata-rata konsumsi sayur 25 gram lebih rendah per hari. Jika perbedaannya dua jam, model linear memperkirakan selisih sebesar 50 gram per hari, selama hubungan linear tersebut sesuai.',
    ],

    [
      '6. Memahami kelompok referensi',
      'Ketika peneliti menggunakan variabel kategorik, salah satu kelompok biasanya dijadikan kelompok pembanding atau reference group. Hasil kelompok lainnya dibaca relatif terhadap kelompok tersebut.',

      'Misalnya, kelompok yang merawat keluarga kurang dari dua jam sehari menjadi referensi. Jika kelompok yang merawat dua jam atau lebih memiliki β = -40, artinya rata-rata konsumsi sayur kelompok tersebut diperkirakan 40 gram per hari lebih rendah dibandingkan kelompok referensi.',
    ],

    [
      '7. Membaca Odds Ratio dan Risk Ratio',
      'Risk Ratio (RR) membandingkan risiko kejadian antara dua kelompok, sedangkan Odds Ratio (OR) membandingkan odds kejadian. Odds merupakan perbandingan peluang mengalami suatu kejadian dengan peluang tidak mengalaminya.',

      'Jika RR = 1,50, kelompok yang diteliti memiliki risiko 50% lebih tinggi dibandingkan kelompok referensi. Jika OR = 1,50, kelompok tersebut memiliki odds 50% lebih tinggi. OR tidak boleh langsung diterjemahkan sebagai peningkatan risiko sebesar 50%, terutama ketika kejadian cukup umum.',
    ],

    [
      '8. Memahami korelasi (Correlation)',
      'Koefisien korelasi Pearson atau r menunjukkan arah dan kekuatan hubungan linear antara dua variabel numerik. Nilainya berada di antara -1 hingga +1. Semakin dekat ke -1 atau +1, semakin kuat hubungan linearnya.',

      'Misalnya, korelasi antara waktu merawat keluarga dan aktivitas fisik adalah r = -0,60. Artinya, terdapat kecenderungan bahwa peserta dengan waktu merawat lebih lama memiliki aktivitas fisik lebih rendah. Angka tersebut tidak berarti aktivitas fisik berkurang sebanyak 60%.',
    ],

    [
      '9. Apa sebenarnya arti p-value?',
      'P-value membantu menilai seberapa tidak biasa hasil penelitian apabila hipotesis nol dan asumsi pengujian benar. Hipotesis nol biasanya menyatakan bahwa tidak terdapat hubungan atau perbedaan pada populasi yang diteliti.',

      'Jika p-value = 0,01, artinya apabila sebenarnya tidak ada hubungan dan asumsi pengujian terpenuhi, peluang memperoleh hasil uji yang setidaknya sama ekstrem dengan hasil tersebut adalah sekitar 1%. Angka ini tidak berarti hipotesis penelitian memiliki kemungkinan benar sebesar 99%.',
    ],

    [
      '10. Bagaimana jika p-value lebih dari 0,05?',
      'Jika peneliti menggunakan batas signifikansi 0,05 dan memperoleh p-value sebesar 0,12, bukti statistik yang tersedia belum cukup untuk menolak hipotesis nol pada batas tersebut.',

      'Bayangkan kamu mencari ikan di sebuah danau menggunakan jaring kecil. Setelah beberapa kali mencoba, kamu belum mendapatkan ikan. Apakah danau tersebut pasti tidak memiliki ikan? Belum tentu. Penelitian dengan jumlah peserta terbatas atau pengukuran yang kurang presisi juga dapat kesulitan mendeteksi hubungan yang sebenarnya ada.',
    ],

    [
      '11. Memahami Confidence Interval (CI)',
      'Confidence interval atau interval kepercayaan membantu menunjukkan seberapa presisi suatu estimasi. Interval yang lebih sempit umumnya menunjukkan estimasi yang lebih presisi, sedangkan interval yang lebih lebar menunjukkan ketidakpastian yang lebih besar.',

      'Misalnya, β = -25 dengan 95% CI dari -44 hingga -6. Data dan asumsi model masih sesuai dengan perbedaan rata-rata konsumsi sayur sekitar 6 sampai 44 gram lebih rendah per hari. Secara statistik, metode interval 95% dirancang agar sekitar 95% interval yang dibuat dari pengulangan penelitian serupa mencakup nilai parameter sebenarnya.',
    ],

    [
      '12. Mengapa ada angka 0 dan 1 dalam interpretasi?',
      'Setiap ukuran hubungan memiliki nilai yang menunjukkan tidak adanya perbedaan atau hubungan pada skala tersebut. Nilai ini disebut null value. Untuk selisih rata-rata dan koefisien regresi linear, nilainya adalah 0. Untuk OR, RR, dan Prevalence Ratio, nilainya adalah 1.',

      'Jika β = -25 dengan 95% CI dari -60 hingga 10, interval tersebut mencakup 0. Jika OR = 1,40 dengan 95% CI dari 0,90 hingga 2,18, interval tersebut mencakup 1. Kedua contoh ini menunjukkan bahwa data masih sesuai dengan kemungkinan tidak adanya hubungan pada skala yang digunakan.',
    ],

    [
      '13. Signifikan secara statistik, apakah selalu penting?',
      'Signifikansi statistik berkaitan dengan bukti terhadap hipotesis nol. Kepentingan praktis berkaitan dengan seberapa besar dampak suatu perbedaan dalam kehidupan nyata.',

      'Bayangkan penelitian dengan 100.000 peserta menemukan perbedaan konsumsi sayur hanya 2 gram per hari dengan p-value kurang dari 0,001. Secara statistik hasilnya signifikan, tetapi peneliti tetap perlu mempertimbangkan apakah perbedaan sebesar itu memiliki makna penting bagi kesehatan atau kebijakan gizi.',
    ],

    [
      '14. Memahami hasil sebelum dan sesudah adjustment',
      'Hasil crude adalah estimasi hubungan sebelum penyesuaian terhadap variabel lain. Hasil adjusted adalah estimasi setelah memperhitungkan variabel yang dimasukkan ke dalam model, seperti usia, pendapatan, atau kondisi kesehatan awal.',

      'Misalnya, sebelum penyesuaian diperoleh β = -40. Setelah memperhitungkan usia dan pendapatan, diperoleh β = -25. Hubungan yang diperkirakan menjadi lebih kecil. Perubahan ini perlu ditelaah karena dapat berkaitan dengan perancu, perubahan sampel analisis, atau karakteristik model yang digunakan.',
    ],

    [
      '15. Apakah hasil penelitian dapat dipercaya?',
      'Hasil statistik yang terlihat sangat meyakinkan tetap dapat dipengaruhi oleh bias seleksi, kesalahan pengukuran, perancu, dan asumsi model yang tidak terpenuhi. Confidence interval juga tidak otomatis memperhitungkan seluruh kesalahan sistematis tersebut.',

      'Misalnya, perempuan yang sangat sibuk merawat keluarga mungkin lebih jarang mengikuti survei. Selain itu, satu kali recall makanan 24 jam mungkin belum menggambarkan kebiasaan makan jangka panjang seseorang. Kedua masalah ini dapat memengaruhi interpretasi meskipun p-value sangat kecil.',
    ],

    [
      '16. Periksa apakah hasilnya konsisten',
      'Peneliti dapat melakukan analisis sensitivitas untuk mengetahui apakah kesimpulan berubah ketika menggunakan asumsi atau pendekatan analisis lain yang masuk akal.',

      'Contohnya, waktu merawat keluarga dianalisis sebagai jumlah jam, kemudian dianalisis kembali menggunakan kategori yang memiliki dasar ilmiah. Jika arah hubungan relatif konsisten, temuan memperoleh dukungan tambahan. Jika hasil berubah jauh, peneliti perlu mencari dan menjelaskan penyebabnya.',
    ],

    [
      '17. Hubungan belum tentu berarti sebab-akibat',
      'Dua variabel yang memiliki hubungan statistik belum tentu memiliki hubungan sebab-akibat. Peneliti perlu mempertimbangkan urutan waktu, kemungkinan perancu, mekanisme yang masuk akal, dan kualitas desain penelitian.',

      'Jika studi potong lintang menemukan bahwa perempuan dengan waktu merawat lebih lama memiliki konsumsi sayur lebih rendah, kita belum dapat memastikan bahwa kegiatan merawat menyebabkan penurunan konsumsi sayur. Kondisi ekonomi atau kesehatan sebelumnya mungkin turut memengaruhi keduanya.',
    ],

    [
      '18. Kepada siapa hasil penelitian dapat diterapkan?',
      'Generalisasi adalah kemampuan menerapkan hasil penelitian kepada populasi lain yang relevan. Kemampuan ini bergantung pada karakteristik peserta, cara pengambilan sampel, budaya, lingkungan, dan kondisi penelitian.',

      'Jika penelitian dilakukan pada perempuan berusia 65 tahun ke atas di satu wilayah Jepang, hasilnya perlu dipertimbangkan kembali sebelum diterapkan kepada laki-laki, kelompok usia muda, atau masyarakat Indonesia yang memiliki kebiasaan makan dan sistem dukungan keluarga berbeda.',
    ],

    [
      '19. Menulis interpretasi dalam tesis',
      'Bagian hasil (Results) menjelaskan temuan penelitian secara objektif. Bagian pembahasan (Discussion) menjelaskan kemungkinan makna temuan, membandingkannya dengan penelitian sebelumnya, serta membahas mekanisme dan keterbatasan.',

      'Pada bagian Results, tuliskan bahwa waktu merawat yang lebih lama berhubungan dengan konsumsi sayur yang lebih rendah. Pada bagian Discussion, kamu dapat membahas kemungkinan bahwa keterbatasan waktu untuk berbelanja dan memasak berperan dalam hubungan tersebut. Jelaskan sebagai kemungkinan yang perlu didukung bukti.',
    ],
  ],

  example:
    `Contoh interpretasi hasil penelitian tesis
    (seluruh angka merupakan data simulasi)

    Judul penelitian:
    Association between caregiving time and
    dietary habits among older women.

    Desain:
    Cross-sectional study

    Jumlah peserta:
    850 perempuan berusia 65 tahun ke atas

    Exposure:
    Caregiving time (jam/hari)

    Outcome:
    Konsumsi sayur (gram/hari)

    Model 1 — Crude
    β = -40
    95% CI = -60 hingga -20
    p < 0,001

    Model 2 — Adjusted
    β = -25
    95% CI = -44 hingga -6
    p = 0,01

    Variabel penyesuaian:
    Usia dan pendapatan rumah tangga.

    Cara membaca hasil:

    1. Arah hubungan
    Koefisien negatif menunjukkan hubungan berlawanan arah.

    2. Besar hubungan
    Setiap tambahan satu jam merawat keluarga berhubungan dengan rata-rata konsumsi sayur 25 gram lebih rendah per hari setelah penyesuaian.

    3. Ketidakpastian
    Interval kepercayaan menunjukkan selisih yang sesuai dengan data berkisar antara 6 hingga 44 gram lebih rendah per hari.

    4. Kesimpulan
    Terdapat hubungan negatif antara waktu merawat keluarga dan konsumsi sayur pada peserta penelitian. Desain potong lintang membatasi kemampuan untuk menentukan hubungan sebab-akibat.

    Contoh penulisan akademik dalam bahasa Inggris:

    After adjustment for age and household income, each additional hour of caregiving per day was associated with a 25 g/day lower mean vegetable intake (β = −25, 95% CI: −44 to −6, p = 0.01).

    Given the cross-sectional design, the temporal relationship between caregiving time and vegetable intake could not be established.`,

  quiz: {
    question:
      'Sebuah penelitian potong lintang menemukan hubungan antara waktu merawat keluarga dan konsumsi sayur dengan β = -30, 95% CI = -50 hingga -10, dan p-value = 0,003. Waktu merawat diukur dalam jam per hari. Interpretasi manakah yang paling tepat?',

    options: [
      'Setiap tambahan satu jam merawat keluarga pasti menyebabkan konsumsi sayur turun 30 gram per hari.',
      'Setiap tambahan satu jam merawat keluarga berhubungan dengan rata-rata konsumsi sayur 30 gram lebih rendah per hari.',
      'Sebanyak 30% responden mengalami penurunan konsumsi sayur.',
      'Kemungkinan hipotesis penelitian benar adalah 99,7%.',
    ],

    answer:
      'Setiap tambahan satu jam merawat keluarga berhubungan dengan rata-rata konsumsi sayur 30 gram lebih rendah per hari.',

    explanation:
      'Koefisien β = -30 menunjukkan arah negatif dan besarnya perbedaan rata-rata sebesar 30 gram per hari untuk setiap tambahan satu jam waktu merawat. Interval kepercayaan tidak mencakup nol. Namun, desain potong lintang belum dapat memastikan urutan waktu dan hubungan sebab-akibat.',
  },

  glossary: [
    [
      'Interpretation',
      'Proses menjelaskan makna hasil penelitian berdasarkan data dan konteksnya.',
    ],
    [
      'Estimate',
      'Nilai yang dihitung dari sampel untuk memperkirakan suatu parameter populasi.',
    ],
    [
      'Effect Size',
      'Ukuran yang menunjukkan besarnya perbedaan atau hubungan antarvariabel.',
    ],
    [
      'Beta Coefficient (β)',
      'Koefisien regresi yang dalam model linear menunjukkan perubahan rata-rata outcome untuk setiap kenaikan satu satuan prediktor.',
    ],
    [
      'Reference Group',
      'Kelompok yang digunakan sebagai dasar perbandingan.',
    ],
    [
      'Odds Ratio (OR)',
      'Perbandingan odds suatu kejadian antara dua kelompok.',
    ],
    [
      'Risk Ratio (RR)',
      'Perbandingan risiko suatu kejadian antara dua kelompok.',
    ],
    [
      'Prevalence Ratio (PR)',
      'Perbandingan prevalensi suatu kondisi antara dua kelompok.',
    ],
    [
      'Correlation (r)',
      'Ukuran arah dan kekuatan hubungan, khususnya hubungan linear pada korelasi Pearson.',
    ],
    [
      'P-value',
      'Peluang memperoleh hasil uji setidaknya sama ekstrem dengan yang diamati jika hipotesis nol dan asumsi pengujian benar.',
    ],
    [
      'Confidence Interval (CI)',
      'Rentang estimasi yang membantu menggambarkan ketidakpastian statistik.',
    ],
    [
      'Null Value',
      'Nilai yang menunjukkan tidak adanya perbedaan atau hubungan pada skala tertentu.',
    ],
    [
      'Precision',
      'Tingkat ketelitian estimasi yang berkaitan dengan ketidakpastian akibat variasi acak.',
    ],
    [
      'Statistical Significance',
      'Keadaan ketika hasil pengujian memenuhi batas signifikansi statistik yang ditentukan.',
    ],
    [
      'Practical Significance',
      'Seberapa penting suatu hasil dalam kehidupan nyata atau penerapan penelitian.',
    ],
    [
      'Crude Estimate',
      'Estimasi hubungan sebelum penyesuaian terhadap variabel lain.',
    ],
    [
      'Adjusted Estimate',
      'Estimasi hubungan setelah memperhitungkan variabel tertentu dalam model.',
    ],
    [
      'Sensitivity Analysis',
      'Analisis tambahan untuk menilai kestabilan hasil terhadap perubahan asumsi atau metode.',
    ],
    [
      'Association',
      'Hubungan statistik antara dua variabel.',
    ],
    [
      'Causation',
      'Hubungan ketika perubahan suatu faktor menyebabkan perubahan pada hasil.',
    ],
    [
      'Generalizability',
      'Kemampuan menerapkan hasil penelitian pada populasi atau situasi lain yang relevan.',
    ],
  ],

  takeaways: [
    'Selalu mulai interpretasi dari pertanyaan penelitian.',
    'Perhatikan arah, besar hubungan, satuan, dan kelompok pembanding.',
    'P-value tidak menunjukkan kemungkinan hipotesis penelitian benar.',
    'Confidence interval membantu memahami presisi dan ketidakpastian estimasi.',
    'Signifikansi statistik belum tentu menunjukkan kepentingan praktis.',
    'Hasil yang tidak signifikan belum tentu menunjukkan tidak adanya hubungan.',
    'Pertimbangkan bias, perancu, data hilang, dan asumsi model.',
    'Gunakan bahasa sebab-akibat hanya ketika didukung desain dan asumsi yang memadai.',
    'Tuliskan kesimpulan sesuai dengan populasi dan kekuatan bukti yang tersedia.',
    "Interpretasi menyebut estimand, ukuran efek, unit, CI, N, jenis uji serta keterbatasan; hasil simulasi tidak boleh masuk sebagai temuan nyata tesis.",
  ],
})