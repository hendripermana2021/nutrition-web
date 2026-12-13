
import type { StudyLesson } from '../lessonTypes'

const lesson: StudyLesson = {
  topic: 'Epidemiologi Analitik',
  englishTitle: 'Analytical Epidemiology',

  introduction:
    'Epidemiologi analitik adalah cabang epidemiologi yang mempelajari hubungan antara paparan dan hasil kesehatan dengan membandingkan kelompok. Tujuannya bukan hanya mengetahui berapa banyak orang mengalami suatu penyakit, tetapi juga mencari tahu faktor apa yang mungkin berhubungan dengan penyakit tersebut. Peneliti merumuskan hipotesis, menentukan kelompok pembanding, mengukur hubungan, dan mengevaluasi apakah hasilnya dapat dipengaruhi bias, perancu, atau kebetulan. Hasil penelitian analitik dapat menunjukkan asosiasi, tetapi asosiasi tidak selalu membuktikan sebab-akibat.',

  objectives: [
    'Memahami pengertian dan tujuan epidemiologi analitik.',
    'Membedakan epidemiologi deskriptif dan analitik.',
    'Memahami konsep paparan (exposure) dan hasil (outcome).',
    'Menjelaskan pentingnya kelompok pembanding dalam penelitian.',
    'Memahami ukuran asosiasi seperti risk ratio, odds ratio, dan risk difference.',
    'Membedakan asosiasi, risiko, dan hubungan sebab-akibat.',
    'Mengenali peran bias, perancu, dan kebetulan dalam hasil penelitian.',
    'Menafsirkan hasil penelitian analitik secara kritis.',
  ],

  analogy:
    'Bayangkan kamu ingin mengetahui apakah kebiasaan berjalan kaki berhubungan dengan kesehatan jantung. Kamu membandingkan orang yang sering berjalan kaki dengan orang yang jarang berjalan kaki. Namun, mungkin kelompok yang sering berjalan kaki juga memiliki pola makan lebih baik, tidak merokok, dan kondisi ekonomi berbeda. Jadi, jika kesehatan jantung mereka lebih baik, apakah penyebabnya hanya berjalan kaki? Belum tentu. Epidemiologi analitik seperti seorang detektif yang tidak hanya membandingkan dua kelompok, tetapi juga memeriksa faktor lain yang dapat menjelaskan perbedaan tersebut.',

  map: [
    'Tentukan pertanyaan penelitian',
    'Buat hipotesis',
    'Tentukan populasi, paparan, dan hasil',
    'Pilih kelompok pembanding',
    'Kumpulkan dan bandingkan data',
    'Hitung ukuran asosiasi',
    'Evaluasi bias, perancu, dan kebetulan',
    'Tafsirkan hasil secara hati-hati',
  ],

  sections: [
    {
      title: '1. Apa Itu Epidemiologi Analitik?',
      paragraphs: [
        'Epidemiologi analitik adalah pendekatan penelitian yang digunakan untuk menguji hipotesis mengenai hubungan antara suatu faktor dan hasil kesehatan. Peneliti tidak hanya menggambarkan siapa yang sakit, di mana penyakit terjadi, dan kapan penyakit muncul, tetapi juga membandingkan kelompok untuk mencari kemungkinan penjelasan.',
        'Contohnya, epidemiologi deskriptif dapat menunjukkan bahwa hipertensi banyak ditemukan pada kelompok perempuan lanjut usia. Epidemiologi analitik kemudian dapat meneliti apakah aktivitas fisik, pola makan, konsumsi garam, atau faktor lain berhubungan dengan hipertensi tersebut.',
        'Penelitian analitik biasanya dimulai dengan pertanyaan yang lebih spesifik. Peneliti menentukan faktor yang ingin dipelajari, hasil kesehatan yang ingin diamati, dan kelompok yang akan dibandingkan.',
        'Penting untuk diingat bahwa tujuan analisis adalah memperoleh bukti tentang hubungan antarvariabel. Hasil yang menunjukkan hubungan belum tentu berarti faktor tersebut secara langsung menyebabkan penyakit.',
      ],
      points: [
        'Menggunakan hipotesis penelitian.',
        'Membandingkan dua kelompok atau lebih.',
        'Mempelajari hubungan antara paparan dan hasil kesehatan.',
        'Menggunakan ukuran asosiasi untuk menggambarkan hubungan.',
        'Mempertimbangkan penjelasan alternatif sebelum menarik kesimpulan.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=80',
        alt: 'Grafik dan data penelitian yang sedang dianalisis',
        caption: 'Epidemiologi analitik menggunakan data untuk menguji hubungan antarvariabel.',
      },
    },

    {
      title: '2. Perbedaan Epidemiologi Deskriptif dan Analitik',
      paragraphs: [
        'Epidemiologi deskriptif dan analitik saling berhubungan, tetapi memiliki tujuan yang berbeda. Epidemiologi deskriptif berusaha menggambarkan distribusi masalah kesehatan berdasarkan orang, tempat, dan waktu. Epidemiologi analitik menggunakan informasi tersebut untuk menyusun dan menguji hipotesis.',
        'Misalnya, hasil survei menunjukkan bahwa hipertensi lebih sering ditemukan pada kelompok perempuan lanjut usia. Informasi ini merupakan gambaran deskriptif. Selanjutnya, peneliti membandingkan tingkat hipertensi antara kelompok dengan aktivitas fisik tinggi dan rendah untuk menguji kemungkinan hubungan. Ini merupakan pendekatan analitik.',
        'Dengan kata lain, pendekatan deskriptif membantu kita memahami pola masalah kesehatan, sedangkan pendekatan analitik membantu menyelidiki faktor yang mungkin berhubungan dengan pola tersebut.',
      ],
      points: [
        'Deskriptif: siapa, di mana, kapan, dan berapa banyak?',
        'Analitik: apakah suatu paparan berhubungan dengan hasil kesehatan?',
        'Deskriptif sering menghasilkan hipotesis.',
        'Analitik menguji hipotesis menggunakan perbandingan kelompok.',
        'Keduanya merupakan bagian penting dari penelitian epidemiologi.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=80',
        alt: 'Visualisasi dan analisis data penelitian',
        caption: 'Data deskriptif dapat menjadi dasar untuk penelitian analitik.',
      },
    },

    {
      title: '3. Memahami Paparan (Exposure) dan Hasil (Outcome)',
      paragraphs: [
        'Dalam epidemiologi analitik, paparan adalah faktor yang ingin diteliti hubungannya dengan suatu kondisi kesehatan. Paparan dapat berupa perilaku, kebiasaan, lingkungan, karakteristik biologis, kondisi sosial, atau intervensi.',
        'Contoh paparan dalam penelitian gizi adalah konsumsi garam, asupan protein, kebiasaan makan sayur, aktivitas fisik, merokok, dan paparan polusi udara.',
        'Hasil atau outcome adalah kondisi yang ingin diamati oleh peneliti. Outcome dapat berupa penyakit, perubahan tekanan darah, status gizi, kualitas hidup, atau kejadian kematian.',
        'Satu penelitian dapat memiliki lebih dari satu paparan atau hasil. Namun, setiap variabel harus didefinisikan dengan jelas agar dapat diukur secara konsisten.',
        'Peneliti juga harus menentukan bagaimana paparan dan hasil diukur. Contohnya, aktivitas fisik dapat diukur melalui kuesioner, catatan aktivitas, atau alat pemantau gerakan. Tekanan darah dapat diukur menggunakan prosedur pemeriksaan yang terstandar.',
      ],
      points: [
        'Exposure: faktor yang diduga berhubungan dengan kondisi kesehatan.',
        'Outcome: hasil atau kondisi kesehatan yang diteliti.',
        'Contoh exposure: aktivitas fisik dan konsumsi garam.',
        'Contoh outcome: hipertensi dan penyakit jantung.',
        'Variabel harus memiliki definisi operasional dan cara pengukuran yang jelas.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=1200&q=80',
        alt: 'Makanan sehat dengan berbagai sayuran',
        caption: 'Kebiasaan makan dapat menjadi salah satu paparan dalam penelitian gizi.',
      },
    },

    {
      title: '4. Mengapa Kelompok Pembanding Diperlukan?',
      paragraphs: [
        'Kelompok pembanding membantu peneliti mengetahui apakah hasil kesehatan berbeda antara kelompok dengan paparan yang berbeda. Tanpa pembanding, peneliti mungkin hanya mengetahui jumlah kasus, tetapi sulit menilai apakah suatu paparan berhubungan dengan hasil.',
        'Misalnya, 30 orang yang aktif berjalan kaki mengalami hipertensi. Angka ini belum cukup untuk menyimpulkan apakah berjalan kaki berhubungan dengan hipertensi. Kita perlu mengetahui kondisi kelompok pembanding yang memiliki karakteristik populasi dan periode pengamatan yang sesuai.',
        'Kelompok pembanding harus dipilih secara hati-hati. Jika kedua kelompok memiliki perbedaan besar dalam usia, kondisi kesehatan, atau faktor lainnya, perbedaan hasil mungkin tidak hanya berkaitan dengan paparan yang sedang diteliti.',
        'Oleh karena itu, kelompok pembanding yang baik perlu berasal dari populasi yang sesuai dan diukur dengan prosedur yang sebanding.',
      ],
      points: [
        'Pembanding membantu menunjukkan perbedaan antara kelompok.',
        'Kelompok harus relevan dengan pertanyaan penelitian.',
        'Pengukuran pada kelompok harus dilakukan secara sebanding.',
        'Perbedaan karakteristik awal dapat memengaruhi hasil perbandingan.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1200&q=80',
        alt: 'Dua kelompok orang dalam kegiatan bersama',
        caption: 'Perbandingan kelompok membantu peneliti menguji hubungan antarvariabel.',
      },
    },

    {
      title: '5. Memahami Ukuran Asosiasi (Measures of Association)',
      paragraphs: [
        'Ukuran asosiasi adalah angka yang menggambarkan seberapa besar perbedaan atau hubungan antara paparan dan hasil kesehatan. Ukuran ini membantu peneliti membandingkan frekuensi hasil pada kelompok yang berbeda.',
        'Salah satu ukuran yang umum adalah risk ratio atau rasio risiko. Ukuran ini membandingkan risiko kejadian pada kelompok terpapar dengan kelompok tidak terpapar.',
        'Contohnya, selama periode pengamatan, 20 dari 100 orang dalam kelompok A mengalami penyakit, sedangkan 10 dari 100 orang dalam kelompok B mengalami penyakit. Risiko pada kelompok A adalah 20%, sedangkan kelompok B adalah 10%. Risk ratio-nya adalah 2. Artinya, risiko kejadian pada kelompok A dua kali risiko pada kelompok B dalam periode yang diteliti.',
        'Ukuran lain adalah risk difference atau perbedaan risiko. Dalam contoh tersebut, perbedaan risikonya adalah 10 poin persentase. Ukuran ini menunjukkan selisih risiko secara absolut.',
        'Dalam studi kasus-kontrol, peneliti sering menggunakan odds ratio. Odds ratio membandingkan odds paparan pada kelompok kasus dan kontrol. Odds ratio tidak selalu sama dengan risk ratio, terutama ketika hasil yang diteliti cukup sering terjadi.',
      ],
      points: [
        'Risk ratio (RR): perbandingan risiko antara dua kelompok.',
        'Risk difference (RD): selisih risiko antara dua kelompok.',
        'Odds ratio (OR): ukuran asosiasi yang sering digunakan dalam studi kasus-kontrol.',
        'Nilai ukuran asosiasi harus ditafsirkan sesuai desain penelitian.',
        'Ukuran relatif dan absolut memberikan informasi yang berbeda.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80',
        alt: 'Perhitungan dan analisis angka penelitian',
        caption: 'Ukuran asosiasi membantu menggambarkan perbedaan hasil antar kelompok.',
      },
    },

    {
      title: '6. Cara Membaca Risk Ratio dan Odds Ratio',
      paragraphs: [
        'Untuk memahami ukuran asosiasi, kita perlu mengetahui arti angka 1 sebagai nilai pembanding atau nilai netral.',
        'Jika risk ratio sama dengan 1, risiko pada kedua kelompok sama. Jika risk ratio lebih besar dari 1, risiko pada kelompok terpapar lebih tinggi. Jika risk ratio kurang dari 1, risiko pada kelompok terpapar lebih rendah dibandingkan kelompok tidak terpapar.',
        'Sebagai contoh, RR sebesar 2 menunjukkan risiko pada kelompok terpapar dua kali risiko kelompok pembanding. RR sebesar 0,5 menunjukkan risiko pada kelompok terpapar setengah dari risiko kelompok pembanding.',
        'Prinsip arah hubungan yang sama dapat digunakan untuk membaca odds ratio. Namun, odds ratio mengukur perbandingan odds, bukan secara langsung perbandingan risiko.',
        'Nilai ukuran asosiasi saja belum cukup. Peneliti juga perlu memperhatikan interval kepercayaan (confidence interval), ketepatan pengukuran, desain penelitian, dan kemungkinan bias atau perancu.',
      ],
      points: [
        'RR atau OR = 1: tidak menunjukkan perbedaan asosiasi pada skala rasio.',
        'RR atau OR lebih dari 1: menunjukkan asosiasi positif.',
        'RR atau OR kurang dari 1: menunjukkan asosiasi negatif atau kemungkinan efek protektif.',
        'Nilai di luar 1 tidak otomatis membuktikan sebab-akibat.',
        'Interval kepercayaan membantu menunjukkan ketidakpastian estimasi.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=1200&q=80',
        alt: 'Perhitungan statistik di atas kertas',
        caption: 'Interpretasi statistik membutuhkan pemahaman terhadap ukuran dan ketidakpastiannya.',
      },
    },

    {
      title: '7. Asosiasi Tidak Selalu Berarti Sebab-Akibat',
      paragraphs: [
        'Salah satu prinsip terpenting dalam epidemiologi analitik adalah bahwa hubungan antara dua variabel tidak otomatis membuktikan bahwa satu variabel menyebabkan variabel lainnya.',
        'Misalnya, penelitian menemukan bahwa orang yang mengonsumsi suplemen tertentu memiliki kesehatan lebih baik. Namun, pengguna suplemen mungkin juga lebih aktif, lebih memperhatikan pola makan, memiliki akses kesehatan lebih baik, atau memiliki kondisi ekonomi yang berbeda.',
        'Faktor-faktor lain tersebut dapat membantu menjelaskan hubungan yang terlihat. Peneliti perlu menilai apakah paparan benar-benar terjadi sebelum outcome, apakah pengukuran akurat, dan apakah penjelasan alternatif sudah dipertimbangkan.',
        'Untuk menilai hubungan sebab-akibat, peneliti dapat mempertimbangkan urutan waktu, kekuatan dan konsistensi asosiasi, hubungan dosis-respons, mekanisme biologis yang masuk akal, serta bukti dari penelitian lain. Tidak satu pun pertimbangan tersebut secara sendirian menjadi bukti mutlak.',
      ],
      points: [
        'Asosiasi menunjukkan bahwa dua variabel berhubungan.',
        'Kausalitas berarti satu faktor berperan menyebabkan perubahan pada faktor lain.',
        'Urutan waktu penting: paparan harus mendahului outcome untuk menjadi penyebab.',
        'Faktor lain dapat menjelaskan hubungan yang terlihat.',
        'Kesimpulan kausal membutuhkan penilaian bukti secara menyeluruh.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=1200&q=80',
        alt: 'Peneliti melakukan pengamatan ilmiah',
        caption: 'Hubungan statistik perlu ditafsirkan berdasarkan bukti dan konteks penelitian.',
      },
    },

    {
      title: '8. Bias, Perancu, dan Kebetulan',
      paragraphs: [
        'Ketika peneliti menemukan hubungan antara paparan dan hasil kesehatan, ada beberapa penjelasan alternatif yang perlu diperiksa. Tiga hal penting adalah bias, perancu, dan kebetulan.',
        'Bias adalah kesalahan sistematis dalam proses pemilihan peserta, pengukuran, atau analisis yang dapat mengubah hasil penelitian. Contohnya, peserta dengan penyakit mungkin mengingat pola makan masa lalu secara berbeda dibandingkan peserta tanpa penyakit.',
        'Perancu (confounding) terjadi ketika faktor lain berkaitan dengan paparan dan outcome sehingga hubungan yang diamati dapat tercampur oleh faktor tersebut. Contohnya, usia dapat berhubungan dengan aktivitas fisik sekaligus risiko penyakit jantung.',
        'Kebetulan atau variasi acak dapat membuat hasil sampel berbeda dari keadaan sebenarnya dalam populasi. Ukuran sampel, variasi data, dan interval kepercayaan membantu peneliti menilai ketidakpastian tersebut.',
        'Ketiganya berbeda dan membutuhkan cara penanganan yang berbeda. Menambah jumlah peserta dapat mengurangi sebagian ketidakpastian acak, tetapi tidak otomatis menghilangkan bias atau perancu.',
      ],
      points: [
        'Bias: kesalahan sistematis dalam penelitian.',
        'Perancu: faktor lain yang mencampurkan hubungan paparan dan outcome.',
        'Kebetulan: variasi acak yang dapat memengaruhi hasil sampel.',
        'Ukuran sampel besar tidak otomatis membuat penelitian bebas bias.',
        'Tidak ada satu metode statistik yang dapat memperbaiki semua masalah penelitian.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1200&q=80',
        alt: 'Peneliti meninjau dokumen dan hasil analisis',
        caption: 'Hasil penelitian harus diperiksa terhadap kemungkinan bias, perancu, dan variasi acak.',
      },
    },

    {
      title: '9. Menafsirkan Interval Kepercayaan dan Nilai p',
      paragraphs: [
        'Hasil penelitian biasanya tidak hanya menyajikan ukuran asosiasi, tetapi juga interval kepercayaan (confidence interval) dan nilai p. Ketiganya memberikan informasi yang berbeda.',
        'Interval kepercayaan menunjukkan rentang nilai yang masih sesuai dengan data dan metode statistik yang digunakan. Interval kepercayaan 95% memiliki interpretasi frekuentis: jika penelitian serupa diulang berkali-kali dan interval dihitung dengan metode yang sama, sekitar 95% interval yang terbentuk akan mencakup nilai parameter sebenarnya.',
        'Nilai p menggambarkan seberapa tidak sesuai data yang diamati, atau data yang lebih ekstrem, dengan hipotesis nol dan asumsi model statistik. Nilai p bukan probabilitas bahwa hipotesis nol benar dan bukan ukuran besar atau pentingnya efek.',
        'Sebagai contoh, suatu penelitian menemukan RR sebesar 1,8 dengan interval kepercayaan 95% dari 1,2 hingga 2,7. Hasil tersebut menunjukkan estimasi asosiasi positif, tetapi rentang interval memperlihatkan bahwa besarnya hubungan masih memiliki ketidakpastian.',
        'Peneliti sebaiknya tidak hanya melihat apakah nilai p lebih kecil dari 0,05. Besarnya efek, interval kepercayaan, kualitas desain, relevansi klinis atau kesehatan masyarakat, dan kemungkinan bias juga perlu diperhatikan.',
      ],
      points: [
        'Confidence interval: menunjukkan ketidakpastian estimasi.',
        'Nilai p: mengukur kesesuaian data dengan hipotesis nol dan asumsi model.',
        'Nilai p bukan ukuran besar efek.',
        'Signifikansi statistik tidak selalu berarti penting secara praktis.',
        'Interpretasi hasil perlu mempertimbangkan desain dan kualitas penelitian.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1518186233392-c232efbf2373?w=1200&q=80',
        alt: 'Grafik dan hasil perhitungan statistik',
        caption: 'Interval kepercayaan membantu menggambarkan ketidakpastian hasil penelitian.',
      },
    },

    {
      title: '10. Contoh Penerapan dalam Penelitian Gizi dan Lansia',
      paragraphs: [
        'Bayangkan seorang peneliti ingin mengetahui apakah kebiasaan konsumsi sayuran berhubungan dengan tekanan darah pada perempuan lanjut usia. Peneliti terlebih dahulu menentukan populasi, definisi konsumsi sayuran, cara mengukur tekanan darah, dan faktor lain yang perlu dikumpulkan.',
        'Peneliti kemudian membandingkan peserta dengan konsumsi sayuran lebih tinggi dan lebih rendah. Hasil awal menunjukkan bahwa kelompok dengan konsumsi sayuran lebih tinggi memiliki rata-rata tekanan darah yang lebih rendah.',
        'Namun, kelompok tersebut mungkin juga berbeda dalam aktivitas fisik, usia, konsumsi garam, penggunaan obat, atau kondisi ekonomi. Faktor-faktor tersebut perlu dipertimbangkan sebelum menyimpulkan bahwa konsumsi sayuran menjelaskan perbedaan tekanan darah.',
        'Peneliti dapat menggunakan analisis statistik untuk memperhitungkan beberapa faktor yang telah diukur. Akan tetapi, penyesuaian statistik tidak dapat menghilangkan semua kemungkinan perancu, terutama jika ada faktor penting yang tidak diukur atau diukur secara tidak akurat.',
        'Dengan demikian, kesimpulan yang tepat adalah bahwa konsumsi sayuran berhubungan dengan tekanan darah dalam penelitian tersebut, bukan langsung menyatakan bahwa konsumsi sayuran pasti menyebabkan penurunan tekanan darah.',
      ],
      points: [
        'Populasi: perempuan berusia 60 tahun ke atas.',
        'Paparan: tingkat konsumsi sayuran.',
        'Outcome: tekanan darah.',
        'Pembanding: kelompok konsumsi sayuran lebih tinggi dan lebih rendah.',
        'Faktor lain: usia, aktivitas fisik, konsumsi garam, obat, dan kondisi sosial ekonomi.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=1200&q=80',
        alt: 'Berbagai makanan bergizi dan sayuran',
        caption: 'Penelitian gizi dapat mempelajari hubungan kebiasaan makan dengan indikator kesehatan.',
      },
    },

    {
      title: '11. Dari Hasil Analisis Menuju Kesimpulan',
      paragraphs: [
        'Setelah analisis selesai, peneliti perlu menjawab pertanyaan penelitian berdasarkan hasil yang ditemukan. Kesimpulan harus sesuai dengan desain, kualitas data, dan ketidakpastian hasil.',
        'Peneliti perlu menjelaskan ukuran asosiasi, arah hubungan, besarnya estimasi, interval kepercayaan, dan kemungkinan bias atau perancu. Jika ada keterbatasan, hal tersebut harus disampaikan secara terbuka.',
        'Hasil yang tidak menunjukkan asosiasi secara statistik juga tetap memiliki nilai ilmiah. Hasil tersebut dapat membantu memperbaiki hipotesis, metode pengukuran, atau rancangan penelitian berikutnya.',
        'Epidemiologi analitik bukan sekadar mencari angka yang signifikan. Tujuan utamanya adalah menghasilkan pemahaman yang dapat dipertanggungjawabkan dan membantu pengambilan keputusan kesehatan.',
      ],
      points: [
        'Jawab pertanyaan penelitian secara langsung.',
        'Jelaskan ukuran asosiasi dan ketidakpastiannya.',
        'Pertimbangkan bias, perancu, dan keterbatasan desain.',
        'Jangan menyimpulkan sebab-akibat hanya dari asosiasi.',
        'Sampaikan hasil secara jujur, termasuk hasil yang tidak sesuai hipotesis.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1200&q=80',
        alt: 'Peneliti menyusun laporan hasil penelitian',
        caption: 'Kesimpulan harus mencerminkan kekuatan dan keterbatasan bukti.',
      },
    },
  ],

  example:
    'Seorang peneliti ingin mengetahui apakah aktivitas fisik berhubungan dengan hipertensi pada perempuan berusia 60 tahun ke atas. Ia membagi peserta menjadi kelompok aktivitas fisik lebih tinggi dan lebih rendah, kemudian membandingkan kejadian hipertensi. Hasil awal menunjukkan kejadian hipertensi lebih rendah pada kelompok yang lebih aktif. Namun, peneliti juga menemukan bahwa kelompok aktif memiliki usia rata-rata lebih muda dan konsumsi garam lebih rendah. Karena usia dan konsumsi garam dapat berhubungan dengan hipertensi, keduanya perlu dipertimbangkan sebagai faktor perancu. Setelah analisis, peneliti harus menilai ukuran asosiasi, interval kepercayaan, kualitas pengukuran, dan keterbatasan desain sebelum membuat kesimpulan. Hasilnya dapat menunjukkan asosiasi, tetapi tidak otomatis membuktikan bahwa aktivitas fisik adalah satu-satunya penyebab perbedaan tersebut.',

  takeaways: [
    'Epidemiologi analitik menguji hipotesis dengan membandingkan kelompok.',
    'Epidemiologi deskriptif menggambarkan pola, sedangkan epidemiologi analitik menyelidiki hubungan.',
    'Paparan adalah faktor yang diteliti, sedangkan outcome adalah hasil kesehatan yang diamati.',
    'Kelompok pembanding membantu peneliti menilai perbedaan hasil.',
    'Risk ratio, odds ratio, dan risk difference adalah ukuran asosiasi yang memiliki interpretasi berbeda.',
    'Asosiasi tidak otomatis membuktikan sebab-akibat.',
    'Bias, perancu, dan kebetulan merupakan penjelasan alternatif yang perlu dinilai.',
    'Interval kepercayaan menunjukkan ketidakpastian estimasi.',
    'Nilai p bukan ukuran besar efek dan bukan probabilitas hipotesis nol benar.',
    'Kesimpulan harus sesuai dengan desain, kualitas data, dan keterbatasan penelitian.',
  ],

  quiz: {
    question:
      'Seorang peneliti menemukan bahwa perempuan lanjut usia yang lebih aktif secara fisik memiliki kejadian hipertensi lebih rendah. Namun, kelompok yang aktif juga memiliki usia rata-rata lebih muda. Mengapa usia perlu dipertimbangkan dalam analisis?',
    options: [
      'Karena usia dapat menjadi faktor perancu yang berhubungan dengan aktivitas fisik dan hipertensi.',
      'Karena usia selalu merupakan outcome utama dalam setiap penelitian.',
      'Karena usia tidak dapat memengaruhi hasil penelitian.',
      'Karena menambah usia peserta otomatis membuktikan hubungan sebab-akibat.',
    ],
    answer:
      'Karena usia dapat menjadi faktor perancu yang berhubungan dengan aktivitas fisik dan hipertensi.',
    explanation:
      'Usia dapat berhubungan dengan tingkat aktivitas fisik sekaligus risiko hipertensi. Oleh karena itu, perbedaan usia antarkelompok dapat ikut menjelaskan hubungan yang terlihat. Peneliti perlu mempertimbangkan usia dalam desain dan analisis, sambil menilai apakah usia memang memenuhi peran sebagai perancu dalam pertanyaan kausal yang diteliti.',
  },

  glossary: [
    {
      term: 'Analytical Epidemiology',
      definition: 'Pendekatan epidemiologi yang menguji hubungan antara paparan dan hasil kesehatan dengan membandingkan kelompok.',
    },
    {
      term: 'Descriptive Epidemiology',
      definition: 'Pendekatan epidemiologi yang menggambarkan distribusi masalah kesehatan berdasarkan orang, tempat, dan waktu.',
    },
    {
      term: 'Hypothesis',
      definition: 'Dugaan atau pernyataan yang dapat diuji menggunakan data penelitian.',
    },
    {
      term: 'Exposure',
      definition: 'Faktor, perilaku, kondisi, atau intervensi yang diteliti hubungannya dengan hasil kesehatan.',
    },
    {
      term: 'Outcome',
      definition: 'Kondisi atau hasil kesehatan yang menjadi fokus penelitian.',
    },
    {
      term: 'Comparison Group',
      definition: 'Kelompok yang digunakan sebagai pembanding untuk menilai perbedaan hasil.',
    },
    {
      term: 'Association',
      definition: 'Hubungan atau keterkaitan antara dua variabel yang ditemukan dalam data.',
    },
    {
      term: 'Causation',
      definition: 'Hubungan sebab-akibat ketika suatu faktor berperan menyebabkan perubahan pada hasil.',
    },
    {
      term: 'Measure of Association',
      definition: 'Ukuran statistik yang menggambarkan hubungan antara paparan dan outcome.',
    },
    {
      term: 'Risk Ratio',
      definition: 'Perbandingan risiko kejadian antara kelompok terpapar dan kelompok pembanding.',
    },
    {
      term: 'Risk Difference',
      definition: 'Selisih risiko kejadian antara dua kelompok.',
    },
    {
      term: 'Odds Ratio',
      definition: 'Perbandingan odds suatu kejadian antara dua kelompok atau perbandingan odds paparan pada kelompok kasus dan kontrol.',
    },
    {
      term: 'Confounding',
      definition: 'Keadaan ketika faktor lain mencampurkan atau mengaburkan hubungan antara paparan dan outcome.',
    },
    {
      term: 'Bias',
      definition: 'Kesalahan sistematis dalam pemilihan peserta, pengukuran, atau analisis yang dapat memengaruhi hasil.',
    },
    {
      term: 'Random Error',
      definition: 'Variasi acak yang menyebabkan hasil sampel berbeda dari nilai sebenarnya dalam populasi.',
    },
    {
      term: 'Confidence Interval',
      definition: 'Rentang estimasi yang menggambarkan ketidakpastian hasil berdasarkan metode statistik tertentu.',
    },
    {
      term: 'P-value',
      definition: 'Ukuran seberapa tidak sesuai data yang diamati dengan hipotesis nol dan asumsi model statistik.',
    },
    {
      term: 'Statistical Significance',
      definition: 'Penilaian statistik berdasarkan kriteria tertentu, yang tidak selalu menunjukkan pentingnya efek secara praktis.',
    },
    {
      term: 'Effect Size',
      definition: 'Ukuran besarnya hubungan atau perbedaan yang ditemukan dalam penelitian.',
    },
    {
      term: 'Adjustment',
      definition: 'Proses analisis untuk memperhitungkan variabel lain yang relevan ketika menilai hubungan utama.',
    },
  ],
}

export default lesson
