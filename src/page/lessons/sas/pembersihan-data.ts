import type { StudyLesson } from '../lessonTypes'

const lesson: StudyLesson = {
  topic: 'Pembersihan Data',
  englishTitle: 'Data Cleaning',
  introduction:
    'Pembersihan data adalah proses menemukan dan menangani ketidakkonsistenan, nilai tidak mungkin, duplikasi, format yang keliru, dan masalah lain sebelum analisis. Tujuannya bukan membuat data terlihat rapi dengan menghapus hal yang tidak disukai, tetapi memastikan data sesuai sumber dan definisi penelitian.',
  objectives: [
    'Menyusun pemeriksaan mutu data secara sistematis.',
    'Mendeteksi nilai di luar rentang, duplikasi, dan inkonsistensi.',
    'Mencatat setiap perubahan dan menjaga data mentah.',
  ],
  analogy:
    'Pembersihan data seperti memeriksa bahan sebelum memasak. Sayuran yang kotor dicuci, tetapi catatan asal bahan tidak dibuang; tindakan setiap bahan dapat ditelusuri agar resep bisa diulang.',
  map: ['Pertahankan data mentah', 'Jalankan validasi', 'Tinjau anomali', 'Buat data bersih terdokumentasi'],
  formula: `/* Contoh pemeriksaan nilai di luar rentang */
proc means data=work.data n nmiss min max;
  var usia tekanan_darah;
run;

proc freq data=work.data;
  tables jenis_kelamin status;
run;`,
  sections: [
    {
      title: 'Mulai dengan aturan yang ditentukan',
      paragraphs: [
        'Buat kamus data yang menjelaskan nama variabel, tipe, satuan, rentang yang mungkin, kode kategori, dan arti nilai hilang. Pemeriksaan otomatis seperti batas usia atau tanggal dapat mengidentifikasi baris untuk ditinjau.',
        'Rentang tidak selalu universal: nilai ekstrem dapat benar pada kondisi tertentu. Tandai anomali untuk verifikasi sumber, jangan langsung menghapusnya.',
      ],
    },
    {
      title: 'Periksa duplikasi dan konsistensi',
      paragraphs: [
        'Tentukan kunci yang seharusnya unik sesuai unit data—misalnya id peserta atau kombinasi id dan tanggal kunjungan. Baris dengan ID berulang mungkin duplikat, tetapi bisa juga kunjungan yang valid.',
        'Periksa konsistensi lintas variabel, tanggal, kategori, dan format. Contoh: tanggal tindak lanjut tidak seharusnya mendahului tanggal masuk bila definisi studi tidak memungkinkan.',
      ],
    },
    {
      title: 'Dokumentasi dan jejak perubahan',
      paragraphs: [
        'Simpan data sumber sebagai read-only dan tulis hasil pembersihan pada dataset/file baru. Catat aturan, jumlah baris terdampak, alasan keputusan, dan siapa yang menyetujui perubahan penting.',
        'Bangun proses yang dapat dijalankan ulang dan gunakan log pemeriksaan. Perubahan yang tidak terdokumentasi dapat membuat hasil sulit direproduksi dan menyulitkan audit.',
      ],
    },
  ],
  example:
    'Jika usia tercatat 240 tahun, tandai sebagai anomali, bandingkan dengan formulir sumber, lalu koreksi hanya bila ada bukti salah ketik. Bila tidak dapat dipastikan, ikuti protokol data hilang dan dokumentasikan keputusan.',
  takeaways: [
    'Pembersihan menguji kesesuaian data, bukan menghapus nilai yang tidak nyaman.',
    'Definisikan kunci, rentang, satuan, dan kode sebelum memeriksa.',
    'Jaga data mentah dan dokumentasikan perubahan agar dapat ditelusuri.',
  ],
  quiz: {
    question: 'Apa tindakan yang tepat saat menemukan nilai ekstrem yang tidak masuk akal?',
    options: ['Tandai dan verifikasi terhadap sumber sebelum memutuskan', 'Hapus langsung tanpa catatan', 'Ganti semua nilai ekstrem dengan rata-rata'],
    answer: 'Tandai dan verifikasi terhadap sumber sebelum memutuskan',
    explanation: 'Nilai ekstrem dapat berupa kesalahan atau data valid; keputusan harus didukung sumber dan aturan yang terdokumentasi.',
  },
  glossary: [
    { term: 'Kamus data', definition: 'Dokumen definisi variabel, tipe, satuan, kode, dan aturan nilai hilang.' },
    { term: 'Audit trail', definition: 'Catatan yang memungkinkan perubahan dan keputusan data ditelusuri.' },
  ],
}

export default lesson
