import type { StudyLesson } from '../lessonTypes'

// Bacaan: WHO Basic Epidemiology (2006), Bab 5, hlm. 83–96, terutama Gambar 5.1, Gambar 5.6 dan Tabel 5.1 (jalur serta penilaian kausalitas); Bab 3, hlm. 44, 50 dan 53–58 (desain, kesalahan, perancu).
// https://iris.who.int/bitstream/handle/10665/43541/9241547073_eng.pdf?sequence=1#page=96

const lesson: StudyLesson = {
  topic: 'Inferensi Kausal',
  englishTitle: 'Causal Inference',
  introduction: 'Inferensi kausal berusaha menjawab apakah perubahan paparan akan menghasilkan perubahan outcome. Menemukan asosiasi saja belum cukup. Peneliti harus menilai urutan waktu, rancangan, mekanisme, peluang bias, perancu, kebetulan, dan kekuatan keseluruhan bukti.',
  objectives: [
    'Membedakan asosiasi dan hubungan sebab-akibat.',
    'Memahami temporality dan bukti kausal menurut WHO.',
    'Memahami gagasan counterfactual dan diagram kausal secara sederhana.',
    'Menilai batasan klaim kausal dalam studi observasional.',
    "Membedakan asosiasi tesis dari pertanyaan kausal S3 dan merumuskan pembanding kontrafaktual.",
  ],
  analogy: "Halaman basah dan penyiram aktif sering terlihat bersama. Bisa saja penyiram yang membasahi halaman, tetapi hujan juga mungkin penyebabnya. Hubungan yang terlihat belum memastikan sebab.",
  map: [
    'Definisikan pertanyaan sebab-akibat',
    'Periksa urutan waktu',
    'Pertimbangkan pembanding',
    'Periksa bias, perancu dan kebetulan',
    'Nilai keseluruhan bukti',
  ],
  sections: [
    {
      title: '1. Asosiasi berbeda dari kausalitas',
      paragraphs: [
        'Asosiasi berarti dua variabel terkait dalam data. Kausalitas berarti perubahan satu faktor menghasilkan perubahan pada hasil, dalam kondisi yang ditentukan.',
        'Contoh buku WHO tentang kopi, merokok, dan penyakit jantung menunjukkan bahwa hubungan teramati bisa dijelaskan oleh faktor lain. Sebelum berbicara tentang sebab-akibat, tentukan paparan, outcome, populasi, periode, dan arti perubahan paparan yang ingin diteliti.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=80',
        alt: 'Pantai saat cuaca cerah dan panas',
        caption: 'Cuaca panas dapat memengaruhi beberapa perilaku sekaligus, sehingga menimbulkan asosiasi yang bukan hubungan sebab-akibat langsung.',
      },
    },
    {
      title: '2. Temporality dan panduan WHO',
      paragraphs: [
        'Penyebab harus mendahului akibat. Jika outcome sudah ada lebih dahulu, hubungan yang tampak mungkin mencerminkan kausalitas terbalik. Urutan waktu diperlukan, tetapi belum cukup membuktikan penyebab.',
        'WHO (Tabel 5.1, hlm. 90) menyarankan mempertimbangkan plausibilitas mekanisme, konsistensi pada studi lain, kekuatan asosiasi, pola dosis-respons, perubahan ketika paparan dihilangkan, dan rancangan studi. Pertimbangan ini membantu penilaian, bukan daftar yang jika dicentang otomatis membuktikan kausalitas.',
      ],
      points: [
        'Temporality: penyebab terjadi lebih dahulu.',
        'Plausibilitas dan konsistensi: apakah sesuai mekanisme serta bukti lain?',
        'Desain dan alternatif penjelasan: seberapa meyakinkan bukti?',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=1200&q=80',
        alt: 'Kalender dan perencanaan waktu',
        caption: 'Urutan waktu membantu menentukan apakah paparan mendahului outcome.',
      },
    },
    {
      title: '3. Counterfactual dan pembanding sebagai pengayaan',
      paragraphs: [
        'Untuk seseorang, bayangkan hasil jika ia terpapar dan hasil jika ia tidak terpapar pada kondisi yang sama. Kita hanya bisa melihat salah satu keadaan; yang lain adalah counterfactual (keadaan tandingan). Peneliti memperkirakan perbedaan rata-rata menggunakan kelompok pembanding.',
        'Randomisasi membantu membuat kelompok dapat dibandingkan secara rata-rata pada awal eksperimen. Studi observasional memerlukan asumsi seperti tidak adanya perancu yang belum terkendali, peluang mendapat paparan alternatif (positivity), dan definisi kondisi paparan yang konsisten. Asumsi tidak dapat dipastikan hanya dari satu nilai p.',
      ],
    },
    {
      title: '4. Diagram kausal: pilih variabel dengan alasan',
      paragraphs: [
        'DAG (directed acyclic graph) membuat asumsi hubungan terlihat. Contoh: kesehatan awal → caregiving dan kesehatan awal → kebiasaan makan. Bila kesehatan awal adalah penyebab bersama, mungkin perlu disesuaikan. Jika caregiving → waktu menyiapkan makanan → kebiasaan makan, waktu menyiapkan makanan mungkin mediator.',
        'Collider adalah akibat bersama dua faktor; mengondisikannya dapat menciptakan jalur bias. Sebelum memilih kovariat, tanyakan apakah variabel terjadi sebelum paparan, berada di tengah mekanisme, atau merupakan akibat dari faktor lain.',
      ],
    },
    {
      title: '5. Menafsirkan penelitian caregiving dan gizi',
      paragraphs: [
        'Bila penelitian mengukur caregiving, pola makan, serta aktivitas fisik pada satu waktu, sulit memastikan urutan perubahan masing-masing variabel. Hasil yang telah disesuaikan belum otomatis membuktikan bahwa caregiving menyebabkan perubahan pola makan.',
        'Simpulan yang tepat: terdapat asosiasi dengan arah dan besar tertentu, dengan keterbatasan temporal, pengukuran, dan perancu. Bukti dari studi longitudinal, pengukuran berulang, atau desain lain yang tepat dapat memperkuat penilaian.',
      ],
    },
    {
      title: "Studi kasus tesis S2 dan pengembangan S3",
      paragraphs: [
        "Tesis Ivo Yuliana (2026) menemukan aktivitas fisik lebih tinggi pada kelompok total caregiving ≥7 jam/minggu di Studi 1 (35,4 versus 37,1 MET·jam/hari, Tabel 2, p tren <0,01) dan beberapa perbedaan perilaku makan pada Studi 2. Desain potong lintang tidak memastikan caregiving mendahului perubahan perilaku; kesehatan sebelumnya mungkin memengaruhi keduanya.",
        "Pengayaan S3: rumuskan pertanyaan kausal spesifik, misalnya dampak program dukungan yang mengurangi kendala waktu caregiver terhadap perubahan keteraturan makan selama enam bulan. Tentukan populasi, strategi pembanding, waktu nol, outcome, periode dan estimand. Jam caregiving sendiri dapat merepresentasikan banyak kegiatan berbeda, sehingga intervensi harus didefinisikan dengan jelas.",
        "Untuk estimasi kausal observasional, pertimbangkan konsistensi, exchangeability bersyarat, positivity, kualitas pengukuran, seleksi, dan temporality. DAG dan asumsi identifikasi adalah pengayaan di atas kerangka kausal WHO (2006, bab 5). Kohort dapat memperbaiki urutan waktu, tetapi tidak dengan sendirinya mengatasi semua perancu.",
      ],
    },
    {
      title: 'Bacaan sumber',
      paragraphs: [
        "Ivo Yuliana (2026). Associations of Caregiving Time with Dietary Habits and Lifestyles Among Japanese Adults. Tesis S2, Ehime University; Metode, Hasil, Diskusi, Tabel 1–4. Dokumen sumber dalam proyek.",
        'Bonita R, Beaglehole R, Kjellström T. Basic Epidemiology, edisi kedua (WHO, 2006). Bab 5, hlm. 83–96, terutama Gambar 5.1, Gambar 5.6 dan Tabel 5.1 (jalur serta penilaian kausalitas); Bab 3, hlm. 44, 50 dan 53–58 (desain, kesalahan, perancu).',
        'Counterfactual, potential outcomes, DAG, collider dan asumsi identifikasi modern dijelaskan sebagai pengayaan. Buku WHO 2006 tidak memberikan kerangka formal lengkap untuk metode tersebut.',
        'Angka yang dirujuk secara eksplisit ke tesis S2 berasal dari dokumen penelitian. Analogi, latihan hitung hipotetis, dan usulan S3 adalah pengayaan pembelajaran, bukan hasil tambahan dari tesis.',
      ],
    },
  ],
  example: 'Survei hipotetis menemukan perempuan dengan caregiving lama melaporkan keteraturan makan lebih rendah. Kesehatan sebelumnya dapat memengaruhi caregiving dan pola makan, atau pola makan yang sudah berubah mungkin memengaruhi kemampuan merawat. Karena kedua variabel diukur bersamaan, simpulkan asosiasi, bukan sebab-akibat.',
  takeaways: [
    'Asosiasi tidak otomatis kausalitas.',
    'Penyebab harus mendahului akibat.',
    'WHO menilai berbagai bukti dan penjelasan alternatif.',
    'DAG dan counterfactual membantu menjelaskan asumsi.',
    'Klaim harus sepadan dengan desain dan kualitas bukti.',
    "Asosiasi tesis adalah landasan hipotesis; klaim kausal memerlukan estimand, desain, dan asumsi eksplisit.",
  ],
  quiz: {
    question: 'Paparan dan outcome diukur pada saat yang sama. Informasi kausal apa yang terutama belum jelas?',
    options: [
      'Urutan waktu paparan dan outcome',
      'Nama variabel',
      'Jumlah kategori',
      'Satuan data',
    ],
    answer: 'Urutan waktu paparan dan outcome',
    explanation: 'Temporality diperlukan untuk kausalitas. Pengukuran bersamaan sering tidak cukup menunjukkan mana yang lebih dahulu.',
  },
  glossary: [
    {
      term: 'Asosiasi',
      definition: 'Hubungan statistik antarkondisi.',
    },
    {
      term: 'Kausalitas',
      definition: 'Hubungan ketika perubahan faktor menghasilkan perubahan outcome.',
    },
    {
      term: 'Temporality',
      definition: 'Penyebab mendahului akibat.',
    },
    {
      term: 'Counterfactual',
      definition: 'Outcome yang akan terjadi pada kondisi paparan alternatif.',
    },
    {
      term: 'Positivity',
      definition: 'Setiap kelompok karakteristik relevan memiliki peluang mendapatkan tingkat paparan yang dibandingkan.',
    },
    {
      term: 'DAG',
      definition: 'Diagram berarah tanpa siklus yang menggambarkan asumsi kausal.',
    },
    {
      term: 'Reverse causation',
      definition: 'Outcome sebelumnya memengaruhi paparan, bukan hanya sebaliknya.',
    },
  ],
}

export default lesson
