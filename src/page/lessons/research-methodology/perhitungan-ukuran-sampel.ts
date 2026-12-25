
import type { StudyLesson } from '../lessonTypes'

// Pengayaan: Ivo Yuliana (2026), Associations of Caregiving Time with Dietary Habits and Lifestyles Among Japanese Adults, tesis S2 Ehime University.
// Usulan S3 dan angka latihan hipotetis bukan hasil tesis.

const lesson: StudyLesson = {
  topic: 'Perhitungan Ukuran Sampel',
  englishTitle: 'Sample Size Calculation',

  introduction:
    'Ukuran sampel (sample size) adalah jumlah peserta atau objek yang dibutuhkan dalam suatu penelitian. Peneliti perlu menentukan jumlah ini sebelum mengumpulkan data agar hasil penelitian memiliki ketepatan yang cukup untuk menjawab pertanyaan. Jumlah sampel tidak boleh dipilih hanya berdasarkan kemudahan atau jumlah orang yang tersedia. Perhitungannya bergantung pada tujuan penelitian, desain, jenis data, besar efek yang ingin dideteksi, variasi data, tingkat kesalahan, daya statistik, dan kemungkinan peserta tidak menyelesaikan penelitian.',

  objectives: [
    'Memahami alasan peneliti perlu menghitung ukuran sampel.',
    'Mengenali komponen yang diperlukan dalam perhitungan ukuran sampel.',
    'Membedakan confidence level, margin of error, effect size, alpha, dan power.',
    'Memahami contoh perhitungan ukuran sampel untuk satu proporsi.',
    'Mengetahui penyesuaian sampel untuk desain penelitian dan kehilangan peserta.',
    'Memahami bahwa rumus ukuran sampel harus sesuai dengan tujuan dan desain penelitian.',
    "Menghitung contoh kebutuhan sampel dua kelompok untuk hipotesis S3 tanpa memakai angka potong lintang sebagai insidensi.",
  ],

  analogy:
    "Mengambil beberapa buah dari keranjang membantu memperkirakan kualitas seluruh keranjang. Semakin presisi perkiraan yang diinginkan, semakin banyak buah yang mungkin diperlukan. Namun cara mengambil sampel juga penting.",

  map: [
    'Pahami tujuan dan hasil utama penelitian',
    'Tentukan jenis data dan desain penelitian',
    'Tentukan efek, variasi, alpha, dan power',
    'Pilih rumus yang sesuai',
    'Hitung dan sesuaikan jumlah sampel',
    'Evaluasi kelayakan dan kualitas penelitian',
  ],

  formula:
    'Estimasi satu proporsi pada sampel acak sederhana: n = Z² × p × (1 − p) ÷ d²',

  sections: [
    {
      title: '1. Apa itu ukuran sampel?',
      paragraphs: [
        'Dalam penelitian, populasi adalah seluruh kelompok yang ingin dipelajari. Sampel adalah sebagian anggota populasi yang dipilih untuk mewakili kelompok tersebut.',
        'Misalnya, seorang peneliti ingin mengetahui kebiasaan makan 10.000 perempuan lanjut usia di suatu wilayah. Meneliti seluruh 10.000 orang mungkin membutuhkan waktu dan biaya yang besar. Karena itu, peneliti dapat mengambil sebagian orang sebagai sampel.',
        'Namun, jumlah sampel harus direncanakan dengan baik. Sampel yang terlalu sedikit dapat menghasilkan perkiraan yang tidak presisi. Sebaliknya, jumlah yang besar tidak otomatis menghasilkan penelitian yang baik jika cara pemilihan peserta atau pengukurannya salah.',
      ],
      points: [
        'Populasi: seluruh kelompok yang menjadi sasaran penelitian.',
        'Sampel: sebagian anggota populasi yang diteliti.',
        'Ukuran sampel: jumlah peserta atau unit penelitian yang diperlukan.',
      ],
    },
    {
      title: '2. Mengapa ukuran sampel perlu dihitung?',
      paragraphs: [
        'Tujuan utama perhitungan ukuran sampel adalah memastikan penelitian memiliki kemampuan yang cukup untuk menghasilkan estimasi atau mendeteksi perbedaan yang ingin diteliti.',
        'Bayangkan kamu ingin mengetahui rata-rata tinggi badan siswa di sebuah sekolah. Jika hanya mengukur dua siswa, hasilnya mungkin sangat berbeda dari rata-rata seluruh sekolah. Dengan sampel yang lebih banyak dan pemilihan yang tepat, perkiraan biasanya menjadi lebih stabil.',
        'Dalam penelitian analitik, ukuran sampel juga berkaitan dengan kemampuan mendeteksi hubungan atau perbedaan antara kelompok. Peneliti perlu menentukan efek terkecil yang masih dianggap penting untuk ditemukan.',
        'Perhitungan ukuran sampel juga memiliki tujuan etis. Penelitian dengan peserta manusia sebaiknya tidak melibatkan terlalu sedikit orang sehingga tidak mampu menjawab pertanyaan, tetapi juga tidak melibatkan peserta jauh lebih banyak tanpa alasan ilmiah yang memadai.',
      ],
    },
    {
      title: '3. Kenali komponen dalam perhitungan sampel',
      paragraphs: [
        'Sebelum menghitung sampel, peneliti perlu memahami beberapa komponen. Komponen yang digunakan bergantung pada jenis penelitian dan rumus yang dipilih.',
        'Confidence level atau tingkat kepercayaan menunjukkan tingkat keyakinan prosedur estimasi dalam menghasilkan interval yang mencakup nilai sebenarnya jika prosedur diulang berkali-kali. Tingkat kepercayaan 95% sering digunakan dalam penelitian.',
        'Margin of error (d) adalah batas kesalahan absolut yang diinginkan dalam estimasi. Jika margin of error 5%, peneliti menginginkan estimasi proporsi dengan ketelitian sekitar plus atau minus 5 poin persentase dalam kerangka rumus dan asumsi yang digunakan.',
        'Proporsi yang diperkirakan (p) adalah perkiraan bagian populasi yang memiliki karakteristik tertentu. Contohnya, jika diperkirakan 40% responden memiliki kebiasaan mengonsumsi buah setiap hari, maka p = 0,40.',
        'Alpha (α) adalah tingkat kesalahan tipe I yang ditetapkan untuk pengujian hipotesis. Misalnya, alpha 0,05 berarti peneliti menetapkan risiko 5% untuk menolak hipotesis nol ketika hipotesis nol benar, berdasarkan kerangka pengujian yang digunakan.',
        'Power atau daya statistik adalah peluang mendeteksi efek sebesar yang diasumsikan jika efek tersebut benar ada, berdasarkan model dan asumsi perhitungan. Power 80% sering digunakan, yang berarti peluang mendeteksi efek tersebut adalah sekitar 80% jika asumsi model terpenuhi.',
      ],
      points: [
        'Confidence level: tingkat kepercayaan untuk estimasi.',
        'Margin of error: ketelitian absolut yang diinginkan.',
        'p: perkiraan proporsi dalam populasi.',
        'Alpha: tingkat kesalahan tipe I yang ditetapkan.',
        'Power: kemampuan mendeteksi efek tertentu jika efek itu benar ada.',
      ],
    },
    {
      title: '4. Apa perbedaan effect size dan power?',
      paragraphs: [
        'Effect size atau besar efek menggambarkan seberapa besar perbedaan atau hubungan yang ingin dideteksi. Misalnya, peneliti ingin mengetahui apakah program edukasi gizi meningkatkan skor pengetahuan peserta sebesar 5 poin dibandingkan kelompok yang tidak mengikuti program.',
        'Power berbeda dari effect size. Power menunjukkan peluang penelitian mendeteksi efek yang telah ditentukan jika efek tersebut memang ada.',
        'Secara umum, semakin kecil efek yang ingin dideteksi, semakin besar sampel yang dibutuhkan. Sebaliknya, efek yang lebih besar biasanya lebih mudah dideteksi dengan jumlah sampel yang sama.',
        'Variasi data juga berpengaruh. Jika nilai antarresponden sangat berbeda, peneliti biasanya membutuhkan sampel lebih besar untuk mendeteksi perbedaan yang sama.',
        'Karena itu, peneliti tidak seharusnya memilih effect size hanya agar jumlah sampel menjadi kecil. Besarnya efek perlu didasarkan pada penelitian sebelumnya, bukti ilmiah, atau perbedaan terkecil yang dianggap bermakna secara praktis.',
      ],
      points: [
        'Effect size: seberapa besar efek atau perbedaan yang ingin dideteksi.',
        'Power: seberapa besar peluang penelitian mendeteksi efek tersebut.',
        'Variasi data yang lebih besar umumnya meningkatkan kebutuhan sampel.',
      ],
    },
    {
      title: '5. Contoh rumus untuk memperkirakan satu proporsi',
      paragraphs: [
        'Salah satu perhitungan yang sering digunakan adalah estimasi satu proporsi. Contohnya, peneliti ingin memperkirakan persentase perempuan lanjut usia yang memiliki kebiasaan mengonsumsi buah setiap hari.',
        'Untuk populasi besar dengan sampling acak sederhana, rumus pendekatan yang sering digunakan adalah n = Z² × p × (1 − p) ÷ d².',
        'Dalam rumus tersebut, n adalah ukuran sampel awal, Z adalah nilai berdasarkan tingkat kepercayaan, p adalah proporsi yang diperkirakan, dan d adalah margin of error absolut.',
        'Untuk tingkat kepercayaan 95%, nilai Z sekitar 1,96. Jika proporsi belum diketahui, p = 0,50 sering digunakan karena menghasilkan kebutuhan sampel terbesar dalam rumus proporsi sederhana.',
      ],
      points: [
        'n = jumlah sampel awal.',
        'Z = nilai berdasarkan tingkat kepercayaan.',
        'p = perkiraan proporsi.',
        'd = margin of error absolut.',
      ],
    },
    {
      title: '6. Contoh perhitungan langkah demi langkah',
      paragraphs: [
        'Misalnya, peneliti ingin memperkirakan prevalensi kebiasaan mengonsumsi buah setiap hari. Peneliti menggunakan tingkat kepercayaan 95%, proporsi perkiraan 50%, dan margin of error 5%.',
        'Langkah pertama adalah menentukan nilai yang akan digunakan: Z = 1,96; p = 0,50; dan d = 0,05.',
        'Langkah kedua adalah memasukkan nilai tersebut ke dalam rumus: n = (1,96 × 1,96 × 0,50 × 0,50) ÷ (0,05 × 0,05).',
        'Hasilnya adalah sekitar 384,16. Karena jumlah peserta tidak dapat berupa pecahan dan kebutuhan sampel tidak boleh kurang dari hasil perhitungan, angka tersebut dibulatkan ke atas menjadi 385 peserta.',
        'Artinya, berdasarkan asumsi rumus sederhana tersebut, peneliti membutuhkan setidaknya 385 peserta sebelum mempertimbangkan penyesuaian lain. Angka ini bukan jumlah sampel wajib untuk semua penelitian.',
      ],
      points: [
        'Z = 1,96',
        'p = 0,50',
        'd = 0,05',
        'n ≈ 384,16',
        'Jumlah sampel awal = 385 peserta.',
      ],
    },
    {
      title: '7. Mengapa rumus harus sesuai dengan desain penelitian?',
      paragraphs: [
        'Tidak semua penelitian menggunakan rumus yang sama. Rumus untuk memperkirakan satu prevalensi berbeda dari rumus untuk membandingkan dua kelompok, menguji hubungan dua variabel, atau menganalisis waktu sampai suatu kejadian.',
        'Jika peneliti ingin membandingkan rata-rata kekuatan otot antara dua kelompok, perhitungan perlu mempertimbangkan selisih rata-rata yang ingin dideteksi, variasi nilai, alpha, power, dan pembagian peserta antar kelompok.',
        'Jika peneliti ingin membandingkan proporsi penyakit pada kelompok terpapar dan tidak terpapar, perhitungan perlu mempertimbangkan proporsi pada masing-masing kelompok dan rasio alokasi.',
        'Penelitian berpasangan, seperti pengukuran sebelum dan sesudah intervensi pada orang yang sama, juga memerlukan rumus yang mempertimbangkan hubungan antara dua pengukuran.',
        'Untuk penelitian kohort dengan waktu tindak lanjut, analisis survival, atau penelitian dengan pengukuran berulang, diperlukan pendekatan yang sesuai dengan karakteristik desain dan hasil utamanya.',
      ],
      points: [
        'Estimasi satu proporsi: untuk memperkirakan prevalensi atau proporsi.',
        'Perbandingan dua rerata: untuk membandingkan nilai rata-rata dua kelompok.',
        'Perbandingan dua proporsi: untuk membandingkan persentase dua kelompok.',
        'Analisis survival: untuk hasil berupa waktu sampai suatu kejadian.',
        'Desain berpasangan: untuk pengukuran yang saling berhubungan.',
      ],
    },
    {
      title: '8. Penyesuaian untuk populasi terbatas',
      paragraphs: [
        'Rumus proporsi sederhana biasanya mengasumsikan populasi yang besar. Jika jumlah populasi tidak terlalu besar dan sampel diambil tanpa pengembalian, koreksi populasi terbatas (finite population correction) dapat dipertimbangkan.',
        'Misalnya, penelitian hanya menargetkan 500 orang yang memenuhi kriteria. Kebutuhan sampel dapat berbeda dibandingkan penelitian yang menargetkan populasi sangat besar.',
        'Koreksi populasi terbatas dapat menurunkan jumlah sampel yang dibutuhkan dalam kondisi tertentu. Namun, peneliti harus memastikan bahwa jumlah populasi diketahui dengan baik dan desain sampling memang sesuai dengan asumsi koreksi tersebut.',
      ],
      points: [
        'Ketahui jumlah populasi sasaran.',
        'Periksa apakah populasi benar-benar terbatas.',
        'Gunakan koreksi hanya jika asumsi desain sampling mendukungnya.',
      ],
    },
    {
      title: '9. Design effect pada sampling klaster',
      paragraphs: [
        'Dalam beberapa penelitian, peserta dipilih berdasarkan kelompok atau klaster, seperti sekolah, desa, puskesmas, atau wilayah. Orang-orang dalam satu klaster mungkin memiliki karakteristik yang lebih mirip dibandingkan orang dari klaster berbeda.',
        'Akibatnya, 100 peserta yang berasal dari beberapa desa belum tentu memberikan informasi sebanyak 100 peserta yang dipilih secara acak sederhana dari seluruh populasi.',
        'Design effect (DEFF) adalah faktor yang digunakan untuk menyesuaikan kebutuhan sampel akibat desain sampling yang lebih kompleks. Dalam pendekatan sederhana, jumlah sampel awal dapat dikalikan dengan design effect.',
        'Sebagai ilustrasi, jika kebutuhan sampel acak sederhana adalah 385 dan design effect diperkirakan 1,5, maka kebutuhan sampel menjadi sekitar 578 setelah pembulatan ke atas.',
        'Nilai design effect sebaiknya ditentukan berdasarkan penelitian sebelumnya, informasi desain, atau pertimbangan statistik. Jangan selalu menggunakan angka yang sama untuk semua penelitian klaster.',
      ],
      points: [
        'Sampling acak sederhana: setiap individu dipilih secara langsung dari kerangka sampel.',
        'Sampling klaster: individu dipilih melalui kelompok atau wilayah.',
        'Design effect: penyesuaian akibat desain sampling.',
      ],
    },
    {
      title: '10. Mengantisipasi nonrespons dan kehilangan peserta',
      paragraphs: [
        'Tidak semua orang yang dipilih akan bersedia mengikuti penelitian. Ada juga peserta yang mungkin berhenti di tengah penelitian atau tidak menyelesaikan pengukuran.',
        'Nonrespons adalah keadaan ketika orang yang terpilih tidak memberikan data yang diharapkan. Loss to follow-up adalah keadaan ketika peserta yang sudah masuk penelitian tidak dapat diikuti lagi selama periode tindak lanjut.',
        'Jika peneliti memperkirakan 10% peserta tidak akan memberikan data lengkap, kebutuhan sampel dapat disesuaikan dengan membagi jumlah sampel yang dibutuhkan dengan proporsi respons yang diperkirakan.',
        'Contohnya, jika dibutuhkan 385 data lengkap dan tingkat respons diperkirakan 90%, maka jumlah yang perlu direkrut adalah 385 ÷ 0,90 = sekitar 428 peserta.',
        'Penyesuaian ini hanya membantu menjaga jumlah data yang tersedia. Penambahan peserta tidak otomatis menghilangkan bias jika orang yang tidak merespons memiliki karakteristik berbeda dari mereka yang merespons.',
      ],
      points: [
        'Nonrespons: orang terpilih tidak memberikan data.',
        'Loss to follow-up: peserta tidak dapat diikuti sampai akhir.',
        'Perkirakan tingkat respons berdasarkan konteks penelitian.',
        'Jumlah perekrutan perlu lebih besar daripada kebutuhan data lengkap.',
      ],
    },
    {
      title: '11. Sampel terlalu kecil atau terlalu besar',
      paragraphs: [
        'Sampel terlalu kecil dapat menghasilkan interval kepercayaan yang lebar, estimasi yang kurang presisi, dan power yang rendah. Akibatnya, penelitian mungkin tidak dapat mendeteksi efek yang sebenarnya penting.',
        'Namun, sampel yang sangat besar juga bukan selalu pilihan terbaik. Dengan jumlah peserta yang sangat banyak, perbedaan yang sangat kecil mungkin dapat menjadi signifikan secara statistik meskipun tidak memiliki arti praktis yang besar.',
        'Peneliti perlu mempertimbangkan biaya, waktu, beban peserta, risiko, dan manfaat ilmiah. Tujuannya bukan mengumpulkan peserta sebanyak mungkin, tetapi memperoleh jumlah yang cukup untuk menjawab pertanyaan penelitian.',
        'Penting juga untuk diingat bahwa sampel besar tidak dapat memperbaiki kesalahan pemilihan sampel, pertanyaan kuesioner yang buruk, atau pengukuran yang tidak akurat.',
      ],
    },
    {
      title: '12. Ukuran sampel dalam penelitian gizi dan kesehatan',
      paragraphs: [
        'Dalam penelitian gizi, perhitungan ukuran sampel bergantung pada hasil utama yang ingin diteliti. Jika tujuannya memperkirakan prevalensi malnutrisi, peneliti dapat menggunakan pendekatan estimasi proporsi.',
        'Jika tujuannya membandingkan rata-rata asupan protein antara dua kelompok perempuan lanjut usia, peneliti perlu menggunakan perhitungan untuk membandingkan dua rerata.',
        'Jika peneliti ingin mengetahui hubungan aktivitas fisik dengan kejadian hipertensi selama beberapa tahun, desain kohort memerlukan perhitungan yang mempertimbangkan kejadian baru, waktu tindak lanjut, dan asumsi efek yang ingin dideteksi.',
        'Sebelum menghitung sampel, peneliti harus menentukan satu hasil utama (primary outcome). Jika terlalu banyak hasil utama digunakan tanpa perencanaan, interpretasi dan kebutuhan sampel dapat menjadi lebih rumit.',
      ],
      points: [
        'Prevalensi malnutrisi: estimasi proporsi.',
        'Perbedaan asupan protein: perbandingan rerata.',
        'Perbedaan kejadian hipertensi: perbandingan risiko atau analisis waktu-ke-kejadian sesuai desain.',
      ],
    },
    {
      title: '13. Melaporkan perhitungan ukuran sampel',
      paragraphs: [
        'Dalam proposal atau artikel ilmiah, peneliti harus menjelaskan bagaimana jumlah sampel ditentukan. Jangan hanya menuliskan bahwa penelitian membutuhkan 100 atau 200 peserta tanpa memberikan dasar perhitungan.',
        'Jelaskan hasil utama, rumus atau metode yang digunakan, asumsi setiap komponen, sumber nilai yang digunakan, tingkat alpha, power jika relevan, rasio kelompok, serta penyesuaian untuk desain sampling dan kehilangan peserta.',
        'Jika menggunakan perangkat lunak atau kalkulator statistik, sebutkan nama perangkat dan parameter yang dimasukkan. Peneliti juga perlu memastikan bahwa hasil perangkat lunak sesuai dengan desain penelitian.',
        'Perhitungan ukuran sampel merupakan bagian dari perencanaan penelitian, bukan cara untuk mengubah hasil agar terlihat signifikan setelah data dikumpulkan.',
      ],
      points: [
        'Tuliskan hasil utama yang menjadi dasar perhitungan.',
        'Jelaskan semua asumsi dan nilai yang digunakan.',
        'Laporkan penyesuaian desain dan nonrespons.',
        'Gunakan metode yang sesuai dengan desain penelitian.',
      ],
    },
    {
      title: "Studi kasus tesis S2 dan pengembangan S3",
      paragraphs: [
        "Tesis Ivo Yuliana (2026, Tabel 1) melaporkan 514 perempuan; untuk caregiving orang tua hanya 4 caregiver <7 jam/minggu dan 9 caregiver ≥7 jam/minggu. Ukuran total besar tidak menjamin kelompok paparan cukup. Temuan Tabel 3 pada laki-laki berupa proporsi potong lintang tersesuaikan, bukan estimasi risiko 12 bulan yang dapat langsung dipakai sebagai asumsi insidensi.",
        "Usulan latihan S3: misalkan risiko kejadian baru kebiasaan melewatkan sarapan selama 12 bulan adalah 25% pada non-caregiver dan 35% pada caregiver jam tinggi. Keduanya asumsi hipotetis, bukan hasil tesis. Dengan α dua sisi 0,05, power 80%, alokasi 1:1 dan kelompok independen, gunakan pendekatan normal dua proporsi tanpa continuity correction: n per kelompok = [1,96×√(2p̄(1−p̄)) + 0,84×√(p1(1−p1)+p2(1−p2))]²/(p2−p1)², dengan p̄=0,30.",
        "Hasil pendekatan tersebut sekitar 328,1 sehingga dibulatkan menjadi 329 orang per kelompok (658 data lengkap). Jika 80% peserta diperkirakan memiliki data follow-up lengkap, 329/0,80=411,25; rekrut 412 per kelompok (824). Ini bukan target sampel tesis S3 yang final. Untuk kohort dengan distribusi paparan tidak seimbang, klaster, kovariat, pengukuran berulang, atau interaksi, buat perhitungan sesuai desain. Verifikasi asumsi melalui data pilot/literatur dan program perhitungan.",
        "Rujukan: tesis, Tabel 1 dan 3; WHO (2006), bab 3, hlm. 52, bab 4, hlm. 71 dan 80. Rumus dua proporsi dan angka ilustrasi adalah pengayaan metodologis, bukan perhitungan asli tesis.",
      ],
      points: [
        "Langkah: tetapkan outcome dan estimand → perkirakan event rate dan perbedaan bermakna → pilih α, power, rasio alokasi → koreksi follow-up → uji skenario.",
        "Latihan: jelaskan mengapa 824 orang bukan otomatis jumlah yang cukup bila hanya sedikit peserta memiliki caregiving ≥21 jam/minggu.",
      ],
    },
  ],

  example:
    'Seorang peneliti ingin memperkirakan proporsi perempuan lanjut usia yang memiliki kebiasaan mengonsumsi buah setiap hari. Dengan tingkat kepercayaan 95%, perkiraan proporsi 50%, dan margin of error 5%, rumus satu proporsi menghasilkan kebutuhan awal sekitar 385 peserta. Jika penelitian menggunakan sampling klaster dengan design effect 1,5, kebutuhan menjadi sekitar 578 peserta. Jika tingkat respons diperkirakan 90%, jumlah yang perlu direkrut adalah sekitar 643 peserta (578 ÷ 0,90). Angka ini hanya ilustrasi. Peneliti tetap harus memeriksa apakah rumus, design effect, populasi, dan asumsi respons sesuai dengan desain penelitian sebenarnya.',

  takeaways: [
    'Ukuran sampel adalah jumlah peserta atau unit penelitian yang direncanakan untuk menjawab pertanyaan penelitian.',
    'Kebutuhan sampel bergantung pada tujuan, desain, hasil utama, variasi, effect size, alpha, dan power.',
    'Margin of error digunakan dalam estimasi, sedangkan effect size dan power penting dalam perhitungan pengujian hipotesis.',
    'Rumus satu proporsi tidak dapat digunakan untuk semua jenis penelitian.',
    'Sampling klaster dapat membutuhkan penyesuaian design effect.',
    'Nonrespons dan kehilangan peserta perlu diperhitungkan saat menentukan jumlah yang akan direkrut.',
    'Sampel besar tidak otomatis menghilangkan bias atau memperbaiki kualitas pengukuran.',
    'Semua asumsi dan langkah perhitungan harus dilaporkan secara transparan.',
    "Ukuran sampel ditentukan estimand, prevalensi paparan, outcome, presisi dan desain; tidak diambil langsung dari ukuran sampel tesis lama.",
  ],

  quiz: {
    question:
      'Seorang peneliti memperkirakan membutuhkan 385 peserta dengan data lengkap. Jika tingkat respons diperkirakan hanya 90%, berapa jumlah peserta yang sebaiknya direkrut?',
    options: [
      '346 peserta',
      '385 peserta',
      '428 peserta',
    ],
    answer: '428 peserta',
    explanation:
      'Jumlah yang perlu direkrut dihitung dengan membagi kebutuhan data lengkap dengan tingkat respons yang diperkirakan: 385 ÷ 0,90 = 427,78. Karena jumlah peserta harus berupa bilangan bulat dan kebutuhan tidak boleh kurang, hasilnya dibulatkan ke atas menjadi 428 peserta.',
  },

  glossary: [
    {
      term: 'Ukuran Sampel (Sample Size)',
      definition:
        'Jumlah peserta atau unit penelitian yang dibutuhkan untuk menjawab pertanyaan penelitian.',
    },
    {
      term: 'Populasi (Population)',
      definition:
        'Seluruh kelompok yang menjadi sasaran penelitian.',
    },
    {
      term: 'Sampel (Sample)',
      definition:
        'Sebagian anggota populasi yang dipilih untuk diteliti.',
    },
    {
      term: 'Confidence Level',
      definition:
        'Tingkat kepercayaan yang berkaitan dengan prosedur pembentukan interval estimasi.',
    },
    {
      term: 'Margin of Error',
      definition:
        'Batas kesalahan absolut yang ditoleransi dalam suatu estimasi.',
    },
    {
      term: 'Effect Size',
      definition:
        'Ukuran besarnya perbedaan atau hubungan yang ingin dideteksi dalam penelitian.',
    },
    {
      term: 'Alpha (α)',
      definition:
        'Tingkat kesalahan tipe I yang ditetapkan dalam pengujian hipotesis.',
    },
    {
      term: 'Power',
      definition:
        'Peluang mendeteksi efek sebesar yang diasumsikan jika efek tersebut benar ada berdasarkan asumsi model.',
    },
    {
      term: 'Variasi (Variability)',
      definition:
        'Tingkat perbedaan nilai atau karakteristik antarindividu dalam suatu populasi.',
    },
    {
      term: 'Design Effect',
      definition:
        'Faktor penyesuaian kebutuhan sampel akibat desain sampling yang kompleks, seperti sampling klaster.',
    },
    {
      term: 'Finite Population Correction',
      definition:
        'Koreksi yang dapat digunakan ketika sampel diambil dari populasi terbatas dengan kondisi sampling yang sesuai.',
    },
    {
      term: 'Nonresponse',
      definition:
        'Keadaan ketika orang yang terpilih sebagai sampel tidak memberikan data yang diharapkan.',
    },
    {
      term: 'Loss to Follow-up',
      definition:
        'Keadaan ketika peserta yang sudah masuk penelitian tidak dapat diikuti lagi selama masa tindak lanjut.',
    },
    {
      term: 'Primary Outcome',
      definition:
        'Hasil utama yang menjadi fokus untuk menjawab pertanyaan penelitian.',
    },
    {
      term: 'Precision',
      definition:
        'Tingkat ketelitian suatu estimasi, yang antara lain dapat dilihat dari lebar interval kepercayaan.',
    },
  ],
}

export default lesson
