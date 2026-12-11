import type { StudyLesson } from '../lessonTypes'

const lesson: StudyLesson = {
    topic: 'Distribusi Sampling',
    englishTitle: 'Sampling Distribution',
    introduction:
      'Distribusi sampling adalah distribusi suatu statistik—misalnya mean atau proporsi—yang akan terbentuk jika pengambilan sampel diulang berkali-kali dengan cara yang sama. Distribusi ini menjelaskan mengapa statistik dari sampel berubah-ubah dan menjadi dasar standard error serta interval kepercayaan.',
    objectives: [
      'Membedakan distribusi data individu dari distribusi sampling statistik.',
      'Menjelaskan pengaruh ukuran sampel pada variasi statistik.',
      'Memahami peran Teorema Limit Pusat secara dasar.',
    ],
    analogy:
      'Bayangkan mengambil banyak sendok sup dari panci yang sama. Tiap sendok mungkin memiliki rasa sedikit berbeda, tetapi rata-rata rasa dari banyak pengambilan akan membentuk pola. Distribusi rata-rata antar-sampel itulah distribusi sampling—bukan distribusi rasa tiap tetes sup.',
    map: ['Populasi', 'Ambil sampel berulang', 'Hitung statistik tiap sampel', 'Bentuk distribusi statistik'],
    sections: [
      {
        title: 'Tiga distribusi yang perlu dibedakan',
        paragraphs: [
          'Distribusi populasi adalah pola nilai seluruh populasi. Distribusi sampel adalah nilai individu dalam satu sampel yang terkumpul. Distribusi sampling adalah pola statistik—misalnya mean—dari banyak sampel yang mungkin diambil dari populasi.',
          'Ketiganya menjawab pertanyaan berbeda. Histogram usia pada peserta menunjukkan distribusi sampel; distribusi mean dari pengambilan berulang menjelaskan ketidakpastian mean sampel.',
        ],
      },
      {
        title: 'Teorema Limit Pusat',
        paragraphs: [
          'Dalam kondisi tertentu, distribusi sampling mean menjadi mendekati normal saat ukuran sampel bertambah, meskipun distribusi populasi tidak normal. Kecepatan pendekatan bergantung pada bentuk populasi, pencilan, independensi, dan desain sampling.',
          'Teorema ini tidak menyatakan data mentah otomatis normal ketika n besar. Ia menjelaskan perilaku statistik sampling, dengan asumsi yang perlu dipertimbangkan.',
        ],
      },
      {
        title: 'Ukuran sampel dan ketidakpastian',
        paragraphs: [
          'Untuk sampel acak independen, distribusi sampling mean berpusat pada mean populasi dan standard error mean biasanya σ/√n. Ketika n meningkat, variasi antar-mean sampel mengecil, sehingga estimasi lebih presisi.',
          'Bias seleksi, kesalahan pengukuran, atau desain klaster tidak otomatis menghilang karena ukuran sampel membesar. Presisi yang tinggi tidak menjamin estimasi tidak bias.',
        ],
      },
    ],
    example:
      'Ambil banyak sampel acak berukuran sama dari satu populasi, lalu hitung mean tiap sampel. Mean sampel akan berbeda sedikit, tetapi kumpulan mean itu membentuk distribusi sampling. Inilah dasar memahami mengapa interval kepercayaan berubah antar penelitian.',
    takeaways: [
      'Distribusi sampling adalah distribusi statistik dari sampel berulang, bukan data individu.',
      'Teorema Limit Pusat membahas bentuk distribusi sampling dalam kondisi tertentu.',
      'Sampel lebih besar biasanya memperkecil variasi sampling, bukan otomatis bias.',
    ],
    quiz: {
      question: 'Distribusi sampling mean menggambarkan...',
      options: ['Pola mean dari banyak sampel yang mungkin', 'Pola seluruh nilai individu di satu sampel saja', 'Pola kesalahan pencatatan saja'],
      answer: 'Pola mean dari banyak sampel yang mungkin',
      explanation: 'Distribusi sampling adalah distribusi statistik yang diperoleh dari pengambilan sampel berulang dengan prosedur yang sama.',
    },
    glossary: [
      { term: 'Distribusi sampling', definition: 'Distribusi statistik dari semua sampel berulang yang mungkin diambil dengan prosedur tertentu.' },
      { term: 'Teorema Limit Pusat', definition: 'Hasil teoretis tentang pendekatan distribusi sampling statistik tertentu ke distribusi normal dalam kondisi tertentu.' },
    ],
  }

export default lesson
