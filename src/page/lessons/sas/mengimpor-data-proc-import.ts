import type { StudyLesson } from '../lessonTypes'

const lesson: StudyLesson = {
  topic: 'Mengimpor Data (PROC IMPORT)',
  englishTitle: 'PROC IMPORT',
  introduction:
    'PROC IMPORT membantu membaca file eksternal—misalnya CSV atau spreadsheet—menjadi dataset SAS. Impor otomatis mempercepat pekerjaan awal, tetapi tipe variabel yang ditebak dari sebagian baris dapat keliru, sehingga hasil impor tetap harus diperiksa.',
  objectives: [
    'Memahami peran PROC IMPORT dan opsi dasarnya.',
    'Memeriksa path, format, nama sheet, dan header.',
    'Memvalidasi tipe serta jumlah observasi setelah impor.',
  ],
  analogy:
    'PROC IMPORT seperti penerjemah yang mengubah format dokumen. Ia dapat menerjemahkan cepat, tetapi istilah yang ambigu—misalnya tanggal atau kode angka—perlu diperiksa oleh pembaca yang memahami konteks.',
  map: ['Tentukan file dan format', 'Pilih dataset keluaran', 'Jalankan impor', 'Periksa isi dan atribut'],
  formula: `proc import datafile="data/survei.csv"
    out=work.survei
    dbms=csv
    replace;
  getnames=yes;
  guessingrows=max;
run;`,
  sections: [
    {
      title: 'Opsi dasar saat impor',
      paragraphs: [
        'DATAFILE menunjuk file sumber, OUT menentukan nama dataset hasil, DBMS menyatakan format, dan REPLACE mengizinkan dataset keluaran yang sudah ada diganti. GETNAMES menentukan apakah baris pertama dipakai sebagai nama variabel.',
        'Path harus mengarah ke lokasi yang dapat diakses oleh sesi SAS—yang dapat berbeda dari path pada komputer lokal. Untuk file Excel, tentukan sheet atau range bila dibutuhkan dan pastikan engine/versi mendukung format tersebut.',
      ],
    },
    {
      title: 'Tipe data hasil tebakan',
      paragraphs: [
        'Saat membaca file teks, SAS dapat menebak tipe variabel berdasarkan baris tertentu. Kolom kode yang sebagian besar angka tetapi berisi nilai seperti “NA” mungkin dibaca sebagai karakter, atau tanggal dapat salah dikenali karena format tidak konsisten.',
        'Periksa PROC CONTENTS dan nilai aktual setelah impor. Untuk analisis yang perlu konsistensi tinggi, pertimbangkan mengimpor sebagai teks lalu mengonversi dengan aturan yang eksplisit.',
      ],
    },
    {
      title: 'Validasi impor',
      paragraphs: [
        'Bandingkan jumlah baris dan kolom dengan file sumber, periksa nama yang berubah, nilai hilang, karakter khusus, delimiter, tanda desimal, dan tanggal. Perhatikan pesan log tentang konversi atau nilai yang tidak terbaca.',
        'REPLACE dapat menimpa dataset tujuan di library yang sama. Pastikan nama OUT dan library benar sebelum menjalankan ulang, terutama jika dataset tersebut berisi perubahan manual.',
      ],
    },
  ],
  example:
    'Saat mengimpor CSV survei, cek bahwa baris pertama benar-benar header, bahwa delimiter koma sesuai file, dan bahwa variabel tanggal menjadi tanggal SAS, bukan teks. Lalu bandingkan N observasi pada hasil dengan jumlah baris data sumber.',
  takeaways: [
    'PROC IMPORT memudahkan impor, tetapi tidak menjamin semua tipe terbaca benar.',
    'Pastikan path, format, header, sheet, dan opsi replace sesuai.',
    'Periksa log, dimensi, tipe variabel, tanggal, dan nilai hilang sesudah impor.',
  ],
  quiz: {
    question: 'Mengapa hasil PROC IMPORT tetap perlu diperiksa?',
    options: ['Karena tipe variabel dapat ditebak keliru dari isi file', 'Karena SAS selalu menghapus baris pertama', 'Karena impor tidak menghasilkan dataset'],
    answer: 'Karena tipe variabel dapat ditebak keliru dari isi file',
    explanation: 'Impor otomatis dapat salah membaca tanggal, kode, atau kolom dengan nilai campuran.',
  },
  glossary: [
    { term: 'DBMS', definition: 'Opsi yang menyatakan format sumber yang dibaca PROC IMPORT.' },
    { term: 'GETNAMES', definition: 'Opsi yang menentukan apakah baris pertama digunakan sebagai nama variabel.' },
  ],
}

export default lesson
