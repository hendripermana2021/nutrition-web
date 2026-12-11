import type { CoreLesson } from '../lessonTypes'

const lesson: CoreLesson = {
    topic: 'Micronutrients',
    title: 'Mikronutrien: Vitamin dan Mineral',
    englishTitle: 'Micronutrients',
    introduction:
      'Mikronutrien adalah vitamin dan mineral yang dibutuhkan tubuh dalam jumlah relatif kecil, tetapi tetap penting untuk menjalankan banyak proses kehidupan. Mikronutrien tidak menyediakan kalori secara langsung; perannya lebih mirip membantu tubuh mengolah energi, membentuk jaringan, menjaga pertahanan tubuh, dan mengatur kerja organ.',
    objectives: [
      'Membedakan vitamin dan mineral serta memahami bahwa jumlah kebutuhan kecil bukan berarti kepentingannya kecil.',
      'Mengenali fungsi dan contoh sumber beberapa mikronutrien penting.',
      'Memahami faktor yang memengaruhi penyerapan serta risiko kekurangan dan kelebihan.',
    ],
    analogy:
      'Bayangkan tubuh seperti sebuah pabrik besar. Karbohidrat, protein, dan lemak adalah bahan baku serta sumber tenaga, sementara vitamin dan mineral adalah alat ukur, baut, pelumas, dan petugas pengatur mesin. Jumlahnya tidak banyak, tetapi tanpa bagian-bagian kecil itu proses pabrik bisa terganggu. Analogi ini hanya menjelaskan peran pendukung; vitamin dan mineral memiliki fungsi biologis yang berbeda-beda.',
    sections: [
      {
        title: 'Vitamin dan mineral: berbeda bentuk, sama-sama diperlukan',
        paragraphs: [
          'Vitamin adalah senyawa organik yang membantu reaksi tubuh, misalnya dalam penggunaan energi, pembentukan sel darah, penglihatan, dan fungsi kekebalan. Mineral adalah unsur anorganik yang berperan dalam struktur dan pengaturan tubuh, misalnya sebagai bagian tulang, cairan tubuh, atau protein pengangkut oksigen.',
          'Vitamin dapat dikelompokkan menjadi vitamin larut air (kelompok B dan C) dan larut lemak (A, D, E, dan K). Pengelompokan ini membantu menjelaskan bagaimana vitamin diserap dan disimpan, tetapi tidak berarti satu kelompok selalu lebih baik daripada yang lain. Mineral mencakup mineral yang dibutuhkan lebih banyak, seperti kalsium, serta mineral jejak seperti zat besi dan seng.',
        ],
        points: [
          'Vitamin A mendukung penglihatan dan pemeliharaan jaringan; sumbernya antara lain sayuran berwarna oranye atau hijau tua serta pangan hewani tertentu.',
          'Vitamin C membantu pembentukan kolagen dan meningkatkan penyerapan zat besi non-heme; jambu biji, jeruk, dan beberapa sayuran merupakan sumbernya.',
          'Folat berperan dalam pembentukan DNA dan sel; sayuran berdaun hijau dan kacang-kacangan dapat menyumbang folat.',
          'Kalsium berperan dalam tulang, gigi, dan kontraksi otot; zat besi membantu pengangkutan oksigen; seng berperan dalam berbagai enzim dan fungsi kekebalan.',
        ],
      },
      {
        title: 'Penyerapan dan interaksi zat gizi',
        paragraphs: [
          'Zat gizi tidak bekerja dalam ruang kosong. Bentuk makanan, cara memasak, kondisi saluran cerna, kebutuhan tubuh, serta zat lain dalam makanan dapat memengaruhi jumlah yang diserap. Contohnya, vitamin C dari buah atau sayur dapat membantu penyerapan zat besi non-heme dari pangan nabati. Sebaliknya, senyawa tertentu dalam teh dan kopi dapat mengurangi penyerapan zat besi bila dikonsumsi berdekatan dengan sumber zat besi.',
          'Vitamin larut lemak diserap bersama lemak makanan dan sebagian dapat disimpan di tubuh. Karena itu, penggunaan suplemen dosis tinggi tanpa kebutuhan yang jelas dapat berisiko, khususnya untuk vitamin yang dapat menumpuk. Suplemen juga dapat berinteraksi dengan obat atau kondisi kesehatan tertentu.',
        ],
      },
      {
        title: 'Kekurangan dan kelebihan',
        paragraphs: [
          'Asupan yang tidak mencukupi dalam waktu lama dapat menyebabkan dampak berbeda sesuai zat gizi yang kurang. Kekurangan zat besi, misalnya, dapat berkontribusi pada anemia; kekurangan vitamin A dapat mengganggu penglihatan; dan kekurangan yodium dapat memengaruhi produksi hormon tiroid. Gejalanya tidak selalu khas dan tidak dapat dipastikan hanya dari satu tanda.',
          'Kelebihan juga mungkin terjadi, terutama dari suplemen atau produk dosis tinggi, dan dapat menimbulkan efek yang merugikan. Tidak semua orang membutuhkan suplemen yang sama. Penilaian kebutuhan dan pemeriksaan sebaiknya dilakukan bersama tenaga kesehatan, terutama pada kehamilan, penyakit kronis, atau penggunaan obat.',
        ],
      },
      {
        title: 'Cara berpikir tentang kecukupan mikronutrien',
        paragraphs: [
          'Pola makan yang beragam membantu menyediakan aneka mikronutrien karena setiap kelompok pangan memiliki kombinasi zat gizi yang berbeda. Sayuran dan buah beraneka warna, kacang-kacangan, pangan pokok, sumber protein, serta pangan yang difortifikasi dapat berkontribusi dalam pola makan sehari-hari sesuai ketersediaan dan kebutuhan.',
          'Warna makanan bisa menjadi pengingat untuk bervariasi, tetapi warna bukan alat diagnosis dan tidak menjamin semua kebutuhan terpenuhi. Fortifikasi juga berarti zat gizi tertentu ditambahkan ke pangan; periksa label untuk mengetahui kandungan dan takaran saji.',
        ],
      },
    ],
    example:
      'Seseorang makan tempe dengan sayur dan buah. Tempe menyumbang protein dan sejumlah mineral; sayuran menyumbang folat serta berbagai komponen lain; buah seperti jambu biji menyumbang vitamin C. Vitamin C dapat membantu penyerapan zat besi non-heme dari makanan nabati. Ini contoh interaksi, bukan jaminan bahwa kebutuhan setiap zat gizi pasti tercukupi.',
    takeaways: [
      'Mikronutrien terdiri atas vitamin dan mineral; dibutuhkan sedikit, tetapi menjalankan fungsi penting.',
      'Sumber pangan yang beragam lebih masuk akal daripada mengandalkan satu bahan atau suplemen tanpa alasan.',
      'Kekurangan maupun kelebihan dapat berdampak pada kesehatan; gejala saja tidak cukup untuk mendiagnosisnya.',
    ],
  }

export default lesson
