
import type { StudyLesson } from '../lessonTypes'

// Pengayaan: Ivo Yuliana (2026), Associations of Caregiving Time with Dietary Habits and Lifestyles Among Japanese Adults, tesis S2 Ehime University.
// Usulan S3 dan angka latihan hipotetis bukan hasil tesis.

const lesson: StudyLesson = {
  topic: 'Metode Sampling',
  englishTitle: 'Sampling Methods',

  introduction:
    'Sampling adalah cara memilih sebagian orang dari kelompok besar untuk dijadikan peserta penelitian. Misalnya, sebuah sekolah memiliki 1.000 siswa dan peneliti ingin mengetahui kebiasaan sarapan mereka. Daripada bertanya kepada semua siswa, peneliti dapat memilih 100 siswa sebagai sampel. Hasil dari sampel tersebut digunakan untuk membantu memahami seluruh siswa. Namun, cara memilih sampel harus tepat. Jika peneliti hanya bertanya kepada teman dekatnya, hasil penelitian mungkin tidak mewakili seluruh sekolah.',

  objectives: [
    'Memahami arti populasi dan sampel.',
    'Membedakan sampling probabilitas dan nonprobabilitas.',
    'Mengenali beberapa cara memilih sampel.',
    'Memahami mengapa sampel harus dipilih dengan tepat.',
    'Mengetahui masalah seperti nonrespons dan sampel yang tidak mewakili populasi.',
    "Menilai kecocokan desain sampling dan cara rekrutmen untuk studi caregiving lanjutan.",
  ],

  analogy:
    "Jika ingin mengetahui rasa seluruh panci sup, aduk dahulu lalu ambil sampel. Jika hanya mengambil bagian atas, hasilnya mungkin berbeda. Cara memilih peserta menentukan siapa yang terwakili.",

  map: [
    '1. Populasi dan sampel',
    '2. Sampling probabilitas',
    '3. Sampling nonprobabilitas',
    '4. Kerangka sampel',
    '5. Nonrespons dan keterwakilan',
    '6. Memilih metode yang sesuai',
  ],

  sections: [
    {
      title: '1. Mengenal Populasi dan Sampel',
      paragraphs: [
        'Sebelum memahami sampling, kita perlu mengenal dua istilah.',
        'Populasi adalah seluruh kelompok orang yang ingin dipelajari. Misalnya, semua siswa di sebuah sekolah.',
        'Sampel adalah sebagian anggota populasi yang dipilih untuk mengikuti penelitian. Misalnya, 100 siswa yang dipilih dari 1.000 siswa.',
        'Proses memilih sampel disebut sampling. Tujuannya agar peneliti dapat mempelajari sebagian orang tanpa harus meneliti seluruh populasi.',
        'Sampel yang baik bukan hanya sampel yang banyak, tetapi juga dipilih dengan cara yang sesuai dengan tujuan penelitian.',
      ],
      points: [
        'Populasi: seluruh kelompok yang ingin diteliti.',
        'Sampel: sebagian anggota populasi yang diteliti.',
        'Sampling: proses memilih sampel dari populasi.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1509062522246-3755977927d7',
        alt: 'Sekelompok siswa sedang belajar di kelas',
        caption: 'Contoh populasi penelitian: seluruh siswa di sekolah.',
      },
    },
    {
      title: '2. Sampling Probabilitas (Probability Sampling)',
      paragraphs: [
        'Sampling probabilitas adalah cara memilih sampel menggunakan proses acak. Setiap anggota dalam kerangka sampel memiliki peluang terpilih yang diketahui dan lebih besar dari nol.',
        'Bayangkan ada 100 nama siswa di dalam kotak. Nama-nama tersebut diundi untuk memilih 10 siswa. Setiap siswa memiliki peluang yang dapat dihitung untuk terpilih.',
        'Cara ini membantu peneliti mengurangi pemilihan yang berat sebelah dan memungkinkan perhitungan ketidakpastian hasil sesuai desain sampling.',
        'Ada beberapa jenis sampling probabilitas:',
        '1. Simple random sampling: memilih peserta secara acak, seperti mengundi nama dari kotak.',
        '2. Systematic sampling: memilih setiap anggota ke-k setelah menentukan titik awal secara acak. Contohnya memilih setiap siswa ke-10 dalam daftar.',
        '3. Stratified sampling: membagi populasi menjadi kelompok tertentu, misalnya kelas 7, 8, dan 9, kemudian memilih sampel dari setiap kelompok.',
        '4. Cluster sampling: memilih kelompok secara acak, misalnya memilih beberapa kelas atau sekolah, kemudian meneliti anggotanya sesuai rancangan.',
      ],
      points: [
        'Acak sederhana: mengundi nama.',
        'Sistematis: memilih setiap anggota ke-k.',
        'Stratifikasi: mengambil sampel dari setiap kelompok.',
        'Klaster: memilih beberapa kelompok terlebih dahulu.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb',
        alt: 'Angka dan perhitungan matematika',
        caption: 'Pemilihan secara acak menggunakan aturan yang jelas.',
      },
    },
    {
      title: '3. Sampling Nonprobabilitas (Non-probability Sampling)',
      paragraphs: [
        'Berbeda dengan sampling probabilitas, sampling nonprobabilitas tidak menggunakan mekanisme acak yang memberikan peluang pemilihan yang diketahui kepada setiap anggota populasi.',
        'Contohnya, peneliti memilih orang yang mudah ditemui atau orang yang memiliki pengalaman tertentu.',
        'Ada beberapa jenis yang umum digunakan:',
        '1. Convenience sampling: memilih orang yang paling mudah dijangkau. Contohnya, bertanya kepada siswa yang sedang berada di kantin.',
        '2. Purposive sampling: memilih peserta karena memiliki karakteristik atau pengalaman khusus. Contohnya, mewawancarai lansia yang merawat pasangan dengan penyakit kronis.',
        '3. Quota sampling: memilih peserta sampai jumlah tertentu pada setiap kelompok terpenuhi. Contohnya, 20 laki-laki dan 20 perempuan.',
        '4. Snowball sampling: meminta peserta yang sudah diwawancarai untuk mengenalkan peneliti kepada calon peserta lain. Cara ini dapat membantu menjangkau kelompok yang sulit ditemukan.',
        'Metode ini dapat berguna, terutama untuk penelitian kualitatif atau kelompok yang sulit dijangkau. Namun, kemampuan menggeneralisasi hasil secara statistik ke seluruh populasi biasanya lebih terbatas.',
      ],
      points: [
        'Convenience: memilih orang yang mudah ditemui.',
        'Purposive: memilih orang dengan karakteristik tertentu.',
        'Quota: memenuhi jumlah peserta pada kategori tertentu.',
        'Snowball: peserta membantu mengenalkan peserta berikutnya.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902',
        alt: 'Sekelompok orang sedang berdiskusi',
        caption: 'Peserta dapat dipilih berdasarkan kemudahan atau karakteristik tertentu.',
      },
    },
    {
      title: '4. Kerangka Sampel (Sampling Frame)',
      paragraphs: [
        'Kerangka sampel adalah daftar atau sumber yang digunakan peneliti untuk memilih peserta.',
        'Contohnya, jika ingin memilih 100 siswa dari sebuah sekolah, peneliti dapat menggunakan daftar nama seluruh siswa sebagai kerangka sampel.',
        'Bayangkan daftar tersebut ternyata hanya berisi siswa kelas 7 dan 8, sedangkan siswa kelas 9 tidak tercantum. Artinya, sebagian populasi tidak memiliki kesempatan untuk dipilih.',
        'Daftar yang tidak lengkap dapat menyebabkan sampel tidak mewakili populasi. Karena itu, peneliti harus memastikan daftar tersebut sesuai dengan populasi yang ingin dipelajari.',
      ],
      points: [
        'Kerangka sampel harus sesuai dengan populasi sasaran.',
        'Jangan sampai ada kelompok penting yang tidak tercantum.',
        'Periksa nama ganda atau informasi yang sudah tidak berlaku.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1455390582262-044cdead277a',
        alt: 'Daftar dan catatan tertulis',
        caption: 'Daftar yang lengkap membantu proses pemilihan sampel.',
      },
    },
    {
      title: '5. Nonrespons dan Sampel yang Tidak Mewakili',
      paragraphs: [
        'Tidak semua orang yang terpilih akan bersedia atau mampu mengikuti penelitian. Ada yang menolak, tidak dapat dihubungi, atau berhenti sebelum penelitian selesai. Keadaan ini disebut nonrespons.',
        'Contohnya, peneliti mengundang 100 siswa, tetapi hanya 70 siswa yang mengisi kuesioner. Berarti ada 30 siswa yang tidak memberikan data.',
        'Masalahnya bukan hanya jumlah peserta yang berkurang. Siswa yang tidak menjawab mungkin memiliki kebiasaan berbeda dari siswa yang menjawab. Misalnya, siswa yang sering melewatkan sarapan mungkin lebih jarang mengisi survei tentang sarapan.',
        'Jika kelompok yang tidak menjawab berbeda secara penting dari kelompok yang menjawab, hasil penelitian dapat mengalami bias nonrespons.',
        'Peneliti dapat mencatat jumlah orang yang diundang, menindaklanjuti calon peserta secara wajar, dan membandingkan karakteristik yang tersedia. Namun, langkah tersebut tidak selalu dapat menghilangkan bias sepenuhnya.',
      ],
      points: [
        'Nonrespons: peserta terpilih tidak memberikan data.',
        'Bias nonrespons: perbedaan antara yang menjawab dan tidak menjawab memengaruhi hasil.',
        'Jumlah sampel besar tidak otomatis menghilangkan bias.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3',
        alt: 'Seseorang sedang mengisi formulir melalui komputer',
        caption: 'Tidak semua orang yang diundang akan menyelesaikan survei.',
      },
    },
    {
      title: '6. Contoh Sampling dalam Penelitian Gizi',
      paragraphs: [
        'Bayangkan seorang peneliti ingin mengetahui kebiasaan sarapan siswa di sebuah kabupaten yang memiliki 20 sekolah dan 10.000 siswa.',
        'Peneliti tidak harus mendatangi semua siswa. Ia dapat memilih beberapa sekolah secara acak, kemudian memilih siswa dari sekolah-sekolah tersebut. Cara ini disebut sampling bertahap atau multistage sampling.',
        'Contohnya, tahap pertama memilih 5 sekolah. Tahap kedua memilih siswa secara acak dari setiap sekolah terpilih.',
        'Cara ini dapat menghemat waktu dan biaya. Namun, siswa dari sekolah yang sama mungkin memiliki kebiasaan yang mirip. Oleh karena itu, analisis statistik perlu memperhitungkan desain klaster.',
        'Jika setiap siswa tidak memiliki peluang terpilih yang sama, peneliti mungkin juga perlu menggunakan bobot sampling agar hasil analisis mencerminkan desain pemilihan sampel.',
      ],
      points: [
        'Populasi: 10.000 siswa di kabupaten.',
        'Tahap 1: memilih beberapa sekolah.',
        'Tahap 2: memilih siswa dari sekolah terpilih.',
        'Analisis perlu mempertimbangkan desain sampling.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6',
        alt: 'Buku dan perlengkapan belajar',
        caption: 'Sampling bertahap dapat digunakan untuk penelitian di banyak sekolah.',
      },
    },
    {
      title: "Studi kasus tesis S2 dan pengembangan S3",
      paragraphs: [
        "Studi 1 tesis Ivo Yuliana (2026) bersumber dari kohort masyarakat Toon Health Study; Studi 2 dari survei daring. Dokumen metode menyatakan kriteria analisis, tetapi tidak cukup untuk menetapkan bahwa rekrutmen keduanya adalah simple random sampling. Jangan mengasumsikan peluang pemilihan yang sama atau keterwakilan nasional tanpa kerangka sampel dan dokumentasi rekrutmen.",
        "Usulan S3: bila tersedia daftar populasi yang sah, gunakan sampling berstrata berdasarkan wilayah atau umur agar kelompok penting terwakili. Bila akses terbatas, gunakan rekrutmen yang transparan dan pertimbangkan oversampling caregiver intensif untuk kecukupan pembanding. Oversampling dengan peluang berbeda memerlukan bobot yang sesuai jika ingin mengestimasi distribusi populasi.",
        "Catat cara kontak, ketidaklayakan, penolakan, dan kehilangan tindak lanjut. Caregiver sibuk mungkin lebih sulit berpartisipasi, tetapi ini hipotesis seleksi yang perlu dinilai. Pembobotan tidak otomatis memperbaiki faktor seleksi yang tidak terukur; sampel yang tidak representatif juga tidak otomatis membatalkan semua asosiasi.",
        "Rujukan: tesis, Study design and participants; WHO (2006), bab 3 (seleksi, validitas), bab 4 (sampling dan inferensi); FAO (2018), bab 3.2 dan 4.",
      ],
      points: [
        "Latihan S3: buat dua rencana rekrutmen, satu dengan kerangka sampel dan satu tanpanya. Jelaskan sasaran inferensi serta potensi bias tiap opsi.",
      ],
    },
  ],

  example:
    'Seorang peneliti ingin mengetahui kebiasaan sarapan 1.000 siswa. Ia memilih 100 siswa secara acak dari daftar seluruh siswa. Seratus siswa tersebut menjadi sampel, sedangkan 1.000 siswa merupakan populasi. Namun, jika peneliti hanya bertanya kepada 100 teman dekatnya, hasilnya mungkin tidak mewakili seluruh sekolah. Jadi, cara memilih sampel sama pentingnya dengan jumlah sampel.',

  takeaways: [
    'Populasi adalah seluruh kelompok yang ingin diteliti, sedangkan sampel adalah sebagian anggotanya.',
    'Sampling probabilitas menggunakan mekanisme acak dengan peluang pemilihan yang diketahui.',
    'Sampling nonprobabilitas memilih peserta tanpa peluang pemilihan yang diketahui.',
    'Kerangka sampel harus sesuai dengan populasi yang ingin dipelajari.',
    'Nonrespons dapat menyebabkan bias jika orang yang tidak menjawab berbeda dari yang menjawab.',
    'Sampel besar belum tentu mewakili populasi; metode pemilihannya sangat penting.',
    'Sampling bertahap dapat menghemat biaya, tetapi analisis harus memperhitungkan desainnya.',
    "Jenis sampling harus didasarkan pada proses pemilihan yang terdokumentasi, bukan nama dataset atau banyaknya peserta.",
  ],

  quiz: {
    question:
      'Sebuah sekolah memiliki 1.000 siswa. Peneliti mengundi 100 nama dari daftar seluruh siswa untuk mengikuti penelitian. Metode apa yang digunakan?',
    options: [
      'Convenience sampling',
      'Simple random sampling',
      'Snowball sampling',
      'Purposive sampling',
    ],
    answer: 'Simple random sampling',
    explanation:
      'Peneliti menggunakan undian untuk memilih siswa secara acak dari daftar seluruh siswa. Ini merupakan contoh simple random sampling.',
  },

  glossary: [
    {
      term: 'Populasi (Population)',
      definition:
        'Seluruh kelompok orang atau objek yang ingin dipelajari oleh peneliti.',
    },
    {
      term: 'Sampel (Sample)',
      definition:
        'Sebagian anggota populasi yang dipilih untuk mengikuti penelitian.',
    },
    {
      term: 'Sampling',
      definition:
        'Proses memilih sebagian anggota populasi sebagai sampel penelitian.',
    },
    {
      term: 'Sampling Probabilitas (Probability Sampling)',
      definition:
        'Metode pemilihan sampel menggunakan mekanisme acak dengan peluang pemilihan yang diketahui dan lebih besar dari nol.',
    },
    {
      term: 'Sampling Nonprobabilitas (Non-probability Sampling)',
      definition:
        'Metode pemilihan sampel tanpa peluang pemilihan yang diketahui untuk setiap anggota populasi.',
    },
    {
      term: 'Kerangka Sampel (Sampling Frame)',
      definition:
        'Daftar atau sumber yang digunakan sebagai dasar untuk memilih peserta penelitian.',
    },
    {
      term: 'Nonrespons (Nonresponse)',
      definition:
        'Keadaan ketika orang yang terpilih atau diundang tidak memberikan data yang direncanakan.',
    },
    {
      term: 'Bias Nonrespons (Nonresponse Bias)',
      definition:
        'Bias yang dapat terjadi ketika orang yang tidak merespons berbeda secara penting dari orang yang merespons.',
    },
    {
      term: 'Sampling Bertingkat (Multistage Sampling)',
      definition:
        'Metode pemilihan sampel melalui beberapa tahap, misalnya memilih kabupaten, sekolah, kemudian siswa.',
    },
    {
      term: 'Sampling Klaster (Cluster Sampling)',
      definition:
        'Metode sampling yang memilih kelompok atau klaster, seperti sekolah atau desa, sebagai bagian dari proses pemilihan sampel.',
    },
    {
      term: 'Bobot Sampling (Sampling Weight)',
      definition:
        'Angka yang digunakan dalam analisis untuk memperhitungkan perbedaan peluang pemilihan peserta.',
    },
    {
      term: 'Keterwakilan (Representativeness)',
      definition:
        'Sejauh mana sampel menggambarkan karakteristik populasi yang ingin dipelajari.',
    },
  ],
}

export default lesson
