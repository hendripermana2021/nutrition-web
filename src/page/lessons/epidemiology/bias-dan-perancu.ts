import type { StudyLesson } from '../lessonTypes'

// Bacaan: WHO Basic Epidemiology (2006), Bab 3, hlm. 51–59 (random error, selection bias, measurement bias, confounding, validitas dan etika); Bab 5, hlm. 89–91 (penilaian penjelasan alternatif).
// https://iris.who.int/bitstream/handle/10665/43541/9241547073_eng.pdf?sequence=1#page=64
// FAO Dietary Assessment (2018), Bab 3, hlm. 59–76 (variasi, error, reproduksibilitas, validitas dan kontrol mutu).
// https://www.fao.org/3/i9940en/I9940EN.pdf#page=77

const lesson: StudyLesson = {
  topic: 'Bias dan Perancu',
  englishTitle: 'Bias and Confounding',
  introduction: 'Hasil epidemiologi dapat menyimpang karena bias, perancu, atau variasi acak. Bias seleksi timbul dari pemilihan peserta; bias informasi dari pengukuran; perancu muncul ketika pengaruh faktor lain tercampur dengan asosiasi paparan dan outcome. Buku WHO memisahkan kesalahan sistematis dari perancu agar peneliti memilih tindakan yang tepat.',
  objectives: [
    'Membedakan kesalahan acak, bias seleksi, bias informasi dan perancu.',
    'Mengenali contoh sederhana masing-masing masalah.',
    'Menentukan pencegahan pada desain dan analisis.',
    'Menafsirkan hasil berdasarkan validitas dan presisi.',
  ],
  analogy: 'Bayangkan ingin membandingkan nilai seluruh kelas. Jika hanya siswa rajin yang ikut tes, masalahnya pemilihan peserta. Jika mesin penilai salah membaca jawaban, masalahnya informasi. Jika salah satu kelas sudah belajar tambahan sebelum tes, waktu belajar dapat mencampur perbandingan. Ini menggabungkan tiga pokok bahasan Bab 3 WHO dan menunjukkan mengapa solusinya berbeda.',
  map: [
    'Periksa siapa yang diteliti',
    'Periksa bagaimana data diukur',
    'Tentukan faktor perancu',
    'Nilai presisi dan validitas',
    'Laporkan keterbatasan',
  ],
  sections: [
    {
      title: '1. Kesalahan acak versus bias',
      paragraphs: [
        'Kesalahan acak menimbulkan ketidakpastian estimasi karena variasi sampling atau pengukuran. Sampel yang lebih besar dan pengukuran berulang yang sesuai dapat membantu meningkatkan presisi.',
        'Bias adalah penyimpangan sistematis pada estimasi yang dituju. Sampel besar dapat menghasilkan estimasi yang sangat presisi tetapi tetap keliru. Validitas internal berarti hasil tepat untuk kelompok penelitian; validitas eksternal berkaitan dengan penerapan hasil pada populasi lain.',
      ],
    },
    {
      title: '2. Bias seleksi: siapa yang teramati?',
      paragraphs: [
        'Jika rekrutmen atau kehilangan peserta berkaitan dengan variabel yang diteliti, hasil dapat menyimpang. Misalnya, meneliti pola makan semua perempuan lansia hanya melalui anggota klub kesehatan dapat menghasilkan proporsi yang tidak mewakili populasi.',
        'Untuk asosiasi, mekanisme seleksi perlu diperiksa, bukan sekadar menilai ukuran sampel. Perbaiki kerangka sampling, rekrutmen dan pelaporan nonrespons; statistik tidak selalu dapat memperbaiki seleksi.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=1200&q=80',
        alt: 'Sekelompok orang berkumpul dalam kegiatan bersama',
        caption: 'Cara memilih peserta menentukan kelompok yang akhirnya diteliti.',
        position: 'middle',
      },
    },
    {
      title: '3. Bias informasi: apakah pengukuran tepat?',
      paragraphs: [
        'Dalam penelitian makanan, seseorang dapat lupa camilan atau salah memperkirakan porsi. Bila kelompok dengan durasi caregiving berbeda juga berbeda dalam ketelitian laporan, perbandingan paparan atau outcome dapat menyimpang.',
        'Gunakan instrumen sesuai populasi, prosedur netral dan konsisten, uji coba, kalibrasi, pelatihan, dan bila perlu pengukuran berulang. FAO membahas sumber error dan validitas penilaian asupan secara khusus.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?w=1200&q=80',
        alt: 'Percakapan antara beberapa orang dalam suasana wawancara atau diskusi',
        caption: 'Proses wawancara perlu dilakukan secara konsisten dan tidak mengarahkan jawaban.',
        position: 'middle',
      },
    },
    {
      title: '4. Perancu: mengapa pembanding belum setara?',
      paragraphs: [
        'Contoh WHO: kebiasaan merokok dapat mencampur hubungan antara kopi dan penyakit jantung. Perancu tidak harus berasal dari alat ukur atau cara merekrut; ia berkaitan dengan struktur hubungan paparan dan outcome.',
        'Identifikasi faktor sebelum paparan menggunakan kerangka kausal. Randomisasi, restriction, matching, stratifikasi, standardisasi atau model statistik dapat digunakan sesuai desain. Hindari penyesuaian mediator dan collider tanpa mempertimbangkan target efek.',
      ],
    },
    {
      title: '5. Tiga masalah, tiga pertanyaan pencegahan',
      paragraphs: [
        'Seleksi: siapa yang ikut atau tersisa? Informasi: bagaimana data diperoleh dan diklasifikasikan? Perancu: apakah kelompok pembanding berbeda dalam faktor penyebab outcome yang relevan?',
        'Sebelum menyimpulkan asosiasi, periksa kemungkinan ketiganya, presisi, dan urutan waktu. Laporkan keterbatasan yang belum dapat diatasi, bukan menyatakan penelitian bebas bias hanya karena p-value kecil.',
      ],
    },
    {
      title: '6. Aplikasi pada penelitian caregiving dan gizi',
      paragraphs: [
        'Seleksi mungkin terjadi bila caregiver yang paling sibuk tidak sempat mengikuti survei. Informasi mungkin bermasalah bila jawaban terkait waktu caregiving atau makanan kurang akurat. Kesehatan awal dapat menjadi calon perancu bila memengaruhi paparan dan kebiasaan makan.',
        'Solusinya tidak sama: perlu strategi rekrutmen, prosedur pengukuran, dan analisis yang direncanakan terpisah. Hasil survei potong lintang tetap harus dilaporkan sebagai asosiasi.',
      ],
    },
    {
      title: 'Bacaan sumber',
      paragraphs: [
        'Bonita R, Beaglehole R, Kjellström T. Basic Epidemiology, edisi kedua (WHO, 2006). Bab 3, hlm. 51–59 (random error, selection bias, measurement bias, confounding, validitas dan etika); Bab 5, hlm. 89–91 (penilaian penjelasan alternatif).',
        'FAO. Dietary Assessment (2018). Bab 3, hlm. 59–76 (variasi, error, reproduksibilitas, validitas dan kontrol mutu).',
        'Mediator dan collider merupakan pengayaan untuk membedakan jalur kausal dari perancu.',
        'Angka, cerita analogi, dan skenario caregiving pada materi ini adalah contoh pembelajaran ilustratif, bukan hasil penelitian nyata, kecuali dinyatakan sebagai contoh historis dari buku.',
      ],
    },
  ],
  example: 'Survei hipotetis menunjukkan kelompok caregiving lama memiliki proporsi jadwal makan tidak teratur lebih tinggi. Sebelum menyimpulkan, periksa apakah caregiver sibuk tidak terwakili (seleksi), apakah laporan makanan berbeda ketelitiannya (informasi), dan apakah kondisi kesehatan sebelumnya mencampur perbandingan (perancu).',
  takeaways: [
    'Bias seleksi berkaitan dengan proses pemilihan.',
    'Bias informasi berkaitan dengan kualitas pengukuran.',
    'Perancu berkaitan dengan faktor lain yang mencampur asosiasi.',
    'Presisi dan validitas adalah hal berbeda.',
    'Pencegahan dimulai sebelum pengumpulan data.',
  ],
  quiz: {
    question: 'Kelompok A dan B menggunakan alat ukur berbeda, dan alat B secara konsisten menghasilkan nilai terlalu tinggi. Masalah utamanya apa?',
    options: [
      'Bias informasi',
      'Bias seleksi',
      'Perancu yang pasti',
      'Modifikasi efek',
    ],
    answer: 'Bias informasi',
    explanation: 'Perbedaan alat menghasilkan kesalahan sistematis dalam pengukuran antar kelompok.',
  },
  glossary: [
    {
      term: 'Bias',
      definition: 'Penyimpangan sistematis dari estimasi yang dituju.',
    },
    {
      term: 'Selection bias',
      definition: 'Penyimpangan akibat proses pemilihan atau bertahannya peserta.',
    },
    {
      term: 'Information bias',
      definition: 'Penyimpangan akibat kesalahan pengukuran dan pelaporan.',
    },
    {
      term: 'Confounding',
      definition: 'Percampuran asosiasi karena faktor lain.',
    },
    {
      term: 'Random error',
      definition: 'Variasi acak dalam estimasi atau pengukuran.',
    },
    {
      term: 'Presisi',
      definition: 'Derajat ketidakpastian atau variasi estimasi.',
    },
    {
      term: 'Validitas',
      definition: 'Ketepatan estimasi terhadap target yang ingin diukur.',
    },
  ],
}

export default lesson
