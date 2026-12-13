
import type { StudyLesson } from '../lessonTypes'

const lesson: StudyLesson = {
  topic: 'Pengantar Epidemiologi',
  englishTitle: 'Introduction to Epidemiology',

  introduction:
    'Epidemiologi adalah ilmu yang mempelajari masalah kesehatan pada sekelompok manusia. Ilmu ini membantu kita memahami siapa yang mengalami masalah kesehatan, di mana dan kapan masalah itu terjadi, seberapa sering terjadi, serta faktor apa yang mungkin berperan. Tujuan akhirnya adalah menggunakan informasi tersebut untuk mencegah penyakit, melindungi masyarakat, dan meningkatkan kesehatan bersama. Jadi, epidemiologi bukan hanya mempelajari orang yang sakit, tetapi juga mencari cara agar lebih banyak orang tidak jatuh sakit.',

  objectives: [
    'Menjelaskan pengertian, ruang lingkup, dan tujuan epidemiologi.',
    'Membedakan pendekatan kesehatan pada individu dan populasi.',
    'Memahami konsep distribusi, frekuensi, dan determinan masalah kesehatan.',
    'Menjelaskan pendekatan orang, tempat, dan waktu dalam epidemiologi.',
    'Membedakan epidemiologi deskriptif dan analitik.',
    'Memahami bagaimana data epidemiologi digunakan untuk pencegahan dan pengendalian penyakit.',
  ],

  analogy:
    'Bayangkan epidemiolog seperti detektif kesehatan masyarakat. Ketika banyak siswa di sebuah sekolah mengalami sakit perut, detektif tidak langsung menuduh satu makanan sebagai penyebabnya. Ia mengumpulkan petunjuk: siapa saja yang sakit, kelas mana yang paling banyak mengalami kejadian, kapan gejala mulai muncul, dan makanan atau minuman apa yang dikonsumsi bersama. Setelah itu, ia membandingkan informasi untuk mencari kemungkinan penyebab. Tujuannya bukan sekadar menemukan siapa yang sakit, tetapi mencegah kejadian serupa terulang.',

  map: [
    'Memahami masalah kesehatan',
    'Mengumpulkan data populasi',
    'Melihat pola orang, tempat, dan waktu',
    'Mencari faktor yang mungkin berperan',
    'Menentukan tindakan pencegahan',
    'Mengevaluasi hasil tindakan',
  ],

  sections: [
    {
      title: '1. Apa itu epidemiologi?',
      paragraphs: [
        'Secara sederhana, epidemiologi adalah ilmu yang mempelajari bagaimana masalah kesehatan terjadi dan tersebar dalam suatu kelompok manusia. Kelompok tersebut disebut populasi. Populasi bisa berupa siswa di sebuah sekolah, penduduk sebuah desa, ibu hamil di suatu wilayah, lansia di sebuah kota, atau penduduk suatu negara.',
        'Dalam epidemiologi, masalah kesehatan tidak hanya berarti penyakit menular seperti influenza, demam berdarah, atau diare. Epidemiologi juga mempelajari penyakit tidak menular seperti diabetes, hipertensi, penyakit jantung, serta masalah lain seperti kecelakaan, kekurangan gizi, kebiasaan merokok, dan kesehatan ibu serta anak.',
        'Definisi epidemiologi memiliki beberapa bagian penting. Pertama, epidemiologi mempelajari distribusi, yaitu bagaimana suatu masalah kesehatan tersebar. Kedua, epidemiologi mempelajari determinan, yaitu faktor yang mungkin memengaruhi atau berkaitan dengan masalah kesehatan. Ketiga, hasil penelitian tersebut digunakan untuk mengendalikan dan mencegah masalah kesehatan.',
        'Contohnya, jika sebuah desa memiliki banyak kasus demam berdarah, epidemiolog tidak hanya menghitung jumlah orang yang sakit. Mereka juga mempelajari lokasi tempat tinggal, usia orang yang terkena, waktu munculnya kasus, serta kemungkinan faktor lingkungan seperti tempat berkembang biaknya nyamuk.',
      ],
      points: [
        'Epidemiologi mempelajari kesehatan pada kelompok manusia atau populasi.',
        'Masalah yang diteliti mencakup penyakit menular, penyakit tidak menular, cedera, dan perilaku kesehatan.',
        'Tujuan akhirnya adalah menggunakan pengetahuan untuk mencegah dan mengendalikan masalah kesehatan.',
      ],
      image: {
        src: 'https://epidemiology.sph.brown.edu/sites/default/files/styles/wide_xlrg/public/2022-01/epi-research.png?h=1ffd85a4&itok=uNX7xsk1',
        alt: 'Ilustrasi peneliti epidemiologi mengamati mikroorganisme dan grafik kesehatan',
        caption:
          'Epidemiologi menggabungkan pengamatan, penelitian, dan analisis data untuk memahami masalah kesehatan.',
        position: 'middle',
      },
    },

    {
      title: '2. Mengapa epidemiologi mempelajari populasi?',
      paragraphs: [
        'Ketika seseorang sakit, dokter biasanya berfokus pada kondisi orang tersebut. Dokter akan menanyakan gejala, melakukan pemeriksaan, menentukan diagnosis, dan memberikan pengobatan. Pendekatan ini disebut pendekatan klinis.',
        'Epidemiologi memiliki sudut pandang yang lebih luas. Epidemiolog melihat sekelompok orang untuk memahami berapa banyak yang mengalami masalah kesehatan, kelompok mana yang lebih sering terdampak, dan faktor apa yang mungkin berkaitan dengan kejadian tersebut.',
        'Bayangkan seorang siswa mengalami diare. Dokter akan berfokus membantu siswa tersebut pulih. Namun, jika 30 siswa di sekolah yang sama mengalami diare dalam waktu berdekatan, sekolah dan petugas kesehatan perlu mencari tahu apakah ada sumber makanan atau air yang digunakan bersama.',
        'Kedua pendekatan ini saling melengkapi. Pengobatan membantu individu yang sudah sakit, sedangkan epidemiologi membantu menemukan pola dan merancang pencegahan agar lebih sedikit orang yang sakit.',
        'Penting untuk diingat bahwa hasil penelitian pada kelompok tidak selalu berlaku sama untuk setiap orang. Misalnya, suatu penelitian menemukan bahwa kelompok dengan kebiasaan tertentu lebih sering mengalami penyakit. Hal itu tidak berarti setiap orang dalam kelompok tersebut pasti akan sakit.',
      ],
      points: [
        'Pendekatan klinis: memahami dan menangani kondisi seorang pasien.',
        'Pendekatan epidemiologi: memahami pola kesehatan dalam suatu populasi.',
        'Keduanya saling melengkapi dalam meningkatkan kesehatan masyarakat.',
      ],
      image: {
        src: 'https://www.cdc.gov/training-publichealth101/media/images/croppedGettyImages1248569530.jpg',
        alt: 'Visualisasi pemantauan masalah kesehatan menggunakan peta dan data',
        caption:
          'Data dari banyak orang membantu petugas kesehatan melihat pola masalah kesehatan dalam suatu wilayah.',
        position: 'middle',
      },
    },

    {
      title: '3. Distribusi: siapa, di mana, dan kapan?',
      paragraphs: [
        'Distribusi adalah pola penyebaran suatu masalah kesehatan dalam populasi. Untuk memahami distribusi, epidemiolog biasanya menggunakan tiga pertanyaan utama: siapa yang terdampak, di mana kejadian berlangsung, dan kapan kejadian terjadi. Ketiga pertanyaan ini dikenal sebagai orang, tempat, dan waktu (person, place, and time).',
        'Orang (person) berarti karakteristik orang yang mengalami masalah kesehatan. Contohnya adalah usia, jenis kelamin, pekerjaan, pendidikan, kebiasaan, dan kondisi sosial ekonomi. Misalnya, apakah kasus penyakit lebih banyak ditemukan pada anak-anak, orang dewasa, atau lansia?',
        'Tempat (place) menunjukkan lokasi terjadinya masalah kesehatan. Contohnya adalah rumah, sekolah, tempat kerja, desa, kota, atau wilayah tertentu. Jika kasus diare lebih banyak ditemukan di satu desa dibandingkan desa lain, lokasi tersebut perlu diperiksa lebih lanjut.',
        'Waktu (time) menunjukkan kapan masalah kesehatan terjadi dan bagaimana perubahannya. Contohnya adalah peningkatan kasus saat musim hujan, pada hari tertentu, atau dalam periode tertentu. Pola waktu dapat membantu petugas memahami apakah masalah kesehatan sedang meningkat, menurun, atau berulang.',
        'Ketiga informasi tersebut membantu epidemiolog membuat gambaran awal. Namun, menemukan pola belum berarti kita sudah mengetahui penyebabnya. Pola tersebut merupakan petunjuk yang perlu diteliti lebih lanjut.',
      ],
      points: [
        'Orang: siapa yang mengalami masalah kesehatan?',
        'Tempat: di mana masalah kesehatan terjadi?',
        'Waktu: kapan masalah kesehatan terjadi?',
        'Ketiganya membantu menggambarkan pola sebelum mencari kemungkinan penyebab.',
      ],
      image: {
        src: 'https://www.cdc.gov/training-publichealth101/media/images/croppedGettyImages1248569530.jpg',
        alt: 'Peta dan tampilan data untuk memantau kejadian kesehatan',
        caption:
          'Peta membantu menunjukkan lokasi kejadian, sedangkan data waktu dan karakteristik orang melengkapi gambaran masalah.',
        position: 'middle',
      },
    },

    {
      title: '4. Frekuensi: seberapa sering masalah kesehatan terjadi?',
      paragraphs: [
        'Selain mengetahui pola penyebaran, epidemiolog perlu mengetahui seberapa sering masalah kesehatan terjadi. Hal ini disebut frekuensi. Frekuensi tidak hanya menghitung jumlah orang yang sakit, tetapi juga mempertimbangkan jumlah seluruh orang dalam kelompok yang sedang dipelajari.',
        'Misalnya, Sekolah A memiliki 30 siswa yang mengalami diare dari 300 siswa. Sekolah B memiliki 20 siswa yang mengalami diare dari 100 siswa. Jika hanya melihat jumlah kasus, Sekolah A memiliki lebih banyak siswa yang sakit.',
        'Namun, jika dibandingkan dengan jumlah seluruh siswa, Sekolah A memiliki 30 dari 300 siswa atau 10%. Sekolah B memiliki 20 dari 100 siswa atau 20%. Artinya, proporsi siswa yang mengalami diare lebih besar di Sekolah B, meskipun jumlah kasusnya lebih sedikit.',
        'Contoh ini menunjukkan mengapa kita tidak boleh hanya membandingkan jumlah kasus. Kita juga perlu mengetahui jumlah orang yang berisiko atau menjadi dasar perbandingan. Dalam epidemiologi, jumlah pembanding ini disebut denominator atau penyebut.',
        'Ukuran frekuensi seperti proporsi, prevalensi, dan insidensi akan dipelajari lebih mendalam pada materi epidemiologi berikutnya.',
      ],
      points: [
        'Jumlah kasus: berapa orang yang mengalami masalah kesehatan.',
        'Denominator: jumlah populasi yang menjadi dasar perhitungan.',
        'Proporsi: bagian dari keseluruhan kelompok yang memiliki karakteristik tertentu.',
        'Perbandingan harus mempertimbangkan ukuran populasi, bukan hanya jumlah kasus.',
      ],
      image: {
        src: 'https://epidemiology.sph.brown.edu/sites/default/files/styles/wide_xlrg/public/2022-01/epi-research.png?h=1ffd85a4&itok=uNX7xsk1',
        alt: 'Peneliti menganalisis grafik dan data kesehatan',
        caption:
          'Grafik dan perhitungan membantu membandingkan frekuensi masalah kesehatan antar kelompok.',
        position: 'middle',
      },
    },

    {
      title: '5. Determinan: faktor apa yang berkaitan dengan kesehatan?',
      paragraphs: [
        'Determinan adalah faktor yang dapat memengaruhi atau berkaitan dengan kondisi kesehatan seseorang maupun kelompok. Faktor tersebut dapat berasal dari tubuh, kebiasaan, lingkungan, kondisi sosial, atau akses terhadap pelayanan kesehatan.',
        'Contohnya, risiko diare dapat berkaitan dengan air yang tercemar, kebersihan tangan, pengolahan makanan, dan kondisi sanitasi. Risiko diabetes tipe 2 dapat berkaitan dengan faktor genetik, pola makan, aktivitas fisik, usia, dan berbagai faktor lainnya.',
        'Determinan tidak selalu berupa satu penyebab tunggal. Sering kali beberapa faktor saling berhubungan. Misalnya, seseorang mungkin kesulitan mendapatkan makanan sehat karena harga pangan tinggi, pendapatan terbatas, atau tidak tersedia toko yang menjual bahan makanan segar di dekat tempat tinggalnya.',
        'Karena itu, epidemiologi tidak cukup hanya menyalahkan kebiasaan individu. Kita juga perlu memahami lingkungan dan keadaan sosial yang memengaruhi pilihan serta kesempatan seseorang untuk hidup sehat.',
        'Ketika menemukan suatu faktor yang berkaitan dengan penyakit, peneliti perlu melakukan penelitian lebih lanjut untuk mengetahui apakah hubungan tersebut benar-benar menunjukkan sebab-akibat. Hubungan atau asosiasi belum otomatis membuktikan penyebab.',
      ],
      points: [
        'Biologis: usia, faktor genetik, dan kondisi tubuh.',
        'Perilaku: pola makan, aktivitas fisik, dan kebiasaan merokok.',
        'Lingkungan: kualitas air, udara, perumahan, dan sanitasi.',
        'Sosial-ekonomi: pendidikan, pendapatan, pekerjaan, dan akses pangan.',
        'Pelayanan kesehatan: ketersediaan dan kemudahan memperoleh layanan.',
      ],
      image: {
        src: 'https://www.cdc.gov/training-publichealth101/media/images/croppedGettyImages1248569530.jpg',
        alt: 'Tampilan visual data dan pemantauan kesehatan masyarakat',
        caption:
          'Masalah kesehatan dapat dipengaruhi oleh banyak faktor yang saling berhubungan.',
        position: 'middle',
      },
    },

    {
      title: '6. Epidemiologi deskriptif dan analitik',
      paragraphs: [
        'Epidemiologi memiliki beberapa pendekatan penelitian. Dua pendekatan dasar yang penting untuk dipahami adalah epidemiologi deskriptif dan epidemiologi analitik.',
        'Epidemiologi deskriptif bertujuan menggambarkan masalah kesehatan. Peneliti mengumpulkan informasi tentang siapa yang terdampak, di mana kejadian berlangsung, dan kapan masalah terjadi. Hasilnya dapat disajikan dalam bentuk tabel, grafik, peta, atau laporan.',
        'Epidemiologi analitik melangkah lebih jauh. Peneliti mencoba mengetahui apakah suatu faktor berkaitan dengan masalah kesehatan dengan membandingkan kelompok yang memiliki paparan berbeda.',
        'Contohnya, setelah menemukan banyak siswa mengalami diare, peneliti dapat membandingkan siswa yang minum dari sumber air tertentu dengan siswa yang tidak menggunakan sumber air tersebut. Perbandingan ini membantu menilai apakah penggunaan sumber air tersebut berkaitan dengan kejadian diare.',
        'Hasil penelitian analitik dapat memberikan bukti tentang kemungkinan faktor risiko, tetapi kesimpulannya tetap harus mempertimbangkan kualitas data, cara penelitian dilakukan, faktor lain yang mungkin memengaruhi hasil, dan kemungkinan kesalahan pengukuran.',
      ],
      points: [
        'Deskriptif: menggambarkan siapa, di mana, dan kapan.',
        'Analitik: menguji hubungan antara paparan dan hasil kesehatan.',
        'Deskriptif membantu menemukan petunjuk; analitik membantu menguji dugaan.',
      ],
      image: {
        src: 'https://epidemiology.sph.brown.edu/sites/default/files/styles/wide_xlrg/public/2022-01/epi-research.png?h=1ffd85a4&itok=uNX7xsk1',
        alt: 'Ilustrasi analisis penelitian epidemiologi',
        caption:
          'Peneliti menggunakan data dan perbandingan untuk menguji dugaan tentang faktor yang berkaitan dengan penyakit.',
        position: 'middle',
      },
    },

    {
      title: '7. Bagaimana epidemiologi digunakan untuk mencegah penyakit?',
      paragraphs: [
        'Epidemiologi tidak berhenti pada pengumpulan data. Informasi yang diperoleh perlu digunakan untuk menentukan tindakan yang dapat melindungi kesehatan masyarakat.',
        'Pertama, petugas kesehatan mengidentifikasi dan memantau masalah kesehatan. Kedua, mereka mengumpulkan serta menganalisis data untuk memahami pola kejadian. Ketiga, mereka menyelidiki kemungkinan faktor yang berperan. Setelah memiliki informasi yang cukup, mereka dapat merancang tindakan pencegahan yang sesuai.',
        'Contohnya, jika suatu wilayah mengalami peningkatan kasus demam berdarah, petugas dapat memetakan lokasi kasus, melakukan pemeriksaan lingkungan, mengajak masyarakat menghilangkan tempat berkembang biak nyamuk, dan memberikan edukasi pencegahan.',
        'Setelah tindakan dilakukan, data perlu diperiksa kembali. Apakah jumlah kasus menurun? Apakah masyarakat menjalankan langkah pencegahan? Apakah program menjangkau kelompok yang membutuhkan? Proses ini disebut evaluasi.',
        'Dengan demikian, epidemiologi membantu menghubungkan penelitian dengan tindakan nyata. Data digunakan untuk mengambil keputusan yang lebih tepat, bukan hanya untuk menghasilkan angka atau laporan.',
      ],
      points: [
        'Identifikasi: menemukan masalah kesehatan.',
        'Pengumpulan data: mengumpulkan informasi yang relevan.',
        'Analisis: memahami pola dan faktor yang mungkin berperan.',
        'Tindakan: melakukan pencegahan atau pengendalian.',
        'Evaluasi: menilai apakah tindakan memberikan hasil yang diharapkan.',
      ],
      image: {
        src: 'https://www.cdc.gov/training-publichealth101/media/images/croppedGettyImages1248569530.jpg',
        alt: 'Pemantauan data kesehatan masyarakat',
        caption:
          'Data kesehatan membantu petugas menentukan tindakan dan memantau perubahan setelah program pencegahan dilakukan.',
        position: 'middle',
      },
    },

    {
      title: '8. Data epidemiologi harus digunakan secara bertanggung jawab',
      paragraphs: [
        'Data kesehatan berkaitan dengan kehidupan dan privasi manusia. Karena itu, penelitian epidemiologi harus dilakukan secara etis. Informasi pribadi perlu dilindungi dan hanya digunakan sesuai tujuan yang telah ditetapkan.',
        'Peneliti juga harus mengumpulkan data dengan cara yang tepat, menjelaskan keterbatasan penelitian, dan menghindari kesimpulan yang melebihi bukti. Data yang tidak lengkap atau tidak akurat dapat menghasilkan kesimpulan yang keliru.',
        'Contohnya, jika jumlah kasus penyakit meningkat, peningkatan tersebut belum tentu berarti penyakit menyebar lebih cepat. Bisa jadi pemeriksaan menjadi lebih banyak sehingga lebih banyak kasus berhasil ditemukan.',
        'Peneliti juga perlu menghindari pemberian label negatif kepada kelompok tertentu. Perbedaan risiko kesehatan dapat dipengaruhi oleh banyak hal, termasuk lingkungan, akses pelayanan kesehatan, dan keadaan sosial ekonomi.',
      ],
      points: [
        'Lindungi identitas dan privasi orang yang menjadi sumber data.',
        'Gunakan metode pengumpulan data yang sesuai.',
        'Jelaskan keterbatasan hasil penelitian.',
        'Hindari menyalahkan atau memberi stigma kepada kelompok masyarakat.',
      ],
      image: {
        src: 'https://www.cdc.gov/training-publichealth101/media/images/croppedGettyImages1248569530.jpg',
        alt: 'Pemantauan dan pengolahan informasi kesehatan',
        caption:
          'Penggunaan data kesehatan harus memperhatikan ketepatan informasi, etika, dan privasi masyarakat.',
        position: 'middle',
      },
    },
  ],

  example:
    'Sebuah puskesmas menemukan bahwa jumlah kasus diare meningkat di beberapa desa setelah hujan lebat. Tim kesehatan mulai menyelidiki masalah tersebut. Mereka mencatat siapa yang sakit, usia pasien, tempat tinggal, dan kapan gejala mulai muncul. Selanjutnya, mereka memeriksa sumber air yang digunakan warga, kebiasaan mencuci tangan, serta cara menyimpan dan mengolah makanan. Jika ditemukan bahwa warga yang menggunakan sumber air tertentu lebih sering mengalami diare, tim dapat menyelidiki kualitas air tersebut lebih lanjut. Setelah itu, puskesmas dapat bekerja sama dengan masyarakat untuk menyediakan air yang aman dan memperbaiki kebersihan lingkungan. Contoh ini menunjukkan bahwa epidemiologi membantu menemukan pola, menguji dugaan, dan menentukan tindakan pencegahan. Hujan lebat merupakan petunjuk waktu terjadinya masalah, tetapi belum tentu merupakan penyebab langsung diare.',

  takeaways: [
    'Epidemiologi adalah ilmu yang mempelajari distribusi dan determinan masalah kesehatan dalam populasi serta menggunakan hasilnya untuk mengendalikan masalah kesehatan.',
    'Pendekatan klinis berfokus pada individu, sedangkan epidemiologi berfokus pada pola kesehatan dalam populasi.',
    'Orang, tempat, dan waktu membantu menggambarkan bagaimana masalah kesehatan tersebar.',
    'Frekuensi harus dipahami dengan mempertimbangkan jumlah kasus dan ukuran populasi.',
    'Determinan adalah faktor yang dapat memengaruhi atau berkaitan dengan kondisi kesehatan.',
    'Epidemiologi deskriptif menggambarkan masalah, sedangkan epidemiologi analitik menguji hubungan antar faktor.',
    'Hubungan antara dua hal belum tentu membuktikan bahwa salah satunya menyebabkan yang lain.',
    'Informasi epidemiologi digunakan untuk merancang, menjalankan, dan mengevaluasi tindakan pencegahan.',
  ],

  quiz: {
    question:
      'Sebuah puskesmas menemukan bahwa kasus diare lebih banyak terjadi di Desa A dibandingkan Desa B. Tim kemudian memeriksa sumber air, kebiasaan makan, dan sanitasi warga. Kegiatan tersebut paling menggambarkan tujuan epidemiologi yang mana?',
    options: [
      'Hanya mengobati pasien yang mengalami diare.',
      'Mempelajari pola masalah kesehatan dan mencari faktor yang mungkin berperan dalam populasi.',
      'Menentukan diagnosis setiap warga tanpa pemeriksaan.',
      'Membuktikan bahwa semua penyakit disebabkan oleh lingkungan.',
    ],
    answer:
      'Mempelajari pola masalah kesehatan dan mencari faktor yang mungkin berperan dalam populasi.',
    explanation:
      'Epidemiologi mempelajari pola masalah kesehatan dalam populasi dan menyelidiki faktor yang mungkin berkaitan dengannya. Hasilnya dapat digunakan untuk menentukan langkah pencegahan. Namun, faktor yang ditemukan masih perlu dinilai lebih lanjut sebelum disimpulkan sebagai penyebab.',
  },

  glossary: [
    {
      term: 'Epidemiologi',
      definition:
        'Ilmu yang mempelajari distribusi dan determinan masalah kesehatan dalam populasi serta penerapan hasilnya untuk mengendalikan masalah kesehatan.',
    },
    {
      term: 'Populasi',
      definition:
        'Kelompok orang yang menjadi sasaran atau objek suatu penelitian, misalnya penduduk desa, siswa sekolah, atau lansia.',
    },
    {
      term: 'Distribusi',
      definition:
        'Pola penyebaran masalah kesehatan berdasarkan orang, tempat, dan waktu.',
    },
    {
      term: 'Determinan',
      definition:
        'Faktor yang dapat memengaruhi atau berkaitan dengan kondisi kesehatan.',
    },
    {
      term: 'Frekuensi',
      definition:
        'Seberapa sering suatu masalah kesehatan terjadi dalam kelompok tertentu.',
    },
    {
      term: 'Denominator',
      definition:
        'Angka penyebut yang menunjukkan jumlah populasi atau kelompok yang menjadi dasar suatu perhitungan.',
    },
    {
      term: 'Epidemiologi deskriptif',
      definition:
        'Pendekatan yang menggambarkan masalah kesehatan berdasarkan orang, tempat, dan waktu.',
    },
    {
      term: 'Epidemiologi analitik',
      definition:
        'Pendekatan yang menguji hubungan antara paparan atau faktor tertentu dengan hasil kesehatan.',
    },
    {
      term: 'Paparan (Exposure)',
      definition:
        'Kontak atau keadaan yang dialami seseorang dan sedang diteliti hubungannya dengan hasil kesehatan, misalnya paparan asap rokok atau air yang tercemar.',
    },
    {
      term: 'Asosiasi',
      definition:
        'Hubungan atau keterkaitan antara dua hal. Asosiasi belum tentu menunjukkan hubungan sebab-akibat.',
    },
    {
      term: 'Pencegahan',
      definition:
        'Tindakan yang dilakukan untuk mengurangi risiko terjadinya penyakit atau dampaknya.',
    },
    {
      term: 'Evaluasi',
      definition:
        'Proses menilai apakah suatu program atau tindakan berjalan sesuai tujuan dan memberikan hasil yang diharapkan.',
    },
  ],
}

export default lesson
