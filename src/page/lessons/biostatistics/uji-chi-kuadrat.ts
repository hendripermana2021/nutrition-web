import type { StudyLesson } from '../lessonTypes'

// Pengayaan: Ivo Yuliana (2026), Associations of Caregiving Time with Dietary Habits and Lifestyles Among Japanese Adults, tesis S2 Ehime University.
// Angka yang eksplisit dirujuk ke tabel tesis berasal dari dokumen; seluruh data latihan dan usulan S3 bukan hasil penelitian asli.

const lesson: StudyLesson = {
  topic: 'Uji Chi-kuadrat',
  englishTitle: 'Chi-square',

  introduction:
    'Uji chi-kuadrat (χ²) adalah metode statistik yang digunakan untuk membandingkan jumlah data yang benar-benar ditemukan dengan jumlah yang seharusnya diharapkan berdasarkan suatu hipotesis. Uji ini sering digunakan untuk mengetahui apakah dua variabel kategorik memiliki hubungan secara statistik.',

  objectives: [
    'Memahami tujuan penggunaan uji chi-kuadrat.',
    'Membedakan uji independensi dan uji kesesuaian.',
    'Memahami frekuensi teramati dan frekuensi harapan.',
    'Menghitung nilai chi-kuadrat secara sederhana.',
    'Memahami derajat kebebasan dan p-value.',
    'Mengenali asumsi dan keterbatasan uji chi-kuadrat.',
    'Menafsirkan hasil dalam penelitian kesehatan dan gizi.',
    "Menghitung Pearson chi-square dari hitungan mentah simulasi dan membedakannya dari proporsi adjusted tesis.",
  ],

  analogy:
    "Bayangkan dua kelas memilih buah favorit. Jika pilihan tidak terkait dengan kelas, jumlah per kategori seharusnya mendekati jumlah yang diharapkan dari total baris dan kolom. Chi-square menilai seberapa jauh jumlah teramati dari harapan itu.",

  map: [
    'Tentukan hipotesis',
    'Susun tabel kontingensi',
    'Hitung frekuensi harapan',
    'Hitung nilai chi-kuadrat',
    'Tentukan derajat kebebasan',
    'Hitung p-value',
    'Tafsirkan hasil dan ukuran efek',
  ],

  formula:
    'χ² = Σ [(O − E)² / E]',

  sections: [
    {
      title: '1. Apa itu uji chi-kuadrat?',
      paragraphs: [
        'Uji chi-kuadrat digunakan untuk menganalisis data kategorik, yaitu data yang berbentuk kelompok, bukan ukuran numerik seperti berat badan atau tinggi badan.',

        'Contoh data kategorik adalah status merokok (ya atau tidak), aktivitas fisik (rendah atau tinggi), serta status gizi (kurang, normal, atau berlebih).',

        'Prinsip dasarnya adalah membandingkan jumlah yang ditemukan dalam penelitian dengan jumlah yang diharapkan apabila hipotesis nol benar.',

        'Semakin besar perbedaan antara frekuensi teramati dan frekuensi harapan, semakin besar nilai chi-kuadrat.',
      ],
    },
    {
      title: '2. Jenis uji chi-kuadrat',
      paragraphs: [
        'Chi-square Test of Independence atau uji independensi digunakan untuk mengetahui apakah dua variabel kategorik memiliki hubungan.',

        'Contohnya, apakah kategori durasi caregiving berhubungan dengan kategori aktivitas fisik perempuan lanjut usia?',

        'Chi-square Goodness of Fit atau uji kesesuaian digunakan untuk mengetahui apakah distribusi satu variabel kategorik sesuai dengan proporsi yang telah ditentukan.',

        'Contohnya, apakah pilihan tiga jenis makanan mengikuti proporsi yang diharapkan, yaitu 40%, 30%, dan 30%?',
      ],
    },
    {
      title: '3. Hipotesis nol dan hipotesis alternatif',
      paragraphs: [
        'Hipotesis nol (H₀) pada uji independensi menyatakan bahwa tidak terdapat hubungan antara kedua variabel kategorik dalam populasi.',

        'Hipotesis alternatif (H₁) menyatakan bahwa terdapat hubungan antara kedua variabel tersebut.',

        'Misalnya, H₀ menyatakan bahwa durasi caregiving dan tingkat aktivitas fisik saling independen. H₁ menyatakan bahwa keduanya berhubungan.',

        'Uji chi-kuadrat membantu menilai seberapa kuat bukti data terhadap hipotesis nol.',
      ],
    },
    {
      title: '4. Tabel kontingensi',
      paragraphs: [
        'Tabel kontingensi adalah tabel yang menunjukkan jumlah peserta berdasarkan kombinasi dua variabel kategorik.',

        'Misalnya, dari 50 peserta dengan durasi caregiving pendek, 15 memiliki aktivitas fisik rendah dan 35 memiliki aktivitas fisik tinggi.',

        'Sementara itu, dari 50 peserta dengan durasi caregiving panjang, 35 memiliki aktivitas fisik rendah dan 15 memiliki aktivitas fisik tinggi.',

        'Karena terdapat dua kategori caregiving dan dua kategori aktivitas fisik, tabel tersebut disebut tabel 2 × 2.',
      ],
    },
    {
      title: '5. Frekuensi teramati dan frekuensi harapan',
      paragraphs: [
        'Observed frequency (O) adalah jumlah peserta yang benar-benar ditemukan dalam setiap sel tabel penelitian.',

        'Expected frequency (E) adalah jumlah peserta yang diperkirakan apabila hipotesis nol benar.',

        'Pada uji independensi, frekuensi harapan dihitung menggunakan rumus E = (total baris × total kolom) / total seluruh peserta.',

        'Misalnya, total baris adalah 50, total kolom adalah 50, dan jumlah seluruh peserta adalah 100. Frekuensi harapannya adalah (50 × 50) / 100 = 25.',

        'Frekuensi harapan boleh berupa angka desimal karena merupakan nilai teoritis, bukan jumlah peserta yang benar-benar diamati.',
      ],
    },
    {
      title: '6. Menghitung nilai chi-kuadrat',
      paragraphs: [
        'Nilai chi-kuadrat dihitung menggunakan rumus χ² = Σ [(O − E)² / E].',

        'Pertama, kurangi frekuensi teramati dengan frekuensi harapan. Kedua, kuadratkan selisih tersebut. Ketiga, bagi hasilnya dengan frekuensi harapan.',

        'Misalnya, O = 15 dan E = 25. Kontribusi sel tersebut adalah (15 − 25)² / 25 = 4.',

        'Lakukan perhitungan yang sama untuk seluruh sel, kemudian jumlahkan hasilnya.',

        'Jika seluruh frekuensi teramati sama dengan frekuensi harapan, nilai chi-kuadrat adalah nol.',
      ],
    },
    {
      title: '7. Derajat kebebasan (Degrees of Freedom)',
      paragraphs: [
        'Derajat kebebasan atau degrees of freedom (df) membantu menentukan distribusi chi-kuadrat yang digunakan untuk menghitung p-value.',

        'Pada uji independensi, rumusnya adalah df = (jumlah baris − 1) × (jumlah kolom − 1).',

        'Untuk tabel 2 × 2, df = (2 − 1) × (2 − 1) = 1.',

        'Untuk tabel 3 × 3, df = (3 − 1) × (3 − 1) = 4.',

        'Pada uji kesesuaian dengan proporsi acuan yang telah ditentukan, df biasanya adalah jumlah kategori dikurangi satu.',
      ],
    },
    {
      title: '8. Memahami p-value',
      paragraphs: [
        'P-value menunjukkan peluang memperoleh nilai chi-kuadrat sebesar atau lebih besar daripada hasil penelitian apabila hipotesis nol dan asumsi uji benar.',

        'Jika p-value lebih kecil dari tingkat signifikansi yang telah ditentukan, misalnya 0,05, peneliti dapat menolak hipotesis nol.',

        'Jika p-value lebih besar atau sama dengan 0,05, bukti yang tersedia belum cukup untuk menolak hipotesis nol.',

        'Hasil yang tidak signifikan bukan berarti hubungan pasti tidak ada. Sebaliknya, hasil signifikan tidak otomatis berarti hubungan tersebut besar atau penting secara klinis.',
      ],
    },
    {
      title: '9. Asumsi uji chi-kuadrat',
      paragraphs: [
        'Data harus berupa frekuensi atau jumlah pengamatan, bukan langsung berupa persentase, mean, atau simpangan baku.',

        'Setiap peserta harus masuk ke satu kombinasi kategori yang sesuai dan pengamatan harus independen dalam desain penelitian sederhana.',

        'Frekuensi harapan tidak boleh terlalu kecil. Pedoman umum adalah tidak ada frekuensi harapan di bawah 1 dan maksimal 20% sel memiliki frekuensi harapan di bawah 5.',

        'Untuk tabel 2 × 2 dengan frekuensi harapan kecil, Fisher’s Exact Test sering menjadi alternatif yang lebih sesuai.',

        'Kategori tidak boleh digabungkan atau dihapus hanya untuk memperoleh p-value yang signifikan.',
      ],
    },
    {
      title: '10. Mengukur kekuatan hubungan',
      paragraphs: [
        'Uji chi-kuadrat membantu mengetahui apakah terdapat bukti statistik mengenai hubungan, tetapi tidak secara langsung menjelaskan seberapa kuat hubungan tersebut.',

        'Cramér’s V merupakan salah satu ukuran kekuatan asosiasi antarvariabel kategorik.',

        'Nilainya berada antara 0 dan 1. Nilai mendekati 0 menunjukkan asosiasi yang lebih lemah, sedangkan nilai mendekati 1 menunjukkan asosiasi yang lebih kuat.',

        'Untuk tabel 2 × 2, koefisien phi juga dapat digunakan sebagai ukuran asosiasi.',

        'Persentase per kelompok tetap perlu dilaporkan agar pembaca dapat memahami arah dan pola hubungan.',
      ],
    },
    {
      title: '11. Keterbatasan uji chi-kuadrat',
      paragraphs: [
        'Uji chi-kuadrat tidak membuktikan hubungan sebab-akibat.',

        'Misalnya, hubungan antara caregiving dan aktivitas fisik dapat dipengaruhi oleh usia, kondisi kesehatan, pekerjaan, atau faktor lainnya.',

        'Uji chi-kuadrat sederhana tidak secara langsung mengendalikan faktor perancu tersebut.',

        'Pada penelitian yang membutuhkan pengendalian kovariat, metode seperti regresi logistik dapat dipertimbangkan sesuai jenis hasil dan desain penelitian.',
      ],
    },
    {
      title: "Studi kasus tesis S2 dan pengembangan S3",
      paragraphs: [
        "Tesis Ivo Yuliana (2026, Tabel 3) menyajikan proporsi tersesuaikan melewatkan sarapan pada laki-laki non-caregiver 23,3% dan caregiver orang tua ≥21 jam/minggu 39,9% (p tren 0,02). Persentase itu bukan tabel hitungan mentah. Mengalikan persentase adjusted dengan n tidak menghasilkan jumlah kasus sesungguhnya. Tesis melaporkan ANCOVA dan regresi tren, bukan Pearson chi-square untuk p tersebut.",
        "Contoh tabel 2×2 simulasi: caregiver tinggi 35 melewatkan sarapan dan 65 tidak; non-caregiver 25 melewatkan dan 75 tidak. Tiap baris n=100, total kejadian 60 dan non-kejadian 140. Expected count setiap baris adalah 30 dan 70. Χ²=(35−30)²/30+(65−70)²/70+(25−30)²/30+(75−70)²/70≈2,381; df=1; p≈0,123 tanpa koreksi kontinuitas. Nilai tersebut berbeda dari p tren tesis karena data dan hipotesis berbeda.",
        "PR simulasi=35%/25%=1,40; POR≈1,62; selisih prevalensi 10 poin persentase. Chi-square menguji independensi kategori, tidak mengukur besar efek dengan sendirinya. Jika expected count kecil pertimbangkan Fisher exact test pada tabel yang sesuai. Pada S3, jika ingin mengendalikan perancu atau menangani follow-up, pilih model yang sesuai outcome, estimand dan struktur data.",
        "Rujukan: WHO (2006), bab 4, hlm. 74 (chi-square); bab 2 (perbandingan); tesis, Statistical analysis dan Tabel 3. PR/POR adalah pengayaan.",
      ],
      points: [
        "Latihan SAS: buat empat baris kombinasi kategori dengan count 35,65,25,75; PROC FREQ; TABLES care_group*skip_breakfast / CHISQ; WEIGHT count; RUN; periksa expected counts dan uji Pearson.",
        "Latihan kritis: jelaskan mengapa p≈0,123 dalam simulasi tidak membantah p tren 0,02 yang berasal dari tesis.",
      ],
    },
  ],

  example:
    'Dalam contoh hipotetis, seorang peneliti mengamati 100 perempuan lanjut usia. Pada kelompok caregiving pendek, 15 dari 50 peserta memiliki aktivitas fisik rendah. Pada kelompok caregiving panjang, 35 dari 50 peserta memiliki aktivitas fisik rendah. Frekuensi harapan setiap sel adalah 25. Setelah dihitung, diperoleh χ² = 16, df = 1, p-value sekitar 0,000063, dan Cramér’s V = 0,40. Hasil ini memberikan bukti adanya asosiasi antara kategori durasi caregiving dan aktivitas fisik, tetapi tidak membuktikan hubungan sebab-akibat.',

  takeaways: [
    'Uji chi-kuadrat digunakan untuk data kategorik.',
    'Frekuensi teramati adalah jumlah yang benar-benar ditemukan.',
    'Frekuensi harapan dihitung berdasarkan hipotesis nol.',
    'Nilai chi-kuadrat meningkat ketika perbedaan observasi dan harapan semakin besar.',
    'Derajat kebebasan digunakan dalam penentuan p-value.',
    'P-value tidak menunjukkan kekuatan hubungan.',
    'Cramér’s V membantu mengukur kekuatan asosiasi.',
    'Fisher’s Exact Test dapat digunakan untuk tabel 2 × 2 dengan data jarang.',
    'Asosiasi tidak sama dengan hubungan sebab-akibat.',
    "Chi-square memerlukan frekuensi teramati, bukan persentase tersesuaikan dari model.",
  ],

  quiz: {
    question:
      'Jika hasil uji chi-kuadrat menunjukkan p-value = 0,02 dengan tingkat signifikansi 0,05, kesimpulan mana yang paling tepat?',

    options: [
      'Terdapat bukti statistik untuk menolak hipotesis independensi',
      'Kedua variabel pasti memiliki hubungan sebab-akibat',
      'Hubungan kedua variabel pasti sangat kuat',
      'Hipotesis nol terbukti benar',
    ],

    answer:
      'Terdapat bukti statistik untuk menolak hipotesis independensi',

    explanation:
      'P-value 0,02 lebih kecil dari 0,05 sehingga terdapat bukti untuk menolak hipotesis nol. Namun, hasil tersebut tidak secara langsung menunjukkan kekuatan hubungan atau membuktikan sebab-akibat.',
  },

  glossary: [
    {
      term: 'Chi-square',
      definition:
        'Uji statistik yang membandingkan frekuensi teramati dengan frekuensi harapan.',
    },
    {
      term: 'Contingency Table',
      definition:
        'Tabel frekuensi berdasarkan kombinasi kategori beberapa variabel.',
    },
    {
      term: 'Observed Frequency',
      definition:
        'Jumlah pengamatan yang benar-benar ditemukan.',
    },
    {
      term: 'Expected Frequency',
      definition:
        'Jumlah pengamatan yang diperkirakan apabila hipotesis nol benar.',
    },
    {
      term: 'Null Hypothesis',
      definition:
        'Hipotesis awal yang diuji menggunakan data penelitian.',
    },
    {
      term: 'Independence',
      definition:
        'Kondisi ketika distribusi satu variabel tidak bergantung pada variabel lainnya.',
    },
    {
      term: 'Goodness of Fit',
      definition:
        'Uji kesesuaian distribusi teramati dengan distribusi acuan.',
    },
    {
      term: 'Degrees of Freedom',
      definition:
        'Derajat kebebasan yang menentukan distribusi acuan suatu statistik uji.',
    },
    {
      term: 'P-value',
      definition:
        'Peluang memperoleh statistik uji setidaknya seekstrem hasil observasi jika hipotesis nol dan asumsi uji benar.',
    },
    {
      term: 'Cramér’s V',
      definition:
        'Ukuran kekuatan asosiasi antara dua variabel kategorik.',
    },
    {
      term: 'Fisher’s Exact Test',
      definition:
        'Uji eksak yang sering digunakan untuk tabel kontingensi 2 × 2 dengan data jarang.',
    },
  ],
}

export default lesson