import type { StudyLesson } from '../lessonTypes'

const lesson: StudyLesson = {
  topic: 'Regresi Logistik (PROC LOGISTIC)',
  englishTitle: 'PROC LOGISTIC',
  introduction:
    'PROC LOGISTIC digunakan untuk memodelkan outcome kategorik, terutama outcome biner seperti terjadi/tidak terjadi. Model logistik menghubungkan prediktor dengan log-odds; eksponensial koefisien dapat ditafsirkan sebagai odds ratio bersyarat pada model.',
  objectives: [
    'Menjelaskan kapan PROC LOGISTIC digunakan.',
    'Menulis model biner dengan pemilihan event dan CLASS.',
    'Membedakan odds ratio dari risiko atau probabilitas.',
  ],
  analogy:
    'Regresi logistik seperti penggeser peluang: faktor-faktor menggeser peluang suatu hasil naik atau turun, tetapi model bekerja pada skala log-odds agar probabilitas prediksi tetap berada antara nol dan satu.',
  map: ['Tentukan outcome kategori', 'Pilih event dan referensi', 'Tentukan prediktor', 'Tafsirkan odds ratio dan kecocokan'],
  formula: `proc logistic data=work.data descending;
  class kelompok(ref="Kontrol") / param=ref;
  model kejadian = usia kelompok;
run;`,
  sections: [
    {
      title: 'Outcome, event, dan kategori acuan',
      paragraphs: [
        'Pastikan kategori outcome yang dimodelkan sebagai event sudah jelas. Opsi pemilihan event dan urutan kategori dapat memengaruhi arah koefisien, sehingga definisi outcome dan kategori referensi harus diperiksa pada output.',
        'CLASS menyatakan prediktor kategorik dan param=ref menggunakan kategori referensi. Tetapkan kategori acuan agar interpretasi perbandingan bermakna dan konsisten.',
      ],
    },
    {
      title: 'Koefisien logistik dan odds ratio',
      paragraphs: [
        'Koefisien berada pada skala log-odds; exp(koefisien) menghasilkan odds ratio untuk perubahan prediktor yang sesuai, bersyarat pada prediktor lain. OR bukan kenaikan probabilitas dalam poin persentase.',
        'Jika outcome umum, OR dapat tampak lebih jauh dari satu dibanding risk ratio. Sampaikan estimasi dengan bahasa odds yang tepat atau hitung probabilitas prediksi menggunakan metode dan skenario yang jelas.',
      ],
    },
    {
      title: 'Periksa kestabilan dan kecocokan',
      paragraphs: [
        'Outcome yang jarang, kategori sangat kecil, pemisahan sempurna, atau prediktor yang sangat berkorelasi dapat menghasilkan estimasi tidak stabil. Periksa jumlah event per kelompok, konvergensi, interval yang lebar, dan pengodean.',
        'Nilai signifikansi tidak cukup untuk menyatakan model berguna. Pertimbangkan kalibrasi, diskriminasi, validasi, serta tujuan model—estimasi asosiasi berbeda dari prediksi.',
      ],
    },
  ],
  example:
    'Untuk outcome rawat ulang (ya/tidak), model dapat memasukkan usia dan kelompok terapi. OR kelompok terapi membandingkan odds rawat ulang terhadap referensi, dengan usia tetap pada model; hasil ini belum otomatis kausal.',
  takeaways: [
    'PROC LOGISTIC sesuai untuk outcome kategorik dan paling umum untuk biner.',
    'Periksa event serta kategori referensi sebelum menafsirkan koefisien.',
    'Odds ratio bukan risk ratio atau perubahan langsung pada probabilitas.',
  ],
  quiz: {
    question: 'Dalam regresi logistik, exp(koefisien) umumnya memberi...',
    options: ['Odds ratio', 'Selisih mean', 'Simpangan baku'],
    answer: 'Odds ratio',
    explanation: 'Koefisien logit berada pada skala log-odds; eksponensialnya adalah odds ratio.',
  },
  glossary: [
    { term: 'Event', definition: 'Kategori outcome yang menjadi kejadian sasaran dalam model logistik.' },
    { term: 'Odds ratio', definition: 'Rasio odds outcome antara kondisi atau kelompok dalam model.' },
  ],
}

export default lesson
