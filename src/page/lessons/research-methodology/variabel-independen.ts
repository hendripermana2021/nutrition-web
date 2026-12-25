
import type { StudyLesson } from '../lessonTypes'

// Pengayaan: Ivo Yuliana (2026), Associations of Caregiving Time with Dietary Habits and Lifestyles Among Japanese Adults, tesis S2 Ehime University.
// Usulan S3 dan angka latihan hipotetis bukan hasil tesis.

const lesson: StudyLesson = {
  topic: 'Variabel Independen',
  englishTitle: 'Independent Variables',
  introduction:
    'Variabel independen adalah variabel yang digunakan untuk menjelaskan, membandingkan, atau memprediksi suatu hasil dalam penelitian. Misalnya, seorang peneliti ingin mengetahui hubungan antara durasi tidur dan konsentrasi belajar. Durasi tidur merupakan variabel independen karena menjadi faktor yang sedang dipelajari, sedangkan konsentrasi belajar merupakan variabel dependen karena menjadi hasil yang ingin diketahui. Dalam penelitian kesehatan dan gizi, variabel independen dapat berupa pola makan, aktivitas fisik, usia, kebiasaan tidur, kondisi lingkungan, atau suatu intervensi kesehatan.',

  objectives: [
    'Memahami pengertian variabel independen dalam penelitian.',
    'Membedakan variabel independen dan variabel dependen.',
    'Membedakan intervensi, paparan, dan prediktor.',
    'Mengenali berbagai jenis data variabel independen.',
    'Memahami definisi operasional dan kategorisasi variabel.',
    'Memahami pengodean data dan kategori acuan.',
    'Menghindari kesimpulan sebab-akibat yang tidak didukung bukti.',
    "Mendefinisikan caregiving time sebagai paparan kontinu maupun kategori tanpa salah menyatakan kausalitas.",
  ],

  analogy:
    "Dalam penelitian hubungan waktu belajar dan nilai ujian, jam belajar adalah paparan yang dibandingkan. Nilai adalah hasil. Jam belajar bukan otomatis penyebab nilai karena faktor lain juga berperan.",

  map: [
    'Tentukan pertanyaan penelitian',
    'Identifikasi faktor yang ingin dipelajari',
    'Tentukan variabel independen (X)',
    'Buat definisi operasional',
    'Tentukan skala dan satuan pengukuran',
    'Tentukan pengodean dan kategori acuan',
    'Periksa kualitas data',
    'Analisis hubungan dengan outcome (Y)',
  ],

  sections: [
    {
      title: '1. Apa itu variabel independen?',
      paragraphs: [
        'Variabel independen adalah faktor yang digunakan untuk mempelajari perbedaan atau variasi suatu hasil. Dalam analisis statistik, variabel ini sering dilambangkan dengan huruf X.',
        'Misalnya, seorang peneliti ingin mengetahui apakah orang yang mengonsumsi lebih banyak sayuran memiliki tekanan darah yang berbeda. Konsumsi sayuran merupakan variabel independen, sedangkan tekanan darah merupakan variabel dependen.',
        'Istilah independen tidak berarti bahwa variabel tersebut bebas dari pengaruh faktor lain atau pasti menjadi penyebab suatu hasil.',
      ],
      points: [
        'Merupakan faktor yang ingin dipelajari.',
        'Digunakan untuk menjelaskan atau memprediksi suatu hasil.',
        'Sering dilambangkan dengan huruf X.',
        'Dapat berupa angka, kategori, kebiasaan, atau perlakuan.',
        'Pertanyaan sederhana: Faktor apa yang ingin kita pelajari?',
      ],
    },
    {
      title: '2. Hubungan variabel independen dan dependen',
      paragraphs: [
        'Variabel independen dan dependen memiliki peran yang berbeda dalam pertanyaan penelitian. Variabel independen merupakan faktor penjelas, sedangkan variabel dependen merupakan hasil yang ingin dijelaskan.',
        'Bayangkan seorang siswa ingin mengetahui hubungan antara waktu belajar dan nilai ujian. Waktu belajar adalah variabel independen, sedangkan nilai ujian adalah variabel dependen.',
        'Peneliti kemudian memeriksa apakah perbedaan waktu belajar berkaitan dengan perbedaan nilai ujian.',
      ],
      points: [
        'Durasi belajar (X) dan nilai ujian (Y).',
        'Asupan protein (X) dan kekuatan otot (Y).',
        'Konsumsi garam (X) dan tekanan darah (Y).',
        'Durasi tidur (X) dan konsentrasi (Y).',
        'Waktu merawat keluarga (X) dan aktivitas fisik (Y).',
      ],
    },
    {
      title: '3. Intervention, Exposure, dan Predictor',
      paragraphs: [
        'Variabel independen dapat memiliki nama yang berbeda tergantung pada tujuan dan desain penelitian.',
        'Intervention atau intervensi adalah tindakan yang sengaja diberikan atau ditetapkan dalam penelitian. Exposure atau paparan adalah faktor yang dialami seseorang dan biasanya diamati dalam penelitian observasional.',
        'Predictor atau prediktor adalah variabel yang digunakan untuk membantu memperkirakan suatu hasil. Prediktor tidak harus menjadi penyebab dari hasil yang diprediksi.',
      ],
      points: [
        'Intervention: peneliti memberikan program olahraga.',
        'Exposure: peneliti mengamati kebiasaan olahraga peserta.',
        'Predictor: usia digunakan untuk memperkirakan risiko suatu penyakit.',
        'Intervensi berkaitan dengan perlakuan yang ditetapkan.',
        'Paparan berkaitan dengan kondisi atau kebiasaan yang diamati.',
        'Prediktor berkaitan dengan kemampuan memperkirakan hasil.',
      ],
    },
    {
      title: '4. Jenis data variabel independen',
      paragraphs: [
        'Variabel independen dapat berbentuk angka atau kategori. Bentuk data ditentukan berdasarkan karakteristik variabel dan cara peneliti mengukurnya.',
        'Misalnya, usia dapat dicatat sebagai angka dalam tahun, sedangkan status merokok dapat dicatat sebagai kategori. Tingkat pendidikan dapat dicatat sebagai kategori yang memiliki urutan.',
        'Memahami jenis data membantu peneliti menentukan cara pengodean, penyajian, dan analisis yang sesuai.',
      ],
      points: [
        'Kontinu (Continuous): berat badan, asupan energi, dan durasi tidur.',
        'Diskrit (Discrete): jumlah anggota keluarga atau jumlah kunjungan rumah sakit.',
        'Biner (Binary): merokok atau tidak merokok.',
        'Nominal (Nominal): jenis pekerjaan atau golongan darah.',
        'Ordinal (Ordinal): tingkat pendidikan atau tingkat aktivitas fisik.',
      ],
    },
    {
      title: '5. Satu variabel dapat memiliki peran berbeda',
      paragraphs: [
        'Suatu variabel tidak selalu menjadi variabel independen dalam setiap penelitian. Perannya ditentukan oleh pertanyaan yang ingin dijawab.',
        'Misalnya, aktivitas fisik dapat menjadi variabel independen ketika peneliti ingin mengetahui hubungannya dengan berat badan.',
        'Namun, aktivitas fisik dapat menjadi variabel dependen ketika peneliti ingin mengetahui hubungan antara waktu merawat keluarga dan tingkat aktivitas fisik.',
      ],
      points: [
        'Penelitian A: Aktivitas fisik (X) dan berat badan (Y).',
        'Penelitian B: Waktu merawat keluarga (X) dan aktivitas fisik (Y).',
        'Variabel yang sama dapat memiliki peran berbeda.',
        'Tentukan peran variabel berdasarkan pertanyaan penelitian.',
      ],
    },
    {
      title: '6. Definisi Operasional Variabel Independen',
      paragraphs: [
        'Definisi operasional adalah aturan konkret mengenai bagaimana suatu variabel didefinisikan, diukur, dan dicatat dalam penelitian.',
        'Misalnya, peneliti ingin mempelajari kebiasaan makan sehat. Istilah makan sehat masih terlalu umum karena setiap orang mungkin memiliki pengertian yang berbeda.',
        'Peneliti perlu menentukan ukuran yang lebih jelas, misalnya konsumsi sayuran dalam gram per hari atau skor kualitas pola makan berdasarkan instrumen tertentu.',
      ],
      points: [
        'Variabel: durasi tidur.',
        'Definisi operasional: rata-rata durasi tidur peserta setiap malam.',
        'Instrumen: jurnal tidur harian.',
        'Satuan: jam per malam.',
        'Periode pengukuran: tujuh hari terakhir.',
        'Perhitungan: total durasi tidur dibagi jumlah malam dengan data yang memenuhi aturan pengukuran.',
      ],
    },
    {
      title: '7. Variabel kontinu dan kategorisasi',
      paragraphs: [
        'Variabel kontinu memiliki nilai numerik dalam suatu rentang. Misalnya, seseorang dapat tidur selama 5,5 jam, 6 jam, atau 7,25 jam.',
        'Peneliti terkadang mengubah variabel kontinu menjadi kategori, misalnya durasi tidur kurang dari tujuh jam dan durasi tidur tujuh jam atau lebih.',
        'Kategorisasi dapat mempermudah penyajian dan interpretasi, tetapi juga dapat menghilangkan informasi. Orang yang tidur tiga jam dan enam jam dapat masuk ke kategori yang sama meskipun durasi tidurnya berbeda jauh.',
      ],
      points: [
        'Data asli: 4,5 jam, 5 jam, 6,5 jam, dan 8 jam.',
        'Kategori ilustratif: kurang dari 7 jam dan 7 jam atau lebih.',
        'Data kontinu mempertahankan lebih banyak detail.',
        'Kategori dapat berguna jika memiliki dasar ilmiah atau tujuan praktis.',
        'Titik potong tidak boleh dipilih sembarangan.',
        'Ambang kategori harus dijelaskan dalam metode penelitian.',
      ],
    },
    {
      title: '8. Pengodean Variabel (Variable Coding)',
      paragraphs: [
        'Pengodean adalah proses mengubah informasi menjadi format yang dapat disimpan dan dianalisis menggunakan komputer atau perangkat lunak statistik seperti SAS.',
        'Misalnya, status merokok dapat dicatat menggunakan angka 0 untuk tidak merokok dan 1 untuk merokok. Angka tersebut berfungsi sebagai kode kategori.',
        'Kode numerik tidak selalu menunjukkan jumlah atau besarnya sesuatu. Jika jenis pekerjaan diberi kode 1, 2, dan 3, bukan berarti pekerjaan dengan kode 3 memiliki nilai tiga kali lebih besar daripada pekerjaan dengan kode 1.',
      ],
      points: [
        'Tidak merokok = 0.',
        'Merokok = 1.',
        'Aktivitas fisik rendah = 1.',
        'Aktivitas fisik sedang = 2.',
        'Aktivitas fisik tinggi = 3.',
        'Data hilang harus dibedakan dari nilai nol yang sebenarnya.',
        'Kode kategori harus digunakan secara konsisten.',
      ],
    },
    {
      title: '9. Kategori Acuan (Reference Category)',
      paragraphs: [
        'Kategori acuan adalah kelompok yang digunakan sebagai dasar perbandingan dalam analisis variabel kategorik.',
        'Misalnya, peneliti ingin membandingkan tekanan darah antara kelompok yang tidak merokok, mantan perokok, dan perokok aktif. Kelompok yang tidak merokok dapat dipilih sebagai kategori acuan.',
        'Hasil analisis kemudian menunjukkan bagaimana outcome pada kelompok lain berbeda dari kelompok acuan, sesuai dengan metode statistik yang digunakan.',
      ],
      points: [
        'Kelompok acuan: tidak merokok.',
        'Kelompok pembanding pertama: mantan perokok.',
        'Kelompok pembanding kedua: perokok aktif.',
        'Kategori acuan sebaiknya memiliki makna yang relevan.',
        'Mengubah kategori acuan mengubah cara membaca koefisien perbandingan.',
        'Kategori acuan perlu dijelaskan dalam pelaporan hasil.',
      ],
    },
    {
      title: '10. Lebih dari satu variabel independen',
      paragraphs: [
        'Suatu hasil kesehatan biasanya berkaitan dengan banyak faktor. Karena itu, penelitian dapat menggunakan lebih dari satu variabel independen.',
        'Misalnya, tekanan darah dapat berkaitan dengan konsumsi garam, usia, aktivitas fisik, berat badan, dan faktor lainnya.',
        'Dalam analisis statistik, beberapa variabel dapat dimasukkan ke dalam model untuk mempelajari hubungan masing-masing faktor dengan outcome. Namun, pemilihan variabel harus berdasarkan tujuan penelitian dan pemahaman hubungan antarvariabel, bukan sekadar memasukkan semua data yang tersedia.',
      ],
      points: [
        'X1: konsumsi garam.',
        'X2: usia.',
        'X3: aktivitas fisik.',
        'X4: berat badan.',
        'Y: tekanan darah.',
        'Variabel tambahan dapat berperan sebagai prediktor, perancu, atau kovariat lainnya.',
        'Tidak semua variabel perlu dikendalikan dalam setiap analisis.',
      ],
    },
    {
      title: '11. Variabel yang berubah seiring waktu',
      paragraphs: [
        'Beberapa variabel relatif tetap selama periode penelitian, sedangkan variabel lain dapat berubah dari hari ke hari atau bulan ke bulan.',
        'Misalnya, golongan darah relatif tetap, tetapi berat badan, pola makan, aktivitas fisik, dan durasi tidur dapat berubah.',
        'Peneliti perlu menentukan apakah variabel akan diukur sekali, diukur berulang, dihitung sebagai rata-rata, atau dianalisis berdasarkan perubahan dari waktu ke waktu.',
      ],
      points: [
        'Variabel relatif tetap: golongan darah.',
        'Variabel yang dapat berubah: berat badan.',
        'Variabel yang dapat berubah: asupan makanan.',
        'Variabel yang dapat berubah: durasi merawat anggota keluarga.',
        'Pengukuran berulang dapat memberikan informasi tambahan.',
        'Periode pengukuran harus sesuai dengan pertanyaan penelitian.',
      ],
    },
    {
      title: '12. Kualitas pengukuran dan pemeriksaan data',
      paragraphs: [
        'Sebelum melakukan analisis, peneliti perlu memastikan bahwa data variabel independen telah dicatat dengan benar.',
        'Misalnya, jika seseorang melaporkan durasi tidur 30 jam dalam satu hari, nilai tersebut perlu diperiksa karena tidak mungkin terjadi dalam periode 24 jam.',
        'Peneliti juga harus memastikan bahwa satuan pengukuran konsisten. Mencampurkan gram dan kilogram tanpa konversi dapat menyebabkan kesalahan besar dalam analisis.',
      ],
      points: [
        'Periksa nilai minimum dan maksimum.',
        'Periksa nilai yang tidak mungkin atau mencurigakan.',
        'Pastikan satuan pengukuran konsisten.',
        'Periksa kesesuaian data dengan sumber aslinya.',
        'Identifikasi data hilang (missing data).',
        'Jangan menghapus nilai ekstrem tanpa pemeriksaan dan alasan yang jelas.',
      ],
    },
    {
      title: '13. Variabel independen bukan berarti penyebab',
      paragraphs: [
        'Menetapkan suatu faktor sebagai variabel independen tidak otomatis membuktikan bahwa faktor tersebut menyebabkan outcome.',
        'Misalnya, penjualan es krim dan jumlah orang yang berenang dapat meningkat pada waktu yang sama. Namun, membeli es krim belum tentu menyebabkan seseorang berenang. Cuaca panas dapat menjelaskan mengapa kedua aktivitas tersebut meningkat.',
        'Dalam penelitian kesehatan, peneliti perlu mempertimbangkan urutan waktu, faktor perancu, bias, desain penelitian, dan asumsi yang diperlukan sebelum menarik kesimpulan sebab-akibat.',
      ],
      points: [
        'Asosiasi berarti dua variabel memiliki hubungan.',
        'Kausalitas berarti perubahan suatu faktor menyebabkan perubahan hasil.',
        'Hubungan statistik tidak otomatis membuktikan kausalitas.',
        'Faktor perancu dapat menghasilkan hubungan yang menyesatkan.',
        'Penelitian observasional dapat mendukung inferensi kausal jika desain, bukti, dan asumsi yang diperlukan memadai.',
      ],
    },
    {
      title: "Studi kasus tesis S2 dan pengembangan S3",
      paragraphs: [
        "Tesis Ivo Yuliana (2026, Assessment of caregiving) menanyakan rata-rata jam per minggu yang digunakan untuk merawat orang tua dan pasangan secara terpisah. Studi 1 menggunakan kategori non-caregiver, <7, dan ≥7 jam/minggu; Studi 2 untuk orang tua non-caregiver, <7, 7–<21, dan ≥21 jam/minggu. Untuk pasangan Studi 2 hanya caregiver/non-caregiver karena jumlah terbatas.",
        "Usulan data dictionary S3: care_parent_h_week = jam merawat orang tua per minggu, numerik; care_spouse_h_week = jam merawat pasangan per minggu, numerik. Kategori dibuat dari nilai valid, bukan dari data hilang; 0 berarti benar-benar tidak memberikan perawatan sesuai definisi instrumen. Aturan jika seseorang merawat dua penerima harus ditentukan agar tidak menjumlahkan jam yang tumpang tindih.",
        "Usulan analisis: simpan data jam asli dan kategori yang ditetapkan sebelum melihat hasil; kelompok acuan adalah non-caregiver bila sesuai estimand. Untuk hubungan kontinu, pertimbangkan nonlinieritas agar kategori tidak menghilangkan informasi. Pada kohort, tentukan kapan paparan diukur dan apakah paparan berubah selama follow-up.",
        "Rujukan: tesis, Assessment of caregiving Studi 1–2; WHO (2006), bab 3 dan 4 (pengukuran dan model). Nama variabel adalah usulan coding, bukan nama kolom asli tesis.",
      ],
      points: [
        "Latihan: kodekan 0, 6, 7, 20, 21 dan data hilang menurut kategori orang tua Studi 2; jangan memasukkan missing ke non-caregiver.",
      ],
    },
  ],

  example:
    'Seorang peneliti ingin mengetahui hubungan antara waktu merawat anggota keluarga, pola makan, dan aktivitas fisik pada wanita lanjut usia. Variabel independen utamanya adalah durasi merawat anggota keluarga atau caregiving time. Sebagai ilustrasi, variabel tersebut dapat diukur menggunakan jurnal aktivitas harian selama tujuh hari, kemudian dihitung sebagai rata-rata jam merawat per hari. Variabel dependennya adalah kualitas pola makan dan durasi aktivitas fisik. Peneliti dapat menggunakan caregiving time sebagai variabel kontinu agar informasi setiap peserta tetap dipertahankan. Jika diperlukan, peneliti dapat membentuk kategori durasi merawat berdasarkan alasan ilmiah yang jelas. Faktor lain seperti usia, kondisi kesehatan, dan status ekonomi dapat dipertimbangkan sesuai pertanyaan dan kerangka hubungan antarvariabel. Hubungan yang ditemukan tidak otomatis membuktikan bahwa waktu merawat keluarga menyebabkan perubahan pola makan atau aktivitas fisik.',

  takeaways: [
    'Variabel independen adalah faktor yang digunakan untuk menjelaskan atau memprediksi suatu hasil.',
    'Variabel independen sering dilambangkan dengan huruf X.',
    'Variabel dependen merupakan hasil yang ingin dijelaskan.',
    'Intervensi adalah perlakuan yang diberikan atau ditetapkan dalam penelitian.',
    'Paparan adalah faktor atau kondisi yang dialami dan dipelajari.',
    'Prediktor membantu memperkirakan hasil tanpa harus menjadi penyebab.',
    'Definisi operasional menjelaskan cara variabel diukur.',
    'Kategorisasi variabel kontinu dapat mengurangi informasi.',
    'Pengodean dan kategori acuan harus ditentukan secara jelas.',
    'Satu penelitian dapat memiliki beberapa variabel independen.',
    'Kualitas pengukuran dan pemeriksaan data sangat penting sebelum analisis.',
    'Variabel independen tidak otomatis menunjukkan hubungan sebab-akibat.',
    "Definisi paparan harus menentukan penerima care, satuan, periode, kategori, acuan dan aturan data hilang.",
  ],

  quiz: {
    question:
      'Seorang peneliti ingin mengetahui hubungan antara jumlah waktu yang digunakan wanita lanjut usia untuk merawat anggota keluarga dan tingkat aktivitas fisik mereka. Peneliti tidak memberikan perlakuan apa pun kepada peserta. Manakah variabel independennya?',
    options: [
      'Durasi aktivitas fisik.',
      'Durasi merawat anggota keluarga.',
      'Jumlah peserta penelitian.',
      'Hasil analisis statistik.',
    ],
    answer: 'Durasi merawat anggota keluarga.',
    explanation:
      'Durasi merawat anggota keluarga merupakan variabel independen karena menjadi faktor yang ingin dipelajari hubungannya dengan aktivitas fisik. Dalam penelitian observasional ini, durasi merawat keluarga juga dapat disebut exposure atau paparan. Aktivitas fisik merupakan variabel dependen karena menjadi hasil yang ingin dijelaskan.',
  },

  glossary: [
    {
      term: 'Independent Variable',
      definition:
        'Variabel yang digunakan untuk menjelaskan, membandingkan, atau memprediksi suatu hasil.',
    },
    {
      term: 'Dependent Variable',
      definition:
        'Variabel hasil yang ingin dijelaskan atau diprediksi dalam penelitian.',
    },
    {
      term: 'Intervention',
      definition:
        'Tindakan atau perlakuan yang sengaja diberikan atau ditetapkan dalam penelitian.',
    },
    {
      term: 'Exposure',
      definition:
        'Faktor, kebiasaan, atau kondisi yang dialami seseorang dan dipelajari hubungannya dengan suatu hasil.',
    },
    {
      term: 'Predictor',
      definition:
        'Variabel yang digunakan untuk membantu memperkirakan suatu hasil.',
    },
    {
      term: 'Operational Definition',
      definition:
        'Aturan konkret mengenai bagaimana suatu variabel didefinisikan dan diukur.',
    },
    {
      term: 'Continuous Variable',
      definition:
        'Variabel numerik yang secara konsep dapat memiliki nilai dalam suatu rentang.',
    },
    {
      term: 'Categorical Variable',
      definition:
        'Variabel yang nilainya menunjukkan keanggotaan dalam suatu kategori.',
    },
    {
      term: 'Binary Variable',
      definition:
        'Variabel yang memiliki dua kemungkinan kategori.',
    },
    {
      term: 'Variable Coding',
      definition:
        'Proses memberikan kode pada data agar dapat disimpan dan dianalisis secara konsisten.',
    },
    {
      term: 'Cut-off Point',
      definition:
        'Nilai batas yang digunakan untuk membagi suatu variabel menjadi kategori tertentu.',
    },
    {
      term: 'Reference Category',
      definition:
        'Kategori yang digunakan sebagai dasar perbandingan dalam analisis statistik.',
    },
    {
      term: 'Covariate',
      definition:
        'Variabel yang dimasukkan bersama variabel utama dalam suatu model atau analisis.',
    },
    {
      term: 'Confounding',
      definition:
        'Distorsi hubungan antara paparan dan outcome akibat struktur hubungan dengan faktor lain.',
    },
    {
      term: 'Missing Data',
      definition:
        'Informasi atau nilai variabel yang tidak tersedia dalam kumpulan data.',
    },
    {
      term: 'Time-varying Variable',
      definition:
        'Variabel yang nilainya dapat berubah selama periode pengamatan.',
    },
    {
      term: 'Association',
      definition:
        'Hubungan antara dua atau lebih variabel yang tidak otomatis menunjukkan sebab-akibat.',
    },
    {
      term: 'Causality',
      definition:
        'Hubungan ketika perubahan suatu faktor menyebabkan perubahan pada suatu hasil.',
    },
  ],
}

export default lesson
