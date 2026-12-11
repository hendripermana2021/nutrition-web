import { createStudyLesson } from '../createStudyLesson'

export default createStudyLesson({
  topic: 'Struktur Artikel Ilmiah',
  englishTitle: 'Scientific Paper Structure',
  introduction: 'Artikel ilmiah menyajikan alasan, metode, hasil, dan makna penelitian secara teratur. Struktur IMRaD (Introduction, Methods, Results, Discussion) membantu pembaca mengikuti alur dari masalah menuju kesimpulan; pedoman jurnal dan desain studi dapat menambahkan bagian khusus.',
  objectives: ['Menjelaskan fungsi bagian utama artikel.', 'Menjaga konsistensi antara tujuan, metode, hasil, dan kesimpulan.', 'Menggunakan panduan pelaporan sesuai desain.'],
  analogy: 'Artikel ilmiah seperti cerita investigasi: pendahuluan menjelaskan misterinya, metode menerangkan cara penyelidikan, hasil memaparkan bukti, dan diskusi menafsirkan apa artinya.',
  map: ['Tentukan pesan dan audiens', 'Susun IMRaD', 'Cocokkan klaim dengan bukti', 'Ikuti pedoman jurnal dan pelaporan'],
  sections: [
    ['Pendahuluan dan metode', 'Pendahuluan membangun konteks, menunjukkan gap, dan menyatakan tujuan. Metode menjelaskan desain, peserta, pengukuran, analisis, dan etika secara cukup rinci untuk dinilai atau direplikasi.', 'Informasi metode harus sesuai dengan apa yang benar-benar dilakukan. Jangan menambahkan prosedur yang tidak dijalankan atau menyembunyikan perubahan dari rencana awal.'],
    ['Hasil dan diskusi', 'Hasil menyajikan alur peserta, karakteristik, temuan utama, dan hasil tambahan secara jelas. Tabel/gambar mendukung teks tetapi tidak menggantikannya.', 'Diskusi merangkum temuan utama, membandingkan dengan bukti terdahulu, menjelaskan kemungkinan makna, kekuatan, keterbatasan, dan implikasi tanpa klaim melampaui desain.'],
    ['Konsistensi serta panduan pelaporan', 'Pastikan pertanyaan, metode, hasil, dan kesimpulan selaras. Kesimpulan menjawab tujuan berdasarkan hasil yang tersedia.', 'Gunakan panduan seperti CONSORT, STROBE, atau PRISMA sesuai desain/jenis tinjauan, serta ikuti instruksi jurnal dan standar etik. Checklist membantu kelengkapan, bukan pengganti mutu penelitian.'],
  ],
  example: 'Jika tujuan menyatakan estimasi prevalensi, hasil perlu menyajikan pembilang, penyebut, periode, dan ketidakpastian yang relevan. Kesimpulan tidak seharusnya menyebut penyebab jika desain hanya mengukur kondisi pada satu waktu.',
  quiz: { question: 'Bagian yang menjelaskan cara peserta dipilih dan analisis dilakukan adalah...', options: ['Metode', 'Diskusi', 'Ucapan terima kasih'], answer: 'Metode', explanation: 'Metode menerangkan desain dan prosedur penelitian secara transparan.' },
  glossary: [['IMRaD', 'Struktur artikel: Introduction, Methods, Results, and Discussion.'], ['Panduan pelaporan', 'Daftar rekomendasi untuk melaporkan studi menurut desain, misalnya CONSORT atau STROBE.']],
  takeaways: ['IMRaD memberi alur umum yang mudah diikuti.', 'Metode dan hasil harus sesuai dengan apa yang benar-benar dilakukan.', 'Pilih pedoman pelaporan sesuai desain penelitian.'],
})
