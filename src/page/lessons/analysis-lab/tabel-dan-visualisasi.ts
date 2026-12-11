import { createStudyLesson } from '../createStudyLesson'

export default createStudyLesson({
  topic: 'Tabel dan Visualisasi',
  englishTitle: 'Tables and Figures',
  introduction: 'Tabel dan visualisasi membantu pembaca memahami sampel, pola, perbandingan, serta ketidakpastian. Penyajian yang baik tepat, terbaca, memiliki denominator dan satuan, dan tidak menggiring pembaca melalui skala atau pilihan kategori yang menyesatkan.',
  objectives: ['Memilih tabel atau grafik sesuai tujuan.', 'Menyajikan label, satuan, penyebut, dan ketidakpastian.', 'Menghindari visual yang dapat menyesatkan.'],
  analogy: 'Tabel seperti daftar angka yang presisi; grafik seperti peta pola. Keduanya melengkapi: peta memudahkan melihat arah, sedangkan daftar membantu mencari nilai yang tepat.',
  map: ['Tentukan pesan utama', 'Pilih bentuk tampilan', 'Lengkapi label dan denominator', 'Periksa keterbacaan dan potensi salah tafsir'],
  sections: [
    ['Tabel atau grafik?', 'Tabel cocok untuk nilai tepat, banyak kategori, atau mencari angka tertentu. Grafik membantu melihat distribusi, tren, pencilan, dan pola hubungan dengan cepat.', 'Jangan membuat banyak tampilan yang mengulang pesan sama. Pilih visual berdasarkan pembaca dan pertanyaan, bukan karena jenis grafik terlihat menarik.'],
    ['Buat label dan penyebut jelas', 'Judul, sumbu, satuan, kelompok, periode, dan catatan kaki harus cukup untuk memahami gambar tanpa menebak. Persentase perlu menyebut penyebut dan perlakuan terhadap missing.', 'Gunakan format angka konsisten dan ketelitian yang masuk akal. Sertakan interval ketidakpastian bila relevan dan jelaskan metode perhitungannya.'],
    ['Cegah distorsi visual', 'Skala sumbu, urutan kategori, rentang warna, dan ukuran panel dapat mengubah kesan. Untuk diagram batang, titik nol biasanya membantu membandingkan panjang secara adil.', 'Periksa kontras, ukuran font, aksesibilitas warna, serta keterbacaan dalam ukuran publikasi. Jangan menyimpulkan pola yang tidak didukung data.'],
  ],
  example: 'Grafik tren tekanan darah per bulan dapat memakai garis dengan titik estimasi dan interval. Label sumbu menyebut mmHg dan bulan; catatan menjelaskan jumlah peserta tiap bulan bila jumlahnya berubah.',
  quiz: { question: 'Apa informasi penting saat melaporkan persentase pada tabel?', options: ['Denominator yang digunakan dan penanganan data hilang', 'Warna latar tabel saja', 'Jumlah digit desimal sebanyak mungkin'], answer: 'Denominator yang digunakan dan penanganan data hilang', explanation: 'Persentase tidak dapat ditafsirkan tanpa mengetahui penyebutnya.' },
  glossary: [['Legenda', 'Keterangan simbol, warna, atau pola pada visual.'], ['Denominator', 'Jumlah dasar yang digunakan menghitung persentase atau laju.']],
  takeaways: ['Pilih tabel untuk rincian tepat dan grafik untuk pola.', 'Selalu jelaskan sumbu, satuan, kelompok, denominator, dan missing.', 'Periksa skala, warna, dan tata letak agar tidak menyesatkan.'],
})
