import type { StudyLesson } from '../lessonTypes'

const lesson: StudyLesson = {
    topic: 'Studi Kasus-Kontrol',
    englishTitle: 'Case-control Study',
    introduction:
      'Studi kasus-kontrol memilih peserta berdasarkan status hasil: kelompok kasus mengalami kondisi yang diteliti, sedangkan kelompok kontrol tidak. Peneliti kemudian membandingkan riwayat paparan di masa lalu. Desain ini efisien untuk hasil yang jarang atau memiliki masa laten panjang, tetapi pemilihan kontrol dan pengukuran paparan perlu dirancang cermat.',
    objectives: [
      'Membedakan pemilihan peserta studi kasus-kontrol dari studi kohort.',
      'Memahami fungsi kelompok kontrol dan odds ratio.',
      'Mengenali bias ingatan, bias pemilihan, dan keterbatasan pengukuran risiko langsung.',
    ],
    analogy:
      'Bayangkan penyelidik memilih dua kelompok setelah menemukan hasil: orang yang mengalami kejadian dan orang yang tidak. Lalu ia menelusuri catatan perjalanan mereka untuk membandingkan paparan sebelumnya. Kualitas kesimpulan sangat bergantung pada apakah kelompok pembanding benar-benar mewakili populasi asal kasus.',
    map: ['Pilih kasus', 'Pilih kontrol dari populasi asal', 'Telusuri paparan sebelumnya', 'Bandingkan odds paparan'],
    sections: [
      {
        title: 'Siapa yang menjadi kasus dan kontrol?',
        paragraphs: [
          'Kasus harus memenuhi definisi hasil yang jelas, misalnya berdasarkan kriteria klinis atau laboratorium. Kontrol sebaiknya berasal dari populasi sumber yang sama—orang-orang yang, jika mengalami hasil, berpeluang masuk sebagai kasus. Pemilihan kontrol yang tidak tepat dapat menciptakan perbedaan paparan yang menyesatkan.',
          'Kontrol dapat dipilih dari komunitas, fasilitas, atau sumber lain bergantung pada pertanyaan penelitian. Jumlah kontrol per kasus dapat ditambah untuk efisiensi, tetapi menambah kontrol tidak memperbaiki bias seleksi atau pengukuran.',
        ],
      },
      {
        title: 'Mengukur paparan dan odds ratio',
        paragraphs: [
          'Peneliti menilai apakah paparan sebelumnya lebih sering ditemukan pada kasus dibanding kontrol. Ukuran asosiasi yang umum adalah odds ratio (OR), yaitu perbandingan odds paparan pada kasus dengan odds paparan pada kontrol, atau secara aljabar setara dengan rasio silang tabel 2×2.',
          'Pada kondisi tertentu—misalnya hasil jarang dan kontrol dipilih dengan benar—OR dapat mendekati rasio risiko. Namun, studi kasus-kontrol umumnya tidak mengukur insidensi secara langsung karena jumlah kasus dan kontrol ditentukan oleh rancangan penelitian.',
        ],
      },
      {
        title: 'Kelebihan dan keterbatasan',
        paragraphs: [
          'Desain ini relatif efisien untuk penyakit langka, hasil dengan masa laten panjang, atau penelitian awal ketika kohort besar tidak praktis. Satu hasil dapat diteliti dengan beberapa paparan potensial.',
          'Risiko utama mencakup bias ingatan—kasus mungkin mengingat paparan berbeda dari kontrol—dan bias seleksi. Catatan yang dibuat sebelum diagnosis, pengukuran objektif, serta prosedur wawancara yang setara dapat mengurangi sebagian masalah, tetapi tidak selalu menghilangkannya.',
        ],
      },
    ],
    example:
      'Untuk mempelajari penyakit langka, peneliti memilih pasien yang memenuhi definisi kasus dan kontrol dari populasi layanan yang sama. Riwayat paparan masa lalu dibandingkan menggunakan cara pengukuran seragam. Hasil dilaporkan sebagai OR beserta interval kepercayaan, bukan sebagai insidensi langsung.',
    takeaways: [
      'Studi kasus-kontrol memilih peserta berdasarkan hasil, lalu menelusuri paparan sebelumnya.',
      'Kontrol harus mewakili populasi asal kasus.',
      'OR umum digunakan; insidensi biasanya tidak dihitung langsung dari desain ini.',
    ],
    quiz: {
      question: 'Dalam studi kasus-kontrol, peserta pertama-tama dipilih berdasarkan...',
      options: ['Apakah mereka mengalami hasil yang diteliti', 'Jumlah person-time yang mereka sumbangkan', 'Apakah mereka bersedia menerima intervensi acak'],
      answer: 'Apakah mereka mengalami hasil yang diteliti',
      explanation: 'Peneliti memilih kasus dengan hasil dan kontrol tanpa hasil, kemudian membandingkan paparan sebelumnya.',
    },
    glossary: [
      { term: 'Kasus', definition: 'Peserta yang memenuhi definisi hasil kesehatan yang diteliti.' },
      { term: 'Odds ratio', definition: 'Ukuran asosiasi berbasis odds yang lazim digunakan pada studi kasus-kontrol.' },
    ],
  }

export default lesson
