import { useState } from 'react'
import {
  ArrowRight,
  BookOpen,
  Check,
  Clock3,
  Lightbulb,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Target,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'

type EpidemiologySection = {
  title: string
  paragraphs: string[]
  points?: string[]
}

type EpidemiologyLesson = {
  topic: string
  englishTitle: string
  introduction: string
  objectives: string[]
  analogy: string
  map: string[]
  formula?: string
  sections: EpidemiologySection[]
  example: string
  takeaways: string[]
  quiz: {
    question: string
    options: string[]
    answer: string
    explanation: string
  }
  glossary: { term: string; definition: string }[]
}

const lessons: EpidemiologyLesson[] = [
  {
    topic: 'Pengantar Epidemiologi',
    englishTitle: 'Introduction to Epidemiology',
    introduction:
      'Epidemiologi adalah ilmu yang mempelajari bagaimana masalah kesehatan tersebar dalam kelompok manusia, faktor apa yang berkaitan dengannya, dan bagaimana pengetahuan itu digunakan untuk mencegah serta mengendalikan masalah kesehatan. Fokusnya bukan hanya pada satu pasien, tetapi juga pada pola dan penyebab yang dapat dipelajari pada populasi.',
    objectives: [
      'Menjelaskan definisi dan tujuan epidemiologi.',
      'Membedakan pendekatan pada individu dan populasi.',
      'Menghubungkan temuan epidemiologi dengan pencegahan kesehatan.',
    ],
    analogy:
      'Bayangkan epidemiolog seperti detektif yang memetakan sebuah kejadian. Ia tidak hanya bertanya “siapa yang sakit?”, tetapi juga “di mana dan kapan kejadian muncul?”, “siapa yang lebih sering terdampak?”, serta “apa kesamaan atau perbedaan paparan mereka?”. Petunjuk populasi membantu menemukan pola, tetapi belum otomatis membuktikan penyebab.',
    map: ['Populasi', 'Pola orang–tempat–waktu', 'Faktor yang mungkin berperan', 'Pencegahan dan evaluasi'],
    sections: [
      {
        title: 'Apa yang dipelajari epidemiologi?',
        paragraphs: [
          'Definisi klasik epidemiologi mencakup distribusi dan determinan keadaan atau kejadian yang berhubungan dengan kesehatan pada populasi tertentu, serta penerapan pengetahuan tersebut untuk mengendalikan masalah kesehatan. “Distribusi” menjelaskan pola menurut orang, tempat, dan waktu; “determinan” mencakup faktor yang dapat memengaruhi atau berkaitan dengan keadaan kesehatan.',
          'Kejadian yang dikaji tidak terbatas pada penyakit menular. Epidemiologi juga digunakan untuk mempelajari cedera, penyakit kronis, kesehatan ibu dan anak, perilaku kesehatan, paparan lingkungan, serta pemanfaatan layanan kesehatan.',
        ],
      },
      {
        title: 'Mengapa fokusnya populasi?',
        paragraphs: [
          'Dokter klinis terutama menilai kondisi dan perawatan seseorang. Epidemiologi melengkapi sudut pandang itu dengan melihat kelompok: berapa banyak orang terdampak, siapa yang berisiko lebih tinggi, bagaimana pola berubah, dan apakah suatu program menjangkau masyarakat yang membutuhkan.',
          'Hasil pada tingkat kelompok tidak selalu dapat diterapkan langsung pada setiap individu. Keputusan klinis tetap mempertimbangkan kondisi, riwayat, dan preferensi pasien.',
        ],
      },
      {
        title: 'Dari pengamatan ke tindakan',
        paragraphs: [
          'Epidemiologi membantu mengidentifikasi masalah, menggambarkan besar dan sebarannya, membangun dugaan faktor terkait, menguji dugaan dengan desain yang sesuai, lalu mengevaluasi intervensi. Dalam wabah, misalnya, penyelidikan dapat membantu menemukan sumber paparan dan mengarahkan langkah pencegahan.',
          'Data yang baik harus dikumpulkan secara etis, ditafsirkan sesuai keterbatasannya, dan disampaikan dengan jelas. Pola yang ditemukan menjadi dasar keputusan, bukan pengganti penilaian sebab-akibat atau pertimbangan konteks.',
        ],
        points: [
          'Deskripsi menjawab: siapa, di mana, dan kapan?',
          'Analisis menjawab: apakah paparan tertentu berkaitan dengan hasil kesehatan?',
          'Tindakan menjawab: langkah apa yang masuk akal untuk mencegah atau mengurangi dampak?',
        ],
      },
    ],
    example:
      'Puskesmas melihat bahwa kunjungan diare meningkat di beberapa desa setelah hujan lebat. Tim dapat memetakan lokasi dan waktu kasus, menanyakan sumber air yang digunakan, lalu menguji hipotesis dan memperbaiki akses air aman. Kenaikan kasus memberi petunjuk untuk diselidiki, bukan bukti bahwa hujan sendirilah penyebabnya.',
    takeaways: [
      'Epidemiologi mengkaji pola kesehatan dan faktor terkait pada populasi.',
      'Kerangka orang, tempat, dan waktu membantu menyusun gambaran masalah.',
      'Temuan epidemiologi mendukung pencegahan, tetapi asosiasi belum tentu sebab-akibat.',
    ],
    quiz: {
      question: 'Apa fokus utama epidemiologi?',
      options: ['Hanya diagnosis seorang pasien', 'Pola dan faktor kesehatan pada populasi', 'Hanya pengembangan obat di laboratorium'],
      answer: 'Pola dan faktor kesehatan pada populasi',
      explanation: 'Epidemiologi mempelajari distribusi dan determinan masalah kesehatan pada kelompok manusia serta menggunakan hasilnya untuk pencegahan dan pengendalian.',
    },
    glossary: [
      { term: 'Distribusi', definition: 'Pola kejadian kesehatan menurut orang, tempat, dan waktu.' },
      { term: 'Determinan', definition: 'Faktor yang dapat memengaruhi atau berkaitan dengan keadaan kesehatan.' },
    ],
  },
  {
    topic: 'Epidemiologi Deskriptif',
    englishTitle: 'Descriptive Epidemiology',
    introduction:
      'Epidemiologi deskriptif menjawab pertanyaan “siapa yang terdampak, di mana, dan kapan?”. Dengan menyusun pola menurut orang, tempat, dan waktu, peneliti dapat mengenali kelompok yang perlu mendapat perhatian, memantau perubahan, dan membentuk hipotesis untuk penelitian lebih lanjut.',
    objectives: [
      'Menggunakan kerangka orang, tempat, dan waktu.',
      'Membedakan jumlah kasus dari ukuran yang memperhitungkan populasi.',
      'Memahami bagaimana deskripsi menghasilkan hipotesis, bukan kepastian sebab.',
    ],
    analogy:
      'Seperti melihat peta cuaca: satu titik menunjukkan lokasi, warna menunjukkan intensitas, dan rangkaian peta dari hari ke hari menunjukkan perubahan. Peta membantu melihat di mana pola terbentuk, tetapi kita masih perlu data tambahan untuk mengetahui penyebabnya.',
    map: ['Orang', 'Tempat', 'Waktu', 'Pola dan hipotesis'],
    sections: [
      {
        title: 'Orang: siapa yang terdampak?',
        paragraphs: [
          'Karakteristik orang dapat mencakup usia, jenis kelamin, pekerjaan, kondisi sosial, perilaku, riwayat kesehatan, atau paparan. Pengelompokan ini membantu menunjukkan apakah beban masalah berbeda antarkelompok. Kategori perlu didefinisikan secara jelas dan digunakan secara etis agar tidak memberi stigma.',
          'Contohnya, angka kasus menurut kelompok usia dapat mengarahkan layanan untuk memperhatikan kelompok tertentu. Namun, perbedaan dapat disebabkan oleh faktor lain seperti ukuran kelompok, akses pemeriksaan, atau cara pencatatan.',
        ],
      },
      {
        title: 'Tempat: di mana masalah terjadi?',
        paragraphs: [
          'Pola tempat dapat dilihat menurut negara, provinsi, desa, lingkungan, sekolah, atau tempat kerja. Peta kasus dapat menunjukkan klaster atau perubahan sebaran, tetapi peta harus mempertimbangkan jumlah penduduk, batas wilayah, mobilitas, dan kualitas pelaporan.',
          'Jumlah kasus yang lebih besar di kota berpenduduk padat belum tentu berarti risiko setiap warga kota lebih tinggi. Membandingkan wilayah biasanya memerlukan ukuran dengan penyebut populasi dan periode yang sebanding.',
        ],
      },
      {
        title: 'Waktu: kapan pola berubah?',
        paragraphs: [
          'Grafik menurut waktu dapat menunjukkan tren jangka panjang, pola musiman, perubahan mendadak, atau urutan kasus selama wabah. Sumbu waktu harus jelas—hari, minggu, bulan, atau tahun—dan perlu memperhatikan perubahan definisi kasus, sistem surveilans, serta keterlambatan pelaporan.',
          'Peningkatan laporan dapat mencerminkan peningkatan kejadian, tetapi juga dapat terjadi karena pemeriksaan lebih luas atau sistem pelaporan membaik. Karena itu, deskripsi waktu perlu ditafsirkan bersama konteks.',
        ],
      },
      {
        title: 'Dari pola menuju hipotesis',
        paragraphs: [
          'Deskripsi yang baik merangkum siapa, di mana, dan kapan, kemudian menghasilkan pertanyaan yang bisa diuji. Misalnya, kasus yang terkonsentrasi pada orang yang menghadiri acara tertentu dapat memunculkan dugaan adanya paparan bersama.',
          'Langkah berikutnya adalah mengumpulkan data yang dapat membandingkan orang dengan paparan berbeda. Deskripsi sendiri tidak memiliki kelompok pembanding yang cukup untuk membuktikan bahwa paparan tertentu menyebabkan hasil.',
        ],
      },
    ],
    example:
      'Sebuah grafik menunjukkan kasus asma meningkat pada bulan tertentu di satu kawasan. Tim menggambarkan usia pasien, lokasi rumah, dan waktu kunjungan. Pola ini dapat mengarahkan pemeriksaan terhadap musim, polusi, atau perubahan akses layanan, tetapi belum mengidentifikasi penyebabnya.',
    takeaways: [
      'Kerangka deskriptif utama adalah orang, tempat, dan waktu.',
      'Jumlah kasus perlu dibaca bersama ukuran populasi serta kelengkapan data.',
      'Pola deskriptif berguna untuk membentuk hipotesis, bukan menetapkan sebab.',
    ],
    quiz: {
      question: 'Pertanyaan mana yang paling sesuai dengan epidemiologi deskriptif?',
      options: ['Siapa yang terdampak dan kapan kasus meningkat?', 'Apakah paparan menyebabkan penyakit?', 'Apakah obat lebih efektif dibanding plasebo?'],
      answer: 'Siapa yang terdampak dan kapan kasus meningkat?',
      explanation: 'Epidemiologi deskriptif menggambarkan distribusi menurut orang, tempat, dan waktu. Pertanyaan sebab atau efek intervensi memerlukan analisis pembanding.',
    },
    glossary: [
      { term: 'Klaster', definition: 'Pengelompokan kejadian kesehatan pada tempat atau waktu tertentu yang tampak lebih banyak dari dugaan.' },
      { term: 'Surveilans', definition: 'Pengumpulan, analisis, dan penggunaan data kesehatan secara berkelanjutan.' },
    ],
  },
  {
    topic: 'Epidemiologi Analitik',
    englishTitle: 'Analytical Epidemiology',
    introduction:
      'Epidemiologi analitik menguji apakah suatu paparan berkaitan dengan hasil kesehatan dengan membandingkan kelompok. Peneliti menetapkan paparan, hasil, populasi, dan ukuran asosiasi, lalu menilai apakah perbedaan yang terlihat mungkin dipengaruhi bias, perancu, kebetulan, atau keterbatasan desain.',
    objectives: [
      'Membedakan deskripsi dari pengujian hipotesis.',
      'Memahami peran kelompok pembanding dan ukuran asosiasi.',
      'Menafsirkan asosiasi secara hati-hati tanpa langsung menyebutnya sebab.',
    ],
    analogy:
      'Bayangkan ingin mengetahui apakah payung membantu orang tetap kering. Kita membandingkan orang yang memakai payung dengan yang tidak, tetapi perlu memperhatikan bahwa hujan memengaruhi keputusan membawa payung sekaligus kemungkinan basah. Faktor hujan itu dapat mengacaukan perbandingan—contoh sederhana mengapa pembanding saja belum cukup.',
    map: ['Pertanyaan', 'Paparan dan hasil', 'Kelompok pembanding', 'Ukuran asosiasi dan evaluasi bias'],
    sections: [
      {
        title: 'Merumuskan pertanyaan analitik',
        paragraphs: [
          'Pertanyaan analitik menetapkan populasi, paparan atau intervensi, pembanding, hasil kesehatan, dan rentang waktu. Definisi yang terukur penting: siapa dianggap terpapar, bagaimana hasil ditentukan, kapan pengukuran dilakukan, dan siapa yang memenuhi syarat masuk penelitian.',
          'Hipotesis sebaiknya dibuat sebelum melihat hasil utama agar analisis tidak sekadar memilih pola yang kebetulan tampak menarik. Protokol yang jelas juga membantu pembaca memahami keputusan penelitian.',
        ],
      },
      {
        title: 'Mengapa perlu kelompok pembanding?',
        paragraphs: [
          'Angka suatu kelompok saja sulit ditafsirkan tanpa mengetahui apa yang mungkin terjadi pada kelompok serupa dengan paparan berbeda. Kelompok pembanding membantu mengukur perbedaan frekuensi hasil, tetapi harus dipilih dan diukur dengan cara yang sebanding.',
          'Perbandingan dapat menggunakan rasio atau selisih, misalnya risiko relatif atau perbedaan risiko. Ukuran yang dipilih harus sesuai dengan desain dan pertanyaan; ukuran relatif yang besar belum tentu berarti dampak absolut yang besar bila hasil jarang terjadi.',
        ],
      },
      {
        title: 'Menilai penjelasan alternatif',
        paragraphs: [
          'Asosiasi yang terlihat dapat dipengaruhi bias pemilihan peserta, kesalahan pengukuran, perancu, atau variasi acak. Peneliti merancang studi dan analisis untuk mengurangi masalah tersebut, tetapi tidak ada satu teknik statistik yang dapat memperbaiki semua kelemahan pengumpulan data.',
          'Bukti analitik biasanya ditafsirkan bersama urutan waktu, konsistensi temuan, mekanisme yang masuk akal, kualitas pengukuran, dan hasil penelitian lain. Kesimpulan perlu mencerminkan ketidakpastian, bukan hanya nilai p.',
        ],
      },
    ],
    example:
      'Peneliti membandingkan kejadian penyakit pada pekerja yang terpapar bahan tertentu dan yang tidak terpapar. Ia perlu memeriksa apakah kedua kelompok berbeda dalam usia, pekerjaan lain, atau kebiasaan yang juga berkaitan dengan penyakit. Hasilnya menunjukkan asosiasi setelah analisis, tetapi interpretasi kausal tetap membutuhkan penilaian menyeluruh.',
    takeaways: [
      'Studi analitik menguji hipotesis dengan membandingkan kelompok.',
      'Kelompok pembanding harus relevan dan diukur dengan cara yang sebanding.',
      'Asosiasi perlu dinilai bersama bias, perancu, kebetulan, dan urutan waktu.',
    ],
    quiz: {
      question: 'Apa ciri utama epidemiologi analitik?',
      options: ['Membandingkan kelompok untuk menguji hipotesis', 'Hanya menghitung jumlah kasus tanpa pembanding', 'Mendeskripsikan satu pasien secara klinis'],
      answer: 'Membandingkan kelompok untuk menguji hipotesis',
      explanation: 'Pendekatan analitik menggunakan kelompok pembanding untuk menilai hubungan paparan dan hasil kesehatan.',
    },
    glossary: [
      { term: 'Paparan', definition: 'Faktor, perilaku, kondisi, atau intervensi yang diteliti hubungannya dengan hasil kesehatan.' },
      { term: 'Ukuran asosiasi', definition: 'Ukuran perbandingan kejadian hasil antara kelompok, misalnya rasio risiko atau odds ratio.' },
    ],
  },
  {
    topic: 'Prevalensi dan Insidensi',
    englishTitle: 'Prevalence and Incidence',
    introduction:
      'Prevalensi dan insidensi sama-sama mengukur frekuensi penyakit, tetapi menjawab pertanyaan berbeda. Prevalensi menggambarkan berapa banyak orang yang memiliki kondisi pada suatu waktu atau periode; insidensi berfokus pada kasus baru di antara orang yang berisiko selama periode pengamatan.',
    objectives: [
      'Membedakan kasus yang sudah ada dari kasus baru.',
      'Memilih penyebut yang sesuai untuk prevalensi dan insidensi.',
      'Menghitung contoh sederhana dan menafsirkan keterbatasannya.',
    ],
    analogy:
      'Bayangkan kolam renang. Prevalensi seperti menghitung semua orang yang sedang berada di kolam pada satu saat—orang yang baru masuk maupun yang sudah lama berenang. Insidensi seperti menghitung berapa orang baru masuk selama satu jam di antara orang yang belum berada di kolam pada awal pengamatan.',
    map: ['Prevalensi: semua kasus yang ada', 'Insidensi: kasus baru', 'Pilih penyebut yang tepat', 'Tafsirkan waktu dan populasi'],
    formula: 'Prevalensi = kasus yang ada ÷ populasi yang dinilai  |  Insidensi kumulatif = kasus baru ÷ populasi berisiko pada awal periode',
    sections: [
      {
        title: 'Prevalensi: seberapa banyak yang sedang mengalami kondisi?',
        paragraphs: [
          'Prevalensi titik menghitung semua kasus yang ada pada satu waktu tertentu. Prevalensi periode menghitung orang yang mengalami kondisi pada suatu rentang waktu. Penyebutnya adalah populasi yang sesuai pada titik atau periode tersebut; definisinya perlu dituliskan jelas.',
          'Prevalensi berguna untuk memperkirakan beban layanan, misalnya kebutuhan pengobatan atau dukungan. Nilainya dipengaruhi oleh jumlah kasus baru dan lamanya orang hidup dengan kondisi. Karena itu, prevalensi tinggi tidak selalu berarti insidensi juga tinggi.',
        ],
      },
      {
        title: 'Insidensi: seberapa sering kasus baru muncul?',
        paragraphs: [
          'Insidensi kumulatif atau risiko adalah proporsi orang yang awalnya bebas dari kondisi dan kemudian mengalami kasus baru selama periode tertentu. Semua peserta harus berisiko pada awal periode dan masa pengamatan perlu ditentukan.',
          'Laju insidensi atau incidence rate membagi jumlah kasus baru dengan total person-time yang terkumpul. Ukuran ini berguna ketika lama pengamatan tiap orang berbeda atau peserta masuk dan keluar pada waktu berbeda. Satuannya, seperti kasus per 1.000 orang-tahun, menunjukkan laju, bukan persentase risiko langsung.',
        ],
      },
      {
        title: 'Contoh angka ilustratif',
        paragraphs: [
          'Misalkan pada satu tanggal, 40 dari 1.000 penduduk diketahui memiliki kondisi tertentu. Prevalensi titiknya adalah 40/1.000 = 4%. Ini adalah contoh hitungan untuk belajar, bukan statistik nyata suatu wilayah.',
          'Dalam pengamatan satu tahun, misalkan 20 kasus baru muncul di antara 960 orang yang bebas dari kondisi dan berisiko pada awal tahun. Insidensi kumulatifnya 20/960, sekitar 2,1% selama satu tahun. Pastikan pembilang, penyebut, populasi, dan periode saling cocok.',
        ],
      },
      {
        title: 'Kesalahan umum saat menafsirkan',
        paragraphs: [
          'Jangan mencampur kasus lama dengan kasus baru ketika menghitung insidensi. Jangan memasukkan orang yang sudah memiliki kondisi ke penyebut populasi berisiko untuk insidensi penyakit yang sama. Jangan membandingkan ukuran dengan rentang waktu atau definisi kasus yang berbeda tanpa penyesuaian.',
          'Perubahan prevalensi dapat terjadi karena insidensi, durasi penyakit, pemulihan, kematian, atau migrasi berubah. Jadi, prevalensi tidak mengungkap sendiri proses apa yang menghasilkan perubahan tersebut.',
        ],
      },
    ],
    example:
      'Klinik melihat banyak pasien yang hidup dengan diabetes, sehingga prevalensi membantu memperkirakan kebutuhan layanan rutin. Untuk mengetahui seberapa sering diagnosis baru muncul, klinik perlu mengikuti orang yang belum memiliki diabetes dan menghitung kasus baru selama waktu tertentu—itulah pertanyaan insidensi.',
    takeaways: [
      'Prevalensi menghitung semua kasus yang ada; insidensi menghitung kasus baru.',
      'Insidensi kumulatif adalah risiko selama periode tertentu; laju insidensi menggunakan person-time.',
      'Selalu jelaskan definisi kasus, populasi, penyebut, dan periode pengamatan.',
    ],
    quiz: {
      question: 'Ukuran mana yang paling tepat untuk menghitung kasus baru selama tindak lanjut?',
      options: ['Prevalensi titik', 'Insidensi', 'Jumlah seluruh kasus lama dan baru tanpa periode'],
      answer: 'Insidensi',
      explanation: 'Insidensi berfokus pada kasus baru di antara orang yang berisiko selama periode yang ditentukan.',
    },
    glossary: [
      { term: 'Prevalensi titik', definition: 'Proporsi populasi yang memiliki kondisi pada satu waktu tertentu.' },
      { term: 'Person-time', definition: 'Akumulasi waktu setiap peserta berada dalam pengamatan dan berisiko mengalami hasil.' },
    ],
  },
  {
    topic: 'Studi Potong Lintang',
    englishTitle: 'Cross-sectional Study',
    introduction:
      'Studi potong lintang mengukur paparan dan hasil pada satu periode atau satu “potret” waktu. Desain ini sering digunakan untuk memperkirakan prevalensi dan menggambarkan kondisi populasi, tetapi biasanya sulit memastikan apakah paparan terjadi sebelum hasil.',
    objectives: [
      'Menjelaskan cara pengumpulan data pada studi potong lintang.',
      'Mengenali kegunaan dan keterbatasan desain ini.',
      'Menghindari kesimpulan sebab-akibat yang tidak didukung urutan waktu.',
    ],
    analogy:
      'Studi potong lintang seperti foto kelas: kita dapat melihat siapa hadir dan keadaan mereka saat foto diambil, tetapi foto itu tidak memberi tahu siapa yang datang lebih dulu, apa yang terjadi kemarin, atau bagaimana keadaan mereka bulan depan.',
    map: ['Tentukan populasi', 'Ambil potret pada waktu tertentu', 'Ukur paparan dan hasil', 'Tafsirkan sebagai prevalensi/asosiasi'],
    sections: [
      {
        title: 'Bagaimana desain ini bekerja?',
        paragraphs: [
          'Peneliti memilih populasi sasaran, menentukan cara pengambilan sampel, lalu mengukur karakteristik paparan dan hasil dalam satu survei atau periode pengumpulan data. Karena tidak ada tindak lanjut jangka panjang sebagai bagian inti desain, hasil sering menggambarkan prevalensi.',
          'Survei potong lintang dapat bersifat deskriptif maupun analitik. Analitik berarti membandingkan prevalensi hasil pada kelompok dengan paparan berbeda, tetapi hubungan yang terlihat masih dapat dipengaruhi perancu dan urutan waktu yang tidak jelas.',
        ],
      },
      {
        title: 'Kelebihan dan kegunaan',
        paragraphs: [
          'Desain ini relatif cepat dan berguna untuk memperkirakan kebutuhan layanan, memetakan masalah, dan menghasilkan hipotesis. Banyak paparan dan hasil dapat dikumpulkan dalam satu survei, sehingga cocok untuk perencanaan program dan pemantauan populasi.',
          'Sampel yang representatif, pertanyaan yang tervalidasi, dan tingkat respons yang baik penting agar estimasi dapat mewakili populasi sasaran. Bobot survei mungkin diperlukan bila peluang pemilihan peserta tidak sama.',
        ],
      },
      {
        title: 'Keterbatasan: urutan waktu dan prevalensi',
        paragraphs: [
          'Paparan dan hasil diukur bersamaan, sehingga sering tidak diketahui mana yang lebih dulu. Kondisi kesehatan dapat mengubah perilaku atau paparan yang sedang diukur, bukan hanya sebaliknya. Ini disebut masalah temporality atau urutan temporal.',
          'Kasus yang berlangsung lama lebih mungkin tertangkap dalam survei daripada kondisi singkat yang cepat pulih atau menyebabkan kematian. Karena itu, prevalensi pada suatu waktu dapat mencerminkan durasi dan kelangsungan hidup, selain kemunculan kasus baru.',
        ],
      },
    ],
    example:
      'Survei satu kali menanyakan aktivitas fisik dan nyeri lutut kepada orang dewasa. Bila orang yang kurang aktif lebih sering melaporkan nyeri, belum jelas apakah kurang aktivitas mendahului nyeri atau nyeri membuat mereka mengurangi aktivitas. Survei menunjukkan asosiasi prevalensi, bukan arah sebab secara pasti.',
    takeaways: [
      'Studi potong lintang memberikan potret paparan dan hasil pada waktu atau periode tertentu.',
      'Sangat berguna untuk prevalensi dan perencanaan layanan.',
      'Urutan waktu sering tidak jelas sehingga kesimpulan kausal perlu sangat hati-hati.',
    ],
    quiz: {
      question: 'Kelemahan utama studi potong lintang untuk pertanyaan sebab-akibat adalah...',
      options: ['Tidak dapat mengukur prevalensi', 'Paparan dan hasil sering diukur pada waktu yang sama', 'Selalu memerlukan tindak lanjut bertahun-tahun'],
      answer: 'Paparan dan hasil sering diukur pada waktu yang sama',
      explanation: 'Pengukuran bersamaan sering membuat urutan paparan dan hasil tidak dapat dipastikan.',
    },
    glossary: [
      { term: 'Potong lintang', definition: 'Desain observasional yang mengukur karakteristik populasi pada satu periode atau satu titik waktu.' },
      { term: 'Temporality', definition: 'Urutan waktu yang menunjukkan paparan terjadi sebelum hasil.' },
    ],
  },
  {
    topic: 'Studi Kohort',
    englishTitle: 'Cohort Study',
    introduction:
      'Studi kohort mengelompokkan peserta menurut status paparan, kemudian mengamati apakah hasil kesehatan muncul. Kohort dapat diikuti ke depan secara prospektif atau diteliti menggunakan catatan masa lalu secara retrospektif. Karena status paparan mendahului hasil dalam rancangan yang baik, desain ini membantu mengkaji urutan waktu.',
    objectives: [
      'Menjelaskan pemilihan peserta dan tindak lanjut dalam studi kohort.',
      'Memahami ukuran yang dapat dihitung, seperti risiko relatif dan laju insidensi.',
      'Mengenali kehilangan tindak lanjut, perancu, dan keterbatasan desain.',
    ],
    analogy:
      'Bayangkan membagi peserta menjadi dua jalur di awal perjalanan: satu kelompok memiliki paparan, satu kelompok tidak. Peneliti mengikuti kedua jalur dan mencatat siapa yang mencapai tujuan berupa hasil kesehatan. Agar perbandingan adil, kedua jalur perlu diamati dengan cara yang serupa.',
    map: ['Pilih populasi bebas hasil', 'Kelompokkan menurut paparan', 'Ikuti waktu', 'Bandingkan kasus baru'],
    sections: [
      {
        title: 'Susunan dan arah waktu',
        paragraphs: [
          'Pada awal kohort, peserta umumnya belum mengalami hasil yang sedang diteliti. Mereka dikelompokkan menurut paparan, lalu diikuti selama periode tertentu untuk mencatat kasus baru. Kohort prospektif mengumpulkan tindak lanjut setelah penelitian dimulai; kohort retrospektif menggunakan data yang sudah tersedia untuk membangun paparan dan tindak lanjut masa lalu.',
          'Desain ini dapat mempelajari beberapa hasil dari satu paparan. Namun, hasil yang jarang terjadi atau membutuhkan waktu sangat lama mungkin membuat kohort mahal, besar, atau memerlukan tindak lanjut panjang.',
        ],
      },
      {
        title: 'Ukuran yang dapat dihitung',
        paragraphs: [
          'Karena kasus baru diamati, kohort dapat menghitung insidensi pada kelompok terpapar dan tidak terpapar. Risiko relatif membandingkan risiko kumulatif kedua kelompok; laju insidensi dapat dibandingkan menggunakan person-time. Perbedaan risiko menunjukkan selisih absolut, yang sering lebih mudah diterjemahkan ke dampak populasi.',
          'Contoh rumus sederhana: risiko relatif = risiko pada kelompok terpapar ÷ risiko pada kelompok tidak terpapar. Nilai 1 berarti risiko terukur sama; di atas 1 menunjukkan lebih tinggi dan di bawah 1 lebih rendah dalam data tersebut. Ini bukan bukti kausal dengan sendirinya.',
        ],
      },
      {
        title: 'Tantangan dalam tindak lanjut',
        paragraphs: [
          'Peserta dapat pindah, berhenti merespons, meninggal karena sebab lain, atau data paparannya berubah. Kehilangan tindak lanjut dapat menimbulkan bias bila peluang keluar berkaitan dengan paparan dan hasil. Peneliti perlu menjaga pengukuran hasil tetap konsisten dan memperhitungkan perancu.',
          'Kohort retrospektif dapat lebih cepat dan hemat, tetapi mutu kesimpulannya bergantung pada kelengkapan serta akurasi catatan lama. Tidak adanya data bukan berarti paparan tidak terjadi.',
        ],
      },
    ],
    example:
      'Peneliti memilih orang tanpa penyakit tertentu, mencatat apakah mereka terpapar asap rokok, lalu mengikuti kedua kelompok selama beberapa tahun untuk mengamati kasus baru. Ia membandingkan risiko atau laju kejadian dan memeriksa faktor seperti usia serta paparan lain. Contoh ini menjelaskan desain, bukan hasil penelitian nyata.',
    takeaways: [
      'Kohort dimulai dari paparan dan mengamati hasil dari waktu ke waktu.',
      'Dapat mengukur insidensi dan beberapa hasil dari satu paparan.',
      'Perancu, kualitas data, dan kehilangan tindak lanjut dapat memengaruhi hasil.',
    ],
    quiz: {
      question: 'Studi kohort biasanya memulai perbandingan dengan mengelompokkan peserta menurut...',
      options: ['Status paparan', 'Status hasil saja setelah kasus muncul', 'Penyakit yang diingat peserta tanpa kelompok pembanding'],
      answer: 'Status paparan',
      explanation: 'Kohort membandingkan kelompok terpapar dan tidak terpapar, lalu mengamati hasil selama tindak lanjut.',
    },
    glossary: [
      { term: 'Kohort', definition: 'Kelompok orang yang diikuti untuk mengamati kejadian atau perubahan kesehatan.' },
      { term: 'Kehilangan tindak lanjut', definition: 'Peserta yang tidak lagi dapat diamati selama penelitian berjalan.' },
    ],
  },
  {
    topic: 'Studi Kasus-Kontrol',
    englishTitle: 'Case-control Study',
    introduction:
      'Studi kasus-kontrol memilih peserta berdasarkan status hasil: kelompok kasus mengalami kondisi yang diteliti, sedangkan kelompok kontrol tidak. Peneliti kemudian membandingkan riwayat paparan di masa lalu. Desain ini efisien untuk hasil yang jarang atau memiliki masa laten panjang, tetapi pemilihan kontrol dan pengukuran paparan perlu dirancang cermat.',
    objectives: [
      'Membedakan pemilihan peserta studi kasus-kontrol dari studi kohort.',
      'Memahami fungsi kelompok kontrol dan odds ratio.',
      'Mengenali bias ingatan, bias pemilihan, dan keterbatasan pengukuran risiko langsung.',
    ],
    analogy:
      'Bayangkan penyelidik memilih dua kelompok setelah menemukan hasil: orang yang mengalami kejadian dan orang yang tidak. Lalu ia menelusuri catatan perjalanan mereka untuk membandingkan paparan sebelumnya. Kualitas kesimpulan sangat bergantung pada apakah kelompok pembanding benar-benar mewakili populasi asal kasus.',
    map: ['Pilih kasus', 'Pilih kontrol dari populasi asal', 'Telusuri paparan sebelumnya', 'Bandingkan odds paparan'],
    sections: [
      {
        title: 'Siapa yang menjadi kasus dan kontrol?',
        paragraphs: [
          'Kasus harus memenuhi definisi hasil yang jelas, misalnya berdasarkan kriteria klinis atau laboratorium. Kontrol sebaiknya berasal dari populasi sumber yang sama—orang-orang yang, jika mengalami hasil, berpeluang masuk sebagai kasus. Pemilihan kontrol yang tidak tepat dapat menciptakan perbedaan paparan yang menyesatkan.',
          'Kontrol dapat dipilih dari komunitas, fasilitas, atau sumber lain bergantung pada pertanyaan penelitian. Jumlah kontrol per kasus dapat ditambah untuk efisiensi, tetapi menambah kontrol tidak memperbaiki bias seleksi atau pengukuran.',
        ],
      },
      {
        title: 'Mengukur paparan dan odds ratio',
        paragraphs: [
          'Peneliti menilai apakah paparan sebelumnya lebih sering ditemukan pada kasus dibanding kontrol. Ukuran asosiasi yang umum adalah odds ratio (OR), yaitu perbandingan odds paparan pada kasus dengan odds paparan pada kontrol, atau secara aljabar setara dengan rasio silang tabel 2×2.',
          'Pada kondisi tertentu—misalnya hasil jarang dan kontrol dipilih dengan benar—OR dapat mendekati rasio risiko. Namun, studi kasus-kontrol umumnya tidak mengukur insidensi secara langsung karena jumlah kasus dan kontrol ditentukan oleh rancangan penelitian.',
        ],
      },
      {
        title: 'Kelebihan dan keterbatasan',
        paragraphs: [
          'Desain ini relatif efisien untuk penyakit langka, hasil dengan masa laten panjang, atau penelitian awal ketika kohort besar tidak praktis. Satu hasil dapat diteliti dengan beberapa paparan potensial.',
          'Risiko utama mencakup bias ingatan—kasus mungkin mengingat paparan berbeda dari kontrol—dan bias seleksi. Catatan yang dibuat sebelum diagnosis, pengukuran objektif, serta prosedur wawancara yang setara dapat mengurangi sebagian masalah, tetapi tidak selalu menghilangkannya.',
        ],
      },
    ],
    example:
      'Untuk mempelajari penyakit langka, peneliti memilih pasien yang memenuhi definisi kasus dan kontrol dari populasi layanan yang sama. Riwayat paparan masa lalu dibandingkan menggunakan cara pengukuran seragam. Hasil dilaporkan sebagai OR beserta interval kepercayaan, bukan sebagai insidensi langsung.',
    takeaways: [
      'Studi kasus-kontrol memilih peserta berdasarkan hasil, lalu menelusuri paparan sebelumnya.',
      'Kontrol harus mewakili populasi asal kasus.',
      'OR umum digunakan; insidensi biasanya tidak dihitung langsung dari desain ini.',
    ],
    quiz: {
      question: 'Dalam studi kasus-kontrol, peserta pertama-tama dipilih berdasarkan...',
      options: ['Apakah mereka mengalami hasil yang diteliti', 'Jumlah person-time yang mereka sumbangkan', 'Apakah mereka bersedia menerima intervensi acak'],
      answer: 'Apakah mereka mengalami hasil yang diteliti',
      explanation: 'Peneliti memilih kasus dengan hasil dan kontrol tanpa hasil, kemudian membandingkan paparan sebelumnya.',
    },
    glossary: [
      { term: 'Kasus', definition: 'Peserta yang memenuhi definisi hasil kesehatan yang diteliti.' },
      { term: 'Odds ratio', definition: 'Ukuran asosiasi berbasis odds yang lazim digunakan pada studi kasus-kontrol.' },
    ],
  },
  {
    topic: 'Bias Seleksi',
    englishTitle: 'Selection Bias',
    introduction:
      'Bias seleksi terjadi ketika cara peserta masuk, tetap berada, atau dianalisis dalam penelitian menghasilkan kelompok yang tidak sebanding sehingga hubungan paparan dan hasil terdistorsi. Bias ini berkaitan dengan proses pemilihan peserta, bukan sekadar sampel yang kecil.',
    objectives: [
      'Mengenali bagaimana perekrutan atau kehilangan peserta menimbulkan bias seleksi.',
      'Membedakan bias seleksi dari variasi acak.',
      'Memahami langkah desain yang dapat mengurangi risiko bias.',
    ],
    analogy:
      'Jika ingin mengetahui rata-rata waktu perjalanan seluruh warga, tetapi hanya bertanya kepada orang yang datang lebih awal ke kantor, sampel mungkin tidak mewakili warga. Masalahnya bukan hanya jumlah responden, melainkan mekanisme siapa yang terpilih dan bagaimana keterpilihan itu berhubungan dengan hal yang diteliti.',
    map: ['Populasi sasaran', 'Proses terpilih/bertahan', 'Kelompok yang dianalisis', 'Potensi distorsi'],
    sections: [
      {
        title: 'Bagaimana bias ini muncul?',
        paragraphs: [
          'Bias seleksi dapat muncul karena kriteria masuk yang berbeda antarkelompok, partisipasi sukarela, pemilihan kontrol yang tidak sesuai, rujukan ke rumah sakit, atau kehilangan tindak lanjut. Jika peluang terpilih berkaitan dengan paparan dan hasil, asosiasi di antara peserta dapat berbeda dari asosiasi pada populasi sasaran.',
          'Contoh yang sering dibahas adalah bias relawan: orang yang memilih ikut penelitian mungkin berbeda dari yang tidak ikut dalam motivasi, kesehatan, atau perilaku. Bias rumah sakit juga dapat muncul bila paparan dan penyakit lain sama-sama memengaruhi kemungkinan seseorang dirawat.',
        ],
      },
      {
        title: 'Bias seleksi bukan sekadar sampel kecil',
        paragraphs: [
          'Sampel kecil terutama meningkatkan ketidakpastian atau variasi acak. Bias seleksi adalah kesalahan sistematis akibat mekanisme pemilihan; memperbesar sampel dengan mekanisme yang sama dapat membuat estimasi yang bias menjadi lebih presisi, bukan lebih benar.',
          'Keterwakilan sampel penting untuk generalisasi, tetapi masalah seleksi dalam estimasi asosiasi bergantung pada hubungan antara pemilihan, paparan, dan hasil. Sampel yang tidak sepenuhnya mewakili populasi belum tentu otomatis menghasilkan bias internal; konteks prosesnya harus diperiksa.',
        ],
      },
      {
        title: 'Pencegahan dan evaluasi',
        paragraphs: [
          'Rancang kerangka sampel dan kriteria inklusi sebelum perekrutan, gunakan prosedur sama untuk kelompok, pantau alasan tidak berpartisipasi dan kehilangan tindak lanjut, serta pilih kontrol dari populasi sumber yang sesuai. Dalam analisis, pembobotan atau analisis sensitivitas kadang membantu bila mekanisme seleksi dapat dipahami dan datanya tersedia.',
          'Tidak ada koreksi statistik ajaib jika alasan orang tidak terpilih tidak diketahui atau tidak diukur. Laporan yang transparan tentang alur peserta membantu pembaca menilai potensi masalah.',
        ],
      },
    ],
    example:
      'Sebuah survei kesehatan daring hanya dibagikan lewat komunitas olahraga. Orang yang berolahraga mungkin lebih mungkin menjawab dan memiliki profil kesehatan berbeda dari warga lain. Jika hasilnya dianggap mewakili seluruh kota tanpa mempertimbangkan siapa yang tidak terjangkau, estimasi dapat menyimpang.',
    takeaways: [
      'Bias seleksi berasal dari proses masuk, bertahan, atau dipilih untuk analisis.',
      'Sampel besar tidak otomatis menghilangkan bias sistematis.',
      'Perekrutan yang konsisten dan pelaporan alur peserta membantu mengurangi serta menilai bias.',
    ],
    quiz: {
      question: 'Apa yang membedakan bias seleksi dari sampel kecil?',
      options: ['Bias seleksi adalah distorsi sistematis akibat proses pemilihan', 'Bias seleksi selalu hilang jika responden banyak', 'Sampel kecil selalu membuat hasil tidak valid'],
      answer: 'Bias seleksi adalah distorsi sistematis akibat proses pemilihan',
      explanation: 'Ukuran sampel memengaruhi ketepatan acak, sedangkan mekanisme seleksi yang terkait paparan dan hasil dapat menimbulkan bias sistematis.',
    },
    glossary: [
      { term: 'Bias seleksi', definition: 'Distorsi asosiasi akibat proses pemilihan peserta atau retensi dalam penelitian.' },
      { term: 'Populasi sumber', definition: 'Kelompok asal yang menjadi dasar pemilihan peserta dan tempat hasil penelitian ingin ditafsirkan.' },
    ],
  },
  {
    topic: 'Bias Informasi',
    englishTitle: 'Information Bias',
    introduction:
      'Bias informasi adalah kesalahan sistematis dalam mengukur atau mengklasifikasikan paparan, hasil, atau variabel lain. Jika data salah dicatat dengan pola tertentu, asosiasi dapat melemah, menguat, atau bahkan tampak berbalik. Kesalahan pengukuran tidak selalu menimbulkan bias, tetapi perlu dinilai sumber dan polanya.',
    objectives: [
      'Membedakan kesalahan klasifikasi paparan dan hasil.',
      'Mengenali bias ingatan, pewawancara, dan alat ukur.',
      'Memahami perbedaan kesalahan diferensial dan nondiferensial secara dasar.',
    ],
    analogy:
      'Timbangan yang selalu menunjukkan dua kilogram lebih berat membuat semua hasil bergeser; itu kesalahan sistematis. Jika timbangan kadang naik dan kadang turun tanpa pola, itu lebih mirip kesalahan acak. Dalam studi, cara bertanya atau alat ukur yang berbeda antarkelompok dapat membuat perbandingan menjadi tidak adil.',
    map: ['Definisikan variabel', 'Pilih alat dan prosedur', 'Ukur secara konsisten', 'Nilai salah klasifikasi'],
    sections: [
      {
        title: 'Sumber bias informasi',
        paragraphs: [
          'Sumbernya dapat berupa alat yang tidak terkalibrasi, definisi kasus yang tidak konsisten, pencatatan yang tidak lengkap, wawancara yang memberi petunjuk jawaban, atau responden yang mengingat paparan masa lalu dengan akurasi berbeda. Data administratif juga dapat mengandung kesalahan kode atau perubahan sistem.',
          'Bias ingatan sering dibahas pada studi yang meminta peserta mengingat paparan sebelumnya. Pewawancara yang mengetahui status kasus dapat tanpa sengaja menyelidiki riwayat kasus lebih mendalam daripada kontrol, sehingga informasi yang terkumpul berbeda.',
        ],
      },
      {
        title: 'Salah klasifikasi diferensial dan nondiferensial',
        paragraphs: [
          'Salah klasifikasi terjadi ketika seseorang atau pengukuran dimasukkan ke kategori yang keliru. Kesalahan disebut diferensial bila peluang atau arah kesalahan berbeda menurut kelompok lain—misalnya status penyakit memengaruhi ketelitian mengingat paparan.',
          'Kesalahan nondiferensial berarti pola kesalahan pengukuran relatif serupa antarkelompok. Dalam beberapa situasi sederhana, ini dapat menggeser asosiasi menuju nilai nol, tetapi tidak selalu; arah dampaknya bergantung pada variabel, kategori, serta struktur kesalahan. Hindari menganggap semua kesalahan nondiferensial pasti mengecilkan hasil.',
        ],
      },
      {
        title: 'Cara mengurangi kesalahan pengukuran',
        paragraphs: [
          'Gunakan definisi operasional yang jelas, instrumen tervalidasi, pelatihan pengumpul data, kalibrasi alat, pertanyaan netral, serta prosedur yang seragam untuk semua peserta. Bila mungkin, penilai hasil tidak mengetahui status paparan untuk mengurangi pengaruh harapan.',
          'Uji coba formulir, pemeriksaan data, pengukuran berulang, dan validasi terhadap sumber lain dapat membantu. Catat perubahan instrumen selama penelitian dan jelaskan keterbatasannya saat melaporkan hasil.',
        ],
      },
    ],
    example:
      'Dalam studi kasus-kontrol, kasus mungkin lebih sering mengingat konsumsi makanan tertentu setelah mendengar dugaan hubungannya dengan penyakit. Jika kontrol ditanya dengan cara yang kurang rinci, perbedaan laporan dapat mencerminkan proses wawancara, bukan perbedaan paparan sebenarnya.',
    takeaways: [
      'Bias informasi timbul dari pengukuran atau klasifikasi yang sistematis dan tidak akurat.',
      'Kesalahan dapat bersifat diferensial atau nondiferensial; arah bias tidak selalu sederhana.',
      'Definisi jelas, alat tervalidasi, dan prosedur seragam meningkatkan mutu data.',
    ],
    quiz: {
      question: 'Manakah contoh yang paling sesuai dengan bias informasi?',
      options: ['Alat ukur paparan tidak terkalibrasi', 'Peserta dipilih hanya dari satu wilayah', 'Jumlah peserta lebih kecil dari rencana'],
      answer: 'Alat ukur paparan tidak terkalibrasi',
      explanation: 'Bias informasi berasal dari pengukuran atau pencatatan variabel yang sistematis dan tidak akurat.',
    },
    glossary: [
      { term: 'Salah klasifikasi', definition: 'Pengelompokan paparan atau hasil yang tidak sesuai keadaan sebenarnya.' },
      { term: 'Validitas alat ukur', definition: 'Sejauh mana alat mengukur konsep yang memang ingin diukur.' },
    ],
  },
  {
    topic: 'Perancu',
    englishTitle: 'Confounding',
    introduction:
      'Perancu adalah faktor yang dapat membuat hubungan antara paparan dan hasil tampak berbeda dari hubungan sebenarnya. Dalam gambaran dasar, faktor tersebut berhubungan dengan paparan dan secara independen memengaruhi atau memprediksi hasil, serta bukan bagian dari jalur sebab-akibat yang sedang ingin diukur.',
    objectives: [
      'Memahami bagaimana perancu menciptakan atau menyamarkan asosiasi.',
      'Membedakan perancu dari mediator dan bias seleksi.',
      'Mengenali pengendalian perancu pada tahap desain dan analisis.',
    ],
    analogy:
      'Bayangkan es krim dan kasus sengatan matahari meningkat bersamaan. Cuaca panas dapat meningkatkan konsumsi es krim sekaligus waktu di luar ruangan. Cuaca panas adalah kandidat perancu yang membantu menjelaskan mengapa dua hal tampak berkaitan, meski es krim bukan penyebab sengatan matahari.',
    map: ['Paparan', 'Faktor ketiga terkait paparan', 'Faktor ketiga terkait hasil', 'Estimasi yang perlu disesuaikan'],
    sections: [
      {
        title: 'Bagaimana perancu bekerja?',
        paragraphs: [
          'Perancu dapat menghasilkan asosiasi yang tidak mencerminkan efek paparan, memperbesar atau memperkecil asosiasi, bahkan mengubah arah hubungan. Contoh klasik adalah hubungan konsumsi kopi dan penyakit yang dapat dipengaruhi kebiasaan merokok jika merokok berkaitan dengan keduanya.',
          'Menambahkan variabel ke model statistik tidak otomatis mengendalikan perancu. Variabel perlu dipilih berdasarkan pengetahuan substantif dan struktur hubungan, bukan hanya karena nilai p atau perubahan angka yang terlihat.',
        ],
      },
      {
        title: 'Perancu berbeda dari mediator',
        paragraphs: [
          'Mediator berada pada jalur yang menghubungkan paparan dengan hasil. Jika tujuan penelitian adalah memperkirakan efek total paparan, mengendalikan mediator dapat menghilangkan sebagian jalur efek yang ingin dihitung. Perancu, sebaliknya, adalah faktor alternatif yang perlu ditangani agar perbandingan lebih sebanding.',
          'Urutan waktu dan pengetahuan bidang penting untuk membedakan keduanya. Diagram kausal sederhana atau DAG dapat membantu memvisualisasikan asumsi, tetapi diagram tersebut tetap perlu didasarkan pada pemahaman yang masuk akal.',
        ],
      },
      {
        title: 'Pengendalian pada desain dan analisis',
        paragraphs: [
          'Pada tahap desain, peneliti dapat menggunakan randomisasi, pembatasan kriteria, atau pencocokan. Pada tahap analisis, pilihan termasuk stratifikasi, standardisasi, atau pemodelan multivariabel. Setiap metode memiliki asumsi dan dapat menimbulkan masalah bila diterapkan tidak tepat.',
          'Perancu yang tidak diukur atau diukur buruk masih dapat tersisa. Karena itu, hasil biasanya dilaporkan dengan penjelasan faktor yang dikendalikan, alasan pemilihannya, serta analisis sensitivitas bila sesuai.',
        ],
      },
    ],
    example:
      'Sebuah studi mengamati bahwa orang yang minum kopi lebih sering mengalami kondisi tertentu. Jika kelompok peminum kopi juga lebih banyak merokok dan merokok berkaitan dengan kondisi itu, merokok dapat menjadi perancu. Peneliti perlu merancang pengumpulan data dan analisis agar perbandingan kopi tidak semata-mata mencerminkan perbedaan merokok.',
    takeaways: [
      'Perancu adalah penjelasan alternatif yang mengganggu perbandingan paparan dan hasil.',
      'Perancu tidak sama dengan mediator yang berada pada jalur sebab-akibat.',
      'Pengendalian perlu direncanakan berdasarkan pengetahuan kausal, bukan hanya algoritme statistik.',
    ],
    quiz: {
      question: 'Dalam contoh es krim dan sengatan matahari, faktor apa yang dapat menjadi perancu?',
      options: ['Cuaca panas', 'Warna es krim', 'Jumlah pertanyaan survei'],
      answer: 'Cuaca panas',
      explanation: 'Cuaca panas dapat berkaitan dengan konsumsi es krim dan waktu berada di luar ruangan, yang berhubungan dengan risiko sengatan matahari.',
    },
    glossary: [
      { term: 'Perancu', definition: 'Faktor yang mencampuradukkan perbandingan paparan dan hasil.' },
      { term: 'Mediator', definition: 'Variabel yang berada pada jalur antara paparan dan hasil.' },
    ],
  },
  {
    topic: 'Modifikasi Efek',
    englishTitle: 'Effect Modification',
    introduction:
      'Modifikasi efek terjadi ketika hubungan paparan dan hasil berbeda menurut tingkat atau kelompok faktor lain. Perbedaan ini dapat menjadi temuan substantif yang penting, bukan kesalahan yang harus “dihilangkan”. Apakah efek tampak berbeda dapat bergantung pada skala yang digunakan, misalnya skala rasio atau selisih.',
    objectives: [
      'Membedakan modifikasi efek dari perancuan.',
      'Memahami bahwa heterogenitas efek bergantung pada skala.',
      'Menafsirkan hasil berstrata dengan konteks klinis dan populasi.',
    ],
    analogy:
      'Bayangkan satu jaket yang terasa cukup hangat di cuaca sejuk tetapi kurang hangat saat angin kencang. Pengaruh jaket terhadap rasa hangat berbeda menurut kondisi cuaca. Kondisi cuaca bukan selalu gangguan; bisa jadi justru memberi tahu kapan jaket paling bermanfaat.',
    map: ['Tentukan paparan–hasil', 'Bagi menurut faktor ketiga', 'Bandingkan ukuran efek', 'Laporkan variasi yang bermakna'],
    sections: [
      {
        title: 'Apa artinya efek berbeda?',
        paragraphs: [
          'Misalnya, efek suatu intervensi dapat lebih besar pada kelompok dengan risiko awal tinggi daripada kelompok berisiko rendah. Perbedaan tersebut dapat relevan untuk menentukan sasaran program atau memahami mekanisme biologis dan sosial.',
          'Modifikasi efek dapat dinilai pada skala aditif (selisih) atau multiplikatif (rasio). Tidak adanya interaksi pada satu skala tidak berarti tidak ada interaksi pada skala lain. Karena itu, peneliti perlu menyatakan skala dan ukuran yang digunakan.',
        ],
      },
      {
        title: 'Berbeda dari perancuan',
        paragraphs: [
          'Perancu mengganggu estimasi asosiasi gabungan dan biasanya perlu dikendalikan agar kelompok lebih sebanding. Modifikasi efek menunjukkan bahwa asosiasi memang berbeda antarstrata; menyajikan estimasi terpisah dapat lebih informatif daripada hanya satu angka gabungan.',
          'Satu variabel dapat menjadi perancu sekaligus pemodifikasi efek dalam keadaan tertentu. Peran variabel ditentukan oleh pertanyaan, model kausal, skala, dan pola data—bukan semata-mata nama variabelnya.',
        ],
      },
      {
        title: 'Bagaimana melaporkan?',
        paragraphs: [
          'Tampilkan ukuran asosiasi dan ketidakpastiannya pada tiap kelompok, jelaskan dasar pemilihan strata, dan hindari klaim kuat dari subkelompok yang sangat kecil. Analisis subkelompok yang tidak direncanakan dapat menghasilkan temuan kebetulan ketika banyak perbandingan dilakukan.',
          'Nilai p untuk interaksi tidak boleh menjadi satu-satunya dasar untuk menyatakan efek sama atau berbeda. Pertimbangkan besar dan arah perbedaan, interval kepercayaan, skala, kualitas data, serta relevansi praktis.',
        ],
      },
    ],
    example:
      'Sebuah program aktivitas fisik menunjukkan penurunan risiko yang berbeda pada dua kelompok usia. Peneliti menyajikan estimasi per kelompok dan interval kepercayaan, lalu menilai apakah perbedaan itu konsisten dan relevan. Ia tidak menyimpulkan bahwa usia “menyebabkan” perbedaan tanpa mempertimbangkan faktor lain.',
    takeaways: [
      'Modifikasi efek berarti asosiasi berbeda menurut kelompok atau tingkat faktor lain.',
      'Perbedaan dapat bermakna dan perlu dilaporkan, bukan selalu dihapus.',
      'Kesimpulan interaksi bergantung pada skala serta ketidakpastian estimasi.',
    ],
    quiz: {
      question: 'Jika suatu efek berbeda antar kelompok, apa pendekatan yang paling membantu?',
      options: ['Laporkan estimasi tiap kelompok dan skala yang digunakan', 'Gabungkan semua kelompok tanpa memeriksa perbedaan', 'Anggap salah satu kelompok pasti salah ukur'],
      answer: 'Laporkan estimasi tiap kelompok dan skala yang digunakan',
      explanation: 'Estimasi berstrata membantu menunjukkan heterogenitas, dan interpretasi perlu mempertimbangkan skala serta ketidakpastian.',
    },
    glossary: [
      { term: 'Modifikasi efek', definition: 'Keadaan ketika ukuran asosiasi berbeda menurut tingkat atau kelompok faktor lain.' },
      { term: 'Stratifikasi', definition: 'Analisis yang memisahkan data ke dalam kelompok tertentu untuk membandingkan estimasi.' },
    ],
  },
  {
    topic: 'Inferensi Kausal',
    englishTitle: 'Causal Inference',
    introduction:
      'Inferensi kausal berusaha menjawab pertanyaan “apakah paparan atau intervensi menyebabkan perubahan hasil?”. Pertanyaan ini lebih kuat daripada sekadar menemukan asosiasi. Peneliti perlu menilai urutan waktu, rancangan penelitian, penjelasan alternatif, kualitas pengukuran, dan asumsi yang mendasari perbandingan.',
    objectives: [
      'Membedakan asosiasi dari hubungan sebab-akibat.',
      'Mengenali peran temporality dan penjelasan alternatif.',
      'Memahami bahwa inferensi kausal bergantung pada asumsi dan keseluruhan bukti.',
    ],
    analogy:
      'Jika rumput basah setiap kali alat penyiram menyala, keduanya berkaitan. Namun hujan juga dapat membasahi rumput. Untuk mengetahui penyebabnya, kita perlu mengetahui urutan waktu dan menyingkirkan penjelasan lain yang masuk akal—mirip cara peneliti menguji klaim kausal.',
    map: ['Paparan mendahului hasil', 'Bandingkan kondisi yang setara', 'Periksa bias dan perancu', 'Gabungkan bukti dan ketidakpastian'],
    sections: [
      {
        title: 'Asosiasi belum tentu kausal',
        paragraphs: [
          'Dua hal dapat muncul bersama karena paparan menyebabkan hasil, hasil memengaruhi paparan, faktor ketiga menyebabkan keduanya, bias pengukuran, bias seleksi, atau kebetulan. Menyebut asosiasi sebagai sebab tanpa menilai alternatif dapat menghasilkan rekomendasi yang keliru.',
          'Salah satu syarat dasar kausalitas adalah paparan harus terjadi sebelum hasil. Namun, temporality saja belum cukup: banyak faktor lain dapat menjelaskan hubungan tersebut.',
        ],
      },
      {
        title: 'Kerangka hasil potensial dan pembanding',
        paragraphs: [
          'Secara konseptual, efek kausal bagi seseorang membandingkan hasil yang akan terjadi bila orang itu terpapar dengan hasil yang akan terjadi pada orang yang sama bila ia tidak terpapar pada waktu yang sama. Kita tidak dapat mengamati kedua keadaan itu sekaligus; penelitian mencoba membangun kelompok pembanding yang mendekati keadaan alternatif tersebut.',
          'Randomisasi dapat membantu menyeimbangkan faktor yang diketahui dan tidak diketahui secara rata-rata, tetapi tidak selalu layak atau etis. Studi observasional memerlukan asumsi tambahan, pengukuran perancu yang baik, dan metode analisis yang sesuai.',
        ],
      },
      {
        title: 'Menilai kekuatan bukti',
        paragraphs: [
          'Penilaian mencakup desain, urutan waktu, besar dan ketepatan estimasi, konsistensi lintas studi, kualitas pengukuran, mekanisme yang masuk akal, kemungkinan bias, serta relevansi populasi. Kriteria seperti konsistensi atau hubungan dosis-respons dapat membantu berpikir, tetapi tidak bertindak sebagai daftar centang yang otomatis membuktikan kausalitas.',
          'Kesimpulan kausal biasanya bersifat bertahap dan terbuka untuk diperbarui ketika bukti baru muncul. Nyatakan populasi, paparan, pembanding, hasil, jangka waktu, serta asumsi agar klaim dapat dinilai.',
        ],
      },
    ],
    example:
      'Sebuah studi menemukan hubungan antara konsumsi minuman tertentu dan penyakit. Sebelum menyimpulkan sebab, peneliti memeriksa apakah konsumsi mendahului diagnosis, apakah faktor gaya hidup lain menjelaskan hubungan, apakah peserta dipilih secara berbeda, dan apakah hasil serupa muncul pada studi dengan desain lain.',
    takeaways: [
      'Asosiasi adalah petunjuk; klaim kausal memerlukan evaluasi lebih jauh.',
      'Temporality penting tetapi tidak cukup untuk membuktikan sebab.',
      'Inferensi kausal menggabungkan desain, asumsi, bias, perancu, dan keseluruhan bukti.',
    ],
    quiz: {
      question: 'Mana pernyataan yang paling tepat tentang asosiasi dan kausalitas?',
      options: ['Setiap asosiasi membuktikan sebab', 'Urutan waktu penting, tetapi belum cukup sendiri', 'Studi observasional selalu tidak berguna untuk inferensi kausal'],
      answer: 'Urutan waktu penting, tetapi belum cukup sendiri',
      explanation: 'Paparan harus mendahului hasil, tetapi perancu, bias, dan penjelasan alternatif tetap harus dinilai.',
    },
    glossary: [
      { term: 'Inferensi kausal', definition: 'Proses menilai apakah perubahan paparan menyebabkan perubahan hasil.' },
      { term: 'Counterfactual', definition: 'Keadaan hasil alternatif yang secara konsep akan terjadi pada orang yang sama di bawah paparan berbeda.' },
    ],
  },
  {
    topic: 'Ukuran Frekuensi Penyakit',
    englishTitle: 'Measures of Disease Frequency',
    introduction:
      'Ukuran frekuensi merangkum seberapa sering masalah kesehatan terjadi atau ditemukan pada populasi. Pilihan ukuran bergantung pada pertanyaan: apakah kita menghitung jumlah kasus, proporsi yang terdampak, risiko kasus baru, atau laju kejadian dengan mempertimbangkan waktu pengamatan?',
    objectives: [
      'Membedakan hitungan, proporsi, risiko, dan laju.',
      'Memilih penyebut dan satuan yang tepat.',
      'Menafsirkan angka sesuai populasi dan periode pengamatan.',
    ],
    analogy:
      'Bayangkan membandingkan dua kelas. Hitungan kasus memberi tahu berapa siswa sakit; proporsi memberi tahu bagian kelas yang sakit; laju menambahkan berapa lama siswa diamati. Tanpa jumlah siswa dan waktu, angka kasus saja sulit dibandingkan.',
    map: ['Hitungan kasus', 'Proporsi/prevalensi', 'Risiko selama periode', 'Laju per person-time'],
    formula: 'Proporsi = bagian ÷ keseluruhan  |  Risiko = kasus baru ÷ populasi berisiko  |  Laju = kasus baru ÷ person-time',
    sections: [
      {
        title: 'Hitungan dan proporsi',
        paragraphs: [
          'Hitungan adalah jumlah kejadian, misalnya 25 kasus. Hitungan mudah dipahami untuk merencanakan kebutuhan lokal, tetapi sangat dipengaruhi ukuran populasi dan tidak selalu cocok untuk membandingkan wilayah berbeda.',
          'Proporsi membagi bagian dengan keseluruhan dan biasanya berada antara 0 dan 1 atau dinyatakan sebagai persen. Penyebut harus mencakup kelompok yang relevan. Prevalensi adalah contoh proporsi yang menghitung kasus yang ada.',
        ],
      },
      {
        title: 'Risiko dan laju',
        paragraphs: [
          'Risiko atau insidensi kumulatif adalah peluang mengalami hasil baru selama periode tertentu di antara orang yang berisiko pada awalnya. Risiko tidak memiliki satuan waktu terpisah karena periodenya sudah ditetapkan, misalnya risiko selama satu tahun.',
          'Laju insidensi menggunakan person-time dan memiliki satuan seperti kasus per 1.000 orang-tahun. Laju bukan proporsi dan tidak boleh langsung dibaca sebagai persentase risiko tanpa asumsi tambahan.',
        ],
      },
      {
        title: 'Penyebut menentukan makna',
        paragraphs: [
          'Penyebut harus cocok dengan populasi sumber, definisi kasus, dan pertanyaan penelitian. Untuk risiko, orang yang sudah mengalami hasil pada awal periode biasanya tidak berada dalam populasi berisiko untuk kasus pertama. Untuk laju, setiap peserta menyumbang waktu sampai hasil, keluar dari studi, atau akhir pengamatan.',
          'Saat membandingkan angka, periksa apakah usia, periode, definisi kasus, dan cara pengumpulan data serupa. Standardisasi dapat diperlukan bila struktur populasi berbeda, misalnya komposisi usia antardaerah.',
        ],
      },
    ],
    example:
      'Kabupaten A mencatat 100 kasus dan Kabupaten B mencatat 60 kasus. Tidak otomatis Kabupaten A memiliki risiko lebih tinggi: jumlah penduduknya mungkin jauh lebih besar. Hitung ukuran dengan penyebut yang sesuai dan periode pengamatan yang sama sebelum membandingkan.',
    takeaways: [
      'Hitungan tidak sama dengan proporsi atau laju.',
      'Risiko mengukur kemungkinan kasus baru selama periode; laju menggunakan person-time.',
      'Penyebut, satuan, populasi, dan periode menentukan interpretasi.',
    ],
    quiz: {
      question: 'Ukuran mana yang secara eksplisit memperhitungkan lama waktu peserta diamati?',
      options: ['Hitungan kasus', 'Laju insidensi dengan person-time', 'Prevalensi titik'],
      answer: 'Laju insidensi dengan person-time',
      explanation: 'Laju insidensi membagi kasus baru dengan akumulasi person-time, sehingga lama pengamatan tercermin pada penyebut.',
    },
    glossary: [
      { term: 'Penyebut', definition: 'Jumlah atau total waktu populasi yang menjadi dasar perhitungan suatu ukuran.' },
      { term: 'Laju insidensi', definition: 'Jumlah kasus baru dibagi akumulasi person-time yang berisiko.' },
    ],
  },
  {
    topic: 'Desain Penelitian',
    englishTitle: 'Study Design',
    introduction:
      'Desain penelitian adalah rencana terstruktur untuk menjawab pertanyaan dengan mengumpulkan dan membandingkan data. Desain yang tepat bergantung pada tujuan, etika, kelangkaan hasil, waktu, sumber daya, dan jenis kesimpulan yang dibutuhkan. Tidak ada satu desain yang terbaik untuk semua pertanyaan.',
    objectives: [
      'Membedakan studi observasional dan eksperimental.',
      'Memilih desain berdasarkan jenis pertanyaan penelitian.',
      'Memahami kekuatan dan batas utama desain yang umum.',
    ],
    analogy:
      'Memilih desain seperti memilih alat untuk memperbaiki sesuatu. Obeng, palu, dan kunci pas punya fungsi berbeda; alat yang tepat bergantung pada pekerjaan. Demikian pula, survei cocok untuk potret populasi, kohort untuk mengamati kejadian baru, dan uji acak untuk menilai intervensi bila etis dan layak.',
    map: ['Tentukan pertanyaan', 'Pilih observasional/eksperimental', 'Tetapkan waktu dan pembanding', 'Nilai bias, etika, dan kelayakan'],
    sections: [
      {
        title: 'Studi observasional',
        paragraphs: [
          'Pada studi observasional, peneliti mengamati paparan yang terjadi tanpa menetapkannya. Studi potong lintang menggambarkan satu periode; kohort mengikuti kelompok berdasarkan paparan; kasus-kontrol memilih berdasarkan hasil lalu menelusuri paparan sebelumnya. Studi ekologi menggunakan kelompok atau wilayah sebagai unit analisis.',
          'Studi observasional penting ketika intervensi tidak etis atau tidak praktis, dan dapat memanfaatkan data dunia nyata. Namun, pemilihan kelompok, pengukuran, dan perancu perlu dipertimbangkan saat menafsirkan hubungan.',
        ],
      },
      {
        title: 'Studi eksperimental',
        paragraphs: [
          'Dalam studi eksperimental, peneliti menetapkan intervensi. Uji acak terkontrol mengalokasikan peserta atau kelompok secara acak ke intervensi dan pembanding; randomisasi dapat mengurangi perancu pada rata-rata. Desain kuasi-eksperimental menilai intervensi tanpa randomisasi penuh, misalnya dengan kelompok pembanding atau pengukuran sebelum-sesudah.',
          'Etika, persetujuan, keamanan, kepatuhan, kontaminasi antarkelompok, dan keterterapan hasil harus dinilai. Eksperimen tidak selalu mungkin, terutama bila paparan berpotensi membahayakan.',
        ],
      },
      {
        title: 'Cocokkan desain dengan pertanyaan',
        paragraphs: [
          'Untuk memperkirakan prevalensi saat ini, survei potong lintang sering sesuai. Untuk mempelajari beberapa hasil setelah suatu paparan, kohort dapat dipilih. Untuk hasil yang jarang, studi kasus-kontrol mungkin lebih efisien. Untuk menilai efek intervensi, uji acak dapat kuat bila layak dan etis.',
          'Pertanyaan dan protokol sebaiknya ditetapkan lebih dulu: populasi, paparan/intervensi, pembanding, hasil, dan waktu. Rencana analisis, ukuran sampel, prosedur etik, serta strategi menangani data hilang juga bagian dari desain.',
        ],
      },
    ],
    example:
      'Pertanyaan “berapa banyak warga mengalami hipertensi saat ini?” dapat dijawab dengan survei representatif. Pertanyaan “apakah pola makan tertentu diikuti peningkatan kejadian hipertensi?” mungkin membutuhkan tindak lanjut kohort. Perbedaan pertanyaan mengarahkan pilihan desain.',
    takeaways: [
      'Desain harus mengikuti pertanyaan, bukan dipilih hanya karena populer.',
      'Observasional mengamati paparan; eksperimental menetapkan intervensi.',
      'Etika, bias, kelayakan, dan generalisasi perlu dipertimbangkan sejak perencanaan.',
    ],
    quiz: {
      question: 'Desain mana yang sering digunakan untuk memperkirakan prevalensi suatu kondisi pada populasi saat ini?',
      options: ['Survei potong lintang', 'Studi kasus-kontrol', 'Uji acak dengan tindak lanjut tanpa survei populasi'],
      answer: 'Survei potong lintang',
      explanation: 'Survei potong lintang mengukur kondisi pada suatu periode dan sering digunakan untuk memperkirakan prevalensi.',
    },
    glossary: [
      { term: 'Observasional', definition: 'Desain ketika peneliti mengamati paparan tanpa menetapkannya.' },
      { term: 'Eksperimental', definition: 'Desain ketika peneliti menetapkan atau mengalokasikan intervensi.' },
    ],
  },
  {
    topic: 'Bias dan Perancu',
    englishTitle: 'Bias and Confounding',
    introduction:
      'Bias dan perancu adalah dua alasan penting mengapa hubungan yang terlihat dalam penelitian dapat berbeda dari hubungan yang ingin diketahui. Bias merupakan distorsi sistematis dalam pemilihan, pengukuran, atau analisis; perancu adalah faktor alternatif yang mencampuradukkan perbandingan paparan dan hasil.',
    objectives: [
      'Membedakan bias seleksi, bias informasi, dan perancu.',
      'Menelusuri tahap penelitian tempat masalah dapat muncul.',
      'Menyusun strategi pencegahan sebelum memilih koreksi analitik.',
    ],
    analogy:
      'Bayangkan sebuah foto kelompok. Bias seleksi terjadi jika fotografer hanya memotret orang yang paling tinggi; bias informasi terjadi jika kamera memiringkan gambar; perancu terjadi jika panggungnya miring sehingga semua orang tampak lebih tinggi di satu sisi. Ketiganya mengubah kesimpulan, tetapi sumber dan penanganannya berbeda.',
    map: ['Siapa yang masuk?', 'Apa yang diukur?', 'Faktor apa yang mencampur?', 'Cegah sejak desain'],
    sections: [
      {
        title: 'Tiga masalah yang perlu dibedakan',
        paragraphs: [
          'Bias seleksi muncul dari mekanisme masuk, bertahan, atau terpilihnya peserta. Bias informasi muncul dari kesalahan sistematis pengukuran paparan, hasil, atau variabel lain. Perancu muncul ketika faktor ketiga memberi penjelasan alternatif terhadap hubungan paparan dan hasil.',
          'Ketiganya dapat terjadi bersamaan. Penyesuaian statistik untuk perancu tidak memperbaiki otomatis bias seleksi atau pengukuran. Sebaliknya, alat ukur yang lebih baik tidak menghilangkan perbedaan sistematis dalam siapa yang ikut penelitian.',
        ],
      },
      {
        title: 'Temukan titik rawan dalam alur penelitian',
        paragraphs: [
          'Sebelum perekrutan, tanyakan siapa yang berpeluang ikut dan siapa yang mungkin tidak terwakili. Saat pengumpulan data, periksa definisi, alat, pelatihan, dan apakah pengukuran dilakukan sama pada setiap kelompok. Pada analisis, jelaskan faktor yang dikendalikan dan dasar kausal pemilihannya.',
          'Diagram alur peserta dan rencana analisis yang ditetapkan sebelumnya membantu memperjelas proses. Pemeriksaan kualitas data dan analisis sensitivitas dapat menunjukkan seberapa kuat kesimpulan terhadap asumsi tertentu.',
        ],
      },
      {
        title: 'Pencegahan lebih baik daripada koreksi',
        paragraphs: [
          'Strategi desain antara lain memilih kontrol yang tepat, menggunakan prosedur perekrutan konsisten, mengukur paparan dan hasil secara valid, membutakan penilai bila memungkinkan, dan mengumpulkan informasi tentang perancu penting. Analisis statistik dapat membantu, tetapi hanya berdasarkan data dan asumsi yang tersedia.',
          'Tidak semua bias dapat dihilangkan. Peneliti perlu melaporkan keterbatasan secara spesifik dan mempertimbangkan apakah arah atau besar bias mungkin mengubah kesimpulan.',
        ],
      },
    ],
    example:
      'Dalam studi hubungan diet dan penyakit, responden yang sakit mungkin lebih teliti mengingat menu masa lalu (bias informasi), pasien rumah sakit mungkin berbeda dari populasi umum (bias seleksi), dan usia mungkin berkaitan dengan pilihan diet sekaligus risiko penyakit (perancu). Setiap masalah memerlukan pertanyaan dan strategi berbeda.',
    takeaways: [
      'Bias seleksi, bias informasi, dan perancu memiliki sumber berbeda.',
      'Koreksi statistik tidak dapat menggantikan desain dan pengukuran yang baik.',
      'Rencanakan pencegahan, dokumentasikan proses, dan laporkan keterbatasan.',
    ],
    quiz: {
      question: 'Manakah pasangan masalah dan sumber yang benar?',
      options: ['Bias informasi — alat ukur atau pencatatan tidak akurat', 'Bias seleksi — rumus pembagian salah', 'Perancu — peserta terlalu sedikit saja'],
      answer: 'Bias informasi — alat ukur atau pencatatan tidak akurat',
      explanation: 'Bias informasi berhubungan dengan pengukuran dan klasifikasi variabel. Bias seleksi berasal dari proses pemilihan, sedangkan perancu adalah faktor alternatif yang mengganggu perbandingan.',
    },
    glossary: [
      { term: 'Bias', definition: 'Kesalahan sistematis yang menggeser hasil penelitian dari nilai yang ingin diketahui.' },
      { term: 'Perancu', definition: 'Faktor yang memberi penjelasan alternatif dan mencampuradukkan hubungan paparan–hasil.' },
    ],
  },
]

type EpidemiologyTopicLessonProps = {
  topic: string
}

export default function EpidemiologyTopicLesson({ topic }: EpidemiologyTopicLessonProps) {
  const lesson = lessons.find((item) => item.topic === topic)
  const [answerState, setAnswerState] = useState<{ topic: string; answer: string } | null>(null)

  if (!lesson) return null

  const selectedAnswer = answerState?.topic === topic ? answerState.answer : null

  return (
    <article aria-labelledby="epidemiology-lesson-title" className="text-foreground">
      <header className="border-b pb-6">
        <div className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground">
          <Badge className="gap-1.5 bg-orange-100 text-[10px] font-bold tracking-wide text-orange-900" variant="secondary">
            <Sparkles size={13} /> MATERI EPIDEMIOLOGI
          </Badge>
          <span className="inline-flex items-center gap-1"><Clock3 size={14} /> 12–15 menit</span>
          <span className="inline-flex items-center gap-1"><BookOpen size={14} /> Konsep inti</span>
        </div>
        <h2 className="font-heading text-3xl font-normal leading-tight text-emerald-950 sm:text-4xl" id="epidemiology-lesson-title">
          {topic}
        </h2>
        <p className="mt-2 text-xs font-medium text-orange-800">{lesson.englishTitle}</p>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-muted-foreground">{lesson.introduction}</p>
        <nav aria-label="Bagian materi" className="mt-5 flex flex-wrap gap-2">
          <a className="rounded-full border bg-muted/50 px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:border-orange-200 hover:bg-orange-50 hover:text-orange-900" href="#epi-objectives">Tujuan pembelajaran</a>
          {lesson.sections.map((section, index) => (
            <a
              className="rounded-full border bg-muted/50 px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:border-orange-200 hover:bg-orange-50 hover:text-orange-900"
              href={`#epi-section-${index}`}
              key={section.title}
            >
              {section.title}
            </a>
          ))}
          <a className="rounded-full border bg-muted/50 px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:border-orange-200 hover:bg-orange-50 hover:text-orange-900" href="#epi-quiz">Uji pemahaman</a>
        </nav>
      </header>

      <div className="mx-auto max-w-4xl pt-2 text-sm leading-7 text-muted-foreground [&_strong]:font-semibold [&_strong]:text-foreground [&_h3]:font-heading [&_h3]:text-xl [&_h3]:font-normal [&_h3]:leading-tight [&_h3]:text-foreground">
        <section aria-labelledby="epi-objectives-title" className="py-6" id="epi-objectives">
          <div className="mb-4 flex items-start gap-3">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-orange-100 font-heading text-sm text-orange-900">01</span>
            <div>
              <span className="text-[10px] font-bold tracking-[0.12em] text-muted-foreground">MULAI DARI GAMBARAN UMUM</span>
              <h3 className="mt-1" id="epi-objectives-title">Tujuan pembelajaran</h3>
            </div>
          </div>
          <Card className="border-orange-100 bg-orange-50/40 ring-0">
            <CardContent className="p-4 sm:p-5">
              <p className="mb-3">Setelah mempelajari materi ini, Anda diharapkan mampu:</p>
              <ul className="grid gap-3 sm:grid-cols-2">
                {lesson.objectives.map((objective) => (
                  <li className="flex items-start gap-2 rounded-lg border border-orange-100 bg-white p-3" key={objective}>
                    <Check className="mt-1 size-4 shrink-0 text-orange-700" />
                    <span>{objective}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </section>

        <section aria-label="Peta konsep" className="border-t py-6">
          <div className="mb-4 flex items-center gap-3">
            <span className="flex size-9 items-center justify-center rounded-lg bg-sky-100 text-sky-800"><Target size={18} /></span>
            <div>
              <span className="text-[10px] font-bold tracking-[0.12em] text-muted-foreground">LIHAT HUBUNGAN ANTARKONSEP</span>
              <h3 className="mt-1">Peta konsep</h3>
            </div>
          </div>
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {lesson.map.map((step, index) => (
              <div className="flex items-start gap-3 rounded-xl border bg-white p-3" key={step}>
                <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-orange-100 font-mono text-[10px] font-semibold text-orange-900">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="text-sm font-medium leading-snug text-foreground">{step}</span>
              </div>
            ))}
          </div>
          {lesson.formula && (
            <div className="mt-3 rounded-xl border border-sky-200 bg-sky-50/70 p-4">
              <strong className="block text-sm text-sky-950">Rumus ringkas</strong>
              <p className="mt-1 font-mono text-xs leading-relaxed text-sky-950">{lesson.formula}</p>
            </div>
          )}
        </section>

        <aside className="my-2 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50/70 p-4 text-amber-950">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-amber-100 text-amber-800"><Lightbulb size={18} /></span>
          <div>
            <strong className="block text-sm">Analogi sederhana</strong>
            <p className="mt-1">{lesson.analogy}</p>
          </div>
        </aside>

        {lesson.sections.map((section, index) => (
          <section aria-labelledby={`epi-section-heading-${index}`} className="border-t py-6" id={`epi-section-${index}`} key={section.title}>
            <div className="mb-4 flex items-start gap-3">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-orange-100 font-heading text-sm text-orange-900">{String(index + 2).padStart(2, '0')}</span>
              <div>
                <span className="text-[10px] font-bold tracking-[0.12em] text-muted-foreground">PELAJARI KONSEP</span>
                <h3 className="mt-1" id={`epi-section-heading-${index}`}>{section.title}</h3>
              </div>
            </div>
            <Card className="ring-0">
              <CardContent className="space-y-3 p-4 sm:p-5">
                {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                {section.points && (
                  <ul className="grid gap-2 pt-1 sm:grid-cols-2">
                    {section.points.map((point) => (
                      <li className="flex items-start gap-2 rounded-lg bg-muted/50 p-3" key={point}>
                        <Sparkles className="mt-1 size-3.5 shrink-0 text-orange-700" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </CardContent>
            </Card>
          </section>
        ))}

        <section aria-labelledby="epi-example-title" className="border-t py-6">
          <div className="mb-4 flex items-start gap-3">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-sky-100 text-sky-900"><BookOpen size={16} /></span>
            <div>
              <span className="text-[10px] font-bold tracking-[0.12em] text-muted-foreground">CONTOH UNTUK BERLATIH</span>
              <h3 className="mt-1" id="epi-example-title">Hubungkan dengan situasi nyata</h3>
            </div>
          </div>
          <Card className="border-sky-100 bg-sky-50/40 ring-0">
            <CardContent className="p-4 sm:p-5">
              <p>{lesson.example}</p>
              {topic === 'Prevalensi dan Insidensi' && (
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-lg border bg-white p-3">
                    <span className="text-[10px] font-bold tracking-wide text-sky-800">PREVALENSI TITIK</span>
                    <strong className="mt-1 block font-heading text-2xl font-normal text-sky-950">4%</strong>
                    <span className="text-xs text-muted-foreground">40 dari 1.000 orang pada satu tanggal</span>
                  </div>
                  <div className="rounded-lg border bg-white p-3">
                    <span className="text-[10px] font-bold tracking-wide text-orange-800">INSIDENSI KUMULATIF</span>
                    <strong className="mt-1 block font-heading text-2xl font-normal text-orange-950">≈ 2,1%</strong>
                    <span className="text-xs text-muted-foreground">20 kasus baru dari 960 orang berisiko selama 1 tahun</span>
                  </div>
                </div>
              )}
              {topic === 'Prevalensi dan Insidensi' && (
                <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                  Angka pada kartu ini hanya contoh hitungan untuk pembelajaran, bukan statistik nyata. Penyebut dan periode kedua ukuran berbeda, jadi keduanya menjawab pertanyaan yang berbeda.
                </p>
              )}
            </CardContent>
          </Card>
        </section>

        <section aria-labelledby="epi-quiz-title" className="border-t py-6" id="epi-quiz">
          <div className="mb-4 flex items-start gap-3">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-violet-100 font-heading text-sm text-violet-900">?</span>
            <div>
              <span className="text-[10px] font-bold tracking-[0.12em] text-muted-foreground">BERHENTI SEJENAK DAN INGAT KEMBALI</span>
              <h3 className="mt-1" id="epi-quiz-title">Uji pemahaman singkat</h3>
            </div>
          </div>
          <Card className="ring-0">
            <CardContent className="p-4 sm:p-5">
              <p className="mb-4 font-medium text-foreground">{lesson.quiz.question}</p>
              <div aria-label="Pilih satu jawaban" className="flex flex-col gap-2" role="group">
                {lesson.quiz.options.map((option) => {
                  const isSelected = selectedAnswer === option
                  const isCorrect = option === lesson.quiz.answer

                  return (
                    <Button
                      aria-pressed={isSelected}
                      className={`h-auto min-h-10 justify-start whitespace-normal py-2.5 text-left ${isSelected ? isCorrect ? 'border-emerald-600 bg-emerald-50 text-emerald-900 hover:bg-emerald-100' : 'border-rose-300 bg-rose-50 text-rose-900 hover:bg-rose-100' : ''}`}
                      key={option}
                      onClick={() => setAnswerState({ topic, answer: option })}
                      variant="outline"
                    >
                      <span className="flex-1">{option}</span>
                      {isSelected && (isCorrect ? <Check /> : <RotateCcw />)}
                    </Button>
                  )
                })}
              </div>
              {selectedAnswer && (
                <div
                  aria-live="polite"
                  className={`mt-3 rounded-lg border p-3 text-sm leading-relaxed ${selectedAnswer === lesson.quiz.answer ? 'border-emerald-200 bg-emerald-50 text-emerald-900' : 'border-rose-200 bg-rose-50 text-rose-900'}`}
                >
                  {selectedAnswer === lesson.quiz.answer ? 'Benar. ' : 'Belum tepat. '}
                  {lesson.quiz.explanation}
                </div>
              )}
              {selectedAnswer && (
                <Button className="mt-2" onClick={() => setAnswerState(null)} size="sm" variant="ghost">
                  Coba lagi <ArrowRight />
                </Button>
              )}
            </CardContent>
          </Card>
        </section>

        <details className="my-4 rounded-xl border bg-white">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 [&::-webkit-details-marker]:hidden">
            <span className="inline-flex items-center gap-2 font-medium text-foreground"><BookOpen size={16} /> Istilah penting</span>
            <span className="text-xs text-muted-foreground">Buka glosarium</span>
          </summary>
          <dl className="divide-y border-t px-4 pb-2">
            {lesson.glossary.map((item) => (
              <div className="grid gap-1 py-3 sm:grid-cols-[190px_1fr]" key={item.term}>
                <dt className="font-semibold text-foreground">{item.term}</dt>
                <dd>{item.definition}</dd>
              </div>
            ))}
          </dl>
        </details>

        <aside className="my-5 flex items-start gap-3 rounded-xl border border-sky-200 bg-sky-50/70 p-4">
          <ShieldCheck className="mt-1 size-5 shrink-0 text-sky-800" />
          <p>
            <strong>Catatan interpretasi:</strong> Contoh dan angka pada materi ini digunakan untuk belajar konsep, bukan menggambarkan kondisi wilayah nyata. Kesimpulan penelitian perlu mempertimbangkan populasi, metode, kualitas data, dan ketidakpastian.
          </p>
        </aside>

        <section aria-labelledby="epi-takeaways-title" className="my-5 rounded-xl border border-orange-100 bg-orange-50/60 p-4 sm:p-5">
          <h3 className="flex items-center gap-2 text-lg" id="epi-takeaways-title"><Check className="size-5 text-orange-700" /> Poin-poin utama</h3>
          <ul className="mt-3 space-y-2">
            {lesson.takeaways.map((takeaway) => (
              <li className="flex items-start gap-2" key={takeaway}>
                <Check className="mt-1 size-4 shrink-0 text-orange-700" />
                <span>{takeaway}</span>
              </li>
            ))}
          </ul>
        </section>

        <footer className="border-t py-6">
          <h3 className="text-lg">Bacaan lanjutan</h3>
          <p className="mb-3 mt-2 text-xs leading-relaxed">Gunakan sumber berikut untuk memperdalam prinsip epidemiologi dan penerapannya.</p>
          <ul className="space-y-3 text-xs leading-relaxed">
            <li>
              <a className="font-medium text-emerald-800 underline-offset-2 hover:underline" href="https://www.cdc.gov/field-epi-manual/php/chapters/index.html" rel="noreferrer" target="_blank">
                CDC Field Epidemiology Manual
              </a>
              <span> — panduan lapangan untuk penyelidikan dan praktik epidemiologi.</span>
            </li>
            <li>
              <a className="font-medium text-emerald-800 underline-offset-2 hover:underline" href="https://www.who.int/health-topics/epidemiology" rel="noreferrer" target="_blank">
                Organisasi Kesehatan Dunia (WHO), Epidemiology
              </a>
              <span> — informasi dan konteks epidemiologi kesehatan masyarakat.</span>
            </li>
          </ul>
          <Button asChild className="mt-4 h-auto p-0 text-emerald-800" variant="link">
            <a href="#epi-objectives">Kembali ke tujuan pembelajaran <ArrowRight /></a>
          </Button>
        </footer>
      </div>
    </article>
  )
}
