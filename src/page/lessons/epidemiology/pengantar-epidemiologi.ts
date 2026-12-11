import type { StudyLesson } from '../lessonTypes'

const lesson: StudyLesson = {
    topic: 'Pengantar Epidemiologi',
    englishTitle: 'Introduction to Epidemiology',
    introduction:
      'Epidemiologi adalah ilmu yang mempelajari bagaimana masalah kesehatan tersebar dalam kelompok manusia, faktor apa yang berkaitan dengannya, dan bagaimana pengetahuan itu digunakan untuk mencegah serta mengendalikan masalah kesehatan. Fokusnya bukan hanya pada satu pasien, tetapi juga pada pola dan penyebab yang dapat dipelajari pada populasi.',
    objectives: [
      'Menjelaskan definisi dan tujuan epidemiologi.',
      'Membedakan pendekatan pada individu dan populasi.',
      'Menghubungkan temuan epidemiologi dengan pencegahan kesehatan.',
    ],
    analogy:
      'Bayangkan epidemiolog seperti detektif yang memetakan sebuah kejadian. Ia tidak hanya bertanya “siapa yang sakit?”, tetapi juga “di mana dan kapan kejadian muncul?”, “siapa yang lebih sering terdampak?”, serta “apa kesamaan atau perbedaan paparan mereka?”. Petunjuk populasi membantu menemukan pola, tetapi belum otomatis membuktikan penyebab.',
    map: ['Populasi', 'Pola orang–tempat–waktu', 'Faktor yang mungkin berperan', 'Pencegahan dan evaluasi'],
    sections: [
      {
        title: 'Apa yang dipelajari epidemiologi?',
        paragraphs: [
          'Definisi klasik epidemiologi mencakup distribusi dan determinan keadaan atau kejadian yang berhubungan dengan kesehatan pada populasi tertentu, serta penerapan pengetahuan tersebut untuk mengendalikan masalah kesehatan. “Distribusi” menjelaskan pola menurut orang, tempat, dan waktu; “determinan” mencakup faktor yang dapat memengaruhi atau berkaitan dengan keadaan kesehatan.',
          'Kejadian yang dikaji tidak terbatas pada penyakit menular. Epidemiologi juga digunakan untuk mempelajari cedera, penyakit kronis, kesehatan ibu dan anak, perilaku kesehatan, paparan lingkungan, serta pemanfaatan layanan kesehatan.',
        ],
      },
      {
        title: 'Mengapa fokusnya populasi?',
        paragraphs: [
          'Dokter klinis terutama menilai kondisi dan perawatan seseorang. Epidemiologi melengkapi sudut pandang itu dengan melihat kelompok: berapa banyak orang terdampak, siapa yang berisiko lebih tinggi, bagaimana pola berubah, dan apakah suatu program menjangkau masyarakat yang membutuhkan.',
          'Hasil pada tingkat kelompok tidak selalu dapat diterapkan langsung pada setiap individu. Keputusan klinis tetap mempertimbangkan kondisi, riwayat, dan preferensi pasien.',
        ],
      },
      {
        title: 'Dari pengamatan ke tindakan',
        paragraphs: [
          'Epidemiologi membantu mengidentifikasi masalah, menggambarkan besar dan sebarannya, membangun dugaan faktor terkait, menguji dugaan dengan desain yang sesuai, lalu mengevaluasi intervensi. Dalam wabah, misalnya, penyelidikan dapat membantu menemukan sumber paparan dan mengarahkan langkah pencegahan.',
          'Data yang baik harus dikumpulkan secara etis, ditafsirkan sesuai keterbatasannya, dan disampaikan dengan jelas. Pola yang ditemukan menjadi dasar keputusan, bukan pengganti penilaian sebab-akibat atau pertimbangan konteks.',
        ],
        points: [
          'Deskripsi menjawab: siapa, di mana, dan kapan?',
          'Analisis menjawab: apakah paparan tertentu berkaitan dengan hasil kesehatan?',
          'Tindakan menjawab: langkah apa yang masuk akal untuk mencegah atau mengurangi dampak?',
        ],
      },
    ],
    example:
      'Puskesmas melihat bahwa kunjungan diare meningkat di beberapa desa setelah hujan lebat. Tim dapat memetakan lokasi dan waktu kasus, menanyakan sumber air yang digunakan, lalu menguji hipotesis dan memperbaiki akses air aman. Kenaikan kasus memberi petunjuk untuk diselidiki, bukan bukti bahwa hujan sendirilah penyebabnya.',
    takeaways: [
      'Epidemiologi mengkaji pola kesehatan dan faktor terkait pada populasi.',
      'Kerangka orang, tempat, dan waktu membantu menyusun gambaran masalah.',
      'Temuan epidemiologi mendukung pencegahan, tetapi asosiasi belum tentu sebab-akibat.',
    ],
    quiz: {
      question: 'Apa fokus utama epidemiologi?',
      options: ['Hanya diagnosis seorang pasien', 'Pola dan faktor kesehatan pada populasi', 'Hanya pengembangan obat di laboratorium'],
      answer: 'Pola dan faktor kesehatan pada populasi',
      explanation: 'Epidemiologi mempelajari distribusi dan determinan masalah kesehatan pada kelompok manusia serta menggunakan hasilnya untuk pencegahan dan pengendalian.',
    },
    glossary: [
      { term: 'Distribusi', definition: 'Pola kejadian kesehatan menurut orang, tempat, dan waktu.' },
      { term: 'Determinan', definition: 'Faktor yang dapat memengaruhi atau berkaitan dengan keadaan kesehatan.' },
    ],
  }

export default lesson
