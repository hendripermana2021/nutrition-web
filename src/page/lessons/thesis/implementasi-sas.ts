import { createStudyLesson } from '../createStudyLesson'

export default createStudyLesson({
  topic: 'Implementasi SAS',
  englishTitle: 'SAS Implementation',
  introduction: 'Implementasi SAS menerjemahkan rencana analisis menjadi program yang jelas, dapat dijalankan ulang, dan dapat diaudit. Pisahkan impor, validasi, transformasi, analisis, serta pelaporan; periksa log dan output pada setiap tahap.',
  objectives: ['Menyusun program SAS modular dan reproducible.', 'Memvalidasi data sebelum analisis.', 'Memeriksa log, output, dan konsistensi hasil.'],
  analogy: 'Kode SAS seperti resep yang dapat digunakan ulang. Dataset adalah bahan, langkah DATA menyiapkan bahan, PROC mengolahnya, dan log adalah catatan proses untuk menemukan kesalahan.',
  map: ['Atur proyek dan sumber', 'Validasi serta siapkan data', 'Jalankan analisis terencana', 'Audit log, output, dan versi'],
  formula: `/* Struktur sederhana */
libname raw "path-data-akses-terbatas";
libname out "path-output-analitik";

proc contents data=raw.sumber; run;
/* DATA step persiapan, lalu PROC sesuai rencana */`,
  sections: [
    ['Atur struktur dan akses proyek', 'Simpan kode, konfigurasi, log, dan output dengan penamaan jelas. Jangan menanamkan kata sandi atau path pribadi yang sensitif ke repositori bersama.', 'Batasi akses dataset sesuai persetujuan. Pisahkan data mentah dan output, serta catat versi SAS, library, dan sumber yang digunakan.'],
    ['Implementasikan langkah secara bertahap', 'Buat program yang membaca sumber, memvalidasi isi, membuat dataset analitik, kemudian menjalankan prosedur sesuai rencana. Gunakan nama variabel dan komentar hanya untuk menjelaskan keputusan non-obvious.', 'Setiap langkah perlu pemeriksaan jumlah observasi, nilai missing, kategori, dan rentang. Pastikan hasil DATA step tidak mengubah populasi tanpa sengaja.'],
    ['Audit eksekusi dan keluaran', 'Baca log untuk error, warning, konversi otomatis, dan catatan jumlah baris. Cocokkan output terhadap rencana, tabel, dan pemeriksaan independen sederhana.', 'Program yang selesai tanpa error belum tentu analisis benar. Verifikasi pemilihan event, referensi, denominator, missing, dan interpretasi hasil sebelum menyimpulkan.'],
  ],
  example: 'Setelah PROC LOGISTIC selesai, pastikan outcome/event dan kategori referensi benar, jumlah observasi serta event sesuai, model konvergen, dan koefisien/OR dilaporkan dengan interval yang tepat.',
  quiz: { question: 'Apa yang harus dilakukan setelah program SAS berhasil berjalan?', options: ['Memeriksa log, data yang dianalisis, dan kesesuaian output dengan rencana', 'Langsung menyimpulkan hasilnya benar', 'Mengabaikan warning jika tidak ada error'], answer: 'Memeriksa log, data yang dianalisis, dan kesesuaian output dengan rencana', explanation: 'Eksekusi berhasil hanya menunjukkan program berjalan, bukan bahwa keputusan analisis sudah tepat.' },
  glossary: [['Reproducible', 'Proses yang dapat dijalankan kembali untuk menghasilkan keluaran yang konsisten dari input dan kode tercatat.'], ['Log SAS', 'Catatan langkah, peringatan, error, serta informasi eksekusi program.']],
  takeaways: ['Pisahkan kode, data mentah, dataset analitik, dan output.', 'Jalankan validasi sebelum estimasi model.', 'Periksa log dan keputusan analisis, bukan sekadar status selesai.'],
})
