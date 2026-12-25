
import type { StudyLesson } from '../lessonTypes'

const lesson: StudyLesson = {
  topic: 'Uji-t (PROC TTEST)',
  englishTitle: 'PROC TTEST',

  introduction:
    'Uji-t atau t-test adalah metode statistik yang digunakan untuk menguji perbedaan rata-rata. Uji-t membantu peneliti mengetahui apakah perbedaan yang ditemukan cukup besar dibandingkan dengan ketidakpastian akibat variasi sampel. Dalam penelitian epidemiologi gizi, uji-t dapat digunakan untuk membandingkan asupan protein, berat badan, tekanan darah, aktivitas fisik, atau indikator kesehatan lainnya. SAS menyediakan PROC TTEST untuk menjalankan beberapa jenis uji-t sesuai dengan rancangan penelitian.',

  objectives: [
    'Memahami tujuan dan konsep dasar uji-t.',
    'Memahami hipotesis nol dan hipotesis alternatif.',
    'Membedakan One-Sample, Independent Samples, dan Paired T-Test.',
    'Memahami hubungan mean, standard deviation, dan standard error.',
    'Memahami cara menghitung t-statistic.',
    'Memahami degrees of freedom atau derajat kebebasan.',
    'Membedakan Pooled T-Test dan Welch T-Test.',
    'Memahami asumsi yang diperlukan dalam uji-t.',
    'Membaca p-value, mean difference, dan confidence interval.',
    'Memahami ukuran efek seperti Cohen’s d.',
    'Menginterpretasikan hasil PROC TTEST dalam penelitian gizi.',
    "Membedakan perbandingan dua kategori caregiver dari analisis tiga kategori tesis dan membaca interval selisih.",
  ],

  analogy:
    "Bayangkan dua kelompok murid melempar bola. Rata-rata kelompok kedua lebih jauh, tetapi lemparan setiap murid berbeda. Uji-t menilai selisih rata-rata dibanding ketidakpastiannya; bukan sekadar melihat mana yang lebih besar.",

  map: [
    'Tentukan pertanyaan penelitian',
    'Tentukan hipotesis',
    'Identifikasi rancangan penelitian',
    'Pilih jenis uji-t',
    'Periksa asumsi',
    'Hitung t-statistic',
    'Tentukan degrees of freedom',
    'Periksa p-value dan confidence interval',
    'Interpretasikan besar efek',
    'Tarik kesimpulan penelitian',
  ],

  formula: `/* One-Sample T-Test */
proc ttest data=elderly h0=60 alpha=0.05;
  var protein;
run;

/* Independent Samples T-Test */
proc ttest data=elderly alpha=0.05;
  class care_group;
  var protein;
run;

/* Paired T-Test */
proc ttest data=intervention alpha=0.05;
  paired after*before;
run;

/* Rumus One-Sample T-Test */
SE = SD / sqrt(n);
t = (mean - reference_mean) / SE;
df = n - 1;

/* Rumus Welch T-Test */
SE = sqrt((sd1**2/n1) + (sd2**2/n2));
t = (mean1 - mean2) / SE;

/* Rumus Paired T-Test */
difference = after - before;
t = mean_difference / (sd_difference / sqrt(n));`,

  sections: [
    {
      title: '1. Apa itu Uji-t?',
      paragraphs: [
        'Uji-t adalah metode statistik inferensial yang digunakan untuk menguji hipotesis mengenai rata-rata populasi berdasarkan data sampel.',
        'Perbedaan rata-rata saja belum cukup untuk menyimpulkan bahwa terdapat perbedaan pada populasi. Peneliti juga perlu mempertimbangkan variasi data dan jumlah observasi.',
      ],
      points: [
        'Mean menunjukkan nilai rata-rata.',
        'Standard deviation menunjukkan variasi antarobservasi.',
        'Standard error menunjukkan ketidakpastian estimasi mean atau selisih mean.',
        'Jumlah sampel memengaruhi ketepatan estimasi.',
        'Uji-t membandingkan perbedaan yang diamati dengan standard error.',
        'Uji-t tidak otomatis membuktikan hubungan sebab-akibat.',
      ],
    },

    {
      title: '2. Hipotesis Nol dan Hipotesis Alternatif',
      paragraphs: [
        'Sebelum melakukan uji-t, peneliti menentukan hipotesis yang akan diuji. Hipotesis nol biasanya menyatakan bahwa tidak terdapat perbedaan rata-rata pada populasi.',
        'Hipotesis alternatif menyatakan bahwa terdapat perbedaan atau arah perbedaan tertentu.',
      ],
      points: [
        'H0: hipotesis nol.',
        'H1 atau Ha: hipotesis alternatif.',
        'Contoh H0: mean protein kelompok Low sama dengan kelompok High.',
        'Contoh H1: mean protein kelompok Low berbeda dari kelompok High.',
        'Alpha adalah batas tingkat kesalahan tipe I yang ditentukan sebelum analisis.',
        'Alpha yang sering digunakan adalah 0.05.',
        'Jika p-value lebih kecil dari alpha, H0 ditolak.',
        'Jika p-value tidak lebih kecil dari alpha, bukti belum cukup untuk menolak H0.',
        'Gagal menolak H0 tidak berarti H0 terbukti benar.',
      ],
    },

    {
      title: '3. Tiga Jenis Uji-t',
      paragraphs: [
        'Pemilihan jenis uji-t ditentukan oleh pertanyaan penelitian dan hubungan antarobservasi, bukan hanya oleh jumlah kelompok.',
      ],
      points: [
        'One-Sample T-Test: membandingkan mean satu sampel dengan nilai referensi.',
        'Independent Samples T-Test: membandingkan mean dua kelompok yang independen.',
        'Paired T-Test: membandingkan dua pengukuran yang saling berpasangan.',
        'Contoh satu sampel: mean protein dibandingkan dengan referensi 60 gram.',
        'Contoh independen: protein kelompok caregiving Low dan High.',
        'Contoh berpasangan: berat badan sebelum dan sesudah intervensi pada peserta yang sama.',
        'Pemilihan jenis uji yang salah dapat menghasilkan standard error dan p-value yang tidak tepat.',
      ],
    },

    {
      title: '4. One-Sample T-Test',
      paragraphs: [
        'One-Sample T-Test digunakan untuk mengetahui apakah mean populasi berbeda dari nilai referensi yang telah ditentukan.',
        'Sebagai contoh, peneliti ingin mengetahui apakah rata-rata asupan protein suatu populasi lansia berbeda dari nilai referensi 60 gram per hari.',
      ],
      points: [
        'H0: mean populasi = nilai referensi.',
        'H1: mean populasi berbeda dari nilai referensi.',
        'Rumus SE = SD / sqrt(n).',
        'Rumus t = (mean sampel - nilai referensi) / SE.',
        'Degrees of freedom = n - 1.',
        'Dalam SAS, H0= digunakan untuk menentukan nilai referensi.',
        'VAR menentukan variabel numerik yang diuji.',
        'Nilai referensi harus memiliki alasan yang sesuai dengan penelitian.',
        'Menguji mean terhadap suatu referensi tidak sama dengan menghitung proporsi individu yang memenuhi kebutuhan gizi.',
      ],
    },

    {
      title: '5. Independent Samples T-Test',
      paragraphs: [
        'Independent Samples T-Test digunakan untuk membandingkan rata-rata dua kelompok yang tidak saling berpasangan.',
        'Misalnya, peneliti membandingkan asupan protein antara lansia dengan durasi caregiving rendah dan lansia dengan durasi caregiving tinggi.',
      ],
      points: [
        'Setiap peserta hanya menjadi anggota satu kelompok dalam perbandingan.',
        'Observasi antarunit harus independen.',
        'CLASS menentukan variabel kelompok.',
        'VAR menentukan variabel numerik yang dibandingkan.',
        'H0: selisih mean populasi = 0.',
        'H1: selisih mean populasi tidak sama dengan 0.',
        'Ukuran sampel kedua kelompok tidak harus sama.',
        'Variasi kedua kelompok perlu diperhatikan.',
        'Perbedaan mean dalam penelitian observasional belum tentu merupakan efek kausal.',
      ],
    },

    {
      title: '6. Pooled T-Test dan Welch T-Test',
      paragraphs: [
        'Independent Samples T-Test memiliki dua pendekatan umum. Pooled T-Test menggunakan asumsi bahwa varians kedua populasi sama, sedangkan Welch T-Test tidak memerlukan asumsi tersebut.',
        'Dalam output PROC TTEST, pendekatan Welch biasanya ditampilkan dengan metode Satterthwaite.',
      ],
      points: [
        'Pooled T-Test menggunakan estimasi varians gabungan.',
        'Degrees of freedom Pooled T-Test = n1 + n2 - 2.',
        'Welch T-Test menggunakan varians dan ukuran sampel masing-masing kelompok.',
        'Standard error Welch = sqrt(SD1 kuadrat / n1 + SD2 kuadrat / n2).',
        'Welch menggunakan derajat kebebasan yang disesuaikan.',
        'Degrees of freedom Welch dapat berupa angka desimal.',
        'Welch sering menjadi pilihan yang wajar ketika kesamaan varians tidak dapat diasumsikan.',
        'Jangan memilih metode hanya berdasarkan p-value yang paling kecil.',
        'Uji kesamaan varians tidak perlu menjadi satu-satunya dasar pemilihan metode.',
      ],
    },

    {
      title: '7. Paired T-Test',
      paragraphs: [
        'Paired T-Test digunakan ketika dua nilai memiliki hubungan pasangan, misalnya dua pengukuran dari peserta yang sama sebelum dan sesudah intervensi.',
        'Uji ini tidak memperlakukan kedua pengukuran sebagai kelompok independen. Sebaliknya, SAS menghitung selisih setiap pasangan dan menguji mean selisih tersebut.',
      ],
      points: [
        'Contoh: berat badan sebelum dan sesudah intervensi.',
        'Contoh: asupan protein sebelum dan sesudah edukasi gizi.',
        'Difference = after - before.',
        'H0: mean selisih populasi = 0.',
        'Rumus t = mean difference / standard error difference.',
        'Degrees of freedom = jumlah pasangan lengkap - 1.',
        'Distribusi yang diperiksa terutama adalah distribusi selisih pasangan.',
        'Jika salah satu pengukuran missing, pasangan tersebut tidak lengkap.',
        'Dalam SAS, PAIRED after*before menguji selisih after - before.',
      ],
    },

    {
      title: '8. Memahami T-Statistic',
      paragraphs: [
        'T-statistic menunjukkan seberapa jauh estimasi perbedaan berada dari nilai hipotesis nol dalam satuan standard error.',
        'Semakin besar nilai absolut t, semakin jauh hasil pengamatan dari nilai yang diharapkan berdasarkan hipotesis nol, dengan mempertimbangkan ketidakpastiannya.',
      ],
      points: [
        't = estimated difference / standard error.',
        't = 0 berarti estimasi perbedaan sama dengan nilai hipotesis nol.',
        't positif menunjukkan arah perbedaan positif.',
        't negatif menunjukkan arah perbedaan negatif.',
        'Nilai absolut t yang lebih besar biasanya menghasilkan p-value yang lebih kecil pada degrees of freedom yang sama.',
        'Standard error yang besar dapat menghasilkan t yang kecil meskipun selisih mean cukup besar.',
        'T-statistic bukan ukuran langsung pentingnya perbedaan secara klinis.',
      ],
    },

    {
      title: '9. Standard Deviation dan Standard Error',
      paragraphs: [
        'Standard deviation dan standard error memiliki fungsi berbeda. Standard deviation menggambarkan variasi antarindividu, sedangkan standard error menggambarkan ketidakpastian estimasi statistik.',
      ],
      points: [
        'SD besar berarti nilai antarindividu lebih bervariasi.',
        'SE mean = SD / sqrt(n).',
        'Dengan SD yang sama, sampel yang lebih besar menghasilkan SE yang lebih kecil.',
        'SE yang lebih kecil biasanya menghasilkan confidence interval yang lebih sempit.',
        'Sampel besar dapat mendeteksi perbedaan mean yang kecil.',
        'Signifikansi statistik tidak otomatis berarti perbedaan tersebut penting.',
      ],
    },

    {
      title: '10. Degrees of Freedom',
      paragraphs: [
        'Degrees of freedom atau derajat kebebasan menunjukkan jumlah informasi bebas yang tersedia dalam suatu perhitungan statistik.',
        'Derajat kebebasan menentukan bentuk distribusi t yang digunakan untuk menghitung p-value dan confidence interval.',
      ],
      points: [
        'One-Sample T-Test: df = n - 1.',
        'Paired T-Test: df = jumlah pasangan lengkap - 1.',
        'Pooled T-Test: df = n1 + n2 - 2.',
        'Welch T-Test menggunakan rumus Welch-Satterthwaite.',
        'Distribusi t dengan df kecil memiliki ekor yang lebih tebal.',
        'Ketika df meningkat, distribusi t semakin mendekati distribusi normal.',
      ],
    },

    {
      title: '11. Memahami P-value',
      paragraphs: [
        'P-value adalah probabilitas memperoleh hasil uji yang sama ekstrem atau lebih ekstrem daripada hasil yang diamati, dengan mengasumsikan hipotesis nol dan asumsi model berlaku.',
        'P-value membantu menilai seberapa tidak sesuai data dengan hipotesis nol, tetapi tidak memberikan ukuran langsung besar perbedaan.',
      ],
      points: [
        'Jika p = 0.01 dan alpha = 0.05, H0 ditolak.',
        'Jika p = 0.20 dan alpha = 0.05, bukti belum cukup untuk menolak H0.',
        'P-value bukan probabilitas bahwa H0 benar.',
        'P-value bukan probabilitas bahwa hasil terjadi secara kebetulan.',
        'P-value dipengaruhi oleh besar efek, variasi data, dan jumlah sampel.',
        'Jangan menyimpulkan kedua kelompok sama hanya karena p-value lebih besar dari 0.05.',
      ],
    },

    {
      title: '12. Confidence Interval',
      paragraphs: [
        'Confidence interval menunjukkan rentang estimasi yang dibentuk menggunakan prosedur statistik tertentu. Interval membantu peneliti memahami arah, besar, dan ketidakpastian perbedaan.',
        'Confidence interval 95% memiliki makna bahwa dalam pengambilan sampel berulang, sekitar 95% interval yang dihitung dengan prosedur tersebut akan mencakup parameter populasi yang sebenarnya jika asumsi berlaku.',
      ],
      points: [
        'Rumus CI = estimated difference ± critical t * SE.',
        'Interval yang sempit menunjukkan estimasi yang lebih presisi.',
        'Interval yang lebar menunjukkan ketidakpastian yang lebih besar.',
        'Untuk uji dua sisi pada alpha 0.05, CI 95% yang tidak mencakup nol sesuai dengan penolakan H0 selisih nol menggunakan metode yang sama.',
        'CI yang mencakup nol tidak membuktikan bahwa kedua kelompok sama.',
        'Periksa apakah rentang interval mencakup perbedaan yang penting secara praktis.',
      ],
    },

    {
      title: '13. One-Sided dan Two-Sided T-Test',
      paragraphs: [
        'Two-sided T-Test menguji apakah terdapat perbedaan ke arah mana pun. One-sided T-Test menguji perbedaan ke arah tertentu yang telah ditetapkan sebelum melihat hasil.',
      ],
      points: [
        'Two-sided: H1 menyatakan mean1 tidak sama dengan mean2.',
        'Right-sided: H1 menyatakan mean1 lebih besar dari mean2.',
        'Left-sided: H1 menyatakan mean1 lebih kecil dari mean2.',
        'Two-sided merupakan pilihan umum dalam banyak penelitian.',
        'Dalam SAS, SIDES=2 digunakan untuk uji dua sisi.',
        'SIDES=U digunakan untuk alternatif arah atas.',
        'SIDES=L digunakan untuk alternatif arah bawah.',
        'Arah uji harus ditentukan berdasarkan pertanyaan penelitian.',
        'Jangan mengganti uji dua sisi menjadi satu sisi setelah melihat hasil.',
      ],
    },

    {
      title: '14. Effect Size: Cohen’s d',
      paragraphs: [
        'Effect size adalah ukuran yang menggambarkan besarnya perbedaan. Cohen’s d menyatakan perbedaan mean dalam satuan simpangan baku.',
        'Effect size membantu membedakan antara hasil yang signifikan secara statistik dan hasil yang memiliki perbedaan penting secara substantif.',
      ],
      points: [
        'Untuk dua kelompok independen, Cohen’s d dapat dihitung dari selisih mean dibagi pooled SD.',
        'd = 0 berarti tidak terdapat perbedaan mean pada sampel.',
        'd positif atau negatif menunjukkan arah perbedaan.',
        'Nilai absolut d yang lebih besar menunjukkan perbedaan terstandardisasi yang lebih besar.',
        'Nilai 0.2, 0.5, dan 0.8 sering digunakan sebagai pedoman kasar, bukan batas universal.',
        'Hedges’ g memberikan koreksi bias untuk effect size terstandardisasi pada sampel kecil.',
        'Untuk data berpasangan, Cohen’s dz menggunakan SD dari selisih pasangan.',
        'Laporkan juga selisih mean dalam satuan asli karena lebih mudah diinterpretasikan.',
      ],
    },

    {
      title: '15. Asumsi Uji-t',
      paragraphs: [
        'Uji-t memiliki asumsi yang perlu diperiksa agar hasil inferensi dapat dipercaya. Asumsi yang relevan bergantung pada jenis uji-t yang digunakan.',
      ],
      points: [
        'Outcome berupa variabel numerik yang memiliki mean bermakna.',
        'Observasi atau pasangan yang berbeda bersifat independen.',
        'Pada sampel kecil, distribusi yang sangat menceng dapat menjadi masalah.',
        'Pencilan ekstrem dapat memengaruhi mean dan SD.',
        'Pooled T-Test mengasumsikan varians populasi yang sama.',
        'Welch T-Test tidak mengasumsikan varians populasi yang sama.',
        'Paired T-Test memerlukan struktur pasangan yang benar.',
        'Pada Paired T-Test, periksa distribusi selisih pasangan.',
        'Histogram dan boxplot membantu memeriksa distribusi.',
        'Uji normalitas tidak sebaiknya menjadi satu-satunya dasar pemilihan analisis.',
      ],
    },

    {
      title: '16. Alternatif Jika Asumsi Tidak Memadai',
      paragraphs: [
        'Jika data memiliki distribusi yang sangat menceng, pencilan ekstrem, atau skala pengukuran yang tidak sesuai, peneliti dapat mempertimbangkan metode lain.',
      ],
      points: [
        'Welch T-Test dapat digunakan ketika varians kedua kelompok berbeda.',
        'Transformasi log dapat dipertimbangkan untuk outcome positif yang sangat menceng.',
        'Wilcoxon Rank-Sum atau Mann-Whitney U dapat digunakan untuk perbandingan dua kelompok independen berdasarkan peringkat.',
        'Wilcoxon Signed-Rank dapat digunakan untuk data berpasangan dengan asumsi yang sesuai.',
        'Bootstrap dapat digunakan untuk memperkirakan ketidakpastian dengan pendekatan resampling yang sesuai desain.',
        'Metode nonparametrik tidak selalu menguji hipotesis yang sama dengan uji-t.',
        'Pilih metode berdasarkan pertanyaan penelitian dan karakteristik data.',
      ],
    },

    {
      title: '17. Membaca Output PROC TTEST',
      paragraphs: [
        'PROC TTEST menghasilkan beberapa bagian output yang membantu peneliti memahami data dan hasil pengujian.',
      ],
      points: [
        'N: jumlah observasi valid.',
        'Mean: rata-rata sampel.',
        'Std Dev: simpangan baku.',
        'Std Err: standard error.',
        'Difference: selisih mean yang diuji.',
        '95% CL Mean: batas interval kepercayaan mean atau selisih mean.',
        'Method: metode Pooled atau Satterthwaite.',
        'DF: degrees of freedom.',
        't Value: nilai t-statistic.',
        'Pr > |t|: p-value dua sisi.',
        'Equality of Variances: hasil pengujian kesamaan varians.',
        'Periksa urutan kelompok untuk memahami arah selisih.',
      ],
    },

    {
      title: '18. Melaporkan Hasil Penelitian',
      paragraphs: [
        'Pelaporan uji-t yang baik tidak hanya menyatakan apakah hasil signifikan. Peneliti perlu menjelaskan besar perbedaan, ketidakpastian, ukuran sampel, metode yang digunakan, dan relevansinya.',
      ],
      points: [
        'Laporkan jumlah observasi valid setiap kelompok.',
        'Laporkan mean dan SD setiap kelompok.',
        'Laporkan mean difference dan satuannya.',
        'Laporkan confidence interval 95%.',
        'Laporkan t-statistic, degrees of freedom, dan p-value.',
        'Sebutkan metode uji-t yang digunakan.',
        'Laporkan effect size jika relevan.',
        'Jelaskan penanganan missing value.',
        'Pertimbangkan pengujian berganda jika banyak hipotesis diuji.',
        'Hindari kesimpulan sebab-akibat dari perbandingan observasional sederhana.',
      ],
    },
    {
      "title": "Penerapan tesis S2: latihan membandingkan dua kelompok caregiving",
      "paragraphs": [
        "Studi 1 tesis Ivo Yuliana membandingkan tiga kategori caregiving dengan ANCOVA dan regresi tren; tidak dilaporkan sebagai PROC TTEST. Lab ini memilih non-caregiver dan ≥7 jam saja sebagai latihan statistik, bukan replikasi hasil.",
        "WHO Basic Epidemiology bab 4 membedakan asosiasi statistik, variasi acak, bias dan perancu. Untuk dua sampel independen dengan varians yang tidak diasumsikan sama, baca baris Satterthwaite (Welch), bersama selisih rata-rata dan CI 95%."
      ],
      "points": [
        "Kelompok 0 dan 2 saja: N valid 6 dan 5. Kategori 1 sengaja tidak termasuk; kesimpulan bukan untuk seluruh kategori.",
        "Aktivitas rata-rata 35,33 dan 37,60; selisih grup 2 minus 0 = 2,27 MET·jam/hari, CI 95% sekitar −0,39 sampai 4,93, p≈0,0844.",
        "CI mencakup nol; hasil tidak menunjukkan bukti cukup pada ambang 0,05, bukan bukti kesamaan ataupun hubungan sebab-akibat. Sampel kecil dan distribusi perlu diperiksa."
      ]
    },
  ],

  example:
    'Peneliti membandingkan asupan protein antara lansia dengan durasi caregiving rendah dan tinggi. Kelompok Low memiliki mean protein 70 gram, sedangkan kelompok High memiliki mean 50 gram. Selisih mean adalah 20 gram per hari. Welch T-Test dapat digunakan untuk menilai apakah selisih tersebut memberikan bukti terhadap hipotesis bahwa mean kedua populasi sama. Peneliti perlu melaporkan selisih 20 gram, confidence interval, p-value, dan karakteristik sampel. Perbedaan tersebut tidak langsung membuktikan bahwa caregiving menyebabkan perubahan asupan protein karena faktor lain seperti usia, kesehatan, dan kondisi ekonomi dapat berperan.',

  takeaways: [
    'Uji-t digunakan untuk menguji hipotesis mengenai mean.',
    'One-Sample T-Test membandingkan mean dengan nilai referensi.',
    'Independent Samples T-Test membandingkan dua kelompok independen.',
    'Paired T-Test menganalisis selisih dalam setiap pasangan.',
    'Welch T-Test tidak memerlukan asumsi varians populasi sama.',
    'T-statistic membandingkan estimasi perbedaan dengan standard error.',
    'Degrees of freedom memengaruhi distribusi t.',
    'P-value bukan ukuran besar efek.',
    'Confidence interval membantu memahami ketidakpastian estimasi.',
    'Cohen’s d mengukur perbedaan dalam satuan simpangan baku.',
    'Gagal menolak H0 tidak membuktikan kesamaan.',
    'Signifikansi statistik tidak sama dengan kepentingan klinis.',
    'Periksa asumsi sebelum menarik kesimpulan.',
    "Pilih bentuk t-test sesuai desain; laporkan arah selisih, CI, denominator dan keterbatasan.",
  ],

  quiz: {
    question:
      'Peneliti mengukur asupan protein sebelum dan sesudah edukasi gizi pada 30 lansia yang sama. Uji statistik manakah yang paling sesuai untuk menguji mean perubahan, jika asumsi terpenuhi?',
    options: [
      'Paired T-Test',
      'Independent Samples T-Test',
      'One-Sample T-Test terhadap protein sebelum saja',
      'Chi-Square Test',
    ],
    answer: 'Paired T-Test',
    explanation:
      'Pengukuran sebelum dan sesudah berasal dari peserta yang sama sehingga membentuk pasangan. Paired T-Test menguji rata-rata selisih dalam setiap pasangan.',
  },

  glossary: [
    {
      term: 'T-Test',
      definition:
        'Metode statistik untuk menguji hipotesis mengenai rata-rata.',
    },
    {
      term: 'One-Sample T-Test',
      definition:
        'Uji yang membandingkan mean satu sampel dengan nilai referensi.',
    },
    {
      term: 'Independent Samples T-Test',
      definition:
        'Uji yang membandingkan mean dua kelompok independen.',
    },
    {
      term: 'Paired T-Test',
      definition:
        'Uji yang menganalisis mean selisih dari pengukuran berpasangan.',
    },
    {
      term: 'Pooled T-Test',
      definition:
        'Uji dua mean independen yang menggunakan asumsi varians populasi sama.',
    },
    {
      term: 'Welch T-Test',
      definition:
        'Uji dua mean independen yang tidak mensyaratkan varians populasi sama.',
    },
    {
      term: 'Satterthwaite',
      definition:
        'Pendekatan untuk memperkirakan derajat kebebasan ketika varians tidak diasumsikan sama.',
    },
    {
      term: 'Null Hypothesis',
      definition:
        'Hipotesis yang diuji, biasanya menyatakan tidak terdapat perbedaan.',
    },
    {
      term: 'Alternative Hypothesis',
      definition:
        'Hipotesis alternatif yang menyatakan perbedaan atau arah tertentu.',
    },
    {
      term: 'T-Statistic',
      definition:
        'Jarak estimasi dari nilai hipotesis nol dalam satuan standard error.',
    },
    {
      term: 'Degrees of Freedom',
      definition:
        'Derajat kebebasan yang digunakan dalam perhitungan distribusi statistik.',
    },
    {
      term: 'Standard Error',
      definition:
        'Ukuran ketidakpastian suatu estimasi statistik.',
    },
    {
      term: 'P-value',
      definition:
        'Probabilitas memperoleh statistik uji sama ekstrem atau lebih ekstrem dengan asumsi hipotesis nol berlaku.',
    },
    {
      term: 'Confidence Interval',
      definition:
        'Interval estimasi yang dibentuk menggunakan prosedur dengan tingkat cakupan tertentu.',
    },
    {
      term: 'Mean Difference',
      definition:
        'Selisih antara dua rata-rata atau rata-rata dari selisih pasangan.',
    },
    {
      term: 'Effect Size',
      definition:
        'Ukuran yang menggambarkan besarnya perbedaan atau hubungan.',
    },
    {
      term: 'Cohen’s d',
      definition:
        'Ukuran perbedaan mean yang dinyatakan dalam satuan simpangan baku.',
    },
    {
      term: 'Hedges’ g',
      definition:
        'Ukuran efek terstandardisasi dengan koreksi bias sampel kecil.',
    },
    {
      term: 'Type I Error',
      definition:
        'Kesalahan menolak hipotesis nol ketika hipotesis nol sebenarnya benar.',
    },
    {
      term: 'Type II Error',
      definition:
        'Kesalahan gagal menolak hipotesis nol ketika alternatif tertentu sebenarnya benar.',
    },
    {
      term: 'Statistical Power',
      definition:
        'Probabilitas menolak hipotesis nol ketika alternatif tertentu benar.',
    },
  ],

  sasLabs: [
    {
      id: 'ttest-one-sample-manual',
      title: 'Lab 1 — One-Sample T-Test',
      description:
        'Menguji apakah rata-rata asupan protein berbeda dari nilai referensi 60 gram menggunakan statistik yang sudah tersedia pada PROC MEANS.',

      initialCode: `data elderly;
  input id protein;
  datalines;
1 60
2 65
3 70
4 75
5 80
;
run;

data centered;
  set elderly;

  reference = 60;
  difference = protein - reference;
run;

proc print data=centered;
run;

proc means data=elderly
  n mean std stderr clm
  alpha=0.05 maxdec=4;
  var protein;
run;

proc means data=centered
  n mean std stderr t prt clm
  alpha=0.05 maxdec=4;
  var difference;
run;`,

      codeExplanations: [
        {
          code: 'reference = 60;',
          explanation:
            'Menentukan nilai referensi untuk hipotesis nol.',
        },
        {
          code: 'difference = protein - reference;',
          explanation:
            'Memusatkan data terhadap nilai referensi agar dapat diuji terhadap nol.',
        },
        {
          code: 'stderr',
          explanation:
            'Menghitung standard error dari mean.',
        },
        {
          code: 't prt',
          explanation:
            'Menghitung t-statistic dan p-value dua sisi untuk hipotesis mean sama dengan nol.',
        },
        {
          code: 'clm alpha=0.05',
          explanation:
            'Menghitung confidence interval 95%.',
        },
      ],

      interpretation: [
        'Jumlah observasi adalah 5.',
        'Mean protein adalah 70 gram.',
        'Standard deviation sekitar 7.9057 gram.',
        'Standard error sekitar 3.5355 gram.',
        'Mean difference terhadap referensi adalah 10 gram.',
        'T-statistic sekitar 2.8284.',
        'Degrees of freedom adalah 4.',
        'P-value dua sisi sekitar 0.0474.',
        'Confidence interval 95% untuk selisih sekitar 0.18 hingga 19.82 gram.',
        'Pada alpha 0.05, H0 ditolak.',
        'Hasil ini belum membuktikan bahwa seluruh peserta memenuhi kebutuhan protein individual.',
      ],

      exercises: [
        {
          title: 'Mengubah Nilai Referensi',
          instruction:
            'Ubah nilai REFERENCE dari 60 menjadi 70.',
          expectedResult:
            'Mean difference menjadi 0, t menjadi 0, dan p-value menjadi 1.',
        },
        {
          title: 'Mengubah Tingkat Kepercayaan',
          instruction:
            'Ubah ALPHA dari 0.05 menjadi 0.01.',
          expectedResult:
            'Confidence interval 99% menjadi lebih lebar dan mencakup nol.',
        },
        {
          title: 'Memperbesar Variasi Data',
          instruction:
            'Ubah nilai protein pertama dari 60 menjadi 30.',
          expectedResult:
            'Mean dan standard deviation berubah sehingga t-statistic dan p-value juga berubah.',
        },
      ],
    },

    {
      id: 'ttest-independent-manual',
      title: 'Lab 2 — Independent Samples T-Test',
      description:
        'Membandingkan mean protein antara dua kelompok caregiving dan menghitung Pooled serta Welch T-Test secara manual.',

      initialCode: `data elderly;
  length care_group $8;
  input id care_group $ protein;
  datalines;
1 Low 60
2 Low 65
3 Low 70
4 Low 75
5 Low 80
6 High 30
7 High 40
8 High 50
9 High 60
10 High 70
;
run;

proc means data=elderly
  n mean std var stderr nway maxdec=4;
  class care_group;
  var protein;
run;

proc sgplot data=elderly;
  vbox protein / category=care_group;
run;

data manual_ttest;
  input n1 mean1 var1 n2 mean2 var2;
  datalines;
5 70 62.5 5 50 250
;
run;

data results;
  set manual_ttest;

  difference = mean1 - mean2;

  pooled_var =
    ((n1-1)*var1 + (n2-1)*var2) /
    (n1+n2-2);

  pooled_sd = sqrt(pooled_var);

  pooled_se =
    pooled_sd * sqrt(1/n1 + 1/n2);

  pooled_t = difference / pooled_se;
  pooled_df = n1 + n2 - 2;

  welch_se = sqrt(var1/n1 + var2/n2);
  welch_t = difference / welch_se;

  welch_df =
    ((var1/n1 + var2/n2)**2) /
    (((var1/n1)**2)/(n1-1) +
     ((var2/n2)**2)/(n2-1));

  cohens_d = difference / pooled_sd;
run;

proc print data=results;
  var difference pooled_sd pooled_se
      pooled_t pooled_df welch_se
      welch_t welch_df cohens_d;
run;`,

      codeExplanations: [
        {
          code: 'class care_group;',
          explanation:
            'Mengelompokkan statistik berdasarkan kategori caregiving.',
        },
        {
          code: 'vbox protein / category=care_group;',
          explanation:
            'Membandingkan distribusi protein antar kelompok.',
        },
        {
          code: 'difference = mean1 - mean2;',
          explanation:
            'Menghitung selisih mean Low dikurangi High.',
        },
        {
          code: 'pooled_var',
          explanation:
            'Menghitung varians gabungan dengan asumsi varians populasi sama.',
        },
        {
          code: 'welch_se',
          explanation:
            'Menghitung standard error tanpa mengasumsikan varians populasi sama.',
        },
        {
          code: 'welch_df',
          explanation:
            'Menghitung derajat kebebasan menggunakan pendekatan Welch-Satterthwaite.',
        },
        {
          code: 'cohens_d = difference / pooled_sd;',
          explanation:
            'Menghitung selisih mean dalam satuan pooled standard deviation.',
        },
      ],

      interpretation: [
        'Kelompok Low memiliki N=5, mean=70, dan variance=62.5.',
        'Kelompok High memiliki N=5, mean=50, dan variance=250.',
        'Selisih mean Low dikurangi High adalah 20 gram.',
        'Pooled SD adalah 12.5 gram.',
        'Pooled SE dan Welch SE sekitar 7.9057 gram.',
        'Pooled t dan Welch t sekitar 2.5298.',
        'Pooled degrees of freedom adalah 8.',
        'Welch degrees of freedom sekitar 5.8824.',
        'Cohen’s d adalah 1.6.',
        'Nilai t sama pada contoh ini karena ukuran kedua kelompok sama.',
        'Degrees of freedom berbeda sehingga p-value kedua metode dapat berbeda.',
        'Statistik ringkasan dimasukkan secara manual untuk tujuan pembelajaran.',
      ],

      exercises: [
        {
          title: 'Mengubah Selisih Mean',
          instruction:
            'Ubah MEAN2 pada MANUAL_TTEST dari 50 menjadi 60.',
          expectedResult:
            'Selisih mean menjadi 10 dan t-statistic menjadi sekitar 1.2649.',
        },
        {
          title: 'Membuat Varians Sama',
          instruction:
            'Ubah VAR2 menjadi 62.5 agar sama dengan VAR1.',
          expectedResult:
            'Welch DF dan Pooled DF sama-sama menjadi 8.',
        },
        {
          title: 'Mengubah Ukuran Sampel',
          instruction:
            'Ubah N2 menjadi 20 dengan statistik ringkasan lainnya tetap.',
          expectedResult:
            'Standard error dan degrees of freedom berubah. Pooled dan Welch tidak lagi harus menghasilkan nilai t yang sama.',
        },
      ],
    },

    {
      id: 'ttest-paired-manual',
      title: 'Lab 3 — Paired T-Test',
      description:
        'Menguji perubahan asupan protein sebelum dan sesudah edukasi gizi dengan menghitung selisih setiap peserta.',

      initialCode: `data intervention;
  input id before after;
  datalines;
1 50 55
2 60 70
3 55 60
4 65 80
5 70 75
6 60 70
;
run;

data paired_data;
  set intervention;

  difference = after - before;
run;

proc print data=paired_data;
run;

proc means data=paired_data
  n mean std min max maxdec=4;
  var before after;
run;

proc means data=paired_data
  n mean std stderr t prt clm
  alpha=0.05 maxdec=4;
  var difference;
run;

proc sgplot data=paired_data;
  scatter x=before y=after;
run;`,

      codeExplanations: [
        {
          code: 'difference = after - before;',
          explanation:
            'Menghitung perubahan protein pada setiap peserta.',
        },
        {
          code: 'var before after;',
          explanation:
            'Memeriksa statistik sebelum dan sesudah intervensi.',
        },
        {
          code: 'var difference;',
          explanation:
            'Melakukan pengujian terhadap mean selisih pasangan.',
        },
        {
          code: 't prt clm',
          explanation:
            'Menghasilkan t-statistic, p-value, dan confidence interval mean selisih.',
        },
      ],

      interpretation: [
        'Terdapat 6 pasangan lengkap.',
        'Mean protein sebelum intervensi adalah 60 gram.',
        'Mean protein sesudah intervensi sekitar 68.3333 gram.',
        'Mean perubahan sekitar 8.3333 gram.',
        'SD perubahan sekitar 4.0825 gram.',
        'Standard error perubahan sekitar 1.6667 gram.',
        'T-statistic adalah 5.',
        'Degrees of freedom adalah 5.',
        'P-value dua sisi sekitar 0.0041.',
        'Confidence interval 95% untuk perubahan sekitar 4.05 hingga 12.62 gram.',
        'Hasil menunjukkan bukti bahwa mean perubahan berbeda dari nol.',
        'Tanpa desain pembanding yang memadai, perubahan tersebut belum tentu sepenuhnya disebabkan oleh edukasi gizi.',
      ],

      exercises: [
        {
          title: 'Membalik Arah Selisih',
          instruction:
            'Ubah DIFFERENCE menjadi BEFORE - AFTER.',
          expectedResult:
            'Mean difference menjadi sekitar -8.3333 dan t menjadi -5, tetapi p-value dua sisi tetap sama.',
        },
        {
          title: 'Menambahkan Missing Value',
          instruction:
            'Ubah AFTER peserta pertama menjadi missing.',
          expectedResult:
            'Jumlah selisih valid menjadi 5 karena pasangan pertama tidak lengkap.',
        },
        {
          title: 'Tidak Ada Perubahan',
          instruction:
            'Ubah seluruh nilai AFTER menjadi sama dengan BEFORE.',
          expectedResult:
            'Mean difference dan SD difference menjadi 0. T-statistic biasa tidak terdefinisi karena standard error nol.',
        },
      ],
    },

    {
      id: 'ttest-sample-size-variability',
      title: 'Lab 4 — Pengaruh Variasi dan Ukuran Sampel',
      description:
        'Memahami bagaimana perbedaan variasi dan jumlah sampel memengaruhi standard error dan t-statistic.',

      initialCode: `data scenarios;
  length scenario $20;
  input scenario $ n mean sd;
  datalines;
SmallSample 10 65 10
LargeSample 100 65 10
LowVariation 10 65 5
HighVariation 10 65 20
;
run;

data results;
  set scenarios;

  reference = 60;
  difference = mean - reference;

  stderr = sd / sqrt(n);
  t_value = difference / stderr;
  df = n - 1;
run;

proc print data=results;
  var scenario n mean sd difference
      stderr t_value df;
run;`,

      codeExplanations: [
        {
          code: 'stderr = sd / sqrt(n);',
          explanation:
            'Menghitung ketidakpastian estimasi mean.',
        },
        {
          code: 't_value = difference / stderr;',
          explanation:
            'Menghitung besarnya selisih dalam satuan standard error.',
        },
        {
          code: 'df = n - 1;',
          explanation:
            'Menghitung degrees of freedom untuk satu sampel.',
        },
      ],

      interpretation: [
        'Seluruh skenario memiliki mean difference sebesar 5.',
        'SmallSample memiliki SE sekitar 3.1623 dan t sekitar 1.5811.',
        'LargeSample memiliki SE sebesar 1 dan t sebesar 5.',
        'LowVariation memiliki SE sekitar 1.5811 dan t sekitar 3.1623.',
        'HighVariation memiliki SE sekitar 6.3246 dan t sekitar 0.7906.',
        'Sampel yang lebih besar dapat menghasilkan estimasi yang lebih presisi.',
        'Variasi data yang lebih besar dapat meningkatkan standard error.',
        'Perbedaan mean yang sama tidak selalu menghasilkan t-statistic yang sama.',
      ],

      exercises: [
        {
          title: 'Meningkatkan Jumlah Sampel',
          instruction:
            'Ubah N pada LargeSample dari 100 menjadi 400.',
          expectedResult:
            'Standard error menjadi 0.5 dan t-statistic menjadi 10.',
        },
        {
          title: 'Mengurangi Variasi',
          instruction:
            'Ubah SD pada HighVariation dari 20 menjadi 2.',
          expectedResult:
            'Standard error menjadi sekitar 0.6325 dan t menjadi sekitar 7.9057.',
        },
        {
          title: 'Mengubah Arah Perbedaan',
          instruction:
            'Ubah mean pada SmallSample dari 65 menjadi 55.',
          expectedResult:
            'T-statistic menjadi sekitar -1.5811.',
        },
      ],
    },

    {
      id: 'ttest-effect-size',
      title: 'Lab 5 — Effect Size dan Relevansi Praktis',
      description:
        'Membandingkan besar perbedaan dalam satuan asli dengan perbedaan terstandardisasi.',

      initialCode: `data studies;
  length study $12;
  input study $ n1 mean1 sd1 n2 mean2 sd2;
  datalines;
StudyA 20 70 10 20 60 10
StudyB 20 70 20 20 60 20
StudyC 20 65 5 20 60 5
;
run;

data effects;
  set studies;

  difference = mean1 - mean2;

  pooled_var =
    ((n1-1)*(sd1**2) + (n2-1)*(sd2**2)) /
    (n1+n2-2);

  pooled_sd = sqrt(pooled_var);

  cohens_d = difference / pooled_sd;

  df = n1 + n2 - 2;

  correction = 1 - 3/(4*df-1);

  hedges_g = cohens_d * correction;
run;

proc print data=effects;
  var study difference pooled_sd
      cohens_d hedges_g;
run;`,

      codeExplanations: [
        {
          code: 'difference = mean1 - mean2;',
          explanation:
            'Menghitung perbedaan dalam satuan asli.',
        },
        {
          code: 'pooled_sd = sqrt(pooled_var);',
          explanation:
            'Menghitung simpangan baku gabungan.',
        },
        {
          code: 'cohens_d = difference / pooled_sd;',
          explanation:
            'Menghitung standardized mean difference.',
        },
        {
          code: 'correction = 1 - 3/(4*df-1);',
          explanation:
            'Menggunakan pendekatan faktor koreksi bias sampel kecil untuk Hedges g.',
        },
      ],

      interpretation: [
        'StudyA memiliki mean difference 10 dan Cohen’s d sebesar 1.',
        'StudyB memiliki mean difference 10 dan Cohen’s d sebesar 0.5.',
        'StudyC memiliki mean difference 5 dan Cohen’s d sebesar 1.',
        'StudyA dan StudyB memiliki selisih mean sama tetapi variasi berbeda.',
        'StudyA dan StudyC memiliki Cohen’s d sama tetapi selisih mean asli berbeda.',
        'Hedges g sedikit lebih kecil daripada Cohen’s d pada contoh ini.',
        'Effect size terstandardisasi dan selisih dalam satuan asli memberikan informasi yang berbeda.',
      ],

      exercises: [
        {
          title: 'Menghilangkan Perbedaan Mean',
          instruction:
            'Ubah MEAN1 pada StudyA menjadi 60.',
          expectedResult:
            'Mean difference, Cohen’s d, dan Hedges g menjadi 0.',
        },
        {
          title: 'Mengurangi Variasi',
          instruction:
            'Ubah kedua SD pada StudyB menjadi 5.',
          expectedResult:
            'Cohen’s d menjadi 2.',
        },
        {
          title: 'Memperbesar Sampel',
          instruction:
            'Ubah N1 dan N2 pada StudyA menjadi 100.',
          expectedResult:
            'Cohen’s d tetap 1, sedangkan Hedges g semakin mendekati 1.',
        },
      ],
    },

    {
      id: 'ttest-native-procedure',
      title: 'Lab 6 — PROC TTEST Standar SAS',
      description:
        'Mempelajari sintaks asli PROC TTEST untuk satu sampel, dua kelompok independen, dan pengukuran berpasangan. Lab ini memerlukan implementasi PROC TTEST yang belum tersedia pada engine terakhir.',

      initialCode: `data elderly;
  length care_group $8;
  input id care_group $ protein;
  datalines;
1 Low 60
2 Low 65
3 Low 70
4 Low 75
5 Low 80
6 High 30
7 High 40
8 High 50
9 High 60
10 High 70
;
run;

/* One-Sample T-Test */
proc ttest data=elderly h0=60 alpha=0.05;
  var protein;
run;

/* Independent Samples T-Test */
proc ttest data=elderly alpha=0.05;
  class care_group;
  var protein;
run;

data intervention;
  input id before after;
  datalines;
1 50 55
2 60 70
3 55 60
4 65 80
5 70 75
6 60 70
;
run;

/* Paired T-Test */
proc ttest data=intervention alpha=0.05;
  paired after*before;
run;`,

      codeExplanations: [
        {
          code: 'proc ttest data=elderly h0=60;',
          explanation:
            'Menguji apakah mean populasi berbeda dari 60.',
        },
        {
          code: 'class care_group;',
          explanation:
            'Menentukan dua kelompok independen.',
        },
        {
          code: 'var protein;',
          explanation:
            'Menentukan variabel numerik yang diuji.',
        },
        {
          code: 'paired after*before;',
          explanation:
            'Menguji mean selisih AFTER dikurangi BEFORE.',
        },
        {
          code: 'alpha=0.05',
          explanation:
            'Menggunakan tingkat kepercayaan 95%.',
        },
      ],

      interpretation: [
        'One-Sample T-Test menguji mean protein seluruh peserta terhadap 60 gram.',
        'Mean protein seluruh peserta pada contoh ini adalah 60 gram.',
        'Independent Samples T-Test membandingkan kelompok High dan Low.',
        'SAS dapat menampilkan hasil Pooled dan Satterthwaite.',
        'Arah selisih mengikuti urutan kelompok pada output SAS.',
        'Paired T-Test menguji perubahan protein dalam peserta yang sama.',
        'Mean perubahan berpasangan sekitar 8.3333 gram.',
        'Lab ini dapat dijalankan pada SAS standar, tetapi membutuhkan pengembangan PROC TTEST pada SAS Playground.',
      ],

      exercises: [
        {
          title: 'Mengubah Hipotesis Nol',
          instruction:
            'Ubah H0=60 menjadi H0=65 pada One-Sample T-Test.',
          expectedResult:
            'Pengujian menggunakan referensi 65 gram.',
        },
        {
          title: 'Uji Satu Sisi',
          instruction:
            'Tambahkan SIDES=U pada Paired T-Test.',
          expectedResult:
            'Hipotesis alternatif menguji apakah mean perubahan lebih besar dari nol.',
        },
        {
          title: 'Confidence Interval 99%',
          instruction:
            'Ubah ALPHA=0.05 menjadi ALPHA=0.01.',
          expectedResult:
            'Confidence interval dua sisi menjadi 99% dan lebih lebar.',
        },
      ],
    },
    {
      "id": "phd-caregiver-ttest",
      "title": "Lab tesis: bandingkan aktivitas dua kelompok",
      "description": "Gunakan uji-t independen Welch untuk contoh non-caregiver versus ≥7 jam/minggu.",
      "initialCode": "/* Data sintetis; bukan data individu tesis. */\ndata care_raw;\n  input id age care_hours_week activity_mets_h_day skip_breakfast;\n  datalines;\n1 62 0 33 0\n2 65 0 35 0\n3 68 0 34 1\n4 71 0 36 0\n5 74 0 37 1\n6 63 2 35 0\n7 66 3 32 1\n8 69 4 36 0\n9 72 5 34 1\n10 75 6 37 0\n11 64 7 35 1\n12 67 10 38 1\n13 70 14 36 0\n14 73 21 40 1\n15 76 28 39 0\n16 67 . 35 0\n17 69 -2 36 1\n18 72 10 . 0\n19 74 0 37 2\n3 68 0 34 1\n;\nrun;\n\n/* ID 3 adalah duplikat identik yang sudah diaudit pada latihan. */\nproc sort data=care_raw out=care_unique nodupkey;\n  by id;\nrun;\n\ndata care_clean;\n  set care_unique;\n  flag_bad_care = 0;\n  flag_bad_skip = 0;\n  if care_hours_week ne . and care_hours_week < 0 then flag_bad_care = 1;\n  if flag_bad_care = 1 then care_hours_week = .;\n  if skip_breakfast ne . and skip_breakfast ne 0 and skip_breakfast ne 1 then flag_bad_skip = 1;\n  if flag_bad_skip = 1 then skip_breakfast = .;\n  care_group = .;\n  if care_hours_week = . then care_group = .;\n  else if care_hours_week < 0 then care_group = .;\n  else if care_hours_week = 0 then care_group = 0;\n  else if care_hours_week < 7 then care_group = 1;\n  else care_group = 2;\nrun;\n\ndata care_two;\n  set care_clean;\n  if care_group=0 or care_group=2;\nrun;\nproc ttest data=care_two;\n  class care_group;\n  var activity_mets_h_day;\nrun;",
      "codeExplanations": [
        {
          "code": "IF care_group=0 or care_group=2;",
          "explanation": "Memilih dua kategori yang telah ditetapkan untuk latihan."
        },
        {
          "code": "CLASS care_group;",
          "explanation": "Variabel kelompok dengan dua level."
        },
        {
          "code": "VAR activity_mets_h_day;",
          "explanation": "Outcome numerik yang dibandingkan."
        },
        {
          "code": "Satterthwaite",
          "explanation": "Baca hasil yang tidak mengasumsikan varians populasi sama. SAS juga memberikan pooled."
        }
      ],
      "interpretation": [
        "Kelompok 0 N=6, mean=35,33; kelompok 2 N=5, mean=37,60. Satu aktivitas hilang dikeluarkan.",
        "SAS umumnya menampilkan grup 0 minus 2: −2,27, t≈−1,985, df≈7,583, p≈0,0844, CI 95% ≈−4,93 sampai 0,39. Arah 2 minus 0 adalah kebalikannya.",
        "Hasil ini mentah, bukan adjusted, dan hanya ilustrasi; tidak setara dengan nilai p tren tesis."
      ],
      "exercises": [
        {
          "title": "Periksa arah",
          "instruction": "Tulis selisih 2 minus 0.",
          "expectedResult": "2,27 MET·jam/hari; CI −0,39 sampai 4,93."
        },
        {
          "title": "Masukkan tiga grup",
          "instruction": "Ubah filter agar ketiga kategori masuk lalu jalankan TTEST.",
          "expectedResult": "CLASS tidak lagi memiliki dua level; gunakan GLM untuk tiga kategori."
        },
        {
          "title": "Baca p dan CI",
          "instruction": "Apakah hasil membuktikan tidak ada perbedaan?",
          "expectedResult": "Tidak; CI lebar, mencakup nol dan nilai efek yang mungkin bermakna."
        }
      ]
    },
  ],
}

export default lesson
