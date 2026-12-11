import type { StudyLesson } from '../lessonTypes'

const lesson: StudyLesson = {
    topic: 'Inferensi Kausal',
    englishTitle: 'Causal Inference',
    introduction:
      'Inferensi kausal berusaha menjawab pertanyaan “apakah paparan atau intervensi menyebabkan perubahan hasil?”. Pertanyaan ini lebih kuat daripada sekadar menemukan asosiasi. Peneliti perlu menilai urutan waktu, rancangan penelitian, penjelasan alternatif, kualitas pengukuran, dan asumsi yang mendasari perbandingan.',
    objectives: [
      'Membedakan asosiasi dari hubungan sebab-akibat.',
      'Mengenali peran temporality dan penjelasan alternatif.',
      'Memahami bahwa inferensi kausal bergantung pada asumsi dan keseluruhan bukti.',
    ],
    analogy:
      'Jika rumput basah setiap kali alat penyiram menyala, keduanya berkaitan. Namun hujan juga dapat membasahi rumput. Untuk mengetahui penyebabnya, kita perlu mengetahui urutan waktu dan menyingkirkan penjelasan lain yang masuk akal—mirip cara peneliti menguji klaim kausal.',
    map: ['Paparan mendahului hasil', 'Bandingkan kondisi yang setara', 'Periksa bias dan perancu', 'Gabungkan bukti dan ketidakpastian'],
    sections: [
      {
        title: 'Asosiasi belum tentu kausal',
        paragraphs: [
          'Dua hal dapat muncul bersama karena paparan menyebabkan hasil, hasil memengaruhi paparan, faktor ketiga menyebabkan keduanya, bias pengukuran, bias seleksi, atau kebetulan. Menyebut asosiasi sebagai sebab tanpa menilai alternatif dapat menghasilkan rekomendasi yang keliru.',
          'Salah satu syarat dasar kausalitas adalah paparan harus terjadi sebelum hasil. Namun, temporality saja belum cukup: banyak faktor lain dapat menjelaskan hubungan tersebut.',
        ],
      },
      {
        title: 'Kerangka hasil potensial dan pembanding',
        paragraphs: [
          'Secara konseptual, efek kausal bagi seseorang membandingkan hasil yang akan terjadi bila orang itu terpapar dengan hasil yang akan terjadi pada orang yang sama bila ia tidak terpapar pada waktu yang sama. Kita tidak dapat mengamati kedua keadaan itu sekaligus; penelitian mencoba membangun kelompok pembanding yang mendekati keadaan alternatif tersebut.',
          'Randomisasi dapat membantu menyeimbangkan faktor yang diketahui dan tidak diketahui secara rata-rata, tetapi tidak selalu layak atau etis. Studi observasional memerlukan asumsi tambahan, pengukuran perancu yang baik, dan metode analisis yang sesuai.',
        ],
      },
      {
        title: 'Menilai kekuatan bukti',
        paragraphs: [
          'Penilaian mencakup desain, urutan waktu, besar dan ketepatan estimasi, konsistensi lintas studi, kualitas pengukuran, mekanisme yang masuk akal, kemungkinan bias, serta relevansi populasi. Kriteria seperti konsistensi atau hubungan dosis-respons dapat membantu berpikir, tetapi tidak bertindak sebagai daftar centang yang otomatis membuktikan kausalitas.',
          'Kesimpulan kausal biasanya bersifat bertahap dan terbuka untuk diperbarui ketika bukti baru muncul. Nyatakan populasi, paparan, pembanding, hasil, jangka waktu, serta asumsi agar klaim dapat dinilai.',
        ],
      },
    ],
    example:
      'Sebuah studi menemukan hubungan antara konsumsi minuman tertentu dan penyakit. Sebelum menyimpulkan sebab, peneliti memeriksa apakah konsumsi mendahului diagnosis, apakah faktor gaya hidup lain menjelaskan hubungan, apakah peserta dipilih secara berbeda, dan apakah hasil serupa muncul pada studi dengan desain lain.',
    takeaways: [
      'Asosiasi adalah petunjuk; klaim kausal memerlukan evaluasi lebih jauh.',
      'Temporality penting tetapi tidak cukup untuk membuktikan sebab.',
      'Inferensi kausal menggabungkan desain, asumsi, bias, perancu, dan keseluruhan bukti.',
    ],
    quiz: {
      question: 'Mana pernyataan yang paling tepat tentang asosiasi dan kausalitas?',
      options: ['Setiap asosiasi membuktikan sebab', 'Urutan waktu penting, tetapi belum cukup sendiri', 'Studi observasional selalu tidak berguna untuk inferensi kausal'],
      answer: 'Urutan waktu penting, tetapi belum cukup sendiri',
      explanation: 'Paparan harus mendahului hasil, tetapi perancu, bias, dan penjelasan alternatif tetap harus dinilai.',
    },
    glossary: [
      { term: 'Inferensi kausal', definition: 'Proses menilai apakah perubahan paparan menyebabkan perubahan hasil.' },
      { term: 'Counterfactual', definition: 'Keadaan hasil alternatif yang secara konsep akan terjadi pada orang yang sama di bawah paparan berbeda.' },
    ],
  }

export default lesson
