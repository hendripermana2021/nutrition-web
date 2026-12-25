
import type { CoreLesson } from '../lessonTypes'

// Dasar pengayaan: Ivo Yuliana (2026), Associations of Caregiving Time with Dietary Habits and Lifestyles Among Japanese Adults, tesis S2 Ehime University.
// Usulan S3 bersifat hipotesis, bukan hasil tesis atau kesimpulan kausal.

const lesson: CoreLesson = {
  topic: 'Nutrition and Aging',
  title: 'Gizi dan Proses Penuaan',
  englishTitle: 'Nutrition and Aging',
  difficulty: 'beginner',
  estimatedDuration: 12,

  coverImage: {
    src: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=1200&q=80',
    alt: 'Potret seorang perempuan lanjut usia',
    caption: 'Gizi yang baik membantu mendukung kesehatan dan kualitas hidup sepanjang proses penuaan.',
    position: 'top',
  },

  introduction:
    'Kebutuhan dan tantangan gizi dapat berubah seiring bertambahnya usia, tetapi penuaan tidak berlangsung sama pada setiap orang. Perubahan fungsi tubuh, kesehatan gigi dan mulut, aktivitas, obat, selera makan, kemampuan berbelanja, serta dukungan sosial dapat memengaruhi asupan. Tujuannya adalah mendukung kesehatan, fungsi, kemandirian, dan kualitas hidup, bukan mengejar satu pola makan yang seragam.',

  objectives: [
    'Mengenali perubahan yang dapat memengaruhi asupan pada usia lanjut.',
    'Memahami perhatian umum terkait protein, cairan, kesehatan tulang, dan keamanan pangan.',
    'Mengetahui kapan hambatan makan perlu dibicarakan dengan tenaga kesehatan.',
    "Menjelaskan temuan penelitian caregiver lanjut usia dan merancang hipotesis longitudinal tanpa menggeneralisasi berlebihan.",
  ],

  analogy:
    "Penuaan seperti rumah yang telah lama ditempati. Rumah masih dapat berfungsi baik, tetapi kebutuhan pemeliharaannya mungkin berubah. Begitu juga orang lanjut usia: kemampuan makan, bergerak dan mengurus diri berbeda-beda, sehingga kebutuhan dan hambatannya tidak selalu sama.",

  sections: [
    {
      title: '1. Perubahan tubuh dan kehidupan sehari-hari',
      paragraphs: [
        'Dengan bertambahnya usia, sebagian orang mengalami perubahan massa otot, kekuatan, rasa dan penciuman, rasa haus, pencernaan, atau kebutuhan energi. Perubahan ini bervariasi dan tidak terjadi pada semua orang dengan cara yang sama. Kebutuhan energi dapat menurun pada sebagian orang karena perubahan komposisi tubuh atau aktivitas, sementara kebutuhan zat gizi tertentu tetap penting.',
        'Kesehatan mulut, gigi palsu yang tidak pas, kesulitan menelan, penglihatan atau mobilitas yang menurun, dan penyakit kronis dapat membuat makan atau menyiapkan makanan lebih sulit. Kesepian, duka, depresi, pendapatan terbatas, serta akses transportasi juga dapat memengaruhi pilihan dan jumlah makanan.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=1200&q=80',
        alt: 'Seorang perempuan dewasa dengan ekspresi ramah',
        caption: 'Proses penuaan melibatkan perubahan fisik dan sosial yang dapat memengaruhi kebiasaan makan.',
        position: 'middle',
      },
    },
    {
      title: '2. Perhatian pada protein, cairan, dan tulang',
      paragraphs: [
        'Protein membantu pemeliharaan jaringan dan otot, tetapi kebutuhan individu dipengaruhi kesehatan, aktivitas, kondisi ginjal, dan keadaan klinis. Sumber protein yang mudah dikunyah dapat membantu sebagian orang; perubahan diet khusus tetap perlu disesuaikan dengan kondisi dan arahan tenaga kesehatan.',
        'Rasa haus dapat kurang terasa pada sebagian orang, sedangkan penyakit atau obat dapat mengubah keseimbangan cairan. Perhatikan ketersediaan minuman dan kebiasaan minum, kecuali ada pembatasan cairan medis. Kalsium dan vitamin D mendukung kesehatan tulang, tetapi kebutuhan suplemen perlu ditentukan berdasarkan pola makan, paparan, kesehatan, dan konsultasi profesional.',
      ],
      points: [
        'Protein: membantu mempertahankan massa dan fungsi otot.',
        'Cairan: membantu menjaga keseimbangan cairan tubuh.',
        'Kalsium dan vitamin D: berperan dalam pemeliharaan kesehatan tulang.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=1200&q=80',
        alt: 'Beragam makanan bergizi yang disajikan di atas meja',
        caption: 'Pola makan beragam membantu menyediakan protein, vitamin, mineral, dan zat gizi lainnya.',
        position: 'middle',
      },
    },
    {
      title: '3. Membuat makan lebih mudah dan aman',
      paragraphs: [
        'Bila mengunyah sulit, pilih tekstur yang aman dan nyaman sesuai arahan tenaga kesehatan; jangan mengubah tekstur jika terdapat masalah menelan tanpa penilaian karena risiko tersedak dapat meningkat. Porsi kecil yang lebih sering, makanan yang disukai, atau bantuan menyiapkan dan membuka kemasan dapat membantu sebagian orang.',
        'Keamanan pangan penting karena sebagian lansia lebih rentan mengalami dampak penyakit bawaan makanan. Cuci tangan, pisahkan bahan mentah dan matang, masak dengan aman, simpan makanan pada suhu yang tepat, dan ikuti petunjuk penyimpanan. Perhatikan juga kebersihan alat bantu makan dan kondisi air.',
      ],
      points: [
        'Sesuaikan tekstur makanan dengan kemampuan mengunyah dan menelan.',
        'Jaga kebersihan tangan, alat makan, dan bahan makanan.',
        'Pisahkan bahan mentah dari makanan yang sudah matang.',
        'Simpan makanan pada suhu yang aman.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=1200&q=80',
        alt: 'Seseorang sedang menyiapkan makanan di dapur',
        caption: 'Persiapan makanan yang mudah dan aman dapat membantu lansia memenuhi kebutuhan gizinya.',
        position: 'middle',
      },
    },
    {
      title: '4. Pendekatan yang berpusat pada orang',
      paragraphs: [
        'Tanyakan preferensi, budaya, jadwal, kemampuan, dan tujuan orang tersebut sebelum menawarkan perubahan. Dukungan sosial seperti makan bersama atau bantuan belanja dapat sama pentingnya dengan pilihan bahan makanan. Pertahankan kemandirian selama aman dan memungkinkan.',
        'Penurunan berat yang tidak direncanakan, sulit menelan, dehidrasi, kehilangan kekuatan, atau perubahan nafsu makan yang menetap perlu dibicarakan dengan tenaga kesehatan. Obat, penyakit, kesehatan mulut, dan suasana hati mungkin perlu ditinjau sebelum menyimpulkan bahwa penyebabnya hanya “kurang makan”.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=1200&q=80',
        alt: 'Keluarga menghabiskan waktu bersama',
        caption: 'Dukungan keluarga dan hubungan sosial dapat membantu menjaga kebiasaan makan serta kualitas hidup lansia.',
        position: 'middle',
      },
    },
    {
      title: "5. Penilaian asupan pada perempuan usia lanjut",
      paragraphs: [
        "Peneliti perlu mempertimbangkan daya ingat, kemampuan melihat atau membaca kuesioner, makanan setempat dan kenyamanan responden. FAO (2018, hlm. 18–23) menyebut bantuan pelapor pengganti pada kondisi tertentu, termasuk penurunan kognitif; pelapor pengganti juga dapat menambah kesalahan, terutama bila ada beberapa pengasuh.",
        "Untuk penelitian hubungan waktu caregiving dengan kebiasaan makan dan aktivitas fisik, bedakan perempuan lanjut usia yang menjadi responden pengasuh dari orang yang mereka rawat. Tentukan bagaimana waktu caregiving, pola makan, dan aktivitas fisik diukur, serta selaraskan periode rujukannya.",
        "MDD-W dalam panduan FAO 2018 ditujukan untuk perempuan usia 15–49 tahun sebagai indikator tingkat populasi; jangan langsung menggunakannya untuk perempuan lanjut usia tanpa dasar validasi. Pilih instrumen yang sesuai dengan kelompok usia dan budaya yang diteliti.",
        "WHO (2006, hlm. 44, 51–58) menjelaskan batasan studi potong lintang dan perancu. Hubungan waktu caregiving dan kebiasaan makan pada satu waktu pengamatan tidak memastikan hubungan sebab-akibat.",
      ],
    },
    {
      title: "6. Studi kasus tesis S2: caregiver perempuan lanjut usia",
      paragraphs: [
        "Pada Toon Health Study, 514 perempuan Jepang usia ≥60 tahun menjadi responden. Mereka adalah calon atau pelaku caregiver yang diteliti, bukan otomatis orang yang menerima perawatan. Analisisnya potong lintang walaupun Toon Health Study merupakan kohort prospektif (Ivo Yuliana, 2026, Metode Studi 1).",
        "Tesis melaporkan tidak ada asosiasi signifikan antara waktu caregiving dan asupan makanan, tetapi aktivitas fisik total lebih tinggi pada kelompok ≥7 jam/minggu dibanding non-caregiver. Tidak adanya hasil signifikan tidak membuktikan bahwa semua kelompok memiliki asupan identik. Jumlah caregiver laki-laki pada Studi 1 terlalu kecil sehingga mereka tidak dianalisis.",
        "Temuan survei daring pada orang dewasa 21–69 tahun berbeda, terutama pada pola makan laki-laki. Dua studi itu memakai populasi dan pengukuran berbeda; hasilnya tidak otomatis menunjukkan bahwa usia atau jenis kelamin menyebabkan perbedaan efek.",
        "Pengembangan S3 (usulan): ikuti caregiver dari waktu ke waktu untuk menilai perubahan pola makan, fungsi fisik dan aktivitas. Pertimbangkan kondisi kesehatan awal, perubahan beban perawatan, dukungan sosial dan kehilangan peserta selama tindak lanjut. Pilih instrumen yang sesuai untuk lansia; MDD-W bukan indikator tervalidasi untuk perempuan usia ≥60 tahun hanya karena mereka perempuan (FAO, 2018, bab 2.4).",
      ],
    },
  ],

  example:
    "Contoh ilustratif: dua perempuan berusia 65 tahun memiliki jam caregiving sama. Salah satunya aktif dan mendapat bantuan keluarga, sedangkan yang lain memiliki keterbatasan mobilitas. Waktu caregiving yang sama belum tentu berarti beban, aktivitas atau perubahan pola makan yang sama.",

  takeaways: [
    'Penuaan beragam; kebutuhan dan kemampuan makan tidak sama untuk setiap orang.',
    'Kesehatan mulut, mobilitas, obat, akses pangan, dan hubungan sosial ikut memengaruhi asupan.',
    'Protein, cairan, kalsium, dan vitamin D merupakan beberapa perhatian penting dalam gizi lansia.',
    'Keamanan makanan dan kemampuan mengunyah serta menelan perlu diperhatikan.',
    'Kesulitan makan atau penurunan berat yang tidak direncanakan perlu dinilai secara profesional.',
    "Temuan Toon Health Study berlaku pada konteks sampel dan desainnya; penelitian longitudinal dapat menguji perubahan yang belum dijawab oleh tesis S2.",
  ],

  references: [
    {
      title: "Dietary Assessment (2018) — Recall dan pertimbangan khusus pada lansia, hlm. 18–23",
      author: "FAO",
      url: "https://www.fao.org/3/i9940en/I9940EN.pdf#page=36",
    },
    {
      title: "Dietary Assessment (2018) — Populasi sasaran MDD-W, hlm. 51–56",
      author: "FAO",
      url: "https://www.fao.org/3/i9940en/I9940EN.pdf#page=69",
    },
    {
      title: "Basic Epidemiology, edisi 2 (2006) — Potong lintang, bias dan perancu, hlm. 44, 51–58",
      author: "R. Bonita, R. Beaglehole, T. Kjellström (WHO)",
      url: "https://iris.who.int/bitstream/handle/10665/43541/9241547073_eng.pdf?sequence=1#page=57",
    },
    {
      title: 'Healthy diet',
      author: 'World Health Organization (WHO)',
      url: 'https://www.who.int/news-room/fact-sheets/detail/healthy-diet',
    },
    {
      title: 'Nutrition for Older Adults',
      author: 'National Institute on Aging',
      url: 'https://www.nia.nih.gov/health/healthy-eating-nutrition-and-diet/nutrition-older-adults',
    },
  ],
}

export default lesson
