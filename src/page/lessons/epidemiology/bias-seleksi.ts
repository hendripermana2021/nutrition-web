import type { StudyLesson } from '../lessonTypes'

// Bacaan: WHO Basic Epidemiology (2006), Bab 3, hlm. 51–54 (kesalahan dan bias seleksi); hlm. 57–58 (validitas).
// https://iris.who.int/bitstream/handle/10665/43541/9241547073_eng.pdf?sequence=1#page=64
// FAO Dietary Assessment (2018), Bab 3, hlm. 61–63 dan Bab 4, hlm. 79–82 (konteks populasi dan pemilihan metode).
// https://www.fao.org/3/i9940en/I9940EN.pdf#page=79

const lesson: StudyLesson = {
  topic: 'Bias Seleksi',
  englishTitle: 'Selection Bias',
  introduction: 'Bias seleksi terjadi ketika cara orang masuk, bertahan, atau dipilih untuk dianalisis membuat estimasi tidak mencerminkan hubungan atau ukuran yang ingin diteliti. Kesalahan ini berasal dari proses pemilihan peserta. Sampel yang besar sekalipun tidak menjamin bebas dari bias seleksi.',
  objectives: [
    'Membedakan populasi sasaran, sumber, dan sampel.',
    'Mengenali bias relawan, nonrespons, dan kehilangan tindak lanjut.',
    'Membedakan masalah representasi dan bias asosiasi.',
    'Memahami langkah pencegahan dan batas perbaikan statistik.',
  ],
  analogy: 'Bayangkan kamu ingin mengetahui rata-rata nilai seluruh kelas, tetapi hanya bertanya pada siswa yang datang ke bimbingan tambahan. Mereka mungkin berbeda dari siswa lain. Jika kehadiran bimbingan berkaitan dengan nilai, hasilnya bisa menyimpang. Analogi ini mengikuti penjelasan WHO mengenai perbedaan karakteristik orang yang masuk atau bertahan dalam penelitian.',
  map: [
    'Definisikan populasi sasaran',
    'Periksa sumber dan cara rekrutmen',
    'Periksa nonrespons dan kehilangan peserta',
    'Bandingkan karakteristik',
    'Tafsirkan kemungkinan bias',
  ],
  sections: [
    {
      title: '1. Populasi sasaran, sumber, dan sampel',
      paragraphs: [
        'Populasi sasaran adalah kelompok yang ingin dipahami. Populasi sumber adalah kelompok yang secara nyata dapat menghasilkan peserta penelitian. Sampel adalah orang yang akhirnya diteliti.',
        'Perbedaan ketiganya tidak selalu menjadi bias terhadap setiap estimasi. Untuk menghitung prevalensi populasi, keterwakilan penting; untuk mengukur asosiasi, mekanisme seleksi yang berkaitan dengan paparan dan outcome dapat merusak estimasi hubungan.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?w=1200&q=80',
        alt: 'Kelompok orang berdiskusi dalam suatu kegiatan',
        caption: 'Peneliti harus menentukan populasi dan kelompok peserta dengan jelas.',
        position: 'middle',
      },
    },
    {
      title: '2. Bagaimana seleksi menjadi masalah?',
      paragraphs: [
        'Bias relawan muncul jika orang yang bersedia ikut berbeda secara relevan dari yang tidak bersedia. Nonrespons muncul ketika peserta terpilih tidak memberikan data. Pada studi kasus-kontrol, kontrol rumah sakit dapat memiliki pola paparan berbeda dari populasi sumber.',
        'Misalnya, survei gizi di acara komunitas pada jam kerja mungkin kurang menjangkau perempuan yang sibuk merawat keluarga. Jika kesempatan hadir juga berkaitan dengan pola makan, estimasi hubungan dapat berubah.',
      ],
      points: [
        'Relawan: siapa yang mau ikut?',
        'Nonrespons: siapa yang tidak menjawab?',
        'Kontrol: apakah berasal dari populasi sumber?',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1200&q=80',
        alt: 'Sekelompok orang berpartisipasi dalam kegiatan komunitas',
        caption: 'Orang yang bersedia ikut penelitian mungkin berbeda dari mereka yang tidak ikut.',
        position: 'middle',
      },
    },
    {
      title: '3. Kehilangan tindak lanjut',
      paragraphs: [
        'Dalam kohort, sejumlah peserta mungkin pindah, sakit, atau berhenti ikut. Kehilangan tidak otomatis menyebabkan bias; masalah muncul bila berkaitan dengan paparan dan kemungkinan outcome sehingga kelompok yang tersisa tidak lagi memberi perbandingan yang sesuai.',
        'Catat jumlah, waktu, dan alasan keluar pada setiap kelompok. Bandingkan informasi awal peserta yang bertahan dan yang hilang.',
      ],
    },
    {
      title: '4. Collider bias sebagai pengayaan',
      paragraphs: [
        'Bayangkan kehadiran dalam suatu acara dipengaruhi oleh waktu luang dan minat kesehatan. Jika analisis hanya memasukkan orang yang hadir, kedua faktor yang semula tidak berkaitan dapat tampak berhubungan. Kehadiran menjadi collider, yaitu akibat bersama dari dua faktor.',
        'Tidak semua bias seleksi dapat dipulihkan dengan regresi. Pembobotan atau analisis sensitivitas mungkin membantu bila informasi dan asumsi memadai, tetapi tidak dapat secara ajaib mengganti data yang tidak pernah dikumpulkan.',
      ],
    },
    {
      title: '5. Pencegahan pada penelitian caregiving',
      paragraphs: [
        'Tetapkan kriteria dan kerangka sampel yang sesuai. Sediakan kesempatan yang realistis bagi responden dengan jadwal berbeda, gunakan prosedur rekrutmen konsisten, dan catat jumlah yang memenuhi syarat, menolak, serta menyelesaikan survei.',
        'Jika memungkinkan, bandingkan peserta dan nonpeserta berdasarkan informasi yang etis tersedia. Jelaskan populasi yang dapat diwakili, arah bias yang mungkin terjadi, dan keterbatasan.',
      ],
    },
    {
      title: 'Bacaan sumber',
      paragraphs: [
        'Bonita R, Beaglehole R, Kjellström T. Basic Epidemiology, edisi kedua (WHO, 2006). Bab 3, hlm. 51–54 (kesalahan dan bias seleksi); hlm. 57–58 (validitas).',
        'FAO. Dietary Assessment (2018). Bab 3, hlm. 61–63 dan Bab 4, hlm. 79–82 (konteks populasi dan pemilihan metode).',
        'Collider dan analisis pembobotan adalah pengayaan metodologi modern; bukan pembahasan formal buku WHO 2006.',
        'Angka, cerita analogi, dan skenario caregiving pada materi ini adalah contoh pembelajaran ilustratif, bukan hasil penelitian nyata, kecuali dinyatakan sebagai contoh historis dari buku.',
      ],
    },
  ],
  example: 'Survei ilustratif ingin menggambarkan seluruh perempuan usia lanjut di kota, tetapi hanya merekrut anggota klub olahraga. Proporsi aktivitas fisik yang terlihat mungkin lebih tinggi dibanding populasi sasaran. Untuk penelitian hubungan caregiving dan aktivitas, seleksi dapat berdampak berbeda tergantung hubungan antara keanggotaan klub, caregiving, dan aktivitas.',
  takeaways: [
    'Bias seleksi berasal dari mekanisme pemilihan atau bertahannya peserta.',
    'Tidak semua sampel tidak representatif membiaskan semua estimasi.',
    'Catat nonrespons dan kehilangan tindak lanjut.',
    'Sampel besar atau regresi saja tidak menghapus bias.',
  ],
  quiz: {
    question: 'Survei aktivitas fisik seluruh kota hanya dilakukan pada anggota klub olahraga. Masalah paling jelas bagi estimasi proporsi populasi adalah?',
    options: [
      'Bias seleksi',
      'Recall bias',
      'Kesalahan menghitung mean',
      'Modifikasi efek',
    ],
    answer: 'Bias seleksi',
    explanation: 'Cara merekrut membatasi siapa yang masuk. Anggota klub mungkin berbeda dalam aktivitas dari populasi sasaran.',
  },
  glossary: [
    {
      term: 'Populasi sasaran',
      definition: 'Kelompok yang menjadi tujuan inferensi.',
    },
    {
      term: 'Populasi sumber',
      definition: 'Kelompok yang dapat menghasilkan peserta penelitian.',
    },
    {
      term: 'Nonrespons',
      definition: 'Orang terpilih tidak ikut atau tidak menjawab.',
    },
    {
      term: 'Loss to follow-up',
      definition: 'Peserta berhenti diamati.',
    },
    {
      term: 'Collider',
      definition: 'Variabel yang merupakan akibat bersama dua faktor.',
    },
    {
      term: 'Validitas eksternal',
      definition: 'Sejauh mana hasil dapat diterapkan pada populasi lain.',
    },
  ],
}

export default lesson
