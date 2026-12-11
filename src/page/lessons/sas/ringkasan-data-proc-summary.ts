import type { StudyLesson } from '../lessonTypes'

const lesson: StudyLesson = {
  topic: 'Ringkasan Data (PROC SUMMARY)',
  englishTitle: 'PROC SUMMARY',
  introduction:
    'PROC SUMMARY menghitung ringkasan statistik untuk data numerik, sering digunakan ketika hasil perlu disimpan menjadi dataset untuk analisis lanjutan. Dengan CLASS atau BY, ringkasan dapat dibuat untuk kombinasi kelompok.',
  objectives: [
    'Menjelaskan tujuan PROC SUMMARY.',
    'Menyimpan statistik kelompok ke dataset keluaran.',
    'Memeriksa tingkat agregasi agar tidak salah menghitung unit.',
  ],
  analogy:
    'PROC SUMMARY seperti membuat rekap nilai dari tumpukan lembar kerja, lalu menyimpan rekap itu sebagai tabel baru yang dapat dipakai lagi—bukan hanya menampilkannya di layar.',
  map: ['Tentukan level ringkasan', 'Pilih variabel statistik', 'Buat output dataset', 'Validasi jumlah kelompok'],
  formula: `proc summary data=work.survei nway;
  class lokasi kelompok;
  var tekanan_darah;
  output out=work.ringkasan mean=mean_td n=n_td;
run;`,
  sections: [
    {
      title: 'Perbedaan penggunaan dengan PROC MEANS',
      paragraphs: [
        'Kedua prosedur berbagi banyak kemampuan untuk menghitung statistik. PROC SUMMARY lazim digunakan untuk menghasilkan dataset ringkasan; opsi PRINT dapat meminta tampilan hasil. Pilih prosedur dan opsi berdasarkan bentuk output yang dibutuhkan.',
        'Pernyataan OUTPUT menulis statistik terpilih ke dataset baru. Nama variabel keluaran sebaiknya jelas agar tidak tertukar dengan variabel sumber.',
      ],
    },
    {
      title: 'Memahami CLASS dan NWAY',
      paragraphs: [
        'CLASS membuat agregasi menurut satu atau lebih kategori. Tanpa pembatasan tertentu, prosedur dapat menghasilkan ringkasan pada beberapa kombinasi level; NWAY meminta hanya level kombinasi paling rinci dari seluruh variabel CLASS.',
        'Pastikan level agregasi sesuai unit laporan. Jika tujuan adalah satu ringkasan per lokasi dan kelompok, cek bahwa output berisi satu baris untuk tiap kombinasi yang memang ada.',
      ],
    },
    {
      title: 'Validasi agregasi',
      paragraphs: [
        'Bandingkan jumlah baris keluaran dengan jumlah kombinasi grup yang diharapkan. Periksa N, mean, nilai hilang, dan apakah observasi ganda ikut dihitung lebih dari sekali.',
        'Dataset ringkasan tidak menyimpan semua variasi individu. Jangan menggunakannya untuk analisis yang memerlukan data mentah kecuali struktur dan bobot agregasi memang sesuai.',
      ],
    },
  ],
  example:
    'Buat satu baris mean dan jumlah nilai valid tekanan darah per kombinasi lokasi-kelompok. Periksa bahwa setiap kombinasi hanya muncul sekali dan N tiap baris sesuai jumlah peserta yang masuk ke agregasi.',
  takeaways: [
    'PROC SUMMARY menghasilkan ringkasan yang dapat disimpan sebagai dataset.',
    'CLASS dan NWAY menentukan tingkat agregasi.',
    'Validasi jumlah baris dan N agar ringkasan tidak menggandakan atau kehilangan kelompok.',
  ],
  quiz: {
    question: 'Apa kegunaan utama pernyataan OUTPUT pada PROC SUMMARY?',
    options: ['Menyimpan statistik terhitung ke dataset keluaran', 'Menghapus semua nilai sumber', 'Menampilkan grafik otomatis'],
    answer: 'Menyimpan statistik terhitung ke dataset keluaran',
    explanation: 'OUTPUT mengarahkan statistik yang dipilih ke dataset baru untuk dipakai lebih lanjut.',
  },
  glossary: [
    { term: 'Agregasi', definition: 'Proses merangkum beberapa observasi ke tingkat kelompok tertentu.' },
    { term: 'NWAY', definition: 'Opsi yang membatasi keluaran pada kombinasi level CLASS paling rinci.' },
  ],
}

export default lesson
