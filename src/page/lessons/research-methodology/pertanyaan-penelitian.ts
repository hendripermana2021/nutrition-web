import type { StudyLesson } from '../lessonTypes'

const lesson: StudyLesson = {
    topic: 'Pertanyaan Penelitian',
    englishTitle: 'Research Questions',
    introduction:
      'Pertanyaan penelitian menyatakan dengan tepat hal yang ingin diketahui. Pertanyaan yang baik cukup fokus untuk dijawab dengan data, tetapi juga penting dan relevan. Rumusan ini menjadi kompas bagi pemilihan desain, populasi, variabel, instrumen, dan analisis.',
    objectives: [
      'Menyusun pertanyaan yang jelas, spesifik, dan dapat dijawab.',
      'Mengenali ciri pertanyaan yang layak diteliti.',
      'Membedakan tujuan penelitian dengan pertanyaan penelitian.',
    ],
    analogy:
      'Pertanyaan penelitian seperti alamat tujuan pada aplikasi peta. Jika alamatnya hanya “pergi ke suatu tempat”, rute tidak dapat direncanakan. Semakin jelas tujuan, titik awal, dan batas waktunya, semakin mudah memilih rute penelitian yang sesuai.',
    map: ['Masalah yang penting', 'Bukti yang belum cukup', 'Populasi dan konsep', 'Pertanyaan yang terukur'],
    sections: [
      {
        title: 'Mulai dari masalah yang nyata',
        paragraphs: [
          'Pilih masalah berdasarkan dampaknya, relevansi bagi masyarakat atau ilmu, dan adanya ketidakpastian yang bisa dijawab. Tinjauan literatur awal membantu memastikan penelitian tidak sekadar mengulang hal yang sudah mapan tanpa alasan.',
          'Bedakan topik luas seperti “kesehatan mahasiswa” dari pertanyaan spesifik seperti “apakah durasi tidur berkaitan dengan konsentrasi belajar pada mahasiswa tahun pertama selama satu semester?”. Pertanyaan spesifik membantu menentukan siapa yang diteliti, apa yang diukur, dan kapan.',
        ],
      },
      {
        title: 'Gunakan kriteria kelayakan',
        paragraphs: [
          'Kerangka FINER dapat membantu menilai pertanyaan: feasible (layak dilakukan), interesting (menarik bagi peneliti dan pemangku kepentingan), novel (menambah pengetahuan), ethical (dapat dilakukan secara etis), dan relevant (bermanfaat). Kerangka ini adalah alat berpikir, bukan skor mekanis yang menggantikan pertimbangan.',
          'Kelayakan mencakup waktu, biaya, akses peserta, keterampilan tim, kualitas alat ukur, dan jumlah data yang mungkin diperoleh. Pertanyaan yang penting tetapi mustahil dijawab dengan sumber daya yang ada dapat dipersempit atau diubah metodenya.',
        ],
      },
      {
        title: 'Buat pertanyaan yang dapat dioperasionalkan',
        paragraphs: [
          'Jelaskan populasi, paparan atau intervensi, pembanding bila relevan, hasil, dan rentang waktu. Definisikan istilah yang berpotensi ditafsirkan berbeda, misalnya “aktivitas tinggi”, “kepatuhan”, atau “perbaikan”.',
          'Pertanyaan kuantitatif biasanya menilai frekuensi, hubungan, perbedaan, atau efek. Pertanyaan kualitatif dapat mengeksplorasi pengalaman, makna, hambatan, dan proses. Metode harus sesuai dengan jenis pengetahuan yang ingin diperoleh.',
        ],
      },
    ],
    example:
      'Topik “stres pada mahasiswa” dapat dipersempit menjadi: “Bagaimana mahasiswa tahun pertama menggambarkan faktor yang membantu mereka mengelola stres selama masa ujian?”. Ini merupakan pertanyaan pengalaman, sehingga wawancara kualitatif mungkin lebih sesuai daripada menghitung prevalensi saja.',
    takeaways: [
      'Pertanyaan penelitian menentukan arah seluruh keputusan metodologis.',
      'Pertanyaan yang fokus menyebutkan populasi, konsep atau paparan, hasil, dan konteks yang relevan.',
      'Kelayakan, etika, kepentingan, dan relevansi perlu diperiksa sejak awal.',
    ],
    quiz: {
      question: 'Manakah ciri pertanyaan penelitian yang lebih siap diteliti?',
      options: ['Topiknya sangat luas dan belum menyebut populasi', 'Variabel, populasi, dan konteksnya cukup jelas untuk menentukan metode', 'Sudah mengasumsikan hasil yang diharapkan benar'],
      answer: 'Variabel, populasi, dan konteksnya cukup jelas untuk menentukan metode',
      explanation: 'Pertanyaan yang spesifik membantu peneliti menentukan desain dan data yang diperlukan tanpa mengunci kesimpulan terlebih dahulu.',
    },
    glossary: [
      { term: 'FINER', definition: 'Kerangka untuk menilai kelayakan, daya tarik, kebaruan, etika, dan relevansi pertanyaan penelitian.' },
      { term: 'Operasionalisasi', definition: 'Menentukan bagaimana konsep abstrak akan didefinisikan dan diukur.' },
    ],
  }

export default lesson
