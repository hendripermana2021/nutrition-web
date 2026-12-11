import { createStudyLesson } from '../createStudyLesson'

export default createStudyLesson({
  topic: 'Desain Studi',
  englishTitle: 'Study Design',
  introduction: 'Desain studi adalah rencana sistematis untuk memilih peserta, mengukur variabel, dan menjawab pertanyaan. Desain menentukan jenis kesimpulan yang mungkin, kebutuhan data, sumber bias, serta cara analisis; tidak ada satu desain terbaik untuk semua pertanyaan.',
  objectives: ['Mencocokkan desain dengan tujuan dan urutan waktu.', 'Mengenali kekuatan serta keterbatasan desain utama.', 'Mempertimbangkan etika dan kelayakan.'],
  analogy: 'Desain studi seperti memilih alat ukur: penggaris cocok untuk panjang, timbangan untuk berat. Alat yang praktis tetap tidak tepat jika tidak mengukur hal yang ditanyakan.',
  map: ['Tentukan estimand dan waktu', 'Pilih desain yang sesuai', 'Rancang sampling dan pengukuran', 'Antisipasi bias dan kelayakan'],
  sections: [
    ['Cocokkan desain dengan pertanyaan', 'Studi potong lintang menggambarkan satu waktu; kohort mengikuti peserta untuk urutan paparan-outcome; kasus-kontrol memilih berdasarkan outcome; uji intervensi mengevaluasi strategi yang dialokasikan.', 'Desain kualitatif menjawab pengalaman dan makna. Data sekunder dapat efisien tetapi bergantung pada cakupan, definisi, dan mutu pencatatan sebelumnya.'],
    ['Pahami kekuatan dan batas', 'Desain berbeda dalam urutan waktu, risiko bias, biaya, dan kemampuan menilai sebab-akibat. Observasional dapat mengukur paparan nyata tetapi rentan terhadap perancu.', 'Randomisasi membantu keseimbangan faktor terukur dan tidak terukur secara rata-rata, tetapi tidak memperbaiki semua masalah pelaksanaan, kehilangan, atau keterterapan.'],
    ['Rencanakan pelaksanaan secara etis', 'Definisikan populasi, kriteria, setting, pengukuran, periode, dan prosedur pengumpulan. Perhitungkan keamanan, privasi, persetujuan etik, dan keterlibatan peserta.', 'Jelaskan strategi mengurangi bias seleksi dan informasi. Desain harus dapat dijalankan secara konsisten dan menghasilkan data yang dibutuhkan untuk analisis.'],
  ],
  example: 'Jika pertanyaan menilai kejadian baru setelah paparan, kohort dengan tindak lanjut dapat lebih sesuai daripada potong lintang. Pilihan akhirnya juga bergantung pada lama follow-up, kehilangan peserta, dan ketersediaan data.',
  quiz: { question: 'Desain mana yang secara alami mengukur urutan paparan sebelum outcome?', options: ['Kohort dengan pengukuran waktu yang tepat', 'Potong lintang pada satu waktu saja', 'Tabel deskriptif tanpa waktu'], answer: 'Kohort dengan pengukuran waktu yang tepat', explanation: 'Kohort dapat mengikuti paparan dan kejadian outcome sepanjang waktu.' },
  glossary: [['Kohort', 'Kelompok yang diikuti untuk mengamati outcome menurut paparan atau karakteristik.'], ['Studi potong lintang', 'Desain yang mengukur paparan dan/atau outcome pada satu periode/waktu.']],
  takeaways: ['Pilih desain yang menjawab estimand dan urutan waktu.', 'Setiap desain memiliki sumber bias dan batas inferensi.', 'Etika, data, waktu, dan kelayakan ikut menentukan pilihan.'],
})
