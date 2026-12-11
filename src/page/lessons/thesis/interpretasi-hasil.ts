import { createStudyLesson } from '../createStudyLesson'

export default createStudyLesson({
  topic: 'Interpretasi Hasil',
  englishTitle: 'Results Interpretation',
  introduction: 'Interpretasi hasil tesis menghubungkan estimasi dengan pertanyaan, desain, konteks, dan ketidakpastian. Hasil dibaca sebagai bukti yang memiliki kekuatan serta batas, bukan sebagai angka yang otomatis membuktikan teori.',
  objectives: ['Membaca hasil sesuai ukuran efek dan satuan.', 'Mempertimbangkan interval, asumsi, dan bias.', 'Menyusun kesimpulan yang sepadan dengan desain.'],
  analogy: 'Output statistik seperti termometer: angka memberi petunjuk kondisi, tetapi perlu tahu alatnya, cara mengukur, dan konteks pasien sebelum memutuskan tindakan.',
  map: ['Kembali ke tujuan', 'Tafsirkan estimasi dan interval', 'Periksa validitas serta asumsi', 'Rumuskan kesimpulan dan batas'],
  sections: [
    ['Tafsirkan ukuran yang dihitung', 'Jelaskan arah, besar, satuan, kelompok referensi, dan populasi analisis. Bedakan selisih, rasio, odds, korelasi, dan probabilitas.', 'Nilai-p bukan probabilitas hipotesis benar. Interval lebar menunjukkan ketidakpastian; ukuran efek kecil dapat tetap relevan atau sebaliknya bergantung konteks.'],
    ['Periksa kualitas inferensi', 'Tinjau desain, missing, bias seleksi/pengukuran, perancu, asumsi model, dan analisis sensitivitas. Ketidakpastian statistik tidak mencakup semua sumber bias.', 'Pertimbangkan apakah analisis sesuai rencana dan apakah ada banyak perbandingan. Jelaskan hasil eksploratif sebagai eksploratif.'],
    ['Tulis kesimpulan yang proporsional', 'Jawab pertanyaan utama dengan bahasa yang sejalan dengan desain dan bukti. Studi observasional umumnya mendukung asosiasi; klaim kausal membutuhkan asumsi dan desain yang memadai.', 'Sebutkan penerapan, keterbatasan, dan implikasi praktis secara hati-hati. Jangan menyamaratakan hasil ke populasi yang tidak terwakili.'],
  ],
  example: 'Jika interval estimasi mencakup efek kecil dan efek yang bermakna, kesimpulan yang tepat menekankan ketidakpastian dan kebutuhan bukti lebih presisi, bukan hanya “tidak signifikan”.',
  quiz: { question: 'Apa dasar utama untuk menentukan kekuatan klaim kausal?', options: ['Desain, urutan waktu, asumsi, dan pengendalian bias', 'Nilai-p yang paling kecil', 'Jumlah tabel dalam tesis'], answer: 'Desain, urutan waktu, asumsi, dan pengendalian bias', explanation: 'Nilai-p sendiri tidak membuktikan sebab-akibat.' },
  glossary: [['Presisi', 'Tingkat ketidakpastian statistik suatu estimasi; interval lebih sempit umumnya menunjukkan presisi lebih tinggi.'], ['Klaim kausal', 'Pernyataan bahwa perubahan paparan menyebabkan perubahan outcome, yang memerlukan desain/asumsi yang mendukung.']],
  takeaways: ['Tafsirkan ukuran efek dengan skala dan intervalnya.', 'Periksa bias dan desain di luar output statistik.', 'Kesimpulan harus sesuai kekuatan bukti dan populasi.'],
})
