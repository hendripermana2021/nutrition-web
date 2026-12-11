import { createStudyLesson } from '../createStudyLesson'

export default createStudyLesson({
  topic: 'Diagnostik Regresi',
  englishTitle: 'Regression Diagnostics',
  introduction: 'Diagnostik regresi menilai apakah model dan asumsi cukup sesuai dengan data serta apakah observasi tertentu sangat memengaruhi hasil. Diagnostik bukan ritual untuk “meluluskan” model, tetapi cara menemukan keterbatasan yang perlu ditangani atau dilaporkan.',
  objectives: ['Menggunakan residual untuk memeriksa pola model.', 'Mengenali pencilan dan observasi berpengaruh.', 'Memilih tindak lanjut tanpa menghapus data secara otomatis.'],
  analogy: 'Residual seperti jejak kesalahan prediksi pada setiap perjalanan. Jika kesalahan selalu membesar di jalan tertentu, masalahnya mungkin ada pada peta/model, bukan semata-mata pada pengemudinya.',
  map: ['Periksa residual terhadap prediksi', 'Tinjau bentuk dan varians', 'Identifikasi titik berpengaruh', 'Evaluasi tindak lanjut dan sensitivitas'],
  formula: `proc reg data=work.data;
  model outcome = x1 x2;
  output out=diagnostik p=prediksi r=residual;
run;
quit;`,
  sections: [
    ['Pola residual dan bentuk hubungan', 'Plot residual terhadap nilai prediksi dan prediktor dapat menunjukkan lengkungan, pola kipas, atau kelompok. Pola sistematis mengisyaratkan bentuk hubungan atau varians belum ditangkap dengan baik.', 'Periksa juga independensi sesuai desain dan distribusi residual bila inferensi membutuhkannya. Diagnostik visual melengkapi ukuran numerik; tidak ada satu uji yang membuktikan semua asumsi terpenuhi.'],
    ['Pencilan dan pengaruh', 'Pencilan memiliki residual besar, sedangkan pengamatan berpengaruh dapat mengubah koefisien secara berarti. Leverage dan ukuran pengaruh memberi petunjuk, tetapi tidak menggantikan pemeriksaan sumber data.', 'Titik yang berbeda tidak otomatis salah. Periksa kesalahan input, karakteristik khusus, dan kesesuaian populasi; bila valid, tampilkan dampak pada analisis sensitivitas.'],
    ['Tindak lanjut yang transparan', 'Pertimbangkan bentuk model alternatif, transformasi yang beralasan, metode robust, atau pelaporan keterbatasan. Pilihan bergantung pada tujuan dan rancangan, bukan sekadar membuat diagnostik tampak ideal.', 'Jangan menghapus observasi hanya karena hasilnya berubah atau tidak sesuai harapan. Dokumentasikan aturan yang ditetapkan sebelumnya dan tunjukkan hasil utama serta sensitivitas secara jujur.'],
  ],
  example: 'Plot residual menunjukkan bentuk U. Ini dapat menandakan hubungan outcome dengan usia tidak linear. Tinjau scatterplot dan pertimbangkan bentuk kurva yang beralasan, lalu bandingkan diagnostik dan interpretasi model.',
  quiz: { question: 'Jika menemukan observasi berpengaruh, langkah awal yang tepat adalah...', options: ['Memeriksa validitas sumber dan dampak analisis', 'Langsung menghapusnya', 'Mengubah nilainya agar model cocok'], answer: 'Memeriksa validitas sumber dan dampak analisis', explanation: 'Observasi dapat valid; verifikasi dan analisis sensitivitas lebih tepat daripada menghapus otomatis.' },
  glossary: [['Residual', 'Selisih antara nilai outcome yang diamati dan prediksi model.'], ['Leverage', 'Ukuran seberapa tidak biasa kombinasi prediktor suatu observasi.']],
  takeaways: ['Gunakan pola residual untuk menilai kecocokan model.', 'Bedakan pencilan dari pengamatan yang benar-benar berpengaruh.', 'Jangan menghapus data otomatis; dokumentasikan keputusan dan sensitivitas.'],
})
