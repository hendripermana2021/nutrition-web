
import type { StudyLesson } from '../lessonTypes'

// Pengayaan: Ivo Yuliana (2026), Associations of Caregiving Time with Dietary Habits and Lifestyles Among Japanese Adults, tesis S2 Ehime University.
// Angka yang eksplisit dirujuk ke tabel tesis adalah hasil terpublikasi dalam dokumen tersebut; data latihan adalah simulasi, bukan data individual tesis.

const lesson: StudyLesson = {
  topic: 'Nilai-p',
  englishTitle: 'p-values',

  introduction:
    'Nilai-p atau p-value merupakan ukuran statistik yang membantu peneliti mengevaluasi seberapa kompatibel hasil pengamatan dengan hipotesis nol dan asumsi model statistik. Nilai-p dihitung sebagai probabilitas memperoleh statistik uji yang sama ekstremnya atau lebih ekstrem daripada yang diamati, apabila hipotesis nol dan asumsi model benar. Nilai-p tidak menunjukkan probabilitas hipotesis nol benar, tidak mengukur besar efek, dan tidak menentukan apakah hasil penelitian penting bagi kesehatan atau kehidupan masyarakat.',

  objectives: [
    'Memahami pengertian dan tujuan p-value.',
    'Membedakan hipotesis nol dan hipotesis alternatif.',
    'Memahami hubungan statistik uji dengan p-value.',
    'Memahami distribusi statistik uji di bawah hipotesis nol.',
    'Membedakan one-tailed dan two-tailed test.',
    'Memahami significance level atau alpha.',
    'Membedakan Type I Error dan Type II Error.',
    'Memahami hubungan ukuran sampel dengan p-value.',
    'Memahami hubungan effect size dengan p-value.',
    'Memahami hubungan confidence interval dengan p-value.',
    'Mengenali masalah multiple testing dan p-hacking.',
    'Menghindari kesalahan interpretasi p-value.',
    'Melaporkan hasil pengujian secara ilmiah.',
    'Menerapkan interpretasi p-value dalam penelitian epidemiologi.',
    "Membaca p tren, p perbandingan, dan hasil tidak signifikan dalam tabel tesis sesuai hipotesis yang diuji.",
  ],

  analogy:
    "Jika koin adil dilempar berkali-kali, hasil yang sangat tidak biasa membuat kita mempertanyakan model koin adil. P-value mengukur seberapa ekstrem hasil menurut model nol, bukan kemungkinan bahwa hipotesis nol benar.",

  map: [
    'Tentukan pertanyaan penelitian',
    'Tentukan hipotesis nol dan alternatif',
    'Tentukan significance level',
    'Kumpulkan data',
    'Hitung statistik uji',
    'Tentukan distribusi di bawah H₀',
    'Hitung probabilitas hasil ekstrem',
    'Evaluasi p-value',
    'Periksa effect size dan confidence interval',
    'Interpretasikan hasil dalam konteks penelitian',
  ],

  sections: [
    {
      title: '1. Apa itu p-value?',
      paragraphs: [
        'P-value merupakan singkatan dari probability value.',
        'Nilai-p berada antara nol dan satu.',
        'Nilai-p dihitung dengan mengasumsikan hipotesis nol dan asumsi model statistik benar.',
        'Nilai-p menunjukkan probabilitas memperoleh statistik uji yang sama ekstremnya atau lebih ekstrem daripada statistik uji yang diamati.',
        'Nilai-p kecil menunjukkan bahwa hasil tersebut relatif tidak biasa menurut model hipotesis nol.',
        'Nilai-p besar tidak membuktikan bahwa hipotesis nol benar.',
      ],
    },
    {
      title: '2. Mengapa p-value diperlukan?',
      paragraphs: [
        'Data yang berasal dari sampel dapat berbeda meskipun diambil dari populasi yang sama.',
        'Misalnya, dua kelompok siswa dapat memiliki rata-rata nilai berbeda walaupun rata-rata populasi mereka sebenarnya sama.',
        'Perbedaan tersebut dapat muncul karena variasi sampling.',
        'P-value membantu mengevaluasi apakah statistik uji yang diperoleh relatif tidak biasa dibandingkan dengan distribusi yang diharapkan di bawah hipotesis nol.',
        'P-value merupakan salah satu bagian dari inferensi statistik, bukan satu-satunya dasar kesimpulan penelitian.',
      ],
    },
    {
      title: '3. Hipotesis nol (Null Hypothesis)',
      paragraphs: [
        'Hipotesis nol atau H₀ merupakan pernyataan statistik yang diuji menggunakan data.',
        'Dalam banyak penelitian, hipotesis nol menyatakan tidak terdapat perbedaan atau asosiasi pada parameter yang diuji.',
        'Misalnya, H₀ menyatakan bahwa rata-rata aktivitas fisik dua kelompok sama.',
        'Untuk koefisien regresi, H₀ sering menyatakan bahwa koefisien populasi sama dengan nol.',
        'Untuk risk ratio atau odds ratio, nilai nol asosiasi biasanya dinyatakan dengan rasio sama dengan satu.',
        'Hipotesis nol merupakan asumsi awal dalam perhitungan p-value, bukan fakta yang sudah terbukti.',
      ],
    },
    {
      title: '4. Hipotesis alternatif (Alternative Hypothesis)',
      paragraphs: [
        'Hipotesis alternatif atau H₁ menyatakan kondisi yang berbeda dari hipotesis nol.',
        'Hipotesis alternatif dapat menyatakan bahwa terdapat perbedaan tanpa menentukan arah.',
        'Hipotesis alternatif juga dapat menyatakan bahwa suatu parameter lebih besar atau lebih kecil daripada nilai tertentu.',
        'Arah hipotesis sebaiknya ditentukan sebelum melihat hasil penelitian.',
        'Mengubah hipotesis setelah melihat data dapat merusak validitas pengujian.',
      ],
    },
    {
      title: '5. Statistik uji (Test Statistic)',
      paragraphs: [
        'Statistik uji merupakan angka yang dihitung dari data untuk mengevaluasi hipotesis nol.',
        'Contoh statistik uji adalah z-statistic, t-statistic, F-statistic, dan chi-square statistic.',
        'Pada pengujian rata-rata, statistik uji sering membandingkan selisih estimasi terhadap nilai hipotesis nol dengan standard error.',
        'Misalnya, selisih rata-rata sebesar 20 dengan standard error sebesar 10 menghasilkan statistik z sebesar 2 pada pendekatan normal.',
        'Statistik uji kemudian dibandingkan dengan distribusi yang sesuai di bawah hipotesis nol.',
      ],
    },
    {
      title: '6. Distribusi di bawah hipotesis nol',
      paragraphs: [
        'Null distribution merupakan distribusi statistik uji apabila hipotesis nol dan asumsi model benar.',
        'Distribusi ini menggambarkan berbagai statistik uji yang mungkin diperoleh apabila penelitian diulang.',
        'Statistik uji yang berada dekat pusat distribusi biasanya tidak terlalu mengejutkan.',
        'Statistik uji yang berada jauh di bagian ekor distribusi biasanya lebih tidak biasa.',
        'P-value diperoleh dari probabilitas wilayah yang dianggap sama ekstremnya atau lebih ekstrem daripada statistik uji yang diamati.',
      ],
    },
    {
      title: '7. Contoh menggunakan lemparan koin',
      paragraphs: [
        'Misalkan sebuah koin dianggap adil dan setiap lemparan independen.',
        'Probabilitas memperoleh gambar pada satu lemparan adalah 0,5.',
        'Probabilitas memperoleh sepuluh gambar dalam sepuluh lemparan adalah 0,5 pangkat 10, yaitu sekitar 0,000977.',
        'Jika pengujian dua sisi mempertimbangkan sepuluh gambar atau sepuluh angka sebagai hasil yang sama ekstremnya, p-value adalah sekitar 0,001953.',
        'Hasil tersebut relatif jarang terjadi jika model koin adil benar.',
        'Namun, hasil tersebut tidak memberikan probabilitas bahwa koin adil atau tidak adil.',
      ],
    },
    {
      title: '8. One-tailed test',
      paragraphs: [
        'One-tailed test atau pengujian satu sisi mengevaluasi hipotesis alternatif dalam arah tertentu.',
        'Contohnya adalah menguji apakah rata-rata aktivitas fisik kelompok A lebih tinggi daripada kelompok B.',
        'P-value dihitung dari wilayah ekstrem pada arah yang ditentukan.',
        'Pengujian satu sisi harus memiliki alasan ilmiah dan ditetapkan sebelum melihat data.',
        'Pengujian satu sisi tidak boleh dipilih hanya karena menghasilkan p-value lebih kecil.',
      ],
    },
    {
      title: '9. Two-tailed test',
      paragraphs: [
        'Two-tailed test atau pengujian dua sisi mengevaluasi perbedaan dalam kedua arah.',
        'Contohnya adalah menguji apakah rata-rata aktivitas fisik kelompok A berbeda dari kelompok B.',
        'Untuk distribusi nol yang simetris, p-value dua sisi dapat dihitung dengan menjumlahkan probabilitas kedua ekor yang sama ekstremnya.',
        'Pada uji z dua sisi, p-value adalah dua kali probabilitas ekor di atas nilai absolut z.',
        'Pengujian dua sisi umum digunakan ketika perbedaan positif maupun negatif sama-sama relevan.',
      ],
    },
    {
      title: '10. Significance level (Alpha)',
      paragraphs: [
        'Significance level atau alpha merupakan batas probabilitas kesalahan tipe I yang ditetapkan dalam prosedur pengujian.',
        'Nilai alpha yang sering digunakan adalah 0,05.',
        'Jika p-value lebih kecil atau sama dengan alpha, hipotesis nol ditolak menurut aturan pengujian tersebut.',
        'Jika p-value lebih besar daripada alpha, peneliti gagal menolak hipotesis nol.',
        'Alpha sebaiknya ditetapkan sebelum analisis.',
        'Nilai 0,05 merupakan konvensi, bukan batas universal antara hasil yang benar dan salah.',
      ],
    },
    {
      title: '11. Type I Error',
      paragraphs: [
        'Type I Error terjadi ketika peneliti menolak hipotesis nol yang sebenarnya benar.',
        'Kesalahan ini sering disebut false positive dalam konteks pengujian hipotesis.',
        'Jika prosedur uji valid menggunakan alpha sebesar 0,05, tingkat kesalahan tipe I dikendalikan pada 5 persen dalam pengulangan prosedur di bawah hipotesis nol.',
        'Hal tersebut bukan berarti setiap hasil signifikan memiliki peluang 5 persen untuk salah.',
        'Pelanggaran asumsi atau pemilihan analisis berdasarkan hasil dapat mengubah tingkat kesalahan sebenarnya.',
      ],
    },
    {
      title: '12. Type II Error',
      paragraphs: [
        'Type II Error terjadi ketika peneliti gagal menolak hipotesis nol padahal alternatif tertentu benar.',
        'Probabilitas kesalahan tipe II dilambangkan dengan beta.',
        'Kesalahan ini dapat terjadi ketika ukuran sampel kecil, variasi data besar, atau efek yang sebenarnya kecil.',
        'P-value yang besar tidak selalu berarti tidak terdapat efek.',
        'Penelitian mungkin tidak memiliki informasi yang cukup untuk mendeteksi perbedaan yang relevan.',
      ],
    },
    {
      title: '13. Statistical power',
      paragraphs: [
        'Statistical power merupakan probabilitas menolak hipotesis nol ketika alternatif tertentu benar.',
        'Power dihitung sebagai satu dikurangi beta.',
        'Power dipengaruhi ukuran sampel, besar efek sebenarnya, variasi data, alpha, dan desain penelitian.',
        'Power sebesar 80 persen berarti prosedur memiliki probabilitas 80 persen untuk menolak H₀ pada alternatif dan kondisi yang ditentukan.',
        'Power sebaiknya dipertimbangkan dalam perencanaan penelitian sebelum data dikumpulkan.',
      ],
    },
    {
      title: '14. Pengaruh ukuran sampel',
      paragraphs: [
        'Ukuran sampel yang lebih besar biasanya menghasilkan standard error yang lebih kecil.',
        'Jika estimasi efek dan variasi tetap sama, standard error yang lebih kecil menghasilkan statistik uji yang lebih ekstrem.',
        'Akibatnya, p-value dapat menjadi lebih kecil.',
        'Efek yang sangat kecil dapat menjadi signifikan secara statistik pada sampel yang sangat besar.',
        'Oleh karena itu, p-value tidak dapat digunakan sebagai ukuran besar efek.',
      ],
    },
    {
      title: '15. Pengaruh variasi data',
      paragraphs: [
        'Variasi data yang besar biasanya meningkatkan ketidakpastian estimasi.',
        'Standard error dapat menjadi lebih besar ketika variasi meningkat dan ukuran sampel tetap.',
        'Statistik uji dapat menjadi lebih kecil meskipun estimasi efek tidak berubah.',
        'Akibatnya, p-value dapat meningkat.',
        'Penelitian dengan pengukuran yang lebih konsisten dapat memberikan estimasi yang lebih presisi.',
      ],
    },
    {
      title: '16. P-value dan effect size',
      paragraphs: [
        'Effect size menunjukkan besar perbedaan atau asosiasi yang ditemukan.',
        'P-value menunjukkan seberapa ekstrem statistik uji menurut model hipotesis nol.',
        'Dua penelitian dapat memiliki effect size yang sama tetapi p-value berbeda.',
        'Dua penelitian juga dapat memiliki p-value yang sama tetapi effect size berbeda.',
        'Peneliti perlu melaporkan effect size bersama p-value agar hasil dapat ditafsirkan dengan lebih baik.',
      ],
    },
    {
      title: '17. P-value dan confidence interval',
      paragraphs: [
        'Confidence interval memberikan informasi mengenai estimasi dan ketidakpastiannya.',
        'Pada pengujian dua sisi dengan metode inferensi yang sesuai, interval kepercayaan 95 persen yang tidak mencakup nilai hipotesis nol berkaitan dengan p-value kurang dari 0,05.',
        'Untuk mean difference dan koefisien regresi, nilai acuan nol biasanya adalah 0.',
        'Untuk risk ratio dan odds ratio, nilai acuan nol asosiasi biasanya adalah 1.',
        'Confidence interval juga membantu menilai berbagai besar efek yang kompatibel dengan data.',
        'Hubungan tersebut harus menggunakan metode pengujian dan pembentukan interval yang konsisten.',
      ],
    },
    {
      title: '18. Signifikansi statistik dan makna praktis',
      paragraphs: [
        'Signifikansi statistik berkaitan dengan aturan keputusan pengujian hipotesis.',
        'Makna praktis berkaitan dengan apakah besar efek penting bagi pasien, masyarakat, atau kebijakan kesehatan.',
        'Perbedaan aktivitas fisik sebesar satu menit per minggu dapat menghasilkan p-value kecil jika sampel sangat besar.',
        'Namun, perbedaan tersebut belum tentu penting bagi kesehatan.',
        'Sebaliknya, perbedaan yang cukup besar dapat menghasilkan p-value besar jika estimasinya tidak presisi.',
        'Peneliti harus mempertimbangkan besar efek, confidence interval, kualitas penelitian, dan konteks kesehatan.',
      ],
    },
    {
      title: '19. Kesalahan interpretasi p-value',
      paragraphs: [
        'P-value sebesar 0,03 bukan berarti hipotesis nol memiliki probabilitas 3 persen untuk benar.',
        'P-value sebesar 0,03 bukan berarti hipotesis alternatif memiliki probabilitas 97 persen untuk benar.',
        'P-value bukan probabilitas bahwa hasil penelitian terjadi karena kebetulan.',
        'P-value bukan probabilitas bahwa penelitian akan memberikan hasil yang sama apabila diulang.',
        'P-value kecil tidak membuktikan adanya hubungan sebab-akibat.',
        'P-value besar tidak membuktikan bahwa kedua kelompok sama.',
      ],
    },
    {
      title: '20. Mengapa p = 0,049 dan p = 0,051 hampir sama?',
      paragraphs: [
        'Kedua nilai tersebut berada sangat dekat satu sama lain.',
        'Dengan alpha 0,05, keduanya dapat menghasilkan keputusan pengujian yang berbeda.',
        'Namun, kekuatan informasi statistik yang disampaikan keduanya tidak berubah secara mendadak pada batas 0,05.',
        'Peneliti tidak boleh menyimpulkan bahwa satu hasil pasti benar dan hasil lainnya pasti salah.',
        'Laporkan nilai-p aktual bersama effect size dan confidence interval.',
      ],
    },
    {
      title: '21. Multiple testing',
      paragraphs: [
        'Multiple testing terjadi ketika peneliti melakukan banyak pengujian statistik.',
        'Semakin banyak hipotesis nol yang benar diuji, semakin besar peluang memperoleh setidaknya satu hasil signifikan palsu dalam kondisi umum.',
        'Jika 20 pengujian independen dilakukan dengan alpha 0,05 dan seluruh hipotesis nol benar, peluang memperoleh minimal satu hasil signifikan adalah sekitar 64,15 persen.',
        'Rumusnya adalah satu dikurangi satu minus alpha pangkat jumlah pengujian.',
        'Ketergantungan antar pengujian dapat mengubah probabilitas tersebut.',
      ],
    },
    {
      title: '22. Koreksi multiple comparisons',
      paragraphs: [
        'Koreksi Bonferroni membagi alpha dengan jumlah pengujian dalam keluarga hipotesis yang ditentukan.',
        'Jika terdapat 20 pengujian dengan family-wise alpha sebesar 0,05, batas Bonferroni adalah 0,0025.',
        'Metode Holm juga dapat digunakan untuk mengendalikan family-wise error rate.',
        'Metode Benjamini–Hochberg dapat digunakan untuk mengendalikan false discovery rate dalam kondisi yang sesuai.',
        'Pemilihan metode bergantung pada tujuan penelitian dan struktur pengujian.',
      ],
    },
    {
      title: '23. P-hacking',
      paragraphs: [
        'P-hacking merupakan praktik memilih atau mengubah analisis berdasarkan keinginan memperoleh p-value kecil tanpa memperhitungkan proses pemilihan tersebut.',
        'Contohnya adalah mencoba banyak kombinasi kovariat dan hanya melaporkan model yang signifikan.',
        'Contoh lainnya adalah menghapus pengamatan tanpa alasan ilmiah setelah melihat hasil pengujian.',
        'Praktik tersebut dapat meningkatkan risiko kesimpulan yang menyesatkan.',
        'Rencana analisis yang transparan dan pelaporan seluruh hasil relevan membantu mengurangi masalah ini.',
      ],
    },
    {
      title: '24. Analisis konfirmatori dan eksploratif',
      paragraphs: [
        'Analisis konfirmatori mengevaluasi hipotesis yang telah ditentukan sebelumnya.',
        'Analisis eksploratif bertujuan menemukan pola atau menghasilkan hipotesis baru.',
        'Keduanya dapat memberikan informasi yang bermanfaat.',
        'Namun, hasil eksploratif yang dipilih setelah melihat data tidak boleh diperlakukan seolah-olah merupakan pengujian konfirmatori yang telah direncanakan.',
        'Temuan eksploratif dapat memerlukan validasi pada penelitian independen.',
      ],
    },
    {
      title: '25. P-value dalam penelitian epidemiologi',
      paragraphs: [
        'Penelitian epidemiologi sering menggunakan p-value untuk mengevaluasi asosiasi antara paparan dan outcome.',
        'Misalnya, peneliti mengevaluasi hubungan caregiving time dengan aktivitas fisik wanita lanjut usia.',
        'Koefisien regresi menunjukkan besar asosiasi yang diperkirakan.',
        'Confidence interval menunjukkan ketidakpastian estimasi.',
        'P-value membantu mengevaluasi hipotesis nol terhadap koefisien tersebut.',
        'Confounding, selection bias, measurement bias, dan asumsi model tetap harus diperiksa.',
      ],
    },
    {
      title: '26. Cara melaporkan p-value',
      paragraphs: [
        'Laporkan estimasi efek dalam satuan yang jelas.',
        'Sertakan confidence interval dan jumlah peserta yang dianalisis.',
        'Laporkan nilai-p aktual dengan presisi yang wajar, misalnya p = 0,032.',
        'Untuk nilai yang sangat kecil, dapat digunakan bentuk seperti p < 0,001.',
        'Hindari melaporkan p = 0,000 hanya karena pembulatan software.',
        'Jelaskan metode pengujian, asumsi, kovariat, dan koreksi multiple testing jika digunakan.',
        'Jangan menggunakan p-value sebagai satu-satunya dasar kesimpulan penelitian.',
      ],
    },
    {
      title: "Studi kasus tesis S2 dan pengembangan S3",
      paragraphs: [
        "Pada Tabel 2 tesis Ivo Yuliana (2026), kategori total caregiving memiliki mean aktivitas fisik 35,4; 34,9; dan 37,1 MET·jam/hari (p tren <0,01). P tren menguji tren menurut pengodean kategori pada model regresi yang ditetapkan, bukan bahwa setiap kenaikan kategori meningkatkan mean, semua pasangan berbeda, atau probabilitas H0 benar kurang dari 1%. Pengodean tren asli perlu diperiksa melalui program analisis.",
        "Tabel 1 melaporkan energi pada kategori caregiving total 1869,9; 1973,1; dan 1808,5 kcal/hari dengan p tren 0,43. Tidak adanya signifikansi pada alpha 0,05 berarti bukti terhadap hipotesis nol tren belum cukup menurut model, bukan bukti pola makan semua kelompok identik. Bandingkan ukuran asosiasi, CI, jumlah peserta, dan kesalahan pengukuran.",
        "Studi 2 membandingkan perilaku menurut kategori caregiving. Tabel 4 menunjukkan proporsi makan malam larut pada laki-laki 32,2% versus 55,3% dengan p=0,01. Ini nilai p perbandingan dua kelompok yang dilaporkan, berbeda dari uji tren pada Tabel 3. Banyak outcome dan analisis strata dapat meningkatkan kemungkinan temuan positif kebetulan. Jangan membandingkan signifikansi antarjenis kelamin untuk membuktikan interaksi.",
        "Pengembangan S3: tentukan outcome primer, alpha, kontras dan pendekatan multipel sebelum analisis; laporkan estimasi, CI, p-value dan ketidakpastian. Rujukan: WHO (2006), bab 4, hlm. 69–71; tesis, Statistical analysis dan Tabel 1–4.",
      ],
      points: [
        "Latihan: rumuskan H0 pada uji tren dan H0 pada suatu kontras caregiver versus non-caregiver. Keduanya tidak otomatis identik.",
        "Catatan kritis: p tren <0,01 pada aktivitas fisik tidak membuktikan caregiving menyebabkan peningkatan aktivitas.",
      ],
    },
  ],

  example:
    'Dalam penelitian hipotetis terhadap wanita lanjut usia, analisis regresi linear menghasilkan koefisien caregiving time sebesar −15 menit aktivitas fisik per minggu untuk setiap tambahan satu jam caregiving per hari. Standard error koefisien adalah 5 menit. Dengan pendekatan normal, statistik z adalah −3, p-value dua sisi sekitar 0,0027, dan confidence interval 95 persen sekitar −24,8 hingga −5,2 menit. Hasil tersebut menunjukkan bahwa estimasi asosiasi negatif relatif tidak kompatibel dengan hipotesis koefisien nol menurut model yang digunakan. Namun, hasil tersebut tidak membuktikan bahwa caregiving menyebabkan penurunan aktivitas fisik karena kemungkinan confounding dan bias tetap perlu dipertimbangkan.',

  takeaways: [
    'P-value dihitung dengan mengasumsikan hipotesis nol dan model benar.',
    'P-value merupakan probabilitas hasil statistik uji yang sama ekstremnya atau lebih ekstrem.',
    'P-value bukan probabilitas hipotesis nol benar.',
    'P-value bukan ukuran besar efek.',
    'Alpha merupakan batas keputusan yang ditetapkan sebelumnya.',
    'Gagal menolak H₀ tidak berarti membuktikan H₀ benar.',
    'Ukuran sampel dan variasi data memengaruhi p-value.',
    'Signifikansi statistik berbeda dari kepentingan praktis.',
    'Confidence interval memberikan informasi mengenai presisi estimasi.',
    'Multiple testing dapat meningkatkan risiko false positive.',
    'P-hacking dapat menghasilkan bukti yang menyesatkan.',
    'Laporkan effect size, confidence interval, dan p-value secara bersama.',
    'P-value kecil tidak membuktikan hubungan sebab-akibat.',
    "P-value dinilai terhadap hipotesis dan model yang spesifik, bukan ukuran besar efek atau bukti kausal.",
  ],

  quiz: {
    question:
      'Suatu penelitian menghasilkan p-value sebesar 0,03. Apa interpretasi yang paling tepat?',
    options: [
      'Jika H₀ dan asumsi model benar, probabilitas memperoleh statistik uji setidaknya seekstrem yang diamati adalah 3 persen',
      'Hipotesis nol memiliki probabilitas 3 persen untuk benar',
      'Hipotesis alternatif memiliki probabilitas 97 persen untuk benar',
      'Efek penelitian pasti besar dan penting secara klinis',
    ],
    answer:
      'Jika H₀ dan asumsi model benar, probabilitas memperoleh statistik uji setidaknya seekstrem yang diamati adalah 3 persen',
    explanation:
      'P-value merupakan probabilitas yang dihitung berdasarkan distribusi statistik uji di bawah hipotesis nol. P-value tidak memberikan probabilitas kebenaran hipotesis maupun ukuran besar efek.',
  },

  glossary: [
    {
      term: 'p-value',
      definition:
        'Probabilitas memperoleh statistik uji setidaknya seekstrem yang diamati jika hipotesis nol dan asumsi model benar.',
    },
    {
      term: 'Null Hypothesis (H₀)',
      definition:
        'Hipotesis statistik yang menjadi dasar pengujian.',
    },
    {
      term: 'Alternative Hypothesis (H₁)',
      definition:
        'Hipotesis yang menyatakan kondisi alternatif terhadap hipotesis nol.',
    },
    {
      term: 'Test Statistic',
      definition:
        'Statistik yang dihitung dari data untuk mengevaluasi hipotesis nol.',
    },
    {
      term: 'Null Distribution',
      definition:
        'Distribusi statistik uji di bawah hipotesis nol dan asumsi model.',
    },
    {
      term: 'Significance Level (α)',
      definition:
        'Batas tingkat kesalahan tipe I yang ditetapkan dalam prosedur pengujian.',
    },
    {
      term: 'One-tailed Test',
      definition:
        'Pengujian hipotesis dengan alternatif pada satu arah tertentu.',
    },
    {
      term: 'Two-tailed Test',
      definition:
        'Pengujian hipotesis yang mempertimbangkan perbedaan dalam kedua arah.',
    },
    {
      term: 'Type I Error',
      definition:
        'Kesalahan menolak hipotesis nol yang sebenarnya benar.',
    },
    {
      term: 'Type II Error',
      definition:
        'Kesalahan gagal menolak hipotesis nol ketika alternatif tertentu benar.',
    },
    {
      term: 'Statistical Power',
      definition:
        'Probabilitas menolak hipotesis nol ketika alternatif tertentu benar.',
    },
    {
      term: 'Effect Size',
      definition:
        'Ukuran besar perbedaan atau asosiasi yang menjadi perhatian penelitian.',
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
      term: 'Multiple Testing',
      definition:
        'Pelaksanaan beberapa pengujian hipotesis statistik.',
    },
    {
      term: 'Bonferroni Correction',
      definition:
        'Metode pengendalian family-wise error rate dengan membagi alpha berdasarkan jumlah pengujian.',
    },
    {
      term: 'Family-wise Error Rate',
      definition:
        'Probabilitas melakukan setidaknya satu kesalahan tipe I dalam keluarga pengujian.',
    },
    {
      term: 'False Discovery Rate',
      definition:
        'Nilai harapan proporsi penolakan hipotesis yang salah di antara seluruh hipotesis yang ditolak.',
    },
    {
      term: 'P-hacking',
      definition:
        'Praktik pemilihan analisis berdasarkan hasil untuk memperoleh p-value kecil tanpa memperhitungkan proses pemilihan tersebut.',
    },
    {
      term: 'Statistical Significance',
      definition:
        'Keputusan pengujian yang memenuhi kriteria signifikansi yang ditentukan.',
    },
    {
      term: 'Practical Significance',
      definition:
        'Kepentingan besar efek dalam konteks kesehatan atau kehidupan nyata.',
    },
  ],
}

export default lesson
