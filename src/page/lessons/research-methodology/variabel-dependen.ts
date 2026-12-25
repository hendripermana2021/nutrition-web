
import type { StudyLesson } from '../lessonTypes'

// Pengayaan: Ivo Yuliana (2026), Associations of Caregiving Time with Dietary Habits and Lifestyles Among Japanese Adults, tesis S2 Ehime University.
// Usulan S3 dan angka latihan hipotetis bukan hasil tesis.

const lesson: StudyLesson = {
  topic: 'Variabel Dependen',
  englishTitle: 'Dependent Variables',
  introduction:
    'Variabel dependen adalah variabel yang menjadi hasil atau outcome yang ingin dijelaskan, dibandingkan, atau diprediksi dalam penelitian. Misalnya, seorang peneliti ingin mengetahui hubungan antara durasi belajar dan nilai ujian. Durasi belajar merupakan variabel independen, sedangkan nilai ujian merupakan variabel dependen. Peneliti ingin mengetahui apakah perbedaan durasi belajar berkaitan dengan perbedaan nilai ujian. Dalam penelitian kesehatan dan gizi, variabel dependen dapat berupa berat badan, tekanan darah, status gizi, kualitas tidur, atau tingkat aktivitas fisik.',

  objectives: [
    'Memahami pengertian variabel dependen dalam penelitian.',
    'Membedakan variabel independen dan variabel dependen.',
    'Mengenali berbagai jenis data variabel dependen.',
    'Membedakan outcome primer dan outcome sekunder.',
    'Memahami definisi operasional dan cara mengukur outcome.',
    'Memahami pentingnya waktu pengukuran.',
    'Mengenali kesalahan dan bias dalam pengukuran outcome.',
    "Membedakan outcome kontinu, biner dan perubahan longitudinal dari dua studi tesis.",
  ],

  analogy:
    "Jika ingin mengetahui hasil menanam, tentukan apakah yang diukur tinggi, berat buah, atau jumlah buah. Tiap ukuran menjawab pertanyaan berbeda. Outcome penelitian juga harus ditetapkan jelas.",

  map: [
    'Tentukan pertanyaan penelitian',
    'Identifikasi variabel independen (X)',
    'Identifikasi variabel dependen (Y)',
    'Tentukan outcome primer dan sekunder',
    'Buat definisi operasional',
    'Pilih instrumen dan waktu pengukuran',
    'Tentukan metode analisis',
    'Interpretasikan hasil penelitian',
  ],

  sections: [
    {
      title: '1. Apa itu variabel dependen?',
      paragraphs: [
        'Variabel dependen adalah hasil yang menjadi fokus utama atau salah satu fokus penelitian. Dalam bahasa Inggris, variabel ini disebut dependent variable, outcome variable, atau response variable.',
        'Variabel dependen sering dilambangkan dengan huruf Y. Peneliti mengamati apakah nilai Y berbeda atau berubah berdasarkan faktor lain yang sedang dipelajari.',
        'Disebut dependen bukan berarti variabel tersebut pasti disebabkan oleh variabel independen. Hubungan sebab-akibat harus dinilai berdasarkan desain penelitian dan bukti yang tersedia.',
      ],
      points: [
        'Merupakan hasil yang ingin dipelajari.',
        'Dapat berupa kondisi, kejadian, skor, atau ukuran tertentu.',
        'Sering dilambangkan dengan huruf Y.',
        'Dalam epidemiologi sering disebut outcome.',
        'Pertanyaan sederhana: Hasil apa yang ingin diketahui?',
      ],
    },
    {
      title: '2. Perbedaan variabel independen dan dependen',
      paragraphs: [
        'Variabel independen adalah faktor yang digunakan untuk menjelaskan atau memprediksi suatu hasil. Variabel dependen adalah hasil yang ingin dijelaskan atau diprediksi.',
        'Bayangkan seorang siswa ingin mengetahui apakah waktu tidur berkaitan dengan konsentrasi belajar. Waktu tidur merupakan variabel independen, sedangkan tingkat konsentrasi merupakan variabel dependen.',
        'Cara termudah membedakannya adalah dengan melihat pertanyaan penelitian. Faktor apa yang sedang dipelajari dan hasil apa yang ingin diketahui?',
      ],
      points: [
        'Durasi belajar (X) dan nilai ujian (Y).',
        'Asupan energi (X) dan berat badan (Y).',
        'Konsumsi garam (X) dan tekanan darah (Y).',
        'Aktivitas fisik (X) dan kekuatan otot (Y).',
        'Durasi tidur (X) dan tingkat konsentrasi (Y).',
      ],
    },
    {
      title: '3. Satu variabel dapat memiliki peran berbeda',
      paragraphs: [
        'Suatu variabel tidak selalu menjadi variabel independen atau dependen dalam setiap penelitian. Perannya bergantung pada pertanyaan yang ingin dijawab.',
        'Misalnya, dalam penelitian tentang hubungan aktivitas fisik dengan berat badan, aktivitas fisik dapat menjadi variabel independen dan berat badan menjadi variabel dependen.',
        'Namun, dalam penelitian tentang hubungan waktu merawat anggota keluarga dengan aktivitas fisik, aktivitas fisik dapat menjadi variabel dependen.',
      ],
      points: [
        'Penelitian A: Aktivitas fisik (X) dan berat badan (Y).',
        'Penelitian B: Waktu merawat keluarga (X) dan aktivitas fisik (Y).',
        'Aktivitas fisik memiliki peran berbeda pada kedua penelitian.',
        'Peran variabel ditentukan berdasarkan pertanyaan penelitian.',
      ],
    },
    {
      title: '4. Jenis data variabel dependen',
      paragraphs: [
        'Variabel dependen dapat memiliki berbagai bentuk data. Ada hasil yang berupa angka pengukuran, kategori, jumlah kejadian, atau waktu sampai suatu kejadian terjadi.',
        'Memahami jenis data sangat penting karena metode analisis statistik yang digunakan harus sesuai dengan karakteristik outcome.',
      ],
      points: [
        'Kontinu (Continuous): berat badan, tinggi badan, dan tekanan darah.',
        'Biner (Binary): mengalami diabetes atau tidak mengalami diabetes.',
        'Nominal (Nominal): kategori golongan darah A, B, AB, atau O.',
        'Ordinal (Ordinal): aktivitas fisik rendah, sedang, atau tinggi.',
        'Jumlah (Count): jumlah kejadian jatuh dalam satu tahun.',
        'Waktu hingga kejadian (Time-to-event): waktu sampai seseorang mengalami suatu penyakit.',
      ],
    },
    {
      title: '5. Outcome Primer (Primary Outcome)',
      paragraphs: [
        'Outcome primer adalah hasil utama yang ditetapkan untuk menjawab tujuan pokok penelitian. Outcome ini biasanya menjadi fokus utama dalam perencanaan ukuran sampel, analisis, dan kesimpulan.',
        'Bayangkan seorang guru ingin mengetahui apakah metode belajar baru meningkatkan nilai matematika. Karena tujuan utamanya adalah meningkatkan nilai matematika, nilai tersebut menjadi outcome primer.',
        'Outcome primer sebaiknya ditentukan sebelum peneliti melihat hasil analisis agar peneliti tidak hanya memilih hasil yang kebetulan mendukung dugaannya.',
      ],
      points: [
        'Menjawab tujuan utama penelitian.',
        'Ditetapkan sebelum analisis data.',
        'Sering menjadi dasar perhitungan ukuran sampel.',
        'Harus memiliki definisi dan metode pengukuran yang jelas.',
        'Penelitian dapat memiliki lebih dari satu outcome primer jika direncanakan dan ditangani dengan tepat.',
      ],
    },
    {
      title: '6. Outcome Sekunder (Secondary Outcome)',
      paragraphs: [
        'Outcome sekunder adalah hasil tambahan yang membantu peneliti memahami aspek lain dari penelitian.',
        'Misalnya, penelitian tentang program olahraga menetapkan tekanan darah sebagai outcome primer. Peneliti juga mengukur kualitas tidur, berat badan, dan kualitas hidup sebagai outcome sekunder.',
        'Outcome sekunder dapat memberikan informasi yang penting. Namun, hasilnya perlu ditafsirkan sesuai rencana analisis, terutama ketika banyak outcome diuji sekaligus.',
      ],
      points: [
        'Outcome primer: tekanan darah sistolik.',
        'Outcome sekunder: berat badan.',
        'Outcome sekunder: kualitas tidur.',
        'Outcome sekunder: kualitas hidup.',
        'Outcome sekunder membantu memberikan gambaran penelitian yang lebih lengkap.',
      ],
    },
    {
      title: '7. Definisi Operasional Variabel Dependen',
      paragraphs: [
        'Definisi operasional adalah penjelasan mengenai bagaimana suatu variabel didefinisikan dan diukur dalam penelitian.',
        'Misalnya, peneliti ingin mengukur kesehatan seseorang. Kata kesehatan masih terlalu luas karena dapat mencakup kondisi fisik, mental, dan sosial.',
        'Peneliti perlu menentukan ukuran yang lebih spesifik, misalnya tekanan darah sistolik dalam mmHg, skor kualitas hidup, atau durasi aktivitas fisik dalam menit per minggu.',
        'Definisi operasional membantu memastikan bahwa semua peserta dinilai menggunakan aturan yang sama.',
      ],
      points: [
        'Variabel: berat badan.',
        'Definisi operasional: berat badan peserta yang diukur menggunakan timbangan terkalibrasi.',
        'Satuan: kilogram (kg).',
        'Prosedur: diukur tanpa alas kaki dengan pakaian ringan.',
        'Waktu: pada awal penelitian dan setelah 12 minggu.',
      ],
    },
    {
      title: '8. Instrumen Pengukuran Outcome',
      paragraphs: [
        'Instrumen pengukuran adalah alat atau metode yang digunakan untuk memperoleh data variabel dependen.',
        'Bayangkan dua siswa mengukur panjang meja menggunakan penggaris yang berbeda. Jika salah satu penggaris rusak, hasil pengukurannya dapat berbeda meskipun meja yang diukur sama.',
        'Dalam penelitian, instrumen perlu memiliki validitas dan reliabilitas yang memadai. Validitas berkaitan dengan apakah alat mengukur hal yang seharusnya diukur, sedangkan reliabilitas berkaitan dengan konsistensi hasil pengukuran.',
      ],
      points: [
        'Timbangan digital untuk mengukur berat badan.',
        'Tensimeter untuk mengukur tekanan darah.',
        'Handgrip dynamometer untuk mengukur kekuatan genggaman tangan.',
        'Accelerometer untuk memperkirakan aktivitas fisik.',
        'Kuesioner tervalidasi untuk mengukur kualitas tidur atau kualitas hidup.',
        'Pemeriksaan laboratorium untuk mengukur biomarker tertentu.',
      ],
    },
    {
      title: '9. Waktu Pengukuran Outcome',
      paragraphs: [
        'Waktu pengukuran menentukan kapan peneliti mengumpulkan data hasil. Waktu yang dipilih harus sesuai dengan proses atau perubahan yang ingin dipelajari.',
        'Bayangkan kamu menanam benih hari ini dan mengukur tingginya satu jam kemudian. Kamu mungkin belum melihat perubahan karena tanaman membutuhkan waktu untuk tumbuh.',
        'Begitu pula dalam penelitian kesehatan. Program olahraga mungkin membutuhkan beberapa minggu untuk menghasilkan perubahan kekuatan otot, sedangkan tekanan darah dapat berubah dalam waktu yang berbeda.',
      ],
      points: [
        'Baseline: pengukuran awal sebelum intervensi atau tindak lanjut.',
        'Follow-up: pengukuran selama atau setelah periode pengamatan.',
        'Repeated measurement: pengukuran berulang pada peserta yang sama.',
        'Endpoint: titik pengukuran akhir atau kejadian yang telah ditentukan.',
        'Waktu pengukuran perlu direncanakan secara konsisten.',
      ],
    },
    {
      title: '10. Kesalahan dan Bias Pengukuran',
      paragraphs: [
        'Kesalahan pengukuran terjadi ketika nilai yang diperoleh berbeda dari nilai yang ingin diukur. Kesalahan dapat berasal dari alat, prosedur, ingatan peserta, atau penilaian peneliti.',
        'Misalnya, seseorang yang sebenarnya berjalan kaki selama 20 menit melaporkan bahwa dirinya berjalan selama 60 menit karena ingin terlihat lebih aktif.',
        'Jika kesalahan terjadi secara sistematis, hasil penelitian dapat mengalami bias. Kesalahan pengukuran dapat membuat hubungan antarvariabel terlihat lebih kuat, lebih lemah, atau berbeda dari keadaan sebenarnya.',
      ],
      points: [
        'Timbangan yang tidak terkalibrasi.',
        'Peserta lupa terhadap aktivitas yang dilakukan.',
        'Peserta memberikan jawaban yang dianggap lebih baik secara sosial.',
        'Peneliti menggunakan prosedur berbeda pada setiap kelompok.',
        'Peserta dikategorikan secara keliru ke dalam kelompok outcome tertentu.',
        'Jika memungkinkan, penilai outcome tidak mengetahui kelompok intervensi peserta.',
      ],
    },
    {
      title: '11. Outcome Klinis dan Outcome Pengganti',
      paragraphs: [
        'Outcome klinis adalah hasil yang berkaitan langsung dengan kesehatan, fungsi, gejala, atau kehidupan seseorang. Contohnya adalah kejadian stroke, kemampuan berjalan, dan kualitas hidup.',
        'Outcome pengganti atau surrogate outcome adalah ukuran tidak langsung yang digunakan sebagai pengganti hasil klinis yang lebih penting.',
        'Misalnya, tekanan darah dapat digunakan sebagai outcome pengganti dalam penelitian yang bertujuan mengurangi risiko stroke. Namun, perubahan tekanan darah saja belum membuktikan bahwa suatu intervensi benar-benar mengurangi kejadian stroke.',
      ],
      points: [
        'Outcome klinis: kejadian stroke.',
        'Outcome pengganti: tekanan darah dalam konteks pencegahan stroke.',
        'Outcome klinis: kejadian patah tulang.',
        'Outcome pengganti: kepadatan mineral tulang dalam konteks pencegahan patah tulang.',
        'Peran suatu outcome bergantung pada tujuan penelitian.',
        'Perubahan biomarker tidak otomatis membuktikan manfaat klinis.',
      ],
    },
    {
      title: '12. Hubungan outcome dengan analisis statistik',
      paragraphs: [
        'Jenis variabel dependen membantu menentukan metode statistik yang sesuai. Menganalisis berat badan membutuhkan pendekatan yang berbeda dari menganalisis apakah seseorang mengalami diabetes atau tidak.',
        'Misalnya, regresi linear sering digunakan untuk outcome kontinu, sedangkan regresi logistik sering digunakan untuk outcome biner.',
        'Pemilihan metode tidak hanya bergantung pada jenis outcome, tetapi juga desain penelitian, distribusi data, struktur pengamatan, dan tujuan analisis.',
      ],
      points: [
        'Outcome kontinu: regresi linear.',
        'Outcome biner: regresi logistik.',
        'Outcome ordinal: regresi logistik ordinal.',
        'Outcome berupa jumlah kejadian: regresi Poisson atau binomial negatif.',
        'Outcome waktu hingga kejadian: analisis survival.',
        'Setiap metode memiliki asumsi yang perlu diperiksa.',
      ],
    },
    {
      title: '13. Mengapa terlalu banyak outcome perlu diperhatikan?',
      paragraphs: [
        'Peneliti terkadang mengukur banyak outcome untuk memahami berbagai aspek kesehatan. Namun, semakin banyak pengujian statistik dilakukan, semakin besar peluang menemukan hasil yang terlihat signifikan hanya karena kebetulan.',
        'Bayangkan kamu melempar dadu berkali-kali. Semakin banyak lemparan, semakin besar kemungkinan kamu mendapatkan angka enam setidaknya sekali. Hal serupa dapat terjadi ketika banyak hipotesis statistik diuji.',
        'Karena itu, peneliti perlu menentukan outcome utama sejak awal, merencanakan analisis tambahan, dan mempertimbangkan penyesuaian untuk pengujian berganda jika diperlukan.',
      ],
      points: [
        'Tentukan outcome primer sebelum melihat hasil analisis.',
        'Bedakan analisis utama dan analisis eksploratif.',
        'Laporkan hasil secara transparan.',
        'Jangan hanya menampilkan hasil yang signifikan.',
        'Pertimbangkan masalah multiple testing.',
      ],
    },
    {
      title: "Studi kasus tesis S2 dan pengembangan S3",
      paragraphs: [
        "Pada Studi 1 tesis Ivo Yuliana (2026), FFQ menyediakan estimasi kelompok pangan (g/hari) dan energi (kcal/hari). JALSPAQ digunakan untuk aktivitas fisik (MET·jam/hari) dan item PSQI untuk durasi tidur (jam/hari). Studi 2 melaporkan kategori perilaku seperti melewatkan sarapan, makan malam larut dan konsumsi makanan instan. Angka proporsi perilaku bukan jumlah gram atau diagnosis gizi.",
        "Usulan S3: tetapkan outcome primer sebagai kejadian baru kebiasaan melewatkan sarapan selama 12 bulan pada peserta bebas outcome di awal. Sebagai contoh definisi operasional ilustratif, melewatkan sarapan ≥3 hari dalam satu minggu pada penilaian follow-up; apakah ambang ini tepat dan frekuensi penilaian harus dikonfirmasi memakai literatur serta instrumen yang valid. Dengan penilaian hanya pada bulan ke-12, yang diukur adalah status baru saat itu, bukan seluruh kejadian selama 12 bulan.",
        "Data dictionary: skip_breakfast_baseline dan skip_breakfast_followup = kategori yang didefinisikan; tanggal penilaian untuk urutan waktu; nilai hilang terpisah dari 0. Jika penilaian berkali-kali, tentukan aturan kejadian pertama. Outcome sekunder seperti perubahan asupan energi harus memiliki metode penilaian sendiri.",
        "Rujukan: tesis, Assessment of dietary habits dan lifestyle factors, Tabel 1–4; FAO (2018), bab 2–4; WHO (2006), bab 2 dan 4.",
      ],
      points: [
        "Latihan S3: tuliskan outcome primer, instrumen, satuan, ambang, periode, waktu penilaian dan arti kode missing untuk calon studi.",
      ],
    },
  ],

  example:
    'Seorang peneliti ingin mengetahui hubungan antara waktu merawat anggota keluarga, pola makan, dan aktivitas fisik pada wanita lanjut usia. Dalam salah satu pertanyaan penelitian, waktu merawat anggota keluarga dalam jam per hari menjadi variabel independen (X), sedangkan durasi aktivitas fisik dalam menit per minggu menjadi variabel dependen (Y). Dalam pertanyaan penelitian lainnya, kualitas pola makan yang diukur menggunakan skor tertentu dapat menjadi variabel dependen. Peneliti dapat menetapkan aktivitas fisik sebagai outcome primer dan kualitas pola makan sebagai outcome sekunder jika sesuai dengan tujuan utama penelitian. Setiap outcome harus memiliki definisi operasional, instrumen, satuan, dan periode pengukuran yang jelas. Jika penelitian bersifat observasional, hubungan yang ditemukan tidak otomatis membuktikan bahwa waktu merawat keluarga menyebabkan perubahan aktivitas fisik atau pola makan.',

  takeaways: [
    'Variabel dependen adalah hasil yang ingin dijelaskan, dibandingkan, atau diprediksi.',
    'Variabel dependen sering dilambangkan dengan Y.',
    'Variabel independen dan dependen ditentukan berdasarkan pertanyaan penelitian.',
    'Satu variabel dapat memiliki peran berbeda dalam penelitian yang berbeda.',
    'Outcome dapat berupa data kontinu, biner, nominal, ordinal, jumlah, atau waktu hingga kejadian.',
    'Outcome primer menjawab tujuan utama penelitian.',
    'Outcome sekunder memberikan informasi tambahan.',
    'Definisi operasional menjelaskan bagaimana outcome diukur.',
    'Instrumen dan waktu pengukuran memengaruhi kualitas data.',
    'Kesalahan pengukuran dapat menyebabkan hasil penelitian menyimpang.',
    'Jenis outcome membantu menentukan metode analisis statistik.',
    'Hubungan antara variabel independen dan dependen tidak otomatis menunjukkan sebab-akibat.',
    "Outcome berbeda membutuhkan instrumen dan model yang sesuai; jumlah outcome utama perlu dibatasi dan ditetapkan sebelumnya.",
  ],

  quiz: {
    question:
      'Seorang peneliti ingin mengetahui apakah durasi merawat anggota keluarga berkaitan dengan tingkat aktivitas fisik pada wanita lanjut usia. Peneliti mengukur waktu merawat keluarga dalam jam per hari dan aktivitas fisik dalam menit per minggu. Manakah variabel dependennya?',
    options: [
      'Durasi merawat anggota keluarga.',
      'Durasi aktivitas fisik.',
      'Seluruh wanita lanjut usia.',
      'Jumlah peserta penelitian.',
    ],
    answer: 'Durasi aktivitas fisik.',
    explanation:
      'Durasi aktivitas fisik merupakan variabel dependen karena menjadi hasil yang ingin dijelaskan dalam penelitian. Durasi merawat anggota keluarga merupakan variabel independen karena menjadi faktor yang sedang dipelajari hubungannya dengan aktivitas fisik.',
  },

  glossary: [
    {
      term: 'Dependent Variable',
      definition:
        'Variabel hasil yang ingin dijelaskan, dibandingkan, atau diprediksi dalam penelitian.',
    },
    {
      term: 'Independent Variable',
      definition:
        'Variabel yang digunakan untuk menjelaskan atau memprediksi suatu hasil.',
    },
    {
      term: 'Outcome',
      definition:
        'Hasil atau kondisi yang diukur untuk menjawab pertanyaan penelitian.',
    },
    {
      term: 'Primary Outcome',
      definition:
        'Hasil utama yang ditetapkan untuk menjawab tujuan pokok penelitian.',
    },
    {
      term: 'Secondary Outcome',
      definition:
        'Hasil tambahan yang memberikan informasi pendukung dalam penelitian.',
    },
    {
      term: 'Operational Definition',
      definition:
        'Penjelasan mengenai bagaimana suatu variabel didefinisikan dan diukur.',
    },
    {
      term: 'Continuous Outcome',
      definition:
        'Hasil pengukuran numerik yang secara konsep dapat memiliki nilai dalam suatu rentang.',
    },
    {
      term: 'Binary Outcome',
      definition:
        'Hasil yang memiliki dua kemungkinan kategori, seperti sakit atau tidak sakit.',
    },
    {
      term: 'Ordinal Outcome',
      definition:
        'Hasil berbentuk kategori yang memiliki urutan tertentu.',
    },
    {
      term: 'Count Outcome',
      definition:
        'Hasil berupa jumlah kejadian dalam suatu periode atau kondisi tertentu.',
    },
    {
      term: 'Time-to-event',
      definition:
        'Waktu sejak titik awal tertentu hingga terjadinya kejadian yang diteliti.',
    },
    {
      term: 'Measurement Error',
      definition:
        'Perbedaan antara nilai yang diperoleh melalui pengukuran dan nilai yang ingin diukur.',
    },
    {
      term: 'Misclassification',
      definition:
        'Kesalahan dalam menempatkan seseorang atau hasil pengukuran ke dalam kategori tertentu.',
    },
    {
      term: 'Clinical Outcome',
      definition:
        'Hasil yang berkaitan langsung dengan kesehatan, gejala, fungsi, atau kehidupan seseorang.',
    },
    {
      term: 'Surrogate Outcome',
      definition:
        'Ukuran tidak langsung yang digunakan sebagai pengganti outcome klinis yang lebih penting.',
    },
    {
      term: 'Baseline',
      definition:
        'Pengukuran awal sebelum intervensi atau periode tindak lanjut.',
    },
    {
      term: 'Follow-up',
      definition:
        'Periode pengamatan atau pengukuran lanjutan setelah titik awal penelitian.',
    },
    {
      term: 'Multiple Testing',
      definition:
        'Pelaksanaan beberapa pengujian statistik yang dapat meningkatkan peluang temuan positif secara kebetulan.',
    },
  ],
}

export default lesson
