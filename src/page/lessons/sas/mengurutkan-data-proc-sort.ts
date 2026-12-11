import type { StudyLesson } from '../lessonTypes'

const lesson: StudyLesson = {
  topic: 'Mengurutkan Data (PROC SORT)',
  englishTitle: 'PROC SORT',
  introduction:
    'PROC SORT menyusun observasi berdasarkan satu atau lebih variabel. Pengurutan membantu membaca data, menemukan duplikasi, dan menyiapkan langkah lain seperti penggabungan dataset. Urutan baris bukan perubahan nilai, tetapi dapat memengaruhi prosedur yang bergantung pada urutan.',
  objectives: [
    'Mengurutkan dataset dengan satu atau lebih kunci.',
    'Memahami urutan naik/turun dan opsi penghapusan duplikasi.',
    'Memeriksa bahwa pengurutan sesuai tujuan analisis.',
  ],
  analogy:
    'Mengurutkan data seperti menyusun kartu pasien menurut nomor identitas. Isi kartu tidak berubah, tetapi kartu menjadi lebih mudah dicari dan dibandingkan.',
  map: ['Pilih dataset', 'Tentukan kunci', 'Atur urutan', 'Periksa output dan duplikasi'],
  formula: `proc sort data=work.survei out=work.survei_urut;
  by id tanggal;
run;`,
  sections: [
    {
      title: 'Urut berdasarkan satu atau beberapa variabel',
      paragraphs: [
        'Pernyataan BY menentukan kunci pengurutan. Dengan lebih dari satu variabel, pengurutan mengikuti prioritas dari kiri ke kanan; contoh BY id tanggal mengurutkan menurut id, lalu tanggal di dalam setiap id.',
        'Secara umum urutan default adalah menaik. Opsi descending dapat digunakan untuk variabel tertentu. Nilai hilang dapat memiliki posisi urut khusus, jadi periksa hasil jika urutan nilai hilang penting.',
      ],
    },
    {
      title: 'Gunakan dataset keluaran dan penghapusan duplikasi',
      paragraphs: [
        'OUT menulis hasil ke dataset baru, sehingga sumber tetap tersedia. Opsi NODUPKEY menyimpan satu observasi untuk setiap kombinasi kunci BY; opsi ini tidak boleh digunakan sebelum definisi “duplikat” dipastikan.',
        'Jika beberapa baris memiliki ID sama karena kunjungan berulang, menghapus duplikat hanya berdasarkan ID dapat membuang data yang valid. Tentukan kunci unik berdasarkan unit analisis dan aturan protokol.',
      ],
    },
    {
      title: 'Kapan urutan diperlukan?',
      paragraphs: [
        'Pengurutan dapat diperlukan sebelum MERGE berdasarkan BY, sebelum analisis berurutan, atau untuk memeriksa catatan per individu. Prosedur tertentu mengurutkan data secara internal, tetapi jangan mengandalkan hal tersebut tanpa memeriksa dokumentasi.',
        'Urutan dataset tidak menjamin pemilihan baris yang “benar” saat ada tie atau duplikasi. Tentukan aturan prioritas, seperti tanggal terbaru atau sumber dengan kualitas lebih tinggi, lalu dokumentasikan.',
      ],
    },
  ],
  example:
    'Untuk menyusun kunjungan pasien, urutkan menurut id lalu tanggal. Jika beberapa kunjungan terjadi pada tanggal sama, tambahkan penanda waktu atau aturan pemecah seri; jangan menghapus baris hanya karena urutannya berdekatan.',
  takeaways: [
    'PROC SORT menyusun observasi menurut kunci BY tanpa mengubah isi nilai.',
    'NODUPKEY dapat membuang observasi dan memerlukan definisi kunci yang benar.',
    'Urutan penting untuk beberapa prosedur dan harus diperiksa.',
  ],
  quiz: {
    question: 'Apa risiko memakai NODUPKEY hanya berdasarkan ID pada data kunjungan?',
    options: ['Kunjungan berulang yang valid dapat terhapus', 'Data otomatis menjadi lebih akurat', 'Nilai variabel berubah menjadi karakter'],
    answer: 'Kunjungan berulang yang valid dapat terhapus',
    explanation: 'Jika satu orang memiliki beberapa kunjungan sah, ID saja bukan kunci unik untuk setiap baris.',
  },
  glossary: [
    { term: 'BY variable', definition: 'Variabel kunci yang menentukan urutan atau pengelompokan observasi.' },
    { term: 'Duplikasi', definition: 'Baris yang sama menurut definisi kunci tertentu; perlu dibedakan dari pengukuran berulang yang valid.' },
  ],
}

export default lesson
