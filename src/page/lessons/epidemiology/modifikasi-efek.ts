
import type { StudyLesson } from '../lessonTypes'

const lesson: StudyLesson = {
  topic: 'Modifikasi Efek',
  englishTitle: 'Effect Modification',

  introduction:
    'Modifikasi efek (effect modification) terjadi ketika hubungan antara paparan dan hasil berbeda menurut tingkat atau kelompok faktor lain. Artinya, suatu paparan atau intervensi mungkin memberikan efek yang lebih besar pada satu kelompok dibandingkan kelompok lainnya. Perbedaan ini dapat menjadi temuan ilmiah yang penting untuk memahami siapa yang paling memperoleh manfaat atau mengalami risiko. Modifikasi efek perlu dinilai berdasarkan skala yang digunakan, misalnya skala aditif (selisih) atau multiplikatif (rasio).',

  objectives: [
    'Menjelaskan pengertian modifikasi efek dalam epidemiologi.',
    'Membedakan modifikasi efek dari perancuan (confounding).',
    'Memahami perbedaan interaksi pada skala aditif dan multiplikatif.',
    'Menginterpretasikan ukuran efek pada kelompok yang berbeda.',
    'Mengetahui cara melaporkan hasil analisis subkelompok secara tepat.',
  ],

  analogy:
    'Bayangkan sebuah jaket yang membantu seseorang tetap hangat. Jaket tersebut mungkin memberikan manfaat besar ketika seseorang berada di tempat yang sangat dingin, tetapi manfaatnya lebih kecil ketika cuaca sudah cukup hangat. Dalam contoh ini, pengaruh jaket terhadap rasa hangat berbeda menurut kondisi cuaca. Cuaca bukan sekadar gangguan yang harus dihilangkan dari analisis; justru kondisi tersebut membantu kita memahami kapan jaket memberikan manfaat lebih besar.',

  map: [
    'Tentukan paparan dan hasil penelitian',
    'Identifikasi faktor yang mungkin mengubah efek',
    'Bandingkan ukuran efek antar kelompok',
    'Periksa skala aditif dan multiplikatif',
    'Nilai ketidakpastian dan relevansi hasil',
    'Laporkan variasi efek secara transparan',
  ],

  sections: [
    {
      title: '1. Apa Itu Modifikasi Efek?',
      paragraphs: [
        'Dalam penelitian epidemiologi, peneliti biasanya ingin mengetahui apakah suatu paparan berhubungan dengan hasil tertentu. Contohnya adalah apakah aktivitas fisik berhubungan dengan risiko hipertensi pada perempuan lanjut usia.',
        'Namun, hubungan tersebut mungkin tidak sama pada semua orang. Aktivitas fisik bisa memiliki hubungan yang lebih kuat dengan penurunan risiko hipertensi pada kelompok usia tertentu dibandingkan kelompok lainnya.',
        'Ketika ukuran hubungan antara paparan dan hasil berbeda menurut tingkat atau kelompok faktor lain, keadaan tersebut disebut modifikasi efek. Faktor yang membedakan kelompok dapat berupa usia, jenis kelamin, status gizi, kondisi kesehatan, lingkungan, atau karakteristik sosial.',
        'Modifikasi efek bukan otomatis kesalahan penelitian. Perbedaan tersebut dapat menunjukkan bahwa suatu intervensi lebih bermanfaat pada kelompok tertentu atau bahwa suatu paparan memiliki konsekuensi berbeda dalam kondisi yang berbeda.',
      ],
      points: [
        'Paparan (exposure): faktor yang sedang diteliti.',
        'Hasil (outcome): kondisi atau kejadian yang ingin dijelaskan.',
        'Pemodifikasi efek (effect modifier): faktor yang menurut tingkatnya ukuran efek paparan terhadap hasil berbeda.',
      ],
    },
    {
      title: '2. Memahami Efek yang Berbeda Antar Kelompok',
      paragraphs: [
        'Bayangkan peneliti menguji program aktivitas fisik dan ingin mengetahui apakah program tersebut menurunkan risiko hipertensi. Peserta dibagi menjadi dua kelompok usia.',
        'Pada kelompok usia lebih muda, risiko hipertensi turun dari 20% menjadi 15%. Pada kelompok usia lebih tua, risiko turun dari 40% menjadi 25%.',
        'Hasil tersebut memperlihatkan bahwa perubahan risiko tidak sama pada kedua kelompok. Pada kelompok lebih muda, penurunan risiko adalah 5 poin persentase. Pada kelompok lebih tua, penurunannya adalah 15 poin persentase.',
        'Perbedaan ini mungkin menunjukkan bahwa program memberikan manfaat absolut yang lebih besar pada kelompok usia lebih tua. Namun, peneliti tetap perlu mempertimbangkan ketidakpastian estimasi, karakteristik peserta, dan kemungkinan penjelasan alternatif.',
      ],
      points: [
        'Kelompok lebih muda: 20% menjadi 15%, penurunan 5 poin persentase.',
        'Kelompok lebih tua: 40% menjadi 25%, penurunan 15 poin persentase.',
        'Besarnya efek dapat berbeda menurut karakteristik kelompok yang diteliti.',
      ],
    },
    {
      title: '3. Interaksi pada Skala Aditif',
      paragraphs: [
        'Skala aditif menilai perbedaan risiko atau angka kejadian antara kelompok yang terpapar dan tidak terpapar. Ukuran yang sering digunakan adalah risk difference (RD), yaitu risiko pada kelompok terpapar dikurangi risiko pada kelompok tidak terpapar.',
        'Sebagai contoh, jika risiko hipertensi pada kelompok tanpa program adalah 20%, sedangkan pada kelompok dengan program adalah 15%, maka perbedaan risikonya adalah -5 poin persentase. Tanda negatif menunjukkan bahwa program berhubungan dengan penurunan risiko.',
        'Pada skala aditif, peneliti menilai apakah perbedaan risiko akibat paparan berubah antar kelompok. Jika program menurunkan risiko sebesar 5 poin persentase pada kelompok pertama dan 15 poin persentase pada kelompok kedua, maka terdapat perbedaan efek pada skala selisih.',
        'Skala ini sangat berguna untuk memahami dampak absolut suatu intervensi. Informasi tersebut dapat membantu perencanaan program kesehatan, terutama ketika peneliti ingin mengetahui berapa banyak kejadian penyakit yang mungkin dapat dicegah.',
      ],
      points: [
        'Ukuran utama: Risk Difference (RD).',
        'Fokus: perbedaan absolut risiko antar kelompok paparan.',
        'Berguna untuk memperkirakan dampak kesehatan dalam jumlah kejadian.',
      ],
    },
    {
      title: '4. Interaksi pada Skala Multiplikatif',
      paragraphs: [
        'Skala multiplikatif membandingkan risiko menggunakan rasio, bukan selisih. Ukuran yang sering digunakan adalah Risk Ratio (RR).',
        'Misalnya, risiko hipertensi pada kelompok tanpa program adalah 20%, sedangkan pada kelompok dengan program adalah 10%. RR adalah 0,5. Artinya, risiko pada kelompok program adalah setengah dari risiko kelompok tanpa program.',
        'Peneliti kemudian membandingkan RR tersebut dengan RR pada kelompok lain. Jika RR pada kelompok pertama adalah 0,5 dan pada kelompok kedua adalah 0,8, maka ukuran efek relatif berbeda antar kelompok.',
        'Perlu diingat bahwa tidak adanya interaksi pada skala multiplikatif tidak berarti tidak ada interaksi pada skala aditif. Kedua skala menjawab pertanyaan yang berbeda.',
      ],
      points: [
        'Ukuran yang dapat digunakan: Risk Ratio (RR) atau ukuran rasio lainnya.',
        'Fokus: perbandingan relatif risiko antar kelompok.',
        'Interpretasi bergantung pada ukuran asosiasi dan skala yang dipilih.',
      ],
    },
    {
      title: '5. Mengapa Skala Aditif dan Multiplikatif Penting?',
      paragraphs: [
        'Sebuah hubungan dapat menunjukkan modifikasi efek pada skala aditif tetapi tidak pada skala multiplikatif, atau sebaliknya. Karena itu, peneliti tidak boleh hanya menyebut ada atau tidak ada interaksi tanpa menjelaskan skala yang digunakan.',
        'Contohnya, dua kelompok dapat memiliki penurunan risiko absolut yang berbeda, tetapi rasio penurunannya sama. Dalam keadaan tersebut, efek dapat berbeda pada skala selisih namun tidak pada skala rasio.',
        'Pemilihan skala sebaiknya mengikuti pertanyaan penelitian. Jika ingin mengetahui berapa banyak kasus yang dapat dicegah, skala aditif sering lebih mudah diterjemahkan ke dalam dampak kesehatan masyarakat. Jika ingin membandingkan besarnya perubahan relatif, skala multiplikatif dapat lebih sesuai.',
        'Dalam penelitian kesehatan masyarakat dan nutrisi, kedua skala dapat memberikan informasi yang saling melengkapi.',
      ],
    },
    {
      title: '6. Perbedaan Modifikasi Efek dan Perancuan',
      paragraphs: [
        'Modifikasi efek dan perancuan (confounding) sama-sama melibatkan variabel ketiga, tetapi keduanya memiliki makna yang berbeda.',
        'Perancuan terjadi ketika hubungan yang diamati antara paparan dan hasil tercampur oleh pengaruh faktor lain. Faktor perancu dapat membuat hubungan terlihat lebih kuat, lebih lemah, atau bahkan berbeda arah dari hubungan yang sebenarnya.',
        'Sebaliknya, modifikasi efek menunjukkan bahwa ukuran hubungan antara paparan dan hasil memang berbeda menurut kelompok atau tingkat faktor tertentu. Dalam situasi ini, hasil per kelompok justru perlu ditampilkan karena perbedaan tersebut dapat menjadi informasi utama penelitian.',
        'Contohnya, usia dapat menjadi perancu dalam hubungan aktivitas fisik dan hipertensi apabila usia berhubungan dengan aktivitas fisik serta risiko hipertensi. Namun, usia juga dapat menjadi pemodifikasi efek jika hubungan aktivitas fisik dan hipertensi benar-benar berbeda menurut kelompok usia.',
        'Satu variabel bahkan dapat berperan sebagai perancu sekaligus pemodifikasi efek, bergantung pada struktur hubungan kausal, skala analisis, dan pertanyaan penelitian.',
      ],
      points: [
        'Perancuan: hubungan yang diamati tercampur oleh faktor lain.',
        'Modifikasi efek: ukuran hubungan berbeda antar kelompok.',
        'Perancuan biasanya memerlukan pengendalian yang tepat.',
        'Modifikasi efek perlu dijelaskan dan dilaporkan, bukan otomatis dihilangkan.',
      ],
    },
    {
      title: '7. Bagaimana Mengidentifikasi Modifikasi Efek?',
      paragraphs: [
        'Salah satu pendekatan yang umum adalah stratifikasi. Peneliti membagi peserta berdasarkan faktor tertentu, kemudian menghitung ukuran asosiasi pada setiap kelompok.',
        'Misalnya, hubungan aktivitas fisik dan hipertensi dihitung secara terpisah pada kelompok usia 60–69 tahun dan 70 tahun atau lebih. Hasil kedua kelompok kemudian dibandingkan.',
        'Selain stratifikasi, peneliti dapat menggunakan model regresi dengan memasukkan variabel interaksi (interaction term). Contohnya adalah memasukkan perkalian antara aktivitas fisik dan kelompok usia ke dalam model.',
        'Koefisien interaksi membantu menilai apakah hubungan pada skala model berbeda antar kelompok. Namun, interpretasinya bergantung pada jenis model dan skala yang digunakan. Koefisien interaksi dalam model logistik, misalnya, biasanya berkaitan dengan interaksi pada skala odds, bukan secara langsung pada skala risiko absolut.',
      ],
      points: [
        'Stratifikasi: menghitung ukuran efek pada setiap kelompok.',
        'Interaction term: memasukkan kombinasi dua variabel dalam model statistik.',
        'Pemilihan model harus sesuai dengan jenis outcome dan pertanyaan penelitian.',
      ],
    },
    {
      title: '8. Peran Interval Kepercayaan dan Uji Interaksi',
      paragraphs: [
        'Setiap estimasi efek memiliki ketidakpastian. Karena itu, peneliti perlu melaporkan interval kepercayaan (confidence interval atau CI) untuk setiap kelompok.',
        'Interval kepercayaan yang lebar menunjukkan bahwa estimasi kurang presisi. Hal ini sering terjadi ketika jumlah peserta atau jumlah kejadian pada suatu kelompok sedikit.',
        'Peneliti juga dapat menggunakan uji statistik untuk interaksi. Namun, nilai p untuk interaksi bukan satu-satunya dasar untuk menyimpulkan apakah efek berbeda.',
        'Tidak ditemukannya bukti statistik yang kuat untuk interaksi tidak membuktikan bahwa efek pada semua kelompok sama. Sebaliknya, hasil uji yang signifikan juga perlu dinilai bersama besar perbedaan, ketidakpastian, kualitas data, dan relevansi praktis.',
        'Oleh karena itu, peneliti sebaiknya menghindari kesimpulan yang terlalu kuat hanya berdasarkan nilai p.',
      ],
    },
    {
      title: '9. Analisis Subkelompok dan Risiko Temuan Kebetulan',
      paragraphs: [
        'Analisis subkelompok adalah analisis yang dilakukan pada bagian tertentu dari populasi, misalnya berdasarkan usia, jenis kelamin, atau status gizi.',
        'Analisis ini dapat membantu menemukan kelompok yang memperoleh manfaat lebih besar atau memiliki risiko lebih tinggi. Akan tetapi, semakin banyak subkelompok yang diperiksa, semakin besar peluang menemukan perbedaan yang terjadi hanya karena kebetulan.',
        'Masalah juga dapat muncul ketika subkelompok memiliki jumlah peserta yang sangat kecil. Estimasi efek menjadi tidak stabil dan interval kepercayaan biasanya lebih lebar.',
        'Untuk mengurangi risiko tersebut, peneliti sebaiknya menentukan analisis subkelompok berdasarkan alasan ilmiah sebelum analisis dilakukan, membatasi jumlah perbandingan yang tidak perlu, dan menjelaskan analisis mana yang telah direncanakan serta mana yang bersifat eksploratif.',
      ],
      points: [
        'Tentukan subkelompok berdasarkan hipotesis atau alasan ilmiah.',
        'Hindari membuat terlalu banyak perbandingan tanpa pertimbangan.',
        'Laporkan ukuran sampel dan interval kepercayaan.',
        'Bedakan analisis yang direncanakan dari analisis eksploratif.',
      ],
    },
    {
      title: '10. Contoh dalam Penelitian Gizi dan Kesehatan Lansia',
      paragraphs: [
        'Bayangkan sebuah penelitian ingin mengetahui hubungan aktivitas fisik dengan tekanan darah pada perempuan berusia 60 tahun ke atas.',
        'Peneliti menduga bahwa hubungan tersebut mungkin berbeda menurut status gizi. Peserta kemudian dikelompokkan berdasarkan kategori status gizi yang ditentukan menggunakan metode pengukuran yang sesuai.',
        'Hasil analisis menunjukkan bahwa hubungan aktivitas fisik dengan hipertensi tampak lebih kuat pada satu kelompok status gizi dibandingkan kelompok lainnya. Temuan ini dapat menjadi petunjuk bahwa karakteristik tubuh atau kondisi kesehatan berkaitan dengan variasi hubungan tersebut.',
        'Namun, peneliti tidak boleh langsung menyimpulkan bahwa status gizi menyebabkan perbedaan efek. Ia perlu mempertimbangkan usia, penyakit penyerta, pola makan, obat-obatan, kondisi sosial ekonomi, kualitas pengukuran, dan kemungkinan faktor lainnya.',
        'Peneliti juga perlu memastikan bahwa kategori status gizi dibuat secara tepat dan bahwa jumlah peserta pada setiap kelompok cukup untuk menghasilkan estimasi yang informatif.',
      ],
    },
    {
      title: '11. Bagaimana Melaporkan Hasil Modifikasi Efek?',
      paragraphs: [
        'Hasil modifikasi efek sebaiknya disampaikan secara transparan. Peneliti perlu menyebutkan faktor yang digunakan untuk membagi kelompok, alasan pemilihannya, skala pengukuran, serta ukuran efek pada setiap kelompok.',
        'Tabel hasil dapat menampilkan jumlah peserta, jumlah kejadian, ukuran asosiasi, dan interval kepercayaan untuk masing-masing strata. Jika digunakan uji interaksi, hasilnya dapat disajikan sebagai informasi tambahan.',
        'Hindari hanya menyampaikan bahwa satu kelompok memiliki hasil signifikan sedangkan kelompok lain tidak signifikan. Perbedaan antara signifikan dan tidak signifikan belum tentu berarti terdapat perbedaan efek yang signifikan secara statistik.',
        'Kesimpulan yang baik menjelaskan arah dan besar perbedaan, ketidakpastian estimasi, kemungkinan penjelasan alternatif, serta makna hasil bagi populasi yang diteliti.',
      ],
      points: [
        'Jelaskan faktor pemodifikasi dan alasan pemilihannya.',
        'Laporkan ukuran efek pada setiap kelompok.',
        'Sertakan interval kepercayaan dan ukuran sampel.',
        'Nyatakan apakah analisis direncanakan atau eksploratif.',
        'Jelaskan skala interaksi yang digunakan.',
      ],
    },
    {
      title: '12. Hal yang Perlu Diingat',
      paragraphs: [
        'Modifikasi efek membantu peneliti memahami bahwa efek suatu paparan atau intervensi tidak selalu sama pada setiap orang. Perbedaan tersebut dapat menjadi dasar untuk mengembangkan program kesehatan yang lebih tepat sasaran.',
        'Namun, hasil analisis subkelompok tetap harus ditafsirkan secara hati-hati. Perbedaan yang terlihat dapat dipengaruhi oleh variasi acak, bias, perancuan, kesalahan pengukuran, atau ukuran sampel yang kecil.',
        'Tidak ada satu skala yang selalu paling benar untuk semua penelitian. Skala aditif dan multiplikatif memberikan sudut pandang yang berbeda. Peneliti perlu memilih dan melaporkan skala sesuai dengan tujuan penelitian.',
      ],
    },
  ],

  example:
    'Sebuah penelitian mengevaluasi program aktivitas fisik untuk mencegah hipertensi pada perempuan lanjut usia. Pada kelompok usia 60–69 tahun, risiko hipertensi turun dari 20% menjadi 15%. Pada kelompok usia 70 tahun ke atas, risiko turun dari 40% menjadi 25%. Penurunan absolut masing-masing adalah 5 dan 15 poin persentase. Peneliti melaporkan hasil setiap kelompok, menghitung interval kepercayaan, dan menjelaskan bahwa perbedaan tersebut menunjukkan kemungkinan modifikasi efek pada skala aditif. Ia tidak langsung menyimpulkan bahwa usia menyebabkan perbedaan tersebut tanpa mempertimbangkan faktor lain.',

  takeaways: [
    'Modifikasi efek terjadi ketika ukuran hubungan antara paparan dan hasil berbeda menurut kelompok atau tingkat faktor lain.',
    'Modifikasi efek bukan kesalahan yang harus selalu dihilangkan; perbedaan dapat menjadi temuan penting.',
    'Skala aditif menggunakan ukuran selisih, sedangkan skala multiplikatif menggunakan ukuran rasio.',
    'Tidak adanya interaksi pada satu skala tidak berarti tidak ada interaksi pada skala lainnya.',
    'Modifikasi efek berbeda dari perancuan, meskipun satu variabel dapat memiliki kedua peran tersebut.',
    'Analisis subkelompok harus mempertimbangkan ukuran sampel, interval kepercayaan, dan risiko temuan kebetulan.',
    'Hasil harus dilaporkan secara transparan dan tidak hanya bergantung pada nilai p.',
  ],

  quiz: {
    question:
      'Peneliti menemukan bahwa program aktivitas fisik menurunkan risiko hipertensi sebesar 5 poin persentase pada kelompok usia 60–69 tahun dan 15 poin persentase pada kelompok usia 70 tahun ke atas. Apa interpretasi yang paling tepat?',
    options: [
      'Terdapat kemungkinan modifikasi efek pada skala aditif dan hasil perlu dinilai bersama ketidakpastian estimasi.',
      'Usia pasti menjadi penyebab perbedaan efek tersebut.',
      'Hasil penelitian tidak valid karena efeknya berbeda antar kelompok.',
      'Peneliti harus menggabungkan semua kelompok dan mengabaikan perbedaannya.',
    ],
    answer:
      'Terdapat kemungkinan modifikasi efek pada skala aditif dan hasil perlu dinilai bersama ketidakpastian estimasi.',
    explanation:
      'Perbedaan penurunan risiko absolut sebesar 5 dan 15 poin persentase menunjukkan kemungkinan variasi efek pada skala aditif. Namun, peneliti tetap perlu memeriksa interval kepercayaan, kualitas data, faktor perancu, dan relevansi perbedaan tersebut sebelum menarik kesimpulan.',
  },

  glossary: [
    {
      term: 'Modifikasi efek (Effect Modification)',
      definition:
        'Keadaan ketika ukuran hubungan antara paparan dan hasil berbeda menurut tingkat atau kelompok faktor lain.',
    },
    {
      term: 'Pemodifikasi efek (Effect Modifier)',
      definition:
        'Faktor yang menurut tingkat atau kategorinya terdapat perbedaan ukuran efek paparan terhadap hasil.',
    },
    {
      term: 'Interaksi (Interaction)',
      definition:
        'Istilah statistik untuk menggambarkan bahwa hubungan atau efek gabungan dari dua variabel tidak mengikuti pola yang diharapkan berdasarkan model tanpa interaksi. Interpretasinya bergantung pada skala.',
    },
    {
      term: 'Skala aditif (Additive Scale)',
      definition:
        'Skala yang menilai perbedaan absolut, misalnya selisih risiko atau risk difference.',
    },
    {
      term: 'Skala multiplikatif (Multiplicative Scale)',
      definition:
        'Skala yang menilai perbandingan relatif, misalnya risk ratio atau ukuran rasio lainnya.',
    },
    {
      term: 'Stratifikasi (Stratification)',
      definition:
        'Metode analisis yang membagi data menjadi kelompok tertentu untuk menghitung dan membandingkan ukuran efek.',
    },
    {
      term: 'Analisis subkelompok (Subgroup Analysis)',
      definition:
        'Analisis yang dilakukan pada bagian tertentu dari populasi berdasarkan karakteristik tertentu.',
    },
    {
      term: 'Interval kepercayaan (Confidence Interval)',
      definition:
        'Rentang nilai yang menggambarkan ketidakpastian estimasi berdasarkan metode statistik yang digunakan.',
    },
    {
      term: 'Perancuan (Confounding)',
      definition:
        'Distorsi hubungan antara paparan dan hasil akibat pengaruh faktor lain yang berkaitan secara kausal dengan paparan dan hasil.',
    },
    {
      term: 'Poin persentase (Percentage Point)',
      definition:
        'Selisih langsung antara dua nilai persentase. Contohnya, perubahan dari 20% menjadi 15% adalah penurunan 5 poin persentase.',
    },
  ],
}

export default lesson
