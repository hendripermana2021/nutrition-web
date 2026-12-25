import { createStudyLesson } from '../createStudyLesson'

export default createStudyLesson({
  topic: 'Definisi Variabel',
  englishTitle: 'Variable Definition',

  introduction:
    'Bayangkan seorang peneliti bertanya, “Apakah Anda sering makan sayur?” Seseorang mungkin menjawab sering karena makan sayur tiga kali seminggu, sementara orang lain menganggap sering berarti setiap hari. Perbedaan pemahaman ini dapat membuat hasil penelitian menjadi kurang akurat. Karena itu, setiap variabel perlu memiliki definisi yang jelas, terukur, dan dipahami dengan cara yang sama.',

  objectives: [
    'Memahami apa itu variabel dan mengapa variabel perlu didefinisikan.',
    'Membedakan definisi konseptual dan definisi operasional.',
    'Menentukan cara ukur, instrumen, satuan, dan kategori variabel.',
    'Memahami bagaimana kesalahan pengukuran dapat memengaruhi hasil penelitian.',
    "Menyusun codebook yang membedakan variabel tesis, variabel sintetis dan definisi longitudinal yang diusulkan.",
  ],

  analogy:
    "Definisi variabel seperti resep yang menulis 2 sendok, bukan “sedikit”. Dengan satuan, waktu, cara ukur dan kode yang jelas, orang lain dapat mengulang penelitian tanpa menebak.",

  map: [
    'Tentukan apa yang ingin diteliti',
    'Pahami makna variabel',
    'Pilih indikator dan alat ukur',
    'Tentukan satuan dan periode pengukuran',
    'Tetapkan aturan pengodean',
    'Periksa konsistensi pengukuran',
  ],

  sections: [
    [
      "Jembatan ke tesis S2 — definisi operasional sebelum analisis",
      "Tesis Studi 1: waktu merawat orang tua dan pasangan ditanya terpisah memakai kuesioner (jam/minggu); kategori non, positif <7, dan ≥7 jam/minggu terbentuk dari median caregiver. Tesis Studi 2: parent care non, positif <7, 7–<21, ≥21; spouse care biner. Ambang bukan batas klinis universal.",
      "Outcome aktivitas Studi 1: JALSPAQ dan item Specific Health Checkups, satuan MET·jam/hari. Diet: FFQ frekuensi dan jumlah satu minggu, ditinjau dietisien. Jangan menyamakan aktivitas total dengan menit exercise atau kcal, atau kebiasaan sarapan biner dengan asupan g/hari.",
      "FAO Dietary Assessment §3.6–3.9: pilih metode sesuai target, error, reproducibility, validitas dan quality control; FFQ satu minggu yang dilaporkan tesis bukan aturan semua FFQ. Untuk usulan S3, validasi instrumen, jendela rujukan dan cara mengukur tugas care yang bertumpang tindih.",
      "Codebook latihan potong lintang: id (pengenal), age (tahun), care_hours_week (jam/minggu), activity_mets_h_day (MET·jam/hari), skip_breakfast (0 tidak/1 ya). Nama ini dibuat untuk pembelajaran, bukan nama asli tesis."
    ],
    [
      "Capstone 5 — isi kamus longitudinal (definisi usulan)",
      "id = pengenal pseudonim; visit_month = 0, 6 atau 12. care_hours_week = waktu total caregiving keluarga yang dilaporkan untuk minggu rujukan yang ditetapkan; 0 berarti tidak merawat; missing berbeda dari nol. Tentukan cara menangani tugas simultan/penerima ganda dan validasi aturan sebelum mengumpulkan data.",
      "activity_mets_h_day = aktivitas total melalui metode kuantitatif yang sama antar-kunjungan, sesuai algoritma instrumen. age0 = usia pada baseline; pa0 dan pa12 = aktivitas baseline dan bulan 12. care0 dan care6 = durasi baseline dan bulan 6. delta_care_7=(care6−care0)/7, perubahan dalam unit 7 jam/minggu, bukan jam per hari.",
      "Contoh satu orang hipotetis: Care0=3, Care6=10 → ΔCare=7 jam/minggu; delta_care_7=1. Care0=10, Care6=3 → delta_care_7=−1 valid; durasi mentah negatif tidak valid. Jika salah satu waktu hilang, perubahan missing, bukan 0.",
      "Latihan: apakah data 0 sama dengan non-response? Tidak. Buat kolom definisi, tipe, unit, sumber, waktu, rentang/kode valid, aturan missing dan peran variabel; template ada di workbook."
    ],
    [
      '1. Apa itu variabel?',
      'Variabel adalah karakteristik yang nilainya dapat berbeda antara satu orang dengan orang lain, atau berubah pada orang yang sama dari waktu ke waktu. Misalnya usia, berat badan, lama tidur, konsumsi sayur, dan durasi aktivitas fisik.',

      'Bayangkan sebuah tabel berisi data 100 responden. Setiap baris mewakili satu responden, sedangkan setiap kolom seperti usia, berat badan, dan waktu merawat keluarga merupakan variabel. Angka atau jawaban yang berada di dalam setiap kolom disebut nilai variabel.',
    ],

    [
      '2. Definisi konseptual dan operasional',
      'Definisi konseptual menjelaskan arti suatu konsep. Definisi operasional menjelaskan bagaimana konsep tersebut diukur dalam penelitian. Keduanya membantu peneliti mengubah sebuah gagasan menjadi data yang dapat dianalisis.',

      'Contohnya, caregiving time secara konseptual berarti waktu yang digunakan untuk merawat orang lain. Dalam sebuah penelitian, definisi operasionalnya dapat berupa rata-rata jumlah menit per hari yang digunakan untuk membantu anggota keluarga mandi, makan, berpakaian, dan melakukan aktivitas sehari-hari selama tujuh hari terakhir.',
    ],

    [
      '3. Tentukan peran setiap variabel',
      'Setiap variabel memiliki peran sesuai dengan pertanyaan penelitian. Paparan (exposure) adalah faktor yang ingin dipelajari hubungannya dengan suatu hasil. Hasil (outcome) adalah kondisi yang ingin diamati. Variabel perancu (confounder) merupakan faktor yang dapat mengaburkan hubungan tersebut.',

      'Misalnya, peneliti ingin mengetahui apakah waktu merawat keluarga berhubungan dengan kebiasaan makan perempuan lanjut usia. Waktu merawat keluarga menjadi exposure, sedangkan kebiasaan makan menjadi outcome. Usia dan kondisi ekonomi dapat menjadi kandidat perancu jika keduanya memengaruhi waktu merawat dan kebiasaan makan.',
    ],

    [
      '4. Pilih indikator yang benar-benar mewakili konsep',
      'Beberapa konsep tidak dapat diukur secara langsung. Kebiasaan makan, misalnya, memiliki banyak sisi. Peneliti dapat melihat frekuensi konsumsi sayur, jumlah konsumsi buah, keteraturan sarapan, atau keragaman makanan. Ukuran yang digunakan untuk mewakili suatu konsep disebut indikator.',

      'Seseorang yang makan sayur setiap hari belum tentu mengonsumsi sayur dalam jumlah yang cukup. Ia mungkin hanya makan satu sendok sayur setiap hari. Karena itu, frekuensi makan dan jumlah makanan merupakan dua indikator yang berbeda.',
    ],

    [
      '5. Pilih alat ukur sesuai tujuan penelitian',
      'Dalam penelitian gizi, metode pengukuran menentukan informasi yang diperoleh. Food Frequency Questionnaire (FFQ) menanyakan seberapa sering makanan dikonsumsi selama periode tertentu. Recall 24 jam menanyakan makanan dan minuman yang dikonsumsi selama 24 jam sebelumnya. Food record meminta responden mencatat makanan ketika dikonsumsi atau segera setelahnya.',

      'Bayangkan seseorang biasanya makan ikan empat kali seminggu, tetapi kemarin ia tidak makan ikan. Jika peneliti hanya menggunakan satu kali recall 24 jam, data hari tersebut belum cukup untuk menggambarkan kebiasaan makannya. Pengukuran berulang pada hari yang tidak berurutan dapat membantu menangkap variasi konsumsi sehari-hari.',
    ],

    [
      '6. Tentukan satuan dan periode pengukuran',
      'Angka tanpa satuan dan keterangan waktu dapat menimbulkan kesalahpahaman. Jika seseorang memiliki nilai caregiving time sebesar 120, apakah artinya 120 menit per hari, 120 menit per minggu, atau 120 jam per bulan?',

      'Definisi yang lebih jelas adalah “rata-rata waktu merawat anggota keluarga dalam menit per hari selama tujuh hari terakhir”. Jika total waktu merawat selama tujuh hari adalah 840 menit, rata-ratanya menjadi 840 ÷ 7 = 120 menit per hari.',
    ],

    [
      '7. Kenali jenis data yang dihasilkan',
      'Variabel dapat menghasilkan data numerik atau kategorik. Data numerik berupa angka yang menunjukkan jumlah atau ukuran, seperti usia 65 tahun dan waktu merawat 120 menit. Data kategorik berupa kelompok, seperti status pernikahan atau jenis pekerjaan.',

      'Data kategorik juga dapat memiliki urutan (ordinal), seperti ringan, sedang, dan berat, atau tidak memiliki urutan (nominal), seperti jenis pekerjaan. Mengetahui jenis data membantu peneliti memilih cara penyajian dan metode analisis statistik yang sesuai.',
    ],

    [
      '8. Hati-hati ketika membuat kategori',
      'Peneliti terkadang mengubah data numerik menjadi beberapa kelompok agar lebih mudah dibandingkan. Misalnya, waktu merawat dibagi menjadi kurang dari 60 menit, 60 hingga kurang dari 180 menit, serta 180 menit atau lebih per hari. Batas ini hanya contoh untuk latihan.',

      'Perhatikan dua responden yang merawat selama 59 dan 60 menit. Meskipun hanya berbeda satu menit, keduanya masuk kelompok yang berbeda. Pengelompokan dapat menghilangkan sebagian informasi. Karena itu, simpan nilai asli dan gunakan batas kategori yang memiliki alasan ilmiah atau metodologis yang jelas.',
    ],

    [
      '9. Bedakan nilai nol dan data yang hilang',
      'Nilai nol berarti sesuatu telah diukur dan hasilnya memang nol. Data hilang (missing data) berarti informasi tersebut tidak tersedia atau belum diketahui. Keduanya memiliki makna yang sangat berbeda.',

      'Jika seorang responden tidak merawat siapa pun, waktu merawatnya adalah 0 menit. Namun, jika ia lupa menjawab pertanyaan, nilainya harus dicatat sebagai missing. Mengubah jawaban kosong menjadi nol dapat membuat rata-rata waktu merawat terlihat lebih rendah daripada keadaan sebenarnya.',
    ],

    [
      '10. Apakah hasil pengukuran dapat dipercaya?',
      'Ada dua hal penting dalam pengukuran, yaitu validitas dan reliabilitas. Validitas menunjukkan apakah alat ukur benar-benar mengukur hal yang ingin diketahui. Reliabilitas menunjukkan apakah pengukuran memberikan hasil yang konsisten ketika kondisi yang diukur tetap sama.',

      'Bayangkan timbangan yang selalu menunjukkan berat badan dua kilogram lebih tinggi. Hasilnya konsisten, tetapi kurang akurat. Begitu juga dengan kuesioner. Jawaban yang konsisten belum tentu menggambarkan keadaan sebenarnya. Pilih instrumen yang telah diuji pada populasi yang sesuai.',
    ],

    [
      '11. Buat kamus data sebelum melakukan analisis',
      'Kamus data (data dictionary) adalah panduan yang menjelaskan arti setiap variabel dalam dataset. Isinya mencakup nama variabel, definisi, sumber data, cara pengukuran, satuan, periode waktu, kategori, dan aturan pencatatan data yang hilang.',

      'Contohnya, variabel care_time_min berarti rata-rata waktu merawat keluarga dalam menit per hari selama tujuh hari terakhir. Nilai 0 berarti tidak melakukan perawatan dan tanda titik (.) dalam data numerik SAS berarti data hilang. Dengan panduan ini, anggota tim dapat membaca dan mengolah data dengan aturan yang sama.',
    ],
  ],

  example:
    'Seorang peneliti ingin mengetahui apakah perempuan lanjut usia yang menghabiskan lebih banyak waktu untuk merawat keluarga memiliki aktivitas fisik yang lebih rendah. Ia mengukur caregiving time menggunakan catatan kegiatan selama tujuh hari dalam menit per hari. Aktivitas fisik diukur menggunakan kuesioner yang sesuai untuk populasi lanjut usia dalam menit aktivitas intensitas sedang hingga berat per minggu. Peneliti juga mencatat usia dan kondisi kesehatan awal sebagai kandidat perancu. Dengan definisi yang jelas, setiap angka memiliki makna dan dapat dibandingkan antarresponden.',

  quiz: {
    question:
      'Seorang peneliti ingin mengukur konsumsi sayur. Manakah definisi operasional yang paling jelas?',

    options: [
      'Responden yang menyukai sayuran.',
      'Responden yang sering mengonsumsi sayuran.',
      'Rata-rata konsumsi sayur dalam gram per hari berdasarkan tiga kali recall 24 jam pada hari yang tidak berurutan.',
      'Responden yang memiliki kebiasaan makan sehat.',
    ],

    answer:
      'Rata-rata konsumsi sayur dalam gram per hari berdasarkan tiga kali recall 24 jam pada hari yang tidak berurutan.',

    explanation:
      'Pilihan tersebut menjelaskan apa yang diukur, metode pengukuran, satuan, jumlah pengukuran, dan cara merangkum hasilnya. Tiga kali recall dalam contoh ini merupakan pilihan rancangan penelitian. Jumlah pengukuran yang diperlukan dapat berbeda sesuai tujuan dan variasi konsumsi makanan.',
  },

  glossary: [
    [
      'Variabel (Variable)',
      'Karakteristik yang nilainya dapat berbeda antarindividu atau berubah dari waktu ke waktu.',
    ],
    [
      'Konstruk (Construct)',
      'Konsep yang ingin dipelajari, seperti kualitas hidup atau kebiasaan makan.',
    ],
    [
      'Definisi konseptual',
      'Penjelasan mengenai arti suatu konsep berdasarkan teori atau literatur.',
    ],
    [
      'Definisi operasional',
      'Aturan yang menjelaskan bagaimana suatu variabel diukur, dihitung, dan dicatat.',
    ],
    [
      'Indikator (Indicator)',
      'Ukuran yang digunakan untuk mewakili suatu konsep.',
    ],
    [
      'Instrumen (Instrument)',
      'Alat yang digunakan untuk mengumpulkan atau mengukur data.',
    ],
    [
      'Paparan (Exposure)',
      'Faktor yang ingin dipelajari hubungannya dengan suatu hasil.',
    ],
    [
      'Hasil (Outcome)',
      'Kondisi atau kejadian yang menjadi perhatian dalam penelitian.',
    ],
    [
      'Perancu (Confounder)',
      'Faktor yang dapat mengaburkan hubungan antara paparan dan hasil.',
    ],
    [
      'Cut-off point',
      'Nilai batas yang digunakan untuk membagi data menjadi beberapa kategori.',
    ],
    [
      'Validitas (Validity)',
      'Sejauh mana pengukuran mencerminkan hal yang ingin diukur.',
    ],
    [
      'Reliabilitas (Reliability)',
      'Kemampuan pengukuran menghasilkan hasil yang konsisten dalam kondisi yang sama.',
    ],
    [
      'Missing data',
      'Informasi yang tidak tersedia untuk suatu variabel.',
    ],
    [
      'Data dictionary',
      'Panduan yang menjelaskan arti dan aturan penggunaan setiap variabel dalam dataset.',
    ],
  ],

  takeaways: [
    'Definisi konseptual menjelaskan apa yang dipelajari, sedangkan definisi operasional menjelaskan bagaimana cara mengukurnya.',
    'Satu konsep dapat memiliki beberapa indikator dengan makna yang berbeda.',
    'Metode pengukuran harus sesuai dengan pertanyaan penelitian.',
    'Setiap angka perlu memiliki satuan dan periode pengukuran yang jelas.',
    'Pengelompokan data harus memiliki dasar yang dapat dijelaskan.',
    'Nilai nol dan data yang hilang memiliki arti yang berbeda.',
    'Definisi variabel yang baik membuat penelitian lebih mudah dipahami, diperiksa, dan diulang.',
    "Definisi konseptual harus diterjemahkan ke operasional yang sama antar kunjungan; perubahan negatif sah meski durasi mentah negatif tidak sah.",
  ],
})