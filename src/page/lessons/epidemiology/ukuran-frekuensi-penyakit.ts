
import type { StudyLesson } from '../lessonTypes'

const lesson: StudyLesson = {
  topic: 'Ukuran Frekuensi Penyakit',
  englishTitle: 'Measures of Disease Frequency',

  introduction:
    'Ukuran frekuensi penyakit digunakan untuk menggambarkan seberapa sering suatu masalah kesehatan ditemukan atau terjadi dalam populasi. Ukuran ini menjadi dasar penting dalam epidemiologi karena membantu peneliti memahami besarnya masalah kesehatan, membandingkan populasi, dan merencanakan intervensi. Beberapa ukuran yang umum digunakan adalah hitungan kasus, proporsi, prevalensi, risiko atau insidensi kumulatif, serta laju insidensi. Meskipun semuanya berkaitan dengan jumlah kejadian, setiap ukuran memiliki penyebut, makna, dan cara interpretasi yang berbeda.',

  objectives: [
    'Memahami perbedaan antara hitungan kasus, proporsi, prevalensi, risiko, dan laju insidensi.',
    'Menjelaskan peran pembilang dan penyebut dalam pengukuran frekuensi penyakit.',
    'Menghitung proporsi, prevalensi, risiko, dan laju insidensi menggunakan contoh sederhana.',
    'Memahami penggunaan person-time dalam penelitian epidemiologi.',
    'Memilih ukuran frekuensi yang sesuai dengan pertanyaan penelitian.',
    'Menghindari kesalahan interpretasi ketika membandingkan frekuensi penyakit antar-populasi.',
  ],

  analogy:
    'Bayangkan dua sekolah sedang membandingkan jumlah siswa yang mengalami flu. Sekolah A memiliki 40 siswa sakit, sedangkan sekolah B memiliki 20 siswa sakit. Jika hanya melihat hitungan, sekolah A tampak memiliki lebih banyak kasus. Namun, bagaimana jika sekolah A memiliki 1.000 siswa dan sekolah B hanya 100 siswa? Proporsi siswa yang sakit di sekolah B justru lebih tinggi. Sekarang bayangkan kita mengikuti siswa selama satu tahun. Kita juga perlu memperhitungkan berapa lama setiap siswa diamati. Inilah alasan epidemiologi menggunakan ukuran yang berbeda untuk menjawab pertanyaan yang berbeda.',

  map: [
    'Hitungan kasus (Count)',
    'Proporsi (Proportion)',
    'Prevalensi (Prevalence)',
    'Risiko atau insidensi kumulatif (Cumulative Incidence)',
    'Laju insidensi (Incidence Rate)',
    'Person-time dan pemilihan ukuran',
  ],

  formula:
    'Proporsi = Bagian ÷ Keseluruhan\nPrevalensi = Kasus yang ada ÷ Populasi yang dinilai\nRisiko = Kasus baru ÷ Populasi berisiko pada awal periode\nLaju insidensi = Kasus baru ÷ Total person-time',

  sections: [
    {
      title: '1. Mengapa Kita Membutuhkan Ukuran Frekuensi Penyakit?',
      paragraphs: [
        'Dalam epidemiologi, kita tidak cukup hanya mengetahui bahwa suatu penyakit terjadi. Kita juga perlu mengetahui seberapa sering penyakit tersebut ditemukan, siapa yang mengalaminya, dan bagaimana frekuensinya berubah dari waktu ke waktu.',
        'Sebagai contoh, laporan kesehatan dapat menyebutkan bahwa terdapat 500 kasus diabetes di suatu wilayah. Angka tersebut memberikan informasi mengenai jumlah kasus, tetapi belum menjelaskan seberapa besar masalah tersebut dibandingkan dengan jumlah penduduk.',
        'Ukuran frekuensi membantu menjawab pertanyaan seperti: berapa banyak orang yang sedang mengalami penyakit, berapa banyak orang yang mengalami penyakit baru, dan seberapa cepat kasus baru muncul dalam suatu populasi?',
      ],
      points: [
        'Menggambarkan besarnya masalah kesehatan.',
        'Membandingkan frekuensi penyakit antarwilayah atau kelompok.',
        'Memantau perubahan kondisi kesehatan dari waktu ke waktu.',
        'Membantu menentukan prioritas program kesehatan.',
      ],
    },
    {
      title: '2. Hitungan Kasus (Count)',
      paragraphs: [
        'Hitungan kasus adalah jumlah kejadian atau individu yang memenuhi definisi suatu kondisi kesehatan. Ukuran ini merupakan bentuk pengukuran paling sederhana karena hanya menghitung berapa banyak kasus yang ditemukan.',
        'Misalnya, sebuah puskesmas mencatat 75 pasien baru yang didiagnosis mengalami hipertensi selama bulan Januari. Angka 75 merupakan hitungan kasus baru.',
        'Hitungan sangat berguna untuk perencanaan kebutuhan layanan kesehatan, seperti jumlah obat, tenaga kesehatan, tempat tidur, dan fasilitas pemeriksaan.',
        'Namun, hitungan tidak memperhitungkan ukuran populasi. Oleh karena itu, jumlah kasus yang lebih besar tidak selalu berarti risiko atau frekuensi penyakit lebih tinggi.',
      ],
      points: [
        'Tidak memiliki penyebut populasi.',
        'Tidak menunjukkan proporsi penduduk yang terdampak.',
        'Sangat dipengaruhi oleh ukuran populasi.',
        'Cocok untuk menggambarkan beban kasus dan kebutuhan layanan.',
      ],
    },
    {
      title: '3. Proporsi (Proportion)',
      paragraphs: [
        'Proporsi menggambarkan bagian dari suatu keseluruhan. Pembilang merupakan bagian dari penyebut, sehingga nilai proporsi berada antara 0 dan 1 atau dapat dinyatakan dalam bentuk persentase.',
        'Contohnya, dari 200 mahasiswa yang diperiksa, 50 mahasiswa mengalami anemia. Proporsi mahasiswa yang mengalami anemia adalah 50 dibagi 200, yaitu 0,25 atau 25%.',
        'Artinya, 25% dari mahasiswa yang diperiksa mengalami anemia. Angka ini lebih informatif daripada hanya menyebutkan 50 kasus karena sudah mempertimbangkan jumlah seluruh mahasiswa yang diperiksa.',
        'Prevalensi merupakan salah satu contoh ukuran yang berbentuk proporsi. Namun, tidak semua proporsi merupakan prevalensi karena maknanya bergantung pada apa yang dihitung dan bagaimana populasi didefinisikan.',
      ],
      points: [
        'Pembilang merupakan bagian dari penyebut.',
        'Dapat dinyatakan sebagai pecahan, desimal, atau persentase.',
        'Tidak memiliki satuan waktu secara terpisah.',
        'Interpretasinya bergantung pada definisi pembilang dan penyebut.',
      ],
    },
    {
      title: '4. Prevalensi (Prevalence)',
      paragraphs: [
        'Prevalensi adalah proporsi individu dalam suatu populasi yang memiliki kondisi kesehatan tertentu pada waktu tertentu atau selama periode yang ditentukan.',
        'Prevalensi menghitung seluruh kasus yang ada, bukan hanya kasus baru. Oleh karena itu, seseorang yang sudah mengalami penyakit sebelum waktu pengukuran tetap dapat dihitung sebagai kasus.',
        'Contohnya, dari 1.000 orang lanjut usia yang diperiksa, ditemukan 180 orang mengalami hipertensi. Prevalensi hipertensi adalah 180 dibagi 1.000, yaitu 18%.',
        'Artinya, 18% dari populasi yang diperiksa mengalami hipertensi pada saat pengukuran tersebut.',
        'Prevalensi sering digunakan dalam survei kesehatan masyarakat untuk menggambarkan beban penyakit atau kondisi kesehatan yang ada.',
      ],
      points: [
        'Menghitung kasus yang sudah ada.',
        'Dapat digunakan untuk penyakit akut maupun kronis.',
        'Berguna untuk memperkirakan kebutuhan layanan kesehatan.',
        'Tidak secara langsung menunjukkan jumlah kasus baru.',
      ],
    },
    {
      title: '5. Prevalensi Titik dan Prevalensi Periode',
      paragraphs: [
        'Prevalensi dapat diukur menggunakan dua pendekatan utama, yaitu prevalensi titik dan prevalensi periode.',
        'Prevalensi titik (point prevalence) menggambarkan proporsi individu yang memiliki kondisi kesehatan pada satu titik waktu tertentu. Contohnya adalah prevalensi diabetes pada tanggal 1 Januari 2026.',
        'Prevalensi periode (period prevalence) menggambarkan proporsi individu yang mengalami kondisi kesehatan selama suatu rentang waktu tertentu. Contohnya adalah proporsi penduduk yang pernah mengalami influenza selama Januari hingga Desember 2026.',
        'Perbedaan utamanya terletak pada jendela waktu yang digunakan. Peneliti harus menjelaskan dengan jelas apakah pengukuran dilakukan pada satu titik waktu atau selama periode tertentu.',
      ],
      points: [
        'Prevalensi titik: kondisi pada satu waktu tertentu.',
        'Prevalensi periode: kondisi yang dialami selama rentang waktu tertentu.',
        'Keduanya menghitung kasus yang ada sesuai definisi waktu masing-masing.',
      ],
    },
    {
      title: '6. Risiko atau Insidensi Kumulatif (Cumulative Incidence)',
      paragraphs: [
        'Risiko atau insidensi kumulatif menggambarkan peluang seseorang mengalami suatu hasil kesehatan baru selama periode pengamatan tertentu.',
        'Berbeda dari prevalensi, ukuran ini hanya menghitung kasus baru. Populasi yang digunakan sebagai penyebut adalah individu yang berisiko mengalami hasil tersebut pada awal periode pengamatan.',
        'Sebagai contoh, terdapat 500 orang yang belum mengalami hipertensi pada awal penelitian. Setelah diikuti selama satu tahun, 25 orang mengalami hipertensi baru.',
        'Risiko mengalami hipertensi selama satu tahun adalah 25 dibagi 500, yaitu 0,05 atau 5%.',
        'Artinya, 5% dari kelompok yang awalnya berisiko mengalami hipertensi selama periode pengamatan satu tahun tersebut.',
        'Interpretasi ini mengasumsikan bahwa status hasil kesehatan dan periode pengamatan didefinisikan dengan tepat. Dalam praktiknya, kehilangan peserta selama tindak lanjut juga perlu diperhatikan.',
      ],
      points: [
        'Menghitung kasus baru.',
        'Penyebut adalah populasi yang berisiko pada awal periode.',
        'Memiliki periode pengamatan yang jelas.',
        'Dapat diinterpretasikan sebagai risiko selama periode tersebut.',
      ],
    },
    {
      title: '7. Laju Insidensi (Incidence Rate)',
      paragraphs: [
        'Laju insidensi mengukur seberapa cepat kasus baru muncul dengan memperhitungkan total waktu individu berada dalam pengamatan dan masih berisiko mengalami hasil kesehatan.',
        'Penyebutnya bukan hanya jumlah orang, melainkan akumulasi person-time. Person-time merupakan gabungan waktu pengamatan dari seluruh peserta.',
        'Sebagai contoh, sebuah penelitian mengamati 100 orang selama satu tahun penuh. Jika semua peserta menyelesaikan pengamatan, total waktu pengamatan adalah 100 orang-tahun.',
        'Jika selama periode tersebut ditemukan 5 kasus baru, laju insidensinya adalah 5 dibagi 100, yaitu 0,05 kasus per orang-tahun atau 50 kasus per 1.000 orang-tahun.',
        'Laju insidensi bukan persentase risiko. Nilai ini menunjukkan kecepatan munculnya kasus baru berdasarkan akumulasi waktu pengamatan.',
      ],
      points: [
        'Pembilang: jumlah kasus baru.',
        'Penyebut: total person-time yang berisiko.',
        'Satuan dapat berupa kasus per orang-tahun atau kasus per 1.000 orang-tahun.',
        'Cocok ketika lama pengamatan setiap peserta berbeda.',
      ],
    },
    {
      title: '8. Memahami Person-Time',
      paragraphs: [
        'Person-time adalah jumlah waktu yang disumbangkan oleh seluruh peserta selama mereka berada dalam pengamatan dan masih berisiko mengalami hasil yang diteliti.',
        'Setiap peserta dapat menyumbangkan waktu yang berbeda. Ada peserta yang diamati selama satu tahun penuh, ada yang keluar setelah enam bulan, dan ada yang mengalami penyakit setelah tiga bulan.',
        'Misalnya, empat peserta memberikan kontribusi waktu masing-masing 12 bulan, 12 bulan, 6 bulan, dan 6 bulan. Total pengamatan adalah 36 bulan atau 3 orang-tahun.',
        'Jika seorang peserta mengalami hasil yang diteliti, ia biasanya berhenti menyumbangkan waktu berisiko untuk kejadian pertama setelah tanggal kejadian tersebut. Aturan penghentian waktu juga dapat mencakup kehilangan tindak lanjut, kematian, atau akhir penelitian.',
        'Person-time membantu peneliti menghitung laju kejadian ketika durasi pengamatan tidak sama. Namun, penggunaan laju tetap membutuhkan pertimbangan mengenai pola risiko sepanjang waktu dan cara peserta masuk serta keluar dari pengamatan.',
      ],
      points: [
        '1 orang yang diamati selama 1 tahun = 1 orang-tahun.',
        '2 orang yang masing-masing diamati selama 6 bulan = 1 orang-tahun.',
        'Waktu peserta berhenti dihitung sesuai aturan penelitian.',
        'Person-time tidak sama dengan jumlah peserta.',
      ],
    },
    {
      title: '9. Perbedaan Risiko dan Laju Insidensi',
      paragraphs: [
        'Risiko dan laju insidensi sama-sama digunakan untuk mengukur kejadian baru, tetapi keduanya menjawab pertanyaan yang berbeda.',
        'Risiko menjawab: berapa peluang seseorang mengalami penyakit selama periode tertentu? Laju insidensi menjawab: seberapa cepat kasus baru muncul berdasarkan waktu pengamatan yang terkumpul?',
        'Risiko memiliki penyebut berupa jumlah individu yang berisiko pada awal periode, sedangkan laju insidensi menggunakan total person-time.',
        'Sebagai contoh, risiko 5% selama satu tahun berarti 5 dari setiap 100 individu dalam kelompok awal mengalami hasil tersebut selama satu tahun. Sebaliknya, laju 50 kasus per 1.000 orang-tahun menggambarkan jumlah kejadian relatif terhadap total waktu berisiko yang terkumpul.',
        'Keduanya tidak dapat dipertukarkan secara langsung. Mengubah laju menjadi risiko memerlukan informasi atau asumsi tambahan tentang pola kejadian dan lama waktu.',
      ],
      points: [
        'Risiko: peluang atau proporsi kasus baru selama periode tertentu.',
        'Laju: kecepatan kejadian berdasarkan person-time.',
        'Risiko tidak memiliki satuan person-time.',
        'Laju memiliki satuan waktu pada penyebutnya.',
      ],
    },
    {
      title: '10. Penyebut Menentukan Makna Ukuran',
      paragraphs: [
        'Penyebut merupakan bagian yang sangat penting dalam setiap ukuran frekuensi. Kesalahan memilih penyebut dapat menghasilkan angka yang benar secara matematis tetapi salah secara epidemiologis.',
        'Untuk prevalensi, penyebut harus menggambarkan populasi yang dinilai dan sesuai dengan definisi kasus. Untuk risiko, penyebut harus mencakup individu yang belum mengalami hasil yang diteliti dan masih berisiko pada awal pengamatan.',
        'Untuk laju insidensi, penyebut harus mencakup person-time yang disumbangkan selama peserta masih berada dalam kondisi berisiko.',
        'Ketika membandingkan dua wilayah, pastikan populasi, definisi kasus, periode pengamatan, dan metode pengumpulan data sebanding.',
        'Jika struktur populasi berbeda, misalnya satu wilayah memiliki lebih banyak penduduk lanjut usia, standardisasi dapat diperlukan agar perbandingan tidak hanya mencerminkan perbedaan komposisi populasi.',
      ],
      points: [
        'Pastikan pembilang dan penyebut berasal dari populasi yang sesuai.',
        'Gunakan definisi kasus yang konsisten.',
        'Jelaskan periode pengamatan.',
        'Pertimbangkan perbedaan karakteristik populasi.',
      ],
    },
    {
      title: '11. Contoh Perhitungan: Membandingkan Dua Kabupaten',
      paragraphs: [
        'Kabupaten A mencatat 100 kasus penyakit tertentu dengan jumlah penduduk 10.000 orang. Kabupaten B mencatat 60 kasus dengan jumlah penduduk 2.000 orang.',
        'Jika hanya melihat hitungan, Kabupaten A memiliki lebih banyak kasus. Namun, setelah menghitung proporsi kasus, hasilnya menjadi berbeda.',
        'Kabupaten A: 100 dibagi 10.000 = 1%. Kabupaten B: 60 dibagi 2.000 = 3%.',
        'Dengan demikian, proporsi kasus di Kabupaten B lebih tinggi, meskipun jumlah kasus absolutnya lebih sedikit.',
        'Contoh ini menunjukkan bahwa jumlah kasus saja tidak cukup untuk menyimpulkan wilayah mana yang memiliki frekuensi penyakit lebih tinggi. Kita juga harus memastikan bahwa definisi kasus dan periode pengamatan kedua wilayah sebanding.',
      ],
      points: [
        'Kabupaten A: 100 dari 10.000 = 1%.',
        'Kabupaten B: 60 dari 2.000 = 3%.',
        'Hitungan terbesar tidak selalu berarti proporsi terbesar.',
      ],
    },
    {
      title: '12. Hubungan Prevalensi dan Insidensi',
      paragraphs: [
        'Prevalensi dan insidensi saling berhubungan, tetapi keduanya menggambarkan hal yang berbeda. Insidensi berkaitan dengan munculnya kasus baru, sedangkan prevalensi menggambarkan seluruh kasus yang ada.',
        'Prevalensi dipengaruhi oleh jumlah kasus baru, lama seseorang mengalami kondisi tersebut, kesembuhan, kematian, serta perubahan populasi akibat migrasi.',
        'Dalam kondisi populasi yang relatif stabil dan asumsi tertentu, prevalensi dapat diperkirakan menggunakan hubungan sederhana: prevalensi kira-kira sama dengan insidensi dikalikan durasi penyakit.',
        'Hubungan tersebut bukan rumus universal. Rumus ini lebih sesuai sebagai pendekatan ketika prevalensi relatif rendah, kejadian dan durasi cukup stabil, serta kondisi populasi memenuhi asumsi yang diperlukan.',
        'Karena itu, peningkatan prevalensi tidak selalu berarti jumlah kasus baru meningkat. Prevalensi juga dapat meningkat ketika orang hidup lebih lama dengan kondisi tersebut atau ketika tingkat kesembuhan berubah.',
      ],
      points: [
        'Insidensi: kasus baru.',
        'Prevalensi: seluruh kasus yang ada.',
        'Durasi penyakit dapat memengaruhi prevalensi.',
        'Perubahan prevalensi tidak selalu menunjukkan perubahan insidensi.',
      ],
    },
    {
      title: '13. Standardisasi dalam Perbandingan Populasi',
      paragraphs: [
        'Ketika membandingkan frekuensi penyakit antarwilayah atau kelompok, karakteristik populasi perlu diperhatikan. Salah satu karakteristik yang sering memengaruhi perbandingan adalah usia.',
        'Misalnya, wilayah A memiliki populasi yang lebih tua dibandingkan wilayah B. Karena beberapa penyakit lebih sering ditemukan pada kelompok usia lanjut, angka penyakit kasar di wilayah A mungkin lebih tinggi meskipun risiko pada kelompok usia yang sama sebenarnya serupa.',
        'Standardisasi membantu membuat perbandingan yang lebih adil dengan menyesuaikan perbedaan struktur populasi, misalnya menggunakan distribusi usia dari populasi standar.',
        'Angka yang telah distandardisasi merupakan ukuran perbandingan untuk tujuan tertentu. Angka tersebut tidak selalu sama dengan frekuensi aktual yang dialami populasi setempat.',
      ],
      points: [
        'Perbedaan komposisi usia dapat memengaruhi angka kasar.',
        'Standardisasi dapat membantu perbandingan yang lebih adil.',
        'Angka kasar dan angka terstandardisasi memiliki tujuan interpretasi yang berbeda.',
      ],
    },
    {
      title: '14. Kesalahan Umum dalam Menggunakan Ukuran Frekuensi',
      paragraphs: [
        'Kesalahan yang sering terjadi adalah menyebut jumlah kasus sebagai risiko. Padahal, jumlah kasus tidak mempertimbangkan jumlah individu yang berisiko.',
        'Kesalahan lainnya adalah menggunakan seluruh populasi sebagai penyebut risiko, termasuk orang yang sudah mengalami penyakit pada awal pengamatan. Untuk menghitung risiko kasus pertama, individu yang sudah mengalami hasil tersebut umumnya tidak termasuk dalam populasi berisiko.',
        'Peneliti juga terkadang menganggap laju insidensi sebagai persentase risiko. Padahal, laju menggunakan person-time dan memiliki satuan waktu pada penyebutnya.',
        'Kesalahan interpretasi juga dapat muncul ketika dua angka dibandingkan tanpa memperhatikan perbedaan periode pengamatan, definisi kasus, metode pengukuran, atau struktur usia populasi.',
      ],
      points: [
        'Menyamakan hitungan kasus dengan risiko.',
        'Menggunakan penyebut yang tidak sesuai.',
        'Menganggap laju insidensi sebagai persentase.',
        'Membandingkan populasi tanpa memeriksa periode dan definisi kasus.',
        'Mengabaikan kehilangan tindak lanjut dan perbedaan lama pengamatan.',
      ],
    },
    {
      title: '15. Penerapan dalam Penelitian Gizi dan Lansia',
      paragraphs: [
        'Ukuran frekuensi penyakit banyak digunakan dalam penelitian gizi dan kesehatan lansia. Peneliti dapat menggunakannya untuk menggambarkan prevalensi malnutrisi, prevalensi anemia, atau kejadian baru penurunan status kesehatan selama tindak lanjut.',
        'Misalnya, sebuah penelitian potong lintang memeriksa 400 perempuan lanjut usia dan menemukan 80 orang mengalami malnutrisi. Prevalensi malnutrisi adalah 80 dibagi 400, yaitu 20%.',
        'Dalam penelitian kohort, peneliti dapat mengikuti perempuan lanjut usia yang belum mengalami malnutrisi pada awal penelitian. Jika 30 dari 300 peserta mengalami malnutrisi baru selama satu tahun, risiko selama satu tahun adalah 10%.',
        'Jika lama pengamatan peserta berbeda, peneliti dapat menggunakan laju insidensi dengan person-time. Pemilihan ukuran bergantung pada desain penelitian dan pertanyaan yang ingin dijawab.',
        'Peneliti juga perlu mempertimbangkan usia, penyakit penyerta, aktivitas fisik, pola makan, kondisi sosial ekonomi, dan kehilangan tindak lanjut ketika menafsirkan hasil.',
      ],
      points: [
        'Prevalensi malnutrisi menggambarkan beban kondisi yang sudah ada.',
        'Risiko menggambarkan kemungkinan munculnya malnutrisi baru selama periode tertentu.',
        'Laju insidensi memperhitungkan total waktu pengamatan peserta.',
        'Ukuran frekuensi harus disesuaikan dengan desain penelitian.',
      ],
    },
    {
      title: '16. Cara Melaporkan Ukuran Frekuensi',
      paragraphs: [
        'Hasil penelitian sebaiknya tidak hanya menampilkan angka. Peneliti perlu menjelaskan pembilang, penyebut, populasi, definisi kasus, serta periode pengamatan.',
        'Contoh pelaporan prevalensi: "Prevalensi anemia pada perempuan lanjut usia yang diperiksa adalah 20% (80 dari 400 peserta) pada saat pengumpulan data."',
        'Contoh pelaporan risiko: "Risiko mengalami malnutrisi baru selama satu tahun adalah 10% (30 dari 300 peserta yang berisiko pada awal penelitian)."',
        'Contoh pelaporan laju: "Laju insidensi adalah 50 kasus per 1.000 orang-tahun."',
        'Pelaporan yang lengkap membuat pembaca dapat memahami apa yang diukur dan menilai apakah hasil penelitian dapat dibandingkan dengan penelitian lain.',
      ],
      points: [
        'Sebutkan ukuran yang digunakan.',
        'Cantumkan pembilang dan penyebut jika relevan.',
        'Jelaskan periode pengamatan.',
        'Cantumkan satuan yang tepat.',
        'Jelaskan karakteristik populasi dan definisi kasus.',
      ],
    },
  ],

  example:
    'Sebuah penelitian mengamati frekuensi hipertensi pada perempuan lanjut usia. Dari 1.000 peserta yang diperiksa pada awal survei, ditemukan 180 orang sudah mengalami hipertensi. Prevalensi hipertensi adalah 180/1.000 = 18%. Dalam penelitian lanjutan, 820 peserta yang belum mengalami hipertensi diikuti selama satu tahun. Jika 41 orang mengalami hipertensi baru, risiko selama satu tahun adalah 41/820 = 5%. Jika penelitian lain mencatat 20 kasus baru selama total 400 orang-tahun pengamatan, laju insidensinya adalah 20/400 = 0,05 kasus per orang-tahun atau 50 kasus per 1.000 orang-tahun. Ketiga angka tersebut berbeda karena menjawab pertanyaan epidemiologi yang berbeda.',

  takeaways: [
    'Hitungan kasus menunjukkan jumlah kejadian, tetapi tidak memperhitungkan ukuran populasi.',
    'Proporsi menunjukkan bagian dari keseluruhan dan biasanya dinyatakan sebagai persentase.',
    'Prevalensi menghitung seluruh kasus yang ada pada waktu atau periode tertentu.',
    'Risiko atau insidensi kumulatif mengukur peluang mengalami kasus baru selama periode tertentu.',
    'Laju insidensi mengukur kemunculan kasus baru berdasarkan total person-time.',
    'Person-time memperhitungkan perbedaan lama pengamatan setiap peserta.',
    'Penyebut, definisi kasus, populasi, dan periode pengamatan menentukan makna suatu ukuran.',
    'Perbandingan antarwilayah mungkin membutuhkan standardisasi jika struktur populasinya berbeda.',
  ],

  quiz: {
    question:
      'Sebuah penelitian mengikuti 200 orang yang belum mengalami penyakit pada awal penelitian. Selama satu tahun, 20 orang mengalami penyakit baru. Ukuran apa yang paling tepat untuk menggambarkan peluang mengalami penyakit selama satu tahun?',
    options: [
      'Hitungan kasus',
      'Prevalensi titik',
      'Risiko atau insidensi kumulatif',
      'Laju insidensi',
    ],
    answer: 'Risiko atau insidensi kumulatif',
    explanation:
      'Risiko atau insidensi kumulatif dihitung dengan membagi jumlah kasus baru dengan jumlah individu yang berisiko pada awal periode. Dalam contoh ini, risikonya adalah 20/200 = 10% selama satu tahun.',
  },

  glossary: [
    {
      term: 'Hitungan kasus (Count)',
      definition:
        'Jumlah individu atau kejadian yang memenuhi definisi suatu kondisi kesehatan.',
    },
    {
      term: 'Proporsi (Proportion)',
      definition:
        'Ukuran yang menunjukkan bagian dari suatu keseluruhan, dengan pembilang sebagai bagian dari penyebut.',
    },
    {
      term: 'Prevalensi (Prevalence)',
      definition:
        'Proporsi individu dalam populasi yang memiliki kondisi kesehatan pada waktu atau periode tertentu.',
    },
    {
      term: 'Prevalensi titik (Point Prevalence)',
      definition:
        'Proporsi individu yang memiliki kondisi kesehatan pada satu titik waktu tertentu.',
    },
    {
      term: 'Prevalensi periode (Period Prevalence)',
      definition:
        'Proporsi individu yang mengalami kondisi kesehatan selama rentang waktu yang telah ditentukan.',
    },
    {
      term: 'Insidensi kumulatif (Cumulative Incidence)',
      definition:
        'Proporsi individu yang mengalami hasil kesehatan baru selama periode tertentu di antara populasi yang berisiko pada awal periode.',
    },
    {
      term: 'Risiko (Risk)',
      definition:
        'Peluang seseorang mengalami suatu hasil kesehatan selama periode tertentu.',
    },
    {
      term: 'Laju insidensi (Incidence Rate)',
      definition:
        'Jumlah kasus baru dibagi total person-time yang dikumpulkan dari individu yang masih berisiko.',
    },
    {
      term: 'Person-time',
      definition:
        'Akumulasi waktu pengamatan dari seluruh peserta selama mereka masih berada dalam kondisi berisiko mengalami hasil yang diteliti.',
    },
    {
      term: 'Populasi berisiko (Population at Risk)',
      definition:
        'Kelompok individu yang belum mengalami hasil kesehatan yang diteliti dan masih memiliki kemungkinan mengalaminya pada awal pengamatan.',
    },
    {
      term: 'Standardisasi (Standardization)',
      definition:
        'Metode statistik untuk menyesuaikan perbedaan karakteristik populasi agar angka frekuensi lebih layak dibandingkan.',
    },
  ],
}

export default lesson
