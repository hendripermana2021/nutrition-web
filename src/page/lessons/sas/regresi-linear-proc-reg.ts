import type { StudyLesson } from '../lessonTypes'

const lesson: StudyLesson = {
  topic: 'Regresi Linear (PROC REG)',
  englishTitle: 'PROC REG',
  introduction:
    'PROC REG memodelkan hubungan antara outcome numerik dan satu atau lebih prediktor numerik menggunakan regresi linear. Hasilnya mencakup koefisien, ketidakpastian, dan ukuran kecocokan. Model perlu diperiksa melalui residual dan konteks, bukan hanya nilai signifikansi.',
  objectives: [
    'Menulis model regresi linear dasar di SAS.',
    'Menafsirkan koefisien dalam satuan variabel.',
    'Memeriksa residual, pencilan, dan kesesuaian model.',
  ],
  analogy:
    'Regresi linear seperti menarik garis ringkasan di antara titik-titik. Garis memperlihatkan pola rata-rata, sedangkan jarak titik dari garis mengingatkan bahwa setiap observasi tidak diprediksi sempurna.',
  map: ['Pilih outcome Y', 'Tentukan prediktor X', 'Estimasi koefisien', 'Periksa residual dan batas interpretasi'],
  formula: `proc reg data=work.data;
  model tekanan_darah = usia aktivitas;
run;
quit;`,
  sections: [
    {
      title: 'Menentukan outcome dan prediktor',
      paragraphs: [
        'MODEL menuliskan outcome di kiri tanda sama dengan dan prediktor di kanan. Koefisien slope menggambarkan perubahan rerata outcome yang diperkirakan untuk kenaikan satu unit prediktor, dengan prediktor lain tetap dalam model.',
        'Satuan, pengkodean, rentang data, dan bentuk hubungan harus masuk akal. Hubungan melengkung tidak selalu dapat diringkas dengan garis lurus tanpa transformasi atau bentuk model lain.',
      ],
    },
    {
      title: 'Memeriksa residual dan pengamatan berpengaruh',
      paragraphs: [
        'Residual adalah selisih outcome teramati dengan nilai prediksi. Pola pada residual dapat menunjukkan nonlinieritas, varians tidak konstan, atau observasi berpengaruh. Plot diagnostik membantu menemukan masalah yang tidak terlihat dari tabel koefisien.',
        'Independensi kesalahan, bentuk hubungan, varians residual, dan distribusi residual untuk inferensi perlu dipertimbangkan sesuai desain. Observasi ekstrem jangan dihapus otomatis; periksa sumber dan lakukan analisis sensitivitas yang beralasan.',
      ],
    },
    {
      title: 'Membaca dan melaporkan hasil',
      paragraphs: [
        'Laporkan estimasi koefisien, interval kepercayaan, nilai-p bila relevan, jumlah data yang dianalisis, dan satuan. R-squared menunjukkan proporsi variasi sampel yang dijelaskan model, bukan ukuran kausalitas atau kualitas model secara tunggal.',
        'Jangan mengekstrapolasi jauh di luar rentang prediktor yang diamati. Prediksi untuk populasi baru memerlukan validasi dan pemeriksaan apakah model dapat diterapkan.',
      ],
    },
  ],
  example:
    'Model tekanan_darah = usia aktivitas dapat memperkirakan asosiasi kedua prediktor dengan tekanan darah. Koefisien aktivitas harus ditafsirkan per satuan skor aktivitas dan bersyarat pada usia; hal ini sendiri belum membuktikan aktivitas menyebabkan perubahan tekanan.',
  takeaways: [
    'PROC REG memodelkan outcome numerik melalui prediktor.',
    'Tafsirkan koefisien dengan satuan dan prediktor lain yang ada dalam model.',
    'Periksa residual dan jangan menyamakan kecocokan model dengan kausalitas.',
  ],
  quiz: {
    question: 'Apa yang ditunjukkan slope suatu prediktor dalam model linear?',
    options: ['Perubahan rerata outcome per satu unit prediktor dalam model', 'Probabilitas hipotesis nol benar', 'Jumlah observasi yang hilang'],
    answer: 'Perubahan rerata outcome per satu unit prediktor dalam model',
    explanation: 'Slope memiliki interpretasi satuan outcome per satu unit prediktor, dengan kondisi model lainnya tetap.',
  },
  glossary: [
    { term: 'Koefisien regresi', definition: 'Parameter yang merangkum perubahan outcome yang diperkirakan terkait prediktor.' },
    { term: 'Residual', definition: 'Selisih antara nilai outcome yang diamati dan nilai yang diprediksi model.' },
  ],
}

export default lesson
