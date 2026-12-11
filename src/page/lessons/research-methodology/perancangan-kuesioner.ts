import type { StudyLesson } from '../lessonTypes'

const lesson: StudyLesson = {
    topic: 'Perancangan Kuesioner',
    englishTitle: 'Questionnaire Design',
    introduction:
      'Kuesioner adalah alat untuk mengumpulkan jawaban terstruktur mengenai pengetahuan, pengalaman, perilaku, atau karakteristik. Kuesioner yang baik dimulai dari tujuan pengukuran, menggunakan pertanyaan yang dipahami responden, menyediakan pilihan jawaban yang sesuai, dan diuji sebelum digunakan luas.',
    objectives: [
      'Menulis pertanyaan yang jelas, netral, dan sesuai dengan konsep.',
      'Memilih periode ingatan dan pilihan jawaban yang tepat.',
      'Memahami uji coba, validitas, reliabilitas, dan perlindungan data.',
    ],
    analogy:
      'Kuesioner seperti alat ukur panjang. Penggaris yang bengkok akan memberi angka dengan rapi tetapi salah. Pertanyaan yang terdengar jelas bagi peneliti belum tentu dipahami responden dengan cara yang sama; karena itu alat perlu diuji pada orang yang akan menggunakannya.',
    map: ['Tentukan konstruk', 'Tulis dan susun item', 'Uji pemahaman dan alur', 'Evaluasi mutu dan revisi'],
    sections: [
      {
        title: 'Mulai dari tujuan dan konstruk',
        paragraphs: [
          'Tentukan informasi apa yang benar-benar diperlukan dan bagaimana setiap item akan digunakan. Konsep abstrak seperti stres, kepuasan, atau aktivitas fisik perlu diuraikan menjadi dimensi yang dapat ditanyakan atau diukur.',
          'Gunakan instrumen yang sudah tervalidasi bila sesuai dan periksa izin penggunaan. Adaptasi bahasa atau budaya dapat mengubah makna, sehingga terjemahan perlu ditinjau dan diuji, bukan hanya diterjemahkan kata demi kata.',
        ],
      },
      {
        title: 'Tulis pertanyaan yang mudah dijawab',
        paragraphs: [
          'Gunakan bahasa sederhana, satu gagasan per pertanyaan, hindari istilah teknis yang tidak dijelaskan, pertanyaan menggiring, serta pertanyaan ganda seperti “Apakah layanan cepat dan ramah?”. Pastikan responden memiliki informasi yang dibutuhkan untuk menjawab.',
          'Tentukan periode ingatan yang realistis dan sesuai konsep, misalnya tujuh hari terakhir atau satu bulan terakhir. Periode yang terlalu panjang dapat meningkatkan lupa; periode yang terlalu singkat mungkin tidak menangkap kebiasaan.',
        ],
        points: [
          'Pilihan jawaban saling jelas dan mencakup kemungkinan yang relevan.',
          'Sediakan “tidak tahu” atau “tidak berlaku” bila memang sesuai.',
          'Periksa apakah skala jawaban konsisten arahnya.',
        ],
      },
      {
        title: 'Susun urutan dan alur kuesioner',
        paragraphs: [
          'Mulai dengan petunjuk dan pertanyaan yang mudah, kelompokkan topik, dan tempatkan pertanyaan sensitif setelah kepercayaan terbentuk bila sesuai. Gunakan logika lompatan agar responden tidak menjawab pertanyaan yang tidak relevan.',
          'Panjang kuesioner memengaruhi kelelahan dan kualitas jawaban. Uji waktu pengisian serta aksesibilitas pada perangkat dan kebutuhan responden yang beragam.',
        ],
      },
      {
        title: 'Uji coba dan evaluasi kualitas',
        paragraphs: [
          'Wawancara kognitif dapat membantu mengetahui bagaimana responden memahami pertanyaan, mengingat informasi, memilih jawaban, dan menggunakan kategori. Pilot kecil dapat menemukan masalah alur, istilah, dan beban waktu sebelum pelaksanaan utama.',
          'Validitas menilai apakah instrumen mengukur konsep yang dimaksud; reliabilitas menilai konsistensi pengukuran dalam kondisi yang sesuai. Instrumen yang konsisten belum tentu valid, sehingga kedua hal ini perlu dibedakan.',
        ],
      },
    ],
    example:
      'Pertanyaan “Apakah Anda sering berolahraga?” terlalu kabur karena “sering” dan “olahraga” dapat ditafsirkan berbeda. Versi lebih terukur: “Dalam tujuh hari terakhir, pada berapa hari Anda berjalan cepat setidaknya 10 menit tanpa berhenti?” Pertanyaan tersebut tetap perlu diuji agar sesuai tujuan dan populasi.',
    takeaways: [
      'Setiap item harus punya tujuan dan mengukur konsep yang jelas.',
      'Pertanyaan netral, periode ingatan sesuai, dan pilihan jawaban yang memadai meningkatkan mutu respons.',
      'Uji kognitif, pilot, validitas, dan reliabilitas adalah bagian penting pengembangan instrumen.',
    ],
    quiz: {
      question: 'Apa kelemahan pertanyaan “Apakah layanan cepat dan ramah?”',
      options: ['Memuat dua gagasan dalam satu pertanyaan', 'Terlalu netral', 'Tidak memiliki kata kerja'],
      answer: 'Memuat dua gagasan dalam satu pertanyaan',
      explanation: 'Responden bisa menilai layanan cepat tetapi tidak ramah, atau sebaliknya. Dua gagasan sebaiknya ditanyakan secara terpisah.',
    },
    glossary: [
      { term: 'Validitas', definition: 'Sejauh mana instrumen mengukur konsep yang memang ingin diukur.' },
      { term: 'Reliabilitas', definition: 'Konsistensi hasil pengukuran dalam kondisi yang sebanding.' },
    ],
  }

export default lesson
