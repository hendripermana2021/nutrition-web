import type { StudyLesson } from '../lessonTypes'

const lesson: StudyLesson = {
    topic: 'Perhitungan Ukuran Sampel',
    englishTitle: 'Sample Size Calculation',
    introduction:
      'Ukuran sampel direncanakan agar penelitian memiliki ketepatan yang memadai untuk menjawab pertanyaan. Perhitungannya bergantung pada tujuan dan desain, hasil utama, besar efek yang dianggap penting, variasi data, tingkat kesalahan yang ditoleransi, daya statistik, serta kehilangan peserta yang diperkirakan.',
    objectives: [
      'Mengenali informasi yang dibutuhkan untuk perhitungan ukuran sampel.',
      'Membedakan daya statistik dari besar efek.',
      'Memahami bahwa rumus harus sesuai dengan desain dan hasil utama.',
    ],
    analogy:
      'Ukuran sampel seperti resolusi foto. Terlalu sedikit titik membuat detail sulit dibedakan, tetapi menambah titik terus-menerus tidak otomatis membuat foto lebih bermakna. Perlu dipilih resolusi yang cukup untuk tujuan, dengan memperhitungkan kualitas alat dan kondisi pengambilan gambar.',
    map: ['Tentukan hasil utama', 'Tentukan efek dan variasi', 'Tetapkan alpha dan daya', 'Sesuaikan desain dan kehilangan'],
    formula: 'Estimasi satu proporsi pada sampel acak sederhana: n ≈ Z² × p × (1 − p) ÷ d²',
    sections: [
      {
        title: 'Komponen yang menentukan kebutuhan sampel',
        paragraphs: [
          'Perhitungan biasanya membutuhkan jenis hasil, proporsi atau rerata yang diperkirakan, besar perbedaan yang dianggap bermakna, variasi, tingkat signifikansi (alpha), dan daya statistik (power). Untuk perbandingan dua kelompok, rasio alokasi dan korelasi pengukuran juga dapat berpengaruh.',
          'Daya adalah peluang mendeteksi efek sebesar yang diasumsikan jika efek tersebut benar ada, menurut model dan asumsi perhitungan. Sampel yang lebih besar umumnya meningkatkan presisi dan daya, tetapi bukan pengganti desain baik atau pengukuran akurat.',
        ],
      },
      {
        title: 'Contoh rumus untuk satu proporsi',
        paragraphs: [
          'Untuk memperkirakan satu proporsi pada populasi besar dengan sampling acak sederhana, pendekatan umum menggunakan n ≈ Z² × p × (1 − p) ÷ d². Z bergantung tingkat kepercayaan, p adalah perkiraan proporsi, dan d adalah setengah lebar kesalahan absolut yang ditoleransi.',
          'Sebagai contoh pendidikan, gunakan tingkat kepercayaan 95% (Z≈1,96), p=0,50, dan d=0,05. Hasilnya sekitar 384,2 sehingga dibulatkan ke atas menjadi 385 peserta sebelum penyesuaian. Nilai ini bukan rekomendasi universal.',
        ],
        points: [
          'Jika p belum diketahui, 0,50 sering memberi kebutuhan sampel konservatif untuk rumus proporsi sederhana.',
          'Populasi terbatas dapat memerlukan koreksi populasi hingga.',
          'Sampling klaster dapat memerlukan pengali design effect.',
          'Tambahkan cadangan untuk nonrespons atau kehilangan tindak lanjut berdasarkan perkiraan yang masuk akal.',
        ],
      },
      {
        title: 'Jangan gunakan rumus tanpa mencocokkan desain',
        paragraphs: [
          'Rumus untuk prevalensi berbeda dari rumus untuk membandingkan dua rerata, dua proporsi, analisis survival, atau model multivariabel. Studi berpasangan, klaster, pengukuran berulang, dan desain bertingkat juga memerlukan asumsi khusus.',
          'Besarnya efek yang diharapkan sebaiknya berdasarkan bukti atau pertimbangan bermakna secara praktis, bukan dipilih agar sampel tampak mudah dicapai. Jelaskan semua asumsi dan gunakan kalkulator atau konsultasi statistik yang sesuai dengan rancangan.',
        ],
      },
      {
        title: 'Sampel terlalu kecil atau terlalu besar',
        paragraphs: [
          'Sampel terlalu kecil dapat menghasilkan estimasi tidak presisi dan gagal mendeteksi efek yang relevan. Sampel sangat besar dapat membuat perbedaan yang amat kecil tampak signifikan secara statistik, sekaligus menggunakan sumber daya peserta tanpa manfaat yang sepadan.',
          'Ukuran sampel bukan satu-satunya pertimbangan etik, tetapi melibatkan manusia dalam studi yang tidak mampu menjawab pertanyaan juga menimbulkan persoalan etis. Rencana harus menyeimbangkan ketepatan, risiko, biaya, dan nilai ilmiah.',
        ],
      },
    ],
    example:
      'Dengan contoh proporsi di atas, p=0,50, Z=1,96, dan d=0,05 menghasilkan n≈385. Jika penelitian memakai klaster, memiliki nonrespons, atau membandingkan beberapa kelompok, angka akhir harus disesuaikan; jangan langsung memakai 385 sebagai target semua penelitian.',
    takeaways: [
      'Ukuran sampel bergantung pada pertanyaan, desain, hasil utama, efek, variasi, alpha, dan power.',
      'Rumus proporsi sederhana hanya berlaku pada asumsi tertentu.',
      'Penyesuaian klaster, populasi terbatas, dan kehilangan peserta perlu dipertimbangkan.',
    ],
    quiz: {
      question: 'Apa arti daya statistik (power) secara sederhana?',
      options: ['Peluang mendeteksi efek yang diasumsikan bila efek itu benar ada', 'Peluang bahwa hipotesis penelitian pasti benar', 'Persentase peserta yang bersedia ikut'],
      answer: 'Peluang mendeteksi efek yang diasumsikan bila efek itu benar ada',
      explanation: 'Power berkaitan dengan kemampuan rancangan dan ukuran sampel mendeteksi efek tertentu di bawah asumsi analisis.',
    },
    glossary: [
      { term: 'Daya statistik', definition: 'Peluang mendeteksi efek sebesar yang ditentukan bila efek tersebut benar ada, berdasarkan asumsi model.' },
      { term: 'Design effect', definition: 'Faktor penyesuaian kebutuhan sampel akibat desain seperti sampling klaster.' },
    ],
  }

export default lesson
