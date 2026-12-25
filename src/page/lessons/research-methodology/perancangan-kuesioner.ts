
import type { StudyLesson } from '../lessonTypes'

// Pengayaan: Ivo Yuliana (2026), Associations of Caregiving Time with Dietary Habits and Lifestyles Among Japanese Adults, tesis S2 Ehime University.
// Usulan S3 dan angka latihan hipotetis bukan hasil tesis.

const lesson: StudyLesson = {
  topic: 'Perancangan Kuesioner',
  englishTitle: 'Questionnaire Design',

  introduction:
    'Kuesioner adalah alat untuk mengumpulkan informasi melalui serangkaian pertanyaan yang dijawab oleh responden. Kuesioner dapat digunakan untuk mengetahui pengetahuan, kebiasaan makan, aktivitas fisik, pengalaman, atau kondisi kesehatan seseorang. Kuesioner yang baik tidak hanya memiliki pertanyaan yang terlihat jelas, tetapi juga harus mampu mengukur informasi yang benar-benar dibutuhkan oleh penelitian.',

  objectives: [
    'Memahami hubungan antara tujuan penelitian, konstruk, indikator, dan item pertanyaan.',
    'Menulis pertanyaan yang jelas, netral, dan mudah dipahami responden.',
    'Menentukan periode ingatan dan pilihan jawaban yang sesuai.',
    'Memahami urutan pertanyaan, uji coba, validitas, dan reliabilitas.',
    'Mengetahui cara menjaga kenyamanan dan kerahasiaan responden.',
    "Mengadaptasi prinsip instrumen tesis untuk kuesioner caregiver dengan definisi dan validasi yang jelas.",
  ],

  analogy:
    "Kuesioner seperti penggaris untuk mengukur hal yang tidak terlihat langsung. Jika garis ukur atau petunjuknya membingungkan, jawaban rapi sekalipun bisa salah.",

  map: [
    'Tentukan tujuan dan konsep yang ingin diukur',
    'Ubah konsep menjadi indikator dan pertanyaan',
    'Susun pilihan jawaban dan alur kuesioner',
    'Uji pemahaman dan lakukan pilot',
    'Evaluasi validitas dan reliabilitas',
    'Lindungi responden dan data penelitian',
  ],

  sections: [
    {
      title: '1. Mulai dari tujuan penelitian',
      paragraphs: [
        'Sebelum menulis pertanyaan, tentukan terlebih dahulu informasi apa yang ingin diketahui. Jangan langsung membuat banyak pertanyaan tanpa mengetahui kegunaannya. Setiap pertanyaan seharusnya membantu menjawab tujuan penelitian.',
        'Misalnya, seorang peneliti ingin mengetahui hubungan antara kebiasaan makan dan kekuatan otot pada perempuan lanjut usia. Peneliti perlu menentukan informasi apa yang dibutuhkan, seperti pola konsumsi makanan, asupan protein, aktivitas fisik, dan kekuatan otot.',
        'Pertanyaan yang tidak berkaitan dengan tujuan penelitian sebaiknya tidak dimasukkan karena dapat membuat kuesioner lebih panjang dan melelahkan responden.',
      ],
      points: [
        'Tentukan tujuan utama penelitian.',
        'Identifikasi informasi yang diperlukan.',
        'Pastikan setiap pertanyaan memiliki alasan yang jelas.',
      ],
    },
    {
      title: '2. Memahami konstruk, indikator, dan item pertanyaan',
      paragraphs: [
        'Dalam penelitian, terdapat konsep yang mudah diamati secara langsung, seperti umur dan berat badan. Namun, ada juga konsep yang tidak dapat dilihat secara langsung, seperti stres, kualitas hidup, pengetahuan gizi, dan kebiasaan makan. Konsep abstrak seperti ini disebut konstruk.',
        'Karena konstruk tidak selalu dapat diukur secara langsung, peneliti perlu menguraikannya menjadi indikator. Indikator adalah bagian atau tanda yang dapat membantu menggambarkan konstruk.',
        'Setelah indikator ditentukan, peneliti membuat item atau butir pertanyaan untuk mengumpulkan informasi mengenai indikator tersebut.',
        'Dengan demikian, hubungan sederhananya adalah: konstruk merupakan konsep yang ingin dipahami, indikator menjelaskan bagian yang akan diamati, sedangkan item adalah pertanyaan yang diajukan kepada responden.',
      ],
      points: [
        'Konstruk: aktivitas fisik.',
        'Indikator: frekuensi dan durasi aktivitas.',
        'Item: “Dalam tujuh hari terakhir, berapa hari Anda berjalan kaki setidaknya 10 menit?”',
      ],
    },
    {
      title: '3. Menulis pertanyaan yang jelas dan netral',
      paragraphs: [
        'Gunakan bahasa sederhana yang sesuai dengan usia, pendidikan, dan latar belakang responden. Hindari istilah teknis yang belum tentu dipahami semua orang.',
        'Satu pertanyaan sebaiknya hanya menanyakan satu hal. Pertanyaan seperti “Apakah makanan Anda sehat dan bergizi?” mengandung dua konsep yang bisa memiliki jawaban berbeda.',
        'Hindari pertanyaan menggiring yang membuat responden merasa harus memberikan jawaban tertentu. Contohnya, “Anda tentu setuju bahwa sarapan sangat penting, bukan?” Pertanyaan tersebut dapat memengaruhi jawaban responden.',
        'Pertanyaan juga harus dapat dijawab berdasarkan informasi yang diketahui responden. Jangan meminta seseorang mengingat detail yang kemungkinan besar sudah tidak dapat diingatnya.',
      ],
      points: [
        'Hindari pertanyaan ganda.',
        'Hindari bahasa yang menghakimi atau menyalahkan.',
        'Gunakan istilah yang familiar bagi responden.',
        'Jangan mengarahkan responden pada jawaban tertentu.',
      ],
    },
    {
      title: '4. Menentukan periode ingatan (Recall Period)',
      paragraphs: [
        'Periode ingatan adalah rentang waktu yang diminta peneliti untuk diingat oleh responden. Contohnya, konsumsi makanan dalam 24 jam terakhir, aktivitas fisik selama tujuh hari terakhir, atau kebiasaan makan selama satu bulan terakhir.',
        'Periode ingatan harus disesuaikan dengan jenis informasi yang ingin dikumpulkan. Jika ingin mengetahui makanan yang dikonsumsi kemarin, periode 24 jam dapat digunakan. Jika ingin mengetahui pola kebiasaan, periode yang lebih panjang mungkin lebih sesuai.',
        'Periode yang terlalu panjang dapat membuat responden lupa atau memberikan perkiraan yang kurang tepat. Sebaliknya, periode yang terlalu pendek mungkin tidak menggambarkan kebiasaan sehari-hari.',
        'Dalam penelitian gizi, metode 24-hour dietary recall biasanya meminta responden mengingat seluruh makanan dan minuman yang dikonsumsi selama 24 jam sebelumnya. Hasil satu hari belum tentu menggambarkan kebiasaan makan jangka panjang seseorang.',
      ],
      points: [
        '24 jam terakhir: untuk mengingat konsumsi makanan sehari sebelumnya.',
        '7 hari terakhir: untuk aktivitas atau perilaku dalam satu minggu.',
        '1 bulan terakhir: untuk pola atau frekuensi yang ingin diamati dalam periode lebih panjang.',
      ],
    },
    {
      title: '5. Menyusun pilihan jawaban',
      paragraphs: [
        'Pilihan jawaban harus sesuai dengan pertanyaan dan mencakup kemungkinan jawaban yang relevan. Jika pilihan jawaban tidak sesuai dengan keadaan responden, mereka mungkin terpaksa memilih jawaban yang sebenarnya tidak tepat.',
        'Contohnya, pertanyaan tentang frekuensi konsumsi buah dapat menggunakan pilihan seperti tidak pernah, 1–2 hari per minggu, 3–4 hari per minggu, dan 5–7 hari per minggu. Kategori tersebut harus dirancang agar tidak saling tumpang tindih dan sesuai dengan kebutuhan analisis.',
        'Untuk pertanyaan tertentu, peneliti dapat menyediakan pilihan “lainnya”, “tidak tahu”, atau “tidak berlaku”. Namun, pilihan tersebut tidak harus selalu digunakan. Pilihannya bergantung pada jenis informasi yang ingin dikumpulkan.',
        'Pada pertanyaan skala, seperti tingkat persetujuan, pastikan urutannya konsisten. Misalnya, dari sangat tidak setuju sampai sangat setuju. Perhatikan juga bahwa skala frekuensi, persetujuan, dan intensitas mengukur hal yang berbeda.',
      ],
      points: [
        'Pilihan jawaban harus jelas dan tidak tumpang tindih.',
        'Sediakan pilihan yang mencakup kondisi responden yang relevan.',
        'Gunakan urutan skala yang konsisten.',
        'Bedakan jawaban kosong, tidak tahu, dan tidak berlaku.',
      ],
    },
    {
      title: '6. Menyusun urutan dan alur kuesioner',
      paragraphs: [
        'Susunan pertanyaan dapat memengaruhi kenyamanan dan jawaban responden. Umumnya, kuesioner dimulai dengan penjelasan singkat, petunjuk pengisian, dan pertanyaan yang mudah dijawab.',
        'Pertanyaan yang memiliki topik serupa sebaiknya dikelompokkan. Misalnya, pertanyaan mengenai karakteristik responden ditempatkan dalam satu bagian, sedangkan pertanyaan tentang pola makan ditempatkan dalam bagian lainnya.',
        'Pertanyaan sensitif, seperti pendapatan atau kondisi kesehatan tertentu, dapat ditempatkan setelah responden memahami tujuan penelitian dan merasa lebih nyaman, jika sesuai dengan rancangan instrumen.',
        'Gunakan logika lompatan (skip logic) apabila ada pertanyaan yang hanya relevan bagi kelompok tertentu. Misalnya, responden yang tidak mengonsumsi suplemen tidak perlu menjawab pertanyaan lanjutan mengenai jenis suplemen yang digunakan.',
        'Kuesioner yang terlalu panjang dapat menyebabkan kelelahan, jawaban terburu-buru, atau pertanyaan yang dilewati. Karena itu, periksa waktu pengisian dan kemudahan penggunaannya.',
      ],
      points: [
        'Berikan petunjuk pengisian yang mudah dipahami.',
        'Kelompokkan pertanyaan berdasarkan topik.',
        'Gunakan skip logic jika diperlukan.',
        'Hindari pertanyaan yang tidak dibutuhkan.',
      ],
    },
    {
      title: '7. Menguji pemahaman responden',
      paragraphs: [
        'Pertanyaan yang terlihat jelas bagi peneliti belum tentu memiliki arti yang sama bagi responden. Karena itu, peneliti perlu mengetahui bagaimana responden memahami dan menjawab setiap pertanyaan.',
        'Salah satu metode yang dapat digunakan adalah wawancara kognitif (cognitive interview). Peneliti meminta beberapa orang dari populasi sasaran untuk menjelaskan kembali maksud pertanyaan, bagaimana mereka mengingat informasi, dan bagaimana mereka memilih jawaban.',
        'Contohnya, peneliti bertanya “Seberapa sering Anda melakukan olahraga berat?” Responden mungkin memiliki pemahaman yang berbeda tentang arti olahraga berat. Ada yang menganggap berjalan kaki sebagai olahraga berat, sedangkan orang lain menganggapnya aktivitas ringan.',
        'Melalui pengujian ini, peneliti dapat menemukan istilah yang membingungkan, pilihan jawaban yang tidak sesuai, dan pertanyaan yang sulit dijawab.',
      ],
      points: [
        'Periksa apakah responden memahami maksud pertanyaan.',
        'Tanyakan apakah pilihan jawaban sesuai dengan pengalaman mereka.',
        'Perbaiki kata atau istilah yang memiliki banyak arti.',
      ],
    },
    {
      title: '8. Pilot Test atau uji coba kuesioner',
      paragraphs: [
        'Pilot test adalah uji coba awal menggunakan kuesioner pada kelompok kecil yang memiliki karakteristik serupa dengan populasi penelitian. Tujuannya adalah menemukan masalah sebelum pengumpulan data utama dilakukan.',
        'Dalam pilot test, peneliti dapat menilai apakah pertanyaan mudah dipahami, berapa lama waktu pengisian, apakah alur pertanyaan berjalan dengan benar, dan apakah ada pilihan jawaban yang sering tidak sesuai.',
        'Pilot test berbeda dari wawancara kognitif. Wawancara kognitif lebih berfokus pada proses berpikir responden ketika memahami dan menjawab pertanyaan, sedangkan pilot test dapat mengevaluasi keseluruhan proses penggunaan kuesioner.',
        'Setelah uji coba, peneliti dapat memperbaiki pertanyaan, mengubah pilihan jawaban, mengatur ulang urutan, atau menghapus item yang tidak diperlukan.',
      ],
      points: [
        'Uji kuesioner sebelum penelitian utama.',
        'Catat pertanyaan yang sulit dipahami.',
        'Periksa waktu dan alur pengisian.',
        'Lakukan revisi berdasarkan hasil uji coba.',
      ],
    },
    {
      title: '9. Validitas: apakah kuesioner mengukur hal yang benar?',
      paragraphs: [
        'Validitas adalah sejauh mana bukti dan teori mendukung interpretasi hasil pengukuran sesuai dengan tujuan penggunaannya. Sederhananya, validitas membantu menjawab pertanyaan: apakah alat ini benar-benar mengukur hal yang ingin kita ukur?',
        'Contohnya, jika peneliti ingin mengukur pengetahuan gizi, pertanyaan seharusnya menilai pemahaman mengenai gizi, bukan hanya menanyakan apakah responden menyukai makanan sehat.',
        'Validitas isi (content validity) melihat apakah pertanyaan sudah mencakup bagian penting dari konsep yang diukur. Validitas konstruk (construct validity) menilai apakah hasil pengukuran sesuai dengan teori mengenai konsep tersebut. Validitas kriteria (criterion validity) menilai hubungan hasil instrumen dengan ukuran pembanding yang relevan.',
        'Validitas tidak cukup dinilai hanya karena pertanyaan terlihat bagus. Peneliti membutuhkan bukti yang sesuai dengan populasi, bahasa, konteks, dan tujuan penggunaan instrumen.',
      ],
      points: [
        'Validitas isi: apakah bagian penting dari konsep sudah tercakup?',
        'Validitas konstruk: apakah hasil sesuai dengan teori yang mendasari konsep?',
        'Validitas kriteria: apakah hasil sesuai dengan ukuran pembanding yang relevan?',
      ],
    },
    {
      title: '10. Reliabilitas: apakah hasil pengukuran konsisten?',
      paragraphs: [
        'Reliabilitas adalah konsistensi hasil pengukuran dalam kondisi yang sebanding. Alat ukur yang reliabel cenderung menghasilkan hasil yang konsisten ketika digunakan sesuai prosedur.',
        'Contohnya, jika seseorang mengisi kuesioner mengenai kebiasaan makan dua kali dalam kondisi yang relatif sama, hasilnya diharapkan tidak berubah secara drastis tanpa alasan yang jelas.',
        'Salah satu metode untuk menilai reliabilitas adalah test-retest, yaitu memberikan kuesioner yang sama pada dua waktu berbeda. Metode lain adalah internal consistency, yaitu menilai konsistensi antarbutir dalam suatu skala yang memang dirancang untuk mengukur konstruk yang sama.',
        'Cronbach’s alpha sering digunakan untuk menilai konsistensi internal beberapa item dalam skala. Namun, nilai alpha yang tinggi tidak otomatis membuktikan bahwa kuesioner valid atau bahwa semua item mengukur satu konsep yang sama.',
        'Instrumen dapat reliabel tetapi tidak valid. Seperti penggaris yang selalu menunjukkan panjang 5 cm lebih besar dari ukuran sebenarnya: hasilnya konsisten, tetapi tidak akurat.',
      ],
      points: [
        'Test-retest: menguji kestabilan hasil dari waktu ke waktu.',
        'Internal consistency: menilai konsistensi antaritem dalam suatu skala.',
        'Reliabilitas tinggi tidak otomatis berarti validitas tinggi.',
      ],
    },
    {
      title: '11. Adaptasi dan penerjemahan kuesioner',
      paragraphs: [
        'Peneliti tidak selalu harus membuat kuesioner dari awal. Jika sudah tersedia instrumen yang sesuai, menggunakan instrumen tersebut dapat membantu menghemat waktu dan memanfaatkan bukti pengujian sebelumnya.',
        'Namun, instrumen yang dibuat dalam bahasa atau budaya lain tidak boleh langsung diterjemahkan kata demi kata. Sebuah istilah dapat memiliki makna berbeda dalam lingkungan budaya yang berbeda.',
        'Proses adaptasi dapat melibatkan penerjemahan, peninjauan oleh ahli, diskusi mengenai kesesuaian budaya, dan pengujian pada populasi sasaran. Jika diperlukan, proses penerjemahan balik (back translation) juga dapat digunakan sebagai salah satu bagian evaluasi.',
        'Periksa juga ketentuan penggunaan instrumen. Beberapa kuesioner memiliki hak cipta atau memerlukan izin dari pemiliknya.',
      ],
      points: [
        'Cari instrumen yang sudah tersedia dan sesuai tujuan.',
        'Periksa izin penggunaan.',
        'Perhatikan bahasa dan budaya responden.',
        'Uji kembali hasil adaptasi pada populasi sasaran.',
      ],
    },
    {
      title: '12. Etika dan perlindungan data responden',
      paragraphs: [
        'Kuesioner sering mengumpulkan informasi pribadi, seperti umur, kondisi kesehatan, kebiasaan makan, dan pendapatan. Informasi tersebut harus dikumpulkan dengan cara yang bertanggung jawab.',
        'Responden perlu mendapatkan penjelasan mengenai tujuan penelitian, informasi yang akan dikumpulkan, bagaimana data digunakan, serta hak mereka untuk menolak atau berhenti sesuai ketentuan penelitian.',
        'Peneliti perlu mengumpulkan data secukupnya, membatasi akses kepada pihak yang berwenang, dan menyimpan informasi dengan aman. Identitas responden sebaiknya tidak ditampilkan dalam laporan tanpa dasar dan izin yang sesuai.',
        'Pertanyaan juga perlu disusun dengan bahasa yang menghormati responden. Hindari kalimat yang membuat seseorang merasa malu, disalahkan, atau dipaksa memberikan jawaban.',
      ],
      points: [
        'Jelaskan tujuan dan proses penelitian.',
        'Hormati keputusan responden untuk berpartisipasi.',
        'Jaga kerahasiaan dan keamanan data.',
        'Kumpulkan hanya informasi yang benar-benar diperlukan.',
      ],
    },
    {
      title: "Studi kasus tesis S2 dan pengembangan S3",
      paragraphs: [
        "Tesis Ivo Yuliana (2026) menanyakan caregiving melalui kuesioner mandiri untuk orang tua dan pasangan. Studi 1 memakai FFQ satu minggu (jumlah dan frekuensi makanan), diperiksa dietisien, JALSPAQ untuk aktivitas fisik, serta item durasi tidur dari PSQI. Studi 2 menggunakan pertanyaan Japanese Specific Health Checkups dan item tambahan mengenai kebiasaan makan. Tidak semua instrumen mengukur konstruk atau satuan yang sama.",
        "Contoh item rancangan S3 (ilustratif, bukan wording asli atau instrumen tervalidasi): “Selama tujuh hari terakhir, kira-kira berapa total jam Anda memberikan perawatan kepada orang tua?” Jawaban angka jam, dengan pilihan terpisah tidak merawat/tidak tahu/tidak ingin menjawab. Contoh item outcome: “Selama tujuh hari terakhir, pada berapa hari Anda melewatkan sarapan?” Jawaban 0–7 hari. Definisikan aktivitas perawatan dan sarapan, serta aturan jam tumpang tindih sebelum uji coba. Periode tujuh hari ini merupakan usulan, bukan klaim bahwa item caregiving tesis menggunakan wording tersebut.",
        "FAO (2018, bab 3) menekankan variasi antarhari, estimasi porsi, data komposisi pangan, reproducibility, dan validity. Lakukan cognitive interview, pilot, review ahli, dan pengujian reliabilitas/validitas sesuai konstruk. Untuk studi longitudinal, samakan periode rujukan tiap kunjungan dan minimalkan beban caregiver. Gunakan FFQ atau recall berulang bila outcome memerlukan data asupan, bukan hanya perilaku.",
        "Rujukan: tesis, Assessment of caregiving, dietary habits dan lifestyle factors; FAO (2018), bab 2–4; WHO (2006), bab 3, hlm. 54–58.",
      ],
      points: [
        "Latihan S3: buat tabel konstruk → variabel → definisi → item → pilihan jawaban → kode → pemeriksaan validitas. Tandai item baru sebagai belum tervalidasi.",
      ],
    },
  ],

  example:
    'Seorang peneliti ingin mengetahui hubungan antara aktivitas fisik dan kekuatan otot pada perempuan berusia 60 tahun ke atas. Peneliti tidak cukup hanya bertanya “Apakah Anda aktif bergerak?”. Pertanyaan tersebut terlalu umum. Peneliti dapat menggunakan pertanyaan yang lebih terukur, misalnya: “Dalam tujuh hari terakhir, pada berapa hari Anda berjalan kaki setidaknya 10 menit?”. Peneliti juga perlu menentukan apakah ingin mengukur berjalan kaki saja atau seluruh aktivitas fisik. Setelah pertanyaan disusun, beberapa responden dapat diminta mencoba mengisinya. Peneliti kemudian mengevaluasi apakah pertanyaan dipahami dengan benar, apakah pilihan jawaban sesuai, dan apakah instrumen memberikan hasil pengukuran yang cukup valid dan reliabel.',

  takeaways: [
    'Kuesioner harus dibuat berdasarkan tujuan penelitian, bukan sekadar mengumpulkan sebanyak mungkin pertanyaan.',
    'Konstruk adalah konsep yang ingin diukur, indikator menjelaskan bagian yang diamati, dan item adalah pertanyaan yang digunakan.',
    'Pertanyaan harus jelas, netral, tidak ganda, dan memiliki periode ingatan yang sesuai.',
    'Pilihan jawaban harus sesuai dengan kemungkinan kondisi responden.',
    'Wawancara kognitif dan pilot test membantu menemukan masalah sebelum penelitian utama.',
    'Validitas berkaitan dengan ketepatan pengukuran, sedangkan reliabilitas berkaitan dengan konsistensi.',
    'Instrumen yang sudah digunakan sebelumnya tetap perlu diperiksa kesesuaiannya dengan bahasa, budaya, populasi, dan tujuan penelitian.',
    'Etika dan perlindungan data merupakan bagian penting dari perancangan kuesioner.',
    "Kuesioner yang jelas tetap memerlukan evaluasi validitas, reliabilitas dan kesesuaian budaya/populasi.",
  ],

  quiz: {
    question:
      'Seorang peneliti ingin mengukur aktivitas fisik, tetapi hanya bertanya “Apakah Anda sering bergerak?”. Apa masalah utama pertanyaan tersebut?',
    options: [
      'Pertanyaannya terlalu umum dan tidak memiliki batasan yang jelas',
      'Pertanyaannya memiliki terlalu banyak pilihan jawaban',
      'Pertanyaannya sudah pasti valid',
    ],
    answer:
      'Pertanyaannya terlalu umum dan tidak memiliki batasan yang jelas',
    explanation:
      'Kata “sering” dan “bergerak” dapat memiliki arti berbeda bagi setiap orang. Pertanyaan perlu dibuat lebih spesifik, misalnya dengan menentukan jenis aktivitas dan periode waktu yang dimaksud.',
  },

  glossary: [
    {
      term: 'Kuesioner (Questionnaire)',
      definition:
        'Alat untuk mengumpulkan informasi melalui serangkaian pertanyaan terstruktur.',
    },
    {
      term: 'Konstruk (Construct)',
      definition:
        'Konsep yang ingin diukur dalam penelitian, seperti stres, pengetahuan gizi, atau kualitas hidup.',
    },
    {
      term: 'Indikator (Indicator)',
      definition:
        'Aspek atau tanda yang digunakan untuk menggambarkan suatu konstruk.',
    },
    {
      term: 'Item',
      definition:
        'Butir pertanyaan atau pernyataan dalam kuesioner.',
    },
    {
      term: 'Recall Period',
      definition:
        'Rentang waktu yang diminta kepada responden untuk diingat ketika menjawab pertanyaan.',
    },
    {
      term: 'Cognitive Interview',
      definition:
        'Metode pengujian untuk memahami bagaimana responden menafsirkan dan menjawab pertanyaan.',
    },
    {
      term: 'Pilot Test',
      definition:
        'Uji coba awal instrumen sebelum digunakan dalam penelitian utama.',
    },
    {
      term: 'Validitas (Validity)',
      definition:
        'Sejauh mana bukti mendukung bahwa hasil instrumen dapat digunakan untuk mengukur konsep yang dimaksud.',
    },
    {
      term: 'Reliabilitas (Reliability)',
      definition:
        'Konsistensi hasil pengukuran dalam kondisi yang sebanding.',
    },
    {
      term: 'Content Validity',
      definition:
        'Bukti bahwa isi instrumen telah mencakup aspek penting dari konsep yang diukur.',
    },
    {
      term: 'Construct Validity',
      definition:
        'Bukti bahwa hasil pengukuran sesuai dengan teori atau konsep yang mendasarinya.',
    },
    {
      term: 'Test-Retest',
      definition:
        'Pengujian reliabilitas dengan memberikan instrumen yang sama pada waktu berbeda.',
    },
    {
      term: 'Internal Consistency',
      definition:
        'Konsistensi antarbutir pertanyaan dalam suatu skala yang dirancang mengukur konstruk yang sama.',
    },
    {
      term: 'Cronbach’s Alpha',
      definition:
        'Salah satu ukuran yang digunakan untuk mengevaluasi konsistensi internal suatu skala.',
    },
    {
      term: 'Skip Logic',
      definition:
        'Aturan untuk melewati pertanyaan tertentu berdasarkan jawaban responden sebelumnya.',
    },
    {
      term: 'Back Translation',
      definition:
        'Proses menerjemahkan kembali hasil terjemahan ke bahasa asal untuk membantu mengevaluasi kesesuaian makna.',
    },
  ],
}

export default lesson
