import type { StudyLesson } from '../lessonTypes'

// Bacaan: WHO Basic Epidemiology (2006), Bab 3, hlm. 40–43 (studi deskriptif dan ekologis, Gambar 3.1); Bab 2, hlm. 17–22 dan 29–30 (frekuensi dan standardisasi); Bab 4, hlm. 64–67 (tabel, peta, grafik); Bab 7, hlm. 121 dan 126–127 (Gambar 7.5, kejadian kolera menurut waktu; investigasi epidemi).
// https://iris.who.int/bitstream/handle/10665/43541/9241547073_eng.pdf?sequence=1#page=53
// FAO Dietary Assessment (2018), Bab 3, hlm. 59–65 (variasi dan konteks pengumpulan data).
// https://www.fao.org/3/i9940en/I9940EN.pdf#page=77

const lesson: StudyLesson = {
  topic: 'Epidemiologi Deskriptif',
  englishTitle: 'Descriptive Epidemiology',
  introduction: 'Epidemiologi deskriptif menjawab pertanyaan siapa yang terdampak, di mana, kapan, dan seberapa sering suatu masalah terjadi. Tujuannya menggambarkan keadaan populasi, membuat prioritas kesehatan, dan menemukan dugaan yang dapat diuji dalam penelitian analitik. Deskripsi tidak dengan sendirinya membuktikan penyebab.',
  objectives: [
    'Mengenali pola person, place, dan time.',
    'Membedakan jumlah kasus dan proporsi.',
    'Memilih tabel, peta, atau grafik sesuai data.',
    'Menyusun hipotesis dari pola tanpa menyimpulkan kausalitas.',
    "Menyusun deskripsi orang, tempat, waktu, dan distribusi variabel dari kedua studi tesis.",
  ],
  analogy: "Laporan absensi sekolah menunjukkan kelas mana, hari apa, dan berapa siswa yang absen. Laporan itu belum menjelaskan mengapa mereka absen. Epidemiologi deskriptif juga memetakan siapa, di mana, dan kapan.",
  map: [
    'Definisikan kasus dan populasi',
    'Kelompokkan menurut orang, tempat, waktu',
    'Hitung ukuran yang sesuai',
    'Tampilkan pola',
    'Buat hipotesis',
  ],
  sections: [
    {
      title: '1. Tiga dimensi: orang, tempat, waktu',
      paragraphs: [
        'Orang (person): usia, jenis kelamin, pekerjaan, atau karakteristik relevan. Tempat (place): rumah, daerah, atau wilayah tempat kondisi ditemukan. Waktu (time): tanggal, musim, tren tahunan, atau periode penelitian.',
        'Misalnya, peneliti menggambarkan proporsi perempuan usia 60–69 dan 70+ yang memiliki kebiasaan makan tertentu, menurut area tempat tinggal dan periode survei. Kategori perlu dibuat jelas sebelum analisis.',
      ],
      points: [
        'Person = siapa?',
        'Place = di mana?',
        'Time = kapan?',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=1200&q=80',
        alt: 'Sekelompok orang dari berbagai usia sedang berkumpul',
        caption: 'Karakteristik individu membantu peneliti memahami kelompok mana yang terdampak.',
        position: 'middle',
      },
    },
    {
      title: '2. Jumlah kasus versus ukuran frekuensi',
      paragraphs: [
        'Daerah A memiliki 50 kasus dari 1.000 orang dan B 30 dari 300 orang. A memiliki kasus lebih banyak, tetapi proporsi B lebih besar: 10% dibanding 5%.',
        'Perbedaan struktur usia, definisi kasus, metode pengumpulan, atau cakupan pelaporan dapat memengaruhi perbandingan. Untuk populasi dengan struktur usia berbeda, pertimbangkan perbandingan khusus usia atau standardisasi usia.',
      ],
      points: [
        'Jumlah untuk beban absolut.',
        'Proporsi atau laju untuk perbandingan yang sesuai.',
      ],
    },
    {
      title: '3. Menyajikan data dengan tepat',
      paragraphs: [
        'Tabel menunjukkan angka rinci. Diagram batang cocok untuk membandingkan kategori; grafik garis cocok untuk tren waktu. Peta titik memperlihatkan lokasi kasus dan peta angka menggunakan ukuran frekuensi per wilayah.',
        'Kurva epidemi adalah histogram jumlah kasus berdasarkan waktu mulai gejala; ini membantu melihat bentuk kejadian wabah tetapi bukan bukti pasti sumbernya. Judul, satuan, penyebut, dan periode harus jelas.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=80',
        alt: 'Dashboard dengan grafik dan visualisasi data',
        caption: 'Tabel, grafik, dan peta merupakan alat untuk menyampaikan hasil epidemiologi deskriptif.',
        position: 'middle',
      },
    },
    {
      title: '4. Dari pola menuju hipotesis',
      paragraphs: [
        'Buku WHO menampilkan perubahan angka kematian ibu di Swedia dalam rentang waktu panjang. Tren dapat menimbulkan pertanyaan tentang perubahan pelayanan atau kondisi masyarakat, tetapi faktor berbeda perlu diuji sebelum menafsirkan penyebabnya.',
        'Contoh dalam studi gizi: bila kelompok caregiving lebih lama melaporkan jadwal makan tidak teratur lebih sering, pertanyaan selanjutnya adalah apakah hubungan itu tetap ada setelah memperhitungkan faktor relevan.',
      ],
    },
    {
      title: '5. Kualitas data dan keterbatasan',
      paragraphs: [
        'Data yang hilang, peserta tidak terwakili, dan pengukuran yang berbeda dapat menghasilkan gambaran yang menyesatkan. Jangan menyebut prevalensi populasi bila data hanya menggambarkan sampel yang tidak mewakilinya.',
        'Simpulkan apa yang ditemukan pada populasi dan periode penelitian; pisahkan temuan deskriptif dari hipotesis.',
      ],
    },
    {
      title: "Studi kasus tesis S2 dan pengembangan S3",
      paragraphs: [
        "Pada tesis S2 Ivo Yuliana (2026), orang: perempuan ≥60 tahun pada Studi 1 dan laki-laki serta perempuan usia 21–69 tahun pada Studi 2; tempat: Toon City, Ehime, dan survei daring Jepang; waktu: 2015–2018 dan Januari–Februari 2025. Ini adalah dimensi orang, tempat, waktu menurut pendekatan WHO (2006, bab 1–3).",
        "Tabel 1 Studi 1 melaporkan jumlah peserta 460 non-caregiver, 22 caregiver total <7 jam/minggu, dan 32 caregiver total ≥7 jam/minggu (jumlah 514). Proporsi kelompok dalam sampel masing-masing sekitar 89,5%, 4,3%, dan 6,2%. Ini adalah distribusi kategori total caregiving dalam sampel, bukan prevalensi caregiver seluruh Jepang.",
        "Pengayaan S3: buat Tabel 1 karakteristik sampel, tampilkan n dan persentase per penyebut, mean (SD) atau median (IQR), serta data hilang. Bandingkan distribusi sampel dengan populasi yang dituju. Perbedaan dua survei tidak dapat ditafsirkan sebagai tren waktu karena peserta dan pengukurannya berbeda.",
      ],
    },
    {
      title: 'Bacaan sumber',
      paragraphs: [
        "Ivo Yuliana (2026). Associations of Caregiving Time with Dietary Habits and Lifestyles Among Japanese Adults. Tesis S2, Ehime University; Metode, Hasil, Diskusi, Tabel 1–4. Dokumen sumber dalam proyek.",
        'Bonita R, Beaglehole R, Kjellström T. Basic Epidemiology, edisi kedua (WHO, 2006). Bab 3, hlm. 40–43 (studi deskriptif dan ekologis, Gambar 3.1); Bab 2, hlm. 17–22 dan 29–30 (frekuensi dan standardisasi); Bab 4, hlm. 64–67 (tabel, peta, grafik); Bab 7, hlm. 121 dan 126–127 (Gambar 7.5, kejadian kolera menurut waktu; investigasi epidemi).',
        'FAO. Dietary Assessment (2018). Bab 3, hlm. 59–65 (variasi dan konteks pengumpulan data).',
        'Angka yang dirujuk secara eksplisit ke tesis S2 berasal dari dokumen penelitian. Analogi, latihan hitung hipotetis, dan usulan S3 adalah pengayaan pembelajaran, bukan hasil tambahan dari tesis.',
      ],
    },
  ],
  example: 'Survei hipotetis pada 200 perempuan lansia menunjukkan jadwal makan tidak teratur pada 30 dari 100 peserta usia 60–69 dan 40 dari 100 peserta usia 70+. Proporsinya 30% dan 40%. Ini menggambarkan pola menurut usia; penyebab perbedaan belum diketahui.',
  takeaways: [
    'Deskripsi menggunakan orang, tempat, dan waktu.',
    'Penyebut dan periode harus jelas.',
    'Grafik dipilih berdasarkan jenis data.',
    'Pola menghasilkan hipotesis, bukan bukti sebab-akibat.',
    "Deskripsi sampel memberi konteks untuk interpretasi; tidak otomatis berlaku bagi populasi nasional.",
  ],
  quiz: {
    question: 'Grafik apa yang paling tepat untuk menampilkan tren prevalensi tahunan?',
    options: [
      'Diagram garis',
      'Peta titik',
      'Diagram batang kategori tanpa urutan waktu',
      'Tabel tanpa tahun',
    ],
    answer: 'Diagram garis',
    explanation: 'Grafik garis menampilkan perubahan menurut urutan waktu dengan jelas.',
  },
  glossary: [
    {
      term: 'Person',
      definition: 'Karakteristik individu yang diamati.',
    },
    {
      term: 'Place',
      definition: 'Lokasi terjadinya atau ditemukannya kondisi.',
    },
    {
      term: 'Time',
      definition: 'Waktu atau periode pengamatan.',
    },
    {
      term: 'Standardisasi',
      definition: 'Teknik membandingkan ukuran setelah menyamakan distribusi faktor tertentu, misalnya usia.',
    },
    {
      term: 'Hipotesis',
      definition: 'Dugaan yang dapat diuji dengan data penelitian lain.',
    },
  ],
}

export default lesson
