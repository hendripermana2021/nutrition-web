
import type { StudyLesson } from '../lessonTypes'

// Pengayaan: Ivo Yuliana (2026), Associations of Caregiving Time with Dietary Habits and Lifestyles Among Japanese Adults, tesis S2 Ehime University.
// Usulan S3 dan angka latihan hipotetis bukan hasil tesis.

const lesson: StudyLesson = {
  topic: 'Populasi Penelitian',
  englishTitle: 'Study Population',
  introduction:
    'Populasi penelitian adalah kelompok orang, objek, atau kejadian yang menjadi fokus suatu penelitian. Misalnya, jika peneliti ingin mengetahui kebiasaan makan siswa SMP di Indonesia, maka seluruh siswa SMP di Indonesia dapat menjadi populasi target. Namun, karena meneliti semua siswa membutuhkan banyak waktu, biaya, dan tenaga, peneliti biasanya memilih sebagian anggota populasi sebagai sampel. Memahami populasi penelitian sangat penting agar peneliti mengetahui siapa yang perlu diteliti dan kepada siapa hasil penelitian dapat diterapkan.',

  objectives: [
    'Memahami pengertian populasi dalam penelitian.',
    'Membedakan populasi target, populasi sumber, dan sampel.',
    'Memahami kriteria inklusi dan eksklusi peserta penelitian.',
    'Membedakan unit pengamatan dan unit analisis.',
    'Memahami pentingnya keterwakilan sampel.',
    'Mengenali bias seleksi dan keterbatasan generalisasi.',
    "Membedakan populasi target, sumber, sampel dan penyebut analisis kedua studi tesis.",
  ],

  analogy:
    "Bayangkan semua siswa sebuah kota sebagai target. Daftar siswa sekolah yang dapat dijangkau adalah sumber. Siswa yang benar-benar ikut penelitian adalah sampel. Ketiganya belum tentu sama.",

  map: [
    'Tentukan pertanyaan penelitian',
    'Tentukan populasi target',
    'Identifikasi populasi sumber',
    'Tentukan kriteria inklusi dan eksklusi',
    'Pilih dan rekrut sampel',
    'Kumpulkan dan analisis data',
    'Tentukan batas generalisasi hasil',
  ],

  sections: [
    {
      title: '1. Apa itu populasi penelitian?',
      paragraphs: [
        'Populasi adalah keseluruhan kelompok yang menjadi perhatian peneliti. Populasi tidak selalu berupa manusia. Hewan, sekolah, rumah sakit, makanan, dan rekam medis juga dapat menjadi bagian dari populasi penelitian.',
        'Populasi harus ditentukan berdasarkan tujuan penelitian. Jika tujuan penelitian adalah mengetahui status gizi anak sekolah, maka populasi perlu menjelaskan kelompok anak sekolah yang dimaksud, termasuk usia, lokasi, dan periode penelitian jika relevan.',
      ],
      points: [
        'Seluruh siswa SMP di sebuah kota.',
        'Seluruh wanita berusia 60 tahun ke atas di suatu wilayah.',
        'Seluruh ibu hamil yang terdaftar di sebuah rumah sakit.',
        'Seluruh produk makanan yang dijual di sebuah supermarket.',
        'Seluruh rekam medis pasien diabetes dalam periode tertentu.',
      ],
    },
    {
      title: '2. Populasi Target (Target Population)',
      paragraphs: [
        'Populasi target adalah kelompok yang ingin dipahami oleh peneliti dan menjadi sasaran kesimpulan penelitian.',
        'Misalnya, peneliti ingin mengetahui hubungan antara konsumsi protein dan kekuatan otot pada wanita lanjut usia di Jepang. Dalam penelitian tersebut, seluruh wanita lanjut usia di Jepang dapat menjadi populasi target.',
        'Populasi target perlu didefinisikan dengan jelas. Semakin luas populasi target, semakin besar tantangan untuk memperoleh data yang dapat mewakilinya.',
      ],
      points: [
        'Menjelaskan siapa yang ingin dipahami.',
        'Dapat ditentukan berdasarkan usia, lokasi, atau karakteristik kesehatan.',
        'Menjadi sasaran penerapan hasil penelitian.',
        'Tidak harus seluruh anggotanya diperiksa secara langsung.',
        'Pertanyaan sederhana: Kepada siapa hasil penelitian ingin diterapkan?',
      ],
    },
    {
      title: '3. Populasi Sumber (Source Population)',
      paragraphs: [
        'Populasi sumber adalah kelompok asal tempat peserta penelitian dapat dipilih atau direkrut.',
        'Misalnya, peneliti ingin mempelajari wanita lanjut usia di seluruh Jepang, tetapi hanya memiliki akses kepada wanita lanjut usia yang terdaftar di beberapa pusat kesehatan di Kota Matsuyama. Kelompok yang terdaftar tersebut dapat menjadi populasi sumber.',
        'Populasi sumber mungkin memiliki karakteristik yang berbeda dari populasi target. Perbedaan tersebut perlu dipertimbangkan ketika menafsirkan hasil penelitian.',
      ],
      points: [
        'Merupakan kelompok asal peserta penelitian.',
        'Dipengaruhi oleh lokasi, waktu, dan akses penelitian.',
        'Tidak selalu mencakup seluruh populasi target.',
        'Pertanyaan sederhana: Dari kelompok mana peserta dapat direkrut?',
      ],
    },
    {
      title: '4. Sampel Penelitian (Research Sample)',
      paragraphs: [
        'Sampel adalah sebagian anggota populasi yang dipilih atau direkrut untuk mengikuti penelitian. Peneliti mengumpulkan data dari sampel untuk mempelajari karakteristik atau hubungan yang menjadi fokus penelitian.',
        'Bayangkan sebuah sekolah memiliki 1.000 siswa. Karena tidak memungkinkan mewawancarai semuanya, peneliti memilih 100 siswa untuk mengisi kuesioner. Seratus siswa tersebut merupakan sampel.',
        'Sampel yang besar belum tentu mewakili populasi dengan baik. Cara memilih peserta juga sangat penting.',
      ],
      points: [
        'Sampel merupakan bagian dari populasi.',
        'Sampel digunakan untuk mengumpulkan data penelitian.',
        'Ukuran sampel perlu disesuaikan dengan tujuan penelitian.',
        'Cara pemilihan sampel memengaruhi keterwakilan.',
        'Pertanyaan sederhana: Siapa yang benar-benar mengikuti penelitian?',
      ],
    },
    {
      title: '5. Perbedaan populasi target, sumber, dan sampel',
      paragraphs: [
        'Ketiga konsep ini dapat dipahami sebagai kelompok yang semakin spesifik, mulai dari kelompok yang ingin dipahami hingga peserta yang benar-benar diteliti.',
        'Misalnya, seorang peneliti ingin mengetahui kebiasaan sarapan siswa SMP di sebuah provinsi. Peneliti mendapatkan akses ke lima sekolah, kemudian memilih sejumlah siswa dari sekolah tersebut.',
      ],
      points: [
        'Populasi target: seluruh siswa SMP di provinsi tersebut.',
        'Populasi sumber: seluruh siswa SMP di lima sekolah yang menjadi lokasi penelitian.',
        'Populasi yang memenuhi syarat: siswa yang sesuai dengan kriteria penelitian.',
        'Sampel: siswa yang dipilih dan mengikuti penelitian.',
        'Sampel analisis: peserta yang datanya digunakan dalam analisis sesuai metode penelitian.',
      ],
    },
    {
      title: '6. Kriteria Inklusi (Inclusion Criteria)',
      paragraphs: [
        'Kriteria inklusi adalah persyaratan yang harus dipenuhi seseorang agar dapat mengikuti penelitian.',
        'Bayangkan sebuah perlombaan lari khusus untuk siswa SMP. Peserta harus merupakan siswa SMP dan memenuhi batas usia yang ditentukan. Persyaratan tersebut mirip dengan kriteria inklusi.',
        'Dalam penelitian, kriteria inklusi membantu memastikan bahwa peserta sesuai dengan tujuan penelitian.',
      ],
      points: [
        'Berusia 60 tahun atau lebih.',
        'Bertempat tinggal di wilayah penelitian.',
        'Memiliki karakteristik yang sesuai dengan tujuan penelitian.',
        'Memenuhi persyaratan partisipasi sesuai protokol.',
        'Kriteria harus jelas, relevan, dan dapat diperiksa.',
      ],
    },
    {
      title: '7. Kriteria Eksklusi (Exclusion Criteria)',
      paragraphs: [
        'Kriteria eksklusi adalah kondisi yang menyebabkan seseorang tidak dapat mengikuti penelitian meskipun telah memenuhi kriteria inklusi.',
        'Misalnya, penelitian melibatkan tes berjalan untuk mengukur kemampuan fisik lansia. Peserta dengan kondisi medis tertentu yang membuat tes tersebut tidak aman dapat dikecualikan berdasarkan protokol keselamatan.',
        'Kriteria eksklusi tidak boleh dibuat sembarangan. Terlalu banyak pembatasan dapat menyebabkan kelompok peserta berbeda jauh dari populasi yang ingin dipahami.',
      ],
      points: [
        'Kondisi medis yang membuat prosedur penelitian tidak aman.',
        'Sedang mengikuti penelitian lain yang dapat mengganggu hasil.',
        'Memiliki kondisi tertentu yang tidak sesuai dengan tujuan penelitian.',
        'Setiap kriteria eksklusi harus memiliki alasan ilmiah atau etis.',
        'Kriteria perlu ditentukan sebelum perekrutan peserta.',
      ],
    },
    {
      title: '8. Keterwakilan Sampel (Representativeness)',
      paragraphs: [
        'Keterwakilan menunjukkan seberapa baik sampel menggambarkan karakteristik populasi yang ingin dipahami.',
        'Bayangkan kamu ingin mengetahui makanan favorit seluruh siswa di sekolah. Namun, kamu hanya bertanya kepada anggota klub olahraga. Hasilnya mungkin berbeda dari pendapat siswa yang mengikuti klub musik, seni, atau kegiatan lainnya.',
        'Sampel yang baik perlu dipilih dengan mempertimbangkan karakteristik yang relevan dengan tujuan penelitian, bukan hanya berdasarkan siapa yang paling mudah ditemui.',
      ],
      points: [
        'Usia peserta.',
        'Jenis kelamin jika relevan.',
        'Kondisi kesehatan.',
        'Lingkungan tempat tinggal.',
        'Karakteristik sosial dan ekonomi.',
        'Sampel besar tidak otomatis menjadi sampel yang representatif.',
      ],
    },
    {
      title: '9. Bias Seleksi (Selection Bias)',
      paragraphs: [
        'Bias seleksi adalah kesalahan sistematis yang dapat muncul ketika proses pemilihan, perekrutan, atau keikutsertaan peserta menyebabkan hasil penelitian menyimpang dari hubungan atau nilai yang ingin diperkirakan.',
        'Misalnya, peneliti ingin mengetahui tingkat aktivitas fisik seluruh lansia di sebuah kota, tetapi hanya merekrut peserta dari pusat kebugaran. Peserta tersebut mungkin lebih aktif dibandingkan lansia pada umumnya.',
        'Akibatnya, penelitian dapat memberikan gambaran tingkat aktivitas fisik yang terlalu tinggi untuk populasi target. Menambah jumlah peserta dari pusat kebugaran saja belum tentu menyelesaikan masalah tersebut.',
      ],
      points: [
        'Hanya merekrut peserta yang mudah dijangkau.',
        'Kelompok tertentu memiliki peluang lebih kecil untuk berpartisipasi.',
        'Peserta yang bersedia ikut berbeda dari yang tidak bersedia.',
        'Kehilangan peserta selama penelitian berkaitan dengan faktor yang diteliti.',
        'Bias seleksi dapat memengaruhi estimasi dan kesimpulan penelitian.',
      ],
    },
    {
      title: '10. Unit Pengamatan dan Unit Analisis',
      paragraphs: [
        'Unit pengamatan adalah entitas tempat data dikumpulkan. Unit analisis adalah entitas yang menjadi fokus perhitungan atau perbandingan dalam analisis penelitian.',
        'Misalnya, peneliti mengumpulkan data nilai ujian dari setiap siswa, tetapi ingin membandingkan rata-rata nilai antar sekolah. Siswa merupakan unit pengamatan, sedangkan sekolah dapat menjadi unit analisis.',
        'Jika siswa berasal dari sekolah yang sama, mereka mungkin memiliki lingkungan belajar yang serupa. Analisis statistik perlu mempertimbangkan struktur kelompok tersebut agar ketidakpastian hasil tidak diremehkan.',
      ],
      points: [
        'Unit pengamatan: individu yang diukur atau diamati.',
        'Unit analisis: entitas yang menjadi fokus analisis.',
        'Keduanya dapat sama atau berbeda.',
        'Unit analisis dapat berupa individu, keluarga, sekolah, atau wilayah.',
        'Data berkelompok perlu dianalisis dengan metode yang sesuai.',
      ],
    },
    {
      title: '11. Generalisasi Hasil Penelitian',
      paragraphs: [
        'Generalisasi adalah proses menerapkan atau memperluas kesimpulan penelitian dari sampel kepada populasi yang lebih luas.',
        'Misalnya, jika penelitian dilakukan pada 300 wanita lanjut usia di Matsuyama, apakah hasilnya dapat diterapkan kepada seluruh wanita lanjut usia di Jepang? Belum tentu. Perbedaan pola makan, budaya, kondisi kesehatan, dan lingkungan dapat memengaruhi keterterapan hasil.',
        'Peneliti perlu menjelaskan batas generalisasi secara jujur. Hasil penelitian yang baik tidak harus berlaku untuk semua orang, tetapi harus jelas mengenai kelompok yang dapat diwakilinya.',
      ],
      points: [
        'Perhatikan kesesuaian sampel dengan populasi target.',
        'Pertimbangkan lokasi dan periode penelitian.',
        'Perhatikan metode pemilihan peserta.',
        'Pertimbangkan perbedaan karakteristik antar populasi.',
        'Hindari kesimpulan yang lebih luas daripada bukti yang tersedia.',
      ],
    },
    {
      title: "Studi kasus tesis S2 dan pengembangan S3",
      paragraphs: [
        "Studi 1 tesis Ivo Yuliana (2026) menggunakan peserta Toon Health Study usia ≥60 tahun; analisis dilakukan pada 514 perempuan di Toon City. Caregiver laki-laki tidak dianalisis karena jumlah kecil. Studi 2 melaporkan 1.168 dewasa Jepang usia 21–69 tahun dari survei daring. Populasi sumber yang dapat dijangkau lebih sempit daripada semua penduduk Jepang.",
        "Pada Tabel 1, kategori total caregiving berjumlah 460 + 22 + 32 = 514. Sebaliknya Tabel 3 kategori caregiving orang tua berjumlah 700 + 232 + 115 + 73 = 1.120, sedangkan Metode Studi 2 menyebut 1.168 peserta. Penyebab selisih tidak dapat ditetapkan dari dokumen; periksa data dan alur inklusi sebelum pelaporan. Orang yang menjadi unit analisis adalah responden caregiver atau pembanding, bukan anggota keluarga yang menerima perawatan.",
        "Usulan S3: targetkan dewasa Jepang usia 21–69 tahun yang pada baseline tidak memenuhi definisi kebiasaan melewatkan sarapan. Tentukan apakah populasi sumber dibatasi wilayah Ehime atau jaringan rekrutmen tertentu, lalu jelaskan implikasi generalisasi. Tetapkan kriteria inklusi, eksklusi, dan penyebut setiap outcome sebelum analisis.",
        "Rujukan: tesis, Study design and participants dan Tabel 1, 3; WHO (2006), bab 2–3, khususnya seleksi dan validitas.",
      ],
      points: [
        "Latihan S3: gambar alur populasi target → sumber → direkrut → memenuhi kriteria → dianalisis. Cantumkan alasan dan jumlah pada setiap tahap yang benar-benar diketahui.",
      ],
    },
  ],

  example:
    'Seorang peneliti ingin mengetahui hubungan antara waktu merawat anggota keluarga, pola makan, dan aktivitas fisik pada wanita lanjut usia di Jepang. Sebagai ilustrasi, populasi targetnya adalah seluruh wanita berusia 60 tahun ke atas di Jepang. Populasi sumbernya adalah wanita lanjut usia yang terdaftar di beberapa pusat kesehatan masyarakat di Ehime. Peneliti menentukan kriteria kelayakan, kemudian merekrut 300 peserta untuk mengisi kuesioner mengenai waktu merawat keluarga, kebiasaan makan, dan aktivitas fisik. Ketiga ratus peserta tersebut merupakan sampel penelitian. Jika peserta sebagian besar berasal dari pusat kesehatan dengan program olahraga aktif, peneliti perlu mempertimbangkan kemungkinan bias seleksi dan berhati-hati ketika menerapkan hasilnya kepada seluruh wanita lanjut usia di Jepang.',

  takeaways: [
    'Populasi adalah keseluruhan kelompok yang menjadi perhatian penelitian.',
    'Populasi target adalah kelompok yang ingin menjadi sasaran kesimpulan.',
    'Populasi sumber adalah kelompok asal tempat peserta direkrut.',
    'Sampel adalah bagian populasi yang dipilih atau mengikuti penelitian.',
    'Kriteria inklusi menentukan siapa yang memenuhi syarat.',
    'Kriteria eksklusi menentukan kondisi yang menyebabkan seseorang tidak dapat mengikuti penelitian.',
    'Sampel yang besar belum tentu mewakili populasi dengan baik.',
    'Bias seleksi dapat muncul akibat proses pemilihan atau keikutsertaan peserta.',
    'Unit pengamatan dan unit analisis tidak selalu sama.',
    'Generalisasi harus mempertimbangkan karakteristik populasi dan metode penelitian.',
    "Jumlah peserta yang dilaporkan dalam metode tidak otomatis sama dengan penyebut setiap tabel analisis.",
  ],

  quiz: {
    question:
      'Seorang peneliti ingin mengetahui kebiasaan makan seluruh siswa SMP di sebuah kota. Peneliti hanya memiliki akses kepada lima sekolah dengan total 2.000 siswa, kemudian memilih 200 siswa untuk mengikuti penelitian. Manakah yang merupakan populasi sumber?',
    options: [
      'Seluruh siswa SMP di kota tersebut.',
      'Sebanyak 2.000 siswa dari lima sekolah yang dapat dijangkau.',
      'Sebanyak 200 siswa yang mengikuti penelitian.',
      'Seluruh penduduk kota tersebut.',
    ],
    answer:
      'Sebanyak 2.000 siswa dari lima sekolah yang dapat dijangkau.',
    explanation:
      'Populasi target adalah seluruh siswa SMP di kota tersebut. Populasi sumber adalah 2.000 siswa dari lima sekolah yang menjadi asal perekrutan peserta. Sementara itu, 200 siswa yang dipilih untuk mengikuti penelitian merupakan sampel. Ketiga kelompok tersebut memiliki fungsi yang berbeda.',
  },

  glossary: [
    {
      term: 'Population (Populasi)',
      definition:
        'Keseluruhan kelompok orang, objek, atau kejadian yang menjadi perhatian penelitian.',
    },
    {
      term: 'Target Population (Populasi Target)',
      definition:
        'Kelompok yang ingin menjadi sasaran kesimpulan penelitian.',
    },
    {
      term: 'Source Population (Populasi Sumber)',
      definition:
        'Kelompok asal tempat peserta penelitian dapat dipilih atau direkrut.',
    },
    {
      term: 'Sample (Sampel)',
      definition:
        'Sebagian anggota populasi yang dipilih atau diikutsertakan dalam penelitian.',
    },
    {
      term: 'Sampling',
      definition:
        'Proses memilih anggota populasi untuk menjadi sampel penelitian.',
    },
    {
      term: 'Inclusion Criteria (Kriteria Inklusi)',
      definition:
        'Persyaratan yang harus dipenuhi seseorang agar memenuhi kelayakan mengikuti penelitian.',
    },
    {
      term: 'Exclusion Criteria (Kriteria Eksklusi)',
      definition:
        'Kondisi yang menyebabkan seseorang tidak dapat mengikuti penelitian meskipun memenuhi kriteria inklusi.',
    },
    {
      term: 'Eligibility (Kelayakan)',
      definition:
        'Status seseorang berdasarkan pemenuhan kriteria keikutsertaan dalam penelitian.',
    },
    {
      term: 'Representativeness (Keterwakilan)',
      definition:
        'Seberapa baik sampel menggambarkan karakteristik populasi yang relevan dengan tujuan penelitian.',
    },
    {
      term: 'Selection Bias (Bias Seleksi)',
      definition:
        'Kesalahan sistematis yang berkaitan dengan proses pemilihan atau keikutsertaan peserta penelitian.',
    },
    {
      term: 'Unit of Observation (Unit Pengamatan)',
      definition:
        'Entitas tempat informasi atau data dikumpulkan.',
    },
    {
      term: 'Unit of Analysis (Unit Analisis)',
      definition:
        'Entitas yang menjadi fokus analisis atau perbandingan dalam penelitian.',
    },
    {
      term: 'Generalizability (Generalisasi)',
      definition:
        'Sejauh mana hasil penelitian dapat diterapkan kepada populasi yang lebih luas.',
    },
    {
      term: 'External Validity (Validitas Eksternal)',
      definition:
        'Sejauh mana hasil penelitian dapat diterapkan pada populasi, tempat, atau kondisi lain yang relevan.',
    },
  ],
}

export default lesson
