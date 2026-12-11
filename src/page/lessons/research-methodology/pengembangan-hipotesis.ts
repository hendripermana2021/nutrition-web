import type { StudyLesson } from '../lessonTypes'

const lesson: StudyLesson = {
    topic: 'Pengembangan Hipotesis',
    englishTitle: 'Hypothesis Development',
    introduction:
      'Hipotesis adalah pernyataan yang dapat diuji mengenai dugaan hubungan, perbedaan, atau efek. Hipotesis yang baik berasal dari pertanyaan dan teori atau bukti sebelumnya, menyebutkan variabel yang relevan, serta dapat diperiksa dengan data. Hipotesis bukan janji bahwa hasil tertentu pasti ditemukan.',
    objectives: [
      'Membedakan hipotesis nol dan hipotesis alternatif.',
      'Menyusun hipotesis yang spesifik dan dapat diuji.',
      'Memahami keterbatasan pengujian signifikansi statistik.',
    ],
    analogy:
      'Hipotesis seperti perkiraan cuaca sebelum berangkat. Perkiraan membantu menentukan apa yang perlu diamati, tetapi data cuaca nyata tetap yang menentukan apakah perkiraan didukung. Jika perkiraan tidak cocok, kita memperbarui pemahaman—bukan mengubah catatan cuaca.',
    map: ['Pertanyaan dan teori', 'Hipotesis terukur', 'Rencana pengujian', 'Bukti dan ketidakpastian'],
    sections: [
      {
        title: 'Hipotesis nol dan alternatif',
        paragraphs: [
          'Hipotesis nol (H₀) biasanya menyatakan tidak ada perbedaan atau hubungan pada parameter yang ditentukan. Hipotesis alternatif (H₁ atau Ha) menyatakan ada perbedaan atau hubungan. Bentuk persisnya bergantung pada pertanyaan dan analisis.',
          'Hipotesis dapat bersifat berarah bila dasar ilmiahnya cukup kuat untuk memprediksi arah, atau tidak berarah bila hanya menyatakan adanya perbedaan. Pemilihan arah perlu dilakukan sebelum melihat hasil, bukan setelah mengetahui kelompok mana yang lebih tinggi.',
        ],
      },
      {
        title: 'Buat hipotesis dapat diuji',
        paragraphs: [
          'Sebutkan populasi, paparan atau intervensi, hasil, dan arah hubungan bila relevan. “Tidur yang baik meningkatkan kesehatan” terlalu luas; hipotesis operasional dapat menyebut hubungan antara durasi tidur yang diukur dengan instrumen tertentu dan skor konsentrasi pada populasi serta periode yang jelas.',
          'Hipotesis statistik menautkan klaim substantif dengan parameter yang dapat dianalisis. Tetapkan hasil utama dan analisis yang direncanakan agar peneliti tidak memilih hanya hasil yang tampak signifikan.',
        ],
      },
      {
        title: 'Menafsirkan hasil uji dengan hati-hati',
        paragraphs: [
          'Nilai p bukan probabilitas bahwa hipotesis nol benar, dan bukan ukuran besar atau pentingnya efek. Hasil yang tidak signifikan tidak membuktikan bahwa efek sama sekali tidak ada; data mungkin kurang presisi atau ukuran sampel terbatas.',
          'Laporkan estimasi efek dan interval kepercayaan, serta makna praktisnya. Hipotesis membantu mengarahkan pengujian, tetapi kesimpulan tetap mempertimbangkan desain, kualitas data, asumsi, dan bukti lain.',
        ],
      },
    ],
    example:
      'Pertanyaan: apakah program istirahat terjadwal berkaitan dengan penurunan kelelahan perawat? Hipotesis alternatif dapat menyatakan bahwa skor kelelahan rata-rata setelah program lebih rendah dibanding kelompok pembanding pada akhir tindak lanjut. Skor, waktu, populasi, dan pembanding harus didefinisikan.',
    takeaways: [
      'Hipotesis menyatakan dugaan yang dapat diperiksa, bukan kepastian hasil.',
      'H₀ dan Ha harus sesuai dengan pertanyaan serta ukuran yang direncanakan.',
      'Nilai p tidak menggantikan estimasi efek, interval kepercayaan, dan relevansi praktis.',
    ],
    quiz: {
      question: 'Pernyataan mana yang benar tentang hasil tidak signifikan?',
      options: ['Selalu membuktikan tidak ada efek sama sekali', 'Tidak otomatis membuktikan tidak ada efek; presisi dan desain juga perlu dinilai', 'Membuktikan hipotesis alternatif benar'],
      answer: 'Tidak otomatis membuktikan tidak ada efek; presisi dan desain juga perlu dinilai',
      explanation: 'Hasil tidak signifikan dapat mencerminkan efek kecil, data yang tidak presisi, atau ukuran sampel yang terbatas; interpretasi memerlukan konteks.',
    },
    glossary: [
      { term: 'Hipotesis nol (H₀)', definition: 'Pernyataan acuan yang biasanya menyatakan tidak ada perbedaan atau hubungan pada parameter tertentu.' },
      { term: 'Hipotesis alternatif (Ha)', definition: 'Pernyataan yang mewakili perbedaan atau hubungan yang ingin dinilai.' },
    ],
  }

export default lesson
