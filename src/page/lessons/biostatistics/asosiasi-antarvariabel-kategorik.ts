import type { StudyLesson } from '../lessonTypes'

// Pengayaan: Ivo Yuliana (2026), Associations of Caregiving Time with Dietary Habits and Lifestyles Among Japanese Adults, tesis S2 Ehime University.
// Angka yang eksplisit dirujuk ke tabel tesis adalah hasil terpublikasi dalam dokumen tersebut; data latihan adalah simulasi, bukan data individual tesis.

const lesson: StudyLesson = {
  topic: 'Asosiasi Antarvariabel Kategorik',
  englishTitle: 'Association Between Categorical Variables',

  introduction:
    'Asosiasi antarvariabel kategorik adalah hubungan antara dua variabel yang berbentuk kelompok atau kategori. Misalnya, apakah kebiasaan sarapan berkaitan dengan konsentrasi belajar? Dengan membandingkan jumlah dan persentase pada setiap kelompok, peneliti dapat melihat apakah terdapat pola hubungan antara kedua variabel.',

  objectives: [
    'Memahami asosiasi antarvariabel kategorik.',
    'Membedakan variabel nominal dan ordinal.',
    'Membaca tabel kontingensi.',
    'Menghitung persentase baris dan kolom.',
    'Memahami Chi-square dan Fisher’s Exact Test.',
    'Memahami RR, RD, OR, dan Cramér’s V.',
    'Menafsirkan asosiasi sesuai desain penelitian.',
    "Memisahkan tabel frekuensi kasar dari proporsi hasil model dan memilih PR, OR, atau selisih sesuai desain.",
  ],

  analogy:
    "Bayangkan tabel siswa: baris menunjukkan rutin sarapan atau tidak, kolom menunjukkan hadir tepat waktu atau tidak. Membandingkan persentase dalam setiap baris membantu melihat apakah ada pola hubungan.",

  map: [
    'Tentukan dua variabel kategorik',
    'Susun tabel kontingensi',
    'Hitung frekuensi dan persentase',
    'Hitung frekuensi harapan',
    'Pilih uji statistik',
    'Hitung ukuran asosiasi',
    'Tafsirkan hasil',
  ],

  formula:
    'χ² = Σ((O − E)² / E)',

  sections: [
    {
      title: '1. Apa itu asosiasi antarvariabel kategorik?',

      paragraphs: [
        'Asosiasi berarti adanya pola hubungan antara dua variabel. Jika distribusi suatu variabel berbeda menurut kategori variabel lainnya, kedua variabel tersebut mungkin berasosiasi.',

        'Variabel kategorik adalah variabel yang membagi data menjadi beberapa kelompok berdasarkan karakteristik tertentu.',

        'Variabel nominal memiliki kategori tanpa urutan alami, sedangkan variabel ordinal memiliki kategori yang dapat diurutkan.',
      ],

      points: [
        'Nominal: golongan darah A, B, AB, dan O.',
        'Biner: merokok atau tidak merokok.',
        'Ordinal: aktivitas fisik rendah, sedang, dan tinggi.',
        'Asosiasi tidak otomatis berarti sebab-akibat.',
      ],
    },

    {
      title: '2. Tabel kontingensi',

      paragraphs: [
        'Tabel kontingensi adalah tabel yang menunjukkan jumlah peserta berdasarkan kombinasi kategori dari dua variabel.',

        'Misalnya, terdapat 100 siswa. Sebanyak 50 siswa rutin sarapan dan 50 siswa tidak rutin sarapan.',

        'Dari kelompok rutin sarapan, 40 siswa memiliki konsentrasi tinggi dan 10 siswa memiliki konsentrasi rendah. Dari kelompok tidak rutin sarapan, masing-masing terdapat 25 siswa dengan konsentrasi tinggi dan rendah.',

        'Karena terdapat dua kategori sarapan dan dua kategori konsentrasi, tabel tersebut disebut tabel 2 × 2.',
      ],

      points: [
        'a = rutin sarapan, konsentrasi tinggi: 40.',
        'b = rutin sarapan, konsentrasi rendah: 10.',
        'c = tidak rutin, konsentrasi tinggi: 25.',
        'd = tidak rutin, konsentrasi rendah: 25.',
        'Total peserta = 100.',
      ],
    },

    {
      title: '3. Persentase baris dan kolom',

      paragraphs: [
        'Persentase baris menggunakan total peserta pada baris yang sama sebagai penyebut.',

        'Dari 50 siswa yang rutin sarapan, 40 memiliki konsentrasi tinggi. Persentasenya adalah 40 / 50 × 100% = 80%.',

        'Persentase kolom menggunakan total peserta pada kolom yang sama sebagai penyebut.',

        'Dari 65 siswa dengan konsentrasi tinggi, 40 rutin sarapan. Persentasenya adalah 40 / 65 × 100% = 61,54%.',

        'Kedua persentase tersebut benar, tetapi menjawab pertanyaan yang berbeda.',
      ],

      points: [
        'Persentase baris = frekuensi sel / total baris × 100%.',
        'Persentase kolom = frekuensi sel / total kolom × 100%.',
        'Row percentage: melihat outcome dalam setiap kelompok paparan.',
        'Column percentage: melihat komposisi kelompok dalam setiap kategori outcome.',
        'Selalu perhatikan penyebut yang digunakan.',
      ],
    },

    {
      title: '4. Independensi dan frekuensi harapan',

      paragraphs: [
        'Dua variabel dikatakan independen apabila distribusi kategori suatu variabel tidak bergantung pada kategori variabel lainnya dalam populasi.',

        'Misalnya, jika 60% siswa yang rutin sarapan dan 60% siswa yang tidak rutin sarapan memiliki konsentrasi tinggi, kedua kelompok memiliki proporsi yang sama dalam sampel tersebut.',

        'Observed frequency adalah jumlah peserta yang benar-benar ditemukan. Expected frequency adalah jumlah yang diharapkan apabila hipotesis independensi berlaku.',

        'Pada contoh sarapan, frekuensi harapan untuk siswa yang rutin sarapan dan memiliki konsentrasi tinggi adalah (50 × 65) / 100 = 32,5.',

        'Frekuensi observasinya adalah 40, sedangkan frekuensi harapannya adalah 32,5.',
      ],

      points: [
        'Observed frequency (O): jumlah yang diamati.',
        'Expected frequency (E): jumlah yang diharapkan.',
        'E = total baris × total kolom / total keseluruhan.',
        'Expected frequency dapat berupa angka desimal.',
      ],
    },

    {
      title: '5. Chi-square dan Fisher’s Exact Test',

      paragraphs: [
        'Chi-square Test of Independence digunakan untuk menilai apakah terdapat bukti asosiasi antara dua variabel kategorik.',

        'Uji ini membandingkan frekuensi observasi dengan frekuensi harapan pada seluruh sel tabel.',

        'Hipotesis nol menyatakan bahwa kedua variabel independen. Hipotesis alternatif menyatakan bahwa kedua variabel memiliki asosiasi.',

        'Jika p-value lebih kecil dari alpha yang ditentukan, misalnya 0,05, hipotesis nol ditolak.',

        'Chi-square membutuhkan pengamatan independen dan frekuensi harapan yang memadai. Untuk tabel 2 × 2 dengan frekuensi harapan kecil, Fisher’s Exact Test dapat dipertimbangkan.',
      ],

      points: [
        'χ² = Σ((O − E)² / E).',
        'df = (jumlah baris − 1) × (jumlah kolom − 1).',
        'Tabel 2 × 2 memiliki df = 1.',
        'P-value < 0,05: tolak H₀ pada alpha 5%.',
        'P-value ≥ 0,05: gagal menolak H₀.',
        'Fisher’s Exact Test berguna untuk data yang jarang.',
        'P-value bukan ukuran kekuatan asosiasi.',
      ],
    },

    {
      title: '6. Mengukur besarnya asosiasi',

      paragraphs: [
        'Mengetahui bahwa dua variabel berasosiasi belum cukup. Peneliti juga perlu mengetahui seberapa besar perbedaannya.',

        'Misalnya, dalam studi kohort, risiko penyakit pada kelompok terpapar adalah 20%, sedangkan pada kelompok pembanding adalah 10%.',

        'Risk Ratio adalah 20% / 10% = 2. Artinya, risiko pada kelompok terpapar dua kali risiko kelompok pembanding.',

        'Risk Difference adalah 20% − 10% = 10 poin persentase.',

        'Odds Ratio membandingkan odds, bukan probabilitas langsung. Dalam contoh tersebut, OR = (20 / 80) / (10 / 90) = 2,25.',

        'Cramér’s V menggambarkan kekuatan asosiasi berdasarkan statistik chi-square dengan nilai antara 0 dan 1.',
      ],

      points: [
        'RR = risiko terpapar / risiko pembanding.',
        'RD = risiko terpapar − risiko pembanding.',
        'Odds = probabilitas kejadian / probabilitas tidak terjadi.',
        'OR = (a × d) / (b × c).',
        'V = √(χ² / (N × min(r − 1, c − 1))).',
        'RR dan OR tidak memiliki arti yang sama.',
        'Cramér’s V tidak menunjukkan arah hubungan.',
      ],
    },

    {
      title: '7. Memilih ukuran berdasarkan desain penelitian',

      paragraphs: [
        'Tabel dengan angka yang sama dapat memiliki interpretasi berbeda tergantung pada desain penelitian.',

        'Dalam studi kohort, peneliti dapat menghitung risiko kejadian baru selama periode pengamatan yang sesuai.',

        'Dalam studi potong lintang, proporsi outcome biasanya menggambarkan prevalensi, bukan risiko kejadian baru.',

        'Dalam studi kasus-kontrol, jumlah kasus dan kontrol ditentukan melalui proses pemilihan peserta. Oleh karena itu, risiko populasi umumnya tidak dapat dihitung langsung dari tabel tersebut.',
      ],

      points: [
        'Cross-sectional: Prevalence Ratio atau Prevalence Odds Ratio.',
        'Cohort: Risk Ratio dan Risk Difference.',
        'Case-control: Odds Ratio.',
        'Randomized trial: RR, RD, atau ukuran lain yang sesuai.',
        'Data biner berpasangan: pertimbangkan McNemar Test.',
      ],
    },

    {
      title: '8. Menafsirkan asosiasi dengan benar',

      paragraphs: [
        'Hasil signifikan menunjukkan adanya bukti statistik terhadap hipotesis independensi, tetapi tidak membuktikan hubungan sebab-akibat.',

        'Misalnya, siswa yang rutin sarapan mungkin memiliki konsentrasi lebih tinggi. Namun, mereka mungkin juga memiliki durasi tidur yang lebih baik.',

        'Faktor perancu, bias seleksi, dan kesalahan pengelompokan dapat memengaruhi hasil penelitian.',

        'Jika peneliti ingin mempertimbangkan beberapa faktor sekaligus, regresi logistik atau model lain yang sesuai dapat digunakan.',
      ],

      points: [
        'Laporkan jumlah dan persentase peserta.',
        'Laporkan ukuran asosiasi dan confidence interval.',
        'Laporkan metode uji dan p-value.',
        'Pertimbangkan faktor perancu dan desain penelitian.',
        'Signifikan secara statistik tidak berarti pasti penting secara praktis.',
      ],
    },
    {
      title: "Studi kasus tesis S2 dan pengembangan S3",
      paragraphs: [
        "Tabel 3 tesis Ivo Yuliana (2026) melaporkan proporsi tersesuaikan melewatkan sarapan pada laki-laki: 23,3% non-caregiver dan 39,9% caregiver orang tua ≥21 jam/minggu. Selisih estimasi adalah 16,6 poin persentase; rasio deskriptif dari dua proporsi yang dilaporkan ≈1,71. Bukan RR insidensi dan tidak berarti 1,71 kali peluang sebab-akibat. Proporsi tersesuaikan tidak boleh dikalikan dengan n untuk membuat tabel 2×2 mentah.",
        "Latihan tabel 2×2 hipotetis potong lintang: 100 caregiver jam tinggi memiliki 35 orang melewatkan sarapan, 65 tidak; 100 non-caregiver memiliki 25 orang melewatkan sarapan, 75 tidak. Proporsi 35% versus 25%; selisih prevalensi 10 poin persentase; PR=0,35/0,25=1,40; POR=(35×75)/(65×25)≈1,62. Pearson χ² tanpa koreksi kontinuitas≈2,38, df=1, p≈0,123. Seluruh angka ini simulasi, bukan frekuensi peserta tesis.",
        "Pada tabel kecil, perhatikan expected count dan pertimbangkan Fisher exact test untuk tabel yang cocok. Chi-square menguji independensi, bukan langsung mengestimasi efek atau mengontrol perancu. Jika mempertimbangkan confounder, gunakan estimasi/model tersesuaikan dengan metode yang sesuai. Pada S3 longitudinal bebas outcome di baseline, rasio kejadian baru 12 bulan dapat disebut RR jika asumsi dan follow-up sesuai.",
        "Rujukan: WHO (2006), bab 2, hlm. 34–36 dan bab 4, hlm. 74 (chi-square); tesis, Metode dan Tabel 3–4. PR/POR dan pendekatan model modern merupakan pengayaan.",
      ],
      points: [
        "Latihan SAS: gunakan PROC FREQ dengan data simulasi 2×2 dan bobot count; TABLES care_group*skip_breakfast / CHISQ RELRISK; cek orientasi kolom/baris sebelum menafsirkan rasio.",
        "Latihan kritis: jangan merekonstruksi jumlah kasus dari persentase adjusted pada tabel tesis. P tren pada Tabel 3 bukan Pearson chi-square tabel simulasi.",
      ],
    },
  ],

  example:
    'Dalam contoh hipotetis, peneliti membandingkan 100 perempuan lanjut usia dengan caregiving tinggi dan 100 perempuan dengan caregiving rendah. Pada kelompok caregiving tinggi, 40 peserta memenuhi kriteria aktivitas fisik. Pada kelompok caregiving rendah, 70 peserta memenuhi kriteria tersebut. Proporsinya adalah 40% dan 70%. Dalam studi potong lintang, prevalence ratio adalah 0,40 / 0,70 = 0,57. Artinya, prevalensi aktivitas fisik yang memenuhi kriteria pada kelompok caregiving tinggi sekitar 0,57 kali prevalensi kelompok caregiving rendah. Hasil tersebut belum membuktikan hubungan sebab-akibat.',

  takeaways: [
    'Asosiasi kategorik mempelajari hubungan antara kategori dua variabel.',
    'Tabel kontingensi membantu melihat pola hubungan.',
    'Persentase baris dan kolom menggunakan penyebut berbeda.',
    'Chi-square membandingkan observed dan expected frequency.',
    'Fisher’s Exact Test dapat digunakan untuk data jarang.',
    'RR, RD, OR, dan Cramér’s V memiliki interpretasi berbeda.',
    'Desain penelitian menentukan ukuran asosiasi yang sesuai.',
    'Asosiasi tidak otomatis membuktikan sebab-akibat.',
    "Proporsi tersesuaikan dan hitungan mentah berbeda; PR, POR dan RR memiliki makna serta asumsi yang berbeda.",
  ],

  quiz: {
    question:
      'Sebanyak 80% siswa yang rutin sarapan memiliki konsentrasi tinggi, dibandingkan 50% siswa yang tidak rutin sarapan. Apa kesimpulan yang tepat?',

    options: [
      'Sarapan pasti menyebabkan konsentrasi tinggi.',
      'Terdapat perbedaan proporsi dalam sampel yang menunjukkan pola asosiasi.',
      'Kedua kelompok memiliki proporsi yang sama.',
      'Odds Ratio pasti bernilai 1.',
    ],

    answer:
      'Terdapat perbedaan proporsi dalam sampel yang menunjukkan pola asosiasi.',

    explanation:
      'Perbedaan proporsi menunjukkan pola hubungan dalam sampel. Uji statistik diperlukan untuk menilai bukti terhadap independensi, sedangkan kesimpulan sebab-akibat membutuhkan bukti tambahan.',
  },

  glossary: [
    {
      term: 'Categorical Variable',
      definition: 'Variabel yang membagi data menjadi kategori.',
    },
    {
      term: 'Association',
      definition: 'Pola hubungan statistik antara variabel.',
    },
    {
      term: 'Independence',
      definition: 'Kondisi ketika distribusi suatu variabel tidak bergantung pada variabel lain.',
    },
    {
      term: 'Contingency Table',
      definition: 'Tabel jumlah peserta berdasarkan kombinasi kategori.',
    },
    {
      term: 'Observed Frequency',
      definition: 'Jumlah peserta yang benar-benar diamati.',
    },
    {
      term: 'Expected Frequency',
      definition: 'Jumlah yang diharapkan jika hipotesis independensi berlaku.',
    },
    {
      term: 'Chi-square Test',
      definition: 'Uji statistik untuk membandingkan frekuensi observasi dan harapan.',
    },
    {
      term: 'Fisher’s Exact Test',
      definition: 'Uji eksak yang sering digunakan untuk tabel 2 × 2 dengan data jarang.',
    },
    {
      term: 'Risk Ratio (RR)',
      definition: 'Perbandingan risiko antara dua kelompok.',
    },
    {
      term: 'Risk Difference (RD)',
      definition: 'Selisih risiko antara dua kelompok.',
    },
    {
      term: 'Prevalence Ratio (PR)',
      definition: 'Perbandingan prevalensi antara dua kelompok.',
    },
    {
      term: 'Odds',
      definition: 'Perbandingan probabilitas kejadian dengan probabilitas tidak terjadi.',
    },
    {
      term: 'Odds Ratio (OR)',
      definition: 'Perbandingan odds antara dua kelompok.',
    },
    {
      term: 'Cramér’s V',
      definition: 'Ukuran kekuatan asosiasi antarvariabel kategorik.',
    },
    {
      term: 'Confounding',
      definition: 'Distorsi hubungan akibat struktur hubungan dengan faktor lain.',
    },
  ],
}

export default lesson