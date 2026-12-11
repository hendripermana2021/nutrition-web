import type { StudyLesson } from '../lessonTypes'

const lesson: StudyLesson = {
    topic: 'Kovariat',
    englishTitle: 'Covariates',
    introduction:
      'Kovariat adalah variabel tambahan yang dimasukkan dalam deskripsi atau analisis bersama variabel utama. Kovariat dapat membantu menjelaskan variasi, meningkatkan presisi, atau mengendalikan perancu—tetapi tidak semua variabel tambahan harus disesuaikan. Pemilihannya perlu didasarkan pada pertanyaan dan pemahaman hubungan antarvariabel.',
    objectives: [
      'Menjelaskan apa yang dimaksud kovariat.',
      'Membedakan kovariat perancu dari mediator atau variabel yang tidak perlu disesuaikan.',
      'Memahami risiko penyesuaian berlebihan dan kualitas pengukuran kovariat.',
    ],
    analogy:
      'Saat membandingkan waktu lari dua kelompok, kondisi lintasan dapat menjadi informasi tambahan yang membantu menafsirkan hasil. Namun, jika kita “mengendalikan” sesuatu yang justru merupakan bagian dari cara latihan bekerja, kita bisa menghapus sebagian efek yang ingin diukur. Menambah informasi bukan berarti semua kolom harus dimasukkan ke model.',
    map: ['Tentukan estimasi yang dicari', 'Gambar hubungan variabel', 'Pilih kovariat beralasan', 'Periksa asumsi model'],
    sections: [
      {
        title: 'Kapan kovariat berguna?',
        paragraphs: [
          'Kovariat dapat digunakan untuk penyesuaian perancu, meningkatkan presisi, menangani desain stratifikasi, atau menggambarkan karakteristik peserta. Contoh potensial meliputi usia, tingkat pendidikan, atau kondisi kesehatan awal—tergantung pertanyaan dan hubungan kausal yang masuk akal.',
          'Kovariat yang dipilih tanpa alasan dapat membuat model sulit ditafsirkan, menurunkan presisi, atau menciptakan bias. Keputusan sebaiknya mengikuti protokol, pengetahuan bidang, dan diagram hubungan variabel bila relevan.',
        ],
      },
      {
        title: 'Perancu, mediator, dan collider',
        paragraphs: [
          'Perancu dapat menjadi penjelasan alternatif bagi hubungan paparan dan hasil. Mediator berada pada jalur yang meneruskan sebagian efek paparan ke hasil; menyesuaikannya dapat mengubah estimasi dari efek total menjadi efek langsung.',
          'Collider adalah variabel yang dipengaruhi oleh dua variabel lain. Mengondisikan atau menyesuaikan collider dapat membuka hubungan semu di antara penyebabnya. Karena itu, penyesuaian statistik memerlukan pemahaman kausal, bukan hanya daftar kovariat yang tersedia.',
        ],
      },
      {
        title: 'Pengukuran dan spesifikasi model',
        paragraphs: [
          'Kovariat yang diukur dengan buruk mungkin tidak mengendalikan perancu secara memadai. Tentukan waktu pengukuran, satuan, kategori, bentuk hubungan dengan outcome, dan penanganan nilai hilang.',
          'Jumlah kovariat perlu seimbang dengan ukuran sampel dan rancangan. Periksa kolinearitas, asumsi model, serta apakah hasil berubah dalam analisis sensitivitas yang masuk akal.',
        ],
      },
    ],
    example:
      'Dalam studi paparan polusi dan fungsi paru, usia mungkin perlu dipertimbangkan karena berkaitan dengan paparan pekerjaan dan fungsi paru. Namun, peneliti perlu menilai kapan usia diukur dan variabel lain apa yang berada pada jalur kausal sebelum memutuskan penyesuaian.',
    takeaways: [
      'Kovariat adalah variabel tambahan, tetapi perannya bergantung pada pertanyaan.',
      'Perancu berbeda dari mediator dan collider; penyesuaian yang keliru dapat menambah bias.',
      'Pilih kovariat dengan alasan substantif dan ukur secara memadai.',
    ],
    quiz: {
      question: 'Mengapa semua variabel yang tersedia tidak otomatis dimasukkan sebagai kovariat?',
      options: ['Karena penyesuaian yang tidak tepat dapat menambah bias atau mengubah efek yang diestimasi', 'Karena model tidak boleh memiliki variabel', 'Karena kovariat selalu tidak berguna'],
      answer: 'Karena penyesuaian yang tidak tepat dapat menambah bias atau mengubah efek yang diestimasi',
      explanation: 'Mediator, collider, atau variabel yang dipilih tanpa dasar dapat menimbulkan interpretasi keliru atau bias.',
    },
    glossary: [
      { term: 'Kovariat', definition: 'Variabel tambahan yang dipertimbangkan dalam analisis atau model bersama variabel utama.' },
      { term: 'Collider', definition: 'Variabel yang dipengaruhi oleh dua variabel lain; mengondisikannya dapat membuka asosiasi semu.' },
    ],
  }

export default lesson
