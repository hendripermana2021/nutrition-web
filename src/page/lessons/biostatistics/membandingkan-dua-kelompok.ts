import type { StudyLesson } from '../lessonTypes'

const lesson: StudyLesson = {
    topic: 'Membandingkan Dua Kelompok',
    englishTitle: 'Comparing Two Groups',
    introduction:
      'Membandingkan dua kelompok dimulai dengan menentukan jenis outcome, hubungan antar peserta, dan pertanyaan yang ingin dijawab. Kelompok dapat independen atau berpasangan; outcome dapat berupa numerik, kategorik, ordinal, atau waktu-ke-kejadian. Tidak ada satu uji yang tepat untuk semua situasi.',
    objectives: [
      'Membedakan dua kelompok independen dan berpasangan.',
      'Memilih ukuran perbandingan berdasarkan jenis outcome.',
      'Melaporkan besar perbedaan dan ketidakpastiannya.',
    ],
    analogy:
      'Sebelum membandingkan dua tim, pastikan apakah anggotanya orang berbeda atau pasangan orang yang sama sebelum dan sesudah latihan. Cara menghitung perbedaan bergantung pada hubungan antaranggota dan jenis skor yang dibandingkan.',
    map: ['Tentukan outcome', 'Tentukan independen/berpasangan', 'Pilih estimasi dan metode', 'Laporkan efek dan interval'],
    sections: [
      {
        title: 'Kenali struktur kelompok',
        paragraphs: [
          'Kelompok independen terdiri dari orang berbeda yang tidak dipasangkan secara alami. Data berpasangan muncul dari pengukuran berulang pada orang yang sama atau pasangan yang dicocokkan. Mengabaikan pasangan dapat membuang informasi atau menghasilkan estimasi ketidakpastian yang salah.',
          'Tentukan unit analisis dan apakah ada pengelompokan tambahan, misalnya pasien dalam klinik. Desain dan proses pengumpulan data menentukan metode, bukan hanya bentuk tabel akhir.',
        ],
      },
      {
        title: 'Sesuaikan metode dengan outcome',
        paragraphs: [
          'Outcome numerik dapat dibandingkan menggunakan selisih mean atau median sesuai distribusi dan tujuan. Outcome kategorik dapat dibandingkan dengan selisih proporsi, rasio risiko, odds ratio, atau uji yang sesuai tabel. Data ordinal dan waktu-ke-kejadian memerlukan ukuran serta metode tersendiri.',
          'Uji-t, uji chi-kuadrat, metode nonparametrik, atau model regresi menjawab pertanyaan berbeda dan memiliki asumsi. Pilih metode berdasarkan estimand, desain, dan sifat data.',
        ],
      },
      {
        title: 'Laporkan ukuran efek, bukan hanya uji',
        paragraphs: [
          'Sajikan ukuran tiap kelompok, perbedaan atau rasio, interval kepercayaan, dan jumlah peserta yang dianalisis. Nilai-p saja tidak menunjukkan seberapa besar atau relevan perbedaan.',
          'Periksa apakah data hilang atau kehilangan tindak lanjut berbeda antarkelompok. Perbandingan yang tampak sederhana dapat bias bila proses pemilihan atau pengukuran berbeda.',
        ],
      },
    ],
    example:
      'Untuk membandingkan tekanan darah pada kelompok terapi A dan B yang berisi orang berbeda, gunakan pendekatan dua kelompok independen. Jika tekanan darah diukur pada pasien yang sama sebelum dan sesudah terapi, gunakan analisis berpasangan atau model berulang.',
    takeaways: [
      'Tentukan apakah kelompok independen atau berpasangan sebelum memilih uji.',
      'Jenis outcome dan desain menentukan ukuran efek serta metode.',
      'Laporkan perbedaan, interval, ukuran kelompok, dan data hilang.',
    ],
    quiz: {
      question: 'Apa yang paling penting ditentukan sebelum memilih uji perbandingan dua kelompok?',
      options: ['Jenis outcome dan apakah pengamatan independen atau berpasangan', 'Warna grafik yang akan dipakai', 'Apakah nilai-p yang diinginkan lebih kecil dari 0,05'],
      answer: 'Jenis outcome dan apakah pengamatan independen atau berpasangan',
      explanation: 'Struktur data dan jenis outcome menentukan estimasi serta metode yang sesuai.',
    },
    glossary: [
      { term: 'Kelompok independen', definition: 'Kelompok peserta berbeda tanpa pasangan pengukuran yang terkait.' },
      { term: 'Data berpasangan', definition: 'Pengamatan yang terhubung, seperti pengukuran pada orang yang sama atau pasangan yang dicocokkan.' },
    ],
  }

export default lesson
