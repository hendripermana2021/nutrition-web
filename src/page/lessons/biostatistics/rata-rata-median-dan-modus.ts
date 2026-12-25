
import type { StudyLesson } from '../lessonTypes'

// Pengayaan: Ivo Yuliana (2026), Associations of Caregiving Time with Dietary Habits and Lifestyles Among Japanese Adults, tesis S2 Ehime University.
// Angka yang eksplisit dirujuk ke tabel tesis berasal dari dokumen; seluruh data latihan dan usulan S3 bukan hasil penelitian asli.

const lesson: StudyLesson = {
  topic: 'Rata-rata, Median, dan Modus',
  englishTitle: 'Mean, Median, and Mode',

  introduction:
    'Mean, median, dan modus merupakan ukuran pemusatan data atau measures of central tendency yang digunakan untuk menggambarkan pusat atau nilai yang mewakili sekumpulan data. Mean menggunakan seluruh nilai, median menunjukkan posisi tengah setelah data diurutkan, sedangkan modus menunjukkan nilai atau kategori yang paling sering muncul. Dalam penelitian kesehatan dan gizi, pemilihan ukuran pusat perlu mempertimbangkan jenis variabel, distribusi data, nilai ekstrem, dan tujuan penelitian. Tidak ada satu ukuran pusat yang selalu lebih baik daripada ukuran lainnya.',

  objectives: [
    'Memahami konsep ukuran pemusatan data.',
    'Menghitung mean secara manual.',
    'Menghitung median pada jumlah data ganjil dan genap.',
    'Menentukan modus pada data numerik dan kategorik.',
    'Membedakan mean, median, dan modus.',
    'Memahami pengaruh pencilan terhadap ukuran pusat.',
    'Memahami hubungan ukuran pusat dengan distribusi data.',
    'Memahami konsep weighted mean.',
    'Memilih ukuran pusat berdasarkan jenis variabel.',
    'Membedakan ukuran pemusatan dan penyebaran data.',
    'Membandingkan ukuran pusat antara kelompok penelitian.',
    'Menginterpretasikan ukuran pusat dalam penelitian kesehatan dan gizi.',
    'Mengenali kesalahan umum dalam pelaporan statistik deskriptif.',
    "Memilih mean, median, atau modus untuk jam caregiving dan membedakan median kategori dari batas klinis.",
  ],

  analogy:
    "Bayangkan lima uang saku disusun dari kecil ke besar. Mean adalah hasil membagi total uang secara rata, median uang yang berada di tengah, dan modus jumlah uang yang paling sering muncul. Ketiganya menjawab pertanyaan berbeda.",

  map: [
    'Identifikasi jenis variabel',
    'Periksa kualitas data',
    'Urutkan pengamatan',
    'Hitung mean',
    'Tentukan median',
    'Identifikasi modus',
    'Periksa pencilan',
    'Visualisasikan distribusi',
    'Evaluasi penyebaran',
    'Pilih ukuran pusat',
    'Interpretasikan hasil penelitian',
  ],

  formula:
    'Mean: x̄ = Σxᵢ / n | Median: nilai tengah data terurut | Modus: nilai dengan frekuensi tertinggi',

  sections: [
    {
      title: '1. Apa itu ukuran pemusatan data?',
      paragraphs: [
        'Ukuran pemusatan data merupakan statistik yang digunakan untuk merangkum lokasi pusat suatu kumpulan pengamatan.',
        'Bayangkan seorang peneliti mengumpulkan berat badan dari 500 peserta. Menampilkan seluruh angka dapat menyulitkan pembaca untuk memahami gambaran umum data.',
        'Ukuran pemusatan membantu merangkum ratusan pengamatan menjadi satu atau beberapa angka yang lebih mudah dipahami.',
        'Tiga ukuran pemusatan yang paling umum adalah mean, median, dan modus.',
        'Namun, satu angka tidak dapat menjelaskan seluruh karakteristik distribusi.',
        'Dua kelompok dapat memiliki mean yang sama tetapi penyebaran dan bentuk distribusi yang sangat berbeda.',
      ],
    },
    {
      title: '2. Mean atau rata-rata aritmetika',
      paragraphs: [
        'Mean merupakan jumlah seluruh nilai pengamatan dibagi dengan jumlah pengamatan.',
        'Rumus sample mean adalah x̄ = Σxᵢ / n.',
        'Simbol x̄ dibaca sebagai x-bar dan menunjukkan rata-rata sampel.',
        'Simbol Σ berarti menjumlahkan seluruh nilai.',
        'Simbol n menunjukkan jumlah pengamatan yang digunakan dalam perhitungan.',
        'Mean mempertimbangkan setiap nilai dalam kumpulan data.',
        'Perubahan satu pengamatan dapat menyebabkan perubahan mean.',
      ],
    },
    {
      title: '3. Menghitung mean secara manual',
      paragraphs: [
        'Misalkan terdapat lima pengamatan: 2, 4, 4, 6, dan 9.',
        'Langkah pertama adalah menjumlahkan seluruh nilai: 2 + 4 + 4 + 6 + 9 = 25.',
        'Langkah kedua adalah menghitung jumlah pengamatan, yaitu 5.',
        'Langkah ketiga adalah membagi jumlah nilai dengan jumlah pengamatan.',
        'Mean = 25 / 5 = 5.',
        'Mean tidak harus merupakan salah satu nilai yang benar-benar muncul dalam data.',
        'Pada contoh ini, tidak ada pengamatan bernilai 5, tetapi mean tetap 5.',
      ],
    },
    {
      title: '4. Mean sebagai titik keseimbangan',
      paragraphs: [
        'Mean dapat dibayangkan sebagai titik keseimbangan pada garis bilangan.',
        'Jika setiap pengamatan dianggap sebagai benda dengan berat yang sama, mean merupakan lokasi keseimbangan seluruh benda tersebut.',
        'Nilai yang jauh dari pusat memiliki pengaruh lebih besar terhadap lokasi keseimbangan.',
        'Karena alasan ini, nilai ekstrem dapat menarik mean ke arah tertentu.',
        'Jumlah deviasi setiap pengamatan terhadap mean selalu sama dengan nol, yaitu Σ(xᵢ − x̄) = 0.',
        'Mean juga merupakan nilai yang meminimalkan jumlah kuadrat deviasi seluruh pengamatan.',
      ],
    },
    {
      title: '5. Population mean dan sample mean',
      paragraphs: [
        'Population mean merupakan rata-rata seluruh anggota populasi yang menjadi perhatian.',
        'Population mean biasanya dilambangkan dengan huruf Yunani μ atau mu.',
        'Sample mean merupakan rata-rata pengamatan dalam sampel dan dilambangkan dengan x̄.',
        'Dalam penelitian, population mean sering tidak diketahui karena tidak semua anggota populasi dapat diperiksa.',
        'Sample mean digunakan untuk mengestimasi population mean berdasarkan desain dan asumsi penelitian.',
        'Sample mean dapat berbeda antara satu sampel dan sampel lainnya karena sampling variability.',
      ],
    },
    {
      title: '6. Median atau nilai tengah',
      paragraphs: [
        'Median merupakan ukuran pusat berdasarkan posisi pengamatan setelah seluruh nilai diurutkan.',
        'Median membagi data terurut menjadi dua bagian berdasarkan posisi.',
        'Setidaknya separuh pengamatan berada pada atau di bawah median, dan setidaknya separuh berada pada atau di atas median.',
        'Median tidak bergantung langsung pada besarnya setiap nilai ekstrem.',
        'Karena itu, median sering lebih stabil ketika distribusi memiliki pencilan atau sangat miring.',
        'Median juga dikenal sebagai persentil ke-50 atau P50.',
      ],
    },
    {
      title: '7. Median pada jumlah data ganjil',
      paragraphs: [
        'Jika jumlah pengamatan ganjil, median merupakan nilai yang berada tepat di tengah data terurut.',
        'Misalkan terdapat data: 9, 2, 6, 4, dan 4.',
        'Urutkan data menjadi 2, 4, 4, 6, dan 9.',
        'Jumlah pengamatan adalah 5.',
        'Posisi median adalah (n + 1) / 2 = (5 + 1) / 2 = 3.',
        'Pengamatan pada posisi ketiga adalah 4.',
        'Dengan demikian, median adalah 4.',
      ],
    },
    {
      title: '8. Median pada jumlah data genap',
      paragraphs: [
        'Jika jumlah pengamatan numerik genap, median dihitung sebagai rata-rata dua nilai tengah.',
        'Misalkan terdapat enam pengamatan: 2, 4, 6, 8, 10, dan 12.',
        'Dua posisi tengah adalah posisi ketiga dan keempat.',
        'Nilai pada posisi tersebut adalah 6 dan 8.',
        'Median = (6 + 8) / 2 = 7.',
        'Median tidak harus menjadi salah satu nilai yang benar-benar diamati.',
        'Untuk kategori ordinal, gunakan aturan median yang sesuai dengan urutan kategori dan jangan sembarang merata-ratakan kode kategori.',
      ],
    },
    {
      title: '9. Modus atau nilai paling sering muncul',
      paragraphs: [
        'Modus merupakan nilai atau kategori dengan frekuensi kemunculan tertinggi.',
        'Misalkan terdapat data 2, 4, 4, 6, dan 9.',
        'Nilai 4 muncul dua kali, sedangkan nilai lainnya muncul satu kali.',
        'Oleh karena itu, modus adalah 4.',
        'Modus dapat digunakan pada data numerik, ordinal, maupun nominal.',
        'Contoh data nominal adalah golongan darah, jenis makanan, atau kategori status merokok.',
        'Modus menunjukkan kategori paling umum, tetapi kategori tersebut belum tentu mencakup lebih dari separuh peserta.',
      ],
    },
    {
      title: '10. Unimodal, bimodal, dan multimodal',
      paragraphs: [
        'Data disebut memiliki satu modus apabila hanya terdapat satu nilai dengan frekuensi tertinggi.',
        'Data 1, 2, 2, 3, dan 4 memiliki satu modus, yaitu 2.',
        'Data 1, 2, 2, 3, 3, dan 4 memiliki dua modus, yaitu 2 dan 3.',
        'Jika beberapa nilai memiliki frekuensi tertinggi yang sama, data dapat memiliki beberapa modus.',
        'Jika seluruh nilai muncul dengan frekuensi yang sama, tidak terdapat modus yang menonjol.',
        'Dalam distribusi kontinu, istilah unimodal dan bimodal juga digunakan untuk menggambarkan jumlah puncak kepadatan distribusi.',
        'Puncak distribusi kontinu tidak selalu sama dengan nilai yang paling sering berulang pada sampel.',
      ],
    },
    {
      title: '11. Modus pada data kategorik',
      paragraphs: [
        'Misalkan peneliti mengamati jenis makanan utama dari 100 peserta.',
        'Sebanyak 45 peserta memilih nasi, 30 memilih roti, dan 25 memilih mi.',
        'Modus dari variabel jenis makanan adalah nasi.',
        'Mean jenis makanan tidak dapat dihitung secara bermakna karena kategori tersebut tidak memiliki jarak numerik.',
        'Memberikan kode nasi = 1, roti = 2, dan mi = 3 tidak membuat kategori tersebut menjadi data numerik kuantitatif.',
        'Untuk data nominal, frekuensi dan persentase setiap kategori biasanya lebih informatif daripada hanya melaporkan modus.',
      ],
    },
    {
      title: '12. Pengaruh pencilan terhadap mean',
      paragraphs: [
        'Pencilan atau outlier merupakan pengamatan yang jauh berbeda dari sebagian besar pengamatan lainnya.',
        'Misalkan terdapat data 2, 4, 4, 6, dan 9 dengan mean sebesar 5.',
        'Jika nilai 9 berubah menjadi 100, data menjadi 2, 4, 4, 6, dan 100.',
        'Mean baru adalah 116 / 5 = 23,2.',
        'Sebagian besar pengamatan masih berada antara 2 dan 6, tetapi mean meningkat menjadi 23,2.',
        'Mean sangat dipengaruhi nilai ekstrem karena seluruh nilai masuk ke dalam perhitungan.',
        'Pencilan tidak boleh langsung dihapus karena dapat merupakan pengamatan yang valid.',
      ],
    },
    {
      title: '13. Pengaruh pencilan terhadap median',
      paragraphs: [
        'Median lebih tahan terhadap nilai ekstrem karena ditentukan berdasarkan posisi data.',
        'Pada data 2, 4, 4, 6, dan 9, median adalah 4.',
        'Setelah nilai terakhir berubah menjadi 100, median tetap 4.',
        'Perubahan besar pada satu pengamatan tidak selalu mengubah posisi tengah.',
        'Namun, median tetap dapat berubah apabila perubahan data memengaruhi urutan atau posisi tengah.',
        'Median disebut sebagai ukuran pusat yang relatif robust terhadap pencilan.',
      ],
    },
    {
      title: '14. Distribusi simetris',
      paragraphs: [
        'Distribusi simetris memiliki bentuk yang relatif seimbang pada kedua sisi pusatnya.',
        'Pada distribusi normal teoretis, mean, median, dan modus berada pada lokasi yang sama.',
        'Contohnya adalah distribusi normal dengan mean 70 dan simpangan baku 10.',
        'Ketiga ukuran pusat distribusi tersebut adalah 70.',
        'Pada sampel nyata yang berasal dari distribusi simetris, mean, median, dan modus belum tentu sama persis karena variasi sampling.',
        'Distribusi simetris juga tidak selalu merupakan distribusi normal.',
      ],
    },
    {
      title: '15. Distribusi miring ke kanan (Right-skewed)',
      paragraphs: [
        'Distribusi right-skewed memiliki ekor yang lebih panjang menuju nilai tinggi.',
        'Sebagian besar pengamatan dapat berada pada nilai rendah atau sedang, sementara sejumlah kecil pengamatan memiliki nilai sangat tinggi.',
        'Mean sering lebih tinggi daripada median pada distribusi miring ke kanan.',
        'Contoh yang sering dijumpai adalah pendapatan, biaya perawatan kesehatan, dan lama rawat inap.',
        'Durasi caregiving dan aktivitas fisik juga dapat memiliki distribusi miring ke kanan, tergantung populasi dan cara pengukurannya.',
        'Median dan interquartile range sering digunakan untuk merangkum distribusi seperti ini.',
        'Hubungan urutan mean, median, dan modus merupakan kecenderungan umum, bukan aturan universal.',
      ],
    },
    {
      title: '16. Distribusi miring ke kiri (Left-skewed)',
      paragraphs: [
        'Distribusi left-skewed memiliki ekor yang lebih panjang menuju nilai rendah.',
        'Sebagian besar pengamatan dapat berada pada nilai tinggi, tetapi beberapa pengamatan memiliki nilai sangat rendah.',
        'Mean sering tertarik ke arah nilai rendah sehingga lebih kecil daripada median.',
        'Contohnya adalah nilai ujian yang sangat mudah, ketika sebagian besar siswa memperoleh nilai tinggi.',
        'Skor kesehatan atau skor kepatuhan diet yang mendekati batas maksimum juga dapat menunjukkan pola serupa.',
        'Bentuk distribusi perlu diperiksa melalui histogram, boxplot, atau visualisasi lainnya.',
      ],
    },
    {
      title: '17. Mean dan median pada data dengan banyak nilai nol',
      paragraphs: [
        'Beberapa variabel kesehatan memiliki banyak pengamatan bernilai nol.',
        'Misalnya, dari lima peserta, durasi aktivitas fisik adalah 0, 0, 0, 60, dan 120 menit per minggu.',
        'Mean aktivitas fisik adalah 36 menit per minggu.',
        'Median adalah 0 menit dan modus juga 0 menit.',
        'Mean menunjukkan jumlah aktivitas yang dirata-ratakan ke seluruh peserta, sedangkan median menunjukkan posisi tengah distribusi.',
        'Kedua ukuran memberikan informasi yang berbeda dan sama-sama dapat berguna.',
        'Proporsi peserta dengan aktivitas nol juga dapat dilaporkan untuk memperjelas karakteristik data.',
      ],
    },
    {
      title: '18. Weighted mean atau rata-rata tertimbang',
      paragraphs: [
        'Weighted mean merupakan rata-rata yang memberikan bobot berbeda kepada setiap nilai.',
        'Rumusnya adalah Σ(wᵢ × xᵢ) / Σwᵢ.',
        'Bobot dapat mewakili frekuensi, jumlah anggota kelompok, atau bobot sampling sesuai desain penelitian.',
        'Misalkan kelompok A memiliki 20 peserta dengan mean 60, sedangkan kelompok B memiliki 80 peserta dengan mean 80.',
        'Rata-rata sederhana dari kedua mean adalah (60 + 80) / 2 = 70.',
        'Namun, rata-rata gabungan seluruh peserta adalah (20 × 60 + 80 × 80) / 100 = 76.',
        'Mean kelompok yang lebih besar memberikan kontribusi lebih besar terhadap mean gabungan.',
        'Dalam survei kompleks, bobot sampling dan metode estimasi ketidakpastian harus mengikuti desain survei.',
      ],
    },
    {
      title: '19. Trimmed mean',
      paragraphs: [
        'Trimmed mean merupakan rata-rata yang dihitung setelah mengeluarkan persentase tertentu dari kedua ujung data terurut.',
        'Metode ini dapat mengurangi pengaruh nilai ekstrem.',
        'Misalnya, 10 persen trimmed mean mengeluarkan sekitar 10 persen nilai terendah dan 10 persen nilai tertinggi sebelum menghitung mean.',
        'Trimmed mean berbeda dari median karena masih menggunakan beberapa nilai dalam perhitungan rata-rata.',
        'Persentase trimming perlu ditentukan dan dilaporkan secara transparan.',
        'Metode ini bukan alasan untuk menghapus pengamatan yang tidak sesuai dengan hasil yang diharapkan.',
      ],
    },
    {
      title: '20. Geometric mean',
      paragraphs: [
        'Geometric mean atau rata-rata geometrik merupakan ukuran pusat yang dapat digunakan untuk nilai positif dengan karakteristik multiplikatif.',
        'Geometric mean dihitung sebagai akar pangkat n dari hasil perkalian seluruh nilai.',
        'Secara komputasi, geometric mean dapat dihitung dengan mengambil eksponensial dari rata-rata logaritma nilai.',
        'Misalkan terdapat nilai 1, 10, dan 100. Geometric mean adalah 10, sedangkan arithmetic mean adalah 37.',
        'Geometric mean dapat berguna untuk konsentrasi biomarker tertentu atau data yang sesuai dengan model log-normal.',
        'Metode ini tidak dapat langsung diterapkan melalui logaritma biasa pada nilai nol atau negatif.',
        'Pemilihan geometric mean harus sesuai dengan pertanyaan penelitian dan skala pengukuran.',
      ],
    },
    {
      title: '21. Memilih ukuran pusat berdasarkan jenis data',
      paragraphs: [
        'Untuk data nominal, gunakan frekuensi, persentase, dan bila diperlukan modus.',
        'Untuk data ordinal, median dan distribusi frekuensi sering memberikan ringkasan yang bermakna.',
        'Untuk data numerik, mean dan median dapat digunakan sesuai tujuan analisis.',
        'Mean sering sesuai ketika peneliti ingin mengetahui rata-rata aritmetika atau total yang dirata-ratakan per peserta.',
        'Median sering sesuai ketika peneliti ingin menggambarkan nilai tipikal pada distribusi yang sangat miring.',
        'Pemilihan mean atau median tidak boleh hanya didasarkan pada hasil uji normalitas.',
        'Pertanyaan penelitian dan parameter yang ingin diestimasi tetap menjadi pertimbangan utama.',
      ],
    },
    {
      title: '22. Ukuran pusat dan ukuran penyebaran',
      paragraphs: [
        'Ukuran pusat menjelaskan lokasi data, sedangkan ukuran penyebaran menjelaskan seberapa bervariasi pengamatan.',
        'Misalkan kelompok A memiliki data 49, 50, dan 51.',
        'Kelompok B memiliki data 10, 50, dan 90.',
        'Kedua kelompok memiliki mean dan median yang sama, yaitu 50.',
        'Namun, kelompok B memiliki penyebaran yang jauh lebih besar.',
        'Mean sering dilaporkan bersama standard deviation atau SD.',
        'Median sering dilaporkan bersama interquartile range atau IQR.',
        'Ukuran pusat saja tidak cukup untuk menggambarkan keseluruhan distribusi.',
      ],
    },
    {
      title: '23. Mean, standard deviation, dan standard error',
      paragraphs: [
        'Mean menunjukkan rata-rata pengamatan.',
        'Standard deviation menunjukkan penyebaran pengamatan di sekitar mean.',
        'Standard error menunjukkan ketidakpastian atau variasi sampling dari suatu estimator.',
        'Untuk sample mean dari pengamatan independen dengan asumsi yang sesuai, standard error dapat diperkirakan menggunakan SD / √n.',
        'SD dan SE tidak memiliki interpretasi yang sama.',
        'Jika tujuan laporan adalah menggambarkan variasi karakteristik peserta, SD biasanya lebih sesuai daripada SE.',
        'Confidence interval dapat digunakan untuk menggambarkan ketidakpastian estimasi population mean.',
      ],
    },
    {
      title: '24. Mean dan median pada boxplot',
      paragraphs: [
        'Boxplot merupakan visualisasi yang merangkum distribusi menggunakan kuartil dan ukuran penyebaran.',
        'Garis di dalam kotak biasanya menunjukkan median.',
        'Batas bawah kotak menunjukkan kuartil pertama atau Q1.',
        'Batas atas kotak menunjukkan kuartil ketiga atau Q3.',
        'Interquartile range dihitung sebagai Q3 − Q1.',
        'Mean dapat ditambahkan sebagai simbol terpisah, tetapi bukan bagian wajib dari boxplot.',
        'Boxplot membantu membandingkan pusat, penyebaran, dan kemungkinan pencilan antara kelompok.',
      ],
    },
    {
      title: '25. Data hilang (Missing Data)',
      paragraphs: [
        'Data hilang terjadi ketika nilai suatu variabel tidak tersedia untuk peserta tertentu.',
        'Nilai hilang tidak boleh secara otomatis diganti dengan nol.',
        'Nol dapat merupakan nilai pengamatan yang valid, misalnya nol menit aktivitas fisik.',
        'Mean dari nilai yang tersedia dihitung menggunakan jumlah pengamatan yang tidak hilang.',
        'Misalnya, data 2, 4, missing, dan 6 memiliki mean 12 / 3 = 4 berdasarkan nilai yang tersedia.',
        'Mengabaikan data hilang dapat menyebabkan bias jika peserta dengan data hilang berbeda secara sistematis.',
        'Jumlah data yang tersedia dan jumlah data hilang perlu dilaporkan.',
      ],
    },
    {
      title: '26. Ukuran pusat dalam penelitian gizi',
      paragraphs: [
        'Dalam penelitian gizi, mean dapat digunakan untuk menggambarkan rata-rata asupan energi, berat badan, atau skor pola makan.',
        'Median dapat digunakan untuk menggambarkan asupan zat gizi yang sangat miring atau durasi aktivitas dengan pencilan tinggi.',
        'Modus dapat digunakan untuk mengidentifikasi kategori makanan atau kebiasaan yang paling umum.',
        'Peneliti harus mempertimbangkan satuan pengukuran, kualitas instrumen, variasi harian, dan karakteristik peserta.',
        'Rata-rata asupan dari satu hari pengukuran belum tentu menggambarkan asupan biasa setiap individu.',
        'Pemilihan ringkasan statistik harus mengikuti tujuan dan desain penelitian.',
      ],
    },
    {
      title: '27. Membandingkan ukuran pusat antara kelompok',
      paragraphs: [
        'Peneliti dapat membandingkan mean atau median antara kelompok dengan karakteristik berbeda.',
        'Misalnya, kelompok caregiving tinggi memiliki mean aktivitas fisik 120 menit per minggu, sedangkan kelompok caregiving rendah memiliki mean 180 menit per minggu.',
        'Selisih mean kelompok tinggi terhadap rendah adalah −60 menit per minggu.',
        'Selisih tersebut merupakan ringkasan deskriptif sebelum mempertimbangkan ketidakpastian dan kovariat.',
        'Perbandingan median menjawab pertanyaan mengenai perbedaan posisi tengah distribusi.',
        'Perbedaan mean tidak selalu sama dengan perbedaan median.',
        'Perbandingan kelompok tidak otomatis membuktikan hubungan sebab-akibat.',
      ],
    },
    {
      title: '28. Cara melaporkan ukuran pusat dalam jurnal',
      paragraphs: [
        'Ukuran pusat perlu dilaporkan bersama satuan pengukuran dan jumlah peserta yang dianalisis.',
        'Contoh pelaporan mean dan SD adalah usia 68,5 tahun dengan SD 5,2 tahun.',
        'Contoh pelaporan median dan kuartil adalah durasi caregiving 3,5 jam per hari dengan Q1 sebesar 2 jam dan Q3 sebesar 6 jam.',
        'Dalam tabel, format Median (Q1, Q3) dapat digunakan untuk menghindari ambiguitas.',
        'Data kategorik umumnya dilaporkan sebagai jumlah dan persentase, misalnya 45 peserta atau 45 persen.',
        'Jika ukuran pusat digunakan untuk estimasi populasi, confidence interval dapat memberikan informasi tambahan mengenai presisi.',
      ],
    },
    {
      title: '29. Kesalahan umum dalam menggunakan ukuran pusat',
      paragraphs: [
        'Menganggap mean selalu merupakan nilai yang paling sering muncul.',
        'Menghitung median tanpa mengurutkan data.',
        'Menghitung mean dari kode kategori nominal.',
        'Menganggap mean yang sama menunjukkan distribusi yang sama.',
        'Menghapus pencilan tanpa memeriksa validitasnya.',
        'Menganggap median selalu lebih baik daripada mean.',
        'Menghitung rata-rata beberapa kelompok tanpa mempertimbangkan ukuran kelompok.',
        'Mengganti seluruh missing value dengan nol.',
        'Melaporkan ukuran pusat tanpa informasi penyebaran atau jumlah pengamatan.',
      ],
    },
    {
      title: "Studi kasus tesis S2 dan pengembangan S3",
      paragraphs: [
        "Tesis Ivo Yuliana (2026, Assessment of caregiving) menilai rata-rata jam caregiving per minggu untuk orang tua dan pasangan. Studi 1 menggunakan kategori non-caregiver, <7, dan ≥7 jam/minggu dengan batas 7 jam berdasarkan median caregiver. Studi 2 kategori orang tua adalah non-caregiver, <7, 7–<21 dan ≥21 jam/minggu. Batas tersebut merupakan pengelompokan penelitian, bukan ambang diagnostik atau jaminan risiko meningkat pada jam tertentu.",
        "Contoh simulasi jam/minggu lima peserta: 0, 0, 7, 14, 49. Mean = 70/5=14 jam; median=7 jam; modus=0 jam. Jika melihat hanya tiga caregiver pada contoh tersebut, median caregiver=14 jam. Ini menunjukkan bahwa median semua peserta dan median di antara caregiver dapat berbeda. Angka ini bukan data peserta atau nilai median tesis.",
        "Mean asupan dan aktivitas fisik yang dilaporkan dalam Tabel 1–2 merupakan estimasi tersesuaikan. Tidak dapat menghitung median, modus, kuartil, atau distribusi individual dari mean kelompok itu saja. Untuk S3 simpan data jam asli, jelaskan nol yang benar dan data hilang, serta laporkan ukuran pemusatan yang sesuai bentuk distribusi dan tujuan.",
        "Rujukan: WHO (2006), bab 4, hlm. 67–69; FAO (2018), bab 3.1 dan 3.9; tesis, Assessment of caregiving serta Tabel 1–2.",
      ],
      points: [
        "Latihan SAS: hitung mean dan median jam caregiving untuk semua peserta simulasi dan untuk caregiver saja, lalu jelaskan mengapa berbeda.",
        "Latihan: apakah median dari 0, 0, 7, 14, 49 adalah nilai median tesis? Tidak; ini data buatan.",
      ],
    },
  ],

  example:
    'Dalam penelitian hipotetis mengenai caregiving time pada tujuh wanita lanjut usia, diperoleh durasi caregiving sebesar 1, 2, 2, 3, 4, 5, dan 11 jam per hari. Jumlah seluruh durasi adalah 28 jam sehingga mean adalah 28/7 = 4 jam per hari. Median adalah nilai pada posisi keempat, yaitu 3 jam per hari. Modus adalah 2 jam per hari karena muncul dua kali. Mean lebih tinggi daripada median karena terdapat satu peserta dengan durasi caregiving yang relatif tinggi. Median dapat membantu menggambarkan durasi tipikal, sedangkan mean tetap berguna untuk memahami rata-rata beban waktu caregiving seluruh peserta. Kedua ukuran sebaiknya dipertimbangkan bersama distribusi dan tujuan penelitian.',

  takeaways: [
    'Mean, median, dan modus merupakan ukuran pemusatan data.',
    'Mean menggunakan seluruh nilai pengamatan.',
    'Mean sensitif terhadap nilai ekstrem.',
    'Median ditentukan berdasarkan posisi tengah data terurut.',
    'Median relatif tahan terhadap pencilan.',
    'Modus menunjukkan nilai atau kategori dengan frekuensi tertinggi.',
    'Data dapat memiliki satu modus atau beberapa modus.',
    'Mean dan median tidak harus merupakan nilai yang muncul dalam data.',
    'Mean dan median dapat berbeda pada distribusi miring.',
    'Distribusi simetris tidak selalu merupakan distribusi normal.',
    'Weighted mean mempertimbangkan bobot setiap nilai.',
    'Mean dan median menjawab pertanyaan yang berbeda.',
    'Ukuran pusat perlu dilaporkan bersama ukuran penyebaran.',
    'Mean sering dilaporkan bersama SD.',
    'Median sering dilaporkan bersama Q1 dan Q3.',
    'Data kategorik biasanya dirangkum menggunakan frekuensi dan persentase.',
    'Missing value berbeda dari nilai nol.',
    'Pencilan perlu diperiksa, bukan otomatis dihapus.',
    'Ukuran pusat yang sama tidak menjamin distribusi yang sama.',
    'Pemilihan ukuran pusat harus mengikuti tujuan penelitian.',
    "Mean, median dan modus tidak dapat dipertukarkan; definisikan kelompok dan satuan sebelum menghitung.",
  ],

  quiz: {
    question:
      'Terdapat lima pengamatan durasi aktivitas fisik: 20, 30, 30, 40, dan 180 menit. Berapakah mean, median, dan modusnya?',

    options: [
      'Mean = 60, Median = 30, Modus = 30',
      'Mean = 30, Median = 60, Modus = 30',
      'Mean = 60, Median = 40, Modus = 180',
      'Mean = 30, Median = 30, Modus = 60',
    ],

    answer:
      'Mean = 60, Median = 30, Modus = 30',

    explanation:
      'Jumlah seluruh nilai adalah 300 sehingga mean = 300/5 = 60. Median adalah nilai ketiga setelah data diurutkan, yaitu 30. Modus juga 30 karena muncul dua kali. Nilai 180 menarik mean ke atas tanpa mengubah median dan modus.',
  },

  glossary: [
    {
      term: 'Central Tendency',
      definition: 'Ukuran statistik yang menggambarkan lokasi pusat suatu distribusi data.',
    },
    {
      term: 'Arithmetic Mean',
      definition: 'Jumlah seluruh nilai dibagi jumlah pengamatan.',
    },
    {
      term: 'Population Mean',
      definition: 'Rata-rata seluruh anggota populasi yang menjadi perhatian.',
    },
    {
      term: 'Sample Mean',
      definition: 'Rata-rata pengamatan yang terdapat dalam sampel.',
    },
    {
      term: 'Median',
      definition: 'Ukuran pusat berdasarkan posisi tengah data terurut.',
    },
    {
      term: 'Mode',
      definition: 'Nilai atau kategori dengan frekuensi kemunculan tertinggi.',
    },
    {
      term: 'Frequency',
      definition: 'Jumlah kemunculan suatu nilai atau kategori.',
    },
    {
      term: 'Unimodal',
      definition: 'Distribusi dengan satu puncak utama atau data dengan satu modus.',
    },
    {
      term: 'Bimodal',
      definition: 'Distribusi dengan dua puncak atau data dengan dua modus.',
    },
    {
      term: 'Multimodal',
      definition: 'Distribusi atau data yang memiliki beberapa puncak atau modus.',
    },
    {
      term: 'Outlier',
      definition: 'Pengamatan yang relatif jauh dari pola sebagian besar data.',
    },
    {
      term: 'Robust Statistic',
      definition: 'Statistik yang relatif tahan terhadap pengaruh nilai ekstrem atau penyimpangan tertentu.',
    },
    {
      term: 'Symmetric Distribution',
      definition: 'Distribusi yang memiliki bentuk relatif seimbang pada kedua sisi pusatnya.',
    },
    {
      term: 'Right-skewed Distribution',
      definition: 'Distribusi dengan ekor yang lebih panjang menuju nilai tinggi.',
    },
    {
      term: 'Left-skewed Distribution',
      definition: 'Distribusi dengan ekor yang lebih panjang menuju nilai rendah.',
    },
    {
      term: 'Weighted Mean',
      definition: 'Rata-rata yang mempertimbangkan bobot setiap nilai.',
    },
    {
      term: 'Trimmed Mean',
      definition: 'Rata-rata setelah sebagian nilai pada kedua ujung data terurut dikeluarkan.',
    },
    {
      term: 'Geometric Mean',
      definition: 'Ukuran pusat multiplikatif untuk data positif, yang dapat dihitung melalui rata-rata logaritma.',
    },
    {
      term: 'Dispersion',
      definition: 'Tingkat penyebaran atau variasi pengamatan.',
    },
    {
      term: 'Standard Deviation',
      definition: 'Ukuran penyebaran pengamatan di sekitar mean.',
    },
    {
      term: 'Standard Error',
      definition: 'Simpangan baku distribusi sampling suatu estimator atau estimasinya.',
    },
    {
      term: 'Quartile',
      definition: 'Nilai yang membagi distribusi berdasarkan posisi seperempatnya.',
    },
    {
      term: 'Interquartile Range',
      definition: 'Selisih antara kuartil ketiga dan kuartil pertama.',
    },
    {
      term: 'Percentile',
      definition: 'Ukuran posisi suatu nilai dalam distribusi.',
    },
    {
      term: 'Boxplot',
      definition: 'Visualisasi distribusi berdasarkan median, kuartil, whisker, dan kemungkinan pencilan.',
    },
    {
      term: 'Missing Data',
      definition: 'Nilai pengamatan yang tidak tersedia atau tidak tercatat.',
    },
  ],
}

export default lesson
