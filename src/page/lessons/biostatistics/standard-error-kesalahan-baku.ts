import type { StudyLesson } from '../lessonTypes'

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
  ],

  analogy:
    'Bayangkan sebuah panci besar berisi sup. Kamu ingin mengetahui rasa asin seluruh sup tanpa menghabiskannya. Kamu mengambil beberapa sendok untuk mencicipinya. Jika hanya mencicipi satu sendok, hasilnya mungkin berbeda dengan sendok lainnya. Jika mengambil lebih banyak sendok secara acak, rata-rata hasil cicipan biasanya lebih stabil. Standard error menggambarkan seberapa besar rata-rata hasil cicipan dapat berubah jika proses tersebut diulang.',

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
  ],

  example:
    'Seorang peneliti ingin mengetahui rata-rata konsumsi protein wanita lanjut usia. Dari 100 responden, diperoleh mean sebesar 60 gram/hari dan SD sebesar 20 gram/hari. Standard error adalah 20 ÷ √100 = 2 gram/hari. Jika jumlah responden meningkat menjadi 400 dengan SD yang sama, SE menjadi 20 ÷ √400 = 1 gram/hari. Estimasi rata-rata menjadi lebih presisi meskipun variasi konsumsi protein antarindividu tetap sama.',

  takeaways: [
    'SD mengukur variasi antarindividu, sedangkan SE mengukur variasi estimasi antarsampel.',
    'Rumus SE rata-rata sederhana adalah SD dibagi akar jumlah sampel.',
    'Semakin besar jumlah sampel, biasanya semakin kecil SE.',
    'Untuk mengurangi SE menjadi setengah, diperlukan empat kali jumlah sampel jika SD tetap.',
    'SE digunakan dalam confidence interval dan pengujian hipotesis.',
    'SE kecil menunjukkan presisi yang baik, tetapi tidak menjamin penelitian bebas bias.',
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