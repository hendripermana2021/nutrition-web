import { createStudyLesson } from '../createStudyLesson'

export default createStudyLesson({
  topic: 'Menulis Abstrak',
  englishTitle: 'Abstract Writing',
  introduction: 'Abstrak adalah ringkasan mandiri yang membantu pembaca memahami pertanyaan, metode, hasil utama, dan kesimpulan. Abstrak terstruktur biasanya memuat latar belakang/tujuan, metode, hasil, dan kesimpulan dengan batas kata yang ditetapkan jurnal.',
  objectives: ['Meringkas bagian artikel secara akurat.', 'Memilih hasil kuantitatif yang paling informatif.', 'Menghindari klaim baru atau berlebihan.'],
  analogy: 'Abstrak seperti trailer yang jujur: memberi gambaran inti cerita tanpa memasukkan adegan yang tidak ada di film atau mengungkapkan kesimpulan yang tak didukung.',
  map: ['Tulis tujuan spesifik', 'Ringkas metode inti', 'Cantumkan hasil utama', 'Tarik kesimpulan terbatas'],
  sections: [
    ['Tulis tujuan dan metode secara ringkas', 'Nyatakan masalah dan tujuan dalam kalimat spesifik. Ringkas desain, setting, peserta, paparan/intervensi, outcome, dan metode analisis yang benar-benar penting untuk menafsirkan temuan.', 'Hindari rincian latar belakang yang terlalu luas. Abstrak harus mencerminkan isi artikel serta jenis desain secara tepat.'],
    ['Prioritaskan hasil utama', 'Laporkan hasil yang menjawab tujuan, dengan angka dan ukuran efek yang relevan serta interval bila batas kata memungkinkan. Pastikan nilai sama dengan naskah utama.', 'Jangan menyebut “bermakna” tanpa ukuran dan konteks. Jika hasil tidak pasti atau tidak signifikan, jelaskan estimasi dan ketidakpastian secara jujur.'],
    ['Buat kesimpulan yang sepadan', 'Kesimpulan menjawab tujuan tanpa memperluas populasi atau mengklaim kausalitas di luar desain. Nyatakan implikasi secara proporsional.', 'Periksa batas kata, struktur wajib, singkatan, kata kunci, dan aturan jurnal. Jangan memasukkan informasi yang tidak ditemukan di bagian artikel.'],
  ],
  example: 'Untuk studi kohort, abstrak sebaiknya menyebut lama tindak lanjut dan ukuran asosiasi yang relevan. Kesimpulan menyatakan hubungan yang ditemukan, bukan menyebut paparan “menyebabkan” outcome bila keterbatasan desain tidak mendukungnya.',
  quiz: { question: 'Apa aturan utama kesimpulan dalam abstrak?', options: ['Harus sejalan dengan hasil dan batas desain', 'Boleh memperkenalkan temuan baru', 'Harus selalu menyatakan intervensi berhasil'], answer: 'Harus sejalan dengan hasil dan batas desain', explanation: 'Abstrak adalah ringkasan naskah, bukan tempat menambahkan klaim baru.' },
  glossary: [['Abstrak terstruktur', 'Abstrak dengan subjudul yang ditetapkan, seperti tujuan, metode, hasil, dan kesimpulan.'], ['Ukuran efek', 'Angka yang menggambarkan besar hubungan atau perbedaan utama.']],
  takeaways: ['Gunakan abstrak untuk merangkum, bukan menambah temuan.', 'Cantumkan metode dan hasil yang menjawab tujuan.', 'Pastikan klaim, angka, dan batas desain konsisten dengan naskah.'],
})
