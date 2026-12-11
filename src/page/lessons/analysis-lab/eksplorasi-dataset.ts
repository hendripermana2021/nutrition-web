import { createStudyLesson } from '../createStudyLesson'

export default createStudyLesson({
  topic: 'Eksplorasi Dataset',
  englishTitle: 'Dataset Exploration',
  introduction: 'Eksplorasi dataset adalah langkah awal untuk memahami bentuk, isi, dan mutu data sebelum memilih analisis. Kenali unit observasi, jumlah baris dan kolom, tipe variabel, rentang nilai, pola missing, serta kemungkinan pencatatan ganda.',
  objectives: ['Menjelaskan unit analisis dan struktur dataset.', 'Memeriksa tipe, rentang, kategori, dan kelengkapan data.', 'Menggunakan temuan eksplorasi untuk merencanakan analisis.'],
  analogy: 'Seperti membuka peta sebelum perjalanan: kita perlu tahu skala, legenda, dan kondisi jalannya sebelum menentukan rute. Dataset juga perlu dikenali sebelum dianalisis.',
  map: ['Kenali sumber dan unit data', 'Periksa struktur dan tipe', 'Ringkas distribusi dan missing', 'Catat pertanyaan untuk validasi'],
  formula: `proc contents data=work.data; run;
proc means data=work.data n nmiss min p25 median p75 max; run;
proc freq data=work.data; tables kategori / missing; run;`,
  sections: [
    ['Mulai dari definisi data', 'Baca dokumentasi sumber, periode pengumpulan, populasi, dan unit observasi. Pastikan apakah satu baris berarti satu orang, satu kunjungan, atau satu hasil pemeriksaan.', 'Perbedaan unit dapat mengubah denominator, perhitungan frekuensi, dan asumsi independensi. Identifikasi ID dan kunci gabungan yang seharusnya unik.'],
    ['Periksa struktur dan distribusi', 'Tinjau nama variabel, tipe, format, satuan, jumlah nilai unik, rentang numerik, dan frekuensi kategori. Gunakan ringkasan yang sesuai untuk jenis variabel.', 'Plot atau tabel dapat memperlihatkan nilai tak mungkin, kategori salah eja, distribusi miring, atau penumpukan pada batas. Temuan adalah sinyal untuk diperiksa, bukan alasan otomatis menghapus baris.'],
    ['Rangkum temuan eksplorasi', 'Buat catatan tentang variabel siap pakai, isu yang perlu konfirmasi, data hilang, dan perubahan yang diperlukan. Bedakan pemeriksaan yang direncanakan dari keputusan yang baru muncul setelah melihat data.', 'Eksplorasi dapat menginformasikan metode analisis, tetapi keputusan hasil tidak boleh dipilih demi memperoleh nilai-p yang diinginkan. Simpan kode dan jejak perubahan agar proses bisa diulang.'],
  ],
  example: 'Dalam dataset kunjungan klinik, 800 baris belum tentu mewakili 800 pasien unik. Periksa ID pasien, jumlah kunjungan per pasien, rentang tanggal, serta proporsi nilai laboratorium yang kosong sebelum menyusun analisis.',
  quiz: { question: 'Mengapa unit observasi perlu diketahui sejak awal?', options: ['Agar denominator dan asumsi analisis sesuai', 'Agar semua kolom menjadi numerik', 'Supaya nilai ekstrem dapat langsung dihapus'], answer: 'Agar denominator dan asumsi analisis sesuai', explanation: 'Satu baris bisa mewakili orang, kunjungan, atau pengukuran; hal ini memengaruhi interpretasi dan metode.' },
  glossary: [['Unit observasi', 'Entitas yang diwakili oleh satu baris dataset.'], ['Eksplorasi data', 'Pemeriksaan awal struktur, pola, dan mutu data sebelum analisis utama.']],
  takeaways: ['Kenali sumber, populasi, dan arti satu baris data.', 'Periksa struktur, rentang, kategori, duplikasi, dan missing.', 'Temuan eksplorasi perlu diverifikasi dan dicatat.'],
})
