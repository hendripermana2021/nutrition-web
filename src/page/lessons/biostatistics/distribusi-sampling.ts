
import type { StudyLesson } from '../lessonTypes'

// Pengayaan: Ivo Yuliana (2026), Associations of Caregiving Time with Dietary Habits and Lifestyles Among Japanese Adults, tesis S2 Ehime University.
// Angka yang eksplisit dirujuk ke tabel tesis adalah hasil terpublikasi dalam dokumen tersebut; data latihan adalah simulasi, bukan data individual tesis.

const lesson: StudyLesson = {
  topic: 'Distribusi Sampling',
  englishTitle: 'Sampling Distribution',

  introduction:
    'Distribusi sampling adalah distribusi probabilitas suatu statistik yang terbentuk dari seluruh kemungkinan pengambilan sampel menggunakan prosedur yang sama. Statistik tersebut dapat berupa mean, median, proporsi, atau koefisien regresi. Bayangkan seorang peneliti mengambil 30 orang secara acak dari suatu populasi dan menghitung rata-rata berat badan mereka. Jika proses tersebut diulang, rata-rata yang diperoleh mungkin berbeda. Kumpulan rata-rata dari pengambilan sampel berulang menggambarkan distribusi sampling mean. Konsep ini membantu peneliti memahami ketidakpastian estimasi dan menjadi dasar inferensi statistik.',

  objectives: [
    'Memahami pengertian distribusi sampling.',
    'Membedakan parameter populasi dan statistik sampel.',
    'Membedakan distribusi populasi, distribusi sampel, dan distribusi sampling.',
    'Memahami variasi akibat pengambilan sampel.',
    'Menjelaskan pengaruh ukuran sampel terhadap presisi estimasi.',
    'Menghitung dan menafsirkan standard error.',
    'Memahami prinsip Central Limit Theorem.',
    'Membedakan presisi estimasi dari bias penelitian.',
    'Memahami hubungan distribusi sampling dengan confidence interval.',
    "Menghubungkan ketidakpastian dengan jumlah peserta setiap kategori caregiving dan asumsi sampling.",
  ],

  analogy:
    "Bayangkan berkali-kali mengambil 10 bola dari keranjang yang sama. Rata-rata pengambilan pertama dan kedua bisa berbeda. Kumpulan rata-rata dari banyak pengambilan adalah distribusi sampling, bukan kumpulan bola asli.",

  map: [
    'Tentukan populasi penelitian',
    'Identifikasi parameter populasi',
    'Tentukan ukuran sampel',
    'Ambil sampel secara acak',
    'Hitung statistik setiap sampel',
    'Ulangi proses pengambilan sampel',
    'Bentuk distribusi sampling',
    'Ukur variasi menggunakan standard error',
    'Gunakan untuk inferensi statistik',
  ],

  sections: [
    {
      title: '1. Apa itu distribusi sampling?',
      paragraphs: [
        'Distribusi sampling adalah distribusi probabilitas suatu statistik berdasarkan seluruh kemungkinan sampel yang dapat diperoleh melalui prosedur sampling tertentu.',
        'Misalnya, peneliti mengambil sampel sebanyak 30 peserta dan menghitung rata-rata berat badan. Jika pengambilan sampel diulang, rata-rata yang diperoleh dapat berbeda.',
        'Setiap rata-rata sampel merupakan satu nilai dalam distribusi sampling mean.',
        'Dalam penelitian nyata, peneliti biasanya hanya mengambil satu sampel. Distribusi sampling merupakan konsep teoretis yang dapat dipelajari melalui matematika atau didekati menggunakan simulasi komputer.',
      ],
    },
    {
      title: '2. Parameter populasi dan statistik sampel',
      paragraphs: [
        'Parameter adalah nilai yang menggambarkan karakteristik populasi. Contohnya adalah rata-rata populasi yang dilambangkan dengan μ dan simpangan baku populasi yang dilambangkan dengan σ.',
        'Statistik adalah nilai yang dihitung berdasarkan data sampel. Contohnya adalah rata-rata sampel yang dilambangkan dengan x̄ dan simpangan baku sampel yang dilambangkan dengan s.',
        'Parameter populasi biasanya tidak diketahui secara langsung. Peneliti menggunakan statistik sampel untuk memperkirakan parameter tersebut.',
        'Jika sampel yang diambil berbeda, statistik sampel juga dapat berbeda meskipun parameter populasinya tetap sama.',
      ],
    },
    {
      title: '3. Distribusi populasi',
      paragraphs: [
        'Distribusi populasi menggambarkan bagaimana nilai individu tersebar dalam seluruh populasi penelitian.',
        'Misalnya, distribusi tinggi badan seluruh 1.000 siswa dalam sebuah sekolah.',
        'Setiap nilai dalam distribusi populasi mewakili karakteristik seorang individu.',
        'Distribusi populasi dapat berbentuk normal, miring ke kanan, miring ke kiri, atau memiliki bentuk lainnya.',
      ],
    },
    {
      title: '4. Distribusi sampel',
      paragraphs: [
        'Distribusi sampel menggambarkan penyebaran nilai individu dalam satu sampel yang berhasil dikumpulkan.',
        'Jika peneliti memilih 30 siswa dari 1.000 siswa, distribusi sampel menggambarkan tinggi badan 30 siswa tersebut.',
        'Distribusi sampel dapat berbeda dari distribusi populasi karena hanya mencakup sebagian anggota populasi.',
        'Sampel yang lebih besar dan diperoleh melalui prosedur yang tepat umumnya memberikan informasi yang lebih stabil tentang populasi.',
      ],
    },
    {
      title: '5. Distribusi sampling',
      paragraphs: [
        'Distribusi sampling menggambarkan penyebaran statistik dari berbagai kemungkinan sampel, bukan penyebaran nilai individu.',
        'Misalnya, sampel pertama menghasilkan mean 155 cm, sampel kedua 157 cm, sampel ketiga 154 cm, dan sampel keempat 156 cm.',
        'Jika proses tersebut diulang sebanyak 1.000 kali, peneliti memperoleh 1.000 mean sampel untuk menggambarkan distribusi sampling secara empiris.',
        'Distribusi populasi dan distribusi sampel berisi nilai individu, sedangkan distribusi sampling mean berisi rata-rata dari setiap sampel.',
      ],
    },
    {
      title: '6. Sampling variability',
      paragraphs: [
        'Sampling variability adalah variasi statistik yang muncul karena anggota sampel dapat berbeda pada setiap pengambilan.',
        'Misalnya, satu sampel secara kebetulan memiliki lebih banyak peserta dengan berat badan tinggi, sedangkan sampel lainnya memiliki lebih banyak peserta dengan berat badan rendah.',
        'Akibatnya, rata-rata kedua sampel dapat berbeda meskipun berasal dari populasi yang sama.',
        'Variasi sampling merupakan bagian alami dari pengambilan sampel dan tidak selalu menunjukkan adanya kesalahan penelitian.',
      ],
    },
    {
      title: '7. Pusat distribusi sampling mean',
      paragraphs: [
        'Untuk pengamatan acak independen dari populasi yang sama dengan mean terbatas, nilai harapan rata-rata sampel sama dengan mean populasi.',
        'Hubungan tersebut dapat dituliskan sebagai E(x̄) = μ.',
        'Misalnya, jika mean populasi adalah 100, sebagian mean sampel mungkin bernilai 95, 98, 103, atau 107.',
        'Meskipun setiap mean sampel dapat berbeda, distribusi sampling mean secara teoretis berpusat pada 100.',
        'Dalam kondisi tersebut, rata-rata sampel merupakan estimator yang tidak bias untuk mean populasi.',
      ],
    },
    {
      title: '8. Standard Error (SE)',
      paragraphs: [
        'Standard error adalah simpangan baku dari distribusi sampling suatu statistik.',
        'Standard error mean menunjukkan seberapa besar rata-rata sampel cenderung berubah dari satu pengambilan sampel ke pengambilan berikutnya.',
        'Untuk sampel acak independen dari populasi yang sama, standard error mean adalah SE = σ / √n.',
        'Jika simpangan baku populasi tidak diketahui, peneliti biasanya memperkirakannya menggunakan SE = s / √n.',
        'Standard error yang lebih kecil menunjukkan bahwa rata-rata sampel cenderung lebih stabil dan estimasi lebih presisi.',
      ],
    },
    {
      title: '9. Standard deviation dan standard error',
      paragraphs: [
        'Standard deviation menggambarkan penyebaran nilai individu dalam suatu distribusi.',
        'Standard error menggambarkan penyebaran suatu statistik akibat pengambilan sampel berulang.',
        'Misalnya, berat badan peserta memiliki standard deviation 10 kg. Jika jumlah peserta adalah 100 orang, standard error mean dapat diperkirakan sebesar 10 / √100 = 1 kg.',
        'Standard deviation sebesar 10 kg menggambarkan variasi berat badan individu, sedangkan standard error sebesar 1 kg menggambarkan ketidakpastian sampling pada estimasi rata-rata.',
        'Menambah ukuran sampel dapat memperkecil standard error tanpa membuat nilai individu menjadi lebih seragam.',
      ],
    },
    {
      title: '10. Pengaruh ukuran sampel',
      paragraphs: [
        'Ukuran sampel merupakan salah satu faktor utama yang menentukan penyebaran distribusi sampling mean.',
        'Jika standard deviation populasi adalah 20, sampel berukuran 4 memiliki standard error 20 / √4 = 10.',
        'Sampel berukuran 25 memiliki standard error 20 / √25 = 4.',
        'Sampel berukuran 100 memiliki standard error 20 / √100 = 2.',
        'Karena ukuran sampel berada di dalam akar kuadrat, diperlukan peningkatan ukuran sampel sebanyak empat kali untuk mengurangi standard error menjadi setengahnya, jika kondisi lain tetap sama.',
      ],
    },
    {
      title: '11. Central Limit Theorem',
      paragraphs: [
        'Central Limit Theorem atau Teorema Limit Pusat menjelaskan bahwa distribusi sampling mean dapat mendekati distribusi normal ketika ukuran sampel meningkat.',
        'Dalam bentuk klasiknya, teorema ini berlaku untuk pengamatan independen dan identik distribusinya dengan mean dan varians yang terbatas.',
        'Misalnya, populasi durasi aktivitas fisik memiliki distribusi miring ke kanan. Jika peneliti mengambil banyak sampel acak dengan ukuran yang cukup besar, distribusi rata-rata sampel dapat mendekati normal.',
        'Kecepatan pendekatan menuju distribusi normal bergantung pada karakteristik populasi dan kondisi pengambilan sampel.',
        'Central Limit Theorem tidak mengatakan bahwa distribusi data individu berubah menjadi normal.',
      ],
    },
    {
      title: '12. Apakah ukuran sampel 30 selalu cukup?',
      paragraphs: [
        'Angka 30 sering digunakan sebagai pedoman sederhana dalam pembelajaran statistik, tetapi bukan batas universal untuk menjamin normalitas distribusi sampling.',
        'Jika populasi mengikuti distribusi normal, distribusi sampling mean juga normal untuk setiap ukuran sampel dalam kondisi sampling independen.',
        'Jika populasi sangat miring atau memiliki ekor distribusi yang berat, ukuran sampel yang lebih besar mungkin diperlukan.',
        'Peneliti harus mempertimbangkan bentuk distribusi, desain sampling, dan metode statistik yang digunakan.',
      ],
    },
    {
      title: '13. Distribusi sampling proporsi',
      paragraphs: [
        'Distribusi sampling tidak hanya berlaku untuk mean, tetapi juga untuk statistik lain seperti proporsi.',
        'Misalnya, peneliti ingin memperkirakan proporsi wanita lanjut usia yang memenuhi rekomendasi aktivitas fisik.',
        'Sampel pertama mungkin menghasilkan proporsi 60%, sampel kedua 55%, dan sampel ketiga 65%.',
        'Kumpulan proporsi dari pengambilan sampel berulang membentuk distribusi sampling proporsi.',
        'Untuk pengamatan Bernoulli independen dengan probabilitas kejadian p yang sama, standard error proporsi adalah √(p × (1 − p) / n).',
        'Pendekatan distribusi normal untuk proporsi memerlukan kondisi yang memadai, termasuk jumlah kejadian dan bukan kejadian yang cukup.',
      ],
    },
    {
      title: '14. Presisi dan bias',
      paragraphs: [
        'Presisi menunjukkan seberapa kecil variasi suatu estimator dari pengambilan sampel berulang.',
        'Bias menunjukkan perbedaan sistematis antara nilai harapan estimator dan parameter yang ingin diperkirakan.',
        'Sampel yang besar dapat meningkatkan presisi, tetapi tidak otomatis menghilangkan bias.',
        'Misalnya, peneliti ingin memperkirakan aktivitas fisik seluruh wanita lanjut usia, tetapi hanya merekrut peserta dari klub olahraga. Sampel tersebut dapat menghasilkan estimasi yang sistematis terlalu tinggi.',
        'Menambah jumlah peserta dari klub olahraga tidak otomatis membuat sampel mewakili seluruh populasi wanita lanjut usia.',
      ],
    },
    {
      title: '15. Hubungan dengan confidence interval',
      paragraphs: [
        'Confidence interval menggunakan informasi tentang ketidakpastian sampling untuk membentuk rentang estimasi parameter populasi.',
        'Jika standard error kecil, confidence interval umumnya menjadi lebih sempit ketika metode dan tingkat kepercayaan tetap sama.',
        'Sebagai pendekatan normal, interval kepercayaan 95% dapat dihitung menggunakan estimasi ± 1,96 × standard error apabila kondisi yang diperlukan terpenuhi.',
        'Untuk estimasi mean dengan simpangan baku populasi yang tidak diketahui, distribusi t sering digunakan sebagai pengganti distribusi normal standar.',
        'Dalam interpretasi frequentist, prosedur interval kepercayaan 95% akan menghasilkan interval yang mencakup parameter sebenarnya sekitar 95% dari pengulangan sampling apabila asumsi metode terpenuhi.',
      ],
    },
    {
      title: '16. Desain sampling dan standard error',
      paragraphs: [
        'Rumus standard error sederhana mengasumsikan kondisi sampling tertentu, seperti pengamatan independen.',
        'Dalam penelitian kesehatan, peserta dapat berasal dari rumah tangga, sekolah, rumah sakit, atau wilayah yang sama sehingga pengamatan mungkin saling berkaitan.',
        'Desain klaster, stratifikasi, bobot sampling, dan pengambilan sampel tanpa pengembalian dapat memengaruhi standard error.',
        'Peneliti perlu menggunakan metode estimasi varians yang sesuai dengan desain penelitian agar ketidakpastian tidak diremehkan atau dilebih-lebihkan.',
      ],
    },
    {
      title: '17. Simulasi distribusi sampling',
      paragraphs: [
        'Komputer dapat membantu menggambarkan distribusi sampling melalui pengambilan sampel acak berulang.',
        'Pertama, tentukan distribusi populasi dan ukuran setiap sampel. Kedua, ambil satu sampel dan hitung statistiknya. Ketiga, ulangi proses tersebut sebanyak ratusan atau ribuan kali.',
        'Kumpulan statistik yang diperoleh dapat ditampilkan dalam histogram untuk memperkirakan bentuk distribusi sampling.',
        'Jumlah pengulangan simulasi yang lebih besar membantu menghasilkan gambaran distribusi yang lebih stabil.',
        'Jumlah pengulangan simulasi berbeda dari ukuran sampel. Menambah pengulangan tidak memperkecil standard error teoretis jika ukuran setiap sampel tetap sama.',
      ],
    },
    {
      title: "Studi kasus tesis S2 dan pengembangan S3",
      paragraphs: [
        "Tabel 1 tesis Ivo Yuliana (2026) menunjukkan kelompok total caregiving 460 non-caregiver, 22 caregiver <7 jam/minggu, dan 32 caregiver ≥7 jam/minggu. Pada caregiving orang tua, kelompok <7 jam/minggu hanya 4 orang. Ukuran sampel total 514 tidak menjamin presisi setiap kategori. Mean tersesuaikan dalam Tabel 1–2 bukan distribusi sampling yang teramati langsung.",
        "Contoh hipotetis: untuk mean aktivitas fisik dengan SD populasi 4 MET·jam/hari, jika sampel acak sederhana independen berukuran 16, SE mean = 4/√16 = 1. Jika n=64, SE = 4/√64 = 0,5. Meningkatkan n menjadi empat kali lipat memperkecil SE menjadi setengah ketika asumsi yang sama berlaku. SD=4 ini bukan SD yang diperoleh dari tesis.",
        "Pada studi sebenarnya, mean dari ANCOVA memiliki standard error yang ditentukan model, matriks kovarians, desain sampling dan data, bukan dengan langsung membagi SD keseluruhan dengan akar n. Untuk S3 longitudinal, pengukuran orang yang sama berkorelasi; pertimbangkan model dan SE yang sesuai. Bootstrap jika digunakan perlu menghormati unit sampling, misalnya resampling individu, bukan baris pengukuran independen.",
        "Rujukan: WHO (2006), bab 4, hlm. 68–71 (variabilitas, standard error dan inferensi); tesis, Tabel 1–2. Bootstrap dan struktur longitudinal merupakan pengayaan.",
      ],
      points: [
        "Latihan: bayangkan dua sampel n=16 dan n=64 dengan SD sama. Jelaskan mana yang umumnya memberi distribusi sampling lebih sempit.",
        "Latihan kritik: apakah n=4 pada satu kategori dapat memiliki estimasi yang tidak presisi walaupun keseluruhan n=514? Ya; perlu lihat SE/CI per kontras.",
      ],
    },
  ],

  example:
    'Seorang peneliti ingin memperkirakan rata-rata durasi aktivitas fisik mingguan pada wanita lanjut usia. Sebagai ilustrasi, populasi memiliki mean 150 menit dan standard deviation 60 menit. Jika peneliti mengambil sampel acak independen berukuran 25 orang, standard error mean adalah 60 / √25 = 12 menit. Jika ukuran sampel ditingkatkan menjadi 100 orang, standard error menjadi 60 / √100 = 6 menit. Jika ditingkatkan lagi menjadi 400 orang, standard error menjadi 3 menit. Distribusi sampling mean tetap berpusat pada 150 menit, tetapi menjadi semakin sempit ketika ukuran sampel meningkat. Hal ini menunjukkan bahwa sampel yang lebih besar dapat menghasilkan estimasi rata-rata yang lebih presisi, selama prosedur sampling dan asumsi yang digunakan sesuai.',

  takeaways: [
    'Distribusi populasi menggambarkan nilai individu dalam populasi.',
    'Distribusi sampel menggambarkan nilai individu dalam satu sampel.',
    'Distribusi sampling menggambarkan statistik dari berbagai kemungkinan sampel.',
    'Statistik sampel dapat berubah karena sampling variability.',
    'Distribusi sampling mean berpusat pada mean populasi dalam kondisi sampling yang sesuai.',
    'Standard error adalah simpangan baku distribusi sampling.',
    'Standard deviation berbeda dari standard error.',
    'Ukuran sampel yang lebih besar biasanya memperkecil standard error.',
    'Central Limit Theorem membahas distribusi sampling, bukan normalitas data mentah.',
    'Ukuran sampel 30 bukan batas universal untuk pendekatan normal.',
    'Presisi yang tinggi tidak otomatis menjamin estimasi bebas bias.',
    'Distribusi sampling menjadi dasar confidence interval dan hypothesis testing.',
    "Sampel besar secara keseluruhan tidak menjamin estimasi kelompok kecil presisi.",
  ],

  quiz: {
    question:
      'Suatu populasi memiliki standard deviation sebesar 20. Peneliti meningkatkan ukuran sampel dari 25 menjadi 100. Bagaimana perubahan standard error mean jika pengamatan independen dan kondisi lainnya tetap sama?',
    options: [
      'Standard error meningkat dari 4 menjadi 8.',
      'Standard error menurun dari 4 menjadi 2.',
      'Standard error tetap sebesar 4.',
      'Standard error menjadi nol.',
    ],
    answer:
      'Standard error menurun dari 4 menjadi 2.',
    explanation:
      'Standard error mean dihitung menggunakan SE = σ / √n. Untuk n = 25, SE = 20 / 5 = 4. Untuk n = 100, SE = 20 / 10 = 2. Meningkatkan ukuran sampel sebanyak empat kali mengurangi standard error menjadi setengahnya.',
  },

  glossary: [
    {
      term: 'Population',
      definition:
        'Seluruh individu atau unit yang menjadi sasaran penelitian.',
    },
    {
      term: 'Sample',
      definition:
        'Sebagian anggota populasi yang dipilih untuk penelitian.',
    },
    {
      term: 'Parameter',
      definition:
        'Nilai numerik yang menggambarkan karakteristik populasi.',
    },
    {
      term: 'Statistic',
      definition:
        'Nilai numerik yang dihitung berdasarkan data sampel.',
    },
    {
      term: 'Population Distribution',
      definition:
        'Distribusi nilai individu dalam populasi.',
    },
    {
      term: 'Sample Distribution',
      definition:
        'Distribusi nilai individu yang diamati dalam satu sampel.',
    },
    {
      term: 'Sampling Distribution',
      definition:
        'Distribusi probabilitas suatu statistik berdasarkan seluruh kemungkinan sampel dari prosedur sampling tertentu.',
    },
    {
      term: 'Sampling Variability',
      definition:
        'Variasi statistik yang muncul akibat pengambilan sampel berulang.',
    },
    {
      term: 'Sampling Error',
      definition:
        'Perbedaan antara statistik sampel dan parameter populasi yang berkaitan dengan variasi sampling.',
    },
    {
      term: 'Sample Mean',
      definition:
        'Rata-rata nilai individu dalam suatu sampel.',
    },
    {
      term: 'Population Mean',
      definition:
        'Rata-rata nilai dalam populasi yang dilambangkan dengan μ.',
    },
    {
      term: 'Sample Size',
      definition:
        'Jumlah pengamatan atau unit dalam suatu sampel, dilambangkan dengan n.',
    },
    {
      term: 'Standard Deviation',
      definition:
        'Ukuran penyebaran nilai dalam suatu distribusi.',
    },
    {
      term: 'Standard Error',
      definition:
        'Simpangan baku distribusi sampling suatu statistik.',
    },
    {
      term: 'Central Limit Theorem',
      definition:
        'Teorema yang menjelaskan pendekatan distribusi sampling mean menuju normal ketika ukuran sampel meningkat dalam kondisi tertentu.',
    },
    {
      term: 'Estimator',
      definition:
        'Aturan atau statistik yang digunakan untuk memperkirakan parameter populasi.',
    },
    {
      term: 'Unbiased Estimator',
      definition:
        'Estimator yang nilai harapannya sama dengan parameter yang diperkirakan.',
    },
    {
      term: 'Precision',
      definition:
        'Tingkat kestabilan estimasi yang berkaitan dengan kecilnya variasi sampling.',
    },
    {
      term: 'Bias',
      definition:
        'Perbedaan sistematis antara nilai harapan estimator dan parameter target.',
    },
    {
      term: 'Confidence Interval',
      definition:
        'Rentang estimasi yang dibentuk melalui prosedur dengan tingkat cakupan tertentu dalam pengambilan sampel berulang.',
    },
    {
      term: 'Monte Carlo Simulation',
      definition:
        'Metode komputasi yang menggunakan pengulangan proses acak untuk mempelajari perilaku suatu sistem atau statistik.',
    },
    {
      term: 'Statistical Inference',
      definition:
        'Proses menggunakan informasi sampel untuk membuat estimasi atau kesimpulan tentang populasi.',
    },
  ],
}

export default lesson
