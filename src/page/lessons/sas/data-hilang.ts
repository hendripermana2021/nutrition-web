import type { StudyLesson } from '../lessonTypes'

const lesson: StudyLesson = {
  topic: 'Data Hilang',
  englishTitle: 'Missing Data',
  introduction:
    'Data hilang terjadi saat nilai suatu variabel tidak tersedia untuk sebagian observasi. Pola dan penyebab kehilangan dapat memengaruhi ukuran sampel, ketepatan estimasi, dan potensi bias. SAS menyediakan nilai missing standar, tetapi kode khusus dari sumber perlu dikenali dan ditangani secara eksplisit.',
  objectives: [
    'Mengenali missing numerik dan karakter dalam SAS.',
    'Menghitung serta meninjau pola data hilang.',
    'Membedakan ringkasan missing dari strategi penanganannya.',
  ],
  analogy:
    'Data hilang seperti potongan halaman yang tidak ada pada beberapa buku. Jika halaman yang hilang selalu tentang bab tertentu, membaca hanya halaman yang tersisa dapat memberi cerita yang berat sebelah.',
  map: ['Kenali kode missing', 'Ukur jumlah dan pola', 'Tinjau kemungkinan mekanisme', 'Pilih penanganan beralasan'],
  formula: `proc means data=work.data n nmiss;
  var usia skor;
run;

proc freq data=work.data;
  tables status / missing;
run;`,
  sections: [
    {
      title: 'Representasi missing di SAS',
      paragraphs: [
        'Missing numerik standar ditampilkan sebagai titik; karakter yang kosong biasanya berupa string kosong. SAS juga memiliki special missing numerik, tetapi nilai seperti 99, 999, atau “NA” pada file eksternal tidak otomatis dianggap missing.',
        'Konversi kode khusus harus mengikuti kamus data. Jika 99 sebenarnya kategori valid atau nilai ambang, mengubahnya menjadi missing akan mengubah makna data.',
      ],
    },
    {
      title: 'Ukur jumlah dan pola kehilangan',
      paragraphs: [
        'Gunakan ringkasan N/NMISS dan tabulasi kategori untuk menghitung kelengkapan. Periksa apakah kehilangan terkonsentrasi pada variabel, waktu, lokasi, atau kelompok tertentu.',
        'Data yang hilang pada beberapa variabel yang sama dapat mengurangi sampel analisis lengkap. Catat denominator pada setiap tabel dan model agar perubahan jumlah peserta terlihat.',
      ],
    },
    {
      title: 'Penanganan membutuhkan alasan',
      paragraphs: [
        'Penghapusan listwise mudah, tetapi dapat mengurangi daya dan menimbulkan bias bila kelengkapan berkaitan dengan karakteristik atau outcome. Imputasi tunggal sederhana dapat mengecilkan variasi dan tidak selalu memadai.',
        'Metode seperti imputasi multipel atau pembobotan dapat sesuai pada kondisi dan asumsi tertentu; dokumentasikan asumsi, variabel yang digunakan, serta analisis sensitivitas. Tidak ada metode yang memperbaiki informasi yang hilang tanpa asumsi.',
      ],
    },
  ],
  example:
    'Jika skor tindak lanjut lebih sering hilang pada peserta dengan kondisi lebih berat, analisis hanya pada peserta lengkap mungkin tidak mewakili seluruh kohort. Bandingkan pola missing antar kelompok dan rencanakan pendekatan yang sesuai protokol.',
  takeaways: [
    'Kode missing dari sumber harus dipetakan secara benar ke representasi SAS.',
    'Hitung missing dan periksa polanya, bukan hanya total keseluruhan.',
    'Pemilihan metode penanganan didasarkan pada penyebab, asumsi, dan tujuan.',
  ],
  quiz: {
    question: 'Apakah kode 99 otomatis dianggap nilai hilang oleh SAS?',
    options: ['Tidak, kecuali dipetakan atau didefinisikan sebagai missing', 'Ya, semua angka di atas 9 adalah missing', 'Ya, hanya PROC FREQ yang dapat membacanya'],
    answer: 'Tidak, kecuali dipetakan atau didefinisikan sebagai missing',
    explanation: 'SAS memperlakukan 99 sebagai angka kecuali aturan impor/transformasi menyatakannya sebagai kode missing.',
  },
  glossary: [
    { term: 'NMISS', definition: 'Jumlah nilai numerik yang hilang dalam ringkasan prosedur tertentu.' },
    { term: 'Imputasi multipel', definition: 'Pendekatan yang membuat beberapa dataset terimputasi untuk mencerminkan ketidakpastian nilai yang hilang.' },
  ],
}

export default lesson
