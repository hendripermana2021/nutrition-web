import { createStudyLesson } from '../createStudyLesson'

export default createStudyLesson({
  topic: 'Definisi Variabel',
  englishTitle: 'Variable Definition',
  introduction: 'Definisi variabel menerjemahkan konsep penelitian menjadi nilai yang dapat diamati dan dianalisis. Definisi operasional yang jelas menetapkan sumber data, satuan, kategori, waktu ukur, dan cara menangani nilai yang tidak tersedia.',
  objectives: ['Membedakan konstruk dan variabel operasional.', 'Mendefinisikan pengukuran dan pengodean.', 'Menjaga konsistensi variabel dengan kerangka dan analisis.'],
  analogy: 'Konsep “haus” abstrak; alat ukur seperti jumlah gelas yang diminum atau skala rasa haus memberi cara konkret mengamatinya. Pilihan alat menghasilkan jenis informasi yang berbeda.',
  map: ['Tentukan konstruk', 'Pilih indikator dan instrumen', 'Tetapkan satuan, waktu, dan kode', 'Uji konsistensi serta dokumentasikan'],
  sections: [
    ['Bedakan konsep dengan ukuran', 'Konstruk seperti status gizi atau aktivitas fisik tidak selalu diamati langsung. Pilih indikator yang tervalidasi atau jelaskan alasan penggunaan ukuran tertentu.', 'Satu konstruk bisa diukur dengan instrumen berbeda dan menghasilkan makna berbeda. Catat populasi validasi, periode recall, satuan, serta batas interpretasi.'],
    ['Buat definisi operasional lengkap', 'Untuk tiap variabel, tulis nama, peran, jenis, sumber, satuan, metode ukur, kategori dan referensinya, jadwal, serta kode missing.', 'Batas kategori harus punya dasar protokol atau bukti, dan nilai tepat pada batas perlu ditangani konsisten. Hindari kategori ambigu seperti “normal” tanpa rentang dan rujukan.'],
    ['Pastikan keterulangan', 'Buat kamus data yang memungkinkan anggota tim mengodekan data dengan cara sama. Uji formulir dan aturan pada contoh sebelum pengumpulan penuh.', 'Perubahan definisi selama studi perlu dicatat dan dinilai dampaknya. Jangan mengganti pengukuran setelah melihat hasil tanpa menyatakan perubahan tersebut.'],
  ],
  example: '“Asupan tinggi” tidak cukup operasional. Tentukan instrumen, jumlah hari recall, satuan, metode agregasi, batas kategori, dan apakah nilai merujuk pada asupan energi terkoreksi.',
  quiz: { question: 'Apa yang perlu ada dalam definisi operasional?', options: ['Cara ukur, satuan/kode, sumber, dan waktu pengukuran', 'Nama konsep saja', 'Interpretasi hasil yang diharapkan'], answer: 'Cara ukur, satuan/kode, sumber, dan waktu pengukuran', explanation: 'Detail tersebut membuat pengukuran jelas dan dapat diulang.' },
  glossary: [['Konstruk', 'Konsep abstrak yang hendak dipelajari.'], ['Definisi operasional', 'Aturan praktis untuk mengukur, mengode, dan menafsirkan variabel dalam studi.']],
  takeaways: ['Konsep abstrak memerlukan indikator yang terdefinisi.', 'Catat sumber, instrumen, satuan, waktu, dan pengodean.', 'Uji definisi agar pengukuran konsisten dan dapat diulang.'],
})
