import { createStudyLesson } from '../createStudyLesson'

export default createStudyLesson({
  topic: 'Telaah Kritis',
  englishTitle: 'Critical Appraisal',

  introduction:
    'Telaah kritis adalah proses membaca dan mengevaluasi penelitian secara sistematis untuk menentukan apakah bukti yang dihasilkan dapat dipercaya, seberapa besar ketidakpastiannya, dan apakah hasilnya relevan dengan pertanyaan kita. Seorang peneliti tidak cukup hanya mengetahui apa kesimpulan sebuah artikel, tetapi juga harus memahami bagaimana kesimpulan tersebut diperoleh dan apa yang dapat membatasi kebenarannya.',

  objectives: [
    'Memahami tujuan dan pentingnya telaah kritis.',
    'Membedakan membaca artikel ilmiah dengan mengevaluasi kualitas bukti.',
    'Menilai kesesuaian desain penelitian dengan pertanyaan penelitian.',
    'Mengenali risiko bias, perancu, dan kesalahan pengukuran.',
    'Membedakan validitas, presisi, dan signifikansi statistik.',
    'Menilai apakah kesimpulan didukung oleh hasil penelitian.',
    'Menilai relevansi penelitian terhadap populasi dan konteks yang berbeda.',
    "Mengevaluasi validitas, presisi dan relevansi dua studi tesis serta satu artikel pembanding tanpa menyimpulkan lebih jauh dari bukti.",
  ],

  analogy:
    "Membaca artikel seperti memeriksa jembatan sebelum melintasinya. Bukan hanya terlihat bagus; periksa fondasi, bahan dan sambungan. Pada penelitian, fondasi adalah desain, bahan adalah data, dan sambungan adalah cara analisis serta interpretasi.",

  map: [
    'Understand — Pahami pertanyaan penelitian',
    'Evaluate Design — Periksa desain penelitian',
    'Assess Bias — Identifikasi risiko bias',
    'Check Measurement — Periksa kualitas pengukuran',
    'Interpret Results — Nilai ukuran efek dan ketidakpastian',
    'Assess Applicability — Tentukan relevansi hasil',
    'Make Judgment — Buat penilaian berdasarkan alasan',
  ],

  sections: [
    [
      "Jembatan ke tesis S2 — appraisal desain dan pengukuran",
      "WHO Basic Epidemiology bab 3–4: dua studi dalam tesis menggunakan desain potong lintang, sehingga urutan paparan dan outcome tidak dapat dipastikan. Reverse causation mungkin: orang lebih aktif atau lebih sehat dapat lebih mampu merawat, bukan hanya caregiving memengaruhi aktivitas.",
      "Studi 1 kuat dalam pengukuran kuantitatif diet dari FFQ satu minggu (ditinjau dietisien) dan JALSPAQ untuk aktivitas. FAO Dietary Assessment §3.6–3.9 menjelaskan bahwa recall, misreporting, validitas, variasi dan quality control tetap perlu dievaluasi; pemeriksaan dietisien bukan jaminan bebas error.",
      "Studi 1 membatasi perempuan ≥60 tahun karena jumlah caregiver laki-laki kecil; Studi 2 mencakup laki-laki dan kelompok usia lebih muda, tetapi survei web dan instrumen kategorik berbeda. Pertimbangkan selection bias dan generalisasi; jangan menganggap perbedaan hasil disebabkan jenis kelamin tanpa tes interaksi yang tepat.",
      "Tabel 3: metode menyebut 1.168 peserta, kategori orang tua 1.120. Periksa flow diagram dan definisi populasi tiap analisis. Periksa pula penyesuaian model (metode menyebut usia, tabel menyebut usia/jenis kelamin); detail kategori tren, missing, CI dan kode tidak tersedia untuk audit penuh. Ini pertanyaan appraisal, bukan tuduhan kesalahan."
    ],
    [
      "Latihan S3 — appraisal artikel Hiyoshi et al. 2023",
      "Abstrak PubMed PMID 36930838 menjelaskan analisis longitudinal enam gelombang, 57.962 orang usia ≥50 tahun dari 17 negara Eropa (2004–2017), menggunakan fixed-effects logistic models. Pada laki-laki, co-resident caregiving berkaitan dengan unhealthy eating (OR 1,26; 95% CI 1,01–1,58). Ukuran paparan adalah konteks caregiving, bukan kategori jam/minggu tesis.",
      "Pertanyaan validity: bagaimana pengukuran berulang, perubahan status, missing/attrition, seleksi sampel dan kovariat time-varying ditangani? Fixed effects dapat mengurangi confounding yang tidak berubah dalam individu, tetapi tidak menghapus semua confounding.",
      "Pertanyaan relevance: apakah konteks keluarga/layanan di Eropa, usia, definisi pola makan dan kategori care dapat diterapkan pada perempuan lansia di Jepang?",
      "Pertanyaan precision: baca OR dan CI; teliti ukuran efek dan konteks, bukan p saja. Jawaban: artikel memberikan bukti longitudinal pembanding, tetapi tidak secara langsung menjawab durasi caregiving dan outcome kuantitatif Jepang.",
      "Appraisal di sini berbasis abstrak terverifikasi; baca full text dan supplement sebelum menyimpulkan risiko bias. STROBE membantu melihat kelengkapan laporan, tetapi checklist reporting bukan alat penilaian bias atau skor mutu."
    ],
    [
      'Apa perbedaan membaca dan melakukan telaah kritis?',

      'Membaca artikel membantu kita mengetahui informasi yang disampaikan penulis. Telaah kritis melangkah lebih jauh dengan mempertanyakan bagaimana informasi tersebut diperoleh, apakah metode yang digunakan sesuai, apakah terdapat penjelasan alternatif, dan apakah kesimpulannya dapat dipercaya.',

      'Ketika sebuah artikel menyatakan bahwa caregiving berhubungan dengan aktivitas fisik rendah, membaca berarti mengetahui adanya hubungan tersebut. Telaah kritis berarti memeriksa siapa pesertanya, bagaimana aktivitas fisik diukur, faktor apa yang mungkin memengaruhi hubungan tersebut, dan apakah desain penelitian mampu mendukung kesimpulannya.',
    ],

    [
      'Tiga pertanyaan utama dalam telaah kritis',

      'Pertama, apakah metode penelitian menghasilkan estimasi yang dapat dipercaya? Kedua, seberapa besar hasilnya dan seberapa presisi estimasinya? Ketiga, apakah hasil tersebut relevan dengan populasi atau masalah yang sedang kita pelajari? Ketiga pertanyaan ini harus diperiksa secara terpisah.',

      'Seperti membeli timbangan: kita ingin mengetahui apakah alat tersebut mengukur dengan benar, apakah hasilnya konsisten, dan apakah timbangan tersebut cocok untuk benda yang ingin kita ukur.',
    ],

    [
      'Periksa pertanyaan penelitian dan desain yang digunakan',

      'Mulailah dengan mengidentifikasi populasi, paparan atau intervensi, pembanding, serta outcome. Setelah mengetahui pertanyaannya, periksa apakah desain penelitian mampu memberikan jawaban yang sesuai. Tidak ada satu desain yang selalu paling baik untuk semua jenis pertanyaan.',

      'Jika peneliti ingin mengetahui prevalensi aktivitas fisik rendah, studi potong lintang dapat menjadi pilihan yang sesuai. Namun, jika peneliti ingin mengetahui apakah perubahan caregiving mendahului perubahan aktivitas fisik, desain dengan pengukuran dari waktu ke waktu lebih membantu.',
    ],

    [
      'Validitas internal — Apakah hasil dapat dipercaya?',

      'Validitas internal berkaitan dengan seberapa layak estimasi dan kesimpulan penelitian untuk pertanyaan serta populasi yang diteliti. Ancaman terhadap validitas internal dapat berasal dari pemilihan peserta, kesalahan pengukuran, faktor perancu, data hilang, atau metode analisis yang tidak sesuai.',

      'Bayangkan menimbang benda yang sebenarnya memiliki berat 50 kg menggunakan timbangan yang selalu menambahkan 5 kg. Walaupun hasil pengukuran selalu menunjukkan 55 kg, hasil tersebut tetap menyimpang secara sistematis. Konsistensi tidak otomatis berarti benar.',
    ],

    [
      'Selection bias — Apakah peserta dipilih secara tepat?',

      'Periksa bagaimana peserta direkrut, siapa yang dapat mengikuti penelitian, siapa yang tidak berpartisipasi, dan siapa yang dikeluarkan dari analisis. Selection bias dapat terjadi apabila proses tersebut secara sistematis mengubah estimasi yang ingin diperoleh.',

      'Jika penelitian aktivitas fisik perempuan lansia hanya merekrut pengunjung pusat olahraga, peserta mungkin lebih aktif daripada populasi lansia secara umum. Hal ini dapat membatasi keterwakilan sampel dan, dalam kondisi tertentu, juga menyimpangkan estimasi hubungan yang diteliti.',
    ],

    [
      'Information bias — Apakah variabel diukur dengan benar?',

      'Peneliti perlu menggunakan instrumen pengukuran yang sesuai dengan variabel, populasi, dan tujuan penelitian. Periksa bagaimana instrumen dikembangkan, apakah terdapat bukti validitas dan reliabilitas, serta apakah prosedur pengukuran dilakukan secara konsisten.',

      'Dalam penelitian gizi, peserta mungkin kesulitan mengingat seluruh makanan yang dikonsumsi. Jika kesalahan ingatan tersebut berbeda antar kelompok, hubungan antara paparan dan outcome dapat menjadi lebih besar, lebih kecil, atau berubah arah dibandingkan hubungan yang sebenarnya.',
    ],

    [
      'Confounding — Apakah terdapat penjelasan alternatif?',

      'Perancu merupakan faktor yang dapat menyimpangkan hubungan antara paparan dan outcome apabila tidak ditangani dengan tepat. Periksa apakah peneliti mengidentifikasi perancu berdasarkan pengetahuan ilmiah dan menggunakan metode pengendalian yang sesuai.',

      'Misalnya, kondisi kesehatan dapat memengaruhi kemampuan seorang perempuan lansia untuk melakukan caregiving sekaligus tingkat aktivitas fisiknya. Hubungan yang ditemukan antara caregiving dan aktivitas fisik mungkin sebagian dipengaruhi oleh kondisi kesehatan tersebut.',
    ],

    [
      'Missing data — Siapa atau informasi apa yang hilang?',

      'Data hilang tidak selalu terjadi secara acak. Periksa jumlah data hilang, alasan kehilangan data, perbedaan antara peserta dengan dan tanpa data lengkap, serta metode yang digunakan untuk menanganinya.',

      'Bayangkan perempuan lansia dengan tanggung jawab caregiving paling berat memiliki waktu lebih sedikit untuk mengisi kuesioner aktivitas fisik. Jika mereka lebih sering dikeluarkan dari analisis karena data tidak lengkap, hasil penelitian mungkin menjadi kurang representatif atau mengalami bias.',
    ],

    [
      'Bias dan presisi bukan hal yang sama',

      'Bias merupakan penyimpangan sistematis dari nilai yang ingin diestimasi. Presisi menunjukkan tingkat ketidakpastian akibat variasi acak. Penelitian dapat menghasilkan estimasi yang sangat presisi tetapi tetap mengalami bias.',

      'Bayangkan empat orang sedang bermain lempar panah. Panah yang berkumpul rapat menunjukkan presisi tinggi. Panah yang mendekati pusat sasaran menunjukkan akurasi yang baik. Semua panah dapat berkumpul rapat tetapi jauh dari pusat sasaran, seperti penelitian besar yang menggunakan metode pengukuran yang salah.',
    ],

    [
      'Jangan hanya melihat nilai-p',

      'Nilai-p tidak menunjukkan kualitas keseluruhan penelitian, besarnya hubungan, atau kemungkinan adanya bias. Telaah hasil dengan melihat ukuran efek, interval kepercayaan, kelompok pembanding, dan relevansi besarnya hubungan.',

      'Dua penelitian dapat menemukan prevalence ratio yang sama sebesar 1,60. Penelitian pertama memiliki interval kepercayaan yang sempit, sedangkan penelitian kedua memiliki interval yang sangat lebar. Meskipun estimasi utamanya sama, tingkat presisinya berbeda.',
    ],

    [
      'Periksa kesesuaian kesimpulan dengan desain penelitian',

      'Bandingkan kesimpulan dengan metode dan hasil yang dilaporkan. Peneliti tidak boleh membuat klaim sebab-akibat yang melampaui kemampuan desain dan asumsi penelitiannya. Pertimbangkan juga apakah outcome penting dilaporkan secara lengkap.',

      'Jika studi potong lintang menemukan hubungan antara durasi caregiving dan aktivitas fisik, kesimpulan yang tepat adalah adanya asosiasi. Menyatakan bahwa caregiving terbukti menyebabkan penurunan aktivitas fisik merupakan klaim yang lebih kuat daripada bukti yang tersedia.',
    ],

    [
      'Validitas eksternal — Apakah hasil berlaku di tempat lain?',

      'Validitas eksternal berkaitan dengan sejauh mana hasil penelitian dapat diterapkan pada populasi atau konteks lain. Periksa karakteristik peserta, usia, jenis kelamin, lingkungan sosial, budaya, kondisi kesehatan, serta sistem pelayanan kesehatan.',

      'Penelitian caregiving pada perempuan lansia di Jepang belum tentu langsung berlaku pada perempuan lansia di Indonesia. Pola kehidupan, dukungan keluarga, transportasi, dan sistem perawatan lansia mungkin berbeda. Perbedaan tersebut perlu dipertimbangkan, bukan langsung dianggap tidak penting.',
    ],

    [
      'Gunakan alat telaah sesuai desain penelitian',

      'Gunakan panduan atau alat telaah yang sesuai dengan jenis studi dan tujuan evaluasi, misalnya CASP, JBI, atau alat risiko bias seperti Cochrane RoB 2 untuk uji acak. Alat yang sesuai membantu penilaian dilakukan secara terstruktur.',

      'Checklist seperti daftar pemeriksaan kendaraan. Setiap bagian memiliki fungsi berbeda. Memiliki banyak bagian yang baik tidak otomatis memperbaiki kerusakan serius pada bagian penting. Jelaskan alasan penilaian setiap domain, bukan hanya menjumlahkan skor.',
    ],

    [
      'Bagaimana membuat penilaian akhir?',

      'Rangkum kekuatan penelitian, keterbatasan, kemungkinan sumber bias, presisi hasil, dan relevansinya terhadap pertanyaan kita. Tidak semua keterbatasan memiliki dampak yang sama, dan informasi yang tidak dilaporkan tidak otomatis berarti prosedur tersebut tidak dilakukan.',

      'Sebuah studi dapat bermanfaat untuk memberikan gambaran awal mengenai hubungan caregiving dan aktivitas fisik, tetapi belum cukup untuk mendukung kesimpulan kausal. Telaah kritis membantu menentukan sejauh mana bukti tersebut dapat digunakan.',
    ],
  ],

  example:
    'Contoh hipotetis: sebuah studi potong lintang melibatkan 200 perempuan lansia dan menemukan prevalence ratio sebesar 1,60 untuk hubungan durasi caregiving yang lebih panjang dengan aktivitas fisik rendah. Setelah membaca metode, ditemukan bahwa peserta direkrut secara sukarela, aktivitas fisik diukur melalui kuesioner yang tidak dijelaskan validitasnya, dan analisis hanya menyesuaikan usia. Telaah kritis perlu mempertimbangkan seleksi peserta, kemungkinan kesalahan pengukuran, perancu residual, presisi estimasi, serta keterbatasan urutan waktu. Hasil studi dapat menjadi bukti awal mengenai asosiasi, tetapi belum cukup untuk menyatakan hubungan sebab-akibat.',

  quiz: {
    question:
      'Sebuah penelitian melibatkan 10.000 peserta dan menghasilkan nilai-p sebesar 0,001. Namun, instrumen pengukurannya memiliki kesalahan sistematis. Apa interpretasi yang paling tepat?',

    options: [
      'Penelitian pasti valid karena jumlah peserta besar.',
      'Hasil pasti benar karena nilai-p sangat kecil.',
      'Hasil dapat memiliki presisi tinggi tetapi tetap mengalami bias.',
      'Kesalahan pengukuran otomatis hilang ketika sampel diperbesar.',
    ],

    answer:
      'Hasil dapat memiliki presisi tinggi tetapi tetap mengalami bias.',

    explanation:
      'Sampel yang lebih besar umumnya meningkatkan presisi, tetapi tidak otomatis menghilangkan kesalahan sistematis. Validitas dan presisi harus dinilai secara terpisah.',
  },

  glossary: [
    [
      'Critical Appraisal',
      'Evaluasi sistematis terhadap keterpercayaan dan relevansi bukti ilmiah.',
    ],
    [
      'Internal Validity',
      'Seberapa layak hasil penelitian untuk pertanyaan dan populasi yang diteliti.',
    ],
    [
      'External Validity',
      'Sejauh mana hasil penelitian dapat diterapkan pada populasi atau konteks lain.',
    ],
    [
      'Risk of Bias',
      'Kemungkinan proses penelitian menghasilkan estimasi yang menyimpang secara sistematis.',
    ],
    [
      'Selection Bias',
      'Penyimpangan estimasi akibat proses seleksi atau partisipasi.',
    ],
    [
      'Information Bias',
      'Penyimpangan estimasi akibat kesalahan pengumpulan atau pengukuran informasi.',
    ],
    [
      'Confounding',
      'Penyimpangan hubungan paparan dan outcome akibat faktor perancu.',
    ],
    [
      'Precision',
      'Tingkat ketidakpastian estimasi yang berkaitan dengan variasi acak.',
    ],
    [
      'Effect Size',
      'Ukuran yang menggambarkan besarnya hubungan atau perbedaan.',
    ],
    [
      'Confidence Interval',
      'Rentang estimasi yang membantu menggambarkan ketidakpastian statistik berdasarkan metode dan asumsi yang digunakan.',
    ],
    [
      'Applicability',
      'Relevansi hasil penelitian terhadap populasi dan konteks tertentu.',
    ],
    [
      'Residual Confounding',
      'Perancu yang masih tersisa setelah proses pengendalian.',
    ],
  ],

  takeaways: [
    'Artikel yang telah diterbitkan belum tentu bebas dari bias.',
    'Telaah kritis dimulai dari pertanyaan dan desain penelitian.',
    'Ukuran sampel besar tidak otomatis menghilangkan bias.',
    'Signifikansi statistik bukan jaminan validitas penelitian.',
    'Nilai ukuran efek bersama interval kepercayaan.',
    'Hasil yang valid belum tentu dapat diterapkan pada semua populasi.',
    'Buat penilaian berdasarkan bukti dan alasan, bukan sekadar skor.',
    "Telaah kritis membedakan bukti kuat dari bukti langsung yang relevan, dan menyebutkan informasi yang belum tersedia.",
  ],
})