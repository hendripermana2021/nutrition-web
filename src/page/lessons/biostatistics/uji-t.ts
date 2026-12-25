import type { StudyLesson } from '../lessonTypes'

// Pengayaan: Ivo Yuliana (2026), Associations of Caregiving Time with Dietary Habits and Lifestyles Among Japanese Adults, tesis S2 Ehime University.
// Angka yang eksplisit dirujuk ke tabel tesis berasal dari dokumen; seluruh data latihan dan usulan S3 bukan hasil penelitian asli.

const lesson: StudyLesson = {
  topic: 'Uji-t',
  englishTitle: 't-test',

  introduction:
    'Uji-t adalah metode statistik untuk menilai perbedaan rata-rata (mean). Uji ini membantu peneliti mengetahui apakah perbedaan yang ditemukan cukup besar dibandingkan dengan ketidakpastian data. Dalam penelitian kesehatan dan gizi, uji-t sering digunakan untuk membandingkan berat badan, tekanan darah, konsumsi makanan, dan durasi aktivitas fisik.',

  objectives: [
    'Memahami tujuan penggunaan uji-t.',
    'Membedakan One-Sample, Independent, dan Paired t-test.',
    'Memahami hubungan mean, SD, SE, dan statistik t.',
    'Memahami perbedaan Student dan Welch t-test.',
    'Mengenali asumsi penggunaan uji-t.',
    'Menafsirkan p-value dan confidence interval.',
    'Memilih jenis uji-t yang sesuai dengan penelitian.',
    "Menerapkan Welch t-test pada data simulasi dan membedakannya dari ANCOVA/tren yang dilaporkan tesis.",
  ],

  analogy:
    "Dua kelas memiliki rata-rata 80 dan 75. Selisih lima poin bisa berarti banyak atau sedikit tergantung variasi nilai dan jumlah siswa. Uji-t membandingkan selisih dengan ketidakpastian selisih tersebut.",

  map: [
    'Tentukan pertanyaan penelitian',
    'Kenali struktur data',
    'Pilih jenis uji-t',
    'Periksa asumsi',
    'Hitung standard error',
    'Hitung statistik t',
    'Tentukan p-value',
    'Tafsirkan hasil',
  ],

  formula:
    't = (Estimasi − Nilai hipotesis nol) / Standard Error',

  sections: [
    {
      title: '1. Apa itu uji-t?',
      paragraphs: [
        'Uji-t digunakan untuk menguji hipotesis mengenai rata-rata suatu variabel numerik.',

        'Contoh variabel numerik adalah usia, berat badan, tekanan darah, konsumsi protein, dan durasi aktivitas fisik.',

        'Perbedaan rata-rata dalam sampel dapat terjadi karena perbedaan dalam populasi atau karena variasi pengambilan sampel.',

        'Uji-t membantu menilai apakah perbedaan tersebut cukup besar dibandingkan dengan ketidakpastian estimasinya.',
      ],
    },
    {
      title: '2. Tiga jenis utama uji-t',
      paragraphs: [
        'One-Sample t-test digunakan untuk membandingkan rata-rata satu kelompok dengan nilai acuan tertentu.',

        'Independent t-test digunakan untuk membandingkan rata-rata dua kelompok yang terdiri dari individu berbeda.',

        'Paired t-test digunakan untuk membandingkan dua pengukuran yang saling berhubungan, misalnya sebelum dan sesudah intervensi pada orang yang sama.',

        'Pemilihan jenis uji-t bergantung pada struktur data dan pertanyaan penelitian, bukan hanya jumlah kelompok.',
      ],
    },
    {
      title: '3. One-Sample t-test',
      paragraphs: [
        'One-Sample t-test membandingkan rata-rata sampel dengan suatu nilai acuan yang telah ditentukan.',

        'Misalnya, seorang peneliti ingin mengetahui apakah rata-rata konsumsi protein perempuan lanjut usia berbeda dari nilai acuan penelitian sebesar 60 gram per hari.',

        'Dari 25 peserta, ditemukan mean konsumsi protein sebesar 55 gram dengan SD sebesar 10 gram.',

        'Hipotesis nol menyatakan bahwa rata-rata populasi sama dengan 60 gram. Hipotesis alternatif menyatakan bahwa rata-rata populasi berbeda dari 60 gram.',

        'Rumusnya adalah t = (mean sampel − nilai acuan) / (SD / √n).',

        'Dalam contoh tersebut, standard error adalah 10 / √25 = 2. Nilai t adalah (55 − 60) / 2 = −2,5.',
      ],
    },
    {
      title: '4. Independent t-test',
      paragraphs: [
        'Independent t-test membandingkan rata-rata dua kelompok yang anggotanya berbeda dan tidak berpasangan.',

        'Misalnya, kelompok perempuan dengan durasi caregiving pendek dibandingkan dengan kelompok perempuan yang memiliki durasi caregiving panjang.',

        'Kelompok pertama memiliki rata-rata aktivitas fisik 60 menit per hari, sedangkan kelompok kedua memiliki rata-rata 45 menit per hari.',

        'Selisih rata-ratanya adalah 15 menit. Namun, untuk menilai signifikansi statistik, peneliti juga membutuhkan jumlah peserta dan simpangan baku masing-masing kelompok.',

        'Dua metode yang umum digunakan adalah Student’s t-test dan Welch’s t-test.',
      ],
    },
    {
      title: '5. Student’s t-test dan Welch’s t-test',
      paragraphs: [
        'Student’s independent t-test menggunakan asumsi bahwa varians populasi kedua kelompok sama. Metode ini menggabungkan informasi varians kedua kelompok.',

        'Welch’s t-test tidak mensyaratkan varians populasi kedua kelompok sama.',

        'Welch juga dapat digunakan ketika jumlah peserta kedua kelompok berbeda.',

        'Dalam banyak penelitian dengan dua kelompok independen, Welch merupakan pilihan awal yang wajar karena lebih fleksibel terhadap perbedaan varians.',

        'Welch tetap membutuhkan asumsi lain, seperti independensi pengamatan dan kondisi distribusi yang memadai.',
      ],
    },
    {
      title: '6. Paired t-test',
      paragraphs: [
        'Paired t-test digunakan ketika dua pengukuran berasal dari individu yang sama atau pasangan yang telah ditentukan.',

        'Misalnya, berat badan peserta diukur sebelum dan sesudah mengikuti program edukasi gizi.',

        'Peneliti tidak memperlakukan pengukuran sebelum dan sesudah sebagai dua kelompok yang terpisah. Sebaliknya, peneliti menghitung selisih setiap peserta.',

        'Jika berat badan seorang peserta sebelum program adalah 65 kg dan sesudah program adalah 63 kg, selisih sesudah dikurangi sebelum adalah −2 kg.',

        'Paired t-test kemudian menguji apakah rata-rata seluruh selisih tersebut berbeda dari nol.',

        'Secara matematis, paired t-test merupakan One-Sample t-test yang diterapkan pada data selisih pasangan.',
      ],
    },
    {
      title: '7. Standard Error dalam uji-t',
      paragraphs: [
        'Standard Error (SE) menggambarkan ketidakpastian estimasi rata-rata atau selisih rata-rata.',

        'Semakin besar jumlah sampel, biasanya semakin kecil standard error jika variasi data tetap.',

        'Semakin besar simpangan baku, biasanya semakin besar standard error jika jumlah sampel tetap.',

        'Untuk satu sampel, rumusnya adalah SE = SD / √n.',

        'Untuk Welch’s t-test, rumusnya adalah SE = √[(SD₁² / n₁) + (SD₂² / n₂)].',

        'Selisih mean yang sama dapat menghasilkan nilai t berbeda karena standard error yang berbeda.',
      ],
    },
    {
      title: '8. Memahami statistik t',
      paragraphs: [
        'Statistik t menunjukkan seberapa jauh estimasi dari nilai hipotesis nol dalam satuan standard error.',

        'Misalnya, selisih rata-rata adalah 15 menit dan standard error adalah 5 menit. Nilai t adalah 15 / 5 = 3.',

        'Artinya, estimasi selisih berada sejauh tiga standard error dari nilai nol.',

        'Nilai t positif atau negatif menunjukkan arah perbedaan sesuai urutan pengurangan.',

        'Semakin besar nilai absolut t, biasanya semakin kecil p-value untuk derajat kebebasan yang sama.',
      ],
    },
    {
      title: '9. Derajat kebebasan dan distribusi t',
      paragraphs: [
        'Degrees of freedom (df) atau derajat kebebasan berkaitan dengan jumlah informasi yang tersedia untuk memperkirakan variasi.',

        'Pada One-Sample dan Paired t-test, df = n − 1.',

        'Pada Student’s independent t-test, df = n₁ + n₂ − 2.',

        'Welch’s t-test menggunakan rumus Welch–Satterthwaite sehingga derajat kebebasannya dapat berupa angka desimal.',

        'Distribusi t memiliki ekor yang lebih tebal daripada distribusi normal, terutama ketika derajat kebebasan kecil.',

        'Ketika derajat kebebasan meningkat, distribusi t semakin mendekati distribusi normal.',
      ],
    },
    {
      title: '10. P-value dan keputusan pengujian',
      paragraphs: [
        'P-value menunjukkan peluang memperoleh statistik t yang setidaknya sama ekstrem dengan hasil observasi apabila hipotesis nol dan asumsi pengujian benar.',

        'Jika p-value lebih kecil dari alpha, misalnya 0,05, hipotesis nol ditolak.',

        'Jika p-value lebih besar atau sama dengan alpha, bukti yang tersedia belum cukup untuk menolak hipotesis nol.',

        'Hasil tidak signifikan tidak membuktikan bahwa kedua rata-rata pasti sama.',

        'P-value juga tidak menunjukkan seberapa besar atau penting perbedaan tersebut.',
      ],
    },
    {
      title: '11. Confidence Interval',
      paragraphs: [
        'Confidence interval atau interval kepercayaan membantu menggambarkan ketidakpastian estimasi perbedaan rata-rata.',

        'Rumus umum interval kepercayaan adalah estimasi ± nilai kritis t × standard error.',

        'Misalnya, selisih aktivitas fisik adalah 15 menit dengan interval kepercayaan 95% antara 5 dan 25 menit.',

        'Karena interval tidak mencakup nol, hasilnya signifikan pada alpha 0,05 untuk uji dua arah yang sesuai.',

        'Interval yang lebar menunjukkan bahwa estimasi masih memiliki ketidakpastian yang relatif besar.',
      ],
    },
    {
      title: '12. Asumsi penggunaan uji-t',
      paragraphs: [
        'Variabel hasil harus berupa data numerik yang rata-ratanya memiliki makna.',

        'Pengamatan antarindividu atau antarpasangan harus independen dalam rancangan sederhana.',

        'Distribusi data atau selisih pasangan sebaiknya mendekati normal, terutama ketika jumlah sampel kecil.',

        'Nilai ekstrem perlu diperiksa karena dapat sangat memengaruhi mean dan simpangan baku.',

        'Student’s independent t-test membutuhkan asumsi tambahan berupa kesamaan varians populasi.',

        'Jika asumsi tidak memadai, pertimbangkan metode alternatif yang sesuai dengan pertanyaan penelitian.',
      ],
    },
    {
      title: '13. Alternatif uji-t',
      paragraphs: [
        'Mann–Whitney U Test dapat dipertimbangkan untuk dua kelompok independen ketika pendekatan berbasis peringkat lebih sesuai.',

        'Wilcoxon Signed-Rank Test dapat dipertimbangkan untuk data berpasangan dengan kondisi yang sesuai.',

        'Kedua metode tersebut tidak selalu menguji perbedaan mean yang sama seperti uji-t.',

        'Jika terdapat lebih dari dua kelompok, pengukuran berulang yang kompleks, atau kebutuhan mengendalikan perancu, metode seperti ANOVA atau regresi mungkin lebih sesuai.',
      ],
    },
    {
      title: '14. Menafsirkan hasil dalam penelitian',
      paragraphs: [
        'Hasil uji-t sebaiknya dilaporkan bersama mean, simpangan baku, jumlah peserta, selisih mean, confidence interval, dan p-value.',

        'Perhatikan arah pengurangan. Kelompok A dikurangi kelompok B menghasilkan tanda yang berlawanan dengan kelompok B dikurangi kelompok A.',

        'Perbedaan yang signifikan secara statistik belum tentu penting secara klinis atau praktis.',

        'Dalam penelitian observasional, perbedaan rata-rata juga tidak otomatis membuktikan hubungan sebab-akibat karena mungkin terdapat faktor perancu.',
      ],
    },
    {
      title: "Studi kasus tesis S2 dan pengembangan S3",
      paragraphs: [
        "Studi 1 tesis Ivo Yuliana (2026) menilai aktivitas fisik kontinu (MET·jam/hari) dan asupan dengan ANCOVA untuk mean tersesuaikan serta regresi linear untuk tren kategori. Tabel 2 melaporkan 35,4 untuk non-caregiver dan 37,1 untuk total caregiving ≥7 jam/minggu; selisih estimasi 1,7. Tidak tersedia SD/SE pasangan sehingga uji-t mentah tidak dapat direkonstruksi dan p tren <0,01 bukan p-value uji-t pasangan kategori tersebut.",
        "Latihan hipotetis dua kelompok independen, masing-masing n=40, mean 35 versus 37 MET·jam/hari dan SD 4. Definisikan selisih kelompok kedua dikurangi pertama: Δ=2. Welch SE=√(4²/40+4²/40)≈0,894; t≈2,236; df=78; p dua sisi≈0,028; CI 95%≈[0,22;3,78]. Uji-t menguji perbedaan mean kasar di bawah asumsi yang sesuai. Angka ini data simulasi yang konsisten dengan materi interval kepercayaan dan membandingkan dua kelompok.",
        "Pengembangan S3: jika peserta yang sama dinilai sebelum dan sesudah, paired t-test menguji mean perbedaan dalam individu jika sesuai. Jika ingin membandingkan perubahan dua kelompok atau menyesuaikan kovariat baseline, gunakan model yang sesuai dengan estimand dan struktur data, bukan sekadar paired t-test. Outcome biner seperti melewatkan sarapan memerlukan pendekatan sesuai skala biner.",
        "Rujukan: WHO (2006), bab 4, hlm. 73–74 dan 69–71; tesis, Statistical analysis dan Tabel 2. Perhitungan Welch merupakan pengayaan.",
      ],
      points: [
        "Latihan SAS: PROC TTEST DATA=simulated; CLASS care_group; VAR activity; RUN; gunakan dua kelompok simulasi yang dimasukkan pada dataset, lalu periksa orientasi selisih pada hasil Satterthwaite/Welch.",
        "Bandingkan hasil dengan kontras model ANCOVA jika menggunakan kovariat. Jangan menyebut hasil simulasi sebagai uji-t tesis.",
      ],
    },
  ],

  example:
    'Dalam contoh hipotetis, seorang peneliti membandingkan aktivitas fisik 50 perempuan lanjut usia dengan durasi caregiving pendek dan 50 perempuan dengan durasi caregiving panjang. Kelompok pertama memiliki mean 60 menit dan SD 20 menit. Kelompok kedua memiliki mean 45 menit dan SD 25 menit. Menggunakan Welch’s t-test, diperoleh selisih mean 15 menit, SE sekitar 4,53 menit, t sekitar 3,31, df sekitar 93,49, p-value sekitar 0,0013, dan interval kepercayaan 95% sekitar 6,01 hingga 23,99 menit. Hasil memberikan bukti adanya perbedaan rata-rata aktivitas fisik, tetapi tidak membuktikan hubungan sebab-akibat.',

  takeaways: [
    'Uji-t digunakan untuk menguji hipotesis mengenai mean.',
    'One-Sample t-test membandingkan mean dengan nilai acuan.',
    'Independent t-test membandingkan dua kelompok berbeda.',
    'Paired t-test menganalisis selisih dalam pasangan.',
    'Welch tidak mensyaratkan varians populasi yang sama.',
    'Standard error dipengaruhi ukuran sampel dan variasi.',
    'Statistik t mempertimbangkan perbedaan dan ketidakpastian.',
    'P-value tidak menunjukkan besarnya efek.',
    'Confidence interval membantu memahami presisi estimasi.',
    'Signifikansi statistik tidak membuktikan sebab-akibat.',
    "Uji-t kasar dan ANCOVA tersesuaikan adalah analisis berbeda; jangan memindahkan p-value tren menjadi p-value uji-t.",
  ],

  quiz: {
    question:
      'Seorang peneliti mengukur berat badan 30 peserta sebelum dan sesudah mengikuti program edukasi gizi. Jenis uji-t apa yang paling sesuai?',

    options: [
      'One-Sample t-test terhadap berat badan awal',
      'Independent Student’s t-test',
      'Paired t-test',
      'Chi-square Test',
    ],

    answer: 'Paired t-test',

    explanation:
      'Pengukuran sebelum dan sesudah berasal dari peserta yang sama. Paired t-test mempertimbangkan hubungan tersebut dengan menganalisis selisih berat badan setiap peserta.',
  },

  glossary: [
    {
      term: 't-test',
      definition:
        'Metode statistik untuk menguji hipotesis mengenai rata-rata.',
    },
    {
      term: 'One-Sample t-test',
      definition:
        'Uji yang membandingkan rata-rata sampel dengan nilai acuan.',
    },
    {
      term: 'Independent t-test',
      definition:
        'Uji yang membandingkan rata-rata dua kelompok independen.',
    },
    {
      term: 'Paired t-test',
      definition:
        'Uji yang menganalisis rata-rata selisih pengukuran berpasangan.',
    },
    {
      term: 'Student’s t-test',
      definition:
        'Dalam konteks dua kelompok independen, uji-t yang menggunakan asumsi varians populasi sama.',
    },
    {
      term: 'Welch’s t-test',
      definition:
        'Uji-t independen yang tidak mensyaratkan kesamaan varians populasi.',
    },
    {
      term: 'Mean Difference',
      definition:
        'Selisih antara dua rata-rata atau rata-rata selisih pasangan.',
    },
    {
      term: 'Standard Error',
      definition:
        'Ukuran ketidakpastian suatu estimasi.',
    },
    {
      term: 't-statistic',
      definition:
        'Jarak estimasi dari nilai hipotesis nol dalam satuan standard error.',
    },
    {
      term: 'Degrees of Freedom',
      definition:
        'Derajat kebebasan yang digunakan dalam menentukan distribusi acuan.',
    },
    {
      term: 't-distribution',
      definition:
        'Distribusi probabilitas yang digunakan dalam berbagai uji-t.',
    },
    {
      term: 'Pooled Variance',
      definition:
        'Estimasi varians gabungan dari dua kelompok.',
    },
    {
      term: 'Confidence Interval',
      definition:
        'Interval yang menggambarkan ketidakpastian estimasi berdasarkan prosedur statistik.',
    },
  ],
}

export default lesson