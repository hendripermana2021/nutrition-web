import { createStudyLesson } from '../createStudyLesson'

export default createStudyLesson({
  topic: 'Analisis Deskriptif',
  englishTitle: 'Descriptive Analysis',
  introduction: 'Analisis deskriptif merangkum karakteristik sampel dan distribusi variabel tanpa mengklaim sebab-akibat. Ringkasan yang tepat mengikuti tipe data, distribusi, unit analisis, dan tujuan pembaca.',
  objectives: ['Memilih ringkasan sesuai tipe dan distribusi data.', 'Menyajikan denominator dan missing secara terbuka.', 'Membedakan deskripsi sampel dari inferensi populasi.'],
  analogy: 'Deskripsi adalah foto panorama: menunjukkan apa yang ada dalam data yang dikumpulkan, tetapi tidak sendirinya menjelaskan penyebab pemandangan tersebut.',
  map: ['Kenali jenis variabel', 'Pilih ringkasan dan visual', 'Periksa denominator', 'Tuliskan temuan tanpa klaim berlebih'],
  formula: `proc means data=work.data n mean std median q1 q3;
  var usia skor;
run;
proc freq data=work.data;
  tables kategori / missing;
run;`,
  sections: [
    ['Pilih statistik yang sesuai', 'Variabel numerik yang cukup simetris dapat diringkas dengan mean dan simpangan baku; distribusi miring sering lebih mudah dipahami dengan median dan rentang antarkuartil.', 'Variabel kategorik biasanya disajikan sebagai jumlah dan persentase dengan penyebut. Untuk data berulang atau berklaster, statistik harus mempertimbangkan unit dan struktur sampel.'],
    ['Gunakan tabel dan grafik secara cermat', 'Histogram dan boxplot membantu melihat bentuk dan nilai ekstrem; bar chart cocok untuk kategori. Judul, satuan, kelompok, dan denominator harus tampak jelas.', 'Sumbu yang dipotong atau kelas kategori yang tidak seimbang dapat mengesankan perbedaan secara keliru. Hindari menampilkan presisi lebih tinggi daripada ketelitian data.'],
    ['Batasi kesimpulan pada desain', 'Ringkasan menjelaskan data yang dianalisis. Untuk menggeneralisasi ke populasi, pertimbangkan cara sampling, nonrespons, pembobotan, dan ketidakpastian.', 'Tabel karakteristik bukan uji efektivitas. Persentase, mean, dan selisih deskriptif dapat menjadi konteks, tetapi tidak otomatis mengendalikan perancu.'],
  ],
  example: 'Untuk melaporkan usia peserta, tampilkan mean (SD) bila bentuknya cukup simetris atau median (IQR) bila sangat miring, serta jumlah data yang tersedia. Untuk jenis kelamin, laporkan jumlah dan persentase dengan kategori missing bila relevan.',
  quiz: { question: 'Ringkasan yang lazim untuk variabel kategorik adalah...', options: ['Jumlah dan persentase dengan penyebut jelas', 'Mean dan simpangan baku saja', 'Koefisien regresi tanpa model'], answer: 'Jumlah dan persentase dengan penyebut jelas', explanation: 'Frekuensi dan persentase menggambarkan komposisi kategori; denominator diperlukan agar maknanya jelas.' },
  glossary: [['Median', 'Nilai tengah setelah pengamatan diurutkan.'], ['Denominator', 'Jumlah observasi yang menjadi penyebut suatu persentase atau laju.']],
  takeaways: ['Ringkasan harus sesuai tipe dan bentuk distribusi.', 'Tampilkan satuan, denominator, dan data hilang.', 'Deskripsi sampel tidak otomatis menjelaskan sebab-akibat.'],
})
