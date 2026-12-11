import type { StudyLesson } from '../lessonTypes'

const lesson: StudyLesson = {
    topic: 'Epidemiologi Deskriptif',
    englishTitle: 'Descriptive Epidemiology',
    introduction:
      'Epidemiologi deskriptif menjawab pertanyaan “siapa yang terdampak, di mana, dan kapan?”. Dengan menyusun pola menurut orang, tempat, dan waktu, peneliti dapat mengenali kelompok yang perlu mendapat perhatian, memantau perubahan, dan membentuk hipotesis untuk penelitian lebih lanjut.',
    objectives: [
      'Menggunakan kerangka orang, tempat, dan waktu.',
      'Membedakan jumlah kasus dari ukuran yang memperhitungkan populasi.',
      'Memahami bagaimana deskripsi menghasilkan hipotesis, bukan kepastian sebab.',
    ],
    analogy:
      'Seperti melihat peta cuaca: satu titik menunjukkan lokasi, warna menunjukkan intensitas, dan rangkaian peta dari hari ke hari menunjukkan perubahan. Peta membantu melihat di mana pola terbentuk, tetapi kita masih perlu data tambahan untuk mengetahui penyebabnya.',
    map: ['Orang', 'Tempat', 'Waktu', 'Pola dan hipotesis'],
    sections: [
      {
        title: 'Orang: siapa yang terdampak?',
        paragraphs: [
          'Karakteristik orang dapat mencakup usia, jenis kelamin, pekerjaan, kondisi sosial, perilaku, riwayat kesehatan, atau paparan. Pengelompokan ini membantu menunjukkan apakah beban masalah berbeda antarkelompok. Kategori perlu didefinisikan secara jelas dan digunakan secara etis agar tidak memberi stigma.',
          'Contohnya, angka kasus menurut kelompok usia dapat mengarahkan layanan untuk memperhatikan kelompok tertentu. Namun, perbedaan dapat disebabkan oleh faktor lain seperti ukuran kelompok, akses pemeriksaan, atau cara pencatatan.',
        ],
      },
      {
        title: 'Tempat: di mana masalah terjadi?',
        paragraphs: [
          'Pola tempat dapat dilihat menurut negara, provinsi, desa, lingkungan, sekolah, atau tempat kerja. Peta kasus dapat menunjukkan klaster atau perubahan sebaran, tetapi peta harus mempertimbangkan jumlah penduduk, batas wilayah, mobilitas, dan kualitas pelaporan.',
          'Jumlah kasus yang lebih besar di kota berpenduduk padat belum tentu berarti risiko setiap warga kota lebih tinggi. Membandingkan wilayah biasanya memerlukan ukuran dengan penyebut populasi dan periode yang sebanding.',
        ],
      },
      {
        title: 'Waktu: kapan pola berubah?',
        paragraphs: [
          'Grafik menurut waktu dapat menunjukkan tren jangka panjang, pola musiman, perubahan mendadak, atau urutan kasus selama wabah. Sumbu waktu harus jelas—hari, minggu, bulan, atau tahun—dan perlu memperhatikan perubahan definisi kasus, sistem surveilans, serta keterlambatan pelaporan.',
          'Peningkatan laporan dapat mencerminkan peningkatan kejadian, tetapi juga dapat terjadi karena pemeriksaan lebih luas atau sistem pelaporan membaik. Karena itu, deskripsi waktu perlu ditafsirkan bersama konteks.',
        ],
      },
      {
        title: 'Dari pola menuju hipotesis',
        paragraphs: [
          'Deskripsi yang baik merangkum siapa, di mana, dan kapan, kemudian menghasilkan pertanyaan yang bisa diuji. Misalnya, kasus yang terkonsentrasi pada orang yang menghadiri acara tertentu dapat memunculkan dugaan adanya paparan bersama.',
          'Langkah berikutnya adalah mengumpulkan data yang dapat membandingkan orang dengan paparan berbeda. Deskripsi sendiri tidak memiliki kelompok pembanding yang cukup untuk membuktikan bahwa paparan tertentu menyebabkan hasil.',
        ],
      },
    ],
    example:
      'Sebuah grafik menunjukkan kasus asma meningkat pada bulan tertentu di satu kawasan. Tim menggambarkan usia pasien, lokasi rumah, dan waktu kunjungan. Pola ini dapat mengarahkan pemeriksaan terhadap musim, polusi, atau perubahan akses layanan, tetapi belum mengidentifikasi penyebabnya.',
    takeaways: [
      'Kerangka deskriptif utama adalah orang, tempat, dan waktu.',
      'Jumlah kasus perlu dibaca bersama ukuran populasi serta kelengkapan data.',
      'Pola deskriptif berguna untuk membentuk hipotesis, bukan menetapkan sebab.',
    ],
    quiz: {
      question: 'Pertanyaan mana yang paling sesuai dengan epidemiologi deskriptif?',
      options: ['Siapa yang terdampak dan kapan kasus meningkat?', 'Apakah paparan menyebabkan penyakit?', 'Apakah obat lebih efektif dibanding plasebo?'],
      answer: 'Siapa yang terdampak dan kapan kasus meningkat?',
      explanation: 'Epidemiologi deskriptif menggambarkan distribusi menurut orang, tempat, dan waktu. Pertanyaan sebab atau efek intervensi memerlukan analisis pembanding.',
    },
    glossary: [
      { term: 'Klaster', definition: 'Pengelompokan kejadian kesehatan pada tempat atau waktu tertentu yang tampak lebih banyak dari dugaan.' },
      { term: 'Surveilans', definition: 'Pengumpulan, analisis, dan penggunaan data kesehatan secara berkelanjutan.' },
    ],
  }

export default lesson
