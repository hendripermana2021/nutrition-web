import type { StudyLesson } from '../lessonTypes'

const lesson: StudyLesson = {
  topic: 'Lingkungan SAS Studio',
  englishTitle: 'SAS Studio Environment',
  introduction:
    'SAS Studio adalah antarmuka berbasis web untuk menulis, menjalankan, dan mengelola program SAS pada lingkungan yang disediakan. Tampilan dapat berbeda menurut versi dan konfigurasi, tetapi biasanya mencakup area kode, panel file atau server, log, dan hasil.',
  objectives: [
    'Mengenali bagian utama workspace SAS Studio.',
    'Menjalankan kode dan menemukan log serta hasilnya.',
    'Menyimpan pekerjaan secara teratur dan aman.',
  ],
  analogy:
    'SAS Studio seperti meja kerja laboratorium: editor adalah buku catatan, panel file adalah lemari arsip, tombol Run menjalankan eksperimen, log adalah catatan proses, dan Results adalah hasil pengamatan.',
  map: ['Buka workspace', 'Tulis program', 'Jalankan', 'Periksa log dan hasil'],
  sections: [
    {
      title: 'Editor dan area kerja',
      paragraphs: [
        'Program ditulis di editor. Gunakan komentar untuk menjelaskan tujuan langkah, sumber dataset, serta keputusan pengolahan yang tidak langsung terlihat dari kode. Simpan file dengan nama dan folder yang konsisten agar program dapat ditemukan kembali.',
        'Panel navigasi dapat menampilkan folder, library, file, atau tugas. Pahami apakah file berada di komputer lokal, server, atau penyimpanan proyek; lokasi tersebut memengaruhi path dan akses tim.',
      ],
    },
    {
      title: 'Menjalankan program secara bertahap',
      paragraphs: [
        'Saat program dijalankan, SAS memproses langkah dan menampilkan pesan pada log serta output pada area hasil. Untuk pemula, jalankan beberapa langkah sekaligus hanya setelah bagian kecil sebelumnya berhasil agar sumber kesalahan lebih mudah ditemukan.',
        'Beberapa lingkungan memiliki tombol untuk menjalankan seluruh program atau hanya baris yang dipilih. Pastikan kode yang diperlukan—seperti definisi library dan pembacaan data—sudah dijalankan sebelum prosedur yang bergantung padanya.',
      ],
    },
    {
      title: 'Membaca log dan mengelola sesi',
      paragraphs: [
        'Periksa log setelah setiap proses penting. Pesan ERROR umumnya menandakan langkah gagal; WARNING perlu diperiksa karena proses mungkin berlanjut dengan asumsi atau hasil yang tidak diinginkan. Catatan jumlah observasi dapat membantu memastikan file yang tepat dibaca.',
        'Sesi baru dapat memiliki library sementara atau jalur berbeda. Dokumentasikan lokasi data dan jangan menaruh informasi identitas langsung pada nama file, screenshot, atau output yang dibagikan.',
      ],
      points: [
        'Simpan kode sumber, bukan hanya hasil yang terlihat.',
        'Gunakan nama file yang menjelaskan isi dan tanggal/versi seperlunya.',
        'Hapus atau lindungi output yang memuat informasi sensitif sebelum dibagikan.',
      ],
    },
  ],
  example:
    'Buka program, jalankan langkah membaca data, kemudian periksa log untuk konfirmasi jumlah observasi. Setelah itu jalankan PROC CONTENTS. Jika log menampilkan kesalahan path, periksa lokasi file dan izin akses sebelum melanjutkan analisis.',
  takeaways: [
    'SAS Studio menyediakan editor, file, log, dan area hasil dalam satu workspace.',
    'Jalankan program bertahap dan selalu periksa log.',
    'Perhatikan lokasi penyimpanan dan lindungi data sensitif.',
  ],
  quiz: {
    question: 'Setelah menjalankan kode SAS, apa yang sebaiknya dilakukan sebelum memakai hasilnya?',
    options: ['Memeriksa log dan memastikan langkah berjalan sesuai harapan', 'Langsung menghapus file kode', 'Mengabaikan warning selama ada tabel hasil'],
    answer: 'Memeriksa log dan memastikan langkah berjalan sesuai harapan',
    explanation: 'Log dapat menunjukkan langkah gagal, warning, serta jumlah observasi yang diproses.',
  },
  glossary: [
    { term: 'Editor', definition: 'Area untuk menulis dan mengubah program SAS.' },
    { term: 'Workspace', definition: 'Lingkungan kerja yang berisi editor, file, log, dan hasil.' },
  ],
}

export default lesson
