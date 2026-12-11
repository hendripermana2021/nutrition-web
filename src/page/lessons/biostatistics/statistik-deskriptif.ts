import type { StudyLesson } from '../lessonTypes'

const lesson: StudyLesson = {
    topic: 'Statistik Deskriptif',
    englishTitle: 'Descriptive Statistics',
    introduction:
      'Statistik deskriptif membantu merangkum data agar pola penting mudah dilihat. Ukuran seperti frekuensi, rata-rata, median, dan simpangan baku, bersama tabel serta grafik, menggambarkan data yang dikumpulkan—tetapi tidak dengan sendirinya membuktikan hubungan sebab-akibat atau mewakili populasi yang lebih luas.',
    objectives: [
      'Membedakan ringkasan pusat, sebaran, dan bentuk distribusi.',
      'Memilih tabel atau grafik yang sesuai dengan jenis data.',
      'Menjelaskan batas statistik deskriptif.',
    ],
    analogy:
      'Statistik deskriptif seperti ringkasan perjalanan: peta menunjukkan rute, jarak total, waktu, dan titik berhenti. Ringkasan itu membantu memahami perjalanan yang terjadi, tetapi tidak otomatis menjelaskan bagaimana perjalanan orang lain akan berlangsung.',
    map: ['Kenali jenis data', 'Ringkas pusat dan sebaran', 'Tampilkan pola', 'Tafsirkan dalam konteks'],
    sections: [
      {
        title: 'Mulai dari jenis data',
        paragraphs: [
          'Data kategorik menyatakan kelompok, seperti jenis kelamin, status merokok, atau kategori diagnosis. Data numerik menyatakan ukuran atau hitungan, seperti usia, tekanan darah, atau jumlah kunjungan. Skala pengukuran dan distribusi menentukan ringkasan yang masuk akal.',
          'Frekuensi dan persentase sering sesuai untuk kategori. Data numerik dapat diringkas dengan ukuran pusat dan sebaran. Data ordinal memiliki urutan tetapi jarak antar kategori belum tentu sama, sehingga perlu ditafsirkan hati-hati.',
        ],
      },
      {
        title: 'Ringkas pusat, sebaran, dan bentuk',
        paragraphs: [
          'Ukuran pusat menjelaskan nilai yang mewakili bagian tengah data, misalnya mean, median, atau modus. Ukuran sebaran menjelaskan variasi, misalnya rentang, rentang interkuartil, dan simpangan baku. Bentuk distribusi dapat memperlihatkan kemencengan, kelompok, atau nilai ekstrem.',
          'Dua kelompok dapat memiliki mean sama tetapi sebaran sangat berbeda. Karena itu, laporan hasil biasanya menyajikan lebih dari satu ringkasan yang sesuai dengan skala dan bentuk data.',
        ],
      },
      {
        title: 'Pilih tampilan yang membantu pembaca',
        paragraphs: [
          'Tabel frekuensi sesuai untuk kategori; histogram atau boxplot dapat membantu melihat distribusi numerik; grafik garis dapat menunjukkan perubahan dari waktu ke waktu. Judul, label sumbu, satuan, jumlah pengamatan, dan catatan sumber membuat grafik lebih mudah dibaca.',
          'Grafik tidak menggantikan pemeriksaan data. Sumbu yang dipotong, skala tidak konsisten, atau penggunaan persentase tanpa penyebut dapat memberi kesan yang salah.',
        ],
      },
    ],
    example:
      'Laporan kelas dapat menyajikan jumlah mahasiswa menurut program studi, median usia, serta mean dan simpangan baku nilai ujian bila distribusinya cukup sesuai. Grafik sebaran dapat menunjukkan apakah ada nilai yang jauh berbeda sebelum ringkasan ditafsirkan.',
    takeaways: [
      'Statistik deskriptif merangkum data yang diamati.',
      'Pilih ukuran berdasarkan jenis data dan distribusinya.',
      'Ringkasan dan grafik perlu disertai satuan, penyebut, dan konteks.',
    ],
    quiz: {
      question: 'Apa tujuan utama statistik deskriptif?',
      options: ['Merangkum dan menggambarkan data yang diamati', 'Membuktikan penyebab penyakit tanpa desain penelitian', 'Menghilangkan semua variasi data'],
      answer: 'Merangkum dan menggambarkan data yang diamati',
      explanation: 'Statistik deskriptif membantu menyajikan pola data; inferensi ke populasi dan klaim sebab memerlukan pertimbangan tambahan.',
    },
    glossary: [
      { term: 'Frekuensi', definition: 'Jumlah pengamatan pada suatu kategori atau nilai.' },
      { term: 'Distribusi', definition: 'Pola nilai dan frekuensi suatu variabel.' },
    ],
  }

export default lesson
