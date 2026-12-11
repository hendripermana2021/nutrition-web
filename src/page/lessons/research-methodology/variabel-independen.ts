import type { StudyLesson } from '../lessonTypes'

const lesson: StudyLesson = {
    topic: 'Variabel Independen',
    englishTitle: 'Independent Variables',
    introduction:
      'Variabel independen adalah variabel yang digunakan untuk menjelaskan, membandingkan, atau memprediksi variasi hasil. Dalam penelitian intervensi, variabel ini sering berupa perlakuan yang ditetapkan; dalam penelitian observasional, istilah paparan atau prediktor sering lebih tepat. Nama “independen” sendiri tidak membuktikan bahwa variabel menyebabkan hasil.',
    objectives: [
      'Mengenali peran variabel independen, paparan, dan prediktor.',
      'Mendefinisikan cara pengukuran dan kategorisasi variabel.',
      'Menghindari tafsir kausal hanya berdasarkan nama variabel.',
    ],
    analogy:
      'Dalam percobaan tanaman, jumlah cahaya yang diberikan adalah faktor yang diubah atau diamati, sedangkan pertumbuhan tanaman adalah hasil. Cahaya menjadi variabel penjelas dalam rancangan itu. Tetapi jika tanaman berbeda jenis dan jenis tanaman tidak diperhatikan, perbandingan cahaya bisa menyesatkan.',
    map: ['Konsep/paparan', 'Definisi operasional', 'Skala dan kategori', 'Pencatatan dan pemeriksaan'],
    sections: [
      {
        title: 'Peran variabel dalam pertanyaan',
        paragraphs: [
          'Variabel independen dapat berupa paparan lingkungan, kebiasaan, karakteristik sosial, intervensi, atau skor psikologis. Peneliti menentukan apakah variabel diperlakukan sebagai kategori, urutan, atau angka kontinu berdasarkan makna dan rencana analisis.',
          'Pada studi observasional, “paparan” lebih netral daripada “penyebab” sebelum bukti kausal dinilai. Prediktor dapat membantu memprediksi hasil tanpa ditafsirkan sebagai faktor penyebab.',
        ],
      },
      {
        title: 'Buat definisi operasional yang jelas',
        paragraphs: [
          'Jelaskan apa yang diukur, alat atau sumber datanya, satuan, waktu pengukuran, dan aturan kategorisasi. Contoh “aktivitas fisik tinggi” belum jelas sebelum peneliti menyebut instrumen, ambang, dan periode rujukan.',
          'Hindari membagi angka kontinu menjadi kategori tanpa alasan karena informasi dapat hilang dan hasil bergantung pada titik potong. Jika kategori diperlukan, gunakan definisi yang memiliki dasar substantif dan jelaskan alasannya.',
        ],
      },
      {
        title: 'Kualitas pengukuran dan pengodean',
        paragraphs: [
          'Pastikan nilai yang lebih tinggi memiliki makna konsisten, data hilang diberi kode yang jelas, dan kategori acuan ditentukan. Periksa rentang, nilai yang tidak mungkin, dan kesesuaian dengan formulir sumber.',
          'Pengukuran berulang dapat berubah dari waktu ke waktu. Tentukan apakah paparan diukur sekali, sebagai rata-rata, atau sebagai perubahan, sesuai pertanyaan penelitian.',
        ],
      },
    ],
    example:
      'Penelitian tidur dan konsentrasi dapat mengukur durasi tidur dengan jurnal tujuh hari. Variabel independennya adalah rata-rata jam tidur per malam, yang dapat dianalisis sebagai angka kontinu. Mengubahnya menjadi “cukup/kurang” memerlukan ambang yang dijelaskan dan dapat mengurangi detail.',
    takeaways: [
      'Variabel independen menjelaskan atau membandingkan variasi hasil; istilahnya tidak otomatis berarti sebab.',
      'Definisikan alat ukur, satuan, waktu, dan kategorisasi.',
      'Jaga konsistensi kode, kategori acuan, serta penanganan data hilang.',
    ],
    quiz: {
      question: 'Apakah label “variabel independen” membuktikan bahwa variabel tersebut menyebabkan hasil?',
      options: ['Ya, selalu', 'Tidak; kesimpulan sebab membutuhkan desain dan bukti tambahan', 'Ya, jika variabelnya berupa angka'],
      answer: 'Tidak; kesimpulan sebab membutuhkan desain dan bukti tambahan',
      explanation: 'Nama variabel menggambarkan peran dalam analisis, bukan jaminan hubungan sebab-akibat.',
    },
    glossary: [
      { term: 'Definisi operasional', definition: 'Aturan konkret mengenai bagaimana variabel didefinisikan dan diukur.' },
      { term: 'Variabel kontinu', definition: 'Variabel numerik yang dapat memiliki banyak nilai dalam suatu rentang.' },
    ],
  }

export default lesson
