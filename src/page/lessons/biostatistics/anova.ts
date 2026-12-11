import type { StudyLesson } from '../lessonTypes'

const lesson: StudyLesson = {
    topic: 'ANOVA',
    englishTitle: 'ANOVA',
    introduction:
      'ANOVA (analysis of variance) menilai apakah terdapat bukti perbedaan mean di antara beberapa kelompok. Uji F membandingkan variasi antar-kelompok dengan variasi dalam kelompok. Hasil signifikan menunjukkan setidaknya ada perbedaan, tetapi tidak langsung memberi tahu pasangan kelompok mana yang berbeda.',
    objectives: [
      'Menjelaskan tujuan ANOVA dan makna statistik F.',
      'Memahami asumsi umum dan alternatif saat asumsi terganggu.',
      'Mengetahui mengapa analisis lanjutan perlu direncanakan.',
    ],
    analogy:
      'Bayangkan tiga kelas dengan nilai yang bervariasi. ANOVA menilai apakah jarak rata-rata antar kelas cukup besar dibanding variasi nilai di dalam tiap kelas. Jika uji keseluruhan memberi sinyal, kita masih perlu pemeriksaan lanjutan untuk mengetahui kelas mana yang berbeda.',
    map: ['Bandingkan beberapa mean', 'Uji variasi antar/dalam', 'Nilai uji F', 'Lakukan perbandingan lanjutan bila sesuai'],
    formula: 'F = variasi antar-kelompok ÷ variasi dalam-kelompok (dalam bentuk mean square)',
    sections: [
      {
        title: 'Apa yang dijawab ANOVA?',
        paragraphs: [
          'ANOVA satu arah membandingkan mean outcome numerik pada tiga atau lebih kelompok independen menurut satu faktor. Model lain dapat memasukkan beberapa faktor, interaksi, pengukuran berulang, atau kovariat sesuai rancangan.',
          'Hipotesis nol global menyatakan semua mean kelompok sama. Statistik F yang besar relatif terhadap variasi dalam kelompok menunjukkan data kurang sesuai dengan hipotesis tersebut, di bawah asumsi model.',
        ],
      },
      {
        title: 'Asumsi dan alternatif',
        paragraphs: [
          'Asumsi umum meliputi independensi pengamatan, residual yang cukup sesuai dengan model, dan homogenitas varians untuk ANOVA klasik. Desain berpasangan atau berulang memerlukan bentuk ANOVA/model yang sesuai.',
          'Jika varians berbeda, ANOVA Welch dapat dipertimbangkan untuk desain satu arah independen. Jika data ordinal atau sangat menyimpang, metode alternatif mungkin lebih cocok. Pemeriksaan grafik dan desain lebih penting daripada sekadar menjalankan uji otomatis.',
        ],
      },
      {
        title: 'Uji lanjutan dan ukuran efek',
        paragraphs: [
          'Hasil global yang signifikan tidak menunjukkan pasangan mana berbeda. Perbandingan post hoc atau kontras terencana digunakan sesuai pertanyaan dengan pengendalian pengujian berganda bila diperlukan.',
          'Laporkan mean dan sebaran tiap kelompok, interval atau ukuran efek seperti eta-squared/omega-squared yang sesuai, serta metode lanjutan. Jangan menyimpulkan bahwa semua kelompok berbeda hanya dari satu F signifikan.',
        ],
      },
    ],
    example:
      'Peneliti membandingkan rerata skor tidur pada tiga jenis jadwal kerja. ANOVA menguji hipotesis bahwa ketiga mean sama. Jika hasil menunjukkan perbedaan, perbandingan lanjutan yang direncanakan membantu menilai jadwal mana yang berbeda.',
    takeaways: [
      'ANOVA menguji perbedaan mean global pada beberapa kelompok.',
      'F signifikan berarti setidaknya satu mean berbeda, bukan semua pasangan.',
      'Periksa desain/asumsi dan gunakan perbandingan lanjutan yang sesuai.',
    ],
    quiz: {
      question: 'Jika ANOVA global signifikan untuk empat kelompok, kesimpulan yang tepat adalah...',
      options: ['Setidaknya ada satu perbedaan mean; pasangan spesifik perlu dianalisis', 'Semua empat kelompok pasti berbeda satu sama lain', 'Tidak ada kelompok yang berbeda'],
      answer: 'Setidaknya ada satu perbedaan mean; pasangan spesifik perlu dianalisis',
      explanation: 'Uji F global tidak menentukan pasangan mana berbeda; diperlukan kontras atau uji post hoc yang sesuai.',
    },
    glossary: [
      { term: 'Statistik F', definition: 'Rasio variasi antar-kelompok terhadap variasi dalam-kelompok sesuai model ANOVA.' },
      { term: 'Post hoc', definition: 'Analisis lanjutan untuk membandingkan kelompok setelah atau sebagai bagian dari uji global.' },
    ],
  }

export default lesson
