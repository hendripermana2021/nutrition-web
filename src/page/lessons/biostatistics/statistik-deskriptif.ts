import type { StudyLesson } from '../lessonTypes'

// Pengayaan: Ivo Yuliana (2026), Associations of Caregiving Time with Dietary Habits and Lifestyles Among Japanese Adults, tesis S2 Ehime University.
// Angka yang eksplisit dirujuk ke tabel tesis berasal dari dokumen; seluruh data latihan dan usulan S3 bukan hasil penelitian asli.

const lesson: StudyLesson = {
  topic: 'Statistik Deskriptif',
  englishTitle: 'Descriptive Statistics',

  introduction:
    'Statistik deskriptif adalah cara mengumpulkan, merangkum, dan menyajikan data agar lebih mudah dipahami. Daripada membaca ratusan angka satu per satu, kita dapat menggunakan rata-rata, median, persentase, tabel, dan grafik untuk melihat gambaran umum serta pola dalam data.',

  objectives: [
    'Memahami tujuan statistik deskriptif.',
    'Membedakan data kategorik dan numerik.',
    'Memahami ukuran pusat dan ukuran sebaran.',
    'Memilih tabel dan grafik yang sesuai.',
    'Menafsirkan hasil statistik deskriptif dengan benar.',
    "Meringkas data caregiving dan outcome tanpa menyamakan persentase sampel dengan estimasi model.",
  ],

  analogy:
    "Bayangkan guru memegang daftar nilai satu kelas. Rata-rata, nilai tengah, rentang dan persentase membantu melihat gambaran seluruh kelas tanpa membaca setiap nilai. Statistik deskriptif meringkas data, bukan menjelaskan penyebab.",

  map: [
    'Kumpulkan data',
    'Kenali jenis data',
    'Hitung ukuran pusat',
    'Hitung ukuran sebaran',
    'Sajikan tabel dan grafik',
    'Tafsirkan hasil',
  ],

  sections: [
    {
      title: '1. Apa itu statistik deskriptif?',
      paragraphs: [
        'Statistik deskriptif digunakan untuk menggambarkan karakteristik data yang telah dikumpulkan. Tujuannya adalah mengubah kumpulan data mentah menjadi informasi yang lebih mudah dipahami.',

        'Misalnya, seorang peneliti mengumpulkan data usia, berat badan, dan konsumsi protein dari 100 perempuan lanjut usia. Statistik deskriptif membantu mengetahui rata-rata usia, variasi berat badan, dan pola konsumsi protein mereka.',

        'Statistik deskriptif menjelaskan apa yang terlihat dalam data, tetapi tidak otomatis menjelaskan penyebab suatu kondisi.',
      ],
    },
    {
      title: '2. Mengenali jenis data',
      paragraphs: [
        'Data kategorik (categorical data) adalah data berbentuk kelompok atau kategori. Contohnya status merokok, jenis pekerjaan, status pernikahan, dan kategori status gizi.',

        'Data numerik (numerical data) adalah data berbentuk angka yang menunjukkan jumlah atau ukuran. Contohnya usia, berat badan, tinggi badan, dan konsumsi energi harian.',

        'Data kategorik biasanya dirangkum menggunakan frekuensi dan persentase, sedangkan data numerik menggunakan ukuran pusat dan ukuran sebaran.',
      ],
    },
    {
      title: '3. Frekuensi dan persentase',
      paragraphs: [
        'Frekuensi adalah jumlah kemunculan suatu nilai atau kategori. Persentase menunjukkan bagian suatu kelompok dibandingkan dengan keseluruhan data.',

        'Misalnya, dari 100 perempuan lanjut usia, terdapat 30 orang dengan aktivitas fisik rendah, 50 orang sedang, dan 20 orang tinggi.',

        'Persentasenya adalah 30% rendah, 50% sedang, dan 20% tinggi. Informasi ini membantu peneliti memahami komposisi peserta penelitian.',
      ],
    },
    {
      title: '4. Ukuran pusat (Central Tendency)',
      paragraphs: [
        'Ukuran pusat membantu menemukan nilai yang dapat mewakili bagian tengah suatu kumpulan data.',

        'Mean atau rata-rata diperoleh dengan menjumlahkan seluruh nilai, kemudian membaginya dengan jumlah data. Contoh: data 40, 50, dan 60 memiliki mean 50.',

        'Median adalah nilai tengah setelah data diurutkan. Contoh: data 30, 40, 50, 60, dan 100 memiliki median 50.',

        'Modus adalah nilai yang paling sering muncul. Contoh: data 40, 50, 50, 60, dan 70 memiliki modus 50.',

        'Mean sensitif terhadap nilai ekstrem, sedangkan median biasanya lebih stabil ketika terdapat nilai yang sangat tinggi atau rendah.',
      ],
    },
    {
      title: '5. Ukuran sebaran (Dispersion)',
      paragraphs: [
        'Ukuran sebaran menunjukkan seberapa berbeda nilai-nilai dalam suatu kumpulan data.',

        'Range atau rentang adalah selisih antara nilai tertinggi dan nilai terendah.',

        'Standard deviation (SD) atau simpangan baku menggambarkan seberapa tersebar data di sekitar mean. SD kecil menunjukkan data lebih berkumpul, sedangkan SD besar menunjukkan data lebih bervariasi.',

        'Interquartile range (IQR) menggambarkan lebar bagian tengah 50% data. IQR berguna ketika data memiliki nilai ekstrem atau distribusi yang tidak simetris.',

        'Dua kelompok dapat memiliki rata-rata yang sama, tetapi tingkat variasi yang sangat berbeda.',
      ],
    },
    {
      title: '6. Bentuk distribusi data',
      paragraphs: [
        'Distribusi menunjukkan bagaimana nilai-nilai data tersebar dan seberapa sering nilai tersebut muncul.',

        'Distribusi simetris memiliki sisi kiri dan kanan yang relatif seimbang.',

        'Distribusi menceng ke kanan (right-skewed) memiliki ekor panjang ke arah nilai tinggi. Contohnya pendapatan atau durasi aktivitas tertentu.',

        'Distribusi menceng ke kiri (left-skewed) memiliki ekor panjang ke arah nilai rendah.',

        'Mean dan SD sering digunakan untuk data yang relatif simetris, sedangkan median dan IQR sering lebih informatif untuk data yang menceng.',
      ],
    },
    {
      title: '7. Nilai ekstrem (Outlier)',
      paragraphs: [
        'Outlier adalah nilai yang jauh berbeda dibandingkan sebagian besar data lainnya.',

        'Misalnya, konsumsi protein lima orang adalah 40, 45, 50, 55, dan 150 gram per hari. Nilai 150 gram terlihat jauh lebih tinggi daripada nilai lainnya.',

        'Nilai ekstrem dapat memengaruhi mean dan simpangan baku. Namun, outlier tidak boleh langsung dihapus karena mungkin merupakan data yang benar.',

        'Peneliti perlu memeriksa apakah nilai tersebut berasal dari kesalahan pencatatan, kesalahan pengukuran, atau variasi alami.',
      ],
    },
    {
      title: '8. Menyajikan data dengan grafik',
      paragraphs: [
        'Bar chart atau diagram batang digunakan untuk membandingkan frekuensi atau persentase antar kategori.',

        'Histogram digunakan untuk melihat bentuk distribusi data numerik, seperti usia atau konsumsi energi.',

        'Boxplot digunakan untuk melihat median, kuartil, sebaran, dan kemungkinan nilai ekstrem.',

        'Line chart atau grafik garis digunakan untuk melihat perubahan suatu nilai dari waktu ke waktu.',

        'Grafik harus memiliki judul, label, satuan, dan skala yang jelas agar tidak menyesatkan pembaca.',
      ],
    },
    {
      title: '9. Keterbatasan statistik deskriptif',
      paragraphs: [
        'Statistik deskriptif hanya menggambarkan data yang diamati.',

        'Jika perempuan dengan waktu caregiving lebih lama terlihat memiliki aktivitas fisik lebih rendah, statistik deskriptif belum dapat membuktikan bahwa caregiving menyebabkan rendahnya aktivitas fisik.',

        'Untuk menilai hubungan, ketidakpastian, dan kemungkinan sebab-akibat, diperlukan metode analisis serta desain penelitian yang sesuai.',
      ],
    },
    {
      title: "Studi kasus tesis S2 dan pengembangan S3",
      paragraphs: [
        "Tesis Ivo Yuliana (2026, Tabel 1) melaporkan 514 perempuan usia ≥60 tahun dalam Toon Health Study. Untuk total caregiving, jumlahnya 460 non-caregiver, 22 caregiver <7 jam/minggu dan 32 caregiver ≥7 jam/minggu. Proporsi mentah dari jumlah itu sekitar 89,5%, 4,3% dan 6,2%. Sebanyak 54/514≈10,5% melaporkan caregiving dalam sampel ini; tidak otomatis mewakili semua perempuan Jepang.",
        "Outcome kontinu seperti energi (kcal/hari), konsumsi kelompok pangan (g/hari), dan aktivitas fisik (MET·jam/hari) dapat diringkas dengan mean (SD) dan/atau median (IQR). Outcome kategorik seperti melewatkan sarapan diringkas n/N dan persentase. Tabel 2–4 tesis juga menyajikan mean/proporsi tersesuaikan menurut model; jangan menyebutnya mean/proporsi mentah atau menebak hitungan dari persentase adjusted.",
        "Pengembangan S3: buat tabel deskriptif karakteristik baseline menurut kategori jam caregiving; tampilkan n, missing, pembilang dan penyebut per variabel. Periksa distribusi dengan histogram atau boxplot. Metode Studi 2 melaporkan 1.168 peserta, sedangkan kategori orang tua di Tabel 3 berjumlah 1.120; periksa alur peserta, jangan langsung menyimpulkan penyebab selisih 48.",
        "Rujukan: WHO Basic Epidemiology (2006), bab 2 dan bab 4, hlm. 63–69 (tabel, grafik, ukuran pemusatan/sebaran); FAO Dietary Assessment (2018), bab 3.9 (mutu data); tesis, Metode dan Tabel 1–4.",
      ],
      points: [
        "Latihan SAS pada data simulasi: PROC MEANS untuk n, nmiss, mean, SD, median dan kuartil; PROC FREQ untuk n dan persentase kategori.",
        "Jangan memakai nilai kosong sebagai 0 atau menyajikan persentase tanpa penyebut yang sesuai.",
      ],
    },
  ],

  example:
    'Dalam contoh hipotetis, seorang peneliti mengukur konsumsi protein harian lima perempuan lanjut usia. Hasilnya adalah 40, 50, 50, 60, dan 70 gram. Mean adalah 54 gram, median 50 gram, modus 50 gram, dan rentang 30 gram. Ringkasan ini membantu peneliti memahami pusat dan variasi konsumsi protein tanpa harus membaca seluruh data satu per satu.',

  takeaways: [
    'Statistik deskriptif mengubah data mentah menjadi informasi yang mudah dipahami.',
    'Frekuensi dan persentase cocok untuk data kategorik.',
    'Mean, median, dan modus menggambarkan pusat data.',
    'Range, SD, dan IQR menggambarkan sebaran data.',
    'Nilai ekstrem dapat memengaruhi hasil ringkasan.',
    'Grafik membantu melihat pola distribusi.',
    'Statistik deskriptif tidak membuktikan hubungan sebab-akibat.',
    "Statistik deskriptif menjelaskan sampel; mean dan proporsi tersesuaikan adalah hasil model dan harus dilabeli berbeda.",
  ],

  quiz: {
    question:
      'Jika sebagian besar konsumsi protein peserta berada antara 40–60 gram, tetapi satu peserta mengonsumsi 200 gram, ukuran pusat mana yang lebih tahan terhadap nilai ekstrem?',

    options: [
      'Mean',
      'Median',
      'Range',
      'Standard deviation',
    ],

    answer: 'Median',

    explanation:
      'Median ditentukan berdasarkan posisi tengah data yang telah diurutkan, sehingga biasanya tidak banyak berubah akibat satu nilai yang sangat ekstrem.',
  },

  glossary: [
    {
      term: 'Descriptive Statistics',
      definition: 'Metode untuk merangkum dan menggambarkan data.',
    },
    {
      term: 'Frequency',
      definition: 'Jumlah kemunculan suatu nilai atau kategori.',
    },
    {
      term: 'Mean',
      definition: 'Jumlah seluruh nilai dibagi jumlah data.',
    },
    {
      term: 'Median',
      definition: 'Nilai tengah setelah data diurutkan.',
    },
    {
      term: 'Mode',
      definition: 'Nilai yang paling sering muncul.',
    },
    {
      term: 'Range',
      definition: 'Selisih nilai tertinggi dan terendah.',
    },
    {
      term: 'Standard Deviation',
      definition: 'Ukuran sebaran data di sekitar mean.',
    },
    {
      term: 'Interquartile Range',
      definition: 'Selisih kuartil ketiga dan kuartil pertama.',
    },
    {
      term: 'Distribution',
      definition: 'Pola penyebaran nilai dalam suatu kumpulan data.',
    },
    {
      term: 'Outlier',
      definition: 'Nilai yang jauh berbeda dari sebagian besar data.',
    },
    {
      term: 'Skewness',
      definition: 'Ketidaksimetrisan bentuk distribusi data.',
    },
  ],
}

export default lesson