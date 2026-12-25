
import type { StudyLesson } from '../lessonTypes'

// Pengayaan: Ivo Yuliana (2026), Associations of Caregiving Time with Dietary Habits and Lifestyles Among Japanese Adults, tesis S2 Ehime University.
// Usulan S3 dan angka latihan hipotetis bukan hasil tesis.

const lesson: StudyLesson = {
  topic: 'Kovariat',
  englishTitle: 'Covariates',

  introduction:
    'Kovariat (covariates) adalah variabel tambahan yang dipertimbangkan dalam analisis penelitian untuk membantu menjelaskan atau memahami hubungan antara variabel utama. Bayangkan kita ingin mengetahui apakah aktivitas fisik berhubungan dengan kekuatan otot pada perempuan lanjut usia. Selain aktivitas fisik, usia, status gizi, dan kondisi kesehatan juga mungkin berhubungan dengan kekuatan otot. Informasi tambahan seperti ini dapat dipertimbangkan sebagai kovariat. Namun, tidak semua variabel harus dimasukkan ke dalam analisis. Kita perlu memahami hubungan antarvariabel agar tidak justru menghasilkan kesimpulan yang keliru.',

  objectives: [
    'Memahami pengertian kovariat dalam penelitian.',
    'Membedakan variabel utama dan kovariat.',
    'Memahami perbedaan kovariat, perancu, mediator, dan collider.',
    'Mengetahui alasan peneliti menambahkan kovariat ke dalam model statistik.',
    'Memahami risiko terlalu banyak atau salah memilih kovariat.',
    'Mengetahui cara memilih dan mengukur kovariat dengan baik.',
    "Memilih kovariat berdasarkan kerangka kausal, waktu pengukuran dan tujuan estimasi.",
  ],

  analogy:
    "Dua orang menempuh perjalanan sama, tetapi kondisi jalan berbeda. Untuk membandingkan waktu tempuh, kondisi jalan perlu dipertimbangkan. Tidak semua informasi tambahan harus dimasukkan ke model.",

  map: [
    '1. Mengenal kovariat',
    '2. Variabel utama dan variabel tambahan',
    '3. Mengapa kovariat digunakan?',
    '4. Perancu, mediator, dan collider',
    '5. Memilih kovariat yang tepat',
    '6. Memasukkan kovariat ke model statistik',
    '7. Risiko penyesuaian yang keliru',
    '8. Contoh penelitian gizi',
  ],

  sections: [
    {
      title: '1. Apa Itu Kovariat?',
      paragraphs: [
        'Dalam penelitian, kita biasanya memiliki variabel utama yang ingin dipelajari. Misalnya, peneliti ingin mengetahui apakah aktivitas fisik berhubungan dengan kekuatan otot pada perempuan lanjut usia.',
        'Namun, kekuatan otot tidak hanya dipengaruhi oleh aktivitas fisik. Usia, status gizi, penyakit tertentu, dan asupan protein juga mungkin memiliki hubungan dengan kekuatan otot.',
        'Variabel tambahan yang dipertimbangkan dalam analisis tersebut disebut kovariat (covariates). Kovariat membantu peneliti mendapatkan gambaran yang lebih lengkap tentang hubungan antarvariabel.',
        'Penting untuk diingat bahwa kovariat adalah istilah umum. Sebuah kovariat dapat berperan sebagai perancu, mediator, atau variabel lain, tergantung hubungan dan pertanyaan penelitian.',
      ],
      points: [
        'Variabel utama: variabel yang menjadi fokus penelitian.',
        'Kovariat: variabel tambahan yang dipertimbangkan dalam analisis.',
        'Outcome: hasil atau kondisi yang ingin dijelaskan.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1559757175-0eb30cd8c063',
        alt: 'Aktivitas pemeriksaan kesehatan',
        caption: 'Penelitian kesehatan sering mempertimbangkan beberapa variabel sekaligus.',
      },
    },
    {
      title: '2. Memahami Variabel Utama dan Kovariat',
      paragraphs: [
        'Agar lebih mudah, kita gunakan satu contoh penelitian: hubungan antara aktivitas fisik dan kekuatan otot pada perempuan berusia 60 tahun ke atas.',
        'Dalam penelitian ini, aktivitas fisik adalah paparan (exposure), karena peneliti ingin mengetahui hubungannya dengan kekuatan otot. Kekuatan otot merupakan outcome, yaitu hasil yang ingin dipelajari.',
        'Sementara itu, usia, asupan protein, dan kondisi kesehatan dapat dipertimbangkan sebagai kovariat. Akan tetapi, peran setiap variabel harus diperiksa berdasarkan pertanyaan dan hubungan kausal yang masuk akal.',
        'Jika penelitian hanya melihat hubungan dua variabel tanpa mempertimbangkan informasi lain, hasilnya mungkin belum menggambarkan hubungan yang sebenarnya. Namun, menambahkan variabel juga tidak otomatis membuat hasil menjadi lebih benar.',
      ],
      points: [
        'Paparan: aktivitas fisik.',
        'Outcome: kekuatan otot.',
        'Kandidat kovariat: usia, asupan protein, dan kondisi kesehatan.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1518611012118-696072aa579a',
        alt: 'Perempuan melakukan aktivitas olahraga',
        caption: 'Contoh variabel utama dalam penelitian aktivitas fisik.',
      },
    },
    {
      title: '3. Mengapa Kovariat Digunakan?',
      paragraphs: [
        'Ada beberapa alasan peneliti mempertimbangkan kovariat dalam analisis statistik.',
        'Pertama, untuk mengendalikan perancu. Misalnya, usia dapat berhubungan dengan tingkat aktivitas fisik dan kekuatan otot. Jika tidak dipertimbangkan, hubungan aktivitas fisik dengan kekuatan otot mungkin tercampur dengan perbedaan usia.',
        'Kedua, untuk meningkatkan presisi atau ketelitian estimasi. Variabel yang dapat menjelaskan variasi outcome terkadang membantu model menghasilkan estimasi yang lebih presisi, terutama jika dipilih dengan tepat.',
        'Ketiga, untuk menggambarkan karakteristik peserta. Misalnya, peneliti ingin menunjukkan apakah peserta berasal dari kelompok usia yang berbeda atau memiliki kondisi kesehatan yang berbeda.',
        'Namun, tujuan penyesuaian harus jelas. Kovariat yang dimasukkan untuk menggambarkan karakteristik peserta belum tentu perlu dimasukkan ke model untuk mengestimasi efek kausal.',
      ],
      points: [
        'Mengendalikan perancu.',
        'Meningkatkan presisi estimasi dalam kondisi yang sesuai.',
        'Membantu menjelaskan variasi outcome.',
        'Menggambarkan karakteristik peserta penelitian.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f',
        alt: 'Grafik dan data yang sedang dianalisis',
        caption: 'Kovariat dapat membantu peneliti memahami hasil analisis statistik.',
      },
    },
    {
      title: '4. Perbedaan Perancu, Mediator, dan Collider',
      paragraphs: [
        'Bagian ini sangat penting. Tidak semua kovariat memiliki peran yang sama dalam hubungan antarvariabel. Tiga konsep yang perlu dibedakan adalah perancu, mediator, dan collider.',
        'Perancu (confounder) adalah variabel yang menjadi penyebab bersama atau berhubungan secara kausal dengan paparan dan outcome. Variabel ini dapat menciptakan atau mengubah hubungan yang terlihat antara paparan dan outcome.',
        'Mediator adalah variabel yang berada di antara paparan dan outcome. Artinya, sebagian pengaruh paparan terhadap outcome dapat berjalan melalui mediator tersebut.',
        'Collider adalah variabel yang dipengaruhi oleh dua variabel lain. Jika peneliti mengondisikan atau menyesuaikan collider secara tidak tepat, hubungan semu dapat terbentuk di antara kedua penyebabnya.',
        'Karena itu, memilih kovariat harus didasarkan pada pemahaman hubungan antarvariabel, bukan hanya karena suatu variabel tersedia dalam data.',
      ],
      points: [
        'Perancu: penyebab bersama yang dapat mencampurkan hubungan paparan dan outcome.',
        'Mediator: berada pada jalur yang meneruskan sebagian efek.',
        'Collider: dipengaruhi oleh dua variabel atau lebih; penyesuaian dapat membuka hubungan semu.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40',
        alt: 'Peneliti mempelajari hubungan berbagai informasi',
        caption: 'Memahami hubungan antarvariabel sebelum menentukan penyesuaian.',
      },
    },
    {
      title: '5. Memahami Perbedaan Melalui Diagram',
      paragraphs: [
        'Diagram hubungan antarvariabel dapat membantu kita menentukan variabel mana yang perlu dipertimbangkan. Diagram ini sering disebut Directed Acyclic Graph (DAG). Panah menunjukkan arah hubungan sebab-akibat yang diasumsikan oleh peneliti.',
        'Contoh pertama adalah perancu. Usia dapat memengaruhi aktivitas fisik dan kekuatan otot. Aktivitas fisik juga mungkin memengaruhi kekuatan otot. Dalam diagram ini, usia merupakan kandidat perancu.',
        'Contoh kedua adalah mediator. Aktivitas fisik dapat meningkatkan kebugaran, kemudian kebugaran membantu meningkatkan kekuatan otot. Jika kita menyesuaikan kebugaran, sebagian jalur pengaruh aktivitas fisik dapat tertutup.',
        'Contoh ketiga adalah collider. Aktivitas fisik dan kondisi kesehatan tertentu dapat sama-sama memengaruhi kemungkinan seseorang mengikuti program latihan. Jika analisis hanya dilakukan pada orang yang mengikuti program, hubungan semu antara aktivitas fisik dan kondisi kesehatan dapat muncul.',
      ],
      points: [
        'Perancu: Usia → Aktivitas fisik dan Usia → Kekuatan otot.',
        'Mediator: Aktivitas fisik → Kebugaran → Kekuatan otot.',
        'Collider: Aktivitas fisik → Keikutsertaan program ← Kondisi kesehatan.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3',
        alt: 'Seseorang mempelajari informasi melalui komputer',
        caption: 'Diagram membantu menyusun asumsi hubungan antarvariabel.',
      },
    },
    {
      title: '6. Bagaimana Kovariat Dimasukkan ke Analisis Statistik?',
      paragraphs: [
        'Salah satu cara menggunakan kovariat adalah melalui model regresi. Regresi merupakan metode statistik untuk mempelajari hubungan antara satu outcome dan satu atau beberapa variabel penjelas.',
        'Misalnya, peneliti ingin mempelajari hubungan aktivitas fisik dengan kekuatan otot. Model pertama hanya menggunakan aktivitas fisik. Model berikutnya juga memasukkan usia dan kovariat lain yang telah dipilih berdasarkan alasan ilmiah.',
        'Peneliti kemudian membandingkan estimasi hubungan aktivitas fisik sebelum dan setelah penyesuaian. Jika hasil berubah, perubahan tersebut perlu ditafsirkan berdasarkan rancangan penelitian dan asumsi model.',
        'Perlu diingat bahwa memasukkan kovariat ke dalam regresi tidak otomatis menghilangkan semua perancu. Hasilnya tetap bergantung pada kualitas pengukuran, pemilihan variabel, dan asumsi analisis.',
      ],
      points: [
        'Regresi linear dapat digunakan untuk outcome numerik tertentu.',
        'Regresi logistik dapat digunakan untuk outcome biner.',
        'Model harus sesuai dengan jenis data dan pertanyaan penelitian.',
        'Hasil sebelum dan sesudah penyesuaian perlu ditafsirkan dengan hati-hati.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71',
        alt: 'Visualisasi grafik dan hasil analisis data',
        caption: 'Regresi membantu mempelajari hubungan beberapa variabel.',
      },
    },
    {
      title: '7. Apa Itu Overadjustment?',
      paragraphs: [
        'Overadjustment atau penyesuaian berlebihan terjadi ketika peneliti mengendalikan variabel yang seharusnya tidak dikendalikan untuk pertanyaan penelitian tertentu.',
        'Contohnya, peneliti ingin mengetahui efek total aktivitas fisik terhadap kekuatan otot. Aktivitas fisik dapat meningkatkan kebugaran, lalu kebugaran membantu meningkatkan kekuatan otot.',
        'Jika kebugaran dimasukkan sebagai kovariat, sebagian jalur pengaruh aktivitas fisik terhadap kekuatan otot dapat dihilangkan dari estimasi. Akibatnya, hasil yang diperoleh mungkin lebih mendekati efek langsung daripada efek total.',
        'Menyesuaikan collider juga dapat menimbulkan bias. Selain itu, memasukkan terlalu banyak variabel yang tidak relevan dapat membuat model menjadi rumit dan estimasi kurang stabil, terutama jika ukuran sampel terbatas.',
        'Karena itu, peneliti harus menentukan terlebih dahulu efek apa yang ingin diestimasi: efek total, efek langsung, atau hubungan yang telah disesuaikan.',
      ],
      points: [
        'Jangan otomatis menyesuaikan semua variabel yang tersedia.',
        'Menyesuaikan mediator dapat mengubah estimasi efek total.',
        'Menyesuaikan collider dapat menciptakan bias.',
        'Terlalu banyak variabel dapat membuat model kurang stabil.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1556761175-b413da4baf72',
        alt: 'Tim sedang mendiskusikan hasil pekerjaan',
        caption: 'Pemilihan variabel membutuhkan alasan yang jelas.',
      },
    },
    {
      title: '8. Bagaimana Memilih Kovariat yang Tepat?',
      paragraphs: [
        'Pemilihan kovariat sebaiknya dilakukan sebelum analisis utama, berdasarkan pertanyaan penelitian, pengetahuan ilmiah, penelitian sebelumnya, dan pemahaman hubungan kausal.',
        'Peneliti dapat menggunakan DAG untuk menggambarkan asumsi hubungan antarvariabel. Diagram ini membantu mengidentifikasi variabel yang perlu dikendalikan dan variabel yang sebaiknya tidak disesuaikan.',
        'Peneliti juga perlu memperhatikan kualitas pengukuran. Misalnya, usia sebaiknya dicatat dengan benar, aktivitas fisik menggunakan metode yang sesuai, dan asupan protein diukur dengan instrumen yang memadai.',
        'Selain itu, jumlah kovariat harus masuk akal dibandingkan ukuran sampel dan kompleksitas model. Peneliti perlu memeriksa nilai yang hilang, hubungan antarvariabel yang terlalu kuat, dan asumsi model statistik.',
        'Hindari memilih kovariat hanya karena menghasilkan nilai p yang signifikan atau karena membuat hasil sesuai dengan harapan peneliti.',
      ],
      points: [
        'Mulai dari pertanyaan penelitian.',
        'Gunakan pengetahuan ilmiah dan penelitian sebelumnya.',
        'Pertimbangkan diagram hubungan kausal.',
        'Pastikan pengukuran kovariat dapat dipercaya.',
        'Tentukan penanganan data hilang dan periksa asumsi model.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173',
        alt: 'Catatan dan dokumen penelitian di atas meja',
        caption: 'Rencana analisis sebaiknya dibuat sebelum melihat hasil utama.',
      },
    },
    {
      title: '9. Contoh Penelitian Gizi pada Perempuan Lanjut Usia',
      paragraphs: [
        'Bayangkan sebuah penelitian ingin mengetahui hubungan antara waktu yang digunakan untuk merawat anggota keluarga (caregiving time) dengan aktivitas fisik pada perempuan lanjut usia.',
        'Peneliti mengukur waktu caregiving sebagai paparan dan tingkat aktivitas fisik sebagai outcome. Mereka juga mengumpulkan informasi tentang usia, kondisi kesehatan, status pekerjaan, dan dukungan keluarga.',
        'Usia dan kondisi kesehatan mungkin berperan sebagai perancu jika keduanya merupakan penyebab bersama paparan dan outcome. Namun, dukungan keluarga bisa memiliki peran berbeda tergantung bagaimana hubungan kausalnya terbentuk.',
        'Jika caregiving time memengaruhi waktu luang untuk beraktivitas fisik, maka waktu luang mungkin menjadi bagian dari jalur pengaruh. Mengendalikannya dapat mengubah pertanyaan dari efek total menjadi efek yang tidak melalui jalur tersebut.',
        'Peneliti perlu menentukan peran setiap variabel sebelum memutuskan apakah variabel tersebut dimasukkan ke dalam model.',
      ],
      points: [
        'Paparan: waktu caregiving.',
        'Outcome: aktivitas fisik.',
        'Kandidat kovariat: usia, kondisi kesehatan, dan faktor sosial.',
        'Peran setiap kovariat harus ditentukan berdasarkan pertanyaan dan hubungan kausal.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2',
        alt: 'Perempuan dewasa sedang tersenyum',
        caption: 'Contoh konteks penelitian kesehatan perempuan lanjut usia.',
      },
    },
    {
      title: '10. Kesalahan yang Sering Terjadi',
      paragraphs: [
        'Kesalahan pertama adalah menganggap semua kovariat merupakan perancu. Padahal, kovariat bisa memiliki berbagai peran dalam hubungan antarvariabel.',
        'Kesalahan kedua adalah memasukkan semua variabel yang tersedia ke dalam model tanpa alasan ilmiah.',
        'Kesalahan ketiga adalah memilih kovariat hanya berdasarkan nilai p. Pemilihan seperti ini dapat membuat model tidak sesuai dengan pertanyaan penelitian.',
        'Kesalahan keempat adalah menganggap penyesuaian statistik dapat memperbaiki semua masalah penelitian. Regresi tidak otomatis memperbaiki data yang salah, bias seleksi, atau perancu yang tidak diukur.',
        'Kesalahan terakhir adalah tidak menjelaskan alasan pemilihan kovariat dalam laporan penelitian. Pembaca perlu mengetahui variabel apa yang disesuaikan dan mengapa.',
      ],
      points: [
        'Kovariat tidak selalu merupakan perancu.',
        'Jangan memasukkan semua variabel secara otomatis.',
        'Jangan hanya mengandalkan nilai p.',
        'Penyesuaian statistik memiliki keterbatasan.',
        'Jelaskan alasan pemilihan kovariat dalam laporan.',
      ],
    },
    {
      title: "Studi kasus tesis S2 dan pengembangan S3",
      paragraphs: [
        "Tesis Ivo Yuliana (2026) menghitung mean atau proporsi tersesuaikan dengan ANCOVA dan menilai tren menggunakan regresi linear. Metode menyebut penyesuaian usia, sedangkan judul tabel tertentu menyebut usia dan jenis kelamin. Sebelum replikasi, periksa kode SAS untuk mengetahui variabel aktual, stratifikasi, fungsi model dan kategori acuan. Studi 1 hanya perempuan, sehingga tidak ada variasi jenis kelamin dalam analisis tersebut.",
        "Contoh DAG hipotetis S3: status pekerjaan sebelum caregiving → jam caregiving; pekerjaan sebelum caregiving → jadwal sarapan. Pekerjaan awal merupakan calon perancu. Jam caregiving → keterbatasan waktu setelah mulai caregiving → sarapan dapat menjadi jalur mediator. Jika mengestimasi total effect, memasukkan mediator dapat mengubah estimand. Hubungan tersebut harus didasarkan pada teori, bukan dianggap terbukti oleh tesis.",
        "Usulan: definisikan waktu ukur usia, kesehatan awal, pekerjaan, dan kondisi sosial sebagai kandidat kovariat berdasarkan DAG; ukur sebelum paparan jika memungkinkan, dan bedakan variabel prognostik dari perancu. Laporkan model kasar, model penyesuaian yang direncanakan, missing, dan interval kepercayaan. Hindari memilih variabel hanya karena p-value atau sebanyak-banyaknya.",
        "Rujukan: tesis, Statistical analysis, Tabel 1–4; WHO (2006), bab 3, hlm. 55–57 dan bab 4; penggunaan DAG merupakan pengayaan.",
      ],
      points: [
        "Latihan S3: gambar panah antara kesehatan awal, caregiving, keterbatasan waktu, dan kebiasaan sarapan. Pilih kovariat untuk estimand total effect dan jelaskan alasannya.",
      ],
    },
  ],

  example:
    'Sebuah penelitian ingin mengetahui apakah aktivitas fisik berhubungan dengan kekuatan otot perempuan berusia 60 tahun ke atas. Peneliti mengukur aktivitas fisik, kekuatan otot, usia, dan kondisi kesehatan. Setelah memahami hubungan antarvariabel, peneliti memutuskan variabel mana yang perlu disesuaikan. Jika usia merupakan perancu, usia dapat dimasukkan ke model. Namun, jika kebugaran merupakan mediator dari aktivitas fisik menuju kekuatan otot, penyesuaian terhadap kebugaran dapat mengubah estimasi efek total. Jadi, pemilihan kovariat harus mengikuti pertanyaan penelitian, bukan sekadar jumlah variabel yang tersedia.',

  takeaways: [
    'Kovariat adalah variabel tambahan yang dipertimbangkan dalam analisis.',
    'Kovariat tidak selalu sama dengan perancu.',
    'Perancu, mediator, dan collider memiliki peran yang berbeda.',
    'Kovariat dapat membantu mengendalikan perancu atau meningkatkan presisi jika dipilih dengan tepat.',
    'Menyesuaikan mediator dapat mengubah estimasi efek total.',
    'Menyesuaikan collider dapat menimbulkan bias.',
    'Pemilihan kovariat harus berdasarkan pertanyaan penelitian dan pengetahuan ilmiah.',
    'Regresi tidak otomatis menghilangkan semua bias atau kesalahan pengukuran.',
    "Kovariat bukan sinonim perancu; pemilihan variabel perlu alasan, waktu pengukuran dan tujuan model.",
  ],

  quiz: {
    question:
      'Seorang peneliti ingin mengetahui efek total aktivitas fisik terhadap kekuatan otot. Aktivitas fisik dapat meningkatkan kebugaran, dan kebugaran kemudian meningkatkan kekuatan otot. Apa yang mungkin terjadi jika kebugaran langsung dimasukkan sebagai kovariat?',
    options: [
      'Seluruh efek aktivitas fisik pasti menjadi lebih besar.',
      'Sebagian jalur pengaruh aktivitas fisik dapat dikendalikan sehingga estimasi efek total berubah.',
      'Penelitian otomatis menjadi bebas dari semua bias.',
      'Kebugaran pasti merupakan perancu.',
    ],
    answer:
      'Sebagian jalur pengaruh aktivitas fisik dapat dikendalikan sehingga estimasi efek total berubah.',
    explanation:
      'Kebugaran dapat berperan sebagai mediator, yaitu variabel yang berada pada jalur pengaruh aktivitas fisik terhadap kekuatan otot. Jika mediator disesuaikan, sebagian jalur efek total dapat dihilangkan dari estimasi.',
  },

  glossary: [
    {
      term: 'Kovariat (Covariate)',
      definition:
        'Variabel tambahan yang dipertimbangkan dalam analisis statistik bersama variabel utama.',
    },
    {
      term: 'Paparan (Exposure)',
      definition:
        'Variabel yang menjadi faktor utama untuk dipelajari hubungannya dengan suatu hasil.',
    },
    {
      term: 'Outcome',
      definition:
        'Hasil atau kondisi yang ingin dijelaskan atau diukur dalam penelitian.',
    },
    {
      term: 'Perancu (Confounder)',
      definition:
        'Variabel yang menjadi penyebab bersama atau berperan sebagai penyebab paparan dan outcome sehingga dapat mencampurkan hubungan keduanya.',
    },
    {
      term: 'Mediator',
      definition:
        'Variabel yang berada pada jalur hubungan sebab-akibat antara paparan dan outcome.',
    },
    {
      term: 'Collider',
      definition:
        'Variabel yang dipengaruhi oleh dua variabel atau lebih; mengondisikannya dapat membuka hubungan semu di antara penyebabnya.',
    },
    {
      term: 'Penyesuaian (Adjustment)',
      definition:
        'Proses statistik untuk memperhitungkan variabel lain ketika mengestimasi hubungan antara variabel utama.',
    },
    {
      term: 'Regresi (Regression)',
      definition:
        'Metode statistik untuk mempelajari hubungan antara outcome dan satu atau beberapa variabel penjelas.',
    },
    {
      term: 'Presisi (Precision)',
      definition:
        'Tingkat ketelitian estimasi; presisi yang lebih tinggi umumnya ditunjukkan oleh ketidakpastian yang lebih kecil.',
    },
    {
      term: 'Overadjustment',
      definition:
        'Penyesuaian terhadap variabel yang tidak tepat sehingga estimasi berubah atau bias untuk pertanyaan penelitian yang sedang dijawab.',
    },
    {
      term: 'Kolinearitas (Collinearity)',
      definition:
        'Keadaan ketika dua atau lebih variabel penjelas memiliki hubungan yang kuat sehingga estimasi model dapat menjadi kurang stabil.',
    },
    {
      term: 'DAG (Directed Acyclic Graph)',
      definition:
        'Diagram berpanah yang menggambarkan asumsi hubungan sebab-akibat antarvariabel.',
    },
    {
      term: 'Analisis Sensitivitas (Sensitivity Analysis)',
      definition:
        'Analisis tambahan untuk memeriksa apakah kesimpulan berubah ketika asumsi atau pilihan analisis tertentu diubah.',
    },
  ],
}

export default lesson
