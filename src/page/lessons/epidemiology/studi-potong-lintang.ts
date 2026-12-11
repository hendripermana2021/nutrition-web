import type { StudyLesson } from '../lessonTypes'

const lesson: StudyLesson = {
    topic: 'Studi Potong Lintang',
    englishTitle: 'Cross-sectional Study',
    introduction:
      'Studi potong lintang mengukur paparan dan hasil pada satu periode atau satu “potret” waktu. Desain ini sering digunakan untuk memperkirakan prevalensi dan menggambarkan kondisi populasi, tetapi biasanya sulit memastikan apakah paparan terjadi sebelum hasil.',
    objectives: [
      'Menjelaskan cara pengumpulan data pada studi potong lintang.',
      'Mengenali kegunaan dan keterbatasan desain ini.',
      'Menghindari kesimpulan sebab-akibat yang tidak didukung urutan waktu.',
    ],
    analogy:
      'Studi potong lintang seperti foto kelas: kita dapat melihat siapa hadir dan keadaan mereka saat foto diambil, tetapi foto itu tidak memberi tahu siapa yang datang lebih dulu, apa yang terjadi kemarin, atau bagaimana keadaan mereka bulan depan.',
    map: ['Tentukan populasi', 'Ambil potret pada waktu tertentu', 'Ukur paparan dan hasil', 'Tafsirkan sebagai prevalensi/asosiasi'],
    sections: [
      {
        title: 'Bagaimana desain ini bekerja?',
        paragraphs: [
          'Peneliti memilih populasi sasaran, menentukan cara pengambilan sampel, lalu mengukur karakteristik paparan dan hasil dalam satu survei atau periode pengumpulan data. Karena tidak ada tindak lanjut jangka panjang sebagai bagian inti desain, hasil sering menggambarkan prevalensi.',
          'Survei potong lintang dapat bersifat deskriptif maupun analitik. Analitik berarti membandingkan prevalensi hasil pada kelompok dengan paparan berbeda, tetapi hubungan yang terlihat masih dapat dipengaruhi perancu dan urutan waktu yang tidak jelas.',
        ],
      },
      {
        title: 'Kelebihan dan kegunaan',
        paragraphs: [
          'Desain ini relatif cepat dan berguna untuk memperkirakan kebutuhan layanan, memetakan masalah, dan menghasilkan hipotesis. Banyak paparan dan hasil dapat dikumpulkan dalam satu survei, sehingga cocok untuk perencanaan program dan pemantauan populasi.',
          'Sampel yang representatif, pertanyaan yang tervalidasi, dan tingkat respons yang baik penting agar estimasi dapat mewakili populasi sasaran. Bobot survei mungkin diperlukan bila peluang pemilihan peserta tidak sama.',
        ],
      },
      {
        title: 'Keterbatasan: urutan waktu dan prevalensi',
        paragraphs: [
          'Paparan dan hasil diukur bersamaan, sehingga sering tidak diketahui mana yang lebih dulu. Kondisi kesehatan dapat mengubah perilaku atau paparan yang sedang diukur, bukan hanya sebaliknya. Ini disebut masalah temporality atau urutan temporal.',
          'Kasus yang berlangsung lama lebih mungkin tertangkap dalam survei daripada kondisi singkat yang cepat pulih atau menyebabkan kematian. Karena itu, prevalensi pada suatu waktu dapat mencerminkan durasi dan kelangsungan hidup, selain kemunculan kasus baru.',
        ],
      },
    ],
    example:
      'Survei satu kali menanyakan aktivitas fisik dan nyeri lutut kepada orang dewasa. Bila orang yang kurang aktif lebih sering melaporkan nyeri, belum jelas apakah kurang aktivitas mendahului nyeri atau nyeri membuat mereka mengurangi aktivitas. Survei menunjukkan asosiasi prevalensi, bukan arah sebab secara pasti.',
    takeaways: [
      'Studi potong lintang memberikan potret paparan dan hasil pada waktu atau periode tertentu.',
      'Sangat berguna untuk prevalensi dan perencanaan layanan.',
      'Urutan waktu sering tidak jelas sehingga kesimpulan kausal perlu sangat hati-hati.',
    ],
    quiz: {
      question: 'Kelemahan utama studi potong lintang untuk pertanyaan sebab-akibat adalah...',
      options: ['Tidak dapat mengukur prevalensi', 'Paparan dan hasil sering diukur pada waktu yang sama', 'Selalu memerlukan tindak lanjut bertahun-tahun'],
      answer: 'Paparan dan hasil sering diukur pada waktu yang sama',
      explanation: 'Pengukuran bersamaan sering membuat urutan paparan dan hasil tidak dapat dipastikan.',
    },
    glossary: [
      { term: 'Potong lintang', definition: 'Desain observasional yang mengukur karakteristik populasi pada satu periode atau satu titik waktu.' },
      { term: 'Temporality', definition: 'Urutan waktu yang menunjukkan paparan terjadi sebelum hasil.' },
    ],
  }

export default lesson
