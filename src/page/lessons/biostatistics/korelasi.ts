import type { StudyLesson } from '../lessonTypes'

const lesson: StudyLesson = {
    topic: 'Korelasi',
    englishTitle: 'Correlation',
    introduction:
      'Korelasi mengukur arah dan kekuatan pola hubungan antara dua variabel. Korelasi Pearson merangkum hubungan linear untuk variabel numerik; korelasi Spearman menggunakan peringkat dan menilai hubungan monoton. Korelasi tidak membuktikan sebab-akibat.',
    objectives: [
      'Menafsirkan arah dan kekuatan koefisien korelasi.',
      'Membedakan Pearson dan Spearman secara dasar.',
      'Mengenali dampak pencilan, pola nonlinier, dan rentang data.',
    ],
    analogy:
      'Korelasi seperti melihat apakah dua orang cenderung bergerak searah saat berjalan. Jika satu bertambah dan yang lain juga cenderung bertambah, hubungannya positif; bila satu naik dan yang lain turun, negatif. Namun kita belum tahu siapa yang memimpin atau apakah ada faktor ketiga.',
    map: ['Plotkan pasangan nilai', 'Periksa bentuk hubungan', 'Pilih koefisien', 'Tafsirkan tanpa klaim sebab'],
    formula: 'Koefisien Pearson r berada antara −1 dan +1',
    sections: [
      {
        title: 'Arah dan kekuatan hubungan',
        paragraphs: [
          'Koefisien korelasi Pearson r berkisar dari −1 sampai +1. Tanda positif menunjukkan kecenderungan bergerak searah; tanda negatif berlawanan arah; nilai dekat nol berarti tidak ada hubungan linear kuat yang terukur, tetapi hubungan nonlinier masih mungkin ada.',
          'Besarnya r tidak memiliki batas universal untuk disebut “kuat” atau “lemah”; konteks bidang dan kualitas data penting. Korelasi juga tidak menunjukkan bahwa perubahan satu variabel menyebabkan perubahan yang lain.',
        ],
      },
      {
        title: 'Pearson atau Spearman?',
        paragraphs: [
          'Pearson merangkum hubungan linear dan sensitif terhadap pencilan. Spearman menghitung korelasi pada peringkat dan dapat sesuai untuk data ordinal atau hubungan monoton yang tidak harus linear.',
          'Buat scatterplot terlebih dahulu. Koefisien tunggal dapat menyembunyikan kurva, klaster, atau pencilan yang mendominasi pola.',
        ],
      },
      {
        title: 'Batas interpretasi',
        paragraphs: [
          'Korelasi dipengaruhi rentang nilai, kesalahan pengukuran, pencilan, dan karakteristik sampel. Korelasi yang rendah pada rentang terbatas tidak berarti tidak ada hubungan pada populasi dengan rentang lebih luas.',
          'Hubungan dapat muncul karena sebab langsung, arah terbalik, perancu, seleksi, atau kebetulan. Untuk pertanyaan prediksi atau kausal, metode dan asumsi tambahan diperlukan.',
        ],
      },
    ],
    example:
      'Jam belajar dan nilai ujian dapat berkorelasi positif pada satu kelompok. Ini tidak membuktikan bahwa menambah jam selalu menyebabkan nilai meningkat; pengetahuan awal, kualitas belajar, dan dukungan lain bisa memengaruhi keduanya.',
    takeaways: [
      'Korelasi mengukur pola hubungan, terutama hubungan linear pada Pearson.',
      'Plot data sebelum menafsirkan koefisien.',
      'Korelasi tidak menyatakan arah sebab dan dapat dipengaruhi perancu.',
    ],
    quiz: {
      question: 'Apa yang ditunjukkan korelasi Pearson r = −0,8 secara umum?',
      options: ['Hubungan linear negatif yang kuat dalam data, bukan bukti sebab', 'Tidak ada hubungan sama sekali', 'Satu variabel pasti menyebabkan yang lain'],
      answer: 'Hubungan linear negatif yang kuat dalam data, bukan bukti sebab',
      explanation: 'Tanda negatif menunjukkan arah berlawanan dan magnitudo 0,8 menunjukkan hubungan linear cukup kuat pada data, tetapi bukan kausalitas.',
    },
    glossary: [
      { term: 'Korelasi Pearson', definition: 'Ukuran arah dan kekuatan hubungan linear antara dua variabel numerik.' },
      { term: 'Korelasi Spearman', definition: 'Ukuran asosiasi berbasis peringkat yang menilai pola monoton.' },
    ],
  }

export default lesson
