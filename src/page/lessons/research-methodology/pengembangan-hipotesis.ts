
import type { StudyLesson } from '../lessonTypes'

// Pengayaan: Ivo Yuliana (2026), Associations of Caregiving Time with Dietary Habits and Lifestyles Among Japanese Adults, tesis S2 Ehime University.
// Usulan S3 dan angka latihan hipotetis bukan hasil tesis.

const lesson: StudyLesson = {
  topic: 'Pengembangan Hipotesis',
  englishTitle: 'Hypothesis Development',

  introduction:
    'Hipotesis adalah dugaan sementara tentang sesuatu yang ingin diteliti. Dugaan ini harus bisa diperiksa menggunakan data. Misalnya, kita menduga bahwa siswa yang tidur cukup memiliki konsentrasi lebih baik di kelas. Apakah dugaan itu benar? Kita tidak boleh langsung menyimpulkannya. Kita perlu mengumpulkan informasi, melakukan penelitian, dan menganalisis hasilnya. Jadi, hipotesis adalah titik awal untuk mencari jawaban secara ilmiah, bukan jawaban yang sudah pasti benar.',

  objectives: [
    'Memahami arti hipotesis dalam penelitian.',
    'Membedakan hipotesis nol (H₀) dan hipotesis alternatif (Ha).',
    'Mengetahui cara membuat hipotesis yang baik dan dapat diuji.',
    'Membedakan hipotesis berarah dan tidak berarah.',
    'Memahami cara membaca hasil pengujian hipotesis.',
    'Mengetahui mengapa hasil penelitian tidak selalu sesuai dugaan.',
    "Menyusun hipotesis nol dan alternatif yang sesuai outcome primer serta ukuran asosiasi.",
  ],

  analogy:
    "Hipotesis seperti dugaan sebelum membuka hasil pertandingan. Kita menyebutkan dugaan dan aturan penilaiannya dahulu, lalu melihat bukti, bukan mengubah dugaan setelah mengetahui hasil.",

  map: [
    '1. Apa itu hipotesis?',
    '2. Dari mana hipotesis berasal?',
    '3. Hipotesis nol dan alternatif',
    '4. Hipotesis berarah dan tidak berarah',
    '5. Cara membuat hipotesis yang baik',
    '6. Menguji dan memahami hasil hipotesis',
  ],

  sections: [
    {
      title: '1. Apa Itu Hipotesis?',
      paragraphs: [
        'Hipotesis adalah dugaan sementara yang dibuat untuk menjawab pertanyaan penelitian. Disebut sementara karena kebenarannya belum diketahui dan masih perlu diperiksa.',
        'Contohnya, kamu ingin mengetahui apakah siswa yang sarapan sebelum sekolah memiliki konsentrasi lebih baik dibandingkan siswa yang tidak sarapan.',
        'Kamu mungkin menduga bahwa siswa yang sarapan memiliki konsentrasi lebih baik. Namun, itu masih dugaan. Kamu perlu mengumpulkan data sarapan dan mengukur konsentrasi siswa untuk memeriksanya.',
        'Hipotesis yang baik harus dapat diuji. Artinya, peneliti dapat mengumpulkan data untuk melihat apakah bukti mendukung dugaan tersebut.',
      ],
      points: [
        'Hipotesis adalah dugaan sementara.',
        'Hipotesis harus dapat diuji menggunakan data.',
        'Hasil penelitian bisa mendukung atau tidak mendukung hipotesis.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40',
        alt: 'Seseorang sedang mempelajari dokumen penelitian',
        caption: 'Hipotesis membantu mengarahkan penelitian.',
      },
    },
    {
      title: '2. Dari Mana Hipotesis Berasal?',
      paragraphs: [
        'Hipotesis tidak sebaiknya dibuat hanya berdasarkan perasaan atau tebakan tanpa alasan. Biasanya, hipotesis berasal dari pengamatan, teori, dan penelitian sebelumnya.',
        'Misalnya, beberapa penelitian sebelumnya menunjukkan bahwa tidur yang cukup berkaitan dengan kemampuan berkonsentrasi. Dari informasi tersebut, peneliti dapat membuat dugaan untuk penelitian baru.',
        'Prosesnya dimulai dengan mengamati suatu masalah, membaca informasi yang sudah tersedia, membuat pertanyaan penelitian, lalu menyusun dugaan yang dapat diuji.',
        'Dengan cara ini, penelitian baru memiliki dasar yang jelas dan tidak hanya mengulang tebakan tanpa alasan.',
      ],
      points: [
        'Pengamatan: menemukan sesuatu yang menarik.',
        'Penelitian sebelumnya: mempelajari hasil penelitian orang lain.',
        'Teori: menggunakan penjelasan ilmiah yang sudah ada.',
        'Pertanyaan penelitian: menentukan hal yang ingin diketahui.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66',
        alt: 'Rak buku di perpustakaan',
        caption: 'Penelitian sebelumnya dapat menjadi dasar penyusunan hipotesis.',
      },
    },
    {
      title: '3. Hipotesis Nol (H₀) dan Hipotesis Alternatif (Ha)',
      paragraphs: [
        'Dalam penelitian kuantitatif, kita sering mengenal dua jenis pernyataan yang disebut hipotesis nol dan hipotesis alternatif.',
        'Hipotesis nol atau H₀ biasanya menyatakan bahwa tidak ada perbedaan atau hubungan pada ukuran yang sedang diuji.',
        'Hipotesis alternatif atau Ha menyatakan bahwa ada perbedaan atau hubungan.',
        'Contohnya, peneliti ingin membandingkan rata-rata skor konsentrasi siswa yang sarapan dan yang tidak sarapan.',
        'H₀: Rata-rata skor konsentrasi kedua kelompok sama.',
        'Ha: Rata-rata skor konsentrasi kedua kelompok berbeda.',
        'Peneliti kemudian mengumpulkan data untuk menilai apakah bukti yang diperoleh cukup kuat untuk menolak H₀.',
      ],
      points: [
        'H₀: tidak ada perbedaan atau hubungan sesuai parameter yang diuji.',
        'Ha: ada perbedaan atau hubungan sesuai pertanyaan penelitian.',
        'Keduanya harus ditentukan berdasarkan pertanyaan dan rencana analisis.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3',
        alt: 'Seseorang sedang menganalisis informasi di komputer',
        caption: 'Data digunakan untuk menguji hipotesis penelitian.',
      },
    },
    {
      title: '4. Hipotesis Berarah dan Tidak Berarah',
      paragraphs: [
        'Hipotesis juga dapat dibedakan berdasarkan apakah peneliti menentukan arah hubungan atau perbedaan.',
        'Hipotesis berarah menyebutkan arah yang diperkirakan. Misalnya, siswa yang tidur cukup diperkirakan memiliki skor konsentrasi lebih tinggi.',
        'Hipotesis tidak berarah hanya menyatakan bahwa ada perbedaan, tetapi tidak menentukan kelompok mana yang lebih tinggi.',
        'Contohnya, terdapat perbedaan skor konsentrasi antara siswa yang tidur cukup dan siswa yang kurang tidur.',
        'Pemilihan hipotesis berarah atau tidak berarah harus berdasarkan alasan ilmiah dan ditentukan sebelum melihat hasil penelitian. Jangan memilih arah setelah mengetahui hasil karena dapat membuat pengujian menjadi tidak jujur.',
      ],
      points: [
        'Berarah: memprediksi arah hubungan atau perbedaan.',
        'Tidak berarah: memprediksi adanya hubungan atau perbedaan tanpa menentukan arah.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1509062522246-3755977927d7',
        alt: 'Siswa sedang belajar di kelas',
        caption: 'Hipotesis dapat memprediksi perbedaan antara dua kelompok.',
      },
    },
    {
      title: '5. Bagaimana Membuat Hipotesis yang Baik?',
      paragraphs: [
        'Hipotesis yang baik harus jelas, spesifik, dan dapat diuji. Artinya, pembaca dapat memahami siapa yang diteliti, apa yang dibandingkan, dan hasil apa yang ingin diperiksa.',
        'Contoh yang terlalu luas: Tidur yang baik membuat manusia lebih sehat. Pernyataan ini belum menjelaskan siapa yang diteliti dan bagaimana kesehatan diukur.',
        'Contoh yang lebih spesifik: Siswa kelas 8 yang tidur minimal 8 jam per malam memiliki rata-rata skor konsentrasi lebih tinggi dibandingkan siswa yang tidur kurang dari 8 jam.',
        'Contoh kedua lebih mudah diuji karena kelompok, ukuran tidur, dan hasil yang diamati sudah dijelaskan.',
        'Dalam penelitian, variabel juga harus memiliki cara pengukuran yang jelas. Misalnya, durasi tidur dicatat dalam jam per malam dan konsentrasi diukur menggunakan tes yang telah ditentukan.',
      ],
      points: [
        'Jelaskan kelompok atau populasi yang diteliti.',
        'Sebutkan variabel yang dipelajari.',
        'Tentukan hasil yang akan diukur.',
        'Tentukan arah hubungan jika memang memiliki dasar ilmiah.',
        'Pastikan semua variabel dapat diukur.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173',
        alt: 'Catatan dan alat tulis untuk menyusun rencana penelitian',
        caption: 'Hipotesis perlu ditulis dengan jelas sebelum penelitian dimulai.',
      },
    },
    {
      title: '6. Bagaimana Hipotesis Diuji?',
      paragraphs: [
        'Setelah hipotesis dibuat, peneliti mengumpulkan data sesuai dengan metode penelitian. Data kemudian dianalisis menggunakan metode statistik yang sesuai.',
        'Salah satu hasil yang sering digunakan adalah nilai p atau p-value. Nilai ini membantu menilai seberapa tidak sesuai data yang diamati dengan H₀, jika H₀ dan asumsi model benar.',
        'Misalnya, peneliti menggunakan batas signifikansi 0,05. Jika nilai p lebih kecil dari 0,05, hasil disebut signifikan secara statistik menurut aturan pengujian tersebut. Peneliti biasanya menolak H₀.',
        'Jika nilai p sama dengan atau lebih besar dari 0,05, peneliti tidak memiliki cukup bukti untuk menolak H₀. Namun, hal ini tidak membuktikan bahwa H₀ pasti benar atau bahwa tidak ada hubungan sama sekali.',
        'Peneliti juga perlu melihat besar efek dan interval kepercayaan. Nilai p saja tidak cukup untuk mengetahui apakah suatu perbedaan penting dalam kehidupan nyata.',
      ],
      points: [
        'Kumpulkan data sesuai rencana penelitian.',
        'Gunakan metode analisis yang sesuai.',
        'Periksa nilai p dan interval kepercayaan.',
        'Perhatikan besar efek dan makna praktis.',
        'Jangan memaksakan hasil agar sesuai dugaan awal.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71',
        alt: 'Grafik dan visualisasi data statistik',
        caption: 'Analisis statistik membantu memeriksa bukti dari data.',
      },
    },
    {
      title: '7. Contoh Pengembangan Hipotesis dalam Penelitian Gizi',
      paragraphs: [
        'Bayangkan seorang peneliti ingin mengetahui apakah kebiasaan sarapan berhubungan dengan konsentrasi belajar siswa SMP.',
        'Pertanyaan penelitian: Apakah terdapat hubungan antara kebiasaan sarapan dan skor konsentrasi siswa SMP?',
        'H₀: Tidak terdapat perbedaan rata-rata skor konsentrasi antara siswa yang rutin sarapan dan siswa yang tidak rutin sarapan.',
        'Ha: Terdapat perbedaan rata-rata skor konsentrasi antara siswa yang rutin sarapan dan siswa yang tidak rutin sarapan.',
        'Peneliti kemudian mengumpulkan informasi kebiasaan sarapan dan mengukur konsentrasi menggunakan tes yang sama untuk semua peserta.',
        'Jika hasil menunjukkan perbedaan, peneliti tetap harus mempertimbangkan faktor lain seperti durasi tidur, kondisi kesehatan, dan lingkungan belajar. Perbedaan yang ditemukan juga belum tentu membuktikan bahwa sarapan menjadi penyebabnya.',
      ],
      points: [
        'Populasi: siswa SMP.',
        'Variabel utama: kebiasaan sarapan.',
        'Outcome: skor konsentrasi.',
        'Analisis: membandingkan rata-rata skor kedua kelompok.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1498833855005-2083093ee35b',
        alt: 'Makanan sehat untuk sarapan',
        caption: 'Contoh topik penelitian tentang kebiasaan sarapan.',
      },
    },
    {
      title: "Studi kasus tesis S2 dan pengembangan S3",
      paragraphs: [
        "Tesis Ivo Yuliana (2026, Tabel 3) melaporkan proporsi melewatkan sarapan 23,3% pada laki-laki non-caregiver dan 39,9% pada caregiver orang tua ≥21 jam/minggu (p tren 0,02). Temuan ini memungkinkan hipotesis lanjutan, tetapi tidak menyatakan risiko kejadian baru atau menetapkan efek kausal.",
        "Usulan S3: uji perbandingan risiko 12 bulan munculnya kebiasaan melewatkan sarapan pada dewasa bebas outcome saat baseline, antara caregiver orang tua ≥21 jam/minggu dan non-caregiver. H0: RR = 1; Ha: RR ≠ 1, pada ukuran asosiasi dan model yang didefinisikan sebelumnya. Perkiraan arah dapat positif, namun gunakan uji dua sisi jika sesuai rencana.",
        "Laporkan estimasi RR, selisih risiko, CI 95% dan p-value. Tetapkan outcome utama sebelum analisis; banyak outcome atau subkelompok menambah kesempatan munculnya hasil signifikan kebetulan. Tidak menolak H0 bukan berarti membuktikan kedua kelompok sama. Hipotesis eksploratif hasil penelusuran data perlu dibedakan dari uji konfirmatori.",
        "Rujukan: tesis, Statistical analysis dan Tabel 3; WHO (2006), bab 4, hlm. 69–71 (inferensi, CI, pengujian hipotesis dan power).",
      ],
      points: [
        "Latihan S3: tuliskan H0 dan Ha untuk RR, kemudian untuk selisih risiko. Jelaskan mengapa p tren berbeda dari uji perbandingan dua kategori.",
      ],
    },
  ],

  example:
    'Peneliti ingin mengetahui apakah siswa yang rutin sarapan memiliki konsentrasi lebih baik. H₀ menyatakan bahwa rata-rata skor konsentrasi kedua kelompok sama. Ha menyatakan bahwa terdapat perbedaan rata-rata skor konsentrasi. Peneliti mengumpulkan data dan membandingkan hasil kedua kelompok. Hasilnya mungkin mendukung dugaan awal, mungkin juga tidak. Apa pun hasilnya, peneliti harus melaporkannya dengan jujur.',

  takeaways: [
    'Hipotesis adalah dugaan sementara yang harus dapat diuji menggunakan data.',
    'Hipotesis sebaiknya berasal dari pertanyaan penelitian dan bukti ilmiah.',
    'H₀ biasanya menyatakan tidak ada perbedaan atau hubungan pada parameter yang diuji.',
    'Ha menyatakan adanya perbedaan atau hubungan.',
    'Hipotesis berarah menentukan arah dugaan, sedangkan hipotesis tidak berarah tidak menentukan arah.',
    'Hipotesis harus spesifik dan menggunakan variabel yang dapat diukur.',
    'Nilai p tidak membuktikan bahwa suatu hipotesis benar atau salah secara mutlak.',
    'Hasil tidak signifikan bukan bukti pasti bahwa tidak ada efek.',
    "Hipotesis yang tepat mengikuti ukuran outcome dan analisis; p-value bukan ukuran besar efek atau kepastian kausal.",
  ],

  quiz: {
    question:
      'Seorang peneliti ingin mengetahui apakah siswa yang rutin sarapan memiliki konsentrasi berbeda dibandingkan siswa yang tidak rutin sarapan. Pernyataan mana yang merupakan hipotesis nol (H₀)?',
    options: [
      'Siswa yang rutin sarapan pasti lebih pintar.',
      'Tidak terdapat perbedaan rata-rata skor konsentrasi antara kedua kelompok.',
      'Sarapan selalu meningkatkan nilai ujian.',
      'Semua siswa harus sarapan setiap pagi.',
    ],
    answer:
      'Tidak terdapat perbedaan rata-rata skor konsentrasi antara kedua kelompok.',
    explanation:
      'Hipotesis nol biasanya menyatakan tidak ada perbedaan atau hubungan pada parameter yang diuji. Dalam contoh ini, peneliti membandingkan rata-rata skor konsentrasi dua kelompok siswa.',
  },

  glossary: [
    {
      term: 'Hipotesis (Hypothesis)',
      definition:
        'Dugaan sementara yang dapat diuji menggunakan data penelitian.',
    },
    {
      term: 'Hipotesis Nol (Null Hypothesis / H₀)',
      definition:
        'Pernyataan acuan yang biasanya menyatakan tidak ada perbedaan atau hubungan pada parameter tertentu.',
    },
    {
      term: 'Hipotesis Alternatif (Alternative Hypothesis / Ha)',
      definition:
        'Pernyataan yang menyatakan adanya perbedaan atau hubungan yang ingin dinilai.',
    },
    {
      term: 'Hipotesis Berarah (Directional Hypothesis)',
      definition:
        'Hipotesis yang menyebutkan arah hubungan atau perbedaan yang diperkirakan.',
    },
    {
      term: 'Hipotesis Tidak Berarah (Non-directional Hypothesis)',
      definition:
        'Hipotesis yang menyatakan adanya hubungan atau perbedaan tanpa menentukan arahnya.',
    },
    {
      term: 'Variabel (Variable)',
      definition:
        'Karakteristik atau hal yang dapat memiliki nilai berbeda dan diukur dalam penelitian.',
    },
    {
      term: 'P-value',
      definition:
        'Ukuran seberapa tidak sesuai data yang diamati dengan hipotesis nol, jika hipotesis nol dan asumsi model benar.',
    },
    {
      term: 'Signifikansi Statistik (Statistical Significance)',
      definition:
        'Istilah untuk hasil pengujian yang memenuhi batas signifikansi yang telah ditentukan.',
    },
    {
      term: 'Interval Kepercayaan (Confidence Interval)',
      definition:
        'Rentang nilai yang menggambarkan ketidakpastian estimasi berdasarkan metode statistik yang digunakan.',
    },
    {
      term: 'Ukuran Efek (Effect Size)',
      definition:
        'Ukuran yang menggambarkan seberapa besar hubungan atau perbedaan yang ditemukan.',
    },
  ],
}

export default lesson
