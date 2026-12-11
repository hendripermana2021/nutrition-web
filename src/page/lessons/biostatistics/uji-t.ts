import type { StudyLesson } from '../lessonTypes'

const lesson: StudyLesson = {
    topic: 'Uji-t',
    englishTitle: 't-test',
    introduction:
      'Uji-t adalah keluarga metode parametrik untuk menilai perbedaan mean, dengan ketidakpastian diperkirakan dari data. Jenisnya harus sesuai rancangan: satu sampel, dua kelompok independen, atau pengukuran berpasangan. Hasil sebaiknya disertai selisih mean dan interval kepercayaan.',
    objectives: [
      'Membedakan uji-t satu sampel, independen, dan berpasangan.',
      'Memahami asumsi dan pilihan Welch.',
      'Menafsirkan selisih mean, bukan hanya nilai-p.',
    ],
    analogy:
      'Uji-t seperti membandingkan dua tim dengan memperhatikan bukan hanya skor rata-rata, tetapi juga keragaman skor dan jumlah pemain. Selisih yang sama lebih meyakinkan jika pengukuran stabil dan data cukup, daripada jika variasinya sangat lebar.',
    map: ['Tentukan struktur kelompok', 'Pilih jenis uji-t', 'Periksa asumsi', 'Laporkan selisih dan interval'],
    formula: 'Statistik t secara umum = (estimasi selisih − nilai H₀) ÷ standard error selisih',
    sections: [
      {
        title: 'Pilih jenis uji yang tepat',
        paragraphs: [
          'Uji-t satu sampel membandingkan mean satu kelompok dengan nilai acuan. Uji-t dua sampel independen membandingkan kelompok berbeda orang. Uji-t berpasangan menganalisis perbedaan dalam pasangan terkait, misalnya pengukuran sebelum dan sesudah pada orang yang sama.',
          'Untuk dua kelompok independen, uji-t Welch tidak mengasumsikan varians kedua kelompok sama dan sering menjadi pilihan yang wajar. Uji-t Student dengan varians gabungan memerlukan asumsi tambahan.',
        ],
      },
      {
        title: 'Asumsi dan pemeriksaan',
        paragraphs: [
          'Outcome harus numerik; pengamatan antarunit harus independen untuk uji sederhana; distribusi atau residual/perbedaan sebaiknya tidak terlalu menyimpang dari kondisi yang diperlukan, terutama pada sampel kecil. Pencilan dapat sangat memengaruhi mean dan hasil.',
          'Pada uji berpasangan, yang dianalisis adalah selisih dalam pasangan. Data berulang yang lebih kompleks mungkin membutuhkan model lain. Jika distribusi sangat miring atau skala ordinal, pertimbangkan pendekatan alternatif yang sesuai pertanyaan.',
        ],
      },
      {
        title: 'Laporkan makna hasil',
        paragraphs: [
          'Laporkan mean tiap kelompok, selisih mean, interval kepercayaan, dan metode uji. Nilai-p saja tidak menunjukkan besar perbedaan atau apakah perbedaan bermakna secara praktis.',
          'Periksa satuan dan arah pengurangan. “Kelompok A minus B” memberi tanda selisih yang berbeda dari “B minus A”; jelaskan arah agar pembaca tidak salah menafsirkan.',
        ],
      },
    ],
    example:
      'Untuk menguji perubahan tekanan darah sebelum dan sesudah konseling pada peserta yang sama, hitung selisih tiap orang dan gunakan pendekatan berpasangan. Menganggap dua pengukuran sebagai kelompok independen akan mengabaikan hubungan dalam individu.',
    takeaways: [
      'Jenis uji-t mengikuti struktur data: satu sampel, independen, atau berpasangan.',
      'Welch tidak memerlukan asumsi varians sama pada dua kelompok independen.',
      'Sajikan selisih mean dan interval kepercayaan beserta nilai-p.',
    ],
    quiz: {
      question: 'Pengukuran tekanan darah sebelum dan sesudah pada orang yang sama biasanya memerlukan...',
      options: ['Uji-t berpasangan', 'Uji-t dua sampel independen', 'Uji chi-kuadrat'],
      answer: 'Uji-t berpasangan',
      explanation: 'Dua pengukuran berasal dari peserta yang sama, sehingga analisis mempertimbangkan pasangan atau selisih dalam individu.',
    },
    glossary: [
      { term: 'Uji-t berpasangan', definition: 'Uji mean untuk dua pengukuran yang terhubung, seperti sebelum-sesudah pada orang yang sama.' },
      { term: 'Uji-t Welch', definition: 'Uji-t dua kelompok independen yang tidak mensyaratkan varians populasi sama.' },
    ],
  }

export default lesson
