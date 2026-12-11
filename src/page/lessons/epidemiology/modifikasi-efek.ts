import type { StudyLesson } from '../lessonTypes'

const lesson: StudyLesson = {
    topic: 'Modifikasi Efek',
    englishTitle: 'Effect Modification',
    introduction:
      'Modifikasi efek terjadi ketika hubungan paparan dan hasil berbeda menurut tingkat atau kelompok faktor lain. Perbedaan ini dapat menjadi temuan substantif yang penting, bukan kesalahan yang harus “dihilangkan”. Apakah efek tampak berbeda dapat bergantung pada skala yang digunakan, misalnya skala rasio atau selisih.',
    objectives: [
      'Membedakan modifikasi efek dari perancuan.',
      'Memahami bahwa heterogenitas efek bergantung pada skala.',
      'Menafsirkan hasil berstrata dengan konteks klinis dan populasi.',
    ],
    analogy:
      'Bayangkan satu jaket yang terasa cukup hangat di cuaca sejuk tetapi kurang hangat saat angin kencang. Pengaruh jaket terhadap rasa hangat berbeda menurut kondisi cuaca. Kondisi cuaca bukan selalu gangguan; bisa jadi justru memberi tahu kapan jaket paling bermanfaat.',
    map: ['Tentukan paparan–hasil', 'Bagi menurut faktor ketiga', 'Bandingkan ukuran efek', 'Laporkan variasi yang bermakna'],
    sections: [
      {
        title: 'Apa artinya efek berbeda?',
        paragraphs: [
          'Misalnya, efek suatu intervensi dapat lebih besar pada kelompok dengan risiko awal tinggi daripada kelompok berisiko rendah. Perbedaan tersebut dapat relevan untuk menentukan sasaran program atau memahami mekanisme biologis dan sosial.',
          'Modifikasi efek dapat dinilai pada skala aditif (selisih) atau multiplikatif (rasio). Tidak adanya interaksi pada satu skala tidak berarti tidak ada interaksi pada skala lain. Karena itu, peneliti perlu menyatakan skala dan ukuran yang digunakan.',
        ],
      },
      {
        title: 'Berbeda dari perancuan',
        paragraphs: [
          'Perancu mengganggu estimasi asosiasi gabungan dan biasanya perlu dikendalikan agar kelompok lebih sebanding. Modifikasi efek menunjukkan bahwa asosiasi memang berbeda antarstrata; menyajikan estimasi terpisah dapat lebih informatif daripada hanya satu angka gabungan.',
          'Satu variabel dapat menjadi perancu sekaligus pemodifikasi efek dalam keadaan tertentu. Peran variabel ditentukan oleh pertanyaan, model kausal, skala, dan pola data—bukan semata-mata nama variabelnya.',
        ],
      },
      {
        title: 'Bagaimana melaporkan?',
        paragraphs: [
          'Tampilkan ukuran asosiasi dan ketidakpastiannya pada tiap kelompok, jelaskan dasar pemilihan strata, dan hindari klaim kuat dari subkelompok yang sangat kecil. Analisis subkelompok yang tidak direncanakan dapat menghasilkan temuan kebetulan ketika banyak perbandingan dilakukan.',
          'Nilai p untuk interaksi tidak boleh menjadi satu-satunya dasar untuk menyatakan efek sama atau berbeda. Pertimbangkan besar dan arah perbedaan, interval kepercayaan, skala, kualitas data, serta relevansi praktis.',
        ],
      },
    ],
    example:
      'Sebuah program aktivitas fisik menunjukkan penurunan risiko yang berbeda pada dua kelompok usia. Peneliti menyajikan estimasi per kelompok dan interval kepercayaan, lalu menilai apakah perbedaan itu konsisten dan relevan. Ia tidak menyimpulkan bahwa usia “menyebabkan” perbedaan tanpa mempertimbangkan faktor lain.',
    takeaways: [
      'Modifikasi efek berarti asosiasi berbeda menurut kelompok atau tingkat faktor lain.',
      'Perbedaan dapat bermakna dan perlu dilaporkan, bukan selalu dihapus.',
      'Kesimpulan interaksi bergantung pada skala serta ketidakpastian estimasi.',
    ],
    quiz: {
      question: 'Jika suatu efek berbeda antar kelompok, apa pendekatan yang paling membantu?',
      options: ['Laporkan estimasi tiap kelompok dan skala yang digunakan', 'Gabungkan semua kelompok tanpa memeriksa perbedaan', 'Anggap salah satu kelompok pasti salah ukur'],
      answer: 'Laporkan estimasi tiap kelompok dan skala yang digunakan',
      explanation: 'Estimasi berstrata membantu menunjukkan heterogenitas, dan interpretasi perlu mempertimbangkan skala serta ketidakpastian.',
    },
    glossary: [
      { term: 'Modifikasi efek', definition: 'Keadaan ketika ukuran asosiasi berbeda menurut tingkat atau kelompok faktor lain.' },
      { term: 'Stratifikasi', definition: 'Analisis yang memisahkan data ke dalam kelompok tertentu untuk membandingkan estimasi.' },
    ],
  }

export default lesson
