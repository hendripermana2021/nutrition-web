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
  ],
  analogy: 'Bayangkan guru membuat laporan kehadiran siswa. Ia melihat kelas mana yang sering absen, siswa kelompok usia mana, dan apakah absen meningkat pada hari tertentu. Laporan itu menggambarkan pola, bukan membuktikan alasan siswa absen. Prinsipnya serupa peta kasus kolera John Snow dan grafik perubahan angka kesehatan dalam buku WHO.',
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
      title: 'Bacaan sumber',
      paragraphs: [
        'Bonita R, Beaglehole R, Kjellström T. Basic Epidemiology, edisi kedua (WHO, 2006). Bab 3, hlm. 40–43 (studi deskriptif dan ekologis, Gambar 3.1); Bab 2, hlm. 17–22 dan 29–30 (frekuensi dan standardisasi); Bab 4, hlm. 64–67 (tabel, peta, grafik); Bab 7, hlm. 121 dan 126–127 (Gambar 7.5, kejadian kolera menurut waktu; investigasi epidemi).',
        'FAO. Dietary Assessment (2018). Bab 3, hlm. 59–65 (variasi dan konteks pengumpulan data).',
        'Angka, cerita analogi, dan skenario caregiving pada materi ini adalah contoh pembelajaran ilustratif, bukan hasil penelitian nyata, kecuali dinyatakan sebagai contoh historis dari buku.',
      ],
    },
  ],
  example: 'Survei hipotetis pada 200 perempuan lansia menunjukkan jadwal makan tidak teratur pada 30 dari 100 peserta usia 60–69 dan 40 dari 100 peserta usia 70+. Proporsinya 30% dan 40%. Ini menggambarkan pola menurut usia; penyebab perbedaan belum diketahui.',
  takeaways: [
    'Deskripsi menggunakan orang, tempat, dan waktu.',
    'Penyebut dan periode harus jelas.',
    'Grafik dipilih berdasarkan jenis data.',
    'Pola menghasilkan hipotesis, bukan bukti sebab-akibat.',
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
