import type { StudyLesson } from '../lessonTypes'

const lesson: StudyLesson = {
    topic: 'Bias Seleksi',
    englishTitle: 'Selection Bias',
    introduction:
      'Bias seleksi terjadi ketika cara peserta masuk, tetap berada, atau dianalisis dalam penelitian menghasilkan kelompok yang tidak sebanding sehingga hubungan paparan dan hasil terdistorsi. Bias ini berkaitan dengan proses pemilihan peserta, bukan sekadar sampel yang kecil.',
    objectives: [
      'Mengenali bagaimana perekrutan atau kehilangan peserta menimbulkan bias seleksi.',
      'Membedakan bias seleksi dari variasi acak.',
      'Memahami langkah desain yang dapat mengurangi risiko bias.',
    ],
    analogy:
      'Jika ingin mengetahui rata-rata waktu perjalanan seluruh warga, tetapi hanya bertanya kepada orang yang datang lebih awal ke kantor, sampel mungkin tidak mewakili warga. Masalahnya bukan hanya jumlah responden, melainkan mekanisme siapa yang terpilih dan bagaimana keterpilihan itu berhubungan dengan hal yang diteliti.',
    map: ['Populasi sasaran', 'Proses terpilih/bertahan', 'Kelompok yang dianalisis', 'Potensi distorsi'],
    sections: [
      {
        title: 'Bagaimana bias ini muncul?',
        paragraphs: [
          'Bias seleksi dapat muncul karena kriteria masuk yang berbeda antarkelompok, partisipasi sukarela, pemilihan kontrol yang tidak sesuai, rujukan ke rumah sakit, atau kehilangan tindak lanjut. Jika peluang terpilih berkaitan dengan paparan dan hasil, asosiasi di antara peserta dapat berbeda dari asosiasi pada populasi sasaran.',
          'Contoh yang sering dibahas adalah bias relawan: orang yang memilih ikut penelitian mungkin berbeda dari yang tidak ikut dalam motivasi, kesehatan, atau perilaku. Bias rumah sakit juga dapat muncul bila paparan dan penyakit lain sama-sama memengaruhi kemungkinan seseorang dirawat.',
        ],
      },
      {
        title: 'Bias seleksi bukan sekadar sampel kecil',
        paragraphs: [
          'Sampel kecil terutama meningkatkan ketidakpastian atau variasi acak. Bias seleksi adalah kesalahan sistematis akibat mekanisme pemilihan; memperbesar sampel dengan mekanisme yang sama dapat membuat estimasi yang bias menjadi lebih presisi, bukan lebih benar.',
          'Keterwakilan sampel penting untuk generalisasi, tetapi masalah seleksi dalam estimasi asosiasi bergantung pada hubungan antara pemilihan, paparan, dan hasil. Sampel yang tidak sepenuhnya mewakili populasi belum tentu otomatis menghasilkan bias internal; konteks prosesnya harus diperiksa.',
        ],
      },
      {
        title: 'Pencegahan dan evaluasi',
        paragraphs: [
          'Rancang kerangka sampel dan kriteria inklusi sebelum perekrutan, gunakan prosedur sama untuk kelompok, pantau alasan tidak berpartisipasi dan kehilangan tindak lanjut, serta pilih kontrol dari populasi sumber yang sesuai. Dalam analisis, pembobotan atau analisis sensitivitas kadang membantu bila mekanisme seleksi dapat dipahami dan datanya tersedia.',
          'Tidak ada koreksi statistik ajaib jika alasan orang tidak terpilih tidak diketahui atau tidak diukur. Laporan yang transparan tentang alur peserta membantu pembaca menilai potensi masalah.',
        ],
      },
    ],
    example:
      'Sebuah survei kesehatan daring hanya dibagikan lewat komunitas olahraga. Orang yang berolahraga mungkin lebih mungkin menjawab dan memiliki profil kesehatan berbeda dari warga lain. Jika hasilnya dianggap mewakili seluruh kota tanpa mempertimbangkan siapa yang tidak terjangkau, estimasi dapat menyimpang.',
    takeaways: [
      'Bias seleksi berasal dari proses masuk, bertahan, atau dipilih untuk analisis.',
      'Sampel besar tidak otomatis menghilangkan bias sistematis.',
      'Perekrutan yang konsisten dan pelaporan alur peserta membantu mengurangi serta menilai bias.',
    ],
    quiz: {
      question: 'Apa yang membedakan bias seleksi dari sampel kecil?',
      options: ['Bias seleksi adalah distorsi sistematis akibat proses pemilihan', 'Bias seleksi selalu hilang jika responden banyak', 'Sampel kecil selalu membuat hasil tidak valid'],
      answer: 'Bias seleksi adalah distorsi sistematis akibat proses pemilihan',
      explanation: 'Ukuran sampel memengaruhi ketepatan acak, sedangkan mekanisme seleksi yang terkait paparan dan hasil dapat menimbulkan bias sistematis.',
    },
    glossary: [
      { term: 'Bias seleksi', definition: 'Distorsi asosiasi akibat proses pemilihan peserta atau retensi dalam penelitian.' },
      { term: 'Populasi sumber', definition: 'Kelompok asal yang menjadi dasar pemilihan peserta dan tempat hasil penelitian ingin ditafsirkan.' },
    ],
  }

export default lesson
