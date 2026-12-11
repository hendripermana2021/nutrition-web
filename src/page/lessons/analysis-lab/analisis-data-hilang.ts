import { createStudyLesson } from '../createStudyLesson'

export default createStudyLesson({
  topic: 'Analisis Data Hilang',
  englishTitle: 'Missing Data Analysis',
  introduction: 'Analisis data hilang mengukur seberapa banyak dan pada siapa data tidak tersedia. Pola kehilangan dapat mengubah komposisi sampel dan menimbulkan bias; strategi penanganan perlu didasarkan pada desain, penyebab yang mungkin, serta asumsi yang dapat dipertanggungjawabkan.',
  objectives: ['Mengukur missing per variabel dan kelompok.', 'Menjelaskan MCAR, MAR, dan MNAR secara konseptual.', 'Memilih serta melaporkan penanganan missing dengan transparan.'],
  analogy: 'Jika halaman yang hilang dari buku kebanyakan berasal dari bab tertentu, membaca hanya halaman tersisa bisa menghasilkan gambaran yang berat sebelah. Kita perlu tahu halaman mana hilang dan mengapa.',
  map: ['Petakan jumlah missing', 'Bandingkan pola antar kelompok', 'Pertimbangkan mekanisme', 'Rencanakan analisis utama dan sensitivitas'],
  formula: `proc means data=work.data n nmiss;
  var usia skor;
run;
proc freq data=work.data;
  tables kelompok*status_missing / missing;
run;`,
  sections: [
    ['Ukur jumlah dan pola', 'Hitung jumlah tersedia dan hilang untuk tiap variabel, kunjungan, dan kelompok penting. Periksa apakah kehilangan terjadi bersama-sama atau terkonsentrasi pada subkelompok.', 'Sajikan denominator secara jelas. Sampel analisis dapat berbeda antarvariabel dan model; jangan mengasumsikan semua output memakai jumlah orang yang sama.'],
    ['Pahami mekanisme sebagai asumsi', 'MCAR berarti kehilangan tidak terkait data teramati maupun tidak teramati; MAR berarti dapat dijelaskan oleh data yang teramati; MNAR berarti masih terkait nilai yang tidak teramati setelah memperhitungkan data teramati.', 'Mekanisme biasanya tidak bisa dibuktikan hanya dari dataset. Informasi proses pengumpulan, alasan tidak menjawab, dan pengetahuan bidang membantu menilai asumsi yang masuk akal.'],
    ['Tentukan strategi dan laporkan', 'Analisis kasus lengkap mudah tetapi dapat mengurangi presisi dan bias. Imputasi multipel atau metode berbobot dapat sesuai pada asumsi tertentu; nilai kode missing khusus harus dipetakan dahulu.', 'Jelaskan metode, asumsi, variabel yang digunakan, jumlah observasi, serta analisis sensitivitas. Tidak ada teknik yang menghilangkan ketidakpastian akibat informasi yang tidak dikumpulkan.'],
  ],
  example: 'Jika skor tindak lanjut lebih sering kosong pada peserta dengan penyakit berat, bandingkan karakteristik peserta dengan dan tanpa skor. Pertimbangkan informasi alasan kehilangan, lalu diskusikan asumsi dan analisis sensitivitas dalam laporan.',
  quiz: { question: 'Apa yang paling penting sebelum memilih metode menangani missing?', options: ['Menilai pola, penyebab yang mungkin, dan asumsi metode', 'Mengganti semua missing dengan nol', 'Menghapus semua variabel dengan satu nilai kosong'], answer: 'Menilai pola, penyebab yang mungkin, dan asumsi metode', explanation: 'Strategi penanganan bergantung pada pola kehilangan dan asumsi yang tidak otomatis diketahui.' },
  glossary: [['MCAR', 'Kehilangan sepenuhnya acak, tidak berkaitan dengan data teramati maupun tidak teramati.'], ['MAR', 'Kehilangan dapat dijelaskan oleh informasi yang teramati dalam data.']],
  takeaways: ['Laporkan missing per variabel dan kelompok, bukan total saja.', 'MCAR/MAR/MNAR adalah mekanisme/asumsi, bukan label yang dibuktikan otomatis.', 'Jelaskan strategi, denominator, asumsi, dan sensitivitas.'],
})
