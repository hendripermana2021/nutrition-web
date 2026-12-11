import type { StudyLesson } from '../lessonTypes'

const lesson: StudyLesson = {
  topic: 'ANOVA / GLM (PROC GLM)',
  englishTitle: 'PROC GLM',
  introduction:
    'PROC GLM dapat digunakan untuk model linear umum, termasuk ANOVA dan regresi dengan outcome numerik. Untuk ANOVA, prosedur menguji perbedaan mean menurut faktor kategorik. Uji keseluruhan yang signifikan belum menunjukkan pasangan mana yang berbeda.',
  objectives: [
    'Menjelaskan kegunaan PROC GLM untuk membandingkan mean.',
    'Menggunakan MODEL dan CLASS secara konseptual.',
    'Membedakan uji keseluruhan dan perbandingan lanjutan.',
  ],
  analogy:
    'ANOVA seperti membandingkan beberapa kelas: kita terlebih dahulu memeriksa apakah rata-rata kelas secara keseluruhan tampak berbeda, lalu melakukan perbandingan terencana untuk mengetahui kelompok mana yang berkontribusi pada perbedaan.',
  map: ['Tentukan outcome numerik', 'Nyatakan faktor pada CLASS', 'Tentukan model', 'Periksa residual dan kontras'],
  formula: `proc glm data=work.data;
  class kelompok;
  model skor = kelompok;
  means kelompok / tukey;
run;
quit;`,
  sections: [
    {
      title: 'Menyusun model',
      paragraphs: [
        'CLASS menyatakan faktor kategorik; MODEL menyatakan outcome di kiri tanda sama dengan dan faktor/prediktor di kanan. PROC GLM dapat memperluas model dengan beberapa faktor, interaksi, atau kovariat sesuai rancangan.',
        'Tentukan efek dan perbandingan yang ingin diuji sebelum menganalisis. Pengodean faktor, kategori acuan, serta jumlah observasi tiap kelompok memengaruhi output dan interpretasi.',
      ],
    },
    {
      title: 'Uji keseluruhan dan perbandingan',
      paragraphs: [
        'Uji F keseluruhan menguji apakah semua mean kelompok sama dalam konteks model. Jika ada bukti perbedaan, perbandingan pasangan atau kontras terencana diperlukan untuk menjawab perbedaan spesifik.',
        'Koreksi seperti Tukey dapat mengendalikan kesalahan keluarga untuk perbandingan tertentu. Pilih metode sesuai pertanyaan dan desain, bukan hanya berdasarkan tabel output yang tersedia.',
      ],
    },
    {
      title: 'Asumsi dan pemeriksaan',
      paragraphs: [
        'Periksa independensi, pola residual, keseragaman varians, pencilan, dan kecocokan bentuk model. Untuk rancangan dengan pengukuran berulang atau struktur klaster, model GLM sederhana mungkin tidak cukup.',
        'Sajikan mean per kelompok, jumlah pengamatan, ukuran efek, interval kepercayaan, dan metode perbandingan. Signifikansi statistik tidak otomatis menunjukkan arti klinis.',
      ],
    },
  ],
  example:
    'Skor tidur dibandingkan pada tiga kelompok jadwal kerja. MODEL menguji perbedaan mean global; bila ada sinyal, perbandingan lanjutan yang sesuai membantu mengetahui jadwal mana berbeda. Periksa juga apakah variasi dan desain memenuhi asumsi.',
  takeaways: [
    'PROC GLM dapat menjalankan ANOVA dan beberapa model linear untuk outcome numerik.',
    'Uji F global hanya menyatakan setidaknya satu perbedaan, bukan semua pasangan.',
    'Rencana kontras dan diagnostik residual penting untuk interpretasi.',
  ],
  quiz: {
    question: 'Jika uji F ANOVA signifikan, apa kesimpulan paling aman?',
    options: ['Setidaknya ada perbedaan mean yang perlu ditelusuri', 'Semua kelompok pasti berbeda satu sama lain', 'Asumsi model pasti terpenuhi'],
    answer: 'Setidaknya ada perbedaan mean yang perlu ditelusuri',
    explanation: 'Uji global tidak mengidentifikasi pasangan spesifik atau membuktikan asumsi model.',
  },
  glossary: [
    { term: 'PROC GLM', definition: 'Prosedur SAS untuk model linear umum, termasuk ANOVA dan regresi.' },
    { term: 'Kontras', definition: 'Perbandingan terencana antara kombinasi mean dalam suatu model.' },
  ],
}

export default lesson
