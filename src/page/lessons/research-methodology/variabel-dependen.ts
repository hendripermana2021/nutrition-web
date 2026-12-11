import type { StudyLesson } from '../lessonTypes'

const lesson: StudyLesson = {
    topic: 'Variabel Dependen',
    englishTitle: 'Dependent Variables',
    introduction:
      'Variabel dependen adalah hasil atau outcome yang ingin dijelaskan, dibandingkan, atau diprediksi. Pemilihan hasil utama yang tepat menentukan pengukuran, waktu tindak lanjut, ukuran sampel, dan analisis. Hasil sebaiknya relevan, terdefinisi jelas, dan diukur dengan cara yang konsisten.',
    objectives: [
      'Membedakan hasil utama dan hasil sekunder.',
      'Menentukan definisi operasional, skala, dan waktu pengukuran outcome.',
      'Memahami dampak salah klasifikasi dan banyaknya hasil.',
    ],
    analogy:
      'Jika penelitian adalah resep untuk melihat apakah cara belajar membantu, nilai ujian bisa menjadi salah satu hasil. Tetapi nilai ujian bukan satu-satunya gambaran belajar: pemahaman, retensi, dan stres juga penting. Hasil harus dipilih sesuai pertanyaan, bukan hanya karena paling mudah dihitung.',
    map: ['Tentukan outcome', 'Pilih definisi dan instrumen', 'Tetapkan waktu', 'Rencanakan analisis dan pelaporan'],
    sections: [
      {
        title: 'Pilih hasil yang bermakna',
        paragraphs: [
          'Outcome dapat berupa kejadian ya/tidak, jumlah kejadian, waktu sampai kejadian, skor kontinu, atau kategori berurutan. Pilih hasil yang menjawab pertanyaan dan bermakna bagi pasien, masyarakat, atau ilmu.',
          'Tentukan outcome primer sebelum analisis. Outcome sekunder dapat memberi informasi tambahan, tetapi banyak pengujian meningkatkan peluang menemukan hasil positif secara kebetulan. Jelaskan rencana dan cara menafsirkan analisis tambahan.',
        ],
      },
      {
        title: 'Definisi, alat, dan waktu pengukuran',
        paragraphs: [
          'Nyatakan kriteria hasil secara operasional: siapa yang dikategorikan mengalami kejadian, alat atau pemeriksaan apa yang digunakan, siapa yang menilai, serta kapan pengukuran dilakukan. Instrumen tervalidasi dapat meningkatkan konsistensi, tetapi tetap perlu sesuai bahasa dan populasi.',
          'Waktu pengukuran harus sesuai proses yang dipelajari. Hasil terlalu dini mungkin belum berubah; tindak lanjut terlalu lama dapat meningkatkan kehilangan peserta atau kejadian lain yang memengaruhi interpretasi.',
        ],
      },
      {
        title: 'Kurangi kesalahan dan bias pengukuran',
        paragraphs: [
          'Gunakan prosedur yang sama pada semua kelompok. Jika mungkin, penilai outcome tidak mengetahui paparan atau alokasi intervensi agar harapan penilai tidak memengaruhi klasifikasi. Catat alat, pelatihan, dan penanganan hasil yang tidak dapat diukur.',
          'Hasil pengganti (surrogate) seperti biomarker dapat berguna, tetapi perubahan biomarker belum tentu berarti manfaat klinis yang dirasakan pasien. Jelaskan jarak antara outcome yang diukur dan manfaat yang ingin disimpulkan.',
        ],
      },
    ],
    example:
      'Untuk menguji program pencegahan jatuh, peneliti dapat menetapkan jumlah jatuh yang tercatat selama enam bulan sebagai outcome utama dan kualitas hidup sebagai outcome sekunder. Definisi jatuh, metode pencatatan, dan periode pemantauan dibuat sama pada semua kelompok.',
    takeaways: [
      'Outcome adalah hasil yang ingin dijelaskan dan harus sejalan dengan pertanyaan.',
      'Tetapkan hasil utama, definisi, instrumen, penilai, dan waktu pengukuran.',
      'Hasil pengganti dan banyaknya pengujian perlu ditafsirkan hati-hati.',
    ],
    quiz: {
      question: 'Mengapa outcome primer sebaiknya ditentukan sebelum analisis?',
      options: ['Untuk mengurangi pemilihan hasil setelah melihat data dan memperjelas fokus', 'Agar hasil selalu signifikan', 'Agar outcome sekunder tidak boleh dilaporkan'],
      answer: 'Untuk mengurangi pemilihan hasil setelah melihat data dan memperjelas fokus',
      explanation: 'Penetapan sebelumnya memperjelas pertanyaan utama dan mengurangi risiko hanya menonjolkan hasil yang kebetulan mendukung dugaan.',
    },
    glossary: [
      { term: 'Outcome primer', definition: 'Hasil utama yang menjadi fokus untuk menjawab tujuan pokok penelitian.' },
      { term: 'Outcome pengganti', definition: 'Ukuran tidak langsung yang digunakan sebagai pengganti hasil klinis atau manfaat yang lebih penting.' },
    ],
  }

export default lesson
