import type { StudyLesson } from '../lessonTypes'

// Bacaan: WHO Basic Epidemiology (2006), Bab 2, hlm. 17–22, terutama Gambar 2.2 dan 2.3 (prevalensi, insidensi, durasi dan person-time).
// https://iris.who.int/bitstream/handle/10665/43541/9241547073_eng.pdf?sequence=1#page=30

const lesson: StudyLesson = {
  topic: 'Prevalensi dan Insidensi',
  englishTitle: 'Prevalence and Incidence',
  introduction: 'Prevalensi mengukur proporsi orang yang memiliki kondisi tertentu, sedangkan insidensi mengukur kemunculan kejadian baru pada orang yang masih berisiko. Insidensi dapat dinyatakan sebagai risiko (insidensi kumulatif) atau laju berdasarkan waktu pengamatan (person-time). Pilihan ukuran bergantung pada pertanyaan dan desain penelitian.',
  objectives: [
    'Membedakan prevalensi titik dan periode.',
    'Menghitung insidensi kumulatif dan laju insidensi.',
    'Memahami pembilang, penyebut, dan person-time.',
    'Menjelaskan hubungan frekuensi dan durasi kondisi.',
  ],
  analogy: 'Bayangkan sebuah kotak berisi bola. Bola yang sudah ada saat kamu memotret kotak menggambarkan prevalensi. Bola baru yang masuk menggambarkan insidensi; bola yang keluar menggambarkan pemulihan atau keluar dari populasi. Jika bola bertahan lama, isi kotak bisa banyak walaupun bola baru yang masuk sedikit. Ini menyederhanakan konsep Gambar 2.2–2.3 buku WHO tentang durasi dan kasus baru.',
  map: [
    'Tentukan definisi kondisi dan populasi',
    'Pisahkan kasus yang ada dan baru',
    'Hitung penyebut dan waktu',
    'Pilih ukuran',
    'Tafsirkan',
  ],
  formula: 'Prevalensi titik = Kasus yang ada saat t ÷ Populasi yang sesuai saat t\nInsidensi kumulatif = Kasus baru ÷ Populasi berisiko pada awal periode\nLaju insidensi = Kasus baru ÷ Total person-time berisiko',
  sections: [
    {
      title: '1. Prevalensi: semua kasus yang ada',
      paragraphs: [
        'Pada satu tanggal, 80 dari 1.000 orang memenuhi definisi kondisi tertentu. Prevalensi titik = 80/1.000 × 100% = 8%. Kasus lama dan kasus baru yang masih memiliki kondisi termasuk dalam pembilang.',
        'Prevalensi periode mencakup orang yang memiliki kondisi kapan pun selama periode tertentu, termasuk yang pulih sebelum periode selesai. Dalam populasi tertutup gunakan populasi yang sesuai; untuk populasi berubah, WHO menggunakan populasi berisiko pada pertengahan periode sebagai pendekatan.',
      ],
      points: [
        'Titik: satu waktu.',
        'Periode: setiap saat selama rentang waktu.',
        'Prevalensi bukan risiko kejadian baru.',
      ],
    },
    {
      title: '2. Insidensi kumulatif: risiko kasus baru',
      paragraphs: [
        'Ikuti 400 peserta tanpa kondisi pada awal studi. Dalam satu tahun, 20 mengalami kondisi pertama kali. Jika tindak lanjut semua lengkap, insidensi kumulatif = 20/400 × 100% = 5% selama satu tahun.',
        'Penyebutnya adalah orang yang berisiko pada awal periode, bukan termasuk kasus lama. Apabila banyak peserta hilang atau waktunya berbeda, metode analisis waktu-ke-kejadian mungkin diperlukan.',
      ],
    },
    {
      title: '3. Laju insidensi: kasus baru per waktu berisiko',
      paragraphs: [
        'Person-time menjumlahkan lama setiap orang berada dalam pengamatan dan masih berisiko. Satu orang diamati 12 bulan, satu 6 bulan karena kejadian, dan satu 9 bulan sebelum pindah: total 27 orang-bulan.',
        'Misalnya, satu kejadian terjadi selama 27 orang-bulan. Laju = 1/27 = sekitar 3,7 kasus per 100 orang-bulan. Laju bukan persentase risiko; satuannya adalah kejadian per unit person-time.',
      ],
    },
    {
      title: '4. Mengapa prevalensi dan insidensi berbeda?',
      paragraphs: [
        'Prevalensi bergantung pada banyaknya kasus baru dan lamanya kondisi. Pada kondisi yang jarang dan relatif stabil, hubungan perkiraan P ≈ I × D dapat digunakan: I adalah laju insidensi dan D rata-rata durasi dalam satuan waktu yang sama.',
        'Prevalensi yang naik belum tentu berarti insidensi meningkat. Misalnya, kondisi dapat bertahan lebih lama sehingga lebih banyak kasus yang sedang ada walaupun kemunculan kasus baru tetap.',
      ],
    },
    {
      title: '5. Memilih ukuran dalam penelitian gizi',
      paragraphs: [
        'Survei potong lintang yang mengukur kebiasaan makan pada satu periode menghasilkan proporsi atau prevalensi perilaku, bukan langsung insidensi. Jika ingin mengetahui berapa peserta mulai mengalami perilaku atau kondisi tertentu, diperlukan definisi kejadian baru dan data tindak lanjut.',
        'Selalu laporkan pembilang, penyebut, periode, definisi kondisi, satuan dan ketidakpastian bila tersedia.',
      ],
    },
    {
      title: 'Bacaan sumber',
      paragraphs: [
        'Bonita R, Beaglehole R, Kjellström T. Basic Epidemiology, edisi kedua (WHO, 2006). Bab 2, hlm. 17–22, terutama Gambar 2.2 dan 2.3 (prevalensi, insidensi, durasi dan person-time).',
        'Angka, cerita analogi, dan skenario caregiving pada materi ini adalah contoh pembelajaran ilustratif, bukan hasil penelitian nyata, kecuali dinyatakan sebagai contoh historis dari buku.',
      ],
    },
  ],
  example: 'Dari 1.000 peserta, 80 memiliki kondisi pada awal studi (prevalensi 8%). Dari 920 peserta yang awalnya tidak memiliki kondisi, 46 mengalami kondisi baru setelah satu tahun; dengan tindak lanjut lengkap, insidensi kumulatif = 46/920 = 5%. Tidak dapat menghitung prevalensi akhir tanpa mengetahui pemulihan, kematian, dan perubahan populasi.',
  takeaways: [
    'Prevalensi menghitung kondisi yang ada.',
    'Insidensi kumulatif menghitung risiko kejadian baru selama periode.',
    'Laju insidensi memakai person-time.',
    'Durasi memengaruhi prevalensi.',
  ],
  quiz: {
    question: '400 orang bebas kondisi pada awal studi, 20 menjadi kasus dalam satu tahun, seluruhnya memiliki status akhir. Berapa insidensi kumulatif?',
    options: [
      '5% selama satu tahun',
      '20%',
      '5 kasus per orang-tahun',
      '20 kasus per 100 orang-tahun',
    ],
    answer: '5% selama satu tahun',
    explanation: '20/400 × 100% = 5%. Person-time tidak diberikan, sehingga laju tidak bisa dihitung.',
  },
  glossary: [
    {
      term: 'Prevalensi',
      definition: 'Proporsi populasi yang memiliki kondisi pada waktu/periode tertentu.',
    },
    {
      term: 'Insidensi kumulatif',
      definition: 'Risiko kejadian baru selama periode pada kelompok awal berisiko.',
    },
    {
      term: 'Laju insidensi',
      definition: 'Kasus baru dibagi person-time berisiko.',
    },
    {
      term: 'Person-time',
      definition: 'Akumulasi waktu individu diamati dalam keadaan berisiko.',
    },
    {
      term: 'Populasi berisiko',
      definition: 'Orang yang berpotensi mengalami kejadian yang diteliti.',
    },
    {
      term: 'Durasi',
      definition: 'Lamanya kondisi berlangsung.',
    },
  ],
}

export default lesson
