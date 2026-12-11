import type { StudyLesson } from '../lessonTypes'

const lesson: StudyLesson = {
  topic: 'Uji-t (PROC TTEST)',
  englishTitle: 'PROC TTEST',
  introduction:
    'PROC TTEST menjalankan uji-t untuk membandingkan mean numerik. SAS mendukung perbandingan satu sampel, dua kelompok independen, dan data berpasangan. Pilih bentuk yang sesuai dengan rancangan, lalu laporkan selisih mean dan interval kepercayaan.',
  objectives: [
    'Membedakan uji satu sampel, kelompok independen, dan berpasangan.',
    'Menentukan peran CLASS, VAR, dan PAIRED.',
    'Membaca hasil bersama pemeriksaan asumsi dan ukuran efek.',
  ],
  analogy:
    'PROC TTEST seperti menilai apakah jarak dua titik tengah cukup besar dibandingkan variasi nilai di sekitar masing-masing titik. Untuk pengukuran sebelum-sesudah, setiap orang menjadi pasangannya sendiri.',
  map: ['Tentukan desain kelompok', 'Pilih pernyataan SAS', 'Periksa distribusi dan varians', 'Tafsirkan selisih dan interval'],
  formula: `/* Dua kelompok independen */
proc ttest data=work.data;
  class kelompok;
  var skor;
run;

/* Data berpasangan */
proc ttest data=work.data;
  paired sebelum*sesudah;
run;`,
  sections: [
    {
      title: 'Pilih bentuk uji yang tepat',
      paragraphs: [
        'Untuk dua kelompok independen, CLASS menyatakan kelompok dan VAR menyatakan variabel numerik. Untuk data berpasangan, PAIRED menyatakan variabel pengukuran yang terhubung, seperti sebelum dan sesudah pada peserta yang sama.',
        'Jangan memakai pendekatan independen untuk dua pengukuran orang yang sama. Pada desain berpasangan, informasi utama adalah selisih dalam tiap pasangan.',
      ],
    },
    {
      title: 'Memahami output dan asumsi',
      paragraphs: [
        'Output umumnya menyajikan statistik deskriptif, selisih mean, interval kepercayaan, dan uji terkait. PROC TTEST juga menampilkan pengujian varians untuk membandingkan pendekatan varians sama dan tidak sama; uji Welch sering menjadi pilihan yang wajar ketika varians kelompok tidak dapat diasumsikan sama.',
        'Independensi antarunit, bentuk distribusi yang memadai terutama untuk sampel kecil, pencilan, dan struktur pasangan perlu diperiksa. Untuk data sangat miring atau ordinal, pertimbangkan apakah uji-t menjawab pertanyaan yang tepat.',
      ],
    },
    {
      title: 'Tafsirkan besar perbedaan',
      paragraphs: [
        'Nilai-p bukan ukuran besar efek. Periksa selisih mean, satuan, interval kepercayaan, ukuran kelompok, dan relevansi praktis. Jelaskan arah selisih berdasarkan urutan kelompok atau pasangan.',
        'Jika beberapa perbandingan dilakukan, tetapkan perbandingan utama dan pertimbangkan pengendalian pengujian berganda. Jangan memilih baris output hanya karena hasilnya signifikan.',
      ],
    },
  ],
  example:
    'Untuk menguji perubahan skor kelelahan sebelum dan sesudah pelatihan pada peserta yang sama, gunakan PAIRED. Laporkan mean tiap waktu, mean selisih, interval kepercayaan, dan jumlah pasangan dengan data lengkap.',
  takeaways: [
    'CLASS/VAR umum untuk dua kelompok independen; PAIRED untuk pengukuran terhubung.',
    'Pemeriksaan distribusi, pencilan, independensi, dan varians mendahului interpretasi.',
    'Laporkan selisih mean dan interval, bukan nilai-p saja.',
  ],
  quiz: {
    question: 'Untuk data tekanan darah sebelum dan sesudah pada pasien yang sama, pernyataan SAS yang sesuai adalah...',
    options: ['PAIRED', 'CLASS untuk dua kelompok independen', 'TABLES'],
    answer: 'PAIRED',
    explanation: 'Dua pengukuran berasal dari orang yang sama dan membentuk pasangan.',
  },
  glossary: [
    { term: 'PROC TTEST', definition: 'Prosedur SAS untuk uji-t pada satu sampel, dua kelompok, atau data berpasangan.' },
    { term: 'Welch t-test', definition: 'Uji dua mean independen yang tidak mensyaratkan varians populasi sama.' },
  ],
}

export default lesson
