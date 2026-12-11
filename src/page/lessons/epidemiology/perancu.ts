import type { StudyLesson } from '../lessonTypes'

const lesson: StudyLesson = {
    topic: 'Perancu',
    englishTitle: 'Confounding',
    introduction:
      'Perancu adalah faktor yang dapat membuat hubungan antara paparan dan hasil tampak berbeda dari hubungan sebenarnya. Dalam gambaran dasar, faktor tersebut berhubungan dengan paparan dan secara independen memengaruhi atau memprediksi hasil, serta bukan bagian dari jalur sebab-akibat yang sedang ingin diukur.',
    objectives: [
      'Memahami bagaimana perancu menciptakan atau menyamarkan asosiasi.',
      'Membedakan perancu dari mediator dan bias seleksi.',
      'Mengenali pengendalian perancu pada tahap desain dan analisis.',
    ],
    analogy:
      'Bayangkan es krim dan kasus sengatan matahari meningkat bersamaan. Cuaca panas dapat meningkatkan konsumsi es krim sekaligus waktu di luar ruangan. Cuaca panas adalah kandidat perancu yang membantu menjelaskan mengapa dua hal tampak berkaitan, meski es krim bukan penyebab sengatan matahari.',
    map: ['Paparan', 'Faktor ketiga terkait paparan', 'Faktor ketiga terkait hasil', 'Estimasi yang perlu disesuaikan'],
    sections: [
      {
        title: 'Bagaimana perancu bekerja?',
        paragraphs: [
          'Perancu dapat menghasilkan asosiasi yang tidak mencerminkan efek paparan, memperbesar atau memperkecil asosiasi, bahkan mengubah arah hubungan. Contoh klasik adalah hubungan konsumsi kopi dan penyakit yang dapat dipengaruhi kebiasaan merokok jika merokok berkaitan dengan keduanya.',
          'Menambahkan variabel ke model statistik tidak otomatis mengendalikan perancu. Variabel perlu dipilih berdasarkan pengetahuan substantif dan struktur hubungan, bukan hanya karena nilai p atau perubahan angka yang terlihat.',
        ],
      },
      {
        title: 'Perancu berbeda dari mediator',
        paragraphs: [
          'Mediator berada pada jalur yang menghubungkan paparan dengan hasil. Jika tujuan penelitian adalah memperkirakan efek total paparan, mengendalikan mediator dapat menghilangkan sebagian jalur efek yang ingin dihitung. Perancu, sebaliknya, adalah faktor alternatif yang perlu ditangani agar perbandingan lebih sebanding.',
          'Urutan waktu dan pengetahuan bidang penting untuk membedakan keduanya. Diagram kausal sederhana atau DAG dapat membantu memvisualisasikan asumsi, tetapi diagram tersebut tetap perlu didasarkan pada pemahaman yang masuk akal.',
        ],
      },
      {
        title: 'Pengendalian pada desain dan analisis',
        paragraphs: [
          'Pada tahap desain, peneliti dapat menggunakan randomisasi, pembatasan kriteria, atau pencocokan. Pada tahap analisis, pilihan termasuk stratifikasi, standardisasi, atau pemodelan multivariabel. Setiap metode memiliki asumsi dan dapat menimbulkan masalah bila diterapkan tidak tepat.',
          'Perancu yang tidak diukur atau diukur buruk masih dapat tersisa. Karena itu, hasil biasanya dilaporkan dengan penjelasan faktor yang dikendalikan, alasan pemilihannya, serta analisis sensitivitas bila sesuai.',
        ],
      },
    ],
    example:
      'Sebuah studi mengamati bahwa orang yang minum kopi lebih sering mengalami kondisi tertentu. Jika kelompok peminum kopi juga lebih banyak merokok dan merokok berkaitan dengan kondisi itu, merokok dapat menjadi perancu. Peneliti perlu merancang pengumpulan data dan analisis agar perbandingan kopi tidak semata-mata mencerminkan perbedaan merokok.',
    takeaways: [
      'Perancu adalah penjelasan alternatif yang mengganggu perbandingan paparan dan hasil.',
      'Perancu tidak sama dengan mediator yang berada pada jalur sebab-akibat.',
      'Pengendalian perlu direncanakan berdasarkan pengetahuan kausal, bukan hanya algoritme statistik.',
    ],
    quiz: {
      question: 'Dalam contoh es krim dan sengatan matahari, faktor apa yang dapat menjadi perancu?',
      options: ['Cuaca panas', 'Warna es krim', 'Jumlah pertanyaan survei'],
      answer: 'Cuaca panas',
      explanation: 'Cuaca panas dapat berkaitan dengan konsumsi es krim dan waktu berada di luar ruangan, yang berhubungan dengan risiko sengatan matahari.',
    },
    glossary: [
      { term: 'Perancu', definition: 'Faktor yang mencampuradukkan perbandingan paparan dan hasil.' },
      { term: 'Mediator', definition: 'Variabel yang berada pada jalur antara paparan dan hasil.' },
    ],
  }

export default lesson
