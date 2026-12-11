import { createStudyLesson } from '../createStudyLesson'

export default createStudyLesson({
  topic: 'Analisis Multivariabel',
  englishTitle: 'Multivariable Analysis',
  introduction: 'Analisis multivariabel memodelkan satu outcome dengan beberapa prediktor sekaligus. Model dapat menyesuaikan asosiasi terhadap kovariat yang ditentukan, tetapi pemilihan variabel harus berlandaskan pertanyaan dan rancangan, bukan prosedur otomatis semata.',
  objectives: ['Menjelaskan tujuan model dengan beberapa prediktor.', 'Membedakan penyesuaian statistik dan bukti kausal.', 'Menilai ukuran sampel, kolinearitas, dan spesifikasi model.'],
  analogy: 'Saat menilai pengaruh cuaca pada perjalanan, kita juga memperhatikan jarak dan kondisi jalan. Memasukkan beberapa faktor memberi konteks lebih baik, tetapi tidak menjamin semua faktor penting sudah tercakup.',
  map: ['Tentukan outcome dan estimand', 'Pilih kovariat berdasar kerangka', 'Pasang model sesuai tipe outcome', 'Periksa kestabilan dan laporkan'],
  formula: `proc reg data=work.data;
  model outcome = paparan usia kovariat;
run;
quit;`,
  sections: [
    ['Rancang berdasarkan pertanyaan', 'Tetapkan outcome, paparan utama, populasi, dan efek yang ingin diestimasi. Kerangka kausal atau pengetahuan bidang membantu memilih kovariat yang relevan.', 'Menambahkan semua variabel yang tersedia tidak selalu mengurangi bias. Variabel perantara atau collider dapat menimbulkan bias bila disesuaikan tanpa pertimbangan.'],
    ['Pilih keluarga model dan periksa data', 'Gunakan model yang sesuai tipe outcome seperti linear untuk outcome numerik dalam kondisi yang sesuai, atau logistik untuk outcome biner. Periksa bentuk hubungan, interaksi yang beralasan, dan pola missing.', 'Kovariat terlalu banyak dibanding jumlah informasi dapat membuat estimasi tidak stabil. Kolinearitas menyulitkan pemisahan kontribusi prediktor; periksa korelasi, ukuran sampel, dan konvergensi.'],
    ['Tafsirkan koefisien bersyarat', 'Koefisien teradjustasi menggambarkan asosiasi bersyarat pada kovariat dalam model. Nilai tersebut dapat berbeda dari asosiasi kasar, tetapi tidak otomatis merupakan efek kausal.', 'Laporkan spesifikasi model, alasan pemilihan variabel, sampel yang dianalisis, estimasi dan interval kepercayaan. Evaluasi asumsi serta analisis sensitivitas untuk pilihan yang penting.'],
  ],
  example: 'Untuk menilai hubungan aktivitas fisik dengan tekanan darah, model numerik dapat memasukkan usia dan faktor yang ditetapkan sebelumnya. Koefisien aktivitas menggambarkan asosiasi bersyarat pada kovariat itu, bukan dampak kausal yang pasti.',
  quiz: { question: 'Apakah memasukkan banyak kovariat otomatis menghilangkan perancu?', options: ['Tidak; pemilihan dan peran kausal variabel perlu dipertimbangkan', 'Ya, semua variabel harus dimasukkan', 'Ya, termasuk outcome sebagai kovariat'], answer: 'Tidak; pemilihan dan peran kausal variabel perlu dipertimbangkan', explanation: 'Penyesuaian yang keliru dapat menyisakan atau bahkan menimbulkan bias.' },
  glossary: [['Kovariat', 'Variabel lain yang dimasukkan ke dalam model bersama prediktor utama.'], ['Kolinearitas', 'Keterkaitan kuat antar-prediktor yang menyulitkan pemisahan estimasi masing-masing.']],
  takeaways: ['Tentukan estimand dan kerangka sebelum memilih kovariat.', 'Model multivariabel perlu sesuai outcome dan ukuran sampel.', 'Koefisien adjusted tetap bergantung pada model dan bukan otomatis kausal.'],
})
