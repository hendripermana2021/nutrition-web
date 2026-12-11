import type { StudyLesson } from '../lessonTypes'

const lesson: StudyLesson = {
    topic: 'Regresi Linear',
    englishTitle: 'Linear Regression',
    introduction:
      'Regresi linear memodelkan hubungan antara outcome numerik dan satu atau lebih prediktor. Model memperkirakan perubahan rerata outcome yang berkaitan dengan perubahan prediktor, dengan asumsi tertentu. Koefisien regresi menjelaskan hubungan dalam model, bukan otomatis efek kausal.',
    objectives: [
      'Membaca intersep dan koefisien slope.',
      'Memahami asumsi dasar dan pemeriksaan residual.',
      'Menafsirkan hasil dalam satuan dan rentang data yang sesuai.',
    ],
    analogy:
      'Regresi linear seperti menarik garis terbaik di antara titik-titik pada grafik. Garis merangkum pola rata-rata, tetapi titik tetap tersebar di sekitarnya. Garis yang cocok pada data tidak menjamin prediksi tepat bagi setiap orang atau berlaku jauh di luar rentang pengamatan.',
    map: ['Tentukan outcome numerik', 'Pilih prediktor', 'Estimasi garis/model', 'Periksa residual dan interpretasi'],
    formula: 'Model sederhana: Y = β₀ + β₁X + ε',
    sections: [
      {
        title: 'Memahami persamaan dan koefisien',
        paragraphs: [
          'Y adalah outcome numerik, X prediktor, β₀ intersep, β₁ slope, dan ε komponen variasi yang tidak dijelaskan model. Slope menyatakan perubahan rerata Y yang diperkirakan untuk kenaikan satu unit X dalam model sederhana.',
          'Pada regresi dengan beberapa prediktor, koefisien menunjukkan hubungan bersyarat pada prediktor lain dalam model. Interpretasi tergantung skala, pengodean, dan apakah hubungan cukup linear.',
        ],
      },
      {
        title: 'Asumsi dan residual',
        paragraphs: [
          'Pemeriksaan umum mencakup bentuk hubungan yang sesuai, independensi kesalahan sesuai desain, varians residual yang relatif konstan untuk inferensi biasa, tidak adanya pencilan sangat berpengaruh, dan normalitas residual untuk inferensi tertentu terutama pada sampel kecil.',
          'Residual adalah selisih antara nilai yang diamati dan diprediksi. Plot residual membantu menemukan pola yang menunjukkan bentuk model kurang sesuai, heteroskedastisitas, atau observasi berpengaruh.',
        ],
      },
      {
        title: 'Prediksi, penyesuaian, dan batas',
        paragraphs: [
          'Regresi dapat digunakan untuk deskripsi, prediksi, atau estimasi asosiasi; tujuannya harus jelas. Prediksi di luar rentang data (ekstrapolasi) berisiko karena pola dapat berubah.',
          'Memasukkan kovariat tidak otomatis menghilangkan perancu atau menjamin sebab-akibat. Laporkan koefisien dengan interval kepercayaan, satuan, kualitas kecocokan, dan batas model.',
        ],
      },
    ],
    example:
      'Jika model memperkirakan slope −1,2 mmHg per kenaikan satu unit skor aktivitas, artinya dalam model terdapat penurunan rerata tekanan darah 1,2 mmHg per unit skor, dengan prediktor lain tetap bila ada. Ini bukan jaminan efek sebab-akibat.',
    takeaways: [
      'Regresi linear memodelkan outcome numerik dan koefisiennya memiliki satuan.',
      'Periksa bentuk hubungan dan residual, bukan hanya nilai-p.',
      'Asosiasi teradjust tidak otomatis berarti kausal; hindari ekstrapolasi.',
    ],
    quiz: {
      question: 'Dalam regresi linear sederhana, apa arti slope β₁?',
      options: ['Perubahan rerata Y yang diperkirakan untuk kenaikan satu unit X', 'Persentase peserta yang mengalami hasil', 'Peluang hipotesis nol benar'],
      answer: 'Perubahan rerata Y yang diperkirakan untuk kenaikan satu unit X',
      explanation: 'Slope menyatakan perubahan rerata outcome numerik per satu unit prediktor dalam model.',
    },
    glossary: [
      { term: 'Slope/koefisien', definition: 'Perubahan outcome yang diperkirakan untuk perubahan satu unit prediktor dalam model.' },
      { term: 'Residual', definition: 'Selisih antara nilai outcome yang diamati dan nilai yang diprediksi model.' },
    ],
  }

export default lesson
