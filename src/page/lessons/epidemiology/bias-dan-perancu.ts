
import type { StudyLesson } from '../lessonTypes'

const lesson: StudyLesson = {
  topic: 'Bias dan Perancu',
  englishTitle: 'Bias and Confounding',

  introduction:
    'Ketika melakukan penelitian, kita ingin mengetahui apakah suatu faktor berhubungan dengan suatu hasil kesehatan. Misalnya, apakah kebiasaan makan tertentu berhubungan dengan risiko diabetes? Namun, hasil penelitian tidak selalu menggambarkan keadaan yang sebenarnya. Bias dan perancu merupakan dua masalah yang dapat membuat kesimpulan penelitian menjadi keliru. Bias terjadi ketika proses pemilihan peserta atau pengumpulan informasi menghasilkan kesalahan sistematis. Perancu terjadi ketika faktor lain berkaitan dengan paparan sekaligus hasil kesehatan sehingga hubungan keduanya menjadi sulit dipahami. Memahami kedua konsep ini membantu peneliti merancang penelitian dan menafsirkan hasil dengan lebih tepat.',

  objectives: [
    'Menjelaskan pengertian bias dan perancu menggunakan contoh sederhana.',
    'Membedakan bias seleksi, bias informasi, dan perancu.',
    'Mengidentifikasi bagaimana bias dan perancu dapat muncul dalam penelitian.',
    'Memahami perbedaan antara mencegah bias dan mengendalikan perancu.',
    'Menjelaskan mengapa penyesuaian statistik tidak selalu dapat memperbaiki kesalahan penelitian.',
  ],

  analogy:
    'Bayangkan kamu sedang membandingkan tinggi badan dua kelompok siswa. Bias seleksi terjadi jika kamu hanya memilih siswa yang tinggi dari kelompok pertama. Bias informasi terjadi jika alat pengukur tinggi badan rusak sehingga hasil pengukuran selalu bertambah 5 cm. Perancu terjadi jika kelompok pertama kebanyakan siswa kelas 6, sedangkan kelompok kedua kebanyakan siswa kelas 3. Perbedaan usia dapat menjelaskan perbedaan tinggi badan yang terlihat. Jadi, ketiga masalah tersebut sama-sama dapat membuat kesimpulan keliru, tetapi penyebabnya berbeda.',

  map: [
    'Memahami hubungan yang diteliti',
    'Memeriksa siapa yang dipilih (bias seleksi)',
    'Memeriksa bagaimana data diukur (bias informasi)',
    'Memeriksa faktor ketiga (perancu)',
    'Mencegah dan mengendalikan masalah',
    'Menafsirkan hasil dengan hati-hati',
  ],

  sections: [
    {
      title: '1. Mengapa bias dan perancu penting dalam penelitian?',
      paragraphs: [
        'Penelitian biasanya dilakukan untuk menjawab pertanyaan tertentu. Contohnya, apakah orang yang sering mengonsumsi minuman manis memiliki risiko diabetes yang lebih tinggi? Untuk menjawabnya, peneliti mengumpulkan informasi tentang kebiasaan minum dan kondisi kesehatan peserta.',
        'Masalah muncul ketika informasi yang dikumpulkan atau peserta yang diteliti tidak menggambarkan keadaan yang ingin diketahui. Hasil penelitian mungkin menunjukkan hubungan yang sebenarnya tidak ada, menyembunyikan hubungan yang sebenarnya ada, atau membuat hubungan terlihat lebih kuat maupun lebih lemah.',
        'Bias dan perancu merupakan dua sumber masalah yang berbeda. Bias berkaitan dengan kesalahan sistematis dalam proses penelitian, sedangkan perancu berkaitan dengan faktor lain yang membuat hubungan antara paparan dan hasil sulit ditafsirkan.',
      ],
      points: [
        'Paparan (exposure): faktor yang ingin diteliti, misalnya kebiasaan makan.',
        'Hasil (outcome): kondisi yang ingin diamati, misalnya diabetes.',
        'Bias: masalah sistematis dalam proses penelitian.',
        'Perancu (confounder): faktor lain yang mencampuradukkan hubungan paparan dan hasil.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=1200&q=80',
        alt: 'Peneliti sedang mempelajari dan menganalisis informasi penelitian',
        caption: 'Penelitian yang baik membutuhkan proses pengumpulan dan interpretasi data yang cermat.',
        position: 'middle',
      },
    },

    {
      title: '2. Bias seleksi: siapa yang ikut dalam penelitian?',
      paragraphs: [
        'Bias seleksi (selection bias) terjadi ketika cara peserta dipilih, masuk, atau tetap mengikuti penelitian menyebabkan kelompok yang diteliti berbeda secara sistematis dari kelompok yang seharusnya dibandingkan atau diwakili.',
        'Contohnya, seorang peneliti ingin mengetahui kebiasaan makan masyarakat lanjut usia di suatu kota. Namun, peneliti hanya merekrut peserta dari pusat kebugaran. Orang yang datang ke pusat kebugaran mungkin lebih aktif dan memiliki kebiasaan kesehatan yang berbeda dari lansia lainnya.',
        'Akibatnya, hasil penelitian mungkin tidak menggambarkan seluruh lansia di kota tersebut. Masalah ini berkaitan dengan siapa yang terpilih, bukan sekadar jumlah peserta yang sedikit.',
        'Bias seleksi juga dapat terjadi ketika peserta dengan kondisi tertentu lebih sering keluar dari penelitian. Jika peserta yang berhenti memiliki karakteristik berbeda dari peserta yang tetap mengikuti penelitian, hasil akhirnya dapat berubah.',
      ],
      points: [
        'Penyebab: proses perekrutan atau kehilangan peserta yang menghasilkan kelompok tidak sebanding.',
        'Contoh: hanya merekrut lansia yang aktif dari pusat kebugaran.',
        'Pencegahan: tentukan populasi sasaran dan kriteria peserta dengan jelas, gunakan prosedur perekrutan yang sesuai, serta catat peserta yang menolak atau berhenti.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=1200&q=80',
        alt: 'Sekelompok orang berkumpul dalam kegiatan bersama',
        caption: 'Cara memilih peserta menentukan kelompok yang akhirnya diteliti.',
        position: 'middle',
      },
    },

    {
      title: '3. Bias informasi: apakah data diukur dengan benar?',
      paragraphs: [
        'Bias informasi (information bias) terjadi ketika informasi tentang paparan, hasil kesehatan, atau variabel lainnya dikumpulkan atau diklasifikasikan secara tidak akurat dengan cara yang sistematis.',
        'Contohnya, peneliti ingin mengetahui berapa banyak minuman manis yang dikonsumsi peserta setiap hari. Peserta mungkin lupa jumlah minuman yang diminum atau memberikan jawaban yang dianggap lebih baik secara sosial. Jika kesalahan ingatan atau pelaporan ini terjadi secara sistematis, informasi yang diperoleh dapat menyimpang dari keadaan sebenarnya.',
        'Kesalahan juga dapat muncul karena alat ukur yang tidak tepat, pertanyaan kuesioner yang membingungkan, petugas yang kurang terlatih, atau prosedur pengukuran yang berbeda antara kelompok.',
        'Salah satu bentuk yang sering dibahas adalah recall bias, yaitu kesalahan mengingat informasi masa lalu. Hal ini dapat terjadi, misalnya, ketika orang yang sudah sakit mengingat pola makan sebelumnya secara berbeda dibandingkan orang yang tidak sakit.',
      ],
      points: [
        'Penyebab: alat ukur tidak valid, pencatatan tidak konsisten, atau ingatan peserta tidak akurat.',
        'Contoh: peserta lupa makanan yang dikonsumsi kemarin.',
        'Pencegahan: gunakan alat ukur yang sesuai, pertanyaan yang jelas, pelatihan petugas, dan prosedur yang sama untuk semua kelompok.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1200&q=80',
        alt: 'Seseorang memeriksa dokumen dan informasi di meja kerja',
        caption: 'Pengukuran dan pencatatan yang konsisten membantu mengurangi bias informasi.',
        position: 'middle',
      },
    },

    {
      title: '4. Jenis bias informasi yang sering ditemukan',
      paragraphs: [
        'Bias informasi memiliki beberapa bentuk. Salah satunya adalah recall bias, yaitu ketika kemampuan atau cara peserta mengingat informasi masa lalu berbeda antara kelompok penelitian.',
        'Bentuk lainnya adalah interviewer bias, yaitu ketika cara pewawancara bertanya atau mencatat jawaban dapat memengaruhi informasi yang diperoleh. Misalnya, pewawancara memberikan pertanyaan tambahan kepada kelompok tertentu tetapi tidak kepada kelompok lainnya.',
        'Social desirability bias terjadi ketika peserta memberikan jawaban yang dianggap lebih diterima secara sosial. Contohnya, seseorang mungkin melaporkan bahwa ia lebih sering makan sayur atau lebih jarang mengonsumsi makanan cepat saji daripada kebiasaan sebenarnya.',
        'Kesalahan klasifikasi (misclassification) terjadi ketika peserta dimasukkan ke kategori yang salah. Misalnya, seseorang yang memiliki kebiasaan merokok diklasifikasikan sebagai bukan perokok karena informasi yang dicatat tidak tepat.',
      ],
      points: [
        'Recall bias: perbedaan dalam mengingat informasi masa lalu.',
        'Interviewer bias: pengaruh pewawancara terhadap proses pengumpulan informasi.',
        'Social desirability bias: jawaban dipengaruhi keinginan terlihat baik.',
        'Misclassification: paparan atau hasil dimasukkan ke kategori yang salah.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?w=1200&q=80',
        alt: 'Percakapan antara beberapa orang dalam suasana wawancara atau diskusi',
        caption: 'Proses wawancara perlu dilakukan secara konsisten dan tidak mengarahkan jawaban.',
        position: 'middle',
      },
    },

    {
      title: '5. Perancu: apakah ada faktor ketiga?',
      paragraphs: [
        'Perancu (confounding) terjadi ketika hubungan antara paparan dan hasil kesehatan tercampur oleh faktor lain. Faktor tersebut disebut variabel perancu atau confounder.',
        'Secara umum, faktor perancu perlu berkaitan dengan paparan dan hasil kesehatan, serta bukan merupakan bagian dari jalur sebab-akibat yang ingin dipelajari. Penentuan perancu harus mempertimbangkan pengetahuan ilmiah dan hubungan sebab-akibat, bukan hanya melihat apakah suatu variabel memiliki hubungan statistik.',
        'Contohnya, peneliti menemukan hubungan antara konsumsi kopi dan penyakit jantung. Usia dapat menjadi faktor perancu jika berkaitan dengan kebiasaan konsumsi kopi sekaligus risiko penyakit jantung. Jika usia tidak diperhitungkan dengan tepat, hubungan kopi dan penyakit jantung dapat terlihat berbeda dari hubungan sebenarnya.',
        'Perancu tidak selalu berarti ada kesalahan dalam pengukuran. Data kopi, usia, dan penyakit jantung bisa saja diukur dengan benar, tetapi hubungan yang terlihat tetap tercampur oleh faktor lain.',
      ],
      points: [
        'Paparan: konsumsi kopi.',
        'Hasil: penyakit jantung.',
        'Faktor perancu yang mungkin: usia.',
        'Mengapa? Usia dapat berkaitan dengan kebiasaan minum kopi dan risiko penyakit jantung.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?w=1200&q=80',
        alt: 'Secangkir kopi di atas meja',
        caption: 'Hubungan antara dua faktor perlu diperiksa bersama faktor lain yang relevan.',
        position: 'middle',
      },
    },

    {
      title: '6. Bagaimana membedakan bias dan perancu?',
      paragraphs: [
        'Cara sederhana untuk membedakannya adalah dengan bertanya: apakah masalah muncul karena siapa yang dipilih atau bagaimana informasi dikumpulkan? Jika ya, kita perlu memeriksa kemungkinan bias. Jika ada faktor ketiga yang mencampuradukkan hubungan paparan dan hasil, kita perlu memeriksa kemungkinan perancu.',
        'Misalnya, penelitian tentang hubungan aktivitas fisik dan kesehatan jantung hanya merekrut anggota klub olahraga. Hal ini dapat menimbulkan bias seleksi karena peserta mungkin tidak mewakili populasi umum.',
        'Jika peneliti mengukur aktivitas fisik dengan kuesioner yang membuat peserta salah melaporkan kebiasaan mereka, hal ini dapat menimbulkan bias informasi.',
        'Sementara itu, usia dapat menjadi perancu jika berkaitan dengan aktivitas fisik dan kesehatan jantung. Ketiga masalah ini bisa muncul dalam satu penelitian, tetapi membutuhkan strategi penanganan yang berbeda.',
      ],
      points: [
        'Bias seleksi: masalah pada pemilihan atau keberlanjutan peserta.',
        'Bias informasi: masalah pada pengukuran atau pencatatan informasi.',
        'Perancu: faktor ketiga yang mencampuradukkan hubungan paparan dan hasil.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=80',
        alt: 'Grafik dan data yang sedang dianalisis',
        caption: 'Memahami sumber masalah membantu menentukan cara penanganannya.',
        position: 'middle',
      },
    },

    {
      title: '7. Bagaimana mencegah dan mengendalikan masalah tersebut?',
      paragraphs: [
        'Langkah terbaik adalah merencanakan pencegahan sejak awal penelitian. Untuk mengurangi bias seleksi, peneliti perlu menentukan populasi sasaran, kriteria peserta, dan metode perekrutan yang sesuai. Peneliti juga perlu mencatat peserta yang tidak ikut atau berhenti selama penelitian.',
        'Untuk mengurangi bias informasi, gunakan alat ukur yang valid, pertanyaan yang mudah dipahami, pelatihan petugas, dan prosedur pengukuran yang sama. Jika memungkinkan, pembutaan (blinding) dapat membantu mengurangi pengaruh harapan peneliti atau peserta terhadap pengukuran.',
        'Untuk mengendalikan perancu, peneliti dapat menggunakan strategi desain seperti randomisasi, restriksi, atau matching. Pada tahap analisis, peneliti dapat menggunakan stratifikasi atau penyesuaian statistik seperti regresi, sesuai dengan pertanyaan penelitian dan asumsi yang digunakan.',
        'Namun, penyesuaian statistik bukan solusi untuk semua masalah. Peneliti tidak dapat memperbaiki informasi penting yang tidak pernah dikumpulkan atau menghilangkan seluruh bias hanya dengan memasukkan banyak variabel ke dalam model.',
      ],
      points: [
        'Desain penelitian: randomisasi, restriksi, dan matching.',
        'Pengumpulan data: alat ukur valid, pelatihan, dan prosedur standar.',
        'Analisis: stratifikasi dan penyesuaian statistik yang sesuai.',
        'Pelaporan: jelaskan keterbatasan dan lakukan analisis sensitivitas bila diperlukan.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=80',
        alt: 'Visualisasi grafik dan analisis data',
        caption: 'Strategi analisis harus didasarkan pada desain dan pemahaman masalah penelitian.',
        position: 'middle',
      },
    },

    {
      title: '8. Memahami diagram sebab-akibat sederhana',
      paragraphs: [
        'Peneliti dapat menggunakan diagram sebab-akibat untuk membantu memahami hubungan antara paparan, hasil, dan faktor lainnya. Salah satu bentuknya adalah directed acyclic graph (DAG), yaitu diagram yang menggunakan panah untuk menggambarkan arah hubungan sebab-akibat yang diasumsikan.',
        'Contohnya, usia dapat memengaruhi kebiasaan aktivitas fisik dan juga kesehatan jantung. Dalam diagram sederhana, usia memiliki panah menuju aktivitas fisik dan kesehatan jantung. Karena usia berhubungan dengan keduanya, usia dapat menjadi perancu dalam penelitian hubungan aktivitas fisik dan kesehatan jantung.',
        'DAG membantu peneliti menentukan variabel mana yang perlu dikendalikan. Tidak semua variabel yang berhubungan dengan hasil harus otomatis disesuaikan. Mengendalikan variabel yang salah, misalnya mediator atau collider, justru dapat menimbulkan bias baru.',
        'Untuk pemula, hal terpenting adalah memahami bahwa pemilihan variabel dalam analisis harus didasarkan pada alasan ilmiah dan hubungan sebab-akibat, bukan hanya karena suatu variabel tersedia di dalam dataset.',
      ],
      points: [
        'Paparan: aktivitas fisik.',
        'Hasil: kesehatan jantung.',
        'Perancu yang mungkin: usia.',
        'DAG membantu menggambarkan asumsi hubungan antarvariabel sebelum analisis.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=1200&q=80',
        alt: 'Tim peneliti mendiskusikan suatu masalah bersama',
        caption: 'Diagram kausal dapat membantu peneliti merencanakan variabel yang perlu dikendalikan.',
        position: 'middle',
      },
    },

    {
      title: '9. Contoh dalam penelitian gizi dan kesehatan',
      paragraphs: [
        'Bayangkan sebuah penelitian ingin mengetahui apakah kebiasaan makan sayur berhubungan dengan kesehatan jantung pada orang lanjut usia. Peneliti mengumpulkan data pola makan dan kondisi kesehatan dari peserta.',
        'Bias seleksi mungkin muncul jika peserta hanya direkrut dari kelompok lansia yang aktif mengikuti kegiatan kesehatan. Mereka mungkin memiliki karakteristik berbeda dari lansia yang tidak mengikuti kegiatan tersebut.',
        'Bias informasi mungkin muncul jika peserta sulit mengingat jumlah sayur yang dikonsumsi selama beberapa bulan terakhir atau jika metode wawancara berbeda antara peserta.',
        'Perancu mungkin muncul jika tingkat pendidikan atau kondisi ekonomi berkaitan dengan kebiasaan makan sayur sekaligus akses terhadap layanan kesehatan dan risiko penyakit. Faktor yang tepat untuk dikendalikan harus ditentukan berdasarkan pengetahuan ilmiah dan diagram kausal.',
        'Karena itu, peneliti perlu memeriksa proses pemilihan peserta, kualitas pengukuran, dan faktor perancu secara terpisah sebelum menarik kesimpulan.',
      ],
      points: [
        'Pertanyaan penelitian: apakah konsumsi sayur berhubungan dengan kesehatan jantung?',
        'Bias seleksi: peserta hanya berasal dari kelompok lansia yang aktif.',
        'Bias informasi: peserta tidak mengingat konsumsi sayur secara akurat.',
        'Perancu: faktor seperti usia atau kondisi sosial ekonomi mungkin berkaitan dengan paparan dan hasil.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=1200&q=80',
        alt: 'Berbagai sayuran segar di atas meja',
        caption: 'Penelitian gizi perlu memperhatikan kualitas data konsumsi dan faktor lain yang relevan.',
        position: 'middle',
      },
    },

    {
      title: '10. Keterbatasan dan interpretasi hasil penelitian',
      paragraphs: [
        'Tidak ada penelitian yang sepenuhnya bebas dari keterbatasan. Peneliti perlu menjelaskan bagaimana peserta dipilih, bagaimana variabel diukur, faktor apa yang dikendalikan, dan informasi apa yang mungkin belum tersedia.',
        'Hasil yang telah disesuaikan secara statistik tetap perlu ditafsirkan secara hati-hati. Penyesuaian dapat mengurangi perancu yang telah diukur dengan baik, tetapi tidak selalu menghilangkan perancu yang tidak diukur atau diukur secara tidak akurat.',
        'Analisis sensitivitas dapat digunakan untuk menilai apakah hasil penelitian berubah ketika asumsi atau keputusan analisis tertentu diubah. Tujuannya bukan membuktikan bahwa penelitian bebas dari bias, melainkan memahami seberapa kuat kesimpulan terhadap berbagai kemungkinan.',
        'Kesimpulan penelitian sebaiknya tidak melebihi kekuatan desain dan data yang digunakan. Hubungan statistik tidak otomatis membuktikan hubungan sebab-akibat.',
      ],
      points: [
        'Jelaskan sumber bias yang mungkin terjadi.',
        'Laporkan faktor perancu yang dikendalikan dan alasannya.',
        'Akui faktor penting yang tidak dapat diukur.',
        'Hindari menyimpulkan sebab-akibat hanya dari hubungan statistik.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=1200&q=80',
        alt: 'Catatan dan dokumen penelitian di atas meja',
        caption: 'Pelaporan keterbatasan merupakan bagian penting dari penelitian yang transparan.',
        position: 'middle',
      },
    },
  ],

  example:
    'Sebuah penelitian ingin mengetahui hubungan antara aktivitas fisik dan kesehatan jantung pada lansia. Pertama, peneliti hanya merekrut peserta dari klub olahraga. Karena peserta tersebut mungkin lebih aktif dibandingkan lansia lainnya, muncul kemungkinan bias seleksi. Kedua, aktivitas fisik diukur dengan kuesioner, tetapi sebagian peserta lupa aktivitas yang dilakukan minggu sebelumnya. Hal ini dapat menimbulkan bias informasi. Ketiga, usia mungkin berkaitan dengan aktivitas fisik sekaligus kesehatan jantung. Usia perlu dipertimbangkan sebagai kemungkinan perancu. Peneliti kemudian memperbaiki metode perekrutan, menggunakan pengukuran yang lebih terstandar, dan merencanakan penyesuaian usia berdasarkan alasan ilmiah. Dengan demikian, setiap masalah ditangani melalui strategi yang sesuai.',

  takeaways: [
    'Bias adalah kesalahan sistematis yang dapat muncul dalam pemilihan peserta, pengukuran, atau proses penelitian lainnya.',
    'Bias seleksi berkaitan dengan siapa yang masuk atau tetap dalam penelitian.',
    'Bias informasi berkaitan dengan cara informasi dikumpulkan, diukur, atau diklasifikasikan.',
    'Perancu adalah faktor lain yang mencampuradukkan hubungan antara paparan dan hasil.',
    'Pencegahan harus direncanakan sejak desain penelitian.',
    'Penyesuaian statistik dapat membantu mengendalikan perancu yang diukur dengan tepat, tetapi tidak memperbaiki semua jenis bias.',
    'Peneliti harus menjelaskan keterbatasan dan menafsirkan hasil secara hati-hati.',
  ],

  quiz: {
    question:
      'Seorang peneliti mempelajari hubungan antara aktivitas fisik dan kesehatan jantung pada lansia. Ia hanya merekrut peserta dari klub olahraga. Masalah yang paling mungkin muncul dari proses perekrutan tersebut adalah ...',
    options: [
      'Bias informasi karena alat ukur tidak akurat',
      'Bias seleksi karena peserta mungkin tidak mewakili seluruh lansia',
      'Perancu karena jumlah peserta terlalu sedikit',
      'Kesalahan acak karena semua peserta memiliki usia yang sama',
    ],
    answer:
      'Bias seleksi karena peserta mungkin tidak mewakili seluruh lansia',
    explanation:
      'Peserta yang direkrut dari klub olahraga mungkin memiliki karakteristik aktivitas fisik dan kesehatan yang berbeda dari lansia lainnya. Hal ini berkaitan dengan proses pemilihan peserta, sehingga merupakan kemungkinan bias seleksi. Bias informasi berkaitan dengan pengukuran, sedangkan perancu berkaitan dengan faktor ketiga yang mencampuradukkan hubungan paparan dan hasil.',
  },

  glossary: [
    {
      term: 'Bias',
      definition:
        'Kesalahan sistematis dalam penelitian yang menyebabkan hasil menyimpang dari nilai yang ingin diketahui.',
    },
    {
      term: 'Bias Seleksi (Selection Bias)',
      definition:
        'Bias yang muncul akibat proses pemilihan, perekrutan, atau kehilangan peserta penelitian.',
    },
    {
      term: 'Bias Informasi (Information Bias)',
      definition:
        'Bias akibat pengukuran, pencatatan, atau klasifikasi informasi yang tidak akurat secara sistematis.',
    },
    {
      term: 'Recall Bias',
      definition:
        'Bias yang terjadi ketika kemampuan atau cara peserta mengingat informasi masa lalu berbeda antar kelompok.',
    },
    {
      term: 'Perancu (Confounding)',
      definition:
        'Pencampuran hubungan antara paparan dan hasil oleh faktor lain yang berkaitan dengan keduanya.',
    },
    {
      term: 'Confounder',
      definition:
        'Variabel yang dapat menjadi faktor perancu dalam hubungan yang sedang diteliti.',
    },
    {
      term: 'Paparan (Exposure)',
      definition:
        'Faktor yang ingin diteliti hubungannya dengan suatu hasil, misalnya pola makan atau aktivitas fisik.',
    },
    {
      term: 'Hasil (Outcome)',
      definition:
        'Kondisi atau kejadian yang menjadi fokus pengamatan, misalnya penyakit atau status kesehatan.',
    },
    {
      term: 'Misclassification',
      definition:
        'Kesalahan ketika peserta atau informasi dimasukkan ke dalam kategori yang tidak tepat.',
    },
    {
      term: 'Pembutaan (Blinding)',
      definition:
        'Prosedur yang membuat pihak tertentu tidak mengetahui kelompok atau informasi tertentu untuk mengurangi pengaruh harapan terhadap penelitian.',
    },
    {
      term: 'Stratifikasi',
      definition:
        'Metode analisis yang membagi data ke dalam kelompok tertentu untuk memeriksa atau mengendalikan perbedaan.',
    },
    {
      term: 'Penyesuaian Statistik',
      definition:
        'Metode analisis yang memperhitungkan variabel lain ketika memperkirakan hubungan antara paparan dan hasil.',
    },
    {
      term: 'DAG (Directed Acyclic Graph)',
      definition:
        'Diagram panah yang menggambarkan asumsi hubungan sebab-akibat antarvariabel.',
    },
    {
      term: 'Analisis Sensitivitas',
      definition:
        'Analisis tambahan untuk melihat apakah hasil penelitian berubah ketika asumsi atau keputusan analisis diubah.',
    },
  ],
}

export default lesson
