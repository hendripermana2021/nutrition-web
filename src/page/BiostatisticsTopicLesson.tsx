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

type BiostatisticsSection = {
  title: string
  paragraphs: string[]
  points?: string[]
}

type BiostatisticsLesson = {
  topic: string
  englishTitle: string
  introduction: string
  objectives: string[]
  analogy: string
  map: string[]
  formula?: string
  sections: BiostatisticsSection[]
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

const lessons: BiostatisticsLesson[] = [
  {
    topic: 'Statistik Deskriptif',
    englishTitle: 'Descriptive Statistics',
    introduction:
      'Statistik deskriptif membantu merangkum data agar pola penting mudah dilihat. Ukuran seperti frekuensi, rata-rata, median, dan simpangan baku, bersama tabel serta grafik, menggambarkan data yang dikumpulkan—tetapi tidak dengan sendirinya membuktikan hubungan sebab-akibat atau mewakili populasi yang lebih luas.',
    objectives: [
      'Membedakan ringkasan pusat, sebaran, dan bentuk distribusi.',
      'Memilih tabel atau grafik yang sesuai dengan jenis data.',
      'Menjelaskan batas statistik deskriptif.',
    ],
    analogy:
      'Statistik deskriptif seperti ringkasan perjalanan: peta menunjukkan rute, jarak total, waktu, dan titik berhenti. Ringkasan itu membantu memahami perjalanan yang terjadi, tetapi tidak otomatis menjelaskan bagaimana perjalanan orang lain akan berlangsung.',
    map: ['Kenali jenis data', 'Ringkas pusat dan sebaran', 'Tampilkan pola', 'Tafsirkan dalam konteks'],
    sections: [
      {
        title: 'Mulai dari jenis data',
        paragraphs: [
          'Data kategorik menyatakan kelompok, seperti jenis kelamin, status merokok, atau kategori diagnosis. Data numerik menyatakan ukuran atau hitungan, seperti usia, tekanan darah, atau jumlah kunjungan. Skala pengukuran dan distribusi menentukan ringkasan yang masuk akal.',
          'Frekuensi dan persentase sering sesuai untuk kategori. Data numerik dapat diringkas dengan ukuran pusat dan sebaran. Data ordinal memiliki urutan tetapi jarak antar kategori belum tentu sama, sehingga perlu ditafsirkan hati-hati.',
        ],
      },
      {
        title: 'Ringkas pusat, sebaran, dan bentuk',
        paragraphs: [
          'Ukuran pusat menjelaskan nilai yang mewakili bagian tengah data, misalnya mean, median, atau modus. Ukuran sebaran menjelaskan variasi, misalnya rentang, rentang interkuartil, dan simpangan baku. Bentuk distribusi dapat memperlihatkan kemencengan, kelompok, atau nilai ekstrem.',
          'Dua kelompok dapat memiliki mean sama tetapi sebaran sangat berbeda. Karena itu, laporan hasil biasanya menyajikan lebih dari satu ringkasan yang sesuai dengan skala dan bentuk data.',
        ],
      },
      {
        title: 'Pilih tampilan yang membantu pembaca',
        paragraphs: [
          'Tabel frekuensi sesuai untuk kategori; histogram atau boxplot dapat membantu melihat distribusi numerik; grafik garis dapat menunjukkan perubahan dari waktu ke waktu. Judul, label sumbu, satuan, jumlah pengamatan, dan catatan sumber membuat grafik lebih mudah dibaca.',
          'Grafik tidak menggantikan pemeriksaan data. Sumbu yang dipotong, skala tidak konsisten, atau penggunaan persentase tanpa penyebut dapat memberi kesan yang salah.',
        ],
      },
    ],
    example:
      'Laporan kelas dapat menyajikan jumlah mahasiswa menurut program studi, median usia, serta mean dan simpangan baku nilai ujian bila distribusinya cukup sesuai. Grafik sebaran dapat menunjukkan apakah ada nilai yang jauh berbeda sebelum ringkasan ditafsirkan.',
    takeaways: [
      'Statistik deskriptif merangkum data yang diamati.',
      'Pilih ukuran berdasarkan jenis data dan distribusinya.',
      'Ringkasan dan grafik perlu disertai satuan, penyebut, dan konteks.',
    ],
    quiz: {
      question: 'Apa tujuan utama statistik deskriptif?',
      options: ['Merangkum dan menggambarkan data yang diamati', 'Membuktikan penyebab penyakit tanpa desain penelitian', 'Menghilangkan semua variasi data'],
      answer: 'Merangkum dan menggambarkan data yang diamati',
      explanation: 'Statistik deskriptif membantu menyajikan pola data; inferensi ke populasi dan klaim sebab memerlukan pertimbangan tambahan.',
    },
    glossary: [
      { term: 'Frekuensi', definition: 'Jumlah pengamatan pada suatu kategori atau nilai.' },
      { term: 'Distribusi', definition: 'Pola nilai dan frekuensi suatu variabel.' },
    ],
  },
  {
    topic: 'Rata-rata, Median, dan Modus',
    englishTitle: 'Mean, Median, Mode',
    introduction:
      'Mean, median, dan modus adalah tiga ukuran pusat data. Mean menggunakan semua nilai, median adalah nilai tengah setelah data diurutkan, sedangkan modus adalah nilai atau kategori yang paling sering muncul. Ketiganya menjawab pertanyaan berbeda dan tidak selalu menghasilkan angka yang sama.',
    objectives: [
      'Menghitung mean, median, dan modus pada contoh sederhana.',
      'Memilih ukuran pusat berdasarkan bentuk data dan nilai ekstrem.',
      'Menjelaskan mengapa mean tidak selalu mewakili “nilai tipikal”.',
    ],
    analogy:
      'Bayangkan lima orang berdiri berurutan menurut tinggi badan. Median adalah orang yang berada tepat di tengah barisan; mean adalah tinggi yang akan dimiliki semua orang jika total tinggi dibagi rata; modus adalah tinggi atau kategori yang paling sering muncul.',
    map: ['Urutkan data', 'Hitung mean', 'Temukan median', 'Cari modus dan bandingkan'],
    formula: 'Mean = jumlah seluruh nilai ÷ banyak pengamatan',
    sections: [
      {
        title: 'Mean: rata-rata aritmetika',
        paragraphs: [
          'Mean dihitung dengan menjumlahkan semua nilai lalu membaginya dengan jumlah pengamatan. Mean menggunakan informasi setiap nilai, sehingga perubahan satu nilai dapat menggesernya.',
          'Nilai ekstrem dapat menarik mean menjauh dari sebagian besar data. Karena itu, selalu periksa distribusi dan pencilan sebelum menjadikan mean sebagai ringkasan utama.',
        ],
      },
      {
        title: 'Median: nilai tengah',
        paragraphs: [
          'Urutkan data dari kecil ke besar. Jika jumlah pengamatan ganjil, median adalah nilai di posisi tengah; jika genap, median adalah rata-rata dua nilai tengah. Median relatif tahan terhadap pencilan dan sering cocok untuk data miring seperti lama rawat inap.',
        ],
      },
      {
        title: 'Modus: nilai paling sering',
        paragraphs: [
          'Modus adalah nilai yang paling sering muncul; data dapat memiliki satu modus, lebih dari satu modus, atau tidak memiliki modus tunggal. Untuk data kategorik, modus menunjukkan kategori yang paling umum, tetapi tidak menjelaskan seberapa besar perbedaan antar kategori.',
          'Mean dan median biasanya sesuai untuk data numerik; modus dapat digunakan untuk data numerik maupun kategorik. Pemilihan ukuran harus mengikuti pertanyaan, bukan kebiasaan semata.',
        ],
      },
    ],
    example:
      'Data ilustratif: 2, 4, 4, 6, 9. Mean = 25/5 = 5; median = 4; modus = 4. Mean lebih tinggi karena nilai 9 menarik rata-rata ke atas. Angka ini hanya contoh belajar, bukan data penelitian nyata.',
    takeaways: [
      'Mean memakai seluruh nilai dan sensitif terhadap pencilan.',
      'Median adalah nilai tengah dan lebih tahan terhadap distribusi miring.',
      'Modus adalah nilai/kategori yang paling sering muncul.',
    ],
    quiz: {
      question: 'Untuk data pendapatan yang sangat miring dengan beberapa nilai sangat tinggi, ukuran pusat mana yang sering lebih mewakili nilai tipikal?',
      options: ['Median', 'Mean saja tanpa melihat distribusi', 'Simpangan baku'],
      answer: 'Median',
      explanation: 'Median kurang dipengaruhi nilai ekstrem dibanding mean, sehingga sering lebih representatif untuk distribusi yang sangat miring.',
    },
    glossary: [
      { term: 'Mean', definition: 'Jumlah seluruh nilai dibagi banyaknya pengamatan.' },
      { term: 'Median', definition: 'Nilai tengah setelah data diurutkan.' },
      { term: 'Modus', definition: 'Nilai atau kategori yang paling sering muncul.' },
    ],
  },
  {
    topic: 'Simpangan Baku',
    englishTitle: 'Standard Deviation',
    introduction:
      'Simpangan baku (standard deviation/SD) menggambarkan seberapa tersebar nilai data di sekitar mean. SD besar menunjukkan variasi yang lebih lebar pada skala data tersebut; SD kecil menunjukkan nilai lebih berkumpul dekat mean. SD bukan ukuran ketidakpastian mean—itu biasanya dinyatakan dengan standard error.',
    objectives: [
      'Menjelaskan makna simpangan baku dan satuannya.',
      'Membedakan simpangan baku dari rentang dan standard error.',
      'Menafsirkan SD bersama bentuk distribusi.',
    ],
    analogy:
      'Jika mean adalah titik tengah kelompok, simpangan baku memberi gambaran seberapa rapat orang berkumpul di sekitarnya. Dua kelompok dapat memiliki titik tengah yang sama, tetapi kelompok dengan jarak antaranggota lebih beragam memiliki SD lebih besar.',
    map: ['Tentukan mean', 'Ukur jarak nilai dari mean', 'Ringkas variasi', 'Tafsirkan sesuai bentuk data'],
    formula: 'SD sampel: s = √[Σ(xᵢ − x̄)² ÷ (n − 1)]',
    sections: [
      {
        title: 'Apa yang diringkas SD?',
        paragraphs: [
          'Secara konsep, SD merangkum jarak nilai terhadap mean. Perhitungan menguadratkan deviasi agar nilai positif dan deviasi besar mendapat bobot lebih besar, menghitung rata-rata kuadrat deviasi, lalu mengambil akar kuadrat.',
          'SD memiliki satuan yang sama dengan variabel asal. Jika tekanan darah diukur dalam mmHg, SD juga dalam mmHg. Varians adalah kuadrat SD sehingga satuannya ikut dikuadratkan.',
        ],
      },
      {
        title: 'Sampel dan populasi',
        paragraphs: [
          'Untuk data sampel, rumus lazim menggunakan n−1 pada penyebut sebagai koreksi estimasi varians populasi. Untuk seluruh populasi yang memang diamati, rumus populasi menggunakan N. Perangkat lunak biasanya membedakan keduanya.',
          'Dalam distribusi yang mendekati normal, kira-kira 68% nilai berada dalam satu SD dari mean dan sekitar 95% dalam dua SD. Aturan ini bukan jaminan untuk data yang sangat miring atau memiliki pencilan.',
        ],
      },
      {
        title: 'Jangan tertukar dengan standard error',
        paragraphs: [
          'SD menggambarkan variasi antarindividu atau pengamatan. Standard error menggambarkan ketidakpastian suatu estimasi, seperti mean sampel, dari sampel ke sampel. Menambah ukuran sampel dapat mengecilkan standard error mean, tetapi tidak otomatis mengurangi variasi alami individu.',
          'Sajikan SD untuk menggambarkan sebaran data individu; gunakan SE atau interval kepercayaan untuk ketidakpastian estimasi, sesuai tujuan laporan.',
        ],
      },
    ],
    example:
      'Dua kelompok memiliki mean skor tidur 7 jam. Jika SD kelompok A adalah 0,5 jam dan kelompok B 2 jam, skor kelompok B lebih beragam. Mean yang sama tidak berarti pengalaman setiap orang sama.',
    takeaways: [
      'SD mengukur variasi nilai di sekitar mean dengan satuan variabel asal.',
      'Interpretasi SD dipengaruhi bentuk distribusi dan pencilan.',
      'SD menggambarkan sebaran data; SE menggambarkan ketidakpastian estimasi.',
    ],
    quiz: {
      question: 'Apa yang terutama digambarkan oleh simpangan baku?',
      options: ['Sebaran pengamatan di sekitar mean', 'Peluang bahwa hipotesis nol benar', 'Jumlah kasus baru per waktu'],
      answer: 'Sebaran pengamatan di sekitar mean',
      explanation: 'SD merangkum variasi pengamatan pada skala variabel, bukan ketidakpastian mean atau peluang hipotesis.',
    },
    glossary: [
      { term: 'Varians', definition: 'Rata-rata kuadrat deviasi dari mean; akar kuadratnya adalah simpangan baku.' },
      { term: 'Standard error', definition: 'Ukuran ketidakpastian suatu estimasi akibat variasi sampling.' },
    ],
  },
  {
    topic: 'Probabilitas',
    englishTitle: 'Probability',
    introduction:
      'Probabilitas menyatakan seberapa mungkin suatu kejadian terjadi, dengan nilai dari 0 sampai 1 (atau 0% sampai 100%). Dalam kesehatan, probabilitas digunakan untuk memahami risiko, hasil tes, variasi acak, dan dasar berbagai metode statistik.',
    objectives: [
      'Menafsirkan probabilitas sebagai ukuran kemungkinan.',
      'Membedakan probabilitas gabungan, bersyarat, dan kejadian independen.',
      'Memahami bahwa risiko individu tidak selalu sama dengan frekuensi populasi.',
    ],
    analogy:
      'Probabilitas seperti ramalan peluang hujan. Peluang 30% tidak berarti hujan turun tepat 30% dari satu hari; artinya, dalam kondisi sebanding dan banyak pengulangan, kejadian hujan diperkirakan terjadi pada sekitar 30% kesempatan.',
    map: ['Definisikan kejadian', 'Tentukan ruang kemungkinan', 'Hitung/estimasi peluang', 'Tafsirkan bersyarat dan independen'],
    formula: 'P(A) = peluang kejadian A  |  P(A | B) = peluang A jika B diketahui',
    sections: [
      {
        title: 'Probabilitas dasar',
        paragraphs: [
          'Probabilitas 0 berarti kejadian mustahil menurut model; probabilitas 1 berarti pasti menurut model. Probabilitas dapat diturunkan dari asumsi teoretis atau diperkirakan dari data. Estimasi dari data memiliki ketidakpastian.',
          'Pastikan kejadian dan populasi didefinisikan. “Risiko penyakit” tidak bermakna tanpa menyebut kelompok, periode, dan definisi penyakit.',
        ],
      },
      {
        title: 'Probabilitas bersyarat',
        paragraphs: [
          'P(A|B) berarti peluang A ketika informasi bahwa B terjadi sudah diketahui. Dalam diagnostik, misalnya, peluang penyakit setelah hasil tes positif bergantung pada sensitivitas, spesifisitas, serta seberapa umum penyakit pada populasi yang diperiksa.',
          'Probabilitas hasil tes positif tidak otomatis sama dengan probabilitas seseorang benar-benar memiliki penyakit. Base rate atau prevalensi awal turut memengaruhi interpretasi.',
        ],
      },
      {
        title: 'Kejadian independen dan saling eksklusif',
        paragraphs: [
          'Dua kejadian independen bila mengetahui satu kejadian tidak mengubah probabilitas kejadian lain, berdasarkan model yang digunakan. Kejadian saling eksklusif tidak dapat terjadi bersamaan dalam percobaan yang sama; dua kejadian saling eksklusif dengan peluang positif biasanya tidak independen.',
          'Asumsi independensi penting dalam banyak rumus dan model. Data berulang dari orang yang sama atau pasien dalam klinik yang sama sering tidak independen dan memerlukan pendekatan yang mempertimbangkan pengelompokan.',
        ],
      },
    ],
    example:
      'Jika 10 dari 100 peserta pada suatu kelompok mengalami efek samping selama 1 bulan, proporsi yang diamati adalah 10%. Ini menggambarkan kelompok dan periode itu; bukan jaminan bahwa risiko setiap orang tepat 10% atau bahwa angka itu berlaku pada semua populasi.',
    takeaways: [
      'Probabilitas berkisar 0–1 dan selalu merujuk pada kejadian serta kondisi tertentu.',
      'Peluang bersyarat memperbarui informasi setelah suatu kondisi diketahui.',
      'Asumsi independensi perlu diperiksa pada data kesehatan.',
    ],
    quiz: {
      question: 'Apa arti P(A | B)?',
      options: ['Peluang A ketika B diketahui terjadi', 'Peluang A dan B selalu tidak berkaitan', 'Peluang B mustahil terjadi'],
      answer: 'Peluang A ketika B diketahui terjadi',
      explanation: 'Notasi tersebut menyatakan probabilitas bersyarat, yaitu peluang A dalam kondisi B telah diketahui.',
    },
    glossary: [
      { term: 'Probabilitas bersyarat', definition: 'Peluang suatu kejadian dengan informasi atau kondisi lain diketahui.' },
      { term: 'Independensi', definition: 'Keadaan ketika mengetahui satu kejadian tidak mengubah peluang kejadian lainnya dalam model.' },
    ],
  },
  {
    topic: 'Distribusi Normal',
    englishTitle: 'Normal Distribution',
    introduction:
      'Distribusi normal adalah model kontinu berbentuk lonceng yang simetris di sekitar mean. Banyak metode statistik menggunakan asumsi normalitas pada data atau residual tertentu, tetapi tidak semua variabel kesehatan berdistribusi normal dan asumsi perlu diperiksa sesuai analisis.',
    objectives: [
      'Mengenali ciri kurva normal dan peran mean serta simpangan baku.',
      'Menggunakan skor-z untuk menyatakan posisi relatif suatu nilai.',
      'Memahami aturan 68–95–99,7 dan batas penerapannya.',
    ],
    analogy:
      'Bayangkan tinggi banyak orang dewasa dalam kelompok yang cukup serupa: sebagian besar berkumpul di sekitar tinggi tengah dan makin sedikit orang pada nilai yang sangat rendah atau tinggi. Bentuk lonceng bisa menjadi model, tetapi karakteristik nyata populasi dapat membuat distribusi berbeda.',
    map: ['Kurva simetris', 'Mean menentukan pusat', 'SD menentukan lebar', 'Skor-z menyatakan posisi relatif'],
    formula: 'z = (nilai − mean) ÷ simpangan baku',
    sections: [
      {
        title: 'Ciri distribusi normal',
        paragraphs: [
          'Distribusi normal ideal simetris dan unimodal. Mean, median, dan modusnya sama; mean menentukan pusat, sedangkan SD mengatur lebar kurva. Distribusi standar memiliki mean 0 dan SD 1.',
          'Aturan empiris menyatakan kira-kira 68% nilai berada dalam ±1 SD, 95% dalam ±2 SD, dan 99,7% dalam ±3 SD jika distribusinya normal. Angka ini perkiraan teoretis, bukan persentase yang harus cocok persis pada setiap sampel.',
        ],
      },
      {
        title: 'Skor-z dan perbandingan',
        paragraphs: [
          'Skor-z menunjukkan berapa SD suatu nilai berada di atas atau di bawah mean. Skor-z positif berarti di atas mean; negatif berarti di bawah mean. Skor ini membantu membandingkan posisi relatif pada skala yang berbeda bila asumsi dan konteks sesuai.',
          'Contoh: nilai 80 pada distribusi dengan mean 70 dan SD 5 memiliki z=(80−70)/5=2, yaitu dua SD di atas mean. Skor-z bukan persentil langsung tanpa menggunakan distribusi acuan.',
        ],
      },
      {
        title: 'Periksa asumsi, jangan hanya melihat histogram',
        paragraphs: [
          'Data waktu rawat, biaya, biomarker, dan jumlah kejadian sering miring atau memiliki batas. Pada uji parametrik, yang relevan dapat berupa distribusi residual atau perbedaan berpasangan, bukan selalu distribusi mentah seluruh variabel.',
          'Gunakan grafik seperti histogram dan Q-Q plot bersama konteks serta ukuran sampel. Pilihan transformasi atau metode alternatif perlu didasarkan pada tujuan analisis, bukan sekadar membuat data terlihat normal.',
        ],
      },
    ],
    example:
      'Jika tekanan darah pada sampel cukup mendekati normal dengan mean 120 dan SD 10 mmHg, nilai 140 mmHg berada sekitar 2 SD di atas mean sampel. Ini adalah deskripsi relatif pada contoh tersebut, bukan diagnosis klinis.',
    takeaways: [
      'Distribusi normal ideal simetris dengan pusat mean dan lebar yang ditentukan SD.',
      'Aturan 68–95–99,7 berlaku sebagai pendekatan untuk distribusi normal.',
      'Tidak semua variabel atau residual mengikuti distribusi normal.',
    ],
    quiz: {
      question: 'Pada distribusi normal, kira-kira berapa bagian data berada dalam ±1 simpangan baku dari mean?',
      options: ['68%', '95%', '100%'],
      answer: '68%',
      explanation: 'Aturan empiris normal menyatakan sekitar 68% berada dalam satu SD di atas atau di bawah mean.',
    },
    glossary: [
      { term: 'Skor-z', definition: 'Jarak suatu nilai dari mean dalam satuan simpangan baku.' },
      { term: 'Q-Q plot', definition: 'Grafik untuk membandingkan kuantil data dengan kuantil distribusi acuan, sering digunakan memeriksa normalitas.' },
    ],
  },
  {
    topic: 'Distribusi Sampling',
    englishTitle: 'Sampling Distribution',
    introduction:
      'Distribusi sampling adalah distribusi suatu statistik—misalnya mean atau proporsi—yang akan terbentuk jika pengambilan sampel diulang berkali-kali dengan cara yang sama. Distribusi ini menjelaskan mengapa statistik dari sampel berubah-ubah dan menjadi dasar standard error serta interval kepercayaan.',
    objectives: [
      'Membedakan distribusi data individu dari distribusi sampling statistik.',
      'Menjelaskan pengaruh ukuran sampel pada variasi statistik.',
      'Memahami peran Teorema Limit Pusat secara dasar.',
    ],
    analogy:
      'Bayangkan mengambil banyak sendok sup dari panci yang sama. Tiap sendok mungkin memiliki rasa sedikit berbeda, tetapi rata-rata rasa dari banyak pengambilan akan membentuk pola. Distribusi rata-rata antar-sampel itulah distribusi sampling—bukan distribusi rasa tiap tetes sup.',
    map: ['Populasi', 'Ambil sampel berulang', 'Hitung statistik tiap sampel', 'Bentuk distribusi statistik'],
    sections: [
      {
        title: 'Tiga distribusi yang perlu dibedakan',
        paragraphs: [
          'Distribusi populasi adalah pola nilai seluruh populasi. Distribusi sampel adalah nilai individu dalam satu sampel yang terkumpul. Distribusi sampling adalah pola statistik—misalnya mean—dari banyak sampel yang mungkin diambil dari populasi.',
          'Ketiganya menjawab pertanyaan berbeda. Histogram usia pada peserta menunjukkan distribusi sampel; distribusi mean dari pengambilan berulang menjelaskan ketidakpastian mean sampel.',
        ],
      },
      {
        title: 'Teorema Limit Pusat',
        paragraphs: [
          'Dalam kondisi tertentu, distribusi sampling mean menjadi mendekati normal saat ukuran sampel bertambah, meskipun distribusi populasi tidak normal. Kecepatan pendekatan bergantung pada bentuk populasi, pencilan, independensi, dan desain sampling.',
          'Teorema ini tidak menyatakan data mentah otomatis normal ketika n besar. Ia menjelaskan perilaku statistik sampling, dengan asumsi yang perlu dipertimbangkan.',
        ],
      },
      {
        title: 'Ukuran sampel dan ketidakpastian',
        paragraphs: [
          'Untuk sampel acak independen, distribusi sampling mean berpusat pada mean populasi dan standard error mean biasanya σ/√n. Ketika n meningkat, variasi antar-mean sampel mengecil, sehingga estimasi lebih presisi.',
          'Bias seleksi, kesalahan pengukuran, atau desain klaster tidak otomatis menghilang karena ukuran sampel membesar. Presisi yang tinggi tidak menjamin estimasi tidak bias.',
        ],
      },
    ],
    example:
      'Ambil banyak sampel acak berukuran sama dari satu populasi, lalu hitung mean tiap sampel. Mean sampel akan berbeda sedikit, tetapi kumpulan mean itu membentuk distribusi sampling. Inilah dasar memahami mengapa interval kepercayaan berubah antar penelitian.',
    takeaways: [
      'Distribusi sampling adalah distribusi statistik dari sampel berulang, bukan data individu.',
      'Teorema Limit Pusat membahas bentuk distribusi sampling dalam kondisi tertentu.',
      'Sampel lebih besar biasanya memperkecil variasi sampling, bukan otomatis bias.',
    ],
    quiz: {
      question: 'Distribusi sampling mean menggambarkan...',
      options: ['Pola mean dari banyak sampel yang mungkin', 'Pola seluruh nilai individu di satu sampel saja', 'Pola kesalahan pencatatan saja'],
      answer: 'Pola mean dari banyak sampel yang mungkin',
      explanation: 'Distribusi sampling adalah distribusi statistik yang diperoleh dari pengambilan sampel berulang dengan prosedur yang sama.',
    },
    glossary: [
      { term: 'Distribusi sampling', definition: 'Distribusi statistik dari semua sampel berulang yang mungkin diambil dengan prosedur tertentu.' },
      { term: 'Teorema Limit Pusat', definition: 'Hasil teoretis tentang pendekatan distribusi sampling statistik tertentu ke distribusi normal dalam kondisi tertentu.' },
    ],
  },
  {
    topic: 'Standard Error (Kesalahan Baku)',
    englishTitle: 'Standard Error',
    introduction:
      'Standard error (SE) atau kesalahan baku mengukur seberapa bervariasi suatu estimasi sampel—seperti mean—dari sampel ke sampel. SE lebih kecil umumnya menunjukkan estimasi lebih presisi dalam kerangka sampling yang digunakan. SE bukan simpangan baku individu.',
    objectives: [
      'Membedakan standard error dan simpangan baku.',
      'Menghubungkan SE dengan ukuran sampel dan presisi estimasi.',
      'Memahami asumsi dasar rumus standard error.',
    ],
    analogy:
      'Simpangan baku menggambarkan variasi tinggi orang dalam satu kelompok. Standard error menggambarkan seberapa jauh rata-rata tinggi dari berbagai sampel mungkin berbeda. Yang satu tentang variasi individu; yang lain tentang kestabilan rata-rata sampel.',
    map: ['Tentukan estimasi', 'Hitung variasi sampling', 'Pertimbangkan ukuran sampel', 'Gunakan untuk interval/uji'],
    formula: 'SE(mean) = s ÷ √n  |  SE(proporsi) ≈ √[p̂(1 − p̂) ÷ n]',
    sections: [
      {
        title: 'SE untuk mean dan proporsi',
        paragraphs: [
          'Untuk mean dari pengamatan independen, SE diperkirakan dengan simpangan baku sampel dibagi akar ukuran sampel. Untuk proporsi, pendekatan sederhana adalah akar dari p̂(1−p̂)/n. Desain sampling kompleks memerlukan estimasi varians yang memperhitungkan bobot atau klaster.',
          'Karena n berada di akar, menggandakan n tidak membagi SE menjadi setengah. Untuk mengurangi SE menjadi kira-kira setengah, ukuran sampel umumnya perlu meningkat sekitar empat kali, dengan asumsi lain tetap.',
        ],
      },
      {
        title: 'SE, SD, dan ukuran presisi',
        paragraphs: [
          'SD merangkum sebaran pengamatan; SE merangkum variasi sampling dari estimasi. Jika sampel makin besar, SD populasi dapat tetap sama sedangkan SE mean biasanya mengecil.',
          'SE digunakan dalam menghitung interval kepercayaan dan statistik uji. Membaca mean ± SE sebagai rentang tempat sebagian besar individu berada adalah keliru; untuk itu gunakan ringkasan sebaran seperti mean ± SD bila sesuai.',
        ],
      },
      {
        title: 'Apa yang tidak diperbaiki oleh SE?',
        paragraphs: [
          'SE terutama menggambarkan ketidakpastian acak di bawah asumsi model dan desain. SE kecil tidak menjamin data bebas bias, instrumen valid, atau sampel mewakili populasi.',
          'Laporan sebaiknya menyebutkan metode estimasi SE, terutama pada survei berbobot, data berulang, atau pengelompokan. Metode sederhana dapat meremehkan ketidakpastian bila struktur data diabaikan.',
        ],
      },
    ],
    example:
      'Jika SD skor adalah 10 dan n=100, SE mean sederhana adalah 10/√100=1. Jika n meningkat menjadi 400 dan SD tetap 10, SE menjadi 10/20=0,5. Contoh ini mengasumsikan pengamatan independen dan sampling sederhana.',
    takeaways: [
      'SE menyatakan ketidakpastian estimasi akibat variasi sampling.',
      'SE mean sederhana = SD/√n pada asumsi pengamatan independen.',
      'SE kecil tidak menghilangkan bias atau kesalahan pengukuran.',
    ],
    quiz: {
      question: 'Apa perbedaan utama SD dan SE?',
      options: ['SD menggambarkan sebaran individu; SE ketidakpastian estimasi', 'SD dan SE selalu sama', 'SE menggambarkan variasi individu dan SD peluang hipotesis'],
      answer: 'SD menggambarkan sebaran individu; SE ketidakpastian estimasi',
      explanation: 'SD merangkum variasi data, sedangkan SE mengukur variasi sampling dari suatu estimasi seperti mean.',
    },
    glossary: [
      { term: 'Standard error', definition: 'Ukuran variasi sampling atau ketidakpastian suatu estimasi.' },
      { term: 'Presisi', definition: 'Tingkat ketepatan atau sempitnya ketidakpastian estimasi; bukan jaminan bebas bias.' },
    ],
  },
  {
    topic: 'Interval Kepercayaan',
    englishTitle: 'Confidence Intervals',
    introduction:
      'Interval kepercayaan menyajikan estimasi titik bersama rentang nilai yang kompatibel dengan data dan metode statistik pada tingkat kepercayaan tertentu. Interval menunjukkan presisi dan ketidakpastian, sehingga biasanya lebih informatif daripada hanya melaporkan satu angka atau nilai-p.',
    objectives: [
      'Menafsirkan interval kepercayaan secara tepat.',
      'Menjelaskan faktor yang membuat interval lebih lebar atau sempit.',
      'Membedakan interval kepercayaan dari rentang data individu.',
    ],
    analogy:
      'Estimasi titik seperti menebak lokasi harta karun pada peta; interval kepercayaan menggambarkan zona ketidakpastian menurut metode dan data. Zona yang lebih sempit berarti estimasi lebih presisi, tetapi peta tetap dapat meleset bila ada bias atau asumsi salah.',
    map: ['Estimasi titik', 'Standard error', 'Tingkat kepercayaan', 'Tafsir rentang dan relevansi'],
    formula: 'Bentuk umum: estimasi ± nilai kritis × standard error',
    sections: [
      {
        title: 'Apa makna interval 95%?',
        paragraphs: [
          'Dalam penafsiran frekuentis, jika prosedur pengambilan sampel dan perhitungan yang sama diulang berkali-kali, sekitar 95% interval yang dibentuk dengan prosedur tersebut akan mencakup parameter tetap yang sebenarnya—dengan asumsi model terpenuhi.',
          'Setelah satu interval dihitung, penafsiran klasik tidak menyatakan ada probabilitas 95% bahwa parameter tetap berada di interval khusus itu. Untuk interpretasi probabilistik parameter setelah data diamati, diperlukan kerangka Bayesian dan asumsi prior.',
        ],
      },
      {
        title: 'Apa yang memengaruhi lebar interval?',
        paragraphs: [
          'Interval biasanya lebih lebar jika data lebih bervariasi atau tingkat kepercayaan lebih tinggi, dan lebih sempit jika ukuran sampel bertambah. Desain, distribusi, metode analisis, serta data hilang juga memengaruhi lebar dan validitas.',
          'Interval sempit menunjukkan presisi, bukan otomatis kebenaran. Bias sistematis dapat menghasilkan interval sempit yang tetap berpusat jauh dari nilai sebenarnya.',
        ],
      },
      {
        title: 'Makna statistik dan makna praktis',
        paragraphs: [
          'Periksa apakah interval mencakup nilai acuan yang relevan—misalnya selisih nol atau rasio satu—sesuai ukuran efek. Namun, jangan berhenti di sana: nilai efek yang mungkin masih kompatibel dengan data dapat memiliki arti klinis yang berbeda.',
          'Interval kepercayaan tidak mengukur semua ketidakpastian, seperti bias, kesalahan definisi, atau keterterapan ke populasi lain. Sajikan estimasi, satuan, populasi, dan metode secara jelas.',
        ],
      },
    ],
    example:
      'Misalkan selisih rerata tekanan darah antara dua kelompok diperkirakan 4 mmHg dengan interval kepercayaan 95% dari 1 sampai 7 mmHg. Data kompatibel dengan berbagai selisih positif dalam rentang itu menurut metode yang digunakan; relevansi klinis perlu ditafsirkan terpisah.',
    takeaways: [
      'Interval kepercayaan menyampaikan estimasi sekaligus presisi.',
      'Interval 95% adalah sifat prosedur berulang dalam kerangka frekuentis.',
      'Interval sempit tidak menghapus bias; nilai praktis tetap perlu dinilai.',
    ],
    quiz: {
      question: 'Apa penafsiran frekuentis yang tepat untuk interval kepercayaan 95%?',
      options: ['Sekitar 95% interval dari pengulangan prosedur yang sama akan mencakup parameter tetap', 'Ada peluang 95% parameter berubah-ubah berada pada interval yang sudah dihitung', '95% peserta memiliki nilai di dalam interval mean'],
      answer: 'Sekitar 95% interval dari pengulangan prosedur yang sama akan mencakup parameter tetap',
      explanation: 'Tingkat kepercayaan merujuk pada cakupan jangka panjang prosedur, bukan proporsi peserta atau probabilitas parameter tetap setelah interval tertentu diamati.',
    },
    glossary: [
      { term: 'Estimasi titik', definition: 'Satu nilai sampel yang digunakan untuk memperkirakan parameter populasi.' },
      { term: 'Interval kepercayaan', definition: 'Rentang estimasi yang dibentuk dengan prosedur dan tingkat cakupan tertentu.' },
    ],
  },
  {
    topic: 'Uji Hipotesis',
    englishTitle: 'Hypothesis Testing',
    introduction:
      'Uji hipotesis adalah prosedur untuk menilai seberapa cocok data dengan hipotesis nol di bawah asumsi tertentu. Hasil uji perlu dibaca bersama ukuran efek, interval kepercayaan, kualitas desain, dan konteks—bukan sebagai stempel “benar” atau “salah”.',
    objectives: [
      'Mengenali hipotesis nol, alternatif, dan tingkat signifikansi.',
      'Memahami kesalahan tipe I, tipe II, dan daya.',
      'Menafsirkan hasil uji bersama estimasi dan ketidakpastian.',
    ],
    analogy:
      'Uji hipotesis seperti alarm asap. Alarm yang berbunyi tidak membuktikan pasti ada kebakaran; ia menunjukkan data cukup tidak biasa di bawah kondisi “tidak ada api” sehingga perlu diperiksa. Alarm yang tidak berbunyi juga tidak membuktikan kebakaran mustahil terjadi.',
    map: ['Nyatakan H₀ dan Ha', 'Tetapkan analisis/alpha', 'Hitung statistik uji', 'Tafsirkan bukti dan efek'],
    sections: [
      {
        title: 'Hipotesis dan statistik uji',
        paragraphs: [
          'Hipotesis nol (H₀) menyatakan nilai acuan atau tidak ada perbedaan pada parameter; hipotesis alternatif (Ha) menyatakan perbedaan atau hubungan yang dinilai. Statistik uji merangkum jarak hasil data dari apa yang diharapkan di bawah H₀ relatif terhadap variasi sampling.',
          'Tingkat signifikansi alpha, misalnya 0,05, adalah batas keputusan yang ditetapkan sebelumnya untuk kesalahan tipe I dalam kerangka uji tertentu. Alpha bukan peluang bahwa H₀ benar.',
        ],
      },
      {
        title: 'Kesalahan tipe I, tipe II, dan daya',
        paragraphs: [
          'Kesalahan tipe I terjadi saat H₀ ditolak padahal benar; kesalahan tipe II terjadi saat H₀ tidak ditolak padahal alternatif tertentu benar. Daya adalah peluang mendeteksi efek yang ditetapkan bila efek itu benar ada, menurut asumsi perhitungan.',
          'Keputusan dipengaruhi ukuran sampel, variasi, besar efek, kualitas pengukuran, dan alpha. Mengubah alpha setelah melihat hasil atau melakukan banyak uji tanpa rencana dapat meningkatkan peluang temuan positif kebetulan.',
        ],
      },
      {
        title: 'Keputusan bukan ukuran pentingnya efek',
        paragraphs: [
          '“Tidak menolak H₀” bukan bukti bahwa dua kelompok identik. Bisa jadi estimasi tidak presisi. Untuk menilai apakah perbedaan yang bermakna dapat dikesampingkan, diperlukan desain dan pendekatan seperti uji ekuivalensi atau noninferioritas dengan batas yang ditetapkan sebelumnya.',
          'Laporkan estimasi efek, interval kepercayaan, nilai-p bila relevan, dan makna praktis. Kesimpulan juga perlu mengakui bias, asumsi, serta keterbatasan studi.',
        ],
      },
    ],
    example:
      'Sebuah uji membandingkan skor sebelum dan sesudah program. H₀ menyatakan tidak ada perubahan rerata; Ha menyatakan ada perubahan. Jika hasil tidak signifikan, tim tetap melihat selisih yang diperkirakan dan intervalnya untuk menilai apakah data cukup presisi.',
    takeaways: [
      'Uji hipotesis menilai kompatibilitas data dengan H₀ di bawah asumsi.',
      'Alpha, daya, dan kesalahan tipe I/II adalah konsep berbeda.',
      'Keputusan uji tidak menggantikan ukuran efek dan interval kepercayaan.',
    ],
    quiz: {
      question: 'Apa arti “tidak menolak hipotesis nol” yang paling tepat?',
      options: ['Data belum memberi bukti cukup untuk menolaknya; bukan bukti pasti bahwa efek nol', 'Hipotesis nol terbukti benar', 'Semua kelompok pasti identik'],
      answer: 'Data belum memberi bukti cukup untuk menolaknya; bukan bukti pasti bahwa efek nol',
      explanation: 'Hasil tidak signifikan dapat mencerminkan tidak adanya efek atau ketidakpastian yang besar; estimasi dan interval perlu dinilai.',
    },
    glossary: [
      { term: 'Alpha', definition: 'Tingkat signifikansi yang ditetapkan sebagai batas kesalahan tipe I dalam prosedur uji.' },
      { term: 'Daya', definition: 'Peluang mendeteksi efek tertentu jika efek tersebut benar ada menurut asumsi.' },
    ],
  },
  {
    topic: 'Nilai-p',
    englishTitle: 'p-values',
    introduction:
      'Nilai-p adalah probabilitas memperoleh data yang sama ekstremnya atau lebih ekstrem daripada yang diamati, jika hipotesis nol dan asumsi model benar. Nilai-p bukan peluang hipotesis nol benar, bukan ukuran besar efek, dan tidak menunjukkan apakah hasil penting bagi pasien atau masyarakat.',
    objectives: [
      'Menyebutkan definisi nilai-p dengan tepat.',
      'Menghindari beberapa salah tafsir yang umum.',
      'Membaca nilai-p bersama ukuran efek, interval, dan desain.',
    ],
    analogy:
      'Nilai-p seperti menilai seberapa mengejutkan hasil undian jika semua kupon benar-benar memiliki peluang sama. Hasil yang mengejutkan membuat kita meninjau asumsi, tetapi tidak sendirinya menunjukkan penyebab kejutan atau seberapa besar dampaknya.',
    map: ['Anggap H₀ dan model benar', 'Bandingkan data dengan hasil ekstrem', 'Nilai kompatibilitas', 'Kaji ukuran efek dan konteks'],
    sections: [
      {
        title: 'Definisi yang tepat',
        paragraphs: [
          'Nilai-p dihitung dengan mengasumsikan H₀ serta model statistik tertentu. Nilai kecil berarti data yang diamati—atau yang lebih ekstrem—relatif tidak sering muncul di bawah asumsi itu. Ia mengukur kompatibilitas data dengan model nol, bukan probabilitas bahwa hipotesis ilmiah benar.',
          'Nilai-p dipengaruhi besar efek, ukuran sampel, variasi, dan asumsi. Efek kecil dapat menghasilkan nilai-p kecil pada sampel sangat besar; efek yang cukup besar dapat menghasilkan nilai-p besar pada sampel kecil dan tidak presisi.',
        ],
      },
      {
        title: 'Salah tafsir yang perlu dihindari',
        paragraphs: [
          'p=0,03 bukan berarti peluang H₀ benar adalah 3%, bukan berarti peluang hasil terjadi “karena kebetulan” adalah 3%, dan bukan berarti efek penting. p>0,05 juga tidak membuktikan tidak ada hubungan.',
          'Ambang 0,05 bukan garis pemisah alamiah antara kebenaran dan kesalahan. Nilai tepat, ukuran efek, interval kepercayaan, rencana analisis, dan bukti lain perlu dipertimbangkan.',
        ],
      },
      {
        title: 'Banyak pengujian dan pelaporan',
        paragraphs: [
          'Melakukan banyak uji meningkatkan peluang menemukan setidaknya satu hasil kecil secara kebetulan. Tetapkan hasil primer, rencana analisis, dan pendekatan koreksi bila banyak perbandingan memang diperlukan.',
          'Laporkan analisis yang direncanakan dan eksploratif secara berbeda. Jangan hanya menyajikan hasil yang melewati ambang; seleksi pelaporan membuat bukti tampak lebih kuat daripada kenyataannya.',
        ],
      },
    ],
    example:
      'Jika p=0,03 untuk suatu perbandingan, artinya—dengan H₀ dan asumsi uji benar—hasil setidaknya seekstrem yang diamati memiliki peluang 3% menurut model. Untuk memahami arti temuan, tetap periksa besarnya selisih dan interval kepercayaan.',
    takeaways: [
      'Nilai-p mengukur kompatibilitas data dengan H₀ dan asumsi model.',
      'Nilai-p bukan peluang H₀ benar atau ukuran besar efek.',
      'Laporkan bersama estimasi, interval, rencana analisis, dan konteks.',
    ],
    quiz: {
      question: 'Jika p=0,03, pernyataan mana yang benar?',
      options: ['Dengan H₀ dan asumsi model benar, peluang hasil setidaknya seekstrem ini adalah 3%', 'H₀ memiliki peluang 3% untuk benar', 'Efeknya pasti besar dan penting'],
      answer: 'Dengan H₀ dan asumsi model benar, peluang hasil setidaknya seekstrem ini adalah 3%',
      explanation: 'Nilai-p didefinisikan dengan H₀ dan model sebagai asumsi; ia bukan probabilitas H₀ atau ukuran efek.',
    },
    glossary: [
      { term: 'Nilai-p', definition: 'Peluang mendapatkan hasil setidaknya seekstrem data yang diamati jika H₀ dan asumsi model benar.' },
      { term: 'Signifikansi statistik', definition: 'Label keputusan berdasarkan aturan uji yang ditetapkan; tidak sama dengan pentingnya klinis.' },
    ],
  },
  {
    topic: 'Uji-t',
    englishTitle: 't-test',
    introduction:
      'Uji-t adalah keluarga metode parametrik untuk menilai perbedaan mean, dengan ketidakpastian diperkirakan dari data. Jenisnya harus sesuai rancangan: satu sampel, dua kelompok independen, atau pengukuran berpasangan. Hasil sebaiknya disertai selisih mean dan interval kepercayaan.',
    objectives: [
      'Membedakan uji-t satu sampel, independen, dan berpasangan.',
      'Memahami asumsi dan pilihan Welch.',
      'Menafsirkan selisih mean, bukan hanya nilai-p.',
    ],
    analogy:
      'Uji-t seperti membandingkan dua tim dengan memperhatikan bukan hanya skor rata-rata, tetapi juga keragaman skor dan jumlah pemain. Selisih yang sama lebih meyakinkan jika pengukuran stabil dan data cukup, daripada jika variasinya sangat lebar.',
    map: ['Tentukan struktur kelompok', 'Pilih jenis uji-t', 'Periksa asumsi', 'Laporkan selisih dan interval'],
    formula: 'Statistik t secara umum = (estimasi selisih − nilai H₀) ÷ standard error selisih',
    sections: [
      {
        title: 'Pilih jenis uji yang tepat',
        paragraphs: [
          'Uji-t satu sampel membandingkan mean satu kelompok dengan nilai acuan. Uji-t dua sampel independen membandingkan kelompok berbeda orang. Uji-t berpasangan menganalisis perbedaan dalam pasangan terkait, misalnya pengukuran sebelum dan sesudah pada orang yang sama.',
          'Untuk dua kelompok independen, uji-t Welch tidak mengasumsikan varians kedua kelompok sama dan sering menjadi pilihan yang wajar. Uji-t Student dengan varians gabungan memerlukan asumsi tambahan.',
        ],
      },
      {
        title: 'Asumsi dan pemeriksaan',
        paragraphs: [
          'Outcome harus numerik; pengamatan antarunit harus independen untuk uji sederhana; distribusi atau residual/perbedaan sebaiknya tidak terlalu menyimpang dari kondisi yang diperlukan, terutama pada sampel kecil. Pencilan dapat sangat memengaruhi mean dan hasil.',
          'Pada uji berpasangan, yang dianalisis adalah selisih dalam pasangan. Data berulang yang lebih kompleks mungkin membutuhkan model lain. Jika distribusi sangat miring atau skala ordinal, pertimbangkan pendekatan alternatif yang sesuai pertanyaan.',
        ],
      },
      {
        title: 'Laporkan makna hasil',
        paragraphs: [
          'Laporkan mean tiap kelompok, selisih mean, interval kepercayaan, dan metode uji. Nilai-p saja tidak menunjukkan besar perbedaan atau apakah perbedaan bermakna secara praktis.',
          'Periksa satuan dan arah pengurangan. “Kelompok A minus B” memberi tanda selisih yang berbeda dari “B minus A”; jelaskan arah agar pembaca tidak salah menafsirkan.',
        ],
      },
    ],
    example:
      'Untuk menguji perubahan tekanan darah sebelum dan sesudah konseling pada peserta yang sama, hitung selisih tiap orang dan gunakan pendekatan berpasangan. Menganggap dua pengukuran sebagai kelompok independen akan mengabaikan hubungan dalam individu.',
    takeaways: [
      'Jenis uji-t mengikuti struktur data: satu sampel, independen, atau berpasangan.',
      'Welch tidak memerlukan asumsi varians sama pada dua kelompok independen.',
      'Sajikan selisih mean dan interval kepercayaan beserta nilai-p.',
    ],
    quiz: {
      question: 'Pengukuran tekanan darah sebelum dan sesudah pada orang yang sama biasanya memerlukan...',
      options: ['Uji-t berpasangan', 'Uji-t dua sampel independen', 'Uji chi-kuadrat'],
      answer: 'Uji-t berpasangan',
      explanation: 'Dua pengukuran berasal dari peserta yang sama, sehingga analisis mempertimbangkan pasangan atau selisih dalam individu.',
    },
    glossary: [
      { term: 'Uji-t berpasangan', definition: 'Uji mean untuk dua pengukuran yang terhubung, seperti sebelum-sesudah pada orang yang sama.' },
      { term: 'Uji-t Welch', definition: 'Uji-t dua kelompok independen yang tidak mensyaratkan varians populasi sama.' },
    ],
  },
  {
    topic: 'ANOVA',
    englishTitle: 'ANOVA',
    introduction:
      'ANOVA (analysis of variance) menilai apakah terdapat bukti perbedaan mean di antara beberapa kelompok. Uji F membandingkan variasi antar-kelompok dengan variasi dalam kelompok. Hasil signifikan menunjukkan setidaknya ada perbedaan, tetapi tidak langsung memberi tahu pasangan kelompok mana yang berbeda.',
    objectives: [
      'Menjelaskan tujuan ANOVA dan makna statistik F.',
      'Memahami asumsi umum dan alternatif saat asumsi terganggu.',
      'Mengetahui mengapa analisis lanjutan perlu direncanakan.',
    ],
    analogy:
      'Bayangkan tiga kelas dengan nilai yang bervariasi. ANOVA menilai apakah jarak rata-rata antar kelas cukup besar dibanding variasi nilai di dalam tiap kelas. Jika uji keseluruhan memberi sinyal, kita masih perlu pemeriksaan lanjutan untuk mengetahui kelas mana yang berbeda.',
    map: ['Bandingkan beberapa mean', 'Uji variasi antar/dalam', 'Nilai uji F', 'Lakukan perbandingan lanjutan bila sesuai'],
    formula: 'F = variasi antar-kelompok ÷ variasi dalam-kelompok (dalam bentuk mean square)',
    sections: [
      {
        title: 'Apa yang dijawab ANOVA?',
        paragraphs: [
          'ANOVA satu arah membandingkan mean outcome numerik pada tiga atau lebih kelompok independen menurut satu faktor. Model lain dapat memasukkan beberapa faktor, interaksi, pengukuran berulang, atau kovariat sesuai rancangan.',
          'Hipotesis nol global menyatakan semua mean kelompok sama. Statistik F yang besar relatif terhadap variasi dalam kelompok menunjukkan data kurang sesuai dengan hipotesis tersebut, di bawah asumsi model.',
        ],
      },
      {
        title: 'Asumsi dan alternatif',
        paragraphs: [
          'Asumsi umum meliputi independensi pengamatan, residual yang cukup sesuai dengan model, dan homogenitas varians untuk ANOVA klasik. Desain berpasangan atau berulang memerlukan bentuk ANOVA/model yang sesuai.',
          'Jika varians berbeda, ANOVA Welch dapat dipertimbangkan untuk desain satu arah independen. Jika data ordinal atau sangat menyimpang, metode alternatif mungkin lebih cocok. Pemeriksaan grafik dan desain lebih penting daripada sekadar menjalankan uji otomatis.',
        ],
      },
      {
        title: 'Uji lanjutan dan ukuran efek',
        paragraphs: [
          'Hasil global yang signifikan tidak menunjukkan pasangan mana berbeda. Perbandingan post hoc atau kontras terencana digunakan sesuai pertanyaan dengan pengendalian pengujian berganda bila diperlukan.',
          'Laporkan mean dan sebaran tiap kelompok, interval atau ukuran efek seperti eta-squared/omega-squared yang sesuai, serta metode lanjutan. Jangan menyimpulkan bahwa semua kelompok berbeda hanya dari satu F signifikan.',
        ],
      },
    ],
    example:
      'Peneliti membandingkan rerata skor tidur pada tiga jenis jadwal kerja. ANOVA menguji hipotesis bahwa ketiga mean sama. Jika hasil menunjukkan perbedaan, perbandingan lanjutan yang direncanakan membantu menilai jadwal mana yang berbeda.',
    takeaways: [
      'ANOVA menguji perbedaan mean global pada beberapa kelompok.',
      'F signifikan berarti setidaknya satu mean berbeda, bukan semua pasangan.',
      'Periksa desain/asumsi dan gunakan perbandingan lanjutan yang sesuai.',
    ],
    quiz: {
      question: 'Jika ANOVA global signifikan untuk empat kelompok, kesimpulan yang tepat adalah...',
      options: ['Setidaknya ada satu perbedaan mean; pasangan spesifik perlu dianalisis', 'Semua empat kelompok pasti berbeda satu sama lain', 'Tidak ada kelompok yang berbeda'],
      answer: 'Setidaknya ada satu perbedaan mean; pasangan spesifik perlu dianalisis',
      explanation: 'Uji F global tidak menentukan pasangan mana berbeda; diperlukan kontras atau uji post hoc yang sesuai.',
    },
    glossary: [
      { term: 'Statistik F', definition: 'Rasio variasi antar-kelompok terhadap variasi dalam-kelompok sesuai model ANOVA.' },
      { term: 'Post hoc', definition: 'Analisis lanjutan untuk membandingkan kelompok setelah atau sebagai bagian dari uji global.' },
    ],
  },
  {
    topic: 'Uji Chi-kuadrat',
    englishTitle: 'Chi-square',
    introduction:
      'Uji chi-kuadrat (χ²) membandingkan frekuensi kategorik yang diamati dengan frekuensi yang diharapkan menurut hipotesis tertentu. Uji ini dapat menilai asosiasi dua variabel kategorik atau kesesuaian distribusi dengan proporsi acuan.',
    objectives: [
      'Membedakan uji independensi dan uji kesesuaian.',
      'Memahami frekuensi harapan dan struktur tabel kontingensi.',
      'Memilih alternatif saat data jarang atau asumsi tidak terpenuhi.',
    ],
    analogy:
      'Bayangkan menyusun balok ke beberapa kotak warna. Uji chi-kuadrat menilai apakah jumlah balok pada tiap kotak jauh berbeda dari jumlah yang diharapkan jika pola tertentu—misalnya tidak ada hubungan—berlaku.',
    map: ['Susun tabel frekuensi', 'Hitung frekuensi harapan', 'Bandingkan observasi dan harapan', 'Tafsirkan asosiasi dan ukuran efek'],
    formula: 'χ² = Σ (frekuensi teramati − frekuensi harapan)² ÷ frekuensi harapan',
    sections: [
      {
        title: 'Dua penggunaan umum',
        paragraphs: [
          'Uji independensi menilai apakah dua variabel kategorik berasosiasi dalam tabel kontingensi. Uji kesesuaian membandingkan satu distribusi kategori dengan proporsi yang telah ditentukan.',
          'Uji ini bekerja pada hitungan/frekuensi, bukan langsung pada persentase. Tabel perlu disusun sehingga setiap unit berkontribusi pada kategori yang sesuai dan pengamatan independen menurut desain sederhana.',
        ],
      },
      {
        title: 'Frekuensi harapan dan sel kecil',
        paragraphs: [
          'Frekuensi harapan dihitung di bawah hipotesis nol. Pendekatan chi-kuadrat mengandalkan aproksimasi yang dapat kurang baik bila frekuensi harapan sangat kecil atau tabel jarang.',
          'Untuk tabel 2×2 dengan data kecil, uji eksak Fisher sering dipertimbangkan. Penggabungan kategori harus beralasan substantif, bukan semata-mata agar p-value berubah.',
        ],
      },
      {
        title: 'Asosiasi bukan ukuran dampak lengkap',
        paragraphs: [
          'Hasil uji menunjukkan bukti terhadap independensi, bukan besar atau arah asosiasi secara lengkap. Sajikan proporsi per kelompok, ukuran efek seperti phi atau Cramér’s V, dan interval bila tersedia.',
          'Desain penelitian tetap menentukan interpretasi. Asosiasi dalam survei potong lintang tidak dengan sendirinya membuktikan sebab-akibat.',
        ],
      },
    ],
    example:
      'Peneliti membuat tabel status merokok (ya/tidak) menurut kelompok usia dan menggunakan uji chi-kuadrat untuk menilai apakah distribusi status merokok berbeda antar kelompok. Ia juga melaporkan frekuensi, persentase, dan ukuran efek.',
    takeaways: [
      'Chi-kuadrat digunakan untuk frekuensi kategori, termasuk asosiasi dalam tabel.',
      'Periksa frekuensi harapan; data jarang mungkin memerlukan metode eksak.',
      'Laporkan pola/ukuran efek, bukan hanya nilai-p.',
    ],
    quiz: {
      question: 'Uji chi-kuadrat umumnya diterapkan pada...',
      options: ['Frekuensi dalam kategori', 'Mean dua variabel kontinu', 'Waktu sampai kejadian tanpa kategori'],
      answer: 'Frekuensi dalam kategori',
      explanation: 'Statistik chi-kuadrat membandingkan frekuensi teramati dan frekuensi harapan pada kategori.',
    },
    glossary: [
      { term: 'Tabel kontingensi', definition: 'Tabel frekuensi yang menyilangkan kategori dari dua atau lebih variabel.' },
      { term: 'Frekuensi harapan', definition: 'Jumlah yang diperkirakan pada sel tabel jika hipotesis nol berlaku.' },
    ],
  },
  {
    topic: 'Korelasi',
    englishTitle: 'Correlation',
    introduction:
      'Korelasi mengukur arah dan kekuatan pola hubungan antara dua variabel. Korelasi Pearson merangkum hubungan linear untuk variabel numerik; korelasi Spearman menggunakan peringkat dan menilai hubungan monoton. Korelasi tidak membuktikan sebab-akibat.',
    objectives: [
      'Menafsirkan arah dan kekuatan koefisien korelasi.',
      'Membedakan Pearson dan Spearman secara dasar.',
      'Mengenali dampak pencilan, pola nonlinier, dan rentang data.',
    ],
    analogy:
      'Korelasi seperti melihat apakah dua orang cenderung bergerak searah saat berjalan. Jika satu bertambah dan yang lain juga cenderung bertambah, hubungannya positif; bila satu naik dan yang lain turun, negatif. Namun kita belum tahu siapa yang memimpin atau apakah ada faktor ketiga.',
    map: ['Plotkan pasangan nilai', 'Periksa bentuk hubungan', 'Pilih koefisien', 'Tafsirkan tanpa klaim sebab'],
    formula: 'Koefisien Pearson r berada antara −1 dan +1',
    sections: [
      {
        title: 'Arah dan kekuatan hubungan',
        paragraphs: [
          'Koefisien korelasi Pearson r berkisar dari −1 sampai +1. Tanda positif menunjukkan kecenderungan bergerak searah; tanda negatif berlawanan arah; nilai dekat nol berarti tidak ada hubungan linear kuat yang terukur, tetapi hubungan nonlinier masih mungkin ada.',
          'Besarnya r tidak memiliki batas universal untuk disebut “kuat” atau “lemah”; konteks bidang dan kualitas data penting. Korelasi juga tidak menunjukkan bahwa perubahan satu variabel menyebabkan perubahan yang lain.',
        ],
      },
      {
        title: 'Pearson atau Spearman?',
        paragraphs: [
          'Pearson merangkum hubungan linear dan sensitif terhadap pencilan. Spearman menghitung korelasi pada peringkat dan dapat sesuai untuk data ordinal atau hubungan monoton yang tidak harus linear.',
          'Buat scatterplot terlebih dahulu. Koefisien tunggal dapat menyembunyikan kurva, klaster, atau pencilan yang mendominasi pola.',
        ],
      },
      {
        title: 'Batas interpretasi',
        paragraphs: [
          'Korelasi dipengaruhi rentang nilai, kesalahan pengukuran, pencilan, dan karakteristik sampel. Korelasi yang rendah pada rentang terbatas tidak berarti tidak ada hubungan pada populasi dengan rentang lebih luas.',
          'Hubungan dapat muncul karena sebab langsung, arah terbalik, perancu, seleksi, atau kebetulan. Untuk pertanyaan prediksi atau kausal, metode dan asumsi tambahan diperlukan.',
        ],
      },
    ],
    example:
      'Jam belajar dan nilai ujian dapat berkorelasi positif pada satu kelompok. Ini tidak membuktikan bahwa menambah jam selalu menyebabkan nilai meningkat; pengetahuan awal, kualitas belajar, dan dukungan lain bisa memengaruhi keduanya.',
    takeaways: [
      'Korelasi mengukur pola hubungan, terutama hubungan linear pada Pearson.',
      'Plot data sebelum menafsirkan koefisien.',
      'Korelasi tidak menyatakan arah sebab dan dapat dipengaruhi perancu.',
    ],
    quiz: {
      question: 'Apa yang ditunjukkan korelasi Pearson r = −0,8 secara umum?',
      options: ['Hubungan linear negatif yang kuat dalam data, bukan bukti sebab', 'Tidak ada hubungan sama sekali', 'Satu variabel pasti menyebabkan yang lain'],
      answer: 'Hubungan linear negatif yang kuat dalam data, bukan bukti sebab',
      explanation: 'Tanda negatif menunjukkan arah berlawanan dan magnitudo 0,8 menunjukkan hubungan linear cukup kuat pada data, tetapi bukan kausalitas.',
    },
    glossary: [
      { term: 'Korelasi Pearson', definition: 'Ukuran arah dan kekuatan hubungan linear antara dua variabel numerik.' },
      { term: 'Korelasi Spearman', definition: 'Ukuran asosiasi berbasis peringkat yang menilai pola monoton.' },
    ],
  },
  {
    topic: 'Regresi Linear',
    englishTitle: 'Linear Regression',
    introduction:
      'Regresi linear memodelkan hubungan antara outcome numerik dan satu atau lebih prediktor. Model memperkirakan perubahan rerata outcome yang berkaitan dengan perubahan prediktor, dengan asumsi tertentu. Koefisien regresi menjelaskan hubungan dalam model, bukan otomatis efek kausal.',
    objectives: [
      'Membaca intersep dan koefisien slope.',
      'Memahami asumsi dasar dan pemeriksaan residual.',
      'Menafsirkan hasil dalam satuan dan rentang data yang sesuai.',
    ],
    analogy:
      'Regresi linear seperti menarik garis terbaik di antara titik-titik pada grafik. Garis merangkum pola rata-rata, tetapi titik tetap tersebar di sekitarnya. Garis yang cocok pada data tidak menjamin prediksi tepat bagi setiap orang atau berlaku jauh di luar rentang pengamatan.',
    map: ['Tentukan outcome numerik', 'Pilih prediktor', 'Estimasi garis/model', 'Periksa residual dan interpretasi'],
    formula: 'Model sederhana: Y = β₀ + β₁X + ε',
    sections: [
      {
        title: 'Memahami persamaan dan koefisien',
        paragraphs: [
          'Y adalah outcome numerik, X prediktor, β₀ intersep, β₁ slope, dan ε komponen variasi yang tidak dijelaskan model. Slope menyatakan perubahan rerata Y yang diperkirakan untuk kenaikan satu unit X dalam model sederhana.',
          'Pada regresi dengan beberapa prediktor, koefisien menunjukkan hubungan bersyarat pada prediktor lain dalam model. Interpretasi tergantung skala, pengodean, dan apakah hubungan cukup linear.',
        ],
      },
      {
        title: 'Asumsi dan residual',
        paragraphs: [
          'Pemeriksaan umum mencakup bentuk hubungan yang sesuai, independensi kesalahan sesuai desain, varians residual yang relatif konstan untuk inferensi biasa, tidak adanya pencilan sangat berpengaruh, dan normalitas residual untuk inferensi tertentu terutama pada sampel kecil.',
          'Residual adalah selisih antara nilai yang diamati dan diprediksi. Plot residual membantu menemukan pola yang menunjukkan bentuk model kurang sesuai, heteroskedastisitas, atau observasi berpengaruh.',
        ],
      },
      {
        title: 'Prediksi, penyesuaian, dan batas',
        paragraphs: [
          'Regresi dapat digunakan untuk deskripsi, prediksi, atau estimasi asosiasi; tujuannya harus jelas. Prediksi di luar rentang data (ekstrapolasi) berisiko karena pola dapat berubah.',
          'Memasukkan kovariat tidak otomatis menghilangkan perancu atau menjamin sebab-akibat. Laporkan koefisien dengan interval kepercayaan, satuan, kualitas kecocokan, dan batas model.',
        ],
      },
    ],
    example:
      'Jika model memperkirakan slope −1,2 mmHg per kenaikan satu unit skor aktivitas, artinya dalam model terdapat penurunan rerata tekanan darah 1,2 mmHg per unit skor, dengan prediktor lain tetap bila ada. Ini bukan jaminan efek sebab-akibat.',
    takeaways: [
      'Regresi linear memodelkan outcome numerik dan koefisiennya memiliki satuan.',
      'Periksa bentuk hubungan dan residual, bukan hanya nilai-p.',
      'Asosiasi teradjust tidak otomatis berarti kausal; hindari ekstrapolasi.',
    ],
    quiz: {
      question: 'Dalam regresi linear sederhana, apa arti slope β₁?',
      options: ['Perubahan rerata Y yang diperkirakan untuk kenaikan satu unit X', 'Persentase peserta yang mengalami hasil', 'Peluang hipotesis nol benar'],
      answer: 'Perubahan rerata Y yang diperkirakan untuk kenaikan satu unit X',
      explanation: 'Slope menyatakan perubahan rerata outcome numerik per satu unit prediktor dalam model.',
    },
    glossary: [
      { term: 'Slope/koefisien', definition: 'Perubahan outcome yang diperkirakan untuk perubahan satu unit prediktor dalam model.' },
      { term: 'Residual', definition: 'Selisih antara nilai outcome yang diamati dan nilai yang diprediksi model.' },
    ],
  },
  {
    topic: 'Regresi Logistik',
    englishTitle: 'Logistic Regression',
    introduction:
      'Regresi logistik digunakan ketika outcome bersifat biner, misalnya terjadi/tidak terjadi. Model menghubungkan prediktor dengan log-odds outcome; eksponensial koefisien sering ditafsirkan sebagai odds ratio bersyarat pada prediktor lain dalam model.',
    objectives: [
      'Menjelaskan kapan regresi logistik digunakan.',
      'Menafsirkan koefisien dan odds ratio dengan hati-hati.',
      'Mengenali asumsi, ukuran sampel, dan evaluasi model.',
    ],
    analogy:
      'Regresi logistik seperti mengatur penggeser peluang dari 0 sampai 1. Prediktor menggeser peluang outcome, tetapi model bekerja pada skala log-odds agar prediksi tetap berada di rentang probabilitas yang mungkin.',
    map: ['Outcome biner', 'Modelkan log-odds', 'Ubah koefisien menjadi OR', 'Nilai probabilitas dan kecocokan'],
    formula: 'log[p/(1 − p)] = β₀ + β₁X₁ + … + βₖXₖ',
    sections: [
      {
        title: 'Dari probabilitas ke log-odds',
        paragraphs: [
          'Probabilitas p berada antara 0 dan 1. Odds adalah p/(1−p), sedangkan logit adalah log dari odds. Regresi logistik memodelkan logit sebagai kombinasi linear prediktor, kemudian mengubah hasilnya kembali menjadi probabilitas.',
          'Koefisien β menyatakan perubahan log-odds per unit prediktor. Eksponensialnya, exp(β), adalah odds ratio untuk kenaikan satu unit prediktor, dengan prediktor lain tetap dalam model.',
        ],
      },
      {
        title: 'Odds ratio bukan risk ratio',
        paragraphs: [
          'Odds ratio membandingkan odds, bukan probabilitas atau risiko secara langsung. Bila outcome umum, OR dapat tampak lebih jauh dari 1 daripada risk ratio. Untuk outcome langka, OR dapat mendekati risk ratio dalam kondisi tertentu.',
          'Karena itu, komunikasikan hasil dalam bahasa yang tidak menyamakan odds dan risiko. Prediksi probabilitas atau perbedaan risiko dapat lebih mudah dipahami, tetapi memerlukan perhitungan dan asumsi yang tepat.',
        ],
      },
      {
        title: 'Kecocokan dan keterbatasan',
        paragraphs: [
          'Model membutuhkan definisi outcome yang jelas, pengamatan independen sesuai rancangan, hubungan logit yang sesuai untuk prediktor kontinu, serta jumlah informasi yang memadai. Pemisahan sempurna, data jarang, multikolinearitas, dan overfitting dapat membuat estimasi tidak stabil.',
          'Evaluasi model dapat mencakup kalibrasi, diskriminasi, pemeriksaan observasi berpengaruh, dan validasi pada data lain. Akurasi tinggi pada data pelatihan tidak selalu berarti model berguna di populasi baru.',
        ],
      },
    ],
    example:
      'Jika exp(β)=1,5 untuk satu kenaikan unit skor, odds outcome diperkirakan 1,5 kali pada kenaikan itu, dengan variabel lain tetap. Itu bukan berarti probabilitas bertambah 50 poin persentase; perubahan probabilitas bergantung pada probabilitas awal.',
    takeaways: [
      'Regresi logistik digunakan untuk outcome biner dan memodelkan log-odds.',
      'exp(β) menghasilkan odds ratio, bukan langsung risk ratio atau perubahan persen probabilitas.',
      'Periksa kestabilan, kalibrasi, dan keterterapan model.',
    ],
    quiz: {
      question: 'Dalam regresi logistik, exp(β) biasanya ditafsirkan sebagai...',
      options: ['Odds ratio untuk perubahan satu unit prediktor', 'Selisih mean outcome kontinu', 'Simpangan baku outcome'],
      answer: 'Odds ratio untuk perubahan satu unit prediktor',
      explanation: 'Eksponensial koefisien logistik memberikan odds ratio bersyarat pada variabel lain dalam model.',
    },
    glossary: [
      { term: 'Odds', definition: 'Rasio probabilitas kejadian terhadap probabilitas tidak terjadinya kejadian.' },
      { term: 'Kalibrasi', definition: 'Kesesuaian antara probabilitas yang diprediksi model dan frekuensi yang diamati.' },
    ],
  },
  {
    topic: 'Analisis Multivariabel',
    englishTitle: 'Multivariable Analysis',
    introduction:
      'Analisis multivariabel memodelkan satu outcome dengan beberapa prediktor sekaligus. Tujuannya dapat berupa penyesuaian perancu, peningkatan prediksi, atau pemahaman hubungan bersyarat. Istilah ini berbeda dari analisis multivariat yang secara teknis sering merujuk pada beberapa outcome yang dianalisis bersama.',
    objectives: [
      'Memahami arti model dengan beberapa prediktor.',
      'Menafsirkan koefisien teradjust sesuai model.',
      'Mengenali risiko overfitting, kolinearitas, dan penyesuaian yang keliru.',
    ],
    analogy:
      'Menilai nilai ujian dari jam belajar sambil mempertimbangkan pengetahuan awal seperti melihat beberapa pengatur suara sekaligus. Model mencoba memisahkan hubungan tiap prediktor dengan hasil, tetapi hasilnya bergantung pada variabel yang diukur dan cara model disusun.',
    map: ['Tentukan tujuan estimasi', 'Pilih prediktor dengan alasan', 'Bangun dan periksa model', 'Tafsirkan koefisien teradjust'],
    sections: [
      {
        title: 'Apa arti “teradjust”?',
        paragraphs: [
          'Koefisien teradjust menggambarkan hubungan suatu prediktor dengan outcome setelah mengondisikan prediktor lain yang dimasukkan ke model. Ini adalah hubungan bersyarat pada spesifikasi model, bukan otomatis efek kausal.',
          'Interpretasi kausal membutuhkan asumsi, pengukuran perancu yang memadai, urutan waktu, dan rancangan yang sesuai. Menambah banyak variabel tidak menjamin bias berkurang.',
        ],
      },
      {
        title: 'Pilih variabel secara substantif',
        paragraphs: [
          'Pemilihan prediktor sebaiknya mengikuti pertanyaan dan pengetahuan bidang. Variabel mediator atau collider yang disesuaikan tanpa pertimbangan dapat mengubah estimasi atau membuka bias. Hindari memilih variabel hanya berdasarkan p-value pada analisis awal.',
          'Bedakan tujuan penjelasan dan prediksi. Model prediksi dapat menekankan kinerja pada data baru; model estimasi efek memerlukan strategi pengendalian perancu yang direncanakan.',
        ],
      },
      {
        title: 'Kecukupan data dan diagnostik',
        paragraphs: [
          'Terlalu banyak parameter dibanding informasi data dapat menyebabkan overfitting dan estimasi tidak stabil. Kolinearitas membuat koefisien sulit dipisahkan; data hilang, bentuk hubungan yang salah, dan observasi berpengaruh juga perlu diperiksa.',
          'Laporkan variabel yang dimasukkan dan alasan, jumlah sampel/kejadian, penanganan data hilang, pemeriksaan model, serta validasi bila tujuan prediksi. Transparansi memungkinkan pembaca menilai hasil.',
        ],
      },
    ],
    example:
      'Model hubungan aktivitas fisik dengan tekanan darah dapat memasukkan usia dan faktor lain yang telah ditentukan sebelumnya. Koefisien aktivitas menggambarkan asosiasi bersyarat pada variabel dalam model; belum tentu merupakan efek kausal karena perancu yang tidak diukur masih mungkin ada.',
    takeaways: [
      'Multivariabel berarti satu outcome dianalisis dengan beberapa prediktor.',
      'Koefisien teradjust bergantung pada variabel dan bentuk model.',
      'Pemilihan kovariat, ukuran data, kolinearitas, dan diagnostik harus direncanakan.',
    ],
    quiz: {
      question: 'Apa arti koefisien teradjust dalam model multivariabel?',
      options: ['Asosiasi bersyarat pada prediktor lain yang ada dalam model', 'Bukti otomatis bahwa prediktor menyebabkan outcome', 'Nilai yang tidak dipengaruhi spesifikasi model'],
      answer: 'Asosiasi bersyarat pada prediktor lain yang ada dalam model',
      explanation: 'Koefisien teradjust ditafsirkan sesuai prediktor yang dimasukkan dan asumsi model; ia tidak otomatis membuktikan kausalitas.',
    },
    glossary: [
      { term: 'Multivariabel', definition: 'Analisis satu outcome dengan beberapa variabel prediktor.' },
      { term: 'Multivariat', definition: 'Istilah yang sering digunakan untuk analisis beberapa outcome secara bersama.' },
    ],
  },
  {
    topic: 'Membandingkan Dua Kelompok',
    englishTitle: 'Comparing Two Groups',
    introduction:
      'Membandingkan dua kelompok dimulai dengan menentukan jenis outcome, hubungan antar peserta, dan pertanyaan yang ingin dijawab. Kelompok dapat independen atau berpasangan; outcome dapat berupa numerik, kategorik, ordinal, atau waktu-ke-kejadian. Tidak ada satu uji yang tepat untuk semua situasi.',
    objectives: [
      'Membedakan dua kelompok independen dan berpasangan.',
      'Memilih ukuran perbandingan berdasarkan jenis outcome.',
      'Melaporkan besar perbedaan dan ketidakpastiannya.',
    ],
    analogy:
      'Sebelum membandingkan dua tim, pastikan apakah anggotanya orang berbeda atau pasangan orang yang sama sebelum dan sesudah latihan. Cara menghitung perbedaan bergantung pada hubungan antaranggota dan jenis skor yang dibandingkan.',
    map: ['Tentukan outcome', 'Tentukan independen/berpasangan', 'Pilih estimasi dan metode', 'Laporkan efek dan interval'],
    sections: [
      {
        title: 'Kenali struktur kelompok',
        paragraphs: [
          'Kelompok independen terdiri dari orang berbeda yang tidak dipasangkan secara alami. Data berpasangan muncul dari pengukuran berulang pada orang yang sama atau pasangan yang dicocokkan. Mengabaikan pasangan dapat membuang informasi atau menghasilkan estimasi ketidakpastian yang salah.',
          'Tentukan unit analisis dan apakah ada pengelompokan tambahan, misalnya pasien dalam klinik. Desain dan proses pengumpulan data menentukan metode, bukan hanya bentuk tabel akhir.',
        ],
      },
      {
        title: 'Sesuaikan metode dengan outcome',
        paragraphs: [
          'Outcome numerik dapat dibandingkan menggunakan selisih mean atau median sesuai distribusi dan tujuan. Outcome kategorik dapat dibandingkan dengan selisih proporsi, rasio risiko, odds ratio, atau uji yang sesuai tabel. Data ordinal dan waktu-ke-kejadian memerlukan ukuran serta metode tersendiri.',
          'Uji-t, uji chi-kuadrat, metode nonparametrik, atau model regresi menjawab pertanyaan berbeda dan memiliki asumsi. Pilih metode berdasarkan estimand, desain, dan sifat data.',
        ],
      },
      {
        title: 'Laporkan ukuran efek, bukan hanya uji',
        paragraphs: [
          'Sajikan ukuran tiap kelompok, perbedaan atau rasio, interval kepercayaan, dan jumlah peserta yang dianalisis. Nilai-p saja tidak menunjukkan seberapa besar atau relevan perbedaan.',
          'Periksa apakah data hilang atau kehilangan tindak lanjut berbeda antarkelompok. Perbandingan yang tampak sederhana dapat bias bila proses pemilihan atau pengukuran berbeda.',
        ],
      },
    ],
    example:
      'Untuk membandingkan tekanan darah pada kelompok terapi A dan B yang berisi orang berbeda, gunakan pendekatan dua kelompok independen. Jika tekanan darah diukur pada pasien yang sama sebelum dan sesudah terapi, gunakan analisis berpasangan atau model berulang.',
    takeaways: [
      'Tentukan apakah kelompok independen atau berpasangan sebelum memilih uji.',
      'Jenis outcome dan desain menentukan ukuran efek serta metode.',
      'Laporkan perbedaan, interval, ukuran kelompok, dan data hilang.',
    ],
    quiz: {
      question: 'Apa yang paling penting ditentukan sebelum memilih uji perbandingan dua kelompok?',
      options: ['Jenis outcome dan apakah pengamatan independen atau berpasangan', 'Warna grafik yang akan dipakai', 'Apakah nilai-p yang diinginkan lebih kecil dari 0,05'],
      answer: 'Jenis outcome dan apakah pengamatan independen atau berpasangan',
      explanation: 'Struktur data dan jenis outcome menentukan estimasi serta metode yang sesuai.',
    },
    glossary: [
      { term: 'Kelompok independen', definition: 'Kelompok peserta berbeda tanpa pasangan pengukuran yang terkait.' },
      { term: 'Data berpasangan', definition: 'Pengamatan yang terhubung, seperti pengukuran pada orang yang sama atau pasangan yang dicocokkan.' },
    ],
  },
  {
    topic: 'Asosiasi Antarvariabel Kategorik',
    englishTitle: 'Association Between Categorical Variables',
    introduction:
      'Asosiasi antarvariabel kategorik dinilai dengan membandingkan distribusi frekuensi atau proporsi kategori. Tabel kontingensi membantu menyusun data, sedangkan uji statistik dan ukuran efek merangkum bukti serta besar asosiasi. Interpretasi bergantung pada desain dan penyebut yang digunakan.',
    objectives: [
      'Menyusun tabel kontingensi dan membaca persentase dengan penyebut yang tepat.',
      'Memilih uji dan ukuran asosiasi sesuai desain.',
      'Membedakan bukti asosiasi dari sebab-akibat.',
    ],
    analogy:
      'Tabel kontingensi seperti papan skor dengan baris dan kolom. Kita membandingkan apakah komposisi kategori berubah dari satu kelompok ke kelompok lain. Papan skor menunjukkan pola, tetapi belum menjelaskan mengapa pola itu muncul.',
    map: ['Tentukan kategori', 'Buat tabel silang', 'Pilih uji dan ukuran efek', 'Tafsirkan menurut desain'],
    sections: [
      {
        title: 'Membaca tabel silang',
        paragraphs: [
          'Setiap sel berisi hitungan untuk kombinasi kategori dua variabel. Persentase baris menjawab komposisi kategori outcome dalam tiap baris; persentase kolom menjawab komposisi baris dalam tiap kolom. Pilihan penyebut harus sesuai pertanyaan.',
          'Tampilkan hitungan bersama persentase agar pembaca melihat ukuran kelompok. Persentase tanpa jumlah dapat menyembunyikan sel kecil atau ketidakstabilan.',
        ],
      },
      {
        title: 'Pilih uji dan ukuran yang tepat',
        paragraphs: [
          'Uji chi-kuadrat sering digunakan untuk menilai independensi bila frekuensi harapan memadai. Uji Fisher dapat sesuai untuk tabel 2×2 dengan data jarang. Untuk kohort, selisih risiko atau rasio risiko mungkin dapat dihitung; studi kasus-kontrol lazim menggunakan odds ratio.',
          'Ukuran seperti phi atau Cramér’s V merangkum kekuatan asosiasi tabel, tetapi tidak menggantikan interpretasi substantif. Pilihan ukuran bergantung pada desain sampling dan tujuan.',
        ],
      },
      {
        title: 'Desain menentukan makna',
        paragraphs: [
          'Pada studi potong lintang, perbandingan menunjukkan prevalensi atau asosiasi pada periode yang diukur. Pada kohort, urutan waktu dan insidensi dapat dinilai; pada kasus-kontrol, pemilihan kasus dan kontrol memengaruhi ukuran yang dapat diperkirakan.',
          'Asosiasi dapat dipengaruhi perancu, bias seleksi, salah klasifikasi, atau pengelompokan. Uji statistik tidak memperbaiki desain yang tidak sesuai.',
        ],
      },
    ],
    example:
      'Tabel status vaksinasi (lengkap/tidak lengkap) menurut kejadian infeksi dapat disajikan dengan hitungan dan persentase pada setiap kelompok. Rasio atau selisih yang dihitung perlu sesuai apakah data berasal dari kohort, survei, atau kasus-kontrol.',
    takeaways: [
      'Tabel kontingensi merangkum kombinasi kategori dan perlu penyebut yang jelas.',
      'Uji chi-kuadrat atau Fisher dipilih sesuai ukuran sel dan asumsi.',
      'Ukuran efek dan desain menentukan interpretasi; asosiasi bukan otomatis sebab.',
    ],
    quiz: {
      question: 'Mengapa persentase pada tabel kategorik harus menyebutkan atau memperjelas penyebutnya?',
      options: ['Agar pembaca tahu kelompok dasar yang dibandingkan', 'Karena hitungan mentah tidak boleh dilaporkan', 'Agar otomatis membuktikan kausalitas'],
      answer: 'Agar pembaca tahu kelompok dasar yang dibandingkan',
      explanation: 'Persentase baris dan kolom menjawab pertanyaan berbeda; penyebut yang jelas mencegah salah baca.',
    },
    glossary: [
      { term: 'Tabel kontingensi', definition: 'Tabel yang menyajikan frekuensi kombinasi kategori dari beberapa variabel.' },
      { term: 'Cramér’s V', definition: 'Ukuran kekuatan asosiasi antara variabel kategorik dalam tabel kontingensi.' },
    ],
  },
  {
    topic: 'Korelasi dan Regresi Linear',
    englishTitle: 'Correlation and Linear Regression',
    introduction:
      'Korelasi dan regresi linear sama-sama mempelajari hubungan numerik, tetapi tujuan dan penafsirannya berbeda. Korelasi merangkum arah serta kekuatan hubungan linear secara simetris; regresi menetapkan outcome dan prediktor untuk memperkirakan perubahan outcome atau membuat prediksi.',
    objectives: [
      'Membedakan korelasi dari regresi linear.',
      'Memilih pendekatan sesuai tujuan analisis.',
      'Menghindari interpretasi kausal atau prediksi di luar data.',
    ],
    analogy:
      'Korelasi seperti menilai apakah dua penari bergerak bersama; tidak ada yang ditetapkan sebagai pemimpin. Regresi seperti memilih satu penari sebagai acuan untuk memperkirakan gerak yang lain. Pilihan arah ini bergantung pada pertanyaan, bukan bukti bahwa penari pertama menyebabkan gerak kedua.',
    map: ['Plot pasangan data', 'Tentukan tujuan', 'Korelasi: hubungan simetris', 'Regresi: outcome dan prediktor'],
    formula: 'Korelasi: r merangkum hubungan linear  |  Regresi: Y = β₀ + β₁X + ε',
    sections: [
      {
        title: 'Korelasi merangkum hubungan simetris',
        paragraphs: [
          'Koefisien korelasi tidak menetapkan variabel sebagai outcome atau prediktor; menukar X dan Y menghasilkan korelasi yang sama. Korelasi terutama merangkum pola linear dan sensitif terhadap pencilan serta rentang data.',
          'Korelasi tidak memberikan persamaan prediksi dalam satuan outcome dan tidak mengendalikan kovariat. Scatterplot tetap penting untuk melihat bentuk dan kelompok data.',
        ],
      },
      {
        title: 'Regresi menetapkan outcome dan prediktor',
        paragraphs: [
          'Regresi linear memilih outcome Y dan prediktor X. Slope menyatakan perubahan rerata Y per satu unit X dalam model. Bila satuan atau peran variabel dibalik, koefisien regresi berubah.',
          'Model dapat memasukkan beberapa prediktor, menghasilkan prediksi dan asosiasi teradjust. Kegunaan ini bergantung pada asumsi, kualitas model, dan tujuan; prediksi bukan otomatis penjelasan kausal.',
        ],
      },
      {
        title: 'Pilih metode menurut pertanyaan',
        paragraphs: [
          'Jika ingin merangkum seberapa kuat dua ukuran bergerak bersama, korelasi mungkin cukup. Jika ingin memperkirakan outcome dari prediktor, menyesuaikan faktor lain, atau membuat prediksi, regresi lebih sesuai.',
          'Keduanya dapat memberi kesan hubungan kuat karena perancu, bias, atau pencilan. Hindari ekstrapolasi di luar rentang data dan jelaskan batas interpretasi.',
        ],
      },
    ],
    example:
      'Untuk menggambarkan hubungan tinggi dan berat, korelasi merangkum arah/kekuatan hubungan tanpa menetapkan salah satu sebagai outcome. Jika tujuan memprediksi berat dari tinggi, regresi menetapkan berat sebagai Y dan tinggi sebagai X; model itu tidak membuktikan tinggi menyebabkan berat.',
    takeaways: [
      'Korelasi adalah ringkasan simetris; regresi menetapkan outcome dan prediktor.',
      'Regresi memberi koefisien dalam satuan outcome dan dapat digunakan untuk prediksi.',
      'Kedua metode tidak otomatis membuktikan sebab-akibat.',
    ],
    quiz: {
      question: 'Apa perbedaan utama korelasi dan regresi linear?',
      options: ['Regresi menetapkan outcome dan prediktor; korelasi merangkum hubungan secara simetris', 'Korelasi selalu membuktikan sebab; regresi tidak', 'Keduanya selalu menghasilkan koefisien yang sama'],
      answer: 'Regresi menetapkan outcome dan prediktor; korelasi merangkum hubungan secara simetris',
      explanation: 'Korelasi merangkum hubungan tanpa arah outcome-prediktor, sedangkan regresi membangun model dengan peran variabel yang ditentukan.',
    },
    glossary: [
      { term: 'Korelasi', definition: 'Ukuran arah dan kekuatan hubungan antara dua variabel, umumnya hubungan linear pada Pearson.' },
      { term: 'Regresi linear', definition: 'Model untuk outcome numerik yang menghubungkan nilai harapan outcome dengan satu atau lebih prediktor.' },
    ],
  },
]

type BiostatisticsTopicLessonProps = {
  topic: string
}

export default function BiostatisticsTopicLesson({ topic }: BiostatisticsTopicLessonProps) {
  const lesson = lessons.find((item) => item.topic === topic)
  const [answerState, setAnswerState] = useState<{ topic: string; answer: string } | null>(null)

  if (!lesson) return null

  const selectedAnswer = answerState?.topic === topic ? answerState.answer : null

  return (
    <article aria-labelledby="biostatistics-lesson-title" className="text-foreground">
      <header className="border-b pb-6">
        <div className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground">
          <Badge className="gap-1.5 bg-sky-100 text-[10px] font-bold tracking-wide text-sky-900" variant="secondary">
            <Sparkles size={13} /> MATERI BIOSTATISTIK
          </Badge>
          <span className="inline-flex items-center gap-1"><Clock3 size={14} /> 12–15 menit</span>
          <span className="inline-flex items-center gap-1"><BookOpen size={14} /> Konsep inti</span>
        </div>
        <h2 className="font-heading text-3xl font-normal leading-tight text-emerald-950 sm:text-4xl" id="biostatistics-lesson-title">
          {topic}
        </h2>
        <p className="mt-2 text-xs font-medium text-sky-800">{lesson.englishTitle}</p>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-muted-foreground">{lesson.introduction}</p>
        <nav aria-label="Bagian materi" className="mt-5 flex flex-wrap gap-2">
          <a className="rounded-full border bg-muted/50 px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:border-sky-200 hover:bg-sky-50 hover:text-sky-900" href="#biostatistics-objectives">Tujuan pembelajaran</a>
          {lesson.sections.map((section, index) => (
            <a
              className="rounded-full border bg-muted/50 px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:border-sky-200 hover:bg-sky-50 hover:text-sky-900"
              href={`#biostatistics-section-${index}`}
              key={section.title}
            >
              {section.title}
            </a>
          ))}
          <a className="rounded-full border bg-muted/50 px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:border-sky-200 hover:bg-sky-50 hover:text-sky-900" href="#biostatistics-quiz">Uji pemahaman</a>
        </nav>
      </header>

      <div className="mx-auto max-w-4xl pt-2 text-sm leading-7 text-muted-foreground [&_strong]:font-semibold [&_strong]:text-foreground [&_h3]:font-heading [&_h3]:text-xl [&_h3]:font-normal [&_h3]:leading-tight [&_h3]:text-foreground">
        <section aria-labelledby="biostatistics-objectives-title" className="py-6" id="biostatistics-objectives">
          <div className="mb-4 flex items-start gap-3">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-sky-100 font-heading text-sm text-sky-900">01</span>
            <div>
              <span className="text-[10px] font-bold tracking-[0.12em] text-muted-foreground">MULAI DARI GAMBARAN UMUM</span>
              <h3 className="mt-1" id="biostatistics-objectives-title">Tujuan pembelajaran</h3>
            </div>
          </div>
          <Card className="border-sky-100 bg-sky-50/40 ring-0">
            <CardContent className="p-4 sm:p-5">
              <p className="mb-3">Setelah mempelajari materi ini, Anda diharapkan mampu:</p>
              <ul className="grid gap-3 sm:grid-cols-2">
                {lesson.objectives.map((objective) => (
                  <li className="flex items-start gap-2 rounded-lg border border-sky-100 bg-white p-3" key={objective}>
                    <Check className="mt-1 size-4 shrink-0 text-sky-700" />
                    <span>{objective}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </section>

        <section aria-label="Peta konsep" className="border-t py-6">
          <div className="mb-4 flex items-center gap-3">
            <span className="flex size-9 items-center justify-center rounded-lg bg-violet-100 text-violet-800"><Target size={18} /></span>
            <div>
              <span className="text-[10px] font-bold tracking-[0.12em] text-muted-foreground">LIHAT HUBUNGAN ANTARKONSEP</span>
              <h3 className="mt-1">Peta konsep</h3>
            </div>
          </div>
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {lesson.map.map((step, index) => (
              <div className="flex items-start gap-3 rounded-xl border bg-white p-3" key={step}>
                <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-sky-100 font-mono text-[10px] font-semibold text-sky-900">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="text-sm font-medium leading-snug text-foreground">{step}</span>
              </div>
            ))}
          </div>
          {lesson.formula && (
            <div className="mt-3 rounded-xl border border-sky-200 bg-sky-50/70 p-4">
              <strong className="block text-sm text-sky-950">Rumus ringkas</strong>
              <p className="mt-1 overflow-x-auto font-mono text-xs leading-relaxed text-sky-950">{lesson.formula}</p>
            </div>
          )}
          {topic === 'Rata-rata, Median, dan Modus' && (
            <div className="mt-3 rounded-xl border border-sky-200 bg-sky-50/50 p-4">
              <strong className="block text-sm text-sky-950">Contoh hitungan ilustratif</strong>
              <div className="mt-3 flex flex-wrap gap-2">
                {['2', '4', '4', '6', '9'].map((value, index) => (
                  <span className="flex size-10 items-center justify-center rounded-lg border bg-white font-mono text-sm font-semibold text-sky-950" key={`${value}-${index}`}>{value}</span>
                ))}
              </div>
              <p className="mt-3 text-xs leading-relaxed text-muted-foreground">Mean = 5 · Median = 4 · Modus = 4. Angka ini hanya contoh belajar, bukan data penelitian nyata.</p>
            </div>
          )}
          {topic === 'Distribusi Normal' && (
            <figure className="mt-3 overflow-hidden rounded-xl border bg-white p-4">
              <div className="overflow-x-auto">
                <svg aria-labelledby="normal-curve-title normal-curve-desc" className="mx-auto min-w-[560px] w-full max-w-2xl" role="img" viewBox="0 0 640 220">
                  <title id="normal-curve-title">Ilustrasi kurva normal dan jarak simpangan baku</title>
                  <desc id="normal-curve-desc">Kurva berbentuk lonceng berpusat pada mean, dengan tanda satu, dua, dan tiga simpangan baku di kedua sisi.</desc>
                  <path d="M48 174H592M320 34V179" fill="none" stroke="#94a3b8" strokeWidth="1.5" />
                  <path d="M64 174 C128 174 158 166 190 139 C233 103 248 47 320 38 C392 47 407 103 450 139 C482 166 512 174 576 174" fill="none" stroke="#0284c7" strokeWidth="4" />
                  <path d="M190 139V179M255 73V179M320 38V179M385 73V179M450 139V179" stroke="#64748b" strokeDasharray="4 4" strokeWidth="1.5" />
                  <text fill="#334155" fontFamily="sans-serif" fontSize="12" textAnchor="middle" x="190" y="198">−2 SD</text>
                  <text fill="#334155" fontFamily="sans-serif" fontSize="12" textAnchor="middle" x="255" y="198">−1 SD</text>
                  <text fill="#0f172a" fontFamily="sans-serif" fontSize="12" fontWeight="700" textAnchor="middle" x="320" y="198">Mean</text>
                  <text fill="#334155" fontFamily="sans-serif" fontSize="12" textAnchor="middle" x="385" y="198">+1 SD</text>
                  <text fill="#334155" fontFamily="sans-serif" fontSize="12" textAnchor="middle" x="450" y="198">+2 SD</text>
                  <text fill="#0369a1" fontFamily="sans-serif" fontSize="12" textAnchor="middle" x="320" y="22">≈68% berada dalam ±1 SD</text>
                </svg>
              </div>
              <figcaption className="mt-2 text-xs leading-relaxed text-muted-foreground">Gambar konseptual untuk distribusi normal ideal; data nyata dapat memiliki bentuk berbeda.</figcaption>
            </figure>
          )}
          {topic === 'Standard Error (Kesalahan Baku)' && (
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              <div className="rounded-xl border bg-white p-4"><span className="text-[10px] font-bold tracking-wide text-sky-800">SD</span><strong className="mt-1 block text-sm text-foreground">Sebaran individu</strong><p className="mt-1 text-xs">Seberapa beragam nilai orang atau pengamatan.</p></div>
              <div className="rounded-xl border bg-white p-4"><span className="text-[10px] font-bold tracking-wide text-violet-800">SE</span><strong className="mt-1 block text-sm text-foreground">Ketidakpastian estimasi</strong><p className="mt-1 text-xs">Seberapa bervariasi estimasi antar-sampel.</p></div>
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
          <section aria-labelledby={`biostatistics-section-heading-${index}`} className="border-t py-6" id={`biostatistics-section-${index}`} key={section.title}>
            <div className="mb-4 flex items-start gap-3">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-sky-100 font-heading text-sm text-sky-900">{String(index + 2).padStart(2, '0')}</span>
              <div>
                <span className="text-[10px] font-bold tracking-[0.12em] text-muted-foreground">PELAJARI KONSEP</span>
                <h3 className="mt-1" id={`biostatistics-section-heading-${index}`}>{section.title}</h3>
              </div>
            </div>
            <Card className="ring-0">
              <CardContent className="space-y-3 p-4 sm:p-5">
                {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                {section.points && (
                  <ul className="grid gap-2 pt-1 sm:grid-cols-2">
                    {section.points.map((point) => (
                      <li className="flex items-start gap-2 rounded-lg bg-muted/50 p-3" key={point}>
                        <Sparkles className="mt-1 size-3.5 shrink-0 text-sky-700" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </CardContent>
            </Card>
          </section>
        ))}

        <section aria-labelledby="biostatistics-example-title" className="border-t py-6">
          <div className="mb-4 flex items-start gap-3">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-violet-100 text-violet-900"><BookOpen size={16} /></span>
            <div>
              <span className="text-[10px] font-bold tracking-[0.12em] text-muted-foreground">CONTOH UNTUK BERLATIH</span>
              <h3 className="mt-1" id="biostatistics-example-title">Hubungkan dengan situasi nyata</h3>
            </div>
          </div>
          <Card className="border-violet-100 bg-violet-50/40 ring-0">
            <CardContent className="p-4 sm:p-5"><p>{lesson.example}</p></CardContent>
          </Card>
        </section>

        <section aria-labelledby="biostatistics-quiz-title" className="border-t py-6" id="biostatistics-quiz">
          <div className="mb-4 flex items-start gap-3">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-amber-100 font-heading text-sm text-amber-900">?</span>
            <div>
              <span className="text-[10px] font-bold tracking-[0.12em] text-muted-foreground">BERHENTI SEJENAK DAN INGAT KEMBALI</span>
              <h3 className="mt-1" id="biostatistics-quiz-title">Uji pemahaman singkat</h3>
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
            <strong>Catatan interpretasi:</strong> Rumus dan contoh pada materi ini membantu belajar konsep. Analisis penelitian nyata perlu mempertimbangkan desain, asumsi, kualitas data, perangkat lunak, serta konsultasi statistik bila dibutuhkan.
          </p>
        </aside>

        <section aria-labelledby="biostatistics-takeaways-title" className="my-5 rounded-xl border border-sky-100 bg-sky-50/60 p-4 sm:p-5">
          <h3 className="flex items-center gap-2 text-lg" id="biostatistics-takeaways-title"><Check className="size-5 text-sky-700" /> Poin-poin utama</h3>
          <ul className="mt-3 space-y-2">
            {lesson.takeaways.map((takeaway) => (
              <li className="flex items-start gap-2" key={takeaway}>
                <Check className="mt-1 size-4 shrink-0 text-sky-700" />
                <span>{takeaway}</span>
              </li>
            ))}
          </ul>
        </section>

        <footer className="border-t py-6">
          <h3 className="text-lg">Bacaan lanjutan</h3>
          <p className="mb-3 mt-2 text-xs leading-relaxed">Sumber berikut membantu memperdalam dasar statistik dan pelaporan penelitian kesehatan.</p>
          <ul className="space-y-3 text-xs leading-relaxed">
            <li>
              <a className="font-medium text-emerald-800 underline-offset-2 hover:underline" href="https://www.equator-network.org/" rel="noreferrer" target="_blank">
                EQUATOR Network
              </a>
              <span> — panduan pelaporan penelitian kesehatan.</span>
            </li>
            <li>
              <a className="font-medium text-emerald-800 underline-offset-2 hover:underline" href="https://www.cdc.gov/csels/dsepd/ss1978/index.html" rel="noreferrer" target="_blank">
                CDC, Principles of Epidemiology in Public Health Practice
              </a>
              <span> — materi dasar epidemiologi dan ukuran kesehatan masyarakat.</span>
            </li>
          </ul>
          <Button asChild className="mt-4 h-auto p-0 text-emerald-800" variant="link">
            <a href="#biostatistics-objectives">Kembali ke tujuan pembelajaran <ArrowRight /></a>
          </Button>
        </footer>
      </div>
    </article>
  )
}
