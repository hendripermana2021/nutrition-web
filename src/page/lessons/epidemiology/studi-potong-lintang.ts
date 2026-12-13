
import type { StudyLesson } from '../lessonTypes'

const lesson: StudyLesson = {
  topic: 'Studi Potong Lintang',
  englishTitle: 'Cross-sectional Study',

  introduction:
    'Studi potong lintang (cross-sectional study) adalah desain penelitian observasional yang mengukur karakteristik paparan (exposure) dan hasil kesehatan (outcome) pada satu titik waktu atau dalam satu periode pengumpulan data. Desain ini memberikan gambaran mengenai kondisi suatu populasi dan sering digunakan untuk memperkirakan prevalensi penyakit, status gizi, perilaku kesehatan, serta kebutuhan pelayanan kesehatan. Studi potong lintang dapat bersifat deskriptif maupun analitik. Namun, karena paparan dan outcome umumnya diukur pada waktu yang sama, urutan waktu antara keduanya sering sulit dipastikan. Oleh karena itu, hasil penelitian perlu ditafsirkan secara hati-hati dan tidak otomatis dianggap sebagai bukti hubungan sebab-akibat.',

  objectives: [
    'Menjelaskan pengertian dan karakteristik studi potong lintang.',
    'Memahami proses pemilihan populasi dan pengumpulan data.',
    'Membedakan studi potong lintang deskriptif dan analitik.',
    'Memahami cara menghitung prevalensi dan ukuran asosiasi.',
    'Mengenali keterbatasan temporality dan reverse causation.',
    'Memahami teknik sampling dan pentingnya representativitas sampel.',
    'Mengidentifikasi bias seleksi, bias informasi, dan nonresponse bias.',
    'Menjelaskan penerapan studi potong lintang dalam penelitian gizi dan kesehatan lansia.',
  ],

  analogy:
    'Studi potong lintang seperti mengambil foto sebuah kelas. Dari foto tersebut, kita dapat mengetahui siapa yang hadir, siapa yang sedang membaca, dan siapa yang terlihat sedang berdiskusi. Namun, foto itu tidak menjelaskan siapa yang mulai membaca lebih dahulu, apa yang terjadi kemarin, atau bagaimana keadaan mereka bulan depan. Begitu juga dengan penelitian potong lintang: peneliti dapat melihat paparan dan kondisi kesehatan pada waktu pengamatan, tetapi sering tidak dapat memastikan mana yang terjadi lebih dahulu.',

  map: [
    'Tentukan populasi sasaran',
    'Pilih sampel penelitian',
    'Tentukan periode pengumpulan data',
    'Ukur paparan dan outcome',
    'Hitung prevalensi',
    'Analisis asosiasi jika diperlukan',
    'Evaluasi bias dan perancu',
    'Interpretasikan hasil sesuai keterbatasan desain',
  ],

  sections: [
    {
      title: '1. Apa Itu Studi Potong Lintang?',
      paragraphs: [
        'Studi potong lintang adalah desain penelitian observasional yang mengamati karakteristik suatu populasi pada satu titik waktu atau selama periode pengumpulan data yang relatif singkat.',
        'Peneliti mengumpulkan informasi mengenai paparan dan outcome tanpa mengikuti peserta dalam jangka panjang untuk mengamati perkembangan outcome baru.',
        'Contohnya, peneliti melakukan survei terhadap 1.000 orang dewasa untuk mengetahui kebiasaan konsumsi sayur dan buah serta status obesitas mereka pada saat penelitian.',
        'Dari data tersebut, peneliti dapat menghitung berapa banyak peserta yang mengalami obesitas dan membandingkan prevalensinya antara kelompok dengan kebiasaan konsumsi sayur dan buah yang berbeda.',
        'Karena pengukuran dilakukan pada waktu yang sama, peneliti biasanya tidak dapat memastikan apakah kebiasaan makan mendahului obesitas atau perubahan kondisi tubuh memengaruhi kebiasaan makan.',
      ],
      points: [
        'Termasuk desain penelitian observasional.',
        'Mengukur paparan dan outcome pada satu titik atau periode pengamatan.',
        'Sering digunakan untuk memperkirakan prevalensi.',
        'Dapat digunakan untuk analisis deskriptif maupun analitik.',
        'Umumnya tidak memiliki follow-up longitudinal sebagai bagian inti desain.',
      ],
    },
    {
      title: '2. Bagaimana Desain Ini Bekerja?',
      paragraphs: [
        'Langkah pertama adalah menentukan populasi sasaran, yaitu kelompok orang yang ingin dipelajari oleh peneliti.',
        'Langkah kedua adalah menentukan metode pengambilan sampel. Peneliti dapat menggunakan simple random sampling, stratified sampling, cluster sampling, atau metode lain sesuai kondisi penelitian.',
        'Langkah ketiga adalah menentukan variabel yang akan diukur. Variabel tersebut dapat mencakup usia, jenis kelamin, pola makan, aktivitas fisik, status gizi, penyakit, dan kondisi sosial ekonomi.',
        'Langkah keempat adalah mengumpulkan data melalui survei, wawancara, pemeriksaan fisik, pengukuran antropometri, atau pemeriksaan laboratorium.',
        'Setelah data terkumpul, peneliti melakukan analisis untuk menggambarkan distribusi karakteristik peserta dan menghitung prevalensi outcome.',
        'Jika tujuan penelitian bersifat analitik, peneliti dapat membandingkan prevalensi outcome antara kelompok dengan paparan yang berbeda sambil mempertimbangkan faktor perancu.',
      ],
      points: [
        'Tentukan populasi sasaran.',
        'Pilih sampel yang sesuai.',
        'Tentukan paparan dan outcome.',
        'Lakukan pengukuran pada periode penelitian.',
        'Analisis prevalensi dan asosiasi.',
      ],
    },
    {
      title: '3. Studi Potong Lintang Deskriptif',
      paragraphs: [
        'Studi potong lintang deskriptif bertujuan menggambarkan kondisi atau karakteristik populasi tanpa harus menguji hubungan antara paparan dan outcome.',
        'Contohnya, peneliti ingin mengetahui prevalensi anemia pada perempuan lanjut usia di suatu wilayah.',
        'Peneliti mengambil sampel perempuan lanjut usia, melakukan pemeriksaan hemoglobin, kemudian menghitung proporsi peserta yang memenuhi kriteria anemia.',
        'Hasil penelitian dapat digunakan untuk menggambarkan besarnya masalah kesehatan dan membantu menentukan kebutuhan program atau pelayanan.',
        'Penelitian deskriptif juga dapat menggambarkan distribusi berdasarkan usia, wilayah tempat tinggal, atau karakteristik sosial ekonomi.',
      ],
      points: [
        'Berfokus pada gambaran kondisi populasi.',
        'Dapat menghitung prevalensi penyakit atau kondisi kesehatan.',
        'Tidak harus membandingkan kelompok paparan.',
        'Berguna untuk pemetaan masalah dan perencanaan program.',
      ],
    },
    {
      title: '4. Studi Potong Lintang Analitik',
      paragraphs: [
        'Studi potong lintang analitik bertujuan menilai hubungan antara paparan dan outcome yang diukur pada satu titik atau periode pengamatan.',
        'Contohnya, peneliti ingin mengetahui apakah terdapat hubungan antara aktivitas fisik dan prevalensi hipertensi pada perempuan berusia 60 tahun ke atas.',
        'Peneliti mengukur aktivitas fisik dan tekanan darah peserta pada periode penelitian yang sama.',
        'Selanjutnya, prevalensi hipertensi dibandingkan antara kelompok dengan aktivitas fisik rendah dan kelompok dengan aktivitas fisik lebih tinggi.',
        'Jika ditemukan perbedaan prevalensi, hasil tersebut menunjukkan adanya asosiasi pada populasi yang diamati. Namun, peneliti tetap harus mempertimbangkan perancu dan kemungkinan bahwa hipertensi atau kondisi kesehatan lain telah memengaruhi aktivitas fisik peserta.',
      ],
      points: [
        'Menganalisis hubungan antara paparan dan outcome.',
        'Dapat membandingkan prevalensi antar kelompok.',
        'Memerlukan perhatian terhadap faktor perancu.',
        'Asosiasi yang ditemukan tidak otomatis membuktikan kausalitas.',
      ],
    },
    {
      title: '5. Memahami Prevalensi',
      paragraphs: [
        'Prevalensi adalah proporsi individu dalam suatu populasi yang mengalami kondisi tertentu pada satu titik waktu atau selama periode yang ditentukan.',
        'Studi potong lintang sering digunakan untuk mengestimasi prevalensi karena peneliti mengukur berapa banyak orang yang sedang mengalami kondisi kesehatan pada saat pengamatan.',
        'Contohnya, dari 1.000 orang yang diperiksa, ditemukan 120 orang mengalami hipertensi. Prevalensi hipertensi adalah 120 dibagi 1.000, yaitu 12%.',
        'Artinya, 12% dari populasi yang diperiksa mengalami hipertensi berdasarkan definisi dan waktu pengukuran penelitian.',
        'Prevalensi berbeda dari insidensi. Prevalensi menghitung kasus yang sudah ada, sedangkan insidensi menghitung kasus baru yang muncul selama periode tertentu.',
      ],
      points: [
        'Prevalensi = seluruh kasus yang ada / populasi yang dinilai.',
        'Dapat dinyatakan dalam proporsi atau persentase.',
        'Harus memiliki definisi kasus dan waktu pengukuran yang jelas.',
        'Tidak sama dengan insidensi.',
      ],
    },
    {
      title: '6. Prevalensi Titik dan Prevalensi Periode',
      paragraphs: [
        'Prevalensi titik (point prevalence) menggambarkan proporsi orang yang mengalami kondisi tertentu pada satu titik waktu yang spesifik.',
        'Contohnya, peneliti menghitung jumlah lansia yang mengalami diabetes pada tanggal pemeriksaan tertentu.',
        'Prevalensi periode (period prevalence) menggambarkan proporsi orang yang mengalami kondisi tersebut kapan pun selama periode yang telah ditentukan, misalnya selama satu tahun.',
        'Keduanya memiliki definisi waktu yang berbeda. Karena itu, laporan penelitian harus menjelaskan apakah prevalensi yang dihitung merupakan prevalensi titik atau prevalensi periode.',
        'Penggunaan definisi kasus yang konsisten sangat penting agar hasil dapat dibandingkan antarwilayah atau antarpenelitian.',
      ],
      points: [
        'Point prevalence: kondisi pada satu titik waktu.',
        'Period prevalence: kondisi yang dialami selama periode tertentu.',
        'Waktu pengamatan harus dijelaskan.',
        'Jangan mencampuradukkan prevalensi titik dan periode.',
      ],
    },
    {
      title: '7. Ukuran Asosiasi: Prevalence Ratio (PR)',
      paragraphs: [
        'Prevalence Ratio (PR) adalah perbandingan prevalensi outcome antara kelompok yang memiliki paparan dan kelompok yang tidak memiliki paparan.',
        'Misalnya, prevalensi hipertensi pada kelompok aktivitas fisik rendah adalah 30%, sedangkan pada kelompok aktivitas fisik lebih tinggi adalah 15%.',
        'PR dihitung dengan membagi prevalensi kelompok pertama dengan prevalensi kelompok pembanding, yaitu 30% dibagi 15% = 2.',
        'Artinya, prevalensi hipertensi pada kelompok dengan aktivitas fisik rendah adalah dua kali prevalensi pada kelompok dengan aktivitas fisik lebih tinggi.',
        'Jika PR = 1, prevalensi kedua kelompok sama. Jika PR lebih besar dari 1, prevalensi pada kelompok terpapar lebih tinggi. Jika PR lebih kecil dari 1, prevalensi pada kelompok terpapar lebih rendah.',
        'PR menunjukkan perbandingan prevalensi, bukan perbandingan risiko kejadian baru. Karena itu, PR tidak boleh langsung disebut sebagai Risk Ratio.',
      ],
      points: [
        'PR = prevalensi kelompok terpapar / prevalensi kelompok tidak terpapar.',
        'PR = 1: prevalensi sama.',
        'PR > 1: prevalensi lebih tinggi pada kelompok terpapar.',
        'PR < 1: prevalensi lebih rendah pada kelompok terpapar.',
        'PR berbeda dari Risk Ratio.',
      ],
    },
    {
      title: '8. Prevalence Odds Ratio (POR)',
      paragraphs: [
        'Selain Prevalence Ratio, peneliti dapat menggunakan Prevalence Odds Ratio (POR) untuk mengukur asosiasi dalam studi potong lintang.',
        'POR membandingkan odds outcome pada kelompok terpapar dengan odds outcome pada kelompok tidak terpapar.',
        'Jika prevalensi outcome pada kelompok terpapar dan tidak terpapar cukup rendah, POR dapat mendekati PR. Namun, jika outcome umum, POR dapat terlihat lebih besar atau lebih jauh dari 1 dibandingkan PR.',
        'Karena itu, peneliti perlu membedakan interpretasi OR dan PR. OR berbicara mengenai odds, sedangkan PR berbicara mengenai perbandingan prevalensi.',
        'Untuk data potong lintang, PR dapat diestimasi menggunakan metode seperti log-binomial regression atau modified Poisson regression dengan standard error yang robust, sesuai struktur data.',
      ],
      points: [
        'POR membandingkan odds outcome antar kelompok.',
        'POR bukan ukuran risiko kejadian baru.',
        'POR dapat berbeda cukup jauh dari PR jika outcome umum.',
        'Pemilihan model statistik harus sesuai dengan tujuan analisis.',
      ],
    },
    {
      title: '9. Memahami Temporality atau Urutan Waktu',
      paragraphs: [
        'Temporality adalah urutan waktu yang menunjukkan bahwa paparan terjadi sebelum outcome. Urutan ini merupakan salah satu pertimbangan penting dalam penilaian hubungan sebab-akibat.',
        'Pada studi potong lintang, paparan dan outcome biasanya diukur pada waktu yang sama sehingga urutan waktu sering tidak dapat dipastikan.',
        'Contohnya, peneliti menemukan hubungan antara aktivitas fisik rendah dan nyeri lutut pada lansia.',
        'Namun, ada dua kemungkinan yang berbeda. Aktivitas fisik rendah mungkin mendahului nyeri lutut, atau nyeri lutut mungkin membuat peserta mengurangi aktivitas fisik.',
        'Karena data hanya memberikan gambaran pada satu periode, peneliti sering tidak dapat menentukan penjelasan mana yang benar.',
        'Keterbatasan temporality membuat desain ini kurang sesuai untuk pertanyaan yang secara khusus ingin membuktikan bahwa suatu paparan mendahului terjadinya penyakit.',
      ],
      points: [
        'Temporality berarti paparan terjadi sebelum outcome.',
        'Studi potong lintang sering tidak dapat memastikan urutan tersebut.',
        'Urutan waktu yang tidak jelas membatasi interpretasi kausal.',
      ],
    },
    {
      title: '10. Reverse Causation atau Kausalitas Terbalik',
      paragraphs: [
        'Reverse causation terjadi ketika outcome atau kondisi kesehatan memengaruhi paparan yang sedang diteliti, bukan hanya paparan yang memengaruhi outcome.',
        'Contohnya, peneliti menemukan bahwa orang dengan aktivitas fisik rendah lebih sering mengalami penyakit kronis.',
        'Penjelasan pertama adalah aktivitas fisik rendah mungkin berkontribusi terhadap perkembangan penyakit. Namun, penjelasan lain adalah penyakit kronis membuat seseorang menjadi kurang aktif.',
        'Kedua kemungkinan tersebut dapat menghasilkan asosiasi yang sama dalam survei potong lintang.',
        'Peneliti dapat mencoba mengumpulkan riwayat paparan sebelum diagnosis, menggunakan catatan sebelumnya, atau memilih desain longitudinal jika pertanyaan penelitian memerlukan urutan waktu yang lebih jelas.',
      ],
      points: [
        'Outcome dapat memengaruhi paparan yang sedang diukur.',
        'Asosiasi tidak selalu menunjukkan arah hubungan.',
        'Riwayat paparan dapat membantu, tetapi tetap rentan terhadap kesalahan ingatan.',
        'Desain longitudinal dapat membantu memperjelas urutan waktu.',
      ],
    },
    {
      title: '11. Kelebihan Studi Potong Lintang',
      paragraphs: [
        'Studi potong lintang relatif cepat dilakukan karena tidak memerlukan follow-up jangka panjang seperti kohort prospektif.',
        'Desain ini dapat digunakan untuk memperkirakan prevalensi penyakit dan kondisi kesehatan pada populasi tertentu.',
        'Peneliti dapat mengumpulkan banyak variabel dalam satu survei, misalnya pola makan, aktivitas fisik, status gizi, kualitas tidur, dan kondisi kesehatan.',
        'Hasilnya dapat digunakan untuk perencanaan layanan kesehatan, pengembangan program gizi, pemetaan kebutuhan masyarakat, serta pembentukan hipotesis untuk penelitian berikutnya.',
        'Studi potong lintang juga dapat menjadi langkah awal sebelum peneliti merancang kohort atau penelitian intervensi yang lebih kompleks.',
      ],
      points: [
        'Relatif cepat dan sering lebih hemat biaya.',
        'Berguna untuk mengukur prevalensi.',
        'Dapat mengumpulkan banyak variabel.',
        'Mendukung perencanaan program kesehatan.',
        'Dapat menghasilkan hipotesis penelitian lanjutan.',
      ],
    },
    {
      title: '12. Keterbatasan Studi Potong Lintang',
      paragraphs: [
        'Keterbatasan utama adalah kesulitan menentukan urutan waktu antara paparan dan outcome.',
        'Desain ini umumnya tidak dapat mengukur insidensi secara langsung karena tidak mengikuti peserta untuk mencatat kemunculan kasus baru.',
        'Prevalensi juga dipengaruhi oleh durasi penyakit. Kondisi yang berlangsung lama lebih mungkin ditemukan dalam survei dibandingkan kondisi yang cepat pulih atau menyebabkan kematian.',
        'Penyakit yang menyebabkan kematian lebih cepat dapat kurang terwakili dalam survei prevalensi karena orang yang mengalami kondisi tersebut mungkin tidak lagi berada dalam populasi yang diperiksa.',
        'Bias seleksi, nonresponse bias, kesalahan pengukuran, dan perancu juga dapat memengaruhi hasil.',
        'Sampel yang besar tidak otomatis menjamin hasil yang akurat jika cara pengambilan sampel atau pengukuran variabel memiliki masalah sistematis.',
      ],
      points: [
        'Sulit memastikan temporality.',
        'Tidak mengukur insidensi secara langsung dalam desain konvensional.',
        'Rentan terhadap reverse causation.',
        'Prevalensi dipengaruhi durasi dan kelangsungan hidup.',
        'Bias dan perancu tetap dapat memengaruhi hasil.',
      ],
    },
    {
      title: '13. Sampling dan Representativitas Sampel',
      paragraphs: [
        'Sampling adalah proses memilih sebagian anggota populasi untuk mewakili populasi sasaran dalam penelitian.',
        'Simple random sampling memberikan kesempatan pemilihan yang sama kepada anggota populasi yang memenuhi kerangka sampel. Stratified sampling membagi populasi ke dalam kelompok tertentu sebelum mengambil sampel.',
        'Cluster sampling dapat digunakan ketika populasi tersebar di berbagai wilayah, misalnya memilih beberapa desa terlebih dahulu kemudian merekrut peserta dari desa terpilih.',
        'Dalam survei yang menggunakan peluang pemilihan tidak sama, bobot sampling dapat diperlukan agar estimasi prevalensi lebih sesuai dengan populasi sasaran.',
        'Representativitas tidak hanya ditentukan oleh jumlah peserta, tetapi juga oleh kerangka sampel, metode pemilihan, tingkat respons, dan karakteristik orang yang tidak berpartisipasi.',
        'Jika peserta yang tidak merespons memiliki karakteristik berbeda dari peserta yang berpartisipasi, hasil penelitian dapat mengalami nonresponse bias.',
      ],
      points: [
        'Simple random sampling.',
        'Stratified sampling.',
        'Cluster sampling.',
        'Pertimbangkan bobot sampling jika peluang pemilihan tidak sama.',
        'Perhatikan nonresponse dan representativitas sampel.',
      ],
    },
    {
      title: '14. Bias dan Perancu dalam Studi Potong Lintang',
      paragraphs: [
        'Bias seleksi dapat terjadi ketika orang yang masuk ke dalam sampel berbeda secara sistematis dari populasi sasaran atau populasi yang ingin diwakili.',
        'Nonresponse bias adalah salah satu masalah yang mungkin muncul jika orang yang tidak berpartisipasi memiliki karakteristik yang berbeda dari orang yang berpartisipasi.',
        'Bias informasi dapat terjadi ketika paparan atau outcome diukur secara tidak akurat. Contohnya, peserta mungkin tidak mengingat konsumsi makanan secara tepat atau alat pengukuran tekanan darah tidak dikalibrasi.',
        'Perancu dapat muncul ketika faktor lain berhubungan dengan paparan dan outcome. Misalnya, usia dapat berhubungan dengan aktivitas fisik sekaligus prevalensi hipertensi.',
        'Peneliti dapat mengurangi masalah ini dengan menggunakan metode sampling yang tepat, instrumen tervalidasi, pelatihan pengumpul data, prosedur pemeriksaan yang seragam, dan analisis yang mempertimbangkan perancu.',
        'Namun, pengendalian statistik tidak dapat memperbaiki seluruh kesalahan desain atau bias yang tidak diukur.',
      ],
      points: [
        'Bias seleksi: masalah pada pemilihan peserta.',
        'Nonresponse bias: perbedaan sistematis antara responden dan nonresponden.',
        'Bias informasi: kesalahan pengukuran paparan atau outcome.',
        'Perancu: faktor yang mendistorsi asosiasi.',
        'Pengendalian kualitas diperlukan sejak desain hingga analisis.',
      ],
    },
    {
      title: '15. Penerapan dalam Penelitian Gizi dan Kesehatan Lansia',
      paragraphs: [
        'Bayangkan seorang peneliti ingin mengetahui hubungan antara pola konsumsi protein dan status gizi pada perempuan berusia 60 tahun ke atas.',
        'Peneliti mengambil sampel perempuan lanjut usia dari beberapa wilayah dan mengumpulkan data pada periode survei yang sama.',
        'Asupan protein dinilai menggunakan metode penilaian konsumsi makanan, sedangkan status gizi dinilai menggunakan indikator antropometri dan pemeriksaan lain yang sesuai.',
        'Peneliti kemudian menghitung prevalensi status gizi tertentu pada kelompok dengan tingkat asupan protein yang berbeda.',
        'Peneliti juga perlu mempertimbangkan usia, aktivitas fisik, kondisi kesehatan, pendapatan, akses makanan, dan faktor lain yang dapat berhubungan dengan asupan protein maupun status gizi.',
        'Jika ditemukan hubungan antara asupan protein rendah dan prevalensi status gizi kurang, hasil tersebut menunjukkan asosiasi pada periode pengamatan.',
        'Namun, kondisi kesehatan atau status gizi yang buruk juga dapat memengaruhi nafsu makan dan konsumsi protein. Karena itu, peneliti tidak boleh langsung menyimpulkan bahwa asupan protein rendah menyebabkan status gizi kurang berdasarkan data potong lintang saja.',
      ],
      points: [
        'Paparan: tingkat asupan protein.',
        'Outcome: status gizi.',
        'Populasi: perempuan lanjut usia.',
        'Pengukuran: survei konsumsi makanan dan antropometri.',
        'Perancu potensial: usia, aktivitas fisik, penyakit, dan kondisi sosial ekonomi.',
      ],
    },
    {
      title: '16. Cara Melaporkan Hasil Studi Potong Lintang',
      paragraphs: [
        'Laporan penelitian harus menjelaskan populasi sasaran, lokasi, periode pengumpulan data, kriteria peserta, dan metode sampling yang digunakan.',
        'Peneliti perlu menjelaskan definisi operasional paparan dan outcome, alat ukur, serta prosedur pengumpulan data.',
        'Hasil deskriptif sebaiknya mencantumkan jumlah peserta dan prevalensi outcome dengan interval kepercayaan yang sesuai.',
        'Jika melakukan analisis hubungan, peneliti perlu menjelaskan ukuran asosiasi yang digunakan, seperti Prevalence Ratio atau Prevalence Odds Ratio, beserta interval kepercayaannya.',
        'Peneliti juga perlu melaporkan tingkat respons, data yang hilang, penggunaan bobot sampling jika diperlukan, serta metode pengendalian perancu.',
        'Kesimpulan harus menyatakan bahwa penelitian menemukan asosiasi atau perbedaan prevalensi. Hindari menggunakan kata menyebabkan apabila desain dan bukti yang tersedia belum mendukung kesimpulan kausal.',
      ],
      points: [
        'Jelaskan populasi dan metode sampling.',
        'Jelaskan waktu pengumpulan data.',
        'Laporkan prevalensi dan interval kepercayaan.',
        'Jelaskan ukuran asosiasi dan metode analisis.',
        'Laporkan tingkat respons dan data yang hilang.',
        'Gunakan bahasa asosiasi, bukan klaim kausal yang berlebihan.',
      ],
    },
  ],

  formula: [
    {
      label: 'Prevalensi',
      expression:
        'Prevalence = Jumlah seluruh kasus / Jumlah populasi yang dinilai',
    },
    {
      label: 'Prevalence Ratio',
      expression:
        'PR = Prevalensi kelompok terpapar / Prevalensi kelompok tidak terpapar',
    },
    {
      label: 'Prevalence Odds',
      expression:
        'Prevalence Odds = Prevalensi / (1 - Prevalensi)',
    },
    {
      label: 'Prevalence Odds Ratio',
      expression:
        'POR = Odds outcome kelompok terpapar / Odds outcome kelompok tidak terpapar',
    },
  ],

  example:
    'Seorang peneliti ingin mengetahui hubungan antara aktivitas fisik dan prevalensi hipertensi pada perempuan berusia 60 tahun ke atas. Peneliti melakukan survei terhadap 400 perempuan dengan aktivitas fisik rendah dan 400 perempuan dengan aktivitas fisik lebih tinggi. Pada kelompok aktivitas fisik rendah, ditemukan 120 orang mengalami hipertensi, sehingga prevalensinya 120/400 = 30%. Pada kelompok aktivitas fisik lebih tinggi, ditemukan 60 orang mengalami hipertensi, sehingga prevalensinya 60/400 = 15%. Prevalence Ratio adalah 30%/15% = 2. Artinya, prevalensi hipertensi pada kelompok aktivitas fisik rendah adalah dua kali prevalensi pada kelompok aktivitas fisik lebih tinggi. Namun, hasil ini tidak membuktikan bahwa aktivitas fisik rendah menyebabkan hipertensi. Hipertensi atau kondisi kesehatan lainnya mungkin telah membuat peserta mengurangi aktivitas fisik. Peneliti juga perlu mempertimbangkan usia, pola makan, kondisi kesehatan, dan faktor perancu lainnya.',

  takeaways: [
    'Studi potong lintang mengukur paparan dan outcome pada satu titik atau periode pengamatan.',
    'Desain ini dapat bersifat deskriptif maupun analitik.',
    'Sangat berguna untuk memperkirakan prevalensi.',
    'Prevalensi titik dan prevalensi periode memiliki definisi waktu yang berbeda.',
    'Prevalence Ratio membandingkan prevalensi antar kelompok.',
    'Prevalence Odds Ratio membandingkan odds outcome antar kelompok.',
    'Prevalence Ratio berbeda dari Risk Ratio.',
    'Temporality sering sulit dipastikan karena paparan dan outcome diukur bersamaan.',
    'Reverse causation dapat menjadi penjelasan alternatif dari asosiasi yang ditemukan.',
    'Sampling, representativitas, dan tingkat respons memengaruhi kualitas estimasi.',
    'Bias informasi, bias seleksi, dan perancu tetap harus diperhatikan.',
    'Hasil studi potong lintang umumnya tidak cukup untuk menyimpulkan sebab-akibat.',
  ],

  quiz: {
    question:
      'Peneliti mengukur aktivitas fisik dan status hipertensi pada 500 lansia dalam satu periode survei tanpa melakukan follow-up. Apa keterbatasan utama desain ini ketika menilai hubungan sebab-akibat?',
    options: [
      'Tidak dapat mengumpulkan data paparan',
      'Tidak dapat menghitung prevalensi',
      'Sulit memastikan apakah paparan terjadi sebelum outcome',
      'Selalu membutuhkan tindak lanjut selama bertahun-tahun',
    ],
    answer:
      'Sulit memastikan apakah paparan terjadi sebelum outcome',
    explanation:
      'Studi potong lintang mengukur paparan dan outcome pada periode yang sama. Karena itu, urutan waktu sering tidak jelas. Aktivitas fisik rendah mungkin berhubungan dengan hipertensi, tetapi hipertensi atau kondisi kesehatan lain juga mungkin membuat seseorang menjadi kurang aktif.',
  },

  glossary: [
    {
      term: 'Studi Potong Lintang (Cross-sectional Study)',
      definition:
        'Desain penelitian observasional yang mengukur karakteristik paparan dan outcome pada satu titik atau periode pengamatan.',
    },
    {
      term: 'Prevalensi (Prevalence)',
      definition:
        'Proporsi individu dalam populasi yang mengalami kondisi tertentu pada titik atau periode yang ditentukan.',
    },
    {
      term: 'Prevalensi Titik (Point Prevalence)',
      definition:
        'Proporsi individu yang mengalami kondisi tertentu pada satu titik waktu spesifik.',
    },
    {
      term: 'Prevalensi Periode (Period Prevalence)',
      definition:
        'Proporsi individu yang mengalami kondisi tertentu kapan pun selama periode pengamatan yang telah ditentukan.',
    },
    {
      term: 'Paparan (Exposure)',
      definition:
        'Faktor atau karakteristik yang diduga berhubungan dengan outcome yang diteliti.',
    },
    {
      term: 'Outcome',
      definition:
        'Kondisi atau hasil kesehatan yang menjadi fokus penelitian.',
    },
    {
      term: 'Prevalence Ratio (PR)',
      definition:
        'Ukuran asosiasi yang membandingkan prevalensi outcome antara kelompok terpapar dan tidak terpapar.',
    },
    {
      term: 'Prevalence Odds Ratio (POR)',
      definition:
        'Ukuran asosiasi yang membandingkan odds outcome antara kelompok terpapar dan tidak terpapar.',
    },
    {
      term: 'Temporality',
      definition:
        'Urutan waktu yang menunjukkan bahwa paparan terjadi sebelum outcome.',
    },
    {
      term: 'Reverse Causation',
      definition:
        'Keadaan ketika outcome atau kondisi kesehatan memengaruhi paparan yang sedang diteliti.',
    },
    {
      term: 'Bias Seleksi (Selection Bias)',
      definition:
        'Distorsi yang muncul ketika proses pemilihan peserta menyebabkan sampel berbeda secara sistematis dari populasi yang ingin diwakili.',
    },
    {
      term: 'Nonresponse Bias',
      definition:
        'Bias yang terjadi ketika karakteristik orang yang tidak berpartisipasi berbeda secara sistematis dari orang yang berpartisipasi.',
    },
    {
      term: 'Bias Informasi (Information Bias)',
      definition:
        'Distorsi akibat pengukuran, pencatatan, atau klasifikasi paparan maupun outcome yang tidak akurat.',
    },
    {
      term: 'Perancu (Confounder)',
      definition:
        'Faktor yang dapat mendistorsi hubungan antara paparan dan outcome karena memiliki hubungan kausal yang relevan dengan keduanya.',
    },
    {
      term: 'Sampling',
      definition:
        'Proses memilih sebagian anggota populasi untuk menjadi peserta penelitian.',
    },
    {
      term: 'Representativitas',
      definition:
        'Sejauh mana sampel dapat menggambarkan karakteristik populasi sasaran yang ingin diteliti.',
    },
  ],
}

export default lesson
