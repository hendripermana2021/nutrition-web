
import type { StudyLesson } from '../lessonTypes'

const lesson: StudyLesson = {
  topic: 'Prevalensi dan Insidensi',
  englishTitle: 'Prevalence and Incidence',

  introduction:
    'Prevalensi dan insidensi merupakan ukuran penting dalam epidemiologi untuk menggambarkan frekuensi penyakit atau kondisi kesehatan dalam suatu populasi. Prevalensi menunjukkan proporsi orang yang memiliki kondisi tertentu pada suatu waktu atau periode, sedangkan insidensi mengukur kemunculan kasus baru di antara orang yang berisiko selama periode pengamatan. Insidensi memiliki dua ukuran utama, yaitu insidensi kumulatif (cumulative incidence) dan laju insidensi (incidence rate). Memahami perbedaan ketiganya membantu peneliti memilih ukuran yang tepat untuk menjawab pertanyaan penelitian.',

  objectives: [
    'Menjelaskan pengertian dan tujuan pengukuran prevalensi dan insidensi.',
    'Membedakan prevalensi titik dan prevalensi periode.',
    'Membedakan insidensi kumulatif dan laju insidensi.',
    'Memahami pembilang, penyebut, dan periode pengamatan setiap ukuran.',
    'Menghitung prevalensi, insidensi kumulatif, dan laju insidensi menggunakan contoh sederhana.',
    'Menafsirkan hubungan antara prevalensi, insidensi, dan durasi penyakit.',
    'Memilih ukuran frekuensi penyakit yang sesuai dengan pertanyaan penelitian.',
  ],

  analogy:
    'Bayangkan sebuah kolam renang. Prevalensi seperti menghitung semua orang yang sedang berada di dalam kolam pada pukul 10.00, baik yang baru masuk maupun yang sudah lama berenang. Insidensi seperti menghitung berapa orang baru yang masuk ke kolam selama satu jam di antara orang-orang yang belum berada di dalam kolam pada awal pengamatan. Jumlah orang yang sudah berada di kolam menggambarkan prevalensi, sedangkan jumlah orang yang baru masuk menggambarkan insidensi. Perbedaan ini membantu kita memahami mengapa prevalensi dan insidensi tidak dapat dipertukarkan.',

  map: [
    'Tentukan populasi dan kondisi kesehatan',
    'Prevalensi: hitung seluruh kasus yang ada',
    'Insidensi kumulatif: hitung kasus baru dari populasi berisiko',
    'Laju insidensi: hitung kasus baru berdasarkan person-time',
    'Tentukan periode pengamatan',
    'Interpretasikan ukuran sesuai pertanyaan penelitian',
  ],

  formula:
    'Prevalensi = Seluruh kasus yang ada ÷ Populasi yang dinilai\nInsidensi kumulatif = Kasus baru ÷ Populasi berisiko pada awal periode\nLaju insidensi = Kasus baru ÷ Total person-time',

  sections: [
    {
      title: '1. Mengapa Kita Mengukur Prevalensi dan Insidensi?',
      paragraphs: [
        'Epidemiologi tidak hanya mempelajari penyebab penyakit, tetapi juga ingin mengetahui seberapa banyak penyakit terjadi dan bagaimana frekuensinya berubah dalam suatu populasi.',
        'Misalnya, peneliti ingin mengetahui berapa banyak perempuan lanjut usia yang mengalami hipertensi di suatu wilayah. Peneliti juga mungkin ingin mengetahui berapa banyak perempuan yang baru mengalami hipertensi selama satu tahun.',
        'Kedua pertanyaan tersebut terlihat mirip, tetapi sebenarnya membutuhkan ukuran yang berbeda. Pertanyaan pertama berkaitan dengan prevalensi, sedangkan pertanyaan kedua berkaitan dengan insidensi.',
        'Informasi prevalensi membantu memperkirakan beban penyakit dan kebutuhan layanan kesehatan. Informasi insidensi membantu memahami kemunculan kasus baru serta mempelajari faktor yang berkaitan dengan risiko penyakit.',
      ],
      points: [
        'Prevalensi: berapa banyak orang yang memiliki kondisi?',
        'Insidensi: berapa banyak kasus baru yang muncul?',
        'Keduanya harus menggunakan definisi kasus dan populasi yang jelas.',
      ],
    },
    {
      title: '2. Prevalensi: Seberapa Banyak Orang yang Memiliki Kondisi?',
      paragraphs: [
        'Prevalensi adalah proporsi populasi yang memiliki kondisi atau penyakit tertentu pada waktu atau periode yang ditentukan.',
        'Dalam perhitungan prevalensi, pembilang mencakup seluruh kasus yang ada, baik kasus yang sudah lama terjadi maupun kasus yang baru ditemukan, selama memenuhi definisi kasus pada waktu atau periode tersebut.',
        'Penyebutnya adalah populasi yang sesuai dengan definisi pengukuran. Peneliti harus menjelaskan siapa yang termasuk dalam populasi, kapan pengukuran dilakukan, dan bagaimana kasus ditentukan.',
        'Prevalensi biasanya dinyatakan dalam persentase atau proporsi. Sebagai contoh, prevalensi 10% berarti terdapat sekitar 10 orang dengan kondisi tersebut dari setiap 100 orang dalam populasi yang dinilai.',
        'Prevalensi sangat berguna untuk memperkirakan kebutuhan pengobatan, tenaga kesehatan, fasilitas, dan program dukungan jangka panjang.',
      ],
      points: [
        'Pembilang: semua kasus yang ada pada waktu atau periode yang ditentukan.',
        'Penyebut: populasi yang dinilai dan sesuai dengan definisi penelitian.',
        'Satuan umum: persen (%) atau proporsi.',
      ],
    },
    {
      title: '3. Prevalensi Titik dan Prevalensi Periode',
      paragraphs: [
        'Prevalensi memiliki dua bentuk yang sering digunakan, yaitu prevalensi titik (point prevalence) dan prevalensi periode (period prevalence).',
        'Prevalensi titik mengukur proporsi orang yang memiliki kondisi pada satu waktu tertentu. Contohnya, peneliti menghitung jumlah penduduk yang mengalami diabetes pada tanggal 1 Januari 2026.',
        'Prevalensi periode mengukur proporsi orang yang mengalami kondisi pada suatu rentang waktu tertentu. Contohnya, peneliti menghitung orang yang pernah mengalami depresi selama periode Januari sampai Desember.',
        'Pada prevalensi periode, seseorang yang mengalami kondisi selama sebagian periode dapat tetap dihitung sebagai kasus meskipun sudah pulih sebelum periode berakhir, sesuai definisi operasional penelitian.',
        'Karena definisi waktu berbeda, prevalensi titik dan prevalensi periode tidak boleh dibandingkan secara langsung tanpa memperhatikan metode pengukuran.',
      ],
      points: [
        'Prevalensi titik: kondisi pada satu waktu tertentu.',
        'Prevalensi periode: kondisi yang dialami selama rentang waktu tertentu.',
      ],
    },
    {
      title: '4. Contoh Menghitung Prevalensi',
      paragraphs: [
        'Bayangkan sebuah penelitian dilakukan pada 1.000 penduduk. Pada tanggal pengukuran, ditemukan bahwa 80 orang memiliki hipertensi.',
        'Prevalensi hipertensi dihitung dengan membagi seluruh kasus yang ada dengan jumlah penduduk yang dinilai.',
        'Perhitungannya adalah 80 dibagi 1.000, kemudian dikalikan 100%. Hasilnya adalah 8%.',
        'Artinya, pada waktu pengukuran tersebut, 8% penduduk yang dinilai memiliki hipertensi.',
        'Angka ini tidak berarti bahwa 8% penduduk baru mengalami hipertensi pada hari tersebut. Kasus yang sudah ada sebelumnya juga termasuk dalam perhitungan.',
      ],
      points: [
        'Seluruh kasus yang ada = 80 orang.',
        'Populasi yang dinilai = 1.000 orang.',
        'Prevalensi = 80 / 1.000 × 100% = 8%.',
      ],
    },
    {
      title: '5. Insidensi: Seberapa Sering Kasus Baru Muncul?',
      paragraphs: [
        'Insidensi mengukur kemunculan kasus baru dalam suatu populasi selama periode pengamatan tertentu.',
        'Berbeda dari prevalensi, insidensi hanya menghitung orang yang baru mengalami kondisi selama periode penelitian.',
        'Orang yang sudah memiliki penyakit pada awal pengamatan biasanya tidak termasuk dalam populasi berisiko untuk mengalami kasus pertama dari penyakit yang sama.',
        'Insidensi membantu peneliti memahami bagaimana penyakit berkembang dalam populasi dan faktor apa yang berkaitan dengan kemunculan kasus baru.',
        'Ada dua ukuran insidensi yang perlu dibedakan, yaitu insidensi kumulatif (cumulative incidence) dan laju insidensi (incidence rate atau incidence density).',
      ],
      points: [
        'Pembilang: kasus baru selama periode pengamatan.',
        'Populasi berisiko: orang yang belum memiliki kondisi pada awal pengamatan dan dapat mengalami kasus baru.',
        'Waktu pengamatan harus dijelaskan.',
      ],
    },
    {
      title: '6. Insidensi Kumulatif: Risiko Selama Periode Tertentu',
      paragraphs: [
        'Insidensi kumulatif (cumulative incidence) adalah proporsi orang yang awalnya bebas dari kondisi dan kemudian mengalami kasus baru selama periode tertentu.',
        'Ukuran ini sering disebut risiko (risk) karena menggambarkan kemungkinan seseorang mengalami kondisi selama periode pengamatan.',
        'Misalnya, terdapat 500 orang yang belum mengalami hipertensi pada awal penelitian. Selama satu tahun, 25 orang mengalami hipertensi baru.',
        'Insidensi kumulatifnya adalah 25 dibagi 500, yaitu 0,05 atau 5% selama satu tahun.',
        'Artinya, sekitar 5 dari setiap 100 orang yang berisiko pada awal penelitian mengalami hipertensi baru selama periode satu tahun.',
        'Perhitungan sederhana ini paling mudah ditafsirkan ketika peserta memiliki periode pengamatan yang relatif sama dan status penyakit diketahui secara memadai. Jika lama pengamatan sangat berbeda, ukuran ini memerlukan pendekatan yang memperhitungkan waktu.',
      ],
      points: [
        'Pembilang: kasus baru.',
        'Penyebut: jumlah orang berisiko pada awal periode.',
        'Satuan: proporsi atau persentase selama periode tertentu.',
        'Contoh: 25 / 500 × 100% = 5% dalam satu tahun.',
      ],
    },
    {
      title: '7. Laju Insidensi: Memperhitungkan Waktu Pengamatan',
      paragraphs: [
        'Dalam penelitian nyata, tidak semua peserta selalu diamati selama waktu yang sama. Ada peserta yang mengikuti penelitian selama satu tahun, sementara peserta lain mungkin hanya mengikuti penelitian selama enam bulan.',
        'Laju insidensi (incidence rate) mengatasi perbedaan tersebut dengan menggunakan total person-time, yaitu akumulasi waktu setiap peserta berada dalam pengamatan dan masih berisiko mengalami kejadian.',
        'Misalnya, 10 kasus baru ditemukan selama total 2.000 orang-tahun pengamatan. Laju insidensinya adalah 10 dibagi 2.000, yaitu 0,005 kasus per orang-tahun.',
        'Agar lebih mudah dibaca, angka tersebut dapat dikalikan 1.000 sehingga menjadi 5 kasus per 1.000 orang-tahun.',
        'Perlu diperhatikan bahwa laju insidensi bukan persentase risiko. Angka 5 kasus per 1.000 orang-tahun tidak berarti 5% orang pasti mengalami penyakit dalam satu tahun.',
        'Laju insidensi menggambarkan kecepatan kemunculan kasus dalam kaitannya dengan waktu pengamatan.',
      ],
      points: [
        'Person-time = total waktu pengamatan individu ketika masih berisiko.',
        'Laju insidensi = kasus baru / total person-time.',
        'Satuan: kasus per orang-tahun, orang-bulan, atau satuan waktu lainnya.',
        'Contoh: 10 / 2.000 × 1.000 = 5 kasus per 1.000 orang-tahun.',
      ],
    },
    {
      title: '8. Memahami Person-Time',
      paragraphs: [
        'Person-time merupakan gabungan waktu pengamatan dari seluruh peserta yang masih berisiko mengalami kejadian.',
        'Bayangkan tiga peserta mengikuti penelitian. Peserta pertama diamati selama satu tahun, peserta kedua selama dua tahun, dan peserta ketiga selama enam bulan sebelum keluar dari penelitian.',
        'Total waktu pengamatan mereka adalah 1 + 2 + 0,5 = 3,5 orang-tahun, dengan asumsi mereka tetap berisiko selama waktu tersebut.',
        'Jika seorang peserta mengalami penyakit, meninggal, atau keluar dari penelitian, kontribusi person-time biasanya berhenti pada waktu kejadian atau saat ia tidak lagi berada dalam pengamatan, sesuai rancangan penelitian.',
        'Penggunaan person-time memungkinkan peneliti memperhitungkan perbedaan lama pengamatan. Namun, interpretasi laju insidensi tetap membutuhkan pemahaman mengenai pola waktu kejadian dan populasi yang diamati.',
      ],
      points: [
        '1 orang diamati selama 1 tahun = 1 orang-tahun.',
        '2 orang masing-masing diamati selama 1 tahun = 2 orang-tahun.',
        '4 orang masing-masing diamati selama 6 bulan = 2 orang-tahun.',
      ],
    },
    {
      title: '9. Perbedaan Prevalensi dan Insidensi',
      paragraphs: [
        'Perbedaan paling mendasar adalah prevalensi menghitung kasus yang ada, sedangkan insidensi menghitung kasus baru.',
        'Prevalensi memberikan gambaran tentang beban penyakit dalam populasi. Sebaliknya, insidensi memberikan gambaran mengenai kemunculan penyakit baru dalam periode tertentu.',
        'Seseorang yang sudah mengalami penyakit sebelum penelitian dimulai tetap dapat dihitung dalam prevalensi, tetapi biasanya tidak termasuk dalam populasi berisiko untuk menghitung insidensi kasus pertama penyakit tersebut.',
        'Kedua ukuran dapat digunakan bersama. Prevalensi membantu memahami kebutuhan layanan kesehatan, sementara insidensi membantu mempelajari risiko dan faktor yang berkaitan dengan munculnya penyakit.',
      ],
      points: [
        'Prevalensi: kasus lama dan baru yang masih memenuhi definisi kasus.',
        'Insidensi kumulatif: kasus baru / populasi berisiko pada awal periode.',
        'Laju insidensi: kasus baru / total person-time.',
      ],
    },
    {
      title: '10. Hubungan antara Prevalensi, Insidensi, dan Durasi Penyakit',
      paragraphs: [
        'Prevalensi tidak hanya dipengaruhi oleh jumlah kasus baru, tetapi juga oleh lamanya seseorang hidup dengan kondisi tersebut.',
        'Jika suatu penyakit memiliki insidensi yang relatif stabil dan durasi penyakit yang panjang, prevalensinya dapat menjadi tinggi karena kasus terus berada dalam populasi dalam waktu lama.',
        'Sebaliknya, penyakit yang memiliki durasi sangat singkat dapat memiliki prevalensi rendah meskipun kasus baru muncul cukup sering.',
        'Dalam kondisi tertentu, populasi yang relatif stabil, dan asumsi epidemiologis yang sesuai, hubungan antara prevalensi, insidensi, dan durasi dapat diperkirakan dengan rumus:',
        'Prevalensi ≈ Insidensi × Durasi rata-rata penyakit.',
        'Hubungan ini merupakan pendekatan, bukan rumus universal. Rumus tersebut paling sesuai dalam keadaan prevalensi relatif rendah, populasi stabil, dan kondisi penyakit serta migrasi tidak berubah secara drastis.',
      ],
      points: [
        'Insidensi meningkat dapat meningkatkan prevalensi.',
        'Durasi penyakit yang lebih panjang dapat meningkatkan prevalensi.',
        'Pemulihan atau kematian yang lebih cepat dapat menurunkan prevalensi.',
        'Migrasi masuk dan keluar populasi juga dapat memengaruhi prevalensi.',
      ],
    },
    {
      title: '11. Kesalahan Umum dalam Menghitung dan Menafsirkan',
      paragraphs: [
        'Kesalahan pertama adalah memasukkan kasus lama ke dalam perhitungan insidensi. Insidensi harus berfokus pada kasus baru selama periode yang ditentukan.',
        'Kesalahan kedua adalah menggunakan seluruh populasi sebagai penyebut insidensi tanpa memeriksa siapa yang sudah memiliki penyakit pada awal penelitian.',
        'Kesalahan ketiga adalah tidak menjelaskan periode pengamatan. Insidensi kumulatif 5% selama enam bulan tidak sama artinya dengan 5% selama lima tahun.',
        'Kesalahan keempat adalah menganggap laju insidensi sebagai persentase risiko. Laju insidensi memiliki satuan person-time dan tidak dapat langsung dibaca sebagai probabilitas.',
        'Kesalahan kelima adalah membandingkan prevalensi dari populasi dengan definisi kasus, kelompok usia, atau metode pengukuran yang berbeda tanpa mempertimbangkan perbedaan tersebut.',
        'Peneliti harus selalu menjelaskan definisi kasus, populasi, pembilang, penyebut, dan periode pengamatan.',
      ],
    },
    {
      title: '12. Penerapan dalam Penelitian Gizi dan Kesehatan Lansia',
      paragraphs: [
        'Bayangkan seorang peneliti ingin mempelajari diabetes pada perempuan berusia 60 tahun ke atas.',
        'Jika peneliti ingin mengetahui berapa banyak perempuan yang sudah hidup dengan diabetes pada saat survei, ia menggunakan prevalensi. Informasi ini dapat membantu memperkirakan kebutuhan layanan pengobatan, pemantauan gula darah, dan edukasi nutrisi.',
        'Namun, jika peneliti ingin mengetahui berapa banyak perempuan yang baru mengalami diabetes selama tiga tahun, ia perlu melakukan tindak lanjut pada peserta yang belum memiliki diabetes pada awal penelitian. Pertanyaan ini berkaitan dengan insidensi.',
        'Dalam penelitian yang sama, peneliti juga dapat mempelajari apakah pola makan, aktivitas fisik, status gizi, atau riwayat keluarga berhubungan dengan kemunculan kasus baru.',
        'Pemilihan ukuran harus sesuai dengan tujuan penelitian. Survei potong lintang umumnya dapat digunakan untuk mengukur prevalensi, sedangkan pengukuran insidensi membutuhkan informasi kasus baru dan waktu pengamatan yang sesuai.',
      ],
    },
    {
      title: '13. Memilih Ukuran yang Tepat untuk Pertanyaan Penelitian',
      paragraphs: [
        'Jika tujuan penelitian adalah mengetahui beban penyakit saat ini, prevalensi titik sering menjadi pilihan yang tepat.',
        'Jika tujuan penelitian adalah mengetahui berapa banyak orang yang mengalami penyakit baru selama periode tertentu, insidensi kumulatif dapat digunakan ketika populasi berisiko dan periode pengamatan terdefinisi dengan baik.',
        'Jika lama pengamatan peserta berbeda-beda atau terdapat waktu masuk dan keluar penelitian yang berbeda, laju insidensi dapat menjadi pilihan yang lebih sesuai.',
        'Peneliti juga perlu mempertimbangkan rancangan penelitian, kelengkapan data, definisi kejadian, dan kemungkinan kehilangan tindak lanjut.',
        'Tidak ada satu ukuran yang selalu paling baik. Ukuran yang tepat adalah ukuran yang paling sesuai untuk menjawab pertanyaan penelitian.',
      ],
    },
  ],

  example:
    'Sebuah penelitian melibatkan 1.000 perempuan lanjut usia. Pada tanggal pengukuran, 120 orang diketahui memiliki hipertensi. Prevalensi titik hipertensi adalah 120 / 1.000 = 12%. Peneliti kemudian melakukan penelitian lanjutan terhadap 880 orang yang belum mengalami hipertensi. Selama satu tahun, 44 orang mengalami hipertensi baru. Insidensi kumulatifnya adalah 44 / 880 = 5% selama satu tahun. Jika lama pengamatan setiap peserta berbeda, peneliti dapat menghitung laju insidensi dengan membagi jumlah kasus baru dengan total person-time. Ketiga ukuran tersebut menjawab pertanyaan yang berbeda dan tidak boleh ditafsirkan sebagai ukuran yang sama.',

  takeaways: [
    'Prevalensi mengukur proporsi orang yang memiliki kondisi pada waktu atau periode tertentu.',
    'Prevalensi titik mengukur kondisi pada satu waktu, sedangkan prevalensi periode mengukur kondisi selama suatu rentang waktu.',
    'Insidensi mengukur kemunculan kasus baru di antara orang yang berisiko.',
    'Insidensi kumulatif menggambarkan risiko selama periode tertentu.',
    'Laju insidensi membagi kasus baru dengan total person-time.',
    'Kasus lama tidak dimasukkan sebagai kasus baru dalam perhitungan insidensi.',
    'Prevalensi dipengaruhi oleh insidensi, durasi penyakit, pemulihan, kematian, dan migrasi.',
    'Setiap perhitungan harus menjelaskan pembilang, penyebut, populasi, definisi kasus, dan waktu pengamatan.',
    'Ukuran yang dipilih harus sesuai dengan pertanyaan penelitian dan rancangan penelitian.',
  ],

  quiz: {
    question:
      'Sebuah penelitian mengikuti 400 orang yang belum mengalami hipertensi pada awal pengamatan. Selama satu tahun, 20 orang mengalami hipertensi baru. Ukuran apa yang paling tepat untuk menghitung proporsi peserta yang mengalami hipertensi selama satu tahun?',
    options: [
      'Prevalensi titik',
      'Insidensi kumulatif',
      'Laju insidensi tanpa informasi person-time',
      'Jumlah seluruh kasus lama dan baru',
    ],
    answer: 'Insidensi kumulatif',
    explanation:
      'Insidensi kumulatif dihitung dengan membagi jumlah kasus baru selama periode tertentu dengan jumlah orang yang berisiko pada awal periode. Dalam contoh ini, hasilnya adalah 20 / 400 × 100% = 5% selama satu tahun.',
  },

  glossary: [
    {
      term: 'Prevalensi (Prevalence)',
      definition:
        'Proporsi populasi yang memiliki kondisi atau penyakit pada waktu atau periode tertentu.',
    },
    {
      term: 'Prevalensi Titik (Point Prevalence)',
      definition:
        'Proporsi populasi yang memiliki kondisi pada satu waktu tertentu.',
    },
    {
      term: 'Prevalensi Periode (Period Prevalence)',
      definition:
        'Proporsi populasi yang mengalami kondisi selama rentang waktu yang ditentukan.',
    },
    {
      term: 'Insidensi (Incidence)',
      definition:
        'Ukuran kemunculan kasus baru dalam populasi yang berisiko selama periode pengamatan.',
    },
    {
      term: 'Insidensi Kumulatif (Cumulative Incidence)',
      definition:
        'Proporsi individu yang berisiko pada awal periode dan mengalami kejadian baru selama periode tersebut.',
    },
    {
      term: 'Laju Insidensi (Incidence Rate)',
      definition:
        'Jumlah kasus baru dibagi dengan total person-time yang dikumpulkan dari individu yang berisiko.',
    },
    {
      term: 'Populasi Berisiko (Population at Risk)',
      definition:
        'Kelompok individu yang belum mengalami kejadian yang diteliti dan berpotensi mengalaminya selama periode pengamatan.',
    },
    {
      term: 'Person-Time',
      definition:
        'Akumulasi waktu pengamatan setiap individu ketika masih berada dalam pengamatan dan berisiko mengalami kejadian.',
    },
    {
      term: 'Durasi Penyakit (Disease Duration)',
      definition:
        'Lamanya seseorang hidup dengan atau mengalami suatu kondisi kesehatan.',
    },
    {
      term: 'Kasus Baru (Incident Case)',
      definition:
        'Kasus yang pertama kali memenuhi definisi kejadian atau penyakit selama periode pengamatan.',
    },
    {
      term: 'Beban Penyakit (Disease Burden)',
      definition:
        'Dampak suatu penyakit terhadap individu, masyarakat, dan sistem kesehatan, termasuk kebutuhan layanan dan sumber daya.',
    },
  ],
}

export default lesson
