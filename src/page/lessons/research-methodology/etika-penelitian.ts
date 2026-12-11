import type { StudyLesson } from '../lessonTypes'

const lesson: StudyLesson = {
    topic: 'Etika Penelitian',
    englishTitle: 'Research Ethics',
    introduction:
      'Etika penelitian melindungi hak, keselamatan, martabat, dan kesejahteraan peserta sekaligus menjaga kepercayaan publik terhadap ilmu. Penelitian yang bernilai tetap dapat merugikan bila peserta tidak memahami keterlibatannya, risiko tidak dikelola, atau data pribadi ditangani dengan ceroboh.',
    objectives: [
      'Menjelaskan prinsip penghormatan terhadap peserta, manfaat, dan keadilan.',
      'Memahami persetujuan setelah penjelasan, privasi, dan pengelolaan risiko.',
      'Mengetahui peran komite etik dan integritas penelitian.',
    ],
    analogy:
      'Etika penelitian seperti aturan keselamatan saat membangun jembatan. Tujuannya bukan menghambat pekerjaan, melainkan memastikan orang yang menggunakan atau terlibat tidak menanggung risiko yang tidak perlu. Pemeriksaan dilakukan sebelum, selama, dan setelah pekerjaan, bukan hanya saat dokumen disetujui.',
    map: ['Nilai ilmiah dan risiko', 'Tinjauan independen', 'Persetujuan dan perlindungan', 'Pemantauan dan pelaporan jujur'],
    sections: [
      {
        title: 'Prinsip utama perlindungan manusia',
        paragraphs: [
          'Penghormatan terhadap individu berarti peserta diberi informasi dan ruang untuk memutuskan secara sukarela. Prinsip manfaat dan tidak merugikan mendorong peneliti memaksimalkan manfaat yang masuk akal dan mengurangi risiko. Keadilan menuntut pemilihan peserta serta pembagian manfaat dan beban yang wajar.',
          'Prinsip ini membantu menilai desain, perekrutan, persetujuan, pengumpulan data, dan penyebaran hasil. Perlindungan tidak berhenti setelah formulir persetujuan ditandatangani.',
        ],
      },
      {
        title: 'Persetujuan setelah penjelasan',
        paragraphs: [
          'Calon peserta perlu mendapat informasi yang mudah dipahami tentang tujuan, prosedur, durasi, risiko, manfaat yang mungkin, alternatif, kerahasiaan, kontak peneliti, dan hak untuk menolak atau berhenti tanpa hukuman yang tidak semestinya. Persetujuan harus diberikan secara sukarela dan dapat ditarik sesuai ketentuan.',
          'Persetujuan adalah proses komunikasi, bukan sekadar tanda tangan. Untuk anak atau orang yang membutuhkan dukungan pengambilan keputusan, prosedur izin wali dan persetujuan peserta mengikuti aturan etik dan hukum yang berlaku.',
        ],
      },
      {
        title: 'Risiko, privasi, dan keamanan data',
        paragraphs: [
          'Risiko dapat bersifat fisik, psikologis, sosial, ekonomi, atau terkait privasi. Peneliti perlu menilai kemungkinan dan tingkat dampak, mengurangi risiko yang dapat dicegah, menjelaskan risiko sisa, serta menyiapkan prosedur jika masalah muncul.',
          'Kerahasiaan berarti membatasi akses dan penggunaan data sesuai tujuan; anonimitas berarti identitas tidak dikumpulkan atau tidak dapat dihubungkan kembali. Data berkode masih dapat diidentifikasi bila kunci penghubung disimpan, sehingga harus dilindungi dengan akses terbatas, penyimpanan aman, dan jadwal retensi yang jelas.',
        ],
      },
      {
        title: 'Tinjauan etik dan integritas ilmiah',
        paragraphs: [
          'Komite etik penelitian menilai protokol secara independen sebelum penelitian yang memerlukan tinjauan dimulai. Peneliti tetap bertanggung jawab melaporkan perubahan, kejadian tidak diharapkan, dan informasi baru sesuai prosedur institusi.',
          'Integritas ilmiah melarang fabrikasi data, falsifikasi, plagiarisme, dan pelaporan yang menyesatkan. Konflik kepentingan perlu diungkapkan; kontribusi penulis harus wajar; hasil negatif dan keterbatasan tidak boleh disembunyikan.',
        ],
      },
    ],
    example:
      'Dalam survei kesehatan mental mahasiswa, peneliti menjelaskan bahwa pertanyaan bersifat pribadi, partisipasi sukarela, data disimpan berkode dengan akses terbatas, dan peserta dapat melewati pertanyaan atau berhenti sesuai protokol. Tim juga menyiapkan informasi bantuan bila pertanyaan menimbulkan ketidaknyamanan.',
    takeaways: [
      'Etika melindungi hak, keselamatan, privasi, dan martabat peserta.',
      'Persetujuan adalah proses sukarela yang membutuhkan penjelasan yang dapat dipahami.',
      'Tinjauan komite etik, keamanan data, dan integritas pelaporan sama-sama penting.',
    ],
    quiz: {
      question: 'Apa yang paling tepat menggambarkan persetujuan setelah penjelasan?',
      options: ['Tanda tangan yang membuat peserta tidak boleh berhenti', 'Proses sukarela agar peserta memahami penelitian dan dapat memutuskan', 'Izin yang hanya diperlukan setelah data dikumpulkan'],
      answer: 'Proses sukarela agar peserta memahami penelitian dan dapat memutuskan',
      explanation: 'Persetujuan adalah proses komunikasi dan keputusan sukarela; peserta tetap memiliki hak sesuai protokol untuk menolak atau berhenti.',
    },
    glossary: [
      { term: 'Persetujuan setelah penjelasan', definition: 'Persetujuan sukarela setelah calon peserta memahami informasi penting penelitian.' },
      { term: 'Kerahasiaan', definition: 'Perlindungan informasi peserta dari akses atau penggunaan yang tidak berwenang.' },
    ],
  }

export default lesson
