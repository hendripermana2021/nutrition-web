import type { StudyLesson } from '../lessonTypes'

const lesson: StudyLesson = {
    topic: 'Rata-rata, Median, dan Modus',
    englishTitle: 'Mean, Median, Mode',
    introduction:
      'Mean, median, dan modus adalah tiga ukuran pusat data. Mean menggunakan semua nilai, median adalah nilai tengah setelah data diurutkan, sedangkan modus adalah nilai atau kategori yang paling sering muncul. Ketiganya menjawab pertanyaan berbeda dan tidak selalu menghasilkan angka yang sama.',
    objectives: [
      'Menghitung mean, median, dan modus pada contoh sederhana.',
      'Memilih ukuran pusat berdasarkan bentuk data dan nilai ekstrem.',
      'Menjelaskan mengapa mean tidak selalu mewakili “nilai tipikal”.',
    ],
    analogy:
      'Bayangkan lima orang berdiri berurutan menurut tinggi badan. Median adalah orang yang berada tepat di tengah barisan; mean adalah tinggi yang akan dimiliki semua orang jika total tinggi dibagi rata; modus adalah tinggi atau kategori yang paling sering muncul.',
    map: ['Urutkan data', 'Hitung mean', 'Temukan median', 'Cari modus dan bandingkan'],
    formula: 'Mean = jumlah seluruh nilai ÷ banyak pengamatan',
    sections: [
      {
        title: 'Mean: rata-rata aritmetika',
        paragraphs: [
          'Mean dihitung dengan menjumlahkan semua nilai lalu membaginya dengan jumlah pengamatan. Mean menggunakan informasi setiap nilai, sehingga perubahan satu nilai dapat menggesernya.',
          'Nilai ekstrem dapat menarik mean menjauh dari sebagian besar data. Karena itu, selalu periksa distribusi dan pencilan sebelum menjadikan mean sebagai ringkasan utama.',
        ],
      },
      {
        title: 'Median: nilai tengah',
        paragraphs: [
          'Urutkan data dari kecil ke besar. Jika jumlah pengamatan ganjil, median adalah nilai di posisi tengah; jika genap, median adalah rata-rata dua nilai tengah. Median relatif tahan terhadap pencilan dan sering cocok untuk data miring seperti lama rawat inap.',
        ],
      },
      {
        title: 'Modus: nilai paling sering',
        paragraphs: [
          'Modus adalah nilai yang paling sering muncul; data dapat memiliki satu modus, lebih dari satu modus, atau tidak memiliki modus tunggal. Untuk data kategorik, modus menunjukkan kategori yang paling umum, tetapi tidak menjelaskan seberapa besar perbedaan antar kategori.',
          'Mean dan median biasanya sesuai untuk data numerik; modus dapat digunakan untuk data numerik maupun kategorik. Pemilihan ukuran harus mengikuti pertanyaan, bukan kebiasaan semata.',
        ],
      },
    ],
    example:
      'Data ilustratif: 2, 4, 4, 6, 9. Mean = 25/5 = 5; median = 4; modus = 4. Mean lebih tinggi karena nilai 9 menarik rata-rata ke atas. Angka ini hanya contoh belajar, bukan data penelitian nyata.',
    takeaways: [
      'Mean memakai seluruh nilai dan sensitif terhadap pencilan.',
      'Median adalah nilai tengah dan lebih tahan terhadap distribusi miring.',
      'Modus adalah nilai/kategori yang paling sering muncul.',
    ],
    quiz: {
      question: 'Untuk data pendapatan yang sangat miring dengan beberapa nilai sangat tinggi, ukuran pusat mana yang sering lebih mewakili nilai tipikal?',
      options: ['Median', 'Mean saja tanpa melihat distribusi', 'Simpangan baku'],
      answer: 'Median',
      explanation: 'Median kurang dipengaruhi nilai ekstrem dibanding mean, sehingga sering lebih representatif untuk distribusi yang sangat miring.',
    },
    glossary: [
      { term: 'Mean', definition: 'Jumlah seluruh nilai dibagi banyaknya pengamatan.' },
      { term: 'Median', definition: 'Nilai tengah setelah data diurutkan.' },
      { term: 'Modus', definition: 'Nilai atau kategori yang paling sering muncul.' },
    ],
  }

export default lesson
