import type { StudyLesson } from '../lessonTypes'

const lesson: StudyLesson = {
  topic: 'Frekuensi dan Tabel Silang (PROC FREQ)',
  englishTitle: 'PROC FREQ',
  introduction:
    'PROC FREQ merangkum hitungan dan persentase kategori, serta dapat membentuk tabel silang antarvariabel kategorik. Prosedur ini berguna untuk memahami komposisi data, memeriksa kode, dan menguji asosiasi dengan pilihan statistik yang sesuai.',
  objectives: [
    'Menghasilkan tabel frekuensi satu variabel dan tabel silang.',
    'Membedakan persentase baris, kolom, dan total.',
    'Memeriksa nilai hilang dan jumlah kategori.',
  ],
  analogy:
    'PROC FREQ seperti menghitung isi kotak sortir: berapa barang di setiap kategori dan bagaimana komposisinya jika dua cara pengelompokan disilangkan.',
  map: ['Pilih variabel kategorik', 'Hitung frekuensi', 'Tentukan denominator', 'Interpretasikan tabel silang'],
  formula: `proc freq data=work.survei;
  tables jenis_kelamin*status_merokok / chisq;
run;`,
  sections: [
    {
      title: 'Tabel frekuensi satu variabel',
      paragraphs: [
        'Tabel satu variabel menunjukkan hitungan tiap kategori dan dapat menampilkan persentase. Ini membantu menemukan kode tak terduga, kategori yang sangat jarang, nilai hilang, atau salah ketik yang membentuk kategori baru.',
        'Tentukan apakah nilai hilang disertakan atau dikeluarkan. Penyebut persentase dapat berubah tergantung pengaturan, sehingga laporan harus menjelaskan populasi yang dihitung.',
      ],
    },
    {
      title: 'Tabel silang dua variabel',
      paragraphs: [
        'TABLES A*B membentuk tabulasi silang. Persentase baris menjawab komposisi B dalam tiap kategori A; persentase kolom menjawab komposisi A dalam tiap kategori B; persentase total menggunakan seluruh observasi.',
        'Pilih arah persentase sesuai pertanyaan. Menukar urutan variabel dapat mengubah cara persentase ditampilkan, tetapi tidak mengubah hitungan dasar dalam tabel.',
      ],
    },
    {
      title: 'Uji asosiasi dan keterbatasan',
      paragraphs: [
        'Opsi seperti CHISQ dapat menghasilkan uji chi-kuadrat. Periksa frekuensi harapan dan independensi observasi; tabel jarang mungkin memerlukan metode eksak atau pendekatan lain.',
        'Nilai-p menguji hipotesis statistik tertentu, bukan besar atau sebab hubungan. Sajikan hitungan, persentase dengan penyebut, dan ukuran efek yang relevan.',
      ],
    },
  ],
  example:
    'Tabel jenis kelamin menurut status merokok dapat menampilkan persentase baris untuk melihat proporsi status merokok di tiap kelompok. Sertakan frekuensi mentah agar pembaca tahu ukuran kelompok, dan jelaskan bagaimana data hilang diperlakukan.',
  takeaways: [
    'PROC FREQ merangkum kategori dan menghasilkan tabel silang.',
    'Persentase baris/kolom/total menjawab pertanyaan berbeda.',
    'Periksa kategori langka, nilai hilang, dan asumsi uji.',
  ],
  quiz: {
    question: 'Persentase baris pada tabel silang menjawab pertanyaan...',
    options: ['Bagaimana komposisi kategori kolom di dalam tiap baris', 'Berapa persen seluruh dataset yang hilang', 'Berapa mean variabel numerik'],
    answer: 'Bagaimana komposisi kategori kolom di dalam tiap baris',
    explanation: 'Persentase baris menggunakan total setiap baris sebagai penyebut.',
  },
  glossary: [
    { term: 'Tabel silang', definition: 'Tabel hitungan yang menyilangkan kategori dua atau lebih variabel.' },
    { term: 'Denominator', definition: 'Jumlah dasar yang digunakan untuk menghitung proporsi atau persentase.' },
  ],
}

export default lesson
