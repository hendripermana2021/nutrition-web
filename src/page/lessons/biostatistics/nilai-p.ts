import type { StudyLesson } from '../lessonTypes'

const lesson: StudyLesson = {
    topic: 'Nilai-p',
    englishTitle: 'p-values',
    introduction:
      'Nilai-p adalah probabilitas memperoleh data yang sama ekstremnya atau lebih ekstrem daripada yang diamati, jika hipotesis nol dan asumsi model benar. Nilai-p bukan peluang hipotesis nol benar, bukan ukuran besar efek, dan tidak menunjukkan apakah hasil penting bagi pasien atau masyarakat.',
    objectives: [
      'Menyebutkan definisi nilai-p dengan tepat.',
      'Menghindari beberapa salah tafsir yang umum.',
      'Membaca nilai-p bersama ukuran efek, interval, dan desain.',
    ],
    analogy:
      'Nilai-p seperti menilai seberapa mengejutkan hasil undian jika semua kupon benar-benar memiliki peluang sama. Hasil yang mengejutkan membuat kita meninjau asumsi, tetapi tidak sendirinya menunjukkan penyebab kejutan atau seberapa besar dampaknya.',
    map: ['Anggap H₀ dan model benar', 'Bandingkan data dengan hasil ekstrem', 'Nilai kompatibilitas', 'Kaji ukuran efek dan konteks'],
    sections: [
      {
        title: 'Definisi yang tepat',
        paragraphs: [
          'Nilai-p dihitung dengan mengasumsikan H₀ serta model statistik tertentu. Nilai kecil berarti data yang diamati—atau yang lebih ekstrem—relatif tidak sering muncul di bawah asumsi itu. Ia mengukur kompatibilitas data dengan model nol, bukan probabilitas bahwa hipotesis ilmiah benar.',
          'Nilai-p dipengaruhi besar efek, ukuran sampel, variasi, dan asumsi. Efek kecil dapat menghasilkan nilai-p kecil pada sampel sangat besar; efek yang cukup besar dapat menghasilkan nilai-p besar pada sampel kecil dan tidak presisi.',
        ],
      },
      {
        title: 'Salah tafsir yang perlu dihindari',
        paragraphs: [
          'p=0,03 bukan berarti peluang H₀ benar adalah 3%, bukan berarti peluang hasil terjadi “karena kebetulan” adalah 3%, dan bukan berarti efek penting. p>0,05 juga tidak membuktikan tidak ada hubungan.',
          'Ambang 0,05 bukan garis pemisah alamiah antara kebenaran dan kesalahan. Nilai tepat, ukuran efek, interval kepercayaan, rencana analisis, dan bukti lain perlu dipertimbangkan.',
        ],
      },
      {
        title: 'Banyak pengujian dan pelaporan',
        paragraphs: [
          'Melakukan banyak uji meningkatkan peluang menemukan setidaknya satu hasil kecil secara kebetulan. Tetapkan hasil primer, rencana analisis, dan pendekatan koreksi bila banyak perbandingan memang diperlukan.',
          'Laporkan analisis yang direncanakan dan eksploratif secara berbeda. Jangan hanya menyajikan hasil yang melewati ambang; seleksi pelaporan membuat bukti tampak lebih kuat daripada kenyataannya.',
        ],
      },
    ],
    example:
      'Jika p=0,03 untuk suatu perbandingan, artinya—dengan H₀ dan asumsi uji benar—hasil setidaknya seekstrem yang diamati memiliki peluang 3% menurut model. Untuk memahami arti temuan, tetap periksa besarnya selisih dan interval kepercayaan.',
    takeaways: [
      'Nilai-p mengukur kompatibilitas data dengan H₀ dan asumsi model.',
      'Nilai-p bukan peluang H₀ benar atau ukuran besar efek.',
      'Laporkan bersama estimasi, interval, rencana analisis, dan konteks.',
    ],
    quiz: {
      question: 'Jika p=0,03, pernyataan mana yang benar?',
      options: ['Dengan H₀ dan asumsi model benar, peluang hasil setidaknya seekstrem ini adalah 3%', 'H₀ memiliki peluang 3% untuk benar', 'Efeknya pasti besar dan penting'],
      answer: 'Dengan H₀ dan asumsi model benar, peluang hasil setidaknya seekstrem ini adalah 3%',
      explanation: 'Nilai-p didefinisikan dengan H₀ dan model sebagai asumsi; ia bukan probabilitas H₀ atau ukuran efek.',
    },
    glossary: [
      { term: 'Nilai-p', definition: 'Peluang mendapatkan hasil setidaknya seekstrem data yang diamati jika H₀ dan asumsi model benar.' },
      { term: 'Signifikansi statistik', definition: 'Label keputusan berdasarkan aturan uji yang ditetapkan; tidak sama dengan pentingnya klinis.' },
    ],
  }

export default lesson
