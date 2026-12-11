import type { StudyLesson } from '../lessonTypes'

const lesson: StudyLesson = {
    topic: 'PICO / PECO',
    englishTitle: 'PICO / PECO',
    introduction:
      'PICO dan PECO adalah kerangka untuk menyusun pertanyaan penelitian kesehatan secara teratur. PICO umumnya dipakai untuk pertanyaan intervensi; PECO lebih cocok untuk pertanyaan paparan. Keduanya membantu peneliti dan pembaca melihat siapa yang diteliti, apa yang dibandingkan, hasil apa yang dinilai, dan dalam rentang waktu berapa.',
    objectives: [
      'Menjelaskan arti setiap unsur PICO dan PECO.',
      'Memilih kerangka yang sesuai dengan pertanyaan intervensi atau paparan.',
      'Mengubah topik umum menjadi pertanyaan yang lebih terarah.',
    ],
    analogy:
      'PICO/PECO seperti daftar bahan sebelum memasak. Jika satu unsur—misalnya bahan utama atau hasil yang diinginkan—tidak jelas, resep penelitian sulit diikuti. Kerangka ini membantu merapikan pertanyaan, bukan menentukan desain atau membuktikan jawaban dengan sendirinya.',
    map: ['P: Populasi', 'I/E: Intervensi atau paparan', 'C: Pembanding', 'O: Hasil (+ T: waktu)'],
    sections: [
      {
        title: 'Memahami setiap unsur',
        paragraphs: [
          'P adalah populasi atau kelompok yang menjadi fokus. I pada PICO berarti intervensi; E pada PECO berarti paparan. C adalah pembanding, seperti perawatan biasa, tanpa paparan, atau kelompok alternatif. O adalah outcome atau hasil yang diukur.',
          'Terkadang kerangka diperluas menjadi PICOT atau PECOT dengan T untuk waktu tindak lanjut atau periode yang relevan. Tidak semua pertanyaan memerlukan pembanding eksplisit atau batas waktu yang sama detailnya.',
        ],
        points: [
          'P: mahasiswa tahun pertama dengan gangguan tidur.',
          'I/E: program edukasi tidur (I) atau paparan kebisingan malam (E).',
          'C: layanan biasa atau paparan yang lebih rendah.',
          'O: kualitas tidur yang diukur dengan instrumen tervalidasi.',
        ],
      },
      {
        title: 'Kapan menggunakan PICO dan PECO?',
        paragraphs: [
          'PICO sesuai bila pertanyaan menilai intervensi yang sengaja diberikan, misalnya apakah konseling dibandingkan edukasi standar meningkatkan kepatuhan. Kerangka ini sering digunakan dalam uji klinis dan telaah bukti intervensi.',
          'PECO sesuai bila peneliti mengamati paparan yang tidak dialokasikan, seperti kebisingan, pola kerja, atau konsumsi tertentu. Paparan bisa berupa faktor risiko atau faktor pelindung; penggunaan PECO tidak berarti hubungan yang diteliti pasti kausal.',
        ],
      },
      {
        title: 'Perbaiki pertanyaan secara bertahap',
        paragraphs: [
          'Mulailah dari topik, lalu isi unsur yang relevan. Pastikan hasil dapat didefinisikan dan diukur; “kesehatan membaik” terlalu umum jika tidak dijelaskan apakah yang dimaksud gejala, kualitas hidup, tekanan darah, atau hasil lain.',
          'Jika kerangka terasa memaksa, jangan menambahkan unsur yang tidak relevan hanya demi melengkapi singkatan. Pertanyaan kualitatif atau eksploratif mungkin lebih cocok memakai kerangka lain atau rumusan terbuka.',
        ],
      },
    ],
    example:
      'PICO: Pada orang dewasa dengan tekanan darah tinggi (P), apakah konseling aktivitas fisik (I), dibandingkan edukasi standar (C), menurunkan tekanan darah sistolik (O) setelah enam bulan (T)? PECO: Pada pekerja malam (P), apakah paparan cahaya terang saat malam (E), dibandingkan paparan lebih rendah (C), berkaitan dengan kualitas tidur (O)?',
    takeaways: [
      'PICO merapikan pertanyaan intervensi; PECO merapikan pertanyaan paparan.',
      'Unsur utama adalah populasi, intervensi/paparan, pembanding, dan hasil; waktu dapat ditambahkan bila relevan.',
      'Kerangka membantu menyusun pertanyaan, tetapi tidak menggantikan pemilihan desain dan analisis.',
    ],
    quiz: {
      question: 'Kerangka mana yang umumnya lebih sesuai untuk pertanyaan tentang paparan lingkungan yang diamati?',
      options: ['PECO', 'PICO saja', 'Tidak perlu menentukan populasi atau hasil'],
      answer: 'PECO',
      explanation: 'Huruf E pada PECO mewakili exposure atau paparan, sehingga sesuai untuk pertanyaan paparan yang diamati.',
    },
    glossary: [
      { term: 'Intervensi', definition: 'Tindakan atau perlakuan yang diberikan atau ditetapkan dalam penelitian.' },
      { term: 'Outcome', definition: 'Hasil atau keadaan kesehatan yang diukur untuk menjawab pertanyaan penelitian.' },
    ],
  }

export default lesson
