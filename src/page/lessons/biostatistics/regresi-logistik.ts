import type { StudyLesson } from '../lessonTypes'

const lesson: StudyLesson = {
    topic: 'Regresi Logistik',
    englishTitle: 'Logistic Regression',
    introduction:
      'Regresi logistik digunakan ketika outcome bersifat biner, misalnya terjadi/tidak terjadi. Model menghubungkan prediktor dengan log-odds outcome; eksponensial koefisien sering ditafsirkan sebagai odds ratio bersyarat pada prediktor lain dalam model.',
    objectives: [
      'Menjelaskan kapan regresi logistik digunakan.',
      'Menafsirkan koefisien dan odds ratio dengan hati-hati.',
      'Mengenali asumsi, ukuran sampel, dan evaluasi model.',
    ],
    analogy:
      'Regresi logistik seperti mengatur penggeser peluang dari 0 sampai 1. Prediktor menggeser peluang outcome, tetapi model bekerja pada skala log-odds agar prediksi tetap berada di rentang probabilitas yang mungkin.',
    map: ['Outcome biner', 'Modelkan log-odds', 'Ubah koefisien menjadi OR', 'Nilai probabilitas dan kecocokan'],
    formula: 'log[p/(1 − p)] = β₀ + β₁X₁ + … + βₖXₖ',
    sections: [
      {
        title: 'Dari probabilitas ke log-odds',
        paragraphs: [
          'Probabilitas p berada antara 0 dan 1. Odds adalah p/(1−p), sedangkan logit adalah log dari odds. Regresi logistik memodelkan logit sebagai kombinasi linear prediktor, kemudian mengubah hasilnya kembali menjadi probabilitas.',
          'Koefisien β menyatakan perubahan log-odds per unit prediktor. Eksponensialnya, exp(β), adalah odds ratio untuk kenaikan satu unit prediktor, dengan prediktor lain tetap dalam model.',
        ],
      },
      {
        title: 'Odds ratio bukan risk ratio',
        paragraphs: [
          'Odds ratio membandingkan odds, bukan probabilitas atau risiko secara langsung. Bila outcome umum, OR dapat tampak lebih jauh dari 1 daripada risk ratio. Untuk outcome langka, OR dapat mendekati risk ratio dalam kondisi tertentu.',
          'Karena itu, komunikasikan hasil dalam bahasa yang tidak menyamakan odds dan risiko. Prediksi probabilitas atau perbedaan risiko dapat lebih mudah dipahami, tetapi memerlukan perhitungan dan asumsi yang tepat.',
        ],
      },
      {
        title: 'Kecocokan dan keterbatasan',
        paragraphs: [
          'Model membutuhkan definisi outcome yang jelas, pengamatan independen sesuai rancangan, hubungan logit yang sesuai untuk prediktor kontinu, serta jumlah informasi yang memadai. Pemisahan sempurna, data jarang, multikolinearitas, dan overfitting dapat membuat estimasi tidak stabil.',
          'Evaluasi model dapat mencakup kalibrasi, diskriminasi, pemeriksaan observasi berpengaruh, dan validasi pada data lain. Akurasi tinggi pada data pelatihan tidak selalu berarti model berguna di populasi baru.',
        ],
      },
    ],
    example:
      'Jika exp(β)=1,5 untuk satu kenaikan unit skor, odds outcome diperkirakan 1,5 kali pada kenaikan itu, dengan variabel lain tetap. Itu bukan berarti probabilitas bertambah 50 poin persentase; perubahan probabilitas bergantung pada probabilitas awal.',
    takeaways: [
      'Regresi logistik digunakan untuk outcome biner dan memodelkan log-odds.',
      'exp(β) menghasilkan odds ratio, bukan langsung risk ratio atau perubahan persen probabilitas.',
      'Periksa kestabilan, kalibrasi, dan keterterapan model.',
    ],
    quiz: {
      question: 'Dalam regresi logistik, exp(β) biasanya ditafsirkan sebagai...',
      options: ['Odds ratio untuk perubahan satu unit prediktor', 'Selisih mean outcome kontinu', 'Simpangan baku outcome'],
      answer: 'Odds ratio untuk perubahan satu unit prediktor',
      explanation: 'Eksponensial koefisien logistik memberikan odds ratio bersyarat pada variabel lain dalam model.',
    },
    glossary: [
      { term: 'Odds', definition: 'Rasio probabilitas kejadian terhadap probabilitas tidak terjadinya kejadian.' },
      { term: 'Kalibrasi', definition: 'Kesesuaian antara probabilitas yang diprediksi model dan frekuensi yang diamati.' },
    ],
  }

export default lesson
