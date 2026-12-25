
import type { StudyLesson } from '../lessonTypes'

// Pengayaan: Ivo Yuliana (2026), Associations of Caregiving Time with Dietary Habits and Lifestyles Among Japanese Adults, tesis S2 Ehime University.
// Usulan S3 dan angka latihan hipotetis bukan hasil tesis.

const lesson: StudyLesson = {
  topic: 'Proses Penelitian Ilmiah',
  englishTitle: 'Scientific Research Process',

  introduction:
    'Penelitian ilmiah adalah cara untuk mencari jawaban atas sebuah pertanyaan menggunakan bukti dan langkah-langkah yang teratur. Peneliti tidak cukup hanya menebak atau percaya pada pendapat seseorang. Mereka perlu mengumpulkan informasi, memeriksa data, dan menarik kesimpulan berdasarkan bukti. Misalnya, kita ingin mengetahui apakah belajar tentang gizi dapat membantu siswa memilih makanan yang lebih sehat. Untuk menjawabnya, kita perlu melakukan penelitian.',

  objectives: [
    'Menjelaskan tahapan utama dalam penelitian ilmiah.',
    'Memahami mengapa penelitian membutuhkan rencana yang jelas.',
    'Mengetahui cara mengumpulkan dan menganalisis data.',
    'Memahami pentingnya kejujuran dan keselamatan peserta penelitian.',
    "Menerjemahkan keterbatasan penelitian S2 menjadi protokol penelitian lanjutan yang dapat direplikasi.",
  ],

  analogy:
    "Penelitian seperti perjalanan: pilih tujuan, cari rute, siapkan alat, catat perjalanan, lalu periksa apakah sampai. Jangan mengubah tujuan diam-diam setelah melihat hasil.",

  map: [
    '1. Menemukan masalah',
    '2. Mencari informasi',
    '3. Membuat rencana penelitian',
    '4. Mengumpulkan data',
    '5. Menganalisis data',
    '6. Menarik kesimpulan dan membagikan hasil',
  ],

  sections: [
    {
      title: '1. Menemukan Masalah dan Membuat Pertanyaan',
      paragraphs: [
        'Penelitian biasanya dimulai ketika kita menemukan sesuatu yang membuat penasaran atau menjadi masalah. Misalnya, kita melihat banyak siswa membeli makanan ringan yang tinggi gula. Kita ingin mengetahui apakah mereka memahami informasi gizi pada kemasan makanan.',
        'Dari masalah tersebut, kita membuat pertanyaan penelitian yang jelas. Contohnya: "Apakah edukasi tentang gizi dapat meningkatkan pemahaman siswa dalam membaca label makanan?"',
        'Pertanyaan yang jelas membantu peneliti mengetahui apa yang harus dipelajari dan siapa yang perlu dilibatkan.',
      ],
      points: [
        'Amati masalah yang ingin dipahami.',
        'Cari tahu mengapa masalah tersebut penting.',
        'Buat pertanyaan yang jelas dan dapat diteliti.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1455390582262-044cdead277a',
        alt: 'Seseorang sedang menulis dan menyusun ide penelitian di buku catatan',
        caption: 'Penelitian dimulai dari rasa ingin tahu dan pertanyaan yang jelas.',
      },
    },
    {
      title: '2. Mencari Informasi dari Penelitian Sebelumnya',
      paragraphs: [
        'Sebelum melakukan penelitian, kita perlu mencari tahu apakah orang lain pernah mempelajari masalah yang sama. Kita bisa membaca buku, artikel ilmiah, laporan penelitian, atau sumber terpercaya lainnya.',
        'Kegiatan ini disebut tinjauan pustaka (literature review). Tujuannya adalah memahami apa yang sudah diketahui dan menemukan bagian yang masih perlu dipelajari.',
        'Bayangkan kamu ingin membuat resep makanan sehat. Sebelum mencoba sendiri, kamu mungkin membaca beberapa resep terlebih dahulu. Dengan begitu, kamu tidak perlu memulai semuanya dari nol.',
      ],
      points: [
        'Cari informasi dari sumber yang dapat dipercaya.',
        'Pelajari hasil penelitian sebelumnya.',
        'Temukan hal yang belum diketahui atau masih belum jelas.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66',
        alt: 'Rak buku di perpustakaan',
        caption: 'Buku dan artikel ilmiah membantu peneliti memahami pengetahuan yang sudah ada.',
      },
    },
    {
      title: '3. Membuat Rencana Penelitian (Research Protocol)',
      paragraphs: [
        'Setelah mengetahui masalah dan informasi yang tersedia, peneliti membuat rencana tentang bagaimana penelitian akan dilakukan. Rencana ini disebut protokol penelitian.',
        'Protokol seperti petunjuk sebelum melakukan perjalanan. Isinya menjelaskan tujuan penelitian, siapa yang akan menjadi peserta, informasi apa yang dikumpulkan, bagaimana cara mengumpulkannya, dan bagaimana hasilnya akan dianalisis.',
        'Mengapa harus membuat rencana terlebih dahulu? Karena tanpa rencana, peneliti bisa mengubah cara penelitian secara sembarangan setelah melihat hasil. Hal tersebut dapat membuat kesimpulan menjadi kurang dapat dipercaya.',
      ],
      points: [
        'Tentukan siapa yang akan diteliti.',
        'Tentukan informasi yang ingin dikumpulkan.',
        'Pilih cara mengukur dan mengumpulkan informasi.',
        'Rencanakan cara menganalisis data.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40',
        alt: 'Seseorang menyusun rencana dan dokumen pekerjaan di meja',
        caption: 'Protokol membantu penelitian berjalan dengan langkah yang teratur.',
      },
    },
    {
      title: '4. Melindungi Peserta Penelitian (Etika Penelitian)',
      paragraphs: [
        'Jika penelitian melibatkan manusia, peneliti harus memperhatikan keselamatan, kenyamanan, dan hak setiap peserta. Peserta bukan sekadar sumber data, tetapi manusia yang harus dihormati.',
        'Misalnya, sebelum meminta siswa mengisi kuesioner tentang kebiasaan makan, peneliti perlu menjelaskan tujuan penelitian dan bagaimana informasi mereka akan digunakan.',
        'Peserta harus mendapatkan informasi yang cukup dan memberikan persetujuan sesuai ketentuan yang berlaku. Identitas serta informasi pribadi mereka juga harus dilindungi.',
        'Penelitian yang membutuhkan penilaian etik harus mendapatkan persetujuan dari komite etik sebelum kegiatan penelitian dimulai.',
      ],
      points: [
        'Jelaskan tujuan penelitian kepada peserta.',
        'Hormati hak peserta untuk ikut atau menolak.',
        'Jaga kerahasiaan informasi pribadi.',
        'Hindari tindakan yang dapat membahayakan peserta.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d',
        alt: 'Tenaga kesehatan sedang berdiskusi dengan pasien',
        caption: 'Keselamatan, kenyamanan, dan hak peserta harus dihormati.',
      },
    },
    {
      title: '5. Mengumpulkan Data (Data Collection)',
      paragraphs: [
        'Data adalah informasi yang dikumpulkan untuk menjawab pertanyaan penelitian. Data dapat berupa angka, jawaban kuesioner, hasil pengukuran tubuh, atau hasil pengamatan.',
        'Contohnya, kita ingin mengetahui apakah edukasi gizi membantu siswa memahami label makanan. Kita dapat memberikan tes singkat sebelum dan sesudah edukasi.',
        'Agar hasilnya dapat dipercaya, semua peserta perlu mendapatkan prosedur pengukuran yang konsisten. Peneliti juga harus mencatat data dengan teliti dan tidak mengubah jawaban peserta.',
      ],
      points: [
        'Kuesioner: mengumpulkan jawaban peserta.',
        'Wawancara: mendapatkan informasi melalui percakapan.',
        'Pengukuran: memperoleh data seperti berat badan atau tinggi badan.',
        'Observasi: mencatat sesuatu yang diamati secara langsung.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df',
        alt: 'Sekelompok orang sedang berdiskusi dan mengisi informasi bersama',
        caption: 'Data dikumpulkan menggunakan metode yang sesuai dengan pertanyaan penelitian.',
      },
    },
    {
      title: '6. Memeriksa dan Menganalisis Data (Data Analysis)',
      paragraphs: [
        'Setelah data terkumpul, peneliti perlu memeriksanya terlebih dahulu. Misalnya, apakah ada jawaban yang kosong, angka yang salah dimasukkan, atau data yang tercatat dua kali?',
        'Setelah itu, data dianalisis untuk menemukan informasi yang dapat menjawab pertanyaan penelitian. Analisis dapat dilakukan dengan menghitung jumlah, persentase, rata-rata, atau menggunakan metode statistik lainnya.',
        'Sebagai contoh, nilai tes siswa sebelum edukasi memiliki rata-rata 60, sedangkan setelah edukasi menjadi 80. Hasil ini menunjukkan adanya peningkatan nilai. Namun, kita tetap perlu mempertimbangkan apakah perubahan tersebut benar-benar disebabkan oleh edukasi atau mungkin dipengaruhi faktor lain.',
      ],
      points: [
        'Periksa kesalahan dan data yang hilang.',
        'Susun data agar mudah dipahami.',
        'Gunakan perhitungan atau metode statistik yang sesuai.',
        'Jangan mengubah hasil hanya agar sesuai dengan dugaan.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71',
        alt: 'Tampilan grafik dan visualisasi data pada layar komputer',
        caption: 'Analisis membantu mengubah kumpulan data menjadi informasi yang bermakna.',
      },
    },
    {
      title: '7. Menarik Kesimpulan',
      paragraphs: [
        'Setelah analisis selesai, peneliti menjelaskan apa yang dapat dipelajari dari hasil penelitian. Kesimpulan harus menjawab pertanyaan penelitian berdasarkan data yang ditemukan.',
        'Misalnya, nilai tes siswa meningkat setelah mengikuti edukasi gizi. Kita dapat mengatakan bahwa nilai pemahaman siswa meningkat setelah kegiatan tersebut.',
        'Namun, kita tidak boleh langsung menyimpulkan bahwa edukasi pasti menjadi satu-satunya penyebab peningkatan. Jika tidak ada kelompok pembanding atau rancangan yang sesuai, masih ada kemungkinan faktor lain ikut memengaruhi hasil.',
        'Peneliti juga harus menjelaskan keterbatasan penelitian, yaitu hal-hal yang membuat hasilnya belum bisa menjawab semua pertanyaan.',
      ],
      points: [
        'Jawab pertanyaan penelitian berdasarkan hasil.',
        'Jangan membuat kesimpulan yang melebihi bukti.',
        'Jelaskan keterbatasan penelitian.',
        'Sampaikan hal yang masih perlu diteliti.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8',
        alt: 'Seseorang sedang membaca dan mempelajari hasil catatan',
        caption: 'Kesimpulan harus sesuai dengan bukti yang ditemukan.',
      },
    },
    {
      title: '8. Menulis dan Membagikan Hasil Penelitian',
      paragraphs: [
        'Penelitian tidak selesai hanya dengan mendapatkan hasil. Peneliti juga perlu menjelaskan proses dan temuannya kepada orang lain.',
        'Hasil penelitian dapat dibagikan melalui laporan, artikel ilmiah, presentasi, atau penjelasan sederhana untuk masyarakat.',
        'Mengapa hasil harus dibagikan? Agar orang lain dapat mempelajari, memeriksa, dan menggunakan informasi tersebut. Peneliti lain juga dapat melakukan penelitian lanjutan untuk memastikan atau mengembangkan temuan sebelumnya.',
      ],
      points: [
        'Tuliskan tujuan dan metode penelitian.',
        'Laporkan hasil dengan jujur.',
        'Jelaskan keterbatasan dan makna hasil.',
        'Bagikan hasil agar dapat dipelajari orang lain.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2',
        alt: 'Seseorang sedang mempresentasikan informasi di depan audiens',
        caption: 'Hasil penelitian dapat disampaikan melalui laporan dan presentasi.',
      },
    },
    {
      title: "Studi kasus tesis S2 dan pengembangan S3",
      paragraphs: [
        "Tesis Ivo Yuliana (2026) meneliti hubungan caregiving time dengan dietary habits dan lifestyles. Studi 1 menganalisis data potong lintang Toon Health Study pada 514 perempuan Jepang usia ≥60 tahun (2015–2018); Studi 2 melaporkan 1.168 orang usia 21–69 tahun melalui survei daring (Januari–Februari 2025). Metode meliputi kuesioner, penilaian diet dan aktivitas, serta ANCOVA dan regresi tren memakai SAS 9.4. Kedua analisis tidak menetapkan arah sebab-akibat.",
        "Langkah S3 (usulan, bukan protokol yang sudah disetujui): mulai dengan tinjauan literatur mengenai caregiving dan kebiasaan sarapan; rumuskan apakah jam caregiving awal berasosiasi dengan kemunculan kebiasaan melewatkan sarapan selama 12 bulan; tentukan outcome, paparan, pembanding, dan kerangka kausal. Rekrut peserta bebas outcome pada awal studi apabila ingin mengukur insidensi.",
        "Buat protokol sebelum rekrutmen, persetujuan etik, data dictionary, rencana analisis statistik (SAP), uji instrumen, prosedur pengendalian kualitas, dan rencana menangani data hilang. Selama analisis simpan versi dataset, program SAS, dan log. Laporkan hasil termasuk hasil yang tidak signifikan, keterbatasan, serta penyimpangan protokol.",
        "Rujukan: tesis, Metode–Diskusi; WHO Basic Epidemiology (2006), bab 3 (desain dan etika), bab 4 (analisis), bab 11 (perencanaan penelitian); FAO Dietary Assessment (2018), bab 3–4 (mutu data dan pemilihan metode).",
      ],
      points: [
        "Latihan S3: tulis satu pertanyaan, satu outcome primer, satu desain, dan sumber data; lanjutkan menjadi protokol singkat.",
      ],
    },
  ],

  example:
    'Sekelompok peneliti ingin mengetahui apakah edukasi gizi membantu siswa memahami label makanan. Pertama, mereka membuat pertanyaan penelitian. Kedua, mereka membaca penelitian sebelumnya. Ketiga, mereka membuat protokol dan mengurus persetujuan etik yang diperlukan. Keempat, mereka mengumpulkan nilai tes siswa sebelum dan sesudah edukasi. Kelima, mereka memeriksa serta menganalisis data. Terakhir, mereka menyimpulkan hasilnya dan membuat laporan. Dengan cara ini, jawaban diperoleh melalui bukti, bukan sekadar dugaan.',

  takeaways: [
    'Penelitian dimulai dari masalah dan pertanyaan yang jelas.',
    'Penelitian sebelumnya membantu kita memahami apa yang sudah diketahui.',
    'Protokol merupakan rencana agar penelitian berjalan teratur.',
    'Etika penelitian melindungi hak dan keselamatan peserta.',
    'Data harus dikumpulkan dan diperiksa dengan teliti.',
    'Analisis membantu menemukan makna dari data.',
    'Kesimpulan harus sesuai dengan bukti, termasuk ketika hasil tidak sesuai dugaan.',
    'Hasil penelitian perlu dilaporkan agar dapat dipelajari orang lain.',
    "Penelitian berawal dari pertanyaan, bukan dari mencari hasil signifikan; setiap keputusan perlu dapat ditelusuri.",
  ],

  quiz: {
    question:
      'Mengapa peneliti perlu membuat protokol sebelum mulai mengumpulkan data?',
    options: [
      'Agar penelitian memiliki rencana dan langkah yang jelas.',
      'Agar hasil penelitian selalu sesuai dengan dugaan.',
      'Agar peneliti tidak perlu memeriksa data.',
      'Agar peserta tidak perlu mengetahui tujuan penelitian.',
    ],
    answer: 'Agar penelitian memiliki rencana dan langkah yang jelas.',
    explanation:
      'Protokol menjelaskan bagaimana penelitian akan dilakukan, mulai dari peserta hingga analisis. Dengan rencana ini, penelitian menjadi lebih teratur dan keputusan tidak dibuat hanya berdasarkan hasil yang sudah terlihat.',
  },

  glossary: [
    {
      term: 'Penelitian ilmiah (Scientific Research)',
      definition:
        'Proses mencari jawaban menggunakan metode yang terencana dan bukti yang dapat diperiksa.',
    },
    {
      term: 'Pertanyaan penelitian (Research Question)',
      definition:
        'Pertanyaan utama yang ingin dijawab melalui penelitian.',
    },
    {
      term: 'Tinjauan pustaka (Literature Review)',
      definition:
        'Kegiatan membaca dan mempelajari penelitian atau sumber ilmiah sebelumnya.',
    },
    {
      term: 'Protokol penelitian (Research Protocol)',
      definition:
        'Dokumen yang berisi rencana dan langkah-langkah penelitian.',
    },
    {
      term: 'Etika penelitian (Research Ethics)',
      definition:
        'Prinsip untuk melindungi hak, keselamatan, dan kenyamanan peserta penelitian.',
    },
    {
      term: 'Data',
      definition:
        'Informasi yang dikumpulkan untuk menjawab pertanyaan penelitian.',
    },
    {
      term: 'Analisis data (Data Analysis)',
      definition:
        'Proses memeriksa dan mengolah data untuk menemukan informasi yang bermakna.',
    },
    {
      term: 'Kesimpulan (Conclusion)',
      definition:
        'Pernyataan tentang apa yang ditemukan berdasarkan hasil penelitian.',
    },
    {
      term: 'Keterbatasan penelitian (Research Limitations)',
      definition:
        'Hal-hal yang membatasi kemampuan penelitian dalam menjawab pertanyaan atau menerapkan hasilnya.',
    },
    {
      term: 'Reprodusibilitas (Reproducibility)',
      definition:
        'Kemampuan orang lain untuk menelusuri atau mengulang proses analisis berdasarkan informasi dan prosedur yang memadai.',
    },
  ],
}

export default lesson
