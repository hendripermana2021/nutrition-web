import { createStudyLesson } from '../createStudyLesson'

export default createStudyLesson({
  topic: 'Bahasa Inggris Akademik',
  englishTitle: 'Academic English',
  introduction: 'Bahasa Inggris akademik mengutamakan kejelasan, ketepatan, dan nada profesional. Dalam tulisan ilmiah, kalimat yang langsung dan istilah yang konsisten lebih membantu daripada kosakata rumit; tata bahasa perlu mendukung makna, bukan menutupi logika.',
  objectives: ['Menulis kalimat akademik yang jelas dan ringkas.', 'Menggunakan istilah, tense, dan kehati-hatian klaim secara konsisten.', 'Menyunting bahasa tanpa mengubah makna ilmiah.'],
  analogy: 'Bahasa akademik seperti label pada obat: harus ringkas, konsisten, dan tidak ambigu. Kalimat indah tetapi membingungkan dapat mengubah cara pembaca memahami temuan.',
  map: ['Susun gagasan dan kalimat topik', 'Pilih kata yang presisi', 'Tandai tingkat kepastian', 'Sunting struktur dan konsistensi'],
  sections: [
    ['Utamakan kalimat jelas', 'Satu kalimat sebaiknya menyampaikan satu gagasan utama. Gunakan struktur subjek-predikat yang jelas dan hilangkan frasa berulang atau kata pengisi.', 'Kalimat aktif sering memudahkan pembaca mengenali pelaku, tetapi bentuk pasif masih wajar ketika proses atau objek lebih penting. Pilih berdasarkan kejelasan, bukan aturan mutlak.'],
    ['Jaga istilah dan tingkat klaim', 'Gunakan nama variabel, outcome, dan kelompok secara konsisten. Hindari menerjemahkan istilah teknis secara berganti-ganti tanpa definisi.', 'Pilih kata yang sesuai kekuatan bukti: “associated with” untuk asosiasi dan “may” untuk ketidakpastian. Jangan gunakan “caused” bila rancangan dan asumsi tidak mendukung klaim kausal.'],
    ['Sunting secara bertahap', 'Periksa alur paragraf, tata bahasa, ejaan, tanda baca, satuan, singkatan, dan konsistensi angka. Baca ulang dari sudut pandang pembaca yang tidak terlibat dalam penelitian.', 'Gunakan alat bantu bahasa sebagai pemeriksa, bukan pengganti verifikasi. Pastikan suntingan tidak mengubah hasil, nuansa ketidakpastian, atau atribusi sumber.'],
  ],
  example: 'Kalimat “The intervention caused a significant improvement” dapat terlalu kuat untuk studi observasional. Bila hasil hanya menunjukkan asosiasi, tulis “The intervention group had higher observed scores...” dan jelaskan desain serta ketidakpastian.',
  quiz: { question: 'Apa prinsip paling berguna untuk bahasa akademik?', options: ['Jelas, tepat, konsisten, dan sesuai kekuatan bukti', 'Selalu memakai kata paling panjang', 'Menghindari semua kata kerja aktif'], answer: 'Jelas, tepat, konsisten, dan sesuai kekuatan bukti', explanation: 'Tujuan utama bahasa ilmiah adalah menyampaikan makna secara akurat dan terbaca.' },
  glossary: [['Hedging', 'Pilihan bahasa yang menyatakan tingkat kepastian secara proporsional.'], ['Konsistensi istilah', 'Penggunaan istilah yang sama untuk konsep yang sama di seluruh naskah.']],
  takeaways: ['Kalimat sederhana dapat menyampaikan sains yang kompleks.', 'Istilah dan tingkat kepastian harus konsisten.', 'Sunting bahasa tanpa mengubah makna atau klaim penelitian.'],
})
