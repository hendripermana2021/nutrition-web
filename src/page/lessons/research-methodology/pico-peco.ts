
import type { StudyLesson } from '../lessonTypes'

// Pengayaan: Ivo Yuliana (2026), Associations of Caregiving Time with Dietary Habits and Lifestyles Among Japanese Adults, tesis S2 Ehime University.
// Usulan S3 dan angka latihan hipotetis bukan hasil tesis.

const lesson: StudyLesson = {
  topic: 'PICO / PECO',
  englishTitle: 'PICO / PECO',
  introduction:
    'PICO dan PECO adalah kerangka yang membantu peneliti menyusun pertanyaan penelitian secara jelas, terarah, dan mudah dipahami. Bayangkan seseorang ingin mengetahui apakah olahraga baik untuk kesehatan. Pertanyaan tersebut masih terlalu luas. Siapa yang berolahraga? Olahraga seperti apa? Dibandingkan dengan siapa? Bagian kesehatan apa yang ingin diukur? PICO dan PECO membantu menjawab pertanyaan-pertanyaan tersebut sebelum penelitian dimulai.',

  objectives: [
    'Memahami pengertian dan tujuan PICO serta PECO.',
    'Menjelaskan arti setiap huruf dalam PICO dan PECO.',
    'Membedakan intervensi (Intervention) dan paparan (Exposure).',
    'Memahami pentingnya kelompok pembanding dan hasil penelitian.',
    'Mengubah topik yang luas menjadi pertanyaan penelitian yang spesifik.',
    'Menerapkan PICO dan PECO dalam penelitian kesehatan dan gizi.',
    "Menyusun P(E/I)CO dan waktu untuk analisis tesis dan calon penelitian S3.",
  ],

  analogy:
    "PICO seperti membandingkan dua cara belajar yang sengaja diberikan. PECO seperti membandingkan kebiasaan belajar yang terjadi secara alami. Keduanya membutuhkan kelompok dan hasil yang jelas.",

  map: [
    'Tentukan topik penelitian',
    'P: Siapa yang diteliti?',
    'I/E: Apa yang diberikan atau diamati?',
    'C: Dibandingkan dengan apa?',
    'O: Hasil apa yang diukur?',
    'T: Berapa lama atau kapan?',
    'Susun pertanyaan penelitian',
  ],

  sections: [
    {
      title: '1. Apa itu PICO dan PECO?',
      paragraphs: [
        'PICO dan PECO adalah kerangka untuk memecah pertanyaan penelitian menjadi beberapa bagian penting. Dengan kerangka ini, peneliti dapat mengetahui informasi apa yang perlu dikumpulkan dan hasil apa yang ingin diketahui.',
        'PICO biasanya digunakan ketika penelitian membahas suatu tindakan atau perlakuan. PECO biasanya digunakan ketika penelitian membahas suatu kondisi, kebiasaan, atau paparan yang dialami seseorang.',
      ],
      points: [
        'PICO = Population, Intervention, Comparison, Outcome.',
        'PECO = Population, Exposure, Comparison, Outcome.',
        'Perbedaan utamanya terletak pada huruf I dan E.',
        'Keduanya membantu membuat pertanyaan penelitian lebih terarah.',
      ],
    },
    {
      title: '2. P — Population (Populasi)',
      paragraphs: [
        'Population adalah kelompok orang atau objek yang menjadi fokus penelitian. Peneliti perlu menentukan siapa yang ingin dipelajari agar pertanyaan penelitian tidak terlalu luas.',
        'Misalnya, jika kita ingin meneliti pola makan, kita perlu menentukan apakah penelitian dilakukan pada anak-anak, remaja, ibu hamil, orang dewasa, atau lansia. Setiap kelompok memiliki karakteristik dan kebutuhan yang berbeda.',
      ],
      points: [
        'Anak sekolah berusia 12–15 tahun.',
        'Wanita berusia 60 tahun ke atas.',
        'Ibu hamil pada trimester kedua.',
        'Orang dewasa dengan tekanan darah tinggi.',
        'Pertanyaan sederhana: Siapa yang ingin kita teliti?',
      ],
    },
    {
      title: '3. I — Intervention (Intervensi)',
      paragraphs: [
        'Intervensi adalah tindakan atau perlakuan yang sengaja diberikan untuk mengetahui apakah tindakan tersebut menghasilkan perubahan tertentu.',
        'Bayangkan seorang guru memberikan metode belajar baru kepada satu kelompok siswa. Guru ingin mengetahui apakah metode tersebut meningkatkan nilai ujian. Metode belajar baru merupakan intervensi.',
        'Dalam penelitian kesehatan, intervensi tidak selalu berupa obat. Intervensi juga dapat berupa edukasi, program olahraga, perubahan pola makan, atau konseling kesehatan.',
      ],
      points: [
        'Pemberian suplemen zat besi.',
        'Program olahraga selama 12 minggu.',
        'Edukasi tentang makanan bergizi.',
        'Program pengurangan konsumsi garam.',
        'Pertanyaan sederhana: Apa yang diberikan atau dilakukan?',
      ],
    },
    {
      title: '4. E — Exposure (Paparan)',
      paragraphs: [
        'Exposure atau paparan adalah faktor, kebiasaan, atau kondisi yang dialami seseorang dan ingin dipelajari hubungannya dengan suatu hasil.',
        'Berbeda dengan intervensi, dalam penelitian observasional peneliti biasanya tidak menentukan siapa yang mengalami paparan. Peneliti mengamati kondisi yang sudah terjadi dalam kehidupan sehari-hari.',
        'Paparan tidak selalu berbahaya. Kebiasaan mengonsumsi sayuran, berjalan kaki, atau tidur cukup juga dapat menjadi paparan yang diteliti.',
      ],
      points: [
        'Kebiasaan mengonsumsi makanan tinggi gula.',
        'Durasi tidur setiap malam.',
        'Paparan polusi udara.',
        'Jumlah waktu merawat anggota keluarga.',
        'Kebiasaan mengonsumsi buah dan sayuran.',
        'Pertanyaan sederhana: Faktor apa yang dialami seseorang?',
      ],
    },
    {
      title: '5. Perbedaan Intervention dan Exposure',
      paragraphs: [
        'Cara mudah membedakannya adalah dengan melihat apakah suatu tindakan sengaja diberikan sebagai bagian dari penelitian atau hanya diamati.',
        'Misalnya, seorang peneliti memberikan program olahraga kepada peserta untuk mengetahui perubahan berat badan. Olahraga tersebut merupakan intervensi.',
        'Namun, jika peneliti hanya mencatat kebiasaan olahraga peserta yang sudah berlangsung dalam kehidupan sehari-hari, kebiasaan olahraga tersebut merupakan paparan.',
      ],
      points: [
        'Intervention: peneliti memberikan program olahraga.',
        'Exposure: peneliti mengamati kebiasaan olahraga.',
        'Intervention: peserta diberikan program diet tertentu.',
        'Exposure: peneliti mencatat pola makan sehari-hari peserta.',
        'Faktor yang sama dapat menjadi intervensi atau paparan, tergantung cara penelitian dilakukan.',
      ],
    },
    {
      title: '6. C — Comparison (Pembanding)',
      paragraphs: [
        'Comparison adalah kelompok atau kondisi yang digunakan sebagai pembanding. Pembanding membantu peneliti memahami apakah terdapat perbedaan hasil antara kelompok yang diteliti.',
        'Bayangkan kamu mendapatkan nilai 80 setelah menggunakan metode belajar baru. Apakah metode tersebut efektif? Sulit menjawabnya tanpa informasi pembanding, misalnya nilai kelompok siswa yang menggunakan metode belajar biasa.',
        'Namun, adanya kelompok pembanding saja belum menjamin bahwa perbandingan tersebut adil. Peneliti juga perlu mempertimbangkan perbedaan karakteristik antar kelompok.',
      ],
      points: [
        'Kelompok yang menerima program baru dibandingkan program biasa.',
        'Konsumsi protein rendah dibandingkan konsumsi protein lebih tinggi.',
        'Durasi tidur pendek dibandingkan durasi tidur cukup.',
        'Aktivitas fisik rendah dibandingkan aktivitas fisik tinggi.',
        'Pertanyaan sederhana: Dibandingkan dengan siapa atau kondisi apa?',
      ],
    },
    {
      title: '7. O — Outcome (Hasil)',
      paragraphs: [
        'Outcome adalah hasil yang ingin diketahui atau diukur dalam penelitian. Outcome harus didefinisikan dengan jelas agar peneliti mengetahui data apa yang perlu dikumpulkan.',
        'Misalnya, mengatakan bahwa olahraga membuat seseorang lebih sehat masih terlalu umum. Peneliti perlu menentukan apakah kesehatan yang dimaksud adalah tekanan darah, berat badan, kekuatan otot, kualitas tidur, atau kondisi lainnya.',
      ],
      points: [
        'Tekanan darah dalam mmHg.',
        'Berat badan dalam kilogram.',
        'Durasi aktivitas fisik dalam menit per hari.',
        'Kekuatan genggaman tangan dalam kilogram.',
        'Skor kualitas tidur.',
        'Pertanyaan sederhana: Apa yang ingin kita ketahui atau ukur?',
      ],
    },
    {
      title: '8. T — Time (Waktu)',
      paragraphs: [
        'T adalah unsur tambahan yang menunjukkan waktu pengamatan, periode pengukuran, atau durasi tindak lanjut penelitian. Ketika T ditambahkan, PICO menjadi PICOT dan PECO menjadi PECOT.',
        'Waktu penting karena beberapa perubahan kesehatan membutuhkan waktu untuk terjadi. Misalnya, perubahan kekuatan otot setelah mengikuti program olahraga mungkin baru terlihat setelah beberapa minggu.',
        'Tidak semua penelitian harus mencantumkan T secara eksplisit dalam pertanyaan, tetapi periode pengukuran tetap perlu dijelaskan dalam metode penelitian.',
      ],
      points: [
        'Setelah mengikuti program olahraga selama 12 minggu.',
        'Kebiasaan makan selama satu bulan terakhir.',
        'Durasi tidur selama tujuh hari terakhir.',
        'Perubahan tekanan darah setelah enam bulan.',
        'Pertanyaan sederhana: Kapan atau berapa lama?',
      ],
    },
    {
      title: '9. Contoh PICO dalam penelitian gizi',
      paragraphs: [
        'Seorang peneliti ingin mengetahui apakah program edukasi gizi dapat meningkatkan konsumsi sayuran pada siswa SMP. Karena peneliti membahas program yang sengaja diberikan, kerangka PICO sesuai digunakan.',
        'Pertanyaan penelitian: Pada siswa SMP, apakah program edukasi gizi dibandingkan edukasi biasa meningkatkan konsumsi sayuran setelah delapan minggu?',
      ],
      points: [
        'P: Siswa SMP.',
        'I: Program edukasi gizi.',
        'C: Edukasi biasa.',
        'O: Konsumsi sayuran dalam gram per hari.',
        'T: Delapan minggu.',
      ],
    },
    {
      title: '10. Contoh PECO dalam penelitian gizi',
      paragraphs: [
        'Seorang peneliti ingin mengetahui hubungan antara waktu merawat anggota keluarga dan aktivitas fisik pada wanita lanjut usia. Peneliti tidak menentukan berapa lama peserta harus merawat keluarganya, tetapi mengamati kebiasaan mereka.',
        'Pertanyaan penelitian: Pada wanita lanjut usia, apakah durasi merawat anggota keluarga yang lebih panjang dibandingkan durasi yang lebih pendek berkaitan dengan tingkat aktivitas fisik yang lebih rendah?',
      ],
      points: [
        'P: Wanita berusia 60 tahun ke atas.',
        'E: Durasi merawat anggota keluarga yang lebih panjang.',
        'C: Durasi merawat anggota keluarga yang lebih pendek.',
        'O: Durasi aktivitas fisik dalam menit per minggu.',
        'Hasil penelitian dapat menunjukkan hubungan, tetapi tidak otomatis membuktikan sebab-akibat.',
      ],
    },
    {
      title: '11. Mengubah topik menjadi pertanyaan penelitian',
      paragraphs: [
        'Topik penelitian biasanya masih bersifat umum. Dengan PICO atau PECO, topik tersebut dapat diubah menjadi pertanyaan yang lebih spesifik dan dapat diteliti.',
        'Sebagai contoh, topik awalnya adalah protein dan kesehatan lansia. Kita dapat mempersempitnya dengan menentukan populasi, paparan, pembanding, dan hasil yang ingin diukur.',
      ],
      points: [
        'Topik: Protein dan kesehatan lansia.',
        'P: Wanita berusia 60 tahun ke atas.',
        'E: Asupan protein rendah.',
        'C: Asupan protein lebih tinggi.',
        'O: Kekuatan otot yang diukur melalui kekuatan genggaman tangan.',
        'Pertanyaan akhir: Apakah asupan protein yang lebih rendah berkaitan dengan kekuatan otot yang lebih rendah pada wanita lanjut usia?',
      ],
    },
    {
      title: '12. Manfaat dan keterbatasan PICO/PECO',
      paragraphs: [
        'PICO dan PECO membantu peneliti menentukan fokus penelitian, mencari artikel ilmiah, memilih variabel, serta merencanakan pengumpulan data.',
        'Namun, kerangka ini bukan metode analisis statistik dan tidak dapat membuktikan bahwa suatu faktor menyebabkan perubahan kesehatan. Peneliti tetap perlu memilih desain penelitian, metode pengukuran, dan analisis yang sesuai.',
        'Tidak semua pertanyaan penelitian harus menggunakan PICO atau PECO. Penelitian yang bertujuan menggambarkan prevalensi atau memahami pengalaman seseorang mungkin membutuhkan kerangka lain.',
      ],
      points: [
        'Membuat pertanyaan penelitian lebih jelas.',
        'Membantu menentukan variabel penelitian.',
        'Mempermudah pencarian literatur ilmiah.',
        'Membantu merencanakan pengumpulan data.',
        'Tidak menggantikan desain penelitian dan analisis statistik.',
        'Tidak perlu memaksakan unsur yang tidak relevan.',
      ],
    },
    {
      title: "Studi kasus tesis S2 dan pengembangan S3",
      paragraphs: [
        "PECO Studi 2 tesis Ivo Yuliana (2026): P = dewasa Jepang usia 21–69 tahun; E = caregiving orang tua dengan durasi tertentu; C = non-caregiver sebagai pembanding; O = perilaku seperti melewatkan sarapan. T = periode survei Januari–Februari 2025. Paparan diamati, bukan diberikan oleh peneliti.",
        "PECO(T) usulan S3 untuk kohort: P = orang dewasa Jepang usia 21–69 tahun tanpa kebiasaan melewatkan sarapan pada baseline; E = caregiving orang tua ≥21 jam/minggu pada baseline; C = tidak merawat orang tua; O = kejadian baru kebiasaan melewatkan sarapan berdasarkan definisi yang ditetapkan; T = 12 bulan. Kelompok caregiving lain sebaiknya ditetapkan cara analisisnya, bukan dihapus setelah melihat hasil.",
        "PICO(T) alternatif intervensi: P = caregiver keluarga yang memenuhi kriteria; I = program dukungan penyiapan makanan yang terdefinisi; C = layanan biasa; O = keteraturan sarapan; T = enam bulan. Bila layak, bandingkan melalui pengacakan program, bukan dengan mengacak jam perawatan keluarga.",
        "Rujukan: tesis, Metode Studi 2; WHO (2006), bab 3 dan 5; FAO (2018), bab 4. PICO/PECO merupakan kerangka praktis pengayaan.",
      ],
      points: [
        "Latihan S3: jelaskan mengapa PECO cocok untuk studi S2 dan PICO cocok untuk evaluasi suatu program dukungan.",
      ],
    },
  ],

  example:
    'Bayangkan seorang peneliti ingin mempelajari hubungan antara waktu merawat anggota keluarga, pola makan, dan aktivitas fisik pada wanita lanjut usia. Peneliti dapat menggunakan PECO karena tidak memberikan perlakuan tertentu. P adalah wanita lanjut usia, E adalah durasi merawat anggota keluarga yang lebih panjang, C adalah durasi merawat yang lebih pendek, dan O adalah pola makan atau aktivitas fisik. Agar penelitian lebih terarah, peneliti dapat membuat dua pertanyaan terpisah: pertama mengenai hubungan waktu merawat dengan pola makan, dan kedua mengenai hubungan waktu merawat dengan aktivitas fisik. Peneliti kemudian menentukan cara mengukur setiap variabel dan mempertimbangkan faktor lain seperti usia, kondisi kesehatan, serta status ekonomi.',

  takeaways: [
    'PICO dan PECO membantu menyusun pertanyaan penelitian secara sistematis.',
    'Population menjelaskan siapa yang menjadi fokus penelitian.',
    'Intervention adalah tindakan atau perlakuan yang diberikan.',
    'Exposure adalah faktor atau kondisi yang dialami dan diamati.',
    'Comparison membantu membandingkan kelompok atau kondisi.',
    'Outcome adalah hasil yang ingin diketahui atau diukur.',
    'Time menjelaskan periode pengukuran atau pengamatan.',
    'PICO umumnya digunakan untuk pertanyaan intervensi.',
    'PECO umumnya digunakan untuk pertanyaan paparan.',
    'Pertanyaan yang jelas membantu peneliti merencanakan penelitian, tetapi tidak membuktikan hubungan sebab-akibat dengan sendirinya.',
    "PECO membantu merumuskan paparan observasional; PICO membantu merumuskan intervensi yang benar-benar diberikan.",
  ],

  quiz: {
    question:
      'Seorang peneliti ingin mengetahui hubungan antara kebiasaan mengonsumsi makanan tinggi gula dan berat badan pada siswa SMP. Peneliti hanya mengamati kebiasaan makan siswa tanpa memberikan perlakuan. Kerangka apa yang paling sesuai?',
    options: [
      'PICO, karena penelitian membahas makanan.',
      'PECO, karena peneliti mengamati paparan tanpa memberikan intervensi.',
      'PICO, karena semua penelitian kesehatan harus menggunakan PICO.',
      'Tidak perlu menentukan populasi dan hasil penelitian.',
    ],
    answer:
      'PECO, karena peneliti mengamati paparan tanpa memberikan intervensi.',
    explanation:
      'Kebiasaan mengonsumsi makanan tinggi gula merupakan Exposure atau paparan karena peneliti tidak sengaja memberikan makanan tersebut. Populasinya adalah siswa SMP, pembandingnya dapat berupa siswa dengan konsumsi gula lebih rendah, dan outcome-nya adalah berat badan. Oleh karena itu, PECO merupakan kerangka yang lebih sesuai.',
  },

  glossary: [
    {
      term: 'PICO',
      definition:
        'Kerangka pertanyaan penelitian yang terdiri dari Population, Intervention, Comparison, dan Outcome.',
    },
    {
      term: 'PECO',
      definition:
        'Kerangka pertanyaan penelitian yang terdiri dari Population, Exposure, Comparison, dan Outcome.',
    },
    {
      term: 'Population (Populasi)',
      definition:
        'Kelompok orang atau objek yang menjadi fokus penelitian.',
    },
    {
      term: 'Intervention (Intervensi)',
      definition:
        'Tindakan atau perlakuan yang diberikan atau ditetapkan sebagai bagian dari penelitian.',
    },
    {
      term: 'Exposure (Paparan)',
      definition:
        'Faktor, kebiasaan, atau kondisi yang dialami seseorang dan ingin dipelajari hubungannya dengan suatu hasil.',
    },
    {
      term: 'Comparison (Pembanding)',
      definition:
        'Kelompok atau kondisi yang digunakan sebagai dasar perbandingan dalam penelitian.',
    },
    {
      term: 'Outcome (Hasil)',
      definition:
        'Hasil atau kondisi yang diukur untuk menjawab pertanyaan penelitian.',
    },
    {
      term: 'Time (Waktu)',
      definition:
        'Periode pengukuran, pengamatan, atau tindak lanjut dalam penelitian.',
    },
    {
      term: 'PICOT',
      definition:
        'Kerangka PICO dengan tambahan unsur waktu.',
    },
    {
      term: 'PECOT',
      definition:
        'Kerangka PECO dengan tambahan unsur waktu.',
    },
    {
      term: 'Observational Study',
      definition:
        'Penelitian yang mengamati kondisi atau paparan tanpa menetapkan perlakuan kepada peserta.',
    },
    {
      term: 'Research Question',
      definition:
        'Pertanyaan utama yang ingin dijawab melalui suatu penelitian.',
    },
  ],
}

export default lesson
