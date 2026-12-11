import type { StudyLesson } from '../lessonTypes'

const lesson: StudyLesson = {
    topic: 'Epidemiologi Analitik',
    englishTitle: 'Analytical Epidemiology',
    introduction:
      'Epidemiologi analitik menguji apakah suatu paparan berkaitan dengan hasil kesehatan dengan membandingkan kelompok. Peneliti menetapkan paparan, hasil, populasi, dan ukuran asosiasi, lalu menilai apakah perbedaan yang terlihat mungkin dipengaruhi bias, perancu, kebetulan, atau keterbatasan desain.',
    objectives: [
      'Membedakan deskripsi dari pengujian hipotesis.',
      'Memahami peran kelompok pembanding dan ukuran asosiasi.',
      'Menafsirkan asosiasi secara hati-hati tanpa langsung menyebutnya sebab.',
    ],
    analogy:
      'Bayangkan ingin mengetahui apakah payung membantu orang tetap kering. Kita membandingkan orang yang memakai payung dengan yang tidak, tetapi perlu memperhatikan bahwa hujan memengaruhi keputusan membawa payung sekaligus kemungkinan basah. Faktor hujan itu dapat mengacaukan perbandingan—contoh sederhana mengapa pembanding saja belum cukup.',
    map: ['Pertanyaan', 'Paparan dan hasil', 'Kelompok pembanding', 'Ukuran asosiasi dan evaluasi bias'],
    sections: [
      {
        title: 'Merumuskan pertanyaan analitik',
        paragraphs: [
          'Pertanyaan analitik menetapkan populasi, paparan atau intervensi, pembanding, hasil kesehatan, dan rentang waktu. Definisi yang terukur penting: siapa dianggap terpapar, bagaimana hasil ditentukan, kapan pengukuran dilakukan, dan siapa yang memenuhi syarat masuk penelitian.',
          'Hipotesis sebaiknya dibuat sebelum melihat hasil utama agar analisis tidak sekadar memilih pola yang kebetulan tampak menarik. Protokol yang jelas juga membantu pembaca memahami keputusan penelitian.',
        ],
      },
      {
        title: 'Mengapa perlu kelompok pembanding?',
        paragraphs: [
          'Angka suatu kelompok saja sulit ditafsirkan tanpa mengetahui apa yang mungkin terjadi pada kelompok serupa dengan paparan berbeda. Kelompok pembanding membantu mengukur perbedaan frekuensi hasil, tetapi harus dipilih dan diukur dengan cara yang sebanding.',
          'Perbandingan dapat menggunakan rasio atau selisih, misalnya risiko relatif atau perbedaan risiko. Ukuran yang dipilih harus sesuai dengan desain dan pertanyaan; ukuran relatif yang besar belum tentu berarti dampak absolut yang besar bila hasil jarang terjadi.',
        ],
      },
      {
        title: 'Menilai penjelasan alternatif',
        paragraphs: [
          'Asosiasi yang terlihat dapat dipengaruhi bias pemilihan peserta, kesalahan pengukuran, perancu, atau variasi acak. Peneliti merancang studi dan analisis untuk mengurangi masalah tersebut, tetapi tidak ada satu teknik statistik yang dapat memperbaiki semua kelemahan pengumpulan data.',
          'Bukti analitik biasanya ditafsirkan bersama urutan waktu, konsistensi temuan, mekanisme yang masuk akal, kualitas pengukuran, dan hasil penelitian lain. Kesimpulan perlu mencerminkan ketidakpastian, bukan hanya nilai p.',
        ],
      },
    ],
    example:
      'Peneliti membandingkan kejadian penyakit pada pekerja yang terpapar bahan tertentu dan yang tidak terpapar. Ia perlu memeriksa apakah kedua kelompok berbeda dalam usia, pekerjaan lain, atau kebiasaan yang juga berkaitan dengan penyakit. Hasilnya menunjukkan asosiasi setelah analisis, tetapi interpretasi kausal tetap membutuhkan penilaian menyeluruh.',
    takeaways: [
      'Studi analitik menguji hipotesis dengan membandingkan kelompok.',
      'Kelompok pembanding harus relevan dan diukur dengan cara yang sebanding.',
      'Asosiasi perlu dinilai bersama bias, perancu, kebetulan, dan urutan waktu.',
    ],
    quiz: {
      question: 'Apa ciri utama epidemiologi analitik?',
      options: ['Membandingkan kelompok untuk menguji hipotesis', 'Hanya menghitung jumlah kasus tanpa pembanding', 'Mendeskripsikan satu pasien secara klinis'],
      answer: 'Membandingkan kelompok untuk menguji hipotesis',
      explanation: 'Pendekatan analitik menggunakan kelompok pembanding untuk menilai hubungan paparan dan hasil kesehatan.',
    },
    glossary: [
      { term: 'Paparan', definition: 'Faktor, perilaku, kondisi, atau intervensi yang diteliti hubungannya dengan hasil kesehatan.' },
      { term: 'Ukuran asosiasi', definition: 'Ukuran perbandingan kejadian hasil antara kelompok, misalnya rasio risiko atau odds ratio.' },
    ],
  }

export default lesson
