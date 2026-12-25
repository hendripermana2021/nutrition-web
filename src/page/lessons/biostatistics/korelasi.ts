
import type { StudyLesson } from '../lessonTypes'

// Pengayaan: Ivo Yuliana (2026), Associations of Caregiving Time with Dietary Habits and Lifestyles Among Japanese Adults, tesis S2 Ehime University.
// Angka yang eksplisit dirujuk ke tabel tesis adalah hasil terpublikasi dalam dokumen tersebut; data latihan adalah simulasi, bukan data individual tesis.

const lesson: StudyLesson = {
  topic: 'Korelasi',
  englishTitle: 'Correlation',

  introduction:
    'Korelasi adalah ukuran statistik yang digunakan untuk memahami arah dan kekuatan hubungan antara dua variabel. Misalnya, apakah seseorang yang lebih banyak berolahraga cenderung memiliki tekanan darah yang lebih rendah? Apakah semakin lama waktu caregiving berkaitan dengan semakin sedikit aktivitas fisik? Korelasi membantu merangkum pola hubungan tersebut menjadi sebuah koefisien. Dua metode yang umum digunakan adalah korelasi Pearson untuk hubungan linear dan korelasi Spearman untuk hubungan monoton berdasarkan peringkat. Meskipun korelasi membantu menemukan pola dalam data, korelasi tidak secara otomatis membuktikan hubungan sebab-akibat.',

  objectives: [
    'Memahami pengertian dan tujuan korelasi.',
    'Membaca scatterplot untuk mengenali hubungan antarvariabel.',
    'Membedakan korelasi positif, negatif, dan mendekati nol.',
    'Memahami arah dan kekuatan koefisien korelasi.',
    'Memahami konsep covariance.',
    'Menghitung korelasi Pearson secara sederhana.',
    'Memahami cara kerja korelasi Spearman.',
    'Membedakan hubungan linear dan monoton.',
    'Memilih Pearson atau Spearman sesuai karakteristik data.',
    'Memahami pengaruh pencilan terhadap korelasi.',
    'Memahami pengaruh pembatasan rentang data.',
    'Menafsirkan confidence interval dan p-value korelasi.',
    'Membedakan korelasi dari hubungan sebab-akibat.',
    'Menerapkan analisis korelasi dalam penelitian kesehatan dan gizi.',
    "Menghitung korelasi dari data individual simulasi serta mengenali mengapa mean per kategori tesis tidak cukup.",
  ],

  analogy:
    "Jika jam belajar dan nilai ujian cenderung meningkat bersama, kedua variabel memiliki hubungan positif. Korelasi mengukur arah dan kekuatan pola tersebut, bukan siapa yang menyebabkan siapa.",

  map: [
    'Tentukan dua variabel',
    'Kumpulkan pasangan pengamatan',
    'Buat scatterplot',
    'Periksa arah hubungan',
    'Periksa bentuk hubungan',
    'Identifikasi pencilan',
    'Pilih Pearson atau Spearman',
    'Hitung koefisien korelasi',
    'Evaluasi ketidakpastian',
    'Interpretasikan dalam konteks penelitian',
  ],

  formula:
    'Pearson: r = Σ[(xi − x̄)(yi − ȳ)] / √[Σ(xi − x̄)² × Σ(yi − ȳ)²] | Spearman tanpa ties: rs = 1 − 6Σdi² / [n(n² − 1)]',

  sections: [
    {
      title: '1. Apa itu korelasi?',
      paragraphs: [
        'Korelasi merupakan ukuran statistik yang menggambarkan bagaimana dua variabel cenderung berubah bersama.',
        'Misalnya, peneliti mengukur durasi tidur dan tingkat konsentrasi pada 100 mahasiswa.',
        'Jika mahasiswa yang tidur lebih lama cenderung memiliki konsentrasi lebih tinggi, kedua variabel tersebut mungkin memiliki korelasi positif.',
        'Korelasi membantu merangkum pola hubungan dari banyak pasangan pengamatan menjadi sebuah angka.',
        'Korelasi tidak menunjukkan bahwa setiap individu mengikuti pola yang sama.',
      ],
    },
    {
      title: '2. Pasangan pengamatan',
      paragraphs: [
        'Analisis korelasi membutuhkan pasangan nilai dari dua variabel yang berasal dari unit pengamatan yang sesuai.',
        'Misalnya, setiap peserta penelitian memiliki satu nilai durasi caregiving dan satu nilai aktivitas fisik.',
        'Kedua nilai tersebut harus dipasangkan berdasarkan peserta yang sama.',
        'Mengurutkan salah satu variabel secara terpisah dapat merusak pasangan data dan menghasilkan korelasi yang salah.',
        'Jumlah pasangan pengamatan yang digunakan biasanya dilambangkan dengan n.',
      ],
    },
    {
      title: '3. Scatterplot',
      paragraphs: [
        'Scatterplot atau diagram pencar menampilkan pasangan nilai dua variabel menggunakan titik-titik pada grafik.',
        'Sumbu horizontal menunjukkan variabel X dan sumbu vertikal menunjukkan variabel Y.',
        'Setiap titik mewakili satu pasangan pengamatan.',
        'Scatterplot membantu mengidentifikasi arah hubungan, kekuatan pola, hubungan nonlinear, pencilan, dan kelompok data.',
        'Peneliti sebaiknya memeriksa scatterplot sebelum menghitung dan menafsirkan korelasi.',
      ],
    },
    {
      title: '4. Korelasi positif',
      paragraphs: [
        'Korelasi positif terjadi ketika nilai X yang lebih tinggi cenderung berkaitan dengan nilai Y yang lebih tinggi.',
        'Misalnya, tinggi badan dan berat badan dapat memiliki korelasi positif pada kelompok orang dewasa tertentu.',
        'Pada scatterplot, titik-titik secara umum membentuk pola dari kiri bawah menuju kanan atas.',
        'Korelasi positif tidak berarti seluruh pengamatan harus mengikuti pola tersebut secara sempurna.',
        'Tanda positif menunjukkan arah hubungan, bukan bahwa hubungan tersebut selalu menguntungkan.',
      ],
    },
    {
      title: '5. Korelasi negatif',
      paragraphs: [
        'Korelasi negatif terjadi ketika nilai X yang lebih tinggi cenderung berkaitan dengan nilai Y yang lebih rendah.',
        'Misalnya, durasi perilaku sedentari dapat berkorelasi negatif dengan durasi aktivitas fisik.',
        'Pada scatterplot, titik-titik secara umum membentuk pola dari kiri atas menuju kanan bawah.',
        'Tanda negatif menunjukkan arah hubungan yang berlawanan.',
        'Korelasi negatif tidak berarti hubungan tersebut lebih lemah daripada korelasi positif.',
      ],
    },
    {
      title: '6. Korelasi mendekati nol',
      paragraphs: [
        'Koefisien Pearson yang mendekati nol menunjukkan bahwa hubungan linear yang terukur relatif kecil.',
        'Hal tersebut tidak membuktikan bahwa kedua variabel tidak memiliki hubungan sama sekali.',
        'Sebagai contoh, hubungan berbentuk U dapat menghasilkan korelasi Pearson nol meskipun terdapat pola nonlinear yang sangat jelas.',
        'Korelasi nol juga tidak secara umum membuktikan bahwa kedua variabel saling independen.',
        'Scatterplot diperlukan untuk membedakan tidak adanya pola linear dari tidak adanya pola hubungan.',
      ],
    },
    {
      title: '7. Rentang koefisien korelasi',
      paragraphs: [
        'Koefisien korelasi Pearson dan Spearman berada antara −1 dan +1 apabila dapat dihitung.',
        'Nilai +1 pada Pearson menunjukkan hubungan linear positif sempurna.',
        'Nilai −1 pada Pearson menunjukkan hubungan linear negatif sempurna.',
        'Nilai +1 atau −1 pada Spearman menunjukkan kesesuaian peringkat monoton sempurna.',
        'Semakin dekat nilai absolut koefisien ke satu, semakin kuat pola yang dirangkum oleh metode tersebut.',
        'Jika salah satu variabel tidak memiliki variasi, koefisien korelasi tidak terdefinisi.',
      ],
    },
    {
      title: '8. Arah dan kekuatan korelasi',
      paragraphs: [
        'Tanda koefisien menunjukkan arah hubungan, sedangkan nilai absolutnya menggambarkan kekuatan pola hubungan yang diukur.',
        'Korelasi +0,80 dan −0,80 memiliki kekuatan yang sama, tetapi arah yang berbeda.',
        'Sebagai ilustrasi, korelasi 0,10 dapat menggambarkan hubungan linear yang kecil, sedangkan 0,90 menggambarkan hubungan linear yang sangat kuat.',
        'Tidak terdapat batas universal yang berlaku untuk semua bidang dalam menentukan korelasi lemah, sedang, atau kuat.',
        'Korelasi yang relatif kecil dapat tetap penting dalam penelitian kesehatan masyarakat apabila memiliki implikasi pada populasi yang besar.',
      ],
    },
    {
      title: '9. Memahami covariance',
      paragraphs: [
        'Covariance atau kovarians menggambarkan bagaimana dua variabel cenderung menyimpang dari rata-ratanya secara bersama-sama.',
        'Covariance positif menunjukkan bahwa nilai di atas rata-rata X cenderung berpasangan dengan nilai di atas rata-rata Y, dan sebaliknya.',
        'Covariance negatif menunjukkan bahwa penyimpangan kedua variabel cenderung berlawanan arah.',
        'Besarnya covariance dipengaruhi oleh satuan pengukuran kedua variabel.',
        'Korelasi Pearson menstandardisasi covariance menggunakan simpangan baku kedua variabel sehingga menghasilkan koefisien tanpa satuan.',
      ],
    },
    {
      title: '10. Pearson correlation',
      paragraphs: [
        'Pearson correlation coefficient digunakan untuk mengukur arah dan kekuatan hubungan linear antara dua variabel numerik.',
        'Koefisien korelasi sampel dilambangkan dengan r, sedangkan koefisien populasi biasanya dilambangkan dengan ρ.',
        'Pearson membandingkan penyimpangan setiap pasangan nilai terhadap rata-rata masing-masing variabel.',
        'Jika kedua variabel memiliki penyimpangan yang searah, koefisien cenderung positif.',
        'Jika penyimpangannya berlawanan arah, koefisien cenderung negatif.',
        'Pearson dapat dihitung tanpa mengharuskan kedua variabel berdistribusi normal, tetapi metode inferensi klasik memiliki asumsi tambahan.',
      ],
    },
    {
      title: '11. Menghitung Pearson secara manual',
      paragraphs: [
        'Misalkan terdapat lima siswa dengan waktu belajar X sebesar 1, 2, 3, 4, dan 5 jam.',
        'Nilai ujian Y masing-masing adalah 50, 60, 55, 80, dan 90.',
        'Rata-rata X adalah 3 dan rata-rata Y adalah 67.',
        'Hitung penyimpangan setiap nilai X dan Y terhadap rata-ratanya.',
        'Jumlah perkalian penyimpangan X dan Y adalah 100.',
        'Jumlah kuadrat penyimpangan X adalah 10 dan jumlah kuadrat penyimpangan Y adalah 1180.',
        'Koefisien Pearson adalah 100 dibagi akar dari 10 × 1180, yaitu sekitar 0,921.',
        'Hasil tersebut menunjukkan pola hubungan linear positif yang kuat pada lima pasangan data ilustratif ini.',
      ],
    },
    {
      title: '12. Korelasi bersifat simetris',
      paragraphs: [
        'Korelasi antara X dan Y sama dengan korelasi antara Y dan X.',
        'Jika korelasi antara berat badan dan tinggi badan adalah 0,70, menukar kedua variabel tetap menghasilkan korelasi 0,70.',
        'Korelasi tidak menetapkan variabel independen dan variabel dependen.',
        'Berbeda dengan regresi, korelasi tidak menentukan outcome yang akan diprediksi.',
        'Sifat simetris ini merupakan salah satu alasan korelasi tidak menunjukkan arah sebab-akibat.',
      ],
    },
    {
      title: '13. Pengaruh satuan pengukuran',
      paragraphs: [
        'Korelasi Pearson tidak memiliki satuan.',
        'Mengubah tinggi badan dari meter menjadi sentimeter tidak mengubah koefisien korelasi.',
        'Mengubah berat badan dari kilogram menjadi gram juga tidak mengubah koefisien korelasi.',
        'Penambahan konstanta dan perkalian dengan faktor positif tidak mengubah Pearson correlation.',
        'Perkalian salah satu variabel dengan faktor negatif membalik tanda korelasi.',
        'Transformasi nonlinear dapat mengubah nilai korelasi Pearson.',
      ],
    },
    {
      title: '14. Spearman rank correlation',
      paragraphs: [
        'Spearman correlation merupakan metode korelasi yang menggunakan peringkat nilai, bukan langsung menggunakan nilai asli.',
        'Setiap nilai diurutkan dan diberikan peringkat berdasarkan posisinya.',
        'Korelasi Spearman kemudian dihitung sebagai korelasi Pearson antara peringkat kedua variabel.',
        'Spearman merangkum arah dan kekuatan hubungan monoton.',
        'Spearman dapat digunakan untuk data ordinal maupun numerik yang dapat diurutkan secara bermakna.',
        'Karena menggunakan peringkat, Spearman umumnya kurang sensitif terhadap besarnya nilai ekstrem dibandingkan Pearson.',
      ],
    },
    {
      title: '15. Apa itu hubungan monoton?',
      paragraphs: [
        'Hubungan monoton terjadi ketika satu variabel cenderung terus meningkat atau terus menurun ketika variabel lainnya meningkat.',
        'Hubungan monoton tidak harus berbentuk garis lurus.',
        'Sebagai contoh, X memiliki nilai 1, 2, 3, 4, dan 5, sedangkan Y memiliki nilai 1, 4, 9, 16, dan 25.',
        'Hubungan tersebut berbentuk kurva, tetapi Y selalu meningkat ketika X meningkat.',
        'Spearman correlation untuk contoh tersebut adalah +1 karena urutan peringkatnya sama.',
        'Pearson correlation tidak mencapai +1 karena hubungan tersebut tidak berbentuk garis lurus sempurna.',
      ],
    },
    {
      title: '16. Menghitung Spearman secara manual',
      paragraphs: [
        'Misalkan peringkat X adalah 1, 2, 3, 4, dan 5.',
        'Peringkat Y masing-masing adalah 1, 3, 2, 5, dan 4.',
        'Selisih peringkat d adalah 0, −1, 1, −1, dan 1.',
        'Kuadratkan setiap selisih peringkat sehingga diperoleh 0, 1, 1, 1, dan 1.',
        'Jumlah kuadrat selisih peringkat adalah 4.',
        'Karena tidak terdapat peringkat yang sama, rumus sederhana Spearman dapat digunakan.',
        'Hasilnya adalah rs = 1 − (6 × 4) / (5 × (25 − 1)) = 0,80.',
        'Hasil tersebut menunjukkan hubungan monoton positif pada data ilustratif.',
      ],
    },
    {
      title: '17. Peringkat yang sama atau ties',
      paragraphs: [
        'Dalam penelitian nyata, beberapa peserta dapat memiliki nilai yang sama.',
        'Sebagai contoh, tiga peserta dapat memiliki skor dietary habits yang sama.',
        'Nilai yang sama biasanya diberikan rata-rata dari peringkat yang seharusnya mereka tempati.',
        'Jika dua nilai menempati peringkat kedua dan ketiga, keduanya diberikan peringkat 2,5.',
        'Rumus sederhana Spearman berdasarkan jumlah kuadrat selisih peringkat tidak dapat langsung digunakan tanpa penyesuaian ketika terdapat ties.',
        'Menghitung Pearson correlation pada average ranks merupakan pendekatan umum untuk memperoleh Spearman correlation dengan ties.',
      ],
    },
    {
      title: '18. Memilih Pearson atau Spearman',
      paragraphs: [
        'Pearson sesuai ketika tujuan penelitian adalah merangkum hubungan linear antara dua variabel numerik.',
        'Spearman sesuai ketika tujuan penelitian adalah merangkum hubungan monoton berdasarkan urutan nilai.',
        'Spearman juga dapat digunakan ketika salah satu atau kedua variabel berskala ordinal.',
        'Jika hubungan berbentuk kurva monoton, Spearman dapat menangkap pola yang tidak dirangkum secara sempurna oleh Pearson.',
        'Jika hubungan berbentuk U, Pearson maupun Spearman dapat menghasilkan koefisien mendekati nol.',
        'Pemilihan metode tidak sebaiknya hanya berdasarkan apakah hasil uji normalitas signifikan atau tidak.',
      ],
    },
    {
      title: '19. Kendall tau',
      paragraphs: [
        'Kendall tau merupakan ukuran asosiasi berdasarkan kesesuaian urutan pasangan pengamatan.',
        'Metode ini membandingkan apakah urutan dua pengamatan pada variabel X sesuai dengan urutannya pada variabel Y.',
        'Pasangan dengan urutan yang sesuai disebut concordant pair, sedangkan pasangan dengan urutan berlawanan disebut discordant pair.',
        'Kendall tau-b memperhitungkan ties dan dapat digunakan untuk data ordinal.',
        'Nilai Kendall tau tidak dapat langsung dibandingkan dengan Pearson atau Spearman menggunakan batas kekuatan yang sama.',
      ],
    },
    {
      title: '20. Pengaruh pencilan',
      paragraphs: [
        'Outlier merupakan pengamatan yang memiliki karakteristik tidak biasa dibandingkan pengamatan lainnya.',
        'Satu pengamatan ekstrem dapat meningkatkan, menurunkan, atau membalik arah korelasi Pearson.',
        'Spearman biasanya kurang sensitif terhadap besarnya nilai ekstrem karena menggunakan peringkat.',
        'Namun, Spearman tetap dapat dipengaruhi oleh pengamatan ekstrem dan perubahan urutan data.',
        'Peneliti perlu memeriksa penyebab pencilan sebelum memutuskan bagaimana menanganinya.',
        'Pengamatan tidak boleh dihapus hanya karena menghasilkan korelasi yang tidak sesuai dengan hipotesis penelitian.',
      ],
    },
    {
      title: '21. Pembatasan rentang data',
      paragraphs: [
        'Range restriction terjadi ketika sampel hanya mencakup sebagian kecil rentang nilai yang terdapat dalam populasi target.',
        'Misalnya, hubungan usia dan aktivitas fisik dipelajari hanya pada peserta berusia 65 hingga 67 tahun.',
        'Variasi usia dalam sampel tersebut lebih kecil dibandingkan penelitian yang mencakup usia 60 hingga 90 tahun.',
        'Dalam banyak kondisi, pembatasan rentang dapat memperlemah korelasi yang terukur.',
        'Namun, pengaruh seleksi terhadap korelasi bergantung pada struktur data dan tidak selalu berupa penurunan.',
        'Hasil korelasi perlu ditafsirkan sesuai karakteristik dan rentang nilai sampel.',
      ],
    },
    {
      title: '22. Pengaruh kesalahan pengukuran',
      paragraphs: [
        'Variabel penelitian tidak selalu dapat diukur secara sempurna.',
        'Misalnya, durasi caregiving dapat diukur menggunakan kuesioner berdasarkan ingatan peserta.',
        'Kesalahan pengukuran acak yang independen dalam model pengukuran klasik dapat memperlemah korelasi yang terukur.',
        'Kesalahan pengukuran sistematis atau kesalahan yang berkaitan antarvariabel dapat memengaruhi korelasi dengan cara yang berbeda.',
        'Peneliti perlu mempertimbangkan validitas dan reliabilitas instrumen sebelum menafsirkan hasil.',
      ],
    },
    {
      title: '23. Ukuran sampel dan ketidakpastian',
      paragraphs: [
        'Koefisien korelasi dari sampel merupakan estimasi terhadap hubungan pada populasi.',
        'Sampel yang berbeda dapat menghasilkan koefisien korelasi yang berbeda.',
        'Pada kondisi yang sebanding, sampel yang lebih besar biasanya menghasilkan estimasi korelasi yang lebih presisi.',
        'Korelasi yang sangat tinggi pada sampel kecil dapat memiliki ketidakpastian yang besar.',
        'Ukuran sampel besar tidak otomatis menghilangkan bias atau kesalahan pengukuran.',
      ],
    },
    {
      title: '24. Confidence interval korelasi',
      paragraphs: [
        'Confidence interval membantu menyampaikan ketidakpastian koefisien korelasi.',
        'Misalnya, korelasi Pearson diperkirakan sebesar −0,50 dengan 95% CI −0,65 hingga −0,32.',
        'Interval tersebut menunjukkan bahwa data kompatibel dengan berbagai kekuatan hubungan linear negatif menurut metode yang digunakan.',
        'Fisher z-transformation merupakan salah satu pendekatan umum untuk menghitung confidence interval Pearson.',
        'Metode tersebut memiliki asumsi dan tidak dapat langsung digunakan tanpa penyesuaian untuk semua jenis desain penelitian atau semua koefisien korelasi.',
      ],
    },
    {
      title: '25. P-value pada korelasi',
      paragraphs: [
        'Pengujian korelasi Pearson sering menggunakan hipotesis nol bahwa korelasi linear populasi sama dengan nol.',
        'P-value membantu mengevaluasi kompatibilitas data dengan hipotesis nol dan asumsi pengujian.',
        'P-value kecil tidak menunjukkan bahwa hubungan tersebut pasti kuat atau penting secara praktis.',
        'Pada sampel yang sangat besar, korelasi kecil dapat menghasilkan p-value yang kecil.',
        'Sebaliknya, korelasi yang cukup besar pada sampel kecil dapat memiliki p-value yang relatif besar.',
        'Laporkan koefisien, ukuran sampel, confidence interval jika sesuai, dan konteks penelitian bersama p-value.',
      ],
    },
    {
      title: '26. Confounding dan korelasi semu',
      paragraphs: [
        'Dua variabel dapat berkorelasi karena keduanya berhubungan dengan faktor ketiga.',
        'Misalnya, penjualan es krim dan penggunaan pendingin ruangan meningkat ketika cuaca semakin panas.',
        'Kedua variabel dapat memiliki korelasi positif meskipun membeli es krim tidak menyebabkan seseorang menggunakan pendingin ruangan.',
        'Dalam penelitian epidemiologi, usia, kondisi kesehatan, dan status sosial ekonomi dapat menjadi faktor yang berkaitan dengan paparan dan outcome.',
        'Korelasi sederhana tidak mengendalikan faktor-faktor tersebut.',
      ],
    },
    {
      title: '27. Partial correlation',
      paragraphs: [
        'Partial correlation atau korelasi parsial merangkum hubungan linear antara dua variabel setelah komponen linear yang berkaitan dengan variabel kontrol tertentu diperhitungkan.',
        'Misalnya, peneliti ingin mengetahui hubungan caregiving dan aktivitas fisik setelah memperhitungkan usia.',
        'Salah satu cara menghitung korelasi parsial adalah meregresikan masing-masing variabel terhadap variabel kontrol, kemudian menghitung korelasi antara kedua residual.',
        'Partial correlation dapat membantu menggambarkan asosiasi yang disesuaikan secara linear.',
        'Namun, pemilihan variabel kontrol yang salah dapat menimbulkan bias dan korelasi parsial tidak otomatis menunjukkan hubungan kausal.',
      ],
    },
    {
      title: '28. Correlation matrix',
      paragraphs: [
        'Correlation matrix merupakan tabel yang menampilkan koefisien korelasi antar beberapa variabel.',
        'Setiap baris dan kolom mewakili satu variabel.',
        'Matriks korelasi bersifat simetris dan diagonalnya bernilai satu untuk variabel dengan variasi yang tidak nol.',
        'Heatmap dapat membantu memvisualisasikan arah dan kekuatan korelasi dalam matriks.',
        'Dalam penelitian gizi, matriks korelasi dapat digunakan untuk mengeksplorasi hubungan caregiving, usia, aktivitas fisik, asupan energi, dan dietary habits.',
        'Banyaknya korelasi yang diuji juga meningkatkan kemungkinan menemukan hasil yang tampak signifikan secara kebetulan.',
      ],
    },
    {
      title: '29. Korelasi dan multikolinearitas',
      paragraphs: [
        'Korelasi yang tinggi antar prediktor dapat menjadi salah satu indikasi multikolinearitas dalam regresi multivariabel.',
        'Misalnya, asupan energi total dan jumlah konsumsi makronutrien tertentu dapat berkorelasi tinggi.',
        'Multikolinearitas dapat meningkatkan ketidakpastian koefisien regresi dan membuat estimasi individual kurang stabil.',
        'Korelasi pasangan variabel saja tidak cukup untuk mendeteksi seluruh bentuk multikolinearitas.',
        'Variance Inflation Factor atau VIF merupakan salah satu diagnostik tambahan yang dapat digunakan.',
      ],
    },
    {
      title: '30. Korelasi tidak membuktikan kausalitas',
      paragraphs: [
        'Korelasi menunjukkan bahwa dua variabel memiliki pola hubungan tertentu dalam data.',
        'Korelasi dapat muncul karena hubungan sebab langsung, arah sebab terbalik, faktor perancu, bias seleksi, atau kebetulan.',
        'Koefisien korelasi tidak dapat menentukan mekanisme yang menghasilkan hubungan tersebut.',
        'Korelasi yang sangat kuat sekalipun tidak cukup untuk membuktikan hubungan sebab-akibat.',
        'Kesimpulan kausal membutuhkan desain penelitian, urutan waktu, asumsi, dan bukti tambahan yang sesuai.',
      ],
    },
    {
      title: "Studi kasus tesis S2 dan pengembangan S3",
      paragraphs: [
        "Tesis Ivo Yuliana (2026, Studi 1) mengukur waktu caregiving dalam jam per minggu dan aktivitas fisik dalam MET·jam/hari. Metode yang dilaporkan adalah ANCOVA dan regresi linear untuk tren kategori, bukan koefisien Pearson atau Spearman dari pasangan data individu. Mengorelasikan tiga mean kelompok di Tabel 2 bukan korelasi antarindividu dan berisiko menyamakan pola agregat dengan pola individu.",
        "Contoh simulasi lima responden (x = jam caregiving/minggu; y = MET·jam/hari): (0,32), (7,36), (14,33), (21,39), (28,40). Dari data ini Pearson r≈0,850 dan Spearman r_s=0,90. Scatterplot menunjukkan kecenderungan positif dengan pola yang tidak persis lurus. Ini angka latihan, tidak mewakili hasil atau data peserta tesis.",
        "Walaupun r besar pada lima responden simulasi, p-value Pearson dua sisi≈0,068 dan ketidakpastian tetap besar. Rancang penelitian dengan sampel memadai dan pertimbangkan pembatasan rentang, data nol, pencilan dan error kedua variabel. Bila hubungan nonlinear atau monoton, pilih ukuran berdasarkan pertanyaan dan bentuk data.",
        "Pengembangan S3: plot jam caregiving kontinu versus aktivitas atau asupan dari data individu yang sah; evaluasi Pearson/Spearman dan interval yang tepat. Jika ingin menilai asosiasi tersesuaikan, pilih regresi sesuai outcome dan confounder. Rujukan: WHO (2006), bab 4, hlm. 75 (correlation); FAO (2018), bab 3.6–3.8; tesis, Metode dan Tabel 2.",
      ],
      points: [
        "Latihan SAS: masukkan lima pasang nilai simulasi dan gunakan PROC CORR PEARSON SPEARMAN; lihat scatterplot terlebih dahulu.",
        "Jangan membuat korelasi individu dari angka mean kelompok tersesuaikan; diperlukan data berpasangan pada individu.",
      ],
    },
  ],

  example:
    'Dalam penelitian hipotetis mengenai caregiving time, dietary habits, dan physical activity pada wanita lanjut usia, peneliti mengukur durasi caregiving dalam jam per hari dan aktivitas fisik dalam menit per minggu. Hasil analisis menghasilkan Pearson r = −0,60. Artinya, peserta dengan durasi caregiving lebih tinggi cenderung memiliki aktivitas fisik lebih rendah, dengan pola hubungan linear negatif yang cukup jelas. Jika scatterplot menunjukkan hubungan monoton nonlinear, peneliti juga dapat mempertimbangkan Spearman correlation. Hasil tersebut tidak membuktikan bahwa caregiving menyebabkan penurunan aktivitas fisik karena usia, kondisi kesehatan, dukungan keluarga, dan faktor lain mungkin berkaitan dengan kedua variabel.',

  takeaways: [
    'Korelasi merangkum pola hubungan antara dua variabel.',
    'Tanda koefisien menunjukkan arah hubungan.',
    'Nilai absolut koefisien menggambarkan kekuatan pola yang diukur.',
    'Pearson merangkum hubungan linear.',
    'Spearman merangkum hubungan monoton berdasarkan peringkat.',
    'Kendall tau mengukur kesesuaian urutan pasangan pengamatan.',
    'Korelasi berada antara −1 dan +1 apabila terdefinisi.',
    'Korelasi nol tidak membuktikan tidak adanya hubungan nonlinear.',
    'Korelasi bersifat simetris dan tidak memiliki satuan.',
    'Scatterplot perlu diperiksa sebelum menafsirkan koefisien.',
    'Pencilan dapat mengubah hasil korelasi secara signifikan.',
    'Pembatasan rentang data dapat memengaruhi korelasi.',
    'Kesalahan pengukuran dapat mendistorsi hubungan yang terukur.',
    'Confidence interval membantu mengevaluasi presisi estimasi.',
    'P-value tidak mengukur kekuatan hubungan.',
    'Partial correlation dapat merangkum asosiasi yang disesuaikan secara linear.',
    'Correlation matrix membantu mengeksplorasi hubungan beberapa variabel.',
    'Korelasi tidak secara otomatis membuktikan hubungan sebab-akibat.',
    "Korelasi harus mengikuti unit analisis dan tidak membuktikan sebab-akibat atau menggantikan uji tren kategori.",
  ],

  quiz: {
    question:
      'Suatu penelitian menghasilkan Pearson r = 0,02, tetapi scatterplot menunjukkan hubungan berbentuk U yang sangat jelas. Apa kesimpulan yang paling tepat?',
    options: [
      'Kedua variabel pasti tidak memiliki hubungan.',
      'Hubungan linear sangat kecil, tetapi terdapat hubungan nonlinear.',
      'Pearson correlation membuktikan hubungan sebab-akibat.',
      'Seluruh data harus dihapus karena tidak membentuk garis lurus.',
    ],
    answer:
      'Hubungan linear sangat kecil, tetapi terdapat hubungan nonlinear.',
    explanation:
      'Pearson correlation merangkum hubungan linear. Hubungan berbentuk U dapat menghasilkan korelasi mendekati nol karena pola negatif dan positif saling menyeimbangkan. Scatterplot membantu mengidentifikasi pola yang tidak dapat dirangkum dengan baik oleh satu koefisien korelasi.',
  },

  glossary: [
    {
      term: 'Correlation',
      definition:
        'Ukuran statistik yang merangkum arah dan kekuatan pola hubungan antarvariabel.',
    },
    {
      term: 'Pearson Correlation',
      definition:
        'Koefisien yang mengukur arah dan kekuatan hubungan linear antara dua variabel numerik.',
    },
    {
      term: 'Spearman Rank Correlation',
      definition:
        'Korelasi berdasarkan peringkat yang merangkum hubungan monoton.',
    },
    {
      term: 'Kendall Tau',
      definition:
        'Ukuran asosiasi berdasarkan kesesuaian urutan pasangan pengamatan.',
    },
    {
      term: 'Positive Correlation',
      definition:
        'Hubungan ketika nilai kedua variabel cenderung meningkat atau menurun bersama.',
    },
    {
      term: 'Negative Correlation',
      definition:
        'Hubungan ketika kenaikan satu variabel cenderung berkaitan dengan penurunan variabel lainnya.',
    },
    {
      term: 'Covariance',
      definition:
        'Ukuran bagaimana dua variabel menyimpang dari rata-ratanya secara bersama-sama.',
    },
    {
      term: 'Scatterplot',
      definition:
        'Grafik yang menampilkan pasangan nilai dua variabel numerik.',
    },
    {
      term: 'Linear Relationship',
      definition:
        'Hubungan yang mengikuti pola garis lurus.',
    },
    {
      term: 'Nonlinear Relationship',
      definition:
        'Hubungan yang tidak dapat digambarkan secara memadai menggunakan garis lurus.',
    },
    {
      term: 'Monotonic Relationship',
      definition:
        'Hubungan yang cenderung bergerak terus dalam satu arah.',
    },
    {
      term: 'Rank',
      definition:
        'Posisi suatu nilai setelah data diurutkan.',
    },
    {
      term: 'Ties',
      definition:
        'Kondisi ketika beberapa pengamatan memiliki nilai yang sama.',
    },
    {
      term: 'Outlier',
      definition:
        'Pengamatan yang memiliki karakteristik tidak biasa dibandingkan pola data lainnya.',
    },
    {
      term: 'Range Restriction',
      definition:
        'Pembatasan rentang nilai variabel yang tercakup dalam sampel.',
    },
    {
      term: 'Measurement Error',
      definition:
        'Perbedaan antara nilai yang diukur dan nilai yang hendak diukur.',
    },
    {
      term: 'Fisher Z-transformation',
      definition:
        'Transformasi koefisien korelasi Pearson yang digunakan dalam beberapa prosedur inferensi.',
    },
    {
      term: 'Partial Correlation',
      definition:
        'Korelasi antara dua variabel setelah komponen linear yang berkaitan dengan variabel kontrol diperhitungkan.',
    },
    {
      term: 'Correlation Matrix',
      definition:
        'Matriks yang menampilkan koefisien korelasi antarvariabel.',
    },
    {
      term: 'Heatmap',
      definition:
        'Visualisasi nilai dalam matriks menggunakan variasi warna.',
    },
    {
      term: 'Spurious Correlation',
      definition:
        'Korelasi yang dapat memberikan kesan hubungan langsung meskipun pola tersebut muncul melalui faktor atau mekanisme lain.',
    },
    {
      term: 'Multicollinearity',
      definition:
        'Kondisi ketika terdapat ketergantungan linear antar prediktor dalam model regresi.',
    },
    {
      term: 'Causality',
      definition:
        'Hubungan ketika perubahan suatu faktor menyebabkan perubahan pada faktor lainnya.',
    },
  ],
}

export default lesson
