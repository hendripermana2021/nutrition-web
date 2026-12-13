
import type { StudyLesson } from '../lessonTypes'

const lesson: StudyLesson = {
  topic: 'Epidemiologi Deskriptif',
  englishTitle: 'Descriptive Epidemiology',

  introduction:
    'Epidemiologi deskriptif adalah bagian dari epidemiologi yang mempelajari bagaimana masalah kesehatan tersebar dalam suatu kelompok manusia. Pendekatan ini menjawab pertanyaan: siapa yang terdampak, di mana masalah terjadi, kapan masalah muncul, dan seberapa banyak orang yang mengalaminya. Dengan menyusun informasi tersebut, kita dapat melihat pola penyakit, mengenali kelompok yang membutuhkan perhatian, memantau perubahan kesehatan masyarakat, dan membuat dugaan awal tentang faktor yang mungkin berperan. Namun, pola yang ditemukan belum otomatis membuktikan penyebab penyakit.',

  objectives: [
    'Memahami pengertian dan tujuan epidemiologi deskriptif.',
    'Menggunakan kerangka orang, tempat, dan waktu untuk menggambarkan masalah kesehatan.',
    'Membedakan jumlah kasus, proporsi, dan ukuran yang memperhitungkan populasi.',
    'Memahami cara membaca tabel, grafik, peta, dan kurva epidemi.',
    'Menjelaskan bagaimana pola deskriptif dapat menghasilkan hipotesis penelitian.',
    'Mengenali keterbatasan data dan menghindari kesimpulan yang keliru.',
  ],

  analogy:
    'Bayangkan kamu adalah seorang detektif yang sedang menyelidiki mengapa banyak siswa di sebuah sekolah mengalami sakit perut. Kamu tidak langsung menuduh makanan tertentu sebagai penyebabnya. Pertama, kamu mencatat siapa yang sakit, kelas mana yang paling banyak mengalami kejadian, kapan mereka mulai sakit, dan berapa banyak siswa yang terdampak. Setelah semua informasi dikumpulkan, kamu membuat tabel, grafik, dan peta sederhana. Dari sana, kamu dapat melihat pola dan menemukan petunjuk. Itulah cara kerja epidemiologi deskriptif: mengumpulkan dan menyusun petunjuk agar masalah kesehatan lebih mudah dipahami.',

  map: [
    'Menentukan masalah kesehatan yang diamati',
    'Mengumpulkan informasi kasus',
    'Mengelompokkan berdasarkan orang',
    'Mengelompokkan berdasarkan tempat',
    'Mengamati perubahan berdasarkan waktu',
    'Menghitung dan membandingkan frekuensi',
    'Mengenali pola dan membuat hipotesis',
  ],

  sections: [
    {
      title: '1. Apa itu epidemiologi deskriptif?',
      paragraphs: [
        'Epidemiologi deskriptif adalah pendekatan yang digunakan untuk menggambarkan masalah kesehatan dalam suatu populasi. Kata deskriptif berasal dari kata deskripsi, yang berarti menjelaskan atau menggambarkan sesuatu.',
        'Bayangkan seorang guru ingin mengetahui kebiasaan membaca siswa di sekolahnya. Guru tersebut dapat mencatat siapa yang suka membaca, kelas mana yang paling banyak membaca, dan kapan siswa biasanya membaca. Ia sedang menggambarkan kebiasaan membaca, bukan mencari tahu penyebab seseorang suka membaca.',
        'Epidemiologi deskriptif bekerja dengan cara yang serupa, tetapi objek yang diamati adalah masalah kesehatan. Misalnya, peneliti ingin mengetahui kelompok usia yang paling banyak mengalami diabetes, wilayah dengan kasus demam berdarah terbanyak, atau bulan ketika kasus influenza meningkat.',
        'Secara umum, epidemiologi deskriptif membantu menjawab lima pertanyaan: apa masalah kesehatannya, seberapa banyak terjadi, siapa yang terdampak, di mana terjadi, dan kapan terjadi. Tiga pertanyaan utama yang sering digunakan untuk menyusun pola adalah orang (person), tempat (place), dan waktu (time).',
        'Hasil pengamatan biasanya disajikan dalam bentuk angka, tabel, grafik, peta, atau laporan. Penyajian ini membuat informasi yang awalnya berantakan menjadi lebih mudah dibaca dan dibandingkan.',
      ],
      points: [
        'Deskriptif berarti menggambarkan atau menjelaskan suatu keadaan.',
        'Fokusnya adalah pola masalah kesehatan dalam populasi.',
        'Tujuannya membantu memahami masalah dan menemukan petunjuk untuk penelitian selanjutnya.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=80',
        alt: 'Grafik dan visualisasi data pada layar komputer',
        caption:
          'Data kesehatan disusun menjadi grafik dan tabel agar pola lebih mudah dipahami.',
        position: 'middle',
      },
    },

    {
      title: '2. Orang (Person): siapa yang terdampak?',
      paragraphs: [
        'Dimensi orang digunakan untuk mengetahui karakteristik orang yang mengalami masalah kesehatan. Peneliti ingin mengetahui apakah masalah lebih sering ditemukan pada kelompok tertentu.',
        'Karakteristik yang dapat diamati antara lain usia, jenis kelamin, pekerjaan, pendidikan, pendapatan, kebiasaan, riwayat kesehatan, dan kondisi sosial. Variabel yang digunakan harus sesuai dengan masalah yang sedang dipelajari.',
        'Contohnya, sebuah puskesmas menemukan banyak kasus hipertensi. Peneliti dapat mengelompokkan pasien berdasarkan usia, misalnya 20–39 tahun, 40–59 tahun, dan 60 tahun ke atas. Dengan begitu, peneliti dapat melihat bagaimana jumlah kasus tersebar pada setiap kelompok usia.',
        'Contoh lainnya adalah penelitian gizi pada lansia. Peneliti dapat menggambarkan usia, jenis kelamin, kebiasaan makan, tingkat aktivitas fisik, serta kondisi kesehatan para peserta. Informasi tersebut membantu menjelaskan karakteristik kelompok yang diteliti.',
        'Namun, jika suatu kelompok memiliki jumlah kasus lebih banyak, bukan berarti setiap anggotanya memiliki risiko lebih tinggi. Bisa jadi kelompok tersebut memang memiliki jumlah penduduk lebih banyak. Karena itu, jumlah kasus perlu dibaca bersama ukuran populasi dan informasi lain yang relevan.',
      ],
      points: [
        'Usia: anak-anak, remaja, dewasa, atau lansia.',
        'Jenis kelamin: distribusi masalah kesehatan menurut kelompok jenis kelamin.',
        'Pekerjaan dan pendidikan: karakteristik sosial seseorang.',
        'Perilaku: pola makan, aktivitas fisik, merokok, dan kebiasaan lainnya.',
        'Kondisi kesehatan: penyakit sebelumnya atau keadaan kesehatan tertentu.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=1200&q=80',
        alt: 'Sekelompok orang dari berbagai usia sedang berkumpul',
        caption:
          'Karakteristik individu membantu peneliti memahami kelompok mana yang terdampak.',
        position: 'middle',
      },
    },

    {
      title: '3. Tempat (Place): di mana masalah terjadi?',
      paragraphs: [
        'Dimensi tempat digunakan untuk mengetahui lokasi terjadinya masalah kesehatan. Lokasi dapat berupa negara, provinsi, kabupaten, desa, lingkungan tempat tinggal, sekolah, rumah sakit, atau tempat kerja.',
        'Misalnya, sebuah kota memiliki beberapa kecamatan. Petugas kesehatan mencatat jumlah kasus demam berdarah di setiap kecamatan. Jika beberapa kecamatan memiliki kasus yang terkumpul pada lokasi tertentu, petugas dapat memeriksa keadaan lingkungan di wilayah tersebut.',
        'Peta sangat membantu untuk melihat persebaran kasus. Setiap titik dapat mewakili lokasi suatu kasus, sedangkan warna pada peta dapat menunjukkan tingkat jumlah kasus atau ukuran kejadian kesehatan di suatu wilayah.',
        'Akan tetapi, peta perlu dibaca dengan hati-hati. Kota besar mungkin memiliki jumlah kasus lebih banyak karena penduduknya jauh lebih banyak. Hal tersebut tidak otomatis berarti risiko setiap penduduknya lebih tinggi dibandingkan wilayah kecil.',
        'Selain tempat tinggal, peneliti juga perlu memperhatikan tempat seseorang bekerja, belajar, beraktivitas, atau kemungkinan terpapar suatu faktor. Tempat tinggal seseorang belum tentu sama dengan tempat ia memperoleh paparan yang berkaitan dengan penyakit.',
      ],
      points: [
        'Wilayah luas: negara, provinsi, dan kabupaten.',
        'Wilayah lokal: desa, kecamatan, dan lingkungan.',
        'Tempat aktivitas: sekolah, rumah, tempat kerja, dan fasilitas umum.',
        'Peta membantu menunjukkan lokasi dan pola persebaran masalah kesehatan.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1524666041070-9a87656c5e3f?w=1200&q=80',
        alt: 'Peta wilayah yang digunakan untuk melihat lokasi',
        caption:
          'Peta membantu memperlihatkan di mana kasus kesehatan terkumpul atau tersebar.',
        position: 'middle',
      },
    },

    {
      title: '4. Waktu (Time): kapan masalah terjadi?',
      paragraphs: [
        'Dimensi waktu digunakan untuk melihat kapan suatu masalah kesehatan muncul dan bagaimana jumlah kasus berubah dari waktu ke waktu. Peneliti dapat mengamati perubahan setiap jam, hari, minggu, bulan, musim, atau tahun.',
        'Contohnya, kasus influenza dapat meningkat pada periode tertentu dalam setahun. Dengan mencatat kasus setiap minggu, peneliti dapat melihat apakah jumlah kasus sedang meningkat, menurun, atau relatif stabil.',
        'Dalam epidemiologi, terdapat beberapa pola waktu. Pertama, tren jangka panjang (secular trend), yaitu perubahan masalah kesehatan selama beberapa tahun. Kedua, pola musiman (seasonal pattern), yaitu kejadian yang cenderung berulang pada musim tertentu. Ketiga, perubahan mendadak, misalnya peningkatan kasus dalam waktu singkat.',
        'Contoh sederhana: sebuah puskesmas mencatat kasus diare setiap minggu. Pada minggu pertama terdapat 5 kasus, minggu kedua 8 kasus, minggu ketiga 15 kasus, dan minggu keempat 25 kasus. Angka tersebut menunjukkan peningkatan jumlah kasus yang perlu diperhatikan.',
        'Namun, peningkatan laporan tidak selalu berarti penyakit benar-benar semakin banyak terjadi. Bisa saja jumlah pemeriksaan meningkat, masyarakat lebih aktif datang ke fasilitas kesehatan, atau sistem pencatatan menjadi lebih baik.',
      ],
      points: [
        'Tren jangka panjang: perubahan selama bertahun-tahun.',
        'Pola musiman: perubahan yang berulang pada musim tertentu.',
        'Peningkatan mendadak: jumlah kasus bertambah dalam waktu singkat.',
        'Penurunan kasus: jumlah kasus berkurang selama periode pengamatan.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=1200&q=80',
        alt: 'Kalender yang menunjukkan urutan waktu',
        caption:
          'Pencatatan waktu membantu peneliti mengetahui kapan suatu masalah mulai meningkat atau menurun.',
        position: 'middle',
      },
    },

    {
      title: '5. Jumlah kasus tidak selalu menunjukkan risiko',
      paragraphs: [
        'Salah satu hal penting dalam epidemiologi deskriptif adalah membedakan jumlah kasus dengan proporsi atau ukuran yang memperhitungkan jumlah populasi.',
        'Bayangkan ada dua sekolah. Sekolah A memiliki 300 siswa dan 30 siswa mengalami diare. Sekolah B memiliki 100 siswa dan 20 siswa mengalami diare.',
        'Jika hanya melihat jumlah kasus, Sekolah A memiliki lebih banyak siswa yang sakit. Namun, jika dibandingkan dengan jumlah seluruh siswa, hasilnya berbeda.',
        'Sekolah A: 30 dari 300 siswa mengalami diare, yaitu 10%. Sekolah B: 20 dari 100 siswa mengalami diare, yaitu 20%. Artinya, proporsi siswa yang mengalami diare di Sekolah B lebih besar.',
        'Contoh ini menunjukkan bahwa angka kasus harus dibaca bersama jumlah populasi yang menjadi dasar perhitungan. Dalam epidemiologi, jumlah populasi tersebut disebut denominator atau penyebut.',
        'Perlu diingat bahwa contoh di atas merupakan proporsi sederhana. Untuk mengukur risiko terjadinya penyakit selama periode tertentu, peneliti perlu menggunakan ukuran epidemiologi yang sesuai, seperti insidensi. Konsep tersebut akan dipelajari lebih mendalam pada materi berikutnya.',
      ],
      points: [
        'Jumlah kasus: berapa banyak orang yang mengalami masalah kesehatan.',
        'Populasi: jumlah orang dalam kelompok yang sedang dipelajari.',
        'Proporsi: bagian dari keseluruhan kelompok yang memiliki kondisi tertentu.',
        'Denominator: jumlah yang digunakan sebagai penyebut dalam perhitungan.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80',
        alt: 'Kalkulator dan dokumen perhitungan data',
        caption:
          'Membandingkan jumlah kasus dengan jumlah populasi memberikan gambaran yang lebih adil.',
        position: 'middle',
      },
    },

    {
      title: '6. Bagaimana data ditampilkan?',
      paragraphs: [
        'Data epidemiologi perlu disusun agar mudah dipahami. Jika terdapat ratusan atau ribuan catatan kasus, membaca satu per satu akan memakan waktu. Karena itu, peneliti menggunakan tabel, grafik, dan peta.',
        'Tabel digunakan untuk menyusun angka secara teratur. Misalnya, jumlah kasus berdasarkan kelompok usia atau wilayah. Tabel membantu pembaca melihat nilai secara rinci.',
        'Grafik batang digunakan untuk membandingkan kelompok, misalnya jumlah kasus pada anak, dewasa, dan lansia. Grafik garis sering digunakan untuk memperlihatkan perubahan dari waktu ke waktu.',
        'Peta digunakan untuk melihat persebaran berdasarkan lokasi. Peta dapat membantu menunjukkan wilayah yang memiliki jumlah kasus atau ukuran kejadian kesehatan lebih tinggi.',
        'Pemilihan tampilan harus sesuai dengan pertanyaan penelitian. Jika ingin membandingkan kelompok usia, grafik batang dapat membantu. Jika ingin melihat perubahan mingguan, grafik garis mungkin lebih sesuai. Jika ingin mengetahui lokasi kasus, peta dapat digunakan.',
      ],
      points: [
        'Tabel: menyusun data secara teratur dan rinci.',
        'Grafik batang: membandingkan kelompok.',
        'Grafik garis: memperlihatkan perubahan dari waktu ke waktu.',
        'Peta: menunjukkan lokasi dan persebaran.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=80',
        alt: 'Dashboard dengan grafik dan visualisasi data',
        caption:
          'Tabel, grafik, dan peta merupakan alat untuk menyampaikan hasil epidemiologi deskriptif.',
        position: 'middle',
      },
    },

    {
      title: '7. Kurva epidemi (Epidemic Curve)',
      paragraphs: [
        'Salah satu grafik penting dalam penyelidikan wabah adalah kurva epidemi atau epidemic curve, yang sering disebut epi curve. Grafik ini memperlihatkan jumlah kasus berdasarkan waktu mulai munculnya gejala.',
        'Sumbu mendatar (horizontal) biasanya menunjukkan waktu, misalnya tanggal atau jam mulai sakit. Sumbu tegak (vertikal) menunjukkan jumlah kasus. Setiap batang menunjukkan berapa banyak kasus yang mulai mengalami gejala pada periode tersebut.',
        'Misalnya, setelah sebuah acara sekolah, beberapa siswa mulai mengalami muntah dan diare. Petugas mencatat tanggal mulai gejala setiap siswa, kemudian membuat grafik. Jika banyak siswa mulai sakit dalam periode yang berdekatan, pola tersebut dapat memberikan petunjuk tentang kemungkinan waktu paparan.',
        'Bentuk kurva dapat memberikan petunjuk awal tentang pola wabah. Lonjakan yang terjadi dalam waktu singkat mungkin menunjukkan paparan bersama. Peningkatan yang berlangsung lebih lama dapat mengarahkan penyelidikan pada kemungkinan penularan dari orang ke orang atau paparan yang berlangsung terus-menerus.',
        'Namun, bentuk kurva tidak cukup untuk memastikan sumber atau cara penularan. Peneliti tetap harus mempertimbangkan masa inkubasi, waktu paparan, karakteristik penyakit, dan informasi lain dari penyelidikan.',
      ],
      points: [
        'Sumbu horizontal: waktu mulai munculnya gejala.',
        'Sumbu vertikal: jumlah kasus.',
        'Setiap batang menunjukkan jumlah kasus pada periode tertentu.',
        'Kurva membantu melihat pola dan perkembangan wabah.',
      ],
      image: {
        src: 'https://www.cdc.gov/environmental-health-studies/media/pdfs/mod5_steps_of_tox_outbreak_investigation_april2018-h.pdf',
        alt: 'Materi CDC mengenai kurva epidemi dan penyelidikan wabah',
        caption:
          'Epidemic curve digunakan untuk menggambarkan jumlah kasus berdasarkan waktu mulai gejala. Lihat materi CDC untuk contoh grafik.',
        position: 'middle',
      },
    },

    {
      title: '8. Dari pola menuju hipotesis',
      paragraphs: [
        'Setelah data disusun berdasarkan orang, tempat, dan waktu, peneliti mulai mencari pola yang menarik. Pola tersebut dapat menjadi petunjuk untuk membuat hipotesis.',
        'Hipotesis adalah dugaan atau penjelasan sementara yang masih perlu diuji. Misalnya, jika banyak siswa yang sakit menghadiri acara makan bersama, peneliti dapat menduga bahwa ada makanan atau minuman yang dikonsumsi bersama dan mungkin berkaitan dengan kejadian tersebut.',
        'Dugaan tersebut belum tentu benar. Peneliti perlu mengumpulkan informasi lebih lanjut, misalnya makanan apa yang dikonsumsi oleh siswa yang sakit dan siswa yang tidak sakit. Kemudian, hasilnya dapat dibandingkan menggunakan pendekatan epidemiologi analitik.',
        'Inilah perbedaan penting antara epidemiologi deskriptif dan analitik. Deskriptif menggambarkan pola dan menghasilkan pertanyaan. Analitik menggunakan perbandingan dan metode penelitian untuk menguji hubungan antara paparan dan hasil kesehatan.',
        'Dengan demikian, epidemiologi deskriptif merupakan langkah awal yang penting. Tanpa gambaran yang baik mengenai masalah, peneliti dapat kesulitan menentukan pertanyaan dan arah penelitian berikutnya.',
      ],
      points: [
        'Pola: informasi yang terlihat dari data.',
        'Hipotesis: dugaan sementara yang dapat diuji.',
        'Analisis lebih lanjut: mengumpulkan bukti untuk menilai dugaan.',
        'Asosiasi belum tentu membuktikan sebab-akibat.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=1200&q=80',
        alt: 'Peneliti sedang mengamati dan menganalisis hasil penelitian',
        caption:
          'Pola yang ditemukan dari data dapat menjadi dasar untuk membuat hipotesis penelitian.',
        position: 'middle',
      },
    },

    {
      title: '9. Keterbatasan data dan kesalahan interpretasi',
      paragraphs: [
        'Data epidemiologi tidak selalu sempurna. Ada kemungkinan informasi yang hilang, kesalahan pencatatan, perbedaan cara pemeriksaan, atau orang yang sakit tidak datang ke fasilitas kesehatan.',
        'Misalnya, dua puskesmas mencatat jumlah kasus influenza. Puskesmas pertama memiliki fasilitas pemeriksaan yang lebih lengkap, sedangkan puskesmas kedua memiliki fasilitas terbatas. Jumlah kasus yang tercatat di puskesmas pertama mungkin lebih banyak karena lebih banyak orang diperiksa, bukan selalu karena penyakit lebih sering terjadi.',
        'Kesalahan lain adalah membandingkan jumlah kasus tanpa memperhatikan jumlah penduduk. Wilayah dengan penduduk lebih banyak dapat memiliki kasus lebih banyak hanya karena jumlah orang yang tinggal di sana lebih besar.',
        'Peneliti juga harus berhati-hati ketika membuat kesimpulan tentang penyebab. Jika suatu penyakit meningkat pada musim hujan, bukan berarti hujan secara langsung menyebabkan semua kasus. Mungkin terdapat faktor lain seperti perubahan perilaku, lingkungan, atau paparan tertentu.',
        'Karena itu, setiap hasil deskriptif perlu disertai informasi tentang sumber data, periode pengamatan, definisi kasus, jumlah populasi, dan keterbatasan yang mungkin memengaruhi hasil.',
      ],
      points: [
        'Data hilang: informasi yang tidak berhasil dikumpulkan.',
        'Kesalahan pencatatan: informasi yang dimasukkan tidak sesuai keadaan sebenarnya.',
        'Bias pemeriksaan: perbedaan jumlah kasus yang ditemukan akibat perbedaan pemeriksaan.',
        'Perbandingan tidak adil: membandingkan jumlah kasus tanpa memperhatikan ukuran populasi.',
        'Kesimpulan berlebihan: menganggap pola sebagai bukti penyebab.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1200&q=80',
        alt: 'Seseorang memeriksa dokumen dan data penelitian',
        caption:
          'Data perlu diperiksa kualitasnya sebelum digunakan untuk membuat kesimpulan.',
        position: 'middle',
      },
    },
  ],

  example:
    'Sebuah puskesmas mencatat peningkatan kasus diare di tiga desa selama bulan Januari. Tim kesehatan mulai menggambarkan masalah tersebut. Pertama, mereka mengelompokkan pasien berdasarkan usia untuk mengetahui siapa yang terdampak. Kedua, mereka membuat peta untuk melihat desa dengan jumlah kasus terbanyak. Ketiga, mereka membuat grafik mingguan untuk mengetahui kapan kasus mulai meningkat. Hasilnya menunjukkan bahwa sebagian besar kasus terjadi pada anak-anak, terkonsentrasi di Desa A, dan meningkat setelah minggu kedua Januari. Tim kemudian membuat dugaan bahwa ada faktor lingkungan atau sumber makanan dan air yang mungkin berkaitan dengan kejadian tersebut. Dugaan itu perlu diperiksa lebih lanjut sebelum menyimpulkan penyebabnya. Inilah contoh penggunaan epidemiologi deskriptif: menggambarkan masalah, menemukan pola, dan membentuk hipotesis untuk penyelidikan berikutnya.',

  takeaways: [
    'Epidemiologi deskriptif menggambarkan masalah kesehatan dalam populasi.',
    'Kerangka utama yang digunakan adalah orang (person), tempat (place), dan waktu (time).',
    'Jumlah kasus perlu dibaca bersama jumlah populasi agar perbandingan lebih bermakna.',
    'Tabel, grafik, peta, dan kurva epidemi membantu menyajikan data.',
    'Epidemic curve menggambarkan jumlah kasus berdasarkan waktu mulai gejala.',
    'Pola yang ditemukan dapat membantu membuat hipotesis untuk penelitian selanjutnya.',
    'Pola atau asosiasi belum otomatis membuktikan hubungan sebab-akibat.',
    'Kualitas data dan keterbatasan penelitian harus selalu dipertimbangkan.',
  ],

  quiz: {
    question:
      'Sebuah puskesmas menemukan 40 kasus diare di Desa A dan 20 kasus di Desa B. Desa A memiliki 800 penduduk, sedangkan Desa B memiliki 200 penduduk. Kesimpulan awal mana yang paling tepat jika hanya membandingkan proporsi penduduk yang mengalami diare?',
    options: [
      'Desa A memiliki proporsi kasus lebih tinggi karena jumlah kasusnya lebih banyak.',
      'Desa B memiliki proporsi kasus lebih tinggi karena 20 dari 200 penduduk adalah 10%, sedangkan Desa A 40 dari 800 adalah 5%.',
      'Kedua desa memiliki proporsi kasus yang sama.',
      'Jumlah kasus tidak dapat digunakan untuk membuat perhitungan apa pun.',
    ],
    answer:
      'Desa B memiliki proporsi kasus lebih tinggi karena 20 dari 200 penduduk adalah 10%, sedangkan Desa A 40 dari 800 adalah 5%.',
    explanation:
      'Proporsi Desa A adalah 40 ÷ 800 × 100 = 5%. Proporsi Desa B adalah 20 ÷ 200 × 100 = 10%. Jadi, meskipun Desa A memiliki jumlah kasus lebih banyak, bagian penduduk yang mengalami diare lebih besar di Desa B. Perhitungan ini merupakan proporsi sederhana, bukan ukuran insidensi yang memperhitungkan waktu atau orang-waktu.',
  },

  glossary: [
    {
      term: 'Epidemiologi deskriptif',
      definition:
        'Pendekatan epidemiologi yang menggambarkan distribusi masalah kesehatan berdasarkan orang, tempat, dan waktu.',
    },
    {
      term: 'Person (Orang)',
      definition:
        'Karakteristik orang yang mengalami masalah kesehatan, seperti usia, jenis kelamin, pekerjaan, dan perilaku.',
    },
    {
      term: 'Place (Tempat)',
      definition:
        'Lokasi terjadinya masalah kesehatan, seperti rumah, sekolah, desa, atau wilayah tertentu.',
    },
    {
      term: 'Time (Waktu)',
      definition:
        'Periode atau waktu ketika masalah kesehatan terjadi dan mengalami perubahan.',
    },
    {
      term: 'Populasi',
      definition:
        'Kelompok orang yang menjadi sasaran atau objek pengamatan dalam penelitian.',
    },
    {
      term: 'Kasus (Case)',
      definition:
        'Orang yang memenuhi kriteria atau definisi tertentu untuk dikategorikan mengalami masalah kesehatan yang sedang diteliti.',
    },
    {
      term: 'Denominator',
      definition:
        'Angka penyebut yang menunjukkan jumlah populasi atau kelompok yang menjadi dasar perhitungan.',
    },
    {
      term: 'Proporsi',
      definition:
        'Bagian dari keseluruhan kelompok yang memiliki karakteristik tertentu, biasanya dinyatakan dalam persentase.',
    },
    {
      term: 'Klaster (Cluster)',
      definition:
        'Pengelompokan kasus atau kejadian kesehatan pada lokasi atau periode tertentu yang tampak lebih banyak daripada yang diperkirakan.',
    },
    {
      term: 'Tren (Trend)',
      definition:
        'Pola perubahan suatu masalah kesehatan dari waktu ke waktu.',
    },
    {
      term: 'Pola musiman (Seasonal Pattern)',
      definition:
        'Perubahan kejadian kesehatan yang cenderung berulang pada musim atau periode tertentu.',
    },
    {
      term: 'Kurva epidemi (Epidemic Curve)',
      definition:
        'Grafik batang yang menunjukkan jumlah kasus berdasarkan waktu mulai munculnya gejala.',
    },
    {
      term: 'Hipotesis',
      definition:
        'Dugaan atau penjelasan sementara yang dibuat berdasarkan pengamatan dan masih perlu diuji.',
    },
    {
      term: 'Bias',
      definition:
        'Kesalahan sistematis dalam pengumpulan, pengukuran, atau analisis data yang dapat memengaruhi hasil penelitian.',
    },
    {
      term: 'Surveilans',
      definition:
        'Pengumpulan, analisis, interpretasi, dan penggunaan data kesehatan secara berkelanjutan untuk tindakan kesehatan masyarakat.',
    },
  ],
}

export default lesson
