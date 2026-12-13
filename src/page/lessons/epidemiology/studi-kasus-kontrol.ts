
import type { StudyLesson } from '../lessonTypes'

const lesson: StudyLesson = {
  topic: 'Studi Kasus-Kontrol',
  englishTitle: 'Case-control Study',

  introduction:
    'Studi kasus-kontrol (case-control study) adalah desain penelitian observasional analitik yang memilih peserta berdasarkan status hasil (outcome). Kelompok kasus terdiri dari orang yang mengalami kondisi yang diteliti, sedangkan kelompok kontrol terdiri dari orang yang tidak mengalami kondisi tersebut. Setelah kedua kelompok dipilih, peneliti membandingkan riwayat paparan (exposure) mereka sebelumnya. Desain ini sangat berguna untuk meneliti penyakit langka atau kondisi dengan masa laten panjang. Namun, validitas hasil sangat bergantung pada definisi kasus, pemilihan kontrol dari populasi sumber yang tepat, pengukuran paparan, dan pengendalian bias.',

  objectives: [
    'Menjelaskan pengertian dan karakteristik studi kasus-kontrol.',
    'Membedakan studi kasus-kontrol dari studi kohort dan potong lintang.',
    'Memahami cara memilih kasus dan kontrol yang tepat.',
    'Menjelaskan konsep Odds Ratio (OR) dan cara menghitungnya.',
    'Membedakan odds, risiko, Risk Ratio, dan Odds Ratio.',
    'Mengenali bias seleksi, bias ingatan, dan bias informasi.',
    'Memahami kelebihan, keterbatasan, dan penerapan desain kasus-kontrol dalam penelitian gizi dan kesehatan.',
  ],

  analogy:
    'Bayangkan seorang detektif sedang menyelidiki mengapa beberapa orang mengalami keracunan makanan setelah sebuah acara. Detektif membagi peserta menjadi dua kelompok: orang yang mengalami keracunan (kasus) dan orang yang tidak mengalaminya (kontrol). Setelah itu, ia menelusuri makanan yang dikonsumsi kedua kelompok sebelum kejadian. Jika makanan tertentu jauh lebih sering dikonsumsi oleh kelompok kasus, makanan tersebut dapat menjadi kandidat paparan yang berhubungan dengan keracunan. Namun, kesimpulannya bergantung pada apakah kelompok kontrol benar-benar mewakili peserta yang berpotensi menjadi kasus.',

  map: [
    'Tentukan penyakit atau hasil yang diteliti',
    'Pilih kelompok kasus',
    'Pilih kontrol dari populasi sumber yang sama',
    'Telusuri paparan sebelum hasil terjadi',
    'Bandingkan odds paparan',
    'Hitung Odds Ratio dan interval kepercayaan',
    'Evaluasi bias dan interpretasikan hasil',
  ],

  sections: [
    {
      title: '1. Apa Itu Studi Kasus-Kontrol?',
      paragraphs: [
        'Studi kasus-kontrol adalah penelitian observasional yang dimulai dengan mengidentifikasi orang berdasarkan apakah mereka mengalami hasil atau penyakit tertentu.',
        'Peneliti membentuk dua kelompok. Kelompok pertama disebut kasus (cases), yaitu peserta yang mengalami kondisi yang diteliti. Kelompok kedua disebut kontrol (controls), yaitu peserta yang tidak mengalami kondisi tersebut.',
        'Setelah kedua kelompok dipilih, peneliti mencari informasi mengenai paparan yang mungkin terjadi sebelum penyakit atau hasil muncul.',
        'Contohnya, peneliti ingin mengetahui apakah konsumsi makanan tertentu berhubungan dengan kanker lambung. Peneliti memilih orang yang telah didiagnosis kanker lambung sebagai kasus dan orang tanpa kanker lambung sebagai kontrol. Kemudian, riwayat konsumsi makanan kedua kelompok dibandingkan.',
        'Karena pemilihan peserta dimulai dari status outcome, desain ini sering digambarkan sebagai penelitian yang bergerak dari outcome menuju riwayat exposure.',
      ],
      points: [
        'Kasus: mengalami penyakit atau hasil yang diteliti.',
        'Kontrol: tidak mengalami penyakit atau hasil yang diteliti.',
        'Exposure: paparan sebelumnya yang ingin dibandingkan.',
        'Desain: observasional analitik dan umumnya bersifat retrospektif dalam pengumpulan riwayat paparan.',
      ],
    },
    {
      title: '2. Bagaimana Alur Penelitian Kasus-Kontrol?',
      paragraphs: [
        'Langkah pertama adalah menentukan outcome atau penyakit yang ingin diteliti. Definisi kasus harus jelas agar semua peserta yang dikategorikan sebagai kasus memenuhi kriteria yang sama.',
        'Langkah kedua adalah memilih kelompok kasus. Peserta dapat berasal dari rumah sakit, klinik, registri penyakit, atau sumber lain sesuai dengan populasi penelitian.',
        'Langkah ketiga adalah memilih kelompok kontrol dari populasi sumber yang sama. Kontrol harus menggambarkan distribusi paparan pada populasi yang menghasilkan kasus.',
        'Langkah keempat adalah mengumpulkan informasi tentang paparan sebelum terjadinya outcome. Informasi dapat diperoleh melalui wawancara, kuesioner, rekam medis, catatan pekerjaan, atau data yang dikumpulkan sebelum diagnosis.',
        'Langkah terakhir adalah membandingkan paparan antara kasus dan kontrol menggunakan ukuran asosiasi, terutama Odds Ratio (OR).',
      ],
      points: [
        'Tentukan outcome.',
        'Pilih kasus dan kontrol.',
        'Telusuri paparan sebelumnya.',
        'Bandingkan distribusi paparan.',
        'Hitung dan interpretasikan ukuran asosiasi.',
      ],
    },
    {
      title: '3. Memahami Kelompok Kasus (Cases)',
      paragraphs: [
        'Kasus adalah individu yang memenuhi definisi outcome yang sedang diteliti. Definisi ini harus ditetapkan sebelum proses pemilihan peserta dilakukan.',
        'Misalnya, jika penelitian membahas diabetes, peneliti perlu menjelaskan apakah kasus ditentukan berdasarkan diagnosis dokter, hasil pemeriksaan laboratorium, penggunaan obat diabetes, atau kombinasi beberapa kriteria.',
        'Kasus dapat dibedakan menjadi kasus insiden (incident cases) dan kasus prevalen (prevalent cases). Kasus insiden adalah kasus baru yang muncul selama periode tertentu, sedangkan kasus prevalen adalah orang yang sedang mengalami penyakit pada saat pemilihan peserta.',
        'Penggunaan kasus insiden sering lebih sesuai ketika peneliti ingin mempelajari faktor yang berkaitan dengan kemunculan penyakit. Kasus prevalen dapat menimbulkan bias prevalensi-insidensi apabila lama bertahan hidup dengan penyakit berkaitan dengan paparan yang diteliti.',
        'Peneliti juga perlu memperhatikan apakah kasus yang ditemukan benar-benar berasal dari populasi sumber yang ingin diteliti.',
      ],
      points: [
        'Definisi kasus harus konsisten dan dapat diterapkan.',
        'Kasus insiden: kasus baru.',
        'Kasus prevalen: kasus yang sudah ada.',
        'Pemilihan jenis kasus dapat memengaruhi interpretasi hasil.',
      ],
    },
    {
      title: '4. Memahami Kelompok Kontrol (Controls)',
      paragraphs: [
        'Kontrol adalah peserta yang tidak mengalami outcome yang diteliti pada waktu yang relevan. Peran utama kontrol adalah memberikan gambaran mengenai distribusi paparan pada populasi sumber yang menghasilkan kasus.',
        'Prinsip yang sangat penting adalah bahwa kontrol seharusnya merupakan orang-orang yang berpeluang dipilih sebagai kasus jika mereka mengalami outcome tersebut.',
        'Misalnya, peneliti memilih pasien kanker lambung dari sebuah wilayah. Kontrol sebaiknya berasal dari populasi wilayah yang sama dan memenuhi kriteria kelayakan penelitian yang sesuai.',
        'Kontrol dapat dipilih dari komunitas, fasilitas kesehatan, atau sumber lain. Namun, kontrol rumah sakit harus dipilih dengan hati-hati karena alasan seseorang dirawat dapat berkaitan dengan paparan yang sedang diteliti.',
        'Kontrol yang tidak mewakili populasi sumber dapat menghasilkan bias seleksi. Perbedaan paparan antara kasus dan kontrol mungkin berasal dari proses pemilihan peserta, bukan dari hubungan paparan dengan penyakit.',
        'Jumlah kontrol dapat dibuat lebih banyak daripada jumlah kasus, misalnya dua atau empat kontrol untuk setiap kasus. Strategi ini dapat meningkatkan efisiensi statistik dalam kondisi tertentu, tetapi tidak dapat memperbaiki kontrol yang dipilih secara keliru.',
      ],
      points: [
        'Kontrol harus berasal dari populasi sumber yang sesuai.',
        'Kontrol harus berpeluang menjadi kasus jika mengalami outcome.',
        'Sumber kontrol dapat berupa komunitas atau fasilitas kesehatan.',
        'Menambah jumlah kontrol tidak otomatis mengatasi bias seleksi.',
      ],
    },
    {
      title: '5. Memahami Paparan (Exposure) dan Urutan Waktu',
      paragraphs: [
        'Setelah kasus dan kontrol dipilih, peneliti menelusuri riwayat paparan sebelum terjadinya outcome.',
        'Paparan dapat berupa kebiasaan makan, aktivitas fisik, konsumsi alkohol, penggunaan obat, paparan lingkungan, pekerjaan, atau karakteristik lain yang relevan.',
        'Urutan waktu sangat penting. Paparan harus terjadi sebelum outcome jika peneliti ingin menilai apakah paparan tersebut mungkin berperan dalam perkembangan penyakit.',
        'Contohnya, seseorang yang mengalami penyakit mungkin mengubah pola makannya setelah diagnosis. Jika peneliti hanya menanyakan pola makan saat ini, informasi tersebut belum tentu menggambarkan paparan sebelum penyakit muncul.',
        'Karena itu, peneliti perlu menentukan periode paparan yang relevan, misalnya pola konsumsi makanan selama lima tahun sebelum diagnosis.',
        'Informasi paparan dapat dikumpulkan melalui wawancara, rekam medis, kuesioner, atau catatan yang sudah tersedia sebelum penyakit didiagnosis.',
      ],
      points: [
        'Paparan harus didefinisikan secara operasional.',
        'Periode paparan harus sesuai dengan masa perkembangan penyakit.',
        'Usahakan mengukur paparan sebelum outcome terjadi.',
        'Perhatikan kemungkinan perubahan perilaku setelah diagnosis.',
      ],
    },
    {
      title: '6. Cara Menghitung Odds Ratio (OR)',
      paragraphs: [
        'Odds Ratio merupakan ukuran asosiasi yang umum digunakan dalam studi kasus-kontrol. OR membandingkan odds paparan pada kelompok kasus dengan odds paparan pada kelompok kontrol.',
        'Untuk menghitungnya, peneliti dapat membuat tabel kontingensi 2 × 2. Tabel tersebut memisahkan peserta berdasarkan status kasus dan kontrol serta status paparan.',
        'Misalnya, terdapat 100 kasus. Sebanyak 60 kasus memiliki riwayat paparan dan 40 tidak memiliki riwayat paparan. Pada kelompok kontrol yang berjumlah 100 orang, terdapat 30 orang terpapar dan 70 orang tidak terpapar.',
        'Odds paparan pada kasus adalah 60 / 40 = 1,5. Odds paparan pada kontrol adalah 30 / 70 sekitar 0,43.',
        'OR dihitung dengan membandingkan kedua odds tersebut, yaitu 1,5 / 0,43 atau sekitar 3,5.',
        'Dengan rumus silang, hasil yang sama diperoleh dari (a × d) / (b × c). Dalam contoh ini, OR = (60 × 70) / (40 × 30) = 3,5.',
      ],
      points: [
        'Odds paparan pada kasus = a / b.',
        'Odds paparan pada kontrol = c / d.',
        'OR = (a / b) / (c / d).',
        'Rumus silang: OR = (a × d) / (b × c).',
      ],
    },
    {
      title: '7. Membaca dan Menafsirkan Odds Ratio',
      paragraphs: [
        'Nilai OR membantu menunjukkan arah dan kekuatan asosiasi antara paparan dan outcome.',
        'Jika OR = 1, odds paparan pada kasus dan kontrol sama. Tidak ditemukan asosiasi berdasarkan ukuran tersebut.',
        'Jika OR lebih besar dari 1, odds paparan lebih tinggi pada kelompok kasus dibandingkan kelompok kontrol. Hal ini menunjukkan asosiasi positif.',
        'Jika OR lebih kecil dari 1, odds paparan lebih rendah pada kelompok kasus. Hal ini menunjukkan asosiasi negatif atau kemungkinan hubungan protektif, tetapi tidak otomatis membuktikan bahwa paparan melindungi seseorang.',
        'Pada contoh sebelumnya, OR sebesar 3,5 berarti odds paparan pada kasus adalah 3,5 kali odds paparan pada kontrol.',
        'Penting untuk tidak menyatakan bahwa peserta yang terpapar memiliki risiko 3,5 kali lebih tinggi hanya berdasarkan OR. Odds dan risiko adalah dua konsep berbeda. OR dapat mendekati Risk Ratio ketika outcome jarang dan desain serta pemilihan kontrol memenuhi asumsi yang sesuai.',
      ],
      points: [
        'OR = 1: tidak ada asosiasi pada skala odds.',
        'OR > 1: asosiasi positif.',
        'OR < 1: asosiasi negatif.',
        'OR bukan otomatis Risk Ratio.',
        'Asosiasi tidak otomatis membuktikan hubungan sebab-akibat.',
      ],
    },
    {
      title: '8. Memahami Tabel 2 × 2',
      paragraphs: [
        'Tabel 2 × 2 merupakan alat sederhana untuk menyusun data kasus-kontrol sebelum menghitung OR.',
        'Baris menunjukkan status penyakit atau outcome, sedangkan kolom menunjukkan status paparan. Dengan cara ini, peneliti dapat melihat distribusi paparan pada kedua kelompok.',
        'Dalam desain kasus-kontrol konvensional, jumlah kasus dan kontrol ditentukan oleh proses sampling. Karena itu, proporsi kasus dalam sampel tidak menggambarkan prevalensi atau risiko penyakit pada populasi sumber.',
        'Tabel ini membantu menghitung OR, tetapi tidak memberikan insidensi secara langsung.',
      ],
      points: [
        'a: kasus yang terpapar.',
        'b: kasus yang tidak terpapar.',
        'c: kontrol yang terpapar.',
        'd: kontrol yang tidak terpapar.',
        'OR = (a × d) / (b × c).',
      ],
    },
    {
      title: '9. Bias Ingatan (Recall Bias)',
      paragraphs: [
        'Recall bias adalah salah satu bentuk bias informasi yang dapat muncul ketika peserta diminta mengingat paparan di masa lalu.',
        'Orang yang mengalami penyakit mungkin mengingat atau melaporkan paparan masa lalu secara berbeda dibandingkan orang yang tidak mengalami penyakit.',
        'Contohnya, pasien dengan penyakit tertentu mungkin lebih sering mengingat makanan yang mereka konsumsi sebelum sakit dibandingkan kelompok kontrol.',
        'Akibatnya, perbedaan paparan yang ditemukan mungkin sebagian disebabkan oleh perbedaan cara mengingat, bukan perbedaan paparan yang sebenarnya.',
        'Peneliti dapat mengurangi masalah ini dengan menggunakan catatan yang tersedia sebelum diagnosis, kuesioner terstandar, pertanyaan yang netral, serta prosedur pengumpulan data yang sama pada kasus dan kontrol.',
      ],
      points: [
        'Gunakan instrumen pengukuran yang sama.',
        'Hindari pertanyaan yang menggiring jawaban.',
        'Gunakan data atau catatan sebelum diagnosis jika tersedia.',
        'Latih pewawancara untuk menggunakan prosedur yang konsisten.',
      ],
    },
    {
      title: '10. Bias Seleksi dan Bias Informasi',
      paragraphs: [
        'Bias seleksi terjadi ketika proses pemilihan kasus atau kontrol membuat peserta yang masuk ke penelitian berbeda secara sistematis dari populasi sumber yang seharusnya diwakili.',
        'Contohnya, jika kontrol dipilih hanya dari rumah sakit yang banyak menerima pasien dengan penyakit berkaitan dengan paparan tertentu, distribusi paparan pada kontrol mungkin tidak mencerminkan populasi sumber.',
        'Bias informasi terjadi ketika status paparan atau outcome diukur secara tidak akurat atau berbeda antar kelompok.',
        'Contohnya, kasus diwawancarai dengan pertanyaan yang jauh lebih terperinci dibandingkan kontrol sehingga riwayat paparan lebih banyak ditemukan pada kelompok kasus.',
        'Kedua jenis bias dapat mengubah estimasi OR dan menghasilkan kesimpulan yang menyesatkan.',
      ],
      points: [
        'Bias seleksi: masalah pada proses pemilihan atau keberlanjutan peserta.',
        'Bias informasi: masalah pada pengukuran paparan atau outcome.',
        'Keduanya dapat terjadi secara bersamaan.',
      ],
    },
    {
      title: '11. Kelebihan Studi Kasus-Kontrol',
      paragraphs: [
        'Studi kasus-kontrol sangat berguna untuk mempelajari penyakit yang jarang ditemukan. Peneliti dapat mengidentifikasi kasus yang tersedia tanpa harus mengikuti populasi besar dalam waktu lama.',
        'Desain ini juga sesuai untuk penyakit dengan masa laten panjang, yaitu kondisi yang membutuhkan waktu lama sejak paparan sampai penyakit berkembang.',
        'Studi kasus-kontrol dapat mengevaluasi beberapa paparan potensial untuk satu outcome. Misalnya, peneliti dapat mempelajari hubungan pola makan, merokok, aktivitas fisik, dan paparan lingkungan dengan penyakit yang sama.',
        'Dibandingkan studi kohort, desain ini sering lebih cepat dan lebih hemat sumber daya, terutama jika jumlah kasus terbatas.',
      ],
      points: [
        'Efisien untuk penyakit langka.',
        'Berguna untuk penyakit dengan masa laten panjang.',
        'Dapat mengevaluasi beberapa paparan untuk satu outcome.',
        'Sering lebih hemat waktu dan biaya daripada kohort besar.',
      ],
    },
    {
      title: '12. Keterbatasan Studi Kasus-Kontrol',
      paragraphs: [
        'Keterbatasan utama studi kasus-kontrol adalah ketergantungannya pada kualitas pemilihan kontrol dan pengukuran paparan sebelumnya.',
        'Informasi paparan masa lalu dapat tidak lengkap, sulit diingat, atau tidak tersedia dalam catatan kesehatan.',
        'Penelitian ini juga rentan terhadap bias seleksi dan bias informasi. Perancu tetap perlu dipertimbangkan karena perbedaan karakteristik antara kasus dan kontrol dapat memengaruhi hubungan yang diamati.',
        'Studi kasus-kontrol konvensional umumnya tidak dapat menghitung insidensi atau risiko absolut secara langsung karena peneliti menentukan jumlah kasus dan kontrol melalui desain sampling.',
        'Urutan waktu antara paparan dan outcome juga perlu diperiksa secara cermat. Jika paparan diukur setelah diagnosis, perubahan perilaku akibat penyakit dapat memengaruhi hasil.',
      ],
      points: [
        'Rentan terhadap bias seleksi.',
        'Rentan terhadap recall bias.',
        'Pengukuran paparan masa lalu dapat sulit.',
        'Tidak mengukur risiko absolut atau insidensi secara langsung dalam desain konvensional.',
        'Memerlukan pengendalian perancu yang tepat.',
      ],
    },
    {
      title: '13. Matching dalam Studi Kasus-Kontrol',
      paragraphs: [
        'Matching atau pencocokan adalah metode desain untuk memilih kontrol yang memiliki karakteristik tertentu serupa dengan kasus.',
        'Misalnya, setiap kasus perempuan berusia 70 tahun dapat dipasangkan dengan kontrol perempuan berusia 70 tahun atau dalam rentang usia yang sama.',
        'Matching dapat dilakukan terhadap usia, jenis kelamin, atau faktor lain yang telah ditentukan berdasarkan pertimbangan ilmiah.',
        'Tujuannya adalah membantu meningkatkan kesebandingan kelompok pada faktor yang dicocokkan. Namun, matching tidak otomatis menghilangkan semua perancu.',
        'Peneliti harus memperhitungkan matching dalam analisis, misalnya menggunakan conditional logistic regression untuk matching individual.',
        'Selain itu, mencocokkan terlalu banyak variabel dapat membuat pemilihan kontrol lebih sulit dan dapat menimbulkan overmatching.',
      ],
      points: [
        'Matching individual: satu atau beberapa kontrol dicocokkan dengan setiap kasus.',
        'Frequency matching: distribusi karakteristik dibuat serupa antar kelompok.',
        'Analisis harus sesuai dengan metode matching.',
        'Hindari overmatching dan pencocokan tanpa alasan ilmiah.',
      ],
    },
    {
      title: '14. Studi Kasus-Kontrol dan Studi Kohort',
      paragraphs: [
        'Studi kasus-kontrol dan studi kohort sama-sama dapat digunakan untuk mempelajari hubungan antara paparan dan penyakit, tetapi cara memilih peserta berbeda.',
        'Dalam studi kasus-kontrol, peserta dipilih berdasarkan status outcome. Peneliti kemudian menelusuri riwayat paparan sebelumnya.',
        'Dalam studi kohort, peserta dikelompokkan berdasarkan status paparan. Peneliti kemudian mengamati siapa yang mengalami outcome selama periode tindak lanjut.',
        'Karena pemilihan peserta berbeda, ukuran yang umum digunakan juga berbeda. Studi kasus-kontrol menggunakan OR, sedangkan studi kohort dapat menghitung insidensi kumulatif, laju insidensi, dan ukuran rasio risiko sesuai rancangan serta data yang tersedia.',
        'Studi kasus-kontrol sering lebih efisien untuk penyakit langka, sedangkan kohort lebih sesuai untuk mempelajari beberapa outcome dari satu paparan dan mengukur insidensi secara langsung.',
      ],
      points: [
        'Kasus-kontrol: mulai dari outcome, telusuri exposure.',
        'Kohort: mulai dari exposure, amati outcome.',
        'Kasus-kontrol: OR merupakan ukuran asosiasi utama.',
        'Kohort: dapat mengukur insidensi dan risiko selama tindak lanjut.',
      ],
    },
    {
      title: '15. Penerapan dalam Penelitian Gizi dan Kesehatan Lansia',
      paragraphs: [
        'Bayangkan peneliti ingin mengetahui faktor yang berhubungan dengan osteoporosis pada perempuan lanjut usia.',
        'Peneliti memilih perempuan yang mengalami osteoporosis sebagai kelompok kasus dan perempuan tanpa osteoporosis sebagai kelompok kontrol dari populasi sumber yang sama.',
        'Kemudian, peneliti mengumpulkan informasi mengenai pola konsumsi kalsium, asupan vitamin D, aktivitas fisik, riwayat merokok, penggunaan obat tertentu, dan faktor kesehatan lainnya sebelum diagnosis.',
        'Peneliti membandingkan distribusi paparan pada kedua kelompok dan menghitung OR untuk setiap paparan yang diteliti.',
        'Karena usia, kondisi kesehatan, aktivitas fisik, dan faktor sosial dapat berhubungan dengan pola makan maupun osteoporosis, peneliti perlu mempertimbangkan perancu dalam desain dan analisis.',
        'Hasil penelitian dapat memberikan petunjuk mengenai faktor yang berhubungan dengan osteoporosis, tetapi interpretasi kausal tetap membutuhkan perhatian terhadap urutan waktu, bias, perancu, dan kualitas data.',
      ],
    },
    {
      title: '16. Cara Melaporkan Hasil Penelitian',
      paragraphs: [
        'Laporan studi kasus-kontrol harus menjelaskan sumber kasus dan kontrol, definisi outcome, kriteria inklusi dan eksklusi, serta alasan pemilihan kelompok kontrol.',
        'Peneliti juga perlu menjelaskan cara mengukur paparan, periode paparan yang diteliti, dan apakah informasi diperoleh melalui wawancara atau catatan sebelumnya.',
        'Hasil sebaiknya dilaporkan sebagai OR beserta interval kepercayaan 95%, jumlah peserta, serta faktor perancu yang diperhitungkan.',
        'Jika menggunakan matching, metode analisis yang sesuai perlu dijelaskan. Peneliti juga harus melaporkan kemungkinan bias seleksi, bias informasi, dan keterbatasan data.',
        'Kesimpulan harus menggunakan bahasa asosiasi, seperti terdapat hubungan antara paparan dan outcome, kecuali rancangan dan asumsi penelitian memang mendukung interpretasi kausal yang lebih kuat.',
      ],
      points: [
        'Jelaskan definisi dan sumber kasus serta kontrol.',
        'Jelaskan pengukuran dan periode paparan.',
        'Laporkan OR dan interval kepercayaan.',
        'Jelaskan metode matching dan penyesuaian perancu jika digunakan.',
        'Sampaikan keterbatasan penelitian secara transparan.',
      ],
    },
  ],

  example:
    'Sebuah penelitian ingin mengetahui apakah konsumsi makanan tinggi garam berhubungan dengan hipertensi pada perempuan berusia 60 tahun ke atas. Peneliti memilih 100 perempuan dengan hipertensi sebagai kasus dan 100 perempuan tanpa hipertensi sebagai kontrol dari populasi sumber yang sama. Riwayat konsumsi makanan tinggi garam sebelum diagnosis dikumpulkan menggunakan kuesioner dengan prosedur yang sama pada kedua kelompok. Ditemukan bahwa 60 kasus dan 40 kontrol memiliki riwayat paparan tersebut. Sementara itu, 40 kasus dan 60 kontrol tidak memiliki riwayat paparan. OR dihitung menggunakan (60 × 60) / (40 × 40) = 2,25. Artinya, odds paparan pada kelompok kasus adalah 2,25 kali odds paparan pada kelompok kontrol. Hasil ini menunjukkan asosiasi, bukan bukti bahwa konsumsi garam pasti menyebabkan hipertensi. Peneliti tetap harus mempertimbangkan usia, aktivitas fisik, pola makan secara keseluruhan, dan faktor perancu lainnya.',

  takeaways: [
    'Studi kasus-kontrol memilih peserta berdasarkan status outcome, kemudian menelusuri paparan sebelumnya.',
    'Kasus harus memenuhi definisi outcome yang jelas.',
    'Kontrol harus mewakili populasi sumber yang menghasilkan kasus.',
    'Pemilihan kontrol yang tidak tepat dapat menimbulkan bias seleksi.',
    'Odds Ratio merupakan ukuran asosiasi utama dalam studi kasus-kontrol.',
    'OR lebih besar dari 1 menunjukkan odds paparan lebih tinggi pada kasus dibanding kontrol.',
    'OR tidak otomatis sama dengan Risk Ratio, terutama jika outcome tidak jarang.',
    'Studi kasus-kontrol konvensional umumnya tidak menghitung insidensi secara langsung.',
    'Recall bias dan bias seleksi merupakan keterbatasan penting.',
    'Matching harus diperhitungkan dalam analisis statistik.',
    'Asosiasi yang ditemukan tidak otomatis membuktikan hubungan sebab-akibat.',
  ],

  quiz: {
    question:
      'Peneliti memilih peserta yang mengalami osteoporosis sebagai kasus dan peserta tanpa osteoporosis sebagai kontrol. Setelah itu, peneliti membandingkan riwayat konsumsi kalsium mereka sebelum diagnosis. Ukuran asosiasi yang paling umum digunakan dalam desain ini adalah apa?',
    options: [
      'Prevalensi titik',
      'Odds Ratio (OR)',
      'Insidensi kumulatif secara langsung',
      'Rata-rata person-time',
    ],
    answer: 'Odds Ratio (OR)',
    explanation:
      'Studi kasus-kontrol memilih peserta berdasarkan status outcome dan membandingkan riwayat paparan sebelumnya. Odds Ratio digunakan untuk mengukur perbedaan odds paparan antara kelompok kasus dan kontrol. Desain kasus-kontrol konvensional tidak menghitung insidensi secara langsung karena jumlah kasus dan kontrol ditentukan melalui proses sampling.',
  },

  glossary: [
    {
      term: 'Studi Kasus-Kontrol (Case-control Study)',
      definition:
        'Desain penelitian observasional analitik yang memilih peserta berdasarkan status outcome, kemudian membandingkan riwayat paparan sebelumnya.',
    },
    {
      term: 'Kasus (Case)',
      definition:
        'Peserta yang memenuhi definisi outcome atau penyakit yang sedang diteliti.',
    },
    {
      term: 'Kontrol (Control)',
      definition:
        'Peserta yang tidak mengalami outcome dan dipilih untuk mewakili distribusi paparan pada populasi sumber kasus.',
    },
    {
      term: 'Paparan (Exposure)',
      definition:
        'Faktor atau karakteristik yang diduga berhubungan dengan outcome dan ditelusuri sebelum kejadian.',
    },
    {
      term: 'Odds',
      definition:
        'Perbandingan probabilitas suatu kejadian terjadi dengan probabilitas kejadian tersebut tidak terjadi.',
    },
    {
      term: 'Odds Ratio (OR)',
      definition:
        'Ukuran asosiasi yang membandingkan odds paparan pada kelompok kasus dengan odds paparan pada kelompok kontrol.',
    },
    {
      term: 'Recall Bias',
      definition:
        'Bias informasi yang terjadi ketika kelompok kasus dan kontrol mengingat atau melaporkan paparan masa lalu secara berbeda.',
    },
    {
      term: 'Bias Seleksi (Selection Bias)',
      definition:
        'Bias yang muncul ketika proses pemilihan peserta menyebabkan kelompok penelitian tidak mewakili populasi sumber yang seharusnya.',
    },
    {
      term: 'Bias Informasi (Information Bias)',
      definition:
        'Distorsi akibat pengukuran, pencatatan, atau klasifikasi paparan maupun outcome yang tidak akurat.',
    },
    {
      term: 'Matching',
      definition:
        'Metode pemilihan kontrol berdasarkan karakteristik tertentu agar distribusi karakteristik tersebut serupa dengan kelompok kasus.',
    },
    {
      term: 'Kasus Insiden (Incident Case)',
      definition:
        'Kasus baru yang memenuhi definisi outcome selama periode tertentu.',
    },
    {
      term: 'Kasus Prevalen (Prevalent Case)',
      definition:
        'Kasus yang sudah mengalami kondisi pada waktu pemilihan peserta.',
    },
    {
      term: 'Populasi Sumber (Source Population)',
      definition:
        'Populasi asal tempat kasus muncul dan dari mana kontrol seharusnya dipilih.',
    },
    {
      term: 'Interval Kepercayaan (Confidence Interval)',
      definition:
        'Rentang estimasi yang menggambarkan ketidakpastian ukuran asosiasi berdasarkan metode statistik yang digunakan.',
    },
    {
      term: 'Perancu (Confounder)',
      definition:
        'Faktor yang dapat mendistorsi hubungan paparan dan outcome karena memiliki hubungan kausal yang relevan dengan keduanya.',
    },
  ],
}

export default lesson
