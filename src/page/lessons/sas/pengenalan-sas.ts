import type { StudyLesson } from '../lessonTypes'

const lesson: StudyLesson = {
  topic: 'Pengenalan SAS',
  englishTitle: 'Introduction to SAS',
  introduction:
    'SAS (Statistical Analysis System) adalah perangkat lunak untuk mengelola, menganalisis, dan menyajikan data. Pekerjaan biasanya dilakukan melalui program yang berisi langkah DATA untuk menyiapkan data dan prosedur PROC untuk melakukan tugas tertentu. Memahami alur program membuat analisis lebih mudah diulang dan diperiksa.',
  objectives: [
    'Menjelaskan kegunaan SAS dalam alur analisis data.',
    'Membedakan DATA step dan PROC step.',
    'Mengenali peran library, dataset, variabel, dan log.',
  ],
  analogy:
    'Bayangkan SAS seperti dapur penelitian: dataset adalah bahan yang disimpan di rak, DATA step adalah kegiatan mencuci dan menyiapkan bahan, sedangkan PROC adalah alat masak khusus untuk membuat hidangan tertentu. Log adalah catatan setiap langkah dan peringatan selama proses.',
  map: ['Sumber data', 'DATA step untuk menyiapkan', 'PROC untuk menganalisis', 'Output dan log untuk memeriksa'],
  formula: `/* Contoh alur program SAS */
data kerja;
  set sumber;
run;

proc contents data=kerja;
run;`,
  sections: [
    {
      title: 'Apa yang dikerjakan SAS?',
      paragraphs: [
        'SAS dapat membaca data dari beragam sumber, menyusun ulang atau membuat variabel, menjalankan analisis statistik, dan menghasilkan tabel atau laporan. Penggunaan tepatnya bergantung pada produk, lisensi, dan lingkungan yang tersedia, seperti SAS Studio atau instalasi desktop.',
        'Program SAS berupa pernyataan yang diproses secara berurutan. Sebagian besar pernyataan diakhiri titik koma. Kata kunci umumnya tidak peka huruf besar-kecil, tetapi nama file, path, dan beberapa nilai dapat peka terhadap sistem yang digunakan.',
      ],
    },
    {
      title: 'DATA step dan PROC step',
      paragraphs: [
        'DATA step biasanya membaca observasi, membuat atau mengubah variabel, menerapkan kondisi, dan menulis dataset baru. PROC step menjalankan prosedur tertentu seperti mencetak data, menghitung frekuensi, atau membuat ringkasan.',
        'Kata run; menandai akhir kelompok pernyataan dan meminta SAS menjalankan langkah tersebut. Membagi program ke langkah-langkah kecil memudahkan mencari kesalahan dan memahami transformasi yang terjadi.',
      ],
      points: [
        'DATA membuat atau mengubah dataset.',
        'PROC menjalankan tugas analisis atau pelaporan.',
        'Log memberi tahu langkah yang dijalankan, pesan, peringatan, dan kesalahan.',
      ],
    },
    {
      title: 'Dataset, observasi, dan variabel',
      paragraphs: [
        'Dataset SAS berbentuk tabel: observasi biasanya mewakili baris atau unit analisis, sedangkan variabel mewakili kolom atau karakteristik. Pastikan unit analisis dipahami sebelum menghitung jumlah baris—satu baris tidak selalu berarti satu orang jika data berbentuk kunjungan berulang.',
        'Nama dataset dan variabel yang deskriptif membantu mengurangi kekeliruan. Catat definisi variabel, satuan, sumber, dan aturan pengodeannya sebagai bagian dari dokumentasi analisis.',
      ],
    },
  ],
  example:
    'Misalkan dataset pasien dibaca menjadi dataset kerja. DATA step dapat menyiapkan variabel usia dalam kategori; PROC FREQ kemudian menghitung jumlah pasien tiap kategori. Sebelum menafsirkan hasil, periksa log dan pastikan jumlah observasi sesuai dengan yang diharapkan.',
  takeaways: [
    'SAS menjalankan program untuk mengelola dan menganalisis data.',
    'DATA step menyiapkan data, sedangkan PROC menjalankan tugas tertentu.',
    'Log adalah bagian penting dari pemeriksaan mutu program.',
  ],
  quiz: {
    question: 'Bagian SAS mana yang umumnya digunakan untuk menjalankan prosedur statistik?',
    options: ['PROC step', 'Nama library saja', 'Komentar program'],
    answer: 'PROC step',
    explanation: 'PROC memanggil prosedur untuk tugas seperti frekuensi, ringkasan, atau analisis statistik.',
  },
  glossary: [
    { term: 'Dataset', definition: 'Kumpulan data berbentuk tabel yang berisi observasi dan variabel.' },
    { term: 'Log', definition: 'Catatan eksekusi program, termasuk pesan, peringatan, dan kesalahan.' },
  ],
}

export default lesson
