import type { StudyLesson } from '../lessonTypes'

const lesson: StudyLesson = {
    topic: 'Uji Hipotesis',
    englishTitle: 'Hypothesis Testing',
    introduction:
      'Uji hipotesis adalah prosedur untuk menilai seberapa cocok data dengan hipotesis nol di bawah asumsi tertentu. Hasil uji perlu dibaca bersama ukuran efek, interval kepercayaan, kualitas desain, dan konteks—bukan sebagai stempel “benar” atau “salah”.',
    objectives: [
      'Mengenali hipotesis nol, alternatif, dan tingkat signifikansi.',
      'Memahami kesalahan tipe I, tipe II, dan daya.',
      'Menafsirkan hasil uji bersama estimasi dan ketidakpastian.',
    ],
    analogy:
      'Uji hipotesis seperti alarm asap. Alarm yang berbunyi tidak membuktikan pasti ada kebakaran; ia menunjukkan data cukup tidak biasa di bawah kondisi “tidak ada api” sehingga perlu diperiksa. Alarm yang tidak berbunyi juga tidak membuktikan kebakaran mustahil terjadi.',
    map: ['Nyatakan H₀ dan Ha', 'Tetapkan analisis/alpha', 'Hitung statistik uji', 'Tafsirkan bukti dan efek'],
    sections: [
      {
        title: 'Hipotesis dan statistik uji',
        paragraphs: [
          'Hipotesis nol (H₀) menyatakan nilai acuan atau tidak ada perbedaan pada parameter; hipotesis alternatif (Ha) menyatakan perbedaan atau hubungan yang dinilai. Statistik uji merangkum jarak hasil data dari apa yang diharapkan di bawah H₀ relatif terhadap variasi sampling.',
          'Tingkat signifikansi alpha, misalnya 0,05, adalah batas keputusan yang ditetapkan sebelumnya untuk kesalahan tipe I dalam kerangka uji tertentu. Alpha bukan peluang bahwa H₀ benar.',
        ],
      },
      {
        title: 'Kesalahan tipe I, tipe II, dan daya',
        paragraphs: [
          'Kesalahan tipe I terjadi saat H₀ ditolak padahal benar; kesalahan tipe II terjadi saat H₀ tidak ditolak padahal alternatif tertentu benar. Daya adalah peluang mendeteksi efek yang ditetapkan bila efek itu benar ada, menurut asumsi perhitungan.',
          'Keputusan dipengaruhi ukuran sampel, variasi, besar efek, kualitas pengukuran, dan alpha. Mengubah alpha setelah melihat hasil atau melakukan banyak uji tanpa rencana dapat meningkatkan peluang temuan positif kebetulan.',
        ],
      },
      {
        title: 'Keputusan bukan ukuran pentingnya efek',
        paragraphs: [
          '“Tidak menolak H₀” bukan bukti bahwa dua kelompok identik. Bisa jadi estimasi tidak presisi. Untuk menilai apakah perbedaan yang bermakna dapat dikesampingkan, diperlukan desain dan pendekatan seperti uji ekuivalensi atau noninferioritas dengan batas yang ditetapkan sebelumnya.',
          'Laporkan estimasi efek, interval kepercayaan, nilai-p bila relevan, dan makna praktis. Kesimpulan juga perlu mengakui bias, asumsi, serta keterbatasan studi.',
        ],
      },
    ],
    example:
      'Sebuah uji membandingkan skor sebelum dan sesudah program. H₀ menyatakan tidak ada perubahan rerata; Ha menyatakan ada perubahan. Jika hasil tidak signifikan, tim tetap melihat selisih yang diperkirakan dan intervalnya untuk menilai apakah data cukup presisi.',
    takeaways: [
      'Uji hipotesis menilai kompatibilitas data dengan H₀ di bawah asumsi.',
      'Alpha, daya, dan kesalahan tipe I/II adalah konsep berbeda.',
      'Keputusan uji tidak menggantikan ukuran efek dan interval kepercayaan.',
    ],
    quiz: {
      question: 'Apa arti “tidak menolak hipotesis nol” yang paling tepat?',
      options: ['Data belum memberi bukti cukup untuk menolaknya; bukan bukti pasti bahwa efek nol', 'Hipotesis nol terbukti benar', 'Semua kelompok pasti identik'],
      answer: 'Data belum memberi bukti cukup untuk menolaknya; bukan bukti pasti bahwa efek nol',
      explanation: 'Hasil tidak signifikan dapat mencerminkan tidak adanya efek atau ketidakpastian yang besar; estimasi dan interval perlu dinilai.',
    },
    glossary: [
      { term: 'Alpha', definition: 'Tingkat signifikansi yang ditetapkan sebagai batas kesalahan tipe I dalam prosedur uji.' },
      { term: 'Daya', definition: 'Peluang mendeteksi efek tertentu jika efek tersebut benar ada menurut asumsi.' },
    ],
  }

export default lesson
