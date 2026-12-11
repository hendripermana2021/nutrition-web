import { createStudyLesson } from '../createStudyLesson'

export default createStudyLesson({
  topic: 'Penulisan Tesis',
  englishTitle: 'Thesis Writing',
  introduction: 'Penulisan tesis menyajikan keseluruhan proses penelitian sebagai argumen yang dapat dinilai dan direplikasi. Struktur, konsistensi istilah, sitasi, tabel, etika, dan kepatuhan terhadap pedoman institusi sama pentingnya dengan kejelasan narasi.',
  objectives: ['Menyusun naskah dengan alur logis dan konsisten.', 'Menautkan setiap klaim pada data atau sumber.', 'Melakukan pemeriksaan akhir format, etika, dan kelengkapan.'],
  analogy: 'Tesis seperti bangunan yang diperiksa dari fondasi sampai atap: pertanyaan adalah fondasi, metode rangka, hasil dinding, dan kesimpulan atap. Bagian yang tidak selaras dapat membuat seluruh bangunan goyah.',
  map: ['Susun outline dan argumen', 'Tulis tiap bagian sesuai fungsinya', 'Periksa konsistensi dan sumber', 'Validasi format, etika, dan finalisasi'],
  sections: [
    ['Rancang alur sebelum menulis', 'Buat outline bab dan pesan utama tiap bagian. Pastikan pendahuluan mengarah ke tujuan, metode menjawabnya, hasil menyajikan bukti, dan diskusi menafsirkannya.', 'Menulis bertahap dengan umpan balik pembimbing membantu menemukan celah lebih awal. Sisihkan waktu untuk revisi substantif, bukan hanya perapian bahasa.'],
    ['Jaga bukti dan integritas', 'Dukung klaim dengan sumber atau hasil yang tepat, kelola sitasi secara konsisten, dan bedakan parafrasa dari kutipan langsung.', 'Lindungi kerahasiaan peserta dan ikuti ketentuan persetujuan, penulis, konflik kepentingan, serta penggunaan data. Jangan merekayasa atau menghilangkan hasil yang tidak sesuai dugaan.'],
    ['Lakukan audit final', 'Periksa konsistensi angka di teks, tabel, abstrak, lampiran, definisi variabel, singkatan, judul, daftar pustaka, serta pedoman format institusi.', 'Pastikan dokumen dapat dibuka, tabel terbaca, lampiran lengkap, dan versi final disetujui pembimbing. Gunakan checklist penyerahan resmi.'],
  ],
  example: 'Sebelum final, pilih satu estimasi utama dan telusuri dari definisi outcome pada metode, kode analisis, tabel hasil, narasi, hingga kesimpulan. Angka dan istilah harus konsisten pada seluruh bagian.',
  quiz: { question: 'Apa yang paling penting dalam pemeriksaan konsistensi akhir?', options: ['Menelusuri keselarasan tujuan, metode, angka hasil, dan kesimpulan', 'Hanya memeriksa jenis huruf', 'Menghapus hasil yang tidak sesuai hipotesis'], answer: 'Menelusuri keselarasan tujuan, metode, angka hasil, dan kesimpulan', explanation: 'Konsistensi ilmiah adalah inti naskah; format juga perlu tetapi tidak menggantikan pemeriksaan substansi.' },
  glossary: [['Integritas akademik', 'Kejujuran, transparansi, atribusi sumber, dan tanggung jawab dalam penelitian serta penulisan.'], ['Lampiran', 'Materi pendukung seperti instrumen, tabel tambahan, atau rincian metode.']],
  takeaways: ['Pastikan alur pertanyaan hingga kesimpulan tetap selaras.', 'Jaga atribusi sumber, privasi, dan kejujuran hasil.', 'Audit angka, istilah, format, dan kelengkapan sebelum menyerahkan.'],
})
