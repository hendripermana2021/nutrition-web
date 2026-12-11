import { createStudyLesson } from '../createStudyLesson'

export default createStudyLesson({
  topic: 'Kesenjangan Penelitian',
  englishTitle: 'Research Gap',
  introduction: 'Kesenjangan penelitian adalah ketidakpastian atau keterbatasan bukti yang penting dan dapat dijawab. Kesenjangan bukan sekadar topik yang belum pernah diteliti; perlu ditunjukkan melalui tinjauan bukti dan alasan mengapa jawabannya bernilai.',
  objectives: ['Membedakan gap nyata dari klaim “belum pernah diteliti”.', 'Mendukung gap dengan bukti literatur.', 'Menghubungkan gap dengan pertanyaan dan kontribusi studi.'],
  analogy: 'Saat menyusun puzzle, bagian kosong baru penting bila memengaruhi gambar yang ingin dipahami. Tidak semua ruang kosong perlu diisi oleh penelitian baru.',
  map: ['Petakan bukti yang tersedia', 'Temukan ketidakpastian penting', 'Nilai kelayakan dan nilai tambah', 'Rumuskan pertanyaan yang menjawab gap'],
  sections: [
    ['Temukan ketidakpastian yang spesifik', 'Gap dapat berupa populasi yang kurang terwakili, hasil studi yang tidak konsisten, pengukuran yang lemah, kurangnya bukti temporal, atau implementasi yang belum diuji.', 'Tinjau keterbatasan studi dengan kritis, tetapi jangan mengulang klaim penulis tanpa verifikasi. Periksa apakah pertanyaan sebenarnya sudah dijawab oleh bukti lain.'],
    ['Uji penting dan dapat dijawab', 'Gap harus relevan bagi ilmu, praktik, atau kebijakan, dan dapat diselidiki dengan sumber daya serta metode yang tersedia. Pertimbangkan etika, akses data, waktu, dan ukuran sampel.', 'Topik baru tidak otomatis bernilai. Nilai kontribusi dibanding penelitian yang sudah ada dan kemungkinan temuan mengubah pemahaman atau keputusan.'],
    ['Hubungkan gap dengan rancangan', 'Rumuskan kalimat yang menyatakan apa yang diketahui, apa yang masih belum pasti, mengapa hal itu penting, dan bagaimana studi yang diusulkan akan membantu.', 'Pertanyaan dan tujuan harus langsung menanggapi gap. Jangan menjanjikan bahwa satu studi kecil akan menyelesaikan seluruh masalah bidang.'],
  ],
  example: 'Bukti tentang pola makan dan kesehatan lansia mungkin banyak, tetapi sebagian besar berasal dari populasi perkotaan. Jika konteks pedesaan berbeda dan pertanyaan tersebut penting serta datanya dapat dikumpulkan, gap populasi dapat dirumuskan secara terukur.',
  quiz: { question: 'Apa yang membuat suatu kesenjangan penelitian meyakinkan?', options: ['Didukung sintesis bukti, penting, dan dapat dijawab', 'Hanya karena penulis belum menemukan artikel di Google', 'Karena topiknya terdengar baru'], answer: 'Didukung sintesis bukti, penting, dan dapat dijawab', explanation: 'Klaim gap memerlukan pencarian memadai dan hubungan jelas dengan manfaat serta metode studi.' },
  glossary: [['Kesenjangan bukti', 'Aspek penting yang belum terjawab atau belum pasti dalam bukti yang tersedia.'], ['Kontribusi penelitian', 'Nilai tambah yang diharapkan dari studi terhadap pengetahuan atau praktik.']],
  takeaways: ['Gap bukan sinonim dari topik yang belum pernah diteliti.', 'Tunjukkan dasar literatur, kepentingan, dan kelayakannya.', 'Tujuan studi harus secara langsung mengisi bagian gap yang dipilih.'],
})
