
import type { StudyLesson } from '../lessonTypes'

const lesson: StudyLesson = {
  topic: 'Perancu',
  englishTitle: 'Confounding',

  introduction:
    'Perancu (confounding) adalah distorsi hubungan antara paparan dan hasil akibat pengaruh faktor lain yang berkaitan dengan paparan dan hasil melalui struktur kausal tertentu. Perancu dapat membuat hubungan terlihat lebih kuat, lebih lemah, tidak terlihat, atau bahkan berlawanan arah dengan hubungan yang sebenarnya. Dalam analisis kausal, perancu perlu ditangani agar kelompok yang dibandingkan menjadi lebih sebanding. Namun, tidak semua variabel ketiga merupakan perancu. Peneliti perlu memahami hubungan antarvariabel sebelum menentukan faktor yang harus dikendalikan.',

  objectives: [
    'Menjelaskan pengertian dan mekanisme perancuan dalam penelitian epidemiologi.',
    'Memahami bagaimana perancu dapat menciptakan, memperbesar, memperkecil, atau menyamarkan asosiasi.',
    'Membedakan perancu dari mediator, pemodifikasi efek, dan collider.',
    'Mengenali hubungan kausal menggunakan Directed Acyclic Graph (DAG).',
    'Memahami metode pengendalian perancu pada tahap desain dan analisis.',
    'Mengetahui keterbatasan pengendalian perancu dan residual confounding.',
  ],

  analogy:
    'Bayangkan peneliti menemukan bahwa penjualan es krim meningkat bersamaan dengan jumlah kasus sengatan matahari. Apakah es krim menyebabkan sengatan matahari? Belum tentu. Saat cuaca panas, orang cenderung membeli lebih banyak es krim sekaligus menghabiskan lebih banyak waktu di luar ruangan. Paparan sinar matahari yang meningkat dapat meningkatkan risiko sengatan matahari. Cuaca panas merupakan kandidat faktor perancu yang membantu menjelaskan mengapa kedua kejadian tampak berhubungan. Dengan kata lain, kita perlu memeriksa faktor lain sebelum menyimpulkan bahwa satu hal menyebabkan hal lainnya.',

  map: [
    'Tentukan paparan (exposure)',
    'Tentukan hasil (outcome)',
    'Identifikasi faktor yang mungkin menjadi perancu',
    'Periksa hubungan kausal menggunakan DAG',
    'Pilih metode pengendalian yang sesuai',
    'Evaluasi perancu yang masih tersisa',
    'Interpretasikan estimasi yang telah disesuaikan',
  ],

  sections: [
    {
      title: '1. Apa Itu Perancu?',
      paragraphs: [
        'Dalam penelitian epidemiologi, peneliti sering ingin mengetahui apakah suatu paparan berhubungan dengan suatu hasil kesehatan. Contohnya adalah apakah konsumsi makanan tinggi garam meningkatkan risiko hipertensi.',
        'Namun, orang yang mengonsumsi makanan tinggi garam mungkin memiliki karakteristik lain yang juga berhubungan dengan hipertensi. Misalnya, mereka mungkin lebih tua, memiliki pola aktivitas fisik berbeda, atau mempunyai kondisi kesehatan tertentu.',
        'Jika faktor-faktor tersebut tidak diperhitungkan secara tepat, hubungan antara konsumsi garam dan hipertensi dapat mencerminkan gabungan pengaruh konsumsi garam dan faktor lainnya.',
        'Keadaan ketika hubungan yang diamati antara paparan dan hasil terdistorsi oleh faktor lain disebut perancuan (confounding).',
        'Dalam kerangka kausal, suatu variabel dapat menjadi perancu ketika merupakan penyebab bersama (common cause) dari paparan dan hasil. Pada gambaran dasar, perancu bukan bagian dari jalur sebab-akibat yang ingin diukur antara paparan dan hasil.',
      ],
      points: [
        'Paparan (exposure): faktor yang ingin diteliti.',
        'Hasil (outcome): kondisi atau kejadian yang ingin dijelaskan.',
        'Perancu (confounder): faktor yang dapat mencampuradukkan hubungan paparan dan hasil.',
      ],
    },
    {
      title: '2. Bagaimana Perancu Bekerja?',
      paragraphs: [
        'Perancu dapat membuat dua variabel tampak memiliki hubungan yang sebenarnya sebagian atau seluruhnya dijelaskan oleh faktor ketiga.',
        'Contoh klasik adalah hubungan konsumsi es krim dan sengatan matahari. Ketika cuaca panas, konsumsi es krim dapat meningkat. Pada saat yang sama, orang mungkin lebih sering berada di luar ruangan sehingga paparan sinar matahari meningkat.',
        'Jika peneliti tidak mempertimbangkan kondisi cuaca atau faktor terkait lainnya, hubungan antara konsumsi es krim dan sengatan matahari dapat terlihat seolah-olah es krim berhubungan dengan peningkatan risiko sengatan matahari.',
        'Contoh lain adalah hubungan konsumsi kopi dan penyakit jantung. Jika kebiasaan merokok lebih sering ditemukan pada kelompok peminum kopi dan merokok juga meningkatkan risiko penyakit jantung, merokok dapat menjadi faktor perancu.',
        'Perancuan dapat menghasilkan beberapa pola: asosiasi yang terlihat padahal tidak ada efek kausal, asosiasi yang tampak lebih kuat, asosiasi yang tampak lebih lemah, atau bahkan perubahan arah asosiasi.',
      ],
      points: [
        'Perancu dapat menciptakan asosiasi semu.',
        'Perancu dapat memperbesar atau memperkecil hubungan yang diamati.',
        'Perancu juga dapat menyembunyikan hubungan yang sebenarnya.',
      ],
    },
    {
      title: '3. Kriteria Dasar Suatu Variabel Menjadi Perancu',
      paragraphs: [
        'Dalam pendekatan epidemiologi klasik, terdapat beberapa kriteria yang membantu mengidentifikasi kandidat perancu.',
        'Pertama, variabel tersebut berhubungan dengan paparan. Misalnya, kebiasaan merokok lebih sering ditemukan pada kelompok dengan kebiasaan konsumsi kopi tertentu.',
        'Kedua, variabel tersebut merupakan faktor penyebab atau prediktor hasil yang independen dari paparan dalam konteks yang sedang diteliti. Misalnya, merokok dapat meningkatkan risiko penyakit tertentu terlepas dari kebiasaan konsumsi kopi.',
        'Ketiga, variabel tersebut bukan bagian dari jalur kausal antara paparan dan hasil yang sedang ingin diestimasi. Jika variabel berada pada jalur kausal, variabel tersebut mungkin merupakan mediator, bukan perancu.',
        'Kriteria ini merupakan panduan dasar. Dalam pendekatan kausal modern, penentuan perancu sebaiknya didasarkan pada struktur hubungan kausal dan pertanyaan penelitian, bukan hanya korelasi statistik.',
      ],
      points: [
        'Berhubungan dengan paparan.',
        'Merupakan penyebab atau faktor penyebab hasil yang tidak berada pada jalur kausal paparan.',
        'Bukan konsekuensi dari paparan dalam struktur kausal yang sedang dianalisis.',
        'Tidak cukup hanya melihat apakah variabel memiliki korelasi statistik.',
      ],
    },
    {
      title: '4. Memahami Perancu dengan Directed Acyclic Graph (DAG)',
      paragraphs: [
        'Directed Acyclic Graph atau DAG adalah diagram yang digunakan untuk menggambarkan asumsi hubungan sebab-akibat antarvariabel.',
        'Panah menunjukkan arah hubungan kausal yang diasumsikan. DAG membantu peneliti memahami variabel mana yang perlu dikendalikan dan variabel mana yang sebaiknya tidak dikendalikan.',
        'Misalnya, peneliti ingin mengetahui pengaruh aktivitas fisik terhadap tekanan darah. Usia dapat memengaruhi tingkat aktivitas fisik sekaligus tekanan darah.',
        'Dalam diagram tersebut, usia menjadi penyebab bersama (common cause) aktivitas fisik dan tekanan darah. Oleh karena itu, usia merupakan kandidat perancu.',
      ],
      points: [
        'Usia → Aktivitas fisik.',
        'Usia → Tekanan darah.',
        'Aktivitas fisik → Tekanan darah.',
        'Jalur usia → aktivitas fisik → tekanan darah bukan satu-satunya jalur; usia juga memiliki jalur langsung menuju hasil.',
      ],
    },
    {
      title: '5. Perancu Berbeda dari Mediator',
      paragraphs: [
        'Mediator adalah variabel yang berada pada jalur kausal antara paparan dan hasil. Artinya, paparan dapat memengaruhi mediator, kemudian mediator memengaruhi hasil.',
        'Contohnya, aktivitas fisik dapat meningkatkan kebugaran kardiorespirasi, yang selanjutnya dapat membantu menurunkan tekanan darah. Dalam contoh ini, kebugaran kardiorespirasi dapat berperan sebagai mediator.',
        'Jika tujuan penelitian adalah memperkirakan efek total aktivitas fisik terhadap tekanan darah, mengendalikan kebugaran kardiorespirasi dapat menghilangkan sebagian jalur efek yang ingin dihitung.',
        'Sebaliknya, perancu merupakan faktor alternatif yang perlu ditangani agar hubungan paparan dan hasil tidak tercampur oleh pengaruh faktor tersebut.',
        'Karena itu, mengendalikan semua variabel yang tersedia dalam dataset bukan strategi yang tepat. Peneliti harus mengetahui peran kausal setiap variabel.',
      ],
      points: [
        'Perancu: penyebab bersama atau faktor yang mencampuradukkan perbandingan.',
        'Mediator: berada di antara paparan dan hasil pada jalur kausal.',
        'Mengendalikan mediator dapat mengubah estimasi efek total menjadi efek langsung atau estimasi lainnya.',
      ],
    },
    {
      title: '6. Perancu Berbeda dari Collider dan Bias Seleksi',
      paragraphs: [
        'Collider adalah variabel yang dipengaruhi oleh dua variabel atau lebih. Dalam DAG sederhana, dua panah mengarah menuju collider.',
        'Contohnya, kemampuan akademik dan kondisi kesehatan dapat sama-sama memengaruhi peluang seseorang diterima dalam suatu program tertentu. Jika peneliti hanya menganalisis orang yang diterima, proses seleksi tersebut dapat menciptakan hubungan statistik antara kemampuan akademik dan kondisi kesehatan, meskipun sebelumnya keduanya tidak berhubungan.',
        'Mengondisikan atau membatasi analisis berdasarkan collider dapat membuka jalur hubungan nonkausal. Fenomena ini dikenal sebagai collider bias.',
        'Bias seleksi lebih luas daripada collider bias. Bias seleksi terjadi ketika proses masuk, bertahan, atau dipilih dalam penelitian menyebabkan hubungan yang dianalisis menjadi terdistorsi.',
        'Karena itu, peneliti harus berhati-hati dalam memilih variabel untuk penyesuaian dan menentukan kriteria inklusi penelitian.',
      ],
      points: [
        'Perancu: penyebab bersama paparan dan hasil.',
        'Mediator: variabel yang berada pada jalur kausal.',
        'Collider: variabel yang merupakan akibat dari dua atau lebih variabel.',
        'Collider yang dikondisikan dapat membuka jalur nonkausal.',
      ],
    },
    {
      title: '7. Pengendalian Perancu pada Tahap Desain',
      paragraphs: [
        'Cara terbaik menangani perancu adalah memikirkannya sejak tahap perencanaan penelitian, bukan hanya setelah data terkumpul.',
        'Randomisasi (randomization) adalah metode yang umum digunakan dalam penelitian eksperimental. Peserta dialokasikan secara acak ke kelompok intervensi dan kontrol. Dengan jumlah peserta yang memadai, randomisasi membantu menyeimbangkan faktor perancu yang diketahui maupun yang tidak diketahui secara rata-rata.',
        'Restriction atau pembatasan dilakukan dengan membatasi peserta berdasarkan karakteristik tertentu. Misalnya, penelitian hanya melibatkan peserta dalam rentang usia tertentu. Metode ini dapat mengurangi variasi faktor yang dibatasi, tetapi juga membatasi generalisasi hasil.',
        'Matching atau pencocokan dilakukan dengan memilih peserta atau kelompok pembanding yang memiliki karakteristik tertentu yang serupa, misalnya usia atau jenis kelamin.',
        'Namun, matching harus disertai metode analisis yang sesuai. Pencocokan yang tidak diperhitungkan dalam analisis dapat menghasilkan estimasi yang keliru.',
      ],
      points: [
        'Randomisasi: mengalokasikan peserta secara acak.',
        'Restriction: membatasi karakteristik peserta.',
        'Matching: mencocokkan karakteristik kelompok yang dibandingkan.',
      ],
    },
    {
      title: '8. Pengendalian Perancu pada Tahap Analisis',
      paragraphs: [
        'Jika penelitian sudah selesai mengumpulkan data, peneliti masih dapat menggunakan beberapa metode statistik untuk mengendalikan perancu yang telah diukur dengan memadai.',
        'Stratifikasi membagi peserta ke dalam kelompok berdasarkan faktor perancu, kemudian menghitung ukuran asosiasi secara terpisah pada setiap strata. Hasil dapat dibandingkan atau digabungkan menggunakan metode yang sesuai.',
        'Standardisasi menghitung ukuran hasil yang telah disesuaikan terhadap distribusi karakteristik tertentu. Metode ini membantu membandingkan populasi yang memiliki struktur karakteristik berbeda.',
        'Regresi multivariabel memasukkan paparan dan variabel perancu yang dipilih ke dalam satu model statistik. Contohnya adalah regresi linear, regresi logistik, atau model lain sesuai jenis hasil penelitian.',
        'Metode propensity score juga dapat digunakan, misalnya melalui matching, stratifikasi, pembobotan, atau penyesuaian. Metode ini membantu menyeimbangkan faktor perancu yang terukur, tetapi tidak otomatis mengatasi perancu yang tidak diukur.',
        'Semua metode tersebut memiliki asumsi. Pemilihan metode harus mengikuti pertanyaan penelitian, struktur kausal, karakteristik data, dan jenis estimasi yang ingin diperoleh.',
      ],
      points: [
        'Stratifikasi: membandingkan hubungan dalam kelompok yang lebih sebanding.',
        'Standardisasi: menyesuaikan estimasi terhadap distribusi karakteristik tertentu.',
        'Regresi multivariabel: mengendalikan beberapa variabel dalam model.',
        'Propensity score: membantu menyeimbangkan faktor perancu yang terukur.',
      ],
    },
    {
      title: '9. Contoh Numerik: Mengapa Penyesuaian Diperlukan?',
      paragraphs: [
        'Bayangkan peneliti ingin mengetahui hubungan antara aktivitas fisik dan hipertensi. Data awal menunjukkan bahwa kelompok yang aktif memiliki risiko hipertensi lebih rendah dibandingkan kelompok yang tidak aktif.',
        'Namun, kelompok aktif ternyata lebih banyak terdiri dari peserta berusia lebih muda. Usia sendiri berkaitan dengan risiko hipertensi. Dengan demikian, sebagian perbedaan risiko yang terlihat mungkin dijelaskan oleh perbedaan usia.',
        'Peneliti kemudian menghitung hubungan aktivitas fisik dan hipertensi secara terpisah pada kelompok usia yang lebih muda dan lebih tua. Jika hubungan dalam setiap kelompok lebih serupa dibandingkan estimasi gabungan awal, hal tersebut dapat menunjukkan adanya perancuan oleh usia.',
        'Contoh ini menggambarkan bagaimana perbedaan komposisi kelompok dapat memengaruhi estimasi. Angka yang telah disesuaikan tidak otomatis merupakan efek kausal; interpretasinya tetap bergantung pada asumsi dan kualitas pengukuran.',
      ],
    },
    {
      title: '10. Residual Confounding: Perancu yang Masih Tersisa',
      paragraphs: [
        'Pengendalian statistik tidak selalu menghilangkan seluruh perancuan. Residual confounding adalah perancuan yang masih tersisa setelah penyesuaian dilakukan.',
        'Hal ini dapat terjadi ketika variabel perancu tidak diukur sama sekali, diukur dengan kurang akurat, atau dimasukkan ke dalam kategori yang terlalu sederhana.',
        'Misalnya, peneliti hanya mengukur aktivitas fisik sebagai aktif dan tidak aktif. Padahal, durasi, intensitas, frekuensi, dan jenis aktivitas dapat sangat berbeda di dalam masing-masing kelompok.',
        'Perancu juga dapat tersisa jika model statistik tidak menggambarkan hubungan variabel dengan tepat. Karena itu, penyesuaian tidak boleh dianggap sebagai jaminan bahwa semua bias telah hilang.',
        'Peneliti dapat melakukan analisis sensitivitas untuk menilai seberapa kuat hasil penelitian terhadap kemungkinan adanya perancu yang tidak terukur. Namun, analisis tersebut tetap bergantung pada asumsi yang harus dijelaskan.',
      ],
      points: [
        'Perancu tidak diukur.',
        'Perancu diukur secara tidak akurat.',
        'Kategori variabel terlalu sederhana.',
        'Model statistik tidak sesuai dengan hubungan sebenarnya.',
      ],
    },
    {
      title: '11. Kesalahan Umum dalam Mengendalikan Perancu',
      paragraphs: [
        'Kesalahan pertama adalah memasukkan semua variabel ke dalam model tanpa mempertimbangkan hubungan kausal. Strategi tersebut dapat menimbulkan overadjustment atau collider bias.',
        'Kesalahan kedua adalah memilih variabel hanya berdasarkan nilai p. Tidak ditemukannya hubungan statistik dalam sampel bukan bukti bahwa variabel tersebut tidak berperan sebagai perancu.',
        'Kesalahan ketiga adalah menganggap perubahan besar estimasi setelah penyesuaian sebagai satu-satunya bukti perancuan. Perubahan estimasi juga dapat dipengaruhi oleh skala pengukuran, karakteristik model, dan faktor lain.',
        'Kesalahan keempat adalah menganggap randomisasi selalu menjamin kelompok seimbang dalam setiap sampel. Randomisasi menyeimbangkan faktor secara rata-rata dalam pengulangan, tetapi ketidakseimbangan tetap dapat terjadi dalam satu penelitian.',
        'Kesalahan kelima adalah menganggap penyesuaian statistik dapat memperbaiki seluruh masalah penelitian. Penyesuaian tidak otomatis mengatasi bias seleksi, kesalahan pengukuran, atau perancu yang tidak terukur.',
      ],
      points: [
        'Jangan memasukkan semua variabel secara otomatis.',
        'Jangan memilih perancu hanya berdasarkan nilai p.',
        'Gunakan pengetahuan bidang dan asumsi kausal.',
        'Jelaskan variabel yang disesuaikan beserta alasannya.',
      ],
    },
    {
      title: '12. Contoh dalam Penelitian Gizi dan Kesehatan Lansia',
      paragraphs: [
        'Bayangkan sebuah penelitian ingin mengetahui apakah kebiasaan konsumsi protein berhubungan dengan kekuatan otot pada perempuan lanjut usia.',
        'Peneliti menemukan bahwa peserta dengan asupan protein lebih tinggi cenderung memiliki kekuatan otot yang lebih baik. Namun, kelompok tersebut mungkin juga lebih aktif secara fisik dan memiliki kondisi kesehatan yang lebih baik.',
        'Aktivitas fisik dapat berhubungan dengan pola makan dan kekuatan otot. Kondisi kesehatan juga dapat memengaruhi kemampuan seseorang untuk makan dengan baik sekaligus mempertahankan kekuatan otot.',
        'Peneliti perlu menentukan apakah variabel tersebut merupakan perancu, mediator, atau bagian dari struktur kausal lainnya. Misalnya, jika aktivitas fisik merupakan penyebab bersama paparan dan hasil sebelum periode pengamatan, aktivitas fisik dapat menjadi kandidat perancu. Namun, jika aktivitas fisik berubah sebagai akibat dari intervensi nutrisi, perannya dapat berbeda.',
        'Selain itu, usia, penyakit penyerta, status sosial ekonomi, kondisi gigi, kemampuan menelan, dan akses terhadap makanan dapat menjadi faktor penting yang perlu dipertimbangkan berdasarkan pertanyaan serta rancangan penelitian.',
        'Dengan memahami struktur hubungan antarvariabel, peneliti dapat memilih penyesuaian yang lebih tepat dan menghindari kesimpulan bahwa asupan protein sendirilah yang menjelaskan seluruh perbedaan kekuatan otot.',
      ],
    },
    {
      title: '13. Dari Analisis Menuju Kesimpulan',
      paragraphs: [
        'Tujuan pengendalian perancu bukan sekadar menghasilkan angka yang berbeda dari analisis awal. Tujuannya adalah membangun perbandingan yang lebih sebanding sehingga estimasi hubungan paparan dan hasil lebih mendekati pertanyaan kausal yang ingin dijawab.',
        'Peneliti perlu menjelaskan faktor yang dikendalikan, alasan pemilihannya, metode yang digunakan, dan keterbatasan yang masih ada.',
        'Kesimpulan yang baik tidak menyatakan bahwa seluruh perancu telah dihilangkan hanya karena model statistik telah disesuaikan. Kesimpulan perlu mencerminkan kekuatan rancangan penelitian, kualitas pengukuran, dan asumsi yang digunakan.',
      ],
    },
  ],

  example:
    'Sebuah penelitian ingin mengetahui hubungan aktivitas fisik dengan hipertensi pada perempuan berusia 60 tahun ke atas. Hasil awal menunjukkan bahwa perempuan yang lebih aktif memiliki risiko hipertensi lebih rendah. Namun, kelompok aktif ternyata lebih banyak terdiri dari peserta berusia 60–69 tahun, sedangkan kelompok kurang aktif lebih banyak terdiri dari peserta berusia 70 tahun ke atas. Karena usia dapat memengaruhi aktivitas fisik dan risiko hipertensi, usia merupakan kandidat perancu. Peneliti dapat menggunakan stratifikasi atau metode penyesuaian yang sesuai untuk membandingkan kelompok dengan distribusi usia yang lebih sebanding. Namun, hasil yang telah disesuaikan tetap perlu ditafsirkan dengan mempertimbangkan faktor lain dan kemungkinan perancu yang tidak terukur.',

  takeaways: [
    'Perancu adalah faktor yang dapat mendistorsi hubungan antara paparan dan hasil.',
    'Perancuan dapat menciptakan asosiasi semu, memperbesar, memperkecil, atau menyamarkan hubungan.',
    'Identifikasi perancu membutuhkan pemahaman kausal, bukan sekadar korelasi statistik.',
    'Perancu berbeda dari mediator dan collider karena memiliki posisi berbeda dalam struktur kausal.',
    'DAG membantu memvisualisasikan hubungan antarvariabel dan merencanakan penyesuaian.',
    'Randomisasi, restriction, dan matching dapat digunakan pada tahap desain.',
    'Stratifikasi, standardisasi, regresi, dan propensity score dapat digunakan pada tahap analisis.',
    'Penyesuaian statistik tidak otomatis mengatasi perancu yang tidak terukur atau kesalahan pengukuran.',
    'Variabel tidak boleh dimasukkan ke dalam model secara otomatis tanpa mempertimbangkan struktur kausal.',
  ],

  quiz: {
    question:
      'Peneliti menemukan hubungan antara aktivitas fisik dan hipertensi pada perempuan lanjut usia. Kelompok yang aktif lebih banyak berusia 60–69 tahun, sedangkan kelompok yang kurang aktif lebih banyak berusia 70 tahun ke atas. Usia juga berhubungan dengan risiko hipertensi. Apa peran usia yang paling mungkin dalam contoh ini?',
    options: [
      'Kandidat faktor perancu',
      'Mediator yang pasti berada pada jalur aktivitas fisik menuju hipertensi',
      'Collider yang harus selalu dikendalikan',
      'Outcome penelitian',
    ],
    answer: 'Kandidat faktor perancu',
    explanation:
      'Usia berhubungan dengan distribusi aktivitas fisik dan risiko hipertensi. Karena itu, usia dapat mencampuradukkan hubungan yang diamati antara aktivitas fisik dan hipertensi. Peneliti perlu memeriksa struktur kausal dan waktu pengukuran sebelum menetapkan metode penyesuaian.',
  },

  glossary: [
    {
      term: 'Perancu (Confounding)',
      definition:
        'Distorsi hubungan antara paparan dan hasil akibat pengaruh faktor lain dalam struktur kausal yang relevan.',
    },
    {
      term: 'Faktor perancu (Confounder)',
      definition:
        'Variabel yang menjadi penyebab bersama paparan dan hasil, atau berperan sebagai faktor perancu berdasarkan struktur kausal penelitian.',
    },
    {
      term: 'Paparan (Exposure)',
      definition:
        'Faktor, karakteristik, perilaku, atau intervensi yang hubungan atau pengaruhnya terhadap hasil ingin diteliti.',
    },
    {
      term: 'Hasil (Outcome)',
      definition:
        'Kondisi, kejadian, atau ukuran kesehatan yang menjadi fokus penelitian.',
    },
    {
      term: 'Mediator (Mediator)',
      definition:
        'Variabel yang berada pada jalur kausal antara paparan dan hasil.',
    },
    {
      term: 'Collider',
      definition:
        'Variabel yang dipengaruhi oleh dua atau lebih variabel lain. Mengondisikan collider dapat membuka jalur hubungan nonkausal.',
    },
    {
      term: 'DAG (Directed Acyclic Graph)',
      definition:
        'Diagram yang menggambarkan asumsi hubungan kausal antarvariabel menggunakan panah yang memiliki arah dan tidak membentuk siklus.',
    },
    {
      term: 'Stratifikasi (Stratification)',
      definition:
        'Metode yang membagi data ke dalam kelompok berdasarkan karakteristik tertentu untuk membandingkan estimasi hubungan.',
    },
    {
      term: 'Standardisasi (Standardization)',
      definition:
        'Metode untuk menghitung ukuran yang disesuaikan terhadap distribusi karakteristik populasi tertentu.',
    },
    {
      term: 'Regresi multivariabel (Multivariable Regression)',
      definition:
        'Metode statistik yang memperhitungkan beberapa variabel penjelas dalam satu model.',
    },
    {
      term: 'Propensity Score',
      definition:
        'Probabilitas seseorang menerima paparan atau intervensi berdasarkan karakteristik yang diukur sebelum paparan.',
    },
    {
      term: 'Residual Confounding',
      definition:
        'Perancuan yang masih tersisa setelah penyesuaian, misalnya akibat variabel yang tidak diukur atau diukur secara tidak akurat.',
    },
    {
      term: 'Overadjustment',
      definition:
        'Penyesuaian berlebihan yang dapat terjadi ketika peneliti mengendalikan variabel yang seharusnya tidak dikendalikan untuk estimasi efek yang dituju.',
    },
    {
      term: 'Collider Bias',
      definition:
        'Bias yang muncul ketika pengondisian atau seleksi berdasarkan collider membuka hubungan nonkausal antarvariabel.',
    },
    {
      term: 'Analisis Sensitivitas (Sensitivity Analysis)',
      definition:
        'Analisis tambahan untuk menilai seberapa kuat kesimpulan penelitian terhadap perubahan asumsi atau kemungkinan sumber bias.',
    },
  ],
}

export default lesson
