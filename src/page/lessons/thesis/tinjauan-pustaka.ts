import { createStudyLesson } from '../createStudyLesson'

export default createStudyLesson({
  topic: 'Tinjauan Pustaka',
  englishTitle: 'Literature Review',
  introduction: 'Dalam tesis, tinjauan pustaka membangun dasar konseptual dan empiris untuk pertanyaan penelitian. Bagian ini menyintesis teori, definisi, temuan, dan keterbatasan bukti sehingga pembaca memahami posisi serta alasan studi dilakukan.',
  objectives: ['Menyusun cakupan pencarian yang relevan.', 'Menyintesis bukti menurut tema dan kualitas.', 'Menghubungkan tinjauan dengan gap dan kerangka penelitian.'],
  analogy: 'Tinjauan pustaka seperti menyiapkan fondasi bangunan: bukan menumpuk semua batu yang ditemukan, tetapi memilih bahan yang kuat dan menjelaskan bagaimana bagian-bagian menopang rancangan.',
  map: ['Tetapkan cakupan', 'Cari dan seleksi sumber', 'Kelompokkan serta telaah bukti', 'Sintesis menuju kerangka dan gap'],
  sections: [
    ['Rancang strategi pencarian', 'Turunkan pertanyaan menjadi konsep dan sinonim, pilih sumber yang tepat, tetapkan cakupan waktu/bahasa bila diperlukan, dan simpan strategi serta tanggal pencarian.', 'Seleksi sumber didasarkan pada relevansi, kredibilitas, dan kecocokan desain. Gunakan artikel primer dan tinjauan berkualitas, serta verifikasi sumber kutipan.'],
    ['Susun sintesis bertema', 'Kelompokkan studi menurut konsep, populasi, metode, atau urutan perkembangan pengetahuan. Matriks ekstraksi membantu membandingkan desain, ukuran, hasil, dan keterbatasan.', 'Jangan membuat paragraf yang hanya merangkum satu artikel. Hubungkan konsistensi, konflik, dan alasan metodologis atau konteks yang mungkin menjelaskannya.'],
    ['Bangun argumen untuk studi', 'Tunjukkan apa yang telah diketahui, apa yang masih belum pasti, dan bagaimana pertanyaan tesis mengisi bagian penting dari pengetahuan.', 'Gunakan kutipan untuk mendukung klaim yang sesuai. Hindari kutipan sekunder bila sumber primer tersedia dan jangan menyatakan gap tanpa pencarian memadai.'],
  ],
  example: 'Subbab dapat diatur menurut konsep paparan, outcome, bukti pada populasi sasaran, dan keterbatasan metode terdahulu. Penutup kemudian menunjukkan gap yang langsung menuntun ke pertanyaan dan kerangka tesis.',
  quiz: { question: 'Apa bedanya sintesis dengan daftar ringkasan artikel?', options: ['Sintesis membandingkan pola, perbedaan, dan mutu bukti lintas studi', 'Sintesis menyebut judul artikel saja', 'Tidak ada perbedaan'], answer: 'Sintesis membandingkan pola, perbedaan, dan mutu bukti lintas studi', explanation: 'Sintesis mengembangkan argumen dari keseluruhan bukti.' },
  glossary: [['Sumber primer', 'Laporan langsung penelitian atau data asli.'], ['Sintesis literatur', 'Pengorganisasian dan penafsiran bukti lintas sumber.']],
  takeaways: ['Tinjauan harus berfokus pada pertanyaan tesis.', 'Kelompokkan dan bandingkan bukti, bukan sekadar merangkum.', 'Akhiri dengan gap dan alasan studi yang jelas.'],
})
