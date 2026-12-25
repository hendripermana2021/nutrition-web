
import type { CoreLesson } from '../lessonTypes'

// Dasar pengayaan: Ivo Yuliana (2026), Associations of Caregiving Time with Dietary Habits and Lifestyles Among Japanese Adults, tesis S2 Ehime University.
// Usulan S3 bersifat hipotesis, bukan hasil tesis atau kesimpulan kausal.

const lesson: CoreLesson = {
  topic: 'Dietary Habits',
  title: 'Kebiasaan dan Pola Makan',
  englishTitle: 'Dietary Habits',

  difficulty: 'beginner',
  estimatedDuration: 10,

  introduction:
    'Kebiasaan makan adalah perilaku yang dilakukan berulang kali saat memilih, menyiapkan, dan mengonsumsi makanan. Contohnya adalah sarapan setiap pagi, makan bersama keluarga, atau membeli camilan setelah sekolah. Kebiasaan ini tidak terbentuk begitu saja, tetapi dipengaruhi oleh keluarga, budaya, lingkungan, waktu, biaya, dan kebutuhan tubuh.',

  objectives: [
    'Memahami pengertian kebiasaan makan.',
    'Mengetahui faktor yang memengaruhi pola makan.',
    'Mengenali hubungan antara kebiasaan dan lingkungan.',
    'Memahami cara membangun kebiasaan makan yang lebih sehat.',
    "Menghubungkan variabel perilaku makan dengan kategori caregiving dan membaca asosiasi tanpa menyimpulkan sebab-akibat.",
  ],

  analogy:
    "Kebiasaan makan seperti jadwal harian. Jika seseorang harus merawat orang tua pada waktu makan, jadwalnya mungkin berubah. Namun orang lain mungkin tetap makan seperti biasa. Penelitian diperlukan untuk mengetahui apakah perbedaan itu terlihat pada suatu kelompok.",

  sections: [
    {
      title: '1. Apa Itu Kebiasaan Makan?',
      paragraphs: [
        'Kebiasaan makan adalah pola perilaku seseorang dalam memilih dan mengonsumsi makanan sehari-hari. Kebiasaan ini mencakup jenis makanan, jumlah, waktu, tempat, dan cara makan.',
        'Contohnya, seseorang terbiasa sarapan sebelum sekolah, makan siang bersama teman, dan minum air putih setelah berolahraga. Jika perilaku tersebut dilakukan berulang kali, perilaku itu menjadi bagian dari rutinitas.',
        'Kebiasaan makan berbeda dengan satu kali pilihan makanan. Makan sayur sekali belum berarti seseorang memiliki kebiasaan makan sayur. Kita perlu melihat pola yang dilakukan dalam jangka waktu tertentu.',
      ],
      points: [
        'Jenis makanan: apa yang biasa dimakan.',
        'Waktu makan: kapan seseorang makan.',
        'Jumlah makanan: seberapa banyak makanan dikonsumsi.',
        'Cara makan: di mana dan bagaimana seseorang makan.',
      ],
    },

    {
      title: '2. Apa yang Memengaruhi Kebiasaan Makan?',
      paragraphs: [
        'Kebiasaan makan dipengaruhi oleh banyak hal. Rasa lapar dan kenyang berasal dari sinyal tubuh, tetapi keputusan untuk makan juga dipengaruhi oleh keadaan di sekitar kita.',
        'Keluarga dan budaya dapat menentukan jenis makanan yang biasa disajikan. Harga dan ketersediaan pangan memengaruhi makanan yang bisa dibeli. Jadwal sekolah atau pekerjaan juga dapat menentukan waktu makan.',
        'Selain itu, suasana hati, stres, kurang tidur, iklan, dan lingkungan pertemanan dapat memengaruhi pilihan makanan seseorang. Karena itu, kebiasaan makan tidak hanya bergantung pada kemauan pribadi.',
      ],
      points: [
        'Biologis: rasa lapar, kenyang, dan kebutuhan tubuh.',
        'Keluarga dan budaya: tradisi serta makanan yang biasa dikonsumsi.',
        'Ekonomi: harga dan kemampuan membeli makanan.',
        'Lingkungan: ketersediaan makanan di rumah, sekolah, atau tempat kerja.',
        'Psikologis: suasana hati, stres, dan pengalaman pribadi.',
      ],
    },

    {
      title: '3. Bagaimana Kebiasaan Makan Terbentuk?',
      paragraphs: [
        'Kebiasaan biasanya terbentuk melalui pengulangan. Ketika seseorang melakukan perilaku yang sama dalam situasi tertentu secara berulang, perilaku tersebut dapat menjadi rutinitas.',
        'Misalnya, seorang siswa selalu membeli camilan setelah pulang sekolah karena melewati toko yang sama setiap hari. Lama-kelamaan, melewati toko tersebut dapat menjadi pemicu untuk membeli camilan.',
        'Untuk memahami kebiasaan, kita bisa mengamati tiga hal: pemicu, perilaku, dan hasilnya. Pemicu adalah sesuatu yang mendorong tindakan, perilaku adalah tindakan yang dilakukan, sedangkan hasil adalah sesuatu yang membuat perilaku tersebut mungkin diulang.',
      ],
      points: [
        'Pemicu: merasa lapar atau melihat makanan.',
        'Perilaku: membeli dan memakan camilan.',
        'Hasil: merasa kenyang atau menikmati rasanya.',
      ],
    },

    {
      title: '4. Bagaimana Membangun Kebiasaan Makan yang Lebih Sehat?',
      paragraphs: [
        'Mengubah kebiasaan makan tidak harus dilakukan sekaligus. Perubahan kecil yang mudah dilakukan dan diulang sering kali lebih realistis untuk dipertahankan.',
        'Contohnya, seseorang yang jarang makan sayur dapat mulai menambahkan satu jenis sayuran ke dalam makanan sehari-hari. Orang yang sering lupa minum dapat menyediakan botol air di dekat tempat belajar atau bekerja.',
        'Lingkungan juga dapat membantu. Menyiapkan bahan makanan di rumah, merencanakan waktu makan, dan makan bersama keluarga dapat membuat kebiasaan sehat lebih mudah dilakukan.',
        'Jika seseorang mengalami kesulitan mengubah pola makan karena biaya, waktu, kondisi kesehatan, atau ketersediaan pangan, solusi perlu disesuaikan dengan keadaannya. Tujuannya bukan menjadi sempurna, tetapi membangun kebiasaan yang lebih baik secara bertahap.',
      ],
      points: [
        'Mulai dari satu perubahan kecil.',
        'Pilih perubahan yang sesuai dengan rutinitas.',
        'Buat makanan yang lebih bergizi mudah dijangkau.',
        'Lakukan secara bertahap dan konsisten.',
        'Jangan menyalahkan diri sendiri ketika sesekali gagal.',
      ],
    },
    {
      title: "5. Mengubah kebiasaan makan menjadi variabel penelitian",
      paragraphs: [
        "Kebiasaan makan (dietary habits) dapat dioperasionalkan sebagai frekuensi sarapan, keteraturan waktu makan atau frekuensi konsumsi kelompok pangan. Tentukan satuan, kategori dan periode rujukan sebelum mengumpulkan data. FFQ menggambarkan frekuensi dalam periode tertentu; recall menggambarkan konsumsi pada hari yang ditanyakan (FAO, 2018, hlm. 10–23).",
        "Contoh untuk penelitian caregiving: catat jumlah hari sarapan dalam satu minggu dan jam caregiving pada periode yang ditetapkan. Ini adalah contoh variabel, bukan instrumen tervalidasi. Jika ingin memakai skor kualitas diet atau keberagaman pangan, pilih skor yang cocok dengan populasi perempuan usia lanjut.",
        "FAO (2018, hlm. 59–63) menekankan variasi konsumsi antarhari dan konteks budaya. WHO (2006, hlm. 44 dan 55–58) menjelaskan bahwa asosiasi potong lintang dapat dipengaruhi perancu dan tidak membuktikan sebab-akibat.",
      ],
    },
    {
      title: "6. Studi kasus tesis S2: jam caregiving dan perilaku makan",
      paragraphs: [
        "Dalam survei daring tesis Ivo Yuliana (2026), caregiving untuk orang tua dibagi menjadi non-caregiver, <7, 7–<21 dan ≥21 jam/minggu. Caregiving pasangan dianalisis sebagai non-caregiver versus caregiver karena jumlah caregiver pasangan terbatas.",
        "Pada laki-laki yang merawat orang tua, proporsi tersesuaikan melewatkan sarapan adalah 23,3% pada non-caregiver dan 39,9% pada kelompok ≥21 jam/minggu (p tren = 0,02; Tabel 3). Pada laki-laki caregiver pasangan, proporsi makan malam larut adalah 55,3% dibanding 32,2% pada non-caregiver (p = 0,01; Tabel 4). Ini menunjukkan asosiasi, bukan efek sebab-akibat.",
        "Peneliti perlu menentukan definisi operasional perilaku, kategori dan periode rujukan berdasarkan instrumen. Perbedaan perilaku antar kelompok belum tentu mencerminkan perbedaan jumlah energi atau kualitas diet. Usia, pekerjaan dan kondisi kesehatan adalah calon perancu yang harus dipertimbangkan berdasarkan kerangka kausal.",
        "Pengembangan S3 (usulan): gunakan penelitian longitudinal untuk mengamati apakah kebiasaan makan individu berubah setelah jam caregiving berubah. Evaluasi apakah asosiasi berbeda menurut jenis kelamin dengan uji interaksi, bukan hanya membandingkan p-value antar subkelompok.",
      ],
    },
  ],

  example:
    "Dalam Tabel 3 tesis, proporsi tersesuaikan melewatkan sarapan pada laki-laki non-caregiver adalah 23,3% dan pada caregiver orang tua ≥21 jam/minggu adalah 39,9%. Selisihnya 16,6 poin persentase. Ini bukan kenaikan risiko individu dan tidak menunjukkan urutan sebab-akibat.",

  takeaways: [
    'Kebiasaan makan adalah perilaku yang dilakukan berulang kali dalam kehidupan sehari-hari.',
    'Keluarga, budaya, ekonomi, lingkungan, dan kondisi tubuh memengaruhi pola makan.',
    'Kebiasaan terbentuk melalui pengulangan dan dapat dipengaruhi oleh pemicu di sekitar kita.',
    'Perubahan kecil yang realistis dapat membantu membangun kebiasaan makan yang lebih sehat.',
    'Memahami keadaan seseorang lebih baik daripada menghakimi pilihan makanannya.',
    "Perbedaan proporsi perilaku makan pada studi potong lintang merupakan asosiasi, bukan bukti bahwa caregiving menyebabkan perilaku tersebut.",
  ],

  references: [
    {
      title: "Dietary Assessment (2018) — Frekuensi konsumsi dan recall, hlm. 10–23",
      author: "FAO",
      url: "https://www.fao.org/3/i9940en/I9940EN.pdf#page=28",
    },
    {
      title: "Dietary Assessment (2018) — Variasi konsumsi dan konteks budaya, hlm. 59–63",
      author: "FAO",
      url: "https://www.fao.org/3/i9940en/I9940EN.pdf#page=77",
    },
    {
      title: "Basic Epidemiology, edisi 2 (2006) — Desain penelitian dan perancu, hlm. 44, 55–58",
      author: "R. Bonita, R. Beaglehole, T. Kjellström (WHO)",
      url: "https://iris.who.int/bitstream/handle/10665/43541/9241547073_eng.pdf?sequence=1#page=57",
    },
  ],
}

export default lesson
