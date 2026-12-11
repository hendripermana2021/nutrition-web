import type { StudyLesson } from '../lessonTypes'

const lesson: StudyLesson = {
    topic: 'Probabilitas',
    englishTitle: 'Probability',
    introduction:
      'Probabilitas menyatakan seberapa mungkin suatu kejadian terjadi, dengan nilai dari 0 sampai 1 (atau 0% sampai 100%). Dalam kesehatan, probabilitas digunakan untuk memahami risiko, hasil tes, variasi acak, dan dasar berbagai metode statistik.',
    objectives: [
      'Menafsirkan probabilitas sebagai ukuran kemungkinan.',
      'Membedakan probabilitas gabungan, bersyarat, dan kejadian independen.',
      'Memahami bahwa risiko individu tidak selalu sama dengan frekuensi populasi.',
    ],
    analogy:
      'Probabilitas seperti ramalan peluang hujan. Peluang 30% tidak berarti hujan turun tepat 30% dari satu hari; artinya, dalam kondisi sebanding dan banyak pengulangan, kejadian hujan diperkirakan terjadi pada sekitar 30% kesempatan.',
    map: ['Definisikan kejadian', 'Tentukan ruang kemungkinan', 'Hitung/estimasi peluang', 'Tafsirkan bersyarat dan independen'],
    formula: 'P(A) = peluang kejadian A  |  P(A | B) = peluang A jika B diketahui',
    sections: [
      {
        title: 'Probabilitas dasar',
        paragraphs: [
          'Probabilitas 0 berarti kejadian mustahil menurut model; probabilitas 1 berarti pasti menurut model. Probabilitas dapat diturunkan dari asumsi teoretis atau diperkirakan dari data. Estimasi dari data memiliki ketidakpastian.',
          'Pastikan kejadian dan populasi didefinisikan. “Risiko penyakit” tidak bermakna tanpa menyebut kelompok, periode, dan definisi penyakit.',
        ],
      },
      {
        title: 'Probabilitas bersyarat',
        paragraphs: [
          'P(A|B) berarti peluang A ketika informasi bahwa B terjadi sudah diketahui. Dalam diagnostik, misalnya, peluang penyakit setelah hasil tes positif bergantung pada sensitivitas, spesifisitas, serta seberapa umum penyakit pada populasi yang diperiksa.',
          'Probabilitas hasil tes positif tidak otomatis sama dengan probabilitas seseorang benar-benar memiliki penyakit. Base rate atau prevalensi awal turut memengaruhi interpretasi.',
        ],
      },
      {
        title: 'Kejadian independen dan saling eksklusif',
        paragraphs: [
          'Dua kejadian independen bila mengetahui satu kejadian tidak mengubah probabilitas kejadian lain, berdasarkan model yang digunakan. Kejadian saling eksklusif tidak dapat terjadi bersamaan dalam percobaan yang sama; dua kejadian saling eksklusif dengan peluang positif biasanya tidak independen.',
          'Asumsi independensi penting dalam banyak rumus dan model. Data berulang dari orang yang sama atau pasien dalam klinik yang sama sering tidak independen dan memerlukan pendekatan yang mempertimbangkan pengelompokan.',
        ],
      },
    ],
    example:
      'Jika 10 dari 100 peserta pada suatu kelompok mengalami efek samping selama 1 bulan, proporsi yang diamati adalah 10%. Ini menggambarkan kelompok dan periode itu; bukan jaminan bahwa risiko setiap orang tepat 10% atau bahwa angka itu berlaku pada semua populasi.',
    takeaways: [
      'Probabilitas berkisar 0–1 dan selalu merujuk pada kejadian serta kondisi tertentu.',
      'Peluang bersyarat memperbarui informasi setelah suatu kondisi diketahui.',
      'Asumsi independensi perlu diperiksa pada data kesehatan.',
    ],
    quiz: {
      question: 'Apa arti P(A | B)?',
      options: ['Peluang A ketika B diketahui terjadi', 'Peluang A dan B selalu tidak berkaitan', 'Peluang B mustahil terjadi'],
      answer: 'Peluang A ketika B diketahui terjadi',
      explanation: 'Notasi tersebut menyatakan probabilitas bersyarat, yaitu peluang A dalam kondisi B telah diketahui.',
    },
    glossary: [
      { term: 'Probabilitas bersyarat', definition: 'Peluang suatu kejadian dengan informasi atau kondisi lain diketahui.' },
      { term: 'Independensi', definition: 'Keadaan ketika mengetahui satu kejadian tidak mengubah peluang kejadian lainnya dalam model.' },
    ],
  }

export default lesson
