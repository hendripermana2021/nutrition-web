import type { StudyLesson } from '../lessonTypes'

const lesson: StudyLesson = {
  topic: 'Memeriksa Struktur (PROC CONTENTS)',
  englishTitle: 'PROC CONTENTS',
  introduction:
    'PROC CONTENTS menampilkan metadata dataset SAS, seperti daftar variabel, tipe, panjang, format, label, dan jumlah observasi. Prosedur ini sering menjadi pemeriksaan awal sebelum analisis atau setelah impor dan transformasi.',
  objectives: [
    'Menjalankan PROC CONTENTS pada dataset.',
    'Membaca atribut variabel dan informasi dataset.',
    'Menggunakan metadata untuk menemukan potensi masalah.',
  ],
  analogy:
    'PROC CONTENTS seperti daftar isi dan kartu katalog sebuah buku: ia memberi tahu bagian apa yang tersedia dan bagaimana setiap bagian diberi label, tetapi tidak menggantikan membaca data itu sendiri.',
  map: ['Pilih dataset', 'Tampilkan metadata', 'Periksa variabel dan atribut', 'Tindak lanjuti anomali'],
  formula: `proc contents data=work.survei varnum;
run;`,
  sections: [
    {
      title: 'Informasi yang disediakan',
      paragraphs: [
        'Hasil dapat mencakup nama dataset, engine/library, jumlah observasi dan variabel, tanggal pembuatan, serta atribut tiap variabel. Opsi VARNUM menampilkan variabel mengikuti urutan penyimpanannya, yang membantu membandingkan dengan spesifikasi sumber.',
        'Format mengatur tampilan nilai; label memberi deskripsi; tipe dan panjang memberi petunjuk tentang representasi data. Atribut tersebut tidak selalu menjelaskan definisi ilmiah variabel, jadi kamus data tetap diperlukan.',
      ],
    },
    {
      title: 'Cari anomali metadata',
      paragraphs: [
        'Periksa apakah variabel penting hilang, nama terpotong atau berubah, tipe numerik/karakter masuk akal, panjang cukup, dan format tanggal sesuai. Variabel numerik dengan format karakter yang tidak diharapkan dapat menandakan impor atau transformasi yang salah.',
        'Jumlah observasi memberi pemeriksaan awal terhadap proses filter atau penggabungan, tetapi bukan validasi penuh. Data duplikat, nilai tidak mungkin, atau kesalahan isi tidak selalu terlihat dari metadata.',
      ],
    },
    {
      title: 'Gabungkan metadata dan pemeriksaan nilai',
      paragraphs: [
        'Gunakan PROC CONTENTS bersama PROC PRINT untuk melihat baris dan PROC FREQ/MEANS untuk memeriksa distribusi. Metadata menjawab “bagaimana data disimpan?”, sedangkan prosedur lain membantu menjawab “nilai apa yang ada?”.',
        'Simpan atau dokumentasikan metadata yang penting ketika dataset berubah antarversi. Perubahan tipe atau nama variabel dapat memengaruhi kode hilir tanpa menimbulkan kesalahan yang jelas.',
      ],
    },
  ],
  example:
    'Setelah impor, PROC CONTENTS menunjukkan tanggal_kunjungan bertipe karakter. Ini menandakan tanggal belum siap dipakai sebagai tanggal SAS; periksa pola teks dan lakukan konversi yang eksplisit sebelum menghitung durasi.',
  takeaways: [
    'PROC CONTENTS memberi ringkasan struktur dan atribut dataset.',
    'Periksa jumlah observasi, daftar variabel, tipe, panjang, format, dan label.',
    'Metadata perlu dilengkapi pemeriksaan nilai aktual.',
  ],
  quiz: {
    question: 'Informasi mana yang terutama ditampilkan PROC CONTENTS?',
    options: ['Metadata dan atribut dataset/variabel', 'Uji kausalitas otomatis', 'Grafik tren waktu'],
    answer: 'Metadata dan atribut dataset/variabel',
    explanation: 'PROC CONTENTS merangkum struktur dataset, bukan menjalankan analisis kausal atau membuat grafik.',
  },
  glossary: [
    { term: 'Format', definition: 'Aturan tampilan nilai; tidak selalu mengubah nilai yang disimpan.' },
    { term: 'Label variabel', definition: 'Deskripsi teks untuk membantu menjelaskan isi suatu variabel.' },
  ],
}

export default lesson
