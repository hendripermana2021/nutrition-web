import { createStudyLesson } from '../createStudyLesson'

export default createStudyLesson({
  topic: 'Kerangka Penelitian',
  englishTitle: 'Research Framework',

  introduction:
    'Pernahkah kamu bertanya mengapa seseorang yang sibuk merawat anggota keluarganya mungkin memiliki waktu lebih sedikit untuk memasak atau berolahraga? Apakah penyebabnya karena kelelahan, keterbatasan waktu, kondisi ekonomi, atau faktor lainnya? Kerangka penelitian membantu kita menyusun berbagai kemungkinan tersebut menjadi gambaran yang terstruktur, sehingga hubungan antarvariabel lebih mudah dipahami dan diteliti.',

  objectives: [
    'Memahami fungsi kerangka penelitian dalam penyusunan tesis.',
    'Membedakan kerangka teori dan kerangka konseptual.',
    'Mengidentifikasi exposure, outcome, confounder, mediator, dan moderator.',
    'Memahami bagaimana hubungan antarvariabel digambarkan.',
    'Menghubungkan kerangka penelitian dengan hipotesis dan metode analisis.',
    "Menggambar hipotesis hubungan caregiving, aktivitas, kovariat baseline, mediator dan potensi seleksi sesuai urutan waktu.",
  ],

  analogy:
    "Kerangka penelitian seperti peta jalur menuju sekolah. Beberapa jalan langsung, yang lain melewati persimpangan. Panah menunjukkan jalur yang kita duga, bukan bukti bahwa semua orang benar-benar memakai jalan itu.",

  map: [
    'Tentukan masalah penelitian',
    'Pelajari teori dan penelitian sebelumnya',
    'Identifikasi variabel utama',
    'Tentukan peran setiap variabel',
    'Gambarkan hubungan antarvariabel',
    'Susun hipotesis penelitian',
    'Sesuaikan dengan data dan metode analisis',
  ],

  sections: [
    [
      "Jembatan ke tesis S2 — hubungan yang masuk akal, bukan otomatis terbukti",
      "Tesis melaporkan asosiasi caregiving dan lifestyle, dengan penyesuaian usia pada Studi 1. Salah satu penjelasan yang mungkin adalah tugas caregiving menambah aktivitas harian; penjelasan alternatif adalah perempuan yang lebih aktif atau sehat lebih mampu memberi care. Desain potong lintang tidak memisahkan kemungkinan ini.",
      "WHO Basic Epidemiology bab 3–4 mengingatkan perancu, bias dan urutan waktu; FAO Dietary Assessment §3.6–3.9 membantu menghubungkan konsep perilaku makan dengan indikator terukur. Kerangka konseptual bukan hasil analisis.",
      "Kandidat DAG longitudinal: C0 → ΔCare(0–6), C0 → PA12; PA0 → ΔCare(0–6), PA0 → PA12; Care0 → ΔCare(0–6), Care0 → PA12; ΔCare(0–6) → PA12; ΔCare(0–6) → perubahan rutinitas/strain bulan 6–12 → PA12. C0 adalah penyebab bersama baseline yang diasumsikan (misal usia dan kapasitas fisik sebelum interval). Panah perlu dasar literatur.",
      "Kehilangan follow-up dapat terkait exposure atau kesehatan; seleksi berdasarkan lengkapnya observasi berpotensi menimbulkan bias. Variabel setelah exposure dapat merupakan mediator atau time-varying confounder, sehingga tidak dimasukkan secara otomatis."
    ],
    [
      "Capstone 3 — gambarkan peta konseptual dan pilih kovariat",
      "Letakkan PA0 dan Care0 di sebelah kiri, ΔCare 0→6 di tengah, PA12 di kanan. Tambahkan C0 (usia, kapasitas fisik awal, status kerja/SES dan karakteristik keluarga yang relevan) sesuai hipotesis, bukan semua kolom. Rinci kapan setiap variabel diukur.",
      "Estimand awal: asosiasi ΔCare dengan PA12 pada PA0, Care0 serta kovariat baseline yang sama. Tanpa definisi efek intervensi, asumsi identifikasi dan data memadai, jangan menyebut koefisien ini sebagai efek total atau efek langsung kausal.",
      "Latihan: apakah waktu olahraga bulan 6–12 harus langsung dikontrol? Tidak otomatis; bisa bagian dari jalur atau komponen outcome aktivitas total. Periksa definisi dan waktu, tujuan analisis serta DAG sebelum adjustment.",
      "Jika ingin menilai modifikasi efek, tentukan subkelompok dan interaksi sejak awal serta kecukupan sampel; p signifikan dalam satu subkelompok dan tidak pada lainnya bukan bukti interaksi."
    ],
    [
      '1. Apa itu kerangka penelitian?',
      'Kerangka penelitian adalah gambaran mengenai konsep dan variabel yang dipelajari serta bagaimana hubungan di antara mereka diperkirakan terjadi. Kerangka ini membantu peneliti menjelaskan alasan suatu penelitian dilakukan.',

      'Misalnya, peneliti menduga bahwa perempuan yang menghabiskan lebih banyak waktu untuk merawat keluarga memiliki waktu lebih sedikit untuk menyiapkan makanan sehat. Dugaan ini kemudian dikembangkan dengan mempertimbangkan teori, penelitian terdahulu, dan faktor lain yang mungkin berperan.',
    ],

    [
      '2. Mengapa penelitian membutuhkan kerangka?',
      'Dalam kehidupan nyata, sebuah kondisi biasanya dipengaruhi oleh banyak faktor. Kebiasaan makan seseorang dapat berkaitan dengan usia, pendapatan, pendidikan, kesehatan, lingkungan, dan waktu yang tersedia.',

      'Tanpa kerangka yang jelas, peneliti mungkin memasukkan terlalu banyak variabel atau justru melewatkan faktor penting. Kerangka membantu menentukan variabel yang perlu diukur, dibandingkan, atau dipertimbangkan dalam analisis.',
    ],

    [
      '3. Kerangka teori (Theoretical Framework)',
      'Kerangka teori menggunakan teori yang sudah dikembangkan sebelumnya untuk menjelaskan suatu fenomena. Teori membantu menjawab pertanyaan mengapa dan bagaimana suatu hubungan mungkin terjadi.',

      'Sebagai contoh, teori mengenai keterbatasan sumber daya dapat digunakan untuk memahami bahwa setiap orang memiliki waktu, tenaga, dan energi yang terbatas. Ketika semakin banyak sumber daya digunakan untuk merawat keluarga, sumber daya yang tersedia untuk kebutuhan pribadi mungkin berkurang.',
    ],

    [
      '4. Kerangka konseptual (Conceptual Framework)',
      'Kerangka konseptual merupakan gambaran hubungan antarvariabel yang disusun secara khusus untuk menjawab pertanyaan penelitian. Kerangka ini dapat dibangun dari teori, hasil penelitian sebelumnya, dan pemahaman ilmiah mengenai masalah yang diteliti.',

      'Jika kerangka teori menjelaskan pemikiran mengenai keterbatasan waktu dan tenaga, kerangka konseptual menerjemahkannya menjadi variabel yang lebih konkret, seperti durasi merawat keluarga, waktu memasak, konsumsi sayur, dan aktivitas fisik.',
    ],

    [
      '5. Tentukan variabel utama penelitian',
      'Langkah awal membuat kerangka konseptual adalah menentukan exposure dan outcome. Exposure merupakan faktor yang ingin dipelajari hubungannya dengan suatu kondisi, sedangkan outcome merupakan hasil atau kondisi yang ingin diamati.',

      'Dalam penelitian mengenai caregiving, exposure dapat berupa waktu merawat keluarga dalam jam per hari. Outcome dapat berupa kebiasaan makan dan aktivitas fisik. Satu penelitian dapat memiliki beberapa outcome, tetapi setiap outcome perlu memiliki definisi dan rencana analisis yang jelas.',
    ],

    [
      '6. Mengenal variabel perancu (Confounder)',
      'Confounder adalah faktor yang dapat memengaruhi paparan dan outcome sehingga hubungan yang diamati menjadi sulit ditafsirkan. Faktor ini dapat membuat hubungan terlihat lebih kuat, lebih lemah, atau bahkan berubah arah.',

      'Misalnya, kondisi ekonomi keluarga sebelumnya dapat memengaruhi kemampuan seseorang menggunakan jasa perawatan profesional sekaligus kemampuannya membeli makanan bergizi. Jika kondisi ekonomi tidak dipertimbangkan, hubungan antara waktu merawat dan kebiasaan makan dapat tercampur dengan pengaruh ekonomi.',
    ],

    [
      '7. Mengenal variabel perantara (Mediator)',
      'Mediator adalah variabel yang berada di tengah jalur hubungan antara exposure dan outcome. Variabel ini membantu menjelaskan bagaimana suatu pengaruh mungkin terjadi.',

      'Bayangkan seorang perempuan menghabiskan enam jam sehari untuk merawat keluarganya. Akibatnya, waktu yang tersedia untuk memasak mungkin berkurang sehingga ia lebih sering membeli makanan siap saji. Dalam dugaan tersebut, berkurangnya waktu memasak menjadi mediator antara waktu merawat dan kebiasaan makan.',
    ],

    [
      '8. Mengenal variabel moderator (Effect Modifier)',
      'Moderator atau pengubah efek adalah faktor yang membuat besarnya hubungan antara exposure dan outcome berbeda pada kelompok tertentu. Dalam epidemiologi, konsep ini sering disebut effect modification.',

      'Bayangkan dua perempuan sama-sama merawat keluarga selama lima jam sehari. Perempuan pertama mendapat bantuan anggota keluarga lain untuk menyiapkan makanan, sedangkan perempuan kedua harus mengerjakan semuanya sendiri. Hubungan antara waktu merawat dan kebiasaan makan mungkin lebih kuat pada kelompok dengan dukungan keluarga yang rendah.',
    ],

    [
      '9. Memahami arti sebuah panah',
      'Dalam diagram kerangka penelitian, panah digunakan untuk menunjukkan arah hubungan yang diduga berdasarkan teori atau bukti sebelumnya. Peneliti harus mampu menjelaskan alasan setiap panah yang digambar.',

      'Panah dari waktu merawat menuju waktu memasak menunjukkan dugaan bahwa tanggung jawab merawat dapat memengaruhi kesempatan untuk memasak. Panah tersebut merupakan asumsi ilmiah yang masih perlu diperiksa. Menggambar panah saja belum membuktikan hubungan sebab-akibat.',
    ],

    [
      '10. Memahami jalur langsung dan tidak langsung',
      'Suatu paparan dapat berhubungan dengan outcome melalui beberapa jalur. Jalur langsung menggambarkan pengaruh yang tidak melalui mediator tertentu dalam kerangka, sedangkan jalur tidak langsung melewati satu atau lebih mediator.',

      'Misalnya, waktu merawat keluarga dapat mengurangi kesempatan berolahraga karena jadwal yang padat. Jalur lain mungkin terjadi melalui kelelahan yang membuat seseorang enggan melakukan aktivitas fisik. Kedua mekanisme tersebut dapat dipertimbangkan dalam kerangka jika memiliki alasan ilmiah yang mendukung.',
    ],

    [
      '11. Dari mana hubungan antarvariabel diperoleh?',
      'Kerangka penelitian sebaiknya dibangun berdasarkan teori yang relevan, penelitian terdahulu, tinjauan literatur, dan pengetahuan mengenai mekanisme yang masuk akal.',

      'Jika ingin menggambar hubungan antara waktu merawat keluarga dan konsumsi sayur, carilah penelitian mengenai beban perawatan, keterbatasan waktu, persiapan makanan, serta perilaku makan. Pertimbangkan juga penelitian yang menemukan hasil berbeda agar kerangka tidak hanya mengikuti dugaan pribadi.',
    ],

    [
      '12. Hubungkan konsep dengan pengukuran',
      'Setiap konsep dalam kerangka perlu diterjemahkan menjadi sesuatu yang dapat diukur apabila ingin dianalisis. Proses ini disebut operasionalisasi variabel.',

      'Contohnya, caregiving time dapat diukur dalam jam per hari. Kebiasaan makan dapat diukur melalui frekuensi konsumsi menggunakan FFQ atau melalui skor kualitas diet yang sesuai. Aktivitas fisik dapat diukur dalam menit per minggu atau MET-menit per minggu. Pemilihan alat ukur harus sesuai dengan tujuan dan karakteristik peserta.',
    ],

    [
      '13. Mengembangkan hipotesis dari kerangka',
      'Hipotesis adalah dugaan ilmiah yang dapat diperiksa menggunakan data. Setelah menentukan hubungan antarvariabel, peneliti dapat menyusun hipotesis yang lebih spesifik.',

      'Hipotesis pertama dapat menyatakan bahwa waktu merawat keluarga yang lebih lama berhubungan dengan frekuensi konsumsi sayur yang lebih rendah. Hipotesis kedua dapat menyatakan bahwa waktu merawat yang lebih lama berhubungan dengan aktivitas fisik rekreasional yang lebih rendah. Kedua dugaan ini tetap terbuka untuk didukung atau tidak didukung oleh hasil penelitian.',
    ],

    [
      '14. Apakah semua variabel harus masuk ke regresi?',
      'Setiap variabel memiliki peran yang berbeda. Memasukkan seluruh variabel ke dalam model statistik tanpa mempertimbangkan perannya dapat menghasilkan interpretasi yang keliru.',

      'Jika tujuan penelitian adalah memperkirakan pengaruh total waktu merawat terhadap kebiasaan makan, memasukkan waktu memasak sebagai mediator dapat menghilangkan sebagian jalur yang ingin dipelajari. Sementara itu, faktor perancu yang relevan perlu dipertimbangkan berdasarkan kerangka dan pengetahuan ilmiah.',
    ],

    [
      '15. Bagaimana jika variabel penting tidak tersedia?',
      'Dalam penelitian menggunakan data sekunder, peneliti sering menemukan bahwa beberapa variabel penting tidak tersedia dalam dataset. Hal ini perlu diperhatikan ketika membangun kerangka penelitian.',

      'Misalnya, dataset memiliki informasi waktu merawat dan konsumsi makanan, tetapi tidak memiliki informasi mengenai kelelahan atau waktu memasak. Kedua faktor tersebut masih dapat dibahas sebagai kemungkinan mekanisme. Peneliti perlu menjelaskan bahwa mekanisme tersebut belum dapat diuji secara langsung menggunakan data yang tersedia.',
    ],

    [
      '16. Sesuaikan kerangka dengan desain penelitian',
      'Kerangka penelitian dapat menggambarkan dugaan hubungan sebab-akibat, tetapi kemampuan untuk menilai dugaan tersebut bergantung pada desain penelitian, urutan waktu, pengukuran, dan asumsi yang digunakan.',

      'Jika seluruh variabel diukur melalui satu survei potong lintang, peneliti mungkin belum dapat mengetahui apakah waktu merawat yang panjang mendahului perubahan kebiasaan makan. Oleh karena itu, hasil penelitian perlu dijelaskan sebagai hubungan atau asosiasi dengan mempertimbangkan kemungkinan arah hubungan yang berbeda.',
    ],

    [
      '17. Periksa kembali kerangka penelitian',
      'Sebelum melakukan analisis, periksa apakah setiap variabel memiliki alasan untuk dimasukkan, setiap panah dapat dijelaskan, dan setiap pertanyaan penelitian dapat dijawab menggunakan data yang tersedia.',

      'Kerangka dapat diperbaiki ketika ditemukan bukti atau informasi baru. Jika perubahan dilakukan setelah melihat hasil analisis, dokumentasikan alasan dan waktunya. Hal ini membantu pembaca membedakan hipotesis yang direncanakan sejak awal dengan temuan eksploratif.',
    ],
  ],

  example:
    `Contoh penyusunan kerangka penelitian tesis

    Judul:
    Association between caregiving time,
    dietary habits, and physical activity
    among older women.

    1. Populasi penelitian

    Perempuan lanjut usia.

    2. Exposure

    Caregiving time.
    Durasi merawat anggota keluarga dalam
    jam per hari.

    3. Outcome

    Dietary habits.
    Contohnya frekuensi konsumsi sayur,
    buah, dan keteraturan sarapan.

    Physical activity.
    Contohnya durasi aktivitas fisik
    rekreasional dalam menit per minggu.

    4. Kandidat confounder

    - Usia
    - Pendidikan
    - Kondisi ekonomi sebelumnya
    - Kondisi kesehatan awal
    - Status pekerjaan sebelumnya

    5. Kandidat mediator

    - Keterbatasan waktu
    - Kelelahan
    - Waktu menyiapkan makanan

    6. Kandidat moderator

    - Dukungan keluarga
    - Ketersediaan bantuan perawatan

    7. Hipotesis penelitian

    Perempuan yang menghabiskan lebih banyak
    waktu untuk merawat keluarga diperkirakan
    memiliki frekuensi konsumsi sayur dan
    aktivitas fisik rekreasional yang lebih rendah.

    8. Rencana analisis

    Mendeskripsikan karakteristik peserta,
    kemudian menganalisis hubungan caregiving
    time dengan masing-masing outcome menggunakan
    model statistik yang sesuai.

    Seluruh peran variabel tersebut merupakan
    contoh asumsi awal yang perlu diperiksa
    melalui literatur dan ketersediaan dataset.`,

  quiz: {
    question:
      'Seorang peneliti menduga bahwa waktu merawat keluarga yang panjang menyebabkan berkurangnya waktu memasak, kemudian berkurangnya waktu memasak memengaruhi konsumsi sayur. Apa peran waktu memasak dalam kerangka tersebut?',

    options: [
      'Exposure, karena merupakan faktor utama yang diteliti.',
      'Confounder, karena harus selalu dikendalikan dalam regresi.',
      'Mediator, karena berada pada jalur antara waktu merawat dan konsumsi sayur.',
      'Outcome utama, karena merupakan hasil akhir penelitian.',
    ],

    answer:
      'Mediator, karena berada pada jalur antara waktu merawat dan konsumsi sayur.',

    explanation:
      'Waktu memasak membantu menjelaskan mekanisme yang mungkin menghubungkan durasi merawat keluarga dengan konsumsi sayur. Jika peneliti ingin memperkirakan pengaruh total waktu merawat, mediator ini tidak otomatis dimasukkan sebagai variabel penyesuaian.',
  },

  glossary: [
    [
      'Research Framework',
      'Gambaran terstruktur mengenai konsep dan hubungan yang mendasari penelitian.',
    ],
    [
      'Theoretical Framework',
      'Kerangka yang menggunakan teori tertentu untuk menjelaskan fenomena penelitian.',
    ],
    [
      'Conceptual Framework',
      'Kerangka yang menggambarkan hubungan antarvariabel dalam penelitian tertentu.',
    ],
    [
      'Construct',
      'Konsep yang ingin dipelajari, seperti kualitas hidup, kelelahan, atau kebiasaan makan.',
    ],
    [
      'Exposure',
      'Faktor utama yang ingin dipelajari hubungannya dengan suatu hasil.',
    ],
    [
      'Outcome',
      'Kondisi atau hasil yang menjadi perhatian penelitian.',
    ],
    [
      'Confounder',
      'Faktor yang dapat mengaburkan hubungan antara exposure dan outcome.',
    ],
    [
      'Mediator',
      'Variabel perantara yang membantu menjelaskan mekanisme suatu hubungan.',
    ],
    [
      'Moderator',
      'Variabel yang membuat hubungan antarvariabel berbeda menurut kelompok atau kondisi tertentu.',
    ],
    [
      'Causal Pathway',
      'Rangkaian proses yang diperkirakan menghubungkan suatu penyebab dengan akibatnya.',
    ],
    [
      'Direct Effect',
      'Pengaruh yang tidak melalui mediator tertentu yang sedang dipelajari.',
    ],
    [
      'Indirect Effect',
      'Pengaruh yang berlangsung melalui satu atau lebih mediator.',
    ],
    [
      'Hypothesis',
      'Dugaan ilmiah yang dapat diperiksa menggunakan data penelitian.',
    ],
    [
      'Operationalization',
      'Proses menerjemahkan konsep menjadi variabel yang dapat diukur.',
    ],
    [
      'DAG (Directed Acyclic Graph)',
      'Diagram berarah tanpa siklus yang digunakan untuk menggambarkan asumsi hubungan kausal antarvariabel.',
    ],
  ],

  takeaways: [
    'Kerangka penelitian membantu menjelaskan apa yang diteliti dan mengapa hubungan tersebut diperkirakan terjadi.',
    'Kerangka teori memberikan dasar pemikiran, sedangkan kerangka konseptual menggambarkan hubungan dalam penelitian tertentu.',
    'Exposure, outcome, confounder, mediator, dan moderator memiliki peran yang berbeda.',
    'Setiap panah perlu memiliki alasan ilmiah yang dapat dijelaskan.',
    'Tidak semua variabel harus dimasukkan ke dalam model regresi.',
    'Kerangka penelitian harus sesuai dengan pertanyaan, alat ukur, desain, dan dataset.',
    'Diagram menggambarkan asumsi ilmiah yang masih perlu diperiksa menggunakan bukti.',
    "DAG adalah asumsi terarah untuk menuntun pengukuran dan adjustment; pemilihan variabel tidak didasarkan hanya pada p-value bivariat.",
  ],
})