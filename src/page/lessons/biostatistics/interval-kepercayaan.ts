
import type { StudyLesson } from '../lessonTypes'

// Pengayaan: Ivo Yuliana (2026), Associations of Caregiving Time with Dietary Habits and Lifestyles Among Japanese Adults, tesis S2 Ehime University.
// Angka yang eksplisit dirujuk ke tabel tesis adalah hasil terpublikasi dalam dokumen tersebut; data latihan adalah simulasi, bukan data individual tesis.

const lesson: StudyLesson = {
  topic: 'Interval Kepercayaan',
  englishTitle: 'Confidence Intervals',

  introduction:
    'Interval kepercayaan atau Confidence Interval (CI) adalah rentang nilai yang digunakan untuk menyampaikan ketidakpastian dalam memperkirakan parameter populasi. Ketika peneliti mengambil sampel, hasil yang diperoleh belum tentu sama persis dengan nilai populasi sebenarnya. Misalnya, rata-rata aktivitas fisik dari 100 peserta adalah 150 menit per minggu. Namun, rata-rata seluruh populasi mungkin lebih rendah atau lebih tinggi. Interval kepercayaan membantu menunjukkan rentang nilai yang kompatibel dengan data dan metode analisis yang digunakan. Dengan demikian, peneliti tidak hanya melaporkan hasil estimasi, tetapi juga seberapa presisi hasil tersebut.',

  objectives: [
    'Memahami pengertian interval kepercayaan.',
    'Membedakan estimasi titik dan estimasi interval.',
    'Memahami hubungan distribusi sampling, standard error, dan confidence interval.',
    'Menghitung interval kepercayaan sederhana.',
    'Menafsirkan confidence level 90%, 95%, dan 99%.',
    'Memahami pengaruh ukuran sampel terhadap lebar interval.',
    'Membedakan confidence interval dan distribusi nilai individu.',
    'Memahami hubungan confidence interval dengan p-value.',
    'Menafsirkan interval kepercayaan untuk mean, proporsi, selisih, dan rasio.',
    'Membedakan signifikansi statistik dari relevansi praktis.',
    'Mengenali keterbatasan interval kepercayaan dalam penelitian.',
    "Membedakan selisih estimasi nyata dalam tesis dari CI hipotetis yang memerlukan SE model.",
  ],

  analogy:
    "Jika memperkirakan waktu perjalanan, satu angka saja tidak menunjukkan ketidakpastian. Kisaran perkiraan lebih informatif. Interval kepercayaan statistik mengukur ketidakpastian estimasi melalui prosedur yang memiliki cakupan tertentu pada pengulangan penelitian.",

  map: [
    'Tentukan parameter populasi',
    'Ambil sampel penelitian',
    'Hitung estimasi titik',
    'Hitung standard error',
    'Tentukan confidence level',
    'Tentukan nilai kritis',
    'Hitung margin of error',
    'Tentukan batas bawah dan batas atas',
    'Interpretasikan presisi dan relevansi hasil',
  ],

  formula:
    'CI = estimasi titik ± nilai kritis × standard error',

  sections: [
    {
      title: '1. Mengapa interval kepercayaan diperlukan?',
      paragraphs: [
        'Peneliti biasanya tidak dapat mengukur seluruh anggota populasi karena keterbatasan waktu, biaya, dan sumber daya.',
        'Oleh karena itu, peneliti mengambil sampel untuk memperkirakan karakteristik populasi.',
        'Jika sampel yang berbeda diambil dari populasi yang sama, hasil estimasinya dapat berbeda karena sampling variability.',
        'Interval kepercayaan membantu menyampaikan ketidakpastian yang muncul akibat proses pengambilan sampel tersebut.',
        'Melaporkan rata-rata sebesar 150 menit saja tidak memberikan informasi tentang seberapa presisi estimasi tersebut. Melaporkan rata-rata 150 menit dengan 95% CI 138–162 menit memberikan informasi tambahan mengenai ketidakpastian estimasi.',
      ],
    },
    {
      title: '2. Estimasi titik dan estimasi interval',
      paragraphs: [
        'Point estimate atau estimasi titik adalah satu nilai yang digunakan untuk memperkirakan parameter populasi.',
        'Misalnya, rata-rata berat badan dari 100 peserta adalah 60 kg. Angka 60 kg merupakan estimasi titik untuk rata-rata berat badan populasi.',
        'Interval estimate atau estimasi interval memberikan rentang nilai untuk menyampaikan ketidakpastian estimasi.',
        'Misalnya, rata-rata berat badan diperkirakan sebesar 60 kg dengan interval kepercayaan 95% dari 58 hingga 62 kg.',
        'Angka 60 merupakan estimasi titik, angka 58 merupakan batas bawah, dan angka 62 merupakan batas atas interval.',
      ],
    },
    {
      title: '3. Hubungan dengan distribusi sampling',
      paragraphs: [
        'Distribusi sampling menggambarkan penyebaran statistik yang diperoleh dari berbagai kemungkinan pengambilan sampel.',
        'Jika peneliti mengambil banyak sampel dari populasi yang sama, setiap sampel dapat menghasilkan rata-rata yang berbeda.',
        'Penyebaran rata-rata tersebut menggambarkan ketidakpastian akibat pengambilan sampel.',
        'Interval kepercayaan dibangun menggunakan informasi tentang distribusi sampling atau pendekatan terhadap distribusi tersebut.',
        'Dalam penelitian nyata, peneliti biasanya hanya memiliki satu sampel sehingga ketidakpastian perlu diperkirakan menggunakan metode statistik.',
      ],
    },
    {
      title: '4. Komponen interval kepercayaan',
      paragraphs: [
        'Interval kepercayaan sederhana biasanya dibentuk dari estimasi titik, nilai kritis, dan standard error.',
        'Estimasi titik menentukan pusat interval pada metode interval simetris.',
        'Standard error menggambarkan variasi estimator akibat pengambilan sampel.',
        'Nilai kritis ditentukan berdasarkan tingkat kepercayaan dan distribusi statistik yang digunakan.',
        'Perkalian nilai kritis dengan standard error disebut margin of error.',
        'Tidak semua interval kepercayaan berbentuk simetris. Beberapa metode menggunakan transformasi, bootstrap, atau pendekatan lain untuk menentukan batas interval.',
      ],
    },
    {
      title: '5. Standard error',
      paragraphs: [
        'Standard error atau SE adalah simpangan baku distribusi sampling suatu estimator.',
        'Untuk rata-rata dari pengamatan independen dengan kondisi yang sesuai, standard error teoretis dihitung menggunakan SE = σ / √n.',
        'Jika simpangan baku populasi tidak diketahui, standard error mean dapat diperkirakan menggunakan SE = s / √n.',
        'Misalnya, simpangan baku sampel adalah 20 dan jumlah peserta adalah 100. Standard error mean diperkirakan sebesar 20 / √100 = 2.',
        'Standard error yang lebih kecil biasanya menghasilkan interval kepercayaan yang lebih sempit apabila tingkat kepercayaan dan metode tetap sama.',
      ],
    },
    {
      title: '6. Confidence level atau tingkat kepercayaan',
      paragraphs: [
        'Confidence level menunjukkan tingkat cakupan yang ditargetkan oleh prosedur pembentukan interval kepercayaan.',
        'Tingkat kepercayaan yang umum digunakan adalah 90%, 95%, dan 99%.',
        'Untuk interval dua sisi menggunakan distribusi normal standar, nilai kritis 90% adalah sekitar 1,645, nilai kritis 95% adalah 1,96, dan nilai kritis 99% adalah 2,576.',
        'Tingkat kepercayaan yang lebih tinggi membutuhkan interval yang lebih lebar jika estimasi dan standard error tetap sama.',
        'Pemilihan tingkat kepercayaan sebaiknya dilakukan sebelum melihat hasil penelitian dan disesuaikan dengan tujuan analisis.',
      ],
    },
    {
      title: '7. Margin of error',
      paragraphs: [
        'Margin of error adalah jarak dari estimasi titik menuju batas interval pada metode interval simetris.',
        'Rumusnya adalah margin of error = nilai kritis × standard error.',
        'Misalnya, standard error sebesar 5 dan nilai kritis sebesar 1,96 menghasilkan margin of error sebesar 9,8.',
        'Jika estimasi titik adalah 100, batas bawah interval adalah 100 − 9,8 = 90,2.',
        'Batas atas interval adalah 100 + 9,8 = 109,8.',
        'Dengan demikian, lebar keseluruhan interval adalah 19,6, yaitu dua kali margin of error.',
      ],
    },
    {
      title: '8. Menghitung interval kepercayaan mean',
      paragraphs: [
        'Misalkan suatu populasi memiliki simpangan baku yang diketahui sebesar 60 menit dan peneliti mengambil 100 pengamatan independen.',
        'Rata-rata aktivitas fisik yang diperoleh dari sampel adalah 150 menit per minggu.',
        'Standard error mean adalah 60 / √100 = 6 menit.',
        'Dengan pendekatan normal dan tingkat kepercayaan 95%, nilai kritis yang digunakan adalah 1,96.',
        'Margin of error adalah 1,96 × 6 = 11,76 menit.',
        'Batas bawah interval adalah 150 − 11,76 = 138,24 menit.',
        'Batas atas interval adalah 150 + 11,76 = 161,76 menit.',
        'Hasil dapat dilaporkan sebagai mean 150 menit per minggu dengan 95% CI 138,24–161,76 menit, apabila asumsi metode terpenuhi.',
      ],
    },
    {
      title: '9. Apa arti interval kepercayaan 95%?',
      paragraphs: [
        'Dalam statistik frekuentis, parameter populasi dianggap tetap, sedangkan statistik sampel dan interval yang dihasilkan dapat berubah pada setiap pengambilan sampel.',
        'Jika prosedur sampling dan perhitungan interval diulang berkali-kali, sekitar 95% interval yang dihasilkan oleh prosedur dengan cakupan 95% akan mencakup parameter sebenarnya.',
        'Setelah satu interval dihitung, interval tersebut mencakup parameter sebenarnya atau tidak mencakupnya.',
        'Interpretasi frekuentis klasik tidak menyatakan bahwa parameter tetap memiliki probabilitas 95% berada dalam interval tertentu yang sudah dihitung.',
        'Dalam kerangka Bayesian, credible interval dapat memiliki interpretasi probabilitas parameter berdasarkan data, model, dan distribusi prior.',
      ],
    },
    {
      title: '10. Pengaruh ukuran sampel',
      paragraphs: [
        'Ukuran sampel memengaruhi standard error dan lebar interval kepercayaan.',
        'Untuk rata-rata pengamatan independen, standard error berkurang seiring meningkatnya ukuran sampel.',
        'Jika ukuran sampel meningkat empat kali, standard error mean menjadi setengahnya dengan simpangan baku populasi yang sama.',
        'Pada interval normal dengan tingkat kepercayaan tetap, margin of error juga menjadi setengahnya.',
        'Namun, ukuran sampel yang besar tidak otomatis menghilangkan bias seleksi, kesalahan pengukuran, atau perancu.',
      ],
    },
    {
      title: '11. Pengaruh variasi data',
      paragraphs: [
        'Data yang lebih bervariasi umumnya menghasilkan standard error yang lebih besar untuk estimasi mean pada ukuran sampel yang sama.',
        'Misalnya, dua kelompok memiliki mean 100 dan masing-masing berisi 100 peserta.',
        'Kelompok pertama memiliki simpangan baku 10 sehingga estimasi standard error-nya adalah 1.',
        'Kelompok kedua memiliki simpangan baku 30 sehingga estimasi standard error-nya adalah 3.',
        'Dengan metode dan tingkat kepercayaan yang sama, interval kelompok kedua akan lebih lebar.',
        'Hal ini menunjukkan bahwa presisi dipengaruhi oleh ukuran sampel sekaligus variasi data.',
      ],
    },
    {
      title: '12. Pengaruh tingkat kepercayaan',
      paragraphs: [
        'Meningkatkan tingkat kepercayaan berarti meningkatkan target cakupan prosedur interval.',
        'Untuk memperoleh cakupan yang lebih tinggi, interval biasanya perlu diperlebar.',
        'Misalnya, estimasi mean adalah 100 dengan standard error 5.',
        'Interval normal 90% adalah sekitar 91,78–108,23.',
        'Interval normal 95% adalah sekitar 90,20–109,80.',
        'Interval normal 99% adalah sekitar 87,12–112,88.',
        'Interval 99% lebih lebar daripada interval 95%, sedangkan interval 90% lebih sempit.',
      ],
    },
    {
      title: '13. Distribusi Z dan distribusi t',
      paragraphs: [
        'Distribusi normal standar atau distribusi Z dapat digunakan ketika kondisi pendekatan normal terpenuhi dan standard error diketahui atau diperkirakan secara memadai.',
        'Untuk estimasi mean populasi normal ketika simpangan baku populasi tidak diketahui, distribusi t digunakan bersama simpangan baku sampel.',
        'Distribusi t memiliki ekor yang lebih tebal daripada distribusi normal standar, terutama ketika derajat kebebasan kecil.',
        'Pada one-sample t confidence interval, derajat kebebasan biasanya n − 1.',
        'Semakin besar derajat kebebasan, distribusi t semakin mendekati distribusi normal standar.',
        'Pemilihan distribusi tidak boleh hanya berdasarkan aturan bahwa ukuran sampel lebih besar atau lebih kecil dari 30.',
      ],
    },
    {
      title: '14. Interval kepercayaan proporsi',
      paragraphs: [
        'Interval kepercayaan juga dapat digunakan untuk memperkirakan proporsi populasi.',
        'Misalnya, dari 200 peserta terdapat 120 peserta yang memenuhi rekomendasi aktivitas fisik.',
        'Estimasi proporsi sampel adalah 120 / 200 = 0,60 atau 60%.',
        'Dalam sampling Bernoulli independen, standard error proporsi dapat diperkirakan menggunakan √(p̂ × (1 − p̂) / n).',
        'Interval normal sederhana atau Wald interval dapat memiliki cakupan yang buruk, terutama pada sampel kecil atau proporsi yang mendekati nol atau satu.',
        'Metode seperti Wilson score interval sering menjadi pilihan yang lebih baik untuk proporsi binomial.',
        'Untuk survei kompleks, metode interval harus memperhitungkan desain dan bobot sampling.',
      ],
    },
    {
      title: '15. Interval kepercayaan untuk selisih',
      paragraphs: [
        'Interval kepercayaan dapat digunakan untuk memperkirakan selisih rata-rata atau selisih proporsi antara kelompok.',
        'Misalnya, selisih rata-rata aktivitas fisik antara dua kelompok diperkirakan sebesar 30 menit per minggu dengan 95% CI 10–50 menit.',
        'Nilai nol merupakan nilai acuan untuk ukuran efek berbentuk selisih.',
        'Interval tersebut tidak mencakup nol sehingga menunjukkan bukti terhadap hipotesis tidak adanya selisih pada pengujian dua sisi yang sesuai.',
        'Namun, peneliti tetap perlu mempertimbangkan desain, kemungkinan perancu, dan pentingnya selisih tersebut dalam konteks kesehatan.',
      ],
    },
    {
      title: '16. Interval kepercayaan untuk rasio',
      paragraphs: [
        'Ukuran asosiasi seperti Risk Ratio, Odds Ratio, Prevalence Ratio, dan Hazard Ratio juga dapat dilaporkan bersama interval kepercayaan.',
        'Untuk ukuran berbentuk rasio, nilai acuan tidak adanya asosiasi adalah 1, bukan 0.',
        'Misalnya, Odds Ratio sebesar 1,50 dengan 95% CI 1,10–2,05 menunjukkan bahwa interval tidak mencakup nilai 1.',
        'Odds Ratio sebesar 1,50 berarti odds outcome pada kelompok yang dibandingkan diperkirakan 1,5 kali odds pada kelompok acuan.',
        'Odds Ratio tidak boleh langsung ditafsirkan sebagai Risk Ratio karena odds dan probabilitas merupakan konsep yang berbeda.',
        'Interval untuk ukuran rasio sering dihitung pada skala logaritmik kemudian dikembalikan ke skala rasio sehingga batas interval dapat terlihat tidak simetris.',
      ],
    },
    {
      title: '17. Hubungan confidence interval dan p-value',
      paragraphs: [
        'Confidence interval dan p-value memberikan informasi yang berkaitan tetapi memiliki fokus berbeda.',
        'P-value membantu mengevaluasi kompatibilitas data dengan hipotesis nol dan asumsi model.',
        'Confidence interval membantu menunjukkan estimasi efek serta rentang nilai yang kompatibel dengan data dan metode.',
        'Pada uji dua sisi dengan tingkat signifikansi 0,05, interval kepercayaan 95% yang dibentuk melalui metode pengujian yang sesuai akan mengecualikan nilai hipotesis nol ketika hipotesis tersebut ditolak.',
        'Untuk selisih, nilai nol adalah 0. Untuk rasio, nilai nol asosiasi adalah 1.',
        'Interval yang mencakup nilai acuan tidak membuktikan bahwa efek tidak ada. Hasil mungkin masih kompatibel dengan efek yang penting.',
      ],
    },
    {
      title: '18. Signifikansi statistik dan relevansi praktis',
      paragraphs: [
        'Hasil yang signifikan secara statistik belum tentu memiliki dampak yang penting dalam kehidupan nyata.',
        'Misalnya, suatu intervensi meningkatkan durasi aktivitas fisik sebesar 2 menit per minggu dengan 95% CI 1–3 menit.',
        'Interval tidak mencakup nol, tetapi peningkatan tersebut mungkin terlalu kecil untuk dianggap penting dalam konteks kesehatan.',
        'Sebaliknya, estimasi peningkatan 30 menit dengan 95% CI −5 hingga 65 menit menunjukkan ketidakpastian yang besar, tetapi masih kompatibel dengan manfaat yang cukup penting.',
        'Peneliti sebaiknya mempertimbangkan besar efek, presisi, relevansi klinis, biaya, dan konteks penelitian secara bersama-sama.',
      ],
    },
    {
      title: '19. Interval kepercayaan dan nilai individu',
      paragraphs: [
        'Confidence interval mean memperkirakan ketidakpastian rata-rata populasi, bukan rentang yang berisi sebagian besar nilai individu.',
        'Misalnya, rata-rata berat badan adalah 60 kg dengan 95% CI 58–62 kg.',
        'Hal tersebut tidak berarti bahwa 95% peserta memiliki berat badan antara 58 dan 62 kg.',
        'Nilai individu mungkin tersebar jauh lebih luas daripada interval estimasi rata-rata.',
        'Prediction interval digunakan untuk memperkirakan rentang pengamatan baru berdasarkan model tertentu, sedangkan tolerance interval memiliki tujuan berbeda terkait proporsi populasi.',
        'Confidence interval, prediction interval, dan distribusi individu tidak boleh digunakan secara bergantian.',
      ],
    },
    {
      title: '20. Presisi tidak sama dengan bebas bias',
      paragraphs: [
        'Interval yang sempit menunjukkan bahwa estimasi memiliki ketidakpastian sampling yang relatif kecil menurut metode yang digunakan.',
        'Namun, interval yang sempit tidak menjamin bahwa estimasi mendekati parameter populasi sebenarnya.',
        'Misalnya, penelitian aktivitas fisik wanita lanjut usia hanya merekrut anggota klub olahraga.',
        'Jika kelompok tersebut lebih aktif daripada populasi target, estimasi rata-rata aktivitas fisik dapat terlalu tinggi.',
        'Menambah ribuan peserta dari kelompok yang sama dapat mempersempit interval tanpa menghilangkan bias seleksi.',
        'Interval kepercayaan konvensional tidak otomatis memperhitungkan seluruh sumber kesalahan sistematis.',
      ],
    },
    {
      title: '21. Membaca interval kepercayaan dalam jurnal',
      paragraphs: [
        'Identifikasi ukuran efek yang digunakan, misalnya mean difference, regression coefficient, Risk Ratio, atau Odds Ratio.',
        'Perhatikan estimasi titik, batas bawah, batas atas, dan tingkat kepercayaan.',
        'Identifikasi satuan pengukuran serta kelompok pembanding.',
        'Periksa apakah interval mencakup nilai acuan yang relevan.',
        'Evaluasi lebar interval untuk memahami presisi estimasi.',
        'Pertimbangkan apakah rentang efek tersebut memiliki arti klinis atau praktis.',
        'Periksa desain penelitian, metode penyesuaian perancu, asumsi statistik, dan keterbatasan penelitian sebelum menarik kesimpulan.',
      ],
    },
    {
      title: '22. Kesalahan umum dalam interpretasi',
      paragraphs: [
        'Kesalahan pertama adalah menganggap 95% peserta memiliki nilai yang berada di dalam confidence interval mean.',
        'Kesalahan kedua adalah menganggap parameter populasi memiliki probabilitas 95% berada dalam interval frekuentis tertentu yang sudah dihitung.',
        'Kesalahan ketiga adalah menyimpulkan tidak ada efek hanya karena interval mencakup nilai nol asosiasi.',
        'Kesalahan keempat adalah menganggap interval sempit membuktikan bahwa penelitian bebas bias.',
        'Kesalahan kelima adalah menyimpulkan bahwa dua kelompok tidak berbeda hanya karena interval kepercayaan masing-masing kelompok saling tumpang tindih.',
        'Untuk membandingkan dua kelompok, gunakan interval atau pengujian yang secara langsung mengevaluasi selisih atau rasio antara kelompok tersebut.',
      ],
    },
    {
      title: "Studi kasus tesis S2 dan pengembangan S3",
      paragraphs: [
        "Tabel 2 tesis Ivo Yuliana (2026) melaporkan mean aktivitas fisik tersesuaikan 35,4 MET·jam/hari pada non-caregiver dan 37,1 pada total caregiving ≥7 jam/minggu. Selisih estimasi adalah 1,7 MET·jam/hari. Tabel mencantumkan p tren <0,01, tetapi tidak memberikan SE atau CI untuk kontras pasangan tersebut. P tren bukan dasar untuk membangun CI 95% pasangan tanpa output model yang sesuai.",
        "Latihan hipotetis dengan dua kelompok independen: n=40 per kelompok, mean 35 dan 37, SD=4 pada keduanya, satuan MET·jam/hari. Selisih mean = 2. SE selisih = √(4²/40+4²/40)=0,894. Dengan Welch t dan df≈78, nilai kritis≈1,991 sehingga CI 95%≈[0,22; 3,78]. Ini contoh mean kasar dari data simulasi, bukan interval aktivitas fisik dalam tesis.",
        "CI ini tidak berarti 95% peserta memiliki nilai antara 0,22 dan 3,78; ia mengukur ketidakpastian kontras mean. Jika mengulang prosedur dengan asumsi tepat, sekitar 95% interval yang dibentuk akan mencakup parameter sebenarnya. CI tidak mengoreksi confounding atau bias seleksi.",
        "Pengembangan S3: minta keluaran estimasi kontras, standard error, df dan interval dari model SAS; untuk outcome biner tetapkan apakah estimand adalah risk difference, risk ratio atau OR, dan gunakan interval pada skala yang sesuai. Rujukan: WHO (2006), bab 4, hlm. 69–71; tesis, Tabel 2.",
      ],
      points: [
        "Latihan SAS: dengan dua kelompok simulasi, PROC TTEST dapat memberi CI mean difference. Untuk mean tersesuaikan, gunakan kontras/LSMEANS model yang ditetapkan.",
        "Latihan interpretasi: selisih aktual 1,7 MET·jam/hari tidak sama dengan selisih simulasi 2; jangan mengambil CI simulasi untuk hasil tesis.",
      ],
    },
  ],

  example:
    'Seorang peneliti mempelajari hubungan antara durasi caregiving dan aktivitas fisik pada wanita lanjut usia. Sebagai contoh hipotetis, analisis regresi linear menghasilkan koefisien caregiving sebesar −15 menit aktivitas fisik per minggu untuk setiap tambahan satu jam caregiving per hari, dengan standard error 5 menit. Menggunakan pendekatan normal, margin of error 95% adalah 1,96 × 5 = 9,8 menit. Interval kepercayaan menjadi −24,8 hingga −5,2 menit. Hasil tersebut menunjukkan asosiasi negatif antara durasi caregiving dan aktivitas fisik menurut model yang digunakan. Namun, peneliti tetap perlu mempertimbangkan perancu, desain penelitian, kualitas pengukuran, dan relevansi praktis sebelum menarik kesimpulan sebab-akibat.',

  takeaways: [
    'Confidence interval menyampaikan estimasi dan ketidakpastian sampling.',
    'Estimasi titik merupakan satu nilai untuk memperkirakan parameter populasi.',
    'Standard error menggambarkan variasi estimator akibat sampling.',
    'Margin of error merupakan perkalian nilai kritis dengan standard error pada interval simetris.',
    'Confidence level menggambarkan cakupan jangka panjang prosedur interval.',
    'Ukuran sampel yang lebih besar biasanya menghasilkan interval yang lebih sempit.',
    'Variasi data yang lebih besar biasanya menghasilkan interval mean yang lebih lebar.',
    'Tingkat kepercayaan yang lebih tinggi biasanya menghasilkan interval yang lebih lebar.',
    'Distribusi t dapat digunakan untuk interval mean ketika simpangan baku populasi tidak diketahui dan asumsi sesuai.',
    'Nilai acuan untuk selisih adalah 0, sedangkan nilai acuan untuk rasio adalah 1.',
    'Interval yang mencakup nilai acuan tidak membuktikan bahwa efek tidak ada.',
    'Confidence interval mean berbeda dari rentang nilai individu.',
    'Interval yang sempit tidak menjamin penelitian bebas bias.',
    'Signifikansi statistik tidak otomatis menunjukkan relevansi klinis.',
    'Interpretasi interval harus mempertimbangkan desain, asumsi, dan konteks penelitian.',
    "P-value tren tidak menentukan CI suatu kontras pasangan; gunakan estimasi dan SE kontras dari model yang sama.",
  ],

  quiz: {
    question:
      'Suatu penelitian menghasilkan estimasi rata-rata aktivitas fisik sebesar 150 menit per minggu dengan 95% CI 138–162 menit. Manakah interpretasi frekuentis yang tepat?',
    options: [
      'Sebanyak 95% peserta memiliki aktivitas fisik antara 138 dan 162 menit.',
      'Parameter populasi berubah-ubah dan memiliki peluang 95% berada dalam interval tersebut.',
      'Jika prosedur yang sama diulang berkali-kali, sekitar 95% interval yang dihasilkan akan mencakup mean populasi sebenarnya.',
      'Interval tersebut membuktikan bahwa penelitian bebas bias.',
    ],
    answer:
      'Jika prosedur yang sama diulang berkali-kali, sekitar 95% interval yang dihasilkan akan mencakup mean populasi sebenarnya.',
    explanation:
      'Confidence level merupakan sifat cakupan jangka panjang dari prosedur pembentukan interval. Parameter populasi dianggap tetap, sedangkan estimasi dan interval dapat berubah pada setiap pengambilan sampel. Interpretasi tersebut berlaku apabila asumsi metode terpenuhi.',
  },

  glossary: [
    {
      term: 'Confidence Interval (CI)',
      definition:
        'Rentang nilai yang dibentuk menggunakan prosedur statistik dengan tingkat cakupan tertentu.',
    },
    {
      term: 'Confidence Level',
      definition:
        'Tingkat cakupan jangka panjang yang ditargetkan oleh prosedur pembentukan interval.',
    },
    {
      term: 'Point Estimate',
      definition:
        'Satu nilai yang digunakan untuk memperkirakan parameter populasi.',
    },
    {
      term: 'Interval Estimate',
      definition:
        'Rentang nilai yang digunakan untuk menyampaikan ketidakpastian estimasi parameter.',
    },
    {
      term: 'Lower Confidence Limit',
      definition:
        'Batas bawah interval kepercayaan.',
    },
    {
      term: 'Upper Confidence Limit',
      definition:
        'Batas atas interval kepercayaan.',
    },
    {
      term: 'Margin of Error',
      definition:
        'Jarak antara estimasi titik dan batas interval pada metode interval simetris.',
    },
    {
      term: 'Critical Value',
      definition:
        'Nilai dari distribusi statistik yang digunakan untuk menentukan batas interval atau pengujian.',
    },
    {
      term: 'Standard Error',
      definition:
        'Simpangan baku distribusi sampling suatu estimator.',
    },
    {
      term: 'Coverage Probability',
      definition:
        'Probabilitas suatu prosedur interval mencakup parameter sebenarnya dalam pengambilan sampel berulang.',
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
      term: 'Null Value',
      definition:
        'Nilai acuan yang mewakili hipotesis nol, misalnya 0 untuk selisih atau 1 untuk rasio.',
    },
    {
      term: 'Effect Size',
      definition:
        'Ukuran numerik yang menggambarkan besar perbedaan atau asosiasi.',
    },
    {
      term: 'Statistical Significance',
      definition:
        'Hasil pengujian yang memenuhi kriteria penolakan hipotesis nol berdasarkan metode dan tingkat signifikansi tertentu.',
    },
    {
      term: 'Clinical Significance',
      definition:
        'Tingkat pentingnya suatu efek dalam konteks kesehatan atau praktik klinis.',
    },
    {
      term: 'Student’s t-distribution',
      definition:
        'Distribusi probabilitas yang digunakan dalam berbagai prosedur inferensi, termasuk estimasi mean dengan varians populasi yang tidak diketahui.',
    },
    {
      term: 'Prediction Interval',
      definition:
        'Interval yang dibentuk untuk memperkirakan nilai pengamatan baru berdasarkan model tertentu.',
    },
    {
      term: 'Credible Interval',
      definition:
        'Rentang parameter dengan probabilitas posterior tertentu dalam kerangka Bayesian.',
    },
    {
      term: 'Wilson Score Interval',
      definition:
        'Metode pembentukan interval kepercayaan untuk proporsi binomial berdasarkan inversi score test.',
    },
  ],
}

export default lesson
