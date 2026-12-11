import { createStudyLesson } from '../createStudyLesson'

export default createStudyLesson({
  topic: 'Analisis Bivariat',
  englishTitle: 'Bivariate Analysis',
  introduction: 'Analisis bivariat mempelajari pola hubungan dua variabel pada satu waktu. Pemilihan metode bergantung pada tipe kedua variabel, distribusi, independensi, dan pertanyaan; temuan awal harus ditafsirkan sebagai asosiasi, bukan bukti sebab-akibat.',
  objectives: ['Memilih metode awal menurut tipe pasangan variabel.', 'Menafsirkan ukuran hubungan dan ketidakpastiannya.', 'Mengenali peran eksplorasi dan risiko pengujian berganda.'],
  analogy: 'Seperti melihat apakah dua lampu menyala bersamaan: pola bersama dapat terlihat, tetapi kita belum tahu apakah satu lampu menyalakan yang lain atau keduanya dipengaruhi sakelar ketiga.',
  map: ['Tentukan tipe dua variabel', 'Pilih tabel/grafik dan ukuran', 'Periksa asumsi dan data', 'Tafsirkan asosiasi secara hati-hati'],
  formula: `/* Contoh: tabel silang dua kategori */
proc freq data=work.data;
  tables paparan*outcome / chisq;
run;`,
  sections: [
    ['Sesuaikan metode dengan tipe data', 'Dua variabel kategorik dapat diringkas dengan tabel silang dan ukuran seperti proporsi atau rasio. Dua numerik dapat dieksplorasi dengan scatterplot dan korelasi; numerik-kategorik dapat membandingkan distribusi numerik antarkelompok.', 'Uji statistik hanya alat bantu dan memiliki asumsi. Sel kecil, pencilan, bentuk nonlinier, pasangan berulang, atau sampel kompleks mungkin memerlukan pendekatan lain.'],
    ['Lihat besar, arah, dan ketidakpastian', 'Laporkan ukuran asosiasi yang menjawab pertanyaan beserta interval kepercayaan bila tersedia. Nilai-p saja tidak memberi besar efek atau ketepatan estimasi.', 'Selalu jelaskan kelompok acuan, satuan, serta apakah ukuran merupakan perbedaan, rasio, atau korelasi. Grafik dapat membantu melihat pola yang disembunyikan oleh satu angka.'],
    ['Jangan menyimpulkan kausalitas dari dua variabel', 'Hubungan bivariat belum mengendalikan perancu dan dapat dipengaruhi seleksi, kebetulan, atau urutan waktu. Pertimbangkan pengetahuan bidang dan rancangan penelitian.', 'Jika banyak pasangan diuji, peluang temuan kebetulan meningkat. Bedakan analisis eksploratif dari hipotesis utama dan rencanakan analisis lanjutan dengan alasan yang jelas.'],
  ],
  example: 'Paparan dan status penyakit dapat ditampilkan sebagai tabel 2×2. Bandingkan proporsi outcome pada tiap status paparan, sertakan ukuran asosiasi dan interval, lalu ingat bahwa umur atau faktor lain mungkin menjelaskan sebagian pola.',
  quiz: { question: 'Apa batas utama dari hasil analisis bivariat?', options: ['Belum mengendalikan faktor lain dan tidak membuktikan kausalitas', 'Tidak dapat menampilkan distribusi', 'Selalu menghasilkan nilai-p nol'], answer: 'Belum mengendalikan faktor lain dan tidak membuktikan kausalitas', explanation: 'Dua variabel dapat berasosiasi karena perancu, seleksi, atau kebetulan.' },
  glossary: [['Asosiasi', 'Pola keterkaitan statistik antara dua variabel.'], ['Perancu', 'Faktor yang terkait dengan paparan dan outcome serta dapat mengaburkan hubungan yang diteliti.']],
  takeaways: ['Pilih analisis sesuai tipe kedua variabel dan asumsi.', 'Tampilkan ukuran efek serta ketidakpastian, bukan nilai-p saja.', 'Asosiasi bivariat tidak membuktikan sebab-akibat.'],
})
