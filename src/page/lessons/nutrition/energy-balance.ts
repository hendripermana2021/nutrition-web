
import type { CoreLesson } from '../lessonTypes'

// Dasar pengayaan: Ivo Yuliana (2026), Associations of Caregiving Time with Dietary Habits and Lifestyles Among Japanese Adults, tesis S2 Ehime University.
// Usulan S3 bersifat hipotesis, bukan hasil tesis atau kesimpulan kausal.

const lesson: CoreLesson = {
  topic: 'Energy Balance',
  title: 'Keseimbangan Energi',
  englishTitle: 'Energy Balance',

  difficulty: 'beginner',
  estimatedDuration: 10,

  coverImage: {
    src: '/images/energy-balance/cover.png',
    alt: 'Ilustrasi makanan, tubuh manusia, dan aktivitas fisik',
    caption: 'Tubuh membutuhkan energi dari makanan untuk menjalankan berbagai aktivitas.',
  },

  introduction:
    'Setiap hari tubuh membutuhkan energi untuk bernapas, berpikir, berjalan, bermain, dan melakukan berbagai aktivitas. Energi tersebut berasal dari makanan dan minuman yang kita konsumsi. Keseimbangan energi (Energy Balance) adalah hubungan antara energi yang masuk ke tubuh dengan energi yang digunakan tubuh. Sederhananya, makanan memberikan energi, sedangkan tubuh menggunakan energi tersebut untuk menjalankan kehidupannya.',

  objectives: [
    'Memahami pengertian keseimbangan energi.',
    'Mengetahui sumber energi dari makanan.',
    'Mengenali bagaimana tubuh menggunakan energi.',
    'Memahami hubungan antara energi masuk dan energi keluar.',
    'Mengetahui mengapa kebutuhan energi setiap orang berbeda.',
    "Membedakan asupan energi dalam kcal/hari, aktivitas fisik dalam MET·jam/hari, dan keseimbangan energi.",
  ],

  analogy:
    "Bayangkan energi seperti saldo tabungan. Makanan menambah saldo, sementara fungsi tubuh dan aktivitas memakai saldo. Jika pemasukan dan penggunaan berbeda terus-menerus, simpanan energi dapat berubah. Tubuh tidak sesederhana kalkulator karena kebutuhan dan pengeluarannya dapat menyesuaikan diri.",

  sections: [
    {
      title: '1. Dari Mana Tubuh Mendapatkan Energi?',

      paragraphs: [
        'Tubuh mendapatkan energi dari makanan dan minuman yang dikonsumsi setiap hari. Energi terutama berasal dari tiga zat gizi, yaitu karbohidrat, protein, dan lemak.',

        'Karbohidrat merupakan sumber energi utama tubuh. Contohnya nasi, roti, kentang, dan mi. Protein terdapat pada telur, ikan, ayam, susu, dan tempe. Protein membantu membangun dan memperbaiki jaringan tubuh, tetapi juga dapat digunakan sebagai sumber energi. Lemak terdapat pada minyak, kacang-kacangan, ikan, dan alpukat. Lemak juga menyediakan energi dan membantu melindungi organ tubuh.',

        'Energi dari makanan biasanya diukur menggunakan kilokalori (kkal), yang sering disebut kalori. Namun, makanan tidak hanya dinilai dari jumlah kalorinya. Kandungan vitamin, mineral, protein, serat, dan zat gizi lainnya juga penting bagi kesehatan.',
      ],

      image: {
        src: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=1200&q=80',
        alt: 'Makanan sumber karbohidrat, protein, dan lemak',
        caption: 'Gambar 1. Karbohidrat, protein, dan lemak merupakan sumber energi bagi tubuh.',
        position: 'middle',
      },

      points: [
        'Karbohidrat: nasi, roti, kentang, dan buah.',
        'Protein: telur, ikan, ayam, susu, dan tempe.',
        'Lemak: minyak, kacang-kacangan, ikan, dan alpukat.',
        'Ketiganya membantu menyediakan energi bagi tubuh.',
      ],
    },

    {
      title: '2. Untuk Apa Tubuh Menggunakan Energi?',

      paragraphs: [
        'Tubuh menggunakan energi bukan hanya ketika kita berolahraga. Bahkan ketika tidur, duduk, atau berbaring, tubuh tetap membutuhkan energi.',

        'Energi digunakan untuk menjaga jantung tetap berdetak, paru-paru bekerja, otak berpikir, dan tubuh mempertahankan suhu. Selain itu, energi juga digunakan untuk mencerna makanan, berjalan, berlari, belajar, dan bermain.',

        'Secara sederhana, penggunaan energi tubuh dapat dibagi menjadi tiga bagian utama.',
      ],

      image: {
        src: 'https://images.unsplash.com/photo-1534258936925-c58bed479fcb?w=1200&q=80',
        alt: 'Orang melakukan aktivitas fisik',
        caption: 'Gambar 2. Tubuh menggunakan energi bahkan ketika sedang beristirahat.',
        position: 'middle',
      },

      points: [
        'Metabolisme istirahat (Resting Metabolic Rate): energi untuk menjalankan fungsi dasar seperti bernapas, menjaga detak jantung, dan kerja organ.',
        'Efek termik makanan (Thermic Effect of Food): energi yang digunakan untuk mencerna dan mengolah makanan.',
        'Aktivitas fisik (Physical Activity): energi yang digunakan ketika berjalan, berlari, bermain, dan berolahraga.',
      ],
    },

    {
      title: '3. Apa Itu Keseimbangan Energi?',

      paragraphs: [
        'Keseimbangan energi terjadi ketika jumlah energi yang masuk dari makanan dan minuman mendekati jumlah energi yang digunakan tubuh dalam suatu periode waktu.',

        'Jika energi yang masuk lebih besar daripada energi yang digunakan, tubuh dapat menyimpan sebagian kelebihan energi. Sebaliknya, jika energi yang masuk lebih kecil daripada energi yang digunakan, tubuh dapat menggunakan sebagian energi yang telah disimpan.',

        'Jika energi masuk dan energi keluar relatif seimbang dalam jangka waktu tertentu, simpanan energi tubuh cenderung lebih stabil. Namun, berat badan juga dipengaruhi oleh air dalam tubuh, pertumbuhan, dan faktor lainnya.',
      ],

     image: {
        src: 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=1200&q=80',
        alt: 'Berbagai makanan sebagai ilustrasi energi dari makanan',
        caption: 'Gambar 3. Keseimbangan energi menggambarkan hubungan antara energi masuk dan energi keluar.',
        position: 'middle',
      },

      points: [
        'Energi masuk lebih besar: tubuh berpotensi menyimpan energi tambahan.',
        'Energi masuk mendekati energi keluar: simpanan energi cenderung lebih stabil.',
        'Energi masuk lebih kecil: tubuh dapat menggunakan sebagian simpanan energi.',
      ],
    },

    {
      title: '4. Bagaimana Tubuh Menyimpan Energi?',

      paragraphs: [
        'Tubuh tidak selalu langsung menggunakan seluruh energi dari makanan. Sebagian energi dapat disimpan untuk digunakan ketika diperlukan.',

        'Salah satu bentuk penyimpanan energi adalah glikogen, yaitu bentuk simpanan karbohidrat yang terutama terdapat di hati dan otot. Tubuh juga menyimpan energi dalam bentuk lemak di jaringan lemak.',

        'Bayangkan tubuh seperti rumah yang memiliki tempat penyimpanan makanan. Sebagian makanan digunakan sekarang, sedangkan sebagian lainnya disimpan untuk digunakan nanti. Tubuh melakukan hal serupa agar tetap memiliki persediaan energi.',

        'Penyimpanan energi merupakan proses normal dan penting. Lemak tubuh, misalnya, juga membantu melindungi organ dan menjaga suhu tubuh.',
      ],

      image: {
        src: 'https://images.unsplash.com/photo-1505576399279-565b52d4ac71?w=1200&q=80',
        alt: 'Berbagai makanan yang menyediakan zat gizi bagi tubuh',
        caption: 'Gambar 4. Tubuh menyimpan energi terutama dalam bentuk glikogen dan lemak.',
        position: 'middle',
      },

      points: [
        'Glikogen: bentuk simpanan karbohidrat di hati dan otot.',
        'Lemak tubuh: cadangan energi yang dapat digunakan ketika diperlukan.',
        'Simpanan energi membantu tubuh menghadapi perubahan kebutuhan energi.',
      ],
    },

    {
      title: '5. Mengapa Kebutuhan Energi Setiap Orang Berbeda?',

      paragraphs: [
        'Setiap orang membutuhkan energi dalam jumlah yang berbeda. Anak-anak dan remaja, misalnya, membutuhkan energi untuk beraktivitas sekaligus mendukung pertumbuhan tubuhnya.',

        'Orang yang aktif bergerak biasanya menggunakan energi lebih banyak dibandingkan orang yang sebagian besar waktunya duduk. Ukuran tubuh, usia, aktivitas, kondisi kesehatan, dan tahap kehidupan juga dapat memengaruhi kebutuhan energi.',

        'Artinya, tidak ada satu angka kebutuhan energi yang cocok untuk semua orang. Kebutuhan energi harus dipahami berdasarkan keadaan masing-masing individu.',
      ],

      image: {
          src: 'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=1200&q=80',
          alt: 'Seseorang melakukan aktivitas berlari',
          caption: 'Gambar 5. Aktivitas yang berbeda membutuhkan energi yang berbeda pula.',
          position: 'middle',
        },

      points: [
        'Usia: anak dan remaja membutuhkan energi untuk pertumbuhan.',
        'Aktivitas: berlari dan bermain menggunakan energi lebih banyak daripada duduk.',
        'Ukuran dan komposisi tubuh: memengaruhi kebutuhan energi.',
        'Kondisi kesehatan: sakit dan masa pemulihan dapat mengubah kebutuhan energi.',
        'Kehamilan dan menyusui: dapat meningkatkan kebutuhan energi.',
      ],
    },

    {
      title: '6. Contoh Keseimbangan Energi dalam Kehidupan Sehari-hari',

      paragraphs: [
        'Bayangkan dua orang siswa SMP yang memiliki kegiatan berbeda. Siswa pertama lebih banyak duduk di rumah untuk belajar dan membaca. Siswa kedua menghabiskan waktu untuk bersepeda, bermain sepak bola, dan berjalan kaki.',

        'Karena aktivitas mereka berbeda, energi yang digunakan tubuh juga dapat berbeda. Keduanya tetap membutuhkan makanan yang cukup dan bergizi untuk mendukung kesehatan dan aktivitas masing-masing.',

        'Contoh ini menunjukkan bahwa kebutuhan energi tidak hanya bergantung pada makanan yang dikonsumsi, tetapi juga pada kegiatan tubuh sepanjang hari.',
      ],

      points: [
        'Belajar dan membaca: tetap membutuhkan energi karena otak dan organ tubuh terus bekerja.',
        'Berjalan dan bersepeda: menggunakan energi untuk menggerakkan otot.',
        'Tidur: tubuh tetap menggunakan energi untuk mempertahankan fungsi kehidupan.',
        'Bermain sepak bola: menggunakan energi untuk aktivitas fisik.',
      ],
    },

    {
      title: '7. Bagaimana Menjaga Keseimbangan Energi?',

      paragraphs: [
        'Menjaga keseimbangan energi bukan berarti harus menghitung setiap kalori yang dimakan. Hal yang lebih penting adalah membangun kebiasaan hidup sehat.',

        'Tubuh membutuhkan makanan yang beragam agar mendapatkan energi, vitamin, mineral, protein, dan zat gizi lainnya. Aktivitas fisik juga penting untuk menjaga kesehatan jantung, otot, dan tulang.',

        'Selain itu, tidur yang cukup dan kebiasaan makan yang baik membantu mendukung kesehatan tubuh. Keseimbangan energi bukan tentang membuat tubuh menjadi kurus atau gemuk, melainkan memahami kebutuhan tubuh dan memberikan zat gizi yang dibutuhkan.',
      ],

      image: {
        src: 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=1200&q=80',
        alt: 'Makanan bergizi dan beragam',
        caption: 'Gambar 6. Pola makan beragam, aktivitas fisik, dan istirahat mendukung kesehatan.',
        position: 'middle',
      },

      points: [
        'Makan makanan yang beragam dan bergizi seimbang.',
        'Konsumsi sayuran, buah, dan sumber protein.',
        'Lakukan aktivitas fisik sesuai kemampuan.',
        'Tidur dan beristirahat dengan cukup.',
        'Jangan membandingkan kebutuhan energi tubuh sendiri dengan orang lain.',
      ],
    },
    {
      title: "8. Mengukur asupan energi dalam penelitian",
      paragraphs: [
        "FAO (2018, hlm. 68–69) membedakan asupan energi yang dilaporkan dari pengeluaran energi total (Total Energy Expenditure/TEE). Pada kondisi keseimbangan energi dengan berat relatif stabil, asupan dan pengeluaran energi dalam jangka waktu yang sesuai diperkirakan mendekati sama.",
        "Recall dan catatan makan menghasilkan estimasi asupan, bukan pengukuran langsung pengeluaran energi. Responden dapat lupa menyebut makanan atau salah memperkirakan porsi, sehingga asupan yang dilaporkan dapat lebih rendah maupun lebih tinggi dari asupan sebenarnya.",
        "Durasi aktivitas seperti berjalan atau merawat anggota keluarga tidak otomatis menghasilkan angka pengeluaran energi yang tepat. Jika aktivitas fisik menjadi variabel penelitian, pengukurannya perlu ditetapkan secara terpisah.",
      ],
    },
    {
      title: "9. Penerapan tesis S2: energi dan aktivitas caregiver",
      paragraphs: [
        "Tesis Ivo Yuliana (2026, Tabel 1–2) pada 514 perempuan usia ≥60 tahun menggunakan FFQ untuk memperkirakan asupan energi dan JALSPAQ untuk menilai aktivitas fisik. Pada kategori total caregiving, rata-rata aktivitas fisik tersesuaikan usia adalah 35,4 MET·jam/hari pada non-caregiver dan 37,1 pada caregiver ≥7 jam/minggu (p tren <0,01 menurut Tabel 2).",
        "MET menggambarkan intensitas aktivitas relatif terhadap keadaan istirahat. MET·jam menggabungkan intensitas dan durasi aktivitas. Ini bukan satuan kcal/hari dan tidak dapat langsung dikurangkan dari asupan energi FFQ. Asupan energi pada Tabel 1 tidak menunjukkan tren signifikan pada total caregiving (p tren = 0,43).",
        "Pengembangan S3 (usulan): ukur perubahan aktivitas dan asupan secara terpisah pada beberapa waktu, misalnya dengan instrumen diet tervalidasi dan akselerometer. Kegiatan merawat keluarga dapat menambah aktivitas rutin tanpa berarti lebih banyak olahraga terstruktur. Hasil potong lintang S2 tidak membuktikan defisit energi atau perubahan berat badan.",
      ],
    },
  ],

  example:
    "Contoh ilustratif: seorang caregiver sering berjalan dan membantu pekerjaan rumah, namun jarang berolahraga terjadwal. Kuesioner dapat menangkap aktivitas rutinnya. Untuk mengetahui keseimbangan energi, data aktivitas saja tidak cukup; peneliti juga memerlukan informasi asupan dan pengeluaran energi yang sesuai.",

  takeaways: [
    'Tubuh mendapatkan energi terutama dari karbohidrat, protein, dan lemak.',
    'Energi digunakan untuk fungsi dasar tubuh, mencerna makanan, dan melakukan aktivitas.',
    'Keseimbangan energi menggambarkan hubungan antara energi masuk dan energi keluar.',
    'Tubuh dapat menyimpan energi dalam bentuk glikogen dan lemak.',
    'Kebutuhan energi setiap orang berbeda berdasarkan usia, ukuran tubuh, aktivitas, dan kondisi kesehatan.',
    'Menjaga keseimbangan energi berarti membangun pola makan dan aktivitas yang mendukung kesehatan.',
    "Aktivitas fisik lebih tinggi tidak otomatis berarti defisit energi; asupan dan pengeluaran perlu dinilai secara terpisah.",
  ],

  references: [
    {
      title: "Dietary Assessment (2018) — Kesalahan pelaporan asupan energi, hlm. 68–69",
      author: "FAO",
      url: "https://www.fao.org/3/i9940en/I9940EN.pdf#page=86",
    },
    {
      title: "Basic Epidemiology, edisi 2 (2006) — Pola makan dan aktivitas sebagai faktor risiko populasi, hlm. 103",
      author: "R. Bonita, R. Beaglehole, T. Kjellström (WHO)",
      url: "https://iris.who.int/bitstream/handle/10665/43541/9241547073_eng.pdf?sequence=1#page=116",
    },
    {
      title: 'MedlinePlus - Nutrition',
      author: 'U.S. National Library of Medicine',
      url: 'https://medlineplus.gov/nutrition.html',
    },
    {
      title: 'Healthy Diet',
      author: 'World Health Organization',
      url: 'https://www.who.int/news-room/fact-sheets/detail/healthy-diet',
    },
  ],
}

export default lesson
