import { createStudyLesson } from '../createStudyLesson'

export default createStudyLesson({
  topic: 'Tinjauan Pustaka',
  englishTitle: 'Literature Review',
  introduction: 'Tinjauan pustaka menyintesis apa yang telah diketahui, bagaimana bukti diperoleh, bagian mana yang belum pasti, dan bagaimana penelitian baru ditempatkan. Tinjauan yang kuat mengelompokkan temuan berdasarkan tema atau metode, bukan sekadar merangkum artikel satu per satu.',
  objectives: ['Mengorganisasi literatur berdasarkan tema dan bukti.', 'Membandingkan metode serta kekuatan studi.', 'Menyusun sintesis yang mengarah ke pertanyaan riset.'],
  analogy: 'Tinjauan pustaka seperti menyusun mosaik: setiap artikel adalah satu keping. Makna muncul dari pola keseluruhan, termasuk bagian yang cocok, bertentangan, atau masih kosong.',
  map: ['Tetapkan cakupan', 'Kelompokkan dan ekstrak temuan', 'Bandingkan mutu dan konsistensi', 'Sintesis menuju kesenjangan'],
  sections: [
    ['Tetapkan tujuan dan cakupan', 'Jelaskan topik, populasi, rentang waktu, jenis bukti, dan batas tinjauan. Tinjauan naratif, scoping, dan sistematis memiliki tujuan serta standar pelaporan yang berbeda.', 'Pertanyaan yang fokus membantu menentukan artikel mana yang relevan. Untuk tinjauan sistematis, protokol, pencarian komprehensif, dan proses seleksi terdokumentasi diperlukan.'],
    ['Ekstrak dan bandingkan bukti', 'Buat matriks literatur berisi desain, sampel, paparan/intervensi, outcome, hasil utama, keterbatasan, dan konteks. Kelompokkan studi menurut tema atau pendekatan.', 'Perhatikan perbedaan definisi, pengukuran, populasi, dan risiko bias. Temuan yang berbeda tidak selalu berarti satu studi salah; konteks dan metode bisa menjelaskannya.'],
    ['Bangun sintesis, bukan daftar', 'Simpulkan pola yang konsisten, ketidaksepakatan, kualitas bukti, dan keterbatasan pengetahuan. Jelaskan alasan logis mengapa pertanyaan penelitian berikutnya diperlukan.', 'Setiap klaim harus didukung sumber yang tepat. Hindari memilih hanya artikel yang mendukung sudut pandang dan jangan menyalin narasi abstrak.'],
  ],
  example: 'Alih-alih menulis “Artikel A menemukan..., Artikel B menemukan...”, kelompokkan temuan berdasarkan desain atau populasi, lalu jelaskan apakah hubungan diet dan risiko penyakit konsisten serta faktor metodologis yang mungkin menerangkan perbedaan.',
  quiz: { question: 'Apa ciri utama sintesis literatur yang baik?', options: ['Menghubungkan pola, perbedaan metode, dan keterbatasan antarstudi', 'Menyebut setiap abstrak secara berurutan', 'Hanya memasukkan studi yang mendukung hipotesis'], answer: 'Menghubungkan pola, perbedaan metode, dan keterbatasan antarstudi', explanation: 'Sintesis membangun gambaran bukti secara keseluruhan, bukan daftar ringkasan terpisah.' },
  glossary: [['Sintesis', 'Penggabungan dan penafsiran temuan lintas sumber untuk menjawab suatu pertanyaan.'], ['Matriks literatur', 'Tabel kerja untuk membandingkan desain, metode, hasil, dan keterbatasan studi.']],
  takeaways: ['Tentukan jenis tinjauan dan cakupannya.', 'Bandingkan metode dan mutu, bukan hanya kesimpulan.', 'Sintesis harus menunjukkan pola, konflik, dan hal yang belum diketahui.'],
})
