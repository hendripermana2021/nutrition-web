import { createStudyLesson } from '../createStudyLesson'

export default createStudyLesson({
  topic: 'Telaah Kritis',
  englishTitle: 'Critical Appraisal',
  introduction: 'Telaah kritis menilai apakah pertanyaan, desain, metode, analisis, dan pelaporan suatu studi cukup dapat dipercaya serta relevan. Tujuannya bukan mencari kesalahan semata, melainkan menimbang kekuatan bukti dan batas penerapannya.',
  objectives: ['Menilai validitas internal dan risiko bias.', 'Memeriksa kecocokan desain, pengukuran, dan analisis.', 'Menimbang relevansi hasil pada konteks lain.'],
  analogy: 'Seperti memeriksa jembatan sebelum melintas: kita menilai bahan, rancangan, beban uji, serta apakah jembatan itu cocok untuk rute kita, bukan hanya melihat catnya.',
  map: ['Identifikasi pertanyaan dan desain', 'Nilai bias serta pengukuran', 'Periksa analisis dan hasil', 'Tentukan relevansi dan batas bukti'],
  sections: [
    ['Mulai dari desain dan pertanyaan', 'Tentukan apa yang ditanyakan dan apakah desain sesuai: uji acak, kohort, kasus-kontrol, potong lintang, atau kualitatif menjawab jenis pertanyaan berbeda.', 'Periksa pemilihan peserta, kriteria inklusi, kehilangan tindak lanjut, kelompok pembanding, dan apakah urutan waktu mendukung interpretasi yang dibuat.'],
    ['Nilai pengukuran dan analisis', 'Tinjau validitas serta reliabilitas instrumen, definisi outcome/paparan, penanganan missing, perancu, dan kesesuaian model. Periksa apakah analisis sesuai unit dan desain sampel.', 'Lihat ukuran efek dan interval, bukan nilai-p saja. Cari analisis yang direncanakan, subkelompok, pengujian berganda, dan apakah laporan menjelaskan semua outcome penting.'],
    ['Timbang penerapan dan kepastian', 'Pertimbangkan ukuran efek, konsistensi bukti, presisi, risiko bias, dan kesesuaian populasi serta konteks. Hasil internal yang valid belum tentu berlaku di semua tempat.', 'Gunakan alat telaah sesuai desain studi dan panduan bidang. Catat alasan penilaian, jangan memberi skor mekanis tanpa penjelasan.'],
  ],
  example: 'Dalam studi intervensi, periksa cara alokasi, keseimbangan awal, kepatuhan, kehilangan peserta, dan apakah outcome dinilai secara objektif. Lalu nilai apakah kondisi studi serupa dengan populasi tempat hasil ingin diterapkan.',
  quiz: { question: 'Apakah nilai-p kecil cukup untuk menyatakan studi berkualitas tinggi?', options: ['Tidak; desain, bias, pengukuran, dan presisi juga harus dinilai', 'Ya, karena otomatis menghilangkan bias', 'Ya, jika abstraknya menyebut signifikan'], answer: 'Tidak; desain, bias, pengukuran, dan presisi juga harus dinilai', explanation: 'Signifikansi tidak memperbaiki masalah desain atau pengukuran.' },
  glossary: [['Validitas internal', 'Seberapa layak kesimpulan studi untuk peserta yang diteliti, dengan mempertimbangkan bias dan desain.'], ['Risiko bias', 'Kemungkinan proses studi secara sistematis menyimpangkan estimasi.']],
  takeaways: ['Telaah kecocokan desain dengan pertanyaan.', 'Periksa bias, pengukuran, missing, analisis, dan pelaporan.', 'Nilai relevansi konteks serta kepastian, bukan nilai-p saja.'],
})
