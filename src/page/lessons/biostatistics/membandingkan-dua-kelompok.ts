
import type { StudyLesson } from '../lessonTypes'

// Pengayaan: Ivo Yuliana (2026), Associations of Caregiving Time with Dietary Habits and Lifestyles Among Japanese Adults, tesis S2 Ehime University.
// Angka yang eksplisit dirujuk ke tabel tesis adalah hasil terpublikasi dalam dokumen tersebut; data latihan adalah simulasi, bukan data individual tesis.

const lesson: StudyLesson = {
  topic: 'Membandingkan Dua Kelompok',
  englishTitle: 'Comparing Two Groups',

  introduction:
    'Membandingkan dua kelompok merupakan salah satu tujuan analisis statistik yang paling umum dalam penelitian kesehatan, gizi, dan epidemiologi. Peneliti mungkin ingin mengetahui apakah dua kelompok memiliki rata-rata aktivitas fisik, tekanan darah, status gizi, atau prevalensi penyakit yang berbeda. Sebelum memilih metode statistik, peneliti perlu memahami jenis outcome, hubungan antar pengamatan, tujuan perbandingan, dan karakteristik data. Hasil analisis sebaiknya tidak hanya menunjukkan apakah terdapat perbedaan secara statistik, tetapi juga seberapa besar perbedaan tersebut, seberapa presisi estimasinya, dan apakah perbedaan tersebut penting secara praktis.',

  objectives: [
    'Memahami tujuan membandingkan dua kelompok.',
    'Membedakan kelompok independen dan berpasangan.',
    'Mengidentifikasi jenis outcome penelitian.',
    'Memahami variasi dalam dan antar kelompok.',
    'Menghitung selisih rata-rata dua kelompok.',
    'Memahami hipotesis nol dan hipotesis alternatif.',
    'Memahami independent samples t-test.',
    'Memahami Welch t-test.',
    'Memahami paired samples t-test.',
    'Mengenali metode nonparametrik.',
    'Membandingkan proporsi dua kelompok.',
    'Memahami effect size dan confidence interval.',
    'Membedakan signifikansi statistik dan relevansi praktis.',
    'Memilih metode perbandingan berdasarkan desain penelitian.',
    'Menerapkan perbandingan kelompok dalam penelitian gizi.',
    "Memilih metode perbandingan berdasarkan jenis outcome dan desain pada kedua studi tesis.",
  ],

  analogy:
    "Membandingkan dua kelas berbeda seperti membandingkan dua kelompok independen. Membandingkan siswa yang sama sebelum dan sesudah pelajaran adalah pasangan. Cara analisis harus mengikuti siapa yang diukur.",

  map: [
    'Tentukan pertanyaan penelitian',
    'Identifikasi outcome',
    'Kenali struktur kelompok',
    'Periksa distribusi dan kualitas data',
    'Tentukan ukuran perbandingan',
    'Pilih metode statistik',
    'Hitung estimasi perbedaan',
    'Hitung confidence interval',
    'Evaluasi hasil pengujian',
    'Interpretasikan relevansi praktis',
  ],

  sections: [
    {
      title: '1. Apa itu membandingkan dua kelompok?',
      paragraphs: [
        'Membandingkan dua kelompok berarti mempelajari apakah karakteristik atau outcome pada dua kelompok memiliki perbedaan.',
        'Misalnya, peneliti membandingkan aktivitas fisik wanita lanjut usia yang memiliki durasi caregiving tinggi dengan wanita yang memiliki durasi caregiving rendah.',
        'Perbandingan dapat dilakukan terhadap rata-rata, median, proporsi, risiko, distribusi, atau waktu hingga suatu kejadian.',
        'Metode yang dipilih bergantung pada pertanyaan penelitian dan karakteristik outcome.',
        'Perbedaan yang ditemukan dalam sampel belum tentu sama dengan perbedaan pada populasi.',
      ],
    },
    {
      title: '2. Kelompok independen',
      paragraphs: [
        'Kelompok independen terdiri dari pengamatan yang tidak memiliki pasangan atau ketergantungan khusus dengan pengamatan pada kelompok lainnya.',
        'Contohnya adalah membandingkan 50 peserta yang menerima terapi A dengan 50 peserta berbeda yang menerima terapi B.',
        'Setiap peserta hanya menjadi anggota salah satu kelompok.',
        'Metode independent samples t-test dan Welch t-test dapat digunakan untuk membandingkan rata-rata pada kondisi yang sesuai.',
        'Peserta yang berbeda belum tentu independen apabila mereka berasal dari keluarga, klinik, atau kelompok lain yang sama.',
      ],
    },
    {
      title: '3. Kelompok berpasangan',
      paragraphs: [
        'Data berpasangan terdiri dari pengamatan yang memiliki hubungan satu sama lain.',
        'Contoh paling umum adalah pengukuran sebelum dan sesudah intervensi pada orang yang sama.',
        'Misalnya, berat badan 30 peserta diukur sebelum dan sesudah mengikuti program nutrisi.',
        'Setiap peserta memiliki dua pengukuran yang saling berhubungan.',
        'Data berpasangan juga dapat berasal dari pasangan peserta yang dicocokkan berdasarkan karakteristik tertentu.',
        'Analisis harus mempertahankan hubungan pasangan tersebut.',
      ],
    },
    {
      title: '4. Mengapa struktur kelompok penting?',
      paragraphs: [
        'Pengukuran dari orang yang sama biasanya memiliki hubungan karena dipengaruhi karakteristik individu yang sama.',
        'Mengabaikan hubungan pasangan dapat menghasilkan estimasi standard error yang tidak tepat.',
        'Analisis berpasangan memanfaatkan informasi perubahan dalam setiap pasangan.',
        'Pada data independen, tidak terdapat pasangan alami yang dapat digunakan untuk menghitung perubahan individu.',
        'Pemilihan metode tidak boleh hanya didasarkan pada jumlah kelompok.',
      ],
    },
    {
      title: '5. Mengenali jenis outcome',
      paragraphs: [
        'Outcome numerik merupakan variabel yang diukur menggunakan angka dengan satuan yang bermakna, seperti berat badan, tekanan darah, dan durasi aktivitas fisik.',
        'Outcome kategorik menunjukkan keanggotaan dalam kategori, seperti aktif atau tidak aktif.',
        'Outcome ordinal memiliki kategori yang dapat diurutkan, seperti status kesehatan buruk, sedang, dan baik.',
        'Outcome waktu-ke-kejadian mengukur waktu hingga suatu kejadian, seperti waktu hingga terjadinya penyakit.',
        'Setiap jenis outcome membutuhkan ukuran perbandingan dan metode statistik yang sesuai.',
      ],
    },
    {
      title: '6. Statistik deskriptif setiap kelompok',
      paragraphs: [
        'Sebelum melakukan pengujian, peneliti perlu menggambarkan karakteristik masing-masing kelompok.',
        'Untuk outcome numerik, statistik deskriptif dapat mencakup jumlah peserta, mean, standard deviation, median, dan interquartile range.',
        'Untuk outcome kategorik, statistik deskriptif biasanya mencakup frekuensi dan persentase.',
        'Histogram, boxplot, dan dot plot membantu memperlihatkan distribusi serta pencilan.',
        'Statistik deskriptif membantu memahami data sebelum menarik kesimpulan inferensial.',
      ],
    },
    {
      title: '7. Variasi dalam dan antar kelompok',
      paragraphs: [
        'Variasi antar kelompok menggambarkan perbedaan karakteristik antara kelompok.',
        'Variasi dalam kelompok menggambarkan perbedaan nilai antar peserta pada kelompok yang sama.',
        'Dua kelompok dapat memiliki rata-rata yang berbeda, tetapi nilai individu dari kedua kelompok masih banyak bertumpang tindih.',
        'Semakin besar variasi dalam kelompok, semakin sulit memperkirakan perbedaan rata-rata dengan presisi apabila kondisi lainnya tetap sama.',
        'Ukuran sampel juga memengaruhi ketidakpastian estimasi perbedaan.',
      ],
    },
    {
      title: '8. Mean difference',
      paragraphs: [
        'Mean difference merupakan selisih rata-rata outcome antara dua kelompok.',
        'Rumus sederhananya adalah mean kelompok A dikurangi mean kelompok B.',
        'Jika rata-rata aktivitas fisik kelompok A adalah 180 menit per minggu dan kelompok B adalah 150 menit per minggu, mean difference adalah 30 menit per minggu.',
        'Nilai positif menunjukkan rata-rata kelompok A lebih tinggi daripada kelompok B.',
        'Nilai negatif menunjukkan rata-rata kelompok A lebih rendah daripada kelompok B.',
        'Urutan pengurangan harus dijelaskan agar arah perbedaan dapat ditafsirkan dengan benar.',
      ],
    },
    {
      title: '9. Hipotesis nol dan alternatif',
      paragraphs: [
        'Hipotesis nol atau H0 merupakan pernyataan yang akan dievaluasi menggunakan data.',
        'Dalam pengujian perbedaan dua rata-rata, hipotesis nol biasanya menyatakan bahwa selisih rata-rata populasi adalah nol.',
        'Hipotesis alternatif dua sisi menyatakan bahwa selisih rata-rata populasi tidak sama dengan nol.',
        'Hipotesis alternatif satu sisi menyatakan arah perbedaan tertentu dan harus memiliki alasan yang ditetapkan sebelum melihat hasil.',
        'Tidak menolak hipotesis nol tidak membuktikan bahwa kedua kelompok benar-benar sama.',
      ],
    },
    {
      title: '10. Independent samples t-test',
      paragraphs: [
        'Independent samples t-test digunakan untuk mengevaluasi perbedaan rata-rata antara dua kelompok independen.',
        'Student t-test menggunakan estimasi varians gabungan dari kedua kelompok.',
        'Metode klasik tersebut mengasumsikan varians populasi yang sama.',
        'Statistik t membandingkan estimasi perbedaan rata-rata dengan standard error perbedaan tersebut.',
        'Semakin besar perbedaan relatif terhadap ketidakpastiannya, semakin besar nilai absolut statistik t.',
        'Validitas inferensi juga bergantung pada independensi, distribusi data, ukuran sampel, dan asumsi lainnya.',
      ],
    },
    {
      title: '11. Welch t-test',
      paragraphs: [
        'Welch t-test merupakan metode perbandingan dua rata-rata independen yang tidak mengharuskan varians populasi kedua kelompok sama.',
        'Standard error dihitung menggunakan varians dan ukuran sampel masing-masing kelompok.',
        'Rumus standard error adalah akar dari sA²/nA + sB²/nB.',
        'Derajat kebebasan dihitung menggunakan pendekatan Welch–Satterthwaite.',
        'Welch t-test sering menjadi pilihan awal yang baik untuk membandingkan dua rata-rata independen.',
        'Welch t-test tetap membutuhkan pengamatan independen dan kondisi distribusi yang mendukung inferensi.',
      ],
    },
    {
      title: '12. Paired samples t-test',
      paragraphs: [
        'Paired samples t-test digunakan untuk membandingkan rata-rata perbedaan pada data berpasangan.',
        'Langkah pertama adalah menghitung selisih setiap pasangan pengamatan.',
        'Misalnya, selisih berat badan dihitung sebagai berat badan sesudah dikurangi berat badan sebelum intervensi.',
        'Selanjutnya, rata-rata dan standard deviation dari seluruh selisih dihitung.',
        'Statistik t diperoleh dengan membagi rata-rata selisih dengan standard error selisih.',
        'Asumsi normalitas untuk inferensi klasik berkaitan dengan distribusi selisih, bukan masing-masing pengukuran secara terpisah.',
      ],
    },
    {
      title: '13. Contoh perhitungan berpasangan',
      paragraphs: [
        'Lima peserta memiliki aktivitas fisik sebelum program sebesar 100, 120, 90, 150, dan 110 menit per minggu.',
        'Setelah program, aktivitas fisik mereka menjadi 130, 140, 110, 160, dan 150 menit per minggu.',
        'Selisih sesudah dikurangi sebelum adalah 30, 20, 20, 10, dan 40 menit per minggu.',
        'Rata-rata selisih adalah 24 menit per minggu.',
        'Standard deviation selisih adalah sekitar 11,40 menit per minggu.',
        'Standard error selisih adalah sekitar 5,10 menit per minggu.',
        'Statistik t adalah sekitar 4,71 dengan empat derajat kebebasan.',
        'Hasil tersebut menggambarkan perubahan rata-rata dalam lima pasangan data hipotetis.',
      ],
    },
    {
      title: '14. Mann–Whitney U test',
      paragraphs: [
        'Mann–Whitney U test merupakan metode berbasis peringkat untuk membandingkan dua kelompok independen.',
        'Metode ini juga dikenal sebagai Wilcoxon rank-sum test.',
        'Pengamatan dari kedua kelompok digabungkan dan diberikan peringkat.',
        'Metode tersebut mengevaluasi perbedaan pola peringkat atau distribusi antar kelompok sesuai hipotesis dan asumsi yang digunakan.',
        'Mann–Whitney U test bukan secara umum merupakan uji perbedaan median.',
        'Interpretasi sebagai pergeseran lokasi atau median membutuhkan kondisi tambahan, misalnya bentuk distribusi yang sebanding.',
      ],
    },
    {
      title: '15. Wilcoxon signed-rank test',
      paragraphs: [
        'Wilcoxon signed-rank test merupakan metode berbasis peringkat untuk data berpasangan.',
        'Metode ini menggunakan tanda dan peringkat besarnya selisih antar pasangan.',
        'Dalam interpretasi sebagai pengujian pusat distribusi selisih, asumsi simetri distribusi selisih perlu dipertimbangkan.',
        'Metode ini dapat digunakan ketika pendekatan berbasis rata-rata kurang sesuai dengan tujuan analisis.',
        'Jika hanya arah perubahan yang menjadi perhatian, sign test dapat menjadi alternatif dengan asumsi berbeda.',
      ],
    },
    {
      title: '16. Membandingkan proporsi',
      paragraphs: [
        'Outcome biner memiliki dua kategori, misalnya aktif dan tidak aktif.',
        'Peneliti dapat membandingkan proporsi peserta aktif antara dua kelompok.',
        'Jika 70 dari 100 peserta kelompok A aktif, proporsi kelompok A adalah 70 persen.',
        'Jika 40 dari 100 peserta kelompok B aktif, proporsi kelompok B adalah 40 persen.',
        'Selisih proporsi adalah 30 poin persentase.',
        'Ukuran perbandingan lainnya dapat berupa risk ratio, prevalence ratio, dan odds ratio sesuai desain penelitian.',
      ],
    },
    {
      title: '17. Chi-square test dan Fisher exact test',
      paragraphs: [
        'Pearson chi-square test dapat digunakan untuk mengevaluasi asosiasi antara kelompok dan outcome kategorik pada pengamatan independen.',
        'Metode ini membandingkan frekuensi yang diamati dengan frekuensi yang diharapkan apabila tidak terdapat asosiasi.',
        'Jika frekuensi harapan terlalu kecil untuk pendekatan chi-square yang memadai, Fisher exact test dapat dipertimbangkan untuk tabel dua kali dua.',
        'Kedua metode tidak secara langsung menunjukkan besar efek yang relevan.',
        'Selisih proporsi, rasio, dan confidence interval perlu dilaporkan untuk membantu interpretasi.',
      ],
    },
    {
      title: '18. McNemar test',
      paragraphs: [
        'McNemar test digunakan untuk membandingkan outcome biner pada data berpasangan.',
        'Misalnya, status aktif atau tidak aktif pada peserta yang sama sebelum dan sesudah program.',
        'Pengujian berfokus pada pasangan yang mengalami perubahan kategori.',
        'Peserta yang berubah dari tidak aktif menjadi aktif dibandingkan dengan peserta yang berubah dari aktif menjadi tidak aktif.',
        'Untuk jumlah pasangan yang berubah sangat kecil, pendekatan exact dapat dipertimbangkan.',
        'Chi-square independen tidak boleh langsung digunakan untuk mengabaikan struktur pasangan tersebut.',
      ],
    },
    {
      title: '19. Outcome ordinal dan waktu-ke-kejadian',
      paragraphs: [
        'Outcome ordinal memiliki urutan kategori tetapi jarak antar kategori belum tentu sama.',
        'Metode berbasis peringkat atau ordinal regression dapat dipertimbangkan sesuai tujuan penelitian.',
        'Outcome waktu-ke-kejadian memerlukan perhatian terhadap censoring dan lama pengamatan.',
        'Kaplan–Meier dan log-rank test merupakan pendekatan yang umum digunakan untuk membandingkan distribusi survival.',
        'Cox regression dapat digunakan untuk memperkirakan hazard ratio dengan asumsi model yang sesuai.',
        'Tidak semua outcome dapat dianalisis menggunakan t-test.',
      ],
    },
    {
      title: '20. Standard error perbedaan',
      paragraphs: [
        'Standard error menggambarkan variasi estimasi perbedaan apabila prosedur sampling diulang.',
        'Pada perbandingan dua mean independen menggunakan Welch, standard error dihitung dari varians dan ukuran sampel kedua kelompok.',
        'Standard error biasanya mengecil ketika ukuran sampel meningkat dan kondisi lainnya tetap sama.',
        'Standard deviation menggambarkan variasi individu, sedangkan standard error menggambarkan ketidakpastian estimasi.',
        'Keduanya tidak boleh digunakan secara bergantian.',
      ],
    },
    {
      title: '21. Confidence interval perbedaan',
      paragraphs: [
        'Confidence interval menunjukkan ketidakpastian estimasi perbedaan antara kelompok.',
        'Misalnya, mean difference aktivitas fisik adalah 30 menit per minggu dengan 95 persen confidence interval dari 10 hingga 50 menit per minggu.',
        'Interval tersebut menunjukkan berbagai nilai perbedaan yang kompatibel dengan data dan metode yang digunakan.',
        'Interval yang lebih sempit menunjukkan estimasi yang lebih presisi.',
        'Untuk selisih, nilai acuan tidak adanya perbedaan adalah nol.',
        'Untuk ukuran rasio seperti risk ratio dan odds ratio, nilai acuannya adalah satu.',
      ],
    },
    {
      title: '22. Effect size',
      paragraphs: [
        'Effect size merupakan ukuran yang menggambarkan besar perbedaan atau asosiasi antara kelompok.',
        'Mean difference merupakan effect size dalam satuan asli outcome.',
        'Cohen d merupakan standardized mean difference yang membandingkan selisih mean dengan standard deviation gabungan pada definisi dua kelompok independen yang umum.',
        'Hedges g memberikan koreksi terhadap bias sampel kecil pada standardized mean difference tertentu.',
        'Effect size berpasangan dapat memiliki definisi standardisasi yang berbeda dari effect size independen.',
        'Peneliti perlu menyatakan rumus dan arah perbandingan yang digunakan.',
      ],
    },
    {
      title: '23. Signifikansi statistik dan makna praktis',
      paragraphs: [
        'Signifikansi statistik menunjukkan hasil pengujian terhadap hipotesis nol berdasarkan data dan asumsi metode.',
        'Signifikansi praktis mempertimbangkan apakah besar perbedaan penting bagi kesehatan, kehidupan, atau keputusan penelitian.',
        'Sampel yang sangat besar dapat menghasilkan p-value kecil meskipun perbedaan yang ditemukan sangat kecil.',
        'Sampel kecil dapat menghasilkan p-value besar meskipun estimasi perbedaannya cukup penting.',
        'Peneliti perlu mengevaluasi effect size dan confidence interval bersama p-value.',
      ],
    },
    {
      title: '24. Ukuran sampel dan statistical power',
      paragraphs: [
        'Statistical power merupakan probabilitas menolak hipotesis nol ketika alternatif tertentu benar.',
        'Power dipengaruhi besar efek sebenarnya, variasi data, ukuran sampel, tingkat signifikansi, dan desain penelitian.',
        'Ukuran sampel yang lebih besar biasanya meningkatkan power apabila kondisi lainnya tetap sama.',
        'Analisis berpasangan dapat lebih efisien ketika pengukuran dalam pasangan berkorelasi positif.',
        'Perencanaan ukuran sampel sebaiknya dilakukan berdasarkan efek yang relevan sebelum pengumpulan data.',
      ],
    },
    {
      title: '25. Confounding dalam perbandingan kelompok',
      paragraphs: [
        'Dua kelompok dalam penelitian observasional dapat memiliki karakteristik yang berbeda selain paparan utama.',
        'Misalnya, kelompok dengan caregiving tinggi mungkin memiliki usia dan kondisi kesehatan yang berbeda dari kelompok caregiving rendah.',
        'Perbedaan aktivitas fisik yang ditemukan dapat berkaitan dengan faktor-faktor tersebut.',
        'Perbandingan sederhana menghasilkan estimasi kasar atau crude comparison.',
        'Model regresi dapat membantu memperkirakan asosiasi yang disesuaikan dengan kovariat yang dipilih secara tepat.',
        'Penyesuaian statistik tidak secara otomatis menghilangkan seluruh bias atau membuktikan kausalitas.',
      ],
    },
    {
      title: '26. Data hilang dan kehilangan tindak lanjut',
      paragraphs: [
        'Data hilang dapat mengurangi jumlah pengamatan yang tersedia untuk analisis.',
        'Dalam data berpasangan, hilangnya salah satu pengukuran dapat menyebabkan pasangan tersebut tidak dapat digunakan dalam paired t-test sederhana.',
        'Jika kehilangan data berkaitan dengan outcome atau karakteristik kelompok, hasil analisis dapat mengalami bias.',
        'Peneliti perlu melaporkan jumlah peserta awal, jumlah yang dianalisis, dan alasan kehilangan data jika diketahui.',
        'Metode penanganan data hilang harus disesuaikan dengan mekanisme kehilangan data dan desain penelitian.',
      ],
    },
    {
      title: '27. Memilih metode statistik',
      paragraphs: [
        'Mulailah dengan menentukan outcome dan ukuran efek yang ingin diperkirakan.',
        'Untuk membandingkan mean numerik dua kelompok independen, pertimbangkan Welch t-test.',
        'Untuk membandingkan mean selisih berpasangan, pertimbangkan paired t-test.',
        'Untuk pertanyaan berbasis peringkat pada kelompok independen, pertimbangkan Mann–Whitney U test.',
        'Untuk pertanyaan berbasis peringkat pada pasangan, pertimbangkan Wilcoxon signed-rank test.',
        'Untuk outcome biner independen, pertimbangkan chi-square atau Fisher exact test.',
        'Untuk outcome biner berpasangan, pertimbangkan McNemar test.',
        'Pertimbangkan model regresi atau metode khusus apabila terdapat kovariat, pengelompokan, atau desain yang lebih kompleks.',
      ],
    },
    {
      title: '28. Melaporkan hasil penelitian',
      paragraphs: [
        'Laporkan definisi kelompok dan jumlah peserta yang dianalisis.',
        'Sajikan statistik deskriptif outcome untuk setiap kelompok.',
        'Jelaskan metode statistik dan alasan pemilihannya.',
        'Laporkan estimasi perbedaan atau rasio beserta confidence interval.',
        'Sajikan p-value apabila pengujian hipotesis dilakukan.',
        'Jelaskan keterbatasan, data hilang, kemungkinan bias, dan relevansi praktis.',
        'Hindari menyimpulkan bahwa dua kelompok sama hanya karena p-value lebih besar dari 0,05.',
      ],
    },
    {
      title: "Studi kasus tesis S2 dan pengembangan S3",
      paragraphs: [
        "Tabel 4 tesis Ivo Yuliana (2026), caregiving pasangan dibagi menjadi caregiver dan non-caregiver karena kelompok kecil. Pada laki-laki, proporsi tersesuaikan makan malam larut 55,3% dan 32,2% (p=0,01); selisih 23,1 poin persentase. Pengukuran kedua kelompok bukan pasangan sebelum-sesudah. Outcome biner, sehingga bukan perbandingan mean variabel kontinu. Tesis melaporkan proporsi ANCOVA, bukan uji-t mentah untuk membandingkan persentase tabel.",
        "Contoh numerik hipotetis: dua kelompok berbeda masing-masing n=40, mean aktivitas 35 versus 37 MET·jam/hari, SD=4 pada kedua kelompok. Jika asumsi Welch t-test sesuai, selisih kelompok kedua minus pertama 2, SE≈0,894, CI 95%≈0,22–3,78, p≈0,028. Data dan hasil tersebut hanya simulasi. Asosiasi kasar masih dapat dipengaruhi perancu.",
        "Pengembangan S3: untuk outcome numerik sebelum-sesudah pada peserta yang sama, analisis perbedaan dalam individu (paired t-test jika sesuai); untuk membandingkan perubahan dua kelompok observasional gunakan model longitudinal atau baseline-adjusted sesuai estimand. Bila outcome kejadian baru melewatkan sarapan, estimasi risiko pada kedua kelompok dan laporkan kontras yang sesuai. Jangan memakai paired test pada dua kelompok independen.",
        "Rujukan: WHO (2006), bab 4, hlm. 73–74 (uji-t dan chi-square), bab 3 (desain dan bias); tesis, Tabel 2–4.",
      ],
      points: [
        "Latihan pilih metode: mean aktivitas fisik dua kelompok berbeda → Welch t-test untuk perbandingan kasar bila asumsi memadai; outcome biner → ukuran proporsi dan metode kategorik; mean sebelum-sesudah orang sama → paired test jika sesuai.",
        "Latihan SAS: PROC TTEST untuk contoh numerik; PROC FREQ untuk tabel biner kasar, bukan mengganti model adjusted tesis.",
      ],
    },
  ],

  example:
    'Dalam penelitian hipotetis terhadap wanita lanjut usia, peneliti membandingkan aktivitas fisik antara 100 peserta dengan durasi caregiving rendah dan 100 peserta dengan durasi caregiving tinggi. Kelompok caregiving rendah memiliki rata-rata aktivitas fisik 180 menit per minggu dengan standard deviation 60 menit, sedangkan kelompok caregiving tinggi memiliki rata-rata 140 menit per minggu dengan standard deviation 70 menit. Mean difference kelompok rendah dikurangi kelompok tinggi adalah 40 menit per minggu. Welch t-test menghasilkan standard error sekitar 9,22 menit, statistik t sekitar 4,34, dan 95 persen confidence interval sekitar 21,8 hingga 58,2 menit per minggu. Hasil ini menunjukkan bahwa kelompok caregiving rendah memiliki rata-rata aktivitas fisik lebih tinggi dalam data hipotetis tersebut. Namun, perbedaan ini tidak membuktikan hubungan sebab-akibat karena karakteristik kedua kelompok mungkin berbeda.',

  takeaways: [
    'Tentukan jenis outcome sebelum memilih metode statistik.',
    'Kelompok independen dan berpasangan membutuhkan pendekatan berbeda.',
    'Mean difference menggambarkan selisih rata-rata dalam satuan asli.',
    'Welch t-test tidak mengharuskan varians populasi sama.',
    'Paired t-test menganalisis selisih dalam setiap pasangan.',
    'Mann–Whitney U test bukan secara umum uji perbedaan median.',
    'Wilcoxon signed-rank test menggunakan peringkat selisih berpasangan.',
    'Chi-square dan Fisher exact test dapat digunakan untuk outcome kategorik independen.',
    'McNemar test digunakan untuk outcome biner berpasangan.',
    'Standard error berbeda dari standard deviation.',
    'Confidence interval menunjukkan presisi estimasi.',
    'Effect size membantu memahami besar perbedaan.',
    'Signifikansi statistik tidak selalu berarti penting secara praktis.',
    'Perbandingan kelompok observasional dapat dipengaruhi confounding.',
    'Data hilang dan struktur pengelompokan perlu diperhatikan.',
    'Laporkan estimasi efek, confidence interval, dan karakteristik kelompok.',
    "Membandingkan data dua kelompok tidak berarti selalu menggunakan t-test; desain, jenis outcome dan estimand menentukan metode.",
  ],

  quiz: {
    question:
      'Seorang peneliti mengukur berat badan 40 peserta sebelum dan sesudah program nutrisi. Jika tujuan penelitian adalah membandingkan rata-rata perubahan berat badan dan asumsi metode terpenuhi, metode apa yang paling sesuai?',
    options: [
      'Independent samples t-test',
      'Paired samples t-test',
      'Pearson chi-square test',
      'Pearson correlation',
    ],
    answer: 'Paired samples t-test',
    explanation:
      'Pengukuran sebelum dan sesudah berasal dari peserta yang sama sehingga data memiliki struktur berpasangan. Paired t-test menganalisis rata-rata selisih berat badan dalam setiap peserta.',
  },

  glossary: [
    {
      term: 'Independent Groups',
      definition:
        'Kelompok pengamatan yang tidak memiliki pasangan atau ketergantungan khusus antar kelompok.',
    },
    {
      term: 'Paired Data',
      definition:
        'Pengamatan yang terhubung melalui individu yang sama atau pasangan yang dicocokkan.',
    },
    {
      term: 'Outcome',
      definition:
        'Variabel hasil yang menjadi sasaran perbandingan atau analisis.',
    },
    {
      term: 'Mean Difference',
      definition:
        'Selisih rata-rata outcome antara dua kelompok atau kondisi.',
    },
    {
      term: 'Within-group Variation',
      definition:
        'Variasi nilai antar pengamatan dalam kelompok yang sama.',
    },
    {
      term: 'Between-group Difference',
      definition:
        'Perbedaan karakteristik atau ukuran outcome antar kelompok.',
    },
    {
      term: 'Independent Samples t-test',
      definition:
        'Metode pengujian perbedaan rata-rata dua kelompok independen.',
    },
    {
      term: 'Welch t-test',
      definition:
        'Uji perbedaan dua rata-rata independen tanpa asumsi varians populasi yang sama.',
    },
    {
      term: 'Paired t-test',
      definition:
        'Uji terhadap rata-rata selisih pada data berpasangan.',
    },
    {
      term: 'Mann–Whitney U Test',
      definition:
        'Metode perbandingan dua kelompok independen berdasarkan peringkat.',
    },
    {
      term: 'Wilcoxon Signed-rank Test',
      definition:
        'Metode pengujian berpasangan berdasarkan tanda dan peringkat besarnya selisih.',
    },
    {
      term: 'Chi-square Test',
      definition:
        'Metode yang membandingkan frekuensi observasi dengan frekuensi harapan.',
    },
    {
      term: 'Fisher Exact Test',
      definition:
        'Metode pengujian asosiasi kategorik berdasarkan probabilitas exact dengan kondisi yang ditentukan.',
    },
    {
      term: 'McNemar Test',
      definition:
        'Metode pengujian perbedaan proporsi marginal pada outcome biner berpasangan.',
    },
    {
      term: 'Standard Error',
      definition:
        'Simpangan baku distribusi sampling suatu estimator.',
    },
    {
      term: 'Confidence Interval',
      definition:
        'Rentang estimasi yang dibentuk menggunakan prosedur dengan tingkat cakupan tertentu.',
    },
    {
      term: 'Effect Size',
      definition:
        'Ukuran besar perbedaan atau asosiasi yang menjadi perhatian penelitian.',
    },
    {
      term: 'Cohen d',
      definition:
        'Ukuran selisih rata-rata yang distandardisasi menggunakan simpangan baku tertentu.',
    },
    {
      term: 'Hedges g',
      definition:
        'Standardized mean difference dengan koreksi bias sampel kecil.',
    },
    {
      term: 'Statistical Power',
      definition:
        'Probabilitas menolak hipotesis nol ketika alternatif tertentu benar.',
    },
    {
      term: 'Statistical Significance',
      definition:
        'Hasil pengujian yang memenuhi kriteria signifikansi statistik yang ditetapkan.',
    },
    {
      term: 'Practical Significance',
      definition:
        'Makna atau kepentingan besar efek dalam konteks kehidupan atau penelitian.',
    },
    {
      term: 'Crude Comparison',
      definition:
        'Perbandingan kelompok tanpa penyesuaian terhadap kovariat.',
    },
    {
      term: 'Adjusted Comparison',
      definition:
        'Perbandingan kelompok setelah memperhitungkan kovariat melalui metode tertentu.',
    },
  ],
}

export default lesson
