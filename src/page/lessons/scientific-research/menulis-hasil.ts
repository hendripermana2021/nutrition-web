import { createStudyLesson } from '../createStudyLesson'

export default createStudyLesson({
  topic: 'Menulis Hasil',
  englishTitle: 'Results Writing',
  introduction: 'Bagian hasil menyajikan apa yang ditemukan secara teratur dan faktual. Susunan yang mengikuti tujuan penelitian, alur peserta, serta tabel/gambar membantu pembaca memahami data tanpa mencampur interpretasi yang seharusnya dibahas di bagian diskusi.',
  objectives: ['Mengurutkan hasil berdasarkan tujuan dan analisis.', 'Melaporkan angka dengan denominator dan ketidakpastian.', 'Menyelaraskan narasi dengan tabel dan gambar.'],
  analogy: 'Bagian hasil seperti papan skor pertandingan: menunjukkan apa yang terjadi dan angkanya, sementara alasan strategi berhasil lebih cocok dibahas setelahnya.',
  map: ['Laporkan alur dan sampel', 'Sajikan temuan utama', 'Rujuk tabel/gambar secara selektif', 'Periksa kelengkapan dan konsistensi'],
  sections: [
    ['Bangun urutan yang logis', 'Mulai dengan jumlah peserta dan alur data, lalu karakteristik sampel dan temuan utama sesuai urutan tujuan. Hasil tambahan atau sensitivitas ditempatkan setelahnya.', 'Laporkan denominator yang berubah dan alasan eksklusi. Jangan hanya menyebut peserta yang menyelesaikan studi jika alur awal penting untuk menilai bias.'],
    ['Sajikan angka yang bermakna', 'Cantumkan estimasi, satuan, kelompok pembanding, ukuran ketidakpastian, dan nilai-p bila relevan. Hindari presisi berlebihan dan pastikan pembulatan konsisten.', 'Jangan menafsirkan hasil sebagai sebab atau memberi alasan biologis panjang di bagian hasil. Jelaskan fakta dan rujuk tabel/gambar yang memuat detail.'],
    ['Cocokkan teks dengan tampilan', 'Teks sebaiknya menyoroti pola utama tanpa menyalin seluruh isi tabel. Semua tabel dan gambar perlu disebut serta memiliki judul, catatan, satuan, dan denominator.', 'Periksa seluruh angka terhadap output final. Laporkan hasil yang tidak mendukung dugaan juga, dan jangan menyembunyikan outcome penting yang telah direncanakan.'],
  ],
  example: 'Narasi “kelompok intervensi membaik” perlu didukung nilai awal dan akhir, ukuran perubahan, perbandingan dengan kelompok kontrol, serta ketidakpastian; pembaca tidak cukup diberi pernyataan arah saja.',
  quiz: { question: 'Apa fokus utama bagian hasil?', options: ['Menyajikan temuan secara faktual dan terstruktur', 'Menjelaskan seluruh mekanisme biologis', 'Menyatakan rekomendasi kebijakan tanpa data'], answer: 'Menyajikan temuan secara faktual dan terstruktur', explanation: 'Interpretasi dan implikasi lebih tepat dibahas setelah fakta hasil dipaparkan.' },
  glossary: [['Denominator', 'Jumlah observasi yang mendasari persentase atau estimasi.'], ['Hasil sensitivitas', 'Temuan dari analisis alternatif untuk menilai ketahanan kesimpulan.']],
  takeaways: ['Susun hasil sesuai pertanyaan dan rencana analisis.', 'Laporkan ukuran, satuan, denominator, dan ketidakpastian.', 'Pastikan teks, tabel, dan output konsisten.'],
})
