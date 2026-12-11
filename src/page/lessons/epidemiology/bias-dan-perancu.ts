import type { StudyLesson } from '../lessonTypes'

const lesson: StudyLesson = {
    topic: 'Bias dan Perancu',
    englishTitle: 'Bias and Confounding',
    introduction:
      'Bias dan perancu adalah dua alasan penting mengapa hubungan yang terlihat dalam penelitian dapat berbeda dari hubungan yang ingin diketahui. Bias merupakan distorsi sistematis dalam pemilihan, pengukuran, atau analisis; perancu adalah faktor alternatif yang mencampuradukkan perbandingan paparan dan hasil.',
    objectives: [
      'Membedakan bias seleksi, bias informasi, dan perancu.',
      'Menelusuri tahap penelitian tempat masalah dapat muncul.',
      'Menyusun strategi pencegahan sebelum memilih koreksi analitik.',
    ],
    analogy:
      'Bayangkan sebuah foto kelompok. Bias seleksi terjadi jika fotografer hanya memotret orang yang paling tinggi; bias informasi terjadi jika kamera memiringkan gambar; perancu terjadi jika panggungnya miring sehingga semua orang tampak lebih tinggi di satu sisi. Ketiganya mengubah kesimpulan, tetapi sumber dan penanganannya berbeda.',
    map: ['Siapa yang masuk?', 'Apa yang diukur?', 'Faktor apa yang mencampur?', 'Cegah sejak desain'],
    sections: [
      {
        title: 'Tiga masalah yang perlu dibedakan',
        paragraphs: [
          'Bias seleksi muncul dari mekanisme masuk, bertahan, atau terpilihnya peserta. Bias informasi muncul dari kesalahan sistematis pengukuran paparan, hasil, atau variabel lain. Perancu muncul ketika faktor ketiga memberi penjelasan alternatif terhadap hubungan paparan dan hasil.',
          'Ketiganya dapat terjadi bersamaan. Penyesuaian statistik untuk perancu tidak memperbaiki otomatis bias seleksi atau pengukuran. Sebaliknya, alat ukur yang lebih baik tidak menghilangkan perbedaan sistematis dalam siapa yang ikut penelitian.',
        ],
      },
      {
        title: 'Temukan titik rawan dalam alur penelitian',
        paragraphs: [
          'Sebelum perekrutan, tanyakan siapa yang berpeluang ikut dan siapa yang mungkin tidak terwakili. Saat pengumpulan data, periksa definisi, alat, pelatihan, dan apakah pengukuran dilakukan sama pada setiap kelompok. Pada analisis, jelaskan faktor yang dikendalikan dan dasar kausal pemilihannya.',
          'Diagram alur peserta dan rencana analisis yang ditetapkan sebelumnya membantu memperjelas proses. Pemeriksaan kualitas data dan analisis sensitivitas dapat menunjukkan seberapa kuat kesimpulan terhadap asumsi tertentu.',
        ],
      },
      {
        title: 'Pencegahan lebih baik daripada koreksi',
        paragraphs: [
          'Strategi desain antara lain memilih kontrol yang tepat, menggunakan prosedur perekrutan konsisten, mengukur paparan dan hasil secara valid, membutakan penilai bila memungkinkan, dan mengumpulkan informasi tentang perancu penting. Analisis statistik dapat membantu, tetapi hanya berdasarkan data dan asumsi yang tersedia.',
          'Tidak semua bias dapat dihilangkan. Peneliti perlu melaporkan keterbatasan secara spesifik dan mempertimbangkan apakah arah atau besar bias mungkin mengubah kesimpulan.',
        ],
      },
    ],
    example:
      'Dalam studi hubungan diet dan penyakit, responden yang sakit mungkin lebih teliti mengingat menu masa lalu (bias informasi), pasien rumah sakit mungkin berbeda dari populasi umum (bias seleksi), dan usia mungkin berkaitan dengan pilihan diet sekaligus risiko penyakit (perancu). Setiap masalah memerlukan pertanyaan dan strategi berbeda.',
    takeaways: [
      'Bias seleksi, bias informasi, dan perancu memiliki sumber berbeda.',
      'Koreksi statistik tidak dapat menggantikan desain dan pengukuran yang baik.',
      'Rencanakan pencegahan, dokumentasikan proses, dan laporkan keterbatasan.',
    ],
    quiz: {
      question: 'Manakah pasangan masalah dan sumber yang benar?',
      options: ['Bias informasi — alat ukur atau pencatatan tidak akurat', 'Bias seleksi — rumus pembagian salah', 'Perancu — peserta terlalu sedikit saja'],
      answer: 'Bias informasi — alat ukur atau pencatatan tidak akurat',
      explanation: 'Bias informasi berhubungan dengan pengukuran dan klasifikasi variabel. Bias seleksi berasal dari proses pemilihan, sedangkan perancu adalah faktor alternatif yang mengganggu perbandingan.',
    },
    glossary: [
      { term: 'Bias', definition: 'Kesalahan sistematis yang menggeser hasil penelitian dari nilai yang ingin diketahui.' },
      { term: 'Perancu', definition: 'Faktor yang memberi penjelasan alternatif dan mencampuradukkan hubungan paparan–hasil.' },
    ],
  }

export default lesson
