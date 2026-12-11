import { createStudyLesson } from '../createStudyLesson'

export default createStudyLesson({
  topic: 'Rencana Analisis Statistik',
  englishTitle: 'Statistical Analysis Plan',
  introduction: 'Rencana analisis statistik menjelaskan bagaimana data akan menjawab pertanyaan sebelum hasil diketahui. Dokumen ini menetapkan outcome, populasi analisis, metode, kovariat, penanganan missing, asumsi, dan analisis sensitivitas sehingga keputusan tidak berubah secara oportunistik.',
  objectives: ['Menyusun analisis yang ditautkan pada tujuan.', 'Menentukan populasi, outcome, kovariat, dan metode.', 'Mencatat missing, asumsi, serta analisis tambahan.'],
  analogy: 'Rencana analisis seperti aturan pertandingan sebelum pertandingan dimulai. Semua tim tahu cara skor dihitung; aturan tidak diganti setelah melihat siapa yang unggul.',
  map: ['Turunkan tujuan menjadi estimand', 'Tentukan sampel dan variabel', 'Pilih model dan diagnostik', 'Tetapkan missing, sensitivitas, dan pelaporan'],
  formula: `Untuk setiap tujuan, tetapkan:
populasi → outcome → paparan/pembanding
→ ukuran efek → model → asumsi → sensitivitas`,
  sections: [
    ['Tentukan tujuan dan estimand', 'Tuliskan populasi target, outcome, paparan atau intervensi, pembanding, horizon waktu, dan ukuran efek yang ingin diperkirakan.', 'Prioritaskan outcome utama dan analisis utama. Jika beberapa outcome atau perbandingan penting, jelaskan hierarki dan pengendalian pengujian berganda bila diperlukan.'],
    ['Spesifikasikan model dan data', 'Pilih metode menurut skala outcome, desain, sampling, dan struktur data. Nyatakan pengodean, kelompok referensi, kovariat serta alasan, interaksi yang direncanakan, dan kriteria eksklusi.', 'Tentukan cara menangani missing, pencilan, ketidakpatuhan, pengukuran berulang, dan asumsi. Rencanakan diagnostik yang relevan sebelum melihat hasil.'],
    ['Rencanakan transparansi', 'Tetapkan analisis sensitivitas yang menguji asumsi penting, bentuk tabel/figur, dan cara melaporkan estimasi beserta interval.', 'Perubahan setelah analisis dimulai harus dicatat dengan tanggal, alasan, dan status konfirmatori/eksploratif. Rencana bukan pengganti penilaian, tetapi menjaga jejak keputusan.'],
  ],
  example: 'Untuk outcome numerik, rencana dapat menetapkan perbedaan mean antar kelompok sebagai estimand, model linear dengan kovariat yang dipilih berdasar kerangka, pemeriksaan residual, dan analisis sensitivitas untuk strategi missing.',
  quiz: { question: 'Kapan rencana analisis utama idealnya ditetapkan?', options: ['Sebelum hasil utama diketahui', 'Setelah mencoba banyak model lalu memilih yang signifikan', 'Hanya setelah menulis diskusi'], answer: 'Sebelum hasil utama diketahui', explanation: 'Penetapan sebelumnya membantu mengurangi keputusan yang dipengaruhi hasil.' },
  glossary: [['Estimand', 'Besaran atau efek yang secara spesifik ingin diperkirakan oleh penelitian.'], ['Analisis sensitivitas', 'Analisis alternatif terencana untuk menilai dampak asumsi atau keputusan metodologis.']],
  takeaways: ['Hubungkan tiap analisis dengan tujuan dan estimand.', 'Tentukan outcome, kovariat, missing, asumsi, dan diagnostik.', 'Catat perubahan dan bedakan analisis konfirmatori dari eksploratif.'],
})
