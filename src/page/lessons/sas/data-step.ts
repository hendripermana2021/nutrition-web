import type { StudyLesson } from '../lessonTypes'

const lesson: StudyLesson = {
  topic: 'DATA Step',
  englishTitle: 'DATA Step',
  introduction:
    'DATA step adalah bagian program SAS yang umum digunakan untuk membaca, membuat, dan mengubah dataset. Di dalamnya, peneliti dapat membuat variabel, memilih observasi, menggabungkan sumber yang kompatibel, dan menulis hasil ke dataset baru.',
  objectives: [
    'Membaca pola dasar DATA step.',
    'Menggunakan SET untuk membaca dataset yang sudah ada.',
    'Membuat variabel baru dan menyaring observasi dengan aman.',
  ],
  analogy:
    'DATA step seperti jalur perakitan: setiap observasi masuk, aturan diterapkan, lalu versi data yang telah disiapkan keluar. Menyimpan hasil ke dataset baru menjaga bahan mentah tetap utuh dan memungkinkan proses diulang.',
  map: ['DATA nama_hasil', 'SET sumber', 'Transformasi/filter', 'RUN dan periksa hasil'],
  formula: `data kerja;
  set sumber;
  bmi = berat / (tinggi_m ** 2);
  if usia >= 18;
run;`,
  sections: [
    {
      title: 'Pola dasar DATA step',
      paragraphs: [
        'Pernyataan DATA memberi nama dataset yang akan dibuat; SET membaca observasi dari dataset sumber. Bila tidak ada filter, transformasi umumnya diterapkan pada setiap observasi sumber dan hasil ditulis ke dataset keluaran.',
        'Menulis hasil ke dataset baru membantu menjaga data mentah dan memudahkan audit. Pilih nama yang membedakan sumber, tahap pembersihan, dan analisis.',
      ],
    },
    {
      title: 'Membuat dan mengubah variabel',
      paragraphs: [
        'Variabel baru dapat dihitung dari variabel yang tersedia, misalnya selisih, rasio, atau kategori. Pastikan satuan dan definisi masuk akal: tinggi dalam meter berbeda dari sentimeter, sehingga rumus indeks massa tubuh akan berubah jika satuan tidak konsisten.',
        'Untuk kondisi, gunakan IF/THEN/ELSE dengan aturan yang mencakup semua nilai yang diinginkan. Periksa urutan kondisi agar kategori tidak tumpang tindih atau meninggalkan nilai tanpa klasifikasi.',
      ],
    },
    {
      title: 'Memilih observasi dan memeriksa hasil',
      paragraphs: [
        'IF dapat digunakan untuk mengendalikan apakah observasi diproses atau dikeluarkan sesuai logika DATA step. Pastikan kondisi filter memang sesuai kriteria protokol; simpan catatan jumlah data sebelum dan sesudah filter.',
        'Setelah menjalankan langkah, periksa log, dimensi dataset, distribusi variabel baru, dan beberapa baris. Nilai yang tampak masuk akal pada beberapa baris belum memastikan seluruh transformasi benar, jadi gunakan pemeriksaan ringkasan juga.',
      ],
    },
  ],
  example:
    'Dataset kerja dapat dibuat dengan SET dari data sumber, lalu menghitung lama tindak lanjut dari dua tanggal. Sebelum analisis, periksa apakah tanggal dibaca sebagai tanggal SAS dan apakah nilai negatif menunjukkan kesalahan tanggal atau kejadian yang memang valid.',
  takeaways: [
    'DATA step membaca dan menyiapkan dataset secara terstruktur.',
    'Simpan hasil transformasi terpisah dari data mentah.',
    'Validasi logika dengan jumlah observasi, ringkasan, dan contoh baris.',
  ],
  quiz: {
    question: 'Apa manfaat utama menulis hasil DATA step ke dataset baru?',
    options: ['Menjaga sumber asli dan memudahkan audit/reproduksi', 'Menghilangkan kebutuhan memeriksa hasil', 'Membuat nilai hilang otomatis menjadi nol'],
    answer: 'Menjaga sumber asli dan memudahkan audit/reproduksi',
    explanation: 'Dataset baru mempertahankan sumber dan membuat transformasi dapat ditelusuri serta diulang.',
  },
  glossary: [
    { term: 'DATA step', definition: 'Langkah SAS untuk membaca, membuat, dan mengubah dataset.' },
    { term: 'SET', definition: 'Pernyataan yang membaca observasi dari satu atau lebih dataset SAS.' },
  ],
}

export default lesson
