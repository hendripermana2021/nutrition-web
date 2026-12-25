
import type { StudyLesson } from '../lessonTypes'

// Pengayaan: Ivo Yuliana (2026), Associations of Caregiving Time with Dietary Habits and Lifestyles Among Japanese Adults, tesis S2 Ehime University.
// Usulan S3 dan angka latihan hipotetis bukan hasil tesis.

const lesson: StudyLesson = {
  topic: 'Etika Penelitian',
  englishTitle: 'Research Ethics',

  introduction:
    'Etika penelitian adalah aturan dan prinsip yang membantu peneliti melakukan penelitian dengan jujur, adil, dan tidak merugikan orang lain. Bayangkan seseorang ingin meneliti kebiasaan makan siswa di sekolah. Peneliti tidak boleh langsung mengambil foto, bertanya tentang kehidupan pribadi, atau menggunakan jawaban siswa tanpa penjelasan. Mereka harus menghormati hak, keselamatan, dan privasi setiap peserta. Jadi, penelitian yang baik bukan hanya menghasilkan pengetahuan, tetapi juga melindungi orang-orang yang terlibat di dalamnya.',

  objectives: [
    'Memahami mengapa penelitian membutuhkan aturan etika.',
    'Mengenali tiga prinsip utama etika penelitian.',
    'Memahami persetujuan setelah penjelasan (informed consent).',
    'Menjelaskan pentingnya menjaga privasi dan keamanan data.',
    'Mengetahui peran komite etik dan tanggung jawab peneliti.',
    'Mengenali contoh perilaku yang melanggar etika penelitian.',
    "Membedakan prosedur persetujuan pada kedua studi tesis dan menyiapkan perlindungan peserta S3.",
  ],

  analogy:
    "Meminjam buku milik teman memerlukan izin dan tanggung jawab menjaga isinya. Peneliti juga harus memperoleh izin yang layak, melindungi informasi, serta menghormati keputusan peserta.",

  map: [
    '1. Mengapa etika penelitian penting?',
    '2. Prinsip utama etika penelitian',
    '3. Persetujuan peserta',
    '4. Risiko dan keselamatan',
    '5. Privasi dan keamanan data',
    '6. Peran komite etik',
    '7. Kejujuran dan integritas ilmiah',
  ],

  sections: [
    {
      title: '1. Mengapa Penelitian Membutuhkan Etika?',
      paragraphs: [
        'Penelitian sering melibatkan manusia. Peneliti mungkin meminta seseorang menjawab pertanyaan, menjalani pemeriksaan kesehatan, memberikan sampel darah, atau mengikuti suatu kegiatan.',
        'Walaupun tujuannya untuk mendapatkan pengetahuan baru, kegiatan tersebut dapat membuat peserta merasa tidak nyaman atau bahkan mengalami kerugian jika dilakukan dengan sembarangan.',
        'Misalnya, seorang peneliti ingin mengetahui kebiasaan makan siswa. Ia tidak boleh menyebarkan jawaban pribadi siswa kepada teman-temannya. Informasi tersebut harus dijaga.',
        'Etika penelitian membantu memastikan bahwa peserta dihormati, dilindungi, dan diperlakukan dengan baik selama penelitian berlangsung.',
      ],
      points: [
        'Melindungi hak dan keselamatan peserta.',
        'Menghormati privasi dan martabat manusia.',
        'Mencegah tindakan yang merugikan.',
        'Menjaga kepercayaan masyarakat terhadap ilmu pengetahuan.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d',
        alt: 'Tenaga kesehatan sedang berkomunikasi dengan pasien',
        caption: 'Penelitian harus menghormati orang yang menjadi peserta.',
      },
    },
    {
      title: '2. Tiga Prinsip Utama Etika Penelitian',
      paragraphs: [
        'Ada tiga prinsip penting yang sering digunakan untuk memahami etika penelitian pada manusia. Prinsip ini dikenal melalui Belmont Report.',
        'Pertama, respect for persons atau menghormati individu. Artinya, setiap orang memiliki hak untuk membuat keputusan sendiri. Peneliti harus memberikan informasi yang cukup dan tidak memaksa seseorang ikut penelitian.',
        'Kedua, beneficence atau berbuat baik dan mengurangi bahaya. Peneliti harus berusaha memberikan manfaat yang masuk akal dan mengurangi risiko yang mungkin dialami peserta.',
        'Ketiga, justice atau keadilan. Artinya, peserta harus dipilih secara adil. Peneliti tidak boleh membebankan risiko hanya kepada kelompok tertentu tanpa alasan yang dapat dibenarkan.',
      ],
      points: [
        'Respect for persons: menghormati pilihan dan hak seseorang.',
        'Beneficence: memaksimalkan manfaat dan mengurangi risiko.',
        'Justice: memperlakukan peserta secara adil.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902',
        alt: 'Sekelompok orang berdiskusi dan bekerja bersama',
        caption: 'Menghormati, melindungi, dan memperlakukan peserta secara adil.',
      },
    },
    {
      title: '3. Persetujuan Setelah Penjelasan (Informed Consent)',
      paragraphs: [
        'Sebelum seseorang mengikuti penelitian, peneliti harus menjelaskan kegiatan yang akan dilakukan. Setelah memahami penjelasan tersebut, calon peserta dapat memutuskan apakah ingin ikut atau tidak.',
        'Proses ini disebut informed consent atau persetujuan setelah penjelasan. Persetujuan bukan sekadar meminta tanda tangan, tetapi memastikan bahwa peserta benar-benar memahami penelitian.',
        'Misalnya, sebelum siswa mengisi kuesioner tentang makanan yang biasa dikonsumsi, peneliti menjelaskan tujuan pertanyaan, lama pengisian, cara menjaga data, dan apakah ada risiko ketidaknyamanan.',
        'Peserta harus mengikuti penelitian secara sukarela. Mereka juga memiliki hak untuk menolak atau berhenti sesuai ketentuan penelitian, tanpa mendapatkan hukuman yang tidak semestinya.',
        'Jika peserta masih anak-anak, izin orang tua atau wali biasanya diperlukan sesuai aturan. Anak juga perlu mendapatkan penjelasan yang sesuai usianya dan dilibatkan dalam memberikan persetujuan atau kesediaan (assent) sesuai kemampuan dan ketentuan yang berlaku.',
      ],
      points: [
        'Penelitian harus dijelaskan dengan bahasa yang mudah dipahami.',
        'Peserta harus mengetahui risiko dan manfaat yang mungkin.',
        'Keputusan untuk ikut harus sukarela.',
        'Peserta dapat menolak atau berhenti sesuai ketentuan.',
        'Anak-anak memerlukan perlindungan dan prosedur izin khusus.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40',
        alt: 'Seseorang sedang membaca dokumen sebelum memberikan persetujuan',
        caption: 'Peserta perlu memahami informasi sebelum memutuskan untuk ikut.',
      },
    },
    {
      title: '4. Risiko dan Keselamatan Peserta',
      paragraphs: [
        'Setiap penelitian perlu memikirkan kemungkinan risiko yang dapat dialami peserta. Risiko tidak selalu berupa luka atau rasa sakit. Ada juga risiko perasaan, hubungan sosial, keuangan, dan privasi.',
        'Contohnya, pertanyaan tentang berat badan atau kebiasaan makan dapat membuat seseorang merasa malu atau tidak nyaman. Peneliti harus menyampaikan pertanyaan dengan sopan dan tidak menghakimi.',
        'Sebelum penelitian dimulai, peneliti perlu memikirkan cara mencegah atau mengurangi risiko tersebut. Jika muncul masalah selama penelitian, tim harus mengikuti prosedur penanganan yang telah disiapkan.',
        'Tujuan penelitian yang baik tidak berarti peneliti boleh mengabaikan keselamatan peserta. Manfaat penelitian harus dipertimbangkan bersama risiko yang mungkin terjadi.',
      ],
      points: [
        'Risiko fisik: rasa sakit atau cedera.',
        'Risiko psikologis: stres, takut, atau malu.',
        'Risiko sosial: informasi pribadi diketahui orang lain.',
        'Risiko ekonomi: kerugian biaya atau pekerjaan.',
        'Risiko privasi: data pribadi digunakan tanpa izin.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1584515933487-779824d29309',
        alt: 'Petugas kesehatan memberikan perhatian kepada pasien',
        caption: 'Keselamatan dan kenyamanan peserta harus menjadi perhatian.',
      },
    },
    {
      title: '5. Privasi dan Keamanan Data',
      paragraphs: [
        'Saat melakukan penelitian, peneliti dapat mengumpulkan nama, usia, alamat, kondisi kesehatan, atau kebiasaan makan peserta. Informasi tersebut tidak boleh disebarkan sembarangan.',
        'Privasi berarti menghormati ruang pribadi dan informasi seseorang. Kerahasiaan (confidentiality) berarti melindungi informasi yang telah diberikan agar tidak diakses atau digunakan oleh orang yang tidak berwenang.',
        'Salah satu cara melindungi data adalah mengganti nama peserta dengan kode. Misalnya, nama Andi diganti menjadi P001 dan nama Budi menjadi P002.',
        'Namun, menggunakan kode tidak selalu berarti data sudah anonim. Jika peneliti masih memiliki daftar yang menghubungkan kode dengan nama asli, identitas peserta masih dapat diketahui. Karena itu, daftar tersebut harus disimpan secara terpisah dan aman.',
        'Peneliti juga harus menentukan siapa yang boleh membuka data, di mana data disimpan, dan berapa lama data boleh disimpan.',
      ],
      points: [
        'Jangan menyebarkan identitas peserta.',
        'Gunakan kode jika sesuai dengan rancangan penelitian.',
        'Batasi akses hanya kepada orang yang berwenang.',
        'Simpan data di tempat yang aman.',
        'Jangan gunakan data untuk tujuan yang tidak disetujui.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3',
        alt: 'Seseorang bekerja menggunakan laptop',
        caption: 'Data penelitian harus disimpan dan dikelola dengan aman.',
      },
    },
    {
      title: '6. Komite Etik Penelitian (Research Ethics Committee)',
      paragraphs: [
        'Komite etik adalah kelompok independen yang bertugas menilai apakah suatu penelitian sudah memperhatikan hak, keselamatan, dan kesejahteraan peserta.',
        'Sebelum penelitian yang membutuhkan peninjauan etik dimulai, peneliti mengajukan rencana penelitian atau protokol kepada komite etik.',
        'Komite etik akan memeriksa beberapa hal, seperti tujuan penelitian, cara memilih peserta, proses persetujuan, risiko, manfaat, dan cara menjaga data pribadi.',
        'Jika ada bagian yang perlu diperbaiki, peneliti harus melakukan perbaikan sesuai arahan sebelum penelitian dimulai. Persetujuan etik bukan berarti peneliti boleh mengabaikan aturan setelahnya. Peneliti tetap harus melaporkan perubahan atau masalah sesuai prosedur.',
      ],
      points: [
        'Memeriksa rencana penelitian.',
        'Menilai risiko dan manfaat.',
        'Memastikan hak peserta dilindungi.',
        'Memeriksa proses persetujuan dan perlindungan data.',
        'Memantau informasi atau masalah tertentu selama penelitian sesuai ketentuan.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1521791136064-7986c2920216',
        alt: 'Sekelompok profesional sedang melakukan rapat',
        caption: 'Komite etik menilai penelitian secara independen.',
      },
    },
    {
      title: '7. Kejujuran dalam Penelitian (Research Integrity)',
      paragraphs: [
        'Peneliti harus jujur dalam mengumpulkan, menganalisis, dan melaporkan hasil penelitian. Hasil penelitian tidak harus selalu sesuai dengan dugaan awal.',
        'Bayangkan seorang peneliti menduga bahwa edukasi gizi dapat meningkatkan pemahaman siswa. Namun, setelah penelitian dilakukan, ternyata nilai siswa tidak berubah. Peneliti tetap harus melaporkan hasil tersebut dengan jujur.',
        'Ada beberapa tindakan yang termasuk pelanggaran serius terhadap integritas ilmiah. Fabrikasi berarti membuat data yang sebenarnya tidak pernah dikumpulkan. Falsifikasi berarti mengubah atau memanipulasi data sehingga hasilnya menyesatkan. Plagiarisme berarti menggunakan ide atau tulisan orang lain tanpa memberikan pengakuan yang semestinya.',
        'Peneliti juga perlu menjelaskan keterbatasan penelitian dan mengungkapkan konflik kepentingan yang dapat memengaruhi penelitian.',
      ],
      points: [
        'Fabrikasi: membuat data palsu.',
        'Falsifikasi: mengubah atau memanipulasi data.',
        'Plagiarisme: mengambil karya orang lain tanpa pengakuan yang semestinya.',
        'Konflik kepentingan: kepentingan pribadi atau keuangan yang dapat memengaruhi penilaian penelitian.',
        'Laporkan hasil, termasuk hasil yang tidak sesuai dugaan.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1456324504439-367cee3b3c32',
        alt: 'Seseorang sedang menulis dan memeriksa dokumen',
        caption: 'Kejujuran merupakan dasar kepercayaan terhadap hasil penelitian.',
      },
    },
    {
      title: '8. Contoh Penerapan Etika dalam Penelitian Gizi',
      paragraphs: [
        'Bayangkan sebuah tim ingin meneliti kebiasaan makan dan status gizi siswa sekolah. Mereka berencana mengukur tinggi badan dan berat badan serta memberikan kuesioner tentang makanan yang dikonsumsi.',
        'Sebelum penelitian dimulai, tim menjelaskan tujuan dan prosedur kepada pihak sekolah, orang tua atau wali, serta siswa sesuai ketentuan etik. Mereka juga memastikan izin dan persetujuan yang diperlukan telah diperoleh.',
        'Saat mengukur tubuh siswa, peneliti menjaga privasi dan tidak mengumumkan berat badan seseorang di depan teman-temannya. Hasil pemeriksaan disimpan menggunakan kode dan hanya dapat diakses oleh tim yang berwenang.',
        'Jika ada siswa yang tidak ingin mengikuti kegiatan, keputusan tersebut harus dihormati. Peneliti tidak boleh mempermalukan atau memaksa siswa.',
        'Dengan cara ini, penelitian dapat menghasilkan informasi yang bermanfaat tanpa mengabaikan hak dan keselamatan peserta.',
      ],
      points: [
        'Meminta izin dan persetujuan sesuai ketentuan.',
        'Menjelaskan kegiatan dengan bahasa yang mudah dipahami.',
        'Menjaga privasi ketika melakukan pengukuran.',
        'Menyimpan hasil pemeriksaan dengan aman.',
        'Menghormati peserta yang menolak atau berhenti.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef',
        alt: 'Petugas kesehatan sedang melakukan pemeriksaan',
        caption: 'Penelitian kesehatan harus dilakukan dengan menghormati peserta.',
      },
    },
    {
      title: "Studi kasus tesis S2 dan pengembangan S3",
      paragraphs: [
        "Metode Studi 1 tesis Ivo Yuliana (2026) menyatakan protokol disetujui institutional review board Ehime University Hospital dan informed consent diperoleh dari peserta. Studi 2 menyatakan mendapat persetujuan komite etik terkait, memberikan penjelasan tertulis, dan memperoleh persetujuan elektronik dalam survei anonim. Nomor persetujuan, identitas komite Studi 2, serta dokumen persetujuan rinci perlu dilihat pada berkas asli bila hendak mereplikasi; jangan mengisinya dengan dugaan.",
        "Usulan S3: ajukan protokol baru atau perubahan kepada komite etik yang berwenang sebelum merekrut atau memakai data lama untuk tujuan baru. Terangkan tujuan, durasi, beban pengisian, risiko privasi, kebebasan untuk menolak dan menarik diri sesuai ketentuan, serta penggunaan dan penyimpanan data. Caregiver boleh menolak pertanyaan sensitif tanpa paksaan; tidak perlu mengumpulkan informasi identitas penerima perawatan jika tidak diperlukan.",
        "Untuk follow-up, jika kontak peserta diperlukan, data bukan sepenuhnya anonim. Gunakan ID penelitian, pisahkan kontak dan dataset analitik, batasi akses, simpan dengan aman, dan jelaskan retensi serta aturan publikasi. Laporkan kelompok kecil dengan perlindungan terhadap reidentifikasi; jangan membagikan data individual tesis tanpa otorisasi yang tepat.",
        "Rujukan: tesis, Study design and participants Studi 1–2; WHO (2006), bab 3, hlm. 58–60 (etika). Usulan operasional perlu disesuaikan dengan kebijakan institusi dan persetujuan etik yang berlaku.",
      ],
      points: [
        "Latihan S3: buat checklist persetujuan, beban peserta, informasi sensitif, pseudonimisasi, akses data, retensi, dan pelaporan.",
      ],
    },
  ],

  example:
    'Sebuah tim ingin meneliti kebiasaan makan siswa. Mereka menjelaskan tujuan penelitian, meminta persetujuan yang diperlukan, dan memastikan siswa memahami bahwa keikutsertaan bersifat sukarela. Ketika mengukur berat badan, mereka menjaga privasi siswa dan tidak mengumumkan hasilnya di depan kelas. Data disimpan menggunakan kode agar identitas peserta terlindungi. Jika ada siswa yang tidak ingin ikut, peneliti menghormati keputusannya. Inilah contoh penerapan etika dalam penelitian.',

  takeaways: [
    'Etika penelitian melindungi hak, keselamatan, martabat, dan privasi peserta.',
    'Tiga prinsip utama adalah menghormati individu, memaksimalkan manfaat dan mengurangi bahaya, serta keadilan.',
    'Informed consent adalah proses persetujuan sukarela setelah peserta mendapatkan penjelasan.',
    'Peserta harus dilindungi dari risiko yang tidak perlu.',
    'Data pribadi harus disimpan dengan aman dan hanya digunakan sesuai tujuan yang disetujui.',
    'Komite etik menilai rencana penelitian sebelum penelitian yang memerlukan peninjauan dimulai.',
    'Peneliti harus jujur dan tidak boleh membuat, memanipulasi, atau mengambil data maupun karya secara tidak semestinya.',
    "Persetujuan etik penelitian S2 tidak otomatis mencakup protokol atau penggunaan data baru pada S3.",
  ],

  quiz: {
    question:
      'Seorang peneliti ingin mengukur berat badan siswa. Ia kemudian mengumumkan hasil pengukuran setiap siswa di depan kelas tanpa izin. Prinsip apa yang terutama tidak dihormati?',
    options: [
      'Menjaga privasi dan martabat peserta.',
      'Mempercepat proses pengumpulan data.',
      'Meningkatkan jumlah peserta penelitian.',
      'Memperbanyak hasil statistik.',
    ],
    answer: 'Menjaga privasi dan martabat peserta.',
    explanation:
      'Berat badan merupakan informasi pribadi. Peneliti harus menjaga kerahasiaan hasil pengukuran dan tidak menyebarkannya tanpa dasar atau izin yang sesuai. Peserta harus diperlakukan dengan hormat.',
  },

  glossary: [
    {
      term: 'Etika penelitian (Research Ethics)',
      definition:
        'Prinsip dan aturan yang membantu peneliti melakukan penelitian secara jujur, adil, dan bertanggung jawab.',
    },
    {
      term: 'Respect for Persons',
      definition:
        'Prinsip menghormati hak, pilihan, dan kemampuan seseorang dalam mengambil keputusan.',
    },
    {
      term: 'Beneficence',
      definition:
        'Prinsip berusaha memberikan manfaat dan mengurangi risiko atau bahaya bagi peserta.',
    },
    {
      term: 'Justice',
      definition:
        'Prinsip keadilan dalam pemilihan peserta serta pembagian manfaat dan risiko penelitian.',
    },
    {
      term: 'Informed Consent',
      definition:
        'Persetujuan sukarela setelah calon peserta mendapatkan dan memahami penjelasan penelitian.',
    },
    {
      term: 'Assent',
      definition:
        'Pernyataan kesediaan anak atau individu yang belum dapat memberikan persetujuan hukum secara mandiri, sesuai usia, kemampuan, dan ketentuan yang berlaku.',
    },
    {
      term: 'Privasi (Privacy)',
      definition:
        'Hak seseorang untuk menjaga ruang pribadi dan informasi tentang dirinya.',
    },
    {
      term: 'Kerahasiaan (Confidentiality)',
      definition:
        'Perlindungan informasi peserta agar tidak diakses atau digunakan oleh pihak yang tidak berwenang.',
    },
    {
      term: 'Anonimitas (Anonymity)',
      definition:
        'Keadaan ketika identitas peserta tidak dikumpulkan atau tidak dapat dihubungkan kembali dengan data yang dikumpulkan.',
    },
    {
      term: 'Komite Etik (Research Ethics Committee)',
      definition:
        'Kelompok independen yang menilai perlindungan hak, keselamatan, dan kesejahteraan peserta penelitian.',
    },
    {
      term: 'Fabrikasi (Fabrication)',
      definition:
        'Membuat data atau hasil penelitian yang sebenarnya tidak pernah diperoleh.',
    },
    {
      term: 'Falsifikasi (Falsification)',
      definition:
        'Memanipulasi bahan, proses, atau data penelitian sehingga catatan atau hasil menjadi tidak akurat.',
    },
    {
      term: 'Plagiarisme (Plagiarism)',
      definition:
        'Menggunakan ide, tulisan, atau karya orang lain tanpa memberikan pengakuan yang semestinya.',
    },
    {
      term: 'Konflik Kepentingan (Conflict of Interest)',
      definition:
        'Keadaan ketika kepentingan pribadi, keuangan, atau hubungan tertentu berpotensi memengaruhi keputusan peneliti.',
    },
  ],
}

export default lesson
