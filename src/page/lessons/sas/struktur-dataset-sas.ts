import type { StudyLesson } from '../lessonTypes'

const lesson: StudyLesson = {
  topic: 'Struktur Dataset SAS',
  englishTitle: 'SAS Dataset Structure',
  introduction:
    'Dataset SAS menyimpan data dalam observasi (baris) dan variabel (kolom). Selain nilai, variabel memiliki atribut seperti nama, tipe, panjang, format, dan label. Memahami atribut ini membantu memastikan data diinterpretasikan dengan benar.',
  objectives: [
    'Membedakan observasi dan variabel.',
    'Menjelaskan perbedaan nilai karakter dan numerik.',
    'Memeriksa nama, tipe, panjang, format, serta label variabel.',
  ],
  analogy:
    'Dataset seperti lemari arsip dengan laci. Setiap baris adalah satu map untuk satu unit data, setiap kolom adalah jenis informasi di dalam map, dan atribut variabel adalah label yang menjelaskan cara membaca isinya.',
  map: ['Tabel', 'Baris/observasi', 'Kolom/variabel', 'Atribut dan metadata'],
  sections: [
    {
      title: 'Observasi dan unit analisis',
      paragraphs: [
        'Satu observasi biasanya mewakili satu unit analisis, misalnya peserta, kunjungan, atau sampel laboratorium. Pastikan definisi ini konsisten: dataset longitudinal dapat memiliki beberapa baris untuk peserta yang sama.',
        'Jumlah baris tidak otomatis sama dengan jumlah orang unik. Gunakan pengenal yang sesuai untuk memeriksa duplikasi dan memahami apakah struktur data satu-baris-per-orang atau satu-baris-per-peristiwa.',
      ],
    },
    {
      title: 'Variabel, tipe, dan nilai hilang',
      paragraphs: [
        'Variabel numerik menyimpan angka yang dapat dipakai dalam operasi matematika. Variabel karakter menyimpan teks atau kode. Kode angka seperti 1=Ya dan 2=Tidak secara makna adalah kategori, bukan ukuran numerik; perlakukan sesuai definisinya.',
        'Nilai hilang numerik standar SAS biasanya ditampilkan sebagai titik, sedangkan nilai karakter yang hilang berupa string kosong. Kode khusus seperti 99 atau 999 bukan nilai hilang otomatis dan perlu didefinisikan menurut dokumentasi sumber.',
      ],
    },
    {
      title: 'Metadata membuat dataset dapat dipahami',
      paragraphs: [
        'Nama variabel sebaiknya singkat tetapi jelas. Label dapat memberikan deskripsi yang lebih panjang, sedangkan format mengatur tampilan nilai—misalnya tanggal atau kategori berlabel—tanpa selalu mengubah nilai yang disimpan.',
        'Periksa atribut dan beberapa observasi sebelum analisis. Ketidaksesuaian tipe, tanggal yang tersimpan sebagai teks, atau panjang karakter yang terlalu pendek dapat menyebabkan nilai terpotong atau terbaca salah.',
      ],
    },
  ],
  example:
    'Dataset dengan variabel id, usia, status_merokok, dan tanggal_kunjungan memiliki baris yang mungkin mewakili kunjungan, bukan individu. Variabel status_merokok berkode 0/1 tetap kategorik; label dan dokumentasi kode membantu mencegah tafsir keliru.',
  takeaways: [
    'Observasi mewakili unit yang dianalisis; pastikan unit tersebut jelas.',
    'Tipe variabel dan makna pengukuran tidak selalu sama—kode angka bisa kategorik.',
    'Metadata, label, dan pemeriksaan nilai membantu memahami dataset.',
  ],
  quiz: {
    question: 'Kolom dengan kode 0=Tidak dan 1=Ya sebaiknya dipahami sebagai...',
    options: ['Variabel kategorik meskipun disimpan dalam angka', 'Variabel kontinu dengan jarak bermakna', 'Nilai tanggal'],
    answer: 'Variabel kategorik meskipun disimpan dalam angka',
    explanation: 'Makna variabel ditentukan oleh definisi dan skala pengukuran, bukan hanya oleh bentuk angka yang tersimpan.',
  },
  glossary: [
    { term: 'Observasi', definition: 'Satu baris atau rekaman data untuk unit yang ditentukan.' },
    { term: 'Metadata', definition: 'Informasi tentang data, seperti nama, tipe, format, label, dan definisi variabel.' },
  ],
}

export default lesson
