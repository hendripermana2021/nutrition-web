import type { StudyLesson } from '../lessonTypes'

const lesson: StudyLesson = {
  topic: 'Menampilkan Data (PROC PRINT)',
  englishTitle: 'PROC PRINT',
  introduction:
    'PROC PRINT menampilkan observasi dataset dalam bentuk tabel. Prosedur ini berguna untuk pemeriksaan cepat, khususnya pada dataset kecil atau beberapa baris pilihan, tetapi mencetak seluruh dataset besar dapat menghasilkan output yang sulit digunakan.',
  objectives: [
    'Menampilkan dataset atau variabel terpilih dengan PROC PRINT.',
    'Membatasi observasi untuk pemeriksaan terarah.',
    'Menggunakan output sebagai pemeriksaan, bukan satu-satunya validasi.',
  ],
  analogy:
    'PROC PRINT seperti membuka beberapa halaman buku catatan untuk mengecek tulisan. Membaca halaman contoh dapat menemukan kesalahan yang jelas, tetapi tidak menjamin seluruh buku bebas salah.',
  map: ['Pilih dataset', 'Pilih variabel', 'Batasi observasi', 'Periksa pola dan nilai'],
  formula: `proc print data=work.survei(obs=10);
  var id usia status;
run;`,
  sections: [
    {
      title: 'Dasar PROC PRINT',
      paragraphs: [
        'DATA menunjuk dataset yang ingin dilihat; pernyataan VAR membatasi kolom yang ditampilkan. Label, format, dan opsi tampilan dapat memengaruhi bentuk output.',
        'Untuk pemeriksaan cepat, gunakan opsi observasi atau filter yang terencana agar output tetap ringkas. Pemilihan baris awal saja belum tentu menangkap masalah yang muncul di bagian akhir dataset.',
      ],
    },
    {
      title: 'Pemeriksaan baris secara bermakna',
      paragraphs: [
        'Pilih baris yang mencakup variasi kasus: nilai minimum/maksimum, nilai hilang, kategori tertentu, dan kasus yang mencurigakan. Untuk dataset besar, prosedur ringkasan atau query terarah biasanya lebih efisien daripada mencetak semua baris.',
        'Jangan menampilkan pengenal pribadi atau informasi sensitif di laporan yang dibagikan. Batasi variabel pada yang diperlukan dan gunakan data yang sudah dideidentifikasi untuk demonstrasi.',
      ],
    },
    {
      title: 'Membaca output dengan hati-hati',
      paragraphs: [
        'Periksa apakah nilai sesuai tipe dan satuan, kategori memiliki kode yang diharapkan, dan tanggal tampil benar. Nilai yang tampak rapi dapat berasal dari format tampilan; periksa nilai dasar dan metadata jika ada keraguan.',
        'PROC PRINT bersifat deskriptif. Ia tidak menguji signifikansi atau membuktikan hubungan. Gabungkan dengan pemeriksaan frekuensi, ringkasan, dan validasi terhadap sumber bila diperlukan.',
      ],
    },
  ],
  example:
    'Tampilkan sepuluh baris pertama untuk memeriksa nama kolom dan tipe isi, lalu lakukan filter khusus untuk melihat observasi dengan tanggal hilang. Kombinasi pemeriksaan visual dan ringkasan jumlah nilai hilang lebih meyakinkan daripada hanya melihat baris pertama.',
  takeaways: [
    'PROC PRINT menampilkan baris dataset untuk pemeriksaan.',
    'Batasi variabel dan observasi agar output fokus dan aman.',
    'Pemeriksaan visual melengkapi, bukan menggantikan, validasi sistematis.',
  ],
  quiz: {
    question: 'Apa praktik yang lebih baik untuk memeriksa dataset sangat besar?',
    options: ['Tampilkan seluruh baris tanpa batas', 'Batasi output dan gunakan ringkasan/filter terarah', 'Menghapus baris yang belum diperiksa'],
    answer: 'Batasi output dan gunakan ringkasan/filter terarah',
    explanation: 'Output penuh bisa sulit dibaca; pemeriksaan terarah dan ringkasan lebih efisien.',
  },
  glossary: [
    { term: 'PROC PRINT', definition: 'Prosedur SAS untuk menampilkan observasi dataset dalam output.' },
    { term: 'VAR statement', definition: 'Pernyataan untuk menentukan variabel yang ditampilkan atau digunakan dalam prosedur tertentu.' },
  ],
}

export default lesson
