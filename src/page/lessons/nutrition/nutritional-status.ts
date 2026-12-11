import type { CoreLesson } from '../lessonTypes'

const lesson: CoreLesson = {
    topic: 'Nutritional Status',
    title: 'Status Gizi dan Cara Menilainya',
    englishTitle: 'Nutritional Status',
    introduction:
      'Status gizi menggambarkan keadaan tubuh yang terbentuk dari hubungan antara asupan zat gizi, kebutuhan, penyerapan, penggunaan, kesehatan, dan lingkungan. Penilaian status gizi menggabungkan beberapa jenis informasi; satu angka atau satu tanda fisik saja biasanya tidak cukup untuk memberi gambaran menyeluruh.',
    objectives: [
      'Menjelaskan arti status gizi dan mengapa penilaiannya menggunakan beberapa sumber informasi.',
      'Mengenali komponen antropometri, biokimia, klinis, dan riwayat asupan.',
      'Memahami kegunaan sekaligus keterbatasan indikator seperti indeks massa tubuh.',
    ],
    analogy:
      'Menilai status gizi seperti memeriksa kesehatan sebuah kebun. Tinggi tanaman saja tidak menjelaskan apakah tanahnya subur, akarnya sehat, airnya cukup, atau ada hama. Kita perlu melihat beberapa petunjuk bersama: pertumbuhan, kondisi tanah, daun, air, dan riwayat perawatannya. Pada manusia, indikator tubuh juga perlu dibaca bersama riwayat makan dan kesehatan, bukan sebagai label tunggal.',
    sections: [
      {
        title: 'Empat kelompok informasi yang saling melengkapi',
        paragraphs: [
          'Pendekatan ABCD sering digunakan sebagai kerangka pengantar. Antropometri (A) mencakup ukuran tubuh seperti berat, tinggi, lingkar tubuh, dan pola pertumbuhan. Biokimia (B) mencakup pemeriksaan laboratorium tertentu. Klinis (C) mencakup riwayat kesehatan dan tanda fisik. Dietary (D) mencakup pola konsumsi, akses pangan, dan faktor yang memengaruhi asupan.',
          'Setiap kelompok memiliki kelebihan dan keterbatasan. Hasil laboratorium dapat dipengaruhi peradangan atau penyakit; ukuran tubuh dipengaruhi cairan dan komposisi tubuh; tanda fisik bisa muncul terlambat atau memiliki banyak penyebab. Karena itu, interpretasi perlu mempertimbangkan keseluruhan konteks.',
        ],
      },
      {
        title: 'Antropometri dan indeks massa tubuh',
        paragraphs: [
          'Indeks massa tubuh (IMT) dihitung dari berat dalam kilogram dibagi kuadrat tinggi dalam meter. IMT berguna sebagai alat skrining populasi atau bagian awal penilaian, tetapi tidak mengukur lemak tubuh secara langsung, tidak menunjukkan distribusi lemak, dan dapat menyesatkan untuk individu tertentu.',
          'Interpretasi IMT perlu memperhatikan usia, tahap pertumbuhan, kehamilan, komposisi tubuh, kondisi kesehatan, dan populasi yang dinilai. Pada anak dan remaja, interpretasi menggunakan rujukan pertumbuhan sesuai usia dan jenis kelamin, bukan batas dewasa secara langsung. Tren pertumbuhan dari waktu ke waktu sering lebih informatif daripada satu pengukuran.',
        ],
      },
      {
        title: 'Skrining bukan diagnosis',
        paragraphs: [
          'Skrining bertujuan menemukan orang yang mungkin memerlukan penilaian lebih lanjut. Hasil skrining yang menunjukkan risiko bukan diagnosis dan tidak seharusnya menjadi dasar untuk memberi stigma. Penilaian klinis yang lebih lengkap dapat memerlukan wawancara, pemeriksaan, laboratorium, serta pertimbangan tenaga kesehatan.',
          'Perubahan berat badan yang tidak direncanakan, kesulitan makan, gangguan menelan, luka yang sulit sembuh, atau tanda lain dapat menjadi alasan untuk mencari nasihat profesional, terutama bila disertai gejala atau penyakit. Tidak ada satu daftar gejala yang dapat menggantikan evaluasi individual.',
        ],
      },
      {
        title: 'Membaca hasil secara bertanggung jawab',
        paragraphs: [
          'Catat kapan dan bagaimana pengukuran dilakukan, alat yang dipakai, kondisi hidrasi, serta faktor yang relevan. Untuk membandingkan hasil, gunakan metode yang konsisten dan rujukan yang sesuai. Pada penelitian, cara pengukuran dan definisi kategori harus dijelaskan agar hasil dapat ditafsirkan dan dibandingkan dengan benar.',
          'Status gizi bukan nilai tentang kedisiplinan atau harga diri seseorang. Faktor kesehatan, akses makanan, obat-obatan, kondisi sosial, dan lingkungan ikut membentuk hasil. Komunikasi yang berempati membantu orang memahami data tanpa menyalahkan tubuhnya.',
        ],
      },
    ],
    example:
      'Dua orang memiliki IMT yang sama, tetapi usia, komposisi tubuh, riwayat perubahan berat, hasil laboratorium, pola makan, dan kondisi kesehatannya dapat berbeda. Karena itu, angka IMT yang sama tidak otomatis berarti status gizi atau kebutuhan mereka sama.',
    takeaways: [
      'Status gizi mencakup lebih dari berat dan tinggi badan.',
      'Antropometri, biokimia, klinis, dan riwayat asupan perlu dipertimbangkan bersama.',
      'IMT dapat membantu skrining, tetapi memiliki keterbatasan dan bukan diagnosis individual.',
    ],
  }

export default lesson
