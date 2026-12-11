import type { StudyLesson } from '../lessonTypes'

const lesson: StudyLesson = {
    topic: 'Prevalensi dan Insidensi',
    englishTitle: 'Prevalence and Incidence',
    introduction:
      'Prevalensi dan insidensi sama-sama mengukur frekuensi penyakit, tetapi menjawab pertanyaan berbeda. Prevalensi menggambarkan berapa banyak orang yang memiliki kondisi pada suatu waktu atau periode; insidensi berfokus pada kasus baru di antara orang yang berisiko selama periode pengamatan.',
    objectives: [
      'Membedakan kasus yang sudah ada dari kasus baru.',
      'Memilih penyebut yang sesuai untuk prevalensi dan insidensi.',
      'Menghitung contoh sederhana dan menafsirkan keterbatasannya.',
    ],
    analogy:
      'Bayangkan kolam renang. Prevalensi seperti menghitung semua orang yang sedang berada di kolam pada satu saat—orang yang baru masuk maupun yang sudah lama berenang. Insidensi seperti menghitung berapa orang baru masuk selama satu jam di antara orang yang belum berada di kolam pada awal pengamatan.',
    map: ['Prevalensi: semua kasus yang ada', 'Insidensi: kasus baru', 'Pilih penyebut yang tepat', 'Tafsirkan waktu dan populasi'],
    formula: 'Prevalensi = kasus yang ada ÷ populasi yang dinilai  |  Insidensi kumulatif = kasus baru ÷ populasi berisiko pada awal periode',
    sections: [
      {
        title: 'Prevalensi: seberapa banyak yang sedang mengalami kondisi?',
        paragraphs: [
          'Prevalensi titik menghitung semua kasus yang ada pada satu waktu tertentu. Prevalensi periode menghitung orang yang mengalami kondisi pada suatu rentang waktu. Penyebutnya adalah populasi yang sesuai pada titik atau periode tersebut; definisinya perlu dituliskan jelas.',
          'Prevalensi berguna untuk memperkirakan beban layanan, misalnya kebutuhan pengobatan atau dukungan. Nilainya dipengaruhi oleh jumlah kasus baru dan lamanya orang hidup dengan kondisi. Karena itu, prevalensi tinggi tidak selalu berarti insidensi juga tinggi.',
        ],
      },
      {
        title: 'Insidensi: seberapa sering kasus baru muncul?',
        paragraphs: [
          'Insidensi kumulatif atau risiko adalah proporsi orang yang awalnya bebas dari kondisi dan kemudian mengalami kasus baru selama periode tertentu. Semua peserta harus berisiko pada awal periode dan masa pengamatan perlu ditentukan.',
          'Laju insidensi atau incidence rate membagi jumlah kasus baru dengan total person-time yang terkumpul. Ukuran ini berguna ketika lama pengamatan tiap orang berbeda atau peserta masuk dan keluar pada waktu berbeda. Satuannya, seperti kasus per 1.000 orang-tahun, menunjukkan laju, bukan persentase risiko langsung.',
        ],
      },
      {
        title: 'Contoh angka ilustratif',
        paragraphs: [
          'Misalkan pada satu tanggal, 40 dari 1.000 penduduk diketahui memiliki kondisi tertentu. Prevalensi titiknya adalah 40/1.000 = 4%. Ini adalah contoh hitungan untuk belajar, bukan statistik nyata suatu wilayah.',
          'Dalam pengamatan satu tahun, misalkan 20 kasus baru muncul di antara 960 orang yang bebas dari kondisi dan berisiko pada awal tahun. Insidensi kumulatifnya 20/960, sekitar 2,1% selama satu tahun. Pastikan pembilang, penyebut, populasi, dan periode saling cocok.',
        ],
      },
      {
        title: 'Kesalahan umum saat menafsirkan',
        paragraphs: [
          'Jangan mencampur kasus lama dengan kasus baru ketika menghitung insidensi. Jangan memasukkan orang yang sudah memiliki kondisi ke penyebut populasi berisiko untuk insidensi penyakit yang sama. Jangan membandingkan ukuran dengan rentang waktu atau definisi kasus yang berbeda tanpa penyesuaian.',
          'Perubahan prevalensi dapat terjadi karena insidensi, durasi penyakit, pemulihan, kematian, atau migrasi berubah. Jadi, prevalensi tidak mengungkap sendiri proses apa yang menghasilkan perubahan tersebut.',
        ],
      },
    ],
    example:
      'Klinik melihat banyak pasien yang hidup dengan diabetes, sehingga prevalensi membantu memperkirakan kebutuhan layanan rutin. Untuk mengetahui seberapa sering diagnosis baru muncul, klinik perlu mengikuti orang yang belum memiliki diabetes dan menghitung kasus baru selama waktu tertentu—itulah pertanyaan insidensi.',
    takeaways: [
      'Prevalensi menghitung semua kasus yang ada; insidensi menghitung kasus baru.',
      'Insidensi kumulatif adalah risiko selama periode tertentu; laju insidensi menggunakan person-time.',
      'Selalu jelaskan definisi kasus, populasi, penyebut, dan periode pengamatan.',
    ],
    quiz: {
      question: 'Ukuran mana yang paling tepat untuk menghitung kasus baru selama tindak lanjut?',
      options: ['Prevalensi titik', 'Insidensi', 'Jumlah seluruh kasus lama dan baru tanpa periode'],
      answer: 'Insidensi',
      explanation: 'Insidensi berfokus pada kasus baru di antara orang yang berisiko selama periode yang ditentukan.',
    },
    glossary: [
      { term: 'Prevalensi titik', definition: 'Proporsi populasi yang memiliki kondisi pada satu waktu tertentu.' },
      { term: 'Person-time', definition: 'Akumulasi waktu setiap peserta berada dalam pengamatan dan berisiko mengalami hasil.' },
    ],
  }

export default lesson
