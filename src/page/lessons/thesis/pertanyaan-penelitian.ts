import { createStudyLesson } from '../createStudyLesson'

export default createStudyLesson({
  topic: 'Pertanyaan Penelitian',
  englishTitle: 'Research Question',
  introduction: 'Pertanyaan penelitian menetapkan apa yang hendak dijawab, pada siapa, dan dalam konteks apa. Pertanyaan yang fokus memandu tinjauan pustaka, desain, variabel, ukuran sampel, dan analisis sehingga seluruh tesis bekerja menuju tujuan yang sama.',
  objectives: ['Menyusun pertanyaan yang spesifik dan dapat dijawab.', 'Memastikan pertanyaan sesuai desain dan sumber daya.', 'Menjaga konsistensi pertanyaan, tujuan, dan outcome.'],
  analogy: 'Pertanyaan penelitian seperti tujuan pada peta navigasi. Jika tujuan kabur, rute, kendaraan, dan waktu perjalanan juga sulit dipilih.',
  map: ['Tentukan masalah', 'Tentukan populasi dan konsep', 'Periksa kelayakan dan etika', 'Selaraskan tujuan serta metode'],
  sections: [
    ['Buat pertanyaan fokus', 'Tentukan populasi, paparan/intervensi, pembanding bila relevan, outcome, dan rentang waktu. Kerangka PICO/PECO membantu mengorganisasi pertanyaan kuantitatif.', 'Hindari pertanyaan yang terlalu luas atau memuat beberapa outcome utama tanpa prioritas. Istilah kunci harus dapat dioperasionalkan menjadi variabel atau data yang bisa diperoleh.'],
    ['Uji kelayakan dan nilai', 'Pertanyaan perlu menarik, penting, etis, relevan, dan dapat dijawab dengan waktu, akses, keterampilan, serta sumber daya yang tersedia.', 'Periksa apakah bukti yang ada sudah menjawabnya dan apakah hasil dapat mengubah pemahaman atau praktik. Konsultasikan dengan pembimbing dan pihak yang memahami populasi.'],
    ['Pastikan metode menjawabnya', 'Desain, sampel, pengukuran, dan analisis harus langsung berkaitan dengan pertanyaan. Outcome primer ditetapkan jelas sebelum analisis agar keputusan tidak berubah mengikuti hasil.', 'Jika sumber daya atau data tidak mendukung pertanyaan, revisi ruang lingkup secara terbuka. Jangan memaksakan metode yang tersedia untuk menjawab pertanyaan yang tidak cocok.'],
  ],
  example: '“Apakah pola makan tertentu memengaruhi kesehatan?” terlalu luas. Pertanyaan dapat dipersempit dengan menyebut kelompok usia, definisi pola makan, outcome tertentu, lokasi, desain, dan periode pengamatan.',
  quiz: { question: 'Apa manfaat utama pertanyaan penelitian yang fokus?', options: ['Mengarahkan pilihan desain, pengukuran, sampel, dan analisis', 'Menjamin hasil signifikan', 'Menghapus kebutuhan tinjauan pustaka'], answer: 'Mengarahkan pilihan desain, pengukuran, sampel, dan analisis', explanation: 'Pertanyaan yang jelas menyatukan keputusan metodologis, tetapi tidak menjamin hasil tertentu.' },
  glossary: [['Outcome primer', 'Hasil utama yang ditetapkan sebagai fokus utama penelitian.'], ['Kelayakan', 'Kemungkinan melaksanakan studi dengan sumber daya, waktu, akses, dan etika yang tersedia.']],
  takeaways: ['Nyatakan populasi, konsep, outcome, dan konteks secara spesifik.', 'Uji penting, etis, dan layak sebelum menetapkan pertanyaan.', 'Setiap metode harus berkontribusi menjawab pertanyaan.'],
})
