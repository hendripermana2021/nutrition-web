import type { StudyLesson } from '../lessonTypes'

const lesson: StudyLesson = {
    topic: 'Interval Kepercayaan',
    englishTitle: 'Confidence Intervals',
    introduction:
      'Interval kepercayaan menyajikan estimasi titik bersama rentang nilai yang kompatibel dengan data dan metode statistik pada tingkat kepercayaan tertentu. Interval menunjukkan presisi dan ketidakpastian, sehingga biasanya lebih informatif daripada hanya melaporkan satu angka atau nilai-p.',
    objectives: [
      'Menafsirkan interval kepercayaan secara tepat.',
      'Menjelaskan faktor yang membuat interval lebih lebar atau sempit.',
      'Membedakan interval kepercayaan dari rentang data individu.',
    ],
    analogy:
      'Estimasi titik seperti menebak lokasi harta karun pada peta; interval kepercayaan menggambarkan zona ketidakpastian menurut metode dan data. Zona yang lebih sempit berarti estimasi lebih presisi, tetapi peta tetap dapat meleset bila ada bias atau asumsi salah.',
    map: ['Estimasi titik', 'Standard error', 'Tingkat kepercayaan', 'Tafsir rentang dan relevansi'],
    formula: 'Bentuk umum: estimasi ± nilai kritis × standard error',
    sections: [
      {
        title: 'Apa makna interval 95%?',
        paragraphs: [
          'Dalam penafsiran frekuentis, jika prosedur pengambilan sampel dan perhitungan yang sama diulang berkali-kali, sekitar 95% interval yang dibentuk dengan prosedur tersebut akan mencakup parameter tetap yang sebenarnya—dengan asumsi model terpenuhi.',
          'Setelah satu interval dihitung, penafsiran klasik tidak menyatakan ada probabilitas 95% bahwa parameter tetap berada di interval khusus itu. Untuk interpretasi probabilistik parameter setelah data diamati, diperlukan kerangka Bayesian dan asumsi prior.',
        ],
      },
      {
        title: 'Apa yang memengaruhi lebar interval?',
        paragraphs: [
          'Interval biasanya lebih lebar jika data lebih bervariasi atau tingkat kepercayaan lebih tinggi, dan lebih sempit jika ukuran sampel bertambah. Desain, distribusi, metode analisis, serta data hilang juga memengaruhi lebar dan validitas.',
          'Interval sempit menunjukkan presisi, bukan otomatis kebenaran. Bias sistematis dapat menghasilkan interval sempit yang tetap berpusat jauh dari nilai sebenarnya.',
        ],
      },
      {
        title: 'Makna statistik dan makna praktis',
        paragraphs: [
          'Periksa apakah interval mencakup nilai acuan yang relevan—misalnya selisih nol atau rasio satu—sesuai ukuran efek. Namun, jangan berhenti di sana: nilai efek yang mungkin masih kompatibel dengan data dapat memiliki arti klinis yang berbeda.',
          'Interval kepercayaan tidak mengukur semua ketidakpastian, seperti bias, kesalahan definisi, atau keterterapan ke populasi lain. Sajikan estimasi, satuan, populasi, dan metode secara jelas.',
        ],
      },
    ],
    example:
      'Misalkan selisih rerata tekanan darah antara dua kelompok diperkirakan 4 mmHg dengan interval kepercayaan 95% dari 1 sampai 7 mmHg. Data kompatibel dengan berbagai selisih positif dalam rentang itu menurut metode yang digunakan; relevansi klinis perlu ditafsirkan terpisah.',
    takeaways: [
      'Interval kepercayaan menyampaikan estimasi sekaligus presisi.',
      'Interval 95% adalah sifat prosedur berulang dalam kerangka frekuentis.',
      'Interval sempit tidak menghapus bias; nilai praktis tetap perlu dinilai.',
    ],
    quiz: {
      question: 'Apa penafsiran frekuentis yang tepat untuk interval kepercayaan 95%?',
      options: ['Sekitar 95% interval dari pengulangan prosedur yang sama akan mencakup parameter tetap', 'Ada peluang 95% parameter berubah-ubah berada pada interval yang sudah dihitung', '95% peserta memiliki nilai di dalam interval mean'],
      answer: 'Sekitar 95% interval dari pengulangan prosedur yang sama akan mencakup parameter tetap',
      explanation: 'Tingkat kepercayaan merujuk pada cakupan jangka panjang prosedur, bukan proporsi peserta atau probabilitas parameter tetap setelah interval tertentu diamati.',
    },
    glossary: [
      { term: 'Estimasi titik', definition: 'Satu nilai sampel yang digunakan untuk memperkirakan parameter populasi.' },
      { term: 'Interval kepercayaan', definition: 'Rentang estimasi yang dibentuk dengan prosedur dan tingkat cakupan tertentu.' },
    ],
  }

export default lesson
