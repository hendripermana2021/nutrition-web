import type { StudyLesson } from '../lessonTypes'

const lesson: StudyLesson = {
    topic: 'Studi Kohort',
    englishTitle: 'Cohort Study',
    introduction:
      'Studi kohort mengelompokkan peserta menurut status paparan, kemudian mengamati apakah hasil kesehatan muncul. Kohort dapat diikuti ke depan secara prospektif atau diteliti menggunakan catatan masa lalu secara retrospektif. Karena status paparan mendahului hasil dalam rancangan yang baik, desain ini membantu mengkaji urutan waktu.',
    objectives: [
      'Menjelaskan pemilihan peserta dan tindak lanjut dalam studi kohort.',
      'Memahami ukuran yang dapat dihitung, seperti risiko relatif dan laju insidensi.',
      'Mengenali kehilangan tindak lanjut, perancu, dan keterbatasan desain.',
    ],
    analogy:
      'Bayangkan membagi peserta menjadi dua jalur di awal perjalanan: satu kelompok memiliki paparan, satu kelompok tidak. Peneliti mengikuti kedua jalur dan mencatat siapa yang mencapai tujuan berupa hasil kesehatan. Agar perbandingan adil, kedua jalur perlu diamati dengan cara yang serupa.',
    map: ['Pilih populasi bebas hasil', 'Kelompokkan menurut paparan', 'Ikuti waktu', 'Bandingkan kasus baru'],
    sections: [
      {
        title: 'Susunan dan arah waktu',
        paragraphs: [
          'Pada awal kohort, peserta umumnya belum mengalami hasil yang sedang diteliti. Mereka dikelompokkan menurut paparan, lalu diikuti selama periode tertentu untuk mencatat kasus baru. Kohort prospektif mengumpulkan tindak lanjut setelah penelitian dimulai; kohort retrospektif menggunakan data yang sudah tersedia untuk membangun paparan dan tindak lanjut masa lalu.',
          'Desain ini dapat mempelajari beberapa hasil dari satu paparan. Namun, hasil yang jarang terjadi atau membutuhkan waktu sangat lama mungkin membuat kohort mahal, besar, atau memerlukan tindak lanjut panjang.',
        ],
      },
      {
        title: 'Ukuran yang dapat dihitung',
        paragraphs: [
          'Karena kasus baru diamati, kohort dapat menghitung insidensi pada kelompok terpapar dan tidak terpapar. Risiko relatif membandingkan risiko kumulatif kedua kelompok; laju insidensi dapat dibandingkan menggunakan person-time. Perbedaan risiko menunjukkan selisih absolut, yang sering lebih mudah diterjemahkan ke dampak populasi.',
          'Contoh rumus sederhana: risiko relatif = risiko pada kelompok terpapar ÷ risiko pada kelompok tidak terpapar. Nilai 1 berarti risiko terukur sama; di atas 1 menunjukkan lebih tinggi dan di bawah 1 lebih rendah dalam data tersebut. Ini bukan bukti kausal dengan sendirinya.',
        ],
      },
      {
        title: 'Tantangan dalam tindak lanjut',
        paragraphs: [
          'Peserta dapat pindah, berhenti merespons, meninggal karena sebab lain, atau data paparannya berubah. Kehilangan tindak lanjut dapat menimbulkan bias bila peluang keluar berkaitan dengan paparan dan hasil. Peneliti perlu menjaga pengukuran hasil tetap konsisten dan memperhitungkan perancu.',
          'Kohort retrospektif dapat lebih cepat dan hemat, tetapi mutu kesimpulannya bergantung pada kelengkapan serta akurasi catatan lama. Tidak adanya data bukan berarti paparan tidak terjadi.',
        ],
      },
    ],
    example:
      'Peneliti memilih orang tanpa penyakit tertentu, mencatat apakah mereka terpapar asap rokok, lalu mengikuti kedua kelompok selama beberapa tahun untuk mengamati kasus baru. Ia membandingkan risiko atau laju kejadian dan memeriksa faktor seperti usia serta paparan lain. Contoh ini menjelaskan desain, bukan hasil penelitian nyata.',
    takeaways: [
      'Kohort dimulai dari paparan dan mengamati hasil dari waktu ke waktu.',
      'Dapat mengukur insidensi dan beberapa hasil dari satu paparan.',
      'Perancu, kualitas data, dan kehilangan tindak lanjut dapat memengaruhi hasil.',
    ],
    quiz: {
      question: 'Studi kohort biasanya memulai perbandingan dengan mengelompokkan peserta menurut...',
      options: ['Status paparan', 'Status hasil saja setelah kasus muncul', 'Penyakit yang diingat peserta tanpa kelompok pembanding'],
      answer: 'Status paparan',
      explanation: 'Kohort membandingkan kelompok terpapar dan tidak terpapar, lalu mengamati hasil selama tindak lanjut.',
    },
    glossary: [
      { term: 'Kohort', definition: 'Kelompok orang yang diikuti untuk mengamati kejadian atau perubahan kesehatan.' },
      { term: 'Kehilangan tindak lanjut', definition: 'Peserta yang tidak lagi dapat diamati selama penelitian berjalan.' },
    ],
  }

export default lesson
