import { createStudyLesson } from '../createStudyLesson'

export default createStudyLesson({
  topic: 'Persiapan Dataset',
  englishTitle: 'Dataset Preparation',
  introduction: 'Persiapan dataset membuat data mentah siap dianalisis tanpa menghilangkan jejak asalnya. Tahapan mencakup validasi struktur, penggabungan sumber, pembentukan variabel analitik, penanganan missing, serta perlindungan privasi dan dokumentasi.',
  objectives: ['Menyusun alur dari data mentah ke analitik.', 'Memvalidasi penggabungan, ID, dan transformasi.', 'Melindungi data dan membuat proses reproducible.'],
  analogy: 'Dataset analitik seperti bahan yang telah ditimbang dan diberi label untuk resep. Bahan mentah tetap disimpan, dan catatan resep menjelaskan setiap pemotongan atau pencampuran.',
  map: ['Amankan salinan sumber', 'Validasi struktur dan ID', 'Bentuk dataset analitik', 'Audit hasil dan dokumentasikan'],
  formula: `/* Contoh membuat output terpisah */
data analitik;
  set sumber;
  /* Terapkan aturan yang disetujui di sini */
run;`,
  sections: [
    ['Lindungi dan pahami sumber', 'Simpan data sumber pada lokasi akses terbatas, catat versi, asal, tanggal ekstraksi, dan kamus data. Gunakan ID penelitian, bukan pengenal langsung, bila memungkinkan.', 'Prinsip minimisasi data berarti hanya mengakses variabel yang diperlukan. Ikuti persetujuan etik, kebijakan institusi, dan aturan penyimpanan/berbagi data.'],
    ['Bangun dataset analitik terkontrol', 'Standarkan tipe dan nama, cek keunikan ID, validasi kunci gabungan, dan buat variabel turunan menurut definisi yang disetujui.', 'Setelah merge, bandingkan jumlah baris dan catat observasi yang tidak cocok. Jangan menganggap merge berhasil hanya karena program berjalan tanpa error.'],
    ['Audit dan arsipkan proses', 'Buat log langkah, versi kode, daftar eksklusi, dan pemeriksaan jumlah serta rentang setelah transformasi. Dataset analitik harus dapat dibangun ulang dari sumber yang sah.', 'Periksa bahwa tidak ada identifier sensitif masuk ke output, grafik, atau repositori kode. Batasi distribusi file dan gunakan prosedur aman sesuai kebijakan.'],
  ],
  example: 'Saat menggabungkan data kuesioner dan laboratorium, periksa apakah ID unik di tiap sumber dan apakah relasi satu-ke-satu atau satu-ke-banyak. Cocokkan jumlah peserta sebelum dan sesudah merge, lalu investigasi ID yang hilang.',
  quiz: { question: 'Apa pemeriksaan penting setelah menggabungkan dua tabel?', options: ['Jumlah baris, kecocokan ID, dan jenis relasi merge', 'Hanya memastikan SAS selesai tanpa error', 'Menghapus semua ID yang tidak cocok tanpa tinjauan'], answer: 'Jumlah baris, kecocokan ID, dan jenis relasi merge', explanation: 'Merge yang berjalan dapat tetap menghasilkan duplikasi atau kehilangan rekaman.' },
  glossary: [['Dataset analitik', 'Dataset yang telah disiapkan sesuai protokol untuk analisis tertentu.'], ['Minimisasi data', 'Prinsip membatasi pengumpulan dan akses pada data yang benar-benar diperlukan.']],
  takeaways: ['Pertahankan data mentah dan buat output analitik terpisah.', 'Validasi ID, cardinality, jumlah baris, dan transformasi.', 'Lindungi identifier dan dokumentasikan versi serta proses.'],
})
