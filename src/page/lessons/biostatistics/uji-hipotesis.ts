import type { StudyLesson } from '../lessonTypes'

// Pengayaan: Ivo Yuliana (2026), Associations of Caregiving Time with Dietary Habits and Lifestyles Among Japanese Adults, tesis S2 Ehime University.
// Angka yang eksplisit dirujuk ke tabel tesis berasal dari dokumen; seluruh data latihan dan usulan S3 bukan hasil penelitian asli.

const lesson: StudyLesson = {
  topic: 'Uji Hipotesis',
  englishTitle: 'Hypothesis Testing',

  introduction:
    'Uji hipotesis adalah metode statistik untuk menilai apakah data penelitian memberikan bukti yang cukup terhadap suatu dugaan awal. Metode ini membantu peneliti membedakan apakah perbedaan yang ditemukan mungkin terjadi karena variasi acak atau menunjukkan adanya suatu efek. Namun, uji hipotesis tidak memberikan kepastian mutlak bahwa suatu dugaan benar atau salah.',

  objectives: [
    'Memahami tujuan uji hipotesis dalam penelitian.',
    'Membedakan hipotesis nol dan hipotesis alternatif.',
    'Memahami tingkat signifikansi dan p-value.',
    'Membedakan uji satu arah dan dua arah.',
    'Memahami kesalahan tipe I dan tipe II.',
    'Memahami statistical power dan faktor yang memengaruhinya.',
    'Menafsirkan hasil pengujian secara tepat.',
    "Merumuskan H0/Ha sesuai uji tren tesis dan estimand longitudinal S3.",
  ],

  analogy:
    "Sebelum melihat hasil lomba, tentukan dugaan awal, pertanyaan, dan aturan penilaian. Uji hipotesis memeriksa seberapa tidak cocok data dengan dugaan awal berdasarkan aturan tersebut; bukan memastikan dugaan benar atau salah mutlak.",

  map: [
    'Tentukan pertanyaan penelitian',
    'Susun H₀ dan Ha',
    'Tentukan tingkat signifikansi',
    'Kumpulkan data',
    'Hitung statistik uji',
    'Hitung p-value',
    'Ambil keputusan',
    'Tafsirkan hasil dalam konteks penelitian',
  ],

  formula:
    'Statistik uji = (Estimasi − Nilai hipotesis nol) / Standard Error',

  sections: [
    {
      title: '1. Apa itu uji hipotesis?',
      paragraphs: [
        'Hipotesis adalah dugaan atau pernyataan mengenai suatu kondisi dalam populasi yang dapat diuji menggunakan data.',

        'Misalnya, seorang peneliti menduga bahwa perempuan lanjut usia dengan durasi caregiving yang panjang memiliki aktivitas fisik lebih rendah.',

        'Perbedaan yang ditemukan dalam sampel belum tentu mencerminkan perbedaan dalam populasi. Perbedaan tersebut juga dapat muncul akibat variasi pengambilan sampel.',

        'Uji hipotesis membantu menilai apakah hasil penelitian cukup tidak biasa apabila hipotesis nol benar.',
      ],
    },
    {
      title: '2. Hipotesis nol (Null Hypothesis)',
      paragraphs: [
        'Hipotesis nol atau H₀ merupakan pernyataan awal yang akan diuji. Hipotesis ini sering menyatakan tidak adanya perbedaan, hubungan, atau efek.',

        'Contohnya, H₀: tidak terdapat perbedaan rata-rata aktivitas fisik antara kelompok caregiving pendek dan kelompok caregiving panjang.',

        'Jika selisih rata-rata kedua kelompok dinyatakan dengan Δ, hipotesis nol dapat ditulis H₀: Δ = 0.',

        'Peneliti kemudian menilai apakah data memberikan bukti yang cukup untuk menolak pernyataan tersebut.',
      ],
    },
    {
      title: '3. Hipotesis alternatif (Alternative Hypothesis)',
      paragraphs: [
        'Hipotesis alternatif atau Ha merupakan pernyataan yang menjadi alternatif terhadap hipotesis nol.',

        'Contohnya, Ha: terdapat perbedaan rata-rata aktivitas fisik antara kelompok caregiving pendek dan panjang.',

        'Hipotesis alternatif tersebut dapat ditulis Ha: Δ ≠ 0.',

        'Hipotesis sebaiknya ditentukan sebelum peneliti melihat hasil analisis agar keputusan tidak dipengaruhi oleh hasil yang diinginkan.',
      ],
    },
    {
      title: '4. Uji satu arah dan dua arah',
      paragraphs: [
        'Uji dua arah (two-tailed test) digunakan ketika peneliti ingin mengetahui apakah terdapat perbedaan, tanpa menentukan arah perbedaannya.',

        'Contohnya, apakah aktivitas fisik kedua kelompok berbeda? Aktivitas fisik kelompok pertama mungkin lebih tinggi atau lebih rendah.',

        'Uji satu arah (one-tailed test) digunakan ketika hipotesis alternatif secara khusus menentukan arah efek.',

        'Contohnya, apakah aktivitas fisik kelompok caregiving panjang lebih rendah daripada kelompok caregiving pendek?',

        'Pemilihan uji satu atau dua arah harus didasarkan pada pertanyaan penelitian dan ditentukan sebelum melihat hasil data.',
      ],
    },
    {
      title: '5. Tingkat signifikansi (Alpha)',
      paragraphs: [
        'Alpha (α) adalah batas tingkat kesalahan tipe I yang ditetapkan sebelum melakukan pengujian.',

        'Nilai alpha yang sering digunakan adalah 0,05 atau 5%. Nilai lainnya adalah 0,01 dan 0,10, tergantung tujuan penelitian.',

        'Jika alpha adalah 0,05, prosedur pengujian dirancang agar peluang menolak H₀ yang benar tidak melebihi 5% dalam pengujian berulang sesuai asumsi.',

        'Alpha bukan berarti terdapat peluang 5% bahwa kesimpulan penelitian tertentu salah.',
      ],
    },
    {
      title: '6. Statistik uji (Test Statistic)',
      paragraphs: [
        'Statistik uji menunjukkan seberapa jauh hasil penelitian dari nilai yang dinyatakan oleh hipotesis nol, dengan mempertimbangkan ketidakpastian estimasi.',

        'Untuk beberapa jenis pengujian, statistik uji dihitung dengan membagi selisih antara estimasi dan nilai hipotesis nol dengan standard error.',

        'Misalnya, selisih rata-rata yang ditemukan adalah 10 menit dan standard error adalah 5 menit. Statistik uji yang diperoleh adalah 10 / 5 = 2.',

        'Jenis statistik uji bergantung pada metode yang digunakan, seperti z-statistic, t-statistic, chi-square, atau F-statistic.',
      ],
    },
    {
      title: '7. Memahami p-value',
      paragraphs: [
        'P-value adalah peluang memperoleh statistik uji yang sama ekstrem atau lebih ekstrem daripada hasil yang diamati, apabila hipotesis nol dan asumsi pengujian benar.',

        'P-value kecil menunjukkan bahwa hasil yang ditemukan relatif tidak biasa apabila hipotesis nol benar.',

        'Jika p-value lebih kecil dari alpha, peneliti menolak hipotesis nol.',

        'Jika p-value lebih besar atau sama dengan alpha, peneliti gagal menolak hipotesis nol.',

        'P-value bukan peluang bahwa hipotesis nol benar dan bukan ukuran besarnya efek.',
      ],
    },
    {
      title: '8. Kesalahan tipe I (Type I Error)',
      paragraphs: [
        'Kesalahan tipe I terjadi ketika peneliti menolak hipotesis nol, padahal hipotesis nol sebenarnya benar.',

        'Misalnya, peneliti menyimpulkan terdapat perbedaan aktivitas fisik, padahal sebenarnya tidak terdapat perbedaan dalam populasi.',

        'Kesalahan ini sering disebut false positive atau positif palsu.',

        'Dalam analogi alarm kebakaran, kesalahan tipe I terjadi ketika alarm berbunyi padahal tidak ada kebakaran.',

        'Peluang kesalahan tipe I dikendalikan melalui tingkat signifikansi alpha.',
      ],
    },
    {
      title: '9. Kesalahan tipe II (Type II Error)',
      paragraphs: [
        'Kesalahan tipe II terjadi ketika peneliti gagal menolak hipotesis nol, padahal suatu efek tertentu sebenarnya ada.',

        'Misalnya, aktivitas fisik kedua kelompok sebenarnya berbeda, tetapi penelitian tidak berhasil menemukan bukti yang cukup mengenai perbedaan tersebut.',

        'Kesalahan ini disebut false negative atau negatif palsu.',

        'Dalam analogi alarm kebakaran, kesalahan tipe II terjadi ketika kebakaran benar-benar ada, tetapi alarm tidak berbunyi.',

        'Peluang kesalahan tipe II dilambangkan dengan beta (β) dan bergantung pada besar efek yang sedang dipertimbangkan.',
      ],
    },
    {
      title: '10. Statistical Power (Daya Statistik)',
      paragraphs: [
        'Statistical power adalah peluang suatu penelitian berhasil menolak hipotesis nol ketika efek tertentu benar-benar ada.',

        'Power dihitung menggunakan rumus Power = 1 − β.',

        'Jika power adalah 80%, maka dalam pengulangan penelitian dengan efek dan asumsi yang sama, sekitar 80% pengujian akan berhasil mendeteksi efek tersebut.',

        'Power yang rendah meningkatkan kemungkinan penelitian gagal mendeteksi efek yang sebenarnya ada.',

        'Dalam perencanaan penelitian, power sebesar 80% atau 90% sering digunakan sebagai target, tetapi pemilihannya perlu disesuaikan dengan tujuan penelitian.',
      ],
    },
    {
      title: '11. Faktor yang memengaruhi statistical power',
      paragraphs: [
        'Ukuran sampel: semakin besar jumlah peserta, biasanya semakin tinggi power karena estimasi menjadi lebih presisi.',

        'Besar efek: efek yang lebih besar biasanya lebih mudah dideteksi daripada efek yang kecil.',

        'Variasi data: semakin besar variasi data, biasanya semakin sulit mendeteksi suatu efek.',

        'Alpha: menggunakan alpha yang lebih kecil membuat syarat penolakan hipotesis nol lebih ketat dan dapat menurunkan power jika faktor lainnya tetap.',

        'Kualitas pengukuran: pengukuran yang tidak konsisten dapat meningkatkan variasi dan mengurangi kemampuan penelitian mendeteksi efek.',
      ],
    },
    {
      title: '12. Signifikansi statistik dan makna praktis',
      paragraphs: [
        'Signifikansi statistik tidak selalu berarti bahwa suatu efek penting dalam kehidupan nyata.',

        'Misalnya, penelitian dengan 100.000 peserta menemukan perbedaan aktivitas fisik sebesar 1 menit per hari dengan p-value sangat kecil.',

        'Perbedaan tersebut mungkin signifikan secara statistik, tetapi belum tentu penting secara kesehatan.',

        'Sebaliknya, penelitian kecil dapat menemukan perbedaan 30 menit per hari yang berpotensi penting, tetapi belum signifikan karena ketidakpastian yang besar.',

        'Oleh karena itu, peneliti perlu mempertimbangkan ukuran efek, interval kepercayaan, dan makna klinis atau praktis.',
      ],
    },
    {
      title: '13. Hubungan dengan confidence interval',
      paragraphs: [
        'Confidence interval atau interval kepercayaan membantu menggambarkan ketidakpastian suatu estimasi.',

        'Misalnya, selisih rata-rata aktivitas fisik adalah 15 menit dengan interval kepercayaan 95% antara 5 dan 25 menit.',

        'Karena interval tersebut tidak mencakup nol, hasilnya signifikan pada alpha 0,05 untuk uji dua arah yang menggunakan metode dan asumsi yang sesuai.',

        'Jika intervalnya adalah −5 sampai 35 menit, nilai nol masih termasuk dalam interval sehingga hasilnya tidak signifikan pada pengujian yang sesuai.',

        'Interval kepercayaan memberikan informasi mengenai besar efek dan ketidakpastian, bukan hanya keputusan signifikan atau tidak signifikan.',
      ],
    },
    {
      title: '14. Kesalahan umum dalam uji hipotesis',
      paragraphs: [
        'Menganggap p-value sebagai peluang bahwa hipotesis nol benar.',

        'Menganggap hasil tidak signifikan sebagai bukti bahwa efek pasti tidak ada.',

        'Menganggap hasil signifikan sebagai bukti hubungan sebab-akibat.',

        'Mengubah alpha atau hipotesis setelah melihat hasil penelitian tanpa melaporkannya secara transparan.',

        'Melakukan banyak pengujian tanpa mempertimbangkan meningkatnya peluang temuan positif secara kebetulan.',

        'Mengabaikan ukuran efek, interval kepercayaan, bias, dan kualitas desain penelitian.',
      ],
    },
    {
      title: "Studi kasus tesis S2 dan pengembangan S3",
      paragraphs: [
        "Tesis Ivo Yuliana (2026, Statistical analysis) melaporkan ANCOVA dan model regresi linear untuk uji tren pada kategori caregiving, dengan uji dua sisi dan alpha 0,05. Pada Tabel 2, aktivitas fisik total caregiving memiliki p tren <0,01, sedangkan Tabel 1 asupan energi total memiliki p tren 0,43. H0 uji tren adalah koefisien tren nol pada pengodean kategori yang ditentukan, bukan H0 semua pasangan mean sama. Pengodean tren asli perlu dilihat pada program SAS.",
        "Contoh hipotesis lanjutan S3: pada orang dewasa yang awalnya tidak memiliki kebiasaan melewatkan sarapan, bandingkan risiko 12 bulan antara caregiver orang tua ≥21 jam/minggu dan non-caregiver. Jika estimand RR yang ditetapkan, H0: RR=1, Ha: RR≠1. Jika estimand risk difference, H0: RD=0. Tetapkan outcome, populasi analisis, alpha dan ukuran efek sebelum melihat hasil; pilih desain dan model sesuai pertanyaan.",
        "Uji hipotetis dengan data simulasi dua kelompok mean aktivitas 35 dan 37, SD 4 dan n=40 masing-masing menghasilkan Welch t≈2,236, df=78, p≈0,028 dan CI 95% selisih≈0,22–3,78 MET·jam/hari. Tidak menolak H0 pada hasil yang tidak signifikan bukan bukti kesamaan semua kelompok. Menolak H0 juga tidak membuktikan kausalitas. Perhatikan perancu, bias, multiple testing, serta relevansi praktis.",
        "Rujukan: WHO (2006), bab 4, hlm. 69–74 (CI, hipotesis, power dan t-test); tesis, Metode dan Tabel 1–3. Pertanyaan longitudinal dan angka uji-t adalah ilustrasi, bukan hasil S2.",
      ],
      points: [
        "Latihan: tulis H0 untuk kontras mean dua kategori, uji tren kategori, dan RR pada kohort. Apakah hipotesisnya sama?",
        "Gunakan alpha, ukuran efek dan ketidakpastian yang direncanakan; jangan mengubah hipotesis setelah melihat p-value.",
      ],
    },
  ],

  example:
    'Dalam contoh hipotetis, seorang peneliti membandingkan aktivitas fisik perempuan lanjut usia berdasarkan durasi caregiving. Kelompok caregiving pendek memiliki rata-rata aktivitas fisik 60 menit per hari, sedangkan kelompok caregiving panjang memiliki rata-rata 45 menit. Selisih yang ditemukan adalah 15 menit dengan interval kepercayaan 95% antara 5 dan 25 menit serta p-value sekitar 0,003. Pada alpha 0,05, hipotesis nol ditolak. Hasil tersebut memberikan bukti adanya perbedaan aktivitas fisik, tetapi peneliti tetap perlu mempertimbangkan faktor perancu sebelum membuat kesimpulan sebab-akibat.',

  takeaways: [
    'Uji hipotesis membantu mengambil keputusan berdasarkan bukti statistik.',
    'H₀ sering menyatakan tidak adanya efek atau perbedaan.',
    'Ha menyatakan alternatif terhadap H₀.',
    'Alpha mengendalikan tingkat kesalahan tipe I.',
    'P-value mengukur seberapa tidak biasa hasil di bawah H₀.',
    'Kesalahan tipe I adalah false positive.',
    'Kesalahan tipe II adalah false negative.',
    'Statistical power adalah 1 − β.',
    'Tidak signifikan bukan berarti tidak ada efek.',
    'Signifikansi statistik tidak sama dengan kepentingan praktis.',
    'Ukuran efek dan confidence interval perlu dilaporkan.',
    "H0 harus sesuai pertanyaan dan skala estimasi; p tren, p kontras dan p omnibus menjawab pertanyaan berbeda.",
  ],

  quiz: {
    question:
      'Sebuah penelitian gagal menemukan perbedaan yang signifikan, padahal perbedaan tersebut sebenarnya ada dalam populasi. Kesalahan apakah yang terjadi?',

    options: [
      'Kesalahan tipe I',
      'Kesalahan tipe II',
      'Kesalahan penghitungan mean',
      'Tidak mungkin terjadi kesalahan',
    ],

    answer: 'Kesalahan tipe II',

    explanation:
      'Kesalahan tipe II terjadi ketika hipotesis nol gagal ditolak, padahal efek yang diteliti sebenarnya ada. Hal ini dapat terjadi karena ukuran sampel kecil, variasi data besar, atau statistical power rendah.',
  },

  glossary: [
    {
      term: 'Hypothesis Testing',
      definition:
        'Prosedur statistik untuk menilai bukti data terhadap hipotesis nol.',
    },
    {
      term: 'Null Hypothesis (H₀)',
      definition:
        'Hipotesis acuan yang diuji menggunakan data penelitian.',
    },
    {
      term: 'Alternative Hypothesis (Ha)',
      definition:
        'Hipotesis yang menyatakan alternatif terhadap hipotesis nol.',
    },
    {
      term: 'Alpha (α)',
      definition:
        'Tingkat signifikansi yang mengendalikan kesalahan tipe I.',
    },
    {
      term: 'Beta (β)',
      definition:
        'Peluang kesalahan tipe II untuk suatu alternatif tertentu.',
    },
    {
      term: 'P-value',
      definition:
        'Peluang memperoleh statistik uji setidaknya seekstrem hasil observasi jika H₀ dan asumsi uji benar.',
    },
    {
      term: 'Type I Error',
      definition:
        'Menolak hipotesis nol ketika hipotesis nol benar.',
    },
    {
      term: 'Type II Error',
      definition:
        'Gagal menolak hipotesis nol ketika alternatif tertentu benar.',
    },
    {
      term: 'Statistical Power',
      definition:
        'Peluang menolak hipotesis nol ketika efek tertentu benar-benar ada.',
    },
    {
      term: 'Test Statistic',
      definition:
        'Nilai yang dihitung dari data untuk melakukan pengujian statistik.',
    },
    {
      term: 'Effect Size',
      definition:
        'Ukuran besarnya efek, perbedaan, atau hubungan.',
    },
    {
      term: 'Confidence Interval',
      definition:
        'Interval yang dibentuk dengan prosedur statistik untuk menggambarkan ketidakpastian estimasi.',
    },
    {
      term: 'Statistical Significance',
      definition:
        'Kondisi ketika hasil memenuhi kriteria penolakan H₀ pada tingkat signifikansi yang ditentukan.',
    },
  ],
}

export default lesson