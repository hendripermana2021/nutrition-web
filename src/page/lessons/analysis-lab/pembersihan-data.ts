import { createStudyLesson } from '../createStudyLesson'

export default createStudyLesson({
  topic: 'Pembersihan Data',
  englishTitle: 'Data Cleaning',
  introduction: 'Pembersihan data menangani masalah format, inkonsistensi, duplikasi, dan nilai yang tidak sesuai aturan. Proses yang baik mengoreksi kesalahan yang terverifikasi tanpa menghilangkan variasi nyata, serta meninggalkan catatan yang dapat diaudit.',
  objectives: ['Menyusun aturan pemeriksaan mutu data.', 'Membedakan anomali yang perlu ditinjau dari kesalahan pasti.', 'Mendokumentasikan dan menjaga keterulangan setiap perubahan.'],
  analogy: 'Seperti menyortir bahan masakan: bahan yang salah label diperiksa, bukan dibuang begitu saja. Catatan asal dan setiap tindakan tetap disimpan agar proses dapat diulang.',
  map: ['Tentukan kamus dan aturan', 'Temukan anomali', 'Verifikasi dengan sumber', 'Simpan versi bersih dan log'],
  formula: `/* Periksa kunci yang diduga duplikat */
proc sort data=work.data out=work.urut nodupkey dupout=work.duplikat;
  by id_peserta;
run;`,
  sections: [
    ['Tetapkan standar sebelum mengubah', 'Gunakan kamus data yang menjelaskan tipe, kode, satuan, nilai yang diizinkan, dan relasi antarvariabel. Aturan harus berasal dari protokol atau dokumentasi sumber.', 'Jangan menganggap semua nilai ekstrem sebagai salah. Tandai observasi yang melanggar aturan agar dapat dibandingkan dengan formulir, sistem sumber, atau penanggung jawab data.'],
    ['Periksa konsistensi dan duplikasi', 'Periksa keunikan ID sesuai unit analisis, konsistensi tanggal, rentang logis, variasi ejaan kategori, dan nilai yang saling bertentangan.', 'Duplikasi ID tidak selalu merupakan baris duplikat: data longitudinal memang dapat memiliki beberapa waktu ukur. Tentukan kunci unik yang benar sebelum menggunakan NODUPKEY atau menghapus baris.'],
    ['Buat perubahan yang dapat ditelusuri', 'Pertahankan salinan mentah yang tidak diubah. Tulis hasil ke dataset baru dan catat aturan, baris terdampak, alasan, dan keputusan peninjauan.', 'Jalankan kembali kode pembersihan dari awal secara deterministik. Setelah perubahan, ulangi pemeriksaan agar tidak menciptakan nilai hilang atau inkonsistensi baru.'],
  ],
  example: 'Jika satu pasien memiliki beberapa kunjungan, ID pasien saja tidak cukup untuk menghapus duplikasi. Gunakan ID pasien bersama tanggal/ID kunjungan setelah memastikan bahwa kombinasi tersebut memang mendefinisikan satu rekaman.',
  quiz: { question: 'Sebelum menghapus observasi dengan ID sama, apa yang harus dilakukan?', options: ['Memastikan kunci unik sesuai unit dan desain data', 'Menghapus semua baris kecuali yang pertama', 'Mengubah ID agar semuanya unik'], answer: 'Memastikan kunci unik sesuai unit dan desain data', explanation: 'ID yang sama dapat menunjukkan kunjungan berulang yang sah, bukan duplikasi.' },
  glossary: [['Kamus data', 'Dokumen nama, tipe, satuan, kode, dan definisi variabel.'], ['Duplikasi', 'Rekaman berulang menurut kunci yang seharusnya unik, setelah mempertimbangkan struktur data.']],
  takeaways: ['Gunakan aturan yang bersumber dari protokol dan dokumentasi.', 'Verifikasi anomali sebelum mengoreksi atau menghapus.', 'Pertahankan data mentah serta jejak perubahan.'],
})
