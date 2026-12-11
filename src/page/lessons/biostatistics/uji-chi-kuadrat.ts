import type { StudyLesson } from '../lessonTypes'

const lesson: StudyLesson = {
    topic: 'Uji Chi-kuadrat',
    englishTitle: 'Chi-square',
    introduction:
      'Uji chi-kuadrat (χ²) membandingkan frekuensi kategorik yang diamati dengan frekuensi yang diharapkan menurut hipotesis tertentu. Uji ini dapat menilai asosiasi dua variabel kategorik atau kesesuaian distribusi dengan proporsi acuan.',
    objectives: [
      'Membedakan uji independensi dan uji kesesuaian.',
      'Memahami frekuensi harapan dan struktur tabel kontingensi.',
      'Memilih alternatif saat data jarang atau asumsi tidak terpenuhi.',
    ],
    analogy:
      'Bayangkan menyusun balok ke beberapa kotak warna. Uji chi-kuadrat menilai apakah jumlah balok pada tiap kotak jauh berbeda dari jumlah yang diharapkan jika pola tertentu—misalnya tidak ada hubungan—berlaku.',
    map: ['Susun tabel frekuensi', 'Hitung frekuensi harapan', 'Bandingkan observasi dan harapan', 'Tafsirkan asosiasi dan ukuran efek'],
    formula: 'χ² = Σ (frekuensi teramati − frekuensi harapan)² ÷ frekuensi harapan',
    sections: [
      {
        title: 'Dua penggunaan umum',
        paragraphs: [
          'Uji independensi menilai apakah dua variabel kategorik berasosiasi dalam tabel kontingensi. Uji kesesuaian membandingkan satu distribusi kategori dengan proporsi yang telah ditentukan.',
          'Uji ini bekerja pada hitungan/frekuensi, bukan langsung pada persentase. Tabel perlu disusun sehingga setiap unit berkontribusi pada kategori yang sesuai dan pengamatan independen menurut desain sederhana.',
        ],
      },
      {
        title: 'Frekuensi harapan dan sel kecil',
        paragraphs: [
          'Frekuensi harapan dihitung di bawah hipotesis nol. Pendekatan chi-kuadrat mengandalkan aproksimasi yang dapat kurang baik bila frekuensi harapan sangat kecil atau tabel jarang.',
          'Untuk tabel 2×2 dengan data kecil, uji eksak Fisher sering dipertimbangkan. Penggabungan kategori harus beralasan substantif, bukan semata-mata agar p-value berubah.',
        ],
      },
      {
        title: 'Asosiasi bukan ukuran dampak lengkap',
        paragraphs: [
          'Hasil uji menunjukkan bukti terhadap independensi, bukan besar atau arah asosiasi secara lengkap. Sajikan proporsi per kelompok, ukuran efek seperti phi atau Cramér’s V, dan interval bila tersedia.',
          'Desain penelitian tetap menentukan interpretasi. Asosiasi dalam survei potong lintang tidak dengan sendirinya membuktikan sebab-akibat.',
        ],
      },
    ],
    example:
      'Peneliti membuat tabel status merokok (ya/tidak) menurut kelompok usia dan menggunakan uji chi-kuadrat untuk menilai apakah distribusi status merokok berbeda antar kelompok. Ia juga melaporkan frekuensi, persentase, dan ukuran efek.',
    takeaways: [
      'Chi-kuadrat digunakan untuk frekuensi kategori, termasuk asosiasi dalam tabel.',
      'Periksa frekuensi harapan; data jarang mungkin memerlukan metode eksak.',
      'Laporkan pola/ukuran efek, bukan hanya nilai-p.',
    ],
    quiz: {
      question: 'Uji chi-kuadrat umumnya diterapkan pada...',
      options: ['Frekuensi dalam kategori', 'Mean dua variabel kontinu', 'Waktu sampai kejadian tanpa kategori'],
      answer: 'Frekuensi dalam kategori',
      explanation: 'Statistik chi-kuadrat membandingkan frekuensi teramati dan frekuensi harapan pada kategori.',
    },
    glossary: [
      { term: 'Tabel kontingensi', definition: 'Tabel frekuensi yang menyilangkan kategori dari dua atau lebih variabel.' },
      { term: 'Frekuensi harapan', definition: 'Jumlah yang diperkirakan pada sel tabel jika hipotesis nol berlaku.' },
    ],
  }

export default lesson
