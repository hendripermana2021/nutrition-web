import type { StudyLesson } from '../lessonTypes'

const lesson: StudyLesson = {
    topic: 'Desain Penelitian',
    englishTitle: 'Study Design',
    introduction:
      'Desain penelitian adalah rencana terstruktur untuk menjawab pertanyaan dengan mengumpulkan dan membandingkan data. Desain yang tepat bergantung pada tujuan, etika, kelangkaan hasil, waktu, sumber daya, dan jenis kesimpulan yang dibutuhkan. Tidak ada satu desain yang terbaik untuk semua pertanyaan.',
    objectives: [
      'Membedakan studi observasional dan eksperimental.',
      'Memilih desain berdasarkan jenis pertanyaan penelitian.',
      'Memahami kekuatan dan batas utama desain yang umum.',
    ],
    analogy:
      'Memilih desain seperti memilih alat untuk memperbaiki sesuatu. Obeng, palu, dan kunci pas punya fungsi berbeda; alat yang tepat bergantung pada pekerjaan. Demikian pula, survei cocok untuk potret populasi, kohort untuk mengamati kejadian baru, dan uji acak untuk menilai intervensi bila etis dan layak.',
    map: ['Tentukan pertanyaan', 'Pilih observasional/eksperimental', 'Tetapkan waktu dan pembanding', 'Nilai bias, etika, dan kelayakan'],
    sections: [
      {
        title: 'Studi observasional',
        paragraphs: [
          'Pada studi observasional, peneliti mengamati paparan yang terjadi tanpa menetapkannya. Studi potong lintang menggambarkan satu periode; kohort mengikuti kelompok berdasarkan paparan; kasus-kontrol memilih berdasarkan hasil lalu menelusuri paparan sebelumnya. Studi ekologi menggunakan kelompok atau wilayah sebagai unit analisis.',
          'Studi observasional penting ketika intervensi tidak etis atau tidak praktis, dan dapat memanfaatkan data dunia nyata. Namun, pemilihan kelompok, pengukuran, dan perancu perlu dipertimbangkan saat menafsirkan hubungan.',
        ],
      },
      {
        title: 'Studi eksperimental',
        paragraphs: [
          'Dalam studi eksperimental, peneliti menetapkan intervensi. Uji acak terkontrol mengalokasikan peserta atau kelompok secara acak ke intervensi dan pembanding; randomisasi dapat mengurangi perancu pada rata-rata. Desain kuasi-eksperimental menilai intervensi tanpa randomisasi penuh, misalnya dengan kelompok pembanding atau pengukuran sebelum-sesudah.',
          'Etika, persetujuan, keamanan, kepatuhan, kontaminasi antarkelompok, dan keterterapan hasil harus dinilai. Eksperimen tidak selalu mungkin, terutama bila paparan berpotensi membahayakan.',
        ],
      },
      {
        title: 'Cocokkan desain dengan pertanyaan',
        paragraphs: [
          'Untuk memperkirakan prevalensi saat ini, survei potong lintang sering sesuai. Untuk mempelajari beberapa hasil setelah suatu paparan, kohort dapat dipilih. Untuk hasil yang jarang, studi kasus-kontrol mungkin lebih efisien. Untuk menilai efek intervensi, uji acak dapat kuat bila layak dan etis.',
          'Pertanyaan dan protokol sebaiknya ditetapkan lebih dulu: populasi, paparan/intervensi, pembanding, hasil, dan waktu. Rencana analisis, ukuran sampel, prosedur etik, serta strategi menangani data hilang juga bagian dari desain.',
        ],
      },
    ],
    example:
      'Pertanyaan “berapa banyak warga mengalami hipertensi saat ini?” dapat dijawab dengan survei representatif. Pertanyaan “apakah pola makan tertentu diikuti peningkatan kejadian hipertensi?” mungkin membutuhkan tindak lanjut kohort. Perbedaan pertanyaan mengarahkan pilihan desain.',
    takeaways: [
      'Desain harus mengikuti pertanyaan, bukan dipilih hanya karena populer.',
      'Observasional mengamati paparan; eksperimental menetapkan intervensi.',
      'Etika, bias, kelayakan, dan generalisasi perlu dipertimbangkan sejak perencanaan.',
    ],
    quiz: {
      question: 'Desain mana yang sering digunakan untuk memperkirakan prevalensi suatu kondisi pada populasi saat ini?',
      options: ['Survei potong lintang', 'Studi kasus-kontrol', 'Uji acak dengan tindak lanjut tanpa survei populasi'],
      answer: 'Survei potong lintang',
      explanation: 'Survei potong lintang mengukur kondisi pada suatu periode dan sering digunakan untuk memperkirakan prevalensi.',
    },
    glossary: [
      { term: 'Observasional', definition: 'Desain ketika peneliti mengamati paparan tanpa menetapkannya.' },
      { term: 'Eksperimental', definition: 'Desain ketika peneliti menetapkan atau mengalokasikan intervensi.' },
    ],
  }

export default lesson
