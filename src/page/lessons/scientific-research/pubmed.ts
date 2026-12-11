import { createStudyLesson } from '../createStudyLesson'

export default createStudyLesson({
  topic: 'Penelusuran PubMed',
  englishTitle: 'PubMed Research',
  introduction: 'PubMed adalah sumber pencarian literatur biomedis yang memuat sitasi dan tautan ke artikel atau sumber teks lengkap. Pencarian efektif memadukan istilah bebas dengan Medical Subject Headings (MeSH), memeriksa pemetaan otomatis, dan memvalidasi relevansi hasil.',
  objectives: ['Menyusun pencarian PubMed dari kata kunci dan MeSH.', 'Memahami fungsi filter dan riwayat pencarian.', 'Mengelola sitasi dan memeriksa akses artikel.'],
  analogy: 'PubMed seperti katalog perpustakaan dengan dua pintu: kata yang dipakai penulis dan label topik baku yang ditempel pengindeks. Mencoba keduanya membantu menemukan koleksi yang lebih lengkap.',
  map: ['Identifikasi konsep', 'Coba istilah bebas dan MeSH', 'Periksa query dan filter', 'Simpan serta kelola hasil'],
  formula: `("Diet"[MeSH Terms] OR nutrition[Title/Abstract])
AND ("Aged"[MeSH Terms] OR older adult*[Title/Abstract])`,
  sections: [
    ['Gunakan MeSH dan istilah bebas', 'MeSH mengelompokkan konsep dengan istilah baku; kata judul/abstrak menangkap istilah baru, variasi, dan artikel yang belum terindeks penuh. Gabungan keduanya sering berguna.', 'Periksa halaman MeSH Database untuk istilah utama, subheading, dan istilah lebih luas/sempit. Pastikan tag pencarian sesuai kebutuhan dan tidak menghilangkan artikel yang relevan.'],
    ['Pahami query dan filter', 'PubMed dapat memetakan kata secara otomatis. Periksa Search Details untuk melihat bagaimana sistem menerjemahkan query. Gunakan filter tanggal, tipe artikel, atau populasi hanya jika sesuai pertanyaan.', 'Filter yang terlalu sempit bisa melewatkan bukti. Catat filter dan tanggal pencarian, karena indeks serta jumlah hasil dapat berubah. Gunakan tanda kutip dan field tag secara sadar.'],
    ['Simpan dan verifikasi sitasi', 'Gunakan Clipboard, My NCBI, atau pengelola referensi untuk menyimpan hasil dan menghindari kehilangan query. Periksa judul, penulis, jurnal, tahun, DOI, serta versi artikel.', 'PubMed menampilkan sitasi dan abstrak, tetapi akses teks lengkap dapat bergantung pada penerbit atau repositori. Baca artikel sumber sebelum mengutip detail hasil.'],
  ],
  example: 'Mulai dari MeSH “Aged” dan “Diet”, lalu tambahkan kata bebas seperti older adults dan nutrition pada judul/abstrak. Tinjau Search Details dan pastikan artikel relevan yang diketahui masuk dalam hasil.',
  quiz: { question: 'Mengapa istilah bebas berguna bersama MeSH?', options: ['Untuk menangkap istilah baru atau artikel yang belum terindeks dengan MeSH', 'Agar query tidak perlu diuji', 'Karena MeSH hanya berisi nama penulis'], answer: 'Untuk menangkap istilah baru atau artikel yang belum terindeks dengan MeSH', explanation: 'Indeks MeSH dan istilah yang digunakan penulis saling melengkapi.' },
  glossary: [['MeSH', 'Kosakata subjek terkontrol yang digunakan untuk mengindeks literatur biomedis di MEDLINE/PubMed.'], ['Search Details', 'Tampilan yang membantu memeriksa penerjemahan query oleh PubMed.']],
  takeaways: ['Gabungkan istilah MeSH dan istilah bebas.', 'Tinjau penerjemahan query serta dampak filter.', 'Simpan strategi dan verifikasi artikel sumber sebelum mengutip.'],
})
