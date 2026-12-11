import type { StudyLesson } from '../lessonTypes'

const lesson: StudyLesson = {
    topic: 'Analisis Multivariabel',
    englishTitle: 'Multivariable Analysis',
    introduction:
      'Analisis multivariabel memodelkan satu outcome dengan beberapa prediktor sekaligus. Tujuannya dapat berupa penyesuaian perancu, peningkatan prediksi, atau pemahaman hubungan bersyarat. Istilah ini berbeda dari analisis multivariat yang secara teknis sering merujuk pada beberapa outcome yang dianalisis bersama.',
    objectives: [
      'Memahami arti model dengan beberapa prediktor.',
      'Menafsirkan koefisien teradjust sesuai model.',
      'Mengenali risiko overfitting, kolinearitas, dan penyesuaian yang keliru.',
    ],
    analogy:
      'Menilai nilai ujian dari jam belajar sambil mempertimbangkan pengetahuan awal seperti melihat beberapa pengatur suara sekaligus. Model mencoba memisahkan hubungan tiap prediktor dengan hasil, tetapi hasilnya bergantung pada variabel yang diukur dan cara model disusun.',
    map: ['Tentukan tujuan estimasi', 'Pilih prediktor dengan alasan', 'Bangun dan periksa model', 'Tafsirkan koefisien teradjust'],
    sections: [
      {
        title: 'Apa arti “teradjust”?',
        paragraphs: [
          'Koefisien teradjust menggambarkan hubungan suatu prediktor dengan outcome setelah mengondisikan prediktor lain yang dimasukkan ke model. Ini adalah hubungan bersyarat pada spesifikasi model, bukan otomatis efek kausal.',
          'Interpretasi kausal membutuhkan asumsi, pengukuran perancu yang memadai, urutan waktu, dan rancangan yang sesuai. Menambah banyak variabel tidak menjamin bias berkurang.',
        ],
      },
      {
        title: 'Pilih variabel secara substantif',
        paragraphs: [
          'Pemilihan prediktor sebaiknya mengikuti pertanyaan dan pengetahuan bidang. Variabel mediator atau collider yang disesuaikan tanpa pertimbangan dapat mengubah estimasi atau membuka bias. Hindari memilih variabel hanya berdasarkan p-value pada analisis awal.',
          'Bedakan tujuan penjelasan dan prediksi. Model prediksi dapat menekankan kinerja pada data baru; model estimasi efek memerlukan strategi pengendalian perancu yang direncanakan.',
        ],
      },
      {
        title: 'Kecukupan data dan diagnostik',
        paragraphs: [
          'Terlalu banyak parameter dibanding informasi data dapat menyebabkan overfitting dan estimasi tidak stabil. Kolinearitas membuat koefisien sulit dipisahkan; data hilang, bentuk hubungan yang salah, dan observasi berpengaruh juga perlu diperiksa.',
          'Laporkan variabel yang dimasukkan dan alasan, jumlah sampel/kejadian, penanganan data hilang, pemeriksaan model, serta validasi bila tujuan prediksi. Transparansi memungkinkan pembaca menilai hasil.',
        ],
      },
    ],
    example:
      'Model hubungan aktivitas fisik dengan tekanan darah dapat memasukkan usia dan faktor lain yang telah ditentukan sebelumnya. Koefisien aktivitas menggambarkan asosiasi bersyarat pada variabel dalam model; belum tentu merupakan efek kausal karena perancu yang tidak diukur masih mungkin ada.',
    takeaways: [
      'Multivariabel berarti satu outcome dianalisis dengan beberapa prediktor.',
      'Koefisien teradjust bergantung pada variabel dan bentuk model.',
      'Pemilihan kovariat, ukuran data, kolinearitas, dan diagnostik harus direncanakan.',
    ],
    quiz: {
      question: 'Apa arti koefisien teradjust dalam model multivariabel?',
      options: ['Asosiasi bersyarat pada prediktor lain yang ada dalam model', 'Bukti otomatis bahwa prediktor menyebabkan outcome', 'Nilai yang tidak dipengaruhi spesifikasi model'],
      answer: 'Asosiasi bersyarat pada prediktor lain yang ada dalam model',
      explanation: 'Koefisien teradjust ditafsirkan sesuai prediktor yang dimasukkan dan asumsi model; ia tidak otomatis membuktikan kausalitas.',
    },
    glossary: [
      { term: 'Multivariabel', definition: 'Analisis satu outcome dengan beberapa variabel prediktor.' },
      { term: 'Multivariat', definition: 'Istilah yang sering digunakan untuk analisis beberapa outcome secara bersama.' },
    ],
  }

export default lesson
