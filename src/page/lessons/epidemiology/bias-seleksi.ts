
import type { StudyLesson } from '../lessonTypes'

const lesson: StudyLesson = {
  topic: 'Bias Seleksi',
  englishTitle: 'Selection Bias',

  introduction:
    'Bias seleksi (selection bias) adalah kesalahan sistematis yang terjadi ketika proses pemilihan, perekrutan, keberlanjutan, atau pemilihan peserta untuk analisis menyebabkan hubungan antara paparan dan hasil kesehatan menjadi terdistorsi. Masalah ini dapat muncul ketika orang yang masuk atau tetap dalam penelitian memiliki karakteristik berbeda dari orang yang tidak masuk atau keluar. Contohnya, penelitian tentang aktivitas fisik pada lansia hanya merekrut orang yang datang ke pusat kebugaran. Peserta tersebut mungkin lebih aktif dan memiliki kondisi kesehatan berbeda dari lansia lainnya. Karena itu, hasil penelitian mungkin tidak menggambarkan hubungan yang sebenarnya pada populasi sasaran. Bias seleksi bukan sekadar masalah jumlah peserta yang sedikit, melainkan berkaitan dengan mekanisme yang menentukan siapa yang terpilih.',

  objectives: [
    'Menjelaskan pengertian bias seleksi dalam penelitian epidemiologi.',
    'Membedakan populasi sasaran, populasi sumber, dan sampel penelitian.',
    'Mengidentifikasi proses perekrutan dan kehilangan peserta yang dapat menimbulkan bias seleksi.',
    'Mengenali bias relawan, bias rumah sakit, dan loss to follow-up.',
    'Membedakan bias seleksi dari kesalahan acak akibat ukuran sampel kecil.',
    'Memahami peran variabel seleksi dan collider secara dasar.',
    'Menjelaskan cara mencegah dan mengevaluasi risiko bias seleksi.',
  ],

  analogy:
    'Bayangkan kamu ingin mengetahui rata-rata waktu perjalanan seluruh warga kota. Kamu hanya bertanya kepada orang-orang yang datang lebih awal ke kantor. Orang yang datang lebih awal mungkin memiliki kebiasaan perjalanan yang berbeda dari warga lainnya. Walaupun kamu bertanya kepada 1.000 orang, hasilnya tetap dapat menyimpang jika semuanya dipilih dengan cara yang sama. Masalahnya bukan jumlah orang yang ditanya, melainkan siapa yang memiliki kesempatan untuk terpilih. Inilah inti dari bias seleksi.',

  map: [
    'Tentukan populasi sasaran',
    'Tentukan populasi sumber',
    'Periksa proses perekrutan peserta',
    'Periksa siapa yang bertahan atau keluar',
    'Evaluasi peserta yang masuk analisis',
    'Identifikasi potensi bias seleksi',
    'Cegah dan evaluasi distorsi',
  ],

  sections: [
    {
      title: '1. Apa itu bias seleksi?',
      paragraphs: [
        'Dalam penelitian, peneliti tidak selalu dapat mengamati seluruh populasi. Karena itu, peneliti memilih sebagian orang untuk menjadi peserta penelitian. Proses pemilihan ini harus dirancang dengan baik agar hasil yang diperoleh dapat menjawab pertanyaan penelitian.',
        'Bias seleksi terjadi ketika proses pemilihan atau keberlanjutan peserta menghasilkan kelompok yang membuat hubungan antara paparan dan hasil menjadi berbeda dari hubungan pada populasi sumber yang ingin diteliti.',
        'Contohnya, peneliti ingin mengetahui hubungan antara aktivitas fisik dan kesehatan jantung pada lansia. Namun, peneliti hanya merekrut orang yang mengikuti kegiatan olahraga. Peserta yang terpilih mungkin lebih aktif daripada lansia lainnya sehingga hasil penelitian perlu ditafsirkan dengan hati-hati.',
        'Penting untuk memahami bahwa tidak setiap sampel yang berbeda dari populasi otomatis menghasilkan bias pada estimasi hubungan. Dampaknya bergantung pada bagaimana proses seleksi berkaitan dengan paparan, hasil, dan tujuan analisis.',
      ],
      points: [
        'Selection: proses seseorang terpilih atau tidak terpilih dalam penelitian.',
        'Exposure: faktor yang sedang diteliti, misalnya aktivitas fisik.',
        'Outcome: hasil yang diamati, misalnya penyakit jantung.',
        'Selection bias: distorsi sistematis yang berkaitan dengan mekanisme seleksi.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=1200&q=80',
        alt: 'Sekelompok orang mengikuti kegiatan bersama',
        caption: 'Kelompok yang terpilih untuk penelitian belum tentu memiliki karakteristik yang sama dengan populasi sasaran.',
        position: 'middle',
      },
    },

    {
      title: '2. Memahami populasi sasaran, populasi sumber, dan sampel',
      paragraphs: [
        'Sebelum mempelajari bias seleksi, kita perlu memahami tiga istilah penting: populasi sasaran, populasi sumber, dan sampel penelitian.',
        'Populasi sasaran (target population) adalah kelompok yang ingin menjadi tujuan penerapan hasil penelitian. Misalnya, seluruh perempuan lanjut usia di suatu wilayah.',
        'Populasi sumber (source population) adalah kelompok asal tempat peserta penelitian direkrut. Kelompok ini menjadi dasar pemilihan peserta dan harus sesuai dengan pertanyaan penelitian.',
        'Sampel penelitian (study sample) adalah orang-orang dari populasi sumber yang benar-benar ikut dalam penelitian dan memberikan data.',
        'Ketiga kelompok tersebut tidak selalu sama. Peneliti harus menjelaskan siapa yang ingin diteliti, dari kelompok mana peserta direkrut, dan siapa yang akhirnya dianalisis.',
      ],
      points: [
        'Target population: kelompok yang ingin menjadi tujuan penerapan hasil.',
        'Source population: kelompok asal peserta penelitian.',
        'Study sample: peserta yang benar-benar masuk penelitian.',
        'Periksa apakah proses perekrutan sesuai dengan pertanyaan penelitian.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?w=1200&q=80',
        alt: 'Kelompok orang berdiskusi dalam suatu kegiatan',
        caption: 'Peneliti harus menentukan populasi dan kelompok peserta dengan jelas.',
        position: 'middle',
      },
    },

    {
      title: '3. Bagaimana bias seleksi dapat muncul?',
      paragraphs: [
        'Bias seleksi dapat muncul pada beberapa tahap penelitian. Tahap pertama adalah perekrutan, ketika sebagian orang memiliki peluang lebih besar untuk diundang atau bersedia ikut.',
        'Tahap kedua adalah keberlanjutan penelitian. Peserta yang berhenti atau tidak dapat dihubungi mungkin memiliki karakteristik berbeda dari peserta yang tetap mengikuti penelitian.',
        'Tahap ketiga adalah pemilihan peserta untuk analisis. Misalnya, peneliti hanya menganalisis peserta yang memiliki data lengkap. Jika kelengkapan data berkaitan dengan paparan dan hasil kesehatan, kelompok yang dianalisis dapat menjadi berbeda secara sistematis.',
        'Dengan demikian, peneliti tidak cukup hanya memeriksa siapa yang pertama kali direkrut. Peneliti juga perlu memeriksa siapa yang bertahan dan siapa yang akhirnya dimasukkan ke dalam analisis.',
      ],
      points: [
        'Recruitment: proses mengundang dan memilih peserta.',
        'Participation: keputusan seseorang untuk ikut atau tidak.',
        'Retention: proses peserta tetap mengikuti penelitian.',
        'Analysis selection: proses menentukan siapa yang masuk analisis akhir.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=1200&q=80',
        alt: 'Peneliti sedang memeriksa dokumen penelitian',
        caption: 'Potensi bias dapat muncul sejak perekrutan hingga analisis akhir.',
        position: 'middle',
      },
    },

    {
      title: '4. Bias relawan (Volunteer Bias)',
      paragraphs: [
        'Bias relawan terjadi ketika orang yang secara sukarela bersedia mengikuti penelitian memiliki karakteristik berbeda dari orang yang tidak bersedia ikut.',
        'Contohnya, peneliti mengadakan survei tentang pola makan dan aktivitas fisik pada lansia melalui pengumuman di komunitas kesehatan. Lansia yang tertarik pada kesehatan mungkin lebih sering mendaftar dibandingkan lansia yang tidak tertarik.',
        'Akibatnya, peserta penelitian mungkin lebih aktif, lebih memperhatikan makanan, atau lebih sering melakukan pemeriksaan kesehatan daripada orang yang tidak ikut.',
        'Hasil penelitian dapat menjadi kurang sesuai jika langsung dianggap mewakili seluruh lansia tanpa mempertimbangkan perbedaan antara peserta dan nonpeserta.',
      ],
      points: [
        'Volunteer: seseorang yang secara sukarela ikut penelitian.',
        'Volunteer bias: perbedaan sistematis antara relawan dan orang yang tidak ikut.',
        'Contoh: orang yang peduli kesehatan lebih tertarik mengikuti survei kesehatan.',
        'Pencegahan: gunakan strategi perekrutan yang menjangkau berbagai kelompok dan dokumentasikan tingkat partisipasi.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1200&q=80',
        alt: 'Sekelompok orang berpartisipasi dalam kegiatan komunitas',
        caption: 'Orang yang bersedia ikut penelitian mungkin berbeda dari mereka yang tidak ikut.',
        position: 'middle',
      },
    },

    {
      title: '5. Bias rumah sakit (Hospital Selection Bias)',
      paragraphs: [
        'Bias seleksi juga dapat muncul ketika penelitian hanya melibatkan pasien rumah sakit. Orang yang dirawat di rumah sakit mungkin memiliki kondisi kesehatan atau karakteristik yang berbeda dari orang yang tidak dirawat.',
        'Contohnya, peneliti ingin mengetahui hubungan antara kebiasaan merokok dan penyakit tertentu dengan menggunakan pasien rumah sakit sebagai kelompok penelitian. Namun, merokok dan penyakit lain sama-sama dapat meningkatkan kemungkinan seseorang dirawat.',
        'Jika peneliti memilih peserta hanya berdasarkan status rawat inap, hubungan antara merokok dan penyakit yang diteliti dapat terdistorsi. Hal ini dapat terjadi karena proses masuk rumah sakit ikut menentukan siapa yang masuk penelitian.',
        'Oleh karena itu, peneliti harus mempertimbangkan apakah kelompok kontrol benar-benar berasal dari populasi sumber yang sama dengan kelompok kasus.',
      ],
      points: [
        'Hospital-based study: penelitian yang merekrut peserta dari rumah sakit.',
        'Hospital selection bias: distorsi yang berkaitan dengan proses seseorang masuk atau dipilih dari rumah sakit.',
        'Periksa apakah paparan dan kondisi lain memengaruhi kemungkinan seseorang dirawat.',
        'Pilih kelompok kontrol yang sesuai dengan populasi sumber penelitian.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=1200&q=80',
        alt: 'Gedung rumah sakit dan lingkungan pelayanan kesehatan',
        caption: 'Pasien rumah sakit belum tentu mewakili seluruh populasi masyarakat.',
        position: 'middle',
      },
    },

    {
      title: '6. Kehilangan peserta (Loss to Follow-up)',
      paragraphs: [
        'Dalam penelitian longitudinal atau kohort, peserta diamati selama periode tertentu. Namun, sebagian peserta mungkin berhenti mengikuti penelitian, pindah tempat tinggal, tidak dapat dihubungi, atau menolak pemeriksaan lanjutan.',
        'Loss to follow-up menjadi masalah seleksi ketika kemungkinan peserta keluar berkaitan dengan paparan dan hasil, atau faktor yang berkaitan dengan keduanya.',
        'Contohnya, peneliti mengikuti lansia untuk mengetahui hubungan aktivitas fisik dan penurunan kemampuan bergerak. Lansia yang mengalami penurunan kesehatan mungkin lebih sulit datang ke pemeriksaan berikutnya. Jika mereka lebih sering keluar dari penelitian, hasil akhir dapat terlalu menggambarkan kondisi peserta yang lebih sehat.',
        'Peneliti perlu mencatat jumlah peserta yang keluar, kapan mereka keluar, dan alasan yang diketahui. Informasi ini membantu menilai apakah kehilangan peserta berpotensi mengubah kesimpulan.',
      ],
      points: [
        'Follow-up: pengamatan peserta setelah penelitian dimulai.',
        'Loss to follow-up: peserta tidak lagi dapat diamati atau tidak melanjutkan penelitian.',
        'Potensi bias: peserta yang keluar berbeda secara sistematis dari peserta yang bertahan.',
        'Pencegahan: jadwal fleksibel, komunikasi yang baik, dan pencatatan alasan keluar.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=1200&q=80',
        alt: 'Petugas kesehatan memeriksa kondisi pasien',
        caption: 'Pemantauan peserta secara berkelanjutan penting dalam penelitian longitudinal.',
        position: 'middle',
      },
    },

    {
      title: '7. Bias seleksi bukan sekadar sampel kecil',
      paragraphs: [
        'Ukuran sampel dan bias seleksi adalah dua hal yang berbeda. Sampel kecil biasanya meningkatkan ketidakpastian atau variasi acak. Artinya, hasil penelitian dapat berubah lebih besar jika penelitian diulang pada sampel lain.',
        'Bias seleksi merupakan distorsi sistematis yang muncul akibat proses pemilihan peserta. Memperbesar sampel tidak otomatis menghilangkan mekanisme seleksi yang bermasalah.',
        'Bayangkan sebuah penelitian hanya merekrut orang yang aktif berolahraga. Jika jumlah peserta ditingkatkan dari 100 menjadi 10.000 orang, penelitian tersebut tetap hanya menggambarkan orang-orang yang terjangkau dan bersedia ikut melalui mekanisme yang sama.',
        'Bahkan, hasil yang bias dapat menjadi semakin presisi ketika jumlah peserta bertambah. Dengan kata lain, hasilnya mungkin terlihat semakin meyakinkan secara statistik, tetapi belum tentu semakin benar.',
        'Namun, sampel yang tidak sepenuhnya mewakili populasi sasaran tidak otomatis berarti estimasi asosiasi internal mengalami bias. Peneliti tetap perlu memeriksa mekanisme seleksi dan hubungan seleksi dengan variabel yang diteliti.',
      ],
      points: [
        'Sampel kecil: meningkatkan ketidakpastian acak.',
        'Bias seleksi: menimbulkan distorsi sistematis akibat proses pemilihan.',
        'Sampel besar tidak otomatis menghilangkan bias.',
        'Keterwakilan dan validitas internal merupakan dua pertanyaan yang berbeda.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=80',
        alt: 'Grafik statistik dan data penelitian',
        caption: 'Jumlah data yang besar tidak menjamin proses seleksi bebas dari bias.',
        position: 'middle',
      },
    },

    {
      title: '8. Collider bias: ketika pemilihan justru menciptakan hubungan',
      paragraphs: [
        'Collider adalah variabel yang dipengaruhi oleh dua faktor atau lebih. Dalam diagram sebab-akibat, dua panah dapat mengarah menuju variabel yang sama.',
        'Bayangkan kemampuan mengikuti suatu program kesehatan dipengaruhi oleh tingkat kesehatan seseorang dan kemampuan ekonomi. Jika peneliti hanya memilih orang yang mengikuti program tersebut, proses seleksi dapat membuat kedua faktor tadi tampak berhubungan meskipun sebelumnya tidak memiliki hubungan dalam populasi.',
        'Ketika peneliti mengondisikan analisis pada collider, misalnya hanya menganalisis peserta yang terpilih atau menyesuaikan variabel collider secara statistik, hubungan yang sebelumnya tidak ada dapat muncul atau hubungan yang ada dapat berubah.',
        'Inilah salah satu alasan mengapa tidak semua variabel yang berhubungan dengan hasil harus otomatis dimasukkan ke model statistik. Peneliti perlu memahami struktur hubungan sebab-akibat sebelum menentukan variabel yang dikendalikan.',
        'Untuk pemula, cukup ingat bahwa proses memilih peserta dapat menciptakan hubungan yang tampak nyata dalam kelompok terpilih, padahal hubungan tersebut tidak menggambarkan populasi asal.',
      ],
      points: [
        'Collider: variabel yang dipengaruhi oleh dua atau lebih variabel lain.',
        'Conditioning: membatasi atau menyesuaikan analisis berdasarkan suatu variabel.',
        'Collider bias: bias yang dapat muncul ketika analisis mengondisikan pada collider.',
        'DAG dapat membantu mengenali kemungkinan collider sebelum analisis.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=1200&q=80',
        alt: 'Tim sedang berdiskusi dan menganalisis suatu permasalahan',
        caption: 'Memahami hubungan antarvariabel membantu mencegah kesalahan dalam pemilihan peserta dan analisis.',
        position: 'middle',
      },
    },

    {
      title: '9. Cara mencegah dan mengurangi bias seleksi',
      paragraphs: [
        'Pencegahan dimulai sebelum penelitian dilakukan. Peneliti harus menentukan populasi sasaran, populasi sumber, kriteria inklusi dan eksklusi, serta metode perekrutan dengan jelas.',
        'Gunakan prosedur yang konsisten untuk semua kelompok. Dalam penelitian kasus-kontrol, misalnya, kelompok kontrol harus berasal dari populasi sumber yang sama dengan kelompok kasus dan memiliki peluang yang sesuai untuk dipilih.',
        'Pada penelitian longitudinal, peneliti perlu merencanakan cara mempertahankan keterlibatan peserta. Komunikasi yang jelas, jadwal yang fleksibel, dan metode pengumpulan data alternatif dapat membantu mengurangi kehilangan peserta.',
        'Peneliti juga harus mencatat jumlah orang yang diundang, menolak, memenuhi syarat, ikut, berhenti, dan dianalisis. Diagram alur peserta membantu menunjukkan proses tersebut secara transparan.',
      ],
      points: [
        'Tetapkan populasi dan kriteria peserta sebelum perekrutan.',
        'Gunakan prosedur perekrutan yang konsisten.',
        'Pilih kontrol dari populasi sumber yang tepat.',
        'Pantau peserta selama penelitian.',
        'Catat alasan tidak ikut dan kehilangan tindak lanjut.',
        'Laporkan alur peserta melalui diagram.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=1200&q=80',
        alt: 'Peneliti membuat catatan dan rencana penelitian',
        caption: 'Perencanaan perekrutan dan dokumentasi peserta merupakan bagian dari pencegahan bias.',
        position: 'middle',
      },
    },

    {
      title: '10. Apakah bias seleksi dapat diperbaiki melalui analisis statistik?',
      paragraphs: [
        'Dalam beberapa situasi, metode statistik dapat membantu mengevaluasi atau mengurangi dampak seleksi. Contohnya adalah inverse probability weighting, yaitu pemberian bobot berdasarkan peluang seseorang untuk terpilih atau tetap diamati.',
        'Metode ini dapat membantu jika mekanisme seleksi dapat dipahami, variabel yang memengaruhinya telah diukur dengan baik, dan asumsi analisis terpenuhi.',
        'Analisis sensitivitas juga dapat digunakan untuk memeriksa seberapa besar hasil penelitian mungkin berubah akibat proses seleksi yang tidak sepenuhnya diketahui.',
        'Namun, tidak ada metode statistik yang dapat secara otomatis memperbaiki semua bias seleksi. Jika faktor penting yang menentukan seseorang terpilih tidak pernah diukur, koreksi mungkin tidak dapat dilakukan secara memadai.',
        'Karena itu, pencegahan melalui desain penelitian tetap menjadi langkah utama.',
      ],
      points: [
        'Inverse probability weighting: pembobotan berdasarkan peluang seleksi atau keberlanjutan peserta.',
        'Sensitivity analysis: mengevaluasi pengaruh asumsi seleksi terhadap hasil.',
        'Koreksi memerlukan informasi dan asumsi yang memadai.',
        'Desain penelitian yang baik tetap menjadi prioritas.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=80',
        alt: 'Analisis data dan visualisasi hasil penelitian',
        caption: 'Analisis statistik dapat membantu mengevaluasi bias jika informasi yang diperlukan tersedia.',
        position: 'middle',
      },
    },

    {
      title: '11. Contoh dalam penelitian gizi pada lansia',
      paragraphs: [
        'Seorang peneliti ingin mengetahui hubungan antara pola makan dan status kesehatan perempuan lanjut usia di suatu kota. Peneliti membagikan kuesioner melalui kelompok senam lansia.',
        'Masalah yang mungkin muncul adalah bias relawan. Perempuan yang aktif mengikuti kelompok senam mungkin lebih tertarik pada kesehatan dan memiliki kebiasaan makan yang berbeda dari perempuan yang tidak mengikuti kegiatan tersebut.',
        'Jika penelitian hanya melibatkan anggota kelompok senam, hasilnya mungkin tidak dapat langsung diterapkan kepada seluruh perempuan lanjut usia di kota tersebut.',
        'Peneliti dapat memperluas cara perekrutan melalui beberapa sumber yang sesuai, seperti komunitas, fasilitas kesehatan, dan wilayah tempat tinggal. Namun, sumber perekrutan harus dirancang berdasarkan populasi sasaran dan pertanyaan penelitian.',
        'Peneliti juga perlu mencatat siapa yang tidak ikut, siapa yang berhenti, dan apakah karakteristik peserta yang bertahan berbeda dari mereka yang keluar. Dengan demikian, potensi bias seleksi dapat dinilai dengan lebih baik.',
      ],
      points: [
        'Pertanyaan: apakah pola makan berhubungan dengan status kesehatan lansia?',
        'Potensi masalah: peserta hanya berasal dari kelompok senam.',
        'Jenis bias: kemungkinan bias relawan atau bias seleksi.',
        'Strategi: gunakan perekrutan yang sesuai populasi sasaran dan dokumentasikan alur peserta.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=1200&q=80',
        alt: 'Berbagai sayuran segar sebagai ilustrasi penelitian gizi',
        caption: 'Penelitian gizi perlu memperhatikan siapa yang menjadi peserta dan siapa yang tidak terjangkau.',
        position: 'middle',
      },
    },
  ],

  example:
    'Sebuah penelitian ingin mengetahui hubungan antara aktivitas fisik dan kesehatan jantung pada perempuan lanjut usia. Peneliti hanya merekrut peserta dari kelompok olahraga. Peserta yang mengikuti kelompok tersebut mungkin lebih aktif dan lebih memperhatikan kesehatan dibandingkan lansia lainnya. Ini menimbulkan kemungkinan bias seleksi. Selama penelitian, sebagian peserta yang kondisi kesehatannya memburuk juga tidak lagi datang untuk pemeriksaan. Jika peserta yang keluar berbeda dari peserta yang bertahan, hasil akhir dapat semakin terdistorsi. Untuk mengurangi masalah, peneliti perlu merancang perekrutan yang sesuai dengan populasi sumber, memantau kehilangan peserta, dan melaporkan karakteristik serta alur peserta secara transparan.',

  takeaways: [
    'Bias seleksi terjadi akibat proses pemilihan, perekrutan, retensi, atau pemilihan peserta untuk analisis.',
    'Populasi sasaran, populasi sumber, dan sampel penelitian merupakan kelompok yang perlu dibedakan.',
    'Bias relawan dan bias rumah sakit merupakan contoh mekanisme seleksi yang dapat mendistorsi hasil.',
    'Loss to follow-up dapat menimbulkan bias jika peserta yang keluar berbeda secara sistematis dari peserta yang bertahan.',
    'Sampel besar tidak otomatis menghilangkan bias seleksi.',
    'Sampel yang tidak sepenuhnya mewakili populasi tidak selalu berarti estimasi asosiasi mengalami bias; mekanisme seleksi harus diperiksa.',
    'Collider bias dapat muncul ketika analisis membatasi atau menyesuaikan diri pada variabel yang dipengaruhi oleh beberapa faktor.',
    'Perencanaan perekrutan, pemantauan peserta, dan pelaporan alur penelitian membantu mencegah serta mengevaluasi bias seleksi.',
    'Koreksi statistik hanya dapat membantu jika informasi dan asumsi yang diperlukan tersedia.',
  ],

  quiz: {
    question:
      'Seorang peneliti ingin mengetahui hubungan aktivitas fisik dan kesehatan jantung pada lansia. Ia hanya merekrut peserta dari kelompok senam lansia. Mengapa hal ini berpotensi menimbulkan bias seleksi?',
    options: [
      'Karena semua peserta memiliki berat badan yang sama',
      'Karena peserta kelompok senam mungkin berbeda dari lansia yang tidak mengikuti kelompok tersebut',
      'Karena jumlah peserta pasti terlalu sedikit',
      'Karena aktivitas fisik tidak dapat diukur melalui penelitian',
    ],
    answer:
      'Karena peserta kelompok senam mungkin berbeda dari lansia yang tidak mengikuti kelompok tersebut',
    explanation:
      'Peserta yang mengikuti kelompok senam mungkin lebih aktif atau lebih memperhatikan kesehatan dibandingkan lansia lainnya. Jika proses pemilihan tersebut memengaruhi hubungan aktivitas fisik dan kesehatan jantung yang diteliti, dapat muncul bias seleksi. Masalah ini bukan semata-mata tentang jumlah peserta.',
  },

  glossary: [
    {
      term: 'Bias Seleksi (Selection Bias)',
      definition:
        'Distorsi sistematis yang berkaitan dengan proses pemilihan, perekrutan, keberlanjutan, atau pemilihan peserta untuk analisis.',
    },
    {
      term: 'Populasi Sasaran (Target Population)',
      definition:
        'Kelompok yang menjadi tujuan penerapan atau generalisasi hasil penelitian.',
    },
    {
      term: 'Populasi Sumber (Source Population)',
      definition:
        'Kelompok asal tempat peserta penelitian direkrut dan menjadi dasar pemilihan sampel.',
    },
    {
      term: 'Sampel Penelitian (Study Sample)',
      definition:
        'Kelompok orang yang benar-benar mengikuti penelitian dan memberikan data.',
    },
    {
      term: 'Bias Relawan (Volunteer Bias)',
      definition:
        'Bias yang muncul ketika orang yang bersedia ikut penelitian berbeda secara sistematis dari orang yang tidak ikut.',
    },
    {
      term: 'Bias Rumah Sakit (Hospital Selection Bias)',
      definition:
        'Distorsi yang dapat muncul ketika pemilihan peserta dari rumah sakit dipengaruhi oleh faktor yang berkaitan dengan paparan atau hasil.',
    },
    {
      term: 'Loss to Follow-up',
      definition:
        'Keadaan ketika peserta tidak lagi dapat diamati atau tidak melanjutkan penelitian selama masa tindak lanjut.',
    },
    {
      term: 'Retensi (Retention)',
      definition:
        'Upaya dan proses mempertahankan keterlibatan peserta selama penelitian.',
    },
    {
      term: 'Collider',
      definition:
        'Variabel yang dipengaruhi oleh dua atau lebih variabel lain dalam suatu struktur hubungan sebab-akibat.',
    },
    {
      term: 'Collider Bias',
      definition:
        'Bias yang dapat muncul ketika analisis mengondisikan atau membatasi data berdasarkan variabel collider.',
    },
    {
      term: 'Inverse Probability Weighting',
      definition:
        'Metode pembobotan yang menggunakan peluang seseorang terpilih atau tetap diamati untuk membantu mengoreksi seleksi dalam kondisi tertentu.',
    },
    {
      term: 'Analisis Sensitivitas (Sensitivity Analysis)',
      definition:
        'Analisis tambahan untuk memeriksa seberapa besar hasil penelitian dapat berubah akibat asumsi atau kemungkinan bias tertentu.',
    },
    {
      term: 'Validitas Internal (Internal Validity)',
      definition:
        'Sejauh mana hasil penelitian menggambarkan hubungan yang benar pada kelompok atau populasi sumber yang diteliti.',
    },
    {
      term: 'Generalisasi (Generalizability)',
      definition:
        'Sejauh mana hasil penelitian dapat diterapkan pada kelompok atau populasi lain.',
    },
  ],
}

export default lesson
