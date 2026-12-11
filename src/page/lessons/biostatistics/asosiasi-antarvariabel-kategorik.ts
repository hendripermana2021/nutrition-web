import type { StudyLesson } from '../lessonTypes'

const lesson: StudyLesson = {
    topic: 'Asosiasi Antarvariabel Kategorik',
    englishTitle: 'Association Between Categorical Variables',
    introduction:
      'Asosiasi antarvariabel kategorik dinilai dengan membandingkan distribusi frekuensi atau proporsi kategori. Tabel kontingensi membantu menyusun data, sedangkan uji statistik dan ukuran efek merangkum bukti serta besar asosiasi. Interpretasi bergantung pada desain dan penyebut yang digunakan.',
    objectives: [
      'Menyusun tabel kontingensi dan membaca persentase dengan penyebut yang tepat.',
      'Memilih uji dan ukuran asosiasi sesuai desain.',
      'Membedakan bukti asosiasi dari sebab-akibat.',
    ],
    analogy:
      'Tabel kontingensi seperti papan skor dengan baris dan kolom. Kita membandingkan apakah komposisi kategori berubah dari satu kelompok ke kelompok lain. Papan skor menunjukkan pola, tetapi belum menjelaskan mengapa pola itu muncul.',
    map: ['Tentukan kategori', 'Buat tabel silang', 'Pilih uji dan ukuran efek', 'Tafsirkan menurut desain'],
    sections: [
      {
        title: 'Membaca tabel silang',
        paragraphs: [
          'Setiap sel berisi hitungan untuk kombinasi kategori dua variabel. Persentase baris menjawab komposisi kategori outcome dalam tiap baris; persentase kolom menjawab komposisi baris dalam tiap kolom. Pilihan penyebut harus sesuai pertanyaan.',
          'Tampilkan hitungan bersama persentase agar pembaca melihat ukuran kelompok. Persentase tanpa jumlah dapat menyembunyikan sel kecil atau ketidakstabilan.',
        ],
      },
      {
        title: 'Pilih uji dan ukuran yang tepat',
        paragraphs: [
          'Uji chi-kuadrat sering digunakan untuk menilai independensi bila frekuensi harapan memadai. Uji Fisher dapat sesuai untuk tabel 2×2 dengan data jarang. Untuk kohort, selisih risiko atau rasio risiko mungkin dapat dihitung; studi kasus-kontrol lazim menggunakan odds ratio.',
          'Ukuran seperti phi atau Cramér’s V merangkum kekuatan asosiasi tabel, tetapi tidak menggantikan interpretasi substantif. Pilihan ukuran bergantung pada desain sampling dan tujuan.',
        ],
      },
      {
        title: 'Desain menentukan makna',
        paragraphs: [
          'Pada studi potong lintang, perbandingan menunjukkan prevalensi atau asosiasi pada periode yang diukur. Pada kohort, urutan waktu dan insidensi dapat dinilai; pada kasus-kontrol, pemilihan kasus dan kontrol memengaruhi ukuran yang dapat diperkirakan.',
          'Asosiasi dapat dipengaruhi perancu, bias seleksi, salah klasifikasi, atau pengelompokan. Uji statistik tidak memperbaiki desain yang tidak sesuai.',
        ],
      },
    ],
    example:
      'Tabel status vaksinasi (lengkap/tidak lengkap) menurut kejadian infeksi dapat disajikan dengan hitungan dan persentase pada setiap kelompok. Rasio atau selisih yang dihitung perlu sesuai apakah data berasal dari kohort, survei, atau kasus-kontrol.',
    takeaways: [
      'Tabel kontingensi merangkum kombinasi kategori dan perlu penyebut yang jelas.',
      'Uji chi-kuadrat atau Fisher dipilih sesuai ukuran sel dan asumsi.',
      'Ukuran efek dan desain menentukan interpretasi; asosiasi bukan otomatis sebab.',
    ],
    quiz: {
      question: 'Mengapa persentase pada tabel kategorik harus menyebutkan atau memperjelas penyebutnya?',
      options: ['Agar pembaca tahu kelompok dasar yang dibandingkan', 'Karena hitungan mentah tidak boleh dilaporkan', 'Agar otomatis membuktikan kausalitas'],
      answer: 'Agar pembaca tahu kelompok dasar yang dibandingkan',
      explanation: 'Persentase baris dan kolom menjawab pertanyaan berbeda; penyebut yang jelas mencegah salah baca.',
    },
    glossary: [
      { term: 'Tabel kontingensi', definition: 'Tabel yang menyajikan frekuensi kombinasi kategori dari beberapa variabel.' },
      { term: 'Cramér’s V', definition: 'Ukuran kekuatan asosiasi antara variabel kategorik dalam tabel kontingensi.' },
    ],
  }

export default lesson
