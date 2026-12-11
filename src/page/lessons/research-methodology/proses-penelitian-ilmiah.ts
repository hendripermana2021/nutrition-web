import type { StudyLesson } from '../lessonTypes'

const lesson: StudyLesson = {
    topic: 'Proses Penelitian Ilmiah',
    englishTitle: 'Scientific Research Process',
    introduction:
      'Penelitian ilmiah adalah proses terencana untuk menjawab pertanyaan dengan mengumpulkan dan menafsirkan bukti secara sistematis. Penelitian bukan sekadar mencari angka yang mendukung dugaan, melainkan merumuskan pertanyaan yang jelas, memilih metode yang sesuai, melindungi peserta, dan melaporkan hasil secara jujur.',
    objectives: [
      'Menjelaskan tahapan umum penelitian dari pertanyaan hingga penyebaran hasil.',
      'Memahami bahwa proses penelitian bersifat terstruktur tetapi dapat berulang.',
      'Mengenali pentingnya protokol, etika, dan transparansi.',
    ],
    analogy:
      'Penelitian seperti merencanakan perjalanan ke tempat yang belum dikenal. Pertanyaan penelitian adalah tujuan, tinjauan pustaka adalah peta yang sudah ada, metode adalah rute, pengumpulan data adalah perjalanan, analisis adalah membaca petunjuk, dan laporan adalah berbagi pengalaman agar orang lain dapat menilai rutenya.',
    map: ['Pertanyaan dan bukti awal', 'Protokol dan persetujuan etik', 'Data dan analisis', 'Kesimpulan dan komunikasi'],
    sections: [
      {
        title: 'Mulai dari masalah dan pengetahuan yang tersedia',
        paragraphs: [
          'Penelitian biasanya berawal dari masalah yang penting dan belum terjawab dengan baik. Tinjauan pustaka membantu mengetahui apa yang sudah dipelajari, bagaimana penelitian sebelumnya dilakukan, dan bagian mana yang masih belum pasti. Sumber bukti perlu dinilai mutunya, bukan hanya dikumpulkan sebanyak mungkin.',
          'Pertanyaan yang fokus membantu menentukan populasi, konsep atau paparan, hasil yang diminati, serta konteks. Pertanyaan dapat diperbaiki setelah peneliti memahami istilah dan bukti yang ada, tetapi perubahan penting perlu dijelaskan.',
        ],
      },
      {
        title: 'Rancang cara menjawab sebelum mengumpulkan data',
        paragraphs: [
          'Protokol penelitian menjabarkan tujuan, desain, peserta, pengukuran, prosedur, rencana analisis, tata kelola data, dan pertimbangan etika. Rencana ini mencegah keputusan besar dibuat hanya setelah peneliti melihat hasil.',
          'Desain harus sesuai pertanyaan dan layak dilakukan dengan sumber daya yang tersedia. Sebelum pengumpulan data, penelitian yang melibatkan manusia perlu ditinjau oleh komite etik sesuai ketentuan institusi dan peraturan yang berlaku.',
        ],
        points: [
          'Tentukan hasil utama dan cara mengukurnya.',
          'Buat prosedur yang cukup rinci agar tim bekerja konsisten.',
          'Rencanakan perlindungan privasi, keamanan, dan penyimpanan data.',
        ],
      },
      {
        title: 'Kumpulkan, kelola, dan analisis data',
        paragraphs: [
          'Pengumpulan data mengikuti prosedur yang telah ditetapkan, dengan pemeriksaan mutu dan dokumentasi perubahan. Data perlu dikelola dengan aman, diberi kode yang konsisten, serta diperiksa untuk nilai hilang, duplikasi, dan ketidaksesuaian.',
          'Analisis harus menjawab pertanyaan penelitian dan mengikuti jenis desain serta data. Hasil yang tidak sesuai hipotesis tetap perlu dilaporkan; analisis tambahan sebaiknya dibedakan dari analisis yang telah direncanakan.',
        ],
      },
      {
        title: 'Tafsirkan dan komunikasikan hasil',
        paragraphs: [
          'Kesimpulan mempertimbangkan besar efek, ketidakpastian, keterbatasan desain, potensi bias, dan kecocokan hasil dengan bukti lain. Nilai statistik tidak menggantikan pertimbangan klinis, sosial, atau manfaat praktis.',
          'Pelaporan yang lengkap memungkinkan pembaca memahami apa yang dilakukan, mengapa, dan apa yang masih belum diketahui. Hasil dapat disebarluaskan melalui laporan, artikel, presentasi, atau ringkasan yang mudah diakses masyarakat.',
        ],
      },
    ],
    example:
      'Tim ingin mengetahui apakah kelas edukasi gizi membantu mahasiswa memahami label makanan. Mereka meninjau literatur, menentukan mahasiswa sasaran, memilih alat ukur pemahaman, meminta persetujuan etik, menjalankan kelas, menganalisis perubahan nilai, lalu menjelaskan hasil serta keterbatasannya.',
    takeaways: [
      'Pertanyaan yang jelas menjadi dasar pilihan desain, pengukuran, dan analisis.',
      'Protokol dan tinjauan etik disiapkan sebelum pengumpulan data.',
      'Hasil harus dilaporkan transparan, termasuk ketidakpastian dan keterbatasan.',
    ],
    quiz: {
      question: 'Mengapa rencana penelitian sebaiknya dibuat sebelum hasil diketahui?',
      options: ['Agar keputusan sesuai pertanyaan dan tidak dipilih hanya setelah melihat hasil', 'Agar hasil selalu mendukung hipotesis', 'Agar peneliti tidak perlu melaporkan keterbatasan'],
      answer: 'Agar keputusan sesuai pertanyaan dan tidak dipilih hanya setelah melihat hasil',
      explanation: 'Protokol yang direncanakan sebelumnya membantu menjaga konsistensi metode dan mengurangi keputusan analisis yang dipengaruhi hasil.',
    },
    glossary: [
      { term: 'Protokol', definition: 'Dokumen yang menjelaskan tujuan, metode, prosedur, analisis, dan perlindungan peserta penelitian.' },
      { term: 'Reprodusibilitas', definition: 'Sejauh mana proses dan analisis dapat ditelusuri atau diulang menggunakan informasi yang memadai.' },
    ],
  }

export default lesson
