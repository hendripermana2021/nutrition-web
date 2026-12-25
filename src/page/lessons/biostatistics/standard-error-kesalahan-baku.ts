import type { StudyLesson } from '../lessonTypes'

// Pengayaan: Ivo Yuliana (2026), Associations of Caregiving Time with Dietary Habits and Lifestyles Among Japanese Adults, tesis S2 Ehime University.
// Angka yang eksplisit dirujuk ke tabel tesis berasal dari dokumen; seluruh data latihan dan usulan S3 bukan hasil penelitian asli.

const lesson: StudyLesson = {
  topic: 'Standard Error (Kesalahan Baku)',
  englishTitle: 'Standard Error',

  introduction:
    'Standard error (SE) adalah ukuran yang menunjukkan seberapa besar rata-rata atau hasil estimasi penelitian dapat berubah jika kita mengambil sampel yang berbeda dari populasi yang sama. Semakin kecil SE, semakin stabil dan presisi hasil estimasi kita. Berbeda dengan simpangan baku (SD), SE tidak mengukur perbedaan antarindividu, tetapi variasi hasil estimasi antarsampel.',

  objectives: [
    'Memahami pengertian dan fungsi standard error.',
    'Membedakan standard error (SE) dan standard deviation (SD).',
    'Menghitung standard error untuk mean dan proporsi.',
    'Memahami hubungan ukuran sampel dengan presisi penelitian.',
    'Memahami penggunaan dan keterbatasan standard error.',
    "Membedakan SE mean mentah, SE selisih mean, dan SE kontras ANCOVA.",
  ],

  analogy:
    "Jika beberapa kali mengambil sampel dari satu keranjang, rata-rata sampelnya dapat berubah. SD menggambarkan variasi isi keranjang; SE menggambarkan ketidakpastian statistik, misalnya mean dari sampel berulang.",

  map: [
    'Tentukan populasi',
    'Ambil sampel',
    'Hitung rata-rata dan SD',
    'Hitung standard error',
    'Nilai presisi estimasi',
    'Gunakan dalam interval kepercayaan',
  ],

  formula:
    'SE(mean) = s ÷ √n | SE(proporsi) ≈ √[p̂(1 − p̂) ÷ n]',

  sections: [
    {
      title: '1. Mengapa Standard Error Dibutuhkan?',
      paragraphs: [
        'Dalam penelitian, kita sering tidak dapat mengukur seluruh populasi karena keterbatasan waktu, biaya, dan tenaga. Oleh karena itu, kita mengambil sebagian anggota populasi yang disebut sampel.',

        'Misalnya, kita ingin mengetahui rata-rata konsumsi protein dari 10.000 wanita lanjut usia. Kita mengambil sampel 100 orang dan mendapatkan rata-rata 60 gram per hari. Jika mengambil 100 orang lainnya, hasilnya mungkin menjadi 58 atau 62 gram.',

        'Perbedaan rata-rata tersebut merupakan variasi sampling. Standard error membantu memperkirakan seberapa besar variasi rata-rata yang dapat terjadi apabila pengambilan sampel diulang.',
      ],
    },
    {
      title: '2. Perbedaan Standard Deviation dan Standard Error',
      paragraphs: [
        'Standard deviation (SD) atau simpangan baku menunjukkan seberapa berbeda nilai setiap individu dari rata-rata kelompoknya.',

        'Standard error (SE) menunjukkan seberapa bervariasi hasil estimasi, seperti rata-rata, apabila penelitian dilakukan berulang kali dengan sampel yang berbeda.',

        'Contohnya, konsumsi protein setiap orang mungkin sangat berbeda sehingga SD besar. Namun, jika jumlah sampel cukup banyak, rata-rata konsumsi protein dapat diperkirakan dengan SE yang kecil.',

        'Singkatnya, SD menjawab seberapa beragam individu, sedangkan SE menjawab seberapa stabil estimasi penelitian.',
      ],
    },
    {
      title: '3. Cara Menghitung Standard Error',
      paragraphs: [
        'Untuk menghitung SE rata-rata, gunakan rumus SE = s ÷ √n. Huruf s adalah simpangan baku sampel, sedangkan n adalah jumlah pengamatan.',

        'Misalnya, SD konsumsi protein adalah 20 gram dan jumlah sampel 100 orang. Akar dari 100 adalah 10, sehingga SE = 20 ÷ 10 = 2 gram.',

        'Untuk data berbentuk proporsi, seperti persentase lansia yang mengalami anemia, SE dapat diperkirakan menggunakan rumus √[p̂(1 − p̂) ÷ n]. Nilai p̂ adalah proporsi sampel dalam bentuk desimal, misalnya 30% ditulis 0,30.',

        'Rumus sederhana ini digunakan untuk pengamatan independen dengan asumsi sampling yang sesuai. Penelitian dengan data berkelompok atau pengukuran berulang membutuhkan metode yang berbeda.',
      ],
    },
    {
      title: '4. Pengaruh Jumlah Sampel terhadap SE',
      paragraphs: [
        'Semakin banyak sampel yang diambil, semakin kecil standard error jika tingkat variasi data tetap sama.',

        'Jika SD adalah 20 gram, sampel 25 orang menghasilkan SE sebesar 4 gram. Sampel 100 orang menghasilkan SE sebesar 2 gram, sedangkan sampel 400 orang menghasilkan SE sebesar 1 gram.',

        'Karena jumlah sampel berada di dalam akar kuadrat, untuk mengurangi SE menjadi setengahnya, jumlah sampel perlu ditingkatkan menjadi empat kali lipat.',

        'Namun, menambah jumlah sampel tidak otomatis membuat simpangan baku individu menjadi lebih kecil.',
      ],
    },
    {
      title: '5. Hubungan SE dengan Confidence Interval',
      paragraphs: [
        'Standard error digunakan untuk menghitung confidence interval (CI) atau interval kepercayaan, yaitu rentang estimasi yang membantu menggambarkan ketidakpastian terhadap nilai populasi.',

        'Untuk sampel yang cukup besar dan asumsi statistik yang sesuai, interval kepercayaan 95% dapat diperkirakan dengan rumus mean ± 1,96 × SE.',

        'Jika rata-rata konsumsi protein adalah 60 gram dan SE adalah 2 gram, interval kepercayaan 95% diperkirakan sebesar 56,08 hingga 63,92 gram.',

        'Semakin kecil SE, semakin sempit interval kepercayaan jika faktor lainnya tetap. Artinya, estimasi menjadi lebih presisi. Interval ini bukan rentang konsumsi protein seluruh individu.',
      ],
    },
    {
      title: '6. Standard Error Kecil Belum Tentu Bebas Bias',
      paragraphs: [
        'Standard error yang kecil menunjukkan bahwa estimasi memiliki ketidakpastian sampling yang kecil, tetapi tidak menjamin bahwa hasil penelitian mendekati nilai populasi yang sebenarnya.',

        'Bayangkan sebuah timbangan yang selalu menambahkan berat sebesar 5 kilogram. Walaupun hasil pengukurannya konsisten, hasil tersebut tetap salah karena terdapat kesalahan sistematis.',

        'Begitu juga dalam penelitian. Sampel yang besar tidak dapat otomatis memperbaiki bias seleksi, kesalahan alat ukur, atau metode pengumpulan data yang buruk.',
      ],
    },
    {
      title: "Studi kasus tesis S2 dan pengembangan S3",
      paragraphs: [
        "Tabel 1 tesis Ivo Yuliana (2026) mencantumkan 460, 22, 32 peserta dalam kategori total caregiving pada Studi 1; Tabel 2 melaporkan mean aktivitas fisik tersesuaikan 35,4; 34,9; 37,1 MET·jam/hari. Tidak ada SD individual atau SE kontras tersebut pada tabel. SE dari estimasi tersesuaikan bergantung pada model dan matriks kovarians, bukan langsung jumlah peserta atau p tren.",
        "Contoh simulasi: SD=4 MET·jam/hari dan n=40 pada setiap dua kelompok independen. SE satu mean = 4/√40≈0,632 MET·jam/hari; SE selisih dua mean independen = √(4²/40+4²/40)=√0,8≈0,894 MET·jam/hari. Jangan menjumlahkan SE secara langsung. Untuk selisih mean simulasi 2, Welch CI 95%≈[0,22;3,78] dengan df 78. Ini bukan SE/CI dalam tesis.",
        "Jika n=16 dan n=64 dengan SD=4 dalam model sampling sederhana, SE masing-masing 1 dan 0,5. Namun data berklaster, pengukuran berulang, bobot sampling atau varian tidak konstan membutuhkan SE yang sesuai desain. Pada S3, minta SE dari model kontras, catat unit analisis, dan tentukan interval yang relevan.",
        "Rujukan: WHO (2006), bab 4, hlm. 68–71; tesis, Statistical analysis, Tabel 1–2. Metode SE untuk kontras dan desain kompleks merupakan pengayaan.",
      ],
      points: [
        "Latihan hitung: mengapa SE selisih lebih besar dari SE satu mean pada data simulasi independen?",
        "Latihan SAS: PROC MEANS untuk SE mean kasar, PROC TTEST untuk SE selisih, serta output kontras/LSMEANS pada model ANCOVA simulasi.",
      ],
    },
  ],

  example:
    'Dalam contoh hipotetis, seorang peneliti ingin mengetahui rata-rata konsumsi protein wanita lanjut usia. Dari 100 responden, diperoleh mean sebesar 60 gram/hari dan SD sebesar 20 gram/hari. Standard error adalah 20 ÷ √100 = 2 gram/hari. Jika jumlah responden meningkat menjadi 400 dengan SD yang sama, SE menjadi 20 ÷ √400 = 1 gram/hari. Estimasi rata-rata menjadi lebih presisi meskipun variasi konsumsi protein antarindividu tetap sama.',

  takeaways: [
    'SD mengukur variasi antarindividu, sedangkan SE mengukur variasi estimasi antarsampel.',
    'Rumus SE rata-rata sederhana adalah SD dibagi akar jumlah sampel.',
    'Semakin besar jumlah sampel, biasanya semakin kecil SE.',
    'Untuk mengurangi SE menjadi setengah, diperlukan empat kali jumlah sampel jika SD tetap.',
    'SE digunakan dalam confidence interval dan pengujian hipotesis.',
    'SE kecil menunjukkan presisi yang baik, tetapi tidak menjamin penelitian bebas bias.',
    "SE menggambarkan ketidakpastian estimasi yang spesifik; gunakan SE dari model dan kontras yang benar.",
  ],

  quiz: {
    question:
      'Sebuah penelitian memiliki SD sebesar 20 gram dan jumlah sampel 100 orang. Jika jumlah sampel ditingkatkan menjadi 400 orang dengan SD yang sama, berapakah standard error yang baru?',

    options: [
      '4 gram',
      '2 gram',
      '1 gram',
      '0,5 gram',
    ],

    answer: '1 gram',

    explanation:
      'SE = SD ÷ √n. Karena akar dari 400 adalah 20, maka SE = 20 ÷ 20 = 1 gram. Jumlah sampel meningkat empat kali sehingga standard error menjadi setengah dari sebelumnya.',
  },

  glossary: [
    {
      term: 'Standard Error (SE)',
      definition:
        'Ukuran variasi suatu estimasi jika pengambilan sampel diulang.',
    },
    {
      term: 'Standard Deviation (SD)',
      definition:
        'Ukuran seberapa tersebar nilai individu dari rata-ratanya.',
    },
    {
      term: 'Sampling Variability',
      definition:
        'Perbedaan hasil estimasi yang muncul karena penggunaan sampel yang berbeda.',
    },
    {
      term: 'Sample Size (n)',
      definition:
        'Jumlah pengamatan atau anggota sampel dalam penelitian.',
    },
    {
      term: 'Presisi',
      definition:
        'Tingkat kecilnya ketidakpastian suatu estimasi.',
    },
    {
      term: 'Akurasi',
      definition:
        'Tingkat kedekatan hasil estimasi dengan nilai yang sebenarnya.',
    },
    {
      term: 'Confidence Interval',
      definition:
        'Rentang estimasi yang dihitung menggunakan metode dengan tingkat cakupan tertentu.',
    },
  ],
}

export default lesson