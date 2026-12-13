
import type { StudyLesson } from '../lessonTypes'

const lesson: StudyLesson = {
  topic: 'Inferensi Kausal',
  englishTitle: 'Causal Inference',

  introduction:
    'Inferensi kausal adalah proses ilmiah untuk menilai apakah suatu paparan atau intervensi benar-benar menyebabkan perubahan pada hasil kesehatan. Pertanyaan kausal berbeda dari pertanyaan asosiasi. Jika dua hal terjadi bersama, belum tentu salah satunya menyebabkan yang lain. Peneliti perlu mempertimbangkan urutan waktu, kelompok pembanding, faktor perancu, bias, kualitas pengukuran, dan asumsi penelitian. Inferensi kausal tidak hanya bergantung pada satu angka statistik, tetapi pada keseluruhan desain, analisis, dan bukti ilmiah.',

  objectives: [
    'Memahami pengertian dan tujuan inferensi kausal.',
    'Membedakan asosiasi dan hubungan sebab-akibat.',
    'Memahami pentingnya urutan waktu (temporality).',
    'Mengenali konsep counterfactual dan potential outcomes.',
    'Memahami peran kelompok pembanding dalam penelitian kausal.',
    'Membedakan confounder, mediator, dan collider.',
    'Memahami bagaimana bias dapat mengganggu kesimpulan kausal.',
    'Mengenali peran randomisasi dan penelitian observasional.',
    'Memahami asumsi dasar dalam inferensi kausal.',
    'Menafsirkan bukti kausal secara kritis dan bertanggung jawab.',
  ],

  analogy:
    'Bayangkan tanaman di sebuah taman tumbuh lebih subur setelah disiram. Apakah air pasti menjadi penyebabnya? Mungkin iya, tetapi mungkin juga taman tersebut mendapatkan pupuk, sinar matahari yang cukup, dan perawatan lebih baik. Untuk mengetahui pengaruh air, kita perlu membandingkan tanaman yang memiliki kondisi awal serupa, tetapi menerima perlakuan penyiraman yang berbeda. Masalahnya, kita tidak dapat melihat tanaman yang sama tumbuh sekaligus dengan dan tanpa air pada waktu yang sama. Inilah salah satu tantangan utama inferensi kausal.',

  map: [
    'Tentukan pertanyaan sebab-akibat',
    'Tentukan populasi, paparan, pembanding, dan outcome',
    'Pastikan paparan mendahului outcome',
    'Bayangkan kondisi alternatif (counterfactual)',
    'Identifikasi confounder, mediator, dan collider',
    'Evaluasi bias dan kualitas pengukuran',
    'Pilih desain dan metode analisis yang sesuai',
    'Nilai asumsi dan ketidakpastian',
    'Tarik kesimpulan sesuai kekuatan bukti',
  ],

  sections: [
    {
      title: '1. Apa Itu Inferensi Kausal?',
      paragraphs: [
        'Inferensi kausal adalah proses menilai apakah suatu faktor benar-benar berperan menyebabkan perubahan pada faktor lain. Dalam kesehatan masyarakat, pertanyaan kausal sering berbentuk: apakah konsumsi makanan tertentu meningkatkan risiko penyakit? Apakah aktivitas fisik membantu menurunkan tekanan darah? Apakah program edukasi gizi memperbaiki kebiasaan makan?',
        'Pertanyaan seperti ini lebih sulit daripada sekadar menanyakan apakah dua variabel saling berhubungan. Peneliti harus menilai apakah perubahan pada paparan akan menghasilkan perubahan pada outcome, dengan mempertimbangkan kondisi lain yang relevan.',
        'Contohnya, orang yang rutin berjalan kaki mungkin memiliki tekanan darah lebih rendah dibandingkan orang yang jarang berjalan kaki. Namun, kelompok yang rutin berjalan kaki mungkin juga memiliki pola makan lebih baik, tidak merokok, dan memiliki kondisi kesehatan yang berbeda.',
        'Oleh karena itu, inferensi kausal berusaha membedakan hubungan yang benar-benar mencerminkan pengaruh suatu paparan dari hubungan yang muncul karena faktor lain.',
      ],
      points: [
        'Causal inference: proses menilai hubungan sebab-akibat.',
        'Exposure: faktor yang diduga menjadi penyebab atau perlakuan.',
        'Outcome: hasil yang ingin diketahui perubahannya.',
        'Causal effect: perubahan outcome yang disebabkan oleh perubahan paparan.',
        'Tujuannya bukan sekadar menemukan hubungan statistik.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=1200&q=80',
        alt: 'Peneliti melakukan pengamatan ilmiah',
        caption: 'Inferensi kausal membutuhkan evaluasi bukti secara sistematis.',
      },
    },

    {
      title: '2. Asosiasi Tidak Sama dengan Kausalitas',
      paragraphs: [
        'Asosiasi berarti dua variabel ditemukan memiliki hubungan dalam data. Kausalitas berarti perubahan pada satu variabel benar-benar menyebabkan perubahan pada variabel lainnya.',
        'Misalnya, sebuah penelitian menemukan bahwa orang yang membeli lebih banyak es krim juga lebih sering mengalami sengatan matahari. Apakah es krim menyebabkan sengatan matahari? Tidak. Ada faktor lain, yaitu cuaca panas atau musim, yang dapat meningkatkan konsumsi es krim sekaligus membuat orang lebih banyak berada di luar ruangan.',
        'Contoh ini menunjukkan bahwa dua hal dapat berkaitan karena dipengaruhi oleh faktor ketiga. Faktor ketiga tersebut dapat disebut sebagai perancu jika memenuhi kondisi sebagai confounder dalam hubungan yang diteliti.',
        'Hubungan juga dapat muncul karena sebab-akibat terbalik (reverse causation), kesalahan pengukuran, bias seleksi, atau variasi acak.',
        'Karena itu, hasil yang menunjukkan asosiasi merupakan petunjuk untuk penyelidikan lebih lanjut, bukan bukti otomatis bahwa satu faktor menyebabkan faktor lainnya.',
      ],
      points: [
        'Association: dua variabel ditemukan saling berhubungan.',
        'Causation: perubahan pada satu faktor menyebabkan perubahan pada faktor lain.',
        'Confounding: faktor ketiga mencampurkan hubungan yang diamati.',
        'Reverse causation: arah hubungan sebab-akibat mungkin terbalik.',
        'Bias dan kebetulan juga dapat menghasilkan asosiasi yang menyesatkan.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=80',
        alt: 'Pantai saat cuaca cerah dan panas',
        caption: 'Cuaca panas dapat memengaruhi beberapa perilaku sekaligus, sehingga menimbulkan asosiasi yang bukan hubungan sebab-akibat langsung.',
      },
    },

    {
      title: '3. Temporality: Penyebab Harus Mendahului Akibat',
      paragraphs: [
        'Temporality atau urutan waktu adalah prinsip dasar dalam inferensi kausal. Jika suatu paparan diklaim menyebabkan penyakit, paparan tersebut harus terjadi sebelum penyakit muncul.',
        'Contohnya, peneliti ingin mengetahui apakah kebiasaan konsumsi garam tinggi meningkatkan risiko hipertensi. Peneliti perlu mengetahui kebiasaan konsumsi garam peserta sebelum hipertensi terjadi, bukan hanya mengukurnya setelah diagnosis.',
        'Masalah dapat muncul jika penyakit memengaruhi perilaku peserta. Seseorang yang baru didiagnosis hipertensi mungkin mulai mengurangi konsumsi garam karena anjuran dokter. Jika peneliti hanya mengukur pola makan setelah diagnosis, orang dengan hipertensi justru mungkin terlihat mengonsumsi garam lebih sedikit.',
        'Keadaan tersebut dapat menghasilkan reverse causation. Oleh karena itu, informasi tentang waktu paparan, perubahan perilaku, dan waktu munculnya outcome sangat penting.',
        'Walaupun temporality merupakan syarat penting, urutan waktu saja belum cukup untuk membuktikan sebab-akibat. Peneliti tetap harus mempertimbangkan perancu dan penjelasan alternatif.',
      ],
      points: [
        'Temporality: paparan terjadi sebelum outcome.',
        'Perhatikan waktu awal paparan dan waktu munculnya penyakit.',
        'Perubahan perilaku akibat diagnosis dapat menyebabkan reverse causation.',
        'Data longitudinal sering membantu memahami urutan waktu.',
        'Urutan waktu penting, tetapi bukan satu-satunya syarat kausalitas.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=1200&q=80',
        alt: 'Kalender dan perencanaan waktu',
        caption: 'Urutan waktu membantu menentukan apakah paparan mendahului outcome.',
      },
    },

    {
      title: '4. Counterfactual: Bagaimana Jika Paparan Berbeda?',
      paragraphs: [
        'Salah satu konsep paling penting dalam inferensi kausal adalah counterfactual. Counterfactual merupakan keadaan alternatif yang secara konsep akan dialami seseorang jika ia berada dalam kondisi paparan yang berbeda.',
        'Bayangkan seorang perempuan lanjut usia mengikuti program olahraga selama tiga bulan. Setelah program selesai, tekanan darahnya menurun. Kita ingin mengetahui apakah penurunan tersebut benar-benar disebabkan oleh program olahraga.',
        'Secara konsep, kita ingin membandingkan dua keadaan: tekanan darah perempuan tersebut jika mengikuti program olahraga dan tekanan darah perempuan yang sama jika tidak mengikuti program pada periode yang sama.',
        'Masalahnya, kita tidak dapat mengamati kedua keadaan tersebut secara bersamaan pada orang yang sama dalam kondisi yang sama. Ketika ia mengikuti program, kita hanya mengamati hasil setelah mengikuti program. Hasil yang akan terjadi jika ia tidak mengikuti program merupakan counterfactual yang tidak terlihat.',
        'Karena itu, penelitian berusaha membangun kelompok pembanding yang dapat memperkirakan keadaan alternatif tersebut. Kelompok pembanding yang baik membantu mendekati pertanyaan: apa yang mungkin terjadi jika intervensi tidak diberikan?',
      ],
      points: [
        'Counterfactual: hasil alternatif yang secara konsep akan terjadi pada kondisi paparan berbeda.',
        'Seseorang tidak dapat diamati sekaligus dalam dua kondisi yang saling bertentangan pada waktu yang sama.',
        'Masalah ini dikenal sebagai fundamental problem of causal inference.',
        'Kelompok pembanding membantu memperkirakan hasil alternatif.',
        'Kualitas pembanding sangat penting untuk menilai efek kausal.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1490730141103-6cac27aaab94?w=1200&q=80',
        alt: 'Jalur jalan yang bercabang menjadi dua arah',
        caption: 'Counterfactual membayangkan dua kemungkinan hasil dari kondisi paparan yang berbeda.',
      },
    },

    {
      title: '5. Potential Outcomes: Dua Kemungkinan Hasil',
      paragraphs: [
        'Kerangka potential outcomes menjelaskan inferensi kausal menggunakan hasil yang mungkin terjadi di bawah kondisi paparan yang berbeda.',
        'Misalnya, Y(1) adalah hasil kesehatan yang mungkin terjadi jika seseorang menerima intervensi, sedangkan Y(0) adalah hasil yang mungkin terjadi jika orang tersebut tidak menerima intervensi.',
        'Efek kausal individu secara konsep adalah selisih antara Y(1) dan Y(0). Namun, kita hanya dapat mengamati salah satunya pada orang yang sama dalam periode dan kondisi yang sama. Hasil lainnya tetap tidak teramati.',
        'Dalam penelitian, peneliti biasanya tidak hanya tertarik pada efek satu individu. Mereka ingin memperkirakan efek rata-rata pada kelompok atau populasi, misalnya average treatment effect (ATE).',
        'ATE adalah rata-rata perbedaan potential outcomes antara kondisi intervensi dan tanpa intervensi pada populasi yang ditentukan. Interpretasinya harus selalu menyebutkan populasi, intervensi, pembanding, outcome, dan periode waktu.',
      ],
      points: [
        'Y(1): hasil potensial ketika menerima paparan atau intervensi.',
        'Y(0): hasil potensial ketika tidak menerima paparan atau intervensi.',
        'Efek kausal individu: perbedaan Y(1) dan Y(0).',
        'ATE: rata-rata efek kausal pada populasi yang ditentukan.',
        'Hasil potensial yang tidak diamati menjadi tantangan utama penelitian kausal.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1200&q=80',
        alt: 'Peneliti membandingkan dokumen dan data penelitian',
        caption: 'Kerangka potential outcomes membandingkan hasil dari kondisi intervensi yang berbeda.',
      },
    },

    {
      title: '6. Confounder, Mediator, dan Collider',
      paragraphs: [
        'Dalam hubungan kausal, tidak semua variabel ketiga memiliki fungsi yang sama. Tiga konsep yang penting untuk dipahami adalah confounder, mediator, dan collider.',
        'Confounder adalah faktor yang berkaitan dengan paparan dan outcome serta bukan bagian dari jalur kausal yang sedang dipelajari. Contohnya, usia dapat berhubungan dengan aktivitas fisik dan risiko penyakit jantung. Jika tidak diperhitungkan, usia dapat mencampurkan hubungan aktivitas fisik dengan penyakit jantung.',
        'Mediator adalah variabel yang berada pada jalur pengaruh paparan terhadap outcome. Misalnya, program aktivitas fisik dapat meningkatkan kebugaran, kemudian kebugaran membantu memperbaiki tekanan darah. Dalam contoh ini, kebugaran dapat menjadi mediator.',
        'Collider adalah variabel yang dipengaruhi oleh dua variabel lain. Mengondisikan atau memilih peserta berdasarkan collider dapat menciptakan hubungan yang sebelumnya tidak ada atau mengubah hubungan yang sedang diteliti.',
        'Ketiganya harus diperlakukan berbeda. Mengendalikan semua variabel yang tersedia tanpa memahami hubungan kausal dapat menimbulkan bias. Peneliti perlu menentukan variabel mana yang perlu disesuaikan berdasarkan pertanyaan dan struktur kausal yang masuk akal.',
      ],
      points: [
        'Confounder: faktor yang mencampurkan hubungan paparan dan outcome.',
        'Mediator: variabel yang berada di antara paparan dan outcome.',
        'Collider: variabel yang dipengaruhi oleh dua atau lebih faktor.',
        'Mengendalikan mediator dapat mengubah efek total yang ingin diestimasi.',
        'Mengendalikan collider dapat menimbulkan collider bias.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200&q=80',
        alt: 'Diagram dan informasi yang saling terhubung',
        caption: 'Hubungan antarvariabel perlu dipahami sebelum menentukan variabel yang dikendalikan.',
      },
    },

    {
      title: '7. Diagram Kausal dan Directed Acyclic Graph (DAG)',
      paragraphs: [
        'Directed Acyclic Graph atau DAG adalah diagram yang digunakan untuk menggambarkan dugaan hubungan sebab-akibat antarvariabel. Diagram ini terdiri dari titik atau node yang mewakili variabel dan panah yang menunjukkan arah hubungan kausal yang diasumsikan.',
        'Misalnya, usia dapat memengaruhi aktivitas fisik dan risiko penyakit jantung. Aktivitas fisik juga mungkin memengaruhi risiko penyakit jantung. Diagram sederhana dapat menunjukkan hubungan tersebut menggunakan tiga node dan beberapa panah.',
        'DAG membantu peneliti menjelaskan asumsi kausal secara terbuka. Dengan melihat diagram, peneliti dapat memikirkan variabel mana yang perlu dikendalikan, mana yang tidak perlu, dan apakah ada risiko bias akibat mengendalikan variabel tertentu.',
        'DAG bukan bukti bahwa hubungan kausal tersebut benar. Diagram menggambarkan asumsi dan pengetahuan yang digunakan peneliti untuk merencanakan analisis. Jika asumsi keliru, strategi analisis juga dapat menjadi keliru.',
      ],
      points: [
        'DAG: diagram yang menggambarkan asumsi hubungan kausal.',
        'Node: titik yang mewakili variabel.',
        'Arrow: panah yang menunjukkan arah hubungan kausal.',
        'Acyclic: diagram tidak memiliki jalur panah yang membentuk lingkaran tertutup.',
        'DAG membantu menentukan strategi pengendalian perancu.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=1200&q=80',
        alt: 'Diagram dan struktur pemikiran analitis',
        caption: 'Diagram kausal membantu memetakan asumsi hubungan antarvariabel.',
      },
    },

    {
      title: '8. Randomisasi dan Inferensi Kausal',
      paragraphs: [
        'Randomisasi adalah proses menempatkan peserta ke kelompok intervensi atau pembanding secara acak. Dalam randomized controlled trial, proses ini membantu membuat kelompok menjadi sebanding pada awal penelitian, terutama ketika jumlah peserta memadai.',
        'Randomisasi dapat menyeimbangkan faktor perancu yang diketahui maupun yang belum diketahui secara rata-rata. Karena itu, randomisasi merupakan salah satu cara kuat untuk mengurangi perancu dalam penelitian intervensi.',
        'Contohnya, peneliti ingin mengetahui apakah program edukasi gizi meningkatkan kualitas pola makan. Peserta dialokasikan secara acak ke kelompok yang menerima edukasi dan kelompok pembanding. Setelah periode tertentu, hasil kedua kelompok dibandingkan.',
        'Namun, randomisasi tidak menjamin bahwa semua masalah penelitian hilang. Bias dapat tetap muncul karena peserta keluar dari penelitian, ketidakpatuhan terhadap intervensi, kesalahan pengukuran, atau penerapan hasil yang tidak sesuai dengan populasi lain.',
        'Randomisasi juga tidak selalu etis atau praktis. Peneliti tidak boleh secara sengaja memberikan paparan berbahaya hanya untuk menguji efeknya.',
      ],
      points: [
        'Randomisasi membantu menyeimbangkan faktor perancu pada awal penelitian.',
        'RCT dapat memberikan bukti kuat untuk efek intervensi.',
        'Jumlah peserta dan pelaksanaan penelitian tetap memengaruhi kualitas hasil.',
        'Loss to follow-up dan ketidakpatuhan tetap harus diperhatikan.',
        'Intervensi harus aman dan etis.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1200&q=80',
        alt: 'Penelitian kesehatan dengan pemeriksaan peserta',
        caption: 'Randomisasi membantu membangun kelompok pembanding dalam penelitian eksperimental.',
      },
    },

    {
      title: '9. Inferensi Kausal dalam Studi Observasional',
      paragraphs: [
        'Tidak semua pertanyaan kausal dapat dijawab melalui eksperimen. Dalam banyak penelitian kesehatan masyarakat, peneliti tidak dapat secara etis atau praktis mengalokasikan paparan kepada peserta.',
        'Contohnya, peneliti tidak dapat secara sengaja meminta sebagian orang merokok selama bertahun-tahun untuk mengetahui apakah kebiasaan tersebut menyebabkan penyakit. Peneliti harus menggunakan data observasional dan metode yang sesuai.',
        'Dalam studi observasional, peneliti perlu mengumpulkan informasi tentang faktor perancu yang relevan, menggunakan definisi paparan dan outcome yang jelas, dan memilih strategi analisis yang sesuai dengan struktur kausal.',
        'Metode seperti stratifikasi, regresi, standardisasi, propensity score, dan inverse probability weighting dapat digunakan dalam situasi tertentu. Namun, metode tersebut bergantung pada kualitas data dan asumsi yang harus diperiksa.',
        'Penyesuaian statistik tidak otomatis menghilangkan perancu yang tidak diukur, kesalahan pengukuran, atau bias seleksi. Oleh karena itu, hasil studi observasional tetap membutuhkan interpretasi yang hati-hati.',
      ],
      points: [
        'Studi observasional dapat berkontribusi pada inferensi kausal.',
        'Paparan tidak ditetapkan oleh peneliti.',
        'Perancu perlu diidentifikasi berdasarkan pertanyaan kausal.',
        'Metode statistik membantu jika asumsi dan kualitas data memadai.',
        'Unmeasured confounding tetap menjadi kemungkinan keterbatasan.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=80',
        alt: 'Analisis data observasional',
        caption: 'Data observasional dapat dianalisis untuk memperkirakan hubungan kausal dengan asumsi yang tepat.',
      },
    },

    {
      title: '10. Asumsi Dasar dalam Inferensi Kausal',
      paragraphs: [
        'Inferensi kausal dari data observasional membutuhkan asumsi tertentu. Asumsi ini membantu menjelaskan kapan perbandingan yang dibuat dapat ditafsirkan sebagai efek kausal.',
        'Pertama adalah exchangeability atau keterbandingan. Secara sederhana, setelah faktor perancu yang relevan diperhitungkan, kelompok paparan yang dibandingkan diharapkan tidak memiliki perbedaan sistematis lain yang memengaruhi outcome.',
        'Kedua adalah positivity. Setiap kelompok dengan karakteristik tertentu harus memiliki kemungkinan untuk berada dalam kondisi paparan yang dibandingkan. Jika semua orang dalam suatu kelompok karakteristik hanya menerima satu jenis paparan, efek perbandingan untuk kelompok tersebut sulit diperkirakan dari data.',
        'Ketiga adalah consistency. Paparan atau intervensi harus didefinisikan dengan jelas sehingga kondisi yang dibandingkan memiliki makna yang konsisten. Misalnya, program olahraga perlu menjelaskan jenis, intensitas, dan durasinya.',
        'Dalam analisis tertentu, peneliti juga perlu mempertimbangkan tidak adanya interferensi yang relevan, yaitu kondisi ketika intervensi yang diterima satu peserta memengaruhi outcome peserta lain. Asumsi ini dapat menjadi penting dalam program berbasis komunitas.',
      ],
      points: [
        'Exchangeability: kelompok dapat dibandingkan setelah faktor yang relevan diperhitungkan.',
        'Positivity: terdapat peluang menerima setiap kondisi paparan yang dibandingkan.',
        'Consistency: paparan atau intervensi didefinisikan dengan jelas.',
        'No interference: paparan satu peserta tidak mengubah outcome peserta lain dalam asumsi sederhana tertentu.',
        'Asumsi perlu dijelaskan dan dinilai, bukan hanya dianggap benar.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1200&q=80',
        alt: 'Peneliti memeriksa dan mengevaluasi dokumen penelitian',
        caption: 'Asumsi yang mendasari analisis harus dinilai secara terbuka.',
      },
    },

    {
      title: '11. Menilai Kekuatan Bukti Kausal',
      paragraphs: [
        'Tidak ada satu angka statistik atau satu desain penelitian yang selalu dapat membuktikan kausalitas. Peneliti perlu menilai keseluruhan bukti yang tersedia.',
        'Beberapa hal yang dapat dipertimbangkan adalah apakah paparan mendahului outcome, seberapa besar asosiasinya, seberapa tepat estimasinya, apakah hasil konsisten pada penelitian lain, dan apakah terdapat mekanisme yang masuk akal.',
        'Kriteria Bradford Hill, seperti temporality, consistency, strength, biological plausibility, dan dose-response, dapat membantu proses berpikir mengenai kausalitas. Namun, kriteria tersebut bukan daftar centang yang secara otomatis membuktikan sebab-akibat.',
        'Peneliti juga perlu mempertimbangkan kualitas desain, risiko bias, perancu yang belum diukur, kesalahan pengukuran, serta apakah hasil dapat diterapkan pada populasi yang sedang dipelajari.',
        'Kesimpulan kausal sebaiknya proporsional dengan bukti. Jika bukti masih terbatas, peneliti dapat menyatakan bahwa hasil menunjukkan asosiasi yang konsisten dengan kemungkinan hubungan kausal, tetapi belum cukup untuk memastikan sebab-akibat.',
      ],
      points: [
        'Periksa urutan waktu.',
        'Nilai besarnya asosiasi dan ketepatan estimasi.',
        'Periksa konsistensi hasil dari berbagai penelitian.',
        'Pertimbangkan mekanisme biologis dan konteks.',
        'Evaluasi bias dan perancu.',
        'Jelaskan ketidakpastian dan keterbatasan.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=80',
        alt: 'Peneliti mengevaluasi hasil analisis data',
        caption: 'Kekuatan bukti kausal dinilai dari keseluruhan bukti, bukan satu hasil statistik.',
      },
    },

    {
      title: '12. Contoh Inferensi Kausal dalam Penelitian Gizi dan Lansia',
      paragraphs: [
        'Bayangkan seorang peneliti ingin mengetahui apakah aktivitas fisik dapat membantu menurunkan tekanan darah pada perempuan berusia 60 tahun ke atas.',
        'Pertama, peneliti menentukan populasi, jenis aktivitas fisik, kelompok pembanding, tekanan darah sebagai outcome, dan periode pengamatan. Misalnya, intervensinya adalah program berjalan kaki terstruktur selama 12 minggu.',
        'Selanjutnya, peneliti mempertimbangkan faktor yang mungkin memengaruhi aktivitas fisik dan tekanan darah, seperti usia, kondisi kesehatan awal, konsumsi garam, penggunaan obat, dan status sosial ekonomi.',
        'Jika peserta dialokasikan secara acak, penelitian dapat mengurangi perancu pada awal penelitian. Jika menggunakan data observasional, peneliti perlu mengukur faktor perancu yang relevan dan memilih metode analisis yang sesuai.',
        'Setelah penelitian selesai, peneliti membandingkan perubahan tekanan darah, menilai ketidakpastian estimasi, memeriksa peserta yang keluar, dan mempertimbangkan keterbatasan penelitian.',
        'Kesimpulan akhirnya harus menjelaskan efek yang diperkirakan, populasi yang diteliti, jenis program, dan periode pengamatan. Hasil tidak boleh digeneralisasikan tanpa mempertimbangkan apakah kondisi populasi lain serupa.',
      ],
      points: [
        'Populasi: perempuan berusia 60 tahun ke atas.',
        'Exposure/intervensi: program berjalan kaki terstruktur.',
        'Comparison: tidak mengikuti program atau menerima program pembanding.',
        'Outcome: perubahan tekanan darah.',
        'Confounder potensial: usia, kondisi awal, obat, konsumsi garam, dan faktor sosial ekonomi.',
        'Interpretasi: menilai efek intervensi dengan mempertimbangkan kualitas desain dan asumsi.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1538805060514-97d9cc17730c?w=1200&q=80',
        alt: 'Orang melakukan aktivitas berjalan dan olahraga ringan',
        caption: 'Program aktivitas fisik dapat menjadi pertanyaan kausal dalam penelitian kesehatan lansia.',
      },
    },
  ],

  example:
    'Sebuah penelitian ingin mengetahui apakah program berjalan kaki selama 12 minggu dapat menurunkan tekanan darah pada perempuan lanjut usia. Peneliti membandingkan kelompok yang mengikuti program dengan kelompok pembanding. Jika tekanan darah kelompok program turun lebih banyak, hasil tersebut menunjukkan kemungkinan efek intervensi. Namun, peneliti tetap harus memeriksa apakah kelompok sebanding pada awal penelitian, apakah peserta mengikuti program, apakah ada peserta yang keluar, dan apakah pengukuran dilakukan dengan cara yang sama. Jika penelitian menggunakan desain observasional, faktor seperti usia, konsumsi garam, obat, dan kondisi kesehatan awal juga perlu dipertimbangkan. Kesimpulan kausal harus mengikuti kekuatan desain, asumsi, dan kualitas bukti yang tersedia.',

  takeaways: [
    'Inferensi kausal berusaha mengetahui apakah suatu paparan menyebabkan perubahan pada outcome.',
    'Asosiasi tidak otomatis membuktikan hubungan sebab-akibat.',
    'Temporality berarti paparan harus mendahului outcome.',
    'Counterfactual menggambarkan hasil alternatif yang tidak dapat diamati sekaligus pada orang yang sama.',
    'Potential outcomes menggunakan konsep Y(1) dan Y(0) untuk menggambarkan hasil di bawah kondisi paparan berbeda.',
    'Kelompok pembanding membantu memperkirakan kondisi alternatif.',
    'Confounder, mediator, dan collider memiliki peran yang berbeda dalam hubungan kausal.',
    'DAG membantu menggambarkan asumsi hubungan sebab-akibat.',
    'Randomisasi dapat mengurangi perancu, tetapi tidak menghilangkan semua bias.',
    'Studi observasional juga dapat digunakan untuk inferensi kausal dengan asumsi dan metode yang sesuai.',
    'Exchangeability, positivity, dan consistency merupakan asumsi penting dalam banyak kerangka inferensi kausal.',
    'Kesimpulan kausal harus sesuai dengan desain, asumsi, dan keseluruhan bukti.',
  ],

  quiz: {
    question:
      'Seorang peneliti menemukan bahwa perempuan lanjut usia yang aktif berjalan kaki memiliki tekanan darah lebih rendah. Namun, kelompok yang aktif juga memiliki konsumsi garam lebih rendah. Apa alasan utama konsumsi garam perlu diperhatikan?',
    options: [
      'Konsumsi garam dapat menjadi faktor perancu jika berhubungan dengan aktivitas fisik dan tekanan darah.',
      'Konsumsi garam selalu menjadi mediator aktivitas fisik.',
      'Konsumsi garam tidak mungkin memengaruhi tekanan darah.',
      'Semua variabel yang dikumpulkan harus selalu dimasukkan ke analisis.',
    ],
    answer:
      'Konsumsi garam dapat menjadi faktor perancu jika berhubungan dengan aktivitas fisik dan tekanan darah.',
    explanation:
      'Konsumsi garam dapat berhubungan dengan tekanan darah dan mungkin juga berbeda antara kelompok aktivitas fisik. Jika kondisi tersebut memenuhi peran sebagai confounder dalam pertanyaan kausal yang diteliti, faktor ini perlu dipertimbangkan. Namun, peneliti tetap harus memahami struktur hubungan antarvariabel sebelum menentukan penyesuaian statistik.',
  },

  glossary: [
    {
      term: 'Causal Inference',
      definition: 'Proses ilmiah untuk menilai apakah suatu paparan atau intervensi menyebabkan perubahan pada outcome.',
    },
    {
      term: 'Association',
      definition: 'Hubungan statistik antara dua variabel yang ditemukan dalam data.',
    },
    {
      term: 'Causation',
      definition: 'Hubungan sebab-akibat ketika perubahan pada suatu faktor menyebabkan perubahan pada faktor lain.',
    },
    {
      term: 'Temporality',
      definition: 'Urutan waktu yang menunjukkan bahwa paparan terjadi sebelum outcome.',
    },
    {
      term: 'Reverse Causation',
      definition: 'Keadaan ketika outcome memengaruhi paparan atau hubungan yang diamati memiliki arah sebab-akibat terbalik.',
    },
    {
      term: 'Counterfactual',
      definition: 'Hasil alternatif yang secara konsep akan terjadi pada kondisi paparan yang berbeda.',
    },
    {
      term: 'Potential Outcomes',
      definition: 'Kerangka yang menggambarkan hasil yang mungkin terjadi di bawah kondisi paparan atau intervensi berbeda.',
    },
    {
      term: 'Y(1)',
      definition: 'Hasil potensial ketika seseorang menerima intervensi atau kondisi paparan yang ditentukan.',
    },
    {
      term: 'Y(0)',
      definition: 'Hasil potensial ketika seseorang tidak menerima intervensi atau berada pada kondisi pembanding.',
    },
    {
      term: 'Average Treatment Effect',
      definition: 'Rata-rata perbedaan hasil potensial antara kondisi intervensi dan pembanding dalam populasi yang ditentukan.',
    },
    {
      term: 'Confounder',
      definition: 'Faktor yang berhubungan dengan paparan dan outcome serta dapat mencampurkan hubungan yang sedang diteliti.',
    },
    {
      term: 'Mediator',
      definition: 'Variabel yang berada pada jalur kausal antara paparan dan outcome.',
    },
    {
      term: 'Collider',
      definition: 'Variabel yang dipengaruhi oleh dua atau lebih variabel lain dalam diagram kausal.',
    },
    {
      term: 'Collider Bias',
      definition: 'Bias yang dapat muncul ketika peneliti mengondisikan atau memilih peserta berdasarkan collider.',
    },
    {
      term: 'Directed Acyclic Graph',
      definition: 'Diagram yang menggunakan node dan panah untuk menggambarkan asumsi hubungan kausal tanpa siklus tertutup.',
    },
    {
      term: 'Randomization',
      definition: 'Proses menempatkan peserta ke kelompok penelitian menggunakan mekanisme acak.',
    },
    {
      term: 'Exchangeability',
      definition: 'Asumsi bahwa kelompok paparan dapat dibandingkan secara kausal setelah faktor yang relevan diperhitungkan.',
    },
    {
      term: 'Positivity',
      definition: 'Asumsi bahwa setiap kelompok karakteristik memiliki peluang menerima kondisi paparan yang dibandingkan.',
    },
    {
      term: 'Consistency',
      definition: 'Asumsi bahwa kondisi paparan atau intervensi didefinisikan dengan cukup jelas sehingga hasil potensial memiliki makna yang konsisten.',
    },
    {
      term: 'Interference',
      definition: 'Keadaan ketika intervensi atau paparan pada satu peserta dapat memengaruhi outcome peserta lain.',
    },
    {
      term: 'Unmeasured Confounding',
      definition: 'Perancu yang tidak diukur atau tidak tersedia dalam data penelitian.',
    },
    {
      term: 'Bradford Hill Considerations',
      definition: 'Sekumpulan pertimbangan yang membantu mengevaluasi bukti hubungan sebab-akibat, bukan daftar syarat mutlak untuk membuktikan kausalitas.',
    },
  ],
}

export default lesson
