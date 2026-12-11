import type { StudyLesson } from '../lessonTypes'

const lesson: StudyLesson = {
    topic: 'Korelasi dan Regresi Linear',
    englishTitle: 'Correlation and Linear Regression',
    introduction:
      'Korelasi dan regresi linear sama-sama mempelajari hubungan numerik, tetapi tujuan dan penafsirannya berbeda. Korelasi merangkum arah serta kekuatan hubungan linear secara simetris; regresi menetapkan outcome dan prediktor untuk memperkirakan perubahan outcome atau membuat prediksi.',
    objectives: [
      'Membedakan korelasi dari regresi linear.',
      'Memilih pendekatan sesuai tujuan analisis.',
      'Menghindari interpretasi kausal atau prediksi di luar data.',
    ],
    analogy:
      'Korelasi seperti menilai apakah dua penari bergerak bersama; tidak ada yang ditetapkan sebagai pemimpin. Regresi seperti memilih satu penari sebagai acuan untuk memperkirakan gerak yang lain. Pilihan arah ini bergantung pada pertanyaan, bukan bukti bahwa penari pertama menyebabkan gerak kedua.',
    map: ['Plot pasangan data', 'Tentukan tujuan', 'Korelasi: hubungan simetris', 'Regresi: outcome dan prediktor'],
    formula: 'Korelasi: r merangkum hubungan linear  |  Regresi: Y = β₀ + β₁X + ε',
    sections: [
      {
        title: 'Korelasi merangkum hubungan simetris',
        paragraphs: [
          'Koefisien korelasi tidak menetapkan variabel sebagai outcome atau prediktor; menukar X dan Y menghasilkan korelasi yang sama. Korelasi terutama merangkum pola linear dan sensitif terhadap pencilan serta rentang data.',
          'Korelasi tidak memberikan persamaan prediksi dalam satuan outcome dan tidak mengendalikan kovariat. Scatterplot tetap penting untuk melihat bentuk dan kelompok data.',
        ],
      },
      {
        title: 'Regresi menetapkan outcome dan prediktor',
        paragraphs: [
          'Regresi linear memilih outcome Y dan prediktor X. Slope menyatakan perubahan rerata Y per satu unit X dalam model. Bila satuan atau peran variabel dibalik, koefisien regresi berubah.',
          'Model dapat memasukkan beberapa prediktor, menghasilkan prediksi dan asosiasi teradjust. Kegunaan ini bergantung pada asumsi, kualitas model, dan tujuan; prediksi bukan otomatis penjelasan kausal.',
        ],
      },
      {
        title: 'Pilih metode menurut pertanyaan',
        paragraphs: [
          'Jika ingin merangkum seberapa kuat dua ukuran bergerak bersama, korelasi mungkin cukup. Jika ingin memperkirakan outcome dari prediktor, menyesuaikan faktor lain, atau membuat prediksi, regresi lebih sesuai.',
          'Keduanya dapat memberi kesan hubungan kuat karena perancu, bias, atau pencilan. Hindari ekstrapolasi di luar rentang data dan jelaskan batas interpretasi.',
        ],
      },
    ],
    example:
      'Untuk menggambarkan hubungan tinggi dan berat, korelasi merangkum arah/kekuatan hubungan tanpa menetapkan salah satu sebagai outcome. Jika tujuan memprediksi berat dari tinggi, regresi menetapkan berat sebagai Y dan tinggi sebagai X; model itu tidak membuktikan tinggi menyebabkan berat.',
    takeaways: [
      'Korelasi adalah ringkasan simetris; regresi menetapkan outcome dan prediktor.',
      'Regresi memberi koefisien dalam satuan outcome dan dapat digunakan untuk prediksi.',
      'Kedua metode tidak otomatis membuktikan sebab-akibat.',
    ],
    quiz: {
      question: 'Apa perbedaan utama korelasi dan regresi linear?',
      options: ['Regresi menetapkan outcome dan prediktor; korelasi merangkum hubungan secara simetris', 'Korelasi selalu membuktikan sebab; regresi tidak', 'Keduanya selalu menghasilkan koefisien yang sama'],
      answer: 'Regresi menetapkan outcome dan prediktor; korelasi merangkum hubungan secara simetris',
      explanation: 'Korelasi merangkum hubungan tanpa arah outcome-prediktor, sedangkan regresi membangun model dengan peran variabel yang ditentukan.',
    },
    glossary: [
      { term: 'Korelasi', definition: 'Ukuran arah dan kekuatan hubungan antara dua variabel, umumnya hubungan linear pada Pearson.' },
      { term: 'Regresi linear', definition: 'Model untuk outcome numerik yang menghubungkan nilai harapan outcome dengan satu atau lebih prediktor.' },
    ],
  }

export default lesson
