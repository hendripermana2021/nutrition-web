import type { StudyLesson } from '../lessonTypes'

const lesson: StudyLesson = {
    topic: 'Ukuran Frekuensi Penyakit',
    englishTitle: 'Measures of Disease Frequency',
    introduction:
      'Ukuran frekuensi merangkum seberapa sering masalah kesehatan terjadi atau ditemukan pada populasi. Pilihan ukuran bergantung pada pertanyaan: apakah kita menghitung jumlah kasus, proporsi yang terdampak, risiko kasus baru, atau laju kejadian dengan mempertimbangkan waktu pengamatan?',
    objectives: [
      'Membedakan hitungan, proporsi, risiko, dan laju.',
      'Memilih penyebut dan satuan yang tepat.',
      'Menafsirkan angka sesuai populasi dan periode pengamatan.',
    ],
    analogy:
      'Bayangkan membandingkan dua kelas. Hitungan kasus memberi tahu berapa siswa sakit; proporsi memberi tahu bagian kelas yang sakit; laju menambahkan berapa lama siswa diamati. Tanpa jumlah siswa dan waktu, angka kasus saja sulit dibandingkan.',
    map: ['Hitungan kasus', 'Proporsi/prevalensi', 'Risiko selama periode', 'Laju per person-time'],
    formula: 'Proporsi = bagian ÷ keseluruhan  |  Risiko = kasus baru ÷ populasi berisiko  |  Laju = kasus baru ÷ person-time',
    sections: [
      {
        title: 'Hitungan dan proporsi',
        paragraphs: [
          'Hitungan adalah jumlah kejadian, misalnya 25 kasus. Hitungan mudah dipahami untuk merencanakan kebutuhan lokal, tetapi sangat dipengaruhi ukuran populasi dan tidak selalu cocok untuk membandingkan wilayah berbeda.',
          'Proporsi membagi bagian dengan keseluruhan dan biasanya berada antara 0 dan 1 atau dinyatakan sebagai persen. Penyebut harus mencakup kelompok yang relevan. Prevalensi adalah contoh proporsi yang menghitung kasus yang ada.',
        ],
      },
      {
        title: 'Risiko dan laju',
        paragraphs: [
          'Risiko atau insidensi kumulatif adalah peluang mengalami hasil baru selama periode tertentu di antara orang yang berisiko pada awalnya. Risiko tidak memiliki satuan waktu terpisah karena periodenya sudah ditetapkan, misalnya risiko selama satu tahun.',
          'Laju insidensi menggunakan person-time dan memiliki satuan seperti kasus per 1.000 orang-tahun. Laju bukan proporsi dan tidak boleh langsung dibaca sebagai persentase risiko tanpa asumsi tambahan.',
        ],
      },
      {
        title: 'Penyebut menentukan makna',
        paragraphs: [
          'Penyebut harus cocok dengan populasi sumber, definisi kasus, dan pertanyaan penelitian. Untuk risiko, orang yang sudah mengalami hasil pada awal periode biasanya tidak berada dalam populasi berisiko untuk kasus pertama. Untuk laju, setiap peserta menyumbang waktu sampai hasil, keluar dari studi, atau akhir pengamatan.',
          'Saat membandingkan angka, periksa apakah usia, periode, definisi kasus, dan cara pengumpulan data serupa. Standardisasi dapat diperlukan bila struktur populasi berbeda, misalnya komposisi usia antardaerah.',
        ],
      },
    ],
    example:
      'Kabupaten A mencatat 100 kasus dan Kabupaten B mencatat 60 kasus. Tidak otomatis Kabupaten A memiliki risiko lebih tinggi: jumlah penduduknya mungkin jauh lebih besar. Hitung ukuran dengan penyebut yang sesuai dan periode pengamatan yang sama sebelum membandingkan.',
    takeaways: [
      'Hitungan tidak sama dengan proporsi atau laju.',
      'Risiko mengukur kemungkinan kasus baru selama periode; laju menggunakan person-time.',
      'Penyebut, satuan, populasi, dan periode menentukan interpretasi.',
    ],
    quiz: {
      question: 'Ukuran mana yang secara eksplisit memperhitungkan lama waktu peserta diamati?',
      options: ['Hitungan kasus', 'Laju insidensi dengan person-time', 'Prevalensi titik'],
      answer: 'Laju insidensi dengan person-time',
      explanation: 'Laju insidensi membagi kasus baru dengan akumulasi person-time, sehingga lama pengamatan tercermin pada penyebut.',
    },
    glossary: [
      { term: 'Penyebut', definition: 'Jumlah atau total waktu populasi yang menjadi dasar perhitungan suatu ukuran.' },
      { term: 'Laju insidensi', definition: 'Jumlah kasus baru dibagi akumulasi person-time yang berisiko.' },
    ],
  }

export default lesson
