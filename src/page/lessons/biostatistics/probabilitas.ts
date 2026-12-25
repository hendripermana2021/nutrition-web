
import type { StudyLesson } from '../lessonTypes'

// Pengayaan: Ivo Yuliana (2026), Associations of Caregiving Time with Dietary Habits and Lifestyles Among Japanese Adults, tesis S2 Ehime University.
// Angka yang eksplisit dirujuk ke tabel tesis berasal dari dokumen; seluruh data latihan dan usulan S3 bukan hasil penelitian asli.

const lesson: StudyLesson = {
  topic: 'Probabilitas',
  englishTitle: 'Probability',

  introduction:
    'Probabilitas atau probability merupakan ukuran matematis yang menggambarkan seberapa mungkin suatu kejadian terjadi. Nilainya berkisar antara 0 dan 1, atau antara 0% dan 100%. Dalam penelitian kesehatan dan epidemiologi, probabilitas digunakan untuk memahami risiko penyakit, hasil pemeriksaan diagnostik, variasi acak, hubungan antarvariabel, serta ketidakpastian hasil penelitian. Probabilitas menjadi dasar berbagai metode statistik, termasuk distribusi probabilitas, interval kepercayaan, pengujian hipotesis, dan model regresi.',

  objectives: [
    'Memahami pengertian dasar probabilitas.',
    'Membedakan eksperimen, outcome, event, dan sample space.',
    'Membedakan probabilitas teoretis dan empiris.',
    'Memahami aturan komplemen.',
    'Memahami probabilitas gabungan dan irisan kejadian.',
    'Memahami aturan penjumlahan probabilitas.',
    'Memahami aturan perkalian probabilitas.',
    'Menghitung probabilitas bersyarat.',
    'Membedakan kejadian independen dan dependen.',
    'Membedakan kejadian independen dan saling eksklusif.',
    'Memahami hukum probabilitas total.',
    'Memahami dasar Teorema Bayes.',
    'Memahami pengaruh prevalensi terhadap hasil tes diagnostik.',
    'Membedakan probabilitas, risiko, dan odds.',
    'Memahami Law of Large Numbers.',
    'Menerapkan probabilitas dalam penelitian epidemiologi.',
    "Membedakan probabilitas bersyarat, proporsi potong lintang, odds, dan risiko kejadian baru.",
  ],

  analogy:
    "Dalam kotak ada 30 bola merah dan 70 bola biru. Probabilitas mengambil merah adalah 30 dari 100. Jika hanya melihat sebuah kompartemen tertentu, penyebutnya berubah. Konteks pembanding menentukan probabilitas.",

  map: [
    'Definisikan eksperimen',
    'Identifikasi sample space',
    'Tentukan event',
    'Hitung probabilitas dasar',
    'Pahami komplemen dan gabungan',
    'Periksa hubungan antar kejadian',
    'Hitung probabilitas bersyarat',
    'Perbarui informasi menggunakan Bayes',
    'Evaluasi ketidakpastian',
    'Interpretasikan dalam konteks penelitian',
  ],

  formula:
    'P(A) = n(A) / n(S), jika seluruh outcome sama mungkin | P(Aᶜ) = 1 − P(A) | P(A ∪ B) = P(A) + P(B) − P(A ∩ B) | P(A | B) = P(A ∩ B) / P(B)',

  sections: [
    {
      title: '1. Apa itu probabilitas?',
      paragraphs: [
        'Probabilitas merupakan ukuran kemungkinan terjadinya suatu kejadian berdasarkan model atau informasi tertentu.',
        'Probabilitas selalu berada antara 0 dan 1.',
        'Probabilitas 0,25 dapat dituliskan sebagai 25 persen.',
        'Probabilitas mendekati nol menunjukkan kejadian yang relatif jarang.',
        'Probabilitas mendekati satu menunjukkan kejadian yang relatif sering.',
        'Dalam model diskret sederhana, probabilitas nol menunjukkan kejadian mustahil dan probabilitas satu menunjukkan kejadian pasti. Pada distribusi kontinu, kejadian tertentu dapat memiliki probabilitas nol tanpa menjadi mustahil secara matematis.',
        'Probabilitas tidak menjamin hasil dari satu percobaan tertentu.',
      ],
    },
    {
      title: '2. Eksperimen acak (Random Experiment)',
      paragraphs: [
        'Eksperimen acak merupakan proses yang hasilnya tidak diketahui secara pasti sebelum dilakukan.',
        'Contohnya adalah melempar koin, melempar dadu, mengambil sampel peserta, atau mengamati hasil pemeriksaan kesehatan.',
        'Meskipun hasil setiap percobaan tidak dapat dipastikan, pola probabilitasnya dapat dipelajari.',
        'Dalam penelitian observasional, ketidakpastian dapat berasal dari sampling, variasi biologis, dan proses pengukuran.',
      ],
    },
    {
      title: '3. Outcome, Event, dan Sample Space',
      paragraphs: [
        'Outcome merupakan satu hasil yang mungkin dari suatu eksperimen.',
        'Sample space atau ruang sampel merupakan kumpulan seluruh outcome yang mungkin.',
        'Event atau kejadian merupakan satu atau beberapa outcome yang menjadi perhatian.',
        'Pada pelemparan dadu, sample space adalah {1, 2, 3, 4, 5, 6}.',
        'Jika event A adalah memperoleh angka genap, maka A terdiri dari {2, 4, 6}.',
        'Jika dadu adil, probabilitas A adalah 3 dibagi 6, yaitu 0,5.',
      ],
    },
    {
      title: '4. Probabilitas teoretis',
      paragraphs: [
        'Probabilitas teoretis dihitung berdasarkan model matematis dan asumsi tertentu.',
        'Jika seluruh outcome memiliki kemungkinan yang sama, probabilitas suatu kejadian dapat dihitung dengan membagi jumlah outcome yang mendukung kejadian dengan jumlah seluruh outcome.',
        'Pada dadu adil, probabilitas memperoleh angka enam adalah 1/6.',
        'Pada koin adil, probabilitas memperoleh gambar adalah 1/2.',
        'Rumus jumlah outcome dibagi total outcome tidak dapat langsung digunakan apabila outcome memiliki probabilitas berbeda.',
      ],
    },
    {
      title: '5. Probabilitas empiris',
      paragraphs: [
        'Probabilitas empiris diperkirakan berdasarkan hasil pengamatan atau percobaan.',
        'Misalnya, dari 1000 peserta, sebanyak 120 mengalami suatu penyakit selama satu tahun.',
        'Proporsi kejadian yang diamati adalah 120/1000 atau 12 persen.',
        'Angka tersebut dapat digunakan sebagai estimasi risiko pada populasi yang relevan jika desain dan pengumpulan data mendukungnya.',
        'Estimasi empiris dapat berbeda dari probabilitas populasi karena variasi sampling, bias, dan kesalahan pengukuran.',
      ],
    },
    {
      title: '6. Probabilitas komplemen (Complement Rule)',
      paragraphs: [
        'Komplemen suatu kejadian merupakan seluruh kemungkinan ketika kejadian tersebut tidak terjadi.',
        'Jika A merupakan kejadian mengalami penyakit, komplemen A adalah tidak mengalami penyakit dalam periode yang sama.',
        'Probabilitas komplemen dihitung menggunakan P(Aᶜ) = 1 − P(A).',
        'Jika risiko penyakit adalah 0,20, probabilitas tidak mengalami penyakit adalah 0,80.',
        'Aturan komplemen sering mempermudah perhitungan probabilitas minimal satu kejadian.',
      ],
    },
    {
      title: '7. Irisan kejadian (Intersection)',
      paragraphs: [
        'Irisan A dan B menggambarkan kejadian ketika A dan B terjadi bersama-sama.',
        'Notasinya adalah A ∩ B.',
        'Misalnya, A adalah memiliki hipertensi dan B adalah memiliki diabetes.',
        'P(A ∩ B) merupakan probabilitas seseorang memiliki hipertensi sekaligus diabetes.',
        'Probabilitas irisan juga disebut joint probability atau probabilitas gabungan untuk kejadian yang terjadi bersama.',
      ],
    },
    {
      title: '8. Gabungan kejadian (Union)',
      paragraphs: [
        'Gabungan A dan B menggambarkan kejadian ketika A terjadi, B terjadi, atau keduanya terjadi.',
        'Notasinya adalah A ∪ B.',
        'Misalnya, probabilitas seseorang memiliki hipertensi atau diabetes, termasuk orang yang memiliki keduanya.',
        'Saat menjumlahkan probabilitas A dan B, peserta yang memiliki keduanya dapat terhitung dua kali.',
        'Oleh karena itu, probabilitas irisan harus dikurangi satu kali.',
      ],
    },
    {
      title: '9. Aturan penjumlahan (Addition Rule)',
      paragraphs: [
        'Aturan penjumlahan umum adalah P(A ∪ B) = P(A) + P(B) − P(A ∩ B).',
        'Misalkan 30 persen peserta memiliki hipertensi, 20 persen memiliki diabetes, dan 10 persen memiliki keduanya.',
        'Probabilitas memiliki minimal salah satu kondisi adalah 0,30 + 0,20 − 0,10 = 0,40.',
        'Dengan demikian, 40 persen peserta memiliki hipertensi, diabetes, atau keduanya.',
        'Jika kedua kejadian saling eksklusif, probabilitas irisannya adalah nol.',
      ],
    },
    {
      title: '10. Kejadian saling eksklusif',
      paragraphs: [
        'Kejadian saling eksklusif atau mutually exclusive events merupakan kejadian yang tidak dapat terjadi bersamaan.',
        'Pada satu lemparan dadu, memperoleh angka dua dan memperoleh angka lima merupakan kejadian saling eksklusif.',
        'Jika A dan B saling eksklusif, P(A ∩ B) = 0.',
        'Namun, memiliki hipertensi dan diabetes bukan kejadian saling eksklusif karena seseorang dapat memiliki kedua kondisi tersebut.',
        'Definisi kejadian harus diperiksa sebelum menggunakan aturan probabilitas.',
      ],
    },
    {
      title: '11. Probabilitas marginal',
      paragraphs: [
        'Probabilitas marginal merupakan probabilitas suatu kejadian tanpa membatasi kondisi pada variabel lain yang sedang dipertimbangkan.',
        'Misalnya, dari seluruh peserta penelitian, 30 persen memiliki hipertensi.',
        'Probabilitas marginal hipertensi adalah 0,30.',
        'Probabilitas ini dapat dihitung dari total baris atau total kolom pada contingency table.',
        'Probabilitas marginal berbeda dari probabilitas bersyarat yang menggunakan kelompok tertentu sebagai penyebut.',
      ],
    },
    {
      title: '12. Probabilitas bersyarat (Conditional Probability)',
      paragraphs: [
        'Probabilitas bersyarat merupakan probabilitas suatu kejadian ketika informasi mengenai kejadian lain telah diketahui.',
        'P(A | B) dibaca sebagai probabilitas A dengan syarat B.',
        'Rumusnya adalah P(A | B) = P(A ∩ B) / P(B), dengan P(B) lebih besar dari nol.',
        'Misalkan terdapat 100 peserta, 40 memiliki hipertensi, dan 20 memiliki hipertensi sekaligus diabetes.',
        'Probabilitas diabetes di antara peserta dengan hipertensi adalah 20/40 atau 50 persen.',
        'Penyebut berubah dari seluruh peserta menjadi peserta yang memenuhi kondisi tertentu.',
      ],
    },
    {
      title: '13. Arah probabilitas bersyarat',
      paragraphs: [
        'P(A | B) tidak selalu sama dengan P(B | A).',
        'Misalkan terdapat 100 peserta, 40 memiliki hipertensi, 25 memiliki diabetes, dan 20 memiliki keduanya.',
        'Probabilitas diabetes jika memiliki hipertensi adalah 20/40 atau 50 persen.',
        'Probabilitas hipertensi jika memiliki diabetes adalah 20/25 atau 80 persen.',
        'Kedua probabilitas menggunakan pembilang yang sama tetapi penyebut yang berbeda.',
        'Kesalahan membalik probabilitas bersyarat sering terjadi dalam interpretasi hasil tes kesehatan.',
      ],
    },
    {
      title: '14. Kejadian independen',
      paragraphs: [
        'Dua kejadian independen apabila informasi mengenai satu kejadian tidak mengubah probabilitas kejadian lainnya.',
        'Jika A dan B independen, maka P(A ∩ B) = P(A) × P(B).',
        'Jika P(B) lebih besar dari nol, independensi juga berarti P(A | B) = P(A).',
        'Contohnya adalah dua lemparan koin adil yang dilakukan secara independen.',
        'Probabilitas memperoleh gambar pada kedua lemparan adalah 0,5 × 0,5 = 0,25.',
        'Independensi merupakan sifat model probabilitas yang tidak boleh diasumsikan tanpa mempertimbangkan desain penelitian.',
      ],
    },
    {
      title: '15. Kejadian dependen',
      paragraphs: [
        'Dua kejadian dependen apabila mengetahui satu kejadian mengubah probabilitas kejadian lainnya.',
        'Misalkan sebuah kotak berisi tiga bola merah dan dua bola biru.',
        'Probabilitas mengambil bola merah pertama adalah 3/5.',
        'Jika bola merah tersebut tidak dikembalikan, probabilitas mengambil bola merah kedua menjadi 2/4.',
        'Hasil pengambilan pertama mengubah komposisi kotak dan probabilitas pengambilan berikutnya.',
        'Dalam penelitian kesehatan, pengukuran berulang pada orang yang sama juga sering memiliki ketergantungan.',
      ],
    },
    {
      title: '16. Independen bukan berarti saling eksklusif',
      paragraphs: [
        'Kejadian independen dapat terjadi bersama-sama.',
        'Kejadian saling eksklusif tidak dapat terjadi bersama-sama.',
        'Jika dua kejadian saling eksklusif memiliki probabilitas positif, keduanya tidak independen.',
        'Mengetahui bahwa salah satu kejadian terjadi membuat probabilitas kejadian lainnya menjadi nol.',
        'Perbedaan ini penting ketika memilih aturan penjumlahan atau perkalian probabilitas.',
      ],
    },
    {
      title: '17. Aturan perkalian (Multiplication Rule)',
      paragraphs: [
        'Aturan perkalian umum adalah P(A ∩ B) = P(A) × P(B | A).',
        'Rumus ini dapat digunakan untuk kejadian dependen maupun independen selama probabilitas bersyaratnya terdefinisi.',
        'Jika A dan B independen, rumus menjadi P(A ∩ B) = P(A) × P(B).',
        'Pada pengambilan dua bola merah tanpa pengembalian dari kotak berisi tiga bola merah dan dua bola biru, probabilitasnya adalah 3/5 × 2/4 = 0,30.',
        'Dengan pengembalian, probabilitasnya menjadi 3/5 × 3/5 = 0,36.',
      ],
    },
    {
      title: '18. Hukum probabilitas total',
      paragraphs: [
        'Hukum probabilitas total menghitung probabilitas suatu kejadian dengan mempertimbangkan beberapa kelompok yang saling eksklusif dan mencakup seluruh populasi.',
        'Misalnya, populasi terdiri dari kelompok terpapar dan tidak terpapar.',
        'Probabilitas penyakit total dapat dihitung dari risiko penyakit pada setiap kelompok yang dibobot berdasarkan proporsi kelompok tersebut.',
        'Rumus untuk dua kelompok adalah P(D) = P(D | E) × P(E) + P(D | Eᶜ) × P(Eᶜ).',
        'Jika 40 persen populasi terpapar dengan risiko penyakit 20 persen dan sisanya memiliki risiko 5 persen, risiko total adalah 0,40 × 0,20 + 0,60 × 0,05 = 0,11.',
      ],
    },
    {
      title: '19. Teorema Bayes',
      paragraphs: [
        'Teorema Bayes merupakan aturan untuk memperbarui probabilitas suatu kejadian setelah informasi baru diketahui.',
        'Rumusnya adalah P(A | B) = P(B | A) × P(A) / P(B).',
        'P(A) merupakan probabilitas awal atau prior probability.',
        'P(B | A) menggambarkan probabilitas informasi yang diamati jika A terjadi.',
        'P(A | B) merupakan probabilitas yang diperbarui atau posterior probability.',
        'Dalam pemeriksaan kesehatan, Teorema Bayes membantu memahami probabilitas penyakit setelah memperoleh hasil tes tertentu.',
      ],
    },
    {
      title: '20. Sensitivitas dan spesifisitas',
      paragraphs: [
        'Sensitivitas merupakan probabilitas hasil tes positif pada orang yang benar-benar memiliki penyakit.',
        'Sensitivity = P(Tes positif | Penyakit).',
        'Spesifisitas merupakan probabilitas hasil tes negatif pada orang yang tidak memiliki penyakit.',
        'Specificity = P(Tes negatif | Tidak sakit).',
        'False positive rate adalah satu dikurangi spesifisitas.',
        'False negative rate adalah satu dikurangi sensitivitas.',
        'Sensitivitas tinggi tidak otomatis berarti setiap orang dengan hasil tes positif benar-benar memiliki penyakit.',
      ],
    },
    {
      title: '21. Positive dan Negative Predictive Value',
      paragraphs: [
        'Positive Predictive Value atau PPV merupakan probabilitas seseorang memiliki penyakit jika hasil tesnya positif.',
        'PPV = True Positive / (True Positive + False Positive).',
        'Negative Predictive Value atau NPV merupakan probabilitas seseorang tidak memiliki penyakit jika hasil tesnya negatif.',
        'NPV = True Negative / (True Negative + False Negative).',
        'PPV dan NPV dipengaruhi prevalensi penyakit, sensitivitas, dan spesifisitas.',
        'Nilai prediktif suatu tes dapat berbeda antara populasi berisiko tinggi dan populasi umum.',
      ],
    },
    {
      title: '22. Base rate dan base rate fallacy',
      paragraphs: [
        'Base rate merupakan frekuensi atau probabilitas awal suatu kejadian pada populasi yang relevan.',
        'Dalam pemeriksaan diagnostik, prevalensi penyakit dapat digunakan sebagai probabilitas awal untuk kelompok yang diperiksa.',
        'Jika penyakit sangat jarang, jumlah orang sehat dapat jauh lebih besar daripada jumlah orang sakit.',
        'Akibatnya, false positive dapat lebih banyak daripada true positive meskipun tes memiliki spesifisitas tinggi.',
        'Base rate fallacy terjadi ketika seseorang mengabaikan probabilitas awal dan terlalu berfokus pada informasi hasil tes.',
        'Interpretasi diagnostik individu juga memerlukan informasi klinis dan karakteristik orang yang diperiksa.',
      ],
    },
    {
      title: '23. Probabilitas, risiko, dan odds',
      paragraphs: [
        'Risiko merupakan probabilitas terjadinya suatu kejadian dalam periode tertentu pada populasi yang berisiko.',
        'Odds merupakan perbandingan probabilitas kejadian terhadap probabilitas kejadian tidak terjadi.',
        'Rumus odds adalah p / (1 − p).',
        'Jika risiko penyakit adalah 20 persen, odds penyakit adalah 0,20/0,80 = 0,25.',
        'Odds sebesar 0,25 berarti terdapat perbandingan satu kejadian terhadap empat non-kejadian.',
        'Probabilitas dapat dikembalikan dari odds menggunakan rumus p = odds / (1 + odds).',
        'Odds ratio dan risk ratio merupakan ukuran berbeda dan tidak boleh dianggap selalu sama.',
      ],
    },
    {
      title: '24. Law of Large Numbers',
      paragraphs: [
        'Law of Large Numbers atau hukum bilangan besar menjelaskan bahwa rata-rata atau proporsi empiris cenderung mendekati nilai harapannya ketika jumlah percobaan meningkat dalam kondisi yang sesuai.',
        'Jika sebuah koin adil dilempar sepuluh kali, proporsi gambar mungkin jauh dari 50 persen.',
        'Jika koin dilempar ribuan kali secara independen, proporsi gambar cenderung lebih dekat dengan 50 persen.',
        'Hukum ini tidak menjamin proporsi akan semakin dekat pada setiap percobaan tambahan.',
        'Jumlah sampel yang besar juga tidak otomatis menghilangkan bias sistematis.',
      ],
    },
    {
      title: '25. Gambler’s Fallacy',
      paragraphs: [
        'Gambler’s fallacy merupakan kesalahan berpikir bahwa hasil kejadian acak independen sebelumnya harus dikompensasi oleh hasil berikutnya.',
        'Misalnya, setelah sebuah koin adil menghasilkan gambar lima kali berturut-turut, seseorang menganggap angka lebih mungkin muncul pada lemparan berikutnya.',
        'Jika lemparan benar-benar independen dan koin adil, probabilitas gambar pada lemparan berikutnya tetap 50 persen.',
        'Hukum bilangan besar tidak berarti setiap rangkaian pendek harus seimbang.',
      ],
    },
    {
      title: '26. Random variable dan expected value',
      paragraphs: [
        'Random variable atau variabel acak merupakan aturan yang memberikan nilai numerik pada outcome suatu eksperimen acak.',
        'Contohnya adalah jumlah peserta yang mengalami penyakit dalam suatu kelompok.',
        'Expected value merupakan rata-rata teoretis suatu variabel acak dalam pengulangan jangka panjang.',
        'Untuk variabel acak diskret, expected value dihitung dengan menjumlahkan setiap nilai yang mungkin dikalikan probabilitasnya.',
        'Jika probabilitas penyakit setiap peserta adalah 0,10, jumlah kasus yang diharapkan di antara 100 peserta adalah 10.',
        'Jumlah kasus yang benar-benar diamati tidak harus tepat 10.',
      ],
    },
    {
      title: '27. Distribusi probabilitas',
      paragraphs: [
        'Distribusi probabilitas menggambarkan bagaimana probabilitas tersebar pada nilai-nilai yang mungkin dari variabel acak.',
        'Distribusi Bernoulli menggambarkan satu percobaan dengan dua kemungkinan hasil.',
        'Distribusi binomial menggambarkan jumlah keberhasilan dalam sejumlah percobaan Bernoulli independen dengan probabilitas keberhasilan tetap.',
        'Distribusi normal merupakan salah satu model distribusi kontinu.',
        'Distribusi Poisson dapat digunakan untuk memodelkan jumlah kejadian dalam kondisi tertentu.',
        'Pemilihan distribusi bergantung pada jenis data, proses pembentukan data, dan asumsi penelitian.',
      ],
    },
    {
      title: '28. Probabilitas dalam epidemiologi',
      paragraphs: [
        'Probabilitas digunakan untuk memperkirakan risiko penyakit, prevalensi, dan kemungkinan berbagai outcome kesehatan.',
        'Probabilitas bersyarat membantu membandingkan kejadian penyakit antara kelompok dengan karakteristik berbeda.',
        'Risk ratio membandingkan risiko antara kelompok terpapar dan kelompok tidak terpapar.',
        'Dalam studi potong lintang, rasio prevalensi membandingkan probabilitas memiliki kondisi pada waktu pengamatan.',
        'Perbedaan probabilitas antar kelompok tidak otomatis membuktikan hubungan sebab-akibat.',
        'Confounding, selection bias, measurement bias, dan urutan waktu tetap perlu dipertimbangkan.',
      ],
    },
    {
      title: '29. Independensi dalam penelitian kesehatan',
      paragraphs: [
        'Banyak metode statistik mengasumsikan bahwa pengamatan independen setelah mempertimbangkan struktur model.',
        'Pengukuran berulang pada peserta yang sama dapat saling berkaitan.',
        'Peserta dari rumah tangga atau klinik yang sama juga dapat memiliki karakteristik yang berkorelasi.',
        'Mengabaikan ketergantungan tersebut dapat menghasilkan standard error dan confidence interval yang tidak tepat.',
        'Metode seperti mixed-effects models, generalized estimating equations, dan cluster-robust standard errors dapat dipertimbangkan sesuai desain.',
      ],
    },
    {
      title: '30. Ketidakpastian estimasi probabilitas',
      paragraphs: [
        'Probabilitas populasi sering tidak diketahui dan harus diperkirakan dari sampel.',
        'Misalnya, 10 dari 100 peserta mengalami efek samping sehingga estimasi proporsinya adalah 10 persen.',
        'Sampel lain dapat menghasilkan proporsi berbeda.',
        'Confidence interval dapat digunakan untuk menyampaikan ketidakpastian estimasi probabilitas.',
        'Ukuran sampel, desain penelitian, dan kualitas pengukuran memengaruhi presisi dan validitas estimasi.',
        'Probabilitas yang diperoleh dari suatu populasi belum tentu berlaku untuk populasi lain atau setiap individu.',
      ],
    },
    {
      title: "Studi kasus tesis S2 dan pengembangan S3",
      paragraphs: [
        "Tabel 3 tesis Ivo Yuliana (2026) melaporkan proporsi tersesuaikan melewatkan sarapan pada laki-laki non-caregiver 23,3% dibanding caregiver orang tua ≥21 jam/minggu 39,9%. Ini prevalensi/perilaku teramati melalui estimasi model pada survei, bukan probabilitas munculnya kebiasaan baru selama 12 bulan. Angka tersebut tidak dapat langsung dipakai sebagai frekuensi mentah atau peluang bersyarat terbalik.",
        "Contoh simulasi konsisten dengan modul kategorik: 100 caregiver jam tinggi, 35 melewatkan sarapan (65 tidak); 100 non-caregiver, 25 melewatkan sarapan (75 tidak). P(melewatkan sarapan | care tinggi)=35/100=0,35; P(care tinggi | melewatkan sarapan)=35/60≈0,583; P(melewatkan sarapan)=60/200=0,30; P(care tinggi dan melewatkan sarapan)=35/200=0,175. Odds perilaku pada care tinggi=35/65≈0,538. Ini probabilitas empiris sampel hipotetis, bukan estimasi dari tesis.",
        "Untuk S3 kohort, tentukan peserta bebas outcome saat baseline dan periode follow-up; probabilitas kejadian baru dapat diartikan sebagai risiko 12 bulan jika status outcome dapat diukur dengan tepat dan penanganan censoring/missing sesuai. Risiko berbeda dari odds dan prevalensi potong lintang. Bias sampling membatasi generalisasi probabilitas ke populasi.",
        "Rujukan: WHO (2006), bab 2 (ukuran frekuensi/perbandingan), bab 4 (inferensi); tesis, Tabel 3. Aturan probabilitas bersyarat merupakan pengayaan matematika.",
      ],
      points: [
        "Latihan: P(melewatkan sarapan | care tinggi) tidak sama dengan P(care tinggi | melewatkan sarapan). Tuliskan pembilang dan penyebut masing-masing.",
        "Latihan SAS: pada tabel hipotetis, PROC FREQ dengan WEIGHT count menampilkan persentase baris, kolom, dan total.",
      ],
    },
  ],

  example:
    'Dalam penelitian hipotetis terhadap 200 wanita lanjut usia, 80 peserta memiliki durasi caregiving tinggi dan 120 memiliki durasi caregiving rendah. Di antara kelompok caregiving tinggi, 32 peserta memenuhi kriteria aktivitas fisik yang ditentukan. Di antara kelompok caregiving rendah, 84 peserta memenuhi kriteria tersebut. Probabilitas empiris memenuhi kriteria aktivitas fisik pada kelompok caregiving tinggi adalah 32/80 = 40 persen, sedangkan pada kelompok caregiving rendah adalah 84/120 = 70 persen. Probabilitas gabungan memiliki caregiving tinggi dan memenuhi kriteria aktivitas fisik adalah 32/200 = 16 persen. Probabilitas marginal memenuhi kriteria aktivitas fisik adalah 116/200 = 58 persen. Perbedaan tersebut menggambarkan asosiasi dalam data hipotetis, bukan bukti bahwa caregiving menyebabkan perubahan aktivitas fisik.',

  takeaways: [
    'Probabilitas merupakan ukuran kemungkinan dengan nilai antara nol dan satu.',
    'Probabilitas teoretis berasal dari model, sedangkan probabilitas empiris diperkirakan dari data.',
    'Sample space mencakup seluruh outcome yang mungkin.',
    'Probabilitas komplemen adalah satu dikurangi probabilitas kejadian.',
    'Intersection berarti kedua kejadian terjadi bersama-sama.',
    'Union berarti minimal salah satu kejadian terjadi.',
    'Probabilitas bersyarat menggunakan informasi tambahan untuk menentukan kelompok yang relevan.',
    'P(A | B) tidak selalu sama dengan P(B | A).',
    'Kejadian independen berbeda dari kejadian saling eksklusif.',
    'Aturan perkalian umum menggunakan probabilitas bersyarat.',
    'Teorema Bayes memperbarui probabilitas berdasarkan informasi baru.',
    'Sensitivitas berbeda dari positive predictive value.',
    'Prevalensi awal memengaruhi interpretasi hasil tes diagnostik.',
    'Probabilitas berbeda dari odds.',
    'Law of Large Numbers menjelaskan kestabilan relatif frekuensi dalam banyak percobaan.',
    'Ukuran sampel besar tidak otomatis menghilangkan bias.',
    'Probabilitas populasi tidak selalu sama dengan risiko individu.',
    'Asosiasi probabilitas tidak otomatis menunjukkan kausalitas.',
    "Probabilitas bersyarat bergantung pada kelompok acuan; proporsi potong lintang bukan risiko kejadian baru.",
  ],

  quiz: {
    question:
      'Dari 100 peserta, 40 memiliki hipertensi, 25 memiliki diabetes, dan 20 memiliki kedua kondisi tersebut. Berapa probabilitas diabetes jika peserta diketahui memiliki hipertensi?',
    options: [
      '50 persen',
      '20 persen',
      '80 persen',
      '25 persen',
    ],
    answer: '50 persen',
    explanation:
      'Probabilitas bersyarat diabetes jika memiliki hipertensi menggunakan jumlah peserta dengan hipertensi sebagai penyebut. P(Diabetes | Hipertensi) = 20/40 = 0,50 atau 50 persen. Nilai 20/100 merupakan probabilitas gabungan kedua kondisi, bukan probabilitas bersyarat.',
  },

  glossary: [
    {
      term: 'Probability',
      definition: 'Ukuran kemungkinan terjadinya suatu kejadian.',
    },
    {
      term: 'Random Experiment',
      definition: 'Proses dengan outcome yang tidak diketahui secara pasti sebelum dilakukan.',
    },
    {
      term: 'Outcome',
      definition: 'Satu hasil yang mungkin dari suatu eksperimen.',
    },
    {
      term: 'Event',
      definition: 'Kumpulan outcome yang menjadi perhatian.',
    },
    {
      term: 'Sample Space',
      definition: 'Kumpulan seluruh outcome yang mungkin.',
    },
    {
      term: 'Theoretical Probability',
      definition: 'Probabilitas yang diperoleh berdasarkan model dan asumsi matematis.',
    },
    {
      term: 'Empirical Probability',
      definition: 'Estimasi probabilitas berdasarkan frekuensi pengamatan.',
    },
    {
      term: 'Complement',
      definition: 'Kejadian ketika suatu event tidak terjadi.',
    },
    {
      term: 'Intersection',
      definition: 'Kejadian ketika A dan B terjadi bersama-sama.',
    },
    {
      term: 'Union',
      definition: 'Kejadian ketika minimal salah satu dari A atau B terjadi.',
    },
    {
      term: 'Marginal Probability',
      definition: 'Probabilitas kejadian tanpa membatasi kondisi pada variabel lain yang sedang dipertimbangkan.',
    },
    {
      term: 'Joint Probability',
      definition: 'Probabilitas beberapa kejadian terjadi bersama-sama.',
    },
    {
      term: 'Conditional Probability',
      definition: 'Probabilitas suatu kejadian ketika kejadian lain diketahui terjadi.',
    },
    {
      term: 'Independent Events',
      definition: 'Kejadian yang memenuhi P(A ∩ B) = P(A) × P(B).',
    },
    {
      term: 'Dependent Events',
      definition: 'Kejadian yang tidak memenuhi kondisi independensi.',
    },
    {
      term: 'Mutually Exclusive Events',
      definition: 'Kejadian yang tidak dapat terjadi bersamaan.',
    },
    {
      term: 'Law of Total Probability',
      definition: 'Aturan menghitung probabilitas melalui kelompok-kelompok yang membentuk partisi ruang sampel.',
    },
    {
      term: 'Bayes Theorem',
      definition: 'Aturan memperbarui probabilitas berdasarkan informasi baru.',
    },
    {
      term: 'Prior Probability',
      definition: 'Probabilitas awal sebelum mempertimbangkan informasi baru.',
    },
    {
      term: 'Posterior Probability',
      definition: 'Probabilitas setelah informasi baru diperhitungkan.',
    },
    {
      term: 'Sensitivity',
      definition: 'Probabilitas tes positif pada orang yang memiliki penyakit.',
    },
    {
      term: 'Specificity',
      definition: 'Probabilitas tes negatif pada orang yang tidak memiliki penyakit.',
    },
    {
      term: 'Positive Predictive Value',
      definition: 'Probabilitas memiliki penyakit ketika hasil tes positif.',
    },
    {
      term: 'Negative Predictive Value',
      definition: 'Probabilitas tidak memiliki penyakit ketika hasil tes negatif.',
    },
    {
      term: 'Base Rate',
      definition: 'Probabilitas atau frekuensi awal kejadian pada populasi yang relevan.',
    },
    {
      term: 'Risk',
      definition: 'Probabilitas terjadinya kejadian dalam periode tertentu pada populasi berisiko.',
    },
    {
      term: 'Odds',
      definition: 'Perbandingan probabilitas kejadian dengan probabilitas non-kejadian.',
    },
    {
      term: 'Random Variable',
      definition: 'Aturan yang memberikan nilai numerik pada outcome eksperimen acak.',
    },
    {
      term: 'Expected Value',
      definition: 'Rata-rata teoretis suatu variabel acak.',
    },
    {
      term: 'Probability Distribution',
      definition: 'Model yang menggambarkan penyebaran probabilitas suatu variabel acak.',
    },
    {
      term: 'Law of Large Numbers',
      definition: 'Prinsip bahwa rata-rata empiris cenderung mendekati nilai harapan dalam kondisi yang sesuai ketika jumlah pengamatan meningkat.',
    },
    {
      term: 'Gambler’s Fallacy',
      definition: 'Kesalahan menganggap hasil kejadian independen sebelumnya mengubah probabilitas kejadian berikutnya.',
    },
  ],
}

export default lesson
