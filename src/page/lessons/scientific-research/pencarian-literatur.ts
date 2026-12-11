import { createStudyLesson } from '../createStudyLesson'

export default createStudyLesson({
  topic: 'Pencarian Literatur Ilmiah',
  englishTitle: 'Scientific Literature Search',
  introduction: 'Pencarian literatur ilmiah adalah proses terencana untuk menemukan bukti yang relevan dan dapat ditelusuri. Strategi yang baik mengubah pertanyaan penelitian menjadi konsep pencarian, memilih basis data yang sesuai, dan mencatat cara pencarian agar dapat diperbarui.',
  objectives: ['Memecah pertanyaan menjadi konsep pencarian.', 'Menggunakan sinonim dan operator Boolean secara tepat.', 'Mendokumentasikan basis data, tanggal, dan strategi pencarian.'],
  analogy: 'Mencari artikel seperti memancing dengan jaring: kata kunci terlalu sempit bisa melewatkan ikan, sedangkan terlalu luas menghasilkan banyak tangkapan yang tidak relevan. Strategi bertahap membantu menemukan keseimbangan.',
  map: ['Tentukan pertanyaan', 'Susun konsep dan sinonim', 'Cari beberapa sumber', 'Saring dan catat strategi'],
  formula: `Konsep A (sinonim OR sinonim) AND
Konsep B (sinonim OR sinonim)
Contoh: (nutrition OR diet) AND (older adults OR elderly)`,
  sections: [
    ['Turunkan pertanyaan menjadi konsep', 'PICO/PECO atau kerangka lain membantu memisahkan populasi, paparan/intervensi, pembanding, dan outcome. Tidak semua unsur harus menjadi kata wajib dalam setiap pencarian.', 'Buat sinonim, variasi ejaan, singkatan, dan istilah terkontrol. Gunakan OR untuk menggabungkan sinonim dan AND untuk menghubungkan konsep berbeda.'],
    ['Pilih basis data dan susun query', 'PubMed, Scopus, Embase, dan sumber lain memiliki cakupan serta sintaks berbeda. Pilihan bergantung pada disiplin, akses, dan tujuan tinjauan.', 'Uji query, lihat apakah artikel kunci ditemukan, dan periksa hasil relevan maupun yang meleset. Gunakan filter secara hati-hati agar tidak membuang studi yang sesuai.'],
    ['Catat agar dapat direplikasi', 'Simpan query persis, nama basis data dan platform, tanggal pencarian, filter, serta jumlah hasil. Catat pula deduplikasi dan tahapan penyaringan.', 'Pencarian dapat diperbarui karena literatur terus bertambah. Dokumentasi memungkinkan orang lain mengulang, memeriksa, atau memperluas strategi.'],
  ],
  example: 'Untuk pertanyaan pola makan lansia dan risiko jatuh, buat konsep populasi lansia dan konsep pola makan/intervensi nutrisi serta outcome jatuh. Tambahkan sinonim, lalu uji apakah artikel yang diketahui relevan muncul sebelum menjalankan pencarian final.',
  quiz: { question: 'Operator Boolean OR paling tepat digunakan untuk...', options: ['Menggabungkan sinonim dalam satu konsep', 'Mewajibkan dua konsep berbeda muncul bersama', 'Menghapus semua artikel lama'], answer: 'Menggabungkan sinonim dalam satu konsep', explanation: 'OR memperluas pencarian dengan menerima salah satu sinonim; AND menghubungkan konsep.' },
  glossary: [['Operator Boolean', 'Kata AND, OR, dan NOT untuk menggabungkan atau membatasi istilah pencarian.'], ['Istilah terkontrol', 'Kosakata baku yang digunakan basis data untuk mengindeks topik.']],
  takeaways: ['Ubah pertanyaan menjadi konsep dan sinonim.', 'Gunakan AND antar-konsep dan OR antar-sinonim.', 'Simpan strategi, tanggal, platform, filter, dan jumlah hasil.'],
})
