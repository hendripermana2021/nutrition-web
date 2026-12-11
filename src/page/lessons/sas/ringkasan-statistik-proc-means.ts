import type { StudyLesson } from '../lessonTypes'

const lesson: StudyLesson = {
  topic: 'Ringkasan Statistik (PROC MEANS)',
  englishTitle: 'PROC MEANS',
  introduction:
    'PROC MEANS menghitung statistik deskriptif untuk variabel numerik, seperti jumlah pengamatan, mean, median, simpangan baku, minimum, dan maksimum. Pengelompokan BY atau CLASS dapat menghasilkan ringkasan per subkelompok.',
  objectives: [
    'Menghasilkan statistik deskriptif numerik.',
    'Membedakan pengelompokan BY dan CLASS secara umum.',
    'Memeriksa jumlah data valid dan distribusi sebelum menafsirkan mean.',
  ],
  analogy:
    'PROC MEANS seperti membuat kartu ringkasan nilai satu kelas: rata-rata, nilai terendah, tertinggi, dan seberapa beragam nilainya. Kartu ringkasan memberi gambaran, tetapi tidak menggantikan pemeriksaan sebaran.',
  map: ['Pilih variabel numerik', 'Pilih statistik', 'Tentukan kelompok', 'Bandingkan dan periksa'],
  formula: `proc means data=work.survei n mean median std min max;
  var usia tekanan_darah;
  class kelompok;
run;`,
  sections: [
    {
      title: 'Memilih statistik yang relevan',
      paragraphs: [
        'Opsi pada PROC MEANS menentukan statistik yang dihitung; pernyataan VAR memilih variabel numerik. N membantu melihat jumlah nilai valid, sedangkan NMISS dapat membantu memeriksa nilai hilang.',
        'Mean dan SD sering sesuai untuk distribusi yang cukup simetris; median dan rentang kuartil dapat lebih informatif untuk data miring. Minimum dan maksimum membantu menemukan nilai yang mustahil atau salah satuan.',
      ],
    },
    {
      title: 'Ringkasan berdasarkan kelompok',
      paragraphs: [
        'CLASS membentuk ringkasan menurut level kategori tanpa selalu mengharuskan data diurutkan terlebih dahulu. BY memproses kelompok BY dan pada banyak alur mengharuskan data diurutkan atau diindeks sesuai kunci.',
        'Periksa ukuran tiap kelompok. Rata-rata kelompok dengan sedikit observasi dapat sangat tidak stabil; jumlah data dan pola missingness perlu ikut dilaporkan.',
      ],
    },
    {
      title: 'Jangan biarkan ringkasan menutupi masalah',
      paragraphs: [
        'Mean dapat tampak wajar meskipun terdapat pencilan, beberapa kelompok tersembunyi, atau data salah input. Gabungkan ringkasan dengan grafik distribusi dan pemeriksaan nilai ekstrem.',
        'PROC MEANS umumnya mengabaikan nilai hilang saat menghitung statistik numerik. Karena N dapat berbeda antarvariabel, laporkan jumlah nilai valid untuk setiap ukuran yang ditafsirkan.',
      ],
    },
  ],
  example:
    'Hitung mean, median, SD, minimum, dan maksimum tekanan darah per kelompok. Jika N valid berbeda karena data hilang, tampilkan jumlah valid dan evaluasi apakah missingness berbeda antar kelompok.',
  takeaways: [
    'PROC MEANS meringkas variabel numerik.',
    'Gunakan ukuran pusat dan sebaran yang sesuai bentuk data.',
    'Periksa N valid, nilai hilang, pencilan, dan jumlah per kelompok.',
  ],
  quiz: {
    question: 'Mengapa statistik N valid perlu dilihat bersama mean?',
    options: ['Karena jumlah pengukuran yang mendasari mean dapat berbeda akibat nilai hilang', 'Karena N adalah nilai-p', 'Karena mean tidak dapat dihitung pada data numerik'],
    answer: 'Karena jumlah pengukuran yang mendasari mean dapat berbeda akibat nilai hilang',
    explanation: 'PROC MEANS umumnya menghitung statistik dari nilai nonmissing; N menunjukkan basis data yang digunakan.',
  },
  glossary: [
    { term: 'CLASS', definition: 'Pernyataan untuk membentuk ringkasan menurut level variabel pengelompokan.' },
    { term: 'N valid', definition: 'Jumlah observasi nonmissing yang digunakan dalam suatu ringkasan.' },
  ],
}

export default lesson
