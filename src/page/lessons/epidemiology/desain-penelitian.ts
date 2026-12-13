
import type { StudyLesson } from '../lessonTypes'

const lesson: StudyLesson = {
  topic: 'Desain Penelitian',
  englishTitle: 'Study Design',

  introduction:
    'Desain penelitian adalah rencana yang digunakan peneliti untuk menjawab pertanyaan ilmiah. Desain menentukan siapa yang diteliti, informasi apa yang dikumpulkan, kapan data dikumpulkan, bagaimana kelompok dibandingkan, dan bagaimana hasil dianalisis. Pemilihan desain harus mengikuti tujuan penelitian, bukan sekadar karena suatu desain populer atau mudah dilakukan. Desain yang tepat membantu menghasilkan kesimpulan yang lebih dapat dipercaya.',

  objectives: [
    'Memahami pengertian dan fungsi desain penelitian.',
    'Membedakan studi observasional dan eksperimental.',
    'Mengenali studi potong lintang, kohort, kasus-kontrol, dan ekologi.',
    'Memahami uji acak terkontrol dan desain kuasi-eksperimental.',
    'Memilih desain berdasarkan pertanyaan dan tujuan penelitian.',
    'Menilai kekuatan, keterbatasan, etika, dan kemungkinan bias dalam setiap desain.',
  ],

  analogy:
    'Bayangkan kamu ingin mengetahui apakah kebiasaan berjalan kaki berhubungan dengan kesehatan jantung. Kamu bisa mengambil foto kondisi orang-orang pada satu waktu, mengikuti mereka selama beberapa tahun, atau membandingkan orang yang mengalami penyakit dengan yang tidak. Kamu juga bisa membuat program berjalan kaki dan membandingkan hasilnya dengan kelompok lain. Semua cara tersebut dapat menjawab pertanyaan yang berbeda. Desain penelitian seperti memilih cara melakukan penyelidikan: cara yang digunakan harus sesuai dengan pertanyaan yang ingin dijawab.',

  map: [
    'Tentukan pertanyaan penelitian',
    'Tentukan populasi dan variabel',
    'Pilih desain observasional atau eksperimental',
    'Tentukan waktu pengumpulan data dan kelompok pembanding',
    'Rencanakan pengukuran dan analisis',
    'Pertimbangkan bias, etika, dan kelayakan',
    'Tafsirkan hasil sesuai kemampuan desain',
  ],

  sections: [
    {
      title: '1. Apa Itu Desain Penelitian?',
      paragraphs: [
        'Desain penelitian adalah kerangka atau rencana yang mengatur bagaimana penelitian dilakukan. Desain menjelaskan siapa yang menjadi peserta, informasi apa yang dikumpulkan, kapan pengumpulan data dilakukan, dan bagaimana peneliti membandingkan hasil.',
        'Bayangkan sebuah bangunan. Sebelum membangun rumah, seseorang membutuhkan denah yang menjelaskan posisi ruangan, pintu, dan fondasi. Tanpa denah, pembangunan dapat menjadi tidak terarah. Dalam penelitian, desain memiliki fungsi yang serupa: memberikan arah agar setiap langkah penelitian saling berhubungan.',
        'Desain juga menentukan jenis kesimpulan yang dapat dibuat. Penelitian yang hanya mengukur dua variabel pada satu waktu dapat menunjukkan hubungan, tetapi biasanya tidak cukup untuk memastikan bahwa satu variabel menyebabkan variabel lainnya.',
      ],
      points: [
        'Populasi: kelompok orang yang ingin dipelajari.',
        'Sampel: bagian dari populasi yang benar-benar diteliti.',
        'Paparan (exposure): faktor yang diduga berhubungan dengan suatu hasil.',
        'Hasil (outcome): kondisi atau kejadian yang ingin diteliti.',
        'Pembanding (comparison): kelompok atau kondisi yang digunakan sebagai perbandingan.',
        'Waktu: kapan paparan dan hasil diukur.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1200&q=80',
        alt: 'Peneliti sedang merencanakan dan menyusun dokumen penelitian',
        caption: 'Desain penelitian membantu mengatur seluruh proses penelitian.',
      },
    },

    {
      title: '2. Dua Kelompok Besar: Observasional dan Eksperimental',
      paragraphs: [
        'Secara umum, desain penelitian dapat dibagi menjadi dua kelompok besar: observasional dan eksperimental. Perbedaan utamanya terletak pada apakah peneliti hanya mengamati paparan atau secara aktif menetapkan intervensi.',
        'Pada penelitian observasional, peneliti tidak menentukan peserta harus melakukan suatu kebiasaan atau menerima suatu paparan. Peneliti mengamati kondisi yang sudah terjadi atau berlangsung secara alami. Contohnya adalah mengamati kebiasaan makan dan aktivitas fisik perempuan lanjut usia.',
        'Pada penelitian eksperimental, peneliti menetapkan atau mengalokasikan intervensi. Contohnya adalah memberikan program edukasi gizi kepada satu kelompok dan membandingkan hasilnya dengan kelompok pembanding.',
        'Kedua kelompok desain memiliki kegunaan masing-masing. Eksperimen dapat memberikan bukti yang kuat untuk menilai efek intervensi, tetapi tidak selalu etis atau praktis. Penelitian observasional dapat mempelajari kebiasaan dan kondisi nyata yang tidak dapat ditetapkan oleh peneliti.',
      ],
      points: [
        'Observasional: peneliti mengamati apa yang terjadi.',
        'Eksperimental: peneliti menetapkan atau mengalokasikan intervensi.',
        'Tidak semua penelitian eksperimental menggunakan randomisasi.',
        'Desain yang paling tepat bergantung pada pertanyaan dan kondisi penelitian.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1200&q=80',
        alt: 'Tenaga kesehatan melakukan pengamatan dan pemeriksaan',
        caption: 'Penelitian dapat dilakukan dengan mengamati kondisi atau menguji suatu intervensi.',
      },
    },

    {
      title: '3. Studi Potong Lintang (Cross-Sectional Study)',
      paragraphs: [
        'Studi potong lintang adalah penelitian yang mengukur paparan dan hasil pada satu periode atau satu titik pengamatan. Penelitian ini sering digunakan untuk menggambarkan keadaan suatu populasi saat ini.',
        'Contohnya, peneliti ingin mengetahui prevalensi hipertensi dan kebiasaan konsumsi garam pada perempuan berusia 60 tahun ke atas. Peneliti mengumpulkan data tekanan darah dan kebiasaan makan peserta dalam periode pengumpulan data yang sama.',
        'Salah satu kelebihan studi potong lintang adalah relatif cepat dan sering lebih sederhana dibandingkan penelitian yang membutuhkan tindak lanjut bertahun-tahun. Desain ini juga dapat digunakan untuk mempelajari beberapa variabel sekaligus.',
        'Keterbatasan utamanya adalah kesulitan menentukan urutan waktu. Jika kebiasaan makan dan hipertensi diukur pada waktu yang sama, peneliti mungkin tidak mengetahui apakah kebiasaan makan tersebut sudah ada sebelum hipertensi terjadi.',
      ],
      points: [
        'Menggambarkan prevalensi atau keadaan pada suatu periode.',
        'Dapat mengukur beberapa variabel sekaligus.',
        'Sering digunakan dalam survei kesehatan dan gizi.',
        'Sulit memastikan apakah paparan terjadi sebelum hasil.',
        'Tidak ideal untuk mengukur insidensi penyakit baru melalui satu kali pengukuran.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=1200&q=80',
        alt: 'Sekelompok orang dalam kegiatan bersama',
        caption: 'Studi potong lintang memberikan gambaran populasi pada satu periode pengamatan.',
      },
    },

    {
      title: '4. Studi Kohort (Cohort Study)',
      paragraphs: [
        'Studi kohort adalah penelitian yang mengikuti sekelompok peserta selama periode tertentu untuk mengamati apakah suatu hasil atau kejadian muncul. Peserta biasanya dikelompokkan berdasarkan status paparan pada awal penelitian.',
        'Contohnya, peneliti membagi peserta menjadi kelompok dengan aktivitas fisik tinggi dan aktivitas fisik rendah. Kedua kelompok kemudian diikuti selama beberapa tahun untuk melihat kejadian penyakit jantung.',
        'Karena peserta diikuti dari waktu ke waktu, peneliti dapat mempelajari urutan antara paparan dan hasil. Studi kohort juga dapat digunakan untuk mengamati beberapa hasil kesehatan dari satu paparan.',
        'Kohort prospektif mengumpulkan informasi pada awal penelitian lalu mengikuti peserta menuju masa depan. Kohort retrospektif menggunakan catatan atau data masa lalu untuk membentuk kelompok dan menelusuri hasil yang telah terjadi.',
        'Kelemahannya adalah penelitian dapat memerlukan waktu, biaya, dan pengelolaan peserta yang besar. Peserta juga dapat berhenti mengikuti penelitian atau hilang dari tindak lanjut (loss to follow-up).',
      ],
      points: [
        'Dimulai dari kelompok berdasarkan paparan atau karakteristik tertentu.',
        'Peserta diikuti untuk melihat kejadian hasil kesehatan.',
        'Dapat memperkirakan insidensi dan risiko kejadian.',
        'Dapat mempelajari beberapa outcome dari satu paparan.',
        'Membutuhkan perhatian terhadap peserta yang hilang selama tindak lanjut.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=1200&q=80',
        alt: 'Petugas kesehatan memantau kondisi peserta penelitian',
        caption: 'Studi kohort mengamati peserta dari waktu ke waktu.',
      },
    },

    {
      title: '5. Studi Kasus-Kontrol (Case-Control Study)',
      paragraphs: [
        'Studi kasus-kontrol dimulai dengan memilih peserta berdasarkan hasil atau kondisi kesehatan. Kelompok kasus adalah peserta yang mengalami kondisi tertentu, sedangkan kelompok kontrol adalah peserta yang tidak mengalami kondisi tersebut.',
        'Setelah kelompok terbentuk, peneliti menelusuri informasi tentang paparan atau kebiasaan sebelumnya. Misalnya, peneliti membandingkan kebiasaan konsumsi makanan tinggi garam pada orang yang mengalami hipertensi dan orang yang tidak mengalami hipertensi.',
        'Desain ini sering lebih efisien untuk mempelajari penyakit atau hasil yang jarang terjadi. Peneliti tidak harus menunggu bertahun-tahun sampai banyak kasus baru muncul.',
        'Namun, peneliti harus memilih kelompok kontrol dengan hati-hati. Kelompok kontrol seharusnya berasal dari populasi sumber yang sama dengan kelompok kasus. Selain itu, informasi tentang paparan masa lalu dapat mengalami bias ingatan (recall bias).',
        'Studi kasus-kontrol umumnya menggunakan odds ratio untuk mengukur hubungan antara paparan dan hasil. Desain ini biasanya tidak dapat menghitung insidensi secara langsung dari sampel kasus dan kontrol yang dipilih berdasarkan status penyakit.',
      ],
      points: [
        'Dimulai dari status hasil: kasus dan kontrol.',
        'Menelusuri paparan atau kebiasaan sebelumnya.',
        'Efisien untuk hasil atau penyakit yang jarang.',
        'Rentan terhadap bias seleksi dan bias ingatan.',
        'Sering menggunakan odds ratio sebagai ukuran hubungan.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1584982751601-97dcc096659c?w=1200&q=80',
        alt: 'Petugas kesehatan memeriksa data dan kondisi pasien',
        caption: 'Studi kasus-kontrol membandingkan riwayat paparan pada kelompok dengan dan tanpa kondisi tertentu.',
      },
    },

    {
      title: '6. Studi Ekologi (Ecological Study)',
      paragraphs: [
        'Studi ekologi adalah penelitian yang menggunakan kelompok, wilayah, atau populasi sebagai unit analisis, bukan individu secara langsung.',
        'Contohnya, peneliti membandingkan rata-rata konsumsi gula dan angka diabetes pada beberapa negara. Peneliti dapat melihat apakah wilayah dengan konsumsi gula rata-rata lebih tinggi juga memiliki angka diabetes yang lebih tinggi.',
        'Studi ini berguna untuk melihat pola pada tingkat populasi, mempelajari kebijakan kesehatan, dan menghasilkan hipotesis untuk penelitian selanjutnya.',
        'Namun, hubungan pada tingkat kelompok tidak selalu berlaku pada setiap individu. Kesalahan ketika menarik kesimpulan individu dari data kelompok disebut ecological fallacy atau kekeliruan ekologis.',
      ],
      points: [
        'Unit analisisnya adalah kelompok atau populasi.',
        'Dapat menggunakan data wilayah, negara, sekolah, atau komunitas.',
        'Berguna untuk mempelajari pola dan kebijakan populasi.',
        'Tidak otomatis menjelaskan hubungan pada tingkat individu.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1524666041070-9a87656c5e3f?w=1200&q=80',
        alt: 'Peta wilayah untuk membandingkan data antarwilayah',
        caption: 'Studi ekologi dapat membandingkan pola kesehatan antarwilayah.',
      },
    },

    {
      title: '7. Uji Acak Terkontrol (Randomized Controlled Trial / RCT)',
      paragraphs: [
        'Uji acak terkontrol adalah penelitian eksperimental yang membagi peserta ke kelompok intervensi dan kelompok pembanding melalui proses randomisasi.',
        'Misalnya, peneliti ingin mengetahui apakah program edukasi gizi dapat meningkatkan kualitas pola makan perempuan lanjut usia. Peserta secara acak dialokasikan ke kelompok yang menerima program edukasi atau kelompok pembanding.',
        'Randomisasi berarti penempatan peserta ke kelompok dilakukan berdasarkan proses acak, bukan berdasarkan pilihan peneliti atau peserta. Proses ini membantu mengurangi kemungkinan perbedaan karakteristik awal antarkelompok, termasuk faktor perancu yang diketahui maupun tidak diketahui, terutama jika jumlah peserta memadai.',
        'RCT dapat memberikan bukti kuat untuk menilai efek intervensi. Namun, randomisasi tidak otomatis menghilangkan semua masalah. Peneliti tetap harus memperhatikan kepatuhan peserta, peserta yang keluar, kualitas pengukuran, dan apakah hasil dapat diterapkan pada populasi lain.',
        'Intervensi juga harus aman dan etis. Peneliti tidak boleh sengaja memberikan paparan berbahaya hanya untuk mengetahui dampaknya.',
      ],
      points: [
        'Peneliti menetapkan intervensi yang akan diuji.',
        'Peserta dialokasikan secara acak ke kelompok.',
        'Kelompok pembanding membantu menilai perbedaan hasil.',
        'Randomisasi membantu mengurangi perancu pada awal penelitian.',
        'Persetujuan peserta, keamanan, dan etika harus dijaga.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1200&q=80',
        alt: 'Peneliti bekerja dalam lingkungan penelitian',
        caption: 'RCT menguji intervensi menggunakan kelompok yang dialokasikan secara acak.',
      },
    },

    {
      title: '8. Desain Kuasi-Eksperimental (Quasi-Experimental Study)',
      paragraphs: [
        'Desain kuasi-eksperimental digunakan untuk menilai suatu intervensi tanpa randomisasi penuh. Peneliti tetap mengevaluasi perubahan setelah intervensi, tetapi pembagian kelompok tidak dilakukan secara acak seperti pada RCT.',
        'Contohnya, sebuah puskesmas menjalankan program edukasi gizi untuk lansia. Peneliti membandingkan perubahan pengetahuan sebelum dan sesudah program. Peneliti juga dapat membandingkannya dengan puskesmas lain yang belum menjalankan program.',
        'Desain ini berguna ketika randomisasi sulit dilakukan, misalnya karena intervensi diterapkan pada tingkat sekolah, komunitas, atau fasilitas kesehatan.',
        'Namun, perubahan hasil belum tentu sepenuhnya disebabkan oleh intervensi. Faktor lain seperti perubahan kebijakan, musim, kondisi ekonomi, atau perbedaan awal antarkelompok dapat memengaruhi hasil.',
      ],
      points: [
        'Menguji intervensi tanpa randomisasi penuh.',
        'Dapat menggunakan pengukuran sebelum dan sesudah intervensi.',
        'Dapat menggunakan kelompok pembanding yang tidak diacak.',
        'Perlu mempertimbangkan faktor lain yang dapat menjelaskan perubahan.',
        'Contohnya adalah evaluasi program kesehatan masyarakat.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?w=1200&q=80',
        alt: 'Kelompok sedang mengikuti kegiatan edukasi',
        caption: 'Program edukasi dapat dievaluasi menggunakan desain kuasi-eksperimental.',
      },
    },

    {
      title: '9. Bagaimana Memilih Desain yang Tepat?',
      paragraphs: [
        'Pemilihan desain dimulai dengan memahami pertanyaan penelitian. Peneliti perlu mengetahui apakah tujuannya menggambarkan kondisi, mencari hubungan, mempelajari faktor risiko, atau menguji intervensi.',
        'Jika pertanyaannya adalah berapa banyak orang mengalami suatu kondisi saat ini, survei potong lintang sering sesuai. Jika ingin mengamati kejadian baru setelah paparan, kohort dapat dipertimbangkan. Jika hasilnya jarang dan peneliti ingin menelusuri riwayat paparan, kasus-kontrol dapat lebih efisien.',
        'Jika pertanyaannya adalah apakah suatu program atau intervensi memberikan efek, RCT dapat dipertimbangkan apabila etis dan layak. Jika randomisasi tidak memungkinkan, desain kuasi-eksperimental dapat menjadi alternatif.',
        'Selain jenis pertanyaan, peneliti perlu mempertimbangkan ketersediaan peserta, waktu, biaya, kualitas data, risiko bias, dan persetujuan etik. Desain yang baik bukan selalu yang paling rumit, melainkan yang paling sesuai dengan pertanyaan dan dapat dilaksanakan secara bertanggung jawab.',
      ],
      points: [
        'Prevalensi saat ini: potong lintang.',
        'Kejadian baru setelah paparan: kohort.',
        'Hasil yang jarang: kasus-kontrol.',
        'Pola antarwilayah atau populasi: ekologi.',
        'Efek intervensi dengan randomisasi: RCT.',
        'Efek intervensi tanpa randomisasi penuh: kuasi-eksperimental.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=80',
        alt: 'Analisis data untuk membantu pengambilan keputusan penelitian',
        caption: 'Pertanyaan penelitian menjadi dasar pemilihan desain.',
      },
    },

    {
      title: '10. Bias, Etika, dan Kualitas Penelitian',
      paragraphs: [
        'Setiap desain memiliki kemungkinan kesalahan atau bias. Studi potong lintang dapat mengalami bias seleksi dan keterbatasan urutan waktu. Studi kohort dapat mengalami kehilangan peserta selama tindak lanjut. Studi kasus-kontrol dapat mengalami bias ingatan dan bias seleksi. Studi eksperimental dapat menghadapi masalah kepatuhan, kontaminasi antarkelompok, dan kehilangan peserta.',
        'Peneliti perlu merencanakan cara mengurangi masalah tersebut sejak awal. Contohnya adalah menggunakan kriteria peserta yang jelas, alat ukur yang sesuai, prosedur pengumpulan data yang seragam, serta rencana untuk menangani data yang hilang.',
        'Etika juga merupakan bagian penting dari desain. Peserta harus memperoleh informasi yang cukup, memberikan persetujuan secara sukarela, dan mengetahui bagaimana data mereka akan digunakan. Privasi serta keamanan peserta harus dilindungi.',
        'Terakhir, hasil penelitian harus ditafsirkan sesuai kemampuan desainnya. Hubungan statistik tidak selalu membuktikan sebab-akibat. Peneliti juga perlu menjelaskan keterbatasan dan apakah hasilnya dapat diterapkan pada populasi lain.',
      ],
      points: [
        'Bias seleksi: kelompok yang diteliti terbentuk dengan cara yang dapat memengaruhi hasil.',
        'Bias informasi: data atau variabel diukur secara tidak akurat.',
        'Perancu: faktor lain memengaruhi hubungan paparan dan hasil.',
        'Etika: persetujuan, keamanan, privasi, dan hak peserta.',
        'Generalisasi: sejauh mana hasil dapat diterapkan pada populasi lain.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=80',
        alt: 'Grafik dan data penelitian yang sedang dianalisis',
        caption: 'Kualitas data dan interpretasi yang hati-hati menentukan kekuatan kesimpulan.',
      },
    },
  ],

  example:
    'Bayangkan seorang peneliti ingin mempelajari hubungan antara aktivitas fisik dan hipertensi pada perempuan berusia 60 tahun ke atas. Jika peneliti ingin mengetahui berapa banyak peserta yang mengalami hipertensi saat ini, survei potong lintang dapat digunakan. Jika ingin mengetahui apakah aktivitas fisik berhubungan dengan kejadian hipertensi baru selama beberapa tahun, studi kohort dapat dipertimbangkan. Jika ingin menguji apakah program olahraga terstruktur dapat menurunkan tekanan darah, peneliti dapat mempertimbangkan RCT apabila aman dan etis, atau desain kuasi-eksperimental jika randomisasi tidak memungkinkan. Satu topik penelitian dapat menggunakan desain yang berbeda karena pertanyaan penelitiannya berbeda.',

  takeaways: [
    'Desain penelitian adalah rencana untuk menjawab pertanyaan ilmiah secara terstruktur.',
    'Studi observasional mengamati paparan tanpa menetapkannya.',
    'Studi eksperimental melibatkan intervensi yang ditetapkan oleh peneliti.',
    'Potong lintang sering digunakan untuk memperkirakan prevalensi.',
    'Kohort mengikuti peserta untuk mengamati kejadian hasil dari waktu ke waktu.',
    'Kasus-kontrol dimulai dari kelompok berdasarkan hasil, lalu menelusuri paparan sebelumnya.',
    'Studi ekologi menggunakan kelompok atau populasi sebagai unit analisis.',
    'RCT menggunakan randomisasi untuk membentuk kelompok intervensi dan pembanding.',
    'Kuasi-eksperimental menilai intervensi tanpa randomisasi penuh.',
    'Tidak ada desain yang sempurna untuk semua pertanyaan; bias, etika, dan kelayakan harus dipertimbangkan.',
  ],

  quiz: {
    question:
      'Seorang peneliti ingin mengetahui berapa banyak perempuan lanjut usia yang mengalami hipertensi di sebuah kota pada tahun ini. Desain mana yang paling sesuai?',
    options: [
      'Studi kohort selama 10 tahun',
      'Survei potong lintang',
      'Studi kasus-kontrol',
      'Uji acak terkontrol',
    ],
    answer: 'Survei potong lintang',
    explanation:
      'Survei potong lintang dapat mengukur kondisi kesehatan pada suatu periode dan digunakan untuk memperkirakan prevalensi hipertensi dalam populasi, jika pengambilan sampelnya dirancang dengan tepat.',
  },

  glossary: [
    {
      term: 'Study Design',
      definition: 'Rencana terstruktur yang menentukan bagaimana penelitian dilakukan untuk menjawab pertanyaan ilmiah.',
    },
    {
      term: 'Observational Study',
      definition: 'Penelitian ketika peneliti mengamati paparan atau kondisi tanpa menetapkannya.',
    },
    {
      term: 'Experimental Study',
      definition: 'Penelitian ketika peneliti menetapkan atau mengalokasikan suatu intervensi.',
    },
    {
      term: 'Cross-Sectional Study',
      definition: 'Studi yang mengukur paparan dan hasil pada satu periode pengamatan.',
    },
    {
      term: 'Prevalence',
      definition: 'Proporsi populasi yang memiliki kondisi tertentu pada suatu waktu atau periode.',
    },
    {
      term: 'Cohort Study',
      definition: 'Penelitian yang mengikuti kelompok peserta untuk mengamati kejadian hasil dari waktu ke waktu.',
    },
    {
      term: 'Prospective Cohort',
      definition: 'Studi kohort yang mengumpulkan data pada awal penelitian dan mengikuti peserta menuju masa depan.',
    },
    {
      term: 'Retrospective Cohort',
      definition: 'Studi kohort yang menggunakan data atau catatan masa lalu untuk membentuk kelompok dan menelusuri hasil.',
    },
    {
      term: 'Incidence',
      definition: 'Jumlah atau proporsi kejadian baru dalam populasi yang berisiko selama periode tertentu.',
    },
    {
      term: 'Case-Control Study',
      definition: 'Penelitian yang membandingkan kelompok berdasarkan status hasil, kemudian menelusuri paparan sebelumnya.',
    },
    {
      term: 'Case',
      definition: 'Peserta yang mengalami kondisi atau hasil yang sedang diteliti.',
    },
    {
      term: 'Control',
      definition: 'Peserta pembanding yang tidak mengalami kondisi atau hasil yang menjadi fokus penelitian.',
    },
    {
      term: 'Odds Ratio',
      definition: 'Ukuran hubungan antara paparan dan hasil yang sering digunakan dalam studi kasus-kontrol.',
    },
    {
      term: 'Ecological Study',
      definition: 'Penelitian yang menggunakan kelompok, wilayah, atau populasi sebagai unit analisis.',
    },
    {
      term: 'Ecological Fallacy',
      definition: 'Kesalahan menyimpulkan hubungan pada individu berdasarkan hubungan yang ditemukan pada tingkat kelompok.',
    },
    {
      term: 'Randomized Controlled Trial',
      definition: 'Penelitian eksperimental yang mengalokasikan peserta secara acak ke kelompok intervensi dan pembanding.',
    },
    {
      term: 'Randomization',
      definition: 'Proses penempatan peserta ke kelompok berdasarkan mekanisme acak.',
    },
    {
      term: 'Control Group',
      definition: 'Kelompok pembanding yang digunakan untuk mengevaluasi hasil intervensi.',
    },
    {
      term: 'Quasi-Experimental Study',
      definition: 'Penelitian yang mengevaluasi intervensi tanpa randomisasi penuh.',
    },
    {
      term: 'Loss to Follow-Up',
      definition: 'Keadaan ketika peserta tidak lagi dapat diikuti atau tidak menyelesaikan tindak lanjut penelitian.',
    },
    {
      term: 'Confounding',
      definition: 'Pengaruh faktor lain yang dapat mengacaukan hubungan antara paparan dan hasil.',
    },
    {
      term: 'Generalizability',
      definition: 'Sejauh mana hasil penelitian dapat diterapkan pada populasi atau situasi lain.',
    },
  ],
}

export default lesson
